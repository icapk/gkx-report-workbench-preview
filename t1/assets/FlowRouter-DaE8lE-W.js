import {createTemplateLibrary} from "./report-template-library.js?v=c97afb06388b";
import {createTemplateUpload} from "./report-template-upload.js?v=efc92e81fa76";
import {createPreviewParts} from "./report-template-preview.js?v=a2cac036b0df";
import {createTemplatePanel} from "./report-template-panel.js?v=11847de9af2d";
import {createTemplateComposer} from "./report-template-composer.js?v=5b9b77f4dce6";
import {createUseReportTemplates} from "./report-template-controller.js?v=d7c3a53a6b5d";
import {createComposerAddMenu} from "./composer-add-menu.js?v=50ae0cbd7ffe";
import {createResearchControls, composerAttachmentMeta, researchTokens, removeResearchToken, knowledgeSelection, togglePickerReference} from "./research-controls.js?v=d4a07741a16f";
import {focusDomainOptions, readFocusDomains, researchFrom, researchAttachments, resolveSelectedLibraries} from "./research-review.js?v=2d7d02850e33";
import {renderVersionPicker} from "../../preview-versions.js?v=2f23ec3ca66f";
import {createAgentVisualizationPane, createGeneration, createSessionPane} from "./session-pane.js?v=d9c607b99265";
import {createOutlineReview} from "./outline-review.js?v=cde9984e8855";
import {createMetricLibrary} from "./metric-library.js?v=535a70ea2f34";
import {createKnowledgeLibrary} from "./knowledge-library.js?v=aa104a6d4ff7";
import {lookupTemplate} from "./template-library.js?v=120a259b53f8";
var Rx=t=>{throw TypeError(t)};var Ax=(t,n,r)=>n.has(t)||Rx("Cannot "+r);var wn=(t,n,r)=>(Ax(t,n,"read from private field"),r?r.call(t):n.get(t)),jx=(t,n,r)=>n.has(t)?Rx("Cannot add the same private member more than once"):n instanceof WeakSet?n.add(t):n.set(t,r),ph=(t,n,r,o)=>(Ax(t,n,"write to private field"),o?o.call(t,r):n.set(t,r),r);function Iz(t,n){for(var r=0;r<n.length;r++){const o=n[r];if(typeof o!="string"&&!Array.isArray(o)){for(const l in o)if(l!=="default"&&!(l in t)){const c=Object.getOwnPropertyDescriptor(o,l);c&&Object.defineProperty(t,l,c.get?c:{enumerable:!0,get:()=>o[l]})}}}return Object.freeze(Object.defineProperty(t,Symbol.toStringTag,{value:"Module"}))}function Hz(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var hh={exports:{}},gc={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Nx;function Vz(){if(Nx)return gc;Nx=1;var t=Symbol.for("react.transitional.element"),n=Symbol.for("react.fragment");function r(o,l,c){var u=null;if(c!==void 0&&(u=""+c),l.key!==void 0&&(u=""+l.key),"key"in l){c={};for(var d in l)d!=="key"&&(c[d]=l[d])}else c=l;return l=c.ref,{$$typeof:t,type:o,key:u,ref:l!==void 0?l:null,props:c}}return gc.Fragment=n,gc.jsx=r,gc.jsxs=r,gc}var Ox;function Bz(){return Ox||(Ox=1,hh.exports=Vz()),hh.exports}var h=Bz(),mh={exports:{}},Ue={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var kx;function Uz(){if(kx)return Ue;kx=1;var t=Symbol.for("react.transitional.element"),n=Symbol.for("react.portal"),r=Symbol.for("react.fragment"),o=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),u=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),v=Symbol.for("react.memo"),b=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),S=Symbol.iterator;function C(O){return O===null||typeof O!="object"?null:(O=S&&O[S]||O["@@iterator"],typeof O=="function"?O:null)}var z={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,T={};function A(O,Z,J){this.props=O,this.context=Z,this.refs=T,this.updater=J||z}A.prototype.isReactComponent={},A.prototype.setState=function(O,Z){if(typeof O!="object"&&typeof O!="function"&&O!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,O,Z,"setState")},A.prototype.forceUpdate=function(O){this.updater.enqueueForceUpdate(this,O,"forceUpdate")};function R(){}R.prototype=A.prototype;function M(O,Z,J){this.props=O,this.context=Z,this.refs=T,this.updater=J||z}var N=M.prototype=new R;N.constructor=M,E(N,A.prototype),N.isPureReactComponent=!0;var D=Array.isArray;function k(){}var _={H:null,A:null,T:null,S:null},L=Object.prototype.hasOwnProperty;function I(O,Z,J){var re=J.ref;return{$$typeof:t,type:O,key:Z,ref:re!==void 0?re:null,props:J}}function Y(O,Z){return I(O.type,Z,O.props)}function U(O){return typeof O=="object"&&O!==null&&O.$$typeof===t}function de(O){var Z={"=":"=0",":":"=2"};return"$"+O.replace(/[=:]/g,function(J){return Z[J]})}var me=/\/+/g;function ue(O,Z){return typeof O=="object"&&O!==null&&O.key!=null?de(""+O.key):Z.toString(36)}function X(O){switch(O.status){case"fulfilled":return O.value;case"rejected":throw O.reason;default:switch(typeof O.status=="string"?O.then(k,k):(O.status="pending",O.then(function(Z){O.status==="pending"&&(O.status="fulfilled",O.value=Z)},function(Z){O.status==="pending"&&(O.status="rejected",O.reason=Z)})),O.status){case"fulfilled":return O.value;case"rejected":throw O.reason}}throw O}function le(O,Z,J,re,Ce){var Me=typeof O;(Me==="undefined"||Me==="boolean")&&(O=null);var se=!1;if(O===null)se=!0;else switch(Me){case"bigint":case"string":case"number":se=!0;break;case"object":switch(O.$$typeof){case t:case n:se=!0;break;case b:return se=O._init,le(se(O._payload),Z,J,re,Ce)}}if(se)return Ce=Ce(O),se=re===""?"."+ue(O,0):re,D(Ce)?(J="",se!=null&&(J=se.replace(me,"$&/")+"/"),le(Ce,Z,J,"",function(ye){return ye})):Ce!=null&&(U(Ce)&&(Ce=Y(Ce,J+(Ce.key==null||O&&O.key===Ce.key?"":(""+Ce.key).replace(me,"$&/")+"/")+se)),Z.push(Ce)),1;se=0;var ve=re===""?".":re+":";if(D(O))for(var be=0;be<O.length;be++)re=O[be],Me=ve+ue(re,be),se+=le(re,Z,J,Me,Ce);else if(be=C(O),typeof be=="function")for(O=be.call(O),be=0;!(re=O.next()).done;)re=re.value,Me=ve+ue(re,be++),se+=le(re,Z,J,Me,Ce);else if(Me==="object"){if(typeof O.then=="function")return le(X(O),Z,J,re,Ce);throw Z=String(O),Error("Objects are not valid as a React child (found: "+(Z==="[object Object]"?"object with keys {"+Object.keys(O).join(", ")+"}":Z)+"). If you meant to render a collection of children, use an array instead.")}return se}function Q(O,Z,J){if(O==null)return O;var re=[],Ce=0;return le(O,re,"","",function(Me){return Z.call(J,Me,Ce++)}),re}function ce(O){if(O._status===-1){var Z=O._result,J=Z();J.then(function(re){(O._status===0||O._status===-1)&&(O._status=1,O._result=re,J.status===void 0&&(J.status="fulfilled",J.value=re))},function(re){(O._status===0||O._status===-1)&&(O._status=2,O._result=re,J.status===void 0&&(J.status="rejected",J.reason=re))}),O._status===-1&&(O._status=0,O._result=J)}if(O._status===1)return O._result.default;throw O._result}var ee=typeof reportError=="function"?reportError:function(O){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Z=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof O=="object"&&O!==null&&typeof O.message=="string"?String(O.message):String(O),error:O});if(!window.dispatchEvent(Z))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",O);return}console.error(O)};function xe(O){var Z=_.T,J={};J.types=Z!==null?Z.types:null,_.T=J;try{var re=O(),Ce=_.S;Ce!==null&&Ce(J,re),typeof re=="object"&&re!==null&&typeof re.then=="function"&&re.then(k,ee)}catch(Me){ee(Me)}finally{Z!==null&&J.types!==null&&(Z.types=J.types),_.T=Z}}function oe(O){var Z=_.T;if(Z!==null){var J=Z.types;J===null?Z.types=[O]:J.indexOf(O)===-1&&J.push(O)}else xe(oe.bind(null,O))}var Be={map:Q,forEach:function(O,Z,J){Q(O,function(){Z.apply(this,arguments)},J)},count:function(O){var Z=0;return Q(O,function(){Z++}),Z},toArray:function(O){return Q(O,function(Z){return Z})||[]},only:function(O){if(!U(O))throw Error("React.Children.only expected to receive a single React element child.");return O}};return Ue.Activity=g,Ue.Children=Be,Ue.Component=A,Ue.Fragment=r,Ue.Profiler=l,Ue.PureComponent=M,Ue.StrictMode=o,Ue.Suspense=m,Ue.ViewTransition=x,Ue.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=_,Ue.__COMPILER_RUNTIME={__proto__:null,c:function(O){return _.H.useMemoCache(O)}},Ue.addTransitionType=oe,Ue.cache=function(O){return function(){return O.apply(null,arguments)}},Ue.cacheSignal=function(){return null},Ue.cloneElement=function(O,Z,J){if(O==null)throw Error("The argument must be a React element, but you passed "+O+".");var re=E({},O.props),Ce=O.key;if(Z!=null)for(Me in Z.key!==void 0&&(Ce=""+Z.key),Z)!L.call(Z,Me)||Me==="key"||Me==="__self"||Me==="__source"||Me==="ref"&&Z.ref===void 0||(re[Me]=Z[Me]);var Me=arguments.length-2;if(Me===1)re.children=J;else if(1<Me){for(var se=Array(Me),ve=0;ve<Me;ve++)se[ve]=arguments[ve+2];re.children=se}return I(O.type,Ce,re)},Ue.createContext=function(O){return O={$$typeof:u,_currentValue:O,_currentValue2:O,_threadCount:0,Provider:null,Consumer:null},O.Provider=O,O.Consumer={$$typeof:c,_context:O},O},Ue.createElement=function(O,Z,J){var re,Ce={},Me=null;if(Z!=null)for(re in Z.key!==void 0&&(Me=""+Z.key),Z)L.call(Z,re)&&re!=="key"&&re!=="__self"&&re!=="__source"&&(Ce[re]=Z[re]);var se=arguments.length-2;if(se===1)Ce.children=J;else if(1<se){for(var ve=Array(se),be=0;be<se;be++)ve[be]=arguments[be+2];Ce.children=ve}if(O&&O.defaultProps)for(re in se=O.defaultProps,se)Ce[re]===void 0&&(Ce[re]=se[re]);return I(O,Me,Ce)},Ue.createRef=function(){return{current:null}},Ue.forwardRef=function(O){return{$$typeof:d,render:O}},Ue.isValidElement=U,Ue.lazy=function(O){return{$$typeof:b,_payload:{_status:-1,_result:O},_init:ce}},Ue.memo=function(O,Z){return{$$typeof:v,type:O,compare:Z===void 0?null:Z}},Ue.startTransition=xe,Ue.unstable_useCacheRefresh=function(){return _.H.useCacheRefresh()},Ue.use=function(O){return _.H.use(O)},Ue.useActionState=function(O,Z,J){return _.H.useActionState(O,Z,J)},Ue.useCallback=function(O,Z){return _.H.useCallback(O,Z)},Ue.useContext=function(O){return _.H.useContext(O)},Ue.useDebugValue=function(){},Ue.useDeferredValue=function(O,Z){return _.H.useDeferredValue(O,Z)},Ue.useEffect=function(O,Z){return _.H.useEffect(O,Z)},Ue.useEffectEvent=function(O){return _.H.useEffectEvent(O)},Ue.useId=function(){return _.H.useId()},Ue.useImperativeHandle=function(O,Z,J){return _.H.useImperativeHandle(O,Z,J)},Ue.useInsertionEffect=function(O,Z){return _.H.useInsertionEffect(O,Z)},Ue.useLayoutEffect=function(O,Z){return _.H.useLayoutEffect(O,Z)},Ue.useMemo=function(O,Z){return _.H.useMemo(O,Z)},Ue.useOptimistic=function(O,Z){return _.H.useOptimistic(O,Z)},Ue.useReducer=function(O,Z,J){return _.H.useReducer(O,Z,J)},Ue.useRef=function(O){return _.H.useRef(O)},Ue.useState=function(O){return _.H.useState(O)},Ue.useSyncExternalStore=function(O,Z,J){return _.H.useSyncExternalStore(O,Z,J)},Ue.useTransition=function(){return _.H.useTransition()},Ue.version="19.3.1",Ue}var Dx;function lg(){return Dx||(Dx=1,mh.exports=Uz()),mh.exports}var y=lg();const Yz=Hz(y),Fo=Iz({__proto__:null,default:Yz},[y]);var gh={exports:{}},vc={},vh={exports:{}},bh={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var _x;function Xz(){return _x||(_x=1,(function(t){function n(X,le){var Q=X.length;X.push(le);e:for(;0<Q;){var ce=Q-1>>>1,ee=X[ce];if(0<l(ee,le))X[ce]=le,X[Q]=ee,Q=ce;else break e}}function r(X){return X.length===0?null:X[0]}function o(X){if(X.length===0)return null;var le=X[0],Q=X.pop();if(Q!==le){X[0]=Q;e:for(var ce=0,ee=X.length,xe=ee>>>1;ce<xe;){var oe=2*(ce+1)-1,Be=X[oe],O=oe+1,Z=X[O];if(0>l(Be,Q))O<ee&&0>l(Z,Be)?(X[ce]=Z,X[O]=Q,ce=O):(X[ce]=Be,X[oe]=Q,ce=oe);else if(O<ee&&0>l(Z,Q))X[ce]=Z,X[O]=Q,ce=O;else break e}}return le}function l(X,le){var Q=X.sortIndex-le.sortIndex;return Q!==0?Q:X.id-le.id}if(t.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;t.unstable_now=function(){return c.now()}}else{var u=Date,d=u.now();t.unstable_now=function(){return u.now()-d}}var m=[],v=[],b=1,g=null,x=3,S=!1,C=!1,z=!1,E=!1,T=typeof setTimeout=="function"?setTimeout:null,A=typeof clearTimeout=="function"?clearTimeout:null,R=typeof setImmediate<"u"?setImmediate:null;function M(X){for(var le=r(v);le!==null;){if(le.callback===null)o(v);else if(le.startTime<=X)o(v),le.sortIndex=le.expirationTime,n(m,le);else break;le=r(v)}}function N(X){if(z=!1,M(X),!C)if(r(m)!==null)C=!0,D||(D=!0,U());else{var le=r(v);le!==null&&ue(N,le.startTime-X)}}var D=!1,k=-1,_=5,L=-1;function I(){return E?!0:!(t.unstable_now()-L<_)}function Y(){if(E=!1,D){var X=t.unstable_now();L=X;var le=!0;try{e:{C=!1,z&&(z=!1,A(k),k=-1),S=!0;var Q=x;try{t:{for(M(X),g=r(m);g!==null&&!(g.expirationTime>X&&I());){var ce=g.callback;if(typeof ce=="function"){g.callback=null,x=g.priorityLevel;var ee=ce(g.expirationTime<=X);if(X=t.unstable_now(),typeof ee=="function"){g.callback=ee,M(X),le=!0;break t}g===r(m)&&o(m),M(X)}else o(m);g=r(m)}if(g!==null)le=!0;else{var xe=r(v);xe!==null&&ue(N,xe.startTime-X),le=!1}}break e}finally{g=null,x=Q,S=!1}le=void 0}}finally{le?U():D=!1}}}var U;if(typeof R=="function")U=function(){R(Y)};else if(typeof MessageChannel<"u"){var de=new MessageChannel,me=de.port2;de.port1.onmessage=Y,U=function(){me.postMessage(null)}}else U=function(){T(Y,0)};function ue(X,le){k=T(function(){X(t.unstable_now())},le)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(X){X.callback=null},t.unstable_forceFrameRate=function(X){0>X||125<X?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):_=0<X?Math.floor(1e3/X):5},t.unstable_getCurrentPriorityLevel=function(){return x},t.unstable_next=function(X){switch(x){case 1:case 2:case 3:var le=3;break;default:le=x}var Q=x;x=le;try{return X()}finally{x=Q}},t.unstable_requestPaint=function(){E=!0},t.unstable_runWithPriority=function(X,le){switch(X){case 1:case 2:case 3:case 4:case 5:break;default:X=3}var Q=x;x=X;try{return le()}finally{x=Q}},t.unstable_scheduleCallback=function(X,le,Q){var ce=t.unstable_now();switch(typeof Q=="object"&&Q!==null?(Q=Q.delay,Q=typeof Q=="number"&&0<Q?ce+Q:ce):Q=ce,X){case 1:var ee=-1;break;case 2:ee=250;break;case 5:ee=1073741823;break;case 4:ee=1e4;break;default:ee=5e3}return ee=Q+ee,X={id:b++,callback:le,priorityLevel:X,startTime:Q,expirationTime:ee,sortIndex:-1},Q>ce?(X.sortIndex=Q,n(v,X),r(m)===null&&X===r(v)&&(z?(A(k),k=-1):z=!0,ue(N,Q-ce))):(X.sortIndex=ee,n(m,X),C||S||(C=!0,D||(D=!0,U()))),X},t.unstable_shouldYield=I,t.unstable_wrapCallback=function(X){var le=x;return function(){var Q=x;x=le;try{return X.apply(this,arguments)}finally{x=Q}}}})(bh)),bh}var $x;function Fz(){return $x||($x=1,vh.exports=Xz()),vh.exports}var xh={exports:{}},Sn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Lx;function Gz(){if(Lx)return Sn;Lx=1;var t=lg();function n(b){var g="https://react.dev/errors/"+b;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)g+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+b+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function r(){}var o={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},l=Symbol.for("react.portal"),c=Symbol.for("react.recoverable"),u=Symbol.for("react.optimistic_key");function d(b,g,x){var S=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:S==null?null:S===u?u:""+S,children:b,containerInfo:g,implementation:x}}var m=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function v(b,g){if(b==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return Sn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=o,Sn.browser=function(b){return{$$typeof:c,_reason:b}},Sn.createPortal=function(b,g){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(n(299));return d(b,g,null,x)},Sn.flushSync=function(b){var g=m.T,x=o.p;try{if(m.T=null,o.p=2,b)return b()}finally{m.T=g,o.p=x,o.d.f()}},Sn.preconnect=function(b,g){typeof b=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,o.d.C(b,g))},Sn.prefetchDNS=function(b){typeof b=="string"&&o.d.D(b)},Sn.preinit=function(b,g){if(typeof b=="string"&&g&&typeof g.as=="string"){var x=g.as,S=v(x,g.crossOrigin),C=typeof g.integrity=="string"?g.integrity:void 0,z=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;x==="style"?o.d.S(b,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:S,integrity:C,fetchPriority:z}):x==="script"&&o.d.X(b,{crossOrigin:S,integrity:C,fetchPriority:z,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},Sn.preinitModule=function(b,g){if(typeof b=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var x=v(g.as,g.crossOrigin);o.d.M(b,{crossOrigin:x,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&o.d.M(b)},Sn.preload=function(b,g){if(typeof b=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var x=g.as,S=v(x,g.crossOrigin);o.d.L(b,x,{crossOrigin:S,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},Sn.preloadModule=function(b,g){if(typeof b=="string")if(g){var x=v(g.as,g.crossOrigin);o.d.m(b,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:x,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else o.d.m(b)},Sn.requestFormReset=function(b){o.d.r(b)},Sn.unstable_batchedUpdates=function(b,g){return b(g)},Sn.useFormState=function(b,g,x){return m.H.useFormState(b,g,x)},Sn.useFormStatus=function(){return m.H.useHostTransitionStatus()},Sn.version="19.3.1",Sn}var Px;function pw(){if(Px)return xh.exports;Px=1;function t(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(t)}catch(n){console.error(n)}}return t(),xh.exports=Gz(),xh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ix;function qz(){if(Ix)return vc;Ix=1;var t=Fz(),n=lg(),r=pw();function o(e){var a="https://react.dev/errors/"+e;if(1<arguments.length){a+="?args[]="+encodeURIComponent(arguments[1]);for(var i=2;i<arguments.length;i++)a+="&args[]="+encodeURIComponent(arguments[i])}return"Minified React error #"+e+"; visit "+a+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function c(e){for(var a=e,i=a;i&&!i.alternate;)a=i,(a.flags&4098)!==0&&(e=a.return),i=a.return;for(;a.return;)a=a.return;return a.tag===3?e:null}function u(e){if(e.tag===13){var a=e.memoizedState;if(a===null&&(e=e.alternate,e!==null&&(a=e.memoizedState)),a!==null)return a.dehydrated}return null}function d(e){if(e.tag===31){var a=e.memoizedState;if(a===null&&(e=e.alternate,e!==null&&(a=e.memoizedState)),a!==null)return a.dehydrated}return null}function m(e){if(c(e)!==e)throw Error(o(188))}function v(e){var a=e.alternate;if(!a){if(a=c(e),a===null)throw Error(o(188));return a!==e?null:e}for(var i=e,s=a;;){var f=i.return;if(f===null)break;var p=f.alternate;if(p===null){if(s=f.return,s!==null){i=s;continue}break}if(f.child===p.child){for(p=f.child;p;){if(p===i)return m(f),e;if(p===s)return m(f),a;p=p.sibling}throw Error(o(188))}if(i.return!==s.return)i=f,s=p;else{for(var w=!1,j=f.child;j;){if(j===i){w=!0,i=f,s=p;break}if(j===s){w=!0,s=f,i=p;break}j=j.sibling}if(!w){for(j=p.child;j;){if(j===i){w=!0,i=p,s=f;break}if(j===s){w=!0,s=p,i=f;break}j=j.sibling}if(!w)throw Error(o(189))}}if(i.alternate!==s)throw Error(o(190))}if(i.tag!==3)throw Error(o(188));return i.stateNode.current===i?e:a}function b(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e;for(e=e.child;e!==null;){if(a=b(e),a!==null)return a;e=e.sibling}return null}function g(e,a,i,s,f,p){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&i(e,s,f,p)||(e.tag!==22||e.memoizedState===null)&&(a||e.tag!==5&&e.tag!==27)&&g(e.child,a,i,s,f,p))return!0;e=e.sibling}return!1}function x(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function S(e){var a=!1;for(e=e.return;e!==null&&(e.tag===4&&(a=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return a}function C(e){var a=[null,null],i=x(e);return i===null||z(a,e,i.child,{foundSelf:!1}),a}function z(e,a,i,s){for(;i!==null;){if(i===a)s.foundSelf=!0;else if(i.tag===5||i.tag===27||i.tag===6){if(s.foundSelf)return e[1]=i,!0;e[0]=i}else if((i.tag!==22||i.memoizedState===null)&&z(e,a,i.child,s))return!0;i=i.sibling}return!1}function E(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(o(559))}}var T=null,A=null;function R(e,a,i){return e===i?!0:e===a?(T=e,!0):!1}function M(e,a,i){return e===i?(A=e,!1):e===a?(A!==null&&(T=e),!0):!1}function N(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function D(e,a,i){for(var s=0,f=e;f;f=i(f))s++;f=0;for(var p=a;p;p=i(p))f++;for(;0<s-f;)e=i(e),s--;for(;0<f-s;)a=i(a),f--;for(;s--;){if(e===a||a!==null&&e===a.alternate)return e;e=i(e),a=i(a)}return null}var k=Object.assign,_=Symbol.for("react.element"),L=Symbol.for("react.transitional.element"),I=Symbol.for("react.portal"),Y=Symbol.for("react.fragment"),U=Symbol.for("react.strict_mode"),de=Symbol.for("react.profiler"),me=Symbol.for("react.consumer"),ue=Symbol.for("react.context"),X=Symbol.for("react.forward_ref"),le=Symbol.for("react.suspense"),Q=Symbol.for("react.suspense_list"),ce=Symbol.for("react.memo"),ee=Symbol.for("react.lazy"),xe=Symbol.for("react.activity"),oe=Symbol.for("react.legacy_hidden"),Be=Symbol.for("react.memo_cache_sentinel"),O=Symbol.for("react.view_transition"),Z=Symbol.for("react.recoverable"),J=Symbol.iterator;function re(e){return e===null||typeof e!="object"?null:(e=J&&e[J]||e["@@iterator"],typeof e=="function"?e:null)}var Ce=Symbol.for("react.client.reference");function Me(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Ce?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Y:return"Fragment";case de:return"Profiler";case U:return"StrictMode";case le:return"Suspense";case Q:return"SuspenseList";case xe:return"Activity";case O:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case I:return"Portal";case ue:return e.displayName||"Context";case me:return(e._context.displayName||"Context")+".Consumer";case X:var a=e.render;return e=e.displayName,e||(e=a.displayName||a.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ce:return a=e.displayName||null,a!==null?a:Me(e.type)||"Memo";case ee:a=e._payload,e=e._init;try{return Me(e(a))}catch{}}return null}var se=Array.isArray,ve=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,be=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ye={pending:!1,data:null,method:null,action:null},Se=[],F=-1;function ne(e){return{current:e}}function ze(e){0>F||(e.current=Se[F],Se[F]=null,F--)}function Ne(e,a){F++,Se[F]=e.current,e.current=a}var St=ne(null),Mt=ne(null),Rt=ne(null),ut=ne(null);function Vt(e,a){switch(Ne(Rt,a),Ne(Mt,e),Ne(St,null),a.nodeType){case 9:case 11:e=(e=a.documentElement)&&(e=e.namespaceURI)?Lb(e):0;break;default:if(e=a.tagName,a=a.namespaceURI)a=Lb(a),e=Pb(a,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}ze(St),Ne(St,e)}function Jt(){ze(St),ze(Mt),ze(Rt)}function Vn(e){var a=e.memoizedState;a!==null&&(Us._currentValue=a.memoizedState,Ne(ut,e)),a=St.current;var i=Pb(a,e.type);a!==i&&(Ne(Mt,e),Ne(St,i))}function An(e){Mt.current===e&&(ze(St),ze(Mt)),ut.current===e&&(ze(ut),Us._currentValue=ye)}var ha,Wa;function jn(e){if(ha===void 0)try{throw Error()}catch(i){var a=i.stack.trim().match(/\n( *(at )?)/);ha=a&&a[1]||"",Wa=-1<i.stack.indexOf(`
    at`)?" (<anonymous>)":-1<i.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ha+e+Wa}var ma=!1;function ga(e,a){if(!e||ma)return"";ma=!0;var i=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(a){var ie=function(){throw Error()};if(Object.defineProperty(ie.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(ie,[])}catch(we){var H=we}Reflect.construct(e,[],ie)}else{try{ie.call()}catch(we){H=we}ie=!1;try{var q=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),ie=!0,new e}finally{ie&&(q!==void 0?Object.defineProperty(e.prototype,"props",q):delete e.prototype.props)}}}else{try{throw Error()}catch(we){H=we}(ie=e())&&typeof ie.catch=="function"&&ie.catch(function(){})}}catch(we){if(we&&H&&typeof we.stack=="string")return[we.stack,H.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var f=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");f&&f.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var p=s.DetermineComponentFrameRoot(),w=p[0],j=p[1];if(w&&j){var $=w.split(`
`),B=j.split(`
`);for(f=s=0;s<$.length&&!$[s].includes("DetermineComponentFrameRoot");)s++;for(;f<B.length&&!B[f].includes("DetermineComponentFrameRoot");)f++;if(s===$.length||f===B.length)for(s=$.length-1,f=B.length-1;1<=s&&0<=f&&$[s]!==B[f];)f--;for(;1<=s&&0<=f;s--,f--)if($[s]!==B[f]){if(s!==1||f!==1)do if(s--,f--,0>f||$[s]!==B[f]){var W=`
`+$[s].replace(" at new "," at ");return e.displayName&&W.includes("<anonymous>")&&(W=W.replace("<anonymous>",e.displayName)),W}while(1<=s&&0<=f);break}}}finally{ma=!1,Error.prepareStackTrace=i}return(i=e?e.displayName||e.name:"")?jn(i):""}function Za(e,a){switch(e.tag){case 26:case 27:case 5:return jn(e.type);case 16:return jn("Lazy");case 13:return e.child!==a&&a!==null?jn("Suspense Fallback"):jn("Suspense");case 19:return jn("SuspenseList");case 0:case 15:return ga(e.type,!1);case 11:return ga(e.type.render,!1);case 1:return ga(e.type,!0);case 31:return jn("Activity");case 30:return jn("ViewTransition");default:return""}}function Zn(e){try{var a="",i=null;do a+=Za(e,i),i=e,e=e.return;while(e);return a}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var Oa=Object.prototype.hasOwnProperty,Qa=t.unstable_scheduleCallback,Te=t.unstable_cancelCallback,Oe=t.unstable_shouldYield,st=t.unstable_requestPaint,Xe=t.unstable_now,gt=t.unstable_getCurrentPriorityLevel,Bt=t.unstable_ImmediatePriority,te=t.unstable_UserBlockingPriority,pe=t.unstable_NormalPriority,_e=t.unstable_LowPriority,fe=t.unstable_IdlePriority,Ie=t.log,Bn=t.unstable_setDisableYieldValue,Ja=null,on=null;function Ut(e){if(typeof Ie=="function"&&Bn(e),on&&typeof on.setStrictMode=="function")try{on.setStrictMode(Ja,e)}catch{}}var sn=Math.clz32?Math.clz32:er,Qi=Math.log,Ji=Math.LN2;function er(e){return e>>>=0,e===0?32:31-(Qi(e)/Ji|0)|0}var Ti=256,ei=262144,ka=4194304;function Ei(e){var a=e&42;if(a!==0)return a;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Da(e,a,i){var s=e.pendingLanes;if(s===0)return 0;var f=0,p=e.suspendedLanes,w=e.pingedLanes;e=e.warmLanes;var j=s&134217727;return j!==0?(s=j&~p,s!==0?f=Ei(s):(w&=j,w!==0?f=Ei(w):i||(i=j&~e,i!==0&&(f=Ei(i))))):(j=s&~p,j!==0?f=Ei(j):w!==0?f=Ei(w):i||(i=s&~e,i!==0&&(f=Ei(i)))),f===0?0:a!==0&&a!==f&&(a&p)===0&&(p=f&-f,i=a&-a,p>=i||p===32&&(i&4194048)!==0)?a:f}function _a(e,a){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&a)===0}function tr(e,a){(a&8)!==0&&(a|=a&32);var i=e.entangledLanes;if(i!==0)for(e=e.entanglements,i&=a;0<i;){var s=31-sn(i),f=1<<s;a|=e[s],i&=~f}return a}function Cl(e,a){switch(e){case 1:case 2:case 4:case 8:case 64:return a+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return a+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function $a(){var e=ka;return ka<<=1,(ka&62914560)===0&&(ka=4194304),e}function es(e){for(var a=[],i=0;31>i;i++)a.push(e);return a}function zi(e,a){e.pendingLanes|=a,a!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function ts(e,a,i,s,f,p){var w=e.pendingLanes;e.pendingLanes=i,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=i,e.entangledLanes&=i,e.errorRecoveryDisabledLanes&=i,e.shellSuspendCounter=0;var j=e.entanglements,$=e.expirationTimes,B=e.hiddenUpdates;for(i=w&~i;0<i;){var W=31-sn(i),ie=1<<W;j[W]=0,$[W]=-1;var H=B[W];if(H!==null)for(B[W]=null,W=0;W<H.length;W++){var q=H[W];q!==null&&(q.lane&=-536870913)}i&=~ie}s!==0&&La(e,s,0),p!==0&&f===0&&e.tag!==0&&(e.suspendedLanes|=p&~(w&~a))}function La(e,a,i){e.pendingLanes|=a,e.suspendedLanes&=~a;var s=31-sn(a);e.entangledLanes|=a,e.entanglements[s]=e.entanglements[s]|1073741824|i&261930}function ns(e,a){var i=e.entangledLanes|=a;for(e=e.entanglements;i;){var s=31-sn(i),f=1<<s;f&a|e[s]&a&&(e[s]|=a),i&=~f}}function Wr(e,a){var i=a&-a;return i=(i&42)!==0?1:nr(i),(i&(e.suspendedLanes|a))!==0?0:i}function nr(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function va(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function ba(){var e=be.p;return e!==0?e:(e=window.event,e===void 0?32:wx(e.type))}function Zr(e,a){var i=be.p;try{return be.p=e,a()}finally{be.p=i}}var Lt=Math.random().toString(36).slice(2),jt="__reactFiber$"+Lt,pn="__reactProps$"+Lt,Qn="__reactContainer$"+Lt,Tl="__reactEvents$"+Lt,as="__reactListeners$"+Lt,is="__reactHandles$"+Lt,ar="__reactResources$"+Lt,Qr="__reactMarker$"+Lt,rs="__reactLoad$"+Lt;function os(e){delete e[jt],delete e[pn],delete e[as],delete e[is]}function Pa(e){var a;if(a=e[jt])return a;for(var i=e.parentNode;i;){if(a=i[Qn]||i[jt]){if(i=a.alternate,a.child!==null||i!==null&&i.child!==null)for(e=tx(e);e!==null;){if(i=e[jt])return i;e=tx(e)}return a}e=i,i=e.parentNode}return null}function Jr(e){if(e=e[jt]||e[Qn]){var a=e.tag;if(a===5||a===6||a===13||a===31||a===26||a===27||a===3)return e}return null}function K(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e.stateNode;throw Error(o(33))}function he(e){var a=e[ar];return a||(a=e[ar]={hoistableStyles:new Map,hoistableScripts:new Map}),a}function ge(e){e[Qr]=!0}function ke(e){e[rs]=void 0}var Ye=new Set,He={};function Ke(e,a){vt(e,a),vt(e+"Capture",a)}function vt(e,a){for(He[e]=a,e=0;e<a.length;e++)Ye.add(a[e])}var ft=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Le={},Fe={};function lt(e){return Oa.call(Fe,e)?!0:Oa.call(Le,e)?!1:ft.test(e)?Fe[e]=!0:(Le[e]=!0,!1)}var $e=!1;function en(){var e=$e;return $e=!1,e}function Nt(e,a,i){if(lt(a))if(i===null)e.removeAttribute(a);else{switch(typeof i){case"undefined":case"function":case"symbol":e.removeAttribute(a);return;case"boolean":var s=a.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){e.removeAttribute(a);return}}e.setAttribute(a,i)}}function Jn(e,a,i){if(i===null)e.removeAttribute(a);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttribute(a,i)}}function Yt(e,a,i,s){if(s===null)e.removeAttribute(i);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(i);return}e.setAttributeNS(a,i,s)}}function Xt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ss(e){var a=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(a==="checkbox"||a==="radio")}function El(e,a,i){var s=Object.getOwnPropertyDescriptor(e.constructor.prototype,a);if(!e.hasOwnProperty(a)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var f=s.get,p=s.set;return Object.defineProperty(e,a,{configurable:!0,get:function(){return f.call(this)},set:function(w){i=""+w,p.call(this,w)}}),Object.defineProperty(e,a,{enumerable:s.enumerable}),{getValue:function(){return i},setValue:function(w){i=""+w},stopTracking:function(){e._valueTracker=null,delete e[a]}}}}function Mi(e){if(!e._valueTracker){var a=ss(e)?"checked":"value";e._valueTracker=El(e,a,""+e[a])}}function ls(e){if(!e)return!1;var a=e._valueTracker;if(!a)return!0;var i=a.getValue(),s="";return e&&(s=ss(e)?e.checked?"true":"false":e.value),e=s,e!==i?(a.setValue(e),!0):!1}var Qc=/[\n"\\]/g;function zt(e){return e.replace(Qc,function(a){return"\\"+a.charCodeAt(0).toString(16)+" "})}function En(e,a,i,s,f,p,w,j){e.name="",w!=null&&typeof w!="function"&&typeof w!="symbol"&&typeof w!="boolean"?e.type=w:e.removeAttribute("type"),a!=null?w==="number"?(a===0&&e.value===""||e.value!=a)&&(e.value=""+Xt(a)):e.value!==""+Xt(a)&&(e.value=""+Xt(a)):w!=="submit"&&w!=="reset"||e.removeAttribute("value"),a!=null?w==="number"&&e.value==a?cs(e,Xt(e.value)):cs(e,Xt(a)):i!=null?cs(e,Xt(i)):s!=null&&e.removeAttribute("value"),f==null&&p!=null&&(e.defaultChecked=!!p),f!=null&&(e.checked=f&&typeof f!="function"&&typeof f!="symbol"),j!=null&&typeof j!="function"&&typeof j!="symbol"&&typeof j!="boolean"?e.name=""+Xt(j):e.removeAttribute("name")}function ir(e,a,i,s,f,p,w,j){if(p!=null&&typeof p!="function"&&typeof p!="symbol"&&typeof p!="boolean"&&(e.type=p),a!=null||i!=null){if(!(p!=="submit"&&p!=="reset"||a!=null)){Mi(e);return}i=i!=null?""+Xt(i):"",a=a!=null?""+Xt(a):i,j||a===e.value||(e.value=a),e.defaultValue=a}s=s??f,s=typeof s!="function"&&typeof s!="symbol"&&!!s,e.checked=j?e.checked:!!s,e.defaultChecked=!!s,w!=null&&typeof w!="function"&&typeof w!="symbol"&&typeof w!="boolean"&&(e.name=w),Mi(e)}function cs(e,a){e.defaultValue!==""+a&&(e.defaultValue=""+a)}function Un(e,a,i,s){if(e=e.options,a){a={};for(var f=0;f<i.length;f++)a["$"+i[f]]=!0;for(i=0;i<e.length;i++)f=a.hasOwnProperty("$"+e[i].value),e[i].selected!==f&&(e[i].selected=f),f&&s&&(e[i].defaultSelected=!0)}else{for(i=""+Xt(i),a=null,f=0;f<e.length;f++){if(e[f].value===i){e[f].selected=!0,s&&(e[f].defaultSelected=!0);return}a!==null||e[f].disabled||(a=e[f])}a!==null&&(a.selected=!0)}}function us(e,a,i){if(a!=null&&(a=""+Xt(a),a!==e.value&&(e.value=a),i==null)){e.defaultValue!==a&&(e.defaultValue=a);return}e.defaultValue=i!=null?""+Xt(i):""}function ea(e,a,i,s){if(a==null){if(s!=null){if(i!=null)throw Error(o(92));if(se(s)){if(1<s.length)throw Error(o(93));s=s[0]}i=s}i==null&&(i=""),a=i}i=Xt(a),e.defaultValue=i,s=e.textContent,s===i&&s!==""&&s!==null&&(e.value=s),Mi(e)}function Nn(e,a){if(a){var i=e.firstChild;if(i&&i===e.lastChild&&i.nodeType===3){i.nodeValue=a;return}}e.textContent=a}var rr=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function zl(e,a,i){var s=a.indexOf("--")===0;i==null||typeof i=="boolean"||i===""?s?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="":s?e.setProperty(a,i):typeof i!="number"||i===0||rr.has(a)?a==="float"?e.cssFloat=i:e[a]=(""+i).trim():e[a]=i+"px"}function ta(e,a,i){if(a!=null&&typeof a!="object")throw Error(o(62));if(e=e.style,i!=null){for(var s in i)!i.hasOwnProperty(s)||a!=null&&a.hasOwnProperty(s)||(s.indexOf("--")===0?e.setProperty(s,""):s==="float"?e.cssFloat="":e[s]="",$e=!0);for(var f in a)s=a[f],a.hasOwnProperty(f)&&i[f]!==s&&(zl(e,f,s),$e=!0)}else for(var p in a)a.hasOwnProperty(p)&&zl(e,p,a[p])}function eo(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ml=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Rl=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function hn(e){return Rl.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function On(){}var to=null;function no(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var rt=null,ln=null;function xa(e){var a=Jr(e);if(a&&(e=a.stateNode)){var i=e[pn]||null;e:switch(e=a.stateNode,a.type){case"input":if(En(e,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name),a=i.name,i.type==="radio"&&a!=null){for(i=e;i.parentNode;)i=i.parentNode;for(i=i.querySelectorAll('input[name="'+zt(""+a)+'"][type="radio"]'),a=0;a<i.length;a++){var s=i[a];if(s!==e&&s.form===e.form){var f=s[pn]||null;if(!f)throw Error(o(90));En(s,f.value,f.defaultValue,f.defaultValue,f.checked,f.defaultChecked,f.type,f.name)}}for(a=0;a<i.length;a++)s=i[a],s.form===e.form&&ls(s)}break e;case"textarea":us(e,i.value,i.defaultValue);break e;case"select":a=i.value,a!=null&&Un(e,!!i.multiple,a,!1)}}}var na=!1;function ao(e,a,i){if(na)return e(a,i);na=!0;try{var s=e(a);return s}finally{if(na=!1,(rt!==null||ln!==null)&&(Qu(),rt&&(a=rt,e=ln,ln=rt=null,xa(a),e)))for(a=0;a<e.length;a++)xa(e[a])}}function Ri(e,a){var i=e.stateNode;if(i===null)return null;var s=i[pn]||null;if(s===null)return null;i=s[a];e:switch(a){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(e=e.type,s=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!s;break e;default:e=!1}if(e)return null;if(i&&typeof i!="function")throw Error(o(231,a,typeof i));return i}var mn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),io=!1;if(mn)try{var Al={};Object.defineProperty(Al,"passive",{get:function(){io=!0}}),window.addEventListener("test",Al,Al),window.removeEventListener("test",Al,Al)}catch{io=!1}var or=null,Zd=null,Jc=null;function k1(){if(Jc)return Jc;var e,a=Zd,i=a.length,s,f="value"in or?or.value:or.textContent,p=f.length;for(e=0;e<i&&a[e]===f[e];e++);var w=i-e;for(s=1;s<=w&&a[i-s]===f[p-s];s++);return Jc=f.slice(e,1<s?1-s:void 0)}function eu(e){var a=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&a===13&&(e=13)):e=a,e===10&&(e=13),32<=e||e===13?e:0}function tu(){return!0}function D1(){return!1}function kn(e){function a(i,s,f,p,w){this._reactName=i,this._targetInst=f,this.type=s,this.nativeEvent=p,this.target=w,this.currentTarget=null;for(var j in e)e.hasOwnProperty(j)&&(i=e[j],this[j]=i?i(p):p[j]);return this.isDefaultPrevented=(p.defaultPrevented!=null?p.defaultPrevented:p.returnValue===!1)?tu:D1,this.isPropagationStopped=D1,this}return k(a.prototype,{preventDefault:function(){this.defaultPrevented=!0;var i=this.nativeEvent;i&&(i.preventDefault?i.preventDefault():typeof i.returnValue!="unknown"&&(i.returnValue=!1),this.isDefaultPrevented=tu)},stopPropagation:function(){var i=this.nativeEvent;i&&(i.stopPropagation?i.stopPropagation():typeof i.cancelBubble!="unknown"&&(i.cancelBubble=!0),this.isPropagationStopped=tu)},persist:function(){},isPersistent:tu}),a}var sr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},nu=kn(sr),jl=k({},sr,{view:0,detail:0}),uT=kn(jl),Qd,Jd,Nl,au=k({},jl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:t0,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Nl&&(Nl&&e.type==="mousemove"?(Qd=e.screenX-Nl.screenX,Jd=e.screenY-Nl.screenY):Jd=Qd=0,Nl=e),Qd)},movementY:function(e){return"movementY"in e?e.movementY:Jd}}),_1=kn(au),fT=k({},au,{dataTransfer:0}),dT=kn(fT),pT=k({},jl,{relatedTarget:0}),e0=kn(pT),hT=k({},sr,{animationName:0,elapsedTime:0,pseudoElement:0}),mT=kn(hT),gT=k({},sr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),vT=kn(gT),bT=k({},sr,{data:0}),$1=kn(bT),xT={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},yT={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},wT={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ST(e){var a=this.nativeEvent;return a.getModifierState?a.getModifierState(e):(e=wT[e])?!!a[e]:!1}function t0(){return ST}var CT=k({},jl,{key:function(e){if(e.key){var a=xT[e.key]||e.key;if(a!=="Unidentified")return a}return e.type==="keypress"?(e=eu(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?yT[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:t0,charCode:function(e){return e.type==="keypress"?eu(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?eu(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),TT=kn(CT),ET=k({},au,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),L1=kn(ET),zT=k({},sr,{submitter:0}),MT=kn(zT),RT=k({},jl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:t0}),AT=kn(RT),jT=k({},sr,{propertyName:0,elapsedTime:0,pseudoElement:0}),NT=kn(jT),OT=k({},au,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),kT=kn(OT),DT=k({},sr,{newState:0,oldState:0,source:0}),_T=kn(DT),$T=[9,13,27,32],n0=mn&&"CompositionEvent"in window,Ol=null;mn&&"documentMode"in document&&(Ol=document.documentMode);var LT=mn&&"TextEvent"in window&&!Ol,P1=mn&&(!n0||Ol&&8<Ol&&11>=Ol),I1=" ",H1=!1;function V1(e,a){switch(e){case"keyup":return $T.indexOf(a.keyCode)!==-1;case"keydown":return a.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function B1(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var fs=!1;function PT(e,a){switch(e){case"compositionend":return B1(a);case"keypress":return a.which!==32?null:(H1=!0,I1);case"textInput":return e=a.data,e===I1&&H1?null:e;default:return null}}function IT(e,a){if(fs)return e==="compositionend"||!n0&&V1(e,a)?(e=k1(),Jc=Zd=or=null,fs=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(a.ctrlKey||a.altKey||a.metaKey)||a.ctrlKey&&a.altKey){if(a.char&&1<a.char.length)return a.char;if(a.which)return String.fromCharCode(a.which)}return null;case"compositionend":return P1&&a.locale!=="ko"?null:a.data;default:return null}}var HT={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function U1(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a==="input"?!!HT[e.type]:a==="textarea"}function Y1(e,a,i,s){rt?ln?ln.push(s):ln=[s]:rt=s,a=rf(a,"onChange"),0<a.length&&(i=new nu("onChange","change",null,i,s),e.push({event:i,listeners:a}))}var kl=null,Dl=null;function VT(e){Nb(e,0)}function iu(e){var a=K(e);if(ls(a))return e}function X1(e,a){if(e==="change")return a}var F1=!1;if(mn){var a0;if(mn){var i0="oninput"in document;if(!i0){var G1=document.createElement("div");G1.setAttribute("oninput","return;"),i0=typeof G1.oninput=="function"}a0=i0}else a0=!1;F1=a0&&(!document.documentMode||9<document.documentMode)}function q1(){kl&&(kl.detachEvent("onpropertychange",K1),Dl=kl=null)}function K1(e){if(e.propertyName==="value"&&iu(Dl)){var a=[];Y1(a,Dl,e,no(e)),ao(VT,a)}}function BT(e,a,i){e==="focusin"?(q1(),kl=a,Dl=i,kl.attachEvent("onpropertychange",K1)):e==="focusout"&&q1()}function UT(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return iu(Dl)}function YT(e,a){if(e==="click")return iu(a)}function XT(e,a){if(e==="input"||e==="change")return iu(a)}function FT(e,a){return e===a&&(e!==0||1/e===1/a)||e!==e&&a!==a}var aa=typeof Object.is=="function"?Object.is:FT;function _l(e,a){if(aa(e,a))return!0;if(typeof e!="object"||e===null||typeof a!="object"||a===null)return!1;var i=Object.keys(e),s=Object.keys(a);if(i.length!==s.length)return!1;for(s=0;s<i.length;s++){var f=i[s];if(!Oa.call(a,f)||!aa(e[f],a[f]))return!1}return!0}function r0(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function W1(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Z1(e,a){var i=W1(e);e=0;for(var s;i;){if(i.nodeType===3){if(s=e+i.textContent.length,e<=a&&s>=a)return{node:i,offset:a-e};e=s}e:{for(;i;){if(i.nextSibling){i=i.nextSibling;break e}i=i.parentNode}i=void 0}i=W1(i)}}function Q1(e,a){return e&&a?e===a?!0:e&&e.nodeType===3?!1:a&&a.nodeType===3?Q1(e,a.parentNode):"contains"in e?e.contains(a):e.compareDocumentPosition?!!(e.compareDocumentPosition(a)&16):!1:!1}function J1(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var a=r0(e.document);a instanceof e.HTMLIFrameElement;){try{var i=typeof a.contentWindow.location.href=="string"}catch{i=!1}if(i)e=a.contentWindow;else break;a=r0(e.document)}return a}function o0(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a&&(a==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||a==="textarea"||e.contentEditable==="true")}var GT=mn&&"documentMode"in document&&11>=document.documentMode,ds=null,s0=null,$l=null,l0=!1;function e2(e,a,i){var s=i.window===i?i.document:i.nodeType===9?i:i.ownerDocument;l0||ds==null||ds!==r0(s)||(s=ds,"selectionStart"in s&&o0(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),$l&&_l($l,s)||($l=s,s=rf(s0,"onSelect"),0<s.length&&(a=new nu("onSelect","select",null,a,i),e.push({event:a,listeners:s}),a.target=ds)))}function ro(e,a){var i={};return i[e.toLowerCase()]=a.toLowerCase(),i["Webkit"+e]="webkit"+a,i["Moz"+e]="moz"+a,i}var ps={animationend:ro("Animation","AnimationEnd"),animationiteration:ro("Animation","AnimationIteration"),animationstart:ro("Animation","AnimationStart"),transitionrun:ro("Transition","TransitionRun"),transitionstart:ro("Transition","TransitionStart"),transitioncancel:ro("Transition","TransitionCancel"),transitionend:ro("Transition","TransitionEnd")},c0={},t2={};mn&&(t2=document.createElement("div").style,"AnimationEvent"in window||(delete ps.animationend.animation,delete ps.animationiteration.animation,delete ps.animationstart.animation),"TransitionEvent"in window||delete ps.transitionend.transition);function oo(e){if(c0[e])return c0[e];if(!ps[e])return e;var a=ps[e],i;for(i in a)if(a.hasOwnProperty(i)&&i in t2)return c0[e]=a[i];return e}var n2=oo("animationend"),a2=oo("animationiteration"),i2=oo("animationstart"),qT=oo("transitionrun"),KT=oo("transitionstart"),WT=oo("transitioncancel"),r2=oo("transitionend"),o2=new Map,u0="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");u0.push("scrollEnd");function Ia(e,a){o2.set(e,a),Ke(a,[e])}var ZT=0;function Ai(e,a){if(e.name!=null&&e.name!=="auto")return e.name;if(a.autoName!==null)return a.autoName;e=Ua.identifierPrefix;var i=ZT++;return e="_"+e+"t_"+i.toString(32)+"_",a.autoName=e}function s2(e){if(e==null||typeof e=="string")return e;var a=null,i=ks;if(i!==null)for(var s=0;s<i.length;s++){var f=e[i[s]];if(f!=null){if(f==="none")return"none";a=a==null?f:a+(" "+f)}}return a??e.default}function ji(e,a){return e=s2(e),a=s2(a),a==null?e==="auto"?null:e:a==="auto"?null:a}var ru=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var a=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(a))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},ya=[],hs=0,f0=0;function ou(){for(var e=hs,a=f0=hs=0;a<e;){var i=ya[a];ya[a++]=null;var s=ya[a];ya[a++]=null;var f=ya[a];ya[a++]=null;var p=ya[a];if(ya[a++]=null,s!==null&&f!==null){var w=s.pending;w===null?f.next=f:(f.next=w.next,w.next=f),s.pending=f}p!==0&&l2(i,f,p)}}function su(e,a,i,s){ya[hs++]=e,ya[hs++]=a,ya[hs++]=i,ya[hs++]=s,f0|=s,e.lanes|=s,e=e.alternate,e!==null&&(e.lanes|=s)}function d0(e,a,i,s){return su(e,a,i,s),lu(e)}function so(e,a){return su(e,null,null,a),lu(e)}function l2(e,a,i){e.lanes|=i;var s=e.alternate;s!==null&&(s.lanes|=i);for(var f=!1,p=e.return;p!==null;)p.childLanes|=i,s=p.alternate,s!==null&&(s.childLanes|=i),p.tag===22&&(e=p.stateNode,e===null||e._visibility&1||(f=!0)),e=p,p=p.return;return e.tag===3?(p=e.stateNode,f&&a!==null&&(f=31-sn(i),e=p.hiddenUpdates,s=e[f],s===null?e[f]=[a]:s.push(a),a.lane=i|536870912),p):null}function lu(e){if(50<ic)throw ic=0,Zu=null,Error(o(185));for(var a=e.return;a!==null;)e=a,a=e.return;return e.tag===3?e.stateNode:null}var ms={};function QT(e,a,i,s){this.tag=e,this.key=i,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=a,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Yn(e,a,i,s){return new QT(e,a,i,s)}function p0(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ni(e,a){var i=e.alternate;return i===null?(i=Yn(e.tag,a,e.key,e.mode),i.elementType=e.elementType,i.type=e.type,i.stateNode=e.stateNode,i.alternate=e,e.alternate=i):(i.pendingProps=a,i.type=e.type,i.flags=0,i.subtreeFlags=0,i.deletions=null),i.flags=e.flags&1206910976,i.childLanes=e.childLanes,i.lanes=e.lanes,i.child=e.child,i.memoizedProps=e.memoizedProps,i.memoizedState=e.memoizedState,i.updateQueue=e.updateQueue,a=e.dependencies,i.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext},i.sibling=e.sibling,i.index=e.index,i.ref=e.ref,i.refCleanup=e.refCleanup,i}function c2(e,a){e.flags&=1206910978;var i=e.alternate;return i===null?(e.childLanes=0,e.lanes=a,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=i.childLanes,e.lanes=i.lanes,e.child=i.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=i.memoizedProps,e.memoizedState=i.memoizedState,e.updateQueue=i.updateQueue,e.type=i.type,a=i.dependencies,e.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext}),e}function cu(e,a,i,s,f,p){var w=0;if(s=e,typeof s=="function")p0(s)&&(w=1);else if(typeof s=="string")w=zz(e,i,St.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(s){case xe:return e=Yn(31,i,a,f),e.elementType=xe,e.lanes=p,e;case Y:return lo(i.children,f,p,a);case U:w=8,f|=24;break;case de:return e=Yn(12,i,a,f|2),e.elementType=de,e.lanes=p,e;case le:return e=Yn(13,i,a,f),e.elementType=le,e.lanes=p,e;case Q:return e=Yn(19,i,a,f),e.elementType=Q,e.lanes=p,e;case oe:case O:return e=f|32,e=Yn(30,i,a,e),e.elementType=O,e.lanes=p,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case ue:w=10;break e;case me:w=9;break e;case X:w=11;break e;case ce:w=14;break e;case ee:w=16,s=null;break e}w=29,i=Error(o(130,e===null?"null":typeof e,"")),s=null}return a=Yn(w,i,a,f),a.elementType=e,a.type=s,a.lanes=p,a}function lo(e,a,i,s){return e=Yn(7,e,s,a),e.lanes=i,e}function h0(e,a,i){return e=Yn(6,e,null,a),e.lanes=i,e}function u2(e){var a=Yn(18,null,null,0);return a.stateNode=e,a}function m0(e,a,i){return a=Yn(4,e.children!==null?e.children:[],e.key,a),a.lanes=i,a.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},a}var f2=new WeakMap;function wa(e,a){if(typeof e=="object"&&e!==null){var i=f2.get(e);return i!==void 0?i:(a={value:e,source:a,stack:Zn(a)},f2.set(e,a),a)}return{value:e,source:a,stack:Zn(a)}}var gs=[],vs=0,uu=null,Ll=0,Sa=[],Ca=0,lr=null,ti=1,ni="";function Oi(e,a){gs[vs++]=Ll,gs[vs++]=uu,uu=e,Ll=a}function d2(e,a,i){Sa[Ca++]=ti,Sa[Ca++]=ni,Sa[Ca++]=lr,lr=e;var s=ti;e=ni;var f=32-sn(s)-1;s&=~(1<<f),i+=1;var p=32-sn(a)+f;if(30<p){var w=f-f%5;p=(s&(1<<w)-1).toString(32),s>>=w,f-=w,ti=1<<32-sn(a)+f|i<<f|s,ni=p+e}else ti=1<<p|i<<f|s,ni=e}function fu(e){e.return!==null&&(Oi(e,1),d2(e,1,0))}function g0(e){for(;e===uu;)uu=gs[--vs],gs[vs]=null,Ll=gs[--vs],gs[vs]=null;for(;e===lr;)lr=Sa[--Ca],Sa[Ca]=null,ni=Sa[--Ca],Sa[Ca]=null,ti=Sa[--Ca],Sa[Ca]=null}function p2(e,a){Sa[Ca++]=ti,Sa[Ca++]=ni,Sa[Ca++]=lr,ti=a.id,ni=a.overflow,lr=e}var cn=null,Ct=null,We=!1,cr=null,Ta=!1,v0=Error(o(519));function ur(e){var a=Error(o(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Pl(wa(a,e)),v0}function h2(e){var a=e.stateNode,i=e.type,s=e.memoizedProps;switch(a[jt]=e,a[pn]=s,i){case"dialog":Je("cancel",a),Je("close",a);break;case"iframe":case"object":case"embed":Je("load",a);break;case"video":case"audio":for(i=0;i<oc.length;i++)Je(oc[i],a);break;case"source":Je("error",a);break;case"img":case"image":case"link":Je("error",a),Je("load",a);break;case"details":Je("toggle",a);break;case"input":Je("invalid",a),ir(a,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":Je("invalid",a);break;case"textarea":Je("invalid",a),ea(a,s.value,s.defaultValue,s.children)}i=s.children,typeof i!="string"&&typeof i!="number"&&typeof i!="bigint"||a.textContent===""+i||s.suppressHydrationWarning===!0||_b(a.textContent,i)?(s.popover!=null&&(Je("beforetoggle",a),Je("toggle",a)),s.onScroll!=null&&Je("scroll",a),s.onScrollEnd!=null&&Je("scrollend",a),s.onClick!=null&&(a.onclick=On),a=!0):a=!1,a||ur(e,!0)}function du(e){for(cn=e.return;cn;)switch(cn.tag){case 5:case 31:case 13:Ta=!1;return;case 27:case 3:Ta=!0;return;default:cn=cn.return}}function bs(e){if(e!==cn)return!1;if(!We)return du(e),We=!0,!1;var a=e.tag,i;if((i=a!==3&&a!==27)&&((i=a===5)&&(i=e.type,i=!(i!=="form"&&i!=="button")||Gp(e.type,e.memoizedProps)),i=!i),i&&Ct&&ur(e),du(e),a===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(o(317));Ct=ex(e)}else if(a===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(o(317));Ct=ex(e)}else a===27?(a=Ct,zr(e.type)?(e=nh,nh=null,Ct=e):Ct=a):Ct=cn?za(e.stateNode.nextSibling):null;return!0}function co(){Ct=cn=null,We=!1}function b0(){var e=cr;return e!==null&&(Gn===null?Gn=e:Gn.push.apply(Gn,e),cr=null),e}function Pl(e){cr===null?cr=[e]:cr.push(e)}var x0=ne(null),uo=null,ki=null;function fr(e,a,i){Ne(x0,a._currentValue),a._currentValue=i}function Di(e){e._currentValue=x0.current,ze(x0)}function pu(e,a,i){for(;e!==null;){var s=e.alternate;if((e.childLanes&a)!==a?(e.childLanes|=a,s!==null&&(s.childLanes|=a)):s!==null&&(s.childLanes&a)!==a&&(s.childLanes|=a),e===i)break;e=e.return}}function y0(e,a,i,s){var f=e.child;for(f!==null&&(f.return=e);f!==null;){var p=f.dependencies;if(p!==null){var w=f.child;p=p.firstContext;e:for(;p!==null;){var j=p;p=f;for(var $=0;$<a.length;$++)if(j.context===a[$]){p.lanes|=i,j=p.alternate,j!==null&&(j.lanes|=i),pu(p.return,i,e),s||(w=null);break e}p=j.next}}else if(f.tag===18){if(w=f.return,w===null)throw Error(o(341));w.lanes|=i,p=w.alternate,p!==null&&(p.lanes|=i),pu(w,i,e),w=null}else f.tag===13&&f.memoizedState!==null&&f.memoizedState.dehydrated===null?(f.lanes|=i,w=f.alternate,w!==null&&(w.lanes|=i),pu(f.return,i,e),w=f.child,w=w!==null?w.sibling:null):w=f.child;if(w!==null)w.return=f;else for(w=f;w!==null;){if(w===e){w=null;break}if(f=w.sibling,f!==null){f.return=w.return,w=f;break}w=w.return}f=w}}function fo(e,a,i,s){e=null;for(var f=a,p=!1;f!==null;){if(!p){if((f.flags&524288)!==0)p=!0;else if((f.flags&262144)!==0)break}if(f.tag===10){var w=f.alternate;if(w===null)throw Error(o(387));if(w=w.memoizedProps,w!==null){var j=f.type;aa(f.pendingProps.value,w.value)||(e!==null?e.push(j):e=[j])}}else if(f===ut.current){if(w=f.alternate,w===null)throw Error(o(387));w.memoizedState.memoizedState!==f.memoizedState.memoizedState&&(e!==null?e.push(Us):e=[Us])}f=f.return}return e!==null&&y0(a,e,i,s),a.flags|=262144,e!==null}function hu(e){for(e=e.firstContext;e!==null;){if(!aa(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function po(e){uo=e,ki=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function gn(e){return m2(uo,e)}function mu(e,a){return uo===null&&po(e),m2(e,a)}function m2(e,a){var i=a._currentValue;if(a={context:a,memoizedValue:i,next:null},ki===null){if(e===null)throw Error(o(308));ki=a,e.dependencies={lanes:0,firstContext:a},e.flags|=524288}else ki=ki.next=a;return i}var JT=typeof AbortController<"u"?AbortController:function(){var e=[],a=this.signal={aborted:!1,addEventListener:function(i,s){e.push(s)}};this.abort=function(){a.aborted=!0,e.forEach(function(i){return i()})}},eE=t.unstable_scheduleCallback,tE=t.unstable_NormalPriority,Ft={$$typeof:ue,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function w0(){return{controller:new JT,data:new Map,refCount:0}}function Il(e){e.refCount--,e.refCount===0&&eE(tE,function(){e.controller.abort()})}function g2(e,a){if((e.pendingLanes&4194048)!==0){var i=e.transitionTypes;for(i===null&&(i=e.transitionTypes=[]),e=0;e<a.length;e++){var s=a[e];i.indexOf(s)===-1&&i.push(s)}}}var Hl=null;function nE(e){var a=e.transitionTypes;return e.transitionTypes=null,a}var Vl=null,S0=0,ho=0,xs=null;function aE(e,a){if(Vl===null){var i=Vl=[];S0=0,ho=Pp(),xs={status:"pending",value:void 0,then:function(s){i.push(s)}}}return S0++,a.then(v2,v2),a}function v2(){if(--S0===0&&(Hl=null,Vl!==null)){xs!==null&&(xs.status="fulfilled");var e=Vl;Vl=null,ho=0,xs=null;for(var a=0;a<e.length;a++)(0,e[a])()}}function iE(e,a){var i=[],s={status:"pending",value:null,reason:null,then:function(f){i.push(f)}};return e.then(function(){s.status="fulfilled",s.value=a;for(var f=0;f<i.length;f++)(0,i[f])(a)},function(f){for(s.status="rejected",s.reason=f,f=0;f<i.length;f++)(0,i[f])(void 0)}),s}var b2=ve.S;ve.S=function(e,a){if(ub=Xe(),typeof a=="object"&&a!==null&&typeof a.then=="function"&&aE(e,a),Hl!==null)for(var i=Ls;i!==null;)g2(i,Hl),i=i.next;if(i=e.types,i!==null){for(var s=Ls;s!==null;)g2(s,i),s=s.next;if(ho!==0){s=Hl,s===null&&(s=Hl=[]);for(var f=0;f<i.length;f++){var p=i[f];s.indexOf(p)===-1&&s.push(p)}}}b2!==null&&b2(e,a)};var mo=ne(null);function C0(){var e=mo.current;return e!==null?e:xt.pooledCache}function gu(e,a){a===null?Ne(mo,mo.current):Ne(mo,a.pool)}function x2(){var e=C0();return e===null?null:{parent:Ft._currentValue,pool:e}}var ys=Error(o(460)),T0=Error(o(474)),vu=Error(o(542)),bu={then:function(){}};function y2(e){return e=e.status,e==="fulfilled"||e==="rejected"}function w2(e,a,i){switch(i=e[i],i===void 0?e.push(a):i!==a&&(a.then(On,On),a=i),a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,C2(e),e===void 0&&!("reason"in a)?Error(o(600)):e;default:if(typeof a.status=="string")a.then(On,On);else{if(e=xt,e!==null&&100<e.shellSuspendCounter)throw Error(o(482));e=a,e.status="pending",e.then(function(s){if(a.status==="pending"){var f=a;f.status="fulfilled",f.value=s}},function(s){if(a.status==="pending"){var f=a;f.status="rejected",f.reason=s}})}switch(a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,C2(e),e}throw vo=a,ys}}function go(e){try{var a=e._init;return a(e._payload)}catch(i){throw i!==null&&typeof i=="object"&&typeof i.then=="function"?(vo=i,ys):i}}var vo=null;function S2(){if(vo===null)throw Error(o(459));var e=vo;return vo=null,e}function C2(e){if(e===ys||e===vu)throw Error(o(483))}var ws=null,Bl=0;function xu(e){var a=Bl;return Bl+=1,ws===null&&(ws=[]),w2(ws,e,a)}function dr(e,a){a=a.props.ref,e.ref=a!==void 0?a:null}function yu(e,a){throw a.$$typeof===_?Error(o(525)):(e=Object.prototype.toString.call(a),Error(o(31,e==="[object Object]"?"object with keys {"+Object.keys(a).join(", ")+"}":e)))}function T2(e){function a(V,P){if(e){var G=V.deletions;G===null?(V.deletions=[P],V.flags|=16):G.push(P)}}function i(V,P){if(!e)return null;for(;P!==null;)a(V,P),P=P.sibling;return null}function s(V){for(var P=new Map;V!==null;)V.key===null?P.set(V.index,V):P.set(V.key,V),V=V.sibling;return P}function f(V,P){return V=Ni(V,P),V.index=0,V.sibling=null,V}function p(V,P,G){return V.index=G,e?(G=V.alternate,G!==null?(G=G.index,G<P?(V.flags|=2,P):G):(V.flags|=134217730,P)):(V.flags|=1048576,P)}function w(V){return e&&V.alternate===null&&(V.flags|=134217730),V}function j(V,P,G,ae){return P===null||P.tag!==6?(P=h0(G,V.mode,ae),P.return=V,P):(P=f(P,G),P.return=V,P)}function $(V,P,G,ae){var Ee=G.type;return Ee===Y?(V=W(V,P,G.props.children,ae,G.key),dr(V,G),V):P!==null&&(P.elementType===Ee||typeof Ee=="object"&&Ee!==null&&Ee.$$typeof===ee&&go(Ee)===P.type)?(P=f(P,G.props),dr(P,G),P.return=V,P):(P=cu(G.type,G.key,G.props,null,V.mode,ae),dr(P,G),P.return=V,P)}function B(V,P,G,ae){return P===null||P.tag!==4||P.stateNode.containerInfo!==G.containerInfo||P.stateNode.implementation!==G.implementation?(P=m0(G,V.mode,ae),P.return=V,P):(P=f(P,G.children||[]),P.return=V,P)}function W(V,P,G,ae,Ee){return P===null||P.tag!==7?(P=lo(G,V.mode,ae,Ee),P.return=V,P):(P=f(P,G),P.return=V,P)}function ie(V,P,G){if(typeof P=="string"&&P!==""||typeof P=="number"||typeof P=="bigint")return P=h0(""+P,V.mode,G),P.return=V,P;if(typeof P=="object"&&P!==null){switch(P.$$typeof){case L:return G=cu(P.type,P.key,P.props,null,V.mode,G),dr(G,P),G.return=V,G;case I:return P=m0(P,V.mode,G),P.return=V,P;case ee:return P=go(P),ie(V,P,G)}if(se(P)||re(P))return P=lo(P,V.mode,G,null),P.return=V,P;if(typeof P.then=="function")return ie(V,xu(P),G);if(P.$$typeof===ue)return ie(V,mu(V,P),G);yu(V,P)}return null}function H(V,P,G,ae){var Ee=P!==null?P.key:null;if(typeof G=="string"&&G!==""||typeof G=="number"||typeof G=="bigint")return Ee!==null?null:j(V,P,""+G,ae);if(typeof G=="object"&&G!==null){switch(G.$$typeof){case L:return G.key===Ee?$(V,P,G,ae):null;case I:return G.key===Ee?B(V,P,G,ae):null;case ee:return G=go(G),H(V,P,G,ae)}if(se(G)||re(G))return Ee!==null?null:W(V,P,G,ae,null);if(typeof G.then=="function")return H(V,P,xu(G),ae);if(G.$$typeof===ue)return H(V,P,mu(V,G),ae);yu(V,G)}return null}function q(V,P,G,ae,Ee){if(typeof ae=="string"&&ae!==""||typeof ae=="number"||typeof ae=="bigint")return V=V.get(G)||null,j(P,V,""+ae,Ee);if(typeof ae=="object"&&ae!==null){switch(ae.$$typeof){case L:return V=V.get(ae.key===null?G:ae.key)||null,$(P,V,ae,Ee);case I:return V=V.get(ae.key===null?G:ae.key)||null,B(P,V,ae,Ee);case ee:return ae=go(ae),q(V,P,G,ae,Ee)}if(se(ae)||re(ae))return V=V.get(G)||null,W(P,V,ae,Ee,null);if(typeof ae.then=="function")return q(V,P,G,xu(ae),Ee);if(ae.$$typeof===ue)return q(V,P,G,mu(P,ae),Ee);yu(P,ae)}return null}function we(V,P,G,ae){for(var Ee=null,nt=null,De=P,Pe=P=0,Kt=null;De!==null&&Pe<G.length;Pe++){De.index>Pe?(Kt=De,De=null):Kt=De.sibling;var ot=H(V,De,G[Pe],ae);if(ot===null){De===null&&(De=Kt);break}e&&De&&ot.alternate===null&&a(V,De),P=p(ot,P,Pe),nt===null?Ee=ot:nt.sibling=ot,nt=ot,De=Kt}if(Pe===G.length)return i(V,De),We&&Oi(V,Pe),Ee;if(De===null){for(;Pe<G.length;Pe++)De=ie(V,G[Pe],ae),De!==null&&(P=p(De,P,Pe),nt===null?Ee=De:nt.sibling=De,nt=De);return We&&Oi(V,Pe),Ee}for(De=s(De);Pe<G.length;Pe++)Kt=q(De,V,Pe,G[Pe],ae),Kt!==null&&(e&&(ot=Kt.alternate,ot!==null&&De.delete(ot.key===null?Pe:ot.key)),P=p(Kt,P,Pe),nt===null?Ee=Kt:nt.sibling=Kt,nt=Kt);return e&&De.forEach(function(Nr){return a(V,Nr)}),We&&Oi(V,Pe),Ee}function Re(V,P,G,ae){if(G==null)throw Error(o(151));for(var Ee=null,nt=null,De=P,Pe=P=0,Kt=null,ot=G.next();De!==null&&!ot.done;Pe++,ot=G.next()){De.index>Pe?(Kt=De,De=null):Kt=De.sibling;var Nr=H(V,De,ot.value,ae);if(Nr===null){De===null&&(De=Kt);break}e&&De&&Nr.alternate===null&&a(V,De),P=p(Nr,P,Pe),nt===null?Ee=Nr:nt.sibling=Nr,nt=Nr,De=Kt}if(ot.done)return i(V,De),We&&Oi(V,Pe),Ee;if(De===null){for(;!ot.done;Pe++,ot=G.next())ot=ie(V,ot.value,ae),ot!==null&&(P=p(ot,P,Pe),nt===null?Ee=ot:nt.sibling=ot,nt=ot);return We&&Oi(V,Pe),Ee}for(De=s(De);!ot.done;Pe++,ot=G.next())ot=q(De,V,Pe,ot.value,ae),ot!==null&&(e&&(Kt=ot.alternate,Kt!==null&&De.delete(Kt.key===null?Pe:Kt.key)),P=p(ot,P,Pe),nt===null?Ee=ot:nt.sibling=ot,nt=ot);return e&&De.forEach(function(Pz){return a(V,Pz)}),We&&Oi(V,Pe),Ee}function qe(V,P,G,ae){if(typeof G=="object"&&G!==null&&G.type===Y&&G.key===null&&G.props.ref===void 0&&(G=G.props.children),typeof G=="object"&&G!==null){switch(G.$$typeof){case L:e:{for(var Ee=G.key;P!==null;){if(P.key===Ee){if(Ee=G.type,Ee===Y){if(P.tag===7){i(V,P.sibling),ae=f(P,G.props.children),dr(ae,G),ae.return=V,V=ae;break e}}else if(P.elementType===Ee||typeof Ee=="object"&&Ee!==null&&Ee.$$typeof===ee&&go(Ee)===P.type){i(V,P.sibling),ae=f(P,G.props),dr(ae,G),ae.return=V,V=ae;break e}i(V,P);break}else a(V,P);P=P.sibling}G.type===Y?(ae=lo(G.props.children,V.mode,ae,G.key),dr(ae,G),ae.return=V,V=ae):(ae=cu(G.type,G.key,G.props,null,V.mode,ae),dr(ae,G),ae.return=V,V=ae)}return w(V);case I:e:{for(Ee=G.key;P!==null;){if(P.key===Ee)if(P.tag===4&&P.stateNode.containerInfo===G.containerInfo&&P.stateNode.implementation===G.implementation){i(V,P.sibling),ae=f(P,G.children||[]),ae.return=V,V=ae;break e}else{i(V,P);break}else a(V,P);P=P.sibling}ae=m0(G,V.mode,ae),ae.return=V,V=ae}return w(V);case ee:return G=go(G),qe(V,P,G,ae)}if(se(G))return we(V,P,G,ae);if(re(G)){if(Ee=re(G),typeof Ee!="function")throw Error(o(150));return G=Ee.call(G),Re(V,P,G,ae)}if(typeof G.then=="function")return qe(V,P,xu(G),ae);if(G.$$typeof===ue)return qe(V,P,mu(V,G),ae);yu(V,G)}return typeof G=="string"&&G!==""||typeof G=="number"||typeof G=="bigint"?(G=""+G,P!==null&&P.tag===6?(i(V,P.sibling),ae=f(P,G),ae.return=V,V=ae):(i(V,P),ae=h0(G,V.mode,ae),ae.return=V,V=ae),w(V)):i(V,P)}return function(V,P,G,ae){try{Bl=0;var Ee=qe(V,P,G,ae);return ws=null,Ee}catch(De){if(De===ys||De===vu)throw De;var nt=Yn(29,De,null,V.mode);return nt.lanes=ae,nt.return=V,nt}finally{}}}var bo=T2(!0),E2=T2(!1),pr=!1;function E0(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function z0(e,a){e=e.updateQueue,a.updateQueue===e&&(a.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function hr(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function mr(e,a,i){var s=e.updateQueue;if(s===null)return null;if(s=s.shared,(ct&2)!==0){var f=s.pending;return f===null?a.next=a:(a.next=f.next,f.next=a),s.pending=a,a=lu(e),l2(e,null,i),a}return su(e,s,a,i),lu(e)}function Ul(e,a,i){if(a=a.updateQueue,a!==null&&(a=a.shared,(i&4194048)!==0)){var s=a.lanes;s&=e.pendingLanes,i|=s,a.lanes=i,ns(e,i)}}function M0(e,a){var i=e.updateQueue,s=e.alternate;if(s!==null&&(s=s.updateQueue,i===s)){var f=null,p=null;if(i=i.firstBaseUpdate,i!==null){do{var w={lane:i.lane,tag:i.tag,payload:i.payload,callback:null,next:null};p===null?f=p=w:p=p.next=w,i=i.next}while(i!==null);p===null?f=p=a:p=p.next=a}else f=p=a;i={baseState:s.baseState,firstBaseUpdate:f,lastBaseUpdate:p,shared:s.shared,callbacks:s.callbacks},e.updateQueue=i;return}e=i.lastBaseUpdate,e===null?i.firstBaseUpdate=a:e.next=a,i.lastBaseUpdate=a}var R0=!1;function Yl(){if(R0){var e=xs;if(e!==null)throw e}}function Xl(e,a,i,s){R0=!1;var f=e.updateQueue;pr=!1;var p=f.firstBaseUpdate,w=f.lastBaseUpdate,j=f.shared.pending;if(j!==null){f.shared.pending=null;var $=j,B=$.next;$.next=null,w===null?p=B:w.next=B,w=$;var W=e.alternate;W!==null&&(W=W.updateQueue,j=W.lastBaseUpdate,j!==w&&(j===null?W.firstBaseUpdate=B:j.next=B,W.lastBaseUpdate=$))}if(p!==null){var ie=f.baseState;w=0,W=B=$=null,j=p;do{var H=j.lane&-536870913,q=H!==j.lane;if(q?(tt&H)===H:(s&H)===H){H!==0&&H===ho&&(R0=!0),W!==null&&(W=W.next={lane:0,tag:j.tag,payload:j.payload,callback:null,next:null});e:{var we=e,Re=j;H=a;var qe=i;switch(Re.tag){case 1:if(we=Re.payload,typeof we=="function"){ie=we.call(qe,ie,H);break e}ie=we;break e;case 3:we.flags=we.flags&-65537|128;case 0:if(we=Re.payload,H=typeof we=="function"?we.call(qe,ie,H):we,H==null)break e;ie=k({},ie,H);break e;case 2:pr=!0}}H=j.callback,H!==null&&(e.flags|=64,q&&(e.flags|=8192),q=f.callbacks,q===null?f.callbacks=[H]:q.push(H))}else q={lane:H,tag:j.tag,payload:j.payload,callback:j.callback,next:null},W===null?(B=W=q,$=ie):W=W.next=q,w|=H;if(j=j.next,j===null){if(j=f.shared.pending,j===null)break;q=j,j=q.next,q.next=null,f.lastBaseUpdate=q,f.shared.pending=null}}while(!0);W===null&&($=ie),f.baseState=$,f.firstBaseUpdate=B,f.lastBaseUpdate=W,p===null&&(f.shared.lanes=0),Sr|=w,e.lanes=w,e.memoizedState=ie}}function z2(e,a){if(typeof e!="function")throw Error(o(191,e));e.call(a)}function M2(e,a){var i=e.callbacks;if(i!==null)for(e.callbacks=null,e=0;e<i.length;e++)z2(i[e],a)}var gr=ne(null),wu=ne(0);function R2(e,a){e=Ii,Ne(wu,e),Ne(gr,a),Ii=e|a.baseLanes}function A0(){Ne(wu,Ii),Ne(gr,gr.current)}function j0(){Ii=wu.current,ze(gr),ze(wu)}var vn=ne(null),zn=null;function vr(e){var a=e.alternate;Ne(bn,bn.current&1),Ne(vn,e),zn===null&&(a===null||gr.current!==null||a.memoizedState!==null)&&(zn=e)}function N0(e){Ne(bn,bn.current),Ne(vn,e),zn===null&&(zn=e)}function A2(e){e.tag===22?(Ne(bn,bn.current),Ne(vn,e),zn===null&&(zn=e)):br()}function br(){Ne(bn,bn.current),Ne(vn,vn.current)}function ia(e){ze(vn),zn===e&&(zn=null),ze(bn)}var bn=ne(0);function Fl(e,a){Ne(vn,vn.current),Ne(bn,a)}function O0(e){ze(bn),ze(vn),zn===e&&(zn=null)}function Su(e){for(var a=e;a!==null;){if(a.tag===13){var i=a.memoizedState;if(i!==null&&(i=i.dehydrated,i===null||eh(i)||th(i)))return a}else if(a.tag===19&&a.memoizedProps.revealOrder!=="independent"){if((a.flags&128)!==0)return a}else if(a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return null;a=a.return}a.sibling.return=a.return,a=a.sibling}return null}var _i=0,Ge=null,bt=null,Gt=null,Cu=!1,Ss=!1,xo=!1,Tu=0,Gl=0,Cs=null,rE=0;function kt(){throw Error(o(321))}function k0(e,a){if(a===null)return!1;for(var i=0;i<a.length&&i<e.length;i++)if(!aa(e[i],a[i]))return!1;return!0}function D0(e,a,i,s,f,p){return _i=p,Ge=a,a.memoizedState=null,a.updateQueue=null,a.lanes=0,ve.H=e===null||e.memoizedState===null?dv:pv,xo=!1,p=i(s,f),xo=!1,Ss&&(p=N2(a,i,s,f)),j2(e),p}function j2(e){ve.H=Nu;var a=bt!==null&&bt.next!==null;if(_i=0,Gt=bt=Ge=null,Cu=!1,Gl=0,Cs=null,a)throw Error(o(300));e===null||qt||(e=e.dependencies,e!==null&&hu(e)&&(qt=!0))}function N2(e,a,i,s){Ge=e;var f=0;do{if(Ss&&(Cs=null),Gl=0,Ss=!1,25<=f)throw Error(o(301));if(f+=1,Gt=bt=null,e.updateQueue!=null){var p=e.updateQueue;p.lastEffect=null,p.events=null,p.stores=null,p.memoCache!=null&&(p.memoCache.index=0)}ve.H=pE,p=a(i,s)}while(Ss);return p}function oE(){var e=ve.H,a=e.useState()[0];return a=typeof a.then=="function"?ql(a):a,e=e.useState()[0],(bt!==null?bt.memoizedState:null)!==e&&(Ge.flags|=1024),a}function _0(){var e=Tu!==0;return Tu=0,e}function $0(e,a,i){a.updateQueue=e.updateQueue,a.flags&=-2053,e.lanes&=~i}function L0(e){if(Cu){for(e=e.memoizedState;e!==null;){var a=e.queue;a!==null&&(a.pending=null),e=e.next}Cu=!1}_i=0,Gt=bt=Ge=null,Ss=!1,Gl=Tu=0,Cs=null}function Dn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Gt===null?Ge.memoizedState=Gt=e:Gt=Gt.next=e,Gt}function Pt(){if(bt===null){var e=Ge.alternate;e=e!==null?e.memoizedState:null}else e=bt.next;var a=Gt===null?Ge.memoizedState:Gt.next;if(a!==null)Gt=a,bt=e;else{if(e===null)throw Ge.alternate===null?Error(o(467)):Error(o(310));bt=e,e={memoizedState:bt.memoizedState,baseState:bt.baseState,baseQueue:bt.baseQueue,queue:bt.queue,next:null},Gt===null?Ge.memoizedState=Gt=e:Gt=Gt.next=e}return Gt}function Eu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ql(e){var a=Gl;return Gl+=1,Cs===null&&(Cs=[]),e=w2(Cs,e,a),a=Ge,(Gt===null?a.memoizedState:Gt.next)===null&&(a=a.alternate,ve.H=a===null||a.memoizedState===null?dv:pv),e}function zu(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return ql(e);if(e.$$typeof===Z)return;if(e.$$typeof===ue)return gn(e)}throw Error(o(438,String(e)))}function P0(e){var a=null,i=Ge.updateQueue;if(i!==null&&(a=i.memoCache),a==null){var s=Ge.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(a={data:s.data.map(function(f){return f.slice()}),index:0})))}if(a==null&&(a={data:[],index:0}),i===null&&(i=Eu(),Ge.updateQueue=i),i.memoCache=a,i=a.data[a.index],i===void 0)for(i=a.data[a.index]=Array(e),s=0;s<e;s++)i[s]=Be;return a.index++,i}function $i(e,a){return typeof a=="function"?a(e):a}function Mu(e){var a=Pt();return I0(a,bt,e)}function I0(e,a,i){var s=e.queue;if(s===null)throw Error(o(311));s.lastRenderedReducer=i;var f=e.baseQueue,p=s.pending;if(p!==null){if(f!==null){var w=f.next;f.next=p.next,p.next=w}a.baseQueue=f=p,s.pending=null}if(p=e.baseState,f===null)e.memoizedState=p;else{a=f.next;var j=w=null,$=null,B=a,W=!1;do{var ie=B.lane&-536870913;if(ie!==B.lane?(tt&ie)===ie:(_i&ie)===ie){var H=B.revertLane;if(H===0)$!==null&&($=$.next={lane:0,revertLane:0,gesture:null,action:B.action,hasEagerState:B.hasEagerState,eagerState:B.eagerState,next:null}),ie===ho&&(W=!0);else if((_i&H)===H){B=B.next,H===ho&&(W=!0);continue}else ie={lane:0,revertLane:B.revertLane,gesture:null,action:B.action,hasEagerState:B.hasEagerState,eagerState:B.eagerState,next:null},$===null?(j=$=ie,w=p):$=$.next=ie,Ge.lanes|=H,Sr|=H;ie=B.action,xo&&i(p,ie),p=B.hasEagerState?B.eagerState:i(p,ie)}else H={lane:ie,revertLane:B.revertLane,gesture:B.gesture,action:B.action,hasEagerState:B.hasEagerState,eagerState:B.eagerState,next:null},$===null?(j=$=H,w=p):$=$.next=H,Ge.lanes|=ie,Sr|=ie;B=B.next}while(B!==null&&B!==a);if($===null?w=p:$.next=j,!aa(p,e.memoizedState)&&(qt=!0,W&&(i=xs,i!==null)))throw i;e.memoizedState=p,e.baseState=w,e.baseQueue=$,s.lastRenderedState=p}return f===null&&(s.lanes=0),[e.memoizedState,s.dispatch]}function H0(e){var a=Pt(),i=a.queue;if(i===null)throw Error(o(311));i.lastRenderedReducer=e;var s=i.dispatch,f=i.pending,p=a.memoizedState;if(f!==null){i.pending=null;var w=f=f.next;do p=e(p,w.action),w=w.next;while(w!==f);aa(p,a.memoizedState)||(qt=!0),a.memoizedState=p,a.baseQueue===null&&(a.baseState=p),i.lastRenderedState=p}return[p,s]}function O2(e,a,i){var s=Ge,f=Pt(),p=We;if(p){if(i===void 0)throw Error(o(407));i=i()}else i=a();var w=!aa((bt||f).memoizedState,i);if(w&&(f.memoizedState=i,qt=!0),f=f.queue,U0(_2.bind(null,s,f,e),[e]),e=f.getSnapshot!==a||w||Gt!==null&&(Gt.memoizedState.tag&1)!==0,Ts(e?9:8,{destroy:void 0},D2.bind(null,s,f,i,a),null),e){if(s.flags|=2048,xt===null)throw Error(o(349));p||(_i&127)!==0||k2(s,a,i)}return i}function k2(e,a,i){e.flags|=16384,e={getSnapshot:a,value:i},a=Ge.updateQueue,a===null?(a=Eu(),Ge.updateQueue=a,a.stores=[e]):(i=a.stores,i===null?a.stores=[e]:i.push(e))}function D2(e,a,i,s){a.value=i,a.getSnapshot=s,$2(a)&&L2(e)}function _2(e,a,i){return i(function(){$2(a)&&L2(e)})}function $2(e){var a=e.getSnapshot;e=e.value;try{var i=a();return!aa(e,i)}catch{return!0}}function L2(e){var a=so(e,2);a!==null&&qn(a,e,2)}function V0(e){var a=Dn();if(typeof e=="function"){var i=e;if(e=i(),xo){Ut(!0);try{i()}finally{Ut(!1)}}}return a.memoizedState=a.baseState=e,a.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:$i,lastRenderedState:e},a}function P2(e,a,i,s){return e.baseState=i,I0(e,bt,typeof s=="function"?s:$i)}function sE(e,a,i,s,f){if(ju(e))throw Error(o(485));if(e=a.action,e!==null){var p={payload:f,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(w){p.listeners.push(w)}};ve.T!==null?i(!0):p.isTransition=!1,s(p),i=a.pending,i===null?(p.next=a.pending=p,I2(a,p)):(p.next=i.next,a.pending=i.next=p)}}function I2(e,a){var i=a.action,s=a.payload,f=e.state;if(a.isTransition){var p=ve.T,w={};w.types=p!==null?p.types:null,ve.T=w;try{var j=i(f,s),$=ve.S;$!==null&&$(w,j),H2(e,a,j)}catch(B){B0(e,a,B)}finally{p!==null&&w.types!==null&&(p.types=w.types),ve.T=p}}else try{p=i(f,s),H2(e,a,p)}catch(B){B0(e,a,B)}}function H2(e,a,i){i!==null&&typeof i=="object"&&typeof i.then=="function"?i.then(function(s){V2(e,a,s)},function(s){return B0(e,a,s)}):V2(e,a,i)}function V2(e,a,i){a.status="fulfilled",a.value=i,B2(a),e.state=i,a=e.pending,a!==null&&(i=a.next,i===a?e.pending=null:(i=i.next,a.next=i,I2(e,i)))}function B0(e,a,i){var s=e.pending;if(e.pending=null,s!==null){s=s.next;do a.status="rejected",a.reason=i,B2(a),a=a.next;while(a!==s)}e.action=null}function B2(e){e=e.listeners;for(var a=0;a<e.length;a++)(0,e[a])()}function U2(e,a){return a}function Y2(e,a){if(We){var i=xt.formState;if(i!==null){e:{var s=Ge;if(We){if(Ct){t:{for(var f=Ct,p=Ta;f.nodeType!==8;){if(!p){f=null;break t}if(f=za(f.nextSibling),f===null){f=null;break t}}p=f.data,f=p==="F!"||p==="F"?f:null}if(f){Ct=za(f.nextSibling),s=f.data==="F!";break e}}ur(s)}s=!1}s&&(a=i[0])}}return i=Dn(),i.memoizedState=i.baseState=a,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:U2,lastRenderedState:a},i.queue=s,i=cv.bind(null,Ge,s),s.dispatch=i,s=V0(!1),p=q0.bind(null,Ge,!1,s.queue),s=Dn(),f={state:a,dispatch:null,action:e,pending:null},s.queue=f,i=sE.bind(null,Ge,f,p,i),f.dispatch=i,s.memoizedState=e,[a,i,!1]}function X2(e){var a=Pt();return F2(a,bt,e)}function F2(e,a,i){if(a=I0(e,a,U2)[0],e=Mu($i)[0],typeof a=="object"&&a!==null&&typeof a.then=="function")try{var s=ql(a)}catch(w){throw w===ys?vu:w}else s=a;a=Pt();var f=a.queue,p=f.dispatch;return i!==a.memoizedState&&(Ge.flags|=2048,Ts(9,{destroy:void 0},lE.bind(null,f,i),null)),[s,p,e]}function lE(e,a){e.action=a}function G2(e){var a=Pt(),i=bt;if(i!==null)return F2(a,i,e);Pt(),a=a.memoizedState,i=Pt();var s=i.queue.dispatch;return i.memoizedState=e,[a,s,!1]}function Ts(e,a,i,s){return e={tag:e,create:i,deps:s,inst:a,next:null},a=Ge.updateQueue,a===null&&(a=Eu(),Ge.updateQueue=a),i=a.lastEffect,i===null?a.lastEffect=e.next=e:(s=i.next,i.next=e,e.next=s,a.lastEffect=e),e}function q2(){return Pt().memoizedState}function Ru(e,a,i,s){var f=Dn();Ge.flags|=e,f.memoizedState=Ts(1|a,{destroy:void 0},i,s===void 0?null:s)}function Au(e,a,i,s){var f=Pt();s=s===void 0?null:s;var p=f.memoizedState.inst;bt!==null&&s!==null&&k0(s,bt.memoizedState.deps)?f.memoizedState=Ts(a,p,i,s):(Ge.flags|=e,f.memoizedState=Ts(1|a,p,i,s))}function K2(e,a){Ru(8390656,8,e,a)}function U0(e,a){Au(2048,8,e,a)}function cE(e){Ge.flags|=4;var a=Ge.updateQueue;if(a===null)a=Eu(),Ge.updateQueue=a,a.events=[e];else{var i=a.events;i===null?a.events=[e]:i.push(e)}}function W2(e){var a=Pt().memoizedState;return cE({ref:a,nextImpl:e}),function(){if((ct&2)!==0)throw Error(o(440));return a.impl.apply(void 0,arguments)}}function Z2(e,a){return Au(4,2,e,a)}function Q2(e,a){return Au(4,4,e,a)}function J2(e,a){if(typeof a=="function"){e=e();var i=a(e);return function(){typeof i=="function"?i():a(null)}}if(a!=null)return e=e(),a.current=e,function(){a.current=null}}function ev(e,a,i){i=i!=null?i.concat([e]):null,Au(4,4,J2.bind(null,a,e),i)}function Y0(){}function tv(e,a){var i=Pt();a=a===void 0?null:a;var s=i.memoizedState;return a!==null&&k0(a,s[1])?s[0]:(i.memoizedState=[e,a],e)}function nv(e,a){var i=Pt();a=a===void 0?null:a;var s=i.memoizedState;if(a!==null&&k0(a,s[1]))return s[0];if(s=e(),xo){Ut(!0);try{e()}finally{Ut(!1)}}return i.memoizedState=[s,a],s}function X0(e,a,i){return i===void 0||(_i&1073741824)!==0&&(tt&261930)===0?e.memoizedState=a:(e.memoizedState=i,e=db(),Ge.lanes|=e,Sr|=e,i)}function av(e,a,i,s){return aa(i,a)?i:gr.current!==null?(e=X0(e,i,s),aa(e,a)||(qt=!0),e):(_i&106)===0||(_i&1073741824)!==0&&(tt&261930)===0?(qt=!0,e.memoizedState=i):(e=db(),Ge.lanes|=e,Sr|=e,a)}function iv(e,a,i,s,f){var p=be.p;be.p=p!==0&&8>p?p:8;var w=ve.T,j={};j.types=w!==null?w.types:null,ve.T=j,q0(e,!1,a,i);try{var $=f(),B=ve.S;if(B!==null&&B(j,$),$!==null&&typeof $=="object"&&typeof $.then=="function"){var W=iE($,s);Kl(e,a,W,la(e))}else Kl(e,a,s,la(e))}catch(ie){Kl(e,a,{then:function(){},status:"rejected",reason:ie},la())}finally{be.p=p,w!==null&&j.types!==null&&(w.types=j.types),ve.T=w}}function uE(){}function F0(e,a,i,s){if(e.tag!==5)throw Error(o(476));var f=rv(e).queue;iv(e,f,a,ye,i===null?uE:function(){return ov(e),i(s)})}function rv(e){var a=e.memoizedState;if(a!==null)return a;a={memoizedState:ye,baseState:ye,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:$i,lastRenderedState:ye},next:null};var i={};return a.next={memoizedState:i,baseState:i,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:$i,lastRenderedState:i},next:null},e.memoizedState=a,e=e.alternate,e!==null&&(e.memoizedState=a),a}function ov(e){var a=rv(e);a.next===null&&(a=e.alternate.memoizedState),Kl(e,a.next.queue,{},la())}function G0(){return gn(Us)}function sv(){return Pt().memoizedState}function lv(){return Pt().memoizedState}function fE(e){for(var a=e.return;a!==null;){switch(a.tag){case 24:case 3:var i=la();e=hr(i);var s=mr(a,e,i);s!==null&&(qn(s,a,i),Ul(s,a,i)),a={cache:w0()},e.payload=a;return}a=a.return}}function dE(e,a,i){var s=la();i={lane:s,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},ju(e)?uv(a,i):(i=d0(e,a,i,s),i!==null&&(qn(i,e,s),fv(i,a,s)))}function cv(e,a,i){var s=la();Kl(e,a,i,s)}function Kl(e,a,i,s){var f={lane:s,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null};if(ju(e))uv(a,f);else{var p=e.alternate;if(e.lanes===0&&(p===null||p.lanes===0)&&(p=a.lastRenderedReducer,p!==null))try{var w=a.lastRenderedState,j=p(w,i);if(f.hasEagerState=!0,f.eagerState=j,aa(j,w))return su(e,a,f,0),xt===null&&ou(),!1}catch{}finally{}if(i=d0(e,a,f,s),i!==null)return qn(i,e,s),fv(i,a,s),!0}return!1}function q0(e,a,i,s){if(s={lane:2,revertLane:Pp(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},ju(e)){if(a)throw Error(o(479))}else a=d0(e,i,s,2),a!==null&&qn(a,e,2)}function ju(e){var a=e.alternate;return e===Ge||a!==null&&a===Ge}function uv(e,a){Ss=Cu=!0;var i=e.pending;i===null?a.next=a:(a.next=i.next,i.next=a),e.pending=a}function fv(e,a,i){if((i&4194048)!==0){var s=a.lanes;s&=e.pendingLanes,i|=s,a.lanes=i,ns(e,i)}}var Nu={readContext:gn,use:zu,useCallback:kt,useContext:kt,useEffect:kt,useImperativeHandle:kt,useLayoutEffect:kt,useInsertionEffect:kt,useMemo:kt,useReducer:kt,useRef:kt,useState:kt,useDebugValue:kt,useDeferredValue:kt,useTransition:kt,useSyncExternalStore:kt,useId:kt,useHostTransitionStatus:kt,useFormState:kt,useActionState:kt,useOptimistic:kt,useMemoCache:kt,useCacheRefresh:kt,useEffectEvent:kt},dv={readContext:gn,use:zu,useCallback:function(e,a){return Dn().memoizedState=[e,a===void 0?null:a],e},useContext:gn,useEffect:K2,useImperativeHandle:function(e,a,i){i=i!=null?i.concat([e]):null,Ru(4194308,4,J2.bind(null,a,e),i)},useLayoutEffect:function(e,a){return Ru(4194308,4,e,a)},useInsertionEffect:function(e,a){Ru(4,2,e,a)},useMemo:function(e,a){var i=Dn();a=a===void 0?null:a;var s=e();if(xo){Ut(!0);try{e()}finally{Ut(!1)}}return i.memoizedState=[s,a],s},useReducer:function(e,a,i){var s=Dn();if(i!==void 0){var f=i(a);if(xo){Ut(!0);try{i(a)}finally{Ut(!1)}}}else f=a;return s.memoizedState=s.baseState=f,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:f},s.queue=e,e=e.dispatch=dE.bind(null,Ge,e),[s.memoizedState,e]},useRef:function(e){var a=Dn();return e={current:e},a.memoizedState=e},useState:function(e){e=V0(e);var a=e.queue,i=cv.bind(null,Ge,a);return a.dispatch=i,[e.memoizedState,i]},useDebugValue:Y0,useDeferredValue:function(e,a){var i=Dn();return X0(i,e,a)},useTransition:function(){var e=V0(!1);return e=iv.bind(null,Ge,e.queue,!0,!1),Dn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,a,i){var s=Ge,f=Dn();if(We){if(i===void 0)throw Error(o(407));i=i()}else{if(i=a(),xt===null)throw Error(o(349));(tt&127)!==0||k2(s,a,i)}f.memoizedState=i;var p={value:i,getSnapshot:a};return f.queue=p,K2(_2.bind(null,s,p,e),[e]),s.flags|=2048,Ts(9,{destroy:void 0},D2.bind(null,s,p,i,a),null),i},useId:function(){var e=Dn(),a=xt.identifierPrefix;if(We){var i=ni,s=ti;i=(s&~(1<<32-sn(s)-1)).toString(32)+i,a="_"+a+"R_"+i,i=Tu++,0<i&&(a+="H"+i.toString(32)),a+="_"}else i=rE++,a="_"+a+"r_"+i.toString(32)+"_";return e.memoizedState=a},useHostTransitionStatus:G0,useFormState:Y2,useActionState:Y2,useOptimistic:function(e){var a=Dn();a.memoizedState=a.baseState=e;var i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return a.queue=i,a=q0.bind(null,Ge,!0,i),i.dispatch=a,[e,a]},useMemoCache:P0,useCacheRefresh:function(){return Dn().memoizedState=fE.bind(null,Ge)},useEffectEvent:function(e){var a=Dn(),i={impl:e};return a.memoizedState=i,function(){if((ct&2)!==0)throw Error(o(440));return i.impl.apply(void 0,arguments)}}},pv={readContext:gn,use:zu,useCallback:tv,useContext:gn,useEffect:U0,useImperativeHandle:ev,useInsertionEffect:Z2,useLayoutEffect:Q2,useMemo:nv,useReducer:Mu,useRef:q2,useState:function(){return Mu($i)},useDebugValue:Y0,useDeferredValue:function(e,a){var i=Pt();return av(i,bt.memoizedState,e,a)},useTransition:function(){var e=Mu($i)[0],a=Pt().memoizedState;return[typeof e=="boolean"?e:ql(e),a]},useSyncExternalStore:O2,useId:sv,useHostTransitionStatus:G0,useFormState:X2,useActionState:X2,useOptimistic:function(e,a){var i=Pt();return P2(i,bt,e,a)},useMemoCache:P0,useCacheRefresh:lv,useEffectEvent:W2},pE={readContext:gn,use:zu,useCallback:tv,useContext:gn,useEffect:U0,useImperativeHandle:ev,useInsertionEffect:Z2,useLayoutEffect:Q2,useMemo:nv,useReducer:H0,useRef:q2,useState:function(){return H0($i)},useDebugValue:Y0,useDeferredValue:function(e,a){var i=Pt();return bt===null?X0(i,e,a):av(i,bt.memoizedState,e,a)},useTransition:function(){var e=H0($i)[0],a=Pt().memoizedState;return[typeof e=="boolean"?e:ql(e),a]},useSyncExternalStore:O2,useId:sv,useHostTransitionStatus:G0,useFormState:G2,useActionState:G2,useOptimistic:function(e,a){var i=Pt();return bt!==null?P2(i,bt,e,a):(i.baseState=e,[e,i.queue.dispatch])},useMemoCache:P0,useCacheRefresh:lv,useEffectEvent:W2};function K0(e,a,i,s){a=e.memoizedState,i=i(s,a),i=i==null?a:k({},a,i),e.memoizedState=i,e.lanes===0&&(e.updateQueue.baseState=i)}var W0={enqueueSetState:function(e,a,i){e=e._reactInternals;var s=la(),f=hr(s);f.payload=a,i!=null&&(f.callback=i),a=mr(e,f,s),a!==null&&(qn(a,e,s),Ul(a,e,s))},enqueueReplaceState:function(e,a,i){e=e._reactInternals;var s=la(),f=hr(s);f.tag=1,f.payload=a,i!=null&&(f.callback=i),a=mr(e,f,s),a!==null&&(qn(a,e,s),Ul(a,e,s))},enqueueForceUpdate:function(e,a){e=e._reactInternals;var i=la(),s=hr(i);s.tag=2,a!=null&&(s.callback=a),a=mr(e,s,i),a!==null&&(qn(a,e,i),Ul(a,e,i))}};function hv(e,a,i,s,f,p,w){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(s,p,w):a.prototype&&a.prototype.isPureReactComponent?!_l(i,s)||!_l(f,p):!0}function mv(e,a,i,s){e=a.state,typeof a.componentWillReceiveProps=="function"&&a.componentWillReceiveProps(i,s),typeof a.UNSAFE_componentWillReceiveProps=="function"&&a.UNSAFE_componentWillReceiveProps(i,s),a.state!==e&&W0.enqueueReplaceState(a,a.state,null)}function yo(e,a){var i=a;if("ref"in a){i={};for(var s in a)s!=="ref"&&(i[s]=a[s])}if(e=e.defaultProps){i===a&&(i=k({},i));for(var f in e)i[f]===void 0&&(i[f]=e[f])}return i}function gv(e){ru(e)}function vv(e){console.error(e)}function bv(e){ru(e)}function Ou(e,a){try{var i=e.onUncaughtError;i(a.value,{componentStack:a.stack})}catch(s){setTimeout(function(){throw s})}}function xv(e,a,i){try{var s=e.onCaughtError;s(i.value,{componentStack:i.stack,errorBoundary:a.tag===1?a.stateNode:null})}catch(f){setTimeout(function(){throw f})}}function Z0(e,a,i){return i=hr(i),i.tag=3,i.payload={element:null},i.callback=function(){Ou(e,a)},i}function yv(e){return e=hr(e),e.tag=3,e}function wv(e,a,i,s){var f=i.type.getDerivedStateFromError;if(typeof f=="function"){var p=s.value;e.payload=function(){return f(p)},e.callback=function(){xv(a,i,s)}}var w=i.stateNode;w!==null&&typeof w.componentDidCatch=="function"&&(e.callback=function(){xv(a,i,s),typeof f!="function"&&(Cr===null?Cr=new Set([this]):Cr.add(this));var j=s.stack;this.componentDidCatch(s.value,{componentStack:j!==null?j:""})})}function hE(e,a,i,s,f){if(i.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(a=i.alternate,a!==null&&fo(a,i,f,!0),i=vn.current,i!==null){switch(i.tag){case 31:case 13:case 19:return zn===null?Ju():i.alternate===null&&Dt===0&&(Dt=3),i.flags&=-257,i.flags|=65536,i.lanes=f,s===bu?i.flags|=16384:(a=i.updateQueue,a===null?i.updateQueue=new Set([s]):a.add(s),_p(e,s,f)),!1;case 22:return i.flags|=65536,s===bu?i.flags|=16384:(a=i.updateQueue,a===null?(a={transitions:null,markerInstances:null,retryQueue:new Set([s])},i.updateQueue=a):(i=a.retryQueue,i===null?a.retryQueue=new Set([s]):i.add(s)),_p(e,s,f)),!1}throw Error(o(435,i.tag))}return _p(e,s,f),Ju(),!1}if(We)return a=vn.current,a!==null?((a.flags&65536)===0&&(a.flags|=256),a.flags|=65536,a.lanes=f,s!==v0&&(e=Error(o(422),{cause:s}),Pl(wa(e,i)))):(s!==v0&&(a=Error(o(423),{cause:s}),Pl(wa(a,i))),e=e.current.alternate,e.flags|=65536,f&=-f,e.lanes|=f,s=wa(s,i),f=Z0(e.stateNode,s,f),M0(e,f),Dt!==4&&(Dt=2)),!1;var p=Error(o(520),{cause:s});if(p=wa(p,i),ac===null?ac=[p]:ac.push(p),Dt!==4&&(Dt=2),a===null)return!0;s=wa(s,i),i=a;do{switch(i.tag){case 3:return i.flags|=65536,e=f&-f,i.lanes|=e,e=Z0(i.stateNode,s,e),M0(i,e),!1;case 1:if(a=i.type,p=i.stateNode,(i.flags&128)===0&&(typeof a.getDerivedStateFromError=="function"||p!==null&&typeof p.componentDidCatch=="function"&&(Cr===null||!Cr.has(p))))return i.flags|=65536,f&=-f,i.lanes|=f,f=yv(f),wv(f,e,i,s),M0(i,f),!1;break;case 22:if(i.memoizedState!==null)return i.flags|=65536,!1}i=i.return}while(i!==null);return!1}var Q0=Error(o(461)),qt=!1;function tn(e,a,i,s){a.child=e===null?E2(a,null,i,s):bo(a,e.child,i,s)}function Sv(e,a,i,s,f){i=i.render;var p=a.ref;if("ref"in s){var w={};for(var j in s)j!=="ref"&&(w[j]=s[j])}else w=s;return po(a),s=D0(e,a,i,w,p,f),j=_0(),e!==null&&!qt?($0(e,a,f),Li(e,a,f)):(We&&j&&fu(a),a.flags|=1,tn(e,a,s,f),a.child)}function Cv(e,a,i,s,f){if(e===null){var p=i.type;return typeof p=="function"&&!p0(p)&&p.defaultProps===void 0&&i.compare===null?(a.tag=15,a.type=p,Tv(e,a,p,s,f)):(e=cu(i.type,null,s,a,a.mode,f),e.ref=a.ref,e.return=a,a.child=e)}if(p=e.child,!op(e,f)){var w=p.memoizedProps;if(i=i.compare,i=i!==null?i:_l,i(w,s)&&e.ref===a.ref)return Li(e,a,f)}return a.flags|=1,e=Ni(p,s),e.ref=a.ref,e.return=a,a.child=e}function Tv(e,a,i,s,f){if(e!==null){var p=e.memoizedProps;if(_l(p,s)&&e.ref===a.ref)if(qt=!1,a.pendingProps=s=p,op(e,f))(e.flags&131072)!==0&&(qt=!0);else return a.lanes=e.lanes,Li(e,a,f)}return J0(e,a,i,s,f)}function Ev(e,a,i,s){var f=s.children,p=e!==null?e.memoizedState:null;if(e===null&&a.stateNode===null&&(a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((a.flags&128)!==0){if(p=p!==null?p.baseLanes|i:i,e!==null){for(s=a.child=e.child,f=0;s!==null;)f=f|s.lanes|s.childLanes,s=s.sibling;s=f&~p}else s=0,a.child=null;return zv(e,a,p,i,s)}if((i&536870912)!==0)a.memoizedState={baseLanes:0,cachePool:null},e!==null&&gu(a,p!==null?p.cachePool:null),p!==null?R2(a,p):A0(),A2(a);else return s=a.lanes=536870912,zv(e,a,p!==null?p.baseLanes|i:i,i,s)}else p!==null?(gu(a,p.cachePool),R2(a,p),br(),a.memoizedState=null):(e!==null&&gu(a,null),A0(),br());return tn(e,a,f,i),a.child}function Wl(e,a){return e!==null&&e.tag===22||a.stateNode!==null||(a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.sibling}function zv(e,a,i,s,f){var p=C0();return p=p===null?null:{parent:Ft._currentValue,pool:p},a.memoizedState={baseLanes:i,cachePool:p},e!==null&&gu(a,null),A0(),A2(a),e!==null&&fo(e,a,s,!0),a.childLanes=f,null}function ku(e,a){return a=Du({mode:a.mode,children:a.children},e.mode),a.ref=e.ref,e.child=a,a.return=e,a}function Mv(e,a,i){return bo(a,e.child,null,i),e=ku(a,a.pendingProps),e.flags|=2,ia(a),a.memoizedState=null,e}function mE(e,a,i){var s=a.pendingProps,f=(a.flags&128)!==0;if(a.flags&=-129,e===null){if(We){if(s.mode==="hidden")return e=ku(a,s),a.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Wl(null,e);if(N0(a),(e=Ct)?(e=Jb(e,Ta),e=e!==null&&e.data==="&"?e:null,e!==null&&(a.memoizedState={dehydrated:e,treeContext:lr!==null?{id:ti,overflow:ni}:null,retryLane:536870912,hydrationErrors:null},i=u2(e),i.return=a,a.child=i,cn=a,Ct=null)):e=null,e===null)throw ur(a);return a.lanes=536870912,null}return ku(a,s)}var p=e.memoizedState;if(p!==null){var w=p.dehydrated;if(N0(a),f)if(a.flags&256)a.flags&=-257,a=Mv(e,a,i);else if(a.memoizedState!==null)a.child=e.child,a.flags|=128,a=null;else throw Error(o(558));else if(qt||fo(e,a,i,!1),f=(i&e.childLanes)!==0,qt||f){if(gr.current===null){if(s=xt,s!==null&&(w=Wr(s,i),w!==0&&w!==p.retryLane))throw p.retryLane=w,so(e,w),qn(s,e,w),Q0;Ju()}a=Mv(e,a,i)}else e=p.treeContext,Ct=za(w.nextSibling),cn=a,We=!0,cr=null,Ta=!1,e!==null&&p2(a,e),a=ku(a,s),a.flags|=134221824;return a}return e=Ni(e.child,{mode:s.mode,children:s.children}),e.ref=a.ref,a.child=e,e.return=a,e}function Es(e,a){var i=a.ref;if(i===null)e!==null&&e.ref!==null&&(a.flags|=4194816);else{if(typeof i!="function"&&typeof i!="object")throw Error(o(284));(e===null||e.ref!==i)&&(a.flags|=4194816)}}function J0(e,a,i,s,f){return po(a),i=D0(e,a,i,s,void 0,f),s=_0(),e!==null&&!qt?($0(e,a,f),Li(e,a,f)):(We&&s&&fu(a),a.flags|=1,tn(e,a,i,f),a.child)}function Rv(e,a,i,s,f,p){return po(a),a.updateQueue=null,i=N2(a,s,i,f),j2(e),s=_0(),e!==null&&!qt?($0(e,a,p),Li(e,a,p)):(We&&s&&fu(a),a.flags|=1,tn(e,a,i,p),a.child)}function Av(e,a,i,s,f){if(po(a),a.stateNode===null){var p=ms,w=i.contextType;typeof w=="object"&&w!==null&&(p=gn(w)),p=new i(s,p),a.memoizedState=p.state!==null&&p.state!==void 0?p.state:null,p.updater=W0,a.stateNode=p,p._reactInternals=a,p=a.stateNode,p.props=s,p.state=a.memoizedState,p.refs={},E0(a),w=i.contextType,p.context=typeof w=="object"&&w!==null?gn(w):ms,p.state=a.memoizedState,w=i.getDerivedStateFromProps,typeof w=="function"&&(K0(a,i,w,s),p.state=a.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof p.getSnapshotBeforeUpdate=="function"||typeof p.UNSAFE_componentWillMount!="function"&&typeof p.componentWillMount!="function"||(w=p.state,typeof p.componentWillMount=="function"&&p.componentWillMount(),typeof p.UNSAFE_componentWillMount=="function"&&p.UNSAFE_componentWillMount(),w!==p.state&&W0.enqueueReplaceState(p,p.state,null),Xl(a,s,p,f),Yl(),p.state=a.memoizedState),typeof p.componentDidMount=="function"&&(a.flags|=4194308),s=!0}else if(e===null){p=a.stateNode;var j=a.memoizedProps,$=yo(i,j);p.props=$;var B=p.context,W=i.contextType;w=ms,typeof W=="object"&&W!==null&&(w=gn(W));var ie=i.getDerivedStateFromProps;W=typeof ie=="function"||typeof p.getSnapshotBeforeUpdate=="function",j=a.pendingProps!==j,W||typeof p.UNSAFE_componentWillReceiveProps!="function"&&typeof p.componentWillReceiveProps!="function"||(j||B!==w)&&mv(a,p,s,w),pr=!1;var H=a.memoizedState;p.state=H,Xl(a,s,p,f),Yl(),B=a.memoizedState,j||H!==B||pr?(typeof ie=="function"&&(K0(a,i,ie,s),B=a.memoizedState),($=pr||hv(a,i,$,s,H,B,w))?(W||typeof p.UNSAFE_componentWillMount!="function"&&typeof p.componentWillMount!="function"||(typeof p.componentWillMount=="function"&&p.componentWillMount(),typeof p.UNSAFE_componentWillMount=="function"&&p.UNSAFE_componentWillMount()),typeof p.componentDidMount=="function"&&(a.flags|=4194308)):(typeof p.componentDidMount=="function"&&(a.flags|=4194308),a.memoizedProps=s,a.memoizedState=B),p.props=s,p.state=B,p.context=w,s=$):(typeof p.componentDidMount=="function"&&(a.flags|=4194308),s=!1)}else{p=a.stateNode,z0(e,a),w=a.memoizedProps,W=yo(i,w),p.props=W,ie=a.pendingProps,H=p.context,B=i.contextType,$=ms,typeof B=="object"&&B!==null&&($=gn(B)),j=i.getDerivedStateFromProps,(B=typeof j=="function"||typeof p.getSnapshotBeforeUpdate=="function")||typeof p.UNSAFE_componentWillReceiveProps!="function"&&typeof p.componentWillReceiveProps!="function"||(w!==ie||H!==$)&&mv(a,p,s,$),pr=!1,H=a.memoizedState,p.state=H,Xl(a,s,p,f),Yl();var q=a.memoizedState;w!==ie||H!==q||pr||e!==null&&e.dependencies!==null&&hu(e.dependencies)?(typeof j=="function"&&(K0(a,i,j,s),q=a.memoizedState),(W=pr||hv(a,i,W,s,H,q,$)||e!==null&&e.dependencies!==null&&hu(e.dependencies))?(B||typeof p.UNSAFE_componentWillUpdate!="function"&&typeof p.componentWillUpdate!="function"||(typeof p.componentWillUpdate=="function"&&p.componentWillUpdate(s,q,$),typeof p.UNSAFE_componentWillUpdate=="function"&&p.UNSAFE_componentWillUpdate(s,q,$)),typeof p.componentDidUpdate=="function"&&(a.flags|=4),typeof p.getSnapshotBeforeUpdate=="function"&&(a.flags|=1024)):(typeof p.componentDidUpdate!="function"||w===e.memoizedProps&&H===e.memoizedState||(a.flags|=4),typeof p.getSnapshotBeforeUpdate!="function"||w===e.memoizedProps&&H===e.memoizedState||(a.flags|=1024),a.memoizedProps=s,a.memoizedState=q),p.props=s,p.state=q,p.context=$,s=W):(typeof p.componentDidUpdate!="function"||w===e.memoizedProps&&H===e.memoizedState||(a.flags|=4),typeof p.getSnapshotBeforeUpdate!="function"||w===e.memoizedProps&&H===e.memoizedState||(a.flags|=1024),s=!1)}return p=s,Es(e,a),s=(a.flags&128)!==0,p||s?(p=a.stateNode,i=s&&typeof i.getDerivedStateFromError!="function"?null:p.render(),a.flags|=1,e!==null&&s?(a.child=bo(a,e.child,null,f),a.child=bo(a,null,i,f)):tn(e,a,i,f),a.memoizedState=p.state,e=a.child):e=Li(e,a,f),e}function jv(e,a,i,s){return co(),a.flags|=256,tn(e,a,i,s),a.child}var ep={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function tp(e){return{baseLanes:e,cachePool:x2()}}function np(e,a,i){return e=e!==null?e.childLanes&~i:0,a&&(e|=sa),e}function Nv(e,a,i){var s=a.pendingProps,f=!1,p=(a.flags&128)!==0,w;if((w=p)||(w=e!==null&&e.memoizedState===null?!1:(bn.current&2)!==0),w&&(f=!0,a.flags&=-129),w=(a.flags&32)!==0,a.flags&=-33,e===null){if(We){if(f?vr(a):br(),(e=Ct)?(e=Jb(e,Ta),e=e!==null&&e.data!=="&"?e:null,e!==null&&(a.memoizedState={dehydrated:e,treeContext:lr!==null?{id:ti,overflow:ni}:null,retryLane:536870912,hydrationErrors:null},i=u2(e),i.return=a,a.child=i,cn=a,Ct=null)):e=null,e===null)throw ur(a);return th(e)?a.lanes=32:a.lanes=536870912,null}return p=s.children,s=s.fallback,f?(br(),f=a.mode,p=Du({mode:"hidden",children:p},f),s=lo(s,f,i,null),p.return=a,s.return=a,p.sibling=s,a.child=p,s=a.child,s.memoizedState=tp(i),s.childLanes=np(e,w,i),a.memoizedState=ep,Wl(null,s)):(vr(a),ap(a,p))}var j=e.memoizedState;if(j!==null){var $=j.dehydrated;if($!==null)return gE(e,a,p,w,s,$,j,i)}return f?(br(),f=s.fallback,p=a.mode,j=e.child,$=j.sibling,s=Ni(j,{mode:"hidden",children:s.children}),s.subtreeFlags=j.subtreeFlags&1206910976,$!==null?f=Ni($,f):(f=lo(f,p,i,null),f.flags|=2),f.return=a,s.return=a,s.sibling=f,a.child=s,Wl(null,s),s=a.child,f=e.child.memoizedState,f===null?f=tp(i):(p=f.cachePool,p!==null?(j=Ft._currentValue,p=p.parent!==j?{parent:j,pool:j}:p):p=x2(),f={baseLanes:f.baseLanes|i,cachePool:p}),s.memoizedState=f,s.childLanes=np(e,w,i),a.memoizedState=ep,Wl(e.child,s)):(vr(a),i=e.child,e=i.sibling,i=Ni(i,{mode:"visible",children:s.children}),i.return=a,i.sibling=null,e!==null&&(w=a.deletions,w===null?(a.deletions=[e],a.flags|=16):w.push(e)),a.child=i,a.memoizedState=null,i)}function ap(e,a){return a=Du({mode:"visible",children:a},e.mode),a.return=e,e.child=a}function Du(e,a){return e=Yn(22,e,null,a),e.lanes=0,e}function _u(e,a,i){return bo(a,e.child,null,i),e=ap(a,a.pendingProps.children),e.flags|=2,a.memoizedState=null,e}function gE(e,a,i,s,f,p,w,j){if(i)return a.flags&256?(vr(a),a.flags&=-257,_u(e,a,j)):a.memoizedState!==null?(br(),a.child=e.child,a.flags|=128,null):(br(),p=f.fallback,w=a.mode,f=Du({mode:"visible",children:f.children},w),p=lo(p,w,j,null),p.flags|=2,f.return=a,p.return=a,f.sibling=p,a.child=f,bo(a,e.child,null,j),f=a.child,f.memoizedState=tp(j),f.childLanes=np(e,s,j),a.memoizedState=ep,Wl(null,f));if(vr(a),th(p)){if(s=p.nextSibling&&p.nextSibling.dataset,s)var $=s.dgst;return s=$,s!==""&&(f=Error(o(419)),f.stack="",f.digest=s,Pl({value:f,source:null,stack:null})),_u(e,a,j)}if(qt||fo(e,a,j,!1),s=(j&e.childLanes)!==0,qt||s){if(gr.current!==null)return _u(e,a,j);if(s=xt,s!==null&&(f=Wr(s,j),f!==0&&f!==w.retryLane))throw w.retryLane=f,so(e,f),qn(s,e,f),Q0;return eh(p)||Ju(),_u(e,a,j)}return eh(p)?(a.flags|=192,a.child=e.child,null):(e=w.treeContext,Ct=za(p.nextSibling),cn=a,We=!0,cr=null,Ta=!1,e!==null&&p2(a,e),a=ap(a,f.children),a.flags|=134221824,a)}function Ov(e,a,i){e.lanes|=a;var s=e.alternate;s!==null&&(s.lanes|=a),pu(e.return,a,i)}function kv(e){for(var a=null;e!==null;){var i=e.alternate;i!==null&&Su(i)===null&&(a=e),e=e.sibling}return a}function $u(e,a,i,s,f,p){var w=e.memoizedState;w===null?e.memoizedState={isBackwards:a,rendering:null,renderingStartTime:0,last:s,tail:i,tailMode:f,treeForkCount:p}:(w.isBackwards=a,w.rendering=null,w.renderingStartTime=0,w.last=s,w.tail=i,w.tailMode=f,w.treeForkCount=p)}function ip(e){var a=e.child;for(e.child=null;a!==null;){var i=a.sibling;a.sibling=e.child,e.child=a,a=i}}function rp(e,a,i){var s=a.pendingProps,f=s.revealOrder,p=s.tail;s=s.children;var w=bn.current;if(a.flags&128)return Fl(a,w),null;var j=(w&2)!==0;if(j?(w=w&1|2,a.flags|=128):w&=1,Fl(a,w),f==="backwards"&&e!==null?(ip(e),tn(e,a,s,i),ip(e)):tn(e,a,s,i),s=We?Ll:0,!j&&e!==null&&(e.flags&128)!==0)e:for(e=a.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Ov(e,i,a);else if(e.tag===19)Ov(e,i,a);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break e;for(;e.sibling===null;){if(e.return===null||e.return===a)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(f){case"backwards":i=kv(a.child),i===null?(f=a.child,a.child=null):(f=i.sibling,i.sibling=null,ip(a)),$u(a,!0,f,null,p,s);break;case"unstable_legacy-backwards":for(i=null,f=a.child,a.child=null;f!==null;){if(e=f.alternate,e!==null&&Su(e)===null){a.child=f;break}e=f.sibling,f.sibling=i,i=f,f=e}$u(a,!0,i,null,p,s);break;case"together":$u(a,!1,null,null,void 0,s);break;case"independent":a.memoizedState=null;break;default:i=kv(a.child),i===null?(f=a.child,a.child=null):(f=i.sibling,i.sibling=null),$u(a,!1,f,i,p,s)}return a.child}function Dv(e,a,i){var s=a.pendingProps;return fr(a,a.type,s.value),tn(e,a,s.children,i),a.child}function Li(e,a,i){if(e!==null&&(a.dependencies=e.dependencies),Sr|=a.lanes,(i&a.childLanes)===0)if(e!==null){if(fo(e,a,i,!1),(i&a.childLanes)===0)return null}else return null;if(e!==null&&a.child!==e.child)throw Error(o(153));if(a.child!==null){for(e=a.child,i=Ni(e,e.pendingProps),a.child=i,i.return=a;e.sibling!==null;)e=e.sibling,i=i.sibling=Ni(e,e.pendingProps),i.return=a;i.sibling=null}return a.child}function op(e,a){return(e.lanes&a)!==0?!0:(e=e.dependencies,!!(e!==null&&hu(e)))}function vE(e,a,i){switch(a.tag){case 3:Vt(a,a.stateNode.containerInfo),fr(a,Ft,e.memoizedState.cache),co();break;case 27:case 5:Vn(a);break;case 4:Vt(a,a.stateNode.containerInfo);break;case 10:fr(a,a.type,a.memoizedProps.value);break;case 31:if(a.memoizedState!==null)return a.flags|=128,N0(a),null;break;case 13:var s=a.memoizedState;if(s!==null){if(s.dehydrated!==null)return vr(a),a.flags|=128,null;s=fo(e,a,i,!1);var f=a.child.childLanes;return s||(i&f)!==0?Nv(e,a,i):(vr(a),e=Li(e,a,i),e!==null?e.sibling:null)}vr(a);break;case 19:if(a.flags&128)return rp(e,a,i);if(f=(e.flags&128)!==0,s=(i&a.childLanes)!==0,s||(fo(e,a,i,!1),s=(i&a.childLanes)!==0),f){if(s)return rp(e,a,i);a.flags|=128}if(f=a.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),Fl(a,bn.current),s)break;return null;case 22:return a.lanes=0,Ev(e,a,i,a.pendingProps);case 24:fr(a,Ft,e.memoizedState.cache)}return Li(e,a,i)}function _v(e,a,i){if(e!==null)if(e.memoizedProps!==a.pendingProps)qt=!0;else{if(!op(e,i)&&(a.flags&128)===0)return qt=!1,vE(e,a,i);qt=(e.flags&131072)!==0}else qt=!1,We&&(a.flags&1048576)!==0&&d2(a,Ll,a.index);switch(a.lanes=0,a.tag){case 16:e:{var s=a.pendingProps;if(e=go(a.elementType),a.type=e,typeof e=="function")p0(e)?(s=yo(e,s),a.tag=1,a=Av(null,a,e,s,i)):(a.tag=0,a=J0(null,a,e,s,i));else{if(e!=null){var f=e.$$typeof;if(f===X){a.tag=11,a=Sv(null,a,e,s,i);break e}else if(f===ce){a.tag=14,a=Cv(null,a,e,s,i);break e}else if(f===ue){a.tag=10,a.type=e,a=Dv(null,a,i);break e}}throw a=Me(e)||e,Error(o(306,a,""))}}return a;case 0:return J0(e,a,a.type,a.pendingProps,i);case 1:return s=a.type,f=yo(s,a.pendingProps),Av(e,a,s,f,i);case 3:e:{if(Vt(a,a.stateNode.containerInfo),e===null)throw Error(o(387));s=a.pendingProps;var p=a.memoizedState;f=p.element,z0(e,a),Xl(a,s,null,i);var w=a.memoizedState;if(s=w.cache,fr(a,Ft,s),s!==p.cache&&y0(a,[Ft],i,!0),Yl(),s=w.element,p.isDehydrated)if(p={element:s,isDehydrated:!1,cache:w.cache},a.updateQueue.baseState=p,a.memoizedState=p,a.flags&256){a=jv(e,a,s,i);break e}else if(s!==f){f=wa(Error(o(424)),a),Pl(f),a=jv(e,a,s,i);break e}else{switch(e=a.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Ct=za(e.firstChild),cn=a,We=!0,cr=null,Ta=!0,i=E2(a,null,s,i),a.child=i;i;)i.flags=i.flags&-3|134221824,i=i.sibling}else{if(co(),s===f){a=Li(e,a,i);break e}tn(e,a,s,i)}a=a.child}return a;case 26:return Es(e,a),e===null?(i=ox(a.type,null,a.pendingProps,null))?a.memoizedState=i:We||(a.stateNode=Ib(a.type,a.pendingProps,Rt.current,a)):a.memoizedState=ox(a.type,e.memoizedProps,a.pendingProps,e.memoizedState),null;case 27:return Vn(a),e===null&&We&&(s=a.stateNode=nx(a.type,a.pendingProps,Rt.current),cn=a,Ta=!0,f=Ct,zr(a.type)?(nh=f,Ct=za(s.firstChild)):Ct=f),tn(e,a,a.pendingProps.children,i),Es(e,a),e===null&&(a.flags|=4194304),a.child;case 5:return e===null&&We&&((f=s=Ct)&&(s=fz(s,a.type,a.pendingProps,Ta),s!==null?(a.stateNode=s,cn=a,Ct=za(s.firstChild),Ta=!1,f=!0):f=!1),f||ur(a)),Vn(a),f=a.type,p=a.pendingProps,w=e!==null?e.memoizedProps:null,s=p.children,Gp(f,p)?s=null:w!==null&&Gp(f,w)&&(a.flags|=32),a.memoizedState!==null&&(f=D0(e,a,oE,null,null,i),Us._currentValue=f),Es(e,a),tn(e,a,s,i),a.child;case 6:return e===null&&We&&((e=i=Ct)&&(i=dz(i,a.pendingProps,Ta),i!==null?(a.stateNode=i,cn=a,Ct=null,e=!0):e=!1),e||ur(a)),null;case 13:return Nv(e,a,i);case 4:return Vt(a,a.stateNode.containerInfo),s=a.pendingProps,e===null?a.child=bo(a,null,s,i):tn(e,a,s,i),a.child;case 11:return Sv(e,a,a.type,a.pendingProps,i);case 7:return s=a.pendingProps,Es(e,a),tn(e,a,s,i),a.child;case 8:return tn(e,a,a.pendingProps.children,i),a.child;case 12:return tn(e,a,a.pendingProps.children,i),a.child;case 10:return Dv(e,a,i);case 9:return f=a.type._context,s=a.pendingProps.children,po(a),f=gn(f),s=s(f),a.flags|=1,tn(e,a,s,i),a.child;case 14:return Cv(e,a,a.type,a.pendingProps,i);case 15:return Tv(e,a,a.type,a.pendingProps,i);case 19:return rp(e,a,i);case 31:return mE(e,a,i);case 22:return Ev(e,a,i,a.pendingProps);case 24:return po(a),s=gn(Ft),e===null?(f=C0(),f===null&&(f=xt,p=w0(),f.pooledCache=p,p.refCount++,p!==null&&(f.pooledCacheLanes|=i),f=p),a.memoizedState={parent:s,cache:f},E0(a),fr(a,Ft,f)):((e.lanes&i)!==0&&(z0(e,a),Xl(a,null,null,i),Yl()),f=e.memoizedState,p=a.memoizedState,f.parent!==s?(f={parent:s,cache:s},a.memoizedState=f,a.lanes===0&&(a.memoizedState=a.updateQueue.baseState=f),fr(a,Ft,s)):(s=p.cache,fr(a,Ft,s),s!==f.cache&&y0(a,[Ft],i,!0))),tn(e,a,a.pendingProps.children,i),a.child;case 30:return a.stateNode===null&&(a.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=a.pendingProps,s.name!=null&&s.name!=="auto"?a.flags|=e===null?18882560:18874368:We&&fu(a),e!==null&&e.memoizedProps.name!==s.name?a.flags|=4194816:Es(e,a),tn(e,a,s.children,i),a.child;case 29:throw a.pendingProps}throw Error(o(156,a.tag))}function Pi(e){e.flags|=4}function sp(e,a,i,s,f){var p;if((p=(e.mode&32)!==0)&&(p=i===null?ux(a,s):ux(a,s)&&(s.src!==i.src||s.srcSet!==i.srcSet)),p){if(e.flags|=16777216,(f&335544128)===f)if(e.stateNode.complete)e.flags|=8192;else if(gb())e.flags|=8192;else throw vo=bu,T0}else e.flags&=-16777217}function $v(e,a){if(a.type!=="stylesheet"||(a.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!fx(a))if(gb())e.flags|=8192;else throw vo=bu,T0}function Lu(e,a){a!==null&&(e.flags|=4),e.flags&16384&&(a=e.tag!==22?$a():536870912,e.lanes|=a,js|=a)}function Zl(e,a){if(!We)switch(e.tailMode){case"visible":break;case"collapsed":for(var i=e.tail,s=null;i!==null;)i.alternate!==null&&(s=i),i=i.sibling;s===null?a||e.tail===null?e.tail=null:e.tail.sibling=null:s.sibling=null;break;default:for(a=e.tail,i=null;a!==null;)a.alternate!==null&&(i=a),a=a.sibling;i===null?e.tail=null:i.sibling=null}}function Tt(e){var a=e.alternate!==null&&e.alternate.child===e.child,i=0,s=0;if(a)for(var f=e.child;f!==null;)i|=f.lanes|f.childLanes,s|=f.subtreeFlags&1206910976,s|=f.flags&1206910976,f.return=e,f=f.sibling;else for(f=e.child;f!==null;)i|=f.lanes|f.childLanes,s|=f.subtreeFlags,s|=f.flags,f.return=e,f=f.sibling;return e.subtreeFlags|=s,e.childLanes=i,a}function bE(e,a,i){var s=a.pendingProps;switch(g0(a),a.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Tt(a),null;case 1:return Tt(a),null;case 3:return i=a.stateNode,s=null,e!==null&&(s=e.memoizedState.cache),a.memoizedState.cache!==s&&(a.flags|=2048),Di(Ft),Jt(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(e===null||e.child===null)&&(bs(a)?Pi(a):e===null||e.memoizedState.isDehydrated&&(a.flags&256)===0||(a.flags|=1024,b0())),Tt(a),null;case 26:var f=a.type,p=a.memoizedState;return e===null?(Pi(a),p!==null?(Tt(a),$v(a,p)):(Tt(a),sp(a,f,null,s,i))):p?p!==e.memoizedState?(Pi(a),Tt(a),$v(a,p)):(Tt(a),a.flags&=-16777217):(e=e.memoizedProps,e!==s&&Pi(a),Tt(a),sp(a,f,e,s,i)),null;case 27:if(An(a),i=Rt.current,f=a.type,e!==null&&a.stateNode!=null)e.memoizedProps!==s&&Pi(a);else{if(!s){if(a.stateNode===null)throw Error(o(166));return Tt(a),a.subtreeFlags&=-33554433,null}e=St.current,bs(a)?h2(a):(e=nx(f,s,i),a.stateNode=e,Pi(a))}return Tt(a),a.subtreeFlags&=-33554433,null;case 5:if(An(a),f=a.type,e!==null&&a.stateNode!=null)e.memoizedProps!==s&&Pi(a);else{if(!s){if(a.stateNode===null)throw Error(o(166));return Tt(a),a.subtreeFlags&=-33554433,null}if(p=St.current,bs(a))h2(a);else{var w=lc(Rt.current);switch(p){case 1:p=w.createElementNS("http://www.w3.org/2000/svg",f);break;case 2:p=w.createElementNS("http://www.w3.org/1998/Math/MathML",f);break;default:switch(f){case"svg":p=w.createElementNS("http://www.w3.org/2000/svg",f);break;case"math":p=w.createElementNS("http://www.w3.org/1998/Math/MathML",f);break;case"script":p=w.createElement("div"),p.innerHTML="<script><\/script>",p=p.removeChild(p.firstChild);break;case"select":p=typeof s.is=="string"?w.createElement("select",{is:s.is}):w.createElement("select"),s.multiple?p.multiple=!0:s.size&&(p.size=s.size);break;default:p=typeof s.is=="string"?w.createElement(f,{is:s.is}):w.createElement(f)}}p[jt]=a,p[pn]=s;e:for(w=a.child;w!==null;){if(w.tag===5||w.tag===6)p.appendChild(w.stateNode);else if(w.tag!==4&&w.tag!==27&&w.child!==null){w.child.return=w,w=w.child;continue}if(w===a)break e;for(;w.sibling===null;){if(w.return===null||w.return===a)break e;w=w.return}w.sibling.return=w.return,w=w.sibling}a.stateNode=p;e:switch(yn(p,f,s),f){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break e;case"img":s=!0;break e;default:s=!1}s&&Pi(a)}}return Tt(a),a.subtreeFlags&=-33554433,sp(a,a.type,e===null?null:e.memoizedProps,a.pendingProps,i),null;case 6:if(e&&a.stateNode!=null)e.memoizedProps!==s&&Pi(a);else{if(typeof s!="string"&&a.stateNode===null)throw Error(o(166));if(e=Rt.current,bs(a)){if(e=a.stateNode,i=a.memoizedProps,s=null,f=cn,f!==null)switch(f.tag){case 27:case 5:s=f.memoizedProps}e[jt]=a,e=!!(e.nodeValue===i||s!==null&&s.suppressHydrationWarning===!0||_b(e.nodeValue,i)),e||ur(a,!0)}else e=lc(e).createTextNode(s),e[jt]=a,a.stateNode=e}return Tt(a),null;case 31:if(i=a.memoizedState,e===null||e.memoizedState!==null){if(s=bs(a),i!==null){if(e===null){if(!s)throw Error(o(318));if(e=a.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(o(557));e[jt]=a}else co(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;Tt(a),e=!1}else i=b0(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),e=!0;if(!e)return a.flags&256?(ia(a),a):(ia(a),null);if((a.flags&128)!==0)throw Error(o(558))}return Tt(a),null;case 13:if(s=a.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(f=bs(a),s!==null&&s.dehydrated!==null){if(e===null){if(!f)throw Error(o(318));if(f=a.memoizedState,f=f!==null?f.dehydrated:null,!f)throw Error(o(317));f[jt]=a}else co(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;Tt(a),f=!1}else f=b0(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=f),f=!0;if(!f)return a.flags&256?(ia(a),a):(ia(a),null)}return ia(a),(a.flags&128)!==0?(a.lanes=i,a):(i=s!==null,e=e!==null&&e.memoizedState!==null,i&&(s=a.child,f=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(f=s.alternate.memoizedState.cachePool.pool),p=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(p=s.memoizedState.cachePool.pool),p!==f&&(s.flags|=2048)),i!==e&&i&&(a.child.flags|=8192),Lu(a,a.updateQueue),Tt(a),null);case 4:return Jt(),e===null&&Bp(a.stateNode.containerInfo),a.flags|=67108864,Tt(a),null;case 10:return Di(a.type),Tt(a),null;case 19:if(O0(a),s=a.memoizedState,s===null)return Tt(a),null;if(f=(a.flags&128)!==0,p=s.rendering,p===null)if(f)Zl(s,!1);else{if(Dt!==0||e!==null&&(e.flags&128)!==0)for(e=a.child;e!==null;){if(p=Su(e),p!==null){for(a.flags|=128,Zl(s,!1),e=p.updateQueue,a.updateQueue=e,Lu(a,e),a.subtreeFlags=0,e=i,i=a.child;i!==null;)c2(i,e),i=i.sibling;return Fl(a,bn.current&1|2),We&&Oi(a,s.treeForkCount),a.child}e=e.sibling}s.tail!==null&&Xe()>Ku&&(a.flags|=128,f=!0,Zl(s,!1),a.lanes=4194304)}else{if(!f)if(e=Su(p),e!==null){if(a.flags|=128,f=!0,e=e.updateQueue,a.updateQueue=e,Lu(a,e),Zl(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!p.alternate&&!We)return Tt(a),null}else 2*Xe()-s.renderingStartTime>Ku&&i!==536870912&&(a.flags|=128,f=!0,Zl(s,!1),a.lanes=4194304);s.isBackwards?(p.sibling=a.child,a.child=p):(e=s.last,e!==null?e.sibling=p:a.child=p,s.last=p)}if(s.tail!==null){e=s.tail;e:{for(i=e;i!==null;){if(i.alternate!==null){i=!1;break e}i=i.sibling}i=!0}return s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Xe(),e.sibling=null,p=bn.current,p=f?p&1|2:p&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!i||We?Fl(a,p):(i=p,Ne(vn,a),Ne(bn,i),zn===null&&(zn=a)),We&&Oi(a,s.treeForkCount),e}return Tt(a),null;case 22:case 23:return ia(a),j0(),s=a.memoizedState!==null,e!==null?e.memoizedState!==null!==s&&(a.flags|=8192):s&&(a.flags|=8192),s?(i&536870912)!==0&&(a.flags&128)===0&&(Tt(a),a.subtreeFlags&6&&(a.flags|=8192)):Tt(a),i=a.updateQueue,i!==null&&Lu(a,i.retryQueue),i=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(i=e.memoizedState.cachePool.pool),s=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(s=a.memoizedState.cachePool.pool),s!==i&&(a.flags|=2048),e!==null&&ze(mo),null;case 24:return i=null,e!==null&&(i=e.memoizedState.cache),a.memoizedState.cache!==i&&(a.flags|=2048),Di(Ft),Tt(a),null;case 25:return null;case 30:return a.flags|=33554432,Tt(a),null}throw Error(o(156,a.tag))}function xE(e,a){switch(g0(a),a.tag){case 1:return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 3:return Di(Ft),Jt(),e=a.flags,(e&65536)!==0&&(e&128)===0?(a.flags=e&-65537|128,a):null;case 26:case 27:case 5:return An(a),null;case 31:if(a.memoizedState!==null){if(ia(a),a.alternate===null)throw Error(o(340));co()}return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 13:if(ia(a),e=a.memoizedState,e!==null&&e.dehydrated!==null){if(a.alternate===null)throw Error(o(340));co()}return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 19:return O0(a),e=a.flags,e&65536?(a.flags=e&-65537|128,e=a.memoizedState,e!==null&&(e.rendering=null,e.tail=null),a.flags|=4,a):null;case 4:return Jt(),null;case 10:return Di(a.type),null;case 22:case 23:return ia(a),j0(),e!==null&&ze(mo),e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 24:return Di(Ft),null;case 25:return null;default:return null}}function Lv(e,a){switch(g0(a),a.tag){case 3:Di(Ft),Jt();break;case 26:case 27:case 5:An(a);break;case 4:Jt();break;case 31:a.memoizedState!==null&&ia(a);break;case 13:ia(a);break;case 19:O0(a);break;case 10:Di(a.type);break;case 22:case 23:ia(a),j0(),e!==null&&ze(mo);break;case 24:Di(Ft)}}function Ql(e,a){try{var i=a.updateQueue,s=i!==null?i.lastEffect:null;if(s!==null){var f=s.next;i=f;do{if((i.tag&e)===e){s=void 0;var p=i.create,w=i.inst;s=p(),w.destroy=s}i=i.next}while(i!==f)}}catch(j){ht(a,a.return,j)}}function xr(e,a,i){try{var s=a.updateQueue,f=s!==null?s.lastEffect:null;if(f!==null){var p=f.next;s=p;do{if((s.tag&e)===e){var w=s.inst,j=w.destroy;if(j!==void 0){w.destroy=void 0,f=a;var $=i,B=j;try{B()}catch(W){ht(f,$,W)}}}s=s.next}while(s!==p)}}catch(W){ht(a,a.return,W)}}function Pv(e){var a=e.updateQueue;if(a!==null){var i=e.stateNode;try{M2(a,i)}catch(s){ht(e,e.return,s)}}}function Iv(e,a,i){i.props=yo(e.type,e.memoizedProps),i.state=e.memoizedState;try{i.componentWillUnmount()}catch(s){ht(e,a,s)}}function ai(e,a){try{var i=e.ref;if(i!==null){switch(e.tag){case 26:case 27:case 5:var s=e.stateNode;break;case 30:var f=e.stateNode,p=Ai(e.memoizedProps,f);(f.ref===null||f.ref.name!==p)&&(f.ref=Fb(p)),s=f.ref;break;case 7:if(e.stateNode===null){var w=new ca(e);g(e.child,!1,cz,w,void 0,void 0),e.stateNode=w}s=e.stateNode;break;default:s=e.stateNode}typeof i=="function"?e.refCleanup=i(s):i.current=s}}catch(j){ht(e,a,j)}}function xn(e,a){var i=e.ref,s=e.refCleanup;if(i!==null)if(typeof s=="function")try{s()}catch(f){ht(e,a,f)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof i=="function")try{i(null)}catch(f){ht(e,a,f)}else i.current=null}function Pu(e,a){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&a!==null)for(var i=0;i<a.length;i++)Qb(e.stateNode,a[i])}function Hv(e){for(var a=e.return;a!==null&&(cp(a)&&Qb(e.stateNode,a.stateNode),!lp(a));)a=a.return}function Jl(e){for(var a=e.return;a!==null&&(cp(a)&&uz(e.stateNode,a.stateNode),!lp(a));)a=a.return}function lp(e){return e.tag===5||e.tag===3||e.tag===27}function cp(e){return e&&e.tag===7&&e.stateNode!==null}function up(e){var a=e.type,i=e.memoizedProps,s=e.stateNode;try{e:switch(a){case"button":case"input":case"select":case"textarea":i.autoFocus&&s.focus();break e;case"img":i.src?s.src=i.src:i.srcSet&&(s.srcset=i.srcSet)}}catch(f){ht(e,e.return,f)}}function fp(e,a,i){try{var s=e.stateNode;XE(s,e.type,i,a),s[pn]=a}catch(f){ht(e,e.return,f)}}function Vv(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&zr(e.type)||e.tag===4}function dp(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Vv(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&zr(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function pp(e,a,i,s){var f=e.tag;if(f===5||f===6)f=e.stateNode,a?(i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i).insertBefore(f,a):(a=i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i,a.appendChild(f),i=i._reactRootContainer,i!=null||a.onclick!==null||(a.onclick=On)),Pu(e,s),$e=!0;else if(f!==4&&(f===27&&(Pu(e,s),s=null,zr(e.type)&&(i=e.stateNode,a=null)),e=e.child,e!==null))for(pp(e,a,i,s),e=e.sibling;e!==null;)pp(e,a,i,s),e=e.sibling}function Iu(e,a,i,s){var f=e.tag;if(f===5||f===6)f=e.stateNode,a?i.insertBefore(f,a):i.appendChild(f),Pu(e,s),$e=!0;else if(f!==4&&(f===27&&(Pu(e,s),s=null,zr(e.type)&&(i=e.stateNode)),e=e.child,e!==null))for(Iu(e,a,i,s),e=e.sibling;e!==null;)Iu(e,a,i,s),e=e.sibling}function Bv(e){var a=e.stateNode,i=e.memoizedProps;try{for(var s=e.type,f=a.attributes;f.length;)a.removeAttributeNode(f[0]);yn(a,s,i),a[jt]=e,a[pn]=i}catch(p){ht(e,e.return,p)}}var Hu=!1,ra=null;function Uv(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Hu=!0)}var ii=null;function Yv(){var e=ii;return ii=null,e}var Xn=0;function zs(e,a,i,s,f){return Xn=0,Xv(e.child,a,i,s,f)}function Xv(e,a,i,s,f){for(var p=!1;e!==null;){if(e.tag===5){var w=e.stateNode;if(s!==null){var j=Wp(w);s.push(j),j.view&&(p=!0)}else p||Wp(w).view&&(p=!0);Hu=!0,Yb(w,Xn===0?a:a+"_"+Xn,i),Xn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&f||Xv(e.child,a,i,s,f)&&(p=!0));e=e.sibling}return p}function ri(e,a){for(;e!==null;)e.tag===5?Xb(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&a||ri(e.child,a)),e=e.sibling}function Vu(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Vu(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var a=e.memoizedProps;if(a.name==null||a.name==="auto")throw Error(o(544));var i=a.name;a=ji(a.default,a.share),a!=="none"&&(zs(e,i,a,null,!1)||ri(e.child,!1))}e=e.sibling}}function hp(e,a){if(e.tag===30){var i=e.stateNode,s=e.memoizedProps,f=Ai(s,i),p=ji(s.default,i.paired?s.share:s.enter);p!=="none"?zs(e,f,p,null,!1)?(Vu(e),i.paired||a||Ds(e,s.onEnter)):ri(e.child,!1):Vu(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)hp(e,a),e=e.sibling;else Vu(e)}function mp(e){if(ra!==null&&ra.size!==0){var a=ra;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var i=e.memoizedProps,s=i.name;if(s!=null&&s!=="auto"){var f=a.get(s);if(f!==void 0){var p=ji(i.default,i.share);if(p!=="none"&&(zs(e,s,p,null,!1)?(p=e.stateNode,f.paired=p,p.paired=f,Ds(e,i.onShare)):ri(e.child,!1)),a.delete(s),a.size===0)break}}}mp(e)}e=e.sibling}}}function gp(e){if(e.tag===30){var a=e.memoizedProps,i=Ai(a,e.stateNode),s=ra!==null?ra.get(i):void 0,f=ji(a.default,s!==void 0?a.share:a.exit);f!=="none"&&(zs(e,i,f,null,!1)?s!==void 0?(f=e.stateNode,s.paired=f,f.paired=s,ra.delete(i),Ds(e,a.onShare)):Ds(e,a.onExit):ri(e.child,!1)),ra!==null&&mp(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)gp(e),e=e.sibling;else ra!==null&&mp(e)}function Fv(e){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,i=Ai(a,e.stateNode);a=ji(a.default,a.update),e.flags&=-5,a!=="none"&&zs(e,i,a,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Fv(e);e=e.sibling}}function vp(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.stateNode;a.paired!==null&&(a.paired=null,ri(e.child,!1))}vp(e)}e=e.sibling}}function Bu(e){if(e.tag===30)e.stateNode.paired=null,ri(e.child,!1),vp(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Bu(e),e=e.sibling;else vp(e)}function Gv(e){for(e=e.child;e!==null;)e.tag===30?ri(e.child,!1):(e.subtreeFlags&33554432)!==0&&Gv(e),e=e.sibling}function bp(e,a,i,s,f,p,w){for(var j=!1;a!==null;){if(a.tag===5){var $=a.stateNode;if(p!==null&&Xn<p.length){var B=p[Xn],W=Wp($);(B.view||W.view)&&(j=!0);var ie;if(ie=(e.flags&4)===0)if(W.clip)ie=!0;else{ie=B.rect;var H=W.rect;ie=ie.y!==H.y||ie.x!==H.x||ie.height!==H.height||ie.width!==H.width}ie&&(e.flags|=4),W.abs?W=!B.abs:(B=B.rect,W=W.rect,W=B.height!==W.height||B.width!==W.width),W&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Yb($,Xn===0?i:i+"_"+Xn,f),j&&(e.flags&4)!==0||(ii===null&&(ii=[]),ii.push($,Xn===0?s:s+"_"+Xn,a.memoizedProps)),Xn++}else(a.tag!==22||a.memoizedState===null)&&(a.tag===30&&w?e.flags|=a.flags&32:bp(e,a.child,i,s,f,p,w)&&(j=!0));a=a.sibling}return j}function qv(e,a){for(e=e.child;e!==null;){if(e.tag===30){var i=e.memoizedProps,s=e.stateNode,f=Ai(i,s),p=ji(i.default,i.update),w;w=e.memoizedState,e.memoizedState=null,s=e;var j=e.child;Xn=0,f=bp(s,j,f,f,p,w,!1),(e.flags&4)!==0&&f&&Ds(e,i.onUpdate)}else(e.subtreeFlags&33554432)!==0&&qv(e);e=e.sibling}}var un=!1,dt=!1,oi=!1,xp=!1,Kv=typeof WeakSet=="function"?WeakSet:Set,fn=null,si=!1,ec=!1,Uu=!1,yp=!1;function yE(e,a,i){if(e=e.containerInfo,Xp=Ys,e=J1(e),o0(e)){if("selectionStart"in e)var s={start:e.selectionStart,end:e.selectionEnd};else e:{s=(s=e.ownerDocument)&&s.defaultView||window;var f=s.getSelection&&s.getSelection();if(f&&f.rangeCount!==0){s=f.anchorNode;var p=f.anchorOffset,w=f.focusNode;f=f.focusOffset;try{s.nodeType,w.nodeType}catch{s=null;break e}var j=0,$=-1,B=-1,W=0,ie=0,H=e,q=null;t:for(;;){for(var we;H!==s||p!==0&&H.nodeType!==3||($=j+p),H!==w||f!==0&&H.nodeType!==3||(B=j+f),H.nodeType===3&&(j+=H.nodeValue.length),(we=H.firstChild)!==null;)q=H,H=we;for(;;){if(H===e)break t;if(q===s&&++W===p&&($=j),q===w&&++ie===f&&(B=j),(we=H.nextSibling)!==null)break;H=q,q=H.parentNode}H=we}s=$===-1||B===-1?null:{start:$,end:B}}else s=null}s=s||{start:0,end:0}}else s=null;for(Fp={focusedElem:e,selectionRange:s},Ys=!1,i=(i&335544064)===i,fn=a,a=i?9270:1024;fn!==null;){if(e=fn,i&&(s=e.deletions,s!==null))for(p=0;p<s.length;p++)i&&gp(s[p]);if(e.alternate===null&&(e.flags&2)!==0)i&&Uv(e),Yu(i);else{if(e.tag===22){if(s=e.alternate,e.memoizedState!==null){s!==null&&s.memoizedState===null&&i&&gp(s),Yu(i);continue}else if(s!==null&&s.memoizedState!==null){i&&Uv(e),Yu(i);continue}}s=e.child,(e.subtreeFlags&a)!==0&&s!==null?(s.return=e,fn=s):(i&&Fv(e),Yu(i))}}ra=null}function Yu(e){for(;fn!==null;){var a=fn,i=e,s=a.alternate,f=a.flags;switch(a.tag){case 0:case 11:case 15:break;case 1:if((f&1024)!==0&&s!==null){i=void 0,f=s.memoizedProps,s=s.memoizedState;var p=a.stateNode;try{var w=yo(a.type,f);i=p.getSnapshotBeforeUpdate(w,s),p.__reactInternalSnapshotBeforeUpdate=i}catch(j){ht(a,a.return,j)}}break;case 3:if((f&1024)!==0){if(s=a.stateNode.containerInfo,i=s.nodeType,i===9)Jp(s);else if(i===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":Jp(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:i&&s!==null&&(i=Ai(s.memoizedProps,s.stateNode),f=a.memoizedProps,f=ji(f.default,f.update),f!=="none"&&zs(s,i,f,s.memoizedState=[],!0));break;default:if((f&1024)!==0)throw Error(o(163))}if(s=a.sibling,s!==null){s.return=a.return,fn=s;break}fn=a.return}}function Wv(e,a,i){var s=i.flags;switch(i.tag){case 0:case 11:case 15:li(e,i),s&4&&Ql(5,i);break;case 1:if(li(e,i),s&4)if(e=i.stateNode,a===null)try{e.componentDidMount()}catch(w){ht(i,i.return,w)}else{var f=yo(i.type,a.memoizedProps);a=a.memoizedState;try{e.componentDidUpdate(f,a,e.__reactInternalSnapshotBeforeUpdate)}catch(w){ht(i,i.return,w)}}s&64&&Pv(i),s&512&&ai(i,i.return);break;case 3:if(li(e,i),s&64&&(e=i.updateQueue,e!==null)){if(a=null,i.child!==null)switch(i.child.tag){case 27:case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}try{M2(e,a)}catch(w){ht(i,i.return,w)}}break;case 27:a===null&&s&4&&Bv(i);case 26:case 5:li(e,i),a===null&&s&4&&up(i),s&512&&ai(i,i.return);break;case 12:li(e,i);break;case 31:li(e,i),s&4&&eb(e,i);break;case 13:li(e,i),s&4&&tb(e,i),s&64&&(e=i.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(i=OE.bind(null,i),pz(e,i))));break;case 22:if(s=i.memoizedState!==null||un,!s){var p=a!==null&&a.memoizedState!==null||dt;a=un,f=dt,un=s,(dt=p)&&!f?(s=2,(i.subtreeFlags&8772)!==0&&(s|=1),Ba(e,i,s)):li(e,i),un=a,dt=f}break;case 30:li(e,i),s&512&&ai(i,i.return);break;case 7:s&512&&ai(i,i.return);default:li(e,i)}}function wp(e,a){for(e=e.child;e!==null;)Zv(e,a),e=e.sibling}function Zv(e,a){switch(e.tag){case 5:case 26:try{var i=e.stateNode;if(a){var s=i.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var f=e.stateNode,p=e.memoizedProps.style,w=p!=null&&p.hasOwnProperty("display")?p.display:null;f.style.display=w==null||typeof w=="boolean"?"":(""+w).trim()}}catch($){ht(e,e.return,$)}Sp(e,a);break;case 6:try{e.stateNode.nodeValue=a?"":e.memoizedProps,$e=!0}catch($){ht(e,e.return,$)}break;case 18:try{var j=e.stateNode;a?Ub(j,!0):Ub(e.stateNode,!1)}catch($){ht(e,e.return,$)}break;case 22:case 23:e.memoizedState===null&&wp(e,a);break;default:wp(e,a)}}function Sp(e,a){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var i=e,s=a;switch(i.tag){case 4:Zv(i,s);break e;case 22:i.memoizedState===null&&Sp(i,s);break e;default:Sp(i,s)}}e=e.sibling}}function Qv(e){var a=e.alternate;a!==null&&(e.alternate=null,Qv(a)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(a=e.stateNode,a!==null&&os(a)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var At=null,Fn=!1;function Ha(e,a,i){for(i=i.child;i!==null;)Jv(e,a,i),i=i.sibling}function Jv(e,a,i){if(on&&typeof on.onCommitFiberUnmount=="function")try{on.onCommitFiberUnmount(Ja,i)}catch{}switch(i.tag){case 26:dt||xn(i,a),Ha(e,a,i),i.memoizedState?i.memoizedState.count--:i.stateNode&&!dt&&(i=i.stateNode,i.parentNode.removeChild(i));break;case 27:dt||xn(i,a),Jl(i);var s=At,f=Fn;zr(i.type)&&(At=i.stateNode,Fn=!1),Ha(e,a,i),ax(i.stateNode,i.type,i.memoizedProps),At=s,Fn=f;break;case 5:dt||xn(i,a),Jl(i);case 6:if(i.tag===6&&Jl(i),s=At,f=Fn,At=null,Ha(e,a,i),At=s,Fn=f,At!==null)if(Fn)try{(At.nodeType===9?At.body:At.nodeName==="HTML"?At.ownerDocument.body:At).removeChild(i.stateNode),$e=!0}catch(p){ht(i,a,p)}else try{At.removeChild(i.stateNode),$e=!0}catch(p){ht(i,a,p)}break;case 18:At!==null&&(Fn?(e=At,Bb(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,i.stateNode),Xs(e)):Bb(At,i.stateNode));break;case 4:s=At,f=Fn,At=i.stateNode.containerInfo,Fn=!0,Ha(e,a,i),At=s,Fn=f;break;case 0:case 11:case 14:case 15:xr(2,i,a),dt||xr(4,i,a),Ha(e,a,i);break;case 1:dt||(xn(i,a),s=i.stateNode,typeof s.componentWillUnmount=="function"&&Iv(i,a,s)),Ha(e,a,i);break;case 21:Ha(e,a,i);break;case 22:dt=(s=dt)||i.memoizedState!==null,Ha(e,a,i),dt=s;break;case 30:xn(i,a),Ha(e,a,i);break;case 7:dt||xn(i,a),Ha(e,a,i);break;default:Ha(e,a,i)}}function eb(e,a){if(a.memoizedState===null&&(e=a.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Xs(e)}catch(i){ht(a,a.return,i)}}}function tb(e,a){if(a.memoizedState===null&&(e=a.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Xs(e)}catch(i){ht(a,a.return,i)}}function wE(e){switch(e.tag){case 31:case 13:case 19:var a=e.stateNode;return a===null&&(a=e.stateNode=new Kv),a;case 22:return e=e.stateNode,a=e._retryCache,a===null&&(a=e._retryCache=new Kv),a;default:throw Error(o(435,e.tag))}}function Xu(e,a){var i=wE(e);a.forEach(function(s){if(!i.has(s)){i.add(s);var f=kE.bind(null,e,s);s.then(f,f)}})}function _n(e,a,i){var s=a.deletions;if(s!==null)for(var f=0;f<s.length;f++){var p=s[f],w=e,j=a,$=j;e:for(;$!==null;){switch($.tag){case 27:if(zr($.type)){At=$.stateNode,Fn=!1;break e}break;case 5:At=$.stateNode,Fn=!1;break e;case 3:case 4:At=$.stateNode.containerInfo,Fn=!0;break e}$=$.return}if(At===null)throw Error(o(160));Jv(w,j,p),At=null,Fn=!1,w=p.alternate,w!==null&&(w.return=null),p.return=null}if(a.subtreeFlags&13886)for(a=a.child;a!==null;)nb(a,e,i),a=a.sibling}var Va=null;function nb(e,a,i){var s=e.alternate,f=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(f&4&&(s=e.updateQueue,s=s!==null?s.events:null,s!==null))for(var p=0;p<s.length;p++){var w=s[p];w.ref.impl=w.nextImpl}_n(a,e,i),$n(e),f&4&&(xr(3,e,e.return),Ql(3,e),xr(5,e,e.return));break;case 1:_n(a,e,i),$n(e),f&512&&(dt||s===null||xn(s,s.return)),f&64&&un&&(e=e.updateQueue,e!==null&&(a=e.callbacks,a!==null&&(i=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=i===null?a:i.concat(a))));break;case 26:if(p=Va,_n(a,e,i),$n(e),f&512&&(dt||s===null||xn(s,s.return)),f&4)if(f=s!==null?s.memoizedState:null,i=e.memoizedState,s===null)if(i===null)if(e.stateNode===null)if(un)e.stateNode=Ib(e.type,e.memoizedProps,a.containerInfo,e);else{e:{a=e.type,i=e.memoizedProps,f=p.ownerDocument||p;t:switch(a){case"title":s=f.getElementsByTagName("title")[0],(!s||s[Qr]||s[jt]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=f.createElement(a),f.head.insertBefore(s,f.querySelector("head > title"))),yn(s,a,i),s[jt]=e,ge(s),a=s;break e;case"link":if(p=cx("link","href",f).get(a+(i.href||""))){for(w=0;w<p.length;w++)if(s=p[w],s.getAttribute("href")===(i.href==null||i.href===""?null:i.href)&&s.getAttribute("rel")===(i.rel==null?null:i.rel)&&s.getAttribute("title")===(i.title==null?null:i.title)&&s.getAttribute("crossorigin")===(i.crossOrigin==null?null:i.crossOrigin)){p.splice(w,1);break t}}s=f.createElement(a),yn(s,a,i),f.head.appendChild(s);break;case"meta":if(p=cx("meta","content",f).get(a+(i.content||""))){for(w=0;w<p.length;w++)if(s=p[w],s.getAttribute("content")===(i.content==null?null:""+i.content)&&s.getAttribute("name")===(i.name==null?null:i.name)&&s.getAttribute("property")===(i.property==null?null:i.property)&&s.getAttribute("http-equiv")===(i.httpEquiv==null?null:i.httpEquiv)&&s.getAttribute("charset")===(i.charSet==null?null:i.charSet)){p.splice(w,1);break t}}s=f.createElement(a),yn(s,a,i),f.head.appendChild(s);break;default:throw Error(o(468,a))}s[jt]=e,ge(s),a=s}e.stateNode=a}else un||oh(p,e.type,e.stateNode);else e.stateNode=lx(p,i,e.memoizedProps);else f!==i?(f===null?(a=s.stateNode,a===null||dt||a.parentNode.removeChild(a)):f.count--,i===null?un||oh(p,e.type,e.stateNode):lx(p,i,e.memoizedProps)):i===null&&e.stateNode!==null&&fp(e,e.memoizedProps,s.memoizedProps);break;case 27:_n(a,e,i),$n(e),f&512&&(dt||s===null||xn(s,s.return)),s!==null&&f&4&&fp(e,e.memoizedProps,s.memoizedProps);break;case 5:if(p=oi,oi=!1,_n(a,e,i),oi=p,$n(e),f&512&&(dt||s===null||xn(s,s.return)),e.flags&32){a=e.stateNode;try{Nn(a,""),$e=!0}catch(W){ht(e,e.return,W)}}f&4&&e.stateNode!=null&&(a=e.memoizedProps,fp(e,a,s!==null?s.memoizedProps:a)),f&1024&&(xp=!0);break;case 6:if(_n(a,e,i),$n(e),f&4){if(e.stateNode===null)throw Error(o(162));a=e.memoizedProps,i=e.stateNode;try{i.nodeValue=a,$e=!0}catch(W){ht(e,e.return,W)}}break;case 3:if($e=!1,sf=null,p=Va,Va=cc(a.containerInfo),_n(a,e,i),Va=p,$n(e),f&4&&s!==null&&s.memoizedState.isDehydrated)try{Xs(a.containerInfo)}catch(W){ht(e,e.return,W)}xp&&(xp=!1,ab(e)),$e=!1;break;case 4:f=oi,oi=un,s=en(),p=Va,Va=cc(e.stateNode.containerInfo),_n(a,e,i),$n(e),Va=p,$e&&ec&&(Uu=!0),$e=s,oi=f;break;case 12:_n(a,e,i),$n(e);break;case 31:_n(a,e,i),$n(e),f&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,Xu(e,a)));break;case 13:_n(a,e,i),$n(e),e.child.flags&8192&&e.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(qu=Xe()),f&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,Xu(e,a)));break;case 22:p=e.memoizedState!==null,w=s!==null&&s.memoizedState!==null;var j=un,$=dt,B=oi;un=j||p,oi=B||p,dt=$||w,_n(a,e,i),dt=$,oi=B,un=j,$n(e),f&8192&&(a=e.stateNode,a._visibility=p?a._visibility&-2:a._visibility|1,!p||s===null||w||un||dt||(a=w||dt,i=un,s=dt,un=p||un,dt=a,yr(e,2),un=i,dt=s),!p&&oi||wp(e,p)),f&4&&(a=e.updateQueue,a!==null&&(i=a.retryQueue,i!==null&&(a.retryQueue=null,Xu(e,i))));break;case 19:_n(a,e,i),$n(e),f&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,Xu(e,a)));break;case 30:f&512&&(dt||s===null||xn(s,s.return)),f=en(),p=ec,w=(i&335544064)===i,j=e.memoizedProps,ec=w&&ji(j.default,j.update)!=="none",_n(a,e,i),$n(e),w&&s!==null&&$e&&(e.flags|=4),ec=p,$e=f;break;case 21:break;case 7:f&512&&(dt||s===null||xn(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=e);default:_n(a,e,i),$n(e)}}function $n(e){var a=e.flags;if(a&2){try{for(var i,s=e.return;s!==null;){if(Vv(s)){i=s;break}s=s.return}s=null;for(var f=e.return;f!==null;){if(cp(f)){var p=f.stateNode;s===null?s=[p]:s.push(p)}if(lp(f))break;f=f.return}var w=s;if(i==null)throw Error(o(160));switch(i.tag){case 27:var j=i.stateNode,$=dp(e);Iu(e,$,j,w);break;case 5:var B=i.stateNode;i.flags&32&&(Nn(B,""),i.flags&=-33);var W=dp(e);Iu(e,W,B,w);break;case 3:case 4:var ie=i.stateNode.containerInfo,H=dp(e);pp(e,H,ie,w);break;default:throw Error(o(161))}}catch(q){ht(e,e.return,q)}e.flags&=-3}a&4096&&(e.flags&=-4097)}function ab(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var a=e;ab(a),a.tag===5&&a.flags&1024&&(a=a.stateNode,Ys=!0,a.reset(),Ys=!1),e=e.sibling}}function Ms(e,a){if(a.subtreeFlags&9270)for(a=a.child;a!==null;)ib(a,e),a=a.sibling;else qv(a)}function ib(e,a){var i=e.alternate;if(i===null)hp(e,!1);else switch(e.tag){case 3:if(yp=si=!1,Yv(),Ms(a,e),!si&&!Uu){if(e=ii,e!==null)for(var s=0;s<e.length;s+=3){i=e[s];var f=e[s+1];Xb(i,e[s+2]),i=i.ownerDocument.documentElement,i!==null&&i.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+f+")"})}e=a.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),yp=!0}ii=null;break;case 5:Ms(a,e);break;case 4:s=si,si=!1,Ms(a,e),si&&(Uu=!0),si=s;break;case 22:e.memoizedState===null&&(i.memoizedState!==null?hp(e,!1):Ms(a,e));break;case 30:s=si,f=Yv(),si=!1,Ms(a,e),si&&(e.flags|=4);var p=e.memoizedProps,w=e.stateNode;a=Ai(p,w),w=Ai(i.memoizedProps,w);var j=ji(p.default,p.update);j==="none"?a=!1:(p=i.memoizedState,i.memoizedState=null,i=e.child,Xn=0,a=bp(e,i,a,w,j,p,!0),Xn!==(p===null?0:p.length)&&(e.flags|=32)),(e.flags&4)!==0&&a?(Ds(e,e.memoizedProps.onUpdate),ii=f):f!==null&&(f.push.apply(f,ii),ii=f),si=(e.flags&32)!==0?!0:s;break;default:Ms(a,e)}}function li(e,a){if(a.subtreeFlags&8772)for(a=a.child;a!==null;)Wv(e,a.alternate,a),a=a.sibling}function yr(e,a){for(e=e.child;e!==null;){var i=e,s=a;switch(i.tag){case 0:case 11:case 14:case 15:xr(4,i,i.return),yr(i,s);break;case 1:xn(i,i.return);var f=i.stateNode;typeof f.componentWillUnmount=="function"&&Iv(i,i.return,f),yr(i,s);break;case 27:(s&2)!==0&&ax(i.stateNode,i.type,i.memoizedProps);case 5:xn(i,i.return),i.tag!==5&&i.tag!==27||Jl(i),yr(i,s);break;case 6:Jl(i);break;case 26:xn(i,i.return),f=i.stateNode,i.memoizedState!==null||f===null||dt||f.parentNode.removeChild(f),yr(i,s);break;case 22:i.memoizedState===null&&yr(i,s);break;case 30:xn(i,i.return),yr(i,s);break;case 7:xn(i,i.return);default:yr(i,s)}e=e.sibling}}function Ba(e,a,i){for(i=(a.subtreeFlags&8772)!==0?i:i&-2,a=a.child;a!==null;){var s=a.alternate,f=e,p=a,w=p.flags,j=(i&1)!==0;switch(p.tag){case 0:case 11:case 15:Ba(f,p,i),Ql(4,p);break;case 1:if(Ba(f,p,i),s=p,f=s.stateNode,typeof f.componentDidMount=="function")try{f.componentDidMount()}catch(W){ht(s,s.return,W)}if(s=p,f=s.updateQueue,f!==null){var $=s.stateNode;try{var B=f.shared.hiddenCallbacks;if(B!==null)for(f.shared.hiddenCallbacks=null,f=0;f<B.length;f++)z2(B[f],$)}catch(W){ht(s,s.return,W)}}j&&w&64&&Pv(p),ai(p,p.return);break;case 27:(i&2)!==0&&Bv(p);case 5:p.tag!==5&&p.tag!==27||Hv(p),Ba(f,p,i),j&&s===null&&w&4&&up(p),ai(p,p.return);break;case 6:Hv(p);break;case 26:$=p.stateNode,p.memoizedState!==null||$===null||un||oh(cc($.ownerDocument),p.type,$),Ba(f,p,i),j&&s===null&&w&4&&up(p),ai(p,p.return);break;case 12:Ba(f,p,i);break;case 31:Ba(f,p,i),j&&w&4&&eb(f,p);break;case 13:Ba(f,p,i),j&&w&4&&tb(f,p);break;case 22:p.memoizedState===null&&Ba(f,p,i),ai(p,p.return);break;case 30:Ba(f,p,i),ai(p,p.return);break;case 7:ai(p,p.return);default:Ba(f,p,i)}a=a.sibling}}function Cp(e,a){var i=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(i=e.memoizedState.cachePool.pool),e=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(e=a.memoizedState.cachePool.pool),e!==i&&(e!=null&&e.refCount++,i!=null&&Il(i))}function Tp(e,a){e=null,a.alternate!==null&&(e=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==e&&(a.refCount++,e!=null&&Il(e))}function Ea(e,a,i,s){var f=(i&335544064)===i;if(a.subtreeFlags&(f?10262:10256))for(a=a.child;a!==null;)rb(e,a,i,s),a=a.sibling;else f&&Gv(a)}function rb(e,a,i,s){var f=(i&335544064)===i;f&&a.alternate===null&&a.return!==null&&a.return.alternate!==null&&Bu(a);var p=a.flags;switch(a.tag){case 0:case 11:case 15:Ea(e,a,i,s),p&2048&&Ql(9,a);break;case 1:Ea(e,a,i,s);break;case 3:Ea(e,a,i,s),f&&yp&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),p&2048&&(p=null,a.alternate!==null&&(p=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==p&&(a.refCount++,p!=null&&Il(p)));break;case 12:if(p&2048){Ea(e,a,i,s),p=a.stateNode;try{var w=a.memoizedProps,j=w.id,$=w.onPostCommit;typeof $=="function"&&$(j,a.alternate===null?"mount":"update",p.passiveEffectDuration,-0)}catch(B){ht(a,a.return,B)}}else Ea(e,a,i,s);break;case 31:Ea(e,a,i,s);break;case 13:Ea(e,a,i,s);break;case 23:break;case 22:w=a.stateNode,j=a.alternate,a.memoizedState!==null?(f&&j!==null&&j.memoizedState===null&&Bu(j),w._visibility&2?Ea(e,a,i,s):tc(e,a)):(f&&j!==null&&j.memoizedState!==null&&Bu(a),w._visibility&2?Ea(e,a,i,s):(w._visibility|=2,Rs(e,a,i,s,(a.subtreeFlags&10256)!==0||!1))),p&2048&&Cp(j,a);break;case 24:Ea(e,a,i,s),p&2048&&Tp(a.alternate,a);break;case 30:f&&(p=a.alternate,p!==null&&(ri(p.child,!0),ri(a.child,!0))),Ea(e,a,i,s);break;default:Ea(e,a,i,s)}}function Rs(e,a,i,s,f){for(f=f&&((a.subtreeFlags&10256)!==0||!1),a=a.child;a!==null;){var p=e,w=a,j=i,$=s,B=w.flags;switch(w.tag){case 0:case 11:case 15:Rs(p,w,j,$,f),Ql(8,w);break;case 23:break;case 22:var W=w.stateNode;w.memoizedState!==null?W._visibility&2?Rs(p,w,j,$,f):tc(p,w):(W._visibility|=2,Rs(p,w,j,$,f)),f&&B&2048&&Cp(w.alternate,w);break;case 24:Rs(p,w,j,$,f),f&&B&2048&&Tp(w.alternate,w);break;default:Rs(p,w,j,$,f)}a=a.sibling}}function tc(e,a){if(a.subtreeFlags&10256)for(a=a.child;a!==null;){var i=e,s=a,f=s.flags;switch(s.tag){case 22:tc(i,s),f&2048&&Cp(s.alternate,s);break;case 24:tc(i,s),f&2048&&Tp(s.alternate,s);break;default:tc(i,s)}a=a.sibling}}var wo=8192;function So(e,a,i){if(e.subtreeFlags&wo)for(e=e.child;e!==null;)ob(e,a,i),e=e.sibling}function ob(e,a,i){switch(e.tag){case 26:So(e,a,i),e.flags&wo&&(e.memoizedState!==null?Mz(i,Va,e.memoizedState,e.memoizedProps):(e=e.stateNode,(a&335544128)===a&&px(i,e)));break;case 5:So(e,a,i),e.flags&wo&&(e=e.stateNode,(a&335544128)===a&&px(i,e));break;case 3:case 4:var s=Va;Va=cc(e.stateNode.containerInfo),So(e,a,i),Va=s;break;case 22:e.memoizedState===null&&(s=e.alternate,s!==null&&s.memoizedState!==null?(s=wo,wo=16777216,So(e,a,i),wo=s):So(e,a,i));break;case 30:if((e.flags&wo)!==0&&(s=e.memoizedProps.name,s!=null&&s!=="auto")){var f=e.stateNode;f.paired=null,ra===null&&(ra=new Map),ra.set(s,f)}So(e,a,i);break;default:So(e,a,i)}}function sb(e){var a=e.alternate;if(a!==null&&(e=a.child,e!==null)){a.child=null;do a=e.sibling,e.sibling=null,e=a;while(e!==null)}}function nc(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var i=0;i<a.length;i++){var s=a[i];fn=s,cb(s,e)}sb(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)lb(e),e=e.sibling}function lb(e){switch(e.tag){case 0:case 11:case 15:nc(e),e.flags&2048&&xr(9,e,e.return);break;case 3:nc(e);break;case 12:nc(e);break;case 22:var a=e.stateNode;e.memoizedState!==null&&a._visibility&2&&(e.return===null||e.return.tag!==13)?(a._visibility&=-3,Fu(e)):nc(e);break;default:nc(e)}}function Fu(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var i=0;i<a.length;i++){var s=a[i];fn=s,cb(s,e)}sb(e)}for(e=e.child;e!==null;){switch(a=e,a.tag){case 0:case 11:case 15:xr(8,a,a.return),Fu(a);break;case 22:i=a.stateNode,i._visibility&2&&(i._visibility&=-3,Fu(a));break;default:Fu(a)}e=e.sibling}}function cb(e,a){for(;fn!==null;){var i=fn;switch(i.tag){case 0:case 11:case 15:xr(8,i,a);break;case 23:case 22:if(i.memoizedState!==null&&i.memoizedState.cachePool!==null){var s=i.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:Il(i.memoizedState.cache)}if(s=i.child,s!==null)s.return=i,fn=s;else e:for(i=e;fn!==null;){s=fn;var f=s.sibling,p=s.return;if(Qv(s),s===i){fn=null;break e}if(f!==null){f.return=p,fn=f;break e}fn=p}}}var SE={getCacheForType:function(e){var a=gn(Ft),i=a.data.get(e);return i===void 0&&(i=e(),a.data.set(e,i)),i},cacheSignal:function(){return gn(Ft).controller.signal}},CE=typeof WeakMap=="function"?WeakMap:Map,ct=0,xt=null,Qe=null,tt=0,pt=0,oa=null,wr=!1,As=!1,Ep=!1,Ii=0,Dt=0,Sr=0,Co=0,Gu=0,sa=0,js=0,ac=null,Gn=null,zp=!1,qu=0,ub=0,Ku=1/0,Wu=null,Cr=null,Ot=0,Ua=null,To=null,ci=0,Mp=0,Rp=null,fb=null,Ns=null,Os=null,ks=null,ic=0,Zu=null;function la(){return(ct&2)!==0&&tt!==0?tt&-tt:ve.T!==null?Pp():ba()}function db(){if(sa===0)if((tt&536870912)===0||We){var e=ei;ei<<=1,(ei&3932160)===0&&(ei=262144),sa=e}else sa=536870912;return e=vn.current,e!==null&&(e.flags|=32),sa}function Ds(e,a){if(a!=null){var i=e.stateNode,s=i.ref;s===null&&(s=i.ref=Fb(Ai(e.memoizedProps,i))),Os===null&&(Os=[]),Os.push(a.bind(null,s))}}function qn(e,a,i){(e===xt&&(pt===2||pt===9)||e.cancelPendingCommit!==null)&&(_s(e,0),Tr(e,tt,sa,!1)),zi(e,i),((ct&2)===0||e!==xt)&&(e===xt&&((ct&2)===0&&(Co|=i),Dt===4&&Tr(e,tt,sa,!1)),ui(e))}function pb(e,a,i){if((ct&6)!==0)throw Error(o(327));var s=!i&&(a&127)===0&&(a&e.expiredLanes)===0||_a(e,a),f=s?zE(e,a):jp(e,a,!0),p=s;do{if(f===0){As&&!s&&Tr(e,a,0,!1);break}else{if(i=e.current.alternate,p&&!TE(i)){f=jp(e,a,!1),p=!1;continue}if(f===2){if(p=a,e.errorRecoveryDisabledLanes&p)var w=0;else w=e.pendingLanes&-536870913,w=w!==0?w:w&536870912?536870912:0;if(w!==0){a=w;e:{var j=e;f=ac;var $=j.current.memoizedState.isDehydrated;if($&&(_s(j,w).flags|=256),w=jp(j,w,!1),w!==2&&w!==6){if(Ep&&!$){j.errorRecoveryDisabledLanes|=p,Co|=p,f=4;break e}p=Gn,Gn=f,p!==null&&(Gn===null?Gn=p:Gn.push.apply(Gn,p))}f=w}if(p=!1,f!==2)continue}}if(f===1){_s(e,0),Tr(e,a,0,!0);break}e:{switch(s=e,p=f,p){case 0:case 1:throw Error(o(345));case 4:if((a&4194048)!==a&&(a&62914560)!==a)break;case 6:Tr(s,a,sa,!wr);break e;case 2:Gn=null;break;case 3:case 5:break;default:throw Error(o(329))}if((a&62914560)===a&&(f=qu+300-Xe(),10<f)){if(Tr(s,a,sa,!wr),Da(s,0,!0)!==0)break e;ci=a,s.timeoutHandle=Kp(hb.bind(null,s,i,Gn,Wu,zp,a,sa,Co,js,wr,p,"Throttled",-0,0),f);break e}hb(s,i,Gn,Wu,zp,a,sa,Co,js,wr,p,null,-0,0)}}break}while(!0);ui(e)}function hb(e,a,i,s,f,p,w,j,$,B,W,ie,H,q){e.timeoutHandle=-1;var we=a.subtreeFlags,Re=(p&335544064)===p;if(ie=null,(Re||we&8192||(we&16785408)===16785408)&&(ie={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:On},ra=null,ob(a,p,ie),Re&&(we=ie,Re=e.containerInfo,Re=(Re.nodeType===9?Re:Re.ownerDocument).__reactViewTransition,Re!=null&&(we.count++,we.waitingForViewTransition=!0,we=dc.bind(we),Re.finished.then(we,we))),we=(p&62914560)===p?qu-Xe():(p&4194048)===p?ub-Xe():0,we=Rz(ie,we),we!==null)){ci=p,e.cancelPendingCommit=we(Sb.bind(null,e,a,p,i,s,f,w,j,$,B,W,ie,null,H,q)),Tr(e,p,w,!B);return}Sb(e,a,p,i,s,f,w,j,$,B,W,ie)}function TE(e){for(var a=e;;){var i=a.tag;if((i===0||i===11||i===15)&&a.flags&16384&&(i=a.updateQueue,i!==null&&(i=i.stores,i!==null)))for(var s=0;s<i.length;s++){var f=i[s],p=f.getSnapshot;f=f.value;try{if(!aa(p(),f))return!1}catch{return!1}}if(i=a.child,a.subtreeFlags&16384&&i!==null)i.return=a,a=i;else{if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return!0;a=a.return}a.sibling.return=a.return,a=a.sibling}}return!0}function Tr(e,a,i,s){a=tr(e,a),a&=~Gu,a&=~Co,e.suspendedLanes|=a,e.pingedLanes&=~a,s&&(e.warmLanes|=a),s=e.expirationTimes;for(var f=a;0<f;){var p=31-sn(f),w=1<<p;s[p]=-1,f&=~w}i!==0&&La(e,i,a)}function Qu(){return(ct&6)===0?(rc(0),!1):!0}function Ap(){if(Qe!==null){if(pt===0)var e=Qe.return;else e=Qe,ki=uo=null,L0(e),ws=null,Bl=0,e=Qe;for(;e!==null;)Lv(e.alternate,e),e=e.return;Qe=null}}function _s(e,a){var i=e.timeoutHandle;return i!==-1&&(e.timeoutHandle=-1,qE(i)),i=e.cancelPendingCommit,i!==null&&(e.cancelPendingCommit=null,i()),ci=0,Ap(),xt=e,Qe=i=Ni(e.current,null),tt=a,pt=0,oa=null,wr=!1,As=_a(e,a),Ep=!1,js=sa=Gu=Co=Sr=Dt=0,Gn=ac=null,zp=!1,Ii=tr(e,a),ou(),i}function mb(e,a){Ge=null,ve.H=Nu,a===ys||a===vu?(a=S2(),pt=3):a===T0?(a=S2(),pt=4):pt=a===Q0?8:a!==null&&typeof a=="object"&&typeof a.then=="function"?6:1,oa=a,Qe===null&&(Dt=1,Ou(e,wa(a,e.current)))}function gb(){var e=vn.current;return e===null?!0:(tt&4194048)===tt?zn===null:(tt&62914560)===tt||(tt&536870912)!==0?e===zn:!1}function vb(){var e=ve.H;return ve.H=Nu,e===null?Nu:e}function bb(){var e=ve.A;return ve.A=SE,e}function Ju(){Dt=4,wr||(tt&4194048)!==tt&&vn.current!==null||(As=!0),(Sr&134217727)===0&&(Co&134217727)===0||xt===null||Tr(xt,tt,sa,!1)}function jp(e,a,i){var s=ct;ct|=2;var f=vb(),p=bb();(xt!==e||tt!==a)&&(Wu=null,_s(e,a)),a=!1;var w=Dt;e:do try{if(pt!==0&&Qe!==null){var j=Qe,$=oa;switch(pt){case 8:Ap(),w=6;break e;case 3:case 2:case 9:case 6:vn.current===null&&(a=!0);var B=pt;if(pt=0,oa=null,$s(e,j,$,B),i&&As){w=0;break e}break;default:B=pt,pt=0,oa=null,$s(e,j,$,B)}}EE(),w=Dt;break}catch(W){mb(e,W)}while(!0);return a&&e.shellSuspendCounter++,ki=uo=null,ct=s,ve.H=f,ve.A=p,Qe===null&&(xt=null,tt=0,ou()),w}function EE(){for(;Qe!==null;)xb(Qe)}function zE(e,a){var i=ct;ct|=2;var s=vb(),f=bb();xt!==e||tt!==a?(Wu=null,Ku=Xe()+500,_s(e,a)):As=_a(e,a);e:do try{if(pt!==0&&Qe!==null){a=Qe;var p=oa;t:switch(pt){case 1:pt=0,oa=null,$s(e,a,p,1);break;case 2:case 9:if(y2(p)){pt=0,oa=null,yb(a);break}a=function(){pt!==2&&pt!==9||xt!==e||(pt=7),ui(e)},p.then(a,a);break e;case 3:pt=7;break e;case 4:pt=5;break e;case 7:y2(p)?(pt=0,oa=null,yb(a)):(pt=0,oa=null,$s(e,a,p,7));break;case 5:var w=null;switch(Qe.tag){case 26:w=Qe.memoizedState;case 5:case 27:var j=Qe;if(w?fx(w):j.stateNode.complete){pt=0,oa=null;var $=j.sibling;if($!==null)Qe=$;else{var B=j.return;B!==null?(Qe=B,ef(B)):Qe=null}break t}}pt=0,oa=null,$s(e,a,p,5);break;case 6:pt=0,oa=null,$s(e,a,p,6);break;case 8:Ap(),Dt=6;break e;default:throw Error(o(462))}}ME();break}catch(W){mb(e,W)}while(!0);return ki=uo=null,ve.H=s,ve.A=f,ct=i,Qe!==null?0:(xt=null,tt=0,ou(),Dt)}function ME(){for(;Qe!==null&&!Oe();)xb(Qe)}function xb(e){var a=_v(e.alternate,e,Ii);e.memoizedProps=e.pendingProps,a===null?ef(e):Qe=a}function yb(e){var a=e,i=a.alternate;switch(a.tag){case 15:case 0:a=Rv(i,a,a.pendingProps,a.type,void 0,tt);break;case 11:a=Rv(i,a,a.pendingProps,a.type.render,a.ref,tt);break;case 5:L0(a);var s=a;s===cn&&(We?(du(s),s.tag===5&&s.stateNode!=null&&(Ct=s.stateNode)):(du(s),We=!0));default:Lv(i,a),a=Qe=c2(a,Ii),a=_v(i,a,Ii)}e.memoizedProps=e.pendingProps,a===null?ef(e):Qe=a}function $s(e,a,i,s){ki=uo=null,L0(a),ws=null,Bl=0;var f=a.return;try{if(hE(e,f,a,i,tt)){Dt=1,Ou(e,wa(i,e.current)),Qe=null;return}}catch(p){if(f!==null)throw Qe=f,p;Dt=1,Ou(e,wa(i,e.current)),Qe=null;return}a.flags&32768?(We||s===1?e=!0:As||(tt&536870912)!==0?e=!1:(wr=e=!0,(s===2||s===9||s===3||s===6)&&(s=vn.current,s!==null&&s.tag===13&&(s.flags|=16384))),wb(a,e)):ef(a)}function ef(e){var a=e;do{if((a.flags&32768)!==0){wb(a,wr);return}e=a.return;var i=bE(a.alternate,a,Ii);if(i!==null){Qe=i;return}if(a=a.sibling,a!==null){Qe=a;return}Qe=a=e}while(a!==null);Dt===0&&(Dt=5)}function wb(e,a){do{var i=xE(e.alternate,e);if(i!==null){i.flags&=32767,Qe=i;return}if(i=e.return,i!==null&&(i.flags|=32768,i.subtreeFlags=0,i.deletions=null),!a&&(e=e.sibling,e!==null)){Qe=e;return}Qe=e=i}while(e!==null);Dt=6,Qe=null}function Sb(e,a,i,s,f,p,w,j,$,B,W,ie){e.cancelPendingCommit=null;do tf();while(Ot!==0);if((ct&6)!==0)throw Error(o(327));if(a!==null){if(a===e.current)throw Error(o(177));e===xt&&(Qe=xt=null,tt=0),To=a,Ua=e,ci=i,Rp=f,fb=s,RE(e,a,i,w,j,$,ie)}}function RE(e,a,i,s,f,p,w){var j=a.lanes|a.childLanes;if(Mp=j,j|=f0,ts(e,i,j,s,f,p),Os=null,(i&335544064)===i?(ks=nE(e),s=10262):(ks=null,s=10256),(a.subtreeFlags&s)!==0||(a.flags&s)!==0?(e.callbackNode=null,e.callbackPriority=0,DE(pe,function(){return Dp(),null})):(e.callbackNode=null,e.callbackPriority=0),Hu=!1,s=(a.flags&13878)!==0,(a.subtreeFlags&13878)!==0||s){s=ve.T,ve.T=null,f=be.p,be.p=2,p=ct,ct|=4;try{yE(e,a,i)}finally{ct=p,be.p=f,ve.T=s}}Ot=1,Hu?Ns=ez(w,e.containerInfo,ks,Np,Op,jE,kp,Dp,AE):(Np(),Op(),kp())}function AE(e){if(Ot!==0){var a=Ua.onRecoverableError;a(e,{componentStack:null})}}function jE(){Ot===3&&(Ot=0,ib(To,Ua),Ot=4)}function Np(){if(Ot===1){Ot=0;var e=Ua,a=To,i=ci,s=(a.flags&13878)!==0;if((a.subtreeFlags&13878)!==0||s){s=ve.T,ve.T=null;var f=be.p;be.p=2;var p=ct;ct|=4;try{ec=Uu=!1,nb(a,e,i),i=Fp;var w=J1(e.containerInfo),j=i.focusedElem,$=i.selectionRange;if(w!==j&&j&&j.ownerDocument&&Q1(j.ownerDocument.documentElement,j)){if($!==null&&o0(j)){var B=$.start,W=$.end;if(W===void 0&&(W=B),"selectionStart"in j)j.selectionStart=B,j.selectionEnd=Math.min(W,j.value.length);else{var ie=j.ownerDocument||document,H=ie&&ie.defaultView||window;if(H.getSelection){var q=H.getSelection(),we=j.textContent.length,Re=Math.min($.start,we),qe=$.end===void 0?Re:Math.min($.end,we);!q.extend&&Re>qe&&(w=qe,qe=Re,Re=w);var V=Z1(j,Re),P=Z1(j,qe);if(V&&P&&(q.rangeCount!==1||q.anchorNode!==V.node||q.anchorOffset!==V.offset||q.focusNode!==P.node||q.focusOffset!==P.offset)){var G=ie.createRange();G.setStart(V.node,V.offset),q.removeAllRanges(),Re>qe?(q.addRange(G),q.extend(P.node,P.offset)):(G.setEnd(P.node,P.offset),q.addRange(G))}}}}for(ie=[],q=j;q=q.parentNode;)q.nodeType===1&&ie.push({element:q,left:q.scrollLeft,top:q.scrollTop});for(typeof j.focus=="function"&&j.focus(),j=0;j<ie.length;j++){var ae=ie[j];ae.element.scrollLeft=ae.left,ae.element.scrollTop=ae.top}}Ys=!!Xp,Fp=Xp=null}finally{ct=p,be.p=f,ve.T=s}}e.current=a,Ot=2}}function Op(){if(Ot===2){Ot=0;var e=Ua,a=To,i=(a.flags&8772)!==0;if((a.subtreeFlags&8772)!==0||i){i=ve.T,ve.T=null;var s=be.p;be.p=2;var f=ct;ct|=4;try{Wv(e,a.alternate,a)}finally{ct=f,be.p=s,ve.T=i}}Ot=3}}function kp(){if(Ot===4||Ot===3){Ot=0;var e=Ns;Ns=null,st();var a=Ua,i=To,s=ci,f=fb,p=(s&335544064)===s?10262:10256;if((i.subtreeFlags&p)!==0||(i.flags&p)!==0?Ot=5:(Ot=0,To=Ua=null,Cb(a,a.pendingLanes)),p=a.pendingLanes,p===0&&(Cr=null),va(s),i=i.stateNode,on&&typeof on.onCommitFiberRoot=="function")try{on.onCommitFiberRoot(Ja,i,void 0,(i.current.flags&128)===128)}catch{}if(f!==null){i=ve.T,p=be.p,be.p=2,ve.T=null;try{for(var w=a.onRecoverableError,j=0;j<f.length;j++){var $=f[j];w($.value,{componentStack:$.stack})}}finally{ve.T=i,be.p=p}}if(f=Os,w=ks,ks=null,f!==null&&(Os=null,w===null&&(w=[]),e!==null))for($=0;$<f.length;$++)i=(0,f[$])(w),i!==void 0&&e.finished.finally(i);(ci&3)!==0&&tf(),ui(a),p=a.pendingLanes,(s&261930)!==0&&(p&42)!==0?a===Zu?ic++:(ic=0,Zu=a):(ic=0,Zu=null),rc(0)}}function Cb(e,a){(e.pooledCacheLanes&=a)===0&&(a=e.pooledCache,a!=null&&(e.pooledCache=null,Il(a)))}function tf(){return Ns!==null&&(Ns.skipTransition(),Ns=null),Np(),Op(),kp(),Dp()}function Dp(){if(Ot!==5)return!1;var e=Ua,a=Mp;Mp=0;var i=va(ci),s=ve.T,f=be.p;try{be.p=32>i?32:i,ve.T=null,i=Rp,Rp=null;var p=Ua,w=ci;if(Ot=0,To=Ua=null,ci=0,(ct&6)!==0)throw Error(o(331));var j=ct;if(ct|=4,lb(p.current),rb(p,p.current,w,i),ct=j,rc(0,!1),on&&typeof on.onPostCommitFiberRoot=="function")try{on.onPostCommitFiberRoot(Ja,p)}catch{}return!0}finally{be.p=f,ve.T=s,Cb(e,a)}}function Tb(e,a,i){a=wa(i,a),a=Z0(e.stateNode,a,2),e=mr(e,a,2),e!==null&&(zi(e,2),ui(e))}function ht(e,a,i){if(e.tag===3)Tb(e,e,i);else for(;a!==null;){if(a.tag===3){Tb(a,e,i);break}else if(a.tag===1){var s=a.stateNode;if(typeof a.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(Cr===null||!Cr.has(s))){e=wa(i,e),i=yv(2),s=mr(a,i,2),s!==null&&(wv(i,s,a,e),zi(s,2),ui(s));break}}a=a.return}}function _p(e,a,i){var s=e.pingCache;if(s===null){s=e.pingCache=new CE;var f=new Set;s.set(a,f)}else f=s.get(a),f===void 0&&(f=new Set,s.set(a,f));f.has(i)||(Ep=!0,f.add(i),e=NE.bind(null,e,a,i),a.then(e,e))}function NE(e,a,i){var s=e.pingCache;s!==null&&s.delete(a),e.pingedLanes|=e.suspendedLanes&i,e.warmLanes&=~i,xt===e&&(tt&i)===i&&((Dt===4||Dt===3&&(tt&62914560)===tt&&300>Xe()-qu)&&(ct&2)===0?_s(e,0):Gu|=i,js===tt&&(js=0)),ui(e)}function Eb(e,a){a===0&&(a=$a()),e=so(e,a),e!==null&&(zi(e,a),ui(e))}function OE(e){var a=e.memoizedState,i=0;a!==null&&(i=a.retryLane),Eb(e,i)}function kE(e,a){var i=0;switch(e.tag){case 31:case 13:var s=e.stateNode,f=e.memoizedState;f!==null&&(i=f.retryLane);break;case 19:s=e.stateNode;break;case 22:s=e.stateNode._retryCache;break;default:throw Error(o(314))}s!==null&&s.delete(a),Eb(e,i)}function DE(e,a){return Qa(e,a)}var Ls=null,Ps=null,$p=!1,nf=!1,Lp=!1,Er=0;function ui(e){e!==Ps&&e.next===null&&(Ps===null?Ls=Ps=e:Ps=Ps.next=e),nf=!0,$p||($p=!0,$E())}function rc(e,a){if(!Lp&&nf){Lp=!0;do for(var i=!1,s=Ls;s!==null;){if(e!==0){var f=s.pendingLanes;if(f===0)var p=0;else{var w=s.suspendedLanes,j=s.pingedLanes;p=(1<<31-sn(42|e)+1)-1,p&=f&~(w&~j),p=p&201326741?p&201326741|1:p?p|2:0}p!==0&&(i=!0,Ab(s,p))}else p=tt,p=Da(s,s===xt?p:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(p&3)===0||_a(s,p)||(i=!0,Ab(s,p));s=s.next}while(i);Lp=!1}}function _E(){zb()}function zb(){nf=$p=!1;var e=0;Er!==0&&GE()&&(e=Er);for(var a=Xe(),i=null,s=Ls;s!==null;){var f=s.next,p=Mb(s,a);p===0?(s.next=null,i===null?Ls=f:i.next=f,f===null&&(Ps=i)):(i=s,(e!==0||(p&3)!==0)&&(nf=!0)),s=f}Ot!==0&&Ot!==5||rc(e),Er!==0&&(Er=0)}function Mb(e,a){for(var i=e.suspendedLanes,s=e.pingedLanes,f=e.expirationTimes,p=e.pendingLanes&-62914561;0<p;){var w=31-sn(p),j=1<<w,$=f[w];$===-1?((j&i)===0||(j&s)!==0)&&(f[w]=Cl(j,a)):$<=a&&(e.expiredLanes|=j),p&=~j}if(a=xt,i=tt,i=Da(e,e===a?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),s=e.callbackNode,i===0||e===a&&(pt===2||pt===9)||e.cancelPendingCommit!==null)return s!==null&&s!==null&&Te(s),e.callbackNode=null,e.callbackPriority=0;if((i&3)===0||_a(e,i)){if(a=i&-i,a===e.callbackPriority)return a;switch(s!==null&&Te(s),va(i)){case 2:case 8:i=te;break;case 32:i=pe;break;case 268435456:i=fe;break;default:i=pe}return s=Rb.bind(null,e),i=Qa(i,s),e.callbackPriority=a,e.callbackNode=i,a}return s!==null&&s!==null&&Te(s),e.callbackPriority=2,e.callbackNode=null,2}function Rb(e,a){if(Ot!==0&&Ot!==5)return e.callbackNode=null,e.callbackPriority=0,null;var i=e.callbackNode;if(tf()&&e.callbackNode!==i)return null;var s=tt;return s=Da(e,e===xt?s:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),s===0?null:(pb(e,s,a),Mb(e,Xe()),e.callbackNode!=null&&e.callbackNode===i?Rb.bind(null,e):null)}function Ab(e,a){if(tf())return null;pb(e,a,!0)}function $E(){KE(function(){(ct&6)!==0?Qa(Bt,_E):zb()})}function Pp(){if(Er===0){var e=ho;e===0&&(e=Ti,Ti<<=1,(Ti&261888)===0&&(Ti=256)),Er=e}return Er}function jb(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:hn(e)}function LE(e,a,i,s,f){if(a==="submit"&&i&&i.stateNode===f){var p=jb((f[pn]||null).action),w=s.submitter;w&&(a=(a=w[pn]||null)?jb(a.formAction):w.getAttribute("formAction"),a!==null&&(p=a,w=null));var j=new nu("action","action",null,s,f);e.push({event:j,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(Er!==0){var $=new FormData(f,w);F0(i,{pending:!0,data:$,method:f.method,action:p},null,$)}}else typeof p=="function"&&(j.preventDefault(),$=new FormData(f,w),F0(i,{pending:!0,data:$,method:f.method,action:p},p,$))},currentTarget:f}]})}}for(var Ip=0;Ip<u0.length;Ip++){var Hp=u0[Ip],PE=Hp.toLowerCase(),IE=Hp[0].toUpperCase()+Hp.slice(1);Ia(PE,"on"+IE)}Ia(n2,"onAnimationEnd"),Ia(a2,"onAnimationIteration"),Ia(i2,"onAnimationStart"),Ia("dblclick","onDoubleClick"),Ia("focusin","onFocus"),Ia("focusout","onBlur"),Ia(qT,"onTransitionRun"),Ia(KT,"onTransitionStart"),Ia(WT,"onTransitionCancel"),Ia(r2,"onTransitionEnd"),vt("onMouseEnter",["mouseout","mouseover"]),vt("onMouseLeave",["mouseout","mouseover"]),vt("onPointerEnter",["pointerout","pointerover"]),vt("onPointerLeave",["pointerout","pointerover"]),Ke("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Ke("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Ke("onBeforeInput",["compositionend","keypress","textInput","paste"]),Ke("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Ke("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Ke("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var oc="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),HE=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(oc));function Nb(e,a){a=(a&4)!==0;for(var i=0;i<e.length;i++){var s=e[i],f=s.event;s=s.listeners;e:{var p=void 0;if(a)for(var w=s.length-1;0<=w;w--){var j=s[w],$=j.instance,B=j.currentTarget;if(j=j.listener,$!==p&&f.isPropagationStopped())break e;p=j,f.currentTarget=B;try{p(f)}catch(W){ru(W)}f.currentTarget=null,p=$}else for(w=0;w<s.length;w++){if(j=s[w],$=j.instance,B=j.currentTarget,j=j.listener,$!==p&&f.isPropagationStopped())break e;p=j,f.currentTarget=B;try{p(f)}catch(W){ru(W)}f.currentTarget=null,p=$}}}}function Je(e,a){var i=a[Tl];i===void 0&&(i=a[Tl]=new Set);var s=e+"__bubble";i.has(s)||(Ob(a,e,2,!1),i.add(s))}function Vp(e,a,i){var s=0;a&&(s|=4),Ob(i,e,s,a)}var af="_reactListening"+Math.random().toString(36).slice(2);function Bp(e){if(!e[af]){e[af]=!0,Ye.forEach(function(i){i!=="selectionchange"&&(HE.has(i)||Vp(i,!1,e),Vp(i,!0,e))});var a=e.nodeType===9?e:e.ownerDocument;a===null||a[af]||(a[af]=!0,Vp("selectionchange",!1,a))}}function Ob(e,a,i,s){switch(wx(a)){case 2:var f=Oz;break;case 8:f=kz;break;default:f=lh}i=f.bind(null,a,i,e),f=void 0,!io||a!=="touchstart"&&a!=="touchmove"&&a!=="wheel"||(f=!0),s?f!==void 0?e.addEventListener(a,i,{capture:!0,passive:f}):e.addEventListener(a,i,!0):f!==void 0?e.addEventListener(a,i,{passive:f}):e.addEventListener(a,i,!1)}function Up(e,a,i,s,f){var p=s;if((a&1)===0&&(a&2)===0&&s!==null)e:for(;;){if(s===null)return;var w=s.tag;if(w===3||w===4){var j=s.stateNode.containerInfo;if(j===f)break;if(w===4)for(w=s.return;w!==null;){var $=w.tag;if(($===3||$===4)&&w.stateNode.containerInfo===f)return;w=w.return}for(;j!==null;){if(w=Pa(j),w===null)return;if($=w.tag,$===5||$===6||$===26||$===27){s=p=w;continue e}j=j.parentNode}}s=s.return}ao(function(){var B=p,W=no(i),ie=[];e:{var H=o2.get(e);if(H!==void 0){var q=nu,we=e;switch(e){case"keypress":if(eu(i)===0)break e;case"keydown":case"keyup":q=TT;break;case"focusin":we="focus",q=e0;break;case"focusout":we="blur",q=e0;break;case"beforeblur":case"afterblur":q=e0;break;case"click":if(i.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":q=_1;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":q=dT;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":q=AT;break;case n2:case a2:case i2:q=mT;break;case r2:q=NT;break;case"scroll":case"scrollend":q=uT;break;case"wheel":q=kT;break;case"copy":case"cut":case"paste":q=vT;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":q=L1;break;case"submit":q=MT;break;case"toggle":case"beforetoggle":q=_T}var Re=(a&4)!==0,qe=!Re&&(e==="scroll"||e==="scrollend"),V=Re?H!==null?H+"Capture":null:H;Re=[];for(var P=B,G;P!==null;){var ae=P;if(G=ae.stateNode,ae=ae.tag,ae!==5&&ae!==26&&ae!==27||G===null||V===null||(ae=Ri(P,V),ae!=null&&Re.push(sc(P,ae,G))),qe)break;P=P.return}0<Re.length&&(H=new q(H,we,null,i,W),ie.push({event:H,listeners:Re}))}}if((a&7)===0){e:{if(q=e==="mouseover"||e==="pointerover",H=e==="mouseout"||e==="pointerout",q&&i!==to&&(we=i.relatedTarget||i.fromElement)&&(Pa(we)||we[Qn]))break e;(H||q)&&(we=W.window===W?W:(q=W.ownerDocument)?q.defaultView||q.parentWindow:window,H?(q=i.relatedTarget||i.toElement,H=B,q=q?Pa(q):null,q!==null&&(qe=c(q),Re=q.tag,q!==qe||Re!==5&&Re!==27&&Re!==6)&&(q=null)):(H=null,q=B),H!==q&&(Re=_1,ae="onMouseLeave",V="onMouseEnter",P="mouse",(e==="pointerout"||e==="pointerover")&&(Re=L1,ae="onPointerLeave",V="onPointerEnter",P="pointer"),qe=H==null?we:K(H),G=q==null?we:K(q),we=new Re(ae,P+"leave",H,i,W),we.target=qe,we.relatedTarget=G,ae=null,Pa(W)===B&&(Re=new Re(V,P+"enter",q,i,W),Re.target=G,Re.relatedTarget=qe,ae=Re),qe=ae,Re=H&&q?D(H,q,VE):null,H!==null&&kb(ie,we,H,Re,!1),q!==null&&qe!==null&&kb(ie,qe,q,Re,!0)))}e:{if(H=B?K(B):window,q=H.nodeName&&H.nodeName.toLowerCase(),q==="select"||q==="input"&&H.type==="file")var Ee=X1;else if(U1(H))if(F1)Ee=XT;else{Ee=UT;var nt=BT}else q=H.nodeName,!q||q.toLowerCase()!=="input"||H.type!=="checkbox"&&H.type!=="radio"?B&&eo(B.elementType)&&(Ee=X1):Ee=YT;if(Ee&&(Ee=Ee(e,B))){Y1(ie,Ee,i,W);break e}nt&&nt(e,H,B)}switch(nt=B?K(B):window,e){case"focusin":(U1(nt)||nt.contentEditable==="true")&&(ds=nt,s0=B,$l=null);break;case"focusout":$l=s0=ds=null;break;case"mousedown":l0=!0;break;case"contextmenu":case"mouseup":case"dragend":l0=!1,e2(ie,i,W);break;case"selectionchange":if(GT)break;case"keydown":case"keyup":e2(ie,i,W)}var De;if(n0)e:{switch(e){case"compositionstart":var Pe="onCompositionStart";break e;case"compositionend":Pe="onCompositionEnd";break e;case"compositionupdate":Pe="onCompositionUpdate";break e}Pe=void 0}else fs?V1(e,i)&&(Pe="onCompositionEnd"):e==="keydown"&&i.keyCode===229&&(Pe="onCompositionStart");Pe&&(P1&&i.locale!=="ko"&&(fs||Pe!=="onCompositionStart"?Pe==="onCompositionEnd"&&fs&&(De=k1()):(or=W,Zd="value"in or?or.value:or.textContent,fs=!0)),nt=rf(B,Pe),0<nt.length&&(Pe=new $1(Pe,e,null,i,W),ie.push({event:Pe,listeners:nt}),De?Pe.data=De:(De=B1(i),De!==null&&(Pe.data=De)))),(De=LT?PT(e,i):IT(e,i))&&(Pe=rf(B,"onBeforeInput"),0<Pe.length&&(nt=new $1("onBeforeInput","beforeinput",null,i,W),ie.push({event:nt,listeners:Pe}),nt.data=De)),LE(ie,e,B,i,W)}Nb(ie,a)})}function sc(e,a,i){return{instance:e,listener:a,currentTarget:i}}function rf(e,a){for(var i=a+"Capture",s=[];e!==null;){var f=e,p=f.stateNode;if(f=f.tag,f!==5&&f!==26&&f!==27||p===null||(f=Ri(e,i),f!=null&&s.unshift(sc(e,f,p)),f=Ri(e,a),f!=null&&s.push(sc(e,f,p))),e.tag===3)return s;e=e.return}return[]}function VE(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function kb(e,a,i,s,f){for(var p=a._reactName,w=[];i!==null&&i!==s;){var j=i,$=j.alternate,B=j.stateNode;if(j=j.tag,$!==null&&$===s)break;j!==5&&j!==26&&j!==27||B===null||($=B,f?(B=Ri(i,p),B!=null&&w.unshift(sc(i,B,$))):f||(B=Ri(i,p),B!=null&&w.push(sc(i,B,$)))),i=i.return}w.length!==0&&e.push({event:a,listeners:w})}var BE=/\r\n?/g,UE=/\u0000|\uFFFD/g;function Db(e){return(typeof e=="string"?e:""+e).replace(BE,`
`).replace(UE,"")}function _b(e,a){return a=Db(a),Db(e)===a}function mt(e,a,i,s,f,p){switch(i){case"children":if(typeof s=="string")a==="body"||a==="textarea"&&s===""||Nn(e,s);else if(typeof s=="number"||typeof s=="bigint")a!=="body"&&Nn(e,""+s);else return;break;case"className":Jn(e,"class",s);break;case"tabIndex":Jn(e,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":Jn(e,i,s);break;case"style":ta(e,s,p);return;case"data":if(a!=="object"){Jn(e,"data",s);break}case"src":case"href":if(s===""&&(a!=="a"||i!=="href")){e.removeAttribute(i);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){e.removeAttribute(i);break}s=hn(s),e.setAttribute(i,s);break;case"action":case"formAction":if(typeof s=="function"){e.setAttribute(i,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof p=="function"&&(i==="formAction"?(a!=="input"&&mt(e,a,"name",f.name,f,null),mt(e,a,"formEncType",f.formEncType,f,null),mt(e,a,"formMethod",f.formMethod,f,null),mt(e,a,"formTarget",f.formTarget,f,null)):(mt(e,a,"encType",f.encType,f,null),mt(e,a,"method",f.method,f,null),mt(e,a,"target",f.target,f,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){e.removeAttribute(i);break}s=hn(s),e.setAttribute(i,s);break;case"onClick":s!=null&&(e.onclick=On);return;case"onScroll":s!=null&&Je("scroll",e);return;case"onScrollEnd":s!=null&&Je("scrollend",e);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(o(61));if(i=s.__html,i!=null){if(f.children!=null)throw Error(o(60));(p!=null?p.__html:void 0)!==i&&(e.innerHTML=i)}}break;case"multiple":e.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":e.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){e.removeAttribute("xlink:href");break}i=hn(s),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",i);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(i,s):e.removeAttribute(i);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(i,""):e.removeAttribute(i);break;case"capture":case"download":s===!0?e.setAttribute(i,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(i,s):e.removeAttribute(i);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?e.setAttribute(i,s):e.removeAttribute(i);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?e.removeAttribute(i):e.setAttribute(i,s);break;case"popover":Je("beforetoggle",e),Je("toggle",e),Nt(e,"popover",s);break;case"xlinkActuate":Yt(e,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":Yt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":Yt(e,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":Yt(e,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":Yt(e,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":Yt(e,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":Yt(e,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":Yt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":Yt(e,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":Nt(e,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")i=Ml.get(i)||i,Nt(e,i,s);else return}$e=!0}function Yp(e,a,i,s,f,p){switch(i){case"style":ta(e,s,p);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(o(61));if(i=s.__html,i!=null){if(f.children!=null)throw Error(o(60));(p!=null?p.__html:void 0)!==i&&(e.innerHTML=i)}}break;case"children":if(typeof s=="string")Nn(e,s);else if(typeof s=="number"||typeof s=="bigint")Nn(e,""+s);else return;break;case"onScroll":s!=null&&Je("scroll",e);return;case"onScrollEnd":s!=null&&Je("scrollend",e);return;case"onClick":s!=null&&(e.onclick=On);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!He.hasOwnProperty(i))e:{if(i[0]==="o"&&i[1]==="n"&&(f=i.endsWith("Capture"),p=i.slice(2,f?i.length-7:void 0),a=e[pn]||null,a=a!=null?a[i]:null,typeof a=="function"&&e.removeEventListener(p,a,f),typeof s=="function")){typeof a!="function"&&a!==null&&(i in e?e[i]=null:e.hasAttribute(i)&&e.removeAttribute(i)),e.addEventListener(p,s,f);break e}$e=!0,i in e?e[i]=s:s===!0?e.setAttribute(i,""):Nt(e,i,s)}return}$e=!0}function yn(e,a,i){switch(a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Je("error",e),Je("load",e);var s=!1,f=!1,p;for(p in i)if(i.hasOwnProperty(p)){var w=i[p];if(w!=null)switch(p){case"src":s=!0;break;case"srcSet":f=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(o(137,a));default:mt(e,a,p,w,i,null)}}f&&mt(e,a,"srcSet",i.srcSet,i,null),s&&mt(e,a,"src",i.src,i,null);return;case"input":Je("invalid",e);var j=p=w=f=null,$=null,B=null;for(s in i)if(i.hasOwnProperty(s)){var W=i[s];if(W!=null)switch(s){case"name":f=W;break;case"type":w=W;break;case"checked":$=W;break;case"defaultChecked":B=W;break;case"value":p=W;break;case"defaultValue":j=W;break;case"children":case"dangerouslySetInnerHTML":if(W!=null)throw Error(o(137,a));break;default:mt(e,a,s,W,i,null)}}ir(e,p,j,$,B,w,f,!1);return;case"select":Je("invalid",e),s=w=p=null;for(f in i)if(i.hasOwnProperty(f)&&(j=i[f],j!=null))switch(f){case"value":p=j;break;case"defaultValue":w=j;break;case"multiple":s=j;default:mt(e,a,f,j,i,null)}a=p,i=w,e.multiple=!!s,a!=null?Un(e,!!s,a,!1):i!=null&&Un(e,!!s,i,!0);return;case"textarea":Je("invalid",e),p=f=s=null;for(w in i)if(i.hasOwnProperty(w)&&(j=i[w],j!=null))switch(w){case"value":s=j;break;case"defaultValue":f=j;break;case"children":p=j;break;case"dangerouslySetInnerHTML":if(j!=null)throw Error(o(91));break;default:mt(e,a,w,j,i,null)}ea(e,s,f,p);return;case"option":for($ in i)if(i.hasOwnProperty($)&&(s=i[$],s!=null))switch($){case"selected":e.selected=s&&typeof s!="function"&&typeof s!="symbol";break;default:mt(e,a,$,s,i,null)}return;case"dialog":Je("beforetoggle",e),Je("toggle",e),Je("cancel",e),Je("close",e);break;case"iframe":case"object":Je("load",e);break;case"video":case"audio":for(s=0;s<oc.length;s++)Je(oc[s],e);break;case"image":Je("error",e),Je("load",e);break;case"details":Je("toggle",e);break;case"embed":case"source":case"link":Je("error",e),Je("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(B in i)if(i.hasOwnProperty(B)&&(s=i[B],s!=null))switch(B){case"children":case"dangerouslySetInnerHTML":throw Error(o(137,a));default:mt(e,a,B,s,i,null)}return;default:if(eo(a)){for(W in i)i.hasOwnProperty(W)&&(s=i[W],s!==void 0&&Yp(e,a,W,s,i,void 0));return}}for(j in i)i.hasOwnProperty(j)&&(s=i[j],s!=null&&mt(e,a,j,s,i,null))}var YE={};function XE(e,a,i,s){switch(a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var f=null,p=null,w=null,j=null,$=null,B=null,W=null;for(q in i){var ie=i[q];if(i.hasOwnProperty(q)&&ie!=null)switch(q){case"checked":break;case"value":break;case"defaultValue":$=ie;default:s.hasOwnProperty(q)||mt(e,a,q,null,s,ie)}}for(var H in s){var q=s[H];if(ie=i[H],s.hasOwnProperty(H)&&(q!=null||ie!=null))switch(H){case"type":q!==ie&&($e=!0),p=q;break;case"name":q!==ie&&($e=!0),f=q;break;case"checked":q!==ie&&($e=!0),B=q;break;case"defaultChecked":q!==ie&&($e=!0),W=q;break;case"value":q!==ie&&($e=!0),w=q;break;case"defaultValue":q!==ie&&($e=!0),j=q;break;case"children":case"dangerouslySetInnerHTML":if(q!=null)throw Error(o(137,a));break;default:q!==ie&&mt(e,a,H,q,s,ie)}}En(e,w,j,$,B,W,p,f);return;case"select":q=w=j=H=null;for(p in i)if($=i[p],i.hasOwnProperty(p)&&$!=null)switch(p){case"value":break;case"multiple":q=$;default:s.hasOwnProperty(p)||mt(e,a,p,null,s,$)}for(f in s)if(p=s[f],$=i[f],s.hasOwnProperty(f)&&(p!=null||$!=null))switch(f){case"value":p!==$&&($e=!0),H=p;break;case"defaultValue":p!==$&&($e=!0),j=p;break;case"multiple":p!==$&&($e=!0),w=p;default:p!==$&&mt(e,a,f,p,s,$)}a=j,i=w,s=q,H!=null?Un(e,!!i,H,!1):!!s!=!!i&&(a!=null?Un(e,!!i,a,!0):Un(e,!!i,i?[]:"",!1));return;case"textarea":q=H=null;for(j in i)if(f=i[j],i.hasOwnProperty(j)&&f!=null&&!s.hasOwnProperty(j))switch(j){case"value":break;case"children":break;default:mt(e,a,j,null,s,f)}for(w in s)if(f=s[w],p=i[w],s.hasOwnProperty(w)&&(f!=null||p!=null))switch(w){case"value":f!==p&&($e=!0),H=f;break;case"defaultValue":f!==p&&($e=!0),q=f;break;case"children":break;case"dangerouslySetInnerHTML":if(f!=null)throw Error(o(91));break;default:f!==p&&mt(e,a,w,f,s,p)}us(e,H,q);return;case"option":for(var we in i)if(H=i[we],i.hasOwnProperty(we)&&H!=null&&!s.hasOwnProperty(we))switch(we){case"selected":e.selected=!1;break;default:mt(e,a,we,null,s,H)}for($ in s)if(H=s[$],q=i[$],s.hasOwnProperty($)&&H!==q&&(H!=null||q!=null))switch($){case"selected":H!==q&&($e=!0),e.selected=H&&typeof H!="function"&&typeof H!="symbol";break;default:mt(e,a,$,H,s,q)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Re in i)H=i[Re],i.hasOwnProperty(Re)&&H!=null&&!s.hasOwnProperty(Re)&&mt(e,a,Re,null,s,H);for(B in s)if(H=s[B],q=i[B],s.hasOwnProperty(B)&&H!==q&&(H!=null||q!=null))switch(B){case"children":case"dangerouslySetInnerHTML":if(H!=null)throw Error(o(137,a));break;default:mt(e,a,B,H,s,q)}return;default:if(eo(a)){for(var qe in i)H=i[qe],i.hasOwnProperty(qe)&&H!==void 0&&!s.hasOwnProperty(qe)&&Yp(e,a,qe,void 0,s,H);for(W in s)H=s[W],q=i[W],!s.hasOwnProperty(W)||H===q||H===void 0&&q===void 0||Yp(e,a,W,H,s,q);return}}for(var V in i)H=i[V],i.hasOwnProperty(V)&&H!=null&&!s.hasOwnProperty(V)&&mt(e,a,V,null,s,H);for(ie in s)H=s[ie],q=i[ie],!s.hasOwnProperty(ie)||H===q||H==null&&q==null||mt(e,a,ie,H,s,q)}function $b(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function FE(){if(typeof performance.getEntriesByType=="function"){for(var e=0,a=0,i=performance.getEntriesByType("resource"),s=0;s<i.length;s++){var f=i[s],p=f.transferSize,w=f.initiatorType,j=f.duration;if(p&&j&&$b(w)){for(w=0,j=f.responseEnd,s+=1;s<i.length;s++){var $=i[s],B=$.startTime;if(B>j)break;var W=$.transferSize,ie=$.initiatorType;W&&$b(ie)&&($=$.responseEnd,w+=W*($<j?1:(j-B)/($-B)))}if(--s,a+=8*(p+w)/(f.duration/1e3),e++,10<e)break}}if(0<e)return a/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Xp=null,Fp=null;function lc(e){return e.nodeType===9?e:e.ownerDocument}function Lb(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Pb(e,a){if(e===0)switch(a){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&a==="foreignObject"?0:e}function Ib(e,a,i,s){return i=lc(i).createElement(e),i[jt]=s,i[pn]=a,yn(i,e,a),ge(i),i}function Gp(e,a){return e==="textarea"||e==="noscript"||typeof a.children=="string"||typeof a.children=="number"||typeof a.children=="bigint"||typeof a.dangerouslySetInnerHTML=="object"&&a.dangerouslySetInnerHTML!==null&&a.dangerouslySetInnerHTML.__html!=null}var qp=null;function GE(){var e=window.event;return e&&e.type==="popstate"?e===qp?!1:(qp=e,!0):(qp=null,!1)}var Kp=typeof setTimeout=="function"?setTimeout:void 0,qE=typeof clearTimeout=="function"?clearTimeout:void 0,Hb=typeof Promise=="function"?Promise:void 0,Vb=typeof requestAnimationFrame=="function"?requestAnimationFrame:Kp,KE=typeof queueMicrotask=="function"?queueMicrotask:typeof Hb<"u"?function(e){return Hb.resolve(null).then(e).catch(WE)}:Kp;function WE(e){setTimeout(function(){throw e})}function zr(e){return e==="head"}function Bb(e,a){var i=a,s=0;do{var f=i.nextSibling;if(e.removeChild(i),f&&f.nodeType===8)if(i=f.data,i==="/$"||i==="/&"){if(s===0){e.removeChild(f),Xs(a);return}s--}else if(i==="$"||i==="$?"||i==="$~"||i==="$!"||i==="&")s++;else if(i==="html")ah(e.ownerDocument.documentElement);else if(i==="head"){i=e.ownerDocument.head,ah(i);for(var p=i.firstChild;p;){var w=p.nextSibling,j=p.nodeName;p[Qr]||j==="SCRIPT"||j==="STYLE"||j==="LINK"&&p.rel.toLowerCase()==="stylesheet"||i.removeChild(p),p=w}}else i==="body"&&ah(e.ownerDocument.body);i=f}while(i);Xs(a)}function Ub(e,a){var i=e;e=0;do{var s=i.nextSibling;if(i.nodeType===1?a?(i._stashedDisplay=i.style.display,i.style.display="none"):(i.style.display=i._stashedDisplay||"",i.getAttribute("style")===""&&i.removeAttribute("style")):i.nodeType===3&&(a?(i._stashedText=i.nodeValue,i.nodeValue=""):i.nodeValue=i._stashedText||""),s&&s.nodeType===8)if(i=s.data,i==="/$"){if(e===0)break;e--}else i!=="$"&&i!=="$?"&&i!=="$~"&&i!=="$!"||e++;i=s}while(i)}function Yb(e,a,i){if(a=CSS.escape(a)!==a?"r-"+btoa(a).replace(/=/g,""):a,e.style.viewTransitionName=a,i!=null&&(e.style.viewTransitionClass=i),i=getComputedStyle(e),i.display==="inline"){if(a=e.getClientRects(),a.length===1)var s=1;else for(var f=s=0;f<a.length;f++){var p=a[f];0<p.width&&0<p.height&&s++}s===1&&(e=e.style,e.display=a.length===1?"inline-block":"block",e.marginTop="-"+i.paddingTop,e.marginBottom="-"+i.paddingBottom)}}function Xb(e,a){e=e.style,a=a.style;var i=a!=null?a.hasOwnProperty("viewTransitionName")?a.viewTransitionName:a.hasOwnProperty("view-transition-name")?a["view-transition-name"]:null:null;e.viewTransitionName=i==null||typeof i=="boolean"?"":(""+i).trim(),i=a!=null?a.hasOwnProperty("viewTransitionClass")?a.viewTransitionClass:a.hasOwnProperty("view-transition-class")?a["view-transition-class"]:null:null,e.viewTransitionClass=i==null||typeof i=="boolean"?"":(""+i).trim(),e.display==="inline-block"&&(a==null?e.display=e.margin="":(i=a.display,e.display=i==null||typeof i=="boolean"?"":i,i=a.margin,i!=null?e.margin=i:(i=a.hasOwnProperty("marginTop")?a.marginTop:a["margin-top"],e.marginTop=i==null||typeof i=="boolean"?"":i,a=a.hasOwnProperty("marginBottom")?a.marginBottom:a["margin-bottom"],e.marginBottom=a==null||typeof a=="boolean"?"":a)))}function ZE(e,a,i){return i=i.ownerDocument.defaultView,{rect:e,abs:a.position==="absolute"||a.position==="fixed",clip:a.clipPath!=="none"||a.overflow!=="visible"||a.filter!=="none"||a.mask!=="none"||a.mask!=="none"||a.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=i.innerHeight&&e.left<=i.innerWidth}}function Wp(e){var a=e.getBoundingClientRect(),i=getComputedStyle(e);return ZE(a,i,e)}function QE(e){return e.documentElement.clientHeight}function JE(e){this.addEventListener("load",e),this.addEventListener("error",e)}function ez(e,a,i,s,f,p,w,j,$){var B=a.nodeType===9?a:a.ownerDocument;try{var W=B.startViewTransition({update:function(){var H=B.defaultView,q=H.navigation&&H.navigation.transition,we=B.fonts.status;s();var Re=[];if(we==="loaded"&&(QE(B),B.fonts.status==="loading"&&Re.push(B.fonts.ready)),we=Re.length,e!==null)for(var qe=e.suspenseyImages,V=0,P=0;P<qe.length;P++){var G=qe[P];if(!G.complete){var ae=G.getBoundingClientRect();if(0<ae.bottom&&0<ae.right&&ae.top<H.innerHeight&&ae.left<H.innerWidth){if(V+=dx(G),V>lf){Re.length=we;break}G=new Promise(JE.bind(G)),Re.push(G)}}}if(0<Re.length)return H=Promise.race([Promise.all(Re),new Promise(function(Ee){return setTimeout(Ee,500)})]).then(f,f),(q?Promise.allSettled([q.finished,H]):H).then(p,p);if(f(),q)return q.finished.then(p,p);p()},types:i});B.__reactViewTransition=W;var ie=[];return W.ready.then(function(){for(var H=B.documentElement.getAnimations({subtree:!0}),q=0;q<H.length;q++){var we=H[q],Re=we.effect,qe=Re.pseudoElement;if(qe!=null&&qe.startsWith("::view-transition")){ie.push(we),we=Re.getKeyframes();for(var V=qe=void 0,P=!0,G=0;G<we.length;G++){var ae=we[G],Ee=ae.width;if(qe===void 0)qe=Ee;else if(qe!==Ee){P=!1;break}if(Ee=ae.height,V===void 0)V=Ee;else if(V!==Ee){P=!1;break}delete ae.width,delete ae.height,ae.transform==="none"&&delete ae.transform}P&&qe!==void 0&&V!==void 0&&(Re.setKeyframes(we),P=getComputedStyle(Re.target,Re.pseudoElement),P.width!==qe||P.height!==V)&&(P=we[0],P.width=qe,P.height=V,P=we[we.length-1],P.width=qe,P.height=V,Re.setKeyframes(we))}}w()},function(H){B.__reactViewTransition===W&&(B.__reactViewTransition=null);try{if(typeof H=="object"&&H!==null)switch(H.name){case"InvalidStateError":(H.message==="View transition was skipped because document visibility state is hidden."||H.message==="Skipping view transition because document visibility state has become hidden."||H.message==="Skipping view transition because viewport size changed."||H.message==="Transition was aborted because of invalid state")&&(H=null)}H!==null&&$(H)}finally{s(),f(),w()}}),W.finished.finally(function(){for(var H=0;H<ie.length;H++)ie[H].cancel();B.__reactViewTransition===W&&(B.__reactViewTransition=null),j()}),W}catch{return s(),f(),w(),null}}function Eo(e,a){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+a+")"}Eo.prototype.animate=function(e,a){return a=typeof a=="number"?{duration:a}:k({},a),a.pseudoElement=this._selector,this._scope.animate(e,a)},Eo.prototype.getAnimations=function(){for(var e=this._scope,a=this._selector,i=e.getAnimations({subtree:!0}),s=[],f=0;f<i.length;f++){var p=i[f].effect;p!==null&&p.target===e&&p.pseudoElement===a&&s.push(i[f])}return s},Eo.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Fb(e){return{name:e,group:new Eo("group",e),imagePair:new Eo("image-pair",e),old:new Eo("old",e),new:new Eo("new",e)}}function ca(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}ca.prototype.addEventListener=function(e,a,i){var s=null,f=null;if(!(i!=null&&typeof i!="boolean"&&(s=i.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var p=this._eventListeners;if(qb(p,e,a,i)===-1){var w=this,j=a;i!=null&&typeof i!="boolean"&&i.once===!0&&(j=function($){w.removeEventListener(e,a,i),typeof a=="function"?a.call(this,$):a.handleEvent($)}),s!==null&&(f=w.removeEventListener.bind(w,e,a,i),s.addEventListener("abort",f,{once:!0}),f=s.removeEventListener.bind(s,"abort",f)),s=Is(i),p.push({type:e,listener:a,optionsOrUseCapture:i,attachedListener:j,cleanup:f}),g(this._fragmentFiber.child,!1,tz,e,j,s)}this._eventListeners=p}};function tz(e,a,i,s){return E(e).addEventListener(a,i,s),!1}ca.prototype.removeEventListener=function(e,a,i){var s=this._eventListeners;if(s!==null&&(a=qb(s,e,a,i),a!==-1)){var f=s[a];i=f.attachedListener;var p=f.cleanup;f=Is(f.optionsOrUseCapture),g(this._fragmentFiber.child,!1,nz,e,i,f),s.splice(a,1),p!==null&&p()}};function nz(e,a,i,s){return E(e).removeEventListener(a,i,s),!1}function Is(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Gb(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function qb(e,a,i,s){if(e.length===0)return-1;s=Gb(s);for(var f=0;f<e.length;f++){var p=e[f];if(p.type===a&&p.listener===i&&Gb(p.optionsOrUseCapture)===s)return f}return-1}ca.prototype.dispatchEvent=function(e){var a=x(this._fragmentFiber);if(a===null)return!0;a=E(a);var i=this._eventListeners;if(i!==null&&0<i.length||!e.bubbles){var s=a.nodeType===9?a.createComment(""):document.createTextNode("");if(i)for(var f=0;f<i.length;f++){var p=i[f];s.addEventListener(p.type,p.attachedListener,Is(p.optionsOrUseCapture))}if(a.appendChild(s),e=s.dispatchEvent(e),i)for(f=0;f<i.length;f++)p=i[f],s.removeEventListener(p.type,p.attachedListener,Is(p.optionsOrUseCapture));return a.removeChild(s),e}return a.dispatchEvent(e)},ca.prototype.focus=function(e){g(this._fragmentFiber.child,!0,Kb,e,void 0,void 0)};function Kb(e,a){return e.tag===6?!1:(e=E(e),hz(e,a))}ca.prototype.focusLast=function(e){var a=[];g(this._fragmentFiber.child,!0,Zp,a,void 0,void 0);for(var i=a.length-1;0<=i&&!Kb(a[i],e);i--);};function Zp(e,a){return a.push(e),!1}ca.prototype.blur=function(){var e=x(this._fragmentFiber);e!==null&&(e=E(e),e=lc(e).activeElement,e!==null&&g(this._fragmentFiber.child,!1,az,e,void 0,void 0))};function az(e,a){return e.tag===6?!1:(e=E(e),e===a||e.contains(a)?(a.blur(),!0):!1)}ca.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),g(this._fragmentFiber.child,!1,iz,e,void 0,void 0)};function iz(e,a){return e.tag===6||(e=E(e),a.observe(e)),!1}ca.prototype.unobserveUsing=function(e){var a=this._observers;if(a!==null&&a.has(e)){a.delete(e),g(this._fragmentFiber.child,!1,rz,e,void 0,void 0);for(var i=a=0;i<Ya.length;i++){var s=Ya[i];s.fragmentInstance===this&&s.observer===e?e.unobserve(s.instance):Ya[a++]=s}Ya.length=a}};function rz(e,a){return e.tag===6||(e=E(e),a.unobserve(e)),!1}var Ya=[],Qp=!1;function oz(e,a,i){Ya.push({fragmentInstance:e,observer:a,instance:i}),Qp||(Qp=!0,mz(function(){Qp=!1;var s=Ya;Ya=[];for(var f=0;f<s.length;f++){var p=s[f];p.observer.unobserve(p.instance)}}))}ca.prototype.getClientRects=function(){var e=[];return g(this._fragmentFiber.child,!1,sz,e,void 0,void 0),e};function sz(e,a){if(e.tag===6){e=e.stateNode;var i=e.ownerDocument.createRange();i.selectNodeContents(e),a.push.apply(a,i.getClientRects())}else e=E(e),a.push.apply(a,e.getClientRects());return!1}ca.prototype.getRootNode=function(e){var a=x(this._fragmentFiber);return a===null?this:E(a).getRootNode(e)},ca.prototype.compareDocumentPosition=function(e){var a=x(this._fragmentFiber);if(a===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var i=[];g(this._fragmentFiber.child,!1,Zp,i,void 0,void 0);var s=E(a);if(i.length===0){if(i=s,S(this._fragmentFiber)){e:{for(a=this._fragmentFiber.return;a!==null;){if(a.tag===4){a=a.stateNode.containerInfo;break e}if(a.tag===3||a.tag===5||a.tag===27)break;a=a.return}a=null}a!=null&&(i=a)}a=this._fragmentFiber;var f=s=i.compareDocumentPosition(e);return i===e?f=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(i=C(a)[1],i===null?f=Node.DOCUMENT_POSITION_PRECEDING:(e=E(i).compareDocumentPosition(e),f=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),f|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}a=E(i[0]),f=E(i[i.length-1]);var p=S(this._fragmentFiber)?a.parentElement:s;if(p==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=p.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_CONTAINED_BY,p=p.compareDocumentPosition(f)&Node.DOCUMENT_POSITION_CONTAINED_BY;var w=a.compareDocumentPosition(e),j=f.compareDocumentPosition(e),$=w&Node.DOCUMENT_POSITION_CONTAINED_BY||j&Node.DOCUMENT_POSITION_CONTAINED_BY;return j=s&&p&&w&Node.DOCUMENT_POSITION_FOLLOWING&&j&Node.DOCUMENT_POSITION_PRECEDING,a=s&&a===e||p&&f===e||$||j?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&a===e||!p&&f===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:w,a&Node.DOCUMENT_POSITION_DISCONNECTED||a&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||lz(a,this._fragmentFiber,i[0],i[i.length-1],e)?a:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function lz(e,a,i,s,f){var p=Pa(f);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(i=!!p)e:{for(;p!==null;){if(p.tag===7&&(p===a||p.alternate===a)){i=!0;break e}p=p.return}i=!1}return i}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(p===null)return p=f.ownerDocument,f===p||f===p.documentElement||f===p.body;e:{for(p=a,a=x(a);p!==null;){if(!(p.tag!==5&&p.tag!==3&&p.tag!==27||p!==a&&p.alternate!==a)){p=!0;break e}p=p.return}p=!1}return p}return e&Node.DOCUMENT_POSITION_PRECEDING?((a=!!p)&&!(a=p===i)&&(a=D(i,p,N),a===null?a=!1:(g(a,!0,R,p,i),p=T,T=null,a=p!==null)),a):e&Node.DOCUMENT_POSITION_FOLLOWING?((a=!!p)&&!(a=p===s)&&(a=D(s,p,N),a===null?a=!1:(g(a,!0,M,p,s),p=T,A=T=null,a=p!==null)),a):!1}function Wb(e,a){var i=e.ownerDocument.createRange();i.selectNodeContents(e),e=i.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,a?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}ca.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(o(566));var a=[];g(this._fragmentFiber.child,!1,Zp,a,void 0,void 0);var i=e!==!1;if(a.length===0){var s=C(this._fragmentFiber);if(s=i?s[1]||s[0]||x(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){e=E(s),Wb(e,i);return}if(s=E(s),s.nodeType!==9){if(s.nodeType===11){i="host"in s?s.host:null,i!==null&&i.scrollIntoView(e);return}s.scrollIntoView(e)}}for(s=i?a.length-1:0;s!==(i?-1:a.length);){var f=a[s];f.tag===6?(f=E(f),Wb(f,i)):E(f).scrollIntoView(e),s+=i?-1:1}};function cz(e,a){return e=E(e),Zb(e,a),!1}function Zb(e,a){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(a)}function Qb(e,a){var i=a._eventListeners;if(i!==null)for(var s=0;s<i.length;s++){var f=i[s];e.addEventListener(f.type,f.attachedListener,Is(f.optionsOrUseCapture))}e.nodeType!==3&&(i=a._observers,i!==null&&i.forEach(function(p){for(var w=0,j=0;j<Ya.length;j++){var $=Ya[j];($.fragmentInstance!==a||$.observer!==p||$.instance!==e)&&(Ya[w++]=$)}Ya.length=w,p.observe(e)}),Zb(e,a))}function uz(e,a){var i=a._eventListeners;if(i!==null)for(var s=0;s<i.length;s++){var f=i[s];e.removeEventListener(f.type,f.attachedListener,Is(f.optionsOrUseCapture))}e.nodeType!==3&&(i=a._observers,i!==null&&i.forEach(function(p){typeof p.rootMargin=="string"?oz(a,p,e):p.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(a))}function Jp(e){var a=e.firstChild;for(a&&a.nodeType===10&&(a=a.nextSibling);a;){var i=a;switch(a=a.nextSibling,i.nodeName){case"HTML":case"HEAD":case"BODY":Jp(i),os(i);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(i.rel.toLowerCase()==="stylesheet")continue}e.removeChild(i)}}function fz(e,a,i,s){for(;e.nodeType===1;){var f=i;if(e.nodeName.toLowerCase()!==a.toLowerCase()){if(!s&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(s){if(!e[Qr])switch(a){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(p=e.getAttribute("rel"),p==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(p!==f.rel||e.getAttribute("href")!==(f.href==null||f.href===""?null:f.href)||e.getAttribute("crossorigin")!==(f.crossOrigin==null?null:f.crossOrigin)||e.getAttribute("title")!==(f.title==null?null:f.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(p=e.getAttribute("src"),(p!==(f.src==null?null:f.src)||e.getAttribute("type")!==(f.type==null?null:f.type)||e.getAttribute("crossorigin")!==(f.crossOrigin==null?null:f.crossOrigin))&&p&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(a==="input"&&e.type==="hidden"){var p=f.name==null?null:""+f.name;if(f.type==="hidden"&&e.getAttribute("name")===p)return e}else return e;if(e=za(e.nextSibling),e===null)break}return null}function dz(e,a,i){if(a==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!i||(e=za(e.nextSibling),e===null))return null;return e}function Jb(e,a){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=za(e.nextSibling),e===null))return null;return e}function eh(e){return e.data==="$?"||e.data==="$~"}function th(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function pz(e,a){var i=e.ownerDocument;if(e.data==="$~")e._reactRetry=a;else if(e.data!=="$?"||i.readyState!=="loading")a();else{var s=function(){a(),i.removeEventListener("DOMContentLoaded",s)};i.addEventListener("DOMContentLoaded",s),e._reactRetry=s}}function za(e){for(;e!=null;e=e.nextSibling){var a=e.nodeType;if(a===1||a===3)break;if(a===8){if(a=e.data,a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"||a==="F!"||a==="F")break;if(a==="/$"||a==="/&")return null}}return e}var nh=null;function ex(e){e=e.nextSibling;for(var a=0;e;){if(e.nodeType===8){var i=e.data;if(i==="/$"||i==="/&"){if(a===0)return za(e.nextSibling);a--}else i!=="$"&&i!=="$!"&&i!=="$?"&&i!=="$~"&&i!=="&"||a++}e=e.nextSibling}return null}function tx(e){e=e.previousSibling;for(var a=0;e;){if(e.nodeType===8){var i=e.data;if(i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"){if(a===0)return e;a--}else i!=="/$"&&i!=="/&"||a++}e=e.previousSibling}return null}function hz(e,a){function i(){s=!0}if(e.ownerDocument.activeElement===e)return!0;var s=!1;try{e.ownerDocument.addEventListener("focus",i,!0),(e.focus||HTMLElement.prototype.focus).call(e,a)}finally{e.ownerDocument.removeEventListener("focus",i,!0)}return s}function mz(e){Vb(function(){Vb(function(a){return e(a)})})}function nx(e,a,i){switch(a=lc(i),e){case"html":if(e=a.documentElement,!e)throw Error(o(452));return e;case"head":if(e=a.head,!e)throw Error(o(453));return e;case"body":if(e=a.body,!e)throw Error(o(454));return e;default:throw Error(o(451))}}function ax(e,a,i){for(var s in i){var f=i[s];i.hasOwnProperty(s)&&f!=null&&mt(e,a,s,null,YE,f)}i.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===On&&(e.onclick=null),os(e)}function ah(e){for(var a=e.attributes;a.length;)e.removeAttributeNode(a[0]);os(e)}var Ma=new Map,ix=new Set;function cc(e){if(typeof e.getRootNode=="function"){var a=e.getRootNode();if(a.nodeType===9||a.nodeType===11)return a}return e.nodeType===9?e:e.ownerDocument}var Hi=be.d;be.d={f:gz,r:vz,D:bz,C:xz,L:yz,m:wz,X:Cz,S:Sz,M:Tz};function gz(){var e=Hi.f(),a=Qu();return e||a}function vz(e){var a=Jr(e);a!==null&&a.tag===5&&a.type==="form"?ov(a):Hi.r(e)}var Hs=typeof document>"u"?null:document;function rx(e,a,i){var s=Hs;if(s&&typeof a=="string"&&a){var f=zt(a);f='link[rel="'+e+'"][href="'+f+'"]',typeof i=="string"&&(f+='[crossorigin="'+i+'"]'),ix.has(f)||(ix.add(f),e={rel:e,crossOrigin:i,href:a},s.querySelector(f)===null&&(a=s.createElement("link"),yn(a,"link",e),ge(a),s.head.appendChild(a)))}}function bz(e){Hi.D(e),rx("dns-prefetch",e,null)}function xz(e,a){Hi.C(e,a),rx("preconnect",e,a)}function yz(e,a,i){Hi.L(e,a,i);var s=Hs;if(s&&e&&a){var f='link[rel="preload"][as="'+zt(a)+'"]';a==="image"&&i&&i.imageSrcSet?(f+='[imagesrcset="'+zt(i.imageSrcSet)+'"]',typeof i.imageSizes=="string"&&(f+='[imagesizes="'+zt(i.imageSizes)+'"]')):f+='[href="'+zt(e)+'"]';var p=f;switch(a){case"style":p=Vs(e);break;case"script":p=Bs(e)}if(!(Ma.has(p)||(e=k({rel:"preload",href:a==="image"&&i&&i.imageSrcSet?void 0:e,as:a},i),Ma.set(p,e),s.querySelector(f)!==null||a==="style"&&s.querySelector(uc(p))||a==="script"&&s.querySelector(fc(p))))){var w=s.createElement("link");yn(w,"link",e),a==="style"&&(w[rs]=!0,w.onload=w.onerror=function(){ke(w)}),ge(w),s.head.appendChild(w)}}}function wz(e,a){Hi.m(e,a);var i=Hs;if(i&&e){var s=a&&typeof a.as=="string"?a.as:"script",f='link[rel="modulepreload"][as="'+zt(s)+'"][href="'+zt(e)+'"]',p=f;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":p=Bs(e)}if(!Ma.has(p)&&(e=k({rel:"modulepreload",href:e},a),Ma.set(p,e),i.querySelector(f)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(i.querySelector(fc(p)))return}s=i.createElement("link"),yn(s,"link",e),ge(s),i.head.appendChild(s)}}}function Sz(e,a,i){Hi.S(e,a,i);var s=Hs;if(s&&e){var f=he(s).hoistableStyles,p=Vs(e);a=a||"default";var w=f.get(p);if(!w){var j={loading:0,preload:null};if(w=s.querySelector(uc(p)))j.loading=5;else{e=k({rel:"stylesheet",href:e,"data-precedence":a},i),(i=Ma.get(p))&&ih(e,i);var $=w=s.createElement("link");ge($),yn($,"link",e),$._p=new Promise(function(B,W){$.onload=B,$.onerror=W}),$.addEventListener("load",function(){j.loading|=1}),$.addEventListener("error",function(){j.loading|=2}),j.loading|=4,of(w,a,s)}w={type:"stylesheet",instance:w,count:1,state:j},f.set(p,w)}}}function Cz(e,a){Hi.X(e,a);var i=Hs;if(i&&e){var s=he(i).hoistableScripts,f=Bs(e),p=s.get(f);p||(p=i.querySelector(fc(f)),p||(e=k({src:e,async:!0},a),(a=Ma.get(f))&&rh(e,a),p=i.createElement("script"),ge(p),yn(p,"link",e),i.head.appendChild(p)),p={type:"script",instance:p,count:1,state:null},s.set(f,p))}}function Tz(e,a){Hi.M(e,a);var i=Hs;if(i&&e){var s=he(i).hoistableScripts,f=Bs(e),p=s.get(f);p||(p=i.querySelector(fc(f)),p||(e=k({src:e,async:!0,type:"module"},a),(a=Ma.get(f))&&rh(e,a),p=i.createElement("script"),ge(p),yn(p,"link",e),i.head.appendChild(p)),p={type:"script",instance:p,count:1,state:null},s.set(f,p))}}function ox(e,a,i,s){var f=(f=Rt.current)?cc(f):null;if(!f)throw Error(o(446));switch(e){case"meta":case"title":return null;case"style":return typeof i.precedence=="string"&&typeof i.href=="string"?(i=Vs(i.href),a=he(f).hoistableStyles,s=a.get(i),s||(s={type:"style",instance:null,count:0,state:null},a.set(i,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(i.rel==="stylesheet"&&typeof i.href=="string"&&typeof i.precedence=="string"){e=Vs(i.href);var p=he(f).hoistableStyles,w=p.get(e);if(w||(f=f.ownerDocument||f,w={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},p.set(e,w),(p=f.querySelector(uc(e)))?p._p||(w.instance=p,w.state.loading=5):(p=Ma.get(e),p||(p={rel:"preload",as:"style",href:i.href,crossOrigin:i.crossOrigin,integrity:i.integrity,media:i.media,hrefLang:i.hrefLang,referrerPolicy:i.referrerPolicy},Ma.set(e,p)),Ez(f,e,p,w.state))),a&&s===null)throw Error(o(528,""));return w}if(a&&s!==null)throw Error(o(529,""));return null;case"script":return a=i.async,i=i.src,typeof i=="string"&&a&&typeof a!="function"&&typeof a!="symbol"?(i=Bs(i),a=he(f).hoistableScripts,s=a.get(i),s||(s={type:"script",instance:null,count:0,state:null},a.set(i,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(o(444,e))}}function Vs(e){return'href="'+zt(e)+'"'}function uc(e){return'link[rel="stylesheet"]['+e+"]"}function sx(e){return k({},e,{"data-precedence":e.precedence,precedence:null})}function Ez(e,a,i,s){if(a=e.querySelector('link[rel="preload"][as="style"]['+a+"]")){if(a[rs]!==!0){s.loading=1;return}}else a=e.createElement("link"),a[rs]=!0,a.onload=a.onerror=ke.bind(null,a),yn(a,"link",i),ge(a),e.head.appendChild(a);s.preload=a,a.addEventListener("load",function(){return s.loading|=1}),a.addEventListener("error",function(){return s.loading|=2})}function Bs(e){return'[src="'+zt(e)+'"]'}function fc(e){return"script[async]"+e}function lx(e,a,i){if(a.count++,a.instance===null)switch(a.type){case"style":var s=e.querySelector('style[data-href~="'+zt(i.href)+'"]');if(s)return a.instance=s,ge(s),s;var f=k({},i,{"data-href":i.href,"data-precedence":i.precedence,href:null,precedence:null});return s=(e.ownerDocument||e).createElement("style"),ge(s),yn(s,"style",f),of(s,i.precedence,e),a.instance=s;case"stylesheet":f=Vs(i.href);var p=e.querySelector(uc(f));if(p)return a.state.loading|=4,a.instance=p,ge(p),p;s=sx(i),(f=Ma.get(f))&&ih(s,f),p=(e.ownerDocument||e).createElement("link"),ge(p);var w=p;return w._p=new Promise(function(j,$){w.onload=j,w.onerror=$}),yn(p,"link",s),a.state.loading|=4,of(p,i.precedence,e),a.instance=p;case"script":return p=Bs(i.src),(f=e.querySelector(fc(p)))?(a.instance=f,ge(f),f):(s=i,(f=Ma.get(p))&&(s=k({},i),rh(s,f)),e=e.ownerDocument||e,f=e.createElement("script"),ge(f),yn(f,"link",s),e.head.appendChild(f),a.instance=f);case"void":return null;default:throw Error(o(443,a.type))}else a.type==="stylesheet"&&(a.state.loading&4)===0&&(s=a.instance,a.state.loading|=4,of(s,i.precedence,e));return a.instance}function of(e,a,i){for(var s=i.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),f=s.length?s[s.length-1]:null,p=f,w=0;w<s.length;w++){var j=s[w];if(j.dataset.precedence===a)p=j;else if(p!==f)break}p?p.parentNode.insertBefore(e,p.nextSibling):(a=i.nodeType===9?i.head:i,a.insertBefore(e,a.firstChild))}function ih(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.title==null&&(e.title=a.title)}function rh(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.integrity==null&&(e.integrity=a.integrity)}var sf=null;function cx(e,a,i){if(sf===null){var s=new Map,f=sf=new Map;f.set(i,s)}else f=sf,s=f.get(i),s||(s=new Map,f.set(i,s));if(s.has(e))return s;for(s.set(e,null),i=i.getElementsByTagName(e),f=0;f<i.length;f++){var p=i[f];if(!(p[Qr]||p[jt]||e==="link"&&p.getAttribute("rel")==="stylesheet")&&p.namespaceURI!=="http://www.w3.org/2000/svg"){var w=p.getAttribute(a)||"";w=e+w;var j=s.get(w);j?j.push(p):s.set(w,[p])}}return s}function oh(e,a,i){e=e.ownerDocument||e,e.head.insertBefore(i,a==="title"?e.querySelector("head > title"):null)}function zz(e,a,i){if(i===1||a.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof a.precedence!="string"||typeof a.href!="string"||a.href==="")break;return!0;case"link":if(typeof a.rel!="string"||typeof a.href!="string"||a.href===""||a.onLoad||a.onError)break;switch(a.rel){case"stylesheet":return e=a.disabled,typeof a.precedence=="string"&&e==null;default:return!0}case"script":if(a.async&&typeof a.async!="function"&&typeof a.async!="symbol"&&!a.onLoad&&!a.onError&&a.src&&typeof a.src=="string")return!0}return!1}function ux(e,a){return e==="img"&&a.src!=null&&a.src!==""&&a.onLoad==null&&a.loading!=="lazy"}function fx(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function dx(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function px(e,a){typeof a.decode=="function"&&(e.imgCount++,a.complete||(e.imgBytes+=dx(a),e.suspenseyImages.push(a)),e=Az.bind(e),a.decode().then(e,e))}function Mz(e,a,i,s){if(i.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var f=Vs(s.href),p=a.querySelector(uc(f));if(p){a=p._p,a!==null&&typeof a=="object"&&typeof a.then=="function"&&(e.count++,e=dc.bind(e),a.then(e,e)),i.state.loading|=4,i.instance=p,ge(p);return}p=a.ownerDocument||a,s=sx(s),(f=Ma.get(f))&&ih(s,f),p=p.createElement("link"),ge(p);var w=p;w._p=new Promise(function(j,$){w.onload=j,w.onerror=$}),yn(p,"link",s),i.instance=p}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(i,a),(a=i.state.preload)&&(i.state.loading&3)===0&&(e.count++,i=dc.bind(e),a.addEventListener("load",i),a.addEventListener("error",i))}}var lf=0;function Rz(e,a){return e.stylesheets&&e.count===0&&uf(e,e.stylesheets),0<e.count||0<e.imgCount?function(i){var s=setTimeout(function(){if(e.stylesheets&&uf(e,e.stylesheets),e.unsuspend){var p=e.unsuspend;e.unsuspend=null,p()}},6e4+a);0<e.imgBytes&&lf===0&&(lf=62500*FE());var f=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&uf(e,e.stylesheets),e.unsuspend)){var p=e.unsuspend;e.unsuspend=null,p()}},(e.imgBytes>lf?50:800)+a);return e.unsuspend=i,function(){e.unsuspend=null,clearTimeout(s),clearTimeout(f)}}:null}function hx(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)uf(e,e.stylesheets);else if(e.unsuspend){var a=e.unsuspend;e.unsuspend=null,a()}}}function dc(){this.count--,hx(this)}function Az(){this.imgCount--,hx(this)}var cf=null;function uf(e,a){e.stylesheets=null,e.unsuspend!==null&&(e.count++,cf=new Map,a.forEach(jz,e),cf=null,dc.call(e))}function jz(e,a){if(!(a.state.loading&4)){var i=cf.get(e);if(i)var s=i.get(null);else{i=new Map,cf.set(e,i);for(var f=e.querySelectorAll("link[data-precedence],style[data-precedence]"),p=0;p<f.length;p++){var w=f[p];(w.nodeName==="LINK"||w.getAttribute("media")!=="not all")&&(i.set(w.dataset.precedence,w),s=w)}s&&i.set(null,s)}f=a.instance,w=f.getAttribute("data-precedence"),p=i.get(w)||s,p===s&&i.set(null,f),i.set(w,f),this.count++,s=dc.bind(this),f.addEventListener("load",s),f.addEventListener("error",s),p?p.parentNode.insertBefore(f,p.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(f,e.firstChild)),a.state.loading|=4}}var Us={$$typeof:ue,Provider:null,Consumer:null,_currentValue:ye,_currentValue2:ye,_threadCount:0};function Nz(e,a,i,s,f,p,w,j,$){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=es(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=es(0),this.hiddenUpdates=es(null),this.identifierPrefix=s,this.onUncaughtError=f,this.onCaughtError=p,this.onRecoverableError=w,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=$,this.transitionTypes=null,this.incompleteTransitions=new Map}function mx(e,a,i,s,f,p,w,j,$,B,W,ie){return e=new Nz(e,a,i,w,$,B,W,ie,j),a=1,p===!0&&(a|=24),p=Yn(3,null,null,a),e.current=p,p.stateNode=e,a=w0(),a.refCount++,e.pooledCache=a,a.refCount++,p.memoizedState={element:s,isDehydrated:i,cache:a},E0(p),e}function gx(e){return e?(e=ms,e):ms}function vx(e,a,i,s,f,p){f=gx(f),s.context===null?s.context=f:s.pendingContext=f,s=hr(a),s.payload={element:i},p=p===void 0?null:p,p!==null&&(s.callback=p),i=mr(e,s,a),i!==null&&(qn(i,e,a),Ul(i,e,a))}function bx(e,a){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var i=e.retryLane;e.retryLane=i!==0&&i<a?i:a}}function sh(e,a){bx(e,a),(e=e.alternate)&&bx(e,a)}function xx(e){if(e.tag===13||e.tag===31){var a=so(e,67108864);a!==null&&qn(a,e,67108864),sh(e,67108864)}}function yx(e){if(e.tag===13||e.tag===31){var a=la();a=nr(a);var i=so(e,a);i!==null&&qn(i,e,a),sh(e,a)}}var Ys=!0;function Oz(e,a,i,s){var f=ve.T;ve.T=null;var p=be.p;try{be.p=2,lh(e,a,i,s)}finally{be.p=p,ve.T=f}}function kz(e,a,i,s){var f=ve.T;ve.T=null;var p=be.p;try{be.p=8,lh(e,a,i,s)}finally{be.p=p,ve.T=f}}function lh(e,a,i,s){if(Ys){var f=ch(s);if(f===null)Up(e,a,s,ff,i),Sx(e,s);else if(_z(f,e,a,i,s))s.stopPropagation();else if(Sx(e,s),a&4&&-1<Dz.indexOf(e)){for(;f!==null;){var p=Jr(f);if(p!==null)switch(p.tag){case 3:if(p=p.stateNode,p.current.memoizedState.isDehydrated){var w=Ei(p.pendingLanes);if(w!==0){var j=p;for(j.pendingLanes|=2,j.entangledLanes|=2;w;){var $=1<<31-sn(w);j.entanglements[1]|=$,w&=~$}ui(p),(ct&6)===0&&(Ku=Xe()+500,rc(0))}}break;case 31:case 13:j=so(p,2),j!==null&&qn(j,p,2),Qu(),sh(p,2)}if(p=ch(s),p===null&&Up(e,a,s,ff,i),p===f)break;f=p}f!==null&&s.stopPropagation()}else Up(e,a,s,null,i)}}function ch(e){return e=no(e),uh(e)}var ff=null;function uh(e){if(ff=null,e=Pa(e),e!==null){var a=c(e);if(a===null)e=null;else{var i=a.tag;if(i===13){if(e=u(a),e!==null)return e;e=null}else if(i===31){if(e=d(a),e!==null)return e;e=null}else if(i===3){if(a.stateNode.current.memoizedState.isDehydrated)return a.tag===3?a.stateNode.containerInfo:null;e=null}else a!==e&&(e=null)}}return ff=e,null}function wx(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(gt()){case Bt:return 2;case te:return 8;case pe:case _e:return 32;case fe:return 268435456;default:return 32}default:return 32}}var fh=!1,Mr=null,Rr=null,Ar=null,pc=new Map,hc=new Map,jr=[],Dz="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Sx(e,a){switch(e){case"focusin":case"focusout":Mr=null;break;case"dragenter":case"dragleave":Rr=null;break;case"mouseover":case"mouseout":Ar=null;break;case"pointerover":case"pointerout":pc.delete(a.pointerId);break;case"gotpointercapture":case"lostpointercapture":hc.delete(a.pointerId)}}function mc(e,a,i,s,f,p){return e===null||e.nativeEvent!==p?(e={blockedOn:a,domEventName:i,eventSystemFlags:s,nativeEvent:p,targetContainers:[f]},a!==null&&(a=Jr(a),a!==null&&xx(a)),e):(e.eventSystemFlags|=s,a=e.targetContainers,f!==null&&a.indexOf(f)===-1&&a.push(f),e)}function _z(e,a,i,s,f){switch(a){case"focusin":return Mr=mc(Mr,e,a,i,s,f),!0;case"dragenter":return Rr=mc(Rr,e,a,i,s,f),!0;case"mouseover":return Ar=mc(Ar,e,a,i,s,f),!0;case"pointerover":var p=f.pointerId;return pc.set(p,mc(pc.get(p)||null,e,a,i,s,f)),!0;case"gotpointercapture":return p=f.pointerId,hc.set(p,mc(hc.get(p)||null,e,a,i,s,f)),!0}return!1}function Cx(e){var a=Pa(e.target);if(a!==null){var i=c(a);if(i!==null){if(a=i.tag,a===13){if(a=u(i),a!==null){e.blockedOn=a,Zr(e.priority,function(){yx(i)});return}}else if(a===31){if(a=d(i),a!==null){e.blockedOn=a,Zr(e.priority,function(){yx(i)});return}}else if(a===3&&i.stateNode.current.memoizedState.isDehydrated){e.blockedOn=i.tag===3?i.stateNode.containerInfo:null;return}}}e.blockedOn=null}function df(e){if(e.blockedOn!==null)return!1;for(var a=e.targetContainers;0<a.length;){var i=ch(e.nativeEvent);if(i===null){i=e.nativeEvent;var s=new i.constructor(i.type,i);to=s,i.target.dispatchEvent(s),to=null}else return a=Jr(i),a!==null&&xx(a),e.blockedOn=i,!1;a.shift()}return!0}function Tx(e,a,i){df(e)&&i.delete(a)}function $z(){fh=!1,Mr!==null&&df(Mr)&&(Mr=null),Rr!==null&&df(Rr)&&(Rr=null),Ar!==null&&df(Ar)&&(Ar=null),pc.forEach(Tx),hc.forEach(Tx)}function pf(e,a){e.blockedOn===a&&(e.blockedOn=null,fh||(fh=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,$z)))}var hf=null;function Ex(e){hf!==e&&(hf=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){hf===e&&(hf=null);for(var a=0;a<e.length;a+=3){var i=e[a],s=e[a+1],f=e[a+2];if(typeof s!="function"){if(uh(s||i)===null)continue;break}var p=Jr(i);p!==null&&(e.splice(a,3),a-=3,F0(p,{pending:!0,data:f,method:i.method,action:s},s,f))}}))}function Xs(e){function a($){return pf($,e)}Mr!==null&&pf(Mr,e),Rr!==null&&pf(Rr,e),Ar!==null&&pf(Ar,e),pc.forEach(a),hc.forEach(a);for(var i=0;i<jr.length;i++){var s=jr[i];s.blockedOn===e&&(s.blockedOn=null)}for(;0<jr.length&&(i=jr[0],i.blockedOn===null);)Cx(i),i.blockedOn===null&&jr.shift();if(i=(e.ownerDocument||e).$$reactFormReplay,i!=null)for(s=0;s<i.length;s+=3){var f=i[s],p=i[s+1],w=f[pn]||null;if(typeof p=="function")w||Ex(i);else if(w){var j=null;if(p&&p.hasAttribute("formAction")){if(f=p,w=p[pn]||null)j=w.formAction;else if(uh(f)!==null)continue}else j=w.action;typeof j=="function"?i[s+1]=j:(i.splice(s,3),s-=3),Ex(i)}}}function zx(){function e(p){p.canIntercept&&p.info==="react-transition"&&p.intercept({handler:function(){return new Promise(function(w){return f=w})},focusReset:"manual",scroll:"manual"})}function a(){f!==null&&(f(),f=null),s||setTimeout(i,20)}function i(){if(!s&&!navigation.transition){var p=navigation.currentEntry;p&&p.url!=null&&navigation.navigate(p.url,{state:p.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,f=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",a),navigation.addEventListener("navigateerror",a),setTimeout(i,100),function(){s=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",a),navigation.removeEventListener("navigateerror",a),f!==null&&(f(),f=null)}}}function dh(e){this._internalRoot=e}mf.prototype.render=dh.prototype.render=function(e){var a=this._internalRoot;if(a===null)throw Error(o(409));var i=a.current,s=la();vx(i,s,e,a,null,null)},mf.prototype.unmount=dh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var a=e.containerInfo;vx(e.current,2,null,e,null,null),Qu(),a[Qn]=null}};function mf(e){this._internalRoot=e}mf.prototype.unstable_scheduleHydration=function(e){if(e){var a=ba();e={blockedOn:null,target:e,priority:a};for(var i=0;i<jr.length&&a!==0&&a<jr[i].priority;i++);jr.splice(i,0,e),i===0&&Cx(e)}};var Mx=n.version;if(Mx!=="19.3.1")throw Error(o(527,Mx,"19.3.1"));be.findDOMNode=function(e){var a=e._reactInternals;if(a===void 0)throw typeof e.render=="function"?Error(o(188)):(e=Object.keys(e).join(","),Error(o(268,e)));return e=v(a),e=e!==null?b(e):null,e=e===null?null:e.stateNode,e};var Lz={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:ve,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var gf=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!gf.isDisabled&&gf.supportsFiber)try{Ja=gf.inject(Lz),on=gf}catch{}}return vc.createRoot=function(e,a){if(!l(e))throw Error(o(299));var i=!1,s="",f=gv,p=vv,w=bv;return a!=null&&(a.unstable_strictMode===!0&&(i=!0),a.identifierPrefix!==void 0&&(s=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(p=a.onCaughtError),a.onRecoverableError!==void 0&&(w=a.onRecoverableError)),a=mx(e,1,!1,null,null,i,s,null,f,p,w,zx),e[Qn]=a.current,Bp(e),new dh(a)},vc.hydrateRoot=function(e,a,i){if(!l(e))throw Error(o(299));var s=!1,f="",p=gv,w=vv,j=bv,$=null;return i!=null&&(i.unstable_strictMode===!0&&(s=!0),i.identifierPrefix!==void 0&&(f=i.identifierPrefix),i.onUncaughtError!==void 0&&(p=i.onUncaughtError),i.onCaughtError!==void 0&&(w=i.onCaughtError),i.onRecoverableError!==void 0&&(j=i.onRecoverableError),i.formState!==void 0&&($=i.formState)),a=mx(e,1,!0,a,i??null,s,f,$,p,w,j,zx),a.context=gx(null),i=a.current,s=la(),s=nr(s),f=hr(s),f.callback=null,mr(i,f,s),i=s,a.current.lanes=i,zi(a,i),ui(a),e[Qn]=a.current,Bp(e),new mf(a)},vc.version="19.3.1",vc}var Hx;function Kz(){if(Hx)return gh.exports;Hx=1;function t(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(t)}catch(n){console.error(n)}}return t(),gh.exports=qz(),gh.exports}var FL=Kz();/**
 * @license lucide-react v1.75.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wz=t=>t==null?void 0:t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v1.75.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function Zz(t,n,r=[]){if(n==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:Wz(t),size:24,node:n,...r.length>0?{aliases:r}:{}}}/**
 * @license lucide-react v1.75.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qz=t=>{let n="",r=!1;for(const o of t){if(o==="-"||o==="_"||o<=" "){r=n.length>0;continue}n.length===0?n+=o.toLowerCase():n+=r?o.toUpperCase():o,r=!1}return n};/**
 * @license lucide-react v1.75.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jz=t=>{const n=Qz(t);return n.charAt(0).toUpperCase()+n.slice(1)};/**
 * @license lucide-react v1.75.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const om=(...t)=>{const n=new Set;for(const r of t)if(typeof r=="string")for(const o of r.split(/\s+/))o&&n.add(o);return[...n].join(" ")};/**
 * @license lucide-react v1.75.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zo={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide-react v1.75.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function yh(t){return t!=null}function e6(t,n={}){var x,S;const r=n.attributeNames??{},o=C=>r[C]??C,l=t.size??t.width??zo.width,c=t.size??t.height??zo.height,u=((x=t.aliases)==null?void 0:x.filter(C=>typeof C=="string"&&C.trim()!=="").map(C=>`lucide-${C}`))??[],d=[...t.name?[`lucide-${t.name}`]:[],...u],m=((S=n.className)==null?void 0:S.split(" ").filter(Boolean))??[],v=n.includeDefaultClasses===!1?om(...m):om("lucide",...d,...m),b=n.absoluteStrokeWidth?Number(n.strokeWidth??zo["stroke-width"])*Number(t.size??t.width??zo.width)/Number(n.size??n.width??zo.width):n.strokeWidth??zo["stroke-width"];return["svg",{...Object.entries(zo).reduce((C,[z,E])=>(C[o(z)]=E,C),{}),..."color"in n&&n.color&&{[o("stroke")]:n.color},..."size"in n&&yh(n.size)&&{[o("width")]:n.size,[o("height")]:n.size},..."width"in n&&yh(n.width)&&{[o("width")]:n.width},..."height"in n&&yh(n.height)&&{[o("height")]:n.height},[o("stroke-width")]:b,...v&&{[o("class")]:v},[o("viewBox")]:`0 0 ${l} ${c}`,...n.hasA11yProp===!1?{[o("aria-hidden")]:"true"}:{},..."attributes"in n&&n.attributes},t.node.map(C=>{const[z,E,T]=C,A=n.nonScalingStroke?{[o("vector-effect")]:"non-scaling-stroke",...E}:E;return T?[z,A,T]:[z,A]})]}/**
 * @license lucide-react v1.75.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function t6(t,n={}){return e6(t,{...n,attributeNames:{...n.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}/**
 * @license lucide-react v1.75.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const n6=t=>{if(t==null||typeof t!="object")return!1;for(const n in t)if(Object.prototype.hasOwnProperty.call(t,n)&&(n.startsWith("aria-")||n==="role"||n==="title")&&t[n]!=null)return!0;return!1},a6=y.createContext({}),i6=()=>y.useContext(a6),r6=y.forwardRef(({color:t,size:n,width:r,height:o,strokeWidth:l,absoluteStrokeWidth:c,nonScalingStroke:u,className:d="",children:m,iconNode:v=[],icon:b={node:v,aliases:[],size:24},...g},x)=>{const{size:S=24,strokeWidth:C=2,absoluteStrokeWidth:z=!1,nonScalingStroke:E=!1,color:T="currentColor",className:A=""}=i6()??{},R=!!m||n6(g),[M,N,D=[]]=t6(b,{color:t??T,width:r??n??S,height:o??n??S,strokeWidth:l??C,absoluteStrokeWidth:c??z,nonScalingStroke:u??E,className:om(A,d),hasA11yProp:R,attributes:g});return y.createElement(M,{ref:x,...N},[...D.map(([k,_])=>y.createElement(k,_)),...Array.isArray(m)?m:[m]])});/**
 * @license lucide-react v1.75.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function rn(t,n=[],r=[]){const o=typeof t=="string"?Zz(t,n,r):t,l=y.forwardRef(({className:c,...u},d)=>y.createElement(r6,{ref:d,icon:o,className:c,...u}));return o.name&&(l.displayName=Jz(o.name)),l}/**
 * @license lucide-react v1.75.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hw={name:"arrow-left",size:24,node:[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]};hw.node;const wh=rn(hw);/**
 * @license lucide-react v1.75.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mw={name:"arrow-right",size:24,node:[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]};mw.node;const Mo=rn(mw);/**
 * @license lucide-react v1.75.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gw={name:"check",size:24,node:[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]};gw.node;const sm=rn(gw);/**
 * @license lucide-react v1.75.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vw={name:"chevron-down",size:24,node:[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]};vw.node;const xd=rn(vw);/**
 * @license lucide-react v1.75.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bw={name:"chevron-right",size:24,node:[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]};bw.node;const xw=rn(bw);/**
 * @license lucide-react v1.75.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yw={name:"chevron-up",size:24,node:[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]]};yw.node;const o6=rn(yw);/**
 * @license lucide-react v1.75.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ww={name:"circle",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]};ww.node;const s6=rn(ww);/**
 * @license lucide-react v1.75.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sw={name:"file-pen",size:24,node:[["path",{d:"M12.659 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v9.34",key:"o6klzx"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10.378 12.622a1 1 0 0 1 3 3.003L8.36 20.637a2 2 0 0 1-.854.506l-2.867.837a.5.5 0 0 1-.62-.62l.836-2.869a2 2 0 0 1 .506-.853z",key:"zhnas1"}]],aliases:["file-edit"]};Sw.node;const l6=rn(Sw);/**
 * @license lucide-react v1.75.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cw={name:"file-text",size:24,node:[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]};Cw.node;const Df=rn(Cw);/**
 * @license lucide-react v1.75.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tw={name:"globe",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]]};Tw.node;const c6=rn(Tw);/**
 * @license lucide-react v1.75.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ew={name:"paperclip",size:24,node:[["path",{d:"m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551",key:"1miecu"}]]};Ew.node;const zw=rn(Ew);/**
 * @license lucide-react v1.75.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mw={name:"pencil",size:24,node:[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]]};Mw.node;const Rw=rn(Mw);/**
 * @license lucide-react v1.75.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Aw={name:"rotate-ccw",size:24,node:[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]};Aw.node;const u6=rn(Aw);/**
 * @license lucide-react v1.75.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jw={name:"send",size:24,node:[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]};jw.node;const f6=rn(jw);/**
 * @license lucide-react v1.75.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nw={name:"sliders-horizontal",size:24,node:[["path",{d:"M10 5H3",key:"1qgfaw"}],["path",{d:"M12 19H3",key:"yhmn1j"}],["path",{d:"M14 3v4",key:"1sua03"}],["path",{d:"M16 17v4",key:"1q0r14"}],["path",{d:"M21 12h-9",key:"1o4lsq"}],["path",{d:"M21 19h-5",key:"1rlt1p"}],["path",{d:"M21 5h-7",key:"1oszz2"}],["path",{d:"M8 10v4",key:"tgpxqk"}],["path",{d:"M8 12H3",key:"a7s4jb"}]]};Nw.node;const d6=rn(Nw);/**
 * @license lucide-react v1.75.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ow={name:"sparkles",size:24,node:[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],aliases:["stars"]};Ow.node;const p6=rn(Ow);/**
 * @license lucide-react v1.75.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kw={name:"square-terminal",size:24,node:[["path",{d:"m7 11 2-2-2-2",key:"1lz0vl"}],["path",{d:"M11 13h4",key:"1p7l4v"}],["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}]],aliases:["terminal-square"]};kw.node;const h6=rn(kw);/**
 * @license lucide-react v1.75.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dw={name:"wrench",size:24,node:[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z",key:"1ngwbx"}]]};Dw.node;const m6=rn(Dw);/**
 * @license lucide-react v1.75.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _w={name:"x",size:24,node:[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]};_w.node;const $w=rn(_w);function Et(t){return`./${t}`}const Lw=Et("icons/project-folder.png"),g6=Et("icons/project-folder-open.png");
const bc=["依据可循","数据支撑","证据可查","方法可依"];function y6(){const t=y.useRef(null),[n,r]=y.useState(()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches),[o,l]=y.useState(!document.hidden),[c,u]=y.useState(!0),[d,m]=y.useState({index:0,count:0,phase:"typing"}),v=o&&c&&!n;return y.useEffect(()=>{const b=()=>l(!document.hidden),g=window.matchMedia("(prefers-reduced-motion: reduce)"),x=()=>r(g.matches),S=new IntersectionObserver(C=>u(C[0].isIntersecting));return t.current&&S.observe(t.current),document.addEventListener("visibilitychange",b),g.addEventListener("change",x),()=>{S.disconnect(),document.removeEventListener("visibilitychange",b),g.removeEventListener("change",x)}},[]),y.useEffect(()=>{if(!v)return;const b={typing:140,holding:5e3,deleting:85,waiting:380}[d.phase],g=window.setTimeout(()=>m(x=>{if(x.phase==="holding")return{...x,count:x.count-1,phase:"deleting"};if(x.phase==="waiting")return{index:(x.index+1)%bc.length,count:0,phase:"typing"};const S=x.count+(x.phase==="typing"?1:-1),C=S===bc[x.index].length?"holding":S===0?"waiting":x.phase;return{...x,count:S,phase:C}}),b);return()=>window.clearTimeout(g)},[d,v]),h.jsxs("span",{ref:t,className:"headline-typewriter leading-[28px] text-[#165dff] text-[20px]","data-playing":v,"data-phase":n?"static":d.phase,children:[h.jsx("span",{className:"sr-only",children:bc[0]}),h.jsxs("span",{className:"headline-typewriter-text","aria-hidden":"true",
  style:{"--orbit-visibility":n ? 1 : d.count / bc[d.index].length},
  children:[n ? bc[0] : bc[d.index].slice(0,d.count),
    h.jsx("span",{className:"headline-typewriter-caret"}),
    h.jsx("span",{className:"headline-orbit",children:h.jsx("img",{src:"./icons/headline-glass-ring.png",alt:"",draggable:false,width:36,height:36})})
  ]})]})}function w6(){const t=y.useRef(new Map);return y.useEffect(()=>()=>{t.current.forEach(n=>window.clearTimeout(n)),t.current.clear()},[]),n=>{const r=t.current.get(n);r!==void 0&&window.clearTimeout(r),n.dataset.scrolling="true",t.current.set(n,window.setTimeout(()=>{delete n.dataset.scrolling,t.current.delete(n)},700))}}const Pw=48,Ci=(t,n=0)=>{const r=new Int32Array(t.length);for(let o=0;o<t.length;o++)r[o]=t.charCodeAt(o)-Pw-n;return r},yd=t=>{const n=new Int32Array(t.length+1);for(let r=0;r<t.length;r++)n[r+1]=n[r]+t[r];return n},Pr=t=>{const n=new Int32Array(t.length);let r=0;for(let o=0;o<t.length;o++){const l=t.charCodeAt(o)-Pw;r+=l>>>1^-(l&1),n[o]=r}return n},S6=384,C6=[],ko=yd(Ci("E0500002005282000000002000150000020021820000011200000003022202000300004200120000200420001200021200301200010400162000010000220021010:2192001200220012000220012000200200200400010200040000000000400200108200110100000022010313000162002000020020012020080213000228200000000082000000000120002000120020020040101020300130001001010")),T6=yd(Ci(":11111111211111119311546544411119731869:671397415686432441111111111161114151214313433415:78311132233313187211117221449443411141111151152226611131111112212518142224214215421421542142424242516171151615616347111111111197911327451111111111111111111113134714133513411111311111111111111111111112444411111342312715245411117:3")),E6="@containerabcdefghinlmoprstunderlineviawzccentlignnimatespectuto-colsrowsaglorightnessckdrop-sisbcontrastfiltergrayscalehue-rotateinvertopacityslurrightnessaturateepia-coniclinearpositionradialsizeockurrderttom-belrstxyespacing-xyaretoursorlnt-umnsendspantartainentrasteividerop-shadowurationcorationlay-xyasendillexontromlter-featuresstretchapr-xyayscaleidow-colsrowsue-rotatedentlinesetvert-beringsxyeshadoweiadingftnest-clamp-imageabein-lrstxyskx--b-coniclpositionrsizet-x-y-fromto-fromto-inearfromto-fromto-adialfromto-fromtofromtofromtofromtoblockhinlinew-screenesblockhinlinewbjectpacityrutlinederigin-offsetbelrstxyesrspective-originaceholderioghtng-offsettateundedw-xyz-belrstlreseslr-endspantartaturatecepiahizekewpace-taleroll-xyz-barmpbelrstxyesbelrstxyes-thumbrackadowrink-xyxyartrokeabextora-shadowpckingnsformitionlate-xyz-offsetill-changeoom",z6=(()=>{const t=ko.length-1,n=new Int32Array(t);for(let l=t-1;l>=0;l--){let c=1,u=l+1;for(let d=ko[l];d<ko[l+1];d++)c+=n[u],u+=n[u];n[l]=c}const r=new Int32Array(ko[t]);let o=0;for(let l=0;l<t;l++){let c=l+1;for(let u=ko[l];u<ko[l+1];u++)r[o++]=c,c+=n[c]}return r})(),M6=Ci("02000000000000900<=0?000B000F00F00ŏI0J0LNPRTVX0000]_a00000000000000000000000rst0000000zŏ00000000000ŏ0000000ŏ00000000000000000000000000000000000000000000000000000000000000Ë000000000000000000000Þ000000000000000000ð0000000ø0ùúûüýþÿĀāĂăĄąĆ000000000000000000000000000000000000000000ħ0ĨĪ00000000000000000000ļĽ00000Ŭ000000",1),R6=yd(Ci("123333359346463635126536711576")),A6=Ci("93203242332583253248325D>E?F@03263243255B:032523853:0325B:8GA032542H<C=12727B:0328432553;D>E?3257D>032585:0325B:;0328B:032"),j6=Ci("012113445661666666789111:5;;;;;;;;444;;;:62999<1161=62>>?61:21@ABCD4446996:64E:::;:?::64:F114GHHIHHHHIHH1HH1HH1HHHHHH::EEJ4444::EE4444441691;644444114244444:;K6666555555555555555999666664444444444444444444444226?6:66644L9M?D:111::::6DE199"),N6=Pr("020200202020020020020020020020200200200200200200200002020202001003040106000200200200200200200200200200200200200200200200200200200200200200200200200200200200020020020020020020002020200202002002002002002002002002002020002002020020200220200200200200200200200200200200020020020000200020002000200200200020020020002000200200200020020202002020202000200200020022000200200020020002002000200220002002000200W0Z00020020002002020002002000200g0j0002002000200200020020002002000200200020020002000200002000002002002002002000200020000200002002002002002002002020020020200200200200200200200200202020020020020020020020020002002002020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020002002002002002002000200200200200200200200200200020202020002000200020002002002002000020200200"),O6=(()=>{const t=new Int32Array(319).fill(-1),n=Pr("02422242:222222242224222242442222222422222244442242226224222426222422442462222422622222222626222462242622422622422424242422222222422222222242422222222222222222622442224222222222222224424442262222222222222222222226224222424242422224422422422222"),r=Pr("02222222222222222222202222222222222222222222221422222222222222222222222222222222222Y\\222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222221422222222222222222222222222222222222222Ŀł222222222222222222");for(let o=0;o<n.length;o++)t[n[o]]=r[o];return t})(),k6="container |break-after- all auto avoid avoid-page column left page right|break-before- all auto avoid avoid-page column left page right|break-inside-a uto void void-column void-page|box-decoration- clone slice|box- border content| contents flow-root hidden table table-caption table-cell table-column table-column-group table-footer-group table-header-group table-row table-row-group| not-sr-only sr-only|float- end left none right start|clear- both end left none right start|isolat e ion-auto|overflow- auto clip hidden scroll visible|overflow-x- auto clip hidden scroll visible|overflow-y- auto clip hidden scroll visible|overscroll- auto contain none|overscroll-x- auto contain none|overscroll-y- auto contain none| absolute fixed relative static sticky| collapse invisible visible|justify- around baseline between center center-safe end end-safe evenly normal start stretch|justify-items- center center-safe end end-safe normal start stretch|justify-self- auto center center-safe end end-safe start stretch|items- baseline baseline-last center center-safe end end-safe start stretch|self- auto baseline baseline-last center center-safe end end-safe start stretch|place-content- around baseline between center center-safe end end-safe evenly start stretch|place-items- baseline center center-safe end end-safe start stretch|place-self- auto center center-safe end end-safe start stretch| antialiased subpixel-antialiased| italic not-italic|normal-nums |ordinal |slashed-zero | lining-nums oldstyle-nums| proportional-nums tabular-nums| diagonal-fractions stacked-fractions| no-underline overline| capitalize lowercase normal-case uppercase|truncate |whitespace- break-spaces normal nowrap pre pre-line pre-wrap|break- all keep normal words|wrap- anywhere break-word normal|hyphens- auto manual none|mix-blend- color color-burn color-dodge darken difference exclusion hard-light hue lighten luminosity multiply normal overlay plus-darker plus-lighter saturation screen soft-light|table- auto fixed|caption- bottom top|backface- hidden visible|appearance- auto none|scheme- dark light light-dark normal only-dark only-light|field-sizing- content fixed|pointer-events- auto none|resize  -none -x -y|snap- align-none center end start|snap- always normal|snap- both none x y|snap- mandatory proximity|touch- auto manipulation none|touch-pan- left right x|touch-pan- down up y|touch-pinch-zoom |select- all auto none text|forced-color-adjust- auto none| normal size| baseline bottom middle sub super text-bottom text-top top| bounce none ping pulse spin| auto square video| auto fr max min px|none | auto full px| fixed local scroll|clip- border content padding text|origin- border content padding| bottom bottom-left bottom-right center left left-bottom left-top right right-bottom right-top top top-left top-right| no-repeat repeat repeat-round repeat-space repeat-x repeat-y| auto contain cover|blend- color color-burn color-dodge darken difference exclusion hard-light hue lighten luminosity multiply normal overlay saturation screen soft-light|to- b bl br l r t tl tr| auto dvh fit full lh lvh max min px screen svh| dashed dotted double hidden none solid| collapse separate|px |auto |full | content none strict| inline-size size|layout |paint |style | around baseline between center center-safe end end-safe evenly normal start stretch| alias all-scroll auto cell col-resize context-menu copy crosshair default e-resize ew-resize grab grabbing help move n-resize ne-resize nesw-resize no-drop none not-allowed ns-resize nw-resize nwse-resize pointer progress row-resize s-resize se-resize sw-resize text vertical-text w-resize wait zoom-in zoom-out| dashed dotted double solid wavy| auto from-font|reverse |initial | in in-out initial linear out| col col-reverse row row-reverse| nowrap wrap wrap-reverse| auto initial none| black bold extrabold extralight light medium normal semibold thin| condensed expanded extra-condensed extra-expanded normal semi-condensed semi-expanded ultra-condensed ultra-expanded|flow- col col-dense dense row row-dense| none subgrid| auto dvh dvw fit full lh lvh lvw max min px screen svh svw| block flex grid table| auto dvw fit full lvw max min px screen svw| loose none normal px relaxed snug tight|through |item | inside outside| decimal disc none| auto px| clip-border clip-content clip-fill clip-padding clip-stroke clip-view no-clip| add exclude intersect subtract| alpha luminance match|origin- border content fill padding stroke view|type- alpha luminance| circle ellipse| closest-corner closest-side farthest-corner farthest-side|at- bottom bottom-left bottom-right center left left-bottom left-top right right-bottom right-top top top-left top-right| dvh fit full lh lvh max min none px screen svh| auto dvh dvw fit full lh lvh lvw max min none px screen svh svw| dvw fit full lvw max min none px screen svw| auto dvh dvw fit full lvh lvw max min none prose px svh svw| auto dvh dvw fit full lvh lvw max min none px screen svh svw| contain cover fill none scale-down| first last none| distant dramatic midrange near none normal|inset | full none|3d | auto smooth|gutter- auto both stable| auto none thin| inner none| auto dvh dvw fit full lvh lvw max min px svh svw|base | center end justify left right start| clip ellipsis| balance nowrap pretty wrap| normal tight tighter wide wider widest| cpu gpu none| 3d flat| all colors none opacity shadow transform| discrete normal| full px| auto dvh dvw fit full lvh lvw max min px screen svh svw| auto contents scroll transform".split("|").map(t=>{const n=t.split(" "),r=n.shift();for(let o=0;o<n.length;o++)n[o]=r+n[o];return n}),Vx=Pr("0000000000000000000000000000000000000000000000000000000000000262242:6@200000006:240B428:4422400002046044222426220026642642462026224222824220022400000000\\00N222422242222222224062242222222422226264222422222222222222442804222422222222222222222222220<4<0204260002444020204224422"),D6=Pr("ɠ222222222222222222222222222222222222222222222222222222222222˕4222226>6ʰ22ʷʺʷʺʷ42ʴ2ʓ22>621422ɶ222ɹɼɷɺɷɺ22ɱ42222ɨ2ɧ26622ɘɓ244ƸƵ222]d24242ǖǓƚÄȫ2263ȨȥȨ2222222ǣ222222222222222222ǂƽ2ƾƵ2222222422222ƜƑ22222222222222222222144Ŧţ22Ţş222222222222222222222ĸ2ı68ĦģĦɡŰ4Ġ«®ĝ822ĔđĔ2ē2222622"),_6=Pr("02222222222222222222222222222222222222222222222222222222222222222202021422222222CF2200GJ021042222WZ222IL0ad2c10h2222U00X202[^2w0000120zy|}22:22z22222222222G000qOVI00000{2<40000@00000G¦§000ª00000000000000021K¬«00®000000000000000000000222HGH_1¸222½2¾2222ÇÊ000­°2±"),Iw=new Int32Array(987),Hw=new Int32Array(987),Vw=new Int32Array(987);let lm="";const cm=new Int32Array(1022);{const t=new Map;let n=0,r=0;for(let o=0;o<Vx.length;o++)for(const l of k6[_6[o]]){let c=t.get(l);c===void 0&&(c=n++,t.set(l,c),cm[c*2]=lm.length,cm[c*2+1]=l.length,lm+=l),Iw[r]=Vx[o],Hw[r]=D6[o],Vw[r]=c,r++}}const $6=Pr("0b2N:222@R>F@286¦2@H2D266226FB22B2>BD\\6N22222Z222D222p"),L6=yd(Ci("1::24444432:442:44:44>222222:44:4421322511111311111114")),P6=Pr("24A;33N=C@H4A;33N=C@<27;83:;8393NQ:3NQʰ222ˉºŴŽ2R2=18cƴÅŇ=cĞÛC1ƈǝȈ:ħ25=11D3A@4=<1;1DEr25;11B3?<6;:371BCn9@7=<8192>2E121@9@EHE@9>2T25511<398454131<=V25511<398454131<=ƧNž2Đå242L222290000f22500ɛ000ǘ222"),I6=Ci("ĳ"),H6=Ci(""),V6=Ci("1"),B6="* ** after backdrop before details-content file first-letter first-line marker placeholder selection";var U6={GROUP_COUNT:S6,customValidatorNames:C6,edgeStart:ko,labelStart:T6,labelText:E6,edgeTarget:z6,nodeGroup:M6,nodeVlist:O6,vlistPat:R6,vlistOps:A6,vlistRef:j6,vlistGroup:N6,litAnchor:Iw,litGroup:Hw,litPool:Vw,poolOffsets:cm,poolText:lm,adjGid:$6,adjStart:L6,adjTgt:P6,patGid:I6,patTgt:H6,postfixLookupGroups:V6,orderSensitiveModifiers:B6};const Y6="line"in new Error,fi=-1,Ao=-1,Sh=(t,n,r)=>{let o=2166136261;for(let l=n;l<r;l++)o=Math.imul(o^t.charCodeAt(l),16777619);return o},_f=(t,n,r)=>{const o=r-n;let l=Math.imul(o,2654435761)^t.charCodeAt(n);if(o>3){const c=o>>2,u=o>>1;l=Math.imul(l^t.charCodeAt(n+1)<<8^t.charCodeAt(n+2)<<16^t.charCodeAt(n+c),2246822507),l=Math.imul(l^t.charCodeAt(n+u)<<8^t.charCodeAt(n+u+c)<<16^t.charCodeAt(r-3),3266489909),l^=t.charCodeAt(r-2)<<8^t.charCodeAt(r-1)<<16;for(let d=n+3,m=r-4;d<n+8&&d<m;d++,m--)l=Math.imul(l^t.charCodeAt(d)^t.charCodeAt(m)<<8,16777619)}return l^l>>>15|0},X6=(t,n,r={})=>{const{GROUP_COUNT:o,edgeStart:l,labelStart:c,labelText:u,edgeTarget:d,nodeGroup:m,nodeVlist:v,vlistPat:b,vlistOps:g,vlistRef:x,vlistGroup:S,litAnchor:C,litGroup:z,litPool:E,poolOffsets:T,poolText:A,adjGid:R,adjStart:M,adjTgt:N,patGid:D,patTgt:k,postfixLookupGroups:_,customValidatorNames:L,orderSensitiveModifiers:I}=t,Y=new Int32Array(o).fill(-1);for(let K=0;K<R.length;K++)Y[R[K]]=K;let U=0;for(let K=0;K+1<M.length;K++){const he=M[K+1]-M[K];he>U&&(U=he)}let de=32;for(;de<2*(1+U+D.length);)de<<=1;const me=new Int32Array(x.length+1);for(let K=0;K<x.length;K++)me[K+1]=me[K]+b[x[K]+1]-b[x[K]];const ue=new Uint8Array(o);for(let K=0;K<_.length;K++)ue[_[K]]=1;const X=l.length-1,le=new Uint8Array(X);let Q=0,ce=!0;for(let K=0;K<C.length;K++){le[C[K]]=1;const he=T[E[K]*2+1];he>Q&&(Q=he);const ge=A.charCodeAt(T[E[K]*2]);(ge===91||ge===40)&&(ce=!1)}let ee=1;for(;ee<C.length*2;)ee<<=1;const xe=new Int32Array(ee).fill(-1);for(let K=0;K<C.length;K++){const he=T[E[K]*2];let ge=(Sh(A,he,he+T[E[K]*2+1])^Math.imul(C[K],2654435761)|0)&ee-1;for(;xe[ge]!==-1;)ge=ge+1&ee-1;xe[ge]=K}const oe=(K,he,ge,ke)=>{let Ye=(Sh(he,ge,ke)^Math.imul(K,2654435761)|0)&ee-1;const He=ke-ge;for(;;){const Ke=xe[Ye];if(Ke===-1)return-1;if(C[Ke]===K&&T[E[Ke]*2+1]===He){const vt=T[E[Ke]*2];let ft=!0;for(let Le=0;Le<He;Le++)if(A.charCodeAt(vt+Le)!==he.charCodeAt(ge+Le)){ft=!1;break}if(ft)return z[Ke]}Ye=Ye+1&ee-1}},Be=r.cacheSize??8192,O=r.prefix??t.prefix??"",Z=O===""?"":O+":",J=Z.length,re=(L??[]).map(K=>{throw new Error("cn: missing validator "+K)}),Ce=/\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,Me=/^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/,se=/^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,ve=/^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/;let be=0,ye=-1,Se=-1,F=-1,ne=-1;const ze=K=>K>=97&&K<=122||K>=65&&K<=90||K>=48&&K<=57||K===95,Ne=K=>/\s/.test(String.fromCharCode(K)),St=(K,he,ge)=>{if(be=0,ye=-1,ge-he<3)return;const ke=K.charCodeAt(he),Ye=K.charCodeAt(ge-1);if(ke===91&&Ye===93)be=1;else if(ke===40&&Ye===41)be=2;else return;F=he+1,ne=ge-1;let He=he+1;if(ze(K.charCodeAt(He))){for(He++;He<ge-1;){const Ke=K.charCodeAt(He);if(!ze(Ke)&&Ke!==45)break;He++}He<ge-2&&K.charCodeAt(He)===58&&(ye=he+1,Se=He,F=He+1)}},Mt=(K,he,ge,ke)=>{if(ge-he!==ke.length)return!1;for(let Ye=0;Ye<ke.length;Ye++)if(K.charCodeAt(he+Ye)!==ke.charCodeAt(Ye))return!1;return!0},Rt=/^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/,ut=/^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,Vt=K=>!!K&&!Number.isNaN(Number(K)),Jt=(K,he,ge)=>{if(ge-he<11||!Mt(K,he,he+10,"@container"))return!1;if(K.charCodeAt(he+10)===47)return ge-he>=12;const ke=K.charCodeAt(he+11);return ke===115&&ge-he>=17&&Mt(K,he+10,he+16,"-size/")||ke===110&&ge-he>=19&&Mt(K,he+10,he+18,"-normal/")},Vn=[1,1,1,1,1,1,1,1,2,2,2,2,2,2,2],An="length|number|number weight|family-name|position percentage|length size bg-size|image url|shadow|length|family-name|position percentage|length size bg-size|image url|shadow|number weight".split("|").map(K=>K.split(" ")),ha=[2,3,1,0,0,0,4,5,0,0,0,0,0,1,1],Wa=(K,he,ge,ke)=>{if(K>=10){if(K>=25)return re[K-25](he.slice(ge,ke));const Ye=K-10;if(be!==Vn[Ye])return!1;if(ye>=0){for(const He of An[Ye])if(Mt(he,ye,Se,He))return!0;return!1}switch(ha[Ye]){case 0:return!1;case 1:return!0;case 2:{const He=he.slice(F,ne);return Ce.test(He)&&!Me.test(He)}case 3:return Vt(he.slice(F,ne));case 4:return ve.test(he.slice(F,ne));default:return se.test(he.slice(F,ne))}}switch(K){case 0:return!0;case 1:return be===0;case 2:return be===1;case 3:return be===2;case 4:return Rt.test(he.slice(ge,ke));case 5:return Vt(he.slice(ge,ke));case 6:{const Ye=he.slice(ge,ke);return!!Ye&&Number.isInteger(Number(Ye))}case 7:return ke>ge&&he.charCodeAt(ke-1)===37&&Vt(he.slice(ge,ke-1));case 8:return ut.test(he.slice(ge,ke));default:return Jt(he,ge,ke)}},jn=new Set(typeof I=="string"?I.split(" "):I),ma=(K,he,ge,ke,Ye,He)=>{const Ke=Sh(he,ge,ke)^(Ye?2654435769:0)|0;let vt=K.get(Ke);if(vt!==void 0)e:for(let Fe=0;Fe<vt.length;Fe++){const lt=vt[Fe];if(!(lt.imp!==Ye||lt.k.length!==ke-ge)){for(let $e=0;$e<lt.k.length;$e++)if(lt.k.charCodeAt($e)!==he.charCodeAt(ge+$e))continue e;return lt.id}}else K.set(Ke,vt=[]);const ft=he.slice(ge,ke),Le=He(ft);return vt.push({k:ft,imp:Ye,id:Le}),Le};let ga=new Map,Za=new Map,Zn=2;const Oa=4096,Qa=(K,he)=>{const ge=[];let ke=0,Ye=0,He=0;for(let Le=0;Le<K.length;Le++){const Fe=K.charCodeAt(Le);ke===0&&Ye===0&&Fe===58?(ge.push(K.slice(He,Le)),He=Le+1):Fe===91?ke++:Fe===93?ke--:Fe===40?Ye++:Fe===41&&Ye--}ge.push(K.slice(He));let Ke=ge[0];if(ge.length>1){const Le=[];let Fe=[];for(const lt of ge)lt.charCodeAt(0)===91||jn.has(lt)?(Fe.length&&(Le.push(...Fe.sort()),Fe=[]),Le.push(lt)):Fe.push(lt);Fe.length&&Le.push(...Fe.sort()),Ke=Le.join(":")}const vt=he?Ke+" !":Ke;let ft=Za.get(vt);return ft===void 0&&Za.set(vt,ft=Zn++),ft};let Te=new Map,Oe=o;const st=o+4096,Xe=()=>Oe++,gt=2097152,Bt=8192,te=new Int32Array(Bt),pe=new Array(Bt).fill(null),_e=new Int32Array(Bt),fe=new Int32Array(Bt),Ie=new Uint8Array(Bt);let Bn=0;const Ja=(K,he,ge,ke,Ye,He,Ke,vt)=>{let ft=K;if(pe[K]!==null)if(pe[K|1]===null)ft=K|1;else if((Bn++&3)===0)ft=K|Bn>>2&1;else return;pe[ft]=he.slice(ge,ke),te[ft]=Ye,_e[ft]=He,fe[ft]=Ke,Ie[ft]=vt},on=()=>pe.fill(null);let Ut=256,sn=[new Int32Array(Ut),new Int32Array(Ut),new Int32Array(Ut),new Int32Array(Ut)],[Qi,Ji,er,Ti]=sn,ei=new Uint8Array(Ut),ka=new Uint8Array(Ut);const Ei=()=>{Ut*=2,sn=sn.map(he=>{const ge=new Int32Array(Ut);return ge.set(he),ge}),[Qi,Ji,er,Ti]=sn;const K=new Uint8Array(Ut);K.set(ei),ei=K,ka=new Uint8Array(Ut)};let Da=64,_a=new Int32Array(Da),tr=new Int32Array(Da);const Cl=new Int32Array(o);let $a=2048,es=21,zi=new Float64Array($a),ts=new Int32Array($a),La=0;const ns=(K,he)=>{if(K===0&&he<o)return Cl[he]===La?1:(Cl[he]=La,0);const ge=K*2097152+he+1;let ke=Math.imul(ge,2654435761)>>>es;for(;ts[ke]===La;){if(zi[ke]===ge)return 1;ke=ke+1&$a-1}return zi[ke]=ge,ts[ke]=La,0},Wr=(K,he,ge,ke,Ye)=>{if(ge-he>=2&&K.charCodeAt(he)===91&&K.charCodeAt(ge-1)===93){let He=-1;for(let Ke=he+1;Ke<ge-1;Ke++)if(K.charCodeAt(Ke)===58){He=Ke;break}return He===-1||He===he+1?fi:ma(Te,K,he+1,He,0,Xe)}if(ke>=0&&m[ke]>=0)return m[ke];for(let He=Ye-1;He>=0;He--){const Ke=tr[He];if(Ke>ge)continue;const vt=_a[He],ft=ge-Ke;if(le[vt]===1&&ft>0&&ft<=Q){const Nt=K.charCodeAt(Ke);if(ce===!1||Nt!==91&&Nt!==40){const Jn=oe(vt,K,Ke,ge);if(Jn>=0)return Jn}}const Le=v[vt];if(Le<0)continue;const Fe=x[Le],lt=b[Fe],$e=b[Fe+1];if(lt===$e)continue;St(K,Ke,ge);const en=me[Le]-lt;for(let Nt=lt;Nt<$e;Nt++)if(Wa(g[Nt],K,Ke,ge))return S[en+Nt]}return fi},nr=K=>{const he=K.length;let ge=0,ke=0,Ye=!1;(Zn>Oa||ga.size>Oa)&&(ga=new Map,Za=new Map,Zn=2,on()),Oe>st&&(Te=new Map,Oe=o,on());let He=0;for(;He<he;){let Le=K.charCodeAt(He);if(Le===32||Le>=9&&Le<=13||Le>=160&&Ne(Le)){Le!==32&&(Ye=!0),He++;continue}const Fe=He;let lt=0;for(;He<he;){if(Le=K.charCodeAt(He),Le<=32){if(Le===32)break;if(Le>=9&&Le<=13){Ye=!0;break}}else if(Le>=160&&Ne(Le)){Ye=!0;break}lt=Math.imul(lt^Le,16777619),He++}const $e=He,en=$e-Fe;ge===Ut&&Ei();const Nt=ge++;Qi[Nt]=Fe,Ji[Nt]=$e,ke+=en,lt^=Math.imul(en,2654435761);const Jn=lt^lt>>>15|0,Yt=Jn&8190;{let rt=-1;if(te[Yt]===Jn&&pe[Yt]!==null&&pe[Yt].length===en?rt=Yt:te[Yt|1]===Jn&&pe[Yt|1]!==null&&pe[Yt|1].length===en&&(rt=Yt|1),rt>=0){const ln=pe[rt];let xa=!0;for(let na=0;na<en;na++)if(ln.charCodeAt(na)!==K.charCodeAt(Fe+na)){xa=!1;break}if(xa){er[Nt]=_e[rt],Ti[Nt]=fe[rt],ei[Nt]=Ie[rt];continue}}}let Xt=Fe;if(J!==0){if($e-Fe<=J||!K.startsWith(Z,Fe)){er[Nt]=fi,Ja(Yt,K,Fe,$e,Jn,fi,0,0);continue}Xt=Fe+J}let ss=0,El=0,Mi=-1,ls=-1;for(let rt=Xt;rt<$e;rt++){const ln=K.charCodeAt(rt);if(ss===0&&El===0){if(ln===58){Mi=rt;continue}if(ln===47){ls=rt;continue}}ln===91?ss++:ln===93?ss--:ln===40?El++:ln===41&&El--}const Qc=Mi>=Xt?Mi+1:Xt;let zt=Qc,En=$e,ir=!1,cs=0;En>zt&&K.charCodeAt(En-1)===33?(ir=!0,En--):En>zt&&K.charCodeAt(zt)===33&&(ir=!0,zt++,cs=1);let Un=-1;ls>Qc&&(Un=ls+cs,Un>=En&&(Un=-1));let us=zt;En-zt>1&&K.charCodeAt(zt)===45&&(us=zt+1);let ea=0,Nn=0,rr=0,zl=-1,ta=0;(v[0]>=0||le[0]===1)&&(_a[0]=0,tr[0]=us,ta=1);let eo=Ao,Ml=0;for(let rt=us;rt<En;rt++)if(rt===Un&&(eo=Nn<rr?Ao:ea,Ml=ta),ea!==Ao){const ln=K.charCodeAt(rt);let xa=-1;if(Nn<rr)u.charCodeAt(Nn)===ln?(Nn++,Nn===rr&&(xa=ea=zl)):ea=Ao;else{const na=l[ea],ao=l[ea+1];let Ri=Ao;for(let mn=na;mn<ao;mn++){const io=c[mn];if(u.charCodeAt(io)===ln){c[mn+1]-io===1?xa=Ri=d[mn]:(Nn=io+1,rr=c[mn+1],zl=d[mn],Ri=ea);break}}ea=Ri}if(xa>=0&&(v[xa]>=0||le[xa]===1)&&rt+1<En&&K.charCodeAt(rt+1)===45){if(ta===Da){Da*=2;const na=new Int32Array(Da);na.set(_a),_a=na;const ao=new Int32Array(Da);ao.set(tr),tr=ao}_a[ta]=xa,tr[ta]=rt+2,ta++}}Un===En&&(eo=Nn<rr?Ao:ea,Ml=ta);const Rl=Nn<rr?Ao:ea;let hn,On=!1;if(Un>=0)if(On=!0,hn=Wr(K,zt,Un,eo,Ml),hn!==fi&&hn<o&&ue[hn]){const rt=Wr(K,zt,En,Rl,ta);rt!==fi&&rt!==hn&&(hn=rt,On=!1)}else hn===fi&&(hn=Wr(K,zt,En,Rl,ta),On=!1);else hn=Wr(K,zt,En,Rl,ta);let to=0,no=0;hn===fi?er[Nt]=fi:(no=On?1:0,to=Xt>=Mi?ir?1:0:ma(ga,K,Xt,Mi,ir?1:0,rt=>Qa(rt,ir)),er[Nt]=hn,ei[Nt]=no,Ti[Nt]=to),Ja(Yt,K,Fe,$e,Jn,hn,to,no)}if(ge===0)return"";if(ge===1)return Qi[0]===0&&Ji[0]===he?K:K.slice(Qi[0],Ji[0]);if(ge*de>$a){for(;ge*de>$a;)$a<<=1,es--;zi=new Float64Array($a),ts=new Int32Array($a)}if(Zn>=gt||Oe>=gt)throw new Error("cn: too many distinct classes in one merge");La=La+1|0,La===0&&(Cl.fill(0),ts.fill(0),La=1);let Ke=!1;for(let Le=ge-1;Le>=0;Le--){const Fe=er[Le];if(Fe===fi){ka[Le]=1;continue}const lt=Ti[Le];if(ns(lt,Fe)===1){ka[Le]=0,Ke=!0;continue}if(ka[Le]=1,Fe<o){const $e=Y[Fe];if($e>=0)for(let en=M[$e];en<M[$e+1];en++)ns(lt,N[en]);if(ei[Le]&1)for(let en=0;en<D.length;en++)D[en]===Fe&&ns(lt,k[en])}}if(!Ke&&!Ye&&he===ke+ge-1)return K;let vt="",ft=0;for(;ft<ge;){if(!ka[ft]){ft++;continue}const Le=Qi[ft];let Fe=Ji[ft],lt=ft+1;for(;lt<ge&&ka[lt]&&Qi[lt]===Fe+1&&K.charCodeAt(Fe)===32;)Fe=Ji[lt],lt++;vt.length>0&&(vt+=" "),vt+=K.slice(Le,Fe),ft=lt}return vt},va=16384,ba=new Int32Array(va*2);let Zr=0,Lt=1,jt=Object.create(null),pn=Object.create(null),Qn=new Map,Tl=new Map,as=0,is=0;const ar=()=>{Zr^=va,Lt=Lt+1|0,is=0},Qr=K=>{let he=jt[K];if(he!==void 0)return he;const ge=_f(K,0,K.length),ke=(ge&16383)+Zr,Ye=ba[ke]===(ge^Lt)||ba[ke^va]===(ge^Lt-1);return Ye&&(he=pn[K],he!==void 0)?(jt[K]=he,he):(he=nr(K),Ye?(jt[K]=he,++as>Be&&(as=0,pn=jt,jt=Object.create(null),ar())):(ba[ke]=ge^Lt,++is>va&&ar()),he)},rs=K=>{let he=Qn.get(K);if(he!==void 0)return he;const ge=_f(K,0,K.length),ke=(ge&16383)+Zr,Ye=ba[ke]===(ge^Lt)||ba[ke^va]===(ge^Lt-1);return Ye&&(he=Tl.get(K),he!==void 0)?(Qn.set(K,he),he):(he=nr(K),Ye?(Qn.set(K,he),++as>Be&&(as=0,Tl=Qn,Qn=new Map,ar())):(ba[ke]=ge^Lt,++is>va&&ar()),he)},os=K=>{const he=_f(K,0,K.length),ge=(he&16383)+Zr;return ba[ge]===(he^Lt)||ba[ge^va]===(he^Lt-1)?!0:(ba[ge]=he^Lt,++is>va&&ar(),!1)},Pa=Be===0?nr:Y6?K=>{const he=Qn.get(K);return he!==void 0?he:rs(K)}:Qr;return{merge:function(){return arguments.length===1&&typeof arguments[0]=="string"?Pa(arguments[0]):Pa(G6.apply(null,arguments))},mergeString:Pa,seenBefore:Be===0?()=>!1:os,mergeUncached:nr}},Zf=(t,n)=>{if(!t)return"";if(typeof t=="string")return t;let r="";if(typeof t.length=="number"&&(!n||Array.isArray(t))){const o=t;for(let l=0;l<o.length;l++){const c=o[l];if(!c)continue;const u=typeof c=="string"?c:Zf(c,n);u&&(r&&(r+=" "),r+=u)}return r}if(n){if(typeof t=="number")return""+t;if(typeof t=="object")for(const o in t)t[o]&&(r&&(r+=" "),r+=o)}return r},F6=(t,n)=>{let r="";for(let o=0;o<t.length;o++){const l=t[o];if(!l)continue;const c=typeof l=="string"?l:Zf(l,n);c&&(r&&(r+=" "),r+=c)}return r},G6=function(){return F6(arguments,!1)},q6=256,Bx=16,K6=1024,Ch=4096,W6=(t,n)=>{const r=n===void 0?()=>!0:n.seenBefore,o=n===void 0?t:n.mergeUncached;let l=new Map,c=new Map,u=0,d=null,m=null,v=[],b=[],g=0;const x=(T,A,R)=>{m===null&&(m=new Array(Ch).fill(""),v=new Array(Ch).fill(""),b=new Array(Ch).fill(""));const M=_f(T,0,T.length)&4094;if(m[M]===T&&v[M]===A)return b[M];if(m[M|1]===T&&v[M|1]===A)return b[M|1];const N=t(R?A+" "+T:T),D=m[M]===""?M:M|(m[M|1]===""?1:g++&1);return m[D]=T,v[D]=A,b[D]=N,N},S=(T,A,R,M)=>{let N=0;if(A){if(A!==T.a0)return!1;N=1}if(R){if(R!==(N===0?T.a0:T.a1))return!1;N++}if(M){if(M!==(N===0?T.a0:N===1?T.a1:T.a2))return!1;N++}return N===T.t},C=(T,A)=>{const R=T.a;let M=0;for(let N=0;N<A.length;N++){const D=A[N];if(D){if(D!==R[M])return!1;M++}}return M===T.t},z=(T,A)=>{const R=T.length,M=d===null?null:d.n;if(!A){if(M!==null&&C(M,T))return d=M,M.r;if(d!==null&&d!==M&&C(d,T))return d.r}let N="",D=-1,k=0,_=!1;for(let Y=0;Y<R;Y++){let U=T[Y];if(U){if(typeof U!="string"){if(U=T[Y]=Zf(U,!0),!U)continue;_=!0}D<0&&(N=U,D=Y),k++}}if(k===0)return"";if(k===1)return t(N);if(_){if(M!==null&&C(M,T))return d=M,M.r;if(d!==null&&d!==M&&C(d,T))return d.r}let L=l.get(N);L===void 0&&(L=c.get(N),L!==void 0&&l.set(N,L));let I=null;if(L!==void 0){if(L.skip>0){L.skip--,d=null;let U=N;for(let de=D+1;de<R;de++){const me=T[de];me&&(U+=" "+me)}return x(U,"",!1)}const Y=L.e;e:for(let U=0;U<Y.length;U++){const de=Y[U];if(de.t!==k)continue;const me=de.a;let ue=1;for(let X=D+1;X<R;X++){const le=T[X];if(le&&le!==me[ue++])continue e}I=de;break}I!==null&&(L.miss=0)}if(I===null){let Y=N;const U=[N];for(let me=D+1;me<R;me++){const ue=T[me];ue&&(Y+=" "+ue,U.push(ue))}if(!r(Y))return o(Y);I={r:t(Y),t:U.length,a0:U[0],a1:U[1],a2:U[2]??"",a:U,n:null},L===void 0?l.set(N,L={e:[],miss:0,skip:0,at:0}):++L.miss>Bx&&(L.miss=Bx,L.skip=K6,L.e.length=0,L.at=0);const de=L.e;de.length<q6?de.push(I):(de[L.at]=I,L.at=L.at+1&255),++u>1e3&&(u=0,c=l,l=new Map)}return d!==null&&d!==I&&(d.n=I),d=I,I.r},E=T=>Array.isArray(T)?z(T.slice(),!1):t(Zf(T,!0));return function(T,A,R){const M=arguments.length;if((M|1)===3){const k=d;if(k!==null){const _=k.n;if(_!==null&&S(_,T,A,R))return d=_,_.r;if(k!==_&&S(k,T,A,R))return k.r}if(M===2&&typeof A=="string"&&A!==""){const _=l.get(T);if(_!==void 0&&_.skip>0)return _.skip--,d=null,x(A,T,!0)}return z([T,A,R],!0)}if(M===1)return typeof T=="string"?t(T):E(T);const N=d;if(N!==null){const k=N.n;if(k!==null){const _=k.a;let L=0,I=!0;for(let Y=0;Y<M;Y++){const U=arguments[Y];if(U){if(U!==_[L]){I=!1;break}L++}}if(I&&L===k.t)return d=k,k.r}if(N!==k){const _=N.a;let L=0,I=!0;for(let Y=0;Y<M;Y++){const U=arguments[Y];if(U){if(U!==_[L]){I=!1;break}L++}}if(I&&L===N.t)return N.r}}const D=[];for(let k=0;k<M;k++)D.push(arguments[k]);return z(D,!0)}},Ux=X6(U6),Ve=W6(Ux.mergeString,Ux);var ml=pw(),Z6=Object.defineProperty,cg=(t,n)=>Z6(t,"name",{value:n,configurable:!0});function um(t,n){if(typeof t=="function")return t(n);t!=null&&(t.current=n)}cg(um,"setRef");function Bw(...t){return n=>{let r=!1;const o=t.map(l=>{const c=um(l,n);return!r&&typeof c=="function"&&(r=!0),c});if(r)return()=>{for(let l=0;l<o.length;l++){const c=o[l];typeof c=="function"?c():um(t[l],null)}}}}cg(Bw,"composeRefs");function Ze(...t){return y.useCallback(Bw(...t),t)}cg(Ze,"useComposedRefs");var Q6=Object.defineProperty,da=(t,n)=>Q6(t,"name",{value:n,configurable:!0});function Fi(t){const n=y.forwardRef((r,o)=>{let{children:l,...c}=r,u=null,d=!1;const m=[];l=Ww(l),y.Children.forEach(l,x=>{var S;if(qw(x)){d=!0;const C=x;let z="child"in C.props?C.props.child:C.props.children;for(;ug(z)&&typeof Qf=="function";)z=Qf(z._payload);u=J6(C,z),m.push((S=u==null?void 0:u.props)==null?void 0:S.children)}else m.push(x)}),u?u=y.cloneElement(u,void 0,m):!d&&y.Children.count(l)===1&&y.isValidElement(l)&&(u=l);const v=u?Gw(u):void 0,b=Ze(o,v);if(!u){if(l||l===0)throw new Error(d?nM(t):tM(t));return l}const g=Fw(c,u.props??{});return u.type!==y.Fragment&&(g.ref=o?b:v),y.cloneElement(u,g)});return n.displayName=`${t}.Slot`,n}da(Fi,"createSlot");var Uw=Fi("Slot"),Yw=Symbol.for("radix.slottable");function Xw(t){const n=da(r=>"child"in r?r.children(r.child):r.children,"Slottable");return n.displayName=`${t}.Slottable`,n.__radixId=Yw,n}da(Xw,"createSlottable");var J6=da((t,n)=>"child"in t.props?y.isValidElement(n)?y.cloneElement(n,void 0,t.props.children(n.props.children)):null:y.isValidElement(n)?n:null,"getSlottableElementFromSlottable");function Fw(t,n){const r={...n};for(const o in n){const l=t[o],c=n[o];/^on[A-Z]/.test(o)?l&&c?r[o]=(...d)=>{const m=c(...d);return l(...d),m}:l&&(r[o]=l):o==="style"?r[o]={...l,...c}:o==="className"?r[o]=[l,c].filter(Boolean).join(" "):o==="aria-describedby"&&(r[o]=Zw(c,l))}return{...t,...r}}da(Fw,"mergeProps");function Gw(t){var o,l;let n=(o=Object.getOwnPropertyDescriptor(t.props,"ref"))==null?void 0:o.get,r=n&&"isReactWarning"in n&&n.isReactWarning;return r?t.ref:(n=(l=Object.getOwnPropertyDescriptor(t,"ref"))==null?void 0:l.get,r=n&&"isReactWarning"in n&&n.isReactWarning,r?t.props.ref:t.props.ref||t.ref)}da(Gw,"getElementRef");function qw(t){return y.isValidElement(t)&&typeof t.type=="function"&&"__radixId"in t.type&&t.type.__radixId===Yw}da(qw,"isSlottable");var eM=Symbol.for("react.lazy");function ug(t){return t!=null&&typeof t=="object"&&"$$typeof"in t&&t.$$typeof===eM&&"_payload"in t&&Kw(t._payload)}da(ug,"isLazyComponent");function Kw(t){return typeof t=="object"&&t!==null&&"then"in t}da(Kw,"isPromiseLike");function Ww(t){let n=t;for(;ug(n)&&typeof Qf=="function";)n=Qf(n._payload);return n}da(Ww,"useUnwrappedLazy");function Zw(...t){const n=new Set;for(const r of t)if(typeof r=="string")for(const o of String(r).trim().split(/\s+/))o&&n.add(o);return n.size>0?Array.from(n).join(" "):void 0}da(Zw,"concatAriaDescribedby");var tM=da(t=>`${t} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`,"createSlotError"),nM=da(t=>`${t} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`,"createSlottableError"),Qf=Fo[" use ".trim().toString()],aM=Object.defineProperty,iM=(t,n)=>aM(t,"name",{value:n,configurable:!0}),rM=["a","button","div","form","h2","h3","img","input","label","li","nav","ol","p","select","span","svg","ul"],et=rM.reduce((t,n)=>{const r=Fi(`Primitive.${n}`),o=y.forwardRef((l,c)=>{const{asChild:u,...d}=l,m=u?r:n;return typeof window<"u"&&(window[Symbol.for("radix-ui")]=!0),h.jsx(m,{...d,ref:c})});return o.displayName=`Primitive.${n}`,{...t,[n]:o}},{});function fg(t,n){t&&ml.flushSync(()=>t.dispatchEvent(n))}iM(fg,"dispatchDiscreteCustomEvent");var oM=Object.defineProperty,sM=(t,n)=>oM(t,"name",{value:n,configurable:!0}),Qw=Object.freeze({position:"absolute",border:0,width:1,height:1,padding:0,margin:-1,overflow:"hidden",clip:"rect(0, 0, 0, 0)",whiteSpace:"nowrap",wordWrap:"normal"}),lM=y.forwardRef(sM(function(n,r){return h.jsx(et.span,{...n,ref:r,style:{...Qw,...n.style}})},"VisuallyHidden")),cM=Object.defineProperty,Ra=(t,n)=>cM(t,"name",{value:n,configurable:!0});function uM(t,n){const r=y.createContext(n);r.displayName=t+"Context";const o=Ra(c=>{const{children:u,...d}=c,m=y.useMemo(()=>d,Object.values(d));return h.jsx(r.Provider,{value:m,children:u})},"Provider");o.displayName=t+"Provider";function l(c,u={}){const{optional:d=!1}=u,m=y.useContext(r);if(m)return m;if(n!==void 0)return n;if(!d)throw new Error(`\`${c}\` must be used within \`${t}\``)}return Ra(l,"useContext"),[o,l]}Ra(uM,"createContext");function pa(t,n=[]){let r=[];function o(c,u){const d=y.createContext(u);d.displayName=c+"Context";const m=r.length;r=[...r,u];const v=Ra(g=>{var T;const{scope:x,children:S,...C}=g,z=((T=x==null?void 0:x[t])==null?void 0:T[m])||d,E=y.useMemo(()=>C,Object.values(C));return h.jsx(z.Provider,{value:E,children:S})},"Provider");v.displayName=c+"Provider";function b(g,x,S={}){var T;const{optional:C=!1}=S,z=((T=x==null?void 0:x[t])==null?void 0:T[m])||d,E=y.useContext(z);if(E)return E;if(u!==void 0)return u;if(!C)throw new Error(`\`${g}\` must be used within \`${c}\``)}return Ra(b,"useContext"),[v,b]}Ra(o,"createContext");const l=Ra(()=>{const c=r.map(u=>y.createContext(u));return Ra(function(d){const m=(d==null?void 0:d[t])||c;return y.useMemo(()=>({[`__scope${t}`]:{...d,[t]:m}}),[d,m])},"useScope")},"createScope");return l.scopeName=t,[o,Jw(l,...n)]}Ra(pa,"createContextScope");function Jw(...t){const n=t[0];if(t.length===1)return n;const r=Ra(()=>{const o=t.map(l=>({useScope:l(),scopeName:l.scopeName}));return Ra(function(c){const u=o.reduce((d,{useScope:m,scopeName:v})=>{const g=m(c)[`__scope${v}`];return{...d,...g}},{});return y.useMemo(()=>({[`__scope${n.scopeName}`]:u}),[u])},"useComposedScopes")},"createScope");return r.scopeName=n.scopeName,r}Ra(Jw,"composeContextScopes");var $t=globalThis!=null&&globalThis.document?y.useLayoutEffect:()=>{},fM=Object.defineProperty,an=(t,n)=>fM(t,"name",{value:n,configurable:!0});function wd(t){const n=t+"CollectionProvider",[r,o]=pa(n),[l,c]=r(n,{collectionRef:{current:null},itemMap:new Map}),u=an(z=>{const{scope:E,children:T}=z,A=y.useRef(null),R=y.useRef(new Map).current;return h.jsx(l,{scope:E,itemMap:R,collectionRef:A,children:T})},"CollectionProvider");u.displayName=n;const d=t+"CollectionSlot",m=Fi(d),v=y.forwardRef((z,E)=>{const{scope:T,children:A}=z,R=c(d,T),M=Ze(E,R.collectionRef);return h.jsx(m,{ref:M,children:A})});v.displayName=d;const b=t+"CollectionItemSlot",g="data-radix-collection-item",x=Fi(b),S=y.forwardRef((z,E)=>{const{scope:T,children:A,...R}=z,M=y.useRef(null),N=Ze(E,M),D=c(b,T);return y.useEffect(()=>(D.itemMap.set(M,{ref:M,...R}),()=>void D.itemMap.delete(M))),h.jsx(x,{[g]:"",ref:N,children:A})});S.displayName=b;function C(z){const E=c(t+"CollectionConsumer",z);return y.useCallback(()=>{const A=E.collectionRef.current;if(!A)return[];const R=Array.from(A.querySelectorAll(`[${g}]`));return Array.from(E.itemMap.values()).sort((D,k)=>R.indexOf(D.ref.current)-R.indexOf(k.ref.current))},[E.collectionRef,E.itemMap])}return an(C,"useCollection"),[{Provider:u,Slot:v,ItemSlot:S},C,o]}an(wd,"createCollection");var Yx=new WeakMap,It,ua,vf=(ua=class extends Map{constructor(r){super(r);jx(this,It);ph(this,It,[...super.keys()]),Yx.set(this,!0)}set(r,o){return Yx.get(this)&&!this.has(r)&&wn(this,It).push(r),super.set(r,o),this}insert(r,o,l){const c=this.has(o),u=c?this.size:this.size+1,d=dg(r),m=d>=0?Math.min(d,u-1):Math.max(u+d,0);if(c?wn(this,It).indexOf(o)===m:m===this.size)return this.set(o,l),this;const v=wn(this,It).filter(g=>g!==o);v.splice(m,0,o);const b=v.map(g=>[g,g===o?l:this.get(g)]);this.clear();for(const[g,x]of b)this.set(g,x);return this}with(r,o,l){const c=new ua(this);return c.insert(r,o,l),c}before(r){const o=wn(this,It).indexOf(r)-1;if(!(o<0))return this.entryAt(o)}setBefore(r,o,l){const c=wn(this,It).indexOf(r);if(c===-1)return this;const u=wn(this,It).indexOf(o),d=u!==-1&&u<c?c-1:c;return this.insert(d,o,l)}after(r){let o=wn(this,It).indexOf(r);if(o=o===-1||o===this.size-1?-1:o+1,o!==-1)return this.entryAt(o)}setAfter(r,o,l){const c=wn(this,It).indexOf(r);if(c===-1)return this;const u=wn(this,It).indexOf(o),d=u!==-1&&u<=c?c:c+1;return this.insert(d,o,l)}first(){return this.entryAt(0)}last(){return this.entryAt(-1)}clear(){return ph(this,It,[]),super.clear()}delete(r){const o=super.delete(r);return o&&wn(this,It).splice(wn(this,It).indexOf(r),1),o}deleteAt(r){const o=this.keyAt(r);return o!==void 0?this.delete(o):!1}at(r){const o=$f(wn(this,It),r);if(o!==void 0)return this.get(o)}entryAt(r){const o=$f(wn(this,It),r);if(o!==void 0)return[o,this.get(o)]}indexOf(r){return wn(this,It).indexOf(r)}keyAt(r){return $f(wn(this,It),r)}from(r,o){const l=this.indexOf(r);if(l===-1)return;let c=l+o;return c<0&&(c=0),c>=this.size&&(c=this.size-1),this.at(c)}keyFrom(r,o){const l=this.indexOf(r);if(l===-1)return;let c=l+o;return c<0&&(c=0),c>=this.size&&(c=this.size-1),this.keyAt(c)}find(r,o){let l=0;for(const c of this){if(Reflect.apply(r,o,[c,l,this]))return c;l++}}findIndex(r,o){let l=0;for(const c of this){if(Reflect.apply(r,o,[c,l,this]))return l;l++}return-1}filter(r,o){const l=[];let c=0;for(const u of this)Reflect.apply(r,o,[u,c,this])&&l.push(u),c++;return new ua(l)}map(r,o){const l=[];let c=0;for(const u of this)l.push([u[0],Reflect.apply(r,o,[u,c,this])]),c++;return new ua(l)}reduce(...r){const[o,l]=r,c=r.length>1;if(!c&&this.size===0)throw new TypeError("Reduce of empty OrderedDict with no initial value");let u=0,d=l;for(const m of this)u===0&&!c?d=m:d=Reflect.apply(o,this,[d,m,u,this]),u++;return d}reduceRight(...r){const[o,l]=r,c=r.length>1;if(!c&&this.size===0)throw new TypeError("Reduce of empty OrderedDict with no initial value");let u=l;for(let d=this.size-1;d>=0;d--){const m=this.entryAt(d);d===this.size-1&&!c?u=m:u=Reflect.apply(o,this,[u,m,d,this])}return u}sort(r){if(typeof r!="function")throw new TypeError("OrderedDict.sort requires a compare function");const o=[...this.entries()].sort(r);this.clear();for(const[l,c]of o)this.set(l,c);return this}toSorted(r){if(typeof r!="function")throw new TypeError("OrderedDict.toSorted requires a compare function");const o=[...this.entries()].sort(r);return new ua(o)}toReversed(){const r=new ua;for(let o=this.size-1;o>=0;o--){const l=this.keyAt(o),c=this.get(l);r.set(l,c)}return r}toSpliced(...r){const o=[...this.entries()];return o.splice(...r),new ua(o)}slice(r,o){const l=new ua;for(const c of wn(this,It).slice(r,o))l.set(c,this.get(c));return l}every(r,o){let l=0;for(const c of this){if(!Reflect.apply(r,o,[c,l,this]))return!1;l++}return!0}some(r,o){let l=0;for(const c of this){if(Reflect.apply(r,o,[c,l,this]))return!0;l++}return!1}},It=new WeakMap,an(ua,"OrderedDict"),ua);function $f(t,n){if("at"in Array.prototype)return Array.prototype.at.call(t,n);const r=eS(t,n);return r===-1?void 0:t[r]}an($f,"at");function eS(t,n){const r=t.length,o=dg(n),l=o>=0?o:r+o;return l<0||l>=r?-1:l}an(eS,"toSafeIndex");function dg(t){return t!==t||t===0?0:Math.trunc(t)}an(dg,"toSafeInteger");function dM(t){const n=t+"CollectionProvider",[r,o]=pa(n),[l,c]=r(n);l.displayName=t+"CollectionStableContextProvider";const[u,d]=r(n);u.displayName=t+"CollectionStatefulContextProvider";const m=an(({state:D,...k})=>D?h.jsx(b,{...k,state:D}):h.jsx(v,{...k}),"CollectionProvider");m.displayName=n;const v=an(D=>{const k=A();return h.jsx(b,{...D,state:k})},"CollectionInit");v.displayName=t+"CollectionInit";const b=an(D=>{const{scope:k,children:_,state:L}=D,I=y.useRef(null),[Y,U]=y.useState(null),de=Ze(I,U),[me,ue]=L,X=y.useRef(new vf),le=y.useCallback(()=>{const Q=X.current;return aS(Q)||Q.sort(Lf),Q},[]);return y.useEffect(()=>{if(!Y)return;const Q=iS(()=>{ue(ce=>{const ee=ce.toSorted(Lf);return ee.some(([oe],Be)=>ce.keyAt(Be)!==oe)?ee:ce})});return Q.observe(Y,{childList:!0,subtree:!0}),()=>{Q.disconnect()}},[Y,ue]),h.jsx(l,{scope:k,collectionElementRef:de,collectionElementRefObject:I,getCollection:le,setCollection:ue,registryRef:X,children:h.jsx(u,{scope:k,collectionElement:Y,collection:me,children:_})})},"CollectionProviderImpl");b.displayName=t+"CollectionProviderImpl";const g=t+"CollectionSlot",x=Fi(g),S=y.forwardRef((D,k)=>{const{scope:_,children:L}=D,I=c(g,_),Y=Ze(k,I.collectionElementRef);return h.jsx(x,{ref:Y,children:L})});S.displayName=g;const C=t+"CollectionItemSlot",z="data-radix-collection-item",E=Fi(C),T=y.forwardRef((D,k)=>{const{scope:_,children:L,...I}=D,Y=y.useRef(null),U=c(C,_),{setCollection:de,registryRef:me}=U,ue=y.useRef(I);tS(ue.current,I)||(ue.current=I);const X=ue.current,le=y.useCallback(ee=>{const xe=me.current;ee?xe.set(ee,{...ue.current,element:ee}):Y.current&&xe.delete(Y.current)},[me]),Q=Ze(k,le,Y);$t(()=>{const ee=Y.current,xe=me.current;ee&&xe.has(ee)&&xe.set(ee,{...X,element:ee})},[X,me]);const ce=y.useRef(null);return y.useEffect(()=>{const ee=Y.current,xe=ce.current;((xe==null?void 0:xe.element)??null)===ee&&(!ee||(xe==null?void 0:xe.itemData)===X)||(ce.current=ee?{element:ee,itemData:X}:null,de(oe=>{const Be=new vf(oe);return xe&&xe.element!==ee&&Be.delete(xe.element),ee&&Be.set(ee,{...X,element:ee}),Be.sort(Lf)}))}),y.useEffect(()=>()=>{const ee=ce.current;ce.current=null,ee&&de(xe=>{if(!xe.has(ee.element))return xe;const oe=new vf(xe);return oe.delete(ee.element),oe})},[de]),h.jsx(E,{[z]:"",ref:Q,children:L})});T.displayName=C;function A(){return y.useState(new vf)}an(A,"useInitCollection");function R(D){const{collection:k}=d(t+"CollectionConsumer",D);return k}an(R,"useCollection");function M(D){const{getCollection:k}=c(t+"CollectionConsumer",D);return k}return an(M,"useGetCollection"),[{Provider:m,Slot:S,ItemSlot:T},{createCollectionScope:o,useCollection:R,useGetCollection:M,useInitCollection:A}]}an(dM,"createCollection");function tS(t,n){if(t===n)return!0;if(typeof t!="object"||typeof n!="object"||t==null||n==null)return!1;const r=Object.keys(t),o=Object.keys(n);if(r.length!==o.length)return!1;for(const l of r)if(!Object.prototype.hasOwnProperty.call(n,l)||t[l]!==n[l])return!1;return!0}an(tS,"shallowEqual");function nS(t,n){return!!(n.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_PRECEDING)}an(nS,"isElementPreceding");function aS(t){let n;for(const r of t.keys()){if(n){const o=n.compareDocumentPosition(r);if(!(o&Node.DOCUMENT_POSITION_DISCONNECTED)&&o&Node.DOCUMENT_POSITION_PRECEDING)return!1}n=r}return!0}an(aS,"isInDocumentOrder");function Lf(t,n){return!t[1].element||!n[1].element?0:nS(t[1].element,n[1].element)?-1:1}an(Lf,"sortByDocumentPosition");function iS(t){return new MutationObserver(r=>{for(const o of r)if(o.type==="childList"){t();return}})}an(iS,"getChildListObserver");var pM=Object.defineProperty,gl=(t,n)=>pM(t,"name",{value:n,configurable:!0}),rS=!!(typeof window<"u"&&window.document&&window.document.createElement);function je(t,n,{checkForDefaultPrevented:r=!0}={}){return gl(function(l){if(t==null||t(l),r===!1||!l||!l.defaultPrevented)return n==null?void 0:n(l)},"handleEvent")}gl(je,"composeEventHandlers");function hM(t){var n;if(!rS)throw new Error("Cannot access window outside of the DOM");return((n=t==null?void 0:t.ownerDocument)==null?void 0:n.defaultView)??window}gl(hM,"getOwnerWindow");function fm(t){if(!rS)throw new Error("Cannot access document outside of the DOM");return(t==null?void 0:t.ownerDocument)??document}gl(fm,"getOwnerDocument");function oS(t,n=!1){const{activeElement:r}=fm(t);if(!(r!=null&&r.nodeName))return null;if(sS(r)&&r.contentDocument)return oS(r.contentDocument.body,n);if(n){const o=r.getAttribute("aria-activedescendant");if(o){const l=fm(r).getElementById(o);if(l)return l}}return r}gl(oS,"getActiveElement");function sS(t){return t.tagName==="IFRAME"}gl(sS,"isFrame");var mM=Object.defineProperty,gM=(t,n)=>mM(t,"name",{value:n,configurable:!0}),Xx=Fo[" useEffectEvent ".trim().toString()],Fx=Fo[" useInsertionEffect ".trim().toString()];function lS(t){if(typeof Xx=="function")return Xx(t);const n=y.useRef(()=>{throw new Error("Cannot call an event handler while rendering.")});return typeof Fx=="function"?Fx(()=>{n.current=t}):$t(()=>{n.current=t}),y.useMemo(()=>((...r)=>{var o;return(o=n.current)==null?void 0:o.call(n,...r)}),[])}gM(lS,"useEffectEvent");var vM=Object.defineProperty,Vc=(t,n)=>vM(t,"name",{value:n,configurable:!0}),bM=Fo[" useInsertionEffect ".trim().toString()]||$t;function Gi({prop:t,defaultProp:n,onChange:r=Vc(()=>{},"onChange"),caller:o}){const[l,c,u]=cS({defaultProp:n,onChange:r}),d=t!==void 0,m=d?t:l,v=y.useCallback(b=>{var g;if(d){const x=uS(b)?b(t):b;x!==t&&((g=u.current)==null||g.call(u,x))}else c(b)},[d,t,c,u]);return[m,v]}Vc(Gi,"useControllableState");function cS({defaultProp:t,onChange:n}){const[r,o]=y.useState(t),l=y.useRef(r),c=y.useRef(n);return bM(()=>{c.current=n},[n]),y.useEffect(()=>{var u;l.current!==r&&((u=c.current)==null||u.call(c,r),l.current=r)},[r,l]),[r,o,c]}Vc(cS,"useUncontrolledState");function uS(t){return typeof t=="function"}Vc(uS,"isFunction");var Gx=Symbol("RADIX:SYNC_STATE");function xM(t,n,r,o){const{prop:l,defaultProp:c,onChange:u,caller:d}=n,m=l!==void 0,v=lS(u),b=[{...r,state:c}];o&&b.push(o);const[g,x]=y.useReducer((E,T)=>{if(T.type===Gx)return{...E,state:T.state};const A=t(E,T);return m&&!Object.is(A.state,E.state)&&v(A.state),A},...b),S=g.state,C=y.useRef(S);y.useEffect(()=>{C.current!==S&&(C.current=S,m||v(S))},[S,C,m]);const z=y.useMemo(()=>l!==void 0?{...g,state:l}:g,[g,l]);return y.useEffect(()=>{m&&!Object.is(l,g.state)&&x({type:Gx,state:l})},[l,g.state,m]),[z,x]}Vc(xM,"useControllableStateReducer");var yM=Object.defineProperty,qi=(t,n)=>yM(t,"name",{value:n,configurable:!0});function fS(t,n){return y.useReducer((r,o)=>n[r][o]??r,t)}qi(fS,"useStateMachine");var Yr=qi(t=>{const{present:n,children:r}=t,o=dS(n),l=typeof r=="function"?r({present:o.isPresent}):y.Children.only(r),c=pS(o.ref,hS(l));return typeof r=="function"||o.isPresent?y.cloneElement(l,{ref:c}):null},"Presence");function dS(t){const[n,r]=y.useState(),o=y.useRef(null),l=y.useRef(t),c=y.useRef("none"),u=y.useRef(void 0),d=t?"mounted":"unmounted",[m,v]=fS(d,{mounted:{UNMOUNT:"unmounted",ANIMATION_OUT:"unmountSuspended"},unmountSuspended:{MOUNT:"mounted",ANIMATION_END:"unmounted"},unmounted:{MOUNT:"mounted"}});return y.useEffect(()=>{m==="mounted"?(c.current=u.current??Ks(o.current),u.current=void 0):c.current="none"},[m]),$t(()=>{const b=o.current,g=l.current;if(g!==t){const S=c.current,C=Ks(b);t?(u.current=C,v("MOUNT")):C==="none"||(b==null?void 0:b.display)==="none"?v("UNMOUNT"):v(g&&S!==C?"ANIMATION_OUT":"UNMOUNT"),l.current=t}},[t,v]),$t(()=>{if(n){let b;const g=n.ownerDocument.defaultView??window,x=qi(C=>{const E=Ks(o.current).includes(CSS.escape(C.animationName));if(C.target===n&&E&&(v("ANIMATION_END"),!l.current)){const T=n.style.animationFillMode;n.style.animationFillMode="forwards",b=g.setTimeout(()=>{n.style.animationFillMode==="forwards"&&(n.style.animationFillMode=T)})}},"handleAnimationEnd"),S=qi(C=>{C.target===n&&(c.current=Ks(o.current))},"handleAnimationStart");return n.addEventListener("animationstart",S),n.addEventListener("animationcancel",x),n.addEventListener("animationend",x),()=>{g.clearTimeout(b),n.removeEventListener("animationstart",S),n.removeEventListener("animationcancel",x),n.removeEventListener("animationend",x)}}else v("ANIMATION_END")},[n,v]),{isPresent:["mounted","unmountSuspended"].includes(m),ref:y.useCallback(b=>{if(b){const g=getComputedStyle(b);o.current=g,u.current=Ks(g)}else o.current=null;r(b)},[])}}qi(dS,"usePresence");function dm(t,n){if(typeof t=="function")return t(n);t!=null&&(t.current=n)}qi(dm,"setRef");function pS(...t){const n=y.useRef(t);return n.current=t,y.useCallback(r=>{const o=n.current;let l=!1;const c=o.map(u=>{const d=dm(u,r);return!l&&typeof d=="function"&&(l=!0),d});if(l)return()=>{for(let u=0;u<c.length;u++){const d=c[u];typeof d=="function"?d():dm(o[u],null)}}},[])}qi(pS,"useStableComposedRefs");function Ks(t){return(t==null?void 0:t.animationName)||"none"}qi(Ks,"getAnimationName");function hS(t){var o,l;let n=(o=Object.getOwnPropertyDescriptor(t.props,"ref"))==null?void 0:o.get,r=n&&"isReactWarning"in n&&n.isReactWarning;return r?t.ref:(n=(l=Object.getOwnPropertyDescriptor(t,"ref"))==null?void 0:l.get,r=n&&"isReactWarning"in n&&n.isReactWarning,r?t.props.ref:t.props.ref||t.ref)}qi(hS,"getElementRef");var wM=Object.defineProperty,SM=(t,n)=>wM(t,"name",{value:n,configurable:!0}),CM=Fo[" useId ".trim().toString()]||(()=>{}),TM=0;function bi(t){const[n,r]=y.useState(CM());return $t(()=>{t||r(o=>o??String(TM++))},[t]),t||(n?`radix-${n}`:"")}SM(bi,"useId");var EM=Object.defineProperty,zM=(t,n)=>EM(t,"name",{value:n,configurable:!0}),MM={LTR:"ltr"},RM=y.createContext(void 0);function Bc(t){const n=y.useContext(RM);return t||n||MM.LTR}zM(Bc,"useDirection");var AM=Object.defineProperty,jM=(t,n)=>AM(t,"name",{value:n,configurable:!0}),qx=Fo[" useInsertionEffect ".trim().toString()];function Wn(t){const n=y.useRef(t);return typeof qx=="function"?qx(()=>{n.current=t}):$t(()=>{n.current=t}),y.useMemo(()=>((...r)=>{var o;return(o=n.current)==null?void 0:o.call(n,...r)}),[])}jM(Wn,"useCallbackRef");var NM=Object.defineProperty,dn=(t,n)=>NM(t,"name",{value:n,configurable:!0}),pm="dismissableLayer.update",OM="dismissableLayer.pointerDownOutside",kM="dismissableLayer.focusOutside",Kx,mS=y.createContext({layers:new Set,layersWithOutsidePointerEventsDisabled:new Set,branches:new Set,dismissableSurfaces:new Set}),pg=y.forwardRef(dn(function(n,r){const{disableOutsidePointerEvents:o=!1,deferPointerDownOutside:l=!1,onEscapeKeyDown:c,onPointerDownOutside:u,onFocusOutside:d,onInteractOutside:m,onDismiss:v,...b}=n,g=y.useContext(mS),[x,S]=y.useState(null),C=(x==null?void 0:x.ownerDocument)??(globalThis==null?void 0:globalThis.document),[,z]=y.useState({}),E=Ze(r,S),T=Array.from(g.layers),[A]=[...g.layersWithOutsidePointerEventsDisabled].slice(-1),R=A?T.indexOf(A):-1,M=x?T.indexOf(x):-1,N=g.layersWithOutsidePointerEventsDisabled.size>0,D=M>=R,k=y.useRef(!1),_=gS(U=>{u==null||u(U),m==null||m(U),U.defaultPrevented||v==null||v()},{ownerDocument:C,deferPointerDownOutside:l,isDeferredPointerDownOutsideRef:k,dismissableSurfaces:g.dismissableSurfaces,shouldHandlePointerDownOutside:y.useCallback(U=>{if(!(U instanceof Node))return!1;const de=[...g.branches].some(me=>me.contains(U));return D&&!de},[g.branches,D])}),L=vS(U=>{if(l&&k.current)return;const de=U.target;[...g.branches].some(ue=>ue.contains(de))||(d==null||d(U),m==null||m(U),U.defaultPrevented||v==null||v())},C),I=x?M===T.length-1:!1,Y=Wn(U=>{U.key==="Escape"&&(c==null||c(U),!U.defaultPrevented&&v&&(U.preventDefault(),v()))});return y.useEffect(()=>{if(I)return C.addEventListener("keydown",Y,{capture:!0}),()=>C.removeEventListener("keydown",Y,{capture:!0})},[C,I,Y]),y.useEffect(()=>{if(x)return o&&(g.layersWithOutsidePointerEventsDisabled.size===0&&(Kx=C.body.style.pointerEvents,C.body.style.pointerEvents="none"),g.layersWithOutsidePointerEventsDisabled.add(x)),g.layers.add(x),hm(),()=>{o&&(g.layersWithOutsidePointerEventsDisabled.delete(x),g.layersWithOutsidePointerEventsDisabled.size===0&&(C.body.style.pointerEvents=Kx))}},[x,C,o,g]),y.useEffect(()=>()=>{x&&(g.layers.delete(x),g.layersWithOutsidePointerEventsDisabled.delete(x),hm())},[x,g]),y.useEffect(()=>{const U=dn(()=>z({}),"handleUpdate");return document.addEventListener(pm,U),()=>document.removeEventListener(pm,U)},[]),h.jsx(et.div,{...b,ref:E,style:{pointerEvents:N?D?"auto":"none":void 0,...n.style},onFocusCapture:je(n.onFocusCapture,L.onFocusCapture),onBlurCapture:je(n.onBlurCapture,L.onBlurCapture),onPointerDownCapture:je(n.onPointerDownCapture,_.onPointerDownCapture)})},"DismissableLayer"));function DM(){const t=y.useContext(mS),[n,r]=y.useState(null);return y.useEffect(()=>{if(n)return t.dismissableSurfaces.add(n),()=>{t.dismissableSurfaces.delete(n)}},[n,t.dismissableSurfaces]),r}dn(DM,"useDismissableLayerSurface");var _M=dn(()=>!0,"IS_TRUE");function gS(t,n){const{ownerDocument:r=globalThis==null?void 0:globalThis.document,deferPointerDownOutside:o=!1,isDeferredPointerDownOutsideRef:l,dismissableSurfaces:c,shouldHandlePointerDownOutside:u=_M}=n,d=Wn(t),m=y.useRef(!1),v=y.useRef(!1),b=y.useRef(new Map),g=y.useRef(()=>{});return y.useEffect(()=>{function x(){v.current=!1,l.current=!1,b.current.clear()}dn(x,"resetOutsideInteraction");function S(){return Array.from(b.current.values()).some(Boolean)}dn(S,"isOutsideInteractionIntercepted");function C(R){if(!v.current)return;const M=R.target;M instanceof Node&&[...c].some(D=>D.contains(M))||b.current.set(R.type,!0),R.type==="click"&&window.setTimeout(()=>{v.current&&g.current()},0)}dn(C,"handleInteractionCapture");function z(R){v.current&&b.current.set(R.type,!1)}dn(z,"handleInteractionBubble");const E=dn(R=>{if(R.target&&!m.current){let M=function(){r.removeEventListener("click",g.current);const D=S();x(),D||hg(OM,d,N,{discrete:!0})};if(dn(M,"handleAndDispatchPointerDownOutsideEvent"),!u(R.target)){r.removeEventListener("click",g.current),x(),m.current=!1;return}const N={originalEvent:R};v.current=!0,l.current=o&&R.button===0,b.current.clear(),!o||R.button!==0?M():(r.removeEventListener("click",g.current),g.current=M,r.addEventListener("click",g.current,{once:!0}))}else r.removeEventListener("click",g.current),x();m.current=!1},"handlePointerDown"),T=["pointerup","mousedown","mouseup","touchstart","touchend","click"];for(const R of T)r.addEventListener(R,C,!0),r.addEventListener(R,z);const A=window.setTimeout(()=>{r.addEventListener("pointerdown",E)},0);return()=>{window.clearTimeout(A),r.removeEventListener("pointerdown",E),r.removeEventListener("click",g.current);for(const R of T)r.removeEventListener(R,C,!0),r.removeEventListener(R,z)}},[r,d,o,l,c,u]),{onPointerDownCapture:dn(()=>m.current=!0,"onPointerDownCapture")}}dn(gS,"usePointerDownOutside");function vS(t,n=globalThis==null?void 0:globalThis.document){const r=Wn(t),o=y.useRef(!1);return y.useEffect(()=>{const l=dn(c=>{c.target&&!o.current&&hg(kM,r,{originalEvent:c},{discrete:!1})},"handleFocus");return n.addEventListener("focusin",l),()=>n.removeEventListener("focusin",l)},[n,r]),{onFocusCapture:dn(()=>o.current=!0,"onFocusCapture"),onBlurCapture:dn(()=>o.current=!1,"onBlurCapture")}}dn(vS,"useFocusOutside");function hm(){const t=new CustomEvent(pm);document.dispatchEvent(t)}dn(hm,"dispatchUpdate");function hg(t,n,r,{discrete:o}){const l=r.originalEvent.target,c=new CustomEvent(t,{bubbles:!1,cancelable:!0,detail:r});n&&l.addEventListener(t,n,{once:!0}),o?fg(l,c):l.dispatchEvent(c)}dn(hg,"handleAndDispatchCustomEvent");var $M=Object.defineProperty,Zt=(t,n)=>$M(t,"name",{value:n,configurable:!0}),Th="focusScope.autoFocusOnMount",Eh="focusScope.autoFocusOnUnmount",Wx={bubbles:!1,cancelable:!0},bS=y.forwardRef(Zt(function(n,r){const{loop:o=!1,trapped:l=!1,branches:c,onMountAutoFocus:u,onUnmountAutoFocus:d,...m}=n,[v,b]=y.useState(null),g=Wn(u),x=Wn(d),S=y.useRef(null),C=Ze(r,b),z=y.useRef(c);y.useEffect(()=>{z.current=c});const E=y.useCallback(R=>{var M;return R?v!=null&&v.contains(R)?!0:!!((M=z.current)!=null&&M.some(N=>N.contains(R))):!1},[v]),T=y.useRef({paused:!1,pause(){this.paused=!0},resume(){this.paused=!1}}).current;y.useEffect(()=>{if(l){let R=function(k){if(T.paused||!v)return;const _=k.target;E(_)?S.current=_:Bi(S.current,{select:!0})},M=function(k){if(T.paused||!v)return;const _=k.relatedTarget;_!==null&&(E(_)||Bi(S.current,{select:!0}))},N=function(k){if(document.activeElement===document.body)for(const L of k)L.removedNodes.length>0&&Bi(v)};Zt(R,"handleFocusIn"),Zt(M,"handleFocusOut"),Zt(N,"handleMutations"),document.addEventListener("focusin",R),document.addEventListener("focusout",M);const D=new MutationObserver(N);return v&&D.observe(v,{childList:!0,subtree:!0}),()=>{document.removeEventListener("focusin",R),document.removeEventListener("focusout",M),D.disconnect()}}},[l,v,T.paused,E]),y.useEffect(()=>{if(v){Zx.add(T);const R=document.activeElement;if(!v.contains(R)){const N=new CustomEvent(Th,Wx);v.addEventListener(Th,g),v.dispatchEvent(N),N.defaultPrevented||(SS(MS(gg(v)),{select:!0}),document.activeElement===R&&Bi(v))}return()=>{v.removeEventListener(Th,g);const N=v.ownerDocument,D=CustomEvent;setTimeout(()=>{const k=new D(Eh,Wx);v.addEventListener(Eh,x),v.dispatchEvent(k),k.defaultPrevented||Bi(R??N.body,{select:!0}),v.removeEventListener(Eh,x),Zx.remove(T)},0)}}},[v,g,x,T]);const A=y.useCallback(R=>{if(!o&&!l||T.paused)return;const M=R.key==="Tab"&&!R.altKey&&!R.ctrlKey&&!R.metaKey,N=document.activeElement;if(M&&N){const D=R.currentTarget,[k,_]=CS(D);k&&_?!R.shiftKey&&N===_?(R.preventDefault(),o&&Bi(k,{select:!0})):R.shiftKey&&N===k&&(R.preventDefault(),o&&Bi(_,{select:!0})):N===D&&R.preventDefault()}},[o,l,T.paused]);return h.jsx(et.div,{tabIndex:-1,...m,ref:C,onKeyDown:A})},"FocusScope")),xS=y.createContext(null);function yS({registry:t,children:n}){return t?h.jsx(xS.Provider,{value:t,children:n}):n}Zt(yS,"FocusScopeBranchProvider");function wS(){const[t,n]=y.useState([]),r=y.useMemo(()=>({add:Zt(o=>n(l=>l.includes(o)?l:[...l,o]),"add"),remove:Zt(o=>n(l=>l.filter(c=>c!==o)),"remove")}),[]);return{nodes:t,registry:r}}Zt(wS,"useFocusScopeBranchRegistry");function mg(t){const n=y.useContext(xS);y.useEffect(()=>{if(!(!t||!n))return n.add(t),()=>n.remove(t)},[t,n])}Zt(mg,"useFocusScopeBranch");function SS(t,{select:n=!1}={}){const r=document.activeElement;for(const o of t)if(Bi(o,{select:n}),document.activeElement!==r)return}Zt(SS,"focusFirst");function CS(t){const n=gg(t),r=mm(n,t),o=mm(n.reverse(),t);return[r,o]}Zt(CS,"getTabbableEdges");function gg(t){const n=[],o=t.ownerDocument.createTreeWalker(t,NodeFilter.SHOW_ELEMENT,{acceptNode:Zt(l=>{const c=l.tagName==="INPUT"&&l.type==="hidden";return l.disabled||l.hidden||c?NodeFilter.FILTER_SKIP:l.tabIndex>=0?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP},"acceptNode")});for(;o.nextNode();)n.push(o.currentNode);return n}Zt(gg,"getTabbableCandidates");function mm(t,n){const r=typeof n.checkVisibility=="function"&&n.checkVisibility({checkVisibilityCSS:!0});for(const o of t)if(!(r?!o.checkVisibility({checkVisibilityCSS:!0}):TS(o,{upTo:n})))return o}Zt(mm,"findVisible");function TS(t,{upTo:n}){if(getComputedStyle(t).visibility==="hidden")return!0;for(;t;){if(n!==void 0&&t===n)return!1;if(getComputedStyle(t).display==="none")return!0;t=t.parentElement}return!1}Zt(TS,"isHidden");function ES(t){return t.tagName==="INPUT"&&typeof t.select=="function"}Zt(ES,"isSelectableInput");function Bi(t,{select:n=!1}={}){if(t&&t.focus){const o=(t.ownerDocument??document).activeElement;t.focus({preventScroll:!0}),t!==o&&ES(t)&&n&&t.select()}}Zt(Bi,"focus");var Zx=zS();function zS(){let t=[];return{add(n){const r=t[0];n!==r&&(r==null||r.pause()),t=gm(t,n),t.unshift(n)},remove(n){var r;t=gm(t,n),(r=t[0])==null||r.resume()}}}Zt(zS,"createFocusScopesStack");function gm(t,n){const r=[...t],o=r.indexOf(n);return o!==-1&&r.splice(o,1),r}Zt(gm,"arrayRemove");function MS(t){return t.filter(n=>n.tagName!=="A")}Zt(MS,"removeLinks");var LM=Object.defineProperty,PM=(t,n)=>LM(t,"name",{value:n,configurable:!0}),vg=y.forwardRef(PM(function(n,r){var m;const{container:o,...l}=n,[c,u]=y.useState(!1);$t(()=>u(!0),[]);const d=o||c&&((m=globalThis==null?void 0:globalThis.document)==null?void 0:m.body);return d?ml.createPortal(h.jsx(et.div,{...l,ref:r}),d):null},"Portal")),IM=Object.defineProperty,bg=(t,n)=>IM(t,"name",{value:n,configurable:!0}),bf=0,di=null;function HM(t){return Sd(),t.children}bg(HM,"FocusGuards");function Sd(){y.useEffect(()=>{di||(di={start:vm(),end:vm()});const{start:t,end:n}=di;return document.body.firstElementChild!==t&&document.body.insertAdjacentElement("afterbegin",t),document.body.lastElementChild!==n&&document.body.insertAdjacentElement("beforeend",n),bf++,()=>{bf===1&&(di==null||di.start.remove(),di==null||di.end.remove(),di=null),bf=Math.max(0,bf-1)}},[])}bg(Sd,"useFocusGuards");function vm(){const t=document.createElement("span");return t.setAttribute("data-radix-focus-guard",""),t.tabIndex=0,t.style.outline="none",t.style.opacity="0",t.style.position="fixed",t.style.pointerEvents="none",t}bg(vm,"createFocusGuard");var mi=function(){return mi=Object.assign||function(n){for(var r,o=1,l=arguments.length;o<l;o++){r=arguments[o];for(var c in r)Object.prototype.hasOwnProperty.call(r,c)&&(n[c]=r[c])}return n},mi.apply(this,arguments)};function RS(t,n){var r={};for(var o in t)Object.prototype.hasOwnProperty.call(t,o)&&n.indexOf(o)<0&&(r[o]=t[o]);if(t!=null&&typeof Object.getOwnPropertySymbols=="function")for(var l=0,o=Object.getOwnPropertySymbols(t);l<o.length;l++)n.indexOf(o[l])<0&&Object.prototype.propertyIsEnumerable.call(t,o[l])&&(r[o[l]]=t[o[l]]);return r}function VM(t,n,r){if(r||arguments.length===2)for(var o=0,l=n.length,c;o<l;o++)(c||!(o in n))&&(c||(c=Array.prototype.slice.call(n,0,o)),c[o]=n[o]);return t.concat(c||Array.prototype.slice.call(n))}var Pf="right-scroll-bar-position",If="width-before-scroll-bar",BM="with-scroll-bars-hidden",UM="--removed-body-scroll-bar-size";function zh(t,n){return typeof t=="function"?t(n):t&&(t.current=n),t}function YM(t,n){var r=y.useState(function(){return{value:t,callback:n,facade:{get current(){return r.value},set current(o){var l=r.value;l!==o&&(r.value=o,r.callback(o,l))}}}})[0];return r.callback=n,r.facade}var XM=typeof window<"u"?y.useLayoutEffect:y.useEffect,Qx=new WeakMap;function FM(t,n){var r=YM(null,function(o){return t.forEach(function(l){return zh(l,o)})});return XM(function(){var o=Qx.get(r);if(o){var l=new Set(o),c=new Set(t),u=r.current;l.forEach(function(d){c.has(d)||zh(d,null)}),c.forEach(function(d){l.has(d)||zh(d,u)})}Qx.set(r,t)},[t]),r}function GM(t){return t}function qM(t,n){n===void 0&&(n=GM);var r=[],o=!1,l={read:function(){if(o)throw new Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");return r.length?r[r.length-1]:t},useMedium:function(c){var u=n(c,o);return r.push(u),function(){r=r.filter(function(d){return d!==u})}},assignSyncMedium:function(c){for(o=!0;r.length;){var u=r;r=[],u.forEach(c)}r={push:function(d){return c(d)},filter:function(){return r}}},assignMedium:function(c){o=!0;var u=[];if(r.length){var d=r;r=[],d.forEach(c),u=r}var m=function(){var b=u;u=[],b.forEach(c)},v=function(){return Promise.resolve().then(m)};v(),r={push:function(b){u.push(b),v()},filter:function(b){return u=u.filter(b),r}}}};return l}function KM(t){t===void 0&&(t={});var n=qM(null);return n.options=mi({async:!0,ssr:!1},t),n}var AS=function(t){var n=t.sideCar,r=RS(t,["sideCar"]);if(!n)throw new Error("Sidecar: please provide `sideCar` property to import the right car");var o=n.read();if(!o)throw new Error("Sidecar medium not found");return y.createElement(o,mi({},r))};AS.isSideCarExport=!0;function WM(t,n){return t.useMedium(n),AS}var jS=KM(),Mh=function(){},Cd=y.forwardRef(function(t,n){var r=y.useRef(null),o=y.useState({onScrollCapture:Mh,onWheelCapture:Mh,onTouchMoveCapture:Mh}),l=o[0],c=o[1],u=t.forwardProps,d=t.children,m=t.className,v=t.removeScrollBar,b=t.enabled,g=t.shards,x=t.sideCar,S=t.noRelative,C=t.noIsolation,z=t.inert,E=t.allowPinchZoom,T=t.as,A=T===void 0?"div":T,R=t.gapMode,M=RS(t,["forwardProps","children","className","removeScrollBar","enabled","shards","sideCar","noRelative","noIsolation","inert","allowPinchZoom","as","gapMode"]),N=x,D=FM([r,n]),k=mi(mi({},M),l);return y.createElement(y.Fragment,null,b&&y.createElement(N,{sideCar:jS,removeScrollBar:v,shards:g,noRelative:S,noIsolation:C,inert:z,setCallbacks:c,allowPinchZoom:!!E,lockRef:r,gapMode:R}),u?y.cloneElement(y.Children.only(d),mi(mi({},k),{ref:D})):y.createElement(A,mi({},k,{className:m,ref:D}),d))});Cd.defaultProps={enabled:!0,removeScrollBar:!0,inert:!1};Cd.classNames={fullWidth:If,zeroRight:Pf};var ZM=function(){if(typeof __webpack_nonce__<"u")return __webpack_nonce__};function QM(){if(!document)return null;var t=document.createElement("style");t.type="text/css";var n=ZM();return n&&t.setAttribute("nonce",n),t}function JM(t,n){t.styleSheet?t.styleSheet.cssText=n:t.appendChild(document.createTextNode(n))}function eR(t){var n=document.head||document.getElementsByTagName("head")[0];n.appendChild(t)}var tR=function(){var t=0,n=null;return{add:function(r){t==0&&(n=QM())&&(JM(n,r),eR(n)),t++},remove:function(){t--,!t&&n&&(n.parentNode&&n.parentNode.removeChild(n),n=null)}}},nR=function(){var t=tR();return function(n,r){y.useEffect(function(){return t.add(n),function(){t.remove()}},[n&&r])}},NS=function(){var t=nR(),n=function(r){var o=r.styles,l=r.dynamic;return t(o,l),null};return n},aR={left:0,top:0,right:0,gap:0},Rh=function(t){return parseInt(t||"",10)||0},iR=function(t){var n=window.getComputedStyle(document.body),r=n[t==="padding"?"paddingLeft":"marginLeft"],o=n[t==="padding"?"paddingTop":"marginTop"],l=n[t==="padding"?"paddingRight":"marginRight"];return[Rh(r),Rh(o),Rh(l)]},rR=function(t){if(t===void 0&&(t="margin"),typeof window>"u")return aR;var n=iR(t),r=document.documentElement.clientWidth,o=window.innerWidth;return{left:n[0],top:n[1],right:n[2],gap:Math.max(0,o-r+n[2]-n[0])}},oR=NS(),sl="data-scroll-locked",sR=function(t,n,r,o){var l=t.left,c=t.top,u=t.right,d=t.gap;return r===void 0&&(r="margin"),`
  .`.concat(BM,` {
   overflow: hidden `).concat(o,`;
   padding-right: `).concat(d,"px ").concat(o,`;
  }
  body[`).concat(sl,`] {
    overflow: hidden `).concat(o,`;
    overscroll-behavior: contain;
    `).concat([n&&"position: relative ".concat(o,";"),r==="margin"&&`
    padding-left: `.concat(l,`px;
    padding-top: `).concat(c,`px;
    padding-right: `).concat(u,`px;
    margin-left:0;
    margin-top:0;
    margin-right: `).concat(d,"px ").concat(o,`;
    `),r==="padding"&&"padding-right: ".concat(d,"px ").concat(o,";")].filter(Boolean).join(""),`
  }
  
  .`).concat(Pf,` {
    right: `).concat(d,"px ").concat(o,`;
  }
  
  .`).concat(If,` {
    margin-right: `).concat(d,"px ").concat(o,`;
  }
  
  .`).concat(Pf," .").concat(Pf,` {
    right: 0 `).concat(o,`;
  }
  
  .`).concat(If," .").concat(If,` {
    margin-right: 0 `).concat(o,`;
  }
  
  body[`).concat(sl,`] {
    `).concat(UM,": ").concat(d,`px;
  }
`)},Jx=function(){var t=parseInt(document.body.getAttribute(sl)||"0",10);return isFinite(t)?t:0},lR=function(){y.useEffect(function(){return document.body.setAttribute(sl,(Jx()+1).toString()),function(){var t=Jx()-1;t<=0?document.body.removeAttribute(sl):document.body.setAttribute(sl,t.toString())}},[])},cR=function(t){var n=t.noRelative,r=t.noImportant,o=t.gapMode,l=o===void 0?"margin":o;lR();var c=y.useMemo(function(){return rR(l)},[l]);return y.createElement(oR,{styles:sR(c,!n,l,r?"":"!important")})},bm=!1;if(typeof window<"u")try{var xf=Object.defineProperty({},"passive",{get:function(){return bm=!0,!0}});window.addEventListener("test",xf,xf),window.removeEventListener("test",xf,xf)}catch{bm=!1}var Fs=bm?{passive:!1}:!1,uR=function(t){return t.tagName==="TEXTAREA"},OS=function(t,n){if(!(t instanceof Element))return!1;var r=window.getComputedStyle(t);return r[n]!=="hidden"&&!(r.overflowY===r.overflowX&&!uR(t)&&r[n]==="visible")},fR=function(t){return OS(t,"overflowY")},dR=function(t){return OS(t,"overflowX")},ey=function(t,n){var r=n.ownerDocument,o=n;do{typeof ShadowRoot<"u"&&o instanceof ShadowRoot&&(o=o.host);var l=kS(t,o);if(l){var c=DS(t,o),u=c[1],d=c[2];if(u>d)return!0}o=o.parentNode}while(o&&o!==r.body);return!1},pR=function(t){var n=t.scrollTop,r=t.scrollHeight,o=t.clientHeight;return[n,r,o]},hR=function(t){var n=t.scrollLeft,r=t.scrollWidth,o=t.clientWidth;return[n,r,o]},kS=function(t,n){return t==="v"?fR(n):dR(n)},DS=function(t,n){return t==="v"?pR(n):hR(n)},mR=function(t,n){return t==="h"&&n==="rtl"?-1:1},gR=function(t,n,r,o,l){var c=mR(t,window.getComputedStyle(n).direction),u=c*o,d=r.target,m=n.contains(d),v=!1,b=u>0,g=0,x=0;do{if(!d)break;var S=DS(t,d),C=S[0],z=S[1],E=S[2],T=z-E-c*C;(C||T)&&kS(t,d)&&(g+=T,x+=C);var A=d.parentNode;d=A&&A.nodeType===Node.DOCUMENT_FRAGMENT_NODE?A.host:A}while(!m&&d!==document.body||m&&(n.contains(d)||n===d));return(b&&Math.abs(g)<1||!b&&Math.abs(x)<1)&&(v=!0),v},yf=function(t){return"changedTouches"in t?[t.changedTouches[0].clientX,t.changedTouches[0].clientY]:[0,0]},ty=function(t){return[t.deltaX,t.deltaY]},ny=function(t){return t&&"current"in t?t.current:t},vR=function(t,n){return t[0]===n[0]&&t[1]===n[1]},bR=function(t){return`
  .block-interactivity-`.concat(t,` {pointer-events: none;}
  .allow-interactivity-`).concat(t,` {pointer-events: all;}
`)},xR=0,Gs=[];function yR(t){var n=y.useRef([]),r=y.useRef([0,0]),o=y.useRef(),l=y.useState(xR++)[0],c=y.useState(NS)[0],u=y.useRef(t);y.useEffect(function(){u.current=t},[t]),y.useEffect(function(){if(t.inert){document.body.classList.add("block-interactivity-".concat(l));var z=VM([t.lockRef.current],(t.shards||[]).map(ny),!0).filter(Boolean);return z.forEach(function(E){return E.classList.add("allow-interactivity-".concat(l))}),function(){document.body.classList.remove("block-interactivity-".concat(l)),z.forEach(function(E){return E.classList.remove("allow-interactivity-".concat(l))})}}},[t.inert,t.lockRef.current,t.shards]);var d=y.useCallback(function(z,E){if("touches"in z&&z.touches.length===2||z.type==="wheel"&&z.ctrlKey)return!u.current.allowPinchZoom;var T=yf(z),A=r.current,R="deltaX"in z?z.deltaX:A[0]-T[0],M="deltaY"in z?z.deltaY:A[1]-T[1],N,D=z.target,k=Math.abs(R)>Math.abs(M)?"h":"v";if("touches"in z&&k==="h"&&D.type==="range")return!1;var _=window.getSelection(),L=_&&_.anchorNode,I=L?L===D||L.contains(D):!1;if(I)return!1;var Y=ey(k,D);if(!Y)return!0;if(Y?N=k:(N=k==="v"?"h":"v",Y=ey(k,D)),!Y)return!1;if(!o.current&&"changedTouches"in z&&(R||M)&&(o.current=N),!N)return!0;var U=o.current||N;return gR(U,E,z,U==="h"?R:M)},[]),m=y.useCallback(function(z){var E=z;if(!(!Gs.length||Gs[Gs.length-1]!==c)){var T="deltaY"in E?ty(E):yf(E),A=n.current.filter(function(N){return N.name===E.type&&(N.target===E.target||E.target===N.shadowParent)&&vR(N.delta,T)})[0];if(A&&A.should){E.cancelable&&E.preventDefault();return}if(!A){var R=(u.current.shards||[]).map(ny).filter(Boolean).filter(function(N){return N.contains(E.target)}),M=R.length>0?d(E,R[0]):!u.current.noIsolation;M&&E.cancelable&&E.preventDefault()}}},[]),v=y.useCallback(function(z,E,T,A){var R={name:z,delta:E,target:T,should:A,shadowParent:wR(T)};n.current.push(R),setTimeout(function(){n.current=n.current.filter(function(M){return M!==R})},1)},[]),b=y.useCallback(function(z){r.current=yf(z),o.current=void 0},[]),g=y.useCallback(function(z){v(z.type,ty(z),z.target,d(z,t.lockRef.current))},[]),x=y.useCallback(function(z){v(z.type,yf(z),z.target,d(z,t.lockRef.current))},[]);y.useEffect(function(){return Gs.push(c),t.setCallbacks({onScrollCapture:g,onWheelCapture:g,onTouchMoveCapture:x}),document.addEventListener("wheel",m,Fs),document.addEventListener("touchmove",m,Fs),document.addEventListener("touchstart",b,Fs),function(){Gs=Gs.filter(function(z){return z!==c}),document.removeEventListener("wheel",m,Fs),document.removeEventListener("touchmove",m,Fs),document.removeEventListener("touchstart",b,Fs)}},[]);var S=t.removeScrollBar,C=t.inert;return y.createElement(y.Fragment,null,C?y.createElement(c,{styles:bR(l)}):null,S?y.createElement(cR,{noRelative:t.noRelative,gapMode:t.gapMode}):null)}function wR(t){for(var n=null;t!==null;)t instanceof ShadowRoot&&(n=t.host,t=t.host),t=t.parentNode;return n}const SR=WM(jS,yR);var xg=y.forwardRef(function(t,n){return y.createElement(Cd,mi({},t,{ref:n,sideCar:SR}))});xg.classNames=Cd.classNames;var CR=function(t){if(typeof document>"u")return null;var n=Array.isArray(t)?t[0]:t;return n.ownerDocument.body},qs=new WeakMap,wf=new WeakMap,Sf={},Ah=0,_S=function(t){return t&&(t.host||_S(t.parentNode))},TR=function(t,n){return n.map(function(r){if(t.contains(r))return r;var o=_S(r);return o&&t.contains(o)?o:(console.error("aria-hidden",r,"in not contained inside",t,". Doing nothing"),null)}).filter(function(r){return!!r})},ER=function(t,n,r,o){var l=TR(n,Array.isArray(t)?t:[t]);Sf[r]||(Sf[r]=new WeakMap);var c=Sf[r],u=[],d=new Set,m=new Set(l),v=function(g){!g||d.has(g)||(d.add(g),v(g.parentNode))};l.forEach(v);var b=function(g){!g||m.has(g)||Array.prototype.forEach.call(g.children,function(x){if(d.has(x))b(x);else try{var S=x.getAttribute(o),C=S!==null&&S!=="false",z=(qs.get(x)||0)+1,E=(c.get(x)||0)+1;qs.set(x,z),c.set(x,E),u.push(x),z===1&&C&&wf.set(x,!0),E===1&&x.setAttribute(r,"true"),C||x.setAttribute(o,"true")}catch(T){console.error("aria-hidden: cannot operate on ",x,T)}})};return b(n),d.clear(),Ah++,function(){u.forEach(function(g){var x=qs.get(g)-1,S=c.get(g)-1;qs.set(g,x),c.set(g,S),x||(wf.has(g)||g.removeAttribute(o),wf.delete(g)),S||g.removeAttribute(r)}),Ah--,Ah||(qs=new WeakMap,qs=new WeakMap,wf=new WeakMap,Sf={})}},$S=function(t,n,r){r===void 0&&(r="data-aria-hidden");var o=Array.from(Array.isArray(t)?t:[t]),l=CR(t);return l?(o.push.apply(o,Array.from(l.querySelectorAll("[aria-live], script"))),ER(o,l,r,"aria-hidden")):function(){return null}},zR=Object.defineProperty,MR=(t,n)=>zR(t,"name",{value:n,configurable:!0});function Td(t){const[n,r]=y.useState(void 0);return $t(()=>{if(t){r({width:t.offsetWidth,height:t.offsetHeight});let o=0;const l=new ResizeObserver(c=>{if(!Array.isArray(c)||!c.length)return;const u=c[0];window.cancelAnimationFrame(o),o=window.requestAnimationFrame(()=>{let d,m;if("borderBoxSize"in u){const v=u.borderBoxSize,b=Array.isArray(v)?v[0]:v;d=b.inlineSize,m=b.blockSize}else d=t.offsetWidth,m=t.offsetHeight;r({width:d,height:m})})});return l.observe(t,{box:"border-box"}),()=>{window.cancelAnimationFrame(o),l.unobserve(t)}}else r(void 0)},[t]),n}MR(Td,"useSize");const RR=["top","right","bottom","left"],Ir=Math.min,Ui=Math.max,Jf=Math.round,Cf=Math.floor,Yi=t=>({x:t,y:t}),AR={left:"right",right:"left",bottom:"top",top:"bottom"};function LS(t,n,r){return Ui(t,Ir(n,r))}function Ki(t,n){return typeof t=="function"?t(n):t}function Hr(t){return t.split("-")[0]}function vl(t){return t.split("-")[1]}function yg(t){return t==="x"?"y":"x"}function wg(t){return t==="y"?"height":"width"}function gi(t){const n=t[0];return n==="t"||n==="b"?"y":"x"}function Sg(t){return yg(gi(t))}function jR(t,n,r){r===void 0&&(r=!1);const o=vl(t),l=Sg(t),c=wg(l);let u=l==="x"?o===(r?"end":"start")?"right":"left":o==="start"?"bottom":"top";return n.reference[c]>n.floating[c]&&(u=ed(u)),[u,ed(u)]}function NR(t){const n=ed(t);return[xm(t),n,xm(n)]}function xm(t){return t.includes("start")?t.replace("start","end"):t.replace("end","start")}const ay=["left","right"],iy=["right","left"],OR=["top","bottom"],kR=["bottom","top"];function DR(t,n,r){switch(t){case"top":case"bottom":return r?n?iy:ay:n?ay:iy;case"left":case"right":return n?OR:kR;default:return[]}}function _R(t,n,r,o){const l=vl(t);let c=DR(Hr(t),r==="start",o);return l&&(c=c.map(u=>u+"-"+l),n&&(c=c.concat(c.map(xm)))),c}function ed(t){const n=Hr(t);return AR[n]+t.slice(n.length)}function $R(t){var n,r,o,l;return{top:(n=t.top)!=null?n:0,right:(r=t.right)!=null?r:0,bottom:(o=t.bottom)!=null?o:0,left:(l=t.left)!=null?l:0}}function PS(t){return typeof t!="number"?$R(t):{top:t,right:t,bottom:t,left:t}}function td(t){const{x:n,y:r,width:o,height:l}=t;return{width:o,height:l,top:r,left:n,right:n+o,bottom:r+l,x:n,y:r}}function ry(t,n,r){let{reference:o,floating:l}=t;const c=gi(n),u=Sg(n),d=wg(u),m=Hr(n),v=c==="y",b=o.x+o.width/2-l.width/2,g=o.y+o.height/2-l.height/2,x=o[d]/2-l[d]/2;let S;switch(m){case"top":S={x:b,y:o.y-l.height};break;case"bottom":S={x:b,y:o.y+o.height};break;case"right":S={x:o.x+o.width,y:g};break;case"left":S={x:o.x-l.width,y:g};break;default:S={x:o.x,y:o.y}}const C=vl(n);return C&&(S[u]+=x*(C==="end"?1:-1)*(r&&v?-1:1)),S}async function LR(t,n){var r;n===void 0&&(n={});const{x:o,y:l,platform:c,rects:u,elements:d,strategy:m}=t,{boundary:v="clippingAncestors",rootBoundary:b="viewport",elementContext:g="floating",altBoundary:x=!1,padding:S=0}=Ki(n,t),C=PS(S),E=d[x?g==="floating"?"reference":"floating":g],T=td(await c.getClippingRect({element:(r=await(c.isElement==null?void 0:c.isElement(E)))==null||r?E:E.contextElement||await(c.getDocumentElement==null?void 0:c.getDocumentElement(d.floating)),boundary:v,rootBoundary:b,strategy:m})),A=g==="floating"?{x:o,y:l,width:u.floating.width,height:u.floating.height}:u.reference,R=await(c.getOffsetParent==null?void 0:c.getOffsetParent(d.floating)),M=await(c.isElement==null?void 0:c.isElement(R))&&await(c.getScale==null?void 0:c.getScale(R))||{x:1,y:1},N=td(c.convertOffsetParentRelativeRectToViewportRelativeRect?await c.convertOffsetParentRelativeRectToViewportRelativeRect({elements:d,rect:A,offsetParent:R,strategy:m}):A);return{top:(T.top-N.top+C.top)/M.y,bottom:(N.bottom-T.bottom+C.bottom)/M.y,left:(T.left-N.left+C.left)/M.x,right:(N.right-T.right+C.right)/M.x}}const PR=50,IR=async(t,n,r)=>{const{placement:o="bottom",strategy:l="absolute",middleware:c=[],platform:u}=r,d=u.detectOverflow?u:{...u,detectOverflow:LR},m=await(u.isRTL==null?void 0:u.isRTL(n));let v=await u.getElementRects({reference:t,floating:n,strategy:l}),{x:b,y:g}=ry(v,o,m),x=o,S=0;const C={};for(let z=0;z<c.length;z++){const E=c[z];if(!E)continue;const{name:T,fn:A}=E,{x:R,y:M,data:N,reset:D}=await A({x:b,y:g,initialPlacement:o,placement:x,strategy:l,middlewareData:C,rects:v,platform:d,elements:{reference:t,floating:n}});b=R??b,g=M??g,C[T]={...C[T],...N},D&&S<PR&&(S++,typeof D=="object"&&(D.placement&&(x=D.placement),D.rects&&(v=D.rects===!0?await u.getElementRects({reference:t,floating:n,strategy:l}):D.rects),{x:b,y:g}=ry(v,x,m)),z=-1)}return{x:b,y:g,placement:x,strategy:l,middlewareData:C}},HR=t=>({name:"arrow",options:t,async fn(n){const{x:r,y:o,placement:l,rects:c,platform:u,elements:d,middlewareData:m}=n,{element:v,padding:b=0}=Ki(t,n)||{};if(v==null)return{};const g=PS(b),x={x:r,y:o},S=Sg(l),C=wg(S),z=await u.getDimensions(v),E=S==="y",T=E?"top":"left",A=E?"bottom":"right",R=E?"clientHeight":"clientWidth",M=c.reference[C]+c.reference[S]-x[S]-c.floating[C],N=x[S]-c.reference[S],D=await(u.getOffsetParent==null?void 0:u.getOffsetParent(v));let k=D?D[R]:0;(!k||!await(u.isElement==null?void 0:u.isElement(D)))&&(k=d.floating[R]||c.floating[C]);const _=M/2-N/2,L=k/2-z[C]/2-1,I=Ir(g[T],L),Y=Ir(g[A],L),U=k-z[C]-Y,de=k/2-z[C]/2+_,me=LS(I,de,U),ue=!m.arrow&&vl(l)!=null&&de!==me&&c.reference[C]/2-(de<I?I:Y)-z[C]/2<0,X=ue?de<I?de-I:de-U:0;return{[S]:x[S]+X,data:{[S]:me,centerOffset:de-me-X,...ue&&{alignmentOffset:X}},reset:ue}}}),VR=function(t){return t===void 0&&(t={}),{name:"flip",options:t,async fn(n){var r,o;const{placement:l,middlewareData:c,rects:u,initialPlacement:d,platform:m,elements:v}=n,{mainAxis:b=!0,crossAxis:g=!0,fallbackPlacements:x,fallbackStrategy:S="bestFit",fallbackAxisSideDirection:C="none",flipAlignment:z=!0,...E}=Ki(t,n);if((r=c.arrow)!=null&&r.alignmentOffset)return{};const T=Hr(l),A=gi(d),R=Hr(d)===d,M=await(m.isRTL==null?void 0:m.isRTL(v.floating)),N=x||(R||!z?[ed(d)]:NR(d)),D=C!=="none";!x&&D&&N.push(..._R(d,z,C,M));const k=[d,...N],_=await m.detectOverflow(n,E),L=[];let I=((o=c.flip)==null?void 0:o.overflows)||[];if(b&&L.push(_[T]),g){const me=jR(l,u,M);L.push(_[me[0]],_[me[1]])}if(I=[...I,{placement:l,overflows:L}],!L.every(me=>me<=0)){var Y,U;const me=(((Y=c.flip)==null?void 0:Y.index)||0)+1,ue=k[me];if(ue&&(!(g==="alignment"?A!==gi(ue):!1)||I.every(Q=>gi(Q.placement)===A?Q.overflows[0]>0:!0)))return{data:{index:me,overflows:I},reset:{placement:ue}};let X=(U=I.filter(le=>le.overflows[0]<=0).sort((le,Q)=>le.overflows[1]-Q.overflows[1])[0])==null?void 0:U.placement;if(!X)switch(S){case"bestFit":{var de;const le=(de=I.filter(Q=>{if(D){const ce=gi(Q.placement);return ce===A||ce==="y"}return!0}).map(Q=>[Q.placement,Q.overflows.filter(ce=>ce>0).reduce((ce,ee)=>ce+ee,0)]).sort((Q,ce)=>Q[1]-ce[1])[0])==null?void 0:de[0];le&&(X=le);break}case"initialPlacement":X=d;break}if(l!==X)return{reset:{placement:X}}}return{}}}};function oy(t,n){return{top:t.top-n.height,right:t.right-n.width,bottom:t.bottom-n.height,left:t.left-n.width}}function sy(t){return RR.some(n=>t[n]>=0)}const BR=function(t){return t===void 0&&(t={}),{name:"hide",options:t,async fn(n){const{rects:r,platform:o}=n,{strategy:l="referenceHidden",...c}=Ki(t,n);switch(l){case"referenceHidden":{const u=await o.detectOverflow(n,{...c,elementContext:"reference"}),d=oy(u,r.reference);return{data:{referenceHiddenOffsets:d,referenceHidden:sy(d)}}}case"escaped":{const u=await o.detectOverflow(n,{...c,altBoundary:!0}),d=oy(u,r.floating);return{data:{escapedOffsets:d,escaped:sy(d)}}}default:return{}}}}},IS=new Set(["left","top"]);async function UR(t,n){const{placement:r,platform:o,elements:l}=t,c=await(o.isRTL==null?void 0:o.isRTL(l.floating)),u=Hr(r),d=vl(r),m=gi(r)==="y",v=IS.has(u)?-1:1,b=c&&m?-1:1,g=Ki(n,t);let{mainAxis:x,crossAxis:S,alignmentAxis:C}=typeof g=="number"?{mainAxis:g,crossAxis:0,alignmentAxis:null}:{mainAxis:g.mainAxis||0,crossAxis:g.crossAxis||0,alignmentAxis:g.alignmentAxis};return d&&typeof C=="number"&&(S=d==="end"?C*-1:C),m?{x:S*b,y:x*v}:{x:x*v,y:S*b}}const YR=function(t){return t===void 0&&(t=0),{name:"offset",options:t,async fn(n){var r,o;const{x:l,y:c,placement:u,middlewareData:d}=n,m=await UR(n,t);return u===((r=d.offset)==null?void 0:r.placement)&&(o=d.arrow)!=null&&o.alignmentOffset?{}:{x:l+m.x,y:c+m.y,data:{...m,placement:u}}}}},XR=function(t){return t===void 0&&(t={}),{name:"shift",options:t,async fn(n){const{x:r,y:o,placement:l,platform:c}=n,{mainAxis:u=!0,crossAxis:d=!1,limiter:m={fn:A=>{let{x:R,y:M}=A;return{x:R,y:M}}},...v}=Ki(t,n),b={x:r,y:o},g=await c.detectOverflow(n,v),x=gi(l),S=yg(x);let C=b[S],z=b[x];const E=(A,R)=>LS(R+g[A==="y"?"top":"left"],R,R-g[A==="y"?"bottom":"right"]);u&&(C=E(S,C)),d&&(z=E(x,z));const T=m.fn({...n,[S]:C,[x]:z});return{...T,data:{x:T.x-r,y:T.y-o,enabled:{[S]:u,[x]:d}}}}}},FR=function(t){return t===void 0&&(t={}),{options:t,fn(n){var r,o;const{x:l,y:c,placement:u,rects:d,middlewareData:m}=n,{offset:v=0,mainAxis:b=!0,crossAxis:g=!0}=Ki(t,n),x={x:l,y:c},S=gi(u),C=yg(S);let z=x[C],E=x[S];const T=Ki(v,n),A=typeof T=="number"?{mainAxis:T,crossAxis:0}:{mainAxis:(r=T.mainAxis)!=null?r:0,crossAxis:(o=T.crossAxis)!=null?o:0};if(b){const N=C==="y"?"height":"width",D=d.reference[C]-d.floating[N]+A.mainAxis,k=d.reference[C]+d.reference[N]-A.mainAxis;z<D?z=D:z>k&&(z=k)}if(g){var R,M;const N=C==="y"?"width":"height",D=IS.has(Hr(u)),k=d.reference[S]-d.floating[N]+(D&&((R=m.offset)==null?void 0:R[S])||0)+(D?0:A.crossAxis),_=d.reference[S]+d.reference[N]+(D?0:((M=m.offset)==null?void 0:M[S])||0)-(D?A.crossAxis:0);E<k?E=k:E>_&&(E=_)}return{[C]:z,[S]:E}}}},GR=function(t){return t===void 0&&(t={}),{name:"size",options:t,async fn(n){const{placement:r,rects:o,platform:l,elements:c}=n,{apply:u=()=>{},...d}=Ki(t,n),m=await l.detectOverflow(n,d),v=Hr(r),b=vl(r),g=gi(r)==="y",{width:x,height:S}=o.floating;let C,z;v==="top"||v==="bottom"?(C=v,z=b===(await(l.isRTL==null?void 0:l.isRTL(c.floating))?"start":"end")?"left":"right"):(z=v,C=b==="end"?"top":"bottom");const E=S-m.top-m.bottom,T=x-m.left-m.right,A=Ir(S-m[C],E),R=Ir(x-m[z],T),M=n.middlewareData.shift,N=!M;let D=A,k=R;M!=null&&M.enabled.x&&(k=T),M!=null&&M.enabled.y&&(D=E),N&&!b&&(g?k=x-2*Ui(m.left,m.right):D=S-2*Ui(m.top,m.bottom)),await u({...n,availableWidth:k,availableHeight:D});const _=await l.getDimensions(c.floating);return x!==_.width||S!==_.height?{reset:{rects:!0}}:{}}}};function Ed(){return typeof window<"u"}function bl(t){return HS(t)?(t.nodeName||"").toLowerCase():"#document"}function Kn(t){var n;return(t==null||(n=t.ownerDocument)==null?void 0:n.defaultView)||window}function Wi(t){var n;return(n=(HS(t)?t.ownerDocument:t.document)||window.document)==null?void 0:n.documentElement}function HS(t){return Ed()?t instanceof Node||t instanceof Kn(t).Node:!1}function xi(t){return Ed()?t instanceof Element||t instanceof Kn(t).Element:!1}function Xr(t){return Ed()?t instanceof HTMLElement||t instanceof Kn(t).HTMLElement:!1}function ly(t){return!Ed()||typeof ShadowRoot>"u"?!1:t instanceof ShadowRoot||t instanceof Kn(t).ShadowRoot}function zd(t){const{overflow:n,overflowX:r,overflowY:o,display:l}=yi(t);return/auto|scroll|overlay|hidden|clip/.test(n+o+r)&&l!=="inline"&&l!=="contents"}function qR(t){return/^(table|td|th)$/.test(bl(t))}function Md(t){try{if(t.matches(":popover-open"))return!0}catch{}try{return t.matches(":modal")}catch{return!1}}const KR=/transform|translate|scale|rotate|perspective|filter/,WR=/paint|layout|strict|content/,jo=t=>!!t&&t!=="none";let jh;function Cg(t){const n=xi(t)?yi(t):t;return jo(n.transform)||jo(n.translate)||jo(n.scale)||jo(n.rotate)||jo(n.perspective)||!Tg()&&(jo(n.backdropFilter)||jo(n.filter))||KR.test(n.willChange||"")||WR.test(n.contain||"")}function ZR(t){let n=Uo(t);for(;Xr(n)&&!Mc(n);){if(Cg(n))return n;if(Md(n))return null;n=Uo(n)}return null}function Tg(){return jh==null&&(jh=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),jh}function Mc(t){return/^(html|body|#document)$/.test(bl(t))}function yi(t){return Kn(t).getComputedStyle(t)}function Rd(t){return xi(t)?{scrollLeft:t.scrollLeft,scrollTop:t.scrollTop}:{scrollLeft:t.scrollX,scrollTop:t.scrollY}}function Uo(t){if(bl(t)==="html")return t;const n=t.assignedSlot||t.parentNode||ly(t)&&t.host||Wi(t);return ly(n)?n.host:n}function VS(t){const n=Uo(t);return Mc(n)?(t.ownerDocument||t).body:Xr(n)&&zd(n)?n:VS(n)}function Rc(t,n,r){var o;n===void 0&&(n=[]),r===void 0&&(r=!0);const l=VS(t),c=l===((o=t.ownerDocument)==null?void 0:o.body),u=Kn(l);if(c){const d=ym(u);return n.concat(u,u.visualViewport||[],zd(l)?l:[],d&&r?Rc(d):[])}else return n.concat(l,Rc(l,[],r))}function ym(t){return t.parent&&Object.getPrototypeOf(t.parent)?t.frameElement:null}function BS(t){const n=yi(t);let r=parseFloat(n.width)||0,o=parseFloat(n.height)||0;const l=Xr(t),c=l?t.offsetWidth:r,u=l?t.offsetHeight:o,d=Jf(r)!==c||Jf(o)!==u;return d&&(r=c,o=u),{width:r,height:o,$:d}}function Eg(t){return xi(t)?t:t.contextElement}function ll(t){const n=Eg(t);if(!Xr(n))return Yi(1);const r=n.getBoundingClientRect(),{width:o,height:l,$:c}=BS(n);let u=(c?Jf(r.width):r.width)/o,d=(c?Jf(r.height):r.height)/l;return(!u||!Number.isFinite(u))&&(u=1),(!d||!Number.isFinite(d))&&(d=1),{x:u,y:d}}const QR=Yi(0);function US(t){const n=Kn(t);return!Tg()||!n.visualViewport?QR:{x:n.visualViewport.offsetLeft,y:n.visualViewport.offsetTop}}function JR(t,n,r){return n===void 0&&(n=!1),!!r&&n&&r===Kn(t)}function Yo(t,n,r,o){n===void 0&&(n=!1),r===void 0&&(r=!1);const l=t.getBoundingClientRect(),c=Eg(t);let u=Yi(1);n&&(o?xi(o)&&(u=ll(o)):u=ll(t));const d=JR(c,r,o)?US(c):Yi(0);let m=(l.left+d.x)/u.x,v=(l.top+d.y)/u.y,b=l.width/u.x,g=l.height/u.y;if(c&&o){const x=Kn(c),S=xi(o)?Kn(o):o;let C=x,z=ym(C);for(;z&&S!==C;){const E=ll(z),T=z.getBoundingClientRect(),A=yi(z),R=T.left+(z.clientLeft+parseFloat(A.paddingLeft))*E.x,M=T.top+(z.clientTop+parseFloat(A.paddingTop))*E.y;m*=E.x,v*=E.y,b*=E.x,g*=E.y,m+=R,v+=M,C=Kn(z),z=ym(C)}}return td({width:b,height:g,x:m,y:v})}function Ad(t,n){const r=Rd(t).scrollLeft;return n?n.left+r:Yo(Wi(t)).left+r}function YS(t,n){const r=t.getBoundingClientRect(),o=r.left+n.scrollLeft-Ad(t,r),l=r.top+n.scrollTop;return{x:o,y:l}}function eA(t){let{elements:n,rect:r,offsetParent:o,strategy:l}=t;const c=l==="fixed",u=Wi(o),d=n?Md(n.floating):!1;if(o===u||d&&c)return r;let m={scrollLeft:0,scrollTop:0},v=Yi(1);const b=Yi(0),g=Xr(o);if((g||!c)&&((bl(o)!=="body"||zd(u))&&(m=Rd(o)),g)){const S=Yo(o);v=ll(o),b.x=S.x+o.clientLeft,b.y=S.y+o.clientTop}const x=u&&!g&&!c?YS(u,m):Yi(0);return{width:r.width*v.x,height:r.height*v.y,x:r.x*v.x-m.scrollLeft*v.x+b.x+x.x,y:r.y*v.y-m.scrollTop*v.y+b.y+x.y}}function tA(t){return t.getClientRects?Array.from(t.getClientRects()):[]}function nA(t){const n=Rd(t),r=t.ownerDocument.body,o=Ui(t.scrollWidth,t.clientWidth,r.scrollWidth,r.clientWidth),l=Ui(t.scrollHeight,t.clientHeight,r.scrollHeight,r.clientHeight);let c=-n.scrollLeft+Ad(t);const u=-n.scrollTop;return yi(r).direction==="rtl"&&(c+=Ui(t.clientWidth,r.clientWidth)-o),{width:o,height:l,x:c,y:u}}const aA=25;function iA(t,n,r){r===void 0&&(r="viewport");const o=r==="layoutViewport",l=Kn(t),c=Wi(t),u=l.visualViewport;let d=c.clientWidth,m=c.clientHeight,v=0,b=0;if(u){const x=!Tg()||n==="fixed";o?x||(v=-u.offsetLeft,b=-u.offsetTop):(d=u.width,m=u.height,x&&(v=u.offsetLeft,b=u.offsetTop))}if(Ad(c)<=0){const x=c.ownerDocument,S=x.body,C=getComputedStyle(S),z=x.compatMode==="CSS1Compat"&&parseFloat(C.marginLeft)+parseFloat(C.marginRight)||0,E=Math.abs(c.clientWidth-S.clientWidth-z),T=getComputedStyle(c).scrollbarGutter==="stable both-edges"?E/2:E;T<=aA&&(d-=T)}return{width:d,height:m,x:v,y:b}}function rA(t,n){const r=Yo(t,!0,n==="fixed"),o=r.top+t.clientTop,l=r.left+t.clientLeft,c=ll(t),u=t.clientWidth*c.x,d=t.clientHeight*c.y,m=l*c.x,v=o*c.y;return{width:u,height:d,x:m,y:v}}function cy(t,n,r){let o;if(n==="viewport"||n==="layoutViewport")o=iA(t,r,n);else if(n==="document")o=nA(Wi(t));else if(xi(n))o=rA(n,r);else{const l=US(t);o={x:n.x-l.x,y:n.y-l.y,width:n.width,height:n.height}}return td(o)}function oA(t,n){const r=n.get(t);if(r)return r;let o=Rc(t,[],!1).filter(d=>xi(d)&&bl(d)!=="body"),l=null;const c=yi(t).position==="fixed";let u=c?Uo(t):t;for(;xi(u)&&!Mc(u);){const d=yi(u),m=Cg(u),v=l?l.position:c?"fixed":"";!m&&(v==="fixed"||v==="absolute"&&d.position==="static")?o=o.filter(g=>g!==u):l=d,u=Uo(u)}return n.set(t,o),o}function sA(t){let{element:n,boundary:r,rootBoundary:o,strategy:l}=t;const u=[...r==="clippingAncestors"?Md(n)?[]:oA(n,this._c):[].concat(r),o],d=cy(n,u[0],l);let m=d.top,v=d.right,b=d.bottom,g=d.left;for(let x=1;x<u.length;x++){const S=cy(n,u[x],l);m=Ui(S.top,m),v=Ir(S.right,v),b=Ir(S.bottom,b),g=Ui(S.left,g)}return{width:v-g,height:b-m,x:g,y:m}}function lA(t){const{width:n,height:r}=BS(t);return{width:n,height:r}}function cA(t,n,r){const o=Xr(n),l=Wi(n),c=r==="fixed",u=Yo(t,!0,c,n);let d={scrollLeft:0,scrollTop:0};const m=Yi(0);if((o||!c)&&((bl(n)!=="body"||zd(l))&&(d=Rd(n)),o)){const x=Yo(n,!0,c,n);m.x=x.x+n.clientLeft,m.y=x.y+n.clientTop}!o&&l&&(m.x=Ad(l));const v=l&&!o&&!c?YS(l,d):Yi(0),b=u.left+d.scrollLeft-m.x-v.x,g=u.top+d.scrollTop-m.y-v.y;return{x:b,y:g,width:u.width,height:u.height}}function Nh(t){return yi(t).position==="static"}function uy(t,n){if(!Xr(t)||yi(t).position==="fixed")return null;if(n)return n(t);let r=t.offsetParent;return Wi(t)===r&&(r=r.ownerDocument.body),r}function XS(t,n){const r=Kn(t);if(Md(t))return r;if(!Xr(t)){let l=Uo(t);for(;l&&!Mc(l);){if(xi(l)&&!Nh(l))return l;l=Uo(l)}return r}let o=uy(t,n);for(;o&&qR(o)&&Nh(o);)o=uy(o,n);return o&&Mc(o)&&Nh(o)&&!Cg(o)?r:o||ZR(t)||r}const uA=async function(t){const n=this.getOffsetParent||XS,r=this.getDimensions,o=await r(t.floating);return{reference:cA(t.reference,await n(t.floating),t.strategy),floating:{x:0,y:0,width:o.width,height:o.height}}};function fA(t){return yi(t).direction==="rtl"}const dA={convertOffsetParentRelativeRectToViewportRelativeRect:eA,getDocumentElement:Wi,getClippingRect:sA,getOffsetParent:XS,getElementRects:uA,getClientRects:tA,getDimensions:lA,getScale:ll,isElement:xi,isRTL:fA};function FS(t,n){return t.x===n.x&&t.y===n.y&&t.width===n.width&&t.height===n.height}function pA(t,n,r){let o=null,l;const c=Wi(t);function u(){var b;clearTimeout(l),(b=o)==null||b.disconnect(),o=null}function d(b,g){b===void 0&&(b=!1),g===void 0&&(g=1),u();const x=t.getBoundingClientRect(),{left:S,top:C,width:z,height:E}=x;if(b||n(),!z||!E)return;const T=Cf(C),A=Cf(c.clientWidth-(S+z)),R=Cf(c.clientHeight-(C+E)),M=Cf(S),D={rootMargin:-T+"px "+-A+"px "+-R+"px "+-M+"px",threshold:Ui(0,Ir(1,g))||1};let k=!0;function _(L){const I=L[0].intersectionRatio;if(!FS(x,t.getBoundingClientRect()))return d();if(I!==g){if(!k)return d();I?d(!1,I):l=setTimeout(()=>{d(!1,1e-7)},1e3)}k=!1}try{o=new IntersectionObserver(_,{...D,root:c.ownerDocument})}catch{o=new IntersectionObserver(_,D)}o.observe(t)}const m=Kn(t),v=()=>d(r);return m.addEventListener("resize",v),d(!0),()=>{m.removeEventListener("resize",v),u()}}function hA(t,n,r,o){o===void 0&&(o={});const{ancestorScroll:l=!0,ancestorResize:c=!0,elementResize:u=typeof ResizeObserver=="function",layoutShift:d=typeof IntersectionObserver=="function",animationFrame:m=!1}=o,v=Eg(t),b=l||c?[...v?Rc(v):[],...n?Rc(n):[]]:[];b.forEach(T=>{l&&T.addEventListener("scroll",r),c&&T.addEventListener("resize",r)});const g=v&&d?pA(v,r,c):null;let x=-1,S=null;u&&(S=new ResizeObserver(T=>{let[A]=T;A&&A.target===v&&S&&n&&(S.unobserve(n),cancelAnimationFrame(x),x=requestAnimationFrame(()=>{var R;(R=S)==null||R.observe(n)})),r()}),v&&!m&&S.observe(v),n&&S.observe(n));let C,z=m?Yo(t):null;m&&E();function E(){const T=Yo(t);z&&!FS(z,T)&&r(),z=T,C=requestAnimationFrame(E)}return r(),()=>{var T;b.forEach(A=>{l&&A.removeEventListener("scroll",r),c&&A.removeEventListener("resize",r)}),g==null||g(),(T=S)==null||T.disconnect(),S=null,m&&cancelAnimationFrame(C)}}const mA=YR,gA=XR,vA=VR,bA=GR,xA=BR,fy=HR,yA=FR,wA=(t,n,r)=>{const o=new Map,l=r??{},c={...dA,...l.platform,_c:o};return IR(t,n,{...l,platform:c})};var SA=typeof document<"u",CA=function(){},Hf=SA?y.useLayoutEffect:CA;function nd(t,n){if(t===n)return!0;if(typeof t!=typeof n)return!1;if(typeof t=="function"&&t.toString()===n.toString())return!0;let r,o,l;if(t&&n&&typeof t=="object"){if(Array.isArray(t)){if(r=t.length,r!==n.length)return!1;for(o=r;o--!==0;)if(!nd(t[o],n[o]))return!1;return!0}if(l=Object.keys(t),r=l.length,r!==Object.keys(n).length)return!1;for(o=r;o--!==0;)if(!{}.hasOwnProperty.call(n,l[o]))return!1;for(o=r;o--!==0;){const c=l[o];if(!(c==="_owner"&&t.$$typeof)&&!nd(t[c],n[c]))return!1}return!0}return t!==t&&n!==n}function GS(t){return typeof window>"u"?1:(t.ownerDocument.defaultView||window).devicePixelRatio||1}function dy(t,n){const r=GS(t);return Math.round(n*r)/r}function Oh(t){const n=y.useRef(t);return Hf(()=>{n.current=t}),n}function TA(t){t===void 0&&(t={});const{placement:n="bottom",strategy:r="absolute",middleware:o=[],platform:l,elements:{reference:c,floating:u}={},transform:d=!0,whileElementsMounted:m,open:v}=t,[b,g]=y.useState({x:0,y:0,strategy:r,placement:n,middlewareData:{},isPositioned:!1}),[x,S]=y.useState(o);nd(x,o)||S(o);const[C,z]=y.useState(null),[E,T]=y.useState(null),A=y.useCallback(Q=>{Q!==D.current&&(D.current=Q,z(Q))},[]),R=y.useCallback(Q=>{Q!==k.current&&(k.current=Q,T(Q))},[]),M=c||C,N=u||E,D=y.useRef(null),k=y.useRef(null),_=y.useRef(b),L=m!=null,I=Oh(m),Y=Oh(l),U=Oh(v),de=y.useCallback(()=>{if(!D.current||!k.current)return;const Q={placement:n,strategy:r,middleware:x};Y.current&&(Q.platform=Y.current),wA(D.current,k.current,Q).then(ce=>{const ee={...ce,isPositioned:U.current!==!1};me.current&&!nd(_.current,ee)&&(_.current=ee,ml.flushSync(()=>{g(ee)}))})},[x,n,r,Y,U]);Hf(()=>{v===!1&&_.current.isPositioned&&(_.current.isPositioned=!1,g(Q=>({...Q,isPositioned:!1})))},[v]);const me=y.useRef(!1);Hf(()=>(me.current=!0,()=>{me.current=!1}),[]),Hf(()=>{if(M&&(D.current=M),N&&(k.current=N),M&&N){if(I.current)return I.current(M,N,de);de()}},[M,N,de,I,L]);const ue=y.useMemo(()=>({reference:D,floating:k,setReference:A,setFloating:R}),[A,R]),X=y.useMemo(()=>({reference:M,floating:N}),[M,N]),le=y.useMemo(()=>{const Q={position:r,left:0,top:0};if(!X.floating)return Q;const ce=dy(X.floating,b.x),ee=dy(X.floating,b.y);return d?{...Q,transform:"translate("+ce+"px, "+ee+"px)",...GS(X.floating)>=1.5&&{willChange:"transform"}}:{position:r,left:ce,top:ee}},[r,d,X.floating,b.x,b.y]);return y.useMemo(()=>({...b,update:de,refs:ue,elements:X,floatingStyles:le}),[b,de,ue,X,le])}const EA=t=>{function n(r){return{}.hasOwnProperty.call(r,"current")}return{name:"arrow",options:t,fn(r){const{element:o,padding:l}=typeof t=="function"?t(r):t;return o&&n(o)?o.current!=null?fy({element:o.current,padding:l}).fn(r):{}:o?fy({element:o,padding:l}).fn(r):{}}}},zA=(t,n)=>{const r=mA(t);return{name:r.name,fn:r.fn,options:[t,n]}},MA=(t,n)=>{const r=gA(t);return{name:r.name,fn:r.fn,options:[t,n]}},RA=(t,n)=>({fn:yA(t).fn,options:[t,n]}),AA=(t,n)=>{const r=vA(t);return{name:r.name,fn:r.fn,options:[t,n]}},jA=(t,n)=>{const r=bA(t);return{name:r.name,fn:r.fn,options:[t,n]}},NA=(t,n)=>{const r=xA(t);return{name:r.name,fn:r.fn,options:[t,n]}},OA=(t,n)=>{const r=EA(t);return{name:r.name,fn:r.fn,options:[t,n]}};var kA=Object.defineProperty,DA=(t,n)=>kA(t,"name",{value:n,configurable:!0}),_A=y.forwardRef(DA(function(n,r){const{children:o,width:l=10,height:c=5,...u}=n;return h.jsx(et.svg,{...u,ref:r,width:l,height:c,viewBox:"0 0 30 10",preserveAspectRatio:"none",children:n.asChild?o:h.jsx("polygon",{points:"0,0 30,0 15,10"})})},"Arrow")),$A=Object.defineProperty,Xi=(t,n)=>$A(t,"name",{value:n,configurable:!0}),py={Partial:"partial"},hy={Optimized:"optimized",Always:"always"},qS="Popper",[KS,xl]=pa(qS),[LA,WS]=KS(qS),jd=Xi(t=>{const{__scopePopper:n,children:r}=t,[o,l]=y.useState(null),[c,u]=y.useState(void 0);return h.jsx(LA,{scope:n,anchor:o,onAnchorChange:l,placementState:c,setPlacementState:u,children:r})},"Popper"),PA="PopperAnchor",zg=y.forwardRef(Xi(function(n,r){const{__scopePopper:o,virtualRef:l,...c}=n,u=WS(PA,o),d=y.useRef(null),m=u.onAnchorChange,v=y.useCallback(z=>{d.current=z,z&&m(z)},[m]),b=Ze(r,v),g=y.useRef(null);y.useEffect(()=>{if(!l)return;const z=g.current;g.current=l.current,z!==g.current&&m(g.current)});const x=u.placementState&&Nd(u.placementState),S=x==null?void 0:x[0],C=x==null?void 0:x[1];return l?null:h.jsx(et.div,{"data-radix-popper-side":S,"data-radix-popper-align":C,...c,ref:b})},"PopperAnchor")),ZS="PopperContent",[IA,HA]=KS(ZS),Mg=y.forwardRef(Xi(function(n,r){var Me,se,ve,be,ye,Se,F;const{__scopePopper:o,side:l="bottom",sideOffset:c=0,align:u="center",alignOffset:d=0,arrowPadding:m=0,avoidCollisions:v=!0,collisionBoundary:b=[],collisionPadding:g=0,sticky:x=py.Partial,hideWhenDetached:S=!1,updatePositionStrategy:C=hy.Optimized,onPlaced:z,...E}=n,T=WS(ZS,o),[A,R]=y.useState(null),M=Ze(r,R),[N,D]=y.useState(null),k=Td(N),_=(k==null?void 0:k.width)??0,L=(k==null?void 0:k.height)??0,I=l+(u!=="center"?"-"+u:""),Y=typeof g=="number"?g:{top:0,right:0,bottom:0,left:0,...g},U=Array.isArray(b)?b:[b],de=U.length>0,me={padding:Y,boundary:U.filter(QS),altBoundary:de},{refs:ue,floatingStyles:X,placement:le,isPositioned:Q,middlewareData:ce}=TA({strategy:"fixed",placement:I,whileElementsMounted:Xi((...ne)=>hA(...ne,{animationFrame:C===hy.Always}),"whileElementsMounted"),elements:{reference:T.anchor},middleware:[zA({mainAxis:c+L,alignmentAxis:d}),v&&MA({mainAxis:!0,crossAxis:!1,...x===py.Partial?{limiter:RA()}:{},...me}),v&&AA({...me}),jA({...me,apply:Xi(({elements:ne,rects:ze,availableWidth:Ne,availableHeight:St})=>{const{width:Mt,height:Rt}=ze.reference,ut=ne.floating.style;ut.setProperty("--radix-popper-available-width",`${Ne}px`),ut.setProperty("--radix-popper-available-height",`${St}px`),ut.setProperty("--radix-popper-anchor-width",`${Mt}px`),ut.setProperty("--radix-popper-anchor-height",`${Rt}px`)},"apply")}),N&&OA({element:N,padding:m}),YA({arrowWidth:_,arrowHeight:L}),S&&NA(de?{strategy:"referenceHidden",...me}:{strategy:"referenceHidden",padding:me.padding,altBoundary:me.altBoundary})]}),ee=T.setPlacementState;$t(()=>(ee(le),()=>{ee(void 0)}),[le,ee]);const[xe,oe]=Nd(le),Be=Wn(z);$t(()=>{Q&&(Be==null||Be())},[Q,Be]);const O=(Me=ce.arrow)==null?void 0:Me.x,Z=(se=ce.arrow)==null?void 0:se.y,J=((ve=ce.arrow)==null?void 0:ve.centerOffset)!==0,[re,Ce]=y.useState();return $t(()=>{A&&Ce(window.getComputedStyle(A).zIndex)},[A]),h.jsx("div",{ref:ue.setFloating,"data-radix-popper-content-wrapper":"",style:{...X,transform:Q?X.transform:"translate(0, -200%)",minWidth:"max-content",zIndex:re,"--radix-popper-transform-origin":[(be=ce.transformOrigin)==null?void 0:be.x,(ye=ce.transformOrigin)==null?void 0:ye.y].join(" "),...((Se=ce.hide)==null?void 0:Se.referenceHidden)&&{visibility:"hidden",pointerEvents:"none"}},dir:n.dir,children:h.jsx(IA,{scope:o,placedSide:xe,placedAlign:oe,onArrowChange:D,arrowX:O,arrowY:Z,shouldHideArrow:J,children:h.jsx(et.div,{"data-side":xe,"data-align":oe,...E,ref:M,style:{...E.style,animation:Q?(F=E.style)==null?void 0:F.animation:"none"}})})})},"PopperContent")),VA="PopperArrow",BA={top:"bottom",right:"left",bottom:"top",left:"right"},UA=y.forwardRef(Xi(function(n,r){const{__scopePopper:o,...l}=n,c=HA(VA,o),u=BA[c.placedSide];return h.jsx("span",{ref:c.onArrowChange,style:{position:"absolute",left:c.arrowX,top:c.arrowY,[u]:0,transformOrigin:{top:"",right:"0 0",bottom:"center 0",left:"100% 0"}[c.placedSide],transform:{top:"translateY(100%)",right:"translateY(50%) rotate(90deg) translateX(-50%)",bottom:"rotate(180deg)",left:"translateY(50%) rotate(-90deg) translateX(50%)"}[c.placedSide],visibility:c.shouldHideArrow?"hidden":void 0},children:h.jsx(_A,{...l,ref:r,style:{...l.style,display:"block"}})})},"PopperArrow"));function QS(t){return t!==null}Xi(QS,"isNotNull");var YA=Xi(t=>({name:"transformOrigin",options:t,fn(n){var E,T,A;const{placement:r,rects:o,middlewareData:l}=n,u=((E=l.arrow)==null?void 0:E.centerOffset)!==0,d=u?0:t.arrowWidth,m=u?0:t.arrowHeight,[v,b]=Nd(r),g={start:"0%",center:"50%",end:"100%"}[b],x=(((T=l.arrow)==null?void 0:T.x)??0)+d/2,S=(((A=l.arrow)==null?void 0:A.y)??0)+m/2;let C="",z="";return v==="bottom"?(C=u?g:`${x}px`,z=`${-m}px`):v==="top"?(C=u?g:`${x}px`,z=`${o.floating.height+m}px`):v==="right"?(C=`${-m}px`,z=u?g:`${S}px`):v==="left"&&(C=`${o.floating.width+m}px`,z=u?g:`${S}px`),{data:{x:C,y:z}}}}),"transformOrigin");function Nd(t){const[n,r="center"]=t.split("-");return[n,r]}Xi(Nd,"getSideAndAlignFromPlacement");var XA=Object.defineProperty,Rg=(t,n)=>XA(t,"name",{value:n,configurable:!0}),kh=!1;function JS(){const[t,n]=y.useState(kh);return y.useEffect(()=>{kh||(kh=!0,n(!0))},[]),t}Rg(JS,"useIsHydrated");var e3=Fo[" useSyncExternalStore ".trim().toString()];function t3(){return()=>{}}Rg(t3,"subscribe");function n3(){return e3(t3,()=>!0,()=>!1)}Rg(n3,"useIsHydratedModern");var FA=typeof e3=="function"?n3:JS,GA=Object.defineProperty,Go=(t,n)=>GA(t,"name",{value:n,configurable:!0}),Dh="rovingFocusGroup.onEntryFocus",qA={bubbles:!1,cancelable:!0},Od="RovingFocusGroup",[wm,a3,KA]=wd(Od),[WA,kd]=pa(Od,[KA]),my={Vertical:"vertical",Horizontal:"horizontal"},ZA={RTL:"rtl"},[QA,JA]=WA(Od),i3=y.forwardRef(Go(function(n,r){return h.jsx(wm.Provider,{scope:n.__scopeRovingFocusGroup,children:h.jsx(wm.Slot,{scope:n.__scopeRovingFocusGroup,children:h.jsx(e8,{...n,ref:r})})})},"RovingFocusGroup")),e8=y.forwardRef(Go(function(n,r){const{__scopeRovingFocusGroup:o,orientation:l,loop:c=!1,dir:u,currentTabStopId:d,defaultCurrentTabStopId:m,onCurrentTabStopIdChange:v,onEntryFocus:b,preventScrollOnEntryFocus:g=!1,...x}=n,S=y.useRef(null),C=Ze(r,S),z=Bc(u),[E,T]=Gi({prop:d,defaultProp:m??null,onChange:v,caller:Od}),[A,R]=y.useState(!1),M=Wn(b),N=a3(o),D=y.useRef(!1),[k,_]=y.useState(0);return y.useEffect(()=>{const L=S.current;if(L)return L.addEventListener(Dh,M),()=>L.removeEventListener(Dh,M)},[M]),h.jsx(QA,{scope:o,orientation:l,dir:z,loop:c,currentTabStopId:E,onItemFocus:y.useCallback(L=>T(L),[T]),onItemShiftTab:y.useCallback(()=>R(!0),[]),onFocusableItemAdd:y.useCallback(()=>_(L=>L+1),[]),onFocusableItemRemove:y.useCallback(()=>_(L=>L-1),[]),children:h.jsx(et.div,{tabIndex:A||k===0?-1:0,"data-orientation":l,...x,ref:C,style:{outline:"none",...n.style},onMouseDown:je(n.onMouseDown,()=>{D.current=!0}),onFocus:je(n.onFocus,L=>{const I=!D.current;if(L.target===L.currentTarget&&I&&!A){const Y=new CustomEvent(Dh,qA);if(L.currentTarget.dispatchEvent(Y),!Y.defaultPrevented){const U=N().filter(le=>le.focusable),de=U.find(le=>le.active),me=U.find(le=>le.id===E),X=[de,me,...U].filter(Boolean).map(le=>le.ref.current);Ag(X,g)}}D.current=!1}),onBlur:je(n.onBlur,()=>R(!1))})})},"RovingFocusGroupImpl")),t8="RovingFocusGroupItem",r3=y.forwardRef(Go(function(n,r){const{__scopeRovingFocusGroup:o,focusable:l=!0,active:c=!1,tabStopId:u,children:d,...m}=n,v=bi(),b=u||v,g=JA(t8,o),x=g.currentTabStopId===b,S=a3(o),{onFocusableItemAdd:C,onFocusableItemRemove:z,currentTabStopId:E}=g,T=FA();return $t(()=>{if(!(!T||!l))return C(),()=>z()},[T,l,C,z]),y.useEffect(()=>{if(!(T||!l))return C(),()=>z()},[T,l,C,z]),h.jsx(wm.ItemSlot,{scope:o,id:b,focusable:l,active:c,children:h.jsx(et.span,{tabIndex:x?0:-1,"data-orientation":g.orientation,...m,ref:r,onMouseDown:je(n.onMouseDown,A=>{l?g.onItemFocus(b):A.preventDefault()}),onFocus:je(n.onFocus,()=>g.onItemFocus(b)),onKeyDown:je(n.onKeyDown,A=>{if(A.key==="Tab"&&A.shiftKey){g.onItemShiftTab();return}if(A.target!==A.currentTarget)return;const R=s3(A,g.orientation,g.dir);if(R!==void 0){if(A.metaKey||A.ctrlKey||A.altKey||A.shiftKey)return;A.preventDefault();let N=S().filter(D=>D.focusable).map(D=>D.ref.current);if(R==="last")N.reverse();else if(R==="prev"||R==="next"){R==="prev"&&N.reverse();const D=N.indexOf(A.currentTarget);N=g.loop?l3(N,D+1):N.slice(D+1)}setTimeout(()=>Ag(N))}}),children:typeof d=="function"?d({isCurrentTabStop:x,hasTabStop:E!=null}):d})})},"RovingFocusGroupItem")),n8={ArrowLeft:"prev",ArrowUp:"prev",ArrowRight:"next",ArrowDown:"next",PageUp:"first",Home:"first",PageDown:"last",End:"last"};function o3(t,n){return n!==ZA.RTL?t:t==="ArrowLeft"?"ArrowRight":t==="ArrowRight"?"ArrowLeft":t}Go(o3,"getDirectionAwareKey");function s3(t,n,r){const o=o3(t.key,r);if(!(n===my.Vertical&&["ArrowLeft","ArrowRight"].includes(o))&&!(n===my.Horizontal&&["ArrowUp","ArrowDown"].includes(o)))return n8[o]}Go(s3,"getFocusIntent");function Ag(t,n=!1){const r=document.activeElement;for(const o of t)if(o===r||(o.focus({preventScroll:n}),document.activeElement!==r))return}Go(Ag,"focusFirst");function l3(t,n){return t.map((r,o)=>t[(n+o)%t.length])}Go(l3,"wrapArray");var a8=Object.defineProperty,at=(t,n)=>a8(t,"name",{value:n,configurable:!0}),i8={RTL:"rtl"},Sm=["Enter"," "],r8=["ArrowDown","PageUp","Home"],c3=["ArrowUp","PageDown","End"],o8=[...r8,...c3],s8={ltr:[...Sm,"ArrowRight"],rtl:[...Sm,"ArrowLeft"]},l8={ltr:["ArrowLeft"],rtl:["ArrowRight"]},Dd="Menu",[Ac,c8,u8]=wd(Dd),[qo,u3]=pa(Dd,[u8,xl,kd]),_d=xl(),f3=kd(),[d3,Fr]=qo(Dd),[f8,Uc]=qo(Dd),d8=at(t=>{const{__scopeMenu:n,open:r=!1,children:o,dir:l,onOpenChange:c,modal:u=!0}=t,d=_d(n),[m,v]=y.useState(null),b=y.useRef(!1),g=Wn(c),x=Bc(l);return y.useEffect(()=>{const S=at(()=>{b.current=!0,document.addEventListener("pointerdown",C,{capture:!0,once:!0}),document.addEventListener("pointermove",C,{capture:!0,once:!0})},"handleKeyDown"),C=at(()=>b.current=!1,"handlePointer");return document.addEventListener("keydown",S,{capture:!0}),()=>{document.removeEventListener("keydown",S,{capture:!0}),document.removeEventListener("pointerdown",C,{capture:!0}),document.removeEventListener("pointermove",C,{capture:!0})}},[]),y.useEffect(()=>{if(!r)return;const S=at(()=>g(!1),"handleBlur");return window.addEventListener("blur",S),()=>window.removeEventListener("blur",S)},[r,g]),h.jsx(jd,{...d,children:h.jsx(d3,{scope:n,open:r,onOpenChange:g,content:m,onContentChange:v,children:h.jsx(f8,{scope:n,onClose:y.useCallback(()=>g(!1),[g]),isUsingKeyboardRef:b,dir:x,modal:u,children:o})})})},"Menu"),p3=y.forwardRef(at(function(n,r){const{__scopeMenu:o,...l}=n,c=_d(o);return h.jsx(zg,{...c,...l,ref:r})},"MenuAnchor")),h3="MenuPortal",[p8,m3]=qo(h3,{forceMount:void 0}),h8=at(t=>{const{__scopeMenu:n,forceMount:r,children:o,container:l}=t,c=Fr(h3,n);return h.jsx(p8,{scope:n,forceMount:r,children:h.jsx(Yr,{present:r||c.open,children:h.jsx(vg,{asChild:!0,container:l,children:o})})})},"MenuPortal"),qa="MenuContent",[m8,jg]=qo(qa),g8=y.forwardRef(at(function(n,r){const o=m3(qa,n.__scopeMenu),{forceMount:l=o.forceMount,...c}=n,u=Fr(qa,n.__scopeMenu),d=Uc(qa,n.__scopeMenu);return h.jsx(Ac.Provider,{scope:n.__scopeMenu,children:h.jsx(Yr,{present:l||u.open,children:h.jsx(Ac.Slot,{scope:n.__scopeMenu,children:d.modal?h.jsx(v8,{...c,ref:r}):h.jsx(b8,{...c,ref:r})})})})},"MenuContent")),v8=y.forwardRef(at(function(n,r){const o=Fr(qa,n.__scopeMenu),l=y.useRef(null),c=Ze(r,l);return y.useEffect(()=>{const u=l.current;if(u)return $S(u)},[]),h.jsx(Ng,{...n,ref:c,trapFocus:o.open,disableOutsidePointerEvents:o.open,disableOutsideScroll:!0,onFocusOutside:je(n.onFocusOutside,u=>u.preventDefault(),{checkForDefaultPrevented:!1}),onDismiss:()=>o.onOpenChange(!1)})},"MenuRootContentModal")),b8=y.forwardRef(at(function(n,r){const o=Fr(qa,n.__scopeMenu);return h.jsx(Ng,{...n,ref:r,trapFocus:!1,disableOutsidePointerEvents:!1,disableOutsideScroll:!1,onDismiss:()=>o.onOpenChange(!1)})},"MenuRootContentNonModal")),x8=Fi("MenuContent.ScrollLock"),Ng=y.forwardRef(at(function(n,r){const{__scopeMenu:o,loop:l=!1,trapFocus:c,onOpenAutoFocus:u,onCloseAutoFocus:d,disableOutsidePointerEvents:m,onEntryFocus:v,onEscapeKeyDown:b,onPointerDownOutside:g,onFocusOutside:x,onInteractOutside:S,onDismiss:C,disableOutsideScroll:z,...E}=n,T=Fr(qa,o),A=Uc(qa,o),R=_d(o),M=f3(o),N=c8(o),[D,k]=y.useState(null),_=y.useRef(null),[L,I]=y.useState(null);mg(L);const{nodes:Y,registry:U}=wS(),de=!!(c||z),me=Ze(r,_,T.onContentChange,I),ue=y.useRef(0),X=y.useRef(""),le=y.useRef(0),Q=y.useRef(null),ce=y.useRef("right"),ee=y.useRef(0),xe=y.useMemo(()=>z?[_,...Y.map(J=>({current:J}))]:[],[_,Y,z]),oe=z?xg:y.Fragment,Be=z?{as:x8,allowPinchZoom:!0,shards:xe}:void 0,O=at(J=>{var F,ne;const re=X.current+J,Ce=N().filter(ze=>!ze.disabled),Me=document.activeElement,se=(F=Ce.find(ze=>ze.ref.current===Me))==null?void 0:F.textValue,ve=Ce.map(ze=>ze.textValue),be=T3(ve,re,se),ye=(ne=Ce.find(ze=>ze.textValue===be))==null?void 0:ne.ref.current;function Se(ze){X.current=ze,window.clearTimeout(ue.current),ze!==""&&(ue.current=window.setTimeout(()=>Se(""),1e3))}at(Se,"updateSearch"),Se(re),ye&&setTimeout(()=>ye.focus())},"handleTypeaheadSearch");y.useEffect(()=>()=>window.clearTimeout(ue.current),[]),Sd();const Z=y.useCallback(J=>{var Ce,Me;return ce.current===((Ce=Q.current)==null?void 0:Ce.side)&&z3(J,(Me=Q.current)==null?void 0:Me.area)},[]);return h.jsx(m8,{scope:o,searchRef:X,onItemEnter:y.useCallback(J=>{Z(J)&&J.preventDefault()},[Z]),onItemLeave:y.useCallback(J=>{var re;Z(J)||((re=_.current)==null||re.focus(),k(null))},[Z]),onTriggerLeave:y.useCallback(J=>{Z(J)&&J.preventDefault()},[Z]),pointerGraceTimerRef:le,onPointerGraceIntentChange:y.useCallback(J=>{Q.current=J},[]),children:h.jsx(yS,{registry:de?U:null,children:h.jsx(oe,{...Be,children:h.jsx(bS,{asChild:!0,trapped:c,branches:Y,onMountAutoFocus:je(u,J=>{var re;J.preventDefault(),(re=_.current)==null||re.focus({preventScroll:!0})}),onUnmountAutoFocus:d,children:h.jsx(pg,{asChild:!0,disableOutsidePointerEvents:m,onEscapeKeyDown:b,onPointerDownOutside:g,onFocusOutside:x,onInteractOutside:S,onDismiss:C,children:h.jsx(i3,{asChild:!0,...M,dir:A.dir,orientation:"vertical",loop:l,currentTabStopId:D,onCurrentTabStopIdChange:k,onEntryFocus:je(v,J=>{A.isUsingKeyboardRef.current||J.preventDefault()}),preventScrollOnEntryFocus:!0,children:h.jsx(Mg,{role:"menu","aria-orientation":"vertical","data-state":kg(T.open),"data-radix-menu-content":"",dir:A.dir,...R,...E,ref:me,style:{outline:"none",...E.style},onKeyDown:je(E.onKeyDown,J=>{const Ce=J.target.closest("[data-radix-menu-content]")===J.currentTarget,Me=J.ctrlKey||J.altKey||J.metaKey,se=J.key.length===1;Ce&&(J.key==="Tab"&&J.preventDefault(),!Me&&se&&O(J.key));const ve=_.current;if(J.target!==ve||!o8.includes(J.key))return;J.preventDefault();const ye=N().filter(Se=>!Se.disabled).map(Se=>Se.ref.current);c3.includes(J.key)&&ye.reverse(),S3(ye)}),onBlur:je(n.onBlur,J=>{J.currentTarget.contains(J.target)||(window.clearTimeout(ue.current),X.current="")}),onPointerMove:je(n.onPointerMove,fl(J=>{const re=J.target,Ce=ee.current!==J.clientX;if(J.currentTarget.contains(re)&&Ce){const Me=J.clientX>ee.current?"right":"left";ce.current=Me,ee.current=J.clientX}}))})})})})})})})},"MenuContentImpl")),g3=y.forwardRef(at(function(n,r){const{__scopeMenu:o,...l}=n;return h.jsx(et.div,{role:"group",...l,ref:r})},"MenuGroup")),y8=y.forwardRef(at(function(n,r){const{__scopeMenu:o,...l}=n;return h.jsx(et.div,{...l,ref:r})},"MenuLabel")),Cm="MenuItem",gy="menu.itemSelect",Og=y.forwardRef(at(function(n,r){const{disabled:o=!1,onSelect:l,...c}=n,u=y.useRef(null),d=Uc(Cm,n.__scopeMenu),m=jg(Cm,n.__scopeMenu),v=Ze(r,u),b=y.useRef(!1),g=at(()=>{const x=u.current;if(!o&&x){const S=new CustomEvent(gy,{bubbles:!0,cancelable:!0});x.addEventListener(gy,C=>l==null?void 0:l(C),{once:!0}),fg(x,S),S.defaultPrevented?b.current=!1:d.onClose()}},"handleSelect");return h.jsx(v3,{...c,ref:v,disabled:o,onClick:je(n.onClick,g),onPointerDown:x=>{var S;(S=n.onPointerDown)==null||S.call(n,x),b.current=!0},onPointerUp:je(n.onPointerUp,x=>{var S;b.current||(S=x.currentTarget)==null||S.click()}),onKeyDown:je(n.onKeyDown,x=>{o||x.target!==x.currentTarget||m.searchRef.current!==""&&x.key===" "||Sm.includes(x.key)&&(x.currentTarget.click(),x.preventDefault())})})},"MenuItem")),v3=y.forwardRef(at(function(n,r){const{__scopeMenu:o,disabled:l=!1,textValue:c,...u}=n,d=jg(Cm,o),m=f3(o),v=y.useRef(null),b=Ze(r,v),[g,x]=y.useState(!1),[S,C]=y.useState("");return y.useEffect(()=>{const z=v.current;z&&C((z.textContent??"").trim())},[u.children]),h.jsx(Ac.ItemSlot,{scope:o,disabled:l,textValue:c??S,children:h.jsx(r3,{asChild:!0,...m,focusable:!l,children:h.jsx(et.div,{role:"menuitem","data-highlighted":g?"":void 0,"aria-disabled":l||void 0,"data-disabled":l?"":void 0,...u,ref:b,onPointerMove:je(n.onPointerMove,fl(z=>{l?d.onItemLeave(z):(d.onItemEnter(z),z.defaultPrevented||z.currentTarget.focus({preventScroll:!0}))})),onPointerLeave:je(n.onPointerLeave,fl(z=>d.onItemLeave(z))),onFocus:je(n.onFocus,()=>x(!0)),onBlur:je(n.onBlur,()=>x(!1))})})})},"MenuItemImpl")),w8=y.forwardRef(at(function(n,r){const{checked:o=!1,onCheckedChange:l,...c}=n;return h.jsx(x3,{scope:n.__scopeMenu,checked:o,children:h.jsx(Og,{role:"menuitemcheckbox","aria-checked":jc(o)?"mixed":o,...c,ref:r,"data-state":$d(o),onSelect:je(c.onSelect,()=>l==null?void 0:l(jc(o)?!0:!o),{checkForDefaultPrevented:!1})})})},"MenuCheckboxItem")),S8="MenuRadioGroup",[C8,T8]=qo(S8,{value:void 0,onValueChange:at(()=>{},"onValueChange")}),E8=y.forwardRef(at(function(n,r){const{value:o,onValueChange:l,...c}=n,u=Wn(l);return h.jsx(C8,{scope:n.__scopeMenu,value:o,onValueChange:u,children:h.jsx(g3,{...c,ref:r})})},"MenuRadioGroup")),z8="MenuRadioItem",M8=y.forwardRef(at(function(n,r){const{value:o,...l}=n,c=T8(z8,n.__scopeMenu),u=o===c.value;return h.jsx(x3,{scope:n.__scopeMenu,checked:u,children:h.jsx(Og,{role:"menuitemradio","aria-checked":u,...l,ref:r,"data-state":$d(u),onSelect:je(l.onSelect,()=>{var d;return(d=c.onValueChange)==null?void 0:d.call(c,o)},{checkForDefaultPrevented:!1})})})},"MenuRadioItem")),b3="MenuItemIndicator",[x3,R8]=qo(b3,{checked:!1}),A8=y.forwardRef(at(function(n,r){const{__scopeMenu:o,forceMount:l,...c}=n,u=R8(b3,o);return h.jsx(Yr,{present:l||jc(u.checked)||u.checked===!0,children:h.jsx(et.span,{...c,ref:r,"data-state":$d(u.checked)})})},"MenuItemIndicator")),j8=y.forwardRef(at(function(n,r){const{__scopeMenu:o,...l}=n;return h.jsx(et.div,{role:"separator","aria-orientation":"horizontal",...l,ref:r})},"MenuSeparator")),y3="MenuSub",[N8,w3]=qo(y3),O8=at(t=>{const{__scopeMenu:n,children:r,open:o=!1,onOpenChange:l}=t,c=Fr(y3,n),u=_d(n),[d,m]=y.useState(null),[v,b]=y.useState(null),g=Wn(l);return y.useEffect(()=>(c.open===!1&&g(!1),()=>g(!1)),[c.open,g]),h.jsx(jd,{...u,children:h.jsx(d3,{scope:n,open:o,onOpenChange:g,content:v,onContentChange:b,children:h.jsx(N8,{scope:n,contentId:bi(),triggerId:bi(),trigger:d,onTriggerChange:m,children:r})})})},"MenuSub"),Tf="MenuSubTrigger",k8=y.forwardRef(at(function(n,r){const o=Fr(Tf,n.__scopeMenu),l=Uc(Tf,n.__scopeMenu),c=w3(Tf,n.__scopeMenu),u=jg(Tf,n.__scopeMenu),d=y.useRef(null),{pointerGraceTimerRef:m,onPointerGraceIntentChange:v}=u,b={__scopeMenu:n.__scopeMenu},g=y.useCallback(()=>{d.current&&window.clearTimeout(d.current),d.current=null},[]);y.useEffect(()=>g,[g]),y.useEffect(()=>{const S=m.current;return()=>{window.clearTimeout(S),v(null)}},[m,v]);const x=Ze(r,c.onTriggerChange);return h.jsx(p3,{asChild:!0,...b,children:h.jsx(v3,{id:c.triggerId,"aria-haspopup":"menu","aria-expanded":o.open,"aria-controls":o.open?c.contentId:void 0,"data-state":kg(o.open),...n,ref:x,onClick:S=>{var C;(C=n.onClick)==null||C.call(n,S),!(n.disabled||S.defaultPrevented)&&(S.currentTarget.focus(),o.open||o.onOpenChange(!0))},onPointerMove:je(n.onPointerMove,fl(S=>{u.onItemEnter(S),!S.defaultPrevented&&!n.disabled&&!o.open&&!d.current&&(u.onPointerGraceIntentChange(null),d.current=window.setTimeout(()=>{o.onOpenChange(!0),g()},100))})),onPointerLeave:je(n.onPointerLeave,fl(S=>{var z,E;g();const C=(z=o.content)==null?void 0:z.getBoundingClientRect();if(C){const T=(E=o.content)==null?void 0:E.dataset.side,A=T==="right",R=A?-5:5,M=C[A?"left":"right"],N=C[A?"right":"left"];u.onPointerGraceIntentChange({area:[{x:S.clientX+R,y:S.clientY},{x:M,y:C.top},{x:N,y:C.top},{x:N,y:C.bottom},{x:M,y:C.bottom}],side:T}),window.clearTimeout(m.current),m.current=window.setTimeout(()=>u.onPointerGraceIntentChange(null),300)}else{if(u.onTriggerLeave(S),S.defaultPrevented)return;u.onPointerGraceIntentChange(null)}})),onKeyDown:je(n.onKeyDown,S=>{var z;n.disabled||S.target!==S.currentTarget||u.searchRef.current!==""&&S.key===" "||s8[l.dir].includes(S.key)&&(o.onOpenChange(!0),(z=o.content)==null||z.focus(),S.preventDefault())})})})},"MenuSubTrigger")),D8="MenuSubContent",_8=y.forwardRef(at(function(n,r){const o=m3(qa,n.__scopeMenu),{forceMount:l=o.forceMount,align:c="start",...u}=n,d=Fr(qa,n.__scopeMenu),m=Uc(qa,n.__scopeMenu),v=w3(D8,n.__scopeMenu),b=y.useRef(null),g=Ze(r,b);return h.jsx(Ac.Provider,{scope:n.__scopeMenu,children:h.jsx(Yr,{present:l||d.open,children:h.jsx(Ac.Slot,{scope:n.__scopeMenu,children:h.jsx(Ng,{id:v.contentId,"aria-labelledby":v.triggerId,...u,ref:g,align:c,side:m.dir===i8.RTL?"left":"right",disableOutsidePointerEvents:!1,disableOutsideScroll:!1,trapFocus:!1,onOpenAutoFocus:x=>{var S;m.isUsingKeyboardRef.current&&((S=b.current)==null||S.focus()),x.preventDefault()},onCloseAutoFocus:x=>x.preventDefault(),onFocusOutside:je(n.onFocusOutside,x=>{x.target!==v.trigger&&d.onOpenChange(!1)}),onEscapeKeyDown:je(n.onEscapeKeyDown,x=>{m.onClose(),x.preventDefault()}),onKeyDown:je(n.onKeyDown,x=>{var z;const S=x.currentTarget.contains(x.target),C=l8[m.dir].includes(x.key);S&&C&&(d.onOpenChange(!1),(z=v.trigger)==null||z.focus(),x.preventDefault())})})})})})},"MenuSubContent"));function kg(t){return t?"open":"closed"}at(kg,"getOpenState");function jc(t){return t==="indeterminate"}at(jc,"isIndeterminate");function $d(t){return jc(t)?"indeterminate":t?"checked":"unchecked"}at($d,"getCheckedState");function S3(t){const n=document.activeElement;for(const r of t)if(r===n||(r.focus(),document.activeElement!==n))return}at(S3,"focusFirst");function C3(t,n){return t.map((r,o)=>t[(n+o)%t.length])}at(C3,"wrapArray");function T3(t,n,r){const l=n.length>1&&Array.from(n).every(v=>v===n[0])?n[0]:n,c=r?t.indexOf(r):-1;let u=C3(t,Math.max(c,0));l.length===1&&(u=u.filter(v=>v!==r));const m=u.find(v=>v.toLowerCase().startsWith(l.toLowerCase()));return m!==r?m:void 0}at(T3,"getNextMatch");function E3(t,n){const{x:r,y:o}=t;let l=!1;for(let c=0,u=n.length-1;c<n.length;u=c++){const d=n[c],m=n[u],v=d.x,b=d.y,g=m.x,x=m.y;b>o!=x>o&&r<(g-v)*(o-b)/(x-b)+v&&(l=!l)}return l}at(E3,"isPointInPolygon");function z3(t,n){if(!n)return!1;const r={x:t.clientX,y:t.clientY};return E3(r,n)}at(z3,"isPointerInGraceArea");function fl(t){return n=>n.pointerType==="mouse"?t(n):void 0}at(fl,"whenMouse");var $8=Object.defineProperty,In=(t,n)=>$8(t,"name",{value:n,configurable:!0}),Dg="DropdownMenu",[L8,GL]=pa(Dg,[u3]),Hn=u3(),[P8,M3]=L8(Dg),I8=In(t=>{const{__scopeDropdownMenu:n,children:r,dir:o,open:l,defaultOpen:c,onOpenChange:u,modal:d=!0}=t,m=Hn(n),v=y.useRef(null),[b,g]=Gi({prop:l,defaultProp:c??!1,onChange:u,caller:Dg});return h.jsx(P8,{scope:n,triggerId:bi(),triggerRef:v,contentId:bi(),open:b,onOpenChange:g,onOpenToggle:y.useCallback(()=>g(x=>!x),[g]),modal:d,children:h.jsx(d8,{...m,open:b,onOpenChange:g,dir:o,modal:d,children:r})})},"DropdownMenu"),H8="DropdownMenuTrigger",V8=y.forwardRef(In(function(n,r){const{__scopeDropdownMenu:o,disabled:l=!1,...c}=n,u=M3(H8,o),d=Hn(o),m=Ze(r,u.triggerRef);return h.jsx(p3,{asChild:!0,...d,children:h.jsx(et.button,{type:"button",id:u.triggerId,"aria-haspopup":"menu","aria-expanded":u.open,"aria-controls":u.open?u.contentId:void 0,"data-state":u.open?"open":"closed","data-disabled":l?"":void 0,disabled:l,...c,ref:m,onPointerDown:je(n.onPointerDown,v=>{!l&&v.button===0&&v.ctrlKey===!1&&(u.onOpenToggle(),u.open||v.preventDefault())}),onKeyDown:je(n.onKeyDown,v=>{l||(["Enter"," "].includes(v.key)&&u.onOpenToggle(),v.key==="ArrowDown"&&u.onOpenChange(!0),["Enter"," ","ArrowDown"].includes(v.key)&&v.preventDefault())})})})},"DropdownMenuTrigger")),R3=In(t=>{const{__scopeDropdownMenu:n,...r}=t,o=Hn(n);return h.jsx(h8,{...o,...r})},"DropdownMenuPortal"),B8="DropdownMenuContent",U8=y.forwardRef(In(function(n,r){const{__scopeDropdownMenu:o,...l}=n,c=M3(B8,o),u=Hn(o),d=y.useRef(!1);return h.jsx(g8,{id:c.contentId,"aria-labelledby":c.triggerId,...u,...l,ref:r,onCloseAutoFocus:je(n.onCloseAutoFocus,m=>{var v;d.current||(v=c.triggerRef.current)==null||v.focus(),d.current=!1,m.preventDefault()}),onInteractOutside:je(n.onInteractOutside,m=>{const v=m.detail.originalEvent,b=v.button===0&&v.ctrlKey===!0,g=v.button===2||b;(!c.modal||g)&&(d.current=!0)}),style:{...n.style,"--radix-dropdown-menu-content-transform-origin":"var(--radix-popper-transform-origin)","--radix-dropdown-menu-content-available-width":"var(--radix-popper-available-width)","--radix-dropdown-menu-content-available-height":"var(--radix-popper-available-height)","--radix-dropdown-menu-trigger-width":"var(--radix-popper-anchor-width)","--radix-dropdown-menu-trigger-height":"var(--radix-popper-anchor-height)"}})},"DropdownMenuContent")),Y8=y.forwardRef(In(function(n,r){const{__scopeDropdownMenu:o,...l}=n,c=Hn(o);return h.jsx(g3,{...c,...l,ref:r})},"DropdownMenuGroup")),X8=y.forwardRef(In(function(n,r){const{__scopeDropdownMenu:o,...l}=n,c=Hn(o);return h.jsx(y8,{...c,...l,ref:r})},"DropdownMenuLabel")),F8=y.forwardRef(In(function(n,r){const{__scopeDropdownMenu:o,...l}=n,c=Hn(o);return h.jsx(Og,{...c,...l,ref:r})},"DropdownMenuItem")),G8=y.forwardRef(In(function(n,r){const{__scopeDropdownMenu:o,...l}=n,c=Hn(o);return h.jsx(w8,{...c,...l,ref:r})},"DropdownMenuCheckboxItem")),q8=y.forwardRef(In(function(n,r){const{__scopeDropdownMenu:o,...l}=n,c=Hn(o);return h.jsx(E8,{...c,...l,ref:r})},"DropdownMenuRadioGroup")),K8=y.forwardRef(In(function(n,r){const{__scopeDropdownMenu:o,...l}=n,c=Hn(o);return h.jsx(M8,{...c,...l,ref:r})},"DropdownMenuRadioItem")),W8=y.forwardRef(In(function(n,r){const{__scopeDropdownMenu:o,...l}=n,c=Hn(o);return h.jsx(A8,{...c,...l,ref:r})},"DropdownMenuItemIndicator")),Z8=y.forwardRef(In(function(n,r){const{__scopeDropdownMenu:o,...l}=n,c=Hn(o);return h.jsx(j8,{...c,...l,ref:r})},"DropdownMenuSeparator")),Q8=In(t=>{const{__scopeDropdownMenu:n,children:r,open:o,onOpenChange:l,defaultOpen:c}=t,u=Hn(n),[d,m]=Gi({prop:o,defaultProp:c??!1,onChange:l,caller:"DropdownMenuSub"});return h.jsx(O8,{...u,open:d,onOpenChange:m,children:r})},"DropdownMenuSub"),J8=y.forwardRef(In(function(n,r){const{__scopeDropdownMenu:o,...l}=n,c=Hn(o);return h.jsx(k8,{...c,...l,ref:r})},"DropdownMenuSubTrigger")),ej=y.forwardRef(In(function(n,r){const{__scopeDropdownMenu:o,...l}=n,c=Hn(o);return h.jsx(_8,{...c,...l,ref:r,style:{...n.style,"--radix-dropdown-menu-content-transform-origin":"var(--radix-popper-transform-origin)","--radix-dropdown-menu-content-available-width":"var(--radix-popper-available-width)","--radix-dropdown-menu-content-available-height":"var(--radix-popper-available-height)","--radix-dropdown-menu-trigger-width":"var(--radix-popper-anchor-width)","--radix-dropdown-menu-trigger-height":"var(--radix-popper-anchor-height)"}})},"DropdownMenuSubContent")),tj=Object.defineProperty,nj=(t,n)=>tj(t,"name",{value:n,configurable:!0}),aj=y.forwardRef(nj(function(n,r){return h.jsx(et.label,{...n,ref:r,onMouseDown:o=>{var c;o.target.closest("button, input, select, textarea")||((c=n.onMouseDown)==null||c.call(n,o),!o.defaultPrevented&&o.detail>1&&o.preventDefault())}})},"Label")),ij=Object.defineProperty,rj=(t,n)=>ij(t,"name",{value:n,configurable:!0});function Tm(t,[n,r]){return Math.min(r,Math.max(n,t))}rj(Tm,"clamp");var oj=Object.defineProperty,Zi=(t,n)=>oj(t,"name",{value:n,configurable:!0}),A3="Progress",_g=100,[sj,qL]=pa(A3),[lj,cj]=sj(A3),uj=y.forwardRef(Zi(function(n,r){const{__scopeProgress:o,value:l=null,max:c,getValueLabel:u=j3,...d}=n;(c||c===0)&&!Em(c)&&console.error(N3(`${c}`,"Progress"));const m=Em(c)?c:_g;l!==null&&!zm(l,m)&&console.error(O3(`${l}`,"Progress"));const v=zm(l,m)?l:null,b=Nc(v)?u(v,m):void 0;return h.jsx(lj,{scope:o,value:v,max:m,children:h.jsx(et.div,{"aria-valuemax":m,"aria-valuemin":0,"aria-valuenow":Nc(v)?v:void 0,"aria-valuetext":b,role:"progressbar","data-state":$g(v,m),"data-value":v??void 0,"data-max":m,...d,ref:r})})},"Progress")),fj="ProgressIndicator",dj=y.forwardRef(Zi(function(n,r){const{__scopeProgress:o,...l}=n,c=cj(fj,o);return h.jsx(et.div,{"data-state":$g(c.value,c.max),"data-value":c.value??void 0,"data-max":c.max,...l,ref:r})},"ProgressIndicator"));function j3(t,n){return`${Math.round(t/n*100)}%`}Zi(j3,"defaultGetValueLabel");function $g(t,n){return t==null?"indeterminate":t===n?"complete":"loading"}Zi($g,"getProgressState");function Nc(t){return typeof t=="number"}Zi(Nc,"isNumber");function Em(t){return Nc(t)&&!isNaN(t)&&t>0}Zi(Em,"isValidMaxNumber");function zm(t,n){return Nc(t)&&!isNaN(t)&&t<=n&&t>=0}Zi(zm,"isValidValueNumber");function N3(t,n){return`Invalid prop \`max\` of value \`${t}\` supplied to \`${n}\`. Only numbers greater than 0 are valid max values. Defaulting to \`${_g}\`.`}Zi(N3,"getInvalidMaxError");function O3(t,n){return`Invalid prop \`value\` of value \`${t}\` supplied to \`${n}\`. The \`value\` prop must be:
  - a positive number
  - less than the value passed to \`max\` (or ${_g} if no \`max\` prop is set)
  - \`null\` or \`undefined\` if the progress is indeterminate.

Defaulting to \`null\`.`}Zi(O3,"getInvalidValueError");var pj=Object.defineProperty,Rn=(t,n)=>pj(t,"name",{value:n,configurable:!0}),k3="Radio",[hj,D3]=pa(k3),[mj,Ld]=hj(k3);function _3(t){const{__scopeRadio:n,checked:r=!1,children:o,disabled:l,form:c,name:u,onCheck:d,required:m,value:v="on",internal_do_not_use_render:b}=t,[g,x]=y.useState(null),[S,C]=y.useState(null),[z,E]=y.useState(null),T=g?!!c||!!g.closest("form"):!0,A={checked:r,disabled:l,required:m,name:u,form:c,value:v,control:g,setControl:x,userClick:z,onUserClick:E,isFormControl:T,bubbleInput:S,setBubbleInput:C,onCheck:Rn(()=>d==null?void 0:d(),"onCheck")};return h.jsx(mj,{scope:n,...A,children:$3(b)?b(A):o})}Rn(_3,"RadioProvider");var gj="RadioTrigger",vj=y.forwardRef(Rn(function({__scopeRadio:n,onClick:r,...o},l){const{checked:c,disabled:u,value:d,setControl:m,onCheck:v,onUserClick:b,isFormControl:g,bubbleInput:x}=Ld(gj,n),S=Ze(l,m);return h.jsx(et.button,{type:"button",role:"radio","aria-checked":c,"data-state":Lg(c),"data-disabled":u?"":void 0,disabled:u,value:d,...o,ref:S,onClick:je(r,C=>{const z=C.isPropagationStopped();c||(b({hasConsumerStoppedPropagation:z}),v()),x&&g&&(z||C.stopPropagation())})})},"RadioTrigger")),bj="RadioIndicator",xj=y.forwardRef(Rn(function(n,r){const{__scopeRadio:o,forceMount:l,...c}=n,u=Ld(bj,o);return h.jsx(Yr,{present:l||u.checked,children:h.jsx(et.span,{"data-state":Lg(u.checked),"data-disabled":u.disabled?"":void 0,...c,ref:r})})},"RadioIndicator")),yj="RadioBubbleInput",wj=y.forwardRef(Rn(function({__scopeRadio:n,onClick:r,...o},l){const{control:c,checked:u,required:d,disabled:m,name:v,value:b,form:g,bubbleInput:x,setBubbleInput:S,userClick:C}=Ld(yj,n),z=Ze(l,S),E=Td(c),T=y.useRef(!1),A=y.useRef(u),R=y.useRef(C),M=y.useRef(null);y.useEffect(()=>{const D=x;if(!D)return;const k=window.HTMLInputElement.prototype,L=Object.getOwnPropertyDescriptor(k,"checked").set;if(!L)return;const I=A.current!==u;A.current=u;const Y=C!==null&&C!==R.current;if(R.current=C,Y)M.current=I?null:C,I&&L.call(D,u),D.dispatchEvent(new Event("click",{bubbles:!C.hasConsumerStoppedPropagation}));else if(I){const U=M.current;M.current=null;const de=u&&U!==null;T.current=!0,L.call(D,u),D.dispatchEvent(new Event("click",{bubbles:!(de&&U.hasConsumerStoppedPropagation)})),T.current=!1}},[x,u,C]);const N=y.useRef(u);return h.jsx(et.input,{type:"radio","aria-hidden":!0,defaultChecked:N.current,required:d,disabled:m,name:v,value:b,form:g,...o,tabIndex:-1,ref:z,onClick:je(r,D=>{T.current&&D.stopPropagation()}),style:{...o.style,...E,position:"absolute",pointerEvents:"none",opacity:0,margin:0,transform:"translateX(-100%)"}})},"RadioBubbleInput"));function $3(t){return typeof t=="function"}Rn($3,"isFunction");function Lg(t){return t?"checked":"unchecked"}Rn(Lg,"getState");var Sj=["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"],Pg="RadioGroup",[Cj,KL]=pa(Pg,[kd,D3]),L3=kd(),Pd=D3(),[Tj,Ej]=Cj(Pg),zj=y.forwardRef(Rn(function(n,r){const{__scopeRadioGroup:o,name:l,form:c,defaultValue:u,value:d,required:m=!1,disabled:v=!1,orientation:b,dir:g,loop:x=!0,onValueChange:S,...C}=n,z=L3(o),E=Bc(g),[T,A]=Gi({prop:d,defaultProp:u??null,onChange:S,caller:Pg}),[R,M]=y.useState(null),N=Ze(r,M),D=y.useRef(T);return y.useEffect(()=>{const k=c?R==null?void 0:R.ownerDocument.getElementById(c):R==null?void 0:R.closest("form");if(k instanceof HTMLFormElement){const _=Rn(()=>A(D.current),"reset");return k.addEventListener("reset",_),()=>k.removeEventListener("reset",_)}},[R,c,A]),h.jsx(Tj,{scope:o,name:l,form:c,required:m,disabled:v,value:T,onValueChange:A,children:h.jsx(i3,{asChild:!0,...z,orientation:b,dir:E,loop:x,children:h.jsx(et.div,{role:"radiogroup","aria-required":m,"aria-orientation":b,"data-disabled":v?"":void 0,dir:E,...C,ref:N})})})},"RadioGroup")),Mj="RadioGroupItemProvider",Rj="RadioGroupItemTrigger";function P3(t){const{__scopeRadioGroup:n,value:r,disabled:o,children:l,internal_do_not_use_render:c}=t,u=Ej(Mj,n),d=Pd(n),m=u.disabled||o;return h.jsx(_3,{...d,checked:u.value===r,disabled:m,required:u.required,name:u.name,form:u.form,value:r,onCheck:()=>u.onValueChange(r),internal_do_not_use_render:c,children:l})}Rn(P3,"RadioGroupItemProvider");var Aj=y.forwardRef(Rn(function(n,r){const{__scopeRadioGroup:o,...l}=n,c=L3(o),u=Pd(o),{checked:d,disabled:m}=Ld(Rj,u.__scopeRadio),v=y.useRef(null),b=Ze(r,v),g=y.useRef(!1);return y.useEffect(()=>{const x=Rn(C=>{Sj.includes(C.key)&&(g.current=!0)},"handleKeyDown"),S=Rn(()=>g.current=!1,"handleKeyUp");return document.addEventListener("keydown",x),document.addEventListener("keyup",S),()=>{document.removeEventListener("keydown",x),document.removeEventListener("keyup",S)}},[]),h.jsx(r3,{asChild:!0,...c,focusable:!m,active:d,children:h.jsx(vj,{...u,...l,ref:b,onKeyDown:je(l.onKeyDown,x=>{x.key==="Enter"&&x.preventDefault()}),onFocus:je(l.onFocus,()=>{var x;g.current&&((x=v.current)==null||x.click())})})})},"RadioGroupItemTrigger")),jj=y.forwardRef(Rn(function(n,r){const{__scopeRadioGroup:o,value:l,disabled:c,...u}=n;return h.jsx(P3,{__scopeRadioGroup:o,value:l,disabled:c,internal_do_not_use_render:({isFormControl:d})=>h.jsxs(h.Fragment,{children:[h.jsx(Aj,{...u,ref:r,__scopeRadioGroup:o}),d&&h.jsx(Nj,{__scopeRadioGroup:o})]})})},"RadioGroupItem")),Nj=y.forwardRef(Rn(function(n,r){const{__scopeRadioGroup:o,...l}=n,c=Pd(o);return h.jsx(wj,{...c,...l,ref:r})},"RadioGroupItemBubbleInput")),Oj=y.forwardRef(Rn(function(n,r){const{__scopeRadioGroup:o,...l}=n,c=Pd(o);return h.jsx(xj,{...c,...l,ref:r})},"RadioGroupIndicator")),kj=Object.defineProperty,it=(t,n)=>kj(t,"name",{value:n,configurable:!0}),vy={ItemAligned:"item-aligned",Popper:"popper"},Dj={RTL:"rtl"},_j=[" ","Enter","ArrowUp","ArrowDown"],$j=[" ","Enter"],dl="Select",[Id,Hd,Lj]=wd(dl),[Ko,WL]=pa(dl,[Lj,xl]),Ig=xl(),[Pj,Gr]=Ko(dl),[Ij,Hj]=Ko(dl);function I3(t){const{__scopeSelect:n,children:r,open:o,defaultOpen:l,onOpenChange:c,value:u,defaultValue:d,onValueChange:m,dir:v,name:b,autoComplete:g,disabled:x,required:S,form:C,internal_do_not_use_render:z}=t,E=Ig(n),[T,A]=y.useState(null),[R,M]=y.useState(null),[N,D]=y.useState(!1),k=Bc(v),[_,L]=Gi({prop:o,defaultProp:l??!1,onChange:c,caller:dl}),[I,Y]=Gi({prop:u,defaultProp:d,onChange:m,caller:dl}),U=y.useRef(null),de=y.useRef(!1),[me,ue]=y.useState(null),X=it(J=>{ue({value:J,hasConsumerStoppedPropagation:de.current}),Y(J)},"handleUserSelect"),le=y.useRef(I);y.useEffect(()=>{const J=C?T==null?void 0:T.ownerDocument.getElementById(C):T==null?void 0:T.form;if(J instanceof HTMLFormElement){const re=it(()=>Y(le.current),"reset");return J.addEventListener("reset",re),()=>J.removeEventListener("reset",re)}},[C,T,Y]);const Q=T?!!C||!!T.closest("form"):!0,[ce,ee]=y.useState(new Set),xe=bi(),oe=Array.from(ce).map(J=>J.props.value).join(";"),Be=y.useCallback(J=>{ee(re=>new Set(re).add(J))},[]),O=y.useCallback(J=>{ee(re=>{const Ce=new Set(re);return Ce.delete(J),Ce})},[]),Z={required:S,trigger:T,onTriggerChange:A,valueNode:R,onValueNodeChange:M,valueNodeHasChildren:N,onValueNodeHasChildrenChange:D,contentId:xe,value:I,onValueChange:Y,hasConsumerStoppedPropagationRef:de,userSelection:me,onUserSelect:X,open:_,onOpenChange:L,dir:k,triggerPointerDownPosRef:U,disabled:x,name:b,autoComplete:g,form:C,nativeOptions:ce,nativeSelectKey:oe,isFormControl:Q};return h.jsx(jd,{...E,children:h.jsx(Pj,{scope:n,...Z,children:h.jsx(Id.Provider,{scope:n,children:h.jsx(Ij,{scope:n,onNativeOptionAdd:Be,onNativeOptionRemove:O,children:U3(z)?z(Z):r})})})})}it(I3,"SelectProvider");var Vj=it(t=>{const{__scopeSelect:n,children:r,...o}=t;return h.jsx(I3,{__scopeSelect:n,...o,internal_do_not_use_render:({isFormControl:l})=>h.jsxs(h.Fragment,{children:[r,l?h.jsx(mN,{__scopeSelect:n}):null]})})},"Select"),Bj="SelectTrigger",Uj=y.forwardRef(it(function(n,r){const{__scopeSelect:o,disabled:l=!1,...c}=n,u=Ig(o),d=Gr(Bj,o),m=d.disabled||l,v=Ze(r,d.onTriggerChange),b=Hd(o),g=y.useRef("touch"),[x,S,C]=Vg(E=>{const T=b().filter(M=>!M.disabled),A=T.find(M=>M.value===d.value),R=Bg(T,E,A);R!==void 0&&d.onUserSelect(R.value)}),z=it(E=>{m||(d.onOpenChange(!0),C()),E&&(d.triggerPointerDownPosRef.current={x:Math.round(E.pageX),y:Math.round(E.pageY)})},"handleOpen");return h.jsx(zg,{asChild:!0,...u,children:h.jsx(et.button,{type:"button",role:"combobox","aria-controls":d.open?d.contentId:void 0,"aria-expanded":d.open,"aria-required":d.required,"aria-autocomplete":"none",dir:d.dir,"data-state":d.open?"open":"closed",disabled:m,"data-disabled":m?"":void 0,"data-placeholder":Yc(d.value)?"":void 0,...c,ref:v,onClick:je(c.onClick,E=>{E.currentTarget.focus(),g.current!=="mouse"&&z(E)}),onPointerDown:je(c.onPointerDown,E=>{g.current=E.pointerType;const T=E.target;T.hasPointerCapture(E.pointerId)&&T.releasePointerCapture(E.pointerId),E.button===0&&E.ctrlKey===!1&&E.pointerType==="mouse"&&(z(E),E.preventDefault())}),onKeyDown:je(c.onKeyDown,E=>{const T=x.current!=="";!(E.ctrlKey||E.altKey||E.metaKey)&&E.key.length===1&&(d.hasConsumerStoppedPropagationRef.current=E.isPropagationStopped(),S(E.key)),!(T&&E.key===" ")&&_j.includes(E.key)&&(z(),E.preventDefault())})})})},"SelectTrigger")),Yj="SelectValue",Xj=y.forwardRef(it(function(n,r){const{__scopeSelect:o,className:l,style:c,children:u,placeholder:d="",...m}=n,v=Gr(Yj,o),{onValueNodeHasChildrenChange:b}=v,g=u!==void 0,x=Ze(r,v.onValueNodeChange);$t(()=>{b(g)},[b,g]);const S=Yc(v.value);return h.jsx(et.span,{...m,asChild:S?!1:m.asChild,ref:x,style:{pointerEvents:"none"},children:h.jsx(y.Fragment,{children:S?d:u},S?"placeholder":"value")})},"SelectValue")),Fj=y.forwardRef(it(function(n,r){const{__scopeSelect:o,children:l,...c}=n;return h.jsx(et.span,{"aria-hidden":!0,...c,ref:r,children:l||"▼"})},"SelectIcon")),Gj="SelectPortal",[qj,Kj]=Ko(Gj,{forceMount:void 0}),Wj=it(t=>{const{__scopeSelect:n,forceMount:r,...o}=t;return h.jsx(qj,{scope:t.__scopeSelect,forceMount:r,children:h.jsx(vg,{asChild:!0,...o})})},"SelectPortal"),Xo="SelectContent",Zj=y.forwardRef(it(function(n,r){const o=Kj(Xo,n.__scopeSelect),{forceMount:l=o.forceMount,...c}=n,u=Gr(Xo,n.__scopeSelect),[d,m]=y.useState();return $t(()=>{m(new DocumentFragment)},[]),h.jsx(Yr,{present:l||u.open,children:({present:v})=>v?h.jsx(eN,{...c,ref:r}):h.jsx(Qj,{...c,fragment:d})})},"SelectContent")),Qj=y.forwardRef(it(function(n,r){const{__scopeSelect:o,children:l,fragment:c}=n;return c?ml.createPortal(h.jsx(H3,{scope:o,children:h.jsx(Id.Slot,{scope:o,children:h.jsx("div",{ref:r,children:l})})}),c):null},"SelectContentFragment")),Fa=10,[H3,Wo]=Ko(Xo),Jj=Fi("SelectContent.RemoveScroll"),eN=y.forwardRef(it(function(n,r){const{__scopeSelect:o}=n,{position:l=vy.ItemAligned,onCloseAutoFocus:c,onEscapeKeyDown:u,onPointerDownOutside:d,side:m,sideOffset:v,align:b,alignOffset:g,arrowPadding:x,collisionBoundary:S,collisionPadding:C,sticky:z,hideWhenDetached:E,avoidCollisions:T,...A}=n,R=Gr(Xo,o),[M,N]=y.useState(null),[D,k]=y.useState(null),_=Ze(r,N),[L,I]=y.useState(null),[Y,U]=y.useState(null),de=Hd(o),[me,ue]=y.useState(!1),X=y.useRef(!1),le=y.useRef(!1),Q=y.useRef(!1);y.useEffect(()=>{if(M)return $S(M)},[M]),Sd();const ce=y.useCallback(se=>{const[ve,...be]=de().map(F=>F.ref.current),[ye]=be.slice(-1),Se=document.activeElement;for(const F of se)if(F===Se||(F==null||F.scrollIntoView({block:"nearest"}),F===ve&&D&&(D.scrollTop=0),F===ye&&D&&(D.scrollTop=D.scrollHeight),F==null||F.focus(),document.activeElement!==Se))return},[de,D]),ee=y.useCallback(()=>ce([L,M]),[ce,L,M]);y.useEffect(()=>{me&&ee()},[me,ee]);const{onOpenChange:xe,triggerPointerDownPosRef:oe}=R;y.useEffect(()=>{if(M){let se={x:0,y:0};const ve=it(ye=>{var Se,F;se={x:Math.abs(Math.round(ye.pageX)-(((Se=oe.current)==null?void 0:Se.x)??0)),y:Math.abs(Math.round(ye.pageY)-(((F=oe.current)==null?void 0:F.y)??0))}},"handlePointerMove"),be=it(ye=>{se.x<=10&&se.y<=10?ye.preventDefault():ye.composedPath().includes(M)||xe(!1),document.removeEventListener("pointermove",ve),oe.current=null},"handlePointerUp");return oe.current!==null&&(document.addEventListener("pointermove",ve),document.addEventListener("pointerup",be,{capture:!0,once:!0})),()=>{document.removeEventListener("pointermove",ve),document.removeEventListener("pointerup",be,{capture:!0})}}},[M,xe,oe]),y.useEffect(()=>{const se=it(()=>xe(!1),"close");return window.addEventListener("blur",se),window.addEventListener("resize",se),()=>{window.removeEventListener("blur",se),window.removeEventListener("resize",se)}},[xe]);const[Be,O]=Vg(se=>{const ve=de().filter(Se=>!Se.disabled),be=ve.find(Se=>Se.ref.current===document.activeElement),ye=Bg(ve,se,be);ye&&setTimeout(()=>{var Se;return(Se=ye.ref.current)==null?void 0:Se.focus()})}),Z=y.useCallback((se,ve,be)=>{const ye=!le.current;ye&&(le.current=!0);const Se=!X.current&&!be;R.value!==void 0&&R.value===ve||Se?(I(se),Se&&(X.current=!0)):ye&&I(se)},[R.value]),J=y.useCallback(()=>M==null?void 0:M.focus(),[M]),re=y.useCallback((se,ve,be)=>{if(!se)return;const ye=!Q.current;ye&&(Q.current=!0);const Se=!X.current&&!be;(R.value!==void 0&&R.value===ve||Se||ye)&&U(se)},[R.value]),Ce=l===vy.Popper?by:tN,Me=Ce===by?{side:m,sideOffset:v,align:b,alignOffset:g,arrowPadding:x,collisionBoundary:S,collisionPadding:C,sticky:z,hideWhenDetached:E,avoidCollisions:T}:{};return h.jsx(H3,{scope:o,content:M,viewport:D,onViewportChange:k,itemRefCallback:Z,selectedItem:L,onItemLeave:J,itemTextRefCallback:re,focusSelectedItem:ee,selectedItemText:Y,position:l,isPositioned:me,searchRef:Be,children:h.jsx(xg,{as:Jj,allowPinchZoom:!0,children:h.jsx(bS,{asChild:!0,trapped:R.open,onMountAutoFocus:se=>{se.preventDefault()},onUnmountAutoFocus:je(c,se=>{var ve;(ve=R.trigger)==null||ve.focus({preventScroll:!0}),se.preventDefault()}),children:h.jsx(pg,{asChild:!0,disableOutsidePointerEvents:!0,onEscapeKeyDown:u,onPointerDownOutside:d,onFocusOutside:se=>se.preventDefault(),onDismiss:()=>R.onOpenChange(!1),children:h.jsx(Ce,{role:"listbox",id:R.contentId,"data-state":R.open?"open":"closed",dir:R.dir,onContextMenu:se=>se.preventDefault(),...A,...Me,onPlaced:()=>ue(!0),ref:_,style:{display:"flex",flexDirection:"column",outline:"none",...A.style},onKeyDown:je(A.onKeyDown,se=>{const ve=se.ctrlKey||se.altKey||se.metaKey;if(se.key==="Tab"&&se.preventDefault(),!ve&&se.key.length===1&&O(se.key),["ArrowUp","ArrowDown","Home","End"].includes(se.key)){let ye=de().filter(Se=>!Se.disabled).map(Se=>Se.ref.current);if(["ArrowUp","End"].includes(se.key)&&(ye=ye.slice().reverse()),["ArrowUp","ArrowDown"].includes(se.key)){const Se=se.target,F=ye.indexOf(Se);ye=ye.slice(F+1)}setTimeout(()=>ce(ye)),se.preventDefault()}})})})})})})},"SelectContentImpl")),tN=y.forwardRef(it(function(n,r){const{__scopeSelect:o,onPlaced:l,...c}=n,u=Gr(Xo,o),d=Wo(Xo,o),[m,v]=y.useState(null),[b,g]=y.useState(null),x=Ze(r,g),S=Hd(o),C=y.useRef(!1),z=y.useRef(!0),{viewport:E,selectedItem:T,selectedItemText:A,focusSelectedItem:R}=d,M=y.useCallback(()=>{if(u.trigger&&u.valueNode&&m&&b&&E&&T&&A){const _=u.trigger.getBoundingClientRect(),L=b.getBoundingClientRect(),I=u.valueNode.getBoundingClientRect(),Y=A.getBoundingClientRect();if(u.dir!==Dj.RTL){const be=Y.left-L.left,ye=I.left-be,Se=_.left-ye,F=_.width+Se,ne=Math.max(F,L.width),ze=window.innerWidth-Fa,Ne=Tm(ye,[Fa,Math.max(Fa,ze-ne)]);m.style.minWidth=F+"px",m.style.left=Ne+"px"}else{const be=L.right-Y.right,ye=window.innerWidth-I.right-be,Se=window.innerWidth-_.right-ye,F=_.width+Se,ne=Math.max(F,L.width),ze=window.innerWidth-Fa,Ne=Tm(ye,[Fa,Math.max(Fa,ze-ne)]);m.style.minWidth=F+"px",m.style.right=Ne+"px"}const U=S(),de=window.innerHeight-Fa*2,me=E.scrollHeight,ue=window.getComputedStyle(b),X=parseInt(ue.borderTopWidth,10),le=parseInt(ue.paddingTop,10),Q=parseInt(ue.borderBottomWidth,10),ce=parseInt(ue.paddingBottom,10),ee=X+le+me+ce+Q,xe=Math.min(T.offsetHeight*5,ee),oe=window.getComputedStyle(E),Be=parseInt(oe.paddingTop,10),O=parseInt(oe.paddingBottom,10),Z=_.top+_.height/2-Fa,J=de-Z,re=T.offsetHeight/2,Ce=T.offsetTop+re,Me=X+le+Ce,se=ee-Me;if(Me<=Z){const be=U.length>0&&T===U[U.length-1].ref.current;m.style.bottom="0px";const ye=b.clientHeight-E.offsetTop-E.offsetHeight,Se=Math.max(J,re+(be?O:0)+ye+Q),F=Me+Se;m.style.height=F+"px"}else{const be=U.length>0&&T===U[0].ref.current;m.style.top="0px";const Se=Math.max(Z,X+E.offsetTop+(be?Be:0)+re)+se;m.style.height=Se+"px",E.scrollTop=Me-Z+E.offsetTop}m.style.margin=`${Fa}px 0`,m.style.minHeight=xe+"px",m.style.maxHeight=de+"px",l==null||l(),requestAnimationFrame(()=>C.current=!0)}},[S,u.trigger,u.valueNode,m,b,E,T,A,u.dir,l]);$t(()=>M(),[M]);const[N,D]=y.useState();$t(()=>{b&&D(window.getComputedStyle(b).zIndex)},[b]);const k=y.useCallback(_=>{_&&z.current===!0&&(M(),R==null||R(),z.current=!1)},[M,R]);return h.jsx(nN,{scope:o,contentWrapper:m,shouldExpandOnScrollRef:C,onScrollButtonChange:k,children:h.jsx("div",{ref:v,style:{display:"flex",flexDirection:"column",position:"fixed",zIndex:N},children:h.jsx(et.div,{...c,ref:x,style:{boxSizing:"border-box",maxHeight:"100%",...c.style}})})})},"SelectItemAlignedPosition")),by=y.forwardRef(it(function(n,r){const{__scopeSelect:o,align:l="start",collisionPadding:c=Fa,...u}=n,d=Ig(o);return h.jsx(Mg,{...d,...u,ref:r,align:l,collisionPadding:c,style:{boxSizing:"border-box",...u.style,"--radix-select-content-transform-origin":"var(--radix-popper-transform-origin)","--radix-select-content-available-width":"var(--radix-popper-available-width)","--radix-select-content-available-height":"var(--radix-popper-available-height)","--radix-select-trigger-width":"var(--radix-popper-anchor-width)","--radix-select-trigger-height":"var(--radix-popper-anchor-height)"}})},"SelectPopperPosition")),[nN,Hg]=Ko(Xo,{}),xy="SelectViewport",aN=y.forwardRef(it(function(n,r){const{__scopeSelect:o,nonce:l,...c}=n,u=Wo(xy,o),d=Hg(xy,o),m=Ze(r,u.onViewportChange),v=y.useRef(0);return h.jsxs(h.Fragment,{children:[h.jsx("style",{dangerouslySetInnerHTML:{__html:"[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}"},nonce:l}),h.jsx(Id.Slot,{scope:o,children:h.jsx(et.div,{"data-radix-select-viewport":"",role:"presentation",...c,ref:m,style:{position:"relative",flex:1,overflow:"hidden auto",...c.style},onScroll:je(c.onScroll,b=>{const g=b.currentTarget,{contentWrapper:x,shouldExpandOnScrollRef:S}=d;if(S!=null&&S.current&&x){const C=Math.abs(v.current-g.scrollTop);if(C>0){const z=window.innerHeight-Fa*2,E=parseFloat(x.style.minHeight),T=parseFloat(x.style.height),A=Math.max(E,T);if(A<z){const R=A+C,M=Math.min(z,R),N=R-M;x.style.height=M+"px",x.style.bottom==="0px"&&(g.scrollTop=N>0?N:0,x.style.justifyContent="flex-end")}}}v.current=g.scrollTop})})})]})},"SelectViewport")),iN="SelectGroup",[rN,ZL]=Ko(iN),oN=y.forwardRef(it(function(n,r){const{__scopeSelect:o,...l}=n,c=bi();return h.jsx(rN,{scope:o,id:c,children:h.jsx(et.div,{role:"group","aria-labelledby":c,...l,ref:r})})},"SelectGroup")),Mm="SelectItem",[sN,V3]=Ko(Mm),lN=y.forwardRef(it(function(n,r){const{__scopeSelect:o,value:l,disabled:c=!1,textValue:u,...d}=n,m=Gr(Mm,o),v=Wo(Mm,o),b=m.value===l,[g,x]=y.useState(u??""),[S,C]=y.useState(!1),z=Wn(M=>{var N;return(N=v.itemRefCallback)==null?void 0:N.call(v,M,l,c)}),E=Ze(r,z),T=bi(),A=y.useRef("touch");function R(M){m.hasConsumerStoppedPropagationRef.current=M.isPropagationStopped(),m.onUserSelect(l),m.onOpenChange(!1)}return it(R,"handleSelect"),h.jsx(sN,{scope:o,value:l,disabled:c,textId:T,isSelected:b,onItemTextChange:y.useCallback(M=>{x(N=>N||((M==null?void 0:M.textContent)??"").trim())},[]),children:h.jsx(Id.ItemSlot,{scope:o,value:l,disabled:c,textValue:g,children:h.jsx(et.div,{role:"option","aria-labelledby":T,"data-highlighted":S?"":void 0,"aria-selected":b&&S,"data-state":b?"checked":"unchecked","aria-disabled":c||void 0,"data-disabled":c?"":void 0,tabIndex:c?void 0:-1,...d,ref:E,onFocus:je(d.onFocus,()=>C(!0)),onBlur:je(d.onBlur,()=>C(!1)),onClick:je(d.onClick,M=>{c||A.current!=="mouse"&&R(M)}),onPointerUp:je(d.onPointerUp,M=>{c||A.current==="mouse"&&R(M)}),onPointerDown:je(d.onPointerDown,M=>{A.current=M.pointerType}),onPointerMove:je(d.onPointerMove,M=>{var N;A.current=M.pointerType,c?(N=v.onItemLeave)==null||N.call(v):A.current==="mouse"&&M.currentTarget.focus({preventScroll:!0})}),onPointerLeave:je(d.onPointerLeave,M=>{var N;M.currentTarget===document.activeElement&&((N=v.onItemLeave)==null||N.call(v))}),onKeyDown:je(d.onKeyDown,M=>{var D;c||M.target!==M.currentTarget||((D=v.searchRef)==null?void 0:D.current)!==""&&M.key===" "||($j.includes(M.key)&&R(M),M.key===" "&&M.preventDefault())})})})})},"SelectItem")),Ef="SelectItemText",cN=y.forwardRef(it(function(n,r){const{__scopeSelect:o,className:l,style:c,...u}=n,d=Gr(Ef,o),m=Wo(Ef,o),v=V3(Ef,o),b=Hj(Ef,o),[g,x]=y.useState(null),S=Wn(R=>{var M;return(M=m.itemTextRefCallback)==null?void 0:M.call(m,R,v.value,v.disabled)}),C=Ze(r,x,v.onItemTextChange,S),z=g==null?void 0:g.textContent,E=y.useMemo(()=>h.jsx("option",{value:v.value,disabled:v.disabled,children:z},v.value),[v.disabled,v.value,z]),{onNativeOptionAdd:T,onNativeOptionRemove:A}=b;return $t(()=>(T(E),()=>A(E)),[T,A,E]),h.jsxs(h.Fragment,{children:[h.jsx(et.span,{id:v.textId,...u,ref:C}),v.isSelected&&d.valueNode&&!d.valueNodeHasChildren&&!Yc(d.value)?ml.createPortal(u.children,d.valueNode):null]})},"SelectItemText")),uN="SelectItemIndicator",fN=y.forwardRef(it(function(n,r){const{__scopeSelect:o,...l}=n;return V3(uN,o).isSelected?h.jsx(et.span,{"aria-hidden":!0,...l,ref:r}):null},"SelectItemIndicator")),yy="SelectScrollUpButton",dN=y.forwardRef(it(function(n,r){const o=Wo(yy,n.__scopeSelect),l=Hg(yy,n.__scopeSelect),[c,u]=y.useState(!1),d=Ze(r,l.onScrollButtonChange);return $t(()=>{if(o.viewport&&o.isPositioned){let m=function(){const b=v.scrollTop>0;u(b)};it(m,"handleScroll");const v=o.viewport;return m(),v.addEventListener("scroll",m),()=>v.removeEventListener("scroll",m)}},[o.viewport,o.isPositioned]),c?h.jsx(B3,{...n,ref:d,onAutoScroll:()=>{const{viewport:m,selectedItem:v}=o;m&&v&&(m.scrollTop=m.scrollTop-v.offsetHeight)}}):null},"SelectScrollUpButton")),wy="SelectScrollDownButton",pN=y.forwardRef(it(function(n,r){const o=Wo(wy,n.__scopeSelect),l=Hg(wy,n.__scopeSelect),[c,u]=y.useState(!1),d=Ze(r,l.onScrollButtonChange);return $t(()=>{if(o.viewport&&o.isPositioned){let m=function(){const b=v.scrollHeight-v.clientHeight,g=Math.ceil(v.scrollTop)<b;u(g)};it(m,"handleScroll");const v=o.viewport;return m(),v.addEventListener("scroll",m),()=>v.removeEventListener("scroll",m)}},[o.viewport,o.isPositioned]),c?h.jsx(B3,{...n,ref:d,onAutoScroll:()=>{const{viewport:m,selectedItem:v}=o;m&&v&&(m.scrollTop=m.scrollTop+v.offsetHeight)}}):null},"SelectScrollDownButton")),B3=y.forwardRef(it(function(n,r){const{__scopeSelect:o,onAutoScroll:l,...c}=n,u=Wo("SelectScrollButton",o),d=y.useRef(null),m=Hd(o),v=y.useCallback(()=>{d.current!==null&&(window.clearInterval(d.current),d.current=null)},[]);return y.useEffect(()=>()=>v(),[v]),$t(()=>{var g;const b=m().find(x=>x.ref.current===document.activeElement);(g=b==null?void 0:b.ref.current)==null||g.scrollIntoView({block:"nearest"})},[m]),h.jsx(et.div,{"aria-hidden":!0,...c,ref:r,style:{flexShrink:0,...c.style},onPointerDown:je(c.onPointerDown,()=>{d.current===null&&(d.current=window.setInterval(l,50))}),onPointerMove:je(c.onPointerMove,()=>{var b;(b=u.onItemLeave)==null||b.call(u),d.current===null&&(d.current=window.setInterval(l,50))}),onPointerLeave:je(c.onPointerLeave,()=>{v()})})},"SelectScrollButtonImpl")),hN="SelectBubbleInput",mN=y.forwardRef(it(function({__scopeSelect:n,...r},o){const l=Gr(hN,n),{value:c,onValueChange:u,required:d,disabled:m,name:v,autoComplete:b,form:g,userSelection:x}=l,{nativeOptions:S,nativeSelectKey:C}=l,z=y.useRef(null),E=Ze(o,z),T=c??"",A=y.useRef(T),R=y.useRef(x),M=y.useRef(!1),N=Array.from(S).some(D=>(D.props.value??"")==="");return y.useEffect(()=>{const D=z.current;if(!D)return;const k=window.HTMLSelectElement.prototype,L=Object.getOwnPropertyDescriptor(k,"value").set,I=x!==null&&x!==R.current;R.current=x;const Y=A.current!==T;A.current=T;const U=I&&Y;if(I&&!Y&&x.value!==T&&!x.hasConsumerStoppedPropagation&&L){M.current=!0;try{L.call(D,x.value),D.dispatchEvent(new Event("change",{bubbles:!0}))}finally{M.current=!1,L.call(D,T)}return}const de=U&&!x.hasConsumerStoppedPropagation;if(Y&&L){const me=new Event("change",{bubbles:de});L.call(D,T),D.dispatchEvent(me)}},[T,x]),h.jsxs(et.select,{"aria-hidden":!0,required:d,tabIndex:-1,name:v,autoComplete:b,disabled:m,form:g,onChange:D=>{M.current||u(D.target.value)},...r,style:{...Qw,...r.style},ref:E,defaultValue:T,children:[Yc(c)&&!N?h.jsx("option",{value:""}):null,Array.from(S)]},C)},"SelectBubbleInput"));function U3(t){return typeof t=="function"}it(U3,"isFunction");function Yc(t){return t===""||t===void 0}it(Yc,"shouldShowPlaceholder");function Vg(t){const n=Wn(t),r=y.useRef(""),o=y.useRef(0),l=y.useCallback(u=>{const d=r.current+u;n(d);function m(v){r.current=v,window.clearTimeout(o.current),v!==""&&(o.current=window.setTimeout(()=>m(""),1e3))}it(m,"updateSearch"),m(d)},[n]),c=y.useCallback(()=>{r.current="",window.clearTimeout(o.current)},[]);return y.useEffect(()=>()=>window.clearTimeout(o.current),[]),[r,l,c]}it(Vg,"useTypeaheadSearch");function Bg(t,n,r){const l=n.length>1&&Array.from(n).every(v=>v===n[0])?n[0]:n,c=r?t.indexOf(r):-1;let u=Y3(t,Math.max(c,0));l.length===1&&(u=u.filter(v=>v!==r));const m=u.find(v=>v.textValue.toLowerCase().startsWith(l.toLowerCase()));return m!==r?m:void 0}it(Bg,"findNextItem");function Y3(t,n){return t.map((r,o)=>t[(n+o)%t.length])}it(Y3,"wrapArray");var gN=Object.defineProperty,Vr=(t,n)=>gN(t,"name",{value:n,configurable:!0}),Ug="Switch",[vN,QL]=pa(Ug),[bN,Yg]=vN(Ug);function X3(t){const{__scopeSwitch:n,checked:r,children:o,defaultChecked:l,disabled:c,form:u,name:d,onCheckedChange:m,required:v,value:b="on",internal_do_not_use_render:g}=t,[x,S]=Gi({prop:r,defaultProp:l??!1,onChange:m,caller:Ug}),[C,z]=y.useState(null),[E,T]=y.useState(null),[A,R]=y.useState(null),M=C?!!u||!!C.closest("form"):!0,N={checked:x,setChecked:S,disabled:c,control:C,setControl:z,name:d,form:u,value:b,userClick:A,onUserClick:R,required:v,defaultChecked:l,isFormControl:M,bubbleInput:E,setBubbleInput:T};return h.jsx(bN,{scope:n,...N,children:F3(g)?g(N):o})}Vr(X3,"SwitchProvider");var xN="SwitchTrigger",yN=y.forwardRef(Vr(function({__scopeSwitch:n,onClick:r,...o},l){const{control:c,form:u,value:d,disabled:m,checked:v,required:b,setControl:g,setChecked:x,onUserClick:S,isFormControl:C,bubbleInput:z}=Yg(xN,n),E=Ze(l,g),T=y.useRef(v);return y.useEffect(()=>{const A=u?c==null?void 0:c.ownerDocument.getElementById(u):c==null?void 0:c.form;if(A instanceof HTMLFormElement){const R=Vr(()=>x(T.current),"reset");return A.addEventListener("reset",R),()=>A.removeEventListener("reset",R)}},[c,u,x]),h.jsx(et.button,{type:"button",role:"switch","aria-checked":v,"aria-required":b,"data-state":Xg(v),"data-disabled":m?"":void 0,disabled:m,value:d,...o,ref:E,onClick:je(r,A=>{const R=A.isPropagationStopped();S({requestedChecked:!v,hasConsumerStoppedPropagation:R}),x(M=>!M),z&&C&&(R||A.stopPropagation())})})},"SwitchTrigger")),wN=y.forwardRef(Vr(function(n,r){const{__scopeSwitch:o,name:l,checked:c,defaultChecked:u,required:d,disabled:m,value:v,onCheckedChange:b,form:g,...x}=n;return h.jsx(X3,{__scopeSwitch:o,checked:c,defaultChecked:u,disabled:m,required:d,onCheckedChange:b,name:l,form:g,value:v,internal_do_not_use_render:({isFormControl:S})=>h.jsxs(h.Fragment,{children:[h.jsx(yN,{...x,ref:r,__scopeSwitch:o}),S&&h.jsx(EN,{__scopeSwitch:o})]})})},"Switch")),SN="SwitchThumb",CN=y.forwardRef(Vr(function(n,r){const{__scopeSwitch:o,...l}=n,c=Yg(SN,o);return h.jsx(et.span,{"data-state":Xg(c.checked),"data-disabled":c.disabled?"":void 0,...l,ref:r})},"SwitchThumb")),TN="SwitchBubbleInput",EN=y.forwardRef(Vr(function({__scopeSwitch:n,onClick:r,...o},l){const{control:c,userClick:u,checked:d,defaultChecked:m,required:v,disabled:b,name:g,value:x,form:S,bubbleInput:C,setBubbleInput:z}=Yg(TN,n),E=Ze(l,z),T=Td(c),A=y.useRef(!1),R=y.useRef(d),M=y.useRef(u),N=y.useRef(null);y.useEffect(()=>{const k=C;if(!k)return;const _=window.HTMLInputElement.prototype,I=Object.getOwnPropertyDescriptor(_,"checked").set;if(!I)return;const Y=R.current!==d;R.current=d;const U=u!==null&&u!==M.current;if(M.current=u,U)N.current=Y?null:u,Y&&I.call(k,d),k.dispatchEvent(new Event("click",{bubbles:!u.hasConsumerStoppedPropagation}));else if(Y){const de=N.current;N.current=null;const me=(de==null?void 0:de.requestedChecked)===d;A.current=!0,I.call(k,d),k.dispatchEvent(new Event("click",{bubbles:!(me&&de.hasConsumerStoppedPropagation)})),A.current=!1}},[C,d,u]);const D=y.useRef(d);return h.jsx(et.input,{type:"checkbox","aria-hidden":!0,defaultChecked:m??D.current,required:v,disabled:b,name:g,value:x,form:S,...o,tabIndex:-1,ref:E,onClick:je(r,k=>{A.current&&k.stopPropagation()}),style:{...o.style,...T,position:"absolute",pointerEvents:"none",opacity:0,margin:0,transform:"translateX(-100%)"}})},"SwitchBubbleInput"));function F3(t){return typeof t=="function"}Vr(F3,"isFunction");function Xg(t){return t?"checked":"unchecked"}Vr(Xg,"getState");var zN=Object.defineProperty,Qt=(t,n)=>zN(t,"name",{value:n,configurable:!0}),[Fg,JL]=pa("Tooltip",[xl]),Vd=xl(),MN="TooltipProvider",RN=700,Rm="tooltip.open",[AN,Gg]=Fg(MN),jN=Qt(t=>{const{__scopeTooltip:n,delayDuration:r=RN,skipDelayDuration:o=300,disableHoverableContent:l=!1,children:c}=t,u=y.useRef(!0),d=y.useRef(!1),m=y.useRef(0);return y.useEffect(()=>{const v=m.current;return()=>window.clearTimeout(v)},[]),h.jsx(AN,{scope:n,isOpenDelayedRef:u,delayDuration:r,onOpen:y.useCallback(()=>{o<=0||(window.clearTimeout(m.current),u.current=!1)},[o]),onClose:y.useCallback(()=>{o<=0||(window.clearTimeout(m.current),m.current=window.setTimeout(()=>u.current=!0,o))},[o]),isPointerInTransitRef:d,onPointerInTransitChange:y.useCallback(v=>{d.current=v},[]),disableHoverableContent:l,children:c})},"TooltipProvider"),Am="Tooltip",[NN,Xc]=Fg(Am),ON=Qt(t=>{const{__scopeTooltip:n,children:r,open:o,defaultOpen:l,onOpenChange:c,disableHoverableContent:u,delayDuration:d}=t,m=Gg(Am,t.__scopeTooltip),v=Vd(n),[b,g]=y.useState(null),[x,S]=y.useState(void 0),C=bi(),z=y.useRef(0),E=u??m.disableHoverableContent,T=d??m.delayDuration,A=y.useRef(!1),[R,M]=Gi({prop:o,defaultProp:l??!1,onChange:Qt(I=>{I?(m.onOpen(),document.dispatchEvent(new CustomEvent(Rm))):m.onClose(),c==null||c(I)},"onChange"),caller:Am}),N=y.useMemo(()=>R?A.current?"delayed-open":"instant-open":"closed",[R]),D=y.useCallback(()=>{window.clearTimeout(z.current),z.current=0,A.current=!1,M(!0)},[M]),k=y.useCallback(()=>{window.clearTimeout(z.current),z.current=0,M(!1)},[M]),_=y.useCallback(()=>{window.clearTimeout(z.current),z.current=window.setTimeout(()=>{A.current=!0,M(!0),z.current=0},T)},[T,M]);y.useEffect(()=>()=>{z.current&&(window.clearTimeout(z.current),z.current=0)},[]);const L=x??C;return h.jsx(jd,{...v,children:h.jsx(NN,{scope:n,contentId:L,setContentId:S,open:R,stateAttribute:N,trigger:b,onTriggerChange:g,onTriggerEnter:y.useCallback(()=>{m.isOpenDelayedRef.current?_():D()},[m.isOpenDelayedRef,_,D]),onTriggerLeave:y.useCallback(()=>{E?k():(window.clearTimeout(z.current),z.current=0)},[k,E]),onOpen:D,onClose:k,disableHoverableContent:E,children:r})})},"Tooltip"),Sy="TooltipTrigger",kN=y.forwardRef(Qt(function(n,r){const{__scopeTooltip:o,"aria-describedby":l,...c}=n,u=Xc(Sy,o),d=Gg(Sy,o),m=Vd(o),v=y.useRef(null),b=Ze(r,v,u.onTriggerChange),g=y.useRef(!1),x=y.useRef(!1),S=y.useCallback(()=>g.current=!1,[]);return y.useEffect(()=>()=>document.removeEventListener("pointerup",S),[S]),h.jsx(zg,{asChild:!0,...m,children:h.jsx(et.button,{"aria-describedby":u.open?t4(l,u.contentId):l,"data-state":u.stateAttribute,...c,ref:b,onPointerMove:je(n.onPointerMove,C=>{C.pointerType!=="touch"&&!x.current&&!d.isPointerInTransitRef.current&&(u.onTriggerEnter(),x.current=!0)}),onPointerLeave:je(n.onPointerLeave,()=>{u.onTriggerLeave(),x.current=!1}),onPointerDown:je(n.onPointerDown,()=>{u.open&&u.onClose(),g.current=!0,document.addEventListener("pointerup",S,{once:!0})}),onFocus:je(n.onFocus,()=>{g.current||u.onOpen()}),onBlur:je(n.onBlur,u.onClose),onClick:je(n.onClick,u.onClose)})})},"TooltipTrigger")),G3="TooltipPortal",[DN,_N]=Fg(G3,{forceMount:void 0}),$N=Qt(t=>{const{__scopeTooltip:n,forceMount:r,children:o,container:l}=t,c=Xc(G3,n);return h.jsx(DN,{scope:n,forceMount:r,children:h.jsx(Yr,{present:r||c.open,children:h.jsx(vg,{asChild:!0,container:l,children:o})})})},"TooltipPortal"),Oc="TooltipContent",LN=y.forwardRef(Qt(function(n,r){const o=_N(Oc,n.__scopeTooltip),{forceMount:l=o.forceMount,side:c="top",...u}=n,d=Xc(Oc,n.__scopeTooltip);return h.jsx(Yr,{present:l||d.open,children:d.disableHoverableContent?h.jsx(q3,{side:c,...u,ref:r}):h.jsx(PN,{side:c,...u,ref:r})})},"TooltipContent")),PN=y.forwardRef(Qt(function(n,r){const o=Xc(Oc,n.__scopeTooltip),l=Gg(Oc,n.__scopeTooltip),c=y.useRef(null),u=Ze(r,c),[d,m]=y.useState(null),{trigger:v,onClose:b}=o,g=c.current,{onPointerInTransitChange:x}=l,S=y.useCallback(()=>{m(null),x(!1)},[x]),C=y.useCallback((z,E)=>{const T=z.currentTarget,A={x:z.clientX,y:z.clientY},R=K3(A,T.getBoundingClientRect()),M=W3(A,R),N=Z3(E.getBoundingClientRect()),D=J3([...M,...N]);m(D),x(!0)},[x]);return y.useEffect(()=>()=>S(),[S]),y.useEffect(()=>{if(v&&g){const z=Qt(T=>C(T,g),"handleTriggerLeave"),E=Qt(T=>C(T,v),"handleContentLeave");return v.addEventListener("pointerleave",z),g.addEventListener("pointerleave",E),()=>{v.removeEventListener("pointerleave",z),g.removeEventListener("pointerleave",E)}}},[v,g,C,S]),y.useEffect(()=>{if(d){const z=Qt(E=>{const T=E.target,A={x:E.clientX,y:E.clientY},R=(v==null?void 0:v.contains(T))||(g==null?void 0:g.contains(T)),M=!Q3(A,d);R?S():M&&(S(),b())},"handleTrackPointerGrace");return document.addEventListener("pointermove",z),()=>document.removeEventListener("pointermove",z)}},[v,g,d,b,S]),h.jsx(q3,{...n,ref:u})},"TooltipContentHoverable")),IN=Xw("TooltipContent"),q3=y.forwardRef(Qt(function(n,r){const{__scopeTooltip:o,children:l,"aria-label":c,id:u,onEscapeKeyDown:d,onPointerDownOutside:m,...v}=n,b=Xc(Oc,o),g=Vd(o),{onClose:x}=b,[S,C]=y.useState(null),z=Ze(r,C);mg(S),y.useEffect(()=>(document.addEventListener(Rm,x),()=>document.removeEventListener(Rm,x)),[x]),y.useEffect(()=>{if(b.trigger){const T=Qt(A=>{A.target instanceof Node&&A.target.contains(b.trigger)&&x()},"handleScroll");return window.addEventListener("scroll",T,{capture:!0}),()=>window.removeEventListener("scroll",T,{capture:!0})}},[b.trigger,x]);const{setContentId:E}=b;return $t(()=>(E(u),()=>{E(void 0)}),[u,E]),h.jsx(pg,{asChild:!0,disableOutsidePointerEvents:!1,onEscapeKeyDown:d,onPointerDownOutside:m,onFocusOutside:T=>T.preventDefault(),onDismiss:x,children:h.jsxs(Mg,{"data-state":b.stateAttribute,role:c?void 0:"tooltip",id:c?void 0:b.contentId,...g,...v,ref:z,style:{...v.style,"--radix-tooltip-content-transform-origin":"var(--radix-popper-transform-origin)","--radix-tooltip-content-available-width":"var(--radix-popper-available-width)","--radix-tooltip-content-available-height":"var(--radix-popper-available-height)","--radix-tooltip-trigger-width":"var(--radix-popper-anchor-width)","--radix-tooltip-trigger-height":"var(--radix-popper-anchor-height)"},children:[h.jsx(IN,{children:l}),c?h.jsx(lM,{id:b.contentId,role:"tooltip",children:c}):null]})})},"TooltipContentImpl")),HN=y.forwardRef(Qt(function(n,r){const{__scopeTooltip:o,...l}=n,c=Vd(o);return h.jsx(UA,{...c,...l,ref:r})},"TooltipArrow"));function K3(t,n){const r=Math.abs(n.top-t.y),o=Math.abs(n.bottom-t.y),l=Math.abs(n.right-t.x),c=Math.abs(n.left-t.x);switch(Math.min(r,o,l,c)){case c:return"left";case l:return"right";case r:return"top";case o:return"bottom";default:throw new Error("unreachable")}}Qt(K3,"getExitSideFromRect");function W3(t,n,r=5){const o=[];switch(n){case"top":o.push({x:t.x-r,y:t.y+r},{x:t.x+r,y:t.y+r});break;case"bottom":o.push({x:t.x-r,y:t.y-r},{x:t.x+r,y:t.y-r});break;case"left":o.push({x:t.x+r,y:t.y-r},{x:t.x+r,y:t.y+r});break;case"right":o.push({x:t.x-r,y:t.y-r},{x:t.x-r,y:t.y+r});break}return o}Qt(W3,"getPaddedExitPoints");function Z3(t){const{top:n,right:r,bottom:o,left:l}=t;return[{x:l,y:n},{x:r,y:n},{x:r,y:o},{x:l,y:o}]}Qt(Z3,"getPointsFromRect");function Q3(t,n){const{x:r,y:o}=t;let l=!1;for(let c=0,u=n.length-1;c<n.length;u=c++){const d=n[c],m=n[u],v=d.x,b=d.y,g=m.x,x=m.y;b>o!=x>o&&r<(g-v)*(o-b)/(x-b)+v&&(l=!l)}return l}Qt(Q3,"isPointInPolygon");function J3(t){const n=t.slice();return n.sort((r,o)=>r.x<o.x?-1:r.x>o.x?1:r.y<o.y?-1:r.y>o.y?1:0),e4(n)}Qt(J3,"getHull");function e4(t){if(t.length<=1)return t.slice();const n=[];for(let o=0;o<t.length;o++){const l=t[o];for(;n.length>=2;){const c=n[n.length-1],u=n[n.length-2];if((c.x-u.x)*(l.y-u.y)>=(c.y-u.y)*(l.x-u.x))n.pop();else break}n.push(l)}n.pop();const r=[];for(let o=t.length-1;o>=0;o--){const l=t[o];for(;r.length>=2;){const c=r[r.length-1],u=r[r.length-2];if((c.x-u.x)*(l.y-u.y)>=(c.y-u.y)*(l.x-u.x))r.pop();else break}r.push(l)}return r.pop(),n.length===1&&r.length===1&&n[0].x===r[0].x&&n[0].y===r[0].y?n:n.concat(r)}Qt(e4,"getHullPresorted");function t4(...t){const n=new Set;for(const r of t)if(typeof r=="string")for(const o of String(r).trim().split(/\s+/))o&&n.add(o);return n.size>0?Array.from(n).join(" "):void 0}Qt(t4,"concatAriaDescribedby");function jm({delayDuration:t=0,...n}){return h.jsx(jN,{"data-slot":"tooltip-provider",delayDuration:t,...n})}function n4({...t}){return h.jsx(ON,{"data-slot":"tooltip",...t})}function a4({...t}){return h.jsx(kN,{"data-slot":"tooltip-trigger",...t})}function i4({className:t,sideOffset:n=0,children:r,...o}){return h.jsx($N,{children:h.jsxs(LN,{"data-slot":"tooltip-content",sideOffset:n,className:Ve("z-50 w-fit origin-(--radix-tooltip-content-transform-origin) animate-in rounded-md bg-foreground px-3 py-1.5 text-xs text-balance text-background fade-in-0 zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95",t),...o,children:[r,h.jsx(HN,{className:"z-50 size-2.5 translate-y-[calc(-50%_-_2px)] rotate-45 rounded-[2px] bg-foreground fill-foreground"})]})})}const VN=Et("figma/img.svg"),BN=Et("figma/imgImage1.png"),UN=Et("figma/imgGroup2363.svg"),YN=Et("figma/imgGroup2362.svg"),XN=Et("figma/img1.svg"),FN=Et("figma/imgGroup.svg"),GN=Et("figma/imgEllipse14299.svg"),qN=Et("figma/imgEllipse1.svg"),KN=Et("figma/imgDirectionCaretDown.svg"),WN=Et("figma/img2.svg"),ZN=Et("figma/imgSkillPuzzle.svg"),QN=Et("figma/imgTemplateLayout.svg"),JN=Et("figma/imgUpwardArrow.svg");function eO({className:t}){return h.jsx("div",{className:t||"relative size-[16px]","data-node-id":"1:38","data-name":"图标资产/方向/下",children:h.jsx("img",{alt:"",className:"absolute block inset-0 max-w-none size-full",src:VN})})}function ComposerRemove({label,onRemove,cornerBadge=false}) {
  function remove(event) {
    const input=event.currentTarget.closest('[data-node-id="7:25"]')?.querySelector("textarea");
    onRemove();
    input?.focus({preventScroll:true});
  }
  const icon=h.jsx($w,{"aria-hidden":true});
  return h.jsx("button",{className:"composer-token-remove",type:"button","aria-label":label,
    onClick:remove,onKeyDown:event=>{
      if (event.key==="Delete" || event.key==="Backspace") {event.preventDefault();remove(event);}
    },children:cornerBadge?h.jsx("span",{className:"composer-remove-badge","aria-hidden":true,children:icon}):icon});
}

function ComposerToken({name,kind,removeLabel,onRemove,icon}) {
  return h.jsxs("span",{className:"composer-token "+kind,"data-chip-name":name,children:[
    icon,
    h.jsx("span",{className:"composer-token-label",title:name,children:name}),
    h.jsx(ComposerRemove,{label:removeLabel,onRemove})
  ]});
}

function ComposerSourceIcon({collection,color}) {
  if (collection) return h.jsxs("svg",{className:"composer-collection-icon",viewBox:"0 0 24 24",width:22,height:24,
    fill:"none",stroke:"currentColor",strokeWidth:1.6,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":true,children:[
      h.jsx("path",{d:"M4 4h3v15H4zm6 0h3v15h-3zm5 2 3-.8 3.4 12.7-3 .8z"}),
      h.jsx("path",{d:"M3 21h18"})
    ]});
  return h.jsxs("svg",{className:"composer-attachment-icon","data-format":color,width:21,height:24,
    viewBox:"0 0 21 24",fill:"none","aria-hidden":true,children:[
      h.jsx("path",{d:"M5 2h7l5 5v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z",fill:"currentColor"}),
      h.jsx("path",{d:"M12 2v4a1 1 0 0 0 1 1h4M7 12h6m-6 4h4",stroke:"#fff",strokeWidth:1.3,strokeLinecap:"round"})
    ]});
}

function ComposerReferenceCard({token,onRemove,onOpen}) {
  const local=token.key==="attachments",collection=token.key==="knowledgeBases";
  const source=token.scope==="personal"?"个人知识库":"官方知识库";
  const meta=composerAttachmentMeta(token);
  const uploadState=local?(token.state||"ready"):undefined;
  const pending=uploadState==="pending", failed=uploadState==="failed";
  const type=local ? String(token.type||token.name.match(/\.([a-z0-9]+)$/i)?.[1]||"附件").toUpperCase() : meta.type;
  const count=token.ready ?? token.count;
  const detail=collection ? [source,count==null ? "" : token.total!=null && token.total!==count ?
    count+"/"+token.total+" 个文件可用" : count+" 个文件"] : [type,meta.size,local?"":source];
  const summary=failed?("添加失败"+(token.message?" · "+token.message:"")):pending?[type,"读取中"].join(" · "):detail.filter(Boolean).join(" · ");
  const content=[
    pending ? h.jsx("span",{className:"composer-upload-spinner","aria-hidden":true},"icon")
      : h.jsx(ComposerSourceIcon,{collection,color:meta.color},"icon"),
    h.jsxs("span",{className:"composer-token-copy",children:[
      h.jsx("span",{className:"composer-token-label",children:token.name}),
      h.jsx("small",{className:"composer-attachment-meta"+(local?" composer-upload-status":""),
        role:failed?"status":undefined,children:summary})
    ]},"copy")
  ];
  const bodyProps={className:"composer-reference-body",title:token.name+" · "+summary,children:content};
  return h.jsxs("div",{className:"research-source-chip composer-reference-card"+(local?" composer-attachment":""),
    "data-reference-kind":token.key,"data-upload-state":uploadState,children:[
      local ? h.jsx("div",bodyProps) : h.jsx("button",{...bodyProps,type:"button","aria-label":"查看"+token.name,onClick:()=>{
        onOpen({scope:token.scope==="personal"?"personal":"official",baseId:collection?token.id:token.baseId,fileId:token.fileId});
      }}),
      failed&&token.retry&&h.jsx("button",{type:"button",className:"composer-upload-retry",
        "aria-label":"重试添加「"+token.name+"」",onClick:token.retry,children:"重试"}),
      h.jsx(ComposerRemove,{cornerBadge:true,label:pending?"取消添加「"+token.name+"」":"从输入框移除资料「"+token.name+"」",
        onRemove:token.remove||(()=>onRemove(token))})
    ]});
}

function ComposerScrollRail({children,contentKey,railClass,trackClass,label,arrowLabel}) {
  const track=y.useRef(null);
  const [position,setPosition]=y.useState({start:true,end:true});
  y.useLayoutEffect(()=>{
    const el=track.current;
    if(!el)return;
    function measure() {
      const total=el.scrollWidth,start=el.scrollLeft<=1,end=el.scrollLeft+el.clientWidth>=total-1;
      setPosition(previous=>previous.start===start && previous.end===end ? previous : {start,end});
    }
    measure();
    const observer=new ResizeObserver(measure);
    observer.observe(el);
    for (const card of el.children) observer.observe(card);
    el.addEventListener("scroll",measure,{passive:true});
    return ()=>{observer.disconnect();el.removeEventListener("scroll",measure);};
  },[contentKey]);
  function arrow(back) {
    const unavailable=back?position.start:position.end;
    return h.jsx("button",{type:"button",className:"composer-reference-arrow","aria-label":(back?"向左浏览":"向右浏览")+arrowLabel,
      "data-direction":back?"back":"next","aria-disabled":unavailable,tabIndex:unavailable?-1:0,onClick:()=>{
        if(unavailable)return;
        const el=track.current;
        const current=el.scrollLeft,end=el.scrollWidth-el.clientWidth;
        const requested=Math.min(end,Math.max(0,current+(back?-1:1)*el.clientWidth*.8));
        let target=requested;
        if(requested>1&&requested<end-1){
          const origin=el.getBoundingClientRect().left-current;
          const stops=[0,...Array.from(el.children,card=>card.getBoundingClientRect().left-origin),end];
          const candidates=stops.filter(stop=>stop>=0&&stop<=end&&(back?stop<current-1:stop>current+1));
          target=candidates.reduce((nearest,stop)=>Math.abs(stop-requested)<Math.abs(nearest-requested)?stop:nearest,back?0:end);
        }
        el.scrollTo({left:target,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
      },children:h.jsx("svg",{width:15,height:15,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:1.5,
        strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":true,children:h.jsx("path",{d:back?"m10 4-4 4 4 4":"m6 4 4 4-4 4"})})});
  }
  return h.jsxs("div",{className:"composer-scroll-rail "+railClass,"data-can-scroll-start":!position.start,"data-can-scroll-end":!position.end,children:[
    arrow(true),
    h.jsx("div",{ref:track,className:"composer-scroll-track "+trackClass,role:"group","aria-label":label,children}),
    arrow(false)
  ]});
}

function ComposerReferenceStrip({tokens,onOpen,onRemove}) {
  if (!tokens.length)return null;
  const contentKey=JSON.stringify(tokens.map(token=>[token.key,token.scope,token.baseId,token.id,token.name,token.size,token.ready,token.total,token.state,token.message]));
  return h.jsx(ComposerScrollRail,{railClass:"composer-reference-rail",trackClass:"composer-reference-strip",
    label:"已选资料",arrowLabel:"资料",contentKey,children:tokens.map(token=>
      h.jsx(ComposerReferenceCard,{token,onRemove,onOpen},JSON.stringify([token.key,token.scope,token.baseId,token.id])))});
}
// Enable explicitly in a local development copy when exercising demo scenarios.
const ENABLE_LOCAL_DEMO_CONSOLE = false;
const showDemoConsole = ENABLE_LOCAL_DEMO_CONSOLE && location.origin === "http://127.0.0.1:8791";
const TemplatePanel=createTemplatePanel(y);
const {TemplateEntry,TemplateSwitch}=createTemplateComposer(y,ComposerScrollRail);
const writingExperts = [
  {updated:"2026-12-13",name:"产业研究专家",category:"产业分析",icon:"industry",tone:"产业研究",description:"梳理产业链上下游、市场规模和关键企业，判断行业增长动力与发展趋势。"},
  {updated:"2026-12-13",name:"政策研究专家",category:"政策研究",icon:"policy",tone:"政策分析",description:"解读政策条款与适用范围，对比各地政策差异，分析对企业和产业的影响。"},
  {updated:"2026-12-13",name:"风险评估专家",category:"战略决策",icon:"argument",tone:"观点论证",description:"识别市场、技术与合规风险，按发生概率和影响程度排序，提出应对建议。"},
  {updated:"2026-12-13",name:"竞争格局分析专家",category:"企业对标",icon:"strategy",tone:"战略分析",description:"对比主要竞争者的产品、市场份额与竞争优势，寻找差异化机会。"}
];
const galleryCategories=window.WorkbenchSkills.categories;
const expertTasks={
  industry:{skillIds:["industry","technology","deep-research","evidence","writer"],
    scenarios:[["产业招商","编制区域产业链图谱，识别招商缺口"],["市场进入","评估新产品进入目标市场的潜力"],["产业规划","为产业规划筛选重点发展方向"]],
    examples:[
    "梳理[研究范围][产业]的上下游环节，列出每个环节的代表企业和关键瓶颈。",
    "估算[地区][时间范围][产品]的市场规模，注明数据来源和计算方法。",
    "分析[预测周期][行业]的需求变化，列出值得跟踪的三个指标。"]},
  policy:{skillIds:["policy","evidence","argument","writer"],
    scenarios:[["政策解读","解读新出台的产业扶持政策"],["区域选址","比较不同地区的补贴和落地条件"],["项目申报","核对企业申报资格与材料要求"]],
    examples:[
    "解读[政策层级]政策《[政策名称]》，列出适用对象、支持标准和申报期限。",
    "比较[城市甲]和[城市乙]对[产业]的扶持政策，标注条款出处。",
    "根据[企业情况]核对申报条件，并整理还需准备的材料。"]},
  argument:{skillIds:["evidence","argument","technology","strategy"],
    scenarios:[["项目立项","项目立项前评估技术可行性"],["供应链应急","核心供应商变动时评估断供影响"],["业务扩张","业务扩张前梳理合规风险"]],
    examples:[
    "评估[项目]的[风险类型]风险，按可能性和影响程度分级。",
    "如果核心供应商停供[停供时长]，[项目]会受到哪些影响？请提出备选方案。",
    "为[业务]制定风险监测清单，列出预警信号和对应措施。"]},
  strategy:{skillIds:["strategy","industry","deep-research"],
    scenarios:[["新品上市","新品上市前对比竞品定位"],["战略制定","制定年度战略时研判市场格局"],["需求挖掘","寻找竞争对手尚未覆盖的客户需求"]],
    examples:[
    "对比[公司甲]和[公司乙]的[对比维度]。",
    "整理[行业]主要企业的市场份额，注明统计时间和口径。",
    "结合[产品]的目标用户，找出竞争对手尚未满足的需求。"]}
};
function expertSkills(expert){
  return expertTasks[expert.icon].skillIds.map(id=>M1.find(skill=>skill.id===id)).filter(Boolean);
}
function ExpertBolt(){
  return h.jsx("svg",{width:16,height:16,viewBox:"0 0 24 24",stroke:"currentColor",strokeWidth:1.7,strokeLinejoin:"round",fill:"none","aria-hidden":true,
    children:h.jsx("path",{d:"M13.5 2.5a.7.7 0 0 0-1.2-.5L3.7 12.4a1 1 0 0 0 .8 1.6h6v7.5a.7.7 0 0 0 1.2.5l8.6-10.4a1 1 0 0 0-.8-1.6h-6Z"})});
}
function ExpertTags({title,items,showCount}){
  return h.jsxs("section",{className:"expert-tag-section",children:[
    h.jsxs("h3",{children:[title,showCount && h.jsxs("span",{children:[h.jsx(ExpertBolt,{}),items.length+"个技能"]})]}),
    h.jsx("ul",{children:items.map(item=>h.jsxs("li",{children:[h.jsx(ExpertBolt,{}),item]},item))})
  ]});
}
const expertOutlines={
  industry:[
    ["产业发展概述","基本概念及分类","细分种类及区别","产业发展背景及总体情况"],
    ["产业链全景分析","产业链结构","上游关键资源、原材料或基础投入","中游核心产品与服务、关键工艺及配套能力","下游应用场景及客户需求","产业链关键环节及技术瓶颈"],
    ["产业企业布局","产业链主要企业分布","上游供应企业布局","中游核心产品与服务提供商布局","设备、零部件及专业服务企业布局","国内外重点企业对比"],
    ["技术创新与科研布局","主要技术路线","专利申请及技术发展趋势","论文及科研成果分布","重点高校、科研机构和人才团队","重点企业研发进展"],
    ["区域产业布局","国内重点省市产业布局","企业及项目分布","高校及科研机构分布","重点区域产业发展特点"],
    ["产业政策分析","国家层面产业政策","地方产业政策","政策支持方向","不同区域政策对比"],
    ["市场与产业化进展","市场发展情况","企业产业化进展","中试及生产项目布局","国内外产业化进程对比"],
    ["产业发展趋势与机会分析","技术发展趋势","产业链发展趋势","重点材料及设备机会","区域产业发展机会","产业发展面临的挑战"]
  ],
  policy:[
    ["政策背景与研究范围","政策出台背景","研究对象与适用范围"],
    ["政策体系与演变","国家政策梳理","地方配套政策","政策效力与时间线"],
    ["核心条款解读","支持对象与条件","支持方式与标准","申报流程与时限"],
    ["区域政策对比","政策工具与覆盖范围","地区差异与适用条件"],
    ["政策影响与行动建议","对产业和企业的影响","申报准备与注意事项"]
  ],
  argument:[
    ["评估范围与依据","项目目标与边界","评估标准与假设"],
    ["风险识别","市场与需求风险","技术与供应链风险","政策与合规风险"],
    ["风险分级","发生可能性","影响程度","重点风险清单"],
    ["情景推演","关键变量与触发条件","风险传导路径"],
    ["应对与监测","预防措施与应急预案","预警指标与复核周期"]
  ],
  strategy:[
    ["市场界定","产品与客户范围","对标企业筛选"],
    ["市场竞争结构","市场份额与集中度","进入壁垒与替代威胁"],
    ["重点企业对比","产品定位与价格","技术与服务能力","渠道与客户结构"],
    ["竞争优势与差距","核心资源对比","优势可持续性"],
    ["差异化机会","未满足的客户需求","切入路径与验证条件"]
  ]
};
function ExpertOutline({chapters,panelId,onBack}){
  return h.jsxs("aside",{id:panelId,className:"expert-outline","aria-label":"报告大纲",children:[
    h.jsxs("header",{children:[
      h.jsx("h3",{children:"报告大纲"}),
      h.jsx("button",{type:"button",onClick:onBack,children:"收起大纲"})
    ]}),
    h.jsx("div",{className:"expert-chapters",children:chapters.map(([title,...sections],i)=>
      h.jsxs("details",{open:true,children:[
        h.jsxs("summary",{children:[h.jsx("span",{children:"第"+"一二三四五六七八"[i]+"章"}),title]}),
        h.jsx("ol",{children:sections.map((text,j)=>h.jsxs("li",{children:[
          h.jsx("span",{children:(i+1)+"."+(j+1)}),text
        ]},text))})
      ]},title))})
  ]});
}
function ExpertDialog({expert,onDismiss,onSummon}) {
  const [expanded,setExpanded]=y.useState(false);
  const trigger=y.useRef(null),panelId=y.useId();
  const chapters=expertOutlines[expert.icon];
  function toggleOutline(){
    setExpanded(!expanded);
    requestAnimationFrame(()=>{if(expanded) trigger.current?.focus({preventScroll:true});
      else ref.current?.querySelector(".expert-outline button")?.focus({preventScroll:true});});
  }
  const ref=y.useRef(null), id=y.useId();
  const {examples,scenarios}=expertTasks[expert.icon];
  const skills=expertSkills(expert);
  y.useLayoutEffect(()=>{
    const dialog=ref.current;
    dialog.showModal();
    return ()=>dialog.close();
  },[]);
  function useExpert(example){
    onDismiss();
    onSummon(expert,example);
  }
  return ml.createPortal(h.jsx("dialog",{ref,className:"expert-dialog","aria-labelledby":id,
    onCancel:onDismiss,onClick:event=>{if(event.target===ref.current)onDismiss();},
    "data-expanded":expanded,
    children:h.jsxs("div",{className:"expert-panels",children:[
      h.jsxs("div",{className:"expert-body",children:[
      h.jsx("button",{type:"button",className:"expert-close","aria-label":"关闭专家详情",onClick:onDismiss,children:"×"}),
      h.jsxs("header",{children:[
        h.jsx("span",{className:"skill-gallery-icon","data-category":expert.tone,children:h.jsx("img",{src:Et("icons/skills/"+expert.icon+".svg"),width:44,height:44,alt:""})}),
        h.jsxs("div",{children:[
          h.jsx("h2",{id,children:expert.name}),
          h.jsx("time",{className:"expert-updated",dateTime:expert.updated,children:"最近更新 "+expert.updated})
        ]})
      ]}),
      h.jsx("p",{children:expert.description}),
      h.jsxs("button",{type:"button",className:"expert-outline-link",ref:trigger,"aria-expanded":expanded,"aria-controls":panelId,onClick:toggleOutline,children:[
        h.jsxs("svg",{width:18,height:18,viewBox:"0 0 20 20",stroke:"currentColor",strokeWidth:1.6,strokeLinecap:"round","aria-hidden":true,children:[
          h.jsx("path",{d:"M7 5h10M7 10h10M7 15h10M3 5h.3M3 10h.3M3 15h.3"})]}),
        expanded?"收起大纲":"查看大纲",h.jsx("span",{children:"共 "+chapters.length+" 章"}),
        h.jsx("svg",{width:16,height:16,viewBox:"0 0 16 16",stroke:"currentColor",strokeWidth:1.5,fill:"none","aria-hidden":true,children:h.jsx("path",{d:expanded?"M10 3 5 8l5 5":"m6 3 5 5-5 5"})})
      ]}),
      h.jsx(ExpertTags,{title:"包含技能",items:skills.map(skill=>skill.name),showCount:true}),
      h.jsxs("h3",{children:[
        h.jsx("svg",{width:20,height:20,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.7,strokeLinecap:"round","aria-hidden":true,children:h.jsx("path",{d:"M9 17c0-3-4-4-4-9a7 7 0 0 1 14 0c0 5-4 6-4 9H9m1 3h4m-3 2h2"})}),
        "专家帮你做"
      ]}),
      ...examples.map(text=>h.jsxs("button",{type:"button",className:"expert-example",onClick:()=>useExpert(text),children:[
        h.jsx("span",{children:"“"+text+"”"}),h.jsx("span",{"aria-hidden":true,children:"↗"})
      ]},text)),
      h.jsx("h3",{children:"适用场景"}),
      h.jsx("dl",{className:"skill-detail-scenarios",children:scenarios.map(([name,description])=>
        h.jsxs("div",{children:[h.jsx("dt",{children:name}),h.jsx("dd",{children:description})]},name))}),
      h.jsx("footer",{children:h.jsx("button",{type:"button",className:"expert-summon",onClick:()=>useExpert(""),children:"召唤"})})
      ]}),
      expanded && h.jsx(ExpertOutline,{chapters,panelId,onBack:toggleOutline})
    ]})
  }),document.body);
}
function ComposerExpert({expert,onRemove}) {
  return h.jsxs("span",{className:"composer-expert",children:[
    h.jsx("span",{className:"skill-gallery-icon","data-category":expert.tone,children:
      h.jsx("img",{src:Et("icons/skills/"+expert.icon+".svg"),alt:"",width:16,height:16})}),
    expert.name,
    h.jsx("button",{type:"button",className:"composer-expert-remove",title:"移除专家，保留提示词",
      "aria-label":"移除"+expert.name,onClick:onRemove,children:"×"})
  ]});
}
function GalleryControls({kind,query,setQuery,type,onType,search}) {
  const placeholder=kind==="专家"?"搜索专家、领域或场景":"搜索技能、领域或场景";
  return h.jsxs("div", {className:"skill-gallery-filters library-filter-controls",role:"group","aria-label":kind+"筛选",children:[
          h.jsxs("label", {className:"skill-gallery-search", children:[
            h.jsxs("svg", {width:16,height:16,viewBox:"0 0 20 20",fill:"none",stroke:"currentColor",strokeWidth:1.7,
              strokeLinecap:"round","aria-hidden":true,children:[
                h.jsx("circle",{cx:8.5,cy:8.5,r:6}),h.jsx("path",{d:"m13 13 4.5 4.5"})]}),
            h.jsx("input", {ref:search,type:"search",className:"lib-field","aria-label":placeholder,
              placeholder:placeholder,value:query,onChange:event=>setQuery(event.target.value)})
          ]}),
          onType && h.jsx("div",{className:"gallery-type",role:"group","aria-label":"技能类型",children:Object.keys(galleryCategories).map(label=>
            h.jsx("button",{type:"button","aria-pressed":type===label,onClick:()=>onType(label),children:label},label))})
        ]});
}
function ExpertGallery({onSummon,category,setCategory}) {
  const [selected,select]=y.useState(null);
  const strip=y.useRef(null);
  const [query,setQuery]=y.useState("");
  const search=y.useRef(null);
  const term=query.trim().toLocaleLowerCase();
  const experts=writingExperts.filter(e=>
    (category==="全部" || e.category===category) &&
    [e.name,e.category,e.description,...expertTasks[e.icon].scenarios.flat(),...expertTasks[e.icon].examples,...expertSkills(e).map(skill=>skill.name)].join(" ").toLocaleLowerCase().includes(term));

  function choice(label,current,change) {
    return h.jsx("button",{type:"button","aria-pressed":current===label,onClick:()=>change(label),children:label},label);
  }
  return h.jsxs("section",{className:"skill-gallery expert-gallery flex flex-col items-start","data-node-id":"7:100","aria-label":"召唤专家",children:[
    h.jsxs("header",{className:"resource-header",children:[
      h.jsxs("div",{className:"skill-gallery-toolbar",children:[
        h.jsx("div",{className:"skill-gallery-heading",children:h.jsx("h2",{children:"召唤专家"})}),
        h.jsx(GalleryControls,{kind:"专家",query,setQuery,search})
      ]}),
      h.jsx(SkillCategoryStrip,{strip,label:"专家分类",children:["全部",...galleryCategories.业务].map(label=>choice(label,category,setCategory))})
    ]}),
    !experts.length && h.jsxs("div",{className:"skill-search-empty",children:[
      h.jsx("p",{role:"status",children:term?"没有找到匹配的专家":"该分类下暂无专家"}),
      h.jsx("button",{type:"button",onClick:()=>{setQuery("");setCategory("全部");search.current?.focus();},children:"清空筛选"})
    ]}),
    h.jsx("div",{className:"skill-grid",children:experts.map(expert=>
      h.jsxs(l$, {className:"skill-card expert-card",role:"article","aria-label":expert.name,
        onClick:event=>{
          if(event.target.closest("button") || window.getSelection()?.toString())return;
          event.currentTarget.querySelector(".skill-card-title-button").focus({preventScroll:true});
          select(expert);
        },children:[
        h.jsxs(_o,{children:[
          h.jsxs($o,{role:"heading","aria-level":3,children:[
            h.jsx("span",{className:"skill-gallery-icon","data-category":expert.tone,children:h.jsx("img",{src:Et("icons/skills/"+expert.icon+".svg"),alt:"",width:20,height:20})}),
            h.jsx("button",{type:"button",className:"skill-card-title-button","aria-haspopup":"dialog",onClick:()=>select(expert),children:expert.name}),
            h.jsxs("span",{className:"expert-count",children:[h.jsx(ExpertBolt,{}),expertSkills(expert).length+"个技能"]})
          ]}),
          h.jsx(c$,{children:h.jsx("button",{type:"button",className:"expert-summon","aria-label":"召唤"+expert.name,onClick:()=>onSummon(expert),children:"召唤"})})
        ]}),
        h.jsx(Zs,{children:h.jsx(rl,{children:expert.description})})
      ]},expert.name)
    )}),
    selected && h.jsx(ExpertDialog,{expert:selected,onDismiss:()=>select(null),onSummon})
  ]});
}
function summonExpertDraft(previous,lastExample,nextExample) {
  const body=previous.replace(/^请以（(?:产业研究|政策研究|风险评估|竞争格局分析)专家）的身份，/,"");
  if(lastExample && body.includes(lastExample)) return body.replace(lastExample,()=>nextExample);
  if(body.includes(nextExample)) return body;
  return body ? body+"\n"+nextExample : nextExample;
}
function SkillCategoryStrip({strip, children, label="技能分类"}) {
  y.useLayoutEffect(()=>{
    const el=strip.current;
    function updateEdges(){
      el.dataset.fadeLeft=String(el.scrollLeft>1);
      el.dataset.fadeRight=String(el.scrollWidth-el.clientWidth-el.scrollLeft>1);
    }
    updateEdges();
    const observer=new ResizeObserver(updateEdges);
    observer.observe(el);
    for(const button of el.children) observer.observe(button);
    el.addEventListener("scroll",updateEdges,{passive:true});
    return ()=>{observer.disconnect();el.removeEventListener("scroll",updateEdges);};
  },[]);
  return h.jsx("div",{className:"skill-category-strip",ref:strip,role:"group","aria-label":label,"data-node-id":"7:75",children});
}
function WorkbenchModelPane() {
  const host=y.useRef(null);
  y.useLayoutEffect(()=>{
    const previousTitle=document.title;
    document.title="模型管理｜深圳国际科技信息中心";
    window.WorkbenchModelManagement.mount(host.current);
    return ()=>{
      window.WorkbenchModelManagement.unmount();
      document.title=previousTitle;
    };
  },[]);
  return h.jsx("section",{id:"model-management-view","aria-label":"模型管理",ref:host});
}
function WritingToolIcon({name}) {
  return h.jsx("img",{
    className:"writing-tool-icon",src:Et(`icons/sidebar/${name}.svg`),
    width:20,height:20,alt:"",draggable:false
  });
}
function tO({templateUI,onAction:t,prompt:n,setPrompt:r,model:o,modelRequired,project:c,projectMode:m,collapsed:v,closedGroups:b,selectedReport:g,skillGallery,expertGallery,generatedReport:S,background:C,renderDropdown:z,renderComposer:E,projectTree:T,generating:A,mobile:R,sessionHeader,outlineActive,libraryPage,libraryContent,workflowActive:M=!1,renderTokens,referenceStrip,hasReferences,researchControls,composerAddMenu,domainTags,sendingResearch}){const _=w6();
const workflowOrLibrary = M || Boolean(libraryPage);
  const dockedClarification = M && !sessionHeader && !libraryPage;
  const paneRef=y.useRef(null);
  function scrollToWritingTop(event) {
    const pane=paneRef.current;
    if (!pane) return;
    if (event.detail===0) pane.focus({preventScroll:true});
    pane.scrollTo({top:0,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
  }
  const templateSurface=!libraryPage && !M;
  y.useEffect(()=>{
    if (!templateSurface) return;
    const pane=paneRef.current;
    const composer=pane?.querySelector('[data-node-id="7:25"]');
    if (!composer) return;
    const observer=new IntersectionObserver(entries=>{
      const entry=entries.at(-1);
      pane.toggleAttribute("data-composer-above", !entry.isIntersecting && entry.boundingClientRect.bottom <= entry.rootBounds.top);
    },{root:pane});
    observer.observe(composer);
    return ()=>{
      observer.disconnect();
      pane.removeAttribute("data-composer-above");
    };
  },[templateSurface]);
  const templateLayout=templateSurface || libraryPage==="templates";
  const narrowSurface=templateLayout && templateUI.draft.narrow;
  const visiblePanel=templateSurface && templateUI.draft.tplMode && templateUI.draft.panelOpen;
  const autoCollapse=templateSurface && !narrowSurface && visiblePanel && templateUI.compactDesktop;
  const projectListOpen=narrowSurface ? templateUI.draft.projectDrawerOpen : (R ? v : !v && !autoCollapse);
  const projectRef=y.useRef(null);
  const projectButton=y.useRef(null);
  function toggleProject(){
    if (narrowSurface) templateUI.dispatch({type:"TOGGLE_PROJECT_DRAWER"});
    else if (autoCollapse) {
      // A manual reopen takes precedence over the panel's temporary collapse.
      templateUI.dispatch({type:"COLLAPSE_PANEL"});
      if (v) t("collapse","");
    } else t("collapse","");
  }
  y.useLayoutEffect(()=>{
    if(!narrowSurface || !projectListOpen) return;
    const panel=projectRef.current;
    const controls=()=>Array.from(panel.querySelectorAll('button:not([disabled]):not([tabindex="-1"]),[href],[tabindex="0"]')).filter(el=>el.getClientRects().length);
    controls()[0]?.focus({preventScroll:true});
    function trap(event) {
      if (event.defaultPrevented || document.querySelector('[role="menu"],dialog[open]')) return;
      if (event.key==="Escape"){
        event.preventDefault();templateUI.dispatch({type:"TOGGLE_PROJECT_DRAWER"});
        projectButton.current?.focus({preventScroll:true});
      } else if (event.key==="Tab"){
        const items=controls(), first=items[0], last=items.at(-1);
        if(event.shiftKey && document.activeElement===first){event.preventDefault();last?.focus();}
        if(!event.shiftKey && document.activeElement===last){event.preventDefault();first?.focus();}
      }
    }
    panel.addEventListener("keydown",trap);
    return ()=>panel.removeEventListener("keydown",trap);
  },[narrowSurface,projectListOpen]);

  const toggleLabel=projectListOpen?"收起写作侧栏":"展开写作侧栏";
  const projectToggleProps={
    type:"button",ref:projectButton,onClick:toggleProject,"aria-controls":"writing-project-panel",
    "aria-expanded":projectListOpen,"aria-label":toggleLabel,title:toggleLabel
  };

const sidebarId=y.useId();
function handleViewTabKey(event) {
  const next=event.key==="Home" ? "项目" : event.key==="End" ? "最近" :
    ["ArrowLeft","ArrowRight"].includes(event.key) ? (m==="项目"?"最近":"项目") : null;
  if (!next) return;
  event.preventDefault();
  t("projectMode",next);
  document.getElementById(sidebarId+"-"+next)?.focus();
}
const reviewCount=templateUI.templates.filter(item=>!item.official&&item.status==="review").length;
const sendDisabled = !n.trim() || A || modelRequired || sendingResearch;
function sendPrompt() {
  if (!sendDisabled) t("send", "");
}
function handlePromptKeyDown(event) {
  if (event.key !== "Enter" || event.shiftKey || event.altKey) return;
  if (event.nativeEvent.isComposing || event.nativeEvent.keyCode === 229) return;
  event.preventDefault();
  if (!event.repeat) sendPrompt();
}
const projectToggle=h.jsx("button",{...projectToggleProps,
  className:"workspace-project-toggle",children:h.jsx("img",{src:UN,alt:"",width:16,height:16})});
return y.useEffect(()=>{
  const panel=document.querySelector('[data-node-id="1:69"]');
  if(panel && workflowOrLibrary){panel.scrollTop=0;panel.dataset.resourceSticky="false";}
},[workflowOrLibrary,libraryPage]),h.jsxs("div",{className:"strategy-workspace bg-[#d8e7fc] relative size-full","data-workspace-view":libraryPage==="templates"?"templates":libraryPage?"library":"report","data-node-id":"1:60","data-name":"高端智库","data-collapsed":narrowSurface ? false : (v || autoCollapse),"data-project-mode":m,children:[h.jsxs("main",{className:"absolute backdrop-blur-[8px] bg-[rgba(255,255,255,0.48)] border border-solid border-white content-stretch flex flex-col gap-[12px] h-[903px] items-start left-[200px] pb-[16px] pt-[12px] px-[16px] rounded-[8px] top-[61px] w-[1704px]","data-node-id":"1:61",children:[h.jsxs("nav",{"aria-label":"面包屑","data-node-id":"1:62",className:"workspace-crumb-row",children:[
 projectToggle, outlineActive ? h.jsx("div",{className:"outline-page-crumb",children:h.jsx(ReportCreationCrumbs,{})}) : h.jsxs("div",{"data-node-id":"1:63",children:[
  (libraryPage || M) ? h.jsx("button",{type:"button",className:"workspace-back",onClick:()=>t("returnToComposer"),children:"报告创作"})
     : h.jsx("span",{children:"战略报告创作"}),
  h.jsx("span",{className:"strategy-crumb-divider","aria-hidden":true,children:"/"}),
  libraryPage ? h.jsx("strong",{"aria-current":"page",children:libraryTitles[libraryPage]})
    : sessionHeader || h.jsx("strong",{"aria-current":"page",children:M?"需求澄清":"报告创作"})
 ]}),
 !workflowOrLibrary && !outlineActive && renderVersionPicker(h)
]}),h.jsxs("div",{className:"grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0"+(templateLayout?" template-workspace":""),"data-template-open":visiblePanel,"data-project-drawer-open":narrowSurface && projectListOpen,"data-node-id":"1:67",children:[h.jsx("div",{className:"bg-[rgba(255,255,255,0.48)] border-[#e5e6eb] border-r border-solid col-1 h-[839px] ml-0 mt-0 relative rounded-bl-[8px] rounded-tl-[8px] row-1 w-[1670px]","data-node-id":"1:68"}),h.jsx("div",{className:"bg-white border-[#e5e6eb] border-r border-solid col-1 h-[839px] ml-[248px] mt-0 relative rounded-[8px] row-1 w-[1422px]","data-node-id":"1:69",ref:paneRef,"aria-label":"报告创作与资源",tabIndex:0,onScroll:L=>{const I=L.currentTarget;_(I);const Y=I.querySelector(".resource-header");I.dataset.resourceSticky=String(!!(!workflowOrLibrary&&Y&&I.scrollTop>0&&Y.getBoundingClientRect().top<=I.getBoundingClientRect().top+16.5))},children:h.jsxs("div",{className:"writing-scroll-content","data-workflow-active":workflowOrLibrary,"data-library-page":libraryPage||undefined,"data-session-pane":sessionHeader && !libraryPage ? true : undefined,"data-docked-clarification":dockedClarification||undefined,children:[

  libraryPage==="models" && h.jsx(WorkbenchModelPane,{}),
  (libraryPage==="knowledge" || libraryPage==="metrics" || libraryPage==="templates" || libraryPage==="skills") && h.jsxs("section",{className:"workbench-library-view strategy-library-view","aria-label":libraryTitles[libraryPage],children:[
   libraryPage==="metrics" && h.jsx("h1",{className:"strategy-library-title",children:libraryTitles[libraryPage]}),
   libraryPage==="skills" ? h.jsx("div",{className:"skill-gallery flex flex-col items-start",children:skillGallery}) : libraryContent
 ]},libraryPage),dockedClarification && h.jsxs("div", {
    className: "clarification-workspace",
    children: [
      h.jsx("div", {id: "home-conversation-history", className: "home-conversation-history"}),
      h.jsx("div", {id: "white-clarification-dock", className: "white-clarification-dock"})
    ]
  }),h.jsx("div",{id:"home-workflow-slot",className:"home-workflow-slot"}),C,h.jsxs("div",{className:"absolute content-stretch flex flex-col gap-[28px] items-start leading-[0] left-[780px] top-[228px] w-[800px]","data-node-id":"1:270",children:[h.jsx("div",{className:"grid-rows-[max-content] inline-grid place-items-start relative shrink-0 w-full","data-node-id":"1:76",children:h.jsxs("div",{className:"[word-break:break-word] col-1 content-stretch flex flex-col gap-[8px] items-center justify-center ml-0 mt-0 not-italic relative row-1 w-full whitespace-nowrap","data-node-id":"1:77",children:[h.jsxs("p",{className:"font-medium leading-[0] relative shrink-0 text-[#1d2129] text-[0px]","data-node-id":"1:78",children:[h.jsx("span",{className:"leading-[28px] text-[20px]",children:"让每一项战略判断，都有"}),h.jsx(y6,{})]}),h.jsx("p",{className:"font-normal leading-[22px] relative shrink-0 text-[#86909c] text-[14px]","data-node-id":"1:79",children:"整合权威数据、系统分析结论与专业方法，支持可追溯、可审阅的战略报告创作"})]})}),h.jsx("div",{className:"grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0","data-node-id":"1:269",children:h.jsxs("div",{className:"bg-[#f2f3f5] col-1 content-stretch flex flex-col gap-[6px] items-start ml-0 mt-0 pb-[4px] pt-[6px] px-[4px] relative rounded-[16px] row-1 w-[800px]","data-node-id":"7:26",children:[z("project",h.jsxs("button",{type:"button",className:"content-stretch flex gap-[8px] items-center px-[8px] py-[3px] relative rounded-[8px] shrink-0","data-node-id":"1:260",children:[h.jsx("div",{className:"relative shrink-0 size-[20px]","data-node-id":"1:261","data-name":"文件夹",children:h.jsx("img",{alt:"",className:"project-folder-image",src:Lw})}),h.jsx("div",{className:"[word-break:break-word] flex flex-col font-normal justify-center not-italic relative shrink-0 text-[#1d2129] text-[14px] whitespace-nowrap","data-node-id":"1:267",children:h.jsx("p",{className:"leading-[22px]",children:c})})]})),h.jsx("div",{className:"grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0","data-node-id":"1:304",children:E(h.jsxs("div",{className:"bg-white border border-[#e5e6eb] border-solid col-1 content-stretch flex flex-col h-[128px] items-start justify-between ml-0 mt-0 p-[12px] relative rounded-[12px] row-1 w-[792px]","data-node-id":"7:25",children:[h.jsx(ComposerDropZone,{onTemplate:file=>templateUI.openUpload(file,"composer"),
      onAttachments:templateUI.attachFiles,notify:templateUI.notify}),h.jsx(TemplateEntry,{
      expertExample:templateUI.expertExample,template:templateUI.template,prompt:n,setPrompt:r,skills:renderTokens,references:referenceStrip,
      flightFrom:templateUI.flightFrom,
      onSend:sendPrompt,onOpenTemplates:()=>{
        templateUI.toggle(true);
        requestAnimationFrame(()=>paneRef.current?.closest(".template-workspace")?.querySelector(".rt-search input")?.focus({preventScroll:true}));
      },onShowTemplates:()=>templateUI.dispatch({type:"OPEN_PANEL"}),
      onCancel:templateUI.cancel,
      placeholder:!n.length&&!renderTokens.length&&!domainTags.length&&!hasReferences?"示例：分析深圳低空经济产业链现状，识别未来三年值得重点布局的方向，并提出产业培育建议":undefined
    }),h.jsxs("div",{className:"content-stretch flex items-center justify-between relative shrink-0 w-[768px]","data-node-id":"1:334",children:[h.jsxs("div",{className:"content-stretch flex gap-[16px] items-center relative shrink-0","data-node-id":"1:333",children:[researchControls,h.jsxs("div",{className:"composer-pick-tools",children:[composerAddMenu,z("skills",h.jsxs("button",{type:"button","aria-label":renderTokens.length?"技能，已选 "+renderTokens.length+" 个":"技能",className:"content-stretch flex gap-[4px] items-center px-[4px] py-[3px] relative rounded-[8px] shrink-0","data-node-id":"1:324",children:[h.jsx("div",{className:"relative shrink-0 size-[16px]","data-node-id":"4:26","data-name":"技能图标",children:h.jsx("div",{className:"absolute left-0 size-[16px] top-0","data-node-id":"6:26","data-name":"Skill · 拼图",children:h.jsx("div",{className:"absolute left-0 overflow-clip size-[16px] top-0","data-node-id":"6:100","data-name":"Frame",children:h.jsx("div",{className:"absolute inset-[13.75%]","data-node-id":"6:101","data-name":"skill-puzzle",children:h.jsx("div",{className:"absolute inset-[-5.17%]",children:h.jsx("img",{alt:"",className:"block max-w-none size-full",src:ZN})})})})})}),h.jsx("div",{className:"[word-break:break-word] flex flex-col font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#1d2129] text-[14px] whitespace-nowrap","data-node-id":"1:320",children:h.jsx("p",{className:"leading-[22px]",children:renderTokens.length?"技能·"+renderTokens.length:"技能"})})]})),domainTags.length>0 && h.jsx("div",{className:"composer-domain-tags",role:"group","aria-label":"已选专注领域",children:domainTags}),h.jsx(TemplateSwitch,{enabled:templateUI.draft.tplMode,onToggle:templateUI.toggle}),templateUI.expertBadge]})]}),h.jsxs("div",{className:"content-stretch flex gap-[16px] items-center relative shrink-0","data-node-id":"1:313",children:[h.jsxs("button",{type:"button",onClick:sendPrompt,"aria-label":"发送报告需求",title:sendingResearch?"正在处理资料，请稍候":undefined,disabled:sendDisabled,className:"grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0","data-node-id":"7:43",children:[h.jsx("div",{className:"bg-[#2a2a2a] col-1 ml-0 mt-0 relative rounded-[8px] row-1 size-[28px]","data-node-id":"1:317"}),h.jsx("div",{className:"col-1 ml-[6px] mt-[6px] relative row-1 size-[16px]","data-node-id":"8:52","data-name":"发送 / 向上箭头",children:h.jsx("div",{className:"absolute left-0 overflow-clip size-[16px] top-0","data-node-id":"8:78","data-name":"Frame",children:h.jsx("div",{className:"absolute inset-[12.5%_18.75%]","data-node-id":"8:81","data-name":"upward-arrow",children:h.jsx("div",{className:"absolute inset-[-6.67%_-8%]",children:h.jsx("img",{alt:"",className:"block max-w-none size-full",src:JN})})})})})]})]})]}) ]}))})]})})]}),templateSurface && expertGallery]})}),h.jsx("div",{id:"home-workflow-toolbar",className:"home-workflow-toolbar","data-visible":M}),templateSurface && h.jsx(TemplatePanel,{model:templateUI,onApply:templateUI.apply,onCancel:templateUI.cancel}),
  templateSurface && h.jsx("button",{
    type:"button",className:"skill-back-to-top",title:"返回顶部","aria-label":"返回顶部",onClick:scrollToWritingTop,
    children:h.jsx("svg",{width:20,height:20,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",
      strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":true,
      children:h.jsx("path",{d:"M5 4h14M12 20V8m-6 6 6-6 6 6"})})
  }),
  narrowSurface && projectListOpen && h.jsx("button",{type:"button",className:"template-project-scrim",tabIndex:-1,"aria-label":"收起写作侧栏",onClick:()=>{toggleProject();projectButton.current?.focus();}}),
  h.jsxs("aside",{id:"writing-project-panel",ref:projectRef,inert:narrowSurface && !projectListOpen,role:narrowSurface && projectListOpen?"dialog":undefined,"aria-modal":narrowSurface && projectListOpen || undefined,"aria-label":"写作侧栏",
 className:"col-1 content-stretch flex flex-col gap-[8px] items-start ml-[16px] mt-[16px] relative row-1 w-[216px]","data-node-id":"1:82",children:[
  h.jsxs("div",{className:"writing-project-tools","data-node-id":"1:83",children:[
   h.jsxs("button",{type:"button",className:"writing-new-report","data-node-id":"1:89",
     onClick:()=>t("newReport",""),"aria-current":!workflowOrLibrary?"page":undefined,children:[
       h.jsx(WritingToolIcon,{name:"new-report"}),"新建报告"
   ]}),
   h.jsxs("div",{className:"writing-project-heading research-project-heading",children:[
     h.jsx("div",{className:"writing-view-tabs",role:"tablist","aria-label":"写作列表视图",onKeyDown:handleViewTabKey,
       children:["项目","最近"].map(view=>h.jsx("button",{
         id:sidebarId+"-"+view,type:"button",role:"tab","aria-controls":sidebarId+"-list",
         "aria-selected":m===view,tabIndex:m===view?0:-1,onClick:()=>t("projectMode",view),
         children:view==="项目"?"写作项目":"最近报告"
       },view))}),
     h.jsx("button",{type:"button",className:"research-new-project",title:"新建项目","aria-label":"新建项目",
       onClick:()=>t("newProject"),children:h.jsx(G9,{"aria-hidden":true})})
   ]})
  ]}),
  h.jsxs("div",{id:sidebarId+"-list",className:"writing-project-lists project-session-list","data-node-id":"1:100",role:"tabpanel",
    tabIndex:0,"aria-labelledby":sidebarId+"-"+m,"data-view":m==="最近"?"recent":"projects",onScroll:event=>_(event.currentTarget),children:[T,S]},m),
  h.jsxs("nav",{className:"writing-resources","aria-labelledby":sidebarId+"-resources",children:[
   h.jsx("h2",{id:sidebarId+"-resources",children:"写作资源"}),
   h.jsxs("button",{type:"button",className:"writing-library-link","aria-current":libraryPage==="knowledge"?"page":undefined,onClick:()=>t("openLibrary","knowledge"),children:[
     h.jsx(WritingToolIcon,{name:"knowledge"}),"知识库"
   ]}),
   h.jsxs("button",{type:"button",className:"writing-library-link","aria-current":libraryPage==="metrics"?"page":undefined,onClick:()=>t("openLibrary","metrics"),children:[
     h.jsx(WritingToolIcon,{name:"metrics"}),"指标库"
   ]}),
   h.jsxs("button",{type:"button",className:"writing-library-link","aria-current":libraryPage==="templates"?"page":undefined,
     onClick:templateUI.openLibrary,children:[h.jsx(WritingToolIcon,{name:"templates"}),"模板库",
       reviewCount>0 && h.jsx("span",{className:"rt-sidebar-pending","aria-label":reviewCount+" 个模板待确认",children:reviewCount})]}),
   h.jsxs("button",{type:"button",className:"writing-library-link","aria-current":libraryPage==="skills"?"page":undefined,
     onClick:()=>t("openLibrary","skills"),children:[h.jsx(WritingToolIcon,{name:"skills"}),"技能广场"]})
  ]})
 ]})]})]}),h.jsxs("header",{className:"absolute content-stretch flex items-center justify-between left-0 px-[16px] top-0 w-[1920px]","data-node-id":"1:162",children:[h.jsxs("div",{className:"content-stretch flex gap-[16px] h-[56px] items-center relative shrink-0","data-node-id":"1:163",children:[h.jsxs("div",{className:"content-stretch flex gap-[8px] h-full items-center px-[2px] py-[6px] relative shrink-0","data-node-id":"1:164",children:[h.jsx("div",{className:"relative shrink-0 size-[28px]","data-node-id":"1:165","data-name":"image 1",children:h.jsx("img",{alt:"",className:"absolute inset-0 max-w-none object-cover pointer-events-none size-full",src:BN})}),h.jsx("div",{className:"content-stretch flex flex-col items-start justify-center relative shrink-0","data-node-id":"1:166",children:h.jsx("p",{className:"[word-break:break-word] font-medium leading-[24px] not-italic relative shrink-0 text-[#1d2129] text-[16px] w-full","data-node-id":"1:167",children:"深圳国际科技信息中心"})})]}),h.jsxs("nav",{className:"content-stretch flex gap-[4px] h-full items-center relative shrink-0 w-[584px]","data-node-id":"1:168",children:[h.jsx("button",{type:"button",onClick:()=>t("navigation","首页"),className:"content-stretch flex h-full items-center justify-center px-[8px] py-[9px] relative rounded-[2px] shrink-0 w-[88px]","data-node-id":"1:169",children:h.jsx("p",{className:"[word-break:break-word] font-normal leading-[22px] not-italic relative shrink-0 text-[#1d2129] text-[14px] whitespace-nowrap","data-node-id":"1:170",children:"首页"})}),h.jsx("button",{type:"button",onClick:()=>t("navigation","科学研究"),className:"content-stretch flex h-full items-center justify-center px-[8px] py-[9px] relative rounded-[2px] shrink-0 w-[88px]","data-node-id":"1:171",children:h.jsx("p",{className:"[word-break:break-word] font-normal leading-[22px] not-italic relative shrink-0 text-[#1d2129] text-[14px] whitespace-nowrap","data-node-id":"1:172",children:"科学研究"})}),h.jsx("button",{type:"button",onClick:()=>t("navigation","未来教育"),className:"content-stretch flex h-full items-center justify-center px-[8px] py-[9px] relative rounded-[2px] shrink-0 w-[88px]","data-node-id":"1:173",children:h.jsx("p",{className:"[word-break:break-word] font-normal leading-[22px] not-italic relative shrink-0 text-[#1d2129] text-[14px] whitespace-nowrap","data-node-id":"1:174",children:"未来教育"})}),h.jsx("button",{type:"button",onClick:()=>t("navigation","科技评价"),className:"content-stretch flex h-full items-center justify-center px-[8px] py-[9px] relative rounded-[2px] shrink-0 w-[88px]","data-node-id":"1:175",children:h.jsx("p",{className:"[word-break:break-word] font-normal leading-[22px] not-italic relative shrink-0 text-[#1d2129] text-[14px] whitespace-nowrap","data-node-id":"1:176",children:"科技评价"})}),h.jsxs("button",{type:"button",onClick:()=>t("navigation","战略咨询"),className:"bg-gradient-to-b content-stretch flex flex-col from-[rgba(255,255,255,0.24)] gap-[4px] h-full items-center justify-center px-[8px] py-[9px] relative shrink-0 to-white w-[88px]","data-node-id":"1:177",children:[h.jsx("p",{className:"[word-break:break-word] font-medium leading-[22px] min-w-full not-italic relative shrink-0 text-[#165dff] text-[14px] text-center w-[min-content]","data-node-id":"1:178",children:"战略咨询"}),h.jsx("div",{className:"absolute bg-white h-[4px] left-0 top-0 w-[88px]","data-node-id":"1:179"})]}),h.jsx("button",{type:"button",onClick:()=>t("navigation","应用管理"),className:"content-stretch flex h-full items-center justify-center px-[8px] py-[9px] relative rounded-[2px] shrink-0 w-[88px]","data-node-id":"1:180",children:h.jsx("p",{className:"[word-break:break-word] font-normal leading-[22px] not-italic relative shrink-0 text-[#1d2129] text-[14px] whitespace-nowrap","data-node-id":"1:181",children:"应用管理"})}),h.jsx("button",{type:"button",onClick:()=>t("navigation","集群服务"),className:"content-stretch flex h-full items-center justify-center px-[8px] py-[9px] relative rounded-[2px] shrink-0 w-[88px]","data-node-id":"1:182",children:h.jsx("p",{className:"[word-break:break-word] font-normal leading-[22px] not-italic relative shrink-0 text-[#1d2129] text-[14px] whitespace-nowrap","data-node-id":"1:183",children:"集群服务"})})]})]}),h.jsx("div",{className:"flex flex-row items-center self-stretch","data-node-id":"1:184",children:h.jsxs("div",{className:"content-stretch flex gap-[16px] h-full items-center relative shrink-0",children:[h.jsxs("div",{className:"content-stretch flex items-center relative shrink-0","data-node-id":"1:185",children:[h.jsxs("button",{type:"button",onClick:()=>t("utility","工作台"),className:"content-stretch flex gap-[4px] items-center justify-center px-[11px] py-[6px] relative rounded-[22px] shrink-0","data-node-id":"1:186",children:[h.jsx("div",{className:"relative shrink-0 size-[20px]","data-node-id":"1:187",children:h.jsx("img",{alt:"",className:"absolute block inset-0 max-w-none size-full",src:YN})}),h.jsx("p",{className:"[word-break:break-word] font-normal leading-[20px] not-italic relative shrink-0 text-[#4e5969] text-[14px] text-center whitespace-nowrap","data-node-id":"1:194",children:"工作台"})]}),h.jsxs("button",{type:"button",onClick:()=>t("utility","待办中心"),className:"content-stretch flex gap-[4px] items-center px-[11px] py-[6px] relative rounded-[22px] shrink-0","data-node-id":"1:195",children:[h.jsx("div",{className:"relative shrink-0 size-[20px]","data-node-id":"1:196","data-name":"待办清单",children:h.jsx("img",{alt:"",className:"absolute block inset-0 max-w-none size-full",src:XN})}),h.jsx("p",{className:"[word-break:break-word] font-normal leading-[20px] not-italic relative shrink-0 text-[#4e5969] text-[14px] text-center whitespace-nowrap","data-node-id":"1:203",children:"待办中心"})]}),h.jsxs("button",{type:"button",onClick:()=>t("utility","消息中心"),className:"content-stretch flex gap-[4px] items-center px-[11px] py-[6px] relative rounded-[22px] shrink-0","data-node-id":"1:204",children:[h.jsx("div",{className:"overflow-clip relative shrink-0 size-[20px]","data-node-id":"1:205","data-name":"图标资产/导航/消息中心",children:h.jsx("div",{className:"absolute inset-[10%_19.42%_11.14%_20%]","data-node-id":"I1:205;931:28","data-name":"Group",children:h.jsx("img",{alt:"",className:"absolute block inset-0 max-w-none size-full",src:FN})})}),h.jsx("p",{className:"[word-break:break-word] font-normal leading-[20px] not-italic relative shrink-0 text-[#4e5969] text-[14px] text-center whitespace-nowrap","data-node-id":"1:206",children:"消息中心"})]})]}),h.jsxs("button",{type:"button",onClick:()=>t("utility","李科"),className:"bg-[rgba(255,255,255,0.48)] content-stretch flex gap-[8px] items-center pl-[4px] pr-[8px] py-[4px] relative rounded-[30px] shrink-0","data-node-id":"1:207",children:[h.jsx("div",{className:"content-stretch flex items-center relative shrink-0","data-node-id":"1:208",children:h.jsxs("div",{className:"content-stretch flex gap-[6px] items-center relative shrink-0","data-node-id":"1:209",children:[h.jsxs("div",{className:"grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0","data-node-id":"1:210",children:[h.jsx("div",{className:"col-1 ml-0 mt-0 relative row-1 size-[32px]","data-node-id":"1:211",children:h.jsx("img",{alt:"",className:"absolute block inset-0 max-w-none size-full",src:GN})}),h.jsxs("div",{className:"col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1","data-node-id":"1:212",children:[h.jsx("div",{className:"col-1 ml-0 mt-0 relative row-1 size-[32px]","data-node-id":"1:213",children:h.jsx("img",{alt:"",className:"absolute block inset-0 max-w-none size-full",src:qN})}),h.jsx("div",{className:"col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[9px] mt-[5px] place-items-start relative row-1","data-node-id":"1:214",children:h.jsx("p",{className:"[word-break:break-word] col-1 font-medium leading-[22px] ml-0 mt-0 not-italic relative row-1 text-[14px] text-white whitespace-nowrap","data-node-id":"1:215",children:"李"})})]})]}),h.jsx("div",{className:"content-stretch flex items-center relative shrink-0","data-node-id":"1:216",children:h.jsx("p",{className:"[word-break:break-word] font-normal leading-[22px] not-italic relative shrink-0 text-[#1d2129] text-[14px] whitespace-nowrap","data-node-id":"1:217",children:"李科"})})]})}),h.jsx("div",{className:"relative shrink-0 size-[12px]","data-node-id":"1:218","data-name":"direction/caret-down",children:h.jsx("img",{alt:"",className:"absolute block inset-0 max-w-none size-full",src:KN})})]})]})})]})]})}function Nm({value:t,label:n,focusable:r=!0}){const o=Math.min(100,Math.max(0,t));return h.jsxs("span",{className:"progress-indicator",role:"progressbar",tabIndex:r?0:void 0,"aria-label":n,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":o,"aria-valuetext":`${o}%`,children:[h.jsx("span",{className:"report-progress-ring","aria-hidden":"true",style:{background:`conic-gradient(var(--color-primary) ${o}%, #c8d9ff 0)`}}),h.jsxs("span",{className:"progress-tooltip","aria-hidden":"true",children:["生成进度 ",o,"%"]})]})}const r4=8,Om=4,nO=2.2,aO=`#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`,iO=`#version 300 es
precision highp float;
precision highp int;
uniform float uTime;
uniform vec2 uResolution;
uniform vec2 uFocal;
uniform vec2 uRotation;
uniform float uGloss;
uniform float uDepth;
uniform float uDensity;
uniform float uHueShift;
uniform float uSpeed;
uniform vec2 uMouse;
uniform float uStarGlow;
uniform float uFlareGain;
uniform float uSquash;
uniform float uSaturation;
uniform float uMouseRepulsion;
uniform float uTwinkleIntensity;
uniform float uRotationAngle;
uniform float uRepulsionStrength;
uniform float uMouseActiveFactor;
uniform float uAutoCenterRepulsion;
uniform int uLayers;
uniform vec3 uColors[${Om}];
uniform int uColorCount;
uniform float uWarp;
uniform float uReveal;
uniform float uMode;
uniform vec3 uBackground;
uniform float uOpacity;
out vec4 outColor;

#define STAR_COLOR_CUTOFF 0.2
#define MAT45 mat2(0.7071, -0.7071, 0.7071, 0.7071)
#define PERIOD 3.0

float Hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float tri(float x) {
  return abs(fract(x) * 2.0 - 1.0);
}

float tris(float x) {
  float t = fract(x);
  return 1.0 - smoothstep(0.0, 1.0, abs(2.0 * t - 1.0));
}

float trisn(float x) {
  float t = fract(x);
  return 2.0 * (1.0 - smoothstep(0.0, 1.0, abs(2.0 * t - 1.0))) - 1.0;
}

vec3 hsv2rgb(vec3 c) {
  vec4 K = vec4(1.0, 2.0 / 3.0, 1.0 / 3.0, 3.0);
  vec3 p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);
  return c.z * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), c.y);
}

float Star(vec2 uv, float flare, vec2 radial, float invReach) {
#ifdef WARP
  float along = dot(uv, radial);
  float d = sqrt(max(dot(uv, uv) - uSquash * along * along, 0.0));
#else
  float d = length(uv);
#endif
  float m = uStarGlow / d;
  float rays = smoothstep(0.0, 1.0, 1.0 - abs(uv.x * uv.y * 1000.0));
  m += rays * flare * uFlareGain;
  uv *= MAT45;
  rays = smoothstep(0.0, 1.0, 1.0 - abs(uv.x * uv.y * 1000.0));
  m += rays * 0.3 * flare * uFlareGain;
  m *= smoothstep(1.0, 0.2, d * invReach);
#ifdef WARP
  m *= mix(1.0, smoothstep(1.0, 0.55, length(uv) * invReach), min(uWarp * 4.0, 1.0));
#endif
  return m;
}

vec3 StarLayer(vec2 uv, vec2 radial, vec2 repelAt, float pushCells, float spread) {
  vec3 col = vec3(0.0);
  vec2 gv = fract(uv) - 0.5;
  vec2 id = floor(uv);
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 offset = vec2(float(x), float(y));
      vec2 si = id + offset;
      float seed = Hash21(si);
      float size = fract(seed * 345.32);
      float glossLocal = tri(uGloss / (PERIOD * seed + 1.0));
      float flareSize = smoothstep(0.9, 1.0, size) * glossLocal;

#ifdef PALETTE
      float pick = Hash21(si + 7.0) * float(uColorCount);
      vec3 base = uColors[int(min(floor(pick), float(uColorCount - 1)))];
#else
      float red = smoothstep(STAR_COLOR_CUTOFF, 1.0, Hash21(si + 1.0)) + STAR_COLOR_CUTOFF;
      float blu = smoothstep(STAR_COLOR_CUTOFF, 1.0, Hash21(si + 3.0)) + STAR_COLOR_CUTOFF;
      float grn = min(red, blu) * seed;
      vec3 base = vec3(red, grn, blu);
      float hue = atan(base.g - base.r, base.b - base.r) / (2.0 * 3.14159) + 0.5;
      hue = fract(hue + uHueShift / 360.0);
      float sat = length(base - vec3(dot(base, vec3(0.299, 0.587, 0.114)))) * uSaturation;
      float val = max(max(base.r, base.g), base.b);
      base = hsv2rgb(vec3(hue, sat, val));
#endif

      vec2 pad = vec2(tris(seed * 34.0 + uTime * uSpeed / 10.0), tris(seed * 38.0 + uTime * uSpeed / 30.0)) - 0.5;
      vec2 shift = vec2(0.0);
      float invReach = 1.0;
#ifdef REPEL
      vec2 away = si + 0.5 + pad - repelAt;
      float dist = length(away);
      float q = dist * spread;
      float cells = pushCells * exp(-q * q);
      float moved = cells * inversesqrt(1.0 + cells * cells * 2.78);
      shift = away * (moved / max(dist, 0.0001));
      invReach = 1.0 / (1.0 - moved);
#endif
      float star = Star(gv - offset - pad - shift, flareSize, radial, invReach);
      float twinkle = trisn(uTime * uSpeed + seed * 6.2831) * 0.5 + 1.0;
      twinkle = mix(1.0, twinkle, uTwinkleIntensity);
      col += star * twinkle * size * base;
    }
  }
  return col;
}

void main() {
  vec2 focalPx = uFocal * uResolution;
  vec2 uv = (gl_FragCoord.xy - focalPx) / uResolution.y;
  vec2 mouseNorm = uMouse - vec2(0.5);

  vec2 repelAt = vec2(0.0);
  float strength = 0.0;
  float push = 0.0;
  if (uAutoCenterRepulsion > 0.0) {
    strength = uAutoCenterRepulsion;
    push = strength * 0.05;
  } else if (uMouseRepulsion > 0.5) {
    repelAt = (uMouse * uResolution - focalPx) / uResolution.y;
    strength = max(uRepulsionStrength, 0.0);
    push = strength * 0.05 * uMouseActiveFactor;
  } else {
    uv += mouseNorm * 0.1 * uMouseActiveFactor;
  }
  float radius = 0.16 + 0.04 * strength;

  vec2 radial = length(uv) > 0.0001 ? normalize(uv) : vec2(1.0, 0.0);
  float angle = uRotationAngle;
  uv = mat2(cos(angle), -sin(angle), sin(angle), cos(angle)) * uv;
  uv = mat2(uRotation.x, -uRotation.y, uRotation.y, uRotation.x) * uv;
  radial = mat2(cos(angle), -sin(angle), sin(angle), cos(angle)) * radial;
  radial = mat2(uRotation.x, -uRotation.y, uRotation.y, uRotation.x) * radial;
  repelAt = mat2(cos(angle), -sin(angle), sin(angle), cos(angle)) * repelAt;
  repelAt = mat2(uRotation.x, -uRotation.y, uRotation.y, uRotation.x) * repelAt;

  vec3 col = vec3(0.0);
  float layers = float(uLayers);
  for (int k = 0; k < ${r4}; k++) {
    if (k >= uLayers) break;
    float i = float(k) / layers;
    float depth = fract(i + uDepth);
    float scale = mix(20.0 * uDensity, 0.5 * uDensity, depth);
    float fade = depth * smoothstep(1.0, 0.9, depth);
    vec2 offset = vec2(i * 453.32);
    col += StarLayer(uv * scale + offset, radial, repelAt * scale + offset, push * scale, 1.0 / (scale * radius)) * fade;
  }
  col *= uReveal;

  if (uMode > 1.5) {
    vec3 lit = col * smoothstep(0.0, 0.3, length(col));
    float energy = max(max(lit.r, lit.g), lit.b);
    vec3 tint = lit / max(energy, 0.0001);
    vec3 ink = tint * (0.16 / max(dot(tint, vec3(0.2126, 0.7152, 0.0722)), 0.16));
    float coverage = pow(min(energy * 1.3, 1.0), 1.3) * 0.92 * uOpacity;
    outColor = uMode > 2.5 ? vec4(ink * coverage, coverage) : vec4(mix(uBackground, ink, coverage), 1.0);
  } else if (uMode > 0.5) {
    float alpha = min(smoothstep(0.0, 0.3, length(col)), 1.0) * uOpacity;
    outColor = vec4(col * alpha, alpha);
  } else {
    outColor = vec4(mix(uBackground, col, uOpacity), 1.0);
  }
}`,zf=(t,n,r)=>Math.min(r,Math.max(n,t)),rO=(t,n,r)=>(t?4:0)+(n?2:0)+(r?1:0),oO=(t,n,r,o)=>{const l=`${n?`#define PALETTE
`:""}${r?`#define REPEL
`:""}${o?`#define WARP
`:""}`,c=t.createProgram(),u=t.createShader(t.VERTEX_SHADER),d=t.createShader(t.FRAGMENT_SHADER);return!c||!u||!d?null:(t.shaderSource(u,aO),t.shaderSource(d,iO.replace(`
`,`
${l}`)),t.compileShader(u),t.compileShader(d),t.attachShader(c,u),t.attachShader(c,d),t.bindAttribLocation(c,0,"aPosition"),t.linkProgram(c),t.deleteShader(u),t.deleteShader(d),c)},sO=(t,n)=>{if(!t.getProgramParameter(n,t.LINK_STATUS))return null;const r={},o=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let l=0;l<o;l++){const c=t.getActiveUniform(n,l);c&&(r[c.name.replace("[0]","")]=t.getUniformLocation(n,c.name))}return{program:n,uniforms:r}},lO=({focal:t=[.5,.5],rotation:n=[1,0],starSpeed:r=.5,density:o=1,hueShift:l=140,disableAnimation:c=!1,speed:u=1,mouseInteraction:d=!0,glowIntensity:m=.3,saturation:v=0,mouseRepulsion:b=!0,repulsionStrength:g=2,twinkleIntensity:x=.3,rotationSpeed:S=.1,autoCenterRepulsion:C=0,transparent:z=!0,lightMode:E=!1,starColors:T,starSize:A=1,flareIntensity:R=1,layers:M=4,direction:N="forward",clickWarp:D=!0,intro:k=!0,backgroundColor:_,opacity:L=1,dpr:I,className:Y="",style:U,...de})=>{const me=y.useRef(null),ue=y.useRef(null),X=y.useRef(null),le=Array.isArray(T)?T.filter(Boolean).slice(0,Om):[],Q={focal:Array.isArray(t)?t:[.5,.5],rotation:Array.isArray(n)?n:[1,0],starSpeed:r,density:Math.max(.01,o),hueShift:l,disableAnimation:c,speed:u,mouseInteraction:d,glowIntensity:Math.max(0,m),saturation:Math.max(0,v),mouseRepulsion:b,repulsionStrength:g,twinkleIntensity:zf(x,0,1),rotationSpeed:S,autoCenterRepulsion:Math.max(0,C),transparent:z,lightMode:E,palette:le,starSize:Math.max(0,A),flareIntensity:Math.max(0,R),layers:zf(Math.round(M),2,r4),reverse:N==="backward",clickWarp:D,intro:k,backgroundColor:_,opacity:zf(L,0,1),dpr:I},ce=y.useRef(Q);return ce.current=Q,y.useEffect(()=>{var Qa;const ee=me.current,xe=ue.current,oe=xe==null?void 0:xe.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!ee||!xe||!oe)return;const Be=oe.getExtension("KHR_parallel_shader_compile"),O=new Map,Z=(Te,Oe,st)=>{const Xe=rO(Te,Oe,st);let gt=O.get(Xe);return gt||(gt={program:oO(oe,Te,Oe,st),linked:null,done:!1},O.set(Xe,gt)),gt},J=(Te,Oe,st,Xe)=>{const gt=Z(Te,Oe,st);if(!gt.done&&gt.program){if(!Xe&&Be&&!oe.getProgramParameter(gt.program,Be.COMPLETION_STATUS_KHR))return null;gt.linked=sO(oe,gt.program),gt.done=!0}return gt.linked},re=ce.current;if(!J(re.palette.length>0,!1,!1,!0)){O.forEach(Te=>Te.program&&oe.deleteProgram(Te.program));return}const Ce=oe.createBuffer(),Me=oe.createVertexArray();oe.bindVertexArray(Me),oe.bindBuffer(oe.ARRAY_BUFFER,Ce),oe.bufferData(oe.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),oe.STATIC_DRAW),oe.enableVertexAttribArray(0),oe.vertexAttribPointer(0,2,oe.FLOAT,!1,0,0);const se=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),ve=((Qa=window.matchMedia)==null?void 0:Qa.call(window,"(prefers-reduced-motion: reduce)").matches)??!1,be=new Map,ye=(Te,Oe)=>{if(!Te)return Oe;const st=String(Te);if(be.has(st))return be.get(st);let Xe=Oe;if(se){se.clearRect(0,0,1,1),se.fillStyle="#000000",se.fillStyle=st,se.fillRect(0,0,1,1);const[gt,Bt,te]=se.getImageData(0,0,1,1).data;Xe=[gt/255,Bt/255,te/255]}return be.set(st,Xe),Xe},Se=new Float32Array(Om*3),F={x:.5,y:.5,inside:!1},ne={time:0,gloss:0,depth:0,angle:0,mx:.5,my:.5,active:0,boost:0,reveal:ce.current.intro&&!ve?0:1};let ze=0,Ne=0,St=!0;const Mt=()=>{const Te=ce.current;Te.palette.forEach((Ja,on)=>Se.set(ye(Ja,[1,1,1]),on*3));const Oe=Te.lightMode?Te.transparent?3:2:Te.transparent?1:0,st=ye(Te.backgroundColor,Te.lightMode?[1,1,1]:[0,0,0]),Xe=ne.reveal,gt=Te.palette.length>0,Bt=Te.autoCenterRepulsion>0||Te.mouseRepulsion&&Te.repulsionStrength>0&&ne.active>0,te=ne.boost>0,pe=J(gt,!1,!1,!0);if(!pe)return;const _e=(Bt||te?J(gt,Bt,te,!1):null)??pe,fe=_e.uniforms;oe.viewport(0,0,xe.width,xe.height),oe.useProgram(_e.program),oe.bindVertexArray(Me),oe.uniform1f(fe.uTime,ne.time),oe.uniform2f(fe.uResolution,xe.width,xe.height),oe.uniform2f(fe.uFocal,Te.focal[0],Te.focal[1]),oe.uniform2f(fe.uRotation,Te.rotation[0],Te.rotation[1]),oe.uniform1f(fe.uGloss,ne.gloss),oe.uniform1f(fe.uDepth,ne.depth),oe.uniform1f(fe.uDensity,Te.density),oe.uniform1f(fe.uHueShift,Te.hueShift),oe.uniform1f(fe.uSpeed,Te.speed),oe.uniform2f(fe.uMouse,ne.mx,ne.my);const Ie=1+ne.boost*5;oe.uniform1f(fe.uStarGlow,.05*Te.glowIntensity*Te.starSize/Math.pow(Ie,.6)),oe.uniform1f(fe.uFlareGain,Te.glowIntensity*Te.flareIntensity),oe.uniform1f(fe.uSquash,1-1/(Ie*Ie)),oe.uniform1f(fe.uSaturation,Te.saturation),oe.uniform1f(fe.uMouseRepulsion,Te.mouseRepulsion?1:0),oe.uniform1f(fe.uTwinkleIntensity,Te.twinkleIntensity),oe.uniform1f(fe.uRotationAngle,ne.angle),oe.uniform1f(fe.uRepulsionStrength,Te.repulsionStrength),oe.uniform1f(fe.uMouseActiveFactor,ne.active),oe.uniform1f(fe.uAutoCenterRepulsion,Te.autoCenterRepulsion),oe.uniform1i(fe.uLayers,Te.layers),oe.uniform3fv(fe.uColors,Se),oe.uniform1i(fe.uColorCount,Te.palette.length),oe.uniform1f(fe.uWarp,ne.boost);const Bn=Math.min(1,Xe/.35);oe.uniform1f(fe.uReveal,Bn*Bn*(3-2*Bn)),oe.uniform1f(fe.uMode,Oe),oe.uniform3fv(fe.uBackground,st),oe.uniform1f(fe.uOpacity,Te.opacity),oe.drawArrays(oe.TRIANGLES,0,3)},Rt=Te=>{if(ze=0,!St||document.hidden)return;const Oe=ce.current,st=Ne?zf((Te-Ne)/1e3,5e-4,.05):1/60;Ne=Te;const Xe=Oe.disableAnimation||ve?0:1;Oe.intro&&!ve&&ne.reveal<1?(ne.reveal=Math.min(1,ne.reveal+st/nO),ne.boost=Math.max(ne.boost,Math.pow(1-ne.reveal,2)*1.4)):(!Oe.intro||ve)&&(ne.reveal=1);const gt=Oe.starSpeed/10*(Oe.reverse?-1:1);ne.time+=st*Xe,ne.gloss+=st*gt*Xe,ne.depth+=st*gt*Oe.speed*Xe*(1+ne.boost*14),ne.angle+=st*Oe.rotationSpeed*Xe,ne.boost*=Math.exp(-st*1.3),ne.boost<.001&&(ne.boost=0);const Bt=1-Math.exp(-st/.325),te=Oe.mouseInteraction&&F.inside&&!ve;te&&(ne.mx+=(F.x-ne.mx)*Bt,ne.my+=(F.y-ne.my)*Bt);const pe=te?1:0;ne.active+=(pe-ne.active)*Bt,Math.abs(pe-ne.active)<.001&&(ne.active=pe),Mt(),Xe>0||ne.boost>0||ne.active!==pe||ne.reveal<1?ze=requestAnimationFrame(Rt):Ne=0},ut=()=>{!ze&&St&&!document.hidden&&(ze=requestAnimationFrame(Rt))},Vt=()=>{const Te=ce.current,Oe=Math.max(1,ee.clientWidth),st=Math.max(1,ee.clientHeight),Xe=Math.min(Te.dpr||window.devicePixelRatio||1,2);xe.width=Math.max(1,Math.round(Oe*Xe)),xe.height=Math.max(1,Math.round(st*Xe)),Mt(),ut()},Jt=Te=>{const Oe=ee.getBoundingClientRect(),st=Te.clientX-Oe.left,Xe=Te.clientY-Oe.top;F.inside=st>=0&&Xe>=0&&st<=Oe.width&&Xe<=Oe.height,F.x=st/Math.max(1,Oe.width),F.y=1-Xe/Math.max(1,Oe.height)},Vn=Te=>{Jt(Te),ut()},An=Te=>{const Oe=ce.current;Jt(Te),!(!F.inside||!Oe.clickWarp||ve)&&(ne.boost=Math.min(1.6,ne.boost+1),ut())},ha=Te=>{Te.pointerType!=="mouse"&&(F.inside=!1)},Wa=()=>{F.inside=!1},jn=()=>{Ne=0,ut()},ma=new ResizeObserver(Vt);ma.observe(ee);const ga=new IntersectionObserver(Te=>{St=Te.some(Oe=>Oe.isIntersecting),St&&(Ne=0,ut())});ga.observe(ee),window.addEventListener("pointermove",Vn,{passive:!0}),window.addEventListener("pointerdown",An,{passive:!0}),window.addEventListener("pointerup",ha,{passive:!0}),window.addEventListener("pointercancel",ha,{passive:!0}),document.documentElement.addEventListener("pointerleave",Wa),document.addEventListener("visibilitychange",jn),Vt();const Za=re.autoCenterRepulsion>0||re.mouseInteraction&&re.mouseRepulsion,Zn=re.palette.length>0;(re.clickWarp||re.intro)&&Z(Zn,!1,!0),Za&&Z(Zn,!0,!1),Za&&re.clickWarp&&Z(Zn,!0,!0);let Oa=ce.current.dpr;return X.current=()=>{const Te=ce.current;if(Te.dpr!==Oa){Oa=Te.dpr,Vt();return}ze||Mt(),ut()},()=>{var Te;cancelAnimationFrame(ze),X.current=null,ma.disconnect(),ga.disconnect(),window.removeEventListener("pointermove",Vn),window.removeEventListener("pointerdown",An),window.removeEventListener("pointerup",ha),window.removeEventListener("pointercancel",ha),document.documentElement.removeEventListener("pointerleave",Wa),document.removeEventListener("visibilitychange",jn),O.forEach(Oe=>Oe.program&&oe.deleteProgram(Oe.program)),oe.deleteBuffer(Ce),oe.deleteVertexArray(Me),xe.isConnected||(Te=oe.getExtension("WEBGL_lose_context"))==null||Te.loseContext()}},[]),y.useEffect(()=>{var ee;(ee=X.current)==null||ee.call(X)}),h.jsx("div",{ref:me,className:`galaxy-container${Y?` ${Y}`:""}`,style:U,...de,children:h.jsx("canvas",{ref:ue,className:"galaxy-canvas","aria-hidden":"true"})})},qg=y.createContext({});function Bd(t){const n=y.useRef(null);return n.current===null&&(n.current=t()),n.current}const cO=typeof window<"u",Kg=cO?y.useLayoutEffect:y.useEffect,Ud=y.createContext(null);function Wg(t,n){t.indexOf(n)===-1&&t.push(n)}function ad(t,n){const r=t.indexOf(n);r>-1&&t.splice(r,1)}const wi=(t,n,r)=>r>n?n:r<t?t:r;let Yd=()=>{};const Br={},o4=t=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(t),s4=t=>typeof t=="object"&&t!==null,l4=t=>/^0[^.\s]+$/u.test(t);function c4(t){let n;return()=>(n===void 0&&(n=t()),n)}const Na=t=>t,Fc=(...t)=>t.reduce((n,r)=>o=>r(n(o))),kc=(t,n,r)=>{const o=n-t;return o?(r-t)/o:1};class Zg{constructor(){this.subscriptions=[]}add(n){return Wg(this.subscriptions,n),()=>ad(this.subscriptions,n)}notify(n,r,o){const l=this.subscriptions.length;if(l)if(l===1)this.subscriptions[0](n,r,o);else for(let c=0;c<l;c++){const u=this.subscriptions[c];u&&u(n,r,o)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}}const fa=t=>t*1e3,Aa=t=>t/1e3,u4=(t,n)=>n?t*(1e3/n):0,f4=(t,n,r)=>(((1-3*r+3*n)*t+(3*r-6*n))*t+3*n)*t,uO=1e-7,fO=12;function dO(t,n,r,o,l){let c,u,d=0;do u=n+(r-n)/2,c=f4(u,o,l)-t,c>0?r=u:n=u;while(Math.abs(c)>uO&&++d<fO);return u}function Gc(t,n,r,o){if(t===n&&r===o)return Na;const l=c=>dO(c,0,1,t,r);return c=>c===0||c===1?c:f4(l(c),n,o)}const d4=t=>n=>n<=.5?t(2*n)/2:(2-t(2*(1-n)))/2,p4=t=>n=>1-t(1-n),h4=Gc(.33,1.53,.69,.99),Qg=p4(h4),m4=d4(Qg),g4=t=>t>=1?1:(t*=2)<1?.5*Qg(t):.5*(2-Math.pow(2,-10*(t-1))),Jg=t=>1-Math.sin(Math.acos(t)),v4=p4(Jg),b4=d4(Jg),pO=Gc(.42,0,1,1),hO=Gc(0,0,.58,1),x4=Gc(.42,0,.58,1),mO=t=>Array.isArray(t)&&typeof t[0]!="number",y4=t=>Array.isArray(t)&&typeof t[0]=="number",gO={linear:Na,easeIn:pO,easeInOut:x4,easeOut:hO,circIn:Jg,circInOut:b4,circOut:v4,backIn:Qg,backInOut:m4,backOut:h4,anticipate:g4},vO=t=>typeof t=="string",Cy=t=>{if(y4(t)){Yd(t.length===4);const[n,r,o,l]=t;return Gc(n,r,o,l)}else if(vO(t))return gO[t];return t},Mf=["setup","read","resolveKeyframes","preUpdate","update","preRender","render","postRender"];function bO(t){let n=new Set,r=new Set,o=!1,l=!1;const c=new WeakSet;let u={delta:0,timestamp:0,isProcessing:!1};function d(v){c.has(v)&&(m.schedule(v),t()),v(u)}const m={schedule:(v,b=!1,g=!1)=>{const S=g&&o?n:r;return b&&c.add(v),S.add(v),v},cancel:v=>{r.delete(v),c.delete(v)},process:v=>{if(u=v,o){l=!0;return}o=!0;const b=n;n=r,r=b,n.forEach(d),n.clear(),o=!1,l&&(l=!1,m.process(v))}};return m}const xO=40;function w4(t,n){let r=!1,o=!0;const l={delta:0,timestamp:0,isProcessing:!1},c=()=>r=!0,u=Mf.reduce((R,M)=>(R[M]=bO(c),R),{}),{setup:d,read:m,resolveKeyframes:v,preUpdate:b,update:g,preRender:x,render:S,postRender:C}=u,z=()=>{const R=Br.useManualTiming,M=R?l.timestamp:performance.now();r=!1,R||(l.delta=o?1e3/60:Math.max(Math.min(M-l.timestamp,xO),1)),l.timestamp=M,l.isProcessing=!0,d.process(l),m.process(l),v.process(l),b.process(l),g.process(l),x.process(l),S.process(l),C.process(l),l.isProcessing=!1,r&&n&&(o=!1,t(z))},E=()=>{r=!0,o=!0,l.isProcessing||t(z)};return{schedule:Mf.reduce((R,M)=>{const N=u[M];return R[M]=(D,k=!1,_=!1)=>(r||E(),N.schedule(D,k,_)),R},{}),cancel:R=>{for(let M=0;M<Mf.length;M++)u[Mf[M]].cancel(R)},state:l,steps:u}}const{schedule:wt,cancel:Ur,state:Cn,steps:_h}=w4(typeof requestAnimationFrame<"u"?requestAnimationFrame:Na,!0);let Vf;function yO(){Vf=void 0}const Ln={now:()=>(Vf===void 0&&Ln.set(Cn.isProcessing||Br.useManualTiming?Cn.timestamp:performance.now()),Vf),set:t=>{Vf=t,queueMicrotask(yO)}},S4=t=>n=>typeof n=="string"&&n.startsWith(t),C4=S4("--"),wO=S4("var(--"),e1=t=>wO(t)?SO.test(t.split("/*")[0].trim()):!1,SO=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;function Ty(t){return typeof t!="string"?!1:t.split("/*")[0].includes("var(--")}const yl={test:t=>typeof t=="number",parse:parseFloat,transform:t=>t},Dc={...yl,transform:t=>wi(0,1,t)},Rf={...yl,default:1},Sc=t=>Math.round(t*1e5)/1e5,t1=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu;function CO(t){return t==null}const TO=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,n1=(t,n)=>r=>!!(typeof r=="string"&&TO.test(r)&&r.startsWith(t)||n&&!CO(r)&&Object.prototype.hasOwnProperty.call(r,n)),T4=(t,n,r)=>o=>{if(typeof o!="string")return o;const[l,c,u,d]=o.match(t1);return{[t]:parseFloat(l),[n]:parseFloat(c),[r]:parseFloat(u),alpha:d!==void 0?parseFloat(d):1}},EO=t=>wi(0,255,t),$h={...yl,transform:t=>Math.round(EO(t))},Lo={test:n1("rgb","red"),parse:T4("red","green","blue"),transform:({red:t,green:n,blue:r,alpha:o=1})=>"rgba("+$h.transform(t)+", "+$h.transform(n)+", "+$h.transform(r)+", "+Sc(Dc.transform(o))+")"};function zO(t){let n="",r="",o="",l="";return t.length>5?(n=t.substring(1,3),r=t.substring(3,5),o=t.substring(5,7),l=t.substring(7,9)):(n=t.substring(1,2),r=t.substring(2,3),o=t.substring(3,4),l=t.substring(4,5),n+=n,r+=r,o+=o,l+=l),{red:parseInt(n,16),green:parseInt(r,16),blue:parseInt(o,16),alpha:l?parseInt(l,16)/255:1}}const km={test:n1("#"),parse:zO,transform:Lo.transform},qc=t=>({test:n=>typeof n=="string"&&n.endsWith(t)&&n.split(" ").length===1,parse:parseFloat,transform:n=>`${n}${t}`}),Vi=qc("deg"),vi=qc("%"),Ae=qc("px"),MO=qc("vh"),RO=qc("vw"),Ey={...vi,parse:t=>vi.parse(t)/100,transform:t=>vi.transform(t*100)},tl={test:n1("hsl","hue"),parse:T4("hue","saturation","lightness"),transform:({hue:t,saturation:n,lightness:r,alpha:o=1})=>"hsla("+Math.round(t)+", "+vi.transform(Sc(n))+", "+vi.transform(Sc(r))+", "+Sc(Dc.transform(o))+")"},Wt={test:t=>Lo.test(t)||km.test(t)||tl.test(t),parse:t=>Lo.test(t)?Lo.parse(t):tl.test(t)?tl.parse(t):km.parse(t),transform:t=>typeof t=="string"?t:t.hasOwnProperty("red")?Lo.transform(t):tl.transform(t),getAnimatableNone:t=>{const n=Wt.parse(t);return n.alpha=0,Wt.transform(n)}},AO=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;function jO(t){var n,r;return isNaN(t)&&typeof t=="string"&&(((n=t.match(t1))==null?void 0:n.length)||0)+(((r=t.match(AO))==null?void 0:r.length)||0)>0}const E4="number",z4="color",NO="var",OO="var(",zy="${}",kO=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;function pl(t){const n=t.toString(),r=[],o={color:[],number:[],var:[]},l=[];let c=0;const d=n.replace(kO,m=>(Wt.test(m)?(o.color.push(c),l.push(z4),r.push(Wt.parse(m))):m.startsWith(OO)?(o.var.push(c),l.push(NO),r.push(m)):(o.number.push(c),l.push(E4),r.push(parseFloat(m))),++c,zy)).split(zy);return{values:r,split:d,indexes:o,types:l}}function DO(t){return pl(t).values}function M4({split:t,types:n}){const r=t.length;return o=>{let l="";for(let c=0;c<r;c++)if(l+=t[c],o[c]!==void 0){const u=n[c];u===E4?l+=Sc(o[c]):u===z4?l+=Wt.transform(o[c]):l+=o[c]}return l}}function _O(t){return M4(pl(t))}const $O=t=>typeof t=="number"?0:Wt.test(t)?Wt.getAnimatableNone(t):t,LO=(t,n)=>typeof t=="number"?n!=null&&n.trim().endsWith("/")?t:0:$O(t);function PO(t){const n=pl(t);return M4(n)(n.values.map((o,l)=>LO(o,n.split[l])))}const Ka={test:jO,parse:DO,createTransformer:_O,getAnimatableNone:PO};function Lh(t,n,r){return r<0&&(r+=1),r>1&&(r-=1),r<1/6?t+(n-t)*6*r:r<1/2?n:r<2/3?t+(n-t)*(2/3-r)*6:t}function IO({hue:t,saturation:n,lightness:r,alpha:o}){t/=360,n/=100,r/=100;let l=0,c=0,u=0;if(!n)l=c=u=r;else{const d=r<.5?r*(1+n):r+n-r*n,m=2*r-d;l=Lh(m,d,t+1/3),c=Lh(m,d,t),u=Lh(m,d,t-1/3)}return{red:Math.round(l*255),green:Math.round(c*255),blue:Math.round(u*255),alpha:o}}function id(t,n){return r=>r>0?n:t}const yt=(t,n,r)=>t+(n-t)*r,Ph=(t,n,r)=>{const o=t*t,l=r*(n*n-o)+o;return l<0?0:Math.sqrt(l)},HO=[km,Lo,tl],VO=t=>HO.find(n=>n.test(t));function My(t){const n=VO(t);if(!n)return!1;let r=n.parse(t);return n===tl&&(r=IO(r)),r}const Ry=(t,n)=>{const r=My(t),o=My(n);if(!r||!o)return id(t,n);const l={...r};return c=>(l.red=Ph(r.red,o.red,c),l.green=Ph(r.green,o.green,c),l.blue=Ph(r.blue,o.blue,c),l.alpha=yt(r.alpha,o.alpha,c),Lo.transform(l))},Dm=new Set(["none","hidden"]);function BO(t,n){return Dm.has(t)?r=>r<=0?t:n:r=>r>=1?n:t}function UO(t,n){return r=>yt(t,n,r)}function a1(t){return typeof t=="number"?UO:typeof t=="string"?e1(t)?id:Wt.test(t)?Ry:FO:Array.isArray(t)?R4:typeof t=="object"?Wt.test(t)?Ry:YO:id}function R4(t,n){const r=[...t],o=r.length,l=t.map((c,u)=>a1(c)(c,n[u]));return c=>{for(let u=0;u<o;u++)r[u]=l[u](c);return r}}function YO(t,n){const r={...t,...n},o={};for(const l in r)t[l]!==void 0&&n[l]!==void 0&&(o[l]=a1(t[l])(t[l],n[l]));return l=>{for(const c in o)r[c]=o[c](l);return r}}function XO(t,n){const r=[],o={color:0,var:0,number:0};for(let l=0;l<n.values.length;l++){const c=n.types[l],u=t.indexes[c][o[c]],d=t.values[u]??0;r[l]=d,o[c]++}return r}const FO=(t,n)=>{const r=Ka.createTransformer(n),o=pl(t),l=pl(n);return o.indexes.var.length===l.indexes.var.length&&o.indexes.color.length===l.indexes.color.length&&o.indexes.number.length>=l.indexes.number.length?Dm.has(t)&&!l.values.length||Dm.has(n)&&!o.values.length?BO(t,n):Fc(R4(XO(o,l),l.values),r):id(t,n)};function A4(t,n,r){return typeof t=="number"&&typeof n=="number"&&typeof r=="number"?yt(t,n,r):a1(t)(t,n)}const GO=t=>{const n=({timestamp:r})=>t(r);return{start:(r=!0)=>wt.update(n,r),stop:()=>Ur(n),now:()=>Cn.isProcessing?Cn.timestamp:Ln.now()}},j4=(t,n,r=10)=>{let o="";const l=Math.max(Math.round(n/r),2);for(let c=0;c<l;c++)o+=Math.round(t(c/(l-1))*1e4)/1e4+", ";return`linear(${o.substring(0,o.length-2)})`},rd=2e4;function i1(t){let n=0;const r=50;let o=t.next(n);for(;!o.done&&n<rd;)n+=r,o=t.next(n);return n>=rd?1/0:n}function qO(t,n=100,r){const o=r({...t,keyframes:[0,n]}),l=Math.min(i1(o),rd);return{type:"keyframes",ease:c=>o.next(l*c).value/n,duration:Aa(l)}}const _t={stiffness:100,damping:10,mass:1,velocity:0,duration:800,bounce:.3,visualDuration:.3,restSpeed:{granular:.01,default:2},restDelta:{granular:.005,default:.5},minDuration:.01,maxDuration:10,minDamping:.05,maxDamping:1};function _m(t,n){return t*Math.sqrt(1-n*n)}const KO=12;function WO(t,n,r){let o=r;for(let l=1;l<KO;l++)o=o-t(o)/n(o);return o}const Ih=.001;function ZO({duration:t=_t.duration,bounce:n=_t.bounce,velocity:r=_t.velocity,mass:o=_t.mass}){let l,c,u=1-n;u=wi(_t.minDamping,_t.maxDamping,u),t=wi(_t.minDuration,_t.maxDuration,Aa(t)),u<1?(l=v=>{const b=v*u,g=b*t,x=b-r,S=_m(v,u),C=Math.exp(-g);return Ih-x/S*C},c=v=>{const g=v*u*t,x=g*r+r,S=Math.pow(u,2)*Math.pow(v,2)*t,C=Math.exp(-g),z=_m(Math.pow(v,2),u);return(-l(v)+Ih>0?-1:1)*((x-S)*C)/z}):(l=v=>{const b=Math.exp(-v*t),g=(v-r)*t+1;return-Ih+b*g},c=v=>{const b=Math.exp(-v*t),g=(r-v)*(t*t);return b*g});const d=5/t,m=WO(l,c,d);if(t=fa(t),isNaN(m))return{stiffness:_t.stiffness,damping:_t.damping,duration:t};{const v=Math.pow(m,2)*o;return{stiffness:v,damping:u*2*Math.sqrt(o*v),duration:t}}}const QO=["duration","bounce"],JO=["stiffness","damping","mass"];function Ay(t,n){return n.some(r=>t[r]!==void 0)}function ek(t){let n={velocity:_t.velocity,stiffness:_t.stiffness,damping:_t.damping,mass:_t.mass,isResolvedFromDuration:!1,...t};if(!Ay(t,JO)&&Ay(t,QO))if(n.velocity=0,t.visualDuration){const r=t.visualDuration,o=2*Math.PI/(r*1.2),l=o*o,c=2*wi(.05,1,1-(t.bounce||0))*Math.sqrt(l);n={...n,mass:_t.mass,stiffness:l,damping:c}}else{const r=ZO({...t,velocity:0});n={...n,...r,mass:_t.mass},n.isResolvedFromDuration=!0}return n}function od(t=_t.visualDuration,n=_t.bounce){const r=typeof t!="object"?{visualDuration:t,keyframes:[0,1],bounce:n}:t;let{restSpeed:o,restDelta:l}=r;const c=r.keyframes[0],u=r.keyframes[r.keyframes.length-1],d={done:!1,value:c},{stiffness:m,damping:v,mass:b,duration:g,velocity:x,isResolvedFromDuration:S}=ek({...r,velocity:-Aa(r.velocity||0)}),C=x||0,z=v/(2*Math.sqrt(m*b)),E=u-c,T=Aa(Math.sqrt(m/b)),A=Math.abs(E)<5;o||(o=A?_t.restSpeed.granular:_t.restSpeed.default),l||(l=A?_t.restDelta.granular:_t.restDelta.default);let R,M,N,D,k,_;if(z<1)N=_m(T,z),D=(C+z*T*E)/N,R=I=>{const Y=Math.exp(-z*T*I);return u-Y*(D*Math.sin(N*I)+E*Math.cos(N*I))},k=z*T*D+E*N,_=z*T*E-D*N,M=I=>Math.exp(-z*T*I)*(k*Math.sin(N*I)+_*Math.cos(N*I));else if(z===1){R=Y=>u-Math.exp(-T*Y)*(E+(C+T*E)*Y);const I=C+T*E;M=Y=>Math.exp(-T*Y)*(T*I*Y-C)}else{const I=T*Math.sqrt(z*z-1);R=me=>{const ue=Math.exp(-z*T*me),X=Math.min(I*me,300);return u-ue*((C+z*T*E)*Math.sinh(X)+I*E*Math.cosh(X))/I};const Y=(C+z*T*E)/I,U=z*T*Y-E*I,de=z*T*E-Y*I;M=me=>{const ue=Math.exp(-z*T*me),X=Math.min(I*me,300);return ue*(U*Math.sinh(X)+de*Math.cosh(X))}}const L={calculatedDuration:S&&g||null,velocity:I=>fa(M(I)),next:I=>{if(!S&&z<1){const U=Math.exp(-z*T*I),de=Math.sin(N*I),me=Math.cos(N*I),ue=u-U*(D*de+E*me),X=fa(U*(k*de+_*me));return d.done=Math.abs(X)<=o&&Math.abs(u-ue)<=l,d.value=d.done?u:ue,d}const Y=R(I);if(S)d.done=I>=g;else{const U=fa(M(I));d.done=Math.abs(U)<=o&&Math.abs(u-Y)<=l}return d.value=d.done?u:Y,d},toString:()=>{const I=Math.min(i1(L),rd),Y=j4(U=>L.next(I*U).value,I,30);return I+"ms "+Y},toTransition:()=>{}};return L}od.applyToOptions=t=>{const n=qO(t,100,od);return t.ease=n.ease,t.duration=fa(n.duration),t.type="keyframes",t};const tk=5;function N4(t,n,r){const o=Math.max(n-tk,0);return u4(r-t(o),n-o)}function $m({keyframes:t,velocity:n=0,power:r=.8,timeConstant:o=325,bounceDamping:l=10,bounceStiffness:c=500,modifyTarget:u,min:d,max:m,restDelta:v=.5,restSpeed:b}){const g=t[0],x={done:!1,value:g},S=_=>d!==void 0&&_<d||m!==void 0&&_>m,C=_=>d===void 0?m:m===void 0||Math.abs(d-_)<Math.abs(m-_)?d:m;let z=r*n;const E=g+z,T=u===void 0?E:u(E);T!==E&&(z=T-g);const A=_=>-z*Math.exp(-_/o),R=_=>T+A(_),M=_=>{const L=A(_),I=R(_);x.done=Math.abs(L)<=v,x.value=x.done?T:I};let N,D;const k=_=>{S(x.value)&&(N=_,D=od({keyframes:[x.value,C(x.value)],velocity:N4(R,_,x.value),damping:l,stiffness:c,restDelta:v,restSpeed:b}))};return k(0),{calculatedDuration:null,next:_=>{let L=!1;return!D&&N===void 0&&(L=!0,M(_),k(_)),N!==void 0&&_>=N?D.next(_-N):(!L&&M(_),x)}}}function nk(t,n,r){const o=[],l=r||Br.mix||A4,c=t.length-1;for(let u=0;u<c;u++){let d=l(t[u],t[u+1]);if(n){const m=Array.isArray(n)?n[u]||Na:n;d=Fc(m,d)}o.push(d)}return o}function ak(t,n,{clamp:r=!0,ease:o,mixer:l}={}){const c=t.length;if(Yd(c===n.length),c===1)return()=>n[0];if(c===2&&n[0]===n[1])return()=>n[1];const u=t[0]===t[1];t[0]>t[c-1]&&(t=[...t].reverse(),n=[...n].reverse());const d=nk(n,o,l),m=d.length,v=b=>{if(u&&b<t[0])return n[0];let g=0;if(m>1)for(;g<t.length-2&&!(b<t[g+1]);g++);const x=kc(t[g],t[g+1],b);return d[g](x)};return r?b=>v(wi(t[0],t[c-1],b)):v}function ik(t,n){const r=t[t.length-1];for(let o=1;o<=n;o++){const l=kc(0,n,o);t.push(yt(r,1,l))}}function rk(t){const n=[0];return ik(n,t.length-1),n}function ok(t,n){return t.map(r=>r*n)}function sk(t,n){return t.map(()=>n||x4).splice(0,t.length-1)}function Cc({duration:t=300,keyframes:n,times:r,ease:o="easeInOut"}){const l=mO(o)?o.map(Cy):Cy(o),c={done:!1,value:n[0]},u=ok(r&&r.length===n.length?r:rk(n),t),d=ak(u,n,{ease:Array.isArray(l)?l:sk(n,l)});return{calculatedDuration:t,next:m=>(c.value=d(m),c.done=m>=t,c)}}const lk=t=>t!==null;function Xd(t,{repeat:n,repeatType:r="loop"},o,l=1){const c=t.filter(lk),d=l<0||n&&r!=="loop"&&n%2===1?0:c.length-1;return!d||o===void 0?c[d]:o}const ck={decay:$m,inertia:$m,tween:Cc,keyframes:Cc,spring:od};function O4(t){typeof t.type=="string"&&(t.type=ck[t.type])}class r1{constructor(){this.updateFinished()}get finished(){return this._finished}updateFinished(){this._finished=new Promise(n=>{this.resolve=n})}notifyFinished(){this.resolve()}then(n,r){return this.finished.then(n,r)}}const uk=t=>t/100;class sd extends r1{constructor(n){super(),this.state="idle",this.startTime=null,this.isStopped=!1,this.currentTime=0,this.holdTime=null,this.playbackSpeed=1,this.delayState={done:!1,value:void 0},this.stop=()=>{var o,l;const{motionValue:r}=this.options;r&&r.updatedAt!==Ln.now()&&this.tick(Ln.now()),this.isStopped=!0,this.state!=="idle"&&(this.teardown(),(l=(o=this.options).onStop)==null||l.call(o))},this.options=n,this.initAnimation(),this.play(),n.autoplay===!1&&this.pause()}initAnimation(){const{options:n}=this;O4(n);const{type:r=Cc,repeat:o=0,repeatDelay:l=0,repeatType:c,velocity:u=0}=n;let{keyframes:d}=n;const m=r||Cc;m!==Cc&&typeof d[0]!="number"&&(this.mixKeyframes=Fc(uk,A4(d[0],d[1])),d=[0,100]);const v=m({...n,keyframes:d});c==="mirror"&&(this.mirroredGenerator=m({...n,keyframes:[...d].reverse(),velocity:-u})),v.calculatedDuration===null&&(v.calculatedDuration=i1(v));const{calculatedDuration:b}=v;this.calculatedDuration=b,this.resolvedDuration=b+l,this.totalDuration=this.resolvedDuration*(o+1)-l,this.generator=v}updateTime(n){const r=Math.round(n-this.startTime)*this.playbackSpeed;this.holdTime!==null?this.currentTime=this.holdTime:this.currentTime=r}tick(n,r=!1){const{generator:o,totalDuration:l,mixKeyframes:c,mirroredGenerator:u,resolvedDuration:d,calculatedDuration:m}=this;if(this.startTime===null)return o.next(0);const{delay:v=0,keyframes:b,repeat:g,repeatType:x,repeatDelay:S,type:C,onUpdate:z,finalKeyframe:E}=this.options;this.speed>0?this.startTime=Math.min(this.startTime,n):this.speed<0&&(this.startTime=Math.min(n-l/this.speed,this.startTime)),r?this.currentTime=n:this.updateTime(n);const T=this.currentTime-v*(this.playbackSpeed>=0?1:-1),A=this.playbackSpeed>=0?T<0:T>l;this.currentTime=Math.max(T,0),this.state==="finished"&&this.holdTime===null&&(this.currentTime=l);let R=this.currentTime,M=o;if(g){const _=Math.min(this.currentTime,l)/d;let L=Math.floor(_),I=_%1;!I&&_>=1&&(I=1),I===1&&L--,L=Math.min(L,g+1),!!(L%2)&&(x==="reverse"?(I=1-I,S&&(I-=S/d)):x==="mirror"&&(M=u)),R=wi(0,1,I)*d}let N;A?(this.delayState.value=b[0],N=this.delayState):N=M.next(R),c&&!A&&(N.value=c(N.value));let{done:D}=N;!A&&m!==null&&(D=this.playbackSpeed>=0?this.currentTime>=l:this.currentTime<=0);const k=this.holdTime===null&&(this.state==="finished"||this.state==="running"&&D);return k&&C!==$m&&(N.value=Xd(b,this.options,E,this.speed)),z&&z(N.value),k&&this.finish(),N}then(n,r){return this.finished.then(n,r)}get duration(){return Aa(this.calculatedDuration)}get iterationDuration(){const{delay:n=0}=this.options||{};return this.duration+Aa(n)}get time(){return Aa(this.currentTime)}set time(n){n=fa(n),this.currentTime=n,this.startTime===null||this.holdTime!==null||this.playbackSpeed===0?this.holdTime=n:this.driver&&(this.startTime=this.driver.now()-n/this.playbackSpeed),this.driver?this.driver.start(!1):(this.startTime=0,this.state="paused",this.holdTime=n,this.tick(n))}getGeneratorVelocity(){const n=this.currentTime;if(n<=0)return this.options.velocity||0;if(this.generator.velocity)return this.generator.velocity(n);const r=this.generator.next(n).value;return N4(o=>this.generator.next(o).value,n,r)}get speed(){return this.playbackSpeed}set speed(n){const r=this.playbackSpeed!==n;r&&this.driver&&this.updateTime(Ln.now()),this.playbackSpeed=n,r&&this.driver&&(this.time=Aa(this.currentTime))}play(){var l,c;if(this.isStopped)return;const{driver:n=GO,startTime:r}=this.options;this.driver||(this.driver=n(u=>this.tick(u))),(c=(l=this.options).onPlay)==null||c.call(l);const o=this.driver.now();this.state==="finished"?(this.updateFinished(),this.startTime=o):this.holdTime!==null?this.startTime=o-this.holdTime:this.startTime||(this.startTime=r??o),this.state==="finished"&&this.speed<0&&(this.startTime+=this.calculatedDuration),this.holdTime=null,this.state="running",this.driver.start()}pause(){this.state="paused",this.updateTime(Ln.now()),this.holdTime=this.currentTime}complete(){this.state!=="running"&&this.play(),this.state="finished",this.holdTime=null}finish(){var n,r;this.notifyFinished(),this.teardown(),this.state="finished",(r=(n=this.options).onComplete)==null||r.call(n)}cancel(){var n,r;this.holdTime=null,this.startTime=0,this.tick(0),this.teardown(),(r=(n=this.options).onCancel)==null||r.call(n)}teardown(){this.state="idle",this.stopDriver(),this.startTime=this.holdTime=null}stopDriver(){this.driver&&(this.driver.stop(),this.driver=void 0)}sample(n){return this.startTime=0,this.tick(n,!0)}attachTimeline(n){var r;return this.options.allowFlatten&&(this.options.type="keyframes",this.options.ease="linear",this.initAnimation()),(r=this.driver)==null||r.stop(),n.observe(this)}}function fk(t){for(let n=1;n<t.length;n++)t[n]??(t[n]=t[n-1])}const Po=t=>t*180/Math.PI,Lm=t=>{const n=Po(Math.atan2(t[1],t[0]));return Pm(n)},dk={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scale:t=>(Math.abs(t[0])+Math.abs(t[3]))/2,rotate:Lm,rotateZ:Lm,skewX:t=>Po(Math.atan(t[1])),skewY:t=>Po(Math.atan(t[2])),skew:t=>(Math.abs(t[1])+Math.abs(t[2]))/2},Pm=t=>(t=t%360,t<0&&(t+=360),t),jy=Lm,Ny=t=>Math.sqrt(t[0]*t[0]+t[1]*t[1]),Oy=t=>Math.sqrt(t[4]*t[4]+t[5]*t[5]),pk={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:Ny,scaleY:Oy,scale:t=>(Ny(t)+Oy(t))/2,rotateX:t=>Pm(Po(Math.atan2(t[6],t[5]))),rotateY:t=>Pm(Po(Math.atan2(-t[2],t[0]))),rotateZ:jy,rotate:jy,skewX:t=>Po(Math.atan(t[4])),skewY:t=>Po(Math.atan(t[1])),skew:t=>(Math.abs(t[1])+Math.abs(t[4]))/2};function Im(t){return t.includes("scale")?1:0}function Hm(t,n){if(!t||t==="none")return Im(n);const r=t.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);let o,l;if(r)o=pk,l=r;else{const d=t.match(/^matrix\(([-\d.e\s,]+)\)$/u);o=dk,l=d}if(!l)return Im(n);const c=o[n],u=l[1].split(",").map(mk);return typeof c=="function"?c(u):u[c]}const hk=(t,n)=>{const{transform:r="none"}=getComputedStyle(t);return Hm(r,n)};function mk(t){return parseFloat(t.trim())}const wl=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],Sl=new Set([...wl,"pathRotation"]),ky=t=>t===yl||t===Ae,gk=new Set(["x","y","z"]),vk=wl.filter(t=>!gk.has(t));function bk(t){const n=[];return vk.forEach(r=>{const o=t.getValue(r);o!==void 0&&(n.push([r,o.get()]),o.set(r.startsWith("scale")?1:0))}),n}const $r={width:({x:t},{paddingLeft:n="0",paddingRight:r="0",boxSizing:o})=>{const l=t.max-t.min;return o==="border-box"?l:l-parseFloat(n)-parseFloat(r)},height:({y:t},{paddingTop:n="0",paddingBottom:r="0",boxSizing:o})=>{const l=t.max-t.min;return o==="border-box"?l:l-parseFloat(n)-parseFloat(r)},top:(t,{top:n})=>parseFloat(n),left:(t,{left:n})=>parseFloat(n),bottom:({y:t},{top:n})=>parseFloat(n)+(t.max-t.min),right:({x:t},{left:n})=>parseFloat(n)+(t.max-t.min),x:(t,{transform:n})=>Hm(n,"x"),y:(t,{transform:n})=>Hm(n,"y")};$r.translateX=$r.x;$r.translateY=$r.y;const Vo=new Set;let Vm=!1,Bm=!1,Um=!1;function k4(){if(Bm){const t=Array.from(Vo).filter(o=>o.needsMeasurement),n=new Set(t.map(o=>o.element)),r=new Map;n.forEach(o=>{const l=bk(o);l.length&&(r.set(o,l),o.render())}),t.forEach(o=>o.measureInitialState()),n.forEach(o=>{o.render();const l=r.get(o);l&&l.forEach(([c,u])=>{var d;(d=o.getValue(c))==null||d.set(u)})}),t.forEach(o=>o.measureEndState()),t.forEach(o=>{o.suspendedScrollY!==void 0&&window.scrollTo(0,o.suspendedScrollY)})}Bm=!1,Vm=!1,Vo.forEach(t=>t.complete(Um)),Vo.clear()}function D4(){Vo.forEach(t=>{t.readKeyframes(),t.needsMeasurement&&(Bm=!0)})}function xk(){Um=!0,D4(),k4(),Um=!1}class o1{constructor(n,r,o,l,c,u=!1){this.state="pending",this.isAsync=!1,this.needsMeasurement=!1,this.unresolvedKeyframes=[...n],this.onComplete=r,this.name=o,this.motionValue=l,this.element=c,this.isAsync=u}scheduleResolve(){this.state="scheduled",this.isAsync?(Vo.add(this),Vm||(Vm=!0,wt.read(D4),wt.resolveKeyframes(k4))):(this.readKeyframes(),this.complete())}readKeyframes(){const{unresolvedKeyframes:n,name:r,element:o,motionValue:l}=this;if(n[0]===null){const c=l==null?void 0:l.get(),u=n[n.length-1];if(c!==void 0)n[0]=c;else if(o&&r){const d=o.readValue(r,u);d!=null&&(n[0]=d)}n[0]===void 0&&(n[0]=u),l&&c===void 0&&l.set(n[0])}fk(n)}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(n=!1){this.state="complete",this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,n),Vo.delete(this)}cancel(){this.state==="scheduled"&&(Vo.delete(this),this.state="pending")}resume(){this.state==="pending"&&this.scheduleResolve()}}const yk=t=>t.startsWith("--");function _4(t,n,r){yk(n)?t.style.setProperty(n,r):t.style[n]=r}const wk={};function $4(t,n){const r=c4(t);return()=>wk[n]??r()}const Sk=$4(()=>window.ScrollTimeline!==void 0,"scrollTimeline"),L4=$4(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing"),wc=([t,n,r,o])=>`cubic-bezier(${t}, ${n}, ${r}, ${o})`,Dy={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:wc([0,.65,.55,1]),circOut:wc([.55,0,1,.45]),backIn:wc([.31,.01,.66,-.59]),backOut:wc([.33,1.53,.69,.99])};function P4(t,n){if(t)return typeof t=="function"?L4()?j4(t,n):"ease-out":y4(t)?wc(t):Array.isArray(t)?t.map(r=>P4(r,n)||Dy.easeOut):Dy[t]}function Ck(t,n,r,{delay:o=0,duration:l=300,repeat:c=0,repeatType:u="loop",ease:d="easeOut",times:m}={},v=void 0){const b={[n]:r};m&&(b.offset=m);const g=P4(d,l);Array.isArray(g)&&(b.easing=g);const x={delay:o,duration:l,easing:Array.isArray(g)?"linear":g,fill:"both",iterations:c+1,direction:u==="reverse"?"alternate":"normal"};return v&&(x.pseudoElement=v),t.animate(b,x)}function I4(t){return typeof t=="function"&&"applyToOptions"in t}function Tk({type:t,...n}){return I4(t)&&L4()?t.applyToOptions(n):(n.duration??(n.duration=300),n.ease??(n.ease="easeOut"),n)}class H4 extends r1{constructor(n){if(super(),this.finishedTime=null,this.isStopped=!1,this.manualStartTime=null,!n)return;const{element:r,name:o,keyframes:l,pseudoElement:c,allowFlatten:u=!1,finalKeyframe:d,onComplete:m}=n;this.isPseudoElement=!!c,this.allowFlatten=u,this.options=n,Yd(typeof n.type!="string");const v=Tk(n);this.animation=Ck(r,o,l,v,c),v.autoplay===!1&&this.animation.pause(),this.animation.onfinish=()=>{if(this.finishedTime=this.time,!c){const b=Xd(l,this.options,d,this.speed);this.updateMotionValue&&this.updateMotionValue(b),_4(r,o,b),this.animation.cancel()}m==null||m(),this.notifyFinished()}}play(){this.isStopped||(this.manualStartTime=null,this.animation.play(),this.state==="finished"&&this.updateFinished())}pause(){this.animation.pause()}complete(){var n,r;(r=(n=this.animation).finish)==null||r.call(n)}cancel(){try{this.animation.cancel()}catch{}}stop(){if(this.isStopped)return;this.isStopped=!0;const{state:n}=this;n==="idle"||n==="finished"||(this.updateMotionValue?this.updateMotionValue():this.commitStyles(),this.isPseudoElement||this.cancel())}commitStyles(){var r,o,l;const n=(r=this.options)==null?void 0:r.element;!this.isPseudoElement&&(n!=null&&n.isConnected)&&((l=(o=this.animation).commitStyles)==null||l.call(o))}get duration(){var r,o;const n=((o=(r=this.animation.effect)==null?void 0:r.getComputedTiming)==null?void 0:o.call(r).duration)||0;return Aa(Number(n))}get iterationDuration(){const{delay:n=0}=this.options||{};return this.duration+Aa(n)}get time(){return Aa(Number(this.animation.currentTime)||0)}set time(n){const r=this.finishedTime!==null;this.manualStartTime=null,this.finishedTime=null,this.animation.currentTime=fa(n),r&&this.animation.pause()}get speed(){return this.animation.playbackRate}set speed(n){n<0&&(this.finishedTime=null),this.animation.playbackRate=n}get state(){return this.finishedTime!==null?"finished":this.animation.playState}get startTime(){return this.manualStartTime??Number(this.animation.startTime)}set startTime(n){this.manualStartTime=this.animation.startTime=n}attachTimeline({timeline:n,rangeStart:r,rangeEnd:o,observe:l}){var c;return this.allowFlatten&&((c=this.animation.effect)==null||c.updateTiming({easing:"linear"})),this.animation.onfinish=null,n&&Sk()?(this.animation.timeline=n,r&&(this.animation.rangeStart=r),o&&(this.animation.rangeEnd=o),Na):l(this)}}const V4={anticipate:g4,backInOut:m4,circInOut:b4};function Ek(t){return t in V4}function zk(t){typeof t.ease=="string"&&Ek(t.ease)&&(t.ease=V4[t.ease])}const Hh=10;class Mk extends H4{constructor(n){zk(n),O4(n),super(n),n.startTime!==void 0&&n.autoplay!==!1&&(this.startTime=n.startTime),this.options=n}updateMotionValue(n){const{motionValue:r,onUpdate:o,onComplete:l,element:c,...u}=this.options;if(!r)return;if(n!==void 0){r.set(n);return}const d=new sd({...u,autoplay:!1}),m=Math.max(Hh,Ln.now()-this.startTime),v=wi(0,Hh,m-Hh),b=d.sample(m).value,{name:g}=this.options;c&&g&&_4(c,g,b),r.setWithVelocity(d.sample(Math.max(0,m-v)).value,b,v),d.stop()}}const _y=(t,n)=>n==="zIndex"?!1:!!(typeof t=="number"||Array.isArray(t)||typeof t=="string"&&(Ka.test(t)||t==="0")&&!t.startsWith("url("));function Rk(t){const n=t[0];if(t.length===1)return!0;for(let r=0;r<t.length;r++)if(t[r]!==n)return!0}function Ak(t,n,r,o){const l=t[0];if(l===null)return!1;if(n==="display"||n==="visibility")return!0;const c=t[t.length-1],u=_y(l,n),d=_y(c,n);return!u||!d?!1:Rk(t)||(r==="spring"||I4(r))&&o}function Ym(t){t.duration=0,t.type="keyframes"}const B4=new Set(["opacity","clipPath","filter","transform","backgroundColor"]),jk=/^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;function Nk(t){for(let n=0;n<t.length;n++)if(typeof t[n]=="string"&&jk.test(t[n]))return!0;return!1}const Ok=new Set(["color","backgroundColor","outlineColor","fill","stroke","borderColor","borderTopColor","borderRightColor","borderBottomColor","borderLeftColor"]),kk=c4(()=>Object.hasOwnProperty.call(Element.prototype,"animate"));function Dk(t){var g;const{motionValue:n,name:r,repeatDelay:o,repeatType:l,damping:c,type:u,keyframes:d}=t,m=(g=n==null?void 0:n.owner)==null?void 0:g.current;if(!(m instanceof HTMLElement)&&!(m instanceof SVGElement))return!1;const{onUpdate:v,transformTemplate:b}=n.owner.getProps();return kk()&&r&&(B4.has(r)||Ok.has(r)&&Nk(d))&&(r!=="transform"||!b)&&!v&&!o&&l!=="mirror"&&c!==0&&u!=="inertia"}const _k=40;class $k extends r1{constructor({autoplay:n=!0,delay:r=0,type:o="keyframes",repeat:l=0,repeatDelay:c=0,repeatType:u="loop",keyframes:d,name:m,motionValue:v,element:b,...g}){var C;super(),this.stop=()=>{var z,E;this._animation&&(this._animation.stop(),(z=this.stopTimeline)==null||z.call(this)),(E=this.keyframeResolver)==null||E.cancel()},this.createdAt=Ln.now();const x={autoplay:n,delay:r,type:o,repeat:l,repeatDelay:c,repeatType:u,name:m,motionValue:v,element:b,...g},S=(b==null?void 0:b.KeyframeResolver)||o1;this.keyframeResolver=new S(d,(z,E,T)=>this.onKeyframesResolved(z,E,x,!T),m,v,b),(C=this.keyframeResolver)==null||C.scheduleResolve()}onKeyframesResolved(n,r,o,l){var T,A;this.keyframeResolver=void 0;const{name:c,type:u,velocity:d,delay:m,isHandoff:v,onUpdate:b}=o;this.resolvedAt=Ln.now();let g=!0;Ak(n,c,u,d)||(g=!1,(Br.instantAnimations||!m)&&(b==null||b(Xd(n,o,r))),n[0]=n[n.length-1],Ym(o),o.repeat=0);const S={startTime:l?this.resolvedAt?this.resolvedAt-this.createdAt>_k?this.resolvedAt:this.createdAt:this.createdAt:void 0,finalKeyframe:r,...o,keyframes:n},C=g&&!v&&Dk(S),z=(A=(T=S.motionValue)==null?void 0:T.owner)==null?void 0:A.current;let E;if(C)try{E=new Mk({...S,element:z})}catch{E=new sd(S)}else E=new sd(S);E.finished.then(()=>{this.notifyFinished()}).catch(Na),this.pendingTimeline&&(this.stopTimeline=E.attachTimeline(this.pendingTimeline),this.pendingTimeline=void 0),this._animation=E}get finished(){return this._animation?this.animation.finished:this._finished}then(n,r){return this.finished.finally(n).then(()=>{})}get animation(){var n;return this._animation||((n=this.keyframeResolver)==null||n.resume(),xk()),this._animation}get duration(){return this.animation.duration}get iterationDuration(){return this.animation.iterationDuration}get time(){return this.animation.time}set time(n){this.animation.time=n}get speed(){return this.animation.speed}get state(){return this.animation.state}set speed(n){this.animation.speed=n}get startTime(){return this.animation.startTime}attachTimeline(n){return this._animation?this.stopTimeline=this.animation.attachTimeline(n):this.pendingTimeline=n,()=>this.stop()}play(){this.animation.play()}pause(){this.animation.pause()}complete(){this.animation.complete()}cancel(){var n;this._animation&&this.animation.cancel(),(n=this.keyframeResolver)==null||n.cancel()}}function U4(t,n,r,o=0,l=1){const c=Array.from(t).sort((v,b)=>v.sortNodePosition(b)).indexOf(n),u=t.size,d=(u-1)*o;return typeof r=="function"?r(c,u):l===1?c*o:d-c*o}const $y=30,Lk=t=>!isNaN(parseFloat(t));class Pk{constructor(n,r={}){this.canTrackVelocity=null,this.events={},this.updateAndNotify=o=>{var c;const l=Ln.now();if(this.updatedAt!==l&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(o),this.current!==this.prev&&((c=this.events.change)==null||c.notify(this.current),this.dependents))for(const u of this.dependents)u.dirty()},this.hasAnimated=!1,this.setCurrent(n),this.owner=r.owner}setCurrent(n){this.current=n,this.updatedAt=Ln.now(),this.canTrackVelocity===null&&n!==void 0&&(this.canTrackVelocity=Lk(this.current))}setPrevFrameValue(n=this.current){this.prevFrameValue=n,this.prevUpdatedAt=this.updatedAt}onChange(n){return this.on("change",n)}on(n,r){this.events[n]||(this.events[n]=new Zg);const o=this.events[n].add(r);return n==="change"?()=>{o(),wt.read(()=>{this.events.change.getSize()||this.stop()})}:o}clearListeners(){for(const n in this.events)this.events[n].clear()}attach(n,r){this.passiveEffect=n,this.stopPassiveEffect=r}set(n){this.passiveEffect?this.passiveEffect(n,this.updateAndNotify):this.updateAndNotify(n)}setWithVelocity(n,r,o){this.set(r),this.prev=void 0,this.prevFrameValue=n,this.prevUpdatedAt=this.updatedAt-o}jump(n,r=!0){this.updateAndNotify(n),this.prev=n,this.prevUpdatedAt=this.prevFrameValue=void 0,r&&this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}dirty(){var n;(n=this.events.change)==null||n.notify(this.current)}addDependent(n){this.dependents||(this.dependents=new Set),this.dependents.add(n)}removeDependent(n){this.dependents&&this.dependents.delete(n)}get(){return this.current}getPrevious(){return this.prev}getVelocity(){const n=Ln.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||n-this.updatedAt>$y)return 0;const r=Math.min(this.updatedAt-this.prevUpdatedAt,$y);return u4(parseFloat(this.current)-parseFloat(this.prevFrameValue),r)}start(n){return this.stop(),new Promise(r=>{this.hasAnimated=!0,this.animation=n(r),this.events.animationStart&&this.events.animationStart.notify()}).then(()=>{this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()})}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){delete this.animation}destroy(){var n,r;(n=this.dependents)==null||n.clear(),(r=this.events.destroy)==null||r.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}}function hl(t,n){return new Pk(t,n)}function s1(t,n){if(t!=null&&t.inherit&&n){const{inherit:r,...o}=t;return{...n,...o}}return t}function l1(t,n){const r=(t==null?void 0:t[n])??(t==null?void 0:t.default)??t;return r!==t?s1(r,t):r}const Ik={type:"spring",stiffness:500,damping:25,restSpeed:10},Hk=t=>({type:"spring",stiffness:550,damping:t===0?2*Math.sqrt(550):30,restSpeed:10}),Vk={type:"keyframes",duration:.8},Bk={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},Uk=(t,{keyframes:n})=>n.length>2?Vk:Sl.has(t)?t.startsWith("scale")?Hk(n[1]):Ik:Bk,Yk=new Set(["when","delay","delayChildren","staggerChildren","staggerDirection","repeat","repeatType","repeatDelay","from","elapsed"]);function Xk(t){for(const n in t)if(!Yk.has(n))return!0;return!1}const c1=(t,n,r,o={},l,c)=>u=>{const d=l1(o,t)||{},m=d.delay||o.delay||0;let{elapsed:v=0}=o;v=v-fa(m);const b={keyframes:Array.isArray(r)?r:[null,r],ease:"easeOut",velocity:n.getVelocity(),...d,delay:-v,onUpdate:x=>{n.set(x),d.onUpdate&&d.onUpdate(x)},onComplete:()=>{u(),d.onComplete&&d.onComplete()},name:t,motionValue:n,element:c?void 0:l};Xk(d)||Object.assign(b,Uk(t,b)),b.duration&&(b.duration=fa(b.duration)),b.repeatDelay&&(b.repeatDelay=fa(b.repeatDelay)),b.from!==void 0&&(b.keyframes[0]=b.from);let g=!1;if((b.type===!1||b.duration===0&&!b.repeatDelay)&&(Ym(b),b.delay===0&&(g=!0)),(Br.instantAnimations||Br.skipAnimations||l!=null&&l.shouldSkipAnimations||d.skipAnimations)&&(g=!0,Ym(b),b.delay=0),b.allowFlatten=!d.type&&!d.ease,g&&!c&&n.get()!==void 0){const x=Xd(b.keyframes,d);if(x!==void 0){wt.update(()=>{b.onUpdate(x),b.onComplete()});return}}return d.isSync?new sd(b):new $k(b)},Fk=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function Gk(t){const n=Fk.exec(t);if(!n)return[,];const[,r,o,l]=n;return[`--${r??o}`,l]}function Y4(t,n,r=1){const[o,l]=Gk(t);if(!o)return;const c=window.getComputedStyle(n).getPropertyValue(o);if(c){const u=c.trim();return o4(u)?parseFloat(u):u}return e1(l)?Y4(l,n,r+1):l}function Ly(t){const n=[{},{}];return t==null||t.values.forEach((r,o)=>{n[0][o]=r.get(),n[1][o]=r.getVelocity()}),n}function u1(t,n,r,o){if(typeof n=="function"){const[l,c]=Ly(o);n=n(r!==void 0?r:t.custom,l,c)}if(typeof n=="string"&&(n=t.variants&&t.variants[n]),typeof n=="function"){const[l,c]=Ly(o);n=n(r!==void 0?r:t.custom,l,c)}return n}function Bo(t,n,r){const o=t.getProps();return u1(o,n,r!==void 0?r:o.custom,t)}const X4=new Set(["width","height","top","left","right","bottom",...wl]),Xm=t=>Array.isArray(t);function qk(t,n,r){t.hasValue(n)?t.getValue(n).set(r):t.addValue(n,hl(r))}function Kk(t){return Xm(t)?t[t.length-1]||0:t}function Wk(t,n){const r=Bo(t,n);let{transitionEnd:o={},transition:l={},...c}=r||{};c={...c,...o};for(const u in c){const d=Kk(c[u]);qk(t,u,d)}}const Tn=t=>!!(t&&t.getVelocity);function Zk(t){return!!(Tn(t)&&t.add)}function Fm(t,n){const r=t.getValue("willChange");if(Zk(r))return r.add(n);if(!r&&Br.WillChange){const o=new Br.WillChange("auto");t.addValue("willChange",o),o.add(n)}}function f1(t){return t.replace(/([A-Z])/g,n=>`-${n.toLowerCase()}`)}const Qk="framerAppearId",F4="data-"+f1(Qk);function G4(t){return t.props[F4]}function Jk({protectedKeys:t,needsAnimating:n},r){const o=t.hasOwnProperty(r)&&n[r]!==!0;return n[r]=!1,o}function q4(t,n,{delay:r=0,transitionOverride:o,type:l}={}){let{transition:c,transitionEnd:u,...d}=n;const m=t.getDefaultTransition();c=c?s1(c,m):m;const v=c==null?void 0:c.reduceMotion,b=c==null?void 0:c.skipAnimations;o&&(c=o);const g=[],x=l&&t.animationState&&t.animationState.getState()[l],S=c==null?void 0:c.path;S&&S.animateVisualElement(t,d,c,r,g);for(const C in d){const z=t.getValue(C,t.latestValues[C]??null),E=d[C];if(E===void 0||x&&Jk(x,C))continue;const T={delay:r,...l1(c||{},C)};b&&(T.skipAnimations=!0);const A=z.get();if(A!==void 0&&!z.isAnimating()&&!Array.isArray(E)&&E===A&&!T.velocity){wt.update(()=>z.set(E));continue}let R=!1;if(window.MotionHandoffAnimation){const D=G4(t);if(D){const k=window.MotionHandoffAnimation(D,C,wt);k!==null&&(T.startTime=k,R=!0)}}Fm(t,C);const M=v??t.shouldReduceMotion;z.start(c1(C,z,E,M&&X4.has(C)?{type:!1}:T,t,R));const N=z.animation;N&&g.push(N)}if(u){const C=()=>wt.update(()=>{u&&Wk(t,u)});g.length?Promise.all(g).then(C):C()}return g}function Gm(t,n,r={}){var m;const o=Bo(t,n,r.type==="exit"?(m=t.presenceContext)==null?void 0:m.custom:void 0);let{transition:l=t.getDefaultTransition()||{}}=o||{};r.transitionOverride&&(l=r.transitionOverride);const c=o?()=>Promise.all(q4(t,o,r)):()=>Promise.resolve(),u=t.variantChildren&&t.variantChildren.size?(v=0)=>{const{delayChildren:b=0,staggerChildren:g,staggerDirection:x}=l;return eD(t,n,v,b,g,x,r)}:()=>Promise.resolve(),{when:d}=l;if(d){const[v,b]=d==="beforeChildren"?[c,u]:[u,c];return v().then(()=>b())}else return Promise.all([c(),u(r.delay)])}function eD(t,n,r=0,o=0,l=0,c=1,u){const d=[];for(const m of t.variantChildren)m.notify("AnimationStart",n),d.push(Gm(m,n,{...u,delay:r+(typeof o=="function"?0:o)+U4(t.variantChildren,m,o,l,c)}).then(()=>m.notify("AnimationComplete",n)));return Promise.all(d)}function tD(t,n,r={}){t.notify("AnimationStart",n);let o;if(Array.isArray(n)){const l=n.map(c=>Gm(t,c,r));o=Promise.all(l)}else if(typeof n=="string")o=Gm(t,n,r);else{const l=typeof n=="function"?Bo(t,n,r.custom):n;o=Promise.all(q4(t,l,r))}return o.then(()=>{t.notify("AnimationComplete",n)})}const nD={test:t=>t==="auto",parse:t=>t},K4=t=>n=>n.test(t),W4=[yl,Ae,vi,Vi,RO,MO,nD],Py=t=>W4.find(K4(t));function aD(t){return typeof t=="number"?t===0:t!==null?t==="none"||t==="0"||l4(t):!0}const iD=new Set(["brightness","contrast","saturate","opacity"]);function rD(t){const[n,r]=t.slice(0,-1).split("(");if(n==="drop-shadow")return t;const[o]=r.match(t1)||[];if(!o)return t;const l=r.replace(o,"");let c=iD.has(n)?1:0;return o!==r&&(c*=100),n+"("+c+l+")"}const oD=/\b([a-z-]*)\(.*?\)/gu,qm={...Ka,getAnimatableNone:t=>{const n=t.match(oD);return n?n.map(rD).join(" "):t}},Km={...Ka,getAnimatableNone:t=>{const n=Ka.parse(t);return Ka.createTransformer(t)(n.map(o=>typeof o=="number"?0:typeof o=="object"?{...o,alpha:1}:o))}},Iy={...yl,transform:Math.round},sD={rotate:Vi,pathRotation:Vi,rotateX:Vi,rotateY:Vi,rotateZ:Vi,scale:Rf,scaleX:Rf,scaleY:Rf,scaleZ:Rf,skew:Vi,skewX:Vi,skewY:Vi,distance:Ae,translateX:Ae,translateY:Ae,translateZ:Ae,x:Ae,y:Ae,z:Ae,perspective:Ae,transformPerspective:Ae,opacity:Dc,originX:Ey,originY:Ey,originZ:Ae},ld={borderWidth:Ae,borderTopWidth:Ae,borderRightWidth:Ae,borderBottomWidth:Ae,borderLeftWidth:Ae,borderRadius:Ae,borderTopLeftRadius:Ae,borderTopRightRadius:Ae,borderBottomRightRadius:Ae,borderBottomLeftRadius:Ae,width:Ae,maxWidth:Ae,height:Ae,maxHeight:Ae,top:Ae,right:Ae,bottom:Ae,left:Ae,inset:Ae,insetBlock:Ae,insetBlockStart:Ae,insetBlockEnd:Ae,insetInline:Ae,insetInlineStart:Ae,insetInlineEnd:Ae,padding:Ae,paddingTop:Ae,paddingRight:Ae,paddingBottom:Ae,paddingLeft:Ae,paddingBlock:Ae,paddingBlockStart:Ae,paddingBlockEnd:Ae,paddingInline:Ae,paddingInlineStart:Ae,paddingInlineEnd:Ae,margin:Ae,marginTop:Ae,marginRight:Ae,marginBottom:Ae,marginLeft:Ae,marginBlock:Ae,marginBlockStart:Ae,marginBlockEnd:Ae,marginInline:Ae,marginInlineStart:Ae,marginInlineEnd:Ae,fontSize:Ae,backgroundPositionX:Ae,backgroundPositionY:Ae,...sD,zIndex:Iy,fillOpacity:Dc,strokeOpacity:Dc,numOctaves:Iy},lD={...ld,color:Wt,backgroundColor:Wt,outlineColor:Wt,fill:Wt,stroke:Wt,borderColor:Wt,borderTopColor:Wt,borderRightColor:Wt,borderBottomColor:Wt,borderLeftColor:Wt,filter:qm,WebkitFilter:qm,mask:Km,WebkitMask:Km},Z4=t=>lD[t],cD=new Set([qm,Km]);function Q4(t,n){let r=Z4(t);return cD.has(r)||(r=Ka),r.getAnimatableNone?r.getAnimatableNone(n):void 0}const uD=new Set(["auto","none","0"]);function fD(t,n,r){let o=0,l;for(;o<t.length&&!l;){const c=t[o];typeof c=="string"&&!uD.has(c)&&pl(c).values.length&&(l=t[o]),o++}if(l&&r)for(const c of n)t[c]=Q4(r,l)}class dD extends o1{constructor(n,r,o,l,c){super(n,r,o,l,c,!0)}readKeyframes(){const{unresolvedKeyframes:n,element:r,name:o}=this;if(!r||!r.current)return;super.readKeyframes();for(let b=0;b<n.length;b++){let g=n[b];if(typeof g=="string"&&(g=g.trim(),e1(g))){const x=Y4(g,r.current);x!==void 0&&(n[b]=x),b===n.length-1&&(this.finalKeyframe=g)}}if(this.resolveNoneKeyframes(),!X4.has(o)||n.length!==2)return;const[l,c]=n,u=Py(l),d=Py(c),m=Ty(l),v=Ty(c);if(m!==v&&$r[o]){this.needsMeasurement=!0;return}if(u!==d)if(ky(u)&&ky(d))for(let b=0;b<n.length;b++){const g=n[b];typeof g=="string"&&(n[b]=parseFloat(g))}else $r[o]&&(this.needsMeasurement=!0)}resolveNoneKeyframes(){const{unresolvedKeyframes:n,name:r}=this,o=[];for(let l=0;l<n.length;l++)(n[l]===null||aD(n[l]))&&o.push(l);o.length&&fD(n,o,r)}measureInitialState(){const{element:n,unresolvedKeyframes:r,name:o}=this;if(!n||!n.current)return;o==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=$r[o](n.measureViewportBox(),window.getComputedStyle(n.current)),r[0]=this.measuredOrigin;const l=r[r.length-1];l!==void 0&&n.getValue(o,l).jump(l,!1)}measureEndState(){var d;const{element:n,name:r,unresolvedKeyframes:o}=this;if(!n||!n.current)return;const l=n.getValue(r);l&&l.jump(this.measuredOrigin,!1);const c=o.length-1,u=o[c];o[c]=$r[r](n.measureViewportBox(),window.getComputedStyle(n.current)),u!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=u),(d=this.removedTransforms)!=null&&d.length&&this.removedTransforms.forEach(([m,v])=>{n.getValue(m).set(v)}),this.resolveNoneKeyframes()}}const d1=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"];function J4(t,n,r){if(t==null)return[];if(t instanceof EventTarget)return[t];if(typeof t=="string"){let o=document;const l=(r==null?void 0:r[t])??o.querySelectorAll(t);return l?Array.from(l):[]}return Array.from(t).filter(o=>o!=null)}const Wm=(t,n)=>n&&typeof t=="number"?n.transform(t):t;function Bf(t){return s4(t)&&"offsetHeight"in t&&!("ownerSVGElement"in t)}const{schedule:p1}=w4(queueMicrotask,!1),Ga={x:!1,y:!1};function eC(){return Ga.x||Ga.y}function pD(t){return t==="x"||t==="y"?Ga[t]?null:(Ga[t]=!0,()=>{Ga[t]=!1}):Ga.x||Ga.y?null:(Ga.x=Ga.y=!0,()=>{Ga.x=Ga.y=!1})}function tC(t,n){const r=J4(t),o=new AbortController,l={passive:!0,...n,signal:o.signal};return[r,l,()=>o.abort()]}function hD(t){return!(t.pointerType==="touch"||eC())}function mD(t,n,r={}){const[o,l,c]=tC(t,r);return o.forEach(u=>{let d=!1,m=!1,v;const b=()=>{u.removeEventListener("pointerleave",C)},g=E=>{v&&(v(E),v=void 0),b()},x=E=>{d=!1,window.removeEventListener("pointerup",x),window.removeEventListener("pointercancel",x),m&&(m=!1,g(E))},S=()=>{d=!0,window.addEventListener("pointerup",x,l),window.addEventListener("pointercancel",x,l)},C=E=>{if(E.pointerType!=="touch"){if(d){m=!0;return}g(E)}},z=E=>{if(!hD(E))return;m=!1;const T=n(u,E);typeof T=="function"&&(v=T,u.addEventListener("pointerleave",C,l))};u.addEventListener("pointerenter",z,l),u.addEventListener("pointerdown",S,l)}),c}const nC=(t,n)=>n?t===n?!0:nC(t,n.parentElement):!1,h1=t=>t.pointerType==="mouse"?typeof t.button!="number"||t.button<=0:t.isPrimary!==!1,gD=new Set(["BUTTON","INPUT","SELECT","TEXTAREA","A"]);function vD(t){return gD.has(t.tagName)||t.isContentEditable===!0}const bD=new Set(["INPUT","SELECT","TEXTAREA"]);function xD(t){return bD.has(t.tagName)||t.isContentEditable===!0}const Uf=new WeakSet;function Hy(t){return n=>{n.key==="Enter"&&t(n)}}function Vh(t,n){t.dispatchEvent(new PointerEvent("pointer"+n,{isPrimary:!0,bubbles:!0}))}const yD=(t,n)=>{const r=t.currentTarget;if(!r)return;const o=Hy(()=>{if(Uf.has(r))return;Vh(r,"down");const l=Hy(()=>{Vh(r,"up")}),c=()=>Vh(r,"cancel");r.addEventListener("keyup",l,n),r.addEventListener("blur",c,n)});r.addEventListener("keydown",o,n),r.addEventListener("blur",()=>r.removeEventListener("keydown",o),n)};function Vy(t){return h1(t)&&!eC()}const By=new WeakSet;function wD(t,n,r={}){const[o,l,c]=tC(t,r),u=d=>{const m=d.currentTarget;if(!Vy(d)||By.has(d))return;Uf.add(m),r.stopPropagation&&By.add(d);const v=n(m,d),b={...l,capture:!0},g=(C,z)=>{window.removeEventListener("pointerup",x,b),window.removeEventListener("pointercancel",S,b),Uf.has(m)&&Uf.delete(m),Vy(C)&&typeof v=="function"&&v(C,{success:z})},x=C=>{g(C,m===window||m===document||r.useGlobalTarget||nC(m,C.target))},S=C=>{g(C,!1)};window.addEventListener("pointerup",x,b),window.addEventListener("pointercancel",S,b)};return o.forEach(d=>{(r.useGlobalTarget?window:d).addEventListener("pointerdown",u,l),Bf(d)&&(d.addEventListener("focus",v=>yD(v,l)),!vD(d)&&!d.hasAttribute("tabindex")&&(d.tabIndex=0))}),c}function m1(t){return s4(t)&&"ownerSVGElement"in t}const Yf=new WeakMap;let Or;const aC=(t,n,r)=>(o,l)=>l&&l[0]?l[0][t+"Size"]:m1(o)&&"getBBox"in o?o.getBBox()[n]:o[r],SD=aC("inline","width","offsetWidth"),CD=aC("block","height","offsetHeight");function TD({target:t,borderBoxSize:n}){var r;(r=Yf.get(t))==null||r.forEach(o=>{o(t,{get width(){return SD(t,n)},get height(){return CD(t,n)}})})}function ED(t){t.forEach(TD)}function zD(){typeof ResizeObserver>"u"||(Or=new ResizeObserver(ED))}function MD(t,n){Or||zD();const r=J4(t);return r.forEach(o=>{let l=Yf.get(o);l||(l=new Set,Yf.set(o,l)),l.add(n),Or==null||Or.observe(o)}),()=>{r.forEach(o=>{const l=Yf.get(o);l==null||l.delete(n),l!=null&&l.size||Or==null||Or.unobserve(o)})}}const Xf=new Set;let nl;function RD(){nl=()=>{const t={get width(){return window.innerWidth},get height(){return window.innerHeight}};Xf.forEach(n=>n(t))},window.addEventListener("resize",nl)}function AD(t){return Xf.add(t),nl||RD(),()=>{Xf.delete(t),!Xf.size&&typeof nl=="function"&&(window.removeEventListener("resize",nl),nl=void 0)}}function Uy(t,n){return typeof t=="function"?AD(t):MD(t,n)}function jD(t){return m1(t)&&t.tagName==="svg"}const ND=[...W4,Wt,Ka],OD=t=>ND.find(K4(t)),Yy=()=>({translate:0,scale:1,origin:0,originPoint:0}),al=()=>({x:Yy(),y:Yy()}),Xy=()=>({min:0,max:0}),nn=()=>({x:Xy(),y:Xy()}),kD=new WeakMap;function Fd(t){return t!==null&&typeof t=="object"&&typeof t.start=="function"}function _c(t){return typeof t=="string"||Array.isArray(t)}const g1=["animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","exit"],v1=["initial",...g1];function Gd(t){return Fd(t.animate)||v1.some(n=>_c(t[n]))}function iC(t){return!!(Gd(t)||t.variants)}function DD(t,n,r){for(const o in n){const l=n[o],c=r[o];if(Tn(l))t.addValue(o,l);else if(Tn(c))t.addValue(o,hl(l,{owner:t}));else if(c!==l)if(t.hasValue(o)){const u=t.getValue(o);u.liveStyle===!0?u.jump(l):u.hasAnimated||u.set(l)}else{const u=t.getStaticValue(o);t.addValue(o,hl(u!==void 0?u:l,{owner:t}))}}for(const o in r)n[o]===void 0&&t.removeValue(o);return n}const cd={current:null},b1={current:!1},_D=typeof window<"u";function rC(){if(b1.current=!0,!!_D)if(window.matchMedia){const t=window.matchMedia("(prefers-reduced-motion)"),n=()=>cd.current=t.matches;t.addEventListener("change",n),n()}else cd.current=!1}const Fy=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"];let ud={};function oC(t){ud=t}function $D(){return ud}class LD{scrapeMotionValuesFromProps(n,r,o){return{}}constructor({parent:n,props:r,presenceContext:o,reducedMotionConfig:l,skipAnimations:c,blockInitialAnimation:u,visualState:d},m={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.shouldSkipAnimations=!1,this.values=new Map,this.KeyframeResolver=o1,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.hasBeenMounted=!1,this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{const S=Ln.now();this.renderScheduledAt<S&&(this.renderScheduledAt=S,wt.render(this.render,!1,!0))};const{latestValues:v,renderState:b}=d;this.latestValues=v,this.baseTarget={...v},this.initialValues=r.initial?{...v}:{},this.renderState=b,this.parent=n,this.props=r,this.presenceContext=o,this.depth=n?n.depth+1:0,this.reducedMotionConfig=l,this.skipAnimationsConfig=c,this.options=m,this.blockInitialAnimation=!!u,this.isControllingVariants=Gd(r),this.isVariantNode=iC(r),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(n&&n.current);const{willChange:g,...x}=this.scrapeMotionValuesFromProps(r,{},this);for(const S in x){const C=x[S];v[S]!==void 0&&Tn(C)&&C.set(v[S])}}mount(n){var r,o;if(this.hasBeenMounted)for(const l in this.initialValues)(r=this.values.get(l))==null||r.jump(this.initialValues[l]),this.latestValues[l]=this.initialValues[l];this.current=n,kD.set(n,this),this.projection&&!this.projection.instance&&this.projection.mount(n),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((l,c)=>this.bindToMotionValue(c,l)),this.reducedMotionConfig==="never"?this.shouldReduceMotion=!1:this.reducedMotionConfig==="always"?this.shouldReduceMotion=!0:(b1.current||rC(),this.shouldReduceMotion=cd.current),this.shouldSkipAnimations=this.skipAnimationsConfig??!1,(o=this.parent)==null||o.addChild(this),this.update(this.props,this.presenceContext),this.hasBeenMounted=!0}unmount(){var n;this.projection&&this.projection.unmount(),Ur(this.notifyUpdate),Ur(this.render),this.valueSubscriptions.forEach(r=>r()),this.valueSubscriptions.clear(),this.removeFromVariantTree&&this.removeFromVariantTree(),(n=this.parent)==null||n.removeChild(this);for(const r in this.events)this.events[r].clear();for(const r in this.features){const o=this.features[r];o&&(o.unmount(),o.isMounted=!1)}this.current=null}addChild(n){this.children.add(n),this.enteringChildren??(this.enteringChildren=new Set),this.enteringChildren.add(n)}removeChild(n){this.children.delete(n),this.enteringChildren&&this.enteringChildren.delete(n)}bindToMotionValue(n,r){if(this.valueSubscriptions.has(n)&&this.valueSubscriptions.get(n)(),r.accelerate&&B4.has(n)&&this.current instanceof HTMLElement){const{factory:u,keyframes:d,times:m,ease:v,duration:b}=r.accelerate,g=new H4({element:this.current,name:n,keyframes:d,times:m,ease:v,duration:fa(b)}),x=u(g);this.valueSubscriptions.set(n,()=>{x(),g.cancel()});return}const o=Sl.has(n);o&&this.onBindTransform&&this.onBindTransform();const l=r.on("change",u=>{this.latestValues[n]=u,this.props.onUpdate&&wt.preRender(this.notifyUpdate),o&&this.projection&&(this.projection.isTransformDirty=!0),this.scheduleRender()});let c;typeof window<"u"&&window.MotionCheckAppearSync&&(c=window.MotionCheckAppearSync(this,n,r)),this.valueSubscriptions.set(n,()=>{l(),c&&c()})}sortNodePosition(n){return!this.current||!this.sortInstanceNodePosition||this.type!==n.type?0:this.sortInstanceNodePosition(this.current,n.current)}updateFeatures(){let n="animation";for(n in ud){const r=ud[n];if(!r)continue;const{isEnabled:o,Feature:l}=r;if(!this.features[n]&&l&&o(this.props)&&(this.features[n]=new l(this)),this.features[n]){const c=this.features[n];c.isMounted?c.update():(c.mount(),c.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):nn()}getStaticValue(n){return this.latestValues[n]}setStaticValue(n,r){this.latestValues[n]=r}update(n,r){(n.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=n,this.prevPresenceContext=this.presenceContext,this.presenceContext=r;for(let o=0;o<Fy.length;o++){const l=Fy[o];this.propEventSubscriptions[l]&&(this.propEventSubscriptions[l](),delete this.propEventSubscriptions[l]);const c="on"+l,u=n[c];u&&(this.propEventSubscriptions[l]=this.on(l,u))}this.prevMotionValues=DD(this,this.scrapeMotionValuesFromProps(n,this.prevProps||{},this),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue()}getProps(){return this.props}getVariant(n){return this.props.variants?this.props.variants[n]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}addVariantChild(n){const r=this.getClosestVariantNode();if(r)return r.variantChildren&&r.variantChildren.add(n),()=>r.variantChildren.delete(n)}addValue(n,r){const o=this.values.get(n);r!==o&&(o&&this.removeValue(n),this.bindToMotionValue(n,r),this.values.set(n,r),this.latestValues[n]=r.get())}removeValue(n){this.values.delete(n);const r=this.valueSubscriptions.get(n);r&&(r(),this.valueSubscriptions.delete(n)),delete this.latestValues[n],this.removeValueFromRenderState(n,this.renderState)}hasValue(n){return this.values.has(n)}getValue(n,r){if(this.props.values&&this.props.values[n])return this.props.values[n];let o=this.values.get(n);return o===void 0&&r!==void 0&&(o=hl(r===null?void 0:r,{owner:this}),this.addValue(n,o)),o}readValue(n,r){let o=this.latestValues[n]!==void 0||!this.current?this.latestValues[n]:this.getBaseTargetFromProps(this.props,n)??this.readValueFromInstance(this.current,n,this.options);return o!=null&&(typeof o=="string"&&(o4(o)||l4(o))?o=parseFloat(o):!OD(o)&&Ka.test(r)&&(o=Q4(n,r)),this.setBaseTarget(n,Tn(o)?o.get():o)),Tn(o)?o.get():o}setBaseTarget(n,r){this.baseTarget[n]=r}getBaseTarget(n){var c;const{initial:r}=this.props;let o;if(typeof r=="string"||typeof r=="object"){const u=u1(this.props,r,(c=this.presenceContext)==null?void 0:c.custom);u&&(o=u[n])}if(r&&o!==void 0)return o;const l=this.getBaseTargetFromProps(this.props,n);return l!==void 0&&!Tn(l)?l:this.initialValues[n]!==void 0&&o===void 0?void 0:this.baseTarget[n]}on(n,r){return this.events[n]||(this.events[n]=new Zg),this.events[n].add(r)}notify(n,...r){this.events[n]&&this.events[n].notify(...r)}scheduleRenderMicrotask(){p1.render(this.render)}}class sC extends LD{constructor(){super(...arguments),this.KeyframeResolver=dD}sortInstanceNodePosition(n,r){return n.compareDocumentPosition(r)&2?1:-1}getBaseTargetFromProps(n,r){const o=n.style;return o?o[r]:void 0}removeValueFromRenderState(n,{vars:r,style:o}){delete r[n],delete o[n]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);const{children:n}=this.props;Tn(n)&&(this.childSubscription=n.on("change",r=>{this.current&&(this.current.textContent=`${r}`)}))}}class qr{constructor(n){this.isMounted=!1,this.node=n}update(){}}function lC({top:t,left:n,right:r,bottom:o}){return{x:{min:n,max:r},y:{min:t,max:o}}}function PD({x:t,y:n}){return{top:n.min,right:t.max,bottom:n.max,left:t.min}}function ID(t,n){if(!n)return t;const r=n({x:t.left,y:t.top}),o=n({x:t.right,y:t.bottom});return{top:r.y,left:r.x,bottom:o.y,right:o.x}}function Bh(t){return t===void 0||t===1}function Zm({scale:t,scaleX:n,scaleY:r}){return!Bh(t)||!Bh(n)||!Bh(r)}function Do(t){return Zm(t)||cC(t)||t.z||t.rotate||t.rotateX||t.rotateY||t.skewX||t.skewY}function cC(t){return Gy(t.x)||Gy(t.y)}function Gy(t){return t&&t!=="0%"}function fd(t,n,r){const o=t-r,l=n*o;return r+l}function qy(t,n,r,o,l){return l!==void 0&&(t=fd(t,l,o)),fd(t,r,o)+n}function Qm(t,n=0,r=1,o,l){t.min=qy(t.min,n,r,o,l),t.max=qy(t.max,n,r,o,l)}function uC(t,{x:n,y:r}){Qm(t.x,n.translate,n.scale,n.originPoint),Qm(t.y,r.translate,r.scale,r.originPoint)}const Ky=.999999999999,Wy=1.0000000000001;function HD(t,n,r,o=!1){var d;const l=r.length;if(!l)return;n.x=n.y=1;let c,u;for(let m=0;m<l;m++){c=r[m],u=c.projectionDelta;const{visualElement:v}=c.options;v&&v.props.style&&v.props.style.display==="contents"||(o&&c.options.layoutScroll&&c.scroll&&c!==c.root&&(hi(t.x,-c.scroll.offset.x),hi(t.y,-c.scroll.offset.y)),u&&(n.x*=u.x.scale,n.y*=u.y.scale,uC(t,u)),o&&Do(c.latestValues)&&Ff(t,c.latestValues,(d=c.layout)==null?void 0:d.layoutBox))}n.x<Wy&&n.x>Ky&&(n.x=1),n.y<Wy&&n.y>Ky&&(n.y=1)}function hi(t,n){t.min+=n,t.max+=n}function Zy(t,n,r,o,l=.5){const c=yt(t.min,t.max,l);Qm(t,n,r,c,o)}function Qy(t,n){return typeof t=="string"?parseFloat(t)/100*(n.max-n.min):t}function Ff(t,n,r){const o=r??t;Zy(t.x,Qy(n.x,o.x),n.scaleX,n.scale,n.originX),Zy(t.y,Qy(n.y,o.y),n.scaleY,n.scale,n.originY)}function fC(t,n){return lC(ID(t.getBoundingClientRect(),n))}function VD(t,n,r){const o=fC(t,r),{scroll:l}=n;return l&&(hi(o.x,l.offset.x),hi(o.y,l.offset.y)),o}const BD={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},UD=wl.length;function YD(t,n,r){let o="",l=!0;for(let u=0;u<UD;u++){const d=wl[u],m=t[d];if(m===void 0)continue;let v=!0;if(typeof m=="number")v=m===(d.startsWith("scale")?1:0);else{const b=parseFloat(m);v=d.startsWith("scale")?b===1:b===0}if(!v||r){const b=Wm(m,ld[d]);if(!v){l=!1;const g=BD[d]||d;o+=`${g}(${b}) `}r&&(n[d]=b)}}const c=t.pathRotation;return c&&(l=!1,o+=`rotate(${Wm(c,ld.pathRotation)}) `),o=o.trim(),r?o=r(n,l?"":o):l&&(o="none"),o}function x1(t,n,r){const{style:o,vars:l,transformOrigin:c}=t;let u=!1,d=!1;for(const m in n){const v=n[m];if(Sl.has(m)){u=!0;continue}else if(C4(m)){l[m]=v;continue}else{const b=Wm(v,ld[m]);m.startsWith("origin")?(d=!0,c[m]=b):o[m]=b}}if(n.transform||(u||r?o.transform=YD(n,t.transform,r):o.transform&&(o.transform="none")),d){const{originX:m="50%",originY:v="50%",originZ:b=0}=c;o.transformOrigin=`${m} ${v} ${b}`}}function dC(t,{style:n,vars:r},o,l){const c=t.style;let u;for(u in n)c[u]=n[u];l==null||l.applyProjectionStyles(c,o);for(u in r)c.setProperty(u,r[u])}function Jy(t,n){return n.max===n.min?0:t/(n.max-n.min)*100}const xc={correct:(t,n)=>{if(!n.target)return t;if(typeof t=="string")if(Ae.test(t))t=parseFloat(t);else return t;const r=Jy(t,n.target.x),o=Jy(t,n.target.y);return`${r}% ${o}%`}},XD={correct:(t,{treeScale:n,projectionDelta:r})=>{const o=t,l=Ka.parse(t);if(l.length>5)return o;const c=Ka.createTransformer(t),u=typeof l[0]!="number"?1:0,d=r.x.scale*n.x,m=r.y.scale*n.y;l[0+u]/=d,l[1+u]/=m;const v=yt(d,m,.5);return typeof l[2+u]=="number"&&(l[2+u]/=v),typeof l[3+u]=="number"&&(l[3+u]/=v),c(l)}},Jm={borderRadius:{...xc,applyTo:[...d1]},borderTopLeftRadius:xc,borderTopRightRadius:xc,borderBottomLeftRadius:xc,borderBottomRightRadius:xc,boxShadow:XD};function pC(t,{layout:n,layoutId:r}){return Sl.has(t)||t.startsWith("origin")||(n||r!==void 0)&&(!!Jm[t]||t==="opacity")}function y1(t,n,r){var u;const o=t.style,l=n==null?void 0:n.style,c={};if(!o)return c;for(const d in o)(Tn(o[d])||l&&Tn(l[d])||pC(d,t)||((u=r==null?void 0:r.getValue(d))==null?void 0:u.liveStyle)!==void 0)&&(c[d]=o[d]);return c}function FD(t){return window.getComputedStyle(t)}class GD extends sC{constructor(){super(...arguments),this.type="html",this.renderInstance=dC}mount(n){Yd(!!n.style),super.mount(n)}readValueFromInstance(n,r){var o;if(Sl.has(r))return(o=this.projection)!=null&&o.isProjecting?Im(r):hk(n,r);{const l=FD(n),c=(C4(r)?l.getPropertyValue(r):l[r])||0;return typeof c=="string"?c.trim():c}}measureInstanceViewportBox(n,{transformPagePoint:r}){return fC(n,r)}build(n,r,o){x1(n,r,o.transformTemplate)}scrapeMotionValuesFromProps(n,r,o){return y1(n,r,o)}}const qD={offset:"stroke-dashoffset",array:"stroke-dasharray"},KD={offset:"strokeDashoffset",array:"strokeDasharray"};function WD(t,n,r=1,o=0,l=!0){t.pathLength=1;const c=l?qD:KD;t[c.offset]=`${-o}`,t[c.array]=`${n} ${r}`}const ZD=["offsetDistance","offsetPath","offsetRotate","offsetAnchor"];function hC(t,{attrX:n,attrY:r,attrScale:o,pathLength:l,pathSpacing:c=1,pathOffset:u=0,...d},m,v,b){if(x1(t,d,v),m){t.style.viewBox&&(t.attrs.viewBox=t.style.viewBox);return}t.attrs=t.style,t.style={};const{attrs:g,style:x}=t;g.transform&&(x.transform=g.transform,delete g.transform),(x.transform||g.transformOrigin)&&(x.transformOrigin=g.transformOrigin??"50% 50%",delete g.transformOrigin),x.transform&&(x.transformBox=(b==null?void 0:b.transformBox)??"fill-box",delete g.transformBox);for(const S of ZD)g[S]!==void 0&&(x[S]=g[S],delete g[S]);n!==void 0&&(g.x=n),r!==void 0&&(g.y=r),o!==void 0&&(g.scale=o),l!==void 0&&WD(g,l,c,u,!1)}const mC=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]),gC=t=>typeof t=="string"&&t.toLowerCase()==="svg";function QD(t,n,r,o){dC(t,n,void 0,o);for(const l in n.attrs)t.setAttribute(mC.has(l)?l:f1(l),n.attrs[l])}function vC(t,n,r){const o=y1(t,n,r);for(const l in t)if(Tn(t[l])||Tn(n[l])){const c=wl.indexOf(l)!==-1?"attr"+l.charAt(0).toUpperCase()+l.substring(1):l;o[c]=t[l]}return o}class JD extends sC{constructor(){super(...arguments),this.type="svg",this.isSVGTag=!1,this.measureInstanceViewportBox=nn}getBaseTargetFromProps(n,r){return n[r]}readValueFromInstance(n,r){if(Sl.has(r)){const o=Z4(r);return o&&o.default||0}return r=mC.has(r)?r:f1(r),n.getAttribute(r)}scrapeMotionValuesFromProps(n,r,o){return vC(n,r,o)}build(n,r,o){hC(n,r,this.isSVGTag,o.transformTemplate,o.style)}renderInstance(n,r,o,l){QD(n,r,o,l)}mount(n){this.isSVGTag=gC(n.tagName),super.mount(n)}}const e_=v1.length;function bC(t){if(!t)return;if(!t.isControllingVariants){const r=t.parent?bC(t.parent)||{}:{};return t.props.initial!==void 0&&(r.initial=t.props.initial),r}const n={};for(let r=0;r<e_;r++){const o=v1[r],l=t.props[o];(_c(l)||l===!1)&&(n[o]=l)}return n}function xC(t,n){if(!Array.isArray(n))return!1;const r=n.length;if(r!==t.length)return!1;for(let o=0;o<r;o++)if(n[o]!==t[o])return!1;return!0}const t_=[...g1].reverse(),n_=g1.length;function a_(t){return n=>Promise.all(n.map(({animation:r,options:o})=>tD(t,r,o)))}function i_(t){let n=a_(t),r=e5(),o=!0,l=!1;const c=v=>(b,g)=>{var S;const x=Bo(t,g,v==="exit"?(S=t.presenceContext)==null?void 0:S.custom:void 0);if(x){const{transition:C,transitionEnd:z,...E}=x;b={...b,...E,...z}}return b};function u(v){n=v(t)}function d(v){const{props:b}=t,g=bC(t.parent)||{},x=[],S=new Set;let C={},z=1/0;for(let T=0;T<n_;T++){const A=t_[T],R=r[A],M=b[A]!==void 0?b[A]:g[A],N=_c(M),D=A===v?R.isActive:null;D===!1&&(z=T);let k=M===g[A]&&M!==b[A]&&N;if(k&&(o||l)&&t.manuallyAnimateOnMount&&(k=!1),R.protectedKeys={...C},!R.isActive&&D===null||!M&&!R.prevProp||Fd(M)||typeof M=="boolean")continue;if(A==="exit"&&R.isActive&&D!==!0){R.prevResolvedValues&&(C={...C,...R.prevResolvedValues});continue}const _=r_(R.prevProp,M);let L=_||A===v&&R.isActive&&!k&&N||T>z&&N,I=!1;const Y=Array.isArray(M)?M:[M];let U=Y.reduce(c(A),{});D===!1&&(U={});const{prevResolvedValues:de={}}=R,me={...de,...U},ue=Q=>{L=!0,S.has(Q)&&(I=!0,S.delete(Q)),R.needsAnimating[Q]=!0;const ce=t.getValue(Q);ce&&(ce.liveStyle=!1)};for(const Q in me){const ce=U[Q],ee=de[Q];if(C.hasOwnProperty(Q))continue;let xe=!1;Xm(ce)&&Xm(ee)?xe=!xC(ce,ee)||_:xe=ce!==ee,xe?ce!=null?ue(Q):S.add(Q):ce!==void 0&&S.has(Q)?ue(Q):R.protectedKeys[Q]=!0}R.prevProp=M,R.prevResolvedValues=U,R.isActive&&(C={...C,...U}),(o||l)&&t.blockInitialAnimation&&(L=!1);const X=k&&_;L&&(!X||I)&&x.push(...Y.map(Q=>{const ce={type:A};if(typeof Q=="string"&&(o||l)&&!X&&t.manuallyAnimateOnMount&&t.parent){const{parent:ee}=t,xe=Bo(ee,Q);if(ee.enteringChildren&&xe){const{delayChildren:oe}=xe.transition||{};ce.delay=U4(ee.enteringChildren,t,oe)}}return{animation:Q,options:ce}}))}if(S.size){const T={};if(typeof b.initial!="boolean"){const A=Bo(t,Array.isArray(b.initial)?b.initial[0]:b.initial);A&&A.transition&&(T.transition=A.transition)}S.forEach(A=>{const R=t.getBaseTarget(A),M=t.getValue(A);M&&(M.liveStyle=!0),T[A]=R??null}),x.push({animation:T})}let E=!!x.length;return o&&(b.initial===!1||b.initial===b.animate)&&!t.manuallyAnimateOnMount&&(E=!1),o=!1,l=!1,E?n(x):Promise.resolve()}function m(v,b){var x;if(r[v].isActive===b)return Promise.resolve();(x=t.variantChildren)==null||x.forEach(S=>{var C;return(C=S.animationState)==null?void 0:C.setActive(v,b)}),r[v].isActive=b;const g=d(v);for(const S in r)r[S].protectedKeys={};return g}return{animateChanges:d,setActive:m,setAnimateFunction:u,getState:()=>r,reset:()=>{r=e5(),l=!0}}}function r_(t,n){return typeof n=="string"?n!==t:Array.isArray(n)?!xC(n,t):!1}function No(t=!1){return{isActive:t,protectedKeys:{},needsAnimating:{},prevResolvedValues:{}}}function e5(){return{animate:No(!0),whileInView:No(),whileHover:No(),whileTap:No(),whileDrag:No(),whileFocus:No(),exit:No()}}function eg(t,n){t.min=n.min,t.max=n.max}function Xa(t,n){eg(t.x,n.x),eg(t.y,n.y)}function t5(t,n){t.translate=n.translate,t.scale=n.scale,t.originPoint=n.originPoint,t.origin=n.origin}const yC=1e-4,o_=1-yC,s_=1+yC,wC=.01,l_=0-wC,c_=0+wC;function Pn(t){return t.max-t.min}function u_(t,n,r){return Math.abs(t-n)<=r}function n5(t,n,r,o=.5){t.origin=o,t.originPoint=yt(n.min,n.max,t.origin),t.scale=Pn(r)/Pn(n),t.translate=yt(r.min,r.max,t.origin)-t.originPoint,(t.scale>=o_&&t.scale<=s_||isNaN(t.scale))&&(t.scale=1),(t.translate>=l_&&t.translate<=c_||isNaN(t.translate))&&(t.translate=0)}function Tc(t,n,r,o){n5(t.x,n.x,r.x,o?o.originX:void 0),n5(t.y,n.y,r.y,o?o.originY:void 0)}function a5(t,n,r,o=0){const l=o?yt(r.min,r.max,o):r.min;t.min=l+n.min,t.max=t.min+Pn(n)}function f_(t,n,r,o){a5(t.x,n.x,r.x,o==null?void 0:o.x),a5(t.y,n.y,r.y,o==null?void 0:o.y)}function i5(t,n,r,o=0){const l=o?yt(r.min,r.max,o):r.min;t.min=n.min-l,t.max=t.min+Pn(n)}function dd(t,n,r,o){i5(t.x,n.x,r.x,o==null?void 0:o.x),i5(t.y,n.y,r.y,o==null?void 0:o.y)}function r5(t,n,r,o,l){return t-=n,t=fd(t,1/r,o),l!==void 0&&(t=fd(t,1/l,o)),t}function d_(t,n=0,r=1,o=.5,l,c=t,u=t){if(vi.test(n)&&(n=parseFloat(n),n=yt(u.min,u.max,n/100)-u.min),typeof n!="number")return;let d=yt(c.min,c.max,o);t===c&&(d-=n),t.min=r5(t.min,n,r,d,l),t.max=r5(t.max,n,r,d,l)}function o5(t,n,[r,o,l],c,u){d_(t,n[r],n[o],n[l],n.scale,c,u)}const p_=["x","scaleX","originX"],h_=["y","scaleY","originY"];function s5(t,n,r,o){o5(t.x,n,p_,r?r.x:void 0,o?o.x:void 0),o5(t.y,n,h_,r?r.y:void 0,o?o.y:void 0)}function l5(t){return t.translate===0&&t.scale===1}function SC(t){return l5(t.x)&&l5(t.y)}function c5(t,n){return t.min===n.min&&t.max===n.max}function m_(t,n){return c5(t.x,n.x)&&c5(t.y,n.y)}function u5(t,n){return Math.round(t.min)===Math.round(n.min)&&Math.round(t.max)===Math.round(n.max)}function CC(t,n){return u5(t.x,n.x)&&u5(t.y,n.y)}function f5(t){return Pn(t.x)/Pn(t.y)}function d5(t,n){return t.translate===n.translate&&t.scale===n.scale&&t.originPoint===n.originPoint}function pi(t){return[t("x"),t("y")]}function g_(t,n,r){let o="";const l=t.x.translate/n.x,c=t.y.translate/n.y,u=(r==null?void 0:r.z)||0;if((l||c||u)&&(o=`translate3d(${l}px, ${c}px, ${u}px) `),(n.x!==1||n.y!==1)&&(o+=`scale(${1/n.x}, ${1/n.y}) `),r){const{transformPerspective:v,rotate:b,pathRotation:g,rotateX:x,rotateY:S,skewX:C,skewY:z}=r;v&&(o=`perspective(${v}px) ${o}`),b&&(o+=`rotate(${b}deg) `),g&&(o+=`rotate(${g}deg) `),x&&(o+=`rotateX(${x}deg) `),S&&(o+=`rotateY(${S}deg) `),C&&(o+=`skewX(${C}deg) `),z&&(o+=`skewY(${z}deg) `)}const d=t.x.scale*n.x,m=t.y.scale*n.y;return(d!==1||m!==1)&&(o+=`scale(${d}, ${m})`),o||"none"}const v_=d1.length,p5=t=>typeof t=="string"?parseFloat(t):t,h5=t=>typeof t=="number"||Ae.test(t);function b_(t,n,r,o,l,c){l?(t.opacity=yt(0,r.opacity??1,x_(o)),t.opacityExit=yt(n.opacity??1,0,y_(o))):c&&(t.opacity=yt(n.opacity??1,r.opacity??1,o));for(let u=0;u<v_;u++){const d=d1[u];let m=m5(n,d),v=m5(r,d);if(m===void 0&&v===void 0)continue;m||(m=0),v||(v=0),m===0||v===0||h5(m)===h5(v)?(t[d]=Math.max(yt(p5(m),p5(v),o),0),(vi.test(v)||vi.test(m))&&(t[d]+="%")):t[d]=v}(n.rotate||r.rotate)&&(t.rotate=yt(n.rotate||0,r.rotate||0,o))}function m5(t,n){return t[n]!==void 0?t[n]:t.borderRadius}const x_=TC(0,.5,v4),y_=TC(.5,.95,Na);function TC(t,n,r){return o=>o<t?0:o>n?1:r(kc(t,n,o))}function w_(t,n,r){const o=Tn(t)?t:hl(t);return o.start(c1("",o,n,r)),o.animation}function $c(t,n,r,o={passive:!0}){return t.addEventListener(n,r,o),()=>t.removeEventListener(n,r,o)}const S_=(t,n)=>t.depth-n.depth;class C_{constructor(){this.children=[],this.isDirty=!1}add(n){Wg(this.children,n),this.isDirty=!0}remove(n){ad(this.children,n),this.isDirty=!0}forEach(n){this.isDirty&&this.children.sort(S_),this.isDirty=!1,this.children.forEach(n)}}function T_(t,n){const r=Ln.now(),o=({timestamp:l})=>{const c=l-r;c>=n&&(Ur(o),t(c-n))};return wt.setup(o,!0),()=>Ur(o)}function Gf(t){return Tn(t)?t.get():t}class E_{constructor(){this.members=[]}add(n){Wg(this.members,n);for(let r=this.members.length-1;r>=0;r--){const o=this.members[r];if(o===n||o===this.lead||o===this.prevLead)continue;const l=o.instance;(!l||l.isConnected===!1)&&!o.snapshot&&(ad(this.members,o),o.unmount())}n.scheduleRender()}remove(n){if(ad(this.members,n),n===this.prevLead&&(this.prevLead=void 0),n===this.lead){const r=this.members[this.members.length-1];r&&this.promote(r)}}relegate(n){var r;for(let o=this.members.indexOf(n)-1;o>=0;o--){const l=this.members[o];if(l.isPresent!==!1&&((r=l.instance)==null?void 0:r.isConnected)!==!1)return this.promote(l),!0}return!1}promote(n,r){var l;const o=this.lead;if(n!==o&&(this.prevLead=o,this.lead=n,n.show(),o)){o.updateSnapshot(),n.scheduleRender();const{layoutDependency:c}=o.options,{layoutDependency:u}=n.options;(c===void 0||c!==u)&&(n.resumeFrom=o,r&&(o.preserveOpacity=!0),o.snapshot&&(n.snapshot=o.snapshot,n.snapshot.latestValues=o.animationValues||o.latestValues),(l=n.root)!=null&&l.isUpdating&&(n.isLayoutDirty=!0)),n.options.crossfade===!1&&o.hide()}}exitAnimationComplete(){this.members.forEach(n=>{var r,o,l,c,u;(o=(r=n.options).onExitComplete)==null||o.call(r),(u=(l=n.resumingFrom)==null?void 0:(c=l.options).onExitComplete)==null||u.call(c)})}scheduleRender(){this.members.forEach(n=>n.instance&&n.scheduleRender(!1))}removeLeadSnapshot(){var n;(n=this.lead)!=null&&n.snapshot&&(this.lead.snapshot=void 0)}}const qf={hasAnimatedSinceResize:!0,hasEverUpdated:!1},Uh=["","X","Y","Z"],z_=1e3;let M_=0;function Yh(t,n,r,o){const{latestValues:l}=n;l[t]&&(r[t]=l[t],n.setStaticValue(t,0),o&&(o[t]=0))}function EC(t){if(t.hasCheckedOptimisedAppear=!0,t.root===t)return;const{visualElement:n}=t.options;if(!n)return;const r=G4(n);if(window.MotionHasOptimisedAnimation(r,"transform")){const{layout:l,layoutId:c}=t.options;window.MotionCancelOptimisedAnimation(r,"transform",wt,!(l||c))}const{parent:o}=t;o&&!o.hasCheckedOptimisedAppear&&EC(o)}function zC({attachResizeListener:t,defaultParent:n,measureScroll:r,checkIsScrollRoot:o,resetTransform:l}){return class{constructor(u={},d=n==null?void 0:n()){this.id=M_++,this.animationId=0,this.animationCommitId=0,this.children=new Set,this.options={},this.isTreeAnimating=!1,this.isAnimationBlocked=!1,this.isLayoutDirty=!1,this.isProjectionDirty=!1,this.isSharedProjectionDirty=!1,this.isTransformDirty=!1,this.updateManuallyBlocked=!1,this.updateBlockedByResize=!1,this.isUpdating=!1,this.isSVG=!1,this.needsReset=!1,this.shouldResetTransform=!1,this.hasCheckedOptimisedAppear=!1,this.treeScale={x:1,y:1},this.eventHandlers=new Map,this.hasTreeAnimated=!1,this.layoutVersion=0,this.updateScheduled=!1,this.scheduleUpdate=()=>this.update(),this.projectionUpdateScheduled=!1,this.checkUpdateFailed=()=>{this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())},this.updateProjection=()=>{this.projectionUpdateScheduled=!1,this.nodes.forEach(j_),this.nodes.forEach($_),this.nodes.forEach(L_),this.nodes.forEach(N_)},this.resolvedRelativeTargetAt=0,this.linkedParentVersion=0,this.hasProjected=!1,this.isVisible=!0,this.animationProgress=0,this.sharedNodes=new Map,this.latestValues=u,this.root=d?d.root||d:this,this.path=d?[...d.path,d]:[],this.parent=d,this.depth=d?d.depth+1:0;for(let m=0;m<this.path.length;m++)this.path[m].shouldResetTransform=!0;this.root===this&&(this.nodes=new C_)}addEventListener(u,d){return this.eventHandlers.has(u)||this.eventHandlers.set(u,new Zg),this.eventHandlers.get(u).add(d)}notifyListeners(u,...d){const m=this.eventHandlers.get(u);m&&m.notify(...d)}hasListeners(u){return this.eventHandlers.has(u)}mount(u){if(this.instance)return;this.isSVG=m1(u)&&!jD(u),this.instance=u;const{layoutId:d,layout:m,visualElement:v}=this.options;if(v&&!v.current&&v.mount(u),this.root.nodes.add(this),this.parent&&this.parent.children.add(this),this.root.hasTreeAnimated&&(m||d)&&(this.isLayoutDirty=!0),t){let b,g=0;const x=()=>this.root.updateBlockedByResize=!1;wt.read(()=>{g=window.innerWidth}),t(u,()=>{const S=window.innerWidth;S!==g&&(g=S,this.root.updateBlockedByResize=!0,b&&b(),b=T_(x,250),qf.hasAnimatedSinceResize&&(qf.hasAnimatedSinceResize=!1,this.nodes.forEach(b5)))})}d&&this.root.registerSharedNode(d,this),this.options.animate!==!1&&v&&(d||m)&&this.addEventListener("didUpdate",({delta:b,hasLayoutChanged:g,hasRelativeLayoutChanged:x,layout:S})=>{if(this.isTreeAnimationBlocked()){this.target=void 0,this.relativeTarget=void 0;return}const C=this.options.transition||v.getDefaultTransition()||B_,{onLayoutAnimationStart:z,onLayoutAnimationComplete:E}=v.getProps(),T=!this.targetLayout||!CC(this.targetLayout,S),A=!g&&x;if(this.options.layoutRoot||this.resumeFrom||A||g&&(T||!this.currentAnimation)){this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0);const R={...l1(C,"layout"),onPlay:z,onComplete:E};(v.shouldReduceMotion||this.options.layoutRoot)&&(R.delay=0,R.type=!1),this.startAnimation(R),this.setAnimationOrigin(b,A,R.path)}else g||b5(this),this.isLead()&&this.options.onExitComplete&&this.options.onExitComplete();this.targetLayout=S})}unmount(){this.options.layoutId&&this.willUpdate(),this.root.nodes.remove(this);const u=this.getStack();u&&u.remove(this),this.parent&&this.parent.children.delete(this),this.instance=void 0,this.eventHandlers.clear(),Ur(this.updateProjection)}blockUpdate(){this.updateManuallyBlocked=!0}unblockUpdate(){this.updateManuallyBlocked=!1}isUpdateBlocked(){return this.updateManuallyBlocked||this.updateBlockedByResize}isTreeAnimationBlocked(){return this.isAnimationBlocked||this.parent&&this.parent.isTreeAnimationBlocked()||!1}startUpdate(){this.isUpdateBlocked()||(this.isUpdating=!0,this.nodes&&this.nodes.forEach(P_),this.animationId++)}getTransformTemplate(){const{visualElement:u}=this.options;return u&&u.getProps().transformTemplate}willUpdate(u=!0){if(this.root.hasTreeAnimated=!0,this.root.isUpdateBlocked()){this.options.onExitComplete&&this.options.onExitComplete();return}if(window.MotionCancelOptimisedAnimation&&!this.hasCheckedOptimisedAppear&&EC(this),!this.root.isUpdating&&this.root.startUpdate(),this.isLayoutDirty)return;this.isLayoutDirty=!0;for(let b=0;b<this.path.length;b++){const g=this.path[b];g.shouldResetTransform=!0,(typeof g.latestValues.x=="string"||typeof g.latestValues.y=="string")&&(g.isLayoutDirty=!0),g.updateScroll("snapshot"),g.options.layoutRoot&&g.willUpdate(!1)}const{layoutId:d,layout:m}=this.options;if(d===void 0&&!m)return;const v=this.getTransformTemplate();this.prevTransformTemplateValue=v?v(this.latestValues,""):void 0,this.updateSnapshot(),u&&this.notifyListeners("willUpdate")}update(){if(this.updateScheduled=!1,this.isUpdateBlocked()){const m=this.updateBlockedByResize;this.unblockUpdate(),this.updateBlockedByResize=!1,this.clearAllSnapshots(),m&&this.nodes.forEach(k_),this.nodes.forEach(g5);return}if(this.animationId<=this.animationCommitId){this.nodes.forEach(v5);return}this.animationCommitId=this.animationId,this.isUpdating?(this.isUpdating=!1,this.nodes.forEach(D_),this.nodes.forEach(__),this.nodes.forEach(R_),this.nodes.forEach(A_)):this.nodes.forEach(v5),this.clearAllSnapshots();const d=Ln.now();Cn.delta=wi(0,1e3/60,d-Cn.timestamp),Cn.timestamp=d,Cn.isProcessing=!0,_h.update.process(Cn),_h.preRender.process(Cn),_h.render.process(Cn),Cn.isProcessing=!1}didUpdate(){this.updateScheduled||(this.updateScheduled=!0,p1.read(this.scheduleUpdate))}clearAllSnapshots(){this.nodes.forEach(O_),this.sharedNodes.forEach(I_)}scheduleUpdateProjection(){this.projectionUpdateScheduled||(this.projectionUpdateScheduled=!0,wt.preRender(this.updateProjection,!1,!0))}scheduleCheckAfterUnmount(){wt.postRender(()=>{this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()})}updateSnapshot(){this.snapshot||!this.instance||(this.snapshot=this.measure(),this.snapshot&&!Pn(this.snapshot.measuredBox.x)&&!Pn(this.snapshot.measuredBox.y)&&(this.snapshot=void 0))}updateLayout(){if(!this.instance||(this.updateScroll(),!(this.options.alwaysMeasureLayout&&this.isLead())&&!this.isLayoutDirty))return;if(this.resumeFrom&&!this.resumeFrom.instance)for(let m=0;m<this.path.length;m++)this.path[m].updateScroll();const u=this.layout;this.layout=this.measure(!1),this.layoutVersion++,this.layoutCorrected||(this.layoutCorrected=nn()),this.isLayoutDirty=!1,this.projectionDelta=void 0,this.notifyListeners("measure",this.layout.layoutBox);const{visualElement:d}=this.options;d&&d.notify("LayoutMeasure",this.layout.layoutBox,u?u.layoutBox:void 0)}updateScroll(u="measure"){let d=!!(this.options.layoutScroll&&this.instance);if(this.scroll&&this.scroll.animationId===this.root.animationId&&this.scroll.phase===u&&(d=!1),d&&this.instance){const m=o(this.instance);this.scroll={animationId:this.root.animationId,phase:u,isRoot:m,offset:r(this.instance),wasRoot:this.scroll?this.scroll.isRoot:m}}}resetTransform(){if(!l)return;const u=this.isLayoutDirty||this.shouldResetTransform||this.options.alwaysMeasureLayout,d=this.projectionDelta&&!SC(this.projectionDelta),m=this.getTransformTemplate(),v=m?m(this.latestValues,""):void 0,b=v!==this.prevTransformTemplateValue;u&&this.instance&&(d||Do(this.latestValues)||b)&&(l(this.instance,v),this.shouldResetTransform=!1,this.scheduleRender())}measure(u=!0){const d=this.measurePageBox();let m=this.removeElementScroll(d);return u&&(m=this.removeTransform(m)),U_(m),{animationId:this.root.animationId,measuredBox:d,layoutBox:m,latestValues:{},source:this.id}}measurePageBox(){var v;const{visualElement:u}=this.options;if(!u)return nn();const d=u.measureViewportBox();if(!(((v=this.scroll)==null?void 0:v.wasRoot)||this.path.some(Y_))){const{scroll:b}=this.root;b&&(hi(d.x,b.offset.x),hi(d.y,b.offset.y))}return d}removeElementScroll(u){var m;const d=nn();if(Xa(d,u),(m=this.scroll)!=null&&m.wasRoot)return d;for(let v=0;v<this.path.length;v++){const b=this.path[v],{scroll:g,options:x}=b;b!==this.root&&g&&x.layoutScroll&&(g.wasRoot&&Xa(d,u),hi(d.x,g.offset.x),hi(d.y,g.offset.y))}return d}applyTransform(u,d=!1,m){var b,g;const v=m||nn();Xa(v,u);for(let x=0;x<this.path.length;x++){const S=this.path[x];!d&&S.options.layoutScroll&&S.scroll&&S!==S.root&&(hi(v.x,-S.scroll.offset.x),hi(v.y,-S.scroll.offset.y)),Do(S.latestValues)&&Ff(v,S.latestValues,(b=S.layout)==null?void 0:b.layoutBox)}return Do(this.latestValues)&&Ff(v,this.latestValues,(g=this.layout)==null?void 0:g.layoutBox),v}removeTransform(u){var m;const d=nn();Xa(d,u);for(let v=0;v<this.path.length;v++){const b=this.path[v];if(!Do(b.latestValues))continue;let g;b.instance&&(Zm(b.latestValues)&&b.updateSnapshot(),g=nn(),Xa(g,b.measurePageBox())),s5(d,b.latestValues,(m=b.snapshot)==null?void 0:m.layoutBox,g)}return Do(this.latestValues)&&s5(d,this.latestValues),d}setTargetDelta(u){this.targetDelta=u,this.root.scheduleUpdateProjection(),this.isProjectionDirty=!0}setOptions(u){this.options={...this.options,...u,crossfade:u.crossfade!==void 0?u.crossfade:!0}}clearMeasurements(){this.scroll=void 0,this.layout=void 0,this.snapshot=void 0,this.prevTransformTemplateValue=void 0,this.targetDelta=void 0,this.target=void 0,this.isLayoutDirty=!1}forceRelativeParentToResolveTarget(){this.relativeParent&&this.relativeParent.resolvedRelativeTargetAt!==Cn.timestamp&&this.relativeParent.resolveTargetDelta(!0)}resolveTargetDelta(u=!1){var S;const d=this.getLead();this.isProjectionDirty||(this.isProjectionDirty=d.isProjectionDirty),this.isTransformDirty||(this.isTransformDirty=d.isTransformDirty),this.isSharedProjectionDirty||(this.isSharedProjectionDirty=d.isSharedProjectionDirty);const m=!!this.resumingFrom||this!==d;if(!(u||m&&this.isSharedProjectionDirty||this.isProjectionDirty||(S=this.parent)!=null&&S.isProjectionDirty||this.attemptToResolveRelativeTarget||this.root.updateBlockedByResize))return;const{layout:b,layoutId:g}=this.options;if(!this.layout||!(b||g))return;this.resolvedRelativeTargetAt=Cn.timestamp;const x=this.getClosestProjectingParent();x&&this.linkedParentVersion!==x.layoutVersion&&!x.options.layoutRoot&&this.removeRelativeTarget(),!this.targetDelta&&!this.relativeTarget&&(this.options.layoutAnchor!==!1&&x&&x.layout?this.createRelativeTarget(x,this.layout.layoutBox,x.layout.layoutBox):this.removeRelativeTarget()),!(!this.relativeTarget&&!this.targetDelta)&&(this.target||(this.target=nn(),this.targetWithTransforms=nn()),this.relativeTarget&&this.relativeTargetOrigin&&this.relativeParent&&this.relativeParent.target?(this.forceRelativeParentToResolveTarget(),f_(this.target,this.relativeTarget,this.relativeParent.target,this.options.layoutAnchor||void 0)):this.targetDelta?(this.resumingFrom?this.applyTransform(this.layout.layoutBox,!1,this.target):Xa(this.target,this.layout.layoutBox),uC(this.target,this.targetDelta)):Xa(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget&&(this.attemptToResolveRelativeTarget=!1,this.options.layoutAnchor!==!1&&x&&!!x.resumingFrom==!!this.resumingFrom&&!x.options.layoutScroll&&x.target&&this.animationProgress!==1?this.createRelativeTarget(x,this.target,x.target):this.relativeParent=this.relativeTarget=void 0))}getClosestProjectingParent(){if(!(!this.parent||Zm(this.parent.latestValues)||cC(this.parent.latestValues)))return this.parent.isProjecting()?this.parent:this.parent.getClosestProjectingParent()}isProjecting(){return!!((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)}createRelativeTarget(u,d,m){this.relativeParent=u,this.linkedParentVersion=u.layoutVersion,this.forceRelativeParentToResolveTarget(),this.relativeTarget=nn(),this.relativeTargetOrigin=nn(),dd(this.relativeTargetOrigin,d,m,this.options.layoutAnchor||void 0),Xa(this.relativeTarget,this.relativeTargetOrigin)}removeRelativeTarget(){this.relativeParent=this.relativeTarget=void 0}calcProjection(){var C;const u=this.getLead(),d=!!this.resumingFrom||this!==u;let m=!0;if((this.isProjectionDirty||(C=this.parent)!=null&&C.isProjectionDirty)&&(m=!1),d&&(this.isSharedProjectionDirty||this.isTransformDirty)&&(m=!1),this.resolvedRelativeTargetAt===Cn.timestamp&&(m=!1),m)return;const{layout:v,layoutId:b}=this.options;if(this.isTreeAnimating=!!(this.parent&&this.parent.isTreeAnimating||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!(v||b))return;Xa(this.layoutCorrected,this.layout.layoutBox);const g=this.treeScale.x,x=this.treeScale.y;HD(this.layoutCorrected,this.treeScale,this.path,d),u.layout&&!u.target&&(this.treeScale.x!==1||this.treeScale.y!==1)&&(u.target=u.layout.layoutBox,u.targetWithTransforms=nn());const{target:S}=u;if(!S){this.prevProjectionDelta&&(this.createProjectionDeltas(),this.scheduleRender());return}!this.projectionDelta||!this.prevProjectionDelta?this.createProjectionDeltas():(t5(this.prevProjectionDelta.x,this.projectionDelta.x),t5(this.prevProjectionDelta.y,this.projectionDelta.y)),Tc(this.projectionDelta,this.layoutCorrected,S,this.latestValues),(this.treeScale.x!==g||this.treeScale.y!==x||!d5(this.projectionDelta.x,this.prevProjectionDelta.x)||!d5(this.projectionDelta.y,this.prevProjectionDelta.y))&&(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners("projectionUpdate",S))}hide(){this.isVisible=!1}show(){this.isVisible=!0}scheduleRender(u=!0){var d;if((d=this.options.visualElement)==null||d.scheduleRender(),u){const m=this.getStack();m&&m.scheduleRender()}this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)}createProjectionDeltas(){this.prevProjectionDelta=al(),this.projectionDelta=al(),this.projectionDeltaWithTransform=al()}setAnimationOrigin(u,d=!1,m){const v=this.snapshot,b=v?v.latestValues:{},g={...this.latestValues},x=al();(!this.relativeParent||!this.relativeParent.options.layoutRoot)&&(this.relativeTarget=this.relativeTargetOrigin=void 0),this.attemptToResolveRelativeTarget=!d;const S=nn(),C=v?v.source:void 0,z=this.layout?this.layout.source:void 0,E=C!==z,T=this.getStack(),A=!T||T.members.length<=1,R=!!(E&&!A&&this.options.crossfade===!0&&!this.path.some(V_));this.animationProgress=0;let M;const N=m==null?void 0:m.interpolateProjection(u);this.mixTargetDelta=D=>{const k=D/1e3,_=N==null?void 0:N(k);_?(x.x.translate=_.x,x.x.scale=yt(u.x.scale,1,k),x.x.origin=u.x.origin,x.x.originPoint=u.x.originPoint,x.y.translate=_.y,x.y.scale=yt(u.y.scale,1,k),x.y.origin=u.y.origin,x.y.originPoint=u.y.originPoint):(x5(x.x,u.x,k),x5(x.y,u.y,k)),this.setTargetDelta(x),this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&this.relativeParent&&this.relativeParent.layout&&(dd(S,this.layout.layoutBox,this.relativeParent.layout.layoutBox,this.options.layoutAnchor||void 0),H_(this.relativeTarget,this.relativeTargetOrigin,S,k),M&&m_(this.relativeTarget,M)&&(this.isProjectionDirty=!1),M||(M=nn()),Xa(M,this.relativeTarget)),E&&(this.animationValues=g,b_(g,b,this.latestValues,k,R,A)),_&&_.rotate!==void 0&&(this.animationValues||(this.animationValues=g),this.animationValues.pathRotation=_.rotate),this.root.scheduleUpdateProjection(),this.scheduleRender(),this.animationProgress=k},this.mixTargetDelta(this.options.layoutRoot?1e3:0)}startAnimation(u){var d,m,v;this.notifyListeners("animationStart"),(d=this.currentAnimation)==null||d.stop(),(v=(m=this.resumingFrom)==null?void 0:m.currentAnimation)==null||v.stop(),this.pendingAnimation&&(Ur(this.pendingAnimation),this.pendingAnimation=void 0),this.pendingAnimation=wt.update(()=>{qf.hasAnimatedSinceResize=!0,this.motionValue||(this.motionValue=hl(0)),this.motionValue.jump(0,!1),this.currentAnimation=w_(this.motionValue,[0,1e3],{...u,velocity:0,isSync:!0,onUpdate:b=>{this.mixTargetDelta(b),u.onUpdate&&u.onUpdate(b)},onComplete:()=>{u.onComplete&&u.onComplete(),this.completeAnimation()}}),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0})}completeAnimation(){this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0);const u=this.getStack();u&&u.exitAnimationComplete(),this.resumingFrom=this.currentAnimation=this.animationValues=void 0,this.notifyListeners("animationComplete")}finishAnimation(){this.currentAnimation&&(this.mixTargetDelta&&this.mixTargetDelta(z_),this.currentAnimation.stop()),this.completeAnimation()}applyTransformsToTarget(){const u=this.getLead();let{targetWithTransforms:d,target:m,layout:v,latestValues:b}=u;if(!(!d||!m||!v)){if(this!==u&&this.layout&&v&&MC(this.options.animationType,this.layout.layoutBox,v.layoutBox)){m=this.target||nn();const g=Pn(this.layout.layoutBox.x);m.x.min=u.target.x.min,m.x.max=m.x.min+g;const x=Pn(this.layout.layoutBox.y);m.y.min=u.target.y.min,m.y.max=m.y.min+x}Xa(d,m),Ff(d,b),Tc(this.projectionDeltaWithTransform,this.layoutCorrected,d,b)}}registerSharedNode(u,d){this.sharedNodes.has(u)||this.sharedNodes.set(u,new E_),this.sharedNodes.get(u).add(d);const v=d.options.initialPromotionConfig;d.promote({transition:v?v.transition:void 0,preserveFollowOpacity:v&&v.shouldPreserveFollowOpacity?v.shouldPreserveFollowOpacity(d):void 0})}isLead(){const u=this.getStack();return u?u.lead===this:!0}getLead(){var d;const{layoutId:u}=this.options;return u?((d=this.getStack())==null?void 0:d.lead)||this:this}getPrevLead(){var d;const{layoutId:u}=this.options;return u?(d=this.getStack())==null?void 0:d.prevLead:void 0}getStack(){const{layoutId:u}=this.options;if(u)return this.root.sharedNodes.get(u)}promote({needsReset:u,transition:d,preserveFollowOpacity:m}={}){const v=this.getStack();v&&v.promote(this,m),u&&(this.projectionDelta=void 0,this.needsReset=!0),d&&this.setOptions({transition:d})}relegate(){const u=this.getStack();return u?u.relegate(this):!1}resetSkewAndRotation(){const{visualElement:u}=this.options;if(!u)return;let d=!1;const{latestValues:m}=u;if((m.z||m.rotate||m.rotateX||m.rotateY||m.rotateZ||m.skewX||m.skewY)&&(d=!0),!d)return;const v={};m.z&&Yh("z",u,v,this.animationValues);for(let b=0;b<Uh.length;b++)Yh(`rotate${Uh[b]}`,u,v,this.animationValues),Yh(`skew${Uh[b]}`,u,v,this.animationValues);u.render();for(const b in v)u.setStaticValue(b,v[b]),this.animationValues&&(this.animationValues[b]=v[b]);u.scheduleRender()}applyProjectionStyles(u,d){if(!this.instance||this.isSVG)return;if(!this.isVisible){u.visibility="hidden";return}const m=this.getTransformTemplate();if(this.needsReset){this.needsReset=!1,u.visibility="",u.opacity="",u.pointerEvents=Gf(d==null?void 0:d.pointerEvents)||"",u.transform=m?m(this.latestValues,""):"none";return}const v=this.getLead();if(!this.projectionDelta||!this.layout||!v.target){this.options.layoutId&&(u.opacity=this.latestValues.opacity!==void 0?this.latestValues.opacity:1,u.pointerEvents=Gf(d==null?void 0:d.pointerEvents)||""),this.hasProjected&&!Do(this.latestValues)&&(u.transform=m?m({},""):"none",this.hasProjected=!1);return}u.visibility="";const b=v.animationValues||v.latestValues;this.applyTransformsToTarget();let g=g_(this.projectionDeltaWithTransform,this.treeScale,b);m&&(g=m(b,g)),u.transform=g;const{x,y:S}=this.projectionDelta;u.transformOrigin=`${x.origin*100}% ${S.origin*100}% 0`,v.animationValues?u.opacity=v===this?b.opacity??this.latestValues.opacity??1:this.preserveOpacity?this.latestValues.opacity:b.opacityExit:u.opacity=v===this?b.opacity!==void 0?b.opacity:"":b.opacityExit!==void 0?b.opacityExit:0;for(const C in Jm){if(b[C]===void 0)continue;const{correct:z,applyTo:E,isCSSVariable:T}=Jm[C],A=g==="none"?b[C]:z(b[C],v);if(E){const R=E.length;for(let M=0;M<R;M++)u[E[M]]=A}else T?this.options.visualElement.renderState.vars[C]=A:u[C]=A}this.options.layoutId&&(u.pointerEvents=v===this?Gf(d==null?void 0:d.pointerEvents)||"":"none")}clearSnapshot(){this.resumeFrom=this.snapshot=void 0}resetTree(){this.root.nodes.forEach(u=>{var d;return(d=u.currentAnimation)==null?void 0:d.stop()}),this.root.nodes.forEach(g5),this.root.sharedNodes.clear()}}}function R_(t){t.updateLayout()}function A_(t){var r;const n=((r=t.resumeFrom)==null?void 0:r.snapshot)||t.snapshot;if(t.isLead()&&t.layout&&n&&t.hasListeners("didUpdate")){const{layoutBox:o,measuredBox:l}=t.layout,{animationType:c}=t.options,u=n.source!==t.layout.source;if(c==="size")pi(g=>{const x=u?n.measuredBox[g]:n.layoutBox[g],S=Pn(x);x.min=o[g].min,x.max=x.min+S});else if(c==="x"||c==="y"){const g=c==="x"?"y":"x";eg(u?n.measuredBox[g]:n.layoutBox[g],o[g])}else MC(c,n.layoutBox,o)&&pi(g=>{const x=u?n.measuredBox[g]:n.layoutBox[g],S=Pn(o[g]);x.max=x.min+S,t.relativeTarget&&!t.currentAnimation&&(t.isProjectionDirty=!0,t.relativeTarget[g].max=t.relativeTarget[g].min+S)});const d=al();Tc(d,o,n.layoutBox);const m=al();u?Tc(m,t.applyTransform(l,!0),n.measuredBox):Tc(m,o,n.layoutBox);const v=!SC(d);let b=!1;if(!t.resumeFrom){const g=t.getClosestProjectingParent();if(g&&!g.resumeFrom){const{snapshot:x,layout:S}=g;if(x&&S){const C=t.options.layoutAnchor||void 0,z=nn();dd(z,n.layoutBox,x.layoutBox,C);const E=nn();dd(E,o,S.layoutBox,C),CC(z,E)||(b=!0),g.options.layoutRoot&&(t.relativeTarget=E,t.relativeTargetOrigin=z,t.relativeParent=g)}}}t.notifyListeners("didUpdate",{layout:o,snapshot:n,delta:m,layoutDelta:d,hasLayoutChanged:v,hasRelativeLayoutChanged:b})}else if(t.isLead()){const{onExitComplete:o}=t.options;o&&o()}t.options.transition=void 0}function j_(t){t.parent&&(t.isProjecting()||(t.isProjectionDirty=t.parent.isProjectionDirty),t.isSharedProjectionDirty||(t.isSharedProjectionDirty=!!(t.isProjectionDirty||t.parent.isProjectionDirty||t.parent.isSharedProjectionDirty)),t.isTransformDirty||(t.isTransformDirty=t.parent.isTransformDirty))}function N_(t){t.isProjectionDirty=t.isSharedProjectionDirty=t.isTransformDirty=!1}function O_(t){t.clearSnapshot()}function g5(t){t.clearMeasurements()}function k_(t){t.isLayoutDirty=!0,t.updateLayout()}function v5(t){t.isLayoutDirty=!1}function D_(t){t.isAnimationBlocked&&t.layout&&!t.isLayoutDirty&&(t.snapshot=t.layout,t.isLayoutDirty=!0)}function __(t){const{visualElement:n}=t.options;n&&n.getProps().onBeforeLayoutMeasure&&n.notify("BeforeLayoutMeasure"),t.resetTransform()}function b5(t){t.finishAnimation(),t.targetDelta=t.relativeTarget=t.target=void 0,t.isProjectionDirty=!0}function $_(t){t.resolveTargetDelta()}function L_(t){t.calcProjection()}function P_(t){t.resetSkewAndRotation()}function I_(t){t.removeLeadSnapshot()}function x5(t,n,r){t.translate=yt(n.translate,0,r),t.scale=yt(n.scale,1,r),t.origin=n.origin,t.originPoint=n.originPoint}function y5(t,n,r,o){t.min=yt(n.min,r.min,o),t.max=yt(n.max,r.max,o)}function H_(t,n,r,o){y5(t.x,n.x,r.x,o),y5(t.y,n.y,r.y,o)}function V_(t){return t.animationValues&&t.animationValues.opacityExit!==void 0}const B_={duration:.45,ease:[.4,0,.1,1]},w5=t=>typeof navigator<"u"&&navigator.userAgent&&navigator.userAgent.toLowerCase().includes(t),S5=w5("applewebkit/")&&!w5("chrome/")?Math.round:Na;function C5(t){t.min=S5(t.min),t.max=S5(t.max)}function U_(t){C5(t.x),C5(t.y)}function MC(t,n,r){return t==="position"||t==="preserve-aspect"&&!u_(f5(n),f5(r),.2)}function Y_(t){var n;return t!==t.root&&((n=t.scroll)==null?void 0:n.wasRoot)}const X_=zC({attachResizeListener:(t,n)=>$c(t,"resize",n),measureScroll:()=>{var t,n;return{x:document.documentElement.scrollLeft||((t=document.body)==null?void 0:t.scrollLeft)||0,y:document.documentElement.scrollTop||((n=document.body)==null?void 0:n.scrollTop)||0}},checkIsScrollRoot:()=>!0}),Xh={current:void 0},RC=zC({measureScroll:t=>({x:t.scrollLeft,y:t.scrollTop}),defaultParent:()=>{if(!Xh.current){const t=new X_({});t.mount(window),t.setOptions({layoutScroll:!0}),Xh.current=t}return Xh.current},resetTransform:(t,n)=>{t.style.transform=n!==void 0?n:"none"},checkIsScrollRoot:t=>window.getComputedStyle(t).position==="fixed"}),Lc=y.createContext({transformPagePoint:t=>t,isStatic:!1,reducedMotion:"never"});function T5(t,n){if(typeof t=="function")return t(n);t!=null&&(t.current=n)}function F_(...t){return n=>{let r=!1;const o=t.map(l=>{const c=T5(l,n);return!r&&typeof c=="function"&&(r=!0),c});if(r)return()=>{for(let l=0;l<o.length;l++){const c=o[l];typeof c=="function"?c():T5(t[l],null)}}}}function G_(...t){return y.useCallback(F_(...t),t)}class q_ extends y.Component{getSnapshotBeforeUpdate(n){const r=this.props.childRef.current;if(Bf(r)&&n.isPresent&&!this.props.isPresent&&this.props.pop!==!1){const o=r.offsetParent,l=Bf(o)&&o.offsetWidth||0,c=Bf(o)&&o.offsetHeight||0,u=getComputedStyle(r),d=this.props.sizeRef.current;d.height=parseFloat(u.height),d.width=parseFloat(u.width),d.top=r.offsetTop,d.left=r.offsetLeft,d.right=l-d.width-d.left,d.bottom=c-d.height-d.top,d.direction=u.direction}return null}componentDidUpdate(){}render(){return this.props.children}}function K_({children:t,isPresent:n,anchorX:r,anchorY:o,root:l,pop:c}){var x;const u=y.useId(),d=y.useRef(null),m=y.useRef({width:0,height:0,top:0,left:0,right:0,bottom:0,direction:"ltr"}),{nonce:v}=y.useContext(Lc),b=c!==!1?((x=t.props)==null?void 0:x.ref)??(t==null?void 0:t.ref):void 0,g=G_(d,b);return y.useInsertionEffect(()=>{const{width:S,height:C,top:z,left:E,right:T,bottom:A,direction:R}=m.current;if(n||c===!1||!d.current||!S||!C)return;const M=R==="rtl",N=r==="left"?M?`right: ${T}`:`left: ${E}`:M?`left: ${E}`:`right: ${T}`,D=o==="bottom"?`bottom: ${A}`:`top: ${z}`;d.current.dataset.motionPopId=u;const k=document.createElement("style");v&&(k.nonce=v);const _=l??document.head;return _.appendChild(k),k.sheet&&k.sheet.insertRule(`
          [data-motion-pop-id="${u}"] {
            position: absolute !important;
            width: ${S}px !important;
            height: ${C}px !important;
            ${N}px !important;
            ${D}px !important;
          }
        `),()=>{var L;(L=d.current)==null||L.removeAttribute("data-motion-pop-id"),_.contains(k)&&_.removeChild(k)}},[n]),h.jsx(q_,{isPresent:n,childRef:d,sizeRef:m,pop:c,children:c===!1?t:y.cloneElement(t,{ref:g})})}const W_=({children:t,initial:n,isPresent:r,onExitComplete:o,custom:l,presenceAffectsLayout:c,mode:u,anchorX:d,anchorY:m,root:v})=>{const b=Bd(Z_),g=y.useId(),x=y.useRef(r),S=y.useRef(o);Kg(()=>{x.current=r,S.current=o});let C=!0,z=y.useMemo(()=>(C=!1,{id:g,initial:n,isPresent:r,custom:l,onExitComplete:E=>{b.set(E,!0);for(const T of b.values())if(!T)return;o&&o()},register:E=>(b.set(E,!1),()=>{var T;b.delete(E),!x.current&&!b.size&&((T=S.current)==null||T.call(S))})}),[r,b,o]);return c&&C&&(z={...z}),y.useMemo(()=>{b.forEach((E,T)=>b.set(T,!1))},[r]),y.useEffect(()=>{!r&&!b.size&&o&&o()},[r]),t=h.jsx(K_,{pop:u==="popLayout",isPresent:r,anchorX:d,anchorY:m,root:v,children:t}),h.jsx(Ud.Provider,{value:z,children:t})};function Z_(){return new Map}function AC(t=!0){const n=y.useContext(Ud);if(n===null)return[!0,null];const{isPresent:r,onExitComplete:o,register:l}=n,c=y.useId();y.useEffect(()=>{if(t)return l(c)},[t]);const u=y.useCallback(()=>t&&o&&o(c),[c,o,t]);return!r&&o?[!1,u]:[!0]}const Af=t=>t.key||"";function E5(t){const n=[];return y.Children.forEach(t,r=>{y.isValidElement(r)&&n.push(r)}),n}const Kc=({children:t,custom:n,initial:r=!0,onExitComplete:o,presenceAffectsLayout:l=!0,mode:c="sync",propagate:u=!1,anchorX:d="left",anchorY:m="top",root:v})=>{const[b,g]=AC(u),x=y.useMemo(()=>E5(t),[t]),S=u&&!b?[]:x.map(Af),C=y.useRef(!0),z=y.useRef(x),E=Bd(()=>new Map),T=y.useRef(new Set),[A,R]=y.useState(x),[M,N]=y.useState(x);Kg(()=>{C.current=!1,z.current=x;for(let _=0;_<M.length;_++){const L=Af(M[_]);S.includes(L)?(E.delete(L),T.current.delete(L)):E.get(L)!==!0&&E.set(L,!1)}},[M,S.length,S.join("-")]);const D=[];if(x!==A){let _=[...x];for(let L=0;L<M.length;L++){const I=M[L],Y=Af(I);S.includes(Y)||(_.splice(L,0,I),D.push(I))}return c==="wait"&&D.length&&(_=D),N(E5(_)),R(x),null}const{forceRender:k}=y.useContext(qg);return h.jsx(h.Fragment,{children:M.map(_=>{const L=Af(_),I=u&&!b?!1:x===M||S.includes(L),Y=()=>{if(T.current.has(L))return;if(E.has(L))T.current.add(L),E.set(L,!0);else return;let U=!0;E.forEach(de=>{de||(U=!1)}),U&&(k==null||k(),N(z.current),u&&(g==null||g()),o&&o())};return h.jsx(W_,{isPresent:I,initial:!C.current||r?void 0:!1,custom:n,presenceAffectsLayout:l,mode:c,root:v,onExitComplete:I?void 0:Y,anchorX:d,anchorY:m,children:_},L)})})},jC=y.createContext({strict:!1}),z5={animation:["animate","variants","whileHover","whileTap","exit","whileInView","whileFocus","whileDrag"],exit:["exit"],drag:["drag","dragControls"],focus:["whileFocus"],hover:["whileHover","onHoverStart","onHoverEnd"],tap:["whileTap","onTap","onTapStart","onTapCancel"],pan:["onPan","onPanStart","onPanSessionStart","onPanEnd"],inView:["whileInView","onViewportEnter","onViewportLeave"],layout:["layout","layoutId"]};let M5=!1;function Q_(){if(M5)return;const t={};for(const n in z5)t[n]={isEnabled:r=>z5[n].some(o=>!!r[o])};oC(t),M5=!0}function NC(){return Q_(),$D()}function J_(t){const n=NC();for(const r in t)n[r]={...n[r],...t[r]};oC(n)}const e7=new Set(["animate","exit","variants","initial","style","values","variants","transition","transformTemplate","custom","inherit","onBeforeLayoutMeasure","onAnimationStart","onAnimationComplete","onUpdate","onDragStart","onDrag","onDragEnd","onMeasureDragConstraints","onDirectionLock","onDragTransitionEnd","_dragX","_dragY","onHoverStart","onHoverEnd","onViewportEnter","onViewportLeave","globalTapTarget","propagate","ignoreStrict","viewport"]);function pd(t){return t.startsWith("while")||t.startsWith("drag")&&t!=="draggable"||t.startsWith("layout")||t.startsWith("onTap")||t.startsWith("onPan")||t.startsWith("onLayout")||e7.has(t)}let OC=t=>!pd(t);function kC(t){typeof t=="function"&&(OC=n=>n.startsWith("on")?!pd(n):t(n))}try{kC(require("@emotion/is-prop-valid").default)}catch{}function t7(t,n,r){const o={};for(const l in t)l==="values"&&typeof t.values=="object"||Tn(t[l])||(OC(l)||r===!0&&pd(l)||!n&&!pd(l)||t.draggable&&l.startsWith("onDrag"))&&(o[l]=t[l]);return o}function w1({children:t,isValidProp:n,...r}){n&&kC(n);const o=y.useContext(Lc);r={...o,...r},r.transition=s1(r.transition,o.transition),r.isStatic=Bd(()=>r.isStatic);const l=y.useMemo(()=>r,[JSON.stringify(r.transition),r.transformPagePoint,r.reducedMotion,r.skipAnimations]);return h.jsx(Lc.Provider,{value:l,children:t})}const qd=y.createContext({});function n7(t,n){if(Gd(t)){const{initial:r,animate:o}=t;return{initial:r===!1||_c(r)?r:void 0,animate:_c(o)?o:void 0}}return t.inherit!==!1?n:{}}function a7(t){const{initial:n,animate:r}=n7(t,y.useContext(qd));return y.useMemo(()=>({initial:n,animate:r}),[R5(n),R5(r)])}function R5(t){return Array.isArray(t)?t.join(" "):t}const S1=()=>({style:{},transform:{},transformOrigin:{},vars:{}});function DC(t,n,r){for(const o in n)!Tn(n[o])&&!pC(o,r)&&(t[o]=n[o])}function i7({transformTemplate:t},n){return y.useMemo(()=>{const r=S1();return x1(r,n,t),Object.assign({},r.vars,r.style)},[n])}function r7(t,n){const r=t.style||{},o={};return DC(o,r,t),Object.assign(o,i7(t,n)),o}function o7(t,n){const r={},o=r7(t,n);return t.drag&&t.dragListener!==!1&&(r.draggable=!1,o.userSelect=o.WebkitUserSelect=o.WebkitTouchCallout="none",o.touchAction=t.drag===!0?"none":`pan-${t.drag==="x"?"y":"x"}`),t.tabIndex===void 0&&(t.onTap||t.onTapStart||t.whileTap)&&(r.tabIndex=0),r.style=o,r}const _C=()=>({...S1(),attrs:{}});function s7(t,n,r,o){const l=y.useMemo(()=>{const c=_C();return hC(c,n,gC(o),t.transformTemplate,t.style),{...c.attrs,style:{...c.style}}},[n]);if(t.style){const c={};DC(c,t.style,t),l.style={...c,...l.style}}return l}const l7=["animate","circle","defs","desc","ellipse","g","image","line","filter","marker","mask","metadata","path","pattern","polygon","polyline","rect","stop","switch","symbol","svg","text","tspan","use","view"];function C1(t){return typeof t!="string"||t.includes("-")?!1:!!(l7.indexOf(t)>-1||/[A-Z]/u.test(t))}function c7(t,n,r,{latestValues:o},l,c=!1,u){const m=(u??C1(t)?s7:o7)(n,o,l,t),v=t7(n,typeof t=="string",c),b=t!==y.Fragment?{...v,...m,ref:r}:{},{children:g}=n,x=y.useMemo(()=>Tn(g)?g.get():g,[g]);return y.createElement(t,{...b,children:x})}function u7({scrapeMotionValuesFromProps:t,createRenderState:n},r,o,l){return{latestValues:f7(r,o,l,t),renderState:n()}}function f7(t,n,r,o){const l={},c=o(t,{});for(const x in c)l[x]=Gf(c[x]);let{initial:u,animate:d}=t;const m=Gd(t),v=iC(t);n&&v&&!m&&t.inherit!==!1&&(u===void 0&&(u=n.initial),d===void 0&&(d=n.animate));let b=r?r.initial===!1:!1;b=b||u===!1;const g=b?d:u;if(g&&typeof g!="boolean"&&!Fd(g)){const x=Array.isArray(g)?g:[g];for(let S=0;S<x.length;S++){const C=u1(t,x[S]);if(C){const{transitionEnd:z,transition:E,...T}=C;for(const A in T){let R=T[A];if(Array.isArray(R)){const M=b?R.length-1:0;R=R[M]}R!==null&&(l[A]=R)}for(const A in z)l[A]=z[A]}}}return l}const $C=t=>(n,r)=>{const o=y.useContext(qd),l=y.useContext(Ud),c=()=>u7(t,n,o,l);return r?c():Bd(c)},d7=$C({scrapeMotionValuesFromProps:y1,createRenderState:S1}),p7=$C({scrapeMotionValuesFromProps:vC,createRenderState:_C}),h7=Symbol.for("motionComponentSymbol");function m7(t,n,r){const o=y.useRef(r);y.useInsertionEffect(()=>{o.current=r});const l=y.useRef(null);return y.useCallback(c=>{var d;c&&((d=t.onMount)==null||d.call(t,c)),n&&(c?n.mount(c):n.unmount());const u=o.current;if(typeof u=="function")if(c){const m=u(c);typeof m=="function"&&(l.current=m)}else l.current?(l.current(),l.current=null):u(c);else u&&(u.current=c)},[n])}const LC=y.createContext({});function Ws(t){return t&&typeof t=="object"&&Object.prototype.hasOwnProperty.call(t,"current")}function g7(t,n,r,o,l,c){var R,M;const{visualElement:u}=y.useContext(qd),d=y.useContext(jC),m=y.useContext(Ud),v=y.useContext(Lc),b=v.reducedMotion,g=v.skipAnimations,x=y.useRef(null),S=y.useRef(!1);o=o||d.renderer,!x.current&&o&&(x.current=o(t,{visualState:n,parent:u,props:r,presenceContext:m,blockInitialAnimation:m?m.initial===!1:!1,reducedMotionConfig:b,skipAnimations:g,isSVG:c}),S.current&&x.current&&(x.current.manuallyAnimateOnMount=!0));const C=x.current,z=y.useContext(LC);C&&!C.projection&&l&&(C.type==="html"||C.type==="svg")&&v7(x.current,r,l,z);const E=y.useRef(!1);y.useInsertionEffect(()=>{C&&E.current&&C.update(r,m)});const T=r[F4],A=y.useRef(!!T&&typeof window<"u"&&!((R=window.MotionHandoffIsComplete)!=null&&R.call(window,T))&&((M=window.MotionHasOptimisedAnimation)==null?void 0:M.call(window,T)));return Kg(()=>{S.current=!0,C&&(E.current=!0,window.MotionIsMounted=!0,C.updateFeatures(),C.scheduleRenderMicrotask(),A.current&&C.animationState&&C.animationState.animateChanges())}),y.useEffect(()=>{C&&(!A.current&&C.animationState&&C.animationState.animateChanges(),A.current&&(queueMicrotask(()=>{var N;(N=window.MotionHandoffMarkAsComplete)==null||N.call(window,T)}),A.current=!1),C.enteringChildren=void 0)}),C}function v7(t,n,r,o){const{layoutId:l,layout:c,drag:u,dragConstraints:d,layoutScroll:m,layoutRoot:v,layoutAnchor:b,layoutCrossfade:g}=n;t.projection=new r(t.latestValues,n["data-framer-portal-id"]?void 0:PC(t.parent)),t.projection.setOptions({layoutId:l,layout:c,alwaysMeasureLayout:!!u||d&&Ws(d),visualElement:t,animationType:typeof c=="string"?c:"both",initialPromotionConfig:o,crossfade:g,layoutScroll:m,layoutRoot:v,layoutAnchor:b})}function PC(t){if(t)return t.options.allowProjection!==!1?t.projection:PC(t.parent)}function Fh(t,{forwardMotionProps:n=!1,type:r}={},o,l){o&&J_(o);const c=r?r==="svg":C1(t),u=c?p7:d7;function d(v,b){let g;const x={...y.useContext(Lc),...v,layoutId:b7(v)},{isStatic:S}=x,C=a7(v),z=u(v,S);if(!S&&typeof window<"u"){x7();const E=y7(x);g=E.MeasureLayout,C.visualElement=g7(t,z,x,l,E.ProjectionNode,c)}return h.jsxs(qd.Provider,{value:C,children:[g&&C.visualElement?h.jsx(g,{visualElement:C.visualElement,...x}):null,c7(t,v,m7(z,C.visualElement,b),z,S,n,c)]})}d.displayName=`motion.${typeof t=="string"?t:`create(${t.displayName??t.name??""})`}`;const m=y.forwardRef(d);return m[h7]=t,m}function b7({layoutId:t}){const n=y.useContext(qg).id;return n&&t!==void 0?n+"-"+t:t}function x7(t,n){y.useContext(jC).strict}function y7(t){const n=NC(),{drag:r,layout:o}=n;if(!r&&!o)return{};const l={...r,...o};return{MeasureLayout:r!=null&&r.isEnabled(t)||o!=null&&o.isEnabled(t)?l.MeasureLayout:void 0,ProjectionNode:l.ProjectionNode}}function w7(t,n){if(typeof Proxy>"u")return Fh;const r=new Map,o=(c,u)=>Fh(c,u,t,n),l=(c,u)=>o(c,u);return new Proxy(l,{get:(c,u)=>u==="create"?o:(r.has(u)||r.set(u,Fh(u,void 0,t,n)),r.get(u))})}const S7=(t,n)=>n.isSVG??C1(t)?new JD(n):new GD(n,{allowProjection:t!==y.Fragment});class C7 extends qr{constructor(n){super(n),n.animationState||(n.animationState=i_(n))}updateAnimationControlsSubscription(){const{animate:n}=this.node.getProps();Fd(n)&&(this.unmountControls=n.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){const{animate:n}=this.node.getProps(),{animate:r}=this.node.prevProps||{};n!==r&&this.updateAnimationControlsSubscription()}unmount(){var n;this.node.animationState.reset(),(n=this.unmountControls)==null||n.call(this)}}let T7=0;class E7 extends qr{constructor(){super(...arguments),this.id=T7++,this.isExitComplete=!1}update(){var c;if(!this.node.presenceContext)return;const{isPresent:n,onExitComplete:r}=this.node.presenceContext,{isPresent:o}=this.node.prevPresenceContext||{};if(!this.node.animationState||n===o)return;if(n&&o===!1){if(this.isExitComplete){const{initial:u,custom:d}=this.node.getProps();if(typeof u=="string"||typeof u=="object"&&u!==null&&!Array.isArray(u)){const m=Bo(this.node,u,d);if(m){const{transition:v,transitionEnd:b,...g}=m;for(const x in g)(c=this.node.getValue(x))==null||c.jump(g[x])}}this.node.animationState.reset(),this.node.animationState.animateChanges()}else this.node.animationState.setActive("exit",!1);this.isExitComplete=!1;return}const l=this.node.animationState.setActive("exit",!n);r&&!n&&l.then(()=>{this.isExitComplete=!0,r(this.id)})}mount(){const{register:n,onExitComplete:r}=this.node.presenceContext||{};r&&r(this.id),n&&(this.unmount=n(this.id))}unmount(){}}const z7={animation:{Feature:C7},exit:{Feature:E7}};function Wc(t){return{point:{x:t.pageX,y:t.pageY}}}const M7=t=>n=>h1(n)&&t(n,Wc(n));function Ec(t,n,r,o){return $c(t,n,M7(r),o)}const IC=({current:t})=>t?t.ownerDocument.defaultView:null,A5=(t,n)=>Math.abs(t-n);function R7(t,n){const r=A5(t.x,n.x),o=A5(t.y,n.y);return Math.sqrt(r**2+o**2)}const j5=new Set(["auto","scroll"]);class HC{constructor(n,r,{transformPagePoint:o,contextWindow:l=window,dragSnapToOrigin:c=!1,distanceThreshold:u=3,element:d}={}){if(this.startEvent=null,this.lastMoveEvent=null,this.lastMoveEventInfo=null,this.lastRawMoveEventInfo=null,this.handlers={},this.contextWindow=window,this.scrollPositions=new Map,this.removeScrollListeners=null,this.onElementScroll=C=>{this.handleScroll(C.target)},this.onWindowScroll=()=>{this.handleScroll(window)},this.updatePoint=()=>{if(!(this.lastMoveEvent&&this.lastMoveEventInfo))return;this.lastRawMoveEventInfo&&(this.lastMoveEventInfo=jf(this.lastRawMoveEventInfo,this.transformPagePoint));const C=Gh(this.lastMoveEventInfo,this.history),z=this.startEvent!==null,E=R7(C.offset,{x:0,y:0})>=this.distanceThreshold;if(!z&&!E)return;const{point:T}=C,{timestamp:A}=Cn;this.history.push({...T,timestamp:A});const{onStart:R,onMove:M}=this.handlers;z||(R&&R(this.lastMoveEvent,C),this.startEvent=this.lastMoveEvent),M&&M(this.lastMoveEvent,C)},this.handlePointerMove=(C,z)=>{this.lastMoveEvent=C,this.lastRawMoveEventInfo=z,this.lastMoveEventInfo=jf(z,this.transformPagePoint),wt.update(this.updatePoint,!0)},this.handlePointerUp=(C,z)=>{this.end();const{onEnd:E,onSessionEnd:T,resumeAnimation:A}=this.handlers;if((this.dragSnapToOrigin||!this.startEvent)&&A&&A(),!(this.lastMoveEvent&&this.lastMoveEventInfo))return;const R=Gh(C.type==="pointercancel"?this.lastMoveEventInfo:jf(z,this.transformPagePoint),this.history);this.startEvent&&E&&E(C,R),T&&T(C,R)},!h1(n))return;this.dragSnapToOrigin=c,this.handlers=r,this.transformPagePoint=o,this.distanceThreshold=u,this.contextWindow=l||window;const m=Wc(n),v=jf(m,this.transformPagePoint),{point:b}=v,{timestamp:g}=Cn;this.history=[{...b,timestamp:g}];const{onSessionStart:x}=r;x&&x(n,Gh(v,this.history));const S={passive:!0,capture:!0};this.removeListeners=Fc(Ec(this.contextWindow,"pointermove",this.handlePointerMove,S),Ec(this.contextWindow,"pointerup",this.handlePointerUp,S),Ec(this.contextWindow,"pointercancel",this.handlePointerUp,S)),d&&this.startScrollTracking(d)}startScrollTracking(n){let r=n.parentElement;for(;r;){const o=getComputedStyle(r);(j5.has(o.overflowX)||j5.has(o.overflowY))&&this.scrollPositions.set(r,{x:r.scrollLeft,y:r.scrollTop}),r=r.parentElement}this.scrollPositions.set(window,{x:window.scrollX,y:window.scrollY}),window.addEventListener("scroll",this.onElementScroll,{capture:!0}),window.addEventListener("scroll",this.onWindowScroll),this.removeScrollListeners=()=>{window.removeEventListener("scroll",this.onElementScroll,{capture:!0}),window.removeEventListener("scroll",this.onWindowScroll)}}handleScroll(n){const r=this.scrollPositions.get(n);if(!r)return;const o=n===window,l=o?{x:window.scrollX,y:window.scrollY}:{x:n.scrollLeft,y:n.scrollTop},c={x:l.x-r.x,y:l.y-r.y};c.x===0&&c.y===0||(o?this.lastMoveEventInfo&&(this.lastMoveEventInfo.point.x+=c.x,this.lastMoveEventInfo.point.y+=c.y):this.history.length>0&&(this.history[0].x-=c.x,this.history[0].y-=c.y),this.scrollPositions.set(n,l),wt.update(this.updatePoint,!0))}updateHandlers(n){this.handlers=n}end(){this.removeListeners&&this.removeListeners(),this.removeScrollListeners&&this.removeScrollListeners(),this.scrollPositions.clear(),Ur(this.updatePoint)}}function jf(t,n){return n?{point:n(t.point)}:t}function N5(t,n){return{x:t.x-n.x,y:t.y-n.y}}function Gh({point:t},n){return{point:t,delta:N5(t,VC(n)),offset:N5(t,A7(n)),velocity:j7(n,.1)}}function A7(t){return t[0]}function VC(t){return t[t.length-1]}function j7(t,n){if(t.length<2)return{x:0,y:0};let r=t.length-1,o=null;const l=VC(t);for(;r>=0&&(o=t[r],!(l.timestamp-o.timestamp>fa(n)));)r--;if(!o)return{x:0,y:0};o===t[0]&&t.length>2&&l.timestamp-o.timestamp>fa(n)*2&&(o=t[1]);const c=Aa(l.timestamp-o.timestamp);if(c===0)return{x:0,y:0};const u={x:(l.x-o.x)/c,y:(l.y-o.y)/c};return u.x===1/0&&(u.x=0),u.y===1/0&&(u.y=0),u}function N7(t,{min:n,max:r},o){return n!==void 0&&t<n?t=o?yt(n,t,o.min):Math.max(t,n):r!==void 0&&t>r&&(t=o?yt(r,t,o.max):Math.min(t,r)),t}function O5(t,n,r){return{min:n!==void 0?t.min+n:void 0,max:r!==void 0?t.max+r-(t.max-t.min):void 0}}function O7(t,{top:n,left:r,bottom:o,right:l}){return{x:O5(t.x,r,l),y:O5(t.y,n,o)}}function k5(t,n){let r=n.min-t.min,o=n.max-t.max;return n.max-n.min<t.max-t.min&&([r,o]=[o,r]),{min:r,max:o}}function k7(t,n){return{x:k5(t.x,n.x),y:k5(t.y,n.y)}}function D7(t,n){let r=.5;const o=Pn(t),l=Pn(n);return l>o?r=kc(n.min,n.max-o,t.min):o>l&&(r=kc(t.min,t.max-l,n.min)),wi(0,1,r)}function _7(t,n){const r={};return n.min!==void 0&&(r.min=n.min-t.min),n.max!==void 0&&(r.max=n.max-t.min),r}const tg=.35;function $7(t=tg){return t===!1?t=0:t===!0&&(t=tg),{x:D5(t,"left","right"),y:D5(t,"top","bottom")}}function D5(t,n,r){return{min:_5(t,n),max:_5(t,r)}}function _5(t,n){return typeof t=="number"?t:t[n]||0}const L7=new WeakMap;class P7{constructor(n){this.openDragLock=null,this.isDragging=!1,this.currentDirection=null,this.originPoint={x:0,y:0},this.constraints=!1,this.hasMutatedConstraints=!1,this.elastic=nn(),this.latestPointerEvent=null,this.latestPanInfo=null,this.visualElement=n}start(n,{snapToCursor:r=!1,distanceThreshold:o}={}){const{presenceContext:l}=this.visualElement;if(l&&l.isPresent===!1)return;const c=g=>{r&&this.snapToCursor(Wc(g).point),this.stopAnimation()},u=(g,x)=>{const{drag:S,dragPropagation:C,onDragStart:z}=this.getProps();if(S&&!C&&(this.openDragLock&&this.openDragLock(),this.openDragLock=pD(S),!this.openDragLock))return;this.latestPointerEvent=g,this.latestPanInfo=x,this.isDragging=!0,this.currentDirection=null,this.resolveConstraints(),this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,this.visualElement.projection.target=void 0),pi(T=>{let A=this.getAxisMotionValue(T).get()||0;if(vi.test(A)){const{projection:R}=this.visualElement;if(R&&R.layout){const M=R.layout.layoutBox[T];M&&(A=Pn(M)*(parseFloat(A)/100))}}this.originPoint[T]=A}),z&&wt.update(()=>z(g,x),!1,!0),Fm(this.visualElement,"transform");const{animationState:E}=this.visualElement;E&&E.setActive("whileDrag",!0)},d=(g,x)=>{this.latestPointerEvent=g,this.latestPanInfo=x;const{dragPropagation:S,dragDirectionLock:C,onDirectionLock:z,onDrag:E}=this.getProps();if(!S&&!this.openDragLock)return;const{offset:T}=x;if(C&&this.currentDirection===null){this.currentDirection=H7(T),this.currentDirection!==null&&z&&z(this.currentDirection);return}this.updateAxis("x",x.point,T),this.updateAxis("y",x.point,T),this.visualElement.render(),E&&wt.update(()=>E(g,x),!1,!0)},m=(g,x)=>{this.latestPointerEvent=g,this.latestPanInfo=x,this.stop(g,x),this.latestPointerEvent=null,this.latestPanInfo=null},v=()=>{const{dragSnapToOrigin:g}=this.getProps();(g||this.constraints)&&this.startAnimation({x:0,y:0})},{dragSnapToOrigin:b}=this.getProps();this.panSession=new HC(n,{onSessionStart:c,onStart:u,onMove:d,onSessionEnd:m,resumeAnimation:v},{transformPagePoint:this.visualElement.getTransformPagePoint(),dragSnapToOrigin:b,distanceThreshold:o,contextWindow:IC(this.visualElement),element:this.visualElement.current})}stop(n,r){const o=n||this.latestPointerEvent,l=r||this.latestPanInfo,c=this.isDragging;if(this.cancel(),!c||!l||!o)return;const{velocity:u}=l;this.startAnimation(u);const{onDragEnd:d}=this.getProps();d&&wt.postRender(()=>d(o,l))}cancel(){this.isDragging=!1;const{projection:n,animationState:r}=this.visualElement;n&&(n.isAnimationBlocked=!1),this.endPanSession();const{dragPropagation:o}=this.getProps();!o&&this.openDragLock&&(this.openDragLock(),this.openDragLock=null),r&&r.setActive("whileDrag",!1)}endPanSession(){this.panSession&&this.panSession.end(),this.panSession=void 0}updateAxis(n,r,o){const{drag:l}=this.getProps();if(!o||!Nf(n,l,this.currentDirection))return;const c=this.getAxisMotionValue(n);let u=this.originPoint[n]+o[n];this.constraints&&this.constraints[n]&&(u=N7(u,this.constraints[n],this.elastic[n])),c.set(u)}resolveConstraints(){var c;const{dragConstraints:n,dragElastic:r}=this.getProps(),o=this.visualElement.projection&&!this.visualElement.projection.layout?this.visualElement.projection.measure(!1):(c=this.visualElement.projection)==null?void 0:c.layout,l=this.constraints;n&&Ws(n)?this.constraints||(this.constraints=this.resolveRefConstraints()):n&&o?this.constraints=O7(o.layoutBox,n):this.constraints=!1,this.elastic=$7(r),l!==this.constraints&&!Ws(n)&&o&&this.constraints&&!this.hasMutatedConstraints&&pi(u=>{this.constraints!==!1&&this.getAxisMotionValue(u)&&(this.constraints[u]=_7(o.layoutBox[u],this.constraints[u]))})}resolveRefConstraints(){const{dragConstraints:n,onMeasureDragConstraints:r}=this.getProps();if(!n||!Ws(n))return!1;const o=n.current,{projection:l}=this.visualElement;if(!l||!l.layout)return!1;l.root&&(l.root.scroll=void 0,l.root.updateScroll());const c=VD(o,l.root,this.visualElement.getTransformPagePoint());let u=k7(l.layout.layoutBox,c);if(r){const d=r(PD(u));this.hasMutatedConstraints=!!d,d&&(u=lC(d))}return u}startAnimation(n){const{drag:r,dragMomentum:o,dragElastic:l,dragTransition:c,dragSnapToOrigin:u,onDragTransitionEnd:d}=this.getProps(),m=this.constraints||{},v=pi(b=>{if(!Nf(b,r,this.currentDirection))return;let g=m&&m[b]||{};(u===!0||u===b)&&(g={min:0,max:0});const x=l?200:1e6,S=l?40:1e7,C={type:"inertia",velocity:o?n[b]:0,bounceStiffness:x,bounceDamping:S,timeConstant:750,restDelta:1,restSpeed:10,...c,...g};return this.startAxisValueAnimation(b,C)});return Promise.all(v).then(d)}startAxisValueAnimation(n,r){const o=this.getAxisMotionValue(n);return Fm(this.visualElement,n),o.start(c1(n,o,0,r,this.visualElement,!1))}stopAnimation(){pi(n=>this.getAxisMotionValue(n).stop())}getAxisMotionValue(n){const r=`_drag${n.toUpperCase()}`,l=this.visualElement.getProps()[r];return l||this.visualElement.getValue(n,this.visualElement.latestValues[n]??0)}snapToCursor(n){pi(r=>{const{drag:o}=this.getProps();if(!Nf(r,o,this.currentDirection))return;const{projection:l}=this.visualElement,c=this.getAxisMotionValue(r);if(l&&l.layout){const{min:u,max:d}=l.layout.layoutBox[r],m=c.get()||0;c.set(n[r]-yt(u,d,.5)+m)}})}scalePositionWithinConstraints(){if(!this.visualElement.current)return;const{drag:n,dragConstraints:r}=this.getProps(),{projection:o}=this.visualElement;if(!Ws(r)||!o||!this.constraints)return;this.stopAnimation();const l={x:0,y:0};pi(u=>{const d=this.getAxisMotionValue(u);if(d&&this.constraints!==!1){const m=d.get();l[u]=D7({min:m,max:m},this.constraints[u])}});const{transformTemplate:c}=this.visualElement.getProps();this.visualElement.current.style.transform=c?c({},""):"none",o.root&&o.root.updateScroll(),o.updateLayout(),this.constraints=!1,this.resolveConstraints(),pi(u=>{if(!Nf(u,n,null))return;const d=this.getAxisMotionValue(u),{min:m,max:v}=this.constraints[u];d.set(yt(m,v,l[u]))}),this.visualElement.render()}addListeners(){if(!this.visualElement.current)return;L7.set(this.visualElement,this);const n=this.visualElement.current,r=Ec(n,"pointerdown",v=>{const{drag:b,dragListener:g=!0}=this.getProps(),x=v.target,S=x!==n&&xD(x);b&&g&&!S&&this.start(v)});let o;const l=()=>{const{dragConstraints:v}=this.getProps();Ws(v)&&v.current&&(this.constraints=this.resolveRefConstraints(),o||(o=I7(n,v.current,()=>this.scalePositionWithinConstraints())))},{projection:c}=this.visualElement,u=c.addEventListener("measure",l);c&&!c.layout&&(c.root&&c.root.updateScroll(),c.updateLayout()),wt.read(l);const d=$c(window,"resize",()=>this.scalePositionWithinConstraints()),m=c.addEventListener("didUpdate",(({delta:v,hasLayoutChanged:b})=>{this.isDragging&&b&&(pi(g=>{const x=this.getAxisMotionValue(g);x&&(this.originPoint[g]+=v[g].translate,x.set(x.get()+v[g].translate))}),this.visualElement.render())}));return()=>{d(),r(),u(),m&&m(),o&&o()}}getProps(){const n=this.visualElement.getProps(),{drag:r=!1,dragDirectionLock:o=!1,dragPropagation:l=!1,dragConstraints:c=!1,dragElastic:u=tg,dragMomentum:d=!0}=n;return{...n,drag:r,dragDirectionLock:o,dragPropagation:l,dragConstraints:c,dragElastic:u,dragMomentum:d}}}function $5(t){let n=!0;return()=>{if(n){n=!1;return}t()}}function I7(t,n,r){const o=Uy(t,$5(r)),l=Uy(n,$5(r));return()=>{o(),l()}}function Nf(t,n,r){return(n===!0||n===t)&&(r===null||r===t)}function H7(t,n=10){let r=null;return Math.abs(t.y)>n?r="y":Math.abs(t.x)>n&&(r="x"),r}class V7 extends qr{constructor(n){super(n),this.removeGroupControls=Na,this.removeListeners=Na,this.controls=new P7(n)}mount(){const{dragControls:n}=this.node.getProps();n&&(this.removeGroupControls=n.subscribe(this.controls)),this.removeListeners=this.controls.addListeners()||Na}update(){const{dragControls:n}=this.node.getProps(),{dragControls:r}=this.node.prevProps||{};n!==r&&(this.removeGroupControls(),n&&(this.removeGroupControls=n.subscribe(this.controls)))}unmount(){this.removeGroupControls(),this.removeListeners(),this.controls.isDragging||this.controls.endPanSession()}}const qh=t=>(n,r)=>{t&&wt.update(()=>t(n,r),!1,!0)};class B7 extends qr{constructor(){super(...arguments),this.removePointerDownListener=Na}onPointerDown(n){this.session=new HC(n,this.createPanHandlers(),{transformPagePoint:this.node.getTransformPagePoint(),contextWindow:IC(this.node)})}createPanHandlers(){const{onPanSessionStart:n,onPanStart:r,onPan:o,onPanEnd:l}=this.node.getProps();return{onSessionStart:qh(n),onStart:qh(r),onMove:qh(o),onEnd:(c,u)=>{delete this.session,l&&wt.postRender(()=>l(c,u))}}}mount(){this.removePointerDownListener=Ec(this.node.current,"pointerdown",n=>this.onPointerDown(n))}update(){this.session&&this.session.updateHandlers(this.createPanHandlers())}unmount(){this.removePointerDownListener(),this.session&&this.session.end()}}let Kh=!1;class U7 extends y.Component{componentDidMount(){const{visualElement:n,layoutGroup:r,switchLayoutGroup:o,layoutId:l}=this.props,{projection:c}=n;c&&(r.group&&r.group.add(c),o&&o.register&&l&&o.register(c),Kh&&c.root.didUpdate(),c.addEventListener("animationComplete",()=>{this.safeToRemove()}),c.setOptions({...c.options,layoutDependency:this.props.layoutDependency,onExitComplete:()=>this.safeToRemove()})),qf.hasEverUpdated=!0}getSnapshotBeforeUpdate(n){const{layoutDependency:r,visualElement:o,drag:l,isPresent:c}=this.props,{projection:u}=o;return u&&(u.isPresent=c,n.layoutDependency!==r&&u.setOptions({...u.options,layoutDependency:r}),Kh=!0,l||n.layoutDependency!==r||r===void 0||n.isPresent!==c?u.willUpdate():this.safeToRemove(),n.isPresent!==c&&(c?u.promote():u.relegate()||wt.postRender(()=>{const d=u.getStack();(!d||!d.members.length)&&this.safeToRemove()}))),null}componentDidUpdate(){const{visualElement:n,layoutAnchor:r}=this.props,{projection:o}=n;o&&(o.options.layoutAnchor=r,o.root.didUpdate(),p1.postRender(()=>{!o.currentAnimation&&o.isLead()&&this.safeToRemove()}))}componentWillUnmount(){const{visualElement:n,layoutGroup:r,switchLayoutGroup:o}=this.props,{projection:l}=n;Kh=!0,l&&(l.scheduleCheckAfterUnmount(),r&&r.group&&r.group.remove(l),o&&o.deregister&&o.deregister(l))}safeToRemove(){const{safeToRemove:n}=this.props;n&&n()}render(){return null}}function BC(t){const[n,r]=AC(),o=y.useContext(qg);return h.jsx(U7,{...t,layoutGroup:o,switchLayoutGroup:y.useContext(LC),isPresent:n,safeToRemove:r})}const Y7={pan:{Feature:B7},drag:{Feature:V7,ProjectionNode:RC,MeasureLayout:BC}};function L5(t,n,r){const{props:o}=t;t.animationState&&o.whileHover&&t.animationState.setActive("whileHover",r==="Start");const l="onHover"+r,c=o[l];c&&wt.postRender(()=>c(n,Wc(n)))}class X7 extends qr{mount(){const{current:n}=this.node;n&&(this.unmount=mD(n,(r,o)=>(L5(this.node,o,"Start"),l=>L5(this.node,l,"End"))))}unmount(){}}class F7 extends qr{constructor(){super(...arguments),this.isActive=!1}onFocus(){let n=!1;try{n=this.node.current.matches(":focus-visible")}catch{n=!0}!n||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!0),this.isActive=!0)}onBlur(){!this.isActive||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!1),this.isActive=!1)}mount(){this.unmount=Fc($c(this.node.current,"focus",()=>this.onFocus()),$c(this.node.current,"blur",()=>this.onBlur()))}unmount(){}}function P5(t,n,r){const{props:o}=t;if(t.current instanceof HTMLButtonElement&&t.current.disabled)return;t.animationState&&o.whileTap&&t.animationState.setActive("whileTap",r==="Start");const l="onTap"+(r==="End"?"":r),c=o[l];c&&wt.postRender(()=>c(n,Wc(n)))}class G7 extends qr{mount(){const{current:n}=this.node;if(!n)return;const{globalTapTarget:r,propagate:o}=this.node.props;this.unmount=wD(n,(l,c)=>(P5(this.node,c,"Start"),(u,{success:d})=>P5(this.node,u,d?"End":"Cancel")),{useGlobalTarget:r,stopPropagation:(o==null?void 0:o.tap)===!1})}unmount(){}}const ng=new WeakMap,Wh=new WeakMap,q7=t=>{const n=ng.get(t.target);n&&n(t)},K7=t=>{t.forEach(q7)};function W7({root:t,...n}){const r=t||document;Wh.has(r)||Wh.set(r,{});const o=Wh.get(r),l=JSON.stringify(n);return o[l]||(o[l]=new IntersectionObserver(K7,{root:t,...n})),o[l]}function Z7(t,n,r){const o=W7(n);return ng.set(t,r),o.observe(t),()=>{ng.delete(t),o.unobserve(t)}}const Q7={some:0,all:1};class J7 extends qr{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){var m;(m=this.stopObserver)==null||m.call(this);const{viewport:n={}}=this.node.getProps(),{root:r,margin:o,amount:l="some",once:c}=n,u={root:r?r.current:void 0,rootMargin:o,threshold:typeof l=="number"?l:Q7[l]},d=v=>{const{isIntersecting:b}=v;if(this.isInView===b||(this.isInView=b,c&&!b&&this.hasEnteredView))return;b&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive("whileInView",b);const{onViewportEnter:g,onViewportLeave:x}=this.node.getProps(),S=b?g:x;S&&S(v)};this.stopObserver=Z7(this.node.current,u,d)}mount(){this.startObserver()}update(){if(typeof IntersectionObserver>"u")return;const{props:n,prevProps:r}=this.node;["amount","margin","root"].some(e9(n,r))&&this.startObserver()}unmount(){var n;(n=this.stopObserver)==null||n.call(this),this.hasEnteredView=!1,this.isInView=!1}}function e9({viewport:t={}},{viewport:n={}}={}){return r=>t[r]!==n[r]}const t9={inView:{Feature:J7},tap:{Feature:G7},focus:{Feature:F7},hover:{Feature:X7}},n9={layout:{ProjectionNode:RC,MeasureLayout:BC}},a9={...z7,...t9,...Y7,...n9},i9=w7(a9,S7);function UC(){!b1.current&&rC();const[t]=y.useState(cd.current);return t}const Si=i9,r9={sm:{borderRadius:32,borderWidth:1,width:70,height:36},md:{borderRadius:16,borderWidth:1},line:{borderRadius:16,borderWidth:1},"pulse-outside":{borderRadius:16,borderWidth:1},"pulse-inner":{borderRadius:16,borderWidth:1}},o9={sm:{dark:{strokeOpacity:.46,innerOpacity:.24,bloomOpacity:.38,innerShadow:"rgba(255, 255, 255, 0.3)",saturation:1.2},light:{strokeOpacity:.12,innerOpacity:.3,bloomOpacity:.16,innerShadow:"rgba(0, 0, 0, 0.14)",saturation:1.8}},md:{dark:{strokeOpacity:.26,innerOpacity:.42,bloomOpacity:.24,innerShadow:"rgba(255, 255, 255, 0.27)",saturation:1.2},light:{strokeOpacity:.12,innerOpacity:.26,bloomOpacity:.34,innerShadow:"rgba(0, 0, 0, 0.14)",saturation:1.5}},line:{dark:{strokeOpacity:1.14,innerOpacity:.7,bloomOpacity:.8,innerShadow:"rgba(255, 255, 255, 0.1)",saturation:1.2},light:{strokeOpacity:.16,innerOpacity:.32,bloomOpacity:.3,innerShadow:"rgba(0, 0, 0, 0.14)",saturation:1.95}},"pulse-outside":{dark:{strokeOpacity:.94,innerOpacity:.34,bloomOpacity:.3,innerShadow:"transparent",saturation:1.2,brightness:1.9,hairlineOpacity:0},light:{strokeOpacity:1.96,innerOpacity:1.04,bloomOpacity:.42,innerShadow:"transparent",saturation:.6,brightness:1.7,hairlineOpacity:0}},"pulse-inner":{dark:{strokeOpacity:1.54,innerOpacity:.44,bloomOpacity:.66,innerShadow:"transparent",saturation:1.2,brightness:.75},light:{strokeOpacity:.32,innerOpacity:.4,bloomOpacity:.8,innerShadow:"transparent",saturation:.75,brightness:1.3}}},Zo={colorful:{border:[{color:"rgb(255, 50, 100)",pos:"33% -7.4%",size:"70px 40px"},{color:"rgb(40, 140, 255)",pos:"12% -5%",size:"60px 35px"},{color:"rgb(50, 200, 80)",pos:"2.1% 68.3%",size:"40px 70px"},{color:"rgb(30, 185, 170)",pos:"2.1% 68.3%",size:"20px 35px"},{color:"rgb(100, 70, 255)",pos:"74.4% 100%",size:"180px 32px"},{color:"rgb(40, 140, 255)",pos:"55% 100%",size:"85px 26px"},{color:"rgb(255, 120, 40)",pos:"93.9% 0%",size:"74px 32px"},{color:"rgb(240, 50, 180)",pos:"100% 27.1%",size:"26px 42px"},{color:"rgb(180, 40, 240)",pos:"100% 27.1%",size:"52px 48px"}],spike:{primary:"rgb(255, 60, 80)",secondary:"rgba(40, 190, 180, 0.98)"},spikeLt:{primary:"rgb(200, 30, 60)",secondary:"rgb(20, 150, 140)"}},mono:{border:[{color:"rgb(180, 180, 180)",pos:"33% -7.4%",size:"70px 40px"},{color:"rgb(140, 140, 140)",pos:"12% -5%",size:"60px 35px"},{color:"rgb(160, 160, 160)",pos:"2.1% 68.3%",size:"40px 70px"},{color:"rgb(130, 130, 130)",pos:"2.1% 68.3%",size:"20px 35px"},{color:"rgb(170, 170, 170)",pos:"74.4% 100%",size:"180px 32px"},{color:"rgb(150, 150, 150)",pos:"55% 100%",size:"85px 26px"},{color:"rgb(190, 190, 190)",pos:"93.9% 0%",size:"74px 32px"},{color:"rgb(145, 145, 145)",pos:"100% 27.1%",size:"26px 42px"},{color:"rgb(165, 165, 165)",pos:"100% 27.1%",size:"52px 48px"}],spike:{primary:"rgb(200, 200, 200)",secondary:"rgb(170, 170, 170)"},spikeLt:{primary:"rgb(80, 80, 80)",secondary:"rgb(120, 120, 120)"}},ocean:{border:[{color:"rgb(100, 80, 220)",pos:"33% -7.4%",size:"70px 40px"},{color:"rgb(60, 120, 255)",pos:"12% -5%",size:"60px 35px"},{color:"rgb(80, 100, 200)",pos:"2.1% 68.3%",size:"40px 70px"},{color:"rgb(50, 140, 220)",pos:"2.1% 68.3%",size:"20px 35px"},{color:"rgb(120, 80, 255)",pos:"74.4% 100%",size:"180px 32px"},{color:"rgb(70, 130, 255)",pos:"55% 100%",size:"85px 26px"},{color:"rgb(140, 100, 240)",pos:"93.9% 0%",size:"74px 32px"},{color:"rgb(90, 110, 230)",pos:"100% 27.1%",size:"26px 42px"},{color:"rgb(130, 70, 255)",pos:"100% 27.1%",size:"52px 48px"}],spike:{primary:"rgb(100, 120, 255)",secondary:"rgba(130, 100, 220, 0.98)"},spikeLt:{primary:"rgb(60, 60, 180)",secondary:"rgb(80, 100, 200)"}},sunset:{border:[{color:"rgb(255, 80, 50)",pos:"33% -7.4%",size:"70px 40px"},{color:"rgb(255, 160, 40)",pos:"12% -5%",size:"60px 35px"},{color:"rgb(255, 120, 60)",pos:"2.1% 68.3%",size:"40px 70px"},{color:"rgb(255, 200, 50)",pos:"2.1% 68.3%",size:"20px 35px"},{color:"rgb(255, 100, 80)",pos:"74.4% 100%",size:"180px 32px"},{color:"rgb(255, 180, 60)",pos:"55% 100%",size:"85px 26px"},{color:"rgb(255, 60, 60)",pos:"93.9% 0%",size:"74px 32px"},{color:"rgb(255, 140, 50)",pos:"100% 27.1%",size:"26px 42px"},{color:"rgb(255, 90, 70)",pos:"100% 27.1%",size:"52px 48px"}],spike:{primary:"rgb(255, 140, 80)",secondary:"rgba(255, 100, 60, 0.98)"},spikeLt:{primary:"rgb(200, 80, 40)",secondary:"rgb(220, 120, 30)"}},forest:{border:[{color:"rgb(46, 160, 90)",pos:"33% -7.4%",size:"70px 40px"},{color:"rgb(30, 190, 120)",pos:"12% -5%",size:"60px 35px"},{color:"rgb(70, 180, 70)",pos:"2.1% 68.3%",size:"40px 70px"},{color:"rgb(20, 150, 130)",pos:"2.1% 68.3%",size:"20px 35px"},{color:"rgb(90, 200, 80)",pos:"74.4% 100%",size:"180px 32px"},{color:"rgb(40, 170, 110)",pos:"55% 100%",size:"85px 26px"},{color:"rgb(120, 210, 70)",pos:"93.9% 0%",size:"74px 32px"},{color:"rgb(35, 145, 100)",pos:"100% 27.1%",size:"26px 42px"},{color:"rgb(60, 195, 140)",pos:"100% 27.1%",size:"52px 48px"}],spike:{primary:"rgb(46, 160, 90)",secondary:"rgba(30, 190, 120,, 0.98)"},spikeLt:{primary:"rgb(33, 115, 65)",secondary:"rgb(22, 137, 86)"}},candy:{border:[{color:"rgb(240, 70, 170)",pos:"33% -7.4%",size:"70px 40px"},{color:"rgb(255, 90, 140)",pos:"12% -5%",size:"60px 35px"},{color:"rgb(215, 60, 200)",pos:"2.1% 68.3%",size:"40px 70px"},{color:"rgb(255, 110, 180)",pos:"2.1% 68.3%",size:"20px 35px"},{color:"rgb(200, 80, 240)",pos:"74.4% 100%",size:"180px 32px"},{color:"rgb(250, 60, 150)",pos:"55% 100%",size:"85px 26px"},{color:"rgb(230, 120, 220)",pos:"93.9% 0%",size:"74px 32px"},{color:"rgb(245, 85, 165)",pos:"100% 27.1%",size:"26px 42px"},{color:"rgb(210, 70, 230)",pos:"100% 27.1%",size:"52px 48px"}],spike:{primary:"rgb(240, 70, 170)",secondary:"rgba(255, 90, 140,, 0.98)"},spikeLt:{primary:"rgb(173, 50, 122)",secondary:"rgb(184, 65, 101)"}},ice:{border:[{color:"rgb(90, 200, 240)",pos:"33% -7.4%",size:"70px 40px"},{color:"rgb(60, 175, 230)",pos:"12% -5%",size:"60px 35px"},{color:"rgb(130, 220, 250)",pos:"2.1% 68.3%",size:"40px 70px"},{color:"rgb(70, 190, 215)",pos:"2.1% 68.3%",size:"20px 35px"},{color:"rgb(110, 210, 255)",pos:"74.4% 100%",size:"180px 32px"},{color:"rgb(50, 165, 220)",pos:"55% 100%",size:"85px 26px"},{color:"rgb(150, 230, 250)",pos:"93.9% 0%",size:"74px 32px"},{color:"rgb(85, 195, 235)",pos:"100% 27.1%",size:"26px 42px"},{color:"rgb(65, 180, 245)",pos:"100% 27.1%",size:"52px 48px"}],spike:{primary:"rgb(90, 200, 240)",secondary:"rgba(60, 175, 230,, 0.98)"},spikeLt:{primary:"rgb(65, 144, 173)",secondary:"rgb(43, 126, 166)"}},gold:{border:[{color:"rgb(240, 190, 60)",pos:"33% -7.4%",size:"70px 40px"},{color:"rgb(255, 210, 90)",pos:"12% -5%",size:"60px 35px"},{color:"rgb(225, 165, 40)",pos:"2.1% 68.3%",size:"40px 70px"},{color:"rgb(250, 200, 70)",pos:"2.1% 68.3%",size:"20px 35px"},{color:"rgb(255, 225, 120)",pos:"74.4% 100%",size:"180px 32px"},{color:"rgb(230, 175, 50)",pos:"55% 100%",size:"85px 26px"},{color:"rgb(245, 205, 85)",pos:"93.9% 0%",size:"74px 32px"},{color:"rgb(215, 155, 35)",pos:"100% 27.1%",size:"26px 42px"},{color:"rgb(255, 215, 100)",pos:"100% 27.1%",size:"52px 48px"}],spike:{primary:"rgb(240, 190, 60)",secondary:"rgba(255, 210, 90,, 0.98)"},spikeLt:{primary:"rgb(173, 137, 43)",secondary:"rgb(184, 151, 65)"}}},YC={colorful:{border:[{color:"rgb(50, 200, 80)",pos:"2% 68%",size:"9px 18px"},{color:"rgb(30, 185, 170)",pos:"2% 68%",size:"4px 8px"},{color:"rgb(255, 120, 40)",pos:"72% -3%",size:"59px 9px"},{color:"rgb(100, 70, 255)",pos:"74% 100%",size:"42px 7px"},{color:"rgb(240, 50, 180)",pos:"100% 27%",size:"10px 17px"},{color:"rgb(180, 40, 240)",pos:"100% 27%",size:"10px 18px"},{color:"rgb(40, 140, 255)",pos:"100% 27%",size:"5px 10px"},{color:"rgb(255, 50, 100)",pos:"100% 27%",size:"11px 12px"}],inner:[{color:"rgba(50, 200, 80, 0.5)",pos:"2% 68%",size:"9px 18px"},{color:"rgba(30, 185, 170, 0.45)",pos:"2% 68%",size:"4px 8px"},{color:"rgba(255, 120, 40, 0.35)",pos:"72% -3%",size:"59px 9px"},{color:"rgba(100, 70, 255, 0.35)",pos:"74% 100%",size:"42px 7px"},{color:"rgba(240, 50, 180, 0.3)",pos:"100% 27%",size:"10px 17px"},{color:"rgba(180, 40, 240, 0.4)",pos:"100% 27%",size:"10px 18px"},{color:"rgba(40, 140, 255, 0.3)",pos:"100% 27%",size:"5px 10px"},{color:"rgba(255, 50, 100, 0.3)",pos:"100% 27%",size:"11px 12px"}]},mono:{border:[{color:"rgb(160, 160, 160)",pos:"2% 68%",size:"9px 18px"},{color:"rgb(140, 140, 140)",pos:"2% 68%",size:"4px 8px"},{color:"rgb(180, 180, 180)",pos:"72% -3%",size:"59px 9px"},{color:"rgb(150, 150, 150)",pos:"74% 100%",size:"42px 7px"},{color:"rgb(170, 170, 170)",pos:"100% 27%",size:"10px 17px"},{color:"rgb(155, 155, 155)",pos:"100% 27%",size:"10px 18px"},{color:"rgb(145, 145, 145)",pos:"100% 27%",size:"5px 10px"},{color:"rgb(165, 165, 165)",pos:"100% 27%",size:"11px 12px"}],inner:[{color:"rgba(160, 160, 160, 0.25)",pos:"2% 68%",size:"9px 18px"},{color:"rgba(140, 140, 140, 0.22)",pos:"2% 68%",size:"4px 8px"},{color:"rgba(180, 180, 180, 0.17)",pos:"72% -3%",size:"59px 9px"},{color:"rgba(150, 150, 150, 0.17)",pos:"74% 100%",size:"42px 7px"},{color:"rgba(170, 170, 170, 0.15)",pos:"100% 27%",size:"10px 17px"},{color:"rgba(155, 155, 155, 0.20)",pos:"100% 27%",size:"10px 18px"},{color:"rgba(145, 145, 145, 0.15)",pos:"100% 27%",size:"5px 10px"},{color:"rgba(165, 165, 165, 0.15)",pos:"100% 27%",size:"11px 12px"}]},ocean:{border:[{color:"rgb(60, 140, 200)",pos:"2% 68%",size:"9px 18px"},{color:"rgb(50, 120, 180)",pos:"2% 68%",size:"4px 8px"},{color:"rgb(100, 80, 220)",pos:"72% -3%",size:"59px 9px"},{color:"rgb(80, 100, 255)",pos:"74% 100%",size:"42px 7px"},{color:"rgb(120, 70, 240)",pos:"100% 27%",size:"10px 17px"},{color:"rgb(90, 80, 220)",pos:"100% 27%",size:"10px 18px"},{color:"rgb(70, 110, 255)",pos:"100% 27%",size:"5px 10px"},{color:"rgb(110, 90, 230)",pos:"100% 27%",size:"11px 12px"}],inner:[{color:"rgba(60, 140, 200, 0.5)",pos:"2% 68%",size:"9px 18px"},{color:"rgba(50, 120, 180, 0.45)",pos:"2% 68%",size:"4px 8px"},{color:"rgba(100, 80, 220, 0.35)",pos:"72% -3%",size:"59px 9px"},{color:"rgba(80, 100, 255, 0.35)",pos:"74% 100%",size:"42px 7px"},{color:"rgba(120, 70, 240, 0.3)",pos:"100% 27%",size:"10px 17px"},{color:"rgba(90, 80, 220, 0.4)",pos:"100% 27%",size:"10px 18px"},{color:"rgba(70, 110, 255, 0.3)",pos:"100% 27%",size:"5px 10px"},{color:"rgba(110, 90, 230, 0.3)",pos:"100% 27%",size:"11px 12px"}]},sunset:{border:[{color:"rgb(255, 180, 50)",pos:"2% 68%",size:"9px 18px"},{color:"rgb(255, 150, 40)",pos:"2% 68%",size:"4px 8px"},{color:"rgb(255, 80, 60)",pos:"72% -3%",size:"59px 9px"},{color:"rgb(255, 100, 80)",pos:"74% 100%",size:"42px 7px"},{color:"rgb(255, 60, 80)",pos:"100% 27%",size:"10px 17px"},{color:"rgb(255, 120, 60)",pos:"100% 27%",size:"10px 18px"},{color:"rgb(255, 200, 50)",pos:"100% 27%",size:"5px 10px"},{color:"rgb(255, 90, 70)",pos:"100% 27%",size:"11px 12px"}],inner:[{color:"rgba(255, 180, 50, 0.5)",pos:"2% 68%",size:"9px 18px"},{color:"rgba(255, 150, 40, 0.45)",pos:"2% 68%",size:"4px 8px"},{color:"rgba(255, 80, 60, 0.35)",pos:"72% -3%",size:"59px 9px"},{color:"rgba(255, 100, 80, 0.35)",pos:"74% 100%",size:"42px 7px"},{color:"rgba(255, 60, 80, 0.3)",pos:"100% 27%",size:"10px 17px"},{color:"rgba(255, 120, 60, 0.4)",pos:"100% 27%",size:"10px 18px"},{color:"rgba(255, 200, 50, 0.3)",pos:"100% 27%",size:"5px 10px"},{color:"rgba(255, 90, 70, 0.3)",pos:"100% 27%",size:"11px 12px"}]},forest:{border:[{color:"rgb(46, 160, 90)",pos:"2% 68%",size:"9px 18px"},{color:"rgb(30, 190, 120)",pos:"2% 68%",size:"4px 8px"},{color:"rgb(70, 180, 70)",pos:"72% -3%",size:"59px 9px"},{color:"rgb(20, 150, 130)",pos:"74% 100%",size:"42px 7px"},{color:"rgb(90, 200, 80)",pos:"100% 27%",size:"10px 17px"},{color:"rgb(40, 170, 110)",pos:"100% 27%",size:"10px 18px"},{color:"rgb(120, 210, 70)",pos:"100% 27%",size:"5px 10px"},{color:"rgb(35, 145, 100)",pos:"100% 27%",size:"11px 12px"}],inner:[{color:"rgba(60, 195, 140,, 0.5)",pos:"2% 68%",size:"9px 18px"},{color:"rgba(46, 160, 90,, 0.45)",pos:"2% 68%",size:"4px 8px"},{color:"rgba(30, 190, 120,, 0.35)",pos:"72% -3%",size:"59px 9px"},{color:"rgba(70, 180, 70,, 0.35)",pos:"74% 100%",size:"42px 7px"},{color:"rgba(20, 150, 130,, 0.3)",pos:"100% 27%",size:"10px 17px"},{color:"rgba(90, 200, 80,, 0.4)",pos:"100% 27%",size:"10px 18px"},{color:"rgba(40, 170, 110,, 0.3)",pos:"100% 27%",size:"5px 10px"},{color:"rgba(120, 210, 70,, 0.3)",pos:"100% 27%",size:"11px 12px"}]},candy:{border:[{color:"rgb(240, 70, 170)",pos:"2% 68%",size:"9px 18px"},{color:"rgb(255, 90, 140)",pos:"2% 68%",size:"4px 8px"},{color:"rgb(215, 60, 200)",pos:"72% -3%",size:"59px 9px"},{color:"rgb(255, 110, 180)",pos:"74% 100%",size:"42px 7px"},{color:"rgb(200, 80, 240)",pos:"100% 27%",size:"10px 17px"},{color:"rgb(250, 60, 150)",pos:"100% 27%",size:"10px 18px"},{color:"rgb(230, 120, 220)",pos:"100% 27%",size:"5px 10px"},{color:"rgb(245, 85, 165)",pos:"100% 27%",size:"11px 12px"}],inner:[{color:"rgba(210, 70, 230,, 0.5)",pos:"2% 68%",size:"9px 18px"},{color:"rgba(240, 70, 170,, 0.45)",pos:"2% 68%",size:"4px 8px"},{color:"rgba(255, 90, 140,, 0.35)",pos:"72% -3%",size:"59px 9px"},{color:"rgba(215, 60, 200,, 0.35)",pos:"74% 100%",size:"42px 7px"},{color:"rgba(255, 110, 180,, 0.3)",pos:"100% 27%",size:"10px 17px"},{color:"rgba(200, 80, 240,, 0.4)",pos:"100% 27%",size:"10px 18px"},{color:"rgba(250, 60, 150,, 0.3)",pos:"100% 27%",size:"5px 10px"},{color:"rgba(230, 120, 220,, 0.3)",pos:"100% 27%",size:"11px 12px"}]},ice:{border:[{color:"rgb(90, 200, 240)",pos:"2% 68%",size:"9px 18px"},{color:"rgb(60, 175, 230)",pos:"2% 68%",size:"4px 8px"},{color:"rgb(130, 220, 250)",pos:"72% -3%",size:"59px 9px"},{color:"rgb(70, 190, 215)",pos:"74% 100%",size:"42px 7px"},{color:"rgb(110, 210, 255)",pos:"100% 27%",size:"10px 17px"},{color:"rgb(50, 165, 220)",pos:"100% 27%",size:"10px 18px"},{color:"rgb(150, 230, 250)",pos:"100% 27%",size:"5px 10px"},{color:"rgb(85, 195, 235)",pos:"100% 27%",size:"11px 12px"}],inner:[{color:"rgba(65, 180, 245,, 0.5)",pos:"2% 68%",size:"9px 18px"},{color:"rgba(90, 200, 240,, 0.45)",pos:"2% 68%",size:"4px 8px"},{color:"rgba(60, 175, 230,, 0.35)",pos:"72% -3%",size:"59px 9px"},{color:"rgba(130, 220, 250,, 0.35)",pos:"74% 100%",size:"42px 7px"},{color:"rgba(70, 190, 215,, 0.3)",pos:"100% 27%",size:"10px 17px"},{color:"rgba(110, 210, 255,, 0.4)",pos:"100% 27%",size:"10px 18px"},{color:"rgba(50, 165, 220,, 0.3)",pos:"100% 27%",size:"5px 10px"},{color:"rgba(150, 230, 250,, 0.3)",pos:"100% 27%",size:"11px 12px"}]},gold:{border:[{color:"rgb(240, 190, 60)",pos:"2% 68%",size:"9px 18px"},{color:"rgb(255, 210, 90)",pos:"2% 68%",size:"4px 8px"},{color:"rgb(225, 165, 40)",pos:"72% -3%",size:"59px 9px"},{color:"rgb(250, 200, 70)",pos:"74% 100%",size:"42px 7px"},{color:"rgb(255, 225, 120)",pos:"100% 27%",size:"10px 17px"},{color:"rgb(230, 175, 50)",pos:"100% 27%",size:"10px 18px"},{color:"rgb(245, 205, 85)",pos:"100% 27%",size:"5px 10px"},{color:"rgb(215, 155, 35)",pos:"100% 27%",size:"11px 12px"}],inner:[{color:"rgba(255, 215, 100,, 0.5)",pos:"2% 68%",size:"9px 18px"},{color:"rgba(240, 190, 60,, 0.45)",pos:"2% 68%",size:"4px 8px"},{color:"rgba(255, 210, 90,, 0.35)",pos:"72% -3%",size:"59px 9px"},{color:"rgba(225, 165, 40,, 0.35)",pos:"74% 100%",size:"42px 7px"},{color:"rgba(250, 200, 70,, 0.3)",pos:"100% 27%",size:"10px 17px"},{color:"rgba(255, 225, 120,, 0.4)",pos:"100% 27%",size:"10px 18px"},{color:"rgba(230, 175, 50,, 0.3)",pos:"100% 27%",size:"5px 10px"},{color:"rgba(245, 205, 85,, 0.3)",pos:"100% 27%",size:"11px 12px"}]}};function s9(t){return YC[t].border.map(n=>`radial-gradient(ellipse ${n.size} at ${n.pos}, ${n.color}, transparent)`).join(`,
    `)}function l9(t){return YC[t].inner.map(n=>`radial-gradient(ellipse ${n.size} at ${n.pos}, ${n.color}, transparent)`).join(`,
    `)}function c9(t){return Zo[t].border.map(n=>`radial-gradient(ellipse ${n.size} at ${n.pos}, ${n.color}, transparent)`).join(`,
    `)}function u9(t){const n=Zo[t],r=t==="mono"?.225:.45;return n.border.map(o=>{const l=o.color.replace("rgb(","rgba(").replace(")",`, ${r})`);return`radial-gradient(ellipse ${o.size.split(" ").map(c=>{const u=parseInt(c);return`${Math.round(u*.9)}px`}).join(" ")} at ${o.pos}, ${l}, transparent)`}).join(`,
    `)}function f9(t,n){const r=Zo[t];return n?r.spike:r.spikeLt}const d9={colorful:{dark:[{color:"rgb(255, 50, 100)",sizeW:36,sizeH:36,offsetX:0,offsetY:2},{color:"rgb(40, 180, 220)",sizeW:30,sizeH:32,offsetX:39,offsetY:0},{color:"rgb(50, 200, 80)",sizeW:33,sizeH:28,offsetX:-36,offsetY:2},{color:"rgb(180, 40, 240)",sizeW:29,sizeH:34,offsetX:-54,offsetY:0},{color:"rgb(255, 160, 30)",sizeW:27,sizeH:30,offsetX:51,offsetY:-1},{color:"rgb(100, 70, 255)",sizeW:36,sizeH:24,offsetX:21,offsetY:1},{color:"rgb(40, 140, 255)",sizeW:30,sizeH:22,offsetX:-21,offsetY:0},{color:"rgb(240, 50, 180)",sizeW:25,sizeH:28,offsetX:66,offsetY:1},{color:"rgb(30, 185, 170)",sizeW:23,sizeH:30,offsetX:-66,offsetY:-1}],light:[{color:"rgb(255, 50, 100)",sizeW:45,sizeH:36,offsetX:0,offsetY:2},{color:"rgb(40, 140, 255)",sizeW:35,sizeH:32,offsetX:65,offsetY:0},{color:"rgb(50, 200, 80)",sizeW:40,sizeH:28,offsetX:-60,offsetY:2},{color:"rgb(180, 40, 240)",sizeW:35,sizeH:34,offsetX:-90,offsetY:0},{color:"rgb(30, 185, 170)",sizeW:38,sizeH:30,offsetX:85,offsetY:-1},{color:"rgb(100, 70, 255)",sizeW:50,sizeH:24,offsetX:35,offsetY:1},{color:"rgb(40, 140, 255)",sizeW:40,sizeH:22,offsetX:-35,offsetY:0},{color:"rgb(255, 120, 40)",sizeW:35,sizeH:28,offsetX:110,offsetY:1},{color:"rgb(240, 50, 180)",sizeW:30,sizeH:30,offsetX:-110,offsetY:-1}]},mono:{dark:[{color:"rgb(200, 200, 200)",sizeW:36,sizeH:36,offsetX:0,offsetY:2},{color:"rgb(170, 170, 170)",sizeW:30,sizeH:32,offsetX:39,offsetY:0},{color:"rgb(155, 155, 155)",sizeW:33,sizeH:28,offsetX:-36,offsetY:2},{color:"rgb(185, 185, 185)",sizeW:29,sizeH:34,offsetX:-54,offsetY:0},{color:"rgb(165, 165, 165)",sizeW:27,sizeH:30,offsetX:51,offsetY:-1},{color:"rgb(180, 180, 180)",sizeW:36,sizeH:24,offsetX:21,offsetY:1},{color:"rgb(160, 160, 160)",sizeW:30,sizeH:22,offsetX:-21,offsetY:0},{color:"rgb(175, 175, 175)",sizeW:25,sizeH:28,offsetX:66,offsetY:1},{color:"rgb(190, 190, 190)",sizeW:23,sizeH:30,offsetX:-66,offsetY:-1}],light:[{color:"rgb(100, 100, 100)",sizeW:45,sizeH:36,offsetX:0,offsetY:2},{color:"rgb(80, 80, 80)",sizeW:35,sizeH:32,offsetX:65,offsetY:0},{color:"rgb(90, 90, 90)",sizeW:40,sizeH:28,offsetX:-60,offsetY:2},{color:"rgb(70, 70, 70)",sizeW:35,sizeH:34,offsetX:-90,offsetY:0},{color:"rgb(85, 85, 85)",sizeW:38,sizeH:30,offsetX:85,offsetY:-1},{color:"rgb(95, 95, 95)",sizeW:50,sizeH:24,offsetX:35,offsetY:1},{color:"rgb(75, 75, 75)",sizeW:40,sizeH:22,offsetX:-35,offsetY:0},{color:"rgb(105, 105, 105)",sizeW:35,sizeH:28,offsetX:110,offsetY:1},{color:"rgb(65, 65, 65)",sizeW:30,sizeH:30,offsetX:-110,offsetY:-1}]},ocean:{dark:[{color:"rgb(100, 80, 220)",sizeW:36,sizeH:36,offsetX:0,offsetY:2},{color:"rgb(60, 120, 255)",sizeW:30,sizeH:32,offsetX:39,offsetY:0},{color:"rgb(80, 100, 200)",sizeW:33,sizeH:28,offsetX:-36,offsetY:2},{color:"rgb(130, 70, 255)",sizeW:29,sizeH:34,offsetX:-54,offsetY:0},{color:"rgb(70, 130, 255)",sizeW:27,sizeH:30,offsetX:51,offsetY:-1},{color:"rgb(120, 80, 255)",sizeW:36,sizeH:24,offsetX:21,offsetY:1},{color:"rgb(90, 110, 230)",sizeW:30,sizeH:22,offsetX:-21,offsetY:0},{color:"rgb(110, 90, 240)",sizeW:25,sizeH:28,offsetX:66,offsetY:1},{color:"rgb(140, 100, 255)",sizeW:23,sizeH:30,offsetX:-66,offsetY:-1}],light:[{color:"rgb(80, 60, 200)",sizeW:45,sizeH:36,offsetX:0,offsetY:2},{color:"rgb(50, 100, 220)",sizeW:35,sizeH:32,offsetX:65,offsetY:0},{color:"rgb(70, 90, 190)",sizeW:40,sizeH:28,offsetX:-60,offsetY:2},{color:"rgb(110, 60, 220)",sizeW:35,sizeH:34,offsetX:-90,offsetY:0},{color:"rgb(60, 110, 230)",sizeW:38,sizeH:30,offsetX:85,offsetY:-1},{color:"rgb(100, 70, 240)",sizeW:50,sizeH:24,offsetX:35,offsetY:1},{color:"rgb(80, 100, 210)",sizeW:40,sizeH:22,offsetX:-35,offsetY:0},{color:"rgb(90, 80, 225)",sizeW:35,sizeH:28,offsetX:110,offsetY:1},{color:"rgb(120, 90, 245)",sizeW:30,sizeH:30,offsetX:-110,offsetY:-1}]},sunset:{dark:[{color:"rgb(255, 100, 60)",sizeW:36,sizeH:36,offsetX:0,offsetY:2},{color:"rgb(255, 180, 50)",sizeW:30,sizeH:32,offsetX:39,offsetY:0},{color:"rgb(255, 140, 70)",sizeW:33,sizeH:28,offsetX:-36,offsetY:2},{color:"rgb(255, 80, 80)",sizeW:29,sizeH:34,offsetX:-54,offsetY:0},{color:"rgb(255, 200, 60)",sizeW:27,sizeH:30,offsetX:51,offsetY:-1},{color:"rgb(255, 120, 50)",sizeW:36,sizeH:24,offsetX:21,offsetY:1},{color:"rgb(255, 160, 80)",sizeW:30,sizeH:22,offsetX:-21,offsetY:0},{color:"rgb(255, 90, 60)",sizeW:25,sizeH:28,offsetX:66,offsetY:1},{color:"rgb(255, 70, 70)",sizeW:23,sizeH:30,offsetX:-66,offsetY:-1}],light:[{color:"rgb(220, 80, 40)",sizeW:45,sizeH:36,offsetX:0,offsetY:2},{color:"rgb(230, 150, 30)",sizeW:35,sizeH:32,offsetX:65,offsetY:0},{color:"rgb(210, 110, 50)",sizeW:40,sizeH:28,offsetX:-60,offsetY:2},{color:"rgb(200, 60, 60)",sizeW:35,sizeH:34,offsetX:-90,offsetY:0},{color:"rgb(220, 170, 40)",sizeW:38,sizeH:30,offsetX:85,offsetY:-1},{color:"rgb(210, 100, 30)",sizeW:50,sizeH:24,offsetX:35,offsetY:1},{color:"rgb(230, 130, 60)",sizeW:40,sizeH:22,offsetX:-35,offsetY:0},{color:"rgb(190, 70, 50)",sizeW:35,sizeH:28,offsetX:110,offsetY:1},{color:"rgb(180, 50, 50)",sizeW:30,sizeH:30,offsetX:-110,offsetY:-1}]},forest:{dark:[{color:"rgb(46, 160, 90)",sizeW:36,sizeH:36,offsetX:0,offsetY:2},{color:"rgb(30, 190, 120)",sizeW:30,sizeH:32,offsetX:39,offsetY:0},{color:"rgb(70, 180, 70)",sizeW:33,sizeH:28,offsetX:-36,offsetY:2},{color:"rgb(20, 150, 130)",sizeW:29,sizeH:34,offsetX:-54,offsetY:0},{color:"rgb(90, 200, 80)",sizeW:27,sizeH:30,offsetX:51,offsetY:-1},{color:"rgb(40, 170, 110)",sizeW:36,sizeH:24,offsetX:21,offsetY:1},{color:"rgb(120, 210, 70)",sizeW:30,sizeH:22,offsetX:-21,offsetY:0},{color:"rgb(35, 145, 100)",sizeW:25,sizeH:28,offsetX:66,offsetY:1},{color:"rgb(60, 195, 140)",sizeW:23,sizeH:30,offsetX:-66,offsetY:-1}],light:[{color:"rgb(33, 115, 65)",sizeW:45,sizeH:36,offsetX:0,offsetY:2},{color:"rgb(22, 137, 86)",sizeW:35,sizeH:32,offsetX:65,offsetY:0},{color:"rgb(50, 130, 50)",sizeW:40,sizeH:28,offsetX:-60,offsetY:2},{color:"rgb(14, 108, 94)",sizeW:35,sizeH:34,offsetX:-90,offsetY:0},{color:"rgb(65, 144, 58)",sizeW:38,sizeH:30,offsetX:85,offsetY:-1},{color:"rgb(29, 122, 79)",sizeW:50,sizeH:24,offsetX:35,offsetY:1},{color:"rgb(86, 151, 50)",sizeW:40,sizeH:22,offsetX:-35,offsetY:0},{color:"rgb(25, 104, 72)",sizeW:35,sizeH:28,offsetX:110,offsetY:1},{color:"rgb(43, 140, 101)",sizeW:30,sizeH:30,offsetX:-110,offsetY:-1}]},candy:{dark:[{color:"rgb(240, 70, 170)",sizeW:36,sizeH:36,offsetX:0,offsetY:2},{color:"rgb(255, 90, 140)",sizeW:30,sizeH:32,offsetX:39,offsetY:0},{color:"rgb(215, 60, 200)",sizeW:33,sizeH:28,offsetX:-36,offsetY:2},{color:"rgb(255, 110, 180)",sizeW:29,sizeH:34,offsetX:-54,offsetY:0},{color:"rgb(200, 80, 240)",sizeW:27,sizeH:30,offsetX:51,offsetY:-1},{color:"rgb(250, 60, 150)",sizeW:36,sizeH:24,offsetX:21,offsetY:1},{color:"rgb(230, 120, 220)",sizeW:30,sizeH:22,offsetX:-21,offsetY:0},{color:"rgb(245, 85, 165)",sizeW:25,sizeH:28,offsetX:66,offsetY:1},{color:"rgb(210, 70, 230)",sizeW:23,sizeH:30,offsetX:-66,offsetY:-1}],light:[{color:"rgb(173, 50, 122)",sizeW:45,sizeH:36,offsetX:0,offsetY:2},{color:"rgb(184, 65, 101)",sizeW:35,sizeH:32,offsetX:65,offsetY:0},{color:"rgb(155, 43, 144)",sizeW:40,sizeH:28,offsetX:-60,offsetY:2},{color:"rgb(184, 79, 130)",sizeW:35,sizeH:34,offsetX:-90,offsetY:0},{color:"rgb(144, 58, 173)",sizeW:38,sizeH:30,offsetX:85,offsetY:-1},{color:"rgb(180, 43, 108)",sizeW:50,sizeH:24,offsetX:35,offsetY:1},{color:"rgb(166, 86, 158)",sizeW:40,sizeH:22,offsetX:-35,offsetY:0},{color:"rgb(176, 61, 119)",sizeW:35,sizeH:28,offsetX:110,offsetY:1},{color:"rgb(151, 50, 166)",sizeW:30,sizeH:30,offsetX:-110,offsetY:-1}]},ice:{dark:[{color:"rgb(90, 200, 240)",sizeW:36,sizeH:36,offsetX:0,offsetY:2},{color:"rgb(60, 175, 230)",sizeW:30,sizeH:32,offsetX:39,offsetY:0},{color:"rgb(130, 220, 250)",sizeW:33,sizeH:28,offsetX:-36,offsetY:2},{color:"rgb(70, 190, 215)",sizeW:29,sizeH:34,offsetX:-54,offsetY:0},{color:"rgb(110, 210, 255)",sizeW:27,sizeH:30,offsetX:51,offsetY:-1},{color:"rgb(50, 165, 220)",sizeW:36,sizeH:24,offsetX:21,offsetY:1},{color:"rgb(150, 230, 250)",sizeW:30,sizeH:22,offsetX:-21,offsetY:0},{color:"rgb(85, 195, 235)",sizeW:25,sizeH:28,offsetX:66,offsetY:1},{color:"rgb(65, 180, 245)",sizeW:23,sizeH:30,offsetX:-66,offsetY:-1}],light:[{color:"rgb(65, 144, 173)",sizeW:45,sizeH:36,offsetX:0,offsetY:2},{color:"rgb(43, 126, 166)",sizeW:35,sizeH:32,offsetX:65,offsetY:0},{color:"rgb(94, 158, 180)",sizeW:40,sizeH:28,offsetX:-60,offsetY:2},{color:"rgb(50, 137, 155)",sizeW:35,sizeH:34,offsetX:-90,offsetY:0},{color:"rgb(79, 151, 184)",sizeW:38,sizeH:30,offsetX:85,offsetY:-1},{color:"rgb(36, 119, 158)",sizeW:50,sizeH:24,offsetX:35,offsetY:1},{color:"rgb(108, 166, 180)",sizeW:40,sizeH:22,offsetX:-35,offsetY:0},{color:"rgb(61, 140, 169)",sizeW:35,sizeH:28,offsetX:110,offsetY:1},{color:"rgb(47, 130, 176)",sizeW:30,sizeH:30,offsetX:-110,offsetY:-1}]},gold:{dark:[{color:"rgb(240, 190, 60)",sizeW:36,sizeH:36,offsetX:0,offsetY:2},{color:"rgb(255, 210, 90)",sizeW:30,sizeH:32,offsetX:39,offsetY:0},{color:"rgb(225, 165, 40)",sizeW:33,sizeH:28,offsetX:-36,offsetY:2},{color:"rgb(250, 200, 70)",sizeW:29,sizeH:34,offsetX:-54,offsetY:0},{color:"rgb(255, 225, 120)",sizeW:27,sizeH:30,offsetX:51,offsetY:-1},{color:"rgb(230, 175, 50)",sizeW:36,sizeH:24,offsetX:21,offsetY:1},{color:"rgb(245, 205, 85)",sizeW:30,sizeH:22,offsetX:-21,offsetY:0},{color:"rgb(215, 155, 35)",sizeW:25,sizeH:28,offsetX:66,offsetY:1},{color:"rgb(255, 215, 100)",sizeW:23,sizeH:30,offsetX:-66,offsetY:-1}],light:[{color:"rgb(173, 137, 43)",sizeW:45,sizeH:36,offsetX:0,offsetY:2},{color:"rgb(184, 151, 65)",sizeW:35,sizeH:32,offsetX:65,offsetY:0},{color:"rgb(162, 119, 29)",sizeW:40,sizeH:28,offsetX:-60,offsetY:2},{color:"rgb(180, 144, 50)",sizeW:35,sizeH:34,offsetX:-90,offsetY:0},{color:"rgb(184, 162, 86)",sizeW:38,sizeH:30,offsetX:85,offsetY:-1},{color:"rgb(166, 126, 36)",sizeW:50,sizeH:24,offsetX:35,offsetY:1},{color:"rgb(176, 148, 61)",sizeW:40,sizeH:22,offsetX:-35,offsetY:0},{color:"rgb(155, 112, 25)",sizeW:35,sizeH:28,offsetX:110,offsetY:1},{color:"rgb(184, 155, 72)",sizeW:30,sizeH:30,offsetX:-110,offsetY:-1}]}};function p9(t,n,r){return d9[t][n?"dark":"light"].map(o=>{const l=o.offsetX===0?"":o.offsetX>0?` + ${o.offsetX}px`:` - ${Math.abs(o.offsetX)}px`,c=o.offsetY===0?"":o.offsetY>0?` + ${o.offsetY}px`:` - ${Math.abs(o.offsetY)}px`;return`radial-gradient(ellipse calc(${o.sizeW}px * var(--beam-w-${r})) calc(${o.sizeH}px * var(--beam-h-${r})) at calc(var(--beam-x-${r}) * 100%${l}) calc(100%${c}), ${o.color}, transparent)`}).join(`,
       `)}const h9={colorful:[{color:"rgba(255, 50, 100, 0.48)",sizeW:33,sizeH:30,offsetX:0,offsetY:0},{color:"rgba(40, 180, 220, 0.42)",sizeW:24,sizeH:26,offsetX:39,offsetY:-3},{color:"rgba(50, 200, 80, 0.48)",sizeW:27,sizeH:24,offsetX:-36,offsetY:0},{color:"rgba(180, 40, 240, 0.42)",sizeW:23,sizeH:28,offsetX:-54,offsetY:-2},{color:"rgba(255, 160, 30, 0.50)",sizeW:24,sizeH:24,offsetX:51,offsetY:-1},{color:"rgba(100, 70, 255, 0.45)",sizeW:30,sizeH:20,offsetX:21,offsetY:0},{color:"rgba(40, 140, 255, 0.40)",sizeW:25,sizeH:18,offsetX:-21,offsetY:-2},{color:"rgba(240, 50, 180, 0.45)",sizeW:21,sizeH:24,offsetX:66,offsetY:0},{color:"rgba(30, 185, 170, 0.52)",sizeW:18,sizeH:26,offsetX:-66,offsetY:-1}],mono:[{color:"rgba(200, 200, 200, 0.48)",sizeW:33,sizeH:30,offsetX:0,offsetY:0},{color:"rgba(170, 170, 170, 0.42)",sizeW:24,sizeH:26,offsetX:39,offsetY:-3},{color:"rgba(155, 155, 155, 0.48)",sizeW:27,sizeH:24,offsetX:-36,offsetY:0},{color:"rgba(185, 185, 185, 0.42)",sizeW:23,sizeH:28,offsetX:-54,offsetY:-2},{color:"rgba(165, 165, 165, 0.50)",sizeW:24,sizeH:24,offsetX:51,offsetY:-1},{color:"rgba(180, 180, 180, 0.45)",sizeW:30,sizeH:20,offsetX:21,offsetY:0},{color:"rgba(160, 160, 160, 0.40)",sizeW:25,sizeH:18,offsetX:-21,offsetY:-2},{color:"rgba(175, 175, 175, 0.45)",sizeW:21,sizeH:24,offsetX:66,offsetY:0},{color:"rgba(190, 190, 190, 0.52)",sizeW:18,sizeH:26,offsetX:-66,offsetY:-1}],ocean:[{color:"rgba(100, 80, 220, 0.48)",sizeW:33,sizeH:30,offsetX:0,offsetY:0},{color:"rgba(60, 120, 255, 0.42)",sizeW:24,sizeH:26,offsetX:39,offsetY:-3},{color:"rgba(80, 100, 200, 0.48)",sizeW:27,sizeH:24,offsetX:-36,offsetY:0},{color:"rgba(130, 70, 255, 0.42)",sizeW:23,sizeH:28,offsetX:-54,offsetY:-2},{color:"rgba(70, 130, 255, 0.50)",sizeW:24,sizeH:24,offsetX:51,offsetY:-1},{color:"rgba(120, 80, 255, 0.45)",sizeW:30,sizeH:20,offsetX:21,offsetY:0},{color:"rgba(90, 110, 230, 0.40)",sizeW:25,sizeH:18,offsetX:-21,offsetY:-2},{color:"rgba(110, 90, 240, 0.45)",sizeW:21,sizeH:24,offsetX:66,offsetY:0},{color:"rgba(140, 100, 255, 0.52)",sizeW:18,sizeH:26,offsetX:-66,offsetY:-1}],sunset:[{color:"rgba(255, 100, 60, 0.48)",sizeW:33,sizeH:30,offsetX:0,offsetY:0},{color:"rgba(255, 180, 50, 0.42)",sizeW:24,sizeH:26,offsetX:39,offsetY:-3},{color:"rgba(255, 140, 70, 0.48)",sizeW:27,sizeH:24,offsetX:-36,offsetY:0},{color:"rgba(255, 80, 80, 0.42)",sizeW:23,sizeH:28,offsetX:-54,offsetY:-2},{color:"rgba(255, 200, 60, 0.50)",sizeW:24,sizeH:24,offsetX:51,offsetY:-1},{color:"rgba(255, 120, 50, 0.45)",sizeW:30,sizeH:20,offsetX:21,offsetY:0},{color:"rgba(255, 160, 80, 0.40)",sizeW:25,sizeH:18,offsetX:-21,offsetY:-2},{color:"rgba(255, 90, 60, 0.45)",sizeW:21,sizeH:24,offsetX:66,offsetY:0},{color:"rgba(255, 70, 70, 0.52)",sizeW:18,sizeH:26,offsetX:-66,offsetY:-1}],forest:[{color:"rgba(46, 160, 90,, 0.48)",sizeW:33,sizeH:30,offsetX:0,offsetY:0},{color:"rgba(30, 190, 120,, 0.42)",sizeW:24,sizeH:26,offsetX:39,offsetY:-3},{color:"rgba(70, 180, 70,, 0.48)",sizeW:27,sizeH:24,offsetX:-36,offsetY:0},{color:"rgba(20, 150, 130,, 0.42)",sizeW:23,sizeH:28,offsetX:-54,offsetY:-2},{color:"rgba(90, 200, 80,, 0.50)",sizeW:24,sizeH:24,offsetX:51,offsetY:-1},{color:"rgba(40, 170, 110,, 0.45)",sizeW:30,sizeH:20,offsetX:21,offsetY:0},{color:"rgba(120, 210, 70,, 0.40)",sizeW:25,sizeH:18,offsetX:-21,offsetY:-2},{color:"rgba(35, 145, 100,, 0.45)",sizeW:21,sizeH:24,offsetX:66,offsetY:0},{color:"rgba(60, 195, 140,, 0.52)",sizeW:18,sizeH:26,offsetX:-66,offsetY:-1}],candy:[{color:"rgba(240, 70, 170,, 0.48)",sizeW:33,sizeH:30,offsetX:0,offsetY:0},{color:"rgba(255, 90, 140,, 0.42)",sizeW:24,sizeH:26,offsetX:39,offsetY:-3},{color:"rgba(215, 60, 200,, 0.48)",sizeW:27,sizeH:24,offsetX:-36,offsetY:0},{color:"rgba(255, 110, 180,, 0.42)",sizeW:23,sizeH:28,offsetX:-54,offsetY:-2},{color:"rgba(200, 80, 240,, 0.50)",sizeW:24,sizeH:24,offsetX:51,offsetY:-1},{color:"rgba(250, 60, 150,, 0.45)",sizeW:30,sizeH:20,offsetX:21,offsetY:0},{color:"rgba(230, 120, 220,, 0.40)",sizeW:25,sizeH:18,offsetX:-21,offsetY:-2},{color:"rgba(245, 85, 165,, 0.45)",sizeW:21,sizeH:24,offsetX:66,offsetY:0},{color:"rgba(210, 70, 230,, 0.52)",sizeW:18,sizeH:26,offsetX:-66,offsetY:-1}],ice:[{color:"rgba(90, 200, 240,, 0.48)",sizeW:33,sizeH:30,offsetX:0,offsetY:0},{color:"rgba(60, 175, 230,, 0.42)",sizeW:24,sizeH:26,offsetX:39,offsetY:-3},{color:"rgba(130, 220, 250,, 0.48)",sizeW:27,sizeH:24,offsetX:-36,offsetY:0},{color:"rgba(70, 190, 215,, 0.42)",sizeW:23,sizeH:28,offsetX:-54,offsetY:-2},{color:"rgba(110, 210, 255,, 0.50)",sizeW:24,sizeH:24,offsetX:51,offsetY:-1},{color:"rgba(50, 165, 220,, 0.45)",sizeW:30,sizeH:20,offsetX:21,offsetY:0},{color:"rgba(150, 230, 250,, 0.40)",sizeW:25,sizeH:18,offsetX:-21,offsetY:-2},{color:"rgba(85, 195, 235,, 0.45)",sizeW:21,sizeH:24,offsetX:66,offsetY:0},{color:"rgba(65, 180, 245,, 0.52)",sizeW:18,sizeH:26,offsetX:-66,offsetY:-1}],gold:[{color:"rgba(240, 190, 60,, 0.48)",sizeW:33,sizeH:30,offsetX:0,offsetY:0},{color:"rgba(255, 210, 90,, 0.42)",sizeW:24,sizeH:26,offsetX:39,offsetY:-3},{color:"rgba(225, 165, 40,, 0.48)",sizeW:27,sizeH:24,offsetX:-36,offsetY:0},{color:"rgba(250, 200, 70,, 0.42)",sizeW:23,sizeH:28,offsetX:-54,offsetY:-2},{color:"rgba(255, 225, 120,, 0.50)",sizeW:24,sizeH:24,offsetX:51,offsetY:-1},{color:"rgba(230, 175, 50,, 0.45)",sizeW:30,sizeH:20,offsetX:21,offsetY:0},{color:"rgba(245, 205, 85,, 0.40)",sizeW:25,sizeH:18,offsetX:-21,offsetY:-2},{color:"rgba(215, 155, 35,, 0.45)",sizeW:21,sizeH:24,offsetX:66,offsetY:0},{color:"rgba(255, 215, 100,, 0.52)",sizeW:18,sizeH:26,offsetX:-66,offsetY:-1}]};function m9(t,n){return h9[t].map(r=>{const o=r.offsetX===0?"":r.offsetX>0?` + ${r.offsetX}px`:` - ${Math.abs(r.offsetX)}px`,l=r.offsetY===0?"":` - ${Math.abs(r.offsetY)}px`;return`radial-gradient(ellipse calc(${r.sizeW}px * var(--beam-w-${n})) calc(${r.sizeH}px * var(--beam-h-${n})) at calc(var(--beam-x-${n}) * 100%${o}) calc(100%${l}), ${r.color}, transparent)`}).join(`,
    `)}const g9={colorful:{dark:{spikes:[{color1:"rgb(100, 70, 255)",color2:"rgba(100, 70, 255, 1)"},{color1:"rgba(255, 170, 40, 0.59)",color2:"rgba(255, 170, 40, 0.29)"},{color1:"rgb(50, 200, 100)",color2:"rgba(50, 200, 100, 1)"},{color1:"rgba(200, 50, 240, 0.91)",color2:"rgba(200, 50, 240, 0.45)"},{color1:"rgb(40, 140, 255)",color2:"rgba(40, 140, 255, 1)"}]},light:{spikes:[{color1:"rgb(80, 50, 200)",color2:"rgba(80, 50, 200, 0.8)"},{color1:"rgba(210, 130, 0, 0.7)",color2:"rgba(210, 130, 0, 0.46)"},{color1:"rgb(30, 160, 70)",color2:"rgba(30, 160, 70, 0.82)"},{color1:"rgb(160, 30, 190)",color2:"rgba(160, 30, 190, 0.7)"},{color1:"rgb(30, 100, 200)",color2:"rgba(30, 100, 200, 0.78)"}]}},mono:{dark:{spikes:[{color1:"rgb(200, 200, 200)",color2:"rgba(200, 200, 200, 1)"},{color1:"rgba(180, 180, 180, 0.59)",color2:"rgba(180, 180, 180, 0.29)"},{color1:"rgb(190, 190, 190)",color2:"rgba(190, 190, 190, 1)"},{color1:"rgba(170, 170, 170, 0.91)",color2:"rgba(170, 170, 170, 0.45)"},{color1:"rgb(185, 185, 185)",color2:"rgba(185, 185, 185, 1)"}]},light:{spikes:[{color1:"rgb(80, 80, 80)",color2:"rgba(80, 80, 80, 0.8)"},{color1:"rgba(100, 100, 100, 0.7)",color2:"rgba(100, 100, 100, 0.46)"},{color1:"rgb(70, 70, 70)",color2:"rgba(70, 70, 70, 0.82)"},{color1:"rgb(90, 90, 90)",color2:"rgba(90, 90, 90, 0.7)"},{color1:"rgb(85, 85, 85)",color2:"rgba(85, 85, 85, 0.78)"}]}},ocean:{dark:{spikes:[{color1:"rgb(100, 80, 255)",color2:"rgb(100, 80, 255)"},{color1:"rgba(80, 130, 220, 0.59)",color2:"rgba(80, 130, 220, 0.29)"},{color1:"rgb(60, 100, 255)",color2:"rgb(60, 100, 255)"},{color1:"rgba(90, 120, 200, 0.91)",color2:"rgba(90, 120, 200, 0.45)"},{color1:"rgb(120, 90, 255)",color2:"rgb(120, 90, 255)"}]},light:{spikes:[{color1:"rgb(50, 40, 180)",color2:"rgba(50, 40, 180, 0.8)"},{color1:"rgba(40, 80, 200, 0.7)",color2:"rgba(40, 80, 200, 0.46)"},{color1:"rgb(30, 50, 190)",color2:"rgba(30, 50, 190, 0.82)"},{color1:"rgb(60, 90, 180)",color2:"rgba(60, 90, 180, 0.7)"},{color1:"rgb(70, 60, 200)",color2:"rgba(70, 60, 200, 0.78)"}]}},sunset:{dark:{spikes:[{color1:"rgb(255, 100, 80)",color2:"rgb(255, 100, 80)"},{color1:"rgba(255, 150, 80, 0.59)",color2:"rgba(255, 150, 80, 0.29)"},{color1:"rgb(255, 80, 60)",color2:"rgb(255, 80, 60)"},{color1:"rgba(255, 120, 50, 0.91)",color2:"rgba(255, 120, 50, 0.45)"},{color1:"rgb(255, 140, 70)",color2:"rgb(255, 140, 70)"}]},light:{spikes:[{color1:"rgb(200, 60, 30)",color2:"rgba(200, 60, 30, 0.8)"},{color1:"rgba(220, 100, 20, 0.7)",color2:"rgba(220, 100, 20, 0.46)"},{color1:"rgb(180, 40, 20)",color2:"rgba(180, 40, 20, 0.82)"},{color1:"rgb(210, 80, 10)",color2:"rgba(210, 80, 10, 0.7)"},{color1:"rgb(190, 70, 30)",color2:"rgba(190, 70, 30, 0.78)"}]}},forest:{dark:{spikes:[{color1:"rgb(46, 160, 90)",color2:"rgb(30, 190, 120)"},{color1:"rgba(70, 180, 70,, 0.59)",color2:"rgba(20, 150, 130,, 0.29)"},{color1:"rgb(90, 200, 80)",color2:"rgb(40, 170, 110)"},{color1:"rgba(120, 210, 70,, 0.91)",color2:"rgba(35, 145, 100,, 0.45)"},{color1:"rgb(60, 195, 140)",color2:"rgb(46, 160, 90)"}]},light:{spikes:[{color1:"rgb(33, 115, 65)",color2:"rgba(22, 137, 86,, 0.8)"},{color1:"rgba(50, 130, 50,, 0.7)",color2:"rgba(14, 108, 94,, 0.46)"},{color1:"rgb(65, 144, 58)",color2:"rgba(29, 122, 79,, 0.82)"},{color1:"rgb(86, 151, 50)",color2:"rgba(25, 104, 72,, 0.7)"},{color1:"rgb(43, 140, 101)",color2:"rgba(33, 115, 65,, 0.78)"}]}},candy:{dark:{spikes:[{color1:"rgb(240, 70, 170)",color2:"rgb(255, 90, 140)"},{color1:"rgba(215, 60, 200,, 0.59)",color2:"rgba(255, 110, 180,, 0.29)"},{color1:"rgb(200, 80, 240)",color2:"rgb(250, 60, 150)"},{color1:"rgba(230, 120, 220,, 0.91)",color2:"rgba(245, 85, 165,, 0.45)"},{color1:"rgb(210, 70, 230)",color2:"rgb(240, 70, 170)"}]},light:{spikes:[{color1:"rgb(173, 50, 122)",color2:"rgba(184, 65, 101,, 0.8)"},{color1:"rgba(155, 43, 144,, 0.7)",color2:"rgba(184, 79, 130,, 0.46)"},{color1:"rgb(144, 58, 173)",color2:"rgba(180, 43, 108,, 0.82)"},{color1:"rgb(166, 86, 158)",color2:"rgba(176, 61, 119,, 0.7)"},{color1:"rgb(151, 50, 166)",color2:"rgba(173, 50, 122,, 0.78)"}]}},ice:{dark:{spikes:[{color1:"rgb(90, 200, 240)",color2:"rgb(60, 175, 230)"},{color1:"rgba(130, 220, 250,, 0.59)",color2:"rgba(70, 190, 215,, 0.29)"},{color1:"rgb(110, 210, 255)",color2:"rgb(50, 165, 220)"},{color1:"rgba(150, 230, 250,, 0.91)",color2:"rgba(85, 195, 235,, 0.45)"},{color1:"rgb(65, 180, 245)",color2:"rgb(90, 200, 240)"}]},light:{spikes:[{color1:"rgb(65, 144, 173)",color2:"rgba(43, 126, 166,, 0.8)"},{color1:"rgba(94, 158, 180,, 0.7)",color2:"rgba(50, 137, 155,, 0.46)"},{color1:"rgb(79, 151, 184)",color2:"rgba(36, 119, 158,, 0.82)"},{color1:"rgb(108, 166, 180)",color2:"rgba(61, 140, 169,, 0.7)"},{color1:"rgb(47, 130, 176)",color2:"rgba(65, 144, 173,, 0.78)"}]}},gold:{dark:{spikes:[{color1:"rgb(240, 190, 60)",color2:"rgb(255, 210, 90)"},{color1:"rgba(225, 165, 40,, 0.59)",color2:"rgba(250, 200, 70,, 0.29)"},{color1:"rgb(255, 225, 120)",color2:"rgb(230, 175, 50)"},{color1:"rgba(245, 205, 85,, 0.91)",color2:"rgba(215, 155, 35,, 0.45)"},{color1:"rgb(255, 215, 100)",color2:"rgb(240, 190, 60)"}]},light:{spikes:[{color1:"rgb(173, 137, 43)",color2:"rgba(184, 151, 65,, 0.8)"},{color1:"rgba(162, 119, 29,, 0.7)",color2:"rgba(180, 144, 50,, 0.46)"},{color1:"rgb(184, 162, 86)",color2:"rgba(166, 126, 36,, 0.82)"},{color1:"rgb(176, 148, 61)",color2:"rgba(155, 112, 25,, 0.7)"},{color1:"rgb(184, 155, 72)",color2:"rgba(173, 137, 43,, 0.78)"}]}}};function Of(t,n){const r=t.match(/^rgba\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*[\d.]+\s*\)$/);if(r)return`rgba(${r[1]}, ${r[2]}, ${r[3]}, ${n})`;const o=t.match(/^rgb\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*\)$/);return o?`rgba(${o[1]}, ${o[2]}, ${o[3]}, ${n})`:t}function Oo(t,n){const r=t.match(/^rgba\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*\)$/);if(r)return`rgba(${r[1]}, ${r[2]}, ${r[3]}, ${(parseFloat(r[4])*n).toFixed(2)})`;const o=t.match(/^rgb\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*\)$/);return o?`rgba(${o[1]}, ${o[2]}, ${o[3]}, ${n.toFixed(2)})`:t}function v9(t,n,r){const o=f9(t,n),l=g9[t][n?"dark":"light"],c=t==="mono",u=c?.14:1,d=c?Oo(o.primary,.14):o.primary,m=c?Oo(o.primary,.09):o.primary,v=c?Oo(o.secondary,.12):o.secondary,b=c?Of(o.secondary,.06):Of(o.secondary,.49),g=l.spikes.map(Y=>c?{color1:Oo(Y.color1,u),color2:Oo(Y.color2,u*.7)}:Y),x=c?"12px":"0.8px",S=c?"14px":"2px",C=c?"12px":"1.2px",z=c?"10px":"0.6px",E=c?"42px":"92px",T=c?"38px":"72px",A=c?"40px":"85px",R=c?"32px":"60px",M=c?"12px":"1px",N=c?"rgba(255, 255, 255, 0.5)":"rgba(255, 255, 255, 1)",D=c?"rgba(255, 255, 255, 0.45)":"rgba(255, 255, 255, 0.9)",k=c?"rgba(255, 255, 255, 0.25)":"rgba(255, 255, 255, 0.5)",_=c?"rgba(255, 255, 255, 0.15)":"rgba(255, 255, 255, 0.3)",L=c?"rgba(255, 255, 255, 0.06)":"rgba(255, 255, 255, 0.12)",I=c?"rgba(255, 255, 255, 0.015)":"rgba(255, 255, 255, 0.03)";if(n)return`radial-gradient(ellipse calc(${x} * var(--beam-spike-${r}) * var(--beam-spike-mul, 1)) calc(${E} * var(--beam-h-${r}) * var(--beam-spike-mul, 1)) at 8% calc(100% - 2px), ${d}, ${m} 30%, transparent 88%),
       radial-gradient(ellipse calc(10px * var(--beam-spike2-${r}) * var(--beam-spike-mul, 1)) calc(35px * var(--beam-h-${r}) * var(--beam-spike-mul, 1)) at 22% calc(100% - 4px), ${v}, ${b} 50%, transparent 95%),
       radial-gradient(ellipse calc(${S} * (2 - var(--beam-spike-${r})) * var(--beam-spike-mul, 1)) calc(${T} * var(--beam-h-${r}) * var(--beam-spike-mul, 1)) at 36% calc(100% - 3px), ${g[0].color1}, ${g[0].color2} 40%, transparent 90%),
       radial-gradient(ellipse calc(14px * var(--beam-spike2-${r}) * var(--beam-spike-mul, 1)) calc(28px * var(--beam-h-${r}) * var(--beam-spike-mul, 1)) at 50% calc(100% - 2px), ${g[1].color1}, ${g[1].color2} 55%, transparent 96%),
       radial-gradient(ellipse calc(${C} * (2 - var(--beam-spike2-${r})) * var(--beam-spike-mul, 1)) calc(${A} * var(--beam-h-${r}) * var(--beam-spike-mul, 1)) at 64% calc(100% - 4px), ${g[2].color1}, ${g[2].color2} 35%, transparent 89%),
       radial-gradient(ellipse calc(7px * var(--beam-spike-${r}) * var(--beam-spike-mul, 1)) calc(45px * var(--beam-h-${r}) * var(--beam-spike-mul, 1)) at 78% calc(100% - 2px), ${g[3].color1}, ${g[3].color2} 48%, transparent 94%),
       radial-gradient(ellipse calc(${z} * (2 - var(--beam-spike-${r})) * var(--beam-spike-mul, 1)) calc(${R} * var(--beam-h-${r}) * var(--beam-spike-mul, 1)) at 92% calc(100% - 3px), ${g[4].color1}, ${g[4].color2} 42%, transparent 91%),
       radial-gradient(ellipse calc(21px * var(--beam-spike-${r})) calc(15px * var(--beam-spike2-${r})) at calc(var(--beam-x-${r}) * 100%) calc(100% + 1px), ${N} 0%, ${D} 20%, ${k} 50%, transparent 100%),
       radial-gradient(ellipse calc(42px * var(--beam-w-${r})) calc(40px * var(--beam-h-${r})) at calc(var(--beam-x-${r}) * 100%) 100%, ${_} 0%, ${L} 25%, ${I} 55%, transparent 80%)`;{const Y=c?Oo(o.primary,.11):Of(o.primary,.85),U=c?Oo(o.secondary,.09):Of(o.secondary,.7);return`radial-gradient(ellipse calc(${x} * var(--beam-spike-${r}) * var(--beam-spike-mul, 1)) calc(${E} * var(--beam-h-${r}) * var(--beam-spike-mul, 1)) at 8% calc(100% - 2px), ${d}, ${Y} 30%, transparent 88%),
       radial-gradient(ellipse calc(10px * var(--beam-spike2-${r}) * var(--beam-spike-mul, 1)) calc(35px * var(--beam-h-${r}) * var(--beam-spike-mul, 1)) at 22% calc(100% - 4px), ${v}, ${U} 50%, transparent 95%),
       radial-gradient(ellipse calc(${S} * (2 - var(--beam-spike-${r})) * var(--beam-spike-mul, 1)) calc(${T} * var(--beam-h-${r}) * var(--beam-spike-mul, 1)) at 36% calc(100% - 3px), ${g[0].color1}, ${g[0].color2} 40%, transparent 90%),
       radial-gradient(ellipse calc(14px * var(--beam-spike2-${r}) * var(--beam-spike-mul, 1)) calc(28px * var(--beam-h-${r}) * var(--beam-spike-mul, 1)) at 50% calc(100% - 2px), ${g[1].color1}, ${g[1].color2} 55%, transparent 96%),
       radial-gradient(ellipse calc(${C} * (2 - var(--beam-spike2-${r})) * var(--beam-spike-mul, 1)) calc(${A} * var(--beam-h-${r}) * var(--beam-spike-mul, 1)) at 64% calc(100% - 4px), ${g[2].color1}, ${g[2].color2} 35%, transparent 89%),
       radial-gradient(ellipse calc(7px * var(--beam-spike-${r}) * var(--beam-spike-mul, 1)) calc(45px * var(--beam-h-${r}) * var(--beam-spike-mul, 1)) at 78% calc(100% - 2px), ${g[3].color1}, ${g[3].color2} 48%, transparent 94%),
       radial-gradient(ellipse calc(${M} * (2 - var(--beam-spike-${r})) * var(--beam-spike-mul, 1)) calc(${R} * var(--beam-h-${r}) * var(--beam-spike-mul, 1)) at 92% calc(100% - 3px), ${g[4].color1}, ${g[4].color2} 42%, transparent 91%),
       radial-gradient(ellipse calc(50px * var(--beam-w-${r})) calc(32px * var(--beam-h-${r})) at calc(var(--beam-x-${r}) * 100%) calc(100%), rgba(0, 0, 0, 0.5) 0%, rgba(0, 0, 0, 0.18) 30%, rgba(0, 0, 0, 0.03) 60%, transparent 85%)`}}const XC=[{region:1,quad:"tl"},{region:2,quad:"tl"},{region:3,quad:"bl"},{region:1,quad:"bl"},{region:2,quad:"br"},{region:3,quad:"br"},{region:1,quad:"tr"},{region:2,quad:"tr"},{region:3,quad:"tr"}],b9=[[65,35],[55,30],[35,65],[15,30],[173,28],[80,22],[69,28],[22,38],[47,44]],x9=[{ci:0,region:1,quad:"tl",w:84,h:48},{ci:1,region:2,quad:"tl",w:72,h:42},{ci:2,region:3,quad:"bl",w:48,h:84},{ci:4,region:2,quad:"br",w:216,h:38},{ci:5,region:3,quad:"br",w:102,h:31},{ci:6,region:1,quad:"tr",w:89,h:38},{ci:8,region:3,quad:"tr",w:62,h:58}],I5=[{ci:0,region:1,quad:"tl",w:80,h:19,x:"27%",y:"0%"},{ci:6,region:2,quad:"tr",w:74,h:11,x:"73%",y:"-1%"},{ci:7,region:3,quad:"tr",w:15,h:44,x:"100%",y:"33%"},{ci:8,region:1,quad:"br",w:19,h:38,x:"101%",y:"72%"},{ci:4,region:2,quad:"br",w:84,h:13,x:"67%",y:"100%"},{ci:1,region:3,quad:"bl",w:60,h:21,x:"24%",y:"101%"},{ci:2,region:1,quad:"bl",w:17,h:40,x:"0%",y:"60%"},{ci:3,region:2,quad:"tl",w:13,h:32,x:"-1%",y:"28%"}],y9=[{ci:0,region:1,quad:"tl",w:110,h:30,x:"27%",y:"3%"},{ci:6,region:2,quad:"tr",w:100,h:20,x:"73%",y:"1%"},{ci:7,region:3,quad:"tr",w:26,h:62,x:"100%",y:"33%"},{ci:8,region:1,quad:"br",w:30,h:56,x:"101%",y:"72%"},{ci:4,region:2,quad:"br",w:120,h:22,x:"67%",y:"99%"},{ci:1,region:3,quad:"bl",w:88,h:32,x:"24%",y:"99%"},{ci:2,region:1,quad:"bl",w:28,h:58,x:"0%",y:"60%"}];function w9(t,n,r){const o=t.match(/^rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)$/);return`rgba(${o?`${o[1]}, ${o[2]}, ${o[3]}`:"255, 255, 255"}, var(--bop-${n}-${r}))`}function T1(t,n,r,o,l,c,u,d){return`radial-gradient(ellipse calc(${n}px * var(--bw${o}-${d}) * var(--pulse-glow-sx, 1) * var(--pulse-glow-boost, 1)) calc(${r}px * var(--bh${o}-${d}) * var(--bgh-${d}) * var(--pulse-glow-sy, 1) * var(--pulse-glow-boost, 1)) at calc(${c} + var(--bx${o}-${d})) calc(${u} + var(--by${o}-${d})), ${w9(t,l,d)}, transparent)`}function S9(t,n){return Zo[t].border.map((r,o)=>{const{region:l,quad:c}=XC[o],[u,d]=r.pos.split(" "),[m,v]=r.size.split(" ").map(parseFloat);return T1(r.color,m,v,l,c,u,d,n)}).join(`,
    `)}function C9(t,n,r){const o=Zo[t].border.map((d,m)=>{const{region:v,quad:b}=XC[m],[g,x]=d.pos.split(" "),[S,C]=b9[m];return T1(d.color,S,C,v,b,g,x,n)}),l=r?"255, 255, 255":"0, 0, 0",c=r?.18:.08,u=[["0%","0%","tl"],["100%","0%","tr"],["0%","100%","bl"],["100%","100%","br"]].map(([d,m,v])=>`radial-gradient(ellipse 60px 60px at ${d} ${m}, rgba(${l}, calc(${c} * var(--bop-${v}-${n}))), transparent 70%)`);return[...o,...u].join(`,
    `)}function H5(t,n,r){const o=Zo[n].border;return t.map(l=>{const c=o[l.ci],[u,d]=c.pos.split(" ");return T1(c.color,l.w,l.h,l.region,l.quad,l.x??u,l.y??d,r)}).join(`,
    `)}function FC(t,n,r){const o=Zo[n].border,l=+r.toFixed(3);return t.map(c=>{const u=o[c.ci],[d,m]=u.pos.split(" "),v=c.x??d,b=c.y??m,g=u.color.match(/^rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)$/),x=g?`${g[1]}, ${g[2]}, ${g[3]}`:"255, 255, 255";return`radial-gradient(ellipse calc(${c.w}px * var(--pulse-glow-sx, 1) * var(--pulse-glow-boost, 1)) calc(${c.h}px * var(--pulse-glow-sy, 1) * var(--pulse-glow-boost, 1)) at ${v} ${b}, rgba(${x}, ${l}), transparent)`}).join(`,
    `)}function Zc(t){return`
[data-beam="${t}"][data-paused],
[data-beam="${t}"][data-paused]::after,
[data-beam="${t}"][data-paused]::before,
[data-beam="${t}"][data-paused] [data-beam-bloom] {
  animation-play-state: paused !important;
}`}function GC(t){const n=["bw1","bh1","bw2","bh2","bw3","bh3","bgh","bop-tl","bop-tr","bop-bl","bop-br"],r=["bx1","by1","bx2","by2","bx3","by3"],o=n.map(c=>`@property --${c}-${t} {
  syntax: "<number>";
  initial-value: 1;
  inherits: true;
}`).join(`

`),l=r.map(c=>`@property --${c}-${t} {
  syntax: "<length>";
  initial-value: 0px;
  inherits: true;
}`).join(`

`);return`${o}

${l}

@property --beam-opacity-${t} {
  syntax: "<number>";
  initial-value: 0;
  inherits: true;
}

@property --beam-hue-${t} {
  syntax: "<angle>";
  initial-value: 0deg;
  inherits: true;
}`}function E1(t,n,r){const o=n==="dark",l=r/2.3;return t==="pulse-inner"?{sp:.28,dr:o?33:40,op:o?.48:.45,gh:o?.34:.22,bs:(o?1.9:2.6)*l,ss:(o?2.6:4.6)*l,ghs:(o?2.4:5.5)*l,huePeriod:16}:{sp:o?.28:.36,dr:o?14:19,op:o?.46:0,gh:o?.16:.58,bs:(o?2.3:3.7)*l,ss:(o?6.4:4.6)*l,ghs:(o?2.4:3.8)*l,huePeriod:14}}function T9(t,n){const{sp:r,dr:o,op:l,gh:c,bs:u,ss:d,ghs:m}=n;return[{prop:`--bw1-${t}`,a:1-r,b:1+r*1.1,period:d*.9,delay:0,unit:""},{prop:`--bh1-${t}`,a:1+r*.9,b:1-r*.85,period:d*1.26,delay:0,unit:""},{prop:`--bx1-${t}`,a:-o,b:o*.9,period:u*1.6,delay:0,unit:"px"},{prop:`--by1-${t}`,a:o*.55,b:-o*.7,period:u*1.6,delay:0,unit:"px"},{prop:`--bw2-${t}`,a:1+r,b:1-r*.85,period:d*1.1,delay:0,unit:""},{prop:`--bh2-${t}`,a:1-r*.8,b:1+r*1.05,period:d*.81,delay:0,unit:""},{prop:`--bx2-${t}`,a:o*.8,b:-o*.9,period:u*1.88,delay:0,unit:"px"},{prop:`--by2-${t}`,a:-o,b:o*.65,period:u*1.88,delay:0,unit:"px"},{prop:`--bw3-${t}`,a:1-r*.6,b:1+r*1.15,period:d*.98,delay:0,unit:""},{prop:`--bh3-${t}`,a:1+r*.75,b:1-r,period:d*1.4,delay:0,unit:""},{prop:`--bx3-${t}`,a:-o*.6,b:o,period:u*1.45,delay:0,unit:"px"},{prop:`--by3-${t}`,a:-o*.85,b:o*.45,period:u*1.45,delay:0,unit:"px"},{prop:`--bgh-${t}`,a:1-c,b:1+c,period:m,delay:0,unit:""},{prop:`--bop-tl-${t}`,a:1-l,b:1,period:u,delay:0,unit:""},{prop:`--bop-tr-${t}`,a:1-l,b:1,period:u*1.32,delay:u*.28,unit:""},{prop:`--bop-bl-${t}`,a:1-l,b:1,period:u*.84,delay:u*.55,unit:""},{prop:`--bop-br-${t}`,a:1-l,b:1,period:u*1.58,delay:u*.83,unit:""}]}function E9(t,n,r,o,l,c){if(t!=="pulse-inner"&&t!=="pulse-outside")return null;const u=E1(t,n,r);return{oscillators:T9(c,u),hue:l?null:{prop:`--beam-hue-${c}`,range:360,period:u.huePeriod,continuous:!0}}}function hd(t,n,r){return`  animation: ${n}-${t} ${r}s ease forwards;`}function Lr(t,n=1){return Math.max(.5,Math.round(t*n*100)/100)}function z9(t){const{size:n}=t;return n==="line"?N9(t):n==="sm"?M9(t):n==="pulse-inner"?A9(t):n==="pulse-outside"?j9(t):R9(t)}function M9(t){const{id:n,borderRadius:r,borderWidth:o,duration:l,strokeOpacity:c,innerOpacity:u,bloomOpacity:d,innerShadow:m,colorVariant:v,staticColors:b,brightness:g,saturation:x,hueRange:S,theme:C,glowSize:z=1}=t,E=Math.max(0,r-o),T=v==="mono"?.5:1,A=c*T,R=u*T,M=d*T,N=b?"":`animation: beam-hue-shift-${n} 12s ease-in-out infinite;`,D=b?"":`
@keyframes beam-hue-shift-${n} {
  0% { filter: hue-rotate(calc(var(--beam-hue-base, 0deg) - ${S}deg)) brightness(${g.toFixed(2)}) saturate(${x.toFixed(2)}); }
  50% { filter: hue-rotate(calc(var(--beam-hue-base, 0deg) + ${S}deg)) brightness(${g.toFixed(2)}) saturate(${x.toFixed(2)}); }
  100% { filter: hue-rotate(calc(var(--beam-hue-base, 0deg) - ${S}deg)) brightness(${g.toFixed(2)}) saturate(${x.toFixed(2)}); }
}`,k=C==="dark",_=k?`conic-gradient(
        from var(--beam-angle-${n}),
        transparent 0%, transparent 54%,
        rgba(255, 255, 255, 0.1) 57%,
        rgba(255, 255, 255, 0.3) 60%,
        rgba(255, 255, 255, 0.6) 63%,
        rgba(255, 255, 255, 0.75) 66%,
        rgba(255, 255, 255, 0.6) 69%,
        rgba(255, 255, 255, 0.3) 72%,
        rgba(255, 255, 255, 0.1) 75%,
        transparent 78%, transparent 100%
      )`:`conic-gradient(
        from var(--beam-angle-${n}),
        transparent 0%, transparent 54%,
        rgba(0, 0, 0, 0.08) 57%,
        rgba(0, 0, 0, 0.2) 60%,
        rgba(0, 0, 0, 0.4) 63%,
        rgba(0, 0, 0, 0.55) 66%,
        rgba(0, 0, 0, 0.4) 69%,
        rgba(0, 0, 0, 0.2) 72%,
        rgba(0, 0, 0, 0.08) 75%,
        transparent 78%, transparent 100%
      )`,L=s9(v),I=l9(v),Y=k?`conic-gradient(
        from var(--beam-angle-${n}),
        transparent 0%, transparent 58%,
        rgba(255, 255, 255, 0.03) 62%,
        rgba(255, 255, 255, 0.08) 65%,
        rgba(255, 255, 255, 0.2) 67%,
        rgba(255, 255, 255, 0.45) 69%,
        rgba(255, 255, 255, 0.85) 70%,
        rgba(255, 255, 255, 0.85) 70.5%,
        rgba(255, 255, 255, 0.45) 71.5%,
        rgba(255, 255, 255, 0.2) 73%,
        rgba(255, 255, 255, 0.08) 75%,
        rgba(255, 255, 255, 0.03) 78%,
        transparent 82%
      )`:`conic-gradient(
        from var(--beam-angle-${n}),
        transparent 0%, transparent 58%,
        rgba(0, 0, 0, 0.02) 62%,
        rgba(0, 0, 0, 0.08) 65%,
        rgba(0, 0, 0, 0.2) 67%,
        rgba(0, 0, 0, 0.4) 69%,
        rgba(0, 0, 0, 0.6) 70%,
        rgba(0, 0, 0, 0.6) 70.5%,
        rgba(0, 0, 0, 0.4) 71.5%,
        rgba(0, 0, 0, 0.2) 73%,
        rgba(0, 0, 0, 0.08) 75%,
        rgba(0, 0, 0, 0.02) 78%,
        transparent 82%
      )`,U=`conic-gradient(
    from var(--beam-angle-${n}),
    transparent 0%, transparent 22%,
    rgba(255, 255, 255, 0.12) 28%, rgba(255, 255, 255, 0.4) 36%,
    white 46%, white 82%,
    rgba(255, 255, 255, 0.4) 88%, rgba(255, 255, 255, 0.12) 94%,
    transparent 97%, transparent 100%
  )`;return`
@property --beam-angle-${n} {
  syntax: "<angle>";
  initial-value: 0deg;
  inherits: true;
}

@property --beam-opacity-${n} {
  syntax: "<number>";
  initial-value: 0;
  inherits: true;
}

[data-beam="${n}"] {
  position: relative;
  border-radius: ${r}px;
  overflow: hidden;
}

[data-beam="${n}"][data-active] {
  animation:
    beam-spin-${n} ${l}s linear infinite,
    beam-fade-in-${n} 0.6s ease forwards;
}

[data-beam="${n}"][data-fading] {
  animation:
    beam-spin-${n} ${l}s linear infinite,
    beam-fade-out-${n} 0.5s ease forwards;
}

[data-beam="${n}"][data-active]::after,
[data-beam="${n}"][data-fading]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${E}px;
  padding: ${o}px;
  clip-path: inset(0 round ${r}px);
  background: ${_},${L};
  -webkit-mask:
    conic-gradient(
      from var(--beam-angle-${n}),
      transparent 0%, transparent 30%,
      rgba(255, 255, 255, 0.1) 36%, rgba(255, 255, 255, 0.35) 44%,
      white 52%, white 80%,
      rgba(255, 255, 255, 0.35) 86%, rgba(255, 255, 255, 0.1) 92%,
      transparent 95%, transparent 100%
    ),
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  -webkit-mask-composite: source-in, xor;
  mask:
    conic-gradient(
      from var(--beam-angle-${n}),
      transparent 0%, transparent 30%,
      rgba(255, 255, 255, 0.1) 36%, rgba(255, 255, 255, 0.35) 44%,
      white 52%, white 80%,
      rgba(255, 255, 255, 0.35) 86%, rgba(255, 255, 255, 0.1) 92%,
      transparent 95%, transparent 100%
    ),
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  mask-composite: intersect, exclude;
  pointer-events: none;
  z-index: 2;
  opacity: calc(var(--beam-opacity-${n}) * ${A.toFixed(2)} * var(--beam-stroke-opacity, 1) * var(--beam-strength, 1));
  ${N}
}

[data-beam="${n}"][data-active]::before,
[data-beam="${n}"][data-fading]::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${r}px;
  clip-path: inset(0 round ${r}px);
  background: ${I};
  box-shadow: inset 0 0 5px 1px ${m};
  -webkit-mask-image: ${U};
  -webkit-mask-composite: source-over;
  mask-image: ${U};
  mask-composite: add;
  pointer-events: none;
  z-index: 1;
  opacity: calc(var(--beam-opacity-${n}) * ${R.toFixed(2)} * var(--beam-inner-opacity, 1) * var(--beam-strength, 1));
  ${N}
}

[data-beam="${n}"] [data-beam-bloom] {
  display: none;
  position: absolute;
  inset: 0;
  border-radius: ${E}px;
  clip-path: inset(0 round ${r}px);
  background: ${Y};
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  padding: ${o}px;
  filter: blur(${Lr(8,z)}px) brightness(${g.toFixed(2)}) saturate(${x.toFixed(2)});
  pointer-events: none;
  z-index: 3;
  opacity: 0;
}

[data-beam="${n}"][data-active] [data-beam-bloom],
[data-beam="${n}"][data-fading] [data-beam-bloom] {
  display: block;
  opacity: calc(var(--beam-opacity-${n}) * ${M.toFixed(2)} * var(--beam-bloom-opacity, 1) * var(--beam-strength, 1));
}

@keyframes beam-spin-${n} {
  to { --beam-angle-${n}: 360deg; }
}

@keyframes beam-fade-in-${n} {
  to { --beam-opacity-${n}: 1; }
}

@keyframes beam-fade-out-${n} {
  from { --beam-opacity-${n}: 1; }
  to { --beam-opacity-${n}: 0; }
}
${D}
${Zc(n)}
`}function R9(t){const{id:n,borderRadius:r,borderWidth:o,duration:l,strokeOpacity:c,innerOpacity:u,bloomOpacity:d,innerShadow:m,colorVariant:v,staticColors:b,brightness:g,saturation:x,hueRange:S,theme:C,glowSize:z=1}=t,E=Math.max(0,r-o),T=v==="mono"?.5:1,A=c*T,R=u*T,M=d*T,N=b?"":`animation: beam-hue-shift-${n} 12s ease-in-out infinite;`,D=b?"":`
@keyframes beam-hue-shift-${n} {
  0% { filter: hue-rotate(calc(var(--beam-hue-base, 0deg) - ${S}deg)) brightness(${g.toFixed(2)}) saturate(${x.toFixed(2)}); }
  50% { filter: hue-rotate(calc(var(--beam-hue-base, 0deg) + ${S}deg)) brightness(${g.toFixed(2)}) saturate(${x.toFixed(2)}); }
  100% { filter: hue-rotate(calc(var(--beam-hue-base, 0deg) - ${S}deg)) brightness(${g.toFixed(2)}) saturate(${x.toFixed(2)}); }
}`,k=C==="dark",_=k?`conic-gradient(
        from var(--beam-angle-${n}),
        transparent 0%, transparent 54%,
        rgba(255, 255, 255, 0.1) 57%,
        rgba(255, 255, 255, 0.3) 60%,
        rgba(255, 255, 255, 0.6) 63%,
        rgba(255, 255, 255, 0.75) 66%,
        rgba(255, 255, 255, 0.6) 69%,
        rgba(255, 255, 255, 0.3) 72%,
        rgba(255, 255, 255, 0.1) 75%,
        transparent 78%, transparent 100%
      )`:`conic-gradient(
        from var(--beam-angle-${n}),
        transparent 0%, transparent 54%,
        rgba(0, 0, 0, 0.08) 57%,
        rgba(0, 0, 0, 0.2) 60%,
        rgba(0, 0, 0, 0.4) 63%,
        rgba(0, 0, 0, 0.55) 66%,
        rgba(0, 0, 0, 0.4) 69%,
        rgba(0, 0, 0, 0.2) 72%,
        rgba(0, 0, 0, 0.08) 75%,
        transparent 78%, transparent 100%
      )`,L=c9(v),I=u9(v),Y=k?`conic-gradient(
        from var(--beam-angle-${n}),
        transparent 0%, transparent 58%,
        rgba(255, 255, 255, 0.03) 62%,
        rgba(255, 255, 255, 0.08) 65%,
        rgba(255, 255, 255, 0.2) 67%,
        rgba(255, 255, 255, 0.45) 69%,
        rgba(255, 255, 255, 0.85) 70%,
        rgba(255, 255, 255, 0.85) 70.5%,
        rgba(255, 255, 255, 0.45) 71.5%,
        rgba(255, 255, 255, 0.2) 73%,
        rgba(255, 255, 255, 0.08) 75%,
        rgba(255, 255, 255, 0.03) 78%,
        transparent 82%
      )`:`conic-gradient(
        from var(--beam-angle-${n}),
        transparent 0%, transparent 58%,
        rgba(0, 0, 0, 0.02) 62%,
        rgba(0, 0, 0, 0.08) 65%,
        rgba(0, 0, 0, 0.2) 67%,
        rgba(0, 0, 0, 0.4) 69%,
        rgba(0, 0, 0, 0.6) 70%,
        rgba(0, 0, 0, 0.6) 70.5%,
        rgba(0, 0, 0, 0.4) 71.5%,
        rgba(0, 0, 0, 0.2) 73%,
        rgba(0, 0, 0, 0.08) 75%,
        rgba(0, 0, 0, 0.02) 78%,
        transparent 82%
      )`;return`
@property --beam-angle-${n} {
  syntax: "<angle>";
  initial-value: 0deg;
  inherits: true;
}

@property --beam-opacity-${n} {
  syntax: "<number>";
  initial-value: 0;
  inherits: true;
}

[data-beam="${n}"] {
  position: relative;
  border-radius: ${r}px;
  overflow: hidden;
}

[data-beam="${n}"][data-active] {
  animation:
    beam-spin-${n} ${l}s linear infinite,
    beam-fade-in-${n} 0.6s ease forwards;
}

[data-beam="${n}"][data-fading] {
  animation:
    beam-spin-${n} ${l}s linear infinite,
    beam-fade-out-${n} 0.5s ease forwards;
}

[data-beam="${n}"][data-active]::after,
[data-beam="${n}"][data-fading]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${E}px;
  padding: ${o}px;
  clip-path: inset(0 round ${r}px);
  background: ${_},${L};
  -webkit-mask:
    conic-gradient(
      from var(--beam-angle-${n}),
      transparent 0%, transparent 30%,
      rgba(255, 255, 255, 0.1) 36%, rgba(255, 255, 255, 0.35) 44%,
      white 52%, white 80%,
      rgba(255, 255, 255, 0.35) 86%, rgba(255, 255, 255, 0.1) 92%,
      transparent 95%, transparent 100%
    ),
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  -webkit-mask-composite: source-in, xor;
  mask:
    conic-gradient(
      from var(--beam-angle-${n}),
      transparent 0%, transparent 30%,
      rgba(255, 255, 255, 0.1) 36%, rgba(255, 255, 255, 0.35) 44%,
      white 52%, white 80%,
      rgba(255, 255, 255, 0.35) 86%, rgba(255, 255, 255, 0.1) 92%,
      transparent 95%, transparent 100%
    ),
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  mask-composite: intersect, exclude;
  pointer-events: none;
  z-index: 2;
  opacity: calc(var(--beam-opacity-${n}) * ${A.toFixed(2)} * var(--beam-stroke-opacity, 1) * var(--beam-strength, 1));
  ${N}
}

[data-beam="${n}"][data-active]::before,
[data-beam="${n}"][data-fading]::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${r}px;
  background: ${I};
  box-shadow: inset 0 0 9px 1px ${m};
  -webkit-mask-image:
    conic-gradient(
      from var(--beam-angle-${n}),
      transparent 0%, transparent 30%,
      rgba(255, 255, 255, 0.1) 36%, rgba(255, 255, 255, 0.35) 44%,
      white 52%, white 80%,
      rgba(255, 255, 255, 0.35) 86%, rgba(255, 255, 255, 0.1) 92%,
      transparent 95%, transparent 100%
    ),
    linear-gradient(white, transparent 28px, transparent calc(100% - 28px), white),
    linear-gradient(to right, white, transparent 28px, transparent calc(100% - 28px), white);
  -webkit-mask-composite: source-in, source-over;
  mask-image:
    conic-gradient(
      from var(--beam-angle-${n}),
      transparent 0%, transparent 30%,
      rgba(255, 255, 255, 0.1) 36%, rgba(255, 255, 255, 0.35) 44%,
      white 52%, white 80%,
      rgba(255, 255, 255, 0.35) 86%, rgba(255, 255, 255, 0.1) 92%,
      transparent 95%, transparent 100%
    ),
    linear-gradient(white, transparent 28px, transparent calc(100% - 28px), white),
    linear-gradient(to right, white, transparent 28px, transparent calc(100% - 28px), white);
  mask-composite: intersect, add;
  pointer-events: none;
  z-index: 1;
  opacity: calc(var(--beam-opacity-${n}) * ${R.toFixed(2)} * var(--beam-inner-opacity, 1) * var(--beam-strength, 1));
  clip-path: inset(0 round ${r}px);
  ${N}
}

[data-beam="${n}"] [data-beam-bloom] {
  display: none;
  position: absolute;
  inset: 0;
  border-radius: ${E}px;
  clip-path: inset(0 round ${r}px);
  background: ${Y};
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  padding: ${o}px;
  filter: blur(${Lr(8,z)}px) brightness(${g.toFixed(2)}) saturate(${x.toFixed(2)});
  pointer-events: none;
  z-index: 3;
  opacity: 0;
}

[data-beam="${n}"][data-active] [data-beam-bloom],
[data-beam="${n}"][data-fading] [data-beam-bloom] {
  display: block;
  opacity: calc(var(--beam-opacity-${n}) * ${M.toFixed(2)} * var(--beam-bloom-opacity, 1) * var(--beam-strength, 1));
}

@keyframes beam-spin-${n} {
  to { --beam-angle-${n}: 360deg; }
}

@keyframes beam-fade-in-${n} {
  to { --beam-opacity-${n}: 1; }
}

@keyframes beam-fade-out-${n} {
  from { --beam-opacity-${n}: 1; }
  to { --beam-opacity-${n}: 0; }
}
${D}
${Zc(n)}
`}function A9(t){const{id:n,borderRadius:r,borderWidth:o,duration:l,strokeOpacity:c,innerOpacity:u,bloomOpacity:d,colorVariant:m,staticColors:v,brightness:b,saturation:g,hueRange:x,theme:S,glowSize:C=1}=t,z=S==="dark",E=m==="mono"?.5:1,T=(c*E).toFixed(2),A=(u*E).toFixed(2),R=(d*E).toFixed(2),{op:M}=E1("pulse-inner",S,l),N=Lr(8,C),D=b.toFixed(2),k=g.toFixed(2),_=v?`filter: brightness(${D}) saturate(${k});`:`filter: hue-rotate(calc(var(--beam-hue-base, 0deg) + var(--beam-hue-${n}))) brightness(${D}) saturate(${k});`,L=v?`filter: blur(${N}px) brightness(${D}) saturate(${k});`:`filter: blur(${N}px) hue-rotate(calc(var(--beam-hue-base, 0deg) + var(--beam-hue-${n}))) brightness(${D}) saturate(${k});`,I=S9(m,n),Y=C9(m,n,z),U=FC(x9,m,1-M*.5);return`
${GC(n)}

[data-beam="${n}"] {
  position: relative;
  border-radius: ${r}px;
  overflow: hidden;
  isolation: isolate;
}

[data-beam="${n}"][data-active] {
${hd(n,"beam-fade-in",.6)}
}

[data-beam="${n}"][data-fading] {
${hd(n,"beam-fade-out",.5)}
}

[data-beam="${n}"][data-active]::after,
[data-beam="${n}"][data-fading]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${r}px;
  padding: ${o}px;
  clip-path: inset(0 round ${r}px);
  background: ${I};
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  pointer-events: none;
  z-index: 2;
  will-change: opacity, filter;
  opacity: calc(var(--beam-opacity-${n}) * ${T} * var(--beam-stroke-opacity, 1) * var(--beam-strength, 1));
  ${_}
}

[data-beam="${n}"][data-active]::before,
[data-beam="${n}"][data-fading]::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${r}px;
  clip-path: inset(0 round ${r}px);
  background: ${Y};
  -webkit-mask-image:
    linear-gradient(white, transparent 28px, transparent calc(100% - 28px), white),
    linear-gradient(to right, white, transparent 28px, transparent calc(100% - 28px), white);
  -webkit-mask-composite: source-over;
  mask-image:
    linear-gradient(white, transparent 28px, transparent calc(100% - 28px), white),
    linear-gradient(to right, white, transparent 28px, transparent calc(100% - 28px), white);
  mask-composite: add;
  pointer-events: none;
  z-index: 1;
  will-change: opacity, filter;
  opacity: calc(var(--beam-opacity-${n}) * ${A} * var(--beam-inner-opacity, 1) * var(--beam-strength, 1));
  ${_}
}

[data-beam="${n}"] [data-beam-bloom] {
  display: none;
  position: absolute;
  inset: 0;
  border-radius: ${r}px;
  clip-path: inset(0 round ${r}px);
  background: ${U};
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  padding: ${o}px;
  pointer-events: none;
  z-index: 3;
  will-change: opacity;
  opacity: 0;
}

[data-beam="${n}"][data-active] [data-beam-bloom],
[data-beam="${n}"][data-fading] [data-beam-bloom] {
  display: block;
  opacity: calc(var(--beam-opacity-${n}) * ${R} * var(--beam-bloom-opacity, 1) * var(--beam-strength, 1));
  ${L}
}

@keyframes beam-fade-in-${n} { to { --beam-opacity-${n}: 1; } }
@keyframes beam-fade-out-${n} { from { --beam-opacity-${n}: 1; } to { --beam-opacity-${n}: 0; } }
${Zc(n)}

@media (prefers-reduced-motion: reduce) {
  [data-beam="${n}"][data-active],
  [data-beam="${n}"][data-fading],
  [data-beam="${n}"][data-active]::after,
  [data-beam="${n}"][data-fading]::after,
  [data-beam="${n}"][data-active]::before,
  [data-beam="${n}"][data-fading]::before,
  [data-beam="${n}"][data-active] [data-beam-bloom],
  [data-beam="${n}"][data-fading] [data-beam-bloom] {
    animation: none !important;
  }
}
`}function j9(t){const{id:n,borderRadius:r,duration:o,strokeOpacity:l,innerOpacity:c,bloomOpacity:u,colorVariant:d,staticColors:m,brightness:v,saturation:b,hueRange:g,theme:x,hairlineOpacity:S=0,glowSize:C=1}=t,z=x==="dark",E=d==="mono"?.5:1,T=(l*E).toFixed(2),A=(c*E).toFixed(2),R=(u*E).toFixed(2),M=z?"70, 70, 70":"0, 0, 0",N=S.toFixed(2),D=`linear-gradient(rgba(${M}, ${N}), rgba(${M}, ${N}))`,{op:k}=E1("pulse-outside",x,o),_=.95,L=.9,I=Lr(z?3:6,C),Y=Lr(z?22.5:15,C),U=v.toFixed(2),de=b.toFixed(2),me=m?`filter: brightness(${U}) saturate(${de});`:`filter: hue-rotate(calc(var(--beam-hue-base, 0deg) + var(--beam-hue-${n}))) brightness(${U}) saturate(${de});`,ue=`brightness(var(--beam-glow-brightness, ${U})) saturate(var(--beam-glow-saturate, ${de}))`,X=m?`filter: blur(var(--beam-core-blur, ${I}px)) ${ue};`:`filter: blur(var(--beam-core-blur, ${I}px)) hue-rotate(calc(var(--beam-hue-base, 0deg) + var(--beam-hue-${n}))) ${ue};`,le=m?`filter: blur(var(--beam-bloom-blur, ${Y}px)) ${ue};`:`filter: blur(var(--beam-bloom-blur, ${Y}px)) hue-rotate(calc(var(--beam-hue-base, 0deg) + var(--beam-hue-${n}))) ${ue};`,Q=H5(I5,d,n),ce=H5(I5,d,n),ee=FC(y9,d,1-k*.5),xe=S>0?`${Q},
    ${D}`:Q;return`
${GC(n)}

[data-beam="${n}"] {
  position: relative;
  border-radius: ${r}px;
  overflow: visible;
  isolation: isolate;
}

[data-beam="${n}"][data-active] {
${hd(n,"beam-fade-in",.6)}
}

[data-beam="${n}"][data-fading] {
${hd(n,"beam-fade-out",.5)}
}
${S>0?`
/* Idle hairline — painted above the (opaque) child in the inner 1px edge ring so
   it overlaps a standard inset component border exactly. */
[data-beam="${n}"]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${r}px;
  padding: 1px;
  clip-path: inset(0 round ${r}px);
  background: ${D};
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  pointer-events: none;
  z-index: 2;
}
`:""}
[data-beam="${n}"][data-active]::after,
[data-beam="${n}"][data-fading]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${r}px;
  padding: 1px;
  clip-path: inset(0 round ${r}px);
  background: ${xe};
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  pointer-events: none;
  z-index: 2;
  will-change: opacity, filter;
  opacity: calc(var(--beam-opacity-${n}) * ${T} * var(--beam-stroke-opacity, 1) * var(--beam-strength, 1));
  ${me}
}

[data-beam="${n}"][data-active]::before,
[data-beam="${n}"][data-fading]::before {
  content: "";
  position: absolute;
  inset: -10px;
  z-index: -1;
  border-radius: ${r+10}px;
  background: ${ce};
  transform: scale(${_}, ${L});
  pointer-events: none;
  will-change: opacity, filter;
  opacity: calc(var(--beam-opacity-${n}) * ${A} * var(--beam-inner-opacity, 1) * var(--beam-strength, 1));
  ${X}
}

[data-beam="${n}"] [data-beam-bloom] {
  display: none;
  position: absolute;
  inset: -30px;
  z-index: -1;
  border-radius: ${r+30}px;
  background: ${ee};
  transform: scale(${_}, ${L});
  pointer-events: none;
  will-change: transform;
  opacity: 0;
}

[data-beam="${n}"][data-active] [data-beam-bloom],
[data-beam="${n}"][data-fading] [data-beam-bloom] {
  display: block;
  opacity: calc(var(--beam-opacity-${n}) * ${R} * var(--beam-bloom-opacity, 1) * var(--beam-strength, 1));
  ${le}
}

@keyframes beam-fade-in-${n} { to { --beam-opacity-${n}: 1; } }
@keyframes beam-fade-out-${n} { from { --beam-opacity-${n}: 1; } to { --beam-opacity-${n}: 0; } }
${Zc(n)}

@media (prefers-reduced-motion: reduce) {
  [data-beam="${n}"][data-active],
  [data-beam="${n}"][data-fading],
  [data-beam="${n}"][data-active]::after,
  [data-beam="${n}"][data-fading]::after,
  [data-beam="${n}"][data-active]::before,
  [data-beam="${n}"][data-fading]::before,
  [data-beam="${n}"][data-active] [data-beam-bloom],
  [data-beam="${n}"][data-fading] [data-beam-bloom] {
    animation: none !important;
  }
}
`}function N9(t){const{id:n,borderRadius:r,borderWidth:o,duration:l,strokeOpacity:c,innerOpacity:u,bloomOpacity:d,innerShadow:m,colorVariant:v,staticColors:b,brightness:g,saturation:x,hueRange:S,theme:C,glowSize:z=1}=t,E=Math.max(0,r-o),T=C==="dark",A=c,R=u,M=d,N=b?"":`animation: beam-hue-shift-${n} 12s ease-in-out infinite;`,D=b?"":`animation: beam-hue-shift-bloom-${n} 8s ease-in-out infinite;`,k=b?"":`
@keyframes beam-hue-shift-${n} {
  0% { filter: hue-rotate(calc(var(--beam-hue-base, 0deg) - ${S}deg)) brightness(${g.toFixed(2)}) saturate(${x.toFixed(2)}); }
  50% { filter: hue-rotate(calc(var(--beam-hue-base, 0deg) + ${S}deg)) brightness(${g.toFixed(2)}) saturate(${x.toFixed(2)}); }
  100% { filter: hue-rotate(calc(var(--beam-hue-base, 0deg) - ${S}deg)) brightness(${g.toFixed(2)}) saturate(${x.toFixed(2)}); }
}

@keyframes beam-hue-shift-bloom-${n} {
  0% { filter: blur(${Lr(8,z)}px) hue-rotate(calc(var(--beam-hue-base, 0deg) - ${S+10}deg)) brightness(${g.toFixed(2)}) saturate(${x.toFixed(2)}); }
  50% { filter: blur(${Lr(8,z)}px) hue-rotate(calc(var(--beam-hue-base, 0deg) + ${S+10}deg)) brightness(${g.toFixed(2)}) saturate(${x.toFixed(2)}); }
  100% { filter: blur(${Lr(8,z)}px) hue-rotate(calc(var(--beam-hue-base, 0deg) - ${S+10}deg)) brightness(${g.toFixed(2)}) saturate(${x.toFixed(2)}); }
}`,_=T?`radial-gradient(
        ellipse calc(24px * var(--beam-w-${n})) calc(28px * var(--beam-h-${n})) at calc(var(--beam-x-${n}) * 100%) calc(100% + 2px),
        rgba(255, 255, 255, 0.38) 0%,
        rgba(255, 255, 255, 0.12) 30%,
        transparent 65%
      )`:`radial-gradient(
        ellipse calc(35px * var(--beam-w-${n})) calc(28px * var(--beam-h-${n})) at calc(var(--beam-x-${n}) * 100%) calc(100% + 2px),
        rgba(0, 0, 0, 0.6) 0%,
        rgba(0, 0, 0, 0.25) 35%,
        transparent 70%
      )`,L=p9(v,T,n),I=m9(v,n),Y=v9(v,T,n),U=v==="mono"?"filter: blur(6px);":"";return`
@property --beam-x-${n} {
  syntax: "<number>";
  initial-value: 0;
  inherits: true;
}

@property --beam-w-${n} {
  syntax: "<number>";
  initial-value: 1;
  inherits: true;
}

@property --beam-h-${n} {
  syntax: "<number>";
  initial-value: 1;
  inherits: true;
}

@property --beam-spike-${n} {
  syntax: "<number>";
  initial-value: 1;
  inherits: true;
}

@property --beam-spike2-${n} {
  syntax: "<number>";
  initial-value: 1;
  inherits: true;
}

@property --beam-edge-${n} {
  syntax: "<number>";
  initial-value: 1;
  inherits: true;
}

@property --beam-opacity-${n} {
  syntax: "<number>";
  initial-value: 0;
  inherits: true;
}

[data-beam="${n}"] {
  position: relative;
  border-radius: ${r}px;
  overflow: hidden;
}

[data-beam="${n}"][data-active] {
  animation:
    beam-travel-${n} ${l}s linear infinite,
    beam-edge-fade-${n} ${l}s linear infinite,
    beam-breathe-${n} ${(l*1.3).toFixed(1)}s ease-in-out infinite,
    beam-spike-${n} ${(l*1.33).toFixed(1)}s ease-in-out infinite,
    beam-spike2-${n} ${(l*1.7).toFixed(1)}s ease-in-out infinite,
    beam-fade-in-${n} 0.6s ease forwards;
}

[data-beam="${n}"][data-fading] {
  animation:
    beam-travel-${n} ${l}s linear infinite,
    beam-edge-fade-${n} ${l}s linear infinite,
    beam-breathe-${n} ${(l*1.3).toFixed(1)}s ease-in-out infinite,
    beam-spike-${n} ${(l*1.33).toFixed(1)}s ease-in-out infinite,
    beam-spike2-${n} ${(l*1.7).toFixed(1)}s ease-in-out infinite,
    beam-fade-out-${n} 0.5s ease forwards;
}

[data-beam="${n}"][data-active]::after,
[data-beam="${n}"][data-fading]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${E}px;
  padding: ${o}px;
  clip-path: inset(0 round ${r}px);
  background: ${_}, ${L};
  -webkit-mask:
    radial-gradient(
      ellipse calc(78px * var(--beam-w-${n})) calc(60px * var(--beam-h-${n})) at calc(var(--beam-x-${n}) * 100%) 100%,
      white 0%, rgba(255, 255, 255, 0.5) 45%, transparent 100%
    ),
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  -webkit-mask-composite: source-in, xor;
  mask:
    radial-gradient(
      ellipse calc(78px * var(--beam-w-${n})) calc(60px * var(--beam-h-${n})) at calc(var(--beam-x-${n}) * 100%) 100%,
      white 0%, rgba(255, 255, 255, 0.5) 45%, transparent 100%
    ),
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  mask-composite: intersect, exclude;
  pointer-events: none;
  z-index: 2;
  opacity: calc(var(--beam-opacity-${n}) * var(--beam-edge-${n}) * ${A.toFixed(2)} * var(--beam-stroke-opacity, 1) * var(--beam-strength, 1));
  ${N}
}

[data-beam="${n}"][data-active]::before,
[data-beam="${n}"][data-fading]::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${r}px;
  background: ${I};
  box-shadow: inset 0 0 9px 1px ${m};
  -webkit-mask-image:
    radial-gradient(
      ellipse calc(78px * var(--beam-w-${n})) calc(60px * var(--beam-h-${n})) at calc(var(--beam-x-${n}) * 100%) 100%,
      white 0%, rgba(255, 255, 255, 0.5) 45%, transparent 100%
    ),
    linear-gradient(white, transparent 28px, transparent calc(100% - 28px), white),
    linear-gradient(to right, white, transparent 28px, transparent calc(100% - 28px), white);
  -webkit-mask-composite: source-in, source-over;
  mask-image:
    radial-gradient(
      ellipse calc(78px * var(--beam-w-${n})) calc(60px * var(--beam-h-${n})) at calc(var(--beam-x-${n}) * 100%) 100%,
      white 0%, rgba(255, 255, 255, 0.5) 45%, transparent 100%
    ),
    linear-gradient(white, transparent 28px, transparent calc(100% - 28px), white),
    linear-gradient(to right, white, transparent 28px, transparent calc(100% - 28px), white);
  mask-composite: intersect, add;
  pointer-events: none;
  z-index: 1;
  opacity: calc(var(--beam-opacity-${n}) * var(--beam-edge-${n}) * ${R.toFixed(2)} * var(--beam-inner-opacity, 1) * var(--beam-strength, 1));
  clip-path: inset(0 round ${r}px);
  ${N}
}

[data-beam="${n}"] [data-beam-bloom] {
  display: none;
  position: absolute;
  inset: 0;
  border-radius: ${E}px;
  clip-path: inset(0 round ${r}px);
  padding: 0;
  -webkit-mask: radial-gradient(
    ellipse calc(84px * var(--beam-w-${n})) calc(110px * var(--beam-h-${n})) at calc(var(--beam-x-${n}) * 100%) 100%,
    white 0%, rgba(255, 255, 255, 0.5) 35%, transparent 100%
  );
  -webkit-mask-composite: source-over;
  mask: radial-gradient(
    ellipse calc(84px * var(--beam-w-${n})) calc(110px * var(--beam-h-${n})) at calc(var(--beam-x-${n}) * 100%) 100%,
    white 0%, rgba(255, 255, 255, 0.5) 35%, transparent 100%
  );
  mask-composite: add;
  background: ${Y};
  ${U}
  pointer-events: none;
  z-index: 3;
  opacity: 0;
}

[data-beam="${n}"][data-active] [data-beam-bloom],
[data-beam="${n}"][data-fading] [data-beam-bloom] {
  display: block;
  opacity: calc(var(--beam-opacity-${n}) * var(--beam-edge-${n}) * ${M.toFixed(2)} * var(--beam-bloom-opacity, 1) * var(--beam-strength, 1));
  ${D}
}

@keyframes beam-travel-${n} {
  0%   { --beam-x-${n}: 0.06;  --beam-w-${n}: 0.5; }
  10%  { --beam-x-${n}: 0.15;  --beam-w-${n}: 0.8; }
  20%  { --beam-x-${n}: 0.25;  --beam-w-${n}: 1.1; }
  30%  { --beam-x-${n}: 0.35;  --beam-w-${n}: 1.3; }
  40%  { --beam-x-${n}: 0.44;  --beam-w-${n}: 1.45; }
  50%  { --beam-x-${n}: 0.5;   --beam-w-${n}: 1.5; }
  60%  { --beam-x-${n}: 0.56;  --beam-w-${n}: 1.45; }
  70%  { --beam-x-${n}: 0.65;  --beam-w-${n}: 1.3; }
  80%  { --beam-x-${n}: 0.75;  --beam-w-${n}: 1.1; }
  90%  { --beam-x-${n}: 0.85;  --beam-w-${n}: 0.8; }
  100% { --beam-x-${n}: 0.94;  --beam-w-${n}: 0.5; }
}

@keyframes beam-edge-fade-${n} {
  0%    { --beam-edge-${n}: 0; }
  12.5% { --beam-edge-${n}: 0; }
  32.5% { --beam-edge-${n}: 1; }
  67.5% { --beam-edge-${n}: 1; }
  87.5% { --beam-edge-${n}: 0; }
  100%  { --beam-edge-${n}: 0; }
}

@keyframes beam-breathe-${n} {
  0%, 100% { --beam-h-${n}: 0.8; }
  25%      { --beam-h-${n}: 1.25; }
  55%      { --beam-h-${n}: 0.85; }
  80%      { --beam-h-${n}: 1.3; }
}

@keyframes beam-spike-${n} {
  0%   { --beam-spike-${n}: 0.8; }
  25%  { --beam-spike-${n}: 1.3; }
  50%  { --beam-spike-${n}: 0.9; }
  75%  { --beam-spike-${n}: 1.4; }
  100% { --beam-spike-${n}: 0.8; }
}

@keyframes beam-spike2-${n} {
  0%   { --beam-spike2-${n}: 1.2; }
  25%  { --beam-spike2-${n}: 0.7; }
  50%  { --beam-spike2-${n}: 1.4; }
  75%  { --beam-spike2-${n}: 0.8; }
  100% { --beam-spike2-${n}: 1.2; }
}

@keyframes beam-fade-in-${n} {
  to { --beam-opacity-${n}: 1; }
}

@keyframes beam-fade-out-${n} {
  from { --beam-opacity-${n}: 1; }
  to { --beam-opacity-${n}: 0; }
}
${k}
${Zc(n)}
`}const md=new Set;let cl=null,ag=0;const O9=1e3/30-2,k9=Math.PI*2;function V5(t){return(1-Math.cos(k9*t))/2}function qC(t){if(cl=requestAnimationFrame(qC),t-ag<O9)return;ag=t;const n=t/1e3;md.forEach(({el:r,config:o})=>{for(const l of o.oscillators){const c=(n-l.delay)/l.period,u=l.a+(l.b-l.a)*V5(c);r.style.setProperty(l.prop,l.unit==="px"?`${u.toFixed(2)}px`:u.toFixed(4))}if(o.hue){const{prop:l,range:c,period:u,continuous:d}=o.hue,m=d?n/u%1*c:-c+2*c*V5(n/u);r.style.setProperty(l,`${m.toFixed(2)}deg`)}})}function D9(){cl==null&&(ag=0,cl=requestAnimationFrame(qC))}function _9(){md.size===0&&cl!=null&&(cancelAnimationFrame(cl),cl=null)}function $9(t,n){const r={el:t,config:n};return md.add(r),D9(),()=>{md.delete(r),_9()}}function L9(){const[t,n]=y.useState(()=>typeof window>"u"||window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");return y.useEffect(()=>{if(typeof window>"u")return;const r=window.matchMedia("(prefers-color-scheme: dark)"),o=l=>{n(l.matches?"dark":"light")};return r.addEventListener("change",o),()=>r.removeEventListener("change",o)},[]),t}function P9(t,n){return t==="auto"?n:t}const KC=y.forwardRef(function({children:t,size:n="md",colorVariant:r="colorful",theme:o="dark",staticColors:l=!1,duration:c,active:u=!0,borderRadius:d,brightness:m,saturation:v,hueRange:b=30,glowSize:g=1,strength:x=1,className:S,style:C,css:z,onActivate:E,onDeactivate:T,onAnimationEnd:A,...R},M){const N=y.useId().replace(/:/g,"-"),D=L9(),k=y.useRef(null),[_,L]=y.useState(u),[I,Y]=y.useState(!1),[U,de]=y.useState(!0),[me,ue]=y.useState(null),[X,le]=y.useState({x:1,y:1});y.useEffect(()=>{if(d!=null)return;const ye=k.current;if(!ye)return;const Se=()=>{const ne=ye.firstElementChild;if(!ne)return;const ze=getComputedStyle(ne),Ne=parseFloat(ze.borderTopLeftRadius);!isNaN(Ne)&&Ne>0&&ue(Ne)};Se();const F=new MutationObserver(Se);return F.observe(ye,{childList:!0,subtree:!1}),()=>F.disconnect()},[d,t]),y.useEffect(()=>{u&&!_&&!I?L(!0):!u&&_&&!I&&Y(!0)},[u,_,I]),y.useEffect(()=>{const ye=k.current;if(!ye||typeof IntersectionObserver>"u")return;const Se=new IntersectionObserver(F=>{for(const ne of F)de(ne.isIntersecting)},{rootMargin:"256px"});return Se.observe(ye),()=>Se.disconnect()},[]),y.useEffect(()=>{if(n!=="pulse-outside"){le({x:1,y:1});return}const ye=k.current;if(!ye)return;const Se=350,F=140,ne=.35,ze=4,Ne=ut=>Math.max(ne,Math.min(ze,ut)),St=()=>{const ut=ye.firstElementChild;if(!ut)return;const Vt=ut.getBoundingClientRect();if(!Vt.width||!Vt.height)return;const Jt=+Ne(Vt.width/Se).toFixed(3),Vn=+Ne(Vt.height/F).toFixed(3);le(An=>An.x===Jt&&An.y===Vn?An:{x:Jt,y:Vn})};if(St(),typeof ResizeObserver>"u")return;const Mt=ye.firstElementChild;if(!Mt)return;const Rt=new ResizeObserver(St);return Rt.observe(Mt),()=>Rt.disconnect()},[n,t]);const Q=y.useCallback(ye=>{const Se=ye.animationName;Se.includes("fade-out")?(L(!1),Y(!1),T==null||T()):Se.includes("fade-in")&&(E==null||E()),A==null||A(ye)},[E,T,A]),ce=P9(o,D),ee=o9[n][ce],xe=r9[n],oe=n==="pulse-inner"||n==="pulse-outside",Be=d??me??xe.borderRadius,O=c??(n==="line"?3.1:oe?2.3:1.96),Z=v??ee.saturation,J=m??ee.brightness??1.3,re=n==="line"?Math.min(b,13):b,Ce=r==="mono"?!0:l,Me=y.useMemo(()=>z9({id:N,borderRadius:Be,borderWidth:xe.borderWidth,duration:O,strokeOpacity:ee.strokeOpacity,innerOpacity:ee.innerOpacity,bloomOpacity:ee.bloomOpacity,innerShadow:ee.innerShadow,size:n,colorVariant:r,staticColors:Ce,brightness:J,saturation:Z,hueRange:re,theme:ce,hairlineOpacity:ee.hairlineOpacity,glowSize:g}),[N,Be,xe.borderWidth,O,ee.strokeOpacity,ee.innerOpacity,ee.bloomOpacity,ee.innerShadow,ee.hairlineOpacity,n,r,Ce,J,Z,re,g,ce]),se=y.useMemo(()=>oe?E9(n,ce,O,re,Ce,N):null,[oe,n,ce,O,re,Ce,N]);y.useEffect(()=>{var ye;if(!se||!(_||I)||!U)return;const Se=k.current;if(Se&&!(typeof window<"u"&&(ye=window.matchMedia)!=null&&ye.call(window,"(prefers-reduced-motion: reduce)").matches))return $9(Se,se)},[se,_,I,U]);const ve=y.useCallback(ye=>{k.current=ye,typeof M=="function"?M(ye):M&&(M.current=ye)},[M]),be={...C??{},"--beam-strength":Math.max(0,Math.min(1,x)),...n==="pulse-outside"?{"--pulse-glow-sx":X.x,"--pulse-glow-sy":X.y}:{}};return h.jsxs(h.Fragment,{children:[h.jsx("style",{children:z?`${Me}
${z.split("{id}").join(N)}`:Me}),h.jsxs("div",{...R,ref:ve,"data-beam":N,"data-active":_&&!I?"":void 0,"data-fading":I?"":void 0,"data-paused":_&&!I&&!U?"":void 0,className:S,style:be,onAnimationEnd:Q,children:[t,h.jsx("div",{"data-beam-bloom":!0})]})]})});function I9({children:t,disabled:n=!1}){const[r,o]=y.useState(!1),l=y.useRef(null),c=UC();return y.useEffect(()=>{const u=d=>{var v,b;const m=d.target;if((v=l.current)!=null&&v.contains(m)){o(!0);return}m!=null&&m.closest('[data-slot="dropdown-menu-content"]')&&((b=l.current)!=null&&b.querySelector('[data-state="open"]'))||o(!1)};return document.addEventListener("pointerdown",u,!0),()=>document.removeEventListener("pointerdown",u,!0)},[]),h.jsx("div",{ref:l,className:"composer-beam-controller",onFocusCapture:()=>o(!0),onBlurCapture:u=>{!u.currentTarget.contains(u.relatedTarget)&&!u.currentTarget.querySelector('[data-state="open"]')&&o(!1)},children:h.jsx(KC,{className:"composer-beam",size:"md",colorVariant:"colorful",strength:.7,theme:"light",active:r&&!n&&!c,children:t})})}function Kd(t,n){if(t==null)return{};var r={},o=Object.keys(t),l,c;for(c=0;c<o.length;c++)l=o[c],!(n.indexOf(l)>=0)&&(r[l]=t[l]);return r}var H9=["color"],V9=y.forwardRef(function(t,n){var r=t.color,o=r===void 0?"currentColor":r,l=Kd(t,H9);return y.createElement("svg",Object.assign({width:"15",height:"15",viewBox:"0 0 15 15",fill:"none",xmlns:"http://www.w3.org/2000/svg"},l,{ref:n}),y.createElement("path",{d:"M11.4669 3.72684C11.7558 3.91574 11.8369 4.30308 11.648 4.59198L7.39799 11.092C7.29783 11.2452 7.13556 11.3467 6.95402 11.3699C6.77247 11.3931 6.58989 11.3355 6.45446 11.2124L3.70446 8.71241C3.44905 8.48022 3.43023 8.08494 3.66242 7.82953C3.89461 7.57412 4.28989 7.55529 4.5453 7.78749L6.75292 9.79441L10.6018 3.90792C10.7907 3.61902 11.178 3.53795 11.4669 3.72684Z",fill:o,fillRule:"evenodd",clipRule:"evenodd"}))}),B9=["color"],U9=y.forwardRef(function(t,n){var r=t.color,o=r===void 0?"currentColor":r,l=Kd(t,B9);return y.createElement("svg",Object.assign({width:"15",height:"15",viewBox:"0 0 15 15",fill:"none",xmlns:"http://www.w3.org/2000/svg"},l,{ref:n}),y.createElement("path",{d:"M6.1584 3.13508C6.35985 2.94621 6.67627 2.95642 6.86514 3.15788L10.6151 7.15788C10.7954 7.3502 10.7954 7.64949 10.6151 7.84182L6.86514 11.8418C6.67627 12.0433 6.35985 12.0535 6.1584 11.8646C5.95694 11.6757 5.94673 11.3593 6.1356 11.1579L9.565 7.49985L6.1356 3.84182C5.94673 3.64036 5.95694 3.32394 6.1584 3.13508Z",fill:o,fillRule:"evenodd",clipRule:"evenodd"}))}),Y9=["color"],X9=y.forwardRef(function(t,n){var r=t.color,o=r===void 0?"currentColor":r,l=Kd(t,Y9);return y.createElement("svg",Object.assign({width:"15",height:"15",viewBox:"0 0 15 15",fill:"none",xmlns:"http://www.w3.org/2000/svg"},l,{ref:n}),y.createElement("path",{d:"M11.7816 4.03157C12.0062 3.80702 12.0062 3.44295 11.7816 3.2184C11.5571 2.99385 11.193 2.99385 10.9685 3.2184L7.50005 6.68682L4.03164 3.2184C3.80708 2.99385 3.44301 2.99385 3.21846 3.2184C2.99391 3.44295 2.99391 3.80702 3.21846 4.03157L6.68688 7.49999L3.21846 10.9684C2.99391 11.193 2.99391 11.557 3.21846 11.7816C3.44301 12.0061 3.80708 12.0061 4.03164 11.7816L7.50005 8.31316L10.9685 11.7816C11.193 12.0061 11.5571 12.0061 11.7816 11.7816C12.0062 11.557 12.0062 11.193 11.7816 10.9684L8.31322 7.49999L11.7816 4.03157Z",fill:o,fillRule:"evenodd",clipRule:"evenodd"}))}),F9=["color"],G9=y.forwardRef(function(t,n){var r=t.color,o=r===void 0?"currentColor":r,l=Kd(t,F9);return y.createElement("svg",Object.assign({width:"15",height:"15",viewBox:"0 0 15 15",fill:"none",xmlns:"http://www.w3.org/2000/svg"},l,{ref:n}),y.createElement("path",{d:"M8 2.75C8 2.47386 7.77614 2.25 7.5 2.25C7.22386 2.25 7 2.47386 7 2.75V7H2.75C2.47386 7 2.25 7.22386 2.25 7.5C2.25 7.77614 2.47386 8 2.75 8H7V12.25C7 12.5261 7.22386 12.75 7.5 12.75C7.77614 12.75 8 12.5261 8 12.25V8H12.25C12.5261 8 12.75 7.77614 12.75 7.5C12.75 7.22386 12.5261 7 12.25 7H8V2.75Z",fill:o,fillRule:"evenodd",clipRule:"evenodd"}))});function WC({...t}){return h.jsx(I8,{"data-slot":"dropdown-menu",...t})}function q9({...t}){return h.jsx(R3,{"data-slot":"dropdown-menu-portal",...t})}function ZC({...t}){return h.jsx(V8,{"data-slot":"dropdown-menu-trigger",...t})}function QC({className:t,sideOffset:n=4,portalContainer,...r}){return h.jsx(R3,{container:portalContainer,children:h.jsx(U8,{"data-slot":"dropdown-menu-content",sideOffset:n,className:Ve("z-50 max-h-(--radix-dropdown-menu-content-available-height) min-w-[8rem] origin-(--radix-dropdown-menu-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-md data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",t),...r})})}function _r({...t}){return h.jsx(Y8,{"data-slot":"dropdown-menu-group",...t})}function ul({className:t,inset:n,variant:r="default",...o}){return h.jsx(F8,{"data-slot":"dropdown-menu-item","data-inset":n,"data-variant":r,className:Ve("relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[inset]:pl-8 data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 data-[variant=destructive]:focus:text-destructive dark:data-[variant=destructive]:focus:bg-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground data-[variant=destructive]:*:[svg]:text-destructive!",t),...o})}function K9({className:t,children:n,checked:r,...o}){return h.jsxs(G8,{"data-slot":"dropdown-menu-checkbox-item",className:Ve("relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",t),checked:r,...o,children:[h.jsx("span",{className:"pointer-events-none absolute left-2 flex size-3.5 items-center justify-center",children:h.jsx(W8,{children:h.jsx(V9,{className:"size-4"})})}),n]})}function B5({...t}){return h.jsx(q8,{"data-slot":"dropdown-menu-radio-group",...t})}function Zh({className:t,children:n,...r}){return h.jsx(K8,{"data-slot":"dropdown-menu-radio-item",className:Ve("relative flex cursor-default items-center gap-2 rounded-sm py-1.5 px-2 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",t),...r,children:n})}function W9({className:t,inset:n,...r}){return h.jsx(X8,{"data-slot":"dropdown-menu-label","data-inset":n,className:Ve("px-2 py-1.5 text-sm font-medium data-[inset]:pl-8",t),...r})}function Kf({className:t,...n}){return h.jsx(Z8,{"data-slot":"dropdown-menu-separator",className:Ve("-mx-1 my-1 h-px bg-border",t),...n})}function Z9({...t}){return h.jsx(Q8,{"data-slot":"dropdown-menu-sub",...t})}function Q9({className:t,inset:n,children:r,...o}){return h.jsxs(J8,{"data-slot":"dropdown-menu-sub-trigger","data-inset":n,className:Ve("flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-[inset]:pl-8 data-[state=open]:bg-accent data-[state=open]:text-accent-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground",t),...o,children:[r,h.jsx(U9,{className:"ml-auto size-4"})]})}function J9({className:t,...n}){return h.jsx(ej,{"data-slot":"dropdown-menu-sub-content",className:Ve("z-50 min-w-[8rem] origin-(--radix-dropdown-menu-content-transform-origin) overflow-hidden rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-lg data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",t),...n})}function JC({className:t,type:n,...r}){return h.jsx("input",{type:n,"data-slot":"input",className:Ve("h-9 w-full min-w-0 rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none selection:bg-primary selection:text-primary-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm dark:bg-input/30","focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50","aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40",t),...r})}function eT(t){var n,r,o="";if(typeof t=="string"||typeof t=="number")o+=t;else if(typeof t=="object")if(Array.isArray(t)){var l=t.length;for(n=0;n<l;n++)t[n]&&(r=eT(t[n]))&&(o&&(o+=" "),o+=r)}else for(r in t)t[r]&&(o&&(o+=" "),o+=r);return o}function e$(){for(var t,n,r=0,o="",l=arguments.length;r<l;r++)(t=arguments[r])&&(n=eT(t))&&(o&&(o+=" "),o+=n);return o}const U5=t=>typeof t=="boolean"?`${t}`:t===0?"0":t,Y5=e$,z1=(t,n)=>r=>{var o;if((n==null?void 0:n.variants)==null)return Y5(t,r==null?void 0:r.class,r==null?void 0:r.className);const{variants:l,defaultVariants:c}=n,u=Object.keys(l).map(v=>{const b=r==null?void 0:r[v],g=c==null?void 0:c[v];if(b===null)return null;const x=U5(b)||U5(g);return l[v][x]}),d=r&&Object.entries(r).reduce((v,b)=>{let[g,x]=b;return x===void 0||(v[g]=x),v},{}),m=n==null||(o=n.compoundVariants)===null||o===void 0?void 0:o.reduce((v,b)=>{let{class:g,className:x,...S}=b;return Object.entries(S).every(C=>{let[z,E]=C;return Array.isArray(E)?E.includes({...c,...d}[z]):{...c,...d}[z]===E})?[...v,g,x]:v},[]);return Y5(t,u,m,r==null?void 0:r.class,r==null?void 0:r.className)};function t$({className:t,...n}){return h.jsx(aj,{"data-slot":"label",className:Ve("flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",t),...n})}function il({className:t,...n}){return h.jsx("div",{"data-slot":"field-group",className:Ve("group/field-group @container/field-group flex w-full flex-col gap-7 data-[slot=checkbox-group]:gap-3 [&>[data-slot=field-group]]:gap-4",t),...n})}const n$=z1("group/field flex w-full gap-3 data-[invalid=true]:text-destructive",{variants:{orientation:{vertical:["flex-col [&>*]:w-full [&>.sr-only]:w-auto"],horizontal:["flex-row items-center","[&>[data-slot=field-label]]:flex-auto","has-[>[data-slot=field-content]]:items-start has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px"],responsive:["flex-col @md/field-group:flex-row @md/field-group:items-center [&>*]:w-full @md/field-group:[&>*]:w-auto [&>.sr-only]:w-auto","@md/field-group:[&>[data-slot=field-label]]:flex-auto","@md/field-group:has-[>[data-slot=field-content]]:items-start @md/field-group:has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px"]}},defaultVariants:{orientation:"vertical"}});function kr({className:t,orientation:n="vertical",...r}){return h.jsx("div",{role:"group","data-slot":"field","data-orientation":n,className:Ve(n$({orientation:n}),t),...r})}function a$({className:t,...n}){return h.jsx("div",{"data-slot":"field-content",className:Ve("group/field-content flex flex-1 flex-col gap-1.5 leading-snug",t),...n})}function Dr({className:t,...n}){return h.jsx(t$,{"data-slot":"field-label",className:Ve("group/field-label peer/field-label flex w-fit gap-2 leading-snug group-data-[disabled=true]/field:opacity-50","has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col has-[>[data-slot=field]]:rounded-md has-[>[data-slot=field]]:border [&>*]:data-[slot=field]:p-4","has-data-[state=checked]:border-primary has-data-[state=checked]:bg-primary/5 dark:has-data-[state=checked]:bg-primary/10",t),...n})}function i$({className:t,children:n,errors:r,...o}){const l=y.useMemo(()=>{var u;if(n)return n;if(!(r!=null&&r.length))return null;const c=[...new Map(r.map(d=>[d==null?void 0:d.message,d])).values()];return(c==null?void 0:c.length)==1?(u=c[0])==null?void 0:u.message:h.jsx("ul",{className:"ml-4 flex list-disc flex-col gap-1",children:c.map((d,m)=>(d==null?void 0:d.message)&&h.jsx("li",{children:d.message},m))})},[n,r]);return l?h.jsx("div",{role:"alert","data-slot":"field-error",className:Ve("text-sm font-normal text-destructive",t),...o,children:l}):null}
function FocusDomainIcon({kind="target"}) {
  const shapes = {
    target: "M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",
    chip: "M7 6h10a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Zm3 4h4v4h-4zM9 3v3m6-3v3m-6 12v3m6-3v3M3 9h3m-3 6h3m12-6h3m-3 6h3",
    app: "M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm-1 5h18m-13 0v9m3-5h6",
    model: "M12 3 4 7.5l8 4.5 8-4.5L12 3ZM4 12l8 4.5 8-4.5M4 16.5l8 4.5 8-4.5",
    atom: "M21 12a9 3.6 0 1 1-18 0 9 3.6 0 1 1 18 0Zm-4.5-7.8c1.7 1 .6 5.3-1.9 9.6s-5.7 7.4-7.2 6.5c-1.7-1-.6-5.3 1.9-9.6s5.7-7.4 7.2-6.5Zm-9 0c1.7-.9 4.7 2.1 7.2 6.5s3.6 8.6 1.9 9.6c-1.6.9-4.7-2.1-7.2-6.5S5.8 5.2 7.5 4.2Zm4.5 7.8h.01"
  };
  return h.jsxs("svg",{width:16,height:16,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.7,
    strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":true,children:h.jsx("path",{d:shapes[kind]})});
}

function ComposerSkillPicker({trigger,taskSkills,onChange,onGallery}) {
  return h.jsx(ComposerChoicePicker,{trigger,onGallery,selected:taskSkills,onChange,choices:M1,label:"选择任务技能",searchLabel:"搜索技能",empty:"没有匹配的技能"});
}

function ComposerChoicePicker({trigger, selected, onChange, choices, label, searchLabel, empty,onGallery}) {
  const galleryRef=y.useRef(null);
  const [open,setOpen]=y.useState(false);
  const [query,setQuery]=y.useState("");
  const [collapsed,setCollapsed]=y.useState([]);
  const [searchCollapsed,setSearchCollapsed]=y.useState([]);
  const groupId=y.useId();
  const searchRef=y.useRef(null);
  const triggerRef=y.useRef(null);
  const listRef=y.useRef(null);
  // Wrapped chips should not move the menu anchor during consecutive selections.
  y.useLayoutEffect(()=>{
    if (!open) return;
    const composer=triggerRef.current?.closest('[data-node-id="7:25"]');
    if (!composer) return;
    const height=composer.style.height;
    composer.style.height=composer.getBoundingClientRect().height+"px";
    composer.dataset.choosingComposerOptions="";
    return ()=>{composer.style.height=height;delete composer.dataset.choosingComposerOptions;};
  },[open]);
  const term=query.trim().toLocaleLowerCase();
  const matches=choices.filter(choice=>[choice.name,choice.parent,choice.category,choice.creator,choice.description,...(choice.tags || [])]
    .join(" ").toLocaleLowerCase().includes(term));
  const childrenByParent=new Map();
  for (const choice of choices) {
    if (!choice.iconKey || !choice.parent) continue;
    if (!childrenByParent.has(choice.parent)) childrenByParent.set(choice.parent,[]);
    childrenByParent.get(choice.parent).push(choice);
  }
  const groups=childrenByParent.size ? choices.filter(choice=>!choice.parent &&
    (matches.includes(choice) || childrenByParent.get(choice.name)?.some(child=>matches.includes(child)))) : matches;
  function changeQuery(value) {
    setQuery(value);
    setSearchCollapsed([]);
  }
  function changeOpen(next) {
    setOpen(next);
    if (!next) changeQuery("");
  }
  function fromSearch(event) {
    if (event.key==="Escape" || event.key==="Tab") return;
    event.stopPropagation();
    if (event.nativeEvent.isComposing || !["ArrowUp","ArrowDown","Enter"].includes(event.key)) return;
    event.preventDefault();
    const rows=listRef.current.querySelectorAll('[role="menuitemcheckbox"]');
    ((event.key==="ArrowUp" ? rows[rows.length-1] : rows[0]) ?? galleryRef.current)?.focus();
  }
  function tabBetween(event) {
    if (event.key!=="Tab") return;
    const controls=[searchRef.current,...listRef.current.querySelectorAll('[role="menuitemcheckbox"],[data-domain-disclosure]')];
    if(galleryRef.current) controls.push(galleryRef.current);
    const next=controls[controls.indexOf(event.target)+(event.shiftKey ? -1 : 1)];
    event.preventDefault();
    if (next) next.focus();
    else changeOpen(false);
  }
  function selectionRow(choice,onKeyDown) {
    const applied=selected.includes(choice.name);
    return h.jsx(ul,{asChild:true,role:"menuitemcheckbox","aria-checked":applied,
      "aria-label":choice.name,"aria-description":choice.parent ? "上级领域："+choice.parent : undefined,
      "data-domain-level":choice.iconKey ? (choice.parent?2:1) : undefined,
      className:"skill-picker-row",textValue:choice.name,onKeyDown,
      onSelect:event=>{event.preventDefault();onChange(choice.name,!applied);},
      children:h.jsxs("button",{type:"button",children:[
        h.jsx("span",{className:"skill-icon-background",children:choice.icon
          ? h.jsx("img",{className:"skill-type-icon",src:choice.icon,alt:"",width:16,height:16})
          : h.jsx("span",{className:"research-icon","data-domain-icon":choice.iconKey,children:h.jsx(FocusDomainIcon,{kind:choice.iconKey})})}),
        h.jsx("span",{className:"skill-picker-name",children:choice.name}),
        applied && h.jsx(SkillSelectionIcon,{joined:true})
      ]})
    },choice.id);
  }
  function renderChoice(choice) {
    const children=childrenByParent.get(choice.name);
    if (!children) return selectionRow(choice);
    const closed=(term?searchCollapsed:collapsed).includes(choice.id);
    const contentId=groupId+"-"+choice.id;
    function setClosed(next) {
      const update=term?setSearchCollapsed:setCollapsed;
      update(current=>next ? [...current.filter(id=>id!==choice.id),choice.id] : current.filter(id=>id!==choice.id));
    }
    function directional(event) {
      if (event.key!=="ArrowLeft" && event.key!=="ArrowRight") return;
      event.preventDefault();event.stopPropagation();
      setClosed(event.key==="ArrowLeft");
    }
    const action=(closed?"展开":"收起")+choice.name+"子领域";
    return h.jsxs(h.Fragment,{children:[
      h.jsxs("div",{className:"skill-domain-heading",children:[
        selectionRow(choice,directional),
        h.jsx(ul,{asChild:true,"aria-expanded":!closed,"aria-controls":contentId,"aria-label":action,
          "data-domain-disclosure":"",className:"skill-domain-disclosure",textValue:action,onKeyDown:directional,
          onSelect:event=>{event.preventDefault();setClosed(!closed);},
          children:h.jsx("button",{type:"button",title:action,children:h.jsx("svg",{width:14,height:14,viewBox:"0 0 16 16",
            fill:"none",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":true,
            children:h.jsx("path",{d:closed?"m6 4 4 4-4 4":"m4 6 4 4 4-4"})})})})
      ]}),
      h.jsx("div",{id:contentId,role:"group","aria-label":choice.name+"子领域",hidden:closed,
        children:closed?null:children.filter(child=>matches.includes(child)).map(child=>selectionRow(child))})
    ]},choice.id);
  }
  return h.jsxs(WC,{open,onOpenChange:changeOpen,modal:false,children:[
    h.jsx(ZC,{asChild:true,ref:triggerRef,children:trigger}),
    h.jsxs(QC,{className:"skill-picker-menu",align:"start",sideOffset:8,collisionPadding:10,loop:true,
      "aria-label":label,"aria-labelledby":undefined,onKeyDown:tabBetween,
      onOpenAutoFocus:event=>{event.preventDefault();searchRef.current?.focus({preventScroll:true});},
      children:[
        h.jsx("div",{className:"skill-picker-search",children:h.jsx(JC,{ref:searchRef,type:"search",
          "aria-label":searchLabel,placeholder:searchLabel,value:query,onKeyDown:fromSearch,
          onChange:event=>{changeQuery(event.target.value);listRef.current.scrollTop=0;}})}),
        h.jsx(Kf,{}),
        h.jsx("div",{ref:listRef,className:"skill-picker-list",children:groups.length ? groups.map(renderChoice) : h.jsx("p",{role:"status",className:"skill-picker-empty",children:empty})}),
        onGallery && h.jsxs(ul,{ref:galleryRef,className:"skill-gallery-link",textValue:"前往技能广场",
          onSelect:()=>{changeOpen(false);onGallery();},children:["前往技能广场",
            h.jsx("svg",{width:16,height:16,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":true,
              children:h.jsx("path",{d:"M3 8h10m-4-4 4 4-4 4"})})]})
      ]})
  ]});
}

function availableWritingModels() {
  try { return window.WorkbenchModels?.available() || []; }
  catch { return []; }
}
function resolveWritingModel(id, mode, options) {
  if (id && !options.some(item => item.id === id)) return {options, id:"", mode:"reselect"};
  if (mode === "automatic") id = options.find(item => item.isDefault)?.id || "";
  return {options, id, mode};
}
function initialWritingModel(draft) {
  const options = availableWritingModels();
  if (!draft) return resolveWritingModel("", "automatic", options);
  if (draft.modelMode === "reselect") return resolveWritingModel("", "reselect", options);
  const activeDraft = draft.prompt?.trim() || draft.attachments?.length || draft.sourceTaskId;
  if (draft.modelMode === "manual" || activeDraft && draft.modelMode !== "automatic" && draft.model) {
    const id = draft.modelId || options.find(item => item.name === draft.model || item.model === draft.model)?.id;
    return resolveWritingModel(id || "", id ? "manual" : "reselect", options);
  }
  return resolveWritingModel(activeDraft && draft.modelId || "", "automatic", options);
}
function useWritingModel(draft) {
  const [selection, setSelection] = y.useState(() => initialWritingModel(draft));
  y.useEffect(() => {
    function sync() {
      const options = availableWritingModels();
      setSelection(previous => resolveWritingModel(previous.id, previous.mode, options));
    }
    window.addEventListener("workbench:models-changed", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("workbench:models-changed", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  function choose(id) {
    setSelection(resolveWritingModel(id, "manual", availableWritingModels()));
  }
  function reset() {
    setSelection(resolveWritingModel("", "automatic", availableWritingModels()));
  }
  function forSubmit() {
    const next = resolveWritingModel(selection.id, selection.mode, availableWritingModels());
    setSelection(next);
    return next.options.find(item => item.id === next.id);
  }
  const selected = selection.options.find(item => item.id === selection.id);
  return {...selection, selected, choose, reset, forSubmit};
}
function WorkbenchModelPicker({trigger, selection}) {
  const [open, setOpen] = y.useState(false);
  const openingSettings = y.useRef(false);
  function openSettings() {
    openingSettings.current = true;
    setOpen(false);
  }
  return h.jsxs(WC, {open, onOpenChange:setOpen, modal:false, children:[
    h.jsx(ZC, {asChild:true, children:trigger}),
    h.jsxs(QC, {align:"end", sideOffset:8, collisionPadding:12, className:"w-[224px] workbench-model-menu", style:{animation:"none"},
      "aria-label":"模型选择", "aria-labelledby":undefined, onCloseAutoFocus:event => {
        if (openingSettings.current) {
          event.preventDefault();
          openingSettings.current = false;
          window.dispatchEvent(new Event("workbench:open-model-settings"));
        }
      }, children:[
        h.jsxs("div", {className:"workbench-model-menu-header", children:[
          h.jsx(W9, {children:"模型选择"}),
          h.jsx(ul, {asChild:true, onSelect:openSettings, children:h.jsx("button", {
            type:"button", className:"model-settings-trigger", title:"模型设置", "aria-label":"模型设置",
            children:h.jsxs("svg", {width:16, height:16, viewBox:"0 0 24 24", fill:"none", stroke:"currentColor", strokeWidth:1.6, strokeLinecap:"round", strokeLinejoin:"round", "aria-hidden":true, children:[
              h.jsx("path", {d:"m9.5 3-.6 2.1a8 8 0 0 0-1.5.9l-2.1-.5-1.9 3.3L5 10.4a8 8 0 0 0 0 2.3l-1.6 1.6 1.9 3.3 2.1-.5a8 8 0 0 0 1.5.9l.6 2.1h4.4l.6-2.1a8 8 0 0 0 1.5-.9l2.1.5 1.9-3.3-1.6-1.6a8 8 0 0 0 0-2.3L20 8.8l-1.9-3.3-2.1.5a8 8 0 0 0-1.5-.9L13.9 3z"}),
              h.jsx("circle", {cx:11.7, cy:11.5, r:3})
            ]})
          })})
        ]}),
        h.jsx(Kf, {}),
        selection.options.length ? h.jsx(B5, {value:selection.id, onValueChange:selection.choose,
          children:selection.options.map(item => h.jsxs(Zh, {value:item.id, textValue:item.name, children:[
            h.jsx("span", {className:"workbench-model-option-name", children:item.name}),
            item.isDefault && h.jsx("span", {className:"workbench-model-default", children:"默认"})
          ]}, item.id))
        }) : h.jsx("p", {className:"workbench-model-empty", children:"暂无已上架模型"})
      ]})
  ]});
}

function r$({kind:t,trigger:n,options:r,value:o,selected:l,onChange:c,onCreateProject:u}){const[m,v]=y.useState(!1),[b,g]=y.useState(""),x=y.useRef(null),S=y.useId();
const projectTrigger = y.useRef(null);
const projectInputMode = y.useRef("keyboard");
function recordProjectPointer() { projectInputMode.current = "pointer"; }
function clearProjectFocus(event) { delete event.currentTarget.dataset.projectPointerFocus; }
function recordProjectKey() { projectInputMode.current = "keyboard"; }
function markProjectFocusReturn() {
  const trigger = projectTrigger.current;
  const pointerReturn = projectInputMode.current === "pointer";
  // Radix returns focus synchronously after this callback unless another control claims it.
  queueMicrotask(() => {
    if (trigger && trigger.ownerDocument.activeElement === trigger) {
      trigger.toggleAttribute("data-project-pointer-focus", pointerReturn);
    }
  });
}
const projectTriggerEvents = t === "project" ? {
  ref: projectTrigger,
  onPointerDownCapture: recordProjectPointer,
  onKeyDownCapture(event) { clearProjectFocus(event); recordProjectKey(); },
  onBlur: clearProjectFocus
} : {};
const projectMenuEvents = t === "project" ? {
  onPointerDownCapture: recordProjectPointer,
  onPointerDownOutside: recordProjectPointer,
  onKeyDownCapture: recordProjectKey,
  onEscapeKeyDown: recordProjectKey,
  onCloseAutoFocus: markProjectFocusReturn
} : {};
y.useEffect(()=>{if(!m||t!=="project")return;const T=requestAnimationFrame(()=>{var A;return(A=x.current)==null?void 0:A.focus()});return()=>cancelAnimationFrame(T)},[m,t]);const C=r.filter(T=>T.toLocaleLowerCase().includes(b.trim().toLocaleLowerCase())),z={project:"写作项目",skills:"技能",templates:"模板选择",model:"模型选择"};function E(T){v(T),g("")}return h.jsxs(WC,{open:m,onOpenChange:E,children:[h.jsx(ZC,{asChild:!0,...projectTriggerEvents,children:n}),h.jsxs(QC,{...projectMenuEvents,className:"w-[224px]","aria-label":z[t],align:t==="model"?"end":"start",sideOffset:8,collisionPadding:12,children:[t==="project"?h.jsx(il,{className:"p-1",children:h.jsxs(kr,{children:[h.jsx(Dr,{htmlFor:S,className:"sr-only",children:"搜索项目"}),h.jsx(JC,{ref:x,id:S,type:"search","data-project-search":"true",className:"h-8",placeholder:"搜索项目",value:b,onChange:T=>g(T.target.value),onKeyDown:T=>{var A;if(T.key!=="Escape"&&(T.stopPropagation(),!T.nativeEvent.isComposing)){if(T.key==="ArrowDown"||T.key==="ArrowUp"){T.preventDefault();const R=(A=T.currentTarget.closest('[data-slot="dropdown-menu-content"]'))==null?void 0:A.querySelectorAll('[role="menuitemradio"], [role="menuitem"]:not([data-disabled])'),M=T.key==="ArrowDown"?R==null?void 0:R[0]:R==null?void 0:R[R.length-1];M==null||M.focus()}T.key==="Enter"&&(T.preventDefault(),C[0]&&(c(C[0]),E(!1)))}}})]})}):h.jsx(_r,{children:h.jsx(W9,{children:z[t]})}),h.jsx(Kf,{}),t==="project"?h.jsxs(B5,{value:o,onValueChange:c,children:[h.jsx(_r,{className:"max-h-56 overflow-y-auto","data-project-list":"true",children:C.length?C.map(T=>h.jsx(Zh,{value:T,children:T},T)):h.jsx(ul,{disabled:!0,children:"未找到匹配项目"})}),u && h.jsxs(h.Fragment, {children: [
          h.jsx(Kf, {}),
          h.jsx(_r, {"data-project-actions": "true", children:
            h.jsxs(ul, {"data-project-action": "true", "data-create-project": "true", onSelect: u,
              children: [h.jsx(G9, {"aria-hidden": true}), "新建项目"]})
          })
        ]})]}):t==="skills"?h.jsxs(h.Fragment,{children:[h.jsx(_r,{children:r.map(T=>h.jsx(K9,{checked:l.includes(T),onCheckedChange:()=>c(T),onSelect:A=>A.preventDefault(),children:T},T))}),h.jsx(Kf,{}),h.jsx(_r,{children:h.jsx(ul,{onSelect:()=>v(!1),children:"完成选择"})})]}):h.jsx(B5,{value:o,onValueChange:c,children:r.map(T=>h.jsx(Zh,{value:T,children:T},T))})]})]})}function X5({kind:t,id:n,name:r,folders:o,folderId:l,nodeId:c,onAction:u,onMove:d,canEditRequest=false}){const[m,v]=y.useState(!1);return h.jsxs(WC,{open:m,onOpenChange:v,modal:!1,children:[h.jsx(ZC,{asChild:!0,children:h.jsx("button",{type:"button","data-node-id":c,className:`tree-more ${t==="folder"?"folder-more":""}`,"aria-label":`${r} 更多操作`,onClick:b=>b.stopPropagation(),children:h.jsx("img",{alt:"",src:Et("figma/imgFrame.svg"),width:16,height:16})})}),h.jsxs(QC,{align:"end",sideOffset:6,collisionPadding:12,className:"w-[160px]",onClick:b=>b.stopPropagation(),children:[h.jsxs(_r,{children:[canEditRequest && h.jsx(ul,{onSelect:()=>u("edit-report",t,n),children:"调整需求"}),h.jsx(ul,{onSelect:()=>u("rename",t,n),children:"重命名"}),t==="report"&&h.jsxs(Z9,{children:[h.jsx(Q9,{children:"移动至"}),h.jsx(q9,{children:h.jsx(J9,{collisionPadding:12,className:"w-[224px]",onClick:b=>b.stopPropagation(),children:h.jsx(_r,{children:o.map(b=>h.jsxs(ul,{disabled:b.id===l,onSelect:()=>d(n,b.id),children:[b.name,b.id===l?"（当前项目）":""]},b.id))})})})]})]}),h.jsx(Kf,{}),h.jsx(_r,{children:h.jsx(ul,{variant:"destructive",onSelect:()=>u("delete",t,n),children:"删除"})})]})]})}
export function ReportRowStatus({status}) {
  return status?.dot ? h.jsx("span",{
    className:"writing-report-state","data-state":status.kind,"aria-hidden":true
  }) : null;
}

function s$({workspace:t,closedGroups:n,selectedReport:r,currentFolderId,projectMode:o,onAction:l,onMore:c,onMove:u}){
  const {folders:d,reports:m}=t;
  // The outline can become ready without another workspace write.
  const now=Date.now();
  const nextReady=m.reduce((next,report)=>{
    const state=report.session?.state;
    return state?.phase==="outline-review" && state.outlineReadyAt>now ? Math.min(next,state.outlineReadyAt) : next;
  },Infinity);
  const [,refresh]=y.useReducer(value=>value+1,0);
  y.useEffect(()=>{
    if (!Number.isFinite(nextReady)) return;
    const timer=setTimeout(refresh, Math.max(0,nextReady-Date.now())+10);
    return ()=>clearTimeout(timer);
  },[nextReady]);

  function v(b) {
    const status=window.sessionReports.sidebarStatus(b,now);
    const detail=status ? status.detail+(status.dot?" · 有更新":"") : "";
    const canEditRequest=!window.sessionReports.writingLocked(b);
    return h.jsxs("div",{
      "data-node-id":b.id,"data-report":"true","data-selected":r===b.id,
      className:`report-row ${b.generated?"generated-report":""}`,children:[
        h.jsxs(n4,{children:[
          h.jsx(a4,{asChild:true,children:h.jsxs("button",{
            type:"button",className:"report-row-open","aria-current":r===b.id?"page":undefined,
            "aria-label":detail?b.title+"，"+detail:b.title,onClick:()=>l("report",b.id,status?.dot?status.key:null),children:[
              h.jsx("span",{"data-node-id":b.titleId,"data-report-title":"true",className:"report-row-title",children:b.title}),
              h.jsx(ReportRowStatus,{status})
            ]
          })}),
          h.jsxs(i4,{side:"right",align:"start",sideOffset:10,collisionPadding:12,className:"report-title-tooltip",children:[
            h.jsx("p",{children:b.title}),
            detail && h.jsx("p",{className:"report-title-tooltip-meta",children:detail})
          ]})
        ]}),
        h.jsx(X5,{kind:"report",id:b.id,name:b.title,folders:d,folderId:b.folderId,nodeId:b.moreId,onAction:c,onMove:u,canEditRequest})
      ]
    },b.id);
  }
  return o==="最近"?h.jsx(jm,{delayDuration:300,children:[...m].sort((b,g)=>(g.updatedAt||0)-(b.updatedAt||0)).map(v)}):h.jsxs(jm,{delayDuration:300,children:[d.map(b=>{const g=n.includes(b.name);return h.jsxs("div",{"data-folder-id":b.id,"data-node-id":b.nodeId,"data-closed":g,className:"tree-folder",children:[h.jsxs("div",{className:"tree-folder-heading",children:[h.jsxs("button",{type:"button","data-folder-toggle":"true","data-node-id":b.buttonId,"aria-expanded":!g,onClick:()=>l("group",b.name),children:[h.jsx("span",{"data-node-id":b.iconId,className:"tree-folder-icon",children:h.jsx("img",{alt:"",className:"project-folder-image",src:g?Lw:g6},g?"closed":"open")}),h.jsx("span",{className:"tree-folder-name",title:b.name,style:currentFolderId===b.id?{color:"#2456bb"}:undefined,children:b.name})]}),
    h.jsx("button",{type:"button",className:"tree-more folder-more",style:{marginRight:0},title:"新建会话","aria-label":"在"+b.name+"中新建会话",onClick:()=>l("projectSession",b.id),children:h.jsx(G9,{size:15,"aria-hidden":"true"})}),
    h.jsx(X5,{kind:"folder",id:b.id,name:b.name,folders:d,onAction:c,onMove:u})]}),h.jsx("div",{className:"tree-folder-reports","aria-hidden":g,children:h.jsx("div",{className:"tree-folder-reports-inner",inert:g,children:m.filter(x=>x.folderId===b.id).map(v)})})]},b.id)}),d.length===0&&h.jsx("p",{className:"tree-empty",children:"暂无写作项目，可在上方项目下拉菜单中新建。"})]})}function l$({className:t,...n}){return h.jsx("div",{"data-slot":"card",className:Ve("flex flex-col gap-6 rounded-xl border bg-card py-6 text-card-foreground shadow-sm",t),...n})}function _o({className:t,...n}){return h.jsx("div",{"data-slot":"card-header",className:Ve("@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-2 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6",t),...n})}function $o({className:t,...n}){return h.jsx("div",{"data-slot":"card-title",className:Ve("leading-none font-semibold",t),...n})}function rl({className:t,...n}){return h.jsx("div",{"data-slot":"card-description",className:Ve("text-sm text-muted-foreground",t),...n})}function c$({className:t,...n}){return h.jsx("div",{"data-slot":"card-action",className:Ve("col-start-2 row-span-2 row-start-1 self-start justify-self-end",t),...n})}function Zs({className:t,...n}){return h.jsx("div",{"data-slot":"card-content",className:Ve("px-6",t),...n})}function Qs({className:t,...n}){return h.jsx("div",{"data-slot":"card-footer",className:Ve("flex items-center px-6 [.border-t]:pt-6",t),...n})}const u$=z1("inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-full border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-[color,box-shadow] focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3",{variants:{variant:{default:"bg-primary text-primary-foreground [a&]:hover:bg-primary/90",secondary:"bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90",destructive:"bg-destructive text-white focus-visible:ring-destructive/20 dark:bg-destructive/60 dark:focus-visible:ring-destructive/40 [a&]:hover:bg-destructive/90",outline:"border-border text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground",ghost:"[a&]:hover:bg-accent [a&]:hover:text-accent-foreground",link:"text-primary underline-offset-4 [a&]:hover:underline"}},defaultVariants:{variant:"default"}});function ig({className:t,variant:n="default",asChild:r=!1,...o}){const l=r?Uw:"span";return h.jsx(l,{"data-slot":"badge","data-variant":n,className:Ve(u$({variant:n}),t),...o})}function tT({className:t,size:n="default",...r}){return h.jsx(wN,{"data-slot":"switch","data-size":n,className:Ve("peer group/switch inline-flex shrink-0 items-center rounded-full border border-transparent shadow-xs transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 data-[size=default]:h-[1.15rem] data-[size=default]:w-8 data-[size=sm]:h-3.5 data-[size=sm]:w-6 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input dark:data-[state=unchecked]:bg-input/80",t),...r,children:h.jsx(CN,{"data-slot":"switch-thumb",className:Ve("pointer-events-none block rounded-full bg-background ring-0 transition-transform group-data-[size=default]/switch:size-4 group-data-[size=sm]/switch:size-3 data-[state=checked]:translate-x-[calc(100%-2px)] data-[state=unchecked]:translate-x-0 dark:data-[state=checked]:bg-primary-foreground dark:data-[state=unchecked]:bg-foreground")})})}const M1=window.WorkbenchSkills.catalog;
const skillDetailCopy = {
  "deep-research": {
  "summary": "支持多阶段研究编排。正式接入时需以项目授权的数据与服务能力为准。",
  "examples": [
    "把研究问题拆成可执行的检索与分析任务。",
    "列出需要交叉核验的关键判断和信源。",
    "汇总已有分析成果并指出仍缺少的证据。"
  ],
  "scenarios": [
    [
      "问题拆解",
      "形成研究问题树"
    ],
    [
      "证据收集",
      "安排信源与交叉核验"
    ],
    [
      "结论综合",
      "区分事实、推断与假设"
    ]
  ]
},
  "strategy": {
    "summary": "组合战略选项比较、赛道优先级研判和风险边界检查。优先调用已授权的专题结论和指标，逐项保留依据。",
    "examples": [
      "比较深圳低空经济三个优先布局方向，并解释推荐与暂缓理由。",
      "评估该赛道是否适合未来三年重点布局，列出关键条件。",
      "为战略建议补充替代方案、退出条件和监测指标。"
    ],
    "scenarios": [
      [
        "方向选择",
        "比较方向、权重与优先级"
      ],
      [
        "资源配置",
        "对照优势短板安排投入"
      ],
      [
        "战略落地",
        "形成阶段任务与判断指标"
      ]
    ]
  },
  "industry": {
    "summary": "优先复用科技专题服务系统已沉淀的链条结论，再补充本次任务所需证据，避免重复从头分析。",
    "examples": [
      "分析低空经济产业链的关键环节、短板与目标企业。",
      "比较大湾区城市在重点产业环节的竞争位置。",
      "识别未来三年的补链机会与需要核实的假设。"
    ],
    "scenarios": [
      [
        "产业链诊断",
        "识别节点、堵点与本地配套"
      ],
      [
        "区域对标",
        "统一口径比较区域能力"
      ],
      [
        "企业筛选",
        "形成企业梯队与纳入理由"
      ]
    ]
  },
  "argument": {
    "summary": "既协助形成论点，也主动暴露证据缺口；观点经用户确认后再进入报告正文。",
    "examples": [
      "论证“优先发展运行服务而非全面布局整机制造”是否成立。",
      "针对核心结论提出最强反方观点和失败条件。",
      "判断现有证据是否足以支持该结论。"
    ],
    "scenarios": [
      [
        "观点形成",
        "将决策问题凝练成可检验论点"
      ],
      [
        "依据审查",
        "检查证据与结论是否匹配"
      ],
      [
        "边界识别",
        "明确成立条件和反例"
      ]
    ]
  },
  "evidence": {
    "summary": "把可信度问题转成可定位的来源缺失、过期资料、口径冲突和人工复核事项。",
    "examples": [
      "检查报告中哪些关键判断缺少直接支撑。",
      "找出过期、口径不一致或彼此冲突的引用。",
      "评估结论证据覆盖度并列出人工核查项。"
    ],
    "scenarios": [
      [
        "提交前检查",
        "检查引用完整度和结论覆盖"
      ],
      [
        "数据更新",
        "识别新数据影响的结论"
      ],
      [
        "证据审阅",
        "核对原文、指标和推断边界"
      ]
    ]
  },
  "technology": {
    "summary": "优先调用专题系统已有技术链阶段结论，并呈现数据更新时间、指标口径与待核验假设。",
    "examples": [
      "比较该领域主要技术路线及其产业化准备程度。",
      "识别未来三年值得关注的技术短板和潜在拐点。",
      "检查论文、专利和产业化指标是否共同支持当前判断。"
    ],
    "scenarios": [
      [
        "路线比较",
        "识别路线差异与关键取舍"
      ],
      [
        "技术窗口",
        "评估趋势、成熟度与不确定性"
      ],
      [
        "研发规划",
        "提出可验证的研发重点"
      ]
    ]
  },
  "policy": {
    "summary": "结合科技信息展示系统政策和区域指标；政策适配结论仍应回到正式政策来源核验。",
    "examples": [
      "筛选适用于科技企业的政策，说明匹配条件和材料要求。",
      "比较相关地区的产业政策重点与适用对象。",
      "分析政策变化是否影响当前布局建议。"
    ],
    "scenarios": [
      [
        "政策比对",
        "识别差异与适用范围"
      ],
      [
        "政策匹配",
        "按主体条件筛选政策"
      ],
      [
        "影响分析",
        "评估政策变化对既有结论的影响"
      ]
    ]
  },
  "writer": {
    "summary": "只负责结构和表达组织，不补造研究事实；证据不足时保留待核查标记。",
    "examples": [
      "把已确认的研究结论整理为领导摘要和完整章节结构。",
      "检查章节之间是否重复、断层或结论不一致。",
      "优化表达，但不要改变事实、口径和结论边界。"
    ],
    "scenarios": [
      [
        "结构编排",
        "组织摘要、结论与分析章节"
      ],
      [
        "表达润色",
        "提升清晰度与阅读节奏"
      ],
      [
        "版本适配",
        "生成决策版和研究版"
      ]
    ]
  }
};

function SkillSelectionIcon({joined=false}) {
  return h.jsx("svg", {
    width:16, height:16, viewBox:"0 0 16 16", className:"text-current", fill:"none", stroke:"currentColor",
    strokeWidth:1.6, strokeLinecap:"round", strokeLinejoin:"round", "aria-hidden":true,
    children:h.jsx("path",{d:joined ? "M3 8.2 6.4 11.5 13 4.8" : "M8 3v10M3 8h10"})
  });
}

function SkillToggleButton({name, applied, onChange}) {
  const label = applied ? "已加入「"+name+"」，点击移除" : "加入「"+name+"」到当前报告";
  return h.jsxs("button", {
    type: "button", className: "skill-task-button", "aria-pressed": applied,
    "aria-label": label, title: label, onClick: () => onChange(name, !applied),
    children: [h.jsx(SkillSelectionIcon, {joined: applied}), applied ? "已加入" : "加入"]
  });
}

function SkillDetailsDialog({skill, detail, applied, onApply, onExample, onClose}) {
  const dialogRef = y.useRef(null);
  const titleRef = y.useRef(null);
  const backdropPress = y.useRef(false);
  const id = y.useId();

  y.useLayoutEffect(() => {
    const dialog = dialogRef.current;
    const opener = document.activeElement;
    dialog.showModal();
    titleRef.current.focus({preventScroll: true});
    return () => {
      if (dialog.open) dialog.close();
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus({preventScroll: true});
    };
  }, []);

  function onBackdrop(event) {
    if (event.target !== event.currentTarget) return false;
    const {left, right, top, bottom} = event.currentTarget.getBoundingClientRect();
    return event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom;
  }

  return h.jsxs("dialog", {
    ref: dialogRef, className: "skill-detail-dialog",
    "aria-labelledby": id + "-title", "aria-describedby": id + "-summary",
    onCancel: event => { event.preventDefault(); onClose(); },
    onKeyDown: event => {
      if (event.key !== "Escape") return;
      event.preventDefault(); event.stopPropagation(); onClose();
    },
    onPointerDown: event => { backdropPress.current = onBackdrop(event); },
    onClick: event => {
      if (backdropPress.current && onBackdrop(event)) onClose();
      backdropPress.current = false;
    },
    children: [
      h.jsxs("header", {className: "skill-detail-header", children: [
        h.jsx("span", {className: "skill-gallery-icon skill-detail-icon", "data-category":skill.category,
          children: h.jsx("img", {src: skill.icon, alt: ""})}),
        h.jsxs("div", {className:"skill-detail-info", children: [
          h.jsxs("div", {className:"skill-detail-name", children:[
            h.jsx("h2", {ref: titleRef, id: id + "-title", className: "skill-detail-title", tabIndex: -1, children: skill.name}),
            h.jsx("span", {className:"skill-card-category", children:skill.category})
          ]}),
          h.jsx("div", {className: "skill-detail-meta", children:
            h.jsx("time", {dateTime: skill.updated, children: "更新于 " + skill.updated})
          })
        ]}),
        h.jsx("button", {type:"button", className:"skill-detail-dismiss", "aria-label":"关闭", onClick:onClose,
          children:h.jsx($w, {size:20, strokeWidth:1.8, "aria-hidden":true})})
      ]}),
      h.jsxs("div", {className: "skill-detail-body", tabIndex: 0, role: "region", "aria-label": "技能说明与用法", children: [
        h.jsx("p", {id: id + "-summary", className: "skill-detail-summary", children: detail.summary}),
        h.jsxs("section", {className: "skill-detail-section", children: [
          h.jsx("h3", {children: "可以这样用"}),
          h.jsx("ul", {className: "skill-detail-examples", children:
            detail.examples.map(example => h.jsx("li", {children: h.jsxs("button", {
              type: "button", onClick: () => onExample(example),
              title: "将示例填入报告需求", "aria-label": "填入报告需求：" + example,
              children: [
                h.jsx("span", {children: example}),
                h.jsx("span", {className: "skill-example-insert", "aria-hidden": true, children: "填入"})
              ]
            })}, example))})
        ]}),
        h.jsxs("section", {className: "skill-detail-section", children: [
          h.jsx("h3", {children: "适用场景"}),
          h.jsx("dl", {className: "skill-detail-scenarios", children: detail.scenarios.map(([name, description]) =>
            h.jsxs("div", {children: [h.jsx("dt", {children: name}), h.jsx("dd", {children: description})]}, name))})
        ]})
      ]}),
      h.jsxs("footer", {className: "skill-detail-footer", children: [
        h.jsx("button", {type:"button",className:"skill-detail-close",onClick:onClose,children:"取消"}),
        h.jsx("button", {type:"button",className:"skill-detail-primary",disabled:applied,onClick:()=>{onClose();onApply();},children:applied?"已应用":"应用到报告"})
      ]})
    ]
  });
}

for (const skill of M1) if(skill.detail) skillDetailCopy[skill.id]=skill.detail;

function SkillGallery({ taskSkills, onChangeSkill, onApplySkill, onUseExample }) {
  const [category, setCategory] = y.useState("全部");
  const search = y.useRef(null);
  const categoryStrip = y.useRef(null);
  const [selectedSkill, setSelectedSkill] = y.useState(null);
  const [query, setQuery] = y.useState("");
  const [type,setType]=y.useState("业务");
  const skillCategories=["全部", ...galleryCategories[type]];
  function switchType(next){
    if(next===type) return;
    setType(next);
    setCategory("全部");
    categoryStrip.current.scrollLeft=0;
  }
  const term = query.trim().toLocaleLowerCase();
  const visibleSkills = M1.filter(skill => {
    if(skill.type!==type) return false;
    if (category !== "全部" && category !== skill.category) return false;
    const terms = [skill.name, skill.category, skill.description, skill.creator, ...skill.tags,
      ...skillDetailCopy[skill.id].scenarios.flat()];
    return !term || terms.join(" ").toLocaleLowerCase().includes(term);
  });


  function resetFilters() {
    setQuery("");
    setCategory("全部");
    categoryStrip.current.scrollLeft = 0;
    search.current.focus({preventScroll:true});
  }

  function renderCard(skill) {
    const { name, icon, description } = skill;
    const headingId = "skill-" + name;
    const isOpen = selectedSkill?.name === name;
    const applied = taskSkills.includes(name);
    return h.jsxs(l$, {
      className: "skill-card", "data-skill": name, role: "article", "aria-labelledby": headingId,
      onClick: event => {
        if (event.target.closest("button") || window.getSelection()?.toString()) return;
        event.currentTarget.querySelector(".skill-card-title-button")?.focus({preventScroll:true});
        setSelectedSkill(skill);
      },
      children: [
        h.jsxs(_o, { children: [
          h.jsxs($o, { role: "heading", "aria-level": 3, children: [
            h.jsx("span", {className:"skill-gallery-icon", "data-category":skill.category,
              children:h.jsx("img", {src:icon, alt:"", width:20, height:20})}),
            h.jsx("button", {
              type: "button", className: "skill-card-title-button",
              "aria-label": name + "详情", "aria-haspopup": "dialog", "aria-expanded": isOpen,
              onClick: event => {
                event.currentTarget.focus({ preventScroll: true });
                setSelectedSkill(skill);
              },
              children: h.jsx("span", {id: headingId, children: name})
            }),
            h.jsx("span", {className:"skill-card-category", children:skill.category})
          ] }),
          h.jsx(c$, { className: "skill-detail-actions", children: h.jsx(SkillToggleButton, {
            name, applied, onChange: onChangeSkill
          }) })
        ] }),
        h.jsx(Zs, {children: h.jsx(rl, {children: description})})
      ]
    }, name);
  }

  return h.jsxs(h.Fragment, { children: [
    h.jsxs("header", {className:"resource-header", children:[
      h.jsxs("div", {className:"skill-gallery-toolbar", children:[
        h.jsxs("div", {className:"skill-gallery-heading", children:[
          h.jsx("h2", {"data-node-id":"7:67", children:
            h.jsx("button", {type:"button", "data-node-id":"7:64", title:"重置技能筛选", onClick:resetFilters, children:"技能广场"})
          }),
          taskSkills.length > 0 && h.jsx("span", {className:"skill-selection-count", role:"status", children:"已选 "+taskSkills.length+" 个"})
        ]}),
        h.jsx(GalleryControls,{kind:"技能",query,setQuery,type,onType:switchType,search})
      ]}),
      h.jsx(SkillCategoryStrip, {strip:categoryStrip,label:type==="业务"?"业务分类":"方法族",children:skillCategories.map(item=>
        h.jsx("button", {type:"button","aria-pressed":item===category,onClick:()=>setCategory(item),children:item},item))},type)
    ]}),
    visibleSkills.length
      ? h.jsx("section", {className:"skill-grid", "aria-label":"技能列表", children:visibleSkills.map(renderCard)})
      : h.jsxs("div", {className:"skill-search-empty", children:[
          h.jsx("p", {role:"status", children:"没有找到匹配的技能"}),
          h.jsx("button", {type:"button",onClick:resetFilters,children:"清空筛选"})
        ]}),
    selectedSkill && h.jsx(SkillDetailsDialog, {
      skill: selectedSkill, detail: skillDetailCopy[selectedSkill.id],
      applied: taskSkills.includes(selectedSkill.name),
      onApply: () => onApplySkill(selectedSkill.name),
      onExample: example => { onUseExample(selectedSkill.id,example); setSelectedSkill(null); },
      onClose: () => setSelectedSkill(null)
    })
  ] });
}

const d$={folders:[{id:"low-altitude",name:"低空经济战略研究",nodeId:"1:101",buttonId:"1:102",iconId:"1:103"},{id:"emerging",name:"新兴产业布局",nodeId:"1:136",buttonId:"1:137",iconId:"1:138"},{id:"independent",name:"独立报告",nodeId:"1:271",buttonId:"1:272",iconId:"1:273"}],reports:[{id:"1:109",title:"深圳低空经济产业链战略研究",type:"战略分析报告",folderId:"low-altitude",titleId:"1:110",tagId:"1:112",moreId:"1:113",notified:!0},{id:"1:119",title:"大湾区低空经济区域竞争比较",type:"研究报告",folderId:"low-altitude",titleId:"1:120",tagId:"1:122"},{id:"1:128",title:"低空飞行服务重点企业筛选",type:"洞察报告",folderId:"low-altitude",titleId:"1:129",tagId:"1:131"},{id:"1:144",title:"未来产业方向优先级分析",type:"战略分析报告",folderId:"emerging",titleId:"1:145",tagId:"1:147"},{id:"1:153",title:"具身智能产业发展趋势研判",type:"洞察报告",folderId:"emerging",titleId:"1:154",tagId:"1:156"},{id:"1:279",title:"未来产业方向优先级分析",type:"战略分析报告",folderId:"independent",titleId:"1:280",tagId:"1:282"},{id:"1:288",title:"具身智能产业发展趋势研判",type:"洞察报告",folderId:"independent",titleId:"1:289",tagId:"1:291"}]},Wd="gkx-writing-prototype:workspace-v1";
function gd() {
  let saved = null;
  let hasStoredWorkspace = false;
  try {
    const raw = localStorage.getItem(Wd);
    hasStoredWorkspace = raw !== null;
    const candidate = window.sessionReports.normalizeWorkspace(JSON.parse(raw));
    if (Array.isArray(candidate?.folders) && Array.isArray(candidate.reports) &&
        candidate.folders.every(folder => typeof folder.id === "string" && typeof folder.name === "string") &&
        candidate.reports.every(report => typeof report.id === "string" && typeof report.title === "string" &&
          typeof report.type === "string" && candidate.folders.some(folder => folder.id === report.folderId))) {
      saved = candidate;
    }
  } catch {}
  const examples = window.workbenchExample;
  const workspace = saved || (examples ? examples.addTo(d$) : d$);
  const ready = examples ? examples.prepareHistory(workspace) : workspace;
  if (!hasStoredWorkspace || (saved && ready !== saved)) {
    try {
      localStorage.setItem(Wd, JSON.stringify(ready));
      window.sessionReports.resumeGeneration();
    } catch {}
  }
  return ready;
}
const {KnowledgeLibrary} = createKnowledgeLibrary(y,{Root:WC,Trigger:ZC,Content:QC,Item:ul,Portal:q9});
const ResearchControls = createResearchControls(y,ml.createPortal);
const ComposerAddMenu = createComposerAddMenu(y,{Root:WC,Trigger:ZC,Content:QC,Item:ul,Separator:Kf,Sub:Z9,SubTrigger:Q9,SubContent:J9,Portal:q9});
const MetricLibrary = createMetricLibrary(y);
const libraryTitles = {knowledge:"知识库", metrics:"指标库", models:"模型管理", templates:"模板库", skills:"技能广场"};
function LibrarySelect({label, value, options, onValueChange, disabled = false, hideHeading = false}) {
  const trigger = y.useRef(null);
  const [open, setOpen] = y.useState(false);
  const [portalContainer, setPortalContainer] = y.useState(null);
  const selected = options.find(option => option.value === value);
  const selectedLabel = selected?.label ?? "";

  function changeOpen(nextOpen) {
    if (nextOpen) {
      // A native modal makes body-level portals inert. Its own top layer hosts this menu.
      setPortalContainer(trigger.current?.closest("dialog[open]") ?? null);
    }
    setOpen(nextOpen);
  }

  return h.jsxs(WC, {open, onOpenChange: changeOpen, modal: false, children: [
    h.jsx(ZC, {asChild: true, ref: trigger, disabled, children:
      h.jsx("button", {
        type: "button", className: "lib-select-trigger",
        "aria-label": label + "，" + selectedLabel,
        onClick: event => { if (event.detail === 0) changeOpen(!open); },
        children: h.jsx("span", {className: "lib-select-value", children: selectedLabel})
      })
    }),
    h.jsxs(QC, {
      portalContainer, className: "lib-select-menu", align: "start",
      sideOffset: 6, collisionPadding: 8, loop: true,
      "aria-label": label, "aria-labelledby": undefined,
      onEscapeKeyDown: event => { event.preventDefault(); setOpen(false); },
      children: [
        !hideHeading && h.jsx(_r, {children: h.jsx(W9, {children: label})}),
        !hideHeading && h.jsx(Kf, {}),
        h.jsx(B5, {value, onValueChange, children: options.map(option =>
          h.jsx(Zh, {
            value: option.value, textValue: option.label, disabled: option.disabled,
            children: option.label
          }, option.value)
        )})
      ]
    })
  ]});
}
function libraryTemplate(context) {
  if (!context) return null;
  return context.templateSpec || (context.template_id && lookupTemplate(context.template_id)) || (context.template && context.template !== "不使用模板" && lookupTemplate(context.template)) || null;
}
function libraryTemplateFields(template) {
  return {template_id:template?.id || null,template_version:template ? (template.version || 1) : null,templateSpec:template};
}
function librarySections(context) {
  const template = libraryTemplate(context);
  return template?.outline?.filter(section => section.title?.trim()) || [];
}
function libraryMarkdownOutline(context) {
  return librarySections(context).map(section => [
    "## " + section.title, section.body, ...(section.children || []).map(title => "### " + title)
  ].filter(Boolean).join("\n\n")).join("\n\n");
}
function LibraryOutline({context,sections=librarySections(context)}) {
  return sections.map((section,index) => h.jsxs("section",{children:[
    h.jsx("h3",{children:section.title}), section.body && h.jsx("p",{children:section.body}),
    (section.children || []).map((child,childIndex)=>h.jsx("h4",{children:child},childIndex))
  ]},index));
}
function mergeLibraryFiles(previous, additional) {
  const result = [...(previous || [])];
  for (const file of additional || []) {
    const index = result.findIndex(item => file.id ? item.id === file.id : !item.id && item.name === file.name && item.text === file.text);
    if (index < 0) result.push(file);
    else result[index] = file;
  }
  return result;
}
function LinkedLibraryFiles({files}) {
  if (!files?.length) return null;
  return h.jsxs("section",{className:"lib-linked-files",children:[
    h.jsx("h3",{children:"关联资料"}),
    files.map((file,index) => h.jsxs("details",{children:[
      h.jsx("summary",{children:file.name}), file.sourceLabel && h.jsx("small",{children:file.sourceLabel}),
      file.text ? h.jsx("pre",{children:file.text}) : h.jsx("p",{children:"当前资料未提供可读取的正文。"})
    ]},file.id || index))
  ]});
}
const composerSkillDraftKey = "gkx-writing-prototype:composer-skills";
const {validTaskSkills, taskSkillFields} = window.WorkbenchSkills;
function restoredComposer(workspace, launch) {
  try {
    const draft=JSON.parse(sessionStorage.getItem(composerSkillDraftKey));
    const folder=workspace.folders.find(item=>item.id===draft?.folderId);
    if (!folder || !Array.isArray(draft.skills) || typeof draft.prompt!=="string") return launch;
    if (launch?.sourceTaskId && draft.sourceTaskId !== launch.sourceTaskId) return launch;
    if (draft.sourceTaskId) {
      const source=workspace.reports.find(report=>report.id===draft.sourceTaskId && report.folderId===folder.id);
      if (!source) return launch;
      if (window.sessionReports.writingLocked(source)) {
        if (window.sessionReports.sameRequest(draft,source,workspace)) return launch;
        return {...draft,sourceTaskId:null,project:folder.name};
      }
    }
    return {...draft,project:folder.name};
  } catch {return launch;}
}
function composerResearchFrom(record) {
  const research=researchFrom(record);
  const {focusDomain, ...current}=research;
  return {...current,focusDomains:readFocusDomains(research).slice(-1)};
}
const {UploadFlow:TemplateUploadFlow,ComposerDropZone}=createTemplateUpload(y);
const TemplateLibrary=createTemplateLibrary(y,LibrarySelect);
const {Preview:TemplatePreview}=createPreviewParts(y);
const useReportTemplates=createUseReportTemplates(y);
function h$({onStartClarification:t,initialLaunch:n,returningToDraft=false,workflowActive:r=!1,onResetClarification:o,composerSeed:l,projectId,sessionHeader,libraryPage,onShowComposer}){const[c,setWorkspace]=y.useState(gd),[composer]=y.useState(()=>restoredComposer(c,r ? null : n)),previousLaunch=y.useRef(n),d=c.folders.map(te=>te.name),[v,b]=y.useState((composer==null?void 0:composer.prompt)||""),modelSelection=useWritingModel(composer),C=modelSelection.selected?.name || "",[A,R]=y.useState((composer==null?void 0:composer.project)||d[0]||"选择写作项目"),[_,L]=y.useState("项目"),[I,Y]=y.useState(!1),[U,de]=y.useState(()=>window.matchMedia("(max-width:760px)").matches),[me,ue]=y.useState([]),[X,le]=y.useState(""),
    [taskContextId,setTaskContextId]=y.useState(composer?.sourceTaskId || null),
    composerFolderId=c.folders.find(folder=>folder.name===A)?.id,
    [taskSkills,setTaskSkills]=y.useState(()=>validTaskSkills(composer?.skills)),
    [research,setResearch]=y.useState(()=>composerResearchFrom(composer)),
    [pickerEntry,setPickerEntry]=y.useState(null),
    [pickerOpenRequest,setPickerOpenRequest]=y.useState(null),
    pickerSequence=y.useRef(0),
    composerAddTrigger=y.useRef(null),
    composerLocalUpload=y.useRef(null),
    [sendingResearch,setSendingResearch]=y.useState(false),
    [uploadingResearch,setUploadingResearch]=y.useState(false),
    [draftRevision,setDraftRevision]=y.useState(0),
    uploadContext=JSON.stringify([composerFolderId||"",taskContextId||"",draftRevision]),
    [composerUploads,setComposerUploads]=y.useState(null),
    uploadOrder=y.useRef({context:null,ids:[]}),
    researchSubmission=y.useRef(false),[O,Z]=y.useState(null),[J,re]=y.useState(""),[se,ve]=y.useState(null),[be,ye]=y.useState(!1),[Se,F]=y.useState(100),[ne,ze]=y.useState(null),[Ne,St]=y.useState(""),[Mt,Rt]=y.useState(""),ut=y.useRef(null),Vt=y.useRef(null);y.useEffect(() => {
    function refreshWorkspace() { setWorkspace(gd()); }
    function syncStorage(event) { if (event.key === Wd || event.key === null) refreshWorkspace(); }
    window.addEventListener("gkx-report-updated", refreshWorkspace);
    window.addEventListener("storage", syncStorage);
    return () => {
      window.removeEventListener("gkx-report-updated", refreshWorkspace);
      window.removeEventListener("storage", syncStorage);
    };
  },[]),y.useEffect(()=>{if(!r && n!==previousLaunch.current){previousLaunch.current=n;if(n && !returningToDraft)b(n.prompt)}},[n,r,returningToDraft]),y.useEffect(()=>{
    if (!l) return;
    const folder = l.folderId && gd().folders.find(item=>item.id===l.folderId);
    if (folder) R(folder.name);
    b(l.prompt);
    setTaskSkills(validTaskSkills(l.skills));
    setResearch(composerResearchFrom(l));
    setDraftRevision(count=>count+1);
    setTaskContextId(l.sourceTaskId || null);
  },[l]),y.useEffect(()=>{const te=window.matchMedia("(max-width:760px)"),pe=()=>de(te.matches);return te.addEventListener("change",pe),()=>te.removeEventListener("change",pe)},[]),y.useEffect(()=>{var te,pe;O&&ut.current&&!ut.current.open&&(Vt.current=document.activeElement,ut.current.showModal()),!O&&((te=ut.current)!=null&&te.open)&&(ut.current.close(),(pe=Vt.current)==null||pe.focus())},[O]),y.useEffect(()=>{if(J){const te=window.setTimeout(()=>re(""),J.props?.["data-duration"]??3200);return()=>window.clearTimeout(te)}},[J]),y.useEffect(()=>{if(!be)return;const te=window.setInterval(()=>F(pe=>Math.min(100,pe+20)),400);return()=>window.clearInterval(te)},[be]),y.useEffect(()=>{if(!(!be||Se<100||!se)){ye(!1);try{localStorage.setItem("gkx-writing-prototype:last-draft",JSON.stringify(se))}catch{}Z(te=>(te==null?void 0:te.kind)==="generating"?{kind:"draft",title:"报告创作预览"}:te),re("报告草稿演示已完成")}},[Se,be,se]),y.useEffect(()=>{ne&&saveLibraryWorkspace(te=>({...te,reports:te.reports.map(pe=>pe.id===ne?{...pe,progress:Se}:pe)}))},[ne,Se]),y.useEffect(()=>{if(se&&!be)try{localStorage.setItem("gkx-writing-prototype:last-draft",JSON.stringify(se))}catch{}},[se,be]);const Jt=()=>requestAnimationFrame(()=>{var te;return(te=document.querySelector('[data-node-id="7:62"]'))==null?void 0:te.focus()});
const [templateScreen,setTemplateScreen]=y.useState(null);
const templateAttachmentDrop=y.useRef(null);
const reportTemplates=useReportTemplates({
  scope:JSON.stringify([composerFolderId || "",taskContextId || ""]),
  prompt:v,setPrompt:b,active:!r,notify:re
});
y.useLayoutEffect(()=>{
  reportTemplates.dispatch({type:libraryPage==="templates"?"ENTER_LIBRARY":"LEAVE_LIBRARY"});
},[libraryPage,composerFolderId,taskContextId]);
const [compactDesktop,setCompactDesktop]=y.useState(()=>matchMedia("(min-width:1181px) and (max-width:1419px)").matches);
y.useLayoutEffect(()=>{
  const narrow=matchMedia("(max-width:1180px)");
  const compact=matchMedia("(min-width:1181px) and (max-width:1419px)");
  function syncViewport(){
    setCompactDesktop(compact.matches);
    reportTemplates.dispatch({type:"VIEWPORT",narrow:narrow.matches});
  }
  syncViewport();
  narrow.addEventListener("change",syncViewport);compact.addEventListener("change",syncViewport);
  return ()=>{narrow.removeEventListener("change",syncViewport);compact.removeEventListener("change",syncViewport);};
},[composerFolderId,taskContextId]);
const [flightFrom,setFlightFrom]=y.useState(null);
function editPrompt(text,replacedRange) {
  reportTemplates.dispatch({type:"EDIT",prompt:text,replacedRange});
}
function templateToast(message,undoLabel) {
  if (!undoLabel) { re(message); return; }
  re(h.jsxs(h.Fragment,{children:[message,h.jsx("button",{
    className:"report-template-undo",type:"button",children:"撤销",onClick:()=>{
      const restored=reportTemplates.dispatch({type:"UNDO"});
      re(restored.templateName ? "已恢复为「"+restored.templateName+"」" : "");
    }
  })]}));
}
function toggleTemplateMode(enabled) {
  const previous=reportTemplates.draft;
  reportTemplates.dispatch({type: enabled ? "OPEN":"CLOSE"});
  if (!enabled && previous.tpl) templateToast("已关闭运用模板，并移除「"+previous.templateName+"」",true);
}
const [activeExpert,setActiveExpert]=y.useState(null);
const lastExpertExample=y.useRef("");
y.useEffect(()=>{setActiveExpert(null);lastExpertExample.current=""},[uploadContext]);
const [expertCategory,setExpertCategory]=y.useState("全部");

function applyTemplate(item, origin) {
  const before=reportTemplates.draft.tpl;
  setFlightFrom(origin?.getBoundingClientRect?.() || (origin?.width ? origin : null));
  const fromLibrary=reportTemplates.draft.view==="library";
  reportTemplates.dispatch({type:"APPLY",template:item});
  if (fromLibrary) onShowComposer();
  requestAnimationFrame(()=>{
    const input=document.querySelector('.template-workspace .report-template-entry textarea');
    if (input && input.value===item.prompt) {
      input.focus({preventScroll:true});
      input.setSelectionRange(input.value.length,input.value.length);
    }
  });
  reportTemplates.recordUse(item.id);
  if (before && before!==item.id) templateToast("已替换为「"+item.name+"」，提示词已更新",true);
}
function cancelTemplate() {
  const old=reportTemplates.draft;
  reportTemplates.dispatch({type:"CANCEL"});
  templateToast("已取消使用「"+old.templateName+"」");
}
function openLibrary(page,entry=null) {
  if (page !== "knowledge" && page !== "metrics" && page !== "templates" && page !== "skills") return;
  setPickerEntry(entry);
  setPickerOpenRequest(null);
  if (projectId) history.replaceState({...history.state,libraryReturnProject:projectId},"",location.href);
  if (U) Y(false);
  location.hash = "/library/" + page;
}
function openPicker(request) {
  setPickerOpenRequest({...request,nonce:++pickerSequence.current});
}
function chooseUploadSource(source) {
  if(source==="local") composerLocalUpload.current?.click();
  else if(source==="official" || source==="personal") openPicker({scope:source});
}
function enterPickerLibrary(entry) {
  openLibrary("knowledge",{...entry,pending:knowledgeSelection(entry.pending ?? research),nonce:++pickerSequence.current});
}
function updatePickerSelection(update) {
  setPickerEntry(current=>{
    if (!current) return null;
    const before={...research,...current.pending};
    const after=typeof update==="function" ? update(before) : update;
    return {...current,pending:knowledgeSelection(after)};
  });
}
function reconcileKnowledge(update) {
  setResearch(update);
  updatePickerSelection(update);
}
function returnToPicker(context) {
  if(!pickerEntry)return;
  const request={...pickerEntry};
  if(context?.scope==="official" || context?.scope==="personal") {
    if(request.scope!==context.scope) { request.expanded=[];request.query="";request.fileId=undefined; }
    request.scope=context.scope;
    request.baseId=context.baseId;
  }
  setPickerEntry(null);
  onShowComposer();
  openPicker(request);
}
function showComposer() {
  if (libraryPage) { setPickerEntry(null); onShowComposer(); }
  requestAnimationFrame(()=>{
    document.querySelector('[data-node-id="1:270"]')?.scrollIntoView({block:"center"});
    document.querySelector('[data-node-id="7:62"]')?.focus({preventScroll:true});
  });
}
y.useEffect(()=>{
  if (r || libraryPage) return;
  try {
    sessionStorage.setItem(composerSkillDraftKey,JSON.stringify({folderId:composerFolderId,sourceTaskId:taskContextId,
      skills:taskSkills,prompt:v,model:C,modelId:modelSelection.id,modelMode:modelSelection.mode,research}));
  } catch {
    try {sessionStorage.removeItem(composerSkillDraftKey);} catch {}
  }
},[r,libraryPage,composerFolderId,taskContextId,taskSkills,v,C,modelSelection.id,modelSelection.mode,research]);
function applyComposerSkill(name) {
  if (!taskSkills.includes(name)) setTaskSkill(name,true);
  showComposer();
}
function setTaskSkill(name, include) {
  if (!M1.some(skill => skill.name===name)) return;
  setTaskSkills(previous => include
    ? (previous.includes(name) ? previous : [...previous,name])
    : previous.filter(skill => skill!==name));
}
function useSkillExample(id, text) {
  if (!skillDetailCopy[id]?.examples.includes(text)) return;
  b(previous => previous.includes(text) ? previous : previous.trim() ? previous.trimEnd()+"\n\n"+text : text);
  showComposer();
}
function saveLibraryWorkspace(update) {
  try {
    const next=update(gd());
    localStorage.setItem(Wd,JSON.stringify(next));
    setWorkspace(next);
    return true;
  } catch {
    re("本机未能保存更改，请检查存储空间后重试。");
    return false;
  }
}
function editLinkedReport(report) {
  Z(null);
  if (report && window.sessionReports.again(report.id)) return;
  if (r) o?.();
  showComposer();
}
function enterProject(folderId) {
  const latest = gd();
  let folder = latest.folders.find(item => item.id === folderId);
  if (!folder && folderId === "independent") {
    folder = latest.folders.find(item => item.name === "独立报告") || {id: "independent", name: "独立报告"};
    if (!latest.folders.includes(folder) && !saveLibraryWorkspace(previous => ({...previous, folders: [...previous.folders, folder]}))) return;
  }
  if (!folder) { re("该项目已不存在"); return; }
  R(folder.name);
  L("项目");
  ue(closed => closed.filter(name => name !== folder.name));
  setTaskContextId(null);
  setTaskSkills([]);
  setResearch({});
  setDraftRevision(count=>count+1);
  modelSelection.reset();
  b(""); le("");
  showComposer();
}
function beginSession(folderId) {
  o?.();enterProject(folderId);
}
y.useEffect(()=>{
  if (!projectId) return;
  const returningFromLibrary=history.state?.libraryReturnProject===projectId;
  if (!returningFromLibrary || projectId !== composerFolderId) enterProject(projectId);
},[projectId]);
function changeFocusDomain(domain, selected) {
  setResearch(previous=>{
    const active=readFocusDomains(previous).at(-1);
    if(selected ? active===domain : active!==domain)return previous;
    const {focusDomain, ...current}=previous;
    return {...current,focusDomains:selected ? [domain] : []};
  });
}
function updateComposerUploads(rows) {
  const order=uploadOrder.current;
  if(order.context!==uploadContext)uploadOrder.current={context:uploadContext,ids:[]};
  const ids=uploadOrder.current.ids;
  const known=new Set(ids);
  for(const row of rows)if(!known.has(row.id)){ids.push(row.id);known.add(row.id);}
  setComposerUploads({context:uploadContext,rows});
}
function composerReferenceTokens() {
  const saved=researchTokens(research).filter(token=>token.key!=="knowledgeFiles" ||
    !research.knowledgeBases?.some(base=>base.scope===token.scope && base.id===token.baseId));
  const transient=composerUploads?.context===uploadContext?composerUploads.rows:[];
  const ids=uploadOrder.current.context===uploadContext?uploadOrder.current.ids:[];
  const fresh=new Map(transient.map(row=>[row.id,{...row,key:"attachments"}]));
  const before=[],other=[];
  for(const token of saved) {
    if(token.key!=="attachments")other.push(token);
    else if(ids.includes(token.id))fresh.set(token.id,token);
    else before.push(token);
  }
  return [...before,...ids.map(id=>fresh.get(id)).filter(Boolean),...other];
}
async function submitResearch(folderId, chosenModel) {
  if (researchSubmission.current || uploadingResearch) return;
  researchSubmission.current = true;
  setSendingResearch(true);
  try {
    const selection = await resolveSelectedLibraries(research);
    const started = t({prompt:v.trim(), attachments:researchAttachments(selection), research:selection,
      folderId, project:A, model:chosenModel.name, modelId:chosenModel.id, modelName:chosenModel.model || chosenModel.name,
      sourceTaskId:taskContextId, ...taskSkillFields(taskSkills),template:"不使用模板",templateSpec:null,template_id:null,template_version:null,...reportTemplates.reportFields()});
    if (started === false) re("本机任务草稿保存失败，请检查可用空间后重试。");
  } catch {
    re("读取知识库资料失败，请重试。");
  } finally {
    researchSubmission.current = false;
    setSendingResearch(false);
  }
}
function Vn(te,pe="",statusKey){var _e;switch(te){case"collapse":Y(!I);break;
case "returnToComposer":
  if (U) Y(false);
  if (libraryPage==="models") window.dispatchEvent(new Event("workbench:close-model-settings"));
  else { setPickerEntry(null); setPickerOpenRequest(null); onShowComposer(); }
  break;
case "newProject": ma(); break;
case"projectMode":L(pe);break;case "openLibrary": openLibrary(pe); break;
case "group":
  if(libraryPage) {
    const target=c.folders.find(item=>item.name===pe);
    if(target) window.sessionReports.openProject(target.id);
    break;
  }
  if(r){
    const target=c.folders.find(item=>item.name===pe);
    if(target && target.id!==activeFolderId){window.sessionReports.openProject(target.id);break;}
  }
  ue(closed => closed.includes(pe) ? closed.filter(name => name !== pe) : [...closed, pe]);
  if (!r && A !== pe) { R(pe); setTaskContextId(null); setTaskSkills([]); setDraftRevision(count=>count+1); le(""); }
  break;
case "newReport": reportTemplates.reset(); beginSession("independent"); break;
case "projectSession": reportTemplates.reset(); beginSession(pe); break;case "report": {
  const fe=gd().reports.find(report => report.id === pe);
  if (!fe) break;
  le(fe.id);
  const folder = c.folders.find(item => item.id === fe.folderId);
  if (folder) ue(closed => closed.filter(name => name !== folder.name));
  const sessions = window.sessionReports;
  if (sessions.openSession(fe.id) || sessions.again(fe.id)) sessions.markStatusRead(fe.id,statusKey);
  else re("无法打开该会话，请刷新后重试。");
  break;
}case"send":{if(be){Z({kind:"generating",title:"报告生成进度"});return}if(!v.trim()){re("请先填写报告需求"),Jt();return}const chosenModel=modelSelection.forSubmit();
if(!chosenModel){re("请选择已上架的模型后再发送");return}
const fe=c.folders.find(Ie=>Ie.name===A);if(!fe){ma(),re("请先新建写作项目");return}submitResearch(fe.id,chosenModel);break}case"navigation":pe==="战略咨询"?re("当前页面：战略咨询 · 智能创作报告"):Z({kind:"module",title:pe});break;case"utility":Z({kind:"utility",title:pe});break}}function An(te,pe){if(te==="skills"){setTaskSkill(pe,!taskSkills.includes(pe));return}te==="project"&&pe!==A&&(R(pe),setTaskContextId(null),setTaskSkills([])),re(`已选择：${pe}`)}function ma(){St(""),Rt(""),Z({kind:"new-project",title:"新建写作项目"})}function ga(te,pe,_e){
  if (te === "edit-report") { editLinkedReport(gd().reports.find(item => item.id === _e)); return; }
  const fe=pe==="folder"?c.folders.find(Ie=>Ie.id===_e):c.reports.find(Ie=>Ie.id===_e);fe&&(St("name"in fe?fe.name:fe.title),Rt(""),Z({kind:`${te}-${pe}`,title:`${te==="rename"?"重命名":"删除"}${pe==="folder"?"项目":"报告"}`,value:_e}))}function Za(te){if(te.preventDefault(),!O)return;const pe=Ne.trim();if(!pe){Rt("请输入名称");return}if((O.kind==="rename-folder"||O.kind==="new-project")&&c.folders.some(_e=>_e.name===pe&&_e.id!==O.value)){Rt("已有同名项目，请使用其他名称");return}if(O.kind==="new-project"){
  const id="project-"+crypto.randomUUID();
  if (!saveLibraryWorkspace(workspace=>({...workspace,folders:[...workspace.folders,{id,name:pe}]}))) return;
  L("项目");
  if (U) Y(false);
  if (libraryPage || r || projectId) window.sessionReports.openProject(id);
  else {R(pe);setTaskContextId(null);setTaskSkills([]);}
}if(O.kind==="rename-folder"){const _e=c.folders.find(fe=>fe.id===O.value);if(!_e)return;saveLibraryWorkspace(fe=>({...fe,folders:fe.folders.map(Ie=>Ie.id===_e.id?{...Ie,name:pe}:Ie)})),A===_e.name&&R(pe),ue(fe=>fe.map(Ie=>Ie===_e.name?pe:Ie)),ve(fe=>(fe==null?void 0:fe.project)===_e.name?{...fe,project:pe}:fe)}O.kind==="rename-report"&&(saveLibraryWorkspace(_e=>({..._e,reports:_e.reports.map(fe=>fe.id===O.value?{...fe,title:pe,customTitle:true,updatedAt:Date.now()}:fe)})),ne===O.value&&ve(_e=>_e&&{..._e,title:pe})),Z(null),re(O.kind==="new-project"?"已新建写作项目":"名称已更新")}function Zn(){var _e;if(!(O!=null&&O.value))return;const te=O.value,pe=c.reports.filter(fe=>O.kind==="delete-folder"?fe.folderId===te:fe.id===te);if(O.kind==="delete-folder"){const fe=c.folders.find(Ie=>Ie.id===te);saveLibraryWorkspace(Ie=>({...Ie,folders:Ie.folders.filter(Bn=>Bn.id!==te),reports:Ie.reports.filter(Bn=>Bn.folderId!==te)})),(fe==null?void 0:fe.name)===A&&R(((_e=c.folders.find(Ie=>Ie.id!==te))==null?void 0:_e.name)||"选择写作项目"),ue(Ie=>Ie.filter(Bn=>Bn!==(fe==null?void 0:fe.name)))}else saveLibraryWorkspace(fe=>({...fe,reports:fe.reports.filter(Ie=>Ie.id!==te)}));if((O.kind==="delete-folder" && te===composerFolderId) || pe.some(report=>report.id===taskContextId)){setTaskContextId(null);setTaskSkills([])}pe.some(fe=>fe.id===X)&&le(""),pe.some(fe=>fe.id===ne)&&(ye(!1),ze(null),ve(null));try{const fe=JSON.parse(localStorage.getItem("gkx-writing-prototype:last-draft")||"null");pe.some(Ie=>Ie.id===(fe==null?void 0:fe.id))&&localStorage.removeItem("gkx-writing-prototype:last-draft")}catch{}Z(null),re("已删除")}function Oa(te,pe){const _e=c.folders.find(fe=>fe.id===pe);_e&&(saveLibraryWorkspace(fe=>({...fe,reports:fe.reports.map(Ie=>Ie.id===te?{...Ie,folderId:pe,updatedAt:Date.now()}:Ie)})),ue(fe=>fe.filter(Ie=>Ie!==_e.name)),taskContextId===te&&R(_e.name),ne===te&&ve(fe=>fe&&{...fe,project:_e.name}),re(`已移动至${_e.name}`),requestAnimationFrame(()=>{var fe;return(fe=document.querySelector(`[data-node-id="${CSS.escape(te)}"]`))==null?void 0:fe.scrollIntoView({block:"nearest"})}))}function Qa(event){if(!se)return;const te=`# ${se.title}

> 原型草稿：未连接模型服务，以下为报告结构示例。

- 项目：${se.project}
- 类型：${se.type}
- 模型选项：${se.model}
- 模板：${se.template}
- 技能：${validTaskSkills(se.skills).join("、")||"未选择"}

## 写作需求
${se.prompt}

${libraryMarkdownOutline(se) || `## 一、研究背景与目标
待补充研究范围、时间窗口和关键问题。

## 二、证据与分析
待补充权威数据、来源引用和分析过程。

## 三、战略判断与建议
待补充结论、判断依据和实施建议。`}
`;downloadReviewedReport(event,"报告创作草稿.md",te)}function Te(){try{const saved=JSON.parse(localStorage.getItem("gkx-writing-prototype:last-draft")||"null");const te=saved?.workspaceDraft?gd().reports.find(report=>report.id===saved.id)?.draft:saved;te!=null&&typeof te.prompt=="string"?(ve(te),Z({kind:"draft",title:"上次创作草稿"})):re("暂无本地保存的草稿")}catch{re("暂无可读取的本地草稿")}}  const currentRoute=window.sessionReports.readRoute(location.hash);
  const activeReportId = r && currentRoute && currentRoute.kind !== "project" ? currentRoute.id : taskContextId || X;
  const activeFolderId = c.reports.find(report => report.id === activeReportId)?.folderId || composerFolderId;
  const Oe=c.reports.find(te=>te.id===(O==null?void 0:O.value)),st=c.folders.find(te=>te.id===(Oe==null?void 0:Oe.folderId)),Xe=c.folders.find(te=>te.id===(O==null?void 0:O.value)),gt=c.reports.filter(te=>te.folderId===(O==null?void 0:O.value)).length;const references=composerReferenceTokens();
  return h.jsxs(h.Fragment,{children:[h.jsx(tO,{templateUI:{...reportTemplates,skillCatalog:M1,notify:re,
    expertExample:activeExpert?.example,expertBadge:activeExpert && h.jsx(ComposerExpert,{expert:activeExpert,onRemove:()=>setActiveExpert(null)}),
    openLibrary:()=>openLibrary("templates"),
    openUpload:(file,source="panel")=>setTemplateScreen({kind:"upload",file,source}),
    openProgress:item=>setTemplateScreen({kind:"progress",item,source:"panel"}),
    openEditor:item=>setTemplateScreen({kind:"edit",item,source:"panel"}),
    attachFiles:(files,transfer)=>templateAttachmentDrop.current?.(files,transfer),
    openPreview:item=>setTemplateScreen({kind:"preview",item}),toggle:toggleTemplateMode,apply:applyTemplate,cancel:cancelTemplate,
    flightFrom,compactDesktop},renderTokens:[
      ...taskSkills.map(name=>{
        const skill=M1.find(item=>item.name===name);
        const icon=skill?.icon?h.jsx("img",{className:"composer-skill-symbol",src:skill.icon,alt:"",width:16,height:16}):null;
        return h.jsx(ComposerToken,{kind:"task-skill-chip",name,icon,removeLabel:"从输入框移除技能「"+name+"」",onRemove:()=>setTaskSkill(name,false)},name);
      }),
    ],domainTags:readFocusDomains(research).slice(-1).map(name=>{
      const kind=focusDomainOptions.find(choice=>choice.name===name)?.iconKey;
      return h.jsx(ComposerToken,{kind:"focus-domain-chip",name,removeLabel:"从输入框移除领域「"+name+"」",
        icon:h.jsx("span",{className:"research-icon composer-domain-symbol","data-domain-icon":kind,children:h.jsx(FocusDomainIcon,{kind})}),
        onRemove:()=>changeFocusDomain(name,false)},"domain:"+name);
    }),hasReferences:references.length>0,referenceStrip:h.jsx(ComposerReferenceStrip,{tokens:references,onOpen:openPicker,
      onRemove:token=>setResearch(previous=>removeResearchToken(previous,token))}),workflowActive:r,sessionHeader,outlineActive:r && !n?.agentVisualization && c.reports.some(report=>report.id===n?.sessionId && report.session?.state?.phase==="outline-review"),libraryPage,onAction:Vn,prompt:v,setPrompt:editPrompt,model:C || (modelSelection.options.length ? "请重新选择模型" : "暂无可用模型"),modelRequired:!C,project:A,projectMode:_,collapsed:I,closedGroups:me,selectedReport:X,generating:be,mobile:U,projectTree:h.jsx(s$,{workspace:c,closedGroups:me,selectedReport:libraryPage ? null : activeReportId,currentFolderId:libraryPage ? null : activeFolderId,projectMode:_,onAction:Vn,onMore:ga,onMove:Oa}),renderDropdown:(te,pe)=>te==="skills" ? h.jsx(ComposerSkillPicker,{trigger:pe,taskSkills,onChange:setTaskSkill,onGallery:()=>openLibrary("skills")})
  :te==="model" ? h.jsx(WorkbenchModelPicker,{trigger:pe,selection:modelSelection})
  :h.jsx(r$,{kind:te,trigger:pe,options:d,value:A,onChange:_e=>An(te,_e),onCreateProject:ma}),renderComposer:te=>h.jsx(I9,{disabled:r,children:te}),background:h.jsx("div",{className:"galaxy-backdrop","aria-hidden":"true",children:h.jsx(lO,{density:1.1,glowIntensity:.42,flareIntensity:1.7,starSpeed:0,mouseRepulsion:!0,clickWarp:!0,starColors:[],hueShift:140,saturation:1,starSize:.55,twinkleIntensity:.3,speed:1,rotationSpeed:.1,layers:3,direction:"forward",repulsionStrength:2,mouseInteraction:!0,intro:!0,lightMode:!0})}),expertGallery:h.jsx(ExpertGallery,{category:expertCategory,setCategory:setExpertCategory,onSummon:(expert,example)=>{
    const nextExample=example || expertTasks[expert.icon].examples[0];
    const lastExample=lastExpertExample.current;
    lastExpertExample.current=nextExample;
    setActiveExpert({...expert,example:nextExample});
    b(previous=>summonExpertDraft(previous,lastExample,nextExample));
    showComposer();
  }}),skillGallery:h.jsx(SkillGallery,{taskSkills,onChangeSkill:setTaskSkill,onApplySkill:applyComposerSkill,onUseExample:useSkillExample}),
    composerAddMenu:h.jsx(ComposerAddMenu,{
      choices:focusDomainOptions,selected:readFocusDomains(research).at(-1)||"",onDomainChange:changeFocusDomain,onUploadSource:chooseUploadSource,
      triggerRef:composerAddTrigger,renderDomainIcon:kind=>h.jsx(FocusDomainIcon,{kind})
    }),
    sendingResearch:sendingResearch || uploadingResearch,researchControls:h.jsx(ResearchControls,{value:research,onChange:setResearch,onBusyChange:setUploadingResearch,
      localUploadRef:composerLocalUpload,externalDropRef:templateAttachmentDrop,onDropAttached:item=>re("已添加附件「"+item.name+"」"),returnFocusRef:composerAddTrigger,hideTrigger:true,onComposerUploadsChange:updateComposerUploads,
      openRequest:pickerOpenRequest,onRequestHandled:nonce=>setPickerOpenRequest(current=>current?.nonce===nonce?null:current),
      onOpenKnowledge:enterPickerLibrary},uploadContext),
    libraryContent:libraryPage==="templates" ? h.jsx(TemplateLibrary,{model:reportTemplates,
      onBack:onShowComposer,onApply:applyTemplate,onCancel:cancelTemplate,
      onUpload:file=>setTemplateScreen({kind:"upload",source:"library",file}),
      onPreview:item=>setTemplateScreen({kind:"preview",item}),onEditor:item=>setTemplateScreen({kind:"edit",item,source:"library"}),
      onProgress:item=>setTemplateScreen({kind:"progress",item,source:"library"}),onRemove:reportTemplates.remove,notify:re})
      : libraryPage==="metrics" ? h.jsx(MetricLibrary,{}) : libraryPage==="knowledge" ? h.jsx(KnowledgeLibrary,{notify:re,entry:pickerEntry,
      research:pickerEntry ? {...research,...pickerEntry.pending} : research,
      onResearchChange:pickerEntry?updatePickerSelection:setResearch,onReconcileResearch:reconcileKnowledge,onBackToPicker:returnToPicker,
      toggleFileReference:(before,scope,collection,file)=>togglePickerReference({...before,...knowledgeSelection(before)},scope,collection,file)}) : null
  }),
  h.jsx(TemplateUploadFlow,{screen:templateScreen,setScreen:setTemplateScreen,model:reportTemplates,
    skills:M1,onApply:applyTemplate,notify:re}),
  templateScreen?.kind==="preview"&&h.jsx(TemplatePreview,{
    item:reportTemplates.templates.find(item=>item.id===templateScreen.item.id)||templateScreen.item,
    skills:M1,selected:reportTemplates.draft.tpl===templateScreen.item.id,onApply:applyTemplate,onCancel:cancelTemplate,
    onFavorite:reportTemplates.favorite,onClose:()=>setTemplateScreen(null)}),
  J&&h.jsx("div",{className:"toast",role:"status",children:J}),h.jsxs("dialog",{ref:ut,className:"prototype-dialog",onCancel:()=>Z(null),onClick:te=>{if(te.target===te.currentTarget){const pe=te.currentTarget.getBoundingClientRect();(te.clientX<pe.left||te.clientX>pe.right||te.clientY<pe.top||te.clientY>pe.bottom)&&Z(null)}},"aria-labelledby":"dialog-title",children:[h.jsxs("div",{className:"dialog-header",children:[h.jsx("h2",{id:"dialog-title",children:O==null?void 0:O.title}),h.jsx("button",{className:"close-button","aria-label":"关闭弹窗",onClick:()=>Z(null),children:"×"})]}),h.jsxs("div",{className:"dialog-body",children:[((O==null?void 0:O.kind.startsWith("rename-"))||(O==null?void 0:O.kind)==="new-project")&&h.jsxs("form",{onSubmit:Za,children:[h.jsx(il,{children:h.jsxs(kr,{"data-invalid":!!Mt,children:[h.jsx(Dr,{htmlFor:"workspace-name",children:"名称"}),h.jsx(JC,{id:"workspace-name",value:Ne,onChange:te=>{St(te.target.value),Rt("")},"aria-invalid":!!Mt,maxLength:120,onFocus:te=>te.currentTarget.select(),autoFocus:!0}),Mt&&h.jsx(i$,{children:Mt})]})}),h.jsxs("div",{className:"dialog-footer",children:[h.jsx("button",{type:"button",className:"secondary-button",onClick:()=>Z(null),children:"取消"}),h.jsx("button",{type:"submit",className:"primary-button",children:"保存"})]})]}),(O==null?void 0:O.kind.startsWith("delete-"))&&h.jsxs(h.Fragment,{children:[h.jsx("p",{children:O.kind==="delete-folder"?`确定删除项目“${Xe==null?void 0:Xe.name}”吗？`:`确定删除报告“${Oe==null?void 0:Oe.title}”吗？`}),O.kind==="delete-folder"&&gt>0&&h.jsxs("p",{className:"dialog-note",style:{marginTop:12},children:["该项目下的 ",gt," 份报告也会一并删除。"]}),h.jsxs("div",{className:"dialog-footer",children:[h.jsx("button",{className:"secondary-button",onClick:()=>Z(null),children:"取消"}),h.jsx("button",{className:"primary-button danger-button",onClick:Zn,children:"确认删除"})]})]}),(O==null?void 0:O.kind)==="module"&&h.jsxs(h.Fragment,{children:[h.jsx("p",{children:"当前原型已还原「战略咨询 · 智能创作报告」页面。"}),h.jsxs("p",{className:"dialog-note",style:{marginTop:12},children:["设计稿未提供「",O.title,"」页面，暂以入口反馈展示。"]}),h.jsx("div",{className:"dialog-footer",children:h.jsx("button",{className:"primary-button",onClick:()=>Z(null),children:"返回报告创作"})})]}),(O==null?void 0:O.kind)==="utility"&&h.jsx(h.Fragment,{children:O.title==="李科"?h.jsxs(h.Fragment,{children:[h.jsx("p",{children:"李科"}),h.jsx("p",{className:"dialog-note",children:"深圳国际科技信息中心 · 原型演示账号"})]}):O.title==="工作台"?h.jsxs(h.Fragment,{children:[h.jsx("p",{children:"智能创作报告"}),h.jsx("p",{className:"dialog-note",children:"可在此继续查看本机上次保存的报告草稿。"}),h.jsx("button",{className:"option-button",style:{width:"100%"},onClick:Te,children:"查看上次创作草稿"})]}):h.jsx("p",{children:O.title==="待办中心"?"暂无待办事项":"暂无新消息"})}),(O==null?void 0:O.kind)==="existing"&&h.jsxs(h.Fragment,{children:[h.jsx("p",{className:"dialog-note",children:Oe?.knowledgeFiles?.length?"可将本任务的关联资料带入报告创作。":"设计稿中的报告示例；未提供报告正文。"}),h.jsx(LinkedLibraryFiles,{files:Oe?.knowledgeFiles}),h.jsxs("p",{children:["所属项目：",st==null?void 0:st.name]}),Oe?.session?.state?.phase==="executing"&&h.jsxs("p",{className:"generation-status",children:[h.jsx(Nm,{value:Oe.progress,label:"报告生成进度"}),"生成进度：",Oe.progress,"%（演示数据）"]}),h.jsx("div",{className:"dialog-footer",children:h.jsx("button",{className:"primary-button",onClick:()=>editLinkedReport(Oe),children:"填写创作需求"})})]}),(O==null?void 0:O.kind)==="generating"&&h.jsxs(h.Fragment,{children:[h.jsxs("p",{className:"generation-status",children:[h.jsx(Nm,{value:Se,label:"报告生成进度"}),"正在生成：",Se,"%"]}),h.jsx("p",{className:"dialog-note",children:"本地原型进度演示，未连接实际模型服务。完成后可查看报告结构草稿。"}),h.jsx("div",{className:"dialog-footer",children:h.jsx("button",{className:"secondary-button",onClick:()=>Z(null),children:"后台查看进度"})})]}),(O==null?void 0:O.kind)==="draft"&&se&&h.jsxs(h.Fragment,{children:[h.jsx("p",{className:"dialog-note",children:"原型草稿 · 已保存在本机浏览器。未连接模型服务，以下为报告结构示例。"}),h.jsxs("div",{className:"report-preview",children:[h.jsxs("p",{children:["项目：",se.project,"　类型：",se.type]}),h.jsxs("p",{children:["模型选项：",se.model]}),h.jsxs("p",{children:["模板：",se.template,"　技能：",validTaskSkills(se.skills).join("、")||"未选择"]}),h.jsx("h3",{children:"写作需求"}),h.jsx("p",{children:se.prompt}),h.jsx(LinkedLibraryFiles,{files:(Oe || c.reports.find(report=>report.id===se.id))?.knowledgeFiles}),librarySections(se).length?h.jsx(LibraryOutline,{context:se}):h.jsxs(h.Fragment,{children:[h.jsx("h3",{children:"一、研究背景与目标"}),h.jsx("p",{children:"待补充研究范围、时间窗口和关键问题。"}),h.jsx("h3",{children:"二、证据与分析"}),h.jsx("p",{children:"待补充权威数据、来源引用和分析过程。"}),h.jsx("h3",{children:"三、战略判断与建议"}),h.jsx("p",{children:"待补充结论、判断依据和实施建议。"})]})]}),h.jsxs("div",{className:"dialog-footer",children:[h.jsx("button",{className:"secondary-button",onClick:()=>editLinkedReport(c.reports.find(report=>report.id===se.id)),children:window.sessionReports.sessionView(se.id)==="report"?"查看报告":window.sessionReports.sessionView(se.id)==="generating"?"查看进度":"继续编辑"}),h.jsx("button",{className:"primary-button",onClick:Qa,children:"下载草稿"})]})]})]})]})]})}const m$=z1("inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",{variants:{variant:{default:"bg-primary text-primary-foreground hover:bg-primary/90",destructive:"bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:bg-destructive/60 dark:focus-visible:ring-destructive/40",outline:"border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",secondary:"bg-secondary text-secondary-foreground hover:bg-secondary/80",ghost:"hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",link:"text-primary underline-offset-4 hover:underline"},size:{default:"h-9 px-4 py-2 has-[>svg]:px-3",xs:"h-6 gap-1 rounded-md px-2 text-xs has-[>svg]:px-1.5 [&_svg:not([class*='size-'])]:size-3",sm:"h-8 gap-1.5 rounded-md px-3 has-[>svg]:px-2.5",lg:"h-10 rounded-md px-6 has-[>svg]:px-4",icon:"size-9","icon-xs":"size-6 rounded-md [&_svg:not([class*='size-'])]:size-3","icon-sm":"size-8","icon-lg":"size-10"}},defaultVariants:{variant:"default",size:"default"}});function Mn({className:t,variant:n="default",size:r="default",asChild:o=!1,...l}){const c=o?Uw:"button";return h.jsx(c,{"data-slot":"button","data-variant":n,"data-size":r,className:Ve(m$({variant:n,size:r,className:t})),...l})}const vd=[.23,1,.32,1],W5=900,Js=[{id:"test",tool:"bash",title:"Run a command",input:"bun test --filter checkout",reason:"Check the checkout tests before changing the form.",output:["bun test v1.3.0","checkout/cart.test.ts  ✓ 6 passed","checkout/form.test.ts  ✗ 1 failed","7 tests, 1 failure (412ms)"]},{id:"edit",tool:"write_file",title:"Edit a file",input:{path:"app/checkout/form.tsx",changes:"+4 −2"},reason:"Validate the postcode before submitting.",output:["Wrote app/checkout/form.tsx (+4 −2)"]},{id:"clean",tool:"bash",title:"Run a command",input:"rm -rf .next && bun run build",reason:"Clear the stale build cache, then rebuild.",destructive:!0,output:["removed .next","▲ Next.js 16.2.10","Creating an optimized production build","✓ Compiled in 8.4s"]}],g$=380,R1=/bash|shell|terminal|exec|command/,A1=/write|edit|file|patch/,j1=/fetch|web|browse|http|search/,N1=/mail|send|message|post/;function v$(t){const[n,r]=y.useState(()=>Js.slice(0,1).map(g=>({...g,state:"approval-requested",output:[]}))),o=y.useRef(new Set),l=y.useRef(null),c=y.useCallback(()=>{l.current&&(clearTimeout(l.current),l.current=null)},[]);y.useEffect(()=>c,[c]);const u=y.useCallback((g,x)=>{r(S=>S.map(C=>C.id===g?{...C,...x}:C))},[]),d=y.useCallback(()=>{r(g=>{const x=Js[g.length];if(!x)return g;const S=o.current.has(x.tool)&&!x.destructive;return[...g,{...x,state:S?"approval-responded":"approval-requested",output:[]}]})},[]),m=n.find(g=>g.state==="approval-responded");y.useEffect(()=>{var C,z;if(!(t&&m))return;const g=(C=Js.find(E=>E.id===m.id))==null?void 0:C.output,x=((z=m.output)==null?void 0:z.length)??0,S=setTimeout(()=>{if(g&&x<g.length){u(m.id,{output:g.slice(0,x+1)});return}u(m.id,{state:"output-available"}),d()},g$);return()=>clearTimeout(S)},[t,m,u,d]);const v=y.useCallback((g,x,S)=>{const C=Js.find(z=>z.id===g);S&&C&&o.current.add(C.tool),u(g,{state:x?"approval-responded":"output-denied"}),x||(c(),l.current=setTimeout(d,240))},[u,d,c]),b=y.useCallback(()=>{c(),o.current.clear(),r(Js.slice(0,1).map(g=>({...g,state:"approval-requested",output:[]})))},[c]);return{calls:n,respond:v,reset:b}}function b$(t){const n=t.toLowerCase();return R1.test(n)?"text-emerald-600 dark:text-emerald-400":A1.test(n)?"text-violet-600 dark:text-violet-400":j1.test(n)?"text-sky-600 dark:text-sky-400":N1.test(n)?"text-blue-600 dark:text-blue-400":"text-zinc-500 dark:text-zinc-400"}function x$({call:t}){if(t.icon)return h.jsx(h.Fragment,{children:t.icon});const n=t.tool.toLowerCase(),r="size-4";return R1.test(n)?h.jsx(h6,{"aria-hidden":"true",className:r}):A1.test(n)?h.jsx(l6,{"aria-hidden":"true",className:r}):j1.test(n)?h.jsx(c6,{"aria-hidden":"true",className:r}):N1.test(n)?h.jsx(f6,{"aria-hidden":"true",className:r}):h.jsx(m6,{"aria-hidden":"true",className:r})}const y$=t=>{var n;return typeof t=="string"?t:(n=Object.values(t)[0])==null?void 0:n.toString()};function w$({input:t}){return typeof t=="string"?h.jsxs("pre",{className:"overflow-x-auto whitespace-pre-wrap break-all rounded-lg bg-zinc-50 px-3 py-2.5 font-mono text-[13px] text-zinc-900 leading-relaxed ring-1 ring-black/5 dark:bg-white/5 dark:text-zinc-100 dark:ring-white/10",children:[h.jsxs("span",{"aria-hidden":"true",className:"select-none text-zinc-400",children:["$"," "]}),t]}):h.jsx("dl",{className:"grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 rounded-lg bg-zinc-50 px-3 py-2.5 text-[13px] ring-1 ring-black/5 dark:bg-white/5 dark:ring-white/10",children:Object.entries(t).map(([n,r])=>h.jsxs("div",{className:"contents",children:[h.jsx("dt",{className:"text-zinc-500 dark:text-zinc-400",children:n}),h.jsx("dd",{className:"min-w-0 truncate font-mono text-zinc-900 dark:text-zinc-100",children:String(r)})]},n))})}function S$({onConfirm:t}){const[n,r]=y.useState(!1),o=y.useRef(null),l=()=>{o.current&&clearTimeout(o.current),r(!0),o.current=setTimeout(()=>{r(!1),t()},W5)},c=()=>{r(!1),o.current&&clearTimeout(o.current)};y.useEffect(()=>()=>{o.current&&clearTimeout(o.current)},[]);const u="Hold to allow";return h.jsxs("button",{"aria-label":"Allow. Press and hold to confirm",className:"relative h-8 select-none overflow-hidden rounded-full bg-red-50 px-3.5 font-medium text-red-700 text-sm outline-hidden ring-1 ring-red-600/15 focus-visible:ring-2 focus-visible:ring-red-500 dark:bg-red-500/10 dark:text-red-300 dark:ring-red-400/20",onBlur:c,onContextMenu:d=>d.preventDefault(),onKeyDown:d=>{(d.key===" "||d.key==="Enter")&&!d.repeat&&(d.preventDefault(),l())},onKeyUp:d=>{(d.key===" "||d.key==="Enter")&&c()},onPointerCancel:c,onPointerDown:d=>{d.button===0&&l()},onPointerLeave:c,onPointerUp:c,type:"button",children:[u,h.jsx("span",{"aria-hidden":"true",className:"absolute inset-0 flex items-center justify-center bg-red-600 text-white",style:{clipPath:n?"inset(0 0 0 0)":"inset(0 100% 0 0)",transition:n?`clip-path ${W5}ms linear`:"clip-path 200ms cubic-bezier(0.23, 1, 0.32, 1)"},children:u})]})}function C$({call:t,onRespond:n,renderInput:r,renderActions:o}){const[l,c]=y.useState(!1),u=y.useId(),d=y.useId();return h.jsxs("section",{"aria-labelledby":d,className:"rounded-xl bg-white p-3 shadow-[0_1px_2px_rgb(0_0_0/0.04)] outline-hidden ring-1 ring-black/5 dark:bg-zinc-900 dark:ring-white/10","data-call-id":t.id,onKeyDown:m=>{m.key==="Escape"&&n(!1,!1)},tabIndex:-1,children:[h.jsxs("header",{className:"mb-2.5 flex items-center gap-2",children:[!t.hideIcon&&h.jsx("span",{className:Ve("flex size-4 shrink-0 items-center justify-center",t.destructive?"text-red-600 dark:text-red-400":b$(t.tool)),children:h.jsx(x$,{call:t})}),h.jsx("h2",{className:"font-medium text-sm text-zinc-900 dark:text-zinc-100",id:d,children:t.title}),h.jsx("span",{className:"font-mono text-xs text-zinc-400 dark:text-zinc-500",children:t.tool}),t.destructive&&h.jsx("span",{className:"ml-auto rounded-full bg-red-50 px-2 py-0.5 font-medium text-[11px] text-red-600 dark:bg-red-500/10 dark:text-red-400",children:"Destructive"})]}),r?r(t):h.jsx(w$,{input:t.input}),t.reason&&h.jsx("p",{className:"mt-2 text-xs text-zinc-500 leading-relaxed dark:text-zinc-400",children:t.reason}),o?o(t):h.jsxs("div",{className:"mt-3 flex flex-wrap items-center gap-2",children:[t.destructive?h.jsx("span",{className:"text-xs text-zinc-400 dark:text-zinc-500",children:"Asks every time"}):h.jsxs("label",{className:"flex cursor-pointer select-none items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400",htmlFor:u,children:[h.jsx("input",{checked:l,className:"peer sr-only",id:u,onChange:m=>c(m.target.checked),type:"checkbox"}),h.jsx("span",{"aria-hidden":"true",className:"flex size-4 items-center justify-center rounded-[5px] bg-white ring-1 ring-zinc-300 ring-inset transition-colors duration-150 ease-out peer-checked:bg-zinc-900 peer-checked:ring-zinc-900 peer-focus-visible:outline-2 peer-focus-visible:outline-zinc-400 peer-focus-visible:outline-offset-2 dark:bg-transparent dark:ring-zinc-600 dark:peer-checked:bg-white dark:peer-checked:ring-white",children:h.jsx("svg",{"aria-hidden":"true",className:"size-3 text-white dark:text-zinc-900",fill:"none",viewBox:"0 0 12 12",children:h.jsx("path",{d:"M2.5 6.2 5 8.5l4.5-5",pathLength:1,stroke:"currentColor",strokeDasharray:1,strokeDashoffset:l?0:1,strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:1.6,style:{transition:`stroke-dashoffset ${l?200:100}ms cubic-bezier(0.23, 1, 0.32, 1)`}})})}),"Don't ask again for ",h.jsx("code",{className:"font-mono",children:t.tool})]}),h.jsxs("div",{className:"ml-auto flex items-center gap-1.5",children:[h.jsx("button",{className:"h-8 rounded-full px-3.5 text-sm text-zinc-600 outline-hidden transition-colors duration-150 hover:bg-zinc-100 hover:text-zinc-900 focus-visible:ring-2 focus-visible:ring-zinc-400/50 active:bg-zinc-200 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white",onClick:()=>n(!1,!1),type:"button",children:"Deny"}),t.destructive?h.jsx(S$,{onConfirm:()=>n(!0,!1)}):h.jsx("button",{className:"h-8 rounded-full bg-zinc-900 px-4 font-medium text-sm text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.14),0_1px_2px_rgb(0_0_0/0.16)] outline-hidden transition-colors duration-150 hover:bg-zinc-800 focus-visible:ring-2 focus-visible:ring-zinc-400/60 focus-visible:ring-offset-1 active:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:focus-visible:ring-offset-zinc-900 dark:hover:bg-zinc-200",onClick:()=>n(!0,l),type:"button",children:"Allow"})]})]})]})}function T$({state:t}){return t==="approval-responded"?h.jsxs("svg",{"aria-hidden":"true",className:"size-3.5 motion-safe:animate-spin",fill:"none",style:{animationDuration:"0.8s"},viewBox:"0 0 16 16",children:[h.jsx("circle",{className:"stroke-zinc-200 dark:stroke-zinc-700",cx:"8",cy:"8",r:"6.25",strokeWidth:"1.5"}),h.jsx("path",{className:"stroke-zinc-700 dark:stroke-zinc-200",d:"M8 1.75a6.25 6.25 0 0 1 6.25 6.25",strokeLinecap:"round",strokeWidth:"1.5"})]}):t==="output-available"?h.jsx("svg",{"aria-hidden":"true",className:"size-3.5 text-emerald-600 dark:text-emerald-400",fill:"none",viewBox:"0 0 16 16",children:h.jsx(Si.path,{animate:{pathLength:1},d:"M3.5 8.5 6.5 11.5 12.5 4.5",initial:{pathLength:0},stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.75",transition:{duration:.3,ease:vd}})}):h.jsx("svg",{"aria-hidden":"true",className:Ve("size-3.5",t==="output-error"?"text-red-500":"text-zinc-400"),fill:"none",viewBox:"0 0 16 16",children:h.jsx("path",{d:"M4.5 4.5l7 7m0-7-7 7",stroke:"currentColor",strokeLinecap:"round",strokeWidth:"1.75"})})}function E$(t){const n=t.toLowerCase();return R1.test(n)?["Running","Ran"]:A1.test(n)?["Editing","Edited"]:j1.test(n)?["Fetching","Fetched"]:N1.test(n)?["Sending","Sent"]:["正在处理","已完成"]}function z$(t){const[n,r]=E$(t.tool);switch(t.state){case"approval-responded":return n;case"output-denied":return"已取消";case"output-error":return"执行中断";default:return r}}function M$({call:t}){var m,v;const n=t.state,r=n==="approval-responded",o=!!((m=t.output)!=null&&m.length)&&n!=="output-denied",[l,c]=y.useState(!1),u=y.useId(),d=o&&(r||l);return h.jsxs("div",{children:[h.jsxs("button",{"aria-controls":o?u:void 0,"aria-expanded":o?d:void 0,className:"group/line flex w-full items-center gap-2.5 rounded-md py-1.5 text-left text-[13px] leading-5 outline-hidden focus-visible:ring-2 focus-visible:ring-zinc-400/40 disabled:cursor-default",disabled:!o||r,onClick:()=>c(b=>!b),type:"button",children:[h.jsx("span",{className:"flex size-4 shrink-0 items-center justify-center",children:h.jsx(T$,{state:n})}),h.jsx("span",{className:Ve("shrink-0",n==="output-denied"?"text-zinc-400 dark:text-zinc-500":"text-zinc-600 dark:text-zinc-300"),children:z$(t)}),h.jsx("code",{className:Ve("min-w-0 truncate font-mono text-[12.5px]",n==="output-denied"?"text-zinc-400 line-through decoration-zinc-300 dark:text-zinc-500 dark:decoration-zinc-600":"text-zinc-900 dark:text-zinc-100"),children:y$(t.input)}),o&&!r&&h.jsx(xw,{"aria-hidden":"true",className:Ve("ml-auto size-3.5 shrink-0 text-zinc-400 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover/line:text-zinc-600 dark:group-hover/line:text-zinc-300",l&&"rotate-90")})]}),h.jsx(Kc,{initial:!1,children:d&&h.jsx(Si.div,{animate:{height:"auto",opacity:1},className:"overflow-hidden",exit:{height:0,opacity:0},id:u,initial:{height:0,opacity:0},transition:{duration:.22,ease:vd},children:h.jsx("pre",{className:"mb-1.5 ml-6.5 overflow-x-auto rounded-lg bg-zinc-50 px-3 py-2 font-mono text-xs text-zinc-600 leading-5 ring-1 ring-black/5 dark:bg-white/5 dark:text-zinc-400 dark:ring-white/10",children:(v=t.output)==null?void 0:v.join(`
`)})})})]})}function aT({calls:t,onRespond:n,className:r,renderInput:o,renderActions:l}){const c=v$(t===void 0),u=t??c.calls,d=y.useRef(null),m=y.useRef(!1),v=()=>{var T;m.current=!!((T=d.current)!=null&&T.contains(document.activeElement))},b=(T,A,R)=>{v(),t===void 0&&c.respond(T,A,R),n==null||n(T,A,R)},[g]=y.useState(()=>new Set(u.filter(T=>T.state!=="approval-requested").map(T=>T.id))),x=u.filter(T=>T.state==="approval-requested"),S=u.filter(T=>T.state!=="approval-requested"),C=x[0],z=t===void 0&&u.length===Js.length&&x.length===0&&u.every(T=>T.state!=="approval-responded"),E=C==null?void 0:C.id;return y.useEffect(()=>{var R;if(!(E&&m.current))return;m.current=!1;const T=d.current,A=document.activeElement;A&&A!==document.body&&!(T!=null&&T.contains(A))||(R=T==null?void 0:T.querySelector(`[data-call-id="${CSS.escape(E)}"]`))==null||R.focus()},[E]),h.jsx(w1,{reducedMotion:"user",children:h.jsx("div",{className:Ve("w-full max-w-md",r),ref:d,children:h.jsxs("div",{className:"rounded-2xl bg-black/5 p-1.5 dark:bg-white/5",children:[S.length>0&&h.jsx("div",{className:"px-2.5 pt-1 pb-1.5",children:S.map(T=>h.jsx(Si.div,{animate:{opacity:1,height:"auto"},initial:g.has(T.id)?!1:{opacity:0,height:0},transition:{duration:.24,ease:vd},children:h.jsx(M$,{call:T})},T.id))}),h.jsx(Kc,{initial:!1,mode:"popLayout",children:C?h.jsxs(Si.div,{animate:{opacity:1,y:0,filter:"blur(0px)"},exit:{opacity:0,y:-6,filter:"blur(2px)"},initial:{opacity:0,y:8,filter:"blur(2px)"},transition:{duration:.22,ease:vd},children:[x.length>1&&h.jsxs("p",{className:"px-2.5 pb-1.5 text-xs text-zinc-500 tabular-nums dark:text-zinc-400",children:["1 of ",x.length," waiting"]}),h.jsx(C$,{call:C,renderInput:o,renderActions:l,onRespond:(T,A)=>b(C.id,T,A)})]},C.id):null}),z&&h.jsx("div",{className:"flex justify-end px-2.5 pb-1",children:h.jsx("button",{className:"rounded-full px-2.5 py-1 text-xs text-zinc-500 outline-hidden transition-colors duration-150 hover:bg-black/5 hover:text-zinc-900 focus-visible:ring-2 focus-visible:ring-zinc-400/40 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-white",onClick:()=>{v(),c.reset()},type:"button",children:"Replay"})})]})})})}function Wf(t){return y.isValidElement(t)?t.props:{}}function iT(t){return y.Children.toArray(t).map(n=>typeof n=="string"||typeof n=="number"?String(n):y.isValidElement(n)?iT(Wf(n).children):"").join("")}function yc({children:t,className:n,...r}){const o=y.Children.toArray(t),l=o.find(g=>y.isValidElement(g)&&g.type===_o),c=o.find(g=>y.isValidElement(g)&&g.type===Qs),u=y.Children.toArray(Wf(l).children),d=u.find(g=>y.isValidElement(g)&&g.type===$o),m=u.find(g=>y.isValidElement(g)&&g.type===rl),v=u.filter(g=>g!==d&&g!==m),b=o.filter(g=>g!==l&&g!==c);return h.jsx("div",{className:n,...r,"data-kokonut-panel":!0,children:h.jsx(aT,{className:"cf-kokonut-card",calls:[{id:"report-clarification",tool:"",title:iT(Wf(d).children),input:{},hideIcon:!0,state:"approval-requested"}],onRespond:()=>{},renderInput:()=>h.jsxs(h.Fragment,{children:[v,m&&h.jsx("p",{className:"cf-kokonut-description",children:Wf(m).children}),b]}),renderActions:()=>h.jsx(h.Fragment,{children:c})})})}function R$({className:t,...n}){return h.jsx(zj,{"data-slot":"radio-group",className:Ve("grid gap-3",t),...n})}function A$({className:t,...n}){return h.jsx(jj,{"data-slot":"radio-group-item",className:Ve("aspect-square size-4 shrink-0 rounded-full border border-input text-primary shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:bg-input/30 dark:aria-invalid:ring-destructive/40",t),...n,children:h.jsx(Oj,{"data-slot":"radio-group-indicator",className:"relative flex items-center justify-center",children:h.jsx(s6,{className:"absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 fill-primary"})})})}function Qh({className:t,...n}){return h.jsx("textarea",{"data-slot":"textarea",className:Ve("flex field-sizing-content min-h-16 w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:aria-invalid:ring-destructive/40",t),...n})}function Z5({...t}){return h.jsx(Vj,{"data-slot":"select",...t})}function Q5({...t}){return h.jsx(oN,{"data-slot":"select-group",...t})}function J5({...t}){return h.jsx(Xj,{"data-slot":"select-value",...t})}function ew({className:t,size:n="default",children:r,...o}){return h.jsxs(Uj,{"data-slot":"select-trigger","data-size":n,className:Ve("flex w-fit items-center justify-between gap-2 rounded-md border border-input bg-transparent px-3 py-2 text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 data-[placeholder]:text-muted-foreground data-[size=default]:h-9 data-[size=sm]:h-8 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2 dark:bg-input/30 dark:hover:bg-input/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground",t),...o,children:[r,h.jsx(Fj,{asChild:!0,children:h.jsx(xd,{className:"size-4 opacity-50"})})]})}function tw({className:t,children:n,position:r="item-aligned",align:o="center",...l}){return h.jsx(Wj,{children:h.jsxs(Zj,{"data-slot":"select-content",className:Ve("relative z-50 max-h-(--radix-select-content-available-height) min-w-[8rem] origin-(--radix-select-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border bg-popover text-popover-foreground shadow-md data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",r==="popper"&&"data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",t),position:r,align:o,...l,children:[h.jsx(j$,{}),h.jsx(aN,{className:Ve("p-1",r==="popper"&&"h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)] scroll-my-1"),children:n}),h.jsx(N$,{})]})})}function Jh({className:t,children:n,...r}){return h.jsxs(lN,{"data-slot":"select-item",className:Ve("relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2",t),...r,children:[h.jsx("span",{"data-slot":"select-item-indicator",className:"absolute right-2 flex size-3.5 items-center justify-center",children:h.jsx(fN,{children:h.jsx(sm,{className:"size-4"})})}),h.jsx(cN,{children:n})]})}function j$({className:t,...n}){return h.jsx(dN,{"data-slot":"select-scroll-up-button",className:Ve("flex cursor-default items-center justify-center py-1",t),...n,children:h.jsx(o6,{className:"size-4"})})}function N$({className:t,...n}){return h.jsx(pN,{"data-slot":"select-scroll-down-button",className:Ve("flex cursor-default items-center justify-center py-1",t),...n,children:h.jsx(xd,{className:"size-4"})})}function O$({className:t,value:n,...r}){return h.jsx(uj,{"data-slot":"progress",className:Ve("relative h-2 w-full overflow-hidden rounded-full bg-primary/20",t),...r,children:h.jsx(dj,{"data-slot":"progress-indicator",className:"h-full w-full flex-1 bg-primary transition-all",style:{transform:`translateX(-${100-(n||0)}%)`}})})}const Pc=[.23,1,.32,1],em=24,kf=3,bd=[{id:"search",label:"Searching the web",detail:["query: loading states in agent UIs","visiting 5 websites","reading emilkowal.ski/ui/great-animations","reading developer.apple.com/design"]},{id:"read",label:"Reading 4 sources",detail:["extracting key passages","dropping 1 duplicate source","ranking by relevance"]},{id:"compare",label:"Comparing approaches",detail:["spinners vs. step lists","progress you can verify","checking motion preferences"]},{id:"write",label:"Writing the summary",detail:["drafting 3 sections"]}],k$=750,D$=3200,_$=({step:t,line:n})=>{var o;if(t>=bd.length)return{step:0,line:0};const r=((o=bd[t].detail)==null?void 0:o.length)??0;return n<r?{step:t,line:n+1}:{step:t+1,line:0}};function $$(t,n){const[r,o]=y.useState({step:0,line:0}),[l,c]=y.useState(!0);y.useEffect(()=>{const d=n.current;if(!(t&&d))return;const m=new IntersectionObserver(([v])=>c(v.isIntersecting));return m.observe(d),()=>m.disconnect()},[t,n]);const u=y.useRef(r);return y.useEffect(()=>{if(!(t&&l))return;let d;const m=()=>{const v=u.current.step>=bd.length;d=setTimeout(()=>{u.current=_$(u.current),o(u.current),m()},v?D$:k$)};return m(),()=>clearTimeout(d)},[t,l]),bd.map((d,m)=>{var v;return m<r.step?{...d,status:"done"}:m===r.step?{...d,status:"running",detail:(v=d.detail)==null?void 0:v.slice(0,r.line)}:{...d,status:"pending"}})}function L$({status:t}){return h.jsx("span",{className:"relative flex size-4 shrink-0 items-center justify-center",children:h.jsx(Kc,{initial:!1,mode:"popLayout",children:h.jsxs(Si.span,{animate:{opacity:1,filter:"blur(0px)"},className:"absolute inset-0 flex items-center justify-center",exit:{opacity:0,filter:"blur(2px)"},initial:{opacity:0,filter:"blur(2px)"},transition:{duration:.18,ease:Pc},children:[t==="pending"&&h.jsx("span",{className:"size-1.5 rounded-full bg-zinc-300 dark:bg-zinc-600"}),t==="running"&&h.jsxs("svg",{"aria-hidden":"true",className:"size-3.5 motion-safe:animate-spin",fill:"none",style:{animationDuration:"0.8s"},viewBox:"0 0 16 16",children:[h.jsx("circle",{className:"stroke-zinc-200 dark:stroke-zinc-700",cx:"8",cy:"8",r:"6.25",strokeWidth:"1.5"}),h.jsx("path",{className:"stroke-emerald-600 dark:stroke-emerald-400",d:"M8 1.75a6.25 6.25 0 0 1 6.25 6.25",strokeLinecap:"round",strokeWidth:"1.5"})]}),t==="done"&&h.jsx("svg",{"aria-hidden":"true",className:"size-3.5 text-emerald-600 dark:text-emerald-400",fill:"none",viewBox:"0 0 16 16",children:h.jsx(Si.path,{animate:{pathLength:1},d:"M3.5 8.5 6.5 11.5 12.5 4.5",initial:{pathLength:0},stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.75",transition:{duration:.3,ease:Pc,delay:.05}})}),t==="error"&&h.jsx("svg",{"aria-hidden":"true",className:"size-3.5 text-red-500",fill:"none",viewBox:"0 0 16 16",children:h.jsx("path",{d:"M4.5 4.5l7 7m0-7-7 7",stroke:"currentColor",strokeLinecap:"round",strokeWidth:"1.75"})})]},t)})})}function P$({lines:t}){const n=Math.max(0,t.length-kf);return h.jsx("div",{"aria-hidden":"true",className:"relative overflow-hidden font-mono text-xs",style:{height:em*Math.min(t.length,kf),maskImage:t.length>kf-1?"linear-gradient(to bottom, rgb(0 0 0 / 0.25), black 70%)":void 0,WebkitMaskImage:t.length>kf-1?"linear-gradient(to bottom, rgb(0 0 0 / 0.25), black 70%)":void 0,transition:"height 240ms cubic-bezier(0.23, 1, 0.32, 1)"},children:h.jsx("div",{className:"transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none",style:{transform:`translateY(${-n*em}px)`},children:t.map((r,o)=>h.jsxs(Si.div,{animate:{opacity:1},className:"flex items-center gap-2 text-zinc-500 dark:text-zinc-400",initial:{opacity:0},style:{height:em},transition:{duration:.2,ease:Pc},children:[h.jsx("span",{className:"w-4 select-none text-right text-zinc-300 tabular-nums dark:text-zinc-600",children:o+1}),h.jsx("span",{className:"truncate",children:r})]},`${o}-${r}`))})})}const nw=t=>t<60?`${t}秒`:`${Math.floor(t/60)}分${(t%60).toString().padStart(2,"0")}秒`;function I$(t,n){const[r,o]=y.useState(0),l=y.useRef(null),c=y.useRef(!1);return y.useEffect(()=>{n&&(c.current=!0)},[n]),y.useEffect(()=>{if(!t)return;c.current&&(c.current=!1,l.current=null);const u=l.current??Date.now();l.current=u;const d=()=>o(Math.floor((Date.now()-u)/1e3));d();const m=setInterval(d,500);return()=>clearInterval(m)},[t]),r}const H$=`
@keyframes kokonut-ai-wave { 50% { opacity: 0.3; } }
.kokonut-ai-wave { animation: kokonut-ai-wave 1.6s ease-in-out infinite both; }
@media (prefers-reduced-motion: reduce) { .kokonut-ai-wave { animation: none; } }
`;function V$({text:t}){return h.jsxs(h.Fragment,{children:[h.jsx("style",{href:"kokonut-ai-wave",precedence:"default",children:H$}),Array.from(t).map((n,r)=>h.jsx("span",{className:"kokonut-ai-wave whitespace-pre",style:{animationDelay:`${r*.05}s`},children:n},r))]})}const B$=t=>t<1e4?`${(t/1e3).toFixed(1)}秒`:`${Math.round(t/1e3)}秒`;function U$(t){const[n,r]=y.useState({}),o=y.useRef({});return y.useEffect(()=>{var m;const l=Date.now(),c=o.current,u={};let d=!1;for(const v of t){if(v.status==="pending"){delete c[v.id],d||(d=v.id in n);continue}v.status==="running"&&v.id in n&&(c[v.id]=l,d=!0),c[m=v.id]??(c[m]=l),(v.status==="done"||v.status==="error")&&(u[v.id]=n[v.id]??l-c[v.id],d||(d=!(v.id in n)))}d&&r(u)},[t,n]),n}const Y$={pending:"text-zinc-400 dark:text-zinc-500",running:"text-zinc-900 dark:text-zinc-100",done:"text-zinc-500 dark:text-zinc-400",error:"text-red-600 dark:text-red-400"};function X$({step:t,time:n,isLast:r}){var o;return h.jsxs("li",{className:"relative flex gap-3 pt-3.5",children:[!r&&h.jsx("span",{"aria-hidden":"true",className:"absolute top-[34px] bottom-[-10px] left-[7.5px] w-px overflow-hidden bg-zinc-200 dark:bg-zinc-800",children:h.jsx("span",{className:Ve("block h-full w-full origin-top bg-emerald-500/60 transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] dark:bg-emerald-400/50",t.status==="done"?"scale-y-100":"scale-y-0")})}),h.jsx(L$,{status:t.status}),h.jsxs("div",{className:"-mt-0.5 min-w-0 flex-1",children:[h.jsxs("div",{className:"flex items-baseline gap-2",children:[h.jsx("p",{className:Ve("min-w-0 truncate text-sm transition-colors duration-200",Y$[t.status]),children:t.status==="running"?h.jsxs(h.Fragment,{children:[h.jsx("span",{className:"sr-only",children:t.label}),h.jsx("span",{"aria-hidden":"true",children:h.jsx(V$,{text:t.label})})]}):t.label}),n!==void 0&&h.jsx(Si.span,{animate:{opacity:1},className:"ml-auto shrink-0 text-xs text-zinc-400 tabular-nums dark:text-zinc-500",initial:{opacity:0},transition:{duration:.2,ease:Pc},children:B$(n)})]}),t.status==="running"&&((o=t.detail)!=null&&o.length)?h.jsx("div",{className:"mt-1",children:h.jsx(P$,{lines:t.detail})}):null]})]})}function aw({steps:t,collapseWhenDone:n=!0,className:r}){const o=y.useRef(null),l=$$(t===void 0,o),c=t??l,u=y.useId(),d=c.find(R=>R.status==="running"),m=c.find(R=>R.status==="error"),v=c.length>0&&c.every(R=>R.status==="done"),b=!!d,g=I$(b,v),x=U$(c),S=v&&n,[C,z]=y.useState(!S),[E,T]=y.useState(S);E!==S&&(T(S),z(!S));let A="准备处理任务";return m?A=`处理中断：${m.label}`:v?A=g>0?`已完成 · ${nw(g)}`:"已完成":d&&(A=d.label),h.jsx("div",{className:Ve("flex w-full items-center justify-center",r),ref:o,children:h.jsx(w1,{reducedMotion:"user",children:h.jsxs("div",{className:"w-full max-w-sm",children:[h.jsxs("button",{"aria-controls":u,"aria-expanded":C,className:"group/header flex w-full items-center gap-2 rounded-md py-1 text-left font-medium text-sm text-zinc-600 outline-hidden focus-visible:ring-2 focus-visible:ring-zinc-400/40 dark:text-zinc-300",onClick:()=>z(R=>!R),type:"button",children:[h.jsx("output",{className:"min-w-0 truncate",children:A}),b&&h.jsx("span",{className:"text-zinc-400 tabular-nums dark:text-zinc-500",children:nw(g)}),v&&h.jsxs("span",{className:"text-zinc-400 dark:text-zinc-500",children:["· ",c.length,"个步骤"]}),h.jsx(xd,{"aria-hidden":"true",className:Ve("ml-auto size-4 text-zinc-400 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover/header:text-zinc-600 dark:group-hover/header:text-zinc-300",C&&"rotate-180")})]}),h.jsx(Kc,{initial:!1,children:C&&h.jsx(Si.ol,{animate:{height:"auto",opacity:1},className:"overflow-hidden",exit:{height:0,opacity:0},id:u,initial:{height:0,opacity:0},transition:{duration:.25,ease:Pc},children:c.map((R,M)=>h.jsx(X$,{isLast:M===c.length-1,step:R,time:x[R.id]},R.id))})})]})})})}function tm(t,n,r){return t+(n-t)*r}function rT(t){return t-Math.floor(t)}function nm(t,n){const r=Math.floor(t),o=Math.floor(n);let l=t-r,c=n-o;l=l*l*(3-2*l),c=c*c*(3-2*c);const u=ja(r,o),d=ja(r+1,o),m=ja(r,o+1),v=ja(r+1,o+1);return u+(d-u)*l+(m-u)*c+(u-d-m+v)*l*c}function ja(t,n){const r=Math.sin(t*12.9898+n*78.233)*43758.5453;return r-Math.floor(r)}function O1(t,n){const r=Math.PI*(3-Math.sqrt(5)),o=1-2*(t+.5)/n,l=Math.sqrt(1-o*o),c=t*r;return[l*Math.cos(c),o,l*Math.sin(c)]}function F$(t,n){return Math.atan2(Math.sin(t-n),Math.cos(t-n))}function Qo(t,n,r,o,l){const c=Math.sin(n),u=Math.cos(n),d=Math.sin(t),m=Math.cos(t);return(v,b,g)=>{const x=v*m+g*d,S=-v*d+g*m,C=b*u-S*c,z=b*c+S*u;return[r+x*l,o-C*l,z]}}function G$(t,n,r,o=.3){for(const l of n){const c=l.a??1,u=Math.min(1,Math.max(0,l.white)),d=Math.round((r?1-u:u)*255);t.fillStyle=`rgba(${d},${d},${d},${c})`,t.beginPath(),t.arc(l.x,l.y,l.r,0,Math.PI*2),t.fill()}}function q$(t,n,r){for(const o of n){const l=o.a??1,c=Math.min(1,Math.max(0,o.white)),u=Math.round((r?1-c:c)*255);t.strokeStyle=`rgba(${u},${u},${u},${l})`,t.lineWidth=o.w,t.beginPath(),t.moveTo(o.x1,o.y1),t.lineTo(o.x2,o.y2),t.stroke()}}function Kr(t,n,r=.3){const o=[];for(const l of t)(l.a??1)<.02||(l.r=Math.max(r,l.r),o.push(l));return o.sort((l,c)=>l.z-c.z),{dots:o,lines:n.filter(l=>(l.a??1)>=.02)}}function K$(t,n,r){n.lines.length&&q$(t,n.lines,r),G$(t,n.dots,r)}function Jo(t,n){return(t/300)**n}const W$=(t,n,r)=>{const o=t/2,l=t/2,c=t/2*.76,u=Qo(n*.4,.3,o,l,1),d=Jo(t,r.rsPow??.6),m=[],v=r.ghostN??150;for(let x=0;x<v;x++){const S=O1(x,v),[C,z,E]=u(S[0]*c,S[1]*c,S[2]*c),T=(E/c+1)/2;m.push({x:C,y:z,z:E,r:.8*d,white:.78,a:.1+.22*T})}const b=r.strandN??52,g=r.turns??3;for(let x=0;x<3;x++){const S=x/3*2*Math.PI;for(let C=0;C<b;C++){const z=(rT(C/b+n*.045)*2-1)*.96,E=Math.sqrt(Math.max(0,1-z*z)),T=Math.min(1,(1-Math.abs(z))/.1),A=z*Math.PI*g+S,R=1+.075*Math.sin(z*Math.PI*g*2+S*2+n*.8),M=E*c*R,[N,D,k]=u(Math.cos(A)*M,z*c*R,Math.sin(A)*M),_=(k/c+1)/2;m.push({x:N,y:D,z:k,r:((r.rBase??1.2)+(r.rDepth??1.8)*_)*d,white:.55-.45*_,a:T*(.45+.55*_)})}}return Kr(m,[],r.rMin)};function Z$(t,n,r,o){const l=2*n*r+o,c=t%l,u=new Array(n).fill(0);let d=-1;if(c<2*n*r){const m=Math.floor(c/r),v=(c-m*r)/r,b=1-(1-Math.min(1,v/.7))**3;if(m<n){for(let g=0;g<m;g++)u[g]=1;u[m]=b,d=m}else{const g=2*n-1-m;for(let x=0;x<g;x++)u[x]=1;u[g]=1-b,d=g}}return{amount:u,active:d}}function Q$(t,n,r){let[o,l,c]=t,u=!1;for(let d=0;d<n.length;d++){if(r.amount[d]<=0)continue;const m=n[d],v=m.axis===0?o:m.axis===1?l:c;if(v<m.lo||v>=m.hi)continue;d===r.active&&(u=!0);const b=m.ang*r.amount[d],g=Math.cos(b),x=Math.sin(b);if(m.axis===0){const S=l*g-c*x;c=l*x+c*g,l=S}else if(m.axis===1){const S=o*g+c*x;c=-o*x+c*g,o=S}else{const S=o*g-l*x;l=o*x+l*g,o=S}}return[o,l,c,u]}function J$(t){const n=[];for(let r=0;r<t;r++){const o=Math.min(2,Math.floor(ja(r,2.3)*3)),l=-1+.5*Math.min(3,Math.floor(ja(r,5.9)*4)),c=ja(r,7.7)<.5?1:-1;n.push({axis:o,lo:l,hi:l+.5,ang:c*Math.PI/2})}return n}const eL=(t,n,r)=>{const o=t/2,l=t/2,c=t/2*.82,u=.4+.06*Math.sin(n*.35),d=Qo(n*.5,u,o,l,c),m=n*(.5+(1.7-.5)*(r.scanMul??1)),v=Jo(t,r.rsPow??.6),b=r.dimBase??1,g=[],x=r.latRings??17,S=r.lonDensity??44;for(let C=0;C<=x;C++){const z=-Math.PI/2+C/x*Math.PI,E=Math.cos(z),T=Math.sin(z),A=Math.max(1,Math.round(Math.abs(E)*S));for(let R=0;R<A;R++){const M=R/A*2*Math.PI,[N,D,k]=d(E*Math.cos(M),T,E*Math.sin(M)),_=(k+1)/2,L=F$(M+n*.5,m),I=Math.exp(-(L*L)/.18)*Math.max(0,k);g.push({x:N,y:D,z:k,r:((r.rBase??.6)+(r.rDepth??1.7)*_+(r.rBoost??1)*I)*v,white:(r.inkFar??.62)-(r.inkSpan??.54)*_,a:b+(1-b)*Math.min(1,I)})}}return Kr(g,[],r.rMin)},tL=(t,n,r)=>{const o=t/2,l=t/2,c=t/2*.82,u=Qo(n*.55,.35+.1*Math.sin(n*.9),o,l,c),d=Jo(t,r.rsPow??.6),m=r.moveCount??14,v=J$(m),b=Z$(n,m,.42,1.2),g=[],x=r.latRings??15,S=r.lonDensity??40;for(let C=0;C<=x;C++){const z=-Math.PI/2+C/x*Math.PI,E=Math.cos(z),T=Math.sin(z),A=Math.max(1,Math.round(Math.abs(E)*S));for(let R=0;R<A;R++){const M=R/A*2*Math.PI,[N,D,k,_]=Q$([E*Math.cos(M),T,E*Math.sin(M)],v,b),[L,I,Y]=u(N,D,k),U=(Y+1)/2;g.push({x:L,y:I,z:Y,r:((r.rBase??.6)+(r.rDepth??1.7)*U+(_?r.rActive??.3:0))*d,white:(r.inkFar??.62)-(r.inkSpan??.54)*U-(_?.14:0)})}}return Kr(g,[],r.rMin)},nL=(t,n,r)=>{const o=t/2,l=t/2,c=t/2*.874,u=Qo(n*.18,.38,o,l,1),d=Jo(t,r.rsPow??.6),m=[],v=r.rings??15,b=r.lonDensity??40;for(let g=0;g<=v;g++){const x=-Math.PI/2+g/v*Math.PI,S=Math.cos(x),C=Math.sin(x),z=.62*Math.sin(n*2.1-g*.52)+.38*Math.sin(n*1.27+g*.83),E=c*(.88+.105*z),T=Math.max(1,Math.round(Math.abs(S)*b));for(let A=0;A<T;A++){const R=A/T*2*Math.PI,[M,N,D]=u(S*Math.cos(R)*E,C*E,S*Math.sin(R)*E),k=(D/c+1)/2,_=Math.max(0,z);m.push({x:M,y:N,z:D,r:((r.rBase??.6)+(r.rDepth??1.7)*k)*(1+.4*_)*d,white:.66-.56*k-.1*_})}}return Kr(m,[],r.rMin)};function aL(t){return t*t*(3-2*t)}function oT(t){const n=t.length,r=[];let o=0;for(let l=0;l<n;l++){const c=t[l],u=t[(l+1)%n],d=Math.hypot(u[0]-c[0],u[1]-c[1]);r.push(d),o+=d}return l=>{let c=l*o,u=0;for(;c>r[u]&&u<n-1;)c-=r[u],u++;const d=t[u],m=t[(u+1)%n],v=r[u]?Math.min(1,c/r[u]):0;return[d[0]+(m[0]-d[0])*v,d[1]+(m[1]-d[1])*v]}}const iL=t=>{const n=-Math.PI/2+t*2*Math.PI;return[Math.cos(n)*.24,Math.sin(n)*.24]},rL=oT([[0,-.26],[.24,.16],[-.24,.16]]),oL=oT([[0,-.2],[.2,-.2],[.2,.2],[-.2,.2],[-.2,-.2]]),am=[iL,rL,oL];function sL(t){return Math.max(6,Math.round(34*t))}const rg=1.4,sT=.9,im=rg+sT,lL=(t,n,r)=>{const o=am.length,l=n%(im*o),c=Math.floor(l/im),u=l-c*im,d=u>rg?aL((u-rg)/sT):0,m=r.spread??1,v=am[c],b=am[(c+1)%o],g=160,x=[];for(let D=0;D<g;D++){const k=D/g,_=v(k),L=b(k);x.push([(_[0]+(L[0]-_[0])*d)*m,(_[1]+(L[1]-_[1])*d)*m])}const S=[];let C=0;for(let D=0;D<g;D++){const k=x[D],_=x[(D+1)%g],L=Math.hypot(_[0]-k[0],_[1]-k[1]);S.push(L),C+=L}const z=sL(r.iconD??1),E=(r.rDot??.021)*1.35*m,T=1+.02*Math.sin(u*3.1),A=[],R=t/2;let M=0,N=0;for(let D=0;D<z;D++){const k=D/z*C;for(;N+S[M]<k&&M<g-1;)N+=S[M],M++;const _=x[M],L=x[(M+1)%g],I=S[M]?Math.min(1,(k-N)/S[M]):0,Y=(_[0]+(L[0]-_[0])*I)*T,U=(_[1]+(L[1]-_[1])*I)*T;A.push({x:R+Y*t,y:R+U*t,z:0,r:Math.max(.35,E*t),white:.1})}return Kr(A,[],r.rMin)},cL=(t,n,r)=>{const o=t/2,l=t/2,c=t/2*.82,u=Qo(n*.12,.3,o,l,1),d=Jo(t,r.rsPow??.6),m=[],v=r.orbitN??12,b=r.ghostN??40,g=r.particles??3;for(let x=0;x<v;x++){const S=ja(x,1.7),C=ja(x,5.2),z=ja(x,8.9),E=c*(.45+.52*S),T=S*2*Math.PI,A=Math.acos(2*C-1),R=Math.sin(A)*Math.cos(T),M=Math.cos(A),N=Math.sin(A)*Math.sin(T);let D=-M,k=R;const _=0,L=Math.max(1e-6,Math.sqrt(D*D+k*k));D/=L,k/=L;const I=M*_-N*k,Y=N*D-R*_,U=R*k-M*D,de=(.25+.55*z)*(z>.5?1:-1);for(let me=0;me<b;me++){const ue=me/b*2*Math.PI,[X,le,Q]=u((D*Math.cos(ue)+I*Math.sin(ue))*E,(k*Math.cos(ue)+Y*Math.sin(ue))*E,(_*Math.cos(ue)+U*Math.sin(ue))*E),ce=(Q/E+1)/2;m.push({x:X,y:le,z:Q,r:(r.ghostR??.9)*d,white:.72,a:(r.ghostA??.5)*(.4+.6*ce)})}for(let me=0;me<g;me++){const ue=n*de+me/g*2*Math.PI+C*6,[X,le,Q]=u((D*Math.cos(ue)+I*Math.sin(ue))*E,(k*Math.cos(ue)+Y*Math.sin(ue))*E,(_*Math.cos(ue)+U*Math.sin(ue))*E),ce=(Q/E+1)/2;m.push({x:X,y:le,z:Q,r:((r.partR??1.2)+(r.partRDepth??1.6)*ce)*d,white:.3-.22*ce})}}return Kr(m,[],r.rMin)},iw=(t,n,r)=>{const o=t/2,l=t/2,c=t/2*.78,u=r.spin??1,d=.3,m=Qo(n*.1*u,d,o,l,1),v=Jo(t,r.rsPow??.6),b=[],g=r.ghostN??150;for(let U=0;U<g;U++){const de=O1(U,g),[me,ue,X]=m(de[0]*c,de[1]*c,de[2]*c),le=(X/c+1)/2;b.push({x:me,y:ue,z:X,r:.8*v,white:.78,a:.1+.22*le})}const x=n*.24*u,S=r.faceOn?-d:.55+.3*Math.sin(n*.18)*u,C=Math.cos(x),z=0,E=Math.sin(x),T=-E*Math.sin(S),A=Math.cos(S),R=C*Math.sin(S),M=z*R-E*A,N=E*T-C*R,D=C*A-z*T,k=.23*(r.wobMul??1),_=r.faceOn?c/(1+.85*k):c,L=r.lanes??5,I=r.segs??88,Y=Math.max(1,Math.round(L*(r.bandMul??1)));for(let U=0;U<Y;U++){const de=(U-(Y-1)/2)*.075,me=Math.abs(U-(Y-1)/2)/Math.max(1,(Y-1)/2);for(let ue=0;ue<I;ue++){const X=ue/I*2*Math.PI,le=(.16*Math.sin(X*3-n*1.7+U*.22)+.07*Math.sin(X*5+n*1.1))*(r.wobMul??1),Q=r.faceOn?1+le:1,ce=r.faceOn?de:de+le,ee=C*Math.cos(X)+T*Math.sin(X)+M*ce,xe=z*Math.cos(X)+A*Math.sin(X)+N*ce,oe=E*Math.cos(X)+R*Math.sin(X)+D*ce,Be=Math.sqrt(ee*ee+xe*xe+oe*oe),O=_*Q,[Z,J,re]=m(ee/Be*O,xe/Be*O,oe/Be*O),Ce=(re/c+1)/2;b.push({x:Z,y:J,z:re,r:((r.rBase??1.1)+(r.rDepth??1.7)*Ce)*(1-.25*me)*v,white:.52-.44*Ce+.18*me,a:.4+.6*Ce})}}return Kr(b,[],r.rMin)},uL=(t,n,r)=>{const o=t/2,l=t/2,c=t/2*.8*(r.spread??1),u=Qo(n*.12,.32,o,l,c),d=Jo(t,r.rsPow??.6),m=r.nodeN??30,v=r.thr??.72,b=r.nodeR??1.4,g=r.nodeRDepth??1.8,x=[];for(let E=0;E<m;E++){const T=O1(E,m),A=T[0]+.3*(nm(E*.31+9,n*.24)-.5)*2,R=T[1]+.3*(nm(E*.53+27,n*.21)-.5)*2,M=T[2]+.3*(nm(E*.77+55,n*.27)-.5)*2,N=Math.sqrt(A*A+R*R+M*M);x.push([A/N,R/N,M/N])}const S=[],C=[];for(let E=0;E<m;E++)for(let T=E+1;T<m;T++){const A=x[E][0]-x[T][0],R=x[E][1]-x[T][1],M=x[E][2]-x[T][2],N=Math.sqrt(A*A+R*R+M*M);if(N>=v)continue;const[D,k,_]=u(x[E][0],x[E][1],x[E][2]),[L,I,Y]=u(x[T][0],x[T][1],x[T][2]),U=((_+Y)/2+1)/2;S.push({x1:D,y1:k,x2:L,y2:I,white:.42,a:(1-N/v)*(.3+.55*U),w:Math.max(.6,(r.lineW??.8)*d)})}for(let E=0;E<m;E++){const[T,A,R]=u(x[E][0],x[E][1],x[E][2]),M=(R+1)/2,N=1+.25*Math.sin(n*1.4+E*2.7);C.push({x:T,y:A,z:R,r:(b+g*M)*N*d,white:.55-.45*M})}const z=r.signals??5;for(let E=0;E<z;E++){const T=Math.floor(n*.55+E*7.31),A=Math.floor(ja(T,E*3.1+1.7)*m),R=Math.floor(ja(T,E*5.7+4.2)*m);if(A===R)continue;const M=rT(n*.55+E*7.31),N=tm(x[A][0],x[R][0],M),D=tm(x[A][1],x[R][1],M),k=tm(x[A][2],x[R][2],M),_=Math.max(1e-6,Math.sqrt(N*N+D*D+k*k)),[L,I,Y]=u(N/_,D/_,k/_),U=(Y+1)/2;C.push({x:L,y:I,z:Y,r:(b*1.5+g*U)*d,white:.05,a:.5+.5*U})}return Kr(C,S,r.rMin)},fL={orbits:cL,globe:eL,rubik:tL,wave:nL,web:uL,braid:W$,ribbon:iw,ring:iw,morph:lL},dL=Object.fromEntries(Object.entries(fL).map(([t,n])=>[t,(r,o,l,c,u)=>K$(r,n(o,l,u),c)])),pL=[["latRings","lonDensity"],["rings","lonDensity"],["lanes","segs"]],hL=["orbitN","ghostN","nodeN","strandN","signals"],mL=["iconD"],gL=["rBase","rDepth","rActive","rDot","ghostR","partR","partRDepth","nodeR","nodeRDepth"];function vL(t,n){const r={...t},o=new Set,l=Math.sqrt(n);for(const[c,u]of pL){const d=r[c],m=r[u];d!=null&&m!=null&&!o.has(c)&&!o.has(u)&&(r[c]=Math.max(2,Math.round(d*l)),r[u]=Math.max(2,Math.round(m*l)),o.add(c),o.add(u))}for(const c of hL){const u=r[c];u!=null&&u!==0&&!o.has(c)&&(r[c]=Math.max(1,Math.round(u*n)))}for(const c of mL){const u=r[c];u!=null&&(r[c]=Math.max(.02,u*n))}return r}function bL(t,n){const r={...t};for(const o of gL){const l=r[o];l!=null&&(r[o]=l*n)}return r.rSizeMul=(r.rSizeMul??1)*n,r}const xL={globe:{latRings:17,lonDensity:44,rBase:.6,rDepth:1.7,rBoost:1,inkFar:.62,inkSpan:.54,rsPow:.6,rMin:.3},orbits:{orbitN:12,ghostN:40,ghostR:.9,ghostA:.5,particles:3,partR:1.2,partRDepth:1.6,rsPow:.6,rMin:.3},rubik:{latRings:15,lonDensity:40,moveCount:14,rBase:.6,rDepth:1.7,rActive:.3,inkFar:.62,inkSpan:.54,rsPow:.6,rMin:.3},wave:{rings:15,lonDensity:40,rBase:.6,rDepth:1.7,rsPow:.6,rMin:.3},web:{nodeN:30,thr:.72,signals:5,nodeR:1.4,nodeRDepth:1.8,lineW:.8,rsPow:.6,rMin:.3},braid:{strandN:52,turns:3,ghostN:150,rBase:1.2,rDepth:1.8,rsPow:.6,rMin:.3},ribbon:{lanes:5,segs:88,ghostN:150,rBase:1.1,rDepth:1.7,rsPow:.6,rMin:.3},ring:{lanes:5,segs:88,ghostN:0,faceOn:1,rBase:1.1,rDepth:1.7,rsPow:.6,rMin:.3},morph:{rDot:.021,iconD:1,rMin:.25}},yL={working:"orbits",searching:"globe",solving:"rubik",listening:"wave",connecting:"web",weaving:"braid",composing:"ribbon",breathing:"ring",shaping:"morph"},wL={orbits:{64:{speed:1.885,count:1,size:1},20:{speed:3.9,count:.238,size:2.4}},globe:{64:{speed:2.015,count:.42,size:1.15,extra:{scanMul:4.08,dimBase:.45}},20:{speed:2.665,count:.105,size:1.75,extra:{scanMul:4.335,dimBase:.45}}},rubik:{64:{speed:1.82,count:.35,size:1.05},20:{speed:1.95,count:.088,size:1.9}},wave:{64:{speed:4.388,count:.341,size:1},20:{speed:3.998,count:.105,size:1.6}},web:{64:{speed:3.315,count:1.35,size:.95},20:{speed:6.63,count:.25,size:1.52}},braid:{64:{speed:1.625,count:.5,size:1},20:{speed:2.75,count:.1125,size:1.36}},ribbon:{64:{speed:2.34,count:.25,size:.85,extra:{spin:0,bandMul:3.9,wobMul:1}},20:{speed:3.12,count:.051,size:1.073,extra:{spin:0,bandMul:4.94,wobMul:1}}},ring:{64:{speed:3.24,count:.25,size:.956,extra:{spin:0,bandMul:3.627,wobMul:.368}},20:{speed:3.78,count:.028,size:1.622,extra:{spin:0,bandMul:3.968,wobMul:.565}}},morph:{64:{speed:2.405,count:.702,size:.395,extra:{spread:1.45}},20:{speed:2.08,count:.53,size:1.011,extra:{spread:1.45}}}},rw=new Map;function SL(t,n){const r=`${t}-${n}`,o=rw.get(r);if(o)return o;const l=yL[t],c=wL[l][n];let u={...xL[l]};c.count!==1&&(u=vL(u,c.count)),c.size!==1&&(u=bL(u,c.size)),c.extra&&(u={...u,...c.extra});const d={mode:l,speed:c.speed,opts:u};return rw.set(r,d),d}function CL(t){let n=t;for(;n;){const r=n.getAttribute("data-theme");if(r==="dark")return!0;if(r==="light")return!1;if(n.classList.contains("dark"))return!0;if(n.classList.contains("light"))return!1;n=n.parentElement}return null}function TL(){return typeof matchMedia>"u"||matchMedia("(prefers-color-scheme: dark)").matches}function EL(t,n){const[r,o]=y.useState(!0);return y.useEffect(()=>{if(t==="dark"){o(!0);return}if(t==="light"){o(!1);return}const l=()=>{const m=CL(n.current);o(m??TL())};l();const c=typeof matchMedia<"u"?matchMedia("(prefers-color-scheme: dark)"):null,u=()=>l();c==null||c.addEventListener("change",u);let d=null;return typeof MutationObserver<"u"&&n.current&&(d=new MutationObserver(l),d.observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme"],subtree:!0})),()=>{c==null||c.removeEventListener("change",u),d==null||d.disconnect()}},[t,n]),r}function zL(){const[t,n]=y.useState(!1);return y.useEffect(()=>{if(typeof matchMedia>"u")return;const r=matchMedia("(prefers-reduced-motion: reduce)");n(r.matches);const o=l=>n(l.matches);return r.addEventListener("change",o),()=>r.removeEventListener("change",o)},[]),t}const ML={working:"Working…",searching:"Searching…",solving:"Solving…",listening:"Listening…",connecting:"Connecting…",weaving:"Weaving…",composing:"Composing…",breathing:"Thinking…",shaping:"Shaping…"};function RL({state:t="working",size:n=64,theme:r="auto",speed:o=1,paused:l=!1,style:c,"aria-label":u,...d}){const m=y.useRef(null),v=EL(r,m),b=zL();return y.useEffect(()=>{const g=m.current;if(!g)return;const x=Math.min(2,typeof devicePixelRatio<"u"&&devicePixelRatio||1);g.width=Math.round(n*x),g.height=Math.round(n*x);const S=g.getContext("2d");if(!S)return;const{mode:C,speed:z,opts:E}=SL(t,n),T=dL[C],A=z*o,R=U=>{S.setTransform(x,0,0,x,0,0),S.clearRect(0,0,n,n),T(S,n,U,v,E)};if(b){R(.6);return}let M=0,N=!1;const D=()=>{R(performance.now()/1e3*A),N&&(M=requestAnimationFrame(D))},k=()=>{N||l||(N=!0,M=requestAnimationFrame(D))},_=()=>{N=!1,cancelAnimationFrame(M)};R(performance.now()/1e3*A);let L=!0;const I=typeof IntersectionObserver<"u"?new IntersectionObserver(([U])=>{L=U.isIntersecting,L&&document.visibilityState!=="hidden"?k():_()}):null;I==null||I.observe(g);const Y=()=>{document.visibilityState==="hidden"?_():L&&k()};return document.addEventListener("visibilitychange",Y),I||k(),()=>{_(),I==null||I.disconnect(),document.removeEventListener("visibilitychange",Y)}},[t,n,v,o,l,b]),h.jsx("canvas",{ref:m,role:"img","aria-label":u??ML[t],style:{width:n,height:n,display:"block",...c},...d})}function AL(t,n=0,r=0,o="initial"){return t==="processing"?n===0?{state:o==="round"?"weaving":"connecting",label:"正在整理本次输入材料",speed:.85}:n===1?{state:"searching",label:"正在提取研究需求",speed:.85}:{state:"solving",label:"正在判断信息缺口与冲突",speed:.85}:t==="questions"?{state:"listening",label:"等待你的回答",speed:.75}:t==="round-review"?{state:"weaving",label:"等待你确认本轮信息",speed:.6}:t==="final-review"?{state:"shaping",label:"等待你确认最终任务",speed:.6}:t==="final-edit"?{state:"listening",label:"正在接收任务修改",speed:.75}:t==="outline-review"?{state:"shaping",label:"等待确认报告大纲",speed:.6}:t==="executing"?r<=20?{state:"connecting",label:"正在接收写作任务",speed:.85}:r<=60?{state:"working",label:"正在分章节撰写正文",speed:.85}:{state:"composing",label:"正在准备报告草稿",speed:.85}:t==="complete"?{state:"breathing",label:"任务已完成",speed:.45}:{state:"listening",label:"等待新的任务输入",speed:.75}}const jL=["F01","F02","F03","F04"],el={F01:{label:"研究主题",name:"战略研究主题与对象"},F02:{label:"研究目标",name:"核心研究目标与关键问题"},F03:{label:"研究范围",name:"研究范围"},F04:{label:"目标读者",name:"目标读者与决策场景"}},lT="通用专业读者表达",zc=()=>({option:"",text:"",skipped:!1,customOpen:!1}),Ic=[{id:"complete",title:"信息完整",description:"四项信息齐全，直接进入最终确认。",prompt:"帮我撰写一份中国新能源汽车行业的战略研究报告，重点分析未来三年的市场发展趋势、竞争格局及主要企业的发展机会与风险，报告主要用于企业管理层制定下一阶段的业务发展战略。",values:["中国新能源汽车行业","分析市场发展趋势、竞争格局及主要企业的发展机会与风险","中国市场；未来三年；市场发展趋势、竞争格局及主要企业","企业管理层；制定下一阶段的业务发展战略"],attachments:[]},{id:"partial",title:"部分信息缺失",description:"主题与范围已明确，只询问研究目标；读者采用适用默认值。",prompt:"帮我分析中国新能源汽车行业未来三年的发展趋势。",values:["中国新能源汽车行业","","中国市场；未来三年；发展趋势",""],attachments:[]},{id:"conflict",title:"任务与附件冲突",description:"研究对象和范围不一致，逐项选择最终采用的信息。",prompt:"研究主题：中国新能源汽车行业。研究目标：比较主要企业的发展机会与风险。研究范围：中国市场，未来三年。目标读者：企业管理层，用于业务发展战略。",values:["中国新能源汽车行业","比较主要企业的发展机会与风险","中国市场；未来三年","企业管理层；业务发展战略"],attachments:[{name:"研究说明.txt",text:`研究主题：传统燃油汽车行业
研究范围：欧洲市场，未来五年`}]},{id:"default",title:"使用默认读者",description:"未提出定制要求，最终确认中明确标记系统默认。",prompt:"请撰写中国半导体行业战略研究报告，重点分析产业链竞争格局和企业发展机会，范围为中国市场、未来五年。",values:["中国半导体行业","分析产业链竞争格局和企业发展机会","中国市场；未来五年；产业链竞争格局及企业发展机会",""],attachments:[]},{id:"four",title:"四项都需澄清",description:"要求内部定制，但四项信息均不充分；本轮四题。",prompt:"我要一份用于内部定制汇报的战略报告，请帮我先明确研究需求。",values:["","","",""],customReader:!0,attachments:[]},{id:"skip",title:"跳过剩余澄清",description:"确认跳过后保留信息空缺，仍需最终确认才能执行。",prompt:"帮我写一份战略研究报告。",values:["","","",""],attachments:[]},{id:"max",title:"第二轮仍有缺口",description:"第一轮的两项回答暂未明确，第二轮继续澄清。",prompt:"请撰写面向企业管理层、用于业务规划的中国新能源汽车行业战略研究报告。",values:["中国新能源汽车行业","","","企业管理层；用于业务规划"],customReader:!0,attachments:[]}];function ow(t){const n=t.trim();return!!n&&!/^(不知道|不确定|暂不确定|还不确定|尚不确定|暂时不知道|同上|随便|还没定)[。.!！\s]*$/.test(n)}function ol(t,n){for(const r of n){const o=t.match(new RegExp(`(?:^|[\\n。；;])\\s*${r}[：:]\\s*([^\\n。]+)`));if(o)return o[1].trim()}return""}const NL=/(?:中国|全球|欧洲|美国|深圳|大湾区)?(?:新能源(?:汽车)?|传统燃油汽车|半导体|低空经济|具身智能|人工智能|储能|光伏|医药|机器人)(?:行业|产业|市场)?/;function og(t){var n;return((n=t.match(NL))==null?void 0:n[0])||""}function Io(t){var n;return((n=t.match(/中国|全球|欧洲|美国|深圳|大湾区|亚太/))==null?void 0:n[0])||""}function Ho(t){var n;return((n=t.match(/未来[一二两三四五六七八九十\d]+年|过去[一二两三四五六七八九十\d]+年|近[一二两三四五六七八九十\d]+年|20\d{2}[—–-]20\d{2}年?/))==null?void 0:n[0])||""}function OL(t){var u,d,m,v;const n=ol(t,["研究主题","研究对象"])||og(t),r=ol(t,["研究目标","核心研究目标"])||((d=(u=t.match(/(?:重点分析|重点研究|重点解决|核心目标是)([^。]+?)(?=，报告|，面向|，用于|。|$)/))==null?void 0:u[1])==null?void 0:d.trim())||"",l=ol(t,["研究范围"])||[Io(t),Ho(t)].filter(Boolean).join("；"),c=ol(t,["目标读者","读者与场景"])||((v=(m=t.match(/(?:面向|供|主要用于)([^。]+?)(?=。|$)/))==null?void 0:m[1])==null?void 0:v.trim())||"";return[n,r,l,c]}function sw(t,n,r){if(n===r||n.includes(r)||r.includes(n))return!0;if(t==="F01"){const o=og(n).replace(/中国|全球|欧洲|美国|深圳|大湾区|行业|产业|市场/g,""),l=og(r).replace(/中国|全球|欧洲|美国|深圳|大湾区|行业|产业|市场/g,"");return!!(o&&l&&o===l)}return t==="F03"?!(Io(n)&&Io(r)&&Io(n)!==Io(r))&&!(Ho(n)&&Ho(r)&&Ho(n)!==Ho(r)):!1}function lw(t){const n=[];return Io(t)||n.push("地域范围"),Ho(t)||n.push("时间范围"),n.join("、")}function cw(t){return t=t.replace(/^(?:面向|给|供|报告用于)\s*/,""),t===lT?"":t?/用于|制定|决策|战略|投资|布局|技术|研判|汇报|发展|管理/.test(t)?/管理层|委员会|部门|读者|董事会|研究人员|公众|投资人|团队|专家|企业/.test(t)?/^(企业)?管理层$|^董事会$|^投资委员会$|^研究部门$|^内部$/.test(t)?"实际用途":"":"阅读对象":"实际用途":"阅读对象和实际用途"}function kL(t){const n=Ic.find(d=>d.prompt===t.prompt),r=n?[...n.values]:OL(t.prompt),o=Object.values(t.answers).filter(d=>d&&!d.skipped).map(d=>d.text).join(`
`),l=[t.prompt,...t.attachments.map(d=>d.text),o].join(`
`),c=!!(n!=null&&n.customReader)||/定制|内部|董事会|委员会|管理层|汇报/.test(l),u={F01:["研究主题","研究对象"],F02:["研究目标","核心研究目标"],F03:["研究范围"],F04:["目标读者","读者与场景"]};return jL.map((d,m)=>{var A,R;let v=r[m]||"",b=[],g=v?"input":"unprovided",x="";for(const M of t.attachments){const N=ol(M.text,u[d]);N&&(v&&!sw(d,v,N)?b=[...new Set([...b,v,N])]:(v=v&&v!==N&&!v.includes(N)?`${v}；${N}`:N.length>v.length?N:v,g="input"))}const S=d==="F04"?(A=o.match(/(?:面向|给|供|报告用于)\s*((?:企业)?管理层|董事会|投资委员会|研究部门)([^。\n]*)/))==null?void 0:A[0]:"",C=ol(o,u[d])||S||"";C&&(v&&!sw(d,v,C)?b=[...new Set([...b,v,C])]:(v=v&&!C.includes(v)&&!v.includes(C)?`${v}；${C}`:C.length>v.length?C:v,g="answer"));const z=t.answers[d];if(z&&!z.skipped){const M=[z.option,z.text.trim()].filter(Boolean).join("；补充：");ow(M)&&(v=(d==="F03"&&!!lw(v)||d==="F04"&&!!cw(v))&&v&&!M.includes(v)?`${v}；${M}`:M,g="answer",b=[])}Object.prototype.hasOwnProperty.call(t.edits,d)&&(v=((R=t.edits[d])==null?void 0:R.trim())||"",g=v?"answer":"unprovided",b=[]);let E=b.length?"CONFLICTED":ow(v)?"VALID":"MISSING";d==="F03"&&E!=="CONFLICTED"&&(x=lw(v),x&&(E="MISSING")),d==="F04"&&E!=="CONFLICTED"&&(x=cw(v),x&&(E="MISSING")),!v&&!x&&(x=d==="F01"?"研究主题与对象":d==="F02"?"希望解决的关键问题":"");let T=E==="VALID"?"SKIP":"ASK";return d==="F04"&&E==="MISSING"&&!v&&!c&&!Object.prototype.hasOwnProperty.call(t.edits,d)&&(v=lT,g="default",T="DEFAULT",x=""),{id:d,...el[d],value:v,judge:E,decision:T,origin:g,missing:x,candidates:b}})}function DL(t){if(t.judge==="CONFLICTED")return{id:t.id,title:`${t.label}应以哪份信息为准？`,description:"任务与附件的表述存在差异，请选择这次研究实际采用的信息。",options:[t.candidates[0],t.candidates[1],`比较研究：${t.candidates[0]}与${t.candidates[1]}`],partial:!1};if(t.id==="F01")return{id:t.id,title:"这次战略研究要围绕什么主题或对象？",description:"目前还没有明确研究对象，确定主题后才能组织后续分析。",options:["新能源汽车行业","低空经济产业","具身智能产业"],partial:!1};if(t.id==="F02")return{id:t.id,title:"本次研究最希望重点解决什么问题？",description:"请明确这份报告要帮助你作出什么判断。",options:["行业发展趋势","行业竞争格局","企业发展机会"],partial:!1};if(t.id==="F03"){const n=Io(t.value),r=Ho(t.value);return n&&!r?{id:t.id,title:"研究希望关注哪个时间周期？",description:`已保留${n}的地域信息，只补充时间范围。`,options:["未来一年","未来三年","未来五年"],partial:!0}:r&&!n?{id:t.id,title:"研究将覆盖哪个地域范围？",description:`已保留${r}的时间信息，只补充地域范围。`,options:["中国市场","全球市场","欧洲市场"],partial:!0}:{id:t.id,title:"本次研究的地域与时间范围是什么？",description:"请明确地域、业务边界以及需要关注的时间范围。",options:["中国市场；未来三年","全球市场；未来三年","欧洲市场；未来五年"],partial:!1}}return t.value&&t.missing==="实际用途"?{id:t.id,title:"这份报告将支持什么具体决策？",description:`已保留“${t.value}”，只需要补充实际用途。`,options:["制定业务发展战略","评估投资布局","选择技术路线"],partial:!0}:{id:t.id,title:"谁会阅读这份报告，用于什么决策？",description:"你提出了定制要求，需要明确阅读对象和实际使用场景。",options:["企业管理层；制定业务发展战略","投资委员会；评估投资布局","研究部门；选择技术路线"],partial:!1}}function Hc(t="",n=[]){return{phase:"compose",material:{prompt:t,attachments:n,answers:{},edits:{}},fields:[],questions:[],round:0,index:0,answers:{},history:[],error:"",ending:!1,processReason:"initial",editId:null,editText:"",definition:null,executionProgress:0,extractionCount:0}}const MAX_CLARIFICATION_QUESTIONS = 4;
const MAX_CLARIFICATION_ROUNDS = 2;
function Ht(t,n){var r,o,l;if(n.type==="LOAD")return n.state;if(n.type==="PROMPT")return{...t,material:{...t.material,prompt:n.value},error:""};if(n.type==="ATTACHMENTS")return{...t,material:{...t.material,attachments:n.value},error:""};if(n.type==="SUBMIT")return!t.material.prompt.trim()&&!t.material.attachments.length?{...t,error:"请填写报告需求或添加一份资料。"}:{...Hc(t.material.prompt,t.material.attachments),phase:"processing"};if (n.type === "PROCESSED" && t.phase === "processing") {
    const fields = kL(t.material);
    const asked = t.history.reduce((count, round) => count + round.questions.length, 0);
    const remaining = Math.max(0, MAX_CLARIFICATION_QUESTIONS - asked);
    const questions = t.ending || t.round >= MAX_CLARIFICATION_ROUNDS
      ? []
      : fields.filter(field => field.decision === "ASK").slice(0, remaining).map(DL);
    return {
      ...t,
      phase: questions.length ? "questions" : "final-review",
      fields,
      questions,
      round: questions.length ? t.round + 1 : t.round,
      index: 0,
      answers: {},
      error: "",
      extractionCount: t.extractionCount + fields.length
    };
  }
if(t.phase==="questions"){const c=(r=t.questions[t.index])==null?void 0:r.id;if(!c)return t;const u=t.answers[c]||zc(),d=m=>({...t,answers:{...t.answers,[c]:m},error:""});if(n.type==="OPTION")return d({...u,option:n.value,skipped:!1});if(n.type==="TEXT")return d({...u,text:n.value,skipped:!1});if(n.type==="CUSTOM")return d({...u,customOpen:!u.customOpen});if(n.type==="CLEAR_OPTION")return d({...u,option:"",customOpen:!0,skipped:!1});if(n.type==="NEXT"||n.type==="SKIP"){if(n.type==="NEXT"&&!u.option&&!u.text.trim())return{...t,error:"请选择一个推荐选项，或填写自定义回答。"};const m=n.type==="SKIP"?{...zc(),skipped:!0}:{...u,skipped:!1};return{...t,answers:{...t.answers,[c]:m},phase:t.index===t.questions.length-1?"round-review":"questions",index:Math.min(t.index+1,t.questions.length-1),error:""}}if(n.type==="BACK")return{...t,index:Math.max(0,t.index-1),error:""};}if(t.phase==="round-review"){if(n.type==="BACK")return{...t,phase:"questions",index:n.index??0,ending:!1,error:""};if(n.type==="CONFIRM_ROUND"){const c={...t.material.answers},u={...t.material.edits};return t.questions.forEach(d=>{var v;const m=t.answers[d.id];if(m&&!m.skipped){const b=((v=t.fields.find(g=>g.id===d.id))==null?void 0:v.value)||"";c[d.id]=d.partial&&b?{...m,option:"",text:`${b}；${sg(m)}`}:{...m},delete u[d.id]}}),{...t,phase:"processing",material:{...t.material,answers:c,edits:u},processReason:"round",ending:t.ending||!!n.end,history:[...t.history,{round:t.round,questions:t.questions,answers:t.answers}],error:""}}}if(t.phase==="final-review"){if(n.type==="EDIT_FINAL")return{...t,phase:"final-edit",editId:n.id,editText:((o=t.fields.find(c=>c.id===n.id))==null?void 0:o.value)||"",error:""};if(n.type==="CONFIRM_FINAL"){const c={fields:t.fields.map(u=>({id:u.id,name:u.name,value:u.judge==="CONFLICTED"?null:u.value||null,origin:u.decision==="ASK"?"unprovided":u.origin,unresolved:u.decision==="ASK"?u.judge==="CONFLICTED"?`输入仍有冲突：${u.candidates.join(" / ")}`:u.missing||"信息尚未明确":null})),prompt:t.material.prompt,attachments:t.material.attachments,consent:!0};if (n.preview) return {...t,phase:"executing",definition:c,executionProgress:0,error:""};
      const outline = window.sessionOutline.propose({ definition:c, launch:n.launch });
    return {...t,phase:"outline-review",definition:{...c,outline,outlineConfirmed:false},outlineReadyAt:n.outlineReadyAt || 0,executionProgress:0,error:""};
  }}
  if(t.phase==="outline-review"){
    if(n.type==="EDIT_OUTLINE_SETTINGS") return {...t,definition:{...t.definition,outlineSettings:n.settings},error:""};
    if(n.type==="EDIT_OUTLINE") return {...t,definition:{...t.definition,outline:n.outline},error:""};
    if(n.type==="CONFIRM_OUTLINE"){
      const rows=t.definition.outline;
      if(!Array.isArray(rows) || !rows.length || rows.some(section=>!section.title?.trim() || section.children?.some(child=>!child.trim()))) {
        return {...t,error:"请填写所有章节和子标题后再开始写作。"};
      }
      return {...t,phase:"executing",definition:{...t.definition,outline:window.sessionOutline.normalize(rows),outlineConfirmed:true},executionProgress:0,error:""};
    }
  }
  if(t.phase==="final-edit"){if(n.type==="EDIT_TEXT")return{...t,editText:n.value};if(n.type==="CANCEL_FINAL_EDIT")return{...t,phase:"final-review",editId:null,error:""};if(n.type==="SAVE_FINAL_EDIT"&&t.editId)return{...t,phase:"processing",material:{...t.material,edits:{...t.material.edits,[t.editId]:t.editText.trim()}},editId:null,processReason:"edit",ending:!1,error:""}}if(n.type==="EXECUTION_TICK"&&t.phase==="executing"&&((l=t.definition)!=null&&l.consent)){const c=Math.min(100,t.executionProgress+10);return{...t,executionProgress:c,phase:c===100?"complete":"executing"}}return t}function rm(t,n){let r=t;for(;r.phase==="questions";)r=n==="skip"?Ht(r,{type:"SKIP"}):Ht(Ht(r,n==="unknown"?{type:"TEXT",value:"暂不确定"}:{type:"OPTION",value:r.questions[r.index].options[0]}),{type:"NEXT"});return r}function uw(t,n="questions"){const r=Ic.find(l=>l.id===t)||Ic[1];let o=Hc(r.prompt,r.attachments);if(n==="compose"||(o=Ht(o,{type:"SUBMIT"}),n==="processing"))return o;if(o=Ht(o,{type:"PROCESSED"}),t==="max"&&o.phase==="questions")o=Ht(Ht(rm(o,"unknown"),{type:"CONFIRM_ROUND"}),{type:"PROCESSED"});if(n==="custom"&&o.phase==="questions")return Ht(o,{type:"CUSTOM"});if(n==="questions"||n==="custom"||(o.phase==="questions"&&(o=rm(o,t==="skip"?"skip":t==="max"?"unknown":"answer")),n==="round-review"))return o;for(;o.phase==="round-review";)o=Ht(Ht(o,{type:"CONFIRM_ROUND",end:t==="skip"}),{type:"PROCESSED"}),o.phase==="questions"&&(o=rm(o,"answer"));return o}function sg(t){return!t||t.skipped?"未作答 / 已跳过":[t.option,t.text.trim()].filter(Boolean).join("；补充：")}function _L(t){return t.decision==="ASK"?`${t.judge==="CONFLICTED"?"输入仍有冲突；":t.missing?t.missing+"未提供；":""}将由 Agent 基于现有信息自行执行`:t.origin==="default"?"系统默认":t.origin==="answer"?"用户已补充":"已从本次资料中识别"}const cT="gkx-writing-prototype:clarification-launch";function $L(){try{return JSON.parse(sessionStorage.getItem(cT)||"null")}catch{return null}}function fw(launch){
  try {
    const draft=sessionStorage.getItem(composerSkillDraftKey);
    if(draft!==null) sessionStorage.removeItem(composerSkillDraftKey);
    try {sessionStorage.setItem(cT,JSON.stringify(launch));return true;}
    catch {if(draft!==null) sessionStorage.setItem(composerSkillDraftKey,draft);return false;}
  } catch {return false;}
}
function launchedTaskDefinition(definition, launch) {
  if (!launch) return definition;
  return {...definition, ...taskSkillFields(launch.skills,launch.skillSnapshots), template:launch.template, ...libraryTemplateFields(libraryTemplate(launch))};
}
function LL(definition, launch){
  if (!definition.consent) return null;
  const workspace=gd();
  const folder=workspace.folders.find(item=>item.id===launch.folderId);
  if (!folder) return null;
  const previous=workspace.reports.find(item=>item.id===launch.sourceTaskId && item.folderId===folder.id && !window.sessionReports.writingLocked(item));
  const id=previous?.id || "report-"+crypto.randomUUID();
  const title=(definition.fields[0].value || "未命名战略研究报告").slice(0,40);
  const report={...previous,draft:null,id,title,type:launch.type,folderId:folder.id,progress:0,generated:true,updatedAt:Date.now(),
    prompt:definition.prompt,...taskSkillFields(launch.skills,launch.skillSnapshots),template:launch.template,...libraryTemplateFields(libraryTemplate(launch)),
    attachments:(launch.attachments || []).filter(file=>file.source!=="knowledge"),
    knowledgeFiles:mergeLibraryFiles(previous?.knowledgeFiles,launch.attachments?.filter(file=>file.source==="knowledge"))};
  const reports=previous ? workspace.reports.map(item=>item.id===id?report:item) : [...workspace.reports,report];
  const confirmedKey="gkx-writing-prototype:confirmed-task";
  try {
    const previousConfirmation=localStorage.getItem(confirmedKey);
    localStorage.setItem(confirmedKey,JSON.stringify({id,...launchedTaskDefinition(definition,launch)}));
    try { localStorage.setItem(Wd,JSON.stringify({...workspace,reports})); }
    catch {
      if (previousConfirmation===null) localStorage.removeItem(confirmedKey);
      else localStorage.setItem(confirmedKey,previousConfirmation);
      return null;
    }
    window.dispatchEvent(new Event("gkx-report-updated"));return id;
  } catch { return null; }
}
function PL(id,progress,definition,launch){
  const workspace=gd();
  const current=workspace.reports.find(report=>report.id===id);
  if (!current || window.sessionReports.writingLocked(current)) return true;
  const draft=progress===100 ? {id,title:definition.fields[0].value || "未命名战略研究报告",prompt:definition.prompt,
    type:launch.type,project:launch.project,model:launch.model,template:launch.template,...libraryTemplateFields(libraryTemplate(launch)),...taskSkillFields(launch.skills,launch.skillSnapshots),taskDefinition:launchedTaskDefinition(definition,launch)} : null;
  try {
    localStorage.setItem(Wd,JSON.stringify({...workspace,reports:workspace.reports.map(report=>report.id===id
      ? {...report,progress,updatedAt:Date.now(),...(draft?{draft}:{})} : report)}));
    if (draft) {
      try {localStorage.setItem("gkx-writing-prototype:last-draft",JSON.stringify(draft));}
      catch {localStorage.setItem("gkx-writing-prototype:last-draft",JSON.stringify({id,workspaceDraft:true}));}
    }
    window.dispatchEvent(new Event("gkx-report-updated"));return true;
  } catch { return false; }
}
const IL=[{value:"compose",label:"任务输入"},{value:"processing",label:"识别中"},{value:"questions",label:"澄清问题"},{value:"custom",label:"自定义展开"},{value:"round-review",label:"本轮确认"},{value:"final-review",label:"最终确认"}];function HL(t,n){let r=Hc(t.prompt,t.attachments||[]);if(n==="compose"||(r=Ht(r,{type:"SUBMIT"}),n==="processing"))return r;if(r=Ht(r,{type:"PROCESSED"}),n==="custom"&&r.phase==="questions")return Ht(r,{type:"CUSTOM"});if(n==="questions"||n==="custom")return r;const o=()=>{for(;r.phase==="questions";)r=Ht(r,{type:"OPTION",value:r.questions[r.index].options[0]}),r=Ht(r,{type:"NEXT"})};if(o(),n==="round-review")return r;for(;r.phase==="round-review";)r=Ht(Ht(r,{type:"CONFIRM_ROUND"}),{type:"PROCESSED"}),o();return r}
// Local preview exports require a browser-generated button activation.
function downloadReviewedReport(event, filename, content) {
  const nativeEvent = event && event.nativeEvent;
  if (!nativeEvent || !nativeEvent.isTrusted || nativeEvent.type !== "click") return;
  if (!(event.currentTarget instanceof HTMLButtonElement)) return;
  if (navigator.userActivation && !navigator.userActivation.isActive) return;
  const approvedNames = ["报告创作草稿.md", "战略报告-草稿结构.md", "战略报告-任务定义.json"];
  if (!approvedNames.includes(filename)) return;
  const type = filename.endsWith(".json") ? "application/json;charset=utf-8" : "text/markdown;charset=utf-8";
  const url = URL.createObjectURL(new Blob([content], {type}));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function VL(t,context){return`# ${t.fields[0].value||"战略研究报告"}

> 交互原型输出的报告结构，未执行真实研究。
${context?.skills?.length ? "\n- 任务技能："+validTaskSkills(context.skills).join("、")+"\n" : ""}
${t.fields.map(n=>`- ${n.name}：${n.value||"未提供"}${n.origin==="default"?"（系统默认）":""}${n.unresolved?`；${n.unresolved}，由 Agent 基于现有信息执行`:""}`).join(`
`)}

${(t.outlineConfirmed ? window.sessionOutline.markdown(t.outline) : libraryMarkdownOutline(context)) || `## 研究背景与关键问题
待按已确认任务展开研究。

## 资料、证据与分析
待补充真实资料与可核验来源。

## 战略判断与建议
待完成研究后形成判断。`}
`}function BL({small:t=!1,visual:n={state:"breathing",label:"战略报告 Agent",speed:.65}}){return t?h.jsx("span",{className:"cf-thinking-avatar",children:h.jsx(RL,{state:n.state,size:64,theme:"light",speed:n.speed,paused:!1,style:{width:30,height:30},"aria-label":n.label})}):h.jsx("span",{className:t?"cf-agent-mark cf-agent-mark-small":"cf-agent-mark","aria-hidden":"true",children:h.jsx(p6,{})})}function UL({fields:t,onEdit:n}){return h.jsx("div",{className:"cf-field-results",children:t.map(r=>h.jsxs("div",{className:"cf-field-row","data-confirmed-field":r.id,children:[h.jsxs("div",{className:"cf-field-label",children:[h.jsx("span",{children:r.label}),n&&h.jsx(Mn,{variant:"ghost",size:"icon-sm","aria-label":`修改${r.label}`,onClick:()=>n(r.id),children:h.jsx(Rw,{})})]}),h.jsxs("div",{className:"cf-field-value",children:[h.jsx("div",{children:r.judge==="CONFLICTED"?`尚未确定，资料中存在不同描述：${r.candidates.join(" / ")}`:r.value||"未提供，将由 Agent 基于现有信息自行执行"}),h.jsxs("div",{className:"cf-field-source",children:[h.jsx(ig,{variant:"outline","data-source":r.decision==="ASK"?"unprovided":r.origin,children:r.decision==="ASK"?r.judge==="CONFLICTED"?"仍有冲突":"部分未提供":r.origin==="default"?"系统默认":r.origin==="answer"?"已补充":"已识别"}),r.value&&r.decision==="ASK"&&h.jsx("span",{children:_L(r)})]})]})]},r.id))})}const OutlineReview=createOutlineReview(y,h);
function dockedFlowReducer(flow, action) {
  if (action.type === "FOLLOW_UP") {
    if (flow.phase !== "thinking" || flow.thinkingDoneAt != null) return flow;
    return {
      ...flow,
      followUps: [...(flow.followUps || []), action.value]
    };
  }
  if (action.questionId && action.questionId !== flow.questions[flow.index]?.id) return flow;
  const next = action.type === "PICK_OPTION"
    ? Ht(Ht(flow, {type: "OPTION", value: action.value}), {type: "NEXT"})
    : Ht(flow, action);
  if (next.phase === "round-review") {
    return Ht(Ht(next, {
      type: "CONFIRM_ROUND"
    }), {
      type: "PROCESSED"
    });
  }
  if (action.type === "SAVE_FINAL_EDIT" && next.phase === "processing") {
    return {
      ...Ht({
        ...next,
        ending: true
      }, {
        type: "PROCESSED"
      }),
      flashId: flow.editId,
      flashKey: (flow.flashKey || 0) + 1,
      focusFieldId: flow.editId
    };
  }
  if (action.type === "CANCEL_FINAL_EDIT" && flow.phase === "final-edit") {
    return {
      ...next,
      flashId: null,
      focusFieldId: flow.editId
    };
  }
  if (action.type === "EDIT_FINAL") {
    return {
      ...next,
      flashId: null,
      focusFieldId: null
    };
  }
  if (action.type === "CONFIRM_FINAL" && next.phase === "executing") {
    return {
      ...next,
      phase: "thinking",
      thinkingStartedAt: action.now,
      thinkingDoneAt: null,
      thinkingDoneMs: null
    };
  }
  if (action.type === "THINKING_DONE" && flow.phase === "thinking" && flow.thinkingDoneAt == null) {
    return {
      ...flow,
      thinkingDoneAt: action.now,
      thinkingDoneMs: action.now - flow.thinkingStartedAt
    };
  }
  return next;
}

function CfAutoHeight({
  className,
  initialHeight = null,
  children
}) {
  const innerRef = y.useRef(null);
  const reducedMotion = UC();
  const [height, setHeight] = y.useState(reducedMotion ? null : initialHeight);
  y.useLayoutEffect(() => {
    const el = innerRef.current;
    if (!el) return;
    let ready = reducedMotion || initialHeight == null,
      frame = 0;
    const measure = () => {
      if (ready) setHeight(el.offsetHeight);
    };
    if (ready) measure();else frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => {
        ready = true;
        measure();
      });
    });
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);
  return h.jsx("div", {
    className: "cf-autoheight" + (className ? " " + className : ""),
    style: height == null ? void 0 : {
      height
    },
    children: h.jsx("div", {
      ref: innerRef,
      className: "cf-autoheight-inner",
      children
    })
  });
}

const CfIconScanSearch = rn({
  name: "scan-search",
  size: 24,
  node: [["path", {
    d: "M3 7V5a2 2 0 0 1 2-2h2",
    key: "a"
  }], ["path", {
    d: "M17 3h2a2 2 0 0 1 2 2v2",
    key: "b"
  }], ["path", {
    d: "M21 17v2a2 2 0 0 1-2 2h-2",
    key: "c"
  }], ["path", {
    d: "M7 21H5a2 2 0 0 1-2-2v-2",
    key: "d"
  }], ["circle", {
    cx: "12",
    cy: "12",
    r: "3",
    key: "e"
  }], ["path", {
    d: "m16 16-1.9-1.9",
    key: "f"
  }]]
});

const CfIconListChecks = rn({
  name: "list-checks",
  size: 24,
  node: [["path", {
    d: "m3 17 2 2 4-4",
    key: "a"
  }], ["path", {
    d: "m3 7 2 2 4-4",
    key: "b"
  }], ["path", {
    d: "M13 6h8",
    key: "c"
  }], ["path", {
    d: "M13 12h8",
    key: "d"
  }], ["path", {
    d: "M13 18h8",
    key: "e"
  }]]
});

const CfIconTarget = rn({
  name: "target",
  size: 24,
  node: [["circle", {
    cx: "12",
    cy: "12",
    r: "10",
    key: "a"
  }], ["circle", {
    cx: "12",
    cy: "12",
    r: "6",
    key: "b"
  }], ["circle", {
    cx: "12",
    cy: "12",
    r: "2",
    key: "c"
  }]]
});

const CfIconSearch = rn({
  name: "search",
  size: 24,
  node: [["path", {
    d: "m21 21-4.34-4.34",
    key: "a"
  }], ["circle", {
    cx: "11",
    cy: "11",
    r: "8",
    key: "b"
  }]]
});

const CfIconLayoutList = rn({
  name: "layout-list",
  size: 24,
  node: [["rect", {
    width: "7",
    height: "7",
    x: "3",
    y: "3",
    rx: "1",
    key: "a"
  }], ["rect", {
    width: "7",
    height: "7",
    x: "3",
    y: "14",
    rx: "1",
    key: "b"
  }], ["path", {
    d: "M14 4h7",
    key: "c"
  }], ["path", {
    d: "M14 9h7",
    key: "d"
  }], ["path", {
    d: "M14 15h7",
    key: "e"
  }], ["path", {
    d: "M14 20h7",
    key: "f"
  }]]
});

const CfIconPenLine = rn({
  name: "pen-line",
  size: 24,
  node: [["path", {
    d: "M12 20h9",
    key: "a"
  }], ["path", {
    d: "M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z",
    key: "b"
  }]]
});

function cfSeconds(ms) {
  return ms == null ? "" : `${Math.max(1, Math.round(ms / 1000))} 秒`;
}

function CfStepTrace({
  title,
  doneTitle,
  steps,
  done,
  elapsedMs,
  label,
  orb
}) {
  const [open, setOpen] = y.useState(!done);
  const wasDone = y.useRef(done);
  y.useEffect(() => {
    if (done !== wasDone.current) {
      wasDone.current = done;
      setOpen(!done);
    }
  }, [done]);
  const visible = steps.filter(s => s.status !== "pending");
  const meta = done ? [`${steps.length} 个步骤`, cfSeconds(elapsedMs)].filter(Boolean).join(" · ") : cfSeconds(elapsedMs);
  const working = !done && orb;
  return h.jsxs("section", {
    className: "cf-steps",
    "data-done": done || void 0,
    "aria-label": label,
    children: [h.jsxs("button", {
      type: "button",
      className: "cf-steps-head",
      "aria-expanded": open,
      onClick: () => setOpen(v => !v),
      children: [working && h.jsx("span", {
        className: "cf-steps-lead",
        "data-working": true,
        children: h.jsx(RL, {
          state: orb.state,
          size: 64,
          theme: "light",
          speed: orb.speed,
          paused: !1,
          style: {
            width: 22,
            height: 22
          },
          "aria-label": orb.label
        }, "orb")
      }), h.jsx("span", {
        className: "cf-steps-title",
        "data-active": !done || void 0,
        children: done ? doneTitle : title
      }), meta ? h.jsx("span", {
        className: "cf-steps-meta",
        children: meta
      }) : null, h.jsx(xd, {
        className: "cf-steps-chevron",
        "aria-hidden": true
      })]
    }), h.jsx(CfAutoHeight, {
      className: "cf-steps-body",
      children: open && visible.length ? h.jsx("ol", {
        className: "cf-step-list",
        children: visible.map(step => h.jsxs("li", {
          className: "cf-step",
          "data-step": step.id,
          "data-status": step.status,
          children: [h.jsx("span", {
            className: "cf-step-icon",
            children: h.jsx(step.icon, {
              "aria-hidden": true
            })
          }), h.jsxs("span", {
            className: "cf-step-main",
            children: [h.jsx("span", {
              className: "cf-step-label",
              children: step.label
            }), step.status === "done" && step.result ? h.jsx("span", {
              className: "cf-step-result",
              children: step.result
            }) : null, step.status === "running" && step.detail ? h.jsx("span", {
              className: "cf-step-detail",
              children: step.detail
            }) : null]
          })]
        }, step.id))
      }) : null
    })]
  });
}

function cfRecognitionSteps({
  material,
  fields,
  asked,
  step,
  done
}) {
  const labels = list => list.map(f => f.label).join("、");
  const known = fields.filter(f => !asked.includes(f.id) && f.origin !== "default");
  const defaults = fields.filter(f => !asked.includes(f.id) && f.origin === "default");
  const missing = fields.filter(f => asked.includes(f.id));
  const files = material.attachments.length;
  const recognised = [known.length ? `已识别 ${labels(known)}` : "", defaults.length ? `默认 ${labels(defaults)}` : ""].filter(Boolean).join("；");
  const status = i => done || i < step ? "done" : i === step ? "running" : "pending";
  return [{
    id: "read",
    icon: Df,
    label: "整理本次输入材料",
    detail: files ? `任务描述与 ${files} 份资料` : "任务描述",
    result: files ? `任务描述与 ${files} 份资料` : "任务描述",
    status: status(0)
  }, {
    id: "identify",
    icon: CfIconScanSearch,
    label: "识别四项研究需求",
    detail: "研究主题、研究目标、研究范围、目标读者",
    result: fields.length === 4 && !missing.length && !defaults.length ? "四项均已识别" : recognised,
    status: status(1)
  }, {
    id: "gaps",
    icon: CfIconListChecks,
    label: "确定需要补充的信息",
    detail: "已有信息保留，只问缺少的部分",
    result: missing.length ? `待确认 ${labels(missing)}` : "无需补充",
    status: status(2)
  }];
}

const CF_THINK_MS = [1800, 2400, 2000, 2600];

const CfIconDownload = rn({
  name: "download",
  size: 24,
  node: [["path", {
    d: "M12 15V3",
    key: "a"
  }], ["path", {
    d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
    key: "b"
  }], ["path", {
    d: "m7 10 5 5 5-5",
    key: "c"
  }]]
});

const CF_REPORT_SECTIONS = [{
  title: "研究背景与关键问题",
  note: "待按已确认的研究需求展开"
}, {
  title: "资料、证据与分析",
  note: "待补充真实资料与可核验来源"
}, {
  title: "战略判断与建议",
  note: "待完成研究后形成判断"
}];

function cfThinkingState(startedAt, now) {
  const elapsed = Math.max(0, now - startedAt);
  let acc = 0;
  for (let i = 0; i < CF_THINK_MS.length; i++) {
    if (elapsed < acc + CF_THINK_MS[i]) return {
      active: i,
      elapsed,
      stepStart: acc,
      done: false
    };
    acc += CF_THINK_MS[i];
  }
  return {
    active: CF_THINK_MS.length,
    elapsed,
    stepStart: acc,
    done: true
  };
}

function cfReportFields(flow) {
  return flow.definition && flow.definition.fields || flow.fields.map(f => ({
    id: f.id,
    name: f.name,
    value: f.value || null,
    origin: f.origin,
    unresolved: null
  }));
}

function cfReportTitle(flow) {
  const topic = ((cfReportFields(flow).find(f => f.id === "F01") || {}).value || "").replace(/战略研究报告$|研究报告$|报告$/, "");
  return `${topic}战略研究报告`;
}

function cfFieldText(f) {
  return f.value ? f.value + (f.origin === "default" ? "（系统默认）" : "") : "未提供";
}

function cfReportMarkdown(flow, title) {
  const fields = cfReportFields(flow);
  return `# ${title}\n\n> 交互原型生成的报告结构，未执行真实研究，内容待补充。\n\n## 研究需求\n\n${fields.map(f => `- ${el[f.id].label}：${cfFieldText(f)}`).join("\n")}\n\n${CF_REPORT_SECTIONS.map((s, i) => `## ${["一", "二", "三", "四", "五"][i]}、${s.title}\n\n${s.note}。`).join("\n\n")}\n`;
}

function CfResultCard({
  flow,
  generating,
  progressMs,
  launch
}) {
  const [progress, setProgress] = y.useState(generating ? 0 : 100);
  const [downloaded, setDownloaded] = y.useState(false);
  const [iconExpanded, setIconExpanded] = y.useState(false);
  y.useEffect(() => {
    if (!downloaded) return;
    const timer = setTimeout(() => setDownloaded(false), 1600);
    return () => clearTimeout(timer);
  }, [downloaded]);
  y.useEffect(() => {
    if (!generating) {
      setProgress(100);
      return;
    }
    const frame = requestAnimationFrame(() => requestAnimationFrame(() => setProgress(92)));
    return () => cancelAnimationFrame(frame);
  }, [generating]);
  const title = cfReportTitle(flow);
  return h.jsxs("div", {
    className: "cf-result-card",
    "data-hovered": iconExpanded || undefined,
    onPointerEnter: event => {
      if (event.pointerType === "mouse") setIconExpanded(true);
    },
    onPointerLeave: () => setIconExpanded(false),
    "data-generating": generating || void 0,
    children: [h.jsxs("div", {
      className: "cf-result-head",
      children: [h.jsxs("div", {
        className: "cf-result-main",
        children: [h.jsx("span", {
          className: "cf-result-icon",
          children: h.jsx("report-hover-icon", {
            "aria-hidden": "true",
            expanded: iconExpanded ? "" : undefined
          })
        }), h.jsxs("span", {
          className: "cf-result-text",
          children: [h.jsx("span", {
            className: "cf-result-title",
            children: title
          }), h.jsx("span", {
            className: "cf-result-meta",
            children: generating ? "正在撰写报告初稿…" : `报告初稿 · Markdown · ${librarySections(launch).length || CF_REPORT_SECTIONS.length} 个章节`
          }, generating ? "generating" : "done")]
        })]
      }), generating ? null : h.jsx("button", {
        type: "button",
        className: "cf-result-download",
        "data-done": downloaded || void 0,
        "aria-label": downloaded ? "已开始下载" : "下载报告初稿",
        title: downloaded ? "已开始下载" : "下载 Markdown",
        onClick: event => {
          if (!event.nativeEvent?.isTrusted) return;
          const filename = title.replace(/[\/\\:*?"<>|]/g, "_") + ".md";
          const markdown = librarySections(launch).length ? VL(flow.definition, launch) : cfReportMarkdown(flow, title);
          const url = URL.createObjectURL(new Blob([markdown], {type: "text/markdown;charset=utf-8"}));
          const link = document.createElement("a");
          link.href = url;
          link.download = filename;
          link.click();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
          setDownloaded(true);
        },
        children: downloaded ? h.jsx(sm, {
          "aria-hidden": true
        }, "ok") : h.jsx(CfIconDownload, {
          "aria-hidden": true
        }, "dl")
      }), h.jsx("span", {
        className: "sr-only",
        "aria-live": "polite",
        children: downloaded ? "已开始下载报告初稿" : ""
      })]
    }), h.jsx("span", {
      className: "cf-result-progress",
      "aria-hidden": true,
      children: h.jsx("span", {
        style: {
          width: progress + "%",
          transitionDuration: (generating ? progressMs : 300) + "ms"
        }
      })
    })]
  });
}

function CfThinkingThread({
  flow,
  now,
  launch,
  message
}) {
  const startedAt = flow.thinkingStartedAt || 0;
  const state = startedAt ? cfThinkingState(startedAt, now) : {
    active: 0,
    elapsed: 0,
    stepStart: 0,
    done: false
  };
  const done = state.done || flow.thinkingDoneAt != null;
  const fields = cfReportFields(flow);
  const topic = (fields.find(f => f.id === "F01") || {}).value || "";
  const steps = [{
    id: "understand",
    icon: CfIconTarget,
    label: "理解研究需求",
    detail: "研究主题、目标、范围与读者",
    result: `${fields.filter(f => f.value).length} 项研究需求`
  }, {
    id: "search",
    icon: CfIconSearch,
    label: "检索相关资料",
    detail: topic,
    result: topic
  }, {
    id: "outline",
    icon: CfIconLayoutList,
    label: "规划报告结构",
    detail: "按研究目标组织章节",
    result: `${librarySections(launch).length || CF_REPORT_SECTIONS.length} 个章节`
  }, {
    id: "draft",
    icon: CfIconPenLine,
    label: "撰写报告初稿",
    detail: "按章节撰写",
    result: "已生成"
  }].map((step, i) => ({
    ...step,
    status: done || i < state.active ? "done" : i === state.active ? "running" : "pending"
  }));
  const total = CF_THINK_MS.reduce((a, b) => a + b, 0);
  const elapsedMs = done ? flow.thinkingDoneMs || total : state.elapsed >= 1000 ? state.elapsed : null;
  const showCard = done || state.active >= CF_THINK_MS.length - 1;
  const followUps = flow.followUps || [];
  const closing = `报告初稿已生成。${followUps.length ? `生成过程中补充的 ${followUps.length} 条说明已记录。` : ""}`;
  return h.jsxs(h.Fragment, {
    children: [h.jsx("div", {
      className: "cf-agent-turn cf-msg",
      role: done ? void 0 : "status",
      "aria-label": done ? "思考完成" : "模型正在思考",
      children: h.jsx(CfStepTrace, {
        title: "正在思考",
        doneTitle: "思考完成",
        steps,
        done,
        elapsedMs,
        label: "思考过程",
        orb: done ? null : {
          state: "working",
          label: "模型正在思考",
          speed: .7
        }
      })
    }), followUps.map((message, index) => h.jsx("div", {
      className: "cf-user-message cf-msg",
      children: h.jsx("p", {
        children: message
      })
    }, "follow-" + index)), showCard ? h.jsxs("div", {
      className: "cf-agent-turn cf-msg cf-result-turn",
      children: [h.jsx(CfResultCard, {
        flow,
        generating: !done,
        progressMs: CF_THINK_MS[CF_THINK_MS.length - 1],
        launch
      }), done ? h.jsx("p", {
        className: "cf-agent-text cf-agent-closing",
        children: message || closing
      }) : null]
    }) : null]
  });
}

function ClarificationHeader({
  title,
  controls,
  headingRef
}) {
  return h.jsxs("header", {
    className: "cf-dock-header",
    children: [h.jsx("h2", {
      id: "cf-active-question",
      tabIndex: -1,
      ref: headingRef,
      children: title
    }), controls || null]
  });
}

function ClarificationSteps({
  flow,
  question,
  answer,
  dispatch,
  reducedMotion
}) {
  const headingRef = y.useRef(null);
  const customInputRef = y.useRef(null);
  const timerRef = y.useRef(0);
  const [picked, setPicked] = y.useState(null);
  const hasText = !!answer.text.trim();
  const chosen = picked || answer.option;
  const canContinue = !!(answer.option || hasText);
  const total = flow.questions.length;
  const action = type => dispatch({
    type,
    questionId: question.id
  });
  const pick = value => {
    if (timerRef.current) return;
    setPicked(value);
    const commit = () => dispatch({
      type: "PICK_OPTION",
      questionId: question.id,
      value
    });
    if (reducedMotion) commit();else timerRef.current = window.setTimeout(commit, 140);
  };
  y.useEffect(() => () => window.clearTimeout(timerRef.current), []);
  y.useEffect(() => {
    if (answer.customOpen) customInputRef.current?.focus({
      preventScroll: true
    });else headingRef.current?.focus({
      preventScroll: true
    });
  }, [question.id, flow.round, answer.customOpen]);
  return h.jsxs("div", {
    className: "cf-dock-panel",
    "data-clarification-question": true,
    "data-busy": picked ? true : void 0,
    onKeyDown: event => {
      if (event.target.closest("textarea") || event.altKey || event.ctrlKey || event.metaKey || event.repeat || event.nativeEvent.isComposing) return;
      const option = question.options[Number(event.key) - 1];
      if (/^[1-9]$/.test(event.key) && option) {
        event.preventDefault();
        pick(option);
      }
    },
    children: [h.jsx(ClarificationHeader, {
      title: question.title,
      headingRef,
      controls: total > 1 ? h.jsxs("div", {
        className: "cf-dock-nav",
        children: [h.jsx(Mn, {
          variant: "ghost",
          size: "icon-sm",
          "aria-label": "上一题",
          disabled: flow.index === 0,
          onClick: () => action("BACK"),
          children: h.jsx(wh, {})
        }), h.jsx("span", {
          className: "cf-dock-count",
          "aria-label": `第 ${flow.index + 1} 题，共 ${total} 题`,
          children: `${flow.index + 1} / ${total}`
        }), h.jsx(Mn, {
          variant: "ghost",
          size: "icon-sm",
          "aria-label": "下一题",
          disabled: !canContinue,
          onClick: () => action("NEXT"),
          children: h.jsx(wh, {
            className: "cf-arrow-forward"
          })
        })]
      }) : null
    }), h.jsx("div", {
      className: "cf-dock-body",
      children: h.jsxs("ul", {
        className: "cf-dock-options",
        "aria-labelledby": "cf-active-question",
        children: [question.options.map((option, index) => h.jsx("li", {
          children: h.jsxs("button", {
            type: "button",
            className: "cf-dock-option",
            "aria-keyshortcuts": String(index + 1),
            "aria-pressed": chosen === option,
            "data-chosen": chosen === option,
            onClick: () => pick(option),
            children: [h.jsx("kbd", {
              "aria-hidden": true,
              children: index + 1
            }), h.jsx("span", {
              className: "cf-dock-option-text",
              children: option
            }), chosen === option ? h.jsx(sm, {
              "aria-hidden": true
            }) : h.jsx(Mo, {
              "aria-hidden": true
            })]
          })
        }, option)), h.jsx("li", {
          children: h.jsxs("label", {
            className: "cf-dock-custom",
            "data-filled": hasText,
            children: [h.jsx(Rw, {
              "aria-hidden": true
            }), h.jsx(Qh, {
              ref: customInputRef,
              rows: 1,
              value: answer.text,
              "aria-label": "自定义回答",
              placeholder: "填写其他答案",
              onChange: event => dispatch({
                type: "TEXT",
                value: event.target.value
              }),
              onKeyDown: event => {
                if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing && hasText) {
                  event.preventDefault();
                  action("NEXT");
                }
              }
            })]
          })
        }, "custom")]
      })
    }), h.jsx("div", {
      className: "cf-dock-footer",
      children: h.jsx(Mn, {
        disabled: !canContinue,
        onClick: () => action("NEXT"),
        children: "继续"
      })
    })]
  });
}

function cfFieldView(field) {
  if (field.judge === "CONFLICTED") return {
    text: `资料中存在不同描述：${field.candidates.join(" / ")}`,
    badge: {
      tone: "danger",
      text: "仍有冲突"
    },
    note: ""
  };
  if (field.decision === "ASK" && !field.value) return {
    text: "",
    badge: {
      tone: "danger",
      text: "未提供"
    },
    note: ""
  };
  if (field.decision === "ASK") return {
    text: field.value,
    badge: {
      tone: "danger",
      text: "部分未提供"
    },
    note: field.missing ? `待补充${field.missing}` : ""
  };
  if (field.origin === "default") return {
    text: field.value,
    badge: {
      tone: "neutral",
      text: "系统默认"
    },
    note: ""
  };
  return {
    text: field.value,
    badge: null,
    note: ""
  };
}

function cfRevealInBody(el) {
  const body = el && el.closest(".cf-dock-body");
  if (!body) return;
  const rect = el.getBoundingClientRect(),
    box = body.getBoundingClientRect();
  if (rect.bottom > box.bottom) body.scrollTop += rect.bottom - box.bottom + 8;else if (rect.top < box.top) body.scrollTop -= box.top - rect.top + 8;
}

function CfFieldRow({
  field,
  flash,
  focus,
  disabled,
  onEdit
}) {
  const ref = y.useRef(null);
  const view = cfFieldView(field);
  y.useEffect(() => {
    if (focus && ref.current) {
      ref.current.focus({
        preventScroll: true
      });
      cfRevealInBody(ref.current);
    }
  }, []);
  return h.jsxs("button", {
    ref,
    type: "button",
    className: "cf-field-row",
    "data-confirmed-field": field.id,
    "data-flash": flash || void 0,
    disabled,
    "aria-label": `修改${field.label}：${view.text || (view.badge ? view.badge.text : "")}`,
    onClick: () => onEdit(field.id),
    children: [h.jsx("span", {
      className: "cf-field-label",
      children: field.label
    }), h.jsxs("span", {
      className: "cf-field-value",
      children: [view.text ? h.jsx("span", {
        className: "cf-field-text",
        children: view.text
      }) : null, view.badge || view.note ? h.jsxs("span", {
        className: "cf-field-source",
        children: [view.badge ? h.jsx("span", {
          className: "cf-badge",
          "data-tone": view.badge.tone,
          children: view.badge.text
        }) : null, view.note ? h.jsx("span", {
          className: "cf-field-note",
          children: view.note
        }) : null]
      }) : null]
    }), h.jsx(Rw, {
      className: "cf-field-edit",
      "aria-hidden": true
    })]
  });
}

function CfFieldEditRow({
  field,
  text,
  dispatch
}) {
  const ref = y.useRef(null);
  y.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.focus({
      preventScroll: true
    });
    const end = el.value.length;
    el.setSelectionRange(end, end);
    cfRevealInBody(el.closest(".cf-field-row"));
  }, []);
  const save = () => dispatch({
    type: "SAVE_FINAL_EDIT"
  });
  const cancel = () => dispatch({
    type: "CANCEL_FINAL_EDIT"
  });
  return h.jsxs("div", {
    className: "cf-field-row cf-field-row-editing",
    "data-confirmed-field": field.id,
    children: [h.jsx("label", {
      className: "cf-field-label",
      htmlFor: `cf-field-input-${field.id}`,
      children: field.label
    }), h.jsxs("div", {
      className: "cf-field-value",
      children: [h.jsx(Qh, {
        ref,
        id: `cf-field-input-${field.id}`,
        className: "cf-field-input",
        rows: 2,
        value: text,
        placeholder: `填写${field.label}`,
        onChange: event => dispatch({
          type: "EDIT_TEXT",
          value: event.target.value
        }),
        onKeyDown: event => {
          if (event.nativeEvent.isComposing) return;
          if (event.key === "Escape") {
            event.preventDefault();
            cancel();
          } else if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
            event.preventDefault();
            save();
          }
        }
      }), h.jsxs("div", {
        className: "cf-field-edit-actions",
        children: [h.jsx(Mn, {
          variant: "ghost",
          size: "sm",
          onClick: cancel,
          children: "取消"
        }), h.jsx(Mn, {
          size: "sm",
          onClick: save,
          children: "保存"
        })]
      })]
    })]
  });
}

function CfFieldList({
  flow,
  dispatch
}) {
  const editId = flow.phase === "final-edit" ? flow.editId : null;
  return h.jsx("div", {
    className: "cf-field-results",
    children: flow.fields.map(field => field.id === editId ? h.jsx(CfFieldEditRow, {
      field,
      text: flow.editText,
      dispatch
    }, field.id + "-edit") : h.jsx(CfFieldRow, {
      field,
      flash: field.id === flow.flashId,
      focus: field.id === flow.focusFieldId,
      disabled: Boolean(editId),
      onEdit: id => dispatch({
        type: "EDIT_FINAL",
        id
      })
    }, field.id + (field.id === flow.flashId ? "-" + flow.flashKey : "")))
  });
}

function ClarificationConfirm({
  flow,
  dispatch,
  message,
  onConfirm
}) {
  const headingRef = y.useRef(null);
  const editing = flow.phase === "final-edit";
  y.useEffect(() => {
    if (!editing && !flow.focusFieldId) headingRef.current?.focus({
      preventScroll: true
    });
  }, [editing]);
  return h.jsxs("div", {
    className: "cf-dock-panel",
    "data-final-review": editing ? void 0 : true,
    "data-editing": editing || void 0,
    children: [h.jsx(ClarificationHeader, {
      headingRef,
      title: "确认研究需求"
    }), h.jsx("div", {
      className: "cf-dock-body",
      children: h.jsx(CfFieldList, {flow, dispatch})
    }), h.jsxs("div", {
      className: "cf-dock-footer cf-dock-confirm",
      children: [h.jsx("span", {
        className: "cf-dock-hint",
        "aria-live": "polite",
        children: editing ? "保存或取消修改后再提交" : message
      }), h.jsx(Mn, {
        "data-confirm-final": true,
        disabled: editing,
        onClick: onConfirm,
        children: "确认并提交"
      })]
    })]
  });
}

function FollowUpComposer({
  onSend,
  disabled = false,
  placeholder = "输入消息…"
}) {
  const [value, setValue] = y.useState("");
  function send(event) {
    event.preventDefault();
    if (disabled || !value.trim()) return;
    onSend(value.trim());
    setValue("");
  }
  return h.jsxs("form", {
    className: "cf-follow-up",
    "aria-label": "对话输入框",
    onSubmit: send,
    children: [h.jsx(Qh, {
      value,
      rows: 1,
      disabled,
      "aria-label": "输入消息",
      placeholder,
      onChange: event => setValue(event.target.value),
      onKeyDown: event => {
        if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) send(event);
      }
    }), h.jsx("button", {
      type: "submit",
      className: "cf-send",
      disabled: disabled || !value.trim(),
      "aria-label": "发送消息",
      children: h.jsx(wh, {
        className: "cf-arrow-up",
        "aria-hidden": true
      })
    })]
  });
}

function ClarificationStage({
  reducedMotion,
  contentKey,
  initialHeight,
  children
}) {
  return h.jsx(CfAutoHeight, {
    className: "cf-dock-surface",
    initialHeight,
    children: h.jsx(Si.div, {
      className: "cf-dock-content",
      initial: reducedMotion ? false : {
        opacity: 0,
        y: 8
      },
      animate: {
        opacity: 1,
        y: 0
      },
      transition: {
        duration: reducedMotion ? 0 : .2,
        ease: [.22, 1, .36, 1]
      },
      children
    }, contentKey)
  });
}

function ReportCreationCrumbs() {
  return h.jsxs(h.Fragment, {
    children: [
      h.jsxs("a", {className:"outline-page-back", href:"#", children:[
        h.jsx("svg", {width:16,height:16,viewBox:"0 0 16 16",fill:"none","aria-hidden":true,
          children:h.jsx("path",{d:"m10 3-6 5 6 5",stroke:"currentColor",strokeWidth:1.4,strokeLinecap:"round",strokeLinejoin:"round"})}),
        "返回"
      ]}),
      h.jsx("span", {"aria-hidden":true, children:"/"}),
      "智能创作报告",
      h.jsx("span", {"aria-hidden":true, children:"/"}),
      h.jsx("span", {"aria-current":"page", children:"报告创作"})
    ]
  });
}

function ReportCreationPage({className = "outline-stage", children}) {
  return h.jsxs("div", {
    className: "outline-page",
    children: [
      h.jsxs("nav", {
        className: "outline-page-crumb",
        "aria-label": "面包屑",
        children: h.jsx(ReportCreationCrumbs, {})
      }),
      h.jsx("main", {className:className, "aria-label":"报告创作",
        children
      })
    ]
  });
}

function YL({
  initialLaunch: launch,
  embedded = !1,
  active = !0,
  onActivate: onActivate,
  onComposePreview: onComposePreview,
  onConfirmUnbound
}) {
  const reducedMotion = UC(),
    [flow, dispatch] = y.useReducer(dockedFlowReducer, launch, input => input ? window.sessionReports.restore(input) || Ht(Hc(input.prompt, input.attachments || []), {
      type: "SUBMIT"
    }) : uw("partial")),
    [scenario, setScenario] = y.useState(launch ? "live" : "partial"),
    [previewPhase, setPreviewPhase] = y.useState(launch ? "processing" : "questions"),
    [autoAdvance, setAutoAdvance] = y.useState(!0),
    [controlsOpen, setControlsOpen] = y.useState(!1),
    [dockTarget, setDockTarget] = y.useState(null),
    [historyTarget, setHistoryTarget] = y.useState(null),
    [shouldSaveReport, setShouldSaveReport] = y.useState(Boolean(launch)),
    [clock, setClock] = y.useState(Date.now),
    pausedAt = y.useRef(null),
    pausedTime = y.useRef(0),
    confirmedReport = y.useRef(false),
    [recognitionStep, setRecognitionStep] = y.useState(0),
    [readingFiles, setReadingFiles] = y.useState(!1),
    [message, setMessage] = y.useState(""),
    fileInput = y.useRef(null),
    previousLaunch = y.useRef(launch);
  y.useEffect(() => {
    if (embedded) {
      setDockTarget(document.getElementById("white-clarification-dock"));
      setHistoryTarget(document.getElementById("home-conversation-history"));
    }
  }, [embedded, active]), y.useLayoutEffect(() => {
    embedded && launch && launch !== previousLaunch.current && (previousLaunch.current = launch, confirmedReport.current = false, setShouldSaveReport(true), setMessage(""), dispatch({
      type: "LOAD",
      state: window.sessionReports.restore(launch) || Ht(Hc(launch.prompt, launch.attachments || []), {
        type: "SUBMIT"
      })
    }), setScenario("live"), setPreviewPhase("processing"), setAutoAdvance(!0));
  }, [launch, embedded]);
  const question = flow.questions[flow.index],
    answer = question && flow.answers[question.id] || zc(),
    thinking = flow.phase === "thinking",
    generating = thinking && flow.thinkingDoneAt == null,
    totalDuration = CF_THINK_MS.reduce((sum, duration) => sum + duration, 0);
  y.useEffect(() => {
    if (!generating) return;
    if (!autoAdvance) {
      pausedAt.current ??= Date.now();
      return;
    }
    if (pausedAt.current != null) {
      pausedTime.current += Date.now() - pausedAt.current;
      pausedAt.current = null;
    }
    const update = () => {
      const now = Date.now() - pausedTime.current;
      setClock(now);
      if (now - flow.thinkingStartedAt >= totalDuration) dispatch({
        type: "THINKING_DONE",
        now
      });
    };
    const timer = setInterval(update, 200);
    update();
    return () => clearInterval(timer);
  }, [generating, autoAdvance, flow.thinkingStartedAt, totalDuration]);
  y.useEffect(() => {
    if (!active || !shouldSaveReport || !launch?.sessionId || !launch.runId) return;
    try {
      if (window.sessionReports.save(launch, flow)) return;
    } catch {}
    setMessage("本次会话未能保存，请返回项目后重试。");
  }, [active, shouldSaveReport, launch, flow]);

  function saveOutlineState(next) {
    try {
      if (window.sessionReports.save(launch, next)) return true;
    } catch {}
    setMessage("本次修改未能保存，请重新打开会话后重试。");
    return false;
  }

  function confirmReport() {
    if (confirmedReport.current) return;
    if (shouldSaveReport && launch) {
      const next = Ht(flow, {type:"CONFIRM_FINAL", outlineReadyAt:Date.now()+1800, launch:{...launch, templateSpec:libraryTemplate(launch)}});
      if (next.phase !== "outline-review") return;
      if (!launch.sessionId || !launch.runId) {
        if (!onConfirmUnbound?.(launch, next)) setMessage("本次任务未能保存，请重试。");
        return;
      }
      if (!saveOutlineState(next)) return;
      setMessage("");
      dispatch({type:"LOAD", state:next});
      return;
    }
    const now = Date.now();
    const next = dockedFlowReducer(flow, {type:"CONFIRM_FINAL", preview:true, now});
    if (next.phase !== "thinking") return;
    confirmedReport.current = true;
    setMessage("");
    setAutoAdvance(true);
    pausedAt.current = null;
    pausedTime.current = 0;
    setClock(now);
    dispatch({type:"LOAD", state:next});
  }

  const outlineReadyAt = flow.phase === "outline-review" ? flow.outlineReadyAt || 0 : 0;
  const preparingOutline = outlineReadyAt > clock;
  const outlineReady = flow.phase === "outline-review" && !preparingOutline;
  y.useLayoutEffect(() => {
    if (embedded && active && outlineReady && historyTarget) historyTarget.scrollTop = 0;
  }, [embedded, active, outlineReady, historyTarget]);
  y.useEffect(() => {
    if (!outlineReadyAt) return;
    const timer = setTimeout(() => setClock(Date.now()), Math.max(0, outlineReadyAt - Date.now()) + 10);
    return () => clearTimeout(timer);
  }, [outlineReadyAt]);

  function cancelOutline() {
    if (!window.sessionReports.cancelOutline(launch)) {
      setMessage("本次任务状态已变更，请重新打开会话。");
      return;
    }
    location.hash = "";
  }

  function startWriting() {
    const next = Ht(flow, {type:"CONFIRM_OUTLINE"});
    if (next.phase !== "executing") {
      dispatch({type:"LOAD", state:next});
      return;
    }
    if (saveOutlineState(next)) window.sessionReports.openSession(launch.sessionId);
  }
  y.useEffect(() => {
    if (flow.phase !== "processing" || embedded && !active) return;
    setRecognitionStep(0);
    if (!autoAdvance) return;
    cfRecogStart.current = performance.now();
    setCfRecogMs(null);
    const progress = setInterval(() => setRecognitionStep(step => Math.min(3, step + 1)), 700);
    const finish = setTimeout(() => {
      setCfRecogMs(performance.now() - cfRecogStart.current);
      dispatch({
        type: "PROCESSED"
      });
    }, 2450);
    return () => {
      clearInterval(progress);
      clearTimeout(finish);
    };
  }, [flow.phase, flow.material.prompt, flow.history.length, autoAdvance, active, embedded]);
  const cfStick = y.useRef(true),
    cfAutoScroll = y.useRef(0),
    cfLastHeight = y.useRef(0),
    cfRecogStart = y.useRef(0);
  const [cfRecogMs, setCfRecogMs] = y.useState(null);
  y.useEffect(() => {
    if (!historyTarget) return;
    const onScroll = () => {
      if (performance.now() - cfAutoScroll.current < 450) return;
      cfStick.current = historyTarget.scrollHeight - historyTarget.scrollTop - historyTarget.clientHeight < 48;
    };
    historyTarget.addEventListener("scroll", onScroll, {
      passive: true
    });
    return () => historyTarget.removeEventListener("scroll", onScroll);
  }, [historyTarget]);
  y.useLayoutEffect(() => {
    if (!active || !historyTarget || flow.phase === "outline-review") return;
    const follow = () => {
      const height = historyTarget.scrollHeight,
        delta = height - cfLastHeight.current;
      cfLastHeight.current = height;
      const max = height - historyTarget.clientHeight;
      if (!cfStick.current || max <= 0) return;
      cfAutoScroll.current = performance.now();
      if (delta > 32 && !reducedMotion) historyTarget.scrollTo({
        top: max,
        behavior: "smooth"
      });else historyTarget.scrollTop = max;
    };
    cfStick.current = true;
    historyTarget.scrollTop = historyTarget.scrollHeight;
    cfLastHeight.current = historyTarget.scrollHeight;
    const observer = new ResizeObserver(follow);
    observer.observe(historyTarget);
    Array.from(historyTarget.children).forEach(child => observer.observe(child));
    const mutations = new MutationObserver(() => Array.from(historyTarget.children).forEach(child => observer.observe(child)));
    mutations.observe(historyTarget, {
      childList: true
    });
    return () => {
      observer.disconnect();
      mutations.disconnect();
    };
  }, [active, historyTarget, reducedMotion, flow.phase === "outline-review"]);
  y.useEffect(() => {
    if (!dockTarget) return;
    const empty = active && (flow.phase === "outline-review" || (flow.phase === "thinking" && flow.thinkingDoneAt != null));
    if (empty) dockTarget.setAttribute("data-cf-dock-empty", "true");else dockTarget.removeAttribute("data-cf-dock-empty");
  }, [dockTarget, active, flow.phase, flow.thinkingDoneAt]);
  function loadPreview(F, ne) {
    if (generating) return;
    const scene = F === "live" && launch ? HL(launch, ne) : uw(F, ne);
    const ze = scene.phase === "round-review" ? dockedFlowReducer(scene, {
      type: "CONFIRM_ROUND",
      end: true
    }) : scene;
    confirmedReport.current = false;
    setShouldSaveReport(false);
    if (setScenario(F), setPreviewPhase(ze.phase === "final-review" ? "final-review" : ne), setAutoAdvance(ne !== "processing"), setMessage(""), dispatch({
      type: "LOAD",
      state: ze
    }), ne === "compose" && onComposePreview) {
      onComposePreview({
        prompt: ze.material.prompt,
        attachments: ze.material.attachments,
        skills: F === "live" ? launch?.skills : []
      });
      return;
    }
    onActivate == null || onActivate();
  }
  async function readAttachments(F) {
    const ne = [...(F.target.files || [])];
    if (ne.length) {
      if (ne.some(ze => !/(\.txt|\.md|\.markdown)$/i.test(ze.name))) {
        setMessage("请选择 TXT 或 Markdown 格式的资料。"), F.target.value = "";
        return;
      }
      setReadingFiles(!0), setMessage("");
      try {
        const ze = await Promise.all(ne.map(async Ne => ({
          name: Ne.name,
          text: await Ne.text()
        })));
        dispatch({
          type: "ATTACHMENTS",
          value: [...flow.material.attachments, ...ze]
        });
      } catch {
        setMessage("资料读取失败，请重新选择文件。");
      } finally {
        setReadingFiles(!1), F.target.value = "";
      }
    }
  }
  const cfProcessing = flow.phase === "processing",
    cfFields = cfProcessing ? kL(flow.material) : flow.fields,
    cfAsked = cfProcessing ? cfFields.filter(F => F.decision === "ASK").map(F => F.id) : (flow.history.length ? flow.history[0].questions : flow.questions).map(F => F.id),
    cfReportDone = thinking && flow.thinkingDoneAt != null,
    note = cfProcessing ? "" : flow.phase === "questions" ? `还需要确认 ${flow.questions.length} 项研究信息，请在下方${flow.questions.length > 1 ? "逐题" : ""}补充。` : thinking ? "研究需求已整理完毕。" : flow.phase === "outline-review" ? (preparingOutline ? "问题搜索和理解已完成，正在生成大纲…" : "报告大纲已生成。") : "请确认下方的研究需求。",
    transcript = h.jsxs("div", {
      className: "cf-conversation-history",
      children: [flow.phase !== "compose" && h.jsxs("div", {
        className: "cf-user-message cf-msg",
        children: [flow.material.prompt && h.jsx("p", {
          children: flow.material.prompt
        }), flow.material.attachments.length > 0 && h.jsx("div", {
          className: "cf-attachments",
          children: flow.material.attachments.map((F, ne) => h.jsxs("details", {
            className: "cf-attachment-detail",
            children: [h.jsxs("summary", {
              children: [h.jsx(Df, {
                "aria-hidden": true
              }), F.name]
            }), h.jsx("pre", {
              children: F.text
            })]
          }, `${F.name}-${ne}`))
        })]
      }), flow.phase !== "compose" && h.jsxs("div", {
        className: "cf-agent-turn cf-msg",
        children: [h.jsx("div", {
          className: "cf-processing-message",
          "data-processing-message": true,
          "data-paused": !autoAdvance,
          children: h.jsx(CfStepTrace, {
            title: "正在识别研究需求",
            doneTitle: "已识别研究需求",
            label: "识别过程",
            steps: cfRecognitionSteps({
              material: flow.material,
              fields: cfFields,
              asked: cfAsked,
              step: recognitionStep,
              done: !cfProcessing
            }),
            done: !cfProcessing,
            elapsedMs: cfProcessing ? recognitionStep > 0 ? performance.now() - cfRecogStart.current : null : cfRecogMs,
            orb: cfProcessing ? AL("processing", recognitionStep, 0, flow.processReason) : null
          })
        }), note ? h.jsx("p", {
          className: "cf-agent-text",
          children: note
        }, note) : null]
      }), outlineReady && h.jsx(OutlineReview, {
        outline: flow.definition.outline,
        topic: flow.definition.fields.find(field => field.id === "F01")?.value,
        templateName: launch?.template,
        error: flow.error || message,
        settings: flow.definition.outlineSettings || {},
        onCancel: cancelOutline,
        onSettingsChange: settings => dispatch({type:"EDIT_OUTLINE_SETTINGS", settings}),
        onChange: outline => dispatch({type:"EDIT_OUTLINE", outline}),
        onConfirm: startWriting
      }), thinking && h.jsxs(h.Fragment, {
        children: [h.jsx("div", {
          className: "cf-system-event cf-msg",
          role: "note",
          children: h.jsx("span", {
            children: "已确认并提交研究需求"
          })
        }), h.jsx(CfThinkingThread, {
          flow,
          now: clock,
          launch: scenario === "live" ? launch : null,
          message
        })]
      })]
    }),
    cfStageKey = flow.phase === "questions" ? `q-${flow.round}-${question ? question.id : ""}` : flow.phase === "final-review" || flow.phase === "final-edit" ? "confirm" : cfReportDone ? "done" : flow.phase,
    stageContent = flow.phase === "compose" ? h.jsxs(yc, {
      className: "cf-action-panel cf-compose-panel",
      children: [h.jsxs(_o, {
        children: [h.jsx($o, {
          role: "heading",
          "aria-level": 2,
          children: "描述你的战略研究任务"
        }), h.jsx(rl, {
          children: "主题、目标、范围和读者能说清多少，就先写多少。"
        })]
      }), h.jsxs(Zs, {
        children: [h.jsx(il, {
          children: h.jsxs(kr, {
            children: [h.jsx(Dr, {
              htmlFor: "cf-prompt",
              className: "sr-only",
              children: "报告任务描述"
            }), h.jsx(Qh, {
              id: "cf-prompt",
              placeholder: "例如：帮我分析中国新能源汽车行业未来三年的发展趋势。",
              rows: 5,
              value: flow.material.prompt,
              onChange: F => dispatch({
                type: "PROMPT",
                value: F.target.value
              }),
              onKeyDown: F => {
                (F.ctrlKey || F.metaKey) && F.key === "Enter" && (F.preventDefault(), readingFiles || dispatch({
                  type: "SUBMIT"
                }));
              }
            })]
          })
        }), h.jsx("input", {
          ref: fileInput,
          type: "file",
          accept: ".txt,.md,.markdown,text/plain,text/markdown",
          multiple: !0,
          hidden: !0,
          onChange: readAttachments
        }), h.jsx("div", {
          className: "cf-compose-attachments",
          children: flow.material.attachments.map((F, ne) => h.jsxs("span", {
            children: [h.jsx(Df, {}), F.name, h.jsx(Mn, {
              variant: "ghost",
              size: "icon-xs",
              "aria-label": `移除${F.name}`,
              onClick: () => dispatch({
                type: "ATTACHMENTS",
                value: flow.material.attachments.filter((ze, Ne) => Ne !== ne)
              }),
              children: h.jsx($w, {})
            })]
          }, `${F.name}-${ne}`))
        }), (flow.error || message) && h.jsx("p", {
          className: "cf-error",
          role: "alert",
          children: flow.error || message
        })]
      }), h.jsxs(Qs, {
        className: "cf-panel-footer",
        children: [h.jsxs(Mn, {
          variant: "ghost",
          size: "sm",
          onClick: () => {
            var F;
            return (F = fileInput.current) == null ? void 0 : F.click();
          },
          disabled: readingFiles,
          children: [h.jsx(zw, {
            "data-icon": "inline-start"
          }), readingFiles ? "读取资料中" : "添加资料"]
        }), h.jsxs(Mn, {
          onClick: () => dispatch({
            type: "SUBMIT"
          }),
          disabled: readingFiles,
          children: ["提交并识别", h.jsx(Mo, {
            "data-icon": "inline-end"
          })]
        })]
      }), h.jsx("p", {
        className: "cf-format-note",
        children: "可添加 TXT 或 Markdown 资料 · Ctrl / ⌘ + Enter 提交"
      })]
    }) : flow.phase === "processing" ? h.jsx("div", {
      className: "cf-dock-status",
      role: "status",
      children: "识别完成后，会在这里请你补充信息"
    }) : flow.phase === "questions" ? question ? h.jsx(ClarificationSteps, {
      flow: flow,
      question: question,
      answer: answer,
      dispatch: dispatch,
      reducedMotion: reducedMotion
    }) : null : flow.phase === "final-review" || flow.phase === "final-edit" ? h.jsx(ClarificationConfirm, {
      flow: flow,
      dispatch,
      message,
      onConfirm: confirmReport
    }) : thinking && !cfReportDone ? h.jsx(FollowUpComposer, {
      placeholder: "补充说明或追问…",
      onSend: value => dispatch({
        type: "FOLLOW_UP",
        value
      })
    }) : null,
    product = h.jsx("section", {
      className: "cf-product",
      "aria-label": "战略报告需求澄清",
      "data-product-surface": true,
      children: h.jsx("div", {
        className: "cf-conversation",
        "data-flow-phase": flow.phase,
        children: h.jsxs("div", {
          className: "cf-conversation-inner",
          children: [!embedded && transcript, h.jsx("div", {
            className: "cf-composer-stage",
            children: h.jsx(ClarificationStage, {
              reducedMotion: reducedMotion,
              contentKey: cfStageKey,
              initialHeight: shouldSaveReport && flow.phase === "processing" ? 126 : null,
              children: stageContent
            })
          })]
        })
      })
    }),
    demoControls = showDemoConsole && h.jsxs("aside", {
      className: "cf-demo-panel",
      "data-open": controlsOpen,
      "data-demo-controls": true,
      "aria-label": "演示控制台",
      children: [h.jsxs("button", {
        type: "button",
        className: "cf-demo-heading",
        onClick: () => setControlsOpen(open => !open),
        "aria-expanded": controlsOpen,
        "aria-controls": "cf-demo-content",
        "aria-label": controlsOpen ? "收起演示控制台" : "展开演示控制台",
        children: [h.jsx(d6, {
          "aria-hidden": true
        }), h.jsx("span", {
          children: controlsOpen ? "演示控制台" : "演示"
        }), controlsOpen && h.jsx(xw, {
          "data-open": true,
          "aria-hidden": true
        })]
      }), h.jsxs("div", {
        className: "cf-demo-content",
        id: "cf-demo-content",
        hidden: !controlsOpen,
        children: [h.jsxs(il, {
          children: [h.jsxs(kr, {
            children: [h.jsx(Dr, {
              htmlFor: "cf-scenario",
              children: "任务情况"
            }), h.jsxs(Z5, {
              value: scenario,
              onValueChange: value => loadPreview(value, previewPhase),
              children: [h.jsx(ew, {
                id: "cf-scenario",
                className: "w-full",
                "data-scenario-trigger": true,
                children: h.jsx(J5, {})
              }), h.jsx(tw, {
                position: "popper",
                "data-cf-menu": true,
                children: h.jsxs(Q5, {
                  children: [launch && h.jsx(Jh, {
                    value: "live",
                    children: "本次首页需求"
                  }), Ic.map(item => h.jsx(Jh, {
                    value: item.id,
                    children: item.title
                  }, item.id))]
                })
              })]
            })]
          }), h.jsxs(kr, {
            children: [h.jsx(Dr, {
              htmlFor: "cf-preview",
              children: "起始状态"
            }), h.jsxs(Z5, {
              value: previewPhase,
              onValueChange: value => loadPreview(scenario, value),
              children: [h.jsx(ew, {
                id: "cf-preview",
                className: "w-full",
                "data-preview-trigger": true,
                children: h.jsx(J5, {})
              }), h.jsx(tw, {
                position: "popper",
                "data-cf-menu": true,
                children: h.jsx(Q5, {
                  children: IL.map(item => h.jsx(Jh, {
                    value: item.value,
                    children: item.label
                  }, item.value))
                })
              })]
            })]
          })]
        }), h.jsxs("div", {
          className: "cf-demo-switch",
          children: [h.jsx("label", {
            htmlFor: "cf-auto-advance",
            children: "自动推进"
          }), h.jsx(tT, {
            id: "cf-auto-advance",
            checked: autoAdvance,
            onCheckedChange: setAutoAdvance
          })]
        }), h.jsx(Mn, {
          type: "button",
          variant: "outline",
          className: "w-full",
          onClick: () => loadPreview(scenario, previewPhase),
          children: "重置演示"
        })]
      })]
    });
  if (embedded && active && outlineReady) {
    return historyTarget && ml.createPortal(h.jsx("div", {
      className:"outline-page outline-editor clarification-app cf-history-host", "data-embedded":true, children:transcript
    }), historyTarget);
  }
  return h.jsx(w1, {
    reducedMotion: "user",
    children: embedded ? h.jsxs(h.Fragment, {
      children: [showDemoConsole && h.jsx("div", {
        className: "clarification-app cf-controls-host",
        "data-embedded": !0,
        children: demoControls
      }), active && historyTarget && ml.createPortal(h.jsx("div", {
        className: "clarification-app cf-history-host",
        "data-embedded": true,
        children: transcript
      }), historyTarget), active && dockTarget && ml.createPortal(h.jsx("div", {
        className: "clarification-app cf-home-flow",
        "data-embedded": !0,
        children: product
      }), dockTarget)]
    }) : h.jsxs("div", {
      className: "clarification-app",
      children: [product, demoControls]
    })
  });
}
const SessionPane=createSessionPane(y,ml);
const Generation=createGeneration(y);
const AgentVisualizationPane=createAgentVisualizationPane(y,ml);
function tP({initialPreview=false}) {
  const sessions=window.sessionReports;
  function lookup(id) {
    const workspace = gd();
    let launch=sessions.launchFor(id);
    if(!launch && id===window.workbenchExample?.id) {
      try {localStorage.setItem(Wd,JSON.stringify(window.workbenchExample.addTo(workspace)));launch=sessions.launchFor(id);} catch {}
    }
    return launch;
  }
  function resolve(hash) {
    if (hash === "#model-management") return {hash,kind:"settings",launch:null};
    if (hash === "#/library/metrics" || hash === "#/library/knowledge" || hash === "#/library/templates" || hash === "#/library/skills") return {hash,kind:"library",id:hash.slice("#/library/".length),launch:null};
    if (hash.startsWith("#template-share=")) return {hash:"",kind:"home",launch:null};
    let path=sessions.readRoute(hash);
    if(!path && hash === "#/clarification"){
      if(new URLSearchParams(location.search).get("demo")==="clarification")return {hash,kind:"visualization-example",launch:null};
      const saved=$L();
      if(!saved?.sessionId || !sessions.generationFor(saved.sessionId)) return {hash,kind:initialPreview?"visualization-example":"clarification",launch:initialPreview||saved?.sessionId?null:saved};
      path={kind:"clarification",id:saved.sessionId};
    }
    if(!path) return {hash,kind:"home",launch:null};
    const {id,kind}=path;
    if(kind==="project") return {hash,kind,id,launch:null};
    const launch=lookup(id);
    if(!launch) return {hash,id,kind:"missing",launch:null};
    const actual=sessions.sessionView(id);
    if (kind === "clarification" && launch.agentVisualization) return {hash,id,kind:"clarification",launch};
    const next=kind==="compose" && actual!=="report" && actual!=="generating" ? "compose" : actual || "clarification";
    return {hash:sessions.hashFor(next,id),id,kind:next,launch};
  }
  const [view,setView]=y.useState(()=>resolve(location.hash || (initialPreview ? "#/clarification" : "")));
  const {kind,launch,id}=view;
  const [composerSeed,setComposerSeed]=y.useState(null);
  const [composerKey,setComposerKey]=y.useState(0);
  function sync(hash,returningToDraft=false) {
    const next=resolve(hash);
    next.returningToDraft=returningToDraft;
    if (initialPreview && next.kind === "home") window.history.replaceState(null, "", "./");
    else if(location.hash!==next.hash) window.history.replaceState(null,"",next.hash || location.pathname+location.search);
    setView(prev=>prev.hash===next.hash && prev.kind===next.kind && prev.launch?.runId===next.launch?.runId ? prev : next);
  }
  y.useEffect(()=>{
    function changed(event){
      const hash=location.hash;
      const path=sessions.readRoute(hash);
      const returningToDraft=Boolean(history.state?.modelSettingsSource && event.oldURL?.endsWith("#model-management"));
      if(!returningToDraft && path?.kind==="compose" && !["report","generating"].includes(sessions.sessionView(path.id))) {
        setComposerSeed(null);setComposerKey(key=>key+1);
      }
      sync(hash,returningToDraft);
      if (returningToDraft) requestAnimationFrame(()=>{
        document.querySelector('[aria-label="选择模型"]')?.focus({preventScroll:true});
      });
    }
    function updated(){
      const path=sessions.readRoute(location.hash);
      if(!path || path.kind==="project") return;
      if(path.kind==="clarification" && sessions.launchFor(path.id)?.agentVisualization) return;
      const actual=sessions.sessionView(path.id);
      if(path.kind==="compose" && actual!=="generating" && actual!=="report") return;
      if(path.kind!==actual) sync(location.hash);
    }
    window.addEventListener("hashchange",changed);
    window.addEventListener("gkx-report-updated",updated);
    sync(location.hash || (initialPreview ? "#/clarification" : ""));
    return ()=>{
      window.removeEventListener("hashchange",changed);
      window.removeEventListener("gkx-report-updated",updated);
    };
  },[]);
  y.useEffect(()=>{
    if(new URLSearchParams(location.search).get("example")==="outline" && window.workbenchExample){
      const workspace=gd();
      const saved=workspace.reports.find(report=>report.outlineExample && report.session?.agentVisualization === "outline-example" && ["processing","outline-review"].includes(report.session?.state?.phase));
      const url=new URL(location.href);url.searchParams.delete("example");
      window.history.replaceState(null,"",url.href);
      if(saved){activateSession(sessions.launchFor(saved.id),true);return;}
      const exampleWorkspace=window.workbenchExample.addTo({folders:workspace.folders,reports:[]});
      const source=exampleWorkspace.reports.find(row=>row.id===window.workbenchExample.id);
      if(!localStorage.getItem(Wd) || !workspace.folders.some(item=>item.id===source.folderId)){
        localStorage.setItem(Wd,JSON.stringify({...workspace,folders:exampleWorkspace.folders}));
      }
      const input={prompt:"帮我分析中国新能源汽车行业未来三年的发展趋势，重点看竞争格局和区域差异，给企业管理层做业务规划参考。",folderId:source.folderId,type:source.type,template:"不使用模板",model:source.model,attachments:[],outlineExample:true,agentVisualization:"outline-example"};
      activateSession(sessions.begin(input),true);
      return;
    }
    if(new URLSearchParams(location.search).get("example")==="logistics" && window.workbenchExample) {
      const workspace=window.workbenchExample.addTo(gd());
      try {
        localStorage.setItem(Wd,JSON.stringify(workspace));
        const home=new URL(location.href); home.searchParams.delete("example");
        window.history.replaceState(null,"",home.href);
        window.sessionReports.showReport(window.workbenchExample.id);
        return;
      } catch {}
    }

  },[]);
  function activateSession(next,replace=false) {
    fw(next);
    const hash=sessions.sessionHash(next.sessionId);
    if(replace) window.history.replaceState(null,"",hash);
    else location.hash=hash;
    sync(hash);
  }
  function start(input) {
    try {activateSession(sessions.begin({...input,agentVisualization:"session"}));return true;} catch {return false;}
  }
  function confirmUnbound(previous,state) {
    try {
      const next=sessions.begin({
        type:"战略分析报告",model:"GLM 5.2",template:"不使用模板",
        ...previous,folderId:previous?.folderId || "independent",
        prompt:state.material.prompt,attachments:state.material.attachments
      },state);
      activateSession(next,true);return true;
    } catch {return false;}
  }
  function reset(){
    setComposerSeed(null);
    try{sessionStorage.removeItem("gkx-writing-prototype:clarification-launch");}catch{}
    location.hash="";sync("");
  }
  function exit(prompt) {
    if(launch?.sessionId) {sessions.again(launch.sessionId);return;}
    if(launch && prompt!==undefined)fw({...launch,prompt});
    reset();
  }
  function showDemoComposer(seed){location.hash="";sync("");setComposerSeed(seed);}
  const paneTitle=kind==="generating" ? "报告生成" : ["report","missing"].includes(kind) ? "报告详情" : null;
  const visualization=kind==="visualization-example" || (kind==="clarification" && launch?.agentVisualization);
  const workflow=Boolean(paneTitle) || kind==="clarification" || visualization;
  const libraryPage=kind==="settings" ? "models" : kind==="library" ? id : null;
  const headerTitle=libraryTitles[libraryPage] || paneTitle || (visualization ? "写作会话" : null);
  const sessionHeader=headerTitle && h.jsxs(h.Fragment,{children:[
    launch?.project && h.jsx("span",{className:"workspace-crumb-project",title:launch.project,children:launch.project}),
    launch?.project && h.jsx("span",{className:"strategy-crumb-divider","aria-hidden":true,children:"/"}),
    h.jsx("strong",{"aria-current":"page",children:headerTitle})
  ]});
  return h.jsxs(h.Fragment,{children:[
    h.jsx(h$, {initialLaunch:launch,returningToDraft:view.returningToDraft,composerSeed,onStartClarification:start,
      projectId:kind==="project"?id:null,workflowActive:workflow,sessionHeader,onResetClarification:reset,
      libraryPage,onShowComposer:()=>{location.hash="";sync("");}},composerKey),
    libraryPage ? null : visualization ? h.jsx(AgentVisualizationPane,{launch},launch?.runId || "example") : kind === "generating" ? h.jsx(ReportCreationPage, {
      className:"outline-stage generation-stage",
      children:h.jsx(Generation, {launch}, id)
    }) : paneTitle ? h.jsx(SessionPane,{
      kind,launch,title:paneTitle,download:downloadReviewedReport,
      onContinue:launch ? text => showDemoComposer({
        ...launch, sourceTaskId:id,
        prompt:launch.prompt + "\n\n补充要求：" + text
      }) : undefined
    },kind+":"+id)
      : h.jsx(YL,{
      initialLaunch:launch,embedded:true,active:workflow,onComposePreview:showDemoComposer,onConfirmUnbound:confirmUnbound,
      onActivate:()=>{const hash=launch?.sessionId?sessions.sessionHash(launch.sessionId):"#/clarification";location.hash=hash;sync(hash);},onExit:exit
    },launch?.runId||"preview")
  ]});
}
export{tP as F,FL as c,h as j,y as r};
