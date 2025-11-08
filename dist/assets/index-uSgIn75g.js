(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))o(a);new MutationObserver(a=>{for(const l of a)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&o(u)}).observe(document,{childList:!0,subtree:!0});function r(a){const l={};return a.integrity&&(l.integrity=a.integrity),a.referrerPolicy&&(l.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?l.credentials="include":a.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function o(a){if(a.ep)return;a.ep=!0;const l=r(a);fetch(a.href,l)}})();function l3(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var s0={exports:{}},lu={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var X2;function c3(){if(X2)return lu;X2=1;var n=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function r(o,a,l){var u=null;if(l!==void 0&&(u=""+l),a.key!==void 0&&(u=""+a.key),"key"in a){l={};for(var f in a)f!=="key"&&(l[f]=a[f])}else l=a;return a=l.ref,{$$typeof:n,type:o,key:u,ref:a!==void 0?a:null,props:l}}return lu.Fragment=e,lu.jsx=r,lu.jsxs=r,lu}var W2;function u3(){return W2||(W2=1,s0.exports=c3()),s0.exports}var d=u3(),l0={exports:{}},Te={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var K2;function d3(){if(K2)return Te;K2=1;var n=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),r=Symbol.for("react.fragment"),o=Symbol.for("react.strict_mode"),a=Symbol.for("react.profiler"),l=Symbol.for("react.consumer"),u=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),v=Symbol.iterator;function y(A){return A===null||typeof A!="object"?null:(A=v&&A[v]||A["@@iterator"],typeof A=="function"?A:null)}var b={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,j={};function E(A,X,ne){this.props=A,this.context=X,this.refs=j,this.updater=ne||b}E.prototype.isReactComponent={},E.prototype.setState=function(A,X){if(typeof A!="object"&&typeof A!="function"&&A!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,A,X,"setState")},E.prototype.forceUpdate=function(A){this.updater.enqueueForceUpdate(this,A,"forceUpdate")};function C(){}C.prototype=E.prototype;function M(A,X,ne){this.props=A,this.context=X,this.refs=j,this.updater=ne||b}var D=M.prototype=new C;D.constructor=M,S(D,E.prototype),D.isPureReactComponent=!0;var R=Array.isArray,k={H:null,A:null,T:null,S:null,V:null},N=Object.prototype.hasOwnProperty;function O(A,X,ne,re,ce,ge){return ne=ge.ref,{$$typeof:n,type:A,key:X,ref:ne!==void 0?ne:null,props:ge}}function U(A,X){return O(A.type,X,void 0,void 0,void 0,A.props)}function P(A){return typeof A=="object"&&A!==null&&A.$$typeof===n}function Z(A){var X={"=":"=0",":":"=2"};return"$"+A.replace(/[=:]/g,function(ne){return X[ne]})}var W=/\/+/g;function Y(A,X){return typeof A=="object"&&A!==null&&A.key!=null?Z(""+A.key):X.toString(36)}function oe(){}function ie(A){switch(A.status){case"fulfilled":return A.value;case"rejected":throw A.reason;default:switch(typeof A.status=="string"?A.then(oe,oe):(A.status="pending",A.then(function(X){A.status==="pending"&&(A.status="fulfilled",A.value=X)},function(X){A.status==="pending"&&(A.status="rejected",A.reason=X)})),A.status){case"fulfilled":return A.value;case"rejected":throw A.reason}}throw A}function le(A,X,ne,re,ce){var ge=typeof A;(ge==="undefined"||ge==="boolean")&&(A=null);var ue=!1;if(A===null)ue=!0;else switch(ge){case"bigint":case"string":case"number":ue=!0;break;case"object":switch(A.$$typeof){case n:case e:ue=!0;break;case g:return ue=A._init,le(ue(A._payload),X,ne,re,ce)}}if(ue)return ce=ce(A),ue=re===""?"."+Y(A,0):re,R(ce)?(ne="",ue!=null&&(ne=ue.replace(W,"$&/")+"/"),le(ce,X,ne,"",function(Ge){return Ge})):ce!=null&&(P(ce)&&(ce=U(ce,ne+(ce.key==null||A&&A.key===ce.key?"":(""+ce.key).replace(W,"$&/")+"/")+ue)),X.push(ce)),1;ue=0;var De=re===""?".":re+":";if(R(A))for(var je=0;je<A.length;je++)re=A[je],ge=De+Y(re,je),ue+=le(re,X,ne,ge,ce);else if(je=y(A),typeof je=="function")for(A=je.call(A),je=0;!(re=A.next()).done;)re=re.value,ge=De+Y(re,je++),ue+=le(re,X,ne,ge,ce);else if(ge==="object"){if(typeof A.then=="function")return le(ie(A),X,ne,re,ce);throw X=String(A),Error("Objects are not valid as a React child (found: "+(X==="[object Object]"?"object with keys {"+Object.keys(A).join(", ")+"}":X)+"). If you meant to render a collection of children, use an array instead.")}return ue}function V(A,X,ne){if(A==null)return A;var re=[],ce=0;return le(A,re,"","",function(ge){return X.call(ne,ge,ce++)}),re}function I(A){if(A._status===-1){var X=A._result;X=X(),X.then(function(ne){(A._status===0||A._status===-1)&&(A._status=1,A._result=ne)},function(ne){(A._status===0||A._status===-1)&&(A._status=2,A._result=ne)}),A._status===-1&&(A._status=0,A._result=X)}if(A._status===1)return A._result.default;throw A._result}var te=typeof reportError=="function"?reportError:function(A){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var X=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof A=="object"&&A!==null&&typeof A.message=="string"?String(A.message):String(A),error:A});if(!window.dispatchEvent(X))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",A);return}console.error(A)};function se(){}return Te.Children={map:V,forEach:function(A,X,ne){V(A,function(){X.apply(this,arguments)},ne)},count:function(A){var X=0;return V(A,function(){X++}),X},toArray:function(A){return V(A,function(X){return X})||[]},only:function(A){if(!P(A))throw Error("React.Children.only expected to receive a single React element child.");return A}},Te.Component=E,Te.Fragment=r,Te.Profiler=a,Te.PureComponent=M,Te.StrictMode=o,Te.Suspense=m,Te.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=k,Te.__COMPILER_RUNTIME={__proto__:null,c:function(A){return k.H.useMemoCache(A)}},Te.cache=function(A){return function(){return A.apply(null,arguments)}},Te.cloneElement=function(A,X,ne){if(A==null)throw Error("The argument must be a React element, but you passed "+A+".");var re=S({},A.props),ce=A.key,ge=void 0;if(X!=null)for(ue in X.ref!==void 0&&(ge=void 0),X.key!==void 0&&(ce=""+X.key),X)!N.call(X,ue)||ue==="key"||ue==="__self"||ue==="__source"||ue==="ref"&&X.ref===void 0||(re[ue]=X[ue]);var ue=arguments.length-2;if(ue===1)re.children=ne;else if(1<ue){for(var De=Array(ue),je=0;je<ue;je++)De[je]=arguments[je+2];re.children=De}return O(A.type,ce,void 0,void 0,ge,re)},Te.createContext=function(A){return A={$$typeof:u,_currentValue:A,_currentValue2:A,_threadCount:0,Provider:null,Consumer:null},A.Provider=A,A.Consumer={$$typeof:l,_context:A},A},Te.createElement=function(A,X,ne){var re,ce={},ge=null;if(X!=null)for(re in X.key!==void 0&&(ge=""+X.key),X)N.call(X,re)&&re!=="key"&&re!=="__self"&&re!=="__source"&&(ce[re]=X[re]);var ue=arguments.length-2;if(ue===1)ce.children=ne;else if(1<ue){for(var De=Array(ue),je=0;je<ue;je++)De[je]=arguments[je+2];ce.children=De}if(A&&A.defaultProps)for(re in ue=A.defaultProps,ue)ce[re]===void 0&&(ce[re]=ue[re]);return O(A,ge,void 0,void 0,null,ce)},Te.createRef=function(){return{current:null}},Te.forwardRef=function(A){return{$$typeof:f,render:A}},Te.isValidElement=P,Te.lazy=function(A){return{$$typeof:g,_payload:{_status:-1,_result:A},_init:I}},Te.memo=function(A,X){return{$$typeof:p,type:A,compare:X===void 0?null:X}},Te.startTransition=function(A){var X=k.T,ne={};k.T=ne;try{var re=A(),ce=k.S;ce!==null&&ce(ne,re),typeof re=="object"&&re!==null&&typeof re.then=="function"&&re.then(se,te)}catch(ge){te(ge)}finally{k.T=X}},Te.unstable_useCacheRefresh=function(){return k.H.useCacheRefresh()},Te.use=function(A){return k.H.use(A)},Te.useActionState=function(A,X,ne){return k.H.useActionState(A,X,ne)},Te.useCallback=function(A,X){return k.H.useCallback(A,X)},Te.useContext=function(A){return k.H.useContext(A)},Te.useDebugValue=function(){},Te.useDeferredValue=function(A,X){return k.H.useDeferredValue(A,X)},Te.useEffect=function(A,X,ne){var re=k.H;if(typeof ne=="function")throw Error("useEffect CRUD overload is not enabled in this build of React.");return re.useEffect(A,X)},Te.useId=function(){return k.H.useId()},Te.useImperativeHandle=function(A,X,ne){return k.H.useImperativeHandle(A,X,ne)},Te.useInsertionEffect=function(A,X){return k.H.useInsertionEffect(A,X)},Te.useLayoutEffect=function(A,X){return k.H.useLayoutEffect(A,X)},Te.useMemo=function(A,X){return k.H.useMemo(A,X)},Te.useOptimistic=function(A,X){return k.H.useOptimistic(A,X)},Te.useReducer=function(A,X,ne){return k.H.useReducer(A,X,ne)},Te.useRef=function(A){return k.H.useRef(A)},Te.useState=function(A){return k.H.useState(A)},Te.useSyncExternalStore=function(A,X,ne){return k.H.useSyncExternalStore(A,X,ne)},Te.useTransition=function(){return k.H.useTransition()},Te.version="19.1.0",Te}var Z2;function Wv(){return Z2||(Z2=1,l0.exports=d3()),l0.exports}var B=Wv();const fn=l3(B);var c0={exports:{}},cu={},u0={exports:{}},d0={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Q2;function f3(){return Q2||(Q2=1,function(n){function e(V,I){var te=V.length;V.push(I);e:for(;0<te;){var se=te-1>>>1,A=V[se];if(0<a(A,I))V[se]=I,V[te]=A,te=se;else break e}}function r(V){return V.length===0?null:V[0]}function o(V){if(V.length===0)return null;var I=V[0],te=V.pop();if(te!==I){V[0]=te;e:for(var se=0,A=V.length,X=A>>>1;se<X;){var ne=2*(se+1)-1,re=V[ne],ce=ne+1,ge=V[ce];if(0>a(re,te))ce<A&&0>a(ge,re)?(V[se]=ge,V[ce]=te,se=ce):(V[se]=re,V[ne]=te,se=ne);else if(ce<A&&0>a(ge,te))V[se]=ge,V[ce]=te,se=ce;else break e}}return I}function a(V,I){var te=V.sortIndex-I.sortIndex;return te!==0?te:V.id-I.id}if(n.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var l=performance;n.unstable_now=function(){return l.now()}}else{var u=Date,f=u.now();n.unstable_now=function(){return u.now()-f}}var m=[],p=[],g=1,v=null,y=3,b=!1,S=!1,j=!1,E=!1,C=typeof setTimeout=="function"?setTimeout:null,M=typeof clearTimeout=="function"?clearTimeout:null,D=typeof setImmediate<"u"?setImmediate:null;function R(V){for(var I=r(p);I!==null;){if(I.callback===null)o(p);else if(I.startTime<=V)o(p),I.sortIndex=I.expirationTime,e(m,I);else break;I=r(p)}}function k(V){if(j=!1,R(V),!S)if(r(m)!==null)S=!0,N||(N=!0,Y());else{var I=r(p);I!==null&&le(k,I.startTime-V)}}var N=!1,O=-1,U=5,P=-1;function Z(){return E?!0:!(n.unstable_now()-P<U)}function W(){if(E=!1,N){var V=n.unstable_now();P=V;var I=!0;try{e:{S=!1,j&&(j=!1,M(O),O=-1),b=!0;var te=y;try{t:{for(R(V),v=r(m);v!==null&&!(v.expirationTime>V&&Z());){var se=v.callback;if(typeof se=="function"){v.callback=null,y=v.priorityLevel;var A=se(v.expirationTime<=V);if(V=n.unstable_now(),typeof A=="function"){v.callback=A,R(V),I=!0;break t}v===r(m)&&o(m),R(V)}else o(m);v=r(m)}if(v!==null)I=!0;else{var X=r(p);X!==null&&le(k,X.startTime-V),I=!1}}break e}finally{v=null,y=te,b=!1}I=void 0}}finally{I?Y():N=!1}}}var Y;if(typeof D=="function")Y=function(){D(W)};else if(typeof MessageChannel<"u"){var oe=new MessageChannel,ie=oe.port2;oe.port1.onmessage=W,Y=function(){ie.postMessage(null)}}else Y=function(){C(W,0)};function le(V,I){O=C(function(){V(n.unstable_now())},I)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(V){V.callback=null},n.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):U=0<V?Math.floor(1e3/V):5},n.unstable_getCurrentPriorityLevel=function(){return y},n.unstable_next=function(V){switch(y){case 1:case 2:case 3:var I=3;break;default:I=y}var te=y;y=I;try{return V()}finally{y=te}},n.unstable_requestPaint=function(){E=!0},n.unstable_runWithPriority=function(V,I){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var te=y;y=V;try{return I()}finally{y=te}},n.unstable_scheduleCallback=function(V,I,te){var se=n.unstable_now();switch(typeof te=="object"&&te!==null?(te=te.delay,te=typeof te=="number"&&0<te?se+te:se):te=se,V){case 1:var A=-1;break;case 2:A=250;break;case 5:A=1073741823;break;case 4:A=1e4;break;default:A=5e3}return A=te+A,V={id:g++,callback:I,priorityLevel:V,startTime:te,expirationTime:A,sortIndex:-1},te>se?(V.sortIndex=te,e(p,V),r(m)===null&&V===r(p)&&(j?(M(O),O=-1):j=!0,le(k,te-se))):(V.sortIndex=A,e(m,V),S||b||(S=!0,N||(N=!0,Y()))),V},n.unstable_shouldYield=Z,n.unstable_wrapCallback=function(V){var I=y;return function(){var te=y;y=I;try{return V.apply(this,arguments)}finally{y=te}}}}(d0)),d0}var J2;function h3(){return J2||(J2=1,u0.exports=f3()),u0.exports}var f0={exports:{}},Tn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var e_;function m3(){if(e_)return Tn;e_=1;var n=Wv();function e(m){var p="https://react.dev/errors/"+m;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var g=2;g<arguments.length;g++)p+="&args[]="+encodeURIComponent(arguments[g])}return"Minified React error #"+m+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function r(){}var o={d:{f:r,r:function(){throw Error(e(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for("react.portal");function l(m,p,g){var v=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:v==null?null:""+v,children:m,containerInfo:p,implementation:g}}var u=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function f(m,p){if(m==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return Tn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=o,Tn.createPortal=function(m,p){var g=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(e(299));return l(m,p,null,g)},Tn.flushSync=function(m){var p=u.T,g=o.p;try{if(u.T=null,o.p=2,m)return m()}finally{u.T=p,o.p=g,o.d.f()}},Tn.preconnect=function(m,p){typeof m=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,o.d.C(m,p))},Tn.prefetchDNS=function(m){typeof m=="string"&&o.d.D(m)},Tn.preinit=function(m,p){if(typeof m=="string"&&p&&typeof p.as=="string"){var g=p.as,v=f(g,p.crossOrigin),y=typeof p.integrity=="string"?p.integrity:void 0,b=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;g==="style"?o.d.S(m,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:v,integrity:y,fetchPriority:b}):g==="script"&&o.d.X(m,{crossOrigin:v,integrity:y,fetchPriority:b,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},Tn.preinitModule=function(m,p){if(typeof m=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var g=f(p.as,p.crossOrigin);o.d.M(m,{crossOrigin:g,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0})}}else p==null&&o.d.M(m)},Tn.preload=function(m,p){if(typeof m=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var g=p.as,v=f(g,p.crossOrigin);o.d.L(m,g,{crossOrigin:v,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},Tn.preloadModule=function(m,p){if(typeof m=="string")if(p){var g=f(p.as,p.crossOrigin);o.d.m(m,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:g,integrity:typeof p.integrity=="string"?p.integrity:void 0})}else o.d.m(m)},Tn.requestFormReset=function(m){o.d.r(m)},Tn.unstable_batchedUpdates=function(m,p){return m(p)},Tn.useFormState=function(m,p,g){return u.H.useFormState(m,p,g)},Tn.useFormStatus=function(){return u.H.useHostTransitionStatus()},Tn.version="19.1.0",Tn}var t_;function p3(){if(t_)return f0.exports;t_=1;function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}return n(),f0.exports=m3(),f0.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var n_;function g3(){if(n_)return cu;n_=1;var n=h3(),e=Wv(),r=p3();function o(t){var i="https://react.dev/errors/"+t;if(1<arguments.length){i+="?args[]="+encodeURIComponent(arguments[1]);for(var s=2;s<arguments.length;s++)i+="&args[]="+encodeURIComponent(arguments[s])}return"Minified React error #"+t+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function a(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function l(t){var i=t,s=t;if(t.alternate)for(;i.return;)i=i.return;else{t=i;do i=t,(i.flags&4098)!==0&&(s=i.return),t=i.return;while(t)}return i.tag===3?s:null}function u(t){if(t.tag===13){var i=t.memoizedState;if(i===null&&(t=t.alternate,t!==null&&(i=t.memoizedState)),i!==null)return i.dehydrated}return null}function f(t){if(l(t)!==t)throw Error(o(188))}function m(t){var i=t.alternate;if(!i){if(i=l(t),i===null)throw Error(o(188));return i!==t?null:t}for(var s=t,c=i;;){var h=s.return;if(h===null)break;var x=h.alternate;if(x===null){if(c=h.return,c!==null){s=c;continue}break}if(h.child===x.child){for(x=h.child;x;){if(x===s)return f(h),t;if(x===c)return f(h),i;x=x.sibling}throw Error(o(188))}if(s.return!==c.return)s=h,c=x;else{for(var _=!1,T=h.child;T;){if(T===s){_=!0,s=h,c=x;break}if(T===c){_=!0,c=h,s=x;break}T=T.sibling}if(!_){for(T=x.child;T;){if(T===s){_=!0,s=x,c=h;break}if(T===c){_=!0,c=x,s=h;break}T=T.sibling}if(!_)throw Error(o(189))}}if(s.alternate!==c)throw Error(o(190))}if(s.tag!==3)throw Error(o(188));return s.stateNode.current===s?t:i}function p(t){var i=t.tag;if(i===5||i===26||i===27||i===6)return t;for(t=t.child;t!==null;){if(i=p(t),i!==null)return i;t=t.sibling}return null}var g=Object.assign,v=Symbol.for("react.element"),y=Symbol.for("react.transitional.element"),b=Symbol.for("react.portal"),S=Symbol.for("react.fragment"),j=Symbol.for("react.strict_mode"),E=Symbol.for("react.profiler"),C=Symbol.for("react.provider"),M=Symbol.for("react.consumer"),D=Symbol.for("react.context"),R=Symbol.for("react.forward_ref"),k=Symbol.for("react.suspense"),N=Symbol.for("react.suspense_list"),O=Symbol.for("react.memo"),U=Symbol.for("react.lazy"),P=Symbol.for("react.activity"),Z=Symbol.for("react.memo_cache_sentinel"),W=Symbol.iterator;function Y(t){return t===null||typeof t!="object"?null:(t=W&&t[W]||t["@@iterator"],typeof t=="function"?t:null)}var oe=Symbol.for("react.client.reference");function ie(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===oe?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case S:return"Fragment";case E:return"Profiler";case j:return"StrictMode";case k:return"Suspense";case N:return"SuspenseList";case P:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case b:return"Portal";case D:return(t.displayName||"Context")+".Provider";case M:return(t._context.displayName||"Context")+".Consumer";case R:var i=t.render;return t=t.displayName,t||(t=i.displayName||i.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case O:return i=t.displayName||null,i!==null?i:ie(t.type)||"Memo";case U:i=t._payload,t=t._init;try{return ie(t(i))}catch{}}return null}var le=Array.isArray,V=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,I=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,te={pending:!1,data:null,method:null,action:null},se=[],A=-1;function X(t){return{current:t}}function ne(t){0>A||(t.current=se[A],se[A]=null,A--)}function re(t,i){A++,se[A]=t.current,t.current=i}var ce=X(null),ge=X(null),ue=X(null),De=X(null);function je(t,i){switch(re(ue,i),re(ge,t),re(ce,null),i.nodeType){case 9:case 11:t=(t=i.documentElement)&&(t=t.namespaceURI)?_2(t):0;break;default:if(t=i.tagName,i=i.namespaceURI)i=_2(i),t=S2(i,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}ne(ce),re(ce,t)}function Ge(){ne(ce),ne(ge),ne(ue)}function Sn(t){t.memoizedState!==null&&re(De,t);var i=ce.current,s=S2(i,t.type);i!==s&&(re(ge,t),re(ce,s))}function ft(t){ge.current===t&&(ne(ce),ne(ge)),De.current===t&&(ne(De),iu._currentValue=te)}var rt=Object.prototype.hasOwnProperty,Ue=n.unstable_scheduleCallback,ht=n.unstable_cancelCallback,jn=n.unstable_shouldYield,On=n.unstable_requestPaint,K=n.unstable_now,Nn=n.unstable_getCurrentPriorityLevel,Ui=n.unstable_ImmediatePriority,dr=n.unstable_UserBlockingPriority,ot=n.unstable_NormalPriority,fr=n.unstable_LowPriority,hr=n.unstable_IdlePriority,to=n.log,Vt=n.unstable_setDisableYieldValue,Kn=null,Ve=null;function Ft(t){if(typeof to=="function"&&Vt(t),Ve&&typeof Ve.setStrictMode=="function")try{Ve.setStrictMode(Kn,t)}catch{}}var lt=Math.clz32?Math.clz32:Et,mr=Math.log,La=Math.LN2;function Et(t){return t>>>=0,t===0?32:31-(mr(t)/La|0)|0}var no=256,Zn=4194304;function Qn(t){var i=t&42;if(i!==0)return i;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function pr(t,i,s){var c=t.pendingLanes;if(c===0)return 0;var h=0,x=t.suspendedLanes,_=t.pingedLanes;t=t.warmLanes;var T=c&134217727;return T!==0?(c=T&~x,c!==0?h=Qn(c):(_&=T,_!==0?h=Qn(_):s||(s=T&~t,s!==0&&(h=Qn(s))))):(T=c&~x,T!==0?h=Qn(T):_!==0?h=Qn(_):s||(s=c&~t,s!==0&&(h=Qn(s)))),h===0?0:i!==0&&i!==h&&(i&x)===0&&(x=h&-h,s=i&-i,x>=s||x===32&&(s&4194048)!==0)?i:h}function Jn(t,i){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&i)===0}function io(t,i){switch(t){case 1:case 2:case 4:case 8:case 64:return i+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ee(){var t=no;return no<<=1,(no&4194048)===0&&(no=256),t}function Ar(){var t=Zn;return Zn<<=1,(Zn&62914560)===0&&(Zn=4194304),t}function Ln(t){for(var i=[],s=0;31>s;s++)i.push(t);return i}function pn(t,i){t.pendingLanes|=i,i!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function fi(t,i,s,c,h,x){var _=t.pendingLanes;t.pendingLanes=s,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=s,t.entangledLanes&=s,t.errorRecoveryDisabledLanes&=s,t.shellSuspendCounter=0;var T=t.entanglements,z=t.expirationTimes,H=t.hiddenUpdates;for(s=_&~s;0<s;){var Q=31-lt(s),ee=1<<Q;T[Q]=0,z[Q]=-1;var G=H[Q];if(G!==null)for(H[Q]=null,Q=0;Q<G.length;Q++){var q=G[Q];q!==null&&(q.lane&=-536870913)}s&=~ee}c!==0&&Tr(t,c,0),x!==0&&h===0&&t.tag!==0&&(t.suspendedLanes|=x&~(_&~i))}function Tr(t,i,s){t.pendingLanes|=i,t.suspendedLanes&=~i;var c=31-lt(i);t.entangledLanes|=i,t.entanglements[c]=t.entanglements[c]|1073741824|s&4194090}function ro(t,i){var s=t.entangledLanes|=i;for(t=t.entanglements;s;){var c=31-lt(s),h=1<<c;h&i|t[c]&i&&(t[c]|=i),s&=~h}}function hi(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function oo(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Ae(){var t=I.p;return t!==0?t:(t=window.event,t===void 0?32:F2(t.type))}function xe(t,i){var s=I.p;try{return I.p=t,i()}finally{I.p=s}}var Ce=Math.random().toString(36).slice(2),ae="__reactFiber$"+Ce,me="__reactProps$"+Ce,he="__reactContainer$"+Ce,Se="__reactEvents$"+Ce,Ht="__reactListeners$"+Ce,Be="__reactHandles$"+Ce,xt="__reactResources$"+Ce,Ct="__reactMarker$"+Ce;function ct(t){delete t[ae],delete t[me],delete t[Se],delete t[Ht],delete t[Be]}function Xe(t){var i=t[ae];if(i)return i;for(var s=t.parentNode;s;){if(i=s[he]||s[ae]){if(s=i.alternate,i.child!==null||s!==null&&s.child!==null)for(t=E2(t);t!==null;){if(s=t[ae])return s;t=E2(t)}return i}t=s,s=t.parentNode}return null}function He(t){if(t=t[ae]||t[he]){var i=t.tag;if(i===5||i===6||i===13||i===26||i===27||i===3)return t}return null}function gn(t){var i=t.tag;if(i===5||i===26||i===27||i===6)return t.stateNode;throw Error(o(33))}function Ke(t){var i=t[xt];return i||(i=t[xt]={hoistableStyles:new Map,hoistableScripts:new Map}),i}function Ie(t){t[Ct]=!0}var mi=new Set,Yt={};function mt(t,i){wt(t,i),wt(t+"Capture",i)}function wt(t,i){for(Yt[t]=i,t=0;t<i.length;t++)mi.add(i[t])}var ao=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Ua={},Qt={};function Ot(t){return rt.call(Qt,t)?!0:rt.call(Ua,t)?!1:ao.test(t)?Qt[t]=!0:(Ua[t]=!0,!1)}function Un(t,i,s){if(Ot(i))if(s===null)t.removeAttribute(i);else{switch(typeof s){case"undefined":case"function":case"symbol":t.removeAttribute(i);return;case"boolean":var c=i.toLowerCase().slice(0,5);if(c!=="data-"&&c!=="aria-"){t.removeAttribute(i);return}}t.setAttribute(i,""+s)}}function Vo(t,i,s){if(s===null)t.removeAttribute(i);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(i);return}t.setAttribute(i,""+s)}}function Bi(t,i,s,c){if(c===null)t.removeAttribute(s);else{switch(typeof c){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(s);return}t.setAttributeNS(i,s,""+c)}}var so,pi;function $i(t){if(so===void 0)try{throw Error()}catch(s){var i=s.stack.trim().match(/\n( *(at )?)/);so=i&&i[1]||"",pi=-1<s.stack.indexOf(`
    at`)?" (<anonymous>)":-1<s.stack.indexOf("@")?"@unknown:0:0":""}return`
`+so+t+pi}var Fo=!1;function Pi(t,i){if(!t||Fo)return"";Fo=!0;var s=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var c={DetermineComponentFrameRoot:function(){try{if(i){var ee=function(){throw Error()};if(Object.defineProperty(ee.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(ee,[])}catch(q){var G=q}Reflect.construct(t,[],ee)}else{try{ee.call()}catch(q){G=q}t.call(ee.prototype)}}else{try{throw Error()}catch(q){G=q}(ee=t())&&typeof ee.catch=="function"&&ee.catch(function(){})}}catch(q){if(q&&G&&typeof q.stack=="string")return[q.stack,G.stack]}return[null,null]}};c.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var h=Object.getOwnPropertyDescriptor(c.DetermineComponentFrameRoot,"name");h&&h.configurable&&Object.defineProperty(c.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var x=c.DetermineComponentFrameRoot(),_=x[0],T=x[1];if(_&&T){var z=_.split(`
`),H=T.split(`
`);for(h=c=0;c<z.length&&!z[c].includes("DetermineComponentFrameRoot");)c++;for(;h<H.length&&!H[h].includes("DetermineComponentFrameRoot");)h++;if(c===z.length||h===H.length)for(c=z.length-1,h=H.length-1;1<=c&&0<=h&&z[c]!==H[h];)h--;for(;1<=c&&0<=h;c--,h--)if(z[c]!==H[h]){if(c!==1||h!==1)do if(c--,h--,0>h||z[c]!==H[h]){var Q=`
`+z[c].replace(" at new "," at ");return t.displayName&&Q.includes("<anonymous>")&&(Q=Q.replace("<anonymous>",t.displayName)),Q}while(1<=c&&0<=h);break}}}finally{Fo=!1,Error.prepareStackTrace=s}return(s=t?t.displayName||t.name:"")?$i(s):""}function nM(t){switch(t.tag){case 26:case 27:case 5:return $i(t.type);case 16:return $i("Lazy");case 13:return $i("Suspense");case 19:return $i("SuspenseList");case 0:case 15:return Pi(t.type,!1);case 11:return Pi(t.type.render,!1);case 1:return Pi(t.type,!0);case 31:return $i("Activity");default:return""}}function g1(t){try{var i="";do i+=nM(t),t=t.return;while(t);return i}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}function Vi(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function x1(t){var i=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function iM(t){var i=x1(t)?"checked":"value",s=Object.getOwnPropertyDescriptor(t.constructor.prototype,i),c=""+t[i];if(!t.hasOwnProperty(i)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var h=s.get,x=s.set;return Object.defineProperty(t,i,{configurable:!0,get:function(){return h.call(this)},set:function(_){c=""+_,x.call(this,_)}}),Object.defineProperty(t,i,{enumerable:s.enumerable}),{getValue:function(){return c},setValue:function(_){c=""+_},stopTracking:function(){t._valueTracker=null,delete t[i]}}}}function Bd(t){t._valueTracker||(t._valueTracker=iM(t))}function v1(t){if(!t)return!1;var i=t._valueTracker;if(!i)return!0;var s=i.getValue(),c="";return t&&(c=x1(t)?t.checked?"true":"false":t.value),t=c,t!==s?(i.setValue(t),!0):!1}function $d(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var rM=/[\n"\\]/g;function Fi(t){return t.replace(rM,function(i){return"\\"+i.charCodeAt(0).toString(16)+" "})}function rp(t,i,s,c,h,x,_,T){t.name="",_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"?t.type=_:t.removeAttribute("type"),i!=null?_==="number"?(i===0&&t.value===""||t.value!=i)&&(t.value=""+Vi(i)):t.value!==""+Vi(i)&&(t.value=""+Vi(i)):_!=="submit"&&_!=="reset"||t.removeAttribute("value"),i!=null?op(t,_,Vi(i)):s!=null?op(t,_,Vi(s)):c!=null&&t.removeAttribute("value"),h==null&&x!=null&&(t.defaultChecked=!!x),h!=null&&(t.checked=h&&typeof h!="function"&&typeof h!="symbol"),T!=null&&typeof T!="function"&&typeof T!="symbol"&&typeof T!="boolean"?t.name=""+Vi(T):t.removeAttribute("name")}function y1(t,i,s,c,h,x,_,T){if(x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"&&(t.type=x),i!=null||s!=null){if(!(x!=="submit"&&x!=="reset"||i!=null))return;s=s!=null?""+Vi(s):"",i=i!=null?""+Vi(i):s,T||i===t.value||(t.value=i),t.defaultValue=i}c=c??h,c=typeof c!="function"&&typeof c!="symbol"&&!!c,t.checked=T?t.checked:!!c,t.defaultChecked=!!c,_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"&&(t.name=_)}function op(t,i,s){i==="number"&&$d(t.ownerDocument)===t||t.defaultValue===""+s||(t.defaultValue=""+s)}function Us(t,i,s,c){if(t=t.options,i){i={};for(var h=0;h<s.length;h++)i["$"+s[h]]=!0;for(s=0;s<t.length;s++)h=i.hasOwnProperty("$"+t[s].value),t[s].selected!==h&&(t[s].selected=h),h&&c&&(t[s].defaultSelected=!0)}else{for(s=""+Vi(s),i=null,h=0;h<t.length;h++){if(t[h].value===s){t[h].selected=!0,c&&(t[h].defaultSelected=!0);return}i!==null||t[h].disabled||(i=t[h])}i!==null&&(i.selected=!0)}}function b1(t,i,s){if(i!=null&&(i=""+Vi(i),i!==t.value&&(t.value=i),s==null)){t.defaultValue!==i&&(t.defaultValue=i);return}t.defaultValue=s!=null?""+Vi(s):""}function w1(t,i,s,c){if(i==null){if(c!=null){if(s!=null)throw Error(o(92));if(le(c)){if(1<c.length)throw Error(o(93));c=c[0]}s=c}s==null&&(s=""),i=s}s=Vi(i),t.defaultValue=s,c=t.textContent,c===s&&c!==""&&c!==null&&(t.value=c)}function Bs(t,i){if(i){var s=t.firstChild;if(s&&s===t.lastChild&&s.nodeType===3){s.nodeValue=i;return}}t.textContent=i}var oM=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function _1(t,i,s){var c=i.indexOf("--")===0;s==null||typeof s=="boolean"||s===""?c?t.setProperty(i,""):i==="float"?t.cssFloat="":t[i]="":c?t.setProperty(i,s):typeof s!="number"||s===0||oM.has(i)?i==="float"?t.cssFloat=s:t[i]=(""+s).trim():t[i]=s+"px"}function S1(t,i,s){if(i!=null&&typeof i!="object")throw Error(o(62));if(t=t.style,s!=null){for(var c in s)!s.hasOwnProperty(c)||i!=null&&i.hasOwnProperty(c)||(c.indexOf("--")===0?t.setProperty(c,""):c==="float"?t.cssFloat="":t[c]="");for(var h in i)c=i[h],i.hasOwnProperty(h)&&s[h]!==c&&_1(t,h,c)}else for(var x in i)i.hasOwnProperty(x)&&_1(t,x,i[x])}function ap(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var aM=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),sM=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Pd(t){return sM.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}var sp=null;function lp(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var $s=null,Ps=null;function j1(t){var i=He(t);if(i&&(t=i.stateNode)){var s=t[me]||null;e:switch(t=i.stateNode,i.type){case"input":if(rp(t,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name),i=s.name,s.type==="radio"&&i!=null){for(s=t;s.parentNode;)s=s.parentNode;for(s=s.querySelectorAll('input[name="'+Fi(""+i)+'"][type="radio"]'),i=0;i<s.length;i++){var c=s[i];if(c!==t&&c.form===t.form){var h=c[me]||null;if(!h)throw Error(o(90));rp(c,h.value,h.defaultValue,h.defaultValue,h.checked,h.defaultChecked,h.type,h.name)}}for(i=0;i<s.length;i++)c=s[i],c.form===t.form&&v1(c)}break e;case"textarea":b1(t,s.value,s.defaultValue);break e;case"select":i=s.value,i!=null&&Us(t,!!s.multiple,i,!1)}}}var cp=!1;function A1(t,i,s){if(cp)return t(i,s);cp=!0;try{var c=t(i);return c}finally{if(cp=!1,($s!==null||Ps!==null)&&(Tf(),$s&&(i=$s,t=Ps,Ps=$s=null,j1(i),t)))for(i=0;i<t.length;i++)j1(t[i])}}function gc(t,i){var s=t.stateNode;if(s===null)return null;var c=s[me]||null;if(c===null)return null;s=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(t=t.type,c=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!c;break e;default:t=!1}if(t)return null;if(s&&typeof s!="function")throw Error(o(231,i,typeof s));return s}var lo=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),up=!1;if(lo)try{var xc={};Object.defineProperty(xc,"passive",{get:function(){up=!0}}),window.addEventListener("test",xc,xc),window.removeEventListener("test",xc,xc)}catch{up=!1}var Ho=null,dp=null,Vd=null;function T1(){if(Vd)return Vd;var t,i=dp,s=i.length,c,h="value"in Ho?Ho.value:Ho.textContent,x=h.length;for(t=0;t<s&&i[t]===h[t];t++);var _=s-t;for(c=1;c<=_&&i[s-c]===h[x-c];c++);return Vd=h.slice(t,1<c?1-c:void 0)}function Fd(t){var i=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&i===13&&(t=13)):t=i,t===10&&(t=13),32<=t||t===13?t:0}function Hd(){return!0}function E1(){return!1}function ei(t){function i(s,c,h,x,_){this._reactName=s,this._targetInst=h,this.type=c,this.nativeEvent=x,this.target=_,this.currentTarget=null;for(var T in t)t.hasOwnProperty(T)&&(s=t[T],this[T]=s?s(x):x[T]);return this.isDefaultPrevented=(x.defaultPrevented!=null?x.defaultPrevented:x.returnValue===!1)?Hd:E1,this.isPropagationStopped=E1,this}return g(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var s=this.nativeEvent;s&&(s.preventDefault?s.preventDefault():typeof s.returnValue!="unknown"&&(s.returnValue=!1),this.isDefaultPrevented=Hd)},stopPropagation:function(){var s=this.nativeEvent;s&&(s.stopPropagation?s.stopPropagation():typeof s.cancelBubble!="unknown"&&(s.cancelBubble=!0),this.isPropagationStopped=Hd)},persist:function(){},isPersistent:Hd}),i}var Ba={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Yd=ei(Ba),vc=g({},Ba,{view:0,detail:0}),lM=ei(vc),fp,hp,yc,Gd=g({},vc,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:pp,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==yc&&(yc&&t.type==="mousemove"?(fp=t.screenX-yc.screenX,hp=t.screenY-yc.screenY):hp=fp=0,yc=t),fp)},movementY:function(t){return"movementY"in t?t.movementY:hp}}),C1=ei(Gd),cM=g({},Gd,{dataTransfer:0}),uM=ei(cM),dM=g({},vc,{relatedTarget:0}),mp=ei(dM),fM=g({},Ba,{animationName:0,elapsedTime:0,pseudoElement:0}),hM=ei(fM),mM=g({},Ba,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),pM=ei(mM),gM=g({},Ba,{data:0}),M1=ei(gM),xM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},vM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},yM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function bM(t){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(t):(t=yM[t])?!!i[t]:!1}function pp(){return bM}var wM=g({},vc,{key:function(t){if(t.key){var i=xM[t.key]||t.key;if(i!=="Unidentified")return i}return t.type==="keypress"?(t=Fd(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?vM[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:pp,charCode:function(t){return t.type==="keypress"?Fd(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Fd(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),_M=ei(wM),SM=g({},Gd,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),D1=ei(SM),jM=g({},vc,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:pp}),AM=ei(jM),TM=g({},Ba,{propertyName:0,elapsedTime:0,pseudoElement:0}),EM=ei(TM),CM=g({},Gd,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),MM=ei(CM),DM=g({},Ba,{newState:0,oldState:0}),kM=ei(DM),RM=[9,13,27,32],gp=lo&&"CompositionEvent"in window,bc=null;lo&&"documentMode"in document&&(bc=document.documentMode);var zM=lo&&"TextEvent"in window&&!bc,k1=lo&&(!gp||bc&&8<bc&&11>=bc),R1=" ",z1=!1;function O1(t,i){switch(t){case"keyup":return RM.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function N1(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Vs=!1;function OM(t,i){switch(t){case"compositionend":return N1(i);case"keypress":return i.which!==32?null:(z1=!0,R1);case"textInput":return t=i.data,t===R1&&z1?null:t;default:return null}}function NM(t,i){if(Vs)return t==="compositionend"||!gp&&O1(t,i)?(t=T1(),Vd=dp=Ho=null,Vs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return k1&&i.locale!=="ko"?null:i.data;default:return null}}var LM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function L1(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i==="input"?!!LM[t.type]:i==="textarea"}function U1(t,i,s,c){$s?Ps?Ps.push(c):Ps=[c]:$s=c,i=Rf(i,"onChange"),0<i.length&&(s=new Yd("onChange","change",null,s,c),t.push({event:s,listeners:i}))}var wc=null,_c=null;function UM(t){x2(t,0)}function Id(t){var i=gn(t);if(v1(i))return t}function B1(t,i){if(t==="change")return i}var $1=!1;if(lo){var xp;if(lo){var vp="oninput"in document;if(!vp){var P1=document.createElement("div");P1.setAttribute("oninput","return;"),vp=typeof P1.oninput=="function"}xp=vp}else xp=!1;$1=xp&&(!document.documentMode||9<document.documentMode)}function V1(){wc&&(wc.detachEvent("onpropertychange",F1),_c=wc=null)}function F1(t){if(t.propertyName==="value"&&Id(_c)){var i=[];U1(i,_c,t,lp(t)),A1(UM,i)}}function BM(t,i,s){t==="focusin"?(V1(),wc=i,_c=s,wc.attachEvent("onpropertychange",F1)):t==="focusout"&&V1()}function $M(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Id(_c)}function PM(t,i){if(t==="click")return Id(i)}function VM(t,i){if(t==="input"||t==="change")return Id(i)}function FM(t,i){return t===i&&(t!==0||1/t===1/i)||t!==t&&i!==i}var gi=typeof Object.is=="function"?Object.is:FM;function Sc(t,i){if(gi(t,i))return!0;if(typeof t!="object"||t===null||typeof i!="object"||i===null)return!1;var s=Object.keys(t),c=Object.keys(i);if(s.length!==c.length)return!1;for(c=0;c<s.length;c++){var h=s[c];if(!rt.call(i,h)||!gi(t[h],i[h]))return!1}return!0}function H1(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Y1(t,i){var s=H1(t);t=0;for(var c;s;){if(s.nodeType===3){if(c=t+s.textContent.length,t<=i&&c>=i)return{node:s,offset:i-t};t=c}e:{for(;s;){if(s.nextSibling){s=s.nextSibling;break e}s=s.parentNode}s=void 0}s=H1(s)}}function G1(t,i){return t&&i?t===i?!0:t&&t.nodeType===3?!1:i&&i.nodeType===3?G1(t,i.parentNode):"contains"in t?t.contains(i):t.compareDocumentPosition?!!(t.compareDocumentPosition(i)&16):!1:!1}function I1(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var i=$d(t.document);i instanceof t.HTMLIFrameElement;){try{var s=typeof i.contentWindow.location.href=="string"}catch{s=!1}if(s)t=i.contentWindow;else break;i=$d(t.document)}return i}function yp(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i&&(i==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||i==="textarea"||t.contentEditable==="true")}var HM=lo&&"documentMode"in document&&11>=document.documentMode,Fs=null,bp=null,jc=null,wp=!1;function q1(t,i,s){var c=s.window===s?s.document:s.nodeType===9?s:s.ownerDocument;wp||Fs==null||Fs!==$d(c)||(c=Fs,"selectionStart"in c&&yp(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),jc&&Sc(jc,c)||(jc=c,c=Rf(bp,"onSelect"),0<c.length&&(i=new Yd("onSelect","select",null,i,s),t.push({event:i,listeners:c}),i.target=Fs)))}function $a(t,i){var s={};return s[t.toLowerCase()]=i.toLowerCase(),s["Webkit"+t]="webkit"+i,s["Moz"+t]="moz"+i,s}var Hs={animationend:$a("Animation","AnimationEnd"),animationiteration:$a("Animation","AnimationIteration"),animationstart:$a("Animation","AnimationStart"),transitionrun:$a("Transition","TransitionRun"),transitionstart:$a("Transition","TransitionStart"),transitioncancel:$a("Transition","TransitionCancel"),transitionend:$a("Transition","TransitionEnd")},_p={},X1={};lo&&(X1=document.createElement("div").style,"AnimationEvent"in window||(delete Hs.animationend.animation,delete Hs.animationiteration.animation,delete Hs.animationstart.animation),"TransitionEvent"in window||delete Hs.transitionend.transition);function Pa(t){if(_p[t])return _p[t];if(!Hs[t])return t;var i=Hs[t],s;for(s in i)if(i.hasOwnProperty(s)&&s in X1)return _p[t]=i[s];return t}var W1=Pa("animationend"),K1=Pa("animationiteration"),Z1=Pa("animationstart"),YM=Pa("transitionrun"),GM=Pa("transitionstart"),IM=Pa("transitioncancel"),Q1=Pa("transitionend"),J1=new Map,Sp="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Sp.push("scrollEnd");function gr(t,i){J1.set(t,i),mt(i,[t])}var eb=new WeakMap;function Hi(t,i){if(typeof t=="object"&&t!==null){var s=eb.get(t);return s!==void 0?s:(i={value:t,source:i,stack:g1(i)},eb.set(t,i),i)}return{value:t,source:i,stack:g1(i)}}var Yi=[],Ys=0,jp=0;function qd(){for(var t=Ys,i=jp=Ys=0;i<t;){var s=Yi[i];Yi[i++]=null;var c=Yi[i];Yi[i++]=null;var h=Yi[i];Yi[i++]=null;var x=Yi[i];if(Yi[i++]=null,c!==null&&h!==null){var _=c.pending;_===null?h.next=h:(h.next=_.next,_.next=h),c.pending=h}x!==0&&tb(s,h,x)}}function Xd(t,i,s,c){Yi[Ys++]=t,Yi[Ys++]=i,Yi[Ys++]=s,Yi[Ys++]=c,jp|=c,t.lanes|=c,t=t.alternate,t!==null&&(t.lanes|=c)}function Ap(t,i,s,c){return Xd(t,i,s,c),Wd(t)}function Gs(t,i){return Xd(t,null,null,i),Wd(t)}function tb(t,i,s){t.lanes|=s;var c=t.alternate;c!==null&&(c.lanes|=s);for(var h=!1,x=t.return;x!==null;)x.childLanes|=s,c=x.alternate,c!==null&&(c.childLanes|=s),x.tag===22&&(t=x.stateNode,t===null||t._visibility&1||(h=!0)),t=x,x=x.return;return t.tag===3?(x=t.stateNode,h&&i!==null&&(h=31-lt(s),t=x.hiddenUpdates,c=t[h],c===null?t[h]=[i]:c.push(i),i.lane=s|536870912),x):null}function Wd(t){if(50<Wc)throw Wc=0,kg=null,Error(o(185));for(var i=t.return;i!==null;)t=i,i=t.return;return t.tag===3?t.stateNode:null}var Is={};function qM(t,i,s,c){this.tag=t,this.key=s,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function xi(t,i,s,c){return new qM(t,i,s,c)}function Tp(t){return t=t.prototype,!(!t||!t.isReactComponent)}function co(t,i){var s=t.alternate;return s===null?(s=xi(t.tag,i,t.key,t.mode),s.elementType=t.elementType,s.type=t.type,s.stateNode=t.stateNode,s.alternate=t,t.alternate=s):(s.pendingProps=i,s.type=t.type,s.flags=0,s.subtreeFlags=0,s.deletions=null),s.flags=t.flags&65011712,s.childLanes=t.childLanes,s.lanes=t.lanes,s.child=t.child,s.memoizedProps=t.memoizedProps,s.memoizedState=t.memoizedState,s.updateQueue=t.updateQueue,i=t.dependencies,s.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},s.sibling=t.sibling,s.index=t.index,s.ref=t.ref,s.refCleanup=t.refCleanup,s}function nb(t,i){t.flags&=65011714;var s=t.alternate;return s===null?(t.childLanes=0,t.lanes=i,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=s.childLanes,t.lanes=s.lanes,t.child=s.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=s.memoizedProps,t.memoizedState=s.memoizedState,t.updateQueue=s.updateQueue,t.type=s.type,i=s.dependencies,t.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),t}function Kd(t,i,s,c,h,x){var _=0;if(c=t,typeof t=="function")Tp(t)&&(_=1);else if(typeof t=="string")_=WD(t,s,ce.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(t){case P:return t=xi(31,s,i,h),t.elementType=P,t.lanes=x,t;case S:return Va(s.children,h,x,i);case j:_=8,h|=24;break;case E:return t=xi(12,s,i,h|2),t.elementType=E,t.lanes=x,t;case k:return t=xi(13,s,i,h),t.elementType=k,t.lanes=x,t;case N:return t=xi(19,s,i,h),t.elementType=N,t.lanes=x,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case C:case D:_=10;break e;case M:_=9;break e;case R:_=11;break e;case O:_=14;break e;case U:_=16,c=null;break e}_=29,s=Error(o(130,t===null?"null":typeof t,"")),c=null}return i=xi(_,s,i,h),i.elementType=t,i.type=c,i.lanes=x,i}function Va(t,i,s,c){return t=xi(7,t,c,i),t.lanes=s,t}function Ep(t,i,s){return t=xi(6,t,null,i),t.lanes=s,t}function Cp(t,i,s){return i=xi(4,t.children!==null?t.children:[],t.key,i),i.lanes=s,i.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},i}var qs=[],Xs=0,Zd=null,Qd=0,Gi=[],Ii=0,Fa=null,uo=1,fo="";function Ha(t,i){qs[Xs++]=Qd,qs[Xs++]=Zd,Zd=t,Qd=i}function ib(t,i,s){Gi[Ii++]=uo,Gi[Ii++]=fo,Gi[Ii++]=Fa,Fa=t;var c=uo;t=fo;var h=32-lt(c)-1;c&=~(1<<h),s+=1;var x=32-lt(i)+h;if(30<x){var _=h-h%5;x=(c&(1<<_)-1).toString(32),c>>=_,h-=_,uo=1<<32-lt(i)+h|s<<h|c,fo=x+t}else uo=1<<x|s<<h|c,fo=t}function Mp(t){t.return!==null&&(Ha(t,1),ib(t,1,0))}function Dp(t){for(;t===Zd;)Zd=qs[--Xs],qs[Xs]=null,Qd=qs[--Xs],qs[Xs]=null;for(;t===Fa;)Fa=Gi[--Ii],Gi[Ii]=null,fo=Gi[--Ii],Gi[Ii]=null,uo=Gi[--Ii],Gi[Ii]=null}var Bn=null,Mt=null,We=!1,Ya=null,Er=!1,kp=Error(o(519));function Ga(t){var i=Error(o(418,""));throw Ec(Hi(i,t)),kp}function rb(t){var i=t.stateNode,s=t.type,c=t.memoizedProps;switch(i[ae]=t,i[me]=c,s){case"dialog":Pe("cancel",i),Pe("close",i);break;case"iframe":case"object":case"embed":Pe("load",i);break;case"video":case"audio":for(s=0;s<Zc.length;s++)Pe(Zc[s],i);break;case"source":Pe("error",i);break;case"img":case"image":case"link":Pe("error",i),Pe("load",i);break;case"details":Pe("toggle",i);break;case"input":Pe("invalid",i),y1(i,c.value,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name,!0),Bd(i);break;case"select":Pe("invalid",i);break;case"textarea":Pe("invalid",i),w1(i,c.value,c.defaultValue,c.children),Bd(i)}s=c.children,typeof s!="string"&&typeof s!="number"&&typeof s!="bigint"||i.textContent===""+s||c.suppressHydrationWarning===!0||w2(i.textContent,s)?(c.popover!=null&&(Pe("beforetoggle",i),Pe("toggle",i)),c.onScroll!=null&&Pe("scroll",i),c.onScrollEnd!=null&&Pe("scrollend",i),c.onClick!=null&&(i.onclick=zf),i=!0):i=!1,i||Ga(t)}function ob(t){for(Bn=t.return;Bn;)switch(Bn.tag){case 5:case 13:Er=!1;return;case 27:case 3:Er=!0;return;default:Bn=Bn.return}}function Ac(t){if(t!==Bn)return!1;if(!We)return ob(t),We=!0,!1;var i=t.tag,s;if((s=i!==3&&i!==27)&&((s=i===5)&&(s=t.type,s=!(s!=="form"&&s!=="button")||qg(t.type,t.memoizedProps)),s=!s),s&&Mt&&Ga(t),ob(t),i===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(o(317));e:{for(t=t.nextSibling,i=0;t;){if(t.nodeType===8)if(s=t.data,s==="/$"){if(i===0){Mt=vr(t.nextSibling);break e}i--}else s!=="$"&&s!=="$!"&&s!=="$?"||i++;t=t.nextSibling}Mt=null}}else i===27?(i=Mt,oa(t.type)?(t=Zg,Zg=null,Mt=t):Mt=i):Mt=Bn?vr(t.stateNode.nextSibling):null;return!0}function Tc(){Mt=Bn=null,We=!1}function ab(){var t=Ya;return t!==null&&(ii===null?ii=t:ii.push.apply(ii,t),Ya=null),t}function Ec(t){Ya===null?Ya=[t]:Ya.push(t)}var Rp=X(null),Ia=null,ho=null;function Yo(t,i,s){re(Rp,i._currentValue),i._currentValue=s}function mo(t){t._currentValue=Rp.current,ne(Rp)}function zp(t,i,s){for(;t!==null;){var c=t.alternate;if((t.childLanes&i)!==i?(t.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),t===s)break;t=t.return}}function Op(t,i,s,c){var h=t.child;for(h!==null&&(h.return=t);h!==null;){var x=h.dependencies;if(x!==null){var _=h.child;x=x.firstContext;e:for(;x!==null;){var T=x;x=h;for(var z=0;z<i.length;z++)if(T.context===i[z]){x.lanes|=s,T=x.alternate,T!==null&&(T.lanes|=s),zp(x.return,s,t),c||(_=null);break e}x=T.next}}else if(h.tag===18){if(_=h.return,_===null)throw Error(o(341));_.lanes|=s,x=_.alternate,x!==null&&(x.lanes|=s),zp(_,s,t),_=null}else _=h.child;if(_!==null)_.return=h;else for(_=h;_!==null;){if(_===t){_=null;break}if(h=_.sibling,h!==null){h.return=_.return,_=h;break}_=_.return}h=_}}function Cc(t,i,s,c){t=null;for(var h=i,x=!1;h!==null;){if(!x){if((h.flags&524288)!==0)x=!0;else if((h.flags&262144)!==0)break}if(h.tag===10){var _=h.alternate;if(_===null)throw Error(o(387));if(_=_.memoizedProps,_!==null){var T=h.type;gi(h.pendingProps.value,_.value)||(t!==null?t.push(T):t=[T])}}else if(h===De.current){if(_=h.alternate,_===null)throw Error(o(387));_.memoizedState.memoizedState!==h.memoizedState.memoizedState&&(t!==null?t.push(iu):t=[iu])}h=h.return}t!==null&&Op(i,t,s,c),i.flags|=262144}function Jd(t){for(t=t.firstContext;t!==null;){if(!gi(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function qa(t){Ia=t,ho=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function An(t){return sb(Ia,t)}function ef(t,i){return Ia===null&&qa(t),sb(t,i)}function sb(t,i){var s=i._currentValue;if(i={context:i,memoizedValue:s,next:null},ho===null){if(t===null)throw Error(o(308));ho=i,t.dependencies={lanes:0,firstContext:i},t.flags|=524288}else ho=ho.next=i;return s}var XM=typeof AbortController<"u"?AbortController:function(){var t=[],i=this.signal={aborted:!1,addEventListener:function(s,c){t.push(c)}};this.abort=function(){i.aborted=!0,t.forEach(function(s){return s()})}},WM=n.unstable_scheduleCallback,KM=n.unstable_NormalPriority,Jt={$$typeof:D,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Np(){return{controller:new XM,data:new Map,refCount:0}}function Mc(t){t.refCount--,t.refCount===0&&WM(KM,function(){t.controller.abort()})}var Dc=null,Lp=0,Ws=0,Ks=null;function ZM(t,i){if(Dc===null){var s=Dc=[];Lp=0,Ws=Bg(),Ks={status:"pending",value:void 0,then:function(c){s.push(c)}}}return Lp++,i.then(lb,lb),i}function lb(){if(--Lp===0&&Dc!==null){Ks!==null&&(Ks.status="fulfilled");var t=Dc;Dc=null,Ws=0,Ks=null;for(var i=0;i<t.length;i++)(0,t[i])()}}function QM(t,i){var s=[],c={status:"pending",value:null,reason:null,then:function(h){s.push(h)}};return t.then(function(){c.status="fulfilled",c.value=i;for(var h=0;h<s.length;h++)(0,s[h])(i)},function(h){for(c.status="rejected",c.reason=h,h=0;h<s.length;h++)(0,s[h])(void 0)}),c}var cb=V.S;V.S=function(t,i){typeof i=="object"&&i!==null&&typeof i.then=="function"&&ZM(t,i),cb!==null&&cb(t,i)};var Xa=X(null);function Up(){var t=Xa.current;return t!==null?t:ut.pooledCache}function tf(t,i){i===null?re(Xa,Xa.current):re(Xa,i.pool)}function ub(){var t=Up();return t===null?null:{parent:Jt._currentValue,pool:t}}var kc=Error(o(460)),db=Error(o(474)),nf=Error(o(542)),Bp={then:function(){}};function fb(t){return t=t.status,t==="fulfilled"||t==="rejected"}function rf(){}function hb(t,i,s){switch(s=t[s],s===void 0?t.push(i):s!==i&&(i.then(rf,rf),i=s),i.status){case"fulfilled":return i.value;case"rejected":throw t=i.reason,pb(t),t;default:if(typeof i.status=="string")i.then(rf,rf);else{if(t=ut,t!==null&&100<t.shellSuspendCounter)throw Error(o(482));t=i,t.status="pending",t.then(function(c){if(i.status==="pending"){var h=i;h.status="fulfilled",h.value=c}},function(c){if(i.status==="pending"){var h=i;h.status="rejected",h.reason=c}})}switch(i.status){case"fulfilled":return i.value;case"rejected":throw t=i.reason,pb(t),t}throw Rc=i,kc}}var Rc=null;function mb(){if(Rc===null)throw Error(o(459));var t=Rc;return Rc=null,t}function pb(t){if(t===kc||t===nf)throw Error(o(483))}var Go=!1;function $p(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Pp(t,i){t=t.updateQueue,i.updateQueue===t&&(i.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Io(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function qo(t,i,s){var c=t.updateQueue;if(c===null)return null;if(c=c.shared,(Je&2)!==0){var h=c.pending;return h===null?i.next=i:(i.next=h.next,h.next=i),c.pending=i,i=Wd(t),tb(t,null,s),i}return Xd(t,c,i,s),Wd(t)}function zc(t,i,s){if(i=i.updateQueue,i!==null&&(i=i.shared,(s&4194048)!==0)){var c=i.lanes;c&=t.pendingLanes,s|=c,i.lanes=s,ro(t,s)}}function Vp(t,i){var s=t.updateQueue,c=t.alternate;if(c!==null&&(c=c.updateQueue,s===c)){var h=null,x=null;if(s=s.firstBaseUpdate,s!==null){do{var _={lane:s.lane,tag:s.tag,payload:s.payload,callback:null,next:null};x===null?h=x=_:x=x.next=_,s=s.next}while(s!==null);x===null?h=x=i:x=x.next=i}else h=x=i;s={baseState:c.baseState,firstBaseUpdate:h,lastBaseUpdate:x,shared:c.shared,callbacks:c.callbacks},t.updateQueue=s;return}t=s.lastBaseUpdate,t===null?s.firstBaseUpdate=i:t.next=i,s.lastBaseUpdate=i}var Fp=!1;function Oc(){if(Fp){var t=Ks;if(t!==null)throw t}}function Nc(t,i,s,c){Fp=!1;var h=t.updateQueue;Go=!1;var x=h.firstBaseUpdate,_=h.lastBaseUpdate,T=h.shared.pending;if(T!==null){h.shared.pending=null;var z=T,H=z.next;z.next=null,_===null?x=H:_.next=H,_=z;var Q=t.alternate;Q!==null&&(Q=Q.updateQueue,T=Q.lastBaseUpdate,T!==_&&(T===null?Q.firstBaseUpdate=H:T.next=H,Q.lastBaseUpdate=z))}if(x!==null){var ee=h.baseState;_=0,Q=H=z=null,T=x;do{var G=T.lane&-536870913,q=G!==T.lane;if(q?(Ye&G)===G:(c&G)===G){G!==0&&G===Ws&&(Fp=!0),Q!==null&&(Q=Q.next={lane:0,tag:T.tag,payload:T.payload,callback:null,next:null});e:{var be=t,ve=T;G=i;var it=s;switch(ve.tag){case 1:if(be=ve.payload,typeof be=="function"){ee=be.call(it,ee,G);break e}ee=be;break e;case 3:be.flags=be.flags&-65537|128;case 0:if(be=ve.payload,G=typeof be=="function"?be.call(it,ee,G):be,G==null)break e;ee=g({},ee,G);break e;case 2:Go=!0}}G=T.callback,G!==null&&(t.flags|=64,q&&(t.flags|=8192),q=h.callbacks,q===null?h.callbacks=[G]:q.push(G))}else q={lane:G,tag:T.tag,payload:T.payload,callback:T.callback,next:null},Q===null?(H=Q=q,z=ee):Q=Q.next=q,_|=G;if(T=T.next,T===null){if(T=h.shared.pending,T===null)break;q=T,T=q.next,q.next=null,h.lastBaseUpdate=q,h.shared.pending=null}}while(!0);Q===null&&(z=ee),h.baseState=z,h.firstBaseUpdate=H,h.lastBaseUpdate=Q,x===null&&(h.shared.lanes=0),ta|=_,t.lanes=_,t.memoizedState=ee}}function gb(t,i){if(typeof t!="function")throw Error(o(191,t));t.call(i)}function xb(t,i){var s=t.callbacks;if(s!==null)for(t.callbacks=null,t=0;t<s.length;t++)gb(s[t],i)}var Zs=X(null),of=X(0);function vb(t,i){t=wo,re(of,t),re(Zs,i),wo=t|i.baseLanes}function Hp(){re(of,wo),re(Zs,Zs.current)}function Yp(){wo=of.current,ne(Zs),ne(of)}var Xo=0,ke=null,tt=null,Gt=null,af=!1,Qs=!1,Wa=!1,sf=0,Lc=0,Js=null,JM=0;function Nt(){throw Error(o(321))}function Gp(t,i){if(i===null)return!1;for(var s=0;s<i.length&&s<t.length;s++)if(!gi(t[s],i[s]))return!1;return!0}function Ip(t,i,s,c,h,x){return Xo=x,ke=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,V.H=t===null||t.memoizedState===null?tw:nw,Wa=!1,x=s(c,h),Wa=!1,Qs&&(x=bb(i,s,c,h)),yb(t),x}function yb(t){V.H=hf;var i=tt!==null&&tt.next!==null;if(Xo=0,Gt=tt=ke=null,af=!1,Lc=0,Js=null,i)throw Error(o(300));t===null||on||(t=t.dependencies,t!==null&&Jd(t)&&(on=!0))}function bb(t,i,s,c){ke=t;var h=0;do{if(Qs&&(Js=null),Lc=0,Qs=!1,25<=h)throw Error(o(301));if(h+=1,Gt=tt=null,t.updateQueue!=null){var x=t.updateQueue;x.lastEffect=null,x.events=null,x.stores=null,x.memoCache!=null&&(x.memoCache.index=0)}V.H=aD,x=i(s,c)}while(Qs);return x}function eD(){var t=V.H,i=t.useState()[0];return i=typeof i.then=="function"?Uc(i):i,t=t.useState()[0],(tt!==null?tt.memoizedState:null)!==t&&(ke.flags|=1024),i}function qp(){var t=sf!==0;return sf=0,t}function Xp(t,i,s){i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~s}function Wp(t){if(af){for(t=t.memoizedState;t!==null;){var i=t.queue;i!==null&&(i.pending=null),t=t.next}af=!1}Xo=0,Gt=tt=ke=null,Qs=!1,Lc=sf=0,Js=null}function ti(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Gt===null?ke.memoizedState=Gt=t:Gt=Gt.next=t,Gt}function It(){if(tt===null){var t=ke.alternate;t=t!==null?t.memoizedState:null}else t=tt.next;var i=Gt===null?ke.memoizedState:Gt.next;if(i!==null)Gt=i,tt=t;else{if(t===null)throw ke.alternate===null?Error(o(467)):Error(o(310));tt=t,t={memoizedState:tt.memoizedState,baseState:tt.baseState,baseQueue:tt.baseQueue,queue:tt.queue,next:null},Gt===null?ke.memoizedState=Gt=t:Gt=Gt.next=t}return Gt}function Kp(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Uc(t){var i=Lc;return Lc+=1,Js===null&&(Js=[]),t=hb(Js,t,i),i=ke,(Gt===null?i.memoizedState:Gt.next)===null&&(i=i.alternate,V.H=i===null||i.memoizedState===null?tw:nw),t}function lf(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Uc(t);if(t.$$typeof===D)return An(t)}throw Error(o(438,String(t)))}function Zp(t){var i=null,s=ke.updateQueue;if(s!==null&&(i=s.memoCache),i==null){var c=ke.alternate;c!==null&&(c=c.updateQueue,c!==null&&(c=c.memoCache,c!=null&&(i={data:c.data.map(function(h){return h.slice()}),index:0})))}if(i==null&&(i={data:[],index:0}),s===null&&(s=Kp(),ke.updateQueue=s),s.memoCache=i,s=i.data[i.index],s===void 0)for(s=i.data[i.index]=Array(t),c=0;c<t;c++)s[c]=Z;return i.index++,s}function po(t,i){return typeof i=="function"?i(t):i}function cf(t){var i=It();return Qp(i,tt,t)}function Qp(t,i,s){var c=t.queue;if(c===null)throw Error(o(311));c.lastRenderedReducer=s;var h=t.baseQueue,x=c.pending;if(x!==null){if(h!==null){var _=h.next;h.next=x.next,x.next=_}i.baseQueue=h=x,c.pending=null}if(x=t.baseState,h===null)t.memoizedState=x;else{i=h.next;var T=_=null,z=null,H=i,Q=!1;do{var ee=H.lane&-536870913;if(ee!==H.lane?(Ye&ee)===ee:(Xo&ee)===ee){var G=H.revertLane;if(G===0)z!==null&&(z=z.next={lane:0,revertLane:0,action:H.action,hasEagerState:H.hasEagerState,eagerState:H.eagerState,next:null}),ee===Ws&&(Q=!0);else if((Xo&G)===G){H=H.next,G===Ws&&(Q=!0);continue}else ee={lane:0,revertLane:H.revertLane,action:H.action,hasEagerState:H.hasEagerState,eagerState:H.eagerState,next:null},z===null?(T=z=ee,_=x):z=z.next=ee,ke.lanes|=G,ta|=G;ee=H.action,Wa&&s(x,ee),x=H.hasEagerState?H.eagerState:s(x,ee)}else G={lane:ee,revertLane:H.revertLane,action:H.action,hasEagerState:H.hasEagerState,eagerState:H.eagerState,next:null},z===null?(T=z=G,_=x):z=z.next=G,ke.lanes|=ee,ta|=ee;H=H.next}while(H!==null&&H!==i);if(z===null?_=x:z.next=T,!gi(x,t.memoizedState)&&(on=!0,Q&&(s=Ks,s!==null)))throw s;t.memoizedState=x,t.baseState=_,t.baseQueue=z,c.lastRenderedState=x}return h===null&&(c.lanes=0),[t.memoizedState,c.dispatch]}function Jp(t){var i=It(),s=i.queue;if(s===null)throw Error(o(311));s.lastRenderedReducer=t;var c=s.dispatch,h=s.pending,x=i.memoizedState;if(h!==null){s.pending=null;var _=h=h.next;do x=t(x,_.action),_=_.next;while(_!==h);gi(x,i.memoizedState)||(on=!0),i.memoizedState=x,i.baseQueue===null&&(i.baseState=x),s.lastRenderedState=x}return[x,c]}function wb(t,i,s){var c=ke,h=It(),x=We;if(x){if(s===void 0)throw Error(o(407));s=s()}else s=i();var _=!gi((tt||h).memoizedState,s);_&&(h.memoizedState=s,on=!0),h=h.queue;var T=jb.bind(null,c,h,t);if(Bc(2048,8,T,[t]),h.getSnapshot!==i||_||Gt!==null&&Gt.memoizedState.tag&1){if(c.flags|=2048,el(9,uf(),Sb.bind(null,c,h,s,i),null),ut===null)throw Error(o(349));x||(Xo&124)!==0||_b(c,i,s)}return s}function _b(t,i,s){t.flags|=16384,t={getSnapshot:i,value:s},i=ke.updateQueue,i===null?(i=Kp(),ke.updateQueue=i,i.stores=[t]):(s=i.stores,s===null?i.stores=[t]:s.push(t))}function Sb(t,i,s,c){i.value=s,i.getSnapshot=c,Ab(i)&&Tb(t)}function jb(t,i,s){return s(function(){Ab(i)&&Tb(t)})}function Ab(t){var i=t.getSnapshot;t=t.value;try{var s=i();return!gi(t,s)}catch{return!0}}function Tb(t){var i=Gs(t,2);i!==null&&_i(i,t,2)}function eg(t){var i=ti();if(typeof t=="function"){var s=t;if(t=s(),Wa){Ft(!0);try{s()}finally{Ft(!1)}}}return i.memoizedState=i.baseState=t,i.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:po,lastRenderedState:t},i}function Eb(t,i,s,c){return t.baseState=s,Qp(t,tt,typeof c=="function"?c:po)}function tD(t,i,s,c,h){if(ff(t))throw Error(o(485));if(t=i.action,t!==null){var x={payload:h,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(_){x.listeners.push(_)}};V.T!==null?s(!0):x.isTransition=!1,c(x),s=i.pending,s===null?(x.next=i.pending=x,Cb(i,x)):(x.next=s.next,i.pending=s.next=x)}}function Cb(t,i){var s=i.action,c=i.payload,h=t.state;if(i.isTransition){var x=V.T,_={};V.T=_;try{var T=s(h,c),z=V.S;z!==null&&z(_,T),Mb(t,i,T)}catch(H){tg(t,i,H)}finally{V.T=x}}else try{x=s(h,c),Mb(t,i,x)}catch(H){tg(t,i,H)}}function Mb(t,i,s){s!==null&&typeof s=="object"&&typeof s.then=="function"?s.then(function(c){Db(t,i,c)},function(c){return tg(t,i,c)}):Db(t,i,s)}function Db(t,i,s){i.status="fulfilled",i.value=s,kb(i),t.state=s,i=t.pending,i!==null&&(s=i.next,s===i?t.pending=null:(s=s.next,i.next=s,Cb(t,s)))}function tg(t,i,s){var c=t.pending;if(t.pending=null,c!==null){c=c.next;do i.status="rejected",i.reason=s,kb(i),i=i.next;while(i!==c)}t.action=null}function kb(t){t=t.listeners;for(var i=0;i<t.length;i++)(0,t[i])()}function Rb(t,i){return i}function zb(t,i){if(We){var s=ut.formState;if(s!==null){e:{var c=ke;if(We){if(Mt){t:{for(var h=Mt,x=Er;h.nodeType!==8;){if(!x){h=null;break t}if(h=vr(h.nextSibling),h===null){h=null;break t}}x=h.data,h=x==="F!"||x==="F"?h:null}if(h){Mt=vr(h.nextSibling),c=h.data==="F!";break e}}Ga(c)}c=!1}c&&(i=s[0])}}return s=ti(),s.memoizedState=s.baseState=i,c={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Rb,lastRenderedState:i},s.queue=c,s=Qb.bind(null,ke,c),c.dispatch=s,c=eg(!1),x=ag.bind(null,ke,!1,c.queue),c=ti(),h={state:i,dispatch:null,action:t,pending:null},c.queue=h,s=tD.bind(null,ke,h,x,s),h.dispatch=s,c.memoizedState=t,[i,s,!1]}function Ob(t){var i=It();return Nb(i,tt,t)}function Nb(t,i,s){if(i=Qp(t,i,Rb)[0],t=cf(po)[0],typeof i=="object"&&i!==null&&typeof i.then=="function")try{var c=Uc(i)}catch(_){throw _===kc?nf:_}else c=i;i=It();var h=i.queue,x=h.dispatch;return s!==i.memoizedState&&(ke.flags|=2048,el(9,uf(),nD.bind(null,h,s),null)),[c,x,t]}function nD(t,i){t.action=i}function Lb(t){var i=It(),s=tt;if(s!==null)return Nb(i,s,t);It(),i=i.memoizedState,s=It();var c=s.queue.dispatch;return s.memoizedState=t,[i,c,!1]}function el(t,i,s,c){return t={tag:t,create:s,deps:c,inst:i,next:null},i=ke.updateQueue,i===null&&(i=Kp(),ke.updateQueue=i),s=i.lastEffect,s===null?i.lastEffect=t.next=t:(c=s.next,s.next=t,t.next=c,i.lastEffect=t),t}function uf(){return{destroy:void 0,resource:void 0}}function Ub(){return It().memoizedState}function df(t,i,s,c){var h=ti();c=c===void 0?null:c,ke.flags|=t,h.memoizedState=el(1|i,uf(),s,c)}function Bc(t,i,s,c){var h=It();c=c===void 0?null:c;var x=h.memoizedState.inst;tt!==null&&c!==null&&Gp(c,tt.memoizedState.deps)?h.memoizedState=el(i,x,s,c):(ke.flags|=t,h.memoizedState=el(1|i,x,s,c))}function Bb(t,i){df(8390656,8,t,i)}function $b(t,i){Bc(2048,8,t,i)}function Pb(t,i){return Bc(4,2,t,i)}function Vb(t,i){return Bc(4,4,t,i)}function Fb(t,i){if(typeof i=="function"){t=t();var s=i(t);return function(){typeof s=="function"?s():i(null)}}if(i!=null)return t=t(),i.current=t,function(){i.current=null}}function Hb(t,i,s){s=s!=null?s.concat([t]):null,Bc(4,4,Fb.bind(null,i,t),s)}function ng(){}function Yb(t,i){var s=It();i=i===void 0?null:i;var c=s.memoizedState;return i!==null&&Gp(i,c[1])?c[0]:(s.memoizedState=[t,i],t)}function Gb(t,i){var s=It();i=i===void 0?null:i;var c=s.memoizedState;if(i!==null&&Gp(i,c[1]))return c[0];if(c=t(),Wa){Ft(!0);try{t()}finally{Ft(!1)}}return s.memoizedState=[c,i],c}function ig(t,i,s){return s===void 0||(Xo&1073741824)!==0?t.memoizedState=i:(t.memoizedState=s,t=Xw(),ke.lanes|=t,ta|=t,s)}function Ib(t,i,s,c){return gi(s,i)?s:Zs.current!==null?(t=ig(t,s,c),gi(t,i)||(on=!0),t):(Xo&42)===0?(on=!0,t.memoizedState=s):(t=Xw(),ke.lanes|=t,ta|=t,i)}function qb(t,i,s,c,h){var x=I.p;I.p=x!==0&&8>x?x:8;var _=V.T,T={};V.T=T,ag(t,!1,i,s);try{var z=h(),H=V.S;if(H!==null&&H(T,z),z!==null&&typeof z=="object"&&typeof z.then=="function"){var Q=QM(z,c);$c(t,i,Q,wi(t))}else $c(t,i,c,wi(t))}catch(ee){$c(t,i,{then:function(){},status:"rejected",reason:ee},wi())}finally{I.p=x,V.T=_}}function iD(){}function rg(t,i,s,c){if(t.tag!==5)throw Error(o(476));var h=Xb(t).queue;qb(t,h,i,te,s===null?iD:function(){return Wb(t),s(c)})}function Xb(t){var i=t.memoizedState;if(i!==null)return i;i={memoizedState:te,baseState:te,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:po,lastRenderedState:te},next:null};var s={};return i.next={memoizedState:s,baseState:s,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:po,lastRenderedState:s},next:null},t.memoizedState=i,t=t.alternate,t!==null&&(t.memoizedState=i),i}function Wb(t){var i=Xb(t).next.queue;$c(t,i,{},wi())}function og(){return An(iu)}function Kb(){return It().memoizedState}function Zb(){return It().memoizedState}function rD(t){for(var i=t.return;i!==null;){switch(i.tag){case 24:case 3:var s=wi();t=Io(s);var c=qo(i,t,s);c!==null&&(_i(c,i,s),zc(c,i,s)),i={cache:Np()},t.payload=i;return}i=i.return}}function oD(t,i,s){var c=wi();s={lane:c,revertLane:0,action:s,hasEagerState:!1,eagerState:null,next:null},ff(t)?Jb(i,s):(s=Ap(t,i,s,c),s!==null&&(_i(s,t,c),ew(s,i,c)))}function Qb(t,i,s){var c=wi();$c(t,i,s,c)}function $c(t,i,s,c){var h={lane:c,revertLane:0,action:s,hasEagerState:!1,eagerState:null,next:null};if(ff(t))Jb(i,h);else{var x=t.alternate;if(t.lanes===0&&(x===null||x.lanes===0)&&(x=i.lastRenderedReducer,x!==null))try{var _=i.lastRenderedState,T=x(_,s);if(h.hasEagerState=!0,h.eagerState=T,gi(T,_))return Xd(t,i,h,0),ut===null&&qd(),!1}catch{}finally{}if(s=Ap(t,i,h,c),s!==null)return _i(s,t,c),ew(s,i,c),!0}return!1}function ag(t,i,s,c){if(c={lane:2,revertLane:Bg(),action:c,hasEagerState:!1,eagerState:null,next:null},ff(t)){if(i)throw Error(o(479))}else i=Ap(t,s,c,2),i!==null&&_i(i,t,2)}function ff(t){var i=t.alternate;return t===ke||i!==null&&i===ke}function Jb(t,i){Qs=af=!0;var s=t.pending;s===null?i.next=i:(i.next=s.next,s.next=i),t.pending=i}function ew(t,i,s){if((s&4194048)!==0){var c=i.lanes;c&=t.pendingLanes,s|=c,i.lanes=s,ro(t,s)}}var hf={readContext:An,use:lf,useCallback:Nt,useContext:Nt,useEffect:Nt,useImperativeHandle:Nt,useLayoutEffect:Nt,useInsertionEffect:Nt,useMemo:Nt,useReducer:Nt,useRef:Nt,useState:Nt,useDebugValue:Nt,useDeferredValue:Nt,useTransition:Nt,useSyncExternalStore:Nt,useId:Nt,useHostTransitionStatus:Nt,useFormState:Nt,useActionState:Nt,useOptimistic:Nt,useMemoCache:Nt,useCacheRefresh:Nt},tw={readContext:An,use:lf,useCallback:function(t,i){return ti().memoizedState=[t,i===void 0?null:i],t},useContext:An,useEffect:Bb,useImperativeHandle:function(t,i,s){s=s!=null?s.concat([t]):null,df(4194308,4,Fb.bind(null,i,t),s)},useLayoutEffect:function(t,i){return df(4194308,4,t,i)},useInsertionEffect:function(t,i){df(4,2,t,i)},useMemo:function(t,i){var s=ti();i=i===void 0?null:i;var c=t();if(Wa){Ft(!0);try{t()}finally{Ft(!1)}}return s.memoizedState=[c,i],c},useReducer:function(t,i,s){var c=ti();if(s!==void 0){var h=s(i);if(Wa){Ft(!0);try{s(i)}finally{Ft(!1)}}}else h=i;return c.memoizedState=c.baseState=h,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:h},c.queue=t,t=t.dispatch=oD.bind(null,ke,t),[c.memoizedState,t]},useRef:function(t){var i=ti();return t={current:t},i.memoizedState=t},useState:function(t){t=eg(t);var i=t.queue,s=Qb.bind(null,ke,i);return i.dispatch=s,[t.memoizedState,s]},useDebugValue:ng,useDeferredValue:function(t,i){var s=ti();return ig(s,t,i)},useTransition:function(){var t=eg(!1);return t=qb.bind(null,ke,t.queue,!0,!1),ti().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,i,s){var c=ke,h=ti();if(We){if(s===void 0)throw Error(o(407));s=s()}else{if(s=i(),ut===null)throw Error(o(349));(Ye&124)!==0||_b(c,i,s)}h.memoizedState=s;var x={value:s,getSnapshot:i};return h.queue=x,Bb(jb.bind(null,c,x,t),[t]),c.flags|=2048,el(9,uf(),Sb.bind(null,c,x,s,i),null),s},useId:function(){var t=ti(),i=ut.identifierPrefix;if(We){var s=fo,c=uo;s=(c&~(1<<32-lt(c)-1)).toString(32)+s,i="«"+i+"R"+s,s=sf++,0<s&&(i+="H"+s.toString(32)),i+="»"}else s=JM++,i="«"+i+"r"+s.toString(32)+"»";return t.memoizedState=i},useHostTransitionStatus:og,useFormState:zb,useActionState:zb,useOptimistic:function(t){var i=ti();i.memoizedState=i.baseState=t;var s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return i.queue=s,i=ag.bind(null,ke,!0,s),s.dispatch=i,[t,i]},useMemoCache:Zp,useCacheRefresh:function(){return ti().memoizedState=rD.bind(null,ke)}},nw={readContext:An,use:lf,useCallback:Yb,useContext:An,useEffect:$b,useImperativeHandle:Hb,useInsertionEffect:Pb,useLayoutEffect:Vb,useMemo:Gb,useReducer:cf,useRef:Ub,useState:function(){return cf(po)},useDebugValue:ng,useDeferredValue:function(t,i){var s=It();return Ib(s,tt.memoizedState,t,i)},useTransition:function(){var t=cf(po)[0],i=It().memoizedState;return[typeof t=="boolean"?t:Uc(t),i]},useSyncExternalStore:wb,useId:Kb,useHostTransitionStatus:og,useFormState:Ob,useActionState:Ob,useOptimistic:function(t,i){var s=It();return Eb(s,tt,t,i)},useMemoCache:Zp,useCacheRefresh:Zb},aD={readContext:An,use:lf,useCallback:Yb,useContext:An,useEffect:$b,useImperativeHandle:Hb,useInsertionEffect:Pb,useLayoutEffect:Vb,useMemo:Gb,useReducer:Jp,useRef:Ub,useState:function(){return Jp(po)},useDebugValue:ng,useDeferredValue:function(t,i){var s=It();return tt===null?ig(s,t,i):Ib(s,tt.memoizedState,t,i)},useTransition:function(){var t=Jp(po)[0],i=It().memoizedState;return[typeof t=="boolean"?t:Uc(t),i]},useSyncExternalStore:wb,useId:Kb,useHostTransitionStatus:og,useFormState:Lb,useActionState:Lb,useOptimistic:function(t,i){var s=It();return tt!==null?Eb(s,tt,t,i):(s.baseState=t,[t,s.queue.dispatch])},useMemoCache:Zp,useCacheRefresh:Zb},tl=null,Pc=0;function mf(t){var i=Pc;return Pc+=1,tl===null&&(tl=[]),hb(tl,t,i)}function Vc(t,i){i=i.props.ref,t.ref=i!==void 0?i:null}function pf(t,i){throw i.$$typeof===v?Error(o(525)):(t=Object.prototype.toString.call(i),Error(o(31,t==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":t)))}function iw(t){var i=t._init;return i(t._payload)}function rw(t){function i($,L){if(t){var F=$.deletions;F===null?($.deletions=[L],$.flags|=16):F.push(L)}}function s($,L){if(!t)return null;for(;L!==null;)i($,L),L=L.sibling;return null}function c($){for(var L=new Map;$!==null;)$.key!==null?L.set($.key,$):L.set($.index,$),$=$.sibling;return L}function h($,L){return $=co($,L),$.index=0,$.sibling=null,$}function x($,L,F){return $.index=F,t?(F=$.alternate,F!==null?(F=F.index,F<L?($.flags|=67108866,L):F):($.flags|=67108866,L)):($.flags|=1048576,L)}function _($){return t&&$.alternate===null&&($.flags|=67108866),$}function T($,L,F,J){return L===null||L.tag!==6?(L=Ep(F,$.mode,J),L.return=$,L):(L=h(L,F),L.return=$,L)}function z($,L,F,J){var fe=F.type;return fe===S?Q($,L,F.props.children,J,F.key):L!==null&&(L.elementType===fe||typeof fe=="object"&&fe!==null&&fe.$$typeof===U&&iw(fe)===L.type)?(L=h(L,F.props),Vc(L,F),L.return=$,L):(L=Kd(F.type,F.key,F.props,null,$.mode,J),Vc(L,F),L.return=$,L)}function H($,L,F,J){return L===null||L.tag!==4||L.stateNode.containerInfo!==F.containerInfo||L.stateNode.implementation!==F.implementation?(L=Cp(F,$.mode,J),L.return=$,L):(L=h(L,F.children||[]),L.return=$,L)}function Q($,L,F,J,fe){return L===null||L.tag!==7?(L=Va(F,$.mode,J,fe),L.return=$,L):(L=h(L,F),L.return=$,L)}function ee($,L,F){if(typeof L=="string"&&L!==""||typeof L=="number"||typeof L=="bigint")return L=Ep(""+L,$.mode,F),L.return=$,L;if(typeof L=="object"&&L!==null){switch(L.$$typeof){case y:return F=Kd(L.type,L.key,L.props,null,$.mode,F),Vc(F,L),F.return=$,F;case b:return L=Cp(L,$.mode,F),L.return=$,L;case U:var J=L._init;return L=J(L._payload),ee($,L,F)}if(le(L)||Y(L))return L=Va(L,$.mode,F,null),L.return=$,L;if(typeof L.then=="function")return ee($,mf(L),F);if(L.$$typeof===D)return ee($,ef($,L),F);pf($,L)}return null}function G($,L,F,J){var fe=L!==null?L.key:null;if(typeof F=="string"&&F!==""||typeof F=="number"||typeof F=="bigint")return fe!==null?null:T($,L,""+F,J);if(typeof F=="object"&&F!==null){switch(F.$$typeof){case y:return F.key===fe?z($,L,F,J):null;case b:return F.key===fe?H($,L,F,J):null;case U:return fe=F._init,F=fe(F._payload),G($,L,F,J)}if(le(F)||Y(F))return fe!==null?null:Q($,L,F,J,null);if(typeof F.then=="function")return G($,L,mf(F),J);if(F.$$typeof===D)return G($,L,ef($,F),J);pf($,F)}return null}function q($,L,F,J,fe){if(typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint")return $=$.get(F)||null,T(L,$,""+J,fe);if(typeof J=="object"&&J!==null){switch(J.$$typeof){case y:return $=$.get(J.key===null?F:J.key)||null,z(L,$,J,fe);case b:return $=$.get(J.key===null?F:J.key)||null,H(L,$,J,fe);case U:var ze=J._init;return J=ze(J._payload),q($,L,F,J,fe)}if(le(J)||Y(J))return $=$.get(F)||null,Q(L,$,J,fe,null);if(typeof J.then=="function")return q($,L,F,mf(J),fe);if(J.$$typeof===D)return q($,L,F,ef(L,J),fe);pf(L,J)}return null}function be($,L,F,J){for(var fe=null,ze=null,pe=L,ye=L=0,sn=null;pe!==null&&ye<F.length;ye++){pe.index>ye?(sn=pe,pe=null):sn=pe.sibling;var qe=G($,pe,F[ye],J);if(qe===null){pe===null&&(pe=sn);break}t&&pe&&qe.alternate===null&&i($,pe),L=x(qe,L,ye),ze===null?fe=qe:ze.sibling=qe,ze=qe,pe=sn}if(ye===F.length)return s($,pe),We&&Ha($,ye),fe;if(pe===null){for(;ye<F.length;ye++)pe=ee($,F[ye],J),pe!==null&&(L=x(pe,L,ye),ze===null?fe=pe:ze.sibling=pe,ze=pe);return We&&Ha($,ye),fe}for(pe=c(pe);ye<F.length;ye++)sn=q(pe,$,ye,F[ye],J),sn!==null&&(t&&sn.alternate!==null&&pe.delete(sn.key===null?ye:sn.key),L=x(sn,L,ye),ze===null?fe=sn:ze.sibling=sn,ze=sn);return t&&pe.forEach(function(ua){return i($,ua)}),We&&Ha($,ye),fe}function ve($,L,F,J){if(F==null)throw Error(o(151));for(var fe=null,ze=null,pe=L,ye=L=0,sn=null,qe=F.next();pe!==null&&!qe.done;ye++,qe=F.next()){pe.index>ye?(sn=pe,pe=null):sn=pe.sibling;var ua=G($,pe,qe.value,J);if(ua===null){pe===null&&(pe=sn);break}t&&pe&&ua.alternate===null&&i($,pe),L=x(ua,L,ye),ze===null?fe=ua:ze.sibling=ua,ze=ua,pe=sn}if(qe.done)return s($,pe),We&&Ha($,ye),fe;if(pe===null){for(;!qe.done;ye++,qe=F.next())qe=ee($,qe.value,J),qe!==null&&(L=x(qe,L,ye),ze===null?fe=qe:ze.sibling=qe,ze=qe);return We&&Ha($,ye),fe}for(pe=c(pe);!qe.done;ye++,qe=F.next())qe=q(pe,$,ye,qe.value,J),qe!==null&&(t&&qe.alternate!==null&&pe.delete(qe.key===null?ye:qe.key),L=x(qe,L,ye),ze===null?fe=qe:ze.sibling=qe,ze=qe);return t&&pe.forEach(function(s3){return i($,s3)}),We&&Ha($,ye),fe}function it($,L,F,J){if(typeof F=="object"&&F!==null&&F.type===S&&F.key===null&&(F=F.props.children),typeof F=="object"&&F!==null){switch(F.$$typeof){case y:e:{for(var fe=F.key;L!==null;){if(L.key===fe){if(fe=F.type,fe===S){if(L.tag===7){s($,L.sibling),J=h(L,F.props.children),J.return=$,$=J;break e}}else if(L.elementType===fe||typeof fe=="object"&&fe!==null&&fe.$$typeof===U&&iw(fe)===L.type){s($,L.sibling),J=h(L,F.props),Vc(J,F),J.return=$,$=J;break e}s($,L);break}else i($,L);L=L.sibling}F.type===S?(J=Va(F.props.children,$.mode,J,F.key),J.return=$,$=J):(J=Kd(F.type,F.key,F.props,null,$.mode,J),Vc(J,F),J.return=$,$=J)}return _($);case b:e:{for(fe=F.key;L!==null;){if(L.key===fe)if(L.tag===4&&L.stateNode.containerInfo===F.containerInfo&&L.stateNode.implementation===F.implementation){s($,L.sibling),J=h(L,F.children||[]),J.return=$,$=J;break e}else{s($,L);break}else i($,L);L=L.sibling}J=Cp(F,$.mode,J),J.return=$,$=J}return _($);case U:return fe=F._init,F=fe(F._payload),it($,L,F,J)}if(le(F))return be($,L,F,J);if(Y(F)){if(fe=Y(F),typeof fe!="function")throw Error(o(150));return F=fe.call(F),ve($,L,F,J)}if(typeof F.then=="function")return it($,L,mf(F),J);if(F.$$typeof===D)return it($,L,ef($,F),J);pf($,F)}return typeof F=="string"&&F!==""||typeof F=="number"||typeof F=="bigint"?(F=""+F,L!==null&&L.tag===6?(s($,L.sibling),J=h(L,F),J.return=$,$=J):(s($,L),J=Ep(F,$.mode,J),J.return=$,$=J),_($)):s($,L)}return function($,L,F,J){try{Pc=0;var fe=it($,L,F,J);return tl=null,fe}catch(pe){if(pe===kc||pe===nf)throw pe;var ze=xi(29,pe,null,$.mode);return ze.lanes=J,ze.return=$,ze}finally{}}}var nl=rw(!0),ow=rw(!1),qi=X(null),Cr=null;function Wo(t){var i=t.alternate;re(en,en.current&1),re(qi,t),Cr===null&&(i===null||Zs.current!==null||i.memoizedState!==null)&&(Cr=t)}function aw(t){if(t.tag===22){if(re(en,en.current),re(qi,t),Cr===null){var i=t.alternate;i!==null&&i.memoizedState!==null&&(Cr=t)}}else Ko()}function Ko(){re(en,en.current),re(qi,qi.current)}function go(t){ne(qi),Cr===t&&(Cr=null),ne(en)}var en=X(0);function gf(t){for(var i=t;i!==null;){if(i.tag===13){var s=i.memoizedState;if(s!==null&&(s=s.dehydrated,s===null||s.data==="$?"||Kg(s)))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}function sg(t,i,s,c){i=t.memoizedState,s=s(c,i),s=s==null?i:g({},i,s),t.memoizedState=s,t.lanes===0&&(t.updateQueue.baseState=s)}var lg={enqueueSetState:function(t,i,s){t=t._reactInternals;var c=wi(),h=Io(c);h.payload=i,s!=null&&(h.callback=s),i=qo(t,h,c),i!==null&&(_i(i,t,c),zc(i,t,c))},enqueueReplaceState:function(t,i,s){t=t._reactInternals;var c=wi(),h=Io(c);h.tag=1,h.payload=i,s!=null&&(h.callback=s),i=qo(t,h,c),i!==null&&(_i(i,t,c),zc(i,t,c))},enqueueForceUpdate:function(t,i){t=t._reactInternals;var s=wi(),c=Io(s);c.tag=2,i!=null&&(c.callback=i),i=qo(t,c,s),i!==null&&(_i(i,t,s),zc(i,t,s))}};function sw(t,i,s,c,h,x,_){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(c,x,_):i.prototype&&i.prototype.isPureReactComponent?!Sc(s,c)||!Sc(h,x):!0}function lw(t,i,s,c){t=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(s,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(s,c),i.state!==t&&lg.enqueueReplaceState(i,i.state,null)}function Ka(t,i){var s=i;if("ref"in i){s={};for(var c in i)c!=="ref"&&(s[c]=i[c])}if(t=t.defaultProps){s===i&&(s=g({},s));for(var h in t)s[h]===void 0&&(s[h]=t[h])}return s}var xf=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var i=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(i))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)};function cw(t){xf(t)}function uw(t){console.error(t)}function dw(t){xf(t)}function vf(t,i){try{var s=t.onUncaughtError;s(i.value,{componentStack:i.stack})}catch(c){setTimeout(function(){throw c})}}function fw(t,i,s){try{var c=t.onCaughtError;c(s.value,{componentStack:s.stack,errorBoundary:i.tag===1?i.stateNode:null})}catch(h){setTimeout(function(){throw h})}}function cg(t,i,s){return s=Io(s),s.tag=3,s.payload={element:null},s.callback=function(){vf(t,i)},s}function hw(t){return t=Io(t),t.tag=3,t}function mw(t,i,s,c){var h=s.type.getDerivedStateFromError;if(typeof h=="function"){var x=c.value;t.payload=function(){return h(x)},t.callback=function(){fw(i,s,c)}}var _=s.stateNode;_!==null&&typeof _.componentDidCatch=="function"&&(t.callback=function(){fw(i,s,c),typeof h!="function"&&(na===null?na=new Set([this]):na.add(this));var T=c.stack;this.componentDidCatch(c.value,{componentStack:T!==null?T:""})})}function sD(t,i,s,c,h){if(s.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){if(i=s.alternate,i!==null&&Cc(i,s,h,!0),s=qi.current,s!==null){switch(s.tag){case 13:return Cr===null?zg():s.alternate===null&&Dt===0&&(Dt=3),s.flags&=-257,s.flags|=65536,s.lanes=h,c===Bp?s.flags|=16384:(i=s.updateQueue,i===null?s.updateQueue=new Set([c]):i.add(c),Ng(t,c,h)),!1;case 22:return s.flags|=65536,c===Bp?s.flags|=16384:(i=s.updateQueue,i===null?(i={transitions:null,markerInstances:null,retryQueue:new Set([c])},s.updateQueue=i):(s=i.retryQueue,s===null?i.retryQueue=new Set([c]):s.add(c)),Ng(t,c,h)),!1}throw Error(o(435,s.tag))}return Ng(t,c,h),zg(),!1}if(We)return i=qi.current,i!==null?((i.flags&65536)===0&&(i.flags|=256),i.flags|=65536,i.lanes=h,c!==kp&&(t=Error(o(422),{cause:c}),Ec(Hi(t,s)))):(c!==kp&&(i=Error(o(423),{cause:c}),Ec(Hi(i,s))),t=t.current.alternate,t.flags|=65536,h&=-h,t.lanes|=h,c=Hi(c,s),h=cg(t.stateNode,c,h),Vp(t,h),Dt!==4&&(Dt=2)),!1;var x=Error(o(520),{cause:c});if(x=Hi(x,s),Xc===null?Xc=[x]:Xc.push(x),Dt!==4&&(Dt=2),i===null)return!0;c=Hi(c,s),s=i;do{switch(s.tag){case 3:return s.flags|=65536,t=h&-h,s.lanes|=t,t=cg(s.stateNode,c,t),Vp(s,t),!1;case 1:if(i=s.type,x=s.stateNode,(s.flags&128)===0&&(typeof i.getDerivedStateFromError=="function"||x!==null&&typeof x.componentDidCatch=="function"&&(na===null||!na.has(x))))return s.flags|=65536,h&=-h,s.lanes|=h,h=hw(h),mw(h,t,s,c),Vp(s,h),!1}s=s.return}while(s!==null);return!1}var pw=Error(o(461)),on=!1;function xn(t,i,s,c){i.child=t===null?ow(i,null,s,c):nl(i,t.child,s,c)}function gw(t,i,s,c,h){s=s.render;var x=i.ref;if("ref"in c){var _={};for(var T in c)T!=="ref"&&(_[T]=c[T])}else _=c;return qa(i),c=Ip(t,i,s,_,x,h),T=qp(),t!==null&&!on?(Xp(t,i,h),xo(t,i,h)):(We&&T&&Mp(i),i.flags|=1,xn(t,i,c,h),i.child)}function xw(t,i,s,c,h){if(t===null){var x=s.type;return typeof x=="function"&&!Tp(x)&&x.defaultProps===void 0&&s.compare===null?(i.tag=15,i.type=x,vw(t,i,x,c,h)):(t=Kd(s.type,null,c,i,i.mode,h),t.ref=i.ref,t.return=i,i.child=t)}if(x=t.child,!xg(t,h)){var _=x.memoizedProps;if(s=s.compare,s=s!==null?s:Sc,s(_,c)&&t.ref===i.ref)return xo(t,i,h)}return i.flags|=1,t=co(x,c),t.ref=i.ref,t.return=i,i.child=t}function vw(t,i,s,c,h){if(t!==null){var x=t.memoizedProps;if(Sc(x,c)&&t.ref===i.ref)if(on=!1,i.pendingProps=c=x,xg(t,h))(t.flags&131072)!==0&&(on=!0);else return i.lanes=t.lanes,xo(t,i,h)}return ug(t,i,s,c,h)}function yw(t,i,s){var c=i.pendingProps,h=c.children,x=t!==null?t.memoizedState:null;if(c.mode==="hidden"){if((i.flags&128)!==0){if(c=x!==null?x.baseLanes|s:s,t!==null){for(h=i.child=t.child,x=0;h!==null;)x=x|h.lanes|h.childLanes,h=h.sibling;i.childLanes=x&~c}else i.childLanes=0,i.child=null;return bw(t,i,c,s)}if((s&536870912)!==0)i.memoizedState={baseLanes:0,cachePool:null},t!==null&&tf(i,x!==null?x.cachePool:null),x!==null?vb(i,x):Hp(),aw(i);else return i.lanes=i.childLanes=536870912,bw(t,i,x!==null?x.baseLanes|s:s,s)}else x!==null?(tf(i,x.cachePool),vb(i,x),Ko(),i.memoizedState=null):(t!==null&&tf(i,null),Hp(),Ko());return xn(t,i,h,s),i.child}function bw(t,i,s,c){var h=Up();return h=h===null?null:{parent:Jt._currentValue,pool:h},i.memoizedState={baseLanes:s,cachePool:h},t!==null&&tf(i,null),Hp(),aw(i),t!==null&&Cc(t,i,c,!0),null}function yf(t,i){var s=i.ref;if(s===null)t!==null&&t.ref!==null&&(i.flags|=4194816);else{if(typeof s!="function"&&typeof s!="object")throw Error(o(284));(t===null||t.ref!==s)&&(i.flags|=4194816)}}function ug(t,i,s,c,h){return qa(i),s=Ip(t,i,s,c,void 0,h),c=qp(),t!==null&&!on?(Xp(t,i,h),xo(t,i,h)):(We&&c&&Mp(i),i.flags|=1,xn(t,i,s,h),i.child)}function ww(t,i,s,c,h,x){return qa(i),i.updateQueue=null,s=bb(i,c,s,h),yb(t),c=qp(),t!==null&&!on?(Xp(t,i,x),xo(t,i,x)):(We&&c&&Mp(i),i.flags|=1,xn(t,i,s,x),i.child)}function _w(t,i,s,c,h){if(qa(i),i.stateNode===null){var x=Is,_=s.contextType;typeof _=="object"&&_!==null&&(x=An(_)),x=new s(c,x),i.memoizedState=x.state!==null&&x.state!==void 0?x.state:null,x.updater=lg,i.stateNode=x,x._reactInternals=i,x=i.stateNode,x.props=c,x.state=i.memoizedState,x.refs={},$p(i),_=s.contextType,x.context=typeof _=="object"&&_!==null?An(_):Is,x.state=i.memoizedState,_=s.getDerivedStateFromProps,typeof _=="function"&&(sg(i,s,_,c),x.state=i.memoizedState),typeof s.getDerivedStateFromProps=="function"||typeof x.getSnapshotBeforeUpdate=="function"||typeof x.UNSAFE_componentWillMount!="function"&&typeof x.componentWillMount!="function"||(_=x.state,typeof x.componentWillMount=="function"&&x.componentWillMount(),typeof x.UNSAFE_componentWillMount=="function"&&x.UNSAFE_componentWillMount(),_!==x.state&&lg.enqueueReplaceState(x,x.state,null),Nc(i,c,x,h),Oc(),x.state=i.memoizedState),typeof x.componentDidMount=="function"&&(i.flags|=4194308),c=!0}else if(t===null){x=i.stateNode;var T=i.memoizedProps,z=Ka(s,T);x.props=z;var H=x.context,Q=s.contextType;_=Is,typeof Q=="object"&&Q!==null&&(_=An(Q));var ee=s.getDerivedStateFromProps;Q=typeof ee=="function"||typeof x.getSnapshotBeforeUpdate=="function",T=i.pendingProps!==T,Q||typeof x.UNSAFE_componentWillReceiveProps!="function"&&typeof x.componentWillReceiveProps!="function"||(T||H!==_)&&lw(i,x,c,_),Go=!1;var G=i.memoizedState;x.state=G,Nc(i,c,x,h),Oc(),H=i.memoizedState,T||G!==H||Go?(typeof ee=="function"&&(sg(i,s,ee,c),H=i.memoizedState),(z=Go||sw(i,s,z,c,G,H,_))?(Q||typeof x.UNSAFE_componentWillMount!="function"&&typeof x.componentWillMount!="function"||(typeof x.componentWillMount=="function"&&x.componentWillMount(),typeof x.UNSAFE_componentWillMount=="function"&&x.UNSAFE_componentWillMount()),typeof x.componentDidMount=="function"&&(i.flags|=4194308)):(typeof x.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=H),x.props=c,x.state=H,x.context=_,c=z):(typeof x.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{x=i.stateNode,Pp(t,i),_=i.memoizedProps,Q=Ka(s,_),x.props=Q,ee=i.pendingProps,G=x.context,H=s.contextType,z=Is,typeof H=="object"&&H!==null&&(z=An(H)),T=s.getDerivedStateFromProps,(H=typeof T=="function"||typeof x.getSnapshotBeforeUpdate=="function")||typeof x.UNSAFE_componentWillReceiveProps!="function"&&typeof x.componentWillReceiveProps!="function"||(_!==ee||G!==z)&&lw(i,x,c,z),Go=!1,G=i.memoizedState,x.state=G,Nc(i,c,x,h),Oc();var q=i.memoizedState;_!==ee||G!==q||Go||t!==null&&t.dependencies!==null&&Jd(t.dependencies)?(typeof T=="function"&&(sg(i,s,T,c),q=i.memoizedState),(Q=Go||sw(i,s,Q,c,G,q,z)||t!==null&&t.dependencies!==null&&Jd(t.dependencies))?(H||typeof x.UNSAFE_componentWillUpdate!="function"&&typeof x.componentWillUpdate!="function"||(typeof x.componentWillUpdate=="function"&&x.componentWillUpdate(c,q,z),typeof x.UNSAFE_componentWillUpdate=="function"&&x.UNSAFE_componentWillUpdate(c,q,z)),typeof x.componentDidUpdate=="function"&&(i.flags|=4),typeof x.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof x.componentDidUpdate!="function"||_===t.memoizedProps&&G===t.memoizedState||(i.flags|=4),typeof x.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&G===t.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=q),x.props=c,x.state=q,x.context=z,c=Q):(typeof x.componentDidUpdate!="function"||_===t.memoizedProps&&G===t.memoizedState||(i.flags|=4),typeof x.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&G===t.memoizedState||(i.flags|=1024),c=!1)}return x=c,yf(t,i),c=(i.flags&128)!==0,x||c?(x=i.stateNode,s=c&&typeof s.getDerivedStateFromError!="function"?null:x.render(),i.flags|=1,t!==null&&c?(i.child=nl(i,t.child,null,h),i.child=nl(i,null,s,h)):xn(t,i,s,h),i.memoizedState=x.state,t=i.child):t=xo(t,i,h),t}function Sw(t,i,s,c){return Tc(),i.flags|=256,xn(t,i,s,c),i.child}var dg={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function fg(t){return{baseLanes:t,cachePool:ub()}}function hg(t,i,s){return t=t!==null?t.childLanes&~s:0,i&&(t|=Xi),t}function jw(t,i,s){var c=i.pendingProps,h=!1,x=(i.flags&128)!==0,_;if((_=x)||(_=t!==null&&t.memoizedState===null?!1:(en.current&2)!==0),_&&(h=!0,i.flags&=-129),_=(i.flags&32)!==0,i.flags&=-33,t===null){if(We){if(h?Wo(i):Ko(),We){var T=Mt,z;if(z=T){e:{for(z=T,T=Er;z.nodeType!==8;){if(!T){T=null;break e}if(z=vr(z.nextSibling),z===null){T=null;break e}}T=z}T!==null?(i.memoizedState={dehydrated:T,treeContext:Fa!==null?{id:uo,overflow:fo}:null,retryLane:536870912,hydrationErrors:null},z=xi(18,null,null,0),z.stateNode=T,z.return=i,i.child=z,Bn=i,Mt=null,z=!0):z=!1}z||Ga(i)}if(T=i.memoizedState,T!==null&&(T=T.dehydrated,T!==null))return Kg(T)?i.lanes=32:i.lanes=536870912,null;go(i)}return T=c.children,c=c.fallback,h?(Ko(),h=i.mode,T=bf({mode:"hidden",children:T},h),c=Va(c,h,s,null),T.return=i,c.return=i,T.sibling=c,i.child=T,h=i.child,h.memoizedState=fg(s),h.childLanes=hg(t,_,s),i.memoizedState=dg,c):(Wo(i),mg(i,T))}if(z=t.memoizedState,z!==null&&(T=z.dehydrated,T!==null)){if(x)i.flags&256?(Wo(i),i.flags&=-257,i=pg(t,i,s)):i.memoizedState!==null?(Ko(),i.child=t.child,i.flags|=128,i=null):(Ko(),h=c.fallback,T=i.mode,c=bf({mode:"visible",children:c.children},T),h=Va(h,T,s,null),h.flags|=2,c.return=i,h.return=i,c.sibling=h,i.child=c,nl(i,t.child,null,s),c=i.child,c.memoizedState=fg(s),c.childLanes=hg(t,_,s),i.memoizedState=dg,i=h);else if(Wo(i),Kg(T)){if(_=T.nextSibling&&T.nextSibling.dataset,_)var H=_.dgst;_=H,c=Error(o(419)),c.stack="",c.digest=_,Ec({value:c,source:null,stack:null}),i=pg(t,i,s)}else if(on||Cc(t,i,s,!1),_=(s&t.childLanes)!==0,on||_){if(_=ut,_!==null&&(c=s&-s,c=(c&42)!==0?1:hi(c),c=(c&(_.suspendedLanes|s))!==0?0:c,c!==0&&c!==z.retryLane))throw z.retryLane=c,Gs(t,c),_i(_,t,c),pw;T.data==="$?"||zg(),i=pg(t,i,s)}else T.data==="$?"?(i.flags|=192,i.child=t.child,i=null):(t=z.treeContext,Mt=vr(T.nextSibling),Bn=i,We=!0,Ya=null,Er=!1,t!==null&&(Gi[Ii++]=uo,Gi[Ii++]=fo,Gi[Ii++]=Fa,uo=t.id,fo=t.overflow,Fa=i),i=mg(i,c.children),i.flags|=4096);return i}return h?(Ko(),h=c.fallback,T=i.mode,z=t.child,H=z.sibling,c=co(z,{mode:"hidden",children:c.children}),c.subtreeFlags=z.subtreeFlags&65011712,H!==null?h=co(H,h):(h=Va(h,T,s,null),h.flags|=2),h.return=i,c.return=i,c.sibling=h,i.child=c,c=h,h=i.child,T=t.child.memoizedState,T===null?T=fg(s):(z=T.cachePool,z!==null?(H=Jt._currentValue,z=z.parent!==H?{parent:H,pool:H}:z):z=ub(),T={baseLanes:T.baseLanes|s,cachePool:z}),h.memoizedState=T,h.childLanes=hg(t,_,s),i.memoizedState=dg,c):(Wo(i),s=t.child,t=s.sibling,s=co(s,{mode:"visible",children:c.children}),s.return=i,s.sibling=null,t!==null&&(_=i.deletions,_===null?(i.deletions=[t],i.flags|=16):_.push(t)),i.child=s,i.memoizedState=null,s)}function mg(t,i){return i=bf({mode:"visible",children:i},t.mode),i.return=t,t.child=i}function bf(t,i){return t=xi(22,t,null,i),t.lanes=0,t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},t}function pg(t,i,s){return nl(i,t.child,null,s),t=mg(i,i.pendingProps.children),t.flags|=2,i.memoizedState=null,t}function Aw(t,i,s){t.lanes|=i;var c=t.alternate;c!==null&&(c.lanes|=i),zp(t.return,i,s)}function gg(t,i,s,c,h){var x=t.memoizedState;x===null?t.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:s,tailMode:h}:(x.isBackwards=i,x.rendering=null,x.renderingStartTime=0,x.last=c,x.tail=s,x.tailMode=h)}function Tw(t,i,s){var c=i.pendingProps,h=c.revealOrder,x=c.tail;if(xn(t,i,c.children,s),c=en.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=i.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Aw(t,s,i);else if(t.tag===19)Aw(t,s,i);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===i)break e;for(;t.sibling===null;){if(t.return===null||t.return===i)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}c&=1}switch(re(en,c),h){case"forwards":for(s=i.child,h=null;s!==null;)t=s.alternate,t!==null&&gf(t)===null&&(h=s),s=s.sibling;s=h,s===null?(h=i.child,i.child=null):(h=s.sibling,s.sibling=null),gg(i,!1,h,s,x);break;case"backwards":for(s=null,h=i.child,i.child=null;h!==null;){if(t=h.alternate,t!==null&&gf(t)===null){i.child=h;break}t=h.sibling,h.sibling=s,s=h,h=t}gg(i,!0,s,null,x);break;case"together":gg(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function xo(t,i,s){if(t!==null&&(i.dependencies=t.dependencies),ta|=i.lanes,(s&i.childLanes)===0)if(t!==null){if(Cc(t,i,s,!1),(s&i.childLanes)===0)return null}else return null;if(t!==null&&i.child!==t.child)throw Error(o(153));if(i.child!==null){for(t=i.child,s=co(t,t.pendingProps),i.child=s,s.return=i;t.sibling!==null;)t=t.sibling,s=s.sibling=co(t,t.pendingProps),s.return=i;s.sibling=null}return i.child}function xg(t,i){return(t.lanes&i)!==0?!0:(t=t.dependencies,!!(t!==null&&Jd(t)))}function lD(t,i,s){switch(i.tag){case 3:je(i,i.stateNode.containerInfo),Yo(i,Jt,t.memoizedState.cache),Tc();break;case 27:case 5:Sn(i);break;case 4:je(i,i.stateNode.containerInfo);break;case 10:Yo(i,i.type,i.memoizedProps.value);break;case 13:var c=i.memoizedState;if(c!==null)return c.dehydrated!==null?(Wo(i),i.flags|=128,null):(s&i.child.childLanes)!==0?jw(t,i,s):(Wo(i),t=xo(t,i,s),t!==null?t.sibling:null);Wo(i);break;case 19:var h=(t.flags&128)!==0;if(c=(s&i.childLanes)!==0,c||(Cc(t,i,s,!1),c=(s&i.childLanes)!==0),h){if(c)return Tw(t,i,s);i.flags|=128}if(h=i.memoizedState,h!==null&&(h.rendering=null,h.tail=null,h.lastEffect=null),re(en,en.current),c)break;return null;case 22:case 23:return i.lanes=0,yw(t,i,s);case 24:Yo(i,Jt,t.memoizedState.cache)}return xo(t,i,s)}function Ew(t,i,s){if(t!==null)if(t.memoizedProps!==i.pendingProps)on=!0;else{if(!xg(t,s)&&(i.flags&128)===0)return on=!1,lD(t,i,s);on=(t.flags&131072)!==0}else on=!1,We&&(i.flags&1048576)!==0&&ib(i,Qd,i.index);switch(i.lanes=0,i.tag){case 16:e:{t=i.pendingProps;var c=i.elementType,h=c._init;if(c=h(c._payload),i.type=c,typeof c=="function")Tp(c)?(t=Ka(c,t),i.tag=1,i=_w(null,i,c,t,s)):(i.tag=0,i=ug(null,i,c,t,s));else{if(c!=null){if(h=c.$$typeof,h===R){i.tag=11,i=gw(null,i,c,t,s);break e}else if(h===O){i.tag=14,i=xw(null,i,c,t,s);break e}}throw i=ie(c)||c,Error(o(306,i,""))}}return i;case 0:return ug(t,i,i.type,i.pendingProps,s);case 1:return c=i.type,h=Ka(c,i.pendingProps),_w(t,i,c,h,s);case 3:e:{if(je(i,i.stateNode.containerInfo),t===null)throw Error(o(387));c=i.pendingProps;var x=i.memoizedState;h=x.element,Pp(t,i),Nc(i,c,null,s);var _=i.memoizedState;if(c=_.cache,Yo(i,Jt,c),c!==x.cache&&Op(i,[Jt],s,!0),Oc(),c=_.element,x.isDehydrated)if(x={element:c,isDehydrated:!1,cache:_.cache},i.updateQueue.baseState=x,i.memoizedState=x,i.flags&256){i=Sw(t,i,c,s);break e}else if(c!==h){h=Hi(Error(o(424)),i),Ec(h),i=Sw(t,i,c,s);break e}else{switch(t=i.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Mt=vr(t.firstChild),Bn=i,We=!0,Ya=null,Er=!0,s=ow(i,null,c,s),i.child=s;s;)s.flags=s.flags&-3|4096,s=s.sibling}else{if(Tc(),c===h){i=xo(t,i,s);break e}xn(t,i,c,s)}i=i.child}return i;case 26:return yf(t,i),t===null?(s=k2(i.type,null,i.pendingProps,null))?i.memoizedState=s:We||(s=i.type,t=i.pendingProps,c=Of(ue.current).createElement(s),c[ae]=i,c[me]=t,yn(c,s,t),Ie(c),i.stateNode=c):i.memoizedState=k2(i.type,t.memoizedProps,i.pendingProps,t.memoizedState),null;case 27:return Sn(i),t===null&&We&&(c=i.stateNode=C2(i.type,i.pendingProps,ue.current),Bn=i,Er=!0,h=Mt,oa(i.type)?(Zg=h,Mt=vr(c.firstChild)):Mt=h),xn(t,i,i.pendingProps.children,s),yf(t,i),t===null&&(i.flags|=4194304),i.child;case 5:return t===null&&We&&((h=c=Mt)&&(c=LD(c,i.type,i.pendingProps,Er),c!==null?(i.stateNode=c,Bn=i,Mt=vr(c.firstChild),Er=!1,h=!0):h=!1),h||Ga(i)),Sn(i),h=i.type,x=i.pendingProps,_=t!==null?t.memoizedProps:null,c=x.children,qg(h,x)?c=null:_!==null&&qg(h,_)&&(i.flags|=32),i.memoizedState!==null&&(h=Ip(t,i,eD,null,null,s),iu._currentValue=h),yf(t,i),xn(t,i,c,s),i.child;case 6:return t===null&&We&&((t=s=Mt)&&(s=UD(s,i.pendingProps,Er),s!==null?(i.stateNode=s,Bn=i,Mt=null,t=!0):t=!1),t||Ga(i)),null;case 13:return jw(t,i,s);case 4:return je(i,i.stateNode.containerInfo),c=i.pendingProps,t===null?i.child=nl(i,null,c,s):xn(t,i,c,s),i.child;case 11:return gw(t,i,i.type,i.pendingProps,s);case 7:return xn(t,i,i.pendingProps,s),i.child;case 8:return xn(t,i,i.pendingProps.children,s),i.child;case 12:return xn(t,i,i.pendingProps.children,s),i.child;case 10:return c=i.pendingProps,Yo(i,i.type,c.value),xn(t,i,c.children,s),i.child;case 9:return h=i.type._context,c=i.pendingProps.children,qa(i),h=An(h),c=c(h),i.flags|=1,xn(t,i,c,s),i.child;case 14:return xw(t,i,i.type,i.pendingProps,s);case 15:return vw(t,i,i.type,i.pendingProps,s);case 19:return Tw(t,i,s);case 31:return c=i.pendingProps,s=i.mode,c={mode:c.mode,children:c.children},t===null?(s=bf(c,s),s.ref=i.ref,i.child=s,s.return=i,i=s):(s=co(t.child,c),s.ref=i.ref,i.child=s,s.return=i,i=s),i;case 22:return yw(t,i,s);case 24:return qa(i),c=An(Jt),t===null?(h=Up(),h===null&&(h=ut,x=Np(),h.pooledCache=x,x.refCount++,x!==null&&(h.pooledCacheLanes|=s),h=x),i.memoizedState={parent:c,cache:h},$p(i),Yo(i,Jt,h)):((t.lanes&s)!==0&&(Pp(t,i),Nc(i,null,null,s),Oc()),h=t.memoizedState,x=i.memoizedState,h.parent!==c?(h={parent:c,cache:c},i.memoizedState=h,i.lanes===0&&(i.memoizedState=i.updateQueue.baseState=h),Yo(i,Jt,c)):(c=x.cache,Yo(i,Jt,c),c!==h.cache&&Op(i,[Jt],s,!0))),xn(t,i,i.pendingProps.children,s),i.child;case 29:throw i.pendingProps}throw Error(o(156,i.tag))}function vo(t){t.flags|=4}function Cw(t,i){if(i.type!=="stylesheet"||(i.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!L2(i)){if(i=qi.current,i!==null&&((Ye&4194048)===Ye?Cr!==null:(Ye&62914560)!==Ye&&(Ye&536870912)===0||i!==Cr))throw Rc=Bp,db;t.flags|=8192}}function wf(t,i){i!==null&&(t.flags|=4),t.flags&16384&&(i=t.tag!==22?Ar():536870912,t.lanes|=i,al|=i)}function Fc(t,i){if(!We)switch(t.tailMode){case"hidden":i=t.tail;for(var s=null;i!==null;)i.alternate!==null&&(s=i),i=i.sibling;s===null?t.tail=null:s.sibling=null;break;case"collapsed":s=t.tail;for(var c=null;s!==null;)s.alternate!==null&&(c=s),s=s.sibling;c===null?i||t.tail===null?t.tail=null:t.tail.sibling=null:c.sibling=null}}function _t(t){var i=t.alternate!==null&&t.alternate.child===t.child,s=0,c=0;if(i)for(var h=t.child;h!==null;)s|=h.lanes|h.childLanes,c|=h.subtreeFlags&65011712,c|=h.flags&65011712,h.return=t,h=h.sibling;else for(h=t.child;h!==null;)s|=h.lanes|h.childLanes,c|=h.subtreeFlags,c|=h.flags,h.return=t,h=h.sibling;return t.subtreeFlags|=c,t.childLanes=s,i}function cD(t,i,s){var c=i.pendingProps;switch(Dp(i),i.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return _t(i),null;case 1:return _t(i),null;case 3:return s=i.stateNode,c=null,t!==null&&(c=t.memoizedState.cache),i.memoizedState.cache!==c&&(i.flags|=2048),mo(Jt),Ge(),s.pendingContext&&(s.context=s.pendingContext,s.pendingContext=null),(t===null||t.child===null)&&(Ac(i)?vo(i):t===null||t.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,ab())),_t(i),null;case 26:return s=i.memoizedState,t===null?(vo(i),s!==null?(_t(i),Cw(i,s)):(_t(i),i.flags&=-16777217)):s?s!==t.memoizedState?(vo(i),_t(i),Cw(i,s)):(_t(i),i.flags&=-16777217):(t.memoizedProps!==c&&vo(i),_t(i),i.flags&=-16777217),null;case 27:ft(i),s=ue.current;var h=i.type;if(t!==null&&i.stateNode!=null)t.memoizedProps!==c&&vo(i);else{if(!c){if(i.stateNode===null)throw Error(o(166));return _t(i),null}t=ce.current,Ac(i)?rb(i):(t=C2(h,c,s),i.stateNode=t,vo(i))}return _t(i),null;case 5:if(ft(i),s=i.type,t!==null&&i.stateNode!=null)t.memoizedProps!==c&&vo(i);else{if(!c){if(i.stateNode===null)throw Error(o(166));return _t(i),null}if(t=ce.current,Ac(i))rb(i);else{switch(h=Of(ue.current),t){case 1:t=h.createElementNS("http://www.w3.org/2000/svg",s);break;case 2:t=h.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;default:switch(s){case"svg":t=h.createElementNS("http://www.w3.org/2000/svg",s);break;case"math":t=h.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;case"script":t=h.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild);break;case"select":t=typeof c.is=="string"?h.createElement("select",{is:c.is}):h.createElement("select"),c.multiple?t.multiple=!0:c.size&&(t.size=c.size);break;default:t=typeof c.is=="string"?h.createElement(s,{is:c.is}):h.createElement(s)}}t[ae]=i,t[me]=c;e:for(h=i.child;h!==null;){if(h.tag===5||h.tag===6)t.appendChild(h.stateNode);else if(h.tag!==4&&h.tag!==27&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===i)break e;for(;h.sibling===null;){if(h.return===null||h.return===i)break e;h=h.return}h.sibling.return=h.return,h=h.sibling}i.stateNode=t;e:switch(yn(t,s,c),s){case"button":case"input":case"select":case"textarea":t=!!c.autoFocus;break e;case"img":t=!0;break e;default:t=!1}t&&vo(i)}}return _t(i),i.flags&=-16777217,null;case 6:if(t&&i.stateNode!=null)t.memoizedProps!==c&&vo(i);else{if(typeof c!="string"&&i.stateNode===null)throw Error(o(166));if(t=ue.current,Ac(i)){if(t=i.stateNode,s=i.memoizedProps,c=null,h=Bn,h!==null)switch(h.tag){case 27:case 5:c=h.memoizedProps}t[ae]=i,t=!!(t.nodeValue===s||c!==null&&c.suppressHydrationWarning===!0||w2(t.nodeValue,s)),t||Ga(i)}else t=Of(t).createTextNode(c),t[ae]=i,i.stateNode=t}return _t(i),null;case 13:if(c=i.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(h=Ac(i),c!==null&&c.dehydrated!==null){if(t===null){if(!h)throw Error(o(318));if(h=i.memoizedState,h=h!==null?h.dehydrated:null,!h)throw Error(o(317));h[ae]=i}else Tc(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;_t(i),h=!1}else h=ab(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=h),h=!0;if(!h)return i.flags&256?(go(i),i):(go(i),null)}if(go(i),(i.flags&128)!==0)return i.lanes=s,i;if(s=c!==null,t=t!==null&&t.memoizedState!==null,s){c=i.child,h=null,c.alternate!==null&&c.alternate.memoizedState!==null&&c.alternate.memoizedState.cachePool!==null&&(h=c.alternate.memoizedState.cachePool.pool);var x=null;c.memoizedState!==null&&c.memoizedState.cachePool!==null&&(x=c.memoizedState.cachePool.pool),x!==h&&(c.flags|=2048)}return s!==t&&s&&(i.child.flags|=8192),wf(i,i.updateQueue),_t(i),null;case 4:return Ge(),t===null&&Fg(i.stateNode.containerInfo),_t(i),null;case 10:return mo(i.type),_t(i),null;case 19:if(ne(en),h=i.memoizedState,h===null)return _t(i),null;if(c=(i.flags&128)!==0,x=h.rendering,x===null)if(c)Fc(h,!1);else{if(Dt!==0||t!==null&&(t.flags&128)!==0)for(t=i.child;t!==null;){if(x=gf(t),x!==null){for(i.flags|=128,Fc(h,!1),t=x.updateQueue,i.updateQueue=t,wf(i,t),i.subtreeFlags=0,t=s,s=i.child;s!==null;)nb(s,t),s=s.sibling;return re(en,en.current&1|2),i.child}t=t.sibling}h.tail!==null&&K()>jf&&(i.flags|=128,c=!0,Fc(h,!1),i.lanes=4194304)}else{if(!c)if(t=gf(x),t!==null){if(i.flags|=128,c=!0,t=t.updateQueue,i.updateQueue=t,wf(i,t),Fc(h,!0),h.tail===null&&h.tailMode==="hidden"&&!x.alternate&&!We)return _t(i),null}else 2*K()-h.renderingStartTime>jf&&s!==536870912&&(i.flags|=128,c=!0,Fc(h,!1),i.lanes=4194304);h.isBackwards?(x.sibling=i.child,i.child=x):(t=h.last,t!==null?t.sibling=x:i.child=x,h.last=x)}return h.tail!==null?(i=h.tail,h.rendering=i,h.tail=i.sibling,h.renderingStartTime=K(),i.sibling=null,t=en.current,re(en,c?t&1|2:t&1),i):(_t(i),null);case 22:case 23:return go(i),Yp(),c=i.memoizedState!==null,t!==null?t.memoizedState!==null!==c&&(i.flags|=8192):c&&(i.flags|=8192),c?(s&536870912)!==0&&(i.flags&128)===0&&(_t(i),i.subtreeFlags&6&&(i.flags|=8192)):_t(i),s=i.updateQueue,s!==null&&wf(i,s.retryQueue),s=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(s=t.memoizedState.cachePool.pool),c=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(c=i.memoizedState.cachePool.pool),c!==s&&(i.flags|=2048),t!==null&&ne(Xa),null;case 24:return s=null,t!==null&&(s=t.memoizedState.cache),i.memoizedState.cache!==s&&(i.flags|=2048),mo(Jt),_t(i),null;case 25:return null;case 30:return null}throw Error(o(156,i.tag))}function uD(t,i){switch(Dp(i),i.tag){case 1:return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 3:return mo(Jt),Ge(),t=i.flags,(t&65536)!==0&&(t&128)===0?(i.flags=t&-65537|128,i):null;case 26:case 27:case 5:return ft(i),null;case 13:if(go(i),t=i.memoizedState,t!==null&&t.dehydrated!==null){if(i.alternate===null)throw Error(o(340));Tc()}return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 19:return ne(en),null;case 4:return Ge(),null;case 10:return mo(i.type),null;case 22:case 23:return go(i),Yp(),t!==null&&ne(Xa),t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 24:return mo(Jt),null;case 25:return null;default:return null}}function Mw(t,i){switch(Dp(i),i.tag){case 3:mo(Jt),Ge();break;case 26:case 27:case 5:ft(i);break;case 4:Ge();break;case 13:go(i);break;case 19:ne(en);break;case 10:mo(i.type);break;case 22:case 23:go(i),Yp(),t!==null&&ne(Xa);break;case 24:mo(Jt)}}function Hc(t,i){try{var s=i.updateQueue,c=s!==null?s.lastEffect:null;if(c!==null){var h=c.next;s=h;do{if((s.tag&t)===t){c=void 0;var x=s.create,_=s.inst;c=x(),_.destroy=c}s=s.next}while(s!==h)}}catch(T){at(i,i.return,T)}}function Zo(t,i,s){try{var c=i.updateQueue,h=c!==null?c.lastEffect:null;if(h!==null){var x=h.next;c=x;do{if((c.tag&t)===t){var _=c.inst,T=_.destroy;if(T!==void 0){_.destroy=void 0,h=i;var z=s,H=T;try{H()}catch(Q){at(h,z,Q)}}}c=c.next}while(c!==x)}}catch(Q){at(i,i.return,Q)}}function Dw(t){var i=t.updateQueue;if(i!==null){var s=t.stateNode;try{xb(i,s)}catch(c){at(t,t.return,c)}}}function kw(t,i,s){s.props=Ka(t.type,t.memoizedProps),s.state=t.memoizedState;try{s.componentWillUnmount()}catch(c){at(t,i,c)}}function Yc(t,i){try{var s=t.ref;if(s!==null){switch(t.tag){case 26:case 27:case 5:var c=t.stateNode;break;case 30:c=t.stateNode;break;default:c=t.stateNode}typeof s=="function"?t.refCleanup=s(c):s.current=c}}catch(h){at(t,i,h)}}function Mr(t,i){var s=t.ref,c=t.refCleanup;if(s!==null)if(typeof c=="function")try{c()}catch(h){at(t,i,h)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof s=="function")try{s(null)}catch(h){at(t,i,h)}else s.current=null}function Rw(t){var i=t.type,s=t.memoizedProps,c=t.stateNode;try{e:switch(i){case"button":case"input":case"select":case"textarea":s.autoFocus&&c.focus();break e;case"img":s.src?c.src=s.src:s.srcSet&&(c.srcset=s.srcSet)}}catch(h){at(t,t.return,h)}}function vg(t,i,s){try{var c=t.stateNode;kD(c,t.type,s,i),c[me]=i}catch(h){at(t,t.return,h)}}function zw(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&oa(t.type)||t.tag===4}function yg(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||zw(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&oa(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function bg(t,i,s){var c=t.tag;if(c===5||c===6)t=t.stateNode,i?(s.nodeType===9?s.body:s.nodeName==="HTML"?s.ownerDocument.body:s).insertBefore(t,i):(i=s.nodeType===9?s.body:s.nodeName==="HTML"?s.ownerDocument.body:s,i.appendChild(t),s=s._reactRootContainer,s!=null||i.onclick!==null||(i.onclick=zf));else if(c!==4&&(c===27&&oa(t.type)&&(s=t.stateNode,i=null),t=t.child,t!==null))for(bg(t,i,s),t=t.sibling;t!==null;)bg(t,i,s),t=t.sibling}function _f(t,i,s){var c=t.tag;if(c===5||c===6)t=t.stateNode,i?s.insertBefore(t,i):s.appendChild(t);else if(c!==4&&(c===27&&oa(t.type)&&(s=t.stateNode),t=t.child,t!==null))for(_f(t,i,s),t=t.sibling;t!==null;)_f(t,i,s),t=t.sibling}function Ow(t){var i=t.stateNode,s=t.memoizedProps;try{for(var c=t.type,h=i.attributes;h.length;)i.removeAttributeNode(h[0]);yn(i,c,s),i[ae]=t,i[me]=s}catch(x){at(t,t.return,x)}}var yo=!1,Lt=!1,wg=!1,Nw=typeof WeakSet=="function"?WeakSet:Set,an=null;function dD(t,i){if(t=t.containerInfo,Gg=Pf,t=I1(t),yp(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else e:{s=(s=t.ownerDocument)&&s.defaultView||window;var c=s.getSelection&&s.getSelection();if(c&&c.rangeCount!==0){s=c.anchorNode;var h=c.anchorOffset,x=c.focusNode;c=c.focusOffset;try{s.nodeType,x.nodeType}catch{s=null;break e}var _=0,T=-1,z=-1,H=0,Q=0,ee=t,G=null;t:for(;;){for(var q;ee!==s||h!==0&&ee.nodeType!==3||(T=_+h),ee!==x||c!==0&&ee.nodeType!==3||(z=_+c),ee.nodeType===3&&(_+=ee.nodeValue.length),(q=ee.firstChild)!==null;)G=ee,ee=q;for(;;){if(ee===t)break t;if(G===s&&++H===h&&(T=_),G===x&&++Q===c&&(z=_),(q=ee.nextSibling)!==null)break;ee=G,G=ee.parentNode}ee=q}s=T===-1||z===-1?null:{start:T,end:z}}else s=null}s=s||{start:0,end:0}}else s=null;for(Ig={focusedElem:t,selectionRange:s},Pf=!1,an=i;an!==null;)if(i=an,t=i.child,(i.subtreeFlags&1024)!==0&&t!==null)t.return=i,an=t;else for(;an!==null;){switch(i=an,x=i.alternate,t=i.flags,i.tag){case 0:break;case 11:case 15:break;case 1:if((t&1024)!==0&&x!==null){t=void 0,s=i,h=x.memoizedProps,x=x.memoizedState,c=s.stateNode;try{var be=Ka(s.type,h,s.elementType===s.type);t=c.getSnapshotBeforeUpdate(be,x),c.__reactInternalSnapshotBeforeUpdate=t}catch(ve){at(s,s.return,ve)}}break;case 3:if((t&1024)!==0){if(t=i.stateNode.containerInfo,s=t.nodeType,s===9)Wg(t);else if(s===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":Wg(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(o(163))}if(t=i.sibling,t!==null){t.return=i.return,an=t;break}an=i.return}}function Lw(t,i,s){var c=s.flags;switch(s.tag){case 0:case 11:case 15:Qo(t,s),c&4&&Hc(5,s);break;case 1:if(Qo(t,s),c&4)if(t=s.stateNode,i===null)try{t.componentDidMount()}catch(_){at(s,s.return,_)}else{var h=Ka(s.type,i.memoizedProps);i=i.memoizedState;try{t.componentDidUpdate(h,i,t.__reactInternalSnapshotBeforeUpdate)}catch(_){at(s,s.return,_)}}c&64&&Dw(s),c&512&&Yc(s,s.return);break;case 3:if(Qo(t,s),c&64&&(t=s.updateQueue,t!==null)){if(i=null,s.child!==null)switch(s.child.tag){case 27:case 5:i=s.child.stateNode;break;case 1:i=s.child.stateNode}try{xb(t,i)}catch(_){at(s,s.return,_)}}break;case 27:i===null&&c&4&&Ow(s);case 26:case 5:Qo(t,s),i===null&&c&4&&Rw(s),c&512&&Yc(s,s.return);break;case 12:Qo(t,s);break;case 13:Qo(t,s),c&4&&$w(t,s),c&64&&(t=s.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(s=bD.bind(null,s),BD(t,s))));break;case 22:if(c=s.memoizedState!==null||yo,!c){i=i!==null&&i.memoizedState!==null||Lt,h=yo;var x=Lt;yo=c,(Lt=i)&&!x?Jo(t,s,(s.subtreeFlags&8772)!==0):Qo(t,s),yo=h,Lt=x}break;case 30:break;default:Qo(t,s)}}function Uw(t){var i=t.alternate;i!==null&&(t.alternate=null,Uw(i)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(i=t.stateNode,i!==null&&ct(i)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var vt=null,ni=!1;function bo(t,i,s){for(s=s.child;s!==null;)Bw(t,i,s),s=s.sibling}function Bw(t,i,s){if(Ve&&typeof Ve.onCommitFiberUnmount=="function")try{Ve.onCommitFiberUnmount(Kn,s)}catch{}switch(s.tag){case 26:Lt||Mr(s,i),bo(t,i,s),s.memoizedState?s.memoizedState.count--:s.stateNode&&(s=s.stateNode,s.parentNode.removeChild(s));break;case 27:Lt||Mr(s,i);var c=vt,h=ni;oa(s.type)&&(vt=s.stateNode,ni=!1),bo(t,i,s),Jc(s.stateNode),vt=c,ni=h;break;case 5:Lt||Mr(s,i);case 6:if(c=vt,h=ni,vt=null,bo(t,i,s),vt=c,ni=h,vt!==null)if(ni)try{(vt.nodeType===9?vt.body:vt.nodeName==="HTML"?vt.ownerDocument.body:vt).removeChild(s.stateNode)}catch(x){at(s,i,x)}else try{vt.removeChild(s.stateNode)}catch(x){at(s,i,x)}break;case 18:vt!==null&&(ni?(t=vt,T2(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,s.stateNode),su(t)):T2(vt,s.stateNode));break;case 4:c=vt,h=ni,vt=s.stateNode.containerInfo,ni=!0,bo(t,i,s),vt=c,ni=h;break;case 0:case 11:case 14:case 15:Lt||Zo(2,s,i),Lt||Zo(4,s,i),bo(t,i,s);break;case 1:Lt||(Mr(s,i),c=s.stateNode,typeof c.componentWillUnmount=="function"&&kw(s,i,c)),bo(t,i,s);break;case 21:bo(t,i,s);break;case 22:Lt=(c=Lt)||s.memoizedState!==null,bo(t,i,s),Lt=c;break;default:bo(t,i,s)}}function $w(t,i){if(i.memoizedState===null&&(t=i.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{su(t)}catch(s){at(i,i.return,s)}}function fD(t){switch(t.tag){case 13:case 19:var i=t.stateNode;return i===null&&(i=t.stateNode=new Nw),i;case 22:return t=t.stateNode,i=t._retryCache,i===null&&(i=t._retryCache=new Nw),i;default:throw Error(o(435,t.tag))}}function _g(t,i){var s=fD(t);i.forEach(function(c){var h=wD.bind(null,t,c);s.has(c)||(s.add(c),c.then(h,h))})}function vi(t,i){var s=i.deletions;if(s!==null)for(var c=0;c<s.length;c++){var h=s[c],x=t,_=i,T=_;e:for(;T!==null;){switch(T.tag){case 27:if(oa(T.type)){vt=T.stateNode,ni=!1;break e}break;case 5:vt=T.stateNode,ni=!1;break e;case 3:case 4:vt=T.stateNode.containerInfo,ni=!0;break e}T=T.return}if(vt===null)throw Error(o(160));Bw(x,_,h),vt=null,ni=!1,x=h.alternate,x!==null&&(x.return=null),h.return=null}if(i.subtreeFlags&13878)for(i=i.child;i!==null;)Pw(i,t),i=i.sibling}var xr=null;function Pw(t,i){var s=t.alternate,c=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:vi(i,t),yi(t),c&4&&(Zo(3,t,t.return),Hc(3,t),Zo(5,t,t.return));break;case 1:vi(i,t),yi(t),c&512&&(Lt||s===null||Mr(s,s.return)),c&64&&yo&&(t=t.updateQueue,t!==null&&(c=t.callbacks,c!==null&&(s=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=s===null?c:s.concat(c))));break;case 26:var h=xr;if(vi(i,t),yi(t),c&512&&(Lt||s===null||Mr(s,s.return)),c&4){var x=s!==null?s.memoizedState:null;if(c=t.memoizedState,s===null)if(c===null)if(t.stateNode===null){e:{c=t.type,s=t.memoizedProps,h=h.ownerDocument||h;t:switch(c){case"title":x=h.getElementsByTagName("title")[0],(!x||x[Ct]||x[ae]||x.namespaceURI==="http://www.w3.org/2000/svg"||x.hasAttribute("itemprop"))&&(x=h.createElement(c),h.head.insertBefore(x,h.querySelector("head > title"))),yn(x,c,s),x[ae]=t,Ie(x),c=x;break e;case"link":var _=O2("link","href",h).get(c+(s.href||""));if(_){for(var T=0;T<_.length;T++)if(x=_[T],x.getAttribute("href")===(s.href==null||s.href===""?null:s.href)&&x.getAttribute("rel")===(s.rel==null?null:s.rel)&&x.getAttribute("title")===(s.title==null?null:s.title)&&x.getAttribute("crossorigin")===(s.crossOrigin==null?null:s.crossOrigin)){_.splice(T,1);break t}}x=h.createElement(c),yn(x,c,s),h.head.appendChild(x);break;case"meta":if(_=O2("meta","content",h).get(c+(s.content||""))){for(T=0;T<_.length;T++)if(x=_[T],x.getAttribute("content")===(s.content==null?null:""+s.content)&&x.getAttribute("name")===(s.name==null?null:s.name)&&x.getAttribute("property")===(s.property==null?null:s.property)&&x.getAttribute("http-equiv")===(s.httpEquiv==null?null:s.httpEquiv)&&x.getAttribute("charset")===(s.charSet==null?null:s.charSet)){_.splice(T,1);break t}}x=h.createElement(c),yn(x,c,s),h.head.appendChild(x);break;default:throw Error(o(468,c))}x[ae]=t,Ie(x),c=x}t.stateNode=c}else N2(h,t.type,t.stateNode);else t.stateNode=z2(h,c,t.memoizedProps);else x!==c?(x===null?s.stateNode!==null&&(s=s.stateNode,s.parentNode.removeChild(s)):x.count--,c===null?N2(h,t.type,t.stateNode):z2(h,c,t.memoizedProps)):c===null&&t.stateNode!==null&&vg(t,t.memoizedProps,s.memoizedProps)}break;case 27:vi(i,t),yi(t),c&512&&(Lt||s===null||Mr(s,s.return)),s!==null&&c&4&&vg(t,t.memoizedProps,s.memoizedProps);break;case 5:if(vi(i,t),yi(t),c&512&&(Lt||s===null||Mr(s,s.return)),t.flags&32){h=t.stateNode;try{Bs(h,"")}catch(q){at(t,t.return,q)}}c&4&&t.stateNode!=null&&(h=t.memoizedProps,vg(t,h,s!==null?s.memoizedProps:h)),c&1024&&(wg=!0);break;case 6:if(vi(i,t),yi(t),c&4){if(t.stateNode===null)throw Error(o(162));c=t.memoizedProps,s=t.stateNode;try{s.nodeValue=c}catch(q){at(t,t.return,q)}}break;case 3:if(Uf=null,h=xr,xr=Nf(i.containerInfo),vi(i,t),xr=h,yi(t),c&4&&s!==null&&s.memoizedState.isDehydrated)try{su(i.containerInfo)}catch(q){at(t,t.return,q)}wg&&(wg=!1,Vw(t));break;case 4:c=xr,xr=Nf(t.stateNode.containerInfo),vi(i,t),yi(t),xr=c;break;case 12:vi(i,t),yi(t);break;case 13:vi(i,t),yi(t),t.child.flags&8192&&t.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(Cg=K()),c&4&&(c=t.updateQueue,c!==null&&(t.updateQueue=null,_g(t,c)));break;case 22:h=t.memoizedState!==null;var z=s!==null&&s.memoizedState!==null,H=yo,Q=Lt;if(yo=H||h,Lt=Q||z,vi(i,t),Lt=Q,yo=H,yi(t),c&8192)e:for(i=t.stateNode,i._visibility=h?i._visibility&-2:i._visibility|1,h&&(s===null||z||yo||Lt||Za(t)),s=null,i=t;;){if(i.tag===5||i.tag===26){if(s===null){z=s=i;try{if(x=z.stateNode,h)_=x.style,typeof _.setProperty=="function"?_.setProperty("display","none","important"):_.display="none";else{T=z.stateNode;var ee=z.memoizedProps.style,G=ee!=null&&ee.hasOwnProperty("display")?ee.display:null;T.style.display=G==null||typeof G=="boolean"?"":(""+G).trim()}}catch(q){at(z,z.return,q)}}}else if(i.tag===6){if(s===null){z=i;try{z.stateNode.nodeValue=h?"":z.memoizedProps}catch(q){at(z,z.return,q)}}}else if((i.tag!==22&&i.tag!==23||i.memoizedState===null||i===t)&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break e;for(;i.sibling===null;){if(i.return===null||i.return===t)break e;s===i&&(s=null),i=i.return}s===i&&(s=null),i.sibling.return=i.return,i=i.sibling}c&4&&(c=t.updateQueue,c!==null&&(s=c.retryQueue,s!==null&&(c.retryQueue=null,_g(t,s))));break;case 19:vi(i,t),yi(t),c&4&&(c=t.updateQueue,c!==null&&(t.updateQueue=null,_g(t,c)));break;case 30:break;case 21:break;default:vi(i,t),yi(t)}}function yi(t){var i=t.flags;if(i&2){try{for(var s,c=t.return;c!==null;){if(zw(c)){s=c;break}c=c.return}if(s==null)throw Error(o(160));switch(s.tag){case 27:var h=s.stateNode,x=yg(t);_f(t,x,h);break;case 5:var _=s.stateNode;s.flags&32&&(Bs(_,""),s.flags&=-33);var T=yg(t);_f(t,T,_);break;case 3:case 4:var z=s.stateNode.containerInfo,H=yg(t);bg(t,H,z);break;default:throw Error(o(161))}}catch(Q){at(t,t.return,Q)}t.flags&=-3}i&4096&&(t.flags&=-4097)}function Vw(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var i=t;Vw(i),i.tag===5&&i.flags&1024&&i.stateNode.reset(),t=t.sibling}}function Qo(t,i){if(i.subtreeFlags&8772)for(i=i.child;i!==null;)Lw(t,i.alternate,i),i=i.sibling}function Za(t){for(t=t.child;t!==null;){var i=t;switch(i.tag){case 0:case 11:case 14:case 15:Zo(4,i,i.return),Za(i);break;case 1:Mr(i,i.return);var s=i.stateNode;typeof s.componentWillUnmount=="function"&&kw(i,i.return,s),Za(i);break;case 27:Jc(i.stateNode);case 26:case 5:Mr(i,i.return),Za(i);break;case 22:i.memoizedState===null&&Za(i);break;case 30:Za(i);break;default:Za(i)}t=t.sibling}}function Jo(t,i,s){for(s=s&&(i.subtreeFlags&8772)!==0,i=i.child;i!==null;){var c=i.alternate,h=t,x=i,_=x.flags;switch(x.tag){case 0:case 11:case 15:Jo(h,x,s),Hc(4,x);break;case 1:if(Jo(h,x,s),c=x,h=c.stateNode,typeof h.componentDidMount=="function")try{h.componentDidMount()}catch(H){at(c,c.return,H)}if(c=x,h=c.updateQueue,h!==null){var T=c.stateNode;try{var z=h.shared.hiddenCallbacks;if(z!==null)for(h.shared.hiddenCallbacks=null,h=0;h<z.length;h++)gb(z[h],T)}catch(H){at(c,c.return,H)}}s&&_&64&&Dw(x),Yc(x,x.return);break;case 27:Ow(x);case 26:case 5:Jo(h,x,s),s&&c===null&&_&4&&Rw(x),Yc(x,x.return);break;case 12:Jo(h,x,s);break;case 13:Jo(h,x,s),s&&_&4&&$w(h,x);break;case 22:x.memoizedState===null&&Jo(h,x,s),Yc(x,x.return);break;case 30:break;default:Jo(h,x,s)}i=i.sibling}}function Sg(t,i){var s=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(s=t.memoizedState.cachePool.pool),t=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(t=i.memoizedState.cachePool.pool),t!==s&&(t!=null&&t.refCount++,s!=null&&Mc(s))}function jg(t,i){t=null,i.alternate!==null&&(t=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==t&&(i.refCount++,t!=null&&Mc(t))}function Dr(t,i,s,c){if(i.subtreeFlags&10256)for(i=i.child;i!==null;)Fw(t,i,s,c),i=i.sibling}function Fw(t,i,s,c){var h=i.flags;switch(i.tag){case 0:case 11:case 15:Dr(t,i,s,c),h&2048&&Hc(9,i);break;case 1:Dr(t,i,s,c);break;case 3:Dr(t,i,s,c),h&2048&&(t=null,i.alternate!==null&&(t=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==t&&(i.refCount++,t!=null&&Mc(t)));break;case 12:if(h&2048){Dr(t,i,s,c),t=i.stateNode;try{var x=i.memoizedProps,_=x.id,T=x.onPostCommit;typeof T=="function"&&T(_,i.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(z){at(i,i.return,z)}}else Dr(t,i,s,c);break;case 13:Dr(t,i,s,c);break;case 23:break;case 22:x=i.stateNode,_=i.alternate,i.memoizedState!==null?x._visibility&2?Dr(t,i,s,c):Gc(t,i):x._visibility&2?Dr(t,i,s,c):(x._visibility|=2,il(t,i,s,c,(i.subtreeFlags&10256)!==0)),h&2048&&Sg(_,i);break;case 24:Dr(t,i,s,c),h&2048&&jg(i.alternate,i);break;default:Dr(t,i,s,c)}}function il(t,i,s,c,h){for(h=h&&(i.subtreeFlags&10256)!==0,i=i.child;i!==null;){var x=t,_=i,T=s,z=c,H=_.flags;switch(_.tag){case 0:case 11:case 15:il(x,_,T,z,h),Hc(8,_);break;case 23:break;case 22:var Q=_.stateNode;_.memoizedState!==null?Q._visibility&2?il(x,_,T,z,h):Gc(x,_):(Q._visibility|=2,il(x,_,T,z,h)),h&&H&2048&&Sg(_.alternate,_);break;case 24:il(x,_,T,z,h),h&&H&2048&&jg(_.alternate,_);break;default:il(x,_,T,z,h)}i=i.sibling}}function Gc(t,i){if(i.subtreeFlags&10256)for(i=i.child;i!==null;){var s=t,c=i,h=c.flags;switch(c.tag){case 22:Gc(s,c),h&2048&&Sg(c.alternate,c);break;case 24:Gc(s,c),h&2048&&jg(c.alternate,c);break;default:Gc(s,c)}i=i.sibling}}var Ic=8192;function rl(t){if(t.subtreeFlags&Ic)for(t=t.child;t!==null;)Hw(t),t=t.sibling}function Hw(t){switch(t.tag){case 26:rl(t),t.flags&Ic&&t.memoizedState!==null&&ZD(xr,t.memoizedState,t.memoizedProps);break;case 5:rl(t);break;case 3:case 4:var i=xr;xr=Nf(t.stateNode.containerInfo),rl(t),xr=i;break;case 22:t.memoizedState===null&&(i=t.alternate,i!==null&&i.memoizedState!==null?(i=Ic,Ic=16777216,rl(t),Ic=i):rl(t));break;default:rl(t)}}function Yw(t){var i=t.alternate;if(i!==null&&(t=i.child,t!==null)){i.child=null;do i=t.sibling,t.sibling=null,t=i;while(t!==null)}}function qc(t){var i=t.deletions;if((t.flags&16)!==0){if(i!==null)for(var s=0;s<i.length;s++){var c=i[s];an=c,Iw(c,t)}Yw(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Gw(t),t=t.sibling}function Gw(t){switch(t.tag){case 0:case 11:case 15:qc(t),t.flags&2048&&Zo(9,t,t.return);break;case 3:qc(t);break;case 12:qc(t);break;case 22:var i=t.stateNode;t.memoizedState!==null&&i._visibility&2&&(t.return===null||t.return.tag!==13)?(i._visibility&=-3,Sf(t)):qc(t);break;default:qc(t)}}function Sf(t){var i=t.deletions;if((t.flags&16)!==0){if(i!==null)for(var s=0;s<i.length;s++){var c=i[s];an=c,Iw(c,t)}Yw(t)}for(t=t.child;t!==null;){switch(i=t,i.tag){case 0:case 11:case 15:Zo(8,i,i.return),Sf(i);break;case 22:s=i.stateNode,s._visibility&2&&(s._visibility&=-3,Sf(i));break;default:Sf(i)}t=t.sibling}}function Iw(t,i){for(;an!==null;){var s=an;switch(s.tag){case 0:case 11:case 15:Zo(8,s,i);break;case 23:case 22:if(s.memoizedState!==null&&s.memoizedState.cachePool!==null){var c=s.memoizedState.cachePool.pool;c!=null&&c.refCount++}break;case 24:Mc(s.memoizedState.cache)}if(c=s.child,c!==null)c.return=s,an=c;else e:for(s=t;an!==null;){c=an;var h=c.sibling,x=c.return;if(Uw(c),c===s){an=null;break e}if(h!==null){h.return=x,an=h;break e}an=x}}}var hD={getCacheForType:function(t){var i=An(Jt),s=i.data.get(t);return s===void 0&&(s=t(),i.data.set(t,s)),s}},mD=typeof WeakMap=="function"?WeakMap:Map,Je=0,ut=null,$e=null,Ye=0,et=0,bi=null,ea=!1,ol=!1,Ag=!1,wo=0,Dt=0,ta=0,Qa=0,Tg=0,Xi=0,al=0,Xc=null,ii=null,Eg=!1,Cg=0,jf=1/0,Af=null,na=null,vn=0,ia=null,sl=null,ll=0,Mg=0,Dg=null,qw=null,Wc=0,kg=null;function wi(){if((Je&2)!==0&&Ye!==0)return Ye&-Ye;if(V.T!==null){var t=Ws;return t!==0?t:Bg()}return Ae()}function Xw(){Xi===0&&(Xi=(Ye&536870912)===0||We?Ee():536870912);var t=qi.current;return t!==null&&(t.flags|=32),Xi}function _i(t,i,s){(t===ut&&(et===2||et===9)||t.cancelPendingCommit!==null)&&(cl(t,0),ra(t,Ye,Xi,!1)),pn(t,s),((Je&2)===0||t!==ut)&&(t===ut&&((Je&2)===0&&(Qa|=s),Dt===4&&ra(t,Ye,Xi,!1)),kr(t))}function Ww(t,i,s){if((Je&6)!==0)throw Error(o(327));var c=!s&&(i&124)===0&&(i&t.expiredLanes)===0||Jn(t,i),h=c?xD(t,i):Og(t,i,!0),x=c;do{if(h===0){ol&&!c&&ra(t,i,0,!1);break}else{if(s=t.current.alternate,x&&!pD(s)){h=Og(t,i,!1),x=!1;continue}if(h===2){if(x=i,t.errorRecoveryDisabledLanes&x)var _=0;else _=t.pendingLanes&-536870913,_=_!==0?_:_&536870912?536870912:0;if(_!==0){i=_;e:{var T=t;h=Xc;var z=T.current.memoizedState.isDehydrated;if(z&&(cl(T,_).flags|=256),_=Og(T,_,!1),_!==2){if(Ag&&!z){T.errorRecoveryDisabledLanes|=x,Qa|=x,h=4;break e}x=ii,ii=h,x!==null&&(ii===null?ii=x:ii.push.apply(ii,x))}h=_}if(x=!1,h!==2)continue}}if(h===1){cl(t,0),ra(t,i,0,!0);break}e:{switch(c=t,x=h,x){case 0:case 1:throw Error(o(345));case 4:if((i&4194048)!==i)break;case 6:ra(c,i,Xi,!ea);break e;case 2:ii=null;break;case 3:case 5:break;default:throw Error(o(329))}if((i&62914560)===i&&(h=Cg+300-K(),10<h)){if(ra(c,i,Xi,!ea),pr(c,0,!0)!==0)break e;c.timeoutHandle=j2(Kw.bind(null,c,s,ii,Af,Eg,i,Xi,Qa,al,ea,x,2,-0,0),h);break e}Kw(c,s,ii,Af,Eg,i,Xi,Qa,al,ea,x,0,-0,0)}}break}while(!0);kr(t)}function Kw(t,i,s,c,h,x,_,T,z,H,Q,ee,G,q){if(t.timeoutHandle=-1,ee=i.subtreeFlags,(ee&8192||(ee&16785408)===16785408)&&(nu={stylesheets:null,count:0,unsuspend:KD},Hw(i),ee=QD(),ee!==null)){t.cancelPendingCommit=ee(i2.bind(null,t,i,x,s,c,h,_,T,z,Q,1,G,q)),ra(t,x,_,!H);return}i2(t,i,x,s,c,h,_,T,z)}function pD(t){for(var i=t;;){var s=i.tag;if((s===0||s===11||s===15)&&i.flags&16384&&(s=i.updateQueue,s!==null&&(s=s.stores,s!==null)))for(var c=0;c<s.length;c++){var h=s[c],x=h.getSnapshot;h=h.value;try{if(!gi(x(),h))return!1}catch{return!1}}if(s=i.child,i.subtreeFlags&16384&&s!==null)s.return=i,i=s;else{if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function ra(t,i,s,c){i&=~Tg,i&=~Qa,t.suspendedLanes|=i,t.pingedLanes&=~i,c&&(t.warmLanes|=i),c=t.expirationTimes;for(var h=i;0<h;){var x=31-lt(h),_=1<<x;c[x]=-1,h&=~_}s!==0&&Tr(t,s,i)}function Tf(){return(Je&6)===0?(Kc(0),!1):!0}function Rg(){if($e!==null){if(et===0)var t=$e.return;else t=$e,ho=Ia=null,Wp(t),tl=null,Pc=0,t=$e;for(;t!==null;)Mw(t.alternate,t),t=t.return;$e=null}}function cl(t,i){var s=t.timeoutHandle;s!==-1&&(t.timeoutHandle=-1,zD(s)),s=t.cancelPendingCommit,s!==null&&(t.cancelPendingCommit=null,s()),Rg(),ut=t,$e=s=co(t.current,null),Ye=i,et=0,bi=null,ea=!1,ol=Jn(t,i),Ag=!1,al=Xi=Tg=Qa=ta=Dt=0,ii=Xc=null,Eg=!1,(i&8)!==0&&(i|=i&32);var c=t.entangledLanes;if(c!==0)for(t=t.entanglements,c&=i;0<c;){var h=31-lt(c),x=1<<h;i|=t[h],c&=~x}return wo=i,qd(),s}function Zw(t,i){ke=null,V.H=hf,i===kc||i===nf?(i=mb(),et=3):i===db?(i=mb(),et=4):et=i===pw?8:i!==null&&typeof i=="object"&&typeof i.then=="function"?6:1,bi=i,$e===null&&(Dt=1,vf(t,Hi(i,t.current)))}function Qw(){var t=V.H;return V.H=hf,t===null?hf:t}function Jw(){var t=V.A;return V.A=hD,t}function zg(){Dt=4,ea||(Ye&4194048)!==Ye&&qi.current!==null||(ol=!0),(ta&134217727)===0&&(Qa&134217727)===0||ut===null||ra(ut,Ye,Xi,!1)}function Og(t,i,s){var c=Je;Je|=2;var h=Qw(),x=Jw();(ut!==t||Ye!==i)&&(Af=null,cl(t,i)),i=!1;var _=Dt;e:do try{if(et!==0&&$e!==null){var T=$e,z=bi;switch(et){case 8:Rg(),_=6;break e;case 3:case 2:case 9:case 6:qi.current===null&&(i=!0);var H=et;if(et=0,bi=null,ul(t,T,z,H),s&&ol){_=0;break e}break;default:H=et,et=0,bi=null,ul(t,T,z,H)}}gD(),_=Dt;break}catch(Q){Zw(t,Q)}while(!0);return i&&t.shellSuspendCounter++,ho=Ia=null,Je=c,V.H=h,V.A=x,$e===null&&(ut=null,Ye=0,qd()),_}function gD(){for(;$e!==null;)e2($e)}function xD(t,i){var s=Je;Je|=2;var c=Qw(),h=Jw();ut!==t||Ye!==i?(Af=null,jf=K()+500,cl(t,i)):ol=Jn(t,i);e:do try{if(et!==0&&$e!==null){i=$e;var x=bi;t:switch(et){case 1:et=0,bi=null,ul(t,i,x,1);break;case 2:case 9:if(fb(x)){et=0,bi=null,t2(i);break}i=function(){et!==2&&et!==9||ut!==t||(et=7),kr(t)},x.then(i,i);break e;case 3:et=7;break e;case 4:et=5;break e;case 7:fb(x)?(et=0,bi=null,t2(i)):(et=0,bi=null,ul(t,i,x,7));break;case 5:var _=null;switch($e.tag){case 26:_=$e.memoizedState;case 5:case 27:var T=$e;if(!_||L2(_)){et=0,bi=null;var z=T.sibling;if(z!==null)$e=z;else{var H=T.return;H!==null?($e=H,Ef(H)):$e=null}break t}}et=0,bi=null,ul(t,i,x,5);break;case 6:et=0,bi=null,ul(t,i,x,6);break;case 8:Rg(),Dt=6;break e;default:throw Error(o(462))}}vD();break}catch(Q){Zw(t,Q)}while(!0);return ho=Ia=null,V.H=c,V.A=h,Je=s,$e!==null?0:(ut=null,Ye=0,qd(),Dt)}function vD(){for(;$e!==null&&!jn();)e2($e)}function e2(t){var i=Ew(t.alternate,t,wo);t.memoizedProps=t.pendingProps,i===null?Ef(t):$e=i}function t2(t){var i=t,s=i.alternate;switch(i.tag){case 15:case 0:i=ww(s,i,i.pendingProps,i.type,void 0,Ye);break;case 11:i=ww(s,i,i.pendingProps,i.type.render,i.ref,Ye);break;case 5:Wp(i);default:Mw(s,i),i=$e=nb(i,wo),i=Ew(s,i,wo)}t.memoizedProps=t.pendingProps,i===null?Ef(t):$e=i}function ul(t,i,s,c){ho=Ia=null,Wp(i),tl=null,Pc=0;var h=i.return;try{if(sD(t,h,i,s,Ye)){Dt=1,vf(t,Hi(s,t.current)),$e=null;return}}catch(x){if(h!==null)throw $e=h,x;Dt=1,vf(t,Hi(s,t.current)),$e=null;return}i.flags&32768?(We||c===1?t=!0:ol||(Ye&536870912)!==0?t=!1:(ea=t=!0,(c===2||c===9||c===3||c===6)&&(c=qi.current,c!==null&&c.tag===13&&(c.flags|=16384))),n2(i,t)):Ef(i)}function Ef(t){var i=t;do{if((i.flags&32768)!==0){n2(i,ea);return}t=i.return;var s=cD(i.alternate,i,wo);if(s!==null){$e=s;return}if(i=i.sibling,i!==null){$e=i;return}$e=i=t}while(i!==null);Dt===0&&(Dt=5)}function n2(t,i){do{var s=uD(t.alternate,t);if(s!==null){s.flags&=32767,$e=s;return}if(s=t.return,s!==null&&(s.flags|=32768,s.subtreeFlags=0,s.deletions=null),!i&&(t=t.sibling,t!==null)){$e=t;return}$e=t=s}while(t!==null);Dt=6,$e=null}function i2(t,i,s,c,h,x,_,T,z){t.cancelPendingCommit=null;do Cf();while(vn!==0);if((Je&6)!==0)throw Error(o(327));if(i!==null){if(i===t.current)throw Error(o(177));if(x=i.lanes|i.childLanes,x|=jp,fi(t,s,x,_,T,z),t===ut&&($e=ut=null,Ye=0),sl=i,ia=t,ll=s,Mg=x,Dg=h,qw=c,(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,_D(ot,function(){return l2(),null})):(t.callbackNode=null,t.callbackPriority=0),c=(i.flags&13878)!==0,(i.subtreeFlags&13878)!==0||c){c=V.T,V.T=null,h=I.p,I.p=2,_=Je,Je|=4;try{dD(t,i,s)}finally{Je=_,I.p=h,V.T=c}}vn=1,r2(),o2(),a2()}}function r2(){if(vn===1){vn=0;var t=ia,i=sl,s=(i.flags&13878)!==0;if((i.subtreeFlags&13878)!==0||s){s=V.T,V.T=null;var c=I.p;I.p=2;var h=Je;Je|=4;try{Pw(i,t);var x=Ig,_=I1(t.containerInfo),T=x.focusedElem,z=x.selectionRange;if(_!==T&&T&&T.ownerDocument&&G1(T.ownerDocument.documentElement,T)){if(z!==null&&yp(T)){var H=z.start,Q=z.end;if(Q===void 0&&(Q=H),"selectionStart"in T)T.selectionStart=H,T.selectionEnd=Math.min(Q,T.value.length);else{var ee=T.ownerDocument||document,G=ee&&ee.defaultView||window;if(G.getSelection){var q=G.getSelection(),be=T.textContent.length,ve=Math.min(z.start,be),it=z.end===void 0?ve:Math.min(z.end,be);!q.extend&&ve>it&&(_=it,it=ve,ve=_);var $=Y1(T,ve),L=Y1(T,it);if($&&L&&(q.rangeCount!==1||q.anchorNode!==$.node||q.anchorOffset!==$.offset||q.focusNode!==L.node||q.focusOffset!==L.offset)){var F=ee.createRange();F.setStart($.node,$.offset),q.removeAllRanges(),ve>it?(q.addRange(F),q.extend(L.node,L.offset)):(F.setEnd(L.node,L.offset),q.addRange(F))}}}}for(ee=[],q=T;q=q.parentNode;)q.nodeType===1&&ee.push({element:q,left:q.scrollLeft,top:q.scrollTop});for(typeof T.focus=="function"&&T.focus(),T=0;T<ee.length;T++){var J=ee[T];J.element.scrollLeft=J.left,J.element.scrollTop=J.top}}Pf=!!Gg,Ig=Gg=null}finally{Je=h,I.p=c,V.T=s}}t.current=i,vn=2}}function o2(){if(vn===2){vn=0;var t=ia,i=sl,s=(i.flags&8772)!==0;if((i.subtreeFlags&8772)!==0||s){s=V.T,V.T=null;var c=I.p;I.p=2;var h=Je;Je|=4;try{Lw(t,i.alternate,i)}finally{Je=h,I.p=c,V.T=s}}vn=3}}function a2(){if(vn===4||vn===3){vn=0,On();var t=ia,i=sl,s=ll,c=qw;(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?vn=5:(vn=0,sl=ia=null,s2(t,t.pendingLanes));var h=t.pendingLanes;if(h===0&&(na=null),oo(s),i=i.stateNode,Ve&&typeof Ve.onCommitFiberRoot=="function")try{Ve.onCommitFiberRoot(Kn,i,void 0,(i.current.flags&128)===128)}catch{}if(c!==null){i=V.T,h=I.p,I.p=2,V.T=null;try{for(var x=t.onRecoverableError,_=0;_<c.length;_++){var T=c[_];x(T.value,{componentStack:T.stack})}}finally{V.T=i,I.p=h}}(ll&3)!==0&&Cf(),kr(t),h=t.pendingLanes,(s&4194090)!==0&&(h&42)!==0?t===kg?Wc++:(Wc=0,kg=t):Wc=0,Kc(0)}}function s2(t,i){(t.pooledCacheLanes&=i)===0&&(i=t.pooledCache,i!=null&&(t.pooledCache=null,Mc(i)))}function Cf(t){return r2(),o2(),a2(),l2()}function l2(){if(vn!==5)return!1;var t=ia,i=Mg;Mg=0;var s=oo(ll),c=V.T,h=I.p;try{I.p=32>s?32:s,V.T=null,s=Dg,Dg=null;var x=ia,_=ll;if(vn=0,sl=ia=null,ll=0,(Je&6)!==0)throw Error(o(331));var T=Je;if(Je|=4,Gw(x.current),Fw(x,x.current,_,s),Je=T,Kc(0,!1),Ve&&typeof Ve.onPostCommitFiberRoot=="function")try{Ve.onPostCommitFiberRoot(Kn,x)}catch{}return!0}finally{I.p=h,V.T=c,s2(t,i)}}function c2(t,i,s){i=Hi(s,i),i=cg(t.stateNode,i,2),t=qo(t,i,2),t!==null&&(pn(t,2),kr(t))}function at(t,i,s){if(t.tag===3)c2(t,t,s);else for(;i!==null;){if(i.tag===3){c2(i,t,s);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(na===null||!na.has(c))){t=Hi(s,t),s=hw(2),c=qo(i,s,2),c!==null&&(mw(s,c,i,t),pn(c,2),kr(c));break}}i=i.return}}function Ng(t,i,s){var c=t.pingCache;if(c===null){c=t.pingCache=new mD;var h=new Set;c.set(i,h)}else h=c.get(i),h===void 0&&(h=new Set,c.set(i,h));h.has(s)||(Ag=!0,h.add(s),t=yD.bind(null,t,i,s),i.then(t,t))}function yD(t,i,s){var c=t.pingCache;c!==null&&c.delete(i),t.pingedLanes|=t.suspendedLanes&s,t.warmLanes&=~s,ut===t&&(Ye&s)===s&&(Dt===4||Dt===3&&(Ye&62914560)===Ye&&300>K()-Cg?(Je&2)===0&&cl(t,0):Tg|=s,al===Ye&&(al=0)),kr(t)}function u2(t,i){i===0&&(i=Ar()),t=Gs(t,i),t!==null&&(pn(t,i),kr(t))}function bD(t){var i=t.memoizedState,s=0;i!==null&&(s=i.retryLane),u2(t,s)}function wD(t,i){var s=0;switch(t.tag){case 13:var c=t.stateNode,h=t.memoizedState;h!==null&&(s=h.retryLane);break;case 19:c=t.stateNode;break;case 22:c=t.stateNode._retryCache;break;default:throw Error(o(314))}c!==null&&c.delete(i),u2(t,s)}function _D(t,i){return Ue(t,i)}var Mf=null,dl=null,Lg=!1,Df=!1,Ug=!1,Ja=0;function kr(t){t!==dl&&t.next===null&&(dl===null?Mf=dl=t:dl=dl.next=t),Df=!0,Lg||(Lg=!0,jD())}function Kc(t,i){if(!Ug&&Df){Ug=!0;do for(var s=!1,c=Mf;c!==null;){if(t!==0){var h=c.pendingLanes;if(h===0)var x=0;else{var _=c.suspendedLanes,T=c.pingedLanes;x=(1<<31-lt(42|t)+1)-1,x&=h&~(_&~T),x=x&201326741?x&201326741|1:x?x|2:0}x!==0&&(s=!0,m2(c,x))}else x=Ye,x=pr(c,c===ut?x:0,c.cancelPendingCommit!==null||c.timeoutHandle!==-1),(x&3)===0||Jn(c,x)||(s=!0,m2(c,x));c=c.next}while(s);Ug=!1}}function SD(){d2()}function d2(){Df=Lg=!1;var t=0;Ja!==0&&(RD()&&(t=Ja),Ja=0);for(var i=K(),s=null,c=Mf;c!==null;){var h=c.next,x=f2(c,i);x===0?(c.next=null,s===null?Mf=h:s.next=h,h===null&&(dl=s)):(s=c,(t!==0||(x&3)!==0)&&(Df=!0)),c=h}Kc(t)}function f2(t,i){for(var s=t.suspendedLanes,c=t.pingedLanes,h=t.expirationTimes,x=t.pendingLanes&-62914561;0<x;){var _=31-lt(x),T=1<<_,z=h[_];z===-1?((T&s)===0||(T&c)!==0)&&(h[_]=io(T,i)):z<=i&&(t.expiredLanes|=T),x&=~T}if(i=ut,s=Ye,s=pr(t,t===i?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),c=t.callbackNode,s===0||t===i&&(et===2||et===9)||t.cancelPendingCommit!==null)return c!==null&&c!==null&&ht(c),t.callbackNode=null,t.callbackPriority=0;if((s&3)===0||Jn(t,s)){if(i=s&-s,i===t.callbackPriority)return i;switch(c!==null&&ht(c),oo(s)){case 2:case 8:s=dr;break;case 32:s=ot;break;case 268435456:s=hr;break;default:s=ot}return c=h2.bind(null,t),s=Ue(s,c),t.callbackPriority=i,t.callbackNode=s,i}return c!==null&&c!==null&&ht(c),t.callbackPriority=2,t.callbackNode=null,2}function h2(t,i){if(vn!==0&&vn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var s=t.callbackNode;if(Cf()&&t.callbackNode!==s)return null;var c=Ye;return c=pr(t,t===ut?c:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),c===0?null:(Ww(t,c,i),f2(t,K()),t.callbackNode!=null&&t.callbackNode===s?h2.bind(null,t):null)}function m2(t,i){if(Cf())return null;Ww(t,i,!0)}function jD(){OD(function(){(Je&6)!==0?Ue(Ui,SD):d2()})}function Bg(){return Ja===0&&(Ja=Ee()),Ja}function p2(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Pd(""+t)}function g2(t,i){var s=i.ownerDocument.createElement("input");return s.name=i.name,s.value=i.value,t.id&&s.setAttribute("form",t.id),i.parentNode.insertBefore(s,i),t=new FormData(t),s.parentNode.removeChild(s),t}function AD(t,i,s,c,h){if(i==="submit"&&s&&s.stateNode===h){var x=p2((h[me]||null).action),_=c.submitter;_&&(i=(i=_[me]||null)?p2(i.formAction):_.getAttribute("formAction"),i!==null&&(x=i,_=null));var T=new Yd("action","action",null,c,h);t.push({event:T,listeners:[{instance:null,listener:function(){if(c.defaultPrevented){if(Ja!==0){var z=_?g2(h,_):new FormData(h);rg(s,{pending:!0,data:z,method:h.method,action:x},null,z)}}else typeof x=="function"&&(T.preventDefault(),z=_?g2(h,_):new FormData(h),rg(s,{pending:!0,data:z,method:h.method,action:x},x,z))},currentTarget:h}]})}}for(var $g=0;$g<Sp.length;$g++){var Pg=Sp[$g],TD=Pg.toLowerCase(),ED=Pg[0].toUpperCase()+Pg.slice(1);gr(TD,"on"+ED)}gr(W1,"onAnimationEnd"),gr(K1,"onAnimationIteration"),gr(Z1,"onAnimationStart"),gr("dblclick","onDoubleClick"),gr("focusin","onFocus"),gr("focusout","onBlur"),gr(YM,"onTransitionRun"),gr(GM,"onTransitionStart"),gr(IM,"onTransitionCancel"),gr(Q1,"onTransitionEnd"),wt("onMouseEnter",["mouseout","mouseover"]),wt("onMouseLeave",["mouseout","mouseover"]),wt("onPointerEnter",["pointerout","pointerover"]),wt("onPointerLeave",["pointerout","pointerover"]),mt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),mt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),mt("onBeforeInput",["compositionend","keypress","textInput","paste"]),mt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),mt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),mt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Zc="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),CD=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Zc));function x2(t,i){i=(i&4)!==0;for(var s=0;s<t.length;s++){var c=t[s],h=c.event;c=c.listeners;e:{var x=void 0;if(i)for(var _=c.length-1;0<=_;_--){var T=c[_],z=T.instance,H=T.currentTarget;if(T=T.listener,z!==x&&h.isPropagationStopped())break e;x=T,h.currentTarget=H;try{x(h)}catch(Q){xf(Q)}h.currentTarget=null,x=z}else for(_=0;_<c.length;_++){if(T=c[_],z=T.instance,H=T.currentTarget,T=T.listener,z!==x&&h.isPropagationStopped())break e;x=T,h.currentTarget=H;try{x(h)}catch(Q){xf(Q)}h.currentTarget=null,x=z}}}}function Pe(t,i){var s=i[Se];s===void 0&&(s=i[Se]=new Set);var c=t+"__bubble";s.has(c)||(v2(i,t,2,!1),s.add(c))}function Vg(t,i,s){var c=0;i&&(c|=4),v2(s,t,c,i)}var kf="_reactListening"+Math.random().toString(36).slice(2);function Fg(t){if(!t[kf]){t[kf]=!0,mi.forEach(function(s){s!=="selectionchange"&&(CD.has(s)||Vg(s,!1,t),Vg(s,!0,t))});var i=t.nodeType===9?t:t.ownerDocument;i===null||i[kf]||(i[kf]=!0,Vg("selectionchange",!1,i))}}function v2(t,i,s,c){switch(F2(i)){case 2:var h=t3;break;case 8:h=n3;break;default:h=n0}s=h.bind(null,i,s,t),h=void 0,!up||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(h=!0),c?h!==void 0?t.addEventListener(i,s,{capture:!0,passive:h}):t.addEventListener(i,s,!0):h!==void 0?t.addEventListener(i,s,{passive:h}):t.addEventListener(i,s,!1)}function Hg(t,i,s,c,h){var x=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var _=c.tag;if(_===3||_===4){var T=c.stateNode.containerInfo;if(T===h)break;if(_===4)for(_=c.return;_!==null;){var z=_.tag;if((z===3||z===4)&&_.stateNode.containerInfo===h)return;_=_.return}for(;T!==null;){if(_=Xe(T),_===null)return;if(z=_.tag,z===5||z===6||z===26||z===27){c=x=_;continue e}T=T.parentNode}}c=c.return}A1(function(){var H=x,Q=lp(s),ee=[];e:{var G=J1.get(t);if(G!==void 0){var q=Yd,be=t;switch(t){case"keypress":if(Fd(s)===0)break e;case"keydown":case"keyup":q=_M;break;case"focusin":be="focus",q=mp;break;case"focusout":be="blur",q=mp;break;case"beforeblur":case"afterblur":q=mp;break;case"click":if(s.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":q=C1;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":q=uM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":q=AM;break;case W1:case K1:case Z1:q=hM;break;case Q1:q=EM;break;case"scroll":case"scrollend":q=lM;break;case"wheel":q=MM;break;case"copy":case"cut":case"paste":q=pM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":q=D1;break;case"toggle":case"beforetoggle":q=kM}var ve=(i&4)!==0,it=!ve&&(t==="scroll"||t==="scrollend"),$=ve?G!==null?G+"Capture":null:G;ve=[];for(var L=H,F;L!==null;){var J=L;if(F=J.stateNode,J=J.tag,J!==5&&J!==26&&J!==27||F===null||$===null||(J=gc(L,$),J!=null&&ve.push(Qc(L,J,F))),it)break;L=L.return}0<ve.length&&(G=new q(G,be,null,s,Q),ee.push({event:G,listeners:ve}))}}if((i&7)===0){e:{if(G=t==="mouseover"||t==="pointerover",q=t==="mouseout"||t==="pointerout",G&&s!==sp&&(be=s.relatedTarget||s.fromElement)&&(Xe(be)||be[he]))break e;if((q||G)&&(G=Q.window===Q?Q:(G=Q.ownerDocument)?G.defaultView||G.parentWindow:window,q?(be=s.relatedTarget||s.toElement,q=H,be=be?Xe(be):null,be!==null&&(it=l(be),ve=be.tag,be!==it||ve!==5&&ve!==27&&ve!==6)&&(be=null)):(q=null,be=H),q!==be)){if(ve=C1,J="onMouseLeave",$="onMouseEnter",L="mouse",(t==="pointerout"||t==="pointerover")&&(ve=D1,J="onPointerLeave",$="onPointerEnter",L="pointer"),it=q==null?G:gn(q),F=be==null?G:gn(be),G=new ve(J,L+"leave",q,s,Q),G.target=it,G.relatedTarget=F,J=null,Xe(Q)===H&&(ve=new ve($,L+"enter",be,s,Q),ve.target=F,ve.relatedTarget=it,J=ve),it=J,q&&be)t:{for(ve=q,$=be,L=0,F=ve;F;F=fl(F))L++;for(F=0,J=$;J;J=fl(J))F++;for(;0<L-F;)ve=fl(ve),L--;for(;0<F-L;)$=fl($),F--;for(;L--;){if(ve===$||$!==null&&ve===$.alternate)break t;ve=fl(ve),$=fl($)}ve=null}else ve=null;q!==null&&y2(ee,G,q,ve,!1),be!==null&&it!==null&&y2(ee,it,be,ve,!0)}}e:{if(G=H?gn(H):window,q=G.nodeName&&G.nodeName.toLowerCase(),q==="select"||q==="input"&&G.type==="file")var fe=B1;else if(L1(G))if($1)fe=VM;else{fe=$M;var ze=BM}else q=G.nodeName,!q||q.toLowerCase()!=="input"||G.type!=="checkbox"&&G.type!=="radio"?H&&ap(H.elementType)&&(fe=B1):fe=PM;if(fe&&(fe=fe(t,H))){U1(ee,fe,s,Q);break e}ze&&ze(t,G,H),t==="focusout"&&H&&G.type==="number"&&H.memoizedProps.value!=null&&op(G,"number",G.value)}switch(ze=H?gn(H):window,t){case"focusin":(L1(ze)||ze.contentEditable==="true")&&(Fs=ze,bp=H,jc=null);break;case"focusout":jc=bp=Fs=null;break;case"mousedown":wp=!0;break;case"contextmenu":case"mouseup":case"dragend":wp=!1,q1(ee,s,Q);break;case"selectionchange":if(HM)break;case"keydown":case"keyup":q1(ee,s,Q)}var pe;if(gp)e:{switch(t){case"compositionstart":var ye="onCompositionStart";break e;case"compositionend":ye="onCompositionEnd";break e;case"compositionupdate":ye="onCompositionUpdate";break e}ye=void 0}else Vs?O1(t,s)&&(ye="onCompositionEnd"):t==="keydown"&&s.keyCode===229&&(ye="onCompositionStart");ye&&(k1&&s.locale!=="ko"&&(Vs||ye!=="onCompositionStart"?ye==="onCompositionEnd"&&Vs&&(pe=T1()):(Ho=Q,dp="value"in Ho?Ho.value:Ho.textContent,Vs=!0)),ze=Rf(H,ye),0<ze.length&&(ye=new M1(ye,t,null,s,Q),ee.push({event:ye,listeners:ze}),pe?ye.data=pe:(pe=N1(s),pe!==null&&(ye.data=pe)))),(pe=zM?OM(t,s):NM(t,s))&&(ye=Rf(H,"onBeforeInput"),0<ye.length&&(ze=new M1("onBeforeInput","beforeinput",null,s,Q),ee.push({event:ze,listeners:ye}),ze.data=pe)),AD(ee,t,H,s,Q)}x2(ee,i)})}function Qc(t,i,s){return{instance:t,listener:i,currentTarget:s}}function Rf(t,i){for(var s=i+"Capture",c=[];t!==null;){var h=t,x=h.stateNode;if(h=h.tag,h!==5&&h!==26&&h!==27||x===null||(h=gc(t,s),h!=null&&c.unshift(Qc(t,h,x)),h=gc(t,i),h!=null&&c.push(Qc(t,h,x))),t.tag===3)return c;t=t.return}return[]}function fl(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function y2(t,i,s,c,h){for(var x=i._reactName,_=[];s!==null&&s!==c;){var T=s,z=T.alternate,H=T.stateNode;if(T=T.tag,z!==null&&z===c)break;T!==5&&T!==26&&T!==27||H===null||(z=H,h?(H=gc(s,x),H!=null&&_.unshift(Qc(s,H,z))):h||(H=gc(s,x),H!=null&&_.push(Qc(s,H,z)))),s=s.return}_.length!==0&&t.push({event:i,listeners:_})}var MD=/\r\n?/g,DD=/\u0000|\uFFFD/g;function b2(t){return(typeof t=="string"?t:""+t).replace(MD,`
`).replace(DD,"")}function w2(t,i){return i=b2(i),b2(t)===i}function zf(){}function nt(t,i,s,c,h,x){switch(s){case"children":typeof c=="string"?i==="body"||i==="textarea"&&c===""||Bs(t,c):(typeof c=="number"||typeof c=="bigint")&&i!=="body"&&Bs(t,""+c);break;case"className":Vo(t,"class",c);break;case"tabIndex":Vo(t,"tabindex",c);break;case"dir":case"role":case"viewBox":case"width":case"height":Vo(t,s,c);break;case"style":S1(t,c,x);break;case"data":if(i!=="object"){Vo(t,"data",c);break}case"src":case"href":if(c===""&&(i!=="a"||s!=="href")){t.removeAttribute(s);break}if(c==null||typeof c=="function"||typeof c=="symbol"||typeof c=="boolean"){t.removeAttribute(s);break}c=Pd(""+c),t.setAttribute(s,c);break;case"action":case"formAction":if(typeof c=="function"){t.setAttribute(s,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof x=="function"&&(s==="formAction"?(i!=="input"&&nt(t,i,"name",h.name,h,null),nt(t,i,"formEncType",h.formEncType,h,null),nt(t,i,"formMethod",h.formMethod,h,null),nt(t,i,"formTarget",h.formTarget,h,null)):(nt(t,i,"encType",h.encType,h,null),nt(t,i,"method",h.method,h,null),nt(t,i,"target",h.target,h,null)));if(c==null||typeof c=="symbol"||typeof c=="boolean"){t.removeAttribute(s);break}c=Pd(""+c),t.setAttribute(s,c);break;case"onClick":c!=null&&(t.onclick=zf);break;case"onScroll":c!=null&&Pe("scroll",t);break;case"onScrollEnd":c!=null&&Pe("scrollend",t);break;case"dangerouslySetInnerHTML":if(c!=null){if(typeof c!="object"||!("__html"in c))throw Error(o(61));if(s=c.__html,s!=null){if(h.children!=null)throw Error(o(60));t.innerHTML=s}}break;case"multiple":t.multiple=c&&typeof c!="function"&&typeof c!="symbol";break;case"muted":t.muted=c&&typeof c!="function"&&typeof c!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(c==null||typeof c=="function"||typeof c=="boolean"||typeof c=="symbol"){t.removeAttribute("xlink:href");break}s=Pd(""+c),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",s);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":c!=null&&typeof c!="function"&&typeof c!="symbol"?t.setAttribute(s,""+c):t.removeAttribute(s);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":c&&typeof c!="function"&&typeof c!="symbol"?t.setAttribute(s,""):t.removeAttribute(s);break;case"capture":case"download":c===!0?t.setAttribute(s,""):c!==!1&&c!=null&&typeof c!="function"&&typeof c!="symbol"?t.setAttribute(s,c):t.removeAttribute(s);break;case"cols":case"rows":case"size":case"span":c!=null&&typeof c!="function"&&typeof c!="symbol"&&!isNaN(c)&&1<=c?t.setAttribute(s,c):t.removeAttribute(s);break;case"rowSpan":case"start":c==null||typeof c=="function"||typeof c=="symbol"||isNaN(c)?t.removeAttribute(s):t.setAttribute(s,c);break;case"popover":Pe("beforetoggle",t),Pe("toggle",t),Un(t,"popover",c);break;case"xlinkActuate":Bi(t,"http://www.w3.org/1999/xlink","xlink:actuate",c);break;case"xlinkArcrole":Bi(t,"http://www.w3.org/1999/xlink","xlink:arcrole",c);break;case"xlinkRole":Bi(t,"http://www.w3.org/1999/xlink","xlink:role",c);break;case"xlinkShow":Bi(t,"http://www.w3.org/1999/xlink","xlink:show",c);break;case"xlinkTitle":Bi(t,"http://www.w3.org/1999/xlink","xlink:title",c);break;case"xlinkType":Bi(t,"http://www.w3.org/1999/xlink","xlink:type",c);break;case"xmlBase":Bi(t,"http://www.w3.org/XML/1998/namespace","xml:base",c);break;case"xmlLang":Bi(t,"http://www.w3.org/XML/1998/namespace","xml:lang",c);break;case"xmlSpace":Bi(t,"http://www.w3.org/XML/1998/namespace","xml:space",c);break;case"is":Un(t,"is",c);break;case"innerText":case"textContent":break;default:(!(2<s.length)||s[0]!=="o"&&s[0]!=="O"||s[1]!=="n"&&s[1]!=="N")&&(s=aM.get(s)||s,Un(t,s,c))}}function Yg(t,i,s,c,h,x){switch(s){case"style":S1(t,c,x);break;case"dangerouslySetInnerHTML":if(c!=null){if(typeof c!="object"||!("__html"in c))throw Error(o(61));if(s=c.__html,s!=null){if(h.children!=null)throw Error(o(60));t.innerHTML=s}}break;case"children":typeof c=="string"?Bs(t,c):(typeof c=="number"||typeof c=="bigint")&&Bs(t,""+c);break;case"onScroll":c!=null&&Pe("scroll",t);break;case"onScrollEnd":c!=null&&Pe("scrollend",t);break;case"onClick":c!=null&&(t.onclick=zf);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Yt.hasOwnProperty(s))e:{if(s[0]==="o"&&s[1]==="n"&&(h=s.endsWith("Capture"),i=s.slice(2,h?s.length-7:void 0),x=t[me]||null,x=x!=null?x[s]:null,typeof x=="function"&&t.removeEventListener(i,x,h),typeof c=="function")){typeof x!="function"&&x!==null&&(s in t?t[s]=null:t.hasAttribute(s)&&t.removeAttribute(s)),t.addEventListener(i,c,h);break e}s in t?t[s]=c:c===!0?t.setAttribute(s,""):Un(t,s,c)}}}function yn(t,i,s){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Pe("error",t),Pe("load",t);var c=!1,h=!1,x;for(x in s)if(s.hasOwnProperty(x)){var _=s[x];if(_!=null)switch(x){case"src":c=!0;break;case"srcSet":h=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(o(137,i));default:nt(t,i,x,_,s,null)}}h&&nt(t,i,"srcSet",s.srcSet,s,null),c&&nt(t,i,"src",s.src,s,null);return;case"input":Pe("invalid",t);var T=x=_=h=null,z=null,H=null;for(c in s)if(s.hasOwnProperty(c)){var Q=s[c];if(Q!=null)switch(c){case"name":h=Q;break;case"type":_=Q;break;case"checked":z=Q;break;case"defaultChecked":H=Q;break;case"value":x=Q;break;case"defaultValue":T=Q;break;case"children":case"dangerouslySetInnerHTML":if(Q!=null)throw Error(o(137,i));break;default:nt(t,i,c,Q,s,null)}}y1(t,x,T,z,H,_,h,!1),Bd(t);return;case"select":Pe("invalid",t),c=_=x=null;for(h in s)if(s.hasOwnProperty(h)&&(T=s[h],T!=null))switch(h){case"value":x=T;break;case"defaultValue":_=T;break;case"multiple":c=T;default:nt(t,i,h,T,s,null)}i=x,s=_,t.multiple=!!c,i!=null?Us(t,!!c,i,!1):s!=null&&Us(t,!!c,s,!0);return;case"textarea":Pe("invalid",t),x=h=c=null;for(_ in s)if(s.hasOwnProperty(_)&&(T=s[_],T!=null))switch(_){case"value":c=T;break;case"defaultValue":h=T;break;case"children":x=T;break;case"dangerouslySetInnerHTML":if(T!=null)throw Error(o(91));break;default:nt(t,i,_,T,s,null)}w1(t,c,h,x),Bd(t);return;case"option":for(z in s)if(s.hasOwnProperty(z)&&(c=s[z],c!=null))switch(z){case"selected":t.selected=c&&typeof c!="function"&&typeof c!="symbol";break;default:nt(t,i,z,c,s,null)}return;case"dialog":Pe("beforetoggle",t),Pe("toggle",t),Pe("cancel",t),Pe("close",t);break;case"iframe":case"object":Pe("load",t);break;case"video":case"audio":for(c=0;c<Zc.length;c++)Pe(Zc[c],t);break;case"image":Pe("error",t),Pe("load",t);break;case"details":Pe("toggle",t);break;case"embed":case"source":case"link":Pe("error",t),Pe("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(H in s)if(s.hasOwnProperty(H)&&(c=s[H],c!=null))switch(H){case"children":case"dangerouslySetInnerHTML":throw Error(o(137,i));default:nt(t,i,H,c,s,null)}return;default:if(ap(i)){for(Q in s)s.hasOwnProperty(Q)&&(c=s[Q],c!==void 0&&Yg(t,i,Q,c,s,void 0));return}}for(T in s)s.hasOwnProperty(T)&&(c=s[T],c!=null&&nt(t,i,T,c,s,null))}function kD(t,i,s,c){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var h=null,x=null,_=null,T=null,z=null,H=null,Q=null;for(q in s){var ee=s[q];if(s.hasOwnProperty(q)&&ee!=null)switch(q){case"checked":break;case"value":break;case"defaultValue":z=ee;default:c.hasOwnProperty(q)||nt(t,i,q,null,c,ee)}}for(var G in c){var q=c[G];if(ee=s[G],c.hasOwnProperty(G)&&(q!=null||ee!=null))switch(G){case"type":x=q;break;case"name":h=q;break;case"checked":H=q;break;case"defaultChecked":Q=q;break;case"value":_=q;break;case"defaultValue":T=q;break;case"children":case"dangerouslySetInnerHTML":if(q!=null)throw Error(o(137,i));break;default:q!==ee&&nt(t,i,G,q,c,ee)}}rp(t,_,T,z,H,Q,x,h);return;case"select":q=_=T=G=null;for(x in s)if(z=s[x],s.hasOwnProperty(x)&&z!=null)switch(x){case"value":break;case"multiple":q=z;default:c.hasOwnProperty(x)||nt(t,i,x,null,c,z)}for(h in c)if(x=c[h],z=s[h],c.hasOwnProperty(h)&&(x!=null||z!=null))switch(h){case"value":G=x;break;case"defaultValue":T=x;break;case"multiple":_=x;default:x!==z&&nt(t,i,h,x,c,z)}i=T,s=_,c=q,G!=null?Us(t,!!s,G,!1):!!c!=!!s&&(i!=null?Us(t,!!s,i,!0):Us(t,!!s,s?[]:"",!1));return;case"textarea":q=G=null;for(T in s)if(h=s[T],s.hasOwnProperty(T)&&h!=null&&!c.hasOwnProperty(T))switch(T){case"value":break;case"children":break;default:nt(t,i,T,null,c,h)}for(_ in c)if(h=c[_],x=s[_],c.hasOwnProperty(_)&&(h!=null||x!=null))switch(_){case"value":G=h;break;case"defaultValue":q=h;break;case"children":break;case"dangerouslySetInnerHTML":if(h!=null)throw Error(o(91));break;default:h!==x&&nt(t,i,_,h,c,x)}b1(t,G,q);return;case"option":for(var be in s)if(G=s[be],s.hasOwnProperty(be)&&G!=null&&!c.hasOwnProperty(be))switch(be){case"selected":t.selected=!1;break;default:nt(t,i,be,null,c,G)}for(z in c)if(G=c[z],q=s[z],c.hasOwnProperty(z)&&G!==q&&(G!=null||q!=null))switch(z){case"selected":t.selected=G&&typeof G!="function"&&typeof G!="symbol";break;default:nt(t,i,z,G,c,q)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ve in s)G=s[ve],s.hasOwnProperty(ve)&&G!=null&&!c.hasOwnProperty(ve)&&nt(t,i,ve,null,c,G);for(H in c)if(G=c[H],q=s[H],c.hasOwnProperty(H)&&G!==q&&(G!=null||q!=null))switch(H){case"children":case"dangerouslySetInnerHTML":if(G!=null)throw Error(o(137,i));break;default:nt(t,i,H,G,c,q)}return;default:if(ap(i)){for(var it in s)G=s[it],s.hasOwnProperty(it)&&G!==void 0&&!c.hasOwnProperty(it)&&Yg(t,i,it,void 0,c,G);for(Q in c)G=c[Q],q=s[Q],!c.hasOwnProperty(Q)||G===q||G===void 0&&q===void 0||Yg(t,i,Q,G,c,q);return}}for(var $ in s)G=s[$],s.hasOwnProperty($)&&G!=null&&!c.hasOwnProperty($)&&nt(t,i,$,null,c,G);for(ee in c)G=c[ee],q=s[ee],!c.hasOwnProperty(ee)||G===q||G==null&&q==null||nt(t,i,ee,G,c,q)}var Gg=null,Ig=null;function Of(t){return t.nodeType===9?t:t.ownerDocument}function _2(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function S2(t,i){if(t===0)switch(i){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&i==="foreignObject"?0:t}function qg(t,i){return t==="textarea"||t==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.children=="bigint"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Xg=null;function RD(){var t=window.event;return t&&t.type==="popstate"?t===Xg?!1:(Xg=t,!0):(Xg=null,!1)}var j2=typeof setTimeout=="function"?setTimeout:void 0,zD=typeof clearTimeout=="function"?clearTimeout:void 0,A2=typeof Promise=="function"?Promise:void 0,OD=typeof queueMicrotask=="function"?queueMicrotask:typeof A2<"u"?function(t){return A2.resolve(null).then(t).catch(ND)}:j2;function ND(t){setTimeout(function(){throw t})}function oa(t){return t==="head"}function T2(t,i){var s=i,c=0,h=0;do{var x=s.nextSibling;if(t.removeChild(s),x&&x.nodeType===8)if(s=x.data,s==="/$"){if(0<c&&8>c){s=c;var _=t.ownerDocument;if(s&1&&Jc(_.documentElement),s&2&&Jc(_.body),s&4)for(s=_.head,Jc(s),_=s.firstChild;_;){var T=_.nextSibling,z=_.nodeName;_[Ct]||z==="SCRIPT"||z==="STYLE"||z==="LINK"&&_.rel.toLowerCase()==="stylesheet"||s.removeChild(_),_=T}}if(h===0){t.removeChild(x),su(i);return}h--}else s==="$"||s==="$?"||s==="$!"?h++:c=s.charCodeAt(0)-48;else c=0;s=x}while(s);su(i)}function Wg(t){var i=t.firstChild;for(i&&i.nodeType===10&&(i=i.nextSibling);i;){var s=i;switch(i=i.nextSibling,s.nodeName){case"HTML":case"HEAD":case"BODY":Wg(s),ct(s);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(s.rel.toLowerCase()==="stylesheet")continue}t.removeChild(s)}}function LD(t,i,s,c){for(;t.nodeType===1;){var h=s;if(t.nodeName.toLowerCase()!==i.toLowerCase()){if(!c&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(c){if(!t[Ct])switch(i){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(x=t.getAttribute("rel"),x==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(x!==h.rel||t.getAttribute("href")!==(h.href==null||h.href===""?null:h.href)||t.getAttribute("crossorigin")!==(h.crossOrigin==null?null:h.crossOrigin)||t.getAttribute("title")!==(h.title==null?null:h.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(x=t.getAttribute("src"),(x!==(h.src==null?null:h.src)||t.getAttribute("type")!==(h.type==null?null:h.type)||t.getAttribute("crossorigin")!==(h.crossOrigin==null?null:h.crossOrigin))&&x&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(i==="input"&&t.type==="hidden"){var x=h.name==null?null:""+h.name;if(h.type==="hidden"&&t.getAttribute("name")===x)return t}else return t;if(t=vr(t.nextSibling),t===null)break}return null}function UD(t,i,s){if(i==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!s||(t=vr(t.nextSibling),t===null))return null;return t}function Kg(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState==="complete"}function BD(t,i){var s=t.ownerDocument;if(t.data!=="$?"||s.readyState==="complete")i();else{var c=function(){i(),s.removeEventListener("DOMContentLoaded",c)};s.addEventListener("DOMContentLoaded",c),t._reactRetry=c}}function vr(t){for(;t!=null;t=t.nextSibling){var i=t.nodeType;if(i===1||i===3)break;if(i===8){if(i=t.data,i==="$"||i==="$!"||i==="$?"||i==="F!"||i==="F")break;if(i==="/$")return null}}return t}var Zg=null;function E2(t){t=t.previousSibling;for(var i=0;t;){if(t.nodeType===8){var s=t.data;if(s==="$"||s==="$!"||s==="$?"){if(i===0)return t;i--}else s==="/$"&&i++}t=t.previousSibling}return null}function C2(t,i,s){switch(i=Of(s),t){case"html":if(t=i.documentElement,!t)throw Error(o(452));return t;case"head":if(t=i.head,!t)throw Error(o(453));return t;case"body":if(t=i.body,!t)throw Error(o(454));return t;default:throw Error(o(451))}}function Jc(t){for(var i=t.attributes;i.length;)t.removeAttributeNode(i[0]);ct(t)}var Wi=new Map,M2=new Set;function Nf(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var _o=I.d;I.d={f:$D,r:PD,D:VD,C:FD,L:HD,m:YD,X:ID,S:GD,M:qD};function $D(){var t=_o.f(),i=Tf();return t||i}function PD(t){var i=He(t);i!==null&&i.tag===5&&i.type==="form"?Wb(i):_o.r(t)}var hl=typeof document>"u"?null:document;function D2(t,i,s){var c=hl;if(c&&typeof i=="string"&&i){var h=Fi(i);h='link[rel="'+t+'"][href="'+h+'"]',typeof s=="string"&&(h+='[crossorigin="'+s+'"]'),M2.has(h)||(M2.add(h),t={rel:t,crossOrigin:s,href:i},c.querySelector(h)===null&&(i=c.createElement("link"),yn(i,"link",t),Ie(i),c.head.appendChild(i)))}}function VD(t){_o.D(t),D2("dns-prefetch",t,null)}function FD(t,i){_o.C(t,i),D2("preconnect",t,i)}function HD(t,i,s){_o.L(t,i,s);var c=hl;if(c&&t&&i){var h='link[rel="preload"][as="'+Fi(i)+'"]';i==="image"&&s&&s.imageSrcSet?(h+='[imagesrcset="'+Fi(s.imageSrcSet)+'"]',typeof s.imageSizes=="string"&&(h+='[imagesizes="'+Fi(s.imageSizes)+'"]')):h+='[href="'+Fi(t)+'"]';var x=h;switch(i){case"style":x=ml(t);break;case"script":x=pl(t)}Wi.has(x)||(t=g({rel:"preload",href:i==="image"&&s&&s.imageSrcSet?void 0:t,as:i},s),Wi.set(x,t),c.querySelector(h)!==null||i==="style"&&c.querySelector(eu(x))||i==="script"&&c.querySelector(tu(x))||(i=c.createElement("link"),yn(i,"link",t),Ie(i),c.head.appendChild(i)))}}function YD(t,i){_o.m(t,i);var s=hl;if(s&&t){var c=i&&typeof i.as=="string"?i.as:"script",h='link[rel="modulepreload"][as="'+Fi(c)+'"][href="'+Fi(t)+'"]',x=h;switch(c){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":x=pl(t)}if(!Wi.has(x)&&(t=g({rel:"modulepreload",href:t},i),Wi.set(x,t),s.querySelector(h)===null)){switch(c){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(s.querySelector(tu(x)))return}c=s.createElement("link"),yn(c,"link",t),Ie(c),s.head.appendChild(c)}}}function GD(t,i,s){_o.S(t,i,s);var c=hl;if(c&&t){var h=Ke(c).hoistableStyles,x=ml(t);i=i||"default";var _=h.get(x);if(!_){var T={loading:0,preload:null};if(_=c.querySelector(eu(x)))T.loading=5;else{t=g({rel:"stylesheet",href:t,"data-precedence":i},s),(s=Wi.get(x))&&Qg(t,s);var z=_=c.createElement("link");Ie(z),yn(z,"link",t),z._p=new Promise(function(H,Q){z.onload=H,z.onerror=Q}),z.addEventListener("load",function(){T.loading|=1}),z.addEventListener("error",function(){T.loading|=2}),T.loading|=4,Lf(_,i,c)}_={type:"stylesheet",instance:_,count:1,state:T},h.set(x,_)}}}function ID(t,i){_o.X(t,i);var s=hl;if(s&&t){var c=Ke(s).hoistableScripts,h=pl(t),x=c.get(h);x||(x=s.querySelector(tu(h)),x||(t=g({src:t,async:!0},i),(i=Wi.get(h))&&Jg(t,i),x=s.createElement("script"),Ie(x),yn(x,"link",t),s.head.appendChild(x)),x={type:"script",instance:x,count:1,state:null},c.set(h,x))}}function qD(t,i){_o.M(t,i);var s=hl;if(s&&t){var c=Ke(s).hoistableScripts,h=pl(t),x=c.get(h);x||(x=s.querySelector(tu(h)),x||(t=g({src:t,async:!0,type:"module"},i),(i=Wi.get(h))&&Jg(t,i),x=s.createElement("script"),Ie(x),yn(x,"link",t),s.head.appendChild(x)),x={type:"script",instance:x,count:1,state:null},c.set(h,x))}}function k2(t,i,s,c){var h=(h=ue.current)?Nf(h):null;if(!h)throw Error(o(446));switch(t){case"meta":case"title":return null;case"style":return typeof s.precedence=="string"&&typeof s.href=="string"?(i=ml(s.href),s=Ke(h).hoistableStyles,c=s.get(i),c||(c={type:"style",instance:null,count:0,state:null},s.set(i,c)),c):{type:"void",instance:null,count:0,state:null};case"link":if(s.rel==="stylesheet"&&typeof s.href=="string"&&typeof s.precedence=="string"){t=ml(s.href);var x=Ke(h).hoistableStyles,_=x.get(t);if(_||(h=h.ownerDocument||h,_={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},x.set(t,_),(x=h.querySelector(eu(t)))&&!x._p&&(_.instance=x,_.state.loading=5),Wi.has(t)||(s={rel:"preload",as:"style",href:s.href,crossOrigin:s.crossOrigin,integrity:s.integrity,media:s.media,hrefLang:s.hrefLang,referrerPolicy:s.referrerPolicy},Wi.set(t,s),x||XD(h,t,s,_.state))),i&&c===null)throw Error(o(528,""));return _}if(i&&c!==null)throw Error(o(529,""));return null;case"script":return i=s.async,s=s.src,typeof s=="string"&&i&&typeof i!="function"&&typeof i!="symbol"?(i=pl(s),s=Ke(h).hoistableScripts,c=s.get(i),c||(c={type:"script",instance:null,count:0,state:null},s.set(i,c)),c):{type:"void",instance:null,count:0,state:null};default:throw Error(o(444,t))}}function ml(t){return'href="'+Fi(t)+'"'}function eu(t){return'link[rel="stylesheet"]['+t+"]"}function R2(t){return g({},t,{"data-precedence":t.precedence,precedence:null})}function XD(t,i,s,c){t.querySelector('link[rel="preload"][as="style"]['+i+"]")?c.loading=1:(i=t.createElement("link"),c.preload=i,i.addEventListener("load",function(){return c.loading|=1}),i.addEventListener("error",function(){return c.loading|=2}),yn(i,"link",s),Ie(i),t.head.appendChild(i))}function pl(t){return'[src="'+Fi(t)+'"]'}function tu(t){return"script[async]"+t}function z2(t,i,s){if(i.count++,i.instance===null)switch(i.type){case"style":var c=t.querySelector('style[data-href~="'+Fi(s.href)+'"]');if(c)return i.instance=c,Ie(c),c;var h=g({},s,{"data-href":s.href,"data-precedence":s.precedence,href:null,precedence:null});return c=(t.ownerDocument||t).createElement("style"),Ie(c),yn(c,"style",h),Lf(c,s.precedence,t),i.instance=c;case"stylesheet":h=ml(s.href);var x=t.querySelector(eu(h));if(x)return i.state.loading|=4,i.instance=x,Ie(x),x;c=R2(s),(h=Wi.get(h))&&Qg(c,h),x=(t.ownerDocument||t).createElement("link"),Ie(x);var _=x;return _._p=new Promise(function(T,z){_.onload=T,_.onerror=z}),yn(x,"link",c),i.state.loading|=4,Lf(x,s.precedence,t),i.instance=x;case"script":return x=pl(s.src),(h=t.querySelector(tu(x)))?(i.instance=h,Ie(h),h):(c=s,(h=Wi.get(x))&&(c=g({},s),Jg(c,h)),t=t.ownerDocument||t,h=t.createElement("script"),Ie(h),yn(h,"link",c),t.head.appendChild(h),i.instance=h);case"void":return null;default:throw Error(o(443,i.type))}else i.type==="stylesheet"&&(i.state.loading&4)===0&&(c=i.instance,i.state.loading|=4,Lf(c,s.precedence,t));return i.instance}function Lf(t,i,s){for(var c=s.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),h=c.length?c[c.length-1]:null,x=h,_=0;_<c.length;_++){var T=c[_];if(T.dataset.precedence===i)x=T;else if(x!==h)break}x?x.parentNode.insertBefore(t,x.nextSibling):(i=s.nodeType===9?s.head:s,i.insertBefore(t,i.firstChild))}function Qg(t,i){t.crossOrigin==null&&(t.crossOrigin=i.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=i.referrerPolicy),t.title==null&&(t.title=i.title)}function Jg(t,i){t.crossOrigin==null&&(t.crossOrigin=i.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=i.referrerPolicy),t.integrity==null&&(t.integrity=i.integrity)}var Uf=null;function O2(t,i,s){if(Uf===null){var c=new Map,h=Uf=new Map;h.set(s,c)}else h=Uf,c=h.get(s),c||(c=new Map,h.set(s,c));if(c.has(t))return c;for(c.set(t,null),s=s.getElementsByTagName(t),h=0;h<s.length;h++){var x=s[h];if(!(x[Ct]||x[ae]||t==="link"&&x.getAttribute("rel")==="stylesheet")&&x.namespaceURI!=="http://www.w3.org/2000/svg"){var _=x.getAttribute(i)||"";_=t+_;var T=c.get(_);T?T.push(x):c.set(_,[x])}}return c}function N2(t,i,s){t=t.ownerDocument||t,t.head.insertBefore(s,i==="title"?t.querySelector("head > title"):null)}function WD(t,i,s){if(s===1||i.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof i.precedence!="string"||typeof i.href!="string"||i.href==="")break;return!0;case"link":if(typeof i.rel!="string"||typeof i.href!="string"||i.href===""||i.onLoad||i.onError)break;switch(i.rel){case"stylesheet":return t=i.disabled,typeof i.precedence=="string"&&t==null;default:return!0}case"script":if(i.async&&typeof i.async!="function"&&typeof i.async!="symbol"&&!i.onLoad&&!i.onError&&i.src&&typeof i.src=="string")return!0}return!1}function L2(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}var nu=null;function KD(){}function ZD(t,i,s){if(nu===null)throw Error(o(475));var c=nu;if(i.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var h=ml(s.href),x=t.querySelector(eu(h));if(x){t=x._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(c.count++,c=Bf.bind(c),t.then(c,c)),i.state.loading|=4,i.instance=x,Ie(x);return}x=t.ownerDocument||t,s=R2(s),(h=Wi.get(h))&&Qg(s,h),x=x.createElement("link"),Ie(x);var _=x;_._p=new Promise(function(T,z){_.onload=T,_.onerror=z}),yn(x,"link",s),i.instance=x}c.stylesheets===null&&(c.stylesheets=new Map),c.stylesheets.set(i,t),(t=i.state.preload)&&(i.state.loading&3)===0&&(c.count++,i=Bf.bind(c),t.addEventListener("load",i),t.addEventListener("error",i))}}function QD(){if(nu===null)throw Error(o(475));var t=nu;return t.stylesheets&&t.count===0&&e0(t,t.stylesheets),0<t.count?function(i){var s=setTimeout(function(){if(t.stylesheets&&e0(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4);return t.unsuspend=i,function(){t.unsuspend=null,clearTimeout(s)}}:null}function Bf(){if(this.count--,this.count===0){if(this.stylesheets)e0(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var $f=null;function e0(t,i){t.stylesheets=null,t.unsuspend!==null&&(t.count++,$f=new Map,i.forEach(JD,t),$f=null,Bf.call(t))}function JD(t,i){if(!(i.state.loading&4)){var s=$f.get(t);if(s)var c=s.get(null);else{s=new Map,$f.set(t,s);for(var h=t.querySelectorAll("link[data-precedence],style[data-precedence]"),x=0;x<h.length;x++){var _=h[x];(_.nodeName==="LINK"||_.getAttribute("media")!=="not all")&&(s.set(_.dataset.precedence,_),c=_)}c&&s.set(null,c)}h=i.instance,_=h.getAttribute("data-precedence"),x=s.get(_)||c,x===c&&s.set(null,h),s.set(_,h),this.count++,c=Bf.bind(this),h.addEventListener("load",c),h.addEventListener("error",c),x?x.parentNode.insertBefore(h,x.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(h,t.firstChild)),i.state.loading|=4}}var iu={$$typeof:D,Provider:null,Consumer:null,_currentValue:te,_currentValue2:te,_threadCount:0};function e3(t,i,s,c,h,x,_,T){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ln(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ln(0),this.hiddenUpdates=Ln(null),this.identifierPrefix=c,this.onUncaughtError=h,this.onCaughtError=x,this.onRecoverableError=_,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=T,this.incompleteTransitions=new Map}function U2(t,i,s,c,h,x,_,T,z,H,Q,ee){return t=new e3(t,i,s,_,T,z,H,ee),i=1,x===!0&&(i|=24),x=xi(3,null,null,i),t.current=x,x.stateNode=t,i=Np(),i.refCount++,t.pooledCache=i,i.refCount++,x.memoizedState={element:c,isDehydrated:s,cache:i},$p(x),t}function B2(t){return t?(t=Is,t):Is}function $2(t,i,s,c,h,x){h=B2(h),c.context===null?c.context=h:c.pendingContext=h,c=Io(i),c.payload={element:s},x=x===void 0?null:x,x!==null&&(c.callback=x),s=qo(t,c,i),s!==null&&(_i(s,t,i),zc(s,t,i))}function P2(t,i){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var s=t.retryLane;t.retryLane=s!==0&&s<i?s:i}}function t0(t,i){P2(t,i),(t=t.alternate)&&P2(t,i)}function V2(t){if(t.tag===13){var i=Gs(t,67108864);i!==null&&_i(i,t,67108864),t0(t,67108864)}}var Pf=!0;function t3(t,i,s,c){var h=V.T;V.T=null;var x=I.p;try{I.p=2,n0(t,i,s,c)}finally{I.p=x,V.T=h}}function n3(t,i,s,c){var h=V.T;V.T=null;var x=I.p;try{I.p=8,n0(t,i,s,c)}finally{I.p=x,V.T=h}}function n0(t,i,s,c){if(Pf){var h=i0(c);if(h===null)Hg(t,i,c,Vf,s),H2(t,c);else if(r3(h,t,i,s,c))c.stopPropagation();else if(H2(t,c),i&4&&-1<i3.indexOf(t)){for(;h!==null;){var x=He(h);if(x!==null)switch(x.tag){case 3:if(x=x.stateNode,x.current.memoizedState.isDehydrated){var _=Qn(x.pendingLanes);if(_!==0){var T=x;for(T.pendingLanes|=2,T.entangledLanes|=2;_;){var z=1<<31-lt(_);T.entanglements[1]|=z,_&=~z}kr(x),(Je&6)===0&&(jf=K()+500,Kc(0))}}break;case 13:T=Gs(x,2),T!==null&&_i(T,x,2),Tf(),t0(x,2)}if(x=i0(c),x===null&&Hg(t,i,c,Vf,s),x===h)break;h=x}h!==null&&c.stopPropagation()}else Hg(t,i,c,null,s)}}function i0(t){return t=lp(t),r0(t)}var Vf=null;function r0(t){if(Vf=null,t=Xe(t),t!==null){var i=l(t);if(i===null)t=null;else{var s=i.tag;if(s===13){if(t=u(i),t!==null)return t;t=null}else if(s===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;t=null}else i!==t&&(t=null)}}return Vf=t,null}function F2(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Nn()){case Ui:return 2;case dr:return 8;case ot:case fr:return 32;case hr:return 268435456;default:return 32}default:return 32}}var o0=!1,aa=null,sa=null,la=null,ru=new Map,ou=new Map,ca=[],i3="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function H2(t,i){switch(t){case"focusin":case"focusout":aa=null;break;case"dragenter":case"dragleave":sa=null;break;case"mouseover":case"mouseout":la=null;break;case"pointerover":case"pointerout":ru.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":ou.delete(i.pointerId)}}function au(t,i,s,c,h,x){return t===null||t.nativeEvent!==x?(t={blockedOn:i,domEventName:s,eventSystemFlags:c,nativeEvent:x,targetContainers:[h]},i!==null&&(i=He(i),i!==null&&V2(i)),t):(t.eventSystemFlags|=c,i=t.targetContainers,h!==null&&i.indexOf(h)===-1&&i.push(h),t)}function r3(t,i,s,c,h){switch(i){case"focusin":return aa=au(aa,t,i,s,c,h),!0;case"dragenter":return sa=au(sa,t,i,s,c,h),!0;case"mouseover":return la=au(la,t,i,s,c,h),!0;case"pointerover":var x=h.pointerId;return ru.set(x,au(ru.get(x)||null,t,i,s,c,h)),!0;case"gotpointercapture":return x=h.pointerId,ou.set(x,au(ou.get(x)||null,t,i,s,c,h)),!0}return!1}function Y2(t){var i=Xe(t.target);if(i!==null){var s=l(i);if(s!==null){if(i=s.tag,i===13){if(i=u(s),i!==null){t.blockedOn=i,xe(t.priority,function(){if(s.tag===13){var c=wi();c=hi(c);var h=Gs(s,c);h!==null&&_i(h,s,c),t0(s,c)}});return}}else if(i===3&&s.stateNode.current.memoizedState.isDehydrated){t.blockedOn=s.tag===3?s.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Ff(t){if(t.blockedOn!==null)return!1;for(var i=t.targetContainers;0<i.length;){var s=i0(t.nativeEvent);if(s===null){s=t.nativeEvent;var c=new s.constructor(s.type,s);sp=c,s.target.dispatchEvent(c),sp=null}else return i=He(s),i!==null&&V2(i),t.blockedOn=s,!1;i.shift()}return!0}function G2(t,i,s){Ff(t)&&s.delete(i)}function o3(){o0=!1,aa!==null&&Ff(aa)&&(aa=null),sa!==null&&Ff(sa)&&(sa=null),la!==null&&Ff(la)&&(la=null),ru.forEach(G2),ou.forEach(G2)}function Hf(t,i){t.blockedOn===i&&(t.blockedOn=null,o0||(o0=!0,n.unstable_scheduleCallback(n.unstable_NormalPriority,o3)))}var Yf=null;function I2(t){Yf!==t&&(Yf=t,n.unstable_scheduleCallback(n.unstable_NormalPriority,function(){Yf===t&&(Yf=null);for(var i=0;i<t.length;i+=3){var s=t[i],c=t[i+1],h=t[i+2];if(typeof c!="function"){if(r0(c||s)===null)continue;break}var x=He(s);x!==null&&(t.splice(i,3),i-=3,rg(x,{pending:!0,data:h,method:s.method,action:c},c,h))}}))}function su(t){function i(z){return Hf(z,t)}aa!==null&&Hf(aa,t),sa!==null&&Hf(sa,t),la!==null&&Hf(la,t),ru.forEach(i),ou.forEach(i);for(var s=0;s<ca.length;s++){var c=ca[s];c.blockedOn===t&&(c.blockedOn=null)}for(;0<ca.length&&(s=ca[0],s.blockedOn===null);)Y2(s),s.blockedOn===null&&ca.shift();if(s=(t.ownerDocument||t).$$reactFormReplay,s!=null)for(c=0;c<s.length;c+=3){var h=s[c],x=s[c+1],_=h[me]||null;if(typeof x=="function")_||I2(s);else if(_){var T=null;if(x&&x.hasAttribute("formAction")){if(h=x,_=x[me]||null)T=_.formAction;else if(r0(h)!==null)continue}else T=_.action;typeof T=="function"?s[c+1]=T:(s.splice(c,3),c-=3),I2(s)}}}function a0(t){this._internalRoot=t}Gf.prototype.render=a0.prototype.render=function(t){var i=this._internalRoot;if(i===null)throw Error(o(409));var s=i.current,c=wi();$2(s,c,t,i,null,null)},Gf.prototype.unmount=a0.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var i=t.containerInfo;$2(t.current,2,null,t,null,null),Tf(),i[he]=null}};function Gf(t){this._internalRoot=t}Gf.prototype.unstable_scheduleHydration=function(t){if(t){var i=Ae();t={blockedOn:null,target:t,priority:i};for(var s=0;s<ca.length&&i!==0&&i<ca[s].priority;s++);ca.splice(s,0,t),s===0&&Y2(t)}};var q2=e.version;if(q2!=="19.1.0")throw Error(o(527,q2,"19.1.0"));I.findDOMNode=function(t){var i=t._reactInternals;if(i===void 0)throw typeof t.render=="function"?Error(o(188)):(t=Object.keys(t).join(","),Error(o(268,t)));return t=m(i),t=t!==null?p(t):null,t=t===null?null:t.stateNode,t};var a3={bundleType:0,version:"19.1.0",rendererPackageName:"react-dom",currentDispatcherRef:V,reconcilerVersion:"19.1.0"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var If=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!If.isDisabled&&If.supportsFiber)try{Kn=If.inject(a3),Ve=If}catch{}}return cu.createRoot=function(t,i){if(!a(t))throw Error(o(299));var s=!1,c="",h=cw,x=uw,_=dw,T=null;return i!=null&&(i.unstable_strictMode===!0&&(s=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onUncaughtError!==void 0&&(h=i.onUncaughtError),i.onCaughtError!==void 0&&(x=i.onCaughtError),i.onRecoverableError!==void 0&&(_=i.onRecoverableError),i.unstable_transitionCallbacks!==void 0&&(T=i.unstable_transitionCallbacks)),i=U2(t,1,!1,null,null,s,c,h,x,_,T,null),t[he]=i.current,Fg(t),new a0(i)},cu.hydrateRoot=function(t,i,s){if(!a(t))throw Error(o(299));var c=!1,h="",x=cw,_=uw,T=dw,z=null,H=null;return s!=null&&(s.unstable_strictMode===!0&&(c=!0),s.identifierPrefix!==void 0&&(h=s.identifierPrefix),s.onUncaughtError!==void 0&&(x=s.onUncaughtError),s.onCaughtError!==void 0&&(_=s.onCaughtError),s.onRecoverableError!==void 0&&(T=s.onRecoverableError),s.unstable_transitionCallbacks!==void 0&&(z=s.unstable_transitionCallbacks),s.formState!==void 0&&(H=s.formState)),i=U2(t,1,!0,i,s??null,c,h,x,_,T,z,H),i.context=B2(null),s=i.current,c=wi(),c=hi(c),h=Io(c),h.callback=null,qo(s,h,c),s=c,i.current.lanes=s,pn(i,s),kr(i),t[he]=i.current,Fg(t),new Gf(i)},cu.version="19.1.0",cu}var i_;function x3(){if(i_)return c0.exports;i_=1;function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}return n(),c0.exports=g3(),c0.exports}var v3=x3(),uu={},r_;function y3(){if(r_)return uu;r_=1,Object.defineProperty(uu,"__esModule",{value:!0}),uu.parse=u,uu.serialize=p;const n=/^[\u0021-\u003A\u003C\u003E-\u007E]+$/,e=/^[\u0021-\u003A\u003C-\u007E]*$/,r=/^([.]?[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)([.][a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)*$/i,o=/^[\u0020-\u003A\u003D-\u007E]*$/,a=Object.prototype.toString,l=(()=>{const y=function(){};return y.prototype=Object.create(null),y})();function u(y,b){const S=new l,j=y.length;if(j<2)return S;const E=(b==null?void 0:b.decode)||g;let C=0;do{const M=y.indexOf("=",C);if(M===-1)break;const D=y.indexOf(";",C),R=D===-1?j:D;if(M>R){C=y.lastIndexOf(";",M-1)+1;continue}const k=f(y,C,M),N=m(y,M,k),O=y.slice(k,N);if(S[O]===void 0){let U=f(y,M+1,R),P=m(y,R,U);const Z=E(y.slice(U,P));S[O]=Z}C=R+1}while(C<j);return S}function f(y,b,S){do{const j=y.charCodeAt(b);if(j!==32&&j!==9)return b}while(++b<S);return S}function m(y,b,S){for(;b>S;){const j=y.charCodeAt(--b);if(j!==32&&j!==9)return b+1}return S}function p(y,b,S){const j=(S==null?void 0:S.encode)||encodeURIComponent;if(!n.test(y))throw new TypeError(`argument name is invalid: ${y}`);const E=j(b);if(!e.test(E))throw new TypeError(`argument val is invalid: ${b}`);let C=y+"="+E;if(!S)return C;if(S.maxAge!==void 0){if(!Number.isInteger(S.maxAge))throw new TypeError(`option maxAge is invalid: ${S.maxAge}`);C+="; Max-Age="+S.maxAge}if(S.domain){if(!r.test(S.domain))throw new TypeError(`option domain is invalid: ${S.domain}`);C+="; Domain="+S.domain}if(S.path){if(!o.test(S.path))throw new TypeError(`option path is invalid: ${S.path}`);C+="; Path="+S.path}if(S.expires){if(!v(S.expires)||!Number.isFinite(S.expires.valueOf()))throw new TypeError(`option expires is invalid: ${S.expires}`);C+="; Expires="+S.expires.toUTCString()}if(S.httpOnly&&(C+="; HttpOnly"),S.secure&&(C+="; Secure"),S.partitioned&&(C+="; Partitioned"),S.priority)switch(typeof S.priority=="string"?S.priority.toLowerCase():void 0){case"low":C+="; Priority=Low";break;case"medium":C+="; Priority=Medium";break;case"high":C+="; Priority=High";break;default:throw new TypeError(`option priority is invalid: ${S.priority}`)}if(S.sameSite)switch(typeof S.sameSite=="string"?S.sameSite.toLowerCase():S.sameSite){case!0:case"strict":C+="; SameSite=Strict";break;case"lax":C+="; SameSite=Lax";break;case"none":C+="; SameSite=None";break;default:throw new TypeError(`option sameSite is invalid: ${S.sameSite}`)}return C}function g(y){if(y.indexOf("%")===-1)return y;try{return decodeURIComponent(y)}catch{return y}}function v(y){return a.call(y)==="[object Date]"}return uu}y3();var o_="popstate";function b3(n={}){function e(o,a){let{pathname:l,search:u,hash:f}=o.location;return Lx("",{pathname:l,search:u,hash:f},a.state&&a.state.usr||null,a.state&&a.state.key||"default")}function r(o,a){return typeof a=="string"?a:ld(a)}return _3(e,r,null,n)}function Tt(n,e){if(n===!1||n===null||typeof n>"u")throw new Error(e)}function Kr(n,e){if(!n){typeof console<"u"&&console.warn(e);try{throw new Error(e)}catch{}}}function w3(){return Math.random().toString(36).substring(2,10)}function a_(n,e){return{usr:n.state,key:n.key,idx:e}}function Lx(n,e,r=null,o){return{pathname:typeof n=="string"?n:n.pathname,search:"",hash:"",...typeof e=="string"?sc(e):e,state:r,key:e&&e.key||o||w3()}}function ld({pathname:n="/",search:e="",hash:r=""}){return e&&e!=="?"&&(n+=e.charAt(0)==="?"?e:"?"+e),r&&r!=="#"&&(n+=r.charAt(0)==="#"?r:"#"+r),n}function sc(n){let e={};if(n){let r=n.indexOf("#");r>=0&&(e.hash=n.substring(r),n=n.substring(0,r));let o=n.indexOf("?");o>=0&&(e.search=n.substring(o),n=n.substring(0,o)),n&&(e.pathname=n)}return e}function _3(n,e,r,o={}){let{window:a=document.defaultView,v5Compat:l=!1}=o,u=a.history,f="POP",m=null,p=g();p==null&&(p=0,u.replaceState({...u.state,idx:p},""));function g(){return(u.state||{idx:null}).idx}function v(){f="POP";let E=g(),C=E==null?null:E-p;p=E,m&&m({action:f,location:j.location,delta:C})}function y(E,C){f="PUSH";let M=Lx(j.location,E,C);p=g()+1;let D=a_(M,p),R=j.createHref(M);try{u.pushState(D,"",R)}catch(k){if(k instanceof DOMException&&k.name==="DataCloneError")throw k;a.location.assign(R)}l&&m&&m({action:f,location:j.location,delta:1})}function b(E,C){f="REPLACE";let M=Lx(j.location,E,C);p=g();let D=a_(M,p),R=j.createHref(M);u.replaceState(D,"",R),l&&m&&m({action:f,location:j.location,delta:0})}function S(E){return S3(E)}let j={get action(){return f},get location(){return n(a,u)},listen(E){if(m)throw new Error("A history only accepts one active listener");return a.addEventListener(o_,v),m=E,()=>{a.removeEventListener(o_,v),m=null}},createHref(E){return e(a,E)},createURL:S,encodeLocation(E){let C=S(E);return{pathname:C.pathname,search:C.search,hash:C.hash}},push:y,replace:b,go(E){return u.go(E)}};return j}function S3(n,e=!1){let r="http://localhost";typeof window<"u"&&(r=window.location.origin!=="null"?window.location.origin:window.location.href),Tt(r,"No window.location.(origin|href) available to create URL");let o=typeof n=="string"?n:ld(n);return o=o.replace(/ $/,"%20"),!e&&o.startsWith("//")&&(o=r+o),new URL(o,r)}function fA(n,e,r="/"){return j3(n,e,r,!1)}function j3(n,e,r,o){let a=typeof e=="string"?sc(e):e,l=zo(a.pathname||"/",r);if(l==null)return null;let u=hA(n);A3(u);let f=null;for(let m=0;f==null&&m<u.length;++m){let p=L3(l);f=O3(u[m],p,o)}return f}function hA(n,e=[],r=[],o=""){let a=(l,u,f)=>{let m={relativePath:f===void 0?l.path||"":f,caseSensitive:l.caseSensitive===!0,childrenIndex:u,route:l};m.relativePath.startsWith("/")&&(Tt(m.relativePath.startsWith(o),`Absolute route path "${m.relativePath}" nested under path "${o}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),m.relativePath=m.relativePath.slice(o.length));let p=Do([o,m.relativePath]),g=r.concat(m);l.children&&l.children.length>0&&(Tt(l.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${p}".`),hA(l.children,e,g,p)),!(l.path==null&&!l.index)&&e.push({path:p,score:R3(p,l.index),routesMeta:g})};return n.forEach((l,u)=>{var f;if(l.path===""||!((f=l.path)!=null&&f.includes("?")))a(l,u);else for(let m of mA(l.path))a(l,u,m)}),e}function mA(n){let e=n.split("/");if(e.length===0)return[];let[r,...o]=e,a=r.endsWith("?"),l=r.replace(/\?$/,"");if(o.length===0)return a?[l,""]:[l];let u=mA(o.join("/")),f=[];return f.push(...u.map(m=>m===""?l:[l,m].join("/"))),a&&f.push(...u),f.map(m=>n.startsWith("/")&&m===""?"/":m)}function A3(n){n.sort((e,r)=>e.score!==r.score?r.score-e.score:z3(e.routesMeta.map(o=>o.childrenIndex),r.routesMeta.map(o=>o.childrenIndex)))}var T3=/^:[\w-]+$/,E3=3,C3=2,M3=1,D3=10,k3=-2,s_=n=>n==="*";function R3(n,e){let r=n.split("/"),o=r.length;return r.some(s_)&&(o+=k3),e&&(o+=C3),r.filter(a=>!s_(a)).reduce((a,l)=>a+(T3.test(l)?E3:l===""?M3:D3),o)}function z3(n,e){return n.length===e.length&&n.slice(0,-1).every((o,a)=>o===e[a])?n[n.length-1]-e[e.length-1]:0}function O3(n,e,r=!1){let{routesMeta:o}=n,a={},l="/",u=[];for(let f=0;f<o.length;++f){let m=o[f],p=f===o.length-1,g=l==="/"?e:e.slice(l.length)||"/",v=um({path:m.relativePath,caseSensitive:m.caseSensitive,end:p},g),y=m.route;if(!v&&p&&r&&!o[o.length-1].route.index&&(v=um({path:m.relativePath,caseSensitive:m.caseSensitive,end:!1},g)),!v)return null;Object.assign(a,v.params),u.push({params:a,pathname:Do([l,v.pathname]),pathnameBase:P3(Do([l,v.pathnameBase])),route:y}),v.pathnameBase!=="/"&&(l=Do([l,v.pathnameBase]))}return u}function um(n,e){typeof n=="string"&&(n={path:n,caseSensitive:!1,end:!0});let[r,o]=N3(n.path,n.caseSensitive,n.end),a=e.match(r);if(!a)return null;let l=a[0],u=l.replace(/(.)\/+$/,"$1"),f=a.slice(1);return{params:o.reduce((p,{paramName:g,isOptional:v},y)=>{if(g==="*"){let S=f[y]||"";u=l.slice(0,l.length-S.length).replace(/(.)\/+$/,"$1")}const b=f[y];return v&&!b?p[g]=void 0:p[g]=(b||"").replace(/%2F/g,"/"),p},{}),pathname:l,pathnameBase:u,pattern:n}}function N3(n,e=!1,r=!0){Kr(n==="*"||!n.endsWith("*")||n.endsWith("/*"),`Route path "${n}" will be treated as if it were "${n.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${n.replace(/\*$/,"/*")}".`);let o=[],a="^"+n.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(u,f,m)=>(o.push({paramName:f,isOptional:m!=null}),m?"/?([^\\/]+)?":"/([^\\/]+)"));return n.endsWith("*")?(o.push({paramName:"*"}),a+=n==="*"||n==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):r?a+="\\/*$":n!==""&&n!=="/"&&(a+="(?:(?=\\/|$))"),[new RegExp(a,e?void 0:"i"),o]}function L3(n){try{return n.split("/").map(e=>decodeURIComponent(e).replace(/\//g,"%2F")).join("/")}catch(e){return Kr(!1,`The URL path "${n}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${e}).`),n}}function zo(n,e){if(e==="/")return n;if(!n.toLowerCase().startsWith(e.toLowerCase()))return null;let r=e.endsWith("/")?e.length-1:e.length,o=n.charAt(r);return o&&o!=="/"?null:n.slice(r)||"/"}function U3(n,e="/"){let{pathname:r,search:o="",hash:a=""}=typeof n=="string"?sc(n):n;return{pathname:r?r.startsWith("/")?r:B3(r,e):e,search:V3(o),hash:F3(a)}}function B3(n,e){let r=e.replace(/\/+$/,"").split("/");return n.split("/").forEach(a=>{a===".."?r.length>1&&r.pop():a!=="."&&r.push(a)}),r.length>1?r.join("/"):"/"}function h0(n,e,r,o){return`Cannot include a '${n}' character in a manually specified \`to.${e}\` field [${JSON.stringify(o)}].  Please separate it out to the \`to.${r}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function $3(n){return n.filter((e,r)=>r===0||e.route.path&&e.route.path.length>0)}function pA(n){let e=$3(n);return e.map((r,o)=>o===e.length-1?r.pathname:r.pathnameBase)}function gA(n,e,r,o=!1){let a;typeof n=="string"?a=sc(n):(a={...n},Tt(!a.pathname||!a.pathname.includes("?"),h0("?","pathname","search",a)),Tt(!a.pathname||!a.pathname.includes("#"),h0("#","pathname","hash",a)),Tt(!a.search||!a.search.includes("#"),h0("#","search","hash",a)));let l=n===""||a.pathname==="",u=l?"/":a.pathname,f;if(u==null)f=r;else{let v=e.length-1;if(!o&&u.startsWith("..")){let y=u.split("/");for(;y[0]==="..";)y.shift(),v-=1;a.pathname=y.join("/")}f=v>=0?e[v]:"/"}let m=U3(a,f),p=u&&u!=="/"&&u.endsWith("/"),g=(l||u===".")&&r.endsWith("/");return!m.pathname.endsWith("/")&&(p||g)&&(m.pathname+="/"),m}var Do=n=>n.join("/").replace(/\/\/+/g,"/"),P3=n=>n.replace(/\/+$/,"").replace(/^\/*/,"/"),V3=n=>!n||n==="?"?"":n.startsWith("?")?n:"?"+n,F3=n=>!n||n==="#"?"":n.startsWith("#")?n:"#"+n;function H3(n){return n!=null&&typeof n.status=="number"&&typeof n.statusText=="string"&&typeof n.internal=="boolean"&&"data"in n}var xA=["POST","PUT","PATCH","DELETE"];new Set(xA);var Y3=["GET",...xA];new Set(Y3);var lc=B.createContext(null);lc.displayName="DataRouter";var Um=B.createContext(null);Um.displayName="DataRouterState";var vA=B.createContext({isTransitioning:!1});vA.displayName="ViewTransition";var G3=B.createContext(new Map);G3.displayName="Fetchers";var I3=B.createContext(null);I3.displayName="Await";var Qr=B.createContext(null);Qr.displayName="Navigation";var Cd=B.createContext(null);Cd.displayName="Location";var Jr=B.createContext({outlet:null,matches:[],isDataRoute:!1});Jr.displayName="Route";var Kv=B.createContext(null);Kv.displayName="RouteError";function q3(n,{relative:e}={}){Tt(Md(),"useHref() may be used only in the context of a <Router> component.");let{basename:r,navigator:o}=B.useContext(Qr),{hash:a,pathname:l,search:u}=Dd(n,{relative:e}),f=l;return r!=="/"&&(f=l==="/"?r:Do([r,l])),o.createHref({pathname:f,search:u,hash:a})}function Md(){return B.useContext(Cd)!=null}function Po(){return Tt(Md(),"useLocation() may be used only in the context of a <Router> component."),B.useContext(Cd).location}var yA="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function bA(n){B.useContext(Qr).static||B.useLayoutEffect(n)}function wA(){let{isDataRoute:n}=B.useContext(Jr);return n?sk():X3()}function X3(){Tt(Md(),"useNavigate() may be used only in the context of a <Router> component.");let n=B.useContext(lc),{basename:e,navigator:r}=B.useContext(Qr),{matches:o}=B.useContext(Jr),{pathname:a}=Po(),l=JSON.stringify(pA(o)),u=B.useRef(!1);return bA(()=>{u.current=!0}),B.useCallback((m,p={})=>{if(Kr(u.current,yA),!u.current)return;if(typeof m=="number"){r.go(m);return}let g=gA(m,JSON.parse(l),a,p.relative==="path");n==null&&e!=="/"&&(g.pathname=g.pathname==="/"?e:Do([e,g.pathname])),(p.replace?r.replace:r.push)(g,p.state,p)},[e,r,l,a,n])}B.createContext(null);function W3(){let{matches:n}=B.useContext(Jr),e=n[n.length-1];return e?e.params:{}}function Dd(n,{relative:e}={}){let{matches:r}=B.useContext(Jr),{pathname:o}=Po(),a=JSON.stringify(pA(r));return B.useMemo(()=>gA(n,JSON.parse(a),o,e==="path"),[n,a,o,e])}function K3(n,e){return _A(n,e)}function _A(n,e,r,o){var C;Tt(Md(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:a}=B.useContext(Qr),{matches:l}=B.useContext(Jr),u=l[l.length-1],f=u?u.params:{},m=u?u.pathname:"/",p=u?u.pathnameBase:"/",g=u&&u.route;{let M=g&&g.path||"";SA(m,!g||M.endsWith("*")||M.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${m}" (under <Route path="${M}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${M}"> to <Route path="${M==="/"?"*":`${M}/*`}">.`)}let v=Po(),y;if(e){let M=typeof e=="string"?sc(e):e;Tt(p==="/"||((C=M.pathname)==null?void 0:C.startsWith(p)),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${p}" but pathname "${M.pathname}" was given in the \`location\` prop.`),y=M}else y=v;let b=y.pathname||"/",S=b;if(p!=="/"){let M=p.replace(/^\//,"").split("/");S="/"+b.replace(/^\//,"").split("/").slice(M.length).join("/")}let j=fA(n,{pathname:S});Kr(g||j!=null,`No routes matched location "${y.pathname}${y.search}${y.hash}" `),Kr(j==null||j[j.length-1].route.element!==void 0||j[j.length-1].route.Component!==void 0||j[j.length-1].route.lazy!==void 0,`Matched leaf route at location "${y.pathname}${y.search}${y.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let E=tk(j&&j.map(M=>Object.assign({},M,{params:Object.assign({},f,M.params),pathname:Do([p,a.encodeLocation?a.encodeLocation(M.pathname).pathname:M.pathname]),pathnameBase:M.pathnameBase==="/"?p:Do([p,a.encodeLocation?a.encodeLocation(M.pathnameBase).pathname:M.pathnameBase])})),l,r,o);return e&&E?B.createElement(Cd.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",...y},navigationType:"POP"}},E):E}function Z3(){let n=ak(),e=H3(n)?`${n.status} ${n.statusText}`:n instanceof Error?n.message:JSON.stringify(n),r=n instanceof Error?n.stack:null,o="rgba(200,200,200, 0.5)",a={padding:"0.5rem",backgroundColor:o},l={padding:"2px 4px",backgroundColor:o},u=null;return console.error("Error handled by React Router default ErrorBoundary:",n),u=B.createElement(B.Fragment,null,B.createElement("p",null,"💿 Hey developer 👋"),B.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",B.createElement("code",{style:l},"ErrorBoundary")," or"," ",B.createElement("code",{style:l},"errorElement")," prop on your route.")),B.createElement(B.Fragment,null,B.createElement("h2",null,"Unexpected Application Error!"),B.createElement("h3",{style:{fontStyle:"italic"}},e),r?B.createElement("pre",{style:a},r):null,u)}var Q3=B.createElement(Z3,null),J3=class extends B.Component{constructor(n){super(n),this.state={location:n.location,revalidation:n.revalidation,error:n.error}}static getDerivedStateFromError(n){return{error:n}}static getDerivedStateFromProps(n,e){return e.location!==n.location||e.revalidation!=="idle"&&n.revalidation==="idle"?{error:n.error,location:n.location,revalidation:n.revalidation}:{error:n.error!==void 0?n.error:e.error,location:e.location,revalidation:n.revalidation||e.revalidation}}componentDidCatch(n,e){console.error("React Router caught the following error during render",n,e)}render(){return this.state.error!==void 0?B.createElement(Jr.Provider,{value:this.props.routeContext},B.createElement(Kv.Provider,{value:this.state.error,children:this.props.component})):this.props.children}};function ek({routeContext:n,match:e,children:r}){let o=B.useContext(lc);return o&&o.static&&o.staticContext&&(e.route.errorElement||e.route.ErrorBoundary)&&(o.staticContext._deepestRenderedBoundaryId=e.route.id),B.createElement(Jr.Provider,{value:n},r)}function tk(n,e=[],r=null,o=null){if(n==null){if(!r)return null;if(r.errors)n=r.matches;else if(e.length===0&&!r.initialized&&r.matches.length>0)n=r.matches;else return null}let a=n,l=r==null?void 0:r.errors;if(l!=null){let m=a.findIndex(p=>p.route.id&&(l==null?void 0:l[p.route.id])!==void 0);Tt(m>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(l).join(",")}`),a=a.slice(0,Math.min(a.length,m+1))}let u=!1,f=-1;if(r)for(let m=0;m<a.length;m++){let p=a[m];if((p.route.HydrateFallback||p.route.hydrateFallbackElement)&&(f=m),p.route.id){let{loaderData:g,errors:v}=r,y=p.route.loader&&!g.hasOwnProperty(p.route.id)&&(!v||v[p.route.id]===void 0);if(p.route.lazy||y){u=!0,f>=0?a=a.slice(0,f+1):a=[a[0]];break}}}return a.reduceRight((m,p,g)=>{let v,y=!1,b=null,S=null;r&&(v=l&&p.route.id?l[p.route.id]:void 0,b=p.route.errorElement||Q3,u&&(f<0&&g===0?(SA("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),y=!0,S=null):f===g&&(y=!0,S=p.route.hydrateFallbackElement||null)));let j=e.concat(a.slice(0,g+1)),E=()=>{let C;return v?C=b:y?C=S:p.route.Component?C=B.createElement(p.route.Component,null):p.route.element?C=p.route.element:C=m,B.createElement(ek,{match:p,routeContext:{outlet:m,matches:j,isDataRoute:r!=null},children:C})};return r&&(p.route.ErrorBoundary||p.route.errorElement||g===0)?B.createElement(J3,{location:r.location,revalidation:r.revalidation,component:b,error:v,children:E(),routeContext:{outlet:null,matches:j,isDataRoute:!0}}):E()},null)}function Zv(n){return`${n} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function nk(n){let e=B.useContext(lc);return Tt(e,Zv(n)),e}function ik(n){let e=B.useContext(Um);return Tt(e,Zv(n)),e}function rk(n){let e=B.useContext(Jr);return Tt(e,Zv(n)),e}function Qv(n){let e=rk(n),r=e.matches[e.matches.length-1];return Tt(r.route.id,`${n} can only be used on routes that contain a unique "id"`),r.route.id}function ok(){return Qv("useRouteId")}function ak(){var o;let n=B.useContext(Kv),e=ik("useRouteError"),r=Qv("useRouteError");return n!==void 0?n:(o=e.errors)==null?void 0:o[r]}function sk(){let{router:n}=nk("useNavigate"),e=Qv("useNavigate"),r=B.useRef(!1);return bA(()=>{r.current=!0}),B.useCallback(async(a,l={})=>{Kr(r.current,yA),r.current&&(typeof a=="number"?n.navigate(a):await n.navigate(a,{fromRouteId:e,...l}))},[n,e])}var l_={};function SA(n,e,r){!e&&!l_[n]&&(l_[n]=!0,Kr(!1,r))}B.memo(lk);function lk({routes:n,future:e,state:r}){return _A(n,void 0,r,e)}function Ut(n){Tt(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function ck({basename:n="/",children:e=null,location:r,navigationType:o="POP",navigator:a,static:l=!1}){Tt(!Md(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let u=n.replace(/^\/*/,"/"),f=B.useMemo(()=>({basename:u,navigator:a,static:l,future:{}}),[u,a,l]);typeof r=="string"&&(r=sc(r));let{pathname:m="/",search:p="",hash:g="",state:v=null,key:y="default"}=r,b=B.useMemo(()=>{let S=zo(m,u);return S==null?null:{location:{pathname:S,search:p,hash:g,state:v,key:y},navigationType:o}},[u,m,p,g,v,y,o]);return Kr(b!=null,`<Router basename="${u}"> is not able to match the URL "${m}${p}${g}" because it does not start with the basename, so the <Router> won't render anything.`),b==null?null:B.createElement(Qr.Provider,{value:f},B.createElement(Cd.Provider,{children:e,value:b}))}function uk({children:n,location:e}){return K3(Ux(n),e)}function Ux(n,e=[]){let r=[];return B.Children.forEach(n,(o,a)=>{if(!B.isValidElement(o))return;let l=[...e,a];if(o.type===B.Fragment){r.push.apply(r,Ux(o.props.children,l));return}Tt(o.type===Ut,`[${typeof o.type=="string"?o.type:o.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),Tt(!o.props.index||!o.props.children,"An index route cannot have child routes.");let u={id:o.props.id||l.join("-"),caseSensitive:o.props.caseSensitive,element:o.props.element,Component:o.props.Component,index:o.props.index,path:o.props.path,loader:o.props.loader,action:o.props.action,hydrateFallbackElement:o.props.hydrateFallbackElement,HydrateFallback:o.props.HydrateFallback,errorElement:o.props.errorElement,ErrorBoundary:o.props.ErrorBoundary,hasErrorBoundary:o.props.hasErrorBoundary===!0||o.props.ErrorBoundary!=null||o.props.errorElement!=null,shouldRevalidate:o.props.shouldRevalidate,handle:o.props.handle,lazy:o.props.lazy};o.props.children&&(u.children=Ux(o.props.children,l)),r.push(u)}),r}var Hh="get",Yh="application/x-www-form-urlencoded";function Bm(n){return n!=null&&typeof n.tagName=="string"}function dk(n){return Bm(n)&&n.tagName.toLowerCase()==="button"}function fk(n){return Bm(n)&&n.tagName.toLowerCase()==="form"}function hk(n){return Bm(n)&&n.tagName.toLowerCase()==="input"}function mk(n){return!!(n.metaKey||n.altKey||n.ctrlKey||n.shiftKey)}function pk(n,e){return n.button===0&&(!e||e==="_self")&&!mk(n)}var qf=null;function gk(){if(qf===null)try{new FormData(document.createElement("form"),0),qf=!1}catch{qf=!0}return qf}var xk=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function m0(n){return n!=null&&!xk.has(n)?(Kr(!1,`"${n}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Yh}"`),null):n}function vk(n,e){let r,o,a,l,u;if(fk(n)){let f=n.getAttribute("action");o=f?zo(f,e):null,r=n.getAttribute("method")||Hh,a=m0(n.getAttribute("enctype"))||Yh,l=new FormData(n)}else if(dk(n)||hk(n)&&(n.type==="submit"||n.type==="image")){let f=n.form;if(f==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let m=n.getAttribute("formaction")||f.getAttribute("action");if(o=m?zo(m,e):null,r=n.getAttribute("formmethod")||f.getAttribute("method")||Hh,a=m0(n.getAttribute("formenctype"))||m0(f.getAttribute("enctype"))||Yh,l=new FormData(f,n),!gk()){let{name:p,type:g,value:v}=n;if(g==="image"){let y=p?`${p}.`:"";l.append(`${y}x`,"0"),l.append(`${y}y`,"0")}else p&&l.append(p,v)}}else{if(Bm(n))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');r=Hh,o=null,a=Yh,u=n}return l&&a==="text/plain"&&(u=l,l=void 0),{action:o,method:r.toLowerCase(),encType:a,formData:l,body:u}}function Jv(n,e){if(n===!1||n===null||typeof n>"u")throw new Error(e)}async function yk(n,e){if(n.id in e)return e[n.id];try{let r=await import(n.module);return e[n.id]=r,r}catch(r){return console.error(`Error loading route module \`${n.module}\`, reloading page...`),console.error(r),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function bk(n){return n==null?!1:n.href==null?n.rel==="preload"&&typeof n.imageSrcSet=="string"&&typeof n.imageSizes=="string":typeof n.rel=="string"&&typeof n.href=="string"}async function wk(n,e,r){let o=await Promise.all(n.map(async a=>{let l=e.routes[a.route.id];if(l){let u=await yk(l,r);return u.links?u.links():[]}return[]}));return Ak(o.flat(1).filter(bk).filter(a=>a.rel==="stylesheet"||a.rel==="preload").map(a=>a.rel==="stylesheet"?{...a,rel:"prefetch",as:"style"}:{...a,rel:"prefetch"}))}function c_(n,e,r,o,a,l){let u=(m,p)=>r[p]?m.route.id!==r[p].route.id:!0,f=(m,p)=>{var g;return r[p].pathname!==m.pathname||((g=r[p].route.path)==null?void 0:g.endsWith("*"))&&r[p].params["*"]!==m.params["*"]};return l==="assets"?e.filter((m,p)=>u(m,p)||f(m,p)):l==="data"?e.filter((m,p)=>{var v;let g=o.routes[m.route.id];if(!g||!g.hasLoader)return!1;if(u(m,p)||f(m,p))return!0;if(m.route.shouldRevalidate){let y=m.route.shouldRevalidate({currentUrl:new URL(a.pathname+a.search+a.hash,window.origin),currentParams:((v=r[0])==null?void 0:v.params)||{},nextUrl:new URL(n,window.origin),nextParams:m.params,defaultShouldRevalidate:!0});if(typeof y=="boolean")return y}return!0}):[]}function _k(n,e,{includeHydrateFallback:r}={}){return Sk(n.map(o=>{let a=e.routes[o.route.id];if(!a)return[];let l=[a.module];return a.clientActionModule&&(l=l.concat(a.clientActionModule)),a.clientLoaderModule&&(l=l.concat(a.clientLoaderModule)),r&&a.hydrateFallbackModule&&(l=l.concat(a.hydrateFallbackModule)),a.imports&&(l=l.concat(a.imports)),l}).flat(1))}function Sk(n){return[...new Set(n)]}function jk(n){let e={},r=Object.keys(n).sort();for(let o of r)e[o]=n[o];return e}function Ak(n,e){let r=new Set;return new Set(e),n.reduce((o,a)=>{let l=JSON.stringify(jk(a));return r.has(l)||(r.add(l),o.push({key:l,link:a})),o},[])}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");var Tk=new Set([100,101,204,205]);function Ek(n,e){let r=typeof n=="string"?new URL(n,typeof window>"u"?"server://singlefetch/":window.location.origin):n;return r.pathname==="/"?r.pathname="_root.data":e&&zo(r.pathname,e)==="/"?r.pathname=`${e.replace(/\/$/,"")}/_root.data`:r.pathname=`${r.pathname.replace(/\/$/,"")}.data`,r}function jA(){let n=B.useContext(lc);return Jv(n,"You must render this element inside a <DataRouterContext.Provider> element"),n}function Ck(){let n=B.useContext(Um);return Jv(n,"You must render this element inside a <DataRouterStateContext.Provider> element"),n}var ey=B.createContext(void 0);ey.displayName="FrameworkContext";function AA(){let n=B.useContext(ey);return Jv(n,"You must render this element inside a <HydratedRouter> element"),n}function Mk(n,e){let r=B.useContext(ey),[o,a]=B.useState(!1),[l,u]=B.useState(!1),{onFocus:f,onBlur:m,onMouseEnter:p,onMouseLeave:g,onTouchStart:v}=e,y=B.useRef(null);B.useEffect(()=>{if(n==="render"&&u(!0),n==="viewport"){let j=C=>{C.forEach(M=>{u(M.isIntersecting)})},E=new IntersectionObserver(j,{threshold:.5});return y.current&&E.observe(y.current),()=>{E.disconnect()}}},[n]),B.useEffect(()=>{if(o){let j=setTimeout(()=>{u(!0)},100);return()=>{clearTimeout(j)}}},[o]);let b=()=>{a(!0)},S=()=>{a(!1),u(!1)};return r?n!=="intent"?[l,y,{}]:[l,y,{onFocus:du(f,b),onBlur:du(m,S),onMouseEnter:du(p,b),onMouseLeave:du(g,S),onTouchStart:du(v,b)}]:[!1,y,{}]}function du(n,e){return r=>{n&&n(r),r.defaultPrevented||e(r)}}function Dk({page:n,...e}){let{router:r}=jA(),o=B.useMemo(()=>fA(r.routes,n,r.basename),[r.routes,n,r.basename]);return o?B.createElement(Rk,{page:n,matches:o,...e}):null}function kk(n){let{manifest:e,routeModules:r}=AA(),[o,a]=B.useState([]);return B.useEffect(()=>{let l=!1;return wk(n,e,r).then(u=>{l||a(u)}),()=>{l=!0}},[n,e,r]),o}function Rk({page:n,matches:e,...r}){let o=Po(),{manifest:a,routeModules:l}=AA(),{basename:u}=jA(),{loaderData:f,matches:m}=Ck(),p=B.useMemo(()=>c_(n,e,m,a,o,"data"),[n,e,m,a,o]),g=B.useMemo(()=>c_(n,e,m,a,o,"assets"),[n,e,m,a,o]),v=B.useMemo(()=>{if(n===o.pathname+o.search+o.hash)return[];let S=new Set,j=!1;if(e.forEach(C=>{var D;let M=a.routes[C.route.id];!M||!M.hasLoader||(!p.some(R=>R.route.id===C.route.id)&&C.route.id in f&&((D=l[C.route.id])!=null&&D.shouldRevalidate)||M.hasClientLoader?j=!0:S.add(C.route.id))}),S.size===0)return[];let E=Ek(n,u);return j&&S.size>0&&E.searchParams.set("_routes",e.filter(C=>S.has(C.route.id)).map(C=>C.route.id).join(",")),[E.pathname+E.search]},[u,f,o,a,p,e,n,l]),y=B.useMemo(()=>_k(g,a),[g,a]),b=kk(g);return B.createElement(B.Fragment,null,v.map(S=>B.createElement("link",{key:S,rel:"prefetch",as:"fetch",href:S,...r})),y.map(S=>B.createElement("link",{key:S,rel:"modulepreload",href:S,...r})),b.map(({key:S,link:j})=>B.createElement("link",{key:S,...j})))}function zk(...n){return e=>{n.forEach(r=>{typeof r=="function"?r(e):r!=null&&(r.current=e)})}}var TA=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{TA&&(window.__reactRouterVersion="7.6.2")}catch{}function Ok({basename:n,children:e,window:r}){let o=B.useRef();o.current==null&&(o.current=b3({window:r,v5Compat:!0}));let a=o.current,[l,u]=B.useState({action:a.action,location:a.location}),f=B.useCallback(m=>{B.startTransition(()=>u(m))},[u]);return B.useLayoutEffect(()=>a.listen(f),[a,f]),B.createElement(ck,{basename:n,children:e,location:l.location,navigationType:l.action,navigator:a})}var EA=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Rt=B.forwardRef(function({onClick:e,discover:r="render",prefetch:o="none",relative:a,reloadDocument:l,replace:u,state:f,target:m,to:p,preventScrollReset:g,viewTransition:v,...y},b){let{basename:S}=B.useContext(Qr),j=typeof p=="string"&&EA.test(p),E,C=!1;if(typeof p=="string"&&j&&(E=p,TA))try{let P=new URL(window.location.href),Z=p.startsWith("//")?new URL(P.protocol+p):new URL(p),W=zo(Z.pathname,S);Z.origin===P.origin&&W!=null?p=W+Z.search+Z.hash:C=!0}catch{Kr(!1,`<Link to="${p}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}let M=q3(p,{relative:a}),[D,R,k]=Mk(o,y),N=Bk(p,{replace:u,state:f,target:m,preventScrollReset:g,relative:a,viewTransition:v});function O(P){e&&e(P),P.defaultPrevented||N(P)}let U=B.createElement("a",{...y,...k,href:E||M,onClick:C||l?e:O,ref:zk(b,R),target:m,"data-discover":!j&&r==="render"?"true":void 0});return D&&!j?B.createElement(B.Fragment,null,U,B.createElement(Dk,{page:M})):U});Rt.displayName="Link";var Nk=B.forwardRef(function({"aria-current":e="page",caseSensitive:r=!1,className:o="",end:a=!1,style:l,to:u,viewTransition:f,children:m,...p},g){let v=Dd(u,{relative:p.relative}),y=Po(),b=B.useContext(Um),{navigator:S,basename:j}=B.useContext(Qr),E=b!=null&&Hk(v)&&f===!0,C=S.encodeLocation?S.encodeLocation(v).pathname:v.pathname,M=y.pathname,D=b&&b.navigation&&b.navigation.location?b.navigation.location.pathname:null;r||(M=M.toLowerCase(),D=D?D.toLowerCase():null,C=C.toLowerCase()),D&&j&&(D=zo(D,j)||D);const R=C!=="/"&&C.endsWith("/")?C.length-1:C.length;let k=M===C||!a&&M.startsWith(C)&&M.charAt(R)==="/",N=D!=null&&(D===C||!a&&D.startsWith(C)&&D.charAt(C.length)==="/"),O={isActive:k,isPending:N,isTransitioning:E},U=k?e:void 0,P;typeof o=="function"?P=o(O):P=[o,k?"active":null,N?"pending":null,E?"transitioning":null].filter(Boolean).join(" ");let Z=typeof l=="function"?l(O):l;return B.createElement(Rt,{...p,"aria-current":U,className:P,ref:g,style:Z,to:u,viewTransition:f},typeof m=="function"?m(O):m)});Nk.displayName="NavLink";var Lk=B.forwardRef(({discover:n="render",fetcherKey:e,navigate:r,reloadDocument:o,replace:a,state:l,method:u=Hh,action:f,onSubmit:m,relative:p,preventScrollReset:g,viewTransition:v,...y},b)=>{let S=Vk(),j=Fk(f,{relative:p}),E=u.toLowerCase()==="get"?"get":"post",C=typeof f=="string"&&EA.test(f),M=D=>{if(m&&m(D),D.defaultPrevented)return;D.preventDefault();let R=D.nativeEvent.submitter,k=(R==null?void 0:R.getAttribute("formmethod"))||u;S(R||D.currentTarget,{fetcherKey:e,method:k,navigate:r,replace:a,state:l,relative:p,preventScrollReset:g,viewTransition:v})};return B.createElement("form",{ref:b,method:E,action:j,onSubmit:o?m:M,...y,"data-discover":!C&&n==="render"?"true":void 0})});Lk.displayName="Form";function Uk(n){return`${n} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function CA(n){let e=B.useContext(lc);return Tt(e,Uk(n)),e}function Bk(n,{target:e,replace:r,state:o,preventScrollReset:a,relative:l,viewTransition:u}={}){let f=wA(),m=Po(),p=Dd(n,{relative:l});return B.useCallback(g=>{if(pk(g,e)){g.preventDefault();let v=r!==void 0?r:ld(m)===ld(p);f(n,{replace:v,state:o,preventScrollReset:a,relative:l,viewTransition:u})}},[m,f,p,r,o,e,n,a,l,u])}var $k=0,Pk=()=>`__${String(++$k)}__`;function Vk(){let{router:n}=CA("useSubmit"),{basename:e}=B.useContext(Qr),r=ok();return B.useCallback(async(o,a={})=>{let{action:l,method:u,encType:f,formData:m,body:p}=vk(o,e);if(a.navigate===!1){let g=a.fetcherKey||Pk();await n.fetch(g,r,a.action||l,{preventScrollReset:a.preventScrollReset,formData:m,body:p,formMethod:a.method||u,formEncType:a.encType||f,flushSync:a.flushSync})}else await n.navigate(a.action||l,{preventScrollReset:a.preventScrollReset,formData:m,body:p,formMethod:a.method||u,formEncType:a.encType||f,replace:a.replace,state:a.state,fromRouteId:r,flushSync:a.flushSync,viewTransition:a.viewTransition})},[n,e,r])}function Fk(n,{relative:e}={}){let{basename:r}=B.useContext(Qr),o=B.useContext(Jr);Tt(o,"useFormAction must be used inside a RouteContext");let[a]=o.matches.slice(-1),l={...Dd(n||".",{relative:e})},u=Po();if(n==null){l.search=u.search;let f=new URLSearchParams(l.search),m=f.getAll("index");if(m.some(g=>g==="")){f.delete("index"),m.filter(v=>v).forEach(v=>f.append("index",v));let g=f.toString();l.search=g?`?${g}`:""}}return(!n||n===".")&&a.route.index&&(l.search=l.search?l.search.replace(/^\?/,"?index&"):"?index"),r!=="/"&&(l.pathname=l.pathname==="/"?r:Do([r,l.pathname])),ld(l)}function Hk(n,e={}){let r=B.useContext(vA);Tt(r!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:o}=CA("useViewTransitionState"),a=Dd(n,{relative:e.relative});if(!r.isTransitioning)return!1;let l=zo(r.currentLocation.pathname,o)||r.currentLocation.pathname,u=zo(r.nextLocation.pathname,o)||r.nextLocation.pathname;return um(a.pathname,u)!=null||um(a.pathname,l)!=null}[...Tk];var kn=function(){return kn=Object.assign||function(e){for(var r,o=1,a=arguments.length;o<a;o++){r=arguments[o];for(var l in r)Object.prototype.hasOwnProperty.call(r,l)&&(e[l]=r[l])}return e},kn.apply(this,arguments)};function Gl(n,e,r){if(r||arguments.length===2)for(var o=0,a=e.length,l;o<a;o++)(l||!(o in e))&&(l||(l=Array.prototype.slice.call(e,0,o)),l[o]=e[o]);return n.concat(l||Array.prototype.slice.call(e))}var pt="-ms-",Fu="-moz-",Ze="-webkit-",MA="comm",$m="rule",ty="decl",Yk="@import",DA="@keyframes",Gk="@layer",kA=Math.abs,ny=String.fromCharCode,Bx=Object.assign;function Ik(n,e){return dn(n,0)^45?(((e<<2^dn(n,0))<<2^dn(n,1))<<2^dn(n,2))<<2^dn(n,3):0}function RA(n){return n.trim()}function So(n,e){return(n=e.exec(n))?n[0]:n}function Me(n,e,r){return n.replace(e,r)}function Gh(n,e,r){return n.indexOf(e,r)}function dn(n,e){return n.charCodeAt(e)|0}function Il(n,e,r){return n.slice(e,r)}function Nr(n){return n.length}function zA(n){return n.length}function Ru(n,e){return e.push(n),n}function qk(n,e){return n.map(e).join("")}function u_(n,e){return n.filter(function(r){return!So(r,e)})}var Pm=1,ql=1,OA=0,lr=0,Zt=0,cc="";function Vm(n,e,r,o,a,l,u,f){return{value:n,root:e,parent:r,type:o,props:a,children:l,line:Pm,column:ql,length:u,return:"",siblings:f}}function ma(n,e){return Bx(Vm("",null,null,"",null,null,0,n.siblings),n,{length:-n.length},e)}function gl(n){for(;n.root;)n=ma(n.root,{children:[n]});Ru(n,n.siblings)}function Xk(){return Zt}function Wk(){return Zt=lr>0?dn(cc,--lr):0,ql--,Zt===10&&(ql=1,Pm--),Zt}function wr(){return Zt=lr<OA?dn(cc,lr++):0,ql++,Zt===10&&(ql=1,Pm++),Zt}function bs(){return dn(cc,lr)}function Ih(){return lr}function Fm(n,e){return Il(cc,n,e)}function $x(n){switch(n){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function Kk(n){return Pm=ql=1,OA=Nr(cc=n),lr=0,[]}function Zk(n){return cc="",n}function p0(n){return RA(Fm(lr-1,Px(n===91?n+2:n===40?n+1:n)))}function Qk(n){for(;(Zt=bs())&&Zt<33;)wr();return $x(n)>2||$x(Zt)>3?"":" "}function Jk(n,e){for(;--e&&wr()&&!(Zt<48||Zt>102||Zt>57&&Zt<65||Zt>70&&Zt<97););return Fm(n,Ih()+(e<6&&bs()==32&&wr()==32))}function Px(n){for(;wr();)switch(Zt){case n:return lr;case 34:case 39:n!==34&&n!==39&&Px(Zt);break;case 40:n===41&&Px(n);break;case 92:wr();break}return lr}function eR(n,e){for(;wr()&&n+Zt!==57;)if(n+Zt===84&&bs()===47)break;return"/*"+Fm(e,lr-1)+"*"+ny(n===47?n:wr())}function tR(n){for(;!$x(bs());)wr();return Fm(n,lr)}function nR(n){return Zk(qh("",null,null,null,[""],n=Kk(n),0,[0],n))}function qh(n,e,r,o,a,l,u,f,m){for(var p=0,g=0,v=u,y=0,b=0,S=0,j=1,E=1,C=1,M=0,D="",R=a,k=l,N=o,O=D;E;)switch(S=M,M=wr()){case 40:if(S!=108&&dn(O,v-1)==58){Gh(O+=Me(p0(M),"&","&\f"),"&\f",kA(p?f[p-1]:0))!=-1&&(C=-1);break}case 34:case 39:case 91:O+=p0(M);break;case 9:case 10:case 13:case 32:O+=Qk(S);break;case 92:O+=Jk(Ih()-1,7);continue;case 47:switch(bs()){case 42:case 47:Ru(iR(eR(wr(),Ih()),e,r,m),m);break;default:O+="/"}break;case 123*j:f[p++]=Nr(O)*C;case 125*j:case 59:case 0:switch(M){case 0:case 125:E=0;case 59+g:C==-1&&(O=Me(O,/\f/g,"")),b>0&&Nr(O)-v&&Ru(b>32?f_(O+";",o,r,v-1,m):f_(Me(O," ","")+";",o,r,v-2,m),m);break;case 59:O+=";";default:if(Ru(N=d_(O,e,r,p,g,a,f,D,R=[],k=[],v,l),l),M===123)if(g===0)qh(O,e,N,N,R,l,v,f,k);else switch(y===99&&dn(O,3)===110?100:y){case 100:case 108:case 109:case 115:qh(n,N,N,o&&Ru(d_(n,N,N,0,0,a,f,D,a,R=[],v,k),k),a,k,v,f,o?R:k);break;default:qh(O,N,N,N,[""],k,0,f,k)}}p=g=b=0,j=C=1,D=O="",v=u;break;case 58:v=1+Nr(O),b=S;default:if(j<1){if(M==123)--j;else if(M==125&&j++==0&&Wk()==125)continue}switch(O+=ny(M),M*j){case 38:C=g>0?1:(O+="\f",-1);break;case 44:f[p++]=(Nr(O)-1)*C,C=1;break;case 64:bs()===45&&(O+=p0(wr())),y=bs(),g=v=Nr(D=O+=tR(Ih())),M++;break;case 45:S===45&&Nr(O)==2&&(j=0)}}return l}function d_(n,e,r,o,a,l,u,f,m,p,g,v){for(var y=a-1,b=a===0?l:[""],S=zA(b),j=0,E=0,C=0;j<o;++j)for(var M=0,D=Il(n,y+1,y=kA(E=u[j])),R=n;M<S;++M)(R=RA(E>0?b[M]+" "+D:Me(D,/&\f/g,b[M])))&&(m[C++]=R);return Vm(n,e,r,a===0?$m:f,m,p,g,v)}function iR(n,e,r,o){return Vm(n,e,r,MA,ny(Xk()),Il(n,2,-2),0,o)}function f_(n,e,r,o,a){return Vm(n,e,r,ty,Il(n,0,o),Il(n,o+1,-1),o,a)}function NA(n,e,r){switch(Ik(n,e)){case 5103:return Ze+"print-"+n+n;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 6391:case 5879:case 5623:case 6135:case 4599:case 4855:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:return Ze+n+n;case 4789:return Fu+n+n;case 5349:case 4246:case 4810:case 6968:case 2756:return Ze+n+Fu+n+pt+n+n;case 5936:switch(dn(n,e+11)){case 114:return Ze+n+pt+Me(n,/[svh]\w+-[tblr]{2}/,"tb")+n;case 108:return Ze+n+pt+Me(n,/[svh]\w+-[tblr]{2}/,"tb-rl")+n;case 45:return Ze+n+pt+Me(n,/[svh]\w+-[tblr]{2}/,"lr")+n}case 6828:case 4268:case 2903:return Ze+n+pt+n+n;case 6165:return Ze+n+pt+"flex-"+n+n;case 5187:return Ze+n+Me(n,/(\w+).+(:[^]+)/,Ze+"box-$1$2"+pt+"flex-$1$2")+n;case 5443:return Ze+n+pt+"flex-item-"+Me(n,/flex-|-self/g,"")+(So(n,/flex-|baseline/)?"":pt+"grid-row-"+Me(n,/flex-|-self/g,""))+n;case 4675:return Ze+n+pt+"flex-line-pack"+Me(n,/align-content|flex-|-self/g,"")+n;case 5548:return Ze+n+pt+Me(n,"shrink","negative")+n;case 5292:return Ze+n+pt+Me(n,"basis","preferred-size")+n;case 6060:return Ze+"box-"+Me(n,"-grow","")+Ze+n+pt+Me(n,"grow","positive")+n;case 4554:return Ze+Me(n,/([^-])(transform)/g,"$1"+Ze+"$2")+n;case 6187:return Me(Me(Me(n,/(zoom-|grab)/,Ze+"$1"),/(image-set)/,Ze+"$1"),n,"")+n;case 5495:case 3959:return Me(n,/(image-set\([^]*)/,Ze+"$1$`$1");case 4968:return Me(Me(n,/(.+:)(flex-)?(.*)/,Ze+"box-pack:$3"+pt+"flex-pack:$3"),/s.+-b[^;]+/,"justify")+Ze+n+n;case 4200:if(!So(n,/flex-|baseline/))return pt+"grid-column-align"+Il(n,e)+n;break;case 2592:case 3360:return pt+Me(n,"template-","")+n;case 4384:case 3616:return r&&r.some(function(o,a){return e=a,So(o.props,/grid-\w+-end/)})?~Gh(n+(r=r[e].value),"span",0)?n:pt+Me(n,"-start","")+n+pt+"grid-row-span:"+(~Gh(r,"span",0)?So(r,/\d+/):+So(r,/\d+/)-+So(n,/\d+/))+";":pt+Me(n,"-start","")+n;case 4896:case 4128:return r&&r.some(function(o){return So(o.props,/grid-\w+-start/)})?n:pt+Me(Me(n,"-end","-span"),"span ","")+n;case 4095:case 3583:case 4068:case 2532:return Me(n,/(.+)-inline(.+)/,Ze+"$1$2")+n;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(Nr(n)-1-e>6)switch(dn(n,e+1)){case 109:if(dn(n,e+4)!==45)break;case 102:return Me(n,/(.+:)(.+)-([^]+)/,"$1"+Ze+"$2-$3$1"+Fu+(dn(n,e+3)==108?"$3":"$2-$3"))+n;case 115:return~Gh(n,"stretch",0)?NA(Me(n,"stretch","fill-available"),e,r)+n:n}break;case 5152:case 5920:return Me(n,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(o,a,l,u,f,m,p){return pt+a+":"+l+p+(u?pt+a+"-span:"+(f?m:+m-+l)+p:"")+n});case 4949:if(dn(n,e+6)===121)return Me(n,":",":"+Ze)+n;break;case 6444:switch(dn(n,dn(n,14)===45?18:11)){case 120:return Me(n,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+Ze+(dn(n,14)===45?"inline-":"")+"box$3$1"+Ze+"$2$3$1"+pt+"$2box$3")+n;case 100:return Me(n,":",":"+pt)+n}break;case 5719:case 2647:case 2135:case 3927:case 2391:return Me(n,"scroll-","scroll-snap-")+n}return n}function dm(n,e){for(var r="",o=0;o<n.length;o++)r+=e(n[o],o,n,e)||"";return r}function rR(n,e,r,o){switch(n.type){case Gk:if(n.children.length)break;case Yk:case ty:return n.return=n.return||n.value;case MA:return"";case DA:return n.return=n.value+"{"+dm(n.children,o)+"}";case $m:if(!Nr(n.value=n.props.join(",")))return""}return Nr(r=dm(n.children,o))?n.return=n.value+"{"+r+"}":""}function oR(n){var e=zA(n);return function(r,o,a,l){for(var u="",f=0;f<e;f++)u+=n[f](r,o,a,l)||"";return u}}function aR(n){return function(e){e.root||(e=e.return)&&n(e)}}function sR(n,e,r,o){if(n.length>-1&&!n.return)switch(n.type){case ty:n.return=NA(n.value,n.length,r);return;case DA:return dm([ma(n,{value:Me(n.value,"@","@"+Ze)})],o);case $m:if(n.length)return qk(r=n.props,function(a){switch(So(a,o=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":gl(ma(n,{props:[Me(a,/:(read-\w+)/,":"+Fu+"$1")]})),gl(ma(n,{props:[a]})),Bx(n,{props:u_(r,o)});break;case"::placeholder":gl(ma(n,{props:[Me(a,/:(plac\w+)/,":"+Ze+"input-$1")]})),gl(ma(n,{props:[Me(a,/:(plac\w+)/,":"+Fu+"$1")]})),gl(ma(n,{props:[Me(a,/:(plac\w+)/,pt+"input-$1")]})),gl(ma(n,{props:[a]})),Bx(n,{props:u_(r,o)});break}return""})}}var lR={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,boxFlex:1,boxFlexGroup:1,boxOrdinalGroup:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexPositive:1,flexShrink:1,flexNegative:1,flexOrder:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,msGridRow:1,msGridRowSpan:1,msGridColumn:1,msGridColumnSpan:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1},ji={},Xl=typeof process<"u"&&ji!==void 0&&(ji.REACT_APP_SC_ATTR||ji.SC_ATTR)||"data-styled",LA="active",UA="data-styled-version",Hm="6.1.18",iy=`/*!sc*/
`,fm=typeof window<"u"&&typeof document<"u",cR=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:typeof process<"u"&&ji!==void 0&&ji.REACT_APP_SC_DISABLE_SPEEDY!==void 0&&ji.REACT_APP_SC_DISABLE_SPEEDY!==""?ji.REACT_APP_SC_DISABLE_SPEEDY!=="false"&&ji.REACT_APP_SC_DISABLE_SPEEDY:typeof process<"u"&&ji!==void 0&&ji.SC_DISABLE_SPEEDY!==void 0&&ji.SC_DISABLE_SPEEDY!==""&&ji.SC_DISABLE_SPEEDY!=="false"&&ji.SC_DISABLE_SPEEDY),uR={},Ym=Object.freeze([]),Wl=Object.freeze({});function BA(n,e,r){return r===void 0&&(r=Wl),n.theme!==r.theme&&n.theme||e||r.theme}var $A=new Set(["a","abbr","address","area","article","aside","audio","b","base","bdi","bdo","big","blockquote","body","br","button","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","keygen","label","legend","li","link","main","map","mark","menu","menuitem","meta","meter","nav","noscript","object","ol","optgroup","option","output","p","param","picture","pre","progress","q","rp","rt","ruby","s","samp","script","section","select","small","source","span","strong","style","sub","summary","sup","table","tbody","td","textarea","tfoot","th","thead","time","tr","track","u","ul","use","var","video","wbr","circle","clipPath","defs","ellipse","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","text","tspan"]),dR=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,fR=/(^-|-$)/g;function h_(n){return n.replace(dR,"-").replace(fR,"")}var hR=/(a)(d)/gi,Xf=52,m_=function(n){return String.fromCharCode(n+(n>25?39:97))};function Vx(n){var e,r="";for(e=Math.abs(n);e>Xf;e=e/Xf|0)r=m_(e%Xf)+r;return(m_(e%Xf)+r).replace(hR,"$1-$2")}var g0,PA=5381,Cl=function(n,e){for(var r=e.length;r;)n=33*n^e.charCodeAt(--r);return n},VA=function(n){return Cl(PA,n)};function ry(n){return Vx(VA(n)>>>0)}function mR(n){return n.displayName||n.name||"Component"}function x0(n){return typeof n=="string"&&!0}var FA=typeof Symbol=="function"&&Symbol.for,HA=FA?Symbol.for("react.memo"):60115,pR=FA?Symbol.for("react.forward_ref"):60112,gR={childContextTypes:!0,contextType:!0,contextTypes:!0,defaultProps:!0,displayName:!0,getDefaultProps:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,mixins:!0,propTypes:!0,type:!0},xR={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},YA={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},vR=((g0={})[pR]={$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},g0[HA]=YA,g0);function p_(n){return("type"in(e=n)&&e.type.$$typeof)===HA?YA:"$$typeof"in n?vR[n.$$typeof]:gR;var e}var yR=Object.defineProperty,bR=Object.getOwnPropertyNames,g_=Object.getOwnPropertySymbols,wR=Object.getOwnPropertyDescriptor,_R=Object.getPrototypeOf,x_=Object.prototype;function GA(n,e,r){if(typeof e!="string"){if(x_){var o=_R(e);o&&o!==x_&&GA(n,o,r)}var a=bR(e);g_&&(a=a.concat(g_(e)));for(var l=p_(n),u=p_(e),f=0;f<a.length;++f){var m=a[f];if(!(m in xR||r&&r[m]||u&&m in u||l&&m in l)){var p=wR(e,m);try{yR(n,m,p)}catch{}}}}return n}function Kl(n){return typeof n=="function"}function oy(n){return typeof n=="object"&&"styledComponentId"in n}function hs(n,e){return n&&e?"".concat(n," ").concat(e):n||e||""}function hm(n,e){if(n.length===0)return"";for(var r=n[0],o=1;o<n.length;o++)r+=n[o];return r}function cd(n){return n!==null&&typeof n=="object"&&n.constructor.name===Object.name&&!("props"in n&&n.$$typeof)}function Fx(n,e,r){if(r===void 0&&(r=!1),!r&&!cd(n)&&!Array.isArray(n))return e;if(Array.isArray(e))for(var o=0;o<e.length;o++)n[o]=Fx(n[o],e[o]);else if(cd(e))for(var o in e)n[o]=Fx(n[o],e[o]);return n}function ay(n,e){Object.defineProperty(n,"toString",{value:e})}function kd(n){for(var e=[],r=1;r<arguments.length;r++)e[r-1]=arguments[r];return new Error("An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#".concat(n," for more information.").concat(e.length>0?" Args: ".concat(e.join(", ")):""))}var SR=function(){function n(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e}return n.prototype.indexOfGroup=function(e){for(var r=0,o=0;o<e;o++)r+=this.groupSizes[o];return r},n.prototype.insertRules=function(e,r){if(e>=this.groupSizes.length){for(var o=this.groupSizes,a=o.length,l=a;e>=l;)if((l<<=1)<0)throw kd(16,"".concat(e));this.groupSizes=new Uint32Array(l),this.groupSizes.set(o),this.length=l;for(var u=a;u<l;u++)this.groupSizes[u]=0}for(var f=this.indexOfGroup(e+1),m=(u=0,r.length);u<m;u++)this.tag.insertRule(f,r[u])&&(this.groupSizes[e]++,f++)},n.prototype.clearGroup=function(e){if(e<this.length){var r=this.groupSizes[e],o=this.indexOfGroup(e),a=o+r;this.groupSizes[e]=0;for(var l=o;l<a;l++)this.tag.deleteRule(o)}},n.prototype.getGroup=function(e){var r="";if(e>=this.length||this.groupSizes[e]===0)return r;for(var o=this.groupSizes[e],a=this.indexOfGroup(e),l=a+o,u=a;u<l;u++)r+="".concat(this.tag.getRule(u)).concat(iy);return r},n}(),Xh=new Map,mm=new Map,Wh=1,Wf=function(n){if(Xh.has(n))return Xh.get(n);for(;mm.has(Wh);)Wh++;var e=Wh++;return Xh.set(n,e),mm.set(e,n),e},jR=function(n,e){Wh=e+1,Xh.set(n,e),mm.set(e,n)},AR="style[".concat(Xl,"][").concat(UA,'="').concat(Hm,'"]'),TR=new RegExp("^".concat(Xl,'\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)')),ER=function(n,e,r){for(var o,a=r.split(","),l=0,u=a.length;l<u;l++)(o=a[l])&&n.registerName(e,o)},CR=function(n,e){for(var r,o=((r=e.textContent)!==null&&r!==void 0?r:"").split(iy),a=[],l=0,u=o.length;l<u;l++){var f=o[l].trim();if(f){var m=f.match(TR);if(m){var p=0|parseInt(m[1],10),g=m[2];p!==0&&(jR(g,p),ER(n,g,m[3]),n.getTag().insertRules(p,a)),a.length=0}else a.push(f)}}},v_=function(n){for(var e=document.querySelectorAll(AR),r=0,o=e.length;r<o;r++){var a=e[r];a&&a.getAttribute(Xl)!==LA&&(CR(n,a),a.parentNode&&a.parentNode.removeChild(a))}};function MR(){return typeof __webpack_nonce__<"u"?__webpack_nonce__:null}var IA=function(n){var e=document.head,r=n||e,o=document.createElement("style"),a=function(f){var m=Array.from(f.querySelectorAll("style[".concat(Xl,"]")));return m[m.length-1]}(r),l=a!==void 0?a.nextSibling:null;o.setAttribute(Xl,LA),o.setAttribute(UA,Hm);var u=MR();return u&&o.setAttribute("nonce",u),r.insertBefore(o,l),o},DR=function(){function n(e){this.element=IA(e),this.element.appendChild(document.createTextNode("")),this.sheet=function(r){if(r.sheet)return r.sheet;for(var o=document.styleSheets,a=0,l=o.length;a<l;a++){var u=o[a];if(u.ownerNode===r)return u}throw kd(17)}(this.element),this.length=0}return n.prototype.insertRule=function(e,r){try{return this.sheet.insertRule(r,e),this.length++,!0}catch{return!1}},n.prototype.deleteRule=function(e){this.sheet.deleteRule(e),this.length--},n.prototype.getRule=function(e){var r=this.sheet.cssRules[e];return r&&r.cssText?r.cssText:""},n}(),kR=function(){function n(e){this.element=IA(e),this.nodes=this.element.childNodes,this.length=0}return n.prototype.insertRule=function(e,r){if(e<=this.length&&e>=0){var o=document.createTextNode(r);return this.element.insertBefore(o,this.nodes[e]||null),this.length++,!0}return!1},n.prototype.deleteRule=function(e){this.element.removeChild(this.nodes[e]),this.length--},n.prototype.getRule=function(e){return e<this.length?this.nodes[e].textContent:""},n}(),RR=function(){function n(e){this.rules=[],this.length=0}return n.prototype.insertRule=function(e,r){return e<=this.length&&(this.rules.splice(e,0,r),this.length++,!0)},n.prototype.deleteRule=function(e){this.rules.splice(e,1),this.length--},n.prototype.getRule=function(e){return e<this.length?this.rules[e]:""},n}(),y_=fm,zR={isServer:!fm,useCSSOMInjection:!cR},pm=function(){function n(e,r,o){e===void 0&&(e=Wl),r===void 0&&(r={});var a=this;this.options=kn(kn({},zR),e),this.gs=r,this.names=new Map(o),this.server=!!e.isServer,!this.server&&fm&&y_&&(y_=!1,v_(this)),ay(this,function(){return function(l){for(var u=l.getTag(),f=u.length,m="",p=function(v){var y=function(C){return mm.get(C)}(v);if(y===void 0)return"continue";var b=l.names.get(y),S=u.getGroup(v);if(b===void 0||!b.size||S.length===0)return"continue";var j="".concat(Xl,".g").concat(v,'[id="').concat(y,'"]'),E="";b!==void 0&&b.forEach(function(C){C.length>0&&(E+="".concat(C,","))}),m+="".concat(S).concat(j,'{content:"').concat(E,'"}').concat(iy)},g=0;g<f;g++)p(g);return m}(a)})}return n.registerId=function(e){return Wf(e)},n.prototype.rehydrate=function(){!this.server&&fm&&v_(this)},n.prototype.reconstructWithOptions=function(e,r){return r===void 0&&(r=!0),new n(kn(kn({},this.options),e),this.gs,r&&this.names||void 0)},n.prototype.allocateGSInstance=function(e){return this.gs[e]=(this.gs[e]||0)+1},n.prototype.getTag=function(){return this.tag||(this.tag=(e=function(r){var o=r.useCSSOMInjection,a=r.target;return r.isServer?new RR(a):o?new DR(a):new kR(a)}(this.options),new SR(e)));var e},n.prototype.hasNameForId=function(e,r){return this.names.has(e)&&this.names.get(e).has(r)},n.prototype.registerName=function(e,r){if(Wf(e),this.names.has(e))this.names.get(e).add(r);else{var o=new Set;o.add(r),this.names.set(e,o)}},n.prototype.insertRules=function(e,r,o){this.registerName(e,r),this.getTag().insertRules(Wf(e),o)},n.prototype.clearNames=function(e){this.names.has(e)&&this.names.get(e).clear()},n.prototype.clearRules=function(e){this.getTag().clearGroup(Wf(e)),this.clearNames(e)},n.prototype.clearTag=function(){this.tag=void 0},n}(),OR=/&/g,NR=/^\s*\/\/.*$/gm;function qA(n,e){return n.map(function(r){return r.type==="rule"&&(r.value="".concat(e," ").concat(r.value),r.value=r.value.replaceAll(",",",".concat(e," ")),r.props=r.props.map(function(o){return"".concat(e," ").concat(o)})),Array.isArray(r.children)&&r.type!=="@keyframes"&&(r.children=qA(r.children,e)),r})}function LR(n){var e,r,o,a=Wl,l=a.options,u=l===void 0?Wl:l,f=a.plugins,m=f===void 0?Ym:f,p=function(y,b,S){return S.startsWith(r)&&S.endsWith(r)&&S.replaceAll(r,"").length>0?".".concat(e):y},g=m.slice();g.push(function(y){y.type===$m&&y.value.includes("&")&&(y.props[0]=y.props[0].replace(OR,r).replace(o,p))}),u.prefix&&g.push(sR),g.push(rR);var v=function(y,b,S,j){b===void 0&&(b=""),S===void 0&&(S=""),j===void 0&&(j="&"),e=j,r=b,o=new RegExp("\\".concat(r,"\\b"),"g");var E=y.replace(NR,""),C=nR(S||b?"".concat(S," ").concat(b," { ").concat(E," }"):E);u.namespace&&(C=qA(C,u.namespace));var M=[];return dm(C,oR(g.concat(aR(function(D){return M.push(D)})))),M};return v.hash=m.length?m.reduce(function(y,b){return b.name||kd(15),Cl(y,b.name)},PA).toString():"",v}var UR=new pm,Hx=LR(),XA=fn.createContext({shouldForwardProp:void 0,styleSheet:UR,stylis:Hx});XA.Consumer;fn.createContext(void 0);function Yx(){return B.useContext(XA)}var WA=function(){function n(e,r){var o=this;this.inject=function(a,l){l===void 0&&(l=Hx);var u=o.name+l.hash;a.hasNameForId(o.id,u)||a.insertRules(o.id,u,l(o.rules,u,"@keyframes"))},this.name=e,this.id="sc-keyframes-".concat(e),this.rules=r,ay(this,function(){throw kd(12,String(o.name))})}return n.prototype.getName=function(e){return e===void 0&&(e=Hx),this.name+e.hash},n}(),BR=function(n){return n>="A"&&n<="Z"};function b_(n){for(var e="",r=0;r<n.length;r++){var o=n[r];if(r===1&&o==="-"&&n[0]==="-")return n;BR(o)?e+="-"+o.toLowerCase():e+=o}return e.startsWith("ms-")?"-"+e:e}var KA=function(n){return n==null||n===!1||n===""},ZA=function(n){var e,r,o=[];for(var a in n){var l=n[a];n.hasOwnProperty(a)&&!KA(l)&&(Array.isArray(l)&&l.isCss||Kl(l)?o.push("".concat(b_(a),":"),l,";"):cd(l)?o.push.apply(o,Gl(Gl(["".concat(a," {")],ZA(l),!1),["}"],!1)):o.push("".concat(b_(a),": ").concat((e=a,(r=l)==null||typeof r=="boolean"||r===""?"":typeof r!="number"||r===0||e in lR||e.startsWith("--")?String(r).trim():"".concat(r,"px")),";")))}return o};function _a(n,e,r,o){if(KA(n))return[];if(oy(n))return[".".concat(n.styledComponentId)];if(Kl(n)){if(!Kl(l=n)||l.prototype&&l.prototype.isReactComponent||!e)return[n];var a=n(e);return _a(a,e,r,o)}var l;return n instanceof WA?r?(n.inject(r,o),[n.getName(o)]):[n]:cd(n)?ZA(n):Array.isArray(n)?Array.prototype.concat.apply(Ym,n.map(function(u){return _a(u,e,r,o)})):[n.toString()]}function QA(n){for(var e=0;e<n.length;e+=1){var r=n[e];if(Kl(r)&&!oy(r))return!1}return!0}var $R=VA(Hm),PR=function(){function n(e,r,o){this.rules=e,this.staticRulesId="",this.isStatic=(o===void 0||o.isStatic)&&QA(e),this.componentId=r,this.baseHash=Cl($R,r),this.baseStyle=o,pm.registerId(r)}return n.prototype.generateAndInjectStyles=function(e,r,o){var a=this.baseStyle?this.baseStyle.generateAndInjectStyles(e,r,o):"";if(this.isStatic&&!o.hash)if(this.staticRulesId&&r.hasNameForId(this.componentId,this.staticRulesId))a=hs(a,this.staticRulesId);else{var l=hm(_a(this.rules,e,r,o)),u=Vx(Cl(this.baseHash,l)>>>0);if(!r.hasNameForId(this.componentId,u)){var f=o(l,".".concat(u),void 0,this.componentId);r.insertRules(this.componentId,u,f)}a=hs(a,u),this.staticRulesId=u}else{for(var m=Cl(this.baseHash,o.hash),p="",g=0;g<this.rules.length;g++){var v=this.rules[g];if(typeof v=="string")p+=v;else if(v){var y=hm(_a(v,e,r,o));m=Cl(m,y+g),p+=y}}if(p){var b=Vx(m>>>0);r.hasNameForId(this.componentId,b)||r.insertRules(this.componentId,b,o(p,".".concat(b),void 0,this.componentId)),a=hs(a,b)}}return a},n}(),sy=fn.createContext(void 0);sy.Consumer;var v0={};function VR(n,e,r){var o=oy(n),a=n,l=!x0(n),u=e.attrs,f=u===void 0?Ym:u,m=e.componentId,p=m===void 0?function(R,k){var N=typeof R!="string"?"sc":h_(R);v0[N]=(v0[N]||0)+1;var O="".concat(N,"-").concat(ry(Hm+N+v0[N]));return k?"".concat(k,"-").concat(O):O}(e.displayName,e.parentComponentId):m,g=e.displayName,v=g===void 0?function(R){return x0(R)?"styled.".concat(R):"Styled(".concat(mR(R),")")}(n):g,y=e.displayName&&e.componentId?"".concat(h_(e.displayName),"-").concat(e.componentId):e.componentId||p,b=o&&a.attrs?a.attrs.concat(f).filter(Boolean):f,S=e.shouldForwardProp;if(o&&a.shouldForwardProp){var j=a.shouldForwardProp;if(e.shouldForwardProp){var E=e.shouldForwardProp;S=function(R,k){return j(R,k)&&E(R,k)}}else S=j}var C=new PR(r,y,o?a.componentStyle:void 0);function M(R,k){return function(N,O,U){var P=N.attrs,Z=N.componentStyle,W=N.defaultProps,Y=N.foldedComponentIds,oe=N.styledComponentId,ie=N.target,le=fn.useContext(sy),V=Yx(),I=N.shouldForwardProp||V.shouldForwardProp,te=BA(O,le,W)||Wl,se=function(ge,ue,De){for(var je,Ge=kn(kn({},ue),{className:void 0,theme:De}),Sn=0;Sn<ge.length;Sn+=1){var ft=Kl(je=ge[Sn])?je(Ge):je;for(var rt in ft)Ge[rt]=rt==="className"?hs(Ge[rt],ft[rt]):rt==="style"?kn(kn({},Ge[rt]),ft[rt]):ft[rt]}return ue.className&&(Ge.className=hs(Ge.className,ue.className)),Ge}(P,O,te),A=se.as||ie,X={};for(var ne in se)se[ne]===void 0||ne[0]==="$"||ne==="as"||ne==="theme"&&se.theme===te||(ne==="forwardedAs"?X.as=se.forwardedAs:I&&!I(ne,A)||(X[ne]=se[ne]));var re=function(ge,ue){var De=Yx(),je=ge.generateAndInjectStyles(ue,De.styleSheet,De.stylis);return je}(Z,se),ce=hs(Y,oe);return re&&(ce+=" "+re),se.className&&(ce+=" "+se.className),X[x0(A)&&!$A.has(A)?"class":"className"]=ce,U&&(X.ref=U),B.createElement(A,X)}(D,R,k)}M.displayName=v;var D=fn.forwardRef(M);return D.attrs=b,D.componentStyle=C,D.displayName=v,D.shouldForwardProp=S,D.foldedComponentIds=o?hs(a.foldedComponentIds,a.styledComponentId):"",D.styledComponentId=y,D.target=o?a.target:n,Object.defineProperty(D,"defaultProps",{get:function(){return this._foldedDefaultProps},set:function(R){this._foldedDefaultProps=o?function(k){for(var N=[],O=1;O<arguments.length;O++)N[O-1]=arguments[O];for(var U=0,P=N;U<P.length;U++)Fx(k,P[U],!0);return k}({},a.defaultProps,R):R}}),ay(D,function(){return".".concat(D.styledComponentId)}),l&&GA(D,n,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),D}function w_(n,e){for(var r=[n[0]],o=0,a=e.length;o<a;o+=1)r.push(e[o],n[o+1]);return r}var __=function(n){return Object.assign(n,{isCss:!0})};function ly(n){for(var e=[],r=1;r<arguments.length;r++)e[r-1]=arguments[r];if(Kl(n)||cd(n))return __(_a(w_(Ym,Gl([n],e,!0))));var o=n;return e.length===0&&o.length===1&&typeof o[0]=="string"?_a(o):__(_a(w_(o,e)))}function Gx(n,e,r){if(r===void 0&&(r=Wl),!e)throw kd(1,e);var o=function(a){for(var l=[],u=1;u<arguments.length;u++)l[u-1]=arguments[u];return n(e,r,ly.apply(void 0,Gl([a],l,!1)))};return o.attrs=function(a){return Gx(n,e,kn(kn({},r),{attrs:Array.prototype.concat(r.attrs,a).filter(Boolean)}))},o.withConfig=function(a){return Gx(n,e,kn(kn({},r),a))},o}var JA=function(n){return Gx(VR,n)},w=JA;$A.forEach(function(n){w[n]=JA(n)});var FR=function(){function n(e,r){this.rules=e,this.componentId=r,this.isStatic=QA(e),pm.registerId(this.componentId+1)}return n.prototype.createStyles=function(e,r,o,a){var l=a(hm(_a(this.rules,r,o,a)),""),u=this.componentId+e;o.insertRules(u,u,l)},n.prototype.removeStyles=function(e,r){r.clearRules(this.componentId+e)},n.prototype.renderStyles=function(e,r,o,a){e>2&&pm.registerId(this.componentId+e),this.removeStyles(e,o),this.createStyles(e,r,o,a)},n}();function HR(n){for(var e=[],r=1;r<arguments.length;r++)e[r-1]=arguments[r];var o=ly.apply(void 0,Gl([n],e,!1)),a="sc-global-".concat(ry(JSON.stringify(o))),l=new FR(o,a),u=function(m){var p=Yx(),g=fn.useContext(sy),v=fn.useRef(p.styleSheet.allocateGSInstance(a)).current;return p.styleSheet.server&&f(v,m,p.styleSheet,g,p.stylis),fn.useLayoutEffect(function(){if(!p.styleSheet.server)return f(v,m,p.styleSheet,g,p.stylis),function(){return l.removeStyles(v,p.styleSheet)}},[v,m,p.styleSheet,g,p.stylis]),null};function f(m,p,g,v,y){if(l.isStatic)l.renderStyles(m,uR,g,y);else{var b=kn(kn({},p),{theme:BA(p,v,u.defaultProps)});l.renderStyles(m,b,g,y)}}return fn.memo(u)}function Sr(n){for(var e=[],r=1;r<arguments.length;r++)e[r-1]=arguments[r];var o=hm(ly.apply(void 0,Gl([n],e,!1))),a=ry(o);return new WA(a,o)}const YR=()=>d.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",style:{verticalAlign:"middle"},children:[d.jsx("line",{x1:"3",y1:"8",x2:"21",y2:"8"}),d.jsx("line",{x1:"3",y1:"12",x2:"21",y2:"12"}),d.jsx("line",{x1:"3",y1:"16",x2:"21",y2:"16"})]}),GR=()=>d.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[d.jsx("circle",{cx:"11",cy:"11",r:"7"}),d.jsx("line",{x1:"16.5",y1:"16.5",x2:"21",y2:"21"})]}),IR=w.header`
  background: ${n=>n.$transparent?"rgba(0, 0, 0, 0.25)":"var(--andover-blue, #44b8f3)"};
  backdrop-filter: ${n=>n.$transparent?"blur(12px)":"none"};
  color: ${n=>n.$transparent?"#ffffff":"var(--andover-accent, #ffffff)"};
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  left: 0;
  right: 0;
  position: fixed;
  top: 0;
  padding: 0 3vw;
  height: 70px;
  margin: 0;
  box-sizing: border-box;
  z-index: 9999 !important;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  transition: background 0.3s ease, color 0.3s ease;
`,qR=w(Rt)`
  text-decoration: none;
  color: inherit;
  display: flex;
  align-items: center;
  height: 100%;
`,XR=w.img`
  height: 40px;
  width: auto;
  object-fit: contain;
`,WR=w.nav`
  display: flex;
  align-items: center;
  gap: clamp(1.3rem, 2.6vw, 2.3rem);
  margin-left: auto;
  margin-right: clamp(1.2rem, 2vw, 2rem);
  flex-wrap: nowrap;

  @media (max-width: 1024px) {
    gap: 1.25rem;
  }

  @media (max-width: 900px) {
    display: none;
  }
`,xl=w(Rt)`
  text-decoration: none;
  color: inherit;
  font-size: clamp(0.9rem, 1.1vw, 1rem);
  font-family: var(--andover-font-sans);
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;

  &:hover {
    text-decoration: underline;
    color: inherit;
  }

  /* remove focus box on click; keep focus-visible minimal if needed */
  &:focus { outline: none; }
  &:focus-visible { outline: none; }
`,KR=w.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`,ZR=w.button`
  background: none;
  border: none;
  color: inherit;
  font-family: var(--andover-font-sans);
  font-weight: 600;
  font-size: 0.95rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.35rem;

  &:hover { text-decoration: underline; }
`,QR=w.input`
  border: none;
  border-bottom: 1px solid currentColor;
  background: transparent;
  color: inherit;
  font-size: 1rem;
  padding: 0.2rem 0.5rem;
  outline: none;
  width: 200px;
  &::placeholder { color: currentColor; opacity: 0.8; }
  &::-webkit-search-decoration,
  &::-webkit-search-cancel-button,
  &::-webkit-search-results-button,
  &::-webkit-search-results-decoration { display: none; }
  &::-ms-clear { display: none; }

  @media (max-width: 900px) {
    display: none;
  }
`,JR=({onMenuClick:n})=>{const e=wA(),r=Po(),[o,a]=B.useState(""),[l,u]=B.useState(!1),[f,m]=B.useState(!0),p=v=>{v.key==="Enter"&&o.trim()&&e(`/search?q=${encodeURIComponent(o.trim())}`)},g=r.pathname==="/";return B.useEffect(()=>{if(!g){m(!1);return}const v=document.querySelector(".dmun-hero-section"),y=v?v.offsetHeight:0,b=()=>{window.scrollY>=y?m(!1):m(!0)};return window.addEventListener("scroll",b),b(),()=>window.removeEventListener("scroll",b)},[g]),d.jsx(d.Fragment,{children:d.jsxs(IR,{$transparent:g&&f,children:[d.jsx(qR,{to:"/",children:d.jsx(XR,{src:"/dmun-white-logo.png",alt:"DMUN Foundation Logo"})}),d.jsxs(WR,{children:[d.jsx(xl,{to:"/about",children:"About"}),d.jsx(xl,{to:"/programs",children:"Programs"}),d.jsx(xl,{to:"/advocacy",children:"Advocacy"}),d.jsx(xl,{to:"/research",children:"Research"}),d.jsx(xl,{to:"/newsroom",children:"Newsroom"})]}),d.jsxs(KR,{children:[l&&d.jsx(QR,{autoFocus:!0,value:o,onChange:v=>a(v.target.value),onKeyDown:p,placeholder:"Search..."}),d.jsxs(ZR,{onClick:()=>u(v=>!v),children:[d.jsx(GR,{})," Search"]}),d.jsxs(xl,{as:"button",id:"site-menu-toggle","aria-controls":"site-menu",onClick:n,style:{background:"none",border:"none",cursor:"pointer"},children:[d.jsx(YR,{})," ",d.jsx("span",{style:{marginLeft:8},children:"Menu"})]})]})]})})},ko="#002147",eT="#2BA5F7",e4=w.footer`
  background: var(--andover-blue, ${eT});
  color: ${ko};
  padding: 28px 0 8px;
  font-family: var(--andover-font-serif, "Georgia", serif);
  width: 100%;
`,t4=w.div`
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 4vw;
`,n4=w.div`
  display: flex;
  justify-content: flex-end;
  padding-bottom: 20px;

  @media (max-width: 768px) {
    justify-content: center;
  }
`,i4=w.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  background: rgba(255, 255, 255, 0.08);
  padding: 20px 24px;
  border-radius: 16px;
  box-shadow: 0 6px 20px rgba(0, 33, 71, 0.12);
  text-align: right;
  gap: 14px;
  max-width: 360px;
  box-sizing: border-box;

  @media (max-width: 768px) {
    align-items: center;
    text-align: center;
    width: 100%;
    max-width: 100%;
    padding: 18px 12px;
  }
`,r4=w.h3`
  font-style: italic;
  font-weight: 600;
  font-family: var(--andover-font-serif, "Georgia", serif);
  color: ${ko};
  font-size: 0.95rem;
  margin: 0 0 4px 0;
  opacity: 0.9;

  @media (max-width: 768px) {
    font-size: 0.9rem;
    margin-bottom: 6px;
  }
`,o4=w.div`
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  justify-content: flex-end;
  width: 100%;

  @media (max-width: 768px) {
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 10px;
  }
`,y0=w.a`
  border: 1.5px solid ${ko};
  border-radius: 999px;
  padding: 8px 18px;
  color: ${ko};
  font-size: 0.95rem;
  text-decoration: none;
  font-family: var(--andover-font-sans, "Poppins", sans-serif);
  font-weight: 600;
  background: transparent;
  transition: all 0.25s ease;
  text-align: center;
  box-sizing: border-box;

  &.primary {
    background: #fff;
    color: var(--andover-blue, ${eT});
    border-color: rgba(0, 0, 0, 0.06);
    font-weight: 700;
    box-shadow: 0 4px 12px rgba(0, 33, 71, 0.1);
  }

  &:hover {
    transform: translateY(-1px);
    background: ${ko};
    color: #fff;
    box-shadow: 0 6px 16px rgba(0, 33, 71, 0.18);
  }

  @media (max-width: 768px) {
    width: calc(100% - 32px); /* fixes mobile overflow */
    max-width: 400px;
  }
`,a4=w.div`
  border-bottom: 1px solid rgba(0, 33, 71, 0.25);
  margin: 18px 0 24px 0;
`,s4=w.div`
  display: grid;
  grid-template-columns: 1fr 1.4fr 1fr;
  gap: 24px;
  align-items: start;

  @media (max-width: 900px) {
    grid-template-columns: 1fr 1fr;
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 18px;
  }
`,l4=w.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;

  @media (max-width: 640px) {
    align-items: center;
  }
`,c4=w.img`
  width: 64px;
  height: 64px;
  object-fit: contain;
  margin-bottom: 8px;
`,u4=w.div`
  color: ${ko};
  font-family: var(--andover-font-serif, "Georgia", serif);
  font-size: 1.2rem;
  font-weight: 700;
`,d4=w.div`
  color: ${ko};
  font-family: var(--andover-font-sans, "Poppins", sans-serif);
  font-size: 0.95rem;
  line-height: 1.55;

  p {
    margin: 0 0 8px 0;
  }

  div {
    margin: 6px 0;
  }

  a {
    color: inherit;
    text-decoration: none;
    &:hover {
      text-decoration: underline;
    }
  }
`,f4=w.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 14px;

  @media (max-width: 640px) {
    align-items: center;
  }
`,h4=w.nav`
  display: flex;
  flex-direction: column;
  gap: 6px;
`,vl=w.a`
  color: ${ko};
  font-size: 0.95rem;
  text-decoration: none;
  font-family: var(--andover-font-sans, "Poppins", sans-serif);

  &:hover {
    text-decoration: underline;
  }
`,m4=w.div`
  display: flex;
  gap: 10px;
  align-items: center;
`,b0=w.a`
  width: 36px;
  height: 36px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: rgba(0, 33, 71, 0.08);
  transition: all 0.25s ease;

  &:hover {
    background: rgba(0, 33, 71, 0.18);
  }

  img {
    width: 20px;
    height: 20px;
    object-fit: contain;
  }
`,p4=w.div`
  text-align: center;
  color: ${ko};
  font-family: var(--andover-font-sans, "Poppins", sans-serif);
  font-size: 0.85rem;
  padding: 12px 0 10px;
  border-top: 1px solid rgba(0, 33, 71, 0.25);
  opacity: 0.85;
`,g4=()=>d.jsx(e4,{children:d.jsxs(t4,{children:[d.jsx(n4,{children:d.jsxs(i4,{children:[d.jsx(r4,{children:"Take Action…"}),d.jsxs(o4,{children:[d.jsx(y0,{className:"primary",href:"https://mymun.com","aria-label":"Register for DMUN",children:"Register"}),d.jsx(y0,{href:"/volunteer","aria-label":"Volunteer with DMUN",children:"Volunteer"}),d.jsx(y0,{href:"/donate","aria-label":"Donate to DMUN",children:"Give"})]})]})}),d.jsx(a4,{}),d.jsxs(s4,{children:[d.jsxs(l4,{children:[d.jsx(c4,{src:"/dmun-white-logo.png",alt:"DMUN Foundation Logo"}),d.jsx(u4,{children:"DMUN Foundation"})]}),d.jsxs(d4,{children:[d.jsxs("p",{children:[d.jsx("strong",{children:"The Secretariat of the DMUN Foundation:"}),d.jsx("br",{}),"4th Floor, 12 Gangnamdaero 156-gil, Seoul, Republic of Korea 06035"]}),d.jsxs("p",{children:[d.jsx("strong",{children:"The Liaison Office of the DMUN Foundation in the Americas:"}),d.jsx("br",{}),"Unit 1814, 50 Causeway St., Boston, MA, USA 02114"]}),d.jsx("div",{children:d.jsx("a",{href:"mailto:enquiries@dmun.org",children:"enquiries@dmun.org"})}),d.jsxs("div",{children:["Liaison Office:"," ",d.jsx("a",{href:"tel:+13399278826",children:"+1 (339) 927 8826"})]}),d.jsxs("div",{children:["Secretariat:"," ",d.jsx("a",{href:"tel:+821056968302",children:"+82 10 5696 8302"})]})]}),d.jsxs(f4,{children:[d.jsxs(h4,{"aria-label":"Quick links",children:[d.jsx(vl,{href:"/donor-relations",children:"Donor Relations"}),d.jsx(vl,{href:"/integrity",children:"Integrity"}),d.jsx(vl,{href:"/newsroom",children:"News"}),d.jsx(vl,{href:"/membership",children:"Membership"}),d.jsx(vl,{href:"https://docs.google.com/document/d/1QTCCh-nEZfUvIFdN0KzOfbDRWMk05jKL6IOv9okRB5c/edit?usp=sharing",children:"Privacy Policy"}),d.jsx(vl,{href:"https://docs.google.com/document/d/1QTCCh-nEZfUvIFdN0KzOfbDRWMk05jKL6IOv9okRB5c/edit?usp=sharing",children:"Terms of Use"})]}),d.jsxs(m4,{children:[d.jsx(b0,{href:"https://www.instagram.com/discovermun/",target:"_blank",rel:"noopener noreferrer","aria-label":"Instagram",children:d.jsx("img",{src:"/instagram-icon.png",alt:"Instagram"})}),d.jsx(b0,{href:"https://www.linkedin.com/company/dmun-foundation/",target:"_blank",rel:"noopener noreferrer","aria-label":"LinkedIn",children:d.jsx("img",{src:"/linkedin-icon.png",alt:"LinkedIn"})}),d.jsx(b0,{href:"https://www.youtube.com/@dmunfoundation",target:"_blank",rel:"noopener noreferrer","aria-label":"YouTube",children:d.jsx("img",{src:"/Youtube-icon.png",alt:"YouTube"})})]})]})]}),d.jsxs(p4,{children:["© ",new Date().getFullYear()," DMUN Foundation, All Rights Reserved."]})]})}),x4=Sr`
  from { opacity: 0; transform: translateX(60px); }
  to { opacity: 1; transform: translateX(0); }
`,_r="#002147",ud="#44b8f3",v4="#555",y4=w.div`
  position: fixed;
  inset: 0;
  z-index: 2000;
  display: ${({open:n})=>n?"flex":"none"};
  animation: ${x4} 0.32s cubic-bezier(0.4,0,0.2,1);
  background: rgba(0,0,0,0.35);
  backdrop-filter: blur(3px);
  justify-content: flex-end;
  align-items: stretch;
  overflow: hidden;
`,b4=w.div`
  width: 380px;
  max-width: 100%;
  height: 100vh;
  background: #fff;
  color: ${_r};
  padding: 28px 22px 36px;
  display: flex;
  flex-direction: column;
  box-shadow: -12px 0 30px rgba(0,0,0,0.12);
  overflow-y: auto;
  overflow-x: hidden;
  scrollbar-width: none;
  &::-webkit-scrollbar { display: none; }

  @media (max-width: 768px) {
    width: 100%;
    padding: 20px;
  }
`,w4=w.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
`,_4=w.h1`
  font-family: var(--andover-font-serif);
  font-size: 1.1rem;
  font-weight: 700;
  color: ${_r};
  margin: 0;
`,S4=w.button`
  background: transparent;
  border: none;
  color: ${_r};
  font-size: 1.35rem;
  padding: 6px;
  cursor: pointer;
  transition: color 0.12s ease;
  &:hover { color: ${ud}; }
  &:focus, &:focus-visible { outline: none; box-shadow: none; }
`,j4=w.span`
  font-size: 1.5rem;
  font-weight: bold;
  line-height: 1;
`,A4=w.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(120px, 1fr));
  gap: 12px;
  margin-bottom: 1.2rem;
  width: 100%;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`,T4=w.div`
  border-bottom: 1px solid rgba(0, 0, 0, 0.12);
  margin: 1rem 0 1.3rem 0;
`,Kf=w(Rt)`
  border: 1px solid ${_r};
  border-radius: 20px;
  color: ${_r};
  text-align: center;
  padding: 0.55rem 0.9rem;
  font-weight: 600;
  font-size: 0.95rem;
  text-decoration: none;
  transition: all 0.16s ease;
  &:hover {
    background: ${_r};
    color: #fff;
  }
  &:first-child {
    background: ${ud};
    color: #fff;
    border-color: ${ud};
  }
`,E4=w.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  padding-bottom: 1rem; /* removed extra border-bottom */
  margin-bottom: 0.4rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`,Zf=w.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`,Qf=w.h3`
  font-family: var(--andover-font-serif);
  font-size: 1.02rem;
  font-weight: 700;
  color: ${_r};
  margin: 0 0 0.6rem 0;
`,$n=w(Rt)`
  font-family: var(--andover-font-sans, 'Poppins', sans-serif);
  font-size: 0.98rem;
  color: ${v4};
  text-decoration: none;
  font-weight: 500;
  padding: 6px 0;
  transition: color 0.2s ease;
  &:hover { color: ${_r}; text-decoration: underline; }
`,C4=w.div`
  border-top: 1px solid rgba(0, 0, 0, 0.12);
  margin-top: 0.8rem; /* reduced for tighter connection to 'Publications' */
  padding-top: 0.8rem;
`,M4=w.div`
  color: ${_r};
  font-family: var(--andover-font-sans, 'Poppins', sans-serif);
  font-size: 0.9rem;
  line-height: 1.6;

  & > div {
    margin-bottom: 0.5rem;
  }

  a {
    color: ${_r};
    text-decoration: none;
    transition: color 0.2s ease;
    &:hover { color: ${ud}; text-decoration: underline; }
  }

  .phone-group {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    font-weight: 600;
    white-space: nowrap;
    margin-bottom: 1rem;
  }

  .phone-divider {
    color: rgba(0,0,0,0.35);
  }

  @media (max-width: 768px) {
    font-size: 0.85rem;
    text-align: center;
    .phone-group {
      justify-content: center;
      flex-direction: row;
      gap: 0.3rem;
    }
  }
`,D4=w.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.5rem;
  padding-top: 0.6rem;
  padding-bottom: 40px; /* extra breathing space below icons for perfect finish */

  @media (max-width: 768px) {
    align-items: center;
    padding-bottom: 48px;
  }
`,k4=w.div`
  font-size: 0.85rem;
  font-weight: 500;
  color: ${_r};
  opacity: 0.85;
`,R4=w.div`
  display: flex;
  gap: 0.8rem;
`,w0=w.a`
  width: 34px;
  height: 34px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.06);
  transition: all 0.25s ease;
  &:hover {
    background: ${ud};
    transform: translateY(-2px);
  }
  img {
    width: 18px;
    height: 18px;
    object-fit: contain;
  }
`,z4=({open:n,onClose:e})=>(fn.useEffect(()=>{if(n)return document.body.style.overflow="hidden",()=>{document.body.style.overflow=""}},[n]),d.jsx(y4,{open:n,onClick:r=>{r.target===r.currentTarget&&e()},children:d.jsxs(b4,{children:[d.jsxs(w4,{children:[d.jsx(_4,{children:"DMUN Foundation"}),d.jsx(S4,{onClick:e,"aria-label":"Close menu",children:d.jsx(j4,{children:"✕"})})]}),d.jsxs(A4,{children:[d.jsx(Kf,{to:"/volunteer",onClick:e,children:"Volunteer"}),d.jsx(Kf,{to:"/donate",onClick:e,children:"Donate"}),d.jsx(Kf,{to:"/partner",onClick:e,children:"Partner With Us"}),d.jsx(Kf,{to:"/about",onClick:e,children:"Contact Us"})]}),d.jsx(T4,{}),d.jsxs(E4,{children:[d.jsxs(Zf,{children:[d.jsx(Qf,{children:"Explore"}),d.jsx($n,{to:"/",onClick:e,children:"Home"}),d.jsx($n,{to:"/about",onClick:e,children:"About"}),d.jsx($n,{to:"/programs",onClick:e,children:"Programs"}),d.jsx($n,{to:"/advocacy",onClick:e,children:"Advocacy"}),d.jsx($n,{to:"/research",onClick:e,children:"Research"})]}),d.jsxs(Zf,{children:[d.jsx(Qf,{children:"Get Involved"}),d.jsx($n,{to:"/integrity",onClick:e,children:"Integrity"}),d.jsx($n,{to:"/take-action",onClick:e,children:"Take Action"}),d.jsx($n,{to:"/newsroom",onClick:e,children:"Newsroom"})]}),d.jsxs(Zf,{children:[d.jsx(Qf,{children:"About & Resources"}),d.jsx($n,{to:"/partner",onClick:e,children:"Partner"}),d.jsx($n,{to:"/donor-relations",onClick:e,children:"Donor Relations"}),d.jsx($n,{to:"/mandate",onClick:e,children:"Our Mission"}),d.jsx($n,{to:"/membership",onClick:e,children:"Membership"}),d.jsx($n,{to:"/publications",onClick:e,children:"Publications"})]}),d.jsxs(Zf,{children:[d.jsx(Qf,{children:"For Executives"}),d.jsx($n,{to:"/executive-leadership",onClick:e,children:"Executive Leadership"}),d.jsx($n,{to:"/executives-login",onClick:e,children:"Executives Portal"})]})]}),d.jsxs(C4,{children:[d.jsxs(M4,{children:[d.jsx("div",{children:"DMUN Foundation"}),d.jsx("div",{children:"4th Floor, 12 Gangnamdaero 156-gil, Seoul, Republic of Korea 06035"}),d.jsx("div",{children:"Unit 1814, 50 Causeway St., Boston, MA, USA 02114"}),d.jsx("div",{children:d.jsx("a",{href:"mailto:enquiries@dmun.org",children:"enquiries@dmun.org"})}),d.jsxs("div",{className:"phone-group",children:[d.jsx("a",{href:"tel:+13399278826",children:"+1 (339) 927 8826"}),d.jsx("span",{className:"phone-divider",children:"|"}),d.jsx("a",{href:"tel:+821056968302",children:"+82 10 5696 8302"})]})]}),d.jsxs(D4,{children:[d.jsx(k4,{children:"Connect with us"}),d.jsxs(R4,{children:[d.jsx(w0,{href:"https://www.instagram.com/discovermun/",target:"_blank","aria-label":"Instagram",children:d.jsx("img",{src:"/instagram-icon.png",alt:"Instagram"})}),d.jsx(w0,{href:"https://www.linkedin.com/company/dmun-foundation/",target:"_blank","aria-label":"LinkedIn",children:d.jsx("img",{src:"/linkedin-icon.png",alt:"LinkedIn"})}),d.jsx(w0,{href:"https://www.youtube.com/@dmunfoundation",target:"_blank","aria-label":"YouTube",children:d.jsx("img",{src:"/Youtube-icon.png",alt:"YouTube"})})]})]})]})]})})),tT=Object.freeze({general:Object.freeze({key:"general",label:"General Visitor Experience",description:"Default layout and messaging for all visitors.",theme:{"--andover-blue":"#44b8f3","--andover-dark-blue":"#002147","--andover-accent":"#ffffff"},banner:null,copy:{home:{heroLine1:"Representing Youth,",heroLine2:"Building Leaders.",heroSubheading:"The DMUN Foundation connects young diplomats across the globe to practice negotiation, policy design, and civic leadership.",heroCtaText:"Explore Programs",heroCtaHref:"/programs",heroCallout:"Discover immersive Model UN programs, research labs, and advocacy tracks that build confidence in every participant."}}}),delegate:Object.freeze({key:"delegate",label:"Delegate Experience",description:"Highlights conferences, resources, and upcoming delegate opportunities.",theme:{"--andover-blue":"#1d63ff","--andover-dark-blue":"#071a45","--andover-accent":"#e7efff"},banner:{message:"Delegates: Secure your place at the 2025 Global Leadership Congress — registration closes soon.",ctaText:"View Delegate Brief",ctaHref:"/programs#delegate-labs"},copy:{home:{heroLine1:"Lead the Next Committee,",heroLine2:"Shape Global Debates.",heroSubheading:"Prep for DMUN Global Congress 2025 with exclusive training sprints, mentorship, and live committee simulations.",heroCtaText:"Access Delegate Hub",heroCtaHref:"/executives-login",heroCallout:"Jump into advanced strategy clinics, position paper reviews, and conference briefings curated for competitive delegates."}}}),parent:Object.freeze({key:"parent",label:"Parent Experience",description:"Reassures parents and guardians about student outcomes.",theme:{"--andover-blue":"#1c8c6d","--andover-dark-blue":"#0d3b32","--andover-accent":"#eaf7f3"},banner:{message:"Parents: Help your child build confidence in public speaking and diplomacy with DMUN.",ctaText:"Download Parent Guide",ctaHref:"/programs#family-guide"},copy:{home:{heroLine1:"Grow Their Confidence,",heroLine2:"Celebrate Their Voice.",heroSubheading:"Our research-backed programs nurture communication, critical thinking, and global awareness for every learner.",heroCtaText:"See Family Resources",heroCtaHref:"/donor-relations#resources",heroCallout:"Explore schedules, scholarship support, and testimonials from families watching their students thrive."}}})}),nT=B.createContext(void 0),O4=n=>!n||typeof n!="object"?null:n.personas&&typeof n.personas=="object"?n.personas:n,N4=(n,e)=>{if(!n||typeof n!="object")return null;const r={...n};return(!r.label||typeof r.label!="string")&&(r.label=e),r.description&&typeof r.description!="string"&&(r.description=String(r.description)),r.theme=r.theme&&typeof r.theme=="object"?{...r.theme}:{},r.copy=r.copy&&typeof r.copy=="object"?{...r.copy}:{},r.banner=r.banner&&typeof r.banner=="object"?{...r.banner}:null,r},Hu=()=>Object.entries(tT).reduce((n,[e,r])=>(n[e]={...r,theme:r.theme?{...r.theme}:{},copy:r.copy?{...r.copy}:{},banner:r.banner?{...r.banner}:null},n),{}),L4=n=>{const e=O4(n),r=Hu();return e&&(Object.entries(e).forEach(([o,a])=>{const l=N4(a,o);if(!l)return;const u=r[o]||{theme:{},copy:{}};r[o]={...u,...l,theme:{...u.theme||{},...l.theme||{}},copy:{...u.copy||{},...l.copy||{}},banner:l.banner??u.banner??null}}),r.general||(r.general=Hu().general)),r},U4=n=>{const e=new Set;return Object.values(n).forEach(r=>{r!=null&&r.theme&&Object.keys(r.theme).forEach(o=>e.add(o))}),Object.keys(tT.general.theme||{}).forEach(r=>e.add(r)),Array.from(e)},B4=({children:n})=>{const[e,r]=B.useState(()=>Hu()),[o,a]=B.useState("general"),l=B.useMemo(()=>e[o]||e.general,[e,o]),u=B.useMemo(()=>U4(e),[e]),f=B.useMemo(()=>Hu().general.theme||{},[]);B.useEffect(()=>{const v=typeof document<"u"?document.documentElement:null;if(!v)return;const y=(l==null?void 0:l.theme)||{};u.forEach(b=>{const S=b in y?y[b]:f[b];S?v.style.setProperty(b,S):v.style.removeProperty(b)})},[l,f,u]);const m=B.useCallback(v=>{const y=L4(v);r(y),a(b=>y[b]?b:"general")},[]),p=B.useCallback(()=>{const v=Hu();r(v),a("general")},[]),g=B.useMemo(()=>({personaKey:o,setPersona:a,rules:e,activeRule:l,uploadRules:m,resetRules:p,availablePersonas:Object.keys(e)}),[o,e,l,m,p]);return d.jsx(nT.Provider,{value:g,children:n})},Gm=()=>{const n=B.useContext(nT);if(!n)throw new Error("useRuleEngine must be used within a RuleProvider");return n},S_=70,$4=w.div`
  background: linear-gradient(90deg, var(--andover-blue), var(--andover-dark-blue));
  color: #ffffff;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 1.2rem;
  padding: 0.85rem 1.5rem;
  text-align: center;
  box-shadow: 0 6px 24px rgba(0, 33, 71, 0.16);
  position: relative;
  z-index: 6;
  margin-top: ${S_}px;

  @media (max-width: 600px) {
    margin-top: ${S_-10}px;
    padding: 0.75rem 1rem;
  }
`,P4=w.span`
  font-size: 0.95rem;
  font-weight: 600;
  letter-spacing: 0.02em;
`,V4=w.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.45rem 1.1rem;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.6);
  background: rgba(255, 255, 255, 0.12);
  color: #ffffff;
  font-weight: 600;
  font-size: 0.85rem;
  text-decoration: none;
  transition: transform 0.2s ease, background 0.2s ease;

  &:hover {
    transform: translateY(-1px);
    background: rgba(255, 255, 255, 0.2);
  }
`,F4=()=>{const{activeRule:n,personaKey:e}=Gm(),r=n==null?void 0:n.banner;if(!r||!r.message)return null;const o=r.ctaHref?/^https?:/i.test(r.ctaHref):!1,a=o?{href:r.ctaHref,target:"_blank",rel:"noopener noreferrer"}:{to:r.ctaHref};return d.jsxs($4,{role:"status","aria-live":"polite","data-persona":e,children:[d.jsx(P4,{children:r.message}),r.ctaText&&r.ctaHref&&d.jsx(V4,{as:o?"a":Rt,...a,children:r.ctaText})]})},H4=w.div`
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.75rem;
`,Y4=w.button`
  border: none;
  border-radius: 999px;
  padding: 0.6rem 1.2rem;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  background: linear-gradient(135deg, var(--andover-blue, #44b8f3), var(--andover-dark-blue, #002147));
  color: #ffffff;
  box-shadow: 0 6px 18px rgba(0, 33, 71, 0.24);
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 10px 24px rgba(0, 33, 71, 0.3);
  }
`,G4=w.div`
  background: #ffffff;
  padding: 1.4rem 1.6rem;
  width: min(320px, 88vw);
  border-radius: 1rem;
  box-shadow: 0 18px 40px rgba(0, 33, 71, 0.18);
  border: 1px solid rgba(0, 33, 71, 0.1);
  display: grid;
  gap: 1rem;
`,I4=w.h4`
  margin: 0;
  font-size: 1.12rem;
  color: var(--andover-dark-blue, #002147);
`,q4=w.p`
  margin: 0;
  font-size: 0.82rem;
  color: rgba(0, 33, 71, 0.7);
`,X4=w.div`
  display: grid;
  gap: 0.55rem;
`,W4=w.button`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.2rem;
  padding: 0.65rem 0.85rem;
  border-radius: 0.75rem;
  border: 1px solid ${({$active:n})=>n?"var(--andover-blue, #44b8f3)":"rgba(0, 33, 71, 0.18)"};
  background: ${({$active:n})=>n?"rgba(68, 184, 243, 0.14)":"#ffffff"};
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
  text-align: left;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 10px 22px rgba(0, 33, 71, 0.18);
  }
`,K4=w.span`
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--andover-dark-blue, #002147);
`,Z4=w.span`
  font-size: 0.8rem;
  color: rgba(0, 33, 71, 0.7);
`,Q4=w.button`
  border: none;
  border-radius: 0.6rem;
  padding: 0.55rem 0.9rem;
  font-weight: 600;
  cursor: pointer;
  font-size: 0.85rem;
  font-family: var(--andover-font-sans);
  background: rgba(220, 38, 38, 0.09);
  color: #9f1239;
  border: 1px solid rgba(220, 38, 38, 0.24);
  transition: transform 0.2s ease, background 0.2s ease;

  &:hover {
    transform: translateY(-1px);
    background: rgba(220, 38, 38, 0.16);
  }
`,J4=w.p`
  margin: 0;
  font-size: 0.78rem;
  color: rgba(0, 33, 71, 0.65);
`,ez=()=>{const{personaKey:n,setPersona:e,rules:r,activeRule:o,availablePersonas:a,resetRules:l}=Gm(),[u,f]=B.useState(!0),m=B.useMemo(()=>{const g=["general","delegate","parent"],v=a.filter(y=>!g.includes(y));return[...g.filter(y=>a.includes(y)),...v]},[a]),p=B.useCallback(()=>{l(),e("general")},[l,e]);return d.jsxs(H4,{children:[u&&d.jsxs(G4,{children:[d.jsx(I4,{children:"Experience Controls"}),d.jsx(q4,{children:"Select a persona to preview their tailored messaging and styling."}),d.jsx(X4,{children:m.map(g=>{const v=r[g];return d.jsxs(W4,{type:"button",onClick:()=>e(g),$active:n===g,children:[d.jsx(K4,{children:(v==null?void 0:v.label)||g}),(v==null?void 0:v.description)&&d.jsx(Z4,{children:v.description})]},g)})}),d.jsx(Q4,{type:"button",onClick:p,children:"Reset to Default"}),(o==null?void 0:o.label)&&d.jsxs(J4,{children:["Currently viewing: ",o.label]})]}),d.jsx(Y4,{type:"button",onClick:()=>f(g=>!g),children:u?"Hide Controls":"Experience"})]})},iT=B.createContext({});function cy(n){const e=B.useRef(null);return e.current===null&&(e.current=n()),e.current}const uy=typeof window<"u",rT=uy?B.useLayoutEffect:B.useEffect,dy=B.createContext(null);function fy(n,e){n.indexOf(e)===-1&&n.push(e)}function hy(n,e){const r=n.indexOf(e);r>-1&&n.splice(r,1)}const Oo=(n,e,r)=>r>e?e:r<n?n:r;let my=()=>{};const No={},oT=n=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(n);function aT(n){return typeof n=="object"&&n!==null}const sT=n=>/^0[^.\s]+$/u.test(n);function py(n){let e;return()=>(e===void 0&&(e=n()),e)}const or=n=>n,tz=(n,e)=>r=>e(n(r)),Rd=(...n)=>n.reduce(tz),dd=(n,e,r)=>{const o=e-n;return o===0?1:(r-n)/o};class gy{constructor(){this.subscriptions=[]}add(e){return fy(this.subscriptions,e),()=>hy(this.subscriptions,e)}notify(e,r,o){const a=this.subscriptions.length;if(a)if(a===1)this.subscriptions[0](e,r,o);else for(let l=0;l<a;l++){const u=this.subscriptions[l];u&&u(e,r,o)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}}const Pr=n=>n*1e3,Vr=n=>n/1e3;function lT(n,e){return e?n*(1e3/e):0}const cT=(n,e,r)=>(((1-3*r+3*e)*n+(3*r-6*e))*n+3*e)*n,nz=1e-7,iz=12;function rz(n,e,r,o,a){let l,u,f=0;do u=e+(r-e)/2,l=cT(u,o,a)-n,l>0?r=u:e=u;while(Math.abs(l)>nz&&++f<iz);return u}function zd(n,e,r,o){if(n===e&&r===o)return or;const a=l=>rz(l,0,1,n,r);return l=>l===0||l===1?l:cT(a(l),e,o)}const uT=n=>e=>e<=.5?n(2*e)/2:(2-n(2*(1-e)))/2,dT=n=>e=>1-n(1-e),fT=zd(.33,1.53,.69,.99),xy=dT(fT),hT=uT(xy),mT=n=>(n*=2)<1?.5*xy(n):.5*(2-Math.pow(2,-10*(n-1))),vy=n=>1-Math.sin(Math.acos(n)),pT=dT(vy),gT=uT(vy),oz=zd(.42,0,1,1),az=zd(0,0,.58,1),xT=zd(.42,0,.58,1),sz=n=>Array.isArray(n)&&typeof n[0]!="number",vT=n=>Array.isArray(n)&&typeof n[0]=="number",lz={linear:or,easeIn:oz,easeInOut:xT,easeOut:az,circIn:vy,circInOut:gT,circOut:pT,backIn:xy,backInOut:hT,backOut:fT,anticipate:mT},cz=n=>typeof n=="string",j_=n=>{if(vT(n)){my(n.length===4);const[e,r,o,a]=n;return zd(e,r,o,a)}else if(cz(n))return lz[n];return n},Jf=["setup","read","resolveKeyframes","preUpdate","update","preRender","render","postRender"];function uz(n,e){let r=new Set,o=new Set,a=!1,l=!1;const u=new WeakSet;let f={delta:0,timestamp:0,isProcessing:!1};function m(g){u.has(g)&&(p.schedule(g),n()),g(f)}const p={schedule:(g,v=!1,y=!1)=>{const S=y&&a?r:o;return v&&u.add(g),S.has(g)||S.add(g),g},cancel:g=>{o.delete(g),u.delete(g)},process:g=>{if(f=g,a){l=!0;return}a=!0,[r,o]=[o,r],r.forEach(m),r.clear(),a=!1,l&&(l=!1,p.process(g))}};return p}const dz=40;function yT(n,e){let r=!1,o=!0;const a={delta:0,timestamp:0,isProcessing:!1},l=()=>r=!0,u=Jf.reduce((D,R)=>(D[R]=uz(l),D),{}),{setup:f,read:m,resolveKeyframes:p,preUpdate:g,update:v,preRender:y,render:b,postRender:S}=u,j=()=>{const D=No.useManualTiming?a.timestamp:performance.now();r=!1,No.useManualTiming||(a.delta=o?1e3/60:Math.max(Math.min(D-a.timestamp,dz),1)),a.timestamp=D,a.isProcessing=!0,f.process(a),m.process(a),p.process(a),g.process(a),v.process(a),y.process(a),b.process(a),S.process(a),a.isProcessing=!1,r&&e&&(o=!1,n(j))},E=()=>{r=!0,o=!0,a.isProcessing||n(j)};return{schedule:Jf.reduce((D,R)=>{const k=u[R];return D[R]=(N,O=!1,U=!1)=>(r||E(),k.schedule(N,O,U)),D},{}),cancel:D=>{for(let R=0;R<Jf.length;R++)u[Jf[R]].cancel(D)},state:a,steps:u}}const{schedule:gt,cancel:Lo,state:bn,steps:_0}=yT(typeof requestAnimationFrame<"u"?requestAnimationFrame:or,!0);let Kh;function fz(){Kh=void 0}const ai={now:()=>(Kh===void 0&&ai.set(bn.isProcessing||No.useManualTiming?bn.timestamp:performance.now()),Kh),set:n=>{Kh=n,queueMicrotask(fz)}},bT=n=>e=>typeof e=="string"&&e.startsWith(n),yy=bT("--"),hz=bT("var(--"),by=n=>hz(n)?mz.test(n.split("/*")[0].trim()):!1,mz=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu,uc={test:n=>typeof n=="number",parse:parseFloat,transform:n=>n},fd={...uc,transform:n=>Oo(0,1,n)},eh={...uc,default:1},Yu=n=>Math.round(n*1e5)/1e5,wy=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu;function pz(n){return n==null}const gz=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,_y=(n,e)=>r=>!!(typeof r=="string"&&gz.test(r)&&r.startsWith(n)||e&&!pz(r)&&Object.prototype.hasOwnProperty.call(r,e)),wT=(n,e,r)=>o=>{if(typeof o!="string")return o;const[a,l,u,f]=o.match(wy);return{[n]:parseFloat(a),[e]:parseFloat(l),[r]:parseFloat(u),alpha:f!==void 0?parseFloat(f):1}},xz=n=>Oo(0,255,n),S0={...uc,transform:n=>Math.round(xz(n))},ms={test:_y("rgb","red"),parse:wT("red","green","blue"),transform:({red:n,green:e,blue:r,alpha:o=1})=>"rgba("+S0.transform(n)+", "+S0.transform(e)+", "+S0.transform(r)+", "+Yu(fd.transform(o))+")"};function vz(n){let e="",r="",o="",a="";return n.length>5?(e=n.substring(1,3),r=n.substring(3,5),o=n.substring(5,7),a=n.substring(7,9)):(e=n.substring(1,2),r=n.substring(2,3),o=n.substring(3,4),a=n.substring(4,5),e+=e,r+=r,o+=o,a+=a),{red:parseInt(e,16),green:parseInt(r,16),blue:parseInt(o,16),alpha:a?parseInt(a,16)/255:1}}const Ix={test:_y("#"),parse:vz,transform:ms.transform},Od=n=>({test:e=>typeof e=="string"&&e.endsWith(n)&&e.split(" ").length===1,parse:parseFloat,transform:e=>`${e}${n}`}),pa=Od("deg"),Fr=Od("%"),we=Od("px"),yz=Od("vh"),bz=Od("vw"),A_={...Fr,parse:n=>Fr.parse(n)/100,transform:n=>Fr.transform(n*100)},Ml={test:_y("hsl","hue"),parse:wT("hue","saturation","lightness"),transform:({hue:n,saturation:e,lightness:r,alpha:o=1})=>"hsla("+Math.round(n)+", "+Fr.transform(Yu(e))+", "+Fr.transform(Yu(r))+", "+Yu(fd.transform(o))+")"},Xt={test:n=>ms.test(n)||Ix.test(n)||Ml.test(n),parse:n=>ms.test(n)?ms.parse(n):Ml.test(n)?Ml.parse(n):Ix.parse(n),transform:n=>typeof n=="string"?n:n.hasOwnProperty("red")?ms.transform(n):Ml.transform(n),getAnimatableNone:n=>{const e=Xt.parse(n);return e.alpha=0,Xt.transform(e)}},wz=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;function _z(n){var e,r;return isNaN(n)&&typeof n=="string"&&(((e=n.match(wy))==null?void 0:e.length)||0)+(((r=n.match(wz))==null?void 0:r.length)||0)>0}const _T="number",ST="color",Sz="var",jz="var(",T_="${}",Az=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;function hd(n){const e=n.toString(),r=[],o={color:[],number:[],var:[]},a=[];let l=0;const f=e.replace(Az,m=>(Xt.test(m)?(o.color.push(l),a.push(ST),r.push(Xt.parse(m))):m.startsWith(jz)?(o.var.push(l),a.push(Sz),r.push(m)):(o.number.push(l),a.push(_T),r.push(parseFloat(m))),++l,T_)).split(T_);return{values:r,split:f,indexes:o,types:a}}function jT(n){return hd(n).values}function AT(n){const{split:e,types:r}=hd(n),o=e.length;return a=>{let l="";for(let u=0;u<o;u++)if(l+=e[u],a[u]!==void 0){const f=r[u];f===_T?l+=Yu(a[u]):f===ST?l+=Xt.transform(a[u]):l+=a[u]}return l}}const Tz=n=>typeof n=="number"?0:Xt.test(n)?Xt.getAnimatableNone(n):n;function Ez(n){const e=jT(n);return AT(n)(e.map(Tz))}const Ea={test:_z,parse:jT,createTransformer:AT,getAnimatableNone:Ez};function j0(n,e,r){return r<0&&(r+=1),r>1&&(r-=1),r<1/6?n+(e-n)*6*r:r<1/2?e:r<2/3?n+(e-n)*(2/3-r)*6:n}function Cz({hue:n,saturation:e,lightness:r,alpha:o}){n/=360,e/=100,r/=100;let a=0,l=0,u=0;if(!e)a=l=u=r;else{const f=r<.5?r*(1+e):r+e-r*e,m=2*r-f;a=j0(m,f,n+1/3),l=j0(m,f,n),u=j0(m,f,n-1/3)}return{red:Math.round(a*255),green:Math.round(l*255),blue:Math.round(u*255),alpha:o}}function gm(n,e){return r=>r>0?e:n}const jt=(n,e,r)=>n+(e-n)*r,A0=(n,e,r)=>{const o=n*n,a=r*(e*e-o)+o;return a<0?0:Math.sqrt(a)},Mz=[Ix,ms,Ml],Dz=n=>Mz.find(e=>e.test(n));function E_(n){const e=Dz(n);if(!e)return!1;let r=e.parse(n);return e===Ml&&(r=Cz(r)),r}const C_=(n,e)=>{const r=E_(n),o=E_(e);if(!r||!o)return gm(n,e);const a={...r};return l=>(a.red=A0(r.red,o.red,l),a.green=A0(r.green,o.green,l),a.blue=A0(r.blue,o.blue,l),a.alpha=jt(r.alpha,o.alpha,l),ms.transform(a))},qx=new Set(["none","hidden"]);function kz(n,e){return qx.has(n)?r=>r<=0?n:e:r=>r>=1?e:n}function Rz(n,e){return r=>jt(n,e,r)}function Sy(n){return typeof n=="number"?Rz:typeof n=="string"?by(n)?gm:Xt.test(n)?C_:Nz:Array.isArray(n)?TT:typeof n=="object"?Xt.test(n)?C_:zz:gm}function TT(n,e){const r=[...n],o=r.length,a=n.map((l,u)=>Sy(l)(l,e[u]));return l=>{for(let u=0;u<o;u++)r[u]=a[u](l);return r}}function zz(n,e){const r={...n,...e},o={};for(const a in r)n[a]!==void 0&&e[a]!==void 0&&(o[a]=Sy(n[a])(n[a],e[a]));return a=>{for(const l in o)r[l]=o[l](a);return r}}function Oz(n,e){const r=[],o={color:0,var:0,number:0};for(let a=0;a<e.values.length;a++){const l=e.types[a],u=n.indexes[l][o[l]],f=n.values[u]??0;r[a]=f,o[l]++}return r}const Nz=(n,e)=>{const r=Ea.createTransformer(e),o=hd(n),a=hd(e);return o.indexes.var.length===a.indexes.var.length&&o.indexes.color.length===a.indexes.color.length&&o.indexes.number.length>=a.indexes.number.length?qx.has(n)&&!a.values.length||qx.has(e)&&!o.values.length?kz(n,e):Rd(TT(Oz(o,a),a.values),r):gm(n,e)};function ET(n,e,r){return typeof n=="number"&&typeof e=="number"&&typeof r=="number"?jt(n,e,r):Sy(n)(n,e)}const Lz=n=>{const e=({timestamp:r})=>n(r);return{start:(r=!0)=>gt.update(e,r),stop:()=>Lo(e),now:()=>bn.isProcessing?bn.timestamp:ai.now()}},CT=(n,e,r=10)=>{let o="";const a=Math.max(Math.round(e/r),2);for(let l=0;l<a;l++)o+=Math.round(n(l/(a-1))*1e4)/1e4+", ";return`linear(${o.substring(0,o.length-2)})`},xm=2e4;function jy(n){let e=0;const r=50;let o=n.next(e);for(;!o.done&&e<xm;)e+=r,o=n.next(e);return e>=xm?1/0:e}function Uz(n,e=100,r){const o=r({...n,keyframes:[0,e]}),a=Math.min(jy(o),xm);return{type:"keyframes",ease:l=>o.next(a*l).value/e,duration:Vr(a)}}const Bz=5;function MT(n,e,r){const o=Math.max(e-Bz,0);return lT(r-n(o),e-o)}const kt={stiffness:100,damping:10,mass:1,velocity:0,duration:800,bounce:.3,visualDuration:.3,restSpeed:{granular:.01,default:2},restDelta:{granular:.005,default:.5},minDuration:.01,maxDuration:10,minDamping:.05,maxDamping:1},M_=.001;function $z({duration:n=kt.duration,bounce:e=kt.bounce,velocity:r=kt.velocity,mass:o=kt.mass}){let a,l,u=1-e;u=Oo(kt.minDamping,kt.maxDamping,u),n=Oo(kt.minDuration,kt.maxDuration,Vr(n)),u<1?(a=p=>{const g=p*u,v=g*n,y=g-r,b=Xx(p,u),S=Math.exp(-v);return M_-y/b*S},l=p=>{const v=p*u*n,y=v*r+r,b=Math.pow(u,2)*Math.pow(p,2)*n,S=Math.exp(-v),j=Xx(Math.pow(p,2),u);return(-a(p)+M_>0?-1:1)*((y-b)*S)/j}):(a=p=>{const g=Math.exp(-p*n),v=(p-r)*n+1;return-.001+g*v},l=p=>{const g=Math.exp(-p*n),v=(r-p)*(n*n);return g*v});const f=5/n,m=Vz(a,l,f);if(n=Pr(n),isNaN(m))return{stiffness:kt.stiffness,damping:kt.damping,duration:n};{const p=Math.pow(m,2)*o;return{stiffness:p,damping:u*2*Math.sqrt(o*p),duration:n}}}const Pz=12;function Vz(n,e,r){let o=r;for(let a=1;a<Pz;a++)o=o-n(o)/e(o);return o}function Xx(n,e){return n*Math.sqrt(1-e*e)}const Fz=["duration","bounce"],Hz=["stiffness","damping","mass"];function D_(n,e){return e.some(r=>n[r]!==void 0)}function Yz(n){let e={velocity:kt.velocity,stiffness:kt.stiffness,damping:kt.damping,mass:kt.mass,isResolvedFromDuration:!1,...n};if(!D_(n,Hz)&&D_(n,Fz))if(n.visualDuration){const r=n.visualDuration,o=2*Math.PI/(r*1.2),a=o*o,l=2*Oo(.05,1,1-(n.bounce||0))*Math.sqrt(a);e={...e,mass:kt.mass,stiffness:a,damping:l}}else{const r=$z(n);e={...e,...r,mass:kt.mass},e.isResolvedFromDuration=!0}return e}function vm(n=kt.visualDuration,e=kt.bounce){const r=typeof n!="object"?{visualDuration:n,keyframes:[0,1],bounce:e}:n;let{restSpeed:o,restDelta:a}=r;const l=r.keyframes[0],u=r.keyframes[r.keyframes.length-1],f={done:!1,value:l},{stiffness:m,damping:p,mass:g,duration:v,velocity:y,isResolvedFromDuration:b}=Yz({...r,velocity:-Vr(r.velocity||0)}),S=y||0,j=p/(2*Math.sqrt(m*g)),E=u-l,C=Vr(Math.sqrt(m/g)),M=Math.abs(E)<5;o||(o=M?kt.restSpeed.granular:kt.restSpeed.default),a||(a=M?kt.restDelta.granular:kt.restDelta.default);let D;if(j<1){const k=Xx(C,j);D=N=>{const O=Math.exp(-j*C*N);return u-O*((S+j*C*E)/k*Math.sin(k*N)+E*Math.cos(k*N))}}else if(j===1)D=k=>u-Math.exp(-C*k)*(E+(S+C*E)*k);else{const k=C*Math.sqrt(j*j-1);D=N=>{const O=Math.exp(-j*C*N),U=Math.min(k*N,300);return u-O*((S+j*C*E)*Math.sinh(U)+k*E*Math.cosh(U))/k}}const R={calculatedDuration:b&&v||null,next:k=>{const N=D(k);if(b)f.done=k>=v;else{let O=k===0?S:0;j<1&&(O=k===0?Pr(S):MT(D,k,N));const U=Math.abs(O)<=o,P=Math.abs(u-N)<=a;f.done=U&&P}return f.value=f.done?u:N,f},toString:()=>{const k=Math.min(jy(R),xm),N=CT(O=>R.next(k*O).value,k,30);return k+"ms "+N},toTransition:()=>{}};return R}vm.applyToOptions=n=>{const e=Uz(n,100,vm);return n.ease=e.ease,n.duration=Pr(e.duration),n.type="keyframes",n};function Wx({keyframes:n,velocity:e=0,power:r=.8,timeConstant:o=325,bounceDamping:a=10,bounceStiffness:l=500,modifyTarget:u,min:f,max:m,restDelta:p=.5,restSpeed:g}){const v=n[0],y={done:!1,value:v},b=U=>f!==void 0&&U<f||m!==void 0&&U>m,S=U=>f===void 0?m:m===void 0||Math.abs(f-U)<Math.abs(m-U)?f:m;let j=r*e;const E=v+j,C=u===void 0?E:u(E);C!==E&&(j=C-v);const M=U=>-j*Math.exp(-U/o),D=U=>C+M(U),R=U=>{const P=M(U),Z=D(U);y.done=Math.abs(P)<=p,y.value=y.done?C:Z};let k,N;const O=U=>{b(y.value)&&(k=U,N=vm({keyframes:[y.value,S(y.value)],velocity:MT(D,U,y.value),damping:a,stiffness:l,restDelta:p,restSpeed:g}))};return O(0),{calculatedDuration:null,next:U=>{let P=!1;return!N&&k===void 0&&(P=!0,R(U),O(U)),k!==void 0&&U>=k?N.next(U-k):(!P&&R(U),y)}}}function Gz(n,e,r){const o=[],a=r||No.mix||ET,l=n.length-1;for(let u=0;u<l;u++){let f=a(n[u],n[u+1]);if(e){const m=Array.isArray(e)?e[u]||or:e;f=Rd(m,f)}o.push(f)}return o}function DT(n,e,{clamp:r=!0,ease:o,mixer:a}={}){const l=n.length;if(my(l===e.length),l===1)return()=>e[0];if(l===2&&e[0]===e[1])return()=>e[1];const u=n[0]===n[1];n[0]>n[l-1]&&(n=[...n].reverse(),e=[...e].reverse());const f=Gz(e,o,a),m=f.length,p=g=>{if(u&&g<n[0])return e[0];let v=0;if(m>1)for(;v<n.length-2&&!(g<n[v+1]);v++);const y=dd(n[v],n[v+1],g);return f[v](y)};return r?g=>p(Oo(n[0],n[l-1],g)):p}function Iz(n,e){const r=n[n.length-1];for(let o=1;o<=e;o++){const a=dd(0,e,o);n.push(jt(r,1,a))}}function qz(n){const e=[0];return Iz(e,n.length-1),e}function Xz(n,e){return n.map(r=>r*e)}function Wz(n,e){return n.map(()=>e||xT).splice(0,n.length-1)}function Gu({duration:n=300,keyframes:e,times:r,ease:o="easeInOut"}){const a=sz(o)?o.map(j_):j_(o),l={done:!1,value:e[0]},u=Xz(r&&r.length===e.length?r:qz(e),n),f=DT(u,e,{ease:Array.isArray(a)?a:Wz(e,a)});return{calculatedDuration:n,next:m=>(l.value=f(m),l.done=m>=n,l)}}const Kz=n=>n!==null;function Ay(n,{repeat:e,repeatType:r="loop"},o,a=1){const l=n.filter(Kz),f=a<0||e&&r!=="loop"&&e%2===1?0:l.length-1;return!f||o===void 0?l[f]:o}const Zz={decay:Wx,inertia:Wx,tween:Gu,keyframes:Gu,spring:vm};function kT(n){typeof n.type=="string"&&(n.type=Zz[n.type])}class Ty{constructor(){this.updateFinished()}get finished(){return this._finished}updateFinished(){this._finished=new Promise(e=>{this.resolve=e})}notifyFinished(){this.resolve()}then(e,r){return this.finished.then(e,r)}}const Qz=n=>n/100;class Im extends Ty{constructor(e){super(),this.state="idle",this.startTime=null,this.isStopped=!1,this.currentTime=0,this.holdTime=null,this.playbackSpeed=1,this.stop=()=>{var o,a;const{motionValue:r}=this.options;r&&r.updatedAt!==ai.now()&&this.tick(ai.now()),this.isStopped=!0,this.state!=="idle"&&(this.teardown(),(a=(o=this.options).onStop)==null||a.call(o))},this.options=e,this.initAnimation(),this.play(),e.autoplay===!1&&this.pause()}initAnimation(){const{options:e}=this;kT(e);const{type:r=Gu,repeat:o=0,repeatDelay:a=0,repeatType:l,velocity:u=0}=e;let{keyframes:f}=e;const m=r||Gu;m!==Gu&&typeof f[0]!="number"&&(this.mixKeyframes=Rd(Qz,ET(f[0],f[1])),f=[0,100]);const p=m({...e,keyframes:f});l==="mirror"&&(this.mirroredGenerator=m({...e,keyframes:[...f].reverse(),velocity:-u})),p.calculatedDuration===null&&(p.calculatedDuration=jy(p));const{calculatedDuration:g}=p;this.calculatedDuration=g,this.resolvedDuration=g+a,this.totalDuration=this.resolvedDuration*(o+1)-a,this.generator=p}updateTime(e){const r=Math.round(e-this.startTime)*this.playbackSpeed;this.holdTime!==null?this.currentTime=this.holdTime:this.currentTime=r}tick(e,r=!1){const{generator:o,totalDuration:a,mixKeyframes:l,mirroredGenerator:u,resolvedDuration:f,calculatedDuration:m}=this;if(this.startTime===null)return o.next(0);const{delay:p=0,keyframes:g,repeat:v,repeatType:y,repeatDelay:b,type:S,onUpdate:j,finalKeyframe:E}=this.options;this.speed>0?this.startTime=Math.min(this.startTime,e):this.speed<0&&(this.startTime=Math.min(e-a/this.speed,this.startTime)),r?this.currentTime=e:this.updateTime(e);const C=this.currentTime-p*(this.playbackSpeed>=0?1:-1),M=this.playbackSpeed>=0?C<0:C>a;this.currentTime=Math.max(C,0),this.state==="finished"&&this.holdTime===null&&(this.currentTime=a);let D=this.currentTime,R=o;if(v){const U=Math.min(this.currentTime,a)/f;let P=Math.floor(U),Z=U%1;!Z&&U>=1&&(Z=1),Z===1&&P--,P=Math.min(P,v+1),!!(P%2)&&(y==="reverse"?(Z=1-Z,b&&(Z-=b/f)):y==="mirror"&&(R=u)),D=Oo(0,1,Z)*f}const k=M?{done:!1,value:g[0]}:R.next(D);l&&(k.value=l(k.value));let{done:N}=k;!M&&m!==null&&(N=this.playbackSpeed>=0?this.currentTime>=a:this.currentTime<=0);const O=this.holdTime===null&&(this.state==="finished"||this.state==="running"&&N);return O&&S!==Wx&&(k.value=Ay(g,this.options,E,this.speed)),j&&j(k.value),O&&this.finish(),k}then(e,r){return this.finished.then(e,r)}get duration(){return Vr(this.calculatedDuration)}get time(){return Vr(this.currentTime)}set time(e){var r;e=Pr(e),this.currentTime=e,this.startTime===null||this.holdTime!==null||this.playbackSpeed===0?this.holdTime=e:this.driver&&(this.startTime=this.driver.now()-e/this.playbackSpeed),(r=this.driver)==null||r.start(!1)}get speed(){return this.playbackSpeed}set speed(e){this.updateTime(ai.now());const r=this.playbackSpeed!==e;this.playbackSpeed=e,r&&(this.time=Vr(this.currentTime))}play(){var a,l;if(this.isStopped)return;const{driver:e=Lz,startTime:r}=this.options;this.driver||(this.driver=e(u=>this.tick(u))),(l=(a=this.options).onPlay)==null||l.call(a);const o=this.driver.now();this.state==="finished"?(this.updateFinished(),this.startTime=o):this.holdTime!==null?this.startTime=o-this.holdTime:this.startTime||(this.startTime=r??o),this.state==="finished"&&this.speed<0&&(this.startTime+=this.calculatedDuration),this.holdTime=null,this.state="running",this.driver.start()}pause(){this.state="paused",this.updateTime(ai.now()),this.holdTime=this.currentTime}complete(){this.state!=="running"&&this.play(),this.state="finished",this.holdTime=null}finish(){var e,r;this.notifyFinished(),this.teardown(),this.state="finished",(r=(e=this.options).onComplete)==null||r.call(e)}cancel(){var e,r;this.holdTime=null,this.startTime=0,this.tick(0),this.teardown(),(r=(e=this.options).onCancel)==null||r.call(e)}teardown(){this.state="idle",this.stopDriver(),this.startTime=this.holdTime=null}stopDriver(){this.driver&&(this.driver.stop(),this.driver=void 0)}sample(e){return this.startTime=0,this.tick(e,!0)}attachTimeline(e){var r;return this.options.allowFlatten&&(this.options.type="keyframes",this.options.ease="linear",this.initAnimation()),(r=this.driver)==null||r.stop(),e.observe(this)}}function Jz(n){for(let e=1;e<n.length;e++)n[e]??(n[e]=n[e-1])}const ps=n=>n*180/Math.PI,Kx=n=>{const e=ps(Math.atan2(n[1],n[0]));return Zx(e)},eO={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scale:n=>(Math.abs(n[0])+Math.abs(n[3]))/2,rotate:Kx,rotateZ:Kx,skewX:n=>ps(Math.atan(n[1])),skewY:n=>ps(Math.atan(n[2])),skew:n=>(Math.abs(n[1])+Math.abs(n[2]))/2},Zx=n=>(n=n%360,n<0&&(n+=360),n),k_=Kx,R_=n=>Math.sqrt(n[0]*n[0]+n[1]*n[1]),z_=n=>Math.sqrt(n[4]*n[4]+n[5]*n[5]),tO={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:R_,scaleY:z_,scale:n=>(R_(n)+z_(n))/2,rotateX:n=>Zx(ps(Math.atan2(n[6],n[5]))),rotateY:n=>Zx(ps(Math.atan2(-n[2],n[0]))),rotateZ:k_,rotate:k_,skewX:n=>ps(Math.atan(n[4])),skewY:n=>ps(Math.atan(n[1])),skew:n=>(Math.abs(n[1])+Math.abs(n[4]))/2};function Qx(n){return n.includes("scale")?1:0}function Jx(n,e){if(!n||n==="none")return Qx(e);const r=n.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);let o,a;if(r)o=tO,a=r;else{const f=n.match(/^matrix\(([-\d.e\s,]+)\)$/u);o=eO,a=f}if(!a)return Qx(e);const l=o[e],u=a[1].split(",").map(iO);return typeof l=="function"?l(u):u[l]}const nO=(n,e)=>{const{transform:r="none"}=getComputedStyle(n);return Jx(r,e)};function iO(n){return parseFloat(n.trim())}const dc=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],fc=new Set(dc),O_=n=>n===uc||n===we,rO=new Set(["x","y","z"]),oO=dc.filter(n=>!rO.has(n));function aO(n){const e=[];return oO.forEach(r=>{const o=n.getValue(r);o!==void 0&&(e.push([r,o.get()]),o.set(r.startsWith("scale")?1:0))}),e}const ws={width:({x:n},{paddingLeft:e="0",paddingRight:r="0"})=>n.max-n.min-parseFloat(e)-parseFloat(r),height:({y:n},{paddingTop:e="0",paddingBottom:r="0"})=>n.max-n.min-parseFloat(e)-parseFloat(r),top:(n,{top:e})=>parseFloat(e),left:(n,{left:e})=>parseFloat(e),bottom:({y:n},{top:e})=>parseFloat(e)+(n.max-n.min),right:({x:n},{left:e})=>parseFloat(e)+(n.max-n.min),x:(n,{transform:e})=>Jx(e,"x"),y:(n,{transform:e})=>Jx(e,"y")};ws.translateX=ws.x;ws.translateY=ws.y;const _s=new Set;let ev=!1,tv=!1,nv=!1;function RT(){if(tv){const n=Array.from(_s).filter(o=>o.needsMeasurement),e=new Set(n.map(o=>o.element)),r=new Map;e.forEach(o=>{const a=aO(o);a.length&&(r.set(o,a),o.render())}),n.forEach(o=>o.measureInitialState()),e.forEach(o=>{o.render();const a=r.get(o);a&&a.forEach(([l,u])=>{var f;(f=o.getValue(l))==null||f.set(u)})}),n.forEach(o=>o.measureEndState()),n.forEach(o=>{o.suspendedScrollY!==void 0&&window.scrollTo(0,o.suspendedScrollY)})}tv=!1,ev=!1,_s.forEach(n=>n.complete(nv)),_s.clear()}function zT(){_s.forEach(n=>{n.readKeyframes(),n.needsMeasurement&&(tv=!0)})}function sO(){nv=!0,zT(),RT(),nv=!1}class Ey{constructor(e,r,o,a,l,u=!1){this.state="pending",this.isAsync=!1,this.needsMeasurement=!1,this.unresolvedKeyframes=[...e],this.onComplete=r,this.name=o,this.motionValue=a,this.element=l,this.isAsync=u}scheduleResolve(){this.state="scheduled",this.isAsync?(_s.add(this),ev||(ev=!0,gt.read(zT),gt.resolveKeyframes(RT))):(this.readKeyframes(),this.complete())}readKeyframes(){const{unresolvedKeyframes:e,name:r,element:o,motionValue:a}=this;if(e[0]===null){const l=a==null?void 0:a.get(),u=e[e.length-1];if(l!==void 0)e[0]=l;else if(o&&r){const f=o.readValue(r,u);f!=null&&(e[0]=f)}e[0]===void 0&&(e[0]=u),a&&l===void 0&&a.set(e[0])}Jz(e)}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(e=!1){this.state="complete",this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,e),_s.delete(this)}cancel(){this.state==="scheduled"&&(_s.delete(this),this.state="pending")}resume(){this.state==="pending"&&this.scheduleResolve()}}const lO=n=>n.startsWith("--");function cO(n,e,r){lO(e)?n.style.setProperty(e,r):n.style[e]=r}const uO=py(()=>window.ScrollTimeline!==void 0),dO={};function fO(n,e){const r=py(n);return()=>dO[e]??r()}const OT=fO(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing"),zu=([n,e,r,o])=>`cubic-bezier(${n}, ${e}, ${r}, ${o})`,N_={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:zu([0,.65,.55,1]),circOut:zu([.55,0,1,.45]),backIn:zu([.31,.01,.66,-.59]),backOut:zu([.33,1.53,.69,.99])};function NT(n,e){if(n)return typeof n=="function"?OT()?CT(n,e):"ease-out":vT(n)?zu(n):Array.isArray(n)?n.map(r=>NT(r,e)||N_.easeOut):N_[n]}function hO(n,e,r,{delay:o=0,duration:a=300,repeat:l=0,repeatType:u="loop",ease:f="easeOut",times:m}={},p=void 0){const g={[e]:r};m&&(g.offset=m);const v=NT(f,a);Array.isArray(v)&&(g.easing=v);const y={delay:o,duration:a,easing:Array.isArray(v)?"linear":v,fill:"both",iterations:l+1,direction:u==="reverse"?"alternate":"normal"};return p&&(y.pseudoElement=p),n.animate(g,y)}function LT(n){return typeof n=="function"&&"applyToOptions"in n}function mO({type:n,...e}){return LT(n)&&OT()?n.applyToOptions(e):(e.duration??(e.duration=300),e.ease??(e.ease="easeOut"),e)}class pO extends Ty{constructor(e){if(super(),this.finishedTime=null,this.isStopped=!1,!e)return;const{element:r,name:o,keyframes:a,pseudoElement:l,allowFlatten:u=!1,finalKeyframe:f,onComplete:m}=e;this.isPseudoElement=!!l,this.allowFlatten=u,this.options=e,my(typeof e.type!="string");const p=mO(e);this.animation=hO(r,o,a,p,l),p.autoplay===!1&&this.animation.pause(),this.animation.onfinish=()=>{if(this.finishedTime=this.time,!l){const g=Ay(a,this.options,f,this.speed);this.updateMotionValue?this.updateMotionValue(g):cO(r,o,g),this.animation.cancel()}m==null||m(),this.notifyFinished()}}play(){this.isStopped||(this.animation.play(),this.state==="finished"&&this.updateFinished())}pause(){this.animation.pause()}complete(){var e,r;(r=(e=this.animation).finish)==null||r.call(e)}cancel(){try{this.animation.cancel()}catch{}}stop(){if(this.isStopped)return;this.isStopped=!0;const{state:e}=this;e==="idle"||e==="finished"||(this.updateMotionValue?this.updateMotionValue():this.commitStyles(),this.isPseudoElement||this.cancel())}commitStyles(){var e,r;this.isPseudoElement||(r=(e=this.animation).commitStyles)==null||r.call(e)}get duration(){var r,o;const e=((o=(r=this.animation.effect)==null?void 0:r.getComputedTiming)==null?void 0:o.call(r).duration)||0;return Vr(Number(e))}get time(){return Vr(Number(this.animation.currentTime)||0)}set time(e){this.finishedTime=null,this.animation.currentTime=Pr(e)}get speed(){return this.animation.playbackRate}set speed(e){e<0&&(this.finishedTime=null),this.animation.playbackRate=e}get state(){return this.finishedTime!==null?"finished":this.animation.playState}get startTime(){return Number(this.animation.startTime)}set startTime(e){this.animation.startTime=e}attachTimeline({timeline:e,observe:r}){var o;return this.allowFlatten&&((o=this.animation.effect)==null||o.updateTiming({easing:"linear"})),this.animation.onfinish=null,e&&uO()?(this.animation.timeline=e,or):r(this)}}const UT={anticipate:mT,backInOut:hT,circInOut:gT};function gO(n){return n in UT}function xO(n){typeof n.ease=="string"&&gO(n.ease)&&(n.ease=UT[n.ease])}const L_=10;class vO extends pO{constructor(e){xO(e),kT(e),super(e),e.startTime&&(this.startTime=e.startTime),this.options=e}updateMotionValue(e){const{motionValue:r,onUpdate:o,onComplete:a,element:l,...u}=this.options;if(!r)return;if(e!==void 0){r.set(e);return}const f=new Im({...u,autoplay:!1}),m=Pr(this.finishedTime??this.time);r.setWithVelocity(f.sample(m-L_).value,f.sample(m).value,L_),f.stop()}}const U_=(n,e)=>e==="zIndex"?!1:!!(typeof n=="number"||Array.isArray(n)||typeof n=="string"&&(Ea.test(n)||n==="0")&&!n.startsWith("url("));function yO(n){const e=n[0];if(n.length===1)return!0;for(let r=0;r<n.length;r++)if(n[r]!==e)return!0}function bO(n,e,r,o){const a=n[0];if(a===null)return!1;if(e==="display"||e==="visibility")return!0;const l=n[n.length-1],u=U_(a,e),f=U_(l,e);return!u||!f?!1:yO(n)||(r==="spring"||LT(r))&&o}function BT(n){return aT(n)&&"offsetHeight"in n}const wO=new Set(["opacity","clipPath","filter","transform"]),_O=py(()=>Object.hasOwnProperty.call(Element.prototype,"animate"));function SO(n){var p;const{motionValue:e,name:r,repeatDelay:o,repeatType:a,damping:l,type:u}=n;if(!BT((p=e==null?void 0:e.owner)==null?void 0:p.current))return!1;const{onUpdate:f,transformTemplate:m}=e.owner.getProps();return _O()&&r&&wO.has(r)&&(r!=="transform"||!m)&&!f&&!o&&a!=="mirror"&&l!==0&&u!=="inertia"}const jO=40;class AO extends Ty{constructor({autoplay:e=!0,delay:r=0,type:o="keyframes",repeat:a=0,repeatDelay:l=0,repeatType:u="loop",keyframes:f,name:m,motionValue:p,element:g,...v}){var S;super(),this.stop=()=>{var j,E;this._animation&&(this._animation.stop(),(j=this.stopTimeline)==null||j.call(this)),(E=this.keyframeResolver)==null||E.cancel()},this.createdAt=ai.now();const y={autoplay:e,delay:r,type:o,repeat:a,repeatDelay:l,repeatType:u,name:m,motionValue:p,element:g,...v},b=(g==null?void 0:g.KeyframeResolver)||Ey;this.keyframeResolver=new b(f,(j,E,C)=>this.onKeyframesResolved(j,E,y,!C),m,p,g),(S=this.keyframeResolver)==null||S.scheduleResolve()}onKeyframesResolved(e,r,o,a){this.keyframeResolver=void 0;const{name:l,type:u,velocity:f,delay:m,isHandoff:p,onUpdate:g}=o;this.resolvedAt=ai.now(),bO(e,l,u,f)||((No.instantAnimations||!m)&&(g==null||g(Ay(e,o,r))),e[0]=e[e.length-1],o.duration=0,o.repeat=0);const y={startTime:a?this.resolvedAt?this.resolvedAt-this.createdAt>jO?this.resolvedAt:this.createdAt:this.createdAt:void 0,finalKeyframe:r,...o,keyframes:e},b=!p&&SO(y)?new vO({...y,element:y.motionValue.owner.current}):new Im(y);b.finished.then(()=>this.notifyFinished()).catch(or),this.pendingTimeline&&(this.stopTimeline=b.attachTimeline(this.pendingTimeline),this.pendingTimeline=void 0),this._animation=b}get finished(){return this._animation?this.animation.finished:this._finished}then(e,r){return this.finished.finally(e).then(()=>{})}get animation(){var e;return this._animation||((e=this.keyframeResolver)==null||e.resume(),sO()),this._animation}get duration(){return this.animation.duration}get time(){return this.animation.time}set time(e){this.animation.time=e}get speed(){return this.animation.speed}get state(){return this.animation.state}set speed(e){this.animation.speed=e}get startTime(){return this.animation.startTime}attachTimeline(e){return this._animation?this.stopTimeline=this.animation.attachTimeline(e):this.pendingTimeline=e,()=>this.stop()}play(){this.animation.play()}pause(){this.animation.pause()}complete(){this.animation.complete()}cancel(){var e;this._animation&&this.animation.cancel(),(e=this.keyframeResolver)==null||e.cancel()}}const TO=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function EO(n){const e=TO.exec(n);if(!e)return[,];const[,r,o,a]=e;return[`--${r??o}`,a]}function $T(n,e,r=1){const[o,a]=EO(n);if(!o)return;const l=window.getComputedStyle(e).getPropertyValue(o);if(l){const u=l.trim();return oT(u)?parseFloat(u):u}return by(a)?$T(a,e,r+1):a}function Cy(n,e){return(n==null?void 0:n[e])??(n==null?void 0:n.default)??n}const PT=new Set(["width","height","top","left","right","bottom",...dc]),CO={test:n=>n==="auto",parse:n=>n},VT=n=>e=>e.test(n),FT=[uc,we,Fr,pa,bz,yz,CO],B_=n=>FT.find(VT(n));function MO(n){return typeof n=="number"?n===0:n!==null?n==="none"||n==="0"||sT(n):!0}const DO=new Set(["brightness","contrast","saturate","opacity"]);function kO(n){const[e,r]=n.slice(0,-1).split("(");if(e==="drop-shadow")return n;const[o]=r.match(wy)||[];if(!o)return n;const a=r.replace(o,"");let l=DO.has(e)?1:0;return o!==r&&(l*=100),e+"("+l+a+")"}const RO=/\b([a-z-]*)\(.*?\)/gu,iv={...Ea,getAnimatableNone:n=>{const e=n.match(RO);return e?e.map(kO).join(" "):n}},$_={...uc,transform:Math.round},zO={rotate:pa,rotateX:pa,rotateY:pa,rotateZ:pa,scale:eh,scaleX:eh,scaleY:eh,scaleZ:eh,skew:pa,skewX:pa,skewY:pa,distance:we,translateX:we,translateY:we,translateZ:we,x:we,y:we,z:we,perspective:we,transformPerspective:we,opacity:fd,originX:A_,originY:A_,originZ:we},My={borderWidth:we,borderTopWidth:we,borderRightWidth:we,borderBottomWidth:we,borderLeftWidth:we,borderRadius:we,radius:we,borderTopLeftRadius:we,borderTopRightRadius:we,borderBottomRightRadius:we,borderBottomLeftRadius:we,width:we,maxWidth:we,height:we,maxHeight:we,top:we,right:we,bottom:we,left:we,padding:we,paddingTop:we,paddingRight:we,paddingBottom:we,paddingLeft:we,margin:we,marginTop:we,marginRight:we,marginBottom:we,marginLeft:we,backgroundPositionX:we,backgroundPositionY:we,...zO,zIndex:$_,fillOpacity:fd,strokeOpacity:fd,numOctaves:$_},OO={...My,color:Xt,backgroundColor:Xt,outlineColor:Xt,fill:Xt,stroke:Xt,borderColor:Xt,borderTopColor:Xt,borderRightColor:Xt,borderBottomColor:Xt,borderLeftColor:Xt,filter:iv,WebkitFilter:iv},HT=n=>OO[n];function YT(n,e){let r=HT(n);return r!==iv&&(r=Ea),r.getAnimatableNone?r.getAnimatableNone(e):void 0}const NO=new Set(["auto","none","0"]);function LO(n,e,r){let o=0,a;for(;o<n.length&&!a;){const l=n[o];typeof l=="string"&&!NO.has(l)&&hd(l).values.length&&(a=n[o]),o++}if(a&&r)for(const l of e)n[l]=YT(r,a)}class UO extends Ey{constructor(e,r,o,a,l){super(e,r,o,a,l,!0)}readKeyframes(){const{unresolvedKeyframes:e,element:r,name:o}=this;if(!r||!r.current)return;super.readKeyframes();for(let m=0;m<e.length;m++){let p=e[m];if(typeof p=="string"&&(p=p.trim(),by(p))){const g=$T(p,r.current);g!==void 0&&(e[m]=g),m===e.length-1&&(this.finalKeyframe=p)}}if(this.resolveNoneKeyframes(),!PT.has(o)||e.length!==2)return;const[a,l]=e,u=B_(a),f=B_(l);if(u!==f)if(O_(u)&&O_(f))for(let m=0;m<e.length;m++){const p=e[m];typeof p=="string"&&(e[m]=parseFloat(p))}else ws[o]&&(this.needsMeasurement=!0)}resolveNoneKeyframes(){const{unresolvedKeyframes:e,name:r}=this,o=[];for(let a=0;a<e.length;a++)(e[a]===null||MO(e[a]))&&o.push(a);o.length&&LO(e,o,r)}measureInitialState(){const{element:e,unresolvedKeyframes:r,name:o}=this;if(!e||!e.current)return;o==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=ws[o](e.measureViewportBox(),window.getComputedStyle(e.current)),r[0]=this.measuredOrigin;const a=r[r.length-1];a!==void 0&&e.getValue(o,a).jump(a,!1)}measureEndState(){var f;const{element:e,name:r,unresolvedKeyframes:o}=this;if(!e||!e.current)return;const a=e.getValue(r);a&&a.jump(this.measuredOrigin,!1);const l=o.length-1,u=o[l];o[l]=ws[r](e.measureViewportBox(),window.getComputedStyle(e.current)),u!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=u),(f=this.removedTransforms)!=null&&f.length&&this.removedTransforms.forEach(([m,p])=>{e.getValue(m).set(p)}),this.resolveNoneKeyframes()}}function BO(n,e,r){if(n instanceof EventTarget)return[n];if(typeof n=="string"){let o=document;const a=(r==null?void 0:r[n])??o.querySelectorAll(n);return a?Array.from(a):[]}return Array.from(n)}const GT=(n,e)=>e&&typeof n=="number"?e.transform(n):n,P_=30,$O=n=>!isNaN(parseFloat(n)),Iu={current:void 0};class PO{constructor(e,r={}){this.canTrackVelocity=null,this.events={},this.updateAndNotify=(o,a=!0)=>{var u,f;const l=ai.now();if(this.updatedAt!==l&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(o),this.current!==this.prev&&((u=this.events.change)==null||u.notify(this.current),this.dependents))for(const m of this.dependents)m.dirty();a&&((f=this.events.renderRequest)==null||f.notify(this.current))},this.hasAnimated=!1,this.setCurrent(e),this.owner=r.owner}setCurrent(e){this.current=e,this.updatedAt=ai.now(),this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=$O(this.current))}setPrevFrameValue(e=this.current){this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt}onChange(e){return this.on("change",e)}on(e,r){this.events[e]||(this.events[e]=new gy);const o=this.events[e].add(r);return e==="change"?()=>{o(),gt.read(()=>{this.events.change.getSize()||this.stop()})}:o}clearListeners(){for(const e in this.events)this.events[e].clear()}attach(e,r){this.passiveEffect=e,this.stopPassiveEffect=r}set(e,r=!0){!r||!this.passiveEffect?this.updateAndNotify(e,r):this.passiveEffect(e,this.updateAndNotify)}setWithVelocity(e,r,o){this.set(r),this.prev=void 0,this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt-o}jump(e,r=!0){this.updateAndNotify(e),this.prev=e,this.prevUpdatedAt=this.prevFrameValue=void 0,r&&this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}dirty(){var e;(e=this.events.change)==null||e.notify(this.current)}addDependent(e){this.dependents||(this.dependents=new Set),this.dependents.add(e)}removeDependent(e){this.dependents&&this.dependents.delete(e)}get(){return Iu.current&&Iu.current.push(this),this.current}getPrevious(){return this.prev}getVelocity(){const e=ai.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||e-this.updatedAt>P_)return 0;const r=Math.min(this.updatedAt-this.prevUpdatedAt,P_);return lT(parseFloat(this.current)-parseFloat(this.prevFrameValue),r)}start(e){return this.stop(),new Promise(r=>{this.hasAnimated=!0,this.animation=e(r),this.events.animationStart&&this.events.animationStart.notify()}).then(()=>{this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()})}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){delete this.animation}destroy(){var e,r;(e=this.dependents)==null||e.clear(),(r=this.events.destroy)==null||r.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}}function Ds(n,e){return new PO(n,e)}const{schedule:Dy}=yT(queueMicrotask,!1),br={x:!1,y:!1};function IT(){return br.x||br.y}function VO(n){return n==="x"||n==="y"?br[n]?null:(br[n]=!0,()=>{br[n]=!1}):br.x||br.y?null:(br.x=br.y=!0,()=>{br.x=br.y=!1})}function qT(n,e){const r=BO(n),o=new AbortController,a={passive:!0,...e,signal:o.signal};return[r,a,()=>o.abort()]}function V_(n){return!(n.pointerType==="touch"||IT())}function FO(n,e,r={}){const[o,a,l]=qT(n,r),u=f=>{if(!V_(f))return;const{target:m}=f,p=e(m,f);if(typeof p!="function"||!m)return;const g=v=>{V_(v)&&(p(v),m.removeEventListener("pointerleave",g))};m.addEventListener("pointerleave",g,a)};return o.forEach(f=>{f.addEventListener("pointerenter",u,a)}),l}const XT=(n,e)=>e?n===e?!0:XT(n,e.parentElement):!1,ky=n=>n.pointerType==="mouse"?typeof n.button!="number"||n.button<=0:n.isPrimary!==!1,HO=new Set(["BUTTON","INPUT","SELECT","TEXTAREA","A"]);function YO(n){return HO.has(n.tagName)||n.tabIndex!==-1}const Zh=new WeakSet;function F_(n){return e=>{e.key==="Enter"&&n(e)}}function T0(n,e){n.dispatchEvent(new PointerEvent("pointer"+e,{isPrimary:!0,bubbles:!0}))}const GO=(n,e)=>{const r=n.currentTarget;if(!r)return;const o=F_(()=>{if(Zh.has(r))return;T0(r,"down");const a=F_(()=>{T0(r,"up")}),l=()=>T0(r,"cancel");r.addEventListener("keyup",a,e),r.addEventListener("blur",l,e)});r.addEventListener("keydown",o,e),r.addEventListener("blur",()=>r.removeEventListener("keydown",o),e)};function H_(n){return ky(n)&&!IT()}function IO(n,e,r={}){const[o,a,l]=qT(n,r),u=f=>{const m=f.currentTarget;if(!H_(f))return;Zh.add(m);const p=e(m,f),g=(b,S)=>{window.removeEventListener("pointerup",v),window.removeEventListener("pointercancel",y),Zh.has(m)&&Zh.delete(m),H_(b)&&typeof p=="function"&&p(b,{success:S})},v=b=>{g(b,m===window||m===document||r.useGlobalTarget||XT(m,b.target))},y=b=>{g(b,!1)};window.addEventListener("pointerup",v,a),window.addEventListener("pointercancel",y,a)};return o.forEach(f=>{(r.useGlobalTarget?window:f).addEventListener("pointerdown",u,a),BT(f)&&(f.addEventListener("focus",p=>GO(p,a)),!YO(f)&&!f.hasAttribute("tabindex")&&(f.tabIndex=0))}),l}function WT(n){return aT(n)&&"ownerSVGElement"in n}function qO(n){return WT(n)&&n.tagName==="svg"}function XO(...n){const e=!Array.isArray(n[0]),r=e?0:-1,o=n[0+r],a=n[1+r],l=n[2+r],u=n[3+r],f=DT(a,l,u);return e?f(o):f}const hn=n=>!!(n&&n.getVelocity);function WO(n,e,r){const o=n.get();let a=null,l=o,u;const f=typeof o=="string"?o.replace(/[\d.-]/g,""):void 0,m=()=>{a&&(a.stop(),a=null)},p=()=>{m(),a=new Im({keyframes:[G_(n.get()),G_(l)],velocity:n.getVelocity(),type:"spring",restDelta:.001,restSpeed:.01,...r,onUpdate:u})};n.attach((v,y)=>(l=v,u=b=>y(Y_(b,f)),gt.postRender(p),n.get()),m);let g;return hn(e)&&(g=e.on("change",v=>n.set(Y_(v,f))),n.on("destroy",g)),g}function Y_(n,e){return e?n+e:n}function G_(n){return typeof n=="number"?n:parseFloat(n)}const KO=[...FT,Xt,Ea],ZO=n=>KO.find(VT(n)),qm=B.createContext({transformPagePoint:n=>n,isStatic:!1,reducedMotion:"never"});function QO(n=!0){const e=B.useContext(dy);if(e===null)return[!0,null];const{isPresent:r,onExitComplete:o,register:a}=e,l=B.useId();B.useEffect(()=>{if(n)return a(l)},[n]);const u=B.useCallback(()=>n&&o&&o(l),[l,o,n]);return!r&&o?[!1,u]:[!0]}const KT=B.createContext({strict:!1}),I_={animation:["animate","variants","whileHover","whileTap","exit","whileInView","whileFocus","whileDrag"],exit:["exit"],drag:["drag","dragControls"],focus:["whileFocus"],hover:["whileHover","onHoverStart","onHoverEnd"],tap:["whileTap","onTap","onTapStart","onTapCancel"],pan:["onPan","onPanStart","onPanSessionStart","onPanEnd"],inView:["whileInView","onViewportEnter","onViewportLeave"],layout:["layout","layoutId"]},Zl={};for(const n in I_)Zl[n]={isEnabled:e=>I_[n].some(r=>!!e[r])};function JO(n){for(const e in n)Zl[e]={...Zl[e],...n[e]}}const e8=new Set(["animate","exit","variants","initial","style","values","variants","transition","transformTemplate","custom","inherit","onBeforeLayoutMeasure","onAnimationStart","onAnimationComplete","onUpdate","onDragStart","onDrag","onDragEnd","onMeasureDragConstraints","onDirectionLock","onDragTransitionEnd","_dragX","_dragY","onHoverStart","onHoverEnd","onViewportEnter","onViewportLeave","globalTapTarget","ignoreStrict","viewport"]);function ym(n){return n.startsWith("while")||n.startsWith("drag")&&n!=="draggable"||n.startsWith("layout")||n.startsWith("onTap")||n.startsWith("onPan")||n.startsWith("onLayout")||e8.has(n)}let ZT=n=>!ym(n);function t8(n){typeof n=="function"&&(ZT=e=>e.startsWith("on")?!ym(e):n(e))}try{t8(require("@emotion/is-prop-valid").default)}catch{}function n8(n,e,r){const o={};for(const a in n)a==="values"&&typeof n.values=="object"||(ZT(a)||r===!0&&ym(a)||!e&&!ym(a)||n.draggable&&a.startsWith("onDrag"))&&(o[a]=n[a]);return o}function i8(n){if(typeof Proxy>"u")return n;const e=new Map,r=(...o)=>n(...o);return new Proxy(r,{get:(o,a)=>a==="create"?n:(e.has(a)||e.set(a,n(a)),e.get(a))})}const Xm=B.createContext({});function Wm(n){return n!==null&&typeof n=="object"&&typeof n.start=="function"}function md(n){return typeof n=="string"||Array.isArray(n)}const Ry=["animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","exit"],zy=["initial",...Ry];function Km(n){return Wm(n.animate)||zy.some(e=>md(n[e]))}function QT(n){return!!(Km(n)||n.variants)}function r8(n,e){if(Km(n)){const{initial:r,animate:o}=n;return{initial:r===!1||md(r)?r:void 0,animate:md(o)?o:void 0}}return n.inherit!==!1?e:{}}function o8(n){const{initial:e,animate:r}=r8(n,B.useContext(Xm));return B.useMemo(()=>({initial:e,animate:r}),[q_(e),q_(r)])}function q_(n){return Array.isArray(n)?n.join(" "):n}const a8=Symbol.for("motionComponentSymbol");function Dl(n){return n&&typeof n=="object"&&Object.prototype.hasOwnProperty.call(n,"current")}function s8(n,e,r){return B.useCallback(o=>{o&&n.onMount&&n.onMount(o),e&&(o?e.mount(o):e.unmount()),r&&(typeof r=="function"?r(o):Dl(r)&&(r.current=o))},[e])}const Oy=n=>n.replace(/([a-z])([A-Z])/gu,"$1-$2").toLowerCase(),l8="framerAppearId",JT="data-"+Oy(l8),eE=B.createContext({});function c8(n,e,r,o,a){var j,E;const{visualElement:l}=B.useContext(Xm),u=B.useContext(KT),f=B.useContext(dy),m=B.useContext(qm).reducedMotion,p=B.useRef(null);o=o||u.renderer,!p.current&&o&&(p.current=o(n,{visualState:e,parent:l,props:r,presenceContext:f,blockInitialAnimation:f?f.initial===!1:!1,reducedMotionConfig:m}));const g=p.current,v=B.useContext(eE);g&&!g.projection&&a&&(g.type==="html"||g.type==="svg")&&u8(p.current,r,a,v);const y=B.useRef(!1);B.useInsertionEffect(()=>{g&&y.current&&g.update(r,f)});const b=r[JT],S=B.useRef(!!b&&!((j=window.MotionHandoffIsComplete)!=null&&j.call(window,b))&&((E=window.MotionHasOptimisedAnimation)==null?void 0:E.call(window,b)));return rT(()=>{g&&(y.current=!0,window.MotionIsMounted=!0,g.updateFeatures(),Dy.render(g.render),S.current&&g.animationState&&g.animationState.animateChanges())}),B.useEffect(()=>{g&&(!S.current&&g.animationState&&g.animationState.animateChanges(),S.current&&(queueMicrotask(()=>{var C;(C=window.MotionHandoffMarkAsComplete)==null||C.call(window,b)}),S.current=!1))}),g}function u8(n,e,r,o){const{layoutId:a,layout:l,drag:u,dragConstraints:f,layoutScroll:m,layoutRoot:p,layoutCrossfade:g}=e;n.projection=new r(n.latestValues,e["data-framer-portal-id"]?void 0:tE(n.parent)),n.projection.setOptions({layoutId:a,layout:l,alwaysMeasureLayout:!!u||f&&Dl(f),visualElement:n,animationType:typeof l=="string"?l:"both",initialPromotionConfig:o,crossfade:g,layoutScroll:m,layoutRoot:p})}function tE(n){if(n)return n.options.allowProjection!==!1?n.projection:tE(n.parent)}function d8({preloadedFeatures:n,createVisualElement:e,useRender:r,useVisualState:o,Component:a}){n&&JO(n);function l(f,m){let p;const g={...B.useContext(qm),...f,layoutId:f8(f)},{isStatic:v}=g,y=o8(f),b=o(f,v);if(!v&&uy){h8();const S=m8(g);p=S.MeasureLayout,y.visualElement=c8(a,b,g,e,S.ProjectionNode)}return d.jsxs(Xm.Provider,{value:y,children:[p&&y.visualElement?d.jsx(p,{visualElement:y.visualElement,...g}):null,r(a,f,s8(b,y.visualElement,m),b,v,y.visualElement)]})}l.displayName=`motion.${typeof a=="string"?a:`create(${a.displayName??a.name??""})`}`;const u=B.forwardRef(l);return u[a8]=a,u}function f8({layoutId:n}){const e=B.useContext(iT).id;return e&&n!==void 0?e+"-"+n:n}function h8(n,e){B.useContext(KT).strict}function m8(n){const{drag:e,layout:r}=Zl;if(!e&&!r)return{};const o={...e,...r};return{MeasureLayout:e!=null&&e.isEnabled(n)||r!=null&&r.isEnabled(n)?o.MeasureLayout:void 0,ProjectionNode:o.ProjectionNode}}const pd={};function p8(n){for(const e in n)pd[e]=n[e],yy(e)&&(pd[e].isCSSVariable=!0)}function nE(n,{layout:e,layoutId:r}){return fc.has(n)||n.startsWith("origin")||(e||r!==void 0)&&(!!pd[n]||n==="opacity")}const g8={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},x8=dc.length;function v8(n,e,r){let o="",a=!0;for(let l=0;l<x8;l++){const u=dc[l],f=n[u];if(f===void 0)continue;let m=!0;if(typeof f=="number"?m=f===(u.startsWith("scale")?1:0):m=parseFloat(f)===0,!m||r){const p=GT(f,My[u]);if(!m){a=!1;const g=g8[u]||u;o+=`${g}(${p}) `}r&&(e[u]=p)}}return o=o.trim(),r?o=r(e,a?"":o):a&&(o="none"),o}function Ny(n,e,r){const{style:o,vars:a,transformOrigin:l}=n;let u=!1,f=!1;for(const m in e){const p=e[m];if(fc.has(m)){u=!0;continue}else if(yy(m)){a[m]=p;continue}else{const g=GT(p,My[m]);m.startsWith("origin")?(f=!0,l[m]=g):o[m]=g}}if(e.transform||(u||r?o.transform=v8(e,n.transform,r):o.transform&&(o.transform="none")),f){const{originX:m="50%",originY:p="50%",originZ:g=0}=l;o.transformOrigin=`${m} ${p} ${g}`}}const Ly=()=>({style:{},transform:{},transformOrigin:{},vars:{}});function iE(n,e,r){for(const o in e)!hn(e[o])&&!nE(o,r)&&(n[o]=e[o])}function y8({transformTemplate:n},e){return B.useMemo(()=>{const r=Ly();return Ny(r,e,n),Object.assign({},r.vars,r.style)},[e])}function b8(n,e){const r=n.style||{},o={};return iE(o,r,n),Object.assign(o,y8(n,e)),o}function w8(n,e){const r={},o=b8(n,e);return n.drag&&n.dragListener!==!1&&(r.draggable=!1,o.userSelect=o.WebkitUserSelect=o.WebkitTouchCallout="none",o.touchAction=n.drag===!0?"none":`pan-${n.drag==="x"?"y":"x"}`),n.tabIndex===void 0&&(n.onTap||n.onTapStart||n.whileTap)&&(r.tabIndex=0),r.style=o,r}const _8={offset:"stroke-dashoffset",array:"stroke-dasharray"},S8={offset:"strokeDashoffset",array:"strokeDasharray"};function j8(n,e,r=1,o=0,a=!0){n.pathLength=1;const l=a?_8:S8;n[l.offset]=we.transform(-o);const u=we.transform(e),f=we.transform(r);n[l.array]=`${u} ${f}`}function rE(n,{attrX:e,attrY:r,attrScale:o,pathLength:a,pathSpacing:l=1,pathOffset:u=0,...f},m,p,g){if(Ny(n,f,p),m){n.style.viewBox&&(n.attrs.viewBox=n.style.viewBox);return}n.attrs=n.style,n.style={};const{attrs:v,style:y}=n;v.transform&&(y.transform=v.transform,delete v.transform),(y.transform||v.transformOrigin)&&(y.transformOrigin=v.transformOrigin??"50% 50%",delete v.transformOrigin),y.transform&&(y.transformBox=(g==null?void 0:g.transformBox)??"fill-box",delete v.transformBox),e!==void 0&&(v.x=e),r!==void 0&&(v.y=r),o!==void 0&&(v.scale=o),a!==void 0&&j8(v,a,l,u,!1)}const oE=()=>({...Ly(),attrs:{}}),aE=n=>typeof n=="string"&&n.toLowerCase()==="svg";function A8(n,e,r,o){const a=B.useMemo(()=>{const l=oE();return rE(l,e,aE(o),n.transformTemplate,n.style),{...l.attrs,style:{...l.style}}},[e]);if(n.style){const l={};iE(l,n.style,n),a.style={...l,...a.style}}return a}const T8=["animate","circle","defs","desc","ellipse","g","image","line","filter","marker","mask","metadata","path","pattern","polygon","polyline","rect","stop","switch","symbol","svg","text","tspan","use","view"];function Uy(n){return typeof n!="string"||n.includes("-")?!1:!!(T8.indexOf(n)>-1||/[A-Z]/u.test(n))}function E8(n=!1){return(r,o,a,{latestValues:l},u)=>{const m=(Uy(r)?A8:w8)(o,l,u,r),p=n8(o,typeof r=="string",n),g=r!==B.Fragment?{...p,...m,ref:a}:{},{children:v}=o,y=B.useMemo(()=>hn(v)?v.get():v,[v]);return B.createElement(r,{...g,children:y})}}function X_(n){const e=[{},{}];return n==null||n.values.forEach((r,o)=>{e[0][o]=r.get(),e[1][o]=r.getVelocity()}),e}function By(n,e,r,o){if(typeof e=="function"){const[a,l]=X_(o);e=e(r!==void 0?r:n.custom,a,l)}if(typeof e=="string"&&(e=n.variants&&n.variants[e]),typeof e=="function"){const[a,l]=X_(o);e=e(r!==void 0?r:n.custom,a,l)}return e}function Qh(n){return hn(n)?n.get():n}function C8({scrapeMotionValuesFromProps:n,createRenderState:e},r,o,a){return{latestValues:M8(r,o,a,n),renderState:e()}}const sE=n=>(e,r)=>{const o=B.useContext(Xm),a=B.useContext(dy),l=()=>C8(n,e,o,a);return r?l():cy(l)};function M8(n,e,r,o){const a={},l=o(n,{});for(const y in l)a[y]=Qh(l[y]);let{initial:u,animate:f}=n;const m=Km(n),p=QT(n);e&&p&&!m&&n.inherit!==!1&&(u===void 0&&(u=e.initial),f===void 0&&(f=e.animate));let g=r?r.initial===!1:!1;g=g||u===!1;const v=g?f:u;if(v&&typeof v!="boolean"&&!Wm(v)){const y=Array.isArray(v)?v:[v];for(let b=0;b<y.length;b++){const S=By(n,y[b]);if(S){const{transitionEnd:j,transition:E,...C}=S;for(const M in C){let D=C[M];if(Array.isArray(D)){const R=g?D.length-1:0;D=D[R]}D!==null&&(a[M]=D)}for(const M in j)a[M]=j[M]}}}return a}function $y(n,e,r){var l;const{style:o}=n,a={};for(const u in o)(hn(o[u])||e.style&&hn(e.style[u])||nE(u,n)||((l=r==null?void 0:r.getValue(u))==null?void 0:l.liveStyle)!==void 0)&&(a[u]=o[u]);return a}const D8={useVisualState:sE({scrapeMotionValuesFromProps:$y,createRenderState:Ly})};function lE(n,e,r){const o=$y(n,e,r);for(const a in n)if(hn(n[a])||hn(e[a])){const l=dc.indexOf(a)!==-1?"attr"+a.charAt(0).toUpperCase()+a.substring(1):a;o[l]=n[a]}return o}const k8={useVisualState:sE({scrapeMotionValuesFromProps:lE,createRenderState:oE})};function R8(n,e){return function(o,{forwardMotionProps:a}={forwardMotionProps:!1}){const u={...Uy(o)?k8:D8,preloadedFeatures:n,useRender:E8(a),createVisualElement:e,Component:o};return d8(u)}}function gd(n,e,r){const o=n.getProps();return By(o,e,r!==void 0?r:o.custom,n)}const rv=n=>Array.isArray(n);function z8(n,e,r){n.hasValue(e)?n.getValue(e).set(r):n.addValue(e,Ds(r))}function O8(n){return rv(n)?n[n.length-1]||0:n}function N8(n,e){const r=gd(n,e);let{transitionEnd:o={},transition:a={},...l}=r||{};l={...l,...o};for(const u in l){const f=O8(l[u]);z8(n,u,f)}}function L8(n){return!!(hn(n)&&n.add)}function ov(n,e){const r=n.getValue("willChange");if(L8(r))return r.add(e);if(!r&&No.WillChange){const o=new No.WillChange("auto");n.addValue("willChange",o),o.add(e)}}function cE(n){return n.props[JT]}const U8=n=>n!==null;function B8(n,{repeat:e,repeatType:r="loop"},o){const a=n.filter(U8),l=e&&r!=="loop"&&e%2===1?0:a.length-1;return a[l]}const $8={type:"spring",stiffness:500,damping:25,restSpeed:10},P8=n=>({type:"spring",stiffness:550,damping:n===0?2*Math.sqrt(550):30,restSpeed:10}),V8={type:"keyframes",duration:.8},F8={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},H8=(n,{keyframes:e})=>e.length>2?V8:fc.has(n)?n.startsWith("scale")?P8(e[1]):$8:F8;function Y8({when:n,delay:e,delayChildren:r,staggerChildren:o,staggerDirection:a,repeat:l,repeatType:u,repeatDelay:f,from:m,elapsed:p,...g}){return!!Object.keys(g).length}const Py=(n,e,r,o={},a,l)=>u=>{const f=Cy(o,n)||{},m=f.delay||o.delay||0;let{elapsed:p=0}=o;p=p-Pr(m);const g={keyframes:Array.isArray(r)?r:[null,r],ease:"easeOut",velocity:e.getVelocity(),...f,delay:-p,onUpdate:y=>{e.set(y),f.onUpdate&&f.onUpdate(y)},onComplete:()=>{u(),f.onComplete&&f.onComplete()},name:n,motionValue:e,element:l?void 0:a};Y8(f)||Object.assign(g,H8(n,g)),g.duration&&(g.duration=Pr(g.duration)),g.repeatDelay&&(g.repeatDelay=Pr(g.repeatDelay)),g.from!==void 0&&(g.keyframes[0]=g.from);let v=!1;if((g.type===!1||g.duration===0&&!g.repeatDelay)&&(g.duration=0,g.delay===0&&(v=!0)),(No.instantAnimations||No.skipAnimations)&&(v=!0,g.duration=0,g.delay=0),g.allowFlatten=!f.type&&!f.ease,v&&!l&&e.get()!==void 0){const y=B8(g.keyframes,f);if(y!==void 0){gt.update(()=>{g.onUpdate(y),g.onComplete()});return}}return f.isSync?new Im(g):new AO(g)};function G8({protectedKeys:n,needsAnimating:e},r){const o=n.hasOwnProperty(r)&&e[r]!==!0;return e[r]=!1,o}function uE(n,e,{delay:r=0,transitionOverride:o,type:a}={}){let{transition:l=n.getDefaultTransition(),transitionEnd:u,...f}=e;o&&(l=o);const m=[],p=a&&n.animationState&&n.animationState.getState()[a];for(const g in f){const v=n.getValue(g,n.latestValues[g]??null),y=f[g];if(y===void 0||p&&G8(p,g))continue;const b={delay:r,...Cy(l||{},g)},S=v.get();if(S!==void 0&&!v.isAnimating&&!Array.isArray(y)&&y===S&&!b.velocity)continue;let j=!1;if(window.MotionHandoffAnimation){const C=cE(n);if(C){const M=window.MotionHandoffAnimation(C,g,gt);M!==null&&(b.startTime=M,j=!0)}}ov(n,g),v.start(Py(g,v,y,n.shouldReduceMotion&&PT.has(g)?{type:!1}:b,n,j));const E=v.animation;E&&m.push(E)}return u&&Promise.all(m).then(()=>{gt.update(()=>{u&&N8(n,u)})}),m}function av(n,e,r={}){var m;const o=gd(n,e,r.type==="exit"?(m=n.presenceContext)==null?void 0:m.custom:void 0);let{transition:a=n.getDefaultTransition()||{}}=o||{};r.transitionOverride&&(a=r.transitionOverride);const l=o?()=>Promise.all(uE(n,o,r)):()=>Promise.resolve(),u=n.variantChildren&&n.variantChildren.size?(p=0)=>{const{delayChildren:g=0,staggerChildren:v,staggerDirection:y}=a;return I8(n,e,g+p,v,y,r)}:()=>Promise.resolve(),{when:f}=a;if(f){const[p,g]=f==="beforeChildren"?[l,u]:[u,l];return p().then(()=>g())}else return Promise.all([l(),u(r.delay)])}function I8(n,e,r=0,o=0,a=1,l){const u=[],f=(n.variantChildren.size-1)*o,m=a===1?(p=0)=>p*o:(p=0)=>f-p*o;return Array.from(n.variantChildren).sort(q8).forEach((p,g)=>{p.notify("AnimationStart",e),u.push(av(p,e,{...l,delay:r+m(g)}).then(()=>p.notify("AnimationComplete",e)))}),Promise.all(u)}function q8(n,e){return n.sortNodePosition(e)}function X8(n,e,r={}){n.notify("AnimationStart",e);let o;if(Array.isArray(e)){const a=e.map(l=>av(n,l,r));o=Promise.all(a)}else if(typeof e=="string")o=av(n,e,r);else{const a=typeof e=="function"?gd(n,e,r.custom):e;o=Promise.all(uE(n,a,r))}return o.then(()=>{n.notify("AnimationComplete",e)})}function dE(n,e){if(!Array.isArray(e))return!1;const r=e.length;if(r!==n.length)return!1;for(let o=0;o<r;o++)if(e[o]!==n[o])return!1;return!0}const W8=zy.length;function fE(n){if(!n)return;if(!n.isControllingVariants){const r=n.parent?fE(n.parent)||{}:{};return n.props.initial!==void 0&&(r.initial=n.props.initial),r}const e={};for(let r=0;r<W8;r++){const o=zy[r],a=n.props[o];(md(a)||a===!1)&&(e[o]=a)}return e}const K8=[...Ry].reverse(),Z8=Ry.length;function Q8(n){return e=>Promise.all(e.map(({animation:r,options:o})=>X8(n,r,o)))}function J8(n){let e=Q8(n),r=W_(),o=!0;const a=m=>(p,g)=>{var y;const v=gd(n,g,m==="exit"?(y=n.presenceContext)==null?void 0:y.custom:void 0);if(v){const{transition:b,transitionEnd:S,...j}=v;p={...p,...j,...S}}return p};function l(m){e=m(n)}function u(m){const{props:p}=n,g=fE(n.parent)||{},v=[],y=new Set;let b={},S=1/0;for(let E=0;E<Z8;E++){const C=K8[E],M=r[C],D=p[C]!==void 0?p[C]:g[C],R=md(D),k=C===m?M.isActive:null;k===!1&&(S=E);let N=D===g[C]&&D!==p[C]&&R;if(N&&o&&n.manuallyAnimateOnMount&&(N=!1),M.protectedKeys={...b},!M.isActive&&k===null||!D&&!M.prevProp||Wm(D)||typeof D=="boolean")continue;const O=e6(M.prevProp,D);let U=O||C===m&&M.isActive&&!N&&R||E>S&&R,P=!1;const Z=Array.isArray(D)?D:[D];let W=Z.reduce(a(C),{});k===!1&&(W={});const{prevResolvedValues:Y={}}=M,oe={...Y,...W},ie=I=>{U=!0,y.has(I)&&(P=!0,y.delete(I)),M.needsAnimating[I]=!0;const te=n.getValue(I);te&&(te.liveStyle=!1)};for(const I in oe){const te=W[I],se=Y[I];if(b.hasOwnProperty(I))continue;let A=!1;rv(te)&&rv(se)?A=!dE(te,se):A=te!==se,A?te!=null?ie(I):y.add(I):te!==void 0&&y.has(I)?ie(I):M.protectedKeys[I]=!0}M.prevProp=D,M.prevResolvedValues=W,M.isActive&&(b={...b,...W}),o&&n.blockInitialAnimation&&(U=!1),U&&(!(N&&O)||P)&&v.push(...Z.map(I=>({animation:I,options:{type:C}})))}if(y.size){const E={};if(typeof p.initial!="boolean"){const C=gd(n,Array.isArray(p.initial)?p.initial[0]:p.initial);C&&C.transition&&(E.transition=C.transition)}y.forEach(C=>{const M=n.getBaseTarget(C),D=n.getValue(C);D&&(D.liveStyle=!0),E[C]=M??null}),v.push({animation:E})}let j=!!v.length;return o&&(p.initial===!1||p.initial===p.animate)&&!n.manuallyAnimateOnMount&&(j=!1),o=!1,j?e(v):Promise.resolve()}function f(m,p){var v;if(r[m].isActive===p)return Promise.resolve();(v=n.variantChildren)==null||v.forEach(y=>{var b;return(b=y.animationState)==null?void 0:b.setActive(m,p)}),r[m].isActive=p;const g=u(m);for(const y in r)r[y].protectedKeys={};return g}return{animateChanges:u,setActive:f,setAnimateFunction:l,getState:()=>r,reset:()=>{r=W_(),o=!0}}}function e6(n,e){return typeof e=="string"?e!==n:Array.isArray(e)?!dE(e,n):!1}function es(n=!1){return{isActive:n,protectedKeys:{},needsAnimating:{},prevResolvedValues:{}}}function W_(){return{animate:es(!0),whileInView:es(),whileHover:es(),whileTap:es(),whileDrag:es(),whileFocus:es(),exit:es()}}class ka{constructor(e){this.isMounted=!1,this.node=e}update(){}}class t6 extends ka{constructor(e){super(e),e.animationState||(e.animationState=J8(e))}updateAnimationControlsSubscription(){const{animate:e}=this.node.getProps();Wm(e)&&(this.unmountControls=e.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){const{animate:e}=this.node.getProps(),{animate:r}=this.node.prevProps||{};e!==r&&this.updateAnimationControlsSubscription()}unmount(){var e;this.node.animationState.reset(),(e=this.unmountControls)==null||e.call(this)}}let n6=0;class i6 extends ka{constructor(){super(...arguments),this.id=n6++}update(){if(!this.node.presenceContext)return;const{isPresent:e,onExitComplete:r}=this.node.presenceContext,{isPresent:o}=this.node.prevPresenceContext||{};if(!this.node.animationState||e===o)return;const a=this.node.animationState.setActive("exit",!e);r&&!e&&a.then(()=>{r(this.id)})}mount(){const{register:e,onExitComplete:r}=this.node.presenceContext||{};r&&r(this.id),e&&(this.unmount=e(this.id))}unmount(){}}const r6={animation:{Feature:t6},exit:{Feature:i6}};function xd(n,e,r,o={passive:!0}){return n.addEventListener(e,r,o),()=>n.removeEventListener(e,r)}function Nd(n){return{point:{x:n.pageX,y:n.pageY}}}const o6=n=>e=>ky(e)&&n(e,Nd(e));function qu(n,e,r,o){return xd(n,e,o6(r),o)}function hE({top:n,left:e,right:r,bottom:o}){return{x:{min:e,max:r},y:{min:n,max:o}}}function a6({x:n,y:e}){return{top:e.min,right:n.max,bottom:e.max,left:n.min}}function s6(n,e){if(!e)return n;const r=e({x:n.left,y:n.top}),o=e({x:n.right,y:n.bottom});return{top:r.y,left:r.x,bottom:o.y,right:o.x}}const mE=1e-4,l6=1-mE,c6=1+mE,pE=.01,u6=0-pE,d6=0+pE;function Wn(n){return n.max-n.min}function f6(n,e,r){return Math.abs(n-e)<=r}function K_(n,e,r,o=.5){n.origin=o,n.originPoint=jt(e.min,e.max,n.origin),n.scale=Wn(r)/Wn(e),n.translate=jt(r.min,r.max,n.origin)-n.originPoint,(n.scale>=l6&&n.scale<=c6||isNaN(n.scale))&&(n.scale=1),(n.translate>=u6&&n.translate<=d6||isNaN(n.translate))&&(n.translate=0)}function Xu(n,e,r,o){K_(n.x,e.x,r.x,o?o.originX:void 0),K_(n.y,e.y,r.y,o?o.originY:void 0)}function Z_(n,e,r){n.min=r.min+e.min,n.max=n.min+Wn(e)}function h6(n,e,r){Z_(n.x,e.x,r.x),Z_(n.y,e.y,r.y)}function Q_(n,e,r){n.min=e.min-r.min,n.max=n.min+Wn(e)}function Wu(n,e,r){Q_(n.x,e.x,r.x),Q_(n.y,e.y,r.y)}const J_=()=>({translate:0,scale:1,origin:0,originPoint:0}),kl=()=>({x:J_(),y:J_()}),eS=()=>({min:0,max:0}),Bt=()=>({x:eS(),y:eS()});function Qi(n){return[n("x"),n("y")]}function E0(n){return n===void 0||n===1}function sv({scale:n,scaleX:e,scaleY:r}){return!E0(n)||!E0(e)||!E0(r)}function ls(n){return sv(n)||gE(n)||n.z||n.rotate||n.rotateX||n.rotateY||n.skewX||n.skewY}function gE(n){return tS(n.x)||tS(n.y)}function tS(n){return n&&n!=="0%"}function bm(n,e,r){const o=n-r,a=e*o;return r+a}function nS(n,e,r,o,a){return a!==void 0&&(n=bm(n,a,o)),bm(n,r,o)+e}function lv(n,e=0,r=1,o,a){n.min=nS(n.min,e,r,o,a),n.max=nS(n.max,e,r,o,a)}function xE(n,{x:e,y:r}){lv(n.x,e.translate,e.scale,e.originPoint),lv(n.y,r.translate,r.scale,r.originPoint)}const iS=.999999999999,rS=1.0000000000001;function m6(n,e,r,o=!1){const a=r.length;if(!a)return;e.x=e.y=1;let l,u;for(let f=0;f<a;f++){l=r[f],u=l.projectionDelta;const{visualElement:m}=l.options;m&&m.props.style&&m.props.style.display==="contents"||(o&&l.options.layoutScroll&&l.scroll&&l!==l.root&&zl(n,{x:-l.scroll.offset.x,y:-l.scroll.offset.y}),u&&(e.x*=u.x.scale,e.y*=u.y.scale,xE(n,u)),o&&ls(l.latestValues)&&zl(n,l.latestValues))}e.x<rS&&e.x>iS&&(e.x=1),e.y<rS&&e.y>iS&&(e.y=1)}function Rl(n,e){n.min=n.min+e,n.max=n.max+e}function oS(n,e,r,o,a=.5){const l=jt(n.min,n.max,a);lv(n,e,r,l,o)}function zl(n,e){oS(n.x,e.x,e.scaleX,e.scale,e.originX),oS(n.y,e.y,e.scaleY,e.scale,e.originY)}function vE(n,e){return hE(s6(n.getBoundingClientRect(),e))}function p6(n,e,r){const o=vE(n,r),{scroll:a}=e;return a&&(Rl(o.x,a.offset.x),Rl(o.y,a.offset.y)),o}const yE=({current:n})=>n?n.ownerDocument.defaultView:null,aS=(n,e)=>Math.abs(n-e);function g6(n,e){const r=aS(n.x,e.x),o=aS(n.y,e.y);return Math.sqrt(r**2+o**2)}class bE{constructor(e,r,{transformPagePoint:o,contextWindow:a,dragSnapToOrigin:l=!1}={}){if(this.startEvent=null,this.lastMoveEvent=null,this.lastMoveEventInfo=null,this.handlers={},this.contextWindow=window,this.updatePoint=()=>{if(!(this.lastMoveEvent&&this.lastMoveEventInfo))return;const v=M0(this.lastMoveEventInfo,this.history),y=this.startEvent!==null,b=g6(v.offset,{x:0,y:0})>=3;if(!y&&!b)return;const{point:S}=v,{timestamp:j}=bn;this.history.push({...S,timestamp:j});const{onStart:E,onMove:C}=this.handlers;y||(E&&E(this.lastMoveEvent,v),this.startEvent=this.lastMoveEvent),C&&C(this.lastMoveEvent,v)},this.handlePointerMove=(v,y)=>{this.lastMoveEvent=v,this.lastMoveEventInfo=C0(y,this.transformPagePoint),gt.update(this.updatePoint,!0)},this.handlePointerUp=(v,y)=>{this.end();const{onEnd:b,onSessionEnd:S,resumeAnimation:j}=this.handlers;if(this.dragSnapToOrigin&&j&&j(),!(this.lastMoveEvent&&this.lastMoveEventInfo))return;const E=M0(v.type==="pointercancel"?this.lastMoveEventInfo:C0(y,this.transformPagePoint),this.history);this.startEvent&&b&&b(v,E),S&&S(v,E)},!ky(e))return;this.dragSnapToOrigin=l,this.handlers=r,this.transformPagePoint=o,this.contextWindow=a||window;const u=Nd(e),f=C0(u,this.transformPagePoint),{point:m}=f,{timestamp:p}=bn;this.history=[{...m,timestamp:p}];const{onSessionStart:g}=r;g&&g(e,M0(f,this.history)),this.removeListeners=Rd(qu(this.contextWindow,"pointermove",this.handlePointerMove),qu(this.contextWindow,"pointerup",this.handlePointerUp),qu(this.contextWindow,"pointercancel",this.handlePointerUp))}updateHandlers(e){this.handlers=e}end(){this.removeListeners&&this.removeListeners(),Lo(this.updatePoint)}}function C0(n,e){return e?{point:e(n.point)}:n}function sS(n,e){return{x:n.x-e.x,y:n.y-e.y}}function M0({point:n},e){return{point:n,delta:sS(n,wE(e)),offset:sS(n,x6(e)),velocity:v6(e,.1)}}function x6(n){return n[0]}function wE(n){return n[n.length-1]}function v6(n,e){if(n.length<2)return{x:0,y:0};let r=n.length-1,o=null;const a=wE(n);for(;r>=0&&(o=n[r],!(a.timestamp-o.timestamp>Pr(e)));)r--;if(!o)return{x:0,y:0};const l=Vr(a.timestamp-o.timestamp);if(l===0)return{x:0,y:0};const u={x:(a.x-o.x)/l,y:(a.y-o.y)/l};return u.x===1/0&&(u.x=0),u.y===1/0&&(u.y=0),u}function y6(n,{min:e,max:r},o){return e!==void 0&&n<e?n=o?jt(e,n,o.min):Math.max(n,e):r!==void 0&&n>r&&(n=o?jt(r,n,o.max):Math.min(n,r)),n}function lS(n,e,r){return{min:e!==void 0?n.min+e:void 0,max:r!==void 0?n.max+r-(n.max-n.min):void 0}}function b6(n,{top:e,left:r,bottom:o,right:a}){return{x:lS(n.x,r,a),y:lS(n.y,e,o)}}function cS(n,e){let r=e.min-n.min,o=e.max-n.max;return e.max-e.min<n.max-n.min&&([r,o]=[o,r]),{min:r,max:o}}function w6(n,e){return{x:cS(n.x,e.x),y:cS(n.y,e.y)}}function _6(n,e){let r=.5;const o=Wn(n),a=Wn(e);return a>o?r=dd(e.min,e.max-o,n.min):o>a&&(r=dd(n.min,n.max-a,e.min)),Oo(0,1,r)}function S6(n,e){const r={};return e.min!==void 0&&(r.min=e.min-n.min),e.max!==void 0&&(r.max=e.max-n.min),r}const cv=.35;function j6(n=cv){return n===!1?n=0:n===!0&&(n=cv),{x:uS(n,"left","right"),y:uS(n,"top","bottom")}}function uS(n,e,r){return{min:dS(n,e),max:dS(n,r)}}function dS(n,e){return typeof n=="number"?n:n[e]||0}const A6=new WeakMap;class T6{constructor(e){this.openDragLock=null,this.isDragging=!1,this.currentDirection=null,this.originPoint={x:0,y:0},this.constraints=!1,this.hasMutatedConstraints=!1,this.elastic=Bt(),this.visualElement=e}start(e,{snapToCursor:r=!1}={}){const{presenceContext:o}=this.visualElement;if(o&&o.isPresent===!1)return;const a=g=>{const{dragSnapToOrigin:v}=this.getProps();v?this.pauseAnimation():this.stopAnimation(),r&&this.snapToCursor(Nd(g).point)},l=(g,v)=>{const{drag:y,dragPropagation:b,onDragStart:S}=this.getProps();if(y&&!b&&(this.openDragLock&&this.openDragLock(),this.openDragLock=VO(y),!this.openDragLock))return;this.isDragging=!0,this.currentDirection=null,this.resolveConstraints(),this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,this.visualElement.projection.target=void 0),Qi(E=>{let C=this.getAxisMotionValue(E).get()||0;if(Fr.test(C)){const{projection:M}=this.visualElement;if(M&&M.layout){const D=M.layout.layoutBox[E];D&&(C=Wn(D)*(parseFloat(C)/100))}}this.originPoint[E]=C}),S&&gt.postRender(()=>S(g,v)),ov(this.visualElement,"transform");const{animationState:j}=this.visualElement;j&&j.setActive("whileDrag",!0)},u=(g,v)=>{const{dragPropagation:y,dragDirectionLock:b,onDirectionLock:S,onDrag:j}=this.getProps();if(!y&&!this.openDragLock)return;const{offset:E}=v;if(b&&this.currentDirection===null){this.currentDirection=E6(E),this.currentDirection!==null&&S&&S(this.currentDirection);return}this.updateAxis("x",v.point,E),this.updateAxis("y",v.point,E),this.visualElement.render(),j&&j(g,v)},f=(g,v)=>this.stop(g,v),m=()=>Qi(g=>{var v;return this.getAnimationState(g)==="paused"&&((v=this.getAxisMotionValue(g).animation)==null?void 0:v.play())}),{dragSnapToOrigin:p}=this.getProps();this.panSession=new bE(e,{onSessionStart:a,onStart:l,onMove:u,onSessionEnd:f,resumeAnimation:m},{transformPagePoint:this.visualElement.getTransformPagePoint(),dragSnapToOrigin:p,contextWindow:yE(this.visualElement)})}stop(e,r){const o=this.isDragging;if(this.cancel(),!o)return;const{velocity:a}=r;this.startAnimation(a);const{onDragEnd:l}=this.getProps();l&&gt.postRender(()=>l(e,r))}cancel(){this.isDragging=!1;const{projection:e,animationState:r}=this.visualElement;e&&(e.isAnimationBlocked=!1),this.panSession&&this.panSession.end(),this.panSession=void 0;const{dragPropagation:o}=this.getProps();!o&&this.openDragLock&&(this.openDragLock(),this.openDragLock=null),r&&r.setActive("whileDrag",!1)}updateAxis(e,r,o){const{drag:a}=this.getProps();if(!o||!th(e,a,this.currentDirection))return;const l=this.getAxisMotionValue(e);let u=this.originPoint[e]+o[e];this.constraints&&this.constraints[e]&&(u=y6(u,this.constraints[e],this.elastic[e])),l.set(u)}resolveConstraints(){var l;const{dragConstraints:e,dragElastic:r}=this.getProps(),o=this.visualElement.projection&&!this.visualElement.projection.layout?this.visualElement.projection.measure(!1):(l=this.visualElement.projection)==null?void 0:l.layout,a=this.constraints;e&&Dl(e)?this.constraints||(this.constraints=this.resolveRefConstraints()):e&&o?this.constraints=b6(o.layoutBox,e):this.constraints=!1,this.elastic=j6(r),a!==this.constraints&&o&&this.constraints&&!this.hasMutatedConstraints&&Qi(u=>{this.constraints!==!1&&this.getAxisMotionValue(u)&&(this.constraints[u]=S6(o.layoutBox[u],this.constraints[u]))})}resolveRefConstraints(){const{dragConstraints:e,onMeasureDragConstraints:r}=this.getProps();if(!e||!Dl(e))return!1;const o=e.current,{projection:a}=this.visualElement;if(!a||!a.layout)return!1;const l=p6(o,a.root,this.visualElement.getTransformPagePoint());let u=w6(a.layout.layoutBox,l);if(r){const f=r(a6(u));this.hasMutatedConstraints=!!f,f&&(u=hE(f))}return u}startAnimation(e){const{drag:r,dragMomentum:o,dragElastic:a,dragTransition:l,dragSnapToOrigin:u,onDragTransitionEnd:f}=this.getProps(),m=this.constraints||{},p=Qi(g=>{if(!th(g,r,this.currentDirection))return;let v=m&&m[g]||{};u&&(v={min:0,max:0});const y=a?200:1e6,b=a?40:1e7,S={type:"inertia",velocity:o?e[g]:0,bounceStiffness:y,bounceDamping:b,timeConstant:750,restDelta:1,restSpeed:10,...l,...v};return this.startAxisValueAnimation(g,S)});return Promise.all(p).then(f)}startAxisValueAnimation(e,r){const o=this.getAxisMotionValue(e);return ov(this.visualElement,e),o.start(Py(e,o,0,r,this.visualElement,!1))}stopAnimation(){Qi(e=>this.getAxisMotionValue(e).stop())}pauseAnimation(){Qi(e=>{var r;return(r=this.getAxisMotionValue(e).animation)==null?void 0:r.pause()})}getAnimationState(e){var r;return(r=this.getAxisMotionValue(e).animation)==null?void 0:r.state}getAxisMotionValue(e){const r=`_drag${e.toUpperCase()}`,o=this.visualElement.getProps(),a=o[r];return a||this.visualElement.getValue(e,(o.initial?o.initial[e]:void 0)||0)}snapToCursor(e){Qi(r=>{const{drag:o}=this.getProps();if(!th(r,o,this.currentDirection))return;const{projection:a}=this.visualElement,l=this.getAxisMotionValue(r);if(a&&a.layout){const{min:u,max:f}=a.layout.layoutBox[r];l.set(e[r]-jt(u,f,.5))}})}scalePositionWithinConstraints(){if(!this.visualElement.current)return;const{drag:e,dragConstraints:r}=this.getProps(),{projection:o}=this.visualElement;if(!Dl(r)||!o||!this.constraints)return;this.stopAnimation();const a={x:0,y:0};Qi(u=>{const f=this.getAxisMotionValue(u);if(f&&this.constraints!==!1){const m=f.get();a[u]=_6({min:m,max:m},this.constraints[u])}});const{transformTemplate:l}=this.visualElement.getProps();this.visualElement.current.style.transform=l?l({},""):"none",o.root&&o.root.updateScroll(),o.updateLayout(),this.resolveConstraints(),Qi(u=>{if(!th(u,e,null))return;const f=this.getAxisMotionValue(u),{min:m,max:p}=this.constraints[u];f.set(jt(m,p,a[u]))})}addListeners(){if(!this.visualElement.current)return;A6.set(this.visualElement,this);const e=this.visualElement.current,r=qu(e,"pointerdown",m=>{const{drag:p,dragListener:g=!0}=this.getProps();p&&g&&this.start(m)}),o=()=>{const{dragConstraints:m}=this.getProps();Dl(m)&&m.current&&(this.constraints=this.resolveRefConstraints())},{projection:a}=this.visualElement,l=a.addEventListener("measure",o);a&&!a.layout&&(a.root&&a.root.updateScroll(),a.updateLayout()),gt.read(o);const u=xd(window,"resize",()=>this.scalePositionWithinConstraints()),f=a.addEventListener("didUpdate",({delta:m,hasLayoutChanged:p})=>{this.isDragging&&p&&(Qi(g=>{const v=this.getAxisMotionValue(g);v&&(this.originPoint[g]+=m[g].translate,v.set(v.get()+m[g].translate))}),this.visualElement.render())});return()=>{u(),r(),l(),f&&f()}}getProps(){const e=this.visualElement.getProps(),{drag:r=!1,dragDirectionLock:o=!1,dragPropagation:a=!1,dragConstraints:l=!1,dragElastic:u=cv,dragMomentum:f=!0}=e;return{...e,drag:r,dragDirectionLock:o,dragPropagation:a,dragConstraints:l,dragElastic:u,dragMomentum:f}}}function th(n,e,r){return(e===!0||e===n)&&(r===null||r===n)}function E6(n,e=10){let r=null;return Math.abs(n.y)>e?r="y":Math.abs(n.x)>e&&(r="x"),r}class C6 extends ka{constructor(e){super(e),this.removeGroupControls=or,this.removeListeners=or,this.controls=new T6(e)}mount(){const{dragControls:e}=this.node.getProps();e&&(this.removeGroupControls=e.subscribe(this.controls)),this.removeListeners=this.controls.addListeners()||or}unmount(){this.removeGroupControls(),this.removeListeners()}}const fS=n=>(e,r)=>{n&&gt.postRender(()=>n(e,r))};class M6 extends ka{constructor(){super(...arguments),this.removePointerDownListener=or}onPointerDown(e){this.session=new bE(e,this.createPanHandlers(),{transformPagePoint:this.node.getTransformPagePoint(),contextWindow:yE(this.node)})}createPanHandlers(){const{onPanSessionStart:e,onPanStart:r,onPan:o,onPanEnd:a}=this.node.getProps();return{onSessionStart:fS(e),onStart:fS(r),onMove:o,onEnd:(l,u)=>{delete this.session,a&&gt.postRender(()=>a(l,u))}}}mount(){this.removePointerDownListener=qu(this.node.current,"pointerdown",e=>this.onPointerDown(e))}update(){this.session&&this.session.updateHandlers(this.createPanHandlers())}unmount(){this.removePointerDownListener(),this.session&&this.session.end()}}const Jh={hasAnimatedSinceResize:!0,hasEverUpdated:!1};function hS(n,e){return e.max===e.min?0:n/(e.max-e.min)*100}const fu={correct:(n,e)=>{if(!e.target)return n;if(typeof n=="string")if(we.test(n))n=parseFloat(n);else return n;const r=hS(n,e.target.x),o=hS(n,e.target.y);return`${r}% ${o}%`}},D6={correct:(n,{treeScale:e,projectionDelta:r})=>{const o=n,a=Ea.parse(n);if(a.length>5)return o;const l=Ea.createTransformer(n),u=typeof a[0]!="number"?1:0,f=r.x.scale*e.x,m=r.y.scale*e.y;a[0+u]/=f,a[1+u]/=m;const p=jt(f,m,.5);return typeof a[2+u]=="number"&&(a[2+u]/=p),typeof a[3+u]=="number"&&(a[3+u]/=p),l(a)}};class k6 extends B.Component{componentDidMount(){const{visualElement:e,layoutGroup:r,switchLayoutGroup:o,layoutId:a}=this.props,{projection:l}=e;p8(R6),l&&(r.group&&r.group.add(l),o&&o.register&&a&&o.register(l),l.root.didUpdate(),l.addEventListener("animationComplete",()=>{this.safeToRemove()}),l.setOptions({...l.options,onExitComplete:()=>this.safeToRemove()})),Jh.hasEverUpdated=!0}getSnapshotBeforeUpdate(e){const{layoutDependency:r,visualElement:o,drag:a,isPresent:l}=this.props,{projection:u}=o;return u&&(u.isPresent=l,a||e.layoutDependency!==r||r===void 0||e.isPresent!==l?u.willUpdate():this.safeToRemove(),e.isPresent!==l&&(l?u.promote():u.relegate()||gt.postRender(()=>{const f=u.getStack();(!f||!f.members.length)&&this.safeToRemove()}))),null}componentDidUpdate(){const{projection:e}=this.props.visualElement;e&&(e.root.didUpdate(),Dy.postRender(()=>{!e.currentAnimation&&e.isLead()&&this.safeToRemove()}))}componentWillUnmount(){const{visualElement:e,layoutGroup:r,switchLayoutGroup:o}=this.props,{projection:a}=e;a&&(a.scheduleCheckAfterUnmount(),r&&r.group&&r.group.remove(a),o&&o.deregister&&o.deregister(a))}safeToRemove(){const{safeToRemove:e}=this.props;e&&e()}render(){return null}}function _E(n){const[e,r]=QO(),o=B.useContext(iT);return d.jsx(k6,{...n,layoutGroup:o,switchLayoutGroup:B.useContext(eE),isPresent:e,safeToRemove:r})}const R6={borderRadius:{...fu,applyTo:["borderTopLeftRadius","borderTopRightRadius","borderBottomLeftRadius","borderBottomRightRadius"]},borderTopLeftRadius:fu,borderTopRightRadius:fu,borderBottomLeftRadius:fu,borderBottomRightRadius:fu,boxShadow:D6};function z6(n,e,r){const o=hn(n)?n:Ds(n);return o.start(Py("",o,e,r)),o.animation}const O6=(n,e)=>n.depth-e.depth;class N6{constructor(){this.children=[],this.isDirty=!1}add(e){fy(this.children,e),this.isDirty=!0}remove(e){hy(this.children,e),this.isDirty=!0}forEach(e){this.isDirty&&this.children.sort(O6),this.isDirty=!1,this.children.forEach(e)}}function L6(n,e){const r=ai.now(),o=({timestamp:a})=>{const l=a-r;l>=e&&(Lo(o),n(l-e))};return gt.setup(o,!0),()=>Lo(o)}const SE=["TopLeft","TopRight","BottomLeft","BottomRight"],U6=SE.length,mS=n=>typeof n=="string"?parseFloat(n):n,pS=n=>typeof n=="number"||we.test(n);function B6(n,e,r,o,a,l){a?(n.opacity=jt(0,r.opacity??1,$6(o)),n.opacityExit=jt(e.opacity??1,0,P6(o))):l&&(n.opacity=jt(e.opacity??1,r.opacity??1,o));for(let u=0;u<U6;u++){const f=`border${SE[u]}Radius`;let m=gS(e,f),p=gS(r,f);if(m===void 0&&p===void 0)continue;m||(m=0),p||(p=0),m===0||p===0||pS(m)===pS(p)?(n[f]=Math.max(jt(mS(m),mS(p),o),0),(Fr.test(p)||Fr.test(m))&&(n[f]+="%")):n[f]=p}(e.rotate||r.rotate)&&(n.rotate=jt(e.rotate||0,r.rotate||0,o))}function gS(n,e){return n[e]!==void 0?n[e]:n.borderRadius}const $6=jE(0,.5,pT),P6=jE(.5,.95,or);function jE(n,e,r){return o=>o<n?0:o>e?1:r(dd(n,e,o))}function xS(n,e){n.min=e.min,n.max=e.max}function Ki(n,e){xS(n.x,e.x),xS(n.y,e.y)}function vS(n,e){n.translate=e.translate,n.scale=e.scale,n.originPoint=e.originPoint,n.origin=e.origin}function yS(n,e,r,o,a){return n-=e,n=bm(n,1/r,o),a!==void 0&&(n=bm(n,1/a,o)),n}function V6(n,e=0,r=1,o=.5,a,l=n,u=n){if(Fr.test(e)&&(e=parseFloat(e),e=jt(u.min,u.max,e/100)-u.min),typeof e!="number")return;let f=jt(l.min,l.max,o);n===l&&(f-=e),n.min=yS(n.min,e,r,f,a),n.max=yS(n.max,e,r,f,a)}function bS(n,e,[r,o,a],l,u){V6(n,e[r],e[o],e[a],e.scale,l,u)}const F6=["x","scaleX","originX"],H6=["y","scaleY","originY"];function wS(n,e,r,o){bS(n.x,e,F6,r?r.x:void 0,o?o.x:void 0),bS(n.y,e,H6,r?r.y:void 0,o?o.y:void 0)}function _S(n){return n.translate===0&&n.scale===1}function AE(n){return _S(n.x)&&_S(n.y)}function SS(n,e){return n.min===e.min&&n.max===e.max}function Y6(n,e){return SS(n.x,e.x)&&SS(n.y,e.y)}function jS(n,e){return Math.round(n.min)===Math.round(e.min)&&Math.round(n.max)===Math.round(e.max)}function TE(n,e){return jS(n.x,e.x)&&jS(n.y,e.y)}function AS(n){return Wn(n.x)/Wn(n.y)}function TS(n,e){return n.translate===e.translate&&n.scale===e.scale&&n.originPoint===e.originPoint}class G6{constructor(){this.members=[]}add(e){fy(this.members,e),e.scheduleRender()}remove(e){if(hy(this.members,e),e===this.prevLead&&(this.prevLead=void 0),e===this.lead){const r=this.members[this.members.length-1];r&&this.promote(r)}}relegate(e){const r=this.members.findIndex(a=>e===a);if(r===0)return!1;let o;for(let a=r;a>=0;a--){const l=this.members[a];if(l.isPresent!==!1){o=l;break}}return o?(this.promote(o),!0):!1}promote(e,r){const o=this.lead;if(e!==o&&(this.prevLead=o,this.lead=e,e.show(),o)){o.instance&&o.scheduleRender(),e.scheduleRender(),e.resumeFrom=o,r&&(e.resumeFrom.preserveOpacity=!0),o.snapshot&&(e.snapshot=o.snapshot,e.snapshot.latestValues=o.animationValues||o.latestValues),e.root&&e.root.isUpdating&&(e.isLayoutDirty=!0);const{crossfade:a}=e.options;a===!1&&o.hide()}}exitAnimationComplete(){this.members.forEach(e=>{const{options:r,resumingFrom:o}=e;r.onExitComplete&&r.onExitComplete(),o&&o.options.onExitComplete&&o.options.onExitComplete()})}scheduleRender(){this.members.forEach(e=>{e.instance&&e.scheduleRender(!1)})}removeLeadSnapshot(){this.lead&&this.lead.snapshot&&(this.lead.snapshot=void 0)}}function I6(n,e,r){let o="";const a=n.x.translate/e.x,l=n.y.translate/e.y,u=(r==null?void 0:r.z)||0;if((a||l||u)&&(o=`translate3d(${a}px, ${l}px, ${u}px) `),(e.x!==1||e.y!==1)&&(o+=`scale(${1/e.x}, ${1/e.y}) `),r){const{transformPerspective:p,rotate:g,rotateX:v,rotateY:y,skewX:b,skewY:S}=r;p&&(o=`perspective(${p}px) ${o}`),g&&(o+=`rotate(${g}deg) `),v&&(o+=`rotateX(${v}deg) `),y&&(o+=`rotateY(${y}deg) `),b&&(o+=`skewX(${b}deg) `),S&&(o+=`skewY(${S}deg) `)}const f=n.x.scale*e.x,m=n.y.scale*e.y;return(f!==1||m!==1)&&(o+=`scale(${f}, ${m})`),o||"none"}const D0=["","X","Y","Z"],q6={visibility:"hidden"},X6=1e3;let W6=0;function k0(n,e,r,o){const{latestValues:a}=e;a[n]&&(r[n]=a[n],e.setStaticValue(n,0),o&&(o[n]=0))}function EE(n){if(n.hasCheckedOptimisedAppear=!0,n.root===n)return;const{visualElement:e}=n.options;if(!e)return;const r=cE(e);if(window.MotionHasOptimisedAnimation(r,"transform")){const{layout:a,layoutId:l}=n.options;window.MotionCancelOptimisedAnimation(r,"transform",gt,!(a||l))}const{parent:o}=n;o&&!o.hasCheckedOptimisedAppear&&EE(o)}function CE({attachResizeListener:n,defaultParent:e,measureScroll:r,checkIsScrollRoot:o,resetTransform:a}){return class{constructor(u={},f=e==null?void 0:e()){this.id=W6++,this.animationId=0,this.children=new Set,this.options={},this.isTreeAnimating=!1,this.isAnimationBlocked=!1,this.isLayoutDirty=!1,this.isProjectionDirty=!1,this.isSharedProjectionDirty=!1,this.isTransformDirty=!1,this.updateManuallyBlocked=!1,this.updateBlockedByResize=!1,this.isUpdating=!1,this.isSVG=!1,this.needsReset=!1,this.shouldResetTransform=!1,this.hasCheckedOptimisedAppear=!1,this.treeScale={x:1,y:1},this.eventHandlers=new Map,this.hasTreeAnimated=!1,this.updateScheduled=!1,this.scheduleUpdate=()=>this.update(),this.projectionUpdateScheduled=!1,this.checkUpdateFailed=()=>{this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())},this.updateProjection=()=>{this.projectionUpdateScheduled=!1,this.nodes.forEach(Q6),this.nodes.forEach(iN),this.nodes.forEach(rN),this.nodes.forEach(J6)},this.resolvedRelativeTargetAt=0,this.hasProjected=!1,this.isVisible=!0,this.animationProgress=0,this.sharedNodes=new Map,this.latestValues=u,this.root=f?f.root||f:this,this.path=f?[...f.path,f]:[],this.parent=f,this.depth=f?f.depth+1:0;for(let m=0;m<this.path.length;m++)this.path[m].shouldResetTransform=!0;this.root===this&&(this.nodes=new N6)}addEventListener(u,f){return this.eventHandlers.has(u)||this.eventHandlers.set(u,new gy),this.eventHandlers.get(u).add(f)}notifyListeners(u,...f){const m=this.eventHandlers.get(u);m&&m.notify(...f)}hasListeners(u){return this.eventHandlers.has(u)}mount(u){if(this.instance)return;this.isSVG=WT(u)&&!qO(u),this.instance=u;const{layoutId:f,layout:m,visualElement:p}=this.options;if(p&&!p.current&&p.mount(u),this.root.nodes.add(this),this.parent&&this.parent.children.add(this),this.root.hasTreeAnimated&&(m||f)&&(this.isLayoutDirty=!0),n){let g;const v=()=>this.root.updateBlockedByResize=!1;n(u,()=>{this.root.updateBlockedByResize=!0,g&&g(),g=L6(v,250),Jh.hasAnimatedSinceResize&&(Jh.hasAnimatedSinceResize=!1,this.nodes.forEach(CS))})}f&&this.root.registerSharedNode(f,this),this.options.animate!==!1&&p&&(f||m)&&this.addEventListener("didUpdate",({delta:g,hasLayoutChanged:v,hasRelativeLayoutChanged:y,layout:b})=>{if(this.isTreeAnimationBlocked()){this.target=void 0,this.relativeTarget=void 0;return}const S=this.options.transition||p.getDefaultTransition()||cN,{onLayoutAnimationStart:j,onLayoutAnimationComplete:E}=p.getProps(),C=!this.targetLayout||!TE(this.targetLayout,b),M=!v&&y;if(this.options.layoutRoot||this.resumeFrom||M||v&&(C||!this.currentAnimation)){this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0);const D={...Cy(S,"layout"),onPlay:j,onComplete:E};(p.shouldReduceMotion||this.options.layoutRoot)&&(D.delay=0,D.type=!1),this.startAnimation(D),this.setAnimationOrigin(g,M)}else v||CS(this),this.isLead()&&this.options.onExitComplete&&this.options.onExitComplete();this.targetLayout=b})}unmount(){this.options.layoutId&&this.willUpdate(),this.root.nodes.remove(this);const u=this.getStack();u&&u.remove(this),this.parent&&this.parent.children.delete(this),this.instance=void 0,this.eventHandlers.clear(),Lo(this.updateProjection)}blockUpdate(){this.updateManuallyBlocked=!0}unblockUpdate(){this.updateManuallyBlocked=!1}isUpdateBlocked(){return this.updateManuallyBlocked||this.updateBlockedByResize}isTreeAnimationBlocked(){return this.isAnimationBlocked||this.parent&&this.parent.isTreeAnimationBlocked()||!1}startUpdate(){this.isUpdateBlocked()||(this.isUpdating=!0,this.nodes&&this.nodes.forEach(oN),this.animationId++)}getTransformTemplate(){const{visualElement:u}=this.options;return u&&u.getProps().transformTemplate}willUpdate(u=!0){if(this.root.hasTreeAnimated=!0,this.root.isUpdateBlocked()){this.options.onExitComplete&&this.options.onExitComplete();return}if(window.MotionCancelOptimisedAnimation&&!this.hasCheckedOptimisedAppear&&EE(this),!this.root.isUpdating&&this.root.startUpdate(),this.isLayoutDirty)return;this.isLayoutDirty=!0;for(let g=0;g<this.path.length;g++){const v=this.path[g];v.shouldResetTransform=!0,v.updateScroll("snapshot"),v.options.layoutRoot&&v.willUpdate(!1)}const{layoutId:f,layout:m}=this.options;if(f===void 0&&!m)return;const p=this.getTransformTemplate();this.prevTransformTemplateValue=p?p(this.latestValues,""):void 0,this.updateSnapshot(),u&&this.notifyListeners("willUpdate")}update(){if(this.updateScheduled=!1,this.isUpdateBlocked()){this.unblockUpdate(),this.clearAllSnapshots(),this.nodes.forEach(ES);return}this.isUpdating||this.nodes.forEach(tN),this.isUpdating=!1,this.nodes.forEach(nN),this.nodes.forEach(K6),this.nodes.forEach(Z6),this.clearAllSnapshots();const f=ai.now();bn.delta=Oo(0,1e3/60,f-bn.timestamp),bn.timestamp=f,bn.isProcessing=!0,_0.update.process(bn),_0.preRender.process(bn),_0.render.process(bn),bn.isProcessing=!1}didUpdate(){this.updateScheduled||(this.updateScheduled=!0,Dy.read(this.scheduleUpdate))}clearAllSnapshots(){this.nodes.forEach(eN),this.sharedNodes.forEach(aN)}scheduleUpdateProjection(){this.projectionUpdateScheduled||(this.projectionUpdateScheduled=!0,gt.preRender(this.updateProjection,!1,!0))}scheduleCheckAfterUnmount(){gt.postRender(()=>{this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()})}updateSnapshot(){this.snapshot||!this.instance||(this.snapshot=this.measure(),this.snapshot&&!Wn(this.snapshot.measuredBox.x)&&!Wn(this.snapshot.measuredBox.y)&&(this.snapshot=void 0))}updateLayout(){if(!this.instance||(this.updateScroll(),!(this.options.alwaysMeasureLayout&&this.isLead())&&!this.isLayoutDirty))return;if(this.resumeFrom&&!this.resumeFrom.instance)for(let m=0;m<this.path.length;m++)this.path[m].updateScroll();const u=this.layout;this.layout=this.measure(!1),this.layoutCorrected=Bt(),this.isLayoutDirty=!1,this.projectionDelta=void 0,this.notifyListeners("measure",this.layout.layoutBox);const{visualElement:f}=this.options;f&&f.notify("LayoutMeasure",this.layout.layoutBox,u?u.layoutBox:void 0)}updateScroll(u="measure"){let f=!!(this.options.layoutScroll&&this.instance);if(this.scroll&&this.scroll.animationId===this.root.animationId&&this.scroll.phase===u&&(f=!1),f&&this.instance){const m=o(this.instance);this.scroll={animationId:this.root.animationId,phase:u,isRoot:m,offset:r(this.instance),wasRoot:this.scroll?this.scroll.isRoot:m}}}resetTransform(){if(!a)return;const u=this.isLayoutDirty||this.shouldResetTransform||this.options.alwaysMeasureLayout,f=this.projectionDelta&&!AE(this.projectionDelta),m=this.getTransformTemplate(),p=m?m(this.latestValues,""):void 0,g=p!==this.prevTransformTemplateValue;u&&this.instance&&(f||ls(this.latestValues)||g)&&(a(this.instance,p),this.shouldResetTransform=!1,this.scheduleRender())}measure(u=!0){const f=this.measurePageBox();let m=this.removeElementScroll(f);return u&&(m=this.removeTransform(m)),uN(m),{animationId:this.root.animationId,measuredBox:f,layoutBox:m,latestValues:{},source:this.id}}measurePageBox(){var p;const{visualElement:u}=this.options;if(!u)return Bt();const f=u.measureViewportBox();if(!(((p=this.scroll)==null?void 0:p.wasRoot)||this.path.some(dN))){const{scroll:g}=this.root;g&&(Rl(f.x,g.offset.x),Rl(f.y,g.offset.y))}return f}removeElementScroll(u){var m;const f=Bt();if(Ki(f,u),(m=this.scroll)!=null&&m.wasRoot)return f;for(let p=0;p<this.path.length;p++){const g=this.path[p],{scroll:v,options:y}=g;g!==this.root&&v&&y.layoutScroll&&(v.wasRoot&&Ki(f,u),Rl(f.x,v.offset.x),Rl(f.y,v.offset.y))}return f}applyTransform(u,f=!1){const m=Bt();Ki(m,u);for(let p=0;p<this.path.length;p++){const g=this.path[p];!f&&g.options.layoutScroll&&g.scroll&&g!==g.root&&zl(m,{x:-g.scroll.offset.x,y:-g.scroll.offset.y}),ls(g.latestValues)&&zl(m,g.latestValues)}return ls(this.latestValues)&&zl(m,this.latestValues),m}removeTransform(u){const f=Bt();Ki(f,u);for(let m=0;m<this.path.length;m++){const p=this.path[m];if(!p.instance||!ls(p.latestValues))continue;sv(p.latestValues)&&p.updateSnapshot();const g=Bt(),v=p.measurePageBox();Ki(g,v),wS(f,p.latestValues,p.snapshot?p.snapshot.layoutBox:void 0,g)}return ls(this.latestValues)&&wS(f,this.latestValues),f}setTargetDelta(u){this.targetDelta=u,this.root.scheduleUpdateProjection(),this.isProjectionDirty=!0}setOptions(u){this.options={...this.options,...u,crossfade:u.crossfade!==void 0?u.crossfade:!0}}clearMeasurements(){this.scroll=void 0,this.layout=void 0,this.snapshot=void 0,this.prevTransformTemplateValue=void 0,this.targetDelta=void 0,this.target=void 0,this.isLayoutDirty=!1}forceRelativeParentToResolveTarget(){this.relativeParent&&this.relativeParent.resolvedRelativeTargetAt!==bn.timestamp&&this.relativeParent.resolveTargetDelta(!0)}resolveTargetDelta(u=!1){var y;const f=this.getLead();this.isProjectionDirty||(this.isProjectionDirty=f.isProjectionDirty),this.isTransformDirty||(this.isTransformDirty=f.isTransformDirty),this.isSharedProjectionDirty||(this.isSharedProjectionDirty=f.isSharedProjectionDirty);const m=!!this.resumingFrom||this!==f;if(!(u||m&&this.isSharedProjectionDirty||this.isProjectionDirty||(y=this.parent)!=null&&y.isProjectionDirty||this.attemptToResolveRelativeTarget||this.root.updateBlockedByResize))return;const{layout:g,layoutId:v}=this.options;if(!(!this.layout||!(g||v))){if(this.resolvedRelativeTargetAt=bn.timestamp,!this.targetDelta&&!this.relativeTarget){const b=this.getClosestProjectingParent();b&&b.layout&&this.animationProgress!==1?(this.relativeParent=b,this.forceRelativeParentToResolveTarget(),this.relativeTarget=Bt(),this.relativeTargetOrigin=Bt(),Wu(this.relativeTargetOrigin,this.layout.layoutBox,b.layout.layoutBox),Ki(this.relativeTarget,this.relativeTargetOrigin)):this.relativeParent=this.relativeTarget=void 0}if(!(!this.relativeTarget&&!this.targetDelta)&&(this.target||(this.target=Bt(),this.targetWithTransforms=Bt()),this.relativeTarget&&this.relativeTargetOrigin&&this.relativeParent&&this.relativeParent.target?(this.forceRelativeParentToResolveTarget(),h6(this.target,this.relativeTarget,this.relativeParent.target)):this.targetDelta?(this.resumingFrom?this.target=this.applyTransform(this.layout.layoutBox):Ki(this.target,this.layout.layoutBox),xE(this.target,this.targetDelta)):Ki(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget)){this.attemptToResolveRelativeTarget=!1;const b=this.getClosestProjectingParent();b&&!!b.resumingFrom==!!this.resumingFrom&&!b.options.layoutScroll&&b.target&&this.animationProgress!==1?(this.relativeParent=b,this.forceRelativeParentToResolveTarget(),this.relativeTarget=Bt(),this.relativeTargetOrigin=Bt(),Wu(this.relativeTargetOrigin,this.target,b.target),Ki(this.relativeTarget,this.relativeTargetOrigin)):this.relativeParent=this.relativeTarget=void 0}}}getClosestProjectingParent(){if(!(!this.parent||sv(this.parent.latestValues)||gE(this.parent.latestValues)))return this.parent.isProjecting()?this.parent:this.parent.getClosestProjectingParent()}isProjecting(){return!!((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)}calcProjection(){var S;const u=this.getLead(),f=!!this.resumingFrom||this!==u;let m=!0;if((this.isProjectionDirty||(S=this.parent)!=null&&S.isProjectionDirty)&&(m=!1),f&&(this.isSharedProjectionDirty||this.isTransformDirty)&&(m=!1),this.resolvedRelativeTargetAt===bn.timestamp&&(m=!1),m)return;const{layout:p,layoutId:g}=this.options;if(this.isTreeAnimating=!!(this.parent&&this.parent.isTreeAnimating||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!(p||g))return;Ki(this.layoutCorrected,this.layout.layoutBox);const v=this.treeScale.x,y=this.treeScale.y;m6(this.layoutCorrected,this.treeScale,this.path,f),u.layout&&!u.target&&(this.treeScale.x!==1||this.treeScale.y!==1)&&(u.target=u.layout.layoutBox,u.targetWithTransforms=Bt());const{target:b}=u;if(!b){this.prevProjectionDelta&&(this.createProjectionDeltas(),this.scheduleRender());return}!this.projectionDelta||!this.prevProjectionDelta?this.createProjectionDeltas():(vS(this.prevProjectionDelta.x,this.projectionDelta.x),vS(this.prevProjectionDelta.y,this.projectionDelta.y)),Xu(this.projectionDelta,this.layoutCorrected,b,this.latestValues),(this.treeScale.x!==v||this.treeScale.y!==y||!TS(this.projectionDelta.x,this.prevProjectionDelta.x)||!TS(this.projectionDelta.y,this.prevProjectionDelta.y))&&(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners("projectionUpdate",b))}hide(){this.isVisible=!1}show(){this.isVisible=!0}scheduleRender(u=!0){var f;if((f=this.options.visualElement)==null||f.scheduleRender(),u){const m=this.getStack();m&&m.scheduleRender()}this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)}createProjectionDeltas(){this.prevProjectionDelta=kl(),this.projectionDelta=kl(),this.projectionDeltaWithTransform=kl()}setAnimationOrigin(u,f=!1){const m=this.snapshot,p=m?m.latestValues:{},g={...this.latestValues},v=kl();(!this.relativeParent||!this.relativeParent.options.layoutRoot)&&(this.relativeTarget=this.relativeTargetOrigin=void 0),this.attemptToResolveRelativeTarget=!f;const y=Bt(),b=m?m.source:void 0,S=this.layout?this.layout.source:void 0,j=b!==S,E=this.getStack(),C=!E||E.members.length<=1,M=!!(j&&!C&&this.options.crossfade===!0&&!this.path.some(lN));this.animationProgress=0;let D;this.mixTargetDelta=R=>{const k=R/1e3;MS(v.x,u.x,k),MS(v.y,u.y,k),this.setTargetDelta(v),this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&this.relativeParent&&this.relativeParent.layout&&(Wu(y,this.layout.layoutBox,this.relativeParent.layout.layoutBox),sN(this.relativeTarget,this.relativeTargetOrigin,y,k),D&&Y6(this.relativeTarget,D)&&(this.isProjectionDirty=!1),D||(D=Bt()),Ki(D,this.relativeTarget)),j&&(this.animationValues=g,B6(g,p,this.latestValues,k,M,C)),this.root.scheduleUpdateProjection(),this.scheduleRender(),this.animationProgress=k},this.mixTargetDelta(this.options.layoutRoot?1e3:0)}startAnimation(u){var f,m,p;this.notifyListeners("animationStart"),(f=this.currentAnimation)==null||f.stop(),(p=(m=this.resumingFrom)==null?void 0:m.currentAnimation)==null||p.stop(),this.pendingAnimation&&(Lo(this.pendingAnimation),this.pendingAnimation=void 0),this.pendingAnimation=gt.update(()=>{Jh.hasAnimatedSinceResize=!0,this.motionValue||(this.motionValue=Ds(0)),this.currentAnimation=z6(this.motionValue,[0,1e3],{...u,velocity:0,isSync:!0,onUpdate:g=>{this.mixTargetDelta(g),u.onUpdate&&u.onUpdate(g)},onStop:()=>{},onComplete:()=>{u.onComplete&&u.onComplete(),this.completeAnimation()}}),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0})}completeAnimation(){this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0);const u=this.getStack();u&&u.exitAnimationComplete(),this.resumingFrom=this.currentAnimation=this.animationValues=void 0,this.notifyListeners("animationComplete")}finishAnimation(){this.currentAnimation&&(this.mixTargetDelta&&this.mixTargetDelta(X6),this.currentAnimation.stop()),this.completeAnimation()}applyTransformsToTarget(){const u=this.getLead();let{targetWithTransforms:f,target:m,layout:p,latestValues:g}=u;if(!(!f||!m||!p)){if(this!==u&&this.layout&&p&&ME(this.options.animationType,this.layout.layoutBox,p.layoutBox)){m=this.target||Bt();const v=Wn(this.layout.layoutBox.x);m.x.min=u.target.x.min,m.x.max=m.x.min+v;const y=Wn(this.layout.layoutBox.y);m.y.min=u.target.y.min,m.y.max=m.y.min+y}Ki(f,m),zl(f,g),Xu(this.projectionDeltaWithTransform,this.layoutCorrected,f,g)}}registerSharedNode(u,f){this.sharedNodes.has(u)||this.sharedNodes.set(u,new G6),this.sharedNodes.get(u).add(f);const p=f.options.initialPromotionConfig;f.promote({transition:p?p.transition:void 0,preserveFollowOpacity:p&&p.shouldPreserveFollowOpacity?p.shouldPreserveFollowOpacity(f):void 0})}isLead(){const u=this.getStack();return u?u.lead===this:!0}getLead(){var f;const{layoutId:u}=this.options;return u?((f=this.getStack())==null?void 0:f.lead)||this:this}getPrevLead(){var f;const{layoutId:u}=this.options;return u?(f=this.getStack())==null?void 0:f.prevLead:void 0}getStack(){const{layoutId:u}=this.options;if(u)return this.root.sharedNodes.get(u)}promote({needsReset:u,transition:f,preserveFollowOpacity:m}={}){const p=this.getStack();p&&p.promote(this,m),u&&(this.projectionDelta=void 0,this.needsReset=!0),f&&this.setOptions({transition:f})}relegate(){const u=this.getStack();return u?u.relegate(this):!1}resetSkewAndRotation(){const{visualElement:u}=this.options;if(!u)return;let f=!1;const{latestValues:m}=u;if((m.z||m.rotate||m.rotateX||m.rotateY||m.rotateZ||m.skewX||m.skewY)&&(f=!0),!f)return;const p={};m.z&&k0("z",u,p,this.animationValues);for(let g=0;g<D0.length;g++)k0(`rotate${D0[g]}`,u,p,this.animationValues),k0(`skew${D0[g]}`,u,p,this.animationValues);u.render();for(const g in p)u.setStaticValue(g,p[g]),this.animationValues&&(this.animationValues[g]=p[g]);u.scheduleRender()}getProjectionStyles(u){if(!this.instance||this.isSVG)return;if(!this.isVisible)return q6;const f={visibility:""},m=this.getTransformTemplate();if(this.needsReset)return this.needsReset=!1,f.opacity="",f.pointerEvents=Qh(u==null?void 0:u.pointerEvents)||"",f.transform=m?m(this.latestValues,""):"none",f;const p=this.getLead();if(!this.projectionDelta||!this.layout||!p.target){const b={};return this.options.layoutId&&(b.opacity=this.latestValues.opacity!==void 0?this.latestValues.opacity:1,b.pointerEvents=Qh(u==null?void 0:u.pointerEvents)||""),this.hasProjected&&!ls(this.latestValues)&&(b.transform=m?m({},""):"none",this.hasProjected=!1),b}const g=p.animationValues||p.latestValues;this.applyTransformsToTarget(),f.transform=I6(this.projectionDeltaWithTransform,this.treeScale,g),m&&(f.transform=m(g,f.transform));const{x:v,y}=this.projectionDelta;f.transformOrigin=`${v.origin*100}% ${y.origin*100}% 0`,p.animationValues?f.opacity=p===this?g.opacity??this.latestValues.opacity??1:this.preserveOpacity?this.latestValues.opacity:g.opacityExit:f.opacity=p===this?g.opacity!==void 0?g.opacity:"":g.opacityExit!==void 0?g.opacityExit:0;for(const b in pd){if(g[b]===void 0)continue;const{correct:S,applyTo:j,isCSSVariable:E}=pd[b],C=f.transform==="none"?g[b]:S(g[b],p);if(j){const M=j.length;for(let D=0;D<M;D++)f[j[D]]=C}else E?this.options.visualElement.renderState.vars[b]=C:f[b]=C}return this.options.layoutId&&(f.pointerEvents=p===this?Qh(u==null?void 0:u.pointerEvents)||"":"none"),f}clearSnapshot(){this.resumeFrom=this.snapshot=void 0}resetTree(){this.root.nodes.forEach(u=>{var f;return(f=u.currentAnimation)==null?void 0:f.stop()}),this.root.nodes.forEach(ES),this.root.sharedNodes.clear()}}}function K6(n){n.updateLayout()}function Z6(n){var r;const e=((r=n.resumeFrom)==null?void 0:r.snapshot)||n.snapshot;if(n.isLead()&&n.layout&&e&&n.hasListeners("didUpdate")){const{layoutBox:o,measuredBox:a}=n.layout,{animationType:l}=n.options,u=e.source!==n.layout.source;l==="size"?Qi(v=>{const y=u?e.measuredBox[v]:e.layoutBox[v],b=Wn(y);y.min=o[v].min,y.max=y.min+b}):ME(l,e.layoutBox,o)&&Qi(v=>{const y=u?e.measuredBox[v]:e.layoutBox[v],b=Wn(o[v]);y.max=y.min+b,n.relativeTarget&&!n.currentAnimation&&(n.isProjectionDirty=!0,n.relativeTarget[v].max=n.relativeTarget[v].min+b)});const f=kl();Xu(f,o,e.layoutBox);const m=kl();u?Xu(m,n.applyTransform(a,!0),e.measuredBox):Xu(m,o,e.layoutBox);const p=!AE(f);let g=!1;if(!n.resumeFrom){const v=n.getClosestProjectingParent();if(v&&!v.resumeFrom){const{snapshot:y,layout:b}=v;if(y&&b){const S=Bt();Wu(S,e.layoutBox,y.layoutBox);const j=Bt();Wu(j,o,b.layoutBox),TE(S,j)||(g=!0),v.options.layoutRoot&&(n.relativeTarget=j,n.relativeTargetOrigin=S,n.relativeParent=v)}}}n.notifyListeners("didUpdate",{layout:o,snapshot:e,delta:m,layoutDelta:f,hasLayoutChanged:p,hasRelativeLayoutChanged:g})}else if(n.isLead()){const{onExitComplete:o}=n.options;o&&o()}n.options.transition=void 0}function Q6(n){n.parent&&(n.isProjecting()||(n.isProjectionDirty=n.parent.isProjectionDirty),n.isSharedProjectionDirty||(n.isSharedProjectionDirty=!!(n.isProjectionDirty||n.parent.isProjectionDirty||n.parent.isSharedProjectionDirty)),n.isTransformDirty||(n.isTransformDirty=n.parent.isTransformDirty))}function J6(n){n.isProjectionDirty=n.isSharedProjectionDirty=n.isTransformDirty=!1}function eN(n){n.clearSnapshot()}function ES(n){n.clearMeasurements()}function tN(n){n.isLayoutDirty=!1}function nN(n){const{visualElement:e}=n.options;e&&e.getProps().onBeforeLayoutMeasure&&e.notify("BeforeLayoutMeasure"),n.resetTransform()}function CS(n){n.finishAnimation(),n.targetDelta=n.relativeTarget=n.target=void 0,n.isProjectionDirty=!0}function iN(n){n.resolveTargetDelta()}function rN(n){n.calcProjection()}function oN(n){n.resetSkewAndRotation()}function aN(n){n.removeLeadSnapshot()}function MS(n,e,r){n.translate=jt(e.translate,0,r),n.scale=jt(e.scale,1,r),n.origin=e.origin,n.originPoint=e.originPoint}function DS(n,e,r,o){n.min=jt(e.min,r.min,o),n.max=jt(e.max,r.max,o)}function sN(n,e,r,o){DS(n.x,e.x,r.x,o),DS(n.y,e.y,r.y,o)}function lN(n){return n.animationValues&&n.animationValues.opacityExit!==void 0}const cN={duration:.45,ease:[.4,0,.1,1]},kS=n=>typeof navigator<"u"&&navigator.userAgent&&navigator.userAgent.toLowerCase().includes(n),RS=kS("applewebkit/")&&!kS("chrome/")?Math.round:or;function zS(n){n.min=RS(n.min),n.max=RS(n.max)}function uN(n){zS(n.x),zS(n.y)}function ME(n,e,r){return n==="position"||n==="preserve-aspect"&&!f6(AS(e),AS(r),.2)}function dN(n){var e;return n!==n.root&&((e=n.scroll)==null?void 0:e.wasRoot)}const fN=CE({attachResizeListener:(n,e)=>xd(n,"resize",e),measureScroll:()=>({x:document.documentElement.scrollLeft||document.body.scrollLeft,y:document.documentElement.scrollTop||document.body.scrollTop}),checkIsScrollRoot:()=>!0}),R0={current:void 0},DE=CE({measureScroll:n=>({x:n.scrollLeft,y:n.scrollTop}),defaultParent:()=>{if(!R0.current){const n=new fN({});n.mount(window),n.setOptions({layoutScroll:!0}),R0.current=n}return R0.current},resetTransform:(n,e)=>{n.style.transform=e!==void 0?e:"none"},checkIsScrollRoot:n=>window.getComputedStyle(n).position==="fixed"}),hN={pan:{Feature:M6},drag:{Feature:C6,ProjectionNode:DE,MeasureLayout:_E}};function OS(n,e,r){const{props:o}=n;n.animationState&&o.whileHover&&n.animationState.setActive("whileHover",r==="Start");const a="onHover"+r,l=o[a];l&&gt.postRender(()=>l(e,Nd(e)))}class mN extends ka{mount(){const{current:e}=this.node;e&&(this.unmount=FO(e,(r,o)=>(OS(this.node,o,"Start"),a=>OS(this.node,a,"End"))))}unmount(){}}class pN extends ka{constructor(){super(...arguments),this.isActive=!1}onFocus(){let e=!1;try{e=this.node.current.matches(":focus-visible")}catch{e=!0}!e||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!0),this.isActive=!0)}onBlur(){!this.isActive||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!1),this.isActive=!1)}mount(){this.unmount=Rd(xd(this.node.current,"focus",()=>this.onFocus()),xd(this.node.current,"blur",()=>this.onBlur()))}unmount(){}}function NS(n,e,r){const{props:o}=n;if(n.current instanceof HTMLButtonElement&&n.current.disabled)return;n.animationState&&o.whileTap&&n.animationState.setActive("whileTap",r==="Start");const a="onTap"+(r==="End"?"":r),l=o[a];l&&gt.postRender(()=>l(e,Nd(e)))}class gN extends ka{mount(){const{current:e}=this.node;e&&(this.unmount=IO(e,(r,o)=>(NS(this.node,o,"Start"),(a,{success:l})=>NS(this.node,a,l?"End":"Cancel")),{useGlobalTarget:this.node.props.globalTapTarget}))}unmount(){}}const uv=new WeakMap,z0=new WeakMap,xN=n=>{const e=uv.get(n.target);e&&e(n)},vN=n=>{n.forEach(xN)};function yN({root:n,...e}){const r=n||document;z0.has(r)||z0.set(r,{});const o=z0.get(r),a=JSON.stringify(e);return o[a]||(o[a]=new IntersectionObserver(vN,{root:n,...e})),o[a]}function bN(n,e,r){const o=yN(e);return uv.set(n,r),o.observe(n),()=>{uv.delete(n),o.unobserve(n)}}const wN={some:0,all:1};class _N extends ka{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){this.unmount();const{viewport:e={}}=this.node.getProps(),{root:r,margin:o,amount:a="some",once:l}=e,u={root:r?r.current:void 0,rootMargin:o,threshold:typeof a=="number"?a:wN[a]},f=m=>{const{isIntersecting:p}=m;if(this.isInView===p||(this.isInView=p,l&&!p&&this.hasEnteredView))return;p&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive("whileInView",p);const{onViewportEnter:g,onViewportLeave:v}=this.node.getProps(),y=p?g:v;y&&y(m)};return bN(this.node.current,u,f)}mount(){this.startObserver()}update(){if(typeof IntersectionObserver>"u")return;const{props:e,prevProps:r}=this.node;["amount","margin","root"].some(SN(e,r))&&this.startObserver()}unmount(){}}function SN({viewport:n={}},{viewport:e={}}={}){return r=>n[r]!==e[r]}const jN={inView:{Feature:_N},tap:{Feature:gN},focus:{Feature:pN},hover:{Feature:mN}},AN={layout:{ProjectionNode:DE,MeasureLayout:_E}},dv={current:null},kE={current:!1};function TN(){if(kE.current=!0,!!uy)if(window.matchMedia){const n=window.matchMedia("(prefers-reduced-motion)"),e=()=>dv.current=n.matches;n.addListener(e),e()}else dv.current=!1}const EN=new WeakMap;function CN(n,e,r){for(const o in e){const a=e[o],l=r[o];if(hn(a))n.addValue(o,a);else if(hn(l))n.addValue(o,Ds(a,{owner:n}));else if(l!==a)if(n.hasValue(o)){const u=n.getValue(o);u.liveStyle===!0?u.jump(a):u.hasAnimated||u.set(a)}else{const u=n.getStaticValue(o);n.addValue(o,Ds(u!==void 0?u:a,{owner:n}))}}for(const o in r)e[o]===void 0&&n.removeValue(o);return e}const LS=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"];class MN{scrapeMotionValuesFromProps(e,r,o){return{}}constructor({parent:e,props:r,presenceContext:o,reducedMotionConfig:a,blockInitialAnimation:l,visualState:u},f={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.values=new Map,this.KeyframeResolver=Ey,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{const y=ai.now();this.renderScheduledAt<y&&(this.renderScheduledAt=y,gt.render(this.render,!1,!0))};const{latestValues:m,renderState:p}=u;this.latestValues=m,this.baseTarget={...m},this.initialValues=r.initial?{...m}:{},this.renderState=p,this.parent=e,this.props=r,this.presenceContext=o,this.depth=e?e.depth+1:0,this.reducedMotionConfig=a,this.options=f,this.blockInitialAnimation=!!l,this.isControllingVariants=Km(r),this.isVariantNode=QT(r),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(e&&e.current);const{willChange:g,...v}=this.scrapeMotionValuesFromProps(r,{},this);for(const y in v){const b=v[y];m[y]!==void 0&&hn(b)&&b.set(m[y],!1)}}mount(e){this.current=e,EN.set(e,this),this.projection&&!this.projection.instance&&this.projection.mount(e),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((r,o)=>this.bindToMotionValue(o,r)),kE.current||TN(),this.shouldReduceMotion=this.reducedMotionConfig==="never"?!1:this.reducedMotionConfig==="always"?!0:dv.current,this.parent&&this.parent.children.add(this),this.update(this.props,this.presenceContext)}unmount(){this.projection&&this.projection.unmount(),Lo(this.notifyUpdate),Lo(this.render),this.valueSubscriptions.forEach(e=>e()),this.valueSubscriptions.clear(),this.removeFromVariantTree&&this.removeFromVariantTree(),this.parent&&this.parent.children.delete(this);for(const e in this.events)this.events[e].clear();for(const e in this.features){const r=this.features[e];r&&(r.unmount(),r.isMounted=!1)}this.current=null}bindToMotionValue(e,r){this.valueSubscriptions.has(e)&&this.valueSubscriptions.get(e)();const o=fc.has(e);o&&this.onBindTransform&&this.onBindTransform();const a=r.on("change",f=>{this.latestValues[e]=f,this.props.onUpdate&&gt.preRender(this.notifyUpdate),o&&this.projection&&(this.projection.isTransformDirty=!0)}),l=r.on("renderRequest",this.scheduleRender);let u;window.MotionCheckAppearSync&&(u=window.MotionCheckAppearSync(this,e,r)),this.valueSubscriptions.set(e,()=>{a(),l(),u&&u(),r.owner&&r.stop()})}sortNodePosition(e){return!this.current||!this.sortInstanceNodePosition||this.type!==e.type?0:this.sortInstanceNodePosition(this.current,e.current)}updateFeatures(){let e="animation";for(e in Zl){const r=Zl[e];if(!r)continue;const{isEnabled:o,Feature:a}=r;if(!this.features[e]&&a&&o(this.props)&&(this.features[e]=new a(this)),this.features[e]){const l=this.features[e];l.isMounted?l.update():(l.mount(),l.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):Bt()}getStaticValue(e){return this.latestValues[e]}setStaticValue(e,r){this.latestValues[e]=r}update(e,r){(e.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=e,this.prevPresenceContext=this.presenceContext,this.presenceContext=r;for(let o=0;o<LS.length;o++){const a=LS[o];this.propEventSubscriptions[a]&&(this.propEventSubscriptions[a](),delete this.propEventSubscriptions[a]);const l="on"+a,u=e[l];u&&(this.propEventSubscriptions[a]=this.on(a,u))}this.prevMotionValues=CN(this,this.scrapeMotionValuesFromProps(e,this.prevProps,this),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue()}getProps(){return this.props}getVariant(e){return this.props.variants?this.props.variants[e]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}addVariantChild(e){const r=this.getClosestVariantNode();if(r)return r.variantChildren&&r.variantChildren.add(e),()=>r.variantChildren.delete(e)}addValue(e,r){const o=this.values.get(e);r!==o&&(o&&this.removeValue(e),this.bindToMotionValue(e,r),this.values.set(e,r),this.latestValues[e]=r.get())}removeValue(e){this.values.delete(e);const r=this.valueSubscriptions.get(e);r&&(r(),this.valueSubscriptions.delete(e)),delete this.latestValues[e],this.removeValueFromRenderState(e,this.renderState)}hasValue(e){return this.values.has(e)}getValue(e,r){if(this.props.values&&this.props.values[e])return this.props.values[e];let o=this.values.get(e);return o===void 0&&r!==void 0&&(o=Ds(r===null?void 0:r,{owner:this}),this.addValue(e,o)),o}readValue(e,r){let o=this.latestValues[e]!==void 0||!this.current?this.latestValues[e]:this.getBaseTargetFromProps(this.props,e)??this.readValueFromInstance(this.current,e,this.options);return o!=null&&(typeof o=="string"&&(oT(o)||sT(o))?o=parseFloat(o):!ZO(o)&&Ea.test(r)&&(o=YT(e,r)),this.setBaseTarget(e,hn(o)?o.get():o)),hn(o)?o.get():o}setBaseTarget(e,r){this.baseTarget[e]=r}getBaseTarget(e){var l;const{initial:r}=this.props;let o;if(typeof r=="string"||typeof r=="object"){const u=By(this.props,r,(l=this.presenceContext)==null?void 0:l.custom);u&&(o=u[e])}if(r&&o!==void 0)return o;const a=this.getBaseTargetFromProps(this.props,e);return a!==void 0&&!hn(a)?a:this.initialValues[e]!==void 0&&o===void 0?void 0:this.baseTarget[e]}on(e,r){return this.events[e]||(this.events[e]=new gy),this.events[e].add(r)}notify(e,...r){this.events[e]&&this.events[e].notify(...r)}}class RE extends MN{constructor(){super(...arguments),this.KeyframeResolver=UO}sortInstanceNodePosition(e,r){return e.compareDocumentPosition(r)&2?1:-1}getBaseTargetFromProps(e,r){return e.style?e.style[r]:void 0}removeValueFromRenderState(e,{vars:r,style:o}){delete r[e],delete o[e]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);const{children:e}=this.props;hn(e)&&(this.childSubscription=e.on("change",r=>{this.current&&(this.current.textContent=`${r}`)}))}}function zE(n,{style:e,vars:r},o,a){Object.assign(n.style,e,a&&a.getProjectionStyles(o));for(const l in r)n.style.setProperty(l,r[l])}function DN(n){return window.getComputedStyle(n)}class kN extends RE{constructor(){super(...arguments),this.type="html",this.renderInstance=zE}readValueFromInstance(e,r){var o;if(fc.has(r))return(o=this.projection)!=null&&o.isProjecting?Qx(r):nO(e,r);{const a=DN(e),l=(yy(r)?a.getPropertyValue(r):a[r])||0;return typeof l=="string"?l.trim():l}}measureInstanceViewportBox(e,{transformPagePoint:r}){return vE(e,r)}build(e,r,o){Ny(e,r,o.transformTemplate)}scrapeMotionValuesFromProps(e,r,o){return $y(e,r,o)}}const OE=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]);function RN(n,e,r,o){zE(n,e,void 0,o);for(const a in e.attrs)n.setAttribute(OE.has(a)?a:Oy(a),e.attrs[a])}class zN extends RE{constructor(){super(...arguments),this.type="svg",this.isSVGTag=!1,this.measureInstanceViewportBox=Bt}getBaseTargetFromProps(e,r){return e[r]}readValueFromInstance(e,r){if(fc.has(r)){const o=HT(r);return o&&o.default||0}return r=OE.has(r)?r:Oy(r),e.getAttribute(r)}scrapeMotionValuesFromProps(e,r,o){return lE(e,r,o)}build(e,r,o){rE(e,r,this.isSVGTag,o.transformTemplate,o.style)}renderInstance(e,r,o,a){RN(e,r,o,a)}mount(e){this.isSVGTag=aE(e.tagName),super.mount(e)}}const ON=(n,e)=>Uy(n)?new zN(e):new kN(e,{allowProjection:n!==B.Fragment}),NN=R8({...r6,...jN,...hN,...AN},ON),nr=i8(NN);function Ol(n){const e=cy(()=>Ds(n)),{isStatic:r}=B.useContext(qm);if(r){const[,o]=B.useState(n);B.useEffect(()=>e.on("change",o),[])}return e}function NE(n,e){const r=Ol(e()),o=()=>r.set(e());return o(),rT(()=>{const a=()=>gt.preRender(o,!1,!0),l=n.map(u=>u.on("change",a));return()=>{l.forEach(u=>u()),Lo(o)}}),r}function LN(n){Iu.current=[],n();const e=NE(Iu.current,n);return Iu.current=void 0,e}function UN(n,e,r,o){if(typeof n=="function")return LN(n);const a=XO(e,r,o);return Array.isArray(n)?US(n,a):US([n],([l])=>a(l))}function US(n,e){const r=cy(()=>[]);return NE(n,()=>{r.length=0;const o=n.length;for(let a=0;a<o;a++)r[a]=n[a].get();return e(r)})}function hu(n,e={}){const{isStatic:r}=B.useContext(qm),o=()=>hn(n)?n.get():n;if(r)return UN(o);const a=Ol(o());return B.useInsertionEffect(()=>WO(a,n,e),[a,JSON.stringify(e)]),a}const O0={damping:30,stiffness:100,mass:2};function N0({imageSrc:n,altText:e="Tilted card image",captionText:r="",containerHeight:o="300px",containerWidth:a="100%",imageHeight:l="300px",imageWidth:u="300px",scaleOnHover:f=1.1,rotateAmplitude:m=14,showMobileWarning:p=!0,showTooltip:g=!0,overlayContent:v=null,displayOverlayContent:y=!1}){const b=B.useRef(null),S=Ol(),j=Ol(),E=hu(Ol(0),O0),C=hu(Ol(0),O0),M=hu(1,O0),D=hu(0),R=hu(0,{stiffness:350,damping:30,mass:1}),[k,N]=B.useState(0);function O(Z){if(!b.current)return;const W=b.current.getBoundingClientRect(),Y=Z.clientX-W.left-W.width/2,oe=Z.clientY-W.top-W.height/2,ie=oe/(W.height/2)*-m,le=Y/(W.width/2)*m;E.set(ie),C.set(le),S.set(Z.clientX-W.left),j.set(Z.clientY-W.top);const V=oe-k;R.set(-V*.6),N(oe)}function U(){M.set(f),D.set(1)}function P(){D.set(0),M.set(1),E.set(0),C.set(0),R.set(0)}return d.jsxs("figure",{ref:b,className:"tilted-card-figure",style:{height:o,width:a},onMouseMove:O,onMouseEnter:U,onMouseLeave:P,children:[p&&d.jsx("div",{className:"tilted-card-mobile-alert",children:"This effect is not optimized for mobile. Check on desktop."}),d.jsxs(nr.div,{className:"tilted-card-inner",style:{width:u,height:l,rotateX:E,rotateY:C,scale:M},children:[d.jsx(nr.img,{src:n,alt:e,className:"tilted-card-img",style:{width:u,height:l}}),y&&v&&d.jsx(nr.div,{className:"tilted-card-overlay",children:v})]}),g&&d.jsx(nr.figcaption,{className:"tilted-card-caption",style:{x:S,y:j,opacity:D,rotate:R},children:r})]})}function jo(n){if(n===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return n}function LE(n,e){n.prototype=Object.create(e.prototype),n.prototype.constructor=n,n.__proto__=e}/*!
 * GSAP 3.13.0
 * https://gsap.com
 *
 * @license Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var zi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Ql={duration:.5,overwrite:!1,delay:0},Vy,_n,bt,Hr=1e8,Rn=1/Hr,fv=Math.PI*2,BN=fv/4,$N=0,UE=Math.sqrt,PN=Math.cos,VN=Math.sin,mn=function(e){return typeof e=="string"},zt=function(e){return typeof e=="function"},Uo=function(e){return typeof e=="number"},Fy=function(e){return typeof e>"u"},Zr=function(e){return typeof e=="object"},si=function(e){return e!==!1},Hy=function(){return typeof window<"u"},nh=function(e){return zt(e)||mn(e)},BE=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},zn=Array.isArray,hv=/(?:-?\.?\d|\.)+/gi,$E=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Nl=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,L0=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,PE=/[+-]=-?[.\d]+/,VE=/[^,'"\[\]\s]+/gi,FN=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,St,zr,mv,Yy,Oi={},wm={},FE,HE=function(e){return(wm=Jl(e,Oi))&&di},Gy=function(e,r){return console.warn("Invalid property",e,"set to",r,"Missing plugin? gsap.registerPlugin()")},vd=function(e,r){return!r&&console.warn(e)},YE=function(e,r){return e&&(Oi[e]=r)&&wm&&(wm[e]=r)||Oi},yd=function(){return 0},HN={suppressEvents:!0,isStart:!0,kill:!1},em={suppressEvents:!0,kill:!1},YN={suppressEvents:!0},Iy={},Sa=[],pv={},GE,Ei={},U0={},BS=30,tm=[],qy="",Xy=function(e){var r=e[0],o,a;if(Zr(r)||zt(r)||(e=[e]),!(o=(r._gsap||{}).harness)){for(a=tm.length;a--&&!tm[a].targetTest(r););o=tm[a]}for(a=e.length;a--;)e[a]&&(e[a]._gsap||(e[a]._gsap=new pC(e[a],o)))||e.splice(a,1);return e},Ss=function(e){return e._gsap||Xy(ir(e))[0]._gsap},IE=function(e,r,o){return(o=e[r])&&zt(o)?e[r]():Fy(o)&&e.getAttribute&&e.getAttribute(r)||o},li=function(e,r){return(e=e.split(",")).forEach(r)||e},$t=function(e){return Math.round(e*1e5)/1e5||0},Kt=function(e){return Math.round(e*1e7)/1e7||0},$l=function(e,r){var o=r.charAt(0),a=parseFloat(r.substr(2));return e=parseFloat(e),o==="+"?e+a:o==="-"?e-a:o==="*"?e*a:e/a},GN=function(e,r){for(var o=r.length,a=0;e.indexOf(r[a])<0&&++a<o;);return a<o},_m=function(){var e=Sa.length,r=Sa.slice(0),o,a;for(pv={},Sa.length=0,o=0;o<e;o++)a=r[o],a&&a._lazy&&(a.render(a._lazy[0],a._lazy[1],!0)._lazy=0)},Wy=function(e){return!!(e._initted||e._startAt||e.add)},qE=function(e,r,o,a){Sa.length&&!_n&&_m(),e.render(r,o,!!(_n&&r<0&&Wy(e))),Sa.length&&!_n&&_m()},XE=function(e){var r=parseFloat(e);return(r||r===0)&&(e+"").match(VE).length<2?r:mn(e)?e.trim():e},WE=function(e){return e},Ni=function(e,r){for(var o in r)o in e||(e[o]=r[o]);return e},IN=function(e){return function(r,o){for(var a in o)a in r||a==="duration"&&e||a==="ease"||(r[a]=o[a])}},Jl=function(e,r){for(var o in r)e[o]=r[o];return e},$S=function n(e,r){for(var o in r)o!=="__proto__"&&o!=="constructor"&&o!=="prototype"&&(e[o]=Zr(r[o])?n(e[o]||(e[o]={}),r[o]):r[o]);return e},Sm=function(e,r){var o={},a;for(a in e)a in r||(o[a]=e[a]);return o},Ku=function(e){var r=e.parent||St,o=e.keyframes?IN(zn(e.keyframes)):Ni;if(si(e.inherit))for(;r;)o(e,r.vars.defaults),r=r.parent||r._dp;return e},qN=function(e,r){for(var o=e.length,a=o===r.length;a&&o--&&e[o]===r[o];);return o<0},KE=function(e,r,o,a,l){var u=e[a],f;if(l)for(f=r[l];u&&u[l]>f;)u=u._prev;return u?(r._next=u._next,u._next=r):(r._next=e[o],e[o]=r),r._next?r._next._prev=r:e[a]=r,r._prev=u,r.parent=r._dp=e,r},Zm=function(e,r,o,a){o===void 0&&(o="_first"),a===void 0&&(a="_last");var l=r._prev,u=r._next;l?l._next=u:e[o]===r&&(e[o]=u),u?u._prev=l:e[a]===r&&(e[a]=l),r._next=r._prev=r.parent=null},Ca=function(e,r){e.parent&&(!r||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},js=function(e,r){if(e&&(!r||r._end>e._dur||r._start<0))for(var o=e;o;)o._dirty=1,o=o.parent;return e},XN=function(e){for(var r=e.parent;r&&r.parent;)r._dirty=1,r.totalDuration(),r=r.parent;return e},gv=function(e,r,o,a){return e._startAt&&(_n?e._startAt.revert(em):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(r,!0,a))},WN=function n(e){return!e||e._ts&&n(e.parent)},PS=function(e){return e._repeat?ec(e._tTime,e=e.duration()+e._rDelay)*e:0},ec=function(e,r){var o=Math.floor(e=Kt(e/r));return e&&o===e?o-1:o},jm=function(e,r){return(e-r._start)*r._ts+(r._ts>=0?0:r._dirty?r.totalDuration():r._tDur)},Qm=function(e){return e._end=Kt(e._start+(e._tDur/Math.abs(e._ts||e._rts||Rn)||0))},Jm=function(e,r){var o=e._dp;return o&&o.smoothChildTiming&&e._ts&&(e._start=Kt(o._time-(e._ts>0?r/e._ts:((e._dirty?e.totalDuration():e._tDur)-r)/-e._ts)),Qm(e),o._dirty||js(o,e)),e},ZE=function(e,r){var o;if((r._time||!r._dur&&r._initted||r._start<e._time&&(r._dur||!r.add))&&(o=jm(e.rawTime(),r),(!r._dur||Ld(0,r.totalDuration(),o)-r._tTime>Rn)&&r.render(o,!0)),js(e,r)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(o=e;o._dp;)o.rawTime()>=0&&o.totalTime(o._tTime),o=o._dp;e._zTime=-1e-8}},Lr=function(e,r,o,a){return r.parent&&Ca(r),r._start=Kt((Uo(o)?o:o||e!==St?Ji(e,o,r):e._time)+r._delay),r._end=Kt(r._start+(r.totalDuration()/Math.abs(r.timeScale())||0)),KE(e,r,"_first","_last",e._sort?"_start":0),xv(r)||(e._recent=r),a||ZE(e,r),e._ts<0&&Jm(e,e._tTime),e},QE=function(e,r){return(Oi.ScrollTrigger||Gy("scrollTrigger",r))&&Oi.ScrollTrigger.create(r,e)},JE=function(e,r,o,a,l){if(Zy(e,r,l),!e._initted)return 1;if(!o&&e._pt&&!_n&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&GE!==Di.frame)return Sa.push(e),e._lazy=[l,a],1},KN=function n(e){var r=e.parent;return r&&r._ts&&r._initted&&!r._lock&&(r.rawTime()<0||n(r))},xv=function(e){var r=e.data;return r==="isFromStart"||r==="isStart"},ZN=function(e,r,o,a){var l=e.ratio,u=r<0||!r&&(!e._start&&KN(e)&&!(!e._initted&&xv(e))||(e._ts<0||e._dp._ts<0)&&!xv(e))?0:1,f=e._rDelay,m=0,p,g,v;if(f&&e._repeat&&(m=Ld(0,e._tDur,r),g=ec(m,f),e._yoyo&&g&1&&(u=1-u),g!==ec(e._tTime,f)&&(l=1-u,e.vars.repeatRefresh&&e._initted&&e.invalidate())),u!==l||_n||a||e._zTime===Rn||!r&&e._zTime){if(!e._initted&&JE(e,r,a,o,m))return;for(v=e._zTime,e._zTime=r||(o?Rn:0),o||(o=r&&!v),e.ratio=u,e._from&&(u=1-u),e._time=0,e._tTime=m,p=e._pt;p;)p.r(u,p.d),p=p._next;r<0&&gv(e,r,o,!0),e._onUpdate&&!o&&Ri(e,"onUpdate"),m&&e._repeat&&!o&&e.parent&&Ri(e,"onRepeat"),(r>=e._tDur||r<0)&&e.ratio===u&&(u&&Ca(e,1),!o&&!_n&&(Ri(e,u?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=r)},QN=function(e,r,o){var a;if(o>r)for(a=e._first;a&&a._start<=o;){if(a.data==="isPause"&&a._start>r)return a;a=a._next}else for(a=e._last;a&&a._start>=o;){if(a.data==="isPause"&&a._start<r)return a;a=a._prev}},tc=function(e,r,o,a){var l=e._repeat,u=Kt(r)||0,f=e._tTime/e._tDur;return f&&!a&&(e._time*=u/e._dur),e._dur=u,e._tDur=l?l<0?1e10:Kt(u*(l+1)+e._rDelay*l):u,f>0&&!a&&Jm(e,e._tTime=e._tDur*f),e.parent&&Qm(e),o||js(e.parent,e),e},VS=function(e){return e instanceof qn?js(e):tc(e,e._dur)},JN={_start:0,endTime:yd,totalDuration:yd},Ji=function n(e,r,o){var a=e.labels,l=e._recent||JN,u=e.duration()>=Hr?l.endTime(!1):e._dur,f,m,p;return mn(r)&&(isNaN(r)||r in a)?(m=r.charAt(0),p=r.substr(-1)==="%",f=r.indexOf("="),m==="<"||m===">"?(f>=0&&(r=r.replace(/=/,"")),(m==="<"?l._start:l.endTime(l._repeat>=0))+(parseFloat(r.substr(1))||0)*(p?(f<0?l:o).totalDuration()/100:1)):f<0?(r in a||(a[r]=u),a[r]):(m=parseFloat(r.charAt(f-1)+r.substr(f+1)),p&&o&&(m=m/100*(zn(o)?o[0]:o).totalDuration()),f>1?n(e,r.substr(0,f-1),o)+m:u+m)):r==null?u:+r},Zu=function(e,r,o){var a=Uo(r[1]),l=(a?2:1)+(e<2?0:1),u=r[l],f,m;if(a&&(u.duration=r[1]),u.parent=o,e){for(f=u,m=o;m&&!("immediateRender"in f);)f=m.vars.defaults||{},m=si(m.vars.inherit)&&m.parent;u.immediateRender=si(f.immediateRender),e<2?u.runBackwards=1:u.startAt=r[l-1]}return new Wt(r[0],u,r[l+1])},Ra=function(e,r){return e||e===0?r(e):r},Ld=function(e,r,o){return o<e?e:o>r?r:o},Mn=function(e,r){return!mn(e)||!(r=FN.exec(e))?"":r[1]},eL=function(e,r,o){return Ra(o,function(a){return Ld(e,r,a)})},vv=[].slice,eC=function(e,r){return e&&Zr(e)&&"length"in e&&(!r&&!e.length||e.length-1 in e&&Zr(e[0]))&&!e.nodeType&&e!==zr},tL=function(e,r,o){return o===void 0&&(o=[]),e.forEach(function(a){var l;return mn(a)&&!r||eC(a,1)?(l=o).push.apply(l,ir(a)):o.push(a)})||o},ir=function(e,r,o){return bt&&!r&&bt.selector?bt.selector(e):mn(e)&&!o&&(mv||!nc())?vv.call((r||Yy).querySelectorAll(e),0):zn(e)?tL(e,o):eC(e)?vv.call(e,0):e?[e]:[]},yv=function(e){return e=ir(e)[0]||vd("Invalid scope")||{},function(r){var o=e.current||e.nativeElement||e;return ir(r,o.querySelectorAll?o:o===e?vd("Invalid scope")||Yy.createElement("div"):e)}},tC=function(e){return e.sort(function(){return .5-Math.random()})},nC=function(e){if(zt(e))return e;var r=Zr(e)?e:{each:e},o=As(r.ease),a=r.from||0,l=parseFloat(r.base)||0,u={},f=a>0&&a<1,m=isNaN(a)||f,p=r.axis,g=a,v=a;return mn(a)?g=v={center:.5,edges:.5,end:1}[a]||0:!f&&m&&(g=a[0],v=a[1]),function(y,b,S){var j=(S||r).length,E=u[j],C,M,D,R,k,N,O,U,P;if(!E){if(P=r.grid==="auto"?0:(r.grid||[1,Hr])[1],!P){for(O=-1e8;O<(O=S[P++].getBoundingClientRect().left)&&P<j;);P<j&&P--}for(E=u[j]=[],C=m?Math.min(P,j)*g-.5:a%P,M=P===Hr?0:m?j*v/P-.5:a/P|0,O=0,U=Hr,N=0;N<j;N++)D=N%P-C,R=M-(N/P|0),E[N]=k=p?Math.abs(p==="y"?R:D):UE(D*D+R*R),k>O&&(O=k),k<U&&(U=k);a==="random"&&tC(E),E.max=O-U,E.min=U,E.v=j=(parseFloat(r.amount)||parseFloat(r.each)*(P>j?j-1:p?p==="y"?j/P:P:Math.max(P,j/P))||0)*(a==="edges"?-1:1),E.b=j<0?l-j:l,E.u=Mn(r.amount||r.each)||0,o=o&&j<0?fC(o):o}return j=(E[y]-E.min)/E.max||0,Kt(E.b+(o?o(j):j)*E.v)+E.u}},bv=function(e){var r=Math.pow(10,((e+"").split(".")[1]||"").length);return function(o){var a=Kt(Math.round(parseFloat(o)/e)*e*r);return(a-a%1)/r+(Uo(o)?0:Mn(o))}},iC=function(e,r){var o=zn(e),a,l;return!o&&Zr(e)&&(a=o=e.radius||Hr,e.values?(e=ir(e.values),(l=!Uo(e[0]))&&(a*=a)):e=bv(e.increment)),Ra(r,o?zt(e)?function(u){return l=e(u),Math.abs(l-u)<=a?l:u}:function(u){for(var f=parseFloat(l?u.x:u),m=parseFloat(l?u.y:0),p=Hr,g=0,v=e.length,y,b;v--;)l?(y=e[v].x-f,b=e[v].y-m,y=y*y+b*b):y=Math.abs(e[v]-f),y<p&&(p=y,g=v);return g=!a||p<=a?e[g]:u,l||g===u||Uo(u)?g:g+Mn(u)}:bv(e))},rC=function(e,r,o,a){return Ra(zn(e)?!r:o===!0?!!(o=0):!a,function(){return zn(e)?e[~~(Math.random()*e.length)]:(o=o||1e-5)&&(a=o<1?Math.pow(10,(o+"").length-2):1)&&Math.floor(Math.round((e-o/2+Math.random()*(r-e+o*.99))/o)*o*a)/a})},nL=function(){for(var e=arguments.length,r=new Array(e),o=0;o<e;o++)r[o]=arguments[o];return function(a){return r.reduce(function(l,u){return u(l)},a)}},iL=function(e,r){return function(o){return e(parseFloat(o))+(r||Mn(o))}},rL=function(e,r,o){return aC(e,r,0,1,o)},oC=function(e,r,o){return Ra(o,function(a){return e[~~r(a)]})},oL=function n(e,r,o){var a=r-e;return zn(e)?oC(e,n(0,e.length),r):Ra(o,function(l){return(a+(l-e)%a)%a+e})},aL=function n(e,r,o){var a=r-e,l=a*2;return zn(e)?oC(e,n(0,e.length-1),r):Ra(o,function(u){return u=(l+(u-e)%l)%l||0,e+(u>a?l-u:u)})},bd=function(e){for(var r=0,o="",a,l,u,f;~(a=e.indexOf("random(",r));)u=e.indexOf(")",a),f=e.charAt(a+7)==="[",l=e.substr(a+7,u-a-7).match(f?VE:hv),o+=e.substr(r,a-r)+rC(f?l:+l[0],f?0:+l[1],+l[2]||1e-5),r=u+1;return o+e.substr(r,e.length-r)},aC=function(e,r,o,a,l){var u=r-e,f=a-o;return Ra(l,function(m){return o+((m-e)/u*f||0)})},sL=function n(e,r,o,a){var l=isNaN(e+r)?0:function(b){return(1-b)*e+b*r};if(!l){var u=mn(e),f={},m,p,g,v,y;if(o===!0&&(a=1)&&(o=null),u)e={p:e},r={p:r};else if(zn(e)&&!zn(r)){for(g=[],v=e.length,y=v-2,p=1;p<v;p++)g.push(n(e[p-1],e[p]));v--,l=function(S){S*=v;var j=Math.min(y,~~S);return g[j](S-j)},o=r}else a||(e=Jl(zn(e)?[]:{},e));if(!g){for(m in r)Ky.call(f,e,m,"get",r[m]);l=function(S){return e1(S,f)||(u?e.p:e)}}}return Ra(o,l)},FS=function(e,r,o){var a=e.labels,l=Hr,u,f,m;for(u in a)f=a[u]-r,f<0==!!o&&f&&l>(f=Math.abs(f))&&(m=u,l=f);return m},Ri=function(e,r,o){var a=e.vars,l=a[r],u=bt,f=e._ctx,m,p,g;if(l)return m=a[r+"Params"],p=a.callbackScope||e,o&&Sa.length&&_m(),f&&(bt=f),g=m?l.apply(p,m):l.call(p),bt=u,g},Ou=function(e){return Ca(e),e.scrollTrigger&&e.scrollTrigger.kill(!!_n),e.progress()<1&&Ri(e,"onInterrupt"),e},Ll,sC=[],lC=function(e){if(e)if(e=!e.name&&e.default||e,Hy()||e.headless){var r=e.name,o=zt(e),a=r&&!o&&e.init?function(){this._props=[]}:e,l={init:yd,render:e1,add:Ky,kill:SL,modifier:_L,rawVars:0},u={targetTest:0,get:0,getSetter:Jy,aliases:{},register:0};if(nc(),e!==a){if(Ei[r])return;Ni(a,Ni(Sm(e,l),u)),Jl(a.prototype,Jl(l,Sm(e,u))),Ei[a.prop=r]=a,e.targetTest&&(tm.push(a),Iy[r]=1),r=(r==="css"?"CSS":r.charAt(0).toUpperCase()+r.substr(1))+"Plugin"}YE(r,a),e.register&&e.register(di,a,ci)}else sC.push(e)},st=255,Nu={aqua:[0,st,st],lime:[0,st,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,st],navy:[0,0,128],white:[st,st,st],olive:[128,128,0],yellow:[st,st,0],orange:[st,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[st,0,0],pink:[st,192,203],cyan:[0,st,st],transparent:[st,st,st,0]},B0=function(e,r,o){return e+=e<0?1:e>1?-1:0,(e*6<1?r+(o-r)*e*6:e<.5?o:e*3<2?r+(o-r)*(2/3-e)*6:r)*st+.5|0},cC=function(e,r,o){var a=e?Uo(e)?[e>>16,e>>8&st,e&st]:0:Nu.black,l,u,f,m,p,g,v,y,b,S;if(!a){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Nu[e])a=Nu[e];else if(e.charAt(0)==="#"){if(e.length<6&&(l=e.charAt(1),u=e.charAt(2),f=e.charAt(3),e="#"+l+l+u+u+f+f+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return a=parseInt(e.substr(1,6),16),[a>>16,a>>8&st,a&st,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),a=[e>>16,e>>8&st,e&st]}else if(e.substr(0,3)==="hsl"){if(a=S=e.match(hv),!r)m=+a[0]%360/360,p=+a[1]/100,g=+a[2]/100,u=g<=.5?g*(p+1):g+p-g*p,l=g*2-u,a.length>3&&(a[3]*=1),a[0]=B0(m+1/3,l,u),a[1]=B0(m,l,u),a[2]=B0(m-1/3,l,u);else if(~e.indexOf("="))return a=e.match($E),o&&a.length<4&&(a[3]=1),a}else a=e.match(hv)||Nu.transparent;a=a.map(Number)}return r&&!S&&(l=a[0]/st,u=a[1]/st,f=a[2]/st,v=Math.max(l,u,f),y=Math.min(l,u,f),g=(v+y)/2,v===y?m=p=0:(b=v-y,p=g>.5?b/(2-v-y):b/(v+y),m=v===l?(u-f)/b+(u<f?6:0):v===u?(f-l)/b+2:(l-u)/b+4,m*=60),a[0]=~~(m+.5),a[1]=~~(p*100+.5),a[2]=~~(g*100+.5)),o&&a.length<4&&(a[3]=1),a},uC=function(e){var r=[],o=[],a=-1;return e.split(ja).forEach(function(l){var u=l.match(Nl)||[];r.push.apply(r,u),o.push(a+=u.length+1)}),r.c=o,r},HS=function(e,r,o){var a="",l=(e+a).match(ja),u=r?"hsla(":"rgba(",f=0,m,p,g,v;if(!l)return e;if(l=l.map(function(y){return(y=cC(y,r,1))&&u+(r?y[0]+","+y[1]+"%,"+y[2]+"%,"+y[3]:y.join(","))+")"}),o&&(g=uC(e),m=o.c,m.join(a)!==g.c.join(a)))for(p=e.replace(ja,"1").split(Nl),v=p.length-1;f<v;f++)a+=p[f]+(~m.indexOf(f)?l.shift()||u+"0,0,0,0)":(g.length?g:l.length?l:o).shift());if(!p)for(p=e.split(ja),v=p.length-1;f<v;f++)a+=p[f]+l[f];return a+p[v]},ja=function(){var n="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Nu)n+="|"+e+"\\b";return new RegExp(n+")","gi")}(),lL=/hsl[a]?\(/,dC=function(e){var r=e.join(" "),o;if(ja.lastIndex=0,ja.test(r))return o=lL.test(r),e[1]=HS(e[1],o),e[0]=HS(e[0],o,uC(e[1])),!0},wd,Di=function(){var n=Date.now,e=500,r=33,o=n(),a=o,l=1e3/240,u=l,f=[],m,p,g,v,y,b,S=function j(E){var C=n()-a,M=E===!0,D,R,k,N;if((C>e||C<0)&&(o+=C-r),a+=C,k=a-o,D=k-u,(D>0||M)&&(N=++v.frame,y=k-v.time*1e3,v.time=k=k/1e3,u+=D+(D>=l?4:l-D),R=1),M||(m=p(j)),R)for(b=0;b<f.length;b++)f[b](k,y,N,E)};return v={time:0,frame:0,tick:function(){S(!0)},deltaRatio:function(E){return y/(1e3/(E||60))},wake:function(){FE&&(!mv&&Hy()&&(zr=mv=window,Yy=zr.document||{},Oi.gsap=di,(zr.gsapVersions||(zr.gsapVersions=[])).push(di.version),HE(wm||zr.GreenSockGlobals||!zr.gsap&&zr||{}),sC.forEach(lC)),g=typeof requestAnimationFrame<"u"&&requestAnimationFrame,m&&v.sleep(),p=g||function(E){return setTimeout(E,u-v.time*1e3+1|0)},wd=1,S(2))},sleep:function(){(g?cancelAnimationFrame:clearTimeout)(m),wd=0,p=yd},lagSmoothing:function(E,C){e=E||1/0,r=Math.min(C||33,e)},fps:function(E){l=1e3/(E||240),u=v.time*1e3+l},add:function(E,C,M){var D=C?function(R,k,N,O){E(R,k,N,O),v.remove(D)}:E;return v.remove(E),f[M?"unshift":"push"](D),nc(),D},remove:function(E,C){~(C=f.indexOf(E))&&f.splice(C,1)&&b>=C&&b--},_listeners:f},v}(),nc=function(){return!wd&&Di.wake()},Fe={},cL=/^[\d.\-M][\d.\-,\s]/,uL=/["']/g,dL=function(e){for(var r={},o=e.substr(1,e.length-3).split(":"),a=o[0],l=1,u=o.length,f,m,p;l<u;l++)m=o[l],f=l!==u-1?m.lastIndexOf(","):m.length,p=m.substr(0,f),r[a]=isNaN(p)?p.replace(uL,"").trim():+p,a=m.substr(f+1).trim();return r},fL=function(e){var r=e.indexOf("(")+1,o=e.indexOf(")"),a=e.indexOf("(",r);return e.substring(r,~a&&a<o?e.indexOf(")",o+1):o)},hL=function(e){var r=(e+"").split("("),o=Fe[r[0]];return o&&r.length>1&&o.config?o.config.apply(null,~e.indexOf("{")?[dL(r[1])]:fL(e).split(",").map(XE)):Fe._CE&&cL.test(e)?Fe._CE("",e):o},fC=function(e){return function(r){return 1-e(1-r)}},hC=function n(e,r){for(var o=e._first,a;o;)o instanceof qn?n(o,r):o.vars.yoyoEase&&(!o._yoyo||!o._repeat)&&o._yoyo!==r&&(o.timeline?n(o.timeline,r):(a=o._ease,o._ease=o._yEase,o._yEase=a,o._yoyo=r)),o=o._next},As=function(e,r){return e&&(zt(e)?e:Fe[e]||hL(e))||r},Ns=function(e,r,o,a){o===void 0&&(o=function(m){return 1-r(1-m)}),a===void 0&&(a=function(m){return m<.5?r(m*2)/2:1-r((1-m)*2)/2});var l={easeIn:r,easeOut:o,easeInOut:a},u;return li(e,function(f){Fe[f]=Oi[f]=l,Fe[u=f.toLowerCase()]=o;for(var m in l)Fe[u+(m==="easeIn"?".in":m==="easeOut"?".out":".inOut")]=Fe[f+"."+m]=l[m]}),l},mC=function(e){return function(r){return r<.5?(1-e(1-r*2))/2:.5+e((r-.5)*2)/2}},$0=function n(e,r,o){var a=r>=1?r:1,l=(o||(e?.3:.45))/(r<1?r:1),u=l/fv*(Math.asin(1/a)||0),f=function(g){return g===1?1:a*Math.pow(2,-10*g)*VN((g-u)*l)+1},m=e==="out"?f:e==="in"?function(p){return 1-f(1-p)}:mC(f);return l=fv/l,m.config=function(p,g){return n(e,p,g)},m},P0=function n(e,r){r===void 0&&(r=1.70158);var o=function(u){return u?--u*u*((r+1)*u+r)+1:0},a=e==="out"?o:e==="in"?function(l){return 1-o(1-l)}:mC(o);return a.config=function(l){return n(e,l)},a};li("Linear,Quad,Cubic,Quart,Quint,Strong",function(n,e){var r=e<5?e+1:e;Ns(n+",Power"+(r-1),e?function(o){return Math.pow(o,r)}:function(o){return o},function(o){return 1-Math.pow(1-o,r)},function(o){return o<.5?Math.pow(o*2,r)/2:1-Math.pow((1-o)*2,r)/2})});Fe.Linear.easeNone=Fe.none=Fe.Linear.easeIn;Ns("Elastic",$0("in"),$0("out"),$0());(function(n,e){var r=1/e,o=2*r,a=2.5*r,l=function(f){return f<r?n*f*f:f<o?n*Math.pow(f-1.5/e,2)+.75:f<a?n*(f-=2.25/e)*f+.9375:n*Math.pow(f-2.625/e,2)+.984375};Ns("Bounce",function(u){return 1-l(1-u)},l)})(7.5625,2.75);Ns("Expo",function(n){return Math.pow(2,10*(n-1))*n+n*n*n*n*n*n*(1-n)});Ns("Circ",function(n){return-(UE(1-n*n)-1)});Ns("Sine",function(n){return n===1?1:-PN(n*BN)+1});Ns("Back",P0("in"),P0("out"),P0());Fe.SteppedEase=Fe.steps=Oi.SteppedEase={config:function(e,r){e===void 0&&(e=1);var o=1/e,a=e+(r?0:1),l=r?1:0,u=1-Rn;return function(f){return((a*Ld(0,u,f)|0)+l)*o}}};Ql.ease=Fe["quad.out"];li("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(n){return qy+=n+","+n+"Params,"});var pC=function(e,r){this.id=$N++,e._gsap=this,this.target=e,this.harness=r,this.get=r?r.get:IE,this.set=r?r.getSetter:Jy},_d=function(){function n(r){this.vars=r,this._delay=+r.delay||0,(this._repeat=r.repeat===1/0?-2:r.repeat||0)&&(this._rDelay=r.repeatDelay||0,this._yoyo=!!r.yoyo||!!r.yoyoEase),this._ts=1,tc(this,+r.duration,1,1),this.data=r.data,bt&&(this._ctx=bt,bt.data.push(this)),wd||Di.wake()}var e=n.prototype;return e.delay=function(o){return o||o===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+o-this._delay),this._delay=o,this):this._delay},e.duration=function(o){return arguments.length?this.totalDuration(this._repeat>0?o+(o+this._rDelay)*this._repeat:o):this.totalDuration()&&this._dur},e.totalDuration=function(o){return arguments.length?(this._dirty=0,tc(this,this._repeat<0?o:(o-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(o,a){if(nc(),!arguments.length)return this._tTime;var l=this._dp;if(l&&l.smoothChildTiming&&this._ts){for(Jm(this,o),!l._dp||l.parent||ZE(l,this);l&&l.parent;)l.parent._time!==l._start+(l._ts>=0?l._tTime/l._ts:(l.totalDuration()-l._tTime)/-l._ts)&&l.totalTime(l._tTime,!0),l=l.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&o<this._tDur||this._ts<0&&o>0||!this._tDur&&!o)&&Lr(this._dp,this,this._start-this._delay)}return(this._tTime!==o||!this._dur&&!a||this._initted&&Math.abs(this._zTime)===Rn||!o&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=o),qE(this,o,a)),this},e.time=function(o,a){return arguments.length?this.totalTime(Math.min(this.totalDuration(),o+PS(this))%(this._dur+this._rDelay)||(o?this._dur:0),a):this._time},e.totalProgress=function(o,a){return arguments.length?this.totalTime(this.totalDuration()*o,a):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(o,a){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-o:o)+PS(this),a):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(o,a){var l=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(o-1)*l,a):this._repeat?ec(this._tTime,l)+1:1},e.timeScale=function(o,a){if(!arguments.length)return this._rts===-1e-8?0:this._rts;if(this._rts===o)return this;var l=this.parent&&this._ts?jm(this.parent._time,this):this._tTime;return this._rts=+o||0,this._ts=this._ps||o===-1e-8?0:this._rts,this.totalTime(Ld(-Math.abs(this._delay),this.totalDuration(),l),a!==!1),Qm(this),XN(this)},e.paused=function(o){return arguments.length?(this._ps!==o&&(this._ps=o,o?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(nc(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==Rn&&(this._tTime-=Rn)))),this):this._ps},e.startTime=function(o){if(arguments.length){this._start=o;var a=this.parent||this._dp;return a&&(a._sort||!this.parent)&&Lr(a,this,o-this._delay),this}return this._start},e.endTime=function(o){return this._start+(si(o)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(o){var a=this.parent||this._dp;return a?o&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?jm(a.rawTime(o),this):this._tTime:this._tTime},e.revert=function(o){o===void 0&&(o=YN);var a=_n;return _n=o,Wy(this)&&(this.timeline&&this.timeline.revert(o),this.totalTime(-.01,o.suppressEvents)),this.data!=="nested"&&o.kill!==!1&&this.kill(),_n=a,this},e.globalTime=function(o){for(var a=this,l=arguments.length?o:a.rawTime();a;)l=a._start+l/(Math.abs(a._ts)||1),a=a._dp;return!this.parent&&this._sat?this._sat.globalTime(o):l},e.repeat=function(o){return arguments.length?(this._repeat=o===1/0?-2:o,VS(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(o){if(arguments.length){var a=this._time;return this._rDelay=o,VS(this),a?this.time(a):this}return this._rDelay},e.yoyo=function(o){return arguments.length?(this._yoyo=o,this):this._yoyo},e.seek=function(o,a){return this.totalTime(Ji(this,o),si(a))},e.restart=function(o,a){return this.play().totalTime(o?-this._delay:0,si(a)),this._dur||(this._zTime=-1e-8),this},e.play=function(o,a){return o!=null&&this.seek(o,a),this.reversed(!1).paused(!1)},e.reverse=function(o,a){return o!=null&&this.seek(o||this.totalDuration(),a),this.reversed(!0).paused(!1)},e.pause=function(o,a){return o!=null&&this.seek(o,a),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(o){return arguments.length?(!!o!==this.reversed()&&this.timeScale(-this._rts||(o?-1e-8:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-1e-8,this},e.isActive=function(){var o=this.parent||this._dp,a=this._start,l;return!!(!o||this._ts&&this._initted&&o.isActive()&&(l=o.rawTime(!0))>=a&&l<this.endTime(!0)-Rn)},e.eventCallback=function(o,a,l){var u=this.vars;return arguments.length>1?(a?(u[o]=a,l&&(u[o+"Params"]=l),o==="onUpdate"&&(this._onUpdate=a)):delete u[o],this):u[o]},e.then=function(o){var a=this;return new Promise(function(l){var u=zt(o)?o:WE,f=function(){var p=a.then;a.then=null,zt(u)&&(u=u(a))&&(u.then||u===a)&&(a.then=p),l(u),a.then=p};a._initted&&a.totalProgress()===1&&a._ts>=0||!a._tTime&&a._ts<0?f():a._prom=f})},e.kill=function(){Ou(this)},n}();Ni(_d.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-1e-8,_prom:0,_ps:!1,_rts:1});var qn=function(n){LE(e,n);function e(o,a){var l;return o===void 0&&(o={}),l=n.call(this,o)||this,l.labels={},l.smoothChildTiming=!!o.smoothChildTiming,l.autoRemoveChildren=!!o.autoRemoveChildren,l._sort=si(o.sortChildren),St&&Lr(o.parent||St,jo(l),a),o.reversed&&l.reverse(),o.paused&&l.paused(!0),o.scrollTrigger&&QE(jo(l),o.scrollTrigger),l}var r=e.prototype;return r.to=function(a,l,u){return Zu(0,arguments,this),this},r.from=function(a,l,u){return Zu(1,arguments,this),this},r.fromTo=function(a,l,u,f){return Zu(2,arguments,this),this},r.set=function(a,l,u){return l.duration=0,l.parent=this,Ku(l).repeatDelay||(l.repeat=0),l.immediateRender=!!l.immediateRender,new Wt(a,l,Ji(this,u),1),this},r.call=function(a,l,u){return Lr(this,Wt.delayedCall(0,a,l),u)},r.staggerTo=function(a,l,u,f,m,p,g){return u.duration=l,u.stagger=u.stagger||f,u.onComplete=p,u.onCompleteParams=g,u.parent=this,new Wt(a,u,Ji(this,m)),this},r.staggerFrom=function(a,l,u,f,m,p,g){return u.runBackwards=1,Ku(u).immediateRender=si(u.immediateRender),this.staggerTo(a,l,u,f,m,p,g)},r.staggerFromTo=function(a,l,u,f,m,p,g,v){return f.startAt=u,Ku(f).immediateRender=si(f.immediateRender),this.staggerTo(a,l,f,m,p,g,v)},r.render=function(a,l,u){var f=this._time,m=this._dirty?this.totalDuration():this._tDur,p=this._dur,g=a<=0?0:Kt(a),v=this._zTime<0!=a<0&&(this._initted||!p),y,b,S,j,E,C,M,D,R,k,N,O;if(this!==St&&g>m&&a>=0&&(g=m),g!==this._tTime||u||v){if(f!==this._time&&p&&(g+=this._time-f,a+=this._time-f),y=g,R=this._start,D=this._ts,C=!D,v&&(p||(f=this._zTime),(a||!l)&&(this._zTime=a)),this._repeat){if(N=this._yoyo,E=p+this._rDelay,this._repeat<-1&&a<0)return this.totalTime(E*100+a,l,u);if(y=Kt(g%E),g===m?(j=this._repeat,y=p):(k=Kt(g/E),j=~~k,j&&j===k&&(y=p,j--),y>p&&(y=p)),k=ec(this._tTime,E),!f&&this._tTime&&k!==j&&this._tTime-k*E-this._dur<=0&&(k=j),N&&j&1&&(y=p-y,O=1),j!==k&&!this._lock){var U=N&&k&1,P=U===(N&&j&1);if(j<k&&(U=!U),f=U?0:g%p?p:g,this._lock=1,this.render(f||(O?0:Kt(j*E)),l,!p)._lock=0,this._tTime=g,!l&&this.parent&&Ri(this,"onRepeat"),this.vars.repeatRefresh&&!O&&(this.invalidate()._lock=1),f&&f!==this._time||C!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(p=this._dur,m=this._tDur,P&&(this._lock=2,f=U?p:-1e-4,this.render(f,!0),this.vars.repeatRefresh&&!O&&this.invalidate()),this._lock=0,!this._ts&&!C)return this;hC(this,O)}}if(this._hasPause&&!this._forcing&&this._lock<2&&(M=QN(this,Kt(f),Kt(y)),M&&(g-=y-(y=M._start))),this._tTime=g,this._time=y,this._act=!D,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=a,f=0),!f&&g&&!l&&!k&&(Ri(this,"onStart"),this._tTime!==g))return this;if(y>=f&&a>=0)for(b=this._first;b;){if(S=b._next,(b._act||y>=b._start)&&b._ts&&M!==b){if(b.parent!==this)return this.render(a,l,u);if(b.render(b._ts>0?(y-b._start)*b._ts:(b._dirty?b.totalDuration():b._tDur)+(y-b._start)*b._ts,l,u),y!==this._time||!this._ts&&!C){M=0,S&&(g+=this._zTime=-1e-8);break}}b=S}else{b=this._last;for(var Z=a<0?a:y;b;){if(S=b._prev,(b._act||Z<=b._end)&&b._ts&&M!==b){if(b.parent!==this)return this.render(a,l,u);if(b.render(b._ts>0?(Z-b._start)*b._ts:(b._dirty?b.totalDuration():b._tDur)+(Z-b._start)*b._ts,l,u||_n&&Wy(b)),y!==this._time||!this._ts&&!C){M=0,S&&(g+=this._zTime=Z?-1e-8:Rn);break}}b=S}}if(M&&!l&&(this.pause(),M.render(y>=f?0:-1e-8)._zTime=y>=f?1:-1,this._ts))return this._start=R,Qm(this),this.render(a,l,u);this._onUpdate&&!l&&Ri(this,"onUpdate",!0),(g===m&&this._tTime>=this.totalDuration()||!g&&f)&&(R===this._start||Math.abs(D)!==Math.abs(this._ts))&&(this._lock||((a||!p)&&(g===m&&this._ts>0||!g&&this._ts<0)&&Ca(this,1),!l&&!(a<0&&!f)&&(g||f||!m)&&(Ri(this,g===m&&a>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(g<m&&this.timeScale()>0)&&this._prom())))}return this},r.add=function(a,l){var u=this;if(Uo(l)||(l=Ji(this,l,a)),!(a instanceof _d)){if(zn(a))return a.forEach(function(f){return u.add(f,l)}),this;if(mn(a))return this.addLabel(a,l);if(zt(a))a=Wt.delayedCall(0,a);else return this}return this!==a?Lr(this,a,l):this},r.getChildren=function(a,l,u,f){a===void 0&&(a=!0),l===void 0&&(l=!0),u===void 0&&(u=!0),f===void 0&&(f=-1e8);for(var m=[],p=this._first;p;)p._start>=f&&(p instanceof Wt?l&&m.push(p):(u&&m.push(p),a&&m.push.apply(m,p.getChildren(!0,l,u)))),p=p._next;return m},r.getById=function(a){for(var l=this.getChildren(1,1,1),u=l.length;u--;)if(l[u].vars.id===a)return l[u]},r.remove=function(a){return mn(a)?this.removeLabel(a):zt(a)?this.killTweensOf(a):(a.parent===this&&Zm(this,a),a===this._recent&&(this._recent=this._last),js(this))},r.totalTime=function(a,l){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Kt(Di.time-(this._ts>0?a/this._ts:(this.totalDuration()-a)/-this._ts))),n.prototype.totalTime.call(this,a,l),this._forcing=0,this):this._tTime},r.addLabel=function(a,l){return this.labels[a]=Ji(this,l),this},r.removeLabel=function(a){return delete this.labels[a],this},r.addPause=function(a,l,u){var f=Wt.delayedCall(0,l||yd,u);return f.data="isPause",this._hasPause=1,Lr(this,f,Ji(this,a))},r.removePause=function(a){var l=this._first;for(a=Ji(this,a);l;)l._start===a&&l.data==="isPause"&&Ca(l),l=l._next},r.killTweensOf=function(a,l,u){for(var f=this.getTweensOf(a,u),m=f.length;m--;)xa!==f[m]&&f[m].kill(a,l);return this},r.getTweensOf=function(a,l){for(var u=[],f=ir(a),m=this._first,p=Uo(l),g;m;)m instanceof Wt?GN(m._targets,f)&&(p?(!xa||m._initted&&m._ts)&&m.globalTime(0)<=l&&m.globalTime(m.totalDuration())>l:!l||m.isActive())&&u.push(m):(g=m.getTweensOf(f,l)).length&&u.push.apply(u,g),m=m._next;return u},r.tweenTo=function(a,l){l=l||{};var u=this,f=Ji(u,a),m=l,p=m.startAt,g=m.onStart,v=m.onStartParams,y=m.immediateRender,b,S=Wt.to(u,Ni({ease:l.ease||"none",lazy:!1,immediateRender:!1,time:f,overwrite:"auto",duration:l.duration||Math.abs((f-(p&&"time"in p?p.time:u._time))/u.timeScale())||Rn,onStart:function(){if(u.pause(),!b){var E=l.duration||Math.abs((f-(p&&"time"in p?p.time:u._time))/u.timeScale());S._dur!==E&&tc(S,E,0,1).render(S._time,!0,!0),b=1}g&&g.apply(S,v||[])}},l));return y?S.render(0):S},r.tweenFromTo=function(a,l,u){return this.tweenTo(l,Ni({startAt:{time:Ji(this,a)}},u))},r.recent=function(){return this._recent},r.nextLabel=function(a){return a===void 0&&(a=this._time),FS(this,Ji(this,a))},r.previousLabel=function(a){return a===void 0&&(a=this._time),FS(this,Ji(this,a),1)},r.currentLabel=function(a){return arguments.length?this.seek(a,!0):this.previousLabel(this._time+Rn)},r.shiftChildren=function(a,l,u){u===void 0&&(u=0);for(var f=this._first,m=this.labels,p;f;)f._start>=u&&(f._start+=a,f._end+=a),f=f._next;if(l)for(p in m)m[p]>=u&&(m[p]+=a);return js(this)},r.invalidate=function(a){var l=this._first;for(this._lock=0;l;)l.invalidate(a),l=l._next;return n.prototype.invalidate.call(this,a)},r.clear=function(a){a===void 0&&(a=!0);for(var l=this._first,u;l;)u=l._next,this.remove(l),l=u;return this._dp&&(this._time=this._tTime=this._pTime=0),a&&(this.labels={}),js(this)},r.totalDuration=function(a){var l=0,u=this,f=u._last,m=Hr,p,g,v;if(arguments.length)return u.timeScale((u._repeat<0?u.duration():u.totalDuration())/(u.reversed()?-a:a));if(u._dirty){for(v=u.parent;f;)p=f._prev,f._dirty&&f.totalDuration(),g=f._start,g>m&&u._sort&&f._ts&&!u._lock?(u._lock=1,Lr(u,f,g-f._delay,1)._lock=0):m=g,g<0&&f._ts&&(l-=g,(!v&&!u._dp||v&&v.smoothChildTiming)&&(u._start+=g/u._ts,u._time-=g,u._tTime-=g),u.shiftChildren(-g,!1,-1/0),m=0),f._end>l&&f._ts&&(l=f._end),f=p;tc(u,u===St&&u._time>l?u._time:l,1,1),u._dirty=0}return u._tDur},e.updateRoot=function(a){if(St._ts&&(qE(St,jm(a,St)),GE=Di.frame),Di.frame>=BS){BS+=zi.autoSleep||120;var l=St._first;if((!l||!l._ts)&&zi.autoSleep&&Di._listeners.length<2){for(;l&&!l._ts;)l=l._next;l||Di.sleep()}}},e}(_d);Ni(qn.prototype,{_lock:0,_hasPause:0,_forcing:0});var mL=function(e,r,o,a,l,u,f){var m=new ci(this._pt,e,r,0,1,wC,null,l),p=0,g=0,v,y,b,S,j,E,C,M;for(m.b=o,m.e=a,o+="",a+="",(C=~a.indexOf("random("))&&(a=bd(a)),u&&(M=[o,a],u(M,e,r),o=M[0],a=M[1]),y=o.match(L0)||[];v=L0.exec(a);)S=v[0],j=a.substring(p,v.index),b?b=(b+1)%5:j.substr(-5)==="rgba("&&(b=1),S!==y[g++]&&(E=parseFloat(y[g-1])||0,m._pt={_next:m._pt,p:j||g===1?j:",",s:E,c:S.charAt(1)==="="?$l(E,S)-E:parseFloat(S)-E,m:b&&b<4?Math.round:0},p=L0.lastIndex);return m.c=p<a.length?a.substring(p,a.length):"",m.fp=f,(PE.test(a)||C)&&(m.e=0),this._pt=m,m},Ky=function(e,r,o,a,l,u,f,m,p,g){zt(a)&&(a=a(l||0,e,u));var v=e[r],y=o!=="get"?o:zt(v)?p?e[r.indexOf("set")||!zt(e["get"+r.substr(3)])?r:"get"+r.substr(3)](p):e[r]():v,b=zt(v)?p?yL:yC:Qy,S;if(mn(a)&&(~a.indexOf("random(")&&(a=bd(a)),a.charAt(1)==="="&&(S=$l(y,a)+(Mn(y)||0),(S||S===0)&&(a=S))),!g||y!==a||wv)return!isNaN(y*a)&&a!==""?(S=new ci(this._pt,e,r,+y||0,a-(y||0),typeof v=="boolean"?wL:bC,0,b),p&&(S.fp=p),f&&S.modifier(f,this,e),this._pt=S):(!v&&!(r in e)&&Gy(r,a),mL.call(this,e,r,y,a,b,m||zi.stringFilter,p))},pL=function(e,r,o,a,l){if(zt(e)&&(e=Qu(e,l,r,o,a)),!Zr(e)||e.style&&e.nodeType||zn(e)||BE(e))return mn(e)?Qu(e,l,r,o,a):e;var u={},f;for(f in e)u[f]=Qu(e[f],l,r,o,a);return u},gC=function(e,r,o,a,l,u){var f,m,p,g;if(Ei[e]&&(f=new Ei[e]).init(l,f.rawVars?r[e]:pL(r[e],a,l,u,o),o,a,u)!==!1&&(o._pt=m=new ci(o._pt,l,e,0,1,f.render,f,0,f.priority),o!==Ll))for(p=o._ptLookup[o._targets.indexOf(l)],g=f._props.length;g--;)p[f._props[g]]=m;return f},xa,wv,Zy=function n(e,r,o){var a=e.vars,l=a.ease,u=a.startAt,f=a.immediateRender,m=a.lazy,p=a.onUpdate,g=a.runBackwards,v=a.yoyoEase,y=a.keyframes,b=a.autoRevert,S=e._dur,j=e._startAt,E=e._targets,C=e.parent,M=C&&C.data==="nested"?C.vars.targets:E,D=e._overwrite==="auto"&&!Vy,R=e.timeline,k,N,O,U,P,Z,W,Y,oe,ie,le,V,I;if(R&&(!y||!l)&&(l="none"),e._ease=As(l,Ql.ease),e._yEase=v?fC(As(v===!0?l:v,Ql.ease)):0,v&&e._yoyo&&!e._repeat&&(v=e._yEase,e._yEase=e._ease,e._ease=v),e._from=!R&&!!a.runBackwards,!R||y&&!a.stagger){if(Y=E[0]?Ss(E[0]).harness:0,V=Y&&a[Y.prop],k=Sm(a,Iy),j&&(j._zTime<0&&j.progress(1),r<0&&g&&f&&!b?j.render(-1,!0):j.revert(g&&S?em:HN),j._lazy=0),u){if(Ca(e._startAt=Wt.set(E,Ni({data:"isStart",overwrite:!1,parent:C,immediateRender:!0,lazy:!j&&si(m),startAt:null,delay:0,onUpdate:p&&function(){return Ri(e,"onUpdate")},stagger:0},u))),e._startAt._dp=0,e._startAt._sat=e,r<0&&(_n||!f&&!b)&&e._startAt.revert(em),f&&S&&r<=0&&o<=0){r&&(e._zTime=r);return}}else if(g&&S&&!j){if(r&&(f=!1),O=Ni({overwrite:!1,data:"isFromStart",lazy:f&&!j&&si(m),immediateRender:f,stagger:0,parent:C},k),V&&(O[Y.prop]=V),Ca(e._startAt=Wt.set(E,O)),e._startAt._dp=0,e._startAt._sat=e,r<0&&(_n?e._startAt.revert(em):e._startAt.render(-1,!0)),e._zTime=r,!f)n(e._startAt,Rn,Rn);else if(!r)return}for(e._pt=e._ptCache=0,m=S&&si(m)||m&&!S,N=0;N<E.length;N++){if(P=E[N],W=P._gsap||Xy(E)[N]._gsap,e._ptLookup[N]=ie={},pv[W.id]&&Sa.length&&_m(),le=M===E?N:M.indexOf(P),Y&&(oe=new Y).init(P,V||k,e,le,M)!==!1&&(e._pt=U=new ci(e._pt,P,oe.name,0,1,oe.render,oe,0,oe.priority),oe._props.forEach(function(te){ie[te]=U}),oe.priority&&(Z=1)),!Y||V)for(O in k)Ei[O]&&(oe=gC(O,k,e,le,P,M))?oe.priority&&(Z=1):ie[O]=U=Ky.call(e,P,O,"get",k[O],le,M,0,a.stringFilter);e._op&&e._op[N]&&e.kill(P,e._op[N]),D&&e._pt&&(xa=e,St.killTweensOf(P,ie,e.globalTime(r)),I=!e.parent,xa=0),e._pt&&m&&(pv[W.id]=1)}Z&&_C(e),e._onInit&&e._onInit(e)}e._onUpdate=p,e._initted=(!e._op||e._pt)&&!I,y&&r<=0&&R.render(Hr,!0,!0)},gL=function(e,r,o,a,l,u,f,m){var p=(e._pt&&e._ptCache||(e._ptCache={}))[r],g,v,y,b;if(!p)for(p=e._ptCache[r]=[],y=e._ptLookup,b=e._targets.length;b--;){if(g=y[b][r],g&&g.d&&g.d._pt)for(g=g.d._pt;g&&g.p!==r&&g.fp!==r;)g=g._next;if(!g)return wv=1,e.vars[r]="+=0",Zy(e,f),wv=0,m?vd(r+" not eligible for reset"):1;p.push(g)}for(b=p.length;b--;)v=p[b],g=v._pt||v,g.s=(a||a===0)&&!l?a:g.s+(a||0)+u*g.c,g.c=o-g.s,v.e&&(v.e=$t(o)+Mn(v.e)),v.b&&(v.b=g.s+Mn(v.b))},xL=function(e,r){var o=e[0]?Ss(e[0]).harness:0,a=o&&o.aliases,l,u,f,m;if(!a)return r;l=Jl({},r);for(u in a)if(u in l)for(m=a[u].split(","),f=m.length;f--;)l[m[f]]=l[u];return l},vL=function(e,r,o,a){var l=r.ease||a||"power1.inOut",u,f;if(zn(r))f=o[e]||(o[e]=[]),r.forEach(function(m,p){return f.push({t:p/(r.length-1)*100,v:m,e:l})});else for(u in r)f=o[u]||(o[u]=[]),u==="ease"||f.push({t:parseFloat(e),v:r[u],e:l})},Qu=function(e,r,o,a,l){return zt(e)?e.call(r,o,a,l):mn(e)&&~e.indexOf("random(")?bd(e):e},xC=qy+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",vC={};li(xC+",id,stagger,delay,duration,paused,scrollTrigger",function(n){return vC[n]=1});var Wt=function(n){LE(e,n);function e(o,a,l,u){var f;typeof a=="number"&&(l.duration=a,a=l,l=null),f=n.call(this,u?a:Ku(a))||this;var m=f.vars,p=m.duration,g=m.delay,v=m.immediateRender,y=m.stagger,b=m.overwrite,S=m.keyframes,j=m.defaults,E=m.scrollTrigger,C=m.yoyoEase,M=a.parent||St,D=(zn(o)||BE(o)?Uo(o[0]):"length"in a)?[o]:ir(o),R,k,N,O,U,P,Z,W;if(f._targets=D.length?Xy(D):vd("GSAP target "+o+" not found. https://gsap.com",!zi.nullTargetWarn)||[],f._ptLookup=[],f._overwrite=b,S||y||nh(p)||nh(g)){if(a=f.vars,R=f.timeline=new qn({data:"nested",defaults:j||{},targets:M&&M.data==="nested"?M.vars.targets:D}),R.kill(),R.parent=R._dp=jo(f),R._start=0,y||nh(p)||nh(g)){if(O=D.length,Z=y&&nC(y),Zr(y))for(U in y)~xC.indexOf(U)&&(W||(W={}),W[U]=y[U]);for(k=0;k<O;k++)N=Sm(a,vC),N.stagger=0,C&&(N.yoyoEase=C),W&&Jl(N,W),P=D[k],N.duration=+Qu(p,jo(f),k,P,D),N.delay=(+Qu(g,jo(f),k,P,D)||0)-f._delay,!y&&O===1&&N.delay&&(f._delay=g=N.delay,f._start+=g,N.delay=0),R.to(P,N,Z?Z(k,P,D):0),R._ease=Fe.none;R.duration()?p=g=0:f.timeline=0}else if(S){Ku(Ni(R.vars.defaults,{ease:"none"})),R._ease=As(S.ease||a.ease||"none");var Y=0,oe,ie,le;if(zn(S))S.forEach(function(V){return R.to(D,V,">")}),R.duration();else{N={};for(U in S)U==="ease"||U==="easeEach"||vL(U,S[U],N,S.easeEach);for(U in N)for(oe=N[U].sort(function(V,I){return V.t-I.t}),Y=0,k=0;k<oe.length;k++)ie=oe[k],le={ease:ie.e,duration:(ie.t-(k?oe[k-1].t:0))/100*p},le[U]=ie.v,R.to(D,le,Y),Y+=le.duration;R.duration()<p&&R.to({},{duration:p-R.duration()})}}p||f.duration(p=R.duration())}else f.timeline=0;return b===!0&&!Vy&&(xa=jo(f),St.killTweensOf(D),xa=0),Lr(M,jo(f),l),a.reversed&&f.reverse(),a.paused&&f.paused(!0),(v||!p&&!S&&f._start===Kt(M._time)&&si(v)&&WN(jo(f))&&M.data!=="nested")&&(f._tTime=-1e-8,f.render(Math.max(0,-g)||0)),E&&QE(jo(f),E),f}var r=e.prototype;return r.render=function(a,l,u){var f=this._time,m=this._tDur,p=this._dur,g=a<0,v=a>m-Rn&&!g?m:a<Rn?0:a,y,b,S,j,E,C,M,D,R;if(!p)ZN(this,a,l,u);else if(v!==this._tTime||!a||u||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==g||this._lazy){if(y=v,D=this.timeline,this._repeat){if(j=p+this._rDelay,this._repeat<-1&&g)return this.totalTime(j*100+a,l,u);if(y=Kt(v%j),v===m?(S=this._repeat,y=p):(E=Kt(v/j),S=~~E,S&&S===E?(y=p,S--):y>p&&(y=p)),C=this._yoyo&&S&1,C&&(R=this._yEase,y=p-y),E=ec(this._tTime,j),y===f&&!u&&this._initted&&S===E)return this._tTime=v,this;S!==E&&(D&&this._yEase&&hC(D,C),this.vars.repeatRefresh&&!C&&!this._lock&&y!==j&&this._initted&&(this._lock=u=1,this.render(Kt(j*S),!0).invalidate()._lock=0))}if(!this._initted){if(JE(this,g?a:y,u,l,v))return this._tTime=0,this;if(f!==this._time&&!(u&&this.vars.repeatRefresh&&S!==E))return this;if(p!==this._dur)return this.render(a,l,u)}if(this._tTime=v,this._time=y,!this._act&&this._ts&&(this._act=1,this._lazy=0),this.ratio=M=(R||this._ease)(y/p),this._from&&(this.ratio=M=1-M),!f&&v&&!l&&!E&&(Ri(this,"onStart"),this._tTime!==v))return this;for(b=this._pt;b;)b.r(M,b.d),b=b._next;D&&D.render(a<0?a:D._dur*D._ease(y/this._dur),l,u)||this._startAt&&(this._zTime=a),this._onUpdate&&!l&&(g&&gv(this,a,l,u),Ri(this,"onUpdate")),this._repeat&&S!==E&&this.vars.onRepeat&&!l&&this.parent&&Ri(this,"onRepeat"),(v===this._tDur||!v)&&this._tTime===v&&(g&&!this._onUpdate&&gv(this,a,!0,!0),(a||!p)&&(v===this._tDur&&this._ts>0||!v&&this._ts<0)&&Ca(this,1),!l&&!(g&&!f)&&(v||f||C)&&(Ri(this,v===m?"onComplete":"onReverseComplete",!0),this._prom&&!(v<m&&this.timeScale()>0)&&this._prom()))}return this},r.targets=function(){return this._targets},r.invalidate=function(a){return(!a||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(a),n.prototype.invalidate.call(this,a)},r.resetTo=function(a,l,u,f,m){wd||Di.wake(),this._ts||this.play();var p=Math.min(this._dur,(this._dp._time-this._start)*this._ts),g;return this._initted||Zy(this,p),g=this._ease(p/this._dur),gL(this,a,l,u,f,g,p,m)?this.resetTo(a,l,u,f,1):(Jm(this,0),this.parent||KE(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},r.kill=function(a,l){if(l===void 0&&(l="all"),!a&&(!l||l==="all"))return this._lazy=this._pt=0,this.parent?Ou(this):this.scrollTrigger&&this.scrollTrigger.kill(!!_n),this;if(this.timeline){var u=this.timeline.totalDuration();return this.timeline.killTweensOf(a,l,xa&&xa.vars.overwrite!==!0)._first||Ou(this),this.parent&&u!==this.timeline.totalDuration()&&tc(this,this._dur*this.timeline._tDur/u,0,1),this}var f=this._targets,m=a?ir(a):f,p=this._ptLookup,g=this._pt,v,y,b,S,j,E,C;if((!l||l==="all")&&qN(f,m))return l==="all"&&(this._pt=0),Ou(this);for(v=this._op=this._op||[],l!=="all"&&(mn(l)&&(j={},li(l,function(M){return j[M]=1}),l=j),l=xL(f,l)),C=f.length;C--;)if(~m.indexOf(f[C])){y=p[C],l==="all"?(v[C]=l,S=y,b={}):(b=v[C]=v[C]||{},S=l);for(j in S)E=y&&y[j],E&&((!("kill"in E.d)||E.d.kill(j)===!0)&&Zm(this,E,"_pt"),delete y[j]),b!=="all"&&(b[j]=1)}return this._initted&&!this._pt&&g&&Ou(this),this},e.to=function(a,l){return new e(a,l,arguments[2])},e.from=function(a,l){return Zu(1,arguments)},e.delayedCall=function(a,l,u,f){return new e(l,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:a,onComplete:l,onReverseComplete:l,onCompleteParams:u,onReverseCompleteParams:u,callbackScope:f})},e.fromTo=function(a,l,u){return Zu(2,arguments)},e.set=function(a,l){return l.duration=0,l.repeatDelay||(l.repeat=0),new e(a,l)},e.killTweensOf=function(a,l,u){return St.killTweensOf(a,l,u)},e}(_d);Ni(Wt.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});li("staggerTo,staggerFrom,staggerFromTo",function(n){Wt[n]=function(){var e=new qn,r=vv.call(arguments,0);return r.splice(n==="staggerFromTo"?5:4,0,0),e[n].apply(e,r)}});var Qy=function(e,r,o){return e[r]=o},yC=function(e,r,o){return e[r](o)},yL=function(e,r,o,a){return e[r](a.fp,o)},bL=function(e,r,o){return e.setAttribute(r,o)},Jy=function(e,r){return zt(e[r])?yC:Fy(e[r])&&e.setAttribute?bL:Qy},bC=function(e,r){return r.set(r.t,r.p,Math.round((r.s+r.c*e)*1e6)/1e6,r)},wL=function(e,r){return r.set(r.t,r.p,!!(r.s+r.c*e),r)},wC=function(e,r){var o=r._pt,a="";if(!e&&r.b)a=r.b;else if(e===1&&r.e)a=r.e;else{for(;o;)a=o.p+(o.m?o.m(o.s+o.c*e):Math.round((o.s+o.c*e)*1e4)/1e4)+a,o=o._next;a+=r.c}r.set(r.t,r.p,a,r)},e1=function(e,r){for(var o=r._pt;o;)o.r(e,o.d),o=o._next},_L=function(e,r,o,a){for(var l=this._pt,u;l;)u=l._next,l.p===a&&l.modifier(e,r,o),l=u},SL=function(e){for(var r=this._pt,o,a;r;)a=r._next,r.p===e&&!r.op||r.op===e?Zm(this,r,"_pt"):r.dep||(o=1),r=a;return!o},jL=function(e,r,o,a){a.mSet(e,r,a.m.call(a.tween,o,a.mt),a)},_C=function(e){for(var r=e._pt,o,a,l,u;r;){for(o=r._next,a=l;a&&a.pr>r.pr;)a=a._next;(r._prev=a?a._prev:u)?r._prev._next=r:l=r,(r._next=a)?a._prev=r:u=r,r=o}e._pt=l},ci=function(){function n(r,o,a,l,u,f,m,p,g){this.t=o,this.s=l,this.c=u,this.p=a,this.r=f||bC,this.d=m||this,this.set=p||Qy,this.pr=g||0,this._next=r,r&&(r._prev=this)}var e=n.prototype;return e.modifier=function(o,a,l){this.mSet=this.mSet||this.set,this.set=jL,this.m=o,this.mt=l,this.tween=a},n}();li(qy+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",function(n){return Iy[n]=1});Oi.TweenMax=Oi.TweenLite=Wt;Oi.TimelineLite=Oi.TimelineMax=qn;St=new qn({sortChildren:!1,defaults:Ql,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});zi.stringFilter=dC;var Ts=[],nm={},AL=[],YS=0,TL=0,V0=function(e){return(nm[e]||AL).map(function(r){return r()})},_v=function(){var e=Date.now(),r=[];e-YS>2&&(V0("matchMediaInit"),Ts.forEach(function(o){var a=o.queries,l=o.conditions,u,f,m,p;for(f in a)u=zr.matchMedia(a[f]).matches,u&&(m=1),u!==l[f]&&(l[f]=u,p=1);p&&(o.revert(),m&&r.push(o))}),V0("matchMediaRevert"),r.forEach(function(o){return o.onMatch(o,function(a){return o.add(null,a)})}),YS=e,V0("matchMedia"))},SC=function(){function n(r,o){this.selector=o&&yv(o),this.data=[],this._r=[],this.isReverted=!1,this.id=TL++,r&&this.add(r)}var e=n.prototype;return e.add=function(o,a,l){zt(o)&&(l=a,a=o,o=zt);var u=this,f=function(){var p=bt,g=u.selector,v;return p&&p!==u&&p.data.push(u),l&&(u.selector=yv(l)),bt=u,v=a.apply(u,arguments),zt(v)&&u._r.push(v),bt=p,u.selector=g,u.isReverted=!1,v};return u.last=f,o===zt?f(u,function(m){return u.add(null,m)}):o?u[o]=f:f},e.ignore=function(o){var a=bt;bt=null,o(this),bt=a},e.getTweens=function(){var o=[];return this.data.forEach(function(a){return a instanceof n?o.push.apply(o,a.getTweens()):a instanceof Wt&&!(a.parent&&a.parent.data==="nested")&&o.push(a)}),o},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(o,a){var l=this;if(o?function(){for(var f=l.getTweens(),m=l.data.length,p;m--;)p=l.data[m],p.data==="isFlip"&&(p.revert(),p.getChildren(!0,!0,!1).forEach(function(g){return f.splice(f.indexOf(g),1)}));for(f.map(function(g){return{g:g._dur||g._delay||g._sat&&!g._sat.vars.immediateRender?g.globalTime(0):-1/0,t:g}}).sort(function(g,v){return v.g-g.g||-1/0}).forEach(function(g){return g.t.revert(o)}),m=l.data.length;m--;)p=l.data[m],p instanceof qn?p.data!=="nested"&&(p.scrollTrigger&&p.scrollTrigger.revert(),p.kill()):!(p instanceof Wt)&&p.revert&&p.revert(o);l._r.forEach(function(g){return g(o,l)}),l.isReverted=!0}():this.data.forEach(function(f){return f.kill&&f.kill()}),this.clear(),a)for(var u=Ts.length;u--;)Ts[u].id===this.id&&Ts.splice(u,1)},e.revert=function(o){this.kill(o||{})},n}(),EL=function(){function n(r){this.contexts=[],this.scope=r,bt&&bt.data.push(this)}var e=n.prototype;return e.add=function(o,a,l){Zr(o)||(o={matches:o});var u=new SC(0,l||this.scope),f=u.conditions={},m,p,g;bt&&!u.selector&&(u.selector=bt.selector),this.contexts.push(u),a=u.add("onMatch",a),u.queries=o;for(p in o)p==="all"?g=1:(m=zr.matchMedia(o[p]),m&&(Ts.indexOf(u)<0&&Ts.push(u),(f[p]=m.matches)&&(g=1),m.addListener?m.addListener(_v):m.addEventListener("change",_v)));return g&&a(u,function(v){return u.add(null,v)}),this},e.revert=function(o){this.kill(o||{})},e.kill=function(o){this.contexts.forEach(function(a){return a.kill(o,!0)})},n}(),Am={registerPlugin:function(){for(var e=arguments.length,r=new Array(e),o=0;o<e;o++)r[o]=arguments[o];r.forEach(function(a){return lC(a)})},timeline:function(e){return new qn(e)},getTweensOf:function(e,r){return St.getTweensOf(e,r)},getProperty:function(e,r,o,a){mn(e)&&(e=ir(e)[0]);var l=Ss(e||{}).get,u=o?WE:XE;return o==="native"&&(o=""),e&&(r?u((Ei[r]&&Ei[r].get||l)(e,r,o,a)):function(f,m,p){return u((Ei[f]&&Ei[f].get||l)(e,f,m,p))})},quickSetter:function(e,r,o){if(e=ir(e),e.length>1){var a=e.map(function(g){return di.quickSetter(g,r,o)}),l=a.length;return function(g){for(var v=l;v--;)a[v](g)}}e=e[0]||{};var u=Ei[r],f=Ss(e),m=f.harness&&(f.harness.aliases||{})[r]||r,p=u?function(g){var v=new u;Ll._pt=0,v.init(e,o?g+o:g,Ll,0,[e]),v.render(1,v),Ll._pt&&e1(1,Ll)}:f.set(e,m);return u?p:function(g){return p(e,m,o?g+o:g,f,1)}},quickTo:function(e,r,o){var a,l=di.to(e,Ni((a={},a[r]="+=0.1",a.paused=!0,a.stagger=0,a),o||{})),u=function(m,p,g){return l.resetTo(r,m,p,g)};return u.tween=l,u},isTweening:function(e){return St.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=As(e.ease,Ql.ease)),$S(Ql,e||{})},config:function(e){return $S(zi,e||{})},registerEffect:function(e){var r=e.name,o=e.effect,a=e.plugins,l=e.defaults,u=e.extendTimeline;(a||"").split(",").forEach(function(f){return f&&!Ei[f]&&!Oi[f]&&vd(r+" effect requires "+f+" plugin.")}),U0[r]=function(f,m,p){return o(ir(f),Ni(m||{},l),p)},u&&(qn.prototype[r]=function(f,m,p){return this.add(U0[r](f,Zr(m)?m:(p=m)&&{},this),p)})},registerEase:function(e,r){Fe[e]=As(r)},parseEase:function(e,r){return arguments.length?As(e,r):Fe},getById:function(e){return St.getById(e)},exportRoot:function(e,r){e===void 0&&(e={});var o=new qn(e),a,l;for(o.smoothChildTiming=si(e.smoothChildTiming),St.remove(o),o._dp=0,o._time=o._tTime=St._time,a=St._first;a;)l=a._next,(r||!(!a._dur&&a instanceof Wt&&a.vars.onComplete===a._targets[0]))&&Lr(o,a,a._start-a._delay),a=l;return Lr(St,o,0),o},context:function(e,r){return e?new SC(e,r):bt},matchMedia:function(e){return new EL(e)},matchMediaRefresh:function(){return Ts.forEach(function(e){var r=e.conditions,o,a;for(a in r)r[a]&&(r[a]=!1,o=1);o&&e.revert()})||_v()},addEventListener:function(e,r){var o=nm[e]||(nm[e]=[]);~o.indexOf(r)||o.push(r)},removeEventListener:function(e,r){var o=nm[e],a=o&&o.indexOf(r);a>=0&&o.splice(a,1)},utils:{wrap:oL,wrapYoyo:aL,distribute:nC,random:rC,snap:iC,normalize:rL,getUnit:Mn,clamp:eL,splitColor:cC,toArray:ir,selector:yv,mapRange:aC,pipe:nL,unitize:iL,interpolate:sL,shuffle:tC},install:HE,effects:U0,ticker:Di,updateRoot:qn.updateRoot,plugins:Ei,globalTimeline:St,core:{PropTween:ci,globals:YE,Tween:Wt,Timeline:qn,Animation:_d,getCache:Ss,_removeLinkedListItem:Zm,reverting:function(){return _n},context:function(e){return e&&bt&&(bt.data.push(e),e._ctx=bt),bt},suppressOverwrites:function(e){return Vy=e}}};li("to,from,fromTo,delayedCall,set,killTweensOf",function(n){return Am[n]=Wt[n]});Di.add(qn.updateRoot);Ll=Am.to({},{duration:0});var CL=function(e,r){for(var o=e._pt;o&&o.p!==r&&o.op!==r&&o.fp!==r;)o=o._next;return o},ML=function(e,r){var o=e._targets,a,l,u;for(a in r)for(l=o.length;l--;)u=e._ptLookup[l][a],u&&(u=u.d)&&(u._pt&&(u=CL(u,a)),u&&u.modifier&&u.modifier(r[a],e,o[l],a))},F0=function(e,r){return{name:e,headless:1,rawVars:1,init:function(a,l,u){u._onInit=function(f){var m,p;if(mn(l)&&(m={},li(l,function(g){return m[g]=1}),l=m),r){m={};for(p in l)m[p]=r(l[p]);l=m}ML(f,l)}}}},di=Am.registerPlugin({name:"attr",init:function(e,r,o,a,l){var u,f,m;this.tween=o;for(u in r)m=e.getAttribute(u)||"",f=this.add(e,"setAttribute",(m||0)+"",r[u],a,l,0,0,u),f.op=u,f.b=m,this._props.push(u)},render:function(e,r){for(var o=r._pt;o;)_n?o.set(o.t,o.p,o.b,o):o.r(e,o.d),o=o._next}},{name:"endArray",headless:1,init:function(e,r){for(var o=r.length;o--;)this.add(e,o,e[o]||0,r[o],0,0,0,0,0,1)}},F0("roundProps",bv),F0("modifiers"),F0("snap",iC))||Am;Wt.version=qn.version=di.version="3.13.0";FE=1;Hy()&&nc();Fe.Power0;Fe.Power1;Fe.Power2;Fe.Power3;Fe.Power4;Fe.Linear;Fe.Quad;Fe.Cubic;Fe.Quart;Fe.Quint;Fe.Strong;Fe.Elastic;Fe.Back;Fe.SteppedEase;Fe.Bounce;Fe.Sine;Fe.Expo;Fe.Circ;/*!
 * CSSPlugin 3.13.0
 * https://gsap.com
 *
 * Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var GS,va,Pl,t1,gs,IS,n1,DL=function(){return typeof window<"u"},Bo={},cs=180/Math.PI,Vl=Math.PI/180,yl=Math.atan2,qS=1e8,i1=/([A-Z])/g,kL=/(left|right|width|margin|padding|x)/i,RL=/[\s,\(]\S/,Ur={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Sv=function(e,r){return r.set(r.t,r.p,Math.round((r.s+r.c*e)*1e4)/1e4+r.u,r)},zL=function(e,r){return r.set(r.t,r.p,e===1?r.e:Math.round((r.s+r.c*e)*1e4)/1e4+r.u,r)},OL=function(e,r){return r.set(r.t,r.p,e?Math.round((r.s+r.c*e)*1e4)/1e4+r.u:r.b,r)},NL=function(e,r){var o=r.s+r.c*e;r.set(r.t,r.p,~~(o+(o<0?-.5:.5))+r.u,r)},jC=function(e,r){return r.set(r.t,r.p,e?r.e:r.b,r)},AC=function(e,r){return r.set(r.t,r.p,e!==1?r.b:r.e,r)},LL=function(e,r,o){return e.style[r]=o},UL=function(e,r,o){return e.style.setProperty(r,o)},BL=function(e,r,o){return e._gsap[r]=o},$L=function(e,r,o){return e._gsap.scaleX=e._gsap.scaleY=o},PL=function(e,r,o,a,l){var u=e._gsap;u.scaleX=u.scaleY=o,u.renderTransform(l,u)},VL=function(e,r,o,a,l){var u=e._gsap;u[r]=o,u.renderTransform(l,u)},At="transform",ui=At+"Origin",FL=function n(e,r){var o=this,a=this.target,l=a.style,u=a._gsap;if(e in Bo&&l){if(this.tfm=this.tfm||{},e!=="transform")e=Ur[e]||e,~e.indexOf(",")?e.split(",").forEach(function(f){return o.tfm[f]=Ao(a,f)}):this.tfm[e]=u.x?u[e]:Ao(a,e),e===ui&&(this.tfm.zOrigin=u.zOrigin);else return Ur.transform.split(",").forEach(function(f){return n.call(o,f,r)});if(this.props.indexOf(At)>=0)return;u.svg&&(this.svgo=a.getAttribute("data-svg-origin"),this.props.push(ui,r,"")),e=At}(l||r)&&this.props.push(e,r,l[e])},TC=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},HL=function(){var e=this.props,r=this.target,o=r.style,a=r._gsap,l,u;for(l=0;l<e.length;l+=3)e[l+1]?e[l+1]===2?r[e[l]](e[l+2]):r[e[l]]=e[l+2]:e[l+2]?o[e[l]]=e[l+2]:o.removeProperty(e[l].substr(0,2)==="--"?e[l]:e[l].replace(i1,"-$1").toLowerCase());if(this.tfm){for(u in this.tfm)a[u]=this.tfm[u];a.svg&&(a.renderTransform(),r.setAttribute("data-svg-origin",this.svgo||"")),l=n1(),(!l||!l.isStart)&&!o[At]&&(TC(o),a.zOrigin&&o[ui]&&(o[ui]+=" "+a.zOrigin+"px",a.zOrigin=0,a.renderTransform()),a.uncache=1)}},EC=function(e,r){var o={target:e,props:[],revert:HL,save:FL};return e._gsap||di.core.getCache(e),r&&e.style&&e.nodeType&&r.split(",").forEach(function(a){return o.save(a)}),o},CC,jv=function(e,r){var o=va.createElementNS?va.createElementNS((r||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):va.createElement(e);return o&&o.style?o:va.createElement(e)},rr=function n(e,r,o){var a=getComputedStyle(e);return a[r]||a.getPropertyValue(r.replace(i1,"-$1").toLowerCase())||a.getPropertyValue(r)||!o&&n(e,ic(r)||r,1)||""},XS="O,Moz,ms,Ms,Webkit".split(","),ic=function(e,r,o){var a=r||gs,l=a.style,u=5;if(e in l&&!o)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);u--&&!(XS[u]+e in l););return u<0?null:(u===3?"ms":u>=0?XS[u]:"")+e},Av=function(){DL()&&window.document&&(GS=window,va=GS.document,Pl=va.documentElement,gs=jv("div")||{style:{}},jv("div"),At=ic(At),ui=At+"Origin",gs.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",CC=!!ic("perspective"),n1=di.core.reverting,t1=1)},WS=function(e){var r=e.ownerSVGElement,o=jv("svg",r&&r.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),a=e.cloneNode(!0),l;a.style.display="block",o.appendChild(a),Pl.appendChild(o);try{l=a.getBBox()}catch{}return o.removeChild(a),Pl.removeChild(o),l},KS=function(e,r){for(var o=r.length;o--;)if(e.hasAttribute(r[o]))return e.getAttribute(r[o])},MC=function(e){var r,o;try{r=e.getBBox()}catch{r=WS(e),o=1}return r&&(r.width||r.height)||o||(r=WS(e)),r&&!r.width&&!r.x&&!r.y?{x:+KS(e,["x","cx","x1"])||0,y:+KS(e,["y","cy","y1"])||0,width:0,height:0}:r},DC=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&MC(e))},ks=function(e,r){if(r){var o=e.style,a;r in Bo&&r!==ui&&(r=At),o.removeProperty?(a=r.substr(0,2),(a==="ms"||r.substr(0,6)==="webkit")&&(r="-"+r),o.removeProperty(a==="--"?r:r.replace(i1,"-$1").toLowerCase())):o.removeAttribute(r)}},ya=function(e,r,o,a,l,u){var f=new ci(e._pt,r,o,0,1,u?AC:jC);return e._pt=f,f.b=a,f.e=l,e._props.push(o),f},ZS={deg:1,rad:1,turn:1},YL={grid:1,flex:1},Ma=function n(e,r,o,a){var l=parseFloat(o)||0,u=(o+"").trim().substr((l+"").length)||"px",f=gs.style,m=kL.test(r),p=e.tagName.toLowerCase()==="svg",g=(p?"client":"offset")+(m?"Width":"Height"),v=100,y=a==="px",b=a==="%",S,j,E,C;if(a===u||!l||ZS[a]||ZS[u])return l;if(u!=="px"&&!y&&(l=n(e,r,o,"px")),C=e.getCTM&&DC(e),(b||u==="%")&&(Bo[r]||~r.indexOf("adius")))return S=C?e.getBBox()[m?"width":"height"]:e[g],$t(b?l/S*v:l/100*S);if(f[m?"width":"height"]=v+(y?u:a),j=a!=="rem"&&~r.indexOf("adius")||a==="em"&&e.appendChild&&!p?e:e.parentNode,C&&(j=(e.ownerSVGElement||{}).parentNode),(!j||j===va||!j.appendChild)&&(j=va.body),E=j._gsap,E&&b&&E.width&&m&&E.time===Di.time&&!E.uncache)return $t(l/E.width*v);if(b&&(r==="height"||r==="width")){var M=e.style[r];e.style[r]=v+a,S=e[g],M?e.style[r]=M:ks(e,r)}else(b||u==="%")&&!YL[rr(j,"display")]&&(f.position=rr(e,"position")),j===e&&(f.position="static"),j.appendChild(gs),S=gs[g],j.removeChild(gs),f.position="absolute";return m&&b&&(E=Ss(j),E.time=Di.time,E.width=j[g]),$t(y?S*l/v:S&&l?v/S*l:0)},Ao=function(e,r,o,a){var l;return t1||Av(),r in Ur&&r!=="transform"&&(r=Ur[r],~r.indexOf(",")&&(r=r.split(",")[0])),Bo[r]&&r!=="transform"?(l=jd(e,a),l=r!=="transformOrigin"?l[r]:l.svg?l.origin:Em(rr(e,ui))+" "+l.zOrigin+"px"):(l=e.style[r],(!l||l==="auto"||a||~(l+"").indexOf("calc("))&&(l=Tm[r]&&Tm[r](e,r,o)||rr(e,r)||IE(e,r)||(r==="opacity"?1:0))),o&&!~(l+"").trim().indexOf(" ")?Ma(e,r,l,o)+o:l},GL=function(e,r,o,a){if(!o||o==="none"){var l=ic(r,e,1),u=l&&rr(e,l,1);u&&u!==o?(r=l,o=u):r==="borderColor"&&(o=rr(e,"borderTopColor"))}var f=new ci(this._pt,e.style,r,0,1,wC),m=0,p=0,g,v,y,b,S,j,E,C,M,D,R,k;if(f.b=o,f.e=a,o+="",a+="",a.substring(0,6)==="var(--"&&(a=rr(e,a.substring(4,a.indexOf(")")))),a==="auto"&&(j=e.style[r],e.style[r]=a,a=rr(e,r)||a,j?e.style[r]=j:ks(e,r)),g=[o,a],dC(g),o=g[0],a=g[1],y=o.match(Nl)||[],k=a.match(Nl)||[],k.length){for(;v=Nl.exec(a);)E=v[0],M=a.substring(m,v.index),S?S=(S+1)%5:(M.substr(-5)==="rgba("||M.substr(-5)==="hsla(")&&(S=1),E!==(j=y[p++]||"")&&(b=parseFloat(j)||0,R=j.substr((b+"").length),E.charAt(1)==="="&&(E=$l(b,E)+R),C=parseFloat(E),D=E.substr((C+"").length),m=Nl.lastIndex-D.length,D||(D=D||zi.units[r]||R,m===a.length&&(a+=D,f.e+=D)),R!==D&&(b=Ma(e,r,j,D)||0),f._pt={_next:f._pt,p:M||p===1?M:",",s:b,c:C-b,m:S&&S<4||r==="zIndex"?Math.round:0});f.c=m<a.length?a.substring(m,a.length):""}else f.r=r==="display"&&a==="none"?AC:jC;return PE.test(a)&&(f.e=0),this._pt=f,f},QS={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},IL=function(e){var r=e.split(" "),o=r[0],a=r[1]||"50%";return(o==="top"||o==="bottom"||a==="left"||a==="right")&&(e=o,o=a,a=e),r[0]=QS[o]||o,r[1]=QS[a]||a,r.join(" ")},qL=function(e,r){if(r.tween&&r.tween._time===r.tween._dur){var o=r.t,a=o.style,l=r.u,u=o._gsap,f,m,p;if(l==="all"||l===!0)a.cssText="",m=1;else for(l=l.split(","),p=l.length;--p>-1;)f=l[p],Bo[f]&&(m=1,f=f==="transformOrigin"?ui:At),ks(o,f);m&&(ks(o,At),u&&(u.svg&&o.removeAttribute("transform"),a.scale=a.rotate=a.translate="none",jd(o,1),u.uncache=1,TC(a)))}},Tm={clearProps:function(e,r,o,a,l){if(l.data!=="isFromStart"){var u=e._pt=new ci(e._pt,r,o,0,0,qL);return u.u=a,u.pr=-10,u.tween=l,e._props.push(o),1}}},Sd=[1,0,0,1,0,0],kC={},RC=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},JS=function(e){var r=rr(e,At);return RC(r)?Sd:r.substr(7).match($E).map($t)},r1=function(e,r){var o=e._gsap||Ss(e),a=e.style,l=JS(e),u,f,m,p;return o.svg&&e.getAttribute("transform")?(m=e.transform.baseVal.consolidate().matrix,l=[m.a,m.b,m.c,m.d,m.e,m.f],l.join(",")==="1,0,0,1,0,0"?Sd:l):(l===Sd&&!e.offsetParent&&e!==Pl&&!o.svg&&(m=a.display,a.display="block",u=e.parentNode,(!u||!e.offsetParent&&!e.getBoundingClientRect().width)&&(p=1,f=e.nextElementSibling,Pl.appendChild(e)),l=JS(e),m?a.display=m:ks(e,"display"),p&&(f?u.insertBefore(e,f):u?u.appendChild(e):Pl.removeChild(e))),r&&l.length>6?[l[0],l[1],l[4],l[5],l[12],l[13]]:l)},Tv=function(e,r,o,a,l,u){var f=e._gsap,m=l||r1(e,!0),p=f.xOrigin||0,g=f.yOrigin||0,v=f.xOffset||0,y=f.yOffset||0,b=m[0],S=m[1],j=m[2],E=m[3],C=m[4],M=m[5],D=r.split(" "),R=parseFloat(D[0])||0,k=parseFloat(D[1])||0,N,O,U,P;o?m!==Sd&&(O=b*E-S*j)&&(U=R*(E/O)+k*(-j/O)+(j*M-E*C)/O,P=R*(-S/O)+k*(b/O)-(b*M-S*C)/O,R=U,k=P):(N=MC(e),R=N.x+(~D[0].indexOf("%")?R/100*N.width:R),k=N.y+(~(D[1]||D[0]).indexOf("%")?k/100*N.height:k)),a||a!==!1&&f.smooth?(C=R-p,M=k-g,f.xOffset=v+(C*b+M*j)-C,f.yOffset=y+(C*S+M*E)-M):f.xOffset=f.yOffset=0,f.xOrigin=R,f.yOrigin=k,f.smooth=!!a,f.origin=r,f.originIsAbsolute=!!o,e.style[ui]="0px 0px",u&&(ya(u,f,"xOrigin",p,R),ya(u,f,"yOrigin",g,k),ya(u,f,"xOffset",v,f.xOffset),ya(u,f,"yOffset",y,f.yOffset)),e.setAttribute("data-svg-origin",R+" "+k)},jd=function(e,r){var o=e._gsap||new pC(e);if("x"in o&&!r&&!o.uncache)return o;var a=e.style,l=o.scaleX<0,u="px",f="deg",m=getComputedStyle(e),p=rr(e,ui)||"0",g,v,y,b,S,j,E,C,M,D,R,k,N,O,U,P,Z,W,Y,oe,ie,le,V,I,te,se,A,X,ne,re,ce,ge;return g=v=y=j=E=C=M=D=R=0,b=S=1,o.svg=!!(e.getCTM&&DC(e)),m.translate&&((m.translate!=="none"||m.scale!=="none"||m.rotate!=="none")&&(a[At]=(m.translate!=="none"?"translate3d("+(m.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(m.rotate!=="none"?"rotate("+m.rotate+") ":"")+(m.scale!=="none"?"scale("+m.scale.split(" ").join(",")+") ":"")+(m[At]!=="none"?m[At]:"")),a.scale=a.rotate=a.translate="none"),O=r1(e,o.svg),o.svg&&(o.uncache?(te=e.getBBox(),p=o.xOrigin-te.x+"px "+(o.yOrigin-te.y)+"px",I=""):I=!r&&e.getAttribute("data-svg-origin"),Tv(e,I||p,!!I||o.originIsAbsolute,o.smooth!==!1,O)),k=o.xOrigin||0,N=o.yOrigin||0,O!==Sd&&(W=O[0],Y=O[1],oe=O[2],ie=O[3],g=le=O[4],v=V=O[5],O.length===6?(b=Math.sqrt(W*W+Y*Y),S=Math.sqrt(ie*ie+oe*oe),j=W||Y?yl(Y,W)*cs:0,M=oe||ie?yl(oe,ie)*cs+j:0,M&&(S*=Math.abs(Math.cos(M*Vl))),o.svg&&(g-=k-(k*W+N*oe),v-=N-(k*Y+N*ie))):(ge=O[6],re=O[7],A=O[8],X=O[9],ne=O[10],ce=O[11],g=O[12],v=O[13],y=O[14],U=yl(ge,ne),E=U*cs,U&&(P=Math.cos(-U),Z=Math.sin(-U),I=le*P+A*Z,te=V*P+X*Z,se=ge*P+ne*Z,A=le*-Z+A*P,X=V*-Z+X*P,ne=ge*-Z+ne*P,ce=re*-Z+ce*P,le=I,V=te,ge=se),U=yl(-oe,ne),C=U*cs,U&&(P=Math.cos(-U),Z=Math.sin(-U),I=W*P-A*Z,te=Y*P-X*Z,se=oe*P-ne*Z,ce=ie*Z+ce*P,W=I,Y=te,oe=se),U=yl(Y,W),j=U*cs,U&&(P=Math.cos(U),Z=Math.sin(U),I=W*P+Y*Z,te=le*P+V*Z,Y=Y*P-W*Z,V=V*P-le*Z,W=I,le=te),E&&Math.abs(E)+Math.abs(j)>359.9&&(E=j=0,C=180-C),b=$t(Math.sqrt(W*W+Y*Y+oe*oe)),S=$t(Math.sqrt(V*V+ge*ge)),U=yl(le,V),M=Math.abs(U)>2e-4?U*cs:0,R=ce?1/(ce<0?-ce:ce):0),o.svg&&(I=e.getAttribute("transform"),o.forceCSS=e.setAttribute("transform","")||!RC(rr(e,At)),I&&e.setAttribute("transform",I))),Math.abs(M)>90&&Math.abs(M)<270&&(l?(b*=-1,M+=j<=0?180:-180,j+=j<=0?180:-180):(S*=-1,M+=M<=0?180:-180)),r=r||o.uncache,o.x=g-((o.xPercent=g&&(!r&&o.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-g)?-50:0)))?e.offsetWidth*o.xPercent/100:0)+u,o.y=v-((o.yPercent=v&&(!r&&o.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-v)?-50:0)))?e.offsetHeight*o.yPercent/100:0)+u,o.z=y+u,o.scaleX=$t(b),o.scaleY=$t(S),o.rotation=$t(j)+f,o.rotationX=$t(E)+f,o.rotationY=$t(C)+f,o.skewX=M+f,o.skewY=D+f,o.transformPerspective=R+u,(o.zOrigin=parseFloat(p.split(" ")[2])||!r&&o.zOrigin||0)&&(a[ui]=Em(p)),o.xOffset=o.yOffset=0,o.force3D=zi.force3D,o.renderTransform=o.svg?WL:CC?zC:XL,o.uncache=0,o},Em=function(e){return(e=e.split(" "))[0]+" "+e[1]},H0=function(e,r,o){var a=Mn(r);return $t(parseFloat(r)+parseFloat(Ma(e,"x",o+"px",a)))+a},XL=function(e,r){r.z="0px",r.rotationY=r.rotationX="0deg",r.force3D=0,zC(e,r)},ts="0deg",mu="0px",ns=") ",zC=function(e,r){var o=r||this,a=o.xPercent,l=o.yPercent,u=o.x,f=o.y,m=o.z,p=o.rotation,g=o.rotationY,v=o.rotationX,y=o.skewX,b=o.skewY,S=o.scaleX,j=o.scaleY,E=o.transformPerspective,C=o.force3D,M=o.target,D=o.zOrigin,R="",k=C==="auto"&&e&&e!==1||C===!0;if(D&&(v!==ts||g!==ts)){var N=parseFloat(g)*Vl,O=Math.sin(N),U=Math.cos(N),P;N=parseFloat(v)*Vl,P=Math.cos(N),u=H0(M,u,O*P*-D),f=H0(M,f,-Math.sin(N)*-D),m=H0(M,m,U*P*-D+D)}E!==mu&&(R+="perspective("+E+ns),(a||l)&&(R+="translate("+a+"%, "+l+"%) "),(k||u!==mu||f!==mu||m!==mu)&&(R+=m!==mu||k?"translate3d("+u+", "+f+", "+m+") ":"translate("+u+", "+f+ns),p!==ts&&(R+="rotate("+p+ns),g!==ts&&(R+="rotateY("+g+ns),v!==ts&&(R+="rotateX("+v+ns),(y!==ts||b!==ts)&&(R+="skew("+y+", "+b+ns),(S!==1||j!==1)&&(R+="scale("+S+", "+j+ns),M.style[At]=R||"translate(0, 0)"},WL=function(e,r){var o=r||this,a=o.xPercent,l=o.yPercent,u=o.x,f=o.y,m=o.rotation,p=o.skewX,g=o.skewY,v=o.scaleX,y=o.scaleY,b=o.target,S=o.xOrigin,j=o.yOrigin,E=o.xOffset,C=o.yOffset,M=o.forceCSS,D=parseFloat(u),R=parseFloat(f),k,N,O,U,P;m=parseFloat(m),p=parseFloat(p),g=parseFloat(g),g&&(g=parseFloat(g),p+=g,m+=g),m||p?(m*=Vl,p*=Vl,k=Math.cos(m)*v,N=Math.sin(m)*v,O=Math.sin(m-p)*-y,U=Math.cos(m-p)*y,p&&(g*=Vl,P=Math.tan(p-g),P=Math.sqrt(1+P*P),O*=P,U*=P,g&&(P=Math.tan(g),P=Math.sqrt(1+P*P),k*=P,N*=P)),k=$t(k),N=$t(N),O=$t(O),U=$t(U)):(k=v,U=y,N=O=0),(D&&!~(u+"").indexOf("px")||R&&!~(f+"").indexOf("px"))&&(D=Ma(b,"x",u,"px"),R=Ma(b,"y",f,"px")),(S||j||E||C)&&(D=$t(D+S-(S*k+j*O)+E),R=$t(R+j-(S*N+j*U)+C)),(a||l)&&(P=b.getBBox(),D=$t(D+a/100*P.width),R=$t(R+l/100*P.height)),P="matrix("+k+","+N+","+O+","+U+","+D+","+R+")",b.setAttribute("transform",P),M&&(b.style[At]=P)},KL=function(e,r,o,a,l){var u=360,f=mn(l),m=parseFloat(l)*(f&&~l.indexOf("rad")?cs:1),p=m-a,g=a+p+"deg",v,y;return f&&(v=l.split("_")[1],v==="short"&&(p%=u,p!==p%(u/2)&&(p+=p<0?u:-360)),v==="cw"&&p<0?p=(p+u*qS)%u-~~(p/u)*u:v==="ccw"&&p>0&&(p=(p-u*qS)%u-~~(p/u)*u)),e._pt=y=new ci(e._pt,r,o,a,p,zL),y.e=g,y.u="deg",e._props.push(o),y},ej=function(e,r){for(var o in r)e[o]=r[o];return e},ZL=function(e,r,o){var a=ej({},o._gsap),l="perspective,force3D,transformOrigin,svgOrigin",u=o.style,f,m,p,g,v,y,b,S;a.svg?(p=o.getAttribute("transform"),o.setAttribute("transform",""),u[At]=r,f=jd(o,1),ks(o,At),o.setAttribute("transform",p)):(p=getComputedStyle(o)[At],u[At]=r,f=jd(o,1),u[At]=p);for(m in Bo)p=a[m],g=f[m],p!==g&&l.indexOf(m)<0&&(b=Mn(p),S=Mn(g),v=b!==S?Ma(o,m,p,S):parseFloat(p),y=parseFloat(g),e._pt=new ci(e._pt,f,m,v,y-v,Sv),e._pt.u=S||0,e._props.push(m));ej(f,a)};li("padding,margin,Width,Radius",function(n,e){var r="Top",o="Right",a="Bottom",l="Left",u=(e<3?[r,o,a,l]:[r+l,r+o,a+o,a+l]).map(function(f){return e<2?n+f:"border"+f+n});Tm[e>1?"border"+n:n]=function(f,m,p,g,v){var y,b;if(arguments.length<4)return y=u.map(function(S){return Ao(f,S,p)}),b=y.join(" "),b.split(y[0]).length===5?y[0]:b;y=(g+"").split(" "),b={},u.forEach(function(S,j){return b[S]=y[j]=y[j]||y[(j-1)/2|0]}),f.init(m,b,v)}});var OC={name:"css",register:Av,targetTest:function(e){return e.style&&e.nodeType},init:function(e,r,o,a,l){var u=this._props,f=e.style,m=o.vars.startAt,p,g,v,y,b,S,j,E,C,M,D,R,k,N,O,U;t1||Av(),this.styles=this.styles||EC(e),U=this.styles.props,this.tween=o;for(j in r)if(j!=="autoRound"&&(g=r[j],!(Ei[j]&&gC(j,r,o,a,e,l)))){if(b=typeof g,S=Tm[j],b==="function"&&(g=g.call(o,a,e,l),b=typeof g),b==="string"&&~g.indexOf("random(")&&(g=bd(g)),S)S(this,e,j,g,o)&&(O=1);else if(j.substr(0,2)==="--")p=(getComputedStyle(e).getPropertyValue(j)+"").trim(),g+="",ja.lastIndex=0,ja.test(p)||(E=Mn(p),C=Mn(g)),C?E!==C&&(p=Ma(e,j,p,C)+C):E&&(g+=E),this.add(f,"setProperty",p,g,a,l,0,0,j),u.push(j),U.push(j,0,f[j]);else if(b!=="undefined"){if(m&&j in m?(p=typeof m[j]=="function"?m[j].call(o,a,e,l):m[j],mn(p)&&~p.indexOf("random(")&&(p=bd(p)),Mn(p+"")||p==="auto"||(p+=zi.units[j]||Mn(Ao(e,j))||""),(p+"").charAt(1)==="="&&(p=Ao(e,j))):p=Ao(e,j),y=parseFloat(p),M=b==="string"&&g.charAt(1)==="="&&g.substr(0,2),M&&(g=g.substr(2)),v=parseFloat(g),j in Ur&&(j==="autoAlpha"&&(y===1&&Ao(e,"visibility")==="hidden"&&v&&(y=0),U.push("visibility",0,f.visibility),ya(this,f,"visibility",y?"inherit":"hidden",v?"inherit":"hidden",!v)),j!=="scale"&&j!=="transform"&&(j=Ur[j],~j.indexOf(",")&&(j=j.split(",")[0]))),D=j in Bo,D){if(this.styles.save(j),b==="string"&&g.substring(0,6)==="var(--"&&(g=rr(e,g.substring(4,g.indexOf(")"))),v=parseFloat(g)),R||(k=e._gsap,k.renderTransform&&!r.parseTransform||jd(e,r.parseTransform),N=r.smoothOrigin!==!1&&k.smooth,R=this._pt=new ci(this._pt,f,At,0,1,k.renderTransform,k,0,-1),R.dep=1),j==="scale")this._pt=new ci(this._pt,k,"scaleY",k.scaleY,(M?$l(k.scaleY,M+v):v)-k.scaleY||0,Sv),this._pt.u=0,u.push("scaleY",j),j+="X";else if(j==="transformOrigin"){U.push(ui,0,f[ui]),g=IL(g),k.svg?Tv(e,g,0,N,0,this):(C=parseFloat(g.split(" ")[2])||0,C!==k.zOrigin&&ya(this,k,"zOrigin",k.zOrigin,C),ya(this,f,j,Em(p),Em(g)));continue}else if(j==="svgOrigin"){Tv(e,g,1,N,0,this);continue}else if(j in kC){KL(this,k,j,y,M?$l(y,M+g):g);continue}else if(j==="smoothOrigin"){ya(this,k,"smooth",k.smooth,g);continue}else if(j==="force3D"){k[j]=g;continue}else if(j==="transform"){ZL(this,g,e);continue}}else j in f||(j=ic(j)||j);if(D||(v||v===0)&&(y||y===0)&&!RL.test(g)&&j in f)E=(p+"").substr((y+"").length),v||(v=0),C=Mn(g)||(j in zi.units?zi.units[j]:E),E!==C&&(y=Ma(e,j,p,C)),this._pt=new ci(this._pt,D?k:f,j,y,(M?$l(y,M+v):v)-y,!D&&(C==="px"||j==="zIndex")&&r.autoRound!==!1?NL:Sv),this._pt.u=C||0,E!==C&&C!=="%"&&(this._pt.b=p,this._pt.r=OL);else if(j in f)GL.call(this,e,j,p,M?M+g:g);else if(j in e)this.add(e,j,p||e[j],M?M+g:g,a,l);else if(j!=="parseTransform"){Gy(j,g);continue}D||(j in f?U.push(j,0,f[j]):typeof e[j]=="function"?U.push(j,2,e[j]()):U.push(j,1,p||e[j])),u.push(j)}}O&&_C(this)},render:function(e,r){if(r.tween._time||!n1())for(var o=r._pt;o;)o.r(e,o.d),o=o._next;else r.styles.revert()},get:Ao,aliases:Ur,getSetter:function(e,r,o){var a=Ur[r];return a&&a.indexOf(",")<0&&(r=a),r in Bo&&r!==ui&&(e._gsap.x||Ao(e,"x"))?o&&IS===o?r==="scale"?$L:BL:(IS=o||{})&&(r==="scale"?PL:VL):e.style&&!Fy(e.style[r])?LL:~r.indexOf("-")?UL:Jy(e,r)},core:{_removeProperty:ks,_getMatrix:r1}};di.utils.checkPrefix=ic;di.core.getStyleSaver=EC;(function(n,e,r,o){var a=li(n+","+e+","+r,function(l){Bo[l]=1});li(e,function(l){zi.units[l]="deg",kC[l]=1}),Ur[a[13]]=n+","+e,li(o,function(l){var u=l.split(":");Ur[u[1]]=a[u[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");li("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(n){zi.units[n]="px"});di.registerPlugin(OC);var Cm=di.registerPlugin(OC)||di;Cm.core.Tween;function QL(n,e){for(var r=0;r<e.length;r++){var o=e[r];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(n,o.key,o)}}function JL(n,e,r){return e&&QL(n.prototype,e),n}/*!
 * Observer 3.13.0
 * https://gsap.com
 *
 * @license Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var wn,im,ki,ba,wa,Fl,NC,us,Ju,LC,Eo,yr,UC,BC=function(){return wn||typeof window<"u"&&(wn=window.gsap)&&wn.registerPlugin&&wn},$C=1,Ul=[],Ne=[],Yr=[],ed=Date.now,Ev=function(e,r){return r},e7=function(){var e=Ju.core,r=e.bridge||{},o=e._scrollers,a=e._proxies;o.push.apply(o,Ne),a.push.apply(a,Yr),Ne=o,Yr=a,Ev=function(u,f){return r[u](f)}},Aa=function(e,r){return~Yr.indexOf(e)&&Yr[Yr.indexOf(e)+1][r]},td=function(e){return!!~LC.indexOf(e)},Fn=function(e,r,o,a,l){return e.addEventListener(r,o,{passive:a!==!1,capture:!!l})},Pn=function(e,r,o,a){return e.removeEventListener(r,o,!!a)},ih="scrollLeft",rh="scrollTop",Cv=function(){return Eo&&Eo.isPressed||Ne.cache++},Mm=function(e,r){var o=function a(l){if(l||l===0){$C&&(ki.history.scrollRestoration="manual");var u=Eo&&Eo.isPressed;l=a.v=Math.round(l)||(Eo&&Eo.iOS?1:0),e(l),a.cacheID=Ne.cache,u&&Ev("ss",l)}else(r||Ne.cache!==a.cacheID||Ev("ref"))&&(a.cacheID=Ne.cache,a.v=e());return a.v+a.offset};return o.offset=0,e&&o},Xn={s:ih,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Mm(function(n){return arguments.length?ki.scrollTo(n,nn.sc()):ki.pageXOffset||ba[ih]||wa[ih]||Fl[ih]||0})},nn={s:rh,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Xn,sc:Mm(function(n){return arguments.length?ki.scrollTo(Xn.sc(),n):ki.pageYOffset||ba[rh]||wa[rh]||Fl[rh]||0})},oi=function(e,r){return(r&&r._ctx&&r._ctx.selector||wn.utils.toArray)(e)[0]||(typeof e=="string"&&wn.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},t7=function(e,r){for(var o=r.length;o--;)if(r[o]===e||r[o].contains(e))return!0;return!1},Da=function(e,r){var o=r.s,a=r.sc;td(e)&&(e=ba.scrollingElement||wa);var l=Ne.indexOf(e),u=a===nn.sc?1:2;!~l&&(l=Ne.push(e)-1),Ne[l+u]||Fn(e,"scroll",Cv);var f=Ne[l+u],m=f||(Ne[l+u]=Mm(Aa(e,o),!0)||(td(e)?a:Mm(function(p){return arguments.length?e[o]=p:e[o]})));return m.target=e,f||(m.smooth=wn.getProperty(e,"scrollBehavior")==="smooth"),m},Mv=function(e,r,o){var a=e,l=e,u=ed(),f=u,m=r||50,p=Math.max(500,m*3),g=function(S,j){var E=ed();j||E-u>m?(l=a,a=S,f=u,u=E):o?a+=S:a=l+(S-l)/(E-f)*(u-f)},v=function(){l=a=o?0:a,f=u=0},y=function(S){var j=f,E=l,C=ed();return(S||S===0)&&S!==a&&g(S),u===f||C-f>p?0:(a+(o?E:-E))/((o?C:u)-j)*1e3};return{update:g,reset:v,getVelocity:y}},pu=function(e,r){return r&&!e._gsapAllow&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},tj=function(e){var r=Math.max.apply(Math,e),o=Math.min.apply(Math,e);return Math.abs(r)>=Math.abs(o)?r:o},PC=function(){Ju=wn.core.globals().ScrollTrigger,Ju&&Ju.core&&e7()},VC=function(e){return wn=e||BC(),!im&&wn&&typeof document<"u"&&document.body&&(ki=window,ba=document,wa=ba.documentElement,Fl=ba.body,LC=[ki,ba,wa,Fl],wn.utils.clamp,UC=wn.core.context||function(){},us="onpointerenter"in Fl?"pointer":"mouse",NC=Pt.isTouch=ki.matchMedia&&ki.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in ki||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,yr=Pt.eventTypes=("ontouchstart"in wa?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in wa?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return $C=0},500),PC(),im=1),im};Xn.op=nn;Ne.cache=0;var Pt=function(){function n(r){this.init(r)}var e=n.prototype;return e.init=function(o){im||VC(wn)||console.warn("Please gsap.registerPlugin(Observer)"),Ju||PC();var a=o.tolerance,l=o.dragMinimum,u=o.type,f=o.target,m=o.lineHeight,p=o.debounce,g=o.preventDefault,v=o.onStop,y=o.onStopDelay,b=o.ignore,S=o.wheelSpeed,j=o.event,E=o.onDragStart,C=o.onDragEnd,M=o.onDrag,D=o.onPress,R=o.onRelease,k=o.onRight,N=o.onLeft,O=o.onUp,U=o.onDown,P=o.onChangeX,Z=o.onChangeY,W=o.onChange,Y=o.onToggleX,oe=o.onToggleY,ie=o.onHover,le=o.onHoverEnd,V=o.onMove,I=o.ignoreCheck,te=o.isNormalizer,se=o.onGestureStart,A=o.onGestureEnd,X=o.onWheel,ne=o.onEnable,re=o.onDisable,ce=o.onClick,ge=o.scrollSpeed,ue=o.capture,De=o.allowClicks,je=o.lockAxis,Ge=o.onLockAxis;this.target=f=oi(f)||wa,this.vars=o,b&&(b=wn.utils.toArray(b)),a=a||1e-9,l=l||0,S=S||1,ge=ge||1,u=u||"wheel,touch,pointer",p=p!==!1,m||(m=parseFloat(ki.getComputedStyle(Fl).lineHeight)||22);var Sn,ft,rt,Ue,ht,jn,On,K=this,Nn=0,Ui=0,dr=o.passive||!g&&o.passive!==!1,ot=Da(f,Xn),fr=Da(f,nn),hr=ot(),to=fr(),Vt=~u.indexOf("touch")&&!~u.indexOf("pointer")&&yr[0]==="pointerdown",Kn=td(f),Ve=f.ownerDocument||ba,Ft=[0,0,0],lt=[0,0,0],mr=0,La=function(){return mr=ed()},Et=function(xe,Ce){return(K.event=xe)&&b&&t7(xe.target,b)||Ce&&Vt&&xe.pointerType!=="touch"||I&&I(xe,Ce)},no=function(){K._vx.reset(),K._vy.reset(),ft.pause(),v&&v(K)},Zn=function(){var xe=K.deltaX=tj(Ft),Ce=K.deltaY=tj(lt),ae=Math.abs(xe)>=a,me=Math.abs(Ce)>=a;W&&(ae||me)&&W(K,xe,Ce,Ft,lt),ae&&(k&&K.deltaX>0&&k(K),N&&K.deltaX<0&&N(K),P&&P(K),Y&&K.deltaX<0!=Nn<0&&Y(K),Nn=K.deltaX,Ft[0]=Ft[1]=Ft[2]=0),me&&(U&&K.deltaY>0&&U(K),O&&K.deltaY<0&&O(K),Z&&Z(K),oe&&K.deltaY<0!=Ui<0&&oe(K),Ui=K.deltaY,lt[0]=lt[1]=lt[2]=0),(Ue||rt)&&(V&&V(K),rt&&(E&&rt===1&&E(K),M&&M(K),rt=0),Ue=!1),jn&&!(jn=!1)&&Ge&&Ge(K),ht&&(X(K),ht=!1),Sn=0},Qn=function(xe,Ce,ae){Ft[ae]+=xe,lt[ae]+=Ce,K._vx.update(xe),K._vy.update(Ce),p?Sn||(Sn=requestAnimationFrame(Zn)):Zn()},pr=function(xe,Ce){je&&!On&&(K.axis=On=Math.abs(xe)>Math.abs(Ce)?"x":"y",jn=!0),On!=="y"&&(Ft[2]+=xe,K._vx.update(xe,!0)),On!=="x"&&(lt[2]+=Ce,K._vy.update(Ce,!0)),p?Sn||(Sn=requestAnimationFrame(Zn)):Zn()},Jn=function(xe){if(!Et(xe,1)){xe=pu(xe,g);var Ce=xe.clientX,ae=xe.clientY,me=Ce-K.x,he=ae-K.y,Se=K.isDragging;K.x=Ce,K.y=ae,(Se||(me||he)&&(Math.abs(K.startX-Ce)>=l||Math.abs(K.startY-ae)>=l))&&(rt=Se?2:1,Se||(K.isDragging=!0),pr(me,he))}},io=K.onPress=function(Ae){Et(Ae,1)||Ae&&Ae.button||(K.axis=On=null,ft.pause(),K.isPressed=!0,Ae=pu(Ae),Nn=Ui=0,K.startX=K.x=Ae.clientX,K.startY=K.y=Ae.clientY,K._vx.reset(),K._vy.reset(),Fn(te?f:Ve,yr[1],Jn,dr,!0),K.deltaX=K.deltaY=0,D&&D(K))},Ee=K.onRelease=function(Ae){if(!Et(Ae,1)){Pn(te?f:Ve,yr[1],Jn,!0);var xe=!isNaN(K.y-K.startY),Ce=K.isDragging,ae=Ce&&(Math.abs(K.x-K.startX)>3||Math.abs(K.y-K.startY)>3),me=pu(Ae);!ae&&xe&&(K._vx.reset(),K._vy.reset(),g&&De&&wn.delayedCall(.08,function(){if(ed()-mr>300&&!Ae.defaultPrevented){if(Ae.target.click)Ae.target.click();else if(Ve.createEvent){var he=Ve.createEvent("MouseEvents");he.initMouseEvent("click",!0,!0,ki,1,me.screenX,me.screenY,me.clientX,me.clientY,!1,!1,!1,!1,0,null),Ae.target.dispatchEvent(he)}}})),K.isDragging=K.isGesturing=K.isPressed=!1,v&&Ce&&!te&&ft.restart(!0),rt&&Zn(),C&&Ce&&C(K),R&&R(K,ae)}},Ar=function(xe){return xe.touches&&xe.touches.length>1&&(K.isGesturing=!0)&&se(xe,K.isDragging)},Ln=function(){return(K.isGesturing=!1)||A(K)},pn=function(xe){if(!Et(xe)){var Ce=ot(),ae=fr();Qn((Ce-hr)*ge,(ae-to)*ge,1),hr=Ce,to=ae,v&&ft.restart(!0)}},fi=function(xe){if(!Et(xe)){xe=pu(xe,g),X&&(ht=!0);var Ce=(xe.deltaMode===1?m:xe.deltaMode===2?ki.innerHeight:1)*S;Qn(xe.deltaX*Ce,xe.deltaY*Ce,0),v&&!te&&ft.restart(!0)}},Tr=function(xe){if(!Et(xe)){var Ce=xe.clientX,ae=xe.clientY,me=Ce-K.x,he=ae-K.y;K.x=Ce,K.y=ae,Ue=!0,v&&ft.restart(!0),(me||he)&&pr(me,he)}},ro=function(xe){K.event=xe,ie(K)},hi=function(xe){K.event=xe,le(K)},oo=function(xe){return Et(xe)||pu(xe,g)&&ce(K)};ft=K._dc=wn.delayedCall(y||.25,no).pause(),K.deltaX=K.deltaY=0,K._vx=Mv(0,50,!0),K._vy=Mv(0,50,!0),K.scrollX=ot,K.scrollY=fr,K.isDragging=K.isGesturing=K.isPressed=!1,UC(this),K.enable=function(Ae){return K.isEnabled||(Fn(Kn?Ve:f,"scroll",Cv),u.indexOf("scroll")>=0&&Fn(Kn?Ve:f,"scroll",pn,dr,ue),u.indexOf("wheel")>=0&&Fn(f,"wheel",fi,dr,ue),(u.indexOf("touch")>=0&&NC||u.indexOf("pointer")>=0)&&(Fn(f,yr[0],io,dr,ue),Fn(Ve,yr[2],Ee),Fn(Ve,yr[3],Ee),De&&Fn(f,"click",La,!0,!0),ce&&Fn(f,"click",oo),se&&Fn(Ve,"gesturestart",Ar),A&&Fn(Ve,"gestureend",Ln),ie&&Fn(f,us+"enter",ro),le&&Fn(f,us+"leave",hi),V&&Fn(f,us+"move",Tr)),K.isEnabled=!0,K.isDragging=K.isGesturing=K.isPressed=Ue=rt=!1,K._vx.reset(),K._vy.reset(),hr=ot(),to=fr(),Ae&&Ae.type&&io(Ae),ne&&ne(K)),K},K.disable=function(){K.isEnabled&&(Ul.filter(function(Ae){return Ae!==K&&td(Ae.target)}).length||Pn(Kn?Ve:f,"scroll",Cv),K.isPressed&&(K._vx.reset(),K._vy.reset(),Pn(te?f:Ve,yr[1],Jn,!0)),Pn(Kn?Ve:f,"scroll",pn,ue),Pn(f,"wheel",fi,ue),Pn(f,yr[0],io,ue),Pn(Ve,yr[2],Ee),Pn(Ve,yr[3],Ee),Pn(f,"click",La,!0),Pn(f,"click",oo),Pn(Ve,"gesturestart",Ar),Pn(Ve,"gestureend",Ln),Pn(f,us+"enter",ro),Pn(f,us+"leave",hi),Pn(f,us+"move",Tr),K.isEnabled=K.isPressed=K.isDragging=!1,re&&re(K))},K.kill=K.revert=function(){K.disable();var Ae=Ul.indexOf(K);Ae>=0&&Ul.splice(Ae,1),Eo===K&&(Eo=0)},Ul.push(K),te&&td(f)&&(Eo=K),K.enable(j)},JL(n,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),n}();Pt.version="3.13.0";Pt.create=function(n){return new Pt(n)};Pt.register=VC;Pt.getAll=function(){return Ul.slice()};Pt.getById=function(n){return Ul.filter(function(e){return e.vars.id===n})[0]};BC()&&wn.registerPlugin(Pt);/*!
 * ScrollTrigger 3.13.0
 * https://gsap.com
 *
 * @license Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var de,Tl,Oe,dt,Ci,Qe,o1,Dm,Ad,nd,Lu,oh,En,ep,Dv,Yn,nj,ij,El,FC,Y0,HC,Hn,kv,YC,GC,ga,Rv,a1,Hl,s1,km,zv,G0,ah=1,Cn=Date.now,I0=Cn(),ar=0,Uu=0,rj=function(e,r,o){var a=Ti(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return o["_"+r+"Clamp"]=a,a?e.substr(6,e.length-7):e},oj=function(e,r){return r&&(!Ti(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},n7=function n(){return Uu&&requestAnimationFrame(n)},aj=function(){return ep=1},sj=function(){return ep=0},Or=function(e){return e},Bu=function(e){return Math.round(e*1e5)/1e5||0},IC=function(){return typeof window<"u"},qC=function(){return de||IC()&&(de=window.gsap)&&de.registerPlugin&&de},Rs=function(e){return!!~o1.indexOf(e)},XC=function(e){return(e==="Height"?s1:Oe["inner"+e])||Ci["client"+e]||Qe["client"+e]},WC=function(e){return Aa(e,"getBoundingClientRect")||(Rs(e)?function(){return lm.width=Oe.innerWidth,lm.height=s1,lm}:function(){return To(e)})},i7=function(e,r,o){var a=o.d,l=o.d2,u=o.a;return(u=Aa(e,"getBoundingClientRect"))?function(){return u()[a]}:function(){return(r?XC(l):e["client"+l])||0}},r7=function(e,r){return!r||~Yr.indexOf(e)?WC(e):function(){return lm}},Br=function(e,r){var o=r.s,a=r.d2,l=r.d,u=r.a;return Math.max(0,(o="scroll"+a)&&(u=Aa(e,o))?u()-WC(e)()[l]:Rs(e)?(Ci[o]||Qe[o])-XC(a):e[o]-e["offset"+a])},sh=function(e,r){for(var o=0;o<El.length;o+=3)(!r||~r.indexOf(El[o+1]))&&e(El[o],El[o+1],El[o+2])},Ti=function(e){return typeof e=="string"},Dn=function(e){return typeof e=="function"},$u=function(e){return typeof e=="number"},ds=function(e){return typeof e=="object"},gu=function(e,r,o){return e&&e.progress(r?0:1)&&o&&e.pause()},q0=function(e,r){if(e.enabled){var o=e._ctx?e._ctx.add(function(){return r(e)}):r(e);o&&o.totalTime&&(e.callbackAnimation=o)}},bl=Math.abs,KC="left",ZC="top",l1="right",c1="bottom",Es="width",Cs="height",id="Right",rd="Left",od="Top",ad="Bottom",qt="padding",er="margin",rc="Width",u1="Height",tn="px",tr=function(e){return Oe.getComputedStyle(e)},o7=function(e){var r=tr(e).position;e.style.position=r==="absolute"||r==="fixed"?r:"relative"},lj=function(e,r){for(var o in r)o in e||(e[o]=r[o]);return e},To=function(e,r){var o=r&&tr(e)[Dv]!=="matrix(1, 0, 0, 1, 0, 0)"&&de.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),a=e.getBoundingClientRect();return o&&o.progress(0).kill(),a},Rm=function(e,r){var o=r.d2;return e["offset"+o]||e["client"+o]||0},QC=function(e){var r=[],o=e.labels,a=e.duration(),l;for(l in o)r.push(o[l]/a);return r},a7=function(e){return function(r){return de.utils.snap(QC(e),r)}},d1=function(e){var r=de.utils.snap(e),o=Array.isArray(e)&&e.slice(0).sort(function(a,l){return a-l});return o?function(a,l,u){u===void 0&&(u=.001);var f;if(!l)return r(a);if(l>0){for(a-=u,f=0;f<o.length;f++)if(o[f]>=a)return o[f];return o[f-1]}else for(f=o.length,a+=u;f--;)if(o[f]<=a)return o[f];return o[0]}:function(a,l,u){u===void 0&&(u=.001);var f=r(a);return!l||Math.abs(f-a)<u||f-a<0==l<0?f:r(l<0?a-e:a+e)}},s7=function(e){return function(r,o){return d1(QC(e))(r,o.direction)}},lh=function(e,r,o,a){return o.split(",").forEach(function(l){return e(r,l,a)})},un=function(e,r,o,a,l){return e.addEventListener(r,o,{passive:!a,capture:!!l})},cn=function(e,r,o,a){return e.removeEventListener(r,o,!!a)},ch=function(e,r,o){o=o&&o.wheelHandler,o&&(e(r,"wheel",o),e(r,"touchmove",o))},cj={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},uh={toggleActions:"play",anticipatePin:0},zm={top:0,left:0,center:.5,bottom:1,right:1},rm=function(e,r){if(Ti(e)){var o=e.indexOf("="),a=~o?+(e.charAt(o-1)+1)*parseFloat(e.substr(o+1)):0;~o&&(e.indexOf("%")>o&&(a*=r/100),e=e.substr(0,o-1)),e=a+(e in zm?zm[e]*r:~e.indexOf("%")?parseFloat(e)*r/100:parseFloat(e)||0)}return e},dh=function(e,r,o,a,l,u,f,m){var p=l.startColor,g=l.endColor,v=l.fontSize,y=l.indent,b=l.fontWeight,S=dt.createElement("div"),j=Rs(o)||Aa(o,"pinType")==="fixed",E=e.indexOf("scroller")!==-1,C=j?Qe:o,M=e.indexOf("start")!==-1,D=M?p:g,R="border-color:"+D+";font-size:"+v+";color:"+D+";font-weight:"+b+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return R+="position:"+((E||m)&&j?"fixed;":"absolute;"),(E||m||!j)&&(R+=(a===nn?l1:c1)+":"+(u+parseFloat(y))+"px;"),f&&(R+="box-sizing:border-box;text-align:left;width:"+f.offsetWidth+"px;"),S._isStart=M,S.setAttribute("class","gsap-marker-"+e+(r?" marker-"+r:"")),S.style.cssText=R,S.innerText=r||r===0?e+"-"+r:e,C.children[0]?C.insertBefore(S,C.children[0]):C.appendChild(S),S._offset=S["offset"+a.op.d2],om(S,0,a,M),S},om=function(e,r,o,a){var l={display:"block"},u=o[a?"os2":"p2"],f=o[a?"p2":"os2"];e._isFlipped=a,l[o.a+"Percent"]=a?-100:0,l[o.a]=a?"1px":0,l["border"+u+rc]=1,l["border"+f+rc]=0,l[o.p]=r+"px",de.set(e,l)},Re=[],Ov={},Td,uj=function(){return Cn()-ar>34&&(Td||(Td=requestAnimationFrame(Ro)))},wl=function(){(!Hn||!Hn.isPressed||Hn.startX>Qe.clientWidth)&&(Ne.cache++,Hn?Td||(Td=requestAnimationFrame(Ro)):Ro(),ar||Os("scrollStart"),ar=Cn())},X0=function(){GC=Oe.innerWidth,YC=Oe.innerHeight},Pu=function(e){Ne.cache++,(e===!0||!En&&!HC&&!dt.fullscreenElement&&!dt.webkitFullscreenElement&&(!kv||GC!==Oe.innerWidth||Math.abs(Oe.innerHeight-YC)>Oe.innerHeight*.25))&&Dm.restart(!0)},zs={},l7=[],JC=function n(){return cn(Le,"scrollEnd",n)||xs(!0)},Os=function(e){return zs[e]&&zs[e].map(function(r){return r()})||l7},Ai=[],e5=function(e){for(var r=0;r<Ai.length;r+=5)(!e||Ai[r+4]&&Ai[r+4].query===e)&&(Ai[r].style.cssText=Ai[r+1],Ai[r].getBBox&&Ai[r].setAttribute("transform",Ai[r+2]||""),Ai[r+3].uncache=1)},f1=function(e,r){var o;for(Yn=0;Yn<Re.length;Yn++)o=Re[Yn],o&&(!r||o._ctx===r)&&(e?o.kill(1):o.revert(!0,!0));km=!0,r&&e5(r),r||Os("revert")},t5=function(e,r){Ne.cache++,(r||!Gn)&&Ne.forEach(function(o){return Dn(o)&&o.cacheID++&&(o.rec=0)}),Ti(e)&&(Oe.history.scrollRestoration=a1=e)},Gn,Ms=0,dj,c7=function(){if(dj!==Ms){var e=dj=Ms;requestAnimationFrame(function(){return e===Ms&&xs(!0)})}},n5=function(){Qe.appendChild(Hl),s1=!Hn&&Hl.offsetHeight||Oe.innerHeight,Qe.removeChild(Hl)},fj=function(e){return Ad(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(r){return r.style.display=e?"none":"block"})},xs=function(e,r){if(Ci=dt.documentElement,Qe=dt.body,o1=[Oe,dt,Ci,Qe],ar&&!e&&!km){un(Le,"scrollEnd",JC);return}n5(),Gn=Le.isRefreshing=!0,Ne.forEach(function(a){return Dn(a)&&++a.cacheID&&(a.rec=a())});var o=Os("refreshInit");FC&&Le.sort(),r||f1(),Ne.forEach(function(a){Dn(a)&&(a.smooth&&(a.target.style.scrollBehavior="auto"),a(0))}),Re.slice(0).forEach(function(a){return a.refresh()}),km=!1,Re.forEach(function(a){if(a._subPinOffset&&a.pin){var l=a.vars.horizontal?"offsetWidth":"offsetHeight",u=a.pin[l];a.revert(!0,1),a.adjustPinSpacing(a.pin[l]-u),a.refresh()}}),zv=1,fj(!0),Re.forEach(function(a){var l=Br(a.scroller,a._dir),u=a.vars.end==="max"||a._endClamp&&a.end>l,f=a._startClamp&&a.start>=l;(u||f)&&a.setPositions(f?l-1:a.start,u?Math.max(f?l:a.start+1,l):a.end,!0)}),fj(!1),zv=0,o.forEach(function(a){return a&&a.render&&a.render(-1)}),Ne.forEach(function(a){Dn(a)&&(a.smooth&&requestAnimationFrame(function(){return a.target.style.scrollBehavior="smooth"}),a.rec&&a(a.rec))}),t5(a1,1),Dm.pause(),Ms++,Gn=2,Ro(2),Re.forEach(function(a){return Dn(a.vars.onRefresh)&&a.vars.onRefresh(a)}),Gn=Le.isRefreshing=!1,Os("refresh")},Nv=0,am=1,sd,Ro=function(e){if(e===2||!Gn&&!km){Le.isUpdating=!0,sd&&sd.update(0);var r=Re.length,o=Cn(),a=o-I0>=50,l=r&&Re[0].scroll();if(am=Nv>l?-1:1,Gn||(Nv=l),a&&(ar&&!ep&&o-ar>200&&(ar=0,Os("scrollEnd")),Lu=I0,I0=o),am<0){for(Yn=r;Yn-- >0;)Re[Yn]&&Re[Yn].update(0,a);am=1}else for(Yn=0;Yn<r;Yn++)Re[Yn]&&Re[Yn].update(0,a);Le.isUpdating=!1}Td=0},Lv=[KC,ZC,c1,l1,er+ad,er+id,er+od,er+rd,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],sm=Lv.concat([Es,Cs,"boxSizing","max"+rc,"max"+u1,"position",er,qt,qt+od,qt+id,qt+ad,qt+rd]),u7=function(e,r,o){Yl(o);var a=e._gsap;if(a.spacerIsNative)Yl(a.spacerState);else if(e._gsap.swappedIn){var l=r.parentNode;l&&(l.insertBefore(e,r),l.removeChild(r))}e._gsap.swappedIn=!1},W0=function(e,r,o,a){if(!e._gsap.swappedIn){for(var l=Lv.length,u=r.style,f=e.style,m;l--;)m=Lv[l],u[m]=o[m];u.position=o.position==="absolute"?"absolute":"relative",o.display==="inline"&&(u.display="inline-block"),f[c1]=f[l1]="auto",u.flexBasis=o.flexBasis||"auto",u.overflow="visible",u.boxSizing="border-box",u[Es]=Rm(e,Xn)+tn,u[Cs]=Rm(e,nn)+tn,u[qt]=f[er]=f[ZC]=f[KC]="0",Yl(a),f[Es]=f["max"+rc]=o[Es],f[Cs]=f["max"+u1]=o[Cs],f[qt]=o[qt],e.parentNode!==r&&(e.parentNode.insertBefore(r,e),r.appendChild(e)),e._gsap.swappedIn=!0}},d7=/([A-Z])/g,Yl=function(e){if(e){var r=e.t.style,o=e.length,a=0,l,u;for((e.t._gsap||de.core.getCache(e.t)).uncache=1;a<o;a+=2)u=e[a+1],l=e[a],u?r[l]=u:r[l]&&r.removeProperty(l.replace(d7,"-$1").toLowerCase())}},fh=function(e){for(var r=sm.length,o=e.style,a=[],l=0;l<r;l++)a.push(sm[l],o[sm[l]]);return a.t=e,a},f7=function(e,r,o){for(var a=[],l=e.length,u=o?8:0,f;u<l;u+=2)f=e[u],a.push(f,f in r?r[f]:e[u+1]);return a.t=e.t,a},lm={left:0,top:0},hj=function(e,r,o,a,l,u,f,m,p,g,v,y,b,S){Dn(e)&&(e=e(m)),Ti(e)&&e.substr(0,3)==="max"&&(e=y+(e.charAt(4)==="="?rm("0"+e.substr(3),o):0));var j=b?b.time():0,E,C,M;if(b&&b.seek(0),isNaN(e)||(e=+e),$u(e))b&&(e=de.utils.mapRange(b.scrollTrigger.start,b.scrollTrigger.end,0,y,e)),f&&om(f,o,a,!0);else{Dn(r)&&(r=r(m));var D=(e||"0").split(" "),R,k,N,O;M=oi(r,m)||Qe,R=To(M)||{},(!R||!R.left&&!R.top)&&tr(M).display==="none"&&(O=M.style.display,M.style.display="block",R=To(M),O?M.style.display=O:M.style.removeProperty("display")),k=rm(D[0],R[a.d]),N=rm(D[1]||"0",o),e=R[a.p]-p[a.p]-g+k+l-N,f&&om(f,N,a,o-N<20||f._isStart&&N>20),o-=o-N}if(S&&(m[S]=e||-.001,e<0&&(e=0)),u){var U=e+o,P=u._isStart;E="scroll"+a.d2,om(u,U,a,P&&U>20||!P&&(v?Math.max(Qe[E],Ci[E]):u.parentNode[E])<=U+1),v&&(p=To(f),v&&(u.style[a.op.p]=p[a.op.p]-a.op.m-u._offset+tn))}return b&&M&&(E=To(M),b.seek(y),C=To(M),b._caScrollDist=E[a.p]-C[a.p],e=e/b._caScrollDist*y),b&&b.seek(j),b?e:Math.round(e)},h7=/(webkit|moz|length|cssText|inset)/i,mj=function(e,r,o,a){if(e.parentNode!==r){var l=e.style,u,f;if(r===Qe){e._stOrig=l.cssText,f=tr(e);for(u in f)!+u&&!h7.test(u)&&f[u]&&typeof l[u]=="string"&&u!=="0"&&(l[u]=f[u]);l.top=o,l.left=a}else l.cssText=e._stOrig;de.core.getCache(e).uncache=1,r.appendChild(e)}},i5=function(e,r,o){var a=r,l=a;return function(u){var f=Math.round(e());return f!==a&&f!==l&&Math.abs(f-a)>3&&Math.abs(f-l)>3&&(u=f,o&&o()),l=a,a=Math.round(u),a}},hh=function(e,r,o){var a={};a[r.p]="+="+o,de.set(e,a)},pj=function(e,r){var o=Da(e,r),a="_scroll"+r.p2,l=function u(f,m,p,g,v){var y=u.tween,b=m.onComplete,S={};p=p||o();var j=i5(o,p,function(){y.kill(),u.tween=0});return v=g&&v||0,g=g||f-p,y&&y.kill(),m[a]=f,m.inherit=!1,m.modifiers=S,S[a]=function(){return j(p+g*y.ratio+v*y.ratio*y.ratio)},m.onUpdate=function(){Ne.cache++,u.tween&&Ro()},m.onComplete=function(){u.tween=0,b&&b.call(y)},y=u.tween=de.to(e,m),y};return e[a]=o,o.wheelHandler=function(){return l.tween&&l.tween.kill()&&(l.tween=0)},un(e,"wheel",o.wheelHandler),Le.isTouch&&un(e,"touchmove",o.wheelHandler),l},Le=function(){function n(r,o){Tl||n.register(de)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Rv(this),this.init(r,o)}var e=n.prototype;return e.init=function(o,a){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Uu){this.update=this.refresh=this.kill=Or;return}o=lj(Ti(o)||$u(o)||o.nodeType?{trigger:o}:o,uh);var l=o,u=l.onUpdate,f=l.toggleClass,m=l.id,p=l.onToggle,g=l.onRefresh,v=l.scrub,y=l.trigger,b=l.pin,S=l.pinSpacing,j=l.invalidateOnRefresh,E=l.anticipatePin,C=l.onScrubComplete,M=l.onSnapComplete,D=l.once,R=l.snap,k=l.pinReparent,N=l.pinSpacer,O=l.containerAnimation,U=l.fastScrollEnd,P=l.preventOverlaps,Z=o.horizontal||o.containerAnimation&&o.horizontal!==!1?Xn:nn,W=!v&&v!==0,Y=oi(o.scroller||Oe),oe=de.core.getCache(Y),ie=Rs(Y),le=("pinType"in o?o.pinType:Aa(Y,"pinType")||ie&&"fixed")==="fixed",V=[o.onEnter,o.onLeave,o.onEnterBack,o.onLeaveBack],I=W&&o.toggleActions.split(" "),te="markers"in o?o.markers:uh.markers,se=ie?0:parseFloat(tr(Y)["border"+Z.p2+rc])||0,A=this,X=o.onRefreshInit&&function(){return o.onRefreshInit(A)},ne=i7(Y,ie,Z),re=r7(Y,ie),ce=0,ge=0,ue=0,De=Da(Y,Z),je,Ge,Sn,ft,rt,Ue,ht,jn,On,K,Nn,Ui,dr,ot,fr,hr,to,Vt,Kn,Ve,Ft,lt,mr,La,Et,no,Zn,Qn,pr,Jn,io,Ee,Ar,Ln,pn,fi,Tr,ro,hi;if(A._startClamp=A._endClamp=!1,A._dir=Z,E*=45,A.scroller=Y,A.scroll=O?O.time.bind(O):De,ft=De(),A.vars=o,a=a||o.animation,"refreshPriority"in o&&(FC=1,o.refreshPriority===-9999&&(sd=A)),oe.tweenScroll=oe.tweenScroll||{top:pj(Y,nn),left:pj(Y,Xn)},A.tweenTo=je=oe.tweenScroll[Z.p],A.scrubDuration=function(ae){Ar=$u(ae)&&ae,Ar?Ee?Ee.duration(ae):Ee=de.to(a,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:Ar,paused:!0,onComplete:function(){return C&&C(A)}}):(Ee&&Ee.progress(1).kill(),Ee=0)},a&&(a.vars.lazy=!1,a._initted&&!A.isReverted||a.vars.immediateRender!==!1&&o.immediateRender!==!1&&a.duration()&&a.render(0,!0,!0),A.animation=a.pause(),a.scrollTrigger=A,A.scrubDuration(v),Jn=0,m||(m=a.vars.id)),R&&((!ds(R)||R.push)&&(R={snapTo:R}),"scrollBehavior"in Qe.style&&de.set(ie?[Qe,Ci]:Y,{scrollBehavior:"auto"}),Ne.forEach(function(ae){return Dn(ae)&&ae.target===(ie?dt.scrollingElement||Ci:Y)&&(ae.smooth=!1)}),Sn=Dn(R.snapTo)?R.snapTo:R.snapTo==="labels"?a7(a):R.snapTo==="labelsDirectional"?s7(a):R.directional!==!1?function(ae,me){return d1(R.snapTo)(ae,Cn()-ge<500?0:me.direction)}:de.utils.snap(R.snapTo),Ln=R.duration||{min:.1,max:2},Ln=ds(Ln)?nd(Ln.min,Ln.max):nd(Ln,Ln),pn=de.delayedCall(R.delay||Ar/2||.1,function(){var ae=De(),me=Cn()-ge<500,he=je.tween;if((me||Math.abs(A.getVelocity())<10)&&!he&&!ep&&ce!==ae){var Se=(ae-Ue)/ot,Ht=a&&!W?a.totalProgress():Se,Be=me?0:(Ht-io)/(Cn()-Lu)*1e3||0,xt=de.utils.clamp(-Se,1-Se,bl(Be/2)*Be/.185),Ct=Se+(R.inertia===!1?0:xt),ct,Xe,He=R,gn=He.onStart,Ke=He.onInterrupt,Ie=He.onComplete;if(ct=Sn(Ct,A),$u(ct)||(ct=Ct),Xe=Math.max(0,Math.round(Ue+ct*ot)),ae<=ht&&ae>=Ue&&Xe!==ae){if(he&&!he._initted&&he.data<=bl(Xe-ae))return;R.inertia===!1&&(xt=ct-Se),je(Xe,{duration:Ln(bl(Math.max(bl(Ct-Ht),bl(ct-Ht))*.185/Be/.05||0)),ease:R.ease||"power3",data:bl(Xe-ae),onInterrupt:function(){return pn.restart(!0)&&Ke&&Ke(A)},onComplete:function(){A.update(),ce=De(),a&&!W&&(Ee?Ee.resetTo("totalProgress",ct,a._tTime/a._tDur):a.progress(ct)),Jn=io=a&&!W?a.totalProgress():A.progress,M&&M(A),Ie&&Ie(A)}},ae,xt*ot,Xe-ae-xt*ot),gn&&gn(A,je.tween)}}else A.isActive&&ce!==ae&&pn.restart(!0)}).pause()),m&&(Ov[m]=A),y=A.trigger=oi(y||b!==!0&&b),hi=y&&y._gsap&&y._gsap.stRevert,hi&&(hi=hi(A)),b=b===!0?y:oi(b),Ti(f)&&(f={targets:y,className:f}),b&&(S===!1||S===er||(S=!S&&b.parentNode&&b.parentNode.style&&tr(b.parentNode).display==="flex"?!1:qt),A.pin=b,Ge=de.core.getCache(b),Ge.spacer?fr=Ge.pinState:(N&&(N=oi(N),N&&!N.nodeType&&(N=N.current||N.nativeElement),Ge.spacerIsNative=!!N,N&&(Ge.spacerState=fh(N))),Ge.spacer=Vt=N||dt.createElement("div"),Vt.classList.add("pin-spacer"),m&&Vt.classList.add("pin-spacer-"+m),Ge.pinState=fr=fh(b)),o.force3D!==!1&&de.set(b,{force3D:!0}),A.spacer=Vt=Ge.spacer,pr=tr(b),La=pr[S+Z.os2],Ve=de.getProperty(b),Ft=de.quickSetter(b,Z.a,tn),W0(b,Vt,pr),to=fh(b)),te){Ui=ds(te)?lj(te,cj):cj,K=dh("scroller-start",m,Y,Z,Ui,0),Nn=dh("scroller-end",m,Y,Z,Ui,0,K),Kn=K["offset"+Z.op.d2];var oo=oi(Aa(Y,"content")||Y);jn=this.markerStart=dh("start",m,oo,Z,Ui,Kn,0,O),On=this.markerEnd=dh("end",m,oo,Z,Ui,Kn,0,O),O&&(ro=de.quickSetter([jn,On],Z.a,tn)),!le&&!(Yr.length&&Aa(Y,"fixedMarkers")===!0)&&(o7(ie?Qe:Y),de.set([K,Nn],{force3D:!0}),no=de.quickSetter(K,Z.a,tn),Qn=de.quickSetter(Nn,Z.a,tn))}if(O){var Ae=O.vars.onUpdate,xe=O.vars.onUpdateParams;O.eventCallback("onUpdate",function(){A.update(0,0,1),Ae&&Ae.apply(O,xe||[])})}if(A.previous=function(){return Re[Re.indexOf(A)-1]},A.next=function(){return Re[Re.indexOf(A)+1]},A.revert=function(ae,me){if(!me)return A.kill(!0);var he=ae!==!1||!A.enabled,Se=En;he!==A.isReverted&&(he&&(fi=Math.max(De(),A.scroll.rec||0),ue=A.progress,Tr=a&&a.progress()),jn&&[jn,On,K,Nn].forEach(function(Ht){return Ht.style.display=he?"none":"block"}),he&&(En=A,A.update(he)),b&&(!k||!A.isActive)&&(he?u7(b,Vt,fr):W0(b,Vt,tr(b),Et)),he||A.update(he),En=Se,A.isReverted=he)},A.refresh=function(ae,me,he,Se){if(!((En||!A.enabled)&&!me)){if(b&&ae&&ar){un(n,"scrollEnd",JC);return}!Gn&&X&&X(A),En=A,je.tween&&!he&&(je.tween.kill(),je.tween=0),Ee&&Ee.pause(),j&&a&&(a.revert({kill:!1}).invalidate(),a.getChildren&&a.getChildren(!0,!0,!1).forEach(function(Pi){return Pi.vars.immediateRender&&Pi.render(0,!0,!0)})),A.isReverted||A.revert(!0,!0),A._subPinOffset=!1;var Ht=ne(),Be=re(),xt=O?O.duration():Br(Y,Z),Ct=ot<=.01||!ot,ct=0,Xe=Se||0,He=ds(he)?he.end:o.end,gn=o.endTrigger||y,Ke=ds(he)?he.start:o.start||(o.start===0||!y?0:b?"0 0":"0 100%"),Ie=A.pinnedContainer=o.pinnedContainer&&oi(o.pinnedContainer,A),mi=y&&Math.max(0,Re.indexOf(A))||0,Yt=mi,mt,wt,ao,Ua,Qt,Ot,Un,Vo,Bi,so,pi,$i,Fo;for(te&&ds(he)&&($i=de.getProperty(K,Z.p),Fo=de.getProperty(Nn,Z.p));Yt-- >0;)Ot=Re[Yt],Ot.end||Ot.refresh(0,1)||(En=A),Un=Ot.pin,Un&&(Un===y||Un===b||Un===Ie)&&!Ot.isReverted&&(so||(so=[]),so.unshift(Ot),Ot.revert(!0,!0)),Ot!==Re[Yt]&&(mi--,Yt--);for(Dn(Ke)&&(Ke=Ke(A)),Ke=rj(Ke,"start",A),Ue=hj(Ke,y,Ht,Z,De(),jn,K,A,Be,se,le,xt,O,A._startClamp&&"_startClamp")||(b?-.001:0),Dn(He)&&(He=He(A)),Ti(He)&&!He.indexOf("+=")&&(~He.indexOf(" ")?He=(Ti(Ke)?Ke.split(" ")[0]:"")+He:(ct=rm(He.substr(2),Ht),He=Ti(Ke)?Ke:(O?de.utils.mapRange(0,O.duration(),O.scrollTrigger.start,O.scrollTrigger.end,Ue):Ue)+ct,gn=y)),He=rj(He,"end",A),ht=Math.max(Ue,hj(He||(gn?"100% 0":xt),gn,Ht,Z,De()+ct,On,Nn,A,Be,se,le,xt,O,A._endClamp&&"_endClamp"))||-.001,ct=0,Yt=mi;Yt--;)Ot=Re[Yt],Un=Ot.pin,Un&&Ot.start-Ot._pinPush<=Ue&&!O&&Ot.end>0&&(mt=Ot.end-(A._startClamp?Math.max(0,Ot.start):Ot.start),(Un===y&&Ot.start-Ot._pinPush<Ue||Un===Ie)&&isNaN(Ke)&&(ct+=mt*(1-Ot.progress)),Un===b&&(Xe+=mt));if(Ue+=ct,ht+=ct,A._startClamp&&(A._startClamp+=ct),A._endClamp&&!Gn&&(A._endClamp=ht||-.001,ht=Math.min(ht,Br(Y,Z))),ot=ht-Ue||(Ue-=.01)&&.001,Ct&&(ue=de.utils.clamp(0,1,de.utils.normalize(Ue,ht,fi))),A._pinPush=Xe,jn&&ct&&(mt={},mt[Z.a]="+="+ct,Ie&&(mt[Z.p]="-="+De()),de.set([jn,On],mt)),b&&!(zv&&A.end>=Br(Y,Z)))mt=tr(b),Ua=Z===nn,ao=De(),lt=parseFloat(Ve(Z.a))+Xe,!xt&&ht>1&&(pi=(ie?dt.scrollingElement||Ci:Y).style,pi={style:pi,value:pi["overflow"+Z.a.toUpperCase()]},ie&&tr(Qe)["overflow"+Z.a.toUpperCase()]!=="scroll"&&(pi.style["overflow"+Z.a.toUpperCase()]="scroll")),W0(b,Vt,mt),to=fh(b),wt=To(b,!0),Vo=le&&Da(Y,Ua?Xn:nn)(),S?(Et=[S+Z.os2,ot+Xe+tn],Et.t=Vt,Yt=S===qt?Rm(b,Z)+ot+Xe:0,Yt&&(Et.push(Z.d,Yt+tn),Vt.style.flexBasis!=="auto"&&(Vt.style.flexBasis=Yt+tn)),Yl(Et),Ie&&Re.forEach(function(Pi){Pi.pin===Ie&&Pi.vars.pinSpacing!==!1&&(Pi._subPinOffset=!0)}),le&&De(fi)):(Yt=Rm(b,Z),Yt&&Vt.style.flexBasis!=="auto"&&(Vt.style.flexBasis=Yt+tn)),le&&(Qt={top:wt.top+(Ua?ao-Ue:Vo)+tn,left:wt.left+(Ua?Vo:ao-Ue)+tn,boxSizing:"border-box",position:"fixed"},Qt[Es]=Qt["max"+rc]=Math.ceil(wt.width)+tn,Qt[Cs]=Qt["max"+u1]=Math.ceil(wt.height)+tn,Qt[er]=Qt[er+od]=Qt[er+id]=Qt[er+ad]=Qt[er+rd]="0",Qt[qt]=mt[qt],Qt[qt+od]=mt[qt+od],Qt[qt+id]=mt[qt+id],Qt[qt+ad]=mt[qt+ad],Qt[qt+rd]=mt[qt+rd],hr=f7(fr,Qt,k),Gn&&De(0)),a?(Bi=a._initted,Y0(1),a.render(a.duration(),!0,!0),mr=Ve(Z.a)-lt+ot+Xe,Zn=Math.abs(ot-mr)>1,le&&Zn&&hr.splice(hr.length-2,2),a.render(0,!0,!0),Bi||a.invalidate(!0),a.parent||a.totalTime(a.totalTime()),Y0(0)):mr=ot,pi&&(pi.value?pi.style["overflow"+Z.a.toUpperCase()]=pi.value:pi.style.removeProperty("overflow-"+Z.a));else if(y&&De()&&!O)for(wt=y.parentNode;wt&&wt!==Qe;)wt._pinOffset&&(Ue-=wt._pinOffset,ht-=wt._pinOffset),wt=wt.parentNode;so&&so.forEach(function(Pi){return Pi.revert(!1,!0)}),A.start=Ue,A.end=ht,ft=rt=Gn?fi:De(),!O&&!Gn&&(ft<fi&&De(fi),A.scroll.rec=0),A.revert(!1,!0),ge=Cn(),pn&&(ce=-1,pn.restart(!0)),En=0,a&&W&&(a._initted||Tr)&&a.progress()!==Tr&&a.progress(Tr||0,!0).render(a.time(),!0,!0),(Ct||ue!==A.progress||O||j||a&&!a._initted)&&(a&&!W&&(a._initted||ue||a.vars.immediateRender!==!1)&&a.totalProgress(O&&Ue<-.001&&!ue?de.utils.normalize(Ue,ht,0):ue,!0),A.progress=Ct||(ft-Ue)/ot===ue?0:ue),b&&S&&(Vt._pinOffset=Math.round(A.progress*mr)),Ee&&Ee.invalidate(),isNaN($i)||($i-=de.getProperty(K,Z.p),Fo-=de.getProperty(Nn,Z.p),hh(K,Z,$i),hh(jn,Z,$i-(Se||0)),hh(Nn,Z,Fo),hh(On,Z,Fo-(Se||0))),Ct&&!Gn&&A.update(),g&&!Gn&&!dr&&(dr=!0,g(A),dr=!1)}},A.getVelocity=function(){return(De()-rt)/(Cn()-Lu)*1e3||0},A.endAnimation=function(){gu(A.callbackAnimation),a&&(Ee?Ee.progress(1):a.paused()?W||gu(a,A.direction<0,1):gu(a,a.reversed()))},A.labelToScroll=function(ae){return a&&a.labels&&(Ue||A.refresh()||Ue)+a.labels[ae]/a.duration()*ot||0},A.getTrailing=function(ae){var me=Re.indexOf(A),he=A.direction>0?Re.slice(0,me).reverse():Re.slice(me+1);return(Ti(ae)?he.filter(function(Se){return Se.vars.preventOverlaps===ae}):he).filter(function(Se){return A.direction>0?Se.end<=Ue:Se.start>=ht})},A.update=function(ae,me,he){if(!(O&&!he&&!ae)){var Se=Gn===!0?fi:A.scroll(),Ht=ae?0:(Se-Ue)/ot,Be=Ht<0?0:Ht>1?1:Ht||0,xt=A.progress,Ct,ct,Xe,He,gn,Ke,Ie,mi;if(me&&(rt=ft,ft=O?De():Se,R&&(io=Jn,Jn=a&&!W?a.totalProgress():Be)),E&&b&&!En&&!ah&&ar&&(!Be&&Ue<Se+(Se-rt)/(Cn()-Lu)*E?Be=1e-4:Be===1&&ht>Se+(Se-rt)/(Cn()-Lu)*E&&(Be=.9999)),Be!==xt&&A.enabled){if(Ct=A.isActive=!!Be&&Be<1,ct=!!xt&&xt<1,Ke=Ct!==ct,gn=Ke||!!Be!=!!xt,A.direction=Be>xt?1:-1,A.progress=Be,gn&&!En&&(Xe=Be&&!xt?0:Be===1?1:xt===1?2:3,W&&(He=!Ke&&I[Xe+1]!=="none"&&I[Xe+1]||I[Xe],mi=a&&(He==="complete"||He==="reset"||He in a))),P&&(Ke||mi)&&(mi||v||!a)&&(Dn(P)?P(A):A.getTrailing(P).forEach(function(ao){return ao.endAnimation()})),W||(Ee&&!En&&!ah?(Ee._dp._time-Ee._start!==Ee._time&&Ee.render(Ee._dp._time-Ee._start),Ee.resetTo?Ee.resetTo("totalProgress",Be,a._tTime/a._tDur):(Ee.vars.totalProgress=Be,Ee.invalidate().restart())):a&&a.totalProgress(Be,!!(En&&(ge||ae)))),b){if(ae&&S&&(Vt.style[S+Z.os2]=La),!le)Ft(Bu(lt+mr*Be));else if(gn){if(Ie=!ae&&Be>xt&&ht+1>Se&&Se+1>=Br(Y,Z),k)if(!ae&&(Ct||Ie)){var Yt=To(b,!0),mt=Se-Ue;mj(b,Qe,Yt.top+(Z===nn?mt:0)+tn,Yt.left+(Z===nn?0:mt)+tn)}else mj(b,Vt);Yl(Ct||Ie?hr:to),Zn&&Be<1&&Ct||Ft(lt+(Be===1&&!Ie?mr:0))}}R&&!je.tween&&!En&&!ah&&pn.restart(!0),f&&(Ke||D&&Be&&(Be<1||!G0))&&Ad(f.targets).forEach(function(ao){return ao.classList[Ct||D?"add":"remove"](f.className)}),u&&!W&&!ae&&u(A),gn&&!En?(W&&(mi&&(He==="complete"?a.pause().totalProgress(1):He==="reset"?a.restart(!0).pause():He==="restart"?a.restart(!0):a[He]()),u&&u(A)),(Ke||!G0)&&(p&&Ke&&q0(A,p),V[Xe]&&q0(A,V[Xe]),D&&(Be===1?A.kill(!1,1):V[Xe]=0),Ke||(Xe=Be===1?1:3,V[Xe]&&q0(A,V[Xe]))),U&&!Ct&&Math.abs(A.getVelocity())>($u(U)?U:2500)&&(gu(A.callbackAnimation),Ee?Ee.progress(1):gu(a,He==="reverse"?1:!Be,1))):W&&u&&!En&&u(A)}if(Qn){var wt=O?Se/O.duration()*(O._caScrollDist||0):Se;no(wt+(K._isFlipped?1:0)),Qn(wt)}ro&&ro(-Se/O.duration()*(O._caScrollDist||0))}},A.enable=function(ae,me){A.enabled||(A.enabled=!0,un(Y,"resize",Pu),ie||un(Y,"scroll",wl),X&&un(n,"refreshInit",X),ae!==!1&&(A.progress=ue=0,ft=rt=ce=De()),me!==!1&&A.refresh())},A.getTween=function(ae){return ae&&je?je.tween:Ee},A.setPositions=function(ae,me,he,Se){if(O){var Ht=O.scrollTrigger,Be=O.duration(),xt=Ht.end-Ht.start;ae=Ht.start+xt*ae/Be,me=Ht.start+xt*me/Be}A.refresh(!1,!1,{start:oj(ae,he&&!!A._startClamp),end:oj(me,he&&!!A._endClamp)},Se),A.update()},A.adjustPinSpacing=function(ae){if(Et&&ae){var me=Et.indexOf(Z.d)+1;Et[me]=parseFloat(Et[me])+ae+tn,Et[1]=parseFloat(Et[1])+ae+tn,Yl(Et)}},A.disable=function(ae,me){if(A.enabled&&(ae!==!1&&A.revert(!0,!0),A.enabled=A.isActive=!1,me||Ee&&Ee.pause(),fi=0,Ge&&(Ge.uncache=1),X&&cn(n,"refreshInit",X),pn&&(pn.pause(),je.tween&&je.tween.kill()&&(je.tween=0)),!ie)){for(var he=Re.length;he--;)if(Re[he].scroller===Y&&Re[he]!==A)return;cn(Y,"resize",Pu),ie||cn(Y,"scroll",wl)}},A.kill=function(ae,me){A.disable(ae,me),Ee&&!me&&Ee.kill(),m&&delete Ov[m];var he=Re.indexOf(A);he>=0&&Re.splice(he,1),he===Yn&&am>0&&Yn--,he=0,Re.forEach(function(Se){return Se.scroller===A.scroller&&(he=1)}),he||Gn||(A.scroll.rec=0),a&&(a.scrollTrigger=null,ae&&a.revert({kill:!1}),me||a.kill()),jn&&[jn,On,K,Nn].forEach(function(Se){return Se.parentNode&&Se.parentNode.removeChild(Se)}),sd===A&&(sd=0),b&&(Ge&&(Ge.uncache=1),he=0,Re.forEach(function(Se){return Se.pin===b&&he++}),he||(Ge.spacer=0)),o.onKill&&o.onKill(A)},Re.push(A),A.enable(!1,!1),hi&&hi(A),a&&a.add&&!ot){var Ce=A.update;A.update=function(){A.update=Ce,Ne.cache++,Ue||ht||A.refresh()},de.delayedCall(.01,A.update),ot=.01,Ue=ht=0}else A.refresh();b&&c7()},n.register=function(o){return Tl||(de=o||qC(),IC()&&window.document&&n.enable(),Tl=Uu),Tl},n.defaults=function(o){if(o)for(var a in o)uh[a]=o[a];return uh},n.disable=function(o,a){Uu=0,Re.forEach(function(u){return u[a?"kill":"disable"](o)}),cn(Oe,"wheel",wl),cn(dt,"scroll",wl),clearInterval(oh),cn(dt,"touchcancel",Or),cn(Qe,"touchstart",Or),lh(cn,dt,"pointerdown,touchstart,mousedown",aj),lh(cn,dt,"pointerup,touchend,mouseup",sj),Dm.kill(),sh(cn);for(var l=0;l<Ne.length;l+=3)ch(cn,Ne[l],Ne[l+1]),ch(cn,Ne[l],Ne[l+2])},n.enable=function(){if(Oe=window,dt=document,Ci=dt.documentElement,Qe=dt.body,de&&(Ad=de.utils.toArray,nd=de.utils.clamp,Rv=de.core.context||Or,Y0=de.core.suppressOverwrites||Or,a1=Oe.history.scrollRestoration||"auto",Nv=Oe.pageYOffset||0,de.core.globals("ScrollTrigger",n),Qe)){Uu=1,Hl=document.createElement("div"),Hl.style.height="100vh",Hl.style.position="absolute",n5(),n7(),Pt.register(de),n.isTouch=Pt.isTouch,ga=Pt.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),kv=Pt.isTouch===1,un(Oe,"wheel",wl),o1=[Oe,dt,Ci,Qe],de.matchMedia?(n.matchMedia=function(p){var g=de.matchMedia(),v;for(v in p)g.add(v,p[v]);return g},de.addEventListener("matchMediaInit",function(){return f1()}),de.addEventListener("matchMediaRevert",function(){return e5()}),de.addEventListener("matchMedia",function(){xs(0,1),Os("matchMedia")}),de.matchMedia().add("(orientation: portrait)",function(){return X0(),X0})):console.warn("Requires GSAP 3.11.0 or later"),X0(),un(dt,"scroll",wl);var o=Qe.hasAttribute("style"),a=Qe.style,l=a.borderTopStyle,u=de.core.Animation.prototype,f,m;for(u.revert||Object.defineProperty(u,"revert",{value:function(){return this.time(-.01,!0)}}),a.borderTopStyle="solid",f=To(Qe),nn.m=Math.round(f.top+nn.sc())||0,Xn.m=Math.round(f.left+Xn.sc())||0,l?a.borderTopStyle=l:a.removeProperty("border-top-style"),o||(Qe.setAttribute("style",""),Qe.removeAttribute("style")),oh=setInterval(uj,250),de.delayedCall(.5,function(){return ah=0}),un(dt,"touchcancel",Or),un(Qe,"touchstart",Or),lh(un,dt,"pointerdown,touchstart,mousedown",aj),lh(un,dt,"pointerup,touchend,mouseup",sj),Dv=de.utils.checkPrefix("transform"),sm.push(Dv),Tl=Cn(),Dm=de.delayedCall(.2,xs).pause(),El=[dt,"visibilitychange",function(){var p=Oe.innerWidth,g=Oe.innerHeight;dt.hidden?(nj=p,ij=g):(nj!==p||ij!==g)&&Pu()},dt,"DOMContentLoaded",xs,Oe,"load",xs,Oe,"resize",Pu],sh(un),Re.forEach(function(p){return p.enable(0,1)}),m=0;m<Ne.length;m+=3)ch(cn,Ne[m],Ne[m+1]),ch(cn,Ne[m],Ne[m+2])}},n.config=function(o){"limitCallbacks"in o&&(G0=!!o.limitCallbacks);var a=o.syncInterval;a&&clearInterval(oh)||(oh=a)&&setInterval(uj,a),"ignoreMobileResize"in o&&(kv=n.isTouch===1&&o.ignoreMobileResize),"autoRefreshEvents"in o&&(sh(cn)||sh(un,o.autoRefreshEvents||"none"),HC=(o.autoRefreshEvents+"").indexOf("resize")===-1)},n.scrollerProxy=function(o,a){var l=oi(o),u=Ne.indexOf(l),f=Rs(l);~u&&Ne.splice(u,f?6:2),a&&(f?Yr.unshift(Oe,a,Qe,a,Ci,a):Yr.unshift(l,a))},n.clearMatchMedia=function(o){Re.forEach(function(a){return a._ctx&&a._ctx.query===o&&a._ctx.kill(!0,!0)})},n.isInViewport=function(o,a,l){var u=(Ti(o)?oi(o):o).getBoundingClientRect(),f=u[l?Es:Cs]*a||0;return l?u.right-f>0&&u.left+f<Oe.innerWidth:u.bottom-f>0&&u.top+f<Oe.innerHeight},n.positionInViewport=function(o,a,l){Ti(o)&&(o=oi(o));var u=o.getBoundingClientRect(),f=u[l?Es:Cs],m=a==null?f/2:a in zm?zm[a]*f:~a.indexOf("%")?parseFloat(a)*f/100:parseFloat(a)||0;return l?(u.left+m)/Oe.innerWidth:(u.top+m)/Oe.innerHeight},n.killAll=function(o){if(Re.slice(0).forEach(function(l){return l.vars.id!=="ScrollSmoother"&&l.kill()}),o!==!0){var a=zs.killAll||[];zs={},a.forEach(function(l){return l()})}},n}();Le.version="3.13.0";Le.saveStyles=function(n){return n?Ad(n).forEach(function(e){if(e&&e.style){var r=Ai.indexOf(e);r>=0&&Ai.splice(r,5),Ai.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),de.core.getCache(e),Rv())}}):Ai};Le.revert=function(n,e){return f1(!n,e)};Le.create=function(n,e){return new Le(n,e)};Le.refresh=function(n){return n?Pu(!0):(Tl||Le.register())&&xs(!0)};Le.update=function(n){return++Ne.cache&&Ro(n===!0?2:0)};Le.clearScrollMemory=t5;Le.maxScroll=function(n,e){return Br(n,e?Xn:nn)};Le.getScrollFunc=function(n,e){return Da(oi(n),e?Xn:nn)};Le.getById=function(n){return Ov[n]};Le.getAll=function(){return Re.filter(function(n){return n.vars.id!=="ScrollSmoother"})};Le.isScrolling=function(){return!!ar};Le.snapDirectional=d1;Le.addEventListener=function(n,e){var r=zs[n]||(zs[n]=[]);~r.indexOf(e)||r.push(e)};Le.removeEventListener=function(n,e){var r=zs[n],o=r&&r.indexOf(e);o>=0&&r.splice(o,1)};Le.batch=function(n,e){var r=[],o={},a=e.interval||.016,l=e.batchMax||1e9,u=function(p,g){var v=[],y=[],b=de.delayedCall(a,function(){g(v,y),v=[],y=[]}).pause();return function(S){v.length||b.restart(!0),v.push(S.trigger),y.push(S),l<=v.length&&b.progress(1)}},f;for(f in e)o[f]=f.substr(0,2)==="on"&&Dn(e[f])&&f!=="onRefreshInit"?u(f,e[f]):e[f];return Dn(l)&&(l=l(),un(Le,"refresh",function(){return l=e.batchMax()})),Ad(n).forEach(function(m){var p={};for(f in o)p[f]=o[f];p.trigger=m,r.push(Le.create(p))}),r};var gj=function(e,r,o,a){return r>a?e(a):r<0&&e(0),o>a?(a-r)/(o-r):o<0?r/(r-o):1},K0=function n(e,r){r===!0?e.style.removeProperty("touch-action"):e.style.touchAction=r===!0?"auto":r?"pan-"+r+(Pt.isTouch?" pinch-zoom":""):"none",e===Ci&&n(Qe,r)},mh={auto:1,scroll:1},m7=function(e){var r=e.event,o=e.target,a=e.axis,l=(r.changedTouches?r.changedTouches[0]:r).target,u=l._gsap||de.core.getCache(l),f=Cn(),m;if(!u._isScrollT||f-u._isScrollT>2e3){for(;l&&l!==Qe&&(l.scrollHeight<=l.clientHeight&&l.scrollWidth<=l.clientWidth||!(mh[(m=tr(l)).overflowY]||mh[m.overflowX]));)l=l.parentNode;u._isScroll=l&&l!==o&&!Rs(l)&&(mh[(m=tr(l)).overflowY]||mh[m.overflowX]),u._isScrollT=f}(u._isScroll||a==="x")&&(r.stopPropagation(),r._gsapAllow=!0)},r5=function(e,r,o,a){return Pt.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:r,onWheel:a=a&&m7,onPress:a,onDrag:a,onScroll:a,onEnable:function(){return o&&un(dt,Pt.eventTypes[0],vj,!1,!0)},onDisable:function(){return cn(dt,Pt.eventTypes[0],vj,!0)}})},p7=/(input|label|select|textarea)/i,xj,vj=function(e){var r=p7.test(e.target.tagName);(r||xj)&&(e._gsapAllow=!0,xj=r)},g7=function(e){ds(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var r=e,o=r.normalizeScrollX,a=r.momentum,l=r.allowNestedScroll,u=r.onRelease,f,m,p=oi(e.target)||Ci,g=de.core.globals().ScrollSmoother,v=g&&g.get(),y=ga&&(e.content&&oi(e.content)||v&&e.content!==!1&&!v.smooth()&&v.content()),b=Da(p,nn),S=Da(p,Xn),j=1,E=(Pt.isTouch&&Oe.visualViewport?Oe.visualViewport.scale*Oe.visualViewport.width:Oe.outerWidth)/Oe.innerWidth,C=0,M=Dn(a)?function(){return a(f)}:function(){return a||2.8},D,R,k=r5(p,e.type,!0,l),N=function(){return R=!1},O=Or,U=Or,P=function(){m=Br(p,nn),U=nd(ga?1:0,m),o&&(O=nd(0,Br(p,Xn))),D=Ms},Z=function(){y._gsap.y=Bu(parseFloat(y._gsap.y)+b.offset)+"px",y.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(y._gsap.y)+", 0, 1)",b.offset=b.cacheID=0},W=function(){if(R){requestAnimationFrame(N);var te=Bu(f.deltaY/2),se=U(b.v-te);if(y&&se!==b.v+b.offset){b.offset=se-b.v;var A=Bu((parseFloat(y&&y._gsap.y)||0)-b.offset);y.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+A+", 0, 1)",y._gsap.y=A+"px",b.cacheID=Ne.cache,Ro()}return!0}b.offset&&Z(),R=!0},Y,oe,ie,le,V=function(){P(),Y.isActive()&&Y.vars.scrollY>m&&(b()>m?Y.progress(1)&&b(m):Y.resetTo("scrollY",m))};return y&&de.set(y,{y:"+=0"}),e.ignoreCheck=function(I){return ga&&I.type==="touchmove"&&W()||j>1.05&&I.type!=="touchstart"||f.isGesturing||I.touches&&I.touches.length>1},e.onPress=function(){R=!1;var I=j;j=Bu((Oe.visualViewport&&Oe.visualViewport.scale||1)/E),Y.pause(),I!==j&&K0(p,j>1.01?!0:o?!1:"x"),oe=S(),ie=b(),P(),D=Ms},e.onRelease=e.onGestureStart=function(I,te){if(b.offset&&Z(),!te)le.restart(!0);else{Ne.cache++;var se=M(),A,X;o&&(A=S(),X=A+se*.05*-I.velocityX/.227,se*=gj(S,A,X,Br(p,Xn)),Y.vars.scrollX=O(X)),A=b(),X=A+se*.05*-I.velocityY/.227,se*=gj(b,A,X,Br(p,nn)),Y.vars.scrollY=U(X),Y.invalidate().duration(se).play(.01),(ga&&Y.vars.scrollY>=m||A>=m-1)&&de.to({},{onUpdate:V,duration:se})}u&&u(I)},e.onWheel=function(){Y._ts&&Y.pause(),Cn()-C>1e3&&(D=0,C=Cn())},e.onChange=function(I,te,se,A,X){if(Ms!==D&&P(),te&&o&&S(O(A[2]===te?oe+(I.startX-I.x):S()+te-A[1])),se){b.offset&&Z();var ne=X[2]===se,re=ne?ie+I.startY-I.y:b()+se-X[1],ce=U(re);ne&&re!==ce&&(ie+=ce-re),b(ce)}(se||te)&&Ro()},e.onEnable=function(){K0(p,o?!1:"x"),Le.addEventListener("refresh",V),un(Oe,"resize",V),b.smooth&&(b.target.style.scrollBehavior="auto",b.smooth=S.smooth=!1),k.enable()},e.onDisable=function(){K0(p,!0),cn(Oe,"resize",V),Le.removeEventListener("refresh",V),k.kill()},e.lockAxis=e.lockAxis!==!1,f=new Pt(e),f.iOS=ga,ga&&!b()&&b(1),ga&&de.ticker.add(Or),le=f._dc,Y=de.to(f,{ease:"power4",paused:!0,inherit:!1,scrollX:o?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:i5(b,b(),function(){return Y.pause()})},onUpdate:Ro,onComplete:le.vars.onComplete}),f};Le.sort=function(n){if(Dn(n))return Re.sort(n);var e=Oe.pageYOffset||0;return Le.getAll().forEach(function(r){return r._sortY=r.trigger?e+r.trigger.getBoundingClientRect().top:r.start+Oe.innerHeight}),Re.sort(n||function(r,o){return(r.vars.refreshPriority||0)*-1e6+(r.vars.containerAnimation?1e6:r._sortY)-((o.vars.containerAnimation?1e6:o._sortY)+(o.vars.refreshPriority||0)*-1e6)})};Le.observe=function(n){return new Pt(n)};Le.normalizeScroll=function(n){if(typeof n>"u")return Hn;if(n===!0&&Hn)return Hn.enable();if(n===!1){Hn&&Hn.kill(),Hn=n;return}var e=n instanceof Pt?n:g7(n);return Hn&&Hn.target===e.target&&Hn.kill(),Rs(e.target)&&(Hn=e),e};Le.core={_getVelocityProp:Mv,_inputObserver:r5,_scrollers:Ne,_proxies:Yr,bridge:{ss:function(){ar||Os("scrollStart"),ar=Cn()},ref:function(){return En}}};qC()&&de.registerPlugin(Le);/*!
 * SplitText 3.13.0
 * https://gsap.com
 *
 * @license Copyright 2025, GreenSock. All rights reserved. Subject to the terms at https://gsap.com/standard-license.
 * @author: Jack Doyle
 */let xu,_l,Uv,x7=()=>Uv||h1.register(window.gsap),yj=typeof Intl<"u"?new Intl.Segmenter:0,Om=n=>typeof n=="string"?Om(document.querySelectorAll(n)):"length"in n?Array.from(n):[n],bj=n=>Om(n).filter(e=>e instanceof HTMLElement),Bv=[],Z0=function(){},v7=/\s+/g,wj=new RegExp("\\p{RI}\\p{RI}|\\p{Emoji}(\\p{EMod}|\\u{FE0F}\\u{20E3}?|[\\u{E0020}-\\u{E007E}]+\\u{E007F})?(\\u{200D}\\p{Emoji}(\\p{EMod}|\\u{FE0F}\\u{20E3}?|[\\u{E0020}-\\u{E007E}]+\\u{E007F})?)*|.","gu"),_j={left:0,top:0,width:0,height:0},Sj=(n,e)=>{if(e){let r=new Set(n.join("").match(e)||Bv),o=n.length,a,l,u,f;if(r.size)for(;--o>-1;){l=n[o];for(u of r)if(u.startsWith(l)&&u.length>l.length){for(a=0,f=l;u.startsWith(f+=n[o+ ++a])&&f.length<u.length;);if(a&&f.length===u.length){n[o]=u,n.splice(o+1,a);break}}}}return n},jj=n=>window.getComputedStyle(n).display==="inline"&&(n.style.display="inline-block"),Sl=(n,e,r)=>e.insertBefore(typeof n=="string"?document.createTextNode(n):n,r),$v=(n,e,r)=>{let o=e[n+"sClass"]||"",{tag:a="div",aria:l="auto",propIndex:u=!1}=e,f=n==="line"?"block":"inline-block",m=o.indexOf("++")>-1,p=g=>{let v=document.createElement(a),y=r.length+1;return o&&(v.className=o+(m?" "+o+y:"")),u&&v.style.setProperty("--"+n,y+""),l!=="none"&&v.setAttribute("aria-hidden","true"),a!=="span"&&(v.style.position="relative",v.style.display=f),v.textContent=g,r.push(v),v};return m&&(o=o.replace("++","")),p.collection=r,p},y7=(n,e,r,o)=>{let a=$v("line",r,o),l=window.getComputedStyle(n).textAlign||"left";return(u,f)=>{let m=a("");for(m.style.textAlign=l,n.insertBefore(m,e[u]);u<f;u++)m.appendChild(e[u]);m.normalize()}},o5=(n,e,r,o,a,l,u,f,m,p)=>{var g;let v=Array.from(n.childNodes),y=0,{wordDelimiter:b,reduceWhiteSpace:S=!0,prepareText:j}=e,E=n.getBoundingClientRect(),C=E,M=!S&&window.getComputedStyle(n).whiteSpace.substring(0,3)==="pre",D=0,R=r.collection,k,N,O,U,P,Z,W,Y,oe,ie,le,V,I,te,se,A,X,ne;for(typeof b=="object"?(O=b.delimiter||b,N=b.replaceWith||""):N=b===""?"":b||" ",k=N!==" ";y<v.length;y++)if(U=v[y],U.nodeType===3){for(se=U.textContent||"",S?se=se.replace(v7," "):M&&(se=se.replace(/\n/g,N+`
`)),j&&(se=j(se,n)),U.textContent=se,P=N||O?se.split(O||N):se.match(f)||Bv,X=P[P.length-1],Y=k?X.slice(-1)===" ":!X,X||P.pop(),C=E,W=k?P[0].charAt(0)===" ":!P[0],W&&Sl(" ",n,U),P[0]||P.shift(),Sj(P,m),l&&p||(U.textContent=""),oe=1;oe<=P.length;oe++)if(A=P[oe-1],!S&&M&&A.charAt(0)===`
`&&((g=U.previousSibling)==null||g.remove(),Sl(document.createElement("br"),n,U),A=A.slice(1)),!S&&A==="")Sl(N,n,U);else if(A===" ")n.insertBefore(document.createTextNode(" "),U);else{if(k&&A.charAt(0)===" "&&Sl(" ",n,U),D&&oe===1&&!W&&R.indexOf(D.parentNode)>-1?(Z=R[R.length-1],Z.appendChild(document.createTextNode(o?"":A))):(Z=r(o?"":A),Sl(Z,n,U),D&&oe===1&&!W&&Z.insertBefore(D,Z.firstChild)),o)for(le=yj?Sj([...yj.segment(A)].map(re=>re.segment),m):A.match(f)||Bv,ne=0;ne<le.length;ne++)Z.appendChild(le[ne]===" "?document.createTextNode(" "):o(le[ne]));if(l&&p){if(se=U.textContent=se.substring(A.length+1,se.length),ie=Z.getBoundingClientRect(),ie.top>C.top&&ie.left<=C.left){for(V=n.cloneNode(),I=n.childNodes[0];I&&I!==Z;)te=I,I=I.nextSibling,V.appendChild(te);n.parentNode.insertBefore(V,n),a&&jj(V)}C=ie}(oe<P.length||Y)&&Sl(oe>=P.length?" ":k&&A.slice(-1)===" "?" "+N:N,n,U)}n.removeChild(U),D=0}else U.nodeType===1&&(u&&u.indexOf(U)>-1?(R.indexOf(U.previousSibling)>-1&&R[R.length-1].appendChild(U),D=U):(o5(U,e,r,o,a,l,u,f,m,!0),D=0),a&&jj(U))};const a5=class s5{constructor(e,r){this.isSplit=!1,x7(),this.elements=bj(e),this.chars=[],this.words=[],this.lines=[],this.masks=[],this.vars=r,this._split=()=>this.isSplit&&this.split(this.vars);let o=[],a,l=()=>{let u=o.length,f;for(;u--;){f=o[u];let m=f.element.offsetWidth;if(m!==f.width){f.width=m,this._split();return}}};this._data={orig:o,obs:typeof ResizeObserver<"u"&&new ResizeObserver(()=>{clearTimeout(a),a=setTimeout(l,200)})},Z0(this),this.split(r)}split(e){this.isSplit&&this.revert(),this.vars=e=e||this.vars||{};let{type:r="chars,words,lines",aria:o="auto",deepSlice:a=!0,smartWrap:l,onSplit:u,autoSplit:f=!1,specialChars:m,mask:p}=this.vars,g=r.indexOf("lines")>-1,v=r.indexOf("chars")>-1,y=r.indexOf("words")>-1,b=v&&!y&&!g,S=m&&("push"in m?new RegExp("(?:"+m.join("|")+")","gu"):m),j=S?new RegExp(S.source+"|"+wj.source,"gu"):wj,E=!!e.ignore&&bj(e.ignore),{orig:C,animTime:M,obs:D}=this._data,R;return(v||y||g)&&(this.elements.forEach((k,N)=>{C[N]={element:k,html:k.innerHTML,ariaL:k.getAttribute("aria-label"),ariaH:k.getAttribute("aria-hidden")},o==="auto"?k.setAttribute("aria-label",(k.textContent||"").trim()):o==="hidden"&&k.setAttribute("aria-hidden","true");let O=[],U=[],P=[],Z=v?$v("char",e,O):null,W=$v("word",e,U),Y,oe,ie,le;if(o5(k,e,W,Z,b,a&&(g||b),E,j,S,!1),g){let V=Om(k.childNodes),I=y7(k,V,e,P),te,se=[],A=0,X=V.map(re=>re.nodeType===1?re.getBoundingClientRect():_j),ne=_j;for(Y=0;Y<V.length;Y++)te=V[Y],te.nodeType===1&&(te.nodeName==="BR"?(se.push(te),I(A,Y+1),A=Y+1,ne=X[A]):(Y&&X[Y].top>ne.top&&X[Y].left<=ne.left&&(I(A,Y),A=Y),ne=X[Y]));A<Y&&I(A,Y),se.forEach(re=>{var ce;return(ce=re.parentNode)==null?void 0:ce.removeChild(re)})}if(!y){for(Y=0;Y<U.length;Y++)if(oe=U[Y],v||!oe.nextSibling||oe.nextSibling.nodeType!==3)if(l&&!g){for(ie=document.createElement("span"),ie.style.whiteSpace="nowrap";oe.firstChild;)ie.appendChild(oe.firstChild);oe.replaceWith(ie)}else oe.replaceWith(...oe.childNodes);else le=oe.nextSibling,le&&le.nodeType===3&&(le.textContent=(oe.textContent||"")+(le.textContent||""),oe.remove());U.length=0,k.normalize()}this.lines.push(...P),this.words.push(...U),this.chars.push(...O)}),p&&this[p]&&this.masks.push(...this[p].map(k=>{let N=k.cloneNode();return k.replaceWith(N),N.appendChild(k),k.className&&(N.className=k.className.replace(/(\b\w+\b)/g,"$1-mask")),N.style.overflow="clip",N}))),this.isSplit=!0,_l&&(f?_l.addEventListener("loadingdone",this._split):_l.status==="loading"&&console.warn("SplitText called before fonts loaded")),(R=u&&u(this))&&R.totalTime&&(this._data.anim=M?R.totalTime(M):R),g&&f&&this.elements.forEach((k,N)=>{C[N].width=k.offsetWidth,D&&D.observe(k)}),this}revert(){var e,r;let{orig:o,anim:a,obs:l}=this._data;return l&&l.disconnect(),o.forEach(({element:u,html:f,ariaL:m,ariaH:p})=>{u.innerHTML=f,m?u.setAttribute("aria-label",m):u.removeAttribute("aria-label"),p?u.setAttribute("aria-hidden",p):u.removeAttribute("aria-hidden")}),this.chars.length=this.words.length=this.lines.length=o.length=this.masks.length=0,this.isSplit=!1,_l==null||_l.removeEventListener("loadingdone",this._split),a&&(this._data.animTime=a.totalTime(),a.revert()),(r=(e=this.vars).onRevert)==null||r.call(e,this),this}static create(e,r){return new s5(e,r)}static register(e){xu=xu||e||window.gsap,xu&&(Om=xu.utils.toArray,Z0=xu.core.context||Z0),!Uv&&window.innerWidth>0&&(_l=document.fonts,Uv=!0)}};a5.version="3.13.0";let h1=a5;Cm.registerPlugin(Le,h1);const Aj=({text:n,className:e="",delay:r=100,duration:o=.6,ease:a="power3.out",splitType:l="chars",from:u={opacity:0,y:40},to:f={opacity:1,y:0},threshold:m=.1,rootMargin:p="-100px",textAlign:g="center",onLetterAnimationComplete:v,style:y={}})=>{const b=B.useRef(null);return B.useEffect(()=>{const S=b.current;if(!S)return;const j=l==="lines";j&&(S.style.position="relative");const E=new h1(S,{type:l,absolute:j,linesClass:"split-line"});let C;switch(l){case"lines":C=E.lines;break;case"words":C=E.words;break;case"words, chars":C=[...E.words,...E.chars];break;default:C=E.chars}C.forEach(U=>{U.style.willChange="transform, opacity"});const M=(1-m)*100,D=/^(-?\d+)px$/.exec(p),R=D?parseInt(D[1],10):0,k=R<0?`-=${Math.abs(R)}px`:`+=${R}px`,N=`top ${M}%${k}`,O=Cm.timeline({scrollTrigger:{trigger:S,start:N,toggleActions:"play none none none",once:!0},smoothChildTiming:!0,onComplete:v});return O.set(C,{...u,immediateRender:!1,force3D:!0,color:y.color,textShadow:y.textShadow,letterSpacing:y.letterSpacing}),O.to(C,{...f,duration:o,ease:a,stagger:r/1e3,force3D:!0}),()=>{O.kill(),Le.getAll().forEach(U=>U.kill()),Cm.killTweensOf(C),E.revert()}},[n,r,o,a,l,u,f,m,p,v]),d.jsx("p",{ref:b,className:`split-parent ${e}`,style:{...y,textAlign:g,overflow:"hidden",display:"inline-block",whiteSpace:"normal",wordWrap:"break-word"},children:n})},Ta="#44b8f3",rn="#002147",vu=70,ph={hidden:{opacity:0,y:50},visible:{opacity:1,y:0,transition:{duration:.4,ease:"easeOut",when:"beforeChildren",staggerChildren:.05}}},Q0={hidden:{opacity:0,y:20},visible:{opacity:1,y:0,transition:{duration:.3,ease:"easeOut"}}},b7=w.div`
  width: 100vw;
  position: relative;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
  border-left: 0;
  border-right: 0;
  box-sizing: border-box;
  /* overflow: hidden; */ /* Temporarily removed to diagnose folder visibility */
  background-color: white;
  @media (max-width: 600px) {
    border-left: 0;
    border-right: 0;
  }
`,w7=w.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 2rem;
  width: 100%;
  @media (max-width: 768px) {
    padding: 0 0.5rem;
    width: 100vw;
  }
`,_7=w.section`
  position: relative;
  width: 100%;
  height: ${({$hasBanner:n})=>n?`calc(100vh - ${vu}px)`:`calc(100vh + ${vu}px)`};
  min-height: ${({$hasBanner:n})=>n?`calc(100vh - ${vu}px)`:`calc(100vh + ${vu}px)`};
  margin-top: ${({$hasBanner:n})=>n?"0":`-${vu}px`};
  background: url('/hero-home.jpeg') center/cover no-repeat;
  background-size: cover;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  padding: 0;
  z-index: 1;
  box-sizing: border-box;

  &::before {
    content: "";
    position: absolute;
    top: 0; left: 0; right: 0; bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 2;
    pointer-events: none;
  }

  > * {
    position: relative;
    z-index: 3;
  }

  @media (max-width: 768px) {
    min-height: calc(100vh + 70px);
    height: calc(100vh + 70px);
    padding: 0;
    align-items: center;
    justify-content: center;
    background-position: center center;
    background-size: cover;
    text-align: center;
    h1, h2, h3, h4, h5, h6, p, span, div {
      text-align: center !important;
      word-break: break-word;
    }
  }
`,S7=w.p`
  max-width: 760px;
  margin: 1.5rem auto 1.8rem;
  font-size: clamp(1.05rem, 2vw, 1.3rem);
  font-family: var(--andover-font-sans);
  color: #f9fbff;
  line-height: 1.7;
  text-shadow: 0 2px 12px rgba(0, 0, 0, 0.35);
`,j7=w.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  justify-content: center;
`,A7=w.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.65rem 1.5rem;
  border-radius: 999px;
  font-weight: 600;
  letter-spacing: 0.02em;
  font-size: 0.95rem;
  color: var(--andover-dark-blue, #002147);
  background: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.7);
  text-decoration: none;
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 24px rgba(0, 33, 71, 0.28);
  }
`,T7=w.section`
  margin: 4rem 0;
  padding: 2rem;
  background: white;
  border-radius: 1rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  position: relative;
  overflow: hidden;
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 1.5rem;
  border: 2px dotted ${Ta};
  @media (max-width: 768px) {
    margin: 1rem 0;
    padding: 0.5rem 0.2rem;
    display: flex;
    flex-direction: column;
    gap: 0.7rem;
    border-width: 1.5px;
  }
`,E7=w.div`
  margin: 2.5rem auto 3.2rem;
  padding: 1.2rem 1.6rem;
  background: var(--andover-accent, #ffffff);
  border-radius: 1rem;
  border: 1px solid rgba(0, 33, 71, 0.14);
  box-shadow: 0 12px 32px rgba(0, 33, 71, 0.12);
  max-width: 960px;
  color: var(--andover-dark-blue);
  text-align: center;
  font-size: 1.05rem;
  font-family: var(--andover-font-sans);

  @media (max-width: 768px) {
    margin: -1.5rem auto 2.2rem;
    padding: 1rem 1.2rem;
    font-size: 0.98rem;
  }
`,C7=w.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.3rem 0.75rem;
  border-radius: 999px;
  background: rgba(0, 33, 71, 0.08);
  color: var(--andover-dark-blue);
  font-weight: 600;
  font-size: 0.75rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: 0.6rem;
`,M7=w.div`
  border-right: 1px dashed ${Ta};
  border-bottom: 1px dashed ${Ta};
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-family: var(--andover-font-serif);
  color: ${rn};
  text-align: center;
  grid-column: ${n=>n.gridColumn||"span 3"};
  grid-row: ${n=>n.gridRow||"auto"};

  @media (max-width: 768px) {
    grid-column: span 3;
    padding: 1rem;
  }
  @media (max-width: 600px) {
    grid-column: unset !important;
    grid-row: unset !important;
    width: 100%;
    border-right: none;
    border-bottom: 1px dashed ${Ta};
    border-radius: 0.7rem;
    margin-bottom: 0.5rem;
    padding: 0.7rem 0.2rem;
    font-size: 0.98rem;
    min-width: 0;
    box-shadow: 0 1px 2px rgba(0,0,0,0.04);
    &:last-child {
      border-bottom: none;
      margin-bottom: 0;
    }
  }
`,D7=w.div`
  font-size: 3rem;
  margin-bottom: 0.8rem;
  color: ${rn};
`,Tj=w.div`
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 0.4rem;
  color: ${rn};
  font-family: 'Roboto', var(--andover-font-sans);
`,Ej=w.div`
  font-size: 1rem;
  text-align: center;
  color: ${rn};
  font-family: var(--andover-font-sans);
`,k7=({percentage:n})=>{const r=2*Math.PI*45,o=r-n/100*r;return d.jsxs("svg",{width:"100",height:"100",viewBox:"0 0 100 100",style:{transform:"rotate(-90deg)",marginBottom:"0.8rem"},children:[d.jsx("circle",{cx:"50",cy:"50",r:45,fill:"none",stroke:rn,strokeWidth:"10"}),d.jsx(nr.circle,{cx:"50",cy:"50",r:45,fill:"none",stroke:Ta,strokeWidth:"10",strokeLinecap:"round",strokeDasharray:r,initial:{strokeDashoffset:r},animate:{strokeDashoffset:o},transition:{duration:.5,ease:"easeOut"}})]})},R7=w.div`
  font-size: 1.3rem;
  font-family: 'Roboto', var(--andover-font-sans);
  font-weight: 700;
  color: ${rn};
  margin-bottom: 0.4rem;
  letter-spacing: 0.02em;
  text-align: center;
`,z7=w.div`
  font-size: 0.8rem;
  color: ${rn};
  text-align: center;
  font-family: var(--andover-font-sans);
`,O7=()=>d.jsx("span",{children:"🌐"}),N7=()=>d.jsx("span",{children:"🇺🇳"}),L7=()=>d.jsx("span",{children:"🏛️"}),U7=()=>d.jsx("span",{children:"📖"}),B7=()=>d.jsx("span",{children:"✋"}),$7=()=>d.jsx("span",{children:"🏙️"}),P7=()=>d.jsx("span",{role:"img","aria-label":"money",children:"💸"}),V7=[{id:1,type:"pie",percentage:46,label:"Members",number:"26,927",pieLabel:"49% Male, 48% Female, 3% Others",gridColumn:"span 3",gridRow:"1"},{id:2,type:"icon",icon:d.jsx(O7,{}),label:"Countries",number:"161",gridColumn:"span 3",gridRow:"1"},{id:3,type:"icon",icon:d.jsx(N7,{}),label:"Intergovermental Bodies Engaged",number:"37",gridColumn:"span 3",gridRow:"1"},{id:4,type:"icon",icon:d.jsx(L7,{}),label:"Year of Founding",number:"2021",gridColumn:"span 3",gridRow:"1"},{id:6,type:"icon",icon:d.jsx(B7,{}),label:"Inputs,Statements<br/>and Interventions Produced in 2024",number:"32",gridColumn:"span 3",gridRow:"2"},{id:7,type:"icon",icon:d.jsx(U7,{}),label:"Programs",number:"12",gridColumn:"span 3",gridRow:"2"},{id:8,type:"icon",icon:d.jsx($7,{}),label:"Raised in 2024",number:"$24K",gridColumn:"span 3",gridRow:"2"},{id:5,type:"icon",icon:d.jsx(P7,{}),label:"Membership Fee",number:"$0",gridColumn:"span 3",gridRow:"2"}],F7=w(nr.section)`
  margin: 4rem 0;
  padding: 4rem;
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 2rem;
  background: white;
  border-radius: 1rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  position: relative;
  overflow: hidden;
  @media (max-width: 768px) {
    padding: 1rem 0.2rem;
    grid-template-columns: 1fr;
    gap: 1rem;
    margin: 1.5rem 0;
    display: flex;
    flex-direction: column;
  }
`,H7=w.h2`
  grid-column: 1 / -1;
  font-size: 2.5rem;
  margin-bottom: 3rem;
  color: ${rn};
  font-family: var(--andover-font-serif);
  text-align: center;
`,Y7=w.div`
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 3rem;
  justify-items: center;
  margin-bottom: 3rem;
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1rem;
    margin-bottom: 1.2rem;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
`,J0=w.div`
  grid-column: span 4;
  text-align: center;
  color: ${rn};
  padding: 1.5rem;
  background: white;
  border-radius: 0.75rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);

  @media (max-width: 768px) {
    grid-column: span 12;
  }
  @media (max-width: 600px) {
    grid-column: span 1;
    padding: 0.7rem 0.2rem;
    font-size: 0.98rem;
  }

  h3 {
    font-family: var(--andover-font-serif);
    font-size: 1.4rem;
    font-weight: 700;
    margin-bottom: 1rem;
    color: ${rn};
  }

  p {
    font-family: var(--andover-font-sans);
    font-size: 1.1rem;
    margin: 0;
    color: ${rn};
    line-height: 1.6;
  }
`,G7=w.div`
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 3rem;
  padding: 0 4rem;
  align-items: stretch;
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    padding: 0 0.5rem;
    gap: 1rem;
    display: flex;
    flex-direction: column;
  }
`,I7=w(nr.section)`
  margin: 4rem 0; /* Add margin to the section */
  background: white; /* Add white background */
  border-radius: 1rem; /* Add rounded corners */
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06); /* Add shadow */
  overflow: hidden;
`,q7=w.div`
  grid-column: span 6;
  min-width: 0;
  img {
    width: 100%;
    height: auto;
    object-fit: cover;
    @media (max-width: 768px) {
      max-width: 100vw;
      width: 100vw;
      height: auto;
      object-fit: cover;
      display: block;
      margin: 0 auto;
    }
  }
`,X7=w.div`
  grid-column: span 6;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;

  @media (max-width: 768px) {
    grid-column: span 12;
  }
  @media (max-width: 600px) {
    grid-column: span 1;
    gap: 1rem;
  }
`,W7=w.div`
  text-transform: uppercase; /* Equivalent to uppercase */
  font-size: 0.875rem; /* Equivalent to text-sm */
  letter-spacing: 0.05em; /* Equivalent to tracking-wider */
  color: #a0a0a0; /* Equivalent to text-gray-400 */
  margin-bottom: 2rem; /* Space below the header */
`,K7=w.div`
  cursor: pointer;
  border: 1.5px solid #e0e0e0;
  border-radius: 0.75rem;
  padding: 1.5rem;
  transition: all 300ms ease-in-out;
  background-color: white;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);

  border-left: ${({$isHovered:n})=>n?`4px solid ${Ta}`:"1.5px solid #e0e0e0"};

  h3 {
    font-size: 1.5rem;
    font-weight: 600;
    color: #333;
    letter-spacing: -0.025em;
    margin-bottom: 0.75rem;
    transition: color 300ms ease-in-out;
  }
/* This is the new part for the link */
  h3 a {
    color: inherit;
    text-decoration: none;
  }
  p {
    font-size: 1rem;
    color: #777;
    margin-top: 0.5rem;
    line-height: 1.6;
  }

  &:hover {
    border-color: ${Ta};
    background-color: #f9f9f9;
    transform: translateY(-2px);
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    
    h3 {
      color: ${Ta};
    }
  }
`,Z7=w(nr.section)`
  margin: 4rem 0;
  padding: 4rem;
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 2rem;
  background: white;
  border-radius: 1rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  position: relative;
  overflow: hidden;

  @media (max-width: 768px) {
    padding: 2rem;
  }
  @media (max-width: 600px) {
    padding: 1rem 0.2rem;
    margin: 1.5rem 0;
  }
`,Q7=w.h2`
  grid-column: 1 / -1;
  font-size: 2rem;
  margin-bottom: 2rem;
  color: ${rn};
  font-family: var(--andover-font-serif);
`,J7=w.div`
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 2rem;
  justify-content: center;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`,eU=w.div`
  background: white;
  border-radius: 1rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  transition: transform 300ms ease-in-out;

  &:hover {
    transform: translateY(-4px);
  }

  @media (max-width: 600px) {
    border-radius: 0.5rem;
    box-shadow: 0 2px 4px rgba(0,0,0,0.08);
  }
`,tU=w.div`
  background: url(${n=>n.imageSrc||"https://via.placeholder.com/260x140?text=News"}) center/cover no-repeat;
  height: 140px;

  @media (max-width: 600px) {
    height: 120px;
  }
`,nU=w.div`
  padding: 1.5rem;
  color: ${rn};

  h3 {
    font-family: var(--andover-font-serif);
    font-size: 1.2rem;
    margin-bottom: 0.75rem;
    color: ${rn};
  }

  p {
    font-family: var(--andover-font-sans);
    font-size: 1rem;
    margin: 0;
    color: ${rn};
    line-height: 1.6;
  }

  @media (max-width: 600px) {
    padding: 0.7rem 0.2rem;
    h3 { font-size: 1rem; }
    p { font-size: 0.95rem; }
  }
`,iU=w(nr.section)`
  margin: 4rem 0 0 0; /* Removed bottom margin */
  padding: 4rem;
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 2rem;
  background: white;
  border-radius: 1rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  position: relative;
  overflow: hidden;

  @media (max-width: 768px) {
    padding: 2rem;
  }
  @media (max-width: 600px) {
    padding: 1rem 0.2rem;
    margin: 1.5rem 0 0 0;
  }
`,rU=w.h2`
  grid-column: 1 / -1;
  font-size: 2rem;
  margin-bottom: 2rem;
  color: ${rn};
  font-family: var(--andover-font-serif);
`,oU=w.div`
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 2rem;
  justify-content: center;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`,aU=w.a`
  display: block;
  position: relative;
  border-radius: 1rem;
  overflow: hidden;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  transition: transform 300ms ease-in-out;
  color: ${rn};
  text-decoration: none;
  background: #fff; /* Or use ${rn} for a dark card */
  padding-top: 3px;
  padding-bottom: 3px;
  padding-left: 1.25rem;
  padding-right: 1.25rem;
  width: 100%;
  box-sizing: border-box;

  &:hover {
    transform: translateY(-10px);
    color: #000;
  }

  @media (max-width: 600px) {
    border-radius: 0.5rem;
    padding: 0.5rem 0.2rem;
    width: 100%;
  }
`,sU=w.div`
  padding: 0; /* Or a small value if you want a little horizontal gap */
  position: static; /* Remove absolute positioning if present */
  background: white;

  @media (max-width: 600px) {
    padding: 0.5rem 0.2rem;
  }
`,lU=w.h4`
  font-family: var(--andover-font-serif);
  font-size: 1.2rem;
  font-weight: 700;
  margin: 0 0 0.5rem 0;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  @media (max-width: 600px) {
    font-size: 1rem;
  }
`,cU=w.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.5rem;
  font-family: var(--andover-font-sans);
  font-size: 0.875rem;
  margin-bottom: 1rem;
  opacity: 0.9;
  color:rgb(54, 59, 54);

  @media (max-width: 600px) {
    font-size: 0.85rem;
    gap: 0.2rem;
    margin-bottom: 0.5rem;
  }
`,uU=w.div`
  background-color: rgba(165, 156, 156, 0.9);
  color: ${rn};
  padding: 0.5rem 1rem;
  border-radius: 9999px;
  font-family: var(--andover-font-sans);
  font-weight: 600;
  font-size: 0.875rem;
  transition: background-color 0.2s;
  width: fit-content;
  margin-top: 1rem;

  &:hover {
    background-color: white;
  }

  @media (max-width: 600px) {
    font-size: 0.9rem;
    padding: 0.4rem 0.7rem;
    margin-top: 0.5rem;
  }
`,dU=[{title:"DMUN Moot Court 2025",date:"Jun 28, 2025",mode:"Online",imageUrl:"/moot-court.jpeg",link:"https://mymun.com/conferences/dmun-moot-court-2025"},{title:"The DMUN Foundation Sustainability Forum",date:"Jul 12, 2025",mode:"Online",imageUrl:"/sustainability-forum.jpeg",link:"https://mymun.com/conferences/dmunsf-2025"},{title:"DMUN ANNUAL MEETINGS 2025",date:"Jul 19, 2025",mode:"Online",imageUrl:"/annual-meetings.jpeg",link:"https://mymun.com/conferences/dmun-debate-2025"},{title:"DMUN Debate 2025",date:"Jul 15, 2025",mode:"Online",imageUrl:"/debate.jpeg",link:"https://mymun.com/conferences/dmun-debate-2025"}],ex=[{id:1,title:"Programs",path:"/programs",subtext:"Our immersive initiatives empower students to engage with diplomacy, leadership, and public speaking — preparing them for impact far beyond the classroom.",imageUrl:"/programshome.jpeg"},{id:2,title:"Advocacy",path:"/advocacy",subtext:"We champion youth voices by equipping students with the tools to articulate ideas, challenge norms, and represent communities with confidence and clarity.",imageUrl:"advocacy.jpeg"},{id:3,title:"Research",path:"/research",subtext:"From policy papers to global simulations, students explore complex issues through inquiry, collaboration, and innovation — fostering real-world readiness.",imageUrl:"/researchhome.jpeg"},{id:4,title:"Integrity",path:"/integrity",subtext:"Grounded in ethics and empathy, our mission is to cultivate principled leaders who lead with purpose and act with responsibility in every forum they enter.",imageUrl:"/integrityhome.jpeg"}],fU=[{id:1,title:"YouthCubed Nominates 2 Global Youth Representatives for the Summit of the Future",summary:"View photos, videos and a recap of the Summit of the Future.",imageUrl:"/Article-1.jpeg",path:"/newsroom/1"},{id:2,title:"DMUN Foundation @ FfD4",summary:"Learn more about our invitation by the UNGA President to participate in the Fourth International Conference on Financing for Development.",imageUrl:"/Article-2.jpeg",path:"/newsroom/2"},{id:3,title:"COP28 UAE",summary:"Learn more about our engagement at COP28 UAE as a youth-led civil society stakeholder.",imageUrl:"/Article-3.jpeg",path:"/newsroom/3"}],hU=()=>{var C;const[n,e]=B.useState(ex[0].imageUrl),[r,o]=B.useState(null),{activeRule:a,personaKey:l}=Gm(),u=((C=a==null?void 0:a.copy)==null?void 0:C.home)||{},f=u.heroLine1||"Representing Youth,",m=u.heroLine2||"Building Leaders.",p=u.heroSubheading||"",g=u.heroCtaText,v=u.heroCtaHref,y=u.heroCallout,b=v?/^https?:/i.test(v):!1,S=b?{href:v,target:"_blank",rel:"noopener noreferrer"}:{to:v||"#"},j=(a==null?void 0:a.label)||l,E=!!(a!=null&&a.banner&&a.banner.message);return d.jsxs(b7,{children:[d.jsx(_7,{className:"dmun-hero-section",$hasBanner:E,children:d.jsxs("div",{className:"dmun-hero-text",style:{textAlign:"center"},children:[d.jsx(Aj,{text:f,delay:100,duration:.6,ease:"power3.out",splitType:"words, chars",from:{opacity:0,y:40},to:{opacity:1,y:0},threshold:.1,rootMargin:"-100px",style:{position:"relative",zIndex:3,color:"#FFFFFF",fontSize:"6vw",fontFamily:"Benton Sans Bold, var(--andover-font-sans)",fontWeight:700,letterSpacing:"3px",textShadow:"none",textTransform:"uppercase",lineHeight:1.2}}),d.jsx("br",{}),d.jsx(Aj,{text:m,delay:100,duration:.6,ease:"power3.out",splitType:"words, chars",from:{opacity:0,y:40},to:{opacity:1,y:0},threshold:.1,rootMargin:"-100px",style:{position:"relative",zIndex:3,color:"#FFFFFF",fontSize:"6vw",fontFamily:"Benton Sans Bold, var(--andover-font-sans)",fontWeight:700,letterSpacing:"3px",textShadow:"none",textTransform:"uppercase",lineHeight:1.2,marginTop:"-5vw"}}),p&&d.jsx(S7,{children:p}),g&&v&&d.jsx(j7,{children:d.jsx(A7,{as:b?"a":Rt,...S,children:g})})]})}),d.jsxs(w7,{children:[y&&d.jsxs(E7,{children:[d.jsx(C7,{children:j}),d.jsx("div",{children:y})]}),d.jsx(T7,{children:V7.map(M=>d.jsxs(M7,{style:{gridColumn:M.gridColumn,gridRow:M.gridRow},children:[M.type==="pie"&&d.jsxs(d.Fragment,{children:[d.jsx(k7,{percentage:M.percentage}),d.jsx(R7,{children:M.pieLabel}),M.subLabel&&d.jsx(z7,{children:M.subLabel})]}),M.type==="icon"&&d.jsx(D7,{children:M.icon}),(M.type==="icon"||M.type==="text"||M.type==="pie")&&d.jsxs(d.Fragment,{children:[(M.type==="icon"||M.type==="text")&&d.jsx(Tj,{dangerouslySetInnerHTML:{__html:M.number}}),(M.type==="icon"||M.type==="text")&&d.jsx(Ej,{dangerouslySetInnerHTML:{__html:M.label}}),M.id===1&&d.jsxs(d.Fragment,{children:[d.jsx(Tj,{dangerouslySetInnerHTML:{__html:M.number}}),d.jsx(Ej,{dangerouslySetInnerHTML:{__html:M.label}})]})]})]},M.id))}),d.jsx(I7,{initial:"hidden",whileInView:"visible",viewport:{once:!0,amount:.3},variants:ph,children:d.jsxs(G7,{children:[d.jsx(q7,{children:d.jsx("img",{src:n,alt:""})}),d.jsxs(X7,{children:[d.jsx(W7,{children:"At a Glance"}),ex.map(M=>d.jsxs(K7,{$isHovered:r===M.id,onMouseEnter:()=>{e(M.imageUrl),o(M.id)},onMouseLeave:()=>{e(ex[0].imageUrl),o(null)},children:[d.jsx("h3",{children:d.jsx(Rt,{to:M.path,children:M.title})}),d.jsx("p",{children:M.subtext})]},M.id))]})]})}),d.jsxs(F7,{initial:"hidden",whileInView:"visible",viewport:{once:!0,amount:.3},variants:ph,children:[d.jsx(H7,{children:"The DMUN Difference"}),d.jsxs(Y7,{children:[d.jsxs(nr.div,{variants:Q0,children:[" ",d.jsx(N0,{imageSrc:"/dmundifference.jpeg",imageAlt:"Student 1",title:"Free",text:"The day begins bright and early with morning classes and engaging discussions.",containerHeight:"300px",containerWidth:"300px",imageHeight:"300px",imageWidth:"300px",rotateAmplitude:5,scaleOnHover:1.05,boxShadow:"0 8px 16px rgba(0,0,0,0.2)",borderRadius:"10px"})]}),d.jsxs(nr.div,{variants:Q0,children:[" ",d.jsx(N0,{imageSrc:"/online.jpeg",imageAlt:"Student 2",title:"Free",text:"After classes, students participate in a wide range of extracurricular activities.",containerHeight:"300px",containerWidth:"300px",imageHeight:"300px",imageWidth:"300px",rotateAmplitude:5,scaleOnHover:1.05,boxShadow:"0 8px 16px rgba(0,0,0,0.2)",borderRadius:"10px"})]}),d.jsxs(nr.div,{variants:Q0,children:[" ",d.jsx(N0,{imageSrc:"/youth-led.jpeg",imageAlt:"Student 3",title:"Evening Programs",text:"Evenings are filled with study groups, club meetings, and social events.",containerHeight:"300px",containerWidth:"300px",imageHeight:"300px",imageWidth:"300px",rotateAmplitude:5,scaleOnHover:1.05,boxShadow:"0 8px 16px rgba(0,0,0,0.2)",borderRadius:"10px"})]})]}),d.jsxs(J0,{children:[d.jsx("h3",{children:"Free"}),d.jsx("p",{children:"Access to DMUN is completely free — because opportunity should never come with a price tag. We believe every student deserves a seat at the table, regardless of background."})]}),d.jsxs(J0,{children:[d.jsx("h3",{children:"Youth Led"}),d.jsx("p",{children:"DMUN is built by students, for students. From designing agendas to leading sessions, young voices shape every step — making leadership real, not rehearsed."})]}),d.jsxs(J0,{children:[d.jsx("h3",{children:"Online"}),d.jsx("p",{children:"Our online platform connects students across the globe in real time. With accessibility at its core, DMUN removes barriers and brings diplomacy to your screen."})]})]}),d.jsxs(Z7,{initial:"hidden",whileInView:"visible",viewport:{once:!0,amount:.3},variants:ph,children:[d.jsx(Q7,{children:d.jsx(Rt,{to:"/newsroom",style:{color:"black",textDecoration:"none"},children:"DMUN NEWS"})}),d.jsx(J7,{children:fU.map(M=>d.jsxs(eU,{children:[d.jsx(tU,{imageSrc:M.imageUrl}),d.jsxs(nU,{children:[d.jsx("h3",{children:d.jsx(Rt,{to:M.path,style:{color:"inherit",textDecoration:"none"},children:M.title})}),d.jsx("p",{children:M.summary})]})]},M.id))})]}),d.jsxs(iU,{initial:"hidden",whileInView:"visible",viewport:{once:!0,amount:.3},variants:ph,children:[d.jsx(rU,{children:"Upcoming Events"}),d.jsx(oU,{children:dU.map((M,D)=>d.jsx(aU,{href:M.link,imageSrc:M.imageUrl,children:d.jsxs(sU,{children:[d.jsx(lU,{children:M.title}),d.jsxs(cU,{children:[d.jsx("span",{children:M.mode}),d.jsx("span",{children:M.date})]}),d.jsx(uU,{children:"Apply Now"})]})},D))})]})]})]})},Ed="#44b8f3",za="#002147",sr="#97e1e6",l5="#E7F1FA",c5="#555",mU="#FFD700",pU=w.section`
  position: relative;
  width: 100vw;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
  height: 350px;
  background: url('/Youth-Advocacy.png') center/cover no-repeat;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  z-index: 1;
  &::before {
    content: " ";
    position: absolute;
    top: 0; left: 0; right: 0; bottom: 0;
    background-color: rgba(0,0,0,0.4);
    z-index: 2;
  }
  @media (max-width: 768px) {
    height: 200px;
    min-height: 200px;
    max-height: 200px;
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center center;
  }
`,gU=w.h1`
  position: relative;
  z-index: 3;
  color: #fff !important;
  font-size: 4vw;
  font-family: var(--andover-font-serif);
  font-weight: 400;
  letter-spacing: 0.01em;
  text-shadow: 0 2px 8px #0008;
  text-align: center;
  padding-left: 3vw;
  padding-right: 3vw;
  @media (max-width: 768px) {
    font-size: 1.5rem;
    padding-left: 1rem;
    padding-right: 1rem;
    text-align: center;
    word-break: break-word;
  }
`,xU=w.div`
  border-left: 17px solid ${Ed}; /* Set border to 17px */
  border-right: 17px solid ${Ed}; /* Set border to 17px */
  box-sizing: border-box; /* Include border in element's total width */
  padding-left: 20px; /* Add some padding inside the border */
  padding-right: 20px; /* Add some padding inside the border */
  overflow: hidden; /* Prevent content from overflowing the border */
`,vU=w.main`
  display: flex;
  flex-wrap: wrap;
  gap: 3rem;
  margin: 2.5rem 0 0 0;
  align-items: flex-start;
  padding-left: 15vw;
  padding-right: 15vw;
  border: none; /* Ensure no border on Main */
  background-color: ${l5}; /* Set background to match page color */
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1.5rem;
    padding-left: 1rem;
    padding-right: 1rem;
    margin: 1rem 0 0 0;
  }
`,yU=w.section`
  flex: 2 1 480px;
  min-width: 340px;
  font-size: 1.18rem;
  color: ${za};
  font-family: var(--andover-font-sans);
  padding-left: 0;
  padding-right: 0;
  border: none; /* Ensure no border on Left */
  @media (max-width: 768px) {
    min-width: auto;
    width: 100%;
    font-size: 1rem;
  }
`,bU=w.aside`
  flex: 1 1 320px;
  min-width: 260px;
  background: var(--andover-accent);
  border-radius: 1rem;
  padding: 2.5rem 1.5rem;
  box-shadow: 0 2px 8px #0001;
  height: fit-content;
  font-family: var(--andover-font-serif);
  color: ${za};
  margin-left: 0;
  border: none; /* Ensure no border on Right */
  @media (max-width: 768px) {
    min-width: auto;
    width: 100%;
    padding: 1.5rem 1rem;
  }
`,da=w.h2`
  font-size: 2rem;
  margin: 2.5rem 0 1.2rem 0;
  font-family: var(--andover-font-serif);
  color: ${za};
  border: none; /* Ensure no border on SectionTitle */
  scroll-margin-top: 100px; /* Adjust this value based on your header's height */
  @media (max-width: 768px) {
    font-size: 1.5rem;
    margin: 1.5rem 0 1rem 0;
    text-align: center;
  }
`,jl=w.div`
  font-size: 1.2rem;
  margin-bottom: 1.2rem;
  font-family: var(--andover-font-serif);
  color: ${za};
  border: none; /* Ensure no border on Fact */
  @media (max-width: 768px) {
    font-size: 1rem;
    margin-bottom: 1rem;
    text-align: center;
  }
`,u5=Sr`
  from { opacity: 0; transform: translateY(40px); }
  to { opacity: 1; transform: translateY(0); }
`,wU=w.section`
  width: 100vw;
  position: relative;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
  background: ${za};
  color: ${sr} !important;
  padding: 4rem 0 2.5rem 0;
  animation: ${u5} 0.8s cubic-bezier(0.4,0,0.2,1);
  box-sizing: border-box;
  padding-left: 0;
  padding-right: 0;
  border: none; /* Ensure no border on LeadershipSection */
  @media (max-width: 768px) {
    padding: 2rem 0 1.5rem 0;
  }
`,_U=w.div`
  width: 100%;
  margin: 0 auto;
  padding: 0;
  box-sizing: border-box;
  border: none; /* Ensure no border on LeadershipContainer */
`,SU=w.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
  border: none; /* Ensure no border on LeadershipTitleRow */
`,jU=w.h2`
  font-family: var(--andover-font-serif);
  font-size: 2rem;
  font-weight: 800;
  letter-spacing: 0.01em;
  color: ${sr} !important;
  margin: 0;
  text-align: center;
  border: none; /* Ensure no border on LeadershipTitle */
  @media (max-width: 768px) {
    font-size: 1.5rem;
  }
`;w.a`
  font-size: 1.4rem;
  letter-spacing: 0.9px;
  padding: 2rem 4rem;
  border: 1px solid ${sr};
  text-transform: uppercase;
  cursor: pointer;
  background: 0;
  transition: background 0.3s ease;
  max-width: 25rem;
  white-space: normal;
  text-align: center;
  text-decoration: none;
  color: ${sr} !important;
  font-family: var(--andover-font-sans);
  font-style: normal;
  font-stretch: extra-condensed;
  border-radius: 0;
  display: inline-block;
  margin-top: 2rem;
  margin-left: 0;
  &:hover {
    background: ${sr};
    color: ${za} !important;
  }
  @media (max-width: 768px) {
    font-size: 1.1rem;
    padding: 1.5rem 2rem;
    max-width: 20rem;
  }
`;const AU=w.div`
  font-family: var(--andover-font-sans);
  font-size: 1.25rem;
  color: #bfc5c9 !important;
  margin-bottom: 3.5rem;
  max-width: 900px;
  text-align: center;
  margin-left: auto;
  margin-right: auto;
  border: none; /* Ensure no border on LeadershipSubtitle */
  @media (max-width: 768px) {
    font-size: 1rem;
    margin-bottom: 2rem;
    padding: 0 1rem;
  }
`,TU=w.div`
  display: flex;
  justify-content: center;
  align-items: flex-start;
  gap: 3.5rem;
  margin-bottom: 2.5rem;
  animation: ${u5} 1.2s cubic-bezier(0.4,0,0.2,1);
  max-width: 1100px;
  margin-left: auto;
  margin-right: auto;
  box-sizing: border-box;
  overflow-x: auto;
  border: none; /* Ensure no border on LeadershipCardsRow */
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 2rem;
    margin-bottom: 1.5rem;
    align-items: center;
  }
`,tx=w.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 320px;
  background: transparent;
  color: ${sr} !important;
  box-sizing: border-box;
  text-align: center;
  border: none; /* Ensure no border on LeadershipCard */
  @media (max-width: 768px) {
    width: 280px;
  }
`,nx=w.div`
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: #6c7a89 url('https://via.placeholder.com/120x120?text=Photo') center/cover no-repeat;
  margin-bottom: 1.2rem;
  filter: ${({$isColor:n})=>n?"none":"grayscale(1) contrast(1.1)"};
  border: none; /* Ensure no border on LeaderImg */
  @media (max-width: 768px) {
    width: 100px;
    height: 100px;
    margin-bottom: 1rem;
  }
`,ix=w.div`
  font-family: var(--andover-font-serif);
  font-size: 1.25rem;
  font-weight: 700;
  color: ${sr} !important;
  margin-bottom: 0.2rem;
  text-align: center;
  border: none; /* Ensure no border on LeaderName */
  @media (max-width: 768px) {
    font-size: 1.1rem;
  }
`,rx=w.div`
  font-family: var(--andover-font-sans);
  font-size: 1.1rem;
  color: ${sr} !important;
  margin-bottom: 0.7rem;
  text-align: center;
  border: none; /* Ensure no border on LeaderRole */
  @media (max-width: 768px) {
    font-size: 1rem;
    margin-bottom: 0.5rem;
  }
`,ox=w.div`
  font-family: var(--andover-font-sans);
  font-size: 1.05rem;
  color: ${sr} !important;
  margin-bottom: 0.7rem;
  text-align: center;
  border: none; /* Ensure no border on LeaderDesc */
  @media (max-width: 768px) {
    font-size: 0.95rem;
    margin-bottom: 0.5rem;
  }
`,ax=w.a`
  color: ${sr} !important;
  text-decoration: none;
  font-family: var(--andover-font-sans);
  font-size: 1.1rem;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  transition: opacity 0.3s ease;

  &:hover {
    opacity: 0.8;
  }

  svg {
    width: 0.8rem; /* Adjusted for smaller arrow size */
    height: auto;
    margin-left: 0.3em; /* Space between text and arrow */
    vertical-align: middle;
    stroke: ${sr}; /* Match color to link */
    transform: translateY(-1px); /* Adjusted to raise the arrow by 2 points */
  }
`;w.span`
  color: ${sr};
  font-size: 2rem;
  position: absolute;
  bottom: 2.5rem;
  left: ${({right:n})=>n?"unset":"2.5rem"};
  right: ${({right:n})=>n?"2.5rem":"unset"};
  cursor: pointer;
  user-select: none;
  border: none; /* Ensure no border on NavArrow */
`;w.section`
  margin: 2.5rem 0;
  border: none; /* Ensure no border on LandAck */
`;const EU=w.section`
  border-left: 17px solid ${Ed}; /* Set all borders to 17px */
  border-right: 17px solid ${Ed}; /* Set all borders to 17px */
  width: 100%;
  background-color: ${l5}; /* Changed to blend with general page color */
  padding: 2.5rem 0; /* Reduced top padding to bring content higher */
  box-sizing: border-box;

  @media (max-width: 768px) {
    padding: 1.5rem 0;
  }
`,CU=w.div`
  max-width: 1200px; /* Constrain content width */
  margin: 0 auto; /* Center the content */
  padding: 0 3vw; /* Horizontal padding */

  @media (max-width: 768px) {
    padding: 0 2vw;
  }
`,MU=w.h2`
  font-family: var(--andover-font-serif);
  font-weight: bold;
  color: #000; /* Pure black as per image for heading */
  font-size: 2.5rem; /* Matches ~26-32px range */
  text-align: center;
  margin: -1rem 0 0 0; /* Adjusted margin-top to create more space */
  padding-top: 0rem; /* Already at its minimum, so no change */
  padding-bottom: 2rem; /* Adjusted bottom padding to bring links closer to heading */

  @media (max-width: 768px) {
    font-size: 2rem;
    padding-top: 0; /* Adjusted mobile padding */
    padding-bottom: 1rem; /* Adjusted mobile padding */
    margin-top: -0.75rem; /* Adjusted mobile margin-top */
  }
`,DU=w.nav`
  display: flex;
  justify-content: center;
  flex-wrap: wrap; /* Allow links to wrap on smaller screens */
  gap: 3.2rem; /* Further increased gap to visually match image */
  margin-bottom: 2rem; /* Increased space below links */
  margin-top: 0.5rem; /* Reduced top margin to bring links closer to heading */

  @media (max-width: 768px) {
    gap: 1.8rem; /* Adjusted mobile gap */
    margin-bottom: 2rem;
    flex-direction: column; /* Stack on very small screens */
    align-items: center;
  }
`,yu=w.a`
  font-family: var(--andover-font-sans);
  text-transform: uppercase;
  letter-spacing: 1px;
  font-weight: 600; /* Semibold */
  color: ${c5};
  text-decoration: none;
  white-space: nowrap; /* Prevent breaking for individual links */
  display: flex;
  align-items: center;
  gap: 0.3em; /* Space between text and arrow */
  transition: color 0.2s ease-in-out;
  font-size: 1rem; /* Adjusted font size for links */

  &:hover {
    text-decoration: underline;
    color: ${za}; /* Darker on hover */
  }
  @media (max-width: 768px) {
    font-size: 0.9rem;
    white-space: normal;
    text-align: center;
  }
`,kU=w.div`
  width: 65px; /* Adjusted width for icon */
  height: 65px; /* Adjusted height for icon */
  margin: 2rem auto 0.5rem auto; /* Adjusted bottom margin to create more space */
  display: flex;
  justify-content: center;
  align-items: center;

  svg {
    width: 100%;
    height: 100%;
    fill: ${mU};
  }
  @media (max-width: 768px) {
    width: 50px;
    height: 50px;
    margin: 1.5rem auto 0.5rem auto;
  }
`,bu=()=>d.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 14",fill:"none",stroke:"currentColor",strokeWidth:"4",strokeLinecap:"butt",strokeLinejoin:"miter",children:d.jsx("polyline",{points:"2 2 12 12 22 2"})}),wu=w.span`
  display: inline-block;
  font-size: 1.1rem; /* Keeping font-size for consistency if needed, but SVG sizing is primary */
  margin-left: 0.3em; /* Space between text and arrow */
  vertical-align: middle;

  svg {
    width: 1.2rem; /* Adjusted SVG width to match header's arrow size */
    height: auto;
    vertical-align: middle; /* Ensure aligned with text */
    stroke: ${c5}; /* Match color to subnav text */
    transform: translateY(-1px); /* Adjusted to raise the arrow by 2 points */
  }
`,RU=()=>d.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",children:d.jsx("path",{d:"M12 2L3 7v14h18V7L12 2zm0 2.236l7 3.889V9H5V6.125l7-3.889zM5 11h14v8H5v-8zm2 2h2v4H7v-4zm4 0h2v4h-2v-4zm4 0h2v4h-2v-4z"})}),zU=w(Rt)`
  display: inline-block;
  background-color: ${Ed};
  color: white;
  padding: 0.8rem 1.5rem;
  border-radius: 5px;
  text-decoration: none;
  font-family: var(--andover-font-sans);
  font-weight: 600;
  text-align: center;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: ${za};
  }
  @media (max-width: 768px) {
    padding: 0.7rem 1.2rem;
    font-size: 0.9rem;
    display: block;
    width: 100%;
    max-width: 200px;
    margin: 0 auto;
  }
`,OU=w.a`
  display: inline-block;
  background-color: black;
  color: white;
  padding: 0.8rem 1.5rem;
  border-radius: 5px;
  text-decoration: none;
  font-family: var(--andover-font-sans);
  font-weight: 600;
  text-align: center;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: #333;
  }
  @media (max-width: 768px) {
    padding: 0.7rem 1.2rem;
    font-size: 0.9rem;
    display: block;
    width: 100%;
    max-width: 200px;
    margin: 0 auto;
  }
`,NU=()=>d.jsxs(d.Fragment,{children:[d.jsx(pU,{children:d.jsx(gU,{children:"About Us"})}),d.jsx(EU,{children:d.jsxs(CU,{children:[d.jsx(kU,{children:d.jsx(RU,{})}),d.jsx(MU,{children:"ABOUT"}),d.jsxs(DU,{children:[d.jsxs(yu,{href:"#what-we-do",children:["What We Do ",d.jsx(wu,{children:d.jsx(bu,{})})]}),d.jsxs(yu,{href:"#our-history",children:["Our History ",d.jsx(wu,{children:d.jsx(bu,{})})]}),d.jsxs(yu,{href:"#our-philosophy",children:["Our Philosophy ",d.jsx(wu,{children:d.jsx(bu,{})})]}),d.jsxs(yu,{href:"#annual-reports",children:["Annual Reports ",d.jsx(wu,{children:d.jsx(bu,{})})]}),d.jsxs(yu,{href:"#our-impact",children:["Impact ",d.jsx(wu,{children:d.jsx(bu,{})})]})]})]})}),d.jsxs(xU,{children:[d.jsxs(vU,{children:[d.jsxs(yU,{children:[d.jsx(da,{id:"what-we-do",children:"WHAT WE DO"}),d.jsx("p",{children:"The DMUN Foundation is a youth-led, non-profit, non-governmental organisation."}),d.jsx("p",{children:"We empower youths to be active and valid stakeholders."}),d.jsx("p",{children:"We provide opportunities for youths to learn about international relations, diplomacy, legislative bodies, social entrepreneurship, sustainability, and greater youth participation in the intergovernmental system."}),d.jsx(da,{children:"Our Vision"}),d.jsx("p",{children:"Our vision is to enable youths to become active global citizens and future leaders through our programs and opportunities, receiving necessary skills and resources for them contribute effectively and meaningfully to the objectives of sustainable development, peace, multilateralism, and the overall betterment of the world."}),d.jsx(da,{children:"Our Mission"}),d.jsxs("ul",{style:{marginBottom:"2rem",marginTop:"0.5rem"},children:[d.jsx("li",{children:"Equip young people with opportunities to be informed of global events, helping young people express their perspectives on said issues."}),d.jsx("li",{children:"Provide support to ensure that young people are given effective representation in multilateral and intergovernmental engagements, with particular concentration towards youths of underrepresented backgrounds."}),d.jsx("li",{children:"Demonstrate that youth-led organizations are well-capable of fulfilling any and all obligations expected of civil society stakeholders expected by society."})]}),d.jsx(da,{id:"our-history",children:"Our History and Origins"}),d.jsx("p",{children:"Our journey began with a middle school student's ​vision to democratize education and make ​programs like Model United Nations (MUN) ​accessible to all. Inspired by the exclusivity and ​high costs of such programs, this young visionary ​embarked on creating a platform that would break ​down financial barriers and provide equal learning ​opportunities in politics, governance, and ​international relations. Through dedication and a commitment to ​inclusivity, our organization quickly grew, ​connecting students worldwide. Today, we stand ​as a testament to the power of youth-driven ​initiatives and the belief that education should ​know no bounds."}),d.jsx(da,{id:"our-philosophy",children:"OUR PHILOSOPHY OF CHANGE"}),d.jsx("p",{children:"We create a linear platform to identify, nurture, and support young leaders."}),d.jsx("p",{children:"All of our programs and initiatives support each other in coherence. We believe that through our philosophy of change, our youth education programs, policy research, and policy advocacy form a trifecta of youth-led leadership and change."}),d.jsxs("p",{children:["•   If youth receive the opportunities to learn about global issues,",d.jsx("br",{}),"•   Then, they will want to create action to address these issues.",d.jsx("br",{}),"•   If we provide platforms of advocacy for youths willing to take action,",d.jsx("br",{}),"•   Then, they are able to create meaningful progress.",d.jsx("br",{}),"•   If this cycle of change continues,",d.jsx("br",{}),"•   Then, more youths will be involved in creating positive contributions,",d.jsx("br",{}),"•   As a combined result, the world becomes a better place."]}),d.jsx(da,{id:"annual-reports",children:"Our Annual Reports"}),d.jsx("p",{children:"View Our Annual Reports"}),d.jsx(OU,{href:"https://drive.google.com/drive/folders/1Xe3NVwjf3lCdN7QVOaR2WDlJW-Hxrzfi?usp=share_link",target:"_blank",rel:"noopener noreferrer",children:"Annual Reports"}),d.jsx(da,{children:"Our Milestones"}),d.jsx("p",{children:"Our milestones speak louder than words."}),d.jsx("p",{children:"Throughout our journey, we've proudly set new records and marked historic firsts that reflect our commitment to youth empowerment and innovation. These accomplishments are proof of what's possible when young people lead with purpose."}),d.jsxs("ul",{children:[d.jsx("li",{children:"We operate the world's largest virtual Model UN conference."}),d.jsx("li",{children:"We are the first organization to nominate people under the age of 18 to participate in 6 UN conferences."}),d.jsx("li",{children:"Our advocacy eliminated the minimum age requirement in the United Nations Financing for Development Conferences."}),d.jsx("li",{children:"We are the first youth-led organization to participate as Observer in 3 Intergovernmental Bodies and Organizations. (AHC Tax, OPCW, IPBES)"}),d.jsx("li",{children:"We are the first NGO dedicated in intergovernmental advocacy to have a leadership body comprised of majority people under the age of 18."}),d.jsx("br",{}),d.jsx("br",{})]})]}),d.jsxs(bU,{children:[d.jsx(da,{id:"our-impact",children:"OUR IMPACT IN NUMBERS"}),d.jsxs(jl,{children:[d.jsx("strong",{children:"26k"}),d.jsx("br",{}),"Total participants in our program."]}),d.jsxs(jl,{children:[d.jsx("strong",{children:"24k"}),d.jsx("br",{}),"Raised for the Foundation in FY 2024 (in USD)"]}),d.jsxs(jl,{children:[d.jsx("strong",{children:"161"}),d.jsx("br",{}),"Countries represented"]}),d.jsxs(jl,{children:[d.jsx("strong",{children:"37"}),d.jsx("br",{}),"Intergovernmental bodies and conferences engaged"]}),d.jsxs(jl,{children:[d.jsx("strong",{children:"32"}),d.jsx("br",{}),"Inputs, statement, and interventions produced in 2024"]}),d.jsxs(jl,{children:[d.jsx("strong",{children:"12"}),d.jsx("br",{}),"Programs operated in 2025"]}),d.jsx(zU,{to:"/take-action",children:"Take Action"})]})]}),d.jsx(wU,{children:d.jsxs(_U,{children:[d.jsxs(SU,{children:[d.jsx(jU,{children:"Leadership"}),d.jsx(AU,{children:"Meet the dedicated individuals who guide our mission and inspire our community."})]}),d.jsxs(TU,{children:[d.jsxs(tx,{children:[d.jsx(nx,{style:{backgroundImage:'url("/jaewon-picture.jpg")'},$isColor:!0}),d.jsx(ix,{children:"Jaewon Choi"}),d.jsx(rx,{children:"Executive Director"}),d.jsx(ox,{children:"Jaewon leads the organization with strategic vision, guiding its mission and overseeing all key initiatives."}),d.jsx(ax,{href:"https://www.linkedin.com/in/jaewonchoidmun/",children:"Learn More"})]}),d.jsxs(tx,{children:[d.jsx(nx,{style:{backgroundImage:'url("/atharv-singh-professional.jpeg")'},$isColor:!0}),d.jsx(ix,{children:"Atharv Singh"}),d.jsx(rx,{children:"Deputy Executive Director"}),d.jsx(ox,{children:"Atharv supports overall operations, drives program development, and strengthens community engagement."}),d.jsx(ax,{href:"https://www.linkedin.com/in/atharv-singh-b21159369/",children:"Learn More"})]}),d.jsxs(tx,{children:[d.jsx(nx,{style:{backgroundImage:'url("/lily-picture.png")'},$isColor:!0}),d.jsx(ix,{children:"Lily Yang Liu"}),d.jsx(rx,{children:"Deputy Executive Director"}),d.jsx(ox,{children:"Lily Y. YangLiu is the Deputy Executive Director of the DMUN Foundation, overseeing internal operations and strategic program coordination."}),d.jsx(ax,{href:"https://www.linkedin.com/in/lily-yangliu-9b7471262/",children:"Learn More"})]})]})]})})]})]}),oc="#44b8f3",Li="#002147",Gr="#97e1e6",d5="#E7F1FA",f5="#555",LU="#FFD700",UU=w.section`
  position: relative;
  width: 100vw;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
  height: 350px;
  background: url('/AdvocacyPageHeader.jpeg') center/cover no-repeat;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  z-index: 1;
  &::before {
    content: " ";
    position: absolute;
    top: 0; left: 0; right: 0; bottom: 0;
    background-color: rgba(0,0,0,0.4);
    z-index: 2;
  }
  @media (max-width: 768px) {
    height: 200px;
    min-height: 200px;
    max-height: 200px;
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center center;
  }
`,BU=w.h1`
  position: relative;
  z-index: 3;
  color: #fff !important;
  font-size: 4vw;
  font-family: var(--andover-font-serif);
  font-weight: 400;
  letter-spacing: 0.01em;
  text-shadow: 0 2px 8px #0008;
  text-align: center;
  padding-left: 3vw;
  padding-right: 3vw;
  @media (max-width: 768px) {
    font-size: 1.5rem;
    padding-left: 1rem;
    padding-right: 1rem;
    text-align: center;
    word-break: break-word;
  }
`,$U=w.div`
  border-left: 17px solid ${oc}; /* Set border to 17px */
  border-right: 17px solid ${oc}; /* Set border to 17px */
  box-sizing: border-box; /* Include border in element's total width */
  padding-left: 20px; /* Add some padding inside the border */
  padding-right: 20px; /* Add some padding inside the border */
  overflow: hidden; /* Prevent content from overflowing the border */
`,PU=w.main`
  display: flex;
  flex-wrap: wrap;
  gap: 8rem;
  margin: 2.5rem 0 0 0;
  align-items: flex-start;
  padding-left: 15vw;
  padding-right: 15vw;
  border: none; /* Ensure no border on Main */
  background-color: ${d5}; /* Set background to match page color */
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1.5rem;
    padding-left: 1rem;
    padding-right: 1rem;
    margin: 1rem 0 0 0;
  }
`,VU=w.section`
  flex: 2 1 480px;
  min-width: 340px;
  font-size: 1.18rem;
  color: ${Li};
  font-family: var(--andover-font-sans);
  padding-left: 0;
  padding-right: 0;
  border: none; /* Ensure no border on Left */
  @media (max-width: 768px) {
    min-width: auto;
    width: 100%;
    font-size: 1rem;
  }
`,FU=w.aside`
  flex: 1 1 320px;
  min-width: 260px;
  background: var(--andover-accent);
  border-radius: 1rem;
  padding: 2.5rem 1.5rem;
  box-shadow: 0 2px 8px #0001;
  height: fit-content;
  font-family: var(--andover-font-serif);
  color: ${Li};
  margin-left: 0;
  border: 4px solid #e6f0fa; /* Increased border width for emphasis */
  @media (max-width: 768px) {
    min-width: auto;
    width: 100%;
    padding: 1.5rem 1rem;
  }
`,Zi=w.h2`
  font-size: 2rem;
  margin: 1rem 0 0.8rem 0;
  font-family: var(--andover-font-serif);
  color: ${Li};
  border: none; /* Ensure no border on SectionTitle */
  @media (max-width: 768px) {
    font-size: 1.5rem;
    margin: 1rem 0 0.5rem 0;
    text-align: center;
  }
`,Vn=w.p`
  font-family: var(--andover-font-sans);
  font-size: 1rem;
  line-height: 1.6;
  color: #333;
  margin-bottom: 0.5rem;
  @media (max-width: 768px) {
    font-size: 0.95rem;
    text-align: center;
  }
`,HU=w.h2`
  font-size: 2rem;
  margin: 1rem 0 0.8rem 0;
  font-family: var(--andover-font-serif);
  color: ${Li};
  border: none;
  @media (max-width: 768px) {
    font-size: 1.5rem;
    margin: 1rem 0 0.5rem 0;
    text-align: center;
  }
`,sx=w.div`
  font-size: 1.2rem;
  margin-bottom: 1.2rem;
  font-family: var(--andover-font-serif);
  color: ${Li};
  border: none; /* Ensure no border on Fact */
  padding-left: 2rem;
  @media (max-width: 768px) {
    font-size: 1rem;
    margin-bottom: 1rem;
    padding-left: 0;
    text-align: center;
  }
`,Cj=w(Rt)`
  display: block;
  background-color: ${Li};
  color: white;
  padding: 0.8rem 1.5rem;
  border-radius: 5px;
  text-decoration: none;
  font-family: var(--andover-font-serif);
  font-weight: 600;
  font-size: 1.1rem;
  text-align: center;
  margin-bottom: 0.5rem;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: ${oc};
  }
  @media (max-width: 768px) {
    padding: 0.7rem 1.2rem;
    font-size: 1rem;
    margin-bottom: 0.5rem;
  }
`,YU=w.a`
  display: block;
  background-color: ${Li};
  color: white;
  padding: 0.8rem 1.5rem;
  border-radius: 5px;
  text-decoration: none;
  font-family: var(--andover-font-serif);
  font-weight: 600;
  font-size: 1.1rem;
  text-align: center;
  margin-bottom: 0.5rem;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: ${oc};
  }
  @media (max-width: 768px) {
    padding: 0.7rem 1.2rem;
    font-size: 1rem;
    margin-bottom: 0.5rem;
  }
`,lx=w.p`
  font-family: var(--andover-font-sans);
  font-size: 0.95rem;
  color: #555;
  @media (max-width: 768px) {
    font-size: 0.9rem;
    text-align: center;
  }
`,h5=Sr`
  from { opacity: 0; transform: translateY(40px); }
  to { opacity: 1; transform: translateY(0); }
`;w.section`
  width: 100vw;
  position: relative;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
  background: ${Li};
  color: ${Gr} !important;
  padding: 4rem 0 2.5rem 0;
  animation: ${h5} 0.8s cubic-bezier(0.4,0,0.2,1);
  box-sizing: border-box;
  padding-left: 0;
  padding-right: 0;
  border: none; /* Ensure no border on LeadershipSection */
  @media (max-width: 768px) {
    padding: 2rem 0 1.5rem 0;
  }
`;w.div`
  width: 100%;
  margin: 0 auto;
  padding: 0;
  box-sizing: border-box;
  border: none; /* Ensure no border on LeadershipContainer */
`;w.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
  border: none; /* Ensure no border on LeadershipTitleRow */
`;w.h2`
  font-family: var(--andover-font-serif);
  font-size: 2rem;
  font-weight: 800;
  letter-spacing: 0.01em;
  color: ${Gr} !important;
  margin: 0;
  text-align: center;
  border: none; /* Ensure no border on LeadershipTitle */
  @media (max-width: 768px) {
    font-size: 1.5rem;
  }
`;w.a`
  font-size: 1.4rem;
  letter-spacing: 0.9px;
  padding: 2rem 4rem;
  border: 1px solid ${Gr};
  text-transform: uppercase;
  cursor: pointer;
  background: 0;
  transition: background 0.3s ease;
  max-width: 25rem;
  white-space: normal;
  text-align: center;
  text-decoration: none;
  color: ${Gr} !important;
  font-family: var(--andover-font-sans);
  font-style: normal;
  font-stretch: extra-condensed;
  border-radius: 0;
  display: inline-block;
  margin-top: 2rem;
  margin-left: 0;
  &:hover {
    background: ${Gr};
    color: ${Li} !important;
  }
  @media (max-width: 768px) {
    font-size: 1.1rem;
    padding: 1.5rem 2rem;
    max-width: 20rem;
  }
`;w.div`
  font-family: var(--andover-font-sans);
  font-size: 1.25rem;
  color: #bfc5c9 !important;
  margin-bottom: 3.5rem;
  max-width: 900px;
  text-align: center;
  margin-left: auto;
  margin-right: auto;
  border: none; /* Ensure no border on LeadershipSubtitle */
  @media (max-width: 768px) {
    font-size: 1rem;
    margin-bottom: 2rem;
    padding: 0 1rem;
  }
`;w.div`
  display: flex;
  justify-content: center;
  align-items: flex-start;
  gap: 3.5rem;
  margin-bottom: 2.5rem;
  animation: ${h5} 1.2s cubic-bezier(0.4,0,0.2,1);
  max-width: 1100px;
  margin-left: auto;
  margin-right: auto;
  box-sizing: border-box;
  overflow-x: auto;
  border: none; /* Ensure no border on LeadershipCardsRow */
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 2rem;
    margin-bottom: 1.5rem;
    align-items: center;
  }
`;w.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 320px;
  background: transparent;
  color: ${Gr} !important;
  box-sizing: border-box;
  text-align: center;
  border: none; /* Ensure no border on LeadershipCard */
  @media (max-width: 768px) {
    width: 280px;
  }
`;w.div`
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: #6c7a89 url('https://via.placeholder.com/120x120?text=Photo') center/cover no-repeat;
  margin-bottom: 1.2rem;
  filter: ${({$isColor:n})=>n?"none":"grayscale(1) contrast(1.1)"};
  border: none; /* Ensure no border on LeaderImg */
  @media (max-width: 768px) {
    width: 100px;
    height: 100px;
    margin-bottom: 1rem;
  }
`;w.div`
  font-family: var(--andover-font-serif);
  font-size: 1.25rem;
  font-weight: 700;
  color: ${Gr} !important;
  margin-bottom: 0.2rem;
  text-align: center;
  border: none; /* Ensure no border on LeaderName */
  @media (max-width: 768px) {
    font-size: 1.1rem;
  }
`;w.div`
  font-family: var(--andover-font-sans);
  font-size: 1.1rem;
  color: ${Gr} !important;
  margin-bottom: 0.7rem;
  text-align: center;
  border: none; /* Ensure no border on LeaderRole */
  @media (max-width: 768px) {
    font-size: 1rem;
    margin-bottom: 0.5rem;
  }
`;w.div`
  font-family: var(--andover-font-sans);
  font-size: 1.05rem;
  color: ${Gr} !important;
  margin-bottom: 0.7rem;
  text-align: center;
  border: none; /* Ensure no border on LeaderDesc */
  @media (max-width: 768px) {
    font-size: 0.95rem;
    margin-bottom: 0.5rem;
  }
`;w.a`
  color: ${Gr} !important;
  text-decoration: none;
  font-family: var(--andover-font-sans);
  font-size: 1.1rem;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  transition: opacity 0.3s ease;
  &:hover {
    opacity: 0.8;
  }
  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;w.a`
  font-family: var(--andover-font-sans);
  font-size: 1rem;
  color: ${Li};
  text-decoration: none;
  font-weight: 400;
  border: none; /* Ensure no border on StyledLink */
  @media (max-width: 768px) {
    font-size: 0.9rem;
    text-align: center;
  }
`;w.h3`
  font-family: var(--andover-font-serif);
  font-size: 1.5rem;
  color: ${Li};
  margin-top: 2rem;
  margin-bottom: 1rem;
  border: none; /* Ensure no border on SmallSectionTitle */
`;const gh=()=>d.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 14",fill:"none",stroke:"currentColor",strokeWidth:"4",strokeLinecap:"butt",strokeLinejoin:"miter",children:d.jsx("polyline",{points:"2 2 12 12 22 2"})}),GU=()=>d.jsx("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:d.jsx("path",{d:"M3 21H21M3 21V7L10 3V21M3 21H10M10 21V11H14V21M10 21H14M14 21H21V11L14 7V21Z",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})}),IU=w.section`
  width: 100vw;
  position: relative;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
  background: ${d5};
  padding: 2.5rem 0 0 0;
  box-sizing: border-box;
padding-left: 20px;
  padding-right: 20px;
 border-left: 24px solid ${oc}; /* Set border to 17px */
  border-right: 25px solid ${oc}; /* Set border to 17px */
`,qU=w.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
`,XU=w.h2`
  font-family: var(--andover-font-serif);
  font-size: 2.2rem;
  color: ${Li}; /* Dark blue for heading */
  margin-bottom: 0.8rem;
  font-weight: 400;
`,WU=w.nav`
  display: flex;
  justify-content: center;
  flex-wrap: wrap; /* Allow links to wrap on smaller screens */
  gap: 3.2rem; /* Further increased gap to visually match image */
  margin-bottom: 2rem; /* Increased space below links */
  margin-top: 0.5rem; /* Reduced top margin to bring links closer to heading */

  @media (max-width: 768px) {
    gap: 1.8rem; /* Adjusted mobile gap */
    margin-bottom: 2rem;
    flex-direction: column; /* Stack on very small screens */
    align-items: center;
  }
`,xh=w.a`
  font-family: var(--andover-font-sans);
  text-transform: uppercase;
  letter-spacing: 1px;
  font-weight: 600; /* Semibold */
  color: ${f5};
  text-decoration: none;
  white-space: nowrap; /* Prevent breaking for individual links */
  display: flex;
  align-items: center;
  gap: 0.3em; /* Space between text and arrow */
  transition: color 0.2s ease-in-out;
  font-size: 1rem; /* Adjusted font size for links */

  &:hover {
    text-decoration: underline;
    color: ${Li}; /* Darker on hover */
  }
`,KU=w.div`
  width: 65px; /* Adjusted width for icon */
  height: 65px; /* Adjusted height for icon */
  margin: 2rem auto 0.5rem auto; /* Adjusted bottom margin to create more space */
  display: flex;
  justify-content: center;
  align-items: center;

  svg {
    width: 100%;
    height: 100%;
    fill: ${LU};
  }
`,vh=w.span`
  display: inline-block;
  font-size: 1.1rem; /* Keeping font-size for consistency if needed, but SVG sizing is primary */
  margin-left: 0.3em; /* Space between text and arrow */
  vertical-align: middle;

  svg {
    width: 1.2rem; /* Adjusted SVG width to match header's arrow size */
    height: auto;
    vertical-align: middle; /* Ensure aligned with text */
    stroke: ${f5}; /* Match color to subnav text */
    transform: translateY(-1px); /* Adjusted to raise the arrow by 2 points */
  }
`,Mj=w.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;
  margin: 2rem 0;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`,fa=w.div`
  padding: 1.5rem;
  border-radius: 8px;
  background-color: #ffffff;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
`,ZU=()=>d.jsxs(d.Fragment,{children:[d.jsx(UU,{children:d.jsx(BU,{children:"Advocacy"})}),d.jsx(IU,{children:d.jsxs(qU,{children:[d.jsx(KU,{children:d.jsx(GU,{})}),d.jsx(XU,{children:"ADVOCACY"}),d.jsxs(WU,{children:[d.jsxs(xh,{href:"#about",children:["ABOUT OUR ADVOCACY ",d.jsx(vh,{children:d.jsx(gh,{})})]}),d.jsxs(xh,{href:"#what-we-advocate",children:["WHAT WE ADVOCATE FOR ",d.jsx(vh,{children:d.jsx(gh,{})})]}),d.jsxs(xh,{href:"#strategies",children:["OUR ADVOCACY STRATEGIES ",d.jsx(vh,{children:d.jsx(gh,{})})]}),d.jsxs(xh,{href:"#ethics",children:["ETHICAL ADVOCACY ",d.jsx(vh,{children:d.jsx(gh,{})})]})]})]})}),d.jsx($U,{children:d.jsxs(PU,{children:[d.jsxs(VU,{children:[d.jsx(Zi,{id:"about",style:{scrollMarginTop:"100px"},children:"ABOUT OUR ADVOCACY"}),d.jsx(Vn,{children:"We champion youth through direct advocacy. We champion the voices of youth, ensuring their perspectives shape policies and decisions. Our advocacy efforts are rooted in the belief that young people have the creativity, insight, and drive to address the world's most pressing issues."}),d.jsx(Vn,{children:"Direct engagement is at the heart of our advocacy work. We connect young leaders with opportunities to influence and participate in decision-making processes at an intergovernmental level."}),d.jsx(Zi,{id:"what-we-advocate",style:{scrollMarginTop:"100px"},children:"What We Advocate For"}),d.jsxs(Mj,{children:[d.jsxs(fa,{children:[d.jsx(Zi,{children:"Stakeholder Recognition"}),d.jsx(Vn,{children:"We believe that young people are vital stakeholders in the political arena and should be recognized as such. We ensure that youth have a seat at the table in decision-making processes at all levels, from local communities to global platforms."})]}),d.jsxs(fa,{children:[d.jsx(Zi,{children:"Youth Empowerment"}),d.jsx(Vn,{children:"We believe that providing the necessary skillsets for youths to succeed is a fundamental right. We advocate for greater expansion and creation of diverse and inclusive youth capacity-building programs provided to marginalised youths."})]}),d.jsxs(fa,{children:[d.jsx(Zi,{children:"Sustainable Futures"}),d.jsx(Vn,{children:"We believe that sustainability is a generational promise. Our advocacy centers on building sustainable futures where young people are leaders in shaping resilient, inclusive, and equitable societies."})]}),d.jsxs(fa,{children:[d.jsx(Zi,{children:"Inclusive Policies"}),d.jsx(Vn,{children:"We advocate for policies that are inclusive and responsive to the needs and perspectives of young people. This includes pushing for educational reforms, social justice, DEI (diversity, equity, and inclusion), and economic opportunities that directly benefit youth."})]})]}),d.jsx(Zi,{id:"strategies",style:{scrollMarginTop:"100px"},children:"Our Advocacy Strategies"}),d.jsxs(Mj,{children:[d.jsxs(fa,{children:[d.jsx(Zi,{children:"High-Level Interventions"}),d.jsx(Vn,{children:"We actively participate in high-level international and national conferences, presenting written and oral interventions to highlight the importance of youth perspectives."})]}),d.jsxs(fa,{children:[d.jsx(Zi,{children:"Stakeholder Bilaterals"}),d.jsx(Vn,{children:"We conduct bilateral meetings with key stakeholders, including diplomats, NGOs, and policymakers. These one-on-one interactions allow us to directly advocate and foster strong relationships with influential decision-makers."})]}),d.jsxs(fa,{children:[d.jsx(Zi,{children:"Written Submissions"}),d.jsx(Vn,{children:"We provide written submissions and detailed input on key conventions, treaties, and legislation. Our contributions are based on rigorous research and the lived experiences of young people, ensuring that the policies being developed are informed by youth needs and perspectives."})]}),d.jsxs(fa,{children:[d.jsx(Zi,{children:"Side Events"}),d.jsx(Vn,{children:"We use side events as powerful platforms to advance our advocacy, elevate youth voices, and influence global dialogue. We organize and participate in these events alongside major conferences to spotlight critical issues, present youth-led solutions, and engage directly with decision-makers."})]})]}),d.jsx(Zi,{id:"ethics",style:{scrollMarginTop:"100px"},children:"Ethical Advocacy"}),d.jsx(Vn,{children:"Guided by principles of neutrality, integrity, respect, and lawfulness, we ensure that our work upholds the highest moral standards."}),d.jsx(Vn,{children:"We remain politically neutral, advocating for policies — not parties or countries — that serve youth interests."}),d.jsx(Vn,{children:"Honesty, fairness, and ethical conduct guide every decision we make."}),d.jsx(Vn,{children:"We engage with all individuals and institutions with dignity and respect, even when perspectives differ."}),d.jsx(Vn,{children:"We adhere to all relevant rules, regulations, and frameworks in every space we engage."})]}),d.jsxs(FU,{children:[d.jsx(HU,{children:"Get Involved"}),d.jsxs(sx,{children:[d.jsx(YU,{href:"https://mymun.com/dmun",target:"_blank",rel:"noopener noreferrer",children:"Join Our Network"}),d.jsx(lx,{children:"Connect with other advocates and stay updated on our initiatives"})]}),d.jsxs(sx,{children:[d.jsx(Cj,{to:"/take-action",children:"Take Action"}),d.jsx(lx,{children:"Participate in our advocacy campaigns and make your voice heard"})]}),d.jsxs(sx,{children:[d.jsx(Cj,{to:"/research",children:"Learn More"}),d.jsx(lx,{children:"Explore our research and resources on youth advocacy"})]})]})]})})]}),Bl="#44b8f3",Oa="#002147",Ir="#97e1e6",m5="#E7F1FA",p5="#555",QU="#FFD700",JU=w.section`
  position: relative;
  width: 100vw;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
  height: 350px;
  background: url('/ProgramPageHeader.jpeg') center/cover no-repeat;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  z-index: 1;
  &::before {
    content: " ";
    position: absolute;
    top: 0; left: 0; right: 0; bottom: 0;
    background-color: rgba(0,0,0,0.4);
    z-index: 2;
  }
  @media (max-width: 768px) {
    height: 200px;
    min-height: 200px;
    max-height: 200px;
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center center;
  }
`,eB=w.h1`
  position: relative;
  z-index: 3;
  color: #fff !important;
  font-size: 4vw;
  font-family: var(--andover-font-serif);
  font-weight: 400;
  letter-spacing: 0.01em;
  text-shadow: 0 2px 8px #0008;
  text-align: center;
  padding-left: 3vw;
  padding-right: 3vw;
  @media (max-width: 768px) {
    font-size: 1.5rem;
    padding-left: 1rem;
    padding-right: 1rem;
    text-align: center;
    word-break: break-word;
  }
`,tB=w.div`
  border-left: 24px solid ${Bl};
  border-right: 25px solid ${Bl};
  box-sizing: border-box;
  padding-left: 20px;
  padding-right: 20px;
  overflow: hidden;
`,nB=w.section`
  width: 100vw;
  position: relative;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
  background: ${m5};
  padding: 2.5rem 0 0 0;
  box-sizing: border-box;
  padding-left: 20px;
  padding-right: 20px;
  border-left: 31px solid ${Bl};
  border-right: 33px solid ${Bl};
  @media (max-width: 768px) {
    padding: 1.5rem 0 0 0;
    padding-left: 10px;
    padding-right: 10px;
    border-left: 15px solid ${Bl};
    border-right: 15px solid ${Bl};
  }
`,iB=w.div`
  max-width: 1200px; /* Max width for content alignment */
  margin: 0 auto;
  padding: 0; /* Horizontal padding */
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  @media (max-width: 768px) {
    padding: 0 1rem;
  }
`,rB=w.h2`
  font-family: var(--andover-font-serif);
  font-size: 2.2rem;
  color: ${Oa}; /* Dark blue for heading */
  margin-bottom: 0.8rem;
  font-weight: 400;
  @media (max-width: 768px) {
    font-size: 1.8rem;
    margin-bottom: 0.5rem;
  }
`,oB=w.nav`
  display: flex;
  justify-content: center;
  flex-wrap: wrap; /* Allow links to wrap on smaller screens */
  gap: 3.2rem; /* Further increased gap to visually match image */
  margin-bottom: 2rem; /* Increased space below links */
  margin-top: 0.5rem; /* Reduced top margin to bring links closer to heading */

  @media (max-width: 768px) {
    gap: 1.8rem; /* Adjusted mobile gap */
    margin-bottom: 2rem;
    flex-direction: column; /* Stack on very small screens */
    align-items: center;
  }
`,yh=w.a`
  font-family: var(--andover-font-sans);
  text-transform: uppercase;
  letter-spacing: 1px;
  font-weight: 600; /* Semibold */
  color: ${p5};
  text-decoration: none;
  white-space: nowrap; /* Prevent breaking for individual links */
  display: flex;
  align-items: center;
  gap: 0.3em; /* Space between text and arrow */
  transition: color 0.2s ease-in-out;
  font-size: 1rem; /* Adjusted font size for links */

  &:hover {
    text-decoration: underline;
    color: ${Oa}; /* Darker on hover */
  }
  @media (max-width: 768px) {
    font-size: 0.9rem;
    white-space: normal;
    text-align: center;
  }
`,aB=w.div`
  width: 65px; /* Adjusted width for icon */
  height: 65px; /* Adjusted height for icon */
  margin: 2rem auto 0.5rem auto; /* Adjusted bottom margin to create more space */
  display: flex;
  justify-content: center;
  align-items: center;

  svg {
    width: 100%;
    height: 100%;
    fill: ${QU};
  }
  @media (max-width: 768px) {
    width: 50px;
    height: 50px;
    margin: 1.5rem auto 0.5rem auto;
  }
`,bh=w.span`
  display: inline-block;
  font-size: 1.1rem; /* Keeping font-size for consistency if needed, but SVG sizing is primary */
  margin-left: 0.3em; /* Space between text and arrow */
  vertical-align: middle;

  svg {
    width: 1.2rem; /* Adjusted SVG width to match header's arrow size */
    height: auto;
    vertical-align: middle; /* Ensure aligned with text */
    stroke: ${p5}; /* Match color to subnav text */
    transform: translateY(-1px); /* Adjusted to raise the arrow by 2 points */
  }
`,sB=w.main`
  display: flex;
  flex-wrap: wrap;
  gap: 3rem;
  margin: 2.5rem 0 0 0;
  align-items: flex-start;
  padding-left: 15vw;
  padding-right: 15vw;
  border: none; /* Ensure no border on Main */
  background-color: ${m5}; /* Set background to match page color */
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1.5rem;
    padding-left: 1rem;
    padding-right: 1rem;
    margin: 1rem 0 0 0;
  }
`,lB=w.section`
  flex: 2 1 480px;
  min-width: 340px;
  font-size: 1.18rem;
  color: ${Oa};
  font-family: var(--andover-font-sans);
  padding-left: 0;
  padding-right: 0;
  border: none; /* Ensure no border on Left */
  @media (max-width: 768px) {
    min-width: auto;
    width: 100%;
    font-size: 1rem;
  }
`;w.aside`
  flex: 1 1 320px;
  min-width: 260px;
  background: var(--andover-accent);
  border-radius: 1rem;
  padding: 2.5rem 1.5rem;
  box-shadow: 0 2px 8px #0001;
  height: fit-content;
  font-family: var(--andover-font-serif);
  color: ${Oa};
  margin-left: 0;
  border: none; /* Ensure no border on Right */
  @media (max-width: 768px) {
    min-width: auto;
    width: 100%;
    padding: 1.5rem 1rem;
  }
`;const _u=w.h2`
  font-size: 2rem;
  margin: 2.5rem 0 1.2rem 0;
  font-family: var(--andover-font-serif);
  color: ${Oa};
  @media (max-width: 768px) {
    font-size: 1.5rem;
    margin: 1.5rem 0 1rem 0;
    text-align: center;
  }
`;w.div`
  font-size: 1.2rem;
  margin-bottom: 1.2rem;
  font-family: var(--andover-font-serif);
  color: ${Oa};
  border: none; /* Ensure no border on Fact */
  @media (max-width: 768px) {
    font-size: 1rem;
    margin-bottom: 1rem;
    text-align: center;
  }
`;const g5=Sr`
  from { opacity: 0; transform: translateY(40px); }
  to { opacity: 1; transform: translateY(0); }
`;w.section`
  width: 100vw;
  position: relative;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
  background: ${Oa};
  color: ${Ir} !important;
  padding: 4rem 0 2.5rem 0;
  animation: ${g5} 0.8s cubic-bezier(0.4,0,0.2,1);
  box-sizing: border-box;
  padding-left: 0;
  padding-right: 0;
  border: none; /* Ensure no border on LeadershipSection */
  @media (max-width: 768px) {
    padding: 2rem 0 1.5rem 0;
  }
`;w.div`
  width: 100%;
  margin: 0 auto;
  padding: 0;
  box-sizing: border-box;
  border: none; /* Ensure no border on LeadershipContainer */
`;w.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
  border: none; /* Ensure no border on LeadershipTitleRow */
`;w.h2`
  font-family: var(--andover-font-serif);
  font-size: 2rem;
  font-weight: 800;
  letter-spacing: 0.01em;
  color: ${Ir} !important;
  margin: 0;
  text-align: center;
  border: none; /* Ensure no border on LeadershipTitle */
  @media (max-width: 768px) {
    font-size: 1.5rem;
  }
`;w.a`
  font-size: 1.4rem;
  letter-spacing: 0.9px;
  padding: 2rem 4rem;
  border: 1px solid ${Ir};
  text-transform: uppercase;
  cursor: pointer;
  background: 0;
  transition: background 0.3s ease;
  max-width: 25rem;
  white-space: normal;
  text-align: center;
  text-decoration: none;
  color: ${Ir} !important;
  font-family: var(--andover-font-sans);
  font-style: normal;
  font-stretch: extra-condensed;
  border-radius: 0;
  display: inline-block;
  margin-top: 2rem;
  margin-left: 0;
  &:hover {
    background: ${Ir};
    color: ${Oa} !important;
  }
  @media (max-width: 768px) {
    font-size: 1.1rem;
    padding: 1.5rem 2rem;
    max-width: 20rem;
  }
`;w.div`
  font-family: var(--andover-font-sans);
  font-size: 1.25rem;
  color: #bfc5c9 !important;
  margin-bottom: 3.5rem;
  max-width: 900px;
  text-align: center;
  margin-left: auto;
  margin-right: auto;
  border: none; /* Ensure no border on LeadershipSubtitle */
  @media (max-width: 768px) {
    font-size: 1rem;
    margin-bottom: 2rem;
    padding: 0 1rem;
  }
`;w.div`
  display: flex;
  justify-content: center;
  align-items: flex-start;
  gap: 3.5rem;
  margin-bottom: 2.5rem;
  animation: ${g5} 1.2s cubic-bezier(0.4,0,0.2,1);
  max-width: 1100px;
  margin-left: auto;
  margin-right: auto;
  box-sizing: border-box;
  overflow-x: auto;
  border: none; /* Ensure no border on LeadershipCardsRow */
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 2rem;
    margin-bottom: 1.5rem;
    align-items: center;
  }
`;w.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 320px;
  background: transparent;
  color: ${Ir} !important;
  box-sizing: border-box;
  text-align: center;
  border: none; /* Ensure no border on LeadershipCard */
  @media (max-width: 768px) {
    width: 280px;
  }
`;w.div`
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: #6c7a89 url('https://via.placeholder.com/120x120?text=Photo') center/cover no-repeat;
  margin-bottom: 1.2rem;
  filter: ${({$isColor:n})=>n?"none":"grayscale(1) contrast(1.1)"};
  border: none; /* Ensure no border on LeaderImg */
  @media (max-width: 768px) {
    width: 100px;
    height: 100px;
    margin-bottom: 1rem;
  }
`;w.div`
  font-family: var(--andover-font-serif);
  font-size: 1.25rem;
  font-weight: 700;
  color: ${Ir} !important;
  margin-bottom: 0.2rem;
  text-align: center;
  border: none; /* Ensure no border on LeaderName */
  @media (max-width: 768px) {
    font-size: 1.1rem;
  }
`;w.div`
  font-family: var(--andover-font-sans);
  font-size: 1.1rem;
  color: ${Ir} !important;
  margin-bottom: 0.7rem;
  text-align: center;
  @media (max-width: 768px) {
    font-size: 1rem;
    margin-bottom: 0.5rem;
  }
`;w.div`
  font-family: var(--andover-font-sans);
  font-size: 1.05rem;
  color: ${Ir} !important;
  margin-bottom: 0.7rem;
  text-align: center;
  border: none; /* Ensure no border on LeaderDesc */
  @media (max-width: 768px) {
    font-size: 0.95rem;
    margin-bottom: 0.5rem;
  }
`;w.a`
  color: ${Ir} !important;
  text-decoration: none;
  font-family: var(--andover-font-sans);
  font-size: 1.1rem;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  transition: opacity 0.3s ease;
  &:hover {
    opacity: 0.8;
  }
  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;const wh=()=>d.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 14",fill:"none",stroke:"currentColor",strokeWidth:"4",strokeLinecap:"butt",strokeLinejoin:"miter",children:d.jsx("polyline",{points:"2 2 12 12 22 2"})}),cB=()=>d.jsx("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:d.jsx("path",{d:"M3 21H21M3 21V7L10 3V21M3 21H10M10 21V11H14V21M10 21H14M14 21H21V11L14 7V21Z",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})});Sr`
  from { opacity: 0; transform: translateY(-20px); }
  to { opacity: 1; transform: translateY(0); }
`;const uB=w.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2.5rem;
  margin: 3rem 0;
  justify-items: center;
  @media (max-width: 768px) {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    margin: 2rem 0;
  }
`,dB=()=>d.jsxs(d.Fragment,{children:[d.jsx(JU,{children:d.jsx(eB,{children:"Programs"})}),d.jsx(nB,{children:d.jsxs(iB,{children:[d.jsx(aB,{children:d.jsx(cB,{})}),d.jsx(rB,{children:"PROGRAMS"}),d.jsxs(oB,{children:[d.jsxs(yh,{href:"#model-un-workshops",children:["What Makes Us Unique ",d.jsx(bh,{children:d.jsx(wh,{})})]}),d.jsxs(yh,{href:"#leadership-training",children:["Unbiased & Independent ",d.jsx(bh,{children:d.jsx(wh,{})})]}),d.jsxs(yh,{href:"#seminars",children:["Seminars ",d.jsx(bh,{children:d.jsx(wh,{})})]}),d.jsxs(yh,{href:"#community-projects",children:["Community Projects ",d.jsx(bh,{children:d.jsx(wh,{})})]})]})]})}),d.jsx(tB,{children:d.jsx(sB,{children:d.jsxs(lB,{children:[d.jsx(_u,{children:"Our Programs"}),d.jsx("p",{children:"DMUN offers a diverse range of programs designed to empower youth with the skills and knowledge needed to become effective global leaders. Our initiatives focus on interactive learning, practical application, and fostering a deep understanding of international relations."}),d.jsx("p",{children:"We are committed to providing accessible and high-quality educational experiences that prepare young individuals for meaningful engagement in the world."}),d.jsx(_u,{id:"model-un-workshops",children:"What Makes Our Programs Unique"}),d.jsxs("ul",{style:{marginBottom:"2rem",marginTop:"0.5rem"},children:[d.jsxs("li",{children:[d.jsx("strong",{children:"Academic Excellence:"})," We prioritize academic excellence by providing meticulously crafted programs that challenge and inspire students to excel. Our programs are designed to be approachable for all, while allowing for rigorous academic inquiry."]}),d.jsxs("li",{children:[d.jsx("strong",{children:"Global and Inclusive:"})," Our programs are accessible to everyone, regardless of socioeconomic background, ensuring that diverse voices are heard and valued. We foster a rich, multicultural environment that promotes cross-cultural understanding."]}),d.jsxs("li",{children:[d.jsx("strong",{children:"Real Impact:"})," The discussions and outcomes of each program are infused into real-world impact, through our engagement in multilateral bodies and institutions, allowing for tangible impact."]}),d.jsxs("li",{children:[d.jsx("strong",{children:"Continued Growth:"})," Beyond the initial conference experience, we offer a range of follow-up programs, resources, and opportunities designed to support continued learning and growth. Our alumni network provides a platform for former participants to stay connected, share experiences, and collaborate on initiatives."]})]}),d.jsx(_u,{id:"leadership-training",children:"Unbiased & Independent"}),d.jsxs("ul",{style:{marginBottom:"2rem",marginTop:"0.5rem"},children:[d.jsx("li",{children:"Our strict policies on our education programs ensures that our decisions and actions are driven solely by our mission to empower young leaders and foster global understanding."}),d.jsx("li",{children:"We do not receive funding from any national government or intergovernmental organization."}),d.jsx("li",{children:"No donor can influence the educational materials provided to participants in our program."}),d.jsx("li",{children:"Our programs are developed under an independent group of subject matter experts nominated by our members."}),d.jsx("li",{children:"All of our programs are evaluated by an independent members at an annual basis to confirm program integrity."})]}),d.jsx(uB,{children:["https://mymun.com/dmun","https://mymun.com/conferences/dmunp-2025","https://mymun.com/conferences/dmun-model-eu-2025","https://mymun.com/conferences/dmun-moot-court-2025","https://mymun.com/conferences/dmun-debate-2025","https://mymun.com/conferences/dmun-arab-league-2025","https://mymun.com/conferences/dmun-model-league-of-nations-2026","https://mymun.com/conferences/dmun-annual-meetings-2025","https://mymun.com/conferences/khni-dmun-youth-representatives-i-2025","https://mymun.com/conferences/dmun-crisis-2025","https://mymun.com/conferences/dmun-model-african-union-2025","https://mymun.com/conferences/dmunsf-2025","https://mymun.com/conferences/khni-dmun-youth-inputs-i-2025"].map((n,e)=>{const r=e+1,o=r<=5?"jpeg":"png";return d.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",background:"#fff",borderRadius:"18px",boxShadow:"0 4px 16px #0001",padding:"2rem 1rem",width:"100%",maxWidth:"320px"},children:[d.jsx("img",{src:`/Logo${r}.${o}`,alt:`Program Logo ${r}`,style:{width:"200px",height:"200px",objectFit:"contain",marginBottom:"1.5rem",borderRadius:"16px",background:"#f7f7f7",boxShadow:"0 2px 8px #0001"}}),d.jsx("a",{href:n,target:"_blank",rel:"noopener noreferrer",style:{textDecoration:"none",width:"100%"},children:d.jsx("button",{style:{background:"#44b8f3",color:"white",border:"none",borderRadius:"8px",padding:"0.9rem 0",fontWeight:700,fontFamily:"var(--andover-font-sans)",cursor:"pointer",fontSize:"1.15rem",width:"100%"},children:"Register"})})]},e)})}),d.jsx(_u,{children:"Program Categories"}),d.jsx("p",{children:"Our programs are broadly categorized into:"}),d.jsxs("ul",{children:[d.jsx("li",{children:"Model UN Simulation & Training"}),d.jsx("li",{children:"Youth Leadership & Development"}),d.jsx("li",{children:"Global Issues & Policy Workshops"}),d.jsx("li",{children:"Cross-Cultural Exchange & Dialogue"}),d.jsx("li",{children:"Advocacy & Community Action"})]}),d.jsx(_u,{children:"Program Benefits"}),d.jsx("p",{children:"Participating in DMUN programs offers numerous benefits, including:"}),d.jsxs("p",{children:[d.jsx("li",{children:"Global collaboration with delegates from diverse regions and backgrounds."}),d.jsx("li",{children:"Enhancement of public speaking, negotiation, and leadership skills."}),d.jsx("li",{children:"Engagement in real-time debate on current global challenges."}),d.jsx("li",{children:"Flexible participation from anywhere at minimal cost."}),d.jsx("li",{children:"Access to expert mentorship and valuable recognition through certifications."})]}),d.jsx("p",{children:d.jsx("a",{href:"https://mymun.com/dmun",children:d.jsx("button",{children:"Register Now"})})})]})})})]}),vs="#44b8f3",hc="#002147",Ls="#97e1e6",x5="#E7F1FA",v5="#555",fB="#FFD700",hB=w.section`
  position: relative;
  width: 100vw;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
  height: 350px;
  background: url('/ResearchPageHeader.jpeg') center/cover no-repeat;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  z-index: 1;
  &::before {
    content: " ";
    position: absolute;
    top: 0; left: 0; right: 0; bottom: 0;
    background-color: rgba(0,0,0,0.4);
    z-index: 2;
  }
  @media (max-width: 768px) {
    height: 200px;
    min-height: 200px;
    max-height: 200px;
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center center;
  }
`,mB=w.h1`
  position: relative;
  z-index: 3;
  color: #fff !important;
  font-size: 4vw;
  font-family: var(--andover-font-serif);
  font-weight: 400;
  letter-spacing: 0.01em;
  text-shadow: 0 2px 8px #0008;
  text-align: center;
  padding-left: 3vw;
  padding-right: 3vw;
  @media (max-width: 768px) {
    font-size: 1.5rem;
    padding-left: 1rem;
    padding-right: 1rem;
    text-align: center;
    word-break: break-word;
  }
`,pB=w.div`
  border-left: 24px solid ${vs};
  border-right: 25px solid ${vs};
  box-sizing: border-box;
  padding-left: 20px;
  padding-right: 20px;
  overflow: hidden;
`,gB=w.section`
  width: 100vw;
  position: relative;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
  background: ${x5};
  padding: 2.5rem 0 0 0;
  box-sizing: border-box;
  padding-left: 20px;
  padding-right: 20px;
  border-left: 32px solid ${vs};
  border-right: 33px solid ${vs};
  @media (max-width: 768px) {
    padding: 1.5rem 0 0 0;
    padding-left: 10px;
    padding-right: 10px;
    border-left: 15px solid ${vs};
    border-right: 15px solid ${vs};
  }
`,xB=w.div`
  /* Max width for content alignment */
  /* Center the content */
  padding: 0; /* Horizontal padding */
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;

  @media (max-width: 768px) {
    padding: 0 1rem;
  }
`,vB=w.h2`
  font-family: var(--andover-font-serif);
  font-weight: bold;
  color: #000; /* Pure black as per image for heading */
  font-size: 2.5rem; /* Matches ~26-32px range */
  text-align: center;
  margin: -1rem 0 0 0; /* Adjusted margin-top to create more space */
  padding-top: 0rem; /* Already at its minimum, so no change */
  padding-bottom: 2rem; /* Adjusted bottom padding to bring links closer to heading */

  @media (max-width: 768px) {
    font-size: 2rem;
    padding-top: 0; /* Adjusted mobile padding */
    padding-bottom: 1rem; /* Adjusted mobile padding */
    margin-top: -0.75rem; /* Adjusted mobile margin-top */
  }
`,yB=w.nav`
  display: flex;
  justify-content: center;
  flex-wrap: wrap; /* Allow links to wrap on smaller screens */
  gap: 3.2rem; /* Further increased gap to visually match image */
  margin-bottom: 2rem; /* Increased space below links */
  margin-top: 0.5rem; /* Reduced top margin to bring links closer to heading */

  @media (max-width: 768px) {
    gap: 1.8rem; /* Adjusted mobile gap */
    margin-bottom: 2rem;
    flex-direction: column; /* Stack on very small screens */
    align-items: center;
  }
`,cx=w.a`
  font-family: var(--andover-font-sans);
  text-transform: uppercase;
  letter-spacing: 1px;
  font-weight: 600; /* Semibold */
  color: ${v5};
  text-decoration: none;
  white-space: nowrap; /* Prevent breaking for individual links */
  display: flex;
  align-items: center;
  gap: 0.3em; /* Space between text and arrow */
  transition: color 0.2s ease-in-out;
  font-size: 1rem; /* Adjusted font size for links */

  &:hover {
    text-decoration: underline;
    color: ${hc}; /* Darker on hover */
  }
  @media (max-width: 768px) {
    font-size: 0.9rem;
    white-space: normal;
    text-align: center;
  }
`,bB=w.div`
  width: 65px; /* Adjusted width for icon */
  height: 65px; /* Adjusted height for icon */
  margin: 2rem auto 0.5rem auto; /* Adjusted bottom margin to create more space */
  display: flex;
  justify-content: center;
  align-items: center;

  svg {
    width: 100%;
    height: 100%;
    fill: ${fB};
  }
  @media (max-width: 768px) {
    width: 50px;
    height: 50px;
    margin: 1.5rem auto 0.5rem auto;
  }
`,ux=()=>d.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 14",fill:"none",stroke:"currentColor",strokeWidth:"4",strokeLinecap:"butt",strokeLinejoin:"miter",children:d.jsx("polyline",{points:"2 2 12 12 22 2"})}),dx=w.span`
  display: inline-block;
  font-size: 1.1rem; /* Keeping font-size for consistency if needed, but SVG sizing is primary */
  margin-left: 0.3em; /* Space between text and arrow */
  vertical-align: middle;

  svg {
    width: 1.2rem; /* Adjusted SVG width to match header's arrow size */
    height: auto;
    vertical-align: middle; /* Ensure aligned with text */
    stroke: ${v5}; /* Match color to subnav text */
    transform: translateY(-1px); /* Adjusted to raise the arrow by 2 points */
  }
`,wB=()=>d.jsx("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:d.jsx("path",{d:"M3 21H21M3 21V7L10 3V21M3 21H10M10 21V11H14V21M10 21H14M14 21H21V11L14 7V21Z",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})}),_B=w.main`
  display: flex;
  flex-wrap: wrap;
  gap: 3rem;
  margin: 2.5rem 0 0 0;
  align-items: flex-start;
  padding-left: 15vw;
  padding-right: 15vw;
  border: none; /* Ensure no border on Main */
  background-color: ${x5}; /* Set background to match page color */
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1.5rem;
    padding-left: 1rem;
    padding-right: 1rem;
    margin: 1rem 0 0 0;
  }
`,SB=w.section`
  flex: 2 1 480px;
  min-width: 340px;
  font-size: 1.18rem;
  color: ${hc};
  font-family: var(--andover-font-sans);
  padding-left: 0;
  padding-right: 0;
  border: none; /* Ensure no border on Left */
  @media (max-width: 768px) {
    min-width: auto;
    width: 100%;
    font-size: 1rem;
  }
`,jB=w.aside`
  flex: 1 1 320px;
  min-width: 260px;
  background: var(--andover-accent);
  border-radius: 1rem;
  padding: 2.5rem 1.5rem;
  box-shadow: 0 2px 8px #0001;
  height: fit-content;
  font-family: var(--andover-font-serif);
  color: ${hc};
  margin-left: 0;
  border: none; /* Ensure no border on Right */
  @media (max-width: 768px) {
    min-width: auto;
    width: 100%;
    padding: 1.5rem 1rem;
  }
`,_h=w.h2`
  font-size: 2rem;
  margin: 2.5rem 0 1.2rem 0;
  font-family: var(--andover-font-serif);
  color: ${hc};
  border: none; /* Ensure no border on SectionTitle */
  @media (max-width: 768px) {
    font-size: 1.5rem;
    margin: 1.5rem 0 1rem 0;
    text-align: center;
  }
`,Sh=w.div`
  font-size: 1.2rem;
  margin-bottom: 1.2rem;
  font-family: var(--andover-font-serif);
  color: ${hc};
  border: none; /* Ensure no border on Fact */
  @media (max-width: 768px) {
    font-size: 1rem;
    margin-bottom: 1rem;
    text-align: center;
  }
`,y5=Sr`
  from { opacity: 0; transform: translateY(40px); }
  to { opacity: 1; transform: translateY(0); }
`;w.section`
  width: 100vw;
  position: relative;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
  background: ${hc};
  color: ${Ls} !important;
  padding: 4rem 0 2.5rem 0;
  animation: ${y5} 0.8s cubic-bezier(0.4,0,0.2,1);
  box-sizing: border-box;
  padding-left: 0;
  padding-right: 0;
  border: none; /* Ensure no border on LeadershipSection */
  @media (max-width: 768px) {
    padding: 2rem 0 1.5rem 0;
  }
`;w.div`
  width: 100%;
  margin: 0 auto;
  padding: 0;
  box-sizing: border-box;
  border: none; /* Ensure no border on LeadershipContainer */
`;w.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
  border: none; /* Ensure no border on LeadershipTitleRow */
`;w.h2`
  font-family: var(--andover-font-serif);
  font-size: 2.8rem;
  font-weight: 700;
  letter-spacing: 0.01em;
  color: #fff;
  text-align: center;
  margin: 0;
  border: none; /* Ensure no border on LeadershipTitle */
  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;w.h3`
  font-family: var(--andover-font-serif);
  font-size: 1.5rem;
  font-weight: 400;
  color: ${Ls};
  text-align: center;
  margin-top: 0.5rem;
  margin-bottom: 3.5rem;
  max-width: 900px;
  margin-left: auto;
  margin-right: auto;
  border: none; /* Ensure no border on LeadershipSubtitle */
  @media (max-width: 768px) {
    font-size: 1.2rem;
    margin-bottom: 2rem;
    padding: 0 1rem;
  }
`;w.div`
  display: flex;
  justify-content: center;
  align-items: flex-start;
  gap: 3.5rem;
  margin-bottom: 2.5rem;
  animation: ${y5} 1.2s cubic-bezier(0.4,0,0.2,1);
  max-width: 1100px;
  margin-left: auto;
  margin-right: auto;
  box-sizing: border-box;
  overflow-x: auto;
  border: none; /* Ensure no border on LeadershipCardsRow */
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 2rem;
    margin-bottom: 1.5rem;
    align-items: center;
  }
`;w.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 320px;
  background: transparent;
  color: ${Ls} !important;
  box-sizing: border-box;
  text-align: center;
  border: none; /* Ensure no border on LeadershipCard */
  @media (max-width: 768px) {
    width: 280px;
  }
`;w.div`
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: #6c7a89 url('https://via.placeholder.com/120x120?text=Photo') center/cover no-repeat;
  margin-bottom: 1.2rem;
  filter: ${({$isColor:n})=>n?"none":"grayscale(1) contrast(1.1)"};
  border: none; /* Ensure no border on LeaderImg */
  @media (max-width: 768px) {
    width: 100px;
    height: 100px;
    margin-bottom: 1rem;
  }
`;w.div`
  font-family: var(--andover-font-serif);
  font-size: 1.25rem;
  font-weight: 700;
  color: ${Ls} !important;
  margin-bottom: 0.2rem;
  text-align: center;
  border: none; /* Ensure no border on LeaderName */
  @media (max-width: 768px) {
    font-size: 1.1rem;
  }
`;w.div`
  font-family: var(--andover-font-sans);
  font-size: 1.1rem;
  color: ${Ls} !important;
  margin-bottom: 0.7rem;
  text-align: center;
  border: none; /* Ensure no border on LeaderRole */
  @media (max-width: 768px) {
    font-size: 1rem;
    margin-bottom: 0.5rem;
  }
`;w.div`
  font-family: var(--andover-font-sans);
  font-size: 1.05rem;
  color: ${Ls} !important;
  margin-bottom: 0.7rem;
  text-align: center;
  border: none; /* Ensure no border on LeaderDesc */
  @media (max-width: 768px) {
    font-size: 0.95rem;
    margin-bottom: 0.5rem;
  }
`;w(Rt)`
  color: ${Ls};
  text-decoration: none;
  font-family: var(--andover-font-sans);
  font-size: 1.1rem;
  margin-top: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5em;
  transition: color 0.2s ease-in-out;

  &:hover {
    color: #fff;
  }

  svg {
    width: 0.8rem; /* Adjusted for smaller arrow size */
    height: auto;
    margin-top: 3px;
    transition: transform 0.2s ease-in-out;
  }

  &:hover svg {
    transform: translateX(5px) translateY(3px);
  }
`;w.span`
  white-space: nowrap;
`;const AB=w(Rt)`
  font-size: 1.1rem;
  padding: 0.7rem 2rem;
  color: #fff;
  background: ${vs};
  border: none;
  outline: none;
  text-decoration: none;
  font-family: var(--andover-font-sans);
  font-weight: 600;
  cursor: pointer;
  border-radius: 0.5rem;
  box-shadow: 0 2px 8px rgba(68, 184, 243, 0.08);
  margin-top: 1.5rem;
  margin-left: 0;
  display: inline-block;
  transition: background 0.2s, color 0.2s, box-shadow 0.2s;
  &:hover {
    background: #2496c7;
    color: #fff;
    box-shadow: 0 4px 16px rgba(68, 184, 243, 0.15);
    text-decoration: none;
  }
`,TB=()=>{const n=(e,r)=>{e.preventDefault();const o=document.getElementById(r);if(o){const l=o.getBoundingClientRect().top+window.pageYOffset+-120;window.scrollTo({top:l,behavior:"smooth"})}};return d.jsxs(d.Fragment,{children:[d.jsx(hB,{children:d.jsx(mB,{children:"Research"})}),d.jsx(gB,{children:d.jsxs(xB,{children:[d.jsx(bB,{children:d.jsx(wB,{})}),d.jsx(vB,{children:"RESEARCH"}),d.jsxs(yB,{children:[d.jsxs(cx,{as:Rt,to:"/Publications",children:["PUBLICATIONS ",d.jsx(dx,{children:d.jsx(ux,{})})]}),d.jsxs(cx,{href:"#researchareas",onClick:e=>n(e,"researchareas"),children:["RESEARCH AREAS ",d.jsx(dx,{children:d.jsx(ux,{})})]}),d.jsxs(cx,{href:"#researchbenefits",onClick:e=>n(e,"researchbenefits"),children:["DATA & INSIGHTS ",d.jsx(dx,{children:d.jsx(ux,{})})]})]})]})}),d.jsx(pB,{children:d.jsxs(_B,{children:[d.jsxs(SB,{children:[d.jsx(_h,{children:"Our Research"}),d.jsx("p",{children:"DMUN conducts in-depth research to inform our advocacy and programmatic work. Our research initiatives aim to provide valuable insights into youth engagement, education, and global issues."}),d.jsx("p",{children:"We are dedicated to producing high-quality research that contributes to the understanding of youth perspectives and needs."}),d.jsx(_h,{id:"researchareas",children:"Research Areas"}),d.jsx("p",{children:"Our research covers a wide range of topics, including:"}),d.jsxs("ul",{children:[d.jsx("li",{children:"Youth Engagement in Global Governance"}),d.jsx("li",{children:"Educational Access and Equity"}),d.jsx("li",{children:"Youth Leadership and Development"}),d.jsx("li",{children:"Cross-Cultural Exchange and Dialogue"}),d.jsx("li",{children:"Advocacy and Community Action"})]}),d.jsx(_h,{id:"researchbenefits",children:"Research Benefits"}),d.jsx("p",{children:"Engaging with our research offers numerous benefits, including:"}),d.jsxs("p",{children:[d.jsx("li",{children:"Access to cutting-edge insights on youth issues."}),d.jsx("li",{children:"Opportunities to contribute to ongoing research projects."}),d.jsx("li",{children:"Enhanced understanding of global challenges and solutions."}),d.jsx("li",{children:"Networking with researchers and practitioners in the field."}),d.jsx("li",{children:"Recognition through publications and presentations."})]}),d.jsx("p",{children:d.jsx(AB,{to:"/Publications",children:"View all research"})})]}),d.jsxs(jB,{children:[d.jsx(_h,{children:"Research Highlights"}),d.jsxs(Sh,{children:[d.jsx("strong",{children:"30+"})," Research publications"]}),d.jsxs(Sh,{children:[d.jsx("strong",{children:"25"})," Inputs to Multilateral Institutions"]}),d.jsxs(Sh,{children:[d.jsx("strong",{children:"4"})," Policy Researchers"]}),d.jsxs(Sh,{children:[d.jsx("strong",{children:"100%"})," Youth Led"]})]})]})})]})},ac="#44b8f3",jr="#002147",qr="#97e1e6",b5="#E7F1FA",m1="#555",EB="#FFD700",CB=w.section`
  position: relative;
  width: 100vw;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
  height: 350px;
  background: url('/IntegrityPageHeader.jpeg') center/cover no-repeat;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  z-index: 1;
  &::before {
    content: " ";
    position: absolute;
    top: 0; left: 0; right: 0; bottom: 0;
    background-color: rgba(0,0,0,0.4);
    z-index: 2;
  }
`,MB=w.h1`
  position: relative;
  z-index: 3;
  color: #fff !important;
  font-size: 4vw;
  font-family: var(--andover-font-serif);
  font-weight: 400;
  letter-spacing: 0.01em;
  text-shadow: 0 2px 8px #0008;
  text-align: center;
  padding-left: 3vw;
  padding-right: 3vw;
`,DB=w.div`
  /* border-left: 24px solid ${ac}; */
  /* border-right: 25px solid ${ac}; */
  box-sizing: border-box;
  padding-left: 20px;
  padding-right: 20px;
  overflow: hidden;
`,kB=w.section`
  width: 100vw;
  position: relative;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
  background: ${b5};
  padding: 2.5rem 0 0 0;
  box-sizing: border-box;
  padding-left: 20px;
  padding-right: 20px;
  /* border-left: 32px solid ${ac}; */
  /* border-right: 33px solid ${ac}; */
`,RB=w.div`
  /* Max width for content alignment */
  /* Center the content */
  padding: 0; /* Horizontal padding */
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;

  @media (max-width: 768px) {
    padding: 0;
  }
`,zB=w.h2`
  font-family: var(--andover-font-serif);
  font-weight: bold;
  color: #000; /* Pure black as per image for heading */
  font-size: 2.5rem; /* Matches ~26-32px range */
  text-align: center;
  margin: -1rem 0 0 0; /* Adjusted margin-top to create more space */
  padding-top: 0rem; /* Already at its minimum, so no change */
  padding-bottom: 2rem; /* Adjusted bottom padding to bring links closer to heading */

  @media (max-width: 768px) {
    font-size: 2rem;
    padding-top: 0; /* Adjusted mobile padding */
    padding-bottom: 1rem; /* Adjusted mobile padding */
    margin-top: -0.75rem; /* Adjusted mobile margin-top */
  }
`,OB=w.nav`
  display: flex;
  justify-content: center;
  flex-wrap: wrap; /* Allow links to wrap on smaller screens */
  gap: 3.2rem; /* Further increased gap to visually match image */
  margin-bottom: 2rem; /* Increased space below links */
  margin-top: 0.5rem; /* Reduced top margin to bring links closer to heading */

  @media (max-width: 768px) {
    gap: 1.8rem; /* Adjusted mobile gap */
    margin-bottom: 2rem;
    flex-direction: column; /* Stack on very small screens */
    align-items: center;
  }
`,Su=w.a`
  font-family: var(--andover-font-sans);
  text-transform: uppercase;
  letter-spacing: 1px;
  font-weight: 600; /* Semibold */
  color: ${m1};
  text-decoration: none;
  white-space: nowrap; /* Prevent breaking for individual links */
  display: flex;
  align-items: center;
  gap: 0.3em; /* Space between text and arrow */
  transition: color 0.2s ease-in-out;
  font-size: 1rem; /* Adjusted font size for links */

  &:hover {
    text-decoration: underline;
    color: ${jr}; /* Darker on hover */
  }
`,NB=w.div`
  width: 65px; /* Adjusted width for icon */
  height: 65px; /* Adjusted height for icon */
  margin: 2rem auto 0.5rem auto; /* Adjusted bottom margin to create more space */
  display: flex;
  justify-content: center;
  align-items: center;

  svg {
    width: 100%;
    height: 100%;
    fill: ${EB};
  }
`,ju=()=>d.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 14",fill:"none",stroke:"currentColor",strokeWidth:"4",strokeLinecap:"butt",strokeLinejoin:"miter",children:d.jsx("polyline",{points:"2 2 12 12 22 2"})}),Au=w.span`
  display: inline-block;
  font-size: 1.1rem; /* Keeping font-size for consistency if needed, but SVG sizing is primary */
  margin-left: 0.3em; /* Space between text and arrow */
  vertical-align: middle;

  svg {
    width: 1.2rem; /* Adjusted SVG width to match header's arrow size */
    height: auto;
    vertical-align: middle; /* Ensure aligned with text */
    stroke: ${m1}; /* Match color to subnav text */
    transform: translateY(-1px); /* Adjusted to raise the arrow by 2 points */
  }
`,LB=()=>d.jsx("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:d.jsx("path",{d:"M3 21H21M3 21V7L10 3V21M3 21H10M10 21V11H14V21M10 21H14M14 21H21V11L14 7V21Z",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})});w.main`
  display: flex;
  flex-wrap: wrap;
  gap: 3rem;
  margin: 2.5rem 0 0 0;
  align-items: flex-start;
  padding-left: 15vw;
  padding-right: 15vw;
  border: none; /* Ensure no border on Main */
  background-color: ${b5}; /* Set background to match page color */
`;w.section`
  flex: 2 1 480px;
  min-width: 340px;
  font-size: 1.18rem;
  color: ${jr};
  font-family: var(--andover-font-sans);
  padding-left: 0;
  padding-right: 0;
  border: none; /* Ensure no border on Left */
`;w.aside`
  flex: 1 1 320px;
  min-width: 260px;
  background: var(--andover-accent);
  border-radius: 1rem;
  padding: 2.5rem 1.5rem;
  box-shadow: 0 2px 8px #0001;
  height: fit-content;
  font-family: var(--andover-font-serif);
  color: ${jr};
  margin-left: 0;
  border: none; /* Ensure no border on Right */
`;const Tu=w.h2`
  font-size: 2rem;
  margin: 2.5rem 0 1.2rem 0;
  font-family: var(--andover-font-serif);
  color: ${jr};
  border: none; /* Ensure no border on SectionTitle */
`;w.div`
  font-size: 1.2rem;
  margin-bottom: 1.2rem;
  font-family: var(--andover-font-serif);
  color: ${jr};
  border: none; /* Ensure no border on Fact */
`;const w5=Sr`
  from { opacity: 0; transform: translateY(40px); }
  to { opacity: 1; transform: translateY(0); }
`;w.section`
  width: 100vw;
  position: relative;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
  background: ${jr};
  color: ${qr} !important;
  padding: 4rem 0 2.5rem 0;
  animation: ${w5} 0.8s cubic-bezier(0.4,0,0.2,1);
  box-sizing: border-box;
  padding-left: 0;
  padding-right: 0;
  border: none; /* Ensure no border on LeadershipSection */
`;w.div`
  width: 100%;
  margin: 0 auto;
  padding: 0;
  box-sizing: border-box;
  border: none; /* Ensure no border on LeadershipContainer */
`;w.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
  border: none; /* Ensure no border on LeadershipTitleRow */
`;w.h2`
  font-family: var(--andover-font-serif);
  font-size: 2rem;
  font-weight: 800;
  letter-spacing: 0.01em;
  color: ${qr} !important;
  margin: 0;
  text-align: center;
  border: none; /* Ensure no border on LeadershipTitle */
`;w.a`
  font-size: 1.4rem;
  letter-spacing: 0.9px;
  padding: 2rem 4rem;
  border: 1px solid ${qr};
  text-transform: uppercase;
  cursor: pointer;
  background: 0;
  transition: background 0.3s ease;
  max-width: 25rem;
  white-space: normal;
  text-align: center;
  text-decoration: none;
  color: ${qr} !important;
  font-family: var(--andover-font-sans);
  font-style: normal;
  font-stretch: extra-condensed;
  border-radius: 0;
  display: inline-block;
  margin-top: 2rem;
  margin-left: 0;
  &:hover {
    background: ${qr};
    color: ${jr} !important;
  }
`;w.div`
  font-family: var(--andover-font-sans);
  font-size: 1.25rem;
  color: #bfc5c9 !important;
  margin-bottom: 3.5rem;
  max-width: 900px;
  text-align: center;
  margin-left: auto;
  margin-right: auto;
  border: none; /* Ensure no border on LeadershipSubtitle */
`;w.div`
  display: flex;
  justify-content: center;
  align-items: flex-start;
  gap: 3.5rem;
  margin-bottom: 2.5rem;
  animation: ${w5} 1.2s cubic-bezier(0.4,0,0.2,1);
  max-width: 1100px;
  margin-left: auto;
  margin-right: auto;
  box-sizing: border-box;
  overflow-x: auto;
  border: none; /* Ensure no border on LeadershipCardsRow */
`;w.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 320px;
  background: transparent;
  color: ${qr} !important;
  box-sizing: border-box;
  text-align: center;
  border: none; /* Ensure no border on LeadershipCard */
`;w.div`
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: #6c7a89 url('https://via.placeholder.com/120x120?text=Photo') center/cover no-repeat;
  margin-bottom: 1.2rem;
  filter: ${({$isColor:n})=>n?"none":"grayscale(1) contrast(1.1)"};
  border: none; /* Ensure no border on LeaderImg */
`;w.div`
  font-family: var(--andover-font-serif);
  font-size: 1.25rem;
  font-weight: 700;
  color: ${qr} !important;
  margin-bottom: 0.2rem;
  text-align: center;
  border: none; /* Ensure no border on LeaderName */
`;w.div`
  font-family: var(--andover-font-sans);
  font-size: 1.1rem;
  color: ${qr} !important;
  margin-bottom: 0.7rem;
  text-align: center;
  border: none; /* Ensure no border on LeaderRole */
`;w.div`
  font-family: var(--andover-font-sans);
  font-size: 1.05rem;
  color: ${qr} !important;
  margin-bottom: 0.7rem;
  text-align: center;
  border: none; /* Ensure no border on LeaderDesc */
`;w.a`
  color: ${qr} !important;
  text-decoration: none;
  font-family: var(--andover-font-sans);
  font-size: 1.1rem;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  transition: opacity 0.3s ease;
  &:hover {
    opacity: 0.8;
  }
`;const Eu=w.section`
  background: none;
  padding: 0;
  border-radius: 0;
  margin-bottom: 2.5rem;
  max-width: 900px;
  margin-left: auto;
  margin-right: auto;
  text-align: center;
`;w.h3`
  font-family: var(--andover-font-serif);
  font-size: 1.8rem;
  color: ${jr};
  margin: 2rem 0 1rem;
`;w.p`
  font-family: var(--andover-font-sans);
  font-size: 1.1rem;
  line-height: 1.6;
  color: ${jr};
  margin-bottom: 1.5rem;
`;w.span`
  color: ${ac};
  font-weight: 600;
`;w.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin: 2rem 0;
`;w(Rt)`
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  text-decoration: none;
  color: ${jr};
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0,0,0,0.15);
  }
`;w.h4`
  font-family: var(--andover-font-serif);
  font-size: 1.2rem;
  margin-bottom: 0.5rem;
`;w.p`
  font-family: var(--andover-font-sans);
  font-size: 0.9rem;
  color: ${m1};
`;const Dj=w.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-top: 1.5rem;
`,ln=w.a`
  background: ${ac};
  color: #fff;
  font-weight: 600;
  padding: 0.9rem 1.7rem;
  border: none;
  border-radius: 6px;
  font-size: 1.1rem;
  text-decoration: none;
  transition: background 0.2s;
  /* box-shadow: 0 1px 4px rgba(0,0,0,0.07); */
  &:hover {
    background: ${jr};
    color: #fff;
  }
`,UB=w.div`
  height: 3rem;
`,BB=()=>{const n=(e,r)=>{e.preventDefault();const o=document.getElementById(r);if(o){const l=o.getBoundingClientRect().top+window.pageYOffset+-120;window.scrollTo({top:l,behavior:"smooth"})}};return d.jsxs(d.Fragment,{children:[d.jsx(CB,{children:d.jsx(MB,{children:"Integrity"})}),d.jsx(kB,{children:d.jsxs(RB,{children:[d.jsx(NB,{children:d.jsx(LB,{})}),d.jsx(zB,{children:"INTEGRITY"}),d.jsxs(OB,{children:[d.jsxs(Su,{href:"#ourwork",onClick:e=>n(e,"ourwork"),children:["Our Work ",d.jsx(Au,{children:d.jsx(ju,{})})]}),d.jsxs(Su,{href:"#procedures",onClick:e=>n(e,"procedures"),children:["Procedures & Mandates ",d.jsx(Au,{children:d.jsx(ju,{})})]}),d.jsxs(Su,{href:"#dei",onClick:e=>n(e,"dei"),children:["Diversity, Equity, and Inclusion ",d.jsx(Au,{children:d.jsx(ju,{})})]}),d.jsxs(Su,{href:"#compliance",onClick:e=>n(e,"compliance"),children:["Compliance Requirements ",d.jsx(Au,{children:d.jsx(ju,{})})]}),d.jsxs(Su,{href:"#forms",onClick:e=>n(e,"forms"),children:["Compliance & Integrity Forms ",d.jsx(Au,{children:d.jsx(ju,{})})]})]})]})}),d.jsx(UB,{}),d.jsxs(DB,{children:[d.jsxs(Eu,{id:"ourwork",children:[d.jsx(Tu,{children:"We must do our work, the right way."}),d.jsx("p",{children:"We believe that ethical principles are ​fundamental to our mission and vision. ​"}),d.jsx("p",{children:"We hold ourselves to the ​highest standards, ensuring that every ​decision and action aligns with our core ​values and serves the best interests of ​our global community."}),d.jsx("p",{children:"We maintain an independent Inspector-General and Ombudsman, appointed by voting through the individual members of the Foundation."})]}),d.jsxs(Eu,{id:"procedures",children:[d.jsx(Tu,{children:"Procedures and Mandates"}),d.jsx("h3",{children:"Governance & Accountability"}),d.jsx("p",{children:"Our Board of Trustees actively oversees our efforts to uphold ethical standards. They ensure that our policies are effectively implemented and that we are accountable for our actions. Regular audits and reports are conducted to monitor compliance and assess the effectiveness of our measures."}),d.jsx("h3",{children:"Reporting Mechanisms"}),d.jsx("p",{children:"We have established clear and confidential reporting mechanisms for employees, partners, and stakeholders to report any suspected unethical practices. We will not retaliate, nor tolerate such behavior, against any individual for reporting or investigating a concern or complaint of good-faith."}),d.jsx("h3",{children:"Training & Awareness"}),d.jsx("p",{children:"We provide extensive training programs for our employees and partners to raise awareness about ethical business practices, conflict of interest, transparency, and the importance of reporting any unethical behavior."}),d.jsx("h3",{children:"Due Diligence & Risk Assessment"}),d.jsx("p",{children:"We conduct comprehensive risk assessments and due diligence processes to identify and mitigate potential ethical issues within our supply chains. This includes evaluating suppliers for compliance with labor laws and ethical standards."})]}),d.jsxs(Eu,{id:"dei",children:[d.jsx(Tu,{children:"Diversity, Equity, and Inclusion"}),d.jsx("p",{children:"Everyone gets a seat at our table. No exceptions."}),d.jsx("p",{children:"We pride ourselves on ​fostering a diverse and inclusive environment where ​every individual is valued and respected."}),d.jsxs("ul",{children:[d.jsx("li",{children:"We utilize blind recruitment techniques, ensuring that applicants are not discriminated from their backgrounds."}),d.jsx("li",{children:"New employees receive comprehensive onboarding that includes training on our diversity, equity, and inclusion (DEI) policies."}),d.jsx("li",{children:"We support various employee resource groups (ERGs) that provide a sense of community and a platform for employees from different backgrounds to voice their perspectives."}),d.jsx("li",{children:"We encourage open dialogue through regular ​town hall meetings, anonymous feedback ​channels, and open-door policies."})]})]}),d.jsxs(Eu,{id:"compliance",children:[d.jsx(Tu,{children:"Documentation of Compliance Requirements"}),d.jsx("p",{children:"Our strong commitment to ethics is reflected ​in our transparency, accountability, and ​dedication to fostering a culture of ​integrity."}),d.jsx("p",{children:"Henceforth, the Foundation publishes, and reviews, documentation that outlines our stance and policies on major issues of ethical business and compliance. These documents are updated in an annual or biannual basis by the Inspector-General, with advice and consent through the Board of Trustees and the Governing Body of the Foundation."}),d.jsxs(Dj,{children:[d.jsx(ln,{href:"https://docs.google.com/document/d/1L76zIeX6bfJPVDGx9umz5Rh3ne12NxFh_dJYdfLm_TY/edit?tab=t.0",target:"_blank",rel:"noopener noreferrer",children:"Ethical Advocacy Policy"}),d.jsx(ln,{href:"https://docs.google.com/document/d/1AfiyFt6x6h80kcJfoR5Hs1O2SSOnHMYiZrgkDGRtx4o/edit?tab=t.0",target:"_blank",rel:"noopener noreferrer",children:"Academic Integrity Policy"}),d.jsx(ln,{href:"https://docs.google.com/document/d/11v70qjw3qDlEVDD6AapUHQEtZqYyb0Ua4_1T8wBTnj8/edit?tab=t.0",target:"_blank",rel:"noopener noreferrer",children:"Diversity, Equity, and Inclusion and Non-Discrimination Policy"}),d.jsx(ln,{href:"https://docs.google.com/document/d/18HmqvR-1YNcLWvdiUO8-rKB-Tm7PjCuoOZRRDveTugA/edit?tab=t.0",target:"_blank",rel:"noopener noreferrer",children:"Universal Code of Conduct"}),d.jsx(ln,{href:"https://docs.google.com/document/d/1MFOmBTzZlNMGs8i_WSk0rVnmAPpFAo_GLSMHHDi6JCE/edit?tab=t.0",target:"_blank",rel:"noopener noreferrer",children:"Statement on Anti-Corruption"}),d.jsx(ln,{href:"https://docs.google.com/document/d/1ypbleyMl8kdnHRxn0oX5GPVUANl0a4bbR0EQ0bi2g94/edit?tab=t.0",target:"_blank",rel:"noopener noreferrer",children:"Statement on Our Efforts to Prevent Human Trafficking, Involuntary Labor, and Modern Slavery"}),d.jsx(ln,{href:"https://docs.google.com/document/d/16iQhjzuxRA6S7SAAzNWO79wo8DAXzKOBEj84gxyJkhM/edit?tab=t.0",target:"_blank",rel:"noopener noreferrer",children:"Statement on Compliance of International and National Regulations"}),d.jsx(ln,{href:"https://docs.google.com/document/d/19Vqa8ElIUf42opNbiI7YoU9PjYqQO5Aq-XJ_zxNSaE8/edit?tab=t.0",target:"_blank",rel:"noopener noreferrer",children:"Guidelines for Partners of the Foundation"}),d.jsx(ln,{href:"https://docs.google.com/document/d/19Vqa8ElIUf42opNbiI7YoU9PjYqQO5Aq-XJ_zxNSaE8/edit?tab=t.0",target:"_blank",rel:"noopener noreferrer",children:"Declaration on Political Independence and Neutrality"}),d.jsx(ln,{href:"https://docs.google.com/document/d/1ukF4vFS-7P5adS4BNjhtroZVSLEFM43C0cxt4eS39vQ/edit?tab=t.0",target:"_blank",rel:"noopener noreferrer",children:"Temporary Procedures on Artificial Generative Intelligence"})]})]}),d.jsxs(Eu,{id:"forms",children:[d.jsx(Tu,{children:"Database of Compliance and Integrity Forms"}),d.jsx("p",{children:"Members of the Foundation, staff, members of the public, governments, law enforcement, and other stakeholders can request the Foundation for further support or information on certain matters defined by the Foundation or relevant regulations."}),d.jsxs("p",{children:["Such requests can be downloaded from our database below. All forms must be submitted digitally as a .pdf file to ",d.jsx("a",{href:"mailto:enquiries@dmun.org",children:"enquiries@dmun.org"}),' under the header "Compliance and Integrity Request". The Foundation will avail every effort to deliver the information or support requested within 1 month from the submission of the form.']}),d.jsx("p",{children:d.jsx("em",{children:"Please note that some information cannot be disclosed due to relevant regulation. This includes personally-identifiable information of members that are not the requestor, or any other information that can jeopardize other individuals' privacy and safety."})}),d.jsxs(Dj,{children:[d.jsx(ln,{href:"https://docs.google.com/document/d/1ClafUExgnWyJDoQBPuLPx5WNr2GLO7kti4zmtnFTnoA/edit?tab=t.0",target:"_blank",rel:"noopener noreferrer",children:"Form E1 - Request for Investigation by the Office of the Inspector-General"}),d.jsx(ln,{href:"https://docs.google.com/document/d/1mwJhQ53FPRDrXDXoieU8IomeZForTwGyqZpvPBSoGsc/edit?tab=t.0",target:"_blank",rel:"noopener noreferrer",children:"Form E2 - Employee Request for Mediation by the Office of the Ombudsman"}),d.jsx(ln,{href:"https://docs.google.com/document/d/1jYkW1D3zCAWMTZ1SiV6V4yOHS4Qg8ccRcLedrh4le3s/edit?tab=t.0",target:"_blank",rel:"noopener noreferrer",children:"Form E3 - Public Information Request"}),d.jsx(ln,{href:"https://docs.google.com/document/d/13pWq13WL2e4skul_DLF9ygIIZ-_0qJd6AqDoarhmgSk/edit?tab=t.0",target:"_blank",rel:"noopener noreferrer",children:"Form E4 - Government and Law Enforcement Information Request"}),d.jsx(ln,{href:"https://docs.google.com/document/d/1X70uOoFt3suU8p4hr2hJhgihzVu81luker8U8wfFIQc/edit?tab=t.0",target:"_blank",rel:"noopener noreferrer",children:"Form E5 - Request for Removal of All Associated Data of a Individual Member"}),d.jsx(ln,{href:"https://docs.google.com/document/d/1cNZJ0xGJv-1Gg8wNaq2TFpqgd09F2mlcZgWto9tK8IA/edit?tab=t.0",target:"_blank",rel:"noopener noreferrer",children:"Form E6 - Request for Deletion of Unauthorized Intellectual Property"}),d.jsx(ln,{href:"https://docs.google.com/document/d/1Iz4ocLvjsH5VdxzGxS1VMbNHvXv0uPxYSqgaYUtXtto/edit?tab=t.0",target:"_blank",rel:"noopener noreferrer",children:"Form E7 - Request Access to Personal Data"}),d.jsx(ln,{href:"https://docs.google.com/document/d/1_Zo9vJQFgmgcw8gSpj14IpZurizeZ7n3SaXngqH1Ebw/edit?tab=t.0",target:"_blank",rel:"noopener noreferrer",children:"Form E8 - Employee Request on Advisory Opinion"})]})]})]})]})},Co="#44b8f3",cr="#002147",Xr="#97e1e6",_5="#E7F1FA",S5="#555",$B="#FFD700",PB=w.section`
  position: relative;
  width: 100vw;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
  height: 350px;
  background: url('/MandatePageHeader.jpeg') center/cover no-repeat;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  z-index: 1;
  &::before {
    content: " ";
    position: absolute;
    top: 0; left: 0; right: 0; bottom: 0;
    background-color: rgba(0,0,0,0.4);
    z-index: 2;
  }
  @media (max-width: 768px) {
    height: 200px;
    min-height: 200px;
    max-height: 200px;
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center center;
  }
`,VB=w.h1`
  position: relative;
  z-index: 3;
  color: #fff !important;
  font-size: 4vw;
  font-family: var(--andover-font-serif);
  font-weight: 400;
  letter-spacing: 0.01em;
  text-shadow: 0 2px 8px #0008;
  text-align: center;
  padding-left: 3vw;
  padding-right: 3vw;
  @media (max-width: 768px) {
    font-size: 1.5rem;
    padding-left: 1rem;
    padding-right: 1rem;
    text-align: center;
    word-break: break-word;
  }
`,FB=w.div`
  border-left: 24px solid ${Co};
  border-right: 25px solid ${Co};
  box-sizing: border-box;
  padding-left: 20px;
  padding-right: 20px;
  overflow: hidden;
  @media (max-width: 768px) {
    padding-left: 8px;
    padding-right: 8px;
    border-left: 12px solid ${Co};
    border-right: 12px solid ${Co};
  }
`,HB=w.section`
  width: 100vw;
  position: relative;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
  background: ${_5};
  padding: 2.5rem 0 0 0;
  box-sizing: border-box;
  padding-left: 20px;
  padding-right: 20px;
  border-left: 32px solid ${Co};
  border-right: 33px solid ${Co};
  @media (max-width: 768px) {
    padding: 1.5rem 0 0 0;
    padding-left: 10px;
    padding-right: 10px;
    border-left: 15px solid ${Co};
    border-right: 15px solid ${Co};
  }
`,YB=w.div`
  /* Max width for content alignment */
  /* Center the content */
  padding: 0; /* Horizontal padding */
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  @media (max-width: 768px) {
    padding: 0 1rem;
  }
`,GB=w.h2`
  font-family: var(--andover-font-serif);
  font-weight: bold;
  color: #000; /* Pure black as per image for heading */
  font-size: 2.5rem; /* Matches ~26-32px range */
  text-align: center;
  margin: -1rem 0 0 0; /* Adjusted margin-top to create more space */
  padding-top: 0rem; /* Already at its minimum, so no change */
  padding-bottom: 2rem; /* Adjusted bottom padding to bring links closer to heading */

  @media (max-width: 768px) {
    font-size: 2rem;
    padding-top: 0;
    padding-bottom: 1rem;
    margin-top: -0.75rem;
  }
`,IB=w.nav`
  display: flex;
  justify-content: center;
  flex-wrap: wrap; /* Allow links to wrap on smaller screens */
  gap: 3.2rem; /* Further increased gap to visually match image */
  margin-bottom: 2rem; /* Increased space below links */
  margin-top: 0.5rem; /* Reduced top margin to bring links closer to heading */

  @media (max-width: 768px) {
    gap: 1.8rem;
    margin-bottom: 2rem;
    flex-direction: column;
    align-items: center;
  }
`,fx=w.a`
  font-family: var(--andover-font-sans);
  text-transform: uppercase;
  letter-spacing: 1px;
  font-weight: 600; /* Semibold */
  color: ${S5};
  text-decoration: none;
  white-space: nowrap; /* Prevent breaking for individual links */
  display: flex;
  align-items: center;
  gap: 0.3em; /* Space between text and arrow */
  transition: color 0.2s ease-in-out;
  font-size: 1rem; /* Adjusted font size for links */

  &:hover {
    text-decoration: underline;
    color: ${cr}; /* Darker on hover */
  }
  @media (max-width: 768px) {
    font-size: 0.9rem;
    white-space: normal;
    text-align: center;
  }
`,qB=w.div`
  width: 65px; /* Adjusted width for icon */
  height: 65px; /* Adjusted height for icon */
  margin: 2rem auto 0.5rem auto; /* Adjusted bottom margin to create more space */
  display: flex;
  justify-content: center;
  align-items: center;

  svg {
    width: 100%;
    height: 100%;
    fill: ${$B};
  }
`,hx=()=>d.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 14",fill:"none",stroke:"currentColor",strokeWidth:"4",strokeLinecap:"butt",strokeLinejoin:"miter",children:d.jsx("polyline",{points:"2 2 12 12 22 2"})}),mx=w.span`
  display: inline-block;
  font-size: 1.1rem; /* Keeping font-size for consistency if needed, but SVG sizing is primary */
  margin-left: 0.3em; /* Space between text and arrow */
  vertical-align: middle;

  svg {
    width: 1.2rem; /* Adjusted SVG width to match header's arrow size */
    height: auto;
    vertical-align: middle; /* Ensure aligned with text */
    stroke: ${S5}; /* Match color to subnav text */
    transform: translateY(-1px); /* Adjusted to raise the arrow by 2 points */
  }
`,XB=()=>d.jsx("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:d.jsx("path",{d:"M3 21H21M3 21V7L10 3V21M3 21H10M10 21V11H14V21M10 21H14M14 21H21V11L14 7V21Z",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})}),WB=w.main`
  display: flex;
  flex-wrap: wrap;
  gap: 3rem;
  margin: 2.5rem 0 0 0;
  align-items: flex-start;
  padding-left: 15vw;
  padding-right: 15vw;
  border: none; /* Ensure no border on Main */
  background-color: ${_5}; /* Set background to match page color */
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1.5rem;
    padding-left: 1rem;
    padding-right: 1rem;
    margin: 1rem 0 0 0;
  }
`,KB=w.section`
  flex: 2 1 480px;
  min-width: 340px;
  font-size: 1.18rem;
  color: ${cr};
  font-family: var(--andover-font-sans);
  padding-left: 0;
  padding-right: 0;
  border: none; /* Ensure no border on Left */
  @media (max-width: 768px) {
    min-width: auto;
    width: 100%;
    font-size: 1rem;
  }
`,ZB=w.aside`
  flex: 1 1 320px;
  min-width: 260px;
  background: var(--andover-accent);
  border-radius: 1rem;
  padding: 2.5rem 1.5rem;
  box-shadow: 0 2px 8px #0001;
  height: fit-content;
  font-family: var(--andover-font-serif);
  color: ${cr};
  margin-left: 0;
  border: none; /* Ensure no border on Right */
  @media (max-width: 768px) {
    min-width: auto;
    width: 100%;
    padding: 1.5rem 1rem;
  }
`,Cu=w.h2`
  font-size: 2rem;
  margin: 1rem 0 1.2rem 0;
  font-family: var(--andover-font-serif);
  color: ${cr};
  border: none; /* Ensure no border on SectionTitle */
  scroll-margin-top: 100px;
`,jh=w.div`
  font-size: 1.2rem;
  margin-bottom: 1.2rem;
  font-family: var(--andover-font-serif);
  color: ${cr};
  border: none;
`;w.div`
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: ${cr};
`;w.div`
  font-size: 1rem;
  line-height: 1.4;
`;const j5=Sr`
  from { opacity: 0; transform: translateY(40px); }
  to { opacity: 1; transform: translateY(0); }
`;w.section`
  width: 100vw;
  position: relative;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
  background: ${cr};
  color: ${Xr} !important;
  padding: 4rem 0 2.5rem 0;
  animation: ${j5} 0.8s cubic-bezier(0.4,0,0.2,1);
  box-sizing: border-box;
  padding-left: 0;
  padding-right: 0;
  border: none; /* Ensure no border on LeadershipSection */
`;w.div`
  width: 100%;
  margin: 0 auto;
  padding: 0;
  box-sizing: border-box;
  border: none; /* Ensure no border on LeadershipContainer */
`;w.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
  border: none; /* Ensure no border on LeadershipTitleRow */
`;w.h2`
  font-family: var(--andover-font-serif);
  font-size: 2rem;
  font-weight: 800;
  letter-spacing: 0.01em;
  color: ${Xr} !important;
  margin: 0;
  text-align: center;
  border: none; /* Ensure no border on LeadershipTitle */
`;w.a`
  font-size: 1.4rem;
  letter-spacing: 0.9px;
  padding: 2rem 4rem;
  border: 1px solid ${Xr};
  text-transform: uppercase;
  cursor: pointer;
  background: 0;
  transition: background 0.3s ease;
  max-width: 25rem;
  white-space: normal;
  text-align: center;
  text-decoration: none;
  color: ${Xr} !important;
  font-family: var(--andover-font-sans);
  font-style: normal;
  font-stretch: extra-condensed;
  border-radius: 0;
  display: inline-block;
  margin-top: 2rem;
  margin-left: 0;
  &:hover {
    background: ${Xr};
    color: ${cr} !important;
  }
`;w.div`
  font-family: var(--andover-font-sans);
  font-size: 1.25rem;
  color: #bfc5c9 !important;
  margin-bottom: 3.5rem;
  max-width: 900px;
  text-align: center;
  margin-left: auto;
  margin-right: auto;
  border: none; /* Ensure no border on LeadershipSubtitle */
`;w.div`
  display: flex;
  justify-content: center;
  align-items: flex-start;
  gap: 3.5rem;
  margin-bottom: 2.5rem;
  animation: ${j5} 1.2s cubic-bezier(0.4,0,0.2,1);
  max-width: 1100px;
  margin-left: auto;
  margin-right: auto;
  box-sizing: border-box;
  overflow-x: auto;
  border: none; /* Ensure no border on LeadershipCardsRow */
`;w.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 320px;
  background: transparent;
  color: ${Xr} !important;
  box-sizing: border-box;
  text-align: center;
  border: none; /* Ensure no border on LeadershipCard */
`;w.div`
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: #6c7a89 url('https://via.placeholder.com/120x120?text=Photo') center/cover no-repeat;
  margin-bottom: 1.2rem;
  filter: ${({$isColor:n})=>n?"none":"grayscale(1) contrast(1.1)"};
  border: none; /* Ensure no border on LeaderImg */
`;w.div`
  font-family: var(--andover-font-serif);
  font-size: 1.25rem;
  font-weight: 700;
  color: ${Xr} !important;
  margin-bottom: 0.2rem;
  text-align: center;
  border: none; /* Ensure no border on LeaderName */
`;w.div`
  font-family: var(--andover-font-sans);
  font-size: 1.1rem;
  color: ${Xr} !important;
  margin-bottom: 0.7rem;
  text-align: center;
  border: none; /* Ensure no border on LeaderRole */
`;w.div`
  font-family: var(--andover-font-sans);
  font-size: 1.05rem;
  color: ${Xr} !important;
  margin-bottom: 0.7rem;
  text-align: center;
  border: none; /* Ensure no border on LeaderDesc */
`;w.a`
  color: ${Xr} !important;
  text-decoration: none;
  font-family: var(--andover-font-sans);
  font-size: 1.1rem;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  transition: opacity 0.3s ease;
  &:hover {
    opacity: 0.8;
  }
`;w.section`
  margin: 4rem 0;
  padding: 0 2rem;
`;w.h3`
  font-family: var(--andover-font-serif);
  font-size: 1.8rem;
  color: ${cr};
  margin: 2rem 0 1rem;
`;w.p`
  font-family: var(--andover-font-sans);
  font-size: 1.1rem;
  line-height: 1.6;
  color: ${cr};
  margin-bottom: 1.5rem;
`;w.span`
  color: ${Co};
  font-weight: 600;
`;w.div`
  background: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  margin-bottom: 2rem;
`;w.h4`
  font-family: var(--andover-font-serif);
  font-size: 1.4rem;
  color: ${cr};
  margin-bottom: 1rem;
`;w.p`
  font-family: var(--andover-font-sans);
  font-size: 1.1rem;
  line-height: 1.6;
  color: ${cr};
`;const QB=()=>d.jsxs(d.Fragment,{children:[d.jsx(PB,{children:d.jsx(VB,{children:"Mandate"})}),d.jsx(HB,{children:d.jsxs(YB,{children:[d.jsx(qB,{children:d.jsx(XB,{})}),d.jsx(GB,{children:"MANDATE"}),d.jsxs(IB,{children:[d.jsxs(fx,{href:"#Mission",children:["MISSION & VISION ",d.jsx(mx,{children:d.jsx(hx,{})})]}),d.jsxs(fx,{href:"#Goals",children:["STRATEGIC GOALS ",d.jsx(mx,{children:d.jsx(hx,{})})]}),d.jsxs(fx,{href:"#Value",children:["CORE VALUES ",d.jsx(mx,{children:d.jsx(hx,{})})]})]})]})}),d.jsx(FB,{children:d.jsxs(WB,{children:[d.jsxs(KB,{children:[d.jsx(Cu,{children:"Our Mandate"}),d.jsx("p",{children:"DMUN's mandate is to empower youth globally through education in diplomacy, leadership, and international relations. We are committed to fostering a new generation of leaders who can navigate complex global challenges with integrity and effectiveness."}),d.jsx("p",{children:"Our mandate is rooted in the belief that informed and engaged youth are essential for building a more peaceful and sustainable world."}),d.jsx(Cu,{id:"Mission",children:"Mission & Vision"}),d.jsx("p",{children:"Our mission is to provide unparalleled opportunities for young people to engage in global discourse, develop critical skills, and contribute to meaningful change. Our vision is a world where every young person has the opportunity to become a global citizen and leader."}),d.jsx(Cu,{id:"Goals",children:"Strategic Goals"}),d.jsx("p",{children:"To fulfill our mandate, we focus on the following strategic goals:"}),d.jsxs("ul",{children:[d.jsx("li",{children:"Expand access to Model UN and related educational programs."}),d.jsx("li",{children:"Enhance leadership and diplomatic skills among youth."}),d.jsx("li",{children:"Foster cross-cultural understanding and collaboration."}),d.jsx("li",{children:"Promote youth participation in global decision-making processes."}),d.jsx("li",{children:"Build a sustainable and impactful organization."})]}),d.jsx(Cu,{id:"Value",children:"Core Values"}),d.jsx("p",{children:"Our work is guided by a set of core values:"}),d.jsxs("p",{children:[d.jsx("li",{children:"Integrity and Ethics"}),d.jsx("li",{children:"Inclusivity and Diversity"}),d.jsx("li",{children:"Excellence and Innovation"}),d.jsx("li",{children:"Collaboration and Respect"}),d.jsx("li",{children:"Impact and Sustainability"})]}),d.jsx("p",{})]}),d.jsxs(ZB,{children:[d.jsx(Cu,{children:"Mandate Highlights"}),d.jsxs(jh,{children:[d.jsx("strong",{children:"5"})," Years of empowering youth"]}),d.jsxs(jh,{children:[d.jsx("strong",{children:"158"})," Countries reached"]}),d.jsxs(jh,{children:[d.jsx("strong",{children:"23,129"})," Youth impacted"]}),d.jsxs(jh,{children:[d.jsx("strong",{children:"62%"})," of budget was used for youth youth and advocacy"]}),d.jsx("br",{}),d.jsx("a",{href:"/Constitution.pdf",target:"_blank",rel:"noopener noreferrer",children:d.jsx("button",{children:d.jsx("strong",{children:"Our Constitution"})})})]})]})})]}),Mo="#44b8f3",ur="#002147",Wr="#97e1e6",A5="#E7F1FA",T5="#555",JB="#FFD700",e$=w.section`
  position: relative;
  width: 100vw;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
  height: 350px;
  background: url('/TakeActionPageHeader.jpeg') center/cover no-repeat;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  z-index: 1;
  &::before {
    content: " ";
    position: absolute;
    top: 0; left: 0; right: 0; bottom: 0;
    background-color: rgba(0,0,0,0.4);
    z-index: 2;
  }
  @media (max-width: 768px) {
    height: 200px;
    min-height: 200px;
    max-height: 200px;
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center center;
  }
`,t$=w.h1`
  position: relative;
  z-index: 3;
  color: #fff !important;
  font-size: 4vw;
  font-family: var(--andover-font-serif);
  font-weight: 400;
  letter-spacing: 0.01em;
  text-shadow: 0 2px 8px #0008;
  text-align: center;
  padding-left: 3vw;
  padding-right: 3vw;
  @media (max-width: 768px) {
    font-size: 1.5rem;
    padding-left: 1rem;
    padding-right: 1rem;
    text-align: center;
    word-break: break-word;
  }
`,n$=w.div`
  border-left: 24px solid ${Mo};
  border-right: 25px solid ${Mo};
  box-sizing: border-box;
  padding-left: 20px;
  padding-right: 20px;
  overflow: hidden;
  @media (max-width: 768px) {
    padding-left: 8px;
    padding-right: 8px;
    border-left: 12px solid ${Mo};
    border-right: 12px solid ${Mo};
  }
`,i$=w.main`
  display: flex;
  flex-wrap: wrap;
  gap: 3rem;
  margin: 2.5rem 0 0 0;
  align-items: flex-start;
  padding-left: 15vw;
  padding-right: 15vw;
  border: none; /* Ensure no border on Main */
  background-color: ${A5}; /* Set background to match page color */
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1.5rem;
    padding-left: 1rem;
    padding-right: 1rem;
    margin: 1rem 0 0 0;
  }
`,r$=w.section`
  flex: 2 1 480px;
  min-width: 340px;
  font-size: 1.18rem;
  color: ${ur};
  font-family: var(--andover-font-sans);
  padding-left: 0;
  padding-right: 0;
  border: none; /* Ensure no border on Left */
  @media (max-width: 768px) {
    min-width: auto;
    width: 100%;
    font-size: 1rem;
  }
`,o$=w.aside`
  flex: 1 1 320px;
  min-width: 260px;
  background: var(--andover-accent);
  border-radius: 1rem;
  padding: 2.5rem 1.5rem;
  box-shadow: 0 2px 8px #0001;
  height: fit-content;
  font-family: var(--andover-font-serif);
  color: ${ur};
  margin-left: 0;
  border: none; /* Ensure no border on Right */
  @media (max-width: 768px) {
    min-width: auto;
    width: 100%;
    padding: 1.5rem 1rem;
  }
`,px=w.section`
  margin-bottom: 2rem;
  scroll-margin-top: 100px; /* Add scroll margin for header offset */
  @media (max-width: 768px) {
    margin-bottom: 1rem;
    padding: 0 0.5rem;
  }
`,Ah=w.button`
  display: block;
  background: ${ur};
  color: white;
  font-family: var(--andover-font-serif);
  font-size: 1.1rem;
  font-weight: 600;
  border: none;
  border-radius: 2rem;         /* More rounded edges */
  padding: 0.7rem 2rem;        /* More horizontal padding for a pill look */
  margin: 0.5rem auto 0.5rem auto; /* Center the button and add vertical spacing */
  cursor: pointer;
  transition: background 0.2s;
  text-align: center;
  width: fit-content;          /* Button only as wide as its content */
  min-width: 160px;            /* Optional: minimum width for consistency */

  &:hover {
    background: ${Mo};
  }
`,Th=w.h2`
  font-size: 2rem;
  margin: 2.5rem 0 1.2rem 0;
  font-family: var(--andover-font-serif);
  color: ${ur};
  border: none; /* Ensure no border on SectionTitle */
  @media (max-width: 768px) {
    font-size: 1.5rem;
    margin: 1.5rem 0 1rem 0;
    text-align: center;
  }
`,Eh=w.p`
  font-family: var(--andover-font-sans);
  font-size: 1rem;
  line-height: 1.6;
  color: #333;
  margin-bottom: 1rem;
  @media (max-width: 768px) {
    font-size: 0.95rem;
    text-align: center;
    margin-bottom: 0.5rem;
  }
`,Ch=w.div`
  font-size: 1.2rem;
  margin-bottom: 1.2rem;
  font-family: var(--andover-font-serif);
  color: ${ur};
  border: none; /* Ensure no border on Fact */
  @media (max-width: 768px) {
    font-size: 1rem;
    margin-bottom: 1rem;
    text-align: center;
  }
`;w.h3`
  font-family: var(--andover-font-serif);
  font-size: 1.3rem;
  color: ${ur};
  margin-bottom: 0.5rem;
  @media (max-width: 768px) {
    font-size: 1.1rem;
    margin-bottom: 0.3rem;
  }
`;w.p`
  font-family: var(--andover-font-sans);
  font-size: 0.95rem;
  color: #555;
  @media (max-width: 768px) {
    font-size: 0.9rem;
    text-align: center;
  }
`;const E5=Sr`
  from { opacity: 0; transform: translateY(40px); }
  to { opacity: 1; transform: translateY(0); }
`;w.section`
  width: 100vw;
  position: relative;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
  background: ${ur};
  color: ${Wr} !important;
  padding: 4rem 0 2.5rem 0;
  animation: ${E5} 0.8s cubic-bezier(0.4,0,0.2,1);
  box-sizing: border-box;
  padding-left: 0;
  padding-right: 0;
  border: none; /* Ensure no border on LeadershipSection */
  @media (max-width: 768px) {
    padding: 2rem 0 1.5rem 0;
  }
`;w.div`
  width: 100%;
  margin: 0 auto;
  padding: 0;
  box-sizing: border-box;
  border: none; /* Ensure no border on LeadershipContainer */
`;w.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
  border: none; /* Ensure no border on LeadershipTitleRow */
`;w.h2`
  font-family: var(--andover-font-serif);
  font-size: 2rem;
  font-weight: 800;
  letter-spacing: 0.01em;
  color: ${Wr} !important;
  margin: 0;
  text-align: center;
  border: none; /* Ensure no border on LeadershipTitle */
  @media (max-width: 768px) {
    font-size: 1.5rem;
  }
`;w.a`
  font-size: 1.4rem;
  letter-spacing: 0.9px;
  padding: 2rem 4rem;
  border: 1px solid ${Wr};
  text-transform: uppercase;
  cursor: pointer;
  background: 0;
  transition: background 0.3s ease;
  max-width: 25rem;
  white-space: normal;
  text-align: center;
  text-decoration: none;
  color: ${Wr} !important;
  font-family: var(--andover-font-sans);
  font-style: normal;
  font-stretch: extra-condensed;
  border-radius: 0;
  display: inline-block;
  margin-top: 2rem;
  margin-left: 0;
  &:hover {
    background: ${Wr};
    color: ${ur} !important;
  }
`;w.div`
  font-family: var(--andover-font-sans);
  font-size: 1.25rem;
  color: #bfc5c9 !important;
  margin-bottom: 3.5rem;
  max-width: 900px;
  text-align: center;
  margin-left: auto;
  margin-right: auto;
  border: none; /* Ensure no border on LeadershipSubtitle */
`;w.div`
  display: flex;
  justify-content: center;
  align-items: flex-start;
  gap: 3.5rem;
  margin-bottom: 2.5rem;
  animation: ${E5} 1.2s cubic-bezier(0.4,0,0.2,1);
  max-width: 1100px;
  margin-left: auto;
  margin-right: auto;
  box-sizing: border-box;
  overflow-x: auto;
  border: none; /* Ensure no border on LeadershipCardsRow */
`;w.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 320px;
  background: transparent;
  color: ${Wr} !important;
  box-sizing: border-box;
  text-align: center;
  border: none; /* Ensure no border on LeadershipCard */
`;w.div`
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: #6c7a89 url('https://via.placeholder.com/120x120?text=Photo') center/cover no-repeat;
  margin-bottom: 1.2rem;
  filter: ${({$isColor:n})=>n?"none":"grayscale(1) contrast(1.1)"};
  border: none; /* Ensure no border on LeaderImg */
`;w.div`
  font-family: var(--andover-font-serif);
  font-size: 1.25rem;
  font-weight: 700;
  color: ${Wr} !important;
  margin-bottom: 0.2rem;
  text-align: center;
  border: none; /* Ensure no border on LeaderName */
`;w.div`
  font-family: var(--andover-font-sans);
  font-size: 1.1rem;
  color: ${Wr} !important;
  margin-bottom: 0.7rem;
  text-align: center;
  border: none; /* Ensure no border on LeaderRole */
`;w.div`
  font-family: var(--andover-font-sans);
  font-size: 1.05rem;
  color: ${Wr} !important;
  margin-bottom: 0.7rem;
  text-align: center;
  border: none; /* Ensure no border on LeaderDesc */
`;w.a`
  color: ${Wr} !important;
  text-decoration: underline;
  font-family: var(--andover-font-sans);
  font-size: 1rem;
  border: none; /* Ensure no border on LeaderLink */
`;w.a`
  font-family: var(--andover-font-sans);
  color: ${Mo};
  text-decoration: none;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 0.3em;
  transition: color 0.2s ease-in-out;

  &:hover {
    text-decoration: underline;
    color: ${ur};
  }

  svg {
    width: 0.8rem; /* Adjusted for even smaller arrow size */
    height: auto;
    stroke: ${Mo};
    transition: stroke 0.2s ease-in-out;
  }
`;w.h3`
  font-family: var(--andover-font-serif);
  font-size: 1.5rem;
  color: ${ur};
  margin-top: 2rem;
  margin-bottom: 1rem;
  border: none; /* Ensure no border on SmallSectionTitle */
`;const a$=w.div`
  width: 65px;
  height: 65px;
  margin: 2rem auto 0.5rem auto;
  display: flex;
  justify-content: center;
  align-items: center;

  svg {
    width: 100%;
    height: 100%;
    fill: ${JB};
  }
`,Mh=()=>d.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 14",fill:"none",stroke:"currentColor",strokeWidth:"4",strokeLinecap:"butt",strokeLinejoin:"miter",children:d.jsx("polyline",{points:"2 2 12 12 22 2"})}),Dh=w.span`
  display: inline-block;
  font-size: 1.1rem;
  margin-left: 0.3em;
  vertical-align: middle;

  svg {
    width: 1.2rem;
    height: auto;
    vertical-align: middle;
    stroke: ${T5};
    transform: translateY(-1px);
  }
`,s$=()=>d.jsx("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:d.jsx("path",{d:"M3 21H21M3 21V7L10 3V21M3 21H10M10 21V11H14V21M10 21H14M14 21H21V11L14 7V21Z",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})}),l$=w.section`
  width: 100vw;
  position: relative;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
  background: ${A5};
  padding: 2.5rem 0 0 0;
  box-sizing: border-box;
  padding-left: 20px;
  padding-right: 20px;
  border-left: 32px solid ${Mo};
  border-right: 33px solid ${Mo};
`,c$=w.div`
  /* Max width for content alignment */
  /* Center the content */
  padding: 0; /* Horizontal padding */
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;

  @media (max-width: 768px) {
    padding: 0;
  }
`,u$=w.h2`
  font-family: var(--andover-font-serif);
  font-size: 2.2rem;
  color: ${ur};
  margin-bottom: 0.8rem;
  font-weight: 400;
`,d$=w.nav`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 3.2rem;
  margin-bottom: 2rem;
  margin-top: 0.5rem;

  @media (max-width: 768px) {
    gap: 1.8rem;
    margin-bottom: 2rem;
    flex-direction: column;
    align-items: center;
  }
`,kh=w.a`
  font-family: var(--andover-font-sans);
  text-transform: uppercase;
  letter-spacing: 1px;
  font-weight: 600;
  color: ${T5};
  text-decoration: none;
  white-space: nowrap;
  display: flex;
  align-items: center;
  gap: 0.3em;
  transition: color 0.2s ease-in-out;
  font-size: 1rem;

  &:hover {
    text-decoration: underline;
    color: ${ur};
  }
`,f$=()=>d.jsxs(d.Fragment,{children:[d.jsx(e$,{children:d.jsx(t$,{children:"Take Action"})}),d.jsx(l$,{children:d.jsxs(c$,{children:[d.jsx(a$,{children:d.jsx(s$,{})}),d.jsx(u$,{children:"TAKE ACTION"}),d.jsxs(d$,{children:[d.jsxs(kh,{href:"#get-involved",children:["GET INVOLVED ",d.jsx(Dh,{children:d.jsx(Mh,{})})]}),d.jsxs(kh,{href:"#ways-to-take-action",children:["WAYS TO TAKE ACTION ",d.jsx(Dh,{children:d.jsx(Mh,{})})]}),d.jsxs(kh,{href:"#support-our-mission",children:["SUPPORT OUR MISSION ",d.jsx(Dh,{children:d.jsx(Mh,{})})]}),d.jsxs(kh,{href:"https://donorbox.org/giving-dmun",target:"_blank",rel:"noopener noreferrer",children:["DONATE ONLINE ",d.jsx(Dh,{children:d.jsx(Mh,{})})]})]})]})}),d.jsx(n$,{children:d.jsxs(i$,{children:[d.jsxs(r$,{children:[d.jsxs(px,{id:"get-involved",children:[d.jsx(Th,{children:"Get Involved"}),d.jsx(Eh,{children:"Join us in our mission to empower youth and create positive change in our communities. There are many ways to get involved and make a difference."})]}),d.jsxs(px,{id:"ways-to-take-action",children:[d.jsx(Th,{children:"Ways to Take Action"}),d.jsx(Eh,{children:"Whether you're interested in advocacy, research, or direct community involvement, we have opportunities that match your interests and skills."})]}),d.jsxs(px,{id:"support-our-mission",children:[d.jsx(Th,{children:"Support Our Mission"}),d.jsx(Eh,{children:"Your support empowers us to continue our mission of empowering youth and providing quality education for all. By donating, you directly contribute to global education initiatives, offering scholarships, mentorship programs, and leadership opportunities to young people from diverse backgrounds, ensuring they have the resources to succeed."}),d.jsx(Eh,{children:d.jsx("a",{href:"https://donorbox.org/giving-dmun",children:d.jsx("button",{children:"Donate Now  "})})})]})]}),d.jsxs(o$,{children:[d.jsx(Th,{children:"Quick Actions"}),d.jsx(Ch,{children:d.jsx(Ah,{onClick:()=>window.open("https://mymun.com/dmun","_blank"),children:"Join Our Programs"})}),d.jsx(Ch,{children:d.jsx(Ah,{onClick:()=>window.location.href="/volunteer",children:"Volunteer"})}),d.jsx(Ch,{children:d.jsx(Ah,{onClick:()=>window.location.href="/donate",children:"Support Our Work"})}),d.jsx(Ch,{children:d.jsx(Ah,{onClick:()=>window.location.href="/membership",children:"Stay Connected"})})]})]})})]}),yt=({title:n,path:e,summary:r,sections:o=[],keywords:a=[],type:l="page"})=>{const u=Array.isArray(o)?o:[o],f=(a.length?a:[n]).map(m=>m.toLowerCase());return{title:n,path:e,summary:r,type:l,keywords:f,content:[r,...u,f.join(" ")].join(" ")}},h$=[yt({title:"Home",path:"/",summary:"DMUN Foundation landing page highlighting mission, programs, advocacy, research, integrity, news, and events.",sections:["Representing Youth, Building Leaders.","At a Glance overview of programs, advocacy, research, and integrity pillars.","Upcoming events, DMUN news, and ways to participate.","Access to DMUN is completely free; the platform is built by students for students and connects youth globally."],keywords:["home","landing page","overview","dmun foundation home","mission statement"]}),yt({title:"About",path:"/about",summary:"About the DMUN Foundation, its mission, history, philosophy, impact, and leadership team.",sections:["Annual reports, organizational impact, and leadership bios.","Global participation metrics including countries represented and conferences engaged.","Programs operated, statements produced, and governance structure."],keywords:["about","mission","history","who we are","leadership"]}),yt({title:"Programs",path:"/programs",summary:"Overview of DMUN programs focused on youth leadership, diplomacy, and civic engagement.",sections:["Model UN workshops, leadership training, global citizen seminars, youth exchange initiatives.","Program highlights, impact metrics, and success stories.","Program values of independence, inclusivity, and experiential learning."],keywords:["programs","training","education","workshops","seminars","leadership development"]}),yt({title:"Advocacy",path:"/advocacy",summary:"DMUN advocacy agenda, ethical framework, and opportunities to get involved with policy impact.",sections:["Advocacy strategies, campaigns, statements, and ethical advocacy guidelines.","Opportunities to support the mission, donate, volunteer, and take action."],keywords:["advocacy","policy","campaigns","ethical advocacy","civic engagement"]}),yt({title:"Research",path:"/research",summary:"Research publications, data, insights, and collaborative projects led by the DMUN Foundation.",sections:["Research areas, benefits, highlights, and featured publications.","Research impact score, citations, and international collaborations.","Data and insights produced through research initiatives."],keywords:["research","publications","data","insights","analysis","studies"]}),yt({title:"Integrity",path:"/integrity",summary:"Integrity and compliance hub outlining ethics policies, diversity commitments, and official procedures.",sections:["Ethics, integrity, transparency principles, and compliance documentation.","Diversity, equity, and inclusion statements plus non-discrimination policy.","Forms E1 through E8, advocacy policy, anti-corruption statement, and AI procedures."],keywords:["integrity","ethics","policies","compliance","transparency","governance"]}),yt({title:"Mandate",path:"/mandate",summary:"DMUN Foundation mandate outlining mission and vision, strategic goals, core values, and constitution.",sections:["Mission and vision, guiding principles, and constitutional framework.","Strategic goals for youth empowerment and organizational development."],keywords:["mandate","constitution","mission and vision","strategy","core values"]}),yt({title:"Donor Relations",path:"/donor-relations",summary:"Transparency center for donors explaining stewardship, integrity, communication, and accountability.",sections:["Commitments to donor integrity, transparency, and partner stewardship.","Donor relations team support, frequent updates, and accountability measures."],keywords:["donor relations","stewardship","transparency","supporters","fundraising"]}),yt({title:"Donate",path:"/donate",summary:"Donation portal detailing how to give, reasons to support DMUN, fund allocation, and donor recognition.",sections:["Direct online giving, institutional giving, assets or securities, and bank transfers.","Development office contact details and donor recognition programs.","Impact narrative on empowering youth through accessible education and policy advocacy."],keywords:["donate","giving","support","contribute","fundraising","development office"]}),yt({title:"Volunteer",path:"/volunteer",summary:"Volunteer landing page describing opportunities, application process, and value of service.",sections:["Why volunteer with DMUN, values and competencies gained.","Volunteer application process and call to action."],keywords:["volunteer","service","apply","community engagement","youth leadership"]}),yt({title:"Membership",path:"/Membership",summary:"Membership information including categories, governance structure, and application forms.",sections:["Individual, organizational, and honorary member categories.","Membership committee, board of trustees, and admission process.","Membership application form and foundation program overview."],keywords:["membership","members","committee","board of trustees","join"]}),yt({title:"Take Action",path:"/take-action",summary:"Action center with routes to donate, volunteer, advocate, and participate in programs.",sections:["Ways to support the mission, donate online, volunteer, and engage with advocacy campaigns.","Links to programs, research, and other opportunities to get involved."],keywords:["take action","get involved","support","engage","participate"]}),yt({title:"Newsroom",path:"/newsroom",summary:"DMUN newsroom featuring the latest articles, press releases, events, and updates.",sections:["Executive statements, youth empowerment highlights, and press briefings.","Access to individual article pages with deeper coverage."],keywords:["newsroom","press","updates","media","articles"]}),yt({title:"Publications",path:"/Publications",summary:"Library of DMUN Foundation publications, reports, policy briefs, and research outputs.",sections:["Downloadable publications, thematic reports, and academic highlights.","Insights produced in collaboration with global partners."],keywords:["publications","reports","library","documents","resources"]}),yt({title:"Partner",path:"/partner",summary:"Information for prospective partners collaborating with DMUN on youth, advocacy, and education initiatives.",sections:["Partnership benefits, collaboration opportunities, and contact pathways.","Alignment with DMUN mission, transparency, and integrity requirements."],keywords:["partner","partnerships","collaboration","alliances","sponsorship"]}),yt({title:"Executives Portal",path:"/executives-login",summary:"Secure DMUN executives portal for role-based access, messaging, and leadership coordination.",sections:["Executive login, lead and co-lead management, internal communications.","Message triage, response tracking, and portal announcements."],keywords:["executives portal","executive login","leadership tools","internal portal","dmun executives"]}),yt({title:"Executive Leadership",path:"/executive-leadership",summary:"Profiles of the DMUN executive leadership, board members, and global governance experience.",sections:["Biographies, professional accomplishments, and leadership focus areas.","Commitment to youth empowerment, multilateral engagement, and organizational stewardship."],keywords:["executive leadership","leadership team","board","governance","executives"]}),yt({title:"Donor Resources",path:"/donor-relations#resources",summary:"Practical information for donors including contact details, giving channels, and accountability resources.",sections:["Email enquiries@dmun.org and development office support.","Phone lines +1 (339) 927 8826 and +82 10 5696 8302.","Guidance on reporting, donor recognition, and stewardship events."],keywords:["donor resources","contact","development office","giving support"],type:"resource"}),yt({title:"Contact DMUN Foundation",path:"/about#contact",summary:"Contact information for DMUN Foundation including offices in Seoul and Boston.",sections:["Email enquiries@dmun.org with questions or partnership requests.","Physical addresses: 4th Floor, 12 Gangnamdaero 156-gil Seoul 06035 and Unit 1814, 50 Causeway St. Boston MA 02114.","Social media channels including Instagram, LinkedIn, and YouTube."],keywords:["contact","enquiries@dmun.org","phone number","address","social media"],type:"resource"}),yt({title:"Test Page",path:"/test",summary:"Internal testing page used for layout and component validation.",sections:["Sample content for experimentation and QA activities."],keywords:["test page","sample","qa","placeholder"],type:"sandbox"})],m$=[yt({title:"Model UN Workshops",path:"/programs#model-un-workshops",summary:"Immersive Model UN workshops that build diplomacy, negotiation, and public speaking skills.",sections:["Hands-on simulations, feedback from experienced chairs, and confidence-building exercises.","Focus on global citizenship, empathy, and policy literacy for young leaders."],keywords:["model un workshops","mun training","debate skills","youth diplomacy"],type:"section"}),yt({title:"Leadership Training",path:"/programs#leadership-training",summary:"Leadership training that cultivates strategic thinking, facilitation, and ethical leadership.",sections:["Workshops on governance, decision-making, and collaborative leadership.","Mentorship and coaching for emerging youth leaders across regions."],keywords:["leadership training","youth leadership","coaching","mentorship"],type:"section"}),yt({title:"Ethical Advocacy Policy",path:"/integrity#ethical-advocacy-policy",summary:"Guidelines that ensure advocacy efforts remain ethical, transparent, and aligned with DMUN values.",sections:["Standards for engagement, conflict of interest management, and responsible communications.","Requirements for partners and volunteers participating in advocacy initiatives."],keywords:["ethical advocacy policy","policy guidelines","ethics","advocacy standards"],type:"section"}),yt({title:"Academic Integrity Policy",path:"/integrity#academic-integrity-policy",summary:"Academic integrity policy outlining expectations for honesty, citation, and scholarship.",sections:["Standards for research, publications, and educational programming.","Consequences for misconduct and reporting mechanisms."],keywords:["academic integrity","policy","scholarship standards","ethics compliance"],type:"section"})],p$=[{id:"8",image:"/Article8img.jpeg",title:"Executive Director Highlights Critical Role of Multi-Stakeholder Collaboration and Youth Empowerment at FfD4 Multistakeholder Hearing",summary:"Executive Director Jaewon Choi underscored youth empowerment and cross-sector collaboration during the FfD4 Multistakeholder Hearing in New York.",date:"June 22, 2025",highlights:["Key preparatory event for the 2025 FfD4 conference.","Focus on empowering young advocates in financing for development."],keywords:["ffd4","multi-stakeholder collaboration","youth empowerment","financing for development"]},{id:"7",image:"/Article7img.jpeg",title:"DMUN Foundation Sends 3 Representatives to the 2024 Ad Hoc Committee to Draft a Terms of Reference to the United Nations Framework Convention on International Tax Cooperation",summary:"DMUN Foundation delegation contributed youth perspectives to the United Nations tax cooperation framework discussions.",date:"August 10th, 2024",highlights:["Participation in drafting terms of reference for global tax cooperation.","Youth-led representation in high-level UN negotiation spaces."],keywords:["tax cooperation","united nations","youth delegation","international tax"]},{id:"1",image:"/Article-1.jpeg",title:"YouthCubed Nominates 2 Global Youth Representative for the Summit of the Future",summary:"Nomination of Fale Andrew Lesa JP and Alexa Dominique Pascual as Global Youth Representatives to the Summit of the Future.",date:"August 7 2024",highlights:["Recognition of youth leadership in multilateral processes.","Amplifying youth voice in the Summit of the Future conversations."],keywords:["summit of the future","youthcubed","youth representatives","global youth leaders"]},{id:"4",image:"/Article-4.jpeg",title:"Founder's Analysis: End of Online MUN?",summary:"Executive Director Jaewon Choi examines the future of virtual Model UN and emerging hybrid participation models.",date:"July 22, 2024",highlights:["Insights on hybrid diplomacy, accessibility, and the evolution of Model UN participation."],keywords:["online mun","founder analysis","model united nations","virtual conferences"]},{id:"5",image:"/online.jpeg",title:"Executive Director Jaewon Choi Elevates Youth Voices at HLPF 2024",summary:"Jaewon Choi served as the youngest delegate at the 2024 UN High-Level Political Forum on Sustainable Development.",date:"July 17, 2024",highlights:["Advocacy for youth inclusion within the Sustainable Development Goals agenda.","Engagement with member states and civil society during the HLPF."],keywords:["hlpf","sustainable development","youth voices","united nations forum"]},{id:"6",image:"/Article6img.jpeg",title:"Press Release - The United Nations Economic Commission for Europe Regional Forum on Sustainable Development",summary:"Press release highlighting DMUN Foundation participation in the UNECE Regional Forum on Sustainable Development.",date:"March 15th, 2024",highlights:["Regional forum engagement on sustainable development priorities.","Youth perspectives shared with multilateral partners in Europe."],keywords:["unece","regional forum","sustainable development","press release"]},{id:"3",image:"/Article-3.jpeg",title:"COP28 UAE",summary:"DMUN participation at COP28 UAE representing youth-led civil society stakeholders.",date:"Dec 13, 2023",highlights:["Climate diplomacy engagements, events, and stakeholder collaborations.","Youth leadership in global climate negotiations."],keywords:["cop28","climate diplomacy","uae","youth climate action"]},{id:"2",image:"/Article-2.jpeg",title:"DMUN Foundation @ FfD4",summary:"DMUN Foundation invited by the UNGA President to participate in the Fourth International Conference on Financing for Development.",date:"July 19, 2023",highlights:["Financing for development advocacy and youth inclusion efforts.","Collaboration with global policymakers and civil society at FfD4."],keywords:["ffd4","financing for development","unga president invitation","youth advocacy"]}],C5=p$.map(n=>({...n,type:"article"})),g$=C5.map(n=>({title:n.title,path:`/newsroom/${n.id}`,summary:n.summary,type:"article",keywords:[n.title,n.summary,n.date||"",...n.keywords||[],"news","press","update"].filter(Boolean).map(e=>e.toLowerCase()),content:[n.title,n.summary,n.date?`Published ${n.date}.`:"",...n.highlights||[]].join(" ")})),x$=Object.freeze([...h$,...m$,...g$]),M5=Object.freeze(C5),v$=()=>x$,tp="#002147",y$="#E7F1FA",b$=w.div`
  background-color: ${y$};
  padding: 4rem 15vw;
  min-height: 100vh;

  @media (max-width: 768px) {
    padding: 2rem 5vw;
  }
`,w$=w.h1`
  font-family: var(--andover-font-serif);
  font-size: 3.5rem;
  color: ${tp};
  text-align: center;
  margin-bottom: 3rem;

  @media (max-width: 768px) {
    font-size: 2.5rem;
    margin-bottom: 2rem;
  }
`,_$=w.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2.5rem;
`,S$=w(Rt)`
  background-color: #fff;
  border-radius: 20px;
  overflow: hidden;
  text-decoration: none;
  color: inherit;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  display: flex;
  flex-direction: column;

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
  }
`,j$=w.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
`,A$=w.div`
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
`,T$=w.h2`
  font-family: var(--andover-font-serif);
  font-size: 1.6rem;
  color: ${tp};
  margin-top: 0;
  margin-bottom: 0.8rem;
  font-weight: bold;
`,E$=w.p`
  font-family: var(--andover-font-sans);
  font-size: 0.95rem;
  color: ${tp};
  opacity: 0.7;
  line-height: 1.5;
  margin-bottom: 1rem;
  flex-grow: 1;
`,C$=w.p`
  font-family: var(--andover-font-sans);
  font-size: 0.85rem;
  color: ${tp};
  opacity: 0.5;
  margin-top: auto;
  margin-bottom: 0;
`,M$=()=>d.jsxs(b$,{children:[d.jsx(w$,{children:"Newsroom"}),d.jsx(_$,{children:M5.map(n=>d.jsxs(S$,{to:`/newsroom/${n.id}`,children:[d.jsx(j$,{src:n.image,alt:n.title}),d.jsxs(A$,{children:[d.jsx(T$,{children:n.title}),d.jsx(E$,{children:n.summary}),d.jsx(C$,{children:n.date})]})]},n.id))})]}),D$="#44b8f3",np="#002147",k$="#E7F1FA",kj=w.div`
  background-color: ${k$};
  padding: 4rem 30vw;
  min-height: 100vh;

  @media (max-width: 768px) {
    padding: 2rem 15vw;
  }
`,Rj=w(Rt)`
  display: inline-block;
  color: ${np};
  text-decoration: none;
  margin-bottom: 2rem;
  font-family: var(--andover-font-sans);
  font-size: 1rem;
  
  &:hover {
    color: ${D$};
  }
`,R$=w.img`
  width: 100%;
  height: 400px;
  object-fit: cover;
  border-radius: 20px;
  margin-bottom: 2rem;
`,zj=w.h1`
  font-family: var(--andover-font-serif);
  font-size: 2.2rem;
  color: ${np};
  margin-bottom: 0.5rem;
  font-weight: bold;
`,z$=w.p`
  font-family: var(--andover-font-sans);
  font-size: 1.5rem;
  color: ${np};
  opacity: 1;
  margin-bottom: 0.2rem;
  font-weight: bold;
`,Oj=w.div`
  font-family: var(--andover-font-sans);
  font-size: 1rem;
  line-height: 1.7;
  color: ${np};

  strong {
    font-weight: bold;
    display: block;
    margin-bottom: 0.5rem;
    margin-top: 1.5rem;
    font-size: 1.1rem;
  }

  p {
    font-weight: normal;
    margin-bottom: 1em;
  }
`,O$=[{id:"8",image:"/Article8img.jpeg",title:"Executive Director Highlights Critical Role of Multi-Stakeholder Collaboration and Youth Empowerment at FfD4 Multistakeholder Hearing",summary:"Mr. Jaewon Choi, Executive Director of the DMUN Foundation, emphasized the importance of multi-stakeholder partnerships and youth engagement at the FfD4 Multistakeholder Hearing in New York, a key preparatory event for the 2025 FfD4 conference.",date:"June 22, 2025",content:`<p>New York, New York – June 22, 2025 – Mr. Jaewon Choi, Executive Director of the DMUN Foundation highlighted the role of multi-stakeholder partnerships and robust youth engagement in achieving sustainable development.</p>
<p>This emphasis follows its active and impactful participation in the Fourth International Conference on Financing for Development (FfD4) Multistakeholder Hearing, held in preparation for the main FfD4 conference in Seville, Spain, from June 30 to July 3, 2025.</p>
<p>The hearing, a crucial preparatory event, convened diverse voices from civil society, the private sector, academia, and philanthropic organizations to contribute to the global dialogue on financing the 2030 Agenda for Sustainable Development. The DMUN Foundation, dedicated to fostering global cooperation and empowering young people in international affairs, presented key interventions during the hearing. The Foundation highlighted how collaborative efforts across sectors are vital to mobilizing the necessary resources and expertise to address pressing global challenges, from climate change and poverty to inequality and health crises.</p>
<p>"As a youth-led organization, the DMUN Foundation believes deeply that the voices and innovative potential of young people are not just beneficiaries, but essential drivers of sustainable development," said Mr. Choi.</p>
<p>The FfD4 Multistakeholder Hearing provided a vital platform for non-state actors, especially youth, to shape the future of development finance. We are at a critical juncture where traditional financing models alone are insufficient to meet the ambitious targets of the Sustainable Development Goals. The collective wisdom and resources of governments, civil society, and the private sector—including the dynamic energy of youth—are essential to unlocking new pathways for sustainable and inclusive growth."</p>
<p>During its interventions, the DMUN Foundation, drawing on its experience advocating for greater youth participation in UN FfD conferences, specifically called for:</p>
<ul>
  <li><strong>Meaningful Youth Participation and Inclusion:</strong> Ensuring young people are not only present but actively involved in the design, implementation, and monitoring of financing for development strategies and programs.</li>
  <li><strong>Strengthening North-South and South-South Cooperation:</strong> Promoting inclusive partnerships that leverage diverse experiences and resources to address global challenges equitably.</li>
  <li><strong>Innovating Financing Instruments:</strong> Exploring blended finance, impact investing, and other mechanisms to de-risk investments and attract private capital into sustainable development projects, particularly those led by or benefiting youth.</li>
  <li><strong>Enhancing Debt Sustainability:</strong> Advocating for comprehensive solutions to the growing debt burden faced by many developing countries, which hinders their ability to invest in essential services and future generations.</li>
  <li><strong>Promoting Digital Inclusion and Literacy:</strong> Recognizing the potential of digital technologies to bridge development gaps, ensure equitable access to financial services, and empower young entrepreneurs and innovators.</li>
  <li><strong>Empowering Local Communities and Marginalized Groups:</strong> Ensuring that development finance strategies are inclusive and address the specific needs and aspirations of all segments of society, with a particular focus on local, youth-led initiatives.</li>
</ul>
<p>The DMUN Foundation remains committed to working with all stakeholders to advocate for a transformative FfD4 outcome that prioritizes people, planet, and the vital role of youth. The insights and recommendations gathered from the Multistakeholder Hearing will inform the intergovernmental negotiations for the FfD4 outcome document, which is expected to outline a comprehensive framework for financing sustainable development.</p>
<p>View the Interventions Here:<br/>
<a href="https://www.instagram.com/p/DBwSEe3vYES/" target="_blank" rel="noopener noreferrer">https://www.instagram.com/p/DBwSEe3vYES/</a><br/>
<a href="https://www.instagram.com/p/DBrYD8ovvkf/" target="_blank" rel="noopener noreferrer">https://www.instagram.com/p/DBrYD8ovvkf/</a></p>
<p><strong>About the DMUN Foundation</strong></p>
<p>The DMUN Foundation is a youth-led NGO empowering young people through education, capacity‐building, and advocacy on multilateral affairs and sustainable development. Learn more at www.dmun.org</p>
<p><strong>Contact:</strong></p>
<p>Department of External Affairs<br/>Email: enquiries@dmun.org<br/>Phone: +82 10 5696 8302</p>`},{id:"7",image:"/Article7img.jpeg",title:"DMUN Foundation Sends 3 Representatives to the 2024 Ad Hoc Committee to Draft a Terms of Reference to the United Nations Framework Convention on International Tax Cooperation",summary:"Three DMUN Foundation representatives are participating in the Second Session of the Ad Hoc Committee at the United Nations Headquarters, advocating for youth and developing-country perspectives in global tax cooperation.",date:"August 10th, 2024",content:`<p><strong>DMUN Foundation Sends 3 Representatives to the 2024 Ad Hoc Committee to Draft a Terms of Reference to the United Nations Framework Convention on International Tax Cooperation</strong></p>
<p>New York, NY – 10 August 2024 – Three official representatives of the DMUN Foundation—Executive Director Mr. Jaewon Choi, Trustee Mr. Avi Contractor, and Global Youth Delegate Mr. Matthew Kartavov—are participating in the Second Session of the Ad Hoc Committee to Draft Terms of Reference for a United Nations Framework Convention on International Tax Cooperation, taking place at United Nations Headquarters in New York from 29 July to 16 August 2024.</p>
<p>Building on its commitment to inclusive global governance, the DMUN delegation will:</p>
<ul>
  <li><strong>Deliver Plenary Interventions:</strong> Advocate for the explicit inclusion of youth and developing-country perspectives in the Convention's governance and dispute-resolution mechanisms.</li>
  <li><strong>Propose SDG-Aligned Commitments:</strong> Recommend anchoring the Convention's objectives in the Sustainable Development Goals to secure predictable financing for development, climate action, and social welfare.</li>
</ul>
<p>"A fair international tax framework is vital for sustainable development and equity," said Mr. Choi. "We're proud to ensure that youth voices and the priorities of emerging economies are heard at the heart of these negotiations."</p>
<p>The Committee aims to finalize and adopt the Terms of Reference by vote on 16 August 2024, setting the stage for the negotiation of a binding Convention that could reshape global tax cooperation and bolster revenue mobilization for all nations.</p>
<p><strong>About the DMUN Foundation</strong></p>
<p>The DMUN Foundation is a youth-led NGO empowering young people through education, capacity‐building, and advocacy on multilateral affairs and sustainable development. Learn more at www.dmun.org</p>
<p><strong>Contact:</strong></p>
<p>Department of External Affairs<br/>Email: enquiries@dmun.org<br/>Phone: +82 10 5696 8302</p>`},{id:"1",image:"/Article-1.jpeg",title:"Two Youth Changemakers Selected to Attend the UN's High-Level Summit for the Next Generation",summary:"We're proud to announce the nomination of Fale Andrew ​Lesa JP and Alexa Dominique Pascual to the Summit of the ​Future as Global Youth Representatives.",date:"August 7 2024",content:`YouthCubed, a member organization of the DMUN Foundation, is proud to announce the nomination of Fale Andrew Lesa JP and Alexa Dominique Pascual as Global Youth Representatives for the upcoming Summit of the Future. These individuals were selected for their exceptional leadership and unwavering commitment to addressing critical global challenges, making them ideal candidates to represent the voices of youth at this pivotal international gathering.\\n\\n<strong>Fale Andrew Lesa JP</strong>\\nFale Andrew Lesa, hailing from Samoa, is a highly respected indigenous leader and policy consultant. He has a distinguished track record of advocating for climate justice, particularly for small island developing states (SIDS), which are among the most vulnerable to the impacts of climate change. Fale\\'s work spans various high-profile roles, including serving on the Auckland Conservation Board and as a commissioner on the Child & Youth Mortality Review Committee in New Zealand. His expertise in public policy and his deep commitment to integrating traditional knowledge into modern climate solutions have positioned him as a key figure in the global climate movement. As a Global Youth Representative, Fale aims to elevate the concerns of SIDS and indigenous communities, ensuring that their unique challenges and perspectives are central to the discussions at the Summit of the Future.\\n\\n<strong>Alexa Dominique Pascual</strong>\\nAlexa Dominique Pascual, from the United States, is a dynamic youth leader with a strong focus on women\\'s rights and climate activism. She has represented various organizations, including the Major Group for Children and Youth (MGCY) and UNA-USA, at international forums such as the United Nations General Assembly. Alexa is deeply involved in advocacy for gender equity and has been a vocal proponent of increasing youth participation in diplomacy and policy-making. Her experience in leading discussions on global sustainability and human rights makes her an invaluable voice at the Summit of the Future. Alexa\\'s commitment to diversifying the field of international relations and ensuring that young women are at the forefront of global decision-making processes aligns with the core values of YouthCubed.\\n\\n<strong>YouthCubed\\'s Vision for the Summit of the Future</strong>\\nThe nomination of Fale Andrew Lesa JP and Alexa Dominique Pascual underscores YouthCubed\\'s dedication to fostering youth leadership in global governance. By amplifying the voices of young leaders who are deeply connected to their communities and passionate about sustainable development, YouthCubed is working to ensure that the outcomes of the Summit of the Future are inclusive and equitable. These representatives will bring crucial insights to the table, advocating for the rights and futures of marginalized groups and pushing for policies that reflect the aspirations of the younger generation.\\n\\nJaewon Choi, the founder of YouthCubed and the Executive Director of the DMUN Foundation, expressed his confidence in the nominees: "Fale and Alexa embody the spirit of YouthCubed—bold, innovative, and unyielding in their pursuit of a better world. Their participation in the Summit of the Future is a testament to the power of youth to drive meaningful change on the global stage."\\n\\nAs the world prepares for the Summit of the Future, YouthCubed remains committed to supporting these young leaders in their mission to create a more just and sustainable world.`},{id:"4",image:"/Article-4.jpeg",title:"Founder's Analysis: End of Online MUN?",summary:"An analysis exploring the current decline of online MUNs as in-person conferences regain popularity.",date:"July 22, 2024",content:`<strong>FOR IMMEDIATE RELEASE</strong><br/><br/>
<p>Introduction</p>
<p>As the COVID-19 pandemic subsides and life starts to return to a semblance of normalcy, many aspects of our lives are undergoing changes, and the world of Model United Nations (MUN) is no exception. While online MUN conferences played a crucial role in keeping the spirit of diplomacy alive during the pandemic, they now face challenges that could lead to their decline as in-person conferences regain popularity. In this analysis, we will explore the current downfall of online MUNs and the factors contributing to their diminishing allure.</p>
<p>"The shift"</p>
<p>The COVID-19 pandemic disrupted the traditional MUN landscape, prompting organizers to quickly transition to online platforms to continue these essential learning experiences. Online MUN conferences saw a surge in participation as students and organisers adapted to virtual settings to maintain the momentum of global engagement.</p>
<p>Factors to downfall</p>
<p>"Zoom Fatigue" and Virtual Burnout</p>
<p>A major challenge faced during the pandemic was the prevalence of "Zoom fatigue" and virtual burnout. As online learning and virtual meetings became the norm, students increasingly experienced exhaustion from extensive screen time, leading to a lack of enthusiasm for additional virtual commitments like online MUN conferences.</p>
<p>Impersonal Interaction</p>
<p>Online MUNs, while accessible, lack the personal interaction and camaraderie that in-person conferences offer. The spontaneous conversations, networking opportunities, and social bonding that occur during traditional MUN events contribute to the overall MUN experience, and their absence in the virtual setting is keenly felt.</p>
<p>Simulation Realism</p>
<p>While online MUN conferences demonstrated adaptability and creativity, some participants found that the realism of in-person MUN simulations could not be fully replicated online. Physical presence often lends an authentic sense of diplomacy and urgency to the proceedings, which virtual platforms struggle to match.</p>
<p>Time Zone Constraints</p>
<p>Time zone differences have been a significant hurdle for global participants in online MUNs. Coordinating sessions that accommodate diverse time zones can be challenging, affecting the inclusivity and participation of students from certain regions.</p>
<p>The Resurgence of In-Person MUN Conferences</p>
<p>As the world reopens, many students and organizers are eager to return to the cherished experience of in-person MUN conferences. The allure of reconnecting with friends and colleagues, engaging in dynamic face-to-face debates, and exploring new cities enhances the appeal of traditional MUN events.</p>
<p>What's next?</p>
<p>While the current decline of online MUNs is evident, it is essential to recognize their invaluable contributions during challenging times. Online MUNs will likely continue to exist, serving as a supplementary option for those facing logistical constraints or seeking a cost-effective alternative. The future of MUN conferences lies in striking a balance between in-person and online events, offering participants the best of both worlds.</p>
<p>To conclude</p>
<p>As we bid farewell to the height of online MUNs amidst the waning pandemic, it is essential to appreciate the role they played in sustaining global dialogue and learning during unprecedented times. As in-person conferences regain their allure, organizers and participants must envision a future that incorporates both traditional and virtual settings to create a dynamic, inclusive, and enriching MUN experience. By striking this balance, we can preserve the essence of diplomacy while embracing the opportunities that technology provides, ensuring the continued growth and impact of the MUN community in a post-COVID world.</p>`},{id:"5",image:"/online.jpeg",title:"Executive Director Jaewon Choi Elevates Youth Voices at HLPF 2024",summary:"Mr. Jaewon Choi, Executive Director of the DMUN Foundation, participated as the youngest delegate at the 2024 UN High-Level Political Forum on Sustainable Development (HLPF) at the United Nations Headquarters in New York.",date:"July 17, 2024",content:`<p>New York, NY – July 17, 2024 – Mr. Jaewon Choi, Executive Director of the DMUN Foundation, participated as the youngest delegate at the 2024 UN High-Level Political Forum on Sustainable Development (HLPF), held at United Nations Headquarters in New York from 8 to 17 July 2024 under the auspices of the UN Economic and Social Council.</p>
<p>Invited by the United Nations Major Group on Children and Youth, Mr. Choi represented three youth-led non-profit organisations—the DMUN Foundation, the Katija Hyoungjoo Neuber Institute, and YouthCubed—bringing a unified youth perspective to the world's foremost platform for reviewing progress on the 2030 Agenda and the Sustainable Development Goals (SDGs).</p>
<p>Mr. Choi delivered a powerful intervention during a session on SDG Acceleration as a Civil Society Delegate. He pointed out some of the systemic barriers and discrimination faced by youths, especially minors in effective engagement with the United Nations.</p>
<p>Participants and speakers in this session included the State Minister of Spain, H.E. Amina J. Mohammed, Deputy Secretary-General of the United Nations, and 193 Member States and other observers of the United Nations.</p>
<p>"This generation's insights and innovations are indispensable for achieving transformative, sustainable solutions," said Mr. Choi. "At HLPF 2024, youth leaders moved from the margins to the centre of global policymaking."</p>
<p>The HLPF is the UN's central platform for follow-up and review of the 2030 Agenda and its 17 SDGs, bringing together Member States, UN entities, civil society, the private sector, and other stakeholders. The outcomes of the 2024 forum—including the Youth Report—will feed into the upcoming Declaration of the Future and the Summit of the Future to be convened at UN Headquarters later this year.</p>
<p><strong>About the DMUN Foundation</strong></p>
<p>The DMUN Foundation is a youth-led NGO empowering young people through education, capacity‐building, and advocacy on multilateral affairs and sustainable development. Learn more at www.dmun.org</p>
<p><strong>Contact:</strong></p>
<p>Department of External Affairs<br/>Email: enquiries@dmun.org<br/>Phone: +82 10 5696 8302</p>`},{id:"6",image:"/Article6img.jpeg",title:"Press Release - The United Nations Economic Commission for Europe Regional Forum on Sustainable Development",summary:"Mr. Jaewon Choi, Executive Director of the DMUN Foundation, joined delegates at the 2024 UNECE Regional Forum on Sustainable Development in Geneva, delivering strategic interventions and co-authoring a global Youth Report.",date:"March 15th, 2024",content:`<p><strong>Press Release - The United Nations Economic Commission for Europe Regional Forum on Sustainable Development</strong></p>
<p>Geneva, Switzerland – March 15, 2024 – Mr. Jaewon Choi, Executive Director of the DMUN Foundation, joined delegates at the 2024 United Nations Economic Commission for Europe (UNECE) Regional Forum on Sustainable Development (RFSD), held in Geneva from 13 to 14 March 2024, with preparatory meetings on 11 and 12 March 2024.</p>
<p>Invited by the United Nations Major Group on Children and Youth, Mr. Choi represented three youth-led non-profit organizations—the DMUN Foundation, the Katija Hyoungjoo Neuber Institute, and YouthCubed—as the youngest participant in the entire forum.</p>
<p>Throughout the Forum, Mr. Choi delivered nine strategic interventions:</p>
<ul>
  <li><strong>Public Plenary and Roundtable Speeches:</strong> Four live-broadcast interventions (in English, French, and Russian) on UN Web TV, covering the region's progress on SDGs, youth engagement in policymaking, and innovative financing for resilience.</li>
  <li><strong>Civil Society Pre-Meeting Contributions:</strong> Five focused interventions during the Civil Society Pre-Meeting, collaborating with other NGO representatives to strengthen youth participation in UNECE processes.</li>
</ul>
<p>In partnership with the Major Group on Children and Youth, Mr. Choi co-authored a comprehensive Youth Report, consolidating global youth recommendations. This report, approved by RFSD Co-Chairs—the Permanent Representatives of Armenia and the Czech Republic—will be presented to the Summit of the Future later in 2024, influencing negotiations among all 193 UN Member States.</p>
<p>"Our generation holds the key to transformative, sustainable policies," said Mr. Choi. "RFSD 2024 proved that youth are not merely observers but essential drivers of change in the global arena."</p>
<p>The UNECE RFSD engages ambassadors of its 56 member States, along with civil society and youth constituencies, to review regional SDG implementation and feed outcomes into key UN mechanisms. The Forum's outputs, including the Youth Report, will inform the forthcoming Declaration of the Future and the Summit of the Future at UN Headquarters.</p>
<p><strong>About the DMUN Foundation</strong></p>
<p>The DMUN Foundation is a youth-led NGO empowering young people through education, capacity‐building, and advocacy on multilateral affairs and sustainable development. Learn more at www.dmun.org</p>
<p><strong>Contact:</strong></p>
<p>Department of External Affairs<br/>Email: enquiries@dmun.org<br/>Phone: +82 10 5696 8302</p>`},{id:"3",image:"/Article-3.jpeg",title:"COP28 UAE",summary:"Our latest research explores how young people view and engage with digital governance frameworks worldwide.",date:"December 13, 2023",content:`<p>Dubai, United Arab Emirates - The DMUN Foundation is thrilled to announce its inaugural participation in COP28 UAE, a significant step in our journey towards active involvement with the United Nations. This milestone marks our first major engagement in the UN's global environmental initiatives, where we will bring the perspectives of youth to the forefront of critical discussions on climate change and sustainability.</p>
<p><strong>Empowering Youth at COP28</p>
<p>At COP28, our delegation, consisting of young leaders from diverse backgrounds, will engage directly with policymakers, experts, and international organizations. Our focus is to ensure that the voices of youth are not only heard but are integral to shaping the policies and strategies that will determine the future of our planet. By participating in this global forum, the DMUN Foundation is fulfilling its mission to empower young people to become active stakeholders in the world's most pressing issues.</p>
<p><strong>Reflecting on Our Experience</p>
<p>Reflecting on our visit to COP28, we are proud to have contributed to meaningful dialogues that address the challenges of climate change. Our representatives participated in various panels, workshops, and roundtable discussions, where they shared innovative ideas and youth-led solutions. The experience reinforced the importance of youth involvement in global decision-making processes and highlighted the critical role that education and empowerment play in fostering a sustainable future.</p>
<p><strong>Looking Ahead</p>
<p>Our participation in COP28 is just the beginning. The DMUN Foundation is committed to continuing its engagement with the United Nations and other international bodies. We will build on the momentum from COP28 to further our efforts in advocating for youth-led initiatives and promoting sustainable development. Our journey towards greater involvement in the REAL UN is a testament to our belief that young people have the power to drive positive change on a global scale.</p>
<p><strong>For media inquiries or more information about our participation in COP28 UAE, please Membership:</p>
<p><strong>Department of External Affairs<br/>enquiries@dmun.org</p>
<p><strong>About DMUN Foundation</p>
<p>The DMUN Foundation is a youth-focused nonprofit organization dedicated to providing accessible education in politics, governance, and international relations. We empower young people to become active global citizens through innovative programs, leadership opportunities, and participation in international forums. Our mission is to ensure that the voices of youth are heard in shaping a brighter, more equitable future.</p>`},{id:"2",image:"/Article-2.jpeg",title:"DMUN Foundation Secures Special Accreditation for FfD4: A Significant Step Towards Global Engagement",summary:"The DMUN Foundation is proud to announce its nomination to participate as a civil society stakeholder in the Fourth International Conference on Financing for Development (FfD4).",date:"3rd June 2024",content:`<strong>FOR IMMEDIATE RELEASE</strong><br/><br/>
<p>DMUN Foundation Secures Special Accreditation for FfD4: A Significant Step Towards Global Engagement</p>
<p>New York City, NY – The DMUN Foundation is proud to announce its nomination by H.E. Dennis Francis, President of the 78th Session of the United Nations General Assembly, to participate as a civil society stakeholder in the Fourth International Conference on Financing for Development (FfD4). This nomination, made under paragraph 4(b) of Resolution 78/271, marks a significant milestone in our commitment to advocating for youth-led initiatives on a global stage.</p>
<p>Special Accreditation and Its Significance</p>
<p>The United Nations has established a process for special accreditation that allows non-governmental organizations (NGOs), civil society organizations (CSOs), academic institutions, and private sector entities to contribute to key conferences like FfD4. This accreditation is crucial for ensuring that a diverse array of voices, particularly those not traditionally included in UN processes, can participate in shaping global policies on financing for development. The procedure involves a nomination from the President of the General Assembly, where the President creates a list of stakeholders that he determines to be of close affiliation and value to the event, and places it under a "non-objective procedure", which will be elaborated below.</p>
<p>For the DMUN Foundation, this special accreditation represents more than just participation; it is a recognition of our ongoing efforts to bring youth perspectives into critical global discussions. Through this platform, we aim to highlight the innovative solutions and unique insights that young people can offer, particularly in addressing the pressing financial challenges that impact sustainable development worldwide.</p>
<p>Understanding the Non-Objective Procedure</p>
<p>The nomination process for FfD4 includes what is known as a "non-objective procedure." This procedure comes after an organization is nominated by the President of the General Assembly, in which the President circulates the list of stakeholder organizations he has selected to all Member States and Observer States, in which it requires unanimous approval. Even one objection from a Member State or a Observer State will completely exclude that organization from the nominated list.</p>
<p>The Importance of Paragraph 4(b) of Resolution 78/271</p>
<p>Paragraph 4(b) of Resolution 78/271 is a key element in enabling the participation of NGOs, CSOs, academic institutions, and the private sector in FfD4. It formally approves their involvement in both the conference and its preparatory processes, recognizing their critical role in shaping the global financing framework for sustainable development. The inclusion of these entities is vital for ensuring that the discussions and outcomes of FfD4 are comprehensive and inclusive, incorporating insights from across different sectors and regions.</p>
<p>DMUN Foundation's Commitment to Global Advocacy</p>
<p>Our participation in FfD4 aligns with the DMUN Foundation's broader mission to empower youth and promote sustainable development through education and advocacy. By engaging directly in this international forum, we are taking a significant step towards influencing global financial policies that affect young people and future generations.</p>
<p>We are committed to using this platform to advocate for policies that prioritize equitable financing, sustainable development, and the empowerment of marginalized communities. The insights and contributions we bring to FfD4 will reflect our deep commitment to creating a more just and sustainable world, where young people are recognized as essential stakeholders in global decision-making processes.</p>
<p>For media inquiries or more information about our participation in FfD4, please Membership:</p>
<p>Department of External Affairs<br/>enquiries@dmun.org</p>
<p>About DMUN Foundation</p>
<p>The DMUN Foundation is a youth-focused nonprofit organization dedicated to providing accessible education in politics, governance, and international relations. We empower young people to become active global citizens through innovative programs, leadership opportunities, and participation in international forums. Our mission is to ensure that the voices of youth are heard in shaping a brighter, more equitable future.</p>`}],N$=()=>{const{id:n}=W3(),e=O$.find(r=>r.id===n);return fn.useEffect(()=>{e&&e.pdf&&(window.location.href=e.pdf)},[e]),e?e.pdf?null:d.jsxs(kj,{children:[d.jsx(Rj,{to:"/newsroom",children:"← Back to Newsroom"}),d.jsx(R$,{src:e.image,alt:e.title}),d.jsx(zj,{children:e.title}),d.jsx(z$,{children:e.date}),d.jsx(Oj,{dangerouslySetInnerHTML:{__html:e.content}})]}):d.jsxs(kj,{children:[d.jsx(Rj,{to:"/newsroom",children:"← Back to Newsroom"}),d.jsx(zj,{children:"Article Not Found"}),d.jsx(Oj,{children:"The article you're looking for doesn't exist. Please return to the newsroom to browse our articles."})]})},D5="#E7F1FA",eo="#002147",k5="#44b8f3",R5="#555",L$="#FFD700",U$=w.div`
  background-color: ${D5};
  padding: 4rem 15vw;
  min-height: 100vh;
  color: ${eo};

  @media (max-width: 768px) {
    padding: 2rem 5vw;
  }
`;w.h1`
  font-family: var(--andover-font-serif);
  font-size: 3.5rem;
  text-align: center;
  margin-bottom: 3rem;

  @media (max-width: 768px) {
    font-size: 2.5rem;
    margin-bottom: 2rem;
  }
`;const Rh=w.section`
  margin-bottom: 3rem;

  &:last-child {
    margin-bottom: 0;
  }
`,zh=w.h2`
  font-family: var(--andover-font-serif);
  font-size: 2.5rem;
  color: ${eo};
  margin-bottom: 1.5rem;
  text-align: center;
  scroll-margin-top: 100px;

  @media (max-width: 768px) {
    font-size: 2rem;
    margin-bottom: 1rem;
  }
`;w.div`
  display: flex;
  justify-content: center;
  margin-bottom: 3rem;
  gap: 2rem;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
    gap: 1rem;
  }
`;w.div`
  text-align: center;
  font-family: var(--andover-font-sans);
  font-size: 1.2rem;
  color: ${eo};
  font-weight: bold;
`;const gx=w.div`
  width: 100%;
  height: 1px;
  background-color: ${eo};
  opacity: 0.2;
  margin: 3rem 0;
`,Nj=w.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
`,is=w.div`
  background-color: #fff;
  border: 1px solid ${eo};
  border-radius: 0;
  box-shadow: none;
  padding: 2rem;
  text-align: left;
  font-family: var(--andover-font-sans);
`,rs=w.h3`
  font-family: var(--andover-font-serif);
  font-size: 2.8rem;
  color: ${eo};
  margin-bottom: 1rem;
  font-weight: bold;
`,os=w.p`
  font-size: 1rem;
  line-height: 1.6;
  color: ${eo};
  opacity: 1;
`;w(Rt)`
  display: block;
  color: ${eo};
  text-decoration: none;
  margin-top: 1rem;
  font-weight: bold;

  &:hover {
    color: ${k5};
  }
`;w.p`
  font-family: var(--andover-font-sans);
  font-size: 1.1rem;
  text-align: center;
  margin-top: 3rem;
  margin-bottom: 3rem;
  opacity: 0.7;
`;const ha=w.p`
  font-family: var(--andover-font-sans);
  font-size: 1.1rem;
  line-height: 1.8;
  margin-bottom: 1em;
`;w.div`
  position: relative;
  width: 100%;
  height: 500px; /* Adjust height as needed */
  background-image: url('/hero-home.jpeg'); /* Use the same image as the header */
  background-size: cover;
  background-position: center;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  color: white;
  margin-bottom: 3rem; /* Add margin to separate from content below */
`;w.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 33, 71, 0.7); /* Dark blue overlay with 70% opacity */
`;w.h2`
  font-family: var(--andover-font-serif);
  font-size: 3.5rem;
  margin-bottom: 1rem;
  z-index: 1;

  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;w.p`
  font-family: var(--andover-font-sans);
  font-size: 1.5rem;
  line-height: 1.6;
  z-index: 1;
  max-width: 700px;
  padding: 0 20px;
  text-align: center;
  margin: 0 auto;

  @media (max-width: 768px) {
    font-size: 1.1rem;
  }
`;const B$=w.div`
  width: 65px;
  height: 65px;
  margin: 2rem auto 0.5rem auto;
  display: flex;
  justify-content: center;
  align-items: center;
  svg {
    width: 100%;
    height: 100%;
    fill: ${L$};
  }
`,$$=()=>d.jsx("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:d.jsx("path",{d:"M3 21H21M3 21V7L10 3V21M3 21H10M10 21V11H14V21M10 21H14M14 21H21V11L14 7V21Z",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})}),Oh=()=>d.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 14",fill:"none",stroke:"currentColor",strokeWidth:"4",strokeLinecap:"butt",strokeLinejoin:"miter",children:d.jsx("polyline",{points:"2 2 12 12 22 2"})}),Nh=w.span`
  display: inline-block;
  font-size: 1.1rem;
  margin-left: 0.3em;
  vertical-align: middle;
  svg {
    width: 1.2rem;
    height: auto;
    vertical-align: middle;
    stroke: ${R5};
    transform: translateY(-1px);
  }
`,P$=w.section`
  width: 100vw;
  position: relative;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
  background: ${D5};
  padding: 2.5rem 0 0 0;
  padding-left: 20px;
  padding-right: 20px;
`,V$=w.div`
  padding: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
`,F$=w.h2`
  font-family: var(--andover-font-serif);
  font-size: 2.2rem;
  color: ${eo};
  margin-bottom: 0.8rem;
  font-weight: 400;
`,H$=w.nav`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 3.2rem;
  margin-bottom: 2rem;
  margin-top: 0.5rem;
  @media (max-width: 768px) {
    gap: 1.8rem;
    margin-bottom: 2rem;
    flex-direction: column;
    align-items: center;
  }
`,Lh=w.a`
  font-family: var(--andover-font-sans);
  text-transform: uppercase;
  letter-spacing: 1px;
  font-weight: 600;
  color: ${R5};
  text-decoration: none;
  white-space: nowrap;
  display: flex;
  align-items: center;
  gap: 0.3em;
  transition: color 0.2s ease-in-out;
  font-size: 1rem;
  &:hover {
    text-decoration: underline;
    color: ${eo};
  }
`,Y$=w.div`
  position: relative;
  width: 100vw;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
  height: 350px;
  background: url('/DonatePageHeader.jpeg') center/cover no-repeat;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  z-index: 1;
  &::before {
    content: " ";
    position: absolute;
    top: 0; left: 0; right: 0; bottom: 0;
    background-color: rgba(0,0,0,0.4);
    z-index: 2;
  }
`,G$=w.h1`
  position: relative;
  z-index: 3;
  color: #fff !important;
  font-size: 4vw;
  font-family: var(--andover-font-serif);
  font-weight: 400;
  letter-spacing: 0.01em;
  text-shadow: 0 2px 8px #0008;
  text-align: center;
  padding-left: 3vw;
  padding-right: 3vw;
`,I$=()=>d.jsxs(d.Fragment,{children:[d.jsx(Y$,{children:d.jsx(G$,{children:"Donate"})}),d.jsxs(U$,{children:[d.jsx(P$,{children:d.jsxs(V$,{children:[d.jsx(B$,{children:d.jsx($$,{})}),d.jsx(F$,{children:"DONATE"}),d.jsxs(H$,{children:[d.jsxs(Lh,{href:"#how",children:["How to Give ",d.jsx(Nh,{children:d.jsx(Oh,{})})]}),d.jsxs(Lh,{href:"#why",children:["Why Give to Us? ",d.jsx(Nh,{children:d.jsx(Oh,{})})]}),d.jsxs(Lh,{href:"#where",children:["Where Are My Funds Used? ",d.jsx(Nh,{children:d.jsx(Oh,{})})]}),d.jsxs(Lh,{href:"#honor",children:["How Are Donors Honored? ",d.jsx(Nh,{children:d.jsx(Oh,{})})]})]})]})}),d.jsxs(Rh,{id:"how",children:[d.jsx(zh,{children:"How to Give"}),d.jsxs(Nj,{children:[d.jsxs(is,{children:[d.jsx("a",{href:"https://donorbox.org/giving-dmun",children:d.jsx(rs,{children:"Direct Online Giving"})}),d.jsx(os,{children:`Make a quick and secure donation through our online platform. Visit our website, select the "Donate" option, and follow the prompts to make your gift. Whether it's a one-time donation or a recurring contribution, your support makes a significant difference.`})]}),d.jsxs(is,{children:[d.jsx(rs,{children:"Institutional Giving"}),d.jsx(os,{children:"Institutions, including corporations, foundations, and other organizations, can support our mission through grants, sponsorships, and partnership opportunities. Institutional giving allows for larger-scale contributions that can significantly impact our projects and advocacy efforts."})]}),d.jsxs(is,{children:[d.jsx(rs,{children:"Giving Assets or Securities"}),d.jsx(os,{children:"Institutions, including corporations, foundations, and other organizations, can support our mission through grants, sponsorships, and partnership opportunities. Institutional giving allows for larger-scale contributions that can significantly impact our projects."})]}),d.jsxs(is,{children:[d.jsx(rs,{children:"Bank Transfer"}),d.jsx(os,{children:"We also offer International Bank Transfer and accept mailed checks please contact our Devlopment Office to receive information on transfers"})]})]}),d.jsx(ha,{style:{textAlign:"center",marginTop:"2rem"},children:d.jsxs("strong",{children:[" For institutional giving or assets or securities donation, please Membership our development office at ",d.jsx("a",{href:"mailto:give@dmun.org",style:{color:k5,textDecoration:"none",fontWeight:"bold"},children:"give@dmun.org"})]})})]}),d.jsx(gx,{}),d.jsxs(Rh,{id:"why",children:[d.jsx(zh,{children:"Why give to us?"}),d.jsx(ha,{children:"Your support enables us to continue our mission of empowering youth and making quality education accessible to all. By donating to our network, you are directly contributing to global education initiatives that provide innovative and inclusive programs in politics, governance, and international relations. Your generosity helps us offer scholarships, mentorship programs, and leadership opportunities to young people from diverse backgrounds, ensuring they have the resources they need to succeed."}),d.jsx(ha,{children:"Your contribution also amplifies our efforts in policy advocacy, enabling us to influence international platforms and drive meaningful change. We collaborate with diverse NGOs, sharing resources and expertise to tackle educational disparities and promote sustainable development. Your support strengthens these partnerships, allowing us to expand our reach and impact."}),d.jsx(ha,{children:"Moreover, your donation is an investment in the future. By empowering today's youth, you are fostering the leaders of tomorrow who will shape a better, more inclusive world. Every contribution, no matter the size, plays a crucial role in our mission."})]}),d.jsx(gx,{}),d.jsxs(Rh,{id:"where",children:[d.jsx(zh,{children:"Where are my funds used?"}),d.jsx(ha,{children:"Your funds are used to support the different programs and opportunities provided by our Member Organizations. While the exact usage of the funds and the nature of programs offered is different by each member organization, they all contribute to the overall mission and vision of the DMUN Foundation itself."}),d.jsx(ha,{children:"Here are some ways your funds are used by each of our Member Organizations:"}),d.jsxs("ul",{children:[d.jsxs("li",{children:[d.jsx("strong",{children:"Discover Model United Nations:"})," Your funds will be used to fund educational programs on international relations and capacity-building for sustainable development. This could be through a sustainability forum, a Model UN conference, or a essay competition."]}),d.jsxs("li",{children:[d.jsx("strong",{children:"Katija Hyoungjoo Neuber Institute:"})," Your funds will be used to fund groundbreaking policy research on youth stakeholder recognition and youth participation in global governance. Your funds will also be used to advocate for youth and youth-led civil society participation in the United Nations."]}),d.jsxs("li",{children:[d.jsx("strong",{children:"YouthCubed:"})," Your funds will be used to fund programs that encourage and educate youth entrepreneurs, provide valuable opportunities for external youth representatives to participate in international policymaking venues, and recognize outstanding youth enterprises."]})]})]}),d.jsx(gx,{}),d.jsxs(Rh,{id:"honor",children:[d.jsx(zh,{children:"How are donors honored?"}),d.jsxs(Nj,{children:[d.jsxs(is,{children:[d.jsx(rs,{children:"Naming Opportunities"}),d.jsx(os,{children:"As a valued supporter of the DMUN Foundation, you have the opportunity to leave a lasting legacy through our naming opportunities. By contributing at a significant level, you can have a program, scholarship, or event named in your honor or in recognition of someone special."})]}),d.jsxs(is,{children:[d.jsx(rs,{children:"Personalised Reports"}),d.jsx(os,{children:"To show our appreciation, we provide personalized reports to our major donors. These reports offer detailed insights into the impact of your contributions, including stories of participants who have benefited from your support and updates on the programs and initiatives you have helped fund."})]}),d.jsxs(is,{children:[d.jsx(rs,{children:"Exclusive Events"}),d.jsx(os,{children:"Join us at exclusive events designed to honor and celebrate our top supporters. These events provide a unique opportunity to meet the young leaders you are helping to empower, connect with other like-minded donors, and hear directly from our team about the latest developments and successes at our Foundation."})]})]}),d.jsx(ha,{style:{textAlign:"center",marginTop:"2rem"},children:"For specific program funding partners, we offer the opportunity to integrate their company or entity's work with our events, pending the approval of the Board of Trustees."}),d.jsx(ha,{style:{textAlign:"center",fontSize:"0.9rem",opacity:"0.7",marginTop:"1rem"},children:"Donating to the DMUN Foundation is not a legally-binding contract for the DMUN Foundation provide any services or products. These donor recognition are given by the Board of Trustees as-is and is not guaranteed."})]})]})]}),z5="#E7F1FA",q$="#000000",mc="#002147",O5="#555",X$="#FFD700",W$=w.div`
  background-color: ${z5};
  color: ${mc};
  font-family: var(--andover-font-sans);
`,K$=w.section`
  position: relative;
  width: 100vw;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
  height: 350px;
  background: url('/DonorRelationsPageHeader.jpg') center/cover no-repeat;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  z-index: 1;
  &::before {
    content: " ";
    position: absolute;
    top: 0; left: 0; right: 0; bottom: 0;
    background-color: rgba(0,0,0,0.4);
    z-index: 2;
  }
`,Z$=w.h1`
  position: relative;
  z-index: 3;
  color: #fff !important;
  font-size: 4vw;
  font-family: var(--andover-font-serif);
  font-weight: 400;
  text-shadow: 0 2px 8px #0008;
  text-align: center;
`,Q$=w.section`
  width: 100vw;
  position: relative;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
  background: ${z5};
  padding: 2.5rem 0;
  box-sizing: border-box;
`,J$=w.div`
  padding: 0 2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
`,eP=w.h2`
  font-family: var(--andover-font-serif);
  font-weight: bold;
  color: ${mc};
  font-size: 2.5rem;
  text-align: center;
  margin: 1rem 0;
  text-transform: uppercase;
`,tP=w.nav`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 3.2rem;
  margin: 1.5rem 0;
`,Vu=w(Rt)`
  font-family: var(--andover-font-sans);
  text-transform: uppercase;
  letter-spacing: 1px;
  font-weight: 600;
  color: ${O5};
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 0.5em;
  transition: color 0.2s ease-in-out;

  &:hover {
    color: ${mc};
  }
`,Uh=w.span`
  display: inline-block;
  vertical-align: middle;
  svg {
    width: 1rem;
    height: auto;
    stroke: ${O5};
    transition: stroke 0.2s ease-in-out;
  }
  ${Vu}:hover & svg {
    stroke: ${mc};
  }
`,nP=()=>d.jsx("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:d.jsx("path",{d:"M3 21H21M3 21V7L10 3V21M3 21H10M10 21V11H14V21M10 21H14M14 21H21V11L14 7V21Z",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})}),iP=w.div`
  width: 80px;
  height: 80px;
  color: ${X$};

  svg {
    width: 100%;
    height: 100%;
  }
`,Bh=()=>d.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 14",fill:"none",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:d.jsx("polyline",{points:"2 2 12 12 22 2"})}),rP=w.div`
    padding: 2rem 10vw;
`,oP=w.section`
  display: flex;
  align-items: center;
  gap: 4rem;
  margin-bottom: 5rem;

  @media (max-width: 992px) {
    flex-direction: column;
  }
`,aP=w.img`
  width: 50%;
  max-width: 600px;
  object-fit: cover;
  filter: grayscale(100%);

  @media (max-width: 992px) {
    width: 100%;
  }
`,sP=w.div`
  width: 50%;
  @media (max-width: 992px) {
    width: 100%;
  }
`,Lj=w.section`
    text-align: center;
    margin-bottom: 5rem;
`,Pv=w.h2`
  font-family: var(--andover-font-serif);
  font-size: 2.2rem;
  color: ${mc};
  margin-bottom: 1.5rem;
  text-align: center;
`,lP=w(Pv)`
  text-align: left;
`,Rr=w.p`
  font-size: 1.1rem;
  line-height: 1.8;
  margin-bottom: 1.5rem;
`,cP=w.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
  text-align: left;
`,$h=w.div`
  border: 2px solid ${q$};
  padding: 2.5rem;
`,Ph=w.h3`
  font-family: var(--andover-font-serif);
  font-size: 2.5rem;
  font-weight: 500;
  margin-bottom: 1rem;
`,uP=w.a`
  color: ${mc};
  font-weight: bold;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`,dP=()=>{const n=e=>{const r=document.getElementById(e);r&&r.scrollIntoView({behavior:"smooth",block:"start"})};return d.jsxs(W$,{children:[d.jsx(K$,{children:d.jsx(Z$,{children:"Donor Relations"})}),d.jsx(Q$,{children:d.jsxs(J$,{children:[d.jsx(iP,{children:d.jsx(nP,{})}),d.jsx(eP,{children:"DONOR RELATIONS"}),d.jsxs(tP,{children:[d.jsxs(Vu,{to:"/integrity",children:["DONOR INTEGRITY ",d.jsx(Uh,{children:d.jsx(Bh,{})})]}),d.jsxs(Vu,{to:"/donor-relations",children:["DONOR RELATIONS ",d.jsx(Uh,{children:d.jsx(Bh,{})})]}),d.jsxs(Vu,{to:"#questions",onClick:e=>{e.preventDefault(),n("questions-section")},children:["DONOR TRANSPARENCY ",d.jsx(Uh,{children:d.jsx(Bh,{})})]}),d.jsxs(Vu,{to:"https://donorbox.org/giving-dmun",children:["Donate Online ",d.jsx(Uh,{children:d.jsx(Bh,{})})]})]})]})}),d.jsxs(rP,{children:[d.jsxs(oP,{children:[d.jsx(aP,{src:"/Children.jpeg",alt:"Happy children"}),d.jsxs(sP,{children:[d.jsx(lP,{children:"If you donate to an organization, you deserve to know where and how it is used."}),d.jsx(Rr,{children:"If you donate to an organization, you deserve to know where and how your contributions are used."}),d.jsx(Rr,{children:"At the DMUN Foundation, we ensure complete transparency in our financial operations. Donors receive detailed reports on the allocation and impact of their donations, including specific programs and initiatives funded."}),d.jsx(Rr,{children:"We are committed to maintaining trust with our supporters by providing clear, accessible information on our financial stewardship and the tangible outcomes achieved through their generosity."})]})]}),d.jsxs(Lj,{children:[d.jsx(Pv,{children:"We actively communicate donor impact."}),d.jsx(Rr,{style:{maxWidth:"800px",margin:"0 auto 3rem auto"},children:"At the DMUN Foundation, we believe that if you donate to an organization, you deserve to know where and how your contributions are used. Our commitment to transparency and accountability ensures that donors are regularly informed about the impact of their contributions."}),d.jsxs(cP,{children:[d.jsxs($h,{children:[d.jsx(Ph,{children:d.jsx("strong",{children:"Regular Updates"})}),d.jsx(Rr,{children:"We provide frequent updates through newsletters, emails, and our website, sharing stories of impact, progress, and developments within our programs. This keeps our donors engaged and connected to our mission."})]}),d.jsxs($h,{children:[d.jsx(Ph,{children:d.jsx("strong",{children:"Detailed Reports"})}),d.jsx(Rr,{children:"Donors receive comprehensive reports outlining the allocation of funds and the specific programs and initiatives they support. These reports highlight the tangible outcomes and successes achieved through their contributions."})]}),d.jsxs($h,{children:[d.jsx(Ph,{children:d.jsx("strong",{children:"Feedback Mechanisms"})}),d.jsx(Rr,{children:"We actively seek and incorporate feedback from our donors to improve our programs and communication strategies. This ensures that our donors' voices are heard and valued."})]}),d.jsxs($h,{children:[d.jsx(Ph,{children:d.jsx("strong",{children:"Personal Engagement"})}),d.jsx(Rr,{children:"Donors are invited to events, webinars, and meetings where they can interact with our team, beneficiaries, and other supporters. This engagement fosters a sense of community and shared purpose."})]})]})]}),d.jsxs(Lj,{id:"questions-section",children:[d.jsx(Pv,{children:"Our donor relations team is always ready for questions."}),d.jsx(Rr,{style:{maxWidth:"800px",margin:"0 auto 1.5rem auto"},children:"Our donor relations team is always ready to answer questions and provide additional information. We are dedicated to ensuring that donors feel valued and informed, and we are here to assist with any inquiries. Your support is vital to our success, and we are committed to demonstrating the significant impact of your generosity. Feel free to reach out to us with any questions or for more information on how your contributions are making a difference."}),d.jsxs(Rr,{children:["Email us: ",d.jsx(uP,{href:"mailto:development@dmun.org",children:"development@dmun.org"})]})]})]})]})},fP=w.div`
  background: #e7f1fa;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`,N5="#555",hP="#FFD700",mP="#E7F1FA",L5="#002147",pP=()=>d.jsx("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:d.jsx("path",{d:"M3 21H21M3 21V7L10 3V21M3 21H10M10 21V11H14V21M10 21H14M14 21H21V11L14 7V21Z",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})}),xx=()=>d.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 14",fill:"none",stroke:"currentColor",strokeWidth:"4",strokeLinecap:"butt",strokeLinejoin:"miter",children:d.jsx("polyline",{points:"2 2 12 12 22 2"})}),vx=w.span`
  display: inline-block;
  font-size: 1.1rem;
  margin-left: 0.3em;
  vertical-align: middle;

  svg {
    width: 1.2rem;
    height: auto;
    vertical-align: middle;
    stroke: ${N5};
    transform: translateY(-1px);
  }
`,gP=w.h2`
  font-family: var(--andover-font-serif);
  font-size: 2.2rem;
  color: ${L5};
  margin-bottom: 0.8rem;
  font-weight: 400;
`,xP=w.section`
  max-width: 1100px;
  width: 100%;
  margin: 4rem auto;
  padding: 0 1.5rem;
  @media (max-width: 768px) {
    margin: 2rem 0;
    padding: 0 0.5rem;
  }
`,vP=w.nav`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 3.2rem;
  margin-bottom: 2rem;
  margin-top: 0.5rem;
  @media (max-width: 768px) {
    gap: 1.8rem;
    margin-bottom: 2rem;
    flex-direction: column;
    align-items: center;
  }
`,yx=w.a`
  font-family: var(--andover-font-sans);
  text-transform: uppercase;
  letter-spacing: 1px;
  font-weight: 600;
  color: ${N5};
  text-decoration: none;
  white-space: nowrap;
  display: flex;
  align-items: center;
  gap: 0.3em;
  transition: color 0.2s ease-in-out;
  font-size: 1rem;
  &:hover {
    text-decoration: underline;
    color: ${L5};
  }
  @media (max-width: 768px) {
    font-size: 0.9rem;
    white-space: normal;
    text-align: center;
  }
`,yP=w.section`
  width: 100vw;
  position: relative;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
  background: ${mP};
  padding: 2.5rem 0 0 0;
  padding-left: 20px;
  padding-right: 20px;
  @media (max-width: 768px) {
    padding: 1.5rem 0 0 0;
    padding-left: 10px;
    padding-right: 10px;
  }
`,bP=w.h1`
  font-family: var(--andover-font-serif);
  font-size: 2.6rem;
  color: #000;
  text-align: center;
  margin-bottom: 1.5rem;
  scroll-margin-top: 100px;
  @media (max-width: 768px) {
    font-size: 1.5rem;
    margin-bottom: 1rem;
  }
`,wP=w.div`
  padding: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  @media (max-width: 768px) {
    padding: 0 1rem;
  }
`,Uj=w.h2`
  font-family: var(--andover-font-serif);
  font-size: 1.5rem;
  color: #000;
  text-align: center;
  margin: 3rem 0 1rem;
  scroll-margin-top: 100px;
  @media (max-width: 768px) {
    font-size: 1.1rem;
    margin: 2rem 0 0.5rem;
  }
`,_P=w.div`
  width: 65px;
  height: 65px;
  margin: 2rem auto 0.5rem auto;
  display: flex;
  justify-content: center;
  align-items: center;
  svg {
    width: 100%;
    height: 100%;
    fill: ${hP};
  }
  @media (max-width: 768px) {
    width: 50px;
    height: 50px;
    margin: 1.5rem auto 0.5rem auto;
  }
`,bx=w.p`
  font-family: var(--andover-font-sans);
  font-size: 1.1rem;
  color: #222;
  text-align: center;
  max-width: 900px;
  margin: 0 auto 2rem;
  line-height: 1.6;
  @media (max-width: 768px) {
    font-size: 1rem;
    margin-bottom: 1rem;
    padding: 0 0.5rem;
  }
`,SP=w.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1rem;
    margin-top: 1rem;
  }
`,wx=w.div`
  background: #ffffff;
  border: 1px solid #d4e4f4;
  border-radius: 1rem;
  padding: 2rem 1.5rem;
  box-shadow: 0 4px 10px rgba(0,0,0,0.03);
  transition: transform 0.2s ease;
  &:hover {
    transform: translateY(-4px);
  }
  @media (max-width: 768px) {
    padding: 1.2rem 0.7rem;
  }
`,_x=w.h3`
  font-family: var(--andover-font-serif);
  font-size: 1.2rem;
  color: #000;
  margin-bottom: 0.7rem;
  text-align: center;
  @media (max-width: 768px) {
    font-size: 1rem;
    margin-bottom: 0.5rem;
  }
`,Sx=w.p`
  font-family: var(--andover-font-sans);
  font-size: 1rem;
  color: #333;
  text-align: center;
  line-height: 1.5;
  @media (max-width: 768px) {
    font-size: 0.95rem;
  }
`,jP=w.a`
  color: #0077cc;
  font-weight: 600;
  text-decoration: underline;
  word-break: break-word;
  @media (max-width: 768px) {
    font-size: 0.95rem;
  }
`,AP=w.a`
  display: inline-block;
  margin: 3rem auto 0 auto;
  background: #44b8f3;
  color: #fff;
  font-family: var(--andover-font-sans);
  font-size: 1.2rem;
  font-weight: 700;
  padding: 1rem 2.8rem;
  border-radius: 2rem;
  text-decoration: none;
  box-shadow: 0 4px 12px rgba(68, 184, 243, 0.15);
  transition: background 0.3s ease;

  &:hover {
    background: #002147;
  }
`,TP=w.div`
  position: relative;
  width: 100vw;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
  height: 350px;
  background: url('/VolunteerPageHeader.jpeg') center/cover no-repeat;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  /* z-index removed to avoid stacking above header */
  &::before {
    content: " ";
    position: absolute;
    top: 0; left: 0; right: 0; bottom: 0;
    background-color: rgba(0,0,0,0.4);
    /* z-index removed to avoid stacking above header */
    pointer-events: none;
  }
`,EP=w.h1`
  position: relative;
  z-index: 3;
  color: #fff !important;
  font-size: 4vw;
  font-family: var(--andover-font-serif);
  font-weight: 400;
  letter-spacing: 0.01em;
  text-shadow: 0 2px 8px #0008;
  text-align: center;
  padding-left: 3vw;
  padding-right: 3vw;
`,CP=()=>d.jsxs(fP,{children:[d.jsx(TP,{children:d.jsx(EP,{children:"Volunteer"})}),d.jsx(yP,{children:d.jsxs(wP,{children:[d.jsx(_P,{children:d.jsx(pP,{})}),d.jsx(gP,{children:"Volunteer"}),d.jsxs(vP,{children:[d.jsxs(yx,{href:"#why",children:["Why Volunteer ",d.jsx(vx,{children:d.jsx(xx,{})})]}),d.jsxs(yx,{href:"#value",children:["Values of Volunteering ",d.jsx(vx,{children:d.jsx(xx,{})})]}),d.jsxs(yx,{href:"#apply",children:["Apply Now",d.jsx(vx,{children:d.jsx(xx,{})})]})]})]})}),d.jsxs(xP,{children:[d.jsx(bP,{id:"why",children:"Why volunteer for us?"}),d.jsx(bx,{children:"Volunteering with us offers a unique opportunity to make a meaningful impact on a global scale. As a volunteer, you will help shape the next generation of leaders by contributing to programs that educate and inspire youth worldwide. You'll gain valuable experience in areas like education, governance, and nonprofit management while collaborating with passionate individuals and organizations dedicated to positive change. Your efforts directly contribute to making education accessible and empowering young people globally, making a real difference in their lives and futures. Join us to be part of a mission that transforms lives and builds a brighter future."}),d.jsx(Uj,{id:"value",children:"Values of Volunteering"}),d.jsx(bx,{children:"Your time volunteering for the DMUN Foundation is rewarding. We provide exceptional personal development and career development opportunities with an altruistic mindset."}),d.jsxs(SP,{children:[d.jsxs(wx,{children:[d.jsx(_x,{children:"Skill Development"}),d.jsx(Sx,{children:"Through hands-on experience in areas such as education, nonprofit management, and global advocacy, volunteers acquire and hone valuable skills. These experiences enhance their professional and personal growth, equipping them with tools that are beneficial in any future endeavor."})]}),d.jsxs(wx,{children:[d.jsx(_x,{children:"Career Development"}),d.jsx(Sx,{children:"Volunteering with us offers valuable career development opportunities by providing hands-on experience in project management, education, and advocacy. You'll build a strong professional network, enhance your leadership skills, and gain cultural competency by working with diverse international teams."})]}),d.jsxs(wx,{children:[d.jsx(_x,{children:"Meaningful Work"}),d.jsx(Sx,{children:"Volunteering with us provides the opportunity to engage in truly meaningful work. By contributing your time and skills, you directly impact the lives of young people, helping to shape their futures and empower them as global citizens."})]})]}),d.jsxs(bx,{children:["For institutional giving or assets or securities donation, please contact our development office at ",d.jsx(jP,{href:"mailto:give@dmun.org",children:"give@dmun.org"})]}),d.jsx(Uj,{id:"apply",children:"iVolunteer Application"}),d.jsx("div",{id:"apply",style:{textAlign:"center",scrollMarginTop:"100px"},children:d.jsx(AP,{href:"https://forms.office.com/pages/responsepage.aspx?id=DQSIkWdsW0yxEjajBLZtrQAAAAAAAAAAAAMAAGFfN2BURUtCOURWRzI5Q1dVTUtaNzg0TVk4NEdTUy4u&route=shorturl",target:"_blank",rel:"noopener noreferrer",children:"VOLUNTEER"})})]})]}),MP=()=>d.jsxs("div",{style:{padding:"2rem",textAlign:"center"},children:[d.jsx("h1",{children:"Test Page"}),d.jsx("p",{children:"This is a test page to verify routing is working."})]}),U5="#44b8f3",B5="#002147",$5="#E7F1FA",DP=w.section`
  position: relative;
  width: 100vw;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
  height: 350px;
  background: url('/Youth-Advocacy.png') center/cover no-repeat;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  z-index: 1;
  &::before {
    content: " ";
    position: absolute;
    top: 0; left: 0; right: 0; bottom: 0;
    background-color: rgba(0,0,0,0.4);
    z-index: 2;
  }
`,kP=w.h1`
  position: relative;
  z-index: 3;
  color: #fff !important;
  font-size: 4vw;
  font-family: var(--andover-font-serif);
  font-weight: 400;
  letter-spacing: 0.01em;
  text-shadow: 0 2px 8px #0008;
  text-align: center;
  padding-left: 3vw;
  padding-right: 3vw;
`,RP=w.main`
  display: flex;
  flex-direction: column;
  gap: 3rem;
  margin: 2.5rem auto;
  max-width: 1200px;
  padding: 0 2rem;
  background-color: ${$5};
`,jx=w.section`
  background: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`,Ax=w.h2`
  color: ${B5};
  font-family: var(--andover-font-serif);
  font-size: 2rem;
  margin-bottom: 1.5rem;
  border-bottom: 3px solid ${U5};
  padding-bottom: 0.5rem;
`,Tx=w.div`
  margin-bottom: 2rem;
  
  &:last-child {
    margin-bottom: 0;
  }
`,Ex=w.h3`
  color: ${B5};
  font-family: var(--andover-font-sans);
  font-size: 1.5rem;
  margin-bottom: 1rem;
`,Vh=w.ul`
  list-style-type: none;
  padding-left: 0;
`,Si=w.li`
  margin-bottom: 0.75rem;
  padding-left: 1.5rem;
  position: relative;
  line-height: 1.6;
  
  &:before {
    content: "•";
    color: ${U5};
    position: absolute;
    left: 0;
    font-weight: bold;
  }
`,zP=w.div`
  background: ${$5};
  padding: 2rem;
  border-radius: 8px;
  margin-top: 2rem;
`,OP=()=>d.jsxs(d.Fragment,{children:[d.jsx(DP,{children:d.jsx(kP,{children:"Membership"})}),d.jsxs(RP,{children:[d.jsxs(jx,{children:[d.jsx(Ax,{children:"Categories of Membership"}),d.jsxs(Tx,{children:[d.jsx(Ex,{children:"Individual Members"}),d.jsxs(Vh,{children:[d.jsx(Si,{children:"Youth or adult individuals who support the mission and values of the Foundation"}),d.jsx(Si,{children:"Have the right to vote on membership matters, serve on certain committees, and stand for election as officers"})]})]}),d.jsxs(Tx,{children:[d.jsx(Ex,{children:"Organizational Members"}),d.jsxs(Vh,{children:[d.jsx(Si,{children:"Youth-led organizations, academic clubs, or civil society groups that align with the Foundation's mission"}),d.jsx(Si,{children:"Must apply, demonstrate alignment with core values, and agree to a memorandum of understanding detailing roles and responsibilities"}),d.jsx(Si,{children:"Shall designate one representative to serve as a liaison to the Foundation"}),d.jsx(Si,{children:"Have the right to vote on membership matters, serve on certain committees, and stand for election as officers"})]})]}),d.jsxs(Tx,{children:[d.jsx(Ex,{children:"Honorary Members"}),d.jsxs(Vh,{children:[d.jsx(Si,{children:"Individuals recognized for extraordinary contributions to the Foundation or to youth empowerment more broadly"}),d.jsx(Si,{children:"Nominated by the Board of Trustees and approved by a simple majority of the Board"}),d.jsx(Si,{children:"Have the right to vote on membership matters, serve on certain committees, and stand for election as officers"})]})]})]}),d.jsxs(jx,{children:[d.jsx(Ax,{children:"Admission Process"}),d.jsx(zP,{children:d.jsxs(Vh,{children:[d.jsx(Si,{children:"Individual Membership: Register for a Foundation program to be considered for membership"}),d.jsx(Si,{children:"Organizational Membership: Submit an application determined by the Trustees to the Membership Committee"}),d.jsx(Si,{children:"The Membership Committee reviews applications within 60 days and recommends approval or denial to the Board of Trustees"}),d.jsx(Si,{children:"Upon Board approval, the applicant becomes a Member in good standing"})]})})]}),d.jsxs(jx,{children:[d.jsx(Ax,{children:"Membership Application Form"}),d.jsx("div",{style:{width:"100%",display:"flex",justifyContent:"center"},children:d.jsx("iframe",{width:"640px",height:"480px",src:"https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=DQSIkWdsW0yxEjajBLZtrQAAAAAAAAAAAAMAAGFfN2BUNzFJSFBYV0NaRUNPOTVHUjFLWUY0M1BNVi4u&embed=true",frameBorder:"0",marginWidth:"0",marginHeight:"0",style:{border:"none",maxWidth:"100%",maxHeight:"100vh"},allowFullScreen:!0,webkitallowfullscreen:"true",mozallowfullscreen:"true",msallowfullscreen:"true",title:"Membership Form"})})]})]})]}),P5="#E7F1FA",NP="#44b8f3",ip="#002147",V5="#555",LP=w.div`
  background: ${P5};
  min-height: 100vh;
  padding-bottom: 4rem;
`,UP=w.section`
  width: 100vw;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
  height: 350px;
  background: url('/ProgramPageHeader.jpeg') center/cover no-repeat;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  position: relative;
  &::before {
    content: " ";
    position: absolute;
    top: 0; left: 0; right: 0; bottom: 0;
    background-color: rgba(0,0,0,0.4);
    pointer-events: none;
  }
`,BP=w.h1`
  position: relative;
  z-index: 2;
  color: #fff;
  font-size: 4vw;
  font-family: var(--andover-font-serif);
  font-weight: 400;
  letter-spacing: 0.01em;
  text-shadow: 0 2px 8px #0008;
  text-align: center;
  padding-left: 3vw;
  padding-right: 3vw;
`,$P=w.main`
  max-width: 900px;
  margin: 0 auto;
  padding: 3rem 1.5rem 0 1.5rem;
`,Cx=w.h2`
  color: ${ip};
  font-family: var(--andover-font-serif);
  font-size: 2.1rem;
  margin-bottom: 1.2rem;
  text-align: left;
  margin-left: 0.5rem;
`,Bj=w.h3`
  color: ${ip};
  font-family: var(--andover-font-serif);
  font-size: 1.3rem;
  margin: 2.5rem 0 1rem 0;
  text-align: left;
`,Mu=w.p`
  font-family: var(--andover-font-sans);
  font-size: 1.1rem;
  color: #222;
  margin-bottom: 1.5rem;
  text-align: left;
`,Vv=w.div`
  background: #fff;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.07);
  padding: 2rem 1.5rem;
  margin: 2rem 0;
`,$j=w.ul`
  margin: 1.2rem 0 1.5rem 1.5rem;
  padding: 0;
  font-size: 1.08rem;
  color: #222;
`,ri=w.li`
  margin-bottom: 0.7rem;
  line-height: 1.7;
`,PP=w.a`
  color: ${NP};
  font-weight: 600;
  text-decoration: underline;
`,VP=w.section`
  width: 100vw;
  position: relative;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
  background: ${P5};
  padding: 2.5rem 0 0 0;
  box-sizing: border-box;
  padding-left: 20px;
  padding-right: 20px;
`,FP=w.div`
  padding: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
`,HP=w.h2`
  font-family: var(--andover-font-serif);
  font-weight: bold;
  color: #000;
  font-size: 2.5rem;
  text-align: center;
  margin: -1rem 0 0 0;
  padding-top: 0rem;
  padding-bottom: 2rem;
`,YP=w.nav`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 3.2rem;
  margin-bottom: 2rem;
  margin-top: 0.5rem;
`,cm=w.a`
  font-family: var(--andover-font-sans);
  text-transform: uppercase;
  letter-spacing: 1px;
  font-weight: 600;
  color: ${V5};
  text-decoration: none;
  white-space: nowrap;
  display: flex;
  align-items: center;
  gap: 0.3em;
  transition: color 0.2s ease-in-out;
  font-size: 1rem;
  &:hover {
    text-decoration: underline;
    color: ${ip};
  }
`,GP=w.div`
  width: 65px;
  height: 65px;
  margin: 2rem auto 0.5rem auto;
  display: flex;
  justify-content: center;
  align-items: center;
  svg {
    width: 100%;
    height: 100%;
    fill: #FFD700;
  }
`,Mx=()=>d.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 14",fill:"none",stroke:"currentColor",strokeWidth:"4",strokeLinecap:"butt",strokeLinejoin:"miter",children:d.jsx("polyline",{points:"2 2 12 12 22 2"})}),Dx=w.span`
  display: inline-block;
  font-size: 1.1rem;
  margin-left: 0.3em;
  vertical-align: middle;
  svg {
    width: 1.2rem;
    height: auto;
    vertical-align: middle;
    stroke: ${V5};
    transform: translateY(-1px);
    transition: stroke 0.2s;
  }
  ${cm}:hover & svg {
    stroke: ${ip};
  }
`,IP=w.div`
  display: flex;
  gap: 2rem;
  margin: 2.5rem 0 2rem 0;
  flex-wrap: wrap;
  justify-content: center;
`,Pj=w(Vv)`
  flex: 1 1 340px;
  min-width: 300px;
  max-width: 420px;
  margin: 0;
`,qP=()=>d.jsxs(LP,{children:[d.jsx(UP,{children:d.jsx(BP,{children:"Partner With Us"})}),d.jsx(VP,{children:d.jsxs(FP,{children:[d.jsx(GP,{children:d.jsx("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:d.jsx("path",{d:"M3 21H21M3 21V7L10 3V21M3 21H10M10 21V11H14V21M10 21H14M14 21H21V11L14 7V21Z",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})})}),d.jsx(HP,{children:"PARTNER"}),d.jsxs(YP,{children:[d.jsxs(cm,{href:"#types",children:["Types of Partnership ",d.jsx(Dx,{children:d.jsx(Mx,{})})]}),d.jsxs(cm,{href:"#process",children:["How to Partner ",d.jsx(Dx,{children:d.jsx(Mx,{})})]}),d.jsxs(cm,{href:"#evaluation",children:["Evaluation Criteria ",d.jsx(Dx,{children:d.jsx(Mx,{})})]})]})]})}),d.jsxs($P,{children:[d.jsx(Cx,{id:"types",children:"We offer 2 partnerships. Program & Strategic."}),d.jsx(Mu,{children:"We offer two types of partnerships to organizations aligned with our mission and values:"}),d.jsxs(IP,{children:[d.jsxs(Pj,{children:[d.jsx(Bj,{style:{textAlign:"center"},children:"Program Partnerships"}),d.jsx(Mu,{style:{textAlign:"center"},children:"Program partnerships are designed to collaborate with organizations ​that share our commitment to providing high-quality, inclusive educational experiences. These ​partnerships involve co-developing and co-delivering programs, sharing resources, and ​leveraging each other's strengths to maximize impact."})]}),d.jsxs(Pj,{children:[d.jsx(Bj,{style:{textAlign:"center"},children:"Strategic Partnerships"}),d.jsx(Mu,{style:{textAlign:"center"},children:"Strategic partnerships focus on long-term collaborations aimed at ​achieving shared strategic goals. These partnerships involve joint initiatives and combined ​efforts to drive significant, sustainable change in the education sector. Strategic partners play a ​key role in shaping the direction and impact of our organization, working closely with us to ​achieve mutual objectives."})]})]}),d.jsx(Cx,{id:"process",style:{marginTop:"3.5rem"},children:"Partnering with us is simple and easy."}),d.jsx(Mu,{children:"We strive to make the partnership process straightforward and accessible:"}),d.jsx(Vv,{children:d.jsxs($j,{children:[d.jsxs(ri,{children:[d.jsx("strong",{children:"Contact us:"})," Email us at ",d.jsx(PP,{href:"mailto:development@dmun.org",children:"development@dmun.org"}),"."]}),d.jsxs(ri,{children:[d.jsx("strong",{children:"Initial Discussion:"})," Start with a conversation to explore mutual goals and potential collaboration areas."]}),d.jsxs(ri,{children:[d.jsx("strong",{children:"Proposal Development:"})," Work together to develop a detailed partnership proposal outlining roles, responsibilities, and expected outcomes."]}),d.jsxs(ri,{children:[d.jsx("strong",{children:"Ethics & Compliance Submission:"})," Submit necessary information on legal compliance, fair and ethical business for your organization."]}),d.jsxs(ri,{children:[d.jsx("strong",{children:"Board of Trustees Review:"})," The partnership proposal will be nominated into a draft Board of Trustees resolution, and will be approved by a simple majority vote."]}),d.jsxs(ri,{children:[d.jsx("strong",{children:"Agreement:"})," Formalize the partnership with clear, written agreements to ensure both parties are aligned."]}),d.jsxs(ri,{children:[d.jsx("strong",{children:"Implementation:"})," Begin collaborating, with ongoing support and communication to ensure the partnership's success."]})]})}),d.jsx(Cx,{id:"evaluation",style:{marginTop:"3.5rem"},children:"Transparency in our partnership evaluation is critical."}),d.jsx(Mu,{children:"Transparency in our partnership evaluation is critical. Here's how we evaluate prospective partners:"}),d.jsx(Vv,{children:d.jsxs($j,{children:[d.jsxs(ri,{children:[d.jsx("strong",{children:"Alignment of Values:"})," Assess if the prospective partner's values and mission align with those of the DMUN Foundation."]}),d.jsxs(ri,{children:[d.jsx("strong",{children:"Impact Potential:"})," Evaluate the potential impact of the partnership on our target communities and overall mission."]}),d.jsxs(ri,{children:[d.jsx("strong",{children:"Resource and Capability Assessment:"})," Examine the resources and capabilities that the partner brings to the table, ensuring they complement our own."]}),d.jsxs(ri,{children:[d.jsx("strong",{children:"Track Record:"})," Consider the partner's past performance and reputation in their field."]}),d.jsxs(ri,{children:[d.jsx("strong",{children:"Sustainability:"})," Ensure the partnership promotes long-term, sustainable outcomes."]}),d.jsxs(ri,{children:[d.jsx("strong",{children:"Ethics & Compliance:"})," Evaluate the organization's compliance on ethical, moral, and fair business practices, and compliance to local, national, and international regulations."]}),d.jsxs(ri,{children:[d.jsx("strong",{children:"Transparency:"})," Evaluate the organization's transparency."]})]})})]})]}),Ud="#002147",F5="#E7F1FA",H5="#555",XP="#FFD700",WP=w.section`
  position: relative;
  width: 100vw;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
  height: 350px;
  background: url('/ResearchPageHeader.jpeg') center/cover no-repeat;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  z-index: 1;
  &::before {
    content: " ";
    position: absolute;
    top: 0; left: 0; right: 0; bottom: 0;
    background-color: rgba(0,0,0,0.4);
    z-index: 2;
  }
`,KP=w.h1`
  position: relative;
  z-index: 3;
  color: #fff !important;
  font-size: 4vw;
  font-family: var(--andover-font-serif);
  font-weight: 400;
  letter-spacing: 0.01em;
  text-shadow: 0 2px 8px #0008;
  text-align: center;
  padding-left: 3vw;
  padding-right: 3vw;
`,ZP=w.section`
  width: 100vw;
  position: relative;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
  background: ${F5};
  padding: 2.5rem 0 0 0;

  padding-left: 20px;
  padding-right: 20px;
 
`,QP=w.div`
  padding: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  @media (max-width: 768px) {
    padding: 0;
  }
`,JP=w.div`
  width: 65px;
  height: 65px;
  margin: 2rem auto 0.5rem auto;
  display: flex;
  justify-content: center;
  align-items: center;
  svg {
    width: 100%;
    height: 100%;
    fill: ${XP};
  }
`,e9=w.h2`
  font-family: var(--andover-font-serif);
  font-weight: bold;
  color: #000;
  font-size: 2.5rem;
  text-align: center;
  margin: -1rem 0 0 0;
  padding-top: 0rem;
  padding-bottom: 2rem;
  @media (max-width: 768px) {
    font-size: 2rem;
    padding-top: 0;
    padding-bottom: 1rem;
    margin-top: -0.75rem;
  }
`,t9=w.nav`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 3.2rem;
  margin-bottom: 2rem;
  margin-top: 0.5rem;
  @media (max-width: 768px) {
    gap: 1.8rem;
    margin-bottom: 2rem;
    flex-direction: column;
    align-items: center;
  }
`,Vj=w.a`
  font-family: var(--andover-font-sans);
  text-transform: uppercase;
  letter-spacing: 1px;
  font-weight: 600;
  color: ${H5};
  text-decoration: none;
  white-space: nowrap;
  display: flex;
  align-items: center;
  gap: 0.3em;
  transition: color 0.2s ease-in-out;
  font-size: 1rem;
  &:hover {
    text-decoration: underline;
    color: ${Ud};
  }
`,Fj=w.span`
  display: inline-block;
  font-size: 1.1rem;
  margin-left: 0.3em;
  vertical-align: middle;
  svg {
    width: 1.2rem;
    height: auto;
    vertical-align: middle;
    stroke: ${H5};
    transform: translateY(-1px);
  }
`,Hj=()=>d.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 14",fill:"none",stroke:"currentColor",strokeWidth:"4",strokeLinecap:"butt",strokeLinejoin:"miter",children:d.jsx("polyline",{points:"2 2 12 12 22 2"})}),n9=()=>d.jsx("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:d.jsx("path",{d:"M3 21H21M3 21V7L10 3V21M3 21H10M10 21V11H14V21M10 21H14M14 21H21V11L14 7V21Z",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})}),i9=w.div`
  background-color: ${F5};
  padding: 4rem 15vw;
  min-height: 100vh;
  @media (max-width: 768px) {
    padding: 2rem 5vw;
  }
`,Yj=w.h2`
  font-family: var(--andover-font-serif);
  font-size: 2.2rem;
  color: ${Ud};
  margin-bottom: 2rem;
  margin-top: 3rem;
  text-align: left;
`,Gj=w.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2.5rem;
`,Ij=w.a`
  background-color: #fff;
  border-radius: 20px;
  overflow: hidden;
  text-decoration: none;
  color: inherit;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  display: flex;
  flex-direction: column;
  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
  }
`,qj=w.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
`,Xj=w.div`
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
`,Wj=w.h3`
  font-family: var(--andover-font-serif);
  font-size: 1.6rem;
  color: ${Ud};
  margin-top: 0;
  margin-bottom: 0.8rem;
  font-weight: bold;
`,Kj=w.p`
  font-family: var(--andover-font-sans);
  font-size: 0.95rem;
  color: ${Ud};
  opacity: 0.7;
  line-height: 1.5;
  margin-bottom: 1rem;
  flex-grow: 1;
`,Zj=w.p`
  font-family: var(--andover-font-sans);
  font-size: 0.85rem;
  color: ${Ud};
  opacity: 0.5;
  margin-top: auto;
  margin-bottom: 0;
`,r9=[{id:"s-6",image:null,title:"Intervention SDG 6 Water Action Agenda: High-level Launch of the SDG 6 Country Acceleration Case Studies",date:"22nd July, 2025",link:"/Statement-6.pdf"},{id:"s-5",image:null,title:"Intervention Interactive Multistakeholder Hearing on the 30th Anniversary of the Beijing Declaration and Platform for Action",date:"18th July, 2025",link:"/Statement-5.pdf"},{id:"s-4",image:null,title:"Intervention 2025 Sustainability Forum DMUN Foundation Jaewon Choi Executive Director DMUN Foundation CHECK AGAINST DELIVERY SEUL LE TEXTE PRONONCÉ FAIT FOI",date:"12th July, 2025",link:"/Statement-4.pdf"},{id:"s-3",image:null,title:"Joint civil society and trade unions submission regarding the Draft Issue Note of Workstream I of the Intergovernmental Negotiating Committee on the UN Framework Convention on International Tax Cooperation.",summary:"A joint submission addressing the Draft Issue Note of Workstream I of the Intergovernmental Negotiating Committee on the UN Framework Convention on International Tax Cooperation.",date:"11th July, 2025",link:"/Statement-3.pdf"},{id:"s-2",image:null,title:"Joint civil society and trade unions submission regarding the Draft Issue Note of Workstream II of the Intergovernmental Negotiating Committee on the UN Framework Convention on International Tax Cooperation.",summary:"A joint submission addressing the Draft Issue Note of Workstream II regarding taxation of income derived from cross-border services in a digitalized and globalized economy.",date:"11th July, 2025",link:"/Statement-2.pdf"},{id:"s-1",image:null,title:" Joint civil society and trade unions submission regarding the Draft Issue Note of Workstream III of the Intergovernmental Negotiating Committee on the UN Framework Convention on International Tax Cooperation.",summary:"A joint submission addressing the Draft Outline of Issues Overview and Scope of Workstream III regarding prevention and resolution of tax disputes.",date:"11th July, 2025",link:"/Statement-1.pdf"},{id:"s0",image:null,title:"Joint Statement of Youth for Privacy and the DMUN Foundation for the Eleventh Session of the Open-Ended Working Group on ICTs",summary:"The final report, and the forthcoming permanent mechanism, represent a significant milestone in multilaeral cooperation on ICT security. We commend the recognition of cross-cutting issues like capacity-building, inclusivity,...",date:"J July, 2025",link:"https://docs-library.unoda.org/Open-Ended_Working_Group_on_Information_and_Communication_Technologies_-_(2021)/YfP_and_DMUN_-_Joint_Statement_-_Eleventh_OEWG.pdf"},{id:"s1",image:null,title:"Intervention H.E. Mr. Jaewon Choi Executive Director DMUN Foundation",summary:"High-Level Opening Plenary Global Youth COnference on Financing for Development",date:"28th June, 2025",link:"/Statement11.pdf"},{id:"s2",image:null,title:"MSP3: Investments in reducing risk and building resilience to accelerate progress in sustainable development",summary:"A statement on investing in risk reduction and resilience to accelerate sustainable development progress.",date:"5th June, 2025",link:"https://globalplatform.undrr.org/publication/msp3-investments-reducing-risk-and-building-resilience-accelerate-progress-3"},{id:"s3",image:null,title:"Joint Written Statement on Technical Assistance and International Cooperation 3",summary:"25 years after the adoption of the UNTOC: an assessment of the impact and added value of the Convention in the prevention of and fight against transnational organized crime, including through collaboration with civil societ",date:"2nd June, 2025",link:"https://www.unodc.org/documents/organized-crime/constructive-dialogues/IC_TA_2025/Statements/DMUN_Foundation_4_prevention.pdf"},{id:"s4",image:null,title:"Joint Written Statement on Technical Assistance and International Cooperation 2",summary:"Intervention on the Exchange of good practices in international cooperation to freeze and confiscate proceeds of crime in the form of virtual currencies.",date:"2nd June, 2025",link:"https://www.unodc.org/documents/organized-crime/constructive-dialogues/IC_TA_2025/Statements/DMUN_Foundation_3_prevention.pdf"},{id:"s4",image:null,title:"Joint Written Statement on Technical Assistance and International Cooperation",summary:"Intervention on the Prevention of organized crime through public-private partnerships and socioeconomic, cultural and behavioural pathways, with a focus on organized fraud.",date:"2nd June, 2025",link:"https://www.unodc.org/documents/organized-crime/constructive-dialogues/IC_TA_2025/Statements/DMUN_Foundation_2_prevention.pdf"},{id:"s6",image:null,title:"Joint Constructive Dialogue on the UNTOC Review Process",summary:"A statement emphasizing the urgent need to center youth and community engagement in the UNTOC review process, with recommendations to institutionalize youth participation.",date:"2nd June, 2025",link:"https://www.unodc.org/documents/organized-crime/constructive-dialogues/IC_TA_2025/Statements/DMUN_Foundation_1.pdf"},{id:"s7",image:null,title:"Statement to the 2025 UN Firearms Protocol Constructive Dialogue",summary:"Highlighting the critical need for youth participation in implementing the UN Firearms Protocol, particularly concerning gender-based armed violence and young victims.",date:"30th April, 2025",link:"https://www.unodc.org/documents/organized-crime/constructive-dialogues/FA_2025/Statements/DMUN_Foundation.pdf"},{id:"s8",image:null,title:"Statement to the Candidate for President of the 80th UN General Assembly",summary:"A joint question on behalf of seven youth-led organizations, asking the candidate for President of the 80th UNGA how they will ensure genuine youth participation beyond tokenization.",date:"15th May, 2025",link:"https://estatements.unmeetings.org/estatements/10.0010/20250515100000000/p_PMmovcqn/eDpSL_pnlhhEC_nyc_en.pdf"},{id:"s9",image:null,title:"Written Statement to the 29th Conference of States Parties (CSP29)",summary:"Engaging the Next Generation and Youth Stakeholders: Ensuring a Future Without Chemical Weapons for the Next Generation.",date:"1st November, 2024",link:"https://www.opcw.org/sites/default/files/documents/2024/11/Written%20Statement%20of%20the%20DMUN%20Foundation%20to%20the%2029th%20Conference%20of%20States%20Parties%20%28CSP29%29%20of%20the%20Organisation%20for%20the%20Prohibition%20of%20Chemical%20Weapons%20.pdf"},{id:"s10",image:null,title:"Inputs for the Elements Paper on Financing for Development",summary:"Submitted by DMUN Foundation, an specially accredited organization to the Fourth International Conference on Financing for Developmentt",date:"3nd June, 2024",link:"https://financing.desa.un.org/sites/default/files/2024-10/DMUN_Input%20for%20the%20Elements%20Paper%20on%20Financing%20for%20Development.pdf"},{id:"s11",image:null,title:"Joint Submission to the Committee on Economic, Social and Cultural Rights (CESCR)",summary:"A joint written submission by the DMUN Foundation to the UN Committee on Economic, Social and Cultural Rights.",date:"1st March, 2024",link:"https://www.ohchr.org/sites/default/files/documents/hrbodies/cescr/cfis/generalcomments/submissions/subm-cescr-written-cso-11-dmun-joint-submission-sion-en.docx"}],o9=[{id:"r1",image:null,title:"Protecting the Digital Generation: Advancing Public-Private Action Against AI-Driven Trafficking of Women and Youth",summary:"The application of Artificial Intelligence (AI) now stands at the forefront of strategies aimed at combating human trafficking and violence, creating both opportunities and risks. The adverse effects of AI are increasingly recognized, especially its role in online exploitation and human trafficking.",date:"18th June, 2025",link:"https://docs.google.com/document/d/1bY_-7_XjuaM1Kyxd1Py8UQyKFrRI-2pewij2elksczs/edit?usp=sharing"},{id:"r2",title:"State of Youth Stakeholder Participation - 2025",image:null,summary:"This report provides a comprehensive assessment of global youth engagement, analyzing both progress and persistent challenges in achieving meaningful participation across all levels of governance. Focusing on the United Nations system, national policies, and grassroots movements, the study examines structural barriers while highlighting innovative approaches that demonstrate the transformative potential of genuine youth inclusion. The analysis draws on policy documents, case studies, and quantitative data to present actionable recommendations for institutional reform.",date:"",link:"https://docs.google.com/document/d/1hMRo13E3hTUlIiAAnRymYJyd5sXgQPXB/edit?tab=t.0"},{id:"r3",image:null,title:"Request for Observer Status with the International Seabed Authority",summary:"The Office of the Executive Director of the DMUN Foundation presents its compliments to the Secretariat of the International Seabed Authority and has the honour to formally submit this request for observer status for the DMUN Foundation",link:"https://docs.google.com/document/d/1csf4HCxsSW80xMPJzGSIlJCZPUXVUlhd/edit?tab=t.0"},{id:"r4",title:"Establishing a Youth Engagement Platform at the World Bank-IMF: A Policy Proposal for Structured Youth-Civil Society Participation",summary:"The proposal suggests creating a Youth Engagement Platform at the World Bank to integrate young leaders from civil society organizations, experts in global development, and academics into policy conversations.",link:"https://docs.google.com/document/d/1BH7VuT8b2sENV0iek04cSVAHWRe4gKilurU_2RI1tiA/edit?tab=t.0"},{id:"r5",title:"DMUN DELEGATE REPORT – UN OCEAN CONFERENCE, NICE 2025 BY SISAY LUKAS",summary:"UN Ocean Conference, Nice 2025",link:"/Report5.pdf"},{id:"r6",title:"DMUN Annual Meetings 2024",summary:"Online,July 10th 2024",link:"/Report6.pdf"},{id:"r7",title:"DMUN Outcome Report: High-Level Political Forum 2025",summary:"July 2025",link:"/Report7.pdf"},{id:"r8",title:"Commitments + Children and Youth Positions",summary:"August 2025",link:"/Report8.pdf"}],a9=()=>{const n=(e,r)=>{e.preventDefault();const o=document.getElementById(r);if(o){const l=o.getBoundingClientRect().top+window.pageYOffset+-120;window.scrollTo({top:l,behavior:"smooth"})}};return d.jsxs(d.Fragment,{children:[d.jsx(WP,{children:d.jsx(KP,{children:"Publications"})}),d.jsx(ZP,{children:d.jsxs(QP,{children:[d.jsx(JP,{children:d.jsx(n9,{})}),d.jsx(e9,{children:"PUBLICATIONS"}),d.jsxs(t9,{children:[d.jsxs(Vj,{href:"#statements",onClick:e=>n(e,"statements"),children:["STATEMENTS ",d.jsx(Fj,{children:d.jsx(Hj,{})})]}),d.jsxs(Vj,{href:"#reports",onClick:e=>n(e,"reports"),children:["REPORTS ",d.jsx(Fj,{children:d.jsx(Hj,{})})]})]})]})}),d.jsxs(i9,{children:[d.jsx(Yj,{id:"statements",children:"Statements"}),d.jsx(Gj,{children:r9.map(e=>d.jsxs(Ij,{href:e.link,target:"_blank",rel:"noopener noreferrer",children:[e.image&&d.jsx(qj,{src:e.image,alt:e.title}),d.jsxs(Xj,{children:[d.jsx(Wj,{children:e.title}),d.jsx(Kj,{children:e.summary}),d.jsx(Zj,{children:e.date})]})]},e.id))}),d.jsx(Yj,{id:"reports",children:"Reports"}),d.jsx(Gj,{children:o9.map(e=>d.jsxs(Ij,{href:e.link,target:"_blank",rel:"noopener noreferrer",children:[e.image&&d.jsx(qj,{src:e.image,alt:e.title}),d.jsxs(Xj,{children:[d.jsx(Wj,{children:e.title}),d.jsx(Kj,{children:e.summary}),d.jsx(Zj,{children:e.date})]})]},e.id))})]})]})},Y5="dmun-executives-portal-state-v1",Fv="dmun-executives-current-user",Qj=[{id:"lead-choi",name:"Mr Jaewon Choi",title:"Founder & Executive Director",email:"jaewon.choi@dmun.org",role:"lead"},{id:"colead-harshan",name:"Mr Harshan M V",title:"Deputy Executive Director",email:"harshan.mv@dmun.org",role:"colead"},{id:"associate-ishaan",name:"Mr Ishaan Bajaj",title:"Programs Associate",email:"ishaan.bajaj@dmun.org",role:"member"},{id:"sample-person",name:"Mr Sample Person",title:"Sample Role",email:"sample.person@dmun.org",role:"member"}],Jj=[{id:"msg-initial",senderId:"lead-choi",senderName:"Mr Jaewon Choi",type:"general",subject:"Welcome to the Executives Workspace",content:"Please review the current initiatives and confirm availability for the upcoming strategy call.",createdAt:new Date().toISOString(),responses:{}}],s9=w.div`
  padding: 3rem 1rem 4rem;
  min-height: 100vh;
  background: linear-gradient(180deg, #f5f9ff 0%, #e6f0fa 60%, #ffffff 100%);
  display: flex;
  justify-content: center;
`,l9=w.div`
  max-width: 1100px;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 1.8rem;
`,c9=w.div`
  width: 100%;
  text-align: center;
`,as=w.section`
  background: #ffffff;
  border-radius: 18px;
  box-shadow: 0 15px 35px rgba(0, 33, 71, 0.08);
  padding: 2rem 1.8rem;
  display: flex;
  flex-direction: column;
  gap: 1.3rem;
  transition: transform 0.25s ease, box-shadow 0.25s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 20px 45px rgba(0, 33, 71, 0.12);
  }
`,u9=w.h1`
  font-family: var(--andover-font-serif, 'Georgia', serif);
  font-size: clamp(2rem, 3vw, 2.6rem);
  color: #002147;
  margin: 0;
  text-align: center;
`,ss=w.h2`
  font-size: clamp(1.3rem, 2vw, 1.6rem);
  color: #184a74;
  font-weight: 600;
  margin: 0;
`,d9=w.p`
  margin: 0;
  color: rgba(0, 33, 71, 0.78);
  line-height: 1.6;
  font-size: 0.96rem;
`,Du=w.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  align-items: stretch;
  width: 100%;
  & + & {
    margin-top: 0.85rem;
  }
  @media (max-width: 768px) {
    flex-direction: column;
  }
`,ku=w.input`
  flex: 1 1 auto;
  padding: 0.75rem 1rem;
  border-radius: 12px;
  border: 1px solid rgba(0, 33, 71, 0.18);
  font-size: 0.95rem;
  transition: all 0.2s ease;
  background: #ffffff;
  color: #002147;

  &:focus-visible {
    outline: none;
    border-color: #44b8f3;
    box-shadow: 0 0 0 3px rgba(68, 184, 243, 0.25);
  }

  &::placeholder {
    color: rgba(0, 33, 71, 0.55);
  }

  /* Auto-expanding for subject input */
  &[data-autosize='true'] {
    width: 40%;
    transition: width 0.3s ease;
  }
  &[data-expanded='true'] {
    width: 100%;
  }

  @media (max-width: 768px) {
    width: 100% !important;
  }
`,f9=w.textarea`
  width: 100%;
  min-height: 120px;
  padding: 0.9rem 1rem;
  border-radius: 14px;
  border: 1px solid rgba(0, 33, 71, 0.18);
  font-size: 0.96rem;
  line-height: 1.6;
  font-family: 'Poppins', sans-serif;
  resize: vertical;
  background: #fff;
  color: #002147;
  transition: border 0.2s ease;

  &:focus-visible {
    outline: none;
    border-color: #44b8f3;
    box-shadow: 0 0 0 3px rgba(68, 184, 243, 0.25);
  }
`,eA=w.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  align-items: center;
  justify-content: flex-start;
  margin-top: 0.6rem;
`,Al=w.button`
  padding: 0.75rem 1.4rem;
  border-radius: 999px;
  border: none;
  font-weight: 600;
  font-family: 'Poppins', sans-serif;
  background: ${({variant:n})=>n==="secondary"?"#ffffff":"#002147"};
  color: ${({variant:n})=>n==="secondary"?"#002147":"#ffffff"};
  border: ${({variant:n})=>n==="secondary"?"1px solid rgba(0, 33, 71, 0.25)":"none"};
  cursor: pointer;
  transition: transform 0.15s ease, box-shadow 0.15s ease;

  &:hover {
    transform: translateY(-1px);
    background: ${({variant:n})=>n==="secondary"?"#f4f8fc":"#184a74"};
    box-shadow: 0 8px 14px rgba(0, 33, 71, 0.15);
  }
`,h9=w.select`
  flex: 1 1 220px;
  padding: 0.75rem 0.9rem;
  border-radius: 12px;
  border: 1px solid rgba(0, 33, 71, 0.18);
  font-size: 0.95rem;
  background: #fff;
  color: #002147;
  transition: border 0.2s ease;
  &:focus-visible {
    outline: none;
    border-color: #44b8f3;
    box-shadow: 0 0 0 3px rgba(68, 184, 243, 0.2);
  }
`,m9=w.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1.2rem;
`,p9=w.div`
  border: 1px solid rgba(0, 33, 71, 0.12);
  border-radius: 16px;
  background: #f9fcff;
  padding: 1.2rem 1.4rem;
  display: grid;
  gap: 0.4rem;
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 14px rgba(0, 33, 71, 0.1);
  }
`,g9=w.div`
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
`,x9=w.article`
  border: 1px solid rgba(0, 33, 71, 0.12);
  border-radius: 16px;
  padding: 1rem 1.2rem;
  background: #f9fcff;
  display: grid;
  gap: 0.6rem;
  animation: fadeIn 0.4s ease-in;
  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(8px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`,v9=w.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  font-size: 0.85rem;
  color: rgba(0, 33, 71, 0.7);
`,y9=w.span`
  background: ${({variant:n})=>n==="work"?"rgba(0, 118, 182, 0.18)":n==="alert"?"rgba(220, 44, 44, 0.18)":"rgba(4, 135, 96, 0.18)"};
  color: ${({variant:n})=>n==="work"?"#00699a":n==="alert"?"#a81717":"#05603a"};
  border-radius: 999px;
  padding: 0.28rem 0.7rem;
  font-weight: 600;
  text-transform: capitalize;
`,b9=w.div`
  text-align: center;
  padding: 2rem 1rem;
  color: rgba(0, 33, 71, 0.6);
`,w9=w.p`
  margin: 0;
  color: #b91c1c;
  font-weight: 600;
`,_9=w.div`
  position: fixed;
  bottom: 24px;
  right: 24px;
  min-width: 260px;
  max-width: 340px;
  padding: 0.9rem 1.1rem;
  border-radius: 14px;
  background: ${({$type:n})=>n==="success"?"#05603a":"#b91c1c"};
  color: #ffffff;
  font-weight: 600;
  font-family: 'Poppins', sans-serif;
  box-shadow: 0 18px 40px rgba(0, 33, 71, 0.26);
  z-index: 4000;
  display: flex;
  gap: 0.75rem;
  align-items: flex-start;
`,S9=w.button`
  border: none;
  border-radius: 999px;
  padding: 0.45rem 1.05rem;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  background: ${({active:n})=>n?"#44b8f3":"rgba(0, 33, 71, 0.08)"};
  color: ${({active:n})=>n?"#ffffff":"#002147"};
  transition: background 0.2s ease, color 0.2s ease;
`,tA=w.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  align-items: center;
`,j9=w.span`
  padding: 0.25rem 0.5rem;
  border-radius: 999px;
  background: rgba(0, 33, 71, 0.08);
  font-size: 0.75rem;
  font-weight: 600;
`,A9=w.span`
  display: inline-flex;
  padding: 0.28rem 0.7rem;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  background: ${({variant:n})=>n==="colead"?"rgba(0, 118, 182, 0.18)":"rgba(4, 135, 96, 0.18)"};
  color: ${({variant:n})=>n==="colead"?"#00699a":"#05603a"};
`,T9=w.button`
  border: none;
  background: none;
  color: #00699a;
  font-weight: 600;
  cursor: pointer;
  padding: 0;
  font-size: 0.85rem;
  text-decoration: underline;
`,nA=n=>/@dmun\.org$/i.test(n.trim()),In=typeof window<"u"?window:void 0,E9=n=>{try{return new Intl.DateTimeFormat("en-US",{dateStyle:"medium",timeStyle:"short"}).format(new Date(n))}catch{return n}},C9=()=>{try{const n=In==null?void 0:In.localStorage.getItem(Y5);return n?JSON.parse(n):{users:Qj,messages:Jj}}catch{return{users:Qj,messages:Jj}}},M9=n=>{try{const e=In==null?void 0:In.localStorage.getItem(Fv);return e?n.find(r=>r.id===e):null}catch{return null}},D9=()=>{const n=B.useMemo(()=>C9(),[]),[e,r]=B.useState(n),[o,a]=B.useState(()=>M9(n.users)),[l,u]=B.useState(""),[f,m]=B.useState(""),[p,g]=B.useState(null),[v,y]=B.useState(""),[b,S]=B.useState({name:"",title:"",email:""}),[j,E]=B.useState({type:"general",subject:"",content:""});B.useEffect(()=>{In==null||In.localStorage.setItem(Y5,JSON.stringify(e))},[e]),B.useEffect(()=>{o?In==null||In.localStorage.setItem(Fv,o.id):In==null||In.localStorage.removeItem(Fv)},[o]),B.useEffect(()=>{if(!p)return;const W=setTimeout(()=>g(null),4e3);return()=>clearTimeout(W)},[p]);const C=B.useMemo(()=>({lead:"Lead",colead:"Co-Lead",member:"Member"}),[]),M=W=>{W.preventDefault(),m("");const Y=l.trim().toLowerCase();if(!nA(Y))return m("Use @dmun.org email.");const oe=e.users.find(ie=>ie.email.toLowerCase()===Y);if(!oe)return m("Account not found. Contact the Executive Lead.");a(oe),u("")},D=()=>a(null),R=W=>{if(W.preventDefault(),!b.name||!b.title||!b.email)return g({type:"error",message:"All fields required."});if(!nA(b.email))return g({type:"error",message:"Use @dmun.org email."});if(e.users.some(ie=>ie.email===b.email))return g({type:"error",message:"Email already exists."});const Y=`${b.email.split("@")[0]}-${Date.now()}`,oe={...b,id:Y,role:"member"};r(ie=>({...ie,users:[...ie.users,oe]})),S({name:"",title:"",email:""}),g({type:"success",message:"User added successfully."})},k=W=>{if(W.preventDefault(),!v){g({type:"error",message:"Select a team member before assigning Co-Lead duties."});return}const Y=e.users.find(oe=>oe.id===v);r(oe=>{const ie=oe.users.map(le=>le.role==="colead"?{...le,role:"member"}:le.id===v?{...le,role:"colead"}:le);return{...oe,users:ie}}),y(""),g({type:"success",message:Y?`${Y.name} is now serving as Co-Lead.`:"Co-Lead assigned."})},N=()=>{r(W=>({...W,users:W.users.map(Y=>Y.role==="colead"?{...Y,role:"member"}:Y)})),g({type:"success",message:"Current Co-Lead privileges revoked."})},O=W=>{if(W.preventDefault(),!j.subject||!j.content)return g({type:"error",message:"Fill all fields."});const Y={id:`msg-${Date.now()}`,senderId:o.id,senderName:o.name,...j,createdAt:new Date().toISOString(),responses:{}};r(oe=>({...oe,messages:[Y,...oe.messages]})),E({type:"general",subject:"",content:""}),g({type:"success",message:"Message sent."})},U=(W,Y)=>{o&&r(oe=>({...oe,messages:oe.messages.map(ie=>ie.id!==W?ie:{...ie,responses:{...ie.responses,[o.id]:Y||void 0}})}))},P=e.users.find(W=>W.role==="colead"),Z=e.users.filter(W=>W.role!=="lead"&&W.id!==(P==null?void 0:P.id));return d.jsxs(s9,{children:[d.jsxs(l9,{children:[d.jsx(c9,{children:d.jsx(u9,{children:"DMUN Executives Portal"})}),!o&&d.jsxs(as,{as:"form",onSubmit:M,children:[d.jsx(ss,{children:"Access the Portal"}),d.jsxs(Du,{children:[d.jsx(ku,{type:"email",placeholder:"name@dmun.org",value:l,onChange:W=>u(W.target.value)}),d.jsx(Al,{type:"submit",children:"Login"})]}),f&&d.jsx(w9,{children:f})]}),o&&d.jsxs(as,{children:[d.jsxs(ss,{children:["Welcome back, ",o.name," (",C[o.role],")"]}),d.jsx(eA,{children:d.jsx(Al,{variant:"secondary",onClick:()=>{D()},children:"Sign Out"})})]}),o&&["lead","colead"].includes(o.role)&&d.jsxs(as,{as:"form",onSubmit:O,children:[d.jsx(ss,{children:"Share an Update"}),d.jsx(Du,{children:d.jsx(ku,{type:"text",placeholder:"Subject","data-autosize":"true","data-expanded":j.subject.length>0,value:j.subject,onChange:W=>E(Y=>({...Y,subject:W.target.value}))})}),d.jsx(f9,{placeholder:"Add details, deadlines, or next steps...",value:j.content,onChange:W=>E(Y=>({...Y,content:W.target.value}))}),d.jsx(Al,{type:"submit",children:"Post Message"})]}),o&&o.role==="lead"&&d.jsxs(d.Fragment,{children:[d.jsxs(as,{children:[d.jsx(ss,{children:"Add a New Executive"}),d.jsxs("form",{onSubmit:R,children:[d.jsxs(Du,{children:[d.jsx(ku,{placeholder:"Full Name",value:b.name,onChange:W=>S(Y=>({...Y,name:W.target.value}))}),d.jsx(ku,{placeholder:"Role Title",value:b.title,onChange:W=>S(Y=>({...Y,title:W.target.value}))})]}),d.jsx(Du,{children:d.jsx(ku,{type:"email",placeholder:"email@dmun.org",value:b.email,onChange:W=>S(Y=>({...Y,email:W.target.value}))})}),d.jsx(eA,{children:d.jsx(Al,{type:"submit",children:"Add User"})})]})]}),d.jsxs(as,{as:"form",onSubmit:k,children:[d.jsx(ss,{children:"Manage Co-Lead Privileges"}),d.jsxs(d9,{children:["Current Co-Lead:"," ",P?d.jsx("strong",{children:P.name}):d.jsx("em",{children:"None assigned"})]}),d.jsxs(Du,{children:[d.jsxs(h9,{value:v,onChange:W=>y(W.target.value),children:[d.jsx("option",{value:"",children:"Select a Team Member"}),Z.map(W=>d.jsxs("option",{value:W.id,children:[W.name," — ",W.title]},W.id))]}),d.jsx(Al,{type:"submit",children:"Assign"}),P&&d.jsx(Al,{variant:"secondary",type:"button",onClick:N,children:"Revoke current Co-Lead"})]})]})]}),d.jsxs(as,{children:[d.jsx(ss,{children:"Executive Directory"}),d.jsx(m9,{children:e.users.map(W=>d.jsxs(p9,{children:[d.jsx("strong",{children:W.name}),d.jsx("span",{children:W.title}),d.jsx("span",{children:W.email}),d.jsx(A9,{variant:W.role,children:C[W.role]})]},W.id))})]}),d.jsxs(as,{children:[d.jsx(ss,{children:"Communications Feed"}),e.messages.length===0?d.jsx(b9,{children:"No messages yet."}):d.jsx(g9,{children:e.messages.map(W=>{const Y=o?W.responses[o.id]:void 0,oe=Object.values(W.responses).reduce((ie,le)=>(ie[le]=(ie[le]||0)+1,ie),{});return d.jsxs(x9,{children:[d.jsxs(v9,{children:[d.jsx(y9,{variant:W.type,children:W.type}),d.jsxs("span",{children:["From ",W.senderName]}),d.jsxs("span",{children:["Sent ",E9(W.createdAt)]})]}),d.jsx("strong",{children:W.subject}),d.jsx("p",{children:W.content}),Object.keys(oe).length>0&&d.jsx(tA,{children:Object.entries(oe).map(([ie,le])=>d.jsxs(j9,{children:[ie,": ",le]},ie))}),o&&o.role==="member"&&d.jsxs(tA,{children:[d.jsx("span",{children:"Your Response:"}),["Yes","No","Maybe"].map(ie=>d.jsx(S9,{active:Y===ie,onClick:()=>U(W.id,ie),children:ie},ie)),Y&&d.jsx(T9,{onClick:()=>U(W.id,void 0),children:"Clear"})]})]},W.id)})})]})]}),p&&d.jsx(_9,{$type:p.type,children:p.message})]})},k9=Sr`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`,G5=Sr`
  0% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
  100% { transform: translateY(0); }
`,R9=w.div`
  position: relative;
  min-height: 100vh;
  background: radial-gradient(circle at center, #e8f4ff 0%, #ffffff 100%);
  overflow: hidden;
`,z9=w.div`
  position: absolute;
  inset: 0;
  background: url("https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1400&q=80")
    center/cover no-repeat;
  opacity: 0.25;
  filter: blur(8px) brightness(1.1);
  z-index: 0;
`,O9=w.div`
  position: absolute;
  inset: 0;
  z-index: 1;
  opacity: 0.18;
  overflow: hidden;
`,N9=w.img`
  position: absolute;
  border-radius: 50%;
  filter: blur(2px) brightness(0.9);
  width: ${({size:n})=>n||"100px"};
  height: ${({size:n})=>n||"100px"};
  object-fit: cover;
  top: ${({top:n})=>n};
  left: ${({left:n})=>n};
  animation: ${G5} ${({duration:n})=>n}s ease-in-out infinite;
`,L9=w.div`
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 5rem 1rem 7rem;
  animation: ${k9} 1.2s ease forwards;
`,U9=w.h1`
  color: #002147;
  font-family: var(--andover-font-serif, "Georgia", serif);
  font-size: clamp(2.5rem, 4vw, 3rem);
  margin-bottom: 0.5rem;
  text-align: center;
`,B9=w.p`
  color: rgba(0, 33, 71, 0.75);
  font-size: 1.05rem;
  max-width: 720px;
  text-align: center;
  margin-bottom: 4rem;
  line-height: 1.7;
`,iA=w.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`,kx=w.div`
  background: rgba(255, 255, 255, 0.55);
  border: 2px solid rgba(0, 33, 71, 0.1);
  box-shadow: 0 10px 28px rgba(0, 33, 71, 0.15);
  backdrop-filter: blur(12px);
  border-radius: 50%;
  width: ${({size:n})=>n||"140px"};
  height: ${({size:n})=>n||"140px"};
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  animation: ${G5} 8s ease-in-out infinite;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`,Rx=w.h3`
  margin-top: 0.8rem;
  font-size: 1.1rem;
  color: #002147;
  font-weight: 700;
  text-align: center;
`,zx=w.p`
  color: rgba(0, 33, 71, 0.8);
  font-size: 0.9rem;
  margin-top: 0.2rem;
  text-align: center;
`,rA=w.div`
  width: 2px;
  height: ${({height:n})=>n||"50px"};
  background: rgba(0, 33, 71, 0.25);
  margin: 1rem 0;
`,$9=w.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 2.5rem;
  margin-top: 1rem;
`,P9=w.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
  z-index: 0;
`,Ox=w.span`
  position: absolute;
  font-size: ${({size:n})=>n||"3rem"};
  font-weight: 700;
  color: rgba(0, 33, 71, 0.08);
  white-space: nowrap;
  animation: ${({direction:n})=>n==="left"?"moveLeft 20s linear infinite":"moveRight 25s linear infinite"};

  @keyframes moveLeft {
    from {
      transform: translateX(100%);
    }
    to {
      transform: translateX(-100%);
    }
  }

  @keyframes moveRight {
    from {
      transform: translateX(-100%);
    }
    to {
      transform: translateX(100%);
    }
  }
`,V9=w.div`
  position: relative;
  background: rgba(255, 255, 255, 0.75);
  backdrop-filter: blur(8px);
  border-radius: 18px;
  padding: 2.5rem 2rem;
  margin-top: 5rem;
  box-shadow: 0 10px 25px rgba(0, 33, 71, 0.12);
  z-index: 1;
`,F9=w.section`
  margin-top: 2rem;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.4rem;
  z-index: 2;
  position: relative;
`,H9=w.img`
  width: 100%;
  height: 220px;
  object-fit: cover;
  border-radius: 14px;
  box-shadow: 0 12px 28px rgba(0, 33, 71, 0.15);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  &:hover {
    transform: scale(1.03);
    box-shadow: 0 16px 36px rgba(0, 33, 71, 0.2);
  }
`,ys=["https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=800&q=80","https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=800&q=80","https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=800&q=80","https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=800&q=80","https://images.unsplash.com/photo-1552058544-f2b08422138a?auto=format&fit=crop&w=800&q=80","https://images.unsplash.com/photo-1581091215367-59ab6c9b7b5b?auto=format&fit=crop&w=800&q=80"],Y9=["https://bestdelegate.com/wp-content/uploads/2021/11/MUN-Conference-500x333.jpeg","https://mun.bestdelegate.com/wp-content/uploads/2017/11/DSCF5952-e1513208212983-1024x391.jpg","https://www.un.org/sites/un2.un.org/files/styles/large-article-image-style-16-9/public/field/image/mun_youtu_summit01.jpg","https://img2.chinadaily.com.cn/images/202107/30/610358e1a310efa1e3b2a3bf.jpeg","https://modelunitednation.org/images/img-16.png","https://www.allamericanmun.com/wp-content/uploads/2014/11/5Conferences.png"],G9=[{name:"User3",role:"Programs Associate",img:ys[2]},{name:"User4",role:"Research & Insights",img:ys[3]},{name:"User5",role:"Operations",img:ys[4]},{name:"User6",role:"Outreach",img:ys[5]}],I9=()=>d.jsxs(R9,{children:[d.jsx(z9,{}),d.jsx(O9,{children:ys.map((n,e)=>d.jsx(N9,{src:n,size:`${80+Math.random()*60}px`,top:`${Math.random()*80}%`,left:`${Math.random()*90}%`,duration:6+Math.random()*5},e))}),d.jsxs(L9,{children:[d.jsx(U9,{children:"Executive Leadership"}),d.jsx(B9,{children:"A living visualization of the DMUN Foundation — where leadership grows like branches of knowledge and unity. Each member forms part of the greater network."}),d.jsxs(iA,{children:[d.jsx(kx,{size:"160px",children:d.jsx("img",{src:ys[0],alt:"Lead"})}),d.jsx(Rx,{children:"User1"}),d.jsx(zx,{children:"Lead"}),d.jsx(rA,{height:"60px"}),d.jsx(kx,{size:"140px",children:d.jsx("img",{src:ys[1],alt:"Co-Lead"})}),d.jsx(Rx,{children:"User2"}),d.jsx(zx,{children:"Co-Lead"}),d.jsx(rA,{height:"70px"}),d.jsx($9,{children:G9.map((n,e)=>d.jsxs(iA,{children:[d.jsx(kx,{size:"120px",children:d.jsx("img",{src:n.img,alt:n.name})}),d.jsx(Rx,{children:n.name}),d.jsx(zx,{children:n.role})]},e))})]}),d.jsxs(V9,{children:[d.jsxs(P9,{children:[d.jsx(Ox,{size:"3rem",direction:"left",style:{top:"10%",left:"0%"},children:"LEADERSHIP • UNITY • IMPACT"}),d.jsx(Ox,{size:"4rem",direction:"right",style:{top:"45%",left:"10%"},children:"GLOBAL • ACTION • DIPLOMACY"}),d.jsx(Ox,{size:"3.5rem",direction:"left",style:{top:"80%",left:"0%"},children:"YOUTH • CHANGE • COLLABORATION"})]}),d.jsx("h2",{style:{textAlign:"center",fontFamily:"Georgia, serif",fontSize:"2rem",color:"#002147",position:"relative",zIndex:2},children:"Moments from DMUN"}),d.jsx(F9,{children:Y9.map((n,e)=>d.jsx(H9,{src:n,alt:`Gallery ${e+1}`},e))})]})]})]});function $o(n){return Array.isArray?Array.isArray(n):X5(n)==="[object Array]"}function q9(n){if(typeof n=="string")return n;let e=n+"";return e=="0"&&1/n==-1/0?"-0":e}function X9(n){return n==null?"":q9(n)}function $r(n){return typeof n=="string"}function I5(n){return typeof n=="number"}function W9(n){return n===!0||n===!1||K9(n)&&X5(n)=="[object Boolean]"}function q5(n){return typeof n=="object"}function K9(n){return q5(n)&&n!==null}function Mi(n){return n!=null}function Nx(n){return!n.trim().length}function X5(n){return n==null?n===void 0?"[object Undefined]":"[object Null]":Object.prototype.toString.call(n)}const Z9="Incorrect 'index' type",Q9=n=>`Invalid value for key ${n}`,J9=n=>`Pattern length exceeds max of ${n}.`,eV=n=>`Missing ${n} property in key`,tV=n=>`Property 'weight' in key '${n}' must be a positive integer`,oA=Object.prototype.hasOwnProperty;class nV{constructor(e){this._keys=[],this._keyMap={};let r=0;e.forEach(o=>{let a=W5(o);this._keys.push(a),this._keyMap[a.id]=a,r+=a.weight}),this._keys.forEach(o=>{o.weight/=r})}get(e){return this._keyMap[e]}keys(){return this._keys}toJSON(){return JSON.stringify(this._keys)}}function W5(n){let e=null,r=null,o=null,a=1,l=null;if($r(n)||$o(n))o=n,e=aA(n),r=Hv(n);else{if(!oA.call(n,"name"))throw new Error(eV("name"));const u=n.name;if(o=u,oA.call(n,"weight")&&(a=n.weight,a<=0))throw new Error(tV(u));e=aA(u),r=Hv(u),l=n.getFn}return{path:e,id:r,weight:a,src:o,getFn:l}}function aA(n){return $o(n)?n:n.split(".")}function Hv(n){return $o(n)?n.join("."):n}function iV(n,e){let r=[],o=!1;const a=(l,u,f)=>{if(Mi(l))if(!u[f])r.push(l);else{let m=u[f];const p=l[m];if(!Mi(p))return;if(f===u.length-1&&($r(p)||I5(p)||W9(p)))r.push(X9(p));else if($o(p)){o=!0;for(let g=0,v=p.length;g<v;g+=1)a(p[g],u,f+1)}else u.length&&a(p,u,f+1)}};return a(n,$r(e)?e.split("."):e,0),o?r:r[0]}const rV={includeMatches:!1,findAllMatches:!1,minMatchCharLength:1},oV={isCaseSensitive:!1,ignoreDiacritics:!1,includeScore:!1,keys:[],shouldSort:!0,sortFn:(n,e)=>n.score===e.score?n.idx<e.idx?-1:1:n.score<e.score?-1:1},aV={location:0,threshold:.6,distance:100},sV={useExtendedSearch:!1,getFn:iV,ignoreLocation:!1,ignoreFieldNorm:!1,fieldNormWeight:1};var _e={...oV,...rV,...aV,...sV};const lV=/[^ ]+/g;function cV(n=1,e=3){const r=new Map,o=Math.pow(10,e);return{get(a){const l=a.match(lV).length;if(r.has(l))return r.get(l);const u=1/Math.pow(l,.5*n),f=parseFloat(Math.round(u*o)/o);return r.set(l,f),f},clear(){r.clear()}}}class p1{constructor({getFn:e=_e.getFn,fieldNormWeight:r=_e.fieldNormWeight}={}){this.norm=cV(r,3),this.getFn=e,this.isCreated=!1,this.setIndexRecords()}setSources(e=[]){this.docs=e}setIndexRecords(e=[]){this.records=e}setKeys(e=[]){this.keys=e,this._keysMap={},e.forEach((r,o)=>{this._keysMap[r.id]=o})}create(){this.isCreated||!this.docs.length||(this.isCreated=!0,$r(this.docs[0])?this.docs.forEach((e,r)=>{this._addString(e,r)}):this.docs.forEach((e,r)=>{this._addObject(e,r)}),this.norm.clear())}add(e){const r=this.size();$r(e)?this._addString(e,r):this._addObject(e,r)}removeAt(e){this.records.splice(e,1);for(let r=e,o=this.size();r<o;r+=1)this.records[r].i-=1}getValueForItemAtKeyId(e,r){return e[this._keysMap[r]]}size(){return this.records.length}_addString(e,r){if(!Mi(e)||Nx(e))return;let o={v:e,i:r,n:this.norm.get(e)};this.records.push(o)}_addObject(e,r){let o={i:r,$:{}};this.keys.forEach((a,l)=>{let u=a.getFn?a.getFn(e):this.getFn(e,a.path);if(Mi(u)){if($o(u)){let f=[];const m=[{nestedArrIndex:-1,value:u}];for(;m.length;){const{nestedArrIndex:p,value:g}=m.pop();if(Mi(g))if($r(g)&&!Nx(g)){let v={v:g,i:p,n:this.norm.get(g)};f.push(v)}else $o(g)&&g.forEach((v,y)=>{m.push({nestedArrIndex:y,value:v})})}o.$[l]=f}else if($r(u)&&!Nx(u)){let f={v:u,n:this.norm.get(u)};o.$[l]=f}}}),this.records.push(o)}toJSON(){return{keys:this.keys,records:this.records}}}function K5(n,e,{getFn:r=_e.getFn,fieldNormWeight:o=_e.fieldNormWeight}={}){const a=new p1({getFn:r,fieldNormWeight:o});return a.setKeys(n.map(W5)),a.setSources(e),a.create(),a}function uV(n,{getFn:e=_e.getFn,fieldNormWeight:r=_e.fieldNormWeight}={}){const{keys:o,records:a}=n,l=new p1({getFn:e,fieldNormWeight:r});return l.setKeys(o),l.setIndexRecords(a),l}function Fh(n,{errors:e=0,currentLocation:r=0,expectedLocation:o=0,distance:a=_e.distance,ignoreLocation:l=_e.ignoreLocation}={}){const u=e/n.length;if(l)return u;const f=Math.abs(o-r);return a?u+f/a:f?1:u}function dV(n=[],e=_e.minMatchCharLength){let r=[],o=-1,a=-1,l=0;for(let u=n.length;l<u;l+=1){let f=n[l];f&&o===-1?o=l:!f&&o!==-1&&(a=l-1,a-o+1>=e&&r.push([o,a]),o=-1)}return n[l-1]&&l-o>=e&&r.push([o,l-1]),r}const fs=32;function fV(n,e,r,{location:o=_e.location,distance:a=_e.distance,threshold:l=_e.threshold,findAllMatches:u=_e.findAllMatches,minMatchCharLength:f=_e.minMatchCharLength,includeMatches:m=_e.includeMatches,ignoreLocation:p=_e.ignoreLocation}={}){if(e.length>fs)throw new Error(J9(fs));const g=e.length,v=n.length,y=Math.max(0,Math.min(o,v));let b=l,S=y;const j=f>1||m,E=j?Array(v):[];let C;for(;(C=n.indexOf(e,S))>-1;){let O=Fh(e,{currentLocation:C,expectedLocation:y,distance:a,ignoreLocation:p});if(b=Math.min(O,b),S=C+g,j){let U=0;for(;U<g;)E[C+U]=1,U+=1}}S=-1;let M=[],D=1,R=g+v;const k=1<<g-1;for(let O=0;O<g;O+=1){let U=0,P=R;for(;U<P;)Fh(e,{errors:O,currentLocation:y+P,expectedLocation:y,distance:a,ignoreLocation:p})<=b?U=P:R=P,P=Math.floor((R-U)/2+U);R=P;let Z=Math.max(1,y-P+1),W=u?v:Math.min(y+P,v)+g,Y=Array(W+2);Y[W+1]=(1<<O)-1;for(let ie=W;ie>=Z;ie-=1){let le=ie-1,V=r[n.charAt(le)];if(j&&(E[le]=+!!V),Y[ie]=(Y[ie+1]<<1|1)&V,O&&(Y[ie]|=(M[ie+1]|M[ie])<<1|1|M[ie+1]),Y[ie]&k&&(D=Fh(e,{errors:O,currentLocation:le,expectedLocation:y,distance:a,ignoreLocation:p}),D<=b)){if(b=D,S=le,S<=y)break;Z=Math.max(1,2*y-S)}}if(Fh(e,{errors:O+1,currentLocation:y,expectedLocation:y,distance:a,ignoreLocation:p})>b)break;M=Y}const N={isMatch:S>=0,score:Math.max(.001,D)};if(j){const O=dV(E,f);O.length?m&&(N.indices=O):N.isMatch=!1}return N}function hV(n){let e={};for(let r=0,o=n.length;r<o;r+=1){const a=n.charAt(r);e[a]=(e[a]||0)|1<<o-r-1}return e}const Nm=String.prototype.normalize?n=>n.normalize("NFD").replace(/[\u0300-\u036F\u0483-\u0489\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED\u0711\u0730-\u074A\u07A6-\u07B0\u07EB-\u07F3\u07FD\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u082D\u0859-\u085B\u08D3-\u08E1\u08E3-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962\u0963\u0981-\u0983\u09BC\u09BE-\u09C4\u09C7\u09C8\u09CB-\u09CD\u09D7\u09E2\u09E3\u09FE\u0A01-\u0A03\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A70\u0A71\u0A75\u0A81-\u0A83\u0ABC\u0ABE-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AE2\u0AE3\u0AFA-\u0AFF\u0B01-\u0B03\u0B3C\u0B3E-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B56\u0B57\u0B62\u0B63\u0B82\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD7\u0C00-\u0C04\u0C3E-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C62\u0C63\u0C81-\u0C83\u0CBC\u0CBE-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CE2\u0CE3\u0D00-\u0D03\u0D3B\u0D3C\u0D3E-\u0D44\u0D46-\u0D48\u0D4A-\u0D4D\u0D57\u0D62\u0D63\u0D82\u0D83\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DF2\u0DF3\u0E31\u0E34-\u0E3A\u0E47-\u0E4E\u0EB1\u0EB4-\u0EB9\u0EBB\u0EBC\u0EC8-\u0ECD\u0F18\u0F19\u0F35\u0F37\u0F39\u0F3E\u0F3F\u0F71-\u0F84\u0F86\u0F87\u0F8D-\u0F97\u0F99-\u0FBC\u0FC6\u102B-\u103E\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109D\u135D-\u135F\u1712-\u1714\u1732-\u1734\u1752\u1753\u1772\u1773\u17B4-\u17D3\u17DD\u180B-\u180D\u1885\u1886\u18A9\u1920-\u192B\u1930-\u193B\u1A17-\u1A1B\u1A55-\u1A5E\u1A60-\u1A7C\u1A7F\u1AB0-\u1ABE\u1B00-\u1B04\u1B34-\u1B44\u1B6B-\u1B73\u1B80-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BF3\u1C24-\u1C37\u1CD0-\u1CD2\u1CD4-\u1CE8\u1CED\u1CF2-\u1CF4\u1CF7-\u1CF9\u1DC0-\u1DF9\u1DFB-\u1DFF\u20D0-\u20F0\u2CEF-\u2CF1\u2D7F\u2DE0-\u2DFF\u302A-\u302F\u3099\u309A\uA66F-\uA672\uA674-\uA67D\uA69E\uA69F\uA6F0\uA6F1\uA802\uA806\uA80B\uA823-\uA827\uA880\uA881\uA8B4-\uA8C5\uA8E0-\uA8F1\uA8FF\uA926-\uA92D\uA947-\uA953\uA980-\uA983\uA9B3-\uA9C0\uA9E5\uAA29-\uAA36\uAA43\uAA4C\uAA4D\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAEB-\uAAEF\uAAF5\uAAF6\uABE3-\uABEA\uABEC\uABED\uFB1E\uFE00-\uFE0F\uFE20-\uFE2F]/g,""):n=>n;class Z5{constructor(e,{location:r=_e.location,threshold:o=_e.threshold,distance:a=_e.distance,includeMatches:l=_e.includeMatches,findAllMatches:u=_e.findAllMatches,minMatchCharLength:f=_e.minMatchCharLength,isCaseSensitive:m=_e.isCaseSensitive,ignoreDiacritics:p=_e.ignoreDiacritics,ignoreLocation:g=_e.ignoreLocation}={}){if(this.options={location:r,threshold:o,distance:a,includeMatches:l,findAllMatches:u,minMatchCharLength:f,isCaseSensitive:m,ignoreDiacritics:p,ignoreLocation:g},e=m?e:e.toLowerCase(),e=p?Nm(e):e,this.pattern=e,this.chunks=[],!this.pattern.length)return;const v=(b,S)=>{this.chunks.push({pattern:b,alphabet:hV(b),startIndex:S})},y=this.pattern.length;if(y>fs){let b=0;const S=y%fs,j=y-S;for(;b<j;)v(this.pattern.substr(b,fs),b),b+=fs;if(S){const E=y-fs;v(this.pattern.substr(E),E)}}else v(this.pattern,0)}searchIn(e){const{isCaseSensitive:r,ignoreDiacritics:o,includeMatches:a}=this.options;if(e=r?e:e.toLowerCase(),e=o?Nm(e):e,this.pattern===e){let j={isMatch:!0,score:0};return a&&(j.indices=[[0,e.length-1]]),j}const{location:l,distance:u,threshold:f,findAllMatches:m,minMatchCharLength:p,ignoreLocation:g}=this.options;let v=[],y=0,b=!1;this.chunks.forEach(({pattern:j,alphabet:E,startIndex:C})=>{const{isMatch:M,score:D,indices:R}=fV(e,j,E,{location:l+C,distance:u,threshold:f,findAllMatches:m,minMatchCharLength:p,includeMatches:a,ignoreLocation:g});M&&(b=!0),y+=D,M&&R&&(v=[...v,...R])});let S={isMatch:b,score:b?y/this.chunks.length:1};return b&&a&&(S.indices=v),S}}class Na{constructor(e){this.pattern=e}static isMultiMatch(e){return sA(e,this.multiRegex)}static isSingleMatch(e){return sA(e,this.singleRegex)}search(){}}function sA(n,e){const r=n.match(e);return r?r[1]:null}class mV extends Na{constructor(e){super(e)}static get type(){return"exact"}static get multiRegex(){return/^="(.*)"$/}static get singleRegex(){return/^=(.*)$/}search(e){const r=e===this.pattern;return{isMatch:r,score:r?0:1,indices:[0,this.pattern.length-1]}}}class pV extends Na{constructor(e){super(e)}static get type(){return"inverse-exact"}static get multiRegex(){return/^!"(.*)"$/}static get singleRegex(){return/^!(.*)$/}search(e){const o=e.indexOf(this.pattern)===-1;return{isMatch:o,score:o?0:1,indices:[0,e.length-1]}}}class gV extends Na{constructor(e){super(e)}static get type(){return"prefix-exact"}static get multiRegex(){return/^\^"(.*)"$/}static get singleRegex(){return/^\^(.*)$/}search(e){const r=e.startsWith(this.pattern);return{isMatch:r,score:r?0:1,indices:[0,this.pattern.length-1]}}}class xV extends Na{constructor(e){super(e)}static get type(){return"inverse-prefix-exact"}static get multiRegex(){return/^!\^"(.*)"$/}static get singleRegex(){return/^!\^(.*)$/}search(e){const r=!e.startsWith(this.pattern);return{isMatch:r,score:r?0:1,indices:[0,e.length-1]}}}class vV extends Na{constructor(e){super(e)}static get type(){return"suffix-exact"}static get multiRegex(){return/^"(.*)"\$$/}static get singleRegex(){return/^(.*)\$$/}search(e){const r=e.endsWith(this.pattern);return{isMatch:r,score:r?0:1,indices:[e.length-this.pattern.length,e.length-1]}}}class yV extends Na{constructor(e){super(e)}static get type(){return"inverse-suffix-exact"}static get multiRegex(){return/^!"(.*)"\$$/}static get singleRegex(){return/^!(.*)\$$/}search(e){const r=!e.endsWith(this.pattern);return{isMatch:r,score:r?0:1,indices:[0,e.length-1]}}}class Q5 extends Na{constructor(e,{location:r=_e.location,threshold:o=_e.threshold,distance:a=_e.distance,includeMatches:l=_e.includeMatches,findAllMatches:u=_e.findAllMatches,minMatchCharLength:f=_e.minMatchCharLength,isCaseSensitive:m=_e.isCaseSensitive,ignoreDiacritics:p=_e.ignoreDiacritics,ignoreLocation:g=_e.ignoreLocation}={}){super(e),this._bitapSearch=new Z5(e,{location:r,threshold:o,distance:a,includeMatches:l,findAllMatches:u,minMatchCharLength:f,isCaseSensitive:m,ignoreDiacritics:p,ignoreLocation:g})}static get type(){return"fuzzy"}static get multiRegex(){return/^"(.*)"$/}static get singleRegex(){return/^(.*)$/}search(e){return this._bitapSearch.searchIn(e)}}class J5 extends Na{constructor(e){super(e)}static get type(){return"include"}static get multiRegex(){return/^'"(.*)"$/}static get singleRegex(){return/^'(.*)$/}search(e){let r=0,o;const a=[],l=this.pattern.length;for(;(o=e.indexOf(this.pattern,r))>-1;)r=o+l,a.push([o,r-1]);const u=!!a.length;return{isMatch:u,score:u?0:1,indices:a}}}const Yv=[mV,J5,gV,xV,yV,vV,pV,Q5],lA=Yv.length,bV=/ +(?=(?:[^\"]*\"[^\"]*\")*[^\"]*$)/,wV="|";function _V(n,e={}){return n.split(wV).map(r=>{let o=r.trim().split(bV).filter(l=>l&&!!l.trim()),a=[];for(let l=0,u=o.length;l<u;l+=1){const f=o[l];let m=!1,p=-1;for(;!m&&++p<lA;){const g=Yv[p];let v=g.isMultiMatch(f);v&&(a.push(new g(v,e)),m=!0)}if(!m)for(p=-1;++p<lA;){const g=Yv[p];let v=g.isSingleMatch(f);if(v){a.push(new g(v,e));break}}}return a})}const SV=new Set([Q5.type,J5.type]);class jV{constructor(e,{isCaseSensitive:r=_e.isCaseSensitive,ignoreDiacritics:o=_e.ignoreDiacritics,includeMatches:a=_e.includeMatches,minMatchCharLength:l=_e.minMatchCharLength,ignoreLocation:u=_e.ignoreLocation,findAllMatches:f=_e.findAllMatches,location:m=_e.location,threshold:p=_e.threshold,distance:g=_e.distance}={}){this.query=null,this.options={isCaseSensitive:r,ignoreDiacritics:o,includeMatches:a,minMatchCharLength:l,findAllMatches:f,ignoreLocation:u,location:m,threshold:p,distance:g},e=r?e:e.toLowerCase(),e=o?Nm(e):e,this.pattern=e,this.query=_V(this.pattern,this.options)}static condition(e,r){return r.useExtendedSearch}searchIn(e){const r=this.query;if(!r)return{isMatch:!1,score:1};const{includeMatches:o,isCaseSensitive:a,ignoreDiacritics:l}=this.options;e=a?e:e.toLowerCase(),e=l?Nm(e):e;let u=0,f=[],m=0;for(let p=0,g=r.length;p<g;p+=1){const v=r[p];f.length=0,u=0;for(let y=0,b=v.length;y<b;y+=1){const S=v[y],{isMatch:j,indices:E,score:C}=S.search(e);if(j){if(u+=1,m+=C,o){const M=S.constructor.type;SV.has(M)?f=[...f,...E]:f.push(E)}}else{m=0,u=0,f.length=0;break}}if(u){let y={isMatch:!0,score:m/u};return o&&(y.indices=f),y}}return{isMatch:!1,score:1}}}const Gv=[];function AV(...n){Gv.push(...n)}function Iv(n,e){for(let r=0,o=Gv.length;r<o;r+=1){let a=Gv[r];if(a.condition(n,e))return new a(n,e)}return new Z5(n,e)}const Lm={AND:"$and",OR:"$or"},qv={PATH:"$path",PATTERN:"$val"},Xv=n=>!!(n[Lm.AND]||n[Lm.OR]),TV=n=>!!n[qv.PATH],EV=n=>!$o(n)&&q5(n)&&!Xv(n),cA=n=>({[Lm.AND]:Object.keys(n).map(e=>({[e]:n[e]}))});function eM(n,e,{auto:r=!0}={}){const o=a=>{let l=Object.keys(a);const u=TV(a);if(!u&&l.length>1&&!Xv(a))return o(cA(a));if(EV(a)){const m=u?a[qv.PATH]:l[0],p=u?a[qv.PATTERN]:a[m];if(!$r(p))throw new Error(Q9(m));const g={keyId:Hv(m),pattern:p};return r&&(g.searcher=Iv(p,e)),g}let f={children:[],operator:l[0]};return l.forEach(m=>{const p=a[m];$o(p)&&p.forEach(g=>{f.children.push(o(g))})}),f};return Xv(n)||(n=cA(n)),o(n)}function CV(n,{ignoreFieldNorm:e=_e.ignoreFieldNorm}){n.forEach(r=>{let o=1;r.matches.forEach(({key:a,norm:l,score:u})=>{const f=a?a.weight:null;o*=Math.pow(u===0&&f?Number.EPSILON:u,(f||1)*(e?1:l))}),r.score=o})}function MV(n,e){const r=n.matches;e.matches=[],Mi(r)&&r.forEach(o=>{if(!Mi(o.indices)||!o.indices.length)return;const{indices:a,value:l}=o;let u={indices:a,value:l};o.key&&(u.key=o.key.src),o.idx>-1&&(u.refIndex=o.idx),e.matches.push(u)})}function DV(n,e){e.score=n.score}function kV(n,e,{includeMatches:r=_e.includeMatches,includeScore:o=_e.includeScore}={}){const a=[];return r&&a.push(MV),o&&a.push(DV),n.map(l=>{const{idx:u}=l,f={item:e[u],refIndex:u};return a.length&&a.forEach(m=>{m(l,f)}),f})}class pc{constructor(e,r={},o){this.options={..._e,...r},this.options.useExtendedSearch,this._keyStore=new nV(this.options.keys),this.setCollection(e,o)}setCollection(e,r){if(this._docs=e,r&&!(r instanceof p1))throw new Error(Z9);this._myIndex=r||K5(this.options.keys,this._docs,{getFn:this.options.getFn,fieldNormWeight:this.options.fieldNormWeight})}add(e){Mi(e)&&(this._docs.push(e),this._myIndex.add(e))}remove(e=()=>!1){const r=[];for(let o=0,a=this._docs.length;o<a;o+=1){const l=this._docs[o];e(l,o)&&(this.removeAt(o),o-=1,a-=1,r.push(l))}return r}removeAt(e){this._docs.splice(e,1),this._myIndex.removeAt(e)}getIndex(){return this._myIndex}search(e,{limit:r=-1}={}){const{includeMatches:o,includeScore:a,shouldSort:l,sortFn:u,ignoreFieldNorm:f}=this.options;let m=$r(e)?$r(this._docs[0])?this._searchStringList(e):this._searchObjectList(e):this._searchLogical(e);return CV(m,{ignoreFieldNorm:f}),l&&m.sort(u),I5(r)&&r>-1&&(m=m.slice(0,r)),kV(m,this._docs,{includeMatches:o,includeScore:a})}_searchStringList(e){const r=Iv(e,this.options),{records:o}=this._myIndex,a=[];return o.forEach(({v:l,i:u,n:f})=>{if(!Mi(l))return;const{isMatch:m,score:p,indices:g}=r.searchIn(l);m&&a.push({item:l,idx:u,matches:[{score:p,value:l,norm:f,indices:g}]})}),a}_searchLogical(e){const r=eM(e,this.options),o=(f,m,p)=>{if(!f.children){const{keyId:v,searcher:y}=f,b=this._findMatches({key:this._keyStore.get(v),value:this._myIndex.getValueForItemAtKeyId(m,v),searcher:y});return b&&b.length?[{idx:p,item:m,matches:b}]:[]}const g=[];for(let v=0,y=f.children.length;v<y;v+=1){const b=f.children[v],S=o(b,m,p);if(S.length)g.push(...S);else if(f.operator===Lm.AND)return[]}return g},a=this._myIndex.records,l={},u=[];return a.forEach(({$:f,i:m})=>{if(Mi(f)){let p=o(r,f,m);p.length&&(l[m]||(l[m]={idx:m,item:f,matches:[]},u.push(l[m])),p.forEach(({matches:g})=>{l[m].matches.push(...g)}))}}),u}_searchObjectList(e){const r=Iv(e,this.options),{keys:o,records:a}=this._myIndex,l=[];return a.forEach(({$:u,i:f})=>{if(!Mi(u))return;let m=[];o.forEach((p,g)=>{m.push(...this._findMatches({key:p,value:u[g],searcher:r}))}),m.length&&l.push({idx:f,item:u,matches:m})}),l}_findMatches({key:e,value:r,searcher:o}){if(!Mi(r))return[];let a=[];if($o(r))r.forEach(({v:l,i:u,n:f})=>{if(!Mi(l))return;const{isMatch:m,score:p,indices:g}=o.searchIn(l);m&&a.push({score:p,key:e,value:l,idx:u,norm:f,indices:g})});else{const{v:l,n:u}=r,{isMatch:f,score:m,indices:p}=o.searchIn(l);f&&a.push({score:m,key:e,value:l,norm:u,indices:p})}return a}}pc.version="7.1.0";pc.createIndex=K5;pc.parseIndex=uV;pc.config=_e;pc.parseQuery=eM;AV(jV);const tM="#002147",RV="#E7F1FA",zV=w.div`
  background-color: ${RV};
  min-height: 100vh;
  padding: 4rem 10vw 5rem;

  @media (max-width: 768px) {
    padding: 2.5rem 6vw 3.5rem;
  }
`,OV=w.h1`
  font-family: var(--andover-font-serif);
  font-size: clamp(2.3rem, 4vw, 3rem);
  color: ${tM};
  text-align: center;
  margin-bottom: 2.5rem;
`,NV=w.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.8rem;
`,LV=w(Rt)`
  background: #ffffff;
  border-radius: 18px;
  padding: 1.5rem;
  box-shadow: 0 12px 28px rgba(0, 33, 71, 0.12);
  text-decoration: none;
  color: inherit;
  display: grid;
  gap: 0.65rem;
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 20px 32px rgba(0, 33, 71, 0.18);
  }
`,UV=w.h2`
  margin: 0;
  font-size: 1.25rem;
  color: ${tM};
`,BV=w.span`
  font-size: 0.85rem;
  color: rgba(0, 33, 71, 0.65);
  text-transform: uppercase;
  letter-spacing: 0.08em;
`,$V=w.p`
  margin: 0;
  font-size: 0.95rem;
  line-height: 1.5;
  color: rgba(0, 33, 71, 0.78);
`,uA=w.div`
  background: #ffffff;
  border-radius: 18px;
  padding: 2rem 2.5rem;
  max-width: 540px;
  margin: 0 auto;
  text-align: center;
  box-shadow: 0 18px 36px rgba(0, 33, 71, 0.12);
  color: rgba(0, 33, 71, 0.75);
`,PV=w.div`
  margin-top: 1rem;
  font-size: 0.92rem;
  color: rgba(0, 33, 71, 0.65);
`,VV=()=>{const{search:n}=Po();return fn.useMemo(()=>new URLSearchParams(n),[n])},dA=(n="",e="",r=[])=>{if(!n||!e)return n.slice(0,180);const o=r.find(g=>g.key==="summary"||g.key==="content");if(o&&Array.isArray(o.indices)&&o.indices.length>0){const[g,v]=o.indices[0],y=Math.max(0,g-60),b=Math.min(n.length,v+1+80);let S=n.slice(y,b).trim();return y>0&&(S=`…${S}`),b<n.length&&(S=`${S}…`),S}const a=n.toLowerCase(),l=e.toLowerCase(),u=a.indexOf(l);if(u===-1)return n.length>200?`${n.slice(0,197).trim()}…`:n;const f=Math.max(0,u-60),m=Math.min(n.length,u+e.length+80);let p=n.slice(f,m).trim();return f>0&&(p=`…${p}`),m<n.length&&(p=`${p}…`),p},FV=()=>{const e=VV().get("q"),r=e?e.trim():"",o=r.length>=1,a=fn.useMemo(()=>v$(),[]),l=fn.useMemo(()=>new pc(a,{includeScore:!0,includeMatches:!0,shouldSort:!0,ignoreLocation:!0,threshold:.38,distance:90,minMatchCharLength:1,fieldNormWeight:.8,keys:[{name:"title",weight:.45},{name:"summary",weight:.3},{name:"content",weight:.2},{name:"keywords",weight:.05}]}),[a]),u=fn.useMemo(()=>{if(!o)return[];const g=r.toLowerCase();return l.search(g,{limit:50}).filter(y=>(y.score??1)<=.75).map(y=>({...y.item,score:y.score??.75,snippet:dA(y.item.summary||y.item.content,g,y.matches||[])}))},[l,o,r]),f=fn.useMemo(()=>{if(!o)return[];const v=r.toLowerCase().split(/\s+/).filter(Boolean);return v.length===0?[]:a.filter(y=>{const b=`${y.title} ${y.summary||""} ${y.content||""}`.toLowerCase();return v.every(S=>b.includes(S)?!0:(y.keywords||[]).some(j=>j.includes(S)))}).map((y,b)=>({...y,score:.95+b/100,snippet:dA(y.summary||y.content,r)}))},[a,o,r]),m=fn.useMemo(()=>{if(!o)return[];const g=new Map;return u.forEach(v=>{g.set(v.path,v)}),f.forEach(v=>{g.has(v.path)||g.set(v.path,v)}),Array.from(g.values()).sort((v,y)=>(v.score??1)-(y.score??1)).slice(0,32)},[u,f,o]),p=fn.useMemo(()=>{if(m.length||!o)return null;const g=r.split(/\s+/),y=g[g.length-1].toLowerCase(),b=M5.map(j=>j.title).filter(j=>j.toLowerCase().includes(y)).slice(0,1);if(b.length>0)return`Did you mean "${b[0]}"?`;const S=a.find(j=>j.title.toLowerCase().includes(y));return S?`Did you mean "${S.title}"?`:null},[m.length,o,r,a]);return d.jsxs(zV,{children:[d.jsx(OV,{children:o?`Search Results for "${r}"`:"Search the DMUN Foundation"}),!o&&d.jsx(uA,{children:"Enter a search term to explore pages, leadership resources, programs, and newsroom articles."}),o&&m.length===0&&d.jsxs(uA,{children:[d.jsx("div",{children:"No results matched your query."}),d.jsx(PV,{children:p||"Try different keywords, partial phrases, or check for spelling variations."})]}),o&&m.length>0&&d.jsx(NV,{children:m.map(g=>{const v=g.type==="article"?"Article":g.type==="section"?"Section":g.type==="resource"?"Resource":"Page",y=g.snippet||g.summary||g.content;return d.jsxs(LV,{to:g.path,children:[d.jsx(UV,{children:g.title}),d.jsx(BV,{children:`${v} • ${g.path}`}),y&&d.jsx($V,{children:y})]},g.path)})})]})},HV=HR`
  body, h1, h2, h3, h4, h5, h6, p, a, span, div, li, label, input, th, td {
    /* color: #002147; */ /* Removed this line */
  }
  body {
    font-family: 'Georgia', 'Times New Roman', Times, serif;
    background: #e6f0fa;
    margin: 0;
    padding: 0;
  }
`;function YV(){const[n,e]=B.useState(!1),{personaKey:r}=Gm();return d.jsxs(Ok,{children:[d.jsx(HV,{}),!n&&d.jsx(JR,{onMenuClick:()=>e(!0)}),d.jsx(F4,{}),d.jsx(z4,{open:n,onClose:()=>e(!1)}),d.jsx("main",{className:"main-content","data-persona":r,children:d.jsxs(uk,{children:[d.jsx(Ut,{path:"/",element:d.jsx(hU,{})}),d.jsx(Ut,{path:"/about",element:d.jsx(NU,{})}),d.jsx(Ut,{path:"/advocacy",element:d.jsx(ZU,{})}),d.jsx(Ut,{path:"/programs",element:d.jsx(dB,{})}),d.jsx(Ut,{path:"/research",element:d.jsx(TB,{})}),d.jsx(Ut,{path:"/Publications",element:d.jsx(a9,{})}),d.jsx(Ut,{path:"/Membership",element:d.jsx(OP,{menuOpen:n})}),d.jsx(Ut,{path:"/integrity",element:d.jsx(BB,{})}),d.jsx(Ut,{path:"/mandate",element:d.jsx(QB,{})}),d.jsx(Ut,{path:"/take-action",element:d.jsx(f$,{})}),d.jsx(Ut,{path:"/newsroom",element:d.jsx(M$,{})}),d.jsx(Ut,{path:"/newsroom/:id",element:d.jsx(N$,{})}),d.jsx(Ut,{path:"/search",element:d.jsx(FV,{})}),d.jsx(Ut,{path:"/donate",element:d.jsx(I$,{})}),d.jsx(Ut,{path:"/donor-relations",element:d.jsx(dP,{})}),d.jsx(Ut,{path:"/volunteer",element:d.jsx(CP,{})}),d.jsx(Ut,{path:"/test",element:d.jsx(MP,{})}),d.jsx(Ut,{path:"/partner",element:d.jsx(qP,{})}),d.jsx(Ut,{path:"/executives-login",element:d.jsx(D9,{})}),d.jsx(Ut,{path:"/executive-leadership",element:d.jsx(I9,{})})]})}),d.jsx(g4,{}),d.jsx(ez,{})]})}v3.createRoot(document.getElementById("root")).render(d.jsx(B.StrictMode,{children:d.jsx(B4,{children:d.jsx(YV,{})})}));
