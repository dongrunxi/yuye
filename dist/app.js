(()=>{var zt=(i,e)=>()=>(i&&(e=i(i=0)),e);var fd=(i,e)=>()=>(e||i((e={exports:{}}).exports,e),e.exports);function oi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[t&63|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function Zt(i,e,t){return Math.max(e,Math.min(t,i))}function yh(i,e){return(i%e+e)%e}function qd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Zd(i,e,t){return i!==e?(t-i)/(e-i):0}function Sr(i,e,t){return(1-t)*i+t*e}function $d(i,e,t,n){return Sr(i,e,1-Math.exp(-t*n))}function Kd(i,e=1){return e-Math.abs(yh(i,e*2)-e)}function Jd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Qd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function jd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function ep(i,e){return i+Math.random()*(e-i)}function tp(i){return i*(.5-Math.random())}function np(i){i!==void 0&&(p0=i);let e=p0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ip(i){return i*Er}function sp(i){return i*Cr}function rp(i){return(i&i-1)===0&&i!==0}function op(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ap(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function lp(i,e,t,n,s){let o=Math.cos,r=Math.sin,a=o(t/2),c=r(t/2),l=o((e+n)/2),h=r((e+n)/2),f=o((e-n)/2),u=r((e-n)/2),d=o((n-e)/2),p=r((n-e)/2);switch(s){case"XYX":i.set(a*h,c*f,c*u,a*l);break;case"YZY":i.set(c*u,a*h,c*f,a*l);break;case"ZXZ":i.set(c*f,c*u,a*h,a*l);break;case"XZX":i.set(a*h,c*p,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*p,a*l);break;case"ZYZ":i.set(c*p,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Kn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Et(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function Df(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Xo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cp(){let i=Xo("canvas");return i.style.display="block",i}function Bo(i){i in m0||(m0[i]=!0,console.warn(i))}function hp(i,e,t){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:n()}}setTimeout(o,t)})}function fp(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function up(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}function Ys(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function nl(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function il(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?bc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function rl(i,e,t,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){es.fromArray(i,o);let a=s.x*Math.abs(es.x)+s.y*Math.abs(es.y)+s.z*Math.abs(es.z),c=e.dot(es),l=t.dot(es),h=n.dot(es);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}function _l(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function Tp(i,e,t,n,s,o,r,a){let c;if(e.side===yn?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,e.side===Fi,a),c===null)return null;yo.copy(a),yo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(yo);return l<t.near||l>t.far?null:{distance:l,point:yo.clone(),object:i}}function _o(i,e,t,n,s,o,r,a,c,l){i.getVertexPosition(a,uo),i.getVertexPosition(c,po),i.getVertexPosition(l,mo);let h=Tp(i,e,t,n,uo,po,mo,C0);if(h){let f=new w;Oi.getBarycoord(C0,uo,po,mo,f),s&&(h.uv=Oi.getInterpolatedAttribute(s,a,c,l,f,new le)),o&&(h.uv1=Oi.getInterpolatedAttribute(o,a,c,l,f,new le)),r&&(h.normal=Oi.getInterpolatedAttribute(r,a,c,l,f,new w),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new w,materialIndex:0};Oi.getNormal(uo,po,mo,u.normal),h.face=u,h.barycoord=f}return h}function js(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function xn(i){let e={};for(let t=0;t<i.length;t++){let n=js(i[t]);for(let s in n)e[s]=n[s]}return e}function wp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Uf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}function Hf(){let i=null,e=!1,t=null,n=null;function s(o,r){t(o,r),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){i=o}}}function Ip(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){let p=f[u],y=f[d];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++u,f[u]=y)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){let y=f[d];i.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}function u1(i,e,t,n,s,o,r){let a=new Pe(0),c=o===!0?0:1,l,h,f=null,u=0,d=null;function p(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?t:e).get(_)),_}function y(x){let _=!1,v=p(x);v===null?g(a,c):v&&v.isColor&&(g(v,1),_=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,_){let v=p(_);v&&(v.isCubeTexture||v.mapping===Ma)?(h===void 0&&(h=new V(new Ie(1,1,1),new bt({name:"BackgroundCubeMaterial",uniforms:js(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),is.copy(_.backgroundRotation),is.x*=-1,is.y*=-1,is.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(f1.makeRotationFromEuler(is)),h.material.toneMapped=dt.getTransfer(v.colorSpace)!==Rt,(f!==v||u!==v.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=v,u=v.version,d=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new V(new ft(2,2),new bt({name:"BackgroundMaterial",uniforms:js(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=dt.getTransfer(v.colorSpace)!==Rt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||u!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=v,u=v.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function g(x,_){x.getRGB(xo,Uf(i)),n.buffers.color.setClear(xo.r,xo.g,xo.b,_,r)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),c=_,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,g(a,c)},render:y,addToRenderList:m}}function d1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),o=s,r=!1;function a(b,E,O,U,B){let C=!1,D=f(U,O,E);o!==D&&(o=D,l(o.object)),C=d(b,U,O,B),C&&p(b,U,O,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(C||r)&&(r=!1,v(b,E,O,U),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function f(b,E,O){let U=O.wireframe===!0,B=n[b.id];B===void 0&&(B={},n[b.id]=B);let C=B[E.id];C===void 0&&(C={},B[E.id]=C);let D=C[U];return D===void 0&&(D=u(c()),C[U]=D),D}function u(b){let E=[],O=[],U=[];for(let B=0;B<t;B++)E[B]=0,O[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:O,attributeDivisors:U,object:b,attributes:{},index:null}}function d(b,E,O,U){let B=o.attributes,C=E.attributes,D=0,N=O.getAttributes();for(let H in N)if(N[H].location>=0){let k=B[H],ce=C[H];if(ce===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(ce=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(ce=b.instanceColor)),k===void 0||k.attribute!==ce||ce&&k.data!==ce.data)return!0;D++}return o.attributesNum!==D||o.index!==U}function p(b,E,O,U){let B={},C=E.attributes,D=0,N=O.getAttributes();for(let H in N)if(N[H].location>=0){let k=C[H];k===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(k=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(k=b.instanceColor));let ce={};ce.attribute=k,k&&k.data&&(ce.data=k.data),B[H]=ce,D++}o.attributes=B,o.attributesNum=D,o.index=U}function y(){let b=o.newAttributes;for(let E=0,O=b.length;E<O;E++)b[E]=0}function m(b){g(b,0)}function g(b,E){let O=o.newAttributes,U=o.enabledAttributes,B=o.attributeDivisors;O[b]=1,U[b]===0&&(i.enableVertexAttribArray(b),U[b]=1),B[b]!==E&&(i.vertexAttribDivisor(b,E),B[b]=E)}function x(){let b=o.newAttributes,E=o.enabledAttributes;for(let O=0,U=E.length;O<U;O++)E[O]!==b[O]&&(i.disableVertexAttribArray(O),E[O]=0)}function _(b,E,O,U,B,C,D){D===!0?i.vertexAttribIPointer(b,E,O,B,C):i.vertexAttribPointer(b,E,O,U,B,C)}function v(b,E,O,U){y();let B=U.attributes,C=O.getAttributes(),D=E.defaultAttributeValues;for(let N in C){let H=C[N];if(H.location>=0){let Z=B[N];if(Z===void 0&&(N==="instanceMatrix"&&b.instanceMatrix&&(Z=b.instanceMatrix),N==="instanceColor"&&b.instanceColor&&(Z=b.instanceColor)),Z!==void 0){let k=Z.normalized,ce=Z.itemSize,G=e.get(Z);if(G===void 0)continue;let ae=G.buffer,F=G.type,W=G.bytesPerElement,ne=F===i.INT||F===i.UNSIGNED_INT||Z.gpuType===hh;if(Z.isInterleavedBufferAttribute){let J=Z.data,Re=J.stride,ie=Z.offset;if(J.isInstancedInterleavedBuffer){for(let ye=0;ye<H.locationSize;ye++)g(H.location+ye,J.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ye=0;ye<H.locationSize;ye++)m(H.location+ye);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let ye=0;ye<H.locationSize;ye++)_(H.location+ye,ce/H.locationSize,F,k,Re*W,(ie+ce/H.locationSize*ye)*W,ne)}else{if(Z.isInstancedBufferAttribute){for(let J=0;J<H.locationSize;J++)g(H.location+J,Z.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let J=0;J<H.locationSize;J++)m(H.location+J);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let J=0;J<H.locationSize;J++)_(H.location+J,ce/H.locationSize,F,k,ce*W,ce/H.locationSize*J*W,ne)}}else if(D!==void 0){let k=D[N];if(k!==void 0)switch(k.length){case 2:i.vertexAttrib2fv(H.location,k);break;case 3:i.vertexAttrib3fv(H.location,k);break;case 4:i.vertexAttrib4fv(H.location,k);break;default:i.vertexAttrib1fv(H.location,k)}}}}x()}function P(){T();for(let b in n){let E=n[b];for(let O in E){let U=E[O];for(let B in U)h(U[B].object),delete U[B];delete E[O]}delete n[b]}}function S(b){if(n[b.id]===void 0)return;let E=n[b.id];for(let O in E){let U=E[O];for(let B in U)h(U[B].object),delete U[B];delete E[O]}delete n[b.id]}function A(b){for(let E in n){let O=n[E];if(O[b.id]===void 0)continue;let U=O[b.id];for(let B in U)h(U[B].object),delete U[B];delete O[b.id]}}function T(){z(),r=!0,o!==s&&(o=s,l(o.object))}function z(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:z,dispose:P,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:y,enableAttribute:m,disableUnusedAttributes:x}}function p1(i,e,t){let n;function s(l){n=l}function o(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function r(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),t.update(h,n,f))}function a(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let d=0;for(let p=0;p<f;p++)d+=h[p];t.update(d,n,1)}function c(l,h,f,u){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)r(l[p],h[p],u[p]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,f);let p=0;for(let y=0;y<f;y++)p+=h[y];for(let y=0;y<u.length;y++)t.update(p,n,u[y])}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function m1(i,e,t,n){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(A){return!(A!==Jn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let T=A===bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Mi&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==xi&&!T)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(u===!0){let A=e.get("EXT_clip_control");A.clipControlEXT(A.LOWER_LEFT_EXT,A.ZERO_TO_ONE_EXT)}let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=p>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:P,maxSamples:S}}function g1(i){let e=this,t=null,n=0,s=!1,o=!1,r=new Nn,a=new st,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||o&&!m)o?h(null):l();else{let x=o?0:n,_=x*4,v=g.clippingState||null;c.value=v,v=h(p,u,_,d);for(let P=0;P!==_;++P)v[P]=t[P];g.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,p){let y=f!==null?f.length:0,m=null;if(y!==0){if(m=c.value,p!==!0||m===null){let g=d+y*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let _=0,v=d;_!==y;++_,v+=4)r.copy(f[_]).applyMatrix4(x,a),r.normal.toArray(m,v),m[v+3]=r.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function y1(i){let e=new WeakMap;function t(r,a){return a===Wl?r.mapping=$s:a===Xl&&(r.mapping=Ks),r}function n(r){if(r&&r.isTexture){let a=r.mapping;if(a===Wl||a===Xl)if(e.has(r)){let c=e.get(r).texture;return t(c,r.mapping)}else{let c=r.image;if(c&&c.height>0){let l=new Tc(c.height);return l.fromEquirectangularTexture(i,r),e.set(r,l),r.addEventListener("dispose",s),t(l.texture,r.mapping)}else return null}}return r}function s(r){let a=r.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function o(){e=new WeakMap}return{get:n,dispose:o}}function _1(i){let e=[],t=[],n=[],s=i,o=i-Vs+1+L0.length;for(let r=0;r<o;r++){let a=Math.pow(2,s);t.push(a);let c=1/a;r>i-Vs?c=L0[r-i+Vs-1]:r===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,p=6,y=3,m=2,g=1,x=new Float32Array(y*p*d),_=new Float32Array(m*p*d),v=new Float32Array(g*p*d);for(let S=0;S<d;S++){let A=S%3*2/3-1,T=S>2?0:-1,z=[A,T,0,A+2/3,T,0,A+2/3,T+1,0,A,T,0,A+2/3,T+1,0,A,T+1,0];x.set(z,y*p*S),_.set(u,m*p*S);let b=[S,S,S,S,S,S];v.set(b,g*p*S)}let P=new xt;P.setAttribute("position",new Ut(x,y)),P.setAttribute("uv",new Ut(_,m)),P.setAttribute("faceIndex",new Ut(v,g)),e.push(P),s>Vs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function U0(i,e,t){let n=new Kt(i,e,t);return n.texture.mapping=Ma,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function bo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function v1(i,e,t){let n=new Float32Array(as),s=new w(0,1,0);return new bt({name:"SphericalGaussianBlur",defines:{n:as,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:_h(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function H0(){return new bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_h(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function O0(){return new bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_h(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ri,depthTest:!1,depthWrite:!1})}function _h(){return`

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
	`}function x1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Wl||c===Xl,h=c===$s||c===Ks;if(l||h){let f=e.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new jo(i)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new jo(i)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",o),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function o(a){let c=a.target;c.removeEventListener("dispose",o);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function b1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Bo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function M1(i,e,t,n){let s={},o=new WeakMap;function r(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let p in u.attributes)e.remove(u.attributes[p]);for(let p in u.morphAttributes){let y=u.morphAttributes[p];for(let m=0,g=y.length;m<g;m++)e.remove(y[m])}u.removeEventListener("dispose",r),delete s[u.id];let d=o.get(u);d&&(e.remove(d),o.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,t.memory.geometries++),u}function c(f){let u=f.attributes;for(let p in u)e.update(u[p],i.ARRAY_BUFFER);let d=f.morphAttributes;for(let p in d){let y=d[p];for(let m=0,g=y.length;m<g;m++)e.update(y[m],i.ARRAY_BUFFER)}}function l(f){let u=[],d=f.index,p=f.attributes.position,y=0;if(d!==null){let x=d.array;y=d.version;for(let _=0,v=x.length;_<v;_+=3){let P=x[_+0],S=x[_+1],A=x[_+2];u.push(P,S,S,A,A,P)}}else if(p!==void 0){let x=p.array;y=p.version;for(let _=0,v=x.length/3-1;_<v;_+=3){let P=_+0,S=_+1,A=_+2;u.push(P,S,S,A,A,P)}}else return;let m=new(Df(u)?Ko:$o)(u,1);m.version=y;let g=o.get(f);g&&e.remove(g),o.set(f,m)}function h(f){let u=o.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&l(f)}else l(f);return o.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function E1(i,e,t){let n;function s(u){n=u}let o,r;function a(u){o=u.type,r=u.bytesPerElement}function c(u,d){i.drawElements(n,d,o,u*r),t.update(d,n,1)}function l(u,d,p){p!==0&&(i.drawElementsInstanced(n,d,o,u*r,p),t.update(d,n,p))}function h(u,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,o,u,0,p);let m=0;for(let g=0;g<p;g++)m+=d[g];t.update(m,n,1)}function f(u,d,p,y){if(p===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<u.length;g++)l(u[g]/r,d[g],y[g]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,o,u,0,y,0,p);let g=0;for(let x=0;x<p;x++)g+=d[x];for(let x=0;x<y.length;x++)t.update(g,n,y[x])}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function S1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=a*(o/3);break;case i.LINES:t.lines+=a*(o/2);break;case i.LINE_STRIP:t.lines+=a*(o-1);break;case i.LINE_LOOP:t.lines+=a*o;break;case i.POINTS:t.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function T1(i,e,t){let n=new WeakMap,s=new mt;function o(r,a,c){let l=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let z=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",z)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),y===!0&&(_=3);let v=a.attributes.position.count*_,P=1;v>e.maxTextureSize&&(P=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let S=new Float32Array(v*P*4*f),A=new qo(S,v,P,f);A.type=xi,A.needsUpdate=!0;let T=_*4;for(let b=0;b<f;b++){let E=m[b],O=g[b],U=x[b],B=v*P*4*b;for(let C=0;C<E.count;C++){let D=C*T;d===!0&&(s.fromBufferAttribute(E,C),S[B+D+0]=s.x,S[B+D+1]=s.y,S[B+D+2]=s.z,S[B+D+3]=0),p===!0&&(s.fromBufferAttribute(O,C),S[B+D+4]=s.x,S[B+D+5]=s.y,S[B+D+6]=s.z,S[B+D+7]=0),y===!0&&(s.fromBufferAttribute(U,C),S[B+D+8]=s.x,S[B+D+9]=s.y,S[B+D+10]=s.z,S[B+D+11]=U.itemSize===4?s.w:1)}}u={count:f,texture:A,size:new le(v,P)},n.set(a,u),a.addEventListener("dispose",z)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let d=0;for(let y=0;y<l.length;y++)d+=l[y];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:o}}function w1(i,e,t,n){let s=new WeakMap;function o(c){let l=n.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==l&&(e.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function r(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:o,dispose:r}}function sr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,o=B0[s];if(o===void 0&&(o=new Float32Array(s),B0[s]=o),e!==0){n.toArray(o,0);for(let r=1,a=0;r!==e;++r)a+=t,i[r].toArray(o,a)}return o}function Jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Sa(i,e){let t=F0[e];t===void 0&&(t=new Int32Array(e),F0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function R1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function A1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2fv(this.addr,e),Qt(t,e)}}function C1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;i.uniform3fv(this.addr,e),Qt(t,e)}}function P1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4fv(this.addr,e),Qt(t,e)}}function I1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,n))return;V0.set(n),i.uniformMatrix2fv(this.addr,!1,V0),Qt(t,n)}}function L1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,n))return;G0.set(n),i.uniformMatrix3fv(this.addr,!1,G0),Qt(t,n)}}function D1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,n))return;k0.set(n),i.uniformMatrix4fv(this.addr,!1,k0),Qt(t,n)}}function N1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function U1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2iv(this.addr,e),Qt(t,e)}}function H1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3iv(this.addr,e),Qt(t,e)}}function O1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4iv(this.addr,e),Qt(t,e)}}function z1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function B1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2uiv(this.addr,e),Qt(t,e)}}function F1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3uiv(this.addr,e),Qt(t,e)}}function k1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4uiv(this.addr,e),Qt(t,e)}}function G1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(z0.compareFunction=Lf,o=z0):o=Of,t.setTexture2D(e||o,s)}function V1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Bf,s)}function W1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Ff,s)}function X1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||zf,s)}function Y1(i){switch(i){case 5126:return R1;case 35664:return A1;case 35665:return C1;case 35666:return P1;case 35674:return I1;case 35675:return L1;case 35676:return D1;case 5124:case 35670:return N1;case 35667:case 35671:return U1;case 35668:case 35672:return H1;case 35669:case 35673:return O1;case 5125:return z1;case 36294:return B1;case 36295:return F1;case 36296:return k1;case 35678:case 36198:case 36298:case 36306:case 35682:return G1;case 35679:case 36299:case 36307:return V1;case 35680:case 36300:case 36308:case 36293:return W1;case 36289:case 36303:case 36311:case 36292:return X1}}function q1(i,e){i.uniform1fv(this.addr,e)}function Z1(i,e){let t=sr(e,this.size,2);i.uniform2fv(this.addr,t)}function $1(i,e){let t=sr(e,this.size,3);i.uniform3fv(this.addr,t)}function K1(i,e){let t=sr(e,this.size,4);i.uniform4fv(this.addr,t)}function J1(i,e){let t=sr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Q1(i,e){let t=sr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function j1(i,e){let t=sr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function e2(i,e){i.uniform1iv(this.addr,e)}function t2(i,e){i.uniform2iv(this.addr,e)}function n2(i,e){i.uniform3iv(this.addr,e)}function i2(i,e){i.uniform4iv(this.addr,e)}function s2(i,e){i.uniform1uiv(this.addr,e)}function r2(i,e){i.uniform2uiv(this.addr,e)}function o2(i,e){i.uniform3uiv(this.addr,e)}function a2(i,e){i.uniform4uiv(this.addr,e)}function l2(i,e,t){let n=this.cache,s=e.length,o=Sa(t,s);Jt(n,o)||(i.uniform1iv(this.addr,o),Qt(n,o));for(let r=0;r!==s;++r)t.setTexture2D(e[r]||Of,o[r])}function c2(i,e,t){let n=this.cache,s=e.length,o=Sa(t,s);Jt(n,o)||(i.uniform1iv(this.addr,o),Qt(n,o));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||Bf,o[r])}function h2(i,e,t){let n=this.cache,s=e.length,o=Sa(t,s);Jt(n,o)||(i.uniform1iv(this.addr,o),Qt(n,o));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||Ff,o[r])}function f2(i,e,t){let n=this.cache,s=e.length,o=Sa(t,s);Jt(n,o)||(i.uniform1iv(this.addr,o),Qt(n,o));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||zf,o[r])}function u2(i){switch(i){case 5126:return q1;case 35664:return Z1;case 35665:return $1;case 35666:return K1;case 35674:return J1;case 35675:return Q1;case 35676:return j1;case 5124:case 35670:return e2;case 35667:case 35671:return t2;case 35668:case 35672:return n2;case 35669:case 35673:return i2;case 5125:return s2;case 36294:return r2;case 36295:return o2;case 36296:return a2;case 35678:case 36198:case 36298:case 36306:case 35682:return l2;case 35679:case 36299:case 36307:return c2;case 35680:case 36300:case 36308:case 36293:return h2;case 36289:case 36303:case 36311:case 36292:return f2}}function W0(i,e){i.seq.push(e),i.map[e.id]=e}function d2(i,e,t){let n=i.name,s=n.length;for(Rl.lastIndex=0;;){let o=Rl.exec(n),r=Rl.lastIndex,a=o[1],c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){W0(t,l===void 0?new wc(a,i,e):new Rc(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Ac(a),W0(t,f)),t=f}}}function X0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function g2(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let r=s;r<o;r++){let a=r+1;n.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return n.join(`
`)}function y2(i){let e=dt.getPrimaries(dt.workingColorSpace),t=dt.getPrimaries(i),n;switch(e===t?n="":e===Vo&&t===Go?n="LinearDisplayP3ToLinearSRGB":e===Go&&t===Vo&&(n="LinearSRGBToLinearDisplayP3"),i){case Vi:case Ea:return[n,"LinearTransferOETF"];case gn:case gh:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Y0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let r=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+g2(i.getShaderSource(e),r)}else return s}function _2(i,e){let t=y2(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function v2(i,e){let t;switch(e){case rh:t="Linear";break;case oh:t="Reinhard";break;case ah:t="Cineon";break;case Wr:t="ACESFilmic";break;case lh:t="AgX";break;case ch:t="Neutral";break;case Ud:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function x2(){dt.getLuminanceCoefficients(Mo);let i=Mo.x.toFixed(4),e=Mo.y.toFixed(4),t=Mo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function b2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mr).join(`
`)}function M2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function E2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let o=i.getActiveAttrib(e,s),r=o.name,a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),t[r]={type:o.type,location:i.getAttribLocation(e,r),locationSize:a}}return t}function Mr(i){return i!==""}function q0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Z0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Cc(i){return i.replace(S2,w2)}function w2(i,e){let t=it[e];if(t===void 0){let n=T2.get(e);if(n!==void 0)t=it[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Cc(t)}function $0(i){return i.replace(R2,A2)}function A2(i,e,t,n){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function K0(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function C2(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===_f?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===pd?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===_i&&(e="SHADOWMAP_TYPE_VSM"),e}function P2(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case $s:case Ks:e="ENVMAP_TYPE_CUBE";break;case Ma:e="ENVMAP_TYPE_CUBE_UV";break}return e}function I2(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ks:e="ENVMAP_MODE_REFRACTION";break}return e}function L2(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case vf:e="ENVMAP_BLENDING_MULTIPLY";break;case Dd:e="ENVMAP_BLENDING_MIX";break;case Nd:e="ENVMAP_BLENDING_ADD";break}return e}function D2(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function N2(i,e,t,n){let s=i.getContext(),o=t.defines,r=t.vertexShader,a=t.fragmentShader,c=C2(t),l=P2(t),h=I2(t),f=L2(t),u=D2(t),d=b2(t),p=M2(o),y=s.createProgram(),m,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Mr).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Mr).join(`
`),g.length>0&&(g+=`
`)):(m=[K0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mr).join(`
`),g=[K0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zi?"#define TONE_MAPPING":"",t.toneMapping!==zi?it.tonemapping_pars_fragment:"",t.toneMapping!==zi?v2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,_2("linearToOutputTexel",t.outputColorSpace),x2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Mr).join(`
`)),r=Cc(r),r=q0(r,t),r=Z0(r,t),a=Cc(a),a=q0(a,t),a=Z0(a,t),r=$0(r),a=$0(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===d0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===d0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=x+m+r,v=x+g+a,P=X0(s,s.VERTEX_SHADER,_),S=X0(s,s.FRAGMENT_SHADER,v);s.attachShader(y,P),s.attachShader(y,S),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function A(E){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(y).trim(),U=s.getShaderInfoLog(P).trim(),B=s.getShaderInfoLog(S).trim(),C=!0,D=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(C=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,P,S);else{let N=Y0(s,P,"vertex"),H=Y0(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+O+`
`+N+`
`+H)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(U===""||B==="")&&(D=!1);D&&(E.diagnostics={runnable:C,programLog:O,vertexShader:{log:U,prefix:m},fragmentShader:{log:B,prefix:g}})}s.deleteShader(P),s.deleteShader(S),T=new qs(s,y),z=E2(s,y)}let T;this.getUniforms=function(){return T===void 0&&A(this),T};let z;this.getAttributes=function(){return z===void 0&&A(this),z};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(y,p2)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=m2++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=P,this.fragmentShader=S,this}function H2(i,e,t,n,s,o,r){let a=new Zo,c=new Pc,l=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.reverseDepthBuffer,d=s.vertexTextures,p=s.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,E,O,U,B){let C=U.fog,D=B.geometry,N=b.isMeshStandardMaterial?U.environment:null,H=(b.isMeshStandardMaterial?t:e).get(b.envMap||N),Z=H&&H.mapping===Ma?H.image.height:null,k=y[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let ce=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,G=ce!==void 0?ce.length:0,ae=0;D.morphAttributes.position!==void 0&&(ae=1),D.morphAttributes.normal!==void 0&&(ae=2),D.morphAttributes.color!==void 0&&(ae=3);let F,W,ne,J;if(k){let En=ii[k];F=En.vertexShader,W=En.fragmentShader}else F=b.vertexShader,W=b.fragmentShader,c.update(b),ne=c.getVertexShaderID(b),J=c.getFragmentShaderID(b);let Re=i.getRenderTarget(),ie=B.isInstancedMesh===!0,ye=B.isBatchedMesh===!0,_e=!!b.map,K=!!b.matcap,M=!!H,j=!!b.aoMap,fe=!!b.lightMap,te=!!b.bumpMap,ve=!!b.normalMap,De=!!b.displacementMap,Ee=!!b.emissiveMap,L=!!b.metalnessMap,R=!!b.roughnessMap,$=b.anisotropy>0,he=b.clearcoat>0,me=b.dispersion>0,ue=b.iridescence>0,Se=b.sheen>0,we=b.transmission>0,be=$&&!!b.anisotropyMap,$e=he&&!!b.clearcoatMap,xe=he&&!!b.clearcoatNormalMap,Ue=he&&!!b.clearcoatRoughnessMap,Ze=ue&&!!b.iridescenceMap,ze=ue&&!!b.iridescenceThicknessMap,Te=Se&&!!b.sheenColorMap,rt=Se&&!!b.sheenRoughnessMap,et=!!b.specularMap,It=!!b.specularColorMap,X=!!b.specularIntensityMap,Be=we&&!!b.transmissionMap,oe=we&&!!b.thicknessMap,ge=!!b.gradientMap,He=!!b.alphaMap,Fe=b.alphaTest>0,ht=!!b.alphaHash,Yt=!!b.extensions,Mn=zi;b.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(Mn=i.toneMapping);let pt={shaderID:k,shaderType:b.type,shaderName:b.name,vertexShader:F,fragmentShader:W,defines:b.defines,customVertexShaderID:ne,customFragmentShaderID:J,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:ye,batchingColor:ye&&B._colorsTexture!==null,instancing:ie,instancingColor:ie&&B.instanceColor!==null,instancingMorph:ie&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Re===null?i.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:Vi,alphaToCoverage:!!b.alphaToCoverage,map:_e,matcap:K,envMap:M,envMapMode:M&&H.mapping,envMapCubeUVHeight:Z,aoMap:j,lightMap:fe,bumpMap:te,normalMap:ve,displacementMap:d&&De,emissiveMap:Ee,normalMapObjectSpace:ve&&b.normalMapType===Bd,normalMapTangentSpace:ve&&b.normalMapType===If,metalnessMap:L,roughnessMap:R,anisotropy:$,anisotropyMap:be,clearcoat:he,clearcoatMap:$e,clearcoatNormalMap:xe,clearcoatRoughnessMap:Ue,dispersion:me,iridescence:ue,iridescenceMap:Ze,iridescenceThicknessMap:ze,sheen:Se,sheenColorMap:Te,sheenRoughnessMap:rt,specularMap:et,specularColorMap:It,specularIntensityMap:X,transmission:we,transmissionMap:Be,thicknessMap:oe,gradientMap:ge,opaque:b.transparent===!1&&b.blending===Vn&&b.alphaToCoverage===!1,alphaMap:He,alphaTest:Fe,alphaHash:ht,combine:b.combine,mapUv:_e&&m(b.map.channel),aoMapUv:j&&m(b.aoMap.channel),lightMapUv:fe&&m(b.lightMap.channel),bumpMapUv:te&&m(b.bumpMap.channel),normalMapUv:ve&&m(b.normalMap.channel),displacementMapUv:De&&m(b.displacementMap.channel),emissiveMapUv:Ee&&m(b.emissiveMap.channel),metalnessMapUv:L&&m(b.metalnessMap.channel),roughnessMapUv:R&&m(b.roughnessMap.channel),anisotropyMapUv:be&&m(b.anisotropyMap.channel),clearcoatMapUv:$e&&m(b.clearcoatMap.channel),clearcoatNormalMapUv:xe&&m(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ue&&m(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ze&&m(b.iridescenceMap.channel),iridescenceThicknessMapUv:ze&&m(b.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&m(b.sheenColorMap.channel),sheenRoughnessMapUv:rt&&m(b.sheenRoughnessMap.channel),specularMapUv:et&&m(b.specularMap.channel),specularColorMapUv:It&&m(b.specularColorMap.channel),specularIntensityMapUv:X&&m(b.specularIntensityMap.channel),transmissionMapUv:Be&&m(b.transmissionMap.channel),thicknessMapUv:oe&&m(b.thicknessMap.channel),alphaMapUv:He&&m(b.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ve||$),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!D.attributes.uv&&(_e||He),fog:!!C,useFog:b.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:u,skinning:B.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:ae,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:Mn,decodeVideoTexture:_e&&b.map.isVideoTexture===!0&&dt.getTransfer(b.map.colorSpace)===Rt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===vt,flipSided:b.side===yn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Yt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&b.extensions.multiDraw===!0||ye)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return pt.vertexUv1s=l.has(1),pt.vertexUv2s=l.has(2),pt.vertexUv3s=l.has(3),l.clear(),pt}function x(b){let E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(let O in b.defines)E.push(O),E.push(b.defines[O]);return b.isRawShaderMaterial===!1&&(_(E,b),v(E,b),E.push(i.outputColorSpace)),E.push(b.customProgramCacheKey),E.join()}function _(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapCubeUVHeight),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.morphAttributeCount),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbes),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function v(b,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reverseDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.alphaToCoverage&&a.enable(20),b.push(a.mask)}function P(b){let E=y[b.type],O;if(E){let U=ii[E];O=li.clone(U.uniforms)}else O=b.uniforms;return O}function S(b,E){let O;for(let U=0,B=h.length;U<B;U++){let C=h[U];if(C.cacheKey===E){O=C,++O.usedTimes;break}}return O===void 0&&(O=new N2(i,E,b,o),h.push(O)),O}function A(b){if(--b.usedTimes===0){let E=h.indexOf(b);h[E]=h[h.length-1],h.pop(),b.destroy()}}function T(b){c.remove(b)}function z(){c.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:P,acquireProgram:S,releaseProgram:A,releaseShaderCache:T,programs:h,dispose:z}}function O2(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:o}}function z2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function J0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Q0(){let i=[],e=0,t=[],n=[],s=[];function o(){e=0,t.length=0,n.length=0,s.length=0}function r(f,u,d,p,y,m){let g=i[e];return g===void 0?(g={id:f.id,object:f,geometry:u,material:d,groupOrder:p,renderOrder:f.renderOrder,z:y,group:m},i[e]=g):(g.id=f.id,g.object=f,g.geometry=u,g.material=d,g.groupOrder=p,g.renderOrder=f.renderOrder,g.z=y,g.group=m),e++,g}function a(f,u,d,p,y,m){let g=r(f,u,d,p,y,m);d.transmission>0?n.push(g):d.transparent===!0?s.push(g):t.push(g)}function c(f,u,d,p,y,m){let g=r(f,u,d,p,y,m);d.transmission>0?n.unshift(g):d.transparent===!0?s.unshift(g):t.unshift(g)}function l(f,u){t.length>1&&t.sort(f||z2),n.length>1&&n.sort(u||J0),s.length>1&&s.sort(u||J0)}function h(){for(let f=e,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:h,sort:l}}function B2(){let i=new WeakMap;function e(n,s){let o=i.get(n),r;return o===void 0?(r=new Q0,i.set(n,[r])):s>=o.length?(r=new Q0,o.push(r)):r=o[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function F2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new w,color:new Pe};break;case"SpotLight":t={position:new w,direction:new w,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new w,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new w,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new w,halfWidth:new w,halfHeight:new w};break}return i[e.id]=t,t}}}function k2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function V2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function W2(i){let e=new F2,t=k2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new w);let s=new w,o=new tt,r=new tt;function a(l){let h=0,f=0,u=0;for(let z=0;z<9;z++)n.probe[z].set(0,0,0);let d=0,p=0,y=0,m=0,g=0,x=0,_=0,v=0,P=0,S=0,A=0;l.sort(V2);for(let z=0,b=l.length;z<b;z++){let E=l[z],O=E.color,U=E.intensity,B=E.distance,C=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=O.r*U,f+=O.g*U,u+=O.b*U;else if(E.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(E.sh.coefficients[D],U);A++}else if(E.isDirectionalLight){let D=e.get(E);if(D.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let N=E.shadow,H=t.get(E);H.shadowIntensity=N.intensity,H.shadowBias=N.bias,H.shadowNormalBias=N.normalBias,H.shadowRadius=N.radius,H.shadowMapSize=N.mapSize,n.directionalShadow[d]=H,n.directionalShadowMap[d]=C,n.directionalShadowMatrix[d]=E.shadow.matrix,x++}n.directional[d]=D,d++}else if(E.isSpotLight){let D=e.get(E);D.position.setFromMatrixPosition(E.matrixWorld),D.color.copy(O).multiplyScalar(U),D.distance=B,D.coneCos=Math.cos(E.angle),D.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),D.decay=E.decay,n.spot[y]=D;let N=E.shadow;if(E.map&&(n.spotLightMap[P]=E.map,P++,N.updateMatrices(E),E.castShadow&&S++),n.spotLightMatrix[y]=N.matrix,E.castShadow){let H=t.get(E);H.shadowIntensity=N.intensity,H.shadowBias=N.bias,H.shadowNormalBias=N.normalBias,H.shadowRadius=N.radius,H.shadowMapSize=N.mapSize,n.spotShadow[y]=H,n.spotShadowMap[y]=C,v++}y++}else if(E.isRectAreaLight){let D=e.get(E);D.color.copy(O).multiplyScalar(U),D.halfWidth.set(E.width*.5,0,0),D.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=D,m++}else if(E.isPointLight){let D=e.get(E);if(D.color.copy(E.color).multiplyScalar(E.intensity),D.distance=E.distance,D.decay=E.decay,E.castShadow){let N=E.shadow,H=t.get(E);H.shadowIntensity=N.intensity,H.shadowBias=N.bias,H.shadowNormalBias=N.normalBias,H.shadowRadius=N.radius,H.shadowMapSize=N.mapSize,H.shadowCameraNear=N.camera.near,H.shadowCameraFar=N.camera.far,n.pointShadow[p]=H,n.pointShadowMap[p]=C,n.pointShadowMatrix[p]=E.shadow.matrix,_++}n.point[p]=D,p++}else if(E.isHemisphereLight){let D=e.get(E);D.skyColor.copy(E.color).multiplyScalar(U),D.groundColor.copy(E.groundColor).multiplyScalar(U),n.hemi[g]=D,g++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let T=n.hash;(T.directionalLength!==d||T.pointLength!==p||T.spotLength!==y||T.rectAreaLength!==m||T.hemiLength!==g||T.numDirectionalShadows!==x||T.numPointShadows!==_||T.numSpotShadows!==v||T.numSpotMaps!==P||T.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=y,n.rectArea.length=m,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+P-S,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=A,T.directionalLength=d,T.pointLength=p,T.spotLength=y,T.rectAreaLength=m,T.hemiLength=g,T.numDirectionalShadows=x,T.numPointShadows=_,T.numSpotShadows=v,T.numSpotMaps=P,T.numLightProbes=A,n.version=G2++)}function c(l,h){let f=0,u=0,d=0,p=0,y=0,m=h.matrixWorldInverse;for(let g=0,x=l.length;g<x;g++){let _=l[g];if(_.isDirectionalLight){let v=n.directional[f];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(_.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(_.isRectAreaLight){let v=n.rectArea[p];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),r.identity(),o.copy(_.matrixWorld),o.premultiply(m),r.extractRotation(o),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(r),v.halfHeight.applyMatrix4(r),p++}else if(_.isPointLight){let v=n.point[u];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),u++}else if(_.isHemisphereLight){let v=n.hemi[y];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),y++}}}return{setup:a,setupView:c,state:n}}function j0(i){let e=new W2(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function o(h){t.push(h)}function r(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function X2(i){let e=new WeakMap;function t(s,o=0){let r=e.get(s),a;return r===void 0?(a=new j0(i),e.set(s,[a])):o>=r.length?(a=new j0(i),r.push(a)):a=r[o],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function Z2(i,e,t){let n=new Pr,s=new le,o=new le,r=new mt,a=new Lc({depthPacking:zd}),c=new Dc,l={},h=t.maxTextureSize,f={[Fi]:yn,[yn]:Fi,[vt]:vt},u=new bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:Y2,fragmentShader:q2}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new xt;p.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new V(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_f;let g=this.type;this.render=function(S,A,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let z=i.getRenderTarget(),b=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),O=i.state;O.setBlending(ri),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let U=g!==_i&&this.type===_i,B=g===_i&&this.type!==_i;for(let C=0,D=S.length;C<D;C++){let N=S[C],H=N.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let Z=H.getFrameExtents();if(s.multiply(Z),o.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/Z.x),s.x=o.x*Z.x,H.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/Z.y),s.y=o.y*Z.y,H.mapSize.y=o.y)),H.map===null||U===!0||B===!0){let ce=this.type!==_i?{minFilter:Gn,magFilter:Gn}:{};H.map!==null&&H.map.dispose(),H.map=new Kt(s.x,s.y,ce),H.map.texture.name=N.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let k=H.getViewportCount();for(let ce=0;ce<k;ce++){let G=H.getViewport(ce);r.set(o.x*G.x,o.y*G.y,o.x*G.z,o.y*G.w),O.viewport(r),H.updateMatrices(N,ce),n=H.getFrustum(),v(A,T,H.camera,N,this.type)}H.isPointLightShadow!==!0&&this.type===_i&&x(H,T),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(z,b,E)};function x(S,A){let T=e.update(y);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Kt(s.x,s.y)),u.uniforms.shadow_pass.value=S.map.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(A,null,T,u,y,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(A,null,T,d,y,null)}function _(S,A,T,z){let b=null,E=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(E!==void 0)b=E;else if(b=T.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let O=b.uuid,U=A.uuid,B=l[O];B===void 0&&(B={},l[O]=B);let C=B[U];C===void 0&&(C=b.clone(),B[U]=C,A.addEventListener("dispose",P)),b=C}if(b.visible=A.visible,b.wireframe=A.wireframe,z===_i?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:f[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,T.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let O=i.properties.get(b);O.light=T}return b}function v(S,A,T,z,b){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===_i)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let U=e.update(S),B=S.material;if(Array.isArray(B)){let C=U.groups;for(let D=0,N=C.length;D<N;D++){let H=C[D],Z=B[H.materialIndex];if(Z&&Z.visible){let k=_(S,Z,z,b);S.onBeforeShadow(i,S,A,T,U,k,H),i.renderBufferDirect(T,null,U,k,S,H),S.onAfterShadow(i,S,A,T,U,k,H)}}}else if(B.visible){let C=_(S,B,z,b);S.onBeforeShadow(i,S,A,T,U,C,null),i.renderBufferDirect(T,null,U,C,S,null),S.onAfterShadow(i,S,A,T,U,C,null)}}let O=S.children;for(let U=0,B=O.length;U<B;U++)v(O[U],A,T,z,b)}function P(S){S.target.removeEventListener("dispose",P);for(let T in l){let z=l[T],b=S.target.uuid;b in z&&(z[b].dispose(),delete z[b])}}}function K2(i){function e(){let X=!1,Be=new mt,oe=null,ge=new mt(0,0,0,0);return{setMask:function(He){oe!==He&&!X&&(i.colorMask(He,He,He,He),oe=He)},setLocked:function(He){X=He},setClear:function(He,Fe,ht,Yt,Mn){Mn===!0&&(He*=Yt,Fe*=Yt,ht*=Yt),Be.set(He,Fe,ht,Yt),ge.equals(Be)===!1&&(i.clearColor(He,Fe,ht,Yt),ge.copy(Be))},reset:function(){X=!1,oe=null,ge.set(-1,0,0,0)}}}function t(){let X=!1,Be=!1,oe=null,ge=null,He=null;return{setReversed:function(Fe){Be=Fe},setTest:function(Fe){Fe?ne(i.DEPTH_TEST):J(i.DEPTH_TEST)},setMask:function(Fe){oe!==Fe&&!X&&(i.depthMask(Fe),oe=Fe)},setFunc:function(Fe){if(Be&&(Fe=$2[Fe]),ge!==Fe){switch(Fe){case Ol:i.depthFunc(i.NEVER);break;case zl:i.depthFunc(i.ALWAYS);break;case Bl:i.depthFunc(i.LESS);break;case Zs:i.depthFunc(i.LEQUAL);break;case Fl:i.depthFunc(i.EQUAL);break;case kl:i.depthFunc(i.GEQUAL);break;case Gl:i.depthFunc(i.GREATER);break;case Vl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ge=Fe}},setLocked:function(Fe){X=Fe},setClear:function(Fe){He!==Fe&&(i.clearDepth(Fe),He=Fe)},reset:function(){X=!1,oe=null,ge=null,He=null}}}function n(){let X=!1,Be=null,oe=null,ge=null,He=null,Fe=null,ht=null,Yt=null,Mn=null;return{setTest:function(pt){X||(pt?ne(i.STENCIL_TEST):J(i.STENCIL_TEST))},setMask:function(pt){Be!==pt&&!X&&(i.stencilMask(pt),Be=pt)},setFunc:function(pt,En,ui){(oe!==pt||ge!==En||He!==ui)&&(i.stencilFunc(pt,En,ui),oe=pt,ge=En,He=ui)},setOp:function(pt,En,ui){(Fe!==pt||ht!==En||Yt!==ui)&&(i.stencilOp(pt,En,ui),Fe=pt,ht=En,Yt=ui)},setLocked:function(pt){X=pt},setClear:function(pt){Mn!==pt&&(i.clearStencil(pt),Mn=pt)},reset:function(){X=!1,Be=null,oe=null,ge=null,He=null,Fe=null,ht=null,Yt=null,Mn=null}}}let s=new e,o=new t,r=new n,a=new WeakMap,c=new WeakMap,l={},h={},f=new WeakMap,u=[],d=null,p=!1,y=null,m=null,g=null,x=null,_=null,v=null,P=null,S=new Pe(0,0,0),A=0,T=!1,z=null,b=null,E=null,O=null,U=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),C=!1,D=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(N)[1]),C=D>=1):N.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),C=D>=2);let H=null,Z={},k=i.getParameter(i.SCISSOR_BOX),ce=i.getParameter(i.VIEWPORT),G=new mt().fromArray(k),ae=new mt().fromArray(ce);function F(X,Be,oe,ge){let He=new Uint8Array(4),Fe=i.createTexture();i.bindTexture(X,Fe),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ht=0;ht<oe;ht++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(Be,0,i.RGBA,1,1,ge,0,i.RGBA,i.UNSIGNED_BYTE,He):i.texImage2D(Be+ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,He);return Fe}let W={};W[i.TEXTURE_2D]=F(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=F(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=F(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=F(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),r.setClear(0),ne(i.DEPTH_TEST),o.setFunc(Zs),fe(!1),te(o0),ne(i.CULL_FACE),M(ri);function ne(X){l[X]!==!0&&(i.enable(X),l[X]=!0)}function J(X){l[X]!==!1&&(i.disable(X),l[X]=!1)}function Re(X,Be){return h[X]!==Be?(i.bindFramebuffer(X,Be),h[X]=Be,X===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Be),X===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Be),!0):!1}function ie(X,Be){let oe=u,ge=!1;if(X){oe=f.get(Be),oe===void 0&&(oe=[],f.set(Be,oe));let He=X.textures;if(oe.length!==He.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let Fe=0,ht=He.length;Fe<ht;Fe++)oe[Fe]=i.COLOR_ATTACHMENT0+Fe;oe.length=He.length,ge=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,ge=!0);ge&&i.drawBuffers(oe)}function ye(X){return d!==X?(i.useProgram(X),d=X,!0):!1}let _e={[os]:i.FUNC_ADD,[gd]:i.FUNC_SUBTRACT,[yd]:i.FUNC_REVERSE_SUBTRACT};_e[_d]=i.MIN,_e[vd]=i.MAX;let K={[xd]:i.ZERO,[bd]:i.ONE,[Md]:i.SRC_COLOR,[Ul]:i.SRC_ALPHA,[Ad]:i.SRC_ALPHA_SATURATE,[wd]:i.DST_COLOR,[Sd]:i.DST_ALPHA,[Ed]:i.ONE_MINUS_SRC_COLOR,[Hl]:i.ONE_MINUS_SRC_ALPHA,[Rd]:i.ONE_MINUS_DST_COLOR,[Td]:i.ONE_MINUS_DST_ALPHA,[Cd]:i.CONSTANT_COLOR,[Pd]:i.ONE_MINUS_CONSTANT_COLOR,[Id]:i.CONSTANT_ALPHA,[Ld]:i.ONE_MINUS_CONSTANT_ALPHA};function M(X,Be,oe,ge,He,Fe,ht,Yt,Mn,pt){if(X===ri){p===!0&&(J(i.BLEND),p=!1);return}if(p===!1&&(ne(i.BLEND),p=!0),X!==md){if(X!==y||pt!==T){if((m!==os||_!==os)&&(i.blendEquation(i.FUNC_ADD),m=os,_=os),pt)switch(X){case Vn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sn:i.blendFunc(i.ONE,i.ONE);break;case a0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case l0:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Vn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case a0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case l0:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}g=null,x=null,v=null,P=null,S.set(0,0,0),A=0,y=X,T=pt}return}He=He||Be,Fe=Fe||oe,ht=ht||ge,(Be!==m||He!==_)&&(i.blendEquationSeparate(_e[Be],_e[He]),m=Be,_=He),(oe!==g||ge!==x||Fe!==v||ht!==P)&&(i.blendFuncSeparate(K[oe],K[ge],K[Fe],K[ht]),g=oe,x=ge,v=Fe,P=ht),(Yt.equals(S)===!1||Mn!==A)&&(i.blendColor(Yt.r,Yt.g,Yt.b,Mn),S.copy(Yt),A=Mn),y=X,T=!1}function j(X,Be){X.side===vt?J(i.CULL_FACE):ne(i.CULL_FACE);let oe=X.side===yn;Be&&(oe=!oe),fe(oe),X.blending===Vn&&X.transparent===!1?M(ri):M(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),s.setMask(X.colorWrite);let ge=X.stencilWrite;r.setTest(ge),ge&&(r.setMask(X.stencilWriteMask),r.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),r.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),De(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?ne(i.SAMPLE_ALPHA_TO_COVERAGE):J(i.SAMPLE_ALPHA_TO_COVERAGE)}function fe(X){z!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),z=X)}function te(X){X!==ud?(ne(i.CULL_FACE),X!==b&&(X===o0?i.cullFace(i.BACK):X===dd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):J(i.CULL_FACE),b=X}function ve(X){X!==E&&(C&&i.lineWidth(X),E=X)}function De(X,Be,oe){X?(ne(i.POLYGON_OFFSET_FILL),(O!==Be||U!==oe)&&(i.polygonOffset(Be,oe),O=Be,U=oe)):J(i.POLYGON_OFFSET_FILL)}function Ee(X){X?ne(i.SCISSOR_TEST):J(i.SCISSOR_TEST)}function L(X){X===void 0&&(X=i.TEXTURE0+B-1),H!==X&&(i.activeTexture(X),H=X)}function R(X,Be,oe){oe===void 0&&(H===null?oe=i.TEXTURE0+B-1:oe=H);let ge=Z[oe];ge===void 0&&(ge={type:void 0,texture:void 0},Z[oe]=ge),(ge.type!==X||ge.texture!==Be)&&(H!==oe&&(i.activeTexture(oe),H=oe),i.bindTexture(X,Be||W[X]),ge.type=X,ge.texture=Be)}function $(){let X=Z[H];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function he(){try{i.compressedTexImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function me(){try{i.compressedTexImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ue(){try{i.texSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Se(){try{i.texSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function we(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function be(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function $e(){try{i.texStorage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function xe(){try{i.texStorage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ue(){try{i.texImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ze(){try{i.texImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ze(X){G.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),G.copy(X))}function Te(X){ae.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),ae.copy(X))}function rt(X,Be){let oe=c.get(Be);oe===void 0&&(oe=new WeakMap,c.set(Be,oe));let ge=oe.get(X);ge===void 0&&(ge=i.getUniformBlockIndex(Be,X.name),oe.set(X,ge))}function et(X,Be){let ge=c.get(Be).get(X);a.get(Be)!==ge&&(i.uniformBlockBinding(Be,ge,X.__bindingPointIndex),a.set(Be,ge))}function It(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},H=null,Z={},h={},f=new WeakMap,u=[],d=null,p=!1,y=null,m=null,g=null,x=null,_=null,v=null,P=null,S=new Pe(0,0,0),A=0,T=!1,z=null,b=null,E=null,O=null,U=null,G.set(0,0,i.canvas.width,i.canvas.height),ae.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),r.reset()}return{buffers:{color:s,depth:o,stencil:r},enable:ne,disable:J,bindFramebuffer:Re,drawBuffers:ie,useProgram:ye,setBlending:M,setMaterial:j,setFlipSided:fe,setCullFace:te,setLineWidth:ve,setPolygonOffset:De,setScissorTest:Ee,activeTexture:L,bindTexture:R,unbindTexture:$,compressedTexImage2D:he,compressedTexImage3D:me,texImage2D:Ue,texImage3D:Ze,updateUBOMapping:rt,uniformBlockBinding:et,texStorage2D:$e,texStorage3D:xe,texSubImage2D:ue,texSubImage3D:Se,compressedTexSubImage2D:we,compressedTexSubImage3D:be,scissor:ze,viewport:Te,reset:It}}function ef(i,e,t,n){let s=J2(n);switch(t){case Sf:return i*e;case wf:return i*e;case Rf:return i*e*2;case Af:return i*e/s.components*s.byteLength;case dh:return i*e/s.components*s.byteLength;case Cf:return i*e*2/s.components*s.byteLength;case ph:return i*e*2/s.components*s.byteLength;case Tf:return i*e*3/s.components*s.byteLength;case Jn:return i*e*4/s.components*s.byteLength;case mh:return i*e*4/s.components*s.byteLength;case No:case Uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ho:case Oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zl:case Kl:return Math.max(i,16)*Math.max(e,8)/4;case ql:case $l:return Math.max(i,8)*Math.max(e,8)/2;case Jl:case Ql:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ec:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case nc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ic:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case sc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case rc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case oc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ac:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case lc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case cc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case hc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case fc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case uc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case dc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case zo:case pc:case mc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Pf:case gc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case yc:case _c:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function J2(i){switch(i){case Mi:case bf:return{byteLength:1,components:1};case Ar:case Mf:case bn:return{byteLength:2,components:1};case fh:case uh:return{byteLength:2,components:4};case ls:case hh:case xi:return{byteLength:4,components:1};case Ef:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Q2(i,e,t,n,s,o,r){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new le,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,R){return d?new OffscreenCanvas(L,R):Xo("canvas")}function y(L,R,$){let he=1,me=Ee(L);if((me.width>$||me.height>$)&&(he=$/Math.max(me.width,me.height)),he<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ue=Math.floor(he*me.width),Se=Math.floor(he*me.height);f===void 0&&(f=p(ue,Se));let we=R?p(ue,Se):f;return we.width=ue,we.height=Se,we.getContext("2d").drawImage(L,0,0,ue,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+ue+"x"+Se+")."),we}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),L;return L}function m(L){return L.generateMipmaps&&L.minFilter!==Gn&&L.minFilter!==Un}function g(L){i.generateMipmap(L)}function x(L,R,$,he,me=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ue=R;if(R===i.RED&&($===i.FLOAT&&(ue=i.R32F),$===i.HALF_FLOAT&&(ue=i.R16F),$===i.UNSIGNED_BYTE&&(ue=i.R8)),R===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(ue=i.R8UI),$===i.UNSIGNED_SHORT&&(ue=i.R16UI),$===i.UNSIGNED_INT&&(ue=i.R32UI),$===i.BYTE&&(ue=i.R8I),$===i.SHORT&&(ue=i.R16I),$===i.INT&&(ue=i.R32I)),R===i.RG&&($===i.FLOAT&&(ue=i.RG32F),$===i.HALF_FLOAT&&(ue=i.RG16F),$===i.UNSIGNED_BYTE&&(ue=i.RG8)),R===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(ue=i.RG8UI),$===i.UNSIGNED_SHORT&&(ue=i.RG16UI),$===i.UNSIGNED_INT&&(ue=i.RG32UI),$===i.BYTE&&(ue=i.RG8I),$===i.SHORT&&(ue=i.RG16I),$===i.INT&&(ue=i.RG32I)),R===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(ue=i.RGB8UI),$===i.UNSIGNED_SHORT&&(ue=i.RGB16UI),$===i.UNSIGNED_INT&&(ue=i.RGB32UI),$===i.BYTE&&(ue=i.RGB8I),$===i.SHORT&&(ue=i.RGB16I),$===i.INT&&(ue=i.RGB32I)),R===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(ue=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(ue=i.RGBA16UI),$===i.UNSIGNED_INT&&(ue=i.RGBA32UI),$===i.BYTE&&(ue=i.RGBA8I),$===i.SHORT&&(ue=i.RGBA16I),$===i.INT&&(ue=i.RGBA32I)),R===i.RGB&&$===i.UNSIGNED_INT_5_9_9_9_REV&&(ue=i.RGB9_E5),R===i.RGBA){let Se=me?ko:dt.getTransfer(he);$===i.FLOAT&&(ue=i.RGBA32F),$===i.HALF_FLOAT&&(ue=i.RGBA16F),$===i.UNSIGNED_BYTE&&(ue=Se===Rt?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(ue=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(ue=i.RGB5_A1)}return(ue===i.R16F||ue===i.R32F||ue===i.RG16F||ue===i.RG32F||ue===i.RGBA16F||ue===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function _(L,R){let $;return L?R===null||R===ls||R===Js?$=i.DEPTH24_STENCIL8:R===xi?$=i.DEPTH32F_STENCIL8:R===Ar&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===ls||R===Js?$=i.DEPTH_COMPONENT24:R===xi?$=i.DEPTH_COMPONENT32F:R===Ar&&($=i.DEPTH_COMPONENT16),$}function v(L,R){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Gn&&L.minFilter!==Un?Math.log2(Math.max(R.width,R.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?R.mipmaps.length:1}function P(L){let R=L.target;R.removeEventListener("dispose",P),A(R),R.isVideoTexture&&h.delete(R)}function S(L){let R=L.target;R.removeEventListener("dispose",S),z(R)}function A(L){let R=n.get(L);if(R.__webglInit===void 0)return;let $=L.source,he=u.get($);if(he){let me=he[R.__cacheKey];me.usedTimes--,me.usedTimes===0&&T(L),Object.keys(he).length===0&&u.delete($)}n.remove(L)}function T(L){let R=n.get(L);i.deleteTexture(R.__webglTexture);let $=L.source,he=u.get($);delete he[R.__cacheKey],r.memory.textures--}function z(L){let R=n.get(L);if(L.depthTexture&&L.depthTexture.dispose(),L.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(R.__webglFramebuffer[he]))for(let me=0;me<R.__webglFramebuffer[he].length;me++)i.deleteFramebuffer(R.__webglFramebuffer[he][me]);else i.deleteFramebuffer(R.__webglFramebuffer[he]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[he])}else{if(Array.isArray(R.__webglFramebuffer))for(let he=0;he<R.__webglFramebuffer.length;he++)i.deleteFramebuffer(R.__webglFramebuffer[he]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let he=0;he<R.__webglColorRenderbuffer.length;he++)R.__webglColorRenderbuffer[he]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[he]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let $=L.textures;for(let he=0,me=$.length;he<me;he++){let ue=n.get($[he]);ue.__webglTexture&&(i.deleteTexture(ue.__webglTexture),r.memory.textures--),n.remove($[he])}n.remove(L)}let b=0;function E(){b=0}function O(){let L=b;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),b+=1,L}function U(L){let R=[];return R.push(L.wrapS),R.push(L.wrapT),R.push(L.wrapR||0),R.push(L.magFilter),R.push(L.minFilter),R.push(L.anisotropy),R.push(L.internalFormat),R.push(L.format),R.push(L.type),R.push(L.generateMipmaps),R.push(L.premultiplyAlpha),R.push(L.flipY),R.push(L.unpackAlignment),R.push(L.colorSpace),R.join()}function B(L,R){let $=n.get(L);if(L.isVideoTexture&&ve(L),L.isRenderTargetTexture===!1&&L.version>0&&$.__version!==L.version){let he=L.image;if(he===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ae($,L,R);return}}t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+R)}function C(L,R){let $=n.get(L);if(L.version>0&&$.__version!==L.version){ae($,L,R);return}t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+R)}function D(L,R){let $=n.get(L);if(L.version>0&&$.__version!==L.version){ae($,L,R);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+R)}function N(L,R){let $=n.get(L);if(L.version>0&&$.__version!==L.version){F($,L,R);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+R)}let H={[ki]:i.REPEAT,[si]:i.CLAMP_TO_EDGE,[Yl]:i.MIRRORED_REPEAT},Z={[Gn]:i.NEAREST,[Hd]:i.NEAREST_MIPMAP_NEAREST,[to]:i.NEAREST_MIPMAP_LINEAR,[Un]:i.LINEAR,[ja]:i.LINEAR_MIPMAP_NEAREST,[vi]:i.LINEAR_MIPMAP_LINEAR},k={[Fd]:i.NEVER,[Yd]:i.ALWAYS,[kd]:i.LESS,[Lf]:i.LEQUAL,[Gd]:i.EQUAL,[Xd]:i.GEQUAL,[Vd]:i.GREATER,[Wd]:i.NOTEQUAL};function ce(L,R){if(R.type===xi&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Un||R.magFilter===ja||R.magFilter===to||R.magFilter===vi||R.minFilter===Un||R.minFilter===ja||R.minFilter===to||R.minFilter===vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,H[R.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,H[R.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,H[R.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,Z[R.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,Z[R.minFilter]),R.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,k[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Gn||R.minFilter!==to&&R.minFilter!==vi||R.type===xi&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function G(L,R){let $=!1;L.__webglInit===void 0&&(L.__webglInit=!0,R.addEventListener("dispose",P));let he=R.source,me=u.get(he);me===void 0&&(me={},u.set(he,me));let ue=U(R);if(ue!==L.__cacheKey){me[ue]===void 0&&(me[ue]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,$=!0),me[ue].usedTimes++;let Se=me[L.__cacheKey];Se!==void 0&&(me[L.__cacheKey].usedTimes--,Se.usedTimes===0&&T(R)),L.__cacheKey=ue,L.__webglTexture=me[ue].texture}return $}function ae(L,R,$){let he=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(he=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(he=i.TEXTURE_3D);let me=G(L,R),ue=R.source;t.bindTexture(he,L.__webglTexture,i.TEXTURE0+$);let Se=n.get(ue);if(ue.version!==Se.__version||me===!0){t.activeTexture(i.TEXTURE0+$);let we=dt.getPrimaries(dt.workingColorSpace),be=R.colorSpace===Hi?null:dt.getPrimaries(R.colorSpace),$e=R.colorSpace===Hi||we===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let xe=y(R.image,!1,s.maxTextureSize);xe=De(R,xe);let Ue=o.convert(R.format,R.colorSpace),Ze=o.convert(R.type),ze=x(R.internalFormat,Ue,Ze,R.colorSpace,R.isVideoTexture);ce(he,R);let Te,rt=R.mipmaps,et=R.isVideoTexture!==!0,It=Se.__version===void 0||me===!0,X=ue.dataReady,Be=v(R,xe);if(R.isDepthTexture)ze=_(R.format===Qs,R.type),It&&(et?t.texStorage2D(i.TEXTURE_2D,1,ze,xe.width,xe.height):t.texImage2D(i.TEXTURE_2D,0,ze,xe.width,xe.height,0,Ue,Ze,null));else if(R.isDataTexture)if(rt.length>0){et&&It&&t.texStorage2D(i.TEXTURE_2D,Be,ze,rt[0].width,rt[0].height);for(let oe=0,ge=rt.length;oe<ge;oe++)Te=rt[oe],et?X&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Te.width,Te.height,Ue,Ze,Te.data):t.texImage2D(i.TEXTURE_2D,oe,ze,Te.width,Te.height,0,Ue,Ze,Te.data);R.generateMipmaps=!1}else et?(It&&t.texStorage2D(i.TEXTURE_2D,Be,ze,xe.width,xe.height),X&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe.width,xe.height,Ue,Ze,xe.data)):t.texImage2D(i.TEXTURE_2D,0,ze,xe.width,xe.height,0,Ue,Ze,xe.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){et&&It&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,ze,rt[0].width,rt[0].height,xe.depth);for(let oe=0,ge=rt.length;oe<ge;oe++)if(Te=rt[oe],R.format!==Jn)if(Ue!==null)if(et){if(X)if(R.layerUpdates.size>0){let He=ef(Te.width,Te.height,R.format,R.type);for(let Fe of R.layerUpdates){let ht=Te.data.subarray(Fe*He/Te.data.BYTES_PER_ELEMENT,(Fe+1)*He/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,Fe,Te.width,Te.height,1,Ue,ht,0,0)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Te.width,Te.height,xe.depth,Ue,Te.data,0,0)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,ze,Te.width,Te.height,xe.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else et?X&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Te.width,Te.height,xe.depth,Ue,Ze,Te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,ze,Te.width,Te.height,xe.depth,0,Ue,Ze,Te.data)}else{et&&It&&t.texStorage2D(i.TEXTURE_2D,Be,ze,rt[0].width,rt[0].height);for(let oe=0,ge=rt.length;oe<ge;oe++)Te=rt[oe],R.format!==Jn?Ue!==null?et?X&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,Te.width,Te.height,Ue,Te.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,ze,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?X&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Te.width,Te.height,Ue,Ze,Te.data):t.texImage2D(i.TEXTURE_2D,oe,ze,Te.width,Te.height,0,Ue,Ze,Te.data)}else if(R.isDataArrayTexture)if(et){if(It&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,ze,xe.width,xe.height,xe.depth),X)if(R.layerUpdates.size>0){let oe=ef(xe.width,xe.height,R.format,R.type);for(let ge of R.layerUpdates){let He=xe.data.subarray(ge*oe/xe.data.BYTES_PER_ELEMENT,(ge+1)*oe/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ge,xe.width,xe.height,1,Ue,Ze,He)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Ue,Ze,xe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ze,xe.width,xe.height,xe.depth,0,Ue,Ze,xe.data);else if(R.isData3DTexture)et?(It&&t.texStorage3D(i.TEXTURE_3D,Be,ze,xe.width,xe.height,xe.depth),X&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Ue,Ze,xe.data)):t.texImage3D(i.TEXTURE_3D,0,ze,xe.width,xe.height,xe.depth,0,Ue,Ze,xe.data);else if(R.isFramebufferTexture){if(It)if(et)t.texStorage2D(i.TEXTURE_2D,Be,ze,xe.width,xe.height);else{let oe=xe.width,ge=xe.height;for(let He=0;He<Be;He++)t.texImage2D(i.TEXTURE_2D,He,ze,oe,ge,0,Ue,Ze,null),oe>>=1,ge>>=1}}else if(rt.length>0){if(et&&It){let oe=Ee(rt[0]);t.texStorage2D(i.TEXTURE_2D,Be,ze,oe.width,oe.height)}for(let oe=0,ge=rt.length;oe<ge;oe++)Te=rt[oe],et?X&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Ue,Ze,Te):t.texImage2D(i.TEXTURE_2D,oe,ze,Ue,Ze,Te);R.generateMipmaps=!1}else if(et){if(It){let oe=Ee(xe);t.texStorage2D(i.TEXTURE_2D,Be,ze,oe.width,oe.height)}X&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ue,Ze,xe)}else t.texImage2D(i.TEXTURE_2D,0,ze,Ue,Ze,xe);m(R)&&g(he),Se.__version=ue.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function F(L,R,$){if(R.image.length!==6)return;let he=G(L,R),me=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+$);let ue=n.get(me);if(me.version!==ue.__version||he===!0){t.activeTexture(i.TEXTURE0+$);let Se=dt.getPrimaries(dt.workingColorSpace),we=R.colorSpace===Hi?null:dt.getPrimaries(R.colorSpace),be=R.colorSpace===Hi||Se===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let $e=R.isCompressedTexture||R.image[0].isCompressedTexture,xe=R.image[0]&&R.image[0].isDataTexture,Ue=[];for(let ge=0;ge<6;ge++)!$e&&!xe?Ue[ge]=y(R.image[ge],!0,s.maxCubemapSize):Ue[ge]=xe?R.image[ge].image:R.image[ge],Ue[ge]=De(R,Ue[ge]);let Ze=Ue[0],ze=o.convert(R.format,R.colorSpace),Te=o.convert(R.type),rt=x(R.internalFormat,ze,Te,R.colorSpace),et=R.isVideoTexture!==!0,It=ue.__version===void 0||he===!0,X=me.dataReady,Be=v(R,Ze);ce(i.TEXTURE_CUBE_MAP,R);let oe;if($e){et&&It&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,rt,Ze.width,Ze.height);for(let ge=0;ge<6;ge++){oe=Ue[ge].mipmaps;for(let He=0;He<oe.length;He++){let Fe=oe[He];R.format!==Jn?ze!==null?et?X&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,He,0,0,Fe.width,Fe.height,ze,Fe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,He,rt,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):et?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,He,0,0,Fe.width,Fe.height,ze,Te,Fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,He,rt,Fe.width,Fe.height,0,ze,Te,Fe.data)}}}else{if(oe=R.mipmaps,et&&It){oe.length>0&&Be++;let ge=Ee(Ue[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,rt,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(xe){et?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Ue[ge].width,Ue[ge].height,ze,Te,Ue[ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,rt,Ue[ge].width,Ue[ge].height,0,ze,Te,Ue[ge].data);for(let He=0;He<oe.length;He++){let ht=oe[He].image[ge].image;et?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,He+1,0,0,ht.width,ht.height,ze,Te,ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,He+1,rt,ht.width,ht.height,0,ze,Te,ht.data)}}else{et?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ze,Te,Ue[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,rt,ze,Te,Ue[ge]);for(let He=0;He<oe.length;He++){let Fe=oe[He];et?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,He+1,0,0,ze,Te,Fe.image[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,He+1,rt,ze,Te,Fe.image[ge])}}}m(R)&&g(i.TEXTURE_CUBE_MAP),ue.__version=me.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function W(L,R,$,he,me,ue){let Se=o.convert($.format,$.colorSpace),we=o.convert($.type),be=x($.internalFormat,Se,we,$.colorSpace);if(!n.get(R).__hasExternalTextures){let xe=Math.max(1,R.width>>ue),Ue=Math.max(1,R.height>>ue);me===i.TEXTURE_3D||me===i.TEXTURE_2D_ARRAY?t.texImage3D(me,ue,be,xe,Ue,R.depth,0,Se,we,null):t.texImage2D(me,ue,be,xe,Ue,0,Se,we,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),te(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,me,n.get($).__webglTexture,0,fe(R)):(me===i.TEXTURE_2D||me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,he,me,n.get($).__webglTexture,ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(L,R,$){if(i.bindRenderbuffer(i.RENDERBUFFER,L),R.depthBuffer){let he=R.depthTexture,me=he&&he.isDepthTexture?he.type:null,ue=_(R.stencilBuffer,me),Se=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=fe(R);te(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we,ue,R.width,R.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,we,ue,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,ue,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,L)}else{let he=R.textures;for(let me=0;me<he.length;me++){let ue=he[me],Se=o.convert(ue.format,ue.colorSpace),we=o.convert(ue.type),be=x(ue.internalFormat,Se,we,ue.colorSpace),$e=fe(R);$&&te(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,$e,be,R.width,R.height):te(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$e,be,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,be,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function J(L,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(R.depthTexture).__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),B(R.depthTexture,0);let he=n.get(R.depthTexture).__webglTexture,me=fe(R);if(R.depthTexture.format===Xs)te(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,he,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,he,0);else if(R.depthTexture.format===Qs)te(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,he,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,he,0);else throw new Error("Unknown depthTexture format")}function Re(L){let R=n.get(L),$=L.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==L.depthTexture){let he=L.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),he){let me=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,he.removeEventListener("dispose",me)};he.addEventListener("dispose",me),R.__depthDisposeCallback=me}R.__boundDepthTexture=he}if(L.depthTexture&&!R.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");J(R.__webglFramebuffer,L)}else if($){R.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[he]),R.__webglDepthbuffer[he]===void 0)R.__webglDepthbuffer[he]=i.createRenderbuffer(),ne(R.__webglDepthbuffer[he],L,!1);else{let me=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=R.__webglDepthbuffer[he];i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,ue)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),ne(R.__webglDepthbuffer,L,!1);else{let he=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(L,R,$){let he=n.get(L);R!==void 0&&W(he.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Re(L)}function ye(L){let R=L.texture,$=n.get(L),he=n.get(R);L.addEventListener("dispose",S);let me=L.textures,ue=L.isWebGLCubeRenderTarget===!0,Se=me.length>1;if(Se||(he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture()),he.__version=R.version,r.memory.textures++),ue){$.__webglFramebuffer=[];for(let we=0;we<6;we++)if(R.mipmaps&&R.mipmaps.length>0){$.__webglFramebuffer[we]=[];for(let be=0;be<R.mipmaps.length;be++)$.__webglFramebuffer[we][be]=i.createFramebuffer()}else $.__webglFramebuffer[we]=i.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){$.__webglFramebuffer=[];for(let we=0;we<R.mipmaps.length;we++)$.__webglFramebuffer[we]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Se)for(let we=0,be=me.length;we<be;we++){let $e=n.get(me[we]);$e.__webglTexture===void 0&&($e.__webglTexture=i.createTexture(),r.memory.textures++)}if(L.samples>0&&te(L)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let we=0;we<me.length;we++){let be=me[we];$.__webglColorRenderbuffer[we]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[we]);let $e=o.convert(be.format,be.colorSpace),xe=o.convert(be.type),Ue=x(be.internalFormat,$e,xe,be.colorSpace,L.isXRRenderTarget===!0),Ze=fe(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze,Ue,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,$.__webglColorRenderbuffer[we])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),ne($.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){t.bindTexture(i.TEXTURE_CUBE_MAP,he.__webglTexture),ce(i.TEXTURE_CUBE_MAP,R);for(let we=0;we<6;we++)if(R.mipmaps&&R.mipmaps.length>0)for(let be=0;be<R.mipmaps.length;be++)W($.__webglFramebuffer[we][be],L,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+we,be);else W($.__webglFramebuffer[we],L,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0);m(R)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let we=0,be=me.length;we<be;we++){let $e=me[we],xe=n.get($e);t.bindTexture(i.TEXTURE_2D,xe.__webglTexture),ce(i.TEXTURE_2D,$e),W($.__webglFramebuffer,L,$e,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,0),m($e)&&g(i.TEXTURE_2D)}t.unbindTexture()}else{let we=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(we=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(we,he.__webglTexture),ce(we,R),R.mipmaps&&R.mipmaps.length>0)for(let be=0;be<R.mipmaps.length;be++)W($.__webglFramebuffer[be],L,R,i.COLOR_ATTACHMENT0,we,be);else W($.__webglFramebuffer,L,R,i.COLOR_ATTACHMENT0,we,0);m(R)&&g(we),t.unbindTexture()}L.depthBuffer&&Re(L)}function _e(L){let R=L.textures;for(let $=0,he=R.length;$<he;$++){let me=R[$];if(m(me)){let ue=L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Se=n.get(me).__webglTexture;t.bindTexture(ue,Se),g(ue),t.unbindTexture()}}}let K=[],M=[];function j(L){if(L.samples>0){if(te(L)===!1){let R=L.textures,$=L.width,he=L.height,me=i.COLOR_BUFFER_BIT,ue=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=n.get(L),we=R.length>1;if(we)for(let be=0;be<R.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let be=0;be<R.length;be++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(me|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(me|=i.STENCIL_BUFFER_BIT)),we){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Se.__webglColorRenderbuffer[be]);let $e=n.get(R[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$e,0)}i.blitFramebuffer(0,0,$,he,0,0,$,he,me,i.NEAREST),c===!0&&(K.length=0,M.length=0,K.push(i.COLOR_ATTACHMENT0+be),L.depthBuffer&&L.resolveDepthBuffer===!1&&(K.push(ue),M.push(ue),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,M)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,K))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),we)for(let be=0;be<R.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,Se.__webglColorRenderbuffer[be]);let $e=n.get(R[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,$e,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let R=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function fe(L){return Math.min(s.maxSamples,L.samples)}function te(L){let R=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function ve(L){let R=r.render.frame;h.get(L)!==R&&(h.set(L,R),L.update())}function De(L,R){let $=L.colorSpace,he=L.format,me=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||$!==Vi&&$!==Hi&&(dt.getTransfer($)===Rt?(he!==Jn||me!==Mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),R}function Ee(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=E,this.setTexture2D=B,this.setTexture2DArray=C,this.setTexture3D=D,this.setTextureCube=N,this.rebindTextures=ie,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=_e,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=W,this.useMultisampledRTT=te}function j2(i,e){function t(n,s=Hi){let o,r=dt.getTransfer(s);if(n===Mi)return i.UNSIGNED_BYTE;if(n===fh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===uh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ef)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bf)return i.BYTE;if(n===Mf)return i.SHORT;if(n===Ar)return i.UNSIGNED_SHORT;if(n===hh)return i.INT;if(n===ls)return i.UNSIGNED_INT;if(n===xi)return i.FLOAT;if(n===bn)return i.HALF_FLOAT;if(n===Sf)return i.ALPHA;if(n===Tf)return i.RGB;if(n===Jn)return i.RGBA;if(n===wf)return i.LUMINANCE;if(n===Rf)return i.LUMINANCE_ALPHA;if(n===Xs)return i.DEPTH_COMPONENT;if(n===Qs)return i.DEPTH_STENCIL;if(n===Af)return i.RED;if(n===dh)return i.RED_INTEGER;if(n===Cf)return i.RG;if(n===ph)return i.RG_INTEGER;if(n===mh)return i.RGBA_INTEGER;if(n===No||n===Uo||n===Ho||n===Oo)if(r===Rt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===No)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Uo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ho)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Oo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===No)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Uo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ho)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Oo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ql||n===Zl||n===$l||n===Kl)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===ql)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$l)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Kl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jl||n===Ql||n===jl)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Jl||n===Ql)return r===Rt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===jl)return r===Rt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===hc||n===fc||n===uc||n===dc)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(n===ec)return r===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tc)return r===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nc)return r===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ic)return r===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sc)return r===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rc)return r===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===oc)return r===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ac)return r===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===lc)return r===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cc)return r===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hc)return r===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fc)return r===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===uc)return r===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dc)return r===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zo||n===pc||n===mc)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(n===zo)return r===Rt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===mc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pf||n===gc||n===yc||n===_c)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(n===zo)return o.COMPRESSED_RED_RGTC1_EXT;if(n===gc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_c)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Js?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function sy(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Uf(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,x,_,v){g.isMeshBasicMaterial||g.isMeshLambertMaterial?o(m,g):g.isMeshToonMaterial?(o(m,g),f(m,g)):g.isMeshPhongMaterial?(o(m,g),h(m,g)):g.isMeshStandardMaterial?(o(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,v)):g.isMeshMatcapMaterial?(o(m,g),p(m,g)):g.isMeshDepthMaterial?o(m,g):g.isMeshDistanceMaterial?(o(m,g),y(m,g)):g.isMeshNormalMaterial?o(m,g):g.isLineBasicMaterial?(r(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,x,_):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function o(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===yn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===yn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let x=e.get(g),_=x.envMap,v=x.envMapRotation;_&&(m.envMap.value=_,ss.copy(v),ss.x*=-1,ss.y*=-1,ss.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),m.envMapRotation.value.setFromMatrix4(iy.makeRotationFromEuler(ss)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function r(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,x,_){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=_*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,x){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===yn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let x=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ry(i,e,t,n){let s={},o={},r=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,_){let v=_.program;n.uniformBlockBinding(x,v)}function l(x,_){let v=s[x.id];v===void 0&&(p(x),v=h(x),s[x.id]=v,x.addEventListener("dispose",m));let P=_.program;n.updateUBOMapping(x,P);let S=e.render.frame;o[x.id]!==S&&(u(x),o[x.id]=S)}function h(x){let _=f();x.__bindingPointIndex=_;let v=i.createBuffer(),P=x.__size,S=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,P,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function f(){for(let x=0;x<a;x++)if(r.indexOf(x)===-1)return r.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){let _=s[x.id],v=x.uniforms,P=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let S=0,A=v.length;S<A;S++){let T=Array.isArray(v[S])?v[S]:[v[S]];for(let z=0,b=T.length;z<b;z++){let E=T[z];if(d(E,S,z,P)===!0){let O=E.__offset,U=Array.isArray(E.value)?E.value:[E.value],B=0;for(let C=0;C<U.length;C++){let D=U[C],N=y(D);typeof D=="number"||typeof D=="boolean"?(E.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,O+B,E.__data)):D.isMatrix3?(E.__data[0]=D.elements[0],E.__data[1]=D.elements[1],E.__data[2]=D.elements[2],E.__data[3]=0,E.__data[4]=D.elements[3],E.__data[5]=D.elements[4],E.__data[6]=D.elements[5],E.__data[7]=0,E.__data[8]=D.elements[6],E.__data[9]=D.elements[7],E.__data[10]=D.elements[8],E.__data[11]=0):(D.toArray(E.__data,B),B+=N.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,_,v,P){let S=x.value,A=_+"_"+v;if(P[A]===void 0)return typeof S=="number"||typeof S=="boolean"?P[A]=S:P[A]=S.clone(),!0;{let T=P[A];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return P[A]=S,!0}else if(T.equals(S)===!1)return T.copy(S),!0}return!1}function p(x){let _=x.uniforms,v=0,P=16;for(let A=0,T=_.length;A<T;A++){let z=Array.isArray(_[A])?_[A]:[_[A]];for(let b=0,E=z.length;b<E;b++){let O=z[b],U=Array.isArray(O.value)?O.value:[O.value];for(let B=0,C=U.length;B<C;B++){let D=U[B],N=y(D),H=v%P,Z=H%N.boundary,k=H+Z;v+=Z,k!==0&&P-k<N.storage&&(v+=P-k),O.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=v,v+=N.storage}}}let S=v%P;return S>0&&(v+=P-S),x.__size=v,x.__cache={},this}function y(x){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function m(x){let _=x.target;_.removeEventListener("dispose",m);let v=r.indexOf(_.__bindingPointIndex);r.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete o[_.id]}function g(){for(let x in s)i.deleteBuffer(s[x]);r=[],s={},o={}}return{bind:c,update:l,dispose:g}}function To(i,e,t,n,s,o){Gs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(_r.x=o*Gs.x-s*Gs.y,_r.y=s*Gs.x+o*Gs.y):_r.copy(Gs),i.copy(e),i.x+=_r.x,i.y+=_r.y,i.applyMatrix4(kf)}function Ro(i,e,t,n,s,o){let r=i.geometry.attributes.position;if(oa.fromBufferAttribute(r,s),aa.fromBufferAttribute(r,o),t.distanceSqToSegment(oa,aa,Cl,rf)>n)return;Cl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Cl);if(!(c<e.near||c>e.far))return{distance:c,point:rf.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}function cf(i,e,t,n,s,o,r){let a=zc.distanceSqToPoint(i);if(a<t){let c=new w;zc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;o.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}function vh(){let i=0,e=0,t=0,n=0;function s(o,r,a,c){i=o,e=a,t=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,h,f){let u=(r-o)/l-(a-o)/(l+h)+(a-r)/h,d=(a-r)/h-(c-r)/(h+f)+(c-a)/f;u*=h,d*=h,s(r,a,u,d)},calc:function(o){let r=o*o,a=r*o;return i+e*o+t*r+n*a}}}function hf(i,e,t,n,s){let o=(n-e)*.5,r=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+o+r)*c+(-3*t+3*n-2*o-r)*a+o*i+t}function oy(i,e){let t=1-i;return t*t*e}function ay(i,e){return 2*(1-i)*i*e}function ly(i,e){return i*i*e}function wr(i,e,t,n){return oy(i,e)+ay(i,t)+ly(i,n)}function cy(i,e){let t=1-i;return t*t*t*e}function hy(i,e){let t=1-i;return 3*t*t*i*e}function fy(i,e){return 3*(1-i)*i*i*e}function uy(i,e){return i*i*i*e}function Rr(i,e,t,n,s){return cy(i,e)+hy(i,t)+fy(i,n)+uy(i,s)}function Gf(i,e,t,n,s){let o,r;if(s===Cy(i,e,t,n)>0)for(o=e;o<t;o+=n)r=ff(o,i[o],i[o+1],r);else for(o=t-n;o>=e;o-=n)r=ff(o,i[o],i[o+1],r);return r&&Ta(r,r.next)&&(Br(r),r=r.next),r}function ds(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ta(t,t.next)||Bt(t.prev,t,t.next)===0)){if(Br(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Or(i,e,t,n,s,o,r){if(!i)return;!r&&o&&Ey(i,n,s,o);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,o?my(i,n,s,o):py(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),Br(i),i=l.next,a=l.next;continue}if(i=l,i===a){r?r===1?(i=gy(ds(i),e,t),Or(i,e,t,n,s,o,2)):r===2&&yy(i,e,t,n,s,o):Or(ds(i),e,t,n,s,o,1);break}}}function py(i){let e=i.prev,t=i,n=i.next;if(Bt(e,t,n)>=0)return!1;let s=e.x,o=t.x,r=n.x,a=e.y,c=t.y,l=n.y,h=s<o?s<r?s:r:o<r?o:r,f=a<c?a<l?a:l:c<l?c:l,u=s>o?s>r?s:r:o>r?o:r,d=a>c?a>l?a:l:c>l?c:l,p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&Ws(s,a,o,c,r,l,p.x,p.y)&&Bt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function my(i,e,t,n){let s=i.prev,o=i,r=i.next;if(Bt(s,o,r)>=0)return!1;let a=s.x,c=o.x,l=r.x,h=s.y,f=o.y,u=r.y,d=a<c?a<l?a:l:c<l?c:l,p=h<f?h<u?h:u:f<u?f:u,y=a>c?a>l?a:l:c>l?c:l,m=h>f?h>u?h:u:f>u?f:u,g=Wc(d,p,e,t,n),x=Wc(y,m,e,t,n),_=i.prevZ,v=i.nextZ;for(;_&&_.z>=g&&v&&v.z<=x;){if(_.x>=d&&_.x<=y&&_.y>=p&&_.y<=m&&_!==s&&_!==r&&Ws(a,h,c,f,l,u,_.x,_.y)&&Bt(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=d&&v.x<=y&&v.y>=p&&v.y<=m&&v!==s&&v!==r&&Ws(a,h,c,f,l,u,v.x,v.y)&&Bt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=g;){if(_.x>=d&&_.x<=y&&_.y>=p&&_.y<=m&&_!==s&&_!==r&&Ws(a,h,c,f,l,u,_.x,_.y)&&Bt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=x;){if(v.x>=d&&v.x<=y&&v.y>=p&&v.y<=m&&v!==s&&v!==r&&Ws(a,h,c,f,l,u,v.x,v.y)&&Bt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function gy(i,e,t){let n=i;do{let s=n.prev,o=n.next.next;!Ta(s,o)&&Vf(s,n,n.next,o)&&zr(s,o)&&zr(o,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(o.i/t|0),Br(n),Br(n.next),n=i=o),n=n.next}while(n!==i);return ds(n)}function yy(i,e,t,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&wy(r,a)){let c=Wf(r,a);r=ds(r,r.next),c=ds(c,c.next),Or(r,e,t,n,s,o,0),Or(c,e,t,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function _y(i,e,t,n){let s=[],o,r,a,c,l;for(o=0,r=e.length;o<r;o++)a=e[o]*n,c=o<r-1?e[o+1]*n:i.length,l=Gf(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Ty(l));for(s.sort(vy),o=0;o<s.length;o++)t=xy(s[o],t);return t}function vy(i,e){return i.x-e.x}function xy(i,e){let t=by(i,e);if(!t)return e;let n=Wf(t,i);return ds(n,n.next),ds(t,t.next)}function by(i,e){let t=e,n=-1/0,s,o=i.x,r=i.y;do{if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=o&&u>n&&(n=u,s=t.x<t.next.x?t:t.next,u===o))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,f;t=s;do o>=t.x&&t.x>=c&&o!==t.x&&Ws(r<l?o:n,r,c,l,r<l?n:o,r,t.x,t.y)&&(f=Math.abs(r-t.y)/(o-t.x),zr(t,i)&&(f<h||f===h&&(t.x>s.x||t.x===s.x&&My(s,t)))&&(s=t,h=f)),t=t.next;while(t!==a);return s}function My(i,e){return Bt(i.prev,i,e.prev)<0&&Bt(e.next,i,i.next)<0}function Ey(i,e,t,n){let s=i;do s.z===0&&(s.z=Wc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Sy(s)}function Sy(i){let e,t,n,s,o,r,a,c,l=1;do{for(t=i,i=null,o=null,r=0;t;){for(r++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,c--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;t=n}o.nextZ=null,l*=2}while(r>1);return i}function Wc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Ty(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ws(i,e,t,n,s,o,r,a){return(s-r)*(e-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(t-r)*(e-a)&&(t-r)*(o-a)>=(s-r)*(n-a)}function wy(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Ry(i,e)&&(zr(i,e)&&zr(e,i)&&Ay(i,e)&&(Bt(i.prev,i,e.prev)||Bt(i,e.prev,e))||Ta(i,e)&&Bt(i.prev,i,i.next)>0&&Bt(e.prev,e,e.next)>0)}function Bt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ta(i,e){return i.x===e.x&&i.y===e.y}function Vf(i,e,t,n){let s=Lo(Bt(i,e,t)),o=Lo(Bt(i,e,n)),r=Lo(Bt(t,n,i)),a=Lo(Bt(t,n,e));return!!(s!==o&&r!==a||s===0&&Io(i,t,e)||o===0&&Io(i,n,e)||r===0&&Io(t,i,n)||a===0&&Io(t,e,n))}function Io(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Lo(i){return i>0?1:i<0?-1:0}function Ry(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Vf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function zr(i,e){return Bt(i.prev,i,i.next)<0?Bt(i,e,i.next)>=0&&Bt(i,i.prev,e)>=0:Bt(i,e,i.prev)<0||Bt(i,i.next,e)<0}function Ay(i,e){let t=i,n=!1,s=(i.x+e.x)/2,o=(i.y+e.y)/2;do t.y>o!=t.next.y>o&&t.next.y!==t.y&&s<(t.next.x-t.x)*(o-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Wf(i,e){let t=new Xc(i.i,i.x,i.y),n=new Xc(e.i,e.x,e.y),s=i.next,o=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,o.next=n,n.prev=o,n}function ff(i,e,t,n){let s=new Xc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Br(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Xc(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Cy(i,e,t,n){let s=0;for(let o=e,r=t-n;o<t;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}function uf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function df(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function Iy(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let o=i[n];t.shapes.push(o.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function Ly(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}function Do(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Dy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function yf(){return performance.now()}var sh,ys,_s,ud,o0,dd,_f,pd,_i,Fi,yn,vt,ri,Vn,sn,a0,l0,md,os,gd,yd,_d,vd,xd,bd,Md,Ed,Ul,Hl,Sd,Td,wd,Rd,Ad,Cd,Pd,Id,Ld,Ol,zl,Bl,Zs,Fl,kl,Gl,Vl,vf,Dd,Nd,zi,rh,oh,ah,Wr,Ud,lh,ch,xf,$s,Ks,Wl,Xl,Ma,ki,si,Yl,Gn,Hd,to,Un,ja,vi,Mi,bf,Mf,Ar,hh,ls,xi,bn,fh,uh,Js,Ef,Sf,Tf,Jn,wf,Rf,Xs,Qs,Af,dh,Cf,ph,mh,No,Uo,Ho,Oo,ql,Zl,$l,Kl,Jl,Ql,jl,ec,tc,nc,ic,sc,rc,oc,ac,lc,cc,hc,fc,uc,dc,zo,pc,mc,Pf,gc,yc,_c,Fo,vc,el,c0,h0,f0,Od,zd,If,Bd,Hi,gn,Vi,gh,Ea,ko,Rt,Go,Vo,Ts,u0,Fd,kd,Gd,Lf,Vd,Wd,Xd,Yd,xc,d0,bi,Wo,Ei,pn,p0,Er,Cr,Xr,le,st,tl,m0,g0,y0,ur,dp,dt,ws,bc,pp,Yo,mp,Hn,mt,Mc,Kt,qo,Ec,rn,w,sl,_0,cs,di,qn,no,Rs,As,Cs,Pi,Ii,ji,dr,io,so,es,gp,pr,ol,hs,pi,al,ro,Li,ll,oo,cl,fs,tt,Ps,Zn,yp,_p,Di,ao,Ln,v0,x0,Sn,Zo,vp,b0,Is,mi,lo,mr,xp,bp,M0,E0,S0,T0,Mp,Ls,hl,on,$n,gi,fl,yi,Ds,Ns,w0,ul,dl,pl,ml,gl,yl,Oi,Nf,Ni,co,Pe,mn,Ep,ai,Dt,qt,ho,Ut,$o,Ko,je,Sp,kn,vl,Us,Dn,gr,tn,xt,R0,ts,fo,A0,uo,po,mo,xl,go,C0,yo,V,Ie,li,Rp,Ap,bt,Jo,Ui,P0,I0,nn,Hs,Os,Sc,Qo,Tc,bl,Cp,Pp,Nn,ns,vo,Pr,ft,Lp,Dp,Np,Up,Hp,Op,zp,Bp,Fp,kp,Gp,Vp,Wp,Xp,Yp,qp,Zp,$p,Kp,Jp,Qp,jp,em,tm,nm,im,sm,rm,om,am,lm,cm,hm,fm,um,dm,pm,mm,gm,ym,_m,vm,xm,bm,Mm,Em,Sm,Tm,wm,Rm,Am,Cm,Pm,Im,Lm,Dm,Nm,Um,Hm,Om,zm,Bm,Fm,km,Gm,Vm,Wm,Xm,Ym,qm,Zm,$m,Km,Jm,Qm,jm,eg,tg,ng,ig,sg,rg,og,ag,lg,cg,hg,fg,ug,dg,pg,mg,gg,yg,_g,vg,xg,bg,Mg,Eg,Sg,Tg,wg,Rg,Ag,Cg,Pg,Ig,Lg,Dg,Ng,Ug,Hg,Og,zg,Bg,Fg,kg,Gg,Vg,Wg,Xg,Yg,qg,Zg,$g,Kg,Jg,Qg,jg,e1,t1,n1,i1,s1,r1,o1,a1,l1,c1,h1,it,Ne,ii,xo,is,f1,er,Vs,L0,as,Ml,D0,El,Sl,Tl,wl,rs,zs,N0,jo,ea,Of,z0,zf,Bf,Ff,B0,F0,k0,G0,V0,wc,Rc,Ac,Rl,qs,p2,m2,Mo,S2,T2,R2,U2,Pc,Ic,G2,Lc,Dc,Y2,q2,$2,Nc,nt,ey,Tr,ty,ny,Uc,Hc,ss,iy,ta,na,ia,sa,vn,Ir,Lr,Bs,yr,Fs,ks,Gs,_r,kf,Eo,vr,So,tf,Al,nf,ra,Dr,oa,aa,sf,xr,wo,Cl,rf,Oc,of,af,la,Nr,lf,zc,Ao,Co,us,tr,Wn,Ur,Bc,Po,Pl,Il,Ll,hn,ca,Fc,ha,kc,fa,ua,da,pa,Gc,Hr,Vc,On,ma,ke,Si,Gi,dy,Bi,Fr,Py,ga,at,ut,Tn,ya,At,Ti,nr,Yc,qc,Zc,Qn,ps,$c,Kc,Jc,_a,ms,Qc,jc,Ny,eh,kr,va,Dl,pf,mf,xa,gf,br,Nl,th,gs,nh,Gr,ir,xh,Uy,bh,Hy,Oy,zy,By,Fy,ky,Gy,ih,Nt,Tv,Vr,ba,Vt=zt(()=>{sh="169",ys={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},_s={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ud=0,o0=1,dd=2,_f=1,pd=2,_i=3,Fi=0,yn=1,vt=2,ri=0,Vn=1,sn=2,a0=3,l0=4,md=5,os=100,gd=101,yd=102,_d=103,vd=104,xd=200,bd=201,Md=202,Ed=203,Ul=204,Hl=205,Sd=206,Td=207,wd=208,Rd=209,Ad=210,Cd=211,Pd=212,Id=213,Ld=214,Ol=0,zl=1,Bl=2,Zs=3,Fl=4,kl=5,Gl=6,Vl=7,vf=0,Dd=1,Nd=2,zi=0,rh=1,oh=2,ah=3,Wr=4,Ud=5,lh=6,ch=7,xf=300,$s=301,Ks=302,Wl=303,Xl=304,Ma=306,ki=1e3,si=1001,Yl=1002,Gn=1003,Hd=1004,to=1005,Un=1006,ja=1007,vi=1008,Mi=1009,bf=1010,Mf=1011,Ar=1012,hh=1013,ls=1014,xi=1015,bn=1016,fh=1017,uh=1018,Js=1020,Ef=35902,Sf=1021,Tf=1022,Jn=1023,wf=1024,Rf=1025,Xs=1026,Qs=1027,Af=1028,dh=1029,Cf=1030,ph=1031,mh=1033,No=33776,Uo=33777,Ho=33778,Oo=33779,ql=35840,Zl=35841,$l=35842,Kl=35843,Jl=36196,Ql=37492,jl=37496,ec=37808,tc=37809,nc=37810,ic=37811,sc=37812,rc=37813,oc=37814,ac=37815,lc=37816,cc=37817,hc=37818,fc=37819,uc=37820,dc=37821,zo=36492,pc=36494,mc=36495,Pf=36283,gc=36284,yc=36285,_c=36286,Fo=2300,vc=2301,el=2302,c0=2400,h0=2401,f0=2402,Od=3200,zd=3201,If=0,Bd=1,Hi="",gn="srgb",Vi="srgb-linear",gh="display-p3",Ea="display-p3-linear",ko="linear",Rt="srgb",Go="rec709",Vo="p3",Ts=7680,u0=519,Fd=512,kd=513,Gd=514,Lf=515,Vd=516,Wd=517,Xd=518,Yd=519,xc=35044,d0="300 es",bi=2e3,Wo=2001,Ei=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,e);e.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],p0=1234567,Er=Math.PI/180,Cr=180/Math.PI;Xr={DEG2RAD:Er,RAD2DEG:Cr,generateUUID:oi,clamp:Zt,euclideanModulo:yh,mapLinear:qd,inverseLerp:Zd,lerp:Sr,damp:$d,pingpong:Kd,smoothstep:Jd,smootherstep:Qd,randInt:jd,randFloat:ep,randFloatSpread:tp,seededRandom:np,degToRad:ip,radToDeg:sp,isPowerOfTwo:rp,ceilPowerOfTwo:op,floorPowerOfTwo:ap,setQuaternionFromProperEuler:lp,normalize:Et,denormalize:Kn},le=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),o=this.x-e.x,r=this.y-e.y;return this.x=o*n-r*s+e.x,this.y=o*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},st=class i{constructor(e,t,n,s,o,r,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,r,a,c,l)}set(e,t,n,s,o,r,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=o,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],y=s[0],m=s[3],g=s[6],x=s[1],_=s[4],v=s[7],P=s[2],S=s[5],A=s[8];return o[0]=r*y+a*x+c*P,o[3]=r*m+a*_+c*S,o[6]=r*g+a*v+c*A,o[1]=l*y+h*x+f*P,o[4]=l*m+h*_+f*S,o[7]=l*g+h*v+f*A,o[2]=u*y+d*x+p*P,o[5]=u*m+d*_+p*S,o[8]=u*g+d*v+p*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*r*h-t*a*l-n*o*h+n*a*c+s*o*l-s*r*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=h*r-a*l,u=a*c-h*o,d=l*o-r*c,p=t*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=f*y,e[1]=(s*l-h*n)*y,e[2]=(a*n-s*r)*y,e[3]=u*y,e[4]=(h*t-s*c)*y,e[5]=(s*o-a*t)*y,e[6]=d*y,e[7]=(n*c-l*t)*y,e[8]=(r*t-n*o)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,o,r,a){let c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+e,-s*l,s*c,-s*(-l*r+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(tl.makeScale(e,t)),this}rotate(e){return this.premultiply(tl.makeRotation(-e)),this}translate(e,t){return this.premultiply(tl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},tl=new st;m0={};g0=new st().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),y0=new st().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ur={[Vi]:{transfer:ko,primaries:Go,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[gn]:{transfer:Rt,primaries:Go,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Ea]:{transfer:ko,primaries:Vo,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(y0),fromReference:i=>i.applyMatrix3(g0)},[gh]:{transfer:Rt,primaries:Vo,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(y0),fromReference:i=>i.applyMatrix3(g0).convertLinearToSRGB()}},dp=new Set([Vi,Ea]),dt={enabled:!0,_workingColorSpace:Vi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!dp.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=ur[e].toReference,s=ur[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return ur[i].primaries},getTransfer:function(i){return i===Hi?ko:ur[i].transfer},getLuminanceCoefficients:function(i,e=this._workingColorSpace){return i.fromArray(ur[e].luminanceCoefficients)}};bc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ws===void 0&&(ws=Xo("canvas")),ws.width=e.width,ws.height=e.height;let n=ws.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ws}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Xo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Ys(o[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ys(t[n]/255)*255):t[n]=Ys(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},pp=0,Yo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=oi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(il(s[r].image)):o.push(il(s[r]))}else o=il(s);n.url=o}return t||(e.images[this.uuid]=n),n}};mp=0,Hn=class i extends Ei{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=si,s=si,o=Un,r=vi,a=Jn,c=Mi,l=i.DEFAULT_ANISOTROPY,h=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=oi(),this.name="",this.source=new Yo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ki:e.x=e.x-Math.floor(e.x);break;case si:e.x=e.x<0?0:1;break;case Yl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ki:e.y=e.y-Math.floor(e.y);break;case si:e.y=e.y<0?0:1;break;case Yl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=xf;Hn.DEFAULT_ANISOTROPY=1;mt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,o=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*o,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,o,c=e.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],p=c[9],y=c[2],m=c[6],g=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,v=(d+1)/2,P=(g+1)/2,S=(h+u)/4,A=(f+y)/4,T=(p+m)/4;return _>v&&_>P?_<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(_),s=S/n,o=A/n):v>P?v<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(v),n=S/s,o=T/s):P<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(P),n=A/o,s=T/o),this.set(n,s,o,t),this}let x=Math.sqrt((m-p)*(m-p)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(f-y)/x,this.z=(u-h)/x,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Mc=class extends Ei{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let o=new Hn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Yo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kt=class extends Mc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},qo=class extends Hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ec=class extends Hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},rn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,o,r,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=o[r+0],d=o[r+1],p=o[r+2],y=o[r+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=u,e[t+1]=d,e[t+2]=p,e[t+3]=y;return}if(f!==y||c!==u||l!==d||h!==p){let m=1-a,g=c*u+l*d+h*p+f*y,x=g>=0?1:-1,_=1-g*g;if(_>Number.EPSILON){let P=Math.sqrt(_),S=Math.atan2(P,g*x);m=Math.sin(m*S)/P,a=Math.sin(a*S)/P}let v=a*x;if(c=c*m+u*v,l=l*m+d*v,h=h*m+p*v,f=f*m+y*v,m===1-a){let P=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=P,l*=P,h*=P,f*=P}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,o,r){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=o[r],u=o[r+1],d=o[r+2],p=o[r+3];return e[t]=a*p+h*f+c*d-l*u,e[t+1]=c*p+h*u+l*f-a*d,e[t+2]=l*p+h*d+a*u-c*f,e[t+3]=h*p-a*f-c*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,o=e._z,r=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(o/2),u=c(n/2),d=c(s/2),p=c(o/2);switch(r){case"XYZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"YZX":this._x=u*h*f+l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f-u*d*p;break;case"XZY":this._x=u*h*f-l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],o=t[8],r=t[1],a=t[5],c=t[9],l=t[2],h=t[6],f=t[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(o-l)*d,this._z=(r-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+r)/d,this._z=(o+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(o-l)/d,this._x=(s+r)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(r-s)/d,this._x=(o+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Zt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,o=e._z,r=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+r*a+s*l-o*c,this._y=s*h+r*c+o*a-n*l,this._z=o*h+r*l+n*c-s*a,this._w=r*h-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,o=this._z,r=this._w,a=r*e._w+n*e._x+s*e._y+o*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*r+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*o+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=r*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=o*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},w=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6]*s,this.y=o[1]*t+o[4]*n+o[7]*s,this.z=o[2]*t+o[5]*n+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,o=e.elements,r=1/(o[3]*t+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*t+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*t+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,o=e.x,r=e.y,a=e.z,c=e.w,l=2*(r*s-a*n),h=2*(a*t-o*s),f=2*(o*n-r*t);return this.x=t+c*l+r*f-a*h,this.y=n+c*h+a*l-o*f,this.z=s+c*f+o*h-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s,this.y=o[1]*t+o[5]*n+o[9]*s,this.z=o[2]*t+o[6]*n+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,o=e.z,r=t.x,a=t.y,c=t.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return sl.copy(this).projectOnVector(e),this.sub(sl)}reflect(e){return this.sub(sl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sl=new w,_0=new rn,cs=class{constructor(e=new w(1/0,1/0,1/0),t=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let o=n.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,qn):qn.fromBufferAttribute(o,r),qn.applyMatrix4(e.matrixWorld),this.expandByPoint(qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),no.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),no.copy(n.boundingBox)),no.applyMatrix4(e.matrixWorld),this.union(no)}let s=e.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,qn),qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(dr),io.subVectors(this.max,dr),Rs.subVectors(e.a,dr),As.subVectors(e.b,dr),Cs.subVectors(e.c,dr),Pi.subVectors(As,Rs),Ii.subVectors(Cs,As),ji.subVectors(Rs,Cs);let t=[0,-Pi.z,Pi.y,0,-Ii.z,Ii.y,0,-ji.z,ji.y,Pi.z,0,-Pi.x,Ii.z,0,-Ii.x,ji.z,0,-ji.x,-Pi.y,Pi.x,0,-Ii.y,Ii.x,0,-ji.y,ji.x,0];return!rl(t,Rs,As,Cs,io)||(t=[1,0,0,0,1,0,0,0,1],!rl(t,Rs,As,Cs,io))?!1:(so.crossVectors(Pi,Ii),t=[so.x,so.y,so.z],rl(t,Rs,As,Cs,io))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},di=[new w,new w,new w,new w,new w,new w,new w,new w],qn=new w,no=new cs,Rs=new w,As=new w,Cs=new w,Pi=new w,Ii=new w,ji=new w,dr=new w,io=new w,so=new w,es=new w;gp=new cs,pr=new w,ol=new w,hs=class{constructor(e=new w,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):gp.setFromPoints(e).getCenter(n);let s=0;for(let o=0,r=e.length;o<r;o++)s=Math.max(s,n.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pr.subVectors(e,this.center);let t=pr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(pr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ol.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pr.copy(e.center).add(ol)),this.expandByPoint(pr.copy(e.center).sub(ol))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},pi=new w,al=new w,ro=new w,Li=new w,ll=new w,oo=new w,cl=new w,fs=class{constructor(e=new w,t=new w(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pi.copy(this.origin).addScaledVector(this.direction,t),pi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){al.copy(e).add(t).multiplyScalar(.5),ro.copy(t).sub(e).normalize(),Li.copy(this.origin).sub(al);let o=e.distanceTo(t)*.5,r=-this.direction.dot(ro),a=Li.dot(this.direction),c=-Li.dot(ro),l=Li.lengthSq(),h=Math.abs(1-r*r),f,u,d,p;if(h>0)if(f=r*c-a,u=r*a-c,p=o*h,f>=0)if(u>=-p)if(u<=p){let y=1/h;f*=y,u*=y,d=f*(f+r*u+2*a)+u*(r*f+u+2*c)+l}else u=o,f=Math.max(0,-(r*u+a)),d=-f*f+u*(u+2*c)+l;else u=-o,f=Math.max(0,-(r*u+a)),d=-f*f+u*(u+2*c)+l;else u<=-p?(f=Math.max(0,-(-r*o+a)),u=f>0?-o:Math.min(Math.max(-o,-c),o),d=-f*f+u*(u+2*c)+l):u<=p?(f=0,u=Math.min(Math.max(-o,-c),o),d=u*(u+2*c)+l):(f=Math.max(0,-(r*o+a)),u=f>0?o:Math.min(Math.max(-o,-c),o),d=-f*f+u*(u+2*c)+l);else u=r>0?-o:o,f=Math.max(0,-(r*u+a)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(al).addScaledVector(ro,u),d}intersectSphere(e,t){pi.subVectors(e.center,this.origin);let n=pi.dot(this.direction),s=pi.dot(pi)-n*n,o=e.radius*e.radius;if(s>o)return null;let r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,o,r,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(o=(e.min.y-u.y)*h,r=(e.max.y-u.y)*h):(o=(e.max.y-u.y)*h,r=(e.min.y-u.y)*h),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),f>=0?(a=(e.min.z-u.z)*f,c=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,c=(e.min.z-u.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,pi)!==null}intersectTriangle(e,t,n,s,o){ll.subVectors(t,e),oo.subVectors(n,e),cl.crossVectors(ll,oo);let r=this.direction.dot(cl),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Li.subVectors(this.origin,e);let c=a*this.direction.dot(oo.crossVectors(Li,oo));if(c<0)return null;let l=a*this.direction.dot(ll.cross(Li));if(l<0||c+l>r)return null;let h=-a*Li.dot(cl);return h<0?null:this.at(h/r,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tt=class i{constructor(e,t,n,s,o,r,a,c,l,h,f,u,d,p,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,r,a,c,l,h,f,u,d,p,y,m)}set(e,t,n,s,o,r,a,c,l,h,f,u,d,p,y,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=o,g[5]=r,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ps.setFromMatrixColumn(e,0).length(),o=1/Ps.setFromMatrixColumn(e,1).length(),r=1/Ps.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*o,t[5]=n[5]*o,t[6]=n[6]*o,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,o=e.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(o),f=Math.sin(o);if(e.order==="XYZ"){let u=r*h,d=r*f,p=a*h,y=a*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=d+p*l,t[5]=u-y*l,t[9]=-a*c,t[2]=y-u*l,t[6]=p+d*l,t[10]=r*c}else if(e.order==="YXZ"){let u=c*h,d=c*f,p=l*h,y=l*f;t[0]=u+y*a,t[4]=p*a-d,t[8]=r*l,t[1]=r*f,t[5]=r*h,t[9]=-a,t[2]=d*a-p,t[6]=y+u*a,t[10]=r*c}else if(e.order==="ZXY"){let u=c*h,d=c*f,p=l*h,y=l*f;t[0]=u-y*a,t[4]=-r*f,t[8]=p+d*a,t[1]=d+p*a,t[5]=r*h,t[9]=y-u*a,t[2]=-r*l,t[6]=a,t[10]=r*c}else if(e.order==="ZYX"){let u=r*h,d=r*f,p=a*h,y=a*f;t[0]=c*h,t[4]=p*l-d,t[8]=u*l+y,t[1]=c*f,t[5]=y*l+u,t[9]=d*l-p,t[2]=-l,t[6]=a*c,t[10]=r*c}else if(e.order==="YZX"){let u=r*c,d=r*l,p=a*c,y=a*l;t[0]=c*h,t[4]=y-u*f,t[8]=p*f+d,t[1]=f,t[5]=r*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*f+p,t[10]=u-y*f}else if(e.order==="XZY"){let u=r*c,d=r*l,p=a*c,y=a*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=u*f+y,t[5]=r*h,t[9]=d*f-p,t[2]=p*f-d,t[6]=a*h,t[10]=y*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yp,e,_p)}lookAt(e,t,n){let s=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Di.crossVectors(n,Ln),Di.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Di.crossVectors(n,Ln)),Di.normalize(),ao.crossVectors(Ln,Di),s[0]=Di.x,s[4]=ao.x,s[8]=Ln.x,s[1]=Di.y,s[5]=ao.y,s[9]=Ln.y,s[2]=Di.z,s[6]=ao.z,s[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],y=n[6],m=n[10],g=n[14],x=n[3],_=n[7],v=n[11],P=n[15],S=s[0],A=s[4],T=s[8],z=s[12],b=s[1],E=s[5],O=s[9],U=s[13],B=s[2],C=s[6],D=s[10],N=s[14],H=s[3],Z=s[7],k=s[11],ce=s[15];return o[0]=r*S+a*b+c*B+l*H,o[4]=r*A+a*E+c*C+l*Z,o[8]=r*T+a*O+c*D+l*k,o[12]=r*z+a*U+c*N+l*ce,o[1]=h*S+f*b+u*B+d*H,o[5]=h*A+f*E+u*C+d*Z,o[9]=h*T+f*O+u*D+d*k,o[13]=h*z+f*U+u*N+d*ce,o[2]=p*S+y*b+m*B+g*H,o[6]=p*A+y*E+m*C+g*Z,o[10]=p*T+y*O+m*D+g*k,o[14]=p*z+y*U+m*N+g*ce,o[3]=x*S+_*b+v*B+P*H,o[7]=x*A+_*E+v*C+P*Z,o[11]=x*T+_*O+v*D+P*k,o[15]=x*z+_*U+v*N+P*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],o=e[12],r=e[1],a=e[5],c=e[9],l=e[13],h=e[2],f=e[6],u=e[10],d=e[14],p=e[3],y=e[7],m=e[11],g=e[15];return p*(+o*c*f-s*l*f-o*a*u+n*l*u+s*a*d-n*c*d)+y*(+t*c*d-t*l*u+o*r*u-s*r*d+s*l*h-o*c*h)+m*(+t*l*f-t*a*d-o*r*f+n*r*d+o*a*h-n*l*h)+g*(-s*a*h-t*c*f+t*a*u+s*r*f-n*r*u+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=e[9],u=e[10],d=e[11],p=e[12],y=e[13],m=e[14],g=e[15],x=f*m*l-y*u*l+y*c*d-a*m*d-f*c*g+a*u*g,_=p*u*l-h*m*l-p*c*d+r*m*d+h*c*g-r*u*g,v=h*y*l-p*f*l+p*a*d-r*y*d-h*a*g+r*f*g,P=p*f*c-h*y*c-p*a*u+r*y*u+h*a*m-r*f*m,S=t*x+n*_+s*v+o*P;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/S;return e[0]=x*A,e[1]=(y*u*o-f*m*o-y*s*d+n*m*d+f*s*g-n*u*g)*A,e[2]=(a*m*o-y*c*o+y*s*l-n*m*l-a*s*g+n*c*g)*A,e[3]=(f*c*o-a*u*o-f*s*l+n*u*l+a*s*d-n*c*d)*A,e[4]=_*A,e[5]=(h*m*o-p*u*o+p*s*d-t*m*d-h*s*g+t*u*g)*A,e[6]=(p*c*o-r*m*o-p*s*l+t*m*l+r*s*g-t*c*g)*A,e[7]=(r*u*o-h*c*o+h*s*l-t*u*l-r*s*d+t*c*d)*A,e[8]=v*A,e[9]=(p*f*o-h*y*o-p*n*d+t*y*d+h*n*g-t*f*g)*A,e[10]=(r*y*o-p*a*o+p*n*l-t*y*l-r*n*g+t*a*g)*A,e[11]=(h*a*o-r*f*o-h*n*l+t*f*l+r*n*d-t*a*d)*A,e[12]=P*A,e[13]=(h*y*s-p*f*s+p*n*u-t*y*u-h*n*m+t*f*m)*A,e[14]=(p*a*s-r*y*s-p*n*c+t*y*c+r*n*m-t*a*m)*A,e[15]=(r*f*s-h*a*s+h*n*c-t*f*c-r*n*u+t*a*u)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,o=e.z;return t[0]*=n,t[4]*=s,t[8]*=o,t[1]*=n,t[5]*=s,t[9]*=o,t[2]*=n,t[6]*=s,t[10]*=o,t[3]*=n,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),o=1-n,r=e.x,a=e.y,c=e.z,l=o*r,h=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*r,0,l*c-s*a,h*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,o,r){return this.set(1,n,o,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,o=t._x,r=t._y,a=t._z,c=t._w,l=o+o,h=r+r,f=a+a,u=o*l,d=o*h,p=o*f,y=r*h,m=r*f,g=a*f,x=c*l,_=c*h,v=c*f,P=n.x,S=n.y,A=n.z;return s[0]=(1-(y+g))*P,s[1]=(d+v)*P,s[2]=(p-_)*P,s[3]=0,s[4]=(d-v)*S,s[5]=(1-(u+g))*S,s[6]=(m+x)*S,s[7]=0,s[8]=(p+_)*A,s[9]=(m-x)*A,s[10]=(1-(u+y))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,o=Ps.set(s[0],s[1],s[2]).length(),r=Ps.set(s[4],s[5],s[6]).length(),a=Ps.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),e.x=s[12],e.y=s[13],e.z=s[14],Zn.copy(this);let l=1/o,h=1/r,f=1/a;return Zn.elements[0]*=l,Zn.elements[1]*=l,Zn.elements[2]*=l,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=f,Zn.elements[9]*=f,Zn.elements[10]*=f,t.setFromRotationMatrix(Zn),n.x=o,n.y=r,n.z=a,this}makePerspective(e,t,n,s,o,r,a=bi){let c=this.elements,l=2*o/(t-e),h=2*o/(n-s),f=(t+e)/(t-e),u=(n+s)/(n-s),d,p;if(a===bi)d=-(r+o)/(r-o),p=-2*r*o/(r-o);else if(a===Wo)d=-r/(r-o),p=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,o,r,a=bi){let c=this.elements,l=1/(t-e),h=1/(n-s),f=1/(r-o),u=(t+e)*l,d=(n+s)*h,p,y;if(a===bi)p=(r+o)*f,y=-2*f;else if(a===Wo)p=o*f,y=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=y,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ps=new w,Zn=new tt,yp=new w(0,0,0),_p=new w(1,1,1),Di=new w,ao=new w,Ln=new w,v0=new tt,x0=new rn,Sn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,o),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-Zt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,o)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Zt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return v0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(v0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return x0.setFromEuler(this),this.setFromQuaternion(x0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";Zo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},vp=0,b0=new w,Is=new rn,mi=new tt,lo=new w,mr=new w,xp=new w,bp=new rn,M0=new w(1,0,0),E0=new w(0,1,0),S0=new w(0,0,1),T0={type:"added"},Mp={type:"removed"},Ls={type:"childadded",child:null},hl={type:"childremoved",child:null},on=class i extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new w,t=new Sn,n=new rn,s=new w(1,1,1);function o(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tt},normalMatrix:{value:new st}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.multiply(Is),this}rotateOnWorldAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.premultiply(Is),this}rotateX(e){return this.rotateOnAxis(M0,e)}rotateY(e){return this.rotateOnAxis(E0,e)}rotateZ(e){return this.rotateOnAxis(S0,e)}translateOnAxis(e,t){return b0.copy(e).applyQuaternion(this.quaternion),this.position.add(b0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(M0,e)}translateY(e){return this.translateOnAxis(E0,e)}translateZ(e){return this.translateOnAxis(S0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?lo.copy(e):lo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(mr,lo,this.up):mi.lookAt(lo,mr,this.up),this.quaternion.setFromRotationMatrix(mi),s&&(mi.extractRotation(s.matrixWorld),Is.setFromRotationMatrix(mi),this.quaternion.premultiply(Is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(T0),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Mp),hl.child=e,this.dispatchEvent(hl),hl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(T0),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,e,xp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,bp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];o(e.shapes,f)}else o(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(e.materials,this.material[c]));s.material=a}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(o(e.animations,c))}}if(t){let a=r(e.geometries),c=r(e.materials),l=r(e.textures),h=r(e.images),f=r(e.shapes),u=r(e.skeletons),d=r(e.animations),p=r(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function r(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};on.DEFAULT_UP=new w(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;$n=new w,gi=new w,fl=new w,yi=new w,Ds=new w,Ns=new w,w0=new w,ul=new w,dl=new w,pl=new w,ml=new mt,gl=new mt,yl=new mt,Oi=class i{constructor(e=new w,t=new w,n=new w){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),$n.subVectors(e,t),s.cross($n);let o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,n,s,o){$n.subVectors(s,t),gi.subVectors(n,t),fl.subVectors(e,t);let r=$n.dot($n),a=$n.dot(gi),c=$n.dot(fl),l=gi.dot(gi),h=gi.dot(fl),f=r*l-a*a;if(f===0)return o.set(0,0,0),null;let u=1/f,d=(l*c-a*h)*u,p=(r*h-a*c)*u;return o.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,n,s,o,r,a,c){return this.getBarycoord(e,t,n,s,yi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,yi.x),c.addScaledVector(r,yi.y),c.addScaledVector(a,yi.z),c)}static getInterpolatedAttribute(e,t,n,s,o,r){return ml.setScalar(0),gl.setScalar(0),yl.setScalar(0),ml.fromBufferAttribute(e,t),gl.fromBufferAttribute(e,n),yl.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(ml,o.x),r.addScaledVector(gl,o.y),r.addScaledVector(yl,o.z),r}static isFrontFacing(e,t,n,s){return $n.subVectors(n,t),gi.subVectors(e,t),$n.cross(gi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),$n.cross(gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,o){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,o)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,o=this.c,r,a;Ds.subVectors(s,n),Ns.subVectors(o,n),ul.subVectors(e,n);let c=Ds.dot(ul),l=Ns.dot(ul);if(c<=0&&l<=0)return t.copy(n);dl.subVectors(e,s);let h=Ds.dot(dl),f=Ns.dot(dl);if(h>=0&&f<=h)return t.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return r=c/(c-h),t.copy(n).addScaledVector(Ds,r);pl.subVectors(e,o);let d=Ds.dot(pl),p=Ns.dot(pl);if(p>=0&&d<=p)return t.copy(o);let y=d*l-c*p;if(y<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(Ns,a);let m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return w0.subVectors(o,s),a=(f-h)/(f-h+(d-p)),t.copy(s).addScaledVector(w0,a);let g=1/(m+y+u);return r=y*g,a=u*g,t.copy(n).addScaledVector(Ds,r).addScaledVector(Ns,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Nf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},co={h:0,s:0,l:0};Pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=dt.workingColorSpace){if(e=yh(e,1),t=Zt(t,0,1),n=Zt(n,0,1),t===0)this.r=this.g=this.b=n;else{let o=n<=.5?n*(1+t):n+t-n*t,r=2*n-o;this.r=_l(r,o,e+1/3),this.g=_l(r,o,e),this.b=_l(r,o,e-1/3)}return dt.toWorkingColorSpace(this,s),this}setStyle(e,t=gn){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gn){let n=Nf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ys(e.r),this.g=Ys(e.g),this.b=Ys(e.b),this}copyLinearToSRGB(e){return this.r=nl(e.r),this.g=nl(e.g),this.b=nl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gn){return dt.fromWorkingColorSpace(mn.copy(this),e),Math.round(Zt(mn.r*255,0,255))*65536+Math.round(Zt(mn.g*255,0,255))*256+Math.round(Zt(mn.b*255,0,255))}getHexString(e=gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.fromWorkingColorSpace(mn.copy(this),t);let n=mn.r,s=mn.g,o=mn.b,r=Math.max(n,s,o),a=Math.min(n,s,o),c,l,h=(a+r)/2;if(a===r)c=0,l=0;else{let f=r-a;switch(l=h<=.5?f/(r+a):f/(2-r-a),r){case n:c=(s-o)/f+(s<o?6:0);break;case s:c=(o-n)/f+2;break;case o:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.fromWorkingColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=gn){dt.fromWorkingColorSpace(mn.copy(this),e);let t=mn.r,n=mn.g,s=mn.b;return e!==gn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ni),this.setHSL(Ni.h+e,Ni.s+t,Ni.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ni),e.getHSL(co);let n=Sr(Ni.h,co.h,t),s=Sr(Ni.s,co.s,t),o=Sr(Ni.l,co.l,t);return this.setHSL(n,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*n+o[6]*s,this.g=o[1]*t+o[4]*n+o[7]*s,this.b=o[2]*t+o[5]*n+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new Pe;Pe.NAMES=Nf;Ep=0,ai=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=oi(),this.name="",this.type="Material",this.blending=Vn,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ul,this.blendDst=Hl,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=u0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ts,this.stencilZFail=Ts,this.stencilZPass=Ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vn&&(n.blending=this.blending),this.side!==Fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ul&&(n.blendSrc=this.blendSrc),this.blendDst!==Hl&&(n.blendDst=this.blendDst),this.blendEquation!==os&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==u0&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ts&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ts&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ts&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){let r=[];for(let a in o){let c=o[a];delete c.metadata,r.push(c)}return r}if(t){let o=s(e.textures),r=s(e.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=t[o].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Dt=class extends ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=vf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},qt=new w,ho=new le,Ut=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=xc,this.updateRanges=[],this.gpuType=xi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ho.fromBufferAttribute(this,t),ho.applyMatrix3(e),this.setXY(t,ho.x,ho.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Et(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Kn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Kn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Kn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Kn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,o){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array),o=Et(o,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==xc&&(e.usage=this.usage),e}},$o=class extends Ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ko=class extends Ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}},je=class extends Ut{constructor(e,t,n){super(new Float32Array(e),t,n)}},Sp=0,kn=new tt,vl=new on,Us=new w,Dn=new cs,gr=new cs,tn=new w,xt=class i extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=oi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Df(e)?Ko:$o)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let o=new st().getNormalMatrix(e);n.applyNormalMatrix(o),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return kn.makeRotationFromQuaternion(e),this.applyMatrix4(kn),this}rotateX(e){return kn.makeRotationX(e),this.applyMatrix4(kn),this}rotateY(e){return kn.makeRotationY(e),this.applyMatrix4(kn),this}rotateZ(e){return kn.makeRotationZ(e),this.applyMatrix4(kn),this}translate(e,t,n){return kn.makeTranslation(e,t,n),this.applyMatrix4(kn),this}scale(e,t,n){return kn.makeScale(e,t,n),this.applyMatrix4(kn),this}lookAt(e){return vl.lookAt(e),vl.updateMatrix(),this.applyMatrix4(vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let o=e[n];t.push(o.x,o.y,o.z||0)}return this.setAttribute("position",new je(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let o=t[n];Dn.setFromBufferAttribute(o),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(e){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let o=0,r=t.length;o<r;o++){let a=t[o];gr.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(Dn.min,gr.min),Dn.expandByPoint(tn),tn.addVectors(Dn.max,gr.max),Dn.expandByPoint(tn)):(Dn.expandByPoint(gr.min),Dn.expandByPoint(gr.max))}Dn.getCenter(n);let s=0;for(let o=0,r=e.count;o<r;o++)tn.fromBufferAttribute(e,o),s=Math.max(s,n.distanceToSquared(tn));if(t)for(let o=0,r=t.length;o<r;o++){let a=t[o],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)tn.fromBufferAttribute(a,l),c&&(Us.fromBufferAttribute(e,l),tn.add(Us)),s=Math.max(s,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ut(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<n.count;T++)a[T]=new w,c[T]=new w;let l=new w,h=new w,f=new w,u=new le,d=new le,p=new le,y=new w,m=new w;function g(T,z,b){l.fromBufferAttribute(n,T),h.fromBufferAttribute(n,z),f.fromBufferAttribute(n,b),u.fromBufferAttribute(o,T),d.fromBufferAttribute(o,z),p.fromBufferAttribute(o,b),h.sub(l),f.sub(l),d.sub(u),p.sub(u);let E=1/(d.x*p.y-p.x*d.y);isFinite(E)&&(y.copy(h).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(E),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(E),a[T].add(y),a[z].add(y),a[b].add(y),c[T].add(m),c[z].add(m),c[b].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let T=0,z=x.length;T<z;++T){let b=x[T],E=b.start,O=b.count;for(let U=E,B=E+O;U<B;U+=3)g(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let _=new w,v=new w,P=new w,S=new w;function A(T){P.fromBufferAttribute(s,T),S.copy(P);let z=a[T];_.copy(z),_.sub(P.multiplyScalar(P.dot(z))).normalize(),v.crossVectors(S,z);let E=v.dot(c[T])<0?-1:1;r.setXYZW(T,_.x,_.y,_.z,E)}for(let T=0,z=x.length;T<z;++T){let b=x[T],E=b.start,O=b.count;for(let U=E,B=E+O;U<B;U+=3)A(e.getX(U+0)),A(e.getX(U+1)),A(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new w,o=new w,r=new w,a=new w,c=new w,l=new w,h=new w,f=new w;if(e)for(let u=0,d=e.count;u<d;u+=3){let p=e.getX(u+0),y=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,p),o.fromBufferAttribute(t,y),r.fromBufferAttribute(t,m),h.subVectors(r,o),f.subVectors(s,o),h.cross(f),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),o.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),h.subVectors(r,o),f.subVectors(s,o),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)tn.fromBufferAttribute(e,t),tn.normalize(),e.setXYZ(t,tn.x,tn.y,tn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h),d=0,p=0;for(let y=0,m=c.length;y<m;y++){a.isInterleavedBufferAttribute?d=c[y]*a.data.stride+a.offset:d=c[y]*h;for(let g=0;g<h;g++)u[p++]=l[d++]}return new Ut(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let o=this.morphAttributes;for(let a in o){let c=[],l=o[a];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=e(u,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,c=r.length;a<c;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},o=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let o=e.morphAttributes;for(let l in o){let h=[],f=o[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,h=r.length;l<h;l++){let f=r[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},R0=new tt,ts=new fs,fo=new hs,A0=new w,uo=new w,po=new w,mo=new w,xl=new w,go=new w,C0=new w,yo=new w,V=class extends on{constructor(e=new xt,t=new Dt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(o&&a){go.set(0,0,0);for(let c=0,l=o.length;c<l;c++){let h=a[c],f=o[c];h!==0&&(xl.fromBufferAttribute(f,e),r?go.addScaledVector(xl,h):go.addScaledVector(xl.sub(t),h))}t.add(go)}return t}raycast(e,t){let n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fo.copy(n.boundingSphere),fo.applyMatrix4(o),ts.copy(e.ray).recast(e.near),!(fo.containsPoint(ts.origin)===!1&&(ts.intersectSphere(fo,A0)===null||ts.origin.distanceToSquared(A0)>(e.far-e.near)**2))&&(R0.copy(o).invert(),ts.copy(e.ray).applyMatrix4(R0),!(n.boundingBox!==null&&ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ts)))}_computeIntersections(e,t,n){let s,o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,h=o.attributes.uv1,f=o.attributes.normal,u=o.groups,d=o.drawRange;if(a!==null)if(Array.isArray(r))for(let p=0,y=u.length;p<y;p++){let m=u[p],g=r[m.materialIndex],x=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=x,P=_;v<P;v+=3){let S=a.getX(v),A=a.getX(v+1),T=a.getX(v+2);s=_o(this,g,e,n,l,h,f,S,A,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=p,g=y;m<g;m+=3){let x=a.getX(m),_=a.getX(m+1),v=a.getX(m+2);s=_o(this,r,e,n,l,h,f,x,_,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let p=0,y=u.length;p<y;p++){let m=u[p],g=r[m.materialIndex],x=Math.max(m.start,d.start),_=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=x,P=_;v<P;v+=3){let S=v,A=v+1,T=v+2;s=_o(this,g,e,n,l,h,f,S,A,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let m=p,g=y;m<g;m+=3){let x=m,_=m+1,v=m+2;s=_o(this,r,e,n,l,h,f,x,_,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};Ie=class i extends xt{constructor(e=1,t=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};let a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);let c=[],l=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,t,e,r,o,0),p("z","y","x",1,-1,n,t,-e,r,o,1),p("x","z","y",1,1,e,n,t,s,r,2),p("x","z","y",1,-1,e,n,-t,s,r,3),p("x","y","z",1,-1,e,t,n,s,o,4),p("x","y","z",-1,-1,e,t,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(f,2));function p(y,m,g,x,_,v,P,S,A,T,z){let b=v/A,E=P/T,O=v/2,U=P/2,B=S/2,C=A+1,D=T+1,N=0,H=0,Z=new w;for(let k=0;k<D;k++){let ce=k*E-U;for(let G=0;G<C;G++){let ae=G*b-O;Z[y]=ae*x,Z[m]=ce*_,Z[g]=B,l.push(Z.x,Z.y,Z.z),Z[y]=0,Z[m]=0,Z[g]=S>0?1:-1,h.push(Z.x,Z.y,Z.z),f.push(G/A),f.push(1-k/T),N+=1}}for(let k=0;k<T;k++)for(let ce=0;ce<A;ce++){let G=u+ce+C*k,ae=u+ce+C*(k+1),F=u+(ce+1)+C*(k+1),W=u+(ce+1)+C*k;c.push(G,ae,W),c.push(ae,F,W),H+=6}a.addGroup(d,H,z),d+=H,u+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};li={clone:js,merge:xn},Rp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ap=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bt=class extends ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rp,this.fragmentShader=Ap,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=js(e.uniforms),this.uniformsGroups=wp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Jo=class extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=bi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ui=new w,P0=new le,I0=new le,nn=class extends Jo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Cr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Er*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cr*2*Math.atan(Math.tan(Er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z)}getViewSize(e,t){return this.getViewBounds(e,P0,I0),t.subVectors(I0,P0)}setViewOffset(e,t,n,s,o,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Er*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,o=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,t-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}let a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Hs=-90,Os=1,Sc=class extends on{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(Hs,Os,e,t);s.layers=this.layers,this.add(s);let o=new nn(Hs,Os,e,t);o.layers=this.layers,this.add(o);let r=new nn(Hs,Os,e,t);r.layers=this.layers,this.add(r);let a=new nn(Hs,Os,e,t);a.layers=this.layers,this.add(a);let c=new nn(Hs,Os,e,t);c.layers=this.layers,this.add(c);let l=new nn(Hs,Os,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,o,r,a,c]=t;for(let l of t)this.remove(l);if(e===bi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Wo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,r,a,c,l,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,o),e.setRenderTarget(n,1,s),e.render(t,r),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Qo=class extends Hn{constructor(e,t,n,s,o,r,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:$s,super(e,t,n,s,o,r,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Tc=class extends Kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Qo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Un}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ie(5,5,5),o=new bt({name:"CubemapFromEquirect",uniforms:js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yn,blending:ri});o.uniforms.tEquirect.value=t;let r=new V(s,o),a=t.minFilter;return t.minFilter===vi&&(t.minFilter=Un),new Sc(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,n,s){let o=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(o)}},bl=new w,Cp=new w,Pp=new st,Nn=class{constructor(e=new w(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=bl.subVectors(n,t).cross(Cp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(bl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Pp.getNormalMatrix(e),s=this.coplanarPoint(bl).applyMatrix4(e),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ns=new hs,vo=new w,Pr=class{constructor(e=new Nn,t=new Nn,n=new Nn,s=new Nn,o=new Nn,r=new Nn){this.planes=[e,t,n,s,o,r]}set(e,t,n,s,o,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bi){let n=this.planes,s=e.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],h=s[5],f=s[6],u=s[7],d=s[8],p=s[9],y=s[10],m=s[11],g=s[12],x=s[13],_=s[14],v=s[15];if(n[0].setComponents(c-o,u-l,m-d,v-g).normalize(),n[1].setComponents(c+o,u+l,m+d,v+g).normalize(),n[2].setComponents(c+r,u+h,m+p,v+x).normalize(),n[3].setComponents(c-r,u-h,m-p,v-x).normalize(),n[4].setComponents(c-a,u-f,m-y,v-_).normalize(),t===bi)n[5].setComponents(c+a,u+f,m+y,v+_).normalize();else if(t===Wo)n[5].setComponents(a,f,y,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(e){return ns.center.set(0,0,0),ns.radius=.7071067811865476,ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(vo.x=s.normal.x>0?e.max.x:e.min.x,vo.y=s.normal.y>0?e.max.y:e.min.y,vo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(vo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};ft=class i extends xt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let o=e/2,r=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=e/a,u=t/c,d=[],p=[],y=[],m=[];for(let g=0;g<h;g++){let x=g*u-r;for(let _=0;_<l;_++){let v=_*f-o;p.push(v,-x,0),y.push(0,0,1),m.push(_/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let x=0;x<a;x++){let _=x+l*g,v=x+l*(g+1),P=x+1+l*(g+1),S=x+1+l*g;d.push(_,v,S),d.push(v,P,S)}this.setIndex(d),this.setAttribute("position",new je(p,3)),this.setAttribute("normal",new je(y,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Lp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dp=`#ifdef USE_ALPHAHASH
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
#endif`,Np=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Up=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Op=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zp=`#ifdef USE_AOMAP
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
#endif`,Bp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fp=`#ifdef USE_BATCHING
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
#endif`,kp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xp=`#ifdef USE_IRIDESCENCE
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
#endif`,Yp=`#ifdef USE_BUMPMAP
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
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,em=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tm=`#define PI 3.141592653589793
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
} // validated`,nm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,im=`vec3 transformedNormal = objectNormal;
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
#endif`,sm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,om=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,am=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lm="gl_FragColor = linearToOutputTexel( gl_FragColor );",cm=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hm=`#ifdef USE_ENVMAP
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
#endif`,fm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,um=`#ifdef USE_ENVMAP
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
#endif`,dm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ym=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_m=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vm=`#ifdef USE_GRADIENTMAP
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
}`,xm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Em=`uniform bool receiveShadow;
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
#endif`,Sm=`#ifdef USE_ENVMAP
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
#endif`,Tm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cm=`PhysicalMaterial material;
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
#endif`,Pm=`struct PhysicalMaterial {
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
}`,Im=`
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
#endif`,Lm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Um=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Om=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,km=`#if defined( USE_POINTS_UV )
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
#endif`,Gm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ym=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qm=`#ifdef USE_MORPHTARGETS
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
#endif`,Zm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$m=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Km=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,eg=`#ifdef USE_NORMALMAP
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
#endif`,tg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ng=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ig=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,og=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ag=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ug=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gg=`float getShadowMask() {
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
}`,yg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_g=`#ifdef USE_SKINNING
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
#endif`,vg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xg=`#ifdef USE_SKINNING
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
#endif`,bg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Eg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tg=`#ifdef USE_TRANSMISSION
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
#endif`,wg=`#ifdef USE_TRANSMISSION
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
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ig=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lg=`uniform sampler2D t2D;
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
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ng=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Og=`#include <common>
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
}`,zg=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Bg=`#define DISTANCE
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
}`,Fg=`#define DISTANCE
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
}`,kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vg=`uniform float scale;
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
}`,Wg=`uniform vec3 diffuse;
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
}`,Xg=`#include <common>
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
}`,Yg=`uniform vec3 diffuse;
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
}`,qg=`#define LAMBERT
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
}`,Zg=`#define LAMBERT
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
}`,$g=`#define MATCAP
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
}`,Kg=`#define MATCAP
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
}`,Jg=`#define NORMAL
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
}`,Qg=`#define NORMAL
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
}`,jg=`#define PHONG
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
}`,e1=`#define PHONG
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
}`,t1=`#define STANDARD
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
}`,n1=`#define STANDARD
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
}`,i1=`#define TOON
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
}`,s1=`#define TOON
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
}`,r1=`uniform float size;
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
}`,o1=`uniform vec3 diffuse;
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
}`,a1=`#include <common>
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
}`,l1=`uniform vec3 color;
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
}`,c1=`uniform float rotation;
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
}`,h1=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:Lp,alphahash_pars_fragment:Dp,alphamap_fragment:Np,alphamap_pars_fragment:Up,alphatest_fragment:Hp,alphatest_pars_fragment:Op,aomap_fragment:zp,aomap_pars_fragment:Bp,batching_pars_vertex:Fp,batching_vertex:kp,begin_vertex:Gp,beginnormal_vertex:Vp,bsdfs:Wp,iridescence_fragment:Xp,bumpmap_pars_fragment:Yp,clipping_planes_fragment:qp,clipping_planes_pars_fragment:Zp,clipping_planes_pars_vertex:$p,clipping_planes_vertex:Kp,color_fragment:Jp,color_pars_fragment:Qp,color_pars_vertex:jp,color_vertex:em,common:tm,cube_uv_reflection_fragment:nm,defaultnormal_vertex:im,displacementmap_pars_vertex:sm,displacementmap_vertex:rm,emissivemap_fragment:om,emissivemap_pars_fragment:am,colorspace_fragment:lm,colorspace_pars_fragment:cm,envmap_fragment:hm,envmap_common_pars_fragment:fm,envmap_pars_fragment:um,envmap_pars_vertex:dm,envmap_physical_pars_fragment:Sm,envmap_vertex:pm,fog_vertex:mm,fog_pars_vertex:gm,fog_fragment:ym,fog_pars_fragment:_m,gradientmap_pars_fragment:vm,lightmap_pars_fragment:xm,lights_lambert_fragment:bm,lights_lambert_pars_fragment:Mm,lights_pars_begin:Em,lights_toon_fragment:Tm,lights_toon_pars_fragment:wm,lights_phong_fragment:Rm,lights_phong_pars_fragment:Am,lights_physical_fragment:Cm,lights_physical_pars_fragment:Pm,lights_fragment_begin:Im,lights_fragment_maps:Lm,lights_fragment_end:Dm,logdepthbuf_fragment:Nm,logdepthbuf_pars_fragment:Um,logdepthbuf_pars_vertex:Hm,logdepthbuf_vertex:Om,map_fragment:zm,map_pars_fragment:Bm,map_particle_fragment:Fm,map_particle_pars_fragment:km,metalnessmap_fragment:Gm,metalnessmap_pars_fragment:Vm,morphinstance_vertex:Wm,morphcolor_vertex:Xm,morphnormal_vertex:Ym,morphtarget_pars_vertex:qm,morphtarget_vertex:Zm,normal_fragment_begin:$m,normal_fragment_maps:Km,normal_pars_fragment:Jm,normal_pars_vertex:Qm,normal_vertex:jm,normalmap_pars_fragment:eg,clearcoat_normal_fragment_begin:tg,clearcoat_normal_fragment_maps:ng,clearcoat_pars_fragment:ig,iridescence_pars_fragment:sg,opaque_fragment:rg,packing:og,premultiplied_alpha_fragment:ag,project_vertex:lg,dithering_fragment:cg,dithering_pars_fragment:hg,roughnessmap_fragment:fg,roughnessmap_pars_fragment:ug,shadowmap_pars_fragment:dg,shadowmap_pars_vertex:pg,shadowmap_vertex:mg,shadowmask_pars_fragment:gg,skinbase_vertex:yg,skinning_pars_vertex:_g,skinning_vertex:vg,skinnormal_vertex:xg,specularmap_fragment:bg,specularmap_pars_fragment:Mg,tonemapping_fragment:Eg,tonemapping_pars_fragment:Sg,transmission_fragment:Tg,transmission_pars_fragment:wg,uv_pars_fragment:Rg,uv_pars_vertex:Ag,uv_vertex:Cg,worldpos_vertex:Pg,background_vert:Ig,background_frag:Lg,backgroundCube_vert:Dg,backgroundCube_frag:Ng,cube_vert:Ug,cube_frag:Hg,depth_vert:Og,depth_frag:zg,distanceRGBA_vert:Bg,distanceRGBA_frag:Fg,equirect_vert:kg,equirect_frag:Gg,linedashed_vert:Vg,linedashed_frag:Wg,meshbasic_vert:Xg,meshbasic_frag:Yg,meshlambert_vert:qg,meshlambert_frag:Zg,meshmatcap_vert:$g,meshmatcap_frag:Kg,meshnormal_vert:Jg,meshnormal_frag:Qg,meshphong_vert:jg,meshphong_frag:e1,meshphysical_vert:t1,meshphysical_frag:n1,meshtoon_vert:i1,meshtoon_frag:s1,points_vert:r1,points_frag:o1,shadow_vert:a1,shadow_frag:l1,sprite_vert:c1,sprite_frag:h1},Ne={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},ii={basic:{uniforms:xn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:xn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Pe(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:xn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:xn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:xn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Pe(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:xn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:xn([Ne.points,Ne.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:xn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:xn([Ne.common,Ne.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:xn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:xn([Ne.sprite,Ne.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:xn([Ne.common,Ne.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:xn([Ne.lights,Ne.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};ii.physical={uniforms:xn([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};xo={r:0,b:0,g:0},is=new Sn,f1=new tt;er=class extends Jo{constructor(e=-1,t=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,o=n-e,r=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Vs=4,L0=[.125,.215,.35,.446,.526,.582],as=20,Ml=new er,D0=new Pe,El=null,Sl=0,Tl=0,wl=!1,rs=(1+Math.sqrt(5))/2,zs=1/rs,N0=[new w(-rs,zs,0),new w(rs,zs,0),new w(-zs,0,rs),new w(zs,0,rs),new w(0,rs,-zs),new w(0,rs,zs),new w(-1,1,-1),new w(1,1,-1),new w(-1,1,1),new w(1,1,1)],jo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){El=this._renderer.getRenderTarget(),Sl=this._renderer.getActiveCubeFace(),Tl=this._renderer.getActiveMipmapLevel(),wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,n,s,o),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=O0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=H0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(El,Sl,Tl),this._renderer.xr.enabled=wl,e.scissorTest=!1,bo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===$s||e.mapping===Ks?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),El=this._renderer.getRenderTarget(),Sl=this._renderer.getActiveCubeFace(),Tl=this._renderer.getActiveMipmapLevel(),wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:bn,format:Jn,colorSpace:Vi,depthBuffer:!1},s=U0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=U0(e,t,n);let{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_1(o)),this._blurMaterial=v1(o,e,t)}return s}_compileMaterial(e){let t=new V(this._lodPlanes[0],e);this._renderer.compile(t,Ml)}_sceneToCubeUV(e,t,n,s){let a=new nn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(D0),h.toneMapping=zi,h.autoClear=!1;let d=new Dt({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),p=new V(new Ie,d),y=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,y=!0):(d.color.copy(D0),y=!0);for(let g=0;g<6;g++){let x=g%3;x===0?(a.up.set(0,c[g],0),a.lookAt(l[g],0,0)):x===1?(a.up.set(0,0,c[g]),a.lookAt(0,l[g],0)):(a.up.set(0,c[g],0),a.lookAt(0,0,l[g]));let _=this._cubeSize;bo(s,x*_,g>2?_:0,_,_),h.setRenderTarget(s),y&&h.render(p,a),h.render(e,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=u,h.autoClear=f,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===$s||e.mapping===Ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=O0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=H0());let o=s?this._cubemapMaterial:this._equirectMaterial,r=new V(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=e;let c=this._cubeSize;bo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(r,Ml)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let o=1;o<s;o++){let r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=N0[(s-o-1)%N0.length];this._blur(e,o-1,o,r,a)}t.autoClear=n}_blur(e,t,n,s,o){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,s,"latitudinal",o),this._halfBlur(r,e,n,n,s,"longitudinal",o)}_halfBlur(e,t,n,s,o,r,a){let c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new V(this._lodPlanes[s],l),u=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(o)?Math.PI/(2*d):2*Math.PI/(2*as-1),y=o/p,m=isFinite(o)?1+Math.floor(h*y):as;m>as&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${as}`);let g=[],x=0;for(let A=0;A<as;++A){let T=A/y,z=Math.exp(-T*T/2);g.push(z),A===0?x+=z:A<m&&(x+=2*z)}for(let A=0;A<g.length;A++)g[A]=g[A]/x;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=g,u.latitudinal.value=r==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:_}=this;u.dTheta.value=p,u.mipInt.value=_-n;let v=this._sizeLods[s],P=3*v*(s>_-Vs?s-_+Vs:0),S=4*(this._cubeSize-v);bo(t,P,S,3*v,2*v),c.setRenderTarget(t),c.render(f,Ml)}};ea=class extends Hn{constructor(e,t,n,s,o,r,a,c,l,h=Xs){if(h!==Xs&&h!==Qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Xs&&(n=ls),n===void 0&&h===Qs&&(n=Js),super(null,s,o,r,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Gn,this.minFilter=c!==void 0?c:Gn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Of=new Hn,z0=new ea(1,1),zf=new qo,Bf=new Ec,Ff=new Qo,B0=[],F0=[],k0=new Float32Array(16),G0=new Float32Array(9),V0=new Float32Array(4);wc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Y1(t.type)}},Rc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=u2(t.type)}},Ac=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let o=0,r=s.length;o!==r;++o){let a=s[o];a.setValue(e,t[a.id],n)}}},Rl=/(\w+)(\])?(\[|\.)?/g;qs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let o=e.getActiveUniform(t,s),r=e.getUniformLocation(t,o.name);d2(o,r,this)}}setValue(e,t,n,s){let o=this.map[t];o!==void 0&&o.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let o=0,r=t.length;o!==r;++o){let a=t[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,o=e.length;s!==o;++s){let r=e[s];r.id in t&&n.push(r)}return n}};p2=37297,m2=0;Mo=new w;S2=/^[ \t]*#include +<([\w\d./]+)>/gm;T2=new Map;R2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;U2=0,Pc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ic(e),t.set(e,n)),n}},Ic=class{constructor(e){this.id=U2++,this.code=e,this.usedTimes=0}};G2=0;Lc=class extends ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Od,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Dc=class extends ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Y2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q2=`uniform sampler2D shadow_pass;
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
}`;$2={[Ol]:zl,[Bl]:Gl,[Fl]:Vl,[Zs]:kl,[zl]:Ol,[Gl]:Bl,[Vl]:Fl,[kl]:Zs};Nc=class extends nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},nt=class extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}},ey={type:"move"},Tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,o=null,r=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),g=this._getHandJoint(l,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;l.inputState.pinching&&u>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ey)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new nt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ty=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ny=`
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

}`,Uc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Hn,o=e.properties.get(s);o.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bt({vertexShader:ty,fragmentShader:ny,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new V(new ft(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hc=class extends Ei{constructor(e,t){super();let n=this,s=null,o=1,r=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,p=null,y=new Uc,m=t.getContextAttributes(),g=null,x=null,_=[],v=[],P=new le,S=null,A=new nn;A.layers.enable(1),A.viewport=new mt;let T=new nn;T.layers.enable(2),T.viewport=new mt;let z=[A,T],b=new Nc;b.layers.enable(1),b.layers.enable(2);let E=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let W=_[F];return W===void 0&&(W=new Tr,_[F]=W),W.getTargetRaySpace()},this.getControllerGrip=function(F){let W=_[F];return W===void 0&&(W=new Tr,_[F]=W),W.getGripSpace()},this.getHand=function(F){let W=_[F];return W===void 0&&(W=new Tr,_[F]=W),W.getHandSpace()};function U(F){let W=v.indexOf(F.inputSource);if(W===-1)return;let ne=_[W];ne!==void 0&&(ne.update(F.inputSource,F.frame,l||r),ne.dispatchEvent({type:F.type,data:F.inputSource}))}function B(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",C);for(let F=0;F<_.length;F++){let W=v[F];W!==null&&(v[F]=null,_[F].disconnect(W))}E=null,O=null,y.reset(),e.setRenderTarget(g),d=null,u=null,f=null,s=null,x=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){o=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){a=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(F){l=F},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(F){if(s=F,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",B),s.addEventListener("inputsourceschange",C),m.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(P),s.renderState.layers===void 0){let W={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};d=new XRWebGLLayer(s,t,W),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Kt(d.framebufferWidth,d.framebufferHeight,{format:Jn,type:Mi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let W=null,ne=null,J=null;m.depth&&(J=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,W=m.stencil?Qs:Xs,ne=m.stencil?Js:ls);let Re={colorFormat:t.RGBA8,depthFormat:J,scaleFactor:o};f=new XRWebGLBinding(s,t),u=f.createProjectionLayer(Re),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new Kt(u.textureWidth,u.textureHeight,{format:Jn,type:Mi,depthTexture:new ea(u.textureWidth,u.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),ae.setContext(s),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function C(F){for(let W=0;W<F.removed.length;W++){let ne=F.removed[W],J=v.indexOf(ne);J>=0&&(v[J]=null,_[J].disconnect(ne))}for(let W=0;W<F.added.length;W++){let ne=F.added[W],J=v.indexOf(ne);if(J===-1){for(let ie=0;ie<_.length;ie++)if(ie>=v.length){v.push(ne),J=ie;break}else if(v[ie]===null){v[ie]=ne,J=ie;break}if(J===-1)break}let Re=_[J];Re&&Re.connect(ne)}}let D=new w,N=new w;function H(F,W,ne){D.setFromMatrixPosition(W.matrixWorld),N.setFromMatrixPosition(ne.matrixWorld);let J=D.distanceTo(N),Re=W.projectionMatrix.elements,ie=ne.projectionMatrix.elements,ye=Re[14]/(Re[10]-1),_e=Re[14]/(Re[10]+1),K=(Re[9]+1)/Re[5],M=(Re[9]-1)/Re[5],j=(Re[8]-1)/Re[0],fe=(ie[8]+1)/ie[0],te=ye*j,ve=ye*fe,De=J/(-j+fe),Ee=De*-j;if(W.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(Ee),F.translateZ(De),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),Re[10]===-1)F.projectionMatrix.copy(W.projectionMatrix),F.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{let L=ye+De,R=_e+De,$=te-Ee,he=ve+(J-Ee),me=K*_e/R*L,ue=M*_e/R*L;F.projectionMatrix.makePerspective($,he,me,ue,L,R),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function Z(F,W){W===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(W.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(s===null)return;let W=F.near,ne=F.far;y.texture!==null&&(y.depthNear>0&&(W=y.depthNear),y.depthFar>0&&(ne=y.depthFar)),b.near=T.near=A.near=W,b.far=T.far=A.far=ne,(E!==b.near||O!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),E=b.near,O=b.far);let J=F.parent,Re=b.cameras;Z(b,J);for(let ie=0;ie<Re.length;ie++)Z(Re[ie],J);Re.length===2?H(b,A,T):b.projectionMatrix.copy(A.projectionMatrix),k(F,b,J)};function k(F,W,ne){ne===null?F.matrix.copy(W.matrixWorld):(F.matrix.copy(ne.matrixWorld),F.matrix.invert(),F.matrix.multiply(W.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(W.projectionMatrix),F.projectionMatrixInverse.copy(W.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=Cr*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(F){c=F,u!==null&&(u.fixedFoveation=F),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=F)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(b)};let ce=null;function G(F,W){if(h=W.getViewerPose(l||r),p=W,h!==null){let ne=h.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let J=!1;ne.length!==b.cameras.length&&(b.cameras.length=0,J=!0);for(let ie=0;ie<ne.length;ie++){let ye=ne[ie],_e=null;if(d!==null)_e=d.getViewport(ye);else{let M=f.getViewSubImage(u,ye);_e=M.viewport,ie===0&&(e.setRenderTargetTextures(x,M.colorTexture,u.ignoreDepthValues?void 0:M.depthStencilTexture),e.setRenderTarget(x))}let K=z[ie];K===void 0&&(K=new nn,K.layers.enable(ie),K.viewport=new mt,z[ie]=K),K.matrix.fromArray(ye.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(ye.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(_e.x,_e.y,_e.width,_e.height),ie===0&&(b.matrix.copy(K.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),J===!0&&b.cameras.push(K)}let Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")){let ie=f.getDepthInformation(ne[0]);ie&&ie.isValid&&ie.texture&&y.init(e,ie,s.renderState)}}for(let ne=0;ne<_.length;ne++){let J=v[ne],Re=_[ne];J!==null&&Re!==void 0&&Re.update(J,W,l||r)}ce&&ce(F,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),p=null}let ae=new Hf;ae.setAnimationLoop(G),this.setAnimationLoop=function(F){ce=F},this.dispose=function(){}}},ss=new Sn,iy=new tt;ta=class{constructor(e={}){let{canvas:t=cp(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1}=e;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=r;let d=new Uint32Array(4),p=new Int32Array(4),y=null,m=null,g=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=gn,this.toneMapping=zi,this.toneMappingExposure=1;let _=this,v=!1,P=0,S=0,A=null,T=-1,z=null,b=new mt,E=new mt,O=null,U=new Pe(0),B=0,C=t.width,D=t.height,N=1,H=null,Z=null,k=new mt(0,0,C,D),ce=new mt(0,0,C,D),G=!1,ae=new Pr,F=!1,W=!1,ne=new tt,J=new tt,Re=new w,ie=new mt,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function K(){return A===null?N:1}let M=n;function j(I,Y){return t.getContext(I,Y)}try{let I={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${sh}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",Fe,!1),M===null){let Y="webgl2";if(M=j(Y,I),M===null)throw j(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let fe,te,ve,De,Ee,L,R,$,he,me,ue,Se,we,be,$e,xe,Ue,Ze,ze,Te,rt,et,It,X;function Be(){fe=new b1(M),fe.init(),et=new j2(M,fe),te=new m1(M,fe,e,et),ve=new K2(M),te.reverseDepthBuffer&&ve.buffers.depth.setReversed(!0),De=new S1(M),Ee=new O2,L=new Q2(M,fe,ve,Ee,te,et,De),R=new y1(_),$=new x1(_),he=new Ip(M),It=new d1(M,he),me=new M1(M,he,De,It),ue=new w1(M,me,he,De),ze=new T1(M,te,L),xe=new g1(Ee),Se=new H2(_,R,$,fe,te,It,xe),we=new sy(_,Ee),be=new B2,$e=new X2(fe),Ze=new u1(_,R,$,ve,ue,u,c),Ue=new Z2(_,ue,te),X=new ry(M,De,te,ve),Te=new p1(M,fe,De),rt=new E1(M,fe,De),De.programs=Se.programs,_.capabilities=te,_.extensions=fe,_.properties=Ee,_.renderLists=be,_.shadowMap=Ue,_.state=ve,_.info=De}Be();let oe=new Hc(_,M);this.xr=oe,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){let I=fe.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=fe.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(I){I!==void 0&&(N=I,this.setSize(C,D,!1))},this.getSize=function(I){return I.set(C,D)},this.setSize=function(I,Y,Q=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}C=I,D=Y,t.width=Math.floor(I*N),t.height=Math.floor(Y*N),Q===!0&&(t.style.width=I+"px",t.style.height=Y+"px"),this.setViewport(0,0,I,Y)},this.getDrawingBufferSize=function(I){return I.set(C*N,D*N).floor()},this.setDrawingBufferSize=function(I,Y,Q){C=I,D=Y,N=Q,t.width=Math.floor(I*Q),t.height=Math.floor(Y*Q),this.setViewport(0,0,I,Y)},this.getCurrentViewport=function(I){return I.copy(b)},this.getViewport=function(I){return I.copy(k)},this.setViewport=function(I,Y,Q,ee){I.isVector4?k.set(I.x,I.y,I.z,I.w):k.set(I,Y,Q,ee),ve.viewport(b.copy(k).multiplyScalar(N).round())},this.getScissor=function(I){return I.copy(ce)},this.setScissor=function(I,Y,Q,ee){I.isVector4?ce.set(I.x,I.y,I.z,I.w):ce.set(I,Y,Q,ee),ve.scissor(E.copy(ce).multiplyScalar(N).round())},this.getScissorTest=function(){return G},this.setScissorTest=function(I){ve.setScissorTest(G=I)},this.setOpaqueSort=function(I){H=I},this.setTransparentSort=function(I){Z=I},this.getClearColor=function(I){return I.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor.apply(Ze,arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha.apply(Ze,arguments)},this.clear=function(I=!0,Y=!0,Q=!0){let ee=0;if(I){let q=!1;if(A!==null){let Ae=A.texture.format;q=Ae===mh||Ae===ph||Ae===dh}if(q){let Ae=A.texture.type,Oe=Ae===Mi||Ae===ls||Ae===Ar||Ae===Js||Ae===fh||Ae===uh,We=Ze.getClearColor(),Xe=Ze.getClearAlpha(),Ke=We.r,Je=We.g,Ye=We.b;Oe?(d[0]=Ke,d[1]=Je,d[2]=Ye,d[3]=Xe,M.clearBufferuiv(M.COLOR,0,d)):(p[0]=Ke,p[1]=Je,p[2]=Ye,p[3]=Xe,M.clearBufferiv(M.COLOR,0,p))}else ee|=M.COLOR_BUFFER_BIT}Y&&(ee|=M.DEPTH_BUFFER_BIT,M.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),Q&&(ee|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),M.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),be.dispose(),$e.dispose(),Ee.dispose(),R.dispose(),$.dispose(),ue.dispose(),It.dispose(),X.dispose(),Se.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Qh),oe.removeEventListener("sessionend",jh),Qi.stop()};function ge(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function He(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let I=De.autoReset,Y=Ue.enabled,Q=Ue.autoUpdate,ee=Ue.needsUpdate,q=Ue.type;Be(),De.autoReset=I,Ue.enabled=Y,Ue.autoUpdate=Q,Ue.needsUpdate=ee,Ue.type=q}function Fe(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function ht(I){let Y=I.target;Y.removeEventListener("dispose",ht),Yt(Y)}function Yt(I){Mn(I),Ee.remove(I)}function Mn(I){let Y=Ee.get(I).programs;Y!==void 0&&(Y.forEach(function(Q){Se.releaseProgram(Q)}),I.isShaderMaterial&&Se.releaseShaderCache(I))}this.renderBufferDirect=function(I,Y,Q,ee,q,Ae){Y===null&&(Y=ye);let Oe=q.isMesh&&q.matrixWorld.determinant()<0,We=ad(I,Y,Q,ee,q);ve.setMaterial(ee,Oe);let Xe=Q.index,Ke=1;if(ee.wireframe===!0){if(Xe=me.getWireframeAttribute(Q),Xe===void 0)return;Ke=2}let Je=Q.drawRange,Ye=Q.attributes.position,Mt=Je.start*Ke,Lt=(Je.start+Je.count)*Ke;Ae!==null&&(Mt=Math.max(Mt,Ae.start*Ke),Lt=Math.min(Lt,(Ae.start+Ae.count)*Ke)),Xe!==null?(Mt=Math.max(Mt,0),Lt=Math.min(Lt,Xe.count)):Ye!=null&&(Mt=Math.max(Mt,0),Lt=Math.min(Lt,Ye.count));let Ft=Lt-Mt;if(Ft<0||Ft===1/0)return;It.setup(q,ee,We,Q,Xe);let Pn,yt=Te;if(Xe!==null&&(Pn=he.get(Xe),yt=rt,yt.setIndex(Pn)),q.isMesh)ee.wireframe===!0?(ve.setLineWidth(ee.wireframeLinewidth*K()),yt.setMode(M.LINES)):yt.setMode(M.TRIANGLES);else if(q.isLine){let qe=ee.linewidth;qe===void 0&&(qe=1),ve.setLineWidth(qe*K()),q.isLineSegments?yt.setMode(M.LINES):q.isLineLoop?yt.setMode(M.LINE_LOOP):yt.setMode(M.LINE_STRIP)}else q.isPoints?yt.setMode(M.POINTS):q.isSprite&&yt.setMode(M.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)yt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(fe.get("WEBGL_multi_draw"))yt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let qe=q._multiDrawStarts,cn=q._multiDrawCounts,_t=q._multiDrawCount,Yn=Xe?he.get(Xe).bytesPerElement:1,Ss=Ee.get(ee).currentProgram.getUniforms();for(let In=0;In<_t;In++)Ss.setValue(M,"_gl_DrawID",In),yt.render(qe[In]/Yn,cn[In])}else if(q.isInstancedMesh)yt.renderInstances(Mt,Ft,q.count);else if(Q.isInstancedBufferGeometry){let qe=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,cn=Math.min(Q.instanceCount,qe);yt.renderInstances(Mt,Ft,cn)}else yt.render(Mt,Ft)};function pt(I,Y,Q){I.transparent===!0&&I.side===vt&&I.forceSinglePass===!1?(I.side=yn,I.needsUpdate=!0,eo(I,Y,Q),I.side=Fi,I.needsUpdate=!0,eo(I,Y,Q),I.side=vt):eo(I,Y,Q)}this.compile=function(I,Y,Q=null){Q===null&&(Q=I),m=$e.get(Q),m.init(Y),x.push(m),Q.traverseVisible(function(q){q.isLight&&q.layers.test(Y.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),I!==Q&&I.traverseVisible(function(q){q.isLight&&q.layers.test(Y.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),m.setupLights();let ee=new Set;return I.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Ae=q.material;if(Ae)if(Array.isArray(Ae))for(let Oe=0;Oe<Ae.length;Oe++){let We=Ae[Oe];pt(We,Q,q),ee.add(We)}else pt(Ae,Q,q),ee.add(Ae)}),x.pop(),m=null,ee},this.compileAsync=function(I,Y,Q=null){let ee=this.compile(I,Y,Q);return new Promise(q=>{function Ae(){if(ee.forEach(function(Oe){Ee.get(Oe).currentProgram.isReady()&&ee.delete(Oe)}),ee.size===0){q(I);return}setTimeout(Ae,10)}fe.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let En=null;function ui(I){En&&En(I)}function Qh(){Qi.stop()}function jh(){Qi.start()}let Qi=new Hf;Qi.setAnimationLoop(ui),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(I){En=I,oe.setAnimationLoop(I),I===null?Qi.stop():Qi.start()},oe.addEventListener("sessionstart",Qh),oe.addEventListener("sessionend",jh),this.render=function(I,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(Y),Y=oe.getCamera()),I.isScene===!0&&I.onBeforeRender(_,I,Y,A),m=$e.get(I,x.length),m.init(Y),x.push(m),J.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),ae.setFromProjectionMatrix(J),W=this.localClippingEnabled,F=xe.init(this.clippingPlanes,W),y=be.get(I,g.length),y.init(),g.push(y),oe.enabled===!0&&oe.isPresenting===!0){let Ae=_.xr.getDepthSensingMesh();Ae!==null&&$a(Ae,Y,-1/0,_.sortObjects)}$a(I,Y,0,_.sortObjects),y.finish(),_.sortObjects===!0&&y.sort(H,Z),_e=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,_e&&Ze.addToRenderList(y,I),this.info.render.frame++,F===!0&&xe.beginShadows();let Q=m.state.shadowsArray;Ue.render(Q,I,Y),F===!0&&xe.endShadows(),this.info.autoReset===!0&&this.info.reset();let ee=y.opaque,q=y.transmissive;if(m.setupLights(),Y.isArrayCamera){let Ae=Y.cameras;if(q.length>0)for(let Oe=0,We=Ae.length;Oe<We;Oe++){let Xe=Ae[Oe];t0(ee,q,I,Xe)}_e&&Ze.render(I);for(let Oe=0,We=Ae.length;Oe<We;Oe++){let Xe=Ae[Oe];e0(y,I,Xe,Xe.viewport)}}else q.length>0&&t0(ee,q,I,Y),_e&&Ze.render(I),e0(y,I,Y);A!==null&&(L.updateMultisampleRenderTarget(A),L.updateRenderTargetMipmap(A)),I.isScene===!0&&I.onAfterRender(_,I,Y),It.resetDefaultState(),T=-1,z=null,x.pop(),x.length>0?(m=x[x.length-1],F===!0&&xe.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,g.pop(),g.length>0?y=g[g.length-1]:y=null};function $a(I,Y,Q,ee){if(I.visible===!1)return;if(I.layers.test(Y.layers)){if(I.isGroup)Q=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Y);else if(I.isLight)m.pushLight(I),I.castShadow&&m.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||ae.intersectsSprite(I)){ee&&ie.setFromMatrixPosition(I.matrixWorld).applyMatrix4(J);let Oe=ue.update(I),We=I.material;We.visible&&y.push(I,Oe,We,Q,ie.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||ae.intersectsObject(I))){let Oe=ue.update(I),We=I.material;if(ee&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),ie.copy(I.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),ie.copy(Oe.boundingSphere.center)),ie.applyMatrix4(I.matrixWorld).applyMatrix4(J)),Array.isArray(We)){let Xe=Oe.groups;for(let Ke=0,Je=Xe.length;Ke<Je;Ke++){let Ye=Xe[Ke],Mt=We[Ye.materialIndex];Mt&&Mt.visible&&y.push(I,Oe,Mt,Q,ie.z,Ye)}}else We.visible&&y.push(I,Oe,We,Q,ie.z,null)}}let Ae=I.children;for(let Oe=0,We=Ae.length;Oe<We;Oe++)$a(Ae[Oe],Y,Q,ee)}function e0(I,Y,Q,ee){let q=I.opaque,Ae=I.transmissive,Oe=I.transparent;m.setupLightsView(Q),F===!0&&xe.setGlobalState(_.clippingPlanes,Q),ee&&ve.viewport(b.copy(ee)),q.length>0&&jr(q,Y,Q),Ae.length>0&&jr(Ae,Y,Q),Oe.length>0&&jr(Oe,Y,Q),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function t0(I,Y,Q,ee){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ee.id]===void 0&&(m.state.transmissionRenderTarget[ee.id]=new Kt(1,1,{generateMipmaps:!0,type:fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float")?bn:Mi,minFilter:vi,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));let Ae=m.state.transmissionRenderTarget[ee.id],Oe=ee.viewport||b;Ae.setSize(Oe.z,Oe.w);let We=_.getRenderTarget();_.setRenderTarget(Ae),_.getClearColor(U),B=_.getClearAlpha(),B<1&&_.setClearColor(16777215,.5),_.clear(),_e&&Ze.render(Q);let Xe=_.toneMapping;_.toneMapping=zi;let Ke=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),m.setupLightsView(ee),F===!0&&xe.setGlobalState(_.clippingPlanes,ee),jr(I,Q,ee),L.updateMultisampleRenderTarget(Ae),L.updateRenderTargetMipmap(Ae),fe.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let Ye=0,Mt=Y.length;Ye<Mt;Ye++){let Lt=Y[Ye],Ft=Lt.object,Pn=Lt.geometry,yt=Lt.material,qe=Lt.group;if(yt.side===vt&&Ft.layers.test(ee.layers)){let cn=yt.side;yt.side=yn,yt.needsUpdate=!0,n0(Ft,Q,ee,Pn,yt,qe),yt.side=cn,yt.needsUpdate=!0,Je=!0}}Je===!0&&(L.updateMultisampleRenderTarget(Ae),L.updateRenderTargetMipmap(Ae))}_.setRenderTarget(We),_.setClearColor(U,B),Ke!==void 0&&(ee.viewport=Ke),_.toneMapping=Xe}function jr(I,Y,Q){let ee=Y.isScene===!0?Y.overrideMaterial:null;for(let q=0,Ae=I.length;q<Ae;q++){let Oe=I[q],We=Oe.object,Xe=Oe.geometry,Ke=ee===null?Oe.material:ee,Je=Oe.group;We.layers.test(Q.layers)&&n0(We,Y,Q,Xe,Ke,Je)}}function n0(I,Y,Q,ee,q,Ae){I.onBeforeRender(_,Y,Q,ee,q,Ae),I.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),q.onBeforeRender(_,Y,Q,ee,I,Ae),q.transparent===!0&&q.side===vt&&q.forceSinglePass===!1?(q.side=yn,q.needsUpdate=!0,_.renderBufferDirect(Q,Y,ee,q,I,Ae),q.side=Fi,q.needsUpdate=!0,_.renderBufferDirect(Q,Y,ee,q,I,Ae),q.side=vt):_.renderBufferDirect(Q,Y,ee,q,I,Ae),I.onAfterRender(_,Y,Q,ee,q,Ae)}function eo(I,Y,Q){Y.isScene!==!0&&(Y=ye);let ee=Ee.get(I),q=m.state.lights,Ae=m.state.shadowsArray,Oe=q.state.version,We=Se.getParameters(I,q.state,Ae,Y,Q),Xe=Se.getProgramCacheKey(We),Ke=ee.programs;ee.environment=I.isMeshStandardMaterial?Y.environment:null,ee.fog=Y.fog,ee.envMap=(I.isMeshStandardMaterial?$:R).get(I.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&I.envMap===null?Y.environmentRotation:I.envMapRotation,Ke===void 0&&(I.addEventListener("dispose",ht),Ke=new Map,ee.programs=Ke);let Je=Ke.get(Xe);if(Je!==void 0){if(ee.currentProgram===Je&&ee.lightsStateVersion===Oe)return s0(I,We),Je}else We.uniforms=Se.getUniforms(I),I.onBeforeCompile(We,_),Je=Se.acquireProgram(We,Xe),Ke.set(Xe,Je),ee.uniforms=We.uniforms;let Ye=ee.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ye.clippingPlanes=xe.uniform),s0(I,We),ee.needsLights=cd(I),ee.lightsStateVersion=Oe,ee.needsLights&&(Ye.ambientLightColor.value=q.state.ambient,Ye.lightProbe.value=q.state.probe,Ye.directionalLights.value=q.state.directional,Ye.directionalLightShadows.value=q.state.directionalShadow,Ye.spotLights.value=q.state.spot,Ye.spotLightShadows.value=q.state.spotShadow,Ye.rectAreaLights.value=q.state.rectArea,Ye.ltc_1.value=q.state.rectAreaLTC1,Ye.ltc_2.value=q.state.rectAreaLTC2,Ye.pointLights.value=q.state.point,Ye.pointLightShadows.value=q.state.pointShadow,Ye.hemisphereLights.value=q.state.hemi,Ye.directionalShadowMap.value=q.state.directionalShadowMap,Ye.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ye.spotShadowMap.value=q.state.spotShadowMap,Ye.spotLightMatrix.value=q.state.spotLightMatrix,Ye.spotLightMap.value=q.state.spotLightMap,Ye.pointShadowMap.value=q.state.pointShadowMap,Ye.pointShadowMatrix.value=q.state.pointShadowMatrix),ee.currentProgram=Je,ee.uniformsList=null,Je}function i0(I){if(I.uniformsList===null){let Y=I.currentProgram.getUniforms();I.uniformsList=qs.seqWithValue(Y.seq,I.uniforms)}return I.uniformsList}function s0(I,Y){let Q=Ee.get(I);Q.outputColorSpace=Y.outputColorSpace,Q.batching=Y.batching,Q.batchingColor=Y.batchingColor,Q.instancing=Y.instancing,Q.instancingColor=Y.instancingColor,Q.instancingMorph=Y.instancingMorph,Q.skinning=Y.skinning,Q.morphTargets=Y.morphTargets,Q.morphNormals=Y.morphNormals,Q.morphColors=Y.morphColors,Q.morphTargetsCount=Y.morphTargetsCount,Q.numClippingPlanes=Y.numClippingPlanes,Q.numIntersection=Y.numClipIntersection,Q.vertexAlphas=Y.vertexAlphas,Q.vertexTangents=Y.vertexTangents,Q.toneMapping=Y.toneMapping}function ad(I,Y,Q,ee,q){Y.isScene!==!0&&(Y=ye),L.resetTextureUnits();let Ae=Y.fog,Oe=ee.isMeshStandardMaterial?Y.environment:null,We=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Vi,Xe=(ee.isMeshStandardMaterial?$:R).get(ee.envMap||Oe),Ke=ee.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Je=!!Q.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Ye=!!Q.morphAttributes.position,Mt=!!Q.morphAttributes.normal,Lt=!!Q.morphAttributes.color,Ft=zi;ee.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ft=_.toneMapping);let Pn=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,yt=Pn!==void 0?Pn.length:0,qe=Ee.get(ee),cn=m.state.lights;if(F===!0&&(W===!0||I!==z)){let Fn=I===z&&ee.id===T;xe.setState(ee,I,Fn)}let _t=!1;ee.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==cn.state.version||qe.outputColorSpace!==We||q.isBatchedMesh&&qe.batching===!1||!q.isBatchedMesh&&qe.batching===!0||q.isBatchedMesh&&qe.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&qe.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&qe.instancing===!1||!q.isInstancedMesh&&qe.instancing===!0||q.isSkinnedMesh&&qe.skinning===!1||!q.isSkinnedMesh&&qe.skinning===!0||q.isInstancedMesh&&qe.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&qe.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&qe.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&qe.instancingMorph===!1&&q.morphTexture!==null||qe.envMap!==Xe||ee.fog===!0&&qe.fog!==Ae||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==xe.numPlanes||qe.numIntersection!==xe.numIntersection)||qe.vertexAlphas!==Ke||qe.vertexTangents!==Je||qe.morphTargets!==Ye||qe.morphNormals!==Mt||qe.morphColors!==Lt||qe.toneMapping!==Ft||qe.morphTargetsCount!==yt)&&(_t=!0):(_t=!0,qe.__version=ee.version);let Yn=qe.currentProgram;_t===!0&&(Yn=eo(ee,Y,q));let Ss=!1,In=!1,Ka=!1,Gt=Yn.getUniforms(),Ci=qe.uniforms;if(ve.useProgram(Yn.program)&&(Ss=!0,In=!0,Ka=!0),ee.id!==T&&(T=ee.id,In=!0),Ss||z!==I){te.reverseDepthBuffer?(ne.copy(I.projectionMatrix),fp(ne),up(ne),Gt.setValue(M,"projectionMatrix",ne)):Gt.setValue(M,"projectionMatrix",I.projectionMatrix),Gt.setValue(M,"viewMatrix",I.matrixWorldInverse);let Fn=Gt.map.cameraPosition;Fn!==void 0&&Fn.setValue(M,Re.setFromMatrixPosition(I.matrixWorld)),te.logarithmicDepthBuffer&&Gt.setValue(M,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Gt.setValue(M,"isOrthographic",I.isOrthographicCamera===!0),z!==I&&(z=I,In=!0,Ka=!0)}if(q.isSkinnedMesh){Gt.setOptional(M,q,"bindMatrix"),Gt.setOptional(M,q,"bindMatrixInverse");let Fn=q.skeleton;Fn&&(Fn.boneTexture===null&&Fn.computeBoneTexture(),Gt.setValue(M,"boneTexture",Fn.boneTexture,L))}q.isBatchedMesh&&(Gt.setOptional(M,q,"batchingTexture"),Gt.setValue(M,"batchingTexture",q._matricesTexture,L),Gt.setOptional(M,q,"batchingIdTexture"),Gt.setValue(M,"batchingIdTexture",q._indirectTexture,L),Gt.setOptional(M,q,"batchingColorTexture"),q._colorsTexture!==null&&Gt.setValue(M,"batchingColorTexture",q._colorsTexture,L));let Ja=Q.morphAttributes;if((Ja.position!==void 0||Ja.normal!==void 0||Ja.color!==void 0)&&ze.update(q,Q,Yn),(In||qe.receiveShadow!==q.receiveShadow)&&(qe.receiveShadow=q.receiveShadow,Gt.setValue(M,"receiveShadow",q.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(Ci.envMap.value=Xe,Ci.flipEnvMap.value=Xe.isCubeTexture&&Xe.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&Y.environment!==null&&(Ci.envMapIntensity.value=Y.environmentIntensity),In&&(Gt.setValue(M,"toneMappingExposure",_.toneMappingExposure),qe.needsLights&&ld(Ci,Ka),Ae&&ee.fog===!0&&we.refreshFogUniforms(Ci,Ae),we.refreshMaterialUniforms(Ci,ee,N,D,m.state.transmissionRenderTarget[I.id]),qs.upload(M,i0(qe),Ci,L)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(qs.upload(M,i0(qe),Ci,L),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Gt.setValue(M,"center",q.center),Gt.setValue(M,"modelViewMatrix",q.modelViewMatrix),Gt.setValue(M,"normalMatrix",q.normalMatrix),Gt.setValue(M,"modelMatrix",q.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){let Fn=ee.uniformsGroups;for(let Qa=0,hd=Fn.length;Qa<hd;Qa++){let r0=Fn[Qa];X.update(r0,Yn),X.bind(r0,Yn)}}return Yn}function ld(I,Y){I.ambientLightColor.needsUpdate=Y,I.lightProbe.needsUpdate=Y,I.directionalLights.needsUpdate=Y,I.directionalLightShadows.needsUpdate=Y,I.pointLights.needsUpdate=Y,I.pointLightShadows.needsUpdate=Y,I.spotLights.needsUpdate=Y,I.spotLightShadows.needsUpdate=Y,I.rectAreaLights.needsUpdate=Y,I.hemisphereLights.needsUpdate=Y}function cd(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(I,Y,Q){Ee.get(I.texture).__webglTexture=Y,Ee.get(I.depthTexture).__webglTexture=Q;let ee=Ee.get(I);ee.__hasExternalTextures=!0,ee.__autoAllocateDepthBuffer=Q===void 0,ee.__autoAllocateDepthBuffer||fe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ee.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,Y){let Q=Ee.get(I);Q.__webglFramebuffer=Y,Q.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(I,Y=0,Q=0){A=I,P=Y,S=Q;let ee=!0,q=null,Ae=!1,Oe=!1;if(I){let Xe=Ee.get(I);if(Xe.__useDefaultFramebuffer!==void 0)ve.bindFramebuffer(M.FRAMEBUFFER,null),ee=!1;else if(Xe.__webglFramebuffer===void 0)L.setupRenderTarget(I);else if(Xe.__hasExternalTextures)L.rebindTextures(I,Ee.get(I.texture).__webglTexture,Ee.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Ye=I.depthTexture;if(Xe.__boundDepthTexture!==Ye){if(Ye!==null&&Ee.has(Ye)&&(I.width!==Ye.image.width||I.height!==Ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(I)}}let Ke=I.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(Oe=!0);let Je=Ee.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Je[Y])?q=Je[Y][Q]:q=Je[Y],Ae=!0):I.samples>0&&L.useMultisampledRTT(I)===!1?q=Ee.get(I).__webglMultisampledFramebuffer:Array.isArray(Je)?q=Je[Q]:q=Je,b.copy(I.viewport),E.copy(I.scissor),O=I.scissorTest}else b.copy(k).multiplyScalar(N).floor(),E.copy(ce).multiplyScalar(N).floor(),O=G;if(ve.bindFramebuffer(M.FRAMEBUFFER,q)&&ee&&ve.drawBuffers(I,q),ve.viewport(b),ve.scissor(E),ve.setScissorTest(O),Ae){let Xe=Ee.get(I.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Xe.__webglTexture,Q)}else if(Oe){let Xe=Ee.get(I.texture),Ke=Y||0;M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,Xe.__webglTexture,Q||0,Ke)}T=-1},this.readRenderTargetPixels=function(I,Y,Q,ee,q,Ae,Oe){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=Ee.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Oe!==void 0&&(We=We[Oe]),We){ve.bindFramebuffer(M.FRAMEBUFFER,We);try{let Xe=I.texture,Ke=Xe.format,Je=Xe.type;if(!te.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=I.width-ee&&Q>=0&&Q<=I.height-q&&M.readPixels(Y,Q,ee,q,et.convert(Ke),et.convert(Je),Ae)}finally{let Xe=A!==null?Ee.get(A).__webglFramebuffer:null;ve.bindFramebuffer(M.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(I,Y,Q,ee,q,Ae,Oe){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=Ee.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Oe!==void 0&&(We=We[Oe]),We){let Xe=I.texture,Ke=Xe.format,Je=Xe.type;if(!te.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=I.width-ee&&Q>=0&&Q<=I.height-q){ve.bindFramebuffer(M.FRAMEBUFFER,We);let Ye=M.createBuffer();M.bindBuffer(M.PIXEL_PACK_BUFFER,Ye),M.bufferData(M.PIXEL_PACK_BUFFER,Ae.byteLength,M.STREAM_READ),M.readPixels(Y,Q,ee,q,et.convert(Ke),et.convert(Je),0);let Mt=A!==null?Ee.get(A).__webglFramebuffer:null;ve.bindFramebuffer(M.FRAMEBUFFER,Mt);let Lt=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await hp(M,Lt,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,Ye),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,Ae),M.deleteBuffer(Ye),M.deleteSync(Lt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,Y=null,Q=0){I.isTexture!==!0&&(Bo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,I=arguments[1]);let ee=Math.pow(2,-Q),q=Math.floor(I.image.width*ee),Ae=Math.floor(I.image.height*ee),Oe=Y!==null?Y.x:0,We=Y!==null?Y.y:0;L.setTexture2D(I,0),M.copyTexSubImage2D(M.TEXTURE_2D,Q,0,0,Oe,We,q,Ae),ve.unbindTexture()},this.copyTextureToTexture=function(I,Y,Q=null,ee=null,q=0){I.isTexture!==!0&&(Bo("WebGLRenderer: copyTextureToTexture function signature has changed."),ee=arguments[0]||null,I=arguments[1],Y=arguments[2],q=arguments[3]||0,Q=null);let Ae,Oe,We,Xe,Ke,Je;Q!==null?(Ae=Q.max.x-Q.min.x,Oe=Q.max.y-Q.min.y,We=Q.min.x,Xe=Q.min.y):(Ae=I.image.width,Oe=I.image.height,We=0,Xe=0),ee!==null?(Ke=ee.x,Je=ee.y):(Ke=0,Je=0);let Ye=et.convert(Y.format),Mt=et.convert(Y.type);L.setTexture2D(Y,0),M.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,Y.flipY),M.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),M.pixelStorei(M.UNPACK_ALIGNMENT,Y.unpackAlignment);let Lt=M.getParameter(M.UNPACK_ROW_LENGTH),Ft=M.getParameter(M.UNPACK_IMAGE_HEIGHT),Pn=M.getParameter(M.UNPACK_SKIP_PIXELS),yt=M.getParameter(M.UNPACK_SKIP_ROWS),qe=M.getParameter(M.UNPACK_SKIP_IMAGES),cn=I.isCompressedTexture?I.mipmaps[q]:I.image;M.pixelStorei(M.UNPACK_ROW_LENGTH,cn.width),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,cn.height),M.pixelStorei(M.UNPACK_SKIP_PIXELS,We),M.pixelStorei(M.UNPACK_SKIP_ROWS,Xe),I.isDataTexture?M.texSubImage2D(M.TEXTURE_2D,q,Ke,Je,Ae,Oe,Ye,Mt,cn.data):I.isCompressedTexture?M.compressedTexSubImage2D(M.TEXTURE_2D,q,Ke,Je,cn.width,cn.height,Ye,cn.data):M.texSubImage2D(M.TEXTURE_2D,q,Ke,Je,Ae,Oe,Ye,Mt,cn),M.pixelStorei(M.UNPACK_ROW_LENGTH,Lt),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,Ft),M.pixelStorei(M.UNPACK_SKIP_PIXELS,Pn),M.pixelStorei(M.UNPACK_SKIP_ROWS,yt),M.pixelStorei(M.UNPACK_SKIP_IMAGES,qe),q===0&&Y.generateMipmaps&&M.generateMipmap(M.TEXTURE_2D),ve.unbindTexture()},this.copyTextureToTexture3D=function(I,Y,Q=null,ee=null,q=0){I.isTexture!==!0&&(Bo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,ee=arguments[1]||null,I=arguments[2],Y=arguments[3],q=arguments[4]||0);let Ae,Oe,We,Xe,Ke,Je,Ye,Mt,Lt,Ft=I.isCompressedTexture?I.mipmaps[q]:I.image;Q!==null?(Ae=Q.max.x-Q.min.x,Oe=Q.max.y-Q.min.y,We=Q.max.z-Q.min.z,Xe=Q.min.x,Ke=Q.min.y,Je=Q.min.z):(Ae=Ft.width,Oe=Ft.height,We=Ft.depth,Xe=0,Ke=0,Je=0),ee!==null?(Ye=ee.x,Mt=ee.y,Lt=ee.z):(Ye=0,Mt=0,Lt=0);let Pn=et.convert(Y.format),yt=et.convert(Y.type),qe;if(Y.isData3DTexture)L.setTexture3D(Y,0),qe=M.TEXTURE_3D;else if(Y.isDataArrayTexture||Y.isCompressedArrayTexture)L.setTexture2DArray(Y,0),qe=M.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}M.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,Y.flipY),M.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),M.pixelStorei(M.UNPACK_ALIGNMENT,Y.unpackAlignment);let cn=M.getParameter(M.UNPACK_ROW_LENGTH),_t=M.getParameter(M.UNPACK_IMAGE_HEIGHT),Yn=M.getParameter(M.UNPACK_SKIP_PIXELS),Ss=M.getParameter(M.UNPACK_SKIP_ROWS),In=M.getParameter(M.UNPACK_SKIP_IMAGES);M.pixelStorei(M.UNPACK_ROW_LENGTH,Ft.width),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,Ft.height),M.pixelStorei(M.UNPACK_SKIP_PIXELS,Xe),M.pixelStorei(M.UNPACK_SKIP_ROWS,Ke),M.pixelStorei(M.UNPACK_SKIP_IMAGES,Je),I.isDataTexture||I.isData3DTexture?M.texSubImage3D(qe,q,Ye,Mt,Lt,Ae,Oe,We,Pn,yt,Ft.data):Y.isCompressedArrayTexture?M.compressedTexSubImage3D(qe,q,Ye,Mt,Lt,Ae,Oe,We,Pn,Ft.data):M.texSubImage3D(qe,q,Ye,Mt,Lt,Ae,Oe,We,Pn,yt,Ft),M.pixelStorei(M.UNPACK_ROW_LENGTH,cn),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,_t),M.pixelStorei(M.UNPACK_SKIP_PIXELS,Yn),M.pixelStorei(M.UNPACK_SKIP_ROWS,Ss),M.pixelStorei(M.UNPACK_SKIP_IMAGES,In),q===0&&Y.generateMipmaps&&M.generateMipmap(qe),ve.unbindTexture()},this.initRenderTarget=function(I){Ee.get(I).__webglFramebuffer===void 0&&L.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?L.setTextureCube(I,0):I.isData3DTexture?L.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?L.setTexture2DArray(I,0):L.setTexture2D(I,0),ve.unbindTexture()},this.resetState=function(){P=0,S=0,A=null,ve.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===gh?"display-p3":"srgb",t.unpackColorSpace=dt.workingColorSpace===Ea?"display-p3":"srgb"}},na=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},ia=class extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},sa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=xc,this.updateRanges=[],this.version=0,this.uuid=oi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,o=this.stride;s<o;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},vn=new w,Ir=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix4(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyNormalMatrix(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.transformDirection(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Et(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Kn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Kn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Kn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Kn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array),o=Et(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=o,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return new Ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Lr=class extends ai{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},yr=new w,Fs=new w,ks=new w,Gs=new le,_r=new le,kf=new tt,Eo=new w,vr=new w,So=new w,tf=new le,Al=new le,nf=new le,ra=class extends on{constructor(e=new Lr){if(super(),this.isSprite=!0,this.type="Sprite",Bs===void 0){Bs=new xt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new sa(t,5);Bs.setIndex([0,1,2,0,2,3]),Bs.setAttribute("position",new Ir(n,3,0,!1)),Bs.setAttribute("uv",new Ir(n,2,3,!1))}this.geometry=Bs,this.material=e,this.center=new le(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Fs.setFromMatrixScale(this.matrixWorld),kf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ks.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Fs.multiplyScalar(-ks.z);let n=this.material.rotation,s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));let r=this.center;To(Eo.set(-.5,-.5,0),ks,r,Fs,s,o),To(vr.set(.5,-.5,0),ks,r,Fs,s,o),To(So.set(.5,.5,0),ks,r,Fs,s,o),tf.set(0,0),Al.set(1,0),nf.set(1,1);let a=e.ray.intersectTriangle(Eo,vr,So,!1,yr);if(a===null&&(To(vr.set(-.5,.5,0),ks,r,Fs,s,o),Al.set(0,1),a=e.ray.intersectTriangle(Eo,So,vr,!1,yr),a===null))return;let c=e.ray.origin.distanceTo(yr);c<e.near||c>e.far||t.push({distance:c,point:yr.clone(),uv:Oi.getInterpolation(yr,Eo,vr,So,tf,Al,nf,new le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};Dr=class extends ai{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},oa=new w,aa=new w,sf=new tt,xr=new fs,wo=new hs,Cl=new w,rf=new w,Oc=class extends on{constructor(e=new xt,t=new Dr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,o=t.count;s<o;s++)oa.fromBufferAttribute(t,s-1),aa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=oa.distanceTo(aa);e.setAttribute("lineDistance",new je(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,o=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(s),wo.radius+=o,e.ray.intersectsSphere(wo)===!1)return;sf.copy(s).invert(),xr.copy(e.ray).applyMatrix4(sf);let a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let y=d,m=p-1;y<m;y+=l){let g=h.getX(y),x=h.getX(y+1),_=Ro(this,e,xr,c,g,x);_&&t.push(_)}if(this.isLineLoop){let y=h.getX(p-1),m=h.getX(d),g=Ro(this,e,xr,c,y,m);g&&t.push(g)}}else{let d=Math.max(0,r.start),p=Math.min(u.count,r.start+r.count);for(let y=d,m=p-1;y<m;y+=l){let g=Ro(this,e,xr,c,y,y+1);g&&t.push(g)}if(this.isLineLoop){let y=Ro(this,e,xr,c,p-1,d);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};of=new w,af=new w,la=class extends Oc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,o=t.count;s<o;s+=2)of.fromBufferAttribute(t,s),af.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+of.distanceTo(af);e.setAttribute("lineDistance",new je(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Nr=class extends ai{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},lf=new tt,zc=new fs,Ao=new hs,Co=new w,us=class extends on{constructor(e=new xt,t=new Nr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,o=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ao.copy(n.boundingSphere),Ao.applyMatrix4(s),Ao.radius+=o,e.ray.intersectsSphere(Ao)===!1)return;lf.copy(s).invert(),zc.copy(e.ray).applyMatrix4(lf);let a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let u=Math.max(0,r.start),d=Math.min(l.count,r.start+r.count);for(let p=u,y=d;p<y;p++){let m=l.getX(p);Co.fromBufferAttribute(f,m),cf(Co,m,c,s,e,t,this)}}else{let u=Math.max(0,r.start),d=Math.min(f.count,r.start+r.count);for(let p=u,y=d;p<y;p++)Co.fromBufferAttribute(f,p),cf(Co,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};tr=class extends Hn{constructor(e,t,n,s,o,r,a,c,l){super(e,t,n,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),o=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),o+=n.distanceTo(s),t.push(o),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,o=n.length,r;t?r=t:r=e*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(o-1);let h=n[s],u=n[s+1]-h,d=(r-h)/u;return(s+d)/(o-1)}getTangent(e,t){let s=e-1e-4,o=e+1e-4;s<0&&(s=0),o>1&&(o=1);let r=this.getPoint(s),a=this.getPoint(o),c=t||(r.isVector2?new le:new w);return c.copy(a).sub(r).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new w,s=[],o=[],r=[],a=new w,c=new tt;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new w)}o[0]=new w,r[0]=new w;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let d=1;d<=e;d++){if(o[d]=o[d-1].clone(),r[d]=r[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Zt(s[d-1].dot(s[d]),-1,1));o[d].applyMatrix4(c.makeRotationAxis(a,p))}r[d].crossVectors(s[d],o[d])}if(t===!0){let d=Math.acos(Zt(o[0].dot(o[e]),-1,1));d/=e,s[0].dot(a.crossVectors(o[0],o[e]))>0&&(d=-d);for(let p=1;p<=e;p++)o[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),r[p].crossVectors(s[p],o[p])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ur=class extends Wn{constructor(e=0,t=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new le){let n=t,s=Math.PI*2,o=this.aEndAngle-this.aStartAngle,r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);let a=this.aStartAngle+e*o,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*h-d*f+this.aX,l=u*f+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Bc=class extends Ur{constructor(e,t,n,s,o,r){super(e,t,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}};Po=new w,Pl=new vh,Il=new vh,Ll=new vh,hn=class extends Wn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new w){let n=t,s=this.points,o=s.length,r=(o-(this.closed?0:1))*e,a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%o]:(Po.subVectors(s[0],s[1]).add(s[0]),l=Po);let f=s[a%o],u=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(Po.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=Po),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(f),d),y=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);y<1e-4&&(y=1),p<1e-4&&(p=y),m<1e-4&&(m=y),Pl.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,p,y,m),Il.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,p,y,m),Ll.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,p,y,m)}else this.curveType==="catmullrom"&&(Pl.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),Il.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),Ll.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(Pl.calc(c),Il.calc(c),Ll.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new w().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};ca=class extends Wn{constructor(e=new le,t=new le,n=new le,s=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new le){let n=t,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Rr(e,s.x,o.x,r.x,a.x),Rr(e,s.y,o.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fc=class extends Wn{constructor(e=new w,t=new w,n=new w,s=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new w){let n=t,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Rr(e,s.x,o.x,r.x,a.x),Rr(e,s.y,o.y,r.y,a.y),Rr(e,s.z,o.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ha=class extends Wn{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kc=class extends Wn{constructor(e=new w,t=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new w){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new w){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fa=class extends Wn{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){let n=t,s=this.v0,o=this.v1,r=this.v2;return n.set(wr(e,s.x,o.x,r.x),wr(e,s.y,o.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ua=class extends Wn{constructor(e=new w,t=new w,n=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new w){let n=t,s=this.v0,o=this.v1,r=this.v2;return n.set(wr(e,s.x,o.x,r.x),wr(e,s.y,o.y,r.y),wr(e,s.z,o.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},da=class extends Wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let n=t,s=this.points,o=(s.length-1)*e,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],h=s[r>s.length-2?s.length-1:r+1],f=s[r>s.length-3?s.length-1:r+2];return n.set(hf(a,c.x,l.x,h.x,f.x),hf(a,c.y,l.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new le().fromArray(s))}return this}},pa=Object.freeze({__proto__:null,ArcCurve:Bc,CatmullRomCurve3:hn,CubicBezierCurve:ca,CubicBezierCurve3:Fc,EllipseCurve:Ur,LineCurve:ha,LineCurve3:kc,QuadraticBezierCurve:fa,QuadraticBezierCurve3:ua,SplineCurve:da}),Gc=class extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),o=0;for(;o<s.length;){if(s[o]>=n){let r=s[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,t)}o++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,o=this.curves;s<o.length;s++){let r=o[s],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,c=r.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new pa[s.type]().fromJSON(s))}return this}},Hr=class extends Gc{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ha(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let o=new fa(this.currentPoint.clone(),new le(e,t),new le(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,o,r){let a=new ca(this.currentPoint.clone(),new le(e,t),new le(n,s),new le(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new da(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,o,r){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,o,r),this}absarc(e,t,n,s,o,r){return this.absellipse(e,t,n,n,s,o,r),this}ellipse(e,t,n,s,o,r,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,o,r,a,c),this}absellipse(e,t,n,s,o,r,a,c){let l=new Ur(e,t,n,s,o,r,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Vc=class i extends xt{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Zt(s,0,Math.PI*2);let o=[],r=[],a=[],c=[],l=[],h=1/t,f=new w,u=new le,d=new w,p=new w,y=new w,m=0,g=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,d.x=g*1,d.y=-m,d.z=g*0,y.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(y.x,y.y,y.z);break;default:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),c.push(d.x,d.y,d.z),y.copy(p)}for(let x=0;x<=t;x++){let _=n+x*h*s,v=Math.sin(_),P=Math.cos(_);for(let S=0;S<=e.length-1;S++){f.x=e[S].x*v,f.y=e[S].y,f.z=e[S].x*P,r.push(f.x,f.y,f.z),u.x=x/t,u.y=S/(e.length-1),a.push(u.x,u.y);let A=c[3*S+0]*v,T=c[3*S+1],z=c[3*S+0]*P;l.push(A,T,z)}}for(let x=0;x<t;x++)for(let _=0;_<e.length-1;_++){let v=_+x*e.length,P=v,S=v+e.length,A=v+e.length+1,T=v+1;o.push(P,S,T),o.push(A,T,S)}this.setIndex(o),this.setAttribute("position",new je(r,3)),this.setAttribute("uv",new je(a,2)),this.setAttribute("normal",new je(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},On=class i extends Vc{constructor(e=1,t=1,n=4,s=8){let o=new Hr;o.absarc(0,-t/2,e,Math.PI*1.5,0),o.absarc(0,t/2,e,0,Math.PI*.5),super(o.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},ma=class i extends xt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let o=[],r=[],a=[],c=[],l=new w,h=new le;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=n+f/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),r.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(r[u]/e+1)/2,h.y=(r[u+1]/e+1)/2,c.push(h.x,h.y)}for(let f=1;f<=t;f++)o.push(f,f+1,0);this.setIndex(o),this.setAttribute("position",new je(r,3)),this.setAttribute("normal",new je(a,3)),this.setAttribute("uv",new je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ke=class i extends xt{constructor(e=1,t=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),o=Math.floor(o);let h=[],f=[],u=[],d=[],p=0,y=[],m=n/2,g=0;x(),r===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new je(f,3)),this.setAttribute("normal",new je(u,3)),this.setAttribute("uv",new je(d,2));function x(){let v=new w,P=new w,S=0,A=(t-e)/n;for(let T=0;T<=o;T++){let z=[],b=T/o,E=b*(t-e)+e;for(let O=0;O<=s;O++){let U=O/s,B=U*c+a,C=Math.sin(B),D=Math.cos(B);P.x=E*C,P.y=-b*n+m,P.z=E*D,f.push(P.x,P.y,P.z),v.set(C,A,D).normalize(),u.push(v.x,v.y,v.z),d.push(U,1-b),z.push(p++)}y.push(z)}for(let T=0;T<s;T++)for(let z=0;z<o;z++){let b=y[z][T],E=y[z+1][T],O=y[z+1][T+1],U=y[z][T+1];e>0&&(h.push(b,E,U),S+=3),t>0&&(h.push(E,O,U),S+=3)}l.addGroup(g,S,0),g+=S}function _(v){let P=p,S=new le,A=new w,T=0,z=v===!0?e:t,b=v===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,m*b,0),u.push(0,b,0),d.push(.5,.5),p++;let E=p;for(let O=0;O<=s;O++){let B=O/s*c+a,C=Math.cos(B),D=Math.sin(B);A.x=z*D,A.y=m*b,A.z=z*C,f.push(A.x,A.y,A.z),u.push(0,b,0),S.x=C*.5+.5,S.y=D*.5*b+.5,d.push(S.x,S.y),p++}for(let O=0;O<s;O++){let U=P+O,B=E+O;v===!0?h.push(B,B+1,U):h.push(B+1,B,U),T+=3}l.addGroup(g,T,v===!0?1:2),g+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Si=class i extends ke{constructor(e=1,t=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,e,t,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Gi=class extends Hr{constructor(e){super(e),this.uuid=oi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Hr().fromJSON(s))}return this}},dy={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,o=Gf(i,0,s,t,!0),r=[];if(!o||o.next===o.prev)return r;let a,c,l,h,f,u,d;if(n&&(o=_y(i,e,o,t)),i.length>80*t){a=l=i[0],c=h=i[1];for(let p=t;p<s;p+=t)f=i[p],u=i[p+1],f<a&&(a=f),u<c&&(c=u),f>l&&(l=f),u>h&&(h=u);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return Or(o,r,t,a,c,d,0),r}};Bi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,o=0;o<t;s=o++)n+=e[s].x*e[o].y-e[o].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],o=[];uf(e),df(n,e);let r=e.length;t.forEach(uf);for(let c=0;c<t.length;c++)s.push(r),r+=t[c].length,df(n,t[c]);let a=dy.triangulate(n,s);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}};Fr=class i extends xt{constructor(e=new Gi([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];r(l)}this.setAttribute("position",new je(s,3)),this.setAttribute("uv",new je(o,2)),this.computeVertexNormals();function r(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Py,_,v=!1,P,S,A,T;g&&(_=g.getSpacedPoints(h),v=!0,u=!1,P=g.computeFrenetFrames(h,!1),S=new w,A=new w,T=new w),u||(m=0,d=0,p=0,y=0);let z=a.extractPoints(l),b=z.shape,E=z.holes;if(!Bi.isClockWise(b)){b=b.reverse();for(let K=0,M=E.length;K<M;K++){let j=E[K];Bi.isClockWise(j)&&(E[K]=j.reverse())}}let U=Bi.triangulateShape(b,E),B=b;for(let K=0,M=E.length;K<M;K++){let j=E[K];b=b.concat(j)}function C(K,M,j){return M||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(M,j)}let D=b.length,N=U.length;function H(K,M,j){let fe,te,ve,De=K.x-M.x,Ee=K.y-M.y,L=j.x-K.x,R=j.y-K.y,$=De*De+Ee*Ee,he=De*R-Ee*L;if(Math.abs(he)>Number.EPSILON){let me=Math.sqrt($),ue=Math.sqrt(L*L+R*R),Se=M.x-Ee/me,we=M.y+De/me,be=j.x-R/ue,$e=j.y+L/ue,xe=((be-Se)*R-($e-we)*L)/(De*R-Ee*L);fe=Se+De*xe-K.x,te=we+Ee*xe-K.y;let Ue=fe*fe+te*te;if(Ue<=2)return new le(fe,te);ve=Math.sqrt(Ue/2)}else{let me=!1;De>Number.EPSILON?L>Number.EPSILON&&(me=!0):De<-Number.EPSILON?L<-Number.EPSILON&&(me=!0):Math.sign(Ee)===Math.sign(R)&&(me=!0),me?(fe=-Ee,te=De,ve=Math.sqrt($)):(fe=De,te=Ee,ve=Math.sqrt($/2))}return new le(fe/ve,te/ve)}let Z=[];for(let K=0,M=B.length,j=M-1,fe=K+1;K<M;K++,j++,fe++)j===M&&(j=0),fe===M&&(fe=0),Z[K]=H(B[K],B[j],B[fe]);let k=[],ce,G=Z.concat();for(let K=0,M=E.length;K<M;K++){let j=E[K];ce=[];for(let fe=0,te=j.length,ve=te-1,De=fe+1;fe<te;fe++,ve++,De++)ve===te&&(ve=0),De===te&&(De=0),ce[fe]=H(j[fe],j[ve],j[De]);k.push(ce),G=G.concat(ce)}for(let K=0;K<m;K++){let M=K/m,j=d*Math.cos(M*Math.PI/2),fe=p*Math.sin(M*Math.PI/2)+y;for(let te=0,ve=B.length;te<ve;te++){let De=C(B[te],Z[te],fe);J(De.x,De.y,-j)}for(let te=0,ve=E.length;te<ve;te++){let De=E[te];ce=k[te];for(let Ee=0,L=De.length;Ee<L;Ee++){let R=C(De[Ee],ce[Ee],fe);J(R.x,R.y,-j)}}}let ae=p+y;for(let K=0;K<D;K++){let M=u?C(b[K],G[K],ae):b[K];v?(A.copy(P.normals[0]).multiplyScalar(M.x),S.copy(P.binormals[0]).multiplyScalar(M.y),T.copy(_[0]).add(A).add(S),J(T.x,T.y,T.z)):J(M.x,M.y,0)}for(let K=1;K<=h;K++)for(let M=0;M<D;M++){let j=u?C(b[M],G[M],ae):b[M];v?(A.copy(P.normals[K]).multiplyScalar(j.x),S.copy(P.binormals[K]).multiplyScalar(j.y),T.copy(_[K]).add(A).add(S),J(T.x,T.y,T.z)):J(j.x,j.y,f/h*K)}for(let K=m-1;K>=0;K--){let M=K/m,j=d*Math.cos(M*Math.PI/2),fe=p*Math.sin(M*Math.PI/2)+y;for(let te=0,ve=B.length;te<ve;te++){let De=C(B[te],Z[te],fe);J(De.x,De.y,f+j)}for(let te=0,ve=E.length;te<ve;te++){let De=E[te];ce=k[te];for(let Ee=0,L=De.length;Ee<L;Ee++){let R=C(De[Ee],ce[Ee],fe);v?J(R.x,R.y+_[h-1].y,_[h-1].x+j):J(R.x,R.y,f+j)}}}F(),W();function F(){let K=s.length/3;if(u){let M=0,j=D*M;for(let fe=0;fe<N;fe++){let te=U[fe];Re(te[2]+j,te[1]+j,te[0]+j)}M=h+m*2,j=D*M;for(let fe=0;fe<N;fe++){let te=U[fe];Re(te[0]+j,te[1]+j,te[2]+j)}}else{for(let M=0;M<N;M++){let j=U[M];Re(j[2],j[1],j[0])}for(let M=0;M<N;M++){let j=U[M];Re(j[0]+D*h,j[1]+D*h,j[2]+D*h)}}n.addGroup(K,s.length/3-K,0)}function W(){let K=s.length/3,M=0;ne(B,M),M+=B.length;for(let j=0,fe=E.length;j<fe;j++){let te=E[j];ne(te,M),M+=te.length}n.addGroup(K,s.length/3-K,1)}function ne(K,M){let j=K.length;for(;--j>=0;){let fe=j,te=j-1;te<0&&(te=K.length-1);for(let ve=0,De=h+m*2;ve<De;ve++){let Ee=D*ve,L=D*(ve+1),R=M+fe+Ee,$=M+te+Ee,he=M+te+L,me=M+fe+L;ie(R,$,he,me)}}}function J(K,M,j){c.push(K),c.push(M),c.push(j)}function Re(K,M,j){ye(K),ye(M),ye(j);let fe=s.length/3,te=x.generateTopUV(n,s,fe-3,fe-2,fe-1);_e(te[0]),_e(te[1]),_e(te[2])}function ie(K,M,j,fe){ye(K),ye(M),ye(fe),ye(M),ye(j),ye(fe);let te=s.length/3,ve=x.generateSideWallUV(n,s,te-6,te-3,te-2,te-1);_e(ve[0]),_e(ve[1]),_e(ve[3]),_e(ve[1]),_e(ve[2]),_e(ve[3])}function ye(K){s.push(c[K*3+0]),s.push(c[K*3+1]),s.push(c[K*3+2])}function _e(K){o.push(K.x),o.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Iy(t,n,e)}static fromJSON(e,t){let n=[];for(let o=0,r=e.shapes.length;o<r;o++){let a=t[e.shapes[o]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new pa[s.type]().fromJSON(s)),new i(n,e.options)}},Py={generateTopUV:function(i,e,t,n,s){let o=e[t*3],r=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new le(o,r),new le(a,c),new le(l,h)]},generateSideWallUV:function(i,e,t,n,s,o){let r=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[s*3],d=e[s*3+1],p=e[s*3+2],y=e[o*3],m=e[o*3+1],g=e[o*3+2];return Math.abs(a-h)<Math.abs(r-l)?[new le(r,1-c),new le(l,1-f),new le(u,1-p),new le(y,1-g)]:[new le(a,1-c),new le(h,1-f),new le(d,1-p),new le(m,1-g)]}};ga=class i extends xt{constructor(e=new Gi([new le(0,.5),new le(-.5,-.5),new le(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],o=[],r=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new je(s,3)),this.setAttribute("normal",new je(o,3)),this.setAttribute("uv",new je(r,2));function l(h){let f=s.length/3,u=h.extractPoints(t),d=u.shape,p=u.holes;Bi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let x=p[m];Bi.isClockWise(x)===!0&&(p[m]=x.reverse())}let y=Bi.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let x=p[m];d=d.concat(x)}for(let m=0,g=d.length;m<g;m++){let x=d[m];s.push(x.x,x.y,0),o.push(0,0,1),r.push(x.x,x.y)}for(let m=0,g=y.length;m<g;m++){let x=y[m],_=x[0]+f,v=x[1]+f,P=x[2]+f;n.push(_,v,P),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Ly(t,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let r=t[e.shapes[s]];n.push(r)}return new i(n,e.curveSegments)}};at=class i extends xt{constructor(e=1,t=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(r+a,Math.PI),l=0,h=[],f=new w,u=new w,d=[],p=[],y=[],m=[];for(let g=0;g<=n;g++){let x=[],_=g/n,v=0;g===0&&r===0?v=.5/t:g===n&&c===Math.PI&&(v=-.5/t);for(let P=0;P<=t;P++){let S=P/t;f.x=-e*Math.cos(s+S*o)*Math.sin(r+_*a),f.y=e*Math.cos(r+_*a),f.z=e*Math.sin(s+S*o)*Math.sin(r+_*a),p.push(f.x,f.y,f.z),u.copy(f).normalize(),y.push(u.x,u.y,u.z),m.push(S+v,1-_),x.push(l++)}h.push(x)}for(let g=0;g<n;g++)for(let x=0;x<t;x++){let _=h[g][x+1],v=h[g][x],P=h[g+1][x],S=h[g+1][x+1];(g!==0||r>0)&&d.push(_,v,S),(g!==n-1||c<Math.PI)&&d.push(v,P,S)}this.setIndex(d),this.setAttribute("position",new je(p,3)),this.setAttribute("normal",new je(y,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},ut=class i extends xt{constructor(e=1,t=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);let r=[],a=[],c=[],l=[],h=new w,f=new w,u=new w;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){let y=p/s*o,m=d/n*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(y),f.y=(e+t*Math.cos(m))*Math.sin(y),f.z=t*Math.sin(m),a.push(f.x,f.y,f.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),u.subVectors(f,h).normalize(),c.push(u.x,u.y,u.z),l.push(p/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){let y=(s+1)*d+p-1,m=(s+1)*(d-1)+p-1,g=(s+1)*(d-1)+p,x=(s+1)*d+p;r.push(y,m,x),r.push(m,g,x)}this.setIndex(r),this.setAttribute("position",new je(a,3)),this.setAttribute("normal",new je(c,3)),this.setAttribute("uv",new je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Tn=class i extends xt{constructor(e=new ua(new w(-1,-1,0),new w(-1,1,0),new w(1,1,0)),t=64,n=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:o};let r=e.computeFrenetFrames(t,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let a=new w,c=new w,l=new le,h=new w,f=[],u=[],d=[],p=[];y(),this.setIndex(p),this.setAttribute("position",new je(f,3)),this.setAttribute("normal",new je(u,3)),this.setAttribute("uv",new je(d,2));function y(){for(let _=0;_<t;_++)m(_);m(o===!1?t:0),x(),g()}function m(_){h=e.getPointAt(_/t,h);let v=r.normals[_],P=r.binormals[_];for(let S=0;S<=s;S++){let A=S/s*Math.PI*2,T=Math.sin(A),z=-Math.cos(A);c.x=z*v.x+T*P.x,c.y=z*v.y+T*P.y,c.z=z*v.z+T*P.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,f.push(a.x,a.y,a.z)}}function g(){for(let _=1;_<=t;_++)for(let v=1;v<=s;v++){let P=(s+1)*(_-1)+(v-1),S=(s+1)*_+(v-1),A=(s+1)*_+v,T=(s+1)*(_-1)+v;p.push(P,S,T),p.push(S,A,T)}}function x(){for(let _=0;_<=t;_++)for(let v=0;v<=s;v++)l.x=_/t,l.y=v/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new pa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},ya=class extends bt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},At=class extends ai{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=If,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ti=class extends At{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Zt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};nr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],o=t[n-1];n:{e:{let r;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<o)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(o=s,s=t[++n],e<s)break e}r=t.length;break t}if(!(e>=o)){let a=t[1];e<a&&(n=2,o=a);for(let c=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=o,o=t[--n-1],e>=o)break e}r=n,n=0;break t}break n}for(;n<r;){let a=n+r>>>1;e<t[a]?r=a:n=a+1}if(s=t[n],o=t[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,s)}return this.interpolate_(n,o,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s;for(let r=0;r!==s;++r)t[r]=n[o+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Yc=class extends nr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:c0,endingEnd:c0}}intervalChanged_(e,t,n){let s=this.parameterPositions,o=e-2,r=e+1,a=s[o],c=s[r];if(a===void 0)switch(this.getSettings_().endingStart){case h0:o=e,a=2*t-n;break;case f0:o=s.length-2,a=t+s[o]-s[o+1];break;default:o=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case h0:r=e,c=2*n-t;break;case f0:r=1,c=n+s[1]-s[0];break;default:r=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=o*h,this._offsetNext=r*h}interpolate_(e,t,n,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),y=p*p,m=y*p,g=-u*m+2*u*y-u*p,x=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*p+1,_=(-1-d)*m+(1.5+d)*y+.5*p,v=d*m-d*y;for(let P=0;P!==a;++P)o[P]=g*r[h+P]+x*r[l+P]+_*r[c+P]+v*r[f+P];return o}},qc=class extends nr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==a;++u)o[u]=r[l+u]*f+r[c+u]*h;return o}},Zc=class extends nr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Qn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Do(t,this.TimeBufferType),this.values=Do(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Do(e.times,Array),values:Do(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Zc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Fo:t=this.InterpolantFactoryMethodDiscrete;break;case vc:t=this.InterpolantFactoryMethodLinear;break;case el:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fo;case this.InterpolantFactoryMethodLinear:return vc;case this.InterpolantFactoryMethodSmooth:return el}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,o=0,r=s-1;for(;o!==s&&n[o]<e;)++o;for(;r!==-1&&n[r]>t;)--r;if(++r,o!==0||r!==s){o>=r&&(r=Math.max(r,1),o=r-1);let a=this.getValueSize();this.times=n.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,o=n.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let a=0;a!==o;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(r!==null&&r>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,r),e=!1;break}r=c}if(s!==void 0&&Dy(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===el,o=e.length-1,r=1;for(let a=1;a<o;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let f=a*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let y=t[f+p];if(y!==t[u+p]||y!==t[d+p]){c=!0;break}}}if(c){if(a!==r){e[r]=e[a];let f=a*n,u=r*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++r}}if(o>0){e[r]=e[o];for(let a=o*n,c=r*n,l=0;l!==n;++l)t[c+l]=t[a+l];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=vc;ps=class extends Qn{constructor(e,t,n){super(e,t,n)}};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Fo;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;$c=class extends Qn{};$c.prototype.ValueTypeName="color";Kc=class extends Qn{};Kc.prototype.ValueTypeName="number";Jc=class extends nr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)rn.slerpFlat(o,0,r,l-a,r,l,c);return o}},_a=class extends Qn{InterpolantFactoryMethodLinear(e){return new Jc(this.times,this.values,this.getValueSize(),e)}};_a.prototype.ValueTypeName="quaternion";_a.prototype.InterpolantFactoryMethodSmooth=void 0;ms=class extends Qn{constructor(e,t,n){super(e,t,n)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=Fo;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;Qc=class extends Qn{};Qc.prototype.ValueTypeName="vector";jc=class{constructor(e,t,n){let s=this,o=!1,r=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,o===!1&&s.onStart!==void 0&&s.onStart(h,r,a),o=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],p=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},Ny=new jc,eh=class{constructor(e){this.manager=e!==void 0?e:Ny,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,o){n.load(e,s,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};eh.DEFAULT_MATERIAL_NAME="__DEFAULT";kr=class extends on{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},va=class extends kr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Dl=new tt,pf=new w,mf=new w,xa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pr,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;pf.setFromMatrixPosition(e.matrixWorld),t.position.copy(pf),mf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(mf),t.updateMatrixWorld(),Dl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Dl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},gf=new tt,br=new w,Nl=new w,th=class extends xa{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new le(4,2),this._viewportCount=6,this._viewports=[new mt(2,1,1,1),new mt(0,1,1,1),new mt(3,1,1,1),new mt(1,1,1,1),new mt(3,0,1,1),new mt(1,0,1,1)],this._cubeDirections=[new w(1,0,0),new w(-1,0,0),new w(0,0,1),new w(0,0,-1),new w(0,1,0),new w(0,-1,0)],this._cubeUps=[new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,0,1),new w(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,o=e.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),br.setFromMatrixPosition(e.matrixWorld),n.position.copy(br),Nl.copy(n.position),Nl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Nl),n.updateMatrixWorld(),s.makeTranslation(-br.x,-br.y,-br.z),gf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gf)}},gs=class extends kr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new th}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},nh=class extends xa{constructor(){super(new er(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gr=class extends kr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new nh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ir=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=yf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=yf();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};xh="\\[\\]\\.:\\/",Uy=new RegExp("["+xh+"]","g"),bh="[^"+xh+"]",Hy="[^"+xh.replace("\\.","")+"]",Oy=/((?:WC+[\/:])*)/.source.replace("WC",bh),zy=/(WCOD+)?/.source.replace("WCOD",Hy),By=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bh),Fy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bh),ky=new RegExp("^"+Oy+zy+By+Fy+"$"),Gy=["material","materials","bones","map"],ih=class{constructor(e,t,n){let s=n||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=n.length;s!==o;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Nt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Uy,"")}static parseTrackName(e){let t=ky.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=n.nodeName.substring(s+1);Gy.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(o){for(let r=0;r<o.length;r++){let a=o[r];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,o=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[s];if(r===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=ih;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Tv=new Float32Array(1),Vr=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Zt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},ba=class extends Ei{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:sh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=sh)});function Wy(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Xy(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Yy(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(qf),this.state=wt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function qy(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ys.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=wt.DOLLY;break;case ys.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=wt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=wt.ROTATE}break;case ys.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=wt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=wt.PAN}break;default:this.state=wt.NONE}this.state!==wt.NONE&&this.dispatchEvent(Eh)}function Zy(i){switch(this.state){case wt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case wt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case wt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function $y(i){this.enabled===!1||this.enableZoom===!1||this.state!==wt.NONE||(i.preventDefault(),this.dispatchEvent(Eh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(qf))}function Ky(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function Jy(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case _s.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=wt.TOUCH_ROTATE;break;case _s.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=wt.TOUCH_PAN;break;default:this.state=wt.NONE}break;case 2:switch(this.touches.TWO){case _s.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=wt.TOUCH_DOLLY_PAN;break;case _s.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=wt.TOUCH_DOLLY_ROTATE;break;default:this.state=wt.NONE}break;default:this.state=wt.NONE}this.state!==wt.NONE&&this.dispatchEvent(Eh)}function Qy(i){switch(this._trackPointer(i),this.state){case wt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case wt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case wt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case wt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=wt.NONE}}function jy(i){this.enabled!==!1&&i.preventDefault()}function e_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function t_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Xf,Eh,qf,wa,Yf,Vy,jt,wn,wt,Mh,Ra,Zf=zt(()=>{Vt();Xf={type:"change"},Eh={type:"start"},qf={type:"end"},wa=new fs,Yf=new Nn,Vy=Math.cos(70*Xr.DEG2RAD),jt=new w,wn=2*Math.PI,wt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Mh=1e-6,Ra=class extends ba{constructor(e,t=null){super(e,t),this.state=wt.NONE,this.enabled=!0,this.target=new w,this.cursor=new w,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ys.ROTATE,MIDDLE:ys.DOLLY,RIGHT:ys.PAN},this.touches={ONE:_s.ROTATE,TWO:_s.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new w,this._lastQuaternion=new rn,this._lastTargetPosition=new w,this._quat=new rn().setFromUnitVectors(e.up,new w(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Vr,this._sphericalDelta=new Vr,this._scale=1,this._panOffset=new w,this._rotateStart=new le,this._rotateEnd=new le,this._rotateDelta=new le,this._panStart=new le,this._panEnd=new le,this._panDelta=new le,this._dollyStart=new le,this._dollyEnd=new le,this._dollyDelta=new le,this._dollyDirection=new w,this._mouse=new le,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Xy.bind(this),this._onPointerDown=Wy.bind(this),this._onPointerUp=Yy.bind(this),this._onContextMenu=jy.bind(this),this._onMouseWheel=$y.bind(this),this._onKeyDown=Ky.bind(this),this._onTouchStart=Jy.bind(this),this._onTouchMove=Qy.bind(this),this._onMouseDown=qy.bind(this),this._onMouseMove=Zy.bind(this),this._interceptControlDown=e_.bind(this),this._interceptControlUp=t_.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Xf),this.update(),this.state=wt.NONE}update(e=null){let t=this.object.position;jt.copy(t).sub(this.target),jt.applyQuaternion(this._quat),this._spherical.setFromVector3(jt),this.autoRotate&&this.state===wt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=wn:n>Math.PI&&(n-=wn),s<-Math.PI?s+=wn:s>Math.PI&&(s-=wn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=r!=this._spherical.radius}if(jt.setFromSpherical(this._spherical),jt.applyQuaternion(this._quatInverse),t.copy(this.target).add(jt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let a=jt.length();r=this._clampDistance(a*this._scale);let c=a-r;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),o=!!c}else if(this.object.isOrthographicCamera){let a=new w(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=c!==this.object.zoom;let l=new w(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),r=jt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(wa.origin.copy(this.object.position),wa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(wa.direction))<Vy?this.object.lookAt(this.target):(Yf.setFromNormalAndCoplanarPoint(this.object.up,this.target),wa.intersectPlane(Yf,this.target))))}else if(this.object.isOrthographicCamera){let r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>Mh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Mh||this._lastTargetPosition.distanceToSquared(this.target)>Mh?(this.dispatchEvent(Xf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?wn/60*this.autoRotateSpeed*e:wn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){jt.setFromMatrixColumn(t,0),jt.multiplyScalar(-e),this._panOffset.add(jt)}_panUp(e,t){this.screenSpacePanning===!0?jt.setFromMatrixColumn(t,1):(jt.setFromMatrixColumn(t,0),jt.crossVectors(this.object.up,jt)),jt.multiplyScalar(e),this._panOffset.add(jt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;jt.copy(s).sub(this.target);let o=jt.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*o/n.clientHeight,this.object.matrix),this._panUp(2*t*o/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,o=t-n.top,r=n.width,a=n.height;this._mouse.x=s/r*2-1,this._mouse.y=-(o/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(wn*this._rotateDelta.x/t.clientHeight),this._rotateUp(wn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(wn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-wn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(wn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-wn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,o=Math.sqrt(n*n+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),o=.5*(e.pageY+n.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(wn*this._rotateDelta.x/t.clientHeight),this._rotateUp(wn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,o=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new le,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}});var Aa,Sh=zt(()=>{Aa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`}});var zn,n_,Th,i_,Wi,rr=zt(()=>{Vt();zn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},n_=new er(-1,1,1,-1,0,1),Th=class extends xt{constructor(){super(),this.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new je([0,2,0,0,2,0],2))}},i_=new Th,Wi=class{constructor(e){this._mesh=new V(i_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,n_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}});var or,wh=zt(()=>{Vt();rr();or=class extends zn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof bt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=li.clone(e.uniforms),this.material=new bt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Wi(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}});var Yr,Ca,Rh=zt(()=>{rr();Yr=class extends zn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}},Ca=class extends zn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}});var Pa,$f=zt(()=>{Vt();Sh();wh();Rh();Rh();Pa=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new le);this._width=n.width,this._height=n.height,t=new Kt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:bn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new or(Aa),this.copyPass.material.blending=ri,this.clock=new ir}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,o=this.passes.length;s<o;s++){let r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Yr!==void 0&&(r instanceof Yr?n=!0:r instanceof Ca&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new le);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var Ia,Kf=zt(()=>{Vt();rr();Ia=class extends zn{constructor(e,t,n=null,s=null,o=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Pe}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(o=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=s}}});var Jf,Qf=zt(()=>{Vt();Jf={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Pe(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`}});var ar,jf=zt(()=>{Vt();rr();Sh();Qf();ar=class i extends zn{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new le(e.x,e.y):new le(256,256),this.clearColor=new Pe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Kt(o,r,{type:bn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let u=new Kt(o,r,{type:bn});u.texture.name="UnrealBloomPass.h"+f,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Kt(o,r,{type:bn});d.texture.name="UnrealBloomPass.v"+f,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),o=Math.round(o/2),r=Math.round(r/2)}let a=Jf;this.highPassUniforms=li.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new bt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new le(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new w(1,1,1),new w(1,1,1),new w(1,1,1),new w(1,1,1),new w(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Aa;this.copyUniforms=li.clone(h.uniforms),this.blendMaterial=new bt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:sn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Pe,this.oldClearAlpha=1,this.basic=new Dt,this.fsQuad=new Wi(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(n,s),this.renderTargetsVertical[o].setSize(n,s),this.separableBlurMaterials[o].uniforms.invSize.value=new le(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,o){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),o&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=r}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new bt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new le(.5,.5)},direction:{value:new le(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new bt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};ar.BlurDirectionX=new le(1,0);ar.BlurDirectionY=new le(0,1)});var eu,tu=zt(()=>{eu={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`}});var La,nu=zt(()=>{Vt();rr();tu();La=class extends zn{constructor(){super();let e=eu;this.uniforms=li.clone(e.uniforms),this.material=new ya({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Wi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},dt.getTransfer(this._outputColorSpace)===Rt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===rh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===oh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ah?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Wr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===lh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ch&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}});function _n(i){Na.push(i)}function su(i){for(let e of iu)e.uniforms.uTime.value=i+e.userData.offset}function Wt(i=1){let e=i>>>0,t=()=>{e+=1831565813;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296};return t.range=(n,s)=>n+(s-n)*t(),t.int=(n,s)=>Math.floor(n+(s-n+1)*t()),t.pick=n=>n[Math.floor(t()*n.length)],t.chance=n=>t()<n,t.sign=()=>t()<.5?-1:1,t}function ci(i,e,t){return Math.max(e,Math.min(t,i))}function gt(i,e=2.2){let t=new Pe(i).multiplyScalar(e);return new Dt({color:t,toneMapped:!1,fog:!0})}function ct(i,e={}){return new At({color:i,roughness:.55,metalness:.25,...e})}function vs(i,e={}){let{intensity:t=1.85,additive:n=!1,opacity:s=1,flicker:o=.18,scan:r=.2,seed:a=Math.random()*100,depthWrite:c=!n,renderOrder:l=0}=e,h=new le(i.image?.width||512,i.image?.height||512),f=new bt({uniforms:{uMap:{value:i},uTime:{value:0},uIntensity:{value:t*.68},uSeed:{value:a},uFlicker:{value:o},uScan:{value:r},uOpacity:{value:s},uAdditive:{value:n?1:0},uContentSize:{value:h}},vertexShader:s_,fragmentShader:r_,transparent:n,blending:n?sn:Vn,depthWrite:c,depthTest:!0,side:vt,toneMapped:!1,fog:!1});return f.userData.offset=a%13*1.7,f.userData.baseIntensity=t*.68,f.userData.contentSize=h,f.renderOrder=l,iu.push(f),f}function Xi(){if(lr)return lr;let i=document.createElement("canvas");i.width=256,i.height=256;let e=i.getContext("2d"),t=e.createRadialGradient(128,128,0,128,128,128);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.12,"rgba(255,255,255,0.82)"),t.addColorStop(.3,"rgba(255,255,255,0.35)"),t.addColorStop(.58,"rgba(255,255,255,0.09)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,256,256),lr=new tr(i),lr.colorSpace=gn,lr.needsUpdate=!0,lr}function $t(i,e=10,t=.5,n={}){let s=new Lr({map:Xi(),color:new Pe(i),transparent:!0,opacity:t,blending:sn,depthWrite:!1,depthTest:n.depthTest!==!1,toneMapped:!1,fog:!1}),o=new ra(s);return o.scale.set(e,e,1),Array.isArray(e)&&o.scale.set(e[0],e[1],1),o.renderOrder=n.renderOrder||3,o}function Ah(i,e,t){Da.subVectors(t,e);let n=Da.length();return i.position.copy(e).add(t).multiplyScalar(.5),i.quaternion.setFromUnitVectors(o_,Da.normalize()),n}function cr(i,e,t,n,s=6){let o=Da.subVectors(e,i).length(),r=new On(t,Math.max(.02,o-t*2),4,s),a=new V(r,n);return Ah(a,i,e),a.frustumCulled=!0,a}function qr(i,e){i.traverse(t=>{t.layers.set(e)})}var iu,Na,se,s_,r_,lr,o_,ix,Da,Yi=zt(()=>{Vt();iu=[],Na=[];se={cyan:3663615,ice:10155263,blue:3107839,pink:16728008,magenta:16720520,violet:9660159,amber:16757322,orange:16738870,red:16722493,green:5570480,white:14677759};s_=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,r_=`
  uniform sampler2D uMap;
  uniform float uTime;
  uniform float uIntensity;
  uniform float uSeed;
  uniform float uFlicker;
  uniform float uScan;
  uniform float uOpacity;
  uniform float uAdditive;
  uniform vec2 uContentSize;
  varying vec2 vUv;

  float hash1(float n) {
    return fract(sin(n * 127.1 + 311.7) * 43758.5453123);
  }

  void main() {
    vec2 uv = vUv;

    // Occasional horizontal tearing, like a signal losing sync.
    float row = floor(uv.y * 34.0);
    float tearSeed = floor(uTime * 2.2);
    float tearGate = step(0.965, hash1(row * 3.13 + tearSeed * 17.71 + uSeed));
    uv.x += tearGate * (0.014 + 0.028 * hash1(row + tearSeed)) * sin(uTime * 47.0 + row * 4.7) * (uv.y < 0.6 ? 0.35 : 1.0);

    // Gentle bloom-ish bleed of the artwork.
    vec2 px = 1.0 / max(uContentSize, vec2(1.0));
    vec4 tex = texture2D(uMap, uv);
    vec3 bleed = (
      texture2D(uMap, uv + vec2(px.x * 2.2, 0.0)).rgb +
      texture2D(uMap, uv - vec2(px.x * 2.2, 0.0)).rgb +
      texture2D(uMap, uv + vec2(0.0, px.y * 2.2)).rgb +
      texture2D(uMap, uv - vec2(0.0, px.y * 2.2)).rgb
    ) * 0.25;

    vec3 col = tex.rgb * 0.9 + bleed * 0.14;
    col *= uIntensity;

    // LED scanline texture.
    float scanPos = (vUv.y + uSeed * 0.37) * uContentSize.y;
    float scan = 0.5 + 0.5 * sin(scanPos * 2.4 - uTime * 5.0);
    col *= 1.0 - uScan * 0.5 * scan;

    // A slow travelling band of brightness, like a refresh sweep.
    float sweep = fract(vUv.y - uTime * 0.085 + uSeed * 0.21);
    float sweepBand = smoothstep(0.0, 0.035, sweep) * (1.0 - smoothstep(0.035, 0.11, sweep));
    col += bleed * sweepBand * 0.1 * uIntensity;

    // Random mains flicker.
    float stepTime = floor(uTime * 13.0);
    float flick = step(0.935, hash1(stepTime * 1.317 + uSeed * 7.13));
    col *= 1.0 - flick * uFlicker;

    // Subtle dead-pixel noise on dark panels.
    float grain = hash1(floor(gl_FragCoord.x * 0.25) + floor(gl_FragCoord.y * 0.25) * 51.3 + stepTime);
    col += (grain - 0.5) * 0.022;

    if (uAdditive > 0.5) {
      gl_FragColor = vec4(col, tex.a * uOpacity);
    } else {
      gl_FragColor = vec4(col, 1.0);
    }
  }
`;lr=null;o_=new w(0,1,0),ix=new w(0,0,1),Da=new w});function ru(i){let e=new at(520,48,32),t=new bt({uniforms:{uTime:{value:0},uFlash:{value:0}},vertexShader:a_,fragmentShader:l_,side:yn,depthWrite:!1,fog:!1,toneMapped:!1}),n=new V(e,t);n.frustumCulled=!1,n.renderOrder=-20,i.add(n);let s=7+Math.random()*8,o=0;return _n((r,a)=>{t.uniforms.uTime.value=a,a>s&&(o=Math.random()>.45?.75+Math.random()*.35:.35,s=a+9+Math.random()*14),o*=Math.exp(-r*7.5),t.uniforms.uFlash.value=o}),{mesh:n,material:t}}var a_,l_,ou=zt(()=>{Vt();Yi();a_=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,l_=`
  uniform float uTime;
  uniform float uFlash;
  varying vec3 vDir;

  float hash31(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.yzx + 33.33);
    return fract((p.x + p.y) * p.z);
  }

  float noise3(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float n000 = hash31(i);
    float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
    float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
    float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
    float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
    float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
    float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
    float n111 = hash31(i + vec3(1.0, 1.0, 1.0));
    return mix(
      mix(mix(n000, n100, f.x), mix(n010, n110, f.x), f.y),
      mix(mix(n001, n101, f.x), mix(n011, n111, f.x), f.y),
      f.z
    );
  }

  float fbm(vec3 p) {
    float value = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 5; i++) {
      value += amp * noise3(p);
      p = p * 2.03 + vec3(17.1, 9.2, 3.7);
      amp *= 0.5;
    }
    return value;
  }

  void main() {
    vec3 dir = normalize(vDir);
    float h = clamp(dir.y, -0.15, 1.0);

    // Base atmosphere: deep ink zenith, electric navy horizon.
    vec3 zenith = vec3(0.004, 0.009, 0.04);
    vec3 mid = vec3(0.011, 0.031, 0.105);
    vec3 horizon = vec3(0.028, 0.058, 0.165);
    vec3 sky = mix(horizon, mid, smoothstep(0.0, 0.28, h));
    sky = mix(sky, zenith, smoothstep(0.28, 0.86, h));

    // Slanted cloud deck \u2013 the city sits inside a slow storm.
    float cloudFade = smoothstep(0.015, 0.22, h) * (1.0 - smoothstep(0.62, 0.98, h));
    vec3 p = dir * 2.35 + vec3(0.0, 0.0, 0.0);
    p.x += uTime * 0.007;
    p.z -= uTime * 0.011;
    vec3 warp = vec3(
      fbm(p + vec3(0.0, 1.3, 0.0)),
      fbm(p + vec3(5.2, 0.2, 1.7)),
      fbm(p + vec3(1.3, 4.1, 2.4))
    );
    float clouds = fbm(p * 1.22 + warp * 1.06);
    float density = smoothstep(0.43, 0.78, clouds);
    float wisps = smoothstep(0.3, 0.64, fbm(p * 2.4 + warp * 0.62 + vec3(4.0)));

    // Light pollution catches the cloud bellies from the city horizon.
    float horizonLight = exp(-max(h, 0.0) * 5.2);
    float cyanSky = exp(-pow(length(dir.xz - vec2(-0.13, -0.86)) * 1.55, 2.0)) * smoothstep(0.02, 0.5, h);
    float magentaSky = exp(-pow(length(dir.xz - vec2(0.74, -0.36)) * 2.1, 2.0)) * smoothstep(0.0, 0.45, h);

    vec3 cloudDeep = vec3(0.006, 0.014, 0.047);
    vec3 cloudMid = vec3(0.031, 0.066, 0.168);
    vec3 cloudLit = vec3(0.082, 0.185, 0.415);
    vec3 cloudCol = mix(cloudDeep, cloudMid, smoothstep(0.3, 0.72, clouds));
    cloudCol = mix(cloudCol, cloudLit, density * 0.8);
    cloudCol += vec3(0.12, 0.03, 0.15) * horizonLight * 0.85;
    cloudCol += vec3(0.05, 0.245, 0.43) * cyanSky * (0.35 + 0.55 * density);
    cloudCol += vec3(0.27, 0.04, 0.25) * magentaSky * 0.72;
    cloudCol = mix(cloudDeep, cloudCol, 0.32 + 0.68 * wisps);

    // Keep a clearer pocket around the whale projection.
    float pocket = exp(-pow(length(dir.xz - vec2(-0.16, -0.75)) * 2.25, 2.0)) * smoothstep(0.0, 0.3, h);
    cloudCol *= 1.0 - 0.4 * pocket;

    sky = mix(sky, cloudCol, clamp(cloudFade * (0.38 + 0.62 * density), 0.0, 0.9));

    // City glow hugging the rooftops.
    float band = exp(-max(dir.y, 0.0) * 11.5);
    sky += vec3(0.032, 0.125, 0.30) * band * 0.8;
    sky += vec3(0.2, 0.03, 0.17) * exp(-pow((dir.x - 0.55) * 2.8, 2.0)) * band * 0.65;

    // Wide soft god-ray pocket behind the skyline.
    vec3 glowDir = normalize(vec3(-0.12, 0.31, -1.0));
    float glow = pow(max(dot(dir, glowDir), 0.0), 16.0);
    sky += vec3(0.07, 0.19, 0.4) * glow * 0.23;

    // Lightning hidden inside the storm.
    sky += cloudCol * density * uFlash * 3.2;
    sky += vec3(0.10, 0.16, 0.30) * uFlash * cloudFade * 0.5;

    // Vignette toward the nadir.
    sky *= mix(0.72, 1.0, smoothstep(-0.12, 0.12, dir.y));

    gl_FragColor = vec4(sky, 1.0);
  }
`});var Zr,au=zt(()=>{Vt();Zr=class i extends V{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new nn;let n=this,s=t.color!==void 0?new Pe(t.color):new Pe(8355711),o=t.textureWidth||512,r=t.textureHeight||512,a=t.clipBias||0,c=t.shader||i.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,h=new Nn,f=new w,u=new w,d=new w,p=new tt,y=new w(0,0,-1),m=new mt,g=new w,x=new w,_=new mt,v=new tt,P=this.camera,S=new Kt(o,r,{samples:l,type:bn}),A=new bt({name:c.name!==void 0?c.name:"unspecified",uniforms:li.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});A.uniforms.tDiffuse.value=S.texture,A.uniforms.color.value=s,A.uniforms.textureMatrix.value=v,this.material=A,this.onBeforeRender=function(T,z,b){if(u.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(b.matrixWorld),p.extractRotation(n.matrixWorld),f.set(0,0,1),f.applyMatrix4(p),g.subVectors(u,d),g.dot(f)>0)return;g.reflect(f).negate(),g.add(u),p.extractRotation(b.matrixWorld),y.set(0,0,-1),y.applyMatrix4(p),y.add(d),x.subVectors(u,y),x.reflect(f).negate(),x.add(u),P.position.copy(g),P.up.set(0,1,0),P.up.applyMatrix4(p),P.up.reflect(f),P.lookAt(x),P.far=b.far,P.updateMatrixWorld(),P.projectionMatrix.copy(b.projectionMatrix),v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(P.projectionMatrix),v.multiply(P.matrixWorldInverse),v.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(f,u),h.applyMatrix4(P.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let E=P.projectionMatrix;_.x=(Math.sign(m.x)+E.elements[8])/E.elements[0],_.y=(Math.sign(m.y)+E.elements[9])/E.elements[5],_.z=-1,_.w=(1+E.elements[10])/E.elements[14],m.multiplyScalar(2/m.dot(_)),E.elements[2]=m.x,E.elements[6]=m.y,E.elements[10]=m.z+1-a,E.elements[14]=m.w,n.visible=!1;let O=T.getRenderTarget(),U=T.xr.enabled,B=T.shadowMap.autoUpdate;T.xr.enabled=!1,T.shadowMap.autoUpdate=!1,T.setRenderTarget(S),T.state.buffers.depth.setMask(!0),T.autoClear===!1&&T.clear(),T.render(z,P),T.xr.enabled=U,T.shadowMap.autoUpdate=B,T.setRenderTarget(O);let C=b.viewport;C!==void 0&&T.state.viewport(C),n.visible=!0},this.getRenderTarget=function(){return S},this.dispose=function(){S.dispose(),n.material.dispose()}}};Zr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`}});function Xn(i,e,t,n,s,o){let r=2*Math.PI*s/4,a=Math.max(o-2*s,0),c=Math.PI/4;$r.copy(e),$r[n]=0,$r.normalize();let l=.5*r/(r+a),h=1-$r.angleTo(i)/c;return Math.sign($r[t])===1?h*l:a/(r+a)+l+l*(1-h)}var $r,Ce,Ua=zt(()=>{Vt();$r=new w;Ce=class extends Ie{constructor(e=1,t=1,n=1,s=2,o=.1){if(s=s*2+1,o=Math.min(e/2,t/2,n/2,o),super(1,1,1,s,s,s),s===1)return;let r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;let a=new w,c=new w,l=new w(e,t,n).divideScalar(2).subScalar(o),h=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,d=h.length/6,p=new w,y=.5/s;for(let m=0,g=0;m<h.length;m+=3,g+=2)switch(a.fromArray(h,m),c.copy(a),c.x-=Math.sign(c.x)*y,c.y-=Math.sign(c.y)*y,c.z-=Math.sign(c.z)*y,c.normalize(),h[m+0]=l.x*Math.sign(a.x)+c.x*o,h[m+1]=l.y*Math.sign(a.y)+c.y*o,h[m+2]=l.z*Math.sign(a.z)+c.z*o,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/d)){case 0:p.set(1,0,0),u[g+0]=Xn(p,c,"z","y",o,n),u[g+1]=1-Xn(p,c,"y","z",o,t);break;case 1:p.set(-1,0,0),u[g+0]=1-Xn(p,c,"z","y",o,n),u[g+1]=1-Xn(p,c,"y","z",o,t);break;case 2:p.set(0,1,0),u[g+0]=1-Xn(p,c,"x","z",o,e),u[g+1]=Xn(p,c,"z","x",o,n);break;case 3:p.set(0,-1,0),u[g+0]=1-Xn(p,c,"x","z",o,e),u[g+1]=1-Xn(p,c,"z","x",o,n);break;case 4:p.set(0,0,1),u[g+0]=1-Xn(p,c,"x","y",o,e),u[g+1]=1-Xn(p,c,"y","x",o,t);break;case 5:p.set(0,0,-1),u[g+0]=Xn(p,c,"x","y",o,e),u[g+1]=1-Xn(p,c,"y","x",o,t);break}}}});function fn(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},a=i[0].morphTargetsRelative,c=new xt,l=0;for(let h=0;h<i.length;++h){let f=i[h],u=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.morphAttributes[d])}if(e){let d;if(t)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=i[u].attributes.position.count}c.setIndex(f)}for(let h in o){let f=lu(o[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in r){let f=r[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let y=0;y<r[h].length;++y)d.push(r[h][y][u]);let p=lu(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function lu(i){let e,t,n,s=-1,o=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*t}let r=new e(o),a=new Ut(r,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let f=c/t;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<t;p++){let y=h.getComponent(u,p);a.setComponent(u+f,p,y)}}else r.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Ha=zt(()=>{Vt()});function mu(i){Ch=Math.max(1,i||1)}function re(i,e){let t=i.replace("#",""),n=t.length===3?t.split("").map(a=>a+a).join(""):t,s=parseInt(n.slice(0,2),16),o=parseInt(n.slice(2,4),16),r=parseInt(n.slice(4,6),16);return`rgba(${s},${o},${r},${e})`}function Rn(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function ot(i,e,t,n,s,o){let r=Math.min(o,Math.abs(n)/2,Math.abs(s)/2);i.beginPath(),i.moveTo(e+r,t),i.arcTo(e+n,t,e+n,t+s,r),i.arcTo(e+n,t+s,e,t+s,r),i.arcTo(e,t+s,e,t,r),i.arcTo(e,t,e+n,t,r),i.closePath()}function An(i,e={}){let t=new tr(i);return t.colorSpace=gn,t.anisotropy=Ch,t.wrapS=e.wrapS??si,t.wrapT=e.wrapT??si,t.minFilter=vi,t.magFilter=Un,t.generateMipmaps=!0,t.needsUpdate=!0,t}function de(i,e,t,n,s={}){let{size:o=22,font:r=qi,weight:a=600,fill:c="#ffffff",align:l="left",baseline:h="middle",alpha:f=1,glow:u=null,glowBlur:d=12,spacing:p=0}=s;if(i.save(),i.globalAlpha=f,i.font=`${a} ${o}px ${r}`,i.textBaseline=h,i.fillStyle=c,u&&(i.shadowColor=u,i.shadowBlur=d),!p){i.textAlign=l,i.fillText(e,t,n),i.restore();return}let y=[...e],m=y.map(_=>i.measureText(_).width+p),g=m.reduce((_,v)=>_+v,0)-p,x=l==="center"?t-g/2:l==="right"?t-g:t;i.textAlign="left",y.forEach((_,v)=>{i.fillText(_,x,n),x+=m[v]}),i.restore()}function Ph(i,e,t,n,s,o={}){let{font:r=un,weight:a=800,color:c="#ffffff",glow:l="#29e2ff",align:h="center",core:f="#ffffff",blur:u=s*.55,stroke:d=!1,strokeWidth:p=4}=o;i.save(),i.font=`${a} ${s}px ${r}`,i.textAlign=h,i.textBaseline="middle",i.lineJoin="round",i.shadowColor=l,i.shadowBlur=u,i.strokeStyle=l,i.fillStyle=l,d&&(i.lineWidth=p,i.strokeText(e,t,n)),i.fillText(e,t,n),i.shadowBlur=Math.max(4,u*.24),i.fillStyle=c,i.fillText(e,t,n),i.shadowBlur=0,i.fillStyle=f,i.globalAlpha=.32,i.fillText(e,t,n),i.restore()}function Oa(i,e,t,n,s,o={}){let r=i.createLinearGradient(0,0,e,t);r.addColorStop(0,"#030612"),r.addColorStop(.52,"#071026"),r.addColorStop(1,re(n.c,.24)),i.fillStyle=r,i.fillRect(0,0,e,t),i.save(),i.globalAlpha=.07,i.strokeStyle=n.a,i.lineWidth=1;let a=o.grid||32;for(let c=a;c<e;c+=a)i.beginPath(),i.moveTo(c,0),i.lineTo(c,t),i.stroke();for(let c=a;c<t;c+=a)i.beginPath(),i.moveTo(0,c),i.lineTo(e,c),i.stroke();i.restore(),i.save();for(let c=0;c<46;c++){i.globalAlpha=s.range(.08,.36),i.fillStyle=s.chance(.5)?n.a:"#ffffff";let l=s.range(.8,2.2);i.fillRect(s.range(0,e),s.range(0,t),l,l)}i.restore()}function xs(i,e,t,n,s=18,o=28,r=2){i.save(),i.strokeStyle=n,i.lineWidth=r,i.shadowColor=n,i.shadowBlur=8;let a=[[s,s,1,1],[e-s,s,-1,1],[s,t-s,1,-1],[e-s,t-s,-1,-1]];for(let[c,l,h,f]of a)i.beginPath(),i.moveTo(c+h*o,l),i.lineTo(c,l),i.lineTo(c,l+f*o),i.stroke();i.restore()}function _u(i,e,t,n,s,o="#ffd35a",r="#0a0a10",a=18){i.save(),ot(i,e,t,n,s,3),i.clip(),i.fillStyle=r,i.fillRect(e,t,n,s),i.fillStyle=o;for(let c=-s;c<n+s;c+=a*2)i.beginPath(),i.moveTo(e+c,t+s),i.lineTo(e+c+s,t),i.lineTo(e+c+s+a,t),i.lineTo(e+c+a,t+s),i.closePath(),i.fill();i.restore()}function vu(i,e,t,n,s,o,r={}){let{light:a="rgba(255,255,255,0.28)",dark:c="rgba(0,0,0,0.55)",lineWidth:l=2}=r,h=l;i.save(),i.strokeStyle=c,i.lineWidth=h,ot(i,e,t,n,s,o),i.stroke(),i.strokeStyle=a,i.lineWidth=Math.max(1,h*.5),i.beginPath(),i.moveTo(e+o,t+h*.5),i.lineTo(e+n-o,t+h*.5),i.moveTo(e+h*.5,t+o),i.lineTo(e+h*.5,t+s-o),i.stroke(),i.strokeStyle="rgba(0,0,0,0.38)",i.beginPath(),i.moveTo(e+o,t+s-h*.5),i.lineTo(e+n-o,t+s-h*.5),i.moveTo(e+n-h*.5,t+o),i.lineTo(e+n-h*.5,t+s-o),i.stroke(),i.restore()}function St(i,e,t,n=3,s="rgba(165,205,240,0.75)"){i.save(),i.fillStyle="rgba(2,5,11,0.7)",i.beginPath(),i.arc(e,t,n*1.25,0,Math.PI*2),i.fill();let o=i.createRadialGradient(e-n*.45,t-n*.5,n*.08,e,t,n*1.05);o.addColorStop(0,"rgba(255,255,255,0.92)"),o.addColorStop(.35,s),o.addColorStop(.8,"rgba(48,76,112,0.9)"),o.addColorStop(1,"rgba(2,5,11,0.95)"),i.fillStyle=o,i.beginPath(),i.arc(e,t,n,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(2,6,12,0.7)",i.lineWidth=Math.max(.8,n*.26),i.beginPath(),i.moveTo(e-n*.58,t-n*.2),i.lineTo(e+n*.58,t+n*.2),i.stroke(),i.restore()}function ei(i,e,t,n={}){let{vertical:s=[1/3,2/3],horizontal:o=[],dark:r="rgba(0,0,0,0.26)",light:a="rgba(255,255,255,0.06)",width:c=1.4,inset:l=0}=n;i.save();for(let h of s){let f=e*h;i.fillStyle=r,i.fillRect(f,l,c,t-l*2),i.fillStyle=a,i.fillRect(f+c,l,1,t-l*2)}for(let h of o){let f=t*h;i.fillStyle=r,i.fillRect(l,f,e-l*2,c),i.fillStyle=a,i.fillRect(l,f+c,e-l*2,1)}i.restore()}function Kr(i,e,t,n,s={}){let{count:o=50,alpha:r=.1,area:a=[0,0,e,t]}=s,[c,l,h,f]=a;i.save();for(let u=0;u<o;u++){let d=c+n.range(0,h),p=l+n.range(0,f),y=n.range(.6,2.1);i.globalAlpha=n.range(.02,r),i.fillStyle=n.chance(.35)?"#ffffff":"#8fbfe8",i.fillRect(d,p,y,y*n.range(.6,1.4))}i.restore()}function bs(i,e,t,n,s={}){let{streaks:o=14,drops:r=14,alpha:a=.16,color:c="#cdeeff",edge:l=.22}=s;i.save();for(let h=0;h<o;h++){let f=n.range(0,e);l>0&&n.chance(.65)&&(f=n.chance(.5)?n.range(0,e*l):n.range(e*(1-l),e));let u=n.range(-t*.08,t*.72),d=n.range(t*.1,t*.34),p=n.range(-e*.006,e*.006),y=i.createLinearGradient(f,u,f+p,u+d);y.addColorStop(0,re(c,0)),y.addColorStop(.35+n()*.2,re(c,n.range(a*.22,a))),y.addColorStop(1,re(c,0)),i.fillStyle=y,i.fillRect(f,u,n.range(1.1,2.6),d)}for(let h=0;h<r;h++){let f=n.range(0,e),u=n.range(0,t);l>0&&n.chance(.6)&&(f=n.chance(.5)?n.range(0,e*l*1.3):n.range(e*(1-l*1.3),e),u=n.range(0,t));let d=n.range(1,3),p=i.createRadialGradient(f-d*.3,u-d*.35,0,f,u,d);p.addColorStop(0,re("#ffffff",a*1.4)),p.addColorStop(.5,re(c,a*.55)),p.addColorStop(1,re(c,0)),i.fillStyle=p,i.beginPath(),i.arc(f,u,d,0,Math.PI*2),i.fill()}i.restore()}function Ih(i,e,t,n={}){let{alpha:s=.05,bands:o=2,start:r=.06,gap:a=.4,span:c=.16,lean:l=.14}=n;i.save(),i.globalCompositeOperation="screen";for(let h=0;h<o;h++){let f=e*(r+a*h),u=e*c,d=i.createLinearGradient(f,0,f+u,t);d.addColorStop(0,re("#ffffff",s)),d.addColorStop(.45,re("#bfe9ff",s*.42)),d.addColorStop(1,re("#ffffff",0)),i.fillStyle=d,i.beginPath(),i.moveTo(f,0),i.lineTo(f+u,0),i.lineTo(f+u-e*l,t),i.lineTo(f-e*l,t),i.closePath(),i.fill()}i.restore()}function h_(i,e,t,n={}){let{alpha:s=.03,step:o=5,color:r="#02060f"}=n;i.save();for(let a=1;a<t;a+=o)i.globalAlpha=s*(a%(o*2)===1?1:.55),i.fillStyle=r,i.fillRect(0,a,e,1);i.restore()}function f_(i,e,t,n,s={}){let{count:o=2,alpha:r=.16,colors:a=["#35e9ff","#ff3fc8"],yMin:c=.28,yMax:l=.72}=s;i.save(),i.globalCompositeOperation="screen";for(let h=0;h<o;h++){let f=t*n.range(c,l),u=n.range(1,2.4),d=e*n.range(.05,.25),p=e*n.range(.32,.7);i.globalAlpha=r*n.range(.55,1),i.fillStyle=n.pick(a),i.fillRect(d,f,p,u)}i.restore()}function Zi(i,e,t,n,s={}){let{sheen:o=.05,sheenBands:r=2,sheenSpan:a=.16,rain:c=.16,rainColor:l="#cdeeff",rainStreaks:h=14,rainDrops:f=14,rainEdge:u=.22,scan:d=.03,dust:p=48,dustAlpha:y=.1,bevelInset:m=7,bevelRadius:g=12,bevelLight:x="rgba(255,255,255,0.26)",bevelDark:_="rgba(0,0,0,0.55)",bevelWidth:v=2,screws:P=!0,screwTone:S="rgba(170,208,240,0.72)",screwSize:A=3,screwXs:T=[.28,.72],screwYs:z=[.5],microText:b="",microX:E=e/2,microY:O=t-m-8,microColor:U="rgba(206,234,255,0.44)",microSize:B=9.5,tears:C=0,tearColors:D=null}=s;if(o>0&&Ih(i,e,t,{alpha:o,bands:r,span:a}),c>0&&bs(i,e,t,n,{streaks:h,drops:f,alpha:c,color:l,edge:u}),d>0&&h_(i,e,t,{alpha:d}),p>0&&Kr(i,e,t,n,{count:p,alpha:y}),C>0&&f_(i,e,t,n,{count:C,colors:D||void 0}),m>=0&&vu(i,m,m,e-m*2,t-m*2,g,{light:x,dark:_,lineWidth:v}),P){for(let N of T)St(i,e*N,m+4,A,S),St(i,e*N,t-m-4,A,S);for(let N of z)St(i,m+4,t*N,A,S),St(i,e-m-4,t*N,A,S)}b&&de(i,b,E,O,{size:B,font:qi,weight:600,fill:U,align:"center",baseline:"middle",spacing:1.4})}function xu(i=0){let e=fu[i%fu.length],t=Wt(900+i*31),n=512,s=16,o=16,r=n/s,a=n/o,c=Rn(n,n),l=c.getContext("2d"),h=l.createLinearGradient(0,0,0,n);h.addColorStop(0,e.bg),h.addColorStop(1,"#02050b"),l.fillStyle=h,l.fillRect(0,0,n,n),l.save();for(let u=0;u<46;u++)l.globalAlpha=t.range(.015,.055),l.fillStyle=t.chance(.55)?"#9fc4ff":"#000000",l.fillRect(t.range(0,n),t.range(0,n),t.range(.6,1.6),t.range(30,170));l.restore();for(let u=0;u<o;u++){let d=u*a;l.fillStyle="rgba(2,5,11,0.66)",l.fillRect(0,d,n,4),l.fillStyle="rgba(130,180,255,0.055)",l.fillRect(0,d+4,n,1.2),l.fillStyle="rgba(150,195,255,0.06)",l.fillRect(0,d-.8,n,.8),l.fillStyle="rgba(2,4,9,0.3)",l.fillRect(0,d+4,n,1.8)}for(let u=0;u<s;u++){let d=u*r;u%5===4&&t.chance(.35)?(l.fillStyle="rgba(4,8,16,0.86)",l.fillRect(d+1,0,r-2,n),l.fillStyle=re(e.lit[0],.11),l.fillRect(d+r*.46,0,1.5,n),l.fillStyle="rgba(0,0,0,0.42)",l.fillRect(d+r-3.6,0,2.4,n),l.fillStyle=re(e.lit[0],.16),l.fillRect(d+2.4,0,.9,n)):(l.fillStyle="rgba(4,7,14,0.68)",l.fillRect(d,0,2.2,n),l.fillStyle="rgba(140,185,255,0.08)",l.fillRect(d+2.2,0,.8,n))}l.save();for(let[u,d]of[[.125,.08],[.625,.05],[.875,.075]]){let p=Math.round(u*n)+.5;l.fillStyle="rgba(2,5,10,0.48)",l.fillRect(p-1.2,0,2.4,n),l.fillStyle=`rgba(150,195,255,${d})`,l.fillRect(p-.8,0,.7,n);for(let y=20;y<n;y+=64)l.fillStyle="rgba(4,9,17,0.62)",l.fillRect(p-2.4,y,4.8,2),l.fillStyle="rgba(160,205,255,0.1)",l.fillRect(p-2.4,y-1,4.8,.7)}l.restore();for(let u=0;u<o;u++)for(let d=0;d<s;d++){let p=d*r+5.2,y=u*a+7,m=r-10.4,g=a-12.5,x=l.createLinearGradient(p,y,p+m*.6,y+g);x.addColorStop(0,re(e.lit[0],.075)),x.addColorStop(.45,e.off),x.addColorStop(1,"#040a15"),l.fillStyle=x,l.fillRect(p,y,m,g);let _=e.p;t.chance(.075)&&(_=.9);let v=t.chance(_),P=t.pick(e.lit),S=v?t.chance(.3)?"half":"full":"off";if(S==="off"){if(t.chance(.28)){let E=y+g*t.range(.55,.8);l.fillStyle="rgba(80,120,170,0.07)",l.fillRect(p+1,E,m-2,1.2),t.chance(.5)&&(l.fillStyle="rgba(3,7,14,0.52)",l.fillRect(p+1+t.range(1,7),E-t.range(3,7),t.range(4,9),t.range(3,7)))}t.chance(.16)&&(l.fillStyle="rgba(150,180,220,0.05)",l.fillRect(p+t.range(1,m-4),y+1,t.range(2,5),g-2)),t.chance(.4)&&(l.save(),l.globalAlpha=t.range(.05,.12),l.fillStyle="#cfe7ff",l.beginPath(),l.moveTo(p+m*.12,y),l.lineTo(p+m*.34,y),l.lineTo(p-m*.06,y+g),l.lineTo(p-m*.28,y+g),l.closePath(),l.fill(),l.restore()),t.chance(.12)&&(l.fillStyle="rgba(170,215,255,0.1)",l.fillRect(p+t.range(3,m-3),y+1,.8,t.range(4,g*.7))),l.fillStyle="rgba(2,5,11,0.55)",l.fillRect(p,y,m,1.4),l.fillRect(p,y,1.2,g),l.fillStyle="rgba(150,195,255,0.15)",l.fillRect(p,y+g,m,1),l.fillStyle="rgba(160,205,255,0.09)",l.fillRect(p+m,y,1,g);continue}let A=l.createLinearGradient(0,y,0,y+g),T=S==="half"?t.range(.34,.58):t.range(.62,.97),z=S==="half"?t.range(.1,.24):t.range(.24,.55);A.addColorStop(0,re(P,T)),A.addColorStop(.55,re(P,(T+z)*.5)),A.addColorStop(1,re(P,z)),l.fillStyle=A,l.fillRect(p,y,m,g);let b=l.createLinearGradient(0,y+g*.32,0,y+g);if(b.addColorStop(0,"rgba(2,6,14,0)"),b.addColorStop(1,"rgba(2,6,14,0.42)"),l.fillStyle=b,l.fillRect(p,y+g*.32,m,g*.68),t.chance(.32)){let E=t.range(.16,.4),O=t.chance(.45)?t.range(.1,.3):0;l.save(),l.globalAlpha=.36,l.fillStyle=t.chance(.5)?"#030812":P,l.fillRect(p,y,m*E,g),O&&l.fillRect(p+m*(1-O),y,m*O,g),l.globalAlpha=.2,l.fillStyle="#000000";for(let U=0;U<3;U++)l.fillRect(p+m*E*(.24+U*.25),y,.9,g),O&&l.fillRect(p+m*(1-O*(.3+U*.25)),y,.9,g);l.restore()}if(t.chance(.36)){let E=t.range(.2,.68),O=y+.5,U=g*E;l.save(),l.globalAlpha=.34,l.fillStyle="rgba(3,7,15,0.8)",l.fillRect(p,O,m,U),l.globalAlpha=.24,l.fillStyle="#dfefff";let B=Math.max(2.4,U/t.range(5,8));for(let C=O+1;C<O+U;C+=B)l.fillRect(p+.6,C,m-1.2,.7);l.fillStyle="rgba(3,7,15,0.82)",l.fillRect(p+m-2.2,O,1.6,U+1),l.restore()}if(t.chance(.46)){let E=p+t.range(2.4,m-7),O=t.range(2.8,5.4),U=y+2.2,B=l.createRadialGradient(E+O/2,U,.5,E+O/2,U,m*.62);B.addColorStop(0,"rgba(255,255,255,0.3)"),B.addColorStop(.4,re(P,S==="half"?.08:.14)),B.addColorStop(1,"rgba(0,0,0,0)"),l.fillStyle=B,l.fillRect(p,y,m,g*.72),l.fillStyle="rgba(255,255,255,0.76)",l.fillRect(E,U,O,1.4)}if(t.chance(.32)){let E=y+g*t.range(.66,.82),O=p+m*t.range(.08,.34),U=m*t.range(.32,.64);l.fillStyle="rgba(3,7,14,0.44)",l.fillRect(O,E,U,y+g-E+1),l.fillStyle="rgba(3,7,14,0.5)",l.fillRect(O+U*.12,E+1.2,U*.66,1.1),t.chance(.55)&&(l.fillStyle=re(P,S==="half"?.4:.58),l.fillRect(O+U*t.range(.24,.6),E-t.range(2.6,5),3.4,2.6))}if(t.chance(.17)){let E=p+m*t.range(.16,.84),O=y+g*t.range(.4,.58),U=t.range(1.7,2.5);l.fillStyle="rgba(2,5,11,0.55)",l.beginPath(),l.arc(E,O,U,0,Math.PI*2),l.fill(),l.beginPath(),l.ellipse(E,O+U+(y+g-O)*.34,U*1.25,(y+g-O)*.34,0,0,Math.PI*2),l.fill(),l.fillRect(E-U*1.25,O+U,U*2.5,Math.max(0,y+g-O-U))}if(t.chance(.34)){let E=p+m*t.range(.36,.64);l.fillStyle="rgba(4,8,16,0.62)",l.fillRect(E,y,2.2,g),l.fillStyle="rgba(200,225,255,0.16)",l.fillRect(E+2.2,y,.8,g)}l.save(),l.globalAlpha=t.range(.07,.16),l.fillStyle="#e4f4ff",l.beginPath(),l.moveTo(p+m*.16,y),l.lineTo(p+m*.37,y),l.lineTo(p-m*.02,y+g),l.lineTo(p-m*.23,y+g),l.closePath(),l.fill(),l.restore(),l.fillStyle="rgba(2,5,11,0.55)",l.fillRect(p,y,m,1.4),l.fillRect(p,y,1.2,g),l.fillStyle="rgba(235,246,255,0.2)",l.fillRect(p,y,m,.7),l.fillRect(p+m,y,1,g),l.fillStyle="rgba(150,195,255,0.2)",l.fillRect(p,y+g,m,1)}for(let u=0;u<o;u++)for(let d=0;d<s;d++){let p=d*r+5.2,y=u*a+7,m=r-10.4,g=a-12.5;if(t.chance(.022)){let x=t.range(7,10.2),_=t.range(3.4,4.6),v=p+m*t.range(.36,.56),P=y+g+.7;l.fillStyle="rgba(2,5,10,0.58)",l.fillRect(v+.6,P+_,x,1.2);let S=l.createLinearGradient(v,P,v,P+_);S.addColorStop(0,"#16243a"),S.addColorStop(1,"#070e1a"),l.fillStyle=S,l.fillRect(v,P,x,_),l.strokeStyle="rgba(160,205,255,0.2)",l.lineWidth=.8,l.strokeRect(v+.4,P+.4,x-.8,_-.8),l.fillStyle="rgba(2,5,10,0.55)";for(let A=1;A<=2;A++)l.fillRect(v+1.2,P+_*.3*A,x-2.4,.6);l.fillStyle="rgba(140,190,255,0.16)",l.beginPath(),l.arc(v+x*.78,P+_*.5,_*.24,0,Math.PI*2),l.fill()}else if(t.chance(.014)){let x=t.range(3.8,5.2),_=p+m*t.range(.12,.78),v=y+g-.3;l.fillStyle="rgba(2,5,10,0.55)",l.fillRect(_+.4,v+2.6,x,1),l.fillStyle="#0d1a2b",l.fillRect(_,v,x,3),l.fillStyle="rgba(125,205,165,0.35)",l.beginPath(),l.ellipse(_+x*.32,v-1.6,1.8,3,-.5,0,Math.PI*2),l.fill(),l.beginPath(),l.ellipse(_+x*.68,v-1.1,1.5,2.5,.4,0,Math.PI*2),l.fill()}}for(let u=0;u<26;u++){let d=t.range(0,n),p=t.range(0,n*.9),y=t.range(12,64),m=l.createLinearGradient(0,p,0,p+y);m.addColorStop(0,"rgba(2,5,10,0.2)"),m.addColorStop(1,"rgba(2,5,10,0)"),l.fillStyle=m,l.fillRect(d,p,t.range(.9,2.2),y)}let f=l.createLinearGradient(0,0,n,n);return f.addColorStop(0,"rgba(52,127,255,0.06)"),f.addColorStop(.45,"rgba(0,0,0,0)"),f.addColorStop(.8,"rgba(255,76,208,0.035)"),l.fillStyle=f,l.fillRect(0,0,n,n),l.save(),l.globalCompositeOperation="screen",l.globalAlpha=.035,l.fillStyle="#6fdcff",l.beginPath(),l.moveTo(n*.05,0),l.lineTo(n*.18,0),l.lineTo(n*.02,n),l.lineTo(0,n),l.lineTo(0,n*.2),l.closePath(),l.fill(),l.fillStyle="#ff6ad5",l.beginPath(),l.moveTo(n*.78,0),l.lineTo(n*.86,0),l.lineTo(n*.98,n),l.lineTo(n*.9,n),l.closePath(),l.fill(),l.restore(),bs(l,n,n,t,{streaks:22,drops:18,alpha:.13,color:"#bfe6ff",edge:.3}),Kr(l,n,n,t,{count:70,alpha:.08}),An(c,{wrapS:ki,wrapT:ki})}function uu(i,e,t,n,s){Oa(i,e,t,n,s),ei(i,e,t,{vertical:[1/3,2/3],horizontal:[.5],dark:"rgba(0,0,0,0.24)",light:"rgba(255,255,255,0.055)"});let o=e*.5,r=t*.43,a=e*.375;i.save(),i.strokeStyle=re(n.b,.12),i.lineWidth=34,i.beginPath(),i.arc(o,r,a*1.2,0,Math.PI*2),i.stroke();let c=[{r:a,color:n.a,lw:24,from:-1.25,to:1.95},{r:a*.83,color:n.b,lw:17,from:.75,to:3.75},{r:a*.67,color:n.d,lw:12,from:-.3,to:2.5},{r:a*.52,color:n.c,lw:26,from:2.9,to:5.7}];for(let h of c)i.strokeStyle=h.color,i.lineWidth=h.lw,i.shadowColor=h.color,i.shadowBlur=24,i.beginPath(),i.arc(o,r,h.r,h.from,h.to),i.stroke(),i.shadowBlur=0,i.strokeStyle=re("#ffffff",.28),i.lineWidth=Math.max(2,h.lw*.14),i.beginPath(),i.arc(o,r,h.r,h.from+.05,h.to-.05),i.stroke(),i.strokeStyle=re("#ffffff",.5),i.lineWidth=Math.max(1.2,h.lw*.08),i.beginPath(),i.arc(o,r,h.r+h.lw*.18,h.from+.18,h.from+.55),i.stroke(),i.strokeStyle=re(h.color===n.b?n.a:n.b,.22),i.lineWidth=Math.max(1.5,h.lw*.12),i.beginPath(),i.arc(o,r,h.r-h.lw*.46,h.from+.3,h.to-.2),i.stroke();let l=i.createRadialGradient(o-30,r-36,6,o,r,a*.36);l.addColorStop(0,"#ffffff"),l.addColorStop(.22,n.a),l.addColorStop(.7,n.c),l.addColorStop(1,"#12072b"),i.fillStyle=l,i.shadowColor=n.a,i.shadowBlur=30,i.beginPath(),i.arc(o,r,a*.34,0,Math.PI*2),i.fill(),i.shadowBlur=0,i.fillStyle="#03060f",i.beginPath(),i.arc(o,r,a*.19,0,Math.PI*2),i.fill(),i.fillStyle=n.b,i.beginPath(),i.arc(o+a*.03,r-a*.035,a*.085,0,Math.PI*2),i.fill(),i.fillStyle="#ffffff",i.beginPath(),i.arc(o-a*.02,r-a*.09,a*.028,0,Math.PI*2),i.fill(),i.globalCompositeOperation="destination-out";for(let[h,f]of[[r-a*.96,9],[r+a*.96,9]])i.fillStyle="rgba(0,0,0,0.9)",i.fillRect(o-a*1.15,h-f/2,a*2.3,f);i.restore(),i.save(),i.strokeStyle=re(n.d,.7),i.lineWidth=2;for(let h=0;h<16;h++){let f=h/16*Math.PI*2,u=a*1.055,d=a*(h%4===0?1.14:1.105);i.beginPath(),i.moveTo(o+Math.cos(f)*u,r+Math.sin(f)*u),i.lineTo(o+Math.cos(f)*d,r+Math.sin(f)*d),i.stroke()}i.restore(),de(i,"NEO\u2014VISION",26,28,{size:17,fill:re("#dcf4ff",.86),spacing:2.4}),de(i,"SYNC / 88.4",e-26,28,{size:15,fill:n.a,align:"right",spacing:1.6}),de(i,"ALL EYES ON THE NIGHT",o,t-62,{size:27,weight:700,font:un,fill:"#f4fcff",align:"center",spacing:2.6,glow:n.a,glowBlur:12}),de(i,"\u89C6\u7EBF \xB7 \u6C38\u4E0D\u95ED\u773C",o,t-30,{size:15,font:Ht,fill:n.b,align:"center",spacing:5}),Zi(i,e,t,s,{microText:"SER.08 / A-04 \xB7 REV.C",microY:t-15,tears:2,tearColors:[n.a,n.b],sheenSpan:.18}),xs(i,e,t,re(n.a,.8),16,24,2)}function u_(i,e,t,n,s){Oa(i,e,t,n,s),ei(i,e,t,{vertical:[.25,.5,.75],horizontal:[.22,.8],dark:"rgba(0,0,0,0.22)",light:"rgba(255,255,255,0.05)"});let o=e*.5,r=t*.44;i.save(),i.translate(o,r);let a=i.createRadialGradient(0,0,10,0,0,e*.52);a.addColorStop(0,re(n.a,.34)),a.addColorStop(.55,re(n.c,.12)),a.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=a,i.fillRect(-e,-t,e*2,t*2),i.rotate(Math.PI/4);let c=[[e*.33,n.a,16,0],[e*.265,n.b,11,0],[e*.2,n.d,8,0],[e*.13,n.c,20,1]];for(let[l,h,f,u]of c){if(u){let d=i.createLinearGradient(-l,-l,l,l);d.addColorStop(0,n.c),d.addColorStop(.5,n.a),d.addColorStop(1,"#11051f"),i.fillStyle=d,i.shadowColor=n.a,i.shadowBlur=26,i.fillRect(-l,-l,l*2,l*2),i.shadowBlur=0}i.strokeStyle=h,i.lineWidth=f,i.shadowColor=h,i.shadowBlur=18,i.strokeRect(-l,-l,l*2,l*2),i.shadowBlur=0,i.strokeStyle=re("#ffffff",.2),i.lineWidth=Math.max(1.2,f*.16),i.strokeRect(-l+f*.38,-l+f*.38,l*2-f*.76,l*2-f*.76)}i.fillStyle="#030713",i.fillRect(-e*.075,-e*.075,e*.15,e*.15),i.rotate(-Math.PI/4),Ph(i,"N",0,2,64,{color:"#ffffff",glow:n.a,blur:16,weight:800}),i.restore(),i.save(),i.beginPath(),i.moveTo(o,r-e*.33),i.lineTo(o+e*.33,r),i.lineTo(o,r+e*.33),i.lineTo(o-e*.33,r),i.closePath(),i.clip(),i.globalAlpha=.22,i.fillStyle="#020612";for(let l=-t;l<e*2;l+=16)i.fillRect(l,0,4,t);i.restore(),de(i,"DIAMOND",26,30,{size:17,fill:re("#e8f7ff",.82),spacing:2.2}),de(i,"S/08",e-26,30,{size:15,fill:n.b,align:"right",spacing:1.8}),de(i,"NOVA INDUSTRIES",o,t-64,{size:28,weight:700,font:un,fill:"#f4fcff",align:"center",spacing:3,glow:n.a,glowBlur:12}),de(i,"\u672A \u6765 \u80FD \u6E90 \xB7 \u70B9 \u4EAE \u6C38 \u591C",o,t-30,{size:15,font:Ht,fill:n.a,align:"center",spacing:4}),Zi(i,e,t,s,{microText:"NOVA / N-08 \xB7 OPTICAL",microY:t-15,tears:2,tearColors:[n.a,n.c]}),xs(i,e,t,re(n.a,.72),16,24,2)}function du(i,e,t,n,s,o){let r=s.pick(gu).slice(0,s.chance(.55)?2:3);if(i.save(),o===0){let a=i.createLinearGradient(0,0,e*.35,t);a.addColorStop(0,n.b),a.addColorStop(.43,n.a),a.addColorStop(1,n.c),i.fillStyle=a,i.fillRect(0,0,e,t),ei(i,e,t,{vertical:[1/3,2/3],dark:"rgba(3,8,20,0.1)",light:"rgba(255,255,255,0.14)"}),i.globalAlpha=.92,i.fillStyle=n.ink,i.beginPath(),i.moveTo(0,t*.88),i.lineTo(e,t*.76),i.lineTo(e,t),i.lineTo(0,t),i.closePath(),i.fill(),i.globalAlpha=.16,i.fillStyle="#ffffff",i.beginPath(),i.moveTo(0,0),i.lineTo(e*.64,0),i.lineTo(0,t*.54),i.closePath(),i.fill(),i.globalAlpha=.15,i.strokeStyle="#ffffff",i.lineWidth=2;for(let f=0;f<9;f++)i.beginPath(),i.arc(e*.88,t*.15,30+f*30,.2,1.5),i.stroke();i.globalAlpha=1,i.fillStyle=n.ink,i.fillRect(0,0,e,96),de(i,`CITY LIGHT / ${String(s.int(1,99)).padStart(2,"0")}`,24,34,{size:16,fill:n.a,spacing:2}),de(i,"2088",e-24,34,{size:16,fill:re("#ffffff",.8),align:"right",spacing:3}),i.fillStyle=re(n.a,.7),i.fillRect(24,66,e-48,2);let c=[...r],h=(t-176)/c.length;i.fillStyle=n.ink,i.textAlign="center",i.textBaseline="middle",i.font=`900 ${Math.min(206,h*.86)}px ${Ht}`,c.forEach((f,u)=>{let d=118+h*(u+.46);i.save(),i.shadowColor=re("#ffffff",.76),i.shadowBlur=10,i.fillStyle=n.ink,i.fillText(f,e*.5,d),i.restore(),i.save(),i.globalAlpha=.28,i.fillStyle="#ffffff",i.fillText(f,e*.5,d-3),i.restore()}),de(i,"24H \xB7 OPEN",24,t-26,{size:16,fill:n.a,spacing:2.4}),de(i,"NO. 08",e-24,t-26,{size:16,fill:re("#ffffff",.75),align:"right",spacing:2.4}),Zi(i,e,t,s,{bevelInset:9,bevelRadius:16,bevelLight:"rgba(255,255,255,0.5)",bevelDark:"rgba(2,6,16,0.55)",screwTone:"rgba(255,255,255,0.55)",screwXs:[.36,.64],sheen:.075,rain:.14,rainStreaks:18,rainDrops:16,scan:.024,dust:58,dustAlpha:.09,microText:`UNIT ${String(s.int(1,99)).padStart(2,"0")} / 24H \xB7 OPEN`,microY:82,microColor:"rgba(220,240,255,0.55)"}),xs(i,e,t,re(n.ink,.8),14,22,2)}else{Oa(i,e,t,n,s,{grid:36}),ei(i,e,t,{vertical:[.333,.667],horizontal:[.33,.66],dark:"rgba(0,0,0,0.22)",light:"rgba(255,255,255,0.05)"});let a=i.createRadialGradient(e*.5,t*.42,20,e*.5,t*.5,t*.56);a.addColorStop(0,re(n.c,.28)),a.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=a,i.fillRect(0,0,e,t),i.strokeStyle=re(n.a,.72),i.lineWidth=4,ot(i,26,26,e-52,t-52,26),i.shadowColor=n.a,i.shadowBlur=16,i.stroke(),i.shadowBlur=0,i.strokeStyle=re("#ffffff",.18),i.lineWidth=1.5,ot(i,36,36,e-72,t-72,20),i.stroke(),de(i,"OPEN ALL NIGHT",e*.5,74,{size:17,fill:re("#e8f8ff",.82),align:"center",spacing:3}),de(i,"01 \u2014 99",e*.5,102,{size:13,fill:n.b,align:"center",spacing:3});let c=[...r],l=148,f=(t-118-l)/c.length,u=Math.min(188,f*.82);c.forEach((d,p)=>{let y=l+f*(p+.47),m=i.createLinearGradient(0,y-u/2,0,y+u/2);m.addColorStop(0,"#ffffff"),m.addColorStop(.35,n.a),m.addColorStop(.65,n.a),m.addColorStop(1,n.c),i.save(),i.font=`900 ${u}px ${Ht}`,i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",i.shadowColor=n.a,i.shadowBlur=26,i.fillStyle=n.a,i.fillText(d,e*.5,y),i.shadowBlur=0,i.strokeStyle=re("#ffffff",.86),i.lineWidth=2.5,i.strokeText(d,e*.5,y),i.fillStyle=m,i.globalAlpha=.92,i.fillText(d,e*.5,y),i.restore()}),i.fillStyle=n.b,i.fillRect(e*.5-44,t-100,88,3),de(i,"NIGHT CITY SIGNAL",e*.5,t-74,{size:14,fill:re("#e6f8ff",.8),align:"center",spacing:2.6}),de(i,"24H",e*.5,t-49,{size:20,fill:n.b,align:"center",spacing:6}),Zi(i,e,t,s,{bevelInset:10,bevelRadius:18,sheen:.055,rain:.18,rainStreaks:16,scan:.03,dust:56,dustAlpha:.09,microText:"SIGNAL UNIT 08 / DARK MODE",tears:2,tearColors:[n.a,n.b]}),xs(i,e,t,re(n.b,.8),42,18,2)}i.restore()}function d_(i,e,t,n,s){let o=s.pick(c_),r=s.chance(.5);i.save();let a=i.createLinearGradient(0,0,e,t*.6);a.addColorStop(0,"#030614"),a.addColorStop(.55,"#08102a"),a.addColorStop(1,re(n.c,.36)),i.fillStyle=a,i.fillRect(0,0,e,t),ei(i,e,t,{vertical:[.25,.5,.75],horizontal:[.55],dark:"rgba(0,0,0,0.22)",light:"rgba(255,255,255,0.05)"});let c=r?e*.2:e*.8,l=t*.48,h=t*.42,f=i.createLinearGradient(0,l-h,0,l+h);f.addColorStop(0,n.b),f.addColorStop(.45,n.a),f.addColorStop(1,re(n.c,.28)),i.save(),i.globalAlpha=.9,i.fillStyle=f,i.shadowColor=n.b,i.shadowBlur=40,i.beginPath(),i.arc(c,l,h,0,Math.PI*2),i.fill(),i.restore(),i.save(),i.strokeStyle=re("#ffffff",.35),i.lineWidth=3,i.beginPath(),i.arc(c,l,h*.97,Math.PI*1.08,Math.PI*1.5),i.stroke(),i.strokeStyle=re(n.d,.28),i.lineWidth=2,i.beginPath(),i.arc(c,l,h*.78,0,Math.PI*2),i.stroke(),i.restore(),i.save(),i.fillStyle="#050a1a";for(let p=0;p<7;p++){let y=l-h*.15+p*(h*.2);i.globalAlpha=.2+p*.09,i.fillRect(c-h*1.1,y,h*2.2,4+p*1.4)}i.restore(),i.save(),i.globalAlpha=.16,i.strokeStyle=n.a,i.lineWidth=1.2;for(let p=0;p<12;p++)i.beginPath(),i.moveTo(p*(e/11),t),i.lineTo(e*.5+(p-5.5)*34,t*.62),i.stroke();for(let p=0;p<4;p++){let y=t*.64+p*t*.045+p*p*t*.018;i.beginPath(),i.moveTo(0,y),i.lineTo(e,y),i.stroke()}i.restore();let u=r?e*.57:e*.045,d="left";i.save(),i.transform(1,0,-.1,1,0,0),de(i,o[0],u+22,t*.35,{size:t*.42,font:un,weight:800,fill:"#f6fcff",align:d,spacing:3,glow:n.a,glowBlur:22}),de(i,o[1],u+34,t*.68,{size:t*.42,font:un,weight:800,fill:n.b,align:d,spacing:3,glow:n.b,glowBlur:18}),i.restore(),i.fillStyle=re("#02050f",.72),i.fillRect(0,0,e,44),i.fillStyle=re(n.a,.16),i.fillRect(0,44,e,1.5),i.fillStyle="rgba(0,0,0,0.32)",i.fillRect(0,45.5,e,1.5),de(i,`NEON DISTRICT / BROADCAST ${String(s.int(10,99))}`,28,23,{size:16,fill:re("#e7f7ff",.82),spacing:2.4}),de(i,"\u6C38\u591C\u76F4\u64AD",e-28,23,{size:16,font:Ht,fill:n.a,align:"right",spacing:4}),_u(i,0,t-24,e,24,n.a,"#050a16",22),Zi(i,e,t,s,{sheen:.05,sheenBands:2,sheenSpan:.14,rain:.16,rainStreaks:18,rainDrops:18,scan:.028,dust:70,dustAlpha:.09,bevelInset:7,bevelRadius:12,screwXs:[.035,.965],screwYs:[.5],microText:"BROADCAST RELAY 08 // 24H",microY:23,microColor:"rgba(226,246,255,0.5)",tears:2,tearColors:[n.a,n.b]}),i.restore()}function p_(i,e,t,n,s){let o=[n.a,n.c,n.b,"#ffffff",n.d];i.fillStyle="#040713",i.fillRect(0,0,e,t),i.save(),i.translate(e/2,t/2),i.rotate(-Math.PI/4);let r=e*1.5,a=34;for(let c=-r;c<r;c+=a*2)i.fillStyle=s.pick(o),i.fillRect(c,-r,a,r*2);i.fillStyle="rgba(255,255,255,0.16)";for(let c=-r;c<r;c+=a*2)i.fillRect(c,-r,1.6,r*2);i.fillStyle="rgba(3,6,14,0.85)";for(let c=-r;c<r;c+=a*5)i.fillRect(c+a*3.4,-r,a*.7,r*2);i.restore(),ei(i,e,t,{vertical:[.333,.667],horizontal:[.33,.67],dark:"rgba(2,5,11,0.24)",light:"rgba(255,255,255,0.07)"}),i.save(),i.fillStyle="#040814",ot(i,e*.09,t*.33,e*.82,t*.34,10),i.fill(),i.strokeStyle=n.a,i.lineWidth=4,i.shadowColor=n.a,i.shadowBlur=18,ot(i,e*.09,t*.33,e*.82,t*.34,10),i.stroke(),i.shadowBlur=0,i.strokeStyle=re("#ffffff",.2),i.lineWidth=1.6,ot(i,e*.09+11,t*.33+9,e*.82-22,t*.34-18,6),i.stroke(),i.restore();for(let[c,l]of[[e*.09+19,t*.33+18],[e*.91-19,t*.33+18],[e*.09+19,t*.67-18],[e*.91-19,t*.67-18]])St(i,c,l,2.6,"rgba(170,208,240,0.6)");Ph(i,s.chance(.5)?"NEO//08":"24H",e*.5,t*.46,88,{color:"#ffffff",glow:n.a,blur:26}),de(i,"MEGA CITY MEDIA",e*.5,t*.59,{size:20,fill:n.b,align:"center",spacing:4}),de(i,"\u9713\u8679\u4E4B\u4E0B \xB7 \u7686\u53EF\u62B5\u8FBE",e*.5,t*.94,{size:20,font:Ht,fill:"#f1fbff",align:"center",spacing:6,glow:n.a,glowBlur:10}),de(i,"01",26,30,{size:16,fill:re("#ffffff",.7),spacing:2}),de(i,"S/08",e-26,30,{size:16,fill:re("#ffffff",.7),align:"right",spacing:2}),Zi(i,e,t,s,{microText:"CH.08 / 24H \xB7 NO SIGNAL LOST",microY:15,microSize:9,tears:2,tearColors:[n.a,n.b],rainStreaks:16,rainDrops:16})}function m_(i,e,t,n,s){Oa(i,e,t,n,s,{grid:24}),ei(i,e,t,{vertical:[.25,.5,.75],horizontal:[.5],dark:"rgba(0,0,0,0.22)",light:"rgba(255,255,255,0.05)"});let o=s.pick([n.a,n.b,n.d,"#73ffc8"]);i.save(),i.strokeStyle=re(o,.45),i.lineWidth=2;for(let d=0;d<12;d++){let p=s.range(20,e-20),y=s.range(20,t-20);i.beginPath(),i.moveTo(p,y);for(let m=0;m<s.int(2,4);m++)m%2===0?p+=s.range(-110,110):y+=s.range(-80,80),p=Math.max(12,Math.min(e-12,p)),y=Math.max(12,Math.min(t-12,y)),i.lineTo(p,y);i.stroke(),i.fillStyle=o,i.fillRect(p-3,y-3,6,6),i.strokeStyle=re(o,.38),i.lineWidth=1,i.beginPath(),i.arc(p,y,5.4,0,Math.PI*2),i.stroke(),i.strokeStyle=re(o,.45),i.lineWidth=2}i.restore();let r=s.pick(["08","24","99","01"]);i.save(),i.globalAlpha=.2,Ph(i,r,e*.5,t*.4,280,{color:"#ffffff",glow:o,blur:32,weight:800}),i.restore(),de(i,"SECTOR / DATA",28,30,{size:17,fill:re("#e7f8ff",.8),spacing:2.4}),de(i,"LIVE",e-28,30,{size:16,fill:o,align:"right",spacing:3,glow:o,glowBlur:10}),de(i,r,28,t*.46,{size:190,weight:800,font:un,fill:"#f8fdff",spacing:2,glow:o,glowBlur:26}),de(i,"UPLINK 98.2%",e-28,64,{size:12,fill:re("#e4f8ff",.62),align:"right",spacing:1.6}),de(i,"NODES 08 / 24",e-28,86,{size:12,fill:re(o,.62),align:"right",spacing:1.6}),de(i,"LAT 31.20 \xB7 VIS 1.2KM",e-28,108,{size:12,fill:re("#cdefff",.46),align:"right",spacing:1.4});for(let d=0;d<12;d++){let p=s.range(4,20);i.fillStyle=d%3===0?n.b:o,i.globalAlpha=s.range(.3,.72),i.fillRect(e-146+d*10,164-p,6,p)}i.globalAlpha=1;let a=34,c=t-122;i.save(),i.fillStyle=re(o,.15),i.fillRect(a,c+80,22*16-7,1.2);for(let d=1;d<4;d++)i.fillRect(a,c+20+d*20,22*16-7,1);i.restore();for(let d=0;d<22;d++){let p=s.range(10,78);i.fillStyle=d%4===0?n.b:o,i.globalAlpha=s.range(.35,.95),i.fillRect(a+d*16,c+80-p,9,p)}i.globalAlpha=1;let l=e-132,h=t-138;i.fillStyle="#dff7ff",i.fillRect(l,h,92,92),i.fillStyle="#030711";for(let d=0;d<11;d++)for(let p=0;p<11;p++)s.chance(.46)&&i.fillRect(l+5+p*7.6,h+5+d*7.6,6.2,6.2);for(let[d,p]of[[l+5,h+5],[l+5+8*7.6,h+5],[l+5,h+5+8*7.6]])i.fillStyle="#030711",i.fillRect(d,p,22.8,22.8),i.fillStyle="#dff7ff",i.fillRect(d+4.2,p+4.2,14.4,14.4),i.fillStyle="#030711",i.fillRect(d+8.2,p+8.2,6.4,6.4);let f=(s()*.7+.15)*t|0,u=i.createLinearGradient(0,f-12,0,f+12);u.addColorStop(0,re(o,0)),u.addColorStop(.5,re(o,.35)),u.addColorStop(1,re(o,0)),i.fillStyle=u,i.fillRect(0,f-12,e,24),de(i,"RAIN 98% \xB7 VIS 1.2KM",28,t-52,{size:15,fill:re("#cdefff",.72),spacing:2}),de(i,"\u6DF1\u591C\u8FD0\u884C\u4E2D",28,t-28,{size:16,font:Ht,fill:o,spacing:4}),Zi(i,e,t,s,{microText:"RAIN NET // NODE 08 \xB7 98.2%",microY:15,microSize:9,tears:2,tearColors:[o,n.b],rainStreaks:16,rainDrops:16}),xs(i,e,t,re(o,.6),14,20,2)}function pu(i,e,t,n,s,o=!1){i.clearRect(0,0,e,t);let r=s.pick(yu),a=s.pick([n.a,n.b,n.d,n.c]),c=e/2;if(i.save(),o){let l=[...s.pick(gu).slice(0,3)];i.strokeStyle=a,i.lineWidth=4,i.shadowColor=a,i.shadowBlur=24,ot(i,30,30,e-60,t-60,28),i.stroke(),i.shadowBlur=0,i.strokeStyle=re(a,.32),i.lineWidth=1.5,ot(i,39,39,e-78,t-78,21),i.stroke(),i.fillStyle=re(a,.24);for(let u=92;u<t-100;u+=38)i.fillRect(42,u,7,1.4),i.fillRect(e-49,u,7,1.4);de(i,"NODE 08",52,112,{size:9,fill:re("#ffffff",.42),spacing:1.6}),de(i,"LAT 31.20",52,126,{size:9,fill:re(a,.5),spacing:1.4}),de(i,"SYNC 88.4",e-52,112,{size:9,fill:re("#ffffff",.42),align:"right",spacing:1.6}),de(i,"LON 121.47",e-52,126,{size:9,fill:re(a,.5),align:"right",spacing:1.4});let h=(t-230)/l.length,f=Math.min(190,h*.82);l.forEach((u,d)=>{let p=150+h*(d+.5);i.save(),i.font=`900 ${f}px ${Ht}`,i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",i.shadowColor=a,i.shadowBlur=32,i.strokeStyle=a,i.lineWidth=7,i.strokeText(u,c,p),i.shadowBlur=0,i.strokeStyle=re("#ffffff",.86),i.lineWidth=2,i.strokeText(u,c,p),i.fillStyle=re(a,.28),i.fillText(u,c,p),i.restore()});for(let[u,d]of[[150+h*.5,3],[150+h*1.5,-3]]){i.save(),i.beginPath(),i.rect(20,u-7,e-40,14),i.clip(),i.translate(d,0),i.font=`900 ${f}px ${Ht}`,i.textAlign="center",i.textBaseline="middle",i.strokeStyle=re(a,.38),i.lineWidth=3.5;for(let[p,y]of[...l].entries())i.strokeText(y,c,150+h*(p+.5));i.restore()}de(i,"NIGHT SIGNAL",c,68,{size:18,fill:re("#ffffff",.86),align:"center",spacing:3.4,glow:a,glowBlur:12}),de(i,"24H",c,t-56,{size:26,fill:a,align:"center",spacing:8,glow:a,glowBlur:16}),de(i,"HOLO // SECTOR 08 \xB7 88.4",c,t-18,{size:10,fill:re(a,.55),align:"center",spacing:2.2}),xs(i,e,t,re(a,.5),16,16,1.8)}else i.strokeStyle=re(a,.92),i.lineWidth=8,i.shadowColor=a,i.shadowBlur=32,i.beginPath(),i.arc(c,t*.48,e*.33,0,Math.PI*2),i.stroke(),i.shadowBlur=12,i.lineWidth=3,i.beginPath(),i.arc(c,t*.48,e*.4,.3,Math.PI*1.25),i.stroke(),i.shadowBlur=0,i.save(),i.translate(2.5,.6),i.strokeStyle=re(a===n.a?n.b:n.a,.2),i.lineWidth=3,i.beginPath(),i.arc(c,t*.48,e*.33,0,Math.PI*2),i.stroke(),i.restore(),i.save(),i.strokeStyle=re(a,.3),i.lineWidth=2,i.setLineDash([3,13]),i.beginPath(),i.arc(c,t*.48,e*.445,0,Math.PI*2),i.stroke(),i.setLineDash([]),i.strokeStyle=re(a,.32),i.lineWidth=1.5,i.beginPath(),i.arc(c,t*.48,e*.27,0,Math.PI*2),i.stroke(),i.restore(),i.save(),i.font=`900 ${e*.45}px ${Ht}`,i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",i.shadowColor=a,i.shadowBlur=34,i.strokeStyle=a,i.lineWidth=8,i.strokeText(r,c,t*.49),i.shadowBlur=0,i.strokeStyle=re("#ffffff",.9),i.lineWidth=2,i.strokeText(r,c,t*.49),i.restore(),i.save(),i.beginPath(),i.rect(0,t*.49-8,e,16),i.clip(),i.translate(3,0),i.font=`900 ${e*.45}px ${Ht}`,i.textAlign="center",i.textBaseline="middle",i.strokeStyle=re(a,.36),i.lineWidth=3.5,i.strokeText(r,c,t*.49),i.restore(),de(i,"HOLO // 88.4 \xB7 SYNC",c,42,{size:11,fill:re("#ffffff",.48),align:"center",spacing:3,glow:a,glowBlur:8}),de(i,"NIGHT CITY",c,t-62,{size:24,fill:re("#ffffff",.9),align:"center",spacing:5,glow:a,glowBlur:12}),de(i,"\u9713\u8679\u957F\u660E",c,t-32,{size:16,font:Ht,fill:a,align:"center",spacing:7,glow:a,glowBlur:10}),de(i,"HOLO // SECTOR 08 \xB7 88.4",c,t-14,{size:10,fill:re(a,.55),align:"center",spacing:2.2}),xs(i,e,t,re(a,.5),16,16,1.8);bs(i,e,t,s,{streaks:0,drops:12,alpha:.12,color:"#d8f4ff",edge:.2}),i.restore()}function g_(i,e,t,n,s,o,r){let a=i.createLinearGradient(0,0,e,t);a.addColorStop(0,o),a.addColorStop(.55,o),a.addColorStop(1,r),i.fillStyle=a,i.fillRect(0,0,e,t),i.save(),i.globalAlpha=.055,i.strokeStyle="#ffffff",i.lineWidth=1;for(let l=-t;l<e+t;l+=16)i.beginPath(),i.moveTo(l,0),i.lineTo(l+t,t),i.stroke();i.restore(),ei(i,e,t,{vertical:[1/3,2/3],horizontal:[.5],dark:"rgba(3,7,18,0.14)",light:"rgba(255,255,255,0.14)"}),i.save(),i.globalAlpha=.22,i.fillStyle="#ffffff",i.beginPath(),i.moveTo(0,0),i.lineTo(e*.68,0),i.lineTo(0,t*.62),i.closePath(),i.fill(),i.restore(),i.fillStyle="rgba(3,7,18,0.94)",i.beginPath(),i.moveTo(e,0),i.lineTo(e,t*.16),i.lineTo(e*.84,0),i.closePath(),i.fill(),i.strokeStyle=re("#ffffff",.5),i.lineWidth=2,i.beginPath(),i.moveTo(e*.84,0),i.lineTo(e,t*.16),i.stroke();let c=s.pick(yu);i.save(),i.font=`900 ${e*.62}px ${Ht}`,i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",i.fillStyle="rgba(3,8,20,0.94)",i.shadowColor="rgba(255,255,255,0.35)",i.shadowBlur=12,i.fillText(c,e*.5,t*.48),i.shadowBlur=0,i.strokeStyle=re("#ffffff",.22),i.lineWidth=2,i.strokeText(c,e*.5,t*.48),i.restore(),de(i,`0${s.int(1,9)}`,20,26,{size:18,fill:re("#041022",.86),spacing:2}),de(i,"CITY",e-20,26,{size:16,fill:re("#041022",.82),align:"right",spacing:2.6}),de(i,"SECTOR 08",20,t-22,{size:16,fill:re("#f8fdff",.92),spacing:2.6}),de(i,"\u6C38\u591C",e-20,t-22,{size:18,font:Ht,fill:re("#ffffff",.95),align:"right",spacing:3}),de(i,"TILE 0824 / REV.B",e*.5,t-22,{size:9.5,fill:re("#f8fdff",.62),align:"center",spacing:1.8}),i.strokeStyle=re("#ffffff",.42),i.lineWidth=3,i.strokeRect(7,7,e-14,t-14),Zi(i,e,t,s,{sheen:.05,rain:.13,rainStreaks:12,rainDrops:12,scan:.022,dust:42,bevelInset:13,bevelRadius:0,bevelLight:"rgba(255,255,255,0.45)",bevelDark:"rgba(3,7,18,0.4)",bevelWidth:2,microText:"SN 0824 / 08",microY:26,microSize:9,microColor:"rgba(4,16,34,0.72)",tears:1,tearColors:["#ffffff",o]})}function bu(){let e=Wt(5511),t=Rn(512,512),n=t.getContext("2d"),s=n.createLinearGradient(0,0,512,512);s.addColorStop(0,"#0c1422"),s.addColorStop(.45,"#080f1b"),s.addColorStop(1,"#0d1525"),n.fillStyle=s,n.fillRect(0,0,512,512);for(let y=0;y<22;y++){let m=e.range(0,512),g=e.range(0,512),x=e.range(40,150),_=n.createRadialGradient(m,g,0,m,g,x),v=e.pick(["rgba(59,105,166,0.12)","rgba(2,6,12,0.28)","rgba(135,72,160,0.07)","rgba(70,140,170,0.08)"]);_.addColorStop(0,v),_.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=_,n.fillRect(m-x,g-x,x*2,x*2)}let o=4,r=512/o;n.strokeStyle="rgba(2,5,11,0.8)",n.lineWidth=5;for(let y=0;y<=o;y++){let m=y*r;n.beginPath(),n.moveTo(m,0),n.lineTo(m,512),n.stroke(),n.beginPath(),n.moveTo(0,m),n.lineTo(512,m),n.stroke()}n.strokeStyle="rgba(130,175,225,0.09)",n.lineWidth=1.2;for(let y=0;y<o;y++){let m=y*r+3.5;n.beginPath(),n.moveTo(m,0),n.lineTo(m,512),n.stroke(),n.beginPath(),n.moveTo(0,m),n.lineTo(512,m),n.stroke()}n.fillStyle="rgba(170,215,255,0.075)";for(let y=1;y<=o;y++){let m=y*r-3.4;n.fillRect(m,0,1.2,512),n.fillRect(0,m,512,1.2)}for(let y=0;y<30;y++){let m=e.chance(.5),g=e.int(0,o)*r,x=e.range(0,512);n.fillStyle=e.chance(.55)?"rgba(0,0,0,0.34)":"rgba(170,212,250,0.14)",m?n.fillRect(x,g+e.range(-3,3),e.range(2,8),e.range(1,2.2)):n.fillRect(g+e.range(-3,3),x,e.range(1,2.2),e.range(2,8))}n.save(),n.lineCap="round";for(let y=0;y<8;y++){let m=e.int(0,o-1),g=e.int(0,o-1),x=m*r+9,_=(m+1)*r-9,v=g*r+10,P=(g+1)*r-9,S=e.range(x,_),A=v,T=[[S,A]],z=e.int(3,5);for(let U=0;U<z;U++)S+=e.range(-24,24),A+=e.range(14,32),S=Math.max(x,Math.min(_,S)),A=Math.max(v,Math.min(P,A)),T.push([S,A]);let b=(U,B,C)=>{n.strokeStyle=B,n.lineWidth=C,n.beginPath(),T.forEach(([D,N],H)=>{H===0?n.moveTo(D+U,N+U):n.lineTo(D+U,N+U)}),n.stroke()};b(.8,"rgba(0,0,0,0.5)",1.5),b(-.6,"rgba(160,205,245,0.14)",.8);let[E,O]=T[Math.floor(T.length/2)];n.strokeStyle="rgba(0,0,0,0.32)",n.lineWidth=1,n.beginPath(),n.moveTo(E,O),n.lineTo(Math.max(x,Math.min(_,E+e.range(-18,18))),Math.max(v,Math.min(P,O+e.range(8,20)))),n.stroke()}n.restore(),n.save();let a=r*1+26,c=r*3+26;n.fillStyle="rgba(74,112,148,0.11)",ot(n,a-8,c-8,96,96,8),n.fill(),n.strokeStyle="rgba(160,205,245,0.12)",n.lineWidth=1.4,ot(n,a-8,c-8,96,96,8),n.stroke();for(let y=0;y<5;y++)for(let m=0;m<5;m++){let g=a+m*18,x=c+y*18;n.fillStyle="rgba(0,0,0,0.28)",n.beginPath(),n.arc(g+1.4,x+1.8,5.4,0,Math.PI*2),n.fill();let _=n.createRadialGradient(g-1.6,x-2,.5,g,x,5.6);_.addColorStop(0,"rgba(190,225,255,0.34)"),_.addColorStop(.5,"rgba(60,95,130,0.52)"),_.addColorStop(1,"rgba(8,14,24,0.45)"),n.fillStyle=_,n.beginPath(),n.arc(g,x,5,0,Math.PI*2),n.fill(),n.strokeStyle="rgba(190,228,255,0.18)",n.lineWidth=1,n.beginPath(),n.arc(g,x,5,Math.PI*1.05,Math.PI*1.65),n.stroke()}n.restore(),n.save();let l=398,h=178,f=64,u=34;n.fillStyle="rgba(0,0,0,0.28)",n.beginPath(),n.ellipse(l+f/2,h+u+5,f*.55,6,0,0,Math.PI*2),n.fill();let d=n.createLinearGradient(l,h,l,h+u);d.addColorStop(0,"#283c52"),d.addColorStop(1,"#0b1420"),n.fillStyle=d,ot(n,l,h,f,u,4),n.fill(),n.strokeStyle="rgba(160,205,245,0.36)",n.lineWidth=1.6,ot(n,l,h,f,u,4),n.stroke(),n.fillStyle="rgba(2,5,10,0.86)";for(let y=0;y<6;y++)n.fillRect(l+8+y*8.6,h+7,4.2,u-14);n.fillStyle="rgba(150,195,235,0.18)";for(let y=0;y<6;y++)n.fillRect(l+12.6+y*8.6,h+8,.9,u-16);n.fillStyle="rgba(110,160,205,0.2)",n.fillRect(l+5,h+u/2-.6,f-10,1.2),St(n,l+6,h+6,1.8,"rgba(170,208,240,0.6)"),St(n,l+f-6,h+6,1.8,"rgba(170,208,240,0.6)"),St(n,l+6,h+u-6,1.8,"rgba(170,208,240,0.6)"),St(n,l+f-6,h+u-6,1.8,"rgba(170,208,240,0.6)"),n.fillStyle="rgba(80,170,220,0.14)",n.fillRect(l+9,h+u-8,12,2),n.restore();for(let y=0;y<2600;y++){let m=e.range(0,512),g=e.range(0,512);n.fillStyle=e.chance(.5)?`rgba(190,225,255,${e.range(.02,.13)})`:`rgba(0,0,0,${e.range(.05,.22)})`,n.fillRect(m,g,e.range(1,2.4),e.range(1,2.4))}n.save(),n.globalCompositeOperation="screen";for(let y=0;y<18;y++){let m=e.range(0,512),g=e.range(0,512),x=n.createLinearGradient(m,g,m+e.range(-60,60),g+e.range(30,110)),_=e.pick(["rgba(52,195,255,0.1)","rgba(255,66,203,0.07)","rgba(130,113,255,0.08)"]);x.addColorStop(0,_),x.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=x,n.fillRect(m-40,g,e.range(25,80),e.range(40,140))}n.restore(),n.save(),n.globalCompositeOperation="screen";for(let y=0;y<6;y++){let m=e.int(0,o-1),g=e.int(0,o-1),x=e.range(26,52),_=e.range(15,28),v=m*r+e.range(x+10,r-x-10),P=g*r+e.range(_+10,r-_-10);n.save(),n.translate(v,P),n.scale(1,_/x);let S=n.createRadialGradient(-x*.24,-x*.2,2,0,0,x);S.addColorStop(0,"rgba(95,175,225,0.24)"),S.addColorStop(.55,"rgba(55,110,170,0.12)"),S.addColorStop(1,"rgba(55,110,170,0)"),n.fillStyle=S,n.beginPath(),n.arc(0,0,x,0,Math.PI*2),n.fill(),n.restore(),n.strokeStyle="rgba(180,230,255,0.2)",n.lineWidth=1.2,n.beginPath(),n.ellipse(v,P,x*.86,_*.86,0,Math.PI*1.05,Math.PI*1.66),n.stroke();let A=n.createLinearGradient(0,P-_,0,P+_);A.addColorStop(0,"rgba(0,0,0,0)"),A.addColorStop(.5,e.pick(["rgba(90,220,255,0.14)","rgba(255,90,205,0.1)","rgba(140,120,255,0.1)"])),A.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=A,n.fillRect(v-x*.4,P-_,x*.8,_*2)}for(let y=0;y<9;y++){let m=e.int(0,o-1),g=e.int(0,o-1),x=e.range(16,44),_=m*r+e.range(x+8,r-x-8),v=g*r+e.range(12,r-12);for(let P=0;P<3;P++)n.strokeStyle=`rgba(170,225,255,${.13-P*.035})`,n.lineWidth=1,n.beginPath(),n.ellipse(_,v,4+P*5.5,2+P*2.6,0,0,Math.PI*2),n.stroke()}n.restore();let p=An(t,{wrapS:ki,wrapT:ki});return p.anisotropy=Ch,p}function Mu(i="square",e=1){let t=Wt(e*7919+13),n=jn[(e+3)%jn.length],s=512,o=512,r=!1;i==="vertical"||i==="verticalNeon"?(s=512,o=768):i==="wide"&&(s=1024,o=384);let a=Rn(s,o),c=a.getContext("2d");switch(i){case"target":uu(c,s,o,n,t);break;case"diamond":u_(c,s,o,n,t);break;case"vertical":du(c,s,o,n,t,0);break;case"verticalNeon":du(c,s,o,n,t,1);break;case"wide":d_(c,s,o,n,t);break;case"stripes":p_(c,s,o,n,t);break;case"data":m_(c,s,o,n,t);break;case"glyph":pu(c,s,o,n,t,!1),r=!0;break;case"glyphVertical":pu(c,s,o,n,t,!0),r=!0;break;case"glyphTile":{let h=t.pick([["#2fe7ff","#2b7bff"],["#ff3fc8","#8a42ff"],["#ffc24a","#ff4a8e"],["#55ffc3","#1c7eff"],["#ff6a36","#d92fff"]]);g_(c,s,o,n,t,h[0],h[1]);break}default:uu(c,s,o,n,t)}return{texture:An(a),aspect:s/o,additive:r,width:s,height:o}}function Eu(i=1){let e=Wt(i*1117+7),t=1024,n=512,s=jn[i%jn.length],o=Rn(t,n),r=o.getContext("2d"),a=cu[i%cu.length],c=hu[i%hu.length];r.fillStyle="#040812",r.fillRect(0,0,t,n),r.save();for(let G=20;G<t;G+=256)r.fillStyle="rgba(0,0,0,0.35)",r.fillRect(G,0,2,n),r.fillStyle="rgba(140,185,255,0.055)",r.fillRect(G+2,0,1,n);for(let G=0;G<30;G++){let ae=e.range(0,t),F=e.range(0,n*.58),W=e.range(30,150),ne=r.createLinearGradient(0,F,0,F+W);ne.addColorStop(0,"rgba(2,5,10,0.3)"),ne.addColorStop(1,"rgba(2,5,10,0)"),r.fillStyle=ne,r.fillRect(ae,F,e.range(1,3),W)}r.restore(),r.save();for(let[G,ae,F,W]of[[17,s.a,132,232],[t-17,s.b,216,184]]){r.strokeStyle=re(ae,.5),r.lineWidth=3,r.shadowColor=ae,r.shadowBlur=14,r.beginPath(),r.moveTo(G,F),r.lineTo(G,F+W),r.stroke(),r.shadowBlur=0,r.fillStyle="rgba(3,7,14,0.7)";for(let ne=F+18;ne<F+W;ne+=42)r.fillRect(G-4,ne,8,3)}r.restore();let l=40,h=104,f=t-80,u=344,d=i%3===0;r.save(),r.beginPath(),r.rect(l,h,f,u),r.clip();let p=r.createLinearGradient(0,h,0,h+u);p.addColorStop(0,d?"#ffd08a":re(s.a,.92)),p.addColorStop(.32,d?"#ff9957":re(s.b,.55)),p.addColorStop(.7,d?"#552759":"#17305c"),p.addColorStop(1,"#090c1e"),r.fillStyle=p,r.fillRect(l,h,f,u);let y=r.createLinearGradient(0,h,0,h+u);y.addColorStop(0,"rgba(3,7,16,0.4)"),y.addColorStop(.2,"rgba(3,7,16,0)"),y.addColorStop(.78,"rgba(3,7,16,0)"),y.addColorStop(1,"rgba(2,5,12,0.56)"),r.fillStyle=y,r.fillRect(l,h,f,u),r.save(),r.strokeStyle="rgba(3,8,18,0.34)",r.lineWidth=2,r.beginPath(),r.moveTo(l,h+12),r.lineTo(l+f*.1,h+u*.23),r.lineTo(l+f*.1,h+u*.77),r.lineTo(l,h+u-10),r.stroke(),r.beginPath(),r.moveTo(l+f,h+12),r.lineTo(l+f*.9,h+u*.23),r.lineTo(l+f*.9,h+u*.77),r.lineTo(l+f,h+u-10),r.stroke(),r.strokeStyle="rgba(140,190,245,0.09)",r.lineWidth=1.4,r.strokeRect(l+f*.1,h+u*.23,f*.8,u*.54),r.restore();let m=4;for(let G=0;G<m;G++){let ae=h+70+G*68,F=r.createLinearGradient(0,ae,0,ae+7);F.addColorStop(0,"rgba(2,6,16,0.42)"),F.addColorStop(.55,"rgba(2,6,16,0.64)"),F.addColorStop(1,"rgba(1,4,11,0.8)"),r.fillStyle=F,r.fillRect(l,ae,f,7),r.fillStyle=re(s.a,.14),r.fillRect(l,ae,f,1);for(let W=l+14;W<l+f-20;W+=e.range(18,38)){let ne=e.range(8,20),J=e.range(18,50),Re=e.pick([s.a,s.b,"#ffffff",s.d,s.c]);e.chance(.7)?(r.fillStyle=re(Re,e.range(.5,1)),r.fillRect(W,ae-J,ne,J),r.fillStyle="rgba(255,255,255,0.28)",r.fillRect(W+1,ae-J+1.5,Math.max(1,ne*.22),J-3),r.fillStyle="rgba(4,9,18,0.42)",r.fillRect(W+1.5,ae-J*e.range(.55,.7),ne-3,Math.max(2,J*.12))):(r.fillStyle="rgba(4,9,18,0.7)",r.fillRect(W,ae-J*.45,ne,J*.45)),e.chance(.38)&&(r.fillStyle="rgba(240,250,255,0.82)",r.fillRect(W,ae+1.2,e.range(7,11),4.4),r.fillStyle="rgba(5,11,22,0.72)",r.fillRect(W+1.2,ae+2.6,e.range(3,6),1.2))}for(let W=0;W<5;W++){let ne=l+(W+.1)*(f/5);r.fillStyle="rgba(3,7,16,0.65)",r.fillRect(ne,ae,4,12),r.fillStyle="rgba(160,210,255,0.13)",r.fillRect(ne,ae,1,12)}}for(let G=0;G<5;G++){let ae=l+(G+.5)*(f/5);r.fillStyle="rgba(3,7,16,0.42)",r.fillRect(ae-3,h,6,u),r.fillStyle="rgba(160,210,255,0.1)",r.fillRect(ae+3,h,1,u)}for(let G=0;G<4;G++){let ae=l+f*((G+.5)/4)+e.range(-26,26),F=e.range(16,44),W=h+F;r.strokeStyle="rgba(2,5,11,0.6)",r.lineWidth=1.4,r.beginPath(),r.moveTo(ae,h),r.lineTo(ae,W),r.stroke(),r.fillStyle="rgba(4,8,16,0.8)",r.beginPath(),r.moveTo(ae-16,W+10),r.lineTo(ae-5,W),r.lineTo(ae+5,W),r.lineTo(ae+16,W+10),r.closePath(),r.fill(),r.fillStyle=d?"rgba(255,236,190,0.9)":re(s.a,.9),r.beginPath(),r.arc(ae,W+13,3.4,0,Math.PI*2),r.fill();let ne=r.createRadialGradient(ae,W+16,2,ae,W+16,76);ne.addColorStop(0,d?"rgba(255,210,140,0.32)":re(s.a,.26)),ne.addColorStop(.5,d?"rgba(255,160,80,0.11)":re(s.b,.1)),ne.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=ne,r.fillRect(ae-80,W,160,170)}r.save(),r.shadowColor=s.a,r.shadowBlur=16,r.fillStyle=re(s.a,.7),r.fillRect(l+8,h+24,4,u*.26),r.shadowColor=s.b,r.fillStyle=re(s.b,.65),r.fillRect(l+f-12,h+u*.55,4,u*.24),r.shadowBlur=12,r.fillRect(l+f*.38,h+16,f*.24,2),r.restore();for(let G=0;G<10;G++){let ae=G/9,F=l+f*(.3+ae*.36)+(G%2?-7:7),W=h+u-18-G%2*9-Math.sin(ae*7)*5;r.save(),r.translate(F,W),r.rotate(.32+(G%2?.2:-.1)),r.globalAlpha=.26,r.fillStyle="rgba(2,6,12,0.9)",r.beginPath(),r.ellipse(0,0,8,3.4,0,0,Math.PI*2),r.fill(),r.beginPath(),r.ellipse(9,2.6,4.4,2.4,0,0,Math.PI*2),r.fill(),r.globalAlpha=.18,r.strokeStyle=re(s.a,.75),r.lineWidth=1,r.beginPath(),r.ellipse(-1,-1,7,2.6,0,Math.PI*1.05,Math.PI*1.9),r.stroke(),r.restore()}for(let G=0;G<2;G++){let ae=l+e.range(.18,.82)*f,F=e.range(150,205),W=h+u-6-G*4,ne=W-F;r.fillStyle="rgba(2,5,12,0.74)",r.fillRect(ae-11,W-F*.3,8,F*.3),r.fillRect(ae+4,W-F*.3,8,F*.3),r.beginPath(),r.ellipse(ae,ne+F*.52,24,F*.3,0,0,Math.PI*2),r.fill(),r.beginPath(),r.ellipse(ae,ne+F*.25,27,13,0,0,Math.PI*2),r.fill(),r.fillRect(ae+18,ne+F*.32,7,F*.34),r.beginPath(),r.arc(ae,ne+F*.14,15,0,Math.PI*2),r.fill(),r.strokeStyle=re(s.a,.18),r.lineWidth=1.5,r.beginPath(),r.arc(ae,ne+F*.14,15,Math.PI*1.1,Math.PI*1.6),r.stroke()}for(let G of[{x:l+56,y:h+78,w:76,h:106,title:"SALE",glyph:"\u6298",price:"\xA508"},{x:l+f-190,y:h+84,w:66,h:94,title:"NEW",glyph:"\u5149",price:"\xA512"}]){r.save(),r.fillStyle="rgba(2,5,11,0.45)",r.fillRect(G.x+4,G.y+5,G.w,G.h);let ae=r.createLinearGradient(G.x,G.y,G.x+G.w,G.y+G.h);ae.addColorStop(0,"#091728"),ae.addColorStop(1,"#0e2038"),r.fillStyle=ae,r.fillRect(G.x,G.y,G.w,G.h),r.strokeStyle=re(s.a,.7),r.lineWidth=2,r.strokeRect(G.x+.5,G.y+.5,G.w-1,G.h-1),de(r,G.title,G.x+G.w/2,G.y+16,{size:14,fill:s.a,align:"center",font:un,weight:700,spacing:2}),de(r,G.glyph,G.x+G.w/2,G.y+G.h*.5,{size:46,font:Ht,weight:700,fill:re("#ffffff",.82),align:"center",glow:s.b,glowBlur:8}),r.fillStyle=re(s.b,.75),r.fillRect(G.x+10,G.y+G.h-26,G.w-20,1.5),de(r,G.price,G.x+G.w/2,G.y+G.h-12,{size:14,fill:"#f2fcff",align:"center",spacing:2}),r.fillStyle="rgba(210,235,255,0.24)",r.fillRect(G.x+G.w*.2,G.y-4,G.w*.22,9),r.fillRect(G.x+G.w*.62,G.y-4,G.w*.22,9),r.restore()}r.save(),r.globalCompositeOperation="screen";for(let[G,ae,F,W]of[[l+f*.52,f*.035,s.a,.14],[l+f*.705,f*.02,s.b,.1],[l+f*.9,f*.03,s.d,.08]]){let ne=r.createLinearGradient(G,h,G,h+u);ne.addColorStop(0,re(F,W)),ne.addColorStop(.55,re(F,W*.35)),ne.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=ne,r.fillRect(G,h,ae,u)}r.restore(),r.save(),r.globalAlpha=.13,r.fillStyle="#ffffff",r.beginPath(),r.moveTo(l+f*.08,h),r.lineTo(l+f*.25,h),r.lineTo(l+f*.05,h+u),r.lineTo(l-40,h+u),r.closePath(),r.fill(),r.beginPath(),r.moveTo(l+f*.36,h),r.lineTo(l+f*.43,h),r.lineTo(l+f*.25,h+u),r.lineTo(l+f*.18,h+u),r.closePath(),r.fill(),r.restore(),r.save(),r.globalAlpha=.08,r.fillStyle="#ffffff",r.beginPath(),r.moveTo(l+f*.66,h),r.lineTo(l+f*.7,h),r.lineTo(l+f*.58,h+u),r.lineTo(l+f*.54,h+u),r.closePath(),r.fill(),r.restore(),r.save(),r.translate(l,h),bs(r,f,u,e,{streaks:16,drops:36,alpha:.16,color:"#d6f2ff",edge:.12}),r.restore();for(let G of[l,l+f]){let ae=r.createRadialGradient(G,h+u,0,G,h+u,f*.18);ae.addColorStop(0,"rgba(2,5,12,0.34)"),ae.addColorStop(1,"rgba(2,5,12,0)"),r.fillStyle=ae,r.fillRect(l,h+u-u*.4,f,u*.4)}r.fillStyle="rgba(2,5,12,0.14)",r.fillRect(l,h+u-8,f,8),r.restore(),r.strokeStyle="#0c1426",r.lineWidth=16,r.strokeRect(l,h,f,u),r.strokeStyle=re(s.a,.55),r.lineWidth=2,r.strokeRect(l-7,h-7,f+14,u+14),r.save(),r.strokeStyle="rgba(190,225,255,0.22)",r.lineWidth=2,r.beginPath(),r.moveTo(l+f+8,h-8),r.lineTo(l-8,h-8),r.lineTo(l-8,h+u+8),r.stroke(),r.strokeStyle="rgba(0,0,0,0.45)",r.beginPath(),r.moveTo(l-8,h+u+8),r.lineTo(l+f+8,h+u+8),r.lineTo(l+f+8,h-8),r.stroke(),r.restore();for(let G of[l+34,l+f*.5,l+f-34])St(r,G,h-2,2.4,"rgba(170,208,240,0.55)");for(let G of[h+u*.33,h+u*.66])St(r,l-2,G,2.2,"rgba(170,208,240,0.5)"),St(r,l+f+2,G,2.2,"rgba(170,208,240,0.5)");let g=r.createLinearGradient(0,0,t,0);g.addColorStop(0,"#040813"),g.addColorStop(.55,"#08142c"),g.addColorStop(1,re(s.c,.35)),r.fillStyle=g,r.fillRect(0,0,t,92),ei(r,t,92,{vertical:[.34,.67],dark:"rgba(0,0,0,0.24)",light:"rgba(255,255,255,0.05)"});let x=r.createLinearGradient(0,0,0,92);x.addColorStop(0,"rgba(255,255,255,0.06)"),x.addColorStop(.35,"rgba(255,255,255,0)"),x.addColorStop(1,"rgba(0,0,0,0.2)"),r.fillStyle=x,r.fillRect(0,0,t,92),de(r,a,38,47,{size:46,font:Ht,weight:700,fill:"#f4fcff",spacing:3,glow:s.a,glowBlur:16}),de(r,c,t-38,33,{size:23,font:un,weight:700,fill:s.a,align:"right",spacing:3.4}),de(r,"OPEN \xB7 24H",t-38,65,{size:16,fill:re("#f0fbff",.7),align:"right",spacing:2.6}),r.fillStyle=s.b,r.fillRect(0,90,t,3),r.fillStyle=re("#ffffff",.25),r.fillRect(0,90,t,1),r.fillStyle="rgba(0,0,0,0.35)",r.fillRect(0,93,t,1.5),de(r,"EST. 2088 \xB7 SECTOR 08 \xB7 NIGHT SHIFT",t*.5,14,{size:9.5,fill:"rgba(220,242,255,0.42)",align:"center",spacing:2});for(let[G,ae]of[[20,16],[t-20,16],[20,76],[t-20,76]])St(r,G,ae,3,"rgba(170,208,240,0.6)");r.save(),r.shadowColor=s.a,r.shadowBlur=10,r.fillStyle=s.a,r.beginPath(),r.arc(t-34,14,2.4,0,Math.PI*2),r.fill(),r.restore();let _=t*.61,v=116,P=h+34,S=u-34;r.save(),r.fillStyle="rgba(2,5,12,0.74)",r.fillRect(_,P,v,S),r.strokeStyle="#0b1322",r.lineWidth=7,r.strokeRect(_+3.5,P+3.5,v-7,S-7),r.strokeStyle=re("#a9e6ff",.55),r.lineWidth=2.5,r.strokeRect(_+5,P+5,v-10,S-10);let A=_+14,T=P+14,z=v-28,b=u*.35,E=r.createLinearGradient(A,T,A+z,T+b);E.addColorStop(0,re(s.a,.55)),E.addColorStop(.55,re(s.b,.26)),E.addColorStop(1,"rgba(5,10,22,0.62)"),r.fillStyle=E,r.fillRect(A,T,z,b),r.save(),r.beginPath(),r.rect(A,T,z,b),r.clip(),r.globalAlpha=.18,r.fillStyle="#ffffff",r.beginPath(),r.moveTo(A+z*.12,T),r.lineTo(A+z*.34,T),r.lineTo(A-z*.2,T+b),r.lineTo(A-z*.42,T+b),r.closePath(),r.fill(),r.beginPath(),r.moveTo(A+z*.62,T),r.lineTo(A+z*.7,T),r.lineTo(A+z*.28,T+b),r.lineTo(A+z*.2,T+b),r.closePath(),r.fill(),r.restore(),de(r,"OPEN",A+z*.5,T+b*.5,{size:15,font:un,weight:700,fill:"rgba(255,255,255,0.62)",align:"center",spacing:3,glow:s.a,glowBlur:8});let O=P+S-48,U=r.createLinearGradient(0,O,0,O+28);U.addColorStop(0,"#23374e"),U.addColorStop(.45,"#0d1929"),U.addColorStop(1,"#050b15"),r.fillStyle=U,r.fillRect(_+12,O,v-24,28),r.strokeStyle="rgba(180,220,255,0.25)",r.lineWidth=1.2,r.strokeRect(_+12,O,v-24,28),r.fillStyle="rgba(0,0,0,0.45)",r.fillRect(_+18,O+10,v-36,1.4),r.fillRect(_+18,O+18,v-36,1.4),St(r,_+18,O+5,1.8,"rgba(170,208,240,0.5)"),St(r,_+v-18,O+5,1.8,"rgba(170,208,240,0.5)"),r.fillStyle="rgba(0,0,0,0.4)",r.fillRect(_+14,P+S-10,v-28,1.5),r.fillStyle="rgba(2,5,11,0.55)",r.fillRect(_+v*.78-2.5,h+u*.54-2.5,10,29),r.fillStyle="#f5fcff",r.fillRect(_+v*.78,h+u*.54,5,24),r.fillStyle="rgba(160,220,255,0.8)",r.fillRect(_+v*.78,h+u*.54,1.5,24),de(r,"PUSH",_+20,P+S*.56,{size:10,fill:"rgba(200,235,255,0.55)",spacing:2}),de(r,"D-07",_+v-18,P+22,{size:9,fill:"rgba(200,235,255,0.45)",align:"right",spacing:1.6}),r.restore(),r.fillStyle="#040915",r.fillRect(0,h+u,t,n-h-u),r.fillStyle="rgba(120,170,230,0.05)",r.fillRect(0,h+u,t,1);for(let G=0;G<14;G++)r.fillStyle=`rgba(2,5,10,${e.range(.08,.24)})`,r.fillRect(e.range(0,t),h+u+2,e.range(1,2.4),e.range(18,55));let B=h+u,C=14,D=r.createLinearGradient(0,B,0,B+C);D.addColorStop(0,"#1b2c43"),D.addColorStop(.45,"#0c1626"),D.addColorStop(1,"#040a13"),r.fillStyle=D,r.fillRect(l-8,B,f+16,C),r.fillStyle="rgba(170,215,255,0.25)",r.fillRect(l-8,B,f+16,1.4),r.fillStyle="rgba(0,0,0,0.5)",r.fillRect(l-8,B+C,f+16,3),r.fillStyle="rgba(0,0,0,0.35)",r.fillRect(l-8,B+7,f+16,1);for(let G=l+24;G<l+f;G+=96)St(r,G,B+5.2,1.6,"rgba(170,208,240,0.5)");r.save();let N=_-12,H=B+C+4,Z=v+24,k=38;r.fillStyle="rgba(2,6,12,0.55)",ot(r,N,H,Z,k,5),r.fill(),r.strokeStyle=re(s.a,.18),r.lineWidth=1.4,ot(r,N,H,Z,k,5),r.stroke(),r.fillStyle="rgba(130,180,235,0.09)";for(let G=N+8;G<N+Z-6;G+=8)r.fillRect(G,H+4,2,k-8);r.restore(),r.save(),r.globalCompositeOperation="screen";let ce=r.createRadialGradient(N-40,H+18,2,N-40,H+18,58);return ce.addColorStop(0,re(s.a,.14)),ce.addColorStop(.6,re(s.b,.06)),ce.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=ce,r.beginPath(),r.ellipse(N-40,H+18,58,16,0,0,Math.PI*2),r.fill(),r.restore(),de(r,`NO.${String(i).padStart(2,"0")} \u2014 SECTOR 08`,38,n-28,{size:14,fill:re("#d4f2ff",.46),spacing:2.4}),de(r,"\u96E8\u591C\u7167\u5E38\u8425\u4E1A",t-38,n-28,{size:15,font:Ht,fill:re(s.a,.8),align:"right",spacing:4}),de(r,"EST. 2088 \xB7 OPEN ALL NIGHT \xB7 UNIT 08",38,n-12,{size:9.5,fill:re("#d4f2ff",.3),spacing:2}),de(r,"NIGHT DISTRICT / 24H",t-38,n-12,{size:9.5,fill:re("#d4f2ff",.3),align:"right",spacing:2}),{texture:An(o),name:a}}function Lh(i="rear"){let n=Rn(512,512),s=n.getContext("2d"),o=Wt(i==="rear"?81:47),r=s.createLinearGradient(0,0,512,512);r.addColorStop(0,"#07182c"),r.addColorStop(.58,"#0b2541"),r.addColorStop(1,"#07111f"),s.fillStyle=r,s.fillRect(0,0,512,512),s.save();for(let a=0;a<512;a+=18)s.fillStyle="rgba(0,0,0,0.12)",s.fillRect(a,0,2,512),s.fillStyle="rgba(160,210,255,0.06)",s.fillRect(a+2,0,1.2,512),s.fillStyle="rgba(255,255,255,0.025)",s.fillRect(a+8,0,4,512);s.restore(),ei(s,512,512,{vertical:[.25,.5,.75],horizontal:[.24,.9],dark:"rgba(0,0,0,0.2)",light:"rgba(255,255,255,0.05)"});for(let a=0;a<16;a++)s.fillStyle=`rgba(255,255,255,${o.range(.015,.06)})`,s.fillRect(o.range(0,512),o.range(0,512),o.range(20,120),o.range(1,3));if(s.strokeStyle="rgba(4,10,20,0.95)",s.lineWidth=22,s.strokeRect(0,0,512,512),s.strokeStyle="rgba(120,215,255,0.36)",s.lineWidth=3,s.strokeRect(14,14,484,484),s.strokeStyle="rgba(190,230,255,0.22)",s.lineWidth=2,s.beginPath(),s.moveTo(15,497),s.lineTo(15,15),s.lineTo(497,15),s.stroke(),s.strokeStyle="rgba(0,0,0,0.42)",s.beginPath(),s.moveTo(497,15),s.lineTo(497,497),s.lineTo(15,497),s.stroke(),i==="rear"){s.fillStyle="#061725",s.fillRect(28,28,456,94),s.fillStyle="rgba(170,225,255,0.18)",s.fillRect(28,28,456,2),s.strokeStyle="rgba(120,215,255,0.22)",s.lineWidth=1.5,s.strokeRect(28.5,28.5,455,93),de(s,"\u9713\u8679\u901F\u8FD0",48,75,{size:56,weight:700,font:Ht,fill:"#f4fcff",spacing:3,glow:"#2fe7ff",glowBlur:10}),de(s,"N//01",466,68,{size:36,weight:700,font:un,fill:"#35e9ff",align:"right",spacing:2}),de(s,"NEON EXPRESS",466,102,{size:16,font:qi,fill:"#d9f6ff",align:"right",spacing:2.4}),s.save(),s.fillStyle="#15c8df",s.beginPath(),s.moveTo(28,300),s.lineTo(210,300),s.lineTo(150,440),s.lineTo(28,440),s.closePath(),s.fill(),s.save(),s.clip(),s.globalAlpha=.18,s.fillStyle="#02101c",s.beginPath(),s.moveTo(64,300),s.lineTo(110,300),s.lineTo(50,440),s.lineTo(4,440),s.closePath(),s.fill(),s.globalAlpha=.35,s.strokeStyle="#e8ffff",s.lineWidth=2,s.beginPath(),s.moveTo(30,302),s.lineTo(208,302),s.lineTo(149,438),s.stroke(),s.restore(),s.restore(),s.fillStyle="#ff3fc8",ot(s,238,168,228,112,8),s.fill(),s.fillStyle="rgba(255,255,255,0.22)",s.fillRect(243,171,218,2.4),s.strokeStyle="rgba(24,6,32,0.42)",s.lineWidth=2,ot(s,246,176,212,96,5),s.stroke();for(let[m,g]of[[251,181],[453,181],[251,267],[453,267]])St(s,m,g,2.2,"rgba(255,255,255,0.55)");de(s,"\u96E8\u591C\u4E13\u9001",352,205,{size:36,weight:700,font:Ht,fill:"#12051a",align:"center",spacing:3}),de(s,"RAIN OR SHINE",352,250,{size:18,weight:700,font:qi,fill:"#12051a",align:"center",spacing:2.4}),s.fillStyle="#030a14",s.fillRect(238,296,228,70),s.fillStyle="rgba(120,215,255,0.2)",s.fillRect(238,296,228,1.6),s.strokeStyle="rgba(120,215,255,0.25)",s.lineWidth=1.4,s.strokeRect(238.5,296.5,227,69),de(s,"24H / SECTOR 08",256,331,{size:20,fill:"#eaf9ff",spacing:2}),de(s,"TRACK 88-0824-01 \xB7 NODE 08",256,354,{size:10,fill:"rgba(200,235,255,0.45)",spacing:1.4}),s.fillStyle="#effbff",s.fillRect(238,384,228,56),s.fillStyle="#06101e",s.fillRect(248,388,190,2),s.fillRect(248,434,190,2);let a=248;for(;a<454;){let m=o.range(2,6);s.fillRect(a,392,m,40),a+=m+o.range(2,5)}de(s,"NR 0824 \xB7 08 \xB7 24 \xB7 01",352,451,{size:9,fill:"rgba(214,245,255,0.42)",align:"center",spacing:1.6}),s.save();let c=40,l=154,h=126,f=82;s.fillStyle="rgba(2,6,12,0.34)",s.fillRect(c+3,l+4,h,f);let u=s.createLinearGradient(c,l,c+h,l+f);u.addColorStop(0,"#e9f7ff"),u.addColorStop(1,"#b6d9ea"),s.fillStyle=u,s.fillRect(c,l,h,f),s.strokeStyle="rgba(6,16,30,0.5)",s.lineWidth=1.4,s.strokeRect(c+.5,l+.5,h-1,f-1),s.fillStyle="#06101e",s.fillRect(c+7,l+7,h-14,2.4),de(s,"NEON EXPRESS",c+7,l+21,{size:11,weight:700,fill:"#06101e",spacing:1.5}),de(s,"SECTOR 08 / RAIN",c+7,l+36,{size:8.5,fill:"rgba(6,16,30,0.78)",spacing:1.1}),de(s,"AWB 0824-08-01",c+7,l+50,{size:8.5,fill:"rgba(6,16,30,0.78)",spacing:1.1});for(let m=0;m<9;m++)for(let g=0;g<9;g++)o.chance(.48)&&s.fillRect(c+h-34+g*2.6,l+15+m*2.6,2.2,2.2);s.fillStyle="#06101e";let d=c+7;for(;d<c+h-54;){let m=o.range(1,2.8);s.fillRect(d,l+62,m,12),d+=m+o.range(1.4,3.2)}de(s,"24H",c+h-26,l+70,{size:11,weight:700,font:un,fill:"#06101e",align:"right",spacing:1.4}),s.fillStyle="rgba(210,235,255,0.32)",s.fillRect(c+h-40,l+9,12,4),s.restore(),s.save();let p=s.createLinearGradient(0,130,0,148);p.addColorStop(0,"rgba(226,238,222,0.2)"),p.addColorStop(.5,"rgba(255,255,255,0.32)"),p.addColorStop(1,"rgba(226,238,222,0.16)"),s.fillStyle=p,s.beginPath(),s.moveTo(30,131),s.lineTo(230,132),s.lineTo(228,147),s.lineTo(28,146),s.closePath(),s.fill(),s.strokeStyle="rgba(255,255,255,0.22)",s.lineWidth=1,s.beginPath(),s.moveTo(48,133),s.lineTo(52,146),s.moveTo(146,133),s.lineTo(150,146),s.stroke(),s.restore(),s.save();let y=s.createLinearGradient(238,0,466,0);y.addColorStop(0,"rgba(180,235,255,0.5)"),y.addColorStop(.33,"rgba(235,250,255,0.2)"),y.addColorStop(.66,"rgba(180,235,255,0.5)"),y.addColorStop(1,"rgba(235,250,255,0.2)"),s.fillStyle=y,s.fillRect(238,457,228,8),s.fillStyle="rgba(3,10,18,0.55)";for(let m=0;m<12;m++)s.beginPath(),s.moveTo(238+m*20,465),s.lineTo(248+m*20,457),s.lineTo(252+m*20,457),s.lineTo(242+m*20,465),s.closePath(),s.fill();s.restore(),de(s,"SCAN \xB7 DELIVER \xB7 DISAPPEAR",256,474,{size:13,fill:"rgba(214,245,255,0.56)",spacing:1.8})}else{s.fillStyle="#ff3fc8",s.fillRect(28,28,30,456),s.fillStyle="#2fe7ff",s.fillRect(454,28,30,456),s.fillStyle="rgba(255,255,255,0.28)",s.fillRect(28,28,30,2),s.fillRect(454,28,30,2),s.fillStyle="rgba(0,0,0,0.22)",s.fillRect(55,28,3,456),s.fillRect(481,28,3,456),de(s,"AWB 0824-08-01 \xB7 NIGHT RUN",108,50,{size:10,fill:"rgba(214,245,255,0.45)",spacing:1.6}),de(s,"N//01",426,50,{size:10,fill:"rgba(214,245,255,0.35)",align:"right",spacing:1.6}),de(s,"N//",108,172,{size:148,weight:800,font:un,fill:"#f5fcff",spacing:4,glow:"#2fe7ff",glowBlur:18}),de(s,"01",108,318,{size:148,weight:800,font:un,fill:"#35e9ff",spacing:4,glow:"#ff3fc8",glowBlur:16}),de(s,"NEON EXPRESS",108,414,{size:30,font:qi,fill:"#e8f9ff",spacing:3}),de(s,"KEEP THE CITY MOVING",108,456,{size:17,font:qi,fill:"rgba(215,244,255,0.6)",spacing:2}),_u(s,108,72,300,28,"#ffd35a","#06101d",16),s.save();let a=s.createLinearGradient(108,0,420,0);a.addColorStop(0,"rgba(180,235,255,0.5)"),a.addColorStop(.33,"rgba(235,250,255,0.24)"),a.addColorStop(.66,"rgba(180,235,255,0.5)"),a.addColorStop(1,"rgba(235,250,255,0.24)"),s.fillStyle=a,s.fillRect(108,472,312,8),s.fillStyle="rgba(3,10,18,0.55)";for(let l=0;l<16;l++)s.beginPath(),s.moveTo(108+l*20,480),s.lineTo(118+l*20,472),s.lineTo(122+l*20,472),s.lineTo(112+l*20,480),s.closePath(),s.fill();s.restore(),de(s,"AWB 0824-08-01 \xB7 24H \xB7 SECTOR 08",108,488,{size:9,fill:"rgba(214,245,255,0.4)",spacing:1.4}),s.save();let c=s.createLinearGradient(392,0,414,0);c.addColorStop(0,"rgba(226,238,222,0.14)"),c.addColorStop(.5,"rgba(255,255,255,0.26)"),c.addColorStop(1,"rgba(226,238,222,0.12)"),s.fillStyle=c,s.beginPath(),s.moveTo(394,148),s.lineTo(412,150),s.lineTo(410,356),s.lineTo(392,354),s.closePath(),s.fill(),s.strokeStyle="rgba(255,255,255,0.18)",s.lineWidth=1,s.beginPath(),s.moveTo(398,152),s.lineTo(399,354),s.moveTo(406,154),s.lineTo(405,354),s.stroke(),s.restore()}s.save();for(let[a,c,l,h]of[[15,15,1,1],[497,15,-1,1],[15,497,1,-1],[497,497,-1,-1]]){let f=s.createLinearGradient(a,c,a+l*44,c+h*44);f.addColorStop(0,"rgba(170,220,255,0.32)"),f.addColorStop(.5,"rgba(80,120,160,0.18)"),f.addColorStop(1,"rgba(20,40,64,0.46)"),s.strokeStyle=f,s.lineWidth=7,s.lineCap="square",s.beginPath(),s.moveTo(a+l*42,c),s.lineTo(a,c),s.lineTo(a,c+h*42),s.stroke(),s.strokeStyle="rgba(210,240,255,0.25)",s.lineWidth=1.4,s.beginPath(),s.moveTo(a+l*38,c+h*3.2),s.lineTo(a+l*3.2,c+h*3.2),s.lineTo(a+l*3.2,c+h*38),s.stroke(),St(s,a+l*24,c+h*9,2,"rgba(170,208,240,0.5)"),St(s,a+l*9,c+h*24,2,"rgba(170,208,240,0.5)")}s.restore();for(let[a,c]of[[24,24],[488,24],[24,488],[488,488]])s.fillStyle="#0a1422",s.beginPath(),s.arc(a,c,9,0,Math.PI*2),s.fill(),s.fillStyle="rgba(160,220,255,0.35)",s.beginPath(),s.arc(a-2,c-2,3,0,Math.PI*2),s.fill();for(let[a,c]of[[512/2,14],[512/2,498],[14,512/2],[498,512/2]])St(s,a,c,2.2,"rgba(170,208,240,0.5)");s.save();for(let a=0;a<26;a++){s.strokeStyle=o.chance(.55)?`rgba(210,235,255,${o.range(.035,.1)})`:`rgba(0,0,0,${o.range(.08,.22)})`,s.lineWidth=o.range(.6,1.5);let c=o.range(18,494),l=o.range(18,494);s.beginPath(),s.moveTo(c,l),s.lineTo(c+o.range(-28,28),l+o.range(-3,3)),s.stroke()}return s.restore(),bs(s,512,512,o,{streaks:12,drops:14,alpha:.11,color:"#cdeeff",edge:.25}),Kr(s,512,512,o,{count:40,alpha:.08}),An(n)}function Su(){let t=Rn(384,192),n=t.getContext("2d"),s=Wt(8204);n.fillStyle="#0a1324",n.fillRect(0,0,384,192),n.save();for(let o=0;o<46;o++)n.fillStyle=`rgba(180,220,255,${s.range(.012,.045)})`,n.fillRect(s.range(0,384),s.range(0,192),s.range(14,80),s.range(.6,1.6));for(let o=0;o<9;o++){let r=s.range(18,366),a=s.range(20,192*.7),c=s.range(14,52),l=n.createLinearGradient(0,a,0,a+c);l.addColorStop(0,"rgba(2,5,10,0.28)"),l.addColorStop(1,"rgba(2,5,10,0)"),n.fillStyle=l,n.fillRect(r,a,s.range(1,2.4),c)}n.restore(),n.strokeStyle="rgba(140,205,255,0.2)",n.lineWidth=1.5,ot(n,20,20,344,152,6),n.stroke(),n.fillStyle="rgba(110,200,255,0.05)",n.fillRect(22,78,340,1.2),n.fillRect(22,154,340,1.2),n.strokeStyle="#e8f7ff",n.lineWidth=8,n.strokeRect(9,9,366,174),n.save(),n.strokeStyle="rgba(255,255,255,0.35)",n.lineWidth=1.6,n.beginPath(),n.moveTo(13,179),n.lineTo(13,13),n.lineTo(371,13),n.stroke(),n.strokeStyle="rgba(0,0,0,0.35)",n.beginPath(),n.moveTo(371,13),n.lineTo(371,179),n.lineTo(13,179),n.stroke(),n.restore(),de(n,"\u65B0\u6E2F \xB7 2088",384/2,36,{size:26,font:Ht,weight:700,fill:"#effbff",align:"center",spacing:4}),de(n,"NR\xB70824",384/2,116,{size:96,font:un,weight:800,fill:"#f7fdff",align:"center",spacing:1}),de(n,"NEO RAIN DELIVERY",384/2,168,{size:18,font:qi,fill:"#6cecff",align:"center",spacing:2.8});for(let[o,r]of[[26,26],[358,26],[26,166],[358,166]])St(n,o,r,3.2,"rgba(190,225,255,0.6)");de(n,"SECTOR 08",40,32,{size:8,fill:"rgba(190,230,255,0.45)",spacing:1.2}),de(n,"NEO RAIN",344,32,{size:8,fill:"rgba(190,230,255,0.45)",align:"right",spacing:1.2}),Ih(n,384,192,{alpha:.055,bands:2,start:.08,gap:.46,span:.13,lean:.16}),bs(n,384,192,s,{streaks:8,drops:12,alpha:.12,color:"#d6f2ff",edge:.2}),Kr(n,384,192,s,{count:30,alpha:.08}),n.save();for(let o=0;o<12;o++){n.strokeStyle=`rgba(200,230,255,${s.range(.05,.14)})`,n.lineWidth=.8;let r=s.range(20,364),a=s.range(20,172);n.beginPath(),n.moveTo(r,a),n.lineTo(r+s.range(-24,24),a+s.range(-2,2)),n.stroke()}return n.restore(),An(t)}function Tu(i=1){let n=Wt(i*733+17),s=jn[i%jn.length],o=Rn(256,448),r=o.getContext("2d");r.fillStyle="#040a14",r.fillRect(0,0,256,448),r.save();for(let x=0;x<38;x++)r.fillStyle=`rgba(180,220,255,${n.range(.012,.045)})`,r.fillRect(n.range(0,256),n.range(0,448),n.range(8,42),n.range(.6,1.6));r.restore(),r.strokeStyle="rgba(150,220,255,0.35)",r.lineWidth=6,r.strokeRect(3,3,250,442);let a=r.createLinearGradient(0,0,256,0);a.addColorStop(0,s.c),a.addColorStop(.5,s.a),a.addColorStop(1,s.b),r.fillStyle=a,r.fillRect(14,14,228,58),r.fillStyle="rgba(255,255,255,0.22)",r.fillRect(14,14,228,2.4),r.fillStyle="rgba(3,10,20,0.28)",r.fillRect(14,68,228,4),r.strokeStyle="rgba(4,14,26,0.45)",r.lineWidth=1.6,r.strokeRect(14,14,228,58),r.save(),r.shadowColor=s.a,r.shadowBlur=12,r.fillStyle="rgba(255,255,255,0.5)",r.fillRect(18,22,1.8,42),r.fillRect(236,22,1.8,42),r.restore(),de(r,"COLD DRINKS",256/2,44,{size:25,weight:700,font:un,fill:s.ink,align:"center",spacing:2.4}),de(r,"AQUA\xB788 / CHILLED",256/2,23,{size:7.5,fill:re("#03101c",.7),align:"center",spacing:1.8}),St(r,22,22,1.8,"rgba(255,255,255,0.45)"),St(r,234,22,1.8,"rgba(255,255,255,0.45)"),St(r,22,64,1.8,"rgba(255,255,255,0.4)"),St(r,234,64,1.8,"rgba(255,255,255,0.4)"),r.save();for(let x of[26,180])for(let _=0;_<3;_++)r.fillStyle="rgba(2,6,12,0.58)",r.fillRect(x,75+_*4,50,2),r.fillStyle="rgba(160,210,250,0.16)",r.fillRect(x,77+_*4,50,.8);r.restore();let c=18,l=86,h=220,f=270,u=r.createLinearGradient(0,l,0,l+f);u.addColorStop(0,"#d9f8ff"),u.addColorStop(.5,"#7ccfee"),u.addColorStop(1,"#163a6a"),r.fillStyle=u,r.fillRect(c,l,h,f);for(let x=0;x<4;x++){let _=l+8+x*(f/4),v=f/4-10;r.fillStyle="rgba(3,8,18,0.55)",r.fillRect(c,_+v,h,5);for(let P=c+6;P<c+h-14;P+=n.range(18,26)){let S=n.range(11,17),A=n.range(v*.42,v*.92),T=_+v-A;r.fillStyle=n.pick([s.a,s.b,s.c,"#ffffff","#ffcc54","#ff555f","#57ffc0"]),ot(r,P,T,S,A,3),r.fill(),r.fillStyle="rgba(255,255,255,0.72)",r.fillRect(P+2,T+A*.2,S-4,Math.max(2,A*.12)),r.fillStyle="rgba(4,10,20,0.44)",r.fillRect(P+2,T+A*.58,S-4,A*.16),r.fillStyle="rgba(255,255,255,0.24)",r.fillRect(P+2,T+1.5,S-4,1.2)}r.fillStyle="rgba(170,220,255,0.18)",r.fillRect(c,_+v,h,1);for(let P=c+10;P<c+h-18;P+=n.range(34,58))r.fillStyle="rgba(244,251,255,0.8)",r.fillRect(P,_+v+1.2,10,4),r.fillStyle="rgba(5,11,22,0.7)",r.fillRect(P+1.5,_+v+2.6,5.4,1);for(let P=1;P<4;P++){let S=c+P*(h/4);r.fillStyle="rgba(3,8,18,0.32)",r.fillRect(S,_,1.5,v+5),r.fillStyle="rgba(170,220,255,0.09)",r.fillRect(S+1.5,_,.8,v+5)}}r.save(),r.beginPath(),r.rect(c,l,h,f),r.clip();for(let x=0;x<34;x++){let _=n.range(c+6,c+h-6),v=n.range(l+6,l+f-10),P=n.range(1,2.7),S=r.createRadialGradient(_-P*.3,v-P*.35,0,_,v,P);if(S.addColorStop(0,"rgba(255,255,255,0.55)"),S.addColorStop(.45,"rgba(190,235,255,0.24)"),S.addColorStop(1,"rgba(190,235,255,0)"),r.fillStyle=S,r.beginPath(),r.arc(_,v,P,0,Math.PI*2),r.fill(),n.chance(.24)){let A=r.createLinearGradient(_,v,_,v+P*7);A.addColorStop(0,"rgba(210,245,255,0.22)"),A.addColorStop(1,"rgba(210,245,255,0)"),r.fillStyle=A,r.fillRect(_-.6,v,1.2,P*7)}}r.restore(),r.save(),r.globalAlpha=.26,r.fillStyle="#ffffff",r.beginPath(),r.moveTo(c+10,l),r.lineTo(c+50,l),r.lineTo(c+10,l+f),r.lineTo(c-16,l+f),r.closePath(),r.fill(),r.beginPath(),r.moveTo(c+80,l),r.lineTo(c+94,l),r.lineTo(c+54,l+f),r.lineTo(c+40,l+f),r.closePath(),r.fill(),r.restore(),r.strokeStyle="#091423",r.lineWidth=8,r.strokeRect(c,l,h,f),r.save(),r.globalCompositeOperation="screen",r.fillStyle="rgba(255,255,255,0.16)",r.fillRect(c+h*.72,l+6,2.4,f-12),r.fillStyle="rgba(255,255,255,0.08)",r.fillRect(c+h*.18,l+6,1.2,f-12),r.restore(),r.strokeStyle="rgba(170,220,255,0.22)",r.lineWidth=1.4,r.strokeRect(c+5,l+5,h-10,f-10),r.fillStyle="rgba(210,245,255,0.16)",r.fillRect(c+6,l+f-6,h-12,1);let d=18,p=368,y=220,m=58,g=r.createLinearGradient(0,p,0,p+m);g.addColorStop(0,"#0a1627"),g.addColorStop(.5,"#07111f"),g.addColorStop(1,"#030912"),r.fillStyle=g,r.fillRect(d,p,y,m),r.strokeStyle="rgba(150,220,255,0.18)",r.lineWidth=1.4,r.strokeRect(d+.5,p+.5,y-1,m-1),r.fillStyle=re(s.a,.5),r.fillRect(d+2,p+2,y-4,1.4),r.fillStyle=s.a,ot(r,30,380,48,30,4),r.fill(),r.fillStyle="rgba(255,255,255,0.2)",ot(r,32,382,44,4,2),r.fill(),r.fillStyle="rgba(3,10,20,0.35)",r.fillRect(34,390,40,1),r.fillRect(34,394,28,1),r.fillStyle="rgba(255,255,255,0.55)";for(let x=0;x<3;x++)r.fillRect(36+x*10,399,6,4);r.strokeStyle="rgba(255,255,255,0.3)",r.lineWidth=1,ot(r,30.5,380.5,47,29,4),r.stroke(),r.fillStyle=s.b,ot(r,88,380,26,30,4),r.fill(),r.fillStyle="rgba(2,6,12,0.8)",r.fillRect(97,384,8,22),r.fillStyle="rgba(255,255,255,0.25)",r.fillRect(98,385,1.5,20),r.fillStyle="#02060d",ot(r,118,376,34,16,3),r.fill(),r.fillStyle="rgba(190,240,255,0.7)",r.fillRect(122,386,26,2),r.fillStyle="rgba(120,255,190,0.8)",r.beginPath(),r.arc(147,380,1.5,0,Math.PI*2),r.fill(),r.strokeStyle="rgba(160,220,255,0.32)",r.lineWidth=1,ot(r,118.5,376.5,33,15,3),r.stroke(),r.fillStyle="#02060d",r.fillRect(158,376,12,16),r.strokeStyle="rgba(160,220,255,0.3)",r.strokeRect(158.5,376.5,11,15),r.fillStyle="rgba(2,5,10,0.9)",r.fillRect(162.5,378.5,3,7),r.fillStyle="rgba(190,230,255,0.35)",r.fillRect(163.5,378.5,1,7);for(let x=0;x<4;x++){let _=121+x*13;r.fillStyle=x===0?s.a:x===3?s.b:"rgba(40,62,90,0.9)",ot(r,_,401,9,10,2),r.fill(),r.fillStyle="rgba(255,255,255,0.25)",r.fillRect(_+1,402,7,1.5),r.strokeStyle="rgba(160,210,255,0.25)",r.lineWidth=.8,ot(r,_+.4,401.4,8.2,9.2,2),r.stroke()}de(r,"CARD \xB7 COIN \xB7 SELECT",143,420,{size:6.4,fill:"rgba(200,235,255,0.55)",align:"center",spacing:1}),de(r,"24H",226,397,{size:28,weight:700,font:un,fill:"#f7fdff",align:"right",spacing:2}),St(r,23,373,1.7,"rgba(170,208,240,0.45)"),St(r,233,373,1.7,"rgba(170,208,240,0.45)"),de(r,"\u96E8\u591C\u8865\u7ED9\u7AD9",256/2,434,{size:14,font:Ht,fill:"rgba(218,246,255,0.65)",align:"center",spacing:3}),vu(r,7,7,242,434,7,{light:"rgba(180,225,255,0.28)",dark:"rgba(0,0,0,0.4)",lineWidth:2});for(let[x,_]of[[11,11],[245,11],[11,437],[245,437]])St(r,x,_,2.2,"rgba(170,208,240,0.55)");r.save();for(let x=0;x<10;x++){r.strokeStyle=`rgba(190,225,255,${n.range(.05,.14)})`,r.lineWidth=1,r.beginPath();let _=n.range(10,246),v=448-n.range(8,36);r.moveTo(_,v),r.lineTo(_+n.range(4,20),v+n.range(-2,2)),r.stroke()}return r.restore(),An(o)}function wu(){let t=Wt(8824),n=Rn(1024,300),s=n.getContext("2d");s.clearRect(0,0,1024,300),ot(s,10,10,1004,280,20),s.fillStyle="#05142a",s.fill(),ei(s,1024,300,{vertical:[.25,.5,.75],dark:"rgba(0,0,0,0.2)",light:"rgba(255,255,255,0.045)",inset:24}),s.strokeStyle="#3fe4ff",s.lineWidth=8,s.shadowColor="#3fe4ff",s.shadowBlur=18,ot(s,10,10,1004,280,20),s.stroke(),s.shadowBlur=0,s.strokeStyle="rgba(120,231,255,0.35)",s.lineWidth=2,ot(s,26,26,972,248,13),s.stroke(),s.strokeStyle="rgba(190,235,255,0.18)",s.lineWidth=1.4,ot(s,30,30,964,240,11),s.stroke(),s.save(),s.strokeStyle="rgba(120,231,255,0.28)",s.lineWidth=2,s.setLineDash([7,11]),s.beginPath(),s.moveTo(72,210),s.lineTo(790,210),s.stroke(),s.setLineDash([]);for(let[o,r]of[[150,"N1"],[312,"N2"],[474,"N3"],[636,"N4"],[772,"08"]])s.fillStyle="#05142a",s.beginPath(),s.arc(o,210,6.5,0,Math.PI*2),s.fill(),s.strokeStyle="rgba(120,231,255,0.75)",s.lineWidth=2,s.beginPath(),s.arc(o,210,6.5,0,Math.PI*2),s.stroke(),s.fillStyle="rgba(191,238,255,0.55)",s.beginPath(),s.arc(o,210,2.2,0,Math.PI*2),s.fill(),de(s,r,o,193,{size:10,fill:"rgba(191,238,255,0.55)",align:"center",spacing:1.4});s.restore(),de(s,"ROUTE 08 \xB7 NEW HARBOR / CENTRAL",1024*.5,46,{size:12,fill:"rgba(191,238,255,0.5)",align:"center",spacing:2}),de(s,"GRID 19-24",954,46,{size:11,fill:"rgba(191,238,255,0.38)",align:"right",spacing:1.6}),de(s,"\u65B0\u6E2F",72,106,{size:82,font:Ht,weight:700,fill:"#f4fcff",spacing:6}),de(s,"NEW HARBOR",300,82,{size:44,font:un,weight:700,fill:"#77edff",spacing:4}),de(s,"SECTOR 08  \u2191  CENTRAL",302,132,{size:28,font:qi,fill:"#e6f8ff",spacing:2.4}),s.strokeStyle="#f2fcff",s.fillStyle="#f2fcff",s.lineWidth=18,s.lineCap="round",s.lineJoin="round",s.beginPath(),s.moveTo(840,138),s.lineTo(940,138),s.stroke(),s.beginPath(),s.moveTo(900,88),s.lineTo(948,138),s.lineTo(900,188),s.closePath(),s.fill(),s.beginPath(),s.moveTo(856,138),s.lineTo(818,92),s.moveTo(856,138),s.lineTo(818,184),s.stroke(),s.fillStyle="#ffcf5a",s.fillRect(64,226,896,4),s.fillStyle="rgba(255,255,255,0.22)",s.fillRect(64,226,896,1),s.fillStyle="rgba(0,0,0,0.35)",s.fillRect(64,230,896,1.2),de(s,"RAIN CITY EXPRESSWAY  /  KEEP CLEAR  /  24H",70,258,{size:20,fill:"#bfeeff",spacing:3}),de(s,"\u96E8\u591C\u8DEF\u6ED1 \xB7 \u6162\u884C",954,258,{size:20,font:Ht,fill:"#ffd77c",align:"right",spacing:4});for(let[o,r]of[[34,34],[990,34],[34,266],[990,266],[1024*.5,34],[34,300*.5],[990,300*.5]])St(s,o,r,3,"rgba(170,215,250,0.65)");return Ih(s,1024,300,{alpha:.05,bands:2,start:.07,gap:.45,span:.1,lean:.06}),bs(s,1024,300,t,{streaks:14,drops:18,alpha:.14,color:"#bfe8ff",edge:.2}),Kr(s,1024,300,t,{count:64,alpha:.08}),An(n)}function hr(i="HOLO-WHALE // 00",e="PROJECTION STABLE"){let s=Rn(512,176),o=s.getContext("2d");o.clearRect(0,0,512,176),o.strokeStyle="rgba(90,235,255,0.55)",o.lineWidth=2,o.beginPath(),o.moveTo(10,20),o.lineTo(170,20),o.lineTo(186,36),o.lineTo(186,140),o.lineTo(170,156),o.lineTo(10,156),o.stroke(),o.strokeStyle="rgba(90,235,255,0.26)",o.lineWidth=1.2,o.beginPath(),o.moveTo(17,28),o.lineTo(162,28),o.lineTo(178,44),o.lineTo(178,132),o.lineTo(162,148),o.lineTo(17,148),o.stroke(),o.save(),o.strokeStyle="rgba(90,235,255,0.28)",o.lineWidth=1.4,o.setLineDash([7,10]),o.beginPath(),o.moveTo(198,20),o.lineTo(498,20),o.moveTo(198,156),o.lineTo(498,156),o.stroke(),o.setLineDash([]),o.strokeStyle="rgba(90,235,255,0.55)",o.lineWidth=2,o.beginPath(),o.moveTo(484,20),o.lineTo(500,20),o.lineTo(500,36),o.stroke(),o.beginPath(),o.moveTo(484,156),o.lineTo(500,156),o.lineTo(500,140),o.stroke(),o.restore(),o.save();for(let a=28;a<150;a+=6)o.globalAlpha=.055,o.fillStyle="#59ebff",o.fillRect(200,a,298,1);o.globalAlpha=1;let r=o.createLinearGradient(0,48,0,72);r.addColorStop(0,"rgba(90,235,255,0)"),r.addColorStop(.5,"rgba(90,235,255,0.1)"),r.addColorStop(1,"rgba(90,235,255,0)"),o.fillStyle=r,o.fillRect(200,48,298,24),o.restore(),de(o,"SYS.08",202,34,{size:9,fill:"rgba(180,245,255,0.5)",spacing:1.4}),de(o,"LINK 98.2%",498,38,{size:10,fill:"rgba(180,245,255,0.62)",align:"right",spacing:1.4}),de(o,"SYNC 0.04",498,54,{size:9,fill:"rgba(90,235,255,0.55)",align:"right",spacing:1.4}),de(o,"SIG 88.4",220,104,{size:10,fill:"rgba(180,245,255,0.6)",spacing:1.4}),de(o,"CH 08",463,104,{size:10,fill:"rgba(90,235,255,0.55)",align:"right",spacing:1.4}),o.save(),o.strokeStyle="rgba(90,235,255,0.4)",o.lineWidth=1.4,o.beginPath(),o.arc(474,80,10,0,Math.PI*2),o.stroke(),o.beginPath(),o.moveTo(474,63),o.lineTo(474,97),o.moveTo(457,80),o.lineTo(491,80),o.stroke(),o.fillStyle="rgba(180,245,255,0.7)",o.fillRect(472.5,78.5,3,3),o.restore(),de(o,i,28,66,{size:24,fill:"#bff8ff",spacing:2,glow:"#42e8ff",glowBlur:10}),de(o,e,28,108,{size:15,fill:"rgba(180,245,255,0.8)",spacing:1.8}),de(o,"\u96E8\u591C 08",28,138,{size:15,font:Ht,fill:"#59eaff",spacing:3}),o.fillStyle="rgba(90,235,255,0.8)";for(let a=0;a<14;a++)o.fillRect(220+a*18,120,9,8+a%4*4);o.fillStyle="rgba(90,235,255,0.35)";for(let a=0;a<14;a++)o.fillRect(220+a*18,144,9,1.2);o.fillStyle="rgba(90,235,255,0.16)",o.fillRect(220,112,243,1),o.fillStyle="rgba(90,235,255,0.3)";for(let a=44;a<=140;a+=16)o.fillRect(20,a,4,1.2);return An(s)}var Ch,un,Ht,qi,jn,gu,c_,yu,cu,hu,fu,Jr=zt(()=>{Vt();Yi();Ch=8;un='"Bahnschrift SemiCondensed", "Bahnschrift", "Arial Narrow", "Segoe UI", sans-serif',Ht='"Microsoft YaHei", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif',qi='"Cascadia Code", "Consolas", "SFMono-Regular", monospace',jn=[{a:"#2fe7ff",b:"#ff3fc8",c:"#6c5cff",d:"#ffe36a",ink:"#041023"},{a:"#ff3fc8",b:"#ffb24a",c:"#7650ff",d:"#72f4ff",ink:"#16061a"},{a:"#7a6cff",b:"#2fe7ff",c:"#ff43c8",d:"#f9fbff",ink:"#060b22"},{a:"#ffb24a",b:"#ff3d62",c:"#6d58ff",d:"#62e9ff",ink:"#180a08"},{a:"#4fffc2",b:"#2e8dff",c:"#8f65ff",d:"#ff62cc",ink:"#031216"},{a:"#ff6a36",b:"#ff3fc8",c:"#6d4dff",d:"#8ff2ff",ink:"#19070b"},{a:"#ffde5c",b:"#ff4d9f",c:"#664cff",d:"#70f0ff",ink:"#150f04"},{a:"#35f0ff",b:"#ff6bce",c:"#5060ff",d:"#fff4c2",ink:"#031124"}],gu=["\u9713\u8679","\u96E8\u591C","\u672A\u6765","\u591C\u57CE","\u6D6E\u5149","\u4E0D\u591C","\u65B0\u6E2F","\u5E7B\u5883","\u96F6\u53F7\u533A","\u7535\u5B50\u68A6","\u96E8\u90FD","\u65E0\u7720"],c_=[["CYBER","NIGHTS"],["NEON","DISTRICT"],["AFTER","DARK"],["SYNTH","WAVE"],["NEW","TOKYO"],["ENDLESS","RAIN"],["DREAM","STATE"],["SIGNAL","LOST"]],yu=["\u96E8","\u591C","\u9713","\u68A6","\u7535","\u57CE","\u5149","\u672A","\u6765","\u96F6","\u5E7B","\u6E2F"],cu=["\u9713\u8679\u4FBF\u5229\u5E97","\u6DF1\u591C\u62C9\u9762","\u672A\u6765\u7535\u5B50","\u591C\u884C\u5531\u7247","24H \u836F\u5C40","\u96F6\u53F7\u9152\u5427","\u96E8\u90FD\u4E66\u5E97","\u5E7B\u5149\u5F71\u50CF","\u65B0\u6E2F\u8336\u5BA4","\u6781\u5149\u7F51\u5496"],hu=["NEON MART","MIDNIGHT RAMEN","FUTURE TECH","NIGHT RECORDS","24H PHARMACY","ZERO BAR","RAIN BOOKS","HALO CINEMA","HARBOR TEA","AURORA NET"];fu=[{bg:"#050a14",frame:"#0b1426",off:"#091322",lit:["#a9e8ff","#7cd8ff","#e9f8ff","#3389b8","#637fd0"],p:.3},{bg:"#060912",frame:"#111629",off:"#0b101e",lit:["#ffe2a8","#ffc478","#fff6df","#ff9b52","#7dbaff"],p:.28},{bg:"#070813",frame:"#16112a",off:"#0d0c1b",lit:["#ff86dc","#ffb1ee","#cf9cff","#8d70ff","#72e5ff"],p:.27},{bg:"#050b15",frame:"#0d1b2d",off:"#081322",lit:["#60f0ff","#a9f8ff","#3ac9ff","#d6fbff","#ff86df"],p:.34},{bg:"#060813",frame:"#10182a",off:"#0c1120",lit:["#f9fbff","#b5d9ff","#ffd28a","#ff6acb","#50e4ff","#9a7bff"],p:.4},{bg:"#04080f",frame:"#0a1220",off:"#070e19",lit:["#6bdfff","#2c7cff","#c5f2ff","#ff6fd0"],p:.18},{bg:"#050912",frame:"#101a2c",off:"#0a1422",lit:["#cdf3ff","#76d5ff","#f4fcff","#3f9ad6"],p:.46},{bg:"#070812",frame:"#150f27",off:"#0c0a18",lit:["#ff74d9","#ff4fc5","#e1a8ff","#9c7bff","#ffd2f3"],p:.33}]});function an(i,e=2.2){let t=`${i}:${e}`;return Dh.has(t)||Dh.set(t,gt(i,e)),Dh.get(t)}function Bh(i,e){let t=`${i}:${e}`;return Nh.has(t)||Nh.set(t,Mu(i,e)),Nh.get(t)}function y_(){if(!Ba.length){for(let i=0;i<Iu;i++){let e=xu(i),t=new At({map:e,emissiveMap:e,emissive:new Pe(16777215),emissiveIntensity:.86,color:new Pe(8096168),roughness:.52,metalness:.35,fog:!0});Ba.push(t)}Lu=ct(395796,{roughness:.58,metalness:.48}),ti=ct(659744,{roughness:.45,metalness:.55}),Hh=ct(725794,{roughness:.62,metalness:.28}),Qe=ct(857121,{roughness:.34,metalness:.82}),pe=ct(1713463,{roughness:.3,metalness:.88}),$i=ct(264209,{roughness:.6,metalness:.45}),Fa=gt(16722495,4.5),Du=ct(1976893,{roughness:.32,metalness:.86}),Qr=ct(1054501,{roughness:.36,metalness:.4,map:bu()}),Qr.map.anisotropy=8,Ct=ct(1055533,{roughness:.38,metalness:.66}),en=ct(462104,{roughness:.42,metalness:.72}),Ot=ct(264207,{roughness:.82,metalness:.22}),Nu=new At({color:11131135,roughness:.16,metalness:.08,transparent:!0,opacity:.24,depthWrite:!1,side:vt,fog:!0}),Oh=ct(663608,{roughness:.12,metalness:.6,emissive:666698,emissiveIntensity:.45}),Uu=ct(6968096,{roughness:.74,metalness:.16}),Hu=ct(726824,{roughness:.32,metalness:.65})}}function Tt(i,e,t=0,n=0,s=0){let o=new V(i,e);return o.position.set(t,n,s),o}function lt(i,e,t,n,s=0,o=0,r=0){return Tt(new Ie(i,e,t),n,s,o,r)}function ni(){let i=new Map,e=(s,o,r)=>{let a=s;if(a.index){let l=a.toNonIndexed();a.dispose(),a=l}r&&a.applyMatrix4(r);let c=i.get(o);c||(c=[],i.set(o,c)),c.push(a)},t=(s,o,r,a,c,l)=>new tt().compose(new w(s,o,r),new rn().setFromEuler(new Sn(a,c,l)),new w(1,1,1)),n=(s,o,r=0,a=0,c=0,l=0,h=0,f=0)=>{e(s,o,t(r,a,c,l,h,f))};return{add:n,addTransformed(s,o,r){e(s,o,r)},box(s,o,r,a,c=0,l=0,h=0,f=0,u=0,d=0){n(new Ie(o,r,a),s,c,l,h,f,u,d)},rounded(s,o,r,a,c,l=0,h=0,f=0,u=0,d=0,p=0,y=1){n(new Ce(o,r,a,y,c),s,l,h,f,u,d,p)},cylinder(s,o,r,a,c,l=0,h=0,f=0,u=0,d=0,p=0){n(new ke(o,r,a,c),s,l,h,f,u,d,p)},beam(s,o,r,a,c=a){let l=r[0]-o[0],h=r[1]-o[1],f=r[2]-o[2],u=Math.hypot(l,h,f);if(u<.001)return;let d=new rn().setFromUnitVectors(new w(1,0,0),new w(l/u,h/u,f/u)),p=new tt().compose(new w((o[0]+r[0])/2,(o[1]+r[1])/2,(o[2]+r[2])/2),d,new w(1,1,1));e(new Ie(u,c,a),s,p)},flush(s,o){for(let[r,a]of i){let c;if(a.length===1)c=a[0];else{c=fn(a,!1);for(let h of a)h.dispose()}if(!c)continue;let l=new V(c,r);l.name=o,s.add(l)}i.clear()}}}function Ru(i,e,t){let n=i.attributes.uv;for(let s=0;s<n.count;s++)n.setXY(s,n.getX(s)*e,n.getY(s)*t);n.needsUpdate=!0}function __(i,e,t,n,s=2.55,o=3.25,r=0){let a=Math.max(2,Math.round(e/s)),c=Math.max(2,Math.round(n/s)),l=Math.max(2,Math.round(t/o)),h=i.attributes.uv,f=[[c/16,l/16],[c/16,l/16],[1,1],[1,1],[a/16,l/16],[a/16,l/16]];for(let u=0;u<6;u++){let[d,p]=f[u];for(let y=0;y<4;y++){let m=u*4+y,g=h.getX(m)*d+r,x=h.getY(m)*p+(u===4||u===5?r*.37:0);h.setXY(m,g,x)}}h.needsUpdate=!0}function Xt(i,e){let{kind:t="target",seed:n=1,height:s=10,width:o,x:r=0,y:a=10,z:c=0,rotY:l=0,intensity:h=1.85,additive:f,backing:u=!0,frame:d=!1,flicker:p=.16,scan:y=.2,frameColor:m,opacity:g=1,renderOrder:x=0}=e,_=Bh(t,n),v=jn[(n+3)%jn.length],P=o??s*_.aspect,S=f??_.additive,A=vs(_.texture,{intensity:h,additive:S,opacity:g,flicker:p,scan:y,seed:n*3.77+1.13,renderOrder:x}),T=new nt;T.name=e.name??`sign-${t}-${n}`,T.position.set(r,a,c),T.rotation.y=l,i.add(T);let z=ni();if(!S&&u){let E=Tt(new Ce(P+.36,s+.36,.2,1,.055),$i,0,0,-.11);if(E.name="sign-backing",T.add(E),d){let O=lt(P+.2,.12,.34,$i,0,-s/2-.15,-.02);T.add(O)}}let b=Tt(new ft(P,s),A,0,0,.035);if(b.name="sign-face",b.renderOrder=x,T.add(b),d&&!S){let E=m??v.a,O=an(E,1.6),U=.11;T.add(lt(P+.44,U,.12,O,0,s/2+.16,.03)),T.add(lt(P+.44,U,.12,O,0,-s/2-.16,.03)),T.add(lt(U,s+.44,.12,O,-P/2-.16,0,.03)),T.add(lt(U,s+.44,.12,O,P/2+.16,0,.03))}if(S)for(let E of[-1,1])z.box(pe,.05,.14,.05,E*P*.28,s/2+.07,-.02),z.box(pe,.05,.14,.05,E*P*.28,-s/2-.07,-.02),z.box(pe,.08,.03,.05,E*(P/2+.02),s/2-.02,-.02),z.box(pe,.08,.03,.05,E*(P/2+.02),-s/2+.02,-.02);else{let O=u?-.015:-.035;z.box(en,P+.34,.13,.16,0,s/2+.085,O),z.box(en,P+.34,.13,.16,0,-s/2-.085,O),z.box(en,.13,s+.34,.16,-P/2-.085,0,O),z.box(en,.13,s+.34,.16,P/2+.085,0,O);for(let U of[-1,1])for(let B of[-1,1])z.cylinder(pe,.045,.045,.055,6,U*(P/2+.085),B*(s/2+.085),O+.08,Math.PI/2,0,0);if(u){z.rounded(en,P*.52,Math.max(.4,s*.42),.05,.02,0,0,-.235);for(let U of[-1,1])for(let B of[-1,1])z.cylinder(pe,.028,.028,.03,6,U*P*.22,B*s*.17,-.262,Math.PI/2,0,0);z.box(Qe,P*.62,.11,.28,0,s*.28,-.35),z.box(Qe,P*.62,.11,.28,0,-s*.28,-.35),z.box(Qe,.12,s*.52,.18,0,0,-.3),z.box(Ot,.24,.34,.12,P*.34,-s*.34,-.26),z.box(en,.04,Math.max(.4,s*.24),.04,P*.34,-s*.2,-.225)}}return z.flush(T,S?"sign-hanger":"sign-housing"),T}function v_(i,e,t=!0){let{w:n,d:s,h:o,roof:r="block"}=e,a=o+.34;if(r==="flat")return;let c=r==="spire"?n*.28:n*.38,l=r==="spire"?s*.28:s*.38,h=r==="spire"?2.6:3.2,f=Tt(new Ce(c,h,l,1,.09),Lu,0,a+h/2,0);i.add(f);let u=a+h;if(i.add(Tt(new Ce(c+.32,.16,l+.32,1,.045),ti,0,u+.08,0)),e.roofNeon!==!1){let p=an(e.neon||se.cyan,1.5);i.add(lt(c+.18,.1,.12,p,0,u-.2,l/2+.065))}let d=u+.16;if(r==="antenna"||r==="spire"){let p=e.mastHeight??(r==="spire"?12+e.seed%7*1.7:7+e.seed%5*1.6);i.add(Tt(new ke(.28,.34,.36,8),pe,0,d+.18,0)),i.add(Tt(new ke(.15,.22,.5,8),Qe,0,d+.6,0));let y=lt(.18,p,.18,Qe,0,d+p/2,0);if(i.add(y),r==="spire"){let g=Tt(new Si(.55,4.2,4,1),Qe,0,d+2.1,0);g.rotation.y=Math.PI/4,i.add(g)}d+=p,i.add(Tt(new ke(.12,.2,.3,8),pe,0,d-.1,0));let m=Tt(new at(.17,8,8),Fa,0,d+.1,0);if(i.add(m),t&&e.glowBeacon){let g=$t(16724807,3.2,.7);g.position.set(0,d+.1,0),i.add(g)}}}function x_(i,e,t={}){let{w:n,d:s,h:o}=e,r=t.main??e.neon??se.cyan,a=t.accent??e.accent??se.pink,c=ka(e),l=an(r,2),h=an(a,1.8);i.add(lt(.2,o*.82,.13,l,-n*.42,o*.5,s/2+.08)),i.add(lt(.2,o*.55,.13,h,n*.42,o*.36,s/2+.08)),i.add(lt(.13,o*.88,.2,l,c*(n/2+.07),o*.5,s*.38)),i.add(lt(n*.6,.13,.16,h,0,o-.65,s/2+.09))}function ka(i){return i.side??(i.x<0?1:-1)}function b_(i){return i.style==="far"?0:i.style==="back"?1:2}function Au(i,{face:e,side:t,w:n,d:s,u:o,y:r,scale:a=1}){let c=1*a,l=.72*a,h=.4*a,f=.02;if(e==="side"){let u=t*(n/2+h/2+f),d=t*(n/2+h+f);i.rounded(pe,h,l,c,.06*a,u,r,o),i.cylinder(Ot,.21*a,.21*a,.05,12,d,r+.06*a,o,0,0,Math.PI/2),i.cylinder(pe,.07*a,.07*a,.07,8,d,r+.06*a,o,0,0,Math.PI/2);for(let p=0;p<4;p++)i.box(Ot,.04,.028*a,c*.78,d,r-.17*a+p*.1*a,o);i.box(Qe,h+.14,.05,c*.86,t*(n/2+h/2+.05),r-l/2-.06,o),i.box(Qe,.07,.3,.07,t*(n/2+h*.78),r-l/2-.16,o-c*.32),i.box(Qe,.07,.3,.07,t*(n/2+h*.78),r-l/2-.16,o+c*.32)}else{let u=s/2+h/2+f,d=s/2+h+f;i.rounded(pe,c,l,h,.06*a,o,r,u),i.cylinder(Ot,.21*a,.21*a,.05,12,o,r+.06*a,d,Math.PI/2,0,0),i.cylinder(pe,.07*a,.07*a,.07,8,o,r+.06*a,d,Math.PI/2,0,0);for(let p=0;p<4;p++)i.box(Ot,c*.78,.028*a,.04,o,r-.17*a+p*.1*a,d);i.box(Qe,c*.86,.05,h+.14,o,r-l/2-.06,s/2+h/2+.05),i.box(Qe,.07,.3,.07,o-c*.32,r-l/2-.16,s/2+h*.78),i.box(Qe,.07,.3,.07,o+c*.32,r-l/2-.16,s/2+h*.78)}}function Cu(i,{face:e,side:t,w:n,d:s,u:o,y:r,scale:a=1}){let c=.95*a,l=1*a,h=.07*a;if(e==="side"){i.box(en,h,l,c,t*(n/2+h/2+.01),r,o);let f=t*(n/2+h+.02);for(let u=0;u<5;u++)i.box(Ot,.05*a,.09*a,c*.86,f,r-l*.32+u*l*.16,o)}else{i.box(en,c,l,h,o,r,s/2+h/2+.01);let f=s/2+h+.02;for(let u=0;u<5;u++)i.box(Ot,c*.86,.09*a,.05*a,o,r-l*.32+u*l*.16,f)}}function Uh(i,{face:e,side:t,w:n,d:s,u:o,yBottom:r,yTop:a}){let c=a-r;if(c<1.4)return;let l=.06;if(e==="side"){let h=t*(n/2+.06);i.cylinder(Qe,l,l,c,6,h,(r+a)/2,o);for(let f=r+1;f<a-.5;f+=4.2)i.box(pe,.16,.06,.17,t*(n/2+.035),f,o);i.box(Qe,.22,.16,.22,t*(n/2+.1),r+.06,o)}else{let h=s/2+.06;i.cylinder(Qe,l,l,c,6,o,(r+a)/2,h);for(let f=r+1;f<a-.5;f+=4.2)i.box(pe,.17,.06,.16,o,f,s/2+.035);i.box(Qe,.22,.16,.22,o,r+.06,s/2+.1)}}function M_(i,e,t,n){if(t<=0)return;let{w:s,d:o,h:r,seed:a=1}=e,c=e.cap===!1?r:r+.34,l=e.towerTier===!0,h=n.sign(),f=n.sign(),u=s/2-1.9,d=o/2-1.9,p={x:h*(l?u:s*.32),z:f*(l?d:o*.3)},y={x:-h*(l?u:s*.26),z:-f*(l?d:o*.25)},m={x:-h*(l?u:s*.3),z:f*(l?d:o*.28)},g=Math.min(1.7,Math.max(.95,s*.09)),x=Math.min(1.35,Math.max(.85,o*.085));i.rounded(pe,g,.8,x,.07,p.x,c+.4,p.z),i.cylinder(Ot,Math.min(g,x)*.28,Math.min(g,x)*.28,.06,12,p.x,c+.83,p.z),i.cylinder(pe,Math.min(g,x)*.11,Math.min(g,x)*.11,.08,8,p.x,c+.84,p.z);for(let _=0;_<2;_++)i.box(Ot,g*.72,.06,.04,p.x,c+.2+_*.14,p.z+f*(x/2+.026));if(i.rounded(Ct,g*.72,.62,x*.8,.055,y.x,c+.31,y.z),i.cylinder(Qe,.07,.09,1,6,m.x,c+.5,m.z),i.cylinder(pe,.13,.13,.07,8,m.x,c+1.04,m.z),t>=2){i.cylinder(Qe,.055,.075,.8,6,m.x+.36,c+.4,m.z-.3),i.cylinder(pe,.105,.105,.06,8,m.x+.36,c+.83,m.z-.3);let _=y.x+h*.45,v=y.z-f*.42,P=2+a%3*.35;if(i.box(pe,.07,P,.07,_,c+P/2,v),i.box(pe,.62,.045,.045,_,c+P*.82,v),i.box(pe,.045,.045,.44,_,c+P*.7,v),r>50){let S=h*(s/2-.85),A=-f*(o/2-.85);i.cylinder(pe,.055,.075,.8,6,S,c+.4,A),i.add(new at(.14,8,8),Fa,S,c+.86,A)}}}function E_(i,e){let t=b_(e),{w:n,d:s,h:o,seed:r=1,bay:a=2.55,floor:c=3.25,plinth:l=!0}=e,h=ka(e),f=e.hasShops===!0,u=Wt((r+5)*7919+17),d=ni(),p=e.cap===!1?o:o+.34,y=Math.max(2,Math.round(o/c)),m=o/y;if(l&&t>0?(d.rounded(ti,n+.72,.2,s+.72,.055,0,.1,0),d.rounded(ti,n+.64,.14,s+.64,.045,0,.72,0)):t>0&&(e.towerTier||e.style!=="far")&&d.rounded(Ct,n+.36,.24,s+.36,.06,0,.12,0),t>0){let A=l?.74:.28,T=o-.35,z=T-A;if(z>1)for(let b of[-1,1])for(let E of[-1,1])d.rounded(Ct,.34,z,.34,.055,b*(n/2-.04),(A+T)/2,E*(s/2-.04))}if(t===0){let A=o-.55;d.box(Ct,n+.24,.14,.14,0,A,s/2+.07),d.box(Ct,n+.24,.14,.14,0,A,-s/2-.07),d.box(Ct,.14,.14,s+.24,n/2+.07,A,0),d.box(Ct,.14,.14,s+.24,-n/2-.07,A,0)}else{let A=t===2?2:4;for(let T=A;T<y;T+=A){let z=m*T;z>o-1.2||(d.box(Ct,n+.12,.11,.12,0,z,s/2+.055),d.box(Ct,n+.12,.11,.12,0,z,-s/2-.055),d.box(Ct,.12,.11,s+.12,n/2+.055,z,0),d.box(Ct,.12,.11,s+.12,-n/2-.055,z,0))}d.rounded(Ct,n+.68,.2,s+.68,.05,0,o-.12,0)}let g=f?6.05:1.2,_=o-1.05-g;if(t>=1&&_>1.2){let A=t===2?1:2,T=Math.max(2,Math.round(s/a)),z=Math.max(2,Math.round(n/a));for(let b=A;b<T;b+=A){let E=-s/2+b*s/T;d.box(Ct,.1,_,.09,h*(n/2+.045),g+_/2,E)}for(let b=A;b<z;b+=A){let E=-n/2+b*n/z;d.box(Ct,.09,_,.1,E,g+_/2,s/2+.045)}}if(t>=1&&!e.towerTier&&o>10){let T=.92+u.range(-.05,.08),z=u.sign()*s*.3,b=u.sign()*n*.3;Au(d,{face:"side",side:h,w:n,d:s,u:z,y:6.45,scale:T}),Au(d,{face:"front",side:h,w:n,d:s,u:b,y:6.45,scale:T}),Cu(d,{face:"side",side:h,w:n,d:s,u:-z*.9,y:6.45,scale:.92}),t===2&&Cu(d,{face:"front",side:h,w:n,d:s,u:-b*.9,y:6.45,scale:.92});let E=l?.78:.3,O=o-.65;Uh(d,{face:"side",side:h,w:n,d:s,u:z>0?s/2-.9:-(s/2-.9),yBottom:E,yTop:O}),t===2&&(Uh(d,{face:"side",side:h,w:n,d:s,u:z>0?-(s/2-.9):s/2-.9,yBottom:E,yTop:O}),Uh(d,{face:"front",side:h,w:n,d:s,u:b>0?-(n/2-.9):n/2-.9,yBottom:E,yTop:O}))}let v=t===0?.3:.55,P=t===0?.16:.2,S=p+v/2;if(d.box(Ct,n+.44,v,P,0,S,s/2+.02),d.box(Ct,n+.44,v,P,0,S,-s/2-.02),d.box(Ct,P,v,s+.44,n/2+.02,S,0),d.box(Ct,P,v,s+.44,-n/2-.02,S,0),t>=1){let A=p+v+.03;d.box(pe,n+.52,.06,.28,0,A,s/2+.02),d.box(pe,n+.52,.06,.28,0,A,-s/2-.02),d.box(pe,.28,.06,s+.52,n/2+.02,A,0),d.box(pe,.28,.06,s+.52,-n/2-.02,A,0)}if(t>=2)for(let A of[-1,1])for(let T of[-1,1])d.rounded(pe,.34,.72,.34,.04,A*(n/2+.02),p+.36,T*(s/2+.02));M_(d,e,t,u),d.flush(i,"building-detail")}function S_(i,e){let{w:t,d:n,h:s}=e;if(s<14)return;let o=ka(e),r=6.2,a=s-.9;if(a-r<3)return;let c=[];i.traverse(v=>{if(!v.isGroup)return;let P=v.children.find(A=>A.name==="sign-face");if(!P||!P.geometry?.parameters)return;let S=P.geometry.parameters;c.push({x:v.position.x,y:v.position.y,z:v.position.z,rotY:v.rotation.y,halfW:(S.width??0)/2,halfH:(S.height??0)/2})});let l=.62,h=(v,P)=>c.some(S=>{if(Math.abs(S.rotY)>.5!==v||S.y+S.halfH<r||S.y-S.halfH>a)return!1;let T=v?S.z:S.x,z=S.halfW;return P+l>T-z-.15&&P-l<T+z+.15}),f=n/2-.62,u=t/2-.62,d=null,p=0;for(let v of[!0,!1]){let P=v?[f,-f]:[u,-u];for(let S of P)if(!h(v,S)){d=v?"side":"front",p=S;break}if(d)break}if(!d)return;let y=ni(),m=Wt((e.seed+31)*277+5),g=o*(t/2+.09),x=n/2+.09,_=.27;if(d==="side"){let v=g;y.box(pe,.06,a-r,.06,v,(r+a)/2,p-_),y.box(pe,.06,a-r,.06,v,(r+a)/2,p+_);for(let S=r+.32;S<a-.1;S+=.58)y.box(pe,.045,.045,_*2+.06,v,S,p);for(let S=r+2.4;S<a-1.2;S+=5.8)y.box(Qe,.28,.06,.08,o*(t/2+.05),S,p-_-.02),y.box(Qe,.28,.06,.08,o*(t/2+.05),S,p+_+.02);let P=[r+.02,a-2.2];for(let S of P)S<r||S>a-.4||(y.rounded(pe,1,.1,1.3,.035,o*(t/2+.5),S,p),y.box(pe,.05,.85,.05,o*(t/2+.95),S+.47,p-.58),y.box(pe,.05,.85,.05,o*(t/2+.95),S+.47,p+.58),y.box(pe,.05,.85,.05,o*(t/2+.06),S+.47,p-.58),y.box(pe,.05,.85,.05,o*(t/2+.06),S+.47,p+.58),y.box(pe,.05,.05,1.2,o*(t/2+.95),S+.9,p),y.box(pe,.95,.05,.05,o*(t/2+.5),S+.9,p-.58),y.box(pe,.95,.05,.05,o*(t/2+.5),S+.9,p+.58))}else{let v=x;y.box(pe,.06,a-r,.06,p-_,(r+a)/2,v),y.box(pe,.06,a-r,.06,p+_,(r+a)/2,v);for(let S=r+.32;S<a-.1;S+=.58)y.box(pe,_*2+.06,.045,.045,p,S,v);for(let S=r+2.4;S<a-1.2;S+=5.8)y.box(Qe,.08,.06,.28,p-_-.02,S,n/2+.05),y.box(Qe,.08,.06,.28,p+_+.02,S,n/2+.05);let P=[r+.02,a-2.2];for(let S of P)S<r||S>a-.4||(y.rounded(pe,1.3,.1,1,.035,p,S,n/2+.5),y.box(pe,.05,.85,.05,p-.58,S+.47,n/2+.95),y.box(pe,.05,.85,.05,p+.58,S+.47,n/2+.95),y.box(pe,.05,.85,.05,p-.58,S+.47,n/2+.06),y.box(pe,.05,.85,.05,p+.58,S+.47,n/2+.06),y.box(pe,1.2,.05,.05,p,S+.9,n/2+.95),y.box(pe,.05,.05,.95,p-.58,S+.9,n/2+.5),y.box(pe,.05,.05,.95,p+.58,S+.9,n/2+.5))}y.flush(i,"building-access")}function Fh(i,e){let{x:t,z:n,w:s,d:o,h:r,baseY:a=0,facade:c=0,bay:l=2.55,floor:h=3.25,uvOffset:f=0,neon:u=se.cyan,accent:d=se.pink,plinth:p=!0,cap:y=!0}=e,m=new nt;m.position.set(t,a,n),i.add(m),zh.push({minX:t-s/2-1.1,maxX:t+s/2+1.1,minZ:n-o/2-1.1,maxZ:n+o/2+1.1,top:a+r+8.5});let g=new Ie(s,r,o);__(g,s,r,o,l,h,f%1);let x=Ba[Math.abs(c)%Iu],_=Tt(g,x,0,r/2,0);if(_.name="building-body",m.add(_),y){let v=lt(s+.42,.34,o+.42,ti,0,r+.17,0);v.name="roof-cap",m.add(v)}if(p){let v=lt(s+.5,.72,o+.5,ti,0,.36,0);v.name="plinth",m.add(v)}return e.roof!=="flat"&&v_(m,{...e,neon:u,w:s,d:o,h:r}),e.trim!==!1&&a===0&&x_(m,{...e,neon:u,accent:d},e.trimColors),E_(m,{...e,neon:u,accent:d}),m}function T_(i,e,t){let n=e.x<0,s=n?e.w/2+.11:-e.w/2-.11,o=n?Math.PI/2:-Math.PI/2,r=n?1:-1,a=Math.min(5.2,(e.d-1.5)/4),c=a*2,h=(c+.55)/2,f=ni(),u=40/1024,d=1-40/1024,p=1-448/512,y=1-104/512,m=.61,g=.61+116/1024,x=.61+116*.78/1024,_=1-138/512,v=1-(104+344*.54+12)/512;for(let P=0;P<2;P++){let A=(P===0?-1:1)*h,T=t+P*3,z=Eu(T),b=jn[T%jn.length],E=new Dt({map:z.texture,color:new Pe(.95,.95,.95),toneMapped:!1,side:vt,fog:!0}),O=Tt(new ft(c,a),E,s,.18+a/2,A);O.name=`shopfront-${T}`,O.rotation.y=o,i.add(O);let U=.18+a+.16,B=lt(.98,.13,c+.1,Qe,s+r*.42,U,A);B.name="shop-awning",i.add(B);let C=an(P===0?b.a:b.b,1.8),D=lt(.08,.06,c*.9,C,s+r*.92,U-.1,A);D.name="shop-awning-light",i.add(D);let N=ye=>A+(n?-1:1)*(ye-.5)*c,H=ye=>.18+ye*a,Z=s+r*.045;f.rounded($i,.14,a+.22,c+.16,.04,s-r*.08,.18+a/2,A),f.box(en,.1,a+.06,.07,Z,.18+a/2,N(-.01)),f.box(en,.1,a+.06,.07,Z,.18+a/2,N(1.01)),f.box(Ct,.13,.1,c+.18,s+r*.05,.18+a+.04,A);let k=(y-p)*a,ce=(d-u)*c;for(let ye of[u,d])f.box(en,.1,k,.065,s+r*.055,H((p+y)/2),N(ye));f.box(en,.1,.075,ce,s+r*.055,H(y),A),f.box(Ct,.16,.1,ce+.26,s+r*.065,H(p),A),f.box(ti,.08,.1,c+.1,s+r*.035,.23,A),f.rounded(Ct,.5,.08,c+.24,.03,s+r*.27,.16,A);let G=N(m),ae=N(g),F=H(p),W=H(_),ne=(G+ae)/2,J=Math.abs(ae-G);for(let ye of[G,ae])f.box(en,.11,W-F,.075,s+r*.055,(F+W)/2,ye);f.box(en,.11,.08,J,s+r*.055,W,ne),f.box(Ct,.12,.06,J+.12,s+r*.07,F,ne);let Re=H(v),ie=N(x);f.rounded(pe,.075,.34,.05,.02,s+r*.075,Re,ie),f.box(pe,.06,.04,.05,s+r*.045,Re-.12,ie),f.box(pe,.06,.04,.05,s+r*.045,Re+.12,ie),f.box(Qe,.14,.22,c*.92,s+r*.83,U-.11,A),f.box(pe,.05,.05,c+.12,s+r*.42,U+.07,A);for(let ye of[-.38,-.19,0,.19,.38])f.box(Qe,.9,.05,.06,s+r*.42,U-.095,A+ye*c);for(let ye of[-.42,.42]){let _e=A+ye*c;f.beam(Qe,[s+r*.03,U-.78,_e],[s+r*.85,U-.08,_e],.055,.055),f.box(pe,.12,.2,.15,s+r*.04,U-.8,_e)}if(P===0){let ye=Tt(new ft(5.2,c*2.15),new Dt({map:Xi(),color:new Pe(b.a),transparent:!0,opacity:.22,blending:sn,depthWrite:!1,toneMapped:!1,side:vt}),s+r*2.6,.186,0);ye.rotation.x=-Math.PI/2,ye.name="shop-light-pool",ye.layers.set(1),ye.userData.noBounds=!0,i.add(ye)}}f.box(Ct,.22,a+.28,.34,s-r*.015,.16+a/2,0),f.box(pe,.06,a+.2,.08,s+r*.1,.16+a/2,0),f.flush(i,"shop-detail")}function Le(i,e,t,n,s,o,r,a={}){return{kind:i,seed:e,height:t,x:n,y:s,z:o,rotY:r,...a}}function R_(i,e){let t=e.seed,n=e.x<0?e.w/2+.14:-e.w/2-.14,s=e.x<0?Math.PI/2:-Math.PI/2,o=e.d/2+.14,r=a=>Xt(i,a);switch(T_(i,e,t*10+1),e.id){case"L0":{r(Le("target",t+21,9,n,27.2,2.4,s,{frame:!0,frameColor:se.cyan})),r(Le("vertical",t+22,13,n,14.2,-5.7,s)),r(Le("glyphTile",t+23,5.2,n,35.1,4.4,s)),r(Le("wide",t+24,3.6,-8,33.2,o+.25,0,{intensity:1.65})),r(Le("glyph",t+25,7.4,n,31.5,-6.25,s,{intensity:2,additive:!0}));break}case"L1":{r(Le("diamond",t+20,10.5,n,33.5,.5,s,{frame:!0,frameColor:se.pink})),r(Le("wide",t+22,4.6,n,24.2,-2.2,s)),r(Le("glyphVertical",t+24,12,n,14.2,7,s,{additive:!0,intensity:2})),r(Le("wide",t+26,4,2,38.5,o+.1,0));break}case"L2":{r(Le("target",t+20,14,n,47.5,2,s,{frame:!0,frameColor:se.cyan})),r(Le("vertical",t+22,20,n,25.5,-.8,s)),r(Le("glyphTile",t+24,7.8,n,60.5,3.4,s)),r(Le("wide",t+26,5.2,1,53.5,o+.12,0,{intensity:1.8})),r(Le("glyph",t+27,9,7.5,33.5,o+.4,0,{additive:!0}));break}case"L3":{r(Le("diamond",t+20,12.5,n,33.5,.5,s,{frame:!0,frameColor:se.cyan})),r(Le("wide",t+22,4.7,n,22.4,-2,s)),r(Le("glyphTile",t+24,6,n,44,2.4,s)),r(Le("wide",t+26,4.2,-5,40.5,o+.1,0));break}case"L4":{r(Le("verticalNeon",t+20,22,n,54,0,s,{additive:!0,intensity:2.1})),r(Le("target",t+22,12,n,29,0,s,{frame:!0})),r(Le("wide",t+24,5.4,1,70,o+.12,0)),r(Le("glyphTile",t+26,7,8,50,o+.16,0));break}case"L5":{r(Le("target",t+20,10.5,n,39,-7,s)),r(Le("vertical",t+22,16,n,21,0,s)),r(Le("glyphVertical",t+24,13,n,44,6.3,s,{additive:!0})),r(Le("wide",t+26,4.2,-2,51.5,o+.1,0));break}case"L6":{r(Le("diamond",t+20,10.5,n,51,0,s)),r(Le("verticalNeon",t+22,17,n,31,0,s,{additive:!0})),r(Le("wide",t+24,5,0,63,o+.12,0));break}case"R0":{r(Le("vertical",t+21,17,n,26.8,.4,s,{frame:!0,frameColor:se.pink})),r(Le("glyphTile",t+23,5.5,n,38.4,-2.6,s)),r(Le("wide",t+25,4.2,n,15.1,1.2,s,{intensity:1.75})),r(Le("target",t+27,8.8,-1.5,30.5,o+.12,0));break}case"R1":{r(Le("target",t+20,13,n,35.5,.5,s,{frame:!0,frameColor:se.cyan})),r(Le("vertical",t+22,16,n,15.6,-.5,s)),r(Le("glyphTile",t+24,6.2,n,45.2,1.2,s)),r(Le("stripes",t+26,8.5,2.5,36.5,o+.12,0));break}case"R2":{r(Le("verticalNeon",t+20,25,n,46,-.5,s,{additive:!0,intensity:2.15})),r(Le("target",t+22,13,n,21,.5,s,{frame:!0,frameColor:se.pink})),r(Le("glyphTile",t+24,8.5,n,65.8,.8,s)),r(Le("glyph",t+26,10,5.5,63.2,o+.3,0,{additive:!0})),r(Le("vertical",t+28,19,8.5,48,o+.15,0));break}case"R3":{r(Le("wide",t+20,5.8,n,39.5,0,s,{frame:!0,frameColor:se.cyan})),r(Le("vertical",t+22,17,n,19,-6.6,s)),r(Le("target",t+24,9.5,n,49.2,.4,s)),r(Le("glyphVertical",t+26,13,n,21,6.5,s,{additive:!0})),r(Le("wide",t+28,4.6,0,51,o+.12,0));break}case"R4":{r(Le("vertical",t+20,25,n,53,0,s,{frame:!0,frameColor:se.violet})),r(Le("target",t+22,13,n,28,.5,s)),r(Le("glyphTile",t+24,8,n,73,2,s)),r(Le("wide",t+26,5.4,0,59,o+.12,0)),r(Le("glyph",t+28,12,0,34,o+.35,0,{additive:!0}));break}case"R5":{r(Le("verticalNeon",t+20,22,n,42,0,s,{additive:!0,intensity:2.05})),r(Le("stripes",t+22,11,n,22.5,0,s)),r(Le("target",t+24,10.5,n,59,0,s)),r(Le("wide",t+26,4.4,0,55,o+.12,0));break}case"R6":{r(Le("wide",t+20,5.5,n,48,0,s,{frame:!0,frameColor:se.pink})),r(Le("target",t+22,13,n,28,0,s)),r(Le("verticalNeon",t+24,19,n,62,0,s,{additive:!0})),r(Le("glyph",t+26,11,0,66,o+.3,0,{additive:!0}));break}default:break}}function A_(i,e){let t=Fh(i,{...e,hasShops:!0,uvOffset:e.seed%7*.11});return R_(t,e),S_(t,e),t}function Pu(i,{face:e,side:t,w:n,d:s,center:o,width:r,height:a,canopyY:c,neonMat:l}){let u=e==="front"?3:2;if(e==="front"){let d=s/2;i.rounded($i,r+.5,a+.35,.14,.04,o,.74+a/2,d+.05);for(let p=0;p<=u;p++){let y=o-r/2+r*p/u;i.box(pe,.14,a,.18,y,.74+a/2,d+.14)}for(let p=0;p<u;p++){let y=o-r/2+r*(p+.5)/u;i.box(Oh,r/u-.3,a-.35,.08,y,.74+(a-.35)/2+.06,d+.12),i.box(pe,.055,.55,.06,y+r/u*.28,.74+1.75,d+.17)}i.box(pe,r+.5,.2,.26,o,.74+a,d+.14),i.rounded(Ct,r+1.1,.18,.95,.05,o,c,d+.95/2-.02),i.box(l,r+.5,.055,.09,o,c-.11,d+.95-.08);for(let p of[-1,1])i.beam(pe,[o+p*(r/2+.35),c+.95,d+.02],[o+p*(r/2+.35),c+.1,d+.95*.82],.045,.045),i.box(l,.08,a*.6,.08,o+p*(r/2+.5),.74+a*.52,d+.08);i.rounded(ti,r+1.2,.58,.85,.04,o,.45,d+.4)}else{let d=t*n/2;i.rounded($i,.14,a+.35,r+.5,.04,d+t*.05,.74+a/2,o);for(let p=0;p<=u;p++){let y=o-r/2+r*p/u;i.box(pe,.18,a,.14,d+t*.14,.74+a/2,y)}for(let p=0;p<u;p++){let y=o-r/2+r*(p+.5)/u;i.box(Oh,.08,a-.35,r/u-.3,d+t*.12,.74+(a-.35)/2+.06,y),i.box(pe,.06,.55,.055,d+t*.17,.74+1.75,y+r/u*.28)}i.box(pe,.26,.2,r+.5,d+t*.14,.74+a,o),i.rounded(Ct,.95,.18,r+1.1,.05,d+t*(.95/2-.02),c,o),i.box(l,.09,.055,r+.5,d+t*(.95-.08),c-.11,o);for(let p of[-1,1])i.beam(pe,[d+t*.02,c+.95,o+p*(r/2+.35)],[d+t*.95*.82,c+.1,o+p*(r/2+.35)],.045,.045),i.box(l,.08,a*.6,.08,d+t*.08,.74+a*.52,o+p*(r/2+.5));i.rounded(ti,.85,.58,r+1.2,.04,d+t*.4,.45,o)}}function C_(i){let e=ni();Pu(e,{face:"front",side:1,w:34,d:26,center:0,width:9.2,height:5.15,canopyY:6.15,neonMat:an(se.cyan,2.2)}),Pu(e,{face:"side",side:-1,w:34,d:26,center:0,width:6.2,height:4.45,canopyY:5.55,neonMat:an(se.violet,2)}),e.flush(i,"tower-lobby")}function P_(i){let t=ni();t.rounded(pe,5.6,.12,6,.045,0,22.34+.06,0);for(let s of[-1,1])for(let o of[-1,1])t.box(pe,.06,.9,.06,s*2.7,22.34+.57,o*2.9);t.box(pe,5.46,.05,.05,0,22.34+1,2.9),t.box(pe,5.46,.05,.05,0,22.34+1,-2.9),t.box(pe,.05,.05,5.86,2.7,22.34+1,0),t.box(pe,.05,.05,5.86,-2.7,22.34+1,0);let n=an(se.amber,2);for(let s of[-1,1]){let o=s*3.6,r=s*4.6;t.box(pe,.075,3,.075,o,22.34+1.5,r),t.box(pe,.75,.045,.045,o,22.34+2.5,r),t.box(pe,.045,.045,.55,o,22.34+2.2,r),t.box(Qe,.16,.12,.16,o,22.34+.08,r);let a=s*5.5,c=-s*6;t.cylinder(pe,.05,.07,.7,6,a,22.34+.35,c),t.add(new at(.13,8,8),Fa,a,22.34+.78,c)}t.box(n,4.6,.05,.06,0,22.34+.02,2.94),t.flush(i,"tower-crown")}function I_(i){let n=[{key:"base",x:18,z:-139,w:34,d:26,h:52,baseY:0,facade:5,neon:se.cyan,accent:se.pink,roof:"flat",seed:101,plinth:!0,trim:!1,towerTier:!0},{key:"mid",x:18,z:-140,w:24,d:20,h:34,baseY:52.34,facade:0,neon:se.cyan,accent:se.pink,roof:"flat",seed:102,plinth:!1,trim:!1,towerTier:!0},{key:"top",x:18,z:-141,w:13,d:14,h:22,baseY:86.68,facade:2,neon:se.cyan,accent:se.pink,roof:"antenna",seed:103,plinth:!1,trim:!1,mastHeight:13,roofNeon:!1,glowBeacon:!0,towerTier:!0}],s={};for(let d of n)s[d.key]=Fh(i,d);let o=s.base,r=s.mid,a=s.top;Xt(o,Le("diamond",301,13.2,-9.2,14.2,13.16,0,{frame:!0,frameColor:se.cyan})),Xt(o,Le("glyphTile",302,8.5,-9,45.4,13.16,0)),Xt(o,Le("vertical",303,17.5,-8.9,30.5,13.2,0)),Xt(o,Le("target",304,15.2,8.9,40.8,13.16,0,{frame:!0,frameColor:se.pink})),Xt(o,Le("data",305,11.4,8.9,25.8,13.16,0)),Xt(o,Le("wide",306,5.6,8.8,14.2,13.22,0)),Xt(o,Le("verticalNeon",311,22,-17.14,35,-1.5,Math.PI/2,{additive:!0,intensity:2.2})),Xt(o,Le("target",312,12,-17.14,14.5,5.4,Math.PI/2,{frame:!0})),Xt(o,Le("glyphTile",314,7,-17.14,17.8,-7.6,Math.PI/2)),Xt(o,Le("wide",313,4.6,-17.14,49,-5.2,Math.PI/2)),Xt(r,Le("vertical",321,19,-5.4,19,10.26,0,{frame:!0,frameColor:se.cyan})),Xt(r,Le("target",322,10,6.6,25.5,10.22,0)),Xt(r,Le("data",323,8.5,6.6,12.6,10.22,0)),Xt(r,Le("glyphVertical",324,17,-12.14,18,1.6,Math.PI/2,{additive:!0,intensity:2.1})),Xt(r,Le("verticalNeon",325,17,12.14,18.5,1.6,-Math.PI/2,{additive:!0})),Xt(a,Le("verticalNeon",331,15.5,0,12,7.25,0,{additive:!0,intensity:2.3})),Xt(a,Le("glyphVertical",332,14.5,-6.64,11.8,0,Math.PI/2,{additive:!0,intensity:2.05})),Xt(a,Le("vertical",333,15,6.64,12,0,-Math.PI/2));let c=an(se.cyan,2.5),l=an(se.pink,2.2),h=an(se.violet,2);for(let[d,p]of[[-16.85,13.12],[16.85,13.12],[-17.14,11.4],[-17.14,-11.4]])o.add(lt(.26,46,.2,c,d,28,p));o.add(lt(32,.22,.18,c,0,50.8,13.14)),o.add(lt(.18,46,.24,c,-17.12,28,0)),o.add(lt(.16,24,.22,l,16.95,32,12.5)),o.add(lt(.14,36,.2,l,.1,28,13.15));for(let[d,p]of[[-11.85,10.28],[11.85,10.28],[-12.14,8.2],[-12.14,-8.2]])r.add(lt(.22,31,.18,c,d,18,p));r.add(lt(22.5,.2,.16,l,0,32.6,10.28)),r.add(lt(.16,30,.2,h,-12.12,18,0));for(let[d,p]of[[-6.25,7.28],[6.25,7.28],[-6.64,5.8],[-6.64,-5.8]])a.add(lt(.18,21,.16,c,d,12,p));a.add(lt(11.8,.18,.15,l,0,21.2,7.28)),C_(o),P_(a);let f=$t(2872575,52,.08);f.position.set(18,102,-141),i.add(f);let u=$t(16728008,42,.065);return u.position.set(32,32,-126),i.add(u),{groups:s,x:18,z:-139}}function L_(i,e,t,n,s="back"){let{w:o,d:r,h:a}=e,c=["target","diamond","vertical","wide","stripes","data","glyphTile","glyph"],l=ka(e),h=s==="far"?t.chance(.45)?1:0:t.chance(.65)?2:t.chance(.5)?1:0,f=(u,d)=>{let p=t.pick(c),y=Bh(p,n+900),m=y.additive,g,x,_,v,P,S;if(u==="front"){let A=o*.58;if(g=Math.min(a*.26,A/y.aspect,14),g<4.5)return;x=t.range(4.5,Math.max(4.6,g)),_=t.range(-o*.25,o*.25),v=t.range(Math.max(x/2+8,a*.52),Math.max(x/2+9,a-x/2-3.5)),P=r/2+.16,S=0}else{let A=r*.58;if(g=Math.min(a*.27,A/y.aspect,15),g<4.5)return;x=t.range(4.5,Math.max(4.6,g)),_=l*(o/2+.16),v=t.range(Math.max(x/2+8,a*.5),Math.max(x/2+9,a-x/2-3.5)),P=t.range(-r*.22,r*.22),S=l*Math.PI/2}Xt(i,{kind:p==="glyph"&&!y.additive?"diamond":p,seed:n+900+d*17,height:x,x:_,y:v,z:P,rotY:S,additive:m,intensity:s==="far"?1.8:1.7,frame:s!=="far"&&d===0&&t.chance(.35),backing:s!=="far",flicker:.15})};h>=1&&f("front",0),h>=2&&f("side",1)}function D_(i){let e=Wt(20881223),t=[],n=[[-83,-18,34,28,96],[-104,-10,28,28,128],[-81,-54,32,28,84],[-107,-48,30,28,112],[-83,-91,34,30,102],[-103,-128,30,28,122],[-79,-137,30,26,86],[-92,-170,36,30,118],[-103,-210,34,30,132],[-70,-228,30,28,94],[-128,-84,32,30,140]],s=[[86,-18,34,30,102],[106,-38,32,28,122],[85,-56,32,28,90],[110,-88,32,30,132],[84,-106,32,28,104],[111,-140,34,30,126],[84,-155,34,30,112],[86,-196,32,28,124],[112,-214,38,32,140],[66,-226,30,28,90],[129,-24,30,28,136]],o=400;for(let[c,l,h,f,u]of[...n,...s])t.push({x:c,z:l,w:h,d:f,h:u,seed:o++,facade:e.int(0,7),roof:e.pick(["antenna","spire","block","block"]),neon:e.pick([se.cyan,se.pink,se.violet,se.blue]),accent:e.pick([se.pink,se.cyan,se.amber]),trim:e.chance(.72),style:"back"});let r=[{z:-238,count:15,x0:-152,x1:152,hMin:46,hMax:112,style:"far"},{z:-274,count:15,x0:-170,x1:170,hMin:52,hMax:118,style:"far"},{z:-314,count:13,x0:-185,x1:185,hMin:58,hMax:132,style:"far"},{z:-358,count:11,x0:-200,x1:200,hMin:60,hMax:140,style:"far"}];for(let c of r)for(let l=0;l<c.count;l++){let h=c.count===1?.5:l/(c.count-1),f=c.x0+(c.x1-c.x0)*h+e.range(-8,8),u=e.range(20,34),d=e.range(20,30),p=1-.4*Math.exp(-Math.pow(f/88,2)),y=e.range(c.hMin,c.hMax)*p*(.94+.16*Math.cos(f*.02));t.push({x:f,z:c.z+e.range(-16,16),w:u,d,h:y,seed:o++,facade:e.int(0,7),roof:e.chance(.62)?e.pick(["antenna","spire"]):"block",neon:e.pick([se.cyan,se.pink,se.violet,se.amber,se.blue]),accent:e.pick([se.pink,se.cyan,se.amber]),trim:e.chance(.3),style:"far",mastHeight:e.range(8,18)})}let a=[];for(let c of t){let l=Fh(i,{...c,baseY:0,plinth:c.style!=="far",trim:c.trim&&c.style!=="far",cap:!0}),h=c.seed*13+5;if(c.style==="far"){if(e.chance(.35)){let f=["target","diamond","vertical","wide","glyphTile","glyphVertical"],u=e.pick(f),d=Bh(u,h),p=Math.min(c.h*.24,c.w*.55/d.aspect,15);if(p>5){let y=u==="vertical"||u==="glyphVertical"?1.1:1,m=e.range(Math.max(p/2+12,c.h*.6),Math.max(p/2+13,c.h-p/2-3));Xt(l,{kind:u,seed:h,height:p*y,x:e.range(-c.w*.2,c.w*.2),y:m,z:c.d/2+.18,rotY:0,backing:!1,additive:d.additive,intensity:1.9,frame:!1})}}}else L_(l,c,e,h,"back");a.push(l)}return a}function H_(i,e){let t={name:"WetRoadShader",uniforms:{color:{value:new Pe(396056)},tDiffuse:{value:null},textureMatrix:{value:new tt},uTime:{value:0},uFogColor:{value:e.color.clone()},uFogDensity:{value:e.density},uAsphalt:{value:new Pe(330260)},uReflectivity:{value:1.02}},vertexShader:N_,fragmentShader:U_},n=new ft(300,560),s=new Zr(n,{clipBias:.0028,textureWidth:768,textureHeight:384,color:527640,shader:t,multisample:0});s.rotation.x=-Math.PI/2,s.position.set(0,0,-110),s.name="WetRoad",s.renderOrder=1,s.camera.layers.set(0),i.add(s);let o=s.onBeforeRender,r=0;return s.onBeforeRender=function(a,c,l){(r++&1)!==1&&o.call(this,a,c,l)},_n((a,c)=>{s.material.uniforms.uTime.value=c}),s}function O_(i){let e=[],t=[],n=(a,c,l,h,f=e)=>{let u=new ft(a,c);u.rotateX(-Math.PI/2),u.translate(l,.014,h),f.push(u)};for(let a of[-8.75,8.75,0])for(let c=31;c>-145;c-=12)n(a===0?.14:.13,a===0?4.6:3.2,a,c);for(let a of[-16.9,16.9])n(.14,190,a,-52);for(let a=-15;a<=15;a+=2.1)n(1.05,5.4,a,6.15);for(let a=-15;a<=15;a+=2.1)n(1.05,4.8,a,22,t);n(16.3,.32,-8.45,9.35),n(16.3,.32,8.45,2.95),n(16.3,.32,-8.45,25,t),n(16.3,.32,8.45,19,t);let s=(a,c,l)=>{let h=fn(a,!1),f=new Dt({color:new Pe(...l),transparent:!0,opacity:c,depthWrite:!1,toneMapped:!1,fog:!0}),u=new V(h,f);u.renderOrder=2,i.add(u)};s(e,.16,[.44,.54,.7]),s(t,.085,[.36,.44,.58]);let o=ct(1120808,{roughness:.3,metalness:.8}),r=ni();for(let[a,c,l]of[[6.2,14.6,.48],[-4.2,-22,.52],[10.8,-48,.5],[-9.4,-78,.5]]){let h=Tt(new ke(l,l,.025,24),o,a,.016,c);h.rotation.y=0,i.add(h),r.add(new ut(l+.055,.028,6,24),pe,a,.03,c,Math.PI/2,0,0);for(let[f,u]of[[-1,-1],[1,-1],[-1,1],[1,1]])r.cylinder(pe,.022,.022,.03,6,a+f*(l+.12),.031,c+u*(l+.12))}r.flush(i,"manhole-detail")}function z_(i){let t=new ft(17.7,242);Ru(t,17.7/4.2,242/4.2);let n=Tt(t,Qr,-26.45,.16,-82);n.rotation.x=-Math.PI/2,n.name="pavement-left",i.add(n);let s=new ft(17.7,242);Ru(s,17.7/4.2,242/4.2);let o=Tt(s,Qr,26.45,.16,-82);o.rotation.x=-Math.PI/2,o.name="pavement-right",i.add(o);let r=new Ce(.34,.27,242,1,.035),a=Tt(r,Hh,-17.62,.12,-82);a.name="kerb-left",i.add(a);let c=Tt(r,Hh,17.62,.12,-82);c.name="kerb-right",i.add(c);let l=ni();for(let f of[-17.62,17.62])for(let u=30;u>-200;u-=3.2)l.box(Ot,.36,.012,.05,f,.259,u);for(let f of[-1,1]){let u=f*18;for(let d=28;d>-160;d-=18){l.box(Qe,.32,.03,.78,u,.175,d);for(let p=0;p<5;p++)l.box(Ot,.26,.012,.065,u,.194,d-.28+p*.14)}}for(let f of[-1,1]){let u=f*18.55;for(let[d,p]of[[6.15,5.4],[22,4.8]]){l.box($i,.72,.012,p,u,.166,d);let y=Math.floor(p/.55);for(let m=0;m<y;m++){let g=d-p/2+p/(y+1)*(m+1);l.box(Uu,.5,.022,.09,u,.18,g)}}}let h=ct(132363,{roughness:.9});for(let[f,u]of[[20.8,-7.6],[9.6,-19.5],[18.5,-44]]){i.add(lt(1.5,.05,1.1,Qe,f,.19,u));for(let d=0;d<4;d++)i.add(lt(1.2,.012,.09,h,f,.218,u-.35+d*.23));l.rounded(pe,1.64,.06,1.24,.04,f,.18,u);for(let[d,p]of[[-1,-1],[1,-1],[-1,1],[1,1]])l.cylinder(pe,.04,.04,.035,6,f+d*.68,.222,u+p*.5)}l.flush(i,"pavement-detail")}function B_(i){let e=[],s=(c,l,h,f,u,d)=>{let p=new Ie(c,l,h);p.translate(f,u,d),e.push(p)},o=[{x:-17.82,a:29,b:24.4},{x:-17.82,a:19.6,b:8.9},{x:-17.82,a:3.4,b:-35},{x:-17.82,a:-42,b:-112},{x:17.82,a:29,b:24.4},{x:17.82,a:19.6,b:8.9},{x:17.82,a:3.4,b:-36},{x:17.82,a:-43,b:-116}];for(let c of o){let l=Math.max(c.a,c.b),h=Math.min(c.a,c.b),f=Math.abs(l-h),u=(l+h)/2;s(.065,.085,f,c.x,.18+1.02,u),s(.045,.055,f,c.x,.18+1.02*.56,u);let d=Math.max(1,Math.round(f/2.65));for(let p=0;p<=d;p++){let y=l-f*p/d;s(.09,1.02+.1,.09,c.x,.18+(1.02+.1)/2,y),s(.14,.07,.14,c.x,.18+1.02+.07,y),s(.18,.05,.18,c.x,.18+.025,y)}}let r=fn(e,!1),a=new V(r,Du);i.add(a)}function F_(i,e,t,n,s=14282239,o=!0){let r=new nt;r.position.set(e,.16,t);let a=8.2,c=Tt(new ke(.1,.15,a,8),Qe,0,a/2,0);r.add(c);let l=Tt(new ke(.24,.34,.5,8),Qe,0,.25,0);r.add(l);let h=2.8,f=lt(h,.12,.16,Qe,n*h*.48,a-.22,0);f.rotation.z=n*-.12,r.add(f);let u=n*h*.98,d=lt(1.6,.12,.42,Qe,u,a-.52,0);r.add(d);let p=an(s,4);r.add(lt(1.35,.05,.3,p,u,a-.6,0));let y=lt(.22,.08,.22,an(se.cyan,2.2),0,a+.02,0);r.add(y);let m=ni();m.rounded(pe,.78,.08,.78,.04,0,.04,0),m.cylinder(pe,.39,.39,.07,12,0,.085,0),m.cylinder(pe,.27,.27,.08,10,0,.53,0);for(let[x,_]of[[-1,-1],[1,-1],[-1,1],[1,1]])m.cylinder(pe,.045,.045,.07,6,x*.28,.105,_*.28);for(let[x,_]of[[1.35,.19],[3.15,.175],[5,.16],[6.85,.145]])m.cylinder(pe,_,_+.012,.14,10,0,x,0),m.cylinder(Ct,_-.035,_-.035,.03,10,0,x+.09,0);m.cylinder(pe,.17,.17,.18,10,0,a-.36,0),m.rounded(pe,.26,.42,.2,.03,0,1.25,.2),m.box(Ot,.17,.035,.02,0,1.38,.3),m.box(Ot,.17,.035,.02,0,1.28,.3),m.box(Ot,.17,.035,.02,0,1.18,.3),m.box(Ot,.045,.78,.045,0,.72,.18),m.beam(pe,[0,6.95,0],[n*1.55,7.86,0],.07,.07),m.beam(pe,[n*.15,7.72,0],[n*.75,7.9,0],.05,.05),m.box(pe,.08,.18,.48,u-n*.8,a-.52,0),m.box(pe,.08,.18,.48,u+n*.8,a-.52,0);for(let x=0;x<6;x++)m.box(Ot,1.42,.07,.028,u,a-.455,-.15+x*.06);m.rounded(Nu,1.5,.1,.38,.035,u,a-.6,0),m.flush(r,"lamp-details");let g=$t(s,7.5,.55);if(g.position.set(u,a-.55,0),r.add(g),o){let x=Tt(new ft(10,10),new Dt({map:Xi(),color:new Pe(s),transparent:!0,opacity:.16,blending:sn,depthWrite:!1,toneMapped:!1}),u,.02,0);x.rotation.x=-Math.PI/2,x.name="lamp-light-pool",x.layers.set(1),x.userData.noBounds=!0,r.add(x)}return i.add(r),r}function za(i,e,t,n,s,o){let r=new nt;r.position.set(e,.16,t),r.rotation.y=n;let a=Tt(new Ce(1.22,2.12,.86,1,.07),Hu,0,1.06,0);a.name="vending-body",r.add(a),r.add(Tt(new Ce(1.3,.1,.94,1,.035),Qe,0,2.14,0));let c=Tu(s),l=new Dt({map:c,color:new Pe(.92,.92,.92),toneMapped:!1});r.add(Tt(new ft(1.08,1.92),l,0,1.06,.435)),r.add(lt(1.12,.055,.05,an(o,3),0,2.12,.46)),r.add(lt(.05,1.8,.05,an(o,2.2),-.58,1.06,.44));let h=ni();h.rounded(Qe,1.3,.16,.94,.035,0,.08,0),h.rounded(ti,1.24,.06,.88,.02,0,.02,0);for(let d of[-1,1])for(let p of[-1,1])h.box(pe,.07,2,.07,d*.6,1.1,p*.415),h.box(pe,.16,.07,.16,d*.55,2.08,p*.37);for(let d of[-1,1])h.box(en,.06,1.94,.055,d*.56,1.06,.447);h.box(en,1.16,.065,.06,0,2.05,.447),h.box(en,1.16,.065,.06,0,.075,.447),h.rounded(Qe,1.2,.14,.1,.03,0,2.12,.42);for(let d of[-1,1]){h.box(en,.035,.66,.4,d*.622,.86,-.1);for(let p=0;p<5;p++)h.box(Ot,.05,.065,.31,d*.645,.63+p*.115,-.1)}h.rounded(pe,.32,.19,.045,.02,-.26,.3,.47),h.box(Ot,.14,.028,.02,-.31,.34,.497),h.box(Ot,.06,.055,.02,-.17,.32,.497),h.box(an(o,2.2),.035,.028,.02,-.1,.36,.497),h.rounded($i,.58,.1,.17,.02,.18,.055,.48),h.box(pe,.62,.035,.055,.18,.115,.56),h.box(pe,.05,.1,.06,-.13,.07,.5),h.box(pe,.05,.1,.06,.49,.07,.5),h.rounded(pe,.34,.48,.16,.025,.32,1.5,-.45),h.box(Ot,.04,1.72,.04,.32,.78,-.44),h.box(Ot,.05,.08,.05,.32,.15,-.44),h.flush(r,"vending-details");let f=$t(o,3.6,.35);f.position.set(0,1.2,.7),r.add(f);let u=Tt(new ft(3.6,3),new Dt({map:Xi(),color:new Pe(o),transparent:!0,opacity:.2,blending:sn,depthWrite:!1,toneMapped:!1}),0,.03,1.6);return u.rotation.x=-Math.PI/2,u.name="vending-light-pool",u.layers.set(1),u.userData.noBounds=!0,r.add(u),i.add(r),r}function k_(i){za(i,-19.35,2.1,.04,3,se.cyan),za(i,-20.85,2.25,.03,6,se.amber),za(i,19.25,-5,-.02,2,se.cyan),za(i,20.6,-5.12,.02,5,se.pink)}function G_(i){let e=ct(461845,{roughness:.6,metalness:.35}),t=[[[-24,23,3],[-9,13.5,2],[6,14.8,1],[30,27,-2]],[[-33,18,-38],[-17,10.5,-39],[4,11.2,-40],[27,17,-42]],[[-33,23,-74],[-12,12,-72],[10,12.6,-70],[27,21,-68]],[[16,8.8,-52],[10,7,-45],[-8,8.2,-40],[-24,16,-48]]];for(let n of t){let s=new hn(n.map(r=>new w(...r))),o=new Tn(s,36,.045,5,!1);i.add(new V(o,e))}}function V_(i){let e=wu(),t=new Dt({map:e,toneMapped:!1,transparent:!0,side:vt,fog:!0,color:new Pe(.92,.92,.92)}),n=Tt(new ft(8.4,2.46),t,-12.8,8.2,-20.5);n.rotation.y=.04,n.name="street-sign-face",i.add(n);let s=-18.4,o=-20.65;i.add(Tt(new ke(.12,.16,9.56,8),Qe,s,4.94,o));let r=ni();r.rounded(ti,.96,.16,.96,.045,s,.24,o),r.rounded(pe,.64,.1,.64,.03,s,.37,o),r.cylinder(pe,.19,.22,.15,10,s,.5,o);for(let[h,f]of[[-1,-1],[1,-1],[-1,1],[1,1]])r.cylinder(pe,.042,.042,.075,6,s+h*.24,.405,o+f*.24);for(let h of[2.2,4.4,6.6,8.7])r.cylinder(pe,.19,.2,.14,10,s,h,o);r.rounded(pe,.24,.36,.1,.02,s,1.32,o+.16),r.box(Ot,.14,.035,.02,s,1.42,o+.22),r.box(Ot,.14,.035,.02,s,1.3,o+.22);let a=-13.3,c=lt(10.5,.14,.2,Qe,a,9.62,o);i.add(c),r.box(pe,.16,.24,.3,a-5.25,9.62,o),r.box(pe,.16,.24,.3,a+5.25,9.62,o),r.beam(pe,[s,7.2,o],[-14.35,9.53,o],.11,.11),r.beam(pe,[s,8.75,o],[-16.35,9.55,o],.085,.085),r.box(Qe,8.55,.16,.14,-12.8,9.35,-20.76),r.box(Qe,8.55,.16,.14,-12.8,6.95,-20.76),r.box(Qe,1.7,.12,.14,-17.55,6.95,-20.76);for(let h of[-16.3,-12.8,-9.3])r.box(pe,.08,.3,.08,h,9.5,-20.7),r.box(pe,.44,.22,.28,h,9.62,o);r.box(pe,.08,2.2,.08,-17.05,7.85,-20.7);let l=an(14677759,2.2);for(let h of[-16.3,-12.8,-9.3])r.box(pe,.08,.12,.1,h,9.56,-20.5),r.rounded(Qe,.3,.1,.22,.03,h,9.52,-20.42),r.box(l,.22,.028,.14,h,9.465,-20.42);r.flush(i,"street-sign-gantry"),i.add(lt(8.45,.08,.1,an(se.cyan,2),-12.8,6.93,-20.42))}function Ou(i,e){y_(),zh.length=0;let t=new nt;t.name="city",i.add(t);let n=new va(3233448,263694,1.15);t.add(n);let s=new Gr(5076223,1);s.position.set(-40,90,50),t.add(s);let o=new Gr(16732078,.55);o.position.set(60,40,-40),t.add(o);let r=[[3727359,260,46,-22,6.5,3],[16731851,230,42,26,7,-3],[3837439,320,62,0,9,-42],[9202943,420,95,8,20,-105],[3598335,380,85,20,40,-122]];for(let[d,p,y,m,g,x]of r){let _=new gs(d,p,y,2);_.position.set(m,g,x),t.add(_)}H_(t,e),z_(t),O_(t),B_(t),k_(t),G_(t),V_(t);let a={};for(let d of w_)a[d.id]=A_(t,d);let c=I_(t);D_(t);let l=[[-17.95,22,1,14545151,!0],[17.95,-1,-1,12577023,!0],[-17.95,-18,1,14873599,!1],[17.95,-32,-1,16767214,!1],[-17.95,-52,1,14086399,!1],[17.95,-72,-1,13101567,!1],[-17.95,-96,1,15005183,!1],[17.95,-118,-1,16767474,!1]];for(let[d,p,y,m,g]of l)F_(t,d,p,y,m,g);let h=[[4249855,56,.05,2,52,-135],[16728008,44,.045,25,30,-128],[3235839,90,.04,-10,28,-165],[3530239,30,.05,2,32,-62],[16729803,28,.04,33,34,-36],[16735054,22,.03,-32,38,-2],[3374335,150,.065,-8,28,-238],[16731333,78,.04,42,24,-228]];for(let[d,p,y,m,g,x]of h){let _=$t(d,p,y,{renderOrder:-1});_.position.set(m,g,x),t.add(_)}let f=Tt(new ft(11,3.78),vs(hr("NEO TOWER // 08","RAIN SIGNAL \xB7 STABLE"),{intensity:1.5,additive:!0,opacity:.9,flicker:.25,scan:.4,seed:41}),40,84,-128);f.rotation.y=-.2,t.add(f);let u=[[se.cyan,-24,7.2,11,20,.16],[se.pink,22,0,9,16,.14],[se.cyan,-27,-18,12,22,.13],[se.violet,22,-27,8,18,.12],[se.cyan,-24,-52,12,24,.13],[se.pink,22,-58,9,20,.12]];for(let[d,p,y,m,g,x]of u){let _=Tt(new ft(m,g),new Dt({map:Xi(),color:new Pe(d),transparent:!0,opacity:x,blending:sn,depthWrite:!1,toneMapped:!1}),p,.187,y);_.rotation.x=-Math.PI/2,_.layers.set(1),t.add(_)}return{group:t,primaryById:a,tower:c,collisionBoxes:zh,streetLights:r,materials:{pavementMat:Qr,darkMetal:Qe,facadeMats:Ba}}}var Iu,Ba,Lu,ti,Hh,Qe,pe,$i,Fa,Du,Qr,Ct,en,Ot,Nu,Oh,Uu,Hu,Dh,zh,Nh,Tx,wx,Rx,w_,N_,U_,zu=zt(()=>{Vt();au();Ua();Ha();Yi();Jr();Iu=8,Ba=[],Dh=new Map,zh=[];Nh=new Map;Tx=new w,wx=new w,Rx=new w;w_=[{id:"L0",x:-41.5,z:-4,w:29,d:20,h:38,facade:4,neon:se.cyan,accent:se.pink,roof:"spire",seed:3,mastHeight:9},{id:"L1",x:-51,z:-20,w:32,d:22,h:42,facade:6,neon:se.pink,accent:se.cyan,roof:"block",seed:5},{id:"L2",x:-50,z:-53,w:30,d:26,h:66,facade:2,neon:se.cyan,accent:se.violet,roof:"antenna",seed:7,mastHeight:16},{id:"L3",x:-48,z:-91,w:30,d:28,h:48,facade:3,neon:se.cyan,accent:se.pink,roof:"block",seed:9},{id:"L4",x:-41,z:-128,w:30,d:26,h:80,facade:1,neon:se.violet,accent:se.cyan,roof:"spire",seed:11,mastHeight:18},{id:"L5",x:-38,z:-166,w:28,d:28,h:58,facade:5,neon:se.pink,accent:se.cyan,roof:"antenna",seed:13,mastHeight:14},{id:"L6",x:-36,z:-202,w:26,d:30,h:72,facade:0,neon:se.cyan,accent:se.pink,roof:"block",seed:15},{id:"R0",x:47,z:-2,w:30,d:20,h:42,facade:2,neon:se.pink,accent:se.cyan,roof:"spire",seed:4,mastHeight:11},{id:"R1",x:40,z:-25,w:28,d:24,h:50,facade:0,neon:se.cyan,accent:se.pink,roof:"block",seed:6},{id:"R2",x:42,z:-57,w:30,d:26,h:74,facade:6,neon:se.cyan,accent:se.pink,roof:"antenna",seed:8,mastHeight:17},{id:"R3",x:42,z:-89,w:30,d:26,h:58,facade:3,neon:se.pink,accent:se.cyan,roof:"block",seed:10},{id:"R4",x:50,z:-120,w:30,d:30,h:86,facade:1,neon:se.violet,accent:se.cyan,roof:"spire",seed:12,mastHeight:20},{id:"R5",x:41,z:-156,w:28,d:28,h:66,facade:4,neon:se.pink,accent:se.cyan,roof:"antenna",seed:14,mastHeight:15},{id:"R6",x:36,z:-192,w:28,d:30,h:76,facade:2,neon:se.cyan,accent:se.pink,roof:"spire",seed:16,mastHeight:18}];N_=`
  uniform mat4 textureMatrix;
  varying vec4 vUv;
  varying vec3 vWorldPos;

  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorldPos = world.xyz;
    vUv = textureMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,U_=`
  uniform sampler2D tDiffuse;
  uniform vec3 color;
  uniform mat4 textureMatrix;
  uniform float uTime;
  uniform vec3 uFogColor;
  uniform float uFogDensity;
  uniform vec3 uAsphalt;
  uniform float uReflectivity;
  varying vec4 vUv;
  varying vec3 vWorldPos;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float sum = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 4; i++) {
      sum += amp * noise(p);
      p = p * 2.07 + vec2(11.3, 5.9);
      amp *= 0.5;
    }
    return sum;
  }

  vec3 reflection(vec2 uv, float puddle) {
    vec2 texel = vec2(1.0 / 768.0, 1.0 / 384.0);
    vec3 sharp = texture2D(tDiffuse, uv).rgb;
    vec3 broad = texture2D(tDiffuse, uv + vec2(4.5, 0.0) * texel).rgb
               + texture2D(tDiffuse, uv + vec2(-4.5, 0.0) * texel).rgb
               + texture2D(tDiffuse, uv + vec2(0.0, 4.0) * texel).rgb
               + texture2D(tDiffuse, uv + vec2(0.0, -4.0) * texel).rgb;
    broad *= 0.25;
    // Wet asphalt smears light vertically; puddles keep a tighter reflection.
    vec3 streak = texture2D(tDiffuse, uv + vec2(0.0, 11.0) * texel).rgb
                + texture2D(tDiffuse, uv + vec2(0.0, -11.0) * texel).rgb
                + texture2D(tDiffuse, uv + vec2(0.0, 5.0) * texel).rgb
                + texture2D(tDiffuse, uv + vec2(0.0, -5.0) * texel).rgb;
    streak *= 0.25;
    vec3 wetLook = mix(broad, streak, 0.45);
    return mix(wetLook, sharp, 0.16 + 0.55 * puddle);
  }

  void main() {
    vec2 p = vWorldPos.xz;

    float puddle = smoothstep(0.45, 0.66, fbm(p * 0.072 + vec2(2.1, 7.3)));
    float damp = smoothstep(0.18, 0.82, fbm(p * 0.205 + vec2(6.4, 1.8)));

    // slow currents and fine rain agitation
    vec2 rip = vec2(
      fbm(p * 1.15 + vec2(0.0, uTime * 0.14)),
      fbm(p * 1.15 + vec2(8.7, -uTime * 0.11))
    ) - 0.5;
    vec2 drops = vec2(
      noise(p * 19.0 + vec2(uTime * 1.4, 0.0)),
      noise(p * 19.0 + vec2(0.0, -uTime * 1.7))
    ) - 0.5;

    vec4 uvp = vUv;
    uvp.xy += (rip * (0.006 + 0.015 * puddle) + drops * 0.0024) * uvp.w;
    vec2 uv = uvp.xy / uvp.w;

    vec3 refl = reflection(uv, puddle);
    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    float fresnel = pow(1.0 - clamp(viewDir.y, 0.0, 1.0), 3.2);
    float wet = mix(0.1, 0.56, fresnel) * (0.48 + 0.52 * damp) * (0.64 + 0.46 * puddle);

    float grain = fbm(p * 3.7 + vec2(1.3, 4.9));
    vec3 asphalt = uAsphalt * (0.45 + 0.85 * grain);
    asphalt += vec3(0.013, 0.02, 0.036) * (0.4 + 0.6 * drops.x);

    vec3 col = asphalt + refl * wet * uReflectivity;

    // tiny wet sparkles where the lamp light grazes the surface
    float sparkle = pow(noise(p * 27.0 + vec2(uTime * 0.35, 3.2)), 20.0);
    col += vec3(0.28, 0.52, 0.9) * sparkle * (0.14 + 0.32 * puddle) * (0.35 + 0.65 * damp);

    // slight darkening toward the kerbs
    float kerb = smoothstep(16.0, 18.4, abs(p.x));
    col *= 1.0 - kerb * 0.35;

    float dist = length(vWorldPos - cameraPosition);
    float fog = 1.0 - exp(-uFogDensity * uFogDensity * dist * dist);
    col = mix(col, uFogColor, fog * 0.92);

    gl_FragColor = vec4(col, 1.0);
  }
`});function Cn(i,e={}){let{exclude:t=null,minCount:n=2,name:s="static-merged"}=e;i.updateWorldMatrix(!0,!0);let o=new tt().copy(i.matrixWorld).invert(),r=new Map;i.traverse(l=>{if(!l.isMesh||l.isInstancedMesh||l.children.length>0||l.userData.noMerge||t&&t(l))return;let h=l.material;if(!h||Array.isArray(h)||h.transparent||h.isShaderMaterial)return;let f=l.geometry;if(!f||!f.attributes.position||!f.attributes.normal||!f.attributes.uv||Object.keys(f.attributes).sort().length!==3||f.morphAttributes&&Object.keys(f.morphAttributes).length>0)return;let d=[h.uuid,l.layers.mask,l.renderOrder,f.index?"indexed":"plain"].join("|"),p=r.get(d);p||(p={material:h,layerMask:l.layers.mask,renderOrder:l.renderOrder,meshes:[]},r.set(d,p)),p.meshes.push(l)});let a=0,c=0;for(let l of r.values()){if(l.meshes.length<n)continue;let h=[],f=!1;for(let p of l.meshes){p.updateWorldMatrix(!0,!1);let y=new tt().multiplyMatrices(o,p.matrixWorld),m=p.geometry.clone();if(m.applyMatrix4(y),h.push(m),m.attributes.position.count>2e5){f=!0;break}}if(f)continue;let u=null;try{u=fn(h,!1)}catch(p){console.warn("[neon-rain] merge skipped:",p),u=null}if(!u){for(let p of h)p.dispose();continue}let d=new V(u,l.material);d.layers.mask=l.layerMask,d.renderOrder=l.renderOrder,d.name=s;for(let p of l.meshes)p.parent&&p.parent.remove(p),c++;i.add(d),a++}return{mergedGroups:a,removedMeshes:c}}function Ki(i){return i.traverse(e=>{e.userData.noMerge=!0}),i}var Ga=zt(()=>{Vt();Ha()});function X_(i,e){return new tt().compose(i,e,new w(1,1,1))}function Yh(i,e,t){let n=(e+t)*.5,s=i.getPointAt(n),o=i.getTangentAt(n).normalize(),r=new rn().setFromUnitVectors(W_,o),a=i.getPointAt(t).distanceTo(i.getPointAt(e));return{p:s,q:r,len:a,tangent:o,matrix:X_(s,r)}}function Ve(i,e,t,n,s,o,r=.07){let a=new Ie(s,o,e.len+r);a.translate(t,n,0),a.applyMatrix4(e.matrix),i.push(a)}function Gu(i,e,t,n,s,o=0,r=0,a=0){return(o||r||a)&&i.applyMatrix4(new tt().makeRotationFromEuler(new Sn(o,r,a))),i.translate(t,n,s),i.applyMatrix4(e.matrix),i}function Ge(i,e,t,n,s,o,r,a,c=0,l=0,h=0){i.push(Gu(new Ie(o,r,a),e,t,n,s,c,l,h))}function qh(i,e,t,n,s,o,r,a,c,l=1,h=0,f=0,u=0){i.push(Gu(new Ce(o,r,a,l,c),e,t,n,s,h,f,u))}function Ya(i,e,t,n,s,o,r,a=0){let c=new Ie(s,o,r);a&&c.rotateY(a),c.translate(e,t,n),i.push(c)}function hi(i,e,t,n){if(!e.length)return null;let s=new V(fn(e,!1),t);return n&&(s.name=n),i.add(s),s}function Me(i,e,t,n,s,o=0,r=0,a=0,c=0,l=0,h=0){let f=new V(new Ie(t,n,s),e);return f.position.set(o,r,a),f.rotation.set(c,l,h),i.add(f),f}function dn(i,e,t,n,s,o,r=1,a=0,c=0,l=0,h=0,f=0,u=0){let d=new V(new Ce(t,n,s,r,o),e);return d.position.set(a,c,l),d.rotation.set(h,f,u),i.add(d),d}function Fu(i,e,t,n,s=4,o=32,r=!1){let a=new hn(t,r,"catmullrom",.25),c=new V(new Tn(a,o,n,s,r),e);return i.add(c),c}function Y_(i,e,t,n,s,o=4,r=3){let a=Math.min(t,i,e),c=[],l=[{cx:i-a,cy:n+e-a,a0:0,a1:Math.PI/2},{cx:-i+a,cy:n+e-a,a0:Math.PI/2,a1:Math.PI},{cx:-i+a,cy:n-e+a,a0:Math.PI,a1:Math.PI*1.5},{cx:i-a,cy:n-e+a,a0:Math.PI*1.5,a1:Math.PI*2}];for(let h=0;h<4;h++){let f=l[h];for(let m=0;m<=o;m++){let g=f.a0+(f.a1-f.a0)*m/o;c.push(new w(f.cx+Math.cos(g)*a,f.cy+Math.sin(g)*a,s))}let u=l[(h+1)%4],d=c[c.length-1],p=u.cx+Math.cos(u.a0)*a,y=u.cy+Math.sin(u.a0)*a;for(let m=1;m<r;m++){let g=m/r;c.push(new w(d.x+(p-d.x)*g,d.y+(y-d.y)*g,s))}}return c}function Wa(i,e,t,n,s,o,r,a,c=64){let l=Y_(t,n,s,o,r,4,3),h=new hn(l,!0,"catmullrom",.1),f=new V(new Tn(h,c,a,4,!0),e);return i.add(f),f}function q_(i,e,t,n=80){let s=[];for(let o=0;o<=n;o++){let r=o/n;i.getPointAt(r,Va),i.getTangentAt(r,Bu).normalize(),kh.crossVectors(ku,Bu).normalize(),s.push(new w(Va.x+kh.x*e,Va.y+t,Va.z+kh.z*e))}return new hn(s,!1,"catmullrom",.2)}function Ri(i,e,t,n,s,o,r=100){let a=q_(e,t,n,r),c=new Tn(a,r,s,5,!1),l=new V(c,o);return i.add(l),l}function fr(i,e){let t=i.getPointAt(e),n=i.getTangentAt(e).normalize(),s=new w().crossVectors(ku,n).normalize(),o=new w().crossVectors(n,s).normalize(),r=new tt().makeBasis(s,o,n);return{p:t,side:s,up:o,tangent:n,quaternion:new rn().setFromRotationMatrix(r),matrix:new tt().makeTranslation(t.x,t.y,t.z).multiply(r)}}function Z_(){let t=Rn(1024,160),n=t.getContext("2d"),s=n.createLinearGradient(0,0,0,160);s.addColorStop(0,"#081524"),s.addColorStop(.5,"#050d19"),s.addColorStop(1,"#03070f"),n.fillStyle=s,n.fillRect(0,0,1024,160),n.fillStyle="#0a1322",n.fillRect(0,0,1024,14),n.fillRect(0,144,1024,16),n.fillStyle="rgba(255,255,255,0.14)",n.fillRect(0,14,1024,2),n.fillStyle="rgba(120,180,230,0.22)",n.fillRect(0,17,1024,1),n.fillStyle="rgba(150,215,255,0.16)",n.fillRect(18,20,988,2),n.fillStyle="rgba(2,8,16,0.85)";for(let c=0;c<=9;c++){let l=24+c*108.44444444444444;n.fillRect(l-2,18,4,122)}let o=9,r=24,a=(1024-r*2)/o;for(let c=0;c<o;c++){let l=r+c*a+7,h=24,f=a-14,u=110,d=c%3!==1;if(n.save(),ot(n,l-2,h-2,f+4,u+4,13),n.fillStyle="rgba(2,7,14,0.9)",n.fill(),n.restore(),ot(n,l,h,f,u,11),d){let y=n.createLinearGradient(0,h,0,h+u);y.addColorStop(0,"#f6ead6"),y.addColorStop(.38,"#d9efff"),y.addColorStop(.72,"#7fbbe6"),y.addColorStop(1,"#27527f"),n.fillStyle=y,n.fill()}else{let y=n.createLinearGradient(0,h,0,h+u);y.addColorStop(0,"#0c1c30"),y.addColorStop(.55,"#0a1729"),y.addColorStop(1,"#050c17"),n.fillStyle=y,n.fill()}n.save(),ot(n,l+2,h+2,f-4,u-4,9),n.clip();let p=n.createLinearGradient(0,h,0,h+18);p.addColorStop(0,d?"rgba(255,255,255,0.55)":"rgba(100,150,200,0.1)"),p.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=p,n.fillRect(l+4,h+2,f-8,18),n.strokeStyle=d?"rgba(9,22,38,0.55)":"rgba(80,130,180,0.22)",n.lineWidth=2,n.beginPath(),n.moveTo(l+6,h+20),n.lineTo(l+f-6,h+20),n.stroke();for(let y=0;y<4;y++){let m=l+f*(.16+y*.23);n.beginPath(),n.arc(m,h+26,4,0,Math.PI*2),n.stroke()}n.save(),n.globalAlpha=d?.1:.05,n.fillStyle="#ffffff",n.beginPath(),n.moveTo(l+f*.1,h),n.lineTo(l+f*.38,h),n.lineTo(l+f*.08,h+u),n.lineTo(l-f*.2,h+u),n.closePath(),n.fill(),n.beginPath(),n.moveTo(l+f*.55,h),n.lineTo(l+f*.66,h),n.lineTo(l+f*.34,h+u),n.lineTo(l+f*.23,h+u),n.closePath(),n.fill(),n.restore(),n.fillStyle=d?"rgba(18,42,68,0.42)":"rgba(3,9,17,0.75)";for(let y=0;y<3;y++){let m=l+f*(.22+y*.28);ot(n,m-17,h+u*.62,34,u*.42,9),n.fill()}if(d){n.fillStyle="rgba(6,14,26,0.72)";let y=l+f*(.25+c%4*.14);n.beginPath(),n.arc(y,h+u*.52,10,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(y-15,h+u*.62),n.quadraticCurveTo(y-12,h+u*.57,y-7,h+u*.6),n.lineTo(y+7,h+u*.6),n.quadraticCurveTo(y+12,h+u*.57,y+15,h+u*.62),n.lineTo(y+17,h+u*1.02),n.lineTo(y-17,h+u*1.02),n.closePath(),n.fill(),n.fillStyle="rgba(8,18,32,0.35)",n.beginPath(),n.arc(y+f*.3,h+u*.58,7,0,Math.PI*2),n.fill(),n.fillRect(y+f*.3-9,h+u*.64,18,u*.36)}c%4===2&&(n.fillStyle="rgba(90,220,255,0.25)",n.fillRect(l+f*.62,h+u*.34,f*.16,3)),n.restore(),n.strokeStyle="rgba(5,12,22,0.92)",n.lineWidth=4,ot(n,l,h,f,u,11),n.stroke(),n.fillStyle="rgba(6,14,24,0.65)",n.fillRect(l+f*.5-1.5,h+3,3,u-6),n.strokeStyle="rgba(125,188,233,0.35)",n.lineWidth=2,ot(n,l,h,f,u,11),n.stroke(),n.fillStyle="rgba(255,255,255,0.45)",n.fillRect(l+6,h+6,f*.28,3),n.fillStyle="rgba(160,230,255,0.4)",n.fillRect(l+4,h+u-5,f-8,2),d&&(n.fillStyle=c%2?"rgba(255,190,90,0.8)":"rgba(130,240,255,0.8)",n.fillRect(l+f-10,h+u-11,4,3))}return An(t)}function $_(i,e={}){let{track:t=!0,train:n=!0}=e,s=new hn([new w(-58,17.6,4),new w(-44,16,-14),new w(-33,14.6,-34),new w(-24,13.6,-53),new w(-17,12.7,-72),new w(-11,11.9,-94),new w(-6,11.3,-118),new w(-2.5,10.9,-136)],!1,"catmullrom",.35);s.arcLengthDivisions=360;let o=s.getLength(),r={deck:ct(1581619,{roughness:.42,metalness:.62}),rail:ct(2569289,{roughness:.3,metalness:.86}),support:ct(1120811,{roughness:.55,metalness:.45}),edge:ct(2767445,{roughness:.34,metalness:.8}),conduit:ct(726050,{roughness:.65,metalness:.35}),warning:ct(13211710,{roughness:.55,metalness:.2,emissive:4860928,emissiveIntensity:.35}),sensor:gt(9433855,1.7)},a=null,c=null;if(t){let l=[],h=[],f=[],u=[],d=[],p=[],y=[],m=[],x=[-1.25,0,1.25];for(let A=0;A<64;A++){let T=Yh(s,A/64,(A+1)/64),z=T.len/2;Ve(l,T,0,-.27,4.2,.54,.1),Ve(l,T,0,-.92,1.55,.9,.08),Ve(l,T,-2.06,.12,.17,.58,.04),Ve(l,T,2.06,.12,.17,.58,.04),Ve(l,T,0,-1.3,2.04,.09,.06),Ve(l,T,-.8,-.96,.06,.58,.05),Ve(l,T,.8,-.96,.06,.58,.05),Ve(l,T,-.69,-.48,.25,.16,.06),Ve(l,T,.69,-.48,.25,.16,.06),Ve(f,T,-2.13,-.58,.16,.13,.05),Ve(f,T,2.13,-.58,.16,.13,.05),Ve(f,T,-2.06,.48,.25,.1,.06),Ve(f,T,2.06,.48,.25,.1,.06),Ve(l,T,-1.95,-.43,.26,.12,.05),Ve(l,T,1.95,-.43,.26,.12,.05),Ve(f,T,-2.06,.97,.055,.055,.05),Ve(f,T,2.06,.97,.055,.055,.05),Ve(f,T,-2.06,.74,.042,.042,.05),Ve(f,T,2.06,.74,.042,.042,.05);let b=(A%2===0?-1:1)*T.len*.25;for(let E of[-1,1])Ge(f,T,E*2.06,.73,b,.06,.54,.06);for(let E of x){let O=E===0?.14:.16;Ve(h,T,E,.018,.3,.04,.04),Ve(h,T,E,.035,O,.08,.06);for(let U of[-1,1]){let B=E+U*(E===0?.105:.115);Ge(f,T,B,.034,0,.075,.055,.14),Ge(f,T,B,.07,0,.035,.02,.035)}}Ve(u,T,-1.5,-.66,.76,.06,.05),Ve(u,T,-1.87,-.79,.05,.26,.05),Ve(u,T,-1.13,-.79,.05,.26,.05);for(let E of[-1.68,-1.48,-1.29])Ve(u,T,E,-.59,.1,.075,.05);if(Ve(u,T,1.55,-.63,.12,.12,.05),A%4===0&&(Ve(f,T,-1.5,-.73,.88,.05,.12),Ve(f,T,1.55,-.63,.19,.04,.14)),A%8===0&&(Ge(f,T,0,.012,-z,4.02,.035,.34),Ge(u,T,0,.02,-z,4.02,.012,.06),Ge(f,T,0,-.92,-z,1.66,.12,.14),Ge(u,T,-2.14,-.32,-z,.02,.5,.08),Ge(u,T,2.14,-.32,-z,.02,.5,.08)),A%16===7){let E=A%32===7?-1:1,O=E*2.5;Ge(y,T,E*2.33,-.04,0,.34,.72,1.34),Ge(f,T,O+E*.01,-.04,0,.025,.58,1.12),Ge(u,T,O+E*.025,.11,-.2,.012,.26,.52);for(let U=0;U<4;U++)Ge(f,T,O+E*.035,.02+U*.065,-.2,.014,.025,.46);Ge(u,T,O+E*.03,-.06,.28,.012,.44,.022),Ge(f,T,O+E*.035,-.08,.2,.015,.12,.035),Ge(d,T,O+E*.035,-.26,.28,.012,.13,.36),Ge(p,T,O+E*.035,.25,.44,.02,.06,.1),Ge(u,T,E*2.02,-.45,.5,.1,.28,.1),Ge(f,T,E*2.43,.35,0,.2,.05,1.4),Ge(f,T,E*2.43,-.4,0,.2,.05,1.4)}A%8===0&&Ge(p,T,-1.86,.08,z*.5,.16,.03,.28)}a=new V(fn(l,!1),r.deck),a.name="guideway-deck",i.add(a);let _=new V(fn(h,!1),r.rail);_.name="guideway-rails",i.add(_),hi(i,f,r.edge,"guideway-edge-beams"),hi(i,u,r.conduit,"guideway-conduits"),hi(i,d,r.warning,"guideway-warning-boxes"),hi(i,p,r.sensor,"guideway-marker-lights");let v=gt(se.cyan,2.7),P=gt(se.blue,2.4);Ri(i,s,-2.1,-.38,.085,v,96),Ri(i,s,2.1,-.38,.085,v,96),Ri(i,s,0,-1.45,.11,P,80);for(let A of[.17,.32,.47,.61,.74,.86]){let T=fr(s,A),z=T.p.y-1.2,b=new Ie(1,z,1);b.translate(T.p.x,z/2,T.p.z),y.push(b);let E=new Ce(1.06,Math.max(1,z-.6),1.06,1,.12);E.translate(T.p.x,z/2,T.p.z),m.push(E);let O=new Ce(1.36,.6,1.36,1,.1);O.translate(T.p.x,z-.3,T.p.z),m.push(O);let U=new Ce(1.5,.42,1.5,1,.1);U.translate(T.p.x,.66,T.p.z),m.push(U),Ya(f,T.p.x,.9,T.p.z,1.74,.06,1.74);for(let H of[-1,1])for(let Z of[-1,1])Ya(f,T.p.x+H*.68,.955,T.p.z+Z*.68,.12,.1,.12);for(let H of[-1,1])Ge(f,T,H*.62,1.02,0,.12,.3,.42),Ge(f,T,0,1.02,H*.62,.42,.3,.12);let B=new Ie(5,.5,.95);B.applyQuaternion(T.quaternion),B.translate(T.p.x,z-.1,T.p.z),y.push(B);let C=new Ie(1.9,.45,1.9);C.translate(T.p.x,.22,T.p.z),y.push(C),qh(m,T,0,z+.12,0,5.28,.3,1.16,.09,1);for(let H of[-1,1])qh(m,T,H*1.45,z+.42,0,.5,.56,.86,.07,1);for(let H of[-2.3,0,2.3])Ge(y,T,H,z+.27,0,.12,.08,1.1);for(let H of[-1,1]){Ge(f,T,H*2.56,z-.12,0,.07,.42,.94);for(let Z of[-.32,.32])Ge(f,T,H*2.605,z-.12,Z,.02,.08,.08)}for(let H of[-1,1])Ge(f,T,H*.96,z-.68,0,1.3,.14,.22,0,0,H*.78);for(let H=3.2;H<z-1.6;H+=3.2){let Z=new Ce(1.16,.16,1.16,1,.05);Z.translate(T.p.x,H,T.p.z),m.push(Z)}let D=z-1.4,N=1.25;if(D>N+.6){for(let H of[-1,1])Ge(f,T,-.68,(N+D)/2,H*.22,.05,D-N,.05);for(let H=N+.25;H<D;H+=.5)Ge(f,T,-.68,H,0,.04,.045,.46);for(let H of[N+.1,(N+D)/2,D-.1])for(let Z of[-1,1])Ge(u,T,-.6,H,Z*.22,.18,.06,.06)}Ge(u,T,.57,2.1,0,.04,.66,.62),Ge(d,T,.64,2.1,0,.14,.46,.54);for(let H of[-.14,0,.14])Ge(u,T,.72,2.1+H,0,.012,.075,.54);Ge(p,T,.74,2.44,.18,.02,.07,.12),Ge(f,T,.735,1.94,-.2,.025,.18,.05)}let S=new V(fn(y,!1),r.support);S.name="guideway-supports",i.add(S),hi(i,m,r.support,"guideway-supports-chamfer")}if(n){c=new nt,c.name="maglev-train",i.add(c);let l=new At({color:15397887,roughness:.3,metalness:.25,emissive:9090286,emissiveIntensity:.82}),h=new At({color:12176358,roughness:.3,metalness:.3,emissive:5010360,emissiveIntensity:.58}),f=ct(1516085,{roughness:.35,metalness:.7}),u=new Dt({map:Z_(),color:new Pe(1.7,1.7,1.7),toneMapped:!1,side:vt}),d=gt(3116543,2.5),p=gt(se.cyan,2.8),y=gt(15924223,4.5),m=gt(16720952,4.2),g=ct(10335184,{roughness:.26,metalness:.9}),x=new Ce(2.9,2.92,10.6,4,.5),_=new Ce(1.2,.24,3.1,2,.1),v=new ft(8.9,.82),P=new ft(9.5,.17),S=new ft(9.5,.06),A=new at(1,20,14),T=new at(.12,10,8),z=new Ie(1.6,.06,8.2),b=10.6,E=12.1,O=4,U=[],B=new ut(.15,.022,5,16),C=new at(.12,10,7);for(let Z=0;Z<O;Z++){let k=new nt,ce=Z===0,G=Z===O-1,ae=new V(x,Z%2===0?l:h);ae.position.y=1.82,k.add(ae);let F=new V(new Ie(2.5,.35,9.4),f);F.position.set(0,.34,0),k.add(F);let W=new V(_,f);W.position.y=3.38,k.add(W);let ne=new V(new Ie(.34,.15,2.2),f);ne.position.set(0,3.58,-.2),k.add(ne);for(let ie of[-1,1]){let ye=new V(v,u);ye.position.set(ie*1.455,2.02,0),ye.rotation.y=ie*Math.PI/2,k.add(ye);let _e=new V(P,d);_e.position.set(ie*1.462,1.05,0),_e.rotation.y=ie*Math.PI/2,k.add(_e);let K=new V(S,p);K.position.set(ie*1.462,.91,0),K.rotation.y=ie*Math.PI/2,k.add(K),Me(k,g,.045,.06,8.96,ie*1.468,2.45,0),Me(k,g,.06,.055,8.96,ie*1.474,1.585,0);for(let M of[-4.3,-1.45,.25,1.6,4.3])Me(k,g,.045,.86,.055,ie*1.466,2.02,M);Me(k,f,.02,.028,9.2,ie*1.456,1.44,0),Me(k,f,.02,.028,9.2,ie*1.456,2.82,0);for(let M of[-3,2.9]){for(let j of[-1,1])Me(k,g,.045,2.26,.055,ie*1.466,1.94,M+j*.51);Me(k,g,.05,.08,1.08,ie*1.468,3.06,M),Me(k,g,.05,.05,1.06,ie*1.47,.825,M),Me(k,f,.016,.03,.98,ie*1.462,1.24,M),Me(k,p,.022,.03,.62,ie*1.476,3.13,M);for(let j of[-1,1])Me(k,g,.028,.52,.028,ie*1.48,1.72,M+j*.68)}for(let M of[-3.75,-1.25,1.25,3.75])Me(k,f,.018,.3,.05,ie*1.258,.34,M);Me(k,g,.022,.035,9.28,ie*1.27,.505,0),Me(k,f,.03,.065,9.32,ie*1.265,.17,0)}let J=new V(z,p);J.position.set(0,.18,0),k.add(J);for(let ie of[-1,1]){Me(k,f,.06,.1,8.72,ie*1.275,.135,0),Me(k,g,.02,.03,8.2,ie*1.31,.2,0);for(let ye of[-3.2,3.2])dn(k,f,.3,.22,1.55,.05,1,ie*1.06,.26,ye),Me(k,g,.32,.03,.08,ie*1.06,.16,ye+.55),Me(k,p,.03,.035,.42,ie*1.285,.25,ye)}for(let ie of[-1,1])for(let ye of[-3,2.9]){let _e=new V(new Ie(.02,2.3,.04),f);_e.position.set(ie*1.46,1.95,ye),k.add(_e)}for(let ie of[-2.35,2.45]){dn(k,f,1.38,.1,1.72,.04,1,0,3.31,ie),dn(k,f,1.18,.3,1.5,.09,2,0,3.47,ie);for(let ye of[-1,1])for(let _e=0;_e<4;_e++)Me(k,f,.02,.028,.92,ye*.598,3.39+_e*.058,ie);for(let ye of[-1,1])for(let _e=0;_e<3;_e++)Me(k,f,.82,.02,.03,0,3.39+_e*.055,ie+ye*.77);Me(k,g,.32,.025,.44,0,3.63,ie+.3),Me(k,f,.24,.035,.18,0,3.635,ie-.34)}for(let ie of[-1,1]){Me(k,f,.055,.06,8.9,ie*.72,3.335,0);for(let ye of[-3.4,-.8,1.8,3.9])Me(k,g,.11,.035,.1,ie*.72,3.37,ye)}Me(k,g,.2,.05,.32,.34,3.33,4.05),Me(k,f,.04,.5,.16,.34,3.6,4.05),Me(k,p,.05,.04,.08,.34,3.87,4.05),Me(k,g,.18,.045,.26,-.3,3.325,-4.1),Me(k,f,.035,.42,.14,-.3,3.56,-4.1);let Re=new V(C,f);if(Re.position.set(.3,3.4,3.65),Re.scale.y=.55,k.add(Re),!ce){dn(k,f,1.94,2.16,.68,.14,2,0,1.92,5.64);for(let ie of[5.42,5.64,5.86])dn(k,f,2,2.22,.06,.1,1,0,1.92,ie);dn(k,f,2.16,2.62,.1,.12,1,0,1.84,5.31),dn(k,f,.52,.38,.36,.1,1,0,.58,5.36),Me(k,g,.2,.16,.24,0,.55,5.74);for(let ie of[-1,1])Me(k,f,.05,.05,.34,ie*.22,.58,5.46)}if(!G){dn(k,f,1.94,2.16,.68,.14,2,0,1.92,-5.64);for(let ie of[-5.42,-5.64,-5.86])dn(k,f,2,2.22,.06,.1,1,0,1.92,ie);dn(k,f,2.16,2.62,.1,.12,1,0,1.84,-5.31),dn(k,f,.52,.38,.36,.1,1,0,.58,-5.36),Me(k,g,.2,.16,.24,0,.55,-5.74);for(let ie of[-1,1])Me(k,f,.05,.05,.34,ie*.22,.58,-5.46)}if(ce){let ie=new V(A,l);ie.scale.set(1.45,1.46,2.1),ie.position.set(0,1.82,5.35),k.add(ie),Wa(k,f,1.452,1.462,.5,1.82,4.72,.022,60),Wa(k,g,1.456,1.466,.5,1.82,4.66,.01,60);let ye=new V(new ft(1.65,.5),u);ye.position.set(0,2.35,7.41),ye.rotation.x=-.28,k.add(ye);let _e=new nt;_e.position.set(0,2.35,7.41),_e.rotation.x=-.28,k.add(_e),Me(_e,g,1.82,.06,.055,0,.285,.02),Me(_e,g,1.82,.06,.055,0,-.285,.02);for(let K of[-1,1])Me(_e,g,.06,.62,.055,K*.88,0,.02);Me(_e,f,.05,.58,.04,0,0,.025),Me(_e,f,.62,.028,.03,-.24,-.16,.06,0,0,.28),Me(_e,f,.08,.05,.04,.1,-.2,.05);for(let K of[-1,1]){dn(k,f,.36,.3,.16,.09,1,K*.82,1.22,7.28);let M=new V(B,g);M.position.set(K*.82,1.22,7.39),k.add(M),Me(k,p,.28,.025,.035,K*.82,1.06,7.14);let j=new V(T,y);j.position.set(K*.82,1.22,7.35),k.add(j);let fe=$t(13628415,2.6,.8);fe.position.set(K*.82,1.22,7.5),k.add(fe)}dn(k,f,.84,.2,.22,.06,1,0,.87,6.9);for(let K=0;K<3;K++)Me(k,g,.64,.022,.035,0,.8+K*.058,7.025);Me(k,f,.03,.16,.05,0,.87,7.02),dn(k,f,.5,.34,.56,.1,1,0,.58,6.46),Me(k,g,.18,.14,.22,0,.55,6.82);for(let K of[-1,1])Me(k,f,.05,.05,.34,K*.2,.58,6.55)}if(G){let ie=new V(A,l);ie.scale.set(1.45,1.46,2.1),ie.position.set(0,1.82,-5.35),k.add(ie),Wa(k,f,1.452,1.462,.5,1.82,-4.72,.022,60),Wa(k,g,1.456,1.466,.5,1.82,-4.66,.01,60);for(let ye of[-1,1]){dn(k,f,.36,.3,.16,.09,1,ye*.84,1.28,-7.28);let _e=new V(B,g);_e.position.set(ye*.84,1.28,-7.39),k.add(_e),Me(k,m,.28,.025,.035,ye*.84,1.1,-7.16);let K=new V(T,m);K.position.set(ye*.84,1.28,-7.36),k.add(K);let M=$t(16722493,2.3,.75);M.position.set(ye*.84,1.28,-7.5),k.add(M)}dn(k,f,.84,.2,.22,.06,1,0,.84,-6.9);for(let ye=0;ye<3;ye++)Me(k,g,.64,.022,.035,0,.77+ye*.058,-7.025);Me(k,m,.5,.035,.04,0,2.45,-7.25),dn(k,f,.5,.34,.56,.1,1,0,.58,-6.46),Me(k,g,.18,.14,.22,0,.55,-6.82);for(let ye of[-1,1])Me(k,f,.05,.05,.34,ye*.2,.58,-6.55)}Cn(k,{name:"train-car"}),c.add(k),U.push(k)}let D=(Z,k)=>{let ce=ci(k/o,5e-4,.9995),G=fr(s,ce);Z.position.copy(G.p).addScaledVector(G.up,.16),Z.quaternion.copy(G.quaternion)},N={offset:84,speed:8.5},H=Z=>{let k=o+O*E+26,ce=(N.offset+Z*N.speed)%k-12;for(let G=0;G<O;G++){let ae=ce-G*E,F=ae>4&&ae<o-4;U[G].visible=F,F&&D(U[G],ae)}};H(0),_n((Z,k)=>H(k))}if(t){let l=new V(new ft(6.4,2.2),vs(hr("MAGLEV // LINE 08","CPT HARBOR \xB7 4 MIN"),{intensity:1.5,additive:!0,opacity:.9,flicker:.22,scan:.3,seed:72}));l.position.set(-23.6,10.45,-53.6),l.rotation.y=Math.PI/2+.08,l.renderOrder=2,l.layers.set(1),i.add(l)}return{curve:s,length:o,train:c,guideway:a}}function K_(i){let e=new hn([new w(61,11.5,-5),new w(49,10.9,-22),new w(38,10.3,-39),new w(27,9.8,-55),new w(15,9.35,-69),new w(1,8.95,-82),new w(-16,8.58,-93),new w(-34.6,8.18,-101.2)],!1,"catmullrom",.3);e.arcLengthDivisions=360;let t=e.getLength(),n=72,s=ct(1318963,{roughness:.34,metalness:.78}),o=ct(1845822,{roughness:.45,metalness:.58}),r=ct(2833753,{roughness:.3,metalness:.83}),a=ct(660256,{roughness:.62,metalness:.35}),c=ct(1252912,{roughness:.55,metalness:.45}),l=ct(13211710,{roughness:.55,metalness:.2,emissive:4860928,emissiveIntensity:.35}),h=new Ti({color:9164543,roughness:.06,metalness:.15,transparent:!0,opacity:.18,side:vt,depthWrite:!1,emissive:995670,emissiveIntensity:.8}),f=[],u=[],d=[],p=[],y=[],m=[],g=[],x=[],_=[];for(let D=0;D<n;D++){let N=Yh(e,D/n,(D+1)/n);if(Ve(f,N,0,-.16,3.7,.3,.08),Ve(f,N,0,3.08,3.35,.2,.08),Ve(u,N,-1.66,1.48,.072,2.7,.02),Ve(u,N,1.66,1.48,.072,2.7,.02),Ve(y,N,-1.88,-.2,.12,.32,.05),Ve(y,N,1.88,-.2,.12,.32,.05),Ve(d,N,-1.79,-.36,.15,.08,.05),Ve(d,N,1.79,-.36,.15,.08,.05),Ve(y,N,-1.72,3.07,.14,.26,.05),Ve(y,N,1.72,3.07,.14,.26,.05),Ve(y,N,-1.63,3.2,.16,.05,.05),Ve(y,N,1.63,3.2,.16,.05,.05),Ve(d,N,-1.67,.1,.09,.08,.05),Ve(d,N,1.67,.1,.09,.08,.05),Ve(d,N,-1.67,2.84,.09,.08,.05),Ve(d,N,1.67,2.84,.09,.08,.05),Ve(d,N,-1.675,2.56,.05,.055,.05),Ve(d,N,1.675,2.56,.05,.055,.05),D%2===0)for(let H of[-1,1])Ge(d,N,H*1.675,1.47,0,.075,2.66,.075);for(let H of[-1,1])D%2===0&&Ge(d,N,H*1.45,.56,0,.055,1.12,.055),Ve(d,N,H*1.45,.64,.045,.045,.05);for(let H of[-1,1])Ve(d,N,H*.95,-.42,.12,.24,.05);if(Ve(m,N,0,-.5,.46,.05,.05),Ve(m,N,-.24,-.42,.04,.16,.05),Ve(m,N,.24,-.42,.04,.16,.05),Ve(m,N,-.11,-.44,.08,.08,.05),Ve(m,N,.11,-.44,.08,.08,.05),D%4===0&&Ve(y,N,0,-.48,.56,.04,.12),D%2===0&&(Ve(p,N,0,2.93,.44,.055,.12),Ve(p,N,0,.035,1.2,.025,.12),Ve(d,N,-.3,2.985,.06,.085,.05),Ve(d,N,.3,2.985,.06,.085,.05)),D%4===0)for(let H of[-1,1])Ge(p,N,H*1.05,2.94,0,.16,.028,N.len*.62),Ge(y,N,H*1.05,2.972,0,.24,.045,N.len*.68),Ge(p,N,H*1.36,.03,0,.08,.022,N.len*.5)}let v=24;for(let D=0;D<=v;D++){let N=Yh(e,Math.max(0,D/v-.003),Math.min(1,D/v+.003));Ve(d,N,-1.7,1.5,.16,2.94,.02),Ve(d,N,1.7,1.5,.16,2.94,.02),Ve(d,N,0,3.05,3.55,.16,.02),Ve(d,N,0,-.02,3.7,.18,.02),Ge(d,N,0,-.4,0,3.5,.08,.16);for(let H of[-1,1])Ge(d,N,H*.95,-.29,0,.08,.16,.12)}for(let D=0;D<v;D++){let N=fr(e,(D+.5)/v),Z=t/v-.12,k=2.5,ce=Math.hypot(Z,k),G=Math.atan2(Z,k)*(D%2===0?1:-1);for(let ae of[-1,1])Ge(d,N,ae*1.735,1.47,0,.045,ce,.075,G,0,0)}for(let D of[.006,.994]){let N=fr(e,D);for(let H of[-1,1]){Ge(y,N,H*1.84,1.5,0,.22,2.96,.28),Ge(d,N,H*1.66,1.5,0,.12,2.78,.18);for(let Z of[.45,2.55])Ge(y,N,H*1.99,Z,0,.05,.12,.16)}Ge(y,N,0,3.04,0,3.94,.22,.3),Ge(y,N,0,-.08,0,3.94,.2,.32),Ge(d,N,0,2.9,0,3.26,.12,.18);for(let H of[-1,1])Ge(y,N,H*1.62,2.88,0,.42,.3,.22)}let P=new V(fn(f,!1),o);i.add(P);let S=new V(fn(u,!1),h);S.renderOrder=3,i.add(S);let A=new V(fn(d,!1),s);i.add(A);let T=new V(fn(p,!1),gt(14218495,2));i.add(T),hi(i,y,r,"skybridge-trim"),hi(i,m,a,"skybridge-cables"),hi(i,g,l,"skybridge-warning");let z=gt(se.cyan,2.5),b=gt(se.pink,2.2);Ri(i,e,-1.73,3.18,.075,z,100),Ri(i,e,1.73,3.18,.075,z,100),Ri(i,e,-1.75,-.3,.065,b,100),Ri(i,e,1.75,-.3,.065,b,100),Ri(i,e,-1.45,1.05,.035,z,80),Ri(i,e,1.45,1.05,.035,z,80);for(let D of[.61,.75,.895]){let N=fr(e,D),H=N.p.y-.42,Z=new Ie(.95,H,.95);Z.translate(N.p.x,H/2,N.p.z),x.push(Z);let k=new Ie(4.5,.45,.9);k.applyQuaternion(N.quaternion),k.translate(N.p.x,H-.05,N.p.z),x.push(k);let ce=new Ie(1.8,.42,1.8);ce.translate(N.p.x,.21,N.p.z),x.push(ce);let G=new Ce(1,Math.max(1.5,H-.6),1,1,.12);G.translate(N.p.x,H/2,N.p.z),_.push(G);let ae=new Ce(1.3,.55,1.3,1,.1);ae.translate(N.p.x,H-.3,N.p.z),_.push(ae);let F=new Ce(1.35,.36,1.35,1,.09);F.translate(N.p.x,.6,N.p.z),_.push(F),Ya(y,N.p.x,.84,N.p.z,1.56,.06,1.56);for(let J of[-1,1])for(let Re of[-1,1])Ya(y,N.p.x+J*.6,.895,N.p.z+Re*.6,.11,.09,.11);for(let J of[-1,1])Ge(y,N,J*.55,.96,0,.1,.28,.36),Ge(y,N,0,.96,J*.55,.36,.28,.1);qh(_,N,0,H+.06,0,4.74,.3,.98,.08,1);for(let J of[-2.05,0,2.05])Ge(x,N,J,H+.24,0,.1,.08,.9);for(let J of[-1,1]){Ge(y,N,J*2.3,H-.04,0,.07,.36,.82);for(let Re of[-.28,.28])Ge(y,N,J*2.345,H-.04,Re,.02,.08,.08)}for(let J of[-1,1])Ge(y,N,J*.84,H-.55,0,1.15,.13,.2,0,0,J*.78);for(let J=2.6;J<H-1.5;J+=2.8){let Re=new Ce(1.1,.16,1.1,1,.05);Re.translate(N.p.x,J,N.p.z),_.push(Re)}let W=H-1.25,ne=1.2;if(W>ne+.6){for(let J of[-1,1])Ge(y,N,-.64,(ne+W)/2,J*.2,.05,W-ne,.05);for(let J=ne+.25;J<W;J+=.45)Ge(y,N,-.64,J,0,.04,.045,.42);for(let J of[ne+.1,(ne+W)/2,W-.1])for(let Re of[-1,1])Ge(m,N,-.57,J,Re*.2,.16,.055,.055)}Ge(m,N,.55,1.95,0,.04,.6,.56),Ge(g,N,.61,1.95,0,.12,.42,.48);for(let J of[-.12,0,.12])Ge(m,N,.68,1.95+J,0,.012,.07,.48);Ge(p,N,.7,2.25,.16,.02,.06,.1),Ge(y,N,.69,1.8,-.18,.02,.16,.04)}hi(i,x,c,"skybridge-supports"),hi(i,_,c,"skybridge-supports-chamfer");let E=[659483,1120295,13228264,1380383,1054752,14411506,1514018],O=new nt;for(let D=0;D<8;D++){let N=.42+D*.048+D%2*.012,H=fr(e,Math.min(.92,N)),Z=new nt,k=E[D%E.length],ce=k>7829367,G=ct(k,{roughness:ce?.55:.7,metalness:ce?.12:.05,emissive:ce?2437438:0,emissiveIntensity:ce?.35:0}),ae=new V(new On(.2,.62,4,8),G);if(ae.position.y=1.12,Z.add(ae),D%2===0){let J=new V(new ke(.225,.32,.5,7,1,!0),G);J.position.y=.82,Z.add(J)}else{let J=new V(new ke(.22,.27,.28,7,1,!0),G);J.position.y=.98,Z.add(J)}let F=new V(new ke(.19,.235,.12,8,1,!0),G);F.position.y=1.56,Z.add(F);let W=new V(new at(.14,10,8),G);if(W.position.y=1.66,Z.add(W),D%4===0)Me(Z,G,.27,.045,.3,0,1.785,.02),Me(Z,G,.24,.03,.12,0,1.775,.18);else if(D%4===2){let J=new V(new at(.085,8,6),G);J.position.set(0,1.76,-.12),Z.add(J)}let ne=D%2===0?1:-1;for(let J of[-1,1]){let Re=new V(new On(.075,.55,3,6),G);Re.position.set(J*.1,.47,ne*J*.12),Re.rotation.x=J*ne*.25,Z.add(Re),Me(Z,G,.16,.09,.32,J*.1,.165,.06+ne*J*.1);let ie=new V(new On(.06,.42,3,6),G);ie.position.set(J*.26,1.14,0),ie.rotation.z=J*.18,ie.rotation.x=J*.12,Z.add(ie);let ye=new V(new On(.05,.25,3,6),G);ye.position.set(J*.285,.86,.1),ye.rotation.x=-.45,ye.rotation.z=J*.08,Z.add(ye);let _e=new V(new at(.055,8,6),G);_e.position.set(J*.285,.72,.21),Z.add(_e)}if(D%4===1)Me(Z,G,.32,.38,.18,0,1.15,-.22),Me(Z,G,.22,.06,.1,0,1.38,-.2);else if(D%4===2)Me(Z,G,.14,.28,.34,-.32,.92,.02),Me(Z,G,.03,.52,.03,-.28,1.24,-.02,0,0,-.25);else if(D%4===3)Me(Z,G,.34,.24,.08,.32,.66,.22),Me(Z,G,.18,.05,.06,.32,.81,.22);else{let J=new V(new ke(.018,.024,.72,5),G);J.position.set(-.36,.78,.14),Z.add(J);let Re=new V(new Si(.06,.32,6),G);Re.position.set(-.36,.52,.14),Re.rotation.z=Math.PI,Z.add(Re),Me(Z,G,.06,.08,.08,-.36,1.15,.14)}Z.position.copy(H.p).addScaledVector(H.up,-.13).addScaledVector(H.side,(D%3-1)*.58),Z.quaternion.copy(H.quaternion),Z.rotateY(D%2===0?0:Math.PI),Z.scale.setScalar(.94+D%3*.035),Cn(Z,{name:"bridge-person"}),O.add(Z)}qr(O,1),i.add(O);let U=hr("SKYWALK // 08","PEDESTRIAN LINK \xB7 OPEN"),B=new V(new ft(6.2,2.13),vs(U,{intensity:1.55,additive:!0,opacity:.9,flicker:.2,scan:.25,seed:92}));B.position.set(35.15,12.52,-42.1),B.rotation.y=-.68,B.renderOrder=4,B.layers.set(1),i.add(B);let C=new nt;C.name="skywalk-sign-mount",C.position.copy(B.position),C.rotation.y=B.rotation.y,i.add(C),Me(C,r,5.5,.14,.18,0,1.36,0),Me(C,s,5.2,.1,.32,0,1.28,0);for(let D of[-1,1]){Me(C,s,.16,.58,.16,D*2.55,1.08,0),Me(C,r,.4,.06,.4,D*2.55,.79,0);for(let N of[-.12,.12])Me(C,a,.05,.05,.05,D*2.55+N,.825,0);Me(C,s,.06,.7,.1,D*2.28,1.08,0,0,0,D*.65)}for(let D of[-2.3,-.85,.85,2.3])Me(C,s,.07,.26,.07,D,1.19,0),Me(C,r,.2,.06,.2,D,1.075,0);return Cn(C,{name:"skywalk-sign-mount"}),{curve:e,length:t,glass:S,slab:P}}function J_(){let t=[],n=[],s=[];for(let r=0;r<=68;r++){let a=r/68,c=-2.85+5.2*a,l=Math.pow(a,.64),f=1.22*Math.pow(Math.max(0,Math.sin(Math.PI*l)),.58);for(let u=0;u<=44;u++){let d=u/44,p=d*Math.PI*2,y=Math.cos(p)>0?.74:.86,m=Math.cos(p)*f*y-.06*Math.sin(Math.PI*a),g=Math.sin(p)*f;t.push(c,m,g),n.push(a,d)}}for(let r=0;r<68;r++)for(let a=0;a<44;a++){let c=r*45+a,l=c+44+1;s.push(c,l,c+1,l,l+1,c+1)}let o=new xt;return o.setAttribute("position",new je(t,3)),o.setAttribute("uv",new je(n,2)),o.setIndex(s),o.computeVertexNormals(),o}function Vu(i){let e=new Gi;e.moveTo(i[0][0],i[0][1]);for(let t=1;t<i.length;t+=2)t+1<i.length?e.quadraticCurveTo(i[t][0],i[t][1],i[t+1][0],i[t+1][1]):e.lineTo(i[t][0],i[t][1]);return e.closePath(),e}function Gh(i){return new ga(Vu(i),16)}function Vh(i,e=[]){let n=Vu(i).getPoints(24).map(r=>new w(r.x,r.y,0));n.length>1&&n[0].distanceToSquared(n[n.length-1])<1e-8&&n.pop();let s=new hn(n,!0,"catmullrom",.1),o=[new Tn(s,64,.015,4,!0)];for(let r of e){let a=new hn(r.map(([c,l])=>new w(c,l,0)),!1,"catmullrom",.25);o.push(new Tn(a,24,.011,4,!1))}return fn(o,!1)}function Wh(i,e,t=1){let n=ci((i+2.85)/5.2,0,1),s=Math.pow(n,.64),r=1.22*Math.pow(Math.max(0,Math.sin(Math.PI*s)),.58)*t,a=Math.cos(e)>0?.74:.86;return new w(i,Math.cos(e)*r*a-.06*Math.sin(Math.PI*n),Math.sin(e)*r)}function Xh(i){let e=ci((i+2.85)/5.2,0,1),t=Math.pow(e,.64);return 1.22*Math.pow(Math.max(0,Math.sin(Math.PI*t)),.58)}function Q_(i){let e=new nt,t=new w(-17.5,49.5,-94);e.position.copy(t),e.scale.setScalar(5.35),e.rotation.z=.1,e.rotation.y=.08,i.add(e);let n={uTime:{value:0},uColorA:{value:new Pe(37104)},uColorB:{value:new Pe(8842495)},uIntensity:{value:1.65}},s=new bt({uniforms:n,vertexShader:`
      varying vec3 vNormalW;
      varying vec3 vViewDir;
      varying vec3 vWorldPos;
      varying vec2 vUv;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.0);
        vWorldPos = world.xyz;
        vNormalW = normalize(mat3(modelMatrix) * normal);
        vViewDir = normalize(cameraPosition - world.xyz);
        vUv = uv;
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uColorA;
      uniform vec3 uColorB;
      uniform float uIntensity;
      varying vec3 vNormalW;
      varying vec3 vViewDir;
      varying vec3 vWorldPos;
      varying vec2 vUv;

      void main() {
        vec3 n = normalize(vNormalW);
        float facing = abs(dot(n, normalize(vViewDir)));
        float fresnel = pow(1.0 - facing, 2.1);
        float rim = pow(1.0 - facing, 4.6);

        // longitudinal hologram scanlines
        float scan = 0.72 + 0.28 * sin(vWorldPos.y * 4.6 - uTime * 2.8);
        float fine = 0.88 + 0.12 * sin(vWorldPos.y * 38.0 - uTime * 14.0);

        // slow bright bands moving up the projection
        float band = smoothstep(0.72, 1.0, sin(vWorldPos.y * 0.55 - uTime * 0.85 + vWorldPos.x * 0.08));
        float band2 = smoothstep(0.82, 1.0, sin(vWorldPos.y * 0.22 + uTime * 0.4));

        // sparse hologram mesh baked into UVs
        float gx = smoothstep(0.962, 1.0, abs(sin(vUv.x * 3.14159265 * 16.0)));
        float gy = smoothstep(0.965, 1.0, abs(sin(vUv.y * 3.14159265 * 19.0)));
        float grid = max(gx * 0.42, gy * 0.3);

        // flicker + occasional signal interference
        float flick = 0.9 + 0.1 * sin(uTime * 27.0 + vWorldPos.y * 3.0);
        float drop = step(0.985, fract(sin(floor(uTime * 9.0) * 5.31 + 0.7) * 43758.5));

        float glow = 0.46 + rim * 1.5 + fresnel * 0.55 + band * 0.4 + band2 * 0.16 + grid * 0.32;
        vec3 col = mix(uColorA, uColorB, clamp(rim * 0.9 + fresnel * 0.35 + grid * 0.22 + band * 0.22, 0.0, 1.0));
        col *= glow * scan * fine * uIntensity * (1.0 - drop * 0.55) * flick;

        float alpha = clamp(0.5 + rim * 0.34 + fresnel * 0.08 + grid * 0.17 + band * 0.13, 0.0, 0.96) * (1.0 - drop * 0.65);
        gl_FragColor = vec4(col, alpha);
      }
    `,transparent:!0,blending:Vn,depthWrite:!1,side:vt,toneMapped:!1,fog:!1}),o=new Dt({color:new Pe(8382719).multiplyScalar(1.2),transparent:!0,opacity:.52,blending:sn,depthWrite:!1,toneMapped:!1,fog:!1,side:vt}),r=new V(J_(),s);r.renderOrder=6,e.add(r);let a=new nt;a.position.set(2.1,0,0),e.add(a);let c=new V(new Si(.55,2.2,22,1,!0),s);c.rotation.z=-Math.PI/2,c.scale.set(.82,1,1),c.position.set(1.1,0,0),a.add(c);let l=[[1.72,.06],[2.25,.95],[2.78,1.58],[2.77,.92],[3.12,.34],[2.82,.12],[2.74,-.56],[2.36,-1.08],[1.78,-.1]],h=new V(Gh(l),s);h.position.set(.05,0,0),h.renderOrder=6,a.add(h);let f=new V(Vh(l,[[[1.8,.05],[2.3,.72],[2.78,1.5]],[[1.82,-.05],[2.24,-.5],[2.68,-.82]]]),o);f.position.z=.004,f.renderOrder=7,f.castShadow=!1,h.add(f);let u=[[0,.08],[.2,-.45],[.82,-.98],[1.02,-1.16],[.72,-.37],[.32,.1]],d=Gh(u),p=[];for(let C of[-1,1]){let D=new V(d,s);D.position.set(-.55,-.72,C*.8),D.rotation.y=C*.3,D.rotation.x=C*.22,D.rotation.z=-.85,D.renderOrder=6,e.add(D);let N=new V(Vh(u,[[[.12,0],[.5,-.5],[.92,-1.02]],[[.2,0],[.42,-.28],[.66,-.6]]]),o);N.position.z=.004,N.renderOrder=7,N.castShadow=!1,D.add(N),p.push(D)}let y=[[0,0],[.12,.26],[.34,.58],[.46,.66],[.42,.34],[.4,0]],m=new V(Gh(y),s);m.position.set(.5,.86,0),m.renderOrder=6,e.add(m);let g=new V(Vh(y,[[[.04,.02],[.2,.3],[.42,.58]]]),o);g.position.z=.004,g.renderOrder=7,g.castShadow=!1,m.add(g);let x=gt(8844031,1.35);for(let[C,D]of[[-2.25,.48],[-1.5,1.16],[1.15,.8]]){let N=new V(new ut(D,.018,5,44),x);N.rotation.y=Math.PI/2,N.position.x=C,N.scale.y=.82,e.add(N)}let _=[];for(let C of[Math.PI,Math.PI-.32,Math.PI+.32,Math.PI-.62,Math.PI+.62]){let D=[];for(let H=0;H<=28;H++){let Z=-2.35+4.3*H/28;D.push(Wh(Z,C,1.012))}let N=new hn(D,!1,"catmullrom",.2);_.push(new Tn(N,48,.012,4,!1))}for(let C of[-2.55,-.65,.2,.9,1.55,1.95]){let D=Math.max(.12,Xh(C)*1.018),N=new ut(D,.011,5,40);N.rotateY(Math.PI/2),N.scale(1,.82,1),N.translate(C,0,0),_.push(N)}for(let C of[-2.15,-1.75,-1.35,-.95,-.55,-.15,1.2,1.55,1.9]){let D=Xh(C)*1.012,N=ci((C+2.85)/5.2,0,1),H=D*.74-.06*Math.sin(Math.PI*N),Z=new Ie(.3,.05,.42);Z.rotateZ(Math.atan2(Wh(C+.15,0,1.012).y-Wh(C-.15,0,1.012).y,.3)),Z.translate(C,H+.035,0),_.push(Z)}for(let C of[-2.45,1.95]){let D=Xh(C)*1.2,N=new ut(D,.012,5,44);N.rotateY(Math.PI/2),N.scale(1,.84,1),N.translate(C,0,0),_.push(N)}for(let C of[-1,1]){let D=new ut(.135,.016,5,18);D.translate(-1.92,.15,C*1.105),_.push(D)}let v=new V(fn(_,!1),o);v.name="whale-holo-detail",v.renderOrder=7,v.castShadow=!1,v.receiveShadow=!1,e.add(v);let P=new V(new ft(.66,.227),vs(hr("BIO-SCAN // 08","MASS 42T \xB7 SIGNAL STABLE"),{intensity:1.25,additive:!0,opacity:.82,flicker:.22,scan:.3,seed:118}));P.position.set(-1.25,.62,1.12),P.rotation.y=.18,P.renderOrder=8,P.layers.set(1),P.castShadow=!1,e.add(P);let S=gt(14679551,5);for(let C of[-1,1]){let D=new V(new at(.095,12,9),S);D.position.set(-1.92,.15,C*1.08),e.add(D);let N=new hn([new w(-2.72,-.06,C*.36),new w(-2.38,-.3,C*.78),new w(-1.8,-.43,C*1),new w(-1.18,-.38,C*1.1)]),H=new V(new Tn(N,20,.018,5,!1),gt(10483455,2.2));e.add(H)}let A=$t(2871295,26,.11,{renderOrder:1});A.position.set(.5,.4,-1.2),e.add(A);let T=$t(5920255,18,.07,{renderOrder:1});T.position.set(1.5,-.6,.5),e.add(T);let z=Wt(808),b=170,E=new Float32Array(b*3);for(let C=0;C<b;C++)E[C*3]=z.range(-20,22),E[C*3+1]=z.range(-9,11),E[C*3+2]=z.range(-7,7);let O=new xt;O.setAttribute("position",new Ut(E,3));let U=new Nr({map:Xi(),color:new Pe(7138559),size:.42,sizeAttenuation:!0,transparent:!0,opacity:.8,blending:sn,depthWrite:!1,toneMapped:!1}),B=new us(O,U);return B.position.copy(t),B.layers.set(1),i.add(B),_n((C,D)=>{n.uTime.value=D,e.position.y=t.y+Math.sin(D*.42)*.95+Math.sin(D*.91)*.28,e.position.x=t.x+Math.sin(D*.26)*.8,e.rotation.z=.1+Math.sin(D*.37)*.035,e.rotation.y=.08+Math.sin(D*.22)*.035,a.rotation.z=.22+Math.sin(D*1.15)*.17,a.rotation.y=Math.sin(D*.84)*.12,p[0].rotation.z=-.85+Math.sin(D*1.02)*.12,p[1].rotation.z=-.85-Math.sin(D*1.02+.6)*.12,B.rotation.y=D*.015,B.position.y=t.y+Math.sin(D*.42)*.6,U.opacity=.65+Math.sin(D*1.7)*.12}),{whale:e,holoUniforms:n,tail:a}}function j_(){if(Xa)return Xa;let i=512,e=128,t=Rn(i,e),n=t.getContext("2d");n.clearRect(0,0,i,e);let s=n.createLinearGradient(0,0,i,0);s.addColorStop(0,"rgba(255,255,255,0.95)"),s.addColorStop(.06,"rgba(255,255,255,0.8)"),s.addColorStop(.28,"rgba(255,255,255,0.3)"),s.addColorStop(.62,"rgba(255,255,255,0.08)"),s.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=s,n.fillRect(0,0,i,e),n.globalCompositeOperation="destination-in";let o=n.createLinearGradient(0,0,0,e);return o.addColorStop(0,"rgba(0,0,0,0)"),o.addColorStop(.3,"rgba(0,0,0,0.8)"),o.addColorStop(.5,"rgba(0,0,0,1)"),o.addColorStop(.7,"rgba(0,0,0,0.8)"),o.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=o,n.fillRect(0,0,i,e),Xa=An(t),Xa}function ev(i){let e=new nt,t=new At({color:1451582,roughness:.32,metalness:.82}),n=new At({color:2833756,roughness:.28,metalness:.85}),s=new At({color:662579,roughness:.08,metalness:.6,emissive:new Pe(i),emissiveIntensity:.7}),o=gt(i,4.5),r=gt(i,2.2),a=new V(new Ce(4.6,.48,1,3,.2),t);a.position.set(-.15,0,0),e.add(a);let c=new V(new at(.45,16,10),t);c.scale.set(2.1,.72,.94),c.position.set(-2.35,0,0),e.add(c);let l=new V(new at(.28,14,9),s);l.scale.set(1.65,.7,.82),l.position.set(-.95,.26,0),e.add(l),Me(e,t,3.4,.06,.2,-.05,.255,0);for(let C of[-1,1]){Me(e,n,3.5,.05,.05,-.1,.08,C*.505);for(let D=0;D<3;D++)Me(e,n,.26,.026,.03,.7+D*.14,.05,C*.515);Me(e,t,.42,.1,.08,-1.45,0,C*.52),Me(e,n,.34,.02,.03,-1.45,.045,C*.565)}let h=new V(new ut(.41,.018,5,28),n);h.rotation.y=Math.PI/2,h.scale.y=.76,h.position.x=-2.1,e.add(h);for(let C of[-1.25,-.72]){let D=Math.sqrt(Math.max(0,1-Math.pow((C+.95)/.462,2))),N=.28*.82*D,H=.28*.7*D,Z=[];for(let k=0;k<=10;k++){let ce=-Math.PI/2+Math.PI*k/10;Z.push(new w(C,.26+H*Math.cos(ce),N*Math.sin(ce)))}Fu(e,n,Z,.018,5,14,!1)}{let C=[];for(let D=0;D<=8;D++){let N=-1.36+.8*D/8,H=Math.sqrt(Math.max(0,1-Math.pow((N+.95)/.462,2)));C.push(new w(N,.26+.196*H,0))}Fu(e,n,C,.016,5,16,!1)}let f=new Gi;f.moveTo(-1.15,.35),f.lineTo(-.35,3.1),f.lineTo(1.85,2.75),f.lineTo(1.25,.35),f.closePath();let u=new Fr(f,{depth:.06,bevelEnabled:!0,bevelSegments:1,bevelSize:.012,bevelThickness:.012,curveSegments:1});u.translate(0,0,-.03);let d=new At({color:1121584,roughness:.34,metalness:.8,side:vt});for(let C of[1,-1]){let D=new V(u,d);D.rotation.x=Math.PI/2,D.scale.y=C,D.position.y=-.06,e.add(D);for(let Z of[1,1.7,2.4]){let k=-1.15+(Z-.35)*.29090909090909095,ce=1.25+(Z-.35)*(.6/2.4);Me(e,n,ce-k-.12,.028,.055,(k+ce)/2,-.012,C*Z)}Me(e,n,.07,.035,2.864,-.75,-.012,C*1.725,0,C*.283,0),Me(e,t,.05,.03,2.474,1.55,-.012,C*1.55,0,C*.245,0);let N=new V(new Ie(2.1,.035,.07),r);N.position.set(.15,-.008,C*2.9),N.rotation.y=C*-.25,e.add(N),Me(e,n,.16,.05,.14,.75,0,C*2.92);let H=$t(C>0?16724804:4521881,.95,.8);H.position.set(.75,.03,C*2.96),e.add(H)}let p=new Gi;p.moveTo(1.15,.25),p.lineTo(1.9,.95),p.lineTo(2.1,.28),p.closePath();let y=new Fr(p,{depth:.05,bevelEnabled:!0,bevelSegments:1,bevelSize:.01,bevelThickness:.01,curveSegments:1});y.translate(0,0,-.025);let m=new V(y,d);m.position.set(.1,.15,0),e.add(m),Me(e,n,1.03,.045,.06,1.625,.75,0,0,0,.75),Me(e,t,.85,.07,.12,1.65,.36,0);let g=new ke(.21,.24,1.65,12);g.rotateZ(Math.PI/2);let x=new ke(.16,.2,.18,14);x.rotateZ(Math.PI/2);let _=new ut(.225,.022,6,18);_.rotateY(Math.PI/2);let v=new ut(.195,.024,6,18);v.rotateY(Math.PI/2);let P=new ke(.18,.2,.06,14);P.rotateZ(Math.PI/2);let S=[];for(let C of[-1,1]){let D=new V(g,n);D.position.set(1.5,-.07,C*.85),e.add(D);let N=new V(x,o);N.position.set(2.42,-.07,C*.85),e.add(N);let H=new V(_,n);H.position.set(.69,-.07,C*.85),e.add(H);let Z=new V(P,t);Z.position.set(.665,-.07,C*.85),e.add(Z);let k=new V(v,n);k.position.set(2.52,-.07,C*.85),e.add(k);for(let G=0;G<3;G++)Me(e,n,.14,.022,.16,1.02+G*.14,.145,C*.85);Me(e,n,.95,.17,.2,1.3,.2,C*.85),Me(e,n,1,.05,.26,1.3,.155,C*.85);let ce=$t(i,2.7,.9);ce.position.set(2.75,-.07,C*.85),e.add(ce),S.push(ce)}for(let C of[-1,1]){Me(e,n,1.15,.05,.07,-.05,-.34,C*.28),Me(e,n,.22,.05,.07,-.63,-.315,C*.28,0,0,-.35),Me(e,n,.22,.05,.07,.53,-.315,C*.28,0,0,.35);for(let D of[-.32,.22])Me(e,n,.05,.14,.05,D,-.285,C*.28)}Me(e,t,.56,.16,.3,-.5,-.31,0);let A=new V(new at(.075,10,7),o);A.scale.y=.6,A.position.set(-.5,-.4,0),e.add(A),Me(e,n,.22,.05,.18,.9,.27,0),Me(e,t,.04,.36,.12,.9,.44,0),Me(e,r,.05,.035,.05,.9,.63,0);let T=new V(new ke(.012,.018,.42,5),n);T.position.set(-1.55,.45,-.15),T.rotation.z=.18,e.add(T);let z=$t(16724804,1.3,.8);z.position.set(2,.34,0),e.add(z);let b=new Dt({map:j_(),color:new Pe(i).multiplyScalar(1.7),transparent:!0,opacity:.72,blending:sn,depthWrite:!1,side:vt,toneMapped:!1,fog:!1}),E=30,O=new ft(E,3.2),U=new V(O,b);U.position.set(2.55+E/2,-.05,0),U.layers.set(1),U.userData.trail=!0,U.userData.noBounds=!0,e.add(U);let B=new V(O,b);return B.rotation.x=Math.PI/2,B.position.set(2.55+E/2,-.07,0),B.layers.set(1),B.userData.trail=!0,B.userData.noBounds=!0,e.add(B),Cn(e,{name:"craft"}),e.scale.setScalar(.82),{group:e,glowSprites:S,trailMat:b}}function tv(i){let e=Wt(9917),n=[{start:[-84,71,-92],end:[88,76,-108],speed:25,phase:.12,color:5564671},{start:[91,63,-68],end:[-88,68,-86],speed:21,phase:.58,color:16754250},{start:[-75,88,-150],end:[76,83,-162],speed:24,phase:.38,color:6744319},{start:[10,60,-54],end:[96,72,-126],speed:18,phase:.72,color:16734158},{start:[-104,59,-154],end:[-18,68,-68],speed:17,phase:.84,color:16756826},{start:[89,79,-146],end:[8,71,-62],speed:16,phase:.24,color:6220287}].map(s=>{let{group:o,glowSprites:r,trailMat:a}=ev(s.color);qr(o,1),i.add(o);let c=new w(...s.start),l=new w(...s.end);return{cfg:s,group:o,glowSprites:r,trailMat:a,start:c,end:l}});return _n((s,o)=>{for(let r of n){let{cfg:a,group:c,start:l,end:h}=r,f=l.distanceTo(h),u=((a.phase+o*a.speed/f)%1+1)%1;c.position.lerpVectors(l,h,u);let d=h.x-l.x,p=h.z-l.z;c.rotation.y=Math.atan2(p,-d),c.rotation.z=Math.sin(o*.5+a.phase*8)*.1,c.position.y+=Math.sin(o*.9+a.phase*12)*.3;let y=.86+.14*Math.sin(o*26+a.phase*30)*Math.sin(o*7.3+a.phase);for(let m of r.glowSprites)m.material.opacity=.72+.2*y;r.trailMat.opacity=.56+.16*y}}),n}function Wu(i){let e=new nt;e.name="transit",i.add(e);let t=$_(e),n=K_(e),s=Q_(e),o=tv(e);return{group:e,guideway:t,bridge:n,whale:s,flyers:o}}var W_,ku,kx,Va,Gx,Vx,Bu,kh,Wx,Xx,Yx,qx,Xa,Xu=zt(()=>{Vt();Ua();Ha();Yi();Jr();Ga();W_=new w(0,0,1),ku=new w(0,1,0),kx=new w(1,0,0),Va=new w,Gx=new w,Vx=new w,Bu=new w,kh=new w,Wx=new w,Xx=new w,Yx=new rn,qx=new tt;Xa=null});function Pt(i,e=.6,t=.15){let n=`${i}:${e}:${t}`;return Zh.has(n)||Zh.set(n,new At({color:i,roughness:e,metalness:t})),Zh.get(n)}function nv(i){return $h.has(i)||$h.set(i,new At({color:i,roughness:.78,metalness:.08,side:vt})),$h.get(i)}function iv(){if(qa)return qa;let i=Rn(128,128),e=i.getContext("2d"),t=e.createRadialGradient(64,64,4,64,64,64);return t.addColorStop(0,"rgba(0,0,0,0.8)"),t.addColorStop(.45,"rgba(0,0,0,0.5)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),qa=An(i),qa}function Kh(i,e,t,n,s,o,r=0,a=.62){let c=new nt;c.position.set(e,t,n),c.rotation.y=r;let l=new ft(s,o),h=new Dt({map:iv(),color:0,transparent:!0,opacity:a,depthWrite:!1,toneMapped:!1}),f=new V(l,h);return f.rotation.x=-Math.PI/2,f.layers.set(1),c.add(f),c.layers.set(1),i.add(c),c}function kt(i,e,t,n,s=10){let r=new w().subVectors(e,i).length(),a=new V(new ke(t,t,r,s),n);return Ah(a,i,e),a}function Ai(i,e,t,n,s,o,r,a=10){Jh.subVectors(t,e),Yu.copy(e).addScaledVector(Jh,n);let c=new V(new ut(s,o,4,a),r);return c.position.copy(Yu),c.quaternion.setFromUnitVectors(Zu,Jh.normalize()),i.add(c),c}function Ji(i,e,t,n,s=10,o=5){let r=new hn(e),a=new V(new Tn(r,s,t,o,!1),n);return i.add(a),a}function qu(i={}){let{hero:e=!1,bodyColor:t=1057085,accent:n=se.cyan,rider:s=e,deliveryBox:o=e,kickstand:r=!1,kickstandLean:a=0}=i,c=new nt,l=[],h=Pt(329483,.86,.02),f=new At({color:2898510,roughness:.26,metalness:.92}),u=new At({color:t,roughness:.24,metalness:.72}),d=new At({color:659739,roughness:.34,metalness:.64}),p=new At({color:1910840,roughness:.42,metalness:.82}),y=new At({color:10071494,roughness:.18,metalness:.96}),m=new At({color:461586,roughness:.68,metalness:.08}),g=gt(n,3.2),x=gt(16720436,e?4.2:1.6),_=gt(16753980,e?2.8:.9),v=gt(15924223,e?4.5:.8),P=gt(n,2.8),S=Pt(1186341,.42,.82),A=Pt(791065,.84,.03),T=Pt(8293276,.28,.92),z=Pt(1581617,.62,.12),b=Pt(1778994,.52,.78),E=Pt(659479,.62,.1),O=Pt(791067,.52,.42),U=Pt(10465989,.4,.3),B=new Dt({color:7723519,toneMapped:!1,side:vt}),C=(M,j=0,fe=0,te=0,ve=0,De=0,Ee=0)=>{let L=M.isMesh?M:new V(M,d);return L.position.set(j,fe,te),L.rotation.set(ve,De,Ee),c.add(L),L},D=(M,j=.23,fe=!1)=>{let te=new nt,ve=new V(new ut(M*.7,M*.3,14,32),h);ve.rotation.y=Math.PI/2,ve.scale.z=j/.26,te.add(ve);let De=new ut(M*.86,M*.028,5,26);for(let ze of[-1,1]){let Te=new V(De,A);Te.rotation.y=Math.PI/2,Te.position.x=ze*j*.4,te.add(Te)}let Ee=new Ie(j*.52,M*.05,M*.12),L=14;for(let ze=0;ze<L;ze++){let Te=ze/L*fi,rt=new V(Ee,A);rt.position.set(0,Math.cos(Te)*M*.982,Math.sin(Te)*M*.982),rt.rotation.x=Te,te.add(rt)}let R=new V(new ke(M*.42,M*.42,j*.66,24,1,!0),f);R.rotation.z=Math.PI/2,te.add(R);let $=new ut(M*.42,M*.025,5,26);for(let ze of[-1,1]){let Te=new V($,f);Te.rotation.y=Math.PI/2,Te.position.x=ze*j*.33,te.add(Te)}let he=new V(new ke(M*.17,M*.17,j*.5,14),f);he.rotation.z=Math.PI/2,te.add(he);let me=new V(new ke(M*.085,M*.085,j*.66,10),y);me.rotation.z=Math.PI/2,te.add(me);let ue=new V(new ke(M*.05,M*.05,j+.16,8),S);ue.rotation.z=Math.PI/2,te.add(ue);let Se=new ke(M*.085,M*.085,.03,6);for(let ze of[-1,1]){let Te=new V(Se,y);Te.rotation.z=Math.PI/2,Te.position.x=ze*(j*.5+.06),te.add(Te)}let we=new Ie(.044,M*.36,.034);for(let ze=0;ze<5;ze++){let Te=new V(we,f);Te.position.y=M*.28,Te.rotation.x=ze/5*Math.PI,te.add(Te)}let be=new Ie(.028,M*.3,.026);for(let ze=0;ze<5;ze++){let Te=new V(be,S);Te.position.y=M*.28,Te.rotation.x=ze/5*Math.PI+Math.PI/5,te.add(Te)}let $e=j*.28,xe=new V(new ke(M*.32,M*.32,.012,26),T);xe.rotation.z=Math.PI/2,xe.position.x=$e,te.add(xe);let Ue=new V(new ut(M*.325,M*.016,4,26),T);Ue.rotation.y=Math.PI/2,Ue.position.x=$e,te.add(Ue);let Ze=new V(new ut(M*.18,M*.026,4,18),f);if(Ze.rotation.y=Math.PI/2,Ze.position.x=$e,te.add(Ze),fe){let ze=new V(new ke(M*.26,M*.26,.022,20),T);ze.rotation.z=Math.PI/2,ze.position.x=-j*.26,te.add(ze)}return Cn(te,{name:"bike-wheel"}),te},N=D(.43,.27,!0);N.position.set(0,.43,.58),c.add(N),l.push(N);let H=D(.415,.2);H.position.set(0,.415,-.86),c.add(H),l.push(H);let Z=(M,j,fe,te)=>{let ve=te*.28+.012,De=M+fe*.24,Ee=j-fe*.19;C(new Ce(.06,.13,.09,1,.02),ve,De,Ee,.62).material=f,C(new Ie(.066,.025,.06),ve,De+.04,Ee).material=g,C(new ke(.016,.016,.075,8),ve,De-.045,Ee+.01,0,0,Math.PI/2).material=y};Z(.43,.58,.43,.27),Z(.415,-.86,.415,.2);let k=C(new Ie(.075,.11,1.05),-.19,.52,.25),ce=C(new Ie(.075,.11,1.05),.19,.52,.25);k.rotation.x=.09,ce.rotation.x=.09,C(new Ie(.08,.08,.95),-.25,.5,.14),C(new ke(.025,.025,.95,8),-.28,.48,.3,Math.PI/2),C(new ke(.017,.017,.86,6),-.29,.61,.17,Math.PI/2).material=S,C(new Ce(.04,.055,.74,1,.018),-.295,.555,.34).material=S,C(new Ce(.09,.1,.12,1,.02),-.255,.53,.79).material=S;for(let M of[-1,1])C(new ke(.07,.07,.035,12),M*.235,.525,.22,0,0,Math.PI/2).material=S,C(new Ie(.04,.045,.16),M*.22,.52,.72).material=S;let G=new V(new Ce(.48,.44,.58,3,.1),p);C(G,0,.7,-.06);for(let M of[-1,1]){let j=new V(new ke(.16,.18,.06,18),y);C(j,M*.265,.7,-.02,0,0,Math.PI/2);let fe=new V(new ke(.055,.055,.07,10),f);C(fe,M*.305,.7,-.02,0,0,Math.PI/2)}C(new Ie(.38,.34,.16),0,.86,.33,-.35),C(new Ie(.1,.58,.12),0,.72,-.5,.28),C(new Ie(.44,.09,.5),0,.51,-.22);for(let M=0;M<5;M++)C(new Ie(.52,.018,.36),0,.545+M*.065,-.02).material=b;for(let M of[-1,1]){for(let[j,fe]of[[.56,-.27],[.56,.15],[.84,-.27],[.84,.15]])C(new ke(.02,.02,.04,6),M*.268,j,fe,0,0,Math.PI/2).material=y;for(let j=0;j<3;j++){let fe=.4+j/3*fi;C(new ke(.016,.016,.03,6),M*.302,.7+Math.cos(fe)*.11,-.02+Math.sin(fe)*.11,0,0,Math.PI/2).material=y}}C(new ke(.03,.03,.04,8),0,.47,.12).material=y,C(new Ie(.36,.28,.06),0,.78,-.6,.16);for(let M=0;M<3;M++)C(new Ie(.3,.03,.02),0,.7+M*.075,-.635,.16).material=g;for(let M=0;M<5;M++)C(new Ie(.014,.22,.012),-.12+M*.06,.78,-.629,.16).material=S;for(let M of[-1,1])C(new Ce(.06,.3,.34,1,.025),M*.215,.8,-.55,.16).material=u,C(new Ie(.012,.06,.2),M*.249,.84,-.55,.16).material=g;let ae=new V(new at(.35,26,16),u);C(ae,0,1.03,-.22,0,0,0),ae.scale.set(1,.82,1.68),C(new V(new ke(.065,.065,.035,14),f),0,1.327,-.28),C(new ut(.075,.013,5,18),0,1.328,-.28,Math.PI/2),C(new Ie(.03,.022,.06),.075,1.332,-.28).material=y;for(let M of[-1,1])C(new Ie(.018,.06,.74),M*.29,1.03,-.25,.08,0,M*-.22).material=g;Ji(c,[new w(0,1.232,-.65),new w(0,1.3,-.45),new w(0,1.322,-.28),new w(0,1.315,-.08),new w(0,1.278,.1),new w(0,1.247,.18)],.02,z,12,5);for(let M of[-1,1])C(new Ce(.05,.12,.2,1,.022),M*.3,.925,.06).material=z;let F=new V(new Ce(.39,.14,.7,3,.07),m);C(F,0,1.11,.3);let W=new V(new Ce(.32,.21,.52,3,.08),u);C(W,0,1.06,.7,-.1),C(new V(new Ce(.29,.07,.5,2,.03),h),0,.86,.72,.06);for(let M of[-1,1])C(new Ie(.01,.045,.62),M*.197,1.105,.3).material=z,C(new Ie(.012,.07,.16),M*.163,1.058,.78,-.1).material=S;C(new Ie(.4,.016,.05),0,1.186,.34).material=z,C(new Ie(.24,.013,.07),0,.956,.88,-.1).material=g,C(new Ce(.31,.09,.055,1,.022),0,1.11,.955).material=S,C(new Ie(.27,.055,.045),0,1.11,.985).material=x;for(let M of[-1,1])C(new at(.035,10,8),M*.32,1.02,.93).material=_,C(new Ce(.06,.06,.07,1,.02),M*.32,1.02,.9).material=O,C(new Ie(.05,.035,.05),M*.2,.93,.98).material=f,c.add(kt(new w(M*.27,1.035,.955),new w(M*.31,1.025,.925),.01,S,6));let ne=new Dt({map:Su(),toneMapped:!1,color:new Pe(.92,.92,.92),side:vt}),J=C(new Ce(.39,.2,.022,1,.025),0,.842,.992,-.12);J.material=S;let Re=C(new ft(.34,.17),0,.838,1.015,-.12);Re.material=ne,C(new Ie(.37,.045,.045),0,.935,.995,.08);for(let M of[-1,1])C(new ke(.012,.012,.02,6),M*.14,.87,1.025,Math.PI/2).material=y;if(e){let M=$t(16720436,1.4,.6);M.position.set(0,1.1,1.05),c.add(M)}c.add(kt(new w(.18,.58,.05),new w(.29,.5,.55),.055,f)),c.add(kt(new w(.29,.5,.55),new w(.33,.56,1),.075,f)),c.add(kt(new w(.33,.56,1),new w(.335,.575,1.12),.09,y)),c.add(kt(new w(-.18,.56,.08),new w(-.27,.52,.95),.045,f));let ie=C(new ma(.074,16),.336,.575,1.125,0,0,0);ie.material=Pt(132104,.9,.1);{let M=new w(.29,.5,.55),j=new w(.33,.56,1),fe=new w(.335,.575,1.12);Ai(c,M,j,.12,.083,.011,S,14),Ai(c,M,j,.88,.085,.011,S,14),Ai(c,j,fe,.6,.099,.012,y,14),C(new Ce(.09,.02,.34,1,.01),.372,.645,.77,-.13).material=S;for(let te of[.65,.89])C(new Ie(.03,.04,.035),.36,.615,te).material=S;C(new Ce(.03,.16,.05,1,.012),.315,.68,.86).material=S}for(let M of[-1,1])C(new ke(.025,.025,.2,8),M*.34,.415,.18,0,0,Math.PI/2),C(new Ce(.045,.15,.13,1,.02),M*.25,.395,.175).material=S,C(new Ce(.02,.1,.16,1,.01),M*.3,.48,.18).material=S,C(new ke(.03,.03,.035,8),M*.442,.415,.18,0,0,Math.PI/2).material=h,c.add(kt(new w(M*.32,.39,.09),new w(M*.42,.33,.015),.011,y,6)),C(new ke(.018,.018,.055,8),M*.425,.33,.012,0,0,Math.PI/2).material=h;for(let M of[-1,1]){c.add(kt(new w(M*.13,1,-.65),new w(M*.13,.44,-.86),.038,y)),c.add(kt(new w(M*.13,.72,-.75),new w(M*.13,.38,-.87),.052,f));let j=new w(M*.13,1,-.65),fe=new w(M*.13,.44,-.86);Ai(c,j,fe,.33,.054,.014,S,12),Ai(c,j,fe,.42,.056,.018,h,12),C(new ke(.04,.04,.035,10),M*.13,1.015,-.644).material=y,C(new Ce(.07,.08,.1,1,.02),M*.155,.42,-.86).material=S,C(new ke(.028,.028,.03,8),M*.19,.42,-.86,0,0,Math.PI/2).material=y,c.add(kt(new w(M*.14,.64,-.79),new w(M*.155,.84,-.61),.011,S,6))}C(new V(new Ce(.32,.08,.58,2,.06),u),0,.86,-.84,.08),C(new Ie(.2,.012,.06),0,.92,-1.05,.08).material=g,C(new Ce(.34,.05,.11,1,.02),0,.985,-.662,-.36).material=d,C(new Ce(.34,.055,.12,1,.02),0,.815,-.718,-.36).material=d,c.add(kt(new w(0,.83,-.71),new w(0,.99,-.658),.062,S,12));for(let M of[-1,1])C(new ke(.017,.017,.045,6),M*.17,.985,-.662,0,0,Math.PI/2).material=y,C(new ke(.017,.017,.045,6),M*.17,.815,-.718,0,0,Math.PI/2).material=y;C(new V(new Ce(.4,.44,.28,3,.1),u),0,1.06,-.82,.22),C(new Ie(.28,.08,.05),0,1.22,-.93,.25).material=g;let ye=C(new at(.105,16,10),0,1.02,-1,0,0,0);ye.scale.set(1.1,1,.62),ye.material=v,C(new ut(.113,.018,5,22),0,1.02,-.997).material=S;for(let M of[-1,1])C(new at(.026,8,6),M*.207,1.05,-.9).material=_,C(new Ce(.03,.05,.06,1,.012),M*.2,1.05,-.875).material=O;if(e){let M=$t(15202559,1.9,.7);M.position.set(0,1.02,-1.08),c.add(M)}c.add(kt(new w(-.4,1.28,-.79),new w(.4,1.28,-.79),.025,f));for(let M of[-1,1])c.add(kt(new w(M*.28,1.28,-.8),new w(M*.4,1.31,-.79),.036,h)),c.add(kt(new w(M*.34,1.3,-.8),new w(M*.46,1.42,-.8),.014,f)),C(new V(new Ce(.15,.085,.035,2,.03),d),M*.46,1.45,-.81,0,M*.18,0),C(new ft(.115,.055),M*.46,1.45,-.79,0,0,0).material=B,C(new ke(.034,.034,.04,10),M*.425,1.285,-.79,0,0,Math.PI/2).material=y,c.add(kt(new w(M*.3,1.285,-.765),new w(M*.43,1.26,-.72),.009,y,6)),C(new at(.014,6,5),M*.43,1.26,-.72).material=y,C(new Ce(.055,.055,.08,1,.02),M*.3,1.315,-.755).material=S,C(new ke(.03,.03,.035,10),M*.3,1.35,-.755).material=h,C(new at(.024,6,5),M*.34,1.3,-.8).material=S,c.add(kt(new w(M*.12,1.12,-.72),new w(M*.17,1.275,-.78),.022,S,8)),Ji(c,[new w(M*.29,1.25,-.79),new w(M*.27,1.2,-.87),new w(M*.18,1.14,-.9),new w(M*.12,1.08,-.92)],.007,E,10,4);C(new Ie(.24,.035,.12),0,1.35,-.78,-.35),C(new Ie(.18,.012,.075),0,1.376,-.783,-.35).material=gt(6940159,1.6);let _e=new Ti({color:7125224,roughness:.08,metalness:.2,transparent:!0,opacity:.26,side:vt,depthWrite:!1});C(new V(new ft(.42,.42),_e),0,1.38,-.93,-.38);for(let M of[-1,1])C(new Ie(.035,.04,.03),M*.17,1.2,-.87,-.38).material=S;if(C(new Ie(.36,.045,.85),0,.27,.15).material=P,C(new Ie(.1,.035,.6),.32,.34,.12).material=P,o){let M=Lh("rear"),j=Lh("side"),fe=new At({map:M,emissiveMap:M,emissive:16777215,emissiveIntensity:.42,roughness:.58,metalness:.1}),te=new At({map:j,emissiveMap:j,emissive:16777215,emissiveIntensity:.36,roughness:.6,metalness:.1}),ve=[te,te,d,d,fe,te],De=new Ie(.82,.74,.72),Ee=new V(De,ve);C(Ee,0,1.62,.69,-.02,0,0);for(let L of[-1,1])for(let R of[-1,1]){C(new Ce(.05,.78,.05,1,.02),L*.41,1.62,.69+R*.36).material=d;for(let $ of[-1,1])C(new Ce(.075,.075,.075,1,.02),L*.402,1.62+$*.368,.69+R*.352).material=S}C(new Ce(.85,.045,.75,1,.02),0,1.988,.69).material=d;for(let L of[-1,1])C(new ke(.022,.022,.12,8),L*.22,1.995,1.045,0,0,Math.PI/2).material=y,C(new Ce(.05,.1,.03,1,.012),L*.27,1.86,1.052).material=S,C(new Ie(.06,.035,.018),L*.27,1.86,1.07).material=y,C(new Ie(.012,.04,.72),L*.421,1.29,.69).material=U;C(new Ie(.84,.04,.012),0,1.29,1.056).material=U,C(new Ie(.76,.055,.62),0,1.22,.62);for(let L of[-1,1]){C(new Ie(.04,.12,.72),L*.3,1.14,.67).material=S,c.add(kt(new w(L*.3,1.2,.96),new w(L*.24,1.08,.8),.012,S,6));for(let R of[.42,.4+.5])C(new ke(.034,.034,.028,10),L*.32,1.258,R).material=h}C(new Ie(.82,.045,.04),0,1.25,.98).material=S}else{C(new Ce(.34,.035,.36,1,.015),0,1.02,.82).material=d,C(new Ie(.12,.025,.012),0,1.04,1.005).material=x;for(let M of[-1,1])c.add(kt(new w(M*.14,1.02,.78),new w(M*.2,.98,.62),.01,S,6))}for(let M of[-1,1])c.add(kt(new w(M*.17,1.11,.5),new w(M*.19,1.17,.86),.012,S,8));c.add(kt(new w(-.19,1.17,.86),new w(.19,1.17,.86),.012,S,8));let K=new V(new ut(.48,.04,5,16,Math.PI*.7),d);K.position.set(0,.43,.58),K.rotation.set(.12*Math.PI,Math.PI/2,0),c.add(K),C(new Ce(.28,.045,.09,1,.02),0,.605,.14,.9).material=S;for(let M of[-1,1])c.add(kt(new w(M*.14,.6,.16),new w(M*.19,.54,.32),.012,S,6));if(s){let M=Pt(527638,.58,.18),j=Pt(461586,.8,.06),fe=Pt(329999,.65,.1),te=Pt(263948,.55,.16),ve=new At({color:529446,roughness:.2,metalness:.7}),De=new Ti({color:397340,roughness:.06,metalness:.7,clearcoat:1}),Ee=new w(0,1.3,.12),L=new w(0,1.8,-.14),R=new w().subVectors(L,Ee),$=R.length();R.normalize();let he=cr(Ee,L,.225,M,12);c.add(he);for(let[Se,we]of[[.38,n],[.62,16777215]]){let be=new V(new ut(.233,.011,5,24),gt(we,Se>.5?1.1:2.2));be.position.copy(Ee).addScaledVector(R,$*Se),be.quaternion.setFromUnitVectors(Zu,R),c.add(be)}C(new ke(.09,.1,.16,12),0,1.88,-.16).material=M,C(new V(new at(.235,24,18),ve),0,2.05,-.2).scale.set(.95,1.02,1.05),C(new V(new at(.238,18,12,Math.PI*.58,Math.PI*.84,Math.PI*.34,Math.PI*.25),De),0,2.05,-.2).scale.set(.95,1.02,1.05),C(new Ie(.24,.032,.022),0,2.075,.036).material=gt(n,2.6),C(new Ie(.065,.11,.02),.08,2,.076,.25).material=gt(n,1.9),C(new Ie(.065,.11,.02),-.08,2,.076,.25).material=gt(n,1.9);for(let[Se,we,be]of[[-.08,2.22,.02],[0,2.235,.06],[.08,2.22,.02]])C(new Ce(.045,.018,.1,1,.009),Se,we,be,.3).material=b;C(new Ce(.205,.07,.09,1,.025),0,1.9,-.33).material=S;for(let Se of[-1,1])C(new Ce(.052,.085,.1,1,.018),Se*.225,2.01,-.18).material=S;C(new ke(.007,.007,.22,6),.24,2.17,-.17,0,0,.12).material=S,C(new at(.014,6,5),.253,2.28,-.17).material=g,Ji(c,[new w(0,1.33,-.055),new w(0,1.55,-.205),new w(0,1.75,-.295)],.0075,z,10,4),C(new Ce(.105,.085,.05,1,.02),.13,1.43,-.175,.25).material=z;for(let Se of[-1,1]){let we=new w(Se*.24,1.75,-.1),be=new w(Se*.33,1.52,-.39),$e=new w(Se*.38,1.29,-.78);c.add(cr(we,be,.078,M,8)),c.add(cr(be,$e,.066,M,8));let xe=C(new at(.07,10,8),$e.x,$e.y,$e.z);xe.material=fe,xe.scale.set(1.05,.85,1.25),C(new Ce(.17,.085,.185,1,.035),Se*.235,1.755,-.105,.05,0,Se*.06).material=z,C(new at(.086,10,8),be.x,be.y,be.z).material=z,Ai(c,we,be,.9,.079,.011,z,10),Ai(c,be,$e,.88,.069,.011,z,10),Ai(c,be,$e,.97,.071,.006,U,12)}for(let Se of[-1,1]){let we=new w(Se*.16,1.28,.12),be=new w(Se*.32,.93,-.14),$e=new w(Se*.33,.57,.12);c.add(cr(we,be,.105,j,8)),c.add(cr(be,$e,.082,j,8));let xe=C(new V(new Ce(.14,.12,.31,2,.045),te),Se*.34,.5,.17,.08);xe.rotation.y=Se*.12,C(new at(.098,10,8),be.x,be.y,be.z).material=j,C(new Ce(.135,.09,.16,1,.03),Se*.32,.945,-.2,.32).material=z,C(new Ce(.15,.032,.33,1,.015),Se*.34,.456,.17,0,Se*.12,0).material=h,C(new Ce(.143,.065,.075,1,.02),Se*.34,.48,.305,0,Se*.12,0).material=z,C(new Ce(.13,.055,.075,1,.02),Se*.34,.48,.045,0,Se*.12,0).material=z}C(new ut(.19,.035,6,20,Math.PI),0,1.83,-.15,.5,0,0).material=M}if(e){let M=new gs(n,18,5.5,2);M.position.set(0,.38,.25),c.add(M);let j=new gs(16720952,10,4.5,2);j.position.set(0,1.12,1.08),c.add(j)}if(r){let M=Pt(1779255,.4,.8),j=.44,fe=.26,te=a||0,ve=.43*(1-Math.cos(te)),De=-(j*Math.sin(te)+ve)/Math.cos(te),Ee=new w(.145,.445,.2),L=new w(j,De+.022,fe);C(new Ce(.075,.12,.11,1,.025),.115,.47,.2).material=S,C(new ke(.034,.034,.095,10),.17,.44,.208,0,0,Math.PI/2).material=M,c.add(kt(Ee,L,.022,M,8)),c.add(kt(Ee.clone().lerp(L,.62),L,.015,y,8));for(let R=0;R<5;R++)Ai(c,Ee,L,.1+R*.055,.029,.006,y,10);C(new Ce(.13,.03,.2,1,.012),j,De+.015,fe,0,0,-te).material=h,C(new Ie(.1,.012,.16),j,De+.036,fe,0,0,-te).material=M,C(new Ce(.035,.03,.07,1,.01),j+.075,De+.014,fe,0,0,-te).material=M}return e&&(Ki(N),Ki(H)),Cn(c,{name:"bike-static"}),c.name=e?"courier-bike":"parked-bike",c.userData.wheels=l,c.userData.hero=e,c.userData.baseY=.015,c}function sv(i,e,t){let n=i.userData.baseY??.015;i.position.y=n+Math.sin(t*2.1)*.011+Math.sin(t*5.3)*.004,i.rotation.z=Math.sin(t*1.15)*.006,i.rotation.x=Math.sin(t*.8)*.004;for(let s of i.userData.wheels)s.rotation.x-=e*2.6}function rv(i){let e=qu({hero:!0,bodyColor:1124422,accent:se.cyan});e.position.set(2,.015,28),i.add(e),Kh(i,2,.027,28.05,2.4,4.2,0,.72),Kh(i,2,.031,26.65,1.1,1.4,0,.22);let t=[{x:-19.2,z:-.35,rot:1.05,lean:.11,color:2693944,accent:se.pink},{x:-22.7,z:-11.8,rot:2.2,lean:.12,color:1062216,accent:se.cyan},{x:19.45,z:-2,rot:-.85,lean:-.1,color:2824480,accent:se.amber},{x:21.9,z:-15.2,rot:2.55,lean:.11,color:1122108,accent:se.violet}];for(let n of t){let s=qu({hero:!1,rider:!1,deliveryBox:!1,kickstand:!0,kickstandLean:n.lean,bodyColor:n.color,accent:n.accent});s.position.set(n.x,.165,n.z),s.rotation.y=n.rot,s.rotation.z=n.lean,s.scale.setScalar(.94),i.add(s),Kh(i,n.x,.172,n.z,1.5,2.5,n.rot,.42)}return _n((n,s)=>sv(e,n,s)),{hero:e,parked:t}}function lv(i,e={}){let t=new nt,n=e.radius??i.range(.6,.7),s=e.tint??new Pe(i.pick(av)),o=e.clear??!0,r=e.colored??i.chance(.14),a=Pt(1845045,.32,.86),c=Pt(1713717,.36,.84),l=Pt(462873,.76,.08),h=new V(new ke(.012,.012,1.12,6),a);h.position.y=1.6,t.add(h);let f=new nt;f.position.y=2.1,t.add(f);let u=r?new Ti({color:s,roughness:.28,metalness:.05,transparent:!0,opacity:.52,side:vt,depthWrite:!1,clearcoat:.7,clearcoatRoughness:.15}):new Ti({color:13233407,roughness:.05,metalness:.08,transparent:!0,opacity:.2,side:vt,depthWrite:!1,clearcoat:1,clearcoatRoughness:.04,emissive:new Pe(2049384),emissiveIntensity:.55}),d=new at(n,20,7,0,fi,0,Math.PI/2),p=new V(d,u);p.scale.y=.56,p.renderOrder=4,f.add(p);let y=[],m=8;for(let U=0;U<m;U++){let B=U/m*fi;y.push(0,n*.56,0,Math.cos(B)*n,.005,Math.sin(B)*n)}let g=28;for(let U=0;U<g;U++){let B=U/g*fi,C=(U+1)/g*fi;y.push(Math.cos(B)*n,.004,Math.sin(B)*n,Math.cos(C)*n,.004,Math.sin(C)*n)}let x=new Dr({color:13823999,transparent:!0,opacity:r?.25:.56,depthWrite:!1}),_=new xt;_.setAttribute("position",new je(y,3)),f.add(new la(_,x));let v=n*.56,P=new V(new ut(n,.009,4,40),c);P.rotation.x=Math.PI/2,P.position.y=.006,f.add(P);let S=new at(.018,6,4);for(let U=0;U<m;U++){let B=U/m*fi,C=[];for(let N=0;N<=5;N++){let H=N/5*(Math.PI/2);C.push(new w(Math.cos(B)*n*Math.sin(H),v*Math.cos(H),Math.sin(B)*n*Math.sin(H)))}Ji(f,C,.0055,c,8,4);let D=new V(S,c);D.position.set(Math.cos(B)*n,.006,Math.sin(B)*n),f.add(D)}let A=2.1-.29,T=new V(new ke(.034,.03,.06,12),a);T.position.y=A,t.add(T);let z=new V(new ut(.034,.008,4,14),c);z.rotation.x=Math.PI/2,z.position.y=A+.035,t.add(z);for(let U=0;U<m;U++){let B=U/m*fi,C=new w(Math.cos(B)*n*.46,v*Math.sqrt(1-.46*.46),Math.sin(B)*n*.46),D=new w(0,A-2.1,0);Ji(f,[D,C],.0035,c,4,3)}let b=new V(new Si(.025,.13,8),c);b.position.y=v+.075,f.add(b);for(let U of[2.045,1.83]){let B=new V(new ke(.024,.028,.055,10),a);B.position.y=U,t.add(B)}let E=new V(new ke(.019,.021,.25,12),l);E.position.y=1.12,t.add(E);for(let U of[1.03,1.08,1.13,1.18,1.23]){let B=new V(new ut(.021,.0035,4,12),c);B.rotation.x=Math.PI/2,B.position.y=U,t.add(B)}let O=Ji(t,[new w(0,1.04,0),new w(0,.995,.015),new w(0,.96,.065),new w(0,.953,.13),new w(0,.98,.18)],.014,l,12,6);return O.name="umbrella-crook",Cn(t,{name:"umbrella-static"}),t.rotation.z=i.range(-.07,.07),t.rotation.x=i.range(-.04,.04),t.userData.canopyGroup=f,t.userData.baseTilt=t.rotation.z,t}function cv(i,e={}){let{umbrella:t=e.umbrella??!1,clearUmbrella:n=!0,scale:s=1,longCoat:o=e.longCoat??i.chance(.32),accent:r=e.accent??i.pick([se.cyan,se.pink,se.violet,se.amber]),coatColor:a=e.coatColor??i.pick(ov),hood:c=e.hood??i.chance(.28),backpack:l=e.backpack??i.chance(.35),headColor:h=e.headColor??i.pick([1445903,1905938,986125,2431510])}=e,f=new nt,u=new nt;f.add(u);let d=Pt(a,.78,.08),p=Pt(i.pick([396051,659483,855060]),.84,.04),y=Pt(263949,.55,.14),m=Pt(h,.7,.05),g=gt(r,1.7),x=Pt(329999,.66,.1),_=Pt(725791,.56,.3),v=Pt(7043981,.3,.9),P=Pt(461842,.58,.12),S=Pt(729396,.16,.72),A=.88,T=new nt;T.name="person-body",u.add(T);let z=new V(new On(.185,.42,10,6),d);z.position.y=1.22,T.add(z);let b=new V(new at(.118,10,8),d);if(b.position.set(0,1.7,-.01),T.add(b),c){let _e=new V(new at(.151,14,10,Math.PI*.74,Math.PI*1.52,0,Math.PI*.68),nv(a));_e.position.set(0,1.705,-.035),_e.scale.set(.96,1.07,1.02),T.add(_e)}T.add(new V(new ke(.062,.07,.13,10),m).translateX(0).translateY(1.54).translateZ(-.01));let E=new V(new ut(.135,.033,6,18),d);E.rotation.x=Math.PI/2,E.position.set(0,1.57,-.004),T.add(E);let O=new V(new Ce(.148,.078,.062,1,.025),P);O.position.set(0,1.665,.078),T.add(O);let U=new V(new Ce(.178,.032,.028,1,.012),S);U.position.set(0,1.724,.103),T.add(U);let B=new V(new Ie(.105,.012,.012),v);B.position.set(-.012,1.732,.119),T.add(B);let C=new V(new ke(.034,.036,.04,10),v);C.rotation.z=Math.PI/2,C.position.set(.115,1.706,0),T.add(C);let D=new V(new ke(.006,.006,.2,5),v);if(D.position.set(.133,1.815,-.01),D.rotation.z=-.18,T.add(D),o){let _e=new V(new ke(.195,.3,.58,10,1),d);_e.position.y=.92,T.add(_e);let K=new V(new ut(.3,.012,4,22),_);K.rotation.x=Math.PI/2,K.position.y=.64,T.add(K);let M=new V(new ut(.205,.018,5,22),_);M.rotation.x=Math.PI/2,M.position.y=1.185,T.add(M);let j=new V(new Ce(.065,.05,.025,1,.012),v);j.position.set(0,1.185,.206),T.add(j),Ji(T,[new w(0,1.17,.195),new w(0,.94,.243),new w(0,.68,.297)],.008,_,10,4);for(let fe of[-1,1]){let te=new V(new Ce(.11,.095,.026,1,.02),_);te.position.set(fe*.125,.925,.219),T.add(te)}}Ji(T,[new w(0,1.445,.168),new w(0,1.26,.184),new w(0,1.06,.178)],.0065,_,10,4);let N=new V(new Ce(.022,.045,.018,1,.007),v);N.position.set(0,1.41,.178),T.add(N);for(let _e of[-1,1]){let K=new V(new Ce(.098,.022,.018,1,.008),_);K.position.set(_e*.092,1.283,.165),K.rotation.z=_e*-.1,T.add(K)}let H=new V(new Ie(.045,.34,.018),g);if(H.position.set(0,1.28,-.205),u.add(H),l){let _e=new V(new Ce(.28,.36,.16,2,.045),d);_e.position.set(0,1.26,-.28),T.add(_e);let K=new V(new ut(.06,.011,4,12,Math.PI),_);K.rotation.x=Math.PI/2,K.position.set(0,1.445,-.28),T.add(K);let M=new V(new Ce(.18,.14,.05,1,.025),_);M.position.set(0,1.175,-.367),T.add(M);let j=new V(new Ie(.145,.015,.014),v);j.position.set(0,1.222,-.392),T.add(j);for(let te of[-1,1]){let ve=new V(new Ce(.058,.18,.105,1,.024),d);ve.position.set(te*.157,1.19,-.28),T.add(ve);let De=new V(new Ce(.034,.35,.02,1,.009),_);De.position.set(te*.105,1.31,.168),De.rotation.x=-.045,T.add(De);let Ee=new V(new Ce(.048,.045,.022,1,.01),v);Ee.position.set(te*.105,1.235,.187),T.add(Ee)}let fe=new V(new Ie(.04,.22,.016),g);fe.position.set(0,1.35,-.365),T.add(fe)}let Z=new On(.057,.42,3,7),k=_e=>{let K=new V(new ut(.059,.013,5,14),x);K.rotation.x=Math.PI/2,K.position.y=-.475,_e.add(K);let M=new V(new Ce(.09,.115,.08,1,.03),x);M.position.set(0,-.535,.004),_e.add(M);let j=new V(new Ce(.027,.055,.035,1,.012),x);return j.position.set(0,-.512,.052),_e.add(j),Cn(_e,{name:"person-arm"}),_e},ce=new nt;ce.position.set(-.245,1.47,0),ce.rotation.z=-.1;let G=new V(Z,d);G.position.y=-.27,ce.add(G),k(ce),u.add(ce);let ae=new nt;ae.position.set(.245,1.47,0),ae.rotation.z=.1;let F=new V(Z,d);F.position.y=-.27,ae.add(F),k(ae),u.add(ae);let W=new On(.073,.72,3,7),ne=_e=>{let K=new nt;K.position.set(_e,A,0);let M=new V(W,p);M.position.y=-.435,K.add(M);let j=new V(new ke(.081,.095,.2,10),y);j.position.set(0,-.77,.012),K.add(j);let fe=new V(new Ce(.15,.085,.265,2,.035),y);fe.position.set(0,-.833,.055),K.add(fe);let te=new V(new Ce(.16,.024,.28,1,.01),y);te.position.set(0,-.868,.055),K.add(te);let ve=new V(new Ce(.135,.035,.06,1,.015),y);return ve.position.set(0,-.848,.17),K.add(ve),Cn(K,{name:"person-leg"}),u.add(K),K},J=ne(-.11),Re=ne(.11),ie=null;if(t){ie=lv(i,{clear:n,colored:e.umbrellaColored,tint:e.umbrellaTint,radius:e.umbrellaRadius}),ae.rotation.x=-.86,ae.rotation.z=-.16,ae.updateMatrix();let _e=new w(0,-.535,.004).applyMatrix4(ae.matrix);ie.position.set(_e.x,0,_e.z),ie.rotation.x=0,ie.rotation.z=0,ie.userData.baseTilt=0,u.add(ie),ce.rotation.x=.05,J.rotation.x=.15,Re.rotation.x=-.15}Ki(ce),Ki(J),Ki(Re),ie&&Ki(ie),e.mode!=="static"&&!t&&Ki(ae),Cn(u,{name:"person-body"}),u.scale.setScalar(s*(e.heightScale??1)),u.position.y=0;let ye={root:f,visual:u,leftLeg:J,rightLeg:Re,leftArm:ce,rightArm:ae,umbrellaGroup:ie,hasUmbrella:t,phase:i.range(0,fi),accent:r};return qr(f,1),ye}function hv(i){let e=Wt(77331),t=[],n=new nt;n.name="crowd",i.add(n);let s=c=>{let l=cv(e,c);return l.root.position.set(c.x,c.y,c.z),c.mode==="static"?l.root.rotation.y=c.rot??0:c.mode==="x"?l.root.rotation.y=c.dir>0?Math.PI/2:-Math.PI/2:c.mode==="z"&&(l.root.rotation.y=c.dir>0?0:Math.PI),n.add(l.root),t.push({...l,...c}),l};s({mode:"x",x:-15.4,y:.03,z:23.4,min:-23,max:16,dir:1,speed:.58,umbrella:!0,scale:1.03,longCoat:!0,accent:se.cyan,clearUmbrella:!0}),s({mode:"x",x:-11,y:.03,z:20.6,min:-23,max:16,dir:1,speed:.46,umbrella:!0,scale:.95,accent:se.pink,clearUmbrella:!0,hood:!0}),s({mode:"x",x:1.6,y:.03,z:7.5,min:-19,max:19,dir:-1,speed:.7,umbrella:!0,scale:1.01,accent:se.violet,backpack:!0}),s({mode:"x",x:-11.4,y:.03,z:5.9,min:-19,max:19,dir:1,speed:.78,umbrella:!0,scale:.93,accent:se.amber}),s({mode:"x",x:8.9,y:.03,z:3.6,min:-19,max:19,dir:-1,speed:.64,umbrella:!1,scale:1,hood:!0,longCoat:!0,accent:se.cyan,backpack:!0}),s({mode:"x",x:14,y:.03,z:8.6,min:-19,max:19,dir:1,speed:.55,umbrella:!0,scale:.98,accent:se.pink,clearUmbrella:!0});let o=[[-24.25,14,-1,.86,!0,1,se.cyan],[-24.75,1,1,.8,!0,.95,se.pink],[-25.15,-9,-1,.72,!1,1.02,se.violet],[-25.55,-21.5,1,.83,!0,.97,se.amber],[-24.45,-31,-1,.9,!0,1,se.cyan],[-25.35,-46,1,.77,!0,.95,se.pink],[-24.95,-57,-1,.86,!1,.98,se.violet],[-25.25,-68,1,.9,!0,.96,se.cyan],[-24.65,-84,-1,.95,!0,1,se.amber]];for(let[c,l,h,f,u,d,p]of o)s({mode:"z",x:c,y:.165,z:l,min:-95,max:26,dir:h,speed:f,umbrella:u,scale:d,accent:p,clearUmbrella:!0});let r=[[23.6,13,1,.82,!0,1,se.cyan],[24.1,2.5,-1,.74,!0,.92,se.pink],[24.55,-11,1,.86,!1,1.03,se.cyan],[23.85,-21,-1,.78,!0,.95,se.violet],[24.3,-32.5,1,.92,!0,.98,se.amber],[24.7,-39.5,-1,.7,!1,.97,se.pink],[24,-56,1,.84,!0,.95,se.cyan]];for(let[c,l,h,f,u,d,p]of r)s({mode:"z",x:c,y:.165,z:l,min:-75,max:24,dir:h,speed:f,umbrella:u,scale:d,accent:p,clearUmbrella:!0});let a=[[-19.75,8.3,.55,!0,1.02,se.cyan],[-20.95,7.35,-.25,!0,.95,se.pink],[21.35,-17.2,2.45,!1,1,se.amber],[20.25,-15.9,2,!0,.94,se.violet],[-22.2,-36,.75,!0,.98,se.cyan],[20.6,-35.4,2.8,!0,.96,se.pink]];for(let[c,l,h,f,u,d]of a)s({mode:"static",x:c,y:.165,z:l,rot:h,umbrella:f,scale:u,accent:d,speed:0,longCoat:e.chance(.5),clearUmbrella:!0,phase:e.range(0,fi)});return _n((c,l)=>{for(let h of t){if(h.mode==="static"){let d=Math.sin(l*1.1+h.phase)*.006;h.visual.position.y=d,h.umbrellaGroup&&(h.umbrellaGroup.rotation.z=h.umbrellaGroup.userData.baseTilt+Math.sin(l*.8+h.phase)*.025),h.leftArm.rotation.x=Math.sin(l*.5+h.phase)*.03;continue}h.mode==="x"?(h.root.position.x+=h.dir*h.speed*c,h.dir>0&&h.root.position.x>h.max&&(h.root.position.x=h.min),h.dir<0&&h.root.position.x<h.min&&(h.root.position.x=h.max)):(h.root.position.z+=h.dir*h.speed*c*.72,h.dir>0&&h.root.position.z>h.max&&(h.root.position.z=h.min),h.dir<0&&h.root.position.z<h.min&&(h.root.position.z=h.max)),h.phase+=c*(h.speed*5.2+.5);let f=Math.sin(h.phase)*.52,u=Math.abs(Math.sin(h.phase))*.028;h.visual.position.y=u,h.hasUmbrella?(h.leftLeg.rotation.x=f,h.rightLeg.rotation.x=-f,h.leftArm.rotation.x=-f*.55,h.umbrellaGroup&&(h.umbrellaGroup.rotation.z=h.umbrellaGroup.userData.baseTilt+Math.sin(h.phase*.55+.4)*.035,h.umbrellaGroup.rotation.x=Math.sin(h.phase*.5)*.025)):(h.leftLeg.rotation.x=f,h.rightLeg.rotation.x=-f,h.leftArm.rotation.x=-f*.75,h.rightArm.rotation.x=f*.75)}}),{root:n,people:t}}function $u(i){let e=new nt;e.name="people",i.add(e);let t=rv(e),n=hv(e);return{group:e,bikes:t,crowd:n}}var fi,Zu,tb,Zh,$h,qa,nb,ib,Yu,Jh,ov,av,Ku=zt(()=>{Vt();Ua();Yi();Jr();Ga();fi=Math.PI*2,Zu=new w(0,0,1),tb=new w(0,1,0),Zh=new Map;$h=new Map;qa=null;nb=new w,ib=new w,Yu=new w,Jh=new w;ov=[462102,791586,1380377,1839655,2167311,661276,1118488,1514533],av=[13626111,12313855,15004927,11858175,15916287,14084607]});function dv(i,e,t){let n=new nt;n.name="rain";let s={uTime:{value:0},uScale:{value:900},uOpacity:{value:1},uWind:{value:new le(-1.6,2.2)}},o=(h,f,u,d,p,y,m,g)=>{let x=Wt(g),_=new Float32Array(h*3),v=new Float32Array(h),P=new Float32Array(h);for(let z=0;z<h;z++)_[z*3]=x.range(-f,f),_[z*3+1]=x.range(0,d),_[z*3+2]=x.range(-u,u),v[z]=x.range(14,25),P[z]=x.range(p,y);let S=new xt;S.setAttribute("position",new Ut(_,3)),S.setAttribute("aSpeed",new Ut(v,1)),S.setAttribute("aSize",new Ut(P,1));let A=new bt({uniforms:{uTime:s.uTime,uScale:s.uScale,uOpacity:{value:m},uWind:{value:new le(-f*.05,u*.03)},uHeight:{value:d},uSlant:{value:.32}},vertexShader:fv,fragmentShader:uv,transparent:!0,blending:sn,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}),T=new us(S,A);return T.frustumCulled=!1,T.layers.set(t),T.renderOrder=8,T},r=o(2e3,20,22,36,.5,1.05,.5,9101),a=o(2500,40,42,56,.8,1.6,.25,9102),c=o(1700,80,90,80,1.3,2.6,.1,9103);n.add(r,a,c);let l=new le;return _n((h,f)=>{r.material.uniforms.uTime.value=f,a.material.uniforms.uTime.value=f,c.material.uniforms.uTime.value=f,e.getDrawingBufferSize(l);let u=l.y/(2*Math.tan(Xr.degToRad(i.fov*.5)));r.material.uniforms.uScale.value=u,a.material.uniforms.uScale.value=u,c.material.uniforms.uScale.value=u;let d=Math.max(0,i.position.y-4);r.position.set(i.position.x,d,i.position.z),a.position.set(i.position.x,Math.max(0,i.position.y-14),i.position.z),c.position.set(i.position.x,0,i.position.z)}),n}function gv(){let i=Wt(55221),e=[{x:20.75,y:.25,z:-7.55,count:96,rise:10.5,spread:2.2,drift:[-.5,.85]},{x:9.55,y:.06,z:-19.5,count:56,rise:5.4,spread:1.6,drift:[-.2,-.35]},{x:18.45,y:.22,z:-44,count:72,rise:8.5,spread:1.9,drift:[.35,.3]}],t=e.reduce((f,u)=>f+u.count,0),n=new Float32Array(t*3),s=new Float32Array(t*4),o=new Float32Array(t*4),r=0;for(let f of e)for(let u=0;u<f.count;u++)n[r*3]=f.x+i.range(-.45,.45),n[r*3+1]=f.y+i.range(0,.2),n[r*3+2]=f.z+i.range(-.35,.35),s[r*4]=i(),s[r*4+1]=i.range(.035,.072),s[r*4+2]=i.range(.62,1.3),s[r*4+3]=i.range(1.8,f.spread+2.3),o[r*4]=f.drift[0]+i.range(-.6,.6),o[r*4+1]=f.drift[1]+i.range(-.6,.6),o[r*4+2]=f.rise*i.range(.6,1),o[r*4+3]=i.range(.25,1.3),r++;let a=new xt;a.setAttribute("position",new Ut(n,3)),a.setAttribute("aParams",new Ut(s,4)),a.setAttribute("aDrift",new Ut(o,4));let c=new bt({uniforms:{uTime:{value:0},uScale:{value:900},uColor:{value:new Pe(.36,.45,.62)},uOpacity:{value:.34}},vertexShader:pv,fragmentShader:mv,transparent:!0,depthWrite:!1,depthTest:!0,blending:Vn,toneMapped:!1,fog:!1}),l=new us(a,c);l.frustumCulled=!1,l.renderOrder=7;let h=new le;return _n((f,u)=>{c.uniforms.uTime.value=u}),{points:l,material:c,scaleVec:h}}function yv(){let i=new nt;i.name="ground-haze";let e=[{x:9,y:2.1,z:-20,wx:48,wy:9,color:3046655,opacity:.055,speed:.016,phase:.2},{x:-14,y:1.8,z:-38,wx:52,wy:8,color:3197183,opacity:.05,speed:.021,phase:1.1},{x:18,y:2.4,z:-62,wx:58,wy:10,color:16730312,opacity:.045,speed:.013,phase:2.3},{x:-4,y:3,z:-82,wx:80,wy:12,color:4025599,opacity:.055,speed:.018,phase:3.2},{x:5,y:1.5,z:-8,wx:34,wy:6,color:4955135,opacity:.045,speed:.024,phase:4.4},{x:24,y:1.2,z:-2,wx:26,wy:7,color:16735186,opacity:.04,speed:.02,phase:5.1}],t=[];for(let n of e){let s=$t(n.color,[n.wx,n.wy],n.opacity,{renderOrder:1});s.position.set(n.x,n.y,n.z),s.layers.set(1),i.add(s),t.push({sprite:s,baseX:n.x,baseZ:n.z,speed:n.speed,phase:n.phase,baseOpacity:n.opacity})}return _n((n,s)=>{for(let o of t)o.sprite.position.x=o.baseX+Math.sin(s*o.speed*2+o.phase)*4.2,o.sprite.position.z=o.baseZ+Math.cos(s*o.speed*1.3+o.phase)*2.2,o.sprite.material.opacity=o.baseOpacity*(.84+.16*Math.sin(s*.27+o.phase))}),i}function Ju(i,e,t){let n=new nt;n.name="weather",i.add(n);let s=dv(e,t,1);n.add(s);let o=gv();n.add(o.points);let r=yv();n.add(r);let a=new le;return _n(()=>{t.getDrawingBufferSize(a);let c=a.y/(2*Math.tan(Xr.degToRad(e.fov*.5)));o.material.uniforms.uScale.value=c}),{group:n,rain:s,steam:o,haze:r}}var fv,uv,pv,mv,Qu=zt(()=>{Vt();Yi();fv=`
  uniform float uTime;
  uniform float uHeight;
  uniform float uScale;
  uniform float uOpacity;
  uniform vec2 uWind;
  attribute float aSpeed;
  attribute float aSize;
  varying float vAlpha;
  varying float vWidth;
  varying float vTint;

  void main() {
    vec3 p = position;
    float y = mod(p.y - uTime * aSpeed, uHeight);
    float fall = 1.0 - y / uHeight;
    p.x += uWind.x * fall;
    p.z += uWind.y * fall;
    p.y = y;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;

    float depth = clamp(-mv.z, 0.35, 160.0);
    float ps = clamp(aSize * uScale / depth, 2.0, 64.0);
    gl_PointSize = ps;

    vWidth = clamp(0.95 / ps, 0.01, 0.12);
    vAlpha = smoothstep(0.0, 1.6, y) * (1.0 - smoothstep(uHeight - 8.0, uHeight, y));
    vAlpha *= smoothstep(0.7, 3.2, depth);
    vAlpha *= uOpacity;
    vTint = fract(sin(dot(p.xz, vec2(12.9898, 78.233))) * 43758.5453);
  }
`,uv=`
  uniform float uSlant;
  varying float vAlpha;
  varying float vWidth;
  varying float vTint;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    c.x -= (0.5 - gl_PointCoord.y) * uSlant;
    float line = smoothstep(vWidth, 0.0, abs(c.x));
    float taper = 1.0 - smoothstep(0.3, 0.5, abs(c.y));
    float a = line * taper * vAlpha;
    if (a < 0.002) discard;

    vec3 cold = vec3(0.42, 0.64, 1.0);
    vec3 hot = vec3(0.86, 0.96, 1.0);
    vec3 col = mix(cold, hot, vTint * 0.7);
    col += vec3(0.1, 0.22, 0.3) * (1.0 - abs(c.x) * 5.0);
    gl_FragColor = vec4(col * 1.25, a * 0.62);
  }
`;pv=`
  uniform float uTime;
  uniform float uScale;
  attribute vec4 aParams; // phase, speed, size0, growth
  attribute vec4 aDrift;  // driftX, driftZ, rise, wobble
  varying float vAlpha;
  varying float vAge;
  varying float vSeed;

  void main() {
    float age = fract(aParams.x + uTime * aParams.y);
    vec3 p = position;
    float wob = aDrift.w;
    p.y += age * aDrift.z;
    p.x += aDrift.x * age * age * 1.8 + sin(age * 8.0 + aParams.x * 33.0) * wob * age;
    p.z += aDrift.y * age * age * 1.8 + cos(age * 6.3 + aParams.x * 21.0) * wob * age;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;

    float depth = clamp(-mv.z, 0.6, 180.0);
    float worldSize = aParams.z + age * aParams.w;
    gl_PointSize = clamp(worldSize * uScale / depth, 2.0, 240.0);

    vAlpha = smoothstep(0.0, 0.1, age) * (1.0 - smoothstep(0.55, 1.0, age));
    vAge = age;
    vSeed = aParams.x * 91.7;
  }
`,mv=`
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uTime;
  varying float vAlpha;
  varying float vAge;
  varying float vSeed;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float noise2(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
               mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
  }

  void main() {
    vec2 uv = gl_PointCoord;
    vec2 c = uv - 0.5;
    float dist = length(c);
    float soft = 1.0 - smoothstep(0.12, 0.5, dist);
    soft *= soft;

    // wispy internal structure, drifting slowly upward
    vec2 np = uv * 4.2 + vec2(vSeed * 0.17, -vAge * 1.8 + uTime * 0.01);
    float n = noise2(np) * 0.65 + noise2(np * 2.2 + 4.3) * 0.35;
    float wisps = smoothstep(0.3, 0.88, n + soft * 0.38);
    float a = soft * (0.26 + 0.74 * wisps) * vAlpha * uOpacity;

    vec3 col = uColor * (0.72 + 0.5 * wisps) * (0.78 + 0.3 * vAge);
    col += vec3(0.06, 0.11, 0.18) * (1.0 - vAge);
    gl_FragColor = vec4(col, a);
  }
`});var Ev=fd(()=>{Vt();Zf();$f();Kf();jf();wh();nu();Yi();ou();zu();Xu();Ku();Qu();Jr();Ga();var ln=document.getElementById("stage"),sd=document.getElementById("loading"),ju=document.getElementById("loader-step"),ed=document.getElementById("loader-pct"),Bn=document.getElementById("about"),_v=document.getElementById("hint"),Za=document.getElementById("view-tag-text"),td=[...document.querySelectorAll(".preset-btn")],vv={street:{position:new w(.2,2.55,36),target:new w(1.2,12.2,-62),tag:"CAM_01 \xB7 STREET LEVEL"},skyline:{position:new w(18,13.5,9),target:new w(8,23,-98),tag:"CAM_02 \xB7 TOWER SKYLINE"},aerial:{position:new w(-42,60,48),target:new w(2,17,-72),tag:"CAM_03 \xB7 AERIAL OVERVIEW"}},xv={position:new w(.6,3,48),target:new w(.9,14,-62),tag:"CAM_01 \xB7 STREET LEVEL"};function rd(i){return i<.8}function nd(i,e){let t=vv[i];if(!t||!rd(e))return t;if(i==="street")return xv;let n=i==="aerial"?1.14:1.28;return{position:t.target.clone().add(t.position.clone().sub(t.target).multiplyScalar(n)),target:t.target.clone(),tag:t.tag}}function id(i){return rd(i)?67:59}var bv={name:"CinemaGradeShader",uniforms:{tDiffuse:{value:null},uTime:{value:0},uResolution:{value:new le(1,1)},uAberration:{value:.0015},uGrain:{value:.032},uVignette:{value:.35}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform vec2 uResolution;
    uniform float uAberration;
    uniform float uGrain;
    uniform float uVignette;
    varying vec2 vUv;

    float hash(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    void main() {
      vec2 c = vUv - 0.5;
      float r2 = dot(c, c);

      // Lens chromatic aberration, stronger toward the corners.
      vec2 shift = c * uAberration * (0.35 + r2 * 3.2);
      vec3 col;
      col.r = texture2D(tDiffuse, vUv + shift).r;
      col.g = texture2D(tDiffuse, vUv).g;
      col.b = texture2D(tDiffuse, vUv - shift).b;

      // Deep cool shadows and gentle highlight roll-off.
      float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(col, col * vec3(0.95, 1.0, 1.08), smoothstep(0.12, 0.95, lum) * 0.45);
      col += vec3(0.0012, 0.0028, 0.0065) * (1.0 - smoothstep(0.0, 0.3, lum));

      // Vignette.
      vec2 vc = c * vec2(1.02, 1.08);
      float vig = 1.0 - smoothstep(0.34, 0.82, length(vc));
      col *= mix(1.0 - uVignette, 1.0, vig);

      // Animated 35mm grain. It lives mostly in the shadows to keep neon crisp.
      float grain = hash(vUv * uResolution.xy * 0.6 + vec2(fract(uTime) * 131.7, fract(uTime * 0.73) * 97.3)) - 0.5;
      col += grain * uGrain * (0.62 + 0.38 * (1.0 - clamp(lum, 0.0, 1.0)));

      gl_FragColor = vec4(max(col, 0.0), 1.0);
    }
  `};function Ms(i,e){ju&&(ju.textContent=i),ed&&(ed.textContent=String(e).padStart(2,"0")),sd?.style.setProperty("--load-progress",`${e}%`)}function Es(){return new Promise(i=>requestAnimationFrame(()=>i()))}function od(i){console.error("[neon-rain]",i);let e=document.getElementById("webgl-error");e&&(e.hidden=!1),sd?.classList.add("is-hidden"),document.body.classList.add("is-ready")}async function Mv(){if(!ln)throw new Error("Missing #stage");if(!window.WebGL2RenderingContext)throw new Error("WebGL 2 is not available in this browser.");let i=ln.clientWidth||window.innerWidth,e=ln.clientHeight||window.innerHeight,t=Math.min(window.screen.width,window.screen.height)<760,n=Math.min(window.devicePixelRatio||1,t?1.2:1.35),s=document.createElement("canvas");s.setAttribute("aria-hidden","true"),ln.appendChild(s);let o=new ta({canvas:s,antialias:!1,alpha:!1,stencil:!1,depth:!0,powerPreference:"high-performance"});o.setPixelRatio(n),o.setSize(i,e,!1),o.outputColorSpace=gn,o.toneMapping=Wr,o.toneMappingExposure=.98,o.setClearColor(198158,1),mu(Math.min(8,o.capabilities.getMaxAnisotropy())),s.addEventListener("webglcontextlost",F=>{F.preventDefault(),od(new Error("WebGL context lost"))});let r=new ia;r.name="NeonRainCity",r.fog=new na(463402,.0043);let a=i/e,c=nd("street",a),l=new nn(id(a),a,.12,1e3);l.position.copy(c.position),l.layers.enable(1),l.lookAt(c.target);let h=new Ra(l,s);h.target.copy(c.target),h.enableDamping=!0,h.dampingFactor=.058,h.rotateSpeed=.5,h.zoomSpeed=.82,h.panSpeed=.65,h.screenSpacePanning=!0,h.minDistance=6.5,h.maxDistance=185,h.minPolarAngle=.16,h.maxPolarAngle=Math.PI*.57,h.update();let f=new Kt(i*n,e*n,{type:bn,samples:4}),u=new Pa(o,f);u.setPixelRatio(n),u.setSize(i,e);let d=new Ia(r,l);u.addPass(d);let p=new ar(new le(i,e),.4,.56,.74);u.addPass(p);let y=new or(bv);y.uniforms.uResolution.value.set(i*n,e*n),u.addPass(y),u.addPass(new La),Ms("IGNITING SKY DOME",10),await Es();let m=ru(r);Ms("COMPILING NEON GRID",24),await Es();let g=Ou(r,r.fog),x=Cn(g.group,{name:"city-static"});Ms("ROUTING TRANSIT LINES",46),await Es();let _=Wu(r);Ms("WAKING THE NIGHT WALKERS",65),await Es();let v=$u(r);Ms("LETTING IT RAIN",84),await Es();let P=Ju(r,l,o);Ms("FINALIZING EXPOSURE",95),await Es();let S=()=>{let F=ln.clientWidth||window.innerWidth,W=ln.clientHeight||window.innerHeight;l.aspect=F/W,l.fov=id(l.aspect),l.updateProjectionMatrix(),o.setPixelRatio(ce),o.setSize(F,W,!1),u.setSize(F,W),y.uniforms.uResolution.value.set(F*ce,W*ce),p.setSize(F,W)},A=0;window.addEventListener("resize",()=>{window.clearTimeout(A),A=window.setTimeout(S,80)}),typeof ResizeObserver<"u"&&new ResizeObserver(()=>{window.clearTimeout(A),A=window.setTimeout(S,80)}).observe(ln);let T=null,z=!1,b=F=>{let W=l.position,ne=.72,J=g.collisionBoxes;for(let Re=0;Re<J.length;Re++){let ie=J[Re];W.x>ie.minX&&W.x<ie.maxX&&W.z>ie.minZ&&W.z<ie.maxZ&&ie.top>ne&&(ne=ie.top)}W.y<ne&&(W.y+=(ne-W.y)*(1-Math.exp(-F*9)),ne-W.y<.025&&(W.y=ne),l.lookAt(h.target))},E=()=>{z||(z=!0,_v?.classList.add("is-hidden"))};window.setTimeout(E,9e3);let O=F=>{for(let W of td)W.classList.toggle("is-active",W.dataset.view===F)},U=(F,W=1.9)=>{let ne=nd(F,(ln.clientWidth||window.innerWidth)/(ln.clientHeight||window.innerHeight));ne&&(T={elapsed:0,duration:W,fromPos:l.position.clone(),toPos:ne.position.clone(),fromTarget:h.target.clone(),toTarget:ne.target.clone()},h.enabled=!1,O(F),Za&&(Za.textContent=ne.tag),E())};for(let F of td)F.addEventListener("click",()=>U(F.dataset.view));document.getElementById("btn-reset")?.addEventListener("click",()=>U("street",1.7));let B=()=>{let F=document.getElementById("btn-fullscreen");if(!F)return;let W=!!document.fullscreenElement;F.setAttribute("aria-label",W?"\u9000\u51FA\u5168\u5C4F":"\u5207\u6362\u5168\u5C4F"),F.setAttribute("title",W?"\u9000\u51FA\u5168\u5C4F":"\u5207\u6362\u5168\u5C4F")};document.getElementById("btn-fullscreen")?.addEventListener("click",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch(F){console.warn("[neon-rain] fullscreen unavailable",F)}}),document.addEventListener("fullscreenchange",B),document.getElementById("btn-info")?.addEventListener("click",()=>{Bn&&(typeof Bn.showModal=="function"?Bn.showModal():Bn.setAttribute("open",""))}),document.getElementById("btn-close-about")?.addEventListener("click",()=>{Bn&&(typeof Bn.close=="function"?Bn.close():Bn.removeAttribute("open"))}),Bn?.addEventListener("click",F=>{F.target===Bn&&typeof Bn.close=="function"&&Bn.close()}),window.addEventListener("keydown",F=>{if(F.defaultPrevented||F.ctrlKey||F.metaKey||F.altKey||Bn?.open)return;let W=F.key.toLowerCase();W==="r"&&U("street",1.7),W==="h"&&E()});let C=()=>{T||(O(""),Za&&(Za.textContent="FREE CAMERA \xB7 ORBIT"),E())};s.addEventListener("pointerdown",()=>{T&&(T=null,h.enabled=!0,h.update()),ln.classList.add("is-dragging"),E()}),window.addEventListener("pointerup",()=>ln.classList.remove("is-dragging")),s.addEventListener("wheel",()=>{T||E()},{passive:!0}),h.addEventListener("start",C),h.addEventListener("end",()=>ln.classList.remove("is-dragging"));let D=new ir,N=0,H=0,Z=0,k=0,ce=n,G=!0,ae=()=>{if(!G)return;if(document.hidden){D.getDelta(),requestAnimationFrame(ae);return}requestAnimationFrame(ae);let F=Math.min(D.getDelta(),.05);if(N+=F,T){T.elapsed+=F;let W=ci(T.elapsed/T.duration,0,1),ne=W<.5?4*W*W*W:1-Math.pow(-2*W+2,3)/2;l.position.lerpVectors(T.fromPos,T.toPos,ne),h.target.lerpVectors(T.fromTarget,T.toTarget,ne),l.lookAt(h.target),W>=1&&(h.enabled=!0,T=null,h.update())}else h.target.x=ci(h.target.x,-18,18),h.target.y=ci(h.target.y,1,50),h.target.z=ci(h.target.z,-115,42),h.update(),b(F);for(let W of Na)W(F,N);su(N),m.material.uniforms.uTime.value=N,y.uniforms.uTime.value=N,u.render(F),F<.12?(H++,Z+=F):(H=0,Z=0),Z>3.5&&(H/Z<28&&k<2&&!T&&(k++,ce=k===1?Math.min(ce,1):.82,o.setPixelRatio(ce),u.setPixelRatio(ce),u.setSize(ln.clientWidth||window.innerWidth,ln.clientHeight||window.innerHeight),y.uniforms.uResolution.value.set((ln.clientWidth||window.innerWidth)*ce,(ln.clientHeight||window.innerHeight)*ce),p.setSize(ln.clientWidth||window.innerWidth,ln.clientHeight||window.innerHeight)),H=0,Z=0)};for(let F of Na)F(0,0);m.material.uniforms.uTime.value=0,u.render(0),o.compile(r,l),Ms("CITY ONLINE",100),document.getElementById("loader-step").textContent="CITY ONLINE",await Es(),document.body.classList.remove("is-loading"),document.body.classList.add("is-ready"),window.__NEON_CITY__={scene:r,camera:l,controls:h,renderer:o,composer:u,city:g,transit:_,people:v,weather:P,mergeStats:{city:x},stats:{drawCalls:o.info.render.calls,triangles:o.info.render.triangles,programs:o.info.programs?.length||0}},ae()}Mv().catch(i=>{od(i)})});Ev();})();
