"use strict";var d=function(e,r){return function(){try{return r||e((r={exports:{}}).exports,r),r.exports}catch(i){throw r=0,i}}};var v=d(function(j,c){"use strict";function O(e,r,i,t,n,a,u){return e>>>=0,r>>>=0,i>>>=0,t>>>=0,n[u]=(e|i)>>>0,n[u+a]=(r|t)>>>0,n}c.exports=O});var p=d(function(k,o){"use strict";var R=require("@stdlib/array-uint32"),g=require("@stdlib/number-uint64-base-to-words").assign,W=require("@stdlib/number-uint64-ctor").of,m=v(),s=new R(6);function C(e,r){return g(e,s,1,0),g(r,s,1,2),m(s[0],s[1],s[2],s[3],s,1,4),W(s[4],s[5])}o.exports=C});var f=d(function(z,x){"use strict";var E=v();function K(e,r,i,t,n,a,u,y,A){return E(e[i],e[i+r],t[a],t[a+n],u,y,A),u}x.exports=K});var w=require("@stdlib/utils-define-nonenumerable-read-only-property"),q=p(),P=v(),S=f();w(q,"assign",P);w(q,"strided",S);module.exports=q;
/**
* @license Apache-2.0
*
* Copyright (c) 2026 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
//# sourceMappingURL=index.js.map
