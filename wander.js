"use strict";(()=>{var Fm=Object.create;var Eu=Object.defineProperty;var Um=Object.getOwnPropertyDescriptor;var Bm=Object.getOwnPropertyNames;var Nm=Object.getPrototypeOf,Om=Object.prototype.hasOwnProperty;var km=(i,t,e)=>t in i?Eu(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var zm=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var Vm=(i,t,e,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Bm(t))!Om.call(i,s)&&s!==e&&Eu(i,s,{get:()=>t[s],enumerable:!(r=Um(t,s))||r.enumerable});return i};var Hm=(i,t,e)=>(e=i!=null?Fm(Nm(i)):{},Vm(t||!i||!i.__esModule?Eu(e,"default",{value:i,enumerable:!0}):e,i));var fn=(i,t,e)=>km(i,typeof t!="symbol"?t+"":t,e);var Ap=zm((Jl,Tp)=>{(function(i,t){typeof Jl=="object"&&typeof Tp<"u"?t(Jl):typeof define=="function"&&define.amd?define(["exports"],t):(i=typeof globalThis<"u"?globalThis:i||self,t(i.leaflet={}))})(Jl,(function(i){"use strict";var t="1.9.4";function e(n){var o,l,h,_;for(l=1,h=arguments.length;l<h;l++){_=arguments[l];for(o in _)n[o]=_[o]}return n}var r=Object.create||(function(){function n(){}return function(o){return n.prototype=o,new n}})();function s(n,o){var l=Array.prototype.slice;if(n.bind)return n.bind.apply(n,l.call(arguments,1));var h=l.call(arguments,2);return function(){return n.apply(o,h.length?h.concat(l.call(arguments)):arguments)}}var a=0;function u(n){return"_leaflet_id"in n||(n._leaflet_id=++a),n._leaflet_id}function c(n,o,l){var h,_,b,B;return B=function(){h=!1,_&&(b.apply(l,_),_=!1)},b=function(){h?_=arguments:(n.apply(l,arguments),setTimeout(B,o),h=!0)},b}function d(n,o,l){var h=o[1],_=o[0],b=h-_;return n===h&&l?n:((n-_)%b+b)%b+_}function f(){return!1}function p(n,o){if(o===!1)return n;var l=Math.pow(10,o===void 0?6:o);return Math.round(n*l)/l}function x(n){return n.trim?n.trim():n.replace(/^\s+|\s+$/g,"")}function m(n){return x(n).split(/\s+/)}function v(n,o){Object.prototype.hasOwnProperty.call(n,"options")||(n.options=n.options?r(n.options):{});for(var l in o)n.options[l]=o[l];return n.options}function M(n,o,l){var h=[];for(var _ in n)h.push(encodeURIComponent(l?_.toUpperCase():_)+"="+encodeURIComponent(n[_]));return(!o||o.indexOf("?")===-1?"?":"&")+h.join("&")}var T=/\{ *([\w_ -]+) *\}/g;function y(n,o){return n.replace(T,function(l,h){var _=o[h];if(_===void 0)throw new Error("No value provided for variable "+l);return typeof _=="function"&&(_=_(o)),_})}var g=Array.isArray||function(n){return Object.prototype.toString.call(n)==="[object Array]"};function R(n,o){for(var l=0;l<n.length;l++)if(n[l]===o)return l;return-1}var A="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";function S(n){return window["webkit"+n]||window["moz"+n]||window["ms"+n]}var F=0;function D(n){var o=+new Date,l=Math.max(0,16-(o-F));return F=o+l,window.setTimeout(n,l)}var U=window.requestAnimationFrame||S("RequestAnimationFrame")||D,k=window.cancelAnimationFrame||S("CancelAnimationFrame")||S("CancelRequestAnimationFrame")||function(n){window.clearTimeout(n)};function C(n,o,l){if(l&&U===D)n.call(o);else return U.call(window,s(n,o))}function E(n){n&&k.call(window,n)}var O={__proto__:null,extend:e,create:r,bind:s,get lastId(){return a},stamp:u,throttle:c,wrapNum:d,falseFn:f,formatNum:p,trim:x,splitWords:m,setOptions:v,getParamString:M,template:y,isArray:g,indexOf:R,emptyImageUrl:A,requestFn:U,cancelFn:k,requestAnimFrame:C,cancelAnimFrame:E};function G(){}G.extend=function(n){var o=function(){v(this),this.initialize&&this.initialize.apply(this,arguments),this.callInitHooks()},l=o.__super__=this.prototype,h=r(l);h.constructor=o,o.prototype=h;for(var _ in this)Object.prototype.hasOwnProperty.call(this,_)&&_!=="prototype"&&_!=="__super__"&&(o[_]=this[_]);return n.statics&&e(o,n.statics),n.includes&&(Q(n.includes),e.apply(null,[h].concat(n.includes))),e(h,n),delete h.statics,delete h.includes,h.options&&(h.options=l.options?r(l.options):{},e(h.options,n.options)),h._initHooks=[],h.callInitHooks=function(){if(!this._initHooksCalled){l.callInitHooks&&l.callInitHooks.call(this),this._initHooksCalled=!0;for(var b=0,B=h._initHooks.length;b<B;b++)h._initHooks[b].call(this)}},o},G.include=function(n){var o=this.prototype.options;return e(this.prototype,n),n.options&&(this.prototype.options=o,this.mergeOptions(n.options)),this},G.mergeOptions=function(n){return e(this.prototype.options,n),this},G.addInitHook=function(n){var o=Array.prototype.slice.call(arguments,1),l=typeof n=="function"?n:function(){this[n].apply(this,o)};return this.prototype._initHooks=this.prototype._initHooks||[],this.prototype._initHooks.push(l),this};function Q(n){if(!(typeof L>"u"||!L||!L.Mixin)){n=g(n)?n:[n];for(var o=0;o<n.length;o++)n[o]===L.Mixin.Events&&console.warn("Deprecated include of L.Mixin.Events: this property will be removed in future releases, please inherit from L.Evented instead.",new Error().stack)}}var tt={on:function(n,o,l){if(typeof n=="object")for(var h in n)this._on(h,n[h],o);else{n=m(n);for(var _=0,b=n.length;_<b;_++)this._on(n[_],o,l)}return this},off:function(n,o,l){if(!arguments.length)delete this._events;else if(typeof n=="object")for(var h in n)this._off(h,n[h],o);else{n=m(n);for(var _=arguments.length===1,b=0,B=n.length;b<B;b++)_?this._off(n[b]):this._off(n[b],o,l)}return this},_on:function(n,o,l,h){if(typeof o!="function"){console.warn("wrong listener type: "+typeof o);return}if(this._listens(n,o,l)===!1){l===this&&(l=void 0);var _={fn:o,ctx:l};h&&(_.once=!0),this._events=this._events||{},this._events[n]=this._events[n]||[],this._events[n].push(_)}},_off:function(n,o,l){var h,_,b;if(this._events&&(h=this._events[n],!!h)){if(arguments.length===1){if(this._firingCount)for(_=0,b=h.length;_<b;_++)h[_].fn=f;delete this._events[n];return}if(typeof o!="function"){console.warn("wrong listener type: "+typeof o);return}var B=this._listens(n,o,l);if(B!==!1){var Z=h[B];this._firingCount&&(Z.fn=f,this._events[n]=h=h.slice()),h.splice(B,1)}}},fire:function(n,o,l){if(!this.listens(n,l))return this;var h=e({},o,{type:n,target:this,sourceTarget:o&&o.sourceTarget||this});if(this._events){var _=this._events[n];if(_){this._firingCount=this._firingCount+1||1;for(var b=0,B=_.length;b<B;b++){var Z=_[b],K=Z.fn;Z.once&&this.off(n,K,Z.ctx),K.call(Z.ctx||this,h)}this._firingCount--}}return l&&this._propagateEvent(h),this},listens:function(n,o,l,h){typeof n!="string"&&console.warn('"string" type argument expected');var _=o;typeof o!="function"&&(h=!!o,_=void 0,l=void 0);var b=this._events&&this._events[n];if(b&&b.length&&this._listens(n,_,l)!==!1)return!0;if(h){for(var B in this._eventParents)if(this._eventParents[B].listens(n,o,l,h))return!0}return!1},_listens:function(n,o,l){if(!this._events)return!1;var h=this._events[n]||[];if(!o)return!!h.length;l===this&&(l=void 0);for(var _=0,b=h.length;_<b;_++)if(h[_].fn===o&&h[_].ctx===l)return _;return!1},once:function(n,o,l){if(typeof n=="object")for(var h in n)this._on(h,n[h],o,!0);else{n=m(n);for(var _=0,b=n.length;_<b;_++)this._on(n[_],o,l,!0)}return this},addEventParent:function(n){return this._eventParents=this._eventParents||{},this._eventParents[u(n)]=n,this},removeEventParent:function(n){return this._eventParents&&delete this._eventParents[u(n)],this},_propagateEvent:function(n){for(var o in this._eventParents)this._eventParents[o].fire(n.type,e({layer:n.target,propagatedFrom:n.target},n),!0)}};tt.addEventListener=tt.on,tt.removeEventListener=tt.clearAllEventListeners=tt.off,tt.addOneTimeEventListener=tt.once,tt.fireEvent=tt.fire,tt.hasEventListeners=tt.listens;var rt=G.extend(tt);function X(n,o,l){this.x=l?Math.round(n):n,this.y=l?Math.round(o):o}var ft=Math.trunc||function(n){return n>0?Math.floor(n):Math.ceil(n)};X.prototype={clone:function(){return new X(this.x,this.y)},add:function(n){return this.clone()._add(V(n))},_add:function(n){return this.x+=n.x,this.y+=n.y,this},subtract:function(n){return this.clone()._subtract(V(n))},_subtract:function(n){return this.x-=n.x,this.y-=n.y,this},divideBy:function(n){return this.clone()._divideBy(n)},_divideBy:function(n){return this.x/=n,this.y/=n,this},multiplyBy:function(n){return this.clone()._multiplyBy(n)},_multiplyBy:function(n){return this.x*=n,this.y*=n,this},scaleBy:function(n){return new X(this.x*n.x,this.y*n.y)},unscaleBy:function(n){return new X(this.x/n.x,this.y/n.y)},round:function(){return this.clone()._round()},_round:function(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},floor:function(){return this.clone()._floor()},_floor:function(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this},ceil:function(){return this.clone()._ceil()},_ceil:function(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this},trunc:function(){return this.clone()._trunc()},_trunc:function(){return this.x=ft(this.x),this.y=ft(this.y),this},distanceTo:function(n){n=V(n);var o=n.x-this.x,l=n.y-this.y;return Math.sqrt(o*o+l*l)},equals:function(n){return n=V(n),n.x===this.x&&n.y===this.y},contains:function(n){return n=V(n),Math.abs(n.x)<=Math.abs(this.x)&&Math.abs(n.y)<=Math.abs(this.y)},toString:function(){return"Point("+p(this.x)+", "+p(this.y)+")"}};function V(n,o,l){return n instanceof X?n:g(n)?new X(n[0],n[1]):n==null?n:typeof n=="object"&&"x"in n&&"y"in n?new X(n.x,n.y):new X(n,o,l)}function ct(n,o){if(n)for(var l=o?[n,o]:n,h=0,_=l.length;h<_;h++)this.extend(l[h])}ct.prototype={extend:function(n){var o,l;if(!n)return this;if(n instanceof X||typeof n[0]=="number"||"x"in n)o=l=V(n);else if(n=vt(n),o=n.min,l=n.max,!o||!l)return this;return!this.min&&!this.max?(this.min=o.clone(),this.max=l.clone()):(this.min.x=Math.min(o.x,this.min.x),this.max.x=Math.max(l.x,this.max.x),this.min.y=Math.min(o.y,this.min.y),this.max.y=Math.max(l.y,this.max.y)),this},getCenter:function(n){return V((this.min.x+this.max.x)/2,(this.min.y+this.max.y)/2,n)},getBottomLeft:function(){return V(this.min.x,this.max.y)},getTopRight:function(){return V(this.max.x,this.min.y)},getTopLeft:function(){return this.min},getBottomRight:function(){return this.max},getSize:function(){return this.max.subtract(this.min)},contains:function(n){var o,l;return typeof n[0]=="number"||n instanceof X?n=V(n):n=vt(n),n instanceof ct?(o=n.min,l=n.max):o=l=n,o.x>=this.min.x&&l.x<=this.max.x&&o.y>=this.min.y&&l.y<=this.max.y},intersects:function(n){n=vt(n);var o=this.min,l=this.max,h=n.min,_=n.max,b=_.x>=o.x&&h.x<=l.x,B=_.y>=o.y&&h.y<=l.y;return b&&B},overlaps:function(n){n=vt(n);var o=this.min,l=this.max,h=n.min,_=n.max,b=_.x>o.x&&h.x<l.x,B=_.y>o.y&&h.y<l.y;return b&&B},isValid:function(){return!!(this.min&&this.max)},pad:function(n){var o=this.min,l=this.max,h=Math.abs(o.x-l.x)*n,_=Math.abs(o.y-l.y)*n;return vt(V(o.x-h,o.y-_),V(l.x+h,l.y+_))},equals:function(n){return n?(n=vt(n),this.min.equals(n.getTopLeft())&&this.max.equals(n.getBottomRight())):!1}};function vt(n,o){return!n||n instanceof ct?n:new ct(n,o)}function Et(n,o){if(n)for(var l=o?[n,o]:n,h=0,_=l.length;h<_;h++)this.extend(l[h])}Et.prototype={extend:function(n){var o=this._southWest,l=this._northEast,h,_;if(n instanceof qt)h=n,_=n;else if(n instanceof Et){if(h=n._southWest,_=n._northEast,!h||!_)return this}else return n?this.extend(It(n)||kt(n)):this;return!o&&!l?(this._southWest=new qt(h.lat,h.lng),this._northEast=new qt(_.lat,_.lng)):(o.lat=Math.min(h.lat,o.lat),o.lng=Math.min(h.lng,o.lng),l.lat=Math.max(_.lat,l.lat),l.lng=Math.max(_.lng,l.lng)),this},pad:function(n){var o=this._southWest,l=this._northEast,h=Math.abs(o.lat-l.lat)*n,_=Math.abs(o.lng-l.lng)*n;return new Et(new qt(o.lat-h,o.lng-_),new qt(l.lat+h,l.lng+_))},getCenter:function(){return new qt((this._southWest.lat+this._northEast.lat)/2,(this._southWest.lng+this._northEast.lng)/2)},getSouthWest:function(){return this._southWest},getNorthEast:function(){return this._northEast},getNorthWest:function(){return new qt(this.getNorth(),this.getWest())},getSouthEast:function(){return new qt(this.getSouth(),this.getEast())},getWest:function(){return this._southWest.lng},getSouth:function(){return this._southWest.lat},getEast:function(){return this._northEast.lng},getNorth:function(){return this._northEast.lat},contains:function(n){typeof n[0]=="number"||n instanceof qt||"lat"in n?n=It(n):n=kt(n);var o=this._southWest,l=this._northEast,h,_;return n instanceof Et?(h=n.getSouthWest(),_=n.getNorthEast()):h=_=n,h.lat>=o.lat&&_.lat<=l.lat&&h.lng>=o.lng&&_.lng<=l.lng},intersects:function(n){n=kt(n);var o=this._southWest,l=this._northEast,h=n.getSouthWest(),_=n.getNorthEast(),b=_.lat>=o.lat&&h.lat<=l.lat,B=_.lng>=o.lng&&h.lng<=l.lng;return b&&B},overlaps:function(n){n=kt(n);var o=this._southWest,l=this._northEast,h=n.getSouthWest(),_=n.getNorthEast(),b=_.lat>o.lat&&h.lat<l.lat,B=_.lng>o.lng&&h.lng<l.lng;return b&&B},toBBoxString:function(){return[this.getWest(),this.getSouth(),this.getEast(),this.getNorth()].join(",")},equals:function(n,o){return n?(n=kt(n),this._southWest.equals(n.getSouthWest(),o)&&this._northEast.equals(n.getNorthEast(),o)):!1},isValid:function(){return!!(this._southWest&&this._northEast)}};function kt(n,o){return n instanceof Et?n:new Et(n,o)}function qt(n,o,l){if(isNaN(n)||isNaN(o))throw new Error("Invalid LatLng object: ("+n+", "+o+")");this.lat=+n,this.lng=+o,l!==void 0&&(this.alt=+l)}qt.prototype={equals:function(n,o){if(!n)return!1;n=It(n);var l=Math.max(Math.abs(this.lat-n.lat),Math.abs(this.lng-n.lng));return l<=(o===void 0?1e-9:o)},toString:function(n){return"LatLng("+p(this.lat,n)+", "+p(this.lng,n)+")"},distanceTo:function(n){return st.distance(this,It(n))},wrap:function(){return st.wrapLatLng(this)},toBounds:function(n){var o=180*n/40075017,l=o/Math.cos(Math.PI/180*this.lat);return kt([this.lat-o,this.lng-l],[this.lat+o,this.lng+l])},clone:function(){return new qt(this.lat,this.lng,this.alt)}};function It(n,o,l){return n instanceof qt?n:g(n)&&typeof n[0]!="object"?n.length===3?new qt(n[0],n[1],n[2]):n.length===2?new qt(n[0],n[1]):null:n==null?n:typeof n=="object"&&"lat"in n?new qt(n.lat,"lng"in n?n.lng:n.lon,n.alt):o===void 0?null:new qt(n,o,l)}var se={latLngToPoint:function(n,o){var l=this.projection.project(n),h=this.scale(o);return this.transformation._transform(l,h)},pointToLatLng:function(n,o){var l=this.scale(o),h=this.transformation.untransform(n,l);return this.projection.unproject(h)},project:function(n){return this.projection.project(n)},unproject:function(n){return this.projection.unproject(n)},scale:function(n){return 256*Math.pow(2,n)},zoom:function(n){return Math.log(n/256)/Math.LN2},getProjectedBounds:function(n){if(this.infinite)return null;var o=this.projection.bounds,l=this.scale(n),h=this.transformation.transform(o.min,l),_=this.transformation.transform(o.max,l);return new ct(h,_)},infinite:!1,wrapLatLng:function(n){var o=this.wrapLng?d(n.lng,this.wrapLng,!0):n.lng,l=this.wrapLat?d(n.lat,this.wrapLat,!0):n.lat,h=n.alt;return new qt(l,o,h)},wrapLatLngBounds:function(n){var o=n.getCenter(),l=this.wrapLatLng(o),h=o.lat-l.lat,_=o.lng-l.lng;if(h===0&&_===0)return n;var b=n.getSouthWest(),B=n.getNorthEast(),Z=new qt(b.lat-h,b.lng-_),K=new qt(B.lat-h,B.lng-_);return new Et(Z,K)}},st=e({},se,{wrapLng:[-180,180],R:6371e3,distance:function(n,o){var l=Math.PI/180,h=n.lat*l,_=o.lat*l,b=Math.sin((o.lat-n.lat)*l/2),B=Math.sin((o.lng-n.lng)*l/2),Z=b*b+Math.cos(h)*Math.cos(_)*B*B,K=2*Math.atan2(Math.sqrt(Z),Math.sqrt(1-Z));return this.R*K}}),lt=6378137,Rt={R:lt,MAX_LATITUDE:85.0511287798,project:function(n){var o=Math.PI/180,l=this.MAX_LATITUDE,h=Math.max(Math.min(l,n.lat),-l),_=Math.sin(h*o);return new X(this.R*n.lng*o,this.R*Math.log((1+_)/(1-_))/2)},unproject:function(n){var o=180/Math.PI;return new qt((2*Math.atan(Math.exp(n.y/this.R))-Math.PI/2)*o,n.x*o/this.R)},bounds:(function(){var n=lt*Math.PI;return new ct([-n,-n],[n,n])})()};function $t(n,o,l,h){if(g(n)){this._a=n[0],this._b=n[1],this._c=n[2],this._d=n[3];return}this._a=n,this._b=o,this._c=l,this._d=h}$t.prototype={transform:function(n,o){return this._transform(n.clone(),o)},_transform:function(n,o){return o=o||1,n.x=o*(this._a*n.x+this._b),n.y=o*(this._c*n.y+this._d),n},untransform:function(n,o){return o=o||1,new X((n.x/o-this._b)/this._a,(n.y/o-this._d)/this._c)}};function Bt(n,o,l,h){return new $t(n,o,l,h)}var ee=e({},st,{code:"EPSG:3857",projection:Rt,transformation:(function(){var n=.5/(Math.PI*Rt.R);return Bt(n,.5,-n,.5)})()}),Be=e({},ee,{code:"EPSG:900913"});function N(n){return document.createElementNS("http://www.w3.org/2000/svg",n)}function ye(n,o){var l="",h,_,b,B,Z,K;for(h=0,b=n.length;h<b;h++){for(Z=n[h],_=0,B=Z.length;_<B;_++)K=Z[_],l+=(_?"L":"M")+K.x+" "+K.y;l+=o?Ht.svg?"z":"x":""}return l||"M0 0"}var Kt=document.documentElement.style,J="ActiveXObject"in window,nt=J&&!document.addEventListener,xt="msLaunchUri"in navigator&&!("documentMode"in document),gt=Ge("webkit"),Dt=Ge("android"),Yt=Ge("android 2")||Ge("android 3"),oe=parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1],10),I=Dt&&Ge("Google")&&oe<537&&!("AudioNode"in window),w=!!window.opera,q=!xt&&Ge("chrome"),it=Ge("gecko")&&!gt&&!w&&!J,at=!q&&Ge("safari"),et=Ge("phantom"),zt="OTransition"in Kt,_t=navigator.platform.indexOf("Win")===0,wt=J&&"transition"in Kt,bt="WebKitCSSMatrix"in window&&"m11"in new window.WebKitCSSMatrix&&!Yt,ht="MozPerspective"in Kt,Tt=!window.L_DISABLE_3D&&(wt||bt||ht)&&!zt&&!et,Xt=typeof orientation<"u"||Ge("mobile"),Nt=Xt&&gt,Mt=Xt&&bt,re=!window.PointerEvent&&window.MSPointerEvent,z=!!(window.PointerEvent||re),mt="ontouchstart"in window||!!window.TouchEvent,yt=!window.L_NO_TOUCH&&(mt||z),Ft=Xt&&w,dt=Xt&&it,ot=(window.devicePixelRatio||window.screen.deviceXDPI/window.screen.logicalXDPI)>1,Vt=(function(){var n=!1;try{var o=Object.defineProperty({},"passive",{get:function(){n=!0}});window.addEventListener("testPassiveEventSupport",f,o),window.removeEventListener("testPassiveEventSupport",f,o)}catch{}return n})(),ie=(function(){return!!document.createElement("canvas").getContext})(),Me=!!(document.createElementNS&&N("svg").createSVGRect),_e=!!Me&&(function(){var n=document.createElement("div");return n.innerHTML="<svg/>",(n.firstChild&&n.firstChild.namespaceURI)==="http://www.w3.org/2000/svg"})(),Pn=!Me&&(function(){try{var n=document.createElement("div");n.innerHTML='<v:shape adj="1"/>';var o=n.firstChild;return o.style.behavior="url(#default#VML)",o&&typeof o.adj=="object"}catch{return!1}})(),Mn=navigator.platform.indexOf("Mac")===0,Lo=navigator.platform.indexOf("Linux")===0;function Ge(n){return navigator.userAgent.toLowerCase().indexOf(n)>=0}var Ht={ie:J,ielt9:nt,edge:xt,webkit:gt,android:Dt,android23:Yt,androidStock:I,opera:w,chrome:q,gecko:it,safari:at,phantom:et,opera12:zt,win:_t,ie3d:wt,webkit3d:bt,gecko3d:ht,any3d:Tt,mobile:Xt,mobileWebkit:Nt,mobileWebkit3d:Mt,msPointer:re,pointer:z,touch:yt,touchNative:mt,mobileOpera:Ft,mobileGecko:dt,retina:ot,passiveEvents:Vt,canvas:ie,svg:Me,vml:Pn,inlineSvg:_e,mac:Mn,linux:Lo},hs=Ht.msPointer?"MSPointerDown":"pointerdown",ds=Ht.msPointer?"MSPointerMove":"pointermove",qi=Ht.msPointer?"MSPointerUp":"pointerup",ps=Ht.msPointer?"MSPointerCancel":"pointercancel",Si={touchstart:hs,touchmove:ds,touchend:qi,touchcancel:ps},ms={touchstart:$,touchmove:H,touchend:H,touchcancel:H},ei={},Io=!1;function nu(n,o,l){return o==="touchstart"&&P(),ms[o]?(l=ms[o].bind(this,l),n.addEventListener(Si[o],l,!1),l):(console.warn("wrong event specified:",o),f)}function iu(n,o,l){if(!Si[o]){console.warn("wrong event specified:",o);return}n.removeEventListener(Si[o],l,!1)}function ru(n){ei[n.pointerId]=n}function su(n){ei[n.pointerId]&&(ei[n.pointerId]=n)}function Do(n){delete ei[n.pointerId]}function P(){Io||(document.addEventListener(hs,ru,!0),document.addEventListener(ds,su,!0),document.addEventListener(qi,Do,!0),document.addEventListener(ps,Do,!0),Io=!0)}function H(n,o){if(o.pointerType!==(o.MSPOINTER_TYPE_MOUSE||"mouse")){o.touches=[];for(var l in ei)o.touches.push(ei[l]);o.changedTouches=[o],n(o)}}function $(n,o){o.MSPOINTER_TYPE_TOUCH&&o.pointerType===o.MSPOINTER_TYPE_TOUCH&&Je(o),H(n,o)}function j(n){var o={},l,h;for(h in n)l=n[h],o[h]=l&&l.bind?l.bind(n):l;return n=o,o.type="dblclick",o.detail=2,o.isTrusted=!1,o._simulated=!0,o}var W=200;function pt(n,o){n.addEventListener("dblclick",o);var l=0,h;function _(b){if(b.detail!==1){h=b.detail;return}if(!(b.pointerType==="mouse"||b.sourceCapabilities&&!b.sourceCapabilities.firesTouchEvents)){var B=Ef(b);if(!(B.some(function(K){return K instanceof HTMLLabelElement&&K.attributes.for})&&!B.some(function(K){return K instanceof HTMLInputElement||K instanceof HTMLSelectElement}))){var Z=Date.now();Z-l<=W?(h++,h===2&&o(j(b))):h=1,l=Z}}}return n.addEventListener("click",_),{dblclick:o,simDblclick:_}}function At(n,o){n.removeEventListener("dblclick",o.dblclick),n.removeEventListener("click",o.simDblclick)}var Ut=we(["transform","webkitTransform","OTransform","MozTransform","msTransform"]),Ct=we(["webkitTransition","transition","OTransition","MozTransition","msTransition"]),jt=Ct==="webkitTransition"||Ct==="OTransition"?Ct+"End":"transitionend";function te(n){return typeof n=="string"?document.getElementById(n):n}function Gt(n,o){var l=n.style[o]||n.currentStyle&&n.currentStyle[o];if((!l||l==="auto")&&document.defaultView){var h=document.defaultView.getComputedStyle(n,null);l=h?h[o]:null}return l==="auto"?null:l}function Lt(n,o,l){var h=document.createElement(n);return h.className=o||"",l&&l.appendChild(h),h}function Qt(n){var o=n.parentNode;o&&o.removeChild(n)}function Te(n){for(;n.firstChild;)n.removeChild(n.firstChild)}function ve(n){var o=n.parentNode;o&&o.lastChild!==n&&o.appendChild(n)}function pe(n){var o=n.parentNode;o&&o.firstChild!==n&&o.insertBefore(n,o.firstChild)}function Zt(n,o){if(n.classList!==void 0)return n.classList.contains(o);var l=Rn(n);return l.length>0&&new RegExp("(^|\\s)"+o+"(\\s|$)").test(l)}function Ot(n,o){if(n.classList!==void 0)for(var l=m(o),h=0,_=l.length;h<_;h++)n.classList.add(l[h]);else if(!Zt(n,o)){var b=Rn(n);Ye(n,(b?b+" ":"")+o)}}function Jt(n,o){n.classList!==void 0?n.classList.remove(o):Ye(n,x((" "+Rn(n)+" ").replace(" "+o+" "," ")))}function Ye(n,o){n.className.baseVal===void 0?n.className=o:n.className.baseVal=o}function Rn(n){return n.correspondingElement&&(n=n.correspondingElement),n.className.baseVal===void 0?n.className:n.className.baseVal}function Ae(n,o){"opacity"in n.style?n.style.opacity=o:"filter"in n.style&&Xi(n,o)}function Xi(n,o){var l=!1,h="DXImageTransform.Microsoft.Alpha";try{l=n.filters.item(h)}catch{if(o===1)return}o=Math.round(o*100),l?(l.Enabled=o!==100,l.Opacity=o):n.style.filter+=" progid:"+h+"(opacity="+o+")"}function we(n){for(var o=document.documentElement.style,l=0;l<n.length;l++)if(n[l]in o)return n[l];return!1}function Ne(n,o,l){var h=o||new X(0,0);n.style[Ut]=(Ht.ie3d?"translate("+h.x+"px,"+h.y+"px)":"translate3d("+h.x+"px,"+h.y+"px,0)")+(l?" scale("+l+")":"")}function ge(n,o){n._leaflet_pos=o,Ht.any3d?Ne(n,o):(n.style.left=o.x+"px",n.style.top=o.y+"px")}function Pe(n){return n._leaflet_pos||new X(0,0)}var Oe,ni,Ln;if("onselectstart"in document)Oe=function(){ae(window,"selectstart",Je)},ni=function(){Ee(window,"selectstart",Je)};else{var gs=we(["userSelect","WebkitUserSelect","OUserSelect","MozUserSelect","msUserSelect"]);Oe=function(){if(gs){var n=document.documentElement.style;Ln=n[gs],n[gs]="none"}},ni=function(){gs&&(document.documentElement.style[gs]=Ln,Ln=void 0)}}function ou(){ae(window,"dragstart",Je)}function au(){Ee(window,"dragstart",Je)}var Fo,lu;function uu(n){for(;n.tabIndex===-1;)n=n.parentNode;n.style&&(Uo(),Fo=n,lu=n.style.outlineStyle,n.style.outlineStyle="none",ae(window,"keydown",Uo))}function Uo(){Fo&&(Fo.style.outlineStyle=lu,Fo=void 0,lu=void 0,Ee(window,"keydown",Uo))}function Tf(n){do n=n.parentNode;while((!n.offsetWidth||!n.offsetHeight)&&n!==document.body);return n}function cu(n){var o=n.getBoundingClientRect();return{x:o.width/n.offsetWidth||1,y:o.height/n.offsetHeight||1,boundingClientRect:o}}var zp={__proto__:null,TRANSFORM:Ut,TRANSITION:Ct,TRANSITION_END:jt,get:te,getStyle:Gt,create:Lt,remove:Qt,empty:Te,toFront:ve,toBack:pe,hasClass:Zt,addClass:Ot,removeClass:Jt,setClass:Ye,getClass:Rn,setOpacity:Ae,testProp:we,setTransform:Ne,setPosition:ge,getPosition:Pe,get disableTextSelection(){return Oe},get enableTextSelection(){return ni},disableImageDrag:ou,enableImageDrag:au,preventOutline:uu,restoreOutline:Uo,getSizedParentNode:Tf,getScale:cu};function ae(n,o,l,h){if(o&&typeof o=="object")for(var _ in o)hu(n,_,o[_],l);else{o=m(o);for(var b=0,B=o.length;b<B;b++)hu(n,o[b],l,h)}return this}var Wn="_leaflet_events";function Ee(n,o,l,h){if(arguments.length===1)Af(n),delete n[Wn];else if(o&&typeof o=="object")for(var _ in o)du(n,_,o[_],l);else if(o=m(o),arguments.length===2)Af(n,function(Z){return R(o,Z)!==-1});else for(var b=0,B=o.length;b<B;b++)du(n,o[b],l,h);return this}function Af(n,o){for(var l in n[Wn]){var h=l.split(/\d/)[0];(!o||o(h))&&du(n,h,null,null,l)}}var fu={mouseenter:"mouseover",mouseleave:"mouseout",wheel:!("onwheel"in window)&&"mousewheel"};function hu(n,o,l,h){var _=o+u(l)+(h?"_"+u(h):"");if(n[Wn]&&n[Wn][_])return this;var b=function(Z){return l.call(h||n,Z||window.event)},B=b;!Ht.touchNative&&Ht.pointer&&o.indexOf("touch")===0?b=nu(n,o,b):Ht.touch&&o==="dblclick"?b=pt(n,b):"addEventListener"in n?o==="touchstart"||o==="touchmove"||o==="wheel"||o==="mousewheel"?n.addEventListener(fu[o]||o,b,Ht.passiveEvents?{passive:!1}:!1):o==="mouseenter"||o==="mouseleave"?(b=function(Z){Z=Z||window.event,mu(n,Z)&&B(Z)},n.addEventListener(fu[o],b,!1)):n.addEventListener(o,B,!1):n.attachEvent("on"+o,b),n[Wn]=n[Wn]||{},n[Wn][_]=b}function du(n,o,l,h,_){_=_||o+u(l)+(h?"_"+u(h):"");var b=n[Wn]&&n[Wn][_];if(!b)return this;!Ht.touchNative&&Ht.pointer&&o.indexOf("touch")===0?iu(n,o,b):Ht.touch&&o==="dblclick"?At(n,b):"removeEventListener"in n?n.removeEventListener(fu[o]||o,b,!1):n.detachEvent("on"+o,b),n[Wn][_]=null}function Zi(n){return n.stopPropagation?n.stopPropagation():n.originalEvent?n.originalEvent._stopped=!0:n.cancelBubble=!0,this}function pu(n){return hu(n,"wheel",Zi),this}function xs(n){return ae(n,"mousedown touchstart dblclick contextmenu",Zi),n._leaflet_disable_click=!0,this}function Je(n){return n.preventDefault?n.preventDefault():n.returnValue=!1,this}function Yi(n){return Je(n),Zi(n),this}function Ef(n){if(n.composedPath)return n.composedPath();for(var o=[],l=n.target;l;)o.push(l),l=l.parentNode;return o}function Cf(n,o){if(!o)return new X(n.clientX,n.clientY);var l=cu(o),h=l.boundingClientRect;return new X((n.clientX-h.left)/l.x-o.clientLeft,(n.clientY-h.top)/l.y-o.clientTop)}var Vp=Ht.linux&&Ht.chrome?window.devicePixelRatio:Ht.mac?window.devicePixelRatio*3:window.devicePixelRatio>0?2*window.devicePixelRatio:1;function Pf(n){return Ht.edge?n.wheelDeltaY/2:n.deltaY&&n.deltaMode===0?-n.deltaY/Vp:n.deltaY&&n.deltaMode===1?-n.deltaY*20:n.deltaY&&n.deltaMode===2?-n.deltaY*60:n.deltaX||n.deltaZ?0:n.wheelDelta?(n.wheelDeltaY||n.wheelDelta)/2:n.detail&&Math.abs(n.detail)<32765?-n.detail*20:n.detail?n.detail/-32765*60:0}function mu(n,o){var l=o.relatedTarget;if(!l)return!0;try{for(;l&&l!==n;)l=l.parentNode}catch{return!1}return l!==n}var Hp={__proto__:null,on:ae,off:Ee,stopPropagation:Zi,disableScrollPropagation:pu,disableClickPropagation:xs,preventDefault:Je,stop:Yi,getPropagationPath:Ef,getMousePosition:Cf,getWheelDelta:Pf,isExternalTarget:mu,addListener:ae,removeListener:Ee},Rf=rt.extend({run:function(n,o,l,h){this.stop(),this._el=n,this._inProgress=!0,this._duration=l||.25,this._easeOutPower=1/Math.max(h||.5,.2),this._startPos=Pe(n),this._offset=o.subtract(this._startPos),this._startTime=+new Date,this.fire("start"),this._animate()},stop:function(){this._inProgress&&(this._step(!0),this._complete())},_animate:function(){this._animId=C(this._animate,this),this._step()},_step:function(n){var o=+new Date-this._startTime,l=this._duration*1e3;o<l?this._runFrame(this._easeOut(o/l),n):(this._runFrame(1),this._complete())},_runFrame:function(n,o){var l=this._startPos.add(this._offset.multiplyBy(n));o&&l._round(),ge(this._el,l),this.fire("step")},_complete:function(){E(this._animId),this._inProgress=!1,this.fire("end")},_easeOut:function(n){return 1-Math.pow(1-n,this._easeOutPower)}}),me=rt.extend({options:{crs:ee,center:void 0,zoom:void 0,minZoom:void 0,maxZoom:void 0,layers:[],maxBounds:void 0,renderer:void 0,zoomAnimation:!0,zoomAnimationThreshold:4,fadeAnimation:!0,markerZoomAnimation:!0,transform3DLimit:8388608,zoomSnap:1,zoomDelta:1,trackResize:!0},initialize:function(n,o){o=v(this,o),this._handlers=[],this._layers={},this._zoomBoundLayers={},this._sizeChanged=!0,this._initContainer(n),this._initLayout(),this._onResize=s(this._onResize,this),this._initEvents(),o.maxBounds&&this.setMaxBounds(o.maxBounds),o.zoom!==void 0&&(this._zoom=this._limitZoom(o.zoom)),o.center&&o.zoom!==void 0&&this.setView(It(o.center),o.zoom,{reset:!0}),this.callInitHooks(),this._zoomAnimated=Ct&&Ht.any3d&&!Ht.mobileOpera&&this.options.zoomAnimation,this._zoomAnimated&&(this._createAnimProxy(),ae(this._proxy,jt,this._catchTransitionEnd,this)),this._addLayers(this.options.layers)},setView:function(n,o,l){if(o=o===void 0?this._zoom:this._limitZoom(o),n=this._limitCenter(It(n),o,this.options.maxBounds),l=l||{},this._stop(),this._loaded&&!l.reset&&l!==!0){l.animate!==void 0&&(l.zoom=e({animate:l.animate},l.zoom),l.pan=e({animate:l.animate,duration:l.duration},l.pan));var h=this._zoom!==o?this._tryAnimatedZoom&&this._tryAnimatedZoom(n,o,l.zoom):this._tryAnimatedPan(n,l.pan);if(h)return clearTimeout(this._sizeTimer),this}return this._resetView(n,o,l.pan&&l.pan.noMoveStart),this},setZoom:function(n,o){return this._loaded?this.setView(this.getCenter(),n,{zoom:o}):(this._zoom=n,this)},zoomIn:function(n,o){return n=n||(Ht.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom+n,o)},zoomOut:function(n,o){return n=n||(Ht.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom-n,o)},setZoomAround:function(n,o,l){var h=this.getZoomScale(o),_=this.getSize().divideBy(2),b=n instanceof X?n:this.latLngToContainerPoint(n),B=b.subtract(_).multiplyBy(1-1/h),Z=this.containerPointToLatLng(_.add(B));return this.setView(Z,o,{zoom:l})},_getBoundsCenterZoom:function(n,o){o=o||{},n=n.getBounds?n.getBounds():kt(n);var l=V(o.paddingTopLeft||o.padding||[0,0]),h=V(o.paddingBottomRight||o.padding||[0,0]),_=this.getBoundsZoom(n,!1,l.add(h));if(_=typeof o.maxZoom=="number"?Math.min(o.maxZoom,_):_,_===1/0)return{center:n.getCenter(),zoom:_};var b=h.subtract(l).divideBy(2),B=this.project(n.getSouthWest(),_),Z=this.project(n.getNorthEast(),_),K=this.unproject(B.add(Z).divideBy(2).add(b),_);return{center:K,zoom:_}},fitBounds:function(n,o){if(n=kt(n),!n.isValid())throw new Error("Bounds are not valid.");var l=this._getBoundsCenterZoom(n,o);return this.setView(l.center,l.zoom,o)},fitWorld:function(n){return this.fitBounds([[-90,-180],[90,180]],n)},panTo:function(n,o){return this.setView(n,this._zoom,{pan:o})},panBy:function(n,o){if(n=V(n).round(),o=o||{},!n.x&&!n.y)return this.fire("moveend");if(o.animate!==!0&&!this.getSize().contains(n))return this._resetView(this.unproject(this.project(this.getCenter()).add(n)),this.getZoom()),this;if(this._panAnim||(this._panAnim=new Rf,this._panAnim.on({step:this._onPanTransitionStep,end:this._onPanTransitionEnd},this)),o.noMoveStart||this.fire("movestart"),o.animate!==!1){Ot(this._mapPane,"leaflet-pan-anim");var l=this._getMapPanePos().subtract(n).round();this._panAnim.run(this._mapPane,l,o.duration||.25,o.easeLinearity)}else this._rawPanBy(n),this.fire("move").fire("moveend");return this},flyTo:function(n,o,l){if(l=l||{},l.animate===!1||!Ht.any3d)return this.setView(n,o,l);this._stop();var h=this.project(this.getCenter()),_=this.project(n),b=this.getSize(),B=this._zoom;n=It(n),o=o===void 0?B:o;var Z=Math.max(b.x,b.y),K=Z*this.getZoomScale(B,o),ut=_.distanceTo(h)||1,Pt=1.42,ne=Pt*Pt;function fe(ke){var Zo=ke?-1:1,Rm=ke?K:Z,Lm=K*K-Z*Z+Zo*ne*ne*ut*ut,Im=2*Rm*ne*ut,Au=Lm/Im,ch=Math.sqrt(Au*Au+1)-Au,Dm=ch<1e-9?-18:Math.log(ch);return Dm}function sn(ke){return(Math.exp(ke)-Math.exp(-ke))/2}function We(ke){return(Math.exp(ke)+Math.exp(-ke))/2}function wn(ke){return sn(ke)/We(ke)}var cn=fe(0);function Er(ke){return Z*(We(cn)/We(cn+Pt*ke))}function Am(ke){return Z*(We(cn)*wn(cn+Pt*ke)-sn(cn))/ne}function Em(ke){return 1-Math.pow(1-ke,1.5)}var Cm=Date.now(),lh=(fe(1)-cn)/Pt,Pm=l.duration?1e3*l.duration:1e3*lh*.8;function uh(){var ke=(Date.now()-Cm)/Pm,Zo=Em(ke)*lh;ke<=1?(this._flyToFrame=C(uh,this),this._move(this.unproject(h.add(_.subtract(h).multiplyBy(Am(Zo)/ut)),B),this.getScaleZoom(Z/Er(Zo),B),{flyTo:!0})):this._move(n,o)._moveEnd(!0)}return this._moveStart(!0,l.noMoveStart),uh.call(this),this},flyToBounds:function(n,o){var l=this._getBoundsCenterZoom(n,o);return this.flyTo(l.center,l.zoom,o)},setMaxBounds:function(n){return n=kt(n),this.listens("moveend",this._panInsideMaxBounds)&&this.off("moveend",this._panInsideMaxBounds),n.isValid()?(this.options.maxBounds=n,this._loaded&&this._panInsideMaxBounds(),this.on("moveend",this._panInsideMaxBounds)):(this.options.maxBounds=null,this)},setMinZoom:function(n){var o=this.options.minZoom;return this.options.minZoom=n,this._loaded&&o!==n&&(this.fire("zoomlevelschange"),this.getZoom()<this.options.minZoom)?this.setZoom(n):this},setMaxZoom:function(n){var o=this.options.maxZoom;return this.options.maxZoom=n,this._loaded&&o!==n&&(this.fire("zoomlevelschange"),this.getZoom()>this.options.maxZoom)?this.setZoom(n):this},panInsideBounds:function(n,o){this._enforcingBounds=!0;var l=this.getCenter(),h=this._limitCenter(l,this._zoom,kt(n));return l.equals(h)||this.panTo(h,o),this._enforcingBounds=!1,this},panInside:function(n,o){o=o||{};var l=V(o.paddingTopLeft||o.padding||[0,0]),h=V(o.paddingBottomRight||o.padding||[0,0]),_=this.project(this.getCenter()),b=this.project(n),B=this.getPixelBounds(),Z=vt([B.min.add(l),B.max.subtract(h)]),K=Z.getSize();if(!Z.contains(b)){this._enforcingBounds=!0;var ut=b.subtract(Z.getCenter()),Pt=Z.extend(b).getSize().subtract(K);_.x+=ut.x<0?-Pt.x:Pt.x,_.y+=ut.y<0?-Pt.y:Pt.y,this.panTo(this.unproject(_),o),this._enforcingBounds=!1}return this},invalidateSize:function(n){if(!this._loaded)return this;n=e({animate:!1,pan:!0},n===!0?{animate:!0}:n);var o=this.getSize();this._sizeChanged=!0,this._lastCenter=null;var l=this.getSize(),h=o.divideBy(2).round(),_=l.divideBy(2).round(),b=h.subtract(_);return!b.x&&!b.y?this:(n.animate&&n.pan?this.panBy(b):(n.pan&&this._rawPanBy(b),this.fire("move"),n.debounceMoveend?(clearTimeout(this._sizeTimer),this._sizeTimer=setTimeout(s(this.fire,this,"moveend"),200)):this.fire("moveend")),this.fire("resize",{oldSize:o,newSize:l}))},stop:function(){return this.setZoom(this._limitZoom(this._zoom)),this.options.zoomSnap||this.fire("viewreset"),this._stop()},locate:function(n){if(n=this._locateOptions=e({timeout:1e4,watch:!1},n),!("geolocation"in navigator))return this._handleGeolocationError({code:0,message:"Geolocation not supported."}),this;var o=s(this._handleGeolocationResponse,this),l=s(this._handleGeolocationError,this);return n.watch?this._locationWatchId=navigator.geolocation.watchPosition(o,l,n):navigator.geolocation.getCurrentPosition(o,l,n),this},stopLocate:function(){return navigator.geolocation&&navigator.geolocation.clearWatch&&navigator.geolocation.clearWatch(this._locationWatchId),this._locateOptions&&(this._locateOptions.setView=!1),this},_handleGeolocationError:function(n){if(this._container._leaflet_id){var o=n.code,l=n.message||(o===1?"permission denied":o===2?"position unavailable":"timeout");this._locateOptions.setView&&!this._loaded&&this.fitWorld(),this.fire("locationerror",{code:o,message:"Geolocation error: "+l+"."})}},_handleGeolocationResponse:function(n){if(this._container._leaflet_id){var o=n.coords.latitude,l=n.coords.longitude,h=new qt(o,l),_=h.toBounds(n.coords.accuracy*2),b=this._locateOptions;if(b.setView){var B=this.getBoundsZoom(_);this.setView(h,b.maxZoom?Math.min(B,b.maxZoom):B)}var Z={latlng:h,bounds:_,timestamp:n.timestamp};for(var K in n.coords)typeof n.coords[K]=="number"&&(Z[K]=n.coords[K]);this.fire("locationfound",Z)}},addHandler:function(n,o){if(!o)return this;var l=this[n]=new o(this);return this._handlers.push(l),this.options[n]&&l.enable(),this},remove:function(){if(this._initEvents(!0),this.options.maxBounds&&this.off("moveend",this._panInsideMaxBounds),this._containerId!==this._container._leaflet_id)throw new Error("Map container is being reused by another instance");try{delete this._container._leaflet_id,delete this._containerId}catch{this._container._leaflet_id=void 0,this._containerId=void 0}this._locationWatchId!==void 0&&this.stopLocate(),this._stop(),Qt(this._mapPane),this._clearControlPos&&this._clearControlPos(),this._resizeRequest&&(E(this._resizeRequest),this._resizeRequest=null),this._clearHandlers(),this._loaded&&this.fire("unload");var n;for(n in this._layers)this._layers[n].remove();for(n in this._panes)Qt(this._panes[n]);return this._layers=[],this._panes=[],delete this._mapPane,delete this._renderer,this},createPane:function(n,o){var l="leaflet-pane"+(n?" leaflet-"+n.replace("Pane","")+"-pane":""),h=Lt("div",l,o||this._mapPane);return n&&(this._panes[n]=h),h},getCenter:function(){return this._checkIfLoaded(),this._lastCenter&&!this._moved()?this._lastCenter.clone():this.layerPointToLatLng(this._getCenterLayerPoint())},getZoom:function(){return this._zoom},getBounds:function(){var n=this.getPixelBounds(),o=this.unproject(n.getBottomLeft()),l=this.unproject(n.getTopRight());return new Et(o,l)},getMinZoom:function(){return this.options.minZoom===void 0?this._layersMinZoom||0:this.options.minZoom},getMaxZoom:function(){return this.options.maxZoom===void 0?this._layersMaxZoom===void 0?1/0:this._layersMaxZoom:this.options.maxZoom},getBoundsZoom:function(n,o,l){n=kt(n),l=V(l||[0,0]);var h=this.getZoom()||0,_=this.getMinZoom(),b=this.getMaxZoom(),B=n.getNorthWest(),Z=n.getSouthEast(),K=this.getSize().subtract(l),ut=vt(this.project(Z,h),this.project(B,h)).getSize(),Pt=Ht.any3d?this.options.zoomSnap:1,ne=K.x/ut.x,fe=K.y/ut.y,sn=o?Math.max(ne,fe):Math.min(ne,fe);return h=this.getScaleZoom(sn,h),Pt&&(h=Math.round(h/(Pt/100))*(Pt/100),h=o?Math.ceil(h/Pt)*Pt:Math.floor(h/Pt)*Pt),Math.max(_,Math.min(b,h))},getSize:function(){return(!this._size||this._sizeChanged)&&(this._size=new X(this._container.clientWidth||0,this._container.clientHeight||0),this._sizeChanged=!1),this._size.clone()},getPixelBounds:function(n,o){var l=this._getTopLeftPoint(n,o);return new ct(l,l.add(this.getSize()))},getPixelOrigin:function(){return this._checkIfLoaded(),this._pixelOrigin},getPixelWorldBounds:function(n){return this.options.crs.getProjectedBounds(n===void 0?this.getZoom():n)},getPane:function(n){return typeof n=="string"?this._panes[n]:n},getPanes:function(){return this._panes},getContainer:function(){return this._container},getZoomScale:function(n,o){var l=this.options.crs;return o=o===void 0?this._zoom:o,l.scale(n)/l.scale(o)},getScaleZoom:function(n,o){var l=this.options.crs;o=o===void 0?this._zoom:o;var h=l.zoom(n*l.scale(o));return isNaN(h)?1/0:h},project:function(n,o){return o=o===void 0?this._zoom:o,this.options.crs.latLngToPoint(It(n),o)},unproject:function(n,o){return o=o===void 0?this._zoom:o,this.options.crs.pointToLatLng(V(n),o)},layerPointToLatLng:function(n){var o=V(n).add(this.getPixelOrigin());return this.unproject(o)},latLngToLayerPoint:function(n){var o=this.project(It(n))._round();return o._subtract(this.getPixelOrigin())},wrapLatLng:function(n){return this.options.crs.wrapLatLng(It(n))},wrapLatLngBounds:function(n){return this.options.crs.wrapLatLngBounds(kt(n))},distance:function(n,o){return this.options.crs.distance(It(n),It(o))},containerPointToLayerPoint:function(n){return V(n).subtract(this._getMapPanePos())},layerPointToContainerPoint:function(n){return V(n).add(this._getMapPanePos())},containerPointToLatLng:function(n){var o=this.containerPointToLayerPoint(V(n));return this.layerPointToLatLng(o)},latLngToContainerPoint:function(n){return this.layerPointToContainerPoint(this.latLngToLayerPoint(It(n)))},mouseEventToContainerPoint:function(n){return Cf(n,this._container)},mouseEventToLayerPoint:function(n){return this.containerPointToLayerPoint(this.mouseEventToContainerPoint(n))},mouseEventToLatLng:function(n){return this.layerPointToLatLng(this.mouseEventToLayerPoint(n))},_initContainer:function(n){var o=this._container=te(n);if(o){if(o._leaflet_id)throw new Error("Map container is already initialized.")}else throw new Error("Map container not found.");ae(o,"scroll",this._onScroll,this),this._containerId=u(o)},_initLayout:function(){var n=this._container;this._fadeAnimated=this.options.fadeAnimation&&Ht.any3d,Ot(n,"leaflet-container"+(Ht.touch?" leaflet-touch":"")+(Ht.retina?" leaflet-retina":"")+(Ht.ielt9?" leaflet-oldie":"")+(Ht.safari?" leaflet-safari":"")+(this._fadeAnimated?" leaflet-fade-anim":""));var o=Gt(n,"position");o!=="absolute"&&o!=="relative"&&o!=="fixed"&&o!=="sticky"&&(n.style.position="relative"),this._initPanes(),this._initControlPos&&this._initControlPos()},_initPanes:function(){var n=this._panes={};this._paneRenderers={},this._mapPane=this.createPane("mapPane",this._container),ge(this._mapPane,new X(0,0)),this.createPane("tilePane"),this.createPane("overlayPane"),this.createPane("shadowPane"),this.createPane("markerPane"),this.createPane("tooltipPane"),this.createPane("popupPane"),this.options.markerZoomAnimation||(Ot(n.markerPane,"leaflet-zoom-hide"),Ot(n.shadowPane,"leaflet-zoom-hide"))},_resetView:function(n,o,l){ge(this._mapPane,new X(0,0));var h=!this._loaded;this._loaded=!0,o=this._limitZoom(o),this.fire("viewprereset");var _=this._zoom!==o;this._moveStart(_,l)._move(n,o)._moveEnd(_),this.fire("viewreset"),h&&this.fire("load")},_moveStart:function(n,o){return n&&this.fire("zoomstart"),o||this.fire("movestart"),this},_move:function(n,o,l,h){o===void 0&&(o=this._zoom);var _=this._zoom!==o;return this._zoom=o,this._lastCenter=n,this._pixelOrigin=this._getNewPixelOrigin(n),h?l&&l.pinch&&this.fire("zoom",l):((_||l&&l.pinch)&&this.fire("zoom",l),this.fire("move",l)),this},_moveEnd:function(n){return n&&this.fire("zoomend"),this.fire("moveend")},_stop:function(){return E(this._flyToFrame),this._panAnim&&this._panAnim.stop(),this},_rawPanBy:function(n){ge(this._mapPane,this._getMapPanePos().subtract(n))},_getZoomSpan:function(){return this.getMaxZoom()-this.getMinZoom()},_panInsideMaxBounds:function(){this._enforcingBounds||this.panInsideBounds(this.options.maxBounds)},_checkIfLoaded:function(){if(!this._loaded)throw new Error("Set map center and zoom first.")},_initEvents:function(n){this._targets={},this._targets[u(this._container)]=this;var o=n?Ee:ae;o(this._container,"click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup",this._handleDOMEvent,this),this.options.trackResize&&o(window,"resize",this._onResize,this),Ht.any3d&&this.options.transform3DLimit&&(n?this.off:this.on).call(this,"moveend",this._onMoveEnd)},_onResize:function(){E(this._resizeRequest),this._resizeRequest=C(function(){this.invalidateSize({debounceMoveend:!0})},this)},_onScroll:function(){this._container.scrollTop=0,this._container.scrollLeft=0},_onMoveEnd:function(){var n=this._getMapPanePos();Math.max(Math.abs(n.x),Math.abs(n.y))>=this.options.transform3DLimit&&this._resetView(this.getCenter(),this.getZoom())},_findEventTargets:function(n,o){for(var l=[],h,_=o==="mouseout"||o==="mouseover",b=n.target||n.srcElement,B=!1;b;){if(h=this._targets[u(b)],h&&(o==="click"||o==="preclick")&&this._draggableMoved(h)){B=!0;break}if(h&&h.listens(o,!0)&&(_&&!mu(b,n)||(l.push(h),_))||b===this._container)break;b=b.parentNode}return!l.length&&!B&&!_&&this.listens(o,!0)&&(l=[this]),l},_isClickDisabled:function(n){for(;n&&n!==this._container;){if(n._leaflet_disable_click)return!0;n=n.parentNode}},_handleDOMEvent:function(n){var o=n.target||n.srcElement;if(!(!this._loaded||o._leaflet_disable_events||n.type==="click"&&this._isClickDisabled(o))){var l=n.type;l==="mousedown"&&uu(o),this._fireDOMEvent(n,l)}},_mouseEvents:["click","dblclick","mouseover","mouseout","contextmenu"],_fireDOMEvent:function(n,o,l){if(n.type==="click"){var h=e({},n);h.type="preclick",this._fireDOMEvent(h,h.type,l)}var _=this._findEventTargets(n,o);if(l){for(var b=[],B=0;B<l.length;B++)l[B].listens(o,!0)&&b.push(l[B]);_=b.concat(_)}if(_.length){o==="contextmenu"&&Je(n);var Z=_[0],K={originalEvent:n};if(n.type!=="keypress"&&n.type!=="keydown"&&n.type!=="keyup"){var ut=Z.getLatLng&&(!Z._radius||Z._radius<=10);K.containerPoint=ut?this.latLngToContainerPoint(Z.getLatLng()):this.mouseEventToContainerPoint(n),K.layerPoint=this.containerPointToLayerPoint(K.containerPoint),K.latlng=ut?Z.getLatLng():this.layerPointToLatLng(K.layerPoint)}for(B=0;B<_.length;B++)if(_[B].fire(o,K,!0),K.originalEvent._stopped||_[B].options.bubblingMouseEvents===!1&&R(this._mouseEvents,o)!==-1)return}},_draggableMoved:function(n){return n=n.dragging&&n.dragging.enabled()?n:this,n.dragging&&n.dragging.moved()||this.boxZoom&&this.boxZoom.moved()},_clearHandlers:function(){for(var n=0,o=this._handlers.length;n<o;n++)this._handlers[n].disable()},whenReady:function(n,o){return this._loaded?n.call(o||this,{target:this}):this.on("load",n,o),this},_getMapPanePos:function(){return Pe(this._mapPane)||new X(0,0)},_moved:function(){var n=this._getMapPanePos();return n&&!n.equals([0,0])},_getTopLeftPoint:function(n,o){var l=n&&o!==void 0?this._getNewPixelOrigin(n,o):this.getPixelOrigin();return l.subtract(this._getMapPanePos())},_getNewPixelOrigin:function(n,o){var l=this.getSize()._divideBy(2);return this.project(n,o)._subtract(l)._add(this._getMapPanePos())._round()},_latLngToNewLayerPoint:function(n,o,l){var h=this._getNewPixelOrigin(l,o);return this.project(n,o)._subtract(h)},_latLngBoundsToNewLayerBounds:function(n,o,l){var h=this._getNewPixelOrigin(l,o);return vt([this.project(n.getSouthWest(),o)._subtract(h),this.project(n.getNorthWest(),o)._subtract(h),this.project(n.getSouthEast(),o)._subtract(h),this.project(n.getNorthEast(),o)._subtract(h)])},_getCenterLayerPoint:function(){return this.containerPointToLayerPoint(this.getSize()._divideBy(2))},_getCenterOffset:function(n){return this.latLngToLayerPoint(n).subtract(this._getCenterLayerPoint())},_limitCenter:function(n,o,l){if(!l)return n;var h=this.project(n,o),_=this.getSize().divideBy(2),b=new ct(h.subtract(_),h.add(_)),B=this._getBoundsOffset(b,l,o);return Math.abs(B.x)<=1&&Math.abs(B.y)<=1?n:this.unproject(h.add(B),o)},_limitOffset:function(n,o){if(!o)return n;var l=this.getPixelBounds(),h=new ct(l.min.add(n),l.max.add(n));return n.add(this._getBoundsOffset(h,o))},_getBoundsOffset:function(n,o,l){var h=vt(this.project(o.getNorthEast(),l),this.project(o.getSouthWest(),l)),_=h.min.subtract(n.min),b=h.max.subtract(n.max),B=this._rebound(_.x,-b.x),Z=this._rebound(_.y,-b.y);return new X(B,Z)},_rebound:function(n,o){return n+o>0?Math.round(n-o)/2:Math.max(0,Math.ceil(n))-Math.max(0,Math.floor(o))},_limitZoom:function(n){var o=this.getMinZoom(),l=this.getMaxZoom(),h=Ht.any3d?this.options.zoomSnap:1;return h&&(n=Math.round(n/h)*h),Math.max(o,Math.min(l,n))},_onPanTransitionStep:function(){this.fire("move")},_onPanTransitionEnd:function(){Jt(this._mapPane,"leaflet-pan-anim"),this.fire("moveend")},_tryAnimatedPan:function(n,o){var l=this._getCenterOffset(n)._trunc();return(o&&o.animate)!==!0&&!this.getSize().contains(l)?!1:(this.panBy(l,o),!0)},_createAnimProxy:function(){var n=this._proxy=Lt("div","leaflet-proxy leaflet-zoom-animated");this._panes.mapPane.appendChild(n),this.on("zoomanim",function(o){var l=Ut,h=this._proxy.style[l];Ne(this._proxy,this.project(o.center,o.zoom),this.getZoomScale(o.zoom,1)),h===this._proxy.style[l]&&this._animatingZoom&&this._onZoomTransitionEnd()},this),this.on("load moveend",this._animMoveEnd,this),this._on("unload",this._destroyAnimProxy,this)},_destroyAnimProxy:function(){Qt(this._proxy),this.off("load moveend",this._animMoveEnd,this),delete this._proxy},_animMoveEnd:function(){var n=this.getCenter(),o=this.getZoom();Ne(this._proxy,this.project(n,o),this.getZoomScale(o,1))},_catchTransitionEnd:function(n){this._animatingZoom&&n.propertyName.indexOf("transform")>=0&&this._onZoomTransitionEnd()},_nothingToAnimate:function(){return!this._container.getElementsByClassName("leaflet-zoom-animated").length},_tryAnimatedZoom:function(n,o,l){if(this._animatingZoom)return!0;if(l=l||{},!this._zoomAnimated||l.animate===!1||this._nothingToAnimate()||Math.abs(o-this._zoom)>this.options.zoomAnimationThreshold)return!1;var h=this.getZoomScale(o),_=this._getCenterOffset(n)._divideBy(1-1/h);return l.animate!==!0&&!this.getSize().contains(_)?!1:(C(function(){this._moveStart(!0,l.noMoveStart||!1)._animateZoom(n,o,!0)},this),!0)},_animateZoom:function(n,o,l,h){this._mapPane&&(l&&(this._animatingZoom=!0,this._animateToCenter=n,this._animateToZoom=o,Ot(this._mapPane,"leaflet-zoom-anim")),this.fire("zoomanim",{center:n,zoom:o,noUpdate:h}),this._tempFireZoomEvent||(this._tempFireZoomEvent=this._zoom!==this._animateToZoom),this._move(this._animateToCenter,this._animateToZoom,void 0,!0),setTimeout(s(this._onZoomTransitionEnd,this),250))},_onZoomTransitionEnd:function(){this._animatingZoom&&(this._mapPane&&Jt(this._mapPane,"leaflet-zoom-anim"),this._animatingZoom=!1,this._move(this._animateToCenter,this._animateToZoom,void 0,!0),this._tempFireZoomEvent&&this.fire("zoom"),delete this._tempFireZoomEvent,this.fire("move"),this._moveEnd(!0))}});function Gp(n,o){return new me(n,o)}var In=G.extend({options:{position:"topright"},initialize:function(n){v(this,n)},getPosition:function(){return this.options.position},setPosition:function(n){var o=this._map;return o&&o.removeControl(this),this.options.position=n,o&&o.addControl(this),this},getContainer:function(){return this._container},addTo:function(n){this.remove(),this._map=n;var o=this._container=this.onAdd(n),l=this.getPosition(),h=n._controlCorners[l];return Ot(o,"leaflet-control"),l.indexOf("bottom")!==-1?h.insertBefore(o,h.firstChild):h.appendChild(o),this._map.on("unload",this.remove,this),this},remove:function(){return this._map?(Qt(this._container),this.onRemove&&this.onRemove(this._map),this._map.off("unload",this.remove,this),this._map=null,this):this},_refocusOnMap:function(n){this._map&&n&&n.screenX>0&&n.screenY>0&&this._map.getContainer().focus()}}),_s=function(n){return new In(n)};me.include({addControl:function(n){return n.addTo(this),this},removeControl:function(n){return n.remove(),this},_initControlPos:function(){var n=this._controlCorners={},o="leaflet-",l=this._controlContainer=Lt("div",o+"control-container",this._container);function h(_,b){var B=o+_+" "+o+b;n[_+b]=Lt("div",B,l)}h("top","left"),h("top","right"),h("bottom","left"),h("bottom","right")},_clearControlPos:function(){for(var n in this._controlCorners)Qt(this._controlCorners[n]);Qt(this._controlContainer),delete this._controlCorners,delete this._controlContainer}});var Lf=In.extend({options:{collapsed:!0,position:"topright",autoZIndex:!0,hideSingleBase:!1,sortLayers:!1,sortFunction:function(n,o,l,h){return l<h?-1:h<l?1:0}},initialize:function(n,o,l){v(this,l),this._layerControlInputs=[],this._layers=[],this._lastZIndex=0,this._handlingClick=!1,this._preventClick=!1;for(var h in n)this._addLayer(n[h],h);for(h in o)this._addLayer(o[h],h,!0)},onAdd:function(n){this._initLayout(),this._update(),this._map=n,n.on("zoomend",this._checkDisabledLayers,this);for(var o=0;o<this._layers.length;o++)this._layers[o].layer.on("add remove",this._onLayerChange,this);return this._container},addTo:function(n){return In.prototype.addTo.call(this,n),this._expandIfNotCollapsed()},onRemove:function(){this._map.off("zoomend",this._checkDisabledLayers,this);for(var n=0;n<this._layers.length;n++)this._layers[n].layer.off("add remove",this._onLayerChange,this)},addBaseLayer:function(n,o){return this._addLayer(n,o),this._map?this._update():this},addOverlay:function(n,o){return this._addLayer(n,o,!0),this._map?this._update():this},removeLayer:function(n){n.off("add remove",this._onLayerChange,this);var o=this._getLayer(u(n));return o&&this._layers.splice(this._layers.indexOf(o),1),this._map?this._update():this},expand:function(){Ot(this._container,"leaflet-control-layers-expanded"),this._section.style.height=null;var n=this._map.getSize().y-(this._container.offsetTop+50);return n<this._section.clientHeight?(Ot(this._section,"leaflet-control-layers-scrollbar"),this._section.style.height=n+"px"):Jt(this._section,"leaflet-control-layers-scrollbar"),this._checkDisabledLayers(),this},collapse:function(){return Jt(this._container,"leaflet-control-layers-expanded"),this},_initLayout:function(){var n="leaflet-control-layers",o=this._container=Lt("div",n),l=this.options.collapsed;o.setAttribute("aria-haspopup",!0),xs(o),pu(o);var h=this._section=Lt("section",n+"-list");l&&(this._map.on("click",this.collapse,this),ae(o,{mouseenter:this._expandSafely,mouseleave:this.collapse},this));var _=this._layersLink=Lt("a",n+"-toggle",o);_.href="#",_.title="Layers",_.setAttribute("role","button"),ae(_,{keydown:function(b){b.keyCode===13&&this._expandSafely()},click:function(b){Je(b),this._expandSafely()}},this),l||this.expand(),this._baseLayersList=Lt("div",n+"-base",h),this._separator=Lt("div",n+"-separator",h),this._overlaysList=Lt("div",n+"-overlays",h),o.appendChild(h)},_getLayer:function(n){for(var o=0;o<this._layers.length;o++)if(this._layers[o]&&u(this._layers[o].layer)===n)return this._layers[o]},_addLayer:function(n,o,l){this._map&&n.on("add remove",this._onLayerChange,this),this._layers.push({layer:n,name:o,overlay:l}),this.options.sortLayers&&this._layers.sort(s(function(h,_){return this.options.sortFunction(h.layer,_.layer,h.name,_.name)},this)),this.options.autoZIndex&&n.setZIndex&&(this._lastZIndex++,n.setZIndex(this._lastZIndex)),this._expandIfNotCollapsed()},_update:function(){if(!this._container)return this;Te(this._baseLayersList),Te(this._overlaysList),this._layerControlInputs=[];var n,o,l,h,_=0;for(l=0;l<this._layers.length;l++)h=this._layers[l],this._addItem(h),o=o||h.overlay,n=n||!h.overlay,_+=h.overlay?0:1;return this.options.hideSingleBase&&(n=n&&_>1,this._baseLayersList.style.display=n?"":"none"),this._separator.style.display=o&&n?"":"none",this},_onLayerChange:function(n){this._handlingClick||this._update();var o=this._getLayer(u(n.target)),l=o.overlay?n.type==="add"?"overlayadd":"overlayremove":n.type==="add"?"baselayerchange":null;l&&this._map.fire(l,o)},_createRadioElement:function(n,o){var l='<input type="radio" class="leaflet-control-layers-selector" name="'+n+'"'+(o?' checked="checked"':"")+"/>",h=document.createElement("div");return h.innerHTML=l,h.firstChild},_addItem:function(n){var o=document.createElement("label"),l=this._map.hasLayer(n.layer),h;n.overlay?(h=document.createElement("input"),h.type="checkbox",h.className="leaflet-control-layers-selector",h.defaultChecked=l):h=this._createRadioElement("leaflet-base-layers_"+u(this),l),this._layerControlInputs.push(h),h.layerId=u(n.layer),ae(h,"click",this._onInputClick,this);var _=document.createElement("span");_.innerHTML=" "+n.name;var b=document.createElement("span");o.appendChild(b),b.appendChild(h),b.appendChild(_);var B=n.overlay?this._overlaysList:this._baseLayersList;return B.appendChild(o),this._checkDisabledLayers(),o},_onInputClick:function(){if(!this._preventClick){var n=this._layerControlInputs,o,l,h=[],_=[];this._handlingClick=!0;for(var b=n.length-1;b>=0;b--)o=n[b],l=this._getLayer(o.layerId).layer,o.checked?h.push(l):o.checked||_.push(l);for(b=0;b<_.length;b++)this._map.hasLayer(_[b])&&this._map.removeLayer(_[b]);for(b=0;b<h.length;b++)this._map.hasLayer(h[b])||this._map.addLayer(h[b]);this._handlingClick=!1,this._refocusOnMap()}},_checkDisabledLayers:function(){for(var n=this._layerControlInputs,o,l,h=this._map.getZoom(),_=n.length-1;_>=0;_--)o=n[_],l=this._getLayer(o.layerId).layer,o.disabled=l.options.minZoom!==void 0&&h<l.options.minZoom||l.options.maxZoom!==void 0&&h>l.options.maxZoom},_expandIfNotCollapsed:function(){return this._map&&!this.options.collapsed&&this.expand(),this},_expandSafely:function(){var n=this._section;this._preventClick=!0,ae(n,"click",Je),this.expand();var o=this;setTimeout(function(){Ee(n,"click",Je),o._preventClick=!1})}}),Wp=function(n,o,l){return new Lf(n,o,l)},gu=In.extend({options:{position:"topleft",zoomInText:'<span aria-hidden="true">+</span>',zoomInTitle:"Zoom in",zoomOutText:'<span aria-hidden="true">&#x2212;</span>',zoomOutTitle:"Zoom out"},onAdd:function(n){var o="leaflet-control-zoom",l=Lt("div",o+" leaflet-bar"),h=this.options;return this._zoomInButton=this._createButton(h.zoomInText,h.zoomInTitle,o+"-in",l,this._zoomIn),this._zoomOutButton=this._createButton(h.zoomOutText,h.zoomOutTitle,o+"-out",l,this._zoomOut),this._updateDisabled(),n.on("zoomend zoomlevelschange",this._updateDisabled,this),l},onRemove:function(n){n.off("zoomend zoomlevelschange",this._updateDisabled,this)},disable:function(){return this._disabled=!0,this._updateDisabled(),this},enable:function(){return this._disabled=!1,this._updateDisabled(),this},_zoomIn:function(n){!this._disabled&&this._map._zoom<this._map.getMaxZoom()&&this._map.zoomIn(this._map.options.zoomDelta*(n.shiftKey?3:1))},_zoomOut:function(n){!this._disabled&&this._map._zoom>this._map.getMinZoom()&&this._map.zoomOut(this._map.options.zoomDelta*(n.shiftKey?3:1))},_createButton:function(n,o,l,h,_){var b=Lt("a",l,h);return b.innerHTML=n,b.href="#",b.title=o,b.setAttribute("role","button"),b.setAttribute("aria-label",o),xs(b),ae(b,"click",Yi),ae(b,"click",_,this),ae(b,"click",this._refocusOnMap,this),b},_updateDisabled:function(){var n=this._map,o="leaflet-disabled";Jt(this._zoomInButton,o),Jt(this._zoomOutButton,o),this._zoomInButton.setAttribute("aria-disabled","false"),this._zoomOutButton.setAttribute("aria-disabled","false"),(this._disabled||n._zoom===n.getMinZoom())&&(Ot(this._zoomOutButton,o),this._zoomOutButton.setAttribute("aria-disabled","true")),(this._disabled||n._zoom===n.getMaxZoom())&&(Ot(this._zoomInButton,o),this._zoomInButton.setAttribute("aria-disabled","true"))}});me.mergeOptions({zoomControl:!0}),me.addInitHook(function(){this.options.zoomControl&&(this.zoomControl=new gu,this.addControl(this.zoomControl))});var qp=function(n){return new gu(n)},If=In.extend({options:{position:"bottomleft",maxWidth:100,metric:!0,imperial:!0},onAdd:function(n){var o="leaflet-control-scale",l=Lt("div",o),h=this.options;return this._addScales(h,o+"-line",l),n.on(h.updateWhenIdle?"moveend":"move",this._update,this),n.whenReady(this._update,this),l},onRemove:function(n){n.off(this.options.updateWhenIdle?"moveend":"move",this._update,this)},_addScales:function(n,o,l){n.metric&&(this._mScale=Lt("div",o,l)),n.imperial&&(this._iScale=Lt("div",o,l))},_update:function(){var n=this._map,o=n.getSize().y/2,l=n.distance(n.containerPointToLatLng([0,o]),n.containerPointToLatLng([this.options.maxWidth,o]));this._updateScales(l)},_updateScales:function(n){this.options.metric&&n&&this._updateMetric(n),this.options.imperial&&n&&this._updateImperial(n)},_updateMetric:function(n){var o=this._getRoundNum(n),l=o<1e3?o+" m":o/1e3+" km";this._updateScale(this._mScale,l,o/n)},_updateImperial:function(n){var o=n*3.2808399,l,h,_;o>5280?(l=o/5280,h=this._getRoundNum(l),this._updateScale(this._iScale,h+" mi",h/l)):(_=this._getRoundNum(o),this._updateScale(this._iScale,_+" ft",_/o))},_updateScale:function(n,o,l){n.style.width=Math.round(this.options.maxWidth*l)+"px",n.innerHTML=o},_getRoundNum:function(n){var o=Math.pow(10,(Math.floor(n)+"").length-1),l=n/o;return l=l>=10?10:l>=5?5:l>=3?3:l>=2?2:1,o*l}}),Xp=function(n){return new If(n)},Zp='<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" class="leaflet-attribution-flag"><path fill="#4C7BE1" d="M0 0h12v4H0z"/><path fill="#FFD500" d="M0 4h12v3H0z"/><path fill="#E0BC00" d="M0 7h12v1H0z"/></svg>',xu=In.extend({options:{position:"bottomright",prefix:'<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">'+(Ht.inlineSvg?Zp+" ":"")+"Leaflet</a>"},initialize:function(n){v(this,n),this._attributions={}},onAdd:function(n){n.attributionControl=this,this._container=Lt("div","leaflet-control-attribution"),xs(this._container);for(var o in n._layers)n._layers[o].getAttribution&&this.addAttribution(n._layers[o].getAttribution());return this._update(),n.on("layeradd",this._addAttribution,this),this._container},onRemove:function(n){n.off("layeradd",this._addAttribution,this)},_addAttribution:function(n){n.layer.getAttribution&&(this.addAttribution(n.layer.getAttribution()),n.layer.once("remove",function(){this.removeAttribution(n.layer.getAttribution())},this))},setPrefix:function(n){return this.options.prefix=n,this._update(),this},addAttribution:function(n){return n?(this._attributions[n]||(this._attributions[n]=0),this._attributions[n]++,this._update(),this):this},removeAttribution:function(n){return n?(this._attributions[n]&&(this._attributions[n]--,this._update()),this):this},_update:function(){if(this._map){var n=[];for(var o in this._attributions)this._attributions[o]&&n.push(o);var l=[];this.options.prefix&&l.push(this.options.prefix),n.length&&l.push(n.join(", ")),this._container.innerHTML=l.join(' <span aria-hidden="true">|</span> ')}}});me.mergeOptions({attributionControl:!0}),me.addInitHook(function(){this.options.attributionControl&&new xu().addTo(this)});var Yp=function(n){return new xu(n)};In.Layers=Lf,In.Zoom=gu,In.Scale=If,In.Attribution=xu,_s.layers=Wp,_s.zoom=qp,_s.scale=Xp,_s.attribution=Yp;var qn=G.extend({initialize:function(n){this._map=n},enable:function(){return this._enabled?this:(this._enabled=!0,this.addHooks(),this)},disable:function(){return this._enabled?(this._enabled=!1,this.removeHooks(),this):this},enabled:function(){return!!this._enabled}});qn.addTo=function(n,o){return n.addHandler(o,this),this};var Jp={Events:tt},Df=Ht.touch?"touchstart mousedown":"mousedown",wi=rt.extend({options:{clickTolerance:3},initialize:function(n,o,l,h){v(this,h),this._element=n,this._dragStartTarget=o||n,this._preventOutline=l},enable:function(){this._enabled||(ae(this._dragStartTarget,Df,this._onDown,this),this._enabled=!0)},disable:function(){this._enabled&&(wi._dragging===this&&this.finishDrag(!0),Ee(this._dragStartTarget,Df,this._onDown,this),this._enabled=!1,this._moved=!1)},_onDown:function(n){if(this._enabled&&(this._moved=!1,!Zt(this._element,"leaflet-zoom-anim"))){if(n.touches&&n.touches.length!==1){wi._dragging===this&&this.finishDrag();return}if(!(wi._dragging||n.shiftKey||n.which!==1&&n.button!==1&&!n.touches)&&(wi._dragging=this,this._preventOutline&&uu(this._element),ou(),Oe(),!this._moving)){this.fire("down");var o=n.touches?n.touches[0]:n,l=Tf(this._element);this._startPoint=new X(o.clientX,o.clientY),this._startPos=Pe(this._element),this._parentScale=cu(l);var h=n.type==="mousedown";ae(document,h?"mousemove":"touchmove",this._onMove,this),ae(document,h?"mouseup":"touchend touchcancel",this._onUp,this)}}},_onMove:function(n){if(this._enabled){if(n.touches&&n.touches.length>1){this._moved=!0;return}var o=n.touches&&n.touches.length===1?n.touches[0]:n,l=new X(o.clientX,o.clientY)._subtract(this._startPoint);!l.x&&!l.y||Math.abs(l.x)+Math.abs(l.y)<this.options.clickTolerance||(l.x/=this._parentScale.x,l.y/=this._parentScale.y,Je(n),this._moved||(this.fire("dragstart"),this._moved=!0,Ot(document.body,"leaflet-dragging"),this._lastTarget=n.target||n.srcElement,window.SVGElementInstance&&this._lastTarget instanceof window.SVGElementInstance&&(this._lastTarget=this._lastTarget.correspondingUseElement),Ot(this._lastTarget,"leaflet-drag-target")),this._newPos=this._startPos.add(l),this._moving=!0,this._lastEvent=n,this._updatePosition())}},_updatePosition:function(){var n={originalEvent:this._lastEvent};this.fire("predrag",n),ge(this._element,this._newPos),this.fire("drag",n)},_onUp:function(){this._enabled&&this.finishDrag()},finishDrag:function(n){Jt(document.body,"leaflet-dragging"),this._lastTarget&&(Jt(this._lastTarget,"leaflet-drag-target"),this._lastTarget=null),Ee(document,"mousemove touchmove",this._onMove,this),Ee(document,"mouseup touchend touchcancel",this._onUp,this),au(),ni();var o=this._moved&&this._moving;this._moving=!1,wi._dragging=!1,o&&this.fire("dragend",{noInertia:n,distance:this._newPos.distanceTo(this._startPos)})}});function Ff(n,o,l){var h,_=[1,4,2,8],b,B,Z,K,ut,Pt,ne,fe;for(b=0,Pt=n.length;b<Pt;b++)n[b]._code=Ji(n[b],o);for(Z=0;Z<4;Z++){for(ne=_[Z],h=[],b=0,Pt=n.length,B=Pt-1;b<Pt;B=b++)K=n[b],ut=n[B],K._code&ne?ut._code&ne||(fe=Bo(ut,K,ne,o,l),fe._code=Ji(fe,o),h.push(fe)):(ut._code&ne&&(fe=Bo(ut,K,ne,o,l),fe._code=Ji(fe,o),h.push(fe)),h.push(K));n=h}return n}function Uf(n,o){var l,h,_,b,B,Z,K,ut,Pt;if(!n||n.length===0)throw new Error("latlngs not passed");Sn(n)||(console.warn("latlngs are not flat! Only the first ring will be used"),n=n[0]);var ne=It([0,0]),fe=kt(n),sn=fe.getNorthWest().distanceTo(fe.getSouthWest())*fe.getNorthEast().distanceTo(fe.getNorthWest());sn<1700&&(ne=_u(n));var We=n.length,wn=[];for(l=0;l<We;l++){var cn=It(n[l]);wn.push(o.project(It([cn.lat-ne.lat,cn.lng-ne.lng])))}for(Z=K=ut=0,l=0,h=We-1;l<We;h=l++)_=wn[l],b=wn[h],B=_.y*b.x-b.y*_.x,K+=(_.x+b.x)*B,ut+=(_.y+b.y)*B,Z+=B*3;Z===0?Pt=wn[0]:Pt=[K/Z,ut/Z];var Er=o.unproject(V(Pt));return It([Er.lat+ne.lat,Er.lng+ne.lng])}function _u(n){for(var o=0,l=0,h=0,_=0;_<n.length;_++){var b=It(n[_]);o+=b.lat,l+=b.lng,h++}return It([o/h,l/h])}var Kp={__proto__:null,clipPolygon:Ff,polygonCenter:Uf,centroid:_u};function Bf(n,o){if(!o||!n.length)return n.slice();var l=o*o;return n=Qp(n,l),n=jp(n,l),n}function Nf(n,o,l){return Math.sqrt(vs(n,o,l,!0))}function $p(n,o,l){return vs(n,o,l)}function jp(n,o){var l=n.length,h=typeof Uint8Array<"u"?Uint8Array:Array,_=new h(l);_[0]=_[l-1]=1,vu(n,_,o,0,l-1);var b,B=[];for(b=0;b<l;b++)_[b]&&B.push(n[b]);return B}function vu(n,o,l,h,_){var b=0,B,Z,K;for(Z=h+1;Z<=_-1;Z++)K=vs(n[Z],n[h],n[_],!0),K>b&&(B=Z,b=K);b>l&&(o[B]=1,vu(n,o,l,h,B),vu(n,o,l,B,_))}function Qp(n,o){for(var l=[n[0]],h=1,_=0,b=n.length;h<b;h++)tm(n[h],n[_])>o&&(l.push(n[h]),_=h);return _<b-1&&l.push(n[b-1]),l}var Of;function kf(n,o,l,h,_){var b=h?Of:Ji(n,l),B=Ji(o,l),Z,K,ut;for(Of=B;;){if(!(b|B))return[n,o];if(b&B)return!1;Z=b||B,K=Bo(n,o,Z,l,_),ut=Ji(K,l),Z===b?(n=K,b=ut):(o=K,B=ut)}}function Bo(n,o,l,h,_){var b=o.x-n.x,B=o.y-n.y,Z=h.min,K=h.max,ut,Pt;return l&8?(ut=n.x+b*(K.y-n.y)/B,Pt=K.y):l&4?(ut=n.x+b*(Z.y-n.y)/B,Pt=Z.y):l&2?(ut=K.x,Pt=n.y+B*(K.x-n.x)/b):l&1&&(ut=Z.x,Pt=n.y+B*(Z.x-n.x)/b),new X(ut,Pt,_)}function Ji(n,o){var l=0;return n.x<o.min.x?l|=1:n.x>o.max.x&&(l|=2),n.y<o.min.y?l|=4:n.y>o.max.y&&(l|=8),l}function tm(n,o){var l=o.x-n.x,h=o.y-n.y;return l*l+h*h}function vs(n,o,l,h){var _=o.x,b=o.y,B=l.x-_,Z=l.y-b,K=B*B+Z*Z,ut;return K>0&&(ut=((n.x-_)*B+(n.y-b)*Z)/K,ut>1?(_=l.x,b=l.y):ut>0&&(_+=B*ut,b+=Z*ut)),B=n.x-_,Z=n.y-b,h?B*B+Z*Z:new X(_,b)}function Sn(n){return!g(n[0])||typeof n[0][0]!="object"&&typeof n[0][0]<"u"}function zf(n){return console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead."),Sn(n)}function Vf(n,o){var l,h,_,b,B,Z,K,ut;if(!n||n.length===0)throw new Error("latlngs not passed");Sn(n)||(console.warn("latlngs are not flat! Only the first ring will be used"),n=n[0]);var Pt=It([0,0]),ne=kt(n),fe=ne.getNorthWest().distanceTo(ne.getSouthWest())*ne.getNorthEast().distanceTo(ne.getNorthWest());fe<1700&&(Pt=_u(n));var sn=n.length,We=[];for(l=0;l<sn;l++){var wn=It(n[l]);We.push(o.project(It([wn.lat-Pt.lat,wn.lng-Pt.lng])))}for(l=0,h=0;l<sn-1;l++)h+=We[l].distanceTo(We[l+1])/2;if(h===0)ut=We[0];else for(l=0,b=0;l<sn-1;l++)if(B=We[l],Z=We[l+1],_=B.distanceTo(Z),b+=_,b>h){K=(b-h)/_,ut=[Z.x-K*(Z.x-B.x),Z.y-K*(Z.y-B.y)];break}var cn=o.unproject(V(ut));return It([cn.lat+Pt.lat,cn.lng+Pt.lng])}var em={__proto__:null,simplify:Bf,pointToSegmentDistance:Nf,closestPointOnSegment:$p,clipSegment:kf,_getEdgeIntersection:Bo,_getBitCode:Ji,_sqClosestPointOnSegment:vs,isFlat:Sn,_flat:zf,polylineCenter:Vf},yu={project:function(n){return new X(n.lng,n.lat)},unproject:function(n){return new qt(n.y,n.x)},bounds:new ct([-180,-90],[180,90])},Mu={R:6378137,R_MINOR:6356752314245179e-9,bounds:new ct([-2003750834279e-5,-1549657073972e-5],[2003750834279e-5,1876465623138e-5]),project:function(n){var o=Math.PI/180,l=this.R,h=n.lat*o,_=this.R_MINOR/l,b=Math.sqrt(1-_*_),B=b*Math.sin(h),Z=Math.tan(Math.PI/4-h/2)/Math.pow((1-B)/(1+B),b/2);return h=-l*Math.log(Math.max(Z,1e-10)),new X(n.lng*o*l,h)},unproject:function(n){for(var o=180/Math.PI,l=this.R,h=this.R_MINOR/l,_=Math.sqrt(1-h*h),b=Math.exp(-n.y/l),B=Math.PI/2-2*Math.atan(b),Z=0,K=.1,ut;Z<15&&Math.abs(K)>1e-7;Z++)ut=_*Math.sin(B),ut=Math.pow((1-ut)/(1+ut),_/2),K=Math.PI/2-2*Math.atan(b*ut)-B,B+=K;return new qt(B*o,n.x*o/l)}},nm={__proto__:null,LonLat:yu,Mercator:Mu,SphericalMercator:Rt},im=e({},st,{code:"EPSG:3395",projection:Mu,transformation:(function(){var n=.5/(Math.PI*Mu.R);return Bt(n,.5,-n,.5)})()}),Hf=e({},st,{code:"EPSG:4326",projection:yu,transformation:Bt(1/180,1,-1/180,.5)}),rm=e({},se,{projection:yu,transformation:Bt(1,0,-1,0),scale:function(n){return Math.pow(2,n)},zoom:function(n){return Math.log(n)/Math.LN2},distance:function(n,o){var l=o.lng-n.lng,h=o.lat-n.lat;return Math.sqrt(l*l+h*h)},infinite:!0});se.Earth=st,se.EPSG3395=im,se.EPSG3857=ee,se.EPSG900913=Be,se.EPSG4326=Hf,se.Simple=rm;var Dn=rt.extend({options:{pane:"overlayPane",attribution:null,bubblingMouseEvents:!0},addTo:function(n){return n.addLayer(this),this},remove:function(){return this.removeFrom(this._map||this._mapToAdd)},removeFrom:function(n){return n&&n.removeLayer(this),this},getPane:function(n){return this._map.getPane(n?this.options[n]||n:this.options.pane)},addInteractiveTarget:function(n){return this._map._targets[u(n)]=this,this},removeInteractiveTarget:function(n){return delete this._map._targets[u(n)],this},getAttribution:function(){return this.options.attribution},_layerAdd:function(n){var o=n.target;if(o.hasLayer(this)){if(this._map=o,this._zoomAnimated=o._zoomAnimated,this.getEvents){var l=this.getEvents();o.on(l,this),this.once("remove",function(){o.off(l,this)},this)}this.onAdd(o),this.fire("add"),o.fire("layeradd",{layer:this})}}});me.include({addLayer:function(n){if(!n._layerAdd)throw new Error("The provided object is not a Layer.");var o=u(n);return this._layers[o]?this:(this._layers[o]=n,n._mapToAdd=this,n.beforeAdd&&n.beforeAdd(this),this.whenReady(n._layerAdd,n),this)},removeLayer:function(n){var o=u(n);return this._layers[o]?(this._loaded&&n.onRemove(this),delete this._layers[o],this._loaded&&(this.fire("layerremove",{layer:n}),n.fire("remove")),n._map=n._mapToAdd=null,this):this},hasLayer:function(n){return u(n)in this._layers},eachLayer:function(n,o){for(var l in this._layers)n.call(o,this._layers[l]);return this},_addLayers:function(n){n=n?g(n)?n:[n]:[];for(var o=0,l=n.length;o<l;o++)this.addLayer(n[o])},_addZoomLimit:function(n){(!isNaN(n.options.maxZoom)||!isNaN(n.options.minZoom))&&(this._zoomBoundLayers[u(n)]=n,this._updateZoomLevels())},_removeZoomLimit:function(n){var o=u(n);this._zoomBoundLayers[o]&&(delete this._zoomBoundLayers[o],this._updateZoomLevels())},_updateZoomLevels:function(){var n=1/0,o=-1/0,l=this._getZoomSpan();for(var h in this._zoomBoundLayers){var _=this._zoomBoundLayers[h].options;n=_.minZoom===void 0?n:Math.min(n,_.minZoom),o=_.maxZoom===void 0?o:Math.max(o,_.maxZoom)}this._layersMaxZoom=o===-1/0?void 0:o,this._layersMinZoom=n===1/0?void 0:n,l!==this._getZoomSpan()&&this.fire("zoomlevelschange"),this.options.maxZoom===void 0&&this._layersMaxZoom&&this.getZoom()>this._layersMaxZoom&&this.setZoom(this._layersMaxZoom),this.options.minZoom===void 0&&this._layersMinZoom&&this.getZoom()<this._layersMinZoom&&this.setZoom(this._layersMinZoom)}});var Sr=Dn.extend({initialize:function(n,o){v(this,o),this._layers={};var l,h;if(n)for(l=0,h=n.length;l<h;l++)this.addLayer(n[l])},addLayer:function(n){var o=this.getLayerId(n);return this._layers[o]=n,this._map&&this._map.addLayer(n),this},removeLayer:function(n){var o=n in this._layers?n:this.getLayerId(n);return this._map&&this._layers[o]&&this._map.removeLayer(this._layers[o]),delete this._layers[o],this},hasLayer:function(n){var o=typeof n=="number"?n:this.getLayerId(n);return o in this._layers},clearLayers:function(){return this.eachLayer(this.removeLayer,this)},invoke:function(n){var o=Array.prototype.slice.call(arguments,1),l,h;for(l in this._layers)h=this._layers[l],h[n]&&h[n].apply(h,o);return this},onAdd:function(n){this.eachLayer(n.addLayer,n)},onRemove:function(n){this.eachLayer(n.removeLayer,n)},eachLayer:function(n,o){for(var l in this._layers)n.call(o,this._layers[l]);return this},getLayer:function(n){return this._layers[n]},getLayers:function(){var n=[];return this.eachLayer(n.push,n),n},setZIndex:function(n){return this.invoke("setZIndex",n)},getLayerId:function(n){return u(n)}}),sm=function(n,o){return new Sr(n,o)},ii=Sr.extend({addLayer:function(n){return this.hasLayer(n)?this:(n.addEventParent(this),Sr.prototype.addLayer.call(this,n),this.fire("layeradd",{layer:n}))},removeLayer:function(n){return this.hasLayer(n)?(n in this._layers&&(n=this._layers[n]),n.removeEventParent(this),Sr.prototype.removeLayer.call(this,n),this.fire("layerremove",{layer:n})):this},setStyle:function(n){return this.invoke("setStyle",n)},bringToFront:function(){return this.invoke("bringToFront")},bringToBack:function(){return this.invoke("bringToBack")},getBounds:function(){var n=new Et;for(var o in this._layers){var l=this._layers[o];n.extend(l.getBounds?l.getBounds():l.getLatLng())}return n}}),om=function(n,o){return new ii(n,o)},wr=G.extend({options:{popupAnchor:[0,0],tooltipAnchor:[0,0],crossOrigin:!1},initialize:function(n){v(this,n)},createIcon:function(n){return this._createIcon("icon",n)},createShadow:function(n){return this._createIcon("shadow",n)},_createIcon:function(n,o){var l=this._getIconUrl(n);if(!l){if(n==="icon")throw new Error("iconUrl not set in Icon options (see the docs).");return null}var h=this._createImg(l,o&&o.tagName==="IMG"?o:null);return this._setIconStyles(h,n),(this.options.crossOrigin||this.options.crossOrigin==="")&&(h.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),h},_setIconStyles:function(n,o){var l=this.options,h=l[o+"Size"];typeof h=="number"&&(h=[h,h]);var _=V(h),b=V(o==="shadow"&&l.shadowAnchor||l.iconAnchor||_&&_.divideBy(2,!0));n.className="leaflet-marker-"+o+" "+(l.className||""),b&&(n.style.marginLeft=-b.x+"px",n.style.marginTop=-b.y+"px"),_&&(n.style.width=_.x+"px",n.style.height=_.y+"px")},_createImg:function(n,o){return o=o||document.createElement("img"),o.src=n,o},_getIconUrl:function(n){return Ht.retina&&this.options[n+"RetinaUrl"]||this.options[n+"Url"]}});function am(n){return new wr(n)}var ys=wr.extend({options:{iconUrl:"marker-icon.png",iconRetinaUrl:"marker-icon-2x.png",shadowUrl:"marker-shadow.png",iconSize:[25,41],iconAnchor:[12,41],popupAnchor:[1,-34],tooltipAnchor:[16,-28],shadowSize:[41,41]},_getIconUrl:function(n){return typeof ys.imagePath!="string"&&(ys.imagePath=this._detectIconPath()),(this.options.imagePath||ys.imagePath)+wr.prototype._getIconUrl.call(this,n)},_stripUrl:function(n){var o=function(l,h,_){var b=h.exec(l);return b&&b[_]};return n=o(n,/^url\((['"])?(.+)\1\)$/,2),n&&o(n,/^(.*)marker-icon\.png$/,1)},_detectIconPath:function(){var n=Lt("div","leaflet-default-icon-path",document.body),o=Gt(n,"background-image")||Gt(n,"backgroundImage");if(document.body.removeChild(n),o=this._stripUrl(o),o)return o;var l=document.querySelector('link[href$="leaflet.css"]');return l?l.href.substring(0,l.href.length-11-1):""}}),Gf=qn.extend({initialize:function(n){this._marker=n},addHooks:function(){var n=this._marker._icon;this._draggable||(this._draggable=new wi(n,n,!0)),this._draggable.on({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).enable(),Ot(n,"leaflet-marker-draggable")},removeHooks:function(){this._draggable.off({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).disable(),this._marker._icon&&Jt(this._marker._icon,"leaflet-marker-draggable")},moved:function(){return this._draggable&&this._draggable._moved},_adjustPan:function(n){var o=this._marker,l=o._map,h=this._marker.options.autoPanSpeed,_=this._marker.options.autoPanPadding,b=Pe(o._icon),B=l.getPixelBounds(),Z=l.getPixelOrigin(),K=vt(B.min._subtract(Z).add(_),B.max._subtract(Z).subtract(_));if(!K.contains(b)){var ut=V((Math.max(K.max.x,b.x)-K.max.x)/(B.max.x-K.max.x)-(Math.min(K.min.x,b.x)-K.min.x)/(B.min.x-K.min.x),(Math.max(K.max.y,b.y)-K.max.y)/(B.max.y-K.max.y)-(Math.min(K.min.y,b.y)-K.min.y)/(B.min.y-K.min.y)).multiplyBy(h);l.panBy(ut,{animate:!1}),this._draggable._newPos._add(ut),this._draggable._startPos._add(ut),ge(o._icon,this._draggable._newPos),this._onDrag(n),this._panRequest=C(this._adjustPan.bind(this,n))}},_onDragStart:function(){this._oldLatLng=this._marker.getLatLng(),this._marker.closePopup&&this._marker.closePopup(),this._marker.fire("movestart").fire("dragstart")},_onPreDrag:function(n){this._marker.options.autoPan&&(E(this._panRequest),this._panRequest=C(this._adjustPan.bind(this,n)))},_onDrag:function(n){var o=this._marker,l=o._shadow,h=Pe(o._icon),_=o._map.layerPointToLatLng(h);l&&ge(l,h),o._latlng=_,n.latlng=_,n.oldLatLng=this._oldLatLng,o.fire("move",n).fire("drag",n)},_onDragEnd:function(n){E(this._panRequest),delete this._oldLatLng,this._marker.fire("moveend").fire("dragend",n)}}),No=Dn.extend({options:{icon:new ys,interactive:!0,keyboard:!0,title:"",alt:"Marker",zIndexOffset:0,opacity:1,riseOnHover:!1,riseOffset:250,pane:"markerPane",shadowPane:"shadowPane",bubblingMouseEvents:!1,autoPanOnFocus:!0,draggable:!1,autoPan:!1,autoPanPadding:[50,50],autoPanSpeed:10},initialize:function(n,o){v(this,o),this._latlng=It(n)},onAdd:function(n){this._zoomAnimated=this._zoomAnimated&&n.options.markerZoomAnimation,this._zoomAnimated&&n.on("zoomanim",this._animateZoom,this),this._initIcon(),this.update()},onRemove:function(n){this.dragging&&this.dragging.enabled()&&(this.options.draggable=!0,this.dragging.removeHooks()),delete this.dragging,this._zoomAnimated&&n.off("zoomanim",this._animateZoom,this),this._removeIcon(),this._removeShadow()},getEvents:function(){return{zoom:this.update,viewreset:this.update}},getLatLng:function(){return this._latlng},setLatLng:function(n){var o=this._latlng;return this._latlng=It(n),this.update(),this.fire("move",{oldLatLng:o,latlng:this._latlng})},setZIndexOffset:function(n){return this.options.zIndexOffset=n,this.update()},getIcon:function(){return this.options.icon},setIcon:function(n){return this.options.icon=n,this._map&&(this._initIcon(),this.update()),this._popup&&this.bindPopup(this._popup,this._popup.options),this},getElement:function(){return this._icon},update:function(){if(this._icon&&this._map){var n=this._map.latLngToLayerPoint(this._latlng).round();this._setPos(n)}return this},_initIcon:function(){var n=this.options,o="leaflet-zoom-"+(this._zoomAnimated?"animated":"hide"),l=n.icon.createIcon(this._icon),h=!1;l!==this._icon&&(this._icon&&this._removeIcon(),h=!0,n.title&&(l.title=n.title),l.tagName==="IMG"&&(l.alt=n.alt||"")),Ot(l,o),n.keyboard&&(l.tabIndex="0",l.setAttribute("role","button")),this._icon=l,n.riseOnHover&&this.on({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&ae(l,"focus",this._panOnFocus,this);var _=n.icon.createShadow(this._shadow),b=!1;_!==this._shadow&&(this._removeShadow(),b=!0),_&&(Ot(_,o),_.alt=""),this._shadow=_,n.opacity<1&&this._updateOpacity(),h&&this.getPane().appendChild(this._icon),this._initInteraction(),_&&b&&this.getPane(n.shadowPane).appendChild(this._shadow)},_removeIcon:function(){this.options.riseOnHover&&this.off({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&Ee(this._icon,"focus",this._panOnFocus,this),Qt(this._icon),this.removeInteractiveTarget(this._icon),this._icon=null},_removeShadow:function(){this._shadow&&Qt(this._shadow),this._shadow=null},_setPos:function(n){this._icon&&ge(this._icon,n),this._shadow&&ge(this._shadow,n),this._zIndex=n.y+this.options.zIndexOffset,this._resetZIndex()},_updateZIndex:function(n){this._icon&&(this._icon.style.zIndex=this._zIndex+n)},_animateZoom:function(n){var o=this._map._latLngToNewLayerPoint(this._latlng,n.zoom,n.center).round();this._setPos(o)},_initInteraction:function(){if(this.options.interactive&&(Ot(this._icon,"leaflet-interactive"),this.addInteractiveTarget(this._icon),Gf)){var n=this.options.draggable;this.dragging&&(n=this.dragging.enabled(),this.dragging.disable()),this.dragging=new Gf(this),n&&this.dragging.enable()}},setOpacity:function(n){return this.options.opacity=n,this._map&&this._updateOpacity(),this},_updateOpacity:function(){var n=this.options.opacity;this._icon&&Ae(this._icon,n),this._shadow&&Ae(this._shadow,n)},_bringToFront:function(){this._updateZIndex(this.options.riseOffset)},_resetZIndex:function(){this._updateZIndex(0)},_panOnFocus:function(){var n=this._map;if(n){var o=this.options.icon.options,l=o.iconSize?V(o.iconSize):V(0,0),h=o.iconAnchor?V(o.iconAnchor):V(0,0);n.panInside(this._latlng,{paddingTopLeft:h,paddingBottomRight:l.subtract(h)})}},_getPopupAnchor:function(){return this.options.icon.options.popupAnchor},_getTooltipAnchor:function(){return this.options.icon.options.tooltipAnchor}});function lm(n,o){return new No(n,o)}var bi=Dn.extend({options:{stroke:!0,color:"#3388ff",weight:3,opacity:1,lineCap:"round",lineJoin:"round",dashArray:null,dashOffset:null,fill:!1,fillColor:null,fillOpacity:.2,fillRule:"evenodd",interactive:!0,bubblingMouseEvents:!0},beforeAdd:function(n){this._renderer=n.getRenderer(this)},onAdd:function(){this._renderer._initPath(this),this._reset(),this._renderer._addPath(this)},onRemove:function(){this._renderer._removePath(this)},redraw:function(){return this._map&&this._renderer._updatePath(this),this},setStyle:function(n){return v(this,n),this._renderer&&(this._renderer._updateStyle(this),this.options.stroke&&n&&Object.prototype.hasOwnProperty.call(n,"weight")&&this._updateBounds()),this},bringToFront:function(){return this._renderer&&this._renderer._bringToFront(this),this},bringToBack:function(){return this._renderer&&this._renderer._bringToBack(this),this},getElement:function(){return this._path},_reset:function(){this._project(),this._update()},_clickTolerance:function(){return(this.options.stroke?this.options.weight/2:0)+(this._renderer.options.tolerance||0)}}),Oo=bi.extend({options:{fill:!0,radius:10},initialize:function(n,o){v(this,o),this._latlng=It(n),this._radius=this.options.radius},setLatLng:function(n){var o=this._latlng;return this._latlng=It(n),this.redraw(),this.fire("move",{oldLatLng:o,latlng:this._latlng})},getLatLng:function(){return this._latlng},setRadius:function(n){return this.options.radius=this._radius=n,this.redraw()},getRadius:function(){return this._radius},setStyle:function(n){var o=n&&n.radius||this._radius;return bi.prototype.setStyle.call(this,n),this.setRadius(o),this},_project:function(){this._point=this._map.latLngToLayerPoint(this._latlng),this._updateBounds()},_updateBounds:function(){var n=this._radius,o=this._radiusY||n,l=this._clickTolerance(),h=[n+l,o+l];this._pxBounds=new ct(this._point.subtract(h),this._point.add(h))},_update:function(){this._map&&this._updatePath()},_updatePath:function(){this._renderer._updateCircle(this)},_empty:function(){return this._radius&&!this._renderer._bounds.intersects(this._pxBounds)},_containsPoint:function(n){return n.distanceTo(this._point)<=this._radius+this._clickTolerance()}});function um(n,o){return new Oo(n,o)}var Su=Oo.extend({initialize:function(n,o,l){if(typeof o=="number"&&(o=e({},l,{radius:o})),v(this,o),this._latlng=It(n),isNaN(this.options.radius))throw new Error("Circle radius cannot be NaN");this._mRadius=this.options.radius},setRadius:function(n){return this._mRadius=n,this.redraw()},getRadius:function(){return this._mRadius},getBounds:function(){var n=[this._radius,this._radiusY||this._radius];return new Et(this._map.layerPointToLatLng(this._point.subtract(n)),this._map.layerPointToLatLng(this._point.add(n)))},setStyle:bi.prototype.setStyle,_project:function(){var n=this._latlng.lng,o=this._latlng.lat,l=this._map,h=l.options.crs;if(h.distance===st.distance){var _=Math.PI/180,b=this._mRadius/st.R/_,B=l.project([o+b,n]),Z=l.project([o-b,n]),K=B.add(Z).divideBy(2),ut=l.unproject(K).lat,Pt=Math.acos((Math.cos(b*_)-Math.sin(o*_)*Math.sin(ut*_))/(Math.cos(o*_)*Math.cos(ut*_)))/_;(isNaN(Pt)||Pt===0)&&(Pt=b/Math.cos(Math.PI/180*o)),this._point=K.subtract(l.getPixelOrigin()),this._radius=isNaN(Pt)?0:K.x-l.project([ut,n-Pt]).x,this._radiusY=K.y-B.y}else{var ne=h.unproject(h.project(this._latlng).subtract([this._mRadius,0]));this._point=l.latLngToLayerPoint(this._latlng),this._radius=this._point.x-l.latLngToLayerPoint(ne).x}this._updateBounds()}});function cm(n,o,l){return new Su(n,o,l)}var ri=bi.extend({options:{smoothFactor:1,noClip:!1},initialize:function(n,o){v(this,o),this._setLatLngs(n)},getLatLngs:function(){return this._latlngs},setLatLngs:function(n){return this._setLatLngs(n),this.redraw()},isEmpty:function(){return!this._latlngs.length},closestLayerPoint:function(n){for(var o=1/0,l=null,h=vs,_,b,B=0,Z=this._parts.length;B<Z;B++)for(var K=this._parts[B],ut=1,Pt=K.length;ut<Pt;ut++){_=K[ut-1],b=K[ut];var ne=h(n,_,b,!0);ne<o&&(o=ne,l=h(n,_,b))}return l&&(l.distance=Math.sqrt(o)),l},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return Vf(this._defaultShape(),this._map.options.crs)},getBounds:function(){return this._bounds},addLatLng:function(n,o){return o=o||this._defaultShape(),n=It(n),o.push(n),this._bounds.extend(n),this.redraw()},_setLatLngs:function(n){this._bounds=new Et,this._latlngs=this._convertLatLngs(n)},_defaultShape:function(){return Sn(this._latlngs)?this._latlngs:this._latlngs[0]},_convertLatLngs:function(n){for(var o=[],l=Sn(n),h=0,_=n.length;h<_;h++)l?(o[h]=It(n[h]),this._bounds.extend(o[h])):o[h]=this._convertLatLngs(n[h]);return o},_project:function(){var n=new ct;this._rings=[],this._projectLatlngs(this._latlngs,this._rings,n),this._bounds.isValid()&&n.isValid()&&(this._rawPxBounds=n,this._updateBounds())},_updateBounds:function(){var n=this._clickTolerance(),o=new X(n,n);this._rawPxBounds&&(this._pxBounds=new ct([this._rawPxBounds.min.subtract(o),this._rawPxBounds.max.add(o)]))},_projectLatlngs:function(n,o,l){var h=n[0]instanceof qt,_=n.length,b,B;if(h){for(B=[],b=0;b<_;b++)B[b]=this._map.latLngToLayerPoint(n[b]),l.extend(B[b]);o.push(B)}else for(b=0;b<_;b++)this._projectLatlngs(n[b],o,l)},_clipPoints:function(){var n=this._renderer._bounds;if(this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(n))){if(this.options.noClip){this._parts=this._rings;return}var o=this._parts,l,h,_,b,B,Z,K;for(l=0,_=0,b=this._rings.length;l<b;l++)for(K=this._rings[l],h=0,B=K.length;h<B-1;h++)Z=kf(K[h],K[h+1],n,h,!0),Z&&(o[_]=o[_]||[],o[_].push(Z[0]),(Z[1]!==K[h+1]||h===B-2)&&(o[_].push(Z[1]),_++))}},_simplifyPoints:function(){for(var n=this._parts,o=this.options.smoothFactor,l=0,h=n.length;l<h;l++)n[l]=Bf(n[l],o)},_update:function(){this._map&&(this._clipPoints(),this._simplifyPoints(),this._updatePath())},_updatePath:function(){this._renderer._updatePoly(this)},_containsPoint:function(n,o){var l,h,_,b,B,Z,K=this._clickTolerance();if(!this._pxBounds||!this._pxBounds.contains(n))return!1;for(l=0,b=this._parts.length;l<b;l++)for(Z=this._parts[l],h=0,B=Z.length,_=B-1;h<B;_=h++)if(!(!o&&h===0)&&Nf(n,Z[_],Z[h])<=K)return!0;return!1}});function fm(n,o){return new ri(n,o)}ri._flat=zf;var br=ri.extend({options:{fill:!0},isEmpty:function(){return!this._latlngs.length||!this._latlngs[0].length},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return Uf(this._defaultShape(),this._map.options.crs)},_convertLatLngs:function(n){var o=ri.prototype._convertLatLngs.call(this,n),l=o.length;return l>=2&&o[0]instanceof qt&&o[0].equals(o[l-1])&&o.pop(),o},_setLatLngs:function(n){ri.prototype._setLatLngs.call(this,n),Sn(this._latlngs)&&(this._latlngs=[this._latlngs])},_defaultShape:function(){return Sn(this._latlngs[0])?this._latlngs[0]:this._latlngs[0][0]},_clipPoints:function(){var n=this._renderer._bounds,o=this.options.weight,l=new X(o,o);if(n=new ct(n.min.subtract(l),n.max.add(l)),this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(n))){if(this.options.noClip){this._parts=this._rings;return}for(var h=0,_=this._rings.length,b;h<_;h++)b=Ff(this._rings[h],n,!0),b.length&&this._parts.push(b)}},_updatePath:function(){this._renderer._updatePoly(this,!0)},_containsPoint:function(n){var o=!1,l,h,_,b,B,Z,K,ut;if(!this._pxBounds||!this._pxBounds.contains(n))return!1;for(b=0,K=this._parts.length;b<K;b++)for(l=this._parts[b],B=0,ut=l.length,Z=ut-1;B<ut;Z=B++)h=l[B],_=l[Z],h.y>n.y!=_.y>n.y&&n.x<(_.x-h.x)*(n.y-h.y)/(_.y-h.y)+h.x&&(o=!o);return o||ri.prototype._containsPoint.call(this,n,!0)}});function hm(n,o){return new br(n,o)}var si=ii.extend({initialize:function(n,o){v(this,o),this._layers={},n&&this.addData(n)},addData:function(n){var o=g(n)?n:n.features,l,h,_;if(o){for(l=0,h=o.length;l<h;l++)_=o[l],(_.geometries||_.geometry||_.features||_.coordinates)&&this.addData(_);return this}var b=this.options;if(b.filter&&!b.filter(n))return this;var B=ko(n,b);return B?(B.feature=Ho(n),B.defaultOptions=B.options,this.resetStyle(B),b.onEachFeature&&b.onEachFeature(n,B),this.addLayer(B)):this},resetStyle:function(n){return n===void 0?this.eachLayer(this.resetStyle,this):(n.options=e({},n.defaultOptions),this._setLayerStyle(n,this.options.style),this)},setStyle:function(n){return this.eachLayer(function(o){this._setLayerStyle(o,n)},this)},_setLayerStyle:function(n,o){n.setStyle&&(typeof o=="function"&&(o=o(n.feature)),n.setStyle(o))}});function ko(n,o){var l=n.type==="Feature"?n.geometry:n,h=l?l.coordinates:null,_=[],b=o&&o.pointToLayer,B=o&&o.coordsToLatLng||wu,Z,K,ut,Pt;if(!h&&!l)return null;switch(l.type){case"Point":return Z=B(h),Wf(b,n,Z,o);case"MultiPoint":for(ut=0,Pt=h.length;ut<Pt;ut++)Z=B(h[ut]),_.push(Wf(b,n,Z,o));return new ii(_);case"LineString":case"MultiLineString":return K=zo(h,l.type==="LineString"?0:1,B),new ri(K,o);case"Polygon":case"MultiPolygon":return K=zo(h,l.type==="Polygon"?1:2,B),new br(K,o);case"GeometryCollection":for(ut=0,Pt=l.geometries.length;ut<Pt;ut++){var ne=ko({geometry:l.geometries[ut],type:"Feature",properties:n.properties},o);ne&&_.push(ne)}return new ii(_);case"FeatureCollection":for(ut=0,Pt=l.features.length;ut<Pt;ut++){var fe=ko(l.features[ut],o);fe&&_.push(fe)}return new ii(_);default:throw new Error("Invalid GeoJSON object.")}}function Wf(n,o,l,h){return n?n(o,l):new No(l,h&&h.markersInheritOptions&&h)}function wu(n){return new qt(n[1],n[0],n[2])}function zo(n,o,l){for(var h=[],_=0,b=n.length,B;_<b;_++)B=o?zo(n[_],o-1,l):(l||wu)(n[_]),h.push(B);return h}function bu(n,o){return n=It(n),n.alt!==void 0?[p(n.lng,o),p(n.lat,o),p(n.alt,o)]:[p(n.lng,o),p(n.lat,o)]}function Vo(n,o,l,h){for(var _=[],b=0,B=n.length;b<B;b++)_.push(o?Vo(n[b],Sn(n[b])?0:o-1,l,h):bu(n[b],h));return!o&&l&&_.length>0&&_.push(_[0].slice()),_}function Tr(n,o){return n.feature?e({},n.feature,{geometry:o}):Ho(o)}function Ho(n){return n.type==="Feature"||n.type==="FeatureCollection"?n:{type:"Feature",properties:{},geometry:n}}var Tu={toGeoJSON:function(n){return Tr(this,{type:"Point",coordinates:bu(this.getLatLng(),n)})}};No.include(Tu),Su.include(Tu),Oo.include(Tu),ri.include({toGeoJSON:function(n){var o=!Sn(this._latlngs),l=Vo(this._latlngs,o?1:0,!1,n);return Tr(this,{type:(o?"Multi":"")+"LineString",coordinates:l})}}),br.include({toGeoJSON:function(n){var o=!Sn(this._latlngs),l=o&&!Sn(this._latlngs[0]),h=Vo(this._latlngs,l?2:o?1:0,!0,n);return o||(h=[h]),Tr(this,{type:(l?"Multi":"")+"Polygon",coordinates:h})}}),Sr.include({toMultiPoint:function(n){var o=[];return this.eachLayer(function(l){o.push(l.toGeoJSON(n).geometry.coordinates)}),Tr(this,{type:"MultiPoint",coordinates:o})},toGeoJSON:function(n){var o=this.feature&&this.feature.geometry&&this.feature.geometry.type;if(o==="MultiPoint")return this.toMultiPoint(n);var l=o==="GeometryCollection",h=[];return this.eachLayer(function(_){if(_.toGeoJSON){var b=_.toGeoJSON(n);if(l)h.push(b.geometry);else{var B=Ho(b);B.type==="FeatureCollection"?h.push.apply(h,B.features):h.push(B)}}}),l?Tr(this,{geometries:h,type:"GeometryCollection"}):{type:"FeatureCollection",features:h}}});function qf(n,o){return new si(n,o)}var dm=qf,Go=Dn.extend({options:{opacity:1,alt:"",interactive:!1,crossOrigin:!1,errorOverlayUrl:"",zIndex:1,className:""},initialize:function(n,o,l){this._url=n,this._bounds=kt(o),v(this,l)},onAdd:function(){this._image||(this._initImage(),this.options.opacity<1&&this._updateOpacity()),this.options.interactive&&(Ot(this._image,"leaflet-interactive"),this.addInteractiveTarget(this._image)),this.getPane().appendChild(this._image),this._reset()},onRemove:function(){Qt(this._image),this.options.interactive&&this.removeInteractiveTarget(this._image)},setOpacity:function(n){return this.options.opacity=n,this._image&&this._updateOpacity(),this},setStyle:function(n){return n.opacity&&this.setOpacity(n.opacity),this},bringToFront:function(){return this._map&&ve(this._image),this},bringToBack:function(){return this._map&&pe(this._image),this},setUrl:function(n){return this._url=n,this._image&&(this._image.src=n),this},setBounds:function(n){return this._bounds=kt(n),this._map&&this._reset(),this},getEvents:function(){var n={zoom:this._reset,viewreset:this._reset};return this._zoomAnimated&&(n.zoomanim=this._animateZoom),n},setZIndex:function(n){return this.options.zIndex=n,this._updateZIndex(),this},getBounds:function(){return this._bounds},getElement:function(){return this._image},_initImage:function(){var n=this._url.tagName==="IMG",o=this._image=n?this._url:Lt("img");if(Ot(o,"leaflet-image-layer"),this._zoomAnimated&&Ot(o,"leaflet-zoom-animated"),this.options.className&&Ot(o,this.options.className),o.onselectstart=f,o.onmousemove=f,o.onload=s(this.fire,this,"load"),o.onerror=s(this._overlayOnError,this,"error"),(this.options.crossOrigin||this.options.crossOrigin==="")&&(o.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),this.options.zIndex&&this._updateZIndex(),n){this._url=o.src;return}o.src=this._url,o.alt=this.options.alt},_animateZoom:function(n){var o=this._map.getZoomScale(n.zoom),l=this._map._latLngBoundsToNewLayerBounds(this._bounds,n.zoom,n.center).min;Ne(this._image,l,o)},_reset:function(){var n=this._image,o=new ct(this._map.latLngToLayerPoint(this._bounds.getNorthWest()),this._map.latLngToLayerPoint(this._bounds.getSouthEast())),l=o.getSize();ge(n,o.min),n.style.width=l.x+"px",n.style.height=l.y+"px"},_updateOpacity:function(){Ae(this._image,this.options.opacity)},_updateZIndex:function(){this._image&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._image.style.zIndex=this.options.zIndex)},_overlayOnError:function(){this.fire("error");var n=this.options.errorOverlayUrl;n&&this._url!==n&&(this._url=n,this._image.src=n)},getCenter:function(){return this._bounds.getCenter()}}),pm=function(n,o,l){return new Go(n,o,l)},Xf=Go.extend({options:{autoplay:!0,loop:!0,keepAspectRatio:!0,muted:!1,playsInline:!0},_initImage:function(){var n=this._url.tagName==="VIDEO",o=this._image=n?this._url:Lt("video");if(Ot(o,"leaflet-image-layer"),this._zoomAnimated&&Ot(o,"leaflet-zoom-animated"),this.options.className&&Ot(o,this.options.className),o.onselectstart=f,o.onmousemove=f,o.onloadeddata=s(this.fire,this,"load"),n){for(var l=o.getElementsByTagName("source"),h=[],_=0;_<l.length;_++)h.push(l[_].src);this._url=l.length>0?h:[o.src];return}g(this._url)||(this._url=[this._url]),!this.options.keepAspectRatio&&Object.prototype.hasOwnProperty.call(o.style,"objectFit")&&(o.style.objectFit="fill"),o.autoplay=!!this.options.autoplay,o.loop=!!this.options.loop,o.muted=!!this.options.muted,o.playsInline=!!this.options.playsInline;for(var b=0;b<this._url.length;b++){var B=Lt("source");B.src=this._url[b],o.appendChild(B)}}});function mm(n,o,l){return new Xf(n,o,l)}var Zf=Go.extend({_initImage:function(){var n=this._image=this._url;Ot(n,"leaflet-image-layer"),this._zoomAnimated&&Ot(n,"leaflet-zoom-animated"),this.options.className&&Ot(n,this.options.className),n.onselectstart=f,n.onmousemove=f}});function gm(n,o,l){return new Zf(n,o,l)}var Xn=Dn.extend({options:{interactive:!1,offset:[0,0],className:"",pane:void 0,content:""},initialize:function(n,o){n&&(n instanceof qt||g(n))?(this._latlng=It(n),v(this,o)):(v(this,n),this._source=o),this.options.content&&(this._content=this.options.content)},openOn:function(n){return n=arguments.length?n:this._source._map,n.hasLayer(this)||n.addLayer(this),this},close:function(){return this._map&&this._map.removeLayer(this),this},toggle:function(n){return this._map?this.close():(arguments.length?this._source=n:n=this._source,this._prepareOpen(),this.openOn(n._map)),this},onAdd:function(n){this._zoomAnimated=n._zoomAnimated,this._container||this._initLayout(),n._fadeAnimated&&Ae(this._container,0),clearTimeout(this._removeTimeout),this.getPane().appendChild(this._container),this.update(),n._fadeAnimated&&Ae(this._container,1),this.bringToFront(),this.options.interactive&&(Ot(this._container,"leaflet-interactive"),this.addInteractiveTarget(this._container))},onRemove:function(n){n._fadeAnimated?(Ae(this._container,0),this._removeTimeout=setTimeout(s(Qt,void 0,this._container),200)):Qt(this._container),this.options.interactive&&(Jt(this._container,"leaflet-interactive"),this.removeInteractiveTarget(this._container))},getLatLng:function(){return this._latlng},setLatLng:function(n){return this._latlng=It(n),this._map&&(this._updatePosition(),this._adjustPan()),this},getContent:function(){return this._content},setContent:function(n){return this._content=n,this.update(),this},getElement:function(){return this._container},update:function(){this._map&&(this._container.style.visibility="hidden",this._updateContent(),this._updateLayout(),this._updatePosition(),this._container.style.visibility="",this._adjustPan())},getEvents:function(){var n={zoom:this._updatePosition,viewreset:this._updatePosition};return this._zoomAnimated&&(n.zoomanim=this._animateZoom),n},isOpen:function(){return!!this._map&&this._map.hasLayer(this)},bringToFront:function(){return this._map&&ve(this._container),this},bringToBack:function(){return this._map&&pe(this._container),this},_prepareOpen:function(n){var o=this._source;if(!o._map)return!1;if(o instanceof ii){o=null;var l=this._source._layers;for(var h in l)if(l[h]._map){o=l[h];break}if(!o)return!1;this._source=o}if(!n)if(o.getCenter)n=o.getCenter();else if(o.getLatLng)n=o.getLatLng();else if(o.getBounds)n=o.getBounds().getCenter();else throw new Error("Unable to get source layer LatLng.");return this.setLatLng(n),this._map&&this.update(),!0},_updateContent:function(){if(this._content){var n=this._contentNode,o=typeof this._content=="function"?this._content(this._source||this):this._content;if(typeof o=="string")n.innerHTML=o;else{for(;n.hasChildNodes();)n.removeChild(n.firstChild);n.appendChild(o)}this.fire("contentupdate")}},_updatePosition:function(){if(this._map){var n=this._map.latLngToLayerPoint(this._latlng),o=V(this.options.offset),l=this._getAnchor();this._zoomAnimated?ge(this._container,n.add(l)):o=o.add(n).add(l);var h=this._containerBottom=-o.y,_=this._containerLeft=-Math.round(this._containerWidth/2)+o.x;this._container.style.bottom=h+"px",this._container.style.left=_+"px"}},_getAnchor:function(){return[0,0]}});me.include({_initOverlay:function(n,o,l,h){var _=o;return _ instanceof n||(_=new n(h).setContent(o)),l&&_.setLatLng(l),_}}),Dn.include({_initOverlay:function(n,o,l,h){var _=l;return _ instanceof n?(v(_,h),_._source=this):(_=o&&!h?o:new n(h,this),_.setContent(l)),_}});var Wo=Xn.extend({options:{pane:"popupPane",offset:[0,7],maxWidth:300,minWidth:50,maxHeight:null,autoPan:!0,autoPanPaddingTopLeft:null,autoPanPaddingBottomRight:null,autoPanPadding:[5,5],keepInView:!1,closeButton:!0,autoClose:!0,closeOnEscapeKey:!0,className:""},openOn:function(n){return n=arguments.length?n:this._source._map,!n.hasLayer(this)&&n._popup&&n._popup.options.autoClose&&n.removeLayer(n._popup),n._popup=this,Xn.prototype.openOn.call(this,n)},onAdd:function(n){Xn.prototype.onAdd.call(this,n),n.fire("popupopen",{popup:this}),this._source&&(this._source.fire("popupopen",{popup:this},!0),this._source instanceof bi||this._source.on("preclick",Zi))},onRemove:function(n){Xn.prototype.onRemove.call(this,n),n.fire("popupclose",{popup:this}),this._source&&(this._source.fire("popupclose",{popup:this},!0),this._source instanceof bi||this._source.off("preclick",Zi))},getEvents:function(){var n=Xn.prototype.getEvents.call(this);return(this.options.closeOnClick!==void 0?this.options.closeOnClick:this._map.options.closePopupOnClick)&&(n.preclick=this.close),this.options.keepInView&&(n.moveend=this._adjustPan),n},_initLayout:function(){var n="leaflet-popup",o=this._container=Lt("div",n+" "+(this.options.className||"")+" leaflet-zoom-animated"),l=this._wrapper=Lt("div",n+"-content-wrapper",o);if(this._contentNode=Lt("div",n+"-content",l),xs(o),pu(this._contentNode),ae(o,"contextmenu",Zi),this._tipContainer=Lt("div",n+"-tip-container",o),this._tip=Lt("div",n+"-tip",this._tipContainer),this.options.closeButton){var h=this._closeButton=Lt("a",n+"-close-button",o);h.setAttribute("role","button"),h.setAttribute("aria-label","Close popup"),h.href="#close",h.innerHTML='<span aria-hidden="true">&#215;</span>',ae(h,"click",function(_){Je(_),this.close()},this)}},_updateLayout:function(){var n=this._contentNode,o=n.style;o.width="",o.whiteSpace="nowrap";var l=n.offsetWidth;l=Math.min(l,this.options.maxWidth),l=Math.max(l,this.options.minWidth),o.width=l+1+"px",o.whiteSpace="",o.height="";var h=n.offsetHeight,_=this.options.maxHeight,b="leaflet-popup-scrolled";_&&h>_?(o.height=_+"px",Ot(n,b)):Jt(n,b),this._containerWidth=this._container.offsetWidth},_animateZoom:function(n){var o=this._map._latLngToNewLayerPoint(this._latlng,n.zoom,n.center),l=this._getAnchor();ge(this._container,o.add(l))},_adjustPan:function(){if(this.options.autoPan){if(this._map._panAnim&&this._map._panAnim.stop(),this._autopanning){this._autopanning=!1;return}var n=this._map,o=parseInt(Gt(this._container,"marginBottom"),10)||0,l=this._container.offsetHeight+o,h=this._containerWidth,_=new X(this._containerLeft,-l-this._containerBottom);_._add(Pe(this._container));var b=n.layerPointToContainerPoint(_),B=V(this.options.autoPanPadding),Z=V(this.options.autoPanPaddingTopLeft||B),K=V(this.options.autoPanPaddingBottomRight||B),ut=n.getSize(),Pt=0,ne=0;b.x+h+K.x>ut.x&&(Pt=b.x+h-ut.x+K.x),b.x-Pt-Z.x<0&&(Pt=b.x-Z.x),b.y+l+K.y>ut.y&&(ne=b.y+l-ut.y+K.y),b.y-ne-Z.y<0&&(ne=b.y-Z.y),(Pt||ne)&&(this.options.keepInView&&(this._autopanning=!0),n.fire("autopanstart").panBy([Pt,ne]))}},_getAnchor:function(){return V(this._source&&this._source._getPopupAnchor?this._source._getPopupAnchor():[0,0])}}),xm=function(n,o){return new Wo(n,o)};me.mergeOptions({closePopupOnClick:!0}),me.include({openPopup:function(n,o,l){return this._initOverlay(Wo,n,o,l).openOn(this),this},closePopup:function(n){return n=arguments.length?n:this._popup,n&&n.close(),this}}),Dn.include({bindPopup:function(n,o){return this._popup=this._initOverlay(Wo,this._popup,n,o),this._popupHandlersAdded||(this.on({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!0),this},unbindPopup:function(){return this._popup&&(this.off({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!1,this._popup=null),this},openPopup:function(n){return this._popup&&(this instanceof ii||(this._popup._source=this),this._popup._prepareOpen(n||this._latlng)&&this._popup.openOn(this._map)),this},closePopup:function(){return this._popup&&this._popup.close(),this},togglePopup:function(){return this._popup&&this._popup.toggle(this),this},isPopupOpen:function(){return this._popup?this._popup.isOpen():!1},setPopupContent:function(n){return this._popup&&this._popup.setContent(n),this},getPopup:function(){return this._popup},_openPopup:function(n){if(!(!this._popup||!this._map)){Yi(n);var o=n.layer||n.target;if(this._popup._source===o&&!(o instanceof bi)){this._map.hasLayer(this._popup)?this.closePopup():this.openPopup(n.latlng);return}this._popup._source=o,this.openPopup(n.latlng)}},_movePopup:function(n){this._popup.setLatLng(n.latlng)},_onKeyPress:function(n){n.originalEvent.keyCode===13&&this._openPopup(n)}});var qo=Xn.extend({options:{pane:"tooltipPane",offset:[0,0],direction:"auto",permanent:!1,sticky:!1,opacity:.9},onAdd:function(n){Xn.prototype.onAdd.call(this,n),this.setOpacity(this.options.opacity),n.fire("tooltipopen",{tooltip:this}),this._source&&(this.addEventParent(this._source),this._source.fire("tooltipopen",{tooltip:this},!0))},onRemove:function(n){Xn.prototype.onRemove.call(this,n),n.fire("tooltipclose",{tooltip:this}),this._source&&(this.removeEventParent(this._source),this._source.fire("tooltipclose",{tooltip:this},!0))},getEvents:function(){var n=Xn.prototype.getEvents.call(this);return this.options.permanent||(n.preclick=this.close),n},_initLayout:function(){var n="leaflet-tooltip",o=n+" "+(this.options.className||"")+" leaflet-zoom-"+(this._zoomAnimated?"animated":"hide");this._contentNode=this._container=Lt("div",o),this._container.setAttribute("role","tooltip"),this._container.setAttribute("id","leaflet-tooltip-"+u(this))},_updateLayout:function(){},_adjustPan:function(){},_setPosition:function(n){var o,l,h=this._map,_=this._container,b=h.latLngToContainerPoint(h.getCenter()),B=h.layerPointToContainerPoint(n),Z=this.options.direction,K=_.offsetWidth,ut=_.offsetHeight,Pt=V(this.options.offset),ne=this._getAnchor();Z==="top"?(o=K/2,l=ut):Z==="bottom"?(o=K/2,l=0):Z==="center"?(o=K/2,l=ut/2):Z==="right"?(o=0,l=ut/2):Z==="left"?(o=K,l=ut/2):B.x<b.x?(Z="right",o=0,l=ut/2):(Z="left",o=K+(Pt.x+ne.x)*2,l=ut/2),n=n.subtract(V(o,l,!0)).add(Pt).add(ne),Jt(_,"leaflet-tooltip-right"),Jt(_,"leaflet-tooltip-left"),Jt(_,"leaflet-tooltip-top"),Jt(_,"leaflet-tooltip-bottom"),Ot(_,"leaflet-tooltip-"+Z),ge(_,n)},_updatePosition:function(){var n=this._map.latLngToLayerPoint(this._latlng);this._setPosition(n)},setOpacity:function(n){this.options.opacity=n,this._container&&Ae(this._container,n)},_animateZoom:function(n){var o=this._map._latLngToNewLayerPoint(this._latlng,n.zoom,n.center);this._setPosition(o)},_getAnchor:function(){return V(this._source&&this._source._getTooltipAnchor&&!this.options.sticky?this._source._getTooltipAnchor():[0,0])}}),_m=function(n,o){return new qo(n,o)};me.include({openTooltip:function(n,o,l){return this._initOverlay(qo,n,o,l).openOn(this),this},closeTooltip:function(n){return n.close(),this}}),Dn.include({bindTooltip:function(n,o){return this._tooltip&&this.isTooltipOpen()&&this.unbindTooltip(),this._tooltip=this._initOverlay(qo,this._tooltip,n,o),this._initTooltipInteractions(),this._tooltip.options.permanent&&this._map&&this._map.hasLayer(this)&&this.openTooltip(),this},unbindTooltip:function(){return this._tooltip&&(this._initTooltipInteractions(!0),this.closeTooltip(),this._tooltip=null),this},_initTooltipInteractions:function(n){if(!(!n&&this._tooltipHandlersAdded)){var o=n?"off":"on",l={remove:this.closeTooltip,move:this._moveTooltip};this._tooltip.options.permanent?l.add=this._openTooltip:(l.mouseover=this._openTooltip,l.mouseout=this.closeTooltip,l.click=this._openTooltip,this._map?this._addFocusListeners():l.add=this._addFocusListeners),this._tooltip.options.sticky&&(l.mousemove=this._moveTooltip),this[o](l),this._tooltipHandlersAdded=!n}},openTooltip:function(n){return this._tooltip&&(this instanceof ii||(this._tooltip._source=this),this._tooltip._prepareOpen(n)&&(this._tooltip.openOn(this._map),this.getElement?this._setAriaDescribedByOnLayer(this):this.eachLayer&&this.eachLayer(this._setAriaDescribedByOnLayer,this))),this},closeTooltip:function(){if(this._tooltip)return this._tooltip.close()},toggleTooltip:function(){return this._tooltip&&this._tooltip.toggle(this),this},isTooltipOpen:function(){return this._tooltip.isOpen()},setTooltipContent:function(n){return this._tooltip&&this._tooltip.setContent(n),this},getTooltip:function(){return this._tooltip},_addFocusListeners:function(){this.getElement?this._addFocusListenersOnLayer(this):this.eachLayer&&this.eachLayer(this._addFocusListenersOnLayer,this)},_addFocusListenersOnLayer:function(n){var o=typeof n.getElement=="function"&&n.getElement();o&&(ae(o,"focus",function(){this._tooltip._source=n,this.openTooltip()},this),ae(o,"blur",this.closeTooltip,this))},_setAriaDescribedByOnLayer:function(n){var o=typeof n.getElement=="function"&&n.getElement();o&&o.setAttribute("aria-describedby",this._tooltip._container.id)},_openTooltip:function(n){if(!(!this._tooltip||!this._map)){if(this._map.dragging&&this._map.dragging.moving()&&!this._openOnceFlag){this._openOnceFlag=!0;var o=this;this._map.once("moveend",function(){o._openOnceFlag=!1,o._openTooltip(n)});return}this._tooltip._source=n.layer||n.target,this.openTooltip(this._tooltip.options.sticky?n.latlng:void 0)}},_moveTooltip:function(n){var o=n.latlng,l,h;this._tooltip.options.sticky&&n.originalEvent&&(l=this._map.mouseEventToContainerPoint(n.originalEvent),h=this._map.containerPointToLayerPoint(l),o=this._map.layerPointToLatLng(h)),this._tooltip.setLatLng(o)}});var Yf=wr.extend({options:{iconSize:[12,12],html:!1,bgPos:null,className:"leaflet-div-icon"},createIcon:function(n){var o=n&&n.tagName==="DIV"?n:document.createElement("div"),l=this.options;if(l.html instanceof Element?(Te(o),o.appendChild(l.html)):o.innerHTML=l.html!==!1?l.html:"",l.bgPos){var h=V(l.bgPos);o.style.backgroundPosition=-h.x+"px "+-h.y+"px"}return this._setIconStyles(o,"icon"),o},createShadow:function(){return null}});function vm(n){return new Yf(n)}wr.Default=ys;var Ms=Dn.extend({options:{tileSize:256,opacity:1,updateWhenIdle:Ht.mobile,updateWhenZooming:!0,updateInterval:200,zIndex:1,bounds:null,minZoom:0,maxZoom:void 0,maxNativeZoom:void 0,minNativeZoom:void 0,noWrap:!1,pane:"tilePane",className:"",keepBuffer:2},initialize:function(n){v(this,n)},onAdd:function(){this._initContainer(),this._levels={},this._tiles={},this._resetView()},beforeAdd:function(n){n._addZoomLimit(this)},onRemove:function(n){this._removeAllTiles(),Qt(this._container),n._removeZoomLimit(this),this._container=null,this._tileZoom=void 0},bringToFront:function(){return this._map&&(ve(this._container),this._setAutoZIndex(Math.max)),this},bringToBack:function(){return this._map&&(pe(this._container),this._setAutoZIndex(Math.min)),this},getContainer:function(){return this._container},setOpacity:function(n){return this.options.opacity=n,this._updateOpacity(),this},setZIndex:function(n){return this.options.zIndex=n,this._updateZIndex(),this},isLoading:function(){return this._loading},redraw:function(){if(this._map){this._removeAllTiles();var n=this._clampZoom(this._map.getZoom());n!==this._tileZoom&&(this._tileZoom=n,this._updateLevels()),this._update()}return this},getEvents:function(){var n={viewprereset:this._invalidateAll,viewreset:this._resetView,zoom:this._resetView,moveend:this._onMoveEnd};return this.options.updateWhenIdle||(this._onMove||(this._onMove=c(this._onMoveEnd,this.options.updateInterval,this)),n.move=this._onMove),this._zoomAnimated&&(n.zoomanim=this._animateZoom),n},createTile:function(){return document.createElement("div")},getTileSize:function(){var n=this.options.tileSize;return n instanceof X?n:new X(n,n)},_updateZIndex:function(){this._container&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._container.style.zIndex=this.options.zIndex)},_setAutoZIndex:function(n){for(var o=this.getPane().children,l=-n(-1/0,1/0),h=0,_=o.length,b;h<_;h++)b=o[h].style.zIndex,o[h]!==this._container&&b&&(l=n(l,+b));isFinite(l)&&(this.options.zIndex=l+n(-1,1),this._updateZIndex())},_updateOpacity:function(){if(this._map&&!Ht.ielt9){Ae(this._container,this.options.opacity);var n=+new Date,o=!1,l=!1;for(var h in this._tiles){var _=this._tiles[h];if(!(!_.current||!_.loaded)){var b=Math.min(1,(n-_.loaded)/200);Ae(_.el,b),b<1?o=!0:(_.active?l=!0:this._onOpaqueTile(_),_.active=!0)}}l&&!this._noPrune&&this._pruneTiles(),o&&(E(this._fadeFrame),this._fadeFrame=C(this._updateOpacity,this))}},_onOpaqueTile:f,_initContainer:function(){this._container||(this._container=Lt("div","leaflet-layer "+(this.options.className||"")),this._updateZIndex(),this.options.opacity<1&&this._updateOpacity(),this.getPane().appendChild(this._container))},_updateLevels:function(){var n=this._tileZoom,o=this.options.maxZoom;if(n!==void 0){for(var l in this._levels)l=Number(l),this._levels[l].el.children.length||l===n?(this._levels[l].el.style.zIndex=o-Math.abs(n-l),this._onUpdateLevel(l)):(Qt(this._levels[l].el),this._removeTilesAtZoom(l),this._onRemoveLevel(l),delete this._levels[l]);var h=this._levels[n],_=this._map;return h||(h=this._levels[n]={},h.el=Lt("div","leaflet-tile-container leaflet-zoom-animated",this._container),h.el.style.zIndex=o,h.origin=_.project(_.unproject(_.getPixelOrigin()),n).round(),h.zoom=n,this._setZoomTransform(h,_.getCenter(),_.getZoom()),f(h.el.offsetWidth),this._onCreateLevel(h)),this._level=h,h}},_onUpdateLevel:f,_onRemoveLevel:f,_onCreateLevel:f,_pruneTiles:function(){if(this._map){var n,o,l=this._map.getZoom();if(l>this.options.maxZoom||l<this.options.minZoom){this._removeAllTiles();return}for(n in this._tiles)o=this._tiles[n],o.retain=o.current;for(n in this._tiles)if(o=this._tiles[n],o.current&&!o.active){var h=o.coords;this._retainParent(h.x,h.y,h.z,h.z-5)||this._retainChildren(h.x,h.y,h.z,h.z+2)}for(n in this._tiles)this._tiles[n].retain||this._removeTile(n)}},_removeTilesAtZoom:function(n){for(var o in this._tiles)this._tiles[o].coords.z===n&&this._removeTile(o)},_removeAllTiles:function(){for(var n in this._tiles)this._removeTile(n)},_invalidateAll:function(){for(var n in this._levels)Qt(this._levels[n].el),this._onRemoveLevel(Number(n)),delete this._levels[n];this._removeAllTiles(),this._tileZoom=void 0},_retainParent:function(n,o,l,h){var _=Math.floor(n/2),b=Math.floor(o/2),B=l-1,Z=new X(+_,+b);Z.z=+B;var K=this._tileCoordsToKey(Z),ut=this._tiles[K];return ut&&ut.active?(ut.retain=!0,!0):(ut&&ut.loaded&&(ut.retain=!0),B>h?this._retainParent(_,b,B,h):!1)},_retainChildren:function(n,o,l,h){for(var _=2*n;_<2*n+2;_++)for(var b=2*o;b<2*o+2;b++){var B=new X(_,b);B.z=l+1;var Z=this._tileCoordsToKey(B),K=this._tiles[Z];if(K&&K.active){K.retain=!0;continue}else K&&K.loaded&&(K.retain=!0);l+1<h&&this._retainChildren(_,b,l+1,h)}},_resetView:function(n){var o=n&&(n.pinch||n.flyTo);this._setView(this._map.getCenter(),this._map.getZoom(),o,o)},_animateZoom:function(n){this._setView(n.center,n.zoom,!0,n.noUpdate)},_clampZoom:function(n){var o=this.options;return o.minNativeZoom!==void 0&&n<o.minNativeZoom?o.minNativeZoom:o.maxNativeZoom!==void 0&&o.maxNativeZoom<n?o.maxNativeZoom:n},_setView:function(n,o,l,h){var _=Math.round(o);this.options.maxZoom!==void 0&&_>this.options.maxZoom||this.options.minZoom!==void 0&&_<this.options.minZoom?_=void 0:_=this._clampZoom(_);var b=this.options.updateWhenZooming&&_!==this._tileZoom;(!h||b)&&(this._tileZoom=_,this._abortLoading&&this._abortLoading(),this._updateLevels(),this._resetGrid(),_!==void 0&&this._update(n),l||this._pruneTiles(),this._noPrune=!!l),this._setZoomTransforms(n,o)},_setZoomTransforms:function(n,o){for(var l in this._levels)this._setZoomTransform(this._levels[l],n,o)},_setZoomTransform:function(n,o,l){var h=this._map.getZoomScale(l,n.zoom),_=n.origin.multiplyBy(h).subtract(this._map._getNewPixelOrigin(o,l)).round();Ht.any3d?Ne(n.el,_,h):ge(n.el,_)},_resetGrid:function(){var n=this._map,o=n.options.crs,l=this._tileSize=this.getTileSize(),h=this._tileZoom,_=this._map.getPixelWorldBounds(this._tileZoom);_&&(this._globalTileRange=this._pxBoundsToTileRange(_)),this._wrapX=o.wrapLng&&!this.options.noWrap&&[Math.floor(n.project([0,o.wrapLng[0]],h).x/l.x),Math.ceil(n.project([0,o.wrapLng[1]],h).x/l.y)],this._wrapY=o.wrapLat&&!this.options.noWrap&&[Math.floor(n.project([o.wrapLat[0],0],h).y/l.x),Math.ceil(n.project([o.wrapLat[1],0],h).y/l.y)]},_onMoveEnd:function(){!this._map||this._map._animatingZoom||this._update()},_getTiledPixelBounds:function(n){var o=this._map,l=o._animatingZoom?Math.max(o._animateToZoom,o.getZoom()):o.getZoom(),h=o.getZoomScale(l,this._tileZoom),_=o.project(n,this._tileZoom).floor(),b=o.getSize().divideBy(h*2);return new ct(_.subtract(b),_.add(b))},_update:function(n){var o=this._map;if(o){var l=this._clampZoom(o.getZoom());if(n===void 0&&(n=o.getCenter()),this._tileZoom!==void 0){var h=this._getTiledPixelBounds(n),_=this._pxBoundsToTileRange(h),b=_.getCenter(),B=[],Z=this.options.keepBuffer,K=new ct(_.getBottomLeft().subtract([Z,-Z]),_.getTopRight().add([Z,-Z]));if(!(isFinite(_.min.x)&&isFinite(_.min.y)&&isFinite(_.max.x)&&isFinite(_.max.y)))throw new Error("Attempted to load an infinite number of tiles");for(var ut in this._tiles){var Pt=this._tiles[ut].coords;(Pt.z!==this._tileZoom||!K.contains(new X(Pt.x,Pt.y)))&&(this._tiles[ut].current=!1)}if(Math.abs(l-this._tileZoom)>1){this._setView(n,l);return}for(var ne=_.min.y;ne<=_.max.y;ne++)for(var fe=_.min.x;fe<=_.max.x;fe++){var sn=new X(fe,ne);if(sn.z=this._tileZoom,!!this._isValidTile(sn)){var We=this._tiles[this._tileCoordsToKey(sn)];We?We.current=!0:B.push(sn)}}if(B.sort(function(cn,Er){return cn.distanceTo(b)-Er.distanceTo(b)}),B.length!==0){this._loading||(this._loading=!0,this.fire("loading"));var wn=document.createDocumentFragment();for(fe=0;fe<B.length;fe++)this._addTile(B[fe],wn);this._level.el.appendChild(wn)}}}},_isValidTile:function(n){var o=this._map.options.crs;if(!o.infinite){var l=this._globalTileRange;if(!o.wrapLng&&(n.x<l.min.x||n.x>l.max.x)||!o.wrapLat&&(n.y<l.min.y||n.y>l.max.y))return!1}if(!this.options.bounds)return!0;var h=this._tileCoordsToBounds(n);return kt(this.options.bounds).overlaps(h)},_keyToBounds:function(n){return this._tileCoordsToBounds(this._keyToTileCoords(n))},_tileCoordsToNwSe:function(n){var o=this._map,l=this.getTileSize(),h=n.scaleBy(l),_=h.add(l),b=o.unproject(h,n.z),B=o.unproject(_,n.z);return[b,B]},_tileCoordsToBounds:function(n){var o=this._tileCoordsToNwSe(n),l=new Et(o[0],o[1]);return this.options.noWrap||(l=this._map.wrapLatLngBounds(l)),l},_tileCoordsToKey:function(n){return n.x+":"+n.y+":"+n.z},_keyToTileCoords:function(n){var o=n.split(":"),l=new X(+o[0],+o[1]);return l.z=+o[2],l},_removeTile:function(n){var o=this._tiles[n];o&&(Qt(o.el),delete this._tiles[n],this.fire("tileunload",{tile:o.el,coords:this._keyToTileCoords(n)}))},_initTile:function(n){Ot(n,"leaflet-tile");var o=this.getTileSize();n.style.width=o.x+"px",n.style.height=o.y+"px",n.onselectstart=f,n.onmousemove=f,Ht.ielt9&&this.options.opacity<1&&Ae(n,this.options.opacity)},_addTile:function(n,o){var l=this._getTilePos(n),h=this._tileCoordsToKey(n),_=this.createTile(this._wrapCoords(n),s(this._tileReady,this,n));this._initTile(_),this.createTile.length<2&&C(s(this._tileReady,this,n,null,_)),ge(_,l),this._tiles[h]={el:_,coords:n,current:!0},o.appendChild(_),this.fire("tileloadstart",{tile:_,coords:n})},_tileReady:function(n,o,l){o&&this.fire("tileerror",{error:o,tile:l,coords:n});var h=this._tileCoordsToKey(n);l=this._tiles[h],l&&(l.loaded=+new Date,this._map._fadeAnimated?(Ae(l.el,0),E(this._fadeFrame),this._fadeFrame=C(this._updateOpacity,this)):(l.active=!0,this._pruneTiles()),o||(Ot(l.el,"leaflet-tile-loaded"),this.fire("tileload",{tile:l.el,coords:n})),this._noTilesToLoad()&&(this._loading=!1,this.fire("load"),Ht.ielt9||!this._map._fadeAnimated?C(this._pruneTiles,this):setTimeout(s(this._pruneTiles,this),250)))},_getTilePos:function(n){return n.scaleBy(this.getTileSize()).subtract(this._level.origin)},_wrapCoords:function(n){var o=new X(this._wrapX?d(n.x,this._wrapX):n.x,this._wrapY?d(n.y,this._wrapY):n.y);return o.z=n.z,o},_pxBoundsToTileRange:function(n){var o=this.getTileSize();return new ct(n.min.unscaleBy(o).floor(),n.max.unscaleBy(o).ceil().subtract([1,1]))},_noTilesToLoad:function(){for(var n in this._tiles)if(!this._tiles[n].loaded)return!1;return!0}});function ym(n){return new Ms(n)}var Ar=Ms.extend({options:{minZoom:0,maxZoom:18,subdomains:"abc",errorTileUrl:"",zoomOffset:0,tms:!1,zoomReverse:!1,detectRetina:!1,crossOrigin:!1,referrerPolicy:!1},initialize:function(n,o){this._url=n,o=v(this,o),o.detectRetina&&Ht.retina&&o.maxZoom>0?(o.tileSize=Math.floor(o.tileSize/2),o.zoomReverse?(o.zoomOffset--,o.minZoom=Math.min(o.maxZoom,o.minZoom+1)):(o.zoomOffset++,o.maxZoom=Math.max(o.minZoom,o.maxZoom-1)),o.minZoom=Math.max(0,o.minZoom)):o.zoomReverse?o.minZoom=Math.min(o.maxZoom,o.minZoom):o.maxZoom=Math.max(o.minZoom,o.maxZoom),typeof o.subdomains=="string"&&(o.subdomains=o.subdomains.split("")),this.on("tileunload",this._onTileRemove)},setUrl:function(n,o){return this._url===n&&o===void 0&&(o=!0),this._url=n,o||this.redraw(),this},createTile:function(n,o){var l=document.createElement("img");return ae(l,"load",s(this._tileOnLoad,this,o,l)),ae(l,"error",s(this._tileOnError,this,o,l)),(this.options.crossOrigin||this.options.crossOrigin==="")&&(l.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),typeof this.options.referrerPolicy=="string"&&(l.referrerPolicy=this.options.referrerPolicy),l.alt="",l.src=this.getTileUrl(n),l},getTileUrl:function(n){var o={r:Ht.retina?"@2x":"",s:this._getSubdomain(n),x:n.x,y:n.y,z:this._getZoomForUrl()};if(this._map&&!this._map.options.crs.infinite){var l=this._globalTileRange.max.y-n.y;this.options.tms&&(o.y=l),o["-y"]=l}return y(this._url,e(o,this.options))},_tileOnLoad:function(n,o){Ht.ielt9?setTimeout(s(n,this,null,o),0):n(null,o)},_tileOnError:function(n,o,l){var h=this.options.errorTileUrl;h&&o.getAttribute("src")!==h&&(o.src=h),n(l,o)},_onTileRemove:function(n){n.tile.onload=null},_getZoomForUrl:function(){var n=this._tileZoom,o=this.options.maxZoom,l=this.options.zoomReverse,h=this.options.zoomOffset;return l&&(n=o-n),n+h},_getSubdomain:function(n){var o=Math.abs(n.x+n.y)%this.options.subdomains.length;return this.options.subdomains[o]},_abortLoading:function(){var n,o;for(n in this._tiles)if(this._tiles[n].coords.z!==this._tileZoom&&(o=this._tiles[n].el,o.onload=f,o.onerror=f,!o.complete)){o.src=A;var l=this._tiles[n].coords;Qt(o),delete this._tiles[n],this.fire("tileabort",{tile:o,coords:l})}},_removeTile:function(n){var o=this._tiles[n];if(o)return o.el.setAttribute("src",A),Ms.prototype._removeTile.call(this,n)},_tileReady:function(n,o,l){if(!(!this._map||l&&l.getAttribute("src")===A))return Ms.prototype._tileReady.call(this,n,o,l)}});function Jf(n,o){return new Ar(n,o)}var Kf=Ar.extend({defaultWmsParams:{service:"WMS",request:"GetMap",layers:"",styles:"",format:"image/jpeg",transparent:!1,version:"1.1.1"},options:{crs:null,uppercase:!1},initialize:function(n,o){this._url=n;var l=e({},this.defaultWmsParams);for(var h in o)h in this.options||(l[h]=o[h]);o=v(this,o);var _=o.detectRetina&&Ht.retina?2:1,b=this.getTileSize();l.width=b.x*_,l.height=b.y*_,this.wmsParams=l},onAdd:function(n){this._crs=this.options.crs||n.options.crs,this._wmsVersion=parseFloat(this.wmsParams.version);var o=this._wmsVersion>=1.3?"crs":"srs";this.wmsParams[o]=this._crs.code,Ar.prototype.onAdd.call(this,n)},getTileUrl:function(n){var o=this._tileCoordsToNwSe(n),l=this._crs,h=vt(l.project(o[0]),l.project(o[1])),_=h.min,b=h.max,B=(this._wmsVersion>=1.3&&this._crs===Hf?[_.y,_.x,b.y,b.x]:[_.x,_.y,b.x,b.y]).join(","),Z=Ar.prototype.getTileUrl.call(this,n);return Z+M(this.wmsParams,Z,this.options.uppercase)+(this.options.uppercase?"&BBOX=":"&bbox=")+B},setParams:function(n,o){return e(this.wmsParams,n),o||this.redraw(),this}});function Mm(n,o){return new Kf(n,o)}Ar.WMS=Kf,Jf.wms=Mm;var oi=Dn.extend({options:{padding:.1},initialize:function(n){v(this,n),u(this),this._layers=this._layers||{}},onAdd:function(){this._container||(this._initContainer(),Ot(this._container,"leaflet-zoom-animated")),this.getPane().appendChild(this._container),this._update(),this.on("update",this._updatePaths,this)},onRemove:function(){this.off("update",this._updatePaths,this),this._destroyContainer()},getEvents:function(){var n={viewreset:this._reset,zoom:this._onZoom,moveend:this._update,zoomend:this._onZoomEnd};return this._zoomAnimated&&(n.zoomanim=this._onAnimZoom),n},_onAnimZoom:function(n){this._updateTransform(n.center,n.zoom)},_onZoom:function(){this._updateTransform(this._map.getCenter(),this._map.getZoom())},_updateTransform:function(n,o){var l=this._map.getZoomScale(o,this._zoom),h=this._map.getSize().multiplyBy(.5+this.options.padding),_=this._map.project(this._center,o),b=h.multiplyBy(-l).add(_).subtract(this._map._getNewPixelOrigin(n,o));Ht.any3d?Ne(this._container,b,l):ge(this._container,b)},_reset:function(){this._update(),this._updateTransform(this._center,this._zoom);for(var n in this._layers)this._layers[n]._reset()},_onZoomEnd:function(){for(var n in this._layers)this._layers[n]._project()},_updatePaths:function(){for(var n in this._layers)this._layers[n]._update()},_update:function(){var n=this.options.padding,o=this._map.getSize(),l=this._map.containerPointToLayerPoint(o.multiplyBy(-n)).round();this._bounds=new ct(l,l.add(o.multiplyBy(1+n*2)).round()),this._center=this._map.getCenter(),this._zoom=this._map.getZoom()}}),$f=oi.extend({options:{tolerance:0},getEvents:function(){var n=oi.prototype.getEvents.call(this);return n.viewprereset=this._onViewPreReset,n},_onViewPreReset:function(){this._postponeUpdatePaths=!0},onAdd:function(){oi.prototype.onAdd.call(this),this._draw()},_initContainer:function(){var n=this._container=document.createElement("canvas");ae(n,"mousemove",this._onMouseMove,this),ae(n,"click dblclick mousedown mouseup contextmenu",this._onClick,this),ae(n,"mouseout",this._handleMouseOut,this),n._leaflet_disable_events=!0,this._ctx=n.getContext("2d")},_destroyContainer:function(){E(this._redrawRequest),delete this._ctx,Qt(this._container),Ee(this._container),delete this._container},_updatePaths:function(){if(!this._postponeUpdatePaths){var n;this._redrawBounds=null;for(var o in this._layers)n=this._layers[o],n._update();this._redraw()}},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){oi.prototype._update.call(this);var n=this._bounds,o=this._container,l=n.getSize(),h=Ht.retina?2:1;ge(o,n.min),o.width=h*l.x,o.height=h*l.y,o.style.width=l.x+"px",o.style.height=l.y+"px",Ht.retina&&this._ctx.scale(2,2),this._ctx.translate(-n.min.x,-n.min.y),this.fire("update")}},_reset:function(){oi.prototype._reset.call(this),this._postponeUpdatePaths&&(this._postponeUpdatePaths=!1,this._updatePaths())},_initPath:function(n){this._updateDashArray(n),this._layers[u(n)]=n;var o=n._order={layer:n,prev:this._drawLast,next:null};this._drawLast&&(this._drawLast.next=o),this._drawLast=o,this._drawFirst=this._drawFirst||this._drawLast},_addPath:function(n){this._requestRedraw(n)},_removePath:function(n){var o=n._order,l=o.next,h=o.prev;l?l.prev=h:this._drawLast=h,h?h.next=l:this._drawFirst=l,delete n._order,delete this._layers[u(n)],this._requestRedraw(n)},_updatePath:function(n){this._extendRedrawBounds(n),n._project(),n._update(),this._requestRedraw(n)},_updateStyle:function(n){this._updateDashArray(n),this._requestRedraw(n)},_updateDashArray:function(n){if(typeof n.options.dashArray=="string"){var o=n.options.dashArray.split(/[, ]+/),l=[],h,_;for(_=0;_<o.length;_++){if(h=Number(o[_]),isNaN(h))return;l.push(h)}n.options._dashArray=l}else n.options._dashArray=n.options.dashArray},_requestRedraw:function(n){this._map&&(this._extendRedrawBounds(n),this._redrawRequest=this._redrawRequest||C(this._redraw,this))},_extendRedrawBounds:function(n){if(n._pxBounds){var o=(n.options.weight||0)+1;this._redrawBounds=this._redrawBounds||new ct,this._redrawBounds.extend(n._pxBounds.min.subtract([o,o])),this._redrawBounds.extend(n._pxBounds.max.add([o,o]))}},_redraw:function(){this._redrawRequest=null,this._redrawBounds&&(this._redrawBounds.min._floor(),this._redrawBounds.max._ceil()),this._clear(),this._draw(),this._redrawBounds=null},_clear:function(){var n=this._redrawBounds;if(n){var o=n.getSize();this._ctx.clearRect(n.min.x,n.min.y,o.x,o.y)}else this._ctx.save(),this._ctx.setTransform(1,0,0,1,0,0),this._ctx.clearRect(0,0,this._container.width,this._container.height),this._ctx.restore()},_draw:function(){var n,o=this._redrawBounds;if(this._ctx.save(),o){var l=o.getSize();this._ctx.beginPath(),this._ctx.rect(o.min.x,o.min.y,l.x,l.y),this._ctx.clip()}this._drawing=!0;for(var h=this._drawFirst;h;h=h.next)n=h.layer,(!o||n._pxBounds&&n._pxBounds.intersects(o))&&n._updatePath();this._drawing=!1,this._ctx.restore()},_updatePoly:function(n,o){if(this._drawing){var l,h,_,b,B=n._parts,Z=B.length,K=this._ctx;if(Z){for(K.beginPath(),l=0;l<Z;l++){for(h=0,_=B[l].length;h<_;h++)b=B[l][h],K[h?"lineTo":"moveTo"](b.x,b.y);o&&K.closePath()}this._fillStroke(K,n)}}},_updateCircle:function(n){if(!(!this._drawing||n._empty())){var o=n._point,l=this._ctx,h=Math.max(Math.round(n._radius),1),_=(Math.max(Math.round(n._radiusY),1)||h)/h;_!==1&&(l.save(),l.scale(1,_)),l.beginPath(),l.arc(o.x,o.y/_,h,0,Math.PI*2,!1),_!==1&&l.restore(),this._fillStroke(l,n)}},_fillStroke:function(n,o){var l=o.options;l.fill&&(n.globalAlpha=l.fillOpacity,n.fillStyle=l.fillColor||l.color,n.fill(l.fillRule||"evenodd")),l.stroke&&l.weight!==0&&(n.setLineDash&&n.setLineDash(o.options&&o.options._dashArray||[]),n.globalAlpha=l.opacity,n.lineWidth=l.weight,n.strokeStyle=l.color,n.lineCap=l.lineCap,n.lineJoin=l.lineJoin,n.stroke())},_onClick:function(n){for(var o=this._map.mouseEventToLayerPoint(n),l,h,_=this._drawFirst;_;_=_.next)l=_.layer,l.options.interactive&&l._containsPoint(o)&&(!(n.type==="click"||n.type==="preclick")||!this._map._draggableMoved(l))&&(h=l);this._fireEvent(h?[h]:!1,n)},_onMouseMove:function(n){if(!(!this._map||this._map.dragging.moving()||this._map._animatingZoom)){var o=this._map.mouseEventToLayerPoint(n);this._handleMouseHover(n,o)}},_handleMouseOut:function(n){var o=this._hoveredLayer;o&&(Jt(this._container,"leaflet-interactive"),this._fireEvent([o],n,"mouseout"),this._hoveredLayer=null,this._mouseHoverThrottled=!1)},_handleMouseHover:function(n,o){if(!this._mouseHoverThrottled){for(var l,h,_=this._drawFirst;_;_=_.next)l=_.layer,l.options.interactive&&l._containsPoint(o)&&(h=l);h!==this._hoveredLayer&&(this._handleMouseOut(n),h&&(Ot(this._container,"leaflet-interactive"),this._fireEvent([h],n,"mouseover"),this._hoveredLayer=h)),this._fireEvent(this._hoveredLayer?[this._hoveredLayer]:!1,n),this._mouseHoverThrottled=!0,setTimeout(s(function(){this._mouseHoverThrottled=!1},this),32)}},_fireEvent:function(n,o,l){this._map._fireDOMEvent(o,l||o.type,n)},_bringToFront:function(n){var o=n._order;if(o){var l=o.next,h=o.prev;if(l)l.prev=h;else return;h?h.next=l:l&&(this._drawFirst=l),o.prev=this._drawLast,this._drawLast.next=o,o.next=null,this._drawLast=o,this._requestRedraw(n)}},_bringToBack:function(n){var o=n._order;if(o){var l=o.next,h=o.prev;if(h)h.next=l;else return;l?l.prev=h:h&&(this._drawLast=h),o.prev=null,o.next=this._drawFirst,this._drawFirst.prev=o,this._drawFirst=o,this._requestRedraw(n)}}});function jf(n){return Ht.canvas?new $f(n):null}var Ss=(function(){try{return document.namespaces.add("lvml","urn:schemas-microsoft-com:vml"),function(n){return document.createElement("<lvml:"+n+' class="lvml">')}}catch{}return function(n){return document.createElement("<"+n+' xmlns="urn:schemas-microsoft.com:vml" class="lvml">')}})(),Sm={_initContainer:function(){this._container=Lt("div","leaflet-vml-container")},_update:function(){this._map._animatingZoom||(oi.prototype._update.call(this),this.fire("update"))},_initPath:function(n){var o=n._container=Ss("shape");Ot(o,"leaflet-vml-shape "+(this.options.className||"")),o.coordsize="1 1",n._path=Ss("path"),o.appendChild(n._path),this._updateStyle(n),this._layers[u(n)]=n},_addPath:function(n){var o=n._container;this._container.appendChild(o),n.options.interactive&&n.addInteractiveTarget(o)},_removePath:function(n){var o=n._container;Qt(o),n.removeInteractiveTarget(o),delete this._layers[u(n)]},_updateStyle:function(n){var o=n._stroke,l=n._fill,h=n.options,_=n._container;_.stroked=!!h.stroke,_.filled=!!h.fill,h.stroke?(o||(o=n._stroke=Ss("stroke")),_.appendChild(o),o.weight=h.weight+"px",o.color=h.color,o.opacity=h.opacity,h.dashArray?o.dashStyle=g(h.dashArray)?h.dashArray.join(" "):h.dashArray.replace(/( *, *)/g," "):o.dashStyle="",o.endcap=h.lineCap.replace("butt","flat"),o.joinstyle=h.lineJoin):o&&(_.removeChild(o),n._stroke=null),h.fill?(l||(l=n._fill=Ss("fill")),_.appendChild(l),l.color=h.fillColor||h.color,l.opacity=h.fillOpacity):l&&(_.removeChild(l),n._fill=null)},_updateCircle:function(n){var o=n._point.round(),l=Math.round(n._radius),h=Math.round(n._radiusY||l);this._setPath(n,n._empty()?"M0 0":"AL "+o.x+","+o.y+" "+l+","+h+" 0,"+65535*360)},_setPath:function(n,o){n._path.v=o},_bringToFront:function(n){ve(n._container)},_bringToBack:function(n){pe(n._container)}},Xo=Ht.vml?Ss:N,ws=oi.extend({_initContainer:function(){this._container=Xo("svg"),this._container.setAttribute("pointer-events","none"),this._rootGroup=Xo("g"),this._container.appendChild(this._rootGroup)},_destroyContainer:function(){Qt(this._container),Ee(this._container),delete this._container,delete this._rootGroup,delete this._svgSize},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){oi.prototype._update.call(this);var n=this._bounds,o=n.getSize(),l=this._container;(!this._svgSize||!this._svgSize.equals(o))&&(this._svgSize=o,l.setAttribute("width",o.x),l.setAttribute("height",o.y)),ge(l,n.min),l.setAttribute("viewBox",[n.min.x,n.min.y,o.x,o.y].join(" ")),this.fire("update")}},_initPath:function(n){var o=n._path=Xo("path");n.options.className&&Ot(o,n.options.className),n.options.interactive&&Ot(o,"leaflet-interactive"),this._updateStyle(n),this._layers[u(n)]=n},_addPath:function(n){this._rootGroup||this._initContainer(),this._rootGroup.appendChild(n._path),n.addInteractiveTarget(n._path)},_removePath:function(n){Qt(n._path),n.removeInteractiveTarget(n._path),delete this._layers[u(n)]},_updatePath:function(n){n._project(),n._update()},_updateStyle:function(n){var o=n._path,l=n.options;o&&(l.stroke?(o.setAttribute("stroke",l.color),o.setAttribute("stroke-opacity",l.opacity),o.setAttribute("stroke-width",l.weight),o.setAttribute("stroke-linecap",l.lineCap),o.setAttribute("stroke-linejoin",l.lineJoin),l.dashArray?o.setAttribute("stroke-dasharray",l.dashArray):o.removeAttribute("stroke-dasharray"),l.dashOffset?o.setAttribute("stroke-dashoffset",l.dashOffset):o.removeAttribute("stroke-dashoffset")):o.setAttribute("stroke","none"),l.fill?(o.setAttribute("fill",l.fillColor||l.color),o.setAttribute("fill-opacity",l.fillOpacity),o.setAttribute("fill-rule",l.fillRule||"evenodd")):o.setAttribute("fill","none"))},_updatePoly:function(n,o){this._setPath(n,ye(n._parts,o))},_updateCircle:function(n){var o=n._point,l=Math.max(Math.round(n._radius),1),h=Math.max(Math.round(n._radiusY),1)||l,_="a"+l+","+h+" 0 1,0 ",b=n._empty()?"M0 0":"M"+(o.x-l)+","+o.y+_+l*2+",0 "+_+-l*2+",0 ";this._setPath(n,b)},_setPath:function(n,o){n._path.setAttribute("d",o)},_bringToFront:function(n){ve(n._path)},_bringToBack:function(n){pe(n._path)}});Ht.vml&&ws.include(Sm);function Qf(n){return Ht.svg||Ht.vml?new ws(n):null}me.include({getRenderer:function(n){var o=n.options.renderer||this._getPaneRenderer(n.options.pane)||this.options.renderer||this._renderer;return o||(o=this._renderer=this._createRenderer()),this.hasLayer(o)||this.addLayer(o),o},_getPaneRenderer:function(n){if(n==="overlayPane"||n===void 0)return!1;var o=this._paneRenderers[n];return o===void 0&&(o=this._createRenderer({pane:n}),this._paneRenderers[n]=o),o},_createRenderer:function(n){return this.options.preferCanvas&&jf(n)||Qf(n)}});var th=br.extend({initialize:function(n,o){br.prototype.initialize.call(this,this._boundsToLatLngs(n),o)},setBounds:function(n){return this.setLatLngs(this._boundsToLatLngs(n))},_boundsToLatLngs:function(n){return n=kt(n),[n.getSouthWest(),n.getNorthWest(),n.getNorthEast(),n.getSouthEast()]}});function wm(n,o){return new th(n,o)}ws.create=Xo,ws.pointsToPath=ye,si.geometryToLayer=ko,si.coordsToLatLng=wu,si.coordsToLatLngs=zo,si.latLngToCoords=bu,si.latLngsToCoords=Vo,si.getFeature=Tr,si.asFeature=Ho,me.mergeOptions({boxZoom:!0});var eh=qn.extend({initialize:function(n){this._map=n,this._container=n._container,this._pane=n._panes.overlayPane,this._resetStateTimeout=0,n.on("unload",this._destroy,this)},addHooks:function(){ae(this._container,"mousedown",this._onMouseDown,this)},removeHooks:function(){Ee(this._container,"mousedown",this._onMouseDown,this)},moved:function(){return this._moved},_destroy:function(){Qt(this._pane),delete this._pane},_resetState:function(){this._resetStateTimeout=0,this._moved=!1},_clearDeferredResetState:function(){this._resetStateTimeout!==0&&(clearTimeout(this._resetStateTimeout),this._resetStateTimeout=0)},_onMouseDown:function(n){if(!n.shiftKey||n.which!==1&&n.button!==1)return!1;this._clearDeferredResetState(),this._resetState(),Oe(),ou(),this._startPoint=this._map.mouseEventToContainerPoint(n),ae(document,{contextmenu:Yi,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseMove:function(n){this._moved||(this._moved=!0,this._box=Lt("div","leaflet-zoom-box",this._container),Ot(this._container,"leaflet-crosshair"),this._map.fire("boxzoomstart")),this._point=this._map.mouseEventToContainerPoint(n);var o=new ct(this._point,this._startPoint),l=o.getSize();ge(this._box,o.min),this._box.style.width=l.x+"px",this._box.style.height=l.y+"px"},_finish:function(){this._moved&&(Qt(this._box),Jt(this._container,"leaflet-crosshair")),ni(),au(),Ee(document,{contextmenu:Yi,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseUp:function(n){if(!(n.which!==1&&n.button!==1)&&(this._finish(),!!this._moved)){this._clearDeferredResetState(),this._resetStateTimeout=setTimeout(s(this._resetState,this),0);var o=new Et(this._map.containerPointToLatLng(this._startPoint),this._map.containerPointToLatLng(this._point));this._map.fitBounds(o).fire("boxzoomend",{boxZoomBounds:o})}},_onKeyDown:function(n){n.keyCode===27&&(this._finish(),this._clearDeferredResetState(),this._resetState())}});me.addInitHook("addHandler","boxZoom",eh),me.mergeOptions({doubleClickZoom:!0});var nh=qn.extend({addHooks:function(){this._map.on("dblclick",this._onDoubleClick,this)},removeHooks:function(){this._map.off("dblclick",this._onDoubleClick,this)},_onDoubleClick:function(n){var o=this._map,l=o.getZoom(),h=o.options.zoomDelta,_=n.originalEvent.shiftKey?l-h:l+h;o.options.doubleClickZoom==="center"?o.setZoom(_):o.setZoomAround(n.containerPoint,_)}});me.addInitHook("addHandler","doubleClickZoom",nh),me.mergeOptions({dragging:!0,inertia:!0,inertiaDeceleration:3400,inertiaMaxSpeed:1/0,easeLinearity:.2,worldCopyJump:!1,maxBoundsViscosity:0});var ih=qn.extend({addHooks:function(){if(!this._draggable){var n=this._map;this._draggable=new wi(n._mapPane,n._container),this._draggable.on({dragstart:this._onDragStart,drag:this._onDrag,dragend:this._onDragEnd},this),this._draggable.on("predrag",this._onPreDragLimit,this),n.options.worldCopyJump&&(this._draggable.on("predrag",this._onPreDragWrap,this),n.on("zoomend",this._onZoomEnd,this),n.whenReady(this._onZoomEnd,this))}Ot(this._map._container,"leaflet-grab leaflet-touch-drag"),this._draggable.enable(),this._positions=[],this._times=[]},removeHooks:function(){Jt(this._map._container,"leaflet-grab"),Jt(this._map._container,"leaflet-touch-drag"),this._draggable.disable()},moved:function(){return this._draggable&&this._draggable._moved},moving:function(){return this._draggable&&this._draggable._moving},_onDragStart:function(){var n=this._map;if(n._stop(),this._map.options.maxBounds&&this._map.options.maxBoundsViscosity){var o=kt(this._map.options.maxBounds);this._offsetLimit=vt(this._map.latLngToContainerPoint(o.getNorthWest()).multiplyBy(-1),this._map.latLngToContainerPoint(o.getSouthEast()).multiplyBy(-1).add(this._map.getSize())),this._viscosity=Math.min(1,Math.max(0,this._map.options.maxBoundsViscosity))}else this._offsetLimit=null;n.fire("movestart").fire("dragstart"),n.options.inertia&&(this._positions=[],this._times=[])},_onDrag:function(n){if(this._map.options.inertia){var o=this._lastTime=+new Date,l=this._lastPos=this._draggable._absPos||this._draggable._newPos;this._positions.push(l),this._times.push(o),this._prunePositions(o)}this._map.fire("move",n).fire("drag",n)},_prunePositions:function(n){for(;this._positions.length>1&&n-this._times[0]>50;)this._positions.shift(),this._times.shift()},_onZoomEnd:function(){var n=this._map.getSize().divideBy(2),o=this._map.latLngToLayerPoint([0,0]);this._initialWorldOffset=o.subtract(n).x,this._worldWidth=this._map.getPixelWorldBounds().getSize().x},_viscousLimit:function(n,o){return n-(n-o)*this._viscosity},_onPreDragLimit:function(){if(!(!this._viscosity||!this._offsetLimit)){var n=this._draggable._newPos.subtract(this._draggable._startPos),o=this._offsetLimit;n.x<o.min.x&&(n.x=this._viscousLimit(n.x,o.min.x)),n.y<o.min.y&&(n.y=this._viscousLimit(n.y,o.min.y)),n.x>o.max.x&&(n.x=this._viscousLimit(n.x,o.max.x)),n.y>o.max.y&&(n.y=this._viscousLimit(n.y,o.max.y)),this._draggable._newPos=this._draggable._startPos.add(n)}},_onPreDragWrap:function(){var n=this._worldWidth,o=Math.round(n/2),l=this._initialWorldOffset,h=this._draggable._newPos.x,_=(h-o+l)%n+o-l,b=(h+o+l)%n-o-l,B=Math.abs(_+l)<Math.abs(b+l)?_:b;this._draggable._absPos=this._draggable._newPos.clone(),this._draggable._newPos.x=B},_onDragEnd:function(n){var o=this._map,l=o.options,h=!l.inertia||n.noInertia||this._times.length<2;if(o.fire("dragend",n),h)o.fire("moveend");else{this._prunePositions(+new Date);var _=this._lastPos.subtract(this._positions[0]),b=(this._lastTime-this._times[0])/1e3,B=l.easeLinearity,Z=_.multiplyBy(B/b),K=Z.distanceTo([0,0]),ut=Math.min(l.inertiaMaxSpeed,K),Pt=Z.multiplyBy(ut/K),ne=ut/(l.inertiaDeceleration*B),fe=Pt.multiplyBy(-ne/2).round();!fe.x&&!fe.y?o.fire("moveend"):(fe=o._limitOffset(fe,o.options.maxBounds),C(function(){o.panBy(fe,{duration:ne,easeLinearity:B,noMoveStart:!0,animate:!0})}))}}});me.addInitHook("addHandler","dragging",ih),me.mergeOptions({keyboard:!0,keyboardPanDelta:80});var rh=qn.extend({keyCodes:{left:[37],right:[39],down:[40],up:[38],zoomIn:[187,107,61,171],zoomOut:[189,109,54,173]},initialize:function(n){this._map=n,this._setPanDelta(n.options.keyboardPanDelta),this._setZoomDelta(n.options.zoomDelta)},addHooks:function(){var n=this._map._container;n.tabIndex<=0&&(n.tabIndex="0"),ae(n,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.on({focus:this._addHooks,blur:this._removeHooks},this)},removeHooks:function(){this._removeHooks(),Ee(this._map._container,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.off({focus:this._addHooks,blur:this._removeHooks},this)},_onMouseDown:function(){if(!this._focused){var n=document.body,o=document.documentElement,l=n.scrollTop||o.scrollTop,h=n.scrollLeft||o.scrollLeft;this._map._container.focus(),window.scrollTo(h,l)}},_onFocus:function(){this._focused=!0,this._map.fire("focus")},_onBlur:function(){this._focused=!1,this._map.fire("blur")},_setPanDelta:function(n){var o=this._panKeys={},l=this.keyCodes,h,_;for(h=0,_=l.left.length;h<_;h++)o[l.left[h]]=[-1*n,0];for(h=0,_=l.right.length;h<_;h++)o[l.right[h]]=[n,0];for(h=0,_=l.down.length;h<_;h++)o[l.down[h]]=[0,n];for(h=0,_=l.up.length;h<_;h++)o[l.up[h]]=[0,-1*n]},_setZoomDelta:function(n){var o=this._zoomKeys={},l=this.keyCodes,h,_;for(h=0,_=l.zoomIn.length;h<_;h++)o[l.zoomIn[h]]=n;for(h=0,_=l.zoomOut.length;h<_;h++)o[l.zoomOut[h]]=-n},_addHooks:function(){ae(document,"keydown",this._onKeyDown,this)},_removeHooks:function(){Ee(document,"keydown",this._onKeyDown,this)},_onKeyDown:function(n){if(!(n.altKey||n.ctrlKey||n.metaKey)){var o=n.keyCode,l=this._map,h;if(o in this._panKeys){if(!l._panAnim||!l._panAnim._inProgress)if(h=this._panKeys[o],n.shiftKey&&(h=V(h).multiplyBy(3)),l.options.maxBounds&&(h=l._limitOffset(V(h),l.options.maxBounds)),l.options.worldCopyJump){var _=l.wrapLatLng(l.unproject(l.project(l.getCenter()).add(h)));l.panTo(_)}else l.panBy(h)}else if(o in this._zoomKeys)l.setZoom(l.getZoom()+(n.shiftKey?3:1)*this._zoomKeys[o]);else if(o===27&&l._popup&&l._popup.options.closeOnEscapeKey)l.closePopup();else return;Yi(n)}}});me.addInitHook("addHandler","keyboard",rh),me.mergeOptions({scrollWheelZoom:!0,wheelDebounceTime:40,wheelPxPerZoomLevel:60});var sh=qn.extend({addHooks:function(){ae(this._map._container,"wheel",this._onWheelScroll,this),this._delta=0},removeHooks:function(){Ee(this._map._container,"wheel",this._onWheelScroll,this)},_onWheelScroll:function(n){var o=Pf(n),l=this._map.options.wheelDebounceTime;this._delta+=o,this._lastMousePos=this._map.mouseEventToContainerPoint(n),this._startTime||(this._startTime=+new Date);var h=Math.max(l-(+new Date-this._startTime),0);clearTimeout(this._timer),this._timer=setTimeout(s(this._performZoom,this),h),Yi(n)},_performZoom:function(){var n=this._map,o=n.getZoom(),l=this._map.options.zoomSnap||0;n._stop();var h=this._delta/(this._map.options.wheelPxPerZoomLevel*4),_=4*Math.log(2/(1+Math.exp(-Math.abs(h))))/Math.LN2,b=l?Math.ceil(_/l)*l:_,B=n._limitZoom(o+(this._delta>0?b:-b))-o;this._delta=0,this._startTime=null,B&&(n.options.scrollWheelZoom==="center"?n.setZoom(o+B):n.setZoomAround(this._lastMousePos,o+B))}});me.addInitHook("addHandler","scrollWheelZoom",sh);var bm=600;me.mergeOptions({tapHold:Ht.touchNative&&Ht.safari&&Ht.mobile,tapTolerance:15});var oh=qn.extend({addHooks:function(){ae(this._map._container,"touchstart",this._onDown,this)},removeHooks:function(){Ee(this._map._container,"touchstart",this._onDown,this)},_onDown:function(n){if(clearTimeout(this._holdTimeout),n.touches.length===1){var o=n.touches[0];this._startPos=this._newPos=new X(o.clientX,o.clientY),this._holdTimeout=setTimeout(s(function(){this._cancel(),this._isTapValid()&&(ae(document,"touchend",Je),ae(document,"touchend touchcancel",this._cancelClickPrevent),this._simulateEvent("contextmenu",o))},this),bm),ae(document,"touchend touchcancel contextmenu",this._cancel,this),ae(document,"touchmove",this._onMove,this)}},_cancelClickPrevent:function n(){Ee(document,"touchend",Je),Ee(document,"touchend touchcancel",n)},_cancel:function(){clearTimeout(this._holdTimeout),Ee(document,"touchend touchcancel contextmenu",this._cancel,this),Ee(document,"touchmove",this._onMove,this)},_onMove:function(n){var o=n.touches[0];this._newPos=new X(o.clientX,o.clientY)},_isTapValid:function(){return this._newPos.distanceTo(this._startPos)<=this._map.options.tapTolerance},_simulateEvent:function(n,o){var l=new MouseEvent(n,{bubbles:!0,cancelable:!0,view:window,screenX:o.screenX,screenY:o.screenY,clientX:o.clientX,clientY:o.clientY});l._simulated=!0,o.target.dispatchEvent(l)}});me.addInitHook("addHandler","tapHold",oh),me.mergeOptions({touchZoom:Ht.touch,bounceAtZoomLimits:!0});var ah=qn.extend({addHooks:function(){Ot(this._map._container,"leaflet-touch-zoom"),ae(this._map._container,"touchstart",this._onTouchStart,this)},removeHooks:function(){Jt(this._map._container,"leaflet-touch-zoom"),Ee(this._map._container,"touchstart",this._onTouchStart,this)},_onTouchStart:function(n){var o=this._map;if(!(!n.touches||n.touches.length!==2||o._animatingZoom||this._zooming)){var l=o.mouseEventToContainerPoint(n.touches[0]),h=o.mouseEventToContainerPoint(n.touches[1]);this._centerPoint=o.getSize()._divideBy(2),this._startLatLng=o.containerPointToLatLng(this._centerPoint),o.options.touchZoom!=="center"&&(this._pinchStartLatLng=o.containerPointToLatLng(l.add(h)._divideBy(2))),this._startDist=l.distanceTo(h),this._startZoom=o.getZoom(),this._moved=!1,this._zooming=!0,o._stop(),ae(document,"touchmove",this._onTouchMove,this),ae(document,"touchend touchcancel",this._onTouchEnd,this),Je(n)}},_onTouchMove:function(n){if(!(!n.touches||n.touches.length!==2||!this._zooming)){var o=this._map,l=o.mouseEventToContainerPoint(n.touches[0]),h=o.mouseEventToContainerPoint(n.touches[1]),_=l.distanceTo(h)/this._startDist;if(this._zoom=o.getScaleZoom(_,this._startZoom),!o.options.bounceAtZoomLimits&&(this._zoom<o.getMinZoom()&&_<1||this._zoom>o.getMaxZoom()&&_>1)&&(this._zoom=o._limitZoom(this._zoom)),o.options.touchZoom==="center"){if(this._center=this._startLatLng,_===1)return}else{var b=l._add(h)._divideBy(2)._subtract(this._centerPoint);if(_===1&&b.x===0&&b.y===0)return;this._center=o.unproject(o.project(this._pinchStartLatLng,this._zoom).subtract(b),this._zoom)}this._moved||(o._moveStart(!0,!1),this._moved=!0),E(this._animRequest);var B=s(o._move,o,this._center,this._zoom,{pinch:!0,round:!1},void 0);this._animRequest=C(B,this,!0),Je(n)}},_onTouchEnd:function(){if(!this._moved||!this._zooming){this._zooming=!1;return}this._zooming=!1,E(this._animRequest),Ee(document,"touchmove",this._onTouchMove,this),Ee(document,"touchend touchcancel",this._onTouchEnd,this),this._map.options.zoomAnimation?this._map._animateZoom(this._center,this._map._limitZoom(this._zoom),!0,this._map.options.zoomSnap):this._map._resetView(this._center,this._map._limitZoom(this._zoom))}});me.addInitHook("addHandler","touchZoom",ah),me.BoxZoom=eh,me.DoubleClickZoom=nh,me.Drag=ih,me.Keyboard=rh,me.ScrollWheelZoom=sh,me.TapHold=oh,me.TouchZoom=ah,i.Bounds=ct,i.Browser=Ht,i.CRS=se,i.Canvas=$f,i.Circle=Su,i.CircleMarker=Oo,i.Class=G,i.Control=In,i.DivIcon=Yf,i.DivOverlay=Xn,i.DomEvent=Hp,i.DomUtil=zp,i.Draggable=wi,i.Evented=rt,i.FeatureGroup=ii,i.GeoJSON=si,i.GridLayer=Ms,i.Handler=qn,i.Icon=wr,i.ImageOverlay=Go,i.LatLng=qt,i.LatLngBounds=Et,i.Layer=Dn,i.LayerGroup=Sr,i.LineUtil=em,i.Map=me,i.Marker=No,i.Mixin=Jp,i.Path=bi,i.Point=X,i.PolyUtil=Kp,i.Polygon=br,i.Polyline=ri,i.Popup=Wo,i.PosAnimation=Rf,i.Projection=nm,i.Rectangle=th,i.Renderer=oi,i.SVG=ws,i.SVGOverlay=Zf,i.TileLayer=Ar,i.Tooltip=qo,i.Transformation=$t,i.Util=O,i.VideoOverlay=Xf,i.bind=s,i.bounds=vt,i.canvas=jf,i.circle=cm,i.circleMarker=um,i.control=_s,i.divIcon=vm,i.extend=e,i.featureGroup=om,i.geoJSON=qf,i.geoJson=dm,i.gridLayer=ym,i.icon=am,i.imageOverlay=pm,i.latLng=It,i.latLngBounds=kt,i.layerGroup=sm,i.map=Gp,i.marker=lm,i.point=V,i.polygon=hm,i.polyline=fm,i.popup=xm,i.rectangle=wm,i.setOptions=v,i.stamp=u,i.svg=Qf,i.svgOverlay=gm,i.tileLayer=Jf,i.tooltip=_m,i.transformation=Bt,i.version=t,i.videoOverlay=mm;var Tm=window.L;i.noConflict=function(){return window.L=Tm,this},window.L=i}))});var Uh=0,sc=1,Bh=2;var oc=1,Nh=2,Kn=3,pi=0,Ke=1,An=2,xi=0,er=1,ac=2,lc=3,uc=4,Oh=5,Di=100,kh=101,zh=102,Vh=103,Hh=104,Gh=200,Wh=201,qh=202,Xh=203,pa=204,ma=205,Zh=206,Yh=207,Jh=208,Kh=209,$h=210,jh=211,Qh=212,td=213,ed=214,Na=0,Oa=1,ka=2,nr=3,za=4,Va=5,Ha=6,Ga=7,Wa=0,nd=1,id=2,_i=0,rd=1,sd=2,od=3,ad=4,ld=5,ud=6,cd=7;var cc=300,or=301,ar=302,qa=303,Xa=304,io=306,Gr=1e3,Ii=1001,ga=1002,dn=1003,fd=1004;var ro=1005;var On=1006,Za=1007;var zi=1008;var Vn=1009,fc=1010,hc=1011,$r=1012,Ya=1013,Vi=1014,Hn=1015,jr=1016,Ja=1017,Ka=1018,Qr=1020,dc=35902,pc=35899,mc=1021,gc=1022,En=1023,Wr=1026,ts=1027,$a=1028,ja=1029,xc=1030,Qa=1031;var tl=1033,so=33776,oo=33777,ao=33778,lo=33779,el=35840,nl=35841,il=35842,rl=35843,sl=36196,ol=37492,al=37496,ll=37808,ul=37809,cl=37810,fl=37811,hl=37812,dl=37813,pl=37814,ml=37815,gl=37816,xl=37817,_l=37818,vl=37819,yl=37820,Ml=37821,Sl=36492,wl=36494,bl=36495,Tl=36283,Al=36284,El=36285,Cl=36286;var Is=2300,xa=2301,da=2302,Ku=2400,$u=2401,ju=2402;var hd=3200,dd=3201;var _c=0,pd=1,vi="",an="srgb",ir="srgb-linear",Ds="linear",Se="srgb";var tr=7680;var Qu=519,md=512,gd=513,xd=514,vc=515,_d=516,vd=517,yd=518,Md=519,tc=35044;var yc="300 es",Nn=2e3,Fs=2001;var mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let r=this._listeners;r[t]===void 0&&(r[t]=[]),r[t].indexOf(e)===-1&&r[t].push(e)}hasEventListener(t,e){let r=this._listeners;return r===void 0?!1:r[t]!==void 0&&r[t].indexOf(e)!==-1}removeEventListener(t,e){let r=this._listeners;if(r===void 0)return;let s=r[t];if(s!==void 0){let a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let r=e[t.type];if(r!==void 0){t.target=this;let s=r.slice(0);for(let a=0,u=s.length;a<u;a++)s[a].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fh=1234567,Rs=Math.PI/180,qr=180/Math.PI;function es(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[r&255]+je[r>>8&255]+je[r>>16&255]+je[r>>24&255]).toLowerCase()}function de(i,t,e){return Math.max(t,Math.min(e,i))}function Mc(i,t){return(i%t+t)%t}function Gm(i,t,e,r,s){return r+(i-t)*(s-r)/(e-t)}function Wm(i,t,e){return i!==t?(e-i)/(t-i):0}function Ls(i,t,e){return(1-e)*i+e*t}function qm(i,t,e,r){return Ls(i,t,1-Math.exp(-e*r))}function Xm(i,t=1){return t-Math.abs(Mc(i,t*2)-t)}function Zm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ym(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Jm(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Km(i,t){return i+Math.random()*(t-i)}function $m(i){return i*(.5-Math.random())}function jm(i){i!==void 0&&(fh=i);let t=fh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Qm(i){return i*Rs}function tg(i){return i*qr}function eg(i){return(i&i-1)===0&&i!==0}function ng(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ig(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function rg(i,t,e,r,s){let a=Math.cos,u=Math.sin,c=a(e/2),d=u(e/2),f=a((t+r)/2),p=u((t+r)/2),x=a((t-r)/2),m=u((t-r)/2),v=a((r-t)/2),M=u((r-t)/2);switch(s){case"XYX":i.set(c*p,d*x,d*m,c*f);break;case"YZY":i.set(d*m,c*p,d*x,c*f);break;case"ZXZ":i.set(d*x,d*m,c*p,c*f);break;case"XZX":i.set(c*p,d*M,d*v,c*f);break;case"YXY":i.set(d*v,c*p,d*M,c*f);break;case"ZYZ":i.set(d*M,d*v,c*p,c*f);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Vr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function on(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Sc={DEG2RAD:Rs,RAD2DEG:qr,generateUUID:es,clamp:de,euclideanModulo:Mc,mapLinear:Gm,inverseLerp:Wm,lerp:Ls,damp:qm,pingpong:Xm,smoothstep:Zm,smootherstep:Ym,randInt:Jm,randFloat:Km,randFloatSpread:$m,seededRandom:jm,degToRad:Qm,radToDeg:tg,isPowerOfTwo:eg,ceilPowerOfTwo:ng,floorPowerOfTwo:ig,setQuaternionFromProperEuler:rg,normalize:on,denormalize:Vr},he=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,r=this.y,s=t.elements;return this.x=s[0]*e+s[3]*r+s[6],this.y=s[1]*e+s[4]*r+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let r=this.length();return this.divideScalar(r||1).multiplyScalar(de(r,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let r=this.dot(t)/e;return Math.acos(de(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,r=this.y-t.y;return e*e+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,r){return this.x=t.x+(e.x-t.x)*r,this.y=t.y+(e.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let r=Math.cos(e),s=Math.sin(e),a=this.x-t.x,u=this.y-t.y;return this.x=a*r-u*s+t.x,this.y=a*s+u*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kn=class{constructor(t=0,e=0,r=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=r,this._w=s}static slerpFlat(t,e,r,s,a,u,c){let d=r[s+0],f=r[s+1],p=r[s+2],x=r[s+3],m=a[u+0],v=a[u+1],M=a[u+2],T=a[u+3];if(c===0){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=x;return}if(c===1){t[e+0]=m,t[e+1]=v,t[e+2]=M,t[e+3]=T;return}if(x!==T||d!==m||f!==v||p!==M){let y=1-c,g=d*m+f*v+p*M+x*T,R=g>=0?1:-1,A=1-g*g;if(A>Number.EPSILON){let F=Math.sqrt(A),D=Math.atan2(F,g*R);y=Math.sin(y*D)/F,c=Math.sin(c*D)/F}let S=c*R;if(d=d*y+m*S,f=f*y+v*S,p=p*y+M*S,x=x*y+T*S,y===1-c){let F=1/Math.sqrt(d*d+f*f+p*p+x*x);d*=F,f*=F,p*=F,x*=F}}t[e]=d,t[e+1]=f,t[e+2]=p,t[e+3]=x}static multiplyQuaternionsFlat(t,e,r,s,a,u){let c=r[s],d=r[s+1],f=r[s+2],p=r[s+3],x=a[u],m=a[u+1],v=a[u+2],M=a[u+3];return t[e]=c*M+p*x+d*v-f*m,t[e+1]=d*M+p*m+f*x-c*v,t[e+2]=f*M+p*v+c*m-d*x,t[e+3]=p*M-c*x-d*m-f*v,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,r,s){return this._x=t,this._y=e,this._z=r,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let r=t._x,s=t._y,a=t._z,u=t._order,c=Math.cos,d=Math.sin,f=c(r/2),p=c(s/2),x=c(a/2),m=d(r/2),v=d(s/2),M=d(a/2);switch(u){case"XYZ":this._x=m*p*x+f*v*M,this._y=f*v*x-m*p*M,this._z=f*p*M+m*v*x,this._w=f*p*x-m*v*M;break;case"YXZ":this._x=m*p*x+f*v*M,this._y=f*v*x-m*p*M,this._z=f*p*M-m*v*x,this._w=f*p*x+m*v*M;break;case"ZXY":this._x=m*p*x-f*v*M,this._y=f*v*x+m*p*M,this._z=f*p*M+m*v*x,this._w=f*p*x-m*v*M;break;case"ZYX":this._x=m*p*x-f*v*M,this._y=f*v*x+m*p*M,this._z=f*p*M-m*v*x,this._w=f*p*x+m*v*M;break;case"YZX":this._x=m*p*x+f*v*M,this._y=f*v*x+m*p*M,this._z=f*p*M-m*v*x,this._w=f*p*x-m*v*M;break;case"XZY":this._x=m*p*x-f*v*M,this._y=f*v*x-m*p*M,this._z=f*p*M+m*v*x,this._w=f*p*x+m*v*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let r=e/2,s=Math.sin(r);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,r=e[0],s=e[4],a=e[8],u=e[1],c=e[5],d=e[9],f=e[2],p=e[6],x=e[10],m=r+c+x;if(m>0){let v=.5/Math.sqrt(m+1);this._w=.25/v,this._x=(p-d)*v,this._y=(a-f)*v,this._z=(u-s)*v}else if(r>c&&r>x){let v=2*Math.sqrt(1+r-c-x);this._w=(p-d)/v,this._x=.25*v,this._y=(s+u)/v,this._z=(a+f)/v}else if(c>x){let v=2*Math.sqrt(1+c-r-x);this._w=(a-f)/v,this._x=(s+u)/v,this._y=.25*v,this._z=(d+p)/v}else{let v=2*Math.sqrt(1+x-r-c);this._w=(u-s)/v,this._x=(a+f)/v,this._y=(d+p)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let r=t.dot(e)+1;return r<1e-8?(r=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=r):(this._x=0,this._y=-t.z,this._z=t.y,this._w=r)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=r),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let r=this.angleTo(t);if(r===0)return this;let s=Math.min(1,e/r);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let r=t._x,s=t._y,a=t._z,u=t._w,c=e._x,d=e._y,f=e._z,p=e._w;return this._x=r*p+u*c+s*f-a*d,this._y=s*p+u*d+a*c-r*f,this._z=a*p+u*f+r*d-s*c,this._w=u*p-r*c-s*d-a*f,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let r=this._x,s=this._y,a=this._z,u=this._w,c=u*t._w+r*t._x+s*t._y+a*t._z;if(c<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,c=-c):this.copy(t),c>=1)return this._w=u,this._x=r,this._y=s,this._z=a,this;let d=1-c*c;if(d<=Number.EPSILON){let v=1-e;return this._w=v*u+e*this._w,this._x=v*r+e*this._x,this._y=v*s+e*this._y,this._z=v*a+e*this._z,this.normalize(),this}let f=Math.sqrt(d),p=Math.atan2(f,c),x=Math.sin((1-e)*p)/f,m=Math.sin(e*p)/f;return this._w=u*x+this._w*m,this._x=r*x+this._x*m,this._y=s*x+this._y*m,this._z=a*x+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,e,r){return this.copy(t).slerp(e,r)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),r=Math.random(),s=Math.sqrt(1-r),a=Math.sqrt(r);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class i{constructor(t=0,e=0,r=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=r}set(t,e,r){return r===void 0&&(r=this.z),this.x=t,this.y=e,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,r=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*r+a[6]*s,this.y=a[1]*e+a[4]*r+a[7]*s,this.z=a[2]*e+a[5]*r+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,r=this.y,s=this.z,a=t.elements,u=1/(a[3]*e+a[7]*r+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*r+a[8]*s+a[12])*u,this.y=(a[1]*e+a[5]*r+a[9]*s+a[13])*u,this.z=(a[2]*e+a[6]*r+a[10]*s+a[14])*u,this}applyQuaternion(t){let e=this.x,r=this.y,s=this.z,a=t.x,u=t.y,c=t.z,d=t.w,f=2*(u*s-c*r),p=2*(c*e-a*s),x=2*(a*r-u*e);return this.x=e+d*f+u*x-c*p,this.y=r+d*p+c*f-a*x,this.z=s+d*x+a*p-u*f,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,r=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*r+a[8]*s,this.y=a[1]*e+a[5]*r+a[9]*s,this.z=a[2]*e+a[6]*r+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let r=this.length();return this.divideScalar(r||1).multiplyScalar(de(r,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,r){return this.x=t.x+(e.x-t.x)*r,this.y=t.y+(e.y-t.y)*r,this.z=t.z+(e.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let r=t.x,s=t.y,a=t.z,u=e.x,c=e.y,d=e.z;return this.x=s*d-a*c,this.y=a*u-r*d,this.z=r*c-s*u,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let r=t.dot(this)/e;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return Cu.copy(this).projectOnVector(t),this.sub(Cu)}reflect(t){return this.sub(Cu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let r=this.dot(t)/e;return Math.acos(de(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,r=this.y-t.y,s=this.z-t.z;return e*e+r*r+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,r){let s=Math.sin(e)*t;return this.x=s*Math.sin(r),this.y=Math.cos(e)*t,this.z=s*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,r){return this.x=t*Math.sin(e),this.y=r,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=r,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,r=Math.sqrt(1-e*e);return this.x=r*Math.cos(t),this.y=e,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cu=new Y,hh=new kn,le=class i{constructor(t,e,r,s,a,u,c,d,f){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,r,s,a,u,c,d,f)}set(t,e,r,s,a,u,c,d,f){let p=this.elements;return p[0]=t,p[1]=s,p[2]=c,p[3]=e,p[4]=a,p[5]=d,p[6]=r,p[7]=u,p[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,r=t.elements;return e[0]=r[0],e[1]=r[1],e[2]=r[2],e[3]=r[3],e[4]=r[4],e[5]=r[5],e[6]=r[6],e[7]=r[7],e[8]=r[8],this}extractBasis(t,e,r){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let r=t.elements,s=e.elements,a=this.elements,u=r[0],c=r[3],d=r[6],f=r[1],p=r[4],x=r[7],m=r[2],v=r[5],M=r[8],T=s[0],y=s[3],g=s[6],R=s[1],A=s[4],S=s[7],F=s[2],D=s[5],U=s[8];return a[0]=u*T+c*R+d*F,a[3]=u*y+c*A+d*D,a[6]=u*g+c*S+d*U,a[1]=f*T+p*R+x*F,a[4]=f*y+p*A+x*D,a[7]=f*g+p*S+x*U,a[2]=m*T+v*R+M*F,a[5]=m*y+v*A+M*D,a[8]=m*g+v*S+M*U,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],r=t[1],s=t[2],a=t[3],u=t[4],c=t[5],d=t[6],f=t[7],p=t[8];return e*u*p-e*c*f-r*a*p+r*c*d+s*a*f-s*u*d}invert(){let t=this.elements,e=t[0],r=t[1],s=t[2],a=t[3],u=t[4],c=t[5],d=t[6],f=t[7],p=t[8],x=p*u-c*f,m=c*d-p*a,v=f*a-u*d,M=e*x+r*m+s*v;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/M;return t[0]=x*T,t[1]=(s*f-p*r)*T,t[2]=(c*r-s*u)*T,t[3]=m*T,t[4]=(p*e-s*d)*T,t[5]=(s*a-c*e)*T,t[6]=v*T,t[7]=(r*d-f*e)*T,t[8]=(u*e-r*a)*T,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,r,s,a,u,c){let d=Math.cos(a),f=Math.sin(a);return this.set(r*d,r*f,-r*(d*u+f*c)+u+t,-s*f,s*d,-s*(-f*u+d*c)+c+e,0,0,1),this}scale(t,e){return this.premultiply(Pu.makeScale(t,e)),this}rotate(t){return this.premultiply(Pu.makeRotation(-t)),this}translate(t,e){return this.premultiply(Pu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),r=Math.sin(t);return this.set(e,-r,0,r,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,r=t.elements;for(let s=0;s<9;s++)if(e[s]!==r[s])return!1;return!0}fromArray(t,e=0){for(let r=0;r<9;r++)this.elements[r]=t[r+e];return this}toArray(t=[],e=0){let r=this.elements;return t[e]=r[0],t[e+1]=r[1],t[e+2]=r[2],t[e+3]=r[3],t[e+4]=r[4],t[e+5]=r[5],t[e+6]=r[6],t[e+7]=r[7],t[e+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Pu=new le;function wc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Us(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sd(){let i=Us("canvas");return i.style.display="block",i}var dh={};function Xr(i){i in dh||(dh[i]=!0,console.warn(i))}function wd(i,t,e){return new Promise(function(r,s){function a(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:r()}}setTimeout(a,e)})}var ph=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mh=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sg(){let i={enabled:!0,workingColorSpace:ir,spaces:{},convert:function(s,a,u){return this.enabled===!1||a===u||!a||!u||(this.spaces[a].transfer===Se&&(s.r=di(s.r),s.g=di(s.g),s.b=di(s.b)),this.spaces[a].primaries!==this.spaces[u].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===Se&&(s.r=Hr(s.r),s.g=Hr(s.g),s.b=Hr(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vi?Ds:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,u){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[u].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,a){return Xr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,a)},toWorkingColorSpace:function(s,a){return Xr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,a)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],r=[.3127,.329];return i.define({[ir]:{primaries:t,whitePoint:r,transfer:Ds,toXYZ:ph,fromXYZ:mh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:t,whitePoint:r,transfer:Se,toXYZ:ph,fromXYZ:mh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),i}var xe=sg();function di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Cr,_a=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let r;if(t instanceof HTMLCanvasElement)r=t;else{Cr===void 0&&(Cr=Us("canvas")),Cr.width=t.width,Cr.height=t.height;let s=Cr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),r=Cr}return r.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Us("canvas");e.width=t.width,e.height=t.height;let r=e.getContext("2d");r.drawImage(t,0,0,t.width,t.height);let s=r.getImageData(0,0,t.width,t.height),a=s.data;for(let u=0;u<a.length;u++)a[u]=di(a[u]/255)*255;return r.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let r=0;r<e.length;r++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[r]=Math.floor(di(e[r]/255)*255):e[r]=di(e[r]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},og=0,Zr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=es(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let r={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let u=0,c=s.length;u<c;u++)s[u].isDataTexture?a.push(Ru(s[u].image)):a.push(Ru(s[u]))}else a=Ru(s);r.url=a}return e||(t.images[this.uuid]=r),r}};function Ru(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_a.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ag=0,Lu=new Y,ln=class i extends mi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,r=Ii,s=Ii,a=On,u=zi,c=En,d=Vn,f=i.DEFAULT_ANISOTROPY,p=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=es(),this.name="",this.source=new Zr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=r,this.wrapT=s,this.magFilter=a,this.minFilter=u,this.anisotropy=f,this.format=c,this.internalFormat=null,this.type=d,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Lu).x}get height(){return this.source.getSize(Lu).y}get depth(){return this.source.getSize(Lu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let r=t[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&r&&s.isVector2&&r.isVector2||s&&r&&s.isVector3&&r.isVector3||s&&r&&s.isMatrix3&&r.isMatrix3?s.copy(r):this[e]=r}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),e||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==cc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gr:t.x=t.x-Math.floor(t.x);break;case Ii:t.x=t.x<0?0:1;break;case ga:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gr:t.y=t.y-Math.floor(t.y);break;case Ii:t.y=t.y<0?0:1;break;case ga:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=cc;ln.DEFAULT_ANISOTROPY=1;var Re=class i{constructor(t=0,e=0,r=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=r,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,r,s){return this.x=t,this.y=e,this.z=r,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,r=this.y,s=this.z,a=this.w,u=t.elements;return this.x=u[0]*e+u[4]*r+u[8]*s+u[12]*a,this.y=u[1]*e+u[5]*r+u[9]*s+u[13]*a,this.z=u[2]*e+u[6]*r+u[10]*s+u[14]*a,this.w=u[3]*e+u[7]*r+u[11]*s+u[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,r,s,a,d=t.elements,f=d[0],p=d[4],x=d[8],m=d[1],v=d[5],M=d[9],T=d[2],y=d[6],g=d[10];if(Math.abs(p-m)<.01&&Math.abs(x-T)<.01&&Math.abs(M-y)<.01){if(Math.abs(p+m)<.1&&Math.abs(x+T)<.1&&Math.abs(M+y)<.1&&Math.abs(f+v+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(f+1)/2,S=(v+1)/2,F=(g+1)/2,D=(p+m)/4,U=(x+T)/4,k=(M+y)/4;return A>S&&A>F?A<.01?(r=0,s=.707106781,a=.707106781):(r=Math.sqrt(A),s=D/r,a=U/r):S>F?S<.01?(r=.707106781,s=0,a=.707106781):(s=Math.sqrt(S),r=D/s,a=k/s):F<.01?(r=.707106781,s=.707106781,a=0):(a=Math.sqrt(F),r=U/a,s=k/a),this.set(r,s,a,e),this}let R=Math.sqrt((y-M)*(y-M)+(x-T)*(x-T)+(m-p)*(m-p));return Math.abs(R)<.001&&(R=1),this.x=(y-M)/R,this.y=(x-T)/R,this.z=(m-p)/R,this.w=Math.acos((f+v+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let r=this.length();return this.divideScalar(r||1).multiplyScalar(de(r,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,r){return this.x=t.x+(e.x-t.x)*r,this.y=t.y+(e.y-t.y)*r,this.z=t.z+(e.z-t.z)*r,this.w=t.w+(e.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},va=class extends mi{constructor(t=1,e=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=r.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e);let s={width:t,height:e,depth:r.depth},a=new ln(s);this.textures=[];let u=r.count;for(let c=0;c<u;c++)this.textures[c]=a.clone(),this.textures[c].isRenderTargetTexture=!0,this.textures[c].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(t={}){let e={minFilter:On,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,r=1){if(this.width!==t||this.height!==e||this.depth!==r){this.width=t,this.height=e,this.depth=r;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=r,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,r=t.textures.length;e<r;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Zr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yn=class extends va{constructor(t=1,e=1,r={}){super(t,e,r),this.isWebGLRenderTarget=!0}},Bs=class extends ln{constructor(t=null,e=1,r=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:r,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ya=class extends ln{constructor(t=null,e=1,r=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:r,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jn=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,r=t.length;e<r;e+=3)this.expandByPoint(Fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,r=t.count;e<r;e++)this.expandByPoint(Fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,r=t.length;e<r;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let r=Fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(r),this.max.copy(t).add(r),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let r=t.geometry;if(r!==void 0){let a=r.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let u=0,c=a.count;u<c;u++)t.isMesh===!0?t.getVertexPosition(u,Fn):Fn.fromBufferAttribute(a,u),Fn.applyMatrix4(t.matrixWorld),this.expandByPoint(Fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Yo.copy(t.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Yo.copy(r.boundingBox)),Yo.applyMatrix4(t.matrixWorld),this.union(Yo)}let s=t.children;for(let a=0,u=s.length;a<u;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Fn),Fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,r;return t.normal.x>0?(e=t.normal.x*this.min.x,r=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,r=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,r+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,r+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,r+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,r+=t.normal.z*this.min.z),e<=-t.constant&&r>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(bs),Jo.subVectors(this.max,bs),Pr.subVectors(t.a,bs),Rr.subVectors(t.b,bs),Lr.subVectors(t.c,bs),Ti.subVectors(Rr,Pr),Ai.subVectors(Lr,Rr),Ki.subVectors(Pr,Lr);let e=[0,-Ti.z,Ti.y,0,-Ai.z,Ai.y,0,-Ki.z,Ki.y,Ti.z,0,-Ti.x,Ai.z,0,-Ai.x,Ki.z,0,-Ki.x,-Ti.y,Ti.x,0,-Ai.y,Ai.x,0,-Ki.y,Ki.x,0];return!Iu(e,Pr,Rr,Lr,Jo)||(e=[1,0,0,0,1,0,0,0,1],!Iu(e,Pr,Rr,Lr,Jo))?!1:(Ko.crossVectors(Ti,Ai),e=[Ko.x,Ko.y,Ko.z],Iu(e,Pr,Rr,Lr,Jo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ai=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Fn=new Y,Yo=new Jn,Pr=new Y,Rr=new Y,Lr=new Y,Ti=new Y,Ai=new Y,Ki=new Y,bs=new Y,Jo=new Y,Ko=new Y,$i=new Y;function Iu(i,t,e,r,s){for(let a=0,u=i.length-3;a<=u;a+=3){$i.fromArray(i,a);let c=s.x*Math.abs($i.x)+s.y*Math.abs($i.y)+s.z*Math.abs($i.z),d=t.dot($i),f=e.dot($i),p=r.dot($i);if(Math.max(-Math.max(d,f,p),Math.min(d,f,p))>c)return!1}return!0}var lg=new Jn,Ts=new Y,Du=new Y,Fi=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let r=this.center;e!==void 0?r.copy(e):lg.setFromPoints(t).getCenter(r);let s=0;for(let a=0,u=t.length;a<u;a++)s=Math.max(s,r.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let r=this.center.distanceToSquared(t);return e.copy(t),r>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ts.subVectors(t,this.center);let e=Ts.lengthSq();if(e>this.radius*this.radius){let r=Math.sqrt(e),s=(r-this.radius)*.5;this.center.addScaledVector(Ts,s/r),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Du.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ts.copy(t.center).add(Du)),this.expandByPoint(Ts.copy(t.center).sub(Du))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},li=new Y,Fu=new Y,$o=new Y,Ei=new Y,Uu=new Y,jo=new Y,Bu=new Y,Ns=class{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let r=e.dot(this.direction);return r<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,r,s){Fu.copy(t).add(e).multiplyScalar(.5),$o.copy(e).sub(t).normalize(),Ei.copy(this.origin).sub(Fu);let a=t.distanceTo(e)*.5,u=-this.direction.dot($o),c=Ei.dot(this.direction),d=-Ei.dot($o),f=Ei.lengthSq(),p=Math.abs(1-u*u),x,m,v,M;if(p>0)if(x=u*d-c,m=u*c-d,M=a*p,x>=0)if(m>=-M)if(m<=M){let T=1/p;x*=T,m*=T,v=x*(x+u*m+2*c)+m*(u*x+m+2*d)+f}else m=a,x=Math.max(0,-(u*m+c)),v=-x*x+m*(m+2*d)+f;else m=-a,x=Math.max(0,-(u*m+c)),v=-x*x+m*(m+2*d)+f;else m<=-M?(x=Math.max(0,-(-u*a+c)),m=x>0?-a:Math.min(Math.max(-a,-d),a),v=-x*x+m*(m+2*d)+f):m<=M?(x=0,m=Math.min(Math.max(-a,-d),a),v=m*(m+2*d)+f):(x=Math.max(0,-(u*a+c)),m=x>0?a:Math.min(Math.max(-a,-d),a),v=-x*x+m*(m+2*d)+f);else m=u>0?-a:a,x=Math.max(0,-(u*m+c)),v=-x*x+m*(m+2*d)+f;return r&&r.copy(this.origin).addScaledVector(this.direction,x),s&&s.copy(Fu).addScaledVector($o,m),v}intersectSphere(t,e){li.subVectors(t.center,this.origin);let r=li.dot(this.direction),s=li.dot(li)-r*r,a=t.radius*t.radius;if(s>a)return null;let u=Math.sqrt(a-s),c=r-u,d=r+u;return d<0?null:c<0?this.at(d,e):this.at(c,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let r=-(this.origin.dot(t.normal)+t.constant)/e;return r>=0?r:null}intersectPlane(t,e){let r=this.distanceToPlane(t);return r===null?null:this.at(r,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let r,s,a,u,c,d,f=1/this.direction.x,p=1/this.direction.y,x=1/this.direction.z,m=this.origin;return f>=0?(r=(t.min.x-m.x)*f,s=(t.max.x-m.x)*f):(r=(t.max.x-m.x)*f,s=(t.min.x-m.x)*f),p>=0?(a=(t.min.y-m.y)*p,u=(t.max.y-m.y)*p):(a=(t.max.y-m.y)*p,u=(t.min.y-m.y)*p),r>u||a>s||((a>r||isNaN(r))&&(r=a),(u<s||isNaN(s))&&(s=u),x>=0?(c=(t.min.z-m.z)*x,d=(t.max.z-m.z)*x):(c=(t.max.z-m.z)*x,d=(t.min.z-m.z)*x),r>d||c>s)||((c>r||r!==r)&&(r=c),(d<s||s!==s)&&(s=d),s<0)?null:this.at(r>=0?r:s,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,r,s,a){Uu.subVectors(e,t),jo.subVectors(r,t),Bu.crossVectors(Uu,jo);let u=this.direction.dot(Bu),c;if(u>0){if(s)return null;c=1}else if(u<0)c=-1,u=-u;else return null;Ei.subVectors(this.origin,t);let d=c*this.direction.dot(jo.crossVectors(Ei,jo));if(d<0)return null;let f=c*this.direction.dot(Uu.cross(Ei));if(f<0||d+f>u)return null;let p=-c*Ei.dot(Bu);return p<0?null:this.at(p/u,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},be=class i{constructor(t,e,r,s,a,u,c,d,f,p,x,m,v,M,T,y){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,r,s,a,u,c,d,f,p,x,m,v,M,T,y)}set(t,e,r,s,a,u,c,d,f,p,x,m,v,M,T,y){let g=this.elements;return g[0]=t,g[4]=e,g[8]=r,g[12]=s,g[1]=a,g[5]=u,g[9]=c,g[13]=d,g[2]=f,g[6]=p,g[10]=x,g[14]=m,g[3]=v,g[7]=M,g[11]=T,g[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,r=t.elements;return e[0]=r[0],e[1]=r[1],e[2]=r[2],e[3]=r[3],e[4]=r[4],e[5]=r[5],e[6]=r[6],e[7]=r[7],e[8]=r[8],e[9]=r[9],e[10]=r[10],e[11]=r[11],e[12]=r[12],e[13]=r[13],e[14]=r[14],e[15]=r[15],this}copyPosition(t){let e=this.elements,r=t.elements;return e[12]=r[12],e[13]=r[13],e[14]=r[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,r){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(t,e,r){return this.set(t.x,e.x,r.x,0,t.y,e.y,r.y,0,t.z,e.z,r.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,r=t.elements,s=1/Ir.setFromMatrixColumn(t,0).length(),a=1/Ir.setFromMatrixColumn(t,1).length(),u=1/Ir.setFromMatrixColumn(t,2).length();return e[0]=r[0]*s,e[1]=r[1]*s,e[2]=r[2]*s,e[3]=0,e[4]=r[4]*a,e[5]=r[5]*a,e[6]=r[6]*a,e[7]=0,e[8]=r[8]*u,e[9]=r[9]*u,e[10]=r[10]*u,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,r=t.x,s=t.y,a=t.z,u=Math.cos(r),c=Math.sin(r),d=Math.cos(s),f=Math.sin(s),p=Math.cos(a),x=Math.sin(a);if(t.order==="XYZ"){let m=u*p,v=u*x,M=c*p,T=c*x;e[0]=d*p,e[4]=-d*x,e[8]=f,e[1]=v+M*f,e[5]=m-T*f,e[9]=-c*d,e[2]=T-m*f,e[6]=M+v*f,e[10]=u*d}else if(t.order==="YXZ"){let m=d*p,v=d*x,M=f*p,T=f*x;e[0]=m+T*c,e[4]=M*c-v,e[8]=u*f,e[1]=u*x,e[5]=u*p,e[9]=-c,e[2]=v*c-M,e[6]=T+m*c,e[10]=u*d}else if(t.order==="ZXY"){let m=d*p,v=d*x,M=f*p,T=f*x;e[0]=m-T*c,e[4]=-u*x,e[8]=M+v*c,e[1]=v+M*c,e[5]=u*p,e[9]=T-m*c,e[2]=-u*f,e[6]=c,e[10]=u*d}else if(t.order==="ZYX"){let m=u*p,v=u*x,M=c*p,T=c*x;e[0]=d*p,e[4]=M*f-v,e[8]=m*f+T,e[1]=d*x,e[5]=T*f+m,e[9]=v*f-M,e[2]=-f,e[6]=c*d,e[10]=u*d}else if(t.order==="YZX"){let m=u*d,v=u*f,M=c*d,T=c*f;e[0]=d*p,e[4]=T-m*x,e[8]=M*x+v,e[1]=x,e[5]=u*p,e[9]=-c*p,e[2]=-f*p,e[6]=v*x+M,e[10]=m-T*x}else if(t.order==="XZY"){let m=u*d,v=u*f,M=c*d,T=c*f;e[0]=d*p,e[4]=-x,e[8]=f*p,e[1]=m*x+T,e[5]=u*p,e[9]=v*x-M,e[2]=M*x-v,e[6]=c*p,e[10]=T*x+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ug,t,cg)}lookAt(t,e,r){let s=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),Ci.crossVectors(r,pn),Ci.lengthSq()===0&&(Math.abs(r.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),Ci.crossVectors(r,pn)),Ci.normalize(),Qo.crossVectors(pn,Ci),s[0]=Ci.x,s[4]=Qo.x,s[8]=pn.x,s[1]=Ci.y,s[5]=Qo.y,s[9]=pn.y,s[2]=Ci.z,s[6]=Qo.z,s[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let r=t.elements,s=e.elements,a=this.elements,u=r[0],c=r[4],d=r[8],f=r[12],p=r[1],x=r[5],m=r[9],v=r[13],M=r[2],T=r[6],y=r[10],g=r[14],R=r[3],A=r[7],S=r[11],F=r[15],D=s[0],U=s[4],k=s[8],C=s[12],E=s[1],O=s[5],G=s[9],Q=s[13],tt=s[2],rt=s[6],X=s[10],ft=s[14],V=s[3],ct=s[7],vt=s[11],Et=s[15];return a[0]=u*D+c*E+d*tt+f*V,a[4]=u*U+c*O+d*rt+f*ct,a[8]=u*k+c*G+d*X+f*vt,a[12]=u*C+c*Q+d*ft+f*Et,a[1]=p*D+x*E+m*tt+v*V,a[5]=p*U+x*O+m*rt+v*ct,a[9]=p*k+x*G+m*X+v*vt,a[13]=p*C+x*Q+m*ft+v*Et,a[2]=M*D+T*E+y*tt+g*V,a[6]=M*U+T*O+y*rt+g*ct,a[10]=M*k+T*G+y*X+g*vt,a[14]=M*C+T*Q+y*ft+g*Et,a[3]=R*D+A*E+S*tt+F*V,a[7]=R*U+A*O+S*rt+F*ct,a[11]=R*k+A*G+S*X+F*vt,a[15]=R*C+A*Q+S*ft+F*Et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],r=t[4],s=t[8],a=t[12],u=t[1],c=t[5],d=t[9],f=t[13],p=t[2],x=t[6],m=t[10],v=t[14],M=t[3],T=t[7],y=t[11],g=t[15];return M*(+a*d*x-s*f*x-a*c*m+r*f*m+s*c*v-r*d*v)+T*(+e*d*v-e*f*m+a*u*m-s*u*v+s*f*p-a*d*p)+y*(+e*f*x-e*c*v-a*u*x+r*u*v+a*c*p-r*f*p)+g*(-s*c*p-e*d*x+e*c*m+s*u*x-r*u*m+r*d*p)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,r){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=r),this}invert(){let t=this.elements,e=t[0],r=t[1],s=t[2],a=t[3],u=t[4],c=t[5],d=t[6],f=t[7],p=t[8],x=t[9],m=t[10],v=t[11],M=t[12],T=t[13],y=t[14],g=t[15],R=x*y*f-T*m*f+T*d*v-c*y*v-x*d*g+c*m*g,A=M*m*f-p*y*f-M*d*v+u*y*v+p*d*g-u*m*g,S=p*T*f-M*x*f+M*c*v-u*T*v-p*c*g+u*x*g,F=M*x*d-p*T*d-M*c*m+u*T*m+p*c*y-u*x*y,D=e*R+r*A+s*S+a*F;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/D;return t[0]=R*U,t[1]=(T*m*a-x*y*a-T*s*v+r*y*v+x*s*g-r*m*g)*U,t[2]=(c*y*a-T*d*a+T*s*f-r*y*f-c*s*g+r*d*g)*U,t[3]=(x*d*a-c*m*a-x*s*f+r*m*f+c*s*v-r*d*v)*U,t[4]=A*U,t[5]=(p*y*a-M*m*a+M*s*v-e*y*v-p*s*g+e*m*g)*U,t[6]=(M*d*a-u*y*a-M*s*f+e*y*f+u*s*g-e*d*g)*U,t[7]=(u*m*a-p*d*a+p*s*f-e*m*f-u*s*v+e*d*v)*U,t[8]=S*U,t[9]=(M*x*a-p*T*a-M*r*v+e*T*v+p*r*g-e*x*g)*U,t[10]=(u*T*a-M*c*a+M*r*f-e*T*f-u*r*g+e*c*g)*U,t[11]=(p*c*a-u*x*a-p*r*f+e*x*f+u*r*v-e*c*v)*U,t[12]=F*U,t[13]=(p*T*s-M*x*s+M*r*m-e*T*m-p*r*y+e*x*y)*U,t[14]=(M*c*s-u*T*s-M*r*d+e*T*d+u*r*y-e*c*y)*U,t[15]=(u*x*s-p*c*s+p*r*d-e*x*d-u*r*m+e*c*m)*U,this}scale(t){let e=this.elements,r=t.x,s=t.y,a=t.z;return e[0]*=r,e[4]*=s,e[8]*=a,e[1]*=r,e[5]*=s,e[9]*=a,e[2]*=r,e[6]*=s,e[10]*=a,e[3]*=r,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,r,s))}makeTranslation(t,e,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,r,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,e,-r,0,0,r,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),r=Math.sin(t);return this.set(e,0,r,0,0,1,0,0,-r,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),r=Math.sin(t);return this.set(e,-r,0,0,r,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let r=Math.cos(e),s=Math.sin(e),a=1-r,u=t.x,c=t.y,d=t.z,f=a*u,p=a*c;return this.set(f*u+r,f*c-s*d,f*d+s*c,0,f*c+s*d,p*c+r,p*d-s*u,0,f*d-s*c,p*d+s*u,a*d*d+r,0,0,0,0,1),this}makeScale(t,e,r){return this.set(t,0,0,0,0,e,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,e,r,s,a,u){return this.set(1,r,a,0,t,1,u,0,e,s,1,0,0,0,0,1),this}compose(t,e,r){let s=this.elements,a=e._x,u=e._y,c=e._z,d=e._w,f=a+a,p=u+u,x=c+c,m=a*f,v=a*p,M=a*x,T=u*p,y=u*x,g=c*x,R=d*f,A=d*p,S=d*x,F=r.x,D=r.y,U=r.z;return s[0]=(1-(T+g))*F,s[1]=(v+S)*F,s[2]=(M-A)*F,s[3]=0,s[4]=(v-S)*D,s[5]=(1-(m+g))*D,s[6]=(y+R)*D,s[7]=0,s[8]=(M+A)*U,s[9]=(y-R)*U,s[10]=(1-(m+T))*U,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,r){let s=this.elements,a=Ir.set(s[0],s[1],s[2]).length(),u=Ir.set(s[4],s[5],s[6]).length(),c=Ir.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),t.x=s[12],t.y=s[13],t.z=s[14],Un.copy(this);let f=1/a,p=1/u,x=1/c;return Un.elements[0]*=f,Un.elements[1]*=f,Un.elements[2]*=f,Un.elements[4]*=p,Un.elements[5]*=p,Un.elements[6]*=p,Un.elements[8]*=x,Un.elements[9]*=x,Un.elements[10]*=x,e.setFromRotationMatrix(Un),r.x=a,r.y=u,r.z=c,this}makePerspective(t,e,r,s,a,u,c=Nn,d=!1){let f=this.elements,p=2*a/(e-t),x=2*a/(r-s),m=(e+t)/(e-t),v=(r+s)/(r-s),M,T;if(d)M=a/(u-a),T=u*a/(u-a);else if(c===Nn)M=-(u+a)/(u-a),T=-2*u*a/(u-a);else if(c===Fs)M=-u/(u-a),T=-u*a/(u-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return f[0]=p,f[4]=0,f[8]=m,f[12]=0,f[1]=0,f[5]=x,f[9]=v,f[13]=0,f[2]=0,f[6]=0,f[10]=M,f[14]=T,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(t,e,r,s,a,u,c=Nn,d=!1){let f=this.elements,p=2/(e-t),x=2/(r-s),m=-(e+t)/(e-t),v=-(r+s)/(r-s),M,T;if(d)M=1/(u-a),T=u/(u-a);else if(c===Nn)M=-2/(u-a),T=-(u+a)/(u-a);else if(c===Fs)M=-1/(u-a),T=-a/(u-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return f[0]=p,f[4]=0,f[8]=0,f[12]=m,f[1]=0,f[5]=x,f[9]=0,f[13]=v,f[2]=0,f[6]=0,f[10]=M,f[14]=T,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(t){let e=this.elements,r=t.elements;for(let s=0;s<16;s++)if(e[s]!==r[s])return!1;return!0}fromArray(t,e=0){for(let r=0;r<16;r++)this.elements[r]=t[r+e];return this}toArray(t=[],e=0){let r=this.elements;return t[e]=r[0],t[e+1]=r[1],t[e+2]=r[2],t[e+3]=r[3],t[e+4]=r[4],t[e+5]=r[5],t[e+6]=r[6],t[e+7]=r[7],t[e+8]=r[8],t[e+9]=r[9],t[e+10]=r[10],t[e+11]=r[11],t[e+12]=r[12],t[e+13]=r[13],t[e+14]=r[14],t[e+15]=r[15],t}},Ir=new Y,Un=new be,ug=new Y(0,0,0),cg=new Y(1,1,1),Ci=new Y,Qo=new Y,pn=new Y,gh=new be,xh=new kn,zn=class i{constructor(t=0,e=0,r=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=r,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,r,s=this._order){return this._x=t,this._y=e,this._z=r,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,r=!0){let s=t.elements,a=s[0],u=s[4],c=s[8],d=s[1],f=s[5],p=s[9],x=s[2],m=s[6],v=s[10];switch(e){case"XYZ":this._y=Math.asin(de(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-p,v),this._z=Math.atan2(-u,a)):(this._x=Math.atan2(m,f),this._z=0);break;case"YXZ":this._x=Math.asin(-de(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(c,v),this._z=Math.atan2(d,f)):(this._y=Math.atan2(-x,a),this._z=0);break;case"ZXY":this._x=Math.asin(de(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-x,v),this._z=Math.atan2(-u,f)):(this._y=0,this._z=Math.atan2(d,a));break;case"ZYX":this._y=Math.asin(-de(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(m,v),this._z=Math.atan2(d,a)):(this._x=0,this._z=Math.atan2(-u,f));break;case"YZX":this._z=Math.asin(de(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-p,f),this._y=Math.atan2(-x,a)):(this._x=0,this._y=Math.atan2(c,v));break;case"XZY":this._z=Math.asin(-de(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(m,f),this._y=Math.atan2(c,a)):(this._x=Math.atan2(-p,v),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,r){return gh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gh,e,r)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xh.setFromEuler(this),this.setFromQuaternion(xh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var Yr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},fg=0,_h=new Y,Dr=new kn,ui=new be,ta=new Y,As=new Y,hg=new Y,dg=new kn,vh=new Y(1,0,0),yh=new Y(0,1,0),Mh=new Y(0,0,1),Sh={type:"added"},pg={type:"removed"},Fr={type:"childadded",child:null},Nu={type:"childremoved",child:null},en=class i extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Y,e=new zn,r=new kn,s=new Y(1,1,1);function a(){r.setFromEuler(e,!1)}function u(){e.setFromQuaternion(r,void 0,!1)}e._onChange(a),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new be},normalMatrix:{value:new le}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Dr.setFromAxisAngle(t,e),this.quaternion.multiply(Dr),this}rotateOnWorldAxis(t,e){return Dr.setFromAxisAngle(t,e),this.quaternion.premultiply(Dr),this}rotateX(t){return this.rotateOnAxis(vh,t)}rotateY(t){return this.rotateOnAxis(yh,t)}rotateZ(t){return this.rotateOnAxis(Mh,t)}translateOnAxis(t,e){return _h.copy(t).applyQuaternion(this.quaternion),this.position.add(_h.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vh,t)}translateY(t){return this.translateOnAxis(yh,t)}translateZ(t){return this.translateOnAxis(Mh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(t,e,r){t.isVector3?ta.copy(t):ta.set(t,e,r);let s=this.parent;this.updateWorldMatrix(!0,!1),As.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(As,ta,this.up):ui.lookAt(ta,As,this.up),this.quaternion.setFromRotationMatrix(ui),s&&(ui.extractRotation(s.matrixWorld),Dr.setFromRotationMatrix(ui),this.quaternion.premultiply(Dr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Sh),Fr.child=t,this.dispatchEvent(Fr),Fr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pg),Nu.child=t,this.dispatchEvent(Nu),Nu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Sh),Fr.child=t,this.dispatchEvent(Fr),Fr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let r=0,s=this.children.length;r<s;r++){let u=this.children[r].getObjectByProperty(t,e);if(u!==void 0)return u}}getObjectsByProperty(t,e,r=[]){this[t]===e&&r.push(this);let s=this.children;for(let a=0,u=s.length;a<u;a++)s[a].getObjectsByProperty(t,e,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,t,hg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,dg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let r=0,s=e.length;r<s;r++)e[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let r=0,s=e.length;r<s;r++)e[r].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let r=0,s=e.length;r<s;r++)e[r].updateMatrixWorld(t)}updateWorldMatrix(t,e){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let a=0,u=s.length;a<u;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",r={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(c,d){return c[d.uuid]===void 0&&(c[d.uuid]=d.toJSON(t)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let d=c.shapes;if(Array.isArray(d))for(let f=0,p=d.length;f<p;f++){let x=d[f];a(t.shapes,x)}else a(t.shapes,d)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let d=0,f=this.material.length;d<f;d++)c.push(a(t.materials,this.material[d]));s.material=c}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let d=this.animations[c];s.animations.push(a(t.animations,d))}}if(e){let c=u(t.geometries),d=u(t.materials),f=u(t.textures),p=u(t.images),x=u(t.shapes),m=u(t.skeletons),v=u(t.animations),M=u(t.nodes);c.length>0&&(r.geometries=c),d.length>0&&(r.materials=d),f.length>0&&(r.textures=f),p.length>0&&(r.images=p),x.length>0&&(r.shapes=x),m.length>0&&(r.skeletons=m),v.length>0&&(r.animations=v),M.length>0&&(r.nodes=M)}return r.object=s,r;function u(c){let d=[];for(let f in c){let p=c[f];delete p.metadata,d.push(p)}return d}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let r=0;r<t.children.length;r++){let s=t.children[r];this.add(s.clone())}return this}};en.DEFAULT_UP=new Y(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bn=new Y,ci=new Y,Ou=new Y,fi=new Y,Ur=new Y,Br=new Y,wh=new Y,ku=new Y,zu=new Y,Vu=new Y,Hu=new Re,Gu=new Re,Wu=new Re,Li=class i{constructor(t=new Y,e=new Y,r=new Y){this.a=t,this.b=e,this.c=r}static getNormal(t,e,r,s){s.subVectors(r,e),Bn.subVectors(t,e),s.cross(Bn);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,r,s,a){Bn.subVectors(s,e),ci.subVectors(r,e),Ou.subVectors(t,e);let u=Bn.dot(Bn),c=Bn.dot(ci),d=Bn.dot(Ou),f=ci.dot(ci),p=ci.dot(Ou),x=u*f-c*c;if(x===0)return a.set(0,0,0),null;let m=1/x,v=(f*d-c*p)*m,M=(u*p-c*d)*m;return a.set(1-v-M,M,v)}static containsPoint(t,e,r,s){return this.getBarycoord(t,e,r,s,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(t,e,r,s,a,u,c,d){return this.getBarycoord(t,e,r,s,fi)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(a,fi.x),d.addScaledVector(u,fi.y),d.addScaledVector(c,fi.z),d)}static getInterpolatedAttribute(t,e,r,s,a,u){return Hu.setScalar(0),Gu.setScalar(0),Wu.setScalar(0),Hu.fromBufferAttribute(t,e),Gu.fromBufferAttribute(t,r),Wu.fromBufferAttribute(t,s),u.setScalar(0),u.addScaledVector(Hu,a.x),u.addScaledVector(Gu,a.y),u.addScaledVector(Wu,a.z),u}static isFrontFacing(t,e,r,s){return Bn.subVectors(r,e),ci.subVectors(t,e),Bn.cross(ci).dot(s)<0}set(t,e,r){return this.a.copy(t),this.b.copy(e),this.c.copy(r),this}setFromPointsAndIndices(t,e,r,s){return this.a.copy(t[e]),this.b.copy(t[r]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,r,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Bn.cross(ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,r,s,a){return i.getInterpolation(t,this.a,this.b,this.c,e,r,s,a)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let r=this.a,s=this.b,a=this.c,u,c;Ur.subVectors(s,r),Br.subVectors(a,r),ku.subVectors(t,r);let d=Ur.dot(ku),f=Br.dot(ku);if(d<=0&&f<=0)return e.copy(r);zu.subVectors(t,s);let p=Ur.dot(zu),x=Br.dot(zu);if(p>=0&&x<=p)return e.copy(s);let m=d*x-p*f;if(m<=0&&d>=0&&p<=0)return u=d/(d-p),e.copy(r).addScaledVector(Ur,u);Vu.subVectors(t,a);let v=Ur.dot(Vu),M=Br.dot(Vu);if(M>=0&&v<=M)return e.copy(a);let T=v*f-d*M;if(T<=0&&f>=0&&M<=0)return c=f/(f-M),e.copy(r).addScaledVector(Br,c);let y=p*M-v*x;if(y<=0&&x-p>=0&&v-M>=0)return wh.subVectors(a,s),c=(x-p)/(x-p+(v-M)),e.copy(s).addScaledVector(wh,c);let g=1/(y+T+m);return u=T*g,c=m*g,e.copy(r).addScaledVector(Ur,u).addScaledVector(Br,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},bd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},ea={h:0,s:0,l:0};function qu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ue=class{constructor(t,e,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,r)}set(t,e,r){if(e===void 0&&r===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,r);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,r,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=r,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,r,s=xe.workingColorSpace){if(t=Mc(t,1),e=de(e,0,1),r=de(r,0,1),e===0)this.r=this.g=this.b=r;else{let a=r<=.5?r*(1+e):r+e-r*e,u=2*r-a;this.r=qu(u,a,t+1/3),this.g=qu(u,a,t),this.b=qu(u,a,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=an){function r(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,u=s[1],c=s[2];switch(u){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return r(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return r(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return r(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=s[1],u=a.length;if(u===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(u===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=an){let r=bd[t.toLowerCase()];return r!==void 0?this.setHex(r,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=di(t.r),this.g=di(t.g),this.b=di(t.b),this}copyLinearToSRGB(t){return this.r=Hr(t.r),this.g=Hr(t.g),this.b=Hr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return xe.workingToColorSpace(Qe.copy(this),t),Math.round(de(Qe.r*255,0,255))*65536+Math.round(de(Qe.g*255,0,255))*256+Math.round(de(Qe.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(Qe.copy(this),e);let r=Qe.r,s=Qe.g,a=Qe.b,u=Math.max(r,s,a),c=Math.min(r,s,a),d,f,p=(c+u)/2;if(c===u)d=0,f=0;else{let x=u-c;switch(f=p<=.5?x/(u+c):x/(2-u-c),u){case r:d=(s-a)/x+(s<a?6:0);break;case s:d=(a-r)/x+2;break;case a:d=(r-s)/x+4;break}d/=6}return t.h=d,t.s=f,t.l=p,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=an){xe.workingToColorSpace(Qe.copy(this),t);let e=Qe.r,r=Qe.g,s=Qe.b;return t!==an?`color(${t} ${e.toFixed(3)} ${r.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(r*255)},${Math.round(s*255)})`}offsetHSL(t,e,r){return this.getHSL(Pi),this.setHSL(Pi.h+t,Pi.s+e,Pi.l+r)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,r){return this.r=t.r+(e.r-t.r)*r,this.g=t.g+(e.g-t.g)*r,this.b=t.b+(e.b-t.b)*r,this}lerpHSL(t,e){this.getHSL(Pi),t.getHSL(ea);let r=Ls(Pi.h,ea.h,e),s=Ls(Pi.s,ea.s,e),a=Ls(Pi.l,ea.l,e);return this.setHSL(r,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,r=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*r+a[6]*s,this.g=a[1]*e+a[4]*r+a[7]*s,this.b=a[2]*e+a[5]*r+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new ue;ue.NAMES=bd;var mg=0,Ui=class extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=es(),this.name="",this.type="Material",this.blending=er,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pa,this.blendDst=ma,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tr,this.stencilZFail=tr,this.stencilZPass=tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let r=t[e];if(r===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(r):s&&s.isVector3&&r&&r.isVector3?s.copy(r):this[e]=r}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(t).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(t).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(t).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(t).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(t).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==er&&(r.blending=this.blending),this.side!==pi&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==pa&&(r.blendSrc=this.blendSrc),this.blendDst!==ma&&(r.blendDst=this.blendDst),this.blendEquation!==Di&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==nr&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qu&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==tr&&(r.stencilFail=this.stencilFail),this.stencilZFail!==tr&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==tr&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function s(a){let u=[];for(let c in a){let d=a[c];delete d.metadata,u.push(d)}return u}if(e){let a=s(t.textures),u=s(t.images);a.length>0&&(r.textures=a),u.length>0&&(r.images=u)}return r}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,r=null;if(e!==null){let s=e.length;r=new Array(s);for(let a=0;a!==s;++a)r[a]=e[a].clone()}return this.clippingPlanes=r,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Os=class extends Ui{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=Wa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ze=new Y,na=new he,gg=0,hn=class{constructor(t,e,r=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=r,this.usage=tc,this.updateRanges=[],this.gpuType=Hn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,r){t*=this.itemSize,r*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[r+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,r=this.count;e<r;e++)na.fromBufferAttribute(this,e),na.applyMatrix3(t),this.setXY(e,na.x,na.y);else if(this.itemSize===3)for(let e=0,r=this.count;e<r;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,r=this.count;e<r;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,r=this.count;e<r;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,r=this.count;e<r;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let r=this.array[t*this.itemSize+e];return this.normalized&&(r=Vr(r,this.array)),r}setComponent(t,e,r){return this.normalized&&(r=on(r,this.array)),this.array[t*this.itemSize+e]=r,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Vr(e,this.array)),e}setX(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Vr(e,this.array)),e}setY(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Vr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Vr(e,this.array)),e}setW(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,r){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),r=on(r,this.array)),this.array[t+0]=e,this.array[t+1]=r,this}setXYZ(t,e,r,s){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),r=on(r,this.array),s=on(s,this.array)),this.array[t+0]=e,this.array[t+1]=r,this.array[t+2]=s,this}setXYZW(t,e,r,s,a){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),r=on(r,this.array),s=on(s,this.array),a=on(a,this.array)),this.array[t+0]=e,this.array[t+1]=r,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==tc&&(t.usage=this.usage),t}};var ks=class extends hn{constructor(t,e,r){super(new Uint16Array(t),e,r)}};var zs=class extends hn{constructor(t,e,r){super(new Uint32Array(t),e,r)}};var Xe=class extends hn{constructor(t,e,r){super(new Float32Array(t),e,r)}},xg=0,bn=new be,Xu=new en,Nr=new Y,mn=new Jn,Es=new Jn,qe=new Y,Tn=class i extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wc(t)?zs:ks)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,r=0){this.groups.push({start:t,count:e,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let a=new le().getNormalMatrix(t);r.applyNormalMatrix(a),r.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return bn.makeRotationFromQuaternion(t),this.applyMatrix4(bn),this}rotateX(t){return bn.makeRotationX(t),this.applyMatrix4(bn),this}rotateY(t){return bn.makeRotationY(t),this.applyMatrix4(bn),this}rotateZ(t){return bn.makeRotationZ(t),this.applyMatrix4(bn),this}translate(t,e,r){return bn.makeTranslation(t,e,r),this.applyMatrix4(bn),this}scale(t,e,r){return bn.makeScale(t,e,r),this.applyMatrix4(bn),this}lookAt(t){return Xu.lookAt(t),Xu.updateMatrix(),this.applyMatrix4(Xu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nr).negate(),this.translate(Nr.x,Nr.y,Nr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let r=[];for(let s=0,a=t.length;s<a;s++){let u=t[s];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new Xe(r,3))}else{let r=Math.min(t.length,e.count);for(let s=0;s<r;s++){let a=t[s];e.setXYZ(s,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let r=0,s=e.length;r<s;r++){let a=e[r];mn.setFromBufferAttribute(a),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let r=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let a=0,u=e.length;a<u;a++){let c=e[a];Es.setFromBufferAttribute(c),this.morphTargetsRelative?(qe.addVectors(mn.min,Es.min),mn.expandByPoint(qe),qe.addVectors(mn.max,Es.max),mn.expandByPoint(qe)):(mn.expandByPoint(Es.min),mn.expandByPoint(Es.max))}mn.getCenter(r);let s=0;for(let a=0,u=t.count;a<u;a++)qe.fromBufferAttribute(t,a),s=Math.max(s,r.distanceToSquared(qe));if(e)for(let a=0,u=e.length;a<u;a++){let c=e[a],d=this.morphTargetsRelative;for(let f=0,p=c.count;f<p;f++)qe.fromBufferAttribute(c,f),d&&(Nr.fromBufferAttribute(t,f),qe.add(Nr)),s=Math.max(s,r.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=e.position,s=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hn(new Float32Array(4*r.count),4));let u=this.getAttribute("tangent"),c=[],d=[];for(let k=0;k<r.count;k++)c[k]=new Y,d[k]=new Y;let f=new Y,p=new Y,x=new Y,m=new he,v=new he,M=new he,T=new Y,y=new Y;function g(k,C,E){f.fromBufferAttribute(r,k),p.fromBufferAttribute(r,C),x.fromBufferAttribute(r,E),m.fromBufferAttribute(a,k),v.fromBufferAttribute(a,C),M.fromBufferAttribute(a,E),p.sub(f),x.sub(f),v.sub(m),M.sub(m);let O=1/(v.x*M.y-M.x*v.y);isFinite(O)&&(T.copy(p).multiplyScalar(M.y).addScaledVector(x,-v.y).multiplyScalar(O),y.copy(x).multiplyScalar(v.x).addScaledVector(p,-M.x).multiplyScalar(O),c[k].add(T),c[C].add(T),c[E].add(T),d[k].add(y),d[C].add(y),d[E].add(y))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let k=0,C=R.length;k<C;++k){let E=R[k],O=E.start,G=E.count;for(let Q=O,tt=O+G;Q<tt;Q+=3)g(t.getX(Q+0),t.getX(Q+1),t.getX(Q+2))}let A=new Y,S=new Y,F=new Y,D=new Y;function U(k){F.fromBufferAttribute(s,k),D.copy(F);let C=c[k];A.copy(C),A.sub(F.multiplyScalar(F.dot(C))).normalize(),S.crossVectors(D,C);let O=S.dot(d[k])<0?-1:1;u.setXYZW(k,A.x,A.y,A.z,O)}for(let k=0,C=R.length;k<C;++k){let E=R[k],O=E.start,G=E.count;for(let Q=O,tt=O+G;Q<tt;Q+=3)U(t.getX(Q+0)),U(t.getX(Q+1)),U(t.getX(Q+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new hn(new Float32Array(e.count*3),3),this.setAttribute("normal",r);else for(let m=0,v=r.count;m<v;m++)r.setXYZ(m,0,0,0);let s=new Y,a=new Y,u=new Y,c=new Y,d=new Y,f=new Y,p=new Y,x=new Y;if(t)for(let m=0,v=t.count;m<v;m+=3){let M=t.getX(m+0),T=t.getX(m+1),y=t.getX(m+2);s.fromBufferAttribute(e,M),a.fromBufferAttribute(e,T),u.fromBufferAttribute(e,y),p.subVectors(u,a),x.subVectors(s,a),p.cross(x),c.fromBufferAttribute(r,M),d.fromBufferAttribute(r,T),f.fromBufferAttribute(r,y),c.add(p),d.add(p),f.add(p),r.setXYZ(M,c.x,c.y,c.z),r.setXYZ(T,d.x,d.y,d.z),r.setXYZ(y,f.x,f.y,f.z)}else for(let m=0,v=e.count;m<v;m+=3)s.fromBufferAttribute(e,m+0),a.fromBufferAttribute(e,m+1),u.fromBufferAttribute(e,m+2),p.subVectors(u,a),x.subVectors(s,a),p.cross(x),r.setXYZ(m+0,p.x,p.y,p.z),r.setXYZ(m+1,p.x,p.y,p.z),r.setXYZ(m+2,p.x,p.y,p.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,r=t.count;e<r;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(c,d){let f=c.array,p=c.itemSize,x=c.normalized,m=new f.constructor(d.length*p),v=0,M=0;for(let T=0,y=d.length;T<y;T++){c.isInterleavedBufferAttribute?v=d[T]*c.data.stride+c.offset:v=d[T]*p;for(let g=0;g<p;g++)m[M++]=f[v++]}return new hn(m,p,x)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,r=this.index.array,s=this.attributes;for(let c in s){let d=s[c],f=t(d,r);e.setAttribute(c,f)}let a=this.morphAttributes;for(let c in a){let d=[],f=a[c];for(let p=0,x=f.length;p<x;p++){let m=f[p],v=t(m,r);d.push(v)}e.morphAttributes[c]=d}e.morphTargetsRelative=this.morphTargetsRelative;let u=this.groups;for(let c=0,d=u.length;c<d;c++){let f=u[c];e.addGroup(f.start,f.count,f.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let d=this.parameters;for(let f in d)d[f]!==void 0&&(t[f]=d[f]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let r=this.attributes;for(let d in r){let f=r[d];t.data.attributes[d]=f.toJSON(t.data)}let s={},a=!1;for(let d in this.morphAttributes){let f=this.morphAttributes[d],p=[];for(let x=0,m=f.length;x<m;x++){let v=f[x];p.push(v.toJSON(t.data))}p.length>0&&(s[d]=p,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let u=this.groups;u.length>0&&(t.data.groups=JSON.parse(JSON.stringify(u)));let c=this.boundingSphere;return c!==null&&(t.data.boundingSphere=c.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let s=t.attributes;for(let f in s){let p=s[f];this.setAttribute(f,p.clone(e))}let a=t.morphAttributes;for(let f in a){let p=[],x=a[f];for(let m=0,v=x.length;m<v;m++)p.push(x[m].clone(e));this.morphAttributes[f]=p}this.morphTargetsRelative=t.morphTargetsRelative;let u=t.groups;for(let f=0,p=u.length;f<p;f++){let x=u[f];this.addGroup(x.start,x.count,x.materialIndex)}let c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());let d=t.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},bh=new be,ji=new Ns,ia=new Fi,Th=new Y,ra=new Y,sa=new Y,oa=new Y,Zu=new Y,aa=new Y,Ah=new Y,la=new Y,Ue=class extends en{constructor(t=new Tn,e=new Os){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,r=Object.keys(e);if(r.length>0){let s=e[r[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,u=s.length;a<u;a++){let c=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}getVertexPosition(t,e){let r=this.geometry,s=r.attributes.position,a=r.morphAttributes.position,u=r.morphTargetsRelative;e.fromBufferAttribute(s,t);let c=this.morphTargetInfluences;if(a&&c){aa.set(0,0,0);for(let d=0,f=a.length;d<f;d++){let p=c[d],x=a[d];p!==0&&(Zu.fromBufferAttribute(x,t),u?aa.addScaledVector(Zu,p):aa.addScaledVector(Zu.sub(e),p))}e.add(aa)}return e}raycast(t,e){let r=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),ia.copy(r.boundingSphere),ia.applyMatrix4(a),ji.copy(t.ray).recast(t.near),!(ia.containsPoint(ji.origin)===!1&&(ji.intersectSphere(ia,Th)===null||ji.origin.distanceToSquared(Th)>(t.far-t.near)**2))&&(bh.copy(a).invert(),ji.copy(t.ray).applyMatrix4(bh),!(r.boundingBox!==null&&ji.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(t,e,ji)))}_computeIntersections(t,e,r){let s,a=this.geometry,u=this.material,c=a.index,d=a.attributes.position,f=a.attributes.uv,p=a.attributes.uv1,x=a.attributes.normal,m=a.groups,v=a.drawRange;if(c!==null)if(Array.isArray(u))for(let M=0,T=m.length;M<T;M++){let y=m[M],g=u[y.materialIndex],R=Math.max(y.start,v.start),A=Math.min(c.count,Math.min(y.start+y.count,v.start+v.count));for(let S=R,F=A;S<F;S+=3){let D=c.getX(S),U=c.getX(S+1),k=c.getX(S+2);s=ua(this,g,t,r,f,p,x,D,U,k),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let M=Math.max(0,v.start),T=Math.min(c.count,v.start+v.count);for(let y=M,g=T;y<g;y+=3){let R=c.getX(y),A=c.getX(y+1),S=c.getX(y+2);s=ua(this,u,t,r,f,p,x,R,A,S),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}else if(d!==void 0)if(Array.isArray(u))for(let M=0,T=m.length;M<T;M++){let y=m[M],g=u[y.materialIndex],R=Math.max(y.start,v.start),A=Math.min(d.count,Math.min(y.start+y.count,v.start+v.count));for(let S=R,F=A;S<F;S+=3){let D=S,U=S+1,k=S+2;s=ua(this,g,t,r,f,p,x,D,U,k),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let M=Math.max(0,v.start),T=Math.min(d.count,v.start+v.count);for(let y=M,g=T;y<g;y+=3){let R=y,A=y+1,S=y+2;s=ua(this,u,t,r,f,p,x,R,A,S),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}}};function _g(i,t,e,r,s,a,u,c){let d;if(t.side===Ke?d=r.intersectTriangle(u,a,s,!0,c):d=r.intersectTriangle(s,a,u,t.side===pi,c),d===null)return null;la.copy(c),la.applyMatrix4(i.matrixWorld);let f=e.ray.origin.distanceTo(la);return f<e.near||f>e.far?null:{distance:f,point:la.clone(),object:i}}function ua(i,t,e,r,s,a,u,c,d,f){i.getVertexPosition(c,ra),i.getVertexPosition(d,sa),i.getVertexPosition(f,oa);let p=_g(i,t,e,r,ra,sa,oa,Ah);if(p){let x=new Y;Li.getBarycoord(Ah,ra,sa,oa,x),s&&(p.uv=Li.getInterpolatedAttribute(s,c,d,f,x,new he)),a&&(p.uv1=Li.getInterpolatedAttribute(a,c,d,f,x,new he)),u&&(p.normal=Li.getInterpolatedAttribute(u,c,d,f,x,new Y),p.normal.dot(r.direction)>0&&p.normal.multiplyScalar(-1));let m={a:c,b:d,c:f,normal:new Y,materialIndex:0};Li.getNormal(ra,sa,oa,m.normal),p.face=m,p.barycoord=x}return p}var Bi=class i extends Tn{constructor(t=1,e=1,r=1,s=1,a=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:r,widthSegments:s,heightSegments:a,depthSegments:u};let c=this;s=Math.floor(s),a=Math.floor(a),u=Math.floor(u);let d=[],f=[],p=[],x=[],m=0,v=0;M("z","y","x",-1,-1,r,e,t,u,a,0),M("z","y","x",1,-1,r,e,-t,u,a,1),M("x","z","y",1,1,t,r,e,s,u,2),M("x","z","y",1,-1,t,r,-e,s,u,3),M("x","y","z",1,-1,t,e,r,s,a,4),M("x","y","z",-1,-1,t,e,-r,s,a,5),this.setIndex(d),this.setAttribute("position",new Xe(f,3)),this.setAttribute("normal",new Xe(p,3)),this.setAttribute("uv",new Xe(x,2));function M(T,y,g,R,A,S,F,D,U,k,C){let E=S/U,O=F/k,G=S/2,Q=F/2,tt=D/2,rt=U+1,X=k+1,ft=0,V=0,ct=new Y;for(let vt=0;vt<X;vt++){let Et=vt*O-Q;for(let kt=0;kt<rt;kt++){let qt=kt*E-G;ct[T]=qt*R,ct[y]=Et*A,ct[g]=tt,f.push(ct.x,ct.y,ct.z),ct[T]=0,ct[y]=0,ct[g]=D>0?1:-1,p.push(ct.x,ct.y,ct.z),x.push(kt/U),x.push(1-vt/k),ft+=1}}for(let vt=0;vt<k;vt++)for(let Et=0;Et<U;Et++){let kt=m+Et+rt*vt,qt=m+Et+rt*(vt+1),It=m+(Et+1)+rt*(vt+1),se=m+(Et+1)+rt*vt;d.push(kt,qt,se),d.push(qt,It,se),V+=6}c.addGroup(v,V,C),v+=V,m+=ft}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function lr(i){let t={};for(let e in i){t[e]={};for(let r in i[e]){let s=i[e][r];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][r]=null):t[e][r]=s.clone():Array.isArray(s)?t[e][r]=s.slice():t[e][r]=s}}return t}function nn(i){let t={};for(let e=0;e<i.length;e++){let r=lr(i[e]);for(let s in r)t[s]=r[s]}return t}function vg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function bc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var Td={clone:lr,merge:nn},yg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends Ui{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yg,this.fragmentShader=Mg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=lr(t.uniforms),this.uniformsGroups=vg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let u=this.uniforms[s].value;u&&u.isTexture?e.uniforms[s]={type:"t",value:u.toJSON(t).uuid}:u&&u.isColor?e.uniforms[s]={type:"c",value:u.getHex()}:u&&u.isVector2?e.uniforms[s]={type:"v2",value:u.toArray()}:u&&u.isVector3?e.uniforms[s]={type:"v3",value:u.toArray()}:u&&u.isVector4?e.uniforms[s]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?e.uniforms[s]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?e.uniforms[s]={type:"m4",value:u.toArray()}:e.uniforms[s]={value:u}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let r={};for(let s in this.extensions)this.extensions[s]===!0&&(r[s]=!0);return Object.keys(r).length>0&&(e.extensions=r),e}},Vs=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ri=new Y,Eh=new he,Ch=new he,tn=class extends Vs{constructor(t=50,e=1,r=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=r,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=qr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Rs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qr*2*Math.atan(Math.tan(Rs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,r){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z)}getViewSize(t,e){return this.getViewBounds(t,Eh,Ch),e.subVectors(Ch,Eh)}setViewOffset(t,e,r,s,a,u){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=r,this.view.offsetY=s,this.view.width=a,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Rs*.5*this.fov)/this.zoom,r=2*e,s=this.aspect*r,a=-.5*s,u=this.view;if(this.view!==null&&this.view.enabled){let d=u.fullWidth,f=u.fullHeight;a+=u.offsetX*s/d,e-=u.offsetY*r/f,s*=u.width/d,r*=u.height/f}let c=this.filmOffset;c!==0&&(a+=t*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-r,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Or=-90,kr=1,Ma=class extends en{constructor(t,e,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(Or,kr,t,e);s.layers=this.layers,this.add(s);let a=new tn(Or,kr,t,e);a.layers=this.layers,this.add(a);let u=new tn(Or,kr,t,e);u.layers=this.layers,this.add(u);let c=new tn(Or,kr,t,e);c.layers=this.layers,this.add(c);let d=new tn(Or,kr,t,e);d.layers=this.layers,this.add(d);let f=new tn(Or,kr,t,e);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[r,s,a,u,c,d]=e;for(let f of e)this.remove(f);if(t===Nn)r.up.set(0,1,0),r.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(t===Fs)r.up.set(0,-1,0),r.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let f of e)this.add(f),f.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:r,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,u,c,d,f,p]=this.children,x=t.getRenderTarget(),m=t.getActiveCubeFace(),v=t.getActiveMipmapLevel(),M=t.xr.enabled;t.xr.enabled=!1;let T=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,t.setRenderTarget(r,0,s),t.render(e,a),t.setRenderTarget(r,1,s),t.render(e,u),t.setRenderTarget(r,2,s),t.render(e,c),t.setRenderTarget(r,3,s),t.render(e,d),t.setRenderTarget(r,4,s),t.render(e,f),r.texture.generateMipmaps=T,t.setRenderTarget(r,5,s),t.render(e,p),t.setRenderTarget(x,m,v),t.xr.enabled=M,r.texture.needsPMREMUpdate=!0}},Hs=class extends ln{constructor(t=[],e=or,r,s,a,u,c,d,f,p){super(t,e,r,s,a,u,c,d,f,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Sa=class extends Yn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let r={width:t,height:t,depth:1},s=[r,r,r,r,r,r];this.texture=new Hs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bi(5,5,5),a=new gn({name:"CubemapFromEquirect",uniforms:lr(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Ke,blending:xi});a.uniforms.tEquirect.value=e;let u=new Ue(s,a),c=e.minFilter;return e.minFilter===zi&&(e.minFilter=On),new Ma(1,10,this).update(t,u),e.minFilter=c,u.geometry.dispose(),u.material.dispose(),this}clear(t,e=!0,r=!0,s=!0){let a=t.getRenderTarget();for(let u=0;u<6;u++)t.setRenderTarget(this,u),t.clear(e,r,s);t.setRenderTarget(a)}},hi=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sg={type:"move"},Jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let r of t.hand.values())this._getHandJoint(e,r)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,r){let s=null,a=null,u=null,c=this._targetRay,d=this._grip,f=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(f&&t.hand){u=!0;for(let T of t.hand.values()){let y=e.getJointPose(T,r),g=this._getHandJoint(f,T);y!==null&&(g.matrix.fromArray(y.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=y.radius),g.visible=y!==null}let p=f.joints["index-finger-tip"],x=f.joints["thumb-tip"],m=p.position.distanceTo(x.position),v=.02,M=.005;f.inputState.pinching&&m>v+M?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!f.inputState.pinching&&m<=v-M&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else d!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,r),a!==null&&(d.matrix.fromArray(a.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,a.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(a.linearVelocity)):d.hasLinearVelocity=!1,a.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(a.angularVelocity)):d.hasAngularVelocity=!1));c!==null&&(s=e.getPose(t.targetRaySpace,r),s===null&&a!==null&&(s=a),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(Sg)))}return c!==null&&(c.visible=s!==null),d!==null&&(d.visible=a!==null),f!==null&&(f.visible=u!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let r=new hi;r.matrixAutoUpdate=!1,r.visible=!1,t.joints[e.jointName]=r,t.add(r)}return t.joints[e.jointName]}},Gs=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ue(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ws=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var wa=class extends ln{constructor(t=null,e=1,r=1,s,a,u,c,d,f=dn,p=dn,x,m){super(null,u,c,d,f,p,s,a,x,m),this.isDataTexture=!0,this.image={data:t,width:e,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qs=class extends hn{constructor(t,e,r,s=1){super(t,e,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},zr=new be,Ph=new be,ca=[],Rh=new Jn,wg=new be,Cs=new Ue,Ps=new Fi,rr=class extends Ue{constructor(t,e,r){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new qs(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<r;s++)this.setMatrixAt(s,wg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<e;r++)this.getMatrixAt(r,zr),Rh.copy(t.boundingBox).applyMatrix4(zr),this.boundingBox.union(Rh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<e;r++)this.getMatrixAt(r,zr),Ps.copy(t.boundingSphere).applyMatrix4(zr),this.boundingSphere.union(Ps)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let r=e.morphTargetInfluences,s=this.morphTexture.source.data.data,a=r.length+1,u=t*a+1;for(let c=0;c<r.length;c++)r[c]=s[u+c]}raycast(t,e){let r=this.matrixWorld,s=this.count;if(Cs.geometry=this.geometry,Cs.material=this.material,Cs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ps.copy(this.boundingSphere),Ps.applyMatrix4(r),t.ray.intersectsSphere(Ps)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,zr),Ph.multiplyMatrices(r,zr),Cs.matrixWorld=Ph,Cs.raycast(t,ca);for(let u=0,c=ca.length;u<c;u++){let d=ca[u];d.instanceId=a,d.object=this,e.push(d)}ca.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new qs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let r=e.morphTargetInfluences,s=r.length+1;this.morphTexture===null&&(this.morphTexture=new wa(new Float32Array(s*this.count),s,this.count,$a,Hn));let a=this.morphTexture.source.data.data,u=0;for(let f=0;f<r.length;f++)u+=r[f];let c=this.geometry.morphTargetsRelative?1:1-u,d=s*t;a[d]=c,a.set(r,d+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Yu=new Y,bg=new Y,Tg=new le,Zn=class{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,r,s){return this.normal.set(t,e,r),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,r){let s=Yu.subVectors(r,e).cross(bg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let r=t.delta(Yu),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:e.copy(t.start).addScaledVector(r,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),r=this.distanceToPoint(t.end);return e<0&&r>0||r<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let r=e||Tg.getNormalMatrix(t),s=this.coplanarPoint(Yu).applyMatrix4(t),a=this.normal.applyMatrix3(r).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Qi=new Fi,Ag=new he(.5,.5),fa=new Y,Kr=class{constructor(t=new Zn,e=new Zn,r=new Zn,s=new Zn,a=new Zn,u=new Zn){this.planes=[t,e,r,s,a,u]}set(t,e,r,s,a,u){let c=this.planes;return c[0].copy(t),c[1].copy(e),c[2].copy(r),c[3].copy(s),c[4].copy(a),c[5].copy(u),this}copy(t){let e=this.planes;for(let r=0;r<6;r++)e[r].copy(t.planes[r]);return this}setFromProjectionMatrix(t,e=Nn,r=!1){let s=this.planes,a=t.elements,u=a[0],c=a[1],d=a[2],f=a[3],p=a[4],x=a[5],m=a[6],v=a[7],M=a[8],T=a[9],y=a[10],g=a[11],R=a[12],A=a[13],S=a[14],F=a[15];if(s[0].setComponents(f-u,v-p,g-M,F-R).normalize(),s[1].setComponents(f+u,v+p,g+M,F+R).normalize(),s[2].setComponents(f+c,v+x,g+T,F+A).normalize(),s[3].setComponents(f-c,v-x,g-T,F-A).normalize(),r)s[4].setComponents(d,m,y,S).normalize(),s[5].setComponents(f-d,v-m,g-y,F-S).normalize();else if(s[4].setComponents(f-d,v-m,g-y,F-S).normalize(),e===Nn)s[5].setComponents(f+d,v+m,g+y,F+S).normalize();else if(e===Fs)s[5].setComponents(d,m,y,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(t){Qi.center.set(0,0,0);let e=Ag.distanceTo(t.center);return Qi.radius=.7071067811865476+e,Qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(t){let e=this.planes,r=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(r)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let r=0;r<6;r++){let s=e[r];if(fa.x=s.normal.x>0?t.max.x:t.min.x,fa.y=s.normal.y>0?t.max.y:t.min.y,fa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let r=0;r<6;r++)if(e[r].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Xs=class extends ln{constructor(t,e,r,s,a,u,c,d,f){super(t,e,r,s,a,u,c,d,f),this.isCanvasTexture=!0,this.needsUpdate=!0}},Zs=class extends ln{constructor(t,e,r=Vi,s,a,u,c=dn,d=dn,f,p=Wr,x=1){if(p!==Wr&&p!==ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:x};super(m,s,a,u,c,d,p,r,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ys=class extends ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var ba=class i extends Tn{constructor(t=[],e=[],r=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:r,detail:s};let a=[],u=[];c(s),f(r),p(),this.setAttribute("position",new Xe(a,3)),this.setAttribute("normal",new Xe(a.slice(),3)),this.setAttribute("uv",new Xe(u,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function c(R){let A=new Y,S=new Y,F=new Y;for(let D=0;D<e.length;D+=3)v(e[D+0],A),v(e[D+1],S),v(e[D+2],F),d(A,S,F,R)}function d(R,A,S,F){let D=F+1,U=[];for(let k=0;k<=D;k++){U[k]=[];let C=R.clone().lerp(S,k/D),E=A.clone().lerp(S,k/D),O=D-k;for(let G=0;G<=O;G++)G===0&&k===D?U[k][G]=C:U[k][G]=C.clone().lerp(E,G/O)}for(let k=0;k<D;k++)for(let C=0;C<2*(D-k)-1;C++){let E=Math.floor(C/2);C%2===0?(m(U[k][E+1]),m(U[k+1][E]),m(U[k][E])):(m(U[k][E+1]),m(U[k+1][E+1]),m(U[k+1][E]))}}function f(R){let A=new Y;for(let S=0;S<a.length;S+=3)A.x=a[S+0],A.y=a[S+1],A.z=a[S+2],A.normalize().multiplyScalar(R),a[S+0]=A.x,a[S+1]=A.y,a[S+2]=A.z}function p(){let R=new Y;for(let A=0;A<a.length;A+=3){R.x=a[A+0],R.y=a[A+1],R.z=a[A+2];let S=y(R)/2/Math.PI+.5,F=g(R)/Math.PI+.5;u.push(S,1-F)}M(),x()}function x(){for(let R=0;R<u.length;R+=6){let A=u[R+0],S=u[R+2],F=u[R+4],D=Math.max(A,S,F),U=Math.min(A,S,F);D>.9&&U<.1&&(A<.2&&(u[R+0]+=1),S<.2&&(u[R+2]+=1),F<.2&&(u[R+4]+=1))}}function m(R){a.push(R.x,R.y,R.z)}function v(R,A){let S=R*3;A.x=t[S+0],A.y=t[S+1],A.z=t[S+2]}function M(){let R=new Y,A=new Y,S=new Y,F=new Y,D=new he,U=new he,k=new he;for(let C=0,E=0;C<a.length;C+=9,E+=6){R.set(a[C+0],a[C+1],a[C+2]),A.set(a[C+3],a[C+4],a[C+5]),S.set(a[C+6],a[C+7],a[C+8]),D.set(u[E+0],u[E+1]),U.set(u[E+2],u[E+3]),k.set(u[E+4],u[E+5]),F.copy(R).add(A).add(S).divideScalar(3);let O=y(F);T(D,E+0,R,O),T(U,E+2,A,O),T(k,E+4,S,O)}}function T(R,A,S,F){F<0&&R.x===1&&(u[A]=R.x-1),S.x===0&&S.z===0&&(u[A]=F/2/Math.PI+.5)}function y(R){return Math.atan2(R.z,-R.x)}function g(R){return Math.atan2(-R.y,Math.sqrt(R.x*R.x+R.z*R.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Js=class i extends ba{constructor(t=1,e=0){let r=(1+Math.sqrt(5))/2,s=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ni=class i extends Tn{constructor(t=1,e=1,r=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:r,heightSegments:s};let a=t/2,u=e/2,c=Math.floor(r),d=Math.floor(s),f=c+1,p=d+1,x=t/c,m=e/d,v=[],M=[],T=[],y=[];for(let g=0;g<p;g++){let R=g*m-u;for(let A=0;A<f;A++){let S=A*x-a;M.push(S,-R,0),T.push(0,0,1),y.push(A/c),y.push(1-g/d)}}for(let g=0;g<d;g++)for(let R=0;R<c;R++){let A=R+f*g,S=R+f*(g+1),F=R+1+f*(g+1),D=R+1+f*g;v.push(A,S,D),v.push(S,F,D)}this.setIndex(v),this.setAttribute("position",new Xe(M,3)),this.setAttribute("normal",new Xe(T,3)),this.setAttribute("uv",new Xe(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ks=class i extends Tn{constructor(t=1,e=32,r=16,s=0,a=Math.PI*2,u=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:r,phiStart:s,phiLength:a,thetaStart:u,thetaLength:c},e=Math.max(3,Math.floor(e)),r=Math.max(2,Math.floor(r));let d=Math.min(u+c,Math.PI),f=0,p=[],x=new Y,m=new Y,v=[],M=[],T=[],y=[];for(let g=0;g<=r;g++){let R=[],A=g/r,S=0;g===0&&u===0?S=.5/e:g===r&&d===Math.PI&&(S=-.5/e);for(let F=0;F<=e;F++){let D=F/e;x.x=-t*Math.cos(s+D*a)*Math.sin(u+A*c),x.y=t*Math.cos(u+A*c),x.z=t*Math.sin(s+D*a)*Math.sin(u+A*c),M.push(x.x,x.y,x.z),m.copy(x).normalize(),T.push(m.x,m.y,m.z),y.push(D+S,1-A),R.push(f++)}p.push(R)}for(let g=0;g<r;g++)for(let R=0;R<e;R++){let A=p[g][R+1],S=p[g][R],F=p[g+1][R],D=p[g+1][R+1];(g!==0||u>0)&&v.push(A,S,D),(g!==r-1||d<Math.PI)&&v.push(S,F,D)}this.setIndex(v),this.setAttribute("position",new Xe(M,3)),this.setAttribute("normal",new Xe(T,3)),this.setAttribute("uv",new Xe(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var gi=class extends Ui{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_c,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=Wa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ta=class extends Ui{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Aa=class extends Ui{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ha(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Eg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var sr=class{constructor(t,e,r,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(r),this.sampleValues=e,this.valueSize=r,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,r=this._cachedIndex,s=e[r],a=e[r-1];n:{t:{let u;e:{i:if(!(t<s)){for(let c=r+2;;){if(s===void 0){if(t<a)break i;return r=e.length,this._cachedIndex=r,this.copySampleValue_(r-1)}if(r===c)break;if(a=s,s=e[++r],t<s)break t}u=e.length;break e}if(!(t>=a)){let c=e[1];t<c&&(r=2,a=c);for(let d=r-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===d)break;if(s=a,a=e[--r-1],t>=a)break t}u=r,r=0;break e}break n}for(;r<u;){let c=r+u>>>1;t<e[c]?u=c:r=c+1}if(s=e[r],a=e[r-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return r=e.length,this._cachedIndex=r,this.copySampleValue_(r-1)}this._cachedIndex=r,this.intervalChanged_(r,a,s)}return this.interpolate_(r,a,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,r=this.sampleValues,s=this.valueSize,a=t*s;for(let u=0;u!==s;++u)e[u]=r[a+u];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ea=class extends sr{constructor(t,e,r,s){super(t,e,r,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ku,endingEnd:Ku}}intervalChanged_(t,e,r){let s=this.parameterPositions,a=t-2,u=t+1,c=s[a],d=s[u];if(c===void 0)switch(this.getSettings_().endingStart){case $u:a=t,c=2*e-r;break;case ju:a=s.length-2,c=e+s[a]-s[a+1];break;default:a=t,c=r}if(d===void 0)switch(this.getSettings_().endingEnd){case $u:u=t,d=2*r-e;break;case ju:u=1,d=r+s[1]-s[0];break;default:u=t-1,d=e}let f=(r-e)*.5,p=this.valueSize;this._weightPrev=f/(e-c),this._weightNext=f/(d-r),this._offsetPrev=a*p,this._offsetNext=u*p}interpolate_(t,e,r,s){let a=this.resultBuffer,u=this.sampleValues,c=this.valueSize,d=t*c,f=d-c,p=this._offsetPrev,x=this._offsetNext,m=this._weightPrev,v=this._weightNext,M=(r-e)/(s-e),T=M*M,y=T*M,g=-m*y+2*m*T-m*M,R=(1+m)*y+(-1.5-2*m)*T+(-.5+m)*M+1,A=(-1-v)*y+(1.5+v)*T+.5*M,S=v*y-v*T;for(let F=0;F!==c;++F)a[F]=g*u[p+F]+R*u[f+F]+A*u[d+F]+S*u[x+F];return a}},Ca=class extends sr{constructor(t,e,r,s){super(t,e,r,s)}interpolate_(t,e,r,s){let a=this.resultBuffer,u=this.sampleValues,c=this.valueSize,d=t*c,f=d-c,p=(r-e)/(s-e),x=1-p;for(let m=0;m!==c;++m)a[m]=u[f+m]*x+u[d+m]*p;return a}},Pa=class extends sr{constructor(t,e,r,s){super(t,e,r,s)}interpolate_(t){return this.copySampleValue_(t-1)}},xn=class{constructor(t,e,r,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ha(e,this.TimeBufferType),this.values=ha(r,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,r;if(e.toJSON!==this.toJSON)r=e.toJSON(t);else{r={name:t.name,times:ha(t.times,Array),values:ha(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(r.interpolation=s)}return r.type=t.ValueTypeName,r}InterpolantFactoryMethodDiscrete(t){return new Pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ca(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ea(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Is:e=this.InterpolantFactoryMethodDiscrete;break;case xa:e=this.InterpolantFactoryMethodLinear;break;case da:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let r="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(r);return console.warn("THREE.KeyframeTrack:",r),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Is;case this.InterpolantFactoryMethodLinear:return xa;case this.InterpolantFactoryMethodSmooth:return da}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let r=0,s=e.length;r!==s;++r)e[r]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let r=0,s=e.length;r!==s;++r)e[r]*=t}return this}trim(t,e){let r=this.times,s=r.length,a=0,u=s-1;for(;a!==s&&r[a]<t;)++a;for(;u!==-1&&r[u]>e;)--u;if(++u,a!==0||u!==s){a>=u&&(u=Math.max(u,1),a=u-1);let c=this.getValueSize();this.times=r.slice(a,u),this.values=this.values.slice(a*c,u*c)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let r=this.times,s=this.values,a=r.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let u=null;for(let c=0;c!==a;c++){let d=r[c];if(typeof d=="number"&&isNaN(d)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,c,d),t=!1;break}if(u!==null&&u>d){console.error("THREE.KeyframeTrack: Out of order keys.",this,c,d,u),t=!1;break}u=d}if(s!==void 0&&Eg(s))for(let c=0,d=s.length;c!==d;++c){let f=s[c];if(isNaN(f)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,c,f),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),r=this.getValueSize(),s=this.getInterpolation()===da,a=t.length-1,u=1;for(let c=1;c<a;++c){let d=!1,f=t[c],p=t[c+1];if(f!==p&&(c!==1||f!==t[0]))if(s)d=!0;else{let x=c*r,m=x-r,v=x+r;for(let M=0;M!==r;++M){let T=e[x+M];if(T!==e[m+M]||T!==e[v+M]){d=!0;break}}}if(d){if(c!==u){t[u]=t[c];let x=c*r,m=u*r;for(let v=0;v!==r;++v)e[m+v]=e[x+v]}++u}}if(a>0){t[u]=t[a];for(let c=a*r,d=u*r,f=0;f!==r;++f)e[d+f]=e[c+f];++u}return u!==t.length?(this.times=t.slice(0,u),this.values=e.slice(0,u*r)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),r=this.constructor,s=new r(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};xn.prototype.ValueTypeName="";xn.prototype.TimeBufferType=Float32Array;xn.prototype.ValueBufferType=Float32Array;xn.prototype.DefaultInterpolation=xa;var Oi=class extends xn{constructor(t,e,r){super(t,e,r)}};Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=Is;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ra=class extends xn{constructor(t,e,r,s){super(t,e,r,s)}};Ra.prototype.ValueTypeName="color";var La=class extends xn{constructor(t,e,r,s){super(t,e,r,s)}};La.prototype.ValueTypeName="number";var Ia=class extends sr{constructor(t,e,r,s){super(t,e,r,s)}interpolate_(t,e,r,s){let a=this.resultBuffer,u=this.sampleValues,c=this.valueSize,d=(r-e)/(s-e),f=t*c;for(let p=f+c;f!==p;f+=4)kn.slerpFlat(a,0,u,f-c,u,f,d);return a}},$s=class extends xn{constructor(t,e,r,s){super(t,e,r,s)}InterpolantFactoryMethodLinear(t){return new Ia(this.times,this.values,this.getValueSize(),t)}};$s.prototype.ValueTypeName="quaternion";$s.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends xn{constructor(t,e,r){super(t,e,r)}};ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Is;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends xn{constructor(t,e,r,s){super(t,e,r,s)}};Da.prototype.ValueTypeName="vector";var Fa=class{constructor(t,e,r){let s=this,a=!1,u=0,c=0,d,f=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=r,this.abortController=new AbortController,this.itemStart=function(p){c++,a===!1&&s.onStart!==void 0&&s.onStart(p,u,c),a=!0},this.itemEnd=function(p){u++,s.onProgress!==void 0&&s.onProgress(p,u,c),u===c&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(p){s.onError!==void 0&&s.onError(p)},this.resolveURL=function(p){return d?d(p):p},this.setURLModifier=function(p){return d=p,this},this.addHandler=function(p,x){return f.push(p,x),this},this.removeHandler=function(p){let x=f.indexOf(p);return x!==-1&&f.splice(x,2),this},this.getHandler=function(p){for(let x=0,m=f.length;x<m;x+=2){let v=f[x],M=f[x+1];if(v.global&&(v.lastIndex=0),v.test(p))return M}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ad=new Fa,Ua=class{constructor(t){this.manager=t!==void 0?t:Ad,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let r=this;return new Promise(function(s,a){r.load(t,s,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ua.DEFAULT_MATERIAL_NAME="__DEFAULT";var js=class extends en{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ue(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Qs=class extends js{constructor(t,e,r){super(t,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ue(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ju=new be,Lh=new Y,Ih=new Y,ec=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Kr,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,r=this.matrix;Lh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Lh),Ih.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ih),e.updateMatrixWorld(),Ju.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ju,e.coordinateSystem,e.reversedDepth),e.reversedDepth?r.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Ju)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var to=class extends Vs{constructor(t=-1,e=1,r=1,s=-1,a=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=r,this.bottom=s,this.near=a,this.far=u,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,r,s,a,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=r,this.view.offsetY=s,this.view.width=a,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=r-t,u=r+t,c=s+e,d=s-e;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=f*this.view.offsetX,u=a+f*this.view.width,c-=p*this.view.offsetY,d=c-p*this.view.height}this.projectionMatrix.makeOrthographic(a,u,c,d,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},nc=class extends ec{constructor(){super(new to(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},eo=class extends js{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new nc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ba=class extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Tc="\\[\\]\\.:\\/",Cg=new RegExp("["+Tc+"]","g"),Ac="[^"+Tc+"]",Pg="[^"+Tc.replace("\\.","")+"]",Rg=/((?:WC+[\/:])*)/.source.replace("WC",Ac),Lg=/(WCOD+)?/.source.replace("WCOD",Pg),Ig=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ac),Dg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ac),Fg=new RegExp("^"+Rg+Lg+Ig+Dg+"$"),Ug=["material","materials","bones","map"],ic=class{constructor(t,e,r){let s=r||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let r=this._targetGroup.nCachedObjects_,s=this._bindings[r];s!==void 0&&s.getValue(t,e)}setValue(t,e){let r=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=r.length;s!==a;++s)r[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,r=t.length;e!==r;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,r=t.length;e!==r;++e)t[e].unbind()}},Ce=class i{constructor(t,e,r){this.path=e,this.parsedPath=r||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,r){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,r):new i(t,e,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Cg,"")}static parseTrackName(t){let e=Fg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=r.nodeName&&r.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=r.nodeName.substring(s+1);Ug.indexOf(a)!==-1&&(r.nodeName=r.nodeName.substring(0,s),r.objectName=a)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(e);if(r!==void 0)return r}if(t.children){let r=function(a){for(let u=0;u<a.length;u++){let c=a[u];if(c.name===e||c.uuid===e)return c;let d=r(c.children);if(d)return d}return null},s=r(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let r=this.resolvedProperty;for(let s=0,a=r.length;s!==a;++s)t[e++]=r[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let r=this.resolvedProperty;for(let s=0,a=r.length;s!==a;++s)r[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let r=this.resolvedProperty;for(let s=0,a=r.length;s!==a;++s)r[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let r=this.resolvedProperty;for(let s=0,a=r.length;s!==a;++s)r[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,r=e.objectName,s=e.propertyName,a=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let f=e.objectIndex;switch(r){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===f){f=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(f!==void 0){if(t[f]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[f]}}let u=t[s];if(u===void 0){let f=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+f+"."+s+" but it wasn't found.",t);return}let c=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?c=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let d=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}d=this.BindingType.ArrayElement,this.resolvedProperty=u,this.propertyIndex=a}else u.fromArray!==void 0&&u.toArray!==void 0?(d=this.BindingType.HasFromToArray,this.resolvedProperty=u):Array.isArray(u)?(d=this.BindingType.EntireArray,this.resolvedProperty=u):this.propertyName=s;this.getValue=this.GetterByBindingType[d],this.setValue=this.SetterByBindingTypeAndVersioning[d][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=ic;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fM=new Float32Array(1);var Dh=new be,no=class{constructor(t,e,r=0,s=1/0){this.ray=new Ns(t,e),this.near=r,this.far=s,this.camera=null,this.layers=new Yr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Dh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Dh),this}intersectObject(t,e=!0,r=[]){return rc(t,this,r,e),r.sort(Fh),r}intersectObjects(t,e=!0,r=[]){for(let s=0,a=t.length;s<a;s++)rc(t[s],this,r,e);return r.sort(Fh),r}};function Fh(i,t){return i.distance-t.distance}function rc(i,t,e,r){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&r===!0){let a=i.children;for(let u=0,c=a.length;u<c;u++)rc(a[u],t,e,!0)}}function Ec(i,t,e,r){let s=Bg(r);switch(e){case mc:return i*t;case $a:return i*t/s.components*s.byteLength;case ja:return i*t/s.components*s.byteLength;case xc:return i*t*2/s.components*s.byteLength;case Qa:return i*t*2/s.components*s.byteLength;case gc:return i*t*3/s.components*s.byteLength;case En:return i*t*4/s.components*s.byteLength;case tl:return i*t*4/s.components*s.byteLength;case so:case oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ao:case lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nl:case rl:return Math.max(i,16)*Math.max(t,8)/4;case el:case il:return Math.max(i,8)*Math.max(t,8)/2;case sl:case ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ul:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case cl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case fl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case hl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case dl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ml:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case gl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case xl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case _l:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case vl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case yl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ml:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Sl:case wl:case bl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Tl:case Al:return Math.ceil(i/4)*Math.ceil(t/4)*8;case El:case Cl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Bg(i){switch(i){case Vn:case fc:return{byteLength:1,components:1};case $r:case hc:case jr:return{byteLength:2,components:1};case Ja:case Ka:return{byteLength:2,components:4};case Vi:case Ya:case Hn:return{byteLength:4,components:1};case dc:case pc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Kd(){let i=null,t=!1,e=null,r=null;function s(a,u){e(a,u),r=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(r=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function Og(i){let t=new WeakMap;function e(c,d){let f=c.array,p=c.usage,x=f.byteLength,m=i.createBuffer();i.bindBuffer(d,m),i.bufferData(d,f,p),c.onUploadCallback();let v;if(f instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)v=i.HALF_FLOAT;else if(f instanceof Uint16Array)c.isFloat16BufferAttribute?v=i.HALF_FLOAT:v=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)v=i.SHORT;else if(f instanceof Uint32Array)v=i.UNSIGNED_INT;else if(f instanceof Int32Array)v=i.INT;else if(f instanceof Int8Array)v=i.BYTE;else if(f instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:m,type:v,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:x}}function r(c,d,f){let p=d.array,x=d.updateRanges;if(i.bindBuffer(f,c),x.length===0)i.bufferSubData(f,0,p);else{x.sort((v,M)=>v.start-M.start);let m=0;for(let v=1;v<x.length;v++){let M=x[m],T=x[v];T.start<=M.start+M.count+1?M.count=Math.max(M.count,T.start+T.count-M.start):(++m,x[m]=T)}x.length=m+1;for(let v=0,M=x.length;v<M;v++){let T=x[v];i.bufferSubData(f,T.start*p.BYTES_PER_ELEMENT,p,T.start,T.count)}d.clearUpdateRanges()}d.onUploadCallback()}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let d=t.get(c);d&&(i.deleteBuffer(d.buffer),t.delete(c))}function u(c,d){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let p=t.get(c);(!p||p.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let f=t.get(c);if(f===void 0)t.set(c,e(c,d));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(f.buffer,c,d),f.version=c.version}}return{get:s,remove:a,update:u}}var kg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zg=`#ifdef USE_ALPHAHASH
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
#endif`,Vg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qg=`#ifdef USE_AOMAP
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
#endif`,Xg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zg=`#ifdef USE_BATCHING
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
#endif`,Yg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$g=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jg=`#ifdef USE_IRIDESCENCE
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
#endif`,Qg=`#ifdef USE_BUMPMAP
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
#endif`,tx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ex=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ix=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,sx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ox=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ax=`#if defined( USE_COLOR_ALPHA )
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
#endif`,lx=`#define PI 3.141592653589793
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
} // validated`,ux=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cx=`vec3 transformedNormal = objectNormal;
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
#endif`,fx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,px=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mx="gl_FragColor = linearToOutputTexel( gl_FragColor );",gx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xx=`#ifdef USE_ENVMAP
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
#endif`,_x=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vx=`#ifdef USE_ENVMAP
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
#endif`,yx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mx=`#ifdef USE_ENVMAP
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
#endif`,Sx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ax=`#ifdef USE_GRADIENTMAP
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
}`,Ex=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rx=`uniform bool receiveShadow;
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
#endif`,Lx=`#ifdef USE_ENVMAP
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
#endif`,Ix=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bx=`PhysicalMaterial material;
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
#endif`,Nx=`struct PhysicalMaterial {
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
}`,Ox=`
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
#endif`,kx=`#if defined( RE_IndirectDiffuse )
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
#endif`,zx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yx=`#if defined( USE_POINTS_UV )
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
#endif`,Jx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$x=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t_=`#ifdef USE_MORPHTARGETS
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
#endif`,e_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,i_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,r_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,a_=`#ifdef USE_NORMALMAP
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
#endif`,l_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,u_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,c_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,f_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,h_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,d_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,p_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,m_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,g_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,x_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,__=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,v_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,y_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,w_=`float getShadowMask() {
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
}`,b_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,T_=`#ifdef USE_SKINNING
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
#endif`,A_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,E_=`#ifdef USE_SKINNING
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
#endif`,C_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,P_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,R_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,L_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,I_=`#ifdef USE_TRANSMISSION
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
#endif`,D_=`#ifdef USE_TRANSMISSION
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
#endif`,F_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,O_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,k_=`uniform sampler2D t2D;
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
}`,z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,H_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W_=`#include <common>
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
}`,q_=`#if DEPTH_PACKING == 3200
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
}`,X_=`#define DISTANCE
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
}`,Z_=`#define DISTANCE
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
}`,Y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,J_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K_=`uniform float scale;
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
}`,$_=`uniform vec3 diffuse;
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
}`,j_=`#include <common>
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
}`,Q_=`uniform vec3 diffuse;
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
}`,t0=`#define LAMBERT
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
}`,e0=`#define LAMBERT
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
}`,n0=`#define MATCAP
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
}`,i0=`#define MATCAP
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
}`,r0=`#define NORMAL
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
}`,s0=`#define NORMAL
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
}`,o0=`#define PHONG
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
}`,a0=`#define PHONG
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
}`,l0=`#define STANDARD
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
}`,u0=`#define STANDARD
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
}`,c0=`#define TOON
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
}`,f0=`#define TOON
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
}`,h0=`uniform float size;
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
}`,d0=`uniform vec3 diffuse;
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
}`,p0=`#include <common>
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
}`,m0=`uniform vec3 color;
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
}`,g0=`uniform float rotation;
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
}`,x0=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:kg,alphahash_pars_fragment:zg,alphamap_fragment:Vg,alphamap_pars_fragment:Hg,alphatest_fragment:Gg,alphatest_pars_fragment:Wg,aomap_fragment:qg,aomap_pars_fragment:Xg,batching_pars_vertex:Zg,batching_vertex:Yg,begin_vertex:Jg,beginnormal_vertex:Kg,bsdfs:$g,iridescence_fragment:jg,bumpmap_pars_fragment:Qg,clipping_planes_fragment:tx,clipping_planes_pars_fragment:ex,clipping_planes_pars_vertex:nx,clipping_planes_vertex:ix,color_fragment:rx,color_pars_fragment:sx,color_pars_vertex:ox,color_vertex:ax,common:lx,cube_uv_reflection_fragment:ux,defaultnormal_vertex:cx,displacementmap_pars_vertex:fx,displacementmap_vertex:hx,emissivemap_fragment:dx,emissivemap_pars_fragment:px,colorspace_fragment:mx,colorspace_pars_fragment:gx,envmap_fragment:xx,envmap_common_pars_fragment:_x,envmap_pars_fragment:vx,envmap_pars_vertex:yx,envmap_physical_pars_fragment:Lx,envmap_vertex:Mx,fog_vertex:Sx,fog_pars_vertex:wx,fog_fragment:bx,fog_pars_fragment:Tx,gradientmap_pars_fragment:Ax,lightmap_pars_fragment:Ex,lights_lambert_fragment:Cx,lights_lambert_pars_fragment:Px,lights_pars_begin:Rx,lights_toon_fragment:Ix,lights_toon_pars_fragment:Dx,lights_phong_fragment:Fx,lights_phong_pars_fragment:Ux,lights_physical_fragment:Bx,lights_physical_pars_fragment:Nx,lights_fragment_begin:Ox,lights_fragment_maps:kx,lights_fragment_end:zx,logdepthbuf_fragment:Vx,logdepthbuf_pars_fragment:Hx,logdepthbuf_pars_vertex:Gx,logdepthbuf_vertex:Wx,map_fragment:qx,map_pars_fragment:Xx,map_particle_fragment:Zx,map_particle_pars_fragment:Yx,metalnessmap_fragment:Jx,metalnessmap_pars_fragment:Kx,morphinstance_vertex:$x,morphcolor_vertex:jx,morphnormal_vertex:Qx,morphtarget_pars_vertex:t_,morphtarget_vertex:e_,normal_fragment_begin:n_,normal_fragment_maps:i_,normal_pars_fragment:r_,normal_pars_vertex:s_,normal_vertex:o_,normalmap_pars_fragment:a_,clearcoat_normal_fragment_begin:l_,clearcoat_normal_fragment_maps:u_,clearcoat_pars_fragment:c_,iridescence_pars_fragment:f_,opaque_fragment:h_,packing:d_,premultiplied_alpha_fragment:p_,project_vertex:m_,dithering_fragment:g_,dithering_pars_fragment:x_,roughnessmap_fragment:__,roughnessmap_pars_fragment:v_,shadowmap_pars_fragment:y_,shadowmap_pars_vertex:M_,shadowmap_vertex:S_,shadowmask_pars_fragment:w_,skinbase_vertex:b_,skinning_pars_vertex:T_,skinning_vertex:A_,skinnormal_vertex:E_,specularmap_fragment:C_,specularmap_pars_fragment:P_,tonemapping_fragment:R_,tonemapping_pars_fragment:L_,transmission_fragment:I_,transmission_pars_fragment:D_,uv_pars_fragment:F_,uv_pars_vertex:U_,uv_vertex:B_,worldpos_vertex:N_,background_vert:O_,background_frag:k_,backgroundCube_vert:z_,backgroundCube_frag:V_,cube_vert:H_,cube_frag:G_,depth_vert:W_,depth_frag:q_,distanceRGBA_vert:X_,distanceRGBA_frag:Z_,equirect_vert:Y_,equirect_frag:J_,linedashed_vert:K_,linedashed_frag:$_,meshbasic_vert:j_,meshbasic_frag:Q_,meshlambert_vert:t0,meshlambert_frag:e0,meshmatcap_vert:n0,meshmatcap_frag:i0,meshnormal_vert:r0,meshnormal_frag:s0,meshphong_vert:o0,meshphong_frag:a0,meshphysical_vert:l0,meshphysical_frag:u0,meshtoon_vert:c0,meshtoon_frag:f0,points_vert:h0,points_frag:d0,shadow_vert:p0,shadow_frag:m0,sprite_vert:g0,sprite_frag:x0},St={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},$n={basic:{uniforms:nn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:nn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new ue(0)}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:nn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:nn([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:nn([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new ue(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:nn([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:nn([St.points,St.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:nn([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:nn([St.common,St.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:nn([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:nn([St.sprite,St.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distanceRGBA:{uniforms:nn([St.common,St.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distanceRGBA_vert,fragmentShader:ce.distanceRGBA_frag},shadow:{uniforms:nn([St.lights,St.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};$n.physical={uniforms:nn([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var Pl={r:0,b:0,g:0},ur=new zn,_0=new be;function v0(i,t,e,r,s,a,u){let c=new ue(0),d=a===!0?0:1,f,p,x=null,m=0,v=null;function M(A){let S=A.isScene===!0?A.background:null;return S&&S.isTexture&&(S=(A.backgroundBlurriness>0?e:t).get(S)),S}function T(A){let S=!1,F=M(A);F===null?g(c,d):F&&F.isColor&&(g(F,1),S=!0);let D=i.xr.getEnvironmentBlendMode();D==="additive"?r.buffers.color.setClear(0,0,0,1,u):D==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,u),(i.autoClear||S)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(A,S){let F=M(S);F&&(F.isCubeTexture||F.mapping===io)?(p===void 0&&(p=new Ue(new Bi(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:lr($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(D,U,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(p)),ur.copy(S.backgroundRotation),ur.x*=-1,ur.y*=-1,ur.z*=-1,F.isCubeTexture&&F.isRenderTargetTexture===!1&&(ur.y*=-1,ur.z*=-1),p.material.uniforms.envMap.value=F,p.material.uniforms.flipEnvMap.value=F.isCubeTexture&&F.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(_0.makeRotationFromEuler(ur)),p.material.toneMapped=xe.getTransfer(F.colorSpace)!==Se,(x!==F||m!==F.version||v!==i.toneMapping)&&(p.material.needsUpdate=!0,x=F,m=F.version,v=i.toneMapping),p.layers.enableAll(),A.unshift(p,p.geometry,p.material,0,0,null)):F&&F.isTexture&&(f===void 0&&(f=new Ue(new Ni(2,2),new gn({name:"BackgroundMaterial",uniforms:lr($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(f)),f.material.uniforms.t2D.value=F,f.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,f.material.toneMapped=xe.getTransfer(F.colorSpace)!==Se,F.matrixAutoUpdate===!0&&F.updateMatrix(),f.material.uniforms.uvTransform.value.copy(F.matrix),(x!==F||m!==F.version||v!==i.toneMapping)&&(f.material.needsUpdate=!0,x=F,m=F.version,v=i.toneMapping),f.layers.enableAll(),A.unshift(f,f.geometry,f.material,0,0,null))}function g(A,S){A.getRGB(Pl,bc(i)),r.buffers.color.setClear(Pl.r,Pl.g,Pl.b,S,u)}function R(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0)}return{getClearColor:function(){return c},setClearColor:function(A,S=1){c.set(A),d=S,g(c,d)},getClearAlpha:function(){return d},setClearAlpha:function(A){d=A,g(c,d)},render:T,addToRenderList:y,dispose:R}}function y0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),r={},s=m(null),a=s,u=!1;function c(E,O,G,Q,tt){let rt=!1,X=x(Q,G,O);a!==X&&(a=X,f(a.object)),rt=v(E,Q,G,tt),rt&&M(E,Q,G,tt),tt!==null&&t.update(tt,i.ELEMENT_ARRAY_BUFFER),(rt||u)&&(u=!1,S(E,O,G,Q),tt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(tt).buffer))}function d(){return i.createVertexArray()}function f(E){return i.bindVertexArray(E)}function p(E){return i.deleteVertexArray(E)}function x(E,O,G){let Q=G.wireframe===!0,tt=r[E.id];tt===void 0&&(tt={},r[E.id]=tt);let rt=tt[O.id];rt===void 0&&(rt={},tt[O.id]=rt);let X=rt[Q];return X===void 0&&(X=m(d()),rt[Q]=X),X}function m(E){let O=[],G=[],Q=[];for(let tt=0;tt<e;tt++)O[tt]=0,G[tt]=0,Q[tt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:G,attributeDivisors:Q,object:E,attributes:{},index:null}}function v(E,O,G,Q){let tt=a.attributes,rt=O.attributes,X=0,ft=G.getAttributes();for(let V in ft)if(ft[V].location>=0){let vt=tt[V],Et=rt[V];if(Et===void 0&&(V==="instanceMatrix"&&E.instanceMatrix&&(Et=E.instanceMatrix),V==="instanceColor"&&E.instanceColor&&(Et=E.instanceColor)),vt===void 0||vt.attribute!==Et||Et&&vt.data!==Et.data)return!0;X++}return a.attributesNum!==X||a.index!==Q}function M(E,O,G,Q){let tt={},rt=O.attributes,X=0,ft=G.getAttributes();for(let V in ft)if(ft[V].location>=0){let vt=rt[V];vt===void 0&&(V==="instanceMatrix"&&E.instanceMatrix&&(vt=E.instanceMatrix),V==="instanceColor"&&E.instanceColor&&(vt=E.instanceColor));let Et={};Et.attribute=vt,vt&&vt.data&&(Et.data=vt.data),tt[V]=Et,X++}a.attributes=tt,a.attributesNum=X,a.index=Q}function T(){let E=a.newAttributes;for(let O=0,G=E.length;O<G;O++)E[O]=0}function y(E){g(E,0)}function g(E,O){let G=a.newAttributes,Q=a.enabledAttributes,tt=a.attributeDivisors;G[E]=1,Q[E]===0&&(i.enableVertexAttribArray(E),Q[E]=1),tt[E]!==O&&(i.vertexAttribDivisor(E,O),tt[E]=O)}function R(){let E=a.newAttributes,O=a.enabledAttributes;for(let G=0,Q=O.length;G<Q;G++)O[G]!==E[G]&&(i.disableVertexAttribArray(G),O[G]=0)}function A(E,O,G,Q,tt,rt,X){X===!0?i.vertexAttribIPointer(E,O,G,tt,rt):i.vertexAttribPointer(E,O,G,Q,tt,rt)}function S(E,O,G,Q){T();let tt=Q.attributes,rt=G.getAttributes(),X=O.defaultAttributeValues;for(let ft in rt){let V=rt[ft];if(V.location>=0){let ct=tt[ft];if(ct===void 0&&(ft==="instanceMatrix"&&E.instanceMatrix&&(ct=E.instanceMatrix),ft==="instanceColor"&&E.instanceColor&&(ct=E.instanceColor)),ct!==void 0){let vt=ct.normalized,Et=ct.itemSize,kt=t.get(ct);if(kt===void 0)continue;let qt=kt.buffer,It=kt.type,se=kt.bytesPerElement,st=It===i.INT||It===i.UNSIGNED_INT||ct.gpuType===Ya;if(ct.isInterleavedBufferAttribute){let lt=ct.data,Rt=lt.stride,$t=ct.offset;if(lt.isInstancedInterleavedBuffer){for(let Bt=0;Bt<V.locationSize;Bt++)g(V.location+Bt,lt.meshPerAttribute);E.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Bt=0;Bt<V.locationSize;Bt++)y(V.location+Bt);i.bindBuffer(i.ARRAY_BUFFER,qt);for(let Bt=0;Bt<V.locationSize;Bt++)A(V.location+Bt,Et/V.locationSize,It,vt,Rt*se,($t+Et/V.locationSize*Bt)*se,st)}else{if(ct.isInstancedBufferAttribute){for(let lt=0;lt<V.locationSize;lt++)g(V.location+lt,ct.meshPerAttribute);E.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let lt=0;lt<V.locationSize;lt++)y(V.location+lt);i.bindBuffer(i.ARRAY_BUFFER,qt);for(let lt=0;lt<V.locationSize;lt++)A(V.location+lt,Et/V.locationSize,It,vt,Et*se,Et/V.locationSize*lt*se,st)}}else if(X!==void 0){let vt=X[ft];if(vt!==void 0)switch(vt.length){case 2:i.vertexAttrib2fv(V.location,vt);break;case 3:i.vertexAttrib3fv(V.location,vt);break;case 4:i.vertexAttrib4fv(V.location,vt);break;default:i.vertexAttrib1fv(V.location,vt)}}}}R()}function F(){k();for(let E in r){let O=r[E];for(let G in O){let Q=O[G];for(let tt in Q)p(Q[tt].object),delete Q[tt];delete O[G]}delete r[E]}}function D(E){if(r[E.id]===void 0)return;let O=r[E.id];for(let G in O){let Q=O[G];for(let tt in Q)p(Q[tt].object),delete Q[tt];delete O[G]}delete r[E.id]}function U(E){for(let O in r){let G=r[O];if(G[E.id]===void 0)continue;let Q=G[E.id];for(let tt in Q)p(Q[tt].object),delete Q[tt];delete G[E.id]}}function k(){C(),u=!0,a!==s&&(a=s,f(a.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:k,resetDefaultState:C,dispose:F,releaseStatesOfGeometry:D,releaseStatesOfProgram:U,initAttributes:T,enableAttribute:y,disableUnusedAttributes:R}}function M0(i,t,e){let r;function s(f){r=f}function a(f,p){i.drawArrays(r,f,p),e.update(p,r,1)}function u(f,p,x){x!==0&&(i.drawArraysInstanced(r,f,p,x),e.update(p,r,x))}function c(f,p,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,f,0,p,0,x);let v=0;for(let M=0;M<x;M++)v+=p[M];e.update(v,r,1)}function d(f,p,x,m){if(x===0)return;let v=t.get("WEBGL_multi_draw");if(v===null)for(let M=0;M<f.length;M++)u(f[M],p[M],m[M]);else{v.multiDrawArraysInstancedWEBGL(r,f,0,p,0,m,0,x);let M=0;for(let T=0;T<x;T++)M+=p[T]*m[T];e.update(M,r,1)}}this.setMode=s,this.render=a,this.renderInstances=u,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function S0(i,t,e,r){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let U=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function u(U){return!(U!==En&&r.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(U){let k=U===jr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(U!==Vn&&r.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==Hn&&!k)}function d(U){if(U==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=e.precision!==void 0?e.precision:"highp",p=d(f);p!==f&&(console.warn("THREE.WebGLRenderer:",f,"not supported, using",p,"instead."),f=p);let x=e.logarithmicDepthBuffer===!0,m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),v=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),R=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),F=M>0,D=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:d,textureFormatReadable:u,textureTypeReadable:c,precision:f,logarithmicDepthBuffer:x,reversedDepthBuffer:m,maxTextures:v,maxVertexTextures:M,maxTextureSize:T,maxCubemapSize:y,maxAttributes:g,maxVertexUniforms:R,maxVaryings:A,maxFragmentUniforms:S,vertexTextures:F,maxSamples:D}}function w0(i){let t=this,e=null,r=0,s=!1,a=!1,u=new Zn,c=new le,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(x,m){let v=x.length!==0||m||r!==0||s;return s=m,r=x.length,v},this.beginShadows=function(){a=!0,p(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(x,m){e=p(x,m,0)},this.setState=function(x,m,v){let M=x.clippingPlanes,T=x.clipIntersection,y=x.clipShadows,g=i.get(x);if(!s||M===null||M.length===0||a&&!y)a?p(null):f();else{let R=a?0:r,A=R*4,S=g.clippingState||null;d.value=S,S=p(M,m,A,v);for(let F=0;F!==A;++F)S[F]=e[F];g.clippingState=S,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=R}};function f(){d.value!==e&&(d.value=e,d.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function p(x,m,v,M){let T=x!==null?x.length:0,y=null;if(T!==0){if(y=d.value,M!==!0||y===null){let g=v+T*4,R=m.matrixWorldInverse;c.getNormalMatrix(R),(y===null||y.length<g)&&(y=new Float32Array(g));for(let A=0,S=v;A!==T;++A,S+=4)u.copy(x[A]).applyMatrix4(R,c),u.normal.toArray(y,S),y[S+3]=u.constant}d.value=y,d.needsUpdate=!0}return t.numPlanes=T,t.numIntersection=0,y}}function b0(i){let t=new WeakMap;function e(u,c){return c===qa?u.mapping=or:c===Xa&&(u.mapping=ar),u}function r(u){if(u&&u.isTexture){let c=u.mapping;if(c===qa||c===Xa)if(t.has(u)){let d=t.get(u).texture;return e(d,u.mapping)}else{let d=u.image;if(d&&d.height>0){let f=new Sa(d.height);return f.fromEquirectangularTexture(i,u),t.set(u,f),u.addEventListener("dispose",s),e(f.texture,u.mapping)}else return null}}return u}function s(u){let c=u.target;c.removeEventListener("dispose",s);let d=t.get(c);d!==void 0&&(t.delete(c),d.dispose())}function a(){t=new WeakMap}return{get:r,dispose:a}}var is=4,Ed=[.125,.215,.35,.446,.526,.582],hr=20,Cc=new to,Cd=new ue,Pc=null,Rc=0,Lc=0,Ic=!1,fr=(1+Math.sqrt(5))/2,ns=1/fr,Pd=[new Y(-fr,ns,0),new Y(fr,ns,0),new Y(-ns,0,fr),new Y(ns,0,fr),new Y(0,fr,-ns),new Y(0,fr,ns),new Y(-1,1,-1),new Y(1,1,-1),new Y(-1,1,1),new Y(1,1,1)],T0=new Y,Il=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,r=.1,s=100,a={}){let{size:u=256,position:c=T0}=a;Pc=this._renderer.getRenderTarget(),Rc=this._renderer.getActiveCubeFace(),Lc=this._renderer.getActiveMipmapLevel(),Ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(u);let d=this._allocateTargets();return d.depthBuffer=!0,this._sceneToCubeUV(t,r,s,d,c),e>0&&this._blur(d,0,0,e),this._applyPMREM(d),this._cleanup(d),d}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Id(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ld(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Pc,Rc,Lc),this._renderer.xr.enabled=Ic,t.scissorTest=!1,Rl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===or||t.mapping===ar?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Pc=this._renderer.getRenderTarget(),Rc=this._renderer.getActiveCubeFace(),Lc=this._renderer.getActiveMipmapLevel(),Ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let r=e||this._allocateTargets();return this._textureToCubeUV(t,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,r={magFilter:On,minFilter:On,generateMipmaps:!1,type:jr,format:En,colorSpace:ir,depthBuffer:!1},s=Rd(t,e,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rd(t,e,r);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=A0(a)),this._blurMaterial=E0(a,t,e)}return s}_compileMaterial(t){let e=new Ue(this._lodPlanes[0],t);this._renderer.compile(e,Cc)}_sceneToCubeUV(t,e,r,s,a){let d=new tn(90,1,e,r),f=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],x=this._renderer,m=x.autoClear,v=x.toneMapping;x.getClearColor(Cd),x.toneMapping=_i,x.autoClear=!1,x.state.buffers.depth.getReversed()&&(x.setRenderTarget(s),x.clearDepth(),x.setRenderTarget(null));let T=new Os({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1}),y=new Ue(new Bi,T),g=!1,R=t.background;R?R.isColor&&(T.color.copy(R),t.background=null,g=!0):(T.color.copy(Cd),g=!0);for(let A=0;A<6;A++){let S=A%3;S===0?(d.up.set(0,f[A],0),d.position.set(a.x,a.y,a.z),d.lookAt(a.x+p[A],a.y,a.z)):S===1?(d.up.set(0,0,f[A]),d.position.set(a.x,a.y,a.z),d.lookAt(a.x,a.y+p[A],a.z)):(d.up.set(0,f[A],0),d.position.set(a.x,a.y,a.z),d.lookAt(a.x,a.y,a.z+p[A]));let F=this._cubeSize;Rl(s,S*F,A>2?F:0,F,F),x.setRenderTarget(s),g&&x.render(y,d),x.render(t,d)}y.geometry.dispose(),y.material.dispose(),x.toneMapping=v,x.autoClear=m,t.background=R}_textureToCubeUV(t,e){let r=this._renderer,s=t.mapping===or||t.mapping===ar;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Id()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ld());let a=s?this._cubemapMaterial:this._equirectMaterial,u=new Ue(this._lodPlanes[0],a),c=a.uniforms;c.envMap.value=t;let d=this._cubeSize;Rl(e,0,0,3*d,2*d),r.setRenderTarget(e),r.render(u,Cc)}_applyPMREM(t){let e=this._renderer,r=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let a=1;a<s;a++){let u=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),c=Pd[(s-a-1)%Pd.length];this._blur(t,a-1,a,u,c)}e.autoClear=r}_blur(t,e,r,s,a){let u=this._pingPongRenderTarget;this._halfBlur(t,u,e,r,s,"latitudinal",a),this._halfBlur(u,t,r,r,s,"longitudinal",a)}_halfBlur(t,e,r,s,a,u,c){let d=this._renderer,f=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let p=3,x=new Ue(this._lodPlanes[s],f),m=f.uniforms,v=this._sizeLods[r]-1,M=isFinite(a)?Math.PI/(2*v):2*Math.PI/(2*hr-1),T=a/M,y=isFinite(a)?1+Math.floor(p*T):hr;y>hr&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${hr}`);let g=[],R=0;for(let U=0;U<hr;++U){let k=U/T,C=Math.exp(-k*k/2);g.push(C),U===0?R+=C:U<y&&(R+=2*C)}for(let U=0;U<g.length;U++)g[U]=g[U]/R;m.envMap.value=t.texture,m.samples.value=y,m.weights.value=g,m.latitudinal.value=u==="latitudinal",c&&(m.poleAxis.value=c);let{_lodMax:A}=this;m.dTheta.value=M,m.mipInt.value=A-r;let S=this._sizeLods[s],F=3*S*(s>A-is?s-A+is:0),D=4*(this._cubeSize-S);Rl(e,F,D,3*S,2*S),d.setRenderTarget(e),d.render(x,Cc)}};function A0(i){let t=[],e=[],r=[],s=i,a=i-is+1+Ed.length;for(let u=0;u<a;u++){let c=Math.pow(2,s);e.push(c);let d=1/c;u>i-is?d=Ed[u-i+is-1]:u===0&&(d=0),r.push(d);let f=1/(c-2),p=-f,x=1+f,m=[p,p,x,p,x,x,p,p,x,x,p,x],v=6,M=6,T=3,y=2,g=1,R=new Float32Array(T*M*v),A=new Float32Array(y*M*v),S=new Float32Array(g*M*v);for(let D=0;D<v;D++){let U=D%3*2/3-1,k=D>2?0:-1,C=[U,k,0,U+2/3,k,0,U+2/3,k+1,0,U,k,0,U+2/3,k+1,0,U,k+1,0];R.set(C,T*M*D),A.set(m,y*M*D);let E=[D,D,D,D,D,D];S.set(E,g*M*D)}let F=new Tn;F.setAttribute("position",new hn(R,T)),F.setAttribute("uv",new hn(A,y)),F.setAttribute("faceIndex",new hn(S,g)),t.push(F),s>is&&s--}return{lodPlanes:t,sizeLods:e,sigmas:r}}function Rd(i,t,e){let r=new Yn(i,t,e);return r.texture.mapping=io,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Rl(i,t,e,r,s){i.viewport.set(t,e,r,s),i.scissor.set(t,e,r,s)}function E0(i,t,e){let r=new Float32Array(hr),s=new Y(0,1,0);return new gn({name:"SphericalGaussianBlur",defines:{n:hr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Hc(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Ld(){return new gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hc(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Id(){return new gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Hc(){return`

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
	`}function C0(i){let t=new WeakMap,e=null;function r(c){if(c&&c.isTexture){let d=c.mapping,f=d===qa||d===Xa,p=d===or||d===ar;if(f||p){let x=t.get(c),m=x!==void 0?x.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==m)return e===null&&(e=new Il(i)),x=f?e.fromEquirectangular(c,x):e.fromCubemap(c,x),x.texture.pmremVersion=c.pmremVersion,t.set(c,x),x.texture;if(x!==void 0)return x.texture;{let v=c.image;return f&&v&&v.height>0||p&&v&&s(v)?(e===null&&(e=new Il(i)),x=f?e.fromEquirectangular(c):e.fromCubemap(c),x.texture.pmremVersion=c.pmremVersion,t.set(c,x),c.addEventListener("dispose",a),x.texture):null}}}return c}function s(c){let d=0,f=6;for(let p=0;p<f;p++)c[p]!==void 0&&d++;return d===f}function a(c){let d=c.target;d.removeEventListener("dispose",a);let f=t.get(d);f!==void 0&&(t.delete(d),f.dispose())}function u(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:r,dispose:u}}function P0(i){let t={};function e(r){if(t[r]!==void 0)return t[r];let s;switch(r){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(r)}return t[r]=s,s}return{has:function(r){return e(r)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(r){let s=e(r);return s===null&&Xr("THREE.WebGLRenderer: "+r+" extension not supported."),s}}}function R0(i,t,e,r){let s={},a=new WeakMap;function u(x){let m=x.target;m.index!==null&&t.remove(m.index);for(let M in m.attributes)t.remove(m.attributes[M]);m.removeEventListener("dispose",u),delete s[m.id];let v=a.get(m);v&&(t.remove(v),a.delete(m)),r.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(x,m){return s[m.id]===!0||(m.addEventListener("dispose",u),s[m.id]=!0,e.memory.geometries++),m}function d(x){let m=x.attributes;for(let v in m)t.update(m[v],i.ARRAY_BUFFER)}function f(x){let m=[],v=x.index,M=x.attributes.position,T=0;if(v!==null){let R=v.array;T=v.version;for(let A=0,S=R.length;A<S;A+=3){let F=R[A+0],D=R[A+1],U=R[A+2];m.push(F,D,D,U,U,F)}}else if(M!==void 0){let R=M.array;T=M.version;for(let A=0,S=R.length/3-1;A<S;A+=3){let F=A+0,D=A+1,U=A+2;m.push(F,D,D,U,U,F)}}else return;let y=new(wc(m)?zs:ks)(m,1);y.version=T;let g=a.get(x);g&&t.remove(g),a.set(x,y)}function p(x){let m=a.get(x);if(m){let v=x.index;v!==null&&m.version<v.version&&f(x)}else f(x);return a.get(x)}return{get:c,update:d,getWireframeAttribute:p}}function L0(i,t,e){let r;function s(m){r=m}let a,u;function c(m){a=m.type,u=m.bytesPerElement}function d(m,v){i.drawElements(r,v,a,m*u),e.update(v,r,1)}function f(m,v,M){M!==0&&(i.drawElementsInstanced(r,v,a,m*u,M),e.update(v,r,M))}function p(m,v,M){if(M===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,v,0,a,m,0,M);let y=0;for(let g=0;g<M;g++)y+=v[g];e.update(y,r,1)}function x(m,v,M,T){if(M===0)return;let y=t.get("WEBGL_multi_draw");if(y===null)for(let g=0;g<m.length;g++)f(m[g]/u,v[g],T[g]);else{y.multiDrawElementsInstancedWEBGL(r,v,0,a,m,0,T,0,M);let g=0;for(let R=0;R<M;R++)g+=v[R]*T[R];e.update(g,r,1)}}this.setMode=s,this.setIndex=c,this.render=d,this.renderInstances=f,this.renderMultiDraw=p,this.renderMultiDrawInstances=x}function I0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function r(a,u,c){switch(e.calls++,u){case i.TRIANGLES:e.triangles+=c*(a/3);break;case i.LINES:e.lines+=c*(a/2);break;case i.LINE_STRIP:e.lines+=c*(a-1);break;case i.LINE_LOOP:e.lines+=c*a;break;case i.POINTS:e.points+=c*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:r}}function D0(i,t,e){let r=new WeakMap,s=new Re;function a(u,c,d){let f=u.morphTargetInfluences,p=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,x=p!==void 0?p.length:0,m=r.get(c);if(m===void 0||m.count!==x){let C=function(){U.dispose(),r.delete(c),c.removeEventListener("dispose",C)};m!==void 0&&m.texture.dispose();let v=c.morphAttributes.position!==void 0,M=c.morphAttributes.normal!==void 0,T=c.morphAttributes.color!==void 0,y=c.morphAttributes.position||[],g=c.morphAttributes.normal||[],R=c.morphAttributes.color||[],A=0;v===!0&&(A=1),M===!0&&(A=2),T===!0&&(A=3);let S=c.attributes.position.count*A,F=1;S>t.maxTextureSize&&(F=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let D=new Float32Array(S*F*4*x),U=new Bs(D,S,F,x);U.type=Hn,U.needsUpdate=!0;let k=A*4;for(let E=0;E<x;E++){let O=y[E],G=g[E],Q=R[E],tt=S*F*4*E;for(let rt=0;rt<O.count;rt++){let X=rt*k;v===!0&&(s.fromBufferAttribute(O,rt),D[tt+X+0]=s.x,D[tt+X+1]=s.y,D[tt+X+2]=s.z,D[tt+X+3]=0),M===!0&&(s.fromBufferAttribute(G,rt),D[tt+X+4]=s.x,D[tt+X+5]=s.y,D[tt+X+6]=s.z,D[tt+X+7]=0),T===!0&&(s.fromBufferAttribute(Q,rt),D[tt+X+8]=s.x,D[tt+X+9]=s.y,D[tt+X+10]=s.z,D[tt+X+11]=Q.itemSize===4?s.w:1)}}m={count:x,texture:U,size:new he(S,F)},r.set(c,m),c.addEventListener("dispose",C)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)d.getUniforms().setValue(i,"morphTexture",u.morphTexture,e);else{let v=0;for(let T=0;T<f.length;T++)v+=f[T];let M=c.morphTargetsRelative?1:1-v;d.getUniforms().setValue(i,"morphTargetBaseInfluence",M),d.getUniforms().setValue(i,"morphTargetInfluences",f)}d.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),d.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:a}}function F0(i,t,e,r){let s=new WeakMap;function a(d){let f=r.render.frame,p=d.geometry,x=t.get(d,p);if(s.get(x)!==f&&(t.update(x),s.set(x,f)),d.isInstancedMesh&&(d.hasEventListener("dispose",c)===!1&&d.addEventListener("dispose",c),s.get(d)!==f&&(e.update(d.instanceMatrix,i.ARRAY_BUFFER),d.instanceColor!==null&&e.update(d.instanceColor,i.ARRAY_BUFFER),s.set(d,f))),d.isSkinnedMesh){let m=d.skeleton;s.get(m)!==f&&(m.update(),s.set(m,f))}return x}function u(){s=new WeakMap}function c(d){let f=d.target;f.removeEventListener("dispose",c),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:u}}var $d=new ln,Dd=new Zs(1,1),jd=new Bs,Qd=new ya,tp=new Hs,Fd=[],Ud=[],Bd=new Float32Array(16),Nd=new Float32Array(9),Od=new Float32Array(4);function ss(i,t,e){let r=i[0];if(r<=0||r>0)return i;let s=t*e,a=Fd[s];if(a===void 0&&(a=new Float32Array(s),Fd[s]=a),t!==0){r.toArray(a,0);for(let u=1,c=0;u!==t;++u)c+=e,i[u].toArray(a,c)}return a}function Ve(i,t){if(i.length!==t.length)return!1;for(let e=0,r=i.length;e<r;e++)if(i[e]!==t[e])return!1;return!0}function He(i,t){for(let e=0,r=t.length;e<r;e++)i[e]=t[e]}function Fl(i,t){let e=Ud[t];e===void 0&&(e=new Int32Array(t),Ud[t]=e);for(let r=0;r!==t;++r)e[r]=i.allocateTextureUnit();return e}function U0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function B0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2fv(this.addr,t),He(e,t)}}function N0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;i.uniform3fv(this.addr,t),He(e,t)}}function O0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4fv(this.addr,t),He(e,t)}}function k0(i,t){let e=this.cache,r=t.elements;if(r===void 0){if(Ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,r))return;Od.set(r),i.uniformMatrix2fv(this.addr,!1,Od),He(e,r)}}function z0(i,t){let e=this.cache,r=t.elements;if(r===void 0){if(Ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,r))return;Nd.set(r),i.uniformMatrix3fv(this.addr,!1,Nd),He(e,r)}}function V0(i,t){let e=this.cache,r=t.elements;if(r===void 0){if(Ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,r))return;Bd.set(r),i.uniformMatrix4fv(this.addr,!1,Bd),He(e,r)}}function H0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function G0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2iv(this.addr,t),He(e,t)}}function W0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3iv(this.addr,t),He(e,t)}}function q0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4iv(this.addr,t),He(e,t)}}function X0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Z0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2uiv(this.addr,t),He(e,t)}}function Y0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3uiv(this.addr,t),He(e,t)}}function J0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4uiv(this.addr,t),He(e,t)}}function K0(i,t,e){let r=this.cache,s=e.allocateTextureUnit();r[0]!==s&&(i.uniform1i(this.addr,s),r[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?(Dd.compareFunction=vc,a=Dd):a=$d,e.setTexture2D(t||a,s)}function $0(i,t,e){let r=this.cache,s=e.allocateTextureUnit();r[0]!==s&&(i.uniform1i(this.addr,s),r[0]=s),e.setTexture3D(t||Qd,s)}function j0(i,t,e){let r=this.cache,s=e.allocateTextureUnit();r[0]!==s&&(i.uniform1i(this.addr,s),r[0]=s),e.setTextureCube(t||tp,s)}function Q0(i,t,e){let r=this.cache,s=e.allocateTextureUnit();r[0]!==s&&(i.uniform1i(this.addr,s),r[0]=s),e.setTexture2DArray(t||jd,s)}function tv(i){switch(i){case 5126:return U0;case 35664:return B0;case 35665:return N0;case 35666:return O0;case 35674:return k0;case 35675:return z0;case 35676:return V0;case 5124:case 35670:return H0;case 35667:case 35671:return G0;case 35668:case 35672:return W0;case 35669:case 35673:return q0;case 5125:return X0;case 36294:return Z0;case 36295:return Y0;case 36296:return J0;case 35678:case 36198:case 36298:case 36306:case 35682:return K0;case 35679:case 36299:case 36307:return $0;case 35680:case 36300:case 36308:case 36293:return j0;case 36289:case 36303:case 36311:case 36292:return Q0}}function ev(i,t){i.uniform1fv(this.addr,t)}function nv(i,t){let e=ss(t,this.size,2);i.uniform2fv(this.addr,e)}function iv(i,t){let e=ss(t,this.size,3);i.uniform3fv(this.addr,e)}function rv(i,t){let e=ss(t,this.size,4);i.uniform4fv(this.addr,e)}function sv(i,t){let e=ss(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ov(i,t){let e=ss(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function av(i,t){let e=ss(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function lv(i,t){i.uniform1iv(this.addr,t)}function uv(i,t){i.uniform2iv(this.addr,t)}function cv(i,t){i.uniform3iv(this.addr,t)}function fv(i,t){i.uniform4iv(this.addr,t)}function hv(i,t){i.uniform1uiv(this.addr,t)}function dv(i,t){i.uniform2uiv(this.addr,t)}function pv(i,t){i.uniform3uiv(this.addr,t)}function mv(i,t){i.uniform4uiv(this.addr,t)}function gv(i,t,e){let r=this.cache,s=t.length,a=Fl(e,s);Ve(r,a)||(i.uniform1iv(this.addr,a),He(r,a));for(let u=0;u!==s;++u)e.setTexture2D(t[u]||$d,a[u])}function xv(i,t,e){let r=this.cache,s=t.length,a=Fl(e,s);Ve(r,a)||(i.uniform1iv(this.addr,a),He(r,a));for(let u=0;u!==s;++u)e.setTexture3D(t[u]||Qd,a[u])}function _v(i,t,e){let r=this.cache,s=t.length,a=Fl(e,s);Ve(r,a)||(i.uniform1iv(this.addr,a),He(r,a));for(let u=0;u!==s;++u)e.setTextureCube(t[u]||tp,a[u])}function vv(i,t,e){let r=this.cache,s=t.length,a=Fl(e,s);Ve(r,a)||(i.uniform1iv(this.addr,a),He(r,a));for(let u=0;u!==s;++u)e.setTexture2DArray(t[u]||jd,a[u])}function yv(i){switch(i){case 5126:return ev;case 35664:return nv;case 35665:return iv;case 35666:return rv;case 35674:return sv;case 35675:return ov;case 35676:return av;case 5124:case 35670:return lv;case 35667:case 35671:return uv;case 35668:case 35672:return cv;case 35669:case 35673:return fv;case 5125:return hv;case 36294:return dv;case 36295:return pv;case 36296:return mv;case 35678:case 36198:case 36298:case 36306:case 35682:return gv;case 35679:case 36299:case 36307:return xv;case 35680:case 36300:case 36308:case 36293:return _v;case 36289:case 36303:case 36311:case 36292:return vv}}var Fc=class{constructor(t,e,r){this.id=t,this.addr=r,this.cache=[],this.type=e.type,this.setValue=tv(e.type)}},Uc=class{constructor(t,e,r){this.id=t,this.addr=r,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yv(e.type)}},Bc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,r){let s=this.seq;for(let a=0,u=s.length;a!==u;++a){let c=s[a];c.setValue(t,e[c.id],r)}}},Dc=/(\w+)(\])?(\[|\.)?/g;function kd(i,t){i.seq.push(t),i.map[t.id]=t}function Mv(i,t,e){let r=i.name,s=r.length;for(Dc.lastIndex=0;;){let a=Dc.exec(r),u=Dc.lastIndex,c=a[1],d=a[2]==="]",f=a[3];if(d&&(c=c|0),f===void 0||f==="["&&u+2===s){kd(e,f===void 0?new Fc(c,i,t):new Uc(c,i,t));break}else{let x=e.map[c];x===void 0&&(x=new Bc(c),kd(e,x)),e=x}}}var rs=class{constructor(t,e){this.seq=[],this.map={};let r=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<r;++s){let a=t.getActiveUniform(e,s),u=t.getUniformLocation(e,a.name);Mv(a,u,this)}}setValue(t,e,r,s){let a=this.map[e];a!==void 0&&a.setValue(t,r,s)}setOptional(t,e,r){let s=e[r];s!==void 0&&this.setValue(t,r,s)}static upload(t,e,r,s){for(let a=0,u=e.length;a!==u;++a){let c=e[a],d=r[c.id];d.needsUpdate!==!1&&c.setValue(t,d.value,s)}}static seqWithValue(t,e){let r=[];for(let s=0,a=t.length;s!==a;++s){let u=t[s];u.id in e&&r.push(u)}return r}};function zd(i,t,e){let r=i.createShader(t);return i.shaderSource(r,e),i.compileShader(r),r}var Sv=37297,wv=0;function bv(i,t){let e=i.split(`
`),r=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let u=s;u<a;u++){let c=u+1;r.push(`${c===t?">":" "} ${c}: ${e[u]}`)}return r.join(`
`)}var Vd=new le;function Tv(i){xe._getMatrix(Vd,xe.workingColorSpace,i);let t=`mat3( ${Vd.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(i)){case Ds:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Hd(i,t,e){let r=i.getShaderParameter(t,i.COMPILE_STATUS),a=(i.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let u=/ERROR: 0:(\d+)/.exec(a);if(u){let c=parseInt(u[1]);return e.toUpperCase()+`

`+a+`

`+bv(i.getShaderSource(t),c)}else return a}function Av(i,t){let e=Tv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ev(i,t){let e;switch(t){case rd:e="Linear";break;case sd:e="Reinhard";break;case od:e="Cineon";break;case ad:e="ACESFilmic";break;case ud:e="AgX";break;case cd:e="Neutral";break;case ld:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ll=new Y;function Cv(){xe.getLuminanceCoefficients(Ll);let i=Ll.x.toFixed(4),t=Ll.y.toFixed(4),e=Ll.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Pv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uo).join(`
`)}function Rv(i){let t=[];for(let e in i){let r=i[e];r!==!1&&t.push("#define "+e+" "+r)}return t.join(`
`)}function Lv(i,t){let e={},r=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<r;s++){let a=i.getActiveAttrib(t,s),u=a.name,c=1;a.type===i.FLOAT_MAT2&&(c=2),a.type===i.FLOAT_MAT3&&(c=3),a.type===i.FLOAT_MAT4&&(c=4),e[u]={type:a.type,location:i.getAttribLocation(t,u),locationSize:c}}return e}function uo(i){return i!==""}function Gd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Wd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Iv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nc(i){return i.replace(Iv,Fv)}var Dv=new Map;function Fv(i,t){let e=ce[t];if(e===void 0){let r=Dv.get(t);if(r!==void 0)e=ce[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("Can not resolve #include <"+t+">")}return Nc(e)}var Uv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qd(i){return i.replace(Uv,Bv)}function Bv(i,t,e,r){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=r.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Xd(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Nv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===oc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Nh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Kn&&(t="SHADOWMAP_TYPE_VSM"),t}function Ov(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case or:case ar:t="ENVMAP_TYPE_CUBE";break;case io:t="ENVMAP_TYPE_CUBE_UV";break}return t}function kv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ar&&(t="ENVMAP_MODE_REFRACTION"),t}function zv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Wa:t="ENVMAP_BLENDING_MULTIPLY";break;case nd:t="ENVMAP_BLENDING_MIX";break;case id:t="ENVMAP_BLENDING_ADD";break}return t}function Vv(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:r,maxMip:e}}function Hv(i,t,e,r){let s=i.getContext(),a=e.defines,u=e.vertexShader,c=e.fragmentShader,d=Nv(e),f=Ov(e),p=kv(e),x=zv(e),m=Vv(e),v=Pv(e),M=Rv(a),T=s.createProgram(),y,g,R=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M].filter(uo).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M].filter(uo).join(`
`),g.length>0&&(g+=`
`)):(y=[Xd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+d:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(uo).join(`
`),g=[Xd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.envMap?"#define "+p:"",e.envMap?"#define "+x:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+d:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?ce.tonemapping_pars_fragment:"",e.toneMapping!==_i?Ev("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,Av("linearToOutputTexel",e.outputColorSpace),Cv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(uo).join(`
`)),u=Nc(u),u=Gd(u,e),u=Wd(u,e),c=Nc(c),c=Gd(c,e),c=Wd(c,e),u=qd(u),c=qd(c),e.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,y=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===yc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let A=R+y+u,S=R+g+c,F=zd(s,s.VERTEX_SHADER,A),D=zd(s,s.FRAGMENT_SHADER,S);s.attachShader(T,F),s.attachShader(T,D),e.index0AttributeName!==void 0?s.bindAttribLocation(T,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(T,0,"position"),s.linkProgram(T);function U(O){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(T)||"",Q=s.getShaderInfoLog(F)||"",tt=s.getShaderInfoLog(D)||"",rt=G.trim(),X=Q.trim(),ft=tt.trim(),V=!0,ct=!0;if(s.getProgramParameter(T,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,T,F,D);else{let vt=Hd(s,F,"vertex"),Et=Hd(s,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(T,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+rt+`
`+vt+`
`+Et)}else rt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",rt):(X===""||ft==="")&&(ct=!1);ct&&(O.diagnostics={runnable:V,programLog:rt,vertexShader:{log:X,prefix:y},fragmentShader:{log:ft,prefix:g}})}s.deleteShader(F),s.deleteShader(D),k=new rs(s,T),C=Lv(s,T)}let k;this.getUniforms=function(){return k===void 0&&U(this),k};let C;this.getAttributes=function(){return C===void 0&&U(this),C};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(T,Sv)),E},this.destroy=function(){r.releaseStatesOfProgram(this),s.deleteProgram(T),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=wv++,this.cacheKey=t,this.usedTimes=1,this.program=T,this.vertexShader=F,this.fragmentShader=D,this}var Gv=0,Oc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,r=t.fragmentShader,s=this._getShaderStage(e),a=this._getShaderStage(r),u=this._getShaderCacheForMaterial(t);return u.has(s)===!1&&(u.add(s),s.usedTimes++),u.has(a)===!1&&(u.add(a),a.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let r of e)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,r=e.get(t);return r===void 0&&(r=new Set,e.set(t,r)),r}_getShaderStage(t){let e=this.shaderCache,r=e.get(t);return r===void 0&&(r=new kc(t),e.set(t,r)),r}},kc=class{constructor(t){this.id=Gv++,this.code=t,this.usedTimes=0}};function Wv(i,t,e,r,s,a,u){let c=new Yr,d=new Oc,f=new Set,p=[],x=s.logarithmicDepthBuffer,m=s.vertexTextures,v=s.precision,M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(C){return f.add(C),C===0?"uv":`uv${C}`}function y(C,E,O,G,Q){let tt=G.fog,rt=Q.geometry,X=C.isMeshStandardMaterial?G.environment:null,ft=(C.isMeshStandardMaterial?e:t).get(C.envMap||X),V=ft&&ft.mapping===io?ft.image.height:null,ct=M[C.type];C.precision!==null&&(v=s.getMaxPrecision(C.precision),v!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",v,"instead."));let vt=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,Et=vt!==void 0?vt.length:0,kt=0;rt.morphAttributes.position!==void 0&&(kt=1),rt.morphAttributes.normal!==void 0&&(kt=2),rt.morphAttributes.color!==void 0&&(kt=3);let qt,It,se,st;if(ct){let _e=$n[ct];qt=_e.vertexShader,It=_e.fragmentShader}else qt=C.vertexShader,It=C.fragmentShader,d.update(C),se=d.getVertexShaderID(C),st=d.getFragmentShaderID(C);let lt=i.getRenderTarget(),Rt=i.state.buffers.depth.getReversed(),$t=Q.isInstancedMesh===!0,Bt=Q.isBatchedMesh===!0,ee=!!C.map,Be=!!C.matcap,N=!!ft,ye=!!C.aoMap,Kt=!!C.lightMap,J=!!C.bumpMap,nt=!!C.normalMap,xt=!!C.displacementMap,gt=!!C.emissiveMap,Dt=!!C.metalnessMap,Yt=!!C.roughnessMap,oe=C.anisotropy>0,I=C.clearcoat>0,w=C.dispersion>0,q=C.iridescence>0,it=C.sheen>0,at=C.transmission>0,et=oe&&!!C.anisotropyMap,zt=I&&!!C.clearcoatMap,_t=I&&!!C.clearcoatNormalMap,wt=I&&!!C.clearcoatRoughnessMap,bt=q&&!!C.iridescenceMap,ht=q&&!!C.iridescenceThicknessMap,Tt=it&&!!C.sheenColorMap,Xt=it&&!!C.sheenRoughnessMap,Nt=!!C.specularMap,Mt=!!C.specularColorMap,re=!!C.specularIntensityMap,z=at&&!!C.transmissionMap,mt=at&&!!C.thicknessMap,yt=!!C.gradientMap,Ft=!!C.alphaMap,dt=C.alphaTest>0,ot=!!C.alphaHash,Vt=!!C.extensions,ie=_i;C.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(ie=i.toneMapping);let Me={shaderID:ct,shaderType:C.type,shaderName:C.name,vertexShader:qt,fragmentShader:It,defines:C.defines,customVertexShaderID:se,customFragmentShaderID:st,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:v,batching:Bt,batchingColor:Bt&&Q._colorsTexture!==null,instancing:$t,instancingColor:$t&&Q.instanceColor!==null,instancingMorph:$t&&Q.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:ir,alphaToCoverage:!!C.alphaToCoverage,map:ee,matcap:Be,envMap:N,envMapMode:N&&ft.mapping,envMapCubeUVHeight:V,aoMap:ye,lightMap:Kt,bumpMap:J,normalMap:nt,displacementMap:m&&xt,emissiveMap:gt,normalMapObjectSpace:nt&&C.normalMapType===pd,normalMapTangentSpace:nt&&C.normalMapType===_c,metalnessMap:Dt,roughnessMap:Yt,anisotropy:oe,anisotropyMap:et,clearcoat:I,clearcoatMap:zt,clearcoatNormalMap:_t,clearcoatRoughnessMap:wt,dispersion:w,iridescence:q,iridescenceMap:bt,iridescenceThicknessMap:ht,sheen:it,sheenColorMap:Tt,sheenRoughnessMap:Xt,specularMap:Nt,specularColorMap:Mt,specularIntensityMap:re,transmission:at,transmissionMap:z,thicknessMap:mt,gradientMap:yt,opaque:C.transparent===!1&&C.blending===er&&C.alphaToCoverage===!1,alphaMap:Ft,alphaTest:dt,alphaHash:ot,combine:C.combine,mapUv:ee&&T(C.map.channel),aoMapUv:ye&&T(C.aoMap.channel),lightMapUv:Kt&&T(C.lightMap.channel),bumpMapUv:J&&T(C.bumpMap.channel),normalMapUv:nt&&T(C.normalMap.channel),displacementMapUv:xt&&T(C.displacementMap.channel),emissiveMapUv:gt&&T(C.emissiveMap.channel),metalnessMapUv:Dt&&T(C.metalnessMap.channel),roughnessMapUv:Yt&&T(C.roughnessMap.channel),anisotropyMapUv:et&&T(C.anisotropyMap.channel),clearcoatMapUv:zt&&T(C.clearcoatMap.channel),clearcoatNormalMapUv:_t&&T(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&T(C.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&T(C.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&T(C.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&T(C.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&T(C.sheenRoughnessMap.channel),specularMapUv:Nt&&T(C.specularMap.channel),specularColorMapUv:Mt&&T(C.specularColorMap.channel),specularIntensityMapUv:re&&T(C.specularIntensityMap.channel),transmissionMapUv:z&&T(C.transmissionMap.channel),thicknessMapUv:mt&&T(C.thicknessMap.channel),alphaMapUv:Ft&&T(C.alphaMap.channel),vertexTangents:!!rt.attributes.tangent&&(nt||oe),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,pointsUvs:Q.isPoints===!0&&!!rt.attributes.uv&&(ee||Ft),fog:!!tt,useFog:C.fog===!0,fogExp2:!!tt&&tt.isFogExp2,flatShading:C.flatShading===!0&&C.wireframe===!1,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:x,reversedDepthBuffer:Rt,skinning:Q.isSkinnedMesh===!0,morphTargets:rt.morphAttributes.position!==void 0,morphNormals:rt.morphAttributes.normal!==void 0,morphColors:rt.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:kt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:C.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,decodeVideoTexture:ee&&C.map.isVideoTexture===!0&&xe.getTransfer(C.map.colorSpace)===Se,decodeVideoTextureEmissive:gt&&C.emissiveMap.isVideoTexture===!0&&xe.getTransfer(C.emissiveMap.colorSpace)===Se,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===An,flipSided:C.side===Ke,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:Vt&&C.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&C.extensions.multiDraw===!0||Bt)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return Me.vertexUv1s=f.has(1),Me.vertexUv2s=f.has(2),Me.vertexUv3s=f.has(3),f.clear(),Me}function g(C){let E=[];if(C.shaderID?E.push(C.shaderID):(E.push(C.customVertexShaderID),E.push(C.customFragmentShaderID)),C.defines!==void 0)for(let O in C.defines)E.push(O),E.push(C.defines[O]);return C.isRawShaderMaterial===!1&&(R(E,C),A(E,C),E.push(i.outputColorSpace)),E.push(C.customProgramCacheKey),E.join()}function R(C,E){C.push(E.precision),C.push(E.outputColorSpace),C.push(E.envMapMode),C.push(E.envMapCubeUVHeight),C.push(E.mapUv),C.push(E.alphaMapUv),C.push(E.lightMapUv),C.push(E.aoMapUv),C.push(E.bumpMapUv),C.push(E.normalMapUv),C.push(E.displacementMapUv),C.push(E.emissiveMapUv),C.push(E.metalnessMapUv),C.push(E.roughnessMapUv),C.push(E.anisotropyMapUv),C.push(E.clearcoatMapUv),C.push(E.clearcoatNormalMapUv),C.push(E.clearcoatRoughnessMapUv),C.push(E.iridescenceMapUv),C.push(E.iridescenceThicknessMapUv),C.push(E.sheenColorMapUv),C.push(E.sheenRoughnessMapUv),C.push(E.specularMapUv),C.push(E.specularColorMapUv),C.push(E.specularIntensityMapUv),C.push(E.transmissionMapUv),C.push(E.thicknessMapUv),C.push(E.combine),C.push(E.fogExp2),C.push(E.sizeAttenuation),C.push(E.morphTargetsCount),C.push(E.morphAttributeCount),C.push(E.numDirLights),C.push(E.numPointLights),C.push(E.numSpotLights),C.push(E.numSpotLightMaps),C.push(E.numHemiLights),C.push(E.numRectAreaLights),C.push(E.numDirLightShadows),C.push(E.numPointLightShadows),C.push(E.numSpotLightShadows),C.push(E.numSpotLightShadowsWithMaps),C.push(E.numLightProbes),C.push(E.shadowMapType),C.push(E.toneMapping),C.push(E.numClippingPlanes),C.push(E.numClipIntersection),C.push(E.depthPacking)}function A(C,E){c.disableAll(),E.supportsVertexTextures&&c.enable(0),E.instancing&&c.enable(1),E.instancingColor&&c.enable(2),E.instancingMorph&&c.enable(3),E.matcap&&c.enable(4),E.envMap&&c.enable(5),E.normalMapObjectSpace&&c.enable(6),E.normalMapTangentSpace&&c.enable(7),E.clearcoat&&c.enable(8),E.iridescence&&c.enable(9),E.alphaTest&&c.enable(10),E.vertexColors&&c.enable(11),E.vertexAlphas&&c.enable(12),E.vertexUv1s&&c.enable(13),E.vertexUv2s&&c.enable(14),E.vertexUv3s&&c.enable(15),E.vertexTangents&&c.enable(16),E.anisotropy&&c.enable(17),E.alphaHash&&c.enable(18),E.batching&&c.enable(19),E.dispersion&&c.enable(20),E.batchingColor&&c.enable(21),E.gradientMap&&c.enable(22),C.push(c.mask),c.disableAll(),E.fog&&c.enable(0),E.useFog&&c.enable(1),E.flatShading&&c.enable(2),E.logarithmicDepthBuffer&&c.enable(3),E.reversedDepthBuffer&&c.enable(4),E.skinning&&c.enable(5),E.morphTargets&&c.enable(6),E.morphNormals&&c.enable(7),E.morphColors&&c.enable(8),E.premultipliedAlpha&&c.enable(9),E.shadowMapEnabled&&c.enable(10),E.doubleSided&&c.enable(11),E.flipSided&&c.enable(12),E.useDepthPacking&&c.enable(13),E.dithering&&c.enable(14),E.transmission&&c.enable(15),E.sheen&&c.enable(16),E.opaque&&c.enable(17),E.pointsUvs&&c.enable(18),E.decodeVideoTexture&&c.enable(19),E.decodeVideoTextureEmissive&&c.enable(20),E.alphaToCoverage&&c.enable(21),C.push(c.mask)}function S(C){let E=M[C.type],O;if(E){let G=$n[E];O=Td.clone(G.uniforms)}else O=C.uniforms;return O}function F(C,E){let O;for(let G=0,Q=p.length;G<Q;G++){let tt=p[G];if(tt.cacheKey===E){O=tt,++O.usedTimes;break}}return O===void 0&&(O=new Hv(i,E,C,a),p.push(O)),O}function D(C){if(--C.usedTimes===0){let E=p.indexOf(C);p[E]=p[p.length-1],p.pop(),C.destroy()}}function U(C){d.remove(C)}function k(){d.dispose()}return{getParameters:y,getProgramCacheKey:g,getUniforms:S,acquireProgram:F,releaseProgram:D,releaseShaderCache:U,programs:p,dispose:k}}function qv(){let i=new WeakMap;function t(u){return i.has(u)}function e(u){let c=i.get(u);return c===void 0&&(c={},i.set(u,c)),c}function r(u){i.delete(u)}function s(u,c,d){i.get(u)[c]=d}function a(){i=new WeakMap}return{has:t,get:e,remove:r,update:s,dispose:a}}function Xv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Zd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Yd(){let i=[],t=0,e=[],r=[],s=[];function a(){t=0,e.length=0,r.length=0,s.length=0}function u(x,m,v,M,T,y){let g=i[t];return g===void 0?(g={id:x.id,object:x,geometry:m,material:v,groupOrder:M,renderOrder:x.renderOrder,z:T,group:y},i[t]=g):(g.id=x.id,g.object=x,g.geometry=m,g.material=v,g.groupOrder=M,g.renderOrder=x.renderOrder,g.z=T,g.group=y),t++,g}function c(x,m,v,M,T,y){let g=u(x,m,v,M,T,y);v.transmission>0?r.push(g):v.transparent===!0?s.push(g):e.push(g)}function d(x,m,v,M,T,y){let g=u(x,m,v,M,T,y);v.transmission>0?r.unshift(g):v.transparent===!0?s.unshift(g):e.unshift(g)}function f(x,m){e.length>1&&e.sort(x||Xv),r.length>1&&r.sort(m||Zd),s.length>1&&s.sort(m||Zd)}function p(){for(let x=t,m=i.length;x<m;x++){let v=i[x];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:r,transparent:s,init:a,push:c,unshift:d,finish:p,sort:f}}function Zv(){let i=new WeakMap;function t(r,s){let a=i.get(r),u;return a===void 0?(u=new Yd,i.set(r,[u])):s>=a.length?(u=new Yd,a.push(u)):u=a[s],u}function e(){i=new WeakMap}return{get:t,dispose:e}}function Yv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Y,color:new ue};break;case"SpotLight":e={position:new Y,direction:new Y,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new ue,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":e={color:new ue,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[t.id]=e,e}}}function Jv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Kv=0;function $v(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function jv(i){let t=new Yv,e=Jv(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)r.probe.push(new Y);let s=new Y,a=new be,u=new be;function c(f){let p=0,x=0,m=0;for(let C=0;C<9;C++)r.probe[C].set(0,0,0);let v=0,M=0,T=0,y=0,g=0,R=0,A=0,S=0,F=0,D=0,U=0;f.sort($v);for(let C=0,E=f.length;C<E;C++){let O=f[C],G=O.color,Q=O.intensity,tt=O.distance,rt=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)p+=G.r*Q,x+=G.g*Q,m+=G.b*Q;else if(O.isLightProbe){for(let X=0;X<9;X++)r.probe[X].addScaledVector(O.sh.coefficients[X],Q);U++}else if(O.isDirectionalLight){let X=t.get(O);if(X.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let ft=O.shadow,V=e.get(O);V.shadowIntensity=ft.intensity,V.shadowBias=ft.bias,V.shadowNormalBias=ft.normalBias,V.shadowRadius=ft.radius,V.shadowMapSize=ft.mapSize,r.directionalShadow[v]=V,r.directionalShadowMap[v]=rt,r.directionalShadowMatrix[v]=O.shadow.matrix,R++}r.directional[v]=X,v++}else if(O.isSpotLight){let X=t.get(O);X.position.setFromMatrixPosition(O.matrixWorld),X.color.copy(G).multiplyScalar(Q),X.distance=tt,X.coneCos=Math.cos(O.angle),X.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),X.decay=O.decay,r.spot[T]=X;let ft=O.shadow;if(O.map&&(r.spotLightMap[F]=O.map,F++,ft.updateMatrices(O),O.castShadow&&D++),r.spotLightMatrix[T]=ft.matrix,O.castShadow){let V=e.get(O);V.shadowIntensity=ft.intensity,V.shadowBias=ft.bias,V.shadowNormalBias=ft.normalBias,V.shadowRadius=ft.radius,V.shadowMapSize=ft.mapSize,r.spotShadow[T]=V,r.spotShadowMap[T]=rt,S++}T++}else if(O.isRectAreaLight){let X=t.get(O);X.color.copy(G).multiplyScalar(Q),X.halfWidth.set(O.width*.5,0,0),X.halfHeight.set(0,O.height*.5,0),r.rectArea[y]=X,y++}else if(O.isPointLight){let X=t.get(O);if(X.color.copy(O.color).multiplyScalar(O.intensity),X.distance=O.distance,X.decay=O.decay,O.castShadow){let ft=O.shadow,V=e.get(O);V.shadowIntensity=ft.intensity,V.shadowBias=ft.bias,V.shadowNormalBias=ft.normalBias,V.shadowRadius=ft.radius,V.shadowMapSize=ft.mapSize,V.shadowCameraNear=ft.camera.near,V.shadowCameraFar=ft.camera.far,r.pointShadow[M]=V,r.pointShadowMap[M]=rt,r.pointShadowMatrix[M]=O.shadow.matrix,A++}r.point[M]=X,M++}else if(O.isHemisphereLight){let X=t.get(O);X.skyColor.copy(O.color).multiplyScalar(Q),X.groundColor.copy(O.groundColor).multiplyScalar(Q),r.hemi[g]=X,g++}}y>0&&(i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=St.LTC_FLOAT_1,r.rectAreaLTC2=St.LTC_FLOAT_2):(r.rectAreaLTC1=St.LTC_HALF_1,r.rectAreaLTC2=St.LTC_HALF_2)),r.ambient[0]=p,r.ambient[1]=x,r.ambient[2]=m;let k=r.hash;(k.directionalLength!==v||k.pointLength!==M||k.spotLength!==T||k.rectAreaLength!==y||k.hemiLength!==g||k.numDirectionalShadows!==R||k.numPointShadows!==A||k.numSpotShadows!==S||k.numSpotMaps!==F||k.numLightProbes!==U)&&(r.directional.length=v,r.spot.length=T,r.rectArea.length=y,r.point.length=M,r.hemi.length=g,r.directionalShadow.length=R,r.directionalShadowMap.length=R,r.pointShadow.length=A,r.pointShadowMap.length=A,r.spotShadow.length=S,r.spotShadowMap.length=S,r.directionalShadowMatrix.length=R,r.pointShadowMatrix.length=A,r.spotLightMatrix.length=S+F-D,r.spotLightMap.length=F,r.numSpotLightShadowsWithMaps=D,r.numLightProbes=U,k.directionalLength=v,k.pointLength=M,k.spotLength=T,k.rectAreaLength=y,k.hemiLength=g,k.numDirectionalShadows=R,k.numPointShadows=A,k.numSpotShadows=S,k.numSpotMaps=F,k.numLightProbes=U,r.version=Kv++)}function d(f,p){let x=0,m=0,v=0,M=0,T=0,y=p.matrixWorldInverse;for(let g=0,R=f.length;g<R;g++){let A=f[g];if(A.isDirectionalLight){let S=r.directional[x];S.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(y),x++}else if(A.isSpotLight){let S=r.spot[v];S.position.setFromMatrixPosition(A.matrixWorld),S.position.applyMatrix4(y),S.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(y),v++}else if(A.isRectAreaLight){let S=r.rectArea[M];S.position.setFromMatrixPosition(A.matrixWorld),S.position.applyMatrix4(y),u.identity(),a.copy(A.matrixWorld),a.premultiply(y),u.extractRotation(a),S.halfWidth.set(A.width*.5,0,0),S.halfHeight.set(0,A.height*.5,0),S.halfWidth.applyMatrix4(u),S.halfHeight.applyMatrix4(u),M++}else if(A.isPointLight){let S=r.point[m];S.position.setFromMatrixPosition(A.matrixWorld),S.position.applyMatrix4(y),m++}else if(A.isHemisphereLight){let S=r.hemi[T];S.direction.setFromMatrixPosition(A.matrixWorld),S.direction.transformDirection(y),T++}}}return{setup:c,setupView:d,state:r}}function Jd(i){let t=new jv(i),e=[],r=[];function s(p){f.camera=p,e.length=0,r.length=0}function a(p){e.push(p)}function u(p){r.push(p)}function c(){t.setup(e)}function d(p){t.setupView(e,p)}let f={lightsArray:e,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:f,setupLights:c,setupLightsView:d,pushLight:a,pushShadow:u}}function Qv(i){let t=new WeakMap;function e(s,a=0){let u=t.get(s),c;return u===void 0?(c=new Jd(i),t.set(s,[c])):a>=u.length?(c=new Jd(i),u.push(c)):c=u[a],c}function r(){t=new WeakMap}return{get:e,dispose:r}}var ty=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ey=`uniform sampler2D shadow_pass;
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
}`;function ny(i,t,e){let r=new Kr,s=new he,a=new he,u=new Re,c=new Ta({depthPacking:dd}),d=new Aa,f={},p=e.maxTextureSize,x={[pi]:Ke,[Ke]:pi,[An]:An},m=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:ty,fragmentShader:ey}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let M=new Tn;M.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new Ue(M,m),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oc;let g=this.type;this.render=function(D,U,k){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||D.length===0)return;let C=i.getRenderTarget(),E=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),G=i.state;G.setBlending(xi),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let Q=g!==Kn&&this.type===Kn,tt=g===Kn&&this.type!==Kn;for(let rt=0,X=D.length;rt<X;rt++){let ft=D[rt],V=ft.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",ft,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let ct=V.getFrameExtents();if(s.multiply(ct),a.copy(V.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(a.x=Math.floor(p/ct.x),s.x=a.x*ct.x,V.mapSize.x=a.x),s.y>p&&(a.y=Math.floor(p/ct.y),s.y=a.y*ct.y,V.mapSize.y=a.y)),V.map===null||Q===!0||tt===!0){let Et=this.type!==Kn?{minFilter:dn,magFilter:dn}:{};V.map!==null&&V.map.dispose(),V.map=new Yn(s.x,s.y,Et),V.map.texture.name=ft.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let vt=V.getViewportCount();for(let Et=0;Et<vt;Et++){let kt=V.getViewport(Et);u.set(a.x*kt.x,a.y*kt.y,a.x*kt.z,a.y*kt.w),G.viewport(u),V.updateMatrices(ft,Et),r=V.getFrustum(),S(U,k,V.camera,ft,this.type)}V.isPointLightShadow!==!0&&this.type===Kn&&R(V,k),V.needsUpdate=!1}g=this.type,y.needsUpdate=!1,i.setRenderTarget(C,E,O)};function R(D,U){let k=t.update(T);m.defines.VSM_SAMPLES!==D.blurSamples&&(m.defines.VSM_SAMPLES=D.blurSamples,v.defines.VSM_SAMPLES=D.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new Yn(s.x,s.y)),m.uniforms.shadow_pass.value=D.map.texture,m.uniforms.resolution.value=D.mapSize,m.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(U,null,k,m,T,null),v.uniforms.shadow_pass.value=D.mapPass.texture,v.uniforms.resolution.value=D.mapSize,v.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(U,null,k,v,T,null)}function A(D,U,k,C){let E=null,O=k.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(O!==void 0)E=O;else if(E=k.isPointLight===!0?d:c,i.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0||U.alphaToCoverage===!0){let G=E.uuid,Q=U.uuid,tt=f[G];tt===void 0&&(tt={},f[G]=tt);let rt=tt[Q];rt===void 0&&(rt=E.clone(),tt[Q]=rt,U.addEventListener("dispose",F)),E=rt}if(E.visible=U.visible,E.wireframe=U.wireframe,C===Kn?E.side=U.shadowSide!==null?U.shadowSide:U.side:E.side=U.shadowSide!==null?U.shadowSide:x[U.side],E.alphaMap=U.alphaMap,E.alphaTest=U.alphaToCoverage===!0?.5:U.alphaTest,E.map=U.map,E.clipShadows=U.clipShadows,E.clippingPlanes=U.clippingPlanes,E.clipIntersection=U.clipIntersection,E.displacementMap=U.displacementMap,E.displacementScale=U.displacementScale,E.displacementBias=U.displacementBias,E.wireframeLinewidth=U.wireframeLinewidth,E.linewidth=U.linewidth,k.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let G=i.properties.get(E);G.light=k}return E}function S(D,U,k,C,E){if(D.visible===!1)return;if(D.layers.test(U.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&E===Kn)&&(!D.frustumCulled||r.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,D.matrixWorld);let Q=t.update(D),tt=D.material;if(Array.isArray(tt)){let rt=Q.groups;for(let X=0,ft=rt.length;X<ft;X++){let V=rt[X],ct=tt[V.materialIndex];if(ct&&ct.visible){let vt=A(D,ct,C,E);D.onBeforeShadow(i,D,U,k,Q,vt,V),i.renderBufferDirect(k,null,Q,vt,D,V),D.onAfterShadow(i,D,U,k,Q,vt,V)}}}else if(tt.visible){let rt=A(D,tt,C,E);D.onBeforeShadow(i,D,U,k,Q,rt,null),i.renderBufferDirect(k,null,Q,rt,D,null),D.onAfterShadow(i,D,U,k,Q,rt,null)}}let G=D.children;for(let Q=0,tt=G.length;Q<tt;Q++)S(G[Q],U,k,C,E)}function F(D){D.target.removeEventListener("dispose",F);for(let k in f){let C=f[k],E=D.target.uuid;E in C&&(C[E].dispose(),delete C[E])}}}var iy={[Na]:Oa,[ka]:Ha,[za]:Ga,[nr]:Va,[Oa]:Na,[Ha]:ka,[Ga]:za,[Va]:nr};function ry(i,t){function e(){let z=!1,mt=new Re,yt=null,Ft=new Re(0,0,0,0);return{setMask:function(dt){yt!==dt&&!z&&(i.colorMask(dt,dt,dt,dt),yt=dt)},setLocked:function(dt){z=dt},setClear:function(dt,ot,Vt,ie,Me){Me===!0&&(dt*=ie,ot*=ie,Vt*=ie),mt.set(dt,ot,Vt,ie),Ft.equals(mt)===!1&&(i.clearColor(dt,ot,Vt,ie),Ft.copy(mt))},reset:function(){z=!1,yt=null,Ft.set(-1,0,0,0)}}}function r(){let z=!1,mt=!1,yt=null,Ft=null,dt=null;return{setReversed:function(ot){if(mt!==ot){let Vt=t.get("EXT_clip_control");ot?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),mt=ot;let ie=dt;dt=null,this.setClear(ie)}},getReversed:function(){return mt},setTest:function(ot){ot?lt(i.DEPTH_TEST):Rt(i.DEPTH_TEST)},setMask:function(ot){yt!==ot&&!z&&(i.depthMask(ot),yt=ot)},setFunc:function(ot){if(mt&&(ot=iy[ot]),Ft!==ot){switch(ot){case Na:i.depthFunc(i.NEVER);break;case Oa:i.depthFunc(i.ALWAYS);break;case ka:i.depthFunc(i.LESS);break;case nr:i.depthFunc(i.LEQUAL);break;case za:i.depthFunc(i.EQUAL);break;case Va:i.depthFunc(i.GEQUAL);break;case Ha:i.depthFunc(i.GREATER);break;case Ga:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ft=ot}},setLocked:function(ot){z=ot},setClear:function(ot){dt!==ot&&(mt&&(ot=1-ot),i.clearDepth(ot),dt=ot)},reset:function(){z=!1,yt=null,Ft=null,dt=null,mt=!1}}}function s(){let z=!1,mt=null,yt=null,Ft=null,dt=null,ot=null,Vt=null,ie=null,Me=null;return{setTest:function(_e){z||(_e?lt(i.STENCIL_TEST):Rt(i.STENCIL_TEST))},setMask:function(_e){mt!==_e&&!z&&(i.stencilMask(_e),mt=_e)},setFunc:function(_e,Pn,Mn){(yt!==_e||Ft!==Pn||dt!==Mn)&&(i.stencilFunc(_e,Pn,Mn),yt=_e,Ft=Pn,dt=Mn)},setOp:function(_e,Pn,Mn){(ot!==_e||Vt!==Pn||ie!==Mn)&&(i.stencilOp(_e,Pn,Mn),ot=_e,Vt=Pn,ie=Mn)},setLocked:function(_e){z=_e},setClear:function(_e){Me!==_e&&(i.clearStencil(_e),Me=_e)},reset:function(){z=!1,mt=null,yt=null,Ft=null,dt=null,ot=null,Vt=null,ie=null,Me=null}}}let a=new e,u=new r,c=new s,d=new WeakMap,f=new WeakMap,p={},x={},m=new WeakMap,v=[],M=null,T=!1,y=null,g=null,R=null,A=null,S=null,F=null,D=null,U=new ue(0,0,0),k=0,C=!1,E=null,O=null,G=null,Q=null,tt=null,rt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ft=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(ft=parseFloat(/^WebGL (\d)/.exec(V)[1]),X=ft>=1):V.indexOf("OpenGL ES")!==-1&&(ft=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),X=ft>=2);let ct=null,vt={},Et=i.getParameter(i.SCISSOR_BOX),kt=i.getParameter(i.VIEWPORT),qt=new Re().fromArray(Et),It=new Re().fromArray(kt);function se(z,mt,yt,Ft){let dt=new Uint8Array(4),ot=i.createTexture();i.bindTexture(z,ot),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<yt;Vt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,Ft,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(mt+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return ot}let st={};st[i.TEXTURE_2D]=se(i.TEXTURE_2D,i.TEXTURE_2D,1),st[i.TEXTURE_CUBE_MAP]=se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[i.TEXTURE_2D_ARRAY]=se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),st[i.TEXTURE_3D]=se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),u.setClear(1),c.setClear(0),lt(i.DEPTH_TEST),u.setFunc(nr),J(!1),nt(sc),lt(i.CULL_FACE),ye(xi);function lt(z){p[z]!==!0&&(i.enable(z),p[z]=!0)}function Rt(z){p[z]!==!1&&(i.disable(z),p[z]=!1)}function $t(z,mt){return x[z]!==mt?(i.bindFramebuffer(z,mt),x[z]=mt,z===i.DRAW_FRAMEBUFFER&&(x[i.FRAMEBUFFER]=mt),z===i.FRAMEBUFFER&&(x[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function Bt(z,mt){let yt=v,Ft=!1;if(z){yt=m.get(mt),yt===void 0&&(yt=[],m.set(mt,yt));let dt=z.textures;if(yt.length!==dt.length||yt[0]!==i.COLOR_ATTACHMENT0){for(let ot=0,Vt=dt.length;ot<Vt;ot++)yt[ot]=i.COLOR_ATTACHMENT0+ot;yt.length=dt.length,Ft=!0}}else yt[0]!==i.BACK&&(yt[0]=i.BACK,Ft=!0);Ft&&i.drawBuffers(yt)}function ee(z){return M!==z?(i.useProgram(z),M=z,!0):!1}let Be={[Di]:i.FUNC_ADD,[kh]:i.FUNC_SUBTRACT,[zh]:i.FUNC_REVERSE_SUBTRACT};Be[Vh]=i.MIN,Be[Hh]=i.MAX;let N={[Gh]:i.ZERO,[Wh]:i.ONE,[qh]:i.SRC_COLOR,[pa]:i.SRC_ALPHA,[$h]:i.SRC_ALPHA_SATURATE,[Jh]:i.DST_COLOR,[Zh]:i.DST_ALPHA,[Xh]:i.ONE_MINUS_SRC_COLOR,[ma]:i.ONE_MINUS_SRC_ALPHA,[Kh]:i.ONE_MINUS_DST_COLOR,[Yh]:i.ONE_MINUS_DST_ALPHA,[jh]:i.CONSTANT_COLOR,[Qh]:i.ONE_MINUS_CONSTANT_COLOR,[td]:i.CONSTANT_ALPHA,[ed]:i.ONE_MINUS_CONSTANT_ALPHA};function ye(z,mt,yt,Ft,dt,ot,Vt,ie,Me,_e){if(z===xi){T===!0&&(Rt(i.BLEND),T=!1);return}if(T===!1&&(lt(i.BLEND),T=!0),z!==Oh){if(z!==y||_e!==C){if((g!==Di||S!==Di)&&(i.blendEquation(i.FUNC_ADD),g=Di,S=Di),_e)switch(z){case er:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ac:i.blendFunc(i.ONE,i.ONE);break;case lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case uc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case er:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ac:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case lc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}R=null,A=null,F=null,D=null,U.set(0,0,0),k=0,y=z,C=_e}return}dt=dt||mt,ot=ot||yt,Vt=Vt||Ft,(mt!==g||dt!==S)&&(i.blendEquationSeparate(Be[mt],Be[dt]),g=mt,S=dt),(yt!==R||Ft!==A||ot!==F||Vt!==D)&&(i.blendFuncSeparate(N[yt],N[Ft],N[ot],N[Vt]),R=yt,A=Ft,F=ot,D=Vt),(ie.equals(U)===!1||Me!==k)&&(i.blendColor(ie.r,ie.g,ie.b,Me),U.copy(ie),k=Me),y=z,C=!1}function Kt(z,mt){z.side===An?Rt(i.CULL_FACE):lt(i.CULL_FACE);let yt=z.side===Ke;mt&&(yt=!yt),J(yt),z.blending===er&&z.transparent===!1?ye(xi):ye(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),u.setFunc(z.depthFunc),u.setTest(z.depthTest),u.setMask(z.depthWrite),a.setMask(z.colorWrite);let Ft=z.stencilWrite;c.setTest(Ft),Ft&&(c.setMask(z.stencilWriteMask),c.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),c.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),gt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):Rt(i.SAMPLE_ALPHA_TO_COVERAGE)}function J(z){E!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),E=z)}function nt(z){z!==Uh?(lt(i.CULL_FACE),z!==O&&(z===sc?i.cullFace(i.BACK):z===Bh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Rt(i.CULL_FACE),O=z}function xt(z){z!==G&&(X&&i.lineWidth(z),G=z)}function gt(z,mt,yt){z?(lt(i.POLYGON_OFFSET_FILL),(Q!==mt||tt!==yt)&&(i.polygonOffset(mt,yt),Q=mt,tt=yt)):Rt(i.POLYGON_OFFSET_FILL)}function Dt(z){z?lt(i.SCISSOR_TEST):Rt(i.SCISSOR_TEST)}function Yt(z){z===void 0&&(z=i.TEXTURE0+rt-1),ct!==z&&(i.activeTexture(z),ct=z)}function oe(z,mt,yt){yt===void 0&&(ct===null?yt=i.TEXTURE0+rt-1:yt=ct);let Ft=vt[yt];Ft===void 0&&(Ft={type:void 0,texture:void 0},vt[yt]=Ft),(Ft.type!==z||Ft.texture!==mt)&&(ct!==yt&&(i.activeTexture(yt),ct=yt),i.bindTexture(z,mt||st[z]),Ft.type=z,Ft.texture=mt)}function I(){let z=vt[ct];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function q(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function it(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function at(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function et(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function zt(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function _t(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function wt(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function bt(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ht(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Tt(z){qt.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),qt.copy(z))}function Xt(z){It.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),It.copy(z))}function Nt(z,mt){let yt=f.get(mt);yt===void 0&&(yt=new WeakMap,f.set(mt,yt));let Ft=yt.get(z);Ft===void 0&&(Ft=i.getUniformBlockIndex(mt,z.name),yt.set(z,Ft))}function Mt(z,mt){let Ft=f.get(mt).get(z);d.get(mt)!==Ft&&(i.uniformBlockBinding(mt,Ft,z.__bindingPointIndex),d.set(mt,Ft))}function re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),u.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),p={},ct=null,vt={},x={},m=new WeakMap,v=[],M=null,T=!1,y=null,g=null,R=null,A=null,S=null,F=null,D=null,U=new ue(0,0,0),k=0,C=!1,E=null,O=null,G=null,Q=null,tt=null,qt.set(0,0,i.canvas.width,i.canvas.height),It.set(0,0,i.canvas.width,i.canvas.height),a.reset(),u.reset(),c.reset()}return{buffers:{color:a,depth:u,stencil:c},enable:lt,disable:Rt,bindFramebuffer:$t,drawBuffers:Bt,useProgram:ee,setBlending:ye,setMaterial:Kt,setFlipSided:J,setCullFace:nt,setLineWidth:xt,setPolygonOffset:gt,setScissorTest:Dt,activeTexture:Yt,bindTexture:oe,unbindTexture:I,compressedTexImage2D:w,compressedTexImage3D:q,texImage2D:bt,texImage3D:ht,updateUBOMapping:Nt,uniformBlockBinding:Mt,texStorage2D:_t,texStorage3D:wt,texSubImage2D:it,texSubImage3D:at,compressedTexSubImage2D:et,compressedTexSubImage3D:zt,scissor:Tt,viewport:Xt,reset:re}}function sy(i,t,e,r,s,a,u){let c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new he,p=new WeakMap,x,m=new WeakMap,v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(I,w){return v?new OffscreenCanvas(I,w):Us("canvas")}function T(I,w,q){let it=1,at=oe(I);if((at.width>q||at.height>q)&&(it=q/Math.max(at.width,at.height)),it<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let et=Math.floor(it*at.width),zt=Math.floor(it*at.height);x===void 0&&(x=M(et,zt));let _t=w?M(et,zt):x;return _t.width=et,_t.height=zt,_t.getContext("2d").drawImage(I,0,0,et,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+et+"x"+zt+")."),_t}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),I;return I}function y(I){return I.generateMipmaps}function g(I){i.generateMipmap(I)}function R(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(I,w,q,it,at=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let et=w;if(w===i.RED&&(q===i.FLOAT&&(et=i.R32F),q===i.HALF_FLOAT&&(et=i.R16F),q===i.UNSIGNED_BYTE&&(et=i.R8)),w===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.R8UI),q===i.UNSIGNED_SHORT&&(et=i.R16UI),q===i.UNSIGNED_INT&&(et=i.R32UI),q===i.BYTE&&(et=i.R8I),q===i.SHORT&&(et=i.R16I),q===i.INT&&(et=i.R32I)),w===i.RG&&(q===i.FLOAT&&(et=i.RG32F),q===i.HALF_FLOAT&&(et=i.RG16F),q===i.UNSIGNED_BYTE&&(et=i.RG8)),w===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.RG8UI),q===i.UNSIGNED_SHORT&&(et=i.RG16UI),q===i.UNSIGNED_INT&&(et=i.RG32UI),q===i.BYTE&&(et=i.RG8I),q===i.SHORT&&(et=i.RG16I),q===i.INT&&(et=i.RG32I)),w===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.RGB8UI),q===i.UNSIGNED_SHORT&&(et=i.RGB16UI),q===i.UNSIGNED_INT&&(et=i.RGB32UI),q===i.BYTE&&(et=i.RGB8I),q===i.SHORT&&(et=i.RGB16I),q===i.INT&&(et=i.RGB32I)),w===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),q===i.UNSIGNED_INT&&(et=i.RGBA32UI),q===i.BYTE&&(et=i.RGBA8I),q===i.SHORT&&(et=i.RGBA16I),q===i.INT&&(et=i.RGBA32I)),w===i.RGB&&(q===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),w===i.RGBA){let zt=at?Ds:xe.getTransfer(it);q===i.FLOAT&&(et=i.RGBA32F),q===i.HALF_FLOAT&&(et=i.RGBA16F),q===i.UNSIGNED_BYTE&&(et=zt===Se?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function S(I,w){let q;return I?w===null||w===Vi||w===Qr?q=i.DEPTH24_STENCIL8:w===Hn?q=i.DEPTH32F_STENCIL8:w===$r&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Vi||w===Qr?q=i.DEPTH_COMPONENT24:w===Hn?q=i.DEPTH_COMPONENT32F:w===$r&&(q=i.DEPTH_COMPONENT16),q}function F(I,w){return y(I)===!0||I.isFramebufferTexture&&I.minFilter!==dn&&I.minFilter!==On?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function D(I){let w=I.target;w.removeEventListener("dispose",D),k(w),w.isVideoTexture&&p.delete(w)}function U(I){let w=I.target;w.removeEventListener("dispose",U),E(w)}function k(I){let w=r.get(I);if(w.__webglInit===void 0)return;let q=I.source,it=m.get(q);if(it){let at=it[w.__cacheKey];at.usedTimes--,at.usedTimes===0&&C(I),Object.keys(it).length===0&&m.delete(q)}r.remove(I)}function C(I){let w=r.get(I);i.deleteTexture(w.__webglTexture);let q=I.source,it=m.get(q);delete it[w.__cacheKey],u.memory.textures--}function E(I){let w=r.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),r.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(w.__webglFramebuffer[it]))for(let at=0;at<w.__webglFramebuffer[it].length;at++)i.deleteFramebuffer(w.__webglFramebuffer[it][at]);else i.deleteFramebuffer(w.__webglFramebuffer[it]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[it])}else{if(Array.isArray(w.__webglFramebuffer))for(let it=0;it<w.__webglFramebuffer.length;it++)i.deleteFramebuffer(w.__webglFramebuffer[it]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let it=0;it<w.__webglColorRenderbuffer.length;it++)w.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[it]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let q=I.textures;for(let it=0,at=q.length;it<at;it++){let et=r.get(q[it]);et.__webglTexture&&(i.deleteTexture(et.__webglTexture),u.memory.textures--),r.remove(q[it])}r.remove(I)}let O=0;function G(){O=0}function Q(){let I=O;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),O+=1,I}function tt(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function rt(I,w){let q=r.get(I);if(I.isVideoTexture&&Dt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&q.__version!==I.version){let it=I.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{st(q,I,w);return}}else I.isExternalTexture&&(q.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+w)}function X(I,w){let q=r.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){st(q,I,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+w)}function ft(I,w){let q=r.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){st(q,I,w);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+w)}function V(I,w){let q=r.get(I);if(I.version>0&&q.__version!==I.version){lt(q,I,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+w)}let ct={[Gr]:i.REPEAT,[Ii]:i.CLAMP_TO_EDGE,[ga]:i.MIRRORED_REPEAT},vt={[dn]:i.NEAREST,[fd]:i.NEAREST_MIPMAP_NEAREST,[ro]:i.NEAREST_MIPMAP_LINEAR,[On]:i.LINEAR,[Za]:i.LINEAR_MIPMAP_NEAREST,[zi]:i.LINEAR_MIPMAP_LINEAR},Et={[md]:i.NEVER,[Md]:i.ALWAYS,[gd]:i.LESS,[vc]:i.LEQUAL,[xd]:i.EQUAL,[yd]:i.GEQUAL,[_d]:i.GREATER,[vd]:i.NOTEQUAL};function kt(I,w){if(w.type===Hn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===On||w.magFilter===Za||w.magFilter===ro||w.magFilter===zi||w.minFilter===On||w.minFilter===Za||w.minFilter===ro||w.minFilter===zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,ct[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,ct[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,ct[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,vt[w.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,vt[w.minFilter]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Et[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===dn||w.minFilter!==ro&&w.minFilter!==zi||w.type===Hn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||r.get(w).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),r.get(w).__currentAnisotropy=w.anisotropy}}}function qt(I,w){let q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",D));let it=w.source,at=m.get(it);at===void 0&&(at={},m.set(it,at));let et=tt(w);if(et!==I.__cacheKey){at[et]===void 0&&(at[et]={texture:i.createTexture(),usedTimes:0},u.memory.textures++,q=!0),at[et].usedTimes++;let zt=at[I.__cacheKey];zt!==void 0&&(at[I.__cacheKey].usedTimes--,zt.usedTimes===0&&C(w)),I.__cacheKey=et,I.__webglTexture=at[et].texture}return q}function It(I,w,q){return Math.floor(Math.floor(I/q)/w)}function se(I,w,q,it){let et=I.updateRanges;if(et.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,q,it,w.data);else{et.sort((ht,Tt)=>ht.start-Tt.start);let zt=0;for(let ht=1;ht<et.length;ht++){let Tt=et[zt],Xt=et[ht],Nt=Tt.start+Tt.count,Mt=It(Xt.start,w.width,4),re=It(Tt.start,w.width,4);Xt.start<=Nt+1&&Mt===re&&It(Xt.start+Xt.count-1,w.width,4)===Mt?Tt.count=Math.max(Tt.count,Xt.start+Xt.count-Tt.start):(++zt,et[zt]=Xt)}et.length=zt+1;let _t=i.getParameter(i.UNPACK_ROW_LENGTH),wt=i.getParameter(i.UNPACK_SKIP_PIXELS),bt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let ht=0,Tt=et.length;ht<Tt;ht++){let Xt=et[ht],Nt=Math.floor(Xt.start/4),Mt=Math.ceil(Xt.count/4),re=Nt%w.width,z=Math.floor(Nt/w.width),mt=Mt,yt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,re),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),e.texSubImage2D(i.TEXTURE_2D,0,re,z,mt,yt,q,it,w.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,_t),i.pixelStorei(i.UNPACK_SKIP_PIXELS,wt),i.pixelStorei(i.UNPACK_SKIP_ROWS,bt)}}function st(I,w,q){let it=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(it=i.TEXTURE_3D);let at=qt(I,w),et=w.source;e.bindTexture(it,I.__webglTexture,i.TEXTURE0+q);let zt=r.get(et);if(et.version!==zt.__version||at===!0){e.activeTexture(i.TEXTURE0+q);let _t=xe.getPrimaries(xe.workingColorSpace),wt=w.colorSpace===vi?null:xe.getPrimaries(w.colorSpace),bt=w.colorSpace===vi||_t===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let ht=T(w.image,!1,s.maxTextureSize);ht=Yt(w,ht);let Tt=a.convert(w.format,w.colorSpace),Xt=a.convert(w.type),Nt=A(w.internalFormat,Tt,Xt,w.colorSpace,w.isVideoTexture);kt(it,w);let Mt,re=w.mipmaps,z=w.isVideoTexture!==!0,mt=zt.__version===void 0||at===!0,yt=et.dataReady,Ft=F(w,ht);if(w.isDepthTexture)Nt=S(w.format===ts,w.type),mt&&(z?e.texStorage2D(i.TEXTURE_2D,1,Nt,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,Nt,ht.width,ht.height,0,Tt,Xt,null));else if(w.isDataTexture)if(re.length>0){z&&mt&&e.texStorage2D(i.TEXTURE_2D,Ft,Nt,re[0].width,re[0].height);for(let dt=0,ot=re.length;dt<ot;dt++)Mt=re[dt],z?yt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Mt.width,Mt.height,Tt,Xt,Mt.data):e.texImage2D(i.TEXTURE_2D,dt,Nt,Mt.width,Mt.height,0,Tt,Xt,Mt.data);w.generateMipmaps=!1}else z?(mt&&e.texStorage2D(i.TEXTURE_2D,Ft,Nt,ht.width,ht.height),yt&&se(w,ht,Tt,Xt)):e.texImage2D(i.TEXTURE_2D,0,Nt,ht.width,ht.height,0,Tt,Xt,ht.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){z&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,Nt,re[0].width,re[0].height,ht.depth);for(let dt=0,ot=re.length;dt<ot;dt++)if(Mt=re[dt],w.format!==En)if(Tt!==null)if(z){if(yt)if(w.layerUpdates.size>0){let Vt=Ec(Mt.width,Mt.height,w.format,w.type);for(let ie of w.layerUpdates){let Me=Mt.data.subarray(ie*Vt/Mt.data.BYTES_PER_ELEMENT,(ie+1)*Vt/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,ie,Mt.width,Mt.height,1,Tt,Me)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,Mt.width,Mt.height,ht.depth,Tt,Mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,Nt,Mt.width,Mt.height,ht.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?yt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,Mt.width,Mt.height,ht.depth,Tt,Xt,Mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,Nt,Mt.width,Mt.height,ht.depth,0,Tt,Xt,Mt.data)}else{z&&mt&&e.texStorage2D(i.TEXTURE_2D,Ft,Nt,re[0].width,re[0].height);for(let dt=0,ot=re.length;dt<ot;dt++)Mt=re[dt],w.format!==En?Tt!==null?z?yt&&e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,Mt.width,Mt.height,Tt,Mt.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,Nt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?yt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Mt.width,Mt.height,Tt,Xt,Mt.data):e.texImage2D(i.TEXTURE_2D,dt,Nt,Mt.width,Mt.height,0,Tt,Xt,Mt.data)}else if(w.isDataArrayTexture)if(z){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,Nt,ht.width,ht.height,ht.depth),yt)if(w.layerUpdates.size>0){let dt=Ec(ht.width,ht.height,w.format,w.type);for(let ot of w.layerUpdates){let Vt=ht.data.subarray(ot*dt/ht.data.BYTES_PER_ELEMENT,(ot+1)*dt/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,ht.width,ht.height,1,Tt,Xt,Vt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Tt,Xt,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Nt,ht.width,ht.height,ht.depth,0,Tt,Xt,ht.data);else if(w.isData3DTexture)z?(mt&&e.texStorage3D(i.TEXTURE_3D,Ft,Nt,ht.width,ht.height,ht.depth),yt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Tt,Xt,ht.data)):e.texImage3D(i.TEXTURE_3D,0,Nt,ht.width,ht.height,ht.depth,0,Tt,Xt,ht.data);else if(w.isFramebufferTexture){if(mt)if(z)e.texStorage2D(i.TEXTURE_2D,Ft,Nt,ht.width,ht.height);else{let dt=ht.width,ot=ht.height;for(let Vt=0;Vt<Ft;Vt++)e.texImage2D(i.TEXTURE_2D,Vt,Nt,dt,ot,0,Tt,Xt,null),dt>>=1,ot>>=1}}else if(re.length>0){if(z&&mt){let dt=oe(re[0]);e.texStorage2D(i.TEXTURE_2D,Ft,Nt,dt.width,dt.height)}for(let dt=0,ot=re.length;dt<ot;dt++)Mt=re[dt],z?yt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Tt,Xt,Mt):e.texImage2D(i.TEXTURE_2D,dt,Nt,Tt,Xt,Mt);w.generateMipmaps=!1}else if(z){if(mt){let dt=oe(ht);e.texStorage2D(i.TEXTURE_2D,Ft,Nt,dt.width,dt.height)}yt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,Xt,ht)}else e.texImage2D(i.TEXTURE_2D,0,Nt,Tt,Xt,ht);y(w)&&g(it),zt.__version=et.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function lt(I,w,q){if(w.image.length!==6)return;let it=qt(I,w),at=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+q);let et=r.get(at);if(at.version!==et.__version||it===!0){e.activeTexture(i.TEXTURE0+q);let zt=xe.getPrimaries(xe.workingColorSpace),_t=w.colorSpace===vi?null:xe.getPrimaries(w.colorSpace),wt=w.colorSpace===vi||zt===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let bt=w.isCompressedTexture||w.image[0].isCompressedTexture,ht=w.image[0]&&w.image[0].isDataTexture,Tt=[];for(let ot=0;ot<6;ot++)!bt&&!ht?Tt[ot]=T(w.image[ot],!0,s.maxCubemapSize):Tt[ot]=ht?w.image[ot].image:w.image[ot],Tt[ot]=Yt(w,Tt[ot]);let Xt=Tt[0],Nt=a.convert(w.format,w.colorSpace),Mt=a.convert(w.type),re=A(w.internalFormat,Nt,Mt,w.colorSpace),z=w.isVideoTexture!==!0,mt=et.__version===void 0||it===!0,yt=at.dataReady,Ft=F(w,Xt);kt(i.TEXTURE_CUBE_MAP,w);let dt;if(bt){z&&mt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,re,Xt.width,Xt.height);for(let ot=0;ot<6;ot++){dt=Tt[ot].mipmaps;for(let Vt=0;Vt<dt.length;Vt++){let ie=dt[Vt];w.format!==En?Nt!==null?z?yt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt,0,0,ie.width,ie.height,Nt,ie.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt,re,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt,0,0,ie.width,ie.height,Nt,Mt,ie.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt,re,ie.width,ie.height,0,Nt,Mt,ie.data)}}}else{if(dt=w.mipmaps,z&&mt){dt.length>0&&Ft++;let ot=oe(Tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,re,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(ht){z?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Tt[ot].width,Tt[ot].height,Nt,Mt,Tt[ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,re,Tt[ot].width,Tt[ot].height,0,Nt,Mt,Tt[ot].data);for(let Vt=0;Vt<dt.length;Vt++){let Me=dt[Vt].image[ot].image;z?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt+1,0,0,Me.width,Me.height,Nt,Mt,Me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt+1,re,Me.width,Me.height,0,Nt,Mt,Me.data)}}else{z?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Nt,Mt,Tt[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,re,Nt,Mt,Tt[ot]);for(let Vt=0;Vt<dt.length;Vt++){let ie=dt[Vt];z?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt+1,0,0,Nt,Mt,ie.image[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt+1,re,Nt,Mt,ie.image[ot])}}}y(w)&&g(i.TEXTURE_CUBE_MAP),et.__version=at.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function Rt(I,w,q,it,at,et){let zt=a.convert(q.format,q.colorSpace),_t=a.convert(q.type),wt=A(q.internalFormat,zt,_t,q.colorSpace),bt=r.get(w),ht=r.get(q);if(ht.__renderTarget=w,!bt.__hasExternalTextures){let Tt=Math.max(1,w.width>>et),Xt=Math.max(1,w.height>>et);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,et,wt,Tt,Xt,w.depth,0,zt,_t,null):e.texImage2D(at,et,wt,Tt,Xt,0,zt,_t,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),gt(w)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,at,ht.__webglTexture,0,xt(w)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,at,ht.__webglTexture,et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function $t(I,w,q){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){let it=w.depthTexture,at=it&&it.isDepthTexture?it.type:null,et=S(w.stencilBuffer,at),zt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=xt(w);gt(w)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t,et,w.width,w.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t,et,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,et,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,zt,i.RENDERBUFFER,I)}else{let it=w.textures;for(let at=0;at<it.length;at++){let et=it[at],zt=a.convert(et.format,et.colorSpace),_t=a.convert(et.type),wt=A(et.internalFormat,zt,_t,et.colorSpace),bt=xt(w);q&&gt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,wt,w.width,w.height):gt(w)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt,wt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,wt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Bt(I,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let it=r.get(w.depthTexture);it.__renderTarget=w,(!it.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),rt(w.depthTexture,0);let at=it.__webglTexture,et=xt(w);if(w.depthTexture.format===Wr)gt(w)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0);else if(w.depthTexture.format===ts)gt(w)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function ee(I){let w=r.get(I),q=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let it=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),it){let at=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,it.removeEventListener("dispose",at)};it.addEventListener("dispose",at),w.__depthDisposeCallback=at}w.__boundDepthTexture=it}if(I.depthTexture&&!w.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let it=I.texture.mipmaps;it&&it.length>0?Bt(w.__webglFramebuffer[0],I):Bt(w.__webglFramebuffer,I)}else if(q){w.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[it]),w.__webglDepthbuffer[it]===void 0)w.__webglDepthbuffer[it]=i.createRenderbuffer(),$t(w.__webglDepthbuffer[it],I,!1);else{let at=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=w.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,et)}}else{let it=I.texture.mipmaps;if(it&&it.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),$t(w.__webglDepthbuffer,I,!1);else{let at=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,et)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Be(I,w,q){let it=r.get(I);w!==void 0&&Rt(it.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&ee(I)}function N(I){let w=I.texture,q=r.get(I),it=r.get(w);I.addEventListener("dispose",U);let at=I.textures,et=I.isWebGLCubeRenderTarget===!0,zt=at.length>1;if(zt||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=w.version,u.memory.textures++),et){q.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(w.mipmaps&&w.mipmaps.length>0){q.__webglFramebuffer[_t]=[];for(let wt=0;wt<w.mipmaps.length;wt++)q.__webglFramebuffer[_t][wt]=i.createFramebuffer()}else q.__webglFramebuffer[_t]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){q.__webglFramebuffer=[];for(let _t=0;_t<w.mipmaps.length;_t++)q.__webglFramebuffer[_t]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(zt)for(let _t=0,wt=at.length;_t<wt;_t++){let bt=r.get(at[_t]);bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture(),u.memory.textures++)}if(I.samples>0&&gt(I)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let _t=0;_t<at.length;_t++){let wt=at[_t];q.__webglColorRenderbuffer[_t]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[_t]);let bt=a.convert(wt.format,wt.colorSpace),ht=a.convert(wt.type),Tt=A(wt.internalFormat,bt,ht,wt.colorSpace,I.isXRRenderTarget===!0),Xt=xt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt,Tt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,q.__webglColorRenderbuffer[_t])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),$t(q.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(et){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),kt(i.TEXTURE_CUBE_MAP,w);for(let _t=0;_t<6;_t++)if(w.mipmaps&&w.mipmaps.length>0)for(let wt=0;wt<w.mipmaps.length;wt++)Rt(q.__webglFramebuffer[_t][wt],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,wt);else Rt(q.__webglFramebuffer[_t],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);y(w)&&g(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(zt){for(let _t=0,wt=at.length;_t<wt;_t++){let bt=at[_t],ht=r.get(bt),Tt=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Tt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Tt,ht.__webglTexture),kt(Tt,bt),Rt(q.__webglFramebuffer,I,bt,i.COLOR_ATTACHMENT0+_t,Tt,0),y(bt)&&g(Tt)}e.unbindTexture()}else{let _t=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(_t=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,it.__webglTexture),kt(_t,w),w.mipmaps&&w.mipmaps.length>0)for(let wt=0;wt<w.mipmaps.length;wt++)Rt(q.__webglFramebuffer[wt],I,w,i.COLOR_ATTACHMENT0,_t,wt);else Rt(q.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,_t,0);y(w)&&g(_t),e.unbindTexture()}I.depthBuffer&&ee(I)}function ye(I){let w=I.textures;for(let q=0,it=w.length;q<it;q++){let at=w[q];if(y(at)){let et=R(I),zt=r.get(at).__webglTexture;e.bindTexture(et,zt),g(et),e.unbindTexture()}}}let Kt=[],J=[];function nt(I){if(I.samples>0){if(gt(I)===!1){let w=I.textures,q=I.width,it=I.height,at=i.COLOR_BUFFER_BIT,et=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,zt=r.get(I),_t=w.length>1;if(_t)for(let bt=0;bt<w.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer);let wt=I.texture.mipmaps;wt&&wt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let bt=0;bt<w.length;bt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),_t){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,zt.__webglColorRenderbuffer[bt]);let ht=r.get(w[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ht,0)}i.blitFramebuffer(0,0,q,it,0,0,q,it,at,i.NEAREST),d===!0&&(Kt.length=0,J.length=0,Kt.push(i.COLOR_ATTACHMENT0+bt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Kt.push(et),J.push(et),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,J)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Kt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_t)for(let bt=0;bt<w.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,zt.__webglColorRenderbuffer[bt]);let ht=r.get(w[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,ht,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&d){let w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function xt(I){return Math.min(s.maxSamples,I.samples)}function gt(I){let w=r.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Dt(I){let w=u.render.frame;p.get(I)!==w&&(p.set(I,w),I.update())}function Yt(I,w){let q=I.colorSpace,it=I.format,at=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||q!==ir&&q!==vi&&(xe.getTransfer(q)===Se?(it!==En||at!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),w}function oe(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(f.width=I.naturalWidth||I.width,f.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(f.width=I.displayWidth,f.height=I.displayHeight):(f.width=I.width,f.height=I.height),f}this.allocateTextureUnit=Q,this.resetTextureUnits=G,this.setTexture2D=rt,this.setTexture2DArray=X,this.setTexture3D=ft,this.setTextureCube=V,this.rebindTextures=Be,this.setupRenderTarget=N,this.updateRenderTargetMipmap=ye,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=gt}function oy(i,t){function e(r,s=vi){let a,u=xe.getTransfer(s);if(r===Vn)return i.UNSIGNED_BYTE;if(r===Ja)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Ka)return i.UNSIGNED_SHORT_5_5_5_1;if(r===dc)return i.UNSIGNED_INT_5_9_9_9_REV;if(r===pc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(r===fc)return i.BYTE;if(r===hc)return i.SHORT;if(r===$r)return i.UNSIGNED_SHORT;if(r===Ya)return i.INT;if(r===Vi)return i.UNSIGNED_INT;if(r===Hn)return i.FLOAT;if(r===jr)return i.HALF_FLOAT;if(r===mc)return i.ALPHA;if(r===gc)return i.RGB;if(r===En)return i.RGBA;if(r===Wr)return i.DEPTH_COMPONENT;if(r===ts)return i.DEPTH_STENCIL;if(r===$a)return i.RED;if(r===ja)return i.RED_INTEGER;if(r===xc)return i.RG;if(r===Qa)return i.RG_INTEGER;if(r===tl)return i.RGBA_INTEGER;if(r===so||r===oo||r===ao||r===lo)if(u===Se)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===so)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===oo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ao)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===lo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===so)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===oo)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ao)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===lo)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===el||r===nl||r===il||r===rl)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===el)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===nl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===il)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===rl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===sl||r===ol||r===al)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===sl||r===ol)return u===Se?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===al)return u===Se?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===ll||r===ul||r===cl||r===fl||r===hl||r===dl||r===pl||r===ml||r===gl||r===xl||r===_l||r===vl||r===yl||r===Ml)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===ll)return u===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===ul)return u===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===cl)return u===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===fl)return u===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===hl)return u===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===dl)return u===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===pl)return u===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===ml)return u===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===gl)return u===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===xl)return u===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===_l)return u===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===vl)return u===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===yl)return u===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ml)return u===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Sl||r===wl||r===bl)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Sl)return u===Se?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===wl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===bl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Tl||r===Al||r===El||r===Cl)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Tl)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Al)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===El)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Cl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Qr?i.UNSIGNED_INT_24_8:i[r]!==void 0?i[r]:null}return{convert:e}}var ay=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ly=`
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

}`,zc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let r=new Ys(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,r=new gn({vertexShader:ay,fragmentShader:ly,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ue(new Ni(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vc=class extends mi{constructor(t,e){super();let r=this,s=null,a=1,u=null,c="local-floor",d=1,f=null,p=null,x=null,m=null,v=null,M=null,T=typeof XRWebGLBinding<"u",y=new zc,g={},R=e.getContextAttributes(),A=null,S=null,F=[],D=[],U=new he,k=null,C=new tn;C.viewport=new Re;let E=new tn;E.viewport=new Re;let O=[C,E],G=new Ba,Q=null,tt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let lt=F[st];return lt===void 0&&(lt=new Jr,F[st]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(st){let lt=F[st];return lt===void 0&&(lt=new Jr,F[st]=lt),lt.getGripSpace()},this.getHand=function(st){let lt=F[st];return lt===void 0&&(lt=new Jr,F[st]=lt),lt.getHandSpace()};function rt(st){let lt=D.indexOf(st.inputSource);if(lt===-1)return;let Rt=F[lt];Rt!==void 0&&(Rt.update(st.inputSource,st.frame,f||u),Rt.dispatchEvent({type:st.type,data:st.inputSource}))}function X(){s.removeEventListener("select",rt),s.removeEventListener("selectstart",rt),s.removeEventListener("selectend",rt),s.removeEventListener("squeeze",rt),s.removeEventListener("squeezestart",rt),s.removeEventListener("squeezeend",rt),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",ft);for(let st=0;st<F.length;st++){let lt=D[st];lt!==null&&(D[st]=null,F[st].disconnect(lt))}Q=null,tt=null,y.reset();for(let st in g)delete g[st];t.setRenderTarget(A),v=null,m=null,x=null,s=null,S=null,se.stop(),r.isPresenting=!1,t.setPixelRatio(k),t.setSize(U.width,U.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){a=st,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){c=st,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||u},this.setReferenceSpace=function(st){f=st},this.getBaseLayer=function(){return m!==null?m:v},this.getBinding=function(){return x===null&&T&&(x=new XRWebGLBinding(s,e)),x},this.getFrame=function(){return M},this.getSession=function(){return s},this.setSession=async function(st){if(s=st,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",rt),s.addEventListener("selectstart",rt),s.addEventListener("selectend",rt),s.addEventListener("squeeze",rt),s.addEventListener("squeezestart",rt),s.addEventListener("squeezeend",rt),s.addEventListener("end",X),s.addEventListener("inputsourceschange",ft),R.xrCompatible!==!0&&await e.makeXRCompatible(),k=t.getPixelRatio(),t.getSize(U),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,$t=null,Bt=null;R.depth&&(Bt=R.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=R.stencil?ts:Wr,$t=R.stencil?Qr:Vi);let ee={colorFormat:e.RGBA8,depthFormat:Bt,scaleFactor:a};x=this.getBinding(),m=x.createProjectionLayer(ee),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),S=new Yn(m.textureWidth,m.textureHeight,{format:En,type:Vn,depthTexture:new Zs(m.textureWidth,m.textureHeight,$t,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:R.stencil,colorSpace:t.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{let Rt={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:a};v=new XRWebGLLayer(s,e,Rt),s.updateRenderState({baseLayer:v}),t.setPixelRatio(1),t.setSize(v.framebufferWidth,v.framebufferHeight,!1),S=new Yn(v.framebufferWidth,v.framebufferHeight,{format:En,type:Vn,colorSpace:t.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(d),f=null,u=await s.requestReferenceSpace(c),se.setContext(s),se.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function ft(st){for(let lt=0;lt<st.removed.length;lt++){let Rt=st.removed[lt],$t=D.indexOf(Rt);$t>=0&&(D[$t]=null,F[$t].disconnect(Rt))}for(let lt=0;lt<st.added.length;lt++){let Rt=st.added[lt],$t=D.indexOf(Rt);if($t===-1){for(let ee=0;ee<F.length;ee++)if(ee>=D.length){D.push(Rt),$t=ee;break}else if(D[ee]===null){D[ee]=Rt,$t=ee;break}if($t===-1)break}let Bt=F[$t];Bt&&Bt.connect(Rt)}}let V=new Y,ct=new Y;function vt(st,lt,Rt){V.setFromMatrixPosition(lt.matrixWorld),ct.setFromMatrixPosition(Rt.matrixWorld);let $t=V.distanceTo(ct),Bt=lt.projectionMatrix.elements,ee=Rt.projectionMatrix.elements,Be=Bt[14]/(Bt[10]-1),N=Bt[14]/(Bt[10]+1),ye=(Bt[9]+1)/Bt[5],Kt=(Bt[9]-1)/Bt[5],J=(Bt[8]-1)/Bt[0],nt=(ee[8]+1)/ee[0],xt=Be*J,gt=Be*nt,Dt=$t/(-J+nt),Yt=Dt*-J;if(lt.matrixWorld.decompose(st.position,st.quaternion,st.scale),st.translateX(Yt),st.translateZ(Dt),st.matrixWorld.compose(st.position,st.quaternion,st.scale),st.matrixWorldInverse.copy(st.matrixWorld).invert(),Bt[10]===-1)st.projectionMatrix.copy(lt.projectionMatrix),st.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{let oe=Be+Dt,I=N+Dt,w=xt-Yt,q=gt+($t-Yt),it=ye*N/I*oe,at=Kt*N/I*oe;st.projectionMatrix.makePerspective(w,q,it,at,oe,I),st.projectionMatrixInverse.copy(st.projectionMatrix).invert()}}function Et(st,lt){lt===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(lt.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(s===null)return;let lt=st.near,Rt=st.far;y.texture!==null&&(y.depthNear>0&&(lt=y.depthNear),y.depthFar>0&&(Rt=y.depthFar)),G.near=E.near=C.near=lt,G.far=E.far=C.far=Rt,(Q!==G.near||tt!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),Q=G.near,tt=G.far),G.layers.mask=st.layers.mask|6,C.layers.mask=G.layers.mask&3,E.layers.mask=G.layers.mask&5;let $t=st.parent,Bt=G.cameras;Et(G,$t);for(let ee=0;ee<Bt.length;ee++)Et(Bt[ee],$t);Bt.length===2?vt(G,C,E):G.projectionMatrix.copy(C.projectionMatrix),kt(st,G,$t)};function kt(st,lt,Rt){Rt===null?st.matrix.copy(lt.matrixWorld):(st.matrix.copy(Rt.matrixWorld),st.matrix.invert(),st.matrix.multiply(lt.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(lt.projectionMatrix),st.projectionMatrixInverse.copy(lt.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=qr*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(m===null&&v===null))return d},this.setFoveation=function(st){d=st,m!==null&&(m.fixedFoveation=st),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=st)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(G)},this.getCameraTexture=function(st){return g[st]};let qt=null;function It(st,lt){if(p=lt.getViewerPose(f||u),M=lt,p!==null){let Rt=p.views;v!==null&&(t.setRenderTargetFramebuffer(S,v.framebuffer),t.setRenderTarget(S));let $t=!1;Rt.length!==G.cameras.length&&(G.cameras.length=0,$t=!0);for(let N=0;N<Rt.length;N++){let ye=Rt[N],Kt=null;if(v!==null)Kt=v.getViewport(ye);else{let nt=x.getViewSubImage(m,ye);Kt=nt.viewport,N===0&&(t.setRenderTargetTextures(S,nt.colorTexture,nt.depthStencilTexture),t.setRenderTarget(S))}let J=O[N];J===void 0&&(J=new tn,J.layers.enable(N),J.viewport=new Re,O[N]=J),J.matrix.fromArray(ye.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(ye.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),N===0&&(G.matrix.copy(J.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),$t===!0&&G.cameras.push(J)}let Bt=s.enabledFeatures;if(Bt&&Bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&T){x=r.getBinding();let N=x.getDepthInformation(Rt[0]);N&&N.isValid&&N.texture&&y.init(N,s.renderState)}if(Bt&&Bt.includes("camera-access")&&T){t.state.unbindTexture(),x=r.getBinding();for(let N=0;N<Rt.length;N++){let ye=Rt[N].camera;if(ye){let Kt=g[ye];Kt||(Kt=new Ys,g[ye]=Kt);let J=x.getCameraImage(ye);Kt.sourceTexture=J}}}}for(let Rt=0;Rt<F.length;Rt++){let $t=D[Rt],Bt=F[Rt];$t!==null&&Bt!==void 0&&Bt.update($t,lt,f||u)}qt&&qt(st,lt),lt.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:lt}),M=null}let se=new Kd;se.setAnimationLoop(It),this.setAnimationLoop=function(st){qt=st},this.dispose=function(){}}},cr=new zn,uy=new be;function cy(i,t){function e(y,g){y.matrixAutoUpdate===!0&&y.updateMatrix(),g.value.copy(y.matrix)}function r(y,g){g.color.getRGB(y.fogColor.value,bc(i)),g.isFog?(y.fogNear.value=g.near,y.fogFar.value=g.far):g.isFogExp2&&(y.fogDensity.value=g.density)}function s(y,g,R,A,S){g.isMeshBasicMaterial||g.isMeshLambertMaterial?a(y,g):g.isMeshToonMaterial?(a(y,g),x(y,g)):g.isMeshPhongMaterial?(a(y,g),p(y,g)):g.isMeshStandardMaterial?(a(y,g),m(y,g),g.isMeshPhysicalMaterial&&v(y,g,S)):g.isMeshMatcapMaterial?(a(y,g),M(y,g)):g.isMeshDepthMaterial?a(y,g):g.isMeshDistanceMaterial?(a(y,g),T(y,g)):g.isMeshNormalMaterial?a(y,g):g.isLineBasicMaterial?(u(y,g),g.isLineDashedMaterial&&c(y,g)):g.isPointsMaterial?d(y,g,R,A):g.isSpriteMaterial?f(y,g):g.isShadowMaterial?(y.color.value.copy(g.color),y.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function a(y,g){y.opacity.value=g.opacity,g.color&&y.diffuse.value.copy(g.color),g.emissive&&y.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(y.map.value=g.map,e(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,e(g.alphaMap,y.alphaMapTransform)),g.bumpMap&&(y.bumpMap.value=g.bumpMap,e(g.bumpMap,y.bumpMapTransform),y.bumpScale.value=g.bumpScale,g.side===Ke&&(y.bumpScale.value*=-1)),g.normalMap&&(y.normalMap.value=g.normalMap,e(g.normalMap,y.normalMapTransform),y.normalScale.value.copy(g.normalScale),g.side===Ke&&y.normalScale.value.negate()),g.displacementMap&&(y.displacementMap.value=g.displacementMap,e(g.displacementMap,y.displacementMapTransform),y.displacementScale.value=g.displacementScale,y.displacementBias.value=g.displacementBias),g.emissiveMap&&(y.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,y.emissiveMapTransform)),g.specularMap&&(y.specularMap.value=g.specularMap,e(g.specularMap,y.specularMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest);let R=t.get(g),A=R.envMap,S=R.envMapRotation;A&&(y.envMap.value=A,cr.copy(S),cr.x*=-1,cr.y*=-1,cr.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(cr.y*=-1,cr.z*=-1),y.envMapRotation.value.setFromMatrix4(uy.makeRotationFromEuler(cr)),y.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=g.reflectivity,y.ior.value=g.ior,y.refractionRatio.value=g.refractionRatio),g.lightMap&&(y.lightMap.value=g.lightMap,y.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,y.lightMapTransform)),g.aoMap&&(y.aoMap.value=g.aoMap,y.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,y.aoMapTransform))}function u(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,g.map&&(y.map.value=g.map,e(g.map,y.mapTransform))}function c(y,g){y.dashSize.value=g.dashSize,y.totalSize.value=g.dashSize+g.gapSize,y.scale.value=g.scale}function d(y,g,R,A){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.size.value=g.size*R,y.scale.value=A*.5,g.map&&(y.map.value=g.map,e(g.map,y.uvTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,e(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function f(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.rotation.value=g.rotation,g.map&&(y.map.value=g.map,e(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,e(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function p(y,g){y.specular.value.copy(g.specular),y.shininess.value=Math.max(g.shininess,1e-4)}function x(y,g){g.gradientMap&&(y.gradientMap.value=g.gradientMap)}function m(y,g){y.metalness.value=g.metalness,g.metalnessMap&&(y.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,y.metalnessMapTransform)),y.roughness.value=g.roughness,g.roughnessMap&&(y.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,y.roughnessMapTransform)),g.envMap&&(y.envMapIntensity.value=g.envMapIntensity)}function v(y,g,R){y.ior.value=g.ior,g.sheen>0&&(y.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),y.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(y.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,y.sheenColorMapTransform)),g.sheenRoughnessMap&&(y.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,y.sheenRoughnessMapTransform))),g.clearcoat>0&&(y.clearcoat.value=g.clearcoat,y.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(y.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,y.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(y.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ke&&y.clearcoatNormalScale.value.negate())),g.dispersion>0&&(y.dispersion.value=g.dispersion),g.iridescence>0&&(y.iridescence.value=g.iridescence,y.iridescenceIOR.value=g.iridescenceIOR,y.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(y.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,y.iridescenceMapTransform)),g.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),g.transmission>0&&(y.transmission.value=g.transmission,y.transmissionSamplerMap.value=R.texture,y.transmissionSamplerSize.value.set(R.width,R.height),g.transmissionMap&&(y.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,y.transmissionMapTransform)),y.thickness.value=g.thickness,g.thicknessMap&&(y.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=g.attenuationDistance,y.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(y.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(y.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=g.specularIntensity,y.specularColor.value.copy(g.specularColor),g.specularColorMap&&(y.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,y.specularColorMapTransform)),g.specularIntensityMap&&(y.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,y.specularIntensityMapTransform))}function M(y,g){g.matcap&&(y.matcap.value=g.matcap)}function T(y,g){let R=t.get(g).light;y.referencePosition.value.setFromMatrixPosition(R.matrixWorld),y.nearDistance.value=R.shadow.camera.near,y.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:s}}function fy(i,t,e,r){let s={},a={},u=[],c=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function d(R,A){let S=A.program;r.uniformBlockBinding(R,S)}function f(R,A){let S=s[R.id];S===void 0&&(M(R),S=p(R),s[R.id]=S,R.addEventListener("dispose",y));let F=A.program;r.updateUBOMapping(R,F);let D=t.render.frame;a[R.id]!==D&&(m(R),a[R.id]=D)}function p(R){let A=x();R.__bindingPointIndex=A;let S=i.createBuffer(),F=R.__size,D=R.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,F,D),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,S),S}function x(){for(let R=0;R<c;R++)if(u.indexOf(R)===-1)return u.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(R){let A=s[R.id],S=R.uniforms,F=R.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let D=0,U=S.length;D<U;D++){let k=Array.isArray(S[D])?S[D]:[S[D]];for(let C=0,E=k.length;C<E;C++){let O=k[C];if(v(O,D,C,F)===!0){let G=O.__offset,Q=Array.isArray(O.value)?O.value:[O.value],tt=0;for(let rt=0;rt<Q.length;rt++){let X=Q[rt],ft=T(X);typeof X=="number"||typeof X=="boolean"?(O.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,G+tt,O.__data)):X.isMatrix3?(O.__data[0]=X.elements[0],O.__data[1]=X.elements[1],O.__data[2]=X.elements[2],O.__data[3]=0,O.__data[4]=X.elements[3],O.__data[5]=X.elements[4],O.__data[6]=X.elements[5],O.__data[7]=0,O.__data[8]=X.elements[6],O.__data[9]=X.elements[7],O.__data[10]=X.elements[8],O.__data[11]=0):(X.toArray(O.__data,tt),tt+=ft.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,O.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function v(R,A,S,F){let D=R.value,U=A+"_"+S;if(F[U]===void 0)return typeof D=="number"||typeof D=="boolean"?F[U]=D:F[U]=D.clone(),!0;{let k=F[U];if(typeof D=="number"||typeof D=="boolean"){if(k!==D)return F[U]=D,!0}else if(k.equals(D)===!1)return k.copy(D),!0}return!1}function M(R){let A=R.uniforms,S=0,F=16;for(let U=0,k=A.length;U<k;U++){let C=Array.isArray(A[U])?A[U]:[A[U]];for(let E=0,O=C.length;E<O;E++){let G=C[E],Q=Array.isArray(G.value)?G.value:[G.value];for(let tt=0,rt=Q.length;tt<rt;tt++){let X=Q[tt],ft=T(X),V=S%F,ct=V%ft.boundary,vt=V+ct;S+=ct,vt!==0&&F-vt<ft.storage&&(S+=F-vt),G.__data=new Float32Array(ft.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=S,S+=ft.storage}}}let D=S%F;return D>0&&(S+=F-D),R.__size=S,R.__cache={},this}function T(R){let A={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(A.boundary=4,A.storage=4):R.isVector2?(A.boundary=8,A.storage=8):R.isVector3||R.isColor?(A.boundary=16,A.storage=12):R.isVector4?(A.boundary=16,A.storage=16):R.isMatrix3?(A.boundary=48,A.storage=48):R.isMatrix4?(A.boundary=64,A.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),A}function y(R){let A=R.target;A.removeEventListener("dispose",y);let S=u.indexOf(A.__bindingPointIndex);u.splice(S,1),i.deleteBuffer(s[A.id]),delete s[A.id],delete a[A.id]}function g(){for(let R in s)i.deleteBuffer(s[R]);u=[],s={},a={}}return{bind:d,update:f,dispose:g}}var Dl=class{constructor(t={}){let{canvas:e=Sd(),context:r=null,depth:s=!0,stencil:a=!1,alpha:u=!1,antialias:c=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:f=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:x=!1,reversedDepthBuffer:m=!1}=t;this.isWebGLRenderer=!0;let v;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=r.getContextAttributes().alpha}else v=u;let M=new Uint32Array(4),T=new Int32Array(4),y=null,g=null,R=[],A=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,F=!1;this._outputColorSpace=an;let D=0,U=0,k=null,C=-1,E=null,O=new Re,G=new Re,Q=null,tt=new ue(0),rt=0,X=e.width,ft=e.height,V=1,ct=null,vt=null,Et=new Re(0,0,X,ft),kt=new Re(0,0,X,ft),qt=!1,It=new Kr,se=!1,st=!1,lt=new be,Rt=new Y,$t=new Re,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function Be(){return k===null?V:1}let N=r;function ye(P,H){return e.getContext(P,H)}try{let P={alpha:!0,depth:s,stencil:a,antialias:c,premultipliedAlpha:d,preserveDrawingBuffer:f,powerPreference:p,failIfMajorPerformanceCaveat:x};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",yt,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",dt,!1),N===null){let H="webgl2";if(N=ye(H,P),N===null)throw ye(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Kt,J,nt,xt,gt,Dt,Yt,oe,I,w,q,it,at,et,zt,_t,wt,bt,ht,Tt,Xt,Nt,Mt,re;function z(){Kt=new P0(N),Kt.init(),Nt=new oy(N,Kt),J=new S0(N,Kt,t,Nt),nt=new ry(N,Kt),J.reversedDepthBuffer&&m&&nt.buffers.depth.setReversed(!0),xt=new I0(N),gt=new qv,Dt=new sy(N,Kt,nt,gt,J,Nt,xt),Yt=new b0(S),oe=new C0(S),I=new Og(N),Mt=new y0(N,I),w=new R0(N,I,xt,Mt),q=new F0(N,w,I,xt),ht=new D0(N,J,Dt),_t=new w0(gt),it=new Wv(S,Yt,oe,Kt,J,Mt,_t),at=new cy(S,gt),et=new Zv,zt=new Qv(Kt),bt=new v0(S,Yt,oe,nt,q,v,d),wt=new ny(S,q,J),re=new fy(N,xt,J,nt),Tt=new M0(N,Kt,xt),Xt=new L0(N,Kt,xt),xt.programs=it.programs,S.capabilities=J,S.extensions=Kt,S.properties=gt,S.renderLists=et,S.shadowMap=wt,S.state=nt,S.info=xt}z();let mt=new Vc(S,N);this.xr=mt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let P=Kt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Kt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(P){P!==void 0&&(V=P,this.setSize(X,ft,!1))},this.getSize=function(P){return P.set(X,ft)},this.setSize=function(P,H,$=!0){if(mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=P,ft=H,e.width=Math.floor(P*V),e.height=Math.floor(H*V),$===!0&&(e.style.width=P+"px",e.style.height=H+"px"),this.setViewport(0,0,P,H)},this.getDrawingBufferSize=function(P){return P.set(X*V,ft*V).floor()},this.setDrawingBufferSize=function(P,H,$){X=P,ft=H,V=$,e.width=Math.floor(P*$),e.height=Math.floor(H*$),this.setViewport(0,0,P,H)},this.getCurrentViewport=function(P){return P.copy(O)},this.getViewport=function(P){return P.copy(Et)},this.setViewport=function(P,H,$,j){P.isVector4?Et.set(P.x,P.y,P.z,P.w):Et.set(P,H,$,j),nt.viewport(O.copy(Et).multiplyScalar(V).round())},this.getScissor=function(P){return P.copy(kt)},this.setScissor=function(P,H,$,j){P.isVector4?kt.set(P.x,P.y,P.z,P.w):kt.set(P,H,$,j),nt.scissor(G.copy(kt).multiplyScalar(V).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(P){nt.setScissorTest(qt=P)},this.setOpaqueSort=function(P){ct=P},this.setTransparentSort=function(P){vt=P},this.getClearColor=function(P){return P.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(P=!0,H=!0,$=!0){let j=0;if(P){let W=!1;if(k!==null){let pt=k.texture.format;W=pt===tl||pt===Qa||pt===ja}if(W){let pt=k.texture.type,At=pt===Vn||pt===Vi||pt===$r||pt===Qr||pt===Ja||pt===Ka,Ut=bt.getClearColor(),Ct=bt.getClearAlpha(),jt=Ut.r,te=Ut.g,Gt=Ut.b;At?(M[0]=jt,M[1]=te,M[2]=Gt,M[3]=Ct,N.clearBufferuiv(N.COLOR,0,M)):(T[0]=jt,T[1]=te,T[2]=Gt,T[3]=Ct,N.clearBufferiv(N.COLOR,0,T))}else j|=N.COLOR_BUFFER_BIT}H&&(j|=N.DEPTH_BUFFER_BIT),$&&(j|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",yt,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),bt.dispose(),et.dispose(),zt.dispose(),gt.dispose(),Yt.dispose(),oe.dispose(),q.dispose(),Mt.dispose(),re.dispose(),it.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",Mn),mt.removeEventListener("sessionend",Lo),Ge.stop()};function yt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function Ft(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;let P=xt.autoReset,H=wt.enabled,$=wt.autoUpdate,j=wt.needsUpdate,W=wt.type;z(),xt.autoReset=P,wt.enabled=H,wt.autoUpdate=$,wt.needsUpdate=j,wt.type=W}function dt(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ot(P){let H=P.target;H.removeEventListener("dispose",ot),Vt(H)}function Vt(P){ie(P),gt.remove(P)}function ie(P){let H=gt.get(P).programs;H!==void 0&&(H.forEach(function($){it.releaseProgram($)}),P.isShaderMaterial&&it.releaseShaderCache(P))}this.renderBufferDirect=function(P,H,$,j,W,pt){H===null&&(H=Bt);let At=W.isMesh&&W.matrixWorld.determinant()<0,Ut=Io(P,H,$,j,W);nt.setMaterial(j,At);let Ct=$.index,jt=1;if(j.wireframe===!0){if(Ct=w.getWireframeAttribute($),Ct===void 0)return;jt=2}let te=$.drawRange,Gt=$.attributes.position,Lt=te.start*jt,Qt=(te.start+te.count)*jt;pt!==null&&(Lt=Math.max(Lt,pt.start*jt),Qt=Math.min(Qt,(pt.start+pt.count)*jt)),Ct!==null?(Lt=Math.max(Lt,0),Qt=Math.min(Qt,Ct.count)):Gt!=null&&(Lt=Math.max(Lt,0),Qt=Math.min(Qt,Gt.count));let Te=Qt-Lt;if(Te<0||Te===1/0)return;Mt.setup(W,j,Ut,$,Ct);let ve,pe=Tt;if(Ct!==null&&(ve=I.get(Ct),pe=Xt,pe.setIndex(ve)),W.isMesh)j.wireframe===!0?(nt.setLineWidth(j.wireframeLinewidth*Be()),pe.setMode(N.LINES)):pe.setMode(N.TRIANGLES);else if(W.isLine){let Zt=j.linewidth;Zt===void 0&&(Zt=1),nt.setLineWidth(Zt*Be()),W.isLineSegments?pe.setMode(N.LINES):W.isLineLoop?pe.setMode(N.LINE_LOOP):pe.setMode(N.LINE_STRIP)}else W.isPoints?pe.setMode(N.POINTS):W.isSprite&&pe.setMode(N.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Xr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pe.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(Kt.get("WEBGL_multi_draw"))pe.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Zt=W._multiDrawStarts,Ot=W._multiDrawCounts,Jt=W._multiDrawCount,Ye=Ct?I.get(Ct).bytesPerElement:1,Rn=gt.get(j).currentProgram.getUniforms();for(let Ae=0;Ae<Jt;Ae++)Rn.setValue(N,"_gl_DrawID",Ae),pe.render(Zt[Ae]/Ye,Ot[Ae])}else if(W.isInstancedMesh)pe.renderInstances(Lt,Te,W.count);else if($.isInstancedBufferGeometry){let Zt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ot=Math.min($.instanceCount,Zt);pe.renderInstances(Lt,Te,Ot)}else pe.render(Lt,Te)};function Me(P,H,$){P.transparent===!0&&P.side===An&&P.forceSinglePass===!1?(P.side=Ke,P.needsUpdate=!0,Si(P,H,$),P.side=pi,P.needsUpdate=!0,Si(P,H,$),P.side=An):Si(P,H,$)}this.compile=function(P,H,$=null){$===null&&($=P),g=zt.get($),g.init(H),A.push(g),$.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(g.pushLight(W),W.castShadow&&g.pushShadow(W))}),P!==$&&P.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(g.pushLight(W),W.castShadow&&g.pushShadow(W))}),g.setupLights();let j=new Set;return P.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let pt=W.material;if(pt)if(Array.isArray(pt))for(let At=0;At<pt.length;At++){let Ut=pt[At];Me(Ut,$,W),j.add(Ut)}else Me(pt,$,W),j.add(pt)}),g=A.pop(),j},this.compileAsync=function(P,H,$=null){let j=this.compile(P,H,$);return new Promise(W=>{function pt(){if(j.forEach(function(At){gt.get(At).currentProgram.isReady()&&j.delete(At)}),j.size===0){W(P);return}setTimeout(pt,10)}Kt.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let _e=null;function Pn(P){_e&&_e(P)}function Mn(){Ge.stop()}function Lo(){Ge.start()}let Ge=new Kd;Ge.setAnimationLoop(Pn),typeof self<"u"&&Ge.setContext(self),this.setAnimationLoop=function(P){_e=P,mt.setAnimationLoop(P),P===null?Ge.stop():Ge.start()},mt.addEventListener("sessionstart",Mn),mt.addEventListener("sessionend",Lo),this.render=function(P,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(H),H=mt.getCamera()),P.isScene===!0&&P.onBeforeRender(S,P,H,k),g=zt.get(P,A.length),g.init(H),A.push(g),lt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),It.setFromProjectionMatrix(lt,Nn,H.reversedDepth),st=this.localClippingEnabled,se=_t.init(this.clippingPlanes,st),y=et.get(P,R.length),y.init(),R.push(y),mt.enabled===!0&&mt.isPresenting===!0){let pt=S.xr.getDepthSensingMesh();pt!==null&&Ht(pt,H,-1/0,S.sortObjects)}Ht(P,H,0,S.sortObjects),y.finish(),S.sortObjects===!0&&y.sort(ct,vt),ee=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,ee&&bt.addToRenderList(y,P),this.info.render.frame++,se===!0&&_t.beginShadows();let $=g.state.shadowsArray;wt.render($,P,H),se===!0&&_t.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=y.opaque,W=y.transmissive;if(g.setupLights(),H.isArrayCamera){let pt=H.cameras;if(W.length>0)for(let At=0,Ut=pt.length;At<Ut;At++){let Ct=pt[At];ds(j,W,P,Ct)}ee&&bt.render(P);for(let At=0,Ut=pt.length;At<Ut;At++){let Ct=pt[At];hs(y,P,Ct,Ct.viewport)}}else W.length>0&&ds(j,W,P,H),ee&&bt.render(P),hs(y,P,H);k!==null&&U===0&&(Dt.updateMultisampleRenderTarget(k),Dt.updateRenderTargetMipmap(k)),P.isScene===!0&&P.onAfterRender(S,P,H),Mt.resetDefaultState(),C=-1,E=null,A.pop(),A.length>0?(g=A[A.length-1],se===!0&&_t.setGlobalState(S.clippingPlanes,g.state.camera)):g=null,R.pop(),R.length>0?y=R[R.length-1]:y=null};function Ht(P,H,$,j){if(P.visible===!1)return;if(P.layers.test(H.layers)){if(P.isGroup)$=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(H);else if(P.isLight)g.pushLight(P),P.castShadow&&g.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||It.intersectsSprite(P)){j&&$t.setFromMatrixPosition(P.matrixWorld).applyMatrix4(lt);let At=q.update(P),Ut=P.material;Ut.visible&&y.push(P,At,Ut,$,$t.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||It.intersectsObject(P))){let At=q.update(P),Ut=P.material;if(j&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),$t.copy(P.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),$t.copy(At.boundingSphere.center)),$t.applyMatrix4(P.matrixWorld).applyMatrix4(lt)),Array.isArray(Ut)){let Ct=At.groups;for(let jt=0,te=Ct.length;jt<te;jt++){let Gt=Ct[jt],Lt=Ut[Gt.materialIndex];Lt&&Lt.visible&&y.push(P,At,Lt,$,$t.z,Gt)}}else Ut.visible&&y.push(P,At,Ut,$,$t.z,null)}}let pt=P.children;for(let At=0,Ut=pt.length;At<Ut;At++)Ht(pt[At],H,$,j)}function hs(P,H,$,j){let W=P.opaque,pt=P.transmissive,At=P.transparent;g.setupLightsView($),se===!0&&_t.setGlobalState(S.clippingPlanes,$),j&&nt.viewport(O.copy(j)),W.length>0&&qi(W,H,$),pt.length>0&&qi(pt,H,$),At.length>0&&qi(At,H,$),nt.buffers.depth.setTest(!0),nt.buffers.depth.setMask(!0),nt.buffers.color.setMask(!0),nt.setPolygonOffset(!1)}function ds(P,H,$,j){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[j.id]===void 0&&(g.state.transmissionRenderTarget[j.id]=new Yn(1,1,{generateMipmaps:!0,type:Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float")?jr:Vn,minFilter:zi,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xe.workingColorSpace}));let pt=g.state.transmissionRenderTarget[j.id],At=j.viewport||O;pt.setSize(At.z*S.transmissionResolutionScale,At.w*S.transmissionResolutionScale);let Ut=S.getRenderTarget(),Ct=S.getActiveCubeFace(),jt=S.getActiveMipmapLevel();S.setRenderTarget(pt),S.getClearColor(tt),rt=S.getClearAlpha(),rt<1&&S.setClearColor(16777215,.5),S.clear(),ee&&bt.render($);let te=S.toneMapping;S.toneMapping=_i;let Gt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),g.setupLightsView(j),se===!0&&_t.setGlobalState(S.clippingPlanes,j),qi(P,$,j),Dt.updateMultisampleRenderTarget(pt),Dt.updateRenderTargetMipmap(pt),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let Qt=0,Te=H.length;Qt<Te;Qt++){let ve=H[Qt],pe=ve.object,Zt=ve.geometry,Ot=ve.material,Jt=ve.group;if(Ot.side===An&&pe.layers.test(j.layers)){let Ye=Ot.side;Ot.side=Ke,Ot.needsUpdate=!0,ps(pe,$,j,Zt,Ot,Jt),Ot.side=Ye,Ot.needsUpdate=!0,Lt=!0}}Lt===!0&&(Dt.updateMultisampleRenderTarget(pt),Dt.updateRenderTargetMipmap(pt))}S.setRenderTarget(Ut,Ct,jt),S.setClearColor(tt,rt),Gt!==void 0&&(j.viewport=Gt),S.toneMapping=te}function qi(P,H,$){let j=H.isScene===!0?H.overrideMaterial:null;for(let W=0,pt=P.length;W<pt;W++){let At=P[W],Ut=At.object,Ct=At.geometry,jt=At.group,te=At.material;te.allowOverride===!0&&j!==null&&(te=j),Ut.layers.test($.layers)&&ps(Ut,H,$,Ct,te,jt)}}function ps(P,H,$,j,W,pt){P.onBeforeRender(S,H,$,j,W,pt),P.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),W.onBeforeRender(S,H,$,j,P,pt),W.transparent===!0&&W.side===An&&W.forceSinglePass===!1?(W.side=Ke,W.needsUpdate=!0,S.renderBufferDirect($,H,j,W,P,pt),W.side=pi,W.needsUpdate=!0,S.renderBufferDirect($,H,j,W,P,pt),W.side=An):S.renderBufferDirect($,H,j,W,P,pt),P.onAfterRender(S,H,$,j,W,pt)}function Si(P,H,$){H.isScene!==!0&&(H=Bt);let j=gt.get(P),W=g.state.lights,pt=g.state.shadowsArray,At=W.state.version,Ut=it.getParameters(P,W.state,pt,H,$),Ct=it.getProgramCacheKey(Ut),jt=j.programs;j.environment=P.isMeshStandardMaterial?H.environment:null,j.fog=H.fog,j.envMap=(P.isMeshStandardMaterial?oe:Yt).get(P.envMap||j.environment),j.envMapRotation=j.environment!==null&&P.envMap===null?H.environmentRotation:P.envMapRotation,jt===void 0&&(P.addEventListener("dispose",ot),jt=new Map,j.programs=jt);let te=jt.get(Ct);if(te!==void 0){if(j.currentProgram===te&&j.lightsStateVersion===At)return ei(P,Ut),te}else Ut.uniforms=it.getUniforms(P),P.onBeforeCompile(Ut,S),te=it.acquireProgram(Ut,Ct),jt.set(Ct,te),j.uniforms=Ut.uniforms;let Gt=j.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Gt.clippingPlanes=_t.uniform),ei(P,Ut),j.needsLights=iu(P),j.lightsStateVersion=At,j.needsLights&&(Gt.ambientLightColor.value=W.state.ambient,Gt.lightProbe.value=W.state.probe,Gt.directionalLights.value=W.state.directional,Gt.directionalLightShadows.value=W.state.directionalShadow,Gt.spotLights.value=W.state.spot,Gt.spotLightShadows.value=W.state.spotShadow,Gt.rectAreaLights.value=W.state.rectArea,Gt.ltc_1.value=W.state.rectAreaLTC1,Gt.ltc_2.value=W.state.rectAreaLTC2,Gt.pointLights.value=W.state.point,Gt.pointLightShadows.value=W.state.pointShadow,Gt.hemisphereLights.value=W.state.hemi,Gt.directionalShadowMap.value=W.state.directionalShadowMap,Gt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Gt.spotShadowMap.value=W.state.spotShadowMap,Gt.spotLightMatrix.value=W.state.spotLightMatrix,Gt.spotLightMap.value=W.state.spotLightMap,Gt.pointShadowMap.value=W.state.pointShadowMap,Gt.pointShadowMatrix.value=W.state.pointShadowMatrix),j.currentProgram=te,j.uniformsList=null,te}function ms(P){if(P.uniformsList===null){let H=P.currentProgram.getUniforms();P.uniformsList=rs.seqWithValue(H.seq,P.uniforms)}return P.uniformsList}function ei(P,H){let $=gt.get(P);$.outputColorSpace=H.outputColorSpace,$.batching=H.batching,$.batchingColor=H.batchingColor,$.instancing=H.instancing,$.instancingColor=H.instancingColor,$.instancingMorph=H.instancingMorph,$.skinning=H.skinning,$.morphTargets=H.morphTargets,$.morphNormals=H.morphNormals,$.morphColors=H.morphColors,$.morphTargetsCount=H.morphTargetsCount,$.numClippingPlanes=H.numClippingPlanes,$.numIntersection=H.numClipIntersection,$.vertexAlphas=H.vertexAlphas,$.vertexTangents=H.vertexTangents,$.toneMapping=H.toneMapping}function Io(P,H,$,j,W){H.isScene!==!0&&(H=Bt),Dt.resetTextureUnits();let pt=H.fog,At=j.isMeshStandardMaterial?H.environment:null,Ut=k===null?S.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:ir,Ct=(j.isMeshStandardMaterial?oe:Yt).get(j.envMap||At),jt=j.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,te=!!$.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Gt=!!$.morphAttributes.position,Lt=!!$.morphAttributes.normal,Qt=!!$.morphAttributes.color,Te=_i;j.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Te=S.toneMapping);let ve=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,pe=ve!==void 0?ve.length:0,Zt=gt.get(j),Ot=g.state.lights;if(se===!0&&(st===!0||P!==E)){let Pe=P===E&&j.id===C;_t.setState(j,P,Pe)}let Jt=!1;j.version===Zt.__version?(Zt.needsLights&&Zt.lightsStateVersion!==Ot.state.version||Zt.outputColorSpace!==Ut||W.isBatchedMesh&&Zt.batching===!1||!W.isBatchedMesh&&Zt.batching===!0||W.isBatchedMesh&&Zt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Zt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Zt.instancing===!1||!W.isInstancedMesh&&Zt.instancing===!0||W.isSkinnedMesh&&Zt.skinning===!1||!W.isSkinnedMesh&&Zt.skinning===!0||W.isInstancedMesh&&Zt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Zt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Zt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Zt.instancingMorph===!1&&W.morphTexture!==null||Zt.envMap!==Ct||j.fog===!0&&Zt.fog!==pt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==_t.numPlanes||Zt.numIntersection!==_t.numIntersection)||Zt.vertexAlphas!==jt||Zt.vertexTangents!==te||Zt.morphTargets!==Gt||Zt.morphNormals!==Lt||Zt.morphColors!==Qt||Zt.toneMapping!==Te||Zt.morphTargetsCount!==pe)&&(Jt=!0):(Jt=!0,Zt.__version=j.version);let Ye=Zt.currentProgram;Jt===!0&&(Ye=Si(j,H,W));let Rn=!1,Ae=!1,Xi=!1,we=Ye.getUniforms(),Ne=Zt.uniforms;if(nt.useProgram(Ye.program)&&(Rn=!0,Ae=!0,Xi=!0),j.id!==C&&(C=j.id,Ae=!0),Rn||E!==P){nt.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),we.setValue(N,"projectionMatrix",P.projectionMatrix),we.setValue(N,"viewMatrix",P.matrixWorldInverse);let Oe=we.map.cameraPosition;Oe!==void 0&&Oe.setValue(N,Rt.setFromMatrixPosition(P.matrixWorld)),J.logarithmicDepthBuffer&&we.setValue(N,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&we.setValue(N,"isOrthographic",P.isOrthographicCamera===!0),E!==P&&(E=P,Ae=!0,Xi=!0)}if(W.isSkinnedMesh){we.setOptional(N,W,"bindMatrix"),we.setOptional(N,W,"bindMatrixInverse");let Pe=W.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),we.setValue(N,"boneTexture",Pe.boneTexture,Dt))}W.isBatchedMesh&&(we.setOptional(N,W,"batchingTexture"),we.setValue(N,"batchingTexture",W._matricesTexture,Dt),we.setOptional(N,W,"batchingIdTexture"),we.setValue(N,"batchingIdTexture",W._indirectTexture,Dt),we.setOptional(N,W,"batchingColorTexture"),W._colorsTexture!==null&&we.setValue(N,"batchingColorTexture",W._colorsTexture,Dt));let ge=$.morphAttributes;if((ge.position!==void 0||ge.normal!==void 0||ge.color!==void 0)&&ht.update(W,$,Ye),(Ae||Zt.receiveShadow!==W.receiveShadow)&&(Zt.receiveShadow=W.receiveShadow,we.setValue(N,"receiveShadow",W.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Ne.envMap.value=Ct,Ne.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&H.environment!==null&&(Ne.envMapIntensity.value=H.environmentIntensity),Ae&&(we.setValue(N,"toneMappingExposure",S.toneMappingExposure),Zt.needsLights&&nu(Ne,Xi),pt&&j.fog===!0&&at.refreshFogUniforms(Ne,pt),at.refreshMaterialUniforms(Ne,j,V,ft,g.state.transmissionRenderTarget[P.id]),rs.upload(N,ms(Zt),Ne,Dt)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(rs.upload(N,ms(Zt),Ne,Dt),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&we.setValue(N,"center",W.center),we.setValue(N,"modelViewMatrix",W.modelViewMatrix),we.setValue(N,"normalMatrix",W.normalMatrix),we.setValue(N,"modelMatrix",W.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let Pe=j.uniformsGroups;for(let Oe=0,ni=Pe.length;Oe<ni;Oe++){let Ln=Pe[Oe];re.update(Ln,Ye),re.bind(Ln,Ye)}}return Ye}function nu(P,H){P.ambientLightColor.needsUpdate=H,P.lightProbe.needsUpdate=H,P.directionalLights.needsUpdate=H,P.directionalLightShadows.needsUpdate=H,P.pointLights.needsUpdate=H,P.pointLightShadows.needsUpdate=H,P.spotLights.needsUpdate=H,P.spotLightShadows.needsUpdate=H,P.rectAreaLights.needsUpdate=H,P.hemisphereLights.needsUpdate=H}function iu(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(P,H,$){let j=gt.get(P);j.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),gt.get(P.texture).__webglTexture=H,gt.get(P.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:$,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,H){let $=gt.get(P);$.__webglFramebuffer=H,$.__useDefaultFramebuffer=H===void 0};let ru=N.createFramebuffer();this.setRenderTarget=function(P,H=0,$=0){k=P,D=H,U=$;let j=!0,W=null,pt=!1,At=!1;if(P){let Ct=gt.get(P);if(Ct.__useDefaultFramebuffer!==void 0)nt.bindFramebuffer(N.FRAMEBUFFER,null),j=!1;else if(Ct.__webglFramebuffer===void 0)Dt.setupRenderTarget(P);else if(Ct.__hasExternalTextures)Dt.rebindTextures(P,gt.get(P.texture).__webglTexture,gt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Gt=P.depthTexture;if(Ct.__boundDepthTexture!==Gt){if(Gt!==null&&gt.has(Gt)&&(P.width!==Gt.image.width||P.height!==Gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Dt.setupDepthRenderbuffer(P)}}let jt=P.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(At=!0);let te=gt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(te[H])?W=te[H][$]:W=te[H],pt=!0):P.samples>0&&Dt.useMultisampledRTT(P)===!1?W=gt.get(P).__webglMultisampledFramebuffer:Array.isArray(te)?W=te[$]:W=te,O.copy(P.viewport),G.copy(P.scissor),Q=P.scissorTest}else O.copy(Et).multiplyScalar(V).floor(),G.copy(kt).multiplyScalar(V).floor(),Q=qt;if($!==0&&(W=ru),nt.bindFramebuffer(N.FRAMEBUFFER,W)&&j&&nt.drawBuffers(P,W),nt.viewport(O),nt.scissor(G),nt.setScissorTest(Q),pt){let Ct=gt.get(P.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ct.__webglTexture,$)}else if(At){let Ct=H;for(let jt=0;jt<P.textures.length;jt++){let te=gt.get(P.textures[jt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+jt,te.__webglTexture,$,Ct)}}else if(P!==null&&$!==0){let Ct=gt.get(P.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ct.__webglTexture,$)}C=-1},this.readRenderTargetPixels=function(P,H,$,j,W,pt,At,Ut=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=gt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&At!==void 0&&(Ct=Ct[At]),Ct){nt.bindFramebuffer(N.FRAMEBUFFER,Ct);try{let jt=P.textures[Ut],te=jt.format,Gt=jt.type;if(!J.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!J.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=P.width-j&&$>=0&&$<=P.height-W&&(P.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ut),N.readPixels(H,$,j,W,Nt.convert(te),Nt.convert(Gt),pt))}finally{let jt=k!==null?gt.get(k).__webglFramebuffer:null;nt.bindFramebuffer(N.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(P,H,$,j,W,pt,At,Ut=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=gt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&At!==void 0&&(Ct=Ct[At]),Ct)if(H>=0&&H<=P.width-j&&$>=0&&$<=P.height-W){nt.bindFramebuffer(N.FRAMEBUFFER,Ct);let jt=P.textures[Ut],te=jt.format,Gt=jt.type;if(!J.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!J.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Lt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Lt),N.bufferData(N.PIXEL_PACK_BUFFER,pt.byteLength,N.STREAM_READ),P.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ut),N.readPixels(H,$,j,W,Nt.convert(te),Nt.convert(Gt),0);let Qt=k!==null?gt.get(k).__webglFramebuffer:null;nt.bindFramebuffer(N.FRAMEBUFFER,Qt);let Te=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await wd(N,Te,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Lt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,pt),N.deleteBuffer(Lt),N.deleteSync(Te),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,H=null,$=0){let j=Math.pow(2,-$),W=Math.floor(P.image.width*j),pt=Math.floor(P.image.height*j),At=H!==null?H.x:0,Ut=H!==null?H.y:0;Dt.setTexture2D(P,0),N.copyTexSubImage2D(N.TEXTURE_2D,$,0,0,At,Ut,W,pt),nt.unbindTexture()};let su=N.createFramebuffer(),Do=N.createFramebuffer();this.copyTextureToTexture=function(P,H,$=null,j=null,W=0,pt=null){pt===null&&(W!==0?(Xr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pt=W,W=0):pt=0);let At,Ut,Ct,jt,te,Gt,Lt,Qt,Te,ve=P.isCompressedTexture?P.mipmaps[pt]:P.image;if($!==null)At=$.max.x-$.min.x,Ut=$.max.y-$.min.y,Ct=$.isBox3?$.max.z-$.min.z:1,jt=$.min.x,te=$.min.y,Gt=$.isBox3?$.min.z:0;else{let ge=Math.pow(2,-W);At=Math.floor(ve.width*ge),Ut=Math.floor(ve.height*ge),P.isDataArrayTexture?Ct=ve.depth:P.isData3DTexture?Ct=Math.floor(ve.depth*ge):Ct=1,jt=0,te=0,Gt=0}j!==null?(Lt=j.x,Qt=j.y,Te=j.z):(Lt=0,Qt=0,Te=0);let pe=Nt.convert(H.format),Zt=Nt.convert(H.type),Ot;H.isData3DTexture?(Dt.setTexture3D(H,0),Ot=N.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Dt.setTexture2DArray(H,0),Ot=N.TEXTURE_2D_ARRAY):(Dt.setTexture2D(H,0),Ot=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,H.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,H.unpackAlignment);let Jt=N.getParameter(N.UNPACK_ROW_LENGTH),Ye=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Rn=N.getParameter(N.UNPACK_SKIP_PIXELS),Ae=N.getParameter(N.UNPACK_SKIP_ROWS),Xi=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,ve.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ve.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,jt),N.pixelStorei(N.UNPACK_SKIP_ROWS,te),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Gt);let we=P.isDataArrayTexture||P.isData3DTexture,Ne=H.isDataArrayTexture||H.isData3DTexture;if(P.isDepthTexture){let ge=gt.get(P),Pe=gt.get(H),Oe=gt.get(ge.__renderTarget),ni=gt.get(Pe.__renderTarget);nt.bindFramebuffer(N.READ_FRAMEBUFFER,Oe.__webglFramebuffer),nt.bindFramebuffer(N.DRAW_FRAMEBUFFER,ni.__webglFramebuffer);for(let Ln=0;Ln<Ct;Ln++)we&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,gt.get(P).__webglTexture,W,Gt+Ln),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,gt.get(H).__webglTexture,pt,Te+Ln)),N.blitFramebuffer(jt,te,At,Ut,Lt,Qt,At,Ut,N.DEPTH_BUFFER_BIT,N.NEAREST);nt.bindFramebuffer(N.READ_FRAMEBUFFER,null),nt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(W!==0||P.isRenderTargetTexture||gt.has(P)){let ge=gt.get(P),Pe=gt.get(H);nt.bindFramebuffer(N.READ_FRAMEBUFFER,su),nt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Do);for(let Oe=0;Oe<Ct;Oe++)we?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ge.__webglTexture,W,Gt+Oe):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ge.__webglTexture,W),Ne?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Pe.__webglTexture,pt,Te+Oe):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Pe.__webglTexture,pt),W!==0?N.blitFramebuffer(jt,te,At,Ut,Lt,Qt,At,Ut,N.COLOR_BUFFER_BIT,N.NEAREST):Ne?N.copyTexSubImage3D(Ot,pt,Lt,Qt,Te+Oe,jt,te,At,Ut):N.copyTexSubImage2D(Ot,pt,Lt,Qt,jt,te,At,Ut);nt.bindFramebuffer(N.READ_FRAMEBUFFER,null),nt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Ne?P.isDataTexture||P.isData3DTexture?N.texSubImage3D(Ot,pt,Lt,Qt,Te,At,Ut,Ct,pe,Zt,ve.data):H.isCompressedArrayTexture?N.compressedTexSubImage3D(Ot,pt,Lt,Qt,Te,At,Ut,Ct,pe,ve.data):N.texSubImage3D(Ot,pt,Lt,Qt,Te,At,Ut,Ct,pe,Zt,ve):P.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,pt,Lt,Qt,At,Ut,pe,Zt,ve.data):P.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,pt,Lt,Qt,ve.width,ve.height,pe,ve.data):N.texSubImage2D(N.TEXTURE_2D,pt,Lt,Qt,At,Ut,pe,Zt,ve);N.pixelStorei(N.UNPACK_ROW_LENGTH,Jt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ye),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Rn),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ae),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Xi),pt===0&&H.generateMipmaps&&N.generateMipmap(Ot),nt.unbindTexture()},this.initRenderTarget=function(P){gt.get(P).__webglFramebuffer===void 0&&Dt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Dt.setTextureCube(P,0):P.isData3DTexture?Dt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Dt.setTexture2DArray(P,0):Dt.setTexture2D(P,0),nt.unbindTexture()},this.resetState=function(){D=0,U=0,k=null,nt.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var ep={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var np=([i,t,e])=>{let r=document.createElementNS("http://www.w3.org/2000/svg",i);return Object.keys(t).forEach(s=>{t[s]!=null&&r.setAttribute(s,String(t[s]))}),e?.length&&e.forEach(s=>{let a=np(s);r.appendChild(a)}),r},Ul=(i,t={})=>{let r={...ep,...t};return np(["svg",r,i])};var Wc=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];var qc=[["path",{d:"m6 9 6 6 6-6"}]];var Xc=[["path",{d:"m15 15 6 6"}],["path",{d:"m15 9 6-6"}],["path",{d:"M21 16v5h-5"}],["path",{d:"M21 8V3h-5"}],["path",{d:"M3 16v5h5"}],["path",{d:"m3 21 6-6"}],["path",{d:"M3 8V3h5"}],["path",{d:"M9 9 3 3"}]];var Bl=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]];var Zc=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{d:"M2 12h20"}]];var Yc=[["line",{x1:"2",x2:"5",y1:"12",y2:"12"}],["line",{x1:"19",x2:"22",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"2",y2:"5"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22"}],["circle",{cx:"12",cy:"12",r:"7"}],["circle",{cx:"12",cy:"12",r:"3"}]];var Jc=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];var Kc=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];var $c=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];var jc=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];var Qc=[["path",{d:"M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H15"}],["circle",{cx:"18",cy:"19",r:"3"}],["circle",{cx:"6",cy:"5",r:"3"}]];var tf=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]];var ef=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];var nf=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];var co=Math.PI/180,hy=40075016686e-3,Le=(i,t)=>Math.hypot(i[0]-t[0],i[1]-t[1]),dr=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e],Hi=(i,t)=>(i%t+t)%t,ip=([i,t],e=1)=>[(t+180)/360*e,(1-Math.asinh(Math.tan(i*co))/Math.PI)/2*e],Cn=class{constructor(t){fn(this,"xy");fn(this,"scale");fn(this,"origin");fn(this,"local",t=>{let[e,r]=ip(t);return[(Hi(e-this.xy[0]+.5,1)-.5)*this.scale,(r-this.xy[1])*this.scale]});fn(this,"geo",([t,e])=>[Math.atan(Math.sinh(Math.PI*(1-2*(e/this.scale+this.xy[1]))))/co,Hi((t/this.scale+this.xy[0])*360,360)-180]);this.origin=t,this.xy=ip(t),this.scale=hy*Math.cos(t[0]*co)}};function dy(i,t,e){let r=e[0]-t[0],s=e[1]-t[1];return dr(t,e,Math.min(1,Math.max(0,((i[0]-t[0])*r+(i[1]-t[1])*s)/(r*r+s*s||1))))}function fo(i,t){let e=1/0,r=i,s;for(let a of t){let u=dy(i,a.a,a.b),c=Le(u,i)+(a.path?0:2);c<e&&(e=c,r=u,s=a)}return{point:r,edge:s,gap:Le(r,i)}}function Nl(i,t,e){let r=fo(t,i),s=fo(e,i);if(!r.edge||!s.edge||s.gap>90||r.gap>90)throw Error("Pick a spot closer to a street or footpath.");let a=new Map,u=new Map;function c(m){let v=Math.round(m[0]*2)+","+Math.round(m[1]*2);return a.has(v)||a.set(v,{p:m,adj:[],cost:1/0}),a.get(v)}let d=i.map(({a:m,b:v})=>[m,v]);d[i.indexOf(r.edge)].push(r.point),d[i.indexOf(s.edge)].push(s.point),i.forEach(({a:m,b:v,layer:M},T)=>{let y=v[0]-m[0],g=v[1]-m[1],R=new Set;for(let A=Math.floor(Math.min(m[0],v[0])/36);A<=Math.floor(Math.max(m[0],v[0])/36);A++)for(let S=Math.floor(Math.min(m[1],v[1])/36);S<=Math.floor(Math.max(m[1],v[1])/36);S++){let F=A+","+S,D=u.get(F)||[];for(let U of D){if(R.has(U)||M!==i[U].layer)continue;R.add(U);let{a:k,b:C}=i[U],E=C[0]-k[0],O=C[1]-k[1],G=y*O-g*E;if(Math.abs(G)<1e-7)continue;let Q=k[0]-m[0],tt=k[1]-m[1],rt=(Q*O-tt*E)/G,X=(Q*g-tt*y)/G;if(rt>=0&&rt<=1&&X>=0&&X<=1){let ft=dr(m,v,rt);d[T].push(ft),d[U].push(ft)}}D.push(T),u.set(F,D)}}),d.forEach((m,v)=>{let{a:M,path:T}=i[v];m.sort((y,g)=>Le(y,M)-Le(g,M));for(let y=1;y<m.length;y++){let g=c(m[y-1]),R=c(m[y]);if(g===R)continue;let A=Le(g.p,R.p)*(T?1:1.18);g.adj.push([R,A]),R.adj.push([g,A])}});let f=c(r.point),p=c(s.point),x=new Set([f]);for(f.cost=0;x.size;){let m=f,v=1/0;for(let M of x){let T=M.cost+Le(M.p,p.p);T<v&&(v=T,m=M)}if(m===p){let M=[p.p];for(;m.prev;)m=m.prev,M.push(m.p);return M.reverse()}x.delete(m);for(let[M,T]of m.adj)M.cost>m.cost+T&&(M.cost=m.cost+T,M.prev=m,x.add(M))}throw Error("No connected path here. Try another nearby street.")}function jn(i,t){this.x=i,this.y=t}jn.prototype={clone(){return new jn(this.x,this.y)},add(i){return this.clone()._add(i)},sub(i){return this.clone()._sub(i)},multByPoint(i){return this.clone()._multByPoint(i)},divByPoint(i){return this.clone()._divByPoint(i)},mult(i){return this.clone()._mult(i)},div(i){return this.clone()._div(i)},rotate(i){return this.clone()._rotate(i)},rotateAround(i,t){return this.clone()._rotateAround(i,t)},matMult(i){return this.clone()._matMult(i)},unit(){return this.clone()._unit()},perp(){return this.clone()._perp()},round(){return this.clone()._round()},mag(){return Math.sqrt(this.x*this.x+this.y*this.y)},equals(i){return this.x===i.x&&this.y===i.y},dist(i){return Math.sqrt(this.distSqr(i))},distSqr(i){let t=i.x-this.x,e=i.y-this.y;return t*t+e*e},angle(){return Math.atan2(this.y,this.x)},angleTo(i){return Math.atan2(this.y-i.y,this.x-i.x)},angleWith(i){return this.angleWithSep(i.x,i.y)},angleWithSep(i,t){return Math.atan2(this.x*t-this.y*i,this.x*i+this.y*t)},_matMult(i){let t=i[0]*this.x+i[1]*this.y,e=i[2]*this.x+i[3]*this.y;return this.x=t,this.y=e,this},_add(i){return this.x+=i.x,this.y+=i.y,this},_sub(i){return this.x-=i.x,this.y-=i.y,this},_mult(i){return this.x*=i,this.y*=i,this},_div(i){return this.x/=i,this.y/=i,this},_multByPoint(i){return this.x*=i.x,this.y*=i.y,this},_divByPoint(i){return this.x/=i.x,this.y/=i.y,this},_unit(){return this._div(this.mag()),this},_perp(){let i=this.y;return this.y=this.x,this.x=-i,this},_rotate(i){let t=Math.cos(i),e=Math.sin(i),r=t*this.x-e*this.y,s=e*this.x+t*this.y;return this.x=r,this.y=s,this},_rotateAround(i,t){let e=Math.cos(i),r=Math.sin(i),s=t.x+e*(this.x-t.x)-r*(this.y-t.y),a=t.y+r*(this.x-t.x)+e*(this.y-t.y);return this.x=s,this.y=a,this},_round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},constructor:jn};jn.convert=function(i){if(i instanceof jn)return i;if(Array.isArray(i))return new jn(+i[0],+i[1]);if(i.x!==void 0&&i.y!==void 0)return new jn(+i.x,+i.y);throw new Error("Expected [x, y] or {x, y} point format")};var Ol=class{constructor(t,e,r,s,a){this.properties={},this.extent=r,this.type=0,this.id=void 0,this._pbf=t,this._geometry=-1,this._keys=s,this._values=a,t.readFields(py,this,e)}loadGeometry(){let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,r=[],s,a=1,u=0,c=0,d=0;for(;t.pos<e;){if(u<=0){let f=t.readVarint();a=f&7,u=f>>3}if(u--,a===1||a===2)c+=t.readSVarint(),d+=t.readSVarint(),a===1&&(s&&r.push(s),s=[]),s&&s.push(new jn(c,d));else if(a===7)s&&s.push(s[0].clone());else throw new Error(`unknown command ${a}`)}return s&&r.push(s),r}bbox(){let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,r=1,s=0,a=0,u=0,c=1/0,d=-1/0,f=1/0,p=-1/0;for(;t.pos<e;){if(s<=0){let x=t.readVarint();r=x&7,s=x>>3}if(s--,r===1||r===2)a+=t.readSVarint(),u+=t.readSVarint(),a<c&&(c=a),a>d&&(d=a),u<f&&(f=u),u>p&&(p=u);else if(r!==7)throw new Error(`unknown command ${r}`)}return[c,f,d,p]}toGeoJSON(t,e,r){let s=this.extent*Math.pow(2,r),a=this.extent*t,u=this.extent*e,c=this.loadGeometry();function d(m){return[(m.x+a)*360/s-180,360/Math.PI*Math.atan(Math.exp((1-(m.y+u)*2/s)*Math.PI))-90]}function f(m){return m.map(d)}let p;if(this.type===1){let m=[];for(let M of c)m.push(M[0]);let v=f(m);p=m.length===1?{type:"Point",coordinates:v[0]}:{type:"MultiPoint",coordinates:v}}else if(this.type===2){let m=c.map(f);p=m.length===1?{type:"LineString",coordinates:m[0]}:{type:"MultiLineString",coordinates:m}}else if(this.type===3){let m=sf(c),v=[];for(let M of m)v.push(M.map(f));p=v.length===1?{type:"Polygon",coordinates:v[0]}:{type:"MultiPolygon",coordinates:v}}else throw new Error("unknown feature type");let x={type:"Feature",geometry:p,properties:this.properties};return this.id!=null&&(x.id=this.id),x}};Ol.types=["Unknown","Point","LineString","Polygon"];function py(i,t,e){i===1?t.id=e.readVarint():i===2?my(e,t):i===3?t.type=e.readVarint():i===4&&(t._geometry=e.pos)}function my(i,t){let e=i.readVarint()+i.pos;for(;i.pos<e;){let r=t._keys[i.readVarint()],s=t._values[i.readVarint()];t.properties[r]=s}}function sf(i){let t=i.length;if(t<=1)return[i];let e=[],r,s;for(let a=0;a<t;a++){let u=gy(i[a]);u!==0&&(s===void 0&&(s=u<0),s===u<0?(r&&e.push(r),r=[i[a]]):r&&r.push(i[a]))}return r&&e.push(r),e}function gy(i){let t=0;for(let e=0,r=i.length,s=r-1,a,u;e<r;s=e++)a=i[e],u=i[s],t+=(u.x-a.x)*(a.y+u.y);return t}var rf=class{constructor(t,e){this.version=1,this.name="",this.extent=4096,this.length=0,this._pbf=t,this._keys=[],this._values=[],this._features=[],t.readFields(xy,this,e),this.length=this._features.length}feature(t){if(t<0||t>=this._features.length)throw new Error("feature index out of bounds");this._pbf.pos=this._features[t];let e=this._pbf.readVarint()+this._pbf.pos;return new Ol(this._pbf,e,this.extent,this._keys,this._values)}};function xy(i,t,e){i===15?t.version=e.readVarint():i===1?t.name=e.readString():i===5?t.extent=e.readVarint():i===2?t._features.push(e.pos):i===3?t._keys.push(e.readString()):i===4&&t._values.push(_y(e))}function _y(i){let t=null,e=i.readVarint()+i.pos;for(;i.pos<e;){let r=i.readVarint()>>3;t=r===1?i.readString():r===2?i.readFloat():r===3?i.readDouble():r===4?i.readVarint64():r===5?i.readVarint():r===6?i.readSVarint():r===7?i.readBoolean():null}if(t==null)throw new Error("unknown feature value");return t}var kl=class{constructor(t,e){this.layers=t.readFields(vy,{},e)}};function vy(i,t,e){if(i===3){let r=new rf(e,e.readVarint()+e.pos);r.length&&(t[r.name]=r)}}var rp=23283064365386963e-26,yy=12,sp=typeof TextDecoder>"u"?null:new TextDecoder("utf-8"),of=0,zl=1,ho=2,Vl=5,po=class{constructor(t=new Uint8Array(16)){this.buf=ArrayBuffer.isView(t)?t:new Uint8Array(t),this.dataView=new DataView(this.buf.buffer),this.pos=0,this.type=0,this.length=this.buf.length}readFields(t,e,r=this.length){for(;this.pos<r;){let s=this.readVarint(),a=s>>3,u=this.pos;this.type=s&7,t(a,e,this),this.pos===u&&this.skip(s)}return e}readMessage(t,e){return this.readFields(t,e,this.readVarint()+this.pos)}readFixed32(){let t=this.dataView.getUint32(this.pos,!0);return this.pos+=4,t}readSFixed32(){let t=this.dataView.getInt32(this.pos,!0);return this.pos+=4,t}readFixed64(){let t=this.dataView.getUint32(this.pos,!0)+this.dataView.getUint32(this.pos+4,!0)*4294967296;return this.pos+=8,t}readSFixed64(){let t=this.dataView.getUint32(this.pos,!0)+this.dataView.getInt32(this.pos+4,!0)*4294967296;return this.pos+=8,t}readFloat(){let t=this.dataView.getFloat32(this.pos,!0);return this.pos+=4,t}readDouble(){let t=this.dataView.getFloat64(this.pos,!0);return this.pos+=8,t}readVarint(t){let e=this.buf,r,s;return s=e[this.pos++],r=s&127,s<128||(s=e[this.pos++],r|=(s&127)<<7,s<128)||(s=e[this.pos++],r|=(s&127)<<14,s<128)||(s=e[this.pos++],r|=(s&127)<<21,s<128)?r:(s=e[this.pos],r|=(s&15)<<28,My(r,t,this))}readVarint64(){return this.readVarint(!0)}readSVarint(){let t=this.readVarint();return t%2===1?(t+1)/-2:t/2}readBoolean(){return!!this.readVarint()}readString(){let t=this.readVarint()+this.pos,e=this.pos;return this.pos=t,t-e>=yy&&sp?sp.decode(this.buf.subarray(e,t)):Fy(this.buf,e,t)}readBytes(){let t=this.readVarint()+this.pos,e=this.buf.subarray(this.pos,t);return this.pos=t,e}readPackedVarint(t=[],e){let r=this.readPackedEnd();for(;this.pos<r;)t.push(this.readVarint(e));return t}readPackedSVarint(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSVarint());return t}readPackedBoolean(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readBoolean());return t}readPackedFloat(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFloat());return t}readPackedDouble(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readDouble());return t}readPackedFixed32(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFixed32());return t}readPackedSFixed32(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSFixed32());return t}readPackedFixed64(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFixed64());return t}readPackedSFixed64(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSFixed64());return t}readPackedEnd(){return this.type===ho?this.readVarint()+this.pos:this.pos+1}skip(t){let e=t&7;if(e===of)for(;this.buf[this.pos++]>127;);else if(e===ho)this.pos=this.readVarint()+this.pos;else if(e===Vl)this.pos+=4;else if(e===zl)this.pos+=8;else throw new Error(`Unimplemented type: ${e}`)}writeTag(t,e){this.writeVarint(t<<3|e)}realloc(t){let e=this.length||16;for(;e<this.pos+t;)e*=2;if(e!==this.length){let r=new Uint8Array(e);r.set(this.buf),this.buf=r,this.dataView=new DataView(r.buffer),this.length=e}}finish(){return this.length=this.pos,this.pos=0,this.buf.subarray(0,this.length)}writeFixed32(t){this.realloc(4),this.dataView.setInt32(this.pos,t,!0),this.pos+=4}writeSFixed32(t){this.realloc(4),this.dataView.setInt32(this.pos,t,!0),this.pos+=4}writeFixed64(t){this.realloc(8),this.dataView.setInt32(this.pos,t&-1,!0),this.dataView.setInt32(this.pos+4,Math.floor(t*rp),!0),this.pos+=8}writeSFixed64(t){this.realloc(8),this.dataView.setInt32(this.pos,t&-1,!0),this.dataView.setInt32(this.pos+4,Math.floor(t*rp),!0),this.pos+=8}writeVarint(t){if(t=+t||0,t>268435455||t<0){Sy(t,this);return}this.realloc(4),this.buf[this.pos++]=t&127|(t>127?128:0),!(t<=127)&&(this.buf[this.pos++]=(t>>>=7)&127|(t>127?128:0),!(t<=127)&&(this.buf[this.pos++]=(t>>>=7)&127|(t>127?128:0),!(t<=127)&&(this.buf[this.pos++]=t>>>7&127)))}writeSVarint(t){this.writeVarint(t<0?-t*2-1:t*2)}writeBoolean(t){this.writeVarint(+t)}writeString(t){t=String(t),this.realloc(t.length*4),this.pos++;let e=this.pos;this.pos=Uy(this.buf,t,this.pos);let r=this.pos-e;r>=128&&op(e,r,this),this.pos=e-1,this.writeVarint(r),this.pos+=r}writeFloat(t){this.realloc(4),this.dataView.setFloat32(this.pos,t,!0),this.pos+=4}writeDouble(t){this.realloc(8),this.dataView.setFloat64(this.pos,t,!0),this.pos+=8}writeBytes(t){let e=t.length;this.writeVarint(e),this.realloc(e);for(let r=0;r<e;r++)this.buf[this.pos++]=t[r]}writeRawMessage(t,e){this.pos++;let r=this.pos;t(e,this);let s=this.pos-r;s>=128&&op(r,s,this),this.pos=r-1,this.writeVarint(s),this.pos+=s}writeMessage(t,e,r){this.writeTag(t,ho),this.writeRawMessage(e,r)}writePackedVarint(t,e){e.length&&this.writeMessage(t,Ty,e)}writePackedSVarint(t,e){e.length&&this.writeMessage(t,Ay,e)}writePackedBoolean(t,e){e.length&&this.writeMessage(t,Py,e)}writePackedFloat(t,e){e.length&&this.writeMessage(t,Ey,e)}writePackedDouble(t,e){e.length&&this.writeMessage(t,Cy,e)}writePackedFixed32(t,e){e.length&&this.writeMessage(t,Ry,e)}writePackedSFixed32(t,e){e.length&&this.writeMessage(t,Ly,e)}writePackedFixed64(t,e){e.length&&this.writeMessage(t,Iy,e)}writePackedSFixed64(t,e){e.length&&this.writeMessage(t,Dy,e)}writeBytesField(t,e){this.writeTag(t,ho),this.writeBytes(e)}writeFixed32Field(t,e){this.writeTag(t,Vl),this.writeFixed32(e)}writeSFixed32Field(t,e){this.writeTag(t,Vl),this.writeSFixed32(e)}writeFixed64Field(t,e){this.writeTag(t,zl),this.writeFixed64(e)}writeSFixed64Field(t,e){this.writeTag(t,zl),this.writeSFixed64(e)}writeVarintField(t,e){this.writeTag(t,of),this.writeVarint(e)}writeSVarintField(t,e){this.writeTag(t,of),this.writeSVarint(e)}writeStringField(t,e){this.writeTag(t,ho),this.writeString(e)}writeFloatField(t,e){this.writeTag(t,Vl),this.writeFloat(e)}writeDoubleField(t,e){this.writeTag(t,zl),this.writeDouble(e)}writeBooleanField(t,e){this.writeVarintField(t,+e)}};function My(i,t,e){let r=e.buf,s,a;if(a=r[e.pos++],s=(a&112)>>4,a<128||(a=r[e.pos++],s|=(a&127)<<3,a<128)||(a=r[e.pos++],s|=(a&127)<<10,a<128)||(a=r[e.pos++],s|=(a&127)<<17,a<128)||(a=r[e.pos++],s|=(a&127)<<24,a<128)||(a=r[e.pos++],s|=(a&1)<<31,a<128))return os(i,s,t);throw new Error("Expected varint not more than 10 bytes")}function os(i,t,e){return e?t*4294967296+(i>>>0):(t>>>0)*4294967296+(i>>>0)}function Sy(i,t){let e,r;if(i>=0?(e=i%4294967296|0,r=i/4294967296|0):(e=~(-i%4294967296),r=~(-i/4294967296),e^4294967295?e=e+1|0:(e=0,r=r+1|0)),i>=18446744073709552e3||i<-18446744073709552e3)throw new Error("Given varint doesn't fit into 10 bytes");t.realloc(10),wy(e,r,t),by(r,t)}function wy(i,t,e){e.buf[e.pos++]=i&127|128,i>>>=7,e.buf[e.pos++]=i&127|128,i>>>=7,e.buf[e.pos++]=i&127|128,i>>>=7,e.buf[e.pos++]=i&127|128,i>>>=7,e.buf[e.pos]=i&127}function by(i,t){let e=(i&7)<<4;t.buf[t.pos++]|=e|((i>>>=3)?128:0),i&&(t.buf[t.pos++]=i&127|((i>>>=7)?128:0),i&&(t.buf[t.pos++]=i&127|((i>>>=7)?128:0),i&&(t.buf[t.pos++]=i&127|((i>>>=7)?128:0),i&&(t.buf[t.pos++]=i&127|((i>>>=7)?128:0),i&&(t.buf[t.pos++]=i&127)))))}function op(i,t,e){let r=t<=16383?1:t<=2097151?2:t<=268435455?3:Math.floor(Math.log(t)/(Math.LN2*7));e.realloc(r);for(let s=e.pos-1;s>=i;s--)e.buf[s+r]=e.buf[s]}function Ty(i,t){for(let e=0;e<i.length;e++)t.writeVarint(i[e])}function Ay(i,t){for(let e=0;e<i.length;e++)t.writeSVarint(i[e])}function Ey(i,t){for(let e=0;e<i.length;e++)t.writeFloat(i[e])}function Cy(i,t){for(let e=0;e<i.length;e++)t.writeDouble(i[e])}function Py(i,t){for(let e=0;e<i.length;e++)t.writeBoolean(i[e])}function Ry(i,t){for(let e=0;e<i.length;e++)t.writeFixed32(i[e])}function Ly(i,t){for(let e=0;e<i.length;e++)t.writeSFixed32(i[e])}function Iy(i,t){for(let e=0;e<i.length;e++)t.writeFixed64(i[e])}function Dy(i,t){for(let e=0;e<i.length;e++)t.writeSFixed64(i[e])}function Fy(i,t,e){let r="",s=t;for(;s<e;){let a=i[s],u=null,c=a>239?4:a>223?3:a>191?2:1;if(s+c>e)break;let d,f,p;c===1?a<128&&(u=a):c===2?(d=i[s+1],(d&192)===128&&(u=(a&31)<<6|d&63,u<=127&&(u=null))):c===3?(d=i[s+1],f=i[s+2],(d&192)===128&&(f&192)===128&&(u=(a&15)<<12|(d&63)<<6|f&63,(u<=2047||u>=55296&&u<=57343)&&(u=null))):c===4&&(d=i[s+1],f=i[s+2],p=i[s+3],(d&192)===128&&(f&192)===128&&(p&192)===128&&(u=(a&15)<<18|(d&63)<<12|(f&63)<<6|p&63,(u<=65535||u>=1114112)&&(u=null))),u===null?(u=65533,c=1):u>65535&&(u-=65536,r+=String.fromCharCode(u>>>10&1023|55296),u=56320|u&1023),r+=String.fromCharCode(u),s+=c}return r}function Uy(i,t,e){for(let r=0,s,a;r<t.length;r++){if(s=t.charCodeAt(r),s>55295&&s<57344)if(a)if(s<56320){i[e++]=239,i[e++]=191,i[e++]=189,a=s;continue}else s=a-55296<<10|s-56320|65536,a=null;else{s>56319||r+1===t.length?(i[e++]=239,i[e++]=191,i[e++]=189):a=s;continue}else a&&(i[e++]=239,i[e++]=191,i[e++]=189,a=null);s<128?i[e++]=s:(s<2048?i[e++]=s>>6|192:(s<65536?i[e++]=s>>12|224:(i[e++]=s>>18|240,i[e++]=s>>12&63|128),i[e++]=s>>6&63|128),i[e++]=s&63|128)}return e}function Gi(i,t=i){let e=document.createElement("canvas");return e.width=i,e.height=t,e}async function mo(i){let t=new AbortController,e=setTimeout(()=>t.abort(),13500);try{let r=await fetch(i,{signal:t.signal});if(!r.ok)throw Error("Data source unavailable. Check your connection and retry.");return r}finally{clearTimeout(e)}}var Hl;function ap(i,t){let e=new Map;return(r,s,a)=>{r=Hi(r,2**a);let u=[r,s,a].join("/"),c=e.get(u);return c||(c=t(r,s,a),c.catch(()=>e.delete(u))),e.delete(u),e.set(u,c),e.size>i&&e.delete(e.keys().next().value),c}}var af=ap(22,async(i,t,e)=>{Hl||(Hl=mo("https://tiles.openfreemap.org/planet").then(s=>s.json()).then(s=>s.tiles[0]).catch(s=>{throw Hl=void 0,s}));let r=(await Hl).replace("{z}",String(e)).replace("{x}",String(i)).replace("{y}",String(t));return new kl(new po(new Uint8Array(await(await mo(r)).arrayBuffer()))).layers}),By=ap(12,async(i,t,e)=>{let r=await(await mo("https://s3.amazonaws.com/elevation-tiles-prod/terrarium/"+e+"/"+i+"/"+t+".png")).blob(),s=await createImageBitmap(r),a=Gi(256).getContext("2d");a.drawImage(s,0,0),s.close();let u=a.getImageData(0,0,256,256).data;return Float32Array.from({length:65536},(c,d)=>u[d*4]*256+u[d*4+1]+u[d*4+2]/256-32768)});function lp(i,t,e){let r=2**e,s=i.scale/r,a=i.xy[0]*r,u=i.xy[1]*r,c=[];for(let d=Math.floor(a-t/s);d<=a+t/s;d++)for(let f=Math.max(0,Math.floor(u-t/s));f<=Math.min(r-1,u+t/s);f++)c.push({x:d,y:f,s,dx:(d-a)*s,dy:(f-u)*s});return c}async function up(i){let t=Math.min(12,Math.floor(Math.log2(i.scale/3800))),e=2**t,r=new Map;await Promise.all(lp(i,3300,t).map(async u=>{try{r.set(u.x+","+u.y,await By(u.x,u.y,t))}catch{}}));let s=(u,c)=>r.get(Math.floor(u/256)+","+Math.floor(c/256))?.[(c&255)*256+(u&255)];return{raw:(u,c)=>{let d=(i.xy[0]+u/i.scale)*e*256-.5,f=(i.xy[1]+c/i.scale)*e*256-.5,p=Math.floor(d),x=Math.floor(f),m=d-p,v=f-x,M=s(p,x)??s(p+1,x)??s(p,x+1)??0;return(M*(1-m)+(s(p+1,x)??M)*m)*(1-v)+((s(p,x+1)??M)*(1-m)+(s(p+1,x+1)??M)*m)*v},flat:!r.size}}async function lf(i,t,e=!1){let r=[],s=[],a=lp(i,t,14);if(a.length>24)throw Error("Try a shorter walk at this latitude.");let u=0,c=await Promise.all(a.map(async({x:d,y:f,s:p,dx:x,dy:m})=>{try{return{l:await af(d,f,14),s:p,dx:x,dy:m}}catch{return u++,null}}));if(u===a.length)throw Error("Map tiles unavailable. Check your connection and retry.");for(let d of c){if(!d)continue;let{l:f,s:p,dx:x,dy:m}=d;for(let v of e?["transportation"]:["landuse","landcover","water","waterway","transportation","building"]){let M=f[v];if(M)for(let T=0;T<M.length;T++){let y=M.feature(T),g=y.properties,R=String(g.class),A=p/y.extent;if(g.hide_3d||g.brunnel==="tunnel"||g.indoor||R==="ferry"||R==="transit"||R==="aerialway")continue;let S=y.loadGeometry();for(let F of y.type===3?sf(S):S.map(D=>[D])){if(!F[0]?.length)continue;let D=1/0,U=-1/0,k=1/0,C=-1/0;for(let{x:G,y:Q}of F[0])D=Math.min(G,D),U=Math.max(G,U),k=Math.min(Q,k),C=Math.max(Q,C);if(x+D*A>t||x+U*A<-t||m+k*A>t||m+C*A<-t)continue;let E=F.map(G=>G.map(({x:Q,y:tt})=>[x+Q*A,m+tt*A]));if(e||r.push({kind:v,cls:R,rings:E,props:g,type:y.type}),v!=="transportation"||y.type!==2||!["path","service","minor","tertiary","secondary","primary","living_street","pedestrian","track","pier"].includes(R)||g.foot==="no"||["no","private"].includes(String(g.access))||g.subclass==="cycleway"&&g.foot!=="yes")continue;let O=E[0];for(let G=1;G<O.length;G++){let Q=O[G-1],tt=O[G];Le(Q,tt)>.1&&Math.min(...[Q,tt].map(rt=>Math.max(Math.abs(rt[0]),Math.abs(rt[1]))))<t+50&&s.push({a:Q,b:tt,path:R==="path",layer:Number(g.layer)||(g.brunnel==="bridge"?1:0)})}}}}}return{out:r,edges:s,failed:u}}async function cp(i,t){let e=new Cn(i),r=e.local(t),s=Le(r,[0,0]);if(s>2e3)throw Error("Choose a destination within 2 km, or use Explore to move there.");let a=new Cn(e.geo([r[0]/2,r[1]/2])),{edges:u}=await lf(a,s/2+230,!0),c=Nl(u,a.local(i),a.local(t)).map(a.geo);if(c.length<2)throw Error("Choose a point farther along the path.");return c}var _o=new Set,uf=[],cf=!1,mp=0,gf=0;function xf(i,t,e=2){let r=t&&t.length,s=r?t[0]*e:i.length;_o.size&&_o.clear(),mp=gf=0;let a=gp(i,0,s,e,!0),u=[];if(!a||a.next===a.prev)return u;let c=0,d=0,f=0;if(r&&(a=Hy(i,t,a,e)),i.length>80*e){c=i[0],d=i[1];let p=c,x=d;for(let m=e;m<s;m+=e){let v=i[m],M=i[m+1];v<c&&(c=v),M<d&&(d=M),v>p&&(p=v),M>x&&(x=M)}f=Math.max(p-c,x-d),f=f!==0?32767/f:0}for(fp(a,u,c,d,f);uf.length;)fp(uf.pop(),u,c,d,f);return u}function gp(i,t,e,r,s){let a=null,u=eM(i,t,e,r);if(mp+=s?Math.abs(u):-Math.abs(u),s===u>0)for(let c=t;c<e;c+=r)a=pp(c/r|0,i[c],i[c+1],a);else for(let c=e-r;c>=t;c-=r)a=pp(c/r|0,i[c],i[c+1],a);return a&&vo(a,a.next)&&(Mo(a),a=a.next),a}function mr(i,t=i){let e=t===i,r=i,s;do s=!1,r!==r.next&&(_o.size===0||!_o.has(r))&&(vo(r,r.next)||Ie(r.prev,r,r.next)===0)?((e||r===t)&&(t=r.prev),cf=!0,Mo(r),r=r.prev,s=!0):(e||r!==t)&&(r=r.next,s=!e);while(s||r!==t);return t}function fp(i,t,e,r,s){s&&Jy(i,e,r,s);let a=i,u=!1,c=s?Ny(i):!1,d=0;for(;i.prev!==i.next;){let f=i.prev,p=i.next,x=Ie(f,i,p);if(x<0&&(c||(s?ky(i,e,r,s):Oy(i)))){t.push(f.i,i.i,p.i),d-=x,Mo(i),i=p,a=p;continue}if(c=!1,i=p,i===a){if(cf=!1,i=mr(i),cf){a=i;continue}if(!u){i=zy(i,t),a=i,u=!0;continue}Vy(i);break}}gf+=d}function Ny(i){let t=i;do{if(Ie(t.prev,t,t.next)>=0)return!1;t=t.next}while(t!==i);return!0}function Oy(i){let t=i.prev,e=i,r=i.next,s=t.x,a=e.x,u=r.x,c=t.y,d=e.y,f=r.y,p=Math.min(s,a,u),x=Math.min(c,d,f),m=Math.max(s,a,u),v=Math.max(c,d,f),M=r.next;for(;M!==t;){if(M.x>=p&&M.x<=m&&M.y>=x&&M.y<=v&&!(s===M.x&&c===M.y)&&Xl(s,c,a,d,u,f,M.x,M.y)&&Ie(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}function ky(i,t,e,r){let s=i.prev,a=i,u=i.next,c=s.x,d=a.x,f=u.x,p=s.y,x=a.y,m=u.y,v=Math.min(c,d,f),M=Math.min(p,x,m),T=Math.max(c,d,f),y=Math.max(p,x,m),g=pf(v,M,t,e,r),R=pf(T,y,t,e,r),A=i.prevZ;for(;A&&A.z>=g;){if(A.x>=v&&A.x<=T&&A.y>=M&&A.y<=y&&A!==u&&!(c===A.x&&p===A.y)&&Xl(c,p,d,x,f,m,A.x,A.y)&&Ie(A.prev,A,A.next)>=0)return!1;A=A.prevZ}let S=i.nextZ;for(;S&&S.z<=R;){if(S.x>=v&&S.x<=T&&S.y>=M&&S.y<=y&&S!==u&&!(c===S.x&&p===S.y)&&Xl(c,p,d,x,f,m,S.x,S.y)&&Ie(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function zy(i,t){let e=i,r=!1;do{let s=e.prev,a=e.next.next;vp(s,e,e.next,a,!1)&&yo(s,a)&&yo(a,s)&&(t.push(s.i,e.i,a.i),gf+=Math.abs(Ie(s,e,a)),Mo(e),Mo(e.next),e=i=a,r=!0),e=e.next}while(e!==i);return r?mr(e):e}function Vy(i){let t=i;do{let e=t.next.next;for(;e!==t.prev;){if(t.i!==e.i&&jy(t,e)){let r=yp(t,e);t=mr(t,t.next),r=mr(r,r.next),uf.push(r,t);return}e=e.next}t=t.next}while(t!==i)}var ff=!1;function Hy(i,t,e,r){let s=[];for(let a=0,u=t.length;a<u;a++){let c=t[a]*r,d=a<u-1?t[a+1]*r:i.length,f=gp(i,c,d,r,!1);f===f.next&&_o.add(f),s.push($y(f))}s.sort(Gy),qy(i.length/r,t.length),_p(e,e),ff=!0;for(let a=0;a<s.length;a++)e=Wy(s[a],e);return ff=!1,mr(e)}function Gy(i,t){return i.x-t.x||i.y-t.y||(i.next.y-i.y)/(i.next.x-i.x)-(t.next.y-t.y)/(t.next.x-t.x)}function Wy(i,t){let e=Zy(i,t);if(!e)return t;let r=yp(e,i),s=r.next;_p(e,s.next),mr(r.prev,r);let a=e.prev;return Ie(a,e,i)===0&&(a.x-e.x)*(i.x-e.x)+(a.y-e.y)*(i.y-e.y)<0?e:mr(e,e.next)}var xp=16,Fe=new Float64Array(0),ql=0,hf=[],df=[];function qy(i,t){let e=Math.ceil((i+2*t)/xp)+t+2;Fe.length<e*4&&(Fe=new Float64Array(e*4)),ql=0}function _p(i,t){let e=i;do{let r=ql++;hf[r]=e;let s=e.x,a=e.y,u=e.x,c=e.y,d=0;do{let p=e.next;e.z=r,p.x<s&&(s=p.x),p.x>u&&(u=p.x),p.y<a&&(a=p.y),p.y>c&&(c=p.y),e=p}while(++d<xp&&e!==t);df[r]=e;let f=r*4;Fe[f]=s,Fe[f+1]=a,Fe[f+2]=u,Fe[f+3]=c}while(e!==t)}function Xy(i,t){let e=i.z*4;t.x<Fe[e]&&(Fe[e]=t.x),t.y<Fe[e+1]&&(Fe[e+1]=t.y),t.x>Fe[e+2]&&(Fe[e+2]=t.x),t.y>Fe[e+3]&&(Fe[e+3]=t.y)}function hp(i){let t=df[i];for(;t.prev.next!==t;)t=t.next;return df[i]=t,t}function dp(i){let t=hf[i];for(;t.prev.next!==t;)t=t.next;return hf[i]=t,t}function Zy(i,t){let e=t,r=i.x,s=i.y,a=-1/0,u;if(vo(i,e))return e;for(let m=0,v=0;m<ql;m++,v+=4){if(s<Fe[v+1]||s>Fe[v+3]||Fe[v]>r||Fe[v+2]<=a)continue;let M=hp(m);e=dp(m);do{if(vo(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let T=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(T<=r&&T>a&&(a=T,u=e.x<e.next.x?e:e.next,T===r))return u}e=e.next}while(e!==M)}if(!u)return null;let c=u.x,d=u.y,f=Math.min(s,d),p=Math.max(s,d),x=1/0;for(let m=0,v=0;m<ql;m++,v+=4){if(Fe[v+2]<c||Fe[v]>r||Fe[v+3]<f||Fe[v+1]>p)continue;let M=hp(m);e=dp(m);do{if(r>=e.x&&e.x>=c&&r!==e.x&&Xl(s<d?r:a,s,c,d,s<d?a:r,s,e.x,e.y)){let T=Math.abs(s-e.y)/(r-e.x);(yo(e,i)||e.y===s&&e.next.y===s&&e.next.x>r)&&(T<x||T===x&&(e.x>u.x||e.x===u.x&&Yy(u,e)))&&(u=e,x=T)}e=e.next}while(e!==M)}return u}function Yy(i,t){return Ie(i.prev,i,t.prev)<0&&Ie(t.next,i,i.next)<0}var _n=[],as=[],pr=new Uint32Array(0),go=new Uint32Array(0),xo=new Uint32Array(256);function Jy(i,t,e,r){let s=i,a=0;do s.z=pf(s.x,s.y,t,e,r),_n[a++]=s,s=s.next;while(s!==i);Ky(a);let u=null;for(let c=0;c<a;c++){let d=_n[c];d.prevZ=u,u&&(u.nextZ=d),u=d}u.nextZ=null,_n.fill(null,0,a),as.fill(null,0,a)}function Ky(i){if(i<=32){for(let t=1;t<i;t++){let e=_n[t],r=e.z,s=t-1;for(;s>=0&&_n[s].z>r;)_n[s+1]=_n[s],s--;_n[s+1]=e}return}pr.length<i&&(pr=new Uint32Array(i),go=new Uint32Array(i),as=new Array(i));for(let t=0;t<i;t++)pr[t]=_n[t].z;Gl(i,_n,pr,as,go,0),Gl(i,as,go,_n,pr,8),Gl(i,_n,pr,as,go,16),Gl(i,as,go,_n,pr,24)}function Gl(i,t,e,r,s,a){xo.fill(0);for(let c=0;c<i;c++)xo[e[c]>>>a&255]++;let u=0;for(let c=0;c<256;c++){let d=xo[c];xo[c]=u,u+=d}for(let c=0;c<i;c++){let d=e[c],f=xo[d>>>a&255]++;r[f]=t[c],s[f]=d}}function pf(i,t,e,r,s){return i=(i-e)*s|0,t=(t-r)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function $y(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Xl(i,t,e,r,s,a,u,c){return(s-u)*(t-c)>=(i-u)*(a-c)&&(i-u)*(r-c)>=(e-u)*(t-c)&&(e-u)*(a-c)>=(s-u)*(r-c)}function jy(i,t){let e=vo(i,t)&&Ie(i.prev,i,i.next)>0&&Ie(t.prev,t,t.next)>0;return i.next.i!==t.i&&(e||yo(i,t)&&yo(t,i)&&(Ie(i.prev,i,t.prev)!==0||Ie(i,t.prev,t)!==0))&&!Qy(i,t)&&(e||tM(i,t))}function Ie(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function vo(i,t){return i.x===t.x&&i.y===t.y}function vp(i,t,e,r,s=!0){let a=Ie(i,t,e),u=Ie(i,t,r),c=Ie(e,r,i),d=Ie(e,r,t);return(a>0&&u<0||a<0&&u>0)&&(c>0&&d<0||c<0&&d>0)?!0:s?!!(a===0&&Wl(i,e,t)||u===0&&Wl(i,r,t)||c===0&&Wl(e,i,r)||d===0&&Wl(e,t,r)):!1}function Wl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Qy(i,t){let e=Math.min(i.x,t.x),r=Math.max(i.x,t.x),s=Math.min(i.y,t.y),a=Math.max(i.y,t.y),u=i;do{let c=u.next;if(u.x>r&&c.x>r||u.x<e&&c.x<e||u.y>a&&c.y>a||u.y<s&&c.y<s){u=c;continue}if(u.i!==i.i&&c.i!==i.i&&u.i!==t.i&&c.i!==t.i&&vp(u,c,i,t))return!0;u=c}while(u!==i);return!1}function yo(i,t){return Ie(i.prev,i,i.next)<0?Ie(i,t,i.next)>=0&&Ie(i,i.prev,t)>=0:Ie(i,t,i.prev)<0||Ie(i,i.next,t)<0}function tM(i,t){let e=i,r=!1,s=(i.x+t.x)/2,a=(i.y+t.y)/2;do{let u=e.next;e.y>a!=u.y>a&&s<(u.x-e.x)*(a-e.y)/(u.y-e.y)+e.x&&(r=!r),e=u}while(e!==i);return r}function yp(i,t){let e=mf(i.i,i.x,i.y),r=mf(t.i,t.x,t.y),s=i.next,a=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,r.next=e,e.prev=r,a.next=r,r.prev=a,r}function pp(i,t,e,r){let s=mf(i,t,e);return r?(s.next=r.next,s.prev=r,r.next.prev=s,r.next=s):(s.prev=s,s.next=s),s}function Mo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ),ff&&Xy(i.prev,i.next)}function mf(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function eM(i,t,e,r){let s=i[t+1],a=0;for(let u=t,c=e-r;u<e;u+=r)a+=(i[c]-i[u])*(i[u+1]-s+(i[c+1]-s)),c=u;return a}function Yl(i){return()=>((i=Math.imul(i,1664525)+1013904223|0)>>>0)/4294967296}function _f(i){let t=new Xs(i);return t.colorSpace=an,t.wrapS=t.wrapT=Gr,t.anisotropy=4,t}function Mp(i){let t=Gi(256),e=t.getContext("2d");function r(c,d,f,p,x){e.fillStyle=c,e.fillRect(d,f,p,x)}r("#fff9ed",0,0,256,256);for(let c=0;c<256;c+=32)r("#decebe",0,c,256,2);r("#c5b9aa",0,10,256,10),r("#fffdf6",0,0,256,10);let s=i?8:56,a=256-s*2;r("#b4a899",s-9,44,a+18,178),r("#ffffff",s-6,38,a+12,175),r("#314257",s,44,a,164);let u=e.createLinearGradient(0,44,0,206);if(u.addColorStop(0,"#425268"),u.addColorStop(.28,"#7796aa"),u.addColorStop(.9,"#414d61"),e.fillStyle=u,e.fillRect(s+6,49,a-12,155),r("#e8e6d9",126,44,6,160),r("#ece7de",s,95,a,6),!i){for(let c=s-6;c<=s+a+6;c+=14)r("#424652",c,158,3,49);r("#353f4a",s-9,155,a+18,6)}return r("#a99482",s-13,216,a+26,10),r("#fffcf2",s-13,207,a+26,10),_f(t)}var So=class{constructor(){fn(this,"v",[]);fn(this,"c",[]);fn(this,"u",[])}triangle(t,e,r,s,a=[0,0,0,0,0,0]){this.v.push(...t,...e,...r),this.u.push(...a);for(let u=0;u<3;u++)this.c.push(s.r,s.g,s.b)}add(t,e=null){if(!this.v.length)return;let r=new Tn;for(let[s,a,u]of[["position",this.v,3],["color",this.c,3],["uv",this.u,2]])r.setAttribute(s,new Xe(a,u));r.computeVertexNormals(),t.add(new Ue(r,new gi({side:An,vertexColors:!0,map:e})))}},Zl=class{constructor(){fn(this,"old",new So);fn(this,"modern",new So);fn(this,"roof",new So)}house(t,e,r,s,a){let u=Yl(a),c=r>32,d=c?this.modern:this.old,f=c?[13095121,14672603,11255242,15063237]:[15719108,16772046,15784889,16774361,13745063,15188652],p=new ue(f[Math.floor(u()*f.length)]),x=new ue(c?9213338:5398905),m=e+r,v=e+(s||-4),M=[],T=[];for(let A of t){M.length&&T.push(M.length),M.push(...A.slice(0,-1));for(let S=1;S<A.length;S++){let k=function(C,E,O,G){let Q=[F[0],E,F[1]],tt=[D[0],E,D[1]],rt=[D[0],O,D[1]],X=[F[0],O,F[1]],ft=Math.max(1,Math.round(U/3.1)),V=Math.max(1,Math.round((O-E)/3.45));C.triangle(Q,tt,rt,G,[0,0,ft,0,ft,V]),C.triangle(Q,rt,X,G,[0,0,ft,V,0,V])};var R=k;let F=A[S-1],D=A[S],U=Le(F,D);U<.1||(k(U<1.3||r<3?this.roof:d,v,m,p),k(this.roof,m,m+(c?.55:1.6),x))}}let y=xf(M.flat(),T),g=A=>[M[A][0],m+(c?.55:1.6),M[A][1]];for(let A=0;A<y.length;A+=3)this.roof.triangle(g(y[A]),g(y[A+1]),g(y[A+2]),x)}add(t){this.old.add(t,Mp(!1)),this.modern.add(t,Mp(!0)),this.roof.add(t)}},gr=class{constructor(){fn(this,"items",[])}put(t,e,r,s,a,u,c,d=0){let f=new be().makeRotationY(d).scale(new Y(s,a,u)).setPosition(t,e,r);this.items.push([f,new ue(c)])}beam(t,e,r,s){let a=new Y(...t),u=new Y(...e),c=u.clone().sub(a);this.items.push([new be().compose(a.lerp(u,.5),new kn().setFromUnitVectors(new Y(0,1,0),c.clone().normalize()),new Y(r,c.length(),r)),new ue(s)])}add(t,e=new Bi){let r=new rr(e,new gi,this.items.length);this.items.forEach(([s,a],u)=>{r.setMatrixAt(u,s),r.setColorAt(u,a)}),r.computeBoundingSphere(),t.add(r)}};function Sp(i,t,e,r){let s=new gr,a=5849145,u=7885890,c=[[0,61,10],[24,49,9],[57,34,8],[86,24,7],[116,17,6],[160,10,4],[225,6,3],[275,4,2]],d=(f,p,x)=>[t+f*.7-x*.714,e+p,r+f*.714+x*.7];for(let f=1;f<c.length;f++){let[p,x,m]=c[f-1],[v,M,T]=c[f];for(let y of[-1,1])for(let g of[-1,1]){let R=(A,S,F)=>d(y*(x+(M-x)*F)+A*(m+(T-m)*F),p+(v-p)*F,g*(x+(M-x)*F)+S*(m+(T-m)*F));for(let A of[-1,1])for(let S of[-1,1]){s.beam(R(A,S,0),R(A,S,1),m*.21,u);let F=Math.ceil((v-p)/(m*1.35));for(let D=0;D<F;D++){let U=D/F,k=(D+1)/F;s.beam(R(A,S,U),R(-A,S,k),m*.084,a),s.beam(R(A,S,U),R(A,-S,k),m*.084,a),s.beam(R(A,S,U),R(A,-S,U),m*.09,a)}}}}for(let[f,p]of[[57,87],[116,50],[275,19],[281,15]])s.put(t,e+f,r,p,4,p,a,-.795),s.put(t,e+f+3,r,p+1,1,p+1,u,-.795);for(let f=0;f<4;f++){let p=x=>{let m=Math.cos(x)*43,v=40,M=7+Math.sin(x)*42;return f===0?d(m,M,v):f===1?d(m,M,-v):d(f===2?v:-v,M,m)};for(let x=0;x<32;x++){let m=p(x*Math.PI/32),v=p((x+1)*Math.PI/32);s.beam(m,v,2.2,u),s.beam(m,[m[0],56,m[2]],.52,a)}}s.put(t,e+295,r,5,26,5,u),s.put(t,e+318,r,1.6,24,1.6,a),s.add(i)}var xr=920,vf=[48.85826,2.2945];function yf(i){i.traverse(t=>{t instanceof Ue&&(t.geometry.dispose(),t.material.map?.dispose(),t.material.dispose(),t instanceof rr&&t.dispose())}),i.clear()}function wp(i){i.fog=new Gs(16773080,.00225),i.add(new Qs(16775662,11776444,1.86));let t=new eo(16772562,2.06);t.position.set(-60,85,45),i.add(t);let e=new Ue(new Ks(9e3,36,24),new gn({side:Ke,depthWrite:!1,vertexShader:"varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 dir;
 float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
 float noise(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);
 return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1)),u.x),u.y);}
 void main(){
 vec3 d=normalize(dir); float h=max(0.,d.y);
 vec3 high=vec3(.22,.58,.85), horizon=vec3(1.,.943,.848);
 vec3 c=mix(horizon,high,smoothstep(-.04,.48,h)*.86+min(h,.9)*.14);
 vec2 p=d.xz/(h+.035)*3.;
 float cloud=noise(p)*.57+noise(p*2.52)*.28+noise(p*5.1)*.1+noise(p*12.)*.05;
 c=mix(c,vec3(1.,.99,.95),smoothstep(.56,.75,cloud)*smoothstep(.04,.25,h)*.85);
 float v=max(dot(d,normalize(vec3(-.8,.6,.55))),0.);
 c+=vec3(1.,.8,.48)*(.38*pow(v,14.)+.75*pow(v,280.)+smoothstep(.9994,.9996,v));
 gl_FragColor=vec4(c,1.);
 }`}));return e.frustumCulled=!1,e.renderOrder=-1,i.add(e),e}function nM(i,t,e){let r=new Ni(xr,xr,128,128).rotateX(-Math.PI/2),s=r.getAttribute("position");for(let u=0;u<s.count;u++)s.setY(u,t(s.getX(u),s.getZ(u)));r.computeVertexNormals();let a=new gi({map:e});a.onBeforeCompile=u=>{u.vertexShader=`varying vec3 ground;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
ground=position;`),u.fragmentShader=`varying vec3 ground;
`+u.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 vec2 grid = floor(ground.xz*17.);
 float grain=fract(52.982*fract(dot(grid,vec2(.06711056,.00583715))));
 diffuseColor.rgb *= 1.+(grain-.5)*.16*(1.-smoothstep(3.,22.,distance(cameraPosition,ground)));
 `)},i.add(new Ue(r,a))}async function bp(i,t){let e=new Cn(i),r=new hi,[{edges:s,out:a,failed:u},{raw:c,flat:d}]=await Promise.all([lf(e,xr/2+30),up(e)]),f=fo([0,0],s),p=t&&f.edge&&f.gap<85?f.point:[0,0],x=!s.length&&a.some(J=>J.kind==="water")&&!a.some(J=>["landuse","landcover","building"].includes(J.kind)),m=a.some(J=>J.kind==="water"&&J.cls==="ocean"),v=(J,nt)=>x?0:m?Math.max(0,c(J,nt)):c(J,nt),M=v(0,0),T=xr/128;function y(J,nt){let xt=Math.floor(J/T)*T,gt=Math.floor(nt/T)*T,Dt=(J-xt)/T,Yt=(nt-gt)/T,oe=v(xt+T,gt),I=v(xt,gt+T);return(Dt+Yt<=1?v(xt,gt)*(1-Dt-Yt)+oe*Dt+I*Yt:v(xt+T,gt+T)*(Dt+Yt-1)+oe*(1-Yt)+I*(1-Dt))-M}let[g,R]=e.local(vf),A=Math.hypot(g,R)<1100,S=Gi(2048).getContext("2d",{willReadFrequently:!0}),F=2048/xr;S.scale(F,F),S.translate(xr/2,xr/2);let D=a.filter(J=>J.kind==="building").length>28,U=Math.abs(i[0]),k=i[0]>17&&i[0]<32&&i[1]>-16&&i[1]<57,C=!D&&U>69?"#e1e8e6":!D&&k?"#dec898":D?"#d8d1bd":"#acbd70";S.fillStyle=C,S.fillRect(-460,-460,920,920);function E(J){S.beginPath();for(let nt of J){S.moveTo(...nt[0]);for(let xt=1;xt<nt.length;xt++)S.lineTo(...nt[xt])}}function O(J,nt){S.lineWidth=J,S.strokeStyle=nt,S.stroke()}let G=J=>a.filter(nt=>nt.kind===J),Q={sand:"#e6cf97",grass:"#9cbb62",wood:"#739957",forest:"#739957",cemetery:"#91ad63",park:"#9cbb62",pitch:"#8eb769",farmland:"#c7bd72",ice:"#ebf6ff",rock:"#a7a197",wetland:"#8eac82",scrub:"#829d53",residential:"#d8d1bd",commercial:"#d8d1bd",industrial:"#ccc4b6"};for(let J of[...G("landuse"),...G("landcover"),...G("water"),...G("waterway")]){let nt=J.kind.startsWith("water")?"#599fad":Q[J.cls];nt&&(E(J.rings),J.type===3?(S.fillStyle=nt,S.fill("evenodd")):O(3,nt))}let tt=G("transportation").sort((J,nt)=>Number(J.props.layer||0)-Number(nt.props.layer||0)),rt=J=>({motorway:12,trunk:10,primary:10,secondary:9,minor:6,tertiary:7,rail:2.5,service:4,path:J.props.subclass==="pedestrian"?7:2.8})[J.cls]||4;S.lineJoin="round",S.lineCap="round";for(let J of[0,1,2])for(let nt of tt){E(nt.rings);let xt=rt(nt),gt=nt.cls==="path";if(nt.type===3){S.fillStyle="#dbcdb6",S.fill("evenodd");continue}J?J===1?O(xt,gt?"#e4d2b2":nt.cls==="rail"?"#5a5650":"#777b80"):xt>=7&&!gt&&(S.setLineDash([3.5,5]),O(.24,"#eee9ca"),S.setLineDash([])):O(xt+(gt?.7:3.7),gt?"#c4b692":"#b7b2a8")}let X=new gr,ft=new gr,V=new gr,ct=new Zl,vt=J=>y(...J),Et=(J,nt,xt)=>{S.fillStyle="rgba(36,45,51,.22)",S.beginPath(),S.ellipse(J+xt*.5,nt-xt*.5,xt*1.25,xt*.84,-.62,0,Math.PI*2),S.fill()},kt=([J,nt])=>Math.round((J+e.xy[0]*e.scale)/e.scale*1e8)*131+Math.round((nt+e.xy[1]*e.scale)/e.scale*1e8),qt=0;for(let J of G("building")){let nt=J.rings[0];if(nt.length<4)continue;let xt=nt.reduce((w,q)=>w+q[0],0)/nt.length,gt=nt.reduce((w,q)=>w+q[1],0)/nt.length;if(A&&Math.hypot(xt-g,gt-R)<84||Math.abs(nt.slice(1).reduce((w,[q,it],at)=>w+nt[at][0]*it-nt[at][1]*q,0))*.5<7)continue;let Yt=Number(J.props.render_height)||6,oe=Number(J.props.render_min_height)||0;if(Yt<=oe||Yt<1.25)continue;E(J.rings),S.save(),S.fillStyle="#b4a998",S.fill("evenodd"),S.restore(),S.save(),S.translate(Math.min(35,Yt*.55),-Math.min(25,Yt*.41)),E(J.rings),S.fillStyle="rgba(36,47,68,.22)",S.fill("evenodd"),S.restore();let I=vt([xt,gt]);ct.house(J.rings,I,Yt,oe,kt(nt[0])),qt++}ct.add(r);let It=Gi(920).getContext("2d",{willReadFrequently:!0});It.translate(460,460);for(let J of a)if(["water","waterway","building"].includes(J.kind)){It.beginPath();for(let nt of J.rings){It.moveTo(...nt[0]);for(let xt of nt.slice(1))It.lineTo(...xt)}J.type===3?It.fill("evenodd"):It.stroke()}let se=It.getImageData(0,0,920,920).data;function st(J,nt){if(u||Le(J,nt)>245||Le(J,nt)<1||fo(J,s).gap<85&&s.length)return!1;let xt=Math.ceil(Le(J,nt)),gt=y(...J);for(let Dt=0;Dt<=xt;Dt++){let Yt=dr(J,nt,Dt/xt),oe=y(...Yt);if(Math.max(Math.abs(Yt[0]),Math.abs(Yt[1]))>=459||Math.abs(oe-gt)>.77||se[4*(Math.floor(Yt[1]+460)*920+Math.floor(Yt[0]+460))+3])return!1;gt=oe}return!0}let lt=S.getImageData(0,0,2048,2048).data;function Rt(J,nt){let xt=4*(Math.floor((nt+460)*F)*2048+Math.floor((J+460)*F));return[lt[xt],lt[xt+1],lt[xt+2]]}let $t=[6852926,7970880,9745742,5736263,8364352,6719804];function Bt(J,nt,xt,gt){let Dt=y(J,nt),Yt=gt()*6.28;Et(J,nt,xt*.43),ft.put(J,Dt+xt*.235,nt,xt*.048,xt*.56,xt*.048,6900018,Yt);let oe=$t[Math.floor(gt()*$t.length)];X.put(J,Dt+xt*.67,nt,xt*.36,xt*.415,xt*.34,oe,Yt),Math.hypot(J,nt)<210&&(X.put(J+xt*.18,Dt+xt*.63,nt-xt*.115,xt*.245,xt*.275,xt*.235,5404990,Yt+1),X.put(J-xt*.105,Dt+xt*.8,nt+xt*.12,xt*.254,xt*.286,xt*.27,9746251,Yt-.4))}let ee=e.scale/Math.round(40075016686e-3*Math.cos(Math.round(i[0])*Math.PI/180)/9),Be=e.xy[0]*e.scale,N=e.xy[1]*e.scale;for(let J=-(Be%ee)-ee*Math.ceil(450/ee);J<450;J+=ee)for(let nt=-(N%ee)-ee*Math.ceil(450/ee);nt<450;nt+=ee){let xt=Yl(kt([J,nt])),gt=J+ee*xt(),Dt=nt+ee*xt(),[Yt,oe,I]=Rt(gt,Dt);!k&&oe>Yt&&Yt>I&&xt()<(Yt===115?.83:Yt===156?.095:D?.07:.025)&&!(A&&Math.abs((gt-g)*.7+(Dt-R)*.714)<26)&&Bt(gt,Dt,5+6*xt(),xt)}for(let J of tt){if(J.type!==2||["rail","motorway","pier"].includes(J.cls)||J.props.brunnel==="bridge")continue;let nt=J.rings[0],xt=rt(J),gt=J.props.subclass==="pedestrian",Dt=J.cls==="path";for(let Yt=1;Yt<nt.length;Yt++){let oe=nt[Yt-1],I=nt[Yt],w=Le(oe,I),q=Yl(kt(oe));if(w<12)continue;let it=(I[1]-oe[1])/w,at=(oe[0]-I[0])/w;for(let et=6;et<w;et+=gt?10:21){let zt=dr(oe,I,et/w);for(let _t of[-1,1]){let wt=zt[0]+_t*it*(xt*.5+1.8),bt=zt[1]+_t*at*(xt*.5+1.8);if(Math.hypot(wt,bt)>365)continue;let[ht,Tt,Xt]=Rt(wt,bt);if(ht<130||Xt>ht||ht===180||ht===228||Math.hypot(wt-p[0],bt-p[1])<4||se[(Math.floor(bt+460)*920+Math.floor(wt+460))*4+3])continue;let Nt=y(wt,bt);gt||!Dt&&q()<.42?Bt(wt,bt,5.6+q()*3,q):_t===1&&Math.hypot(wt,bt)<180&&(V.put(wt,Nt+1.95,bt,.11,4.2,.11,2506050),V.put(wt,Nt+.25,bt,.25,.55,.25,2309179),V.put(wt,Nt+4.02,bt,.38,.57,.38,16772013),V.put(wt,Nt+4.36,bt,.55,.13,.55,2439998),Et(wt,bt,.43))}}}}if(X.add(r,new Js(1,0)),ft.add(r),V.add(r),A){Sp(r,g,y(g,R),R);let J=r.children.at(-1);J.material.fog=!1}nM(r,y,_f(S.canvas));let ye=new Ni(6300,6300,94,94).rotateX(-Math.PI/2),Kt=ye.getAttribute("position");for(let J=0;J<Kt.count;J++)Kt.setY(J,y(Kt.getX(J),Kt.getZ(J))-Math.max(7,50-Math.hypot(Kt.getX(J),Kt.getZ(J))*.1));return ye.computeVertexNormals(),r.add(new Ue(ye,new gi({color:x?5873581:10200696}))),{root:r,frame:e,h:y,overWater:Rt(...p)[2]===173,crossCountry:st,start:p,edges:s,failed:u,flat:d,count:qt,canvas:S.canvas,paris:A,away:f.edge?f.gap:1/0}}var yi=Hm(Ap(),1);var Wt=i=>document.getElementById(i),Kl=i=>i>999?(i/1e3).toFixed(2)+" km":Math.round(i)+" m",Ep=([i,t])=>i.toFixed(5)+", "+t.toFixed(5);function $l(i){let t=0;for(let e=1;e<i.length;e++)t+=Le(i[e-1],i[e]);return t}var Mf=class extends yi.GridLayer{createTile(t,e){let r=Gi(512),s=r.getContext("2d"),a=Math.min(14,t.z),u=2**(t.z-a);return s.fillStyle="#eeeadd",s.fillRect(0,0,512,512),af(Math.floor(t.x/u),Math.floor(t.y/u),a).then(c=>{let d=[];for(let f of["landcover","landuse","water","waterway","boundary","building","transportation","transportation_name","place"]){let p=c[f];if(!(!p||f==="building"&&t.z<15||f==="transportation_name"&&t.z<14))for(let x=0;x<p.length;x++){let m=p.feature(x),v=m.properties,M=String(v.class);if(f==="boundary"&&Number(v.admin_level)>4||f==="landuse"&&!["park","pitch","cemetery"].includes(M)||f==="transportation"&&["transit","ferry"].includes(M))continue;let T=m.loadGeometry(),y=512*u/m.extent;s.beginPath();for(let g of T){let R=0,A=0;if(g.forEach(({x:S,y:F},D)=>{R=S*y-512*(t.x%u),A=F*y-512*(t.y%u),D?s.lineTo(R,A):s.moveTo(R,A)}),f==="place"||f==="transportation_name"){let S=g[Math.floor(g.length/2)];R=S.x*y-512*(t.x%u),A=S.y*y-512*(t.y%u);let F=String(v.name_en||v.name||"");if(!F||R<Math.min(F.length*5,185)||A<16||R>512-Math.min(F.length*5,185)||A>497||d.some(([D,U])=>Math.abs(R-D)<150&&Math.abs(A-U)<44))continue;s.font=f==="place"?"bold 24px system-ui":"18px system-ui",s.textAlign="center",s.strokeStyle="#fffdf4",s.lineWidth=5,s.strokeText(F,R,A),s.fillStyle="#3c534d",s.fillText(F,R,A),d.push([R,A])}}f==="place"||f==="transportation_name"||(m.type===3?(s.fillStyle=f==="water"?"#95cadb":f==="building"?"#d2cabc":M==="residential"?"#ebe4d8":f==="transportation"?"white":"#b7d5a3",s.fill("evenodd")):(s.strokeStyle=f==="waterway"?"#95cadb":f==="boundary"?"#c3b9ab":M==="path"?"#c8ae88":M==="rail"?"#b4b4ac":"#fff",s.lineWidth=f==="boundary"?2:Math.max(1.25,(M==="path"?2:M==="minor"?5:8)*2**(t.z-15)),s.stroke()))}}e(void 0,r)}).catch(c=>{s.fillStyle="#536858",s.fillText("Map unavailable",180,250),e(c,r)}),r}};function Cp(i,t,e,r){let s=Wt("sheet"),a=Wt("go"),u=document.querySelector("#search input"),c=Wt("results"),d=yi.map("map",{attributionControl:!1,maxZoom:18,minZoom:1,worldCopyJump:!0});new Mf({keepBuffer:1,updateWhenIdle:!0}).addTo(d);let f=yi.circleMarker([0,0],{radius:8,color:"white",weight:3,fillColor:"#185940",fillOpacity:1}).addTo(d),p=yi.circleMarker([0,0],{radius:9,color:"white",weight:3,fillColor:"#ea684b",fillOpacity:1}),x=yi.polyline([],{weight:5,color:"#167653"}).addTo(d),m,v=!0,M=[],T=0,y="";function g(S,F){Wt("selected").textContent=S,Wt("detail").textContent=F}async function R(S,F=""){let D=++T;if(c.hidden=!0,m=S,M=[],y=F||Ep(S),x.setLatLngs([]),p.setLatLng(S).addTo(d),a.disabled=!0,Math.abs(S[0])>85){g("Outside map coverage","Choose a latitude between \u221285\xB0 and 85\xB0.");return}if(v){g(y,F?Ep(S):"Move here and look around"),a.disabled=!1;return}g("Finding a footpath\u2026","Following mapped streets and paths");try{let U=i(),k=r(S),C=k?[U,S]:await cp(U,S);if(D!==T)return;M=C,x.setLatLngs(C),p.setLatLng(M.at(-1));let E=$l(M.map(new Cn(U).local));g(Kl(E)+" walk","About "+Math.max(1,Math.round(E/84))+" min at 1\xD7 \xB7 "+(k?"Off trail":"Snapped to paths")),a.disabled=!1}catch(U){D===T&&g("Try another endpoint",U.message)}}function A(S){T++,v=S,a.disabled=!0,c.hidden=!0,M=[],u.value="",Wt("worldTab").classList.toggle("active",S),Wt("walkTab").classList.toggle("active",!S),Wt("searchWrap").hidden=!S,a.textContent=S?"Go here":"Walk route",g(S?"Where to?":"Choose an endpoint",S?"Search anywhere or tap the map.":"Tap a path within 2 km. The green dot is your start."),s.open||s.showModal(),d.invalidateSize(),d.setView(i(),S?3:16,{animate:!1}),f.setLatLng(i()),p.remove(),x.setLatLngs([])}return d.on("click",S=>{let{lat:F,lng:D}=S.latlng;R([F,Hi(D+180,360)-180])}),a.onclick=()=>{s.close(),v?t(m,y):e(M)},Wt("worldTab").onclick=()=>A(!0),Wt("walkTab").onclick=()=>A(!1),Wt("close").onclick=()=>s.close(),Wt("credits").innerHTML=Wt("credit").innerHTML,Wt("search").onsubmit=async S=>{S.preventDefault(),u.blur();let F=u.value.trim();if(!F)return;let D=F.split(/[,\s]+/).map(Number);if(D.length===2&&D.every(Number.isFinite)){if(Math.abs(D[0])>85||Math.abs(D[1])>180){g("Invalid coordinates","Latitude \xB185\xB0, longitude \xB1180\xB0"),a.disabled=!0;return}d.setView(D,16),R(D);return}let U=++T;c.hidden=!1,c.textContent="Searching\u2026",a.disabled=!0;try{let k=await(await mo("https://photon.komoot.io/api/?limit=6&lang=en&q="+encodeURIComponent(F))).json();if(U!==T)return;c.textContent=k.features.length?"":"No results. Try a city name or coordinates.";for(let{properties:C,geometry:E}of k.features){let O=document.createElement("button"),G=[E.coordinates[1],E.coordinates[0]];O.textContent=[...new Set([C.name,C.city,C.state,C.country].filter(Boolean))].join(", "),O.onclick=()=>{u.value=O.textContent,d.setView(G,16),R(G,[C.name,C.country].filter(Boolean).join(", "))},c.append(O)}}catch{U===T&&(c.textContent="Search unavailable. Tap the map or enter coordinates.")}},A}var iM={Globe2:Zc,ChevronDown:qc,Maximize:Kc,SlidersHorizontal:ef,Expand:Xc,MapIcon:Jc,Footprints:Bl,LocateFixed:Yc,Route:Qc,X:nf,Search:tf,ArrowRight:Wc};document.querySelectorAll("[data-i]").forEach(i=>i.replaceWith(Ul(iM[i.dataset.i])));var _r=Wt("scene"),To=new Ws,Qn=new tn(72,1,.12,10500),rM=wp(To),Dp=Wt("sheet"),Ao=Wt("loading"),wf=Wt("play"),sM=Wt("preview").getContext("2d"),vn=Wt("ticks").getContext("2d"),cs=i=>Wt(i),fs;try{fs=new Dl({canvas:_r,antialias:!0,powerPreference:"high-performance"})}catch(i){throw Wt("loadText").textContent="Wander needs WebGL 2. Try opening this page in Safari or Chrome with hardware acceleration enabled.",i}function Po(){Qn.aspect=innerWidth/innerHeight,Qn.fov=Number(cs("fov").value),Qn.updateProjectionMatrix(),fs.setPixelRatio(Math.min(devicePixelRatio,Number(cs("res").value))),fs.setSize(innerWidth,innerHeight,!1)}Po();window.addEventListener("resize",Po);var rn=[48.85546,2.29847],Eo="Paris, France",De,$e=0,Gn=.13,bo=0,yn=!1,Ro=!0,Mi=1,us=0,bf=0,Ze=[],Wi=0,vr=new Cn(rn),Fp=0,Pp=0,jl=!1,Up=0,Sf=i=>Math.atan2(i[0],-i[1]);function ti(i){Wt("notice").textContent=i,Wt("notice").hidden=!1,clearTimeout(Pp),Pp=window.setTimeout(()=>Wt("notice").hidden=!0,4400)}function yr(){wf.replaceChildren(Ul(Ze.length?yn?$c:jc:Bl),document.createTextNode(Ze.length?yn?"Pause":"Resume":"Start walk")),Wt("progress").hidden=!Ze.length,Wt("pace").textContent=Mi+"\xD7",Ze.length||(Wt("tip").textContent="Drag to look around \xB7 Tap the ground to walk")}function Mr(){try{localStorage.setItem("wander.1",JSON.stringify({pos:rn,name:Eo,yaw:$e,pitch:Gn,speed:Mi,going:Ze.slice(Wi).map(vr.geo)}))}catch{}}function Bp(){Ze=[],yn=!1,us=bf=0,yr()}function Np(){if(Ze.length){let i=vr.local(rn),t=Ze[Wi];return Sf([t[0]-i[0],t[1]-i[1]])}return $e}function Ql(i,t=!1){i.length<2||(rn=i[0],vr=new Cn(rn),Ze=i.map(vr.local),Wi=1,us=bf=$l(Ze),Ro=!0,yn=!t,yr(),Mr())}async function Co(i,t,e=!1,r=!1){let s=++bo;e||(Bp(),Ao.hidden=!1,Wt("loadText").textContent="Building "+t+"\u2026",Wt("retry").hidden=Wt("another").hidden=!0),jl=!0;try{let a=await bp(i,!e&&!r);if(bo!==s){yf(a.root);return}if(De&&(To.remove(De.root),yf(De.root)),tu="",De=a,To.add(a.root),!e){if(Eo=t,rn=a.frame.geo(a.start),Wt("place").textContent=Eo,!r){let c=a.frame.local(vf);if(a.paris)$e=Sf([c[0]-a.start[0],c[1]-a.start[1]]),Gn=Math.min(.58,Math.atan2(130,Le(c,a.start)));else{let d=a.edges.find(f=>Le(a.start,f.a)<15||Le(a.start,f.b)<15);$e=d?Sf([d.b[0]-d.a[0],d.b[1]-d.a[1]]):0,Gn=.045}}Ao.hidden=!0,a.overWater&&a.away>85?ti("Open water. Choose a point on land to walk."):a.away>85?ti("No nearby path. Tap open land for a short off-trail walk."):a.failed||a.flat?ti("Some map or elevation data is unavailable."):a.away>18&&ti("Moved "+Kl(a.away)+" to the nearest path."),r||Mr()}let u=To.fog;u.density=a.count<20?94e-5:.00225}catch(a){if(s!==bo)return;e?(yn=!1,yr(),ti("Terrain unavailable. Paused your walk. Resume to retry."),Up=performance.now()):(Wt("loadText").textContent=a.message,Wt("retry").hidden=Wt("another").hidden=!1,Wt("retry").onclick=()=>Co(i,t))}finally{s===bo&&(jl=!1)}}var oM=Cp(()=>rn,(i,t)=>Co(i,t),Ql,i=>!!De?.crossCountry(De.frame.local(rn),De.frame.local(i)));function eu(i){Wt("settings").hidden=!0,oM(i)}Wt("another").onclick=Wt("explore").onclick=()=>eu(!0);Wt("planner").onclick=Wt("mini").onclick=()=>eu(!1);function Op(i){if(!De)return;if(De.overWater&&De.away>85){eu(!0);return}let{frame:t,edges:e}=De,r=t.local(rn),s=i?[i]:[0,.55,-.55,1.5,-1.5,3].map(a=>[r[0]+Math.sin($e+a)*205,r[1]-Math.cos($e+a)*205]);for(let a of s){if(De.crossCountry(r,a)){Ql([rn,t.geo(a)]),ti("Walking off trail");return}try{let u=Nl(e,r,a);if($l(u)>(i?1:20)){Ql(u.map(t.geo));return}}catch{}}ti("No connected footpath there. Try a different point on the map.")}wf.onclick=()=>{Ze.length?(yn=!yn,yr(),Mr()):Op()};Wt("center").onclick=()=>{Ro=!0,$e=Np(),Gn=.045};Wt("pace").onclick=()=>{Mi=Mi===1?1.5:Mi===1.5?2:Mi===2?.75:1,yr(),Mr()};Wt("prefs").onclick=()=>Wt("settings").hidden=!Wt("settings").hidden;cs("fov").oninput=()=>{Po(),Wt("degrees").textContent=Qn.fov+"\xB0"};cs("res").onchange=Po;Wt("reset").onclick=()=>{cs("fov").value="72",Wt("degrees").textContent="72\xB0",Po(),Wt("center").click(),Wt("settings").hidden=!0};document.fullscreenEnabled||(Wt("full").hidden=!0);Wt("full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();var un=null;_r.onpointerdown=i=>{if(!Wt("settings").hidden){Wt("settings").hidden=!0;return}un||(_r.setPointerCapture(i.pointerId),un={x:i.clientX,y:i.clientY,a:$e,p:Gn,id:i.pointerId})};_r.onpointermove=i=>{if(!un||un.id!==i.pointerId)return;let t=i.clientX-un.x,e=i.clientY-un.y;Math.hypot(t,e)<4||(Ro=!1,$e=un.a-t*.0046,Gn=Sc.clamp(un.p+e*.0046,-1.36,1.48))};_r.onpointercancel=()=>un=null;_r.onpointerup=i=>{if(!un||un.id!==i.pointerId)return;let t=Math.hypot(i.clientX-un.x,i.clientY-un.y)<5;if(un=null,t&&De){let e=new no;e.setFromCamera(new he(i.clientX/innerWidth*2-1,1-i.clientY/innerHeight*2),Qn);let r=e.intersectObjects(De.root.children,!1)[0];if(!r||r.distance>260||!r.object.geometry.getAttribute("normal")||r.point.y-De.h(r.point.x,r.point.z)>.9){ti("Tap a nearby path, or plan a longer walk on the map.");return}Op([r.point.x,r.point.z])}};window.addEventListener("keydown",i=>{Dp.open||!Ao.hidden||(i.key==="Escape"&&(Wt("settings").hidden=!0),i.code==="Space"&&(i.preventDefault(),wf.click()),i.key.toLowerCase()==="m"&&eu(!1),(i.key==="ArrowLeft"||i.key==="ArrowRight")&&(Ro=!1,$e+=i.key==="ArrowLeft"?-.1:.1))});function aM(i){if(!yn||!Ze.length)return;let t=i*Mi*1.4;for(;t>0&&Wi<Ze.length;){let e=vr.local(rn),r=Ze[Wi],s=Le(e,r),a=Math.min(t,s);rn=vr.geo(dr(e,r,s?a/s:1)),t-=a,us-=a,Fp+=a,a>=s&&Wi++}if(Wi>=Ze.length){Bp(),ti("You\u2019ve arrived. Choose another path to keep exploring."),Mr();return}if(Ro&&!un){let e=Np()-$e;$e+=Math.atan2(Math.sin(e),Math.cos(e))*(1-Math.exp(-i*3)),Gn+=(.045-Gn)*(1-Math.exp(-i*.8))}}function lM(i,t){if(!De)return;let e=sM;if(e.save(),e.clearRect(0,0,420,420),e.translate(210,210),e.scale(1.6,1.6),e.translate(-i,-t),e.drawImage(De.canvas,-460,-460,920,920),Ze.length){e.strokeStyle="#105e48",e.lineWidth=4,e.beginPath(),e.moveTo(i,t);for(let r=Wi;r<Ze.length;r++)e.lineTo(...De.frame.local(vr.geo(Ze[r])));e.stroke(),Wt("fill").style.width=100*(1-us/bf)+"%",Wt("tip").textContent=(yn?"Walking":"Paused")+" \xB7 "+Kl(us)+" \xB7 "+Math.ceil(us/84/Mi)+" min"}e.restore(),e.save(),e.translate(210,210),e.rotate($e),e.beginPath(),e.moveTo(0,-29),e.lineTo(20,21),e.lineTo(0,13),e.lineTo(-20,21),e.closePath(),e.fillStyle="#135b47",e.strokeStyle="#fff",e.lineWidth=8,e.lineJoin="round",e.stroke(),e.fill(),e.restore(),vn.clearRect(0,0,480,88),vn.fillStyle="#fff",vn.textAlign="center";for(let r=0;r<72;r++){let s=Hi(r*5-$e/co+180,360)-180;if(Math.abs(s)>49)continue;let a=240+s*4.9;vn.globalAlpha=Math.min(1,(49-Math.abs(s))/12),r%9===0&&(vn.font="bold 23px system-ui",vn.fillText(["N","NE","E","SE","S","SW","W","NW"][r/9],a,33)),vn.fillRect(a-1,42,2,r%3?7:15)}vn.globalAlpha=1,vn.beginPath(),vn.moveTo(240,60),vn.lineTo(231,76),vn.lineTo(249,76),vn.fill()}var wo=fs.getContext(),ls=null;_r.addEventListener("webglcontextrestored",()=>{tu="",ls=null});var tu="",Rp=0,Lp=0,Ip=0;function kp(i){requestAnimationFrame(kp);let t=Math.min(.15,(i-Rp)/1e3);if(Rp=i,!De||!Ao.hidden||Dp.open||document.hidden)return;aM(t);let[e,r]=De.frame.local(rn),s=Math.hypot(e,r);s>140&&!jl&&i-Up>3500&&yn&&Co(rn,Eo,!0),s>320&&yn&&(yn=!1,yr(),ti("Waiting for terrain. Resume when ready."));let a=yn&&cs("motion").checked?.024*Math.sin(Fp*8.6):0;Qn.position.set(e,De.h(e,r)+1.72+a,r),Qn.rotation.set(Gn,-$e,0,"YXZ"),rM.position.copy(Qn.position),i-Lp>66&&(lM(e,r),Lp=i),i-Ip>4e3&&!jl&&(Mr(),Ip=i);let u=[e,r,$e,Gn,a,bo,Qn.fov,innerWidth,innerHeight,fs.getPixelRatio()].join(",");if(u!==tu){if(ls&&wo.clientWaitSync(ls,0,0)===wo.TIMEOUT_EXPIRED)return;ls&&wo.deleteSync(ls),fs.render(To,Qn),tu=u,ls=wo.fenceSync(wo.SYNC_GPU_COMMANDS_COMPLETE,0)}}window.addEventListener("pagehide",()=>{De&&Ao.hidden&&Mr()});async function uM(){let i;try{i=JSON.parse(localStorage.getItem("wander.1")||"null")}catch{}i?.pos?.length===2?($e=i.yaw,Gn=i.pitch,Mi=i.speed,await Co(i.pos,i.name,!1,!0),De&&i.going?.length&&Ql([rn,...i.going],!0)):await Co(rn,Eo),yr()}requestAnimationFrame(kp);uM();})();
/*! For license information please see wander.js.LEGAL.txt */
