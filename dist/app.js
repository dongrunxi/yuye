(()=>{var Lt=(i,e)=>()=>(i&&(e=i(i=0)),e);var Ld=(i,e)=>()=>(e||i((e={exports:{}}).exports,e),e.exports);function hi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[t&63|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function Zt(i,e,t){return Math.max(e,Math.min(t,i))}function Rh(i,e){return(i%e+e)%e}function dp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function pp(i,e,t){return i!==e?(t-i)/(e-i):0}function Rr(i,e,t){return(1-t)*i+t*e}function mp(i,e,t,n){return Rr(i,e,1-Math.exp(-t*n))}function gp(i,e=1){return e-Math.abs(Rh(i,e*2)-e)}function yp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function _p(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function vp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function xp(i,e){return i+Math.random()*(e-i)}function bp(i){return i*(.5-Math.random())}function Mp(i){i!==void 0&&(T0=i);let e=T0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ep(i){return i*wr}function Sp(i){return i*Dr}function Tp(i){return(i&i-1)===0&&i!==0}function wp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Rp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ap(i,e,t,n,s){let o=Math.cos,r=Math.sin,a=o(t/2),c=r(t/2),l=o((e+n)/2),h=r((e+n)/2),f=o((e-n)/2),u=r((e-n)/2),d=o((n-e)/2),p=r((n-e)/2);switch(s){case"XYX":i.set(a*h,c*f,c*u,a*l);break;case"YZY":i.set(c*u,a*h,c*f,a*l);break;case"ZXZ":i.set(c*f,c*u,a*h,a*l);break;case"XZX":i.set(a*h,c*p,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*p,a*l);break;case"ZYZ":i.set(c*p,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function jn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Et(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function Wf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Qo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Cp(){let i=Qo("canvas");return i.style.display="block",i}function Yo(i){i in w0||(w0[i]=!0,console.warn(i))}function Pp(i,e,t){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:n()}}setTimeout(o,t)})}function Ip(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Lp(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}function Zs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ul(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function dl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Pc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function ml(i,e,t,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){ts.fromArray(i,o);let a=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),c=e.dot(ts),l=t.dot(ts),h=n.dot(ts);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}function Al(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function Xp(i,e,t,n,s,o,r,a){let c;if(e.side===_n?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,e.side===Gi,a),c===null)return null;So.copy(a),So.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(So);return l<t.near||l>t.far?null:{distance:l,point:So.clone(),object:i}}function To(i,e,t,n,s,o,r,a,c,l){i.getVertexPosition(a,xo),i.getVertexPosition(c,bo),i.getVertexPosition(l,Mo);let h=Xp(i,e,t,n,xo,bo,Mo,k0);if(h){let f=new T;Bi.getBarycoord(k0,xo,bo,Mo,f),s&&(h.uv=Bi.getInterpolatedAttribute(s,a,c,l,f,new ae)),o&&(h.uv1=Bi.getInterpolatedAttribute(o,a,c,l,f,new ae)),r&&(h.normal=Bi.getInterpolatedAttribute(r,a,c,l,f,new T),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new T,materialIndex:0};Bi.getNormal(xo,bo,Mo,u.normal),h.face=u,h.barycoord=f}return h}function tr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function bn(i){let e={};for(let t=0;t<i.length;t++){let n=tr(i[t]);for(let s in n)e[s]=n[s]}return e}function Yp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Yf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}function qf(){let i=null,e=!1,t=null,n=null;function s(o,r){t(o,r),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){i=o}}}function Jp(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){let p=f[u],g=f[d];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++u,f[u]=g)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){let g=f[d];i.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}function L1(i,e,t,n,s,o,r){let a=new Pe(0),c=o===!0?0:1,l,h,f=null,u=0,d=null;function p(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?t:e).get(_)),_}function g(b){let _=!1,x=p(b);x===null?y(a,c):x&&x.isColor&&(y(x,1),_=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,_){let x=p(_);x&&(x.isCubeTexture||x.mapping===Ca)?(h===void 0&&(h=new G(new Ie(1,1,1),new bt({name:"BackgroundCubeMaterial",uniforms:tr(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ss.copy(_.backgroundRotation),ss.x*=-1,ss.y*=-1,ss.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(I1.makeRotationFromEuler(ss)),h.material.toneMapped=dt.getTransfer(x.colorSpace)!==Rt,(f!==x||u!==x.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=x,u=x.version,d=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new G(new ft(2,2),new bt({name:"BackgroundMaterial",uniforms:tr(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=dt.getTransfer(x.colorSpace)!==Rt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||u!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=x,u=x.version,d=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function y(b,_){b.getRGB(Ro,Yf(i)),n.buffers.color.setClear(Ro.r,Ro.g,Ro.b,_,r)}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),c=_,y(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,y(a,c)},render:g,addToRenderList:m}}function D1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),o=s,r=!1;function a(v,S,H,U,B){let C=!1,D=f(U,H,S);o!==D&&(o=D,l(o.object)),C=d(v,U,H,B),C&&p(v,U,H,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(C||r)&&(r=!1,x(v,S,H,U),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function f(v,S,H){let U=H.wireframe===!0,B=n[v.id];B===void 0&&(B={},n[v.id]=B);let C=B[S.id];C===void 0&&(C={},B[S.id]=C);let D=C[U];return D===void 0&&(D=u(c()),C[U]=D),D}function u(v){let S=[],H=[],U=[];for(let B=0;B<t;B++)S[B]=0,H[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:H,attributeDivisors:U,object:v,attributes:{},index:null}}function d(v,S,H,U){let B=o.attributes,C=S.attributes,D=0,N=H.getAttributes();for(let O in N)if(N[O].location>=0){let F=B[O],fe=C[O];if(fe===void 0&&(O==="instanceMatrix"&&v.instanceMatrix&&(fe=v.instanceMatrix),O==="instanceColor"&&v.instanceColor&&(fe=v.instanceColor)),F===void 0||F.attribute!==fe||fe&&F.data!==fe.data)return!0;D++}return o.attributesNum!==D||o.index!==U}function p(v,S,H,U){let B={},C=S.attributes,D=0,N=H.getAttributes();for(let O in N)if(N[O].location>=0){let F=C[O];F===void 0&&(O==="instanceMatrix"&&v.instanceMatrix&&(F=v.instanceMatrix),O==="instanceColor"&&v.instanceColor&&(F=v.instanceColor));let fe={};fe.attribute=F,F&&F.data&&(fe.data=F.data),B[O]=fe,D++}o.attributes=B,o.attributesNum=D,o.index=U}function g(){let v=o.newAttributes;for(let S=0,H=v.length;S<H;S++)v[S]=0}function m(v){y(v,0)}function y(v,S){let H=o.newAttributes,U=o.enabledAttributes,B=o.attributeDivisors;H[v]=1,U[v]===0&&(i.enableVertexAttribArray(v),U[v]=1),B[v]!==S&&(i.vertexAttribDivisor(v,S),B[v]=S)}function b(){let v=o.newAttributes,S=o.enabledAttributes;for(let H=0,U=S.length;H<U;H++)S[H]!==v[H]&&(i.disableVertexAttribArray(H),S[H]=0)}function _(v,S,H,U,B,C,D){D===!0?i.vertexAttribIPointer(v,S,H,B,C):i.vertexAttribPointer(v,S,H,U,B,C)}function x(v,S,H,U){g();let B=U.attributes,C=H.getAttributes(),D=S.defaultAttributeValues;for(let N in C){let O=C[N];if(O.location>=0){let K=B[N];if(K===void 0&&(N==="instanceMatrix"&&v.instanceMatrix&&(K=v.instanceMatrix),N==="instanceColor"&&v.instanceColor&&(K=v.instanceColor)),K!==void 0){let F=K.normalized,fe=K.itemSize,k=e.get(K);if(k===void 0)continue;let re=k.buffer,X=k.type,J=k.bytesPerElement,ce=X===i.INT||X===i.UNSIGNED_INT||K.gpuType===xh;if(K.isInterleavedBufferAttribute){let Q=K.data,le=Q.stride,q=K.offset;if(Q.isInstancedInterleavedBuffer){for(let he=0;he<O.locationSize;he++)y(O.location+he,Q.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let he=0;he<O.locationSize;he++)m(O.location+he);i.bindBuffer(i.ARRAY_BUFFER,re);for(let he=0;he<O.locationSize;he++)_(O.location+he,fe/O.locationSize,X,F,le*J,(q+fe/O.locationSize*he)*J,ce)}else{if(K.isInstancedBufferAttribute){for(let Q=0;Q<O.locationSize;Q++)y(O.location+Q,K.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Q=0;Q<O.locationSize;Q++)m(O.location+Q);i.bindBuffer(i.ARRAY_BUFFER,re);for(let Q=0;Q<O.locationSize;Q++)_(O.location+Q,fe/O.locationSize,X,F,fe*J,fe/O.locationSize*Q*J,ce)}}else if(D!==void 0){let F=D[N];if(F!==void 0)switch(F.length){case 2:i.vertexAttrib2fv(O.location,F);break;case 3:i.vertexAttrib3fv(O.location,F);break;case 4:i.vertexAttrib4fv(O.location,F);break;default:i.vertexAttrib1fv(O.location,F)}}}}b()}function P(){w();for(let v in n){let S=n[v];for(let H in S){let U=S[H];for(let B in U)h(U[B].object),delete U[B];delete S[H]}delete n[v]}}function E(v){if(n[v.id]===void 0)return;let S=n[v.id];for(let H in S){let U=S[H];for(let B in U)h(U[B].object),delete U[B];delete S[H]}delete n[v.id]}function R(v){for(let S in n){let H=n[S];if(H[v.id]===void 0)continue;let U=H[v.id];for(let B in U)h(U[B].object),delete U[B];delete H[v.id]}}function w(){z(),r=!0,o!==s&&(o=s,l(o.object))}function z(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:z,dispose:P,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:g,enableAttribute:m,disableUnusedAttributes:b}}function N1(i,e,t){let n;function s(l){n=l}function o(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function r(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),t.update(h,n,f))}function a(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let d=0;for(let p=0;p<f;p++)d+=h[p];t.update(d,n,1)}function c(l,h,f,u){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)r(l[p],h[p],u[p]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,f);let p=0;for(let g=0;g<f;g++)p+=h[g];for(let g=0;g<u.length;g++)t.update(p,n,u[g])}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function U1(i,e,t,n){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(R){return!(R!==zn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let w=R===Mn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==wi&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==ei&&!w)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(u===!0){let R=e.get("EXT_clip_control");R.clipControlEXT(R.LOWER_LEFT_EXT,R.ZERO_TO_ONE_EXT)}let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=p>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:y,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:P,maxSamples:E}}function H1(i){let e=this,t=null,n=0,s=!1,o=!1,r=new On,a=new st,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,g=f.clipIntersection,m=f.clipShadows,y=i.get(f);if(!s||p===null||p.length===0||o&&!m)o?h(null):l();else{let b=o?0:n,_=b*4,x=y.clippingState||null;c.value=x,x=h(p,u,_,d);for(let P=0;P!==_;++P)x[P]=t[P];y.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,p){let g=f!==null?f.length:0,m=null;if(g!==0){if(m=c.value,p!==!0||m===null){let y=d+g*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<y)&&(m=new Float32Array(y));for(let _=0,x=d;_!==g;++_,x+=4)r.copy(f[_]).applyMatrix4(b,a),r.normal.toArray(m,x),m[x+3]=r.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function O1(i){let e=new WeakMap;function t(r,a){return a===Ir?r.mapping=Js:a===ec&&(r.mapping=Qs),r}function n(r){if(r&&r.isTexture){let a=r.mapping;if(a===Ir||a===ec)if(e.has(r)){let c=e.get(r).texture;return t(c,r.mapping)}else{let c=r.image;if(c&&c.height>0){let l=new Nc(c.height);return l.fromEquirectangularTexture(i,r),e.set(r,l),r.addEventListener("dispose",s),t(l.texture,r.mapping)}else return null}}return r}function s(r){let a=r.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function o(){e=new WeakMap}return{get:n,dispose:o}}function z1(i){let e=[],t=[],n=[],s=i,o=i-Xs+1+V0.length;for(let r=0;r<o;r++){let a=Math.pow(2,s);t.push(a);let c=1/a;r>i-Xs?c=V0[r-i+Xs-1]:r===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,p=6,g=3,m=2,y=1,b=new Float32Array(g*p*d),_=new Float32Array(m*p*d),x=new Float32Array(y*p*d);for(let E=0;E<d;E++){let R=E%3*2/3-1,w=E>2?0:-1,z=[R,w,0,R+2/3,w,0,R+2/3,w+1,0,R,w,0,R+2/3,w+1,0,R,w+1,0];b.set(z,g*p*E),_.set(u,m*p*E);let v=[E,E,E,E,E,E];x.set(v,y*p*E)}let P=new xt;P.setAttribute("position",new Ht(b,g)),P.setAttribute("uv",new Ht(_,m)),P.setAttribute("faceIndex",new Ht(x,y)),e.push(P),s>Xs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Y0(i,e,t){let n=new Kt(i,e,t);return n.texture.mapping=Ca,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ao(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function B1(i,e,t){let n=new Float32Array(ls),s=new T(0,1,0);return new bt({name:"SphericalGaussianBlur",defines:{n:ls,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ah(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function q0(){return new bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ah(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Z0(){return new bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Ah(){return`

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
	`}function k1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ir||c===ec,h=c===Js||c===Qs;if(l||h){let f=e.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new ir(i)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new ir(i)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",o),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function o(a){let c=a.target;c.removeEventListener("dispose",o);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function F1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Yo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function G1(i,e,t,n){let s={},o=new WeakMap;function r(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let p in u.attributes)e.remove(u.attributes[p]);for(let p in u.morphAttributes){let g=u.morphAttributes[p];for(let m=0,y=g.length;m<y;m++)e.remove(g[m])}u.removeEventListener("dispose",r),delete s[u.id];let d=o.get(u);d&&(e.remove(d),o.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,t.memory.geometries++),u}function c(f){let u=f.attributes;for(let p in u)e.update(u[p],i.ARRAY_BUFFER);let d=f.morphAttributes;for(let p in d){let g=d[p];for(let m=0,y=g.length;m<y;m++)e.update(g[m],i.ARRAY_BUFFER)}}function l(f){let u=[],d=f.index,p=f.attributes.position,g=0;if(d!==null){let b=d.array;g=d.version;for(let _=0,x=b.length;_<x;_+=3){let P=b[_+0],E=b[_+1],R=b[_+2];u.push(P,E,E,R,R,P)}}else if(p!==void 0){let b=p.array;g=p.version;for(let _=0,x=b.length/3-1;_<x;_+=3){let P=_+0,E=_+1,R=_+2;u.push(P,E,E,R,R,P)}}else return;let m=new(Wf(u)?ia:na)(u,1);m.version=g;let y=o.get(f);y&&e.remove(y),o.set(f,m)}function h(f){let u=o.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&l(f)}else l(f);return o.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function V1(i,e,t){let n;function s(u){n=u}let o,r;function a(u){o=u.type,r=u.bytesPerElement}function c(u,d){i.drawElements(n,d,o,u*r),t.update(d,n,1)}function l(u,d,p){p!==0&&(i.drawElementsInstanced(n,d,o,u*r,p),t.update(d,n,p))}function h(u,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,o,u,0,p);let m=0;for(let y=0;y<p;y++)m+=d[y];t.update(m,n,1)}function f(u,d,p,g){if(p===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let y=0;y<u.length;y++)l(u[y]/r,d[y],g[y]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,o,u,0,g,0,p);let y=0;for(let b=0;b<p;b++)y+=d[b];for(let b=0;b<g.length;b++)t.update(y,n,g[b])}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function W1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=a*(o/3);break;case i.LINES:t.lines+=a*(o/2);break;case i.LINE_STRIP:t.lines+=a*(o-1);break;case i.LINE_LOOP:t.lines+=a*o;break;case i.POINTS:t.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function X1(i,e,t){let n=new WeakMap,s=new mt;function o(r,a,c){let l=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let z=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",z)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),g===!0&&(_=3);let x=a.attributes.position.count*_,P=1;x>e.maxTextureSize&&(P=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let E=new Float32Array(x*P*4*f),R=new ea(E,x,P,f);R.type=ei,R.needsUpdate=!0;let w=_*4;for(let v=0;v<f;v++){let S=m[v],H=y[v],U=b[v],B=x*P*4*v;for(let C=0;C<S.count;C++){let D=C*w;d===!0&&(s.fromBufferAttribute(S,C),E[B+D+0]=s.x,E[B+D+1]=s.y,E[B+D+2]=s.z,E[B+D+3]=0),p===!0&&(s.fromBufferAttribute(H,C),E[B+D+4]=s.x,E[B+D+5]=s.y,E[B+D+6]=s.z,E[B+D+7]=0),g===!0&&(s.fromBufferAttribute(U,C),E[B+D+8]=s.x,E[B+D+9]=s.y,E[B+D+10]=s.z,E[B+D+11]=U.itemSize===4?s.w:1)}}u={count:f,texture:R,size:new ae(x,P)},n.set(a,u),a.addEventListener("dispose",z)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:o}}function Y1(i,e,t,n){let s=new WeakMap;function o(c){let l=n.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==l&&(e.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function r(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:o,dispose:r}}function ar(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,o=K0[s];if(o===void 0&&(o=new Float32Array(s),K0[s]=o),e!==0){n.toArray(o,0);for(let r=1,a=0;r!==e;++r)a+=t,i[r].toArray(o,a)}return o}function Jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ia(i,e){let t=J0[e];t===void 0&&(t=new Int32Array(e),J0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function q1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Z1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2fv(this.addr,e),Qt(t,e)}}function $1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;i.uniform3fv(this.addr,e),Qt(t,e)}}function K1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4fv(this.addr,e),Qt(t,e)}}function J1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,n))return;ef.set(n),i.uniformMatrix2fv(this.addr,!1,ef),Qt(t,n)}}function Q1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,n))return;j0.set(n),i.uniformMatrix3fv(this.addr,!1,j0),Qt(t,n)}}function j1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,n))return;Q0.set(n),i.uniformMatrix4fv(this.addr,!1,Q0),Qt(t,n)}}function e2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function t2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2iv(this.addr,e),Qt(t,e)}}function n2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3iv(this.addr,e),Qt(t,e)}}function i2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4iv(this.addr,e),Qt(t,e)}}function s2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function r2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2uiv(this.addr,e),Qt(t,e)}}function o2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3uiv(this.addr,e),Qt(t,e)}}function a2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4uiv(this.addr,e),Qt(t,e)}}function l2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?($0.compareFunction=Vf,o=$0):o=Zf,t.setTexture2D(e||o,s)}function c2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Kf,s)}function h2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Jf,s)}function f2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||$f,s)}function u2(i){switch(i){case 5126:return q1;case 35664:return Z1;case 35665:return $1;case 35666:return K1;case 35674:return J1;case 35675:return Q1;case 35676:return j1;case 5124:case 35670:return e2;case 35667:case 35671:return t2;case 35668:case 35672:return n2;case 35669:case 35673:return i2;case 5125:return s2;case 36294:return r2;case 36295:return o2;case 36296:return a2;case 35678:case 36198:case 36298:case 36306:case 35682:return l2;case 35679:case 36299:case 36307:return c2;case 35680:case 36300:case 36308:case 36293:return h2;case 36289:case 36303:case 36311:case 36292:return f2}}function d2(i,e){i.uniform1fv(this.addr,e)}function p2(i,e){let t=ar(e,this.size,2);i.uniform2fv(this.addr,t)}function m2(i,e){let t=ar(e,this.size,3);i.uniform3fv(this.addr,t)}function g2(i,e){let t=ar(e,this.size,4);i.uniform4fv(this.addr,t)}function y2(i,e){let t=ar(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function _2(i,e){let t=ar(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function v2(i,e){let t=ar(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function x2(i,e){i.uniform1iv(this.addr,e)}function b2(i,e){i.uniform2iv(this.addr,e)}function M2(i,e){i.uniform3iv(this.addr,e)}function E2(i,e){i.uniform4iv(this.addr,e)}function S2(i,e){i.uniform1uiv(this.addr,e)}function T2(i,e){i.uniform2uiv(this.addr,e)}function w2(i,e){i.uniform3uiv(this.addr,e)}function R2(i,e){i.uniform4uiv(this.addr,e)}function A2(i,e,t){let n=this.cache,s=e.length,o=Ia(t,s);Jt(n,o)||(i.uniform1iv(this.addr,o),Qt(n,o));for(let r=0;r!==s;++r)t.setTexture2D(e[r]||Zf,o[r])}function C2(i,e,t){let n=this.cache,s=e.length,o=Ia(t,s);Jt(n,o)||(i.uniform1iv(this.addr,o),Qt(n,o));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||Kf,o[r])}function P2(i,e,t){let n=this.cache,s=e.length,o=Ia(t,s);Jt(n,o)||(i.uniform1iv(this.addr,o),Qt(n,o));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||Jf,o[r])}function I2(i,e,t){let n=this.cache,s=e.length,o=Ia(t,s);Jt(n,o)||(i.uniform1iv(this.addr,o),Qt(n,o));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||$f,o[r])}function L2(i){switch(i){case 5126:return d2;case 35664:return p2;case 35665:return m2;case 35666:return g2;case 35674:return y2;case 35675:return _2;case 35676:return v2;case 5124:case 35670:return x2;case 35667:case 35671:return b2;case 35668:case 35672:return M2;case 35669:case 35673:return E2;case 5125:return S2;case 36294:return T2;case 36295:return w2;case 36296:return R2;case 35678:case 36198:case 36298:case 36306:case 35682:return A2;case 35679:case 36299:case 36307:return C2;case 35680:case 36300:case 36308:case 36293:return P2;case 36289:case 36303:case 36311:case 36292:return I2}}function tf(i,e){i.seq.push(e),i.map[e.id]=e}function D2(i,e,t){let n=i.name,s=n.length;for(Ol.lastIndex=0;;){let o=Ol.exec(n),r=Ol.lastIndex,a=o[1],c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){tf(t,l===void 0?new Uc(a,i,e):new Hc(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Oc(a),tf(t,f)),t=f}}}function nf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function H2(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let r=s;r<o;r++){let a=r+1;n.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return n.join(`
`)}function O2(i){let e=dt.getPrimaries(dt.workingColorSpace),t=dt.getPrimaries(i),n;switch(e===t?n="":e===Ko&&t===$o?n="LinearDisplayP3ToLinearSRGB":e===$o&&t===Ko&&(n="LinearSRGBToLinearDisplayP3"),i){case Wi:case Pa:return[n,"LinearTransferOETF"];case gn:case wh:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function sf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let r=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+H2(i.getShaderSource(e),r)}else return s}function z2(i,e){let t=O2(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function B2(i,e){let t;switch(e){case mh:t="Linear";break;case gh:t="Reinhard";break;case yh:t="Cineon";break;case Zr:t="ACESFilmic";break;case _h:t="AgX";break;case vh:t="Neutral";break;case tp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function k2(){dt.getLuminanceCoefficients(Co);let i=Co.x.toFixed(4),e=Co.y.toFixed(4),t=Co.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function F2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Tr).join(`
`)}function G2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function V2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let o=i.getActiveAttrib(e,s),r=o.name,a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),t[r]={type:o.type,location:i.getAttribLocation(e,r),locationSize:a}}return t}function Tr(i){return i!==""}function rf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function of(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function zc(i){return i.replace(W2,Y2)}function Y2(i,e){let t=it[e];if(t===void 0){let n=X2.get(e);if(n!==void 0)t=it[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return zc(t)}function af(i){return i.replace(q2,Z2)}function Z2(i,e,t,n){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function lf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function $2(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Cf?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ph?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ei&&(e="SHADOWMAP_TYPE_VSM"),e}function K2(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Js:case Qs:e="ENVMAP_TYPE_CUBE";break;case Ca:e="ENVMAP_TYPE_CUBE_UV";break}return e}function J2(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Qs:e="ENVMAP_MODE_REFRACTION";break}return e}function Q2(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Pf:e="ENVMAP_BLENDING_MULTIPLY";break;case jd:e="ENVMAP_BLENDING_MIX";break;case ep:e="ENVMAP_BLENDING_ADD";break}return e}function j2(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function ey(i,e,t,n){let s=i.getContext(),o=t.defines,r=t.vertexShader,a=t.fragmentShader,c=$2(t),l=K2(t),h=J2(t),f=Q2(t),u=j2(t),d=F2(t),p=G2(o),g=s.createProgram(),m,y,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Tr).join(`
`),m.length>0&&(m+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Tr).join(`
`),y.length>0&&(y+=`
`)):(m=[lf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Tr).join(`
`),y=[lf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ki?"#define TONE_MAPPING":"",t.toneMapping!==ki?it.tonemapping_pars_fragment:"",t.toneMapping!==ki?B2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,z2("linearToOutputTexel",t.outputColorSpace),k2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Tr).join(`
`)),r=zc(r),r=rf(r,t),r=of(r,t),a=zc(a),a=rf(a,t),a=of(a,t),r=af(r),a=af(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,y=["#define varying in",t.glslVersion===S0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===S0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let _=b+m+r,x=b+y+a,P=nf(s,s.VERTEX_SHADER,_),E=nf(s,s.FRAGMENT_SHADER,x);s.attachShader(g,P),s.attachShader(g,E),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function R(S){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(g).trim(),U=s.getShaderInfoLog(P).trim(),B=s.getShaderInfoLog(E).trim(),C=!0,D=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(C=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,P,E);else{let N=sf(s,P,"vertex"),O=sf(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+H+`
`+N+`
`+O)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(U===""||B==="")&&(D=!1);D&&(S.diagnostics={runnable:C,programLog:H,vertexShader:{log:U,prefix:m},fragmentShader:{log:B,prefix:y}})}s.deleteShader(P),s.deleteShader(E),w=new $s(s,g),z=V2(s,g)}let w;this.getUniforms=function(){return w===void 0&&R(this),w};let z;this.getAttributes=function(){return z===void 0&&R(this),z};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(g,N2)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=U2++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=P,this.fragmentShader=E,this}function ny(i,e,t,n,s,o,r){let a=new ta,c=new Bc,l=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.reverseDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(v){return l.add(v),v===0?"uv":`uv${v}`}function y(v,S,H,U,B){let C=U.fog,D=B.geometry,N=v.isMeshStandardMaterial?U.environment:null,O=(v.isMeshStandardMaterial?t:e).get(v.envMap||N),K=O&&O.mapping===Ca?O.image.height:null,F=g[v.type];v.precision!==null&&(p=s.getMaxPrecision(v.precision),p!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",p,"instead."));let fe=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,k=fe!==void 0?fe.length:0,re=0;D.morphAttributes.position!==void 0&&(re=1),D.morphAttributes.normal!==void 0&&(re=2),D.morphAttributes.color!==void 0&&(re=3);let X,J,ce,Q;if(F){let Sn=ai[F];X=Sn.vertexShader,J=Sn.fragmentShader}else X=v.vertexShader,J=v.fragmentShader,c.update(v),ce=c.getVertexShaderID(v),Q=c.getFragmentShaderID(v);let le=i.getRenderTarget(),q=B.isInstancedMesh===!0,he=B.isBatchedMesh===!0,ve=!!v.map,$=!!v.matcap,M=!!O,ee=!!v.aoMap,de=!!v.lightMap,ne=!!v.bumpMap,xe=!!v.normalMap,De=!!v.displacementMap,Se=!!v.emissiveMap,L=!!v.metalnessMap,A=!!v.roughnessMap,Z=v.anisotropy>0,ue=v.clearcoat>0,ye=v.dispersion>0,pe=v.iridescence>0,Te=v.sheen>0,Re=v.transmission>0,Me=Z&&!!v.anisotropyMap,$e=ue&&!!v.clearcoatMap,be=ue&&!!v.clearcoatNormalMap,Ue=ue&&!!v.clearcoatRoughnessMap,Ze=pe&&!!v.iridescenceMap,ze=pe&&!!v.iridescenceThicknessMap,we=Te&&!!v.sheenColorMap,rt=Te&&!!v.sheenRoughnessMap,et=!!v.specularMap,It=!!v.specularColorMap,V=!!v.specularIntensityMap,Be=Re&&!!v.transmissionMap,oe=Re&&!!v.thicknessMap,_e=!!v.gradientMap,He=!!v.alphaMap,ke=v.alphaTest>0,ht=!!v.alphaHash,Yt=!!v.extensions,En=ki;v.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(En=i.toneMapping);let pt={shaderID:F,shaderType:v.type,shaderName:v.name,vertexShader:X,fragmentShader:J,defines:v.defines,customVertexShaderID:ce,customFragmentShaderID:Q,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:p,batching:he,batchingColor:he&&B._colorsTexture!==null,instancing:q,instancingColor:q&&B.instanceColor!==null,instancingMorph:q&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:le===null?i.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Wi,alphaToCoverage:!!v.alphaToCoverage,map:ve,matcap:$,envMap:M,envMapMode:M&&O.mapping,envMapCubeUVHeight:K,aoMap:ee,lightMap:de,bumpMap:ne,normalMap:xe,displacementMap:d&&De,emissiveMap:Se,normalMapObjectSpace:xe&&v.normalMapType===rp,normalMapTangentSpace:xe&&v.normalMapType===Gf,metalnessMap:L,roughnessMap:A,anisotropy:Z,anisotropyMap:Me,clearcoat:ue,clearcoatMap:$e,clearcoatNormalMap:be,clearcoatRoughnessMap:Ue,dispersion:ye,iridescence:pe,iridescenceMap:Ze,iridescenceThicknessMap:ze,sheen:Te,sheenColorMap:we,sheenRoughnessMap:rt,specularMap:et,specularColorMap:It,specularIntensityMap:V,transmission:Re,transmissionMap:Be,thicknessMap:oe,gradientMap:_e,opaque:v.transparent===!1&&v.blending===Xn&&v.alphaToCoverage===!1,alphaMap:He,alphaTest:ke,alphaHash:ht,combine:v.combine,mapUv:ve&&m(v.map.channel),aoMapUv:ee&&m(v.aoMap.channel),lightMapUv:de&&m(v.lightMap.channel),bumpMapUv:ne&&m(v.bumpMap.channel),normalMapUv:xe&&m(v.normalMap.channel),displacementMapUv:De&&m(v.displacementMap.channel),emissiveMapUv:Se&&m(v.emissiveMap.channel),metalnessMapUv:L&&m(v.metalnessMap.channel),roughnessMapUv:A&&m(v.roughnessMap.channel),anisotropyMapUv:Me&&m(v.anisotropyMap.channel),clearcoatMapUv:$e&&m(v.clearcoatMap.channel),clearcoatNormalMapUv:be&&m(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ue&&m(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Ze&&m(v.iridescenceMap.channel),iridescenceThicknessMapUv:ze&&m(v.iridescenceThicknessMap.channel),sheenColorMapUv:we&&m(v.sheenColorMap.channel),sheenRoughnessMapUv:rt&&m(v.sheenRoughnessMap.channel),specularMapUv:et&&m(v.specularMap.channel),specularColorMapUv:It&&m(v.specularColorMap.channel),specularIntensityMapUv:V&&m(v.specularIntensityMap.channel),transmissionMapUv:Be&&m(v.transmissionMap.channel),thicknessMapUv:oe&&m(v.thicknessMap.channel),alphaMapUv:He&&m(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(xe||Z),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!D.attributes.uv&&(ve||He),fog:!!C,useFog:v.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:u,skinning:B.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:re,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&H.length>0,shadowMapType:i.shadowMap.type,toneMapping:En,decodeVideoTexture:ve&&v.map.isVideoTexture===!0&&dt.getTransfer(v.map.colorSpace)===Rt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===vt,flipSided:v.side===_n,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Yt&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&v.extensions.multiDraw===!0||he)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return pt.vertexUv1s=l.has(1),pt.vertexUv2s=l.has(2),pt.vertexUv3s=l.has(3),l.clear(),pt}function b(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let H in v.defines)S.push(H),S.push(v.defines[H]);return v.isRawShaderMaterial===!1&&(_(S,v),x(S,v),S.push(i.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function _(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapCubeUVHeight),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.morphAttributeCount),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function x(v,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.alphaToCoverage&&a.enable(20),v.push(a.mask)}function P(v){let S=g[v.type],H;if(S){let U=ai[S];H=di.clone(U.uniforms)}else H=v.uniforms;return H}function E(v,S){let H;for(let U=0,B=h.length;U<B;U++){let C=h[U];if(C.cacheKey===S){H=C,++H.usedTimes;break}}return H===void 0&&(H=new ey(i,S,v,o),h.push(H)),H}function R(v){if(--v.usedTimes===0){let S=h.indexOf(v);h[S]=h[h.length-1],h.pop(),v.destroy()}}function w(v){c.remove(v)}function z(){c.dispose()}return{getParameters:y,getProgramCacheKey:b,getUniforms:P,acquireProgram:E,releaseProgram:R,releaseShaderCache:w,programs:h,dispose:z}}function iy(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:o}}function sy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function cf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function hf(){let i=[],e=0,t=[],n=[],s=[];function o(){e=0,t.length=0,n.length=0,s.length=0}function r(f,u,d,p,g,m){let y=i[e];return y===void 0?(y={id:f.id,object:f,geometry:u,material:d,groupOrder:p,renderOrder:f.renderOrder,z:g,group:m},i[e]=y):(y.id=f.id,y.object=f,y.geometry=u,y.material=d,y.groupOrder=p,y.renderOrder=f.renderOrder,y.z=g,y.group=m),e++,y}function a(f,u,d,p,g,m){let y=r(f,u,d,p,g,m);d.transmission>0?n.push(y):d.transparent===!0?s.push(y):t.push(y)}function c(f,u,d,p,g,m){let y=r(f,u,d,p,g,m);d.transmission>0?n.unshift(y):d.transparent===!0?s.unshift(y):t.unshift(y)}function l(f,u){t.length>1&&t.sort(f||sy),n.length>1&&n.sort(u||cf),s.length>1&&s.sort(u||cf)}function h(){for(let f=e,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:h,sort:l}}function ry(){let i=new WeakMap;function e(n,s){let o=i.get(n),r;return o===void 0?(r=new hf,i.set(n,[r])):s>=o.length?(r=new hf,o.push(r)):r=o[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function oy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new T,color:new Pe};break;case"SpotLight":t={position:new T,direction:new T,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new T,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new T,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new T,halfWidth:new T,halfHeight:new T};break}return i[e.id]=t,t}}}function ay(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function cy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function hy(i){let e=new oy,t=ay(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new T);let s=new T,o=new tt,r=new tt;function a(l){let h=0,f=0,u=0;for(let z=0;z<9;z++)n.probe[z].set(0,0,0);let d=0,p=0,g=0,m=0,y=0,b=0,_=0,x=0,P=0,E=0,R=0;l.sort(cy);for(let z=0,v=l.length;z<v;z++){let S=l[z],H=S.color,U=S.intensity,B=S.distance,C=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)h+=H.r*U,f+=H.g*U,u+=H.b*U;else if(S.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(S.sh.coefficients[D],U);R++}else if(S.isDirectionalLight){let D=e.get(S);if(D.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let N=S.shadow,O=t.get(S);O.shadowIntensity=N.intensity,O.shadowBias=N.bias,O.shadowNormalBias=N.normalBias,O.shadowRadius=N.radius,O.shadowMapSize=N.mapSize,n.directionalShadow[d]=O,n.directionalShadowMap[d]=C,n.directionalShadowMatrix[d]=S.shadow.matrix,b++}n.directional[d]=D,d++}else if(S.isSpotLight){let D=e.get(S);D.position.setFromMatrixPosition(S.matrixWorld),D.color.copy(H).multiplyScalar(U),D.distance=B,D.coneCos=Math.cos(S.angle),D.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),D.decay=S.decay,n.spot[g]=D;let N=S.shadow;if(S.map&&(n.spotLightMap[P]=S.map,P++,N.updateMatrices(S),S.castShadow&&E++),n.spotLightMatrix[g]=N.matrix,S.castShadow){let O=t.get(S);O.shadowIntensity=N.intensity,O.shadowBias=N.bias,O.shadowNormalBias=N.normalBias,O.shadowRadius=N.radius,O.shadowMapSize=N.mapSize,n.spotShadow[g]=O,n.spotShadowMap[g]=C,x++}g++}else if(S.isRectAreaLight){let D=e.get(S);D.color.copy(H).multiplyScalar(U),D.halfWidth.set(S.width*.5,0,0),D.halfHeight.set(0,S.height*.5,0),n.rectArea[m]=D,m++}else if(S.isPointLight){let D=e.get(S);if(D.color.copy(S.color).multiplyScalar(S.intensity),D.distance=S.distance,D.decay=S.decay,S.castShadow){let N=S.shadow,O=t.get(S);O.shadowIntensity=N.intensity,O.shadowBias=N.bias,O.shadowNormalBias=N.normalBias,O.shadowRadius=N.radius,O.shadowMapSize=N.mapSize,O.shadowCameraNear=N.camera.near,O.shadowCameraFar=N.camera.far,n.pointShadow[p]=O,n.pointShadowMap[p]=C,n.pointShadowMatrix[p]=S.shadow.matrix,_++}n.point[p]=D,p++}else if(S.isHemisphereLight){let D=e.get(S);D.skyColor.copy(S.color).multiplyScalar(U),D.groundColor.copy(S.groundColor).multiplyScalar(U),n.hemi[y]=D,y++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let w=n.hash;(w.directionalLength!==d||w.pointLength!==p||w.spotLength!==g||w.rectAreaLength!==m||w.hemiLength!==y||w.numDirectionalShadows!==b||w.numPointShadows!==_||w.numSpotShadows!==x||w.numSpotMaps!==P||w.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=m,n.point.length=p,n.hemi.length=y,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+P-E,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,w.directionalLength=d,w.pointLength=p,w.spotLength=g,w.rectAreaLength=m,w.hemiLength=y,w.numDirectionalShadows=b,w.numPointShadows=_,w.numSpotShadows=x,w.numSpotMaps=P,w.numLightProbes=R,n.version=ly++)}function c(l,h){let f=0,u=0,d=0,p=0,g=0,m=h.matrixWorldInverse;for(let y=0,b=l.length;y<b;y++){let _=l[y];if(_.isDirectionalLight){let x=n.directional[f];x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(_.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(_.isRectAreaLight){let x=n.rectArea[p];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),r.identity(),o.copy(_.matrixWorld),o.premultiply(m),r.extractRotation(o),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),p++}else if(_.isPointLight){let x=n.point[u];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),u++}else if(_.isHemisphereLight){let x=n.hemi[g];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:n}}function ff(i){let e=new hy(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function o(h){t.push(h)}function r(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function fy(i){let e=new WeakMap;function t(s,o=0){let r=e.get(s),a;return r===void 0?(a=new ff(i),e.set(s,[a])):o>=r.length?(a=new ff(i),r.push(a)):a=r[o],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function py(i,e,t){let n=new Nr,s=new ae,o=new ae,r=new mt,a=new Fc({depthPacking:sp}),c=new Gc,l={},h=t.maxTextureSize,f={[Gi]:_n,[_n]:Gi,[vt]:vt},u=new bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:uy,fragmentShader:dy}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new xt;p.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new G(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cf;let y=this.type;this.render=function(E,R,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let z=i.getRenderTarget(),v=i.getActiveCubeFace(),S=i.getActiveMipmapLevel(),H=i.state;H.setBlending(ci),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let U=y!==Ei&&this.type===Ei,B=y===Ei&&this.type!==Ei;for(let C=0,D=E.length;C<D;C++){let N=E[C],O=N.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let K=O.getFrameExtents();if(s.multiply(K),o.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/K.x),s.x=o.x*K.x,O.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/K.y),s.y=o.y*K.y,O.mapSize.y=o.y)),O.map===null||U===!0||B===!0){let fe=this.type!==Ei?{minFilter:Tn,magFilter:Tn}:{};O.map!==null&&O.map.dispose(),O.map=new Kt(s.x,s.y,fe),O.map.texture.name=N.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let F=O.getViewportCount();for(let fe=0;fe<F;fe++){let k=O.getViewport(fe);r.set(o.x*k.x,o.y*k.y,o.x*k.z,o.y*k.w),H.viewport(r),O.updateMatrices(N,fe),n=O.getFrustum(),x(R,w,O.camera,N,this.type)}O.isPointLightShadow!==!0&&this.type===Ei&&b(O,w),O.needsUpdate=!1}y=this.type,m.needsUpdate=!1,i.setRenderTarget(z,v,S)};function b(E,R){let w=e.update(g);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Kt(s.x,s.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(R,null,w,u,g,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(R,null,w,d,g,null)}function _(E,R,w,z){let v=null,S=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(S!==void 0)v=S;else if(v=w.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let H=v.uuid,U=R.uuid,B=l[H];B===void 0&&(B={},l[H]=B);let C=B[U];C===void 0&&(C=v.clone(),B[U]=C,R.addEventListener("dispose",P)),v=C}if(v.visible=R.visible,v.wireframe=R.wireframe,z===Ei?v.side=R.shadowSide!==null?R.shadowSide:R.side:v.side=R.shadowSide!==null?R.shadowSide:f[R.side],v.alphaMap=R.alphaMap,v.alphaTest=R.alphaTest,v.map=R.map,v.clipShadows=R.clipShadows,v.clippingPlanes=R.clippingPlanes,v.clipIntersection=R.clipIntersection,v.displacementMap=R.displacementMap,v.displacementScale=R.displacementScale,v.displacementBias=R.displacementBias,v.wireframeLinewidth=R.wireframeLinewidth,v.linewidth=R.linewidth,w.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let H=i.properties.get(v);H.light=w}return v}function x(E,R,w,z,v){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&v===Ei)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);let U=e.update(E),B=E.material;if(Array.isArray(B)){let C=U.groups;for(let D=0,N=C.length;D<N;D++){let O=C[D],K=B[O.materialIndex];if(K&&K.visible){let F=_(E,K,z,v);E.onBeforeShadow(i,E,R,w,U,F,O),i.renderBufferDirect(w,null,U,F,E,O),E.onAfterShadow(i,E,R,w,U,F,O)}}}else if(B.visible){let C=_(E,B,z,v);E.onBeforeShadow(i,E,R,w,U,C,null),i.renderBufferDirect(w,null,U,C,E,null),E.onAfterShadow(i,E,R,w,U,C,null)}}let H=E.children;for(let U=0,B=H.length;U<B;U++)x(H[U],R,w,z,v)}function P(E){E.target.removeEventListener("dispose",P);for(let w in l){let z=l[w],v=E.target.uuid;v in z&&(z[v].dispose(),delete z[v])}}}function gy(i){function e(){let V=!1,Be=new mt,oe=null,_e=new mt(0,0,0,0);return{setMask:function(He){oe!==He&&!V&&(i.colorMask(He,He,He,He),oe=He)},setLocked:function(He){V=He},setClear:function(He,ke,ht,Yt,En){En===!0&&(He*=Yt,ke*=Yt,ht*=Yt),Be.set(He,ke,ht,Yt),_e.equals(Be)===!1&&(i.clearColor(He,ke,ht,Yt),_e.copy(Be))},reset:function(){V=!1,oe=null,_e.set(-1,0,0,0)}}}function t(){let V=!1,Be=!1,oe=null,_e=null,He=null;return{setReversed:function(ke){Be=ke},setTest:function(ke){ke?ce(i.DEPTH_TEST):Q(i.DEPTH_TEST)},setMask:function(ke){oe!==ke&&!V&&(i.depthMask(ke),oe=ke)},setFunc:function(ke){if(Be&&(ke=my[ke]),_e!==ke){switch(ke){case ql:i.depthFunc(i.NEVER);break;case Zl:i.depthFunc(i.ALWAYS);break;case $l:i.depthFunc(i.LESS);break;case Ks:i.depthFunc(i.LEQUAL);break;case Kl:i.depthFunc(i.EQUAL);break;case Jl:i.depthFunc(i.GEQUAL);break;case Ql:i.depthFunc(i.GREATER);break;case jl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=ke}},setLocked:function(ke){V=ke},setClear:function(ke){He!==ke&&(i.clearDepth(ke),He=ke)},reset:function(){V=!1,oe=null,_e=null,He=null}}}function n(){let V=!1,Be=null,oe=null,_e=null,He=null,ke=null,ht=null,Yt=null,En=null;return{setTest:function(pt){V||(pt?ce(i.STENCIL_TEST):Q(i.STENCIL_TEST))},setMask:function(pt){Be!==pt&&!V&&(i.stencilMask(pt),Be=pt)},setFunc:function(pt,Sn,yi){(oe!==pt||_e!==Sn||He!==yi)&&(i.stencilFunc(pt,Sn,yi),oe=pt,_e=Sn,He=yi)},setOp:function(pt,Sn,yi){(ke!==pt||ht!==Sn||Yt!==yi)&&(i.stencilOp(pt,Sn,yi),ke=pt,ht=Sn,Yt=yi)},setLocked:function(pt){V=pt},setClear:function(pt){En!==pt&&(i.clearStencil(pt),En=pt)},reset:function(){V=!1,Be=null,oe=null,_e=null,He=null,ke=null,ht=null,Yt=null,En=null}}}let s=new e,o=new t,r=new n,a=new WeakMap,c=new WeakMap,l={},h={},f=new WeakMap,u=[],d=null,p=!1,g=null,m=null,y=null,b=null,_=null,x=null,P=null,E=new Pe(0,0,0),R=0,w=!1,z=null,v=null,S=null,H=null,U=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),C=!1,D=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(N)[1]),C=D>=1):N.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),C=D>=2);let O=null,K={},F=i.getParameter(i.SCISSOR_BOX),fe=i.getParameter(i.VIEWPORT),k=new mt().fromArray(F),re=new mt().fromArray(fe);function X(V,Be,oe,_e){let He=new Uint8Array(4),ke=i.createTexture();i.bindTexture(V,ke),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ht=0;ht<oe;ht++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(Be,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,He):i.texImage2D(Be+ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,He);return ke}let J={};J[i.TEXTURE_2D]=X(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=X(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=X(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=X(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),r.setClear(0),ce(i.DEPTH_TEST),o.setFunc(Ks),de(!1),ne(y0),ce(i.CULL_FACE),M(ci);function ce(V){l[V]!==!0&&(i.enable(V),l[V]=!0)}function Q(V){l[V]!==!1&&(i.disable(V),l[V]=!1)}function le(V,Be){return h[V]!==Be?(i.bindFramebuffer(V,Be),h[V]=Be,V===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Be),V===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Be),!0):!1}function q(V,Be){let oe=u,_e=!1;if(V){oe=f.get(Be),oe===void 0&&(oe=[],f.set(Be,oe));let He=V.textures;if(oe.length!==He.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let ke=0,ht=He.length;ke<ht;ke++)oe[ke]=i.COLOR_ATTACHMENT0+ke;oe.length=He.length,_e=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,_e=!0);_e&&i.drawBuffers(oe)}function he(V){return d!==V?(i.useProgram(V),d=V,!0):!1}let ve={[as]:i.FUNC_ADD,[Hd]:i.FUNC_SUBTRACT,[Od]:i.FUNC_REVERSE_SUBTRACT};ve[zd]=i.MIN,ve[Bd]=i.MAX;let $={[kd]:i.ZERO,[Fd]:i.ONE,[Gd]:i.SRC_COLOR,[Xl]:i.SRC_ALPHA,[Zd]:i.SRC_ALPHA_SATURATE,[Yd]:i.DST_COLOR,[Wd]:i.DST_ALPHA,[Vd]:i.ONE_MINUS_SRC_COLOR,[Yl]:i.ONE_MINUS_SRC_ALPHA,[qd]:i.ONE_MINUS_DST_COLOR,[Xd]:i.ONE_MINUS_DST_ALPHA,[$d]:i.CONSTANT_COLOR,[Kd]:i.ONE_MINUS_CONSTANT_COLOR,[Jd]:i.CONSTANT_ALPHA,[Qd]:i.ONE_MINUS_CONSTANT_ALPHA};function M(V,Be,oe,_e,He,ke,ht,Yt,En,pt){if(V===ci){p===!0&&(Q(i.BLEND),p=!1);return}if(p===!1&&(ce(i.BLEND),p=!0),V!==Ud){if(V!==g||pt!==w){if((m!==as||_!==as)&&(i.blendEquation(i.FUNC_ADD),m=as,_=as),pt)switch(V){case Xn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sn:i.blendFunc(i.ONE,i.ONE);break;case _0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case v0:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Xn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case _0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case v0:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}y=null,b=null,x=null,P=null,E.set(0,0,0),R=0,g=V,w=pt}return}He=He||Be,ke=ke||oe,ht=ht||_e,(Be!==m||He!==_)&&(i.blendEquationSeparate(ve[Be],ve[He]),m=Be,_=He),(oe!==y||_e!==b||ke!==x||ht!==P)&&(i.blendFuncSeparate($[oe],$[_e],$[ke],$[ht]),y=oe,b=_e,x=ke,P=ht),(Yt.equals(E)===!1||En!==R)&&(i.blendColor(Yt.r,Yt.g,Yt.b,En),E.copy(Yt),R=En),g=V,w=!1}function ee(V,Be){V.side===vt?Q(i.CULL_FACE):ce(i.CULL_FACE);let oe=V.side===_n;Be&&(oe=!oe),de(oe),V.blending===Xn&&V.transparent===!1?M(ci):M(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),s.setMask(V.colorWrite);let _e=V.stencilWrite;r.setTest(_e),_e&&(r.setMask(V.stencilWriteMask),r.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),r.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),De(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):Q(i.SAMPLE_ALPHA_TO_COVERAGE)}function de(V){z!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),z=V)}function ne(V){V!==Dd?(ce(i.CULL_FACE),V!==v&&(V===y0?i.cullFace(i.BACK):V===Nd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Q(i.CULL_FACE),v=V}function xe(V){V!==S&&(C&&i.lineWidth(V),S=V)}function De(V,Be,oe){V?(ce(i.POLYGON_OFFSET_FILL),(H!==Be||U!==oe)&&(i.polygonOffset(Be,oe),H=Be,U=oe)):Q(i.POLYGON_OFFSET_FILL)}function Se(V){V?ce(i.SCISSOR_TEST):Q(i.SCISSOR_TEST)}function L(V){V===void 0&&(V=i.TEXTURE0+B-1),O!==V&&(i.activeTexture(V),O=V)}function A(V,Be,oe){oe===void 0&&(O===null?oe=i.TEXTURE0+B-1:oe=O);let _e=K[oe];_e===void 0&&(_e={type:void 0,texture:void 0},K[oe]=_e),(_e.type!==V||_e.texture!==Be)&&(O!==oe&&(i.activeTexture(oe),O=oe),i.bindTexture(V,Be||J[V]),_e.type=V,_e.texture=Be)}function Z(){let V=K[O];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function ue(){try{i.compressedTexImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ye(){try{i.compressedTexImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function pe(){try{i.texSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Te(){try{i.texSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Re(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Me(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function $e(){try{i.texStorage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function be(){try{i.texStorage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ue(){try{i.texImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ze(){try{i.texImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ze(V){k.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),k.copy(V))}function we(V){re.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),re.copy(V))}function rt(V,Be){let oe=c.get(Be);oe===void 0&&(oe=new WeakMap,c.set(Be,oe));let _e=oe.get(V);_e===void 0&&(_e=i.getUniformBlockIndex(Be,V.name),oe.set(V,_e))}function et(V,Be){let _e=c.get(Be).get(V);a.get(Be)!==_e&&(i.uniformBlockBinding(Be,_e,V.__bindingPointIndex),a.set(Be,_e))}function It(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},O=null,K={},h={},f=new WeakMap,u=[],d=null,p=!1,g=null,m=null,y=null,b=null,_=null,x=null,P=null,E=new Pe(0,0,0),R=0,w=!1,z=null,v=null,S=null,H=null,U=null,k.set(0,0,i.canvas.width,i.canvas.height),re.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),r.reset()}return{buffers:{color:s,depth:o,stencil:r},enable:ce,disable:Q,bindFramebuffer:le,drawBuffers:q,useProgram:he,setBlending:M,setMaterial:ee,setFlipSided:de,setCullFace:ne,setLineWidth:xe,setPolygonOffset:De,setScissorTest:Se,activeTexture:L,bindTexture:A,unbindTexture:Z,compressedTexImage2D:ue,compressedTexImage3D:ye,texImage2D:Ue,texImage3D:Ze,updateUBOMapping:rt,uniformBlockBinding:et,texStorage2D:$e,texStorage3D:be,texSubImage2D:pe,texSubImage3D:Te,compressedTexSubImage2D:Re,compressedTexSubImage3D:Me,scissor:ze,viewport:we,reset:It}}function uf(i,e,t,n){let s=yy(n);switch(t){case Uf:return i*e;case Of:return i*e;case zf:return i*e*2;case Bf:return i*e/s.components*s.byteLength;case Eh:return i*e/s.components*s.byteLength;case kf:return i*e*2/s.components*s.byteLength;case Sh:return i*e*2/s.components*s.byteLength;case Hf:return i*e*3/s.components*s.byteLength;case zn:return i*e*4/s.components*s.byteLength;case Th:return i*e*4/s.components*s.byteLength;case Fo:case Go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Vo:case Wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ic:case rc:return Math.max(i,16)*Math.max(e,8)/4;case nc:case sc:return Math.max(i,8)*Math.max(e,8)/2;case oc:case ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case lc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case fc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case uc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case dc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case pc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case mc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case gc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case yc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case _c:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case vc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case xc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case bc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Mc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Xo:case Ec:case Sc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ff:case Tc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case wc:case Rc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function yy(i){switch(i){case wi:case Lf:return{byteLength:1,components:1};case Lr:case Df:case Mn:return{byteLength:2,components:1};case bh:case Mh:return{byteLength:2,components:4};case cs:case xh:case ei:return{byteLength:4,components:1};case Nf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function _y(i,e,t,n,s,o,r){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ae,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,A){return d?new OffscreenCanvas(L,A):Qo("canvas")}function g(L,A,Z){let ue=1,ye=Se(L);if((ye.width>Z||ye.height>Z)&&(ue=Z/Math.max(ye.width,ye.height)),ue<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let pe=Math.floor(ue*ye.width),Te=Math.floor(ue*ye.height);f===void 0&&(f=p(pe,Te));let Re=A?p(pe,Te):f;return Re.width=pe,Re.height=Te,Re.getContext("2d").drawImage(L,0,0,pe,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ye.width+"x"+ye.height+") to ("+pe+"x"+Te+")."),Re}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ye.width+"x"+ye.height+")."),L;return L}function m(L){return L.generateMipmaps&&L.minFilter!==Tn&&L.minFilter!==yn}function y(L){i.generateMipmap(L)}function b(L,A,Z,ue,ye=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let pe=A;if(A===i.RED&&(Z===i.FLOAT&&(pe=i.R32F),Z===i.HALF_FLOAT&&(pe=i.R16F),Z===i.UNSIGNED_BYTE&&(pe=i.R8)),A===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(pe=i.R8UI),Z===i.UNSIGNED_SHORT&&(pe=i.R16UI),Z===i.UNSIGNED_INT&&(pe=i.R32UI),Z===i.BYTE&&(pe=i.R8I),Z===i.SHORT&&(pe=i.R16I),Z===i.INT&&(pe=i.R32I)),A===i.RG&&(Z===i.FLOAT&&(pe=i.RG32F),Z===i.HALF_FLOAT&&(pe=i.RG16F),Z===i.UNSIGNED_BYTE&&(pe=i.RG8)),A===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(pe=i.RG8UI),Z===i.UNSIGNED_SHORT&&(pe=i.RG16UI),Z===i.UNSIGNED_INT&&(pe=i.RG32UI),Z===i.BYTE&&(pe=i.RG8I),Z===i.SHORT&&(pe=i.RG16I),Z===i.INT&&(pe=i.RG32I)),A===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(pe=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(pe=i.RGB16UI),Z===i.UNSIGNED_INT&&(pe=i.RGB32UI),Z===i.BYTE&&(pe=i.RGB8I),Z===i.SHORT&&(pe=i.RGB16I),Z===i.INT&&(pe=i.RGB32I)),A===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(pe=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(pe=i.RGBA16UI),Z===i.UNSIGNED_INT&&(pe=i.RGBA32UI),Z===i.BYTE&&(pe=i.RGBA8I),Z===i.SHORT&&(pe=i.RGBA16I),Z===i.INT&&(pe=i.RGBA32I)),A===i.RGB&&Z===i.UNSIGNED_INT_5_9_9_9_REV&&(pe=i.RGB9_E5),A===i.RGBA){let Te=ye?Zo:dt.getTransfer(ue);Z===i.FLOAT&&(pe=i.RGBA32F),Z===i.HALF_FLOAT&&(pe=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(pe=Te===Rt?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(pe=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(pe=i.RGB5_A1)}return(pe===i.R16F||pe===i.R32F||pe===i.RG16F||pe===i.RG32F||pe===i.RGBA16F||pe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function _(L,A){let Z;return L?A===null||A===cs||A===js?Z=i.DEPTH24_STENCIL8:A===ei?Z=i.DEPTH32F_STENCIL8:A===Lr&&(Z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===cs||A===js?Z=i.DEPTH_COMPONENT24:A===ei?Z=i.DEPTH_COMPONENT32F:A===Lr&&(Z=i.DEPTH_COMPONENT16),Z}function x(L,A){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Tn&&L.minFilter!==yn?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function P(L){let A=L.target;A.removeEventListener("dispose",P),R(A),A.isVideoTexture&&h.delete(A)}function E(L){let A=L.target;A.removeEventListener("dispose",E),z(A)}function R(L){let A=n.get(L);if(A.__webglInit===void 0)return;let Z=L.source,ue=u.get(Z);if(ue){let ye=ue[A.__cacheKey];ye.usedTimes--,ye.usedTimes===0&&w(L),Object.keys(ue).length===0&&u.delete(Z)}n.remove(L)}function w(L){let A=n.get(L);i.deleteTexture(A.__webglTexture);let Z=L.source,ue=u.get(Z);delete ue[A.__cacheKey],r.memory.textures--}function z(L){let A=n.get(L);if(L.depthTexture&&L.depthTexture.dispose(),L.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(A.__webglFramebuffer[ue]))for(let ye=0;ye<A.__webglFramebuffer[ue].length;ye++)i.deleteFramebuffer(A.__webglFramebuffer[ue][ye]);else i.deleteFramebuffer(A.__webglFramebuffer[ue]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[ue])}else{if(Array.isArray(A.__webglFramebuffer))for(let ue=0;ue<A.__webglFramebuffer.length;ue++)i.deleteFramebuffer(A.__webglFramebuffer[ue]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ue=0;ue<A.__webglColorRenderbuffer.length;ue++)A.__webglColorRenderbuffer[ue]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[ue]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let Z=L.textures;for(let ue=0,ye=Z.length;ue<ye;ue++){let pe=n.get(Z[ue]);pe.__webglTexture&&(i.deleteTexture(pe.__webglTexture),r.memory.textures--),n.remove(Z[ue])}n.remove(L)}let v=0;function S(){v=0}function H(){let L=v;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),v+=1,L}function U(L){let A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function B(L,A){let Z=n.get(L);if(L.isVideoTexture&&xe(L),L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){let ue=L.image;if(ue===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{re(Z,L,A);return}}t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+A)}function C(L,A){let Z=n.get(L);if(L.version>0&&Z.__version!==L.version){re(Z,L,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+A)}function D(L,A){let Z=n.get(L);if(L.version>0&&Z.__version!==L.version){re(Z,L,A);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+A)}function N(L,A){let Z=n.get(L);if(L.version>0&&Z.__version!==L.version){X(Z,L,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+A)}let O={[fi]:i.REPEAT,[Wn]:i.CLAMP_TO_EDGE,[tc]:i.MIRRORED_REPEAT},K={[Tn]:i.NEAREST,[np]:i.NEAREST_MIPMAP_NEAREST,[lo]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[cl]:i.LINEAR_MIPMAP_NEAREST,[Si]:i.LINEAR_MIPMAP_LINEAR},F={[op]:i.NEVER,[up]:i.ALWAYS,[ap]:i.LESS,[Vf]:i.LEQUAL,[lp]:i.EQUAL,[fp]:i.GEQUAL,[cp]:i.GREATER,[hp]:i.NOTEQUAL};function fe(L,A){if(A.type===ei&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===yn||A.magFilter===cl||A.magFilter===lo||A.magFilter===Si||A.minFilter===yn||A.minFilter===cl||A.minFilter===lo||A.minFilter===Si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,O[A.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,O[A.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,O[A.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,K[A.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,K[A.minFilter]),A.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,F[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Tn||A.minFilter!==lo&&A.minFilter!==Si||A.type===ei&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function k(L,A){let Z=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",P));let ue=A.source,ye=u.get(ue);ye===void 0&&(ye={},u.set(ue,ye));let pe=U(A);if(pe!==L.__cacheKey){ye[pe]===void 0&&(ye[pe]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,Z=!0),ye[pe].usedTimes++;let Te=ye[L.__cacheKey];Te!==void 0&&(ye[L.__cacheKey].usedTimes--,Te.usedTimes===0&&w(A)),L.__cacheKey=pe,L.__webglTexture=ye[pe].texture}return Z}function re(L,A,Z){let ue=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ue=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ue=i.TEXTURE_3D);let ye=k(L,A),pe=A.source;t.bindTexture(ue,L.__webglTexture,i.TEXTURE0+Z);let Te=n.get(pe);if(pe.version!==Te.__version||ye===!0){t.activeTexture(i.TEXTURE0+Z);let Re=dt.getPrimaries(dt.workingColorSpace),Me=A.colorSpace===li?null:dt.getPrimaries(A.colorSpace),$e=A.colorSpace===li||Re===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let be=g(A.image,!1,s.maxTextureSize);be=De(A,be);let Ue=o.convert(A.format,A.colorSpace),Ze=o.convert(A.type),ze=b(A.internalFormat,Ue,Ze,A.colorSpace,A.isVideoTexture);fe(ue,A);let we,rt=A.mipmaps,et=A.isVideoTexture!==!0,It=Te.__version===void 0||ye===!0,V=pe.dataReady,Be=x(A,be);if(A.isDepthTexture)ze=_(A.format===er,A.type),It&&(et?t.texStorage2D(i.TEXTURE_2D,1,ze,be.width,be.height):t.texImage2D(i.TEXTURE_2D,0,ze,be.width,be.height,0,Ue,Ze,null));else if(A.isDataTexture)if(rt.length>0){et&&It&&t.texStorage2D(i.TEXTURE_2D,Be,ze,rt[0].width,rt[0].height);for(let oe=0,_e=rt.length;oe<_e;oe++)we=rt[oe],et?V&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,we.width,we.height,Ue,Ze,we.data):t.texImage2D(i.TEXTURE_2D,oe,ze,we.width,we.height,0,Ue,Ze,we.data);A.generateMipmaps=!1}else et?(It&&t.texStorage2D(i.TEXTURE_2D,Be,ze,be.width,be.height),V&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be.width,be.height,Ue,Ze,be.data)):t.texImage2D(i.TEXTURE_2D,0,ze,be.width,be.height,0,Ue,Ze,be.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){et&&It&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,ze,rt[0].width,rt[0].height,be.depth);for(let oe=0,_e=rt.length;oe<_e;oe++)if(we=rt[oe],A.format!==zn)if(Ue!==null)if(et){if(V)if(A.layerUpdates.size>0){let He=uf(we.width,we.height,A.format,A.type);for(let ke of A.layerUpdates){let ht=we.data.subarray(ke*He/we.data.BYTES_PER_ELEMENT,(ke+1)*He/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,ke,we.width,we.height,1,Ue,ht,0,0)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,we.width,we.height,be.depth,Ue,we.data,0,0)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,ze,we.width,we.height,be.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else et?V&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,we.width,we.height,be.depth,Ue,Ze,we.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,ze,we.width,we.height,be.depth,0,Ue,Ze,we.data)}else{et&&It&&t.texStorage2D(i.TEXTURE_2D,Be,ze,rt[0].width,rt[0].height);for(let oe=0,_e=rt.length;oe<_e;oe++)we=rt[oe],A.format!==zn?Ue!==null?et?V&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,we.width,we.height,Ue,we.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,ze,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?V&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,we.width,we.height,Ue,Ze,we.data):t.texImage2D(i.TEXTURE_2D,oe,ze,we.width,we.height,0,Ue,Ze,we.data)}else if(A.isDataArrayTexture)if(et){if(It&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,ze,be.width,be.height,be.depth),V)if(A.layerUpdates.size>0){let oe=uf(be.width,be.height,A.format,A.type);for(let _e of A.layerUpdates){let He=be.data.subarray(_e*oe/be.data.BYTES_PER_ELEMENT,(_e+1)*oe/be.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,_e,be.width,be.height,1,Ue,Ze,He)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,be.width,be.height,be.depth,Ue,Ze,be.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ze,be.width,be.height,be.depth,0,Ue,Ze,be.data);else if(A.isData3DTexture)et?(It&&t.texStorage3D(i.TEXTURE_3D,Be,ze,be.width,be.height,be.depth),V&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,be.width,be.height,be.depth,Ue,Ze,be.data)):t.texImage3D(i.TEXTURE_3D,0,ze,be.width,be.height,be.depth,0,Ue,Ze,be.data);else if(A.isFramebufferTexture){if(It)if(et)t.texStorage2D(i.TEXTURE_2D,Be,ze,be.width,be.height);else{let oe=be.width,_e=be.height;for(let He=0;He<Be;He++)t.texImage2D(i.TEXTURE_2D,He,ze,oe,_e,0,Ue,Ze,null),oe>>=1,_e>>=1}}else if(rt.length>0){if(et&&It){let oe=Se(rt[0]);t.texStorage2D(i.TEXTURE_2D,Be,ze,oe.width,oe.height)}for(let oe=0,_e=rt.length;oe<_e;oe++)we=rt[oe],et?V&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Ue,Ze,we):t.texImage2D(i.TEXTURE_2D,oe,ze,Ue,Ze,we);A.generateMipmaps=!1}else if(et){if(It){let oe=Se(be);t.texStorage2D(i.TEXTURE_2D,Be,ze,oe.width,oe.height)}V&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ue,Ze,be)}else t.texImage2D(i.TEXTURE_2D,0,ze,Ue,Ze,be);m(A)&&y(ue),Te.__version=pe.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function X(L,A,Z){if(A.image.length!==6)return;let ue=k(L,A),ye=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+Z);let pe=n.get(ye);if(ye.version!==pe.__version||ue===!0){t.activeTexture(i.TEXTURE0+Z);let Te=dt.getPrimaries(dt.workingColorSpace),Re=A.colorSpace===li?null:dt.getPrimaries(A.colorSpace),Me=A.colorSpace===li||Te===Re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let $e=A.isCompressedTexture||A.image[0].isCompressedTexture,be=A.image[0]&&A.image[0].isDataTexture,Ue=[];for(let _e=0;_e<6;_e++)!$e&&!be?Ue[_e]=g(A.image[_e],!0,s.maxCubemapSize):Ue[_e]=be?A.image[_e].image:A.image[_e],Ue[_e]=De(A,Ue[_e]);let Ze=Ue[0],ze=o.convert(A.format,A.colorSpace),we=o.convert(A.type),rt=b(A.internalFormat,ze,we,A.colorSpace),et=A.isVideoTexture!==!0,It=pe.__version===void 0||ue===!0,V=ye.dataReady,Be=x(A,Ze);fe(i.TEXTURE_CUBE_MAP,A);let oe;if($e){et&&It&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,rt,Ze.width,Ze.height);for(let _e=0;_e<6;_e++){oe=Ue[_e].mipmaps;for(let He=0;He<oe.length;He++){let ke=oe[He];A.format!==zn?ze!==null?et?V&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He,0,0,ke.width,ke.height,ze,ke.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He,rt,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):et?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He,0,0,ke.width,ke.height,ze,we,ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He,rt,ke.width,ke.height,0,ze,we,ke.data)}}}else{if(oe=A.mipmaps,et&&It){oe.length>0&&Be++;let _e=Se(Ue[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,rt,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(be){et?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Ue[_e].width,Ue[_e].height,ze,we,Ue[_e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,rt,Ue[_e].width,Ue[_e].height,0,ze,we,Ue[_e].data);for(let He=0;He<oe.length;He++){let ht=oe[He].image[_e].image;et?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He+1,0,0,ht.width,ht.height,ze,we,ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He+1,rt,ht.width,ht.height,0,ze,we,ht.data)}}else{et?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ze,we,Ue[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,rt,ze,we,Ue[_e]);for(let He=0;He<oe.length;He++){let ke=oe[He];et?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He+1,0,0,ze,we,ke.image[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,He+1,rt,ze,we,ke.image[_e])}}}m(A)&&y(i.TEXTURE_CUBE_MAP),pe.__version=ye.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function J(L,A,Z,ue,ye,pe){let Te=o.convert(Z.format,Z.colorSpace),Re=o.convert(Z.type),Me=b(Z.internalFormat,Te,Re,Z.colorSpace);if(!n.get(A).__hasExternalTextures){let be=Math.max(1,A.width>>pe),Ue=Math.max(1,A.height>>pe);ye===i.TEXTURE_3D||ye===i.TEXTURE_2D_ARRAY?t.texImage3D(ye,pe,Me,be,Ue,A.depth,0,Te,Re,null):t.texImage2D(ye,pe,Me,be,Ue,0,Te,Re,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),ne(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,ye,n.get(Z).__webglTexture,0,de(A)):(ye===i.TEXTURE_2D||ye>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ye<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ue,ye,n.get(Z).__webglTexture,pe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(L,A,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,L),A.depthBuffer){let ue=A.depthTexture,ye=ue&&ue.isDepthTexture?ue.type:null,pe=_(A.stencilBuffer,ye),Te=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=de(A);ne(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re,pe,A.width,A.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,pe,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,pe,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,L)}else{let ue=A.textures;for(let ye=0;ye<ue.length;ye++){let pe=ue[ye],Te=o.convert(pe.format,pe.colorSpace),Re=o.convert(pe.type),Me=b(pe.internalFormat,Te,Re,pe.colorSpace),$e=de(A);Z&&ne(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,$e,Me,A.width,A.height):ne(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$e,Me,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Me,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Q(L,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(A.depthTexture).__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),B(A.depthTexture,0);let ue=n.get(A.depthTexture).__webglTexture,ye=de(A);if(A.depthTexture.format===qs)ne(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0,ye):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0);else if(A.depthTexture.format===er)ne(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0,ye):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function le(L){let A=n.get(L),Z=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){let ue=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ue){let ye=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ue.removeEventListener("dispose",ye)};ue.addEventListener("dispose",ye),A.__depthDisposeCallback=ye}A.__boundDepthTexture=ue}if(L.depthTexture&&!A.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");Q(A.__webglFramebuffer,L)}else if(Z){A.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ue]),A.__webglDepthbuffer[ue]===void 0)A.__webglDepthbuffer[ue]=i.createRenderbuffer(),ce(A.__webglDepthbuffer[ue],L,!1);else{let ye=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=A.__webglDepthbuffer[ue];i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,pe)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),ce(A.__webglDepthbuffer,L,!1);else{let ue=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,ye)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function q(L,A,Z){let ue=n.get(L);A!==void 0&&J(ue.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&le(L)}function he(L){let A=L.texture,Z=n.get(L),ue=n.get(A);L.addEventListener("dispose",E);let ye=L.textures,pe=L.isWebGLCubeRenderTarget===!0,Te=ye.length>1;if(Te||(ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture()),ue.__version=A.version,r.memory.textures++),pe){Z.__webglFramebuffer=[];for(let Re=0;Re<6;Re++)if(A.mipmaps&&A.mipmaps.length>0){Z.__webglFramebuffer[Re]=[];for(let Me=0;Me<A.mipmaps.length;Me++)Z.__webglFramebuffer[Re][Me]=i.createFramebuffer()}else Z.__webglFramebuffer[Re]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Re=0;Re<A.mipmaps.length;Re++)Z.__webglFramebuffer[Re]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Te)for(let Re=0,Me=ye.length;Re<Me;Re++){let $e=n.get(ye[Re]);$e.__webglTexture===void 0&&($e.__webglTexture=i.createTexture(),r.memory.textures++)}if(L.samples>0&&ne(L)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Re=0;Re<ye.length;Re++){let Me=ye[Re];Z.__webglColorRenderbuffer[Re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[Re]);let $e=o.convert(Me.format,Me.colorSpace),be=o.convert(Me.type),Ue=b(Me.internalFormat,$e,be,Me.colorSpace,L.isXRRenderTarget===!0),Ze=de(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze,Ue,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,Z.__webglColorRenderbuffer[Re])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),ce(Z.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pe){t.bindTexture(i.TEXTURE_CUBE_MAP,ue.__webglTexture),fe(i.TEXTURE_CUBE_MAP,A);for(let Re=0;Re<6;Re++)if(A.mipmaps&&A.mipmaps.length>0)for(let Me=0;Me<A.mipmaps.length;Me++)J(Z.__webglFramebuffer[Re][Me],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Me);else J(Z.__webglFramebuffer[Re],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0);m(A)&&y(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let Re=0,Me=ye.length;Re<Me;Re++){let $e=ye[Re],be=n.get($e);t.bindTexture(i.TEXTURE_2D,be.__webglTexture),fe(i.TEXTURE_2D,$e),J(Z.__webglFramebuffer,L,$e,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,0),m($e)&&y(i.TEXTURE_2D)}t.unbindTexture()}else{let Re=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Re=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Re,ue.__webglTexture),fe(Re,A),A.mipmaps&&A.mipmaps.length>0)for(let Me=0;Me<A.mipmaps.length;Me++)J(Z.__webglFramebuffer[Me],L,A,i.COLOR_ATTACHMENT0,Re,Me);else J(Z.__webglFramebuffer,L,A,i.COLOR_ATTACHMENT0,Re,0);m(A)&&y(Re),t.unbindTexture()}L.depthBuffer&&le(L)}function ve(L){let A=L.textures;for(let Z=0,ue=A.length;Z<ue;Z++){let ye=A[Z];if(m(ye)){let pe=L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Te=n.get(ye).__webglTexture;t.bindTexture(pe,Te),y(pe),t.unbindTexture()}}}let $=[],M=[];function ee(L){if(L.samples>0){if(ne(L)===!1){let A=L.textures,Z=L.width,ue=L.height,ye=i.COLOR_BUFFER_BIT,pe=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(L),Re=A.length>1;if(Re)for(let Me=0;Me<A.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Me=0;Me<A.length;Me++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ye|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ye|=i.STENCIL_BUFFER_BIT)),Re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Me]);let $e=n.get(A[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$e,0)}i.blitFramebuffer(0,0,Z,ue,0,0,Z,ue,ye,i.NEAREST),c===!0&&($.length=0,M.length=0,$.push(i.COLOR_ATTACHMENT0+Me),L.depthBuffer&&L.resolveDepthBuffer===!1&&($.push(pe),M.push(pe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,M)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Re)for(let Me=0;Me<A.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Me]);let $e=n.get(A[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,$e,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let A=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function de(L){return Math.min(s.maxSamples,L.samples)}function ne(L){let A=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function xe(L){let A=r.render.frame;h.get(L)!==A&&(h.set(L,A),L.update())}function De(L,A){let Z=L.colorSpace,ue=L.format,ye=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Z!==Wi&&Z!==li&&(dt.getTransfer(Z)===Rt?(ue!==zn||ye!==wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),A}function Se(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=S,this.setTexture2D=B,this.setTexture2DArray=C,this.setTexture3D=D,this.setTextureCube=N,this.rebindTextures=q,this.setupRenderTarget=he,this.updateRenderTargetMipmap=ve,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=J,this.useMultisampledRTT=ne}function vy(i,e){function t(n,s=li){let o,r=dt.getTransfer(s);if(n===wi)return i.UNSIGNED_BYTE;if(n===bh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Mh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Nf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Lf)return i.BYTE;if(n===Df)return i.SHORT;if(n===Lr)return i.UNSIGNED_SHORT;if(n===xh)return i.INT;if(n===cs)return i.UNSIGNED_INT;if(n===ei)return i.FLOAT;if(n===Mn)return i.HALF_FLOAT;if(n===Uf)return i.ALPHA;if(n===Hf)return i.RGB;if(n===zn)return i.RGBA;if(n===Of)return i.LUMINANCE;if(n===zf)return i.LUMINANCE_ALPHA;if(n===qs)return i.DEPTH_COMPONENT;if(n===er)return i.DEPTH_STENCIL;if(n===Bf)return i.RED;if(n===Eh)return i.RED_INTEGER;if(n===kf)return i.RG;if(n===Sh)return i.RG_INTEGER;if(n===Th)return i.RGBA_INTEGER;if(n===Fo||n===Go||n===Vo||n===Wo)if(r===Rt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Fo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Go)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Fo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Go)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nc||n===ic||n===sc||n===rc)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===nc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ic)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===oc||n===ac||n===lc)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(n===oc||n===ac)return r===Rt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===lc)return r===Rt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===cc||n===hc||n===fc||n===uc||n===dc||n===pc||n===mc||n===gc||n===yc||n===_c||n===vc||n===xc||n===bc||n===Mc)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(n===cc)return r===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hc)return r===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fc)return r===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===uc)return r===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===dc)return r===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===pc)return r===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mc)return r===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gc)return r===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yc)return r===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_c)return r===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vc)return r===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xc)return r===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bc)return r===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Mc)return r===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xo||n===Ec||n===Sc)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(n===Xo)return r===Rt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ec)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ff||n===Tc||n===wc||n===Rc)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(n===Xo)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Tc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===js?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function Sy(i,e){function t(m,y){m.matrixAutoUpdate===!0&&m.updateMatrix(),y.value.copy(m.matrix)}function n(m,y){y.color.getRGB(m.fogColor.value,Yf(i)),y.isFog?(m.fogNear.value=y.near,m.fogFar.value=y.far):y.isFogExp2&&(m.fogDensity.value=y.density)}function s(m,y,b,_,x){y.isMeshBasicMaterial||y.isMeshLambertMaterial?o(m,y):y.isMeshToonMaterial?(o(m,y),f(m,y)):y.isMeshPhongMaterial?(o(m,y),h(m,y)):y.isMeshStandardMaterial?(o(m,y),u(m,y),y.isMeshPhysicalMaterial&&d(m,y,x)):y.isMeshMatcapMaterial?(o(m,y),p(m,y)):y.isMeshDepthMaterial?o(m,y):y.isMeshDistanceMaterial?(o(m,y),g(m,y)):y.isMeshNormalMaterial?o(m,y):y.isLineBasicMaterial?(r(m,y),y.isLineDashedMaterial&&a(m,y)):y.isPointsMaterial?c(m,y,b,_):y.isSpriteMaterial?l(m,y):y.isShadowMaterial?(m.color.value.copy(y.color),m.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function o(m,y){m.opacity.value=y.opacity,y.color&&m.diffuse.value.copy(y.color),y.emissive&&m.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(m.map.value=y.map,t(y.map,m.mapTransform)),y.alphaMap&&(m.alphaMap.value=y.alphaMap,t(y.alphaMap,m.alphaMapTransform)),y.bumpMap&&(m.bumpMap.value=y.bumpMap,t(y.bumpMap,m.bumpMapTransform),m.bumpScale.value=y.bumpScale,y.side===_n&&(m.bumpScale.value*=-1)),y.normalMap&&(m.normalMap.value=y.normalMap,t(y.normalMap,m.normalMapTransform),m.normalScale.value.copy(y.normalScale),y.side===_n&&m.normalScale.value.negate()),y.displacementMap&&(m.displacementMap.value=y.displacementMap,t(y.displacementMap,m.displacementMapTransform),m.displacementScale.value=y.displacementScale,m.displacementBias.value=y.displacementBias),y.emissiveMap&&(m.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,m.emissiveMapTransform)),y.specularMap&&(m.specularMap.value=y.specularMap,t(y.specularMap,m.specularMapTransform)),y.alphaTest>0&&(m.alphaTest.value=y.alphaTest);let b=e.get(y),_=b.envMap,x=b.envMapRotation;_&&(m.envMap.value=_,rs.copy(x),rs.x*=-1,rs.y*=-1,rs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),m.envMapRotation.value.setFromMatrix4(Ey.makeRotationFromEuler(rs)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=y.reflectivity,m.ior.value=y.ior,m.refractionRatio.value=y.refractionRatio),y.lightMap&&(m.lightMap.value=y.lightMap,m.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,m.lightMapTransform)),y.aoMap&&(m.aoMap.value=y.aoMap,m.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,m.aoMapTransform))}function r(m,y){m.diffuse.value.copy(y.color),m.opacity.value=y.opacity,y.map&&(m.map.value=y.map,t(y.map,m.mapTransform))}function a(m,y){m.dashSize.value=y.dashSize,m.totalSize.value=y.dashSize+y.gapSize,m.scale.value=y.scale}function c(m,y,b,_){m.diffuse.value.copy(y.color),m.opacity.value=y.opacity,m.size.value=y.size*b,m.scale.value=_*.5,y.map&&(m.map.value=y.map,t(y.map,m.uvTransform)),y.alphaMap&&(m.alphaMap.value=y.alphaMap,t(y.alphaMap,m.alphaMapTransform)),y.alphaTest>0&&(m.alphaTest.value=y.alphaTest)}function l(m,y){m.diffuse.value.copy(y.color),m.opacity.value=y.opacity,m.rotation.value=y.rotation,y.map&&(m.map.value=y.map,t(y.map,m.mapTransform)),y.alphaMap&&(m.alphaMap.value=y.alphaMap,t(y.alphaMap,m.alphaMapTransform)),y.alphaTest>0&&(m.alphaTest.value=y.alphaTest)}function h(m,y){m.specular.value.copy(y.specular),m.shininess.value=Math.max(y.shininess,1e-4)}function f(m,y){y.gradientMap&&(m.gradientMap.value=y.gradientMap)}function u(m,y){m.metalness.value=y.metalness,y.metalnessMap&&(m.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,m.metalnessMapTransform)),m.roughness.value=y.roughness,y.roughnessMap&&(m.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,m.roughnessMapTransform)),y.envMap&&(m.envMapIntensity.value=y.envMapIntensity)}function d(m,y,b){m.ior.value=y.ior,y.sheen>0&&(m.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),m.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(m.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,m.sheenColorMapTransform)),y.sheenRoughnessMap&&(m.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,m.sheenRoughnessMapTransform))),y.clearcoat>0&&(m.clearcoat.value=y.clearcoat,m.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(m.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,m.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(m.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===_n&&m.clearcoatNormalScale.value.negate())),y.dispersion>0&&(m.dispersion.value=y.dispersion),y.iridescence>0&&(m.iridescence.value=y.iridescence,m.iridescenceIOR.value=y.iridescenceIOR,m.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(m.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,m.iridescenceMapTransform)),y.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),y.transmission>0&&(m.transmission.value=y.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),y.transmissionMap&&(m.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,m.transmissionMapTransform)),m.thickness.value=y.thickness,y.thicknessMap&&(m.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=y.attenuationDistance,m.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(m.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(m.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=y.specularIntensity,m.specularColor.value.copy(y.specularColor),y.specularColorMap&&(m.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,m.specularColorMapTransform)),y.specularIntensityMap&&(m.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,y){y.matcap&&(m.matcap.value=y.matcap)}function g(m,y){let b=e.get(y).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ty(i,e,t,n){let s={},o={},r=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,_){let x=_.program;n.uniformBlockBinding(b,x)}function l(b,_){let x=s[b.id];x===void 0&&(p(b),x=h(b),s[b.id]=x,b.addEventListener("dispose",m));let P=_.program;n.updateUBOMapping(b,P);let E=e.render.frame;o[b.id]!==E&&(u(b),o[b.id]=E)}function h(b){let _=f();b.__bindingPointIndex=_;let x=i.createBuffer(),P=b.__size,E=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,P,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,x),x}function f(){for(let b=0;b<a;b++)if(r.indexOf(b)===-1)return r.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let _=s[b.id],x=b.uniforms,P=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let E=0,R=x.length;E<R;E++){let w=Array.isArray(x[E])?x[E]:[x[E]];for(let z=0,v=w.length;z<v;z++){let S=w[z];if(d(S,E,z,P)===!0){let H=S.__offset,U=Array.isArray(S.value)?S.value:[S.value],B=0;for(let C=0;C<U.length;C++){let D=U[C],N=g(D);typeof D=="number"||typeof D=="boolean"?(S.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,H+B,S.__data)):D.isMatrix3?(S.__data[0]=D.elements[0],S.__data[1]=D.elements[1],S.__data[2]=D.elements[2],S.__data[3]=0,S.__data[4]=D.elements[3],S.__data[5]=D.elements[4],S.__data[6]=D.elements[5],S.__data[7]=0,S.__data[8]=D.elements[6],S.__data[9]=D.elements[7],S.__data[10]=D.elements[8],S.__data[11]=0):(D.toArray(S.__data,B),B+=N.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,S.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,_,x,P){let E=b.value,R=_+"_"+x;if(P[R]===void 0)return typeof E=="number"||typeof E=="boolean"?P[R]=E:P[R]=E.clone(),!0;{let w=P[R];if(typeof E=="number"||typeof E=="boolean"){if(w!==E)return P[R]=E,!0}else if(w.equals(E)===!1)return w.copy(E),!0}return!1}function p(b){let _=b.uniforms,x=0,P=16;for(let R=0,w=_.length;R<w;R++){let z=Array.isArray(_[R])?_[R]:[_[R]];for(let v=0,S=z.length;v<S;v++){let H=z[v],U=Array.isArray(H.value)?H.value:[H.value];for(let B=0,C=U.length;B<C;B++){let D=U[B],N=g(D),O=x%P,K=O%N.boundary,F=O+K;x+=K,F!==0&&P-F<N.storage&&(x+=P-F),H.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=x,x+=N.storage}}}let E=x%P;return E>0&&(x+=P-E),b.__size=x,b.__cache={},this}function g(b){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=48,_.storage=48):b.isMatrix4?(_.boundary=64,_.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),_}function m(b){let _=b.target;_.removeEventListener("dispose",m);let x=r.indexOf(_.__bindingPointIndex);r.splice(x,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete o[_.id]}function y(){for(let b in s)i.deleteBuffer(s[b]);r=[],s={},o={}}return{bind:c,update:l,dispose:y}}function Lo(i,e,t,n,s,o){Ws.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(br.x=o*Ws.x-s*Ws.y,br.y=s*Ws.x+o*Ws.y):br.copy(Ws),i.copy(e),i.x+=br.x,i.y+=br.y,i.applyMatrix4(Qf)}function No(i,e,t,n,s,o){let r=i.geometry.attributes.position;if(da.fromBufferAttribute(r,s),pa.fromBufferAttribute(r,o),t.distanceSqToSegment(da,pa,Bl,gf)>n)return;Bl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Bl);if(!(c<e.near||c>e.far))return{distance:c,point:gf.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}function xf(i,e,t,n,s,o,r){let a=qc.distanceSqToPoint(i);if(a<t){let c=new T;qc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;o.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}function Ch(){let i=0,e=0,t=0,n=0;function s(o,r,a,c){i=o,e=a,t=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,h,f){let u=(r-o)/l-(a-o)/(l+h)+(a-r)/h,d=(a-r)/h-(c-r)/(h+f)+(c-a)/f;u*=h,d*=h,s(r,a,u,d)},calc:function(o){let r=o*o,a=r*o;return i+e*o+t*r+n*a}}}function bf(i,e,t,n,s){let o=(n-e)*.5,r=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+o+r)*c+(-3*t+3*n-2*o-r)*a+o*i+t}function wy(i,e){let t=1-i;return t*t*e}function Ry(i,e){return 2*(1-i)*i*e}function Ay(i,e){return i*i*e}function Cr(i,e,t,n){return wy(i,e)+Ry(i,t)+Ay(i,n)}function Cy(i,e){let t=1-i;return t*t*t*e}function Py(i,e){let t=1-i;return 3*t*t*i*e}function Iy(i,e){return 3*(1-i)*i*i*e}function Ly(i,e){return i*i*i*e}function Pr(i,e,t,n,s){return Cy(i,e)+Py(i,t)+Iy(i,n)+Ly(i,s)}function jf(i,e,t,n,s){let o,r;if(s===$y(i,e,t,n)>0)for(o=e;o<t;o+=n)r=Mf(o,i[o],i[o+1],r);else for(o=t-n;o>=e;o-=n)r=Mf(o,i[o],i[o+1],r);return r&&La(r,r.next)&&(Vr(r),r=r.next),r}function ps(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(La(t,t.next)||Bt(t.prev,t,t.next)===0)){if(Vr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Fr(i,e,t,n,s,o,r){if(!i)return;!r&&o&&Vy(i,n,s,o);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,o?Uy(i,n,s,o):Ny(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),Vr(i),i=l.next,a=l.next;continue}if(i=l,i===a){r?r===1?(i=Hy(ps(i),e,t),Fr(i,e,t,n,s,o,2)):r===2&&Oy(i,e,t,n,s,o):Fr(ps(i),e,t,n,s,o,1);break}}}function Ny(i){let e=i.prev,t=i,n=i.next;if(Bt(e,t,n)>=0)return!1;let s=e.x,o=t.x,r=n.x,a=e.y,c=t.y,l=n.y,h=s<o?s<r?s:r:o<r?o:r,f=a<c?a<l?a:l:c<l?c:l,u=s>o?s>r?s:r:o>r?o:r,d=a>c?a>l?a:l:c>l?c:l,p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&Ys(s,a,o,c,r,l,p.x,p.y)&&Bt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Uy(i,e,t,n){let s=i.prev,o=i,r=i.next;if(Bt(s,o,r)>=0)return!1;let a=s.x,c=o.x,l=r.x,h=s.y,f=o.y,u=r.y,d=a<c?a<l?a:l:c<l?c:l,p=h<f?h<u?h:u:f<u?f:u,g=a>c?a>l?a:l:c>l?c:l,m=h>f?h>u?h:u:f>u?f:u,y=jc(d,p,e,t,n),b=jc(g,m,e,t,n),_=i.prevZ,x=i.nextZ;for(;_&&_.z>=y&&x&&x.z<=b;){if(_.x>=d&&_.x<=g&&_.y>=p&&_.y<=m&&_!==s&&_!==r&&Ys(a,h,c,f,l,u,_.x,_.y)&&Bt(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=d&&x.x<=g&&x.y>=p&&x.y<=m&&x!==s&&x!==r&&Ys(a,h,c,f,l,u,x.x,x.y)&&Bt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=y;){if(_.x>=d&&_.x<=g&&_.y>=p&&_.y<=m&&_!==s&&_!==r&&Ys(a,h,c,f,l,u,_.x,_.y)&&Bt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=b;){if(x.x>=d&&x.x<=g&&x.y>=p&&x.y<=m&&x!==s&&x!==r&&Ys(a,h,c,f,l,u,x.x,x.y)&&Bt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Hy(i,e,t){let n=i;do{let s=n.prev,o=n.next.next;!La(s,o)&&eu(s,n,n.next,o)&&Gr(s,o)&&Gr(o,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(o.i/t|0),Vr(n),Vr(n.next),n=i=o),n=n.next}while(n!==i);return ps(n)}function Oy(i,e,t,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Yy(r,a)){let c=tu(r,a);r=ps(r,r.next),c=ps(c,c.next),Fr(r,e,t,n,s,o,0),Fr(c,e,t,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function zy(i,e,t,n){let s=[],o,r,a,c,l;for(o=0,r=e.length;o<r;o++)a=e[o]*n,c=o<r-1?e[o+1]*n:i.length,l=jf(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Xy(l));for(s.sort(By),o=0;o<s.length;o++)t=ky(s[o],t);return t}function By(i,e){return i.x-e.x}function ky(i,e){let t=Fy(i,e);if(!t)return e;let n=tu(t,i);return ps(n,n.next),ps(t,t.next)}function Fy(i,e){let t=e,n=-1/0,s,o=i.x,r=i.y;do{if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=o&&u>n&&(n=u,s=t.x<t.next.x?t:t.next,u===o))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,f;t=s;do o>=t.x&&t.x>=c&&o!==t.x&&Ys(r<l?o:n,r,c,l,r<l?n:o,r,t.x,t.y)&&(f=Math.abs(r-t.y)/(o-t.x),Gr(t,i)&&(f<h||f===h&&(t.x>s.x||t.x===s.x&&Gy(s,t)))&&(s=t,h=f)),t=t.next;while(t!==a);return s}function Gy(i,e){return Bt(i.prev,i,e.prev)<0&&Bt(e.next,i,i.next)<0}function Vy(i,e,t,n){let s=i;do s.z===0&&(s.z=jc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Wy(s)}function Wy(i){let e,t,n,s,o,r,a,c,l=1;do{for(t=i,i=null,o=null,r=0;t;){for(r++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,c--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;t=n}o.nextZ=null,l*=2}while(r>1);return i}function jc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Xy(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ys(i,e,t,n,s,o,r,a){return(s-r)*(e-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(t-r)*(e-a)&&(t-r)*(o-a)>=(s-r)*(n-a)}function Yy(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!qy(i,e)&&(Gr(i,e)&&Gr(e,i)&&Zy(i,e)&&(Bt(i.prev,i,e.prev)||Bt(i,e.prev,e))||La(i,e)&&Bt(i.prev,i,i.next)>0&&Bt(e.prev,e,e.next)>0)}function Bt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function La(i,e){return i.x===e.x&&i.y===e.y}function eu(i,e,t,n){let s=Bo(Bt(i,e,t)),o=Bo(Bt(i,e,n)),r=Bo(Bt(t,n,i)),a=Bo(Bt(t,n,e));return!!(s!==o&&r!==a||s===0&&zo(i,t,e)||o===0&&zo(i,n,e)||r===0&&zo(t,i,n)||a===0&&zo(t,e,n))}function zo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Bo(i){return i>0?1:i<0?-1:0}function qy(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&eu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Gr(i,e){return Bt(i.prev,i,i.next)<0?Bt(i,e,i.next)>=0&&Bt(i,i.prev,e)>=0:Bt(i,e,i.prev)<0||Bt(i,i.next,e)<0}function Zy(i,e){let t=i,n=!1,s=(i.x+e.x)/2,o=(i.y+e.y)/2;do t.y>o!=t.next.y>o&&t.next.y!==t.y&&s<(t.next.x-t.x)*(o-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function tu(i,e){let t=new eh(i.i,i.x,i.y),n=new eh(e.i,e.x,e.y),s=i.next,o=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,o.next=n,n.prev=o,n}function Mf(i,e,t,n){let s=new eh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Vr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function eh(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function $y(i,e,t,n){let s=0;for(let o=e,r=t-n;o<t;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}function Ef(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Sf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function Jy(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let o=i[n];t.shapes.push(o.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function Qy(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}function ko(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function jy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Af(){return performance.now()}var dh,_s,vs,Dd,y0,Nd,Cf,ph,Ei,Gi,_n,vt,ci,Xn,sn,_0,v0,Ud,as,Hd,Od,zd,Bd,kd,Fd,Gd,Vd,Xl,Yl,Wd,Xd,Yd,qd,Zd,$d,Kd,Jd,Qd,ql,Zl,$l,Ks,Kl,Jl,Ql,jl,Pf,jd,ep,ki,mh,gh,yh,Zr,tp,_h,vh,If,Js,Qs,Ir,ec,Ca,fi,Wn,tc,Tn,np,lo,yn,cl,Si,wi,Lf,Df,Lr,xh,cs,ei,Mn,bh,Mh,js,Nf,Uf,Hf,zn,Of,zf,qs,er,Bf,Eh,kf,Sh,Th,Fo,Go,Vo,Wo,nc,ic,sc,rc,oc,ac,lc,cc,hc,fc,uc,dc,pc,mc,gc,yc,_c,vc,xc,bc,Mc,Xo,Ec,Sc,Ff,Tc,wc,Rc,qo,Ac,hl,x0,b0,M0,ip,sp,Gf,rp,li,gn,Wi,wh,Pa,Zo,Rt,$o,Ko,Rs,E0,op,ap,lp,Vf,cp,hp,fp,up,Cc,S0,Ti,Jo,Ri,pn,T0,wr,Dr,$r,ae,st,fl,w0,R0,A0,mr,Dp,dt,As,Pc,Np,jo,Up,wn,mt,Ic,Kt,ea,Lc,rn,T,pl,C0,hs,_i,Kn,co,Cs,Ps,Is,Di,Ni,es,gr,ho,fo,ts,Hp,yr,gl,fs,vi,yl,uo,Ui,_l,po,vl,us,tt,Ls,Jn,Op,zp,Hi,mo,Un,P0,I0,Rn,ta,Bp,L0,Ds,xi,go,_r,kp,Fp,D0,N0,U0,H0,Gp,Ns,xl,on,Qn,bi,bl,Mi,Us,Hs,O0,Ml,El,Sl,Tl,wl,Rl,Bi,Xf,Oi,yo,Pe,mn,Vp,ui,Nt,qt,_o,Ht,na,ia,je,Wp,Vn,Cl,Os,Hn,vr,tn,xt,z0,ns,vo,B0,xo,bo,Mo,Pl,Eo,k0,So,G,Ie,di,qp,Zp,bt,sa,zi,F0,G0,nn,zs,Bs,Dc,ra,Nc,Il,$p,Kp,On,is,wo,Nr,ft,Qp,jp,em,tm,nm,im,sm,rm,om,am,lm,cm,hm,fm,um,dm,pm,mm,gm,ym,_m,vm,xm,bm,Mm,Em,Sm,Tm,wm,Rm,Am,Cm,Pm,Im,Lm,Dm,Nm,Um,Hm,Om,zm,Bm,km,Fm,Gm,Vm,Wm,Xm,Ym,qm,Zm,$m,Km,Jm,Qm,jm,eg,tg,ng,ig,sg,rg,og,ag,lg,cg,hg,fg,ug,dg,pg,mg,gg,yg,_g,vg,xg,bg,Mg,Eg,Sg,Tg,wg,Rg,Ag,Cg,Pg,Ig,Lg,Dg,Ng,Ug,Hg,Og,zg,Bg,kg,Fg,Gg,Vg,Wg,Xg,Yg,qg,Zg,$g,Kg,Jg,Qg,jg,e1,t1,n1,i1,s1,r1,o1,a1,l1,c1,h1,f1,u1,d1,p1,m1,g1,y1,_1,v1,x1,b1,M1,E1,S1,T1,w1,R1,A1,C1,P1,it,Ne,ai,Ro,ss,I1,nr,Xs,V0,ls,Ll,W0,Dl,Nl,Ul,Hl,os,ks,X0,ir,oa,Zf,$0,$f,Kf,Jf,K0,J0,Q0,j0,ef,Uc,Hc,Oc,Ol,$s,N2,U2,Co,W2,X2,q2,ty,Bc,kc,ly,Fc,Gc,uy,dy,my,Vc,nt,xy,Ar,by,My,Wc,Xc,rs,Ey,aa,la,ca,ha,xn,Ur,Hr,Fs,xr,Gs,Vs,Ws,br,Qf,Po,Mr,Io,df,zl,pf,fa,ua,Or,da,pa,mf,Er,Do,Bl,gf,Yc,yf,_f,ma,zr,vf,qc,Uo,Ho,ds,sr,Yn,Br,Zc,Oo,kl,Fl,Gl,hn,ga,$c,ya,Kc,_a,va,xa,ba,Jc,kr,Qc,Bn,Ma,Fe,Ai,Vi,Dy,Fi,Wr,Ky,Ea,at,ut,An,Sa,At,Ci,rr,th,nh,ih,ti,ms,sh,rh,oh,Ta,gs,ah,lh,e_,ch,Xr,wa,Vl,Tf,wf,Ra,Rf,Sr,Wl,hh,ys,fh,Yr,or,Ph,t_,Ih,n_,i_,s_,r_,o_,a_,l_,uh,Ut,tx,qr,Aa,kt=Lt(()=>{dh="169",_s={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},vs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Dd=0,y0=1,Nd=2,Cf=1,ph=2,Ei=3,Gi=0,_n=1,vt=2,ci=0,Xn=1,sn=2,_0=3,v0=4,Ud=5,as=100,Hd=101,Od=102,zd=103,Bd=104,kd=200,Fd=201,Gd=202,Vd=203,Xl=204,Yl=205,Wd=206,Xd=207,Yd=208,qd=209,Zd=210,$d=211,Kd=212,Jd=213,Qd=214,ql=0,Zl=1,$l=2,Ks=3,Kl=4,Jl=5,Ql=6,jl=7,Pf=0,jd=1,ep=2,ki=0,mh=1,gh=2,yh=3,Zr=4,tp=5,_h=6,vh=7,If=300,Js=301,Qs=302,Ir=303,ec=304,Ca=306,fi=1e3,Wn=1001,tc=1002,Tn=1003,np=1004,lo=1005,yn=1006,cl=1007,Si=1008,wi=1009,Lf=1010,Df=1011,Lr=1012,xh=1013,cs=1014,ei=1015,Mn=1016,bh=1017,Mh=1018,js=1020,Nf=35902,Uf=1021,Hf=1022,zn=1023,Of=1024,zf=1025,qs=1026,er=1027,Bf=1028,Eh=1029,kf=1030,Sh=1031,Th=1033,Fo=33776,Go=33777,Vo=33778,Wo=33779,nc=35840,ic=35841,sc=35842,rc=35843,oc=36196,ac=37492,lc=37496,cc=37808,hc=37809,fc=37810,uc=37811,dc=37812,pc=37813,mc=37814,gc=37815,yc=37816,_c=37817,vc=37818,xc=37819,bc=37820,Mc=37821,Xo=36492,Ec=36494,Sc=36495,Ff=36283,Tc=36284,wc=36285,Rc=36286,qo=2300,Ac=2301,hl=2302,x0=2400,b0=2401,M0=2402,ip=3200,sp=3201,Gf=0,rp=1,li="",gn="srgb",Wi="srgb-linear",wh="display-p3",Pa="display-p3-linear",Zo="linear",Rt="srgb",$o="rec709",Ko="p3",Rs=7680,E0=519,op=512,ap=513,lp=514,Vf=515,cp=516,hp=517,fp=518,up=519,Cc=35044,S0="300 es",Ti=2e3,Jo=2001,Ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,e);e.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],T0=1234567,wr=Math.PI/180,Dr=180/Math.PI;$r={DEG2RAD:wr,RAD2DEG:Dr,generateUUID:hi,clamp:Zt,euclideanModulo:Rh,mapLinear:dp,inverseLerp:pp,lerp:Rr,damp:mp,pingpong:gp,smoothstep:yp,smootherstep:_p,randInt:vp,randFloat:xp,randFloatSpread:bp,seededRandom:Mp,degToRad:Ep,radToDeg:Sp,isPowerOfTwo:Tp,ceilPowerOfTwo:wp,floorPowerOfTwo:Rp,setQuaternionFromProperEuler:Ap,normalize:Et,denormalize:jn},ae=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),o=this.x-e.x,r=this.y-e.y;return this.x=o*n-r*s+e.x,this.y=o*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},st=class i{constructor(e,t,n,s,o,r,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,r,a,c,l)}set(e,t,n,s,o,r,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=o,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],g=s[0],m=s[3],y=s[6],b=s[1],_=s[4],x=s[7],P=s[2],E=s[5],R=s[8];return o[0]=r*g+a*b+c*P,o[3]=r*m+a*_+c*E,o[6]=r*y+a*x+c*R,o[1]=l*g+h*b+f*P,o[4]=l*m+h*_+f*E,o[7]=l*y+h*x+f*R,o[2]=u*g+d*b+p*P,o[5]=u*m+d*_+p*E,o[8]=u*y+d*x+p*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*r*h-t*a*l-n*o*h+n*a*c+s*o*l-s*r*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=h*r-a*l,u=a*c-h*o,d=l*o-r*c,p=t*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=f*g,e[1]=(s*l-h*n)*g,e[2]=(a*n-s*r)*g,e[3]=u*g,e[4]=(h*t-s*c)*g,e[5]=(s*o-a*t)*g,e[6]=d*g,e[7]=(n*c-l*t)*g,e[8]=(r*t-n*o)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,o,r,a){let c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+e,-s*l,s*c,-s*(-l*r+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(fl.makeScale(e,t)),this}rotate(e){return this.premultiply(fl.makeRotation(-e)),this}translate(e,t){return this.premultiply(fl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},fl=new st;w0={};R0=new st().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),A0=new st().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),mr={[Wi]:{transfer:Zo,primaries:$o,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[gn]:{transfer:Rt,primaries:$o,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Pa]:{transfer:Zo,primaries:Ko,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(A0),fromReference:i=>i.applyMatrix3(R0)},[wh]:{transfer:Rt,primaries:Ko,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(A0),fromReference:i=>i.applyMatrix3(R0).convertLinearToSRGB()}},Dp=new Set([Wi,Pa]),dt={enabled:!0,_workingColorSpace:Wi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Dp.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=mr[e].toReference,s=mr[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return mr[i].primaries},getTransfer:function(i){return i===li?Zo:mr[i].transfer},getLuminanceCoefficients:function(i,e=this._workingColorSpace){return i.fromArray(mr[e].luminanceCoefficients)}};Pc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{As===void 0&&(As=Qo("canvas")),As.width=e.width,As.height=e.height;let n=As.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=As}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Zs(o[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Zs(t[n]/255)*255):t[n]=Zs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Np=0,jo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=hi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(dl(s[r].image)):o.push(dl(s[r]))}else o=dl(s);n.url=o}return t||(e.images[this.uuid]=n),n}};Up=0,wn=class i extends Ri{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Wn,s=Wn,o=yn,r=Si,a=zn,c=wi,l=i.DEFAULT_ANISOTROPY,h=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=hi(),this.name="",this.source=new jo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==If)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fi:e.x=e.x-Math.floor(e.x);break;case Wn:e.x=e.x<0?0:1;break;case tc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fi:e.y=e.y-Math.floor(e.y);break;case Wn:e.y=e.y<0?0:1;break;case tc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=If;wn.DEFAULT_ANISOTROPY=1;mt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,o=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*o,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,o,c=e.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],p=c[9],g=c[2],m=c[6],y=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+g)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,x=(d+1)/2,P=(y+1)/2,E=(h+u)/4,R=(f+g)/4,w=(p+m)/4;return _>x&&_>P?_<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(_),s=E/n,o=R/n):x>P?x<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(x),n=E/s,o=w/s):P<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(P),n=R/o,s=w/o),this.set(n,s,o,t),this}let b=Math.sqrt((m-p)*(m-p)+(f-g)*(f-g)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-p)/b,this.y=(f-g)/b,this.z=(u-h)/b,this.w=Math.acos((l+d+y-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ic=class extends Ri{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let o=new wn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new jo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kt=class extends Ic{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ea=class extends wn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Lc=class extends wn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},rn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,o,r,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=o[r+0],d=o[r+1],p=o[r+2],g=o[r+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=u,e[t+1]=d,e[t+2]=p,e[t+3]=g;return}if(f!==g||c!==u||l!==d||h!==p){let m=1-a,y=c*u+l*d+h*p+f*g,b=y>=0?1:-1,_=1-y*y;if(_>Number.EPSILON){let P=Math.sqrt(_),E=Math.atan2(P,y*b);m=Math.sin(m*E)/P,a=Math.sin(a*E)/P}let x=a*b;if(c=c*m+u*x,l=l*m+d*x,h=h*m+p*x,f=f*m+g*x,m===1-a){let P=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=P,l*=P,h*=P,f*=P}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,o,r){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=o[r],u=o[r+1],d=o[r+2],p=o[r+3];return e[t]=a*p+h*f+c*d-l*u,e[t+1]=c*p+h*u+l*f-a*d,e[t+2]=l*p+h*d+a*u-c*f,e[t+3]=h*p-a*f-c*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,o=e._z,r=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(o/2),u=c(n/2),d=c(s/2),p=c(o/2);switch(r){case"XYZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"YZX":this._x=u*h*f+l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f-u*d*p;break;case"XZY":this._x=u*h*f-l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],o=t[8],r=t[1],a=t[5],c=t[9],l=t[2],h=t[6],f=t[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(o-l)*d,this._z=(r-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+r)/d,this._z=(o+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(o-l)/d,this._x=(s+r)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(r-s)/d,this._x=(o+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Zt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,o=e._z,r=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+r*a+s*l-o*c,this._y=s*h+r*c+o*a-n*l,this._z=o*h+r*l+n*c-s*a,this._w=r*h-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,o=this._z,r=this._w,a=r*e._w+n*e._x+s*e._y+o*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*r+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*o+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=r*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=o*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},T=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(C0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(C0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6]*s,this.y=o[1]*t+o[4]*n+o[7]*s,this.z=o[2]*t+o[5]*n+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,o=e.elements,r=1/(o[3]*t+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*t+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*t+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,o=e.x,r=e.y,a=e.z,c=e.w,l=2*(r*s-a*n),h=2*(a*t-o*s),f=2*(o*n-r*t);return this.x=t+c*l+r*f-a*h,this.y=n+c*h+a*l-o*f,this.z=s+c*f+o*h-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s,this.y=o[1]*t+o[5]*n+o[9]*s,this.z=o[2]*t+o[6]*n+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,o=e.z,r=t.x,a=t.y,c=t.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return pl.copy(this).projectOnVector(e),this.sub(pl)}reflect(e){return this.sub(pl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pl=new T,C0=new rn,hs=class{constructor(e=new T(1/0,1/0,1/0),t=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let o=n.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,Kn):Kn.fromBufferAttribute(o,r),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),co.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),co.copy(n.boundingBox)),co.applyMatrix4(e.matrixWorld),this.union(co)}let s=e.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(gr),ho.subVectors(this.max,gr),Cs.subVectors(e.a,gr),Ps.subVectors(e.b,gr),Is.subVectors(e.c,gr),Di.subVectors(Ps,Cs),Ni.subVectors(Is,Ps),es.subVectors(Cs,Is);let t=[0,-Di.z,Di.y,0,-Ni.z,Ni.y,0,-es.z,es.y,Di.z,0,-Di.x,Ni.z,0,-Ni.x,es.z,0,-es.x,-Di.y,Di.x,0,-Ni.y,Ni.x,0,-es.y,es.x,0];return!ml(t,Cs,Ps,Is,ho)||(t=[1,0,0,0,1,0,0,0,1],!ml(t,Cs,Ps,Is,ho))?!1:(fo.crossVectors(Di,Ni),t=[fo.x,fo.y,fo.z],ml(t,Cs,Ps,Is,ho))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},_i=[new T,new T,new T,new T,new T,new T,new T,new T],Kn=new T,co=new hs,Cs=new T,Ps=new T,Is=new T,Di=new T,Ni=new T,es=new T,gr=new T,ho=new T,fo=new T,ts=new T;Hp=new hs,yr=new T,gl=new T,fs=class{constructor(e=new T,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Hp.setFromPoints(e).getCenter(n);let s=0;for(let o=0,r=e.length;o<r;o++)s=Math.max(s,n.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yr.subVectors(e,this.center);let t=yr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(yr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yr.copy(e.center).add(gl)),this.expandByPoint(yr.copy(e.center).sub(gl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},vi=new T,yl=new T,uo=new T,Ui=new T,_l=new T,po=new T,vl=new T,us=class{constructor(e=new T,t=new T(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vi.copy(this.origin).addScaledVector(this.direction,t),vi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){yl.copy(e).add(t).multiplyScalar(.5),uo.copy(t).sub(e).normalize(),Ui.copy(this.origin).sub(yl);let o=e.distanceTo(t)*.5,r=-this.direction.dot(uo),a=Ui.dot(this.direction),c=-Ui.dot(uo),l=Ui.lengthSq(),h=Math.abs(1-r*r),f,u,d,p;if(h>0)if(f=r*c-a,u=r*a-c,p=o*h,f>=0)if(u>=-p)if(u<=p){let g=1/h;f*=g,u*=g,d=f*(f+r*u+2*a)+u*(r*f+u+2*c)+l}else u=o,f=Math.max(0,-(r*u+a)),d=-f*f+u*(u+2*c)+l;else u=-o,f=Math.max(0,-(r*u+a)),d=-f*f+u*(u+2*c)+l;else u<=-p?(f=Math.max(0,-(-r*o+a)),u=f>0?-o:Math.min(Math.max(-o,-c),o),d=-f*f+u*(u+2*c)+l):u<=p?(f=0,u=Math.min(Math.max(-o,-c),o),d=u*(u+2*c)+l):(f=Math.max(0,-(r*o+a)),u=f>0?o:Math.min(Math.max(-o,-c),o),d=-f*f+u*(u+2*c)+l);else u=r>0?-o:o,f=Math.max(0,-(r*u+a)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(yl).addScaledVector(uo,u),d}intersectSphere(e,t){vi.subVectors(e.center,this.origin);let n=vi.dot(this.direction),s=vi.dot(vi)-n*n,o=e.radius*e.radius;if(s>o)return null;let r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,o,r,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(o=(e.min.y-u.y)*h,r=(e.max.y-u.y)*h):(o=(e.max.y-u.y)*h,r=(e.min.y-u.y)*h),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),f>=0?(a=(e.min.z-u.z)*f,c=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,c=(e.min.z-u.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,vi)!==null}intersectTriangle(e,t,n,s,o){_l.subVectors(t,e),po.subVectors(n,e),vl.crossVectors(_l,po);let r=this.direction.dot(vl),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Ui.subVectors(this.origin,e);let c=a*this.direction.dot(po.crossVectors(Ui,po));if(c<0)return null;let l=a*this.direction.dot(_l.cross(Ui));if(l<0||c+l>r)return null;let h=-a*Ui.dot(vl);return h<0?null:this.at(h/r,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tt=class i{constructor(e,t,n,s,o,r,a,c,l,h,f,u,d,p,g,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,r,a,c,l,h,f,u,d,p,g,m)}set(e,t,n,s,o,r,a,c,l,h,f,u,d,p,g,m){let y=this.elements;return y[0]=e,y[4]=t,y[8]=n,y[12]=s,y[1]=o,y[5]=r,y[9]=a,y[13]=c,y[2]=l,y[6]=h,y[10]=f,y[14]=u,y[3]=d,y[7]=p,y[11]=g,y[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ls.setFromMatrixColumn(e,0).length(),o=1/Ls.setFromMatrixColumn(e,1).length(),r=1/Ls.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*o,t[5]=n[5]*o,t[6]=n[6]*o,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,o=e.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(o),f=Math.sin(o);if(e.order==="XYZ"){let u=r*h,d=r*f,p=a*h,g=a*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=d+p*l,t[5]=u-g*l,t[9]=-a*c,t[2]=g-u*l,t[6]=p+d*l,t[10]=r*c}else if(e.order==="YXZ"){let u=c*h,d=c*f,p=l*h,g=l*f;t[0]=u+g*a,t[4]=p*a-d,t[8]=r*l,t[1]=r*f,t[5]=r*h,t[9]=-a,t[2]=d*a-p,t[6]=g+u*a,t[10]=r*c}else if(e.order==="ZXY"){let u=c*h,d=c*f,p=l*h,g=l*f;t[0]=u-g*a,t[4]=-r*f,t[8]=p+d*a,t[1]=d+p*a,t[5]=r*h,t[9]=g-u*a,t[2]=-r*l,t[6]=a,t[10]=r*c}else if(e.order==="ZYX"){let u=r*h,d=r*f,p=a*h,g=a*f;t[0]=c*h,t[4]=p*l-d,t[8]=u*l+g,t[1]=c*f,t[5]=g*l+u,t[9]=d*l-p,t[2]=-l,t[6]=a*c,t[10]=r*c}else if(e.order==="YZX"){let u=r*c,d=r*l,p=a*c,g=a*l;t[0]=c*h,t[4]=g-u*f,t[8]=p*f+d,t[1]=f,t[5]=r*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*f+p,t[10]=u-g*f}else if(e.order==="XZY"){let u=r*c,d=r*l,p=a*c,g=a*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=u*f+g,t[5]=r*h,t[9]=d*f-p,t[2]=p*f-d,t[6]=a*h,t[10]=g*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Op,e,zp)}lookAt(e,t,n){let s=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),Hi.crossVectors(n,Un),Hi.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),Hi.crossVectors(n,Un)),Hi.normalize(),mo.crossVectors(Un,Hi),s[0]=Hi.x,s[4]=mo.x,s[8]=Un.x,s[1]=Hi.y,s[5]=mo.y,s[9]=Un.y,s[2]=Hi.z,s[6]=mo.z,s[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],g=n[6],m=n[10],y=n[14],b=n[3],_=n[7],x=n[11],P=n[15],E=s[0],R=s[4],w=s[8],z=s[12],v=s[1],S=s[5],H=s[9],U=s[13],B=s[2],C=s[6],D=s[10],N=s[14],O=s[3],K=s[7],F=s[11],fe=s[15];return o[0]=r*E+a*v+c*B+l*O,o[4]=r*R+a*S+c*C+l*K,o[8]=r*w+a*H+c*D+l*F,o[12]=r*z+a*U+c*N+l*fe,o[1]=h*E+f*v+u*B+d*O,o[5]=h*R+f*S+u*C+d*K,o[9]=h*w+f*H+u*D+d*F,o[13]=h*z+f*U+u*N+d*fe,o[2]=p*E+g*v+m*B+y*O,o[6]=p*R+g*S+m*C+y*K,o[10]=p*w+g*H+m*D+y*F,o[14]=p*z+g*U+m*N+y*fe,o[3]=b*E+_*v+x*B+P*O,o[7]=b*R+_*S+x*C+P*K,o[11]=b*w+_*H+x*D+P*F,o[15]=b*z+_*U+x*N+P*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],o=e[12],r=e[1],a=e[5],c=e[9],l=e[13],h=e[2],f=e[6],u=e[10],d=e[14],p=e[3],g=e[7],m=e[11],y=e[15];return p*(+o*c*f-s*l*f-o*a*u+n*l*u+s*a*d-n*c*d)+g*(+t*c*d-t*l*u+o*r*u-s*r*d+s*l*h-o*c*h)+m*(+t*l*f-t*a*d-o*r*f+n*r*d+o*a*h-n*l*h)+y*(-s*a*h-t*c*f+t*a*u+s*r*f-n*r*u+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=e[9],u=e[10],d=e[11],p=e[12],g=e[13],m=e[14],y=e[15],b=f*m*l-g*u*l+g*c*d-a*m*d-f*c*y+a*u*y,_=p*u*l-h*m*l-p*c*d+r*m*d+h*c*y-r*u*y,x=h*g*l-p*f*l+p*a*d-r*g*d-h*a*y+r*f*y,P=p*f*c-h*g*c-p*a*u+r*g*u+h*a*m-r*f*m,E=t*b+n*_+s*x+o*P;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/E;return e[0]=b*R,e[1]=(g*u*o-f*m*o-g*s*d+n*m*d+f*s*y-n*u*y)*R,e[2]=(a*m*o-g*c*o+g*s*l-n*m*l-a*s*y+n*c*y)*R,e[3]=(f*c*o-a*u*o-f*s*l+n*u*l+a*s*d-n*c*d)*R,e[4]=_*R,e[5]=(h*m*o-p*u*o+p*s*d-t*m*d-h*s*y+t*u*y)*R,e[6]=(p*c*o-r*m*o-p*s*l+t*m*l+r*s*y-t*c*y)*R,e[7]=(r*u*o-h*c*o+h*s*l-t*u*l-r*s*d+t*c*d)*R,e[8]=x*R,e[9]=(p*f*o-h*g*o-p*n*d+t*g*d+h*n*y-t*f*y)*R,e[10]=(r*g*o-p*a*o+p*n*l-t*g*l-r*n*y+t*a*y)*R,e[11]=(h*a*o-r*f*o-h*n*l+t*f*l+r*n*d-t*a*d)*R,e[12]=P*R,e[13]=(h*g*s-p*f*s+p*n*u-t*g*u-h*n*m+t*f*m)*R,e[14]=(p*a*s-r*g*s-p*n*c+t*g*c+r*n*m-t*a*m)*R,e[15]=(r*f*s-h*a*s+h*n*c-t*f*c-r*n*u+t*a*u)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,o=e.z;return t[0]*=n,t[4]*=s,t[8]*=o,t[1]*=n,t[5]*=s,t[9]*=o,t[2]*=n,t[6]*=s,t[10]*=o,t[3]*=n,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),o=1-n,r=e.x,a=e.y,c=e.z,l=o*r,h=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*r,0,l*c-s*a,h*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,o,r){return this.set(1,n,o,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,o=t._x,r=t._y,a=t._z,c=t._w,l=o+o,h=r+r,f=a+a,u=o*l,d=o*h,p=o*f,g=r*h,m=r*f,y=a*f,b=c*l,_=c*h,x=c*f,P=n.x,E=n.y,R=n.z;return s[0]=(1-(g+y))*P,s[1]=(d+x)*P,s[2]=(p-_)*P,s[3]=0,s[4]=(d-x)*E,s[5]=(1-(u+y))*E,s[6]=(m+b)*E,s[7]=0,s[8]=(p+_)*R,s[9]=(m-b)*R,s[10]=(1-(u+g))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,o=Ls.set(s[0],s[1],s[2]).length(),r=Ls.set(s[4],s[5],s[6]).length(),a=Ls.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),e.x=s[12],e.y=s[13],e.z=s[14],Jn.copy(this);let l=1/o,h=1/r,f=1/a;return Jn.elements[0]*=l,Jn.elements[1]*=l,Jn.elements[2]*=l,Jn.elements[4]*=h,Jn.elements[5]*=h,Jn.elements[6]*=h,Jn.elements[8]*=f,Jn.elements[9]*=f,Jn.elements[10]*=f,t.setFromRotationMatrix(Jn),n.x=o,n.y=r,n.z=a,this}makePerspective(e,t,n,s,o,r,a=Ti){let c=this.elements,l=2*o/(t-e),h=2*o/(n-s),f=(t+e)/(t-e),u=(n+s)/(n-s),d,p;if(a===Ti)d=-(r+o)/(r-o),p=-2*r*o/(r-o);else if(a===Jo)d=-r/(r-o),p=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,o,r,a=Ti){let c=this.elements,l=1/(t-e),h=1/(n-s),f=1/(r-o),u=(t+e)*l,d=(n+s)*h,p,g;if(a===Ti)p=(r+o)*f,g=-2*f;else if(a===Jo)p=o*f,g=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=g,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ls=new T,Jn=new tt,Op=new T(0,0,0),zp=new T(1,1,1),Hi=new T,mo=new T,Un=new T,P0=new tt,I0=new rn,Rn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,o),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-Zt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,o)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Zt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return P0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(P0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return I0.setFromEuler(this),this.setFromQuaternion(I0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";ta=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Bp=0,L0=new T,Ds=new rn,xi=new tt,go=new T,_r=new T,kp=new T,Fp=new rn,D0=new T(1,0,0),N0=new T(0,1,0),U0=new T(0,0,1),H0={type:"added"},Gp={type:"removed"},Ns={type:"childadded",child:null},xl={type:"childremoved",child:null},on=class i extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new T,t=new Rn,n=new rn,s=new T(1,1,1);function o(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tt},normalMatrix:{value:new st}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.premultiply(Ds),this}rotateX(e){return this.rotateOnAxis(D0,e)}rotateY(e){return this.rotateOnAxis(N0,e)}rotateZ(e){return this.rotateOnAxis(U0,e)}translateOnAxis(e,t){return L0.copy(e).applyQuaternion(this.quaternion),this.position.add(L0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(D0,e)}translateY(e){return this.translateOnAxis(N0,e)}translateZ(e){return this.translateOnAxis(U0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?go.copy(e):go.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(_r,go,this.up):xi.lookAt(go,_r,this.up),this.quaternion.setFromRotationMatrix(xi),s&&(xi.extractRotation(s.matrixWorld),Ds.setFromRotationMatrix(xi),this.quaternion.premultiply(Ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(H0),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gp),xl.child=e,this.dispatchEvent(xl),xl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(H0),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,e,kp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,Fp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];o(e.shapes,f)}else o(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(e.materials,this.material[c]));s.material=a}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(o(e.animations,c))}}if(t){let a=r(e.geometries),c=r(e.materials),l=r(e.textures),h=r(e.images),f=r(e.shapes),u=r(e.skeletons),d=r(e.animations),p=r(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function r(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};on.DEFAULT_UP=new T(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Qn=new T,bi=new T,bl=new T,Mi=new T,Us=new T,Hs=new T,O0=new T,Ml=new T,El=new T,Sl=new T,Tl=new mt,wl=new mt,Rl=new mt,Bi=class i{constructor(e=new T,t=new T,n=new T){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Qn.subVectors(e,t),s.cross(Qn);let o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,n,s,o){Qn.subVectors(s,t),bi.subVectors(n,t),bl.subVectors(e,t);let r=Qn.dot(Qn),a=Qn.dot(bi),c=Qn.dot(bl),l=bi.dot(bi),h=bi.dot(bl),f=r*l-a*a;if(f===0)return o.set(0,0,0),null;let u=1/f,d=(l*c-a*h)*u,p=(r*h-a*c)*u;return o.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(e,t,n,s,o,r,a,c){return this.getBarycoord(e,t,n,s,Mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,Mi.x),c.addScaledVector(r,Mi.y),c.addScaledVector(a,Mi.z),c)}static getInterpolatedAttribute(e,t,n,s,o,r){return Tl.setScalar(0),wl.setScalar(0),Rl.setScalar(0),Tl.fromBufferAttribute(e,t),wl.fromBufferAttribute(e,n),Rl.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(Tl,o.x),r.addScaledVector(wl,o.y),r.addScaledVector(Rl,o.z),r}static isFrontFacing(e,t,n,s){return Qn.subVectors(n,t),bi.subVectors(e,t),Qn.cross(bi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),Qn.cross(bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,o){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,o)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,o=this.c,r,a;Us.subVectors(s,n),Hs.subVectors(o,n),Ml.subVectors(e,n);let c=Us.dot(Ml),l=Hs.dot(Ml);if(c<=0&&l<=0)return t.copy(n);El.subVectors(e,s);let h=Us.dot(El),f=Hs.dot(El);if(h>=0&&f<=h)return t.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return r=c/(c-h),t.copy(n).addScaledVector(Us,r);Sl.subVectors(e,o);let d=Us.dot(Sl),p=Hs.dot(Sl);if(p>=0&&d<=p)return t.copy(o);let g=d*l-c*p;if(g<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(Hs,a);let m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return O0.subVectors(o,s),a=(f-h)/(f-h+(d-p)),t.copy(s).addScaledVector(O0,a);let y=1/(m+g+u);return r=g*y,a=u*y,t.copy(n).addScaledVector(Us,r).addScaledVector(Hs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},yo={h:0,s:0,l:0};Pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=dt.workingColorSpace){if(e=Rh(e,1),t=Zt(t,0,1),n=Zt(n,0,1),t===0)this.r=this.g=this.b=n;else{let o=n<=.5?n*(1+t):n+t-n*t,r=2*n-o;this.r=Al(r,o,e+1/3),this.g=Al(r,o,e),this.b=Al(r,o,e-1/3)}return dt.toWorkingColorSpace(this,s),this}setStyle(e,t=gn){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gn){let n=Xf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zs(e.r),this.g=Zs(e.g),this.b=Zs(e.b),this}copyLinearToSRGB(e){return this.r=ul(e.r),this.g=ul(e.g),this.b=ul(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gn){return dt.fromWorkingColorSpace(mn.copy(this),e),Math.round(Zt(mn.r*255,0,255))*65536+Math.round(Zt(mn.g*255,0,255))*256+Math.round(Zt(mn.b*255,0,255))}getHexString(e=gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.fromWorkingColorSpace(mn.copy(this),t);let n=mn.r,s=mn.g,o=mn.b,r=Math.max(n,s,o),a=Math.min(n,s,o),c,l,h=(a+r)/2;if(a===r)c=0,l=0;else{let f=r-a;switch(l=h<=.5?f/(r+a):f/(2-r-a),r){case n:c=(s-o)/f+(s<o?6:0);break;case s:c=(o-n)/f+2;break;case o:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.fromWorkingColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=gn){dt.fromWorkingColorSpace(mn.copy(this),e);let t=mn.r,n=mn.g,s=mn.b;return e!==gn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Oi),this.setHSL(Oi.h+e,Oi.s+t,Oi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Oi),e.getHSL(yo);let n=Rr(Oi.h,yo.h,t),s=Rr(Oi.s,yo.s,t),o=Rr(Oi.l,yo.l,t);return this.setHSL(n,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*n+o[6]*s,this.g=o[1]*t+o[4]*n+o[7]*s,this.b=o[2]*t+o[5]*n+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new Pe;Pe.NAMES=Xf;Vp=0,ui=class extends Ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=hi(),this.name="",this.type="Material",this.blending=Xn,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xl,this.blendDst=Yl,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=E0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rs,this.stencilZFail=Rs,this.stencilZPass=Rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Xn&&(n.blending=this.blending),this.side!==Gi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xl&&(n.blendSrc=this.blendSrc),this.blendDst!==Yl&&(n.blendDst=this.blendDst),this.blendEquation!==as&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ks&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==E0&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Rs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Rs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Rs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){let r=[];for(let a in o){let c=o[a];delete c.metadata,r.push(c)}return r}if(t){let o=s(e.textures),r=s(e.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=t[o].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Nt=class extends ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=Pf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},qt=new T,_o=new ae,Ht=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Cc,this.updateRanges=[],this.gpuType=ei,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_o.fromBufferAttribute(this,t),_o.applyMatrix3(e),this.setXY(t,_o.x,_o.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=jn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Et(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=jn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=jn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=jn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=jn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,o){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array),o=Et(o,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Cc&&(e.usage=this.usage),e}},na=class extends Ht{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ia=class extends Ht{constructor(e,t,n){super(new Uint32Array(e),t,n)}},je=class extends Ht{constructor(e,t,n){super(new Float32Array(e),t,n)}},Wp=0,Vn=new tt,Cl=new on,Os=new T,Hn=new hs,vr=new hs,tn=new T,xt=class i extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=hi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wf(e)?ia:na)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let o=new st().getNormalMatrix(e);n.applyNormalMatrix(o),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,n){return Vn.makeTranslation(e,t,n),this.applyMatrix4(Vn),this}scale(e,t,n){return Vn.makeScale(e,t,n),this.applyMatrix4(Vn),this}lookAt(e){return Cl.lookAt(e),Cl.updateMatrix(),this.applyMatrix4(Cl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let o=e[n];t.push(o.x,o.y,o.z||0)}return this.setAttribute("position",new je(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let o=t[n];Hn.setFromBufferAttribute(o),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(e){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),t)for(let o=0,r=t.length;o<r;o++){let a=t[o];vr.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(Hn.min,vr.min),Hn.expandByPoint(tn),tn.addVectors(Hn.max,vr.max),Hn.expandByPoint(tn)):(Hn.expandByPoint(vr.min),Hn.expandByPoint(vr.max))}Hn.getCenter(n);let s=0;for(let o=0,r=e.count;o<r;o++)tn.fromBufferAttribute(e,o),s=Math.max(s,n.distanceToSquared(tn));if(t)for(let o=0,r=t.length;o<r;o++){let a=t[o],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)tn.fromBufferAttribute(a,l),c&&(Os.fromBufferAttribute(e,l),tn.add(Os)),s=Math.max(s,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ht(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),a=[],c=[];for(let w=0;w<n.count;w++)a[w]=new T,c[w]=new T;let l=new T,h=new T,f=new T,u=new ae,d=new ae,p=new ae,g=new T,m=new T;function y(w,z,v){l.fromBufferAttribute(n,w),h.fromBufferAttribute(n,z),f.fromBufferAttribute(n,v),u.fromBufferAttribute(o,w),d.fromBufferAttribute(o,z),p.fromBufferAttribute(o,v),h.sub(l),f.sub(l),d.sub(u),p.sub(u);let S=1/(d.x*p.y-p.x*d.y);isFinite(S)&&(g.copy(h).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(S),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(S),a[w].add(g),a[z].add(g),a[v].add(g),c[w].add(m),c[z].add(m),c[v].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let w=0,z=b.length;w<z;++w){let v=b[w],S=v.start,H=v.count;for(let U=S,B=S+H;U<B;U+=3)y(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let _=new T,x=new T,P=new T,E=new T;function R(w){P.fromBufferAttribute(s,w),E.copy(P);let z=a[w];_.copy(z),_.sub(P.multiplyScalar(P.dot(z))).normalize(),x.crossVectors(E,z);let S=x.dot(c[w])<0?-1:1;r.setXYZW(w,_.x,_.y,_.z,S)}for(let w=0,z=b.length;w<z;++w){let v=b[w],S=v.start,H=v.count;for(let U=S,B=S+H;U<B;U+=3)R(e.getX(U+0)),R(e.getX(U+1)),R(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ht(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new T,o=new T,r=new T,a=new T,c=new T,l=new T,h=new T,f=new T;if(e)for(let u=0,d=e.count;u<d;u+=3){let p=e.getX(u+0),g=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,p),o.fromBufferAttribute(t,g),r.fromBufferAttribute(t,m),h.subVectors(r,o),f.subVectors(s,o),h.cross(f),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),o.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),h.subVectors(r,o),f.subVectors(s,o),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)tn.fromBufferAttribute(e,t),tn.normalize(),e.setXYZ(t,tn.x,tn.y,tn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h),d=0,p=0;for(let g=0,m=c.length;g<m;g++){a.isInterleavedBufferAttribute?d=c[g]*a.data.stride+a.offset:d=c[g]*h;for(let y=0;y<h;y++)u[p++]=l[d++]}return new Ht(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let o=this.morphAttributes;for(let a in o){let c=[],l=o[a];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=e(u,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,c=r.length;a<c;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},o=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let o=e.morphAttributes;for(let l in o){let h=[],f=o[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,h=r.length;l<h;l++){let f=r[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},z0=new tt,ns=new us,vo=new fs,B0=new T,xo=new T,bo=new T,Mo=new T,Pl=new T,Eo=new T,k0=new T,So=new T,G=class extends on{constructor(e=new xt,t=new Nt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(o&&a){Eo.set(0,0,0);for(let c=0,l=o.length;c<l;c++){let h=a[c],f=o[c];h!==0&&(Pl.fromBufferAttribute(f,e),r?Eo.addScaledVector(Pl,h):Eo.addScaledVector(Pl.sub(t),h))}t.add(Eo)}return t}raycast(e,t){let n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(o),ns.copy(e.ray).recast(e.near),!(vo.containsPoint(ns.origin)===!1&&(ns.intersectSphere(vo,B0)===null||ns.origin.distanceToSquared(B0)>(e.far-e.near)**2))&&(z0.copy(o).invert(),ns.copy(e.ray).applyMatrix4(z0),!(n.boundingBox!==null&&ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ns)))}_computeIntersections(e,t,n){let s,o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,h=o.attributes.uv1,f=o.attributes.normal,u=o.groups,d=o.drawRange;if(a!==null)if(Array.isArray(r))for(let p=0,g=u.length;p<g;p++){let m=u[p],y=r[m.materialIndex],b=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=b,P=_;x<P;x+=3){let E=a.getX(x),R=a.getX(x+1),w=a.getX(x+2);s=To(this,y,e,n,l,h,f,E,R,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let m=p,y=g;m<y;m+=3){let b=a.getX(m),_=a.getX(m+1),x=a.getX(m+2);s=To(this,r,e,n,l,h,f,b,_,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let p=0,g=u.length;p<g;p++){let m=u[p],y=r[m.materialIndex],b=Math.max(m.start,d.start),_=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let x=b,P=_;x<P;x+=3){let E=x,R=x+1,w=x+2;s=To(this,y,e,n,l,h,f,E,R,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let m=p,y=g;m<y;m+=3){let b=m,_=m+1,x=m+2;s=To(this,r,e,n,l,h,f,b,_,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};Ie=class i extends xt{constructor(e=1,t=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};let a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);let c=[],l=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,t,e,r,o,0),p("z","y","x",1,-1,n,t,-e,r,o,1),p("x","z","y",1,1,e,n,t,s,r,2),p("x","z","y",1,-1,e,n,-t,s,r,3),p("x","y","z",1,-1,e,t,n,s,o,4),p("x","y","z",-1,-1,e,t,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(f,2));function p(g,m,y,b,_,x,P,E,R,w,z){let v=x/R,S=P/w,H=x/2,U=P/2,B=E/2,C=R+1,D=w+1,N=0,O=0,K=new T;for(let F=0;F<D;F++){let fe=F*S-U;for(let k=0;k<C;k++){let re=k*v-H;K[g]=re*b,K[m]=fe*_,K[y]=B,l.push(K.x,K.y,K.z),K[g]=0,K[m]=0,K[y]=E>0?1:-1,h.push(K.x,K.y,K.z),f.push(k/R),f.push(1-F/w),N+=1}}for(let F=0;F<w;F++)for(let fe=0;fe<R;fe++){let k=u+fe+C*F,re=u+fe+C*(F+1),X=u+(fe+1)+C*(F+1),J=u+(fe+1)+C*F;c.push(k,re,J),c.push(re,X,J),O+=6}a.addGroup(d,O,z),d+=O,u+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};di={clone:tr,merge:bn},qp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bt=class extends ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qp,this.fragmentShader=Zp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=tr(e.uniforms),this.uniformsGroups=Yp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},sa=class extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=Ti}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zi=new T,F0=new ae,G0=new ae,nn=class extends sa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Dr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Dr*2*Math.atan(Math.tan(wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zi.x,zi.y).multiplyScalar(-e/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-e/zi.z)}getViewSize(e,t){return this.getViewBounds(e,F0,G0),t.subVectors(G0,F0)}setViewOffset(e,t,n,s,o,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,o=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,t-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}let a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},zs=-90,Bs=1,Dc=class extends on{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(zs,Bs,e,t);s.layers=this.layers,this.add(s);let o=new nn(zs,Bs,e,t);o.layers=this.layers,this.add(o);let r=new nn(zs,Bs,e,t);r.layers=this.layers,this.add(r);let a=new nn(zs,Bs,e,t);a.layers=this.layers,this.add(a);let c=new nn(zs,Bs,e,t);c.layers=this.layers,this.add(c);let l=new nn(zs,Bs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,o,r,a,c]=t;for(let l of t)this.remove(l);if(e===Ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Jo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,r,a,c,l,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,o),e.setRenderTarget(n,1,s),e.render(t,r),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ra=class extends wn{constructor(e,t,n,s,o,r,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Js,super(e,t,n,s,o,r,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Nc=class extends Kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ra(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:yn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ie(5,5,5),o=new bt({name:"CubemapFromEquirect",uniforms:tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:ci});o.uniforms.tEquirect.value=t;let r=new G(s,o),a=t.minFilter;return t.minFilter===Si&&(t.minFilter=yn),new Dc(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,n,s){let o=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(o)}},Il=new T,$p=new T,Kp=new st,On=class{constructor(e=new T(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Il.subVectors(n,t).cross($p.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Il),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Kp.getNormalMatrix(e),s=this.coplanarPoint(Il).applyMatrix4(e),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},is=new fs,wo=new T,Nr=class{constructor(e=new On,t=new On,n=new On,s=new On,o=new On,r=new On){this.planes=[e,t,n,s,o,r]}set(e,t,n,s,o,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ti){let n=this.planes,s=e.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],h=s[5],f=s[6],u=s[7],d=s[8],p=s[9],g=s[10],m=s[11],y=s[12],b=s[13],_=s[14],x=s[15];if(n[0].setComponents(c-o,u-l,m-d,x-y).normalize(),n[1].setComponents(c+o,u+l,m+d,x+y).normalize(),n[2].setComponents(c+r,u+h,m+p,x+b).normalize(),n[3].setComponents(c-r,u-h,m-p,x-b).normalize(),n[4].setComponents(c-a,u-f,m-g,x-_).normalize(),t===Ti)n[5].setComponents(c+a,u+f,m+g,x+_).normalize();else if(t===Jo)n[5].setComponents(a,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(e){return is.center.set(0,0,0),is.radius=.7071067811865476,is.applyMatrix4(e.matrixWorld),this.intersectsSphere(is)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(wo.x=s.normal.x>0?e.max.x:e.min.x,wo.y=s.normal.y>0?e.max.y:e.min.y,wo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(wo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};ft=class i extends xt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let o=e/2,r=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=e/a,u=t/c,d=[],p=[],g=[],m=[];for(let y=0;y<h;y++){let b=y*u-r;for(let _=0;_<l;_++){let x=_*f-o;p.push(x,-b,0),g.push(0,0,1),m.push(_/a),m.push(1-y/c)}}for(let y=0;y<c;y++)for(let b=0;b<a;b++){let _=b+l*y,x=b+l*(y+1),P=b+1+l*(y+1),E=b+1+l*y;d.push(_,x,E),d.push(x,P,E)}this.setIndex(d),this.setAttribute("position",new je(p,3)),this.setAttribute("normal",new je(g,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Qp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jp=`#ifdef USE_ALPHAHASH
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
#endif`,em=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,im=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sm=`#ifdef USE_AOMAP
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
#endif`,rm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,om=`#ifdef USE_BATCHING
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
#endif`,am=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fm=`#ifdef USE_IRIDESCENCE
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
#endif`,um=`#ifdef USE_BUMPMAP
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
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ym=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_m=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,bm=`#define PI 3.141592653589793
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
} // validated`,Mm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Em=`vec3 transformedNormal = objectNormal;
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
#endif`,Sm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Am="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cm=`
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
}`,Pm=`#ifdef USE_ENVMAP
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
#endif`,Im=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Dm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nm=`#ifdef USE_ENVMAP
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
#endif`,Um=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Om=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bm=`#ifdef USE_GRADIENTMAP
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
}`,km=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vm=`uniform bool receiveShadow;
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
#endif`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$m=`PhysicalMaterial material;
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
#endif`,Km=`struct PhysicalMaterial {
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
}`,Jm=`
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
#endif`,Qm=`#if defined( RE_IndirectDiffuse )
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
#endif`,jm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,eg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ng=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ig=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,og=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ag=`#if defined( USE_POINTS_UV )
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
#endif`,lg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ug=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dg=`#ifdef USE_MORPHTARGETS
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
#endif`,pg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xg=`#ifdef USE_NORMALMAP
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
#endif`,bg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Eg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ag=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ig=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ug=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hg=`float getShadowMask() {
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
}`,Og=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zg=`#ifdef USE_SKINNING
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
#endif`,Bg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kg=`#ifdef USE_SKINNING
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
#endif`,Fg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xg=`#ifdef USE_TRANSMISSION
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
#endif`,Yg=`#ifdef USE_TRANSMISSION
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
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qg=`uniform sampler2D t2D;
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
}`,jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,t1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i1=`#include <common>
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
}`,s1=`#if DEPTH_PACKING == 3200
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
}`,r1=`#define DISTANCE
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
}`,o1=`#define DISTANCE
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
}`,a1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,l1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c1=`uniform float scale;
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
}`,h1=`uniform vec3 diffuse;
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
}`,f1=`#include <common>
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
}`,u1=`uniform vec3 diffuse;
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
}`,d1=`#define LAMBERT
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
}`,p1=`#define LAMBERT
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
}`,m1=`#define MATCAP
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
}`,g1=`#define MATCAP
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
}`,y1=`#define NORMAL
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
}`,_1=`#define NORMAL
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
}`,v1=`#define PHONG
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
}`,x1=`#define PHONG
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
}`,b1=`#define STANDARD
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
}`,M1=`#define STANDARD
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
}`,E1=`#define TOON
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
}`,S1=`#define TOON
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
}`,T1=`uniform float size;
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
}`,w1=`uniform vec3 diffuse;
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
}`,R1=`#include <common>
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
}`,A1=`uniform vec3 color;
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
}`,C1=`uniform float rotation;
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
}`,P1=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:Qp,alphahash_pars_fragment:jp,alphamap_fragment:em,alphamap_pars_fragment:tm,alphatest_fragment:nm,alphatest_pars_fragment:im,aomap_fragment:sm,aomap_pars_fragment:rm,batching_pars_vertex:om,batching_vertex:am,begin_vertex:lm,beginnormal_vertex:cm,bsdfs:hm,iridescence_fragment:fm,bumpmap_pars_fragment:um,clipping_planes_fragment:dm,clipping_planes_pars_fragment:pm,clipping_planes_pars_vertex:mm,clipping_planes_vertex:gm,color_fragment:ym,color_pars_fragment:_m,color_pars_vertex:vm,color_vertex:xm,common:bm,cube_uv_reflection_fragment:Mm,defaultnormal_vertex:Em,displacementmap_pars_vertex:Sm,displacementmap_vertex:Tm,emissivemap_fragment:wm,emissivemap_pars_fragment:Rm,colorspace_fragment:Am,colorspace_pars_fragment:Cm,envmap_fragment:Pm,envmap_common_pars_fragment:Im,envmap_pars_fragment:Lm,envmap_pars_vertex:Dm,envmap_physical_pars_fragment:Wm,envmap_vertex:Nm,fog_vertex:Um,fog_pars_vertex:Hm,fog_fragment:Om,fog_pars_fragment:zm,gradientmap_pars_fragment:Bm,lightmap_pars_fragment:km,lights_lambert_fragment:Fm,lights_lambert_pars_fragment:Gm,lights_pars_begin:Vm,lights_toon_fragment:Xm,lights_toon_pars_fragment:Ym,lights_phong_fragment:qm,lights_phong_pars_fragment:Zm,lights_physical_fragment:$m,lights_physical_pars_fragment:Km,lights_fragment_begin:Jm,lights_fragment_maps:Qm,lights_fragment_end:jm,logdepthbuf_fragment:eg,logdepthbuf_pars_fragment:tg,logdepthbuf_pars_vertex:ng,logdepthbuf_vertex:ig,map_fragment:sg,map_pars_fragment:rg,map_particle_fragment:og,map_particle_pars_fragment:ag,metalnessmap_fragment:lg,metalnessmap_pars_fragment:cg,morphinstance_vertex:hg,morphcolor_vertex:fg,morphnormal_vertex:ug,morphtarget_pars_vertex:dg,morphtarget_vertex:pg,normal_fragment_begin:mg,normal_fragment_maps:gg,normal_pars_fragment:yg,normal_pars_vertex:_g,normal_vertex:vg,normalmap_pars_fragment:xg,clearcoat_normal_fragment_begin:bg,clearcoat_normal_fragment_maps:Mg,clearcoat_pars_fragment:Eg,iridescence_pars_fragment:Sg,opaque_fragment:Tg,packing:wg,premultiplied_alpha_fragment:Rg,project_vertex:Ag,dithering_fragment:Cg,dithering_pars_fragment:Pg,roughnessmap_fragment:Ig,roughnessmap_pars_fragment:Lg,shadowmap_pars_fragment:Dg,shadowmap_pars_vertex:Ng,shadowmap_vertex:Ug,shadowmask_pars_fragment:Hg,skinbase_vertex:Og,skinning_pars_vertex:zg,skinning_vertex:Bg,skinnormal_vertex:kg,specularmap_fragment:Fg,specularmap_pars_fragment:Gg,tonemapping_fragment:Vg,tonemapping_pars_fragment:Wg,transmission_fragment:Xg,transmission_pars_fragment:Yg,uv_pars_fragment:qg,uv_pars_vertex:Zg,uv_vertex:$g,worldpos_vertex:Kg,background_vert:Jg,background_frag:Qg,backgroundCube_vert:jg,backgroundCube_frag:e1,cube_vert:t1,cube_frag:n1,depth_vert:i1,depth_frag:s1,distanceRGBA_vert:r1,distanceRGBA_frag:o1,equirect_vert:a1,equirect_frag:l1,linedashed_vert:c1,linedashed_frag:h1,meshbasic_vert:f1,meshbasic_frag:u1,meshlambert_vert:d1,meshlambert_frag:p1,meshmatcap_vert:m1,meshmatcap_frag:g1,meshnormal_vert:y1,meshnormal_frag:_1,meshphong_vert:v1,meshphong_frag:x1,meshphysical_vert:b1,meshphysical_frag:M1,meshtoon_vert:E1,meshtoon_frag:S1,points_vert:T1,points_frag:w1,shadow_vert:R1,shadow_frag:A1,sprite_vert:C1,sprite_frag:P1},Ne={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},ai={basic:{uniforms:bn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:bn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Pe(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:bn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:bn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:bn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Pe(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:bn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:bn([Ne.points,Ne.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:bn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:bn([Ne.common,Ne.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:bn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:bn([Ne.sprite,Ne.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:bn([Ne.common,Ne.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:bn([Ne.lights,Ne.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};ai.physical={uniforms:bn([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};Ro={r:0,b:0,g:0},ss=new Rn,I1=new tt;nr=class extends sa{constructor(e=-1,t=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,o=n-e,r=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xs=4,V0=[.125,.215,.35,.446,.526,.582],ls=20,Ll=new nr,W0=new Pe,Dl=null,Nl=0,Ul=0,Hl=!1,os=(1+Math.sqrt(5))/2,ks=1/os,X0=[new T(-os,ks,0),new T(os,ks,0),new T(-ks,0,os),new T(ks,0,os),new T(0,os,-ks),new T(0,os,ks),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)],ir=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Dl=this._renderer.getRenderTarget(),Nl=this._renderer.getActiveCubeFace(),Ul=this._renderer.getActiveMipmapLevel(),Hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,n,s,o),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Z0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=q0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Dl,Nl,Ul),this._renderer.xr.enabled=Hl,e.scissorTest=!1,Ao(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Js||e.mapping===Qs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Dl=this._renderer.getRenderTarget(),Nl=this._renderer.getActiveCubeFace(),Ul=this._renderer.getActiveMipmapLevel(),Hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:Mn,format:zn,colorSpace:Wi,depthBuffer:!1},s=Y0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Y0(e,t,n);let{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=z1(o)),this._blurMaterial=B1(o,e,t)}return s}_compileMaterial(e){let t=new G(this._lodPlanes[0],e);this._renderer.compile(t,Ll)}_sceneToCubeUV(e,t,n,s){let a=new nn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(W0),h.toneMapping=ki,h.autoClear=!1;let d=new Nt({name:"PMREM.Background",side:_n,depthWrite:!1,depthTest:!1}),p=new G(new Ie,d),g=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,g=!0):(d.color.copy(W0),g=!0);for(let y=0;y<6;y++){let b=y%3;b===0?(a.up.set(0,c[y],0),a.lookAt(l[y],0,0)):b===1?(a.up.set(0,0,c[y]),a.lookAt(0,l[y],0)):(a.up.set(0,c[y],0),a.lookAt(0,0,l[y]));let _=this._cubeSize;Ao(s,b*_,y>2?_:0,_,_),h.setRenderTarget(s),g&&h.render(p,a),h.render(e,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=u,h.autoClear=f,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Js||e.mapping===Qs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Z0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=q0());let o=s?this._cubemapMaterial:this._equirectMaterial,r=new G(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=e;let c=this._cubeSize;Ao(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(r,Ll)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let o=1;o<s;o++){let r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=X0[(s-o-1)%X0.length];this._blur(e,o-1,o,r,a)}t.autoClear=n}_blur(e,t,n,s,o){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,s,"latitudinal",o),this._halfBlur(r,e,n,n,s,"longitudinal",o)}_halfBlur(e,t,n,s,o,r,a){let c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new G(this._lodPlanes[s],l),u=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(o)?Math.PI/(2*d):2*Math.PI/(2*ls-1),g=o/p,m=isFinite(o)?1+Math.floor(h*g):ls;m>ls&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ls}`);let y=[],b=0;for(let R=0;R<ls;++R){let w=R/g,z=Math.exp(-w*w/2);y.push(z),R===0?b+=z:R<m&&(b+=2*z)}for(let R=0;R<y.length;R++)y[R]=y[R]/b;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=y,u.latitudinal.value=r==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:_}=this;u.dTheta.value=p,u.mipInt.value=_-n;let x=this._sizeLods[s],P=3*x*(s>_-Xs?s-_+Xs:0),E=4*(this._cubeSize-x);Ao(t,P,E,3*x,2*x),c.setRenderTarget(t),c.render(f,Ll)}};oa=class extends wn{constructor(e,t,n,s,o,r,a,c,l,h=qs){if(h!==qs&&h!==er)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===qs&&(n=cs),n===void 0&&h===er&&(n=js),super(null,s,o,r,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Tn,this.minFilter=c!==void 0?c:Tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Zf=new wn,$0=new oa(1,1),$f=new ea,Kf=new Lc,Jf=new ra,K0=[],J0=[],Q0=new Float32Array(16),j0=new Float32Array(9),ef=new Float32Array(4);Uc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=u2(t.type)}},Hc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=L2(t.type)}},Oc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let o=0,r=s.length;o!==r;++o){let a=s[o];a.setValue(e,t[a.id],n)}}},Ol=/(\w+)(\])?(\[|\.)?/g;$s=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let o=e.getActiveUniform(t,s),r=e.getUniformLocation(t,o.name);D2(o,r,this)}}setValue(e,t,n,s){let o=this.map[t];o!==void 0&&o.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let o=0,r=t.length;o!==r;++o){let a=t[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,o=e.length;s!==o;++s){let r=e[s];r.id in t&&n.push(r)}return n}};N2=37297,U2=0;Co=new T;W2=/^[ \t]*#include +<([\w\d./]+)>/gm;X2=new Map;q2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;ty=0,Bc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new kc(e),t.set(e,n)),n}},kc=class{constructor(e){this.id=ty++,this.code=e,this.usedTimes=0}};ly=0;Fc=class extends ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ip,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Gc=class extends ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},uy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dy=`uniform sampler2D shadow_pass;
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
}`;my={[ql]:Zl,[$l]:Ql,[Kl]:jl,[Ks]:Jl,[Zl]:ql,[Ql]:$l,[jl]:Kl,[Jl]:Ks};Vc=class extends nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},nt=class extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}},xy={type:"move"},Ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,o=null,r=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),y=this._getHandJoint(l,g);m!==null&&(y.matrix.fromArray(m.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=m.radius),y.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;l.inputState.pinching&&u>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(xy)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new nt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},by=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,My=`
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

}`,Wc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new wn,o=e.properties.get(s);o.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bt({vertexShader:by,fragmentShader:My,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new G(new ft(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xc=class extends Ri{constructor(e,t){super();let n=this,s=null,o=1,r=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,p=null,g=new Wc,m=t.getContextAttributes(),y=null,b=null,_=[],x=[],P=new ae,E=null,R=new nn;R.layers.enable(1),R.viewport=new mt;let w=new nn;w.layers.enable(2),w.viewport=new mt;let z=[R,w],v=new Vc;v.layers.enable(1),v.layers.enable(2);let S=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let J=_[X];return J===void 0&&(J=new Ar,_[X]=J),J.getTargetRaySpace()},this.getControllerGrip=function(X){let J=_[X];return J===void 0&&(J=new Ar,_[X]=J),J.getGripSpace()},this.getHand=function(X){let J=_[X];return J===void 0&&(J=new Ar,_[X]=J),J.getHandSpace()};function U(X){let J=x.indexOf(X.inputSource);if(J===-1)return;let ce=_[J];ce!==void 0&&(ce.update(X.inputSource,X.frame,l||r),ce.dispatchEvent({type:X.type,data:X.inputSource}))}function B(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",C);for(let X=0;X<_.length;X++){let J=x[X];J!==null&&(x[X]=null,_[X].disconnect(J))}S=null,H=null,g.reset(),e.setRenderTarget(y),d=null,u=null,f=null,s=null,b=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",B),s.addEventListener("inputsourceschange",C),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(P),s.renderState.layers===void 0){let J={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};d=new XRWebGLLayer(s,t,J),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Kt(d.framebufferWidth,d.framebufferHeight,{format:zn,type:wi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let J=null,ce=null,Q=null;m.depth&&(Q=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=m.stencil?er:qs,ce=m.stencil?js:cs);let le={colorFormat:t.RGBA8,depthFormat:Q,scaleFactor:o};f=new XRWebGLBinding(s,t),u=f.createProjectionLayer(le),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new Kt(u.textureWidth,u.textureHeight,{format:zn,type:wi,depthTexture:new oa(u.textureWidth,u.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),re.setContext(s),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function C(X){for(let J=0;J<X.removed.length;J++){let ce=X.removed[J],Q=x.indexOf(ce);Q>=0&&(x[Q]=null,_[Q].disconnect(ce))}for(let J=0;J<X.added.length;J++){let ce=X.added[J],Q=x.indexOf(ce);if(Q===-1){for(let q=0;q<_.length;q++)if(q>=x.length){x.push(ce),Q=q;break}else if(x[q]===null){x[q]=ce,Q=q;break}if(Q===-1)break}let le=_[Q];le&&le.connect(ce)}}let D=new T,N=new T;function O(X,J,ce){D.setFromMatrixPosition(J.matrixWorld),N.setFromMatrixPosition(ce.matrixWorld);let Q=D.distanceTo(N),le=J.projectionMatrix.elements,q=ce.projectionMatrix.elements,he=le[14]/(le[10]-1),ve=le[14]/(le[10]+1),$=(le[9]+1)/le[5],M=(le[9]-1)/le[5],ee=(le[8]-1)/le[0],de=(q[8]+1)/q[0],ne=he*ee,xe=he*de,De=Q/(-ee+de),Se=De*-ee;if(J.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Se),X.translateZ(De),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),le[10]===-1)X.projectionMatrix.copy(J.projectionMatrix),X.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let L=he+De,A=ve+De,Z=ne-Se,ue=xe+(Q-Se),ye=$*ve/A*L,pe=M*ve/A*L;X.projectionMatrix.makePerspective(Z,ue,ye,pe,L,A),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function K(X,J){J===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(J.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let J=X.near,ce=X.far;g.texture!==null&&(g.depthNear>0&&(J=g.depthNear),g.depthFar>0&&(ce=g.depthFar)),v.near=w.near=R.near=J,v.far=w.far=R.far=ce,(S!==v.near||H!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),S=v.near,H=v.far);let Q=X.parent,le=v.cameras;K(v,Q);for(let q=0;q<le.length;q++)K(le[q],Q);le.length===2?O(v,R,w):v.projectionMatrix.copy(R.projectionMatrix),F(X,v,Q)};function F(X,J,ce){ce===null?X.matrix.copy(J.matrixWorld):(X.matrix.copy(ce.matrixWorld),X.matrix.invert(),X.matrix.multiply(J.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(J.projectionMatrix),X.projectionMatrixInverse.copy(J.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Dr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(X){c=X,u!==null&&(u.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(v)};let fe=null;function k(X,J){if(h=J.getViewerPose(l||r),p=J,h!==null){let ce=h.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let Q=!1;ce.length!==v.cameras.length&&(v.cameras.length=0,Q=!0);for(let q=0;q<ce.length;q++){let he=ce[q],ve=null;if(d!==null)ve=d.getViewport(he);else{let M=f.getViewSubImage(u,he);ve=M.viewport,q===0&&(e.setRenderTargetTextures(b,M.colorTexture,u.ignoreDepthValues?void 0:M.depthStencilTexture),e.setRenderTarget(b))}let $=z[q];$===void 0&&($=new nn,$.layers.enable(q),$.viewport=new mt,z[q]=$),$.matrix.fromArray(he.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(he.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(ve.x,ve.y,ve.width,ve.height),q===0&&(v.matrix.copy($.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),Q===!0&&v.cameras.push($)}let le=s.enabledFeatures;if(le&&le.includes("depth-sensing")){let q=f.getDepthInformation(ce[0]);q&&q.isValid&&q.texture&&g.init(e,q,s.renderState)}}for(let ce=0;ce<_.length;ce++){let Q=x[ce],le=_[ce];Q!==null&&le!==void 0&&le.update(Q,J,l||r)}fe&&fe(X,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),p=null}let re=new qf;re.setAnimationLoop(k),this.setAnimationLoop=function(X){fe=X},this.dispose=function(){}}},rs=new Rn,Ey=new tt;aa=class{constructor(e={}){let{canvas:t=Cp(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1}=e;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=r;let d=new Uint32Array(4),p=new Int32Array(4),g=null,m=null,y=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=gn,this.toneMapping=ki,this.toneMappingExposure=1;let _=this,x=!1,P=0,E=0,R=null,w=-1,z=null,v=new mt,S=new mt,H=null,U=new Pe(0),B=0,C=t.width,D=t.height,N=1,O=null,K=null,F=new mt(0,0,C,D),fe=new mt(0,0,C,D),k=!1,re=new Nr,X=!1,J=!1,ce=new tt,Q=new tt,le=new T,q=new mt,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function $(){return R===null?N:1}let M=n;function ee(I,W){return t.getContext(I,W)}try{let I={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${dh}`),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",ke,!1),M===null){let W="webgl2";if(M=ee(W,I),M===null)throw ee(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let de,ne,xe,De,Se,L,A,Z,ue,ye,pe,Te,Re,Me,$e,be,Ue,Ze,ze,we,rt,et,It,V;function Be(){de=new F1(M),de.init(),et=new vy(M,de),ne=new U1(M,de,e,et),xe=new gy(M),ne.reverseDepthBuffer&&xe.buffers.depth.setReversed(!0),De=new W1(M),Se=new iy,L=new _y(M,de,xe,Se,ne,et,De),A=new O1(_),Z=new k1(_),ue=new Jp(M),It=new D1(M,ue),ye=new G1(M,ue,De,It),pe=new Y1(M,ye,ue,De),ze=new X1(M,ne,L),be=new H1(Se),Te=new ny(_,A,Z,de,ne,It,be),Re=new Sy(_,Se),Me=new ry,$e=new fy(de),Ze=new L1(_,A,Z,xe,pe,u,c),Ue=new py(_,pe,ne),V=new Ty(M,De,ne,xe),we=new N1(M,de,De),rt=new V1(M,de,De),De.programs=Te.programs,_.capabilities=ne,_.extensions=de,_.properties=Se,_.renderLists=Me,_.shadowMap=Ue,_.state=xe,_.info=De}Be();let oe=new Xc(_,M);this.xr=oe,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){let I=de.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=de.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(I){I!==void 0&&(N=I,this.setSize(C,D,!1))},this.getSize=function(I){return I.set(C,D)},this.setSize=function(I,W,j=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}C=I,D=W,t.width=Math.floor(I*N),t.height=Math.floor(W*N),j===!0&&(t.style.width=I+"px",t.style.height=W+"px"),this.setViewport(0,0,I,W)},this.getDrawingBufferSize=function(I){return I.set(C*N,D*N).floor()},this.setDrawingBufferSize=function(I,W,j){C=I,D=W,N=j,t.width=Math.floor(I*j),t.height=Math.floor(W*j),this.setViewport(0,0,I,W)},this.getCurrentViewport=function(I){return I.copy(v)},this.getViewport=function(I){return I.copy(F)},this.setViewport=function(I,W,j,te){I.isVector4?F.set(I.x,I.y,I.z,I.w):F.set(I,W,j,te),xe.viewport(v.copy(F).multiplyScalar(N).round())},this.getScissor=function(I){return I.copy(fe)},this.setScissor=function(I,W,j,te){I.isVector4?fe.set(I.x,I.y,I.z,I.w):fe.set(I,W,j,te),xe.scissor(S.copy(fe).multiplyScalar(N).round())},this.getScissorTest=function(){return k},this.setScissorTest=function(I){xe.setScissorTest(k=I)},this.setOpaqueSort=function(I){O=I},this.setTransparentSort=function(I){K=I},this.getClearColor=function(I){return I.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor.apply(Ze,arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha.apply(Ze,arguments)},this.clear=function(I=!0,W=!0,j=!0){let te=0;if(I){let Y=!1;if(R!==null){let Ae=R.texture.format;Y=Ae===Th||Ae===Sh||Ae===Eh}if(Y){let Ae=R.texture.type,Oe=Ae===wi||Ae===cs||Ae===Lr||Ae===js||Ae===bh||Ae===Mh,We=Ze.getClearColor(),Xe=Ze.getClearAlpha(),Ke=We.r,Je=We.g,Ye=We.b;Oe?(d[0]=Ke,d[1]=Je,d[2]=Ye,d[3]=Xe,M.clearBufferuiv(M.COLOR,0,d)):(p[0]=Ke,p[1]=Je,p[2]=Ye,p[3]=Xe,M.clearBufferiv(M.COLOR,0,p))}else te|=M.COLOR_BUFFER_BIT}W&&(te|=M.DEPTH_BUFFER_BIT,M.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),j&&(te|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),M.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),Me.dispose(),$e.dispose(),Se.dispose(),A.dispose(),Z.dispose(),pe.dispose(),It.dispose(),V.dispose(),Te.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",c0),oe.removeEventListener("sessionend",h0),ji.stop()};function _e(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function He(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;let I=De.autoReset,W=Ue.enabled,j=Ue.autoUpdate,te=Ue.needsUpdate,Y=Ue.type;Be(),De.autoReset=I,Ue.enabled=W,Ue.autoUpdate=j,Ue.needsUpdate=te,Ue.type=Y}function ke(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function ht(I){let W=I.target;W.removeEventListener("dispose",ht),Yt(W)}function Yt(I){En(I),Se.remove(I)}function En(I){let W=Se.get(I).programs;W!==void 0&&(W.forEach(function(j){Te.releaseProgram(j)}),I.isShaderMaterial&&Te.releaseShaderCache(I))}this.renderBufferDirect=function(I,W,j,te,Y,Ae){W===null&&(W=he);let Oe=Y.isMesh&&Y.matrixWorld.determinant()<0,We=Ad(I,W,j,te,Y);xe.setMaterial(te,Oe);let Xe=j.index,Ke=1;if(te.wireframe===!0){if(Xe=ye.getWireframeAttribute(j),Xe===void 0)return;Ke=2}let Je=j.drawRange,Ye=j.attributes.position,Mt=Je.start*Ke,Dt=(Je.start+Je.count)*Ke;Ae!==null&&(Mt=Math.max(Mt,Ae.start*Ke),Dt=Math.min(Dt,(Ae.start+Ae.count)*Ke)),Xe!==null?(Mt=Math.max(Mt,0),Dt=Math.min(Dt,Xe.count)):Ye!=null&&(Mt=Math.max(Mt,0),Dt=Math.min(Dt,Ye.count));let Ft=Dt-Mt;if(Ft<0||Ft===1/0)return;It.setup(Y,te,We,j,Xe);let Dn,yt=we;if(Xe!==null&&(Dn=ue.get(Xe),yt=rt,yt.setIndex(Dn)),Y.isMesh)te.wireframe===!0?(xe.setLineWidth(te.wireframeLinewidth*$()),yt.setMode(M.LINES)):yt.setMode(M.TRIANGLES);else if(Y.isLine){let qe=te.linewidth;qe===void 0&&(qe=1),xe.setLineWidth(qe*$()),Y.isLineSegments?yt.setMode(M.LINES):Y.isLineLoop?yt.setMode(M.LINE_LOOP):yt.setMode(M.LINE_STRIP)}else Y.isPoints?yt.setMode(M.POINTS):Y.isSprite&&yt.setMode(M.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)yt.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(de.get("WEBGL_multi_draw"))yt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let qe=Y._multiDrawStarts,cn=Y._multiDrawCounts,_t=Y._multiDrawCount,$n=Xe?ue.get(Xe).bytesPerElement:1,ws=Se.get(te).currentProgram.getUniforms();for(let Nn=0;Nn<_t;Nn++)ws.setValue(M,"_gl_DrawID",Nn),yt.render(qe[Nn]/$n,cn[Nn])}else if(Y.isInstancedMesh)yt.renderInstances(Mt,Ft,Y.count);else if(j.isInstancedBufferGeometry){let qe=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,cn=Math.min(j.instanceCount,qe);yt.renderInstances(Mt,Ft,cn)}else yt.render(Mt,Ft)};function pt(I,W,j){I.transparent===!0&&I.side===vt&&I.forceSinglePass===!1?(I.side=_n,I.needsUpdate=!0,ao(I,W,j),I.side=Gi,I.needsUpdate=!0,ao(I,W,j),I.side=vt):ao(I,W,j)}this.compile=function(I,W,j=null){j===null&&(j=I),m=$e.get(j),m.init(W),b.push(m),j.traverseVisible(function(Y){Y.isLight&&Y.layers.test(W.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),I!==j&&I.traverseVisible(function(Y){Y.isLight&&Y.layers.test(W.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),m.setupLights();let te=new Set;return I.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Ae=Y.material;if(Ae)if(Array.isArray(Ae))for(let Oe=0;Oe<Ae.length;Oe++){let We=Ae[Oe];pt(We,j,Y),te.add(We)}else pt(Ae,j,Y),te.add(Ae)}),b.pop(),m=null,te},this.compileAsync=function(I,W,j=null){let te=this.compile(I,W,j);return new Promise(Y=>{function Ae(){if(te.forEach(function(Oe){Se.get(Oe).currentProgram.isReady()&&te.delete(Oe)}),te.size===0){Y(I);return}setTimeout(Ae,10)}de.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let Sn=null;function yi(I){Sn&&Sn(I)}function c0(){ji.stop()}function h0(){ji.start()}let ji=new qf;ji.setAnimationLoop(yi),typeof self<"u"&&ji.setContext(self),this.setAnimationLoop=function(I){Sn=I,oe.setAnimationLoop(I),I===null?ji.stop():ji.start()},oe.addEventListener("sessionstart",c0),oe.addEventListener("sessionend",h0),this.render=function(I,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(W),W=oe.getCamera()),I.isScene===!0&&I.onBeforeRender(_,I,W,R),m=$e.get(I,b.length),m.init(W),b.push(m),Q.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),re.setFromProjectionMatrix(Q),J=this.localClippingEnabled,X=be.init(this.clippingPlanes,J),g=Me.get(I,y.length),g.init(),y.push(g),oe.enabled===!0&&oe.isPresenting===!0){let Ae=_.xr.getDepthSensingMesh();Ae!==null&&rl(Ae,W,-1/0,_.sortObjects)}rl(I,W,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(O,K),ve=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,ve&&Ze.addToRenderList(g,I),this.info.render.frame++,X===!0&&be.beginShadows();let j=m.state.shadowsArray;Ue.render(j,I,W),X===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset();let te=g.opaque,Y=g.transmissive;if(m.setupLights(),W.isArrayCamera){let Ae=W.cameras;if(Y.length>0)for(let Oe=0,We=Ae.length;Oe<We;Oe++){let Xe=Ae[Oe];u0(te,Y,I,Xe)}ve&&Ze.render(I);for(let Oe=0,We=Ae.length;Oe<We;Oe++){let Xe=Ae[Oe];f0(g,I,Xe,Xe.viewport)}}else Y.length>0&&u0(te,Y,I,W),ve&&Ze.render(I),f0(g,I,W);R!==null&&(L.updateMultisampleRenderTarget(R),L.updateRenderTargetMipmap(R)),I.isScene===!0&&I.onAfterRender(_,I,W),It.resetDefaultState(),w=-1,z=null,b.pop(),b.length>0?(m=b[b.length-1],X===!0&&be.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function rl(I,W,j,te){if(I.visible===!1)return;if(I.layers.test(W.layers)){if(I.isGroup)j=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(W);else if(I.isLight)m.pushLight(I),I.castShadow&&m.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||re.intersectsSprite(I)){te&&q.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Q);let Oe=pe.update(I),We=I.material;We.visible&&g.push(I,Oe,We,j,q.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||re.intersectsObject(I))){let Oe=pe.update(I),We=I.material;if(te&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),q.copy(I.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),q.copy(Oe.boundingSphere.center)),q.applyMatrix4(I.matrixWorld).applyMatrix4(Q)),Array.isArray(We)){let Xe=Oe.groups;for(let Ke=0,Je=Xe.length;Ke<Je;Ke++){let Ye=Xe[Ke],Mt=We[Ye.materialIndex];Mt&&Mt.visible&&g.push(I,Oe,Mt,j,q.z,Ye)}}else We.visible&&g.push(I,Oe,We,j,q.z,null)}}let Ae=I.children;for(let Oe=0,We=Ae.length;Oe<We;Oe++)rl(Ae[Oe],W,j,te)}function f0(I,W,j,te){let Y=I.opaque,Ae=I.transmissive,Oe=I.transparent;m.setupLightsView(j),X===!0&&be.setGlobalState(_.clippingPlanes,j),te&&xe.viewport(v.copy(te)),Y.length>0&&oo(Y,W,j),Ae.length>0&&oo(Ae,W,j),Oe.length>0&&oo(Oe,W,j),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function u0(I,W,j,te){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[te.id]===void 0&&(m.state.transmissionRenderTarget[te.id]=new Kt(1,1,{generateMipmaps:!0,type:de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float")?Mn:wi,minFilter:Si,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));let Ae=m.state.transmissionRenderTarget[te.id],Oe=te.viewport||v;Ae.setSize(Oe.z,Oe.w);let We=_.getRenderTarget();_.setRenderTarget(Ae),_.getClearColor(U),B=_.getClearAlpha(),B<1&&_.setClearColor(16777215,.5),_.clear(),ve&&Ze.render(j);let Xe=_.toneMapping;_.toneMapping=ki;let Ke=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),m.setupLightsView(te),X===!0&&be.setGlobalState(_.clippingPlanes,te),oo(I,j,te),L.updateMultisampleRenderTarget(Ae),L.updateRenderTargetMipmap(Ae),de.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let Ye=0,Mt=W.length;Ye<Mt;Ye++){let Dt=W[Ye],Ft=Dt.object,Dn=Dt.geometry,yt=Dt.material,qe=Dt.group;if(yt.side===vt&&Ft.layers.test(te.layers)){let cn=yt.side;yt.side=_n,yt.needsUpdate=!0,d0(Ft,j,te,Dn,yt,qe),yt.side=cn,yt.needsUpdate=!0,Je=!0}}Je===!0&&(L.updateMultisampleRenderTarget(Ae),L.updateRenderTargetMipmap(Ae))}_.setRenderTarget(We),_.setClearColor(U,B),Ke!==void 0&&(te.viewport=Ke),_.toneMapping=Xe}function oo(I,W,j){let te=W.isScene===!0?W.overrideMaterial:null;for(let Y=0,Ae=I.length;Y<Ae;Y++){let Oe=I[Y],We=Oe.object,Xe=Oe.geometry,Ke=te===null?Oe.material:te,Je=Oe.group;We.layers.test(j.layers)&&d0(We,W,j,Xe,Ke,Je)}}function d0(I,W,j,te,Y,Ae){I.onBeforeRender(_,W,j,te,Y,Ae),I.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),Y.onBeforeRender(_,W,j,te,I,Ae),Y.transparent===!0&&Y.side===vt&&Y.forceSinglePass===!1?(Y.side=_n,Y.needsUpdate=!0,_.renderBufferDirect(j,W,te,Y,I,Ae),Y.side=Gi,Y.needsUpdate=!0,_.renderBufferDirect(j,W,te,Y,I,Ae),Y.side=vt):_.renderBufferDirect(j,W,te,Y,I,Ae),I.onAfterRender(_,W,j,te,Y,Ae)}function ao(I,W,j){W.isScene!==!0&&(W=he);let te=Se.get(I),Y=m.state.lights,Ae=m.state.shadowsArray,Oe=Y.state.version,We=Te.getParameters(I,Y.state,Ae,W,j),Xe=Te.getProgramCacheKey(We),Ke=te.programs;te.environment=I.isMeshStandardMaterial?W.environment:null,te.fog=W.fog,te.envMap=(I.isMeshStandardMaterial?Z:A).get(I.envMap||te.environment),te.envMapRotation=te.environment!==null&&I.envMap===null?W.environmentRotation:I.envMapRotation,Ke===void 0&&(I.addEventListener("dispose",ht),Ke=new Map,te.programs=Ke);let Je=Ke.get(Xe);if(Je!==void 0){if(te.currentProgram===Je&&te.lightsStateVersion===Oe)return m0(I,We),Je}else We.uniforms=Te.getUniforms(I),I.onBeforeCompile(We,_),Je=Te.acquireProgram(We,Xe),Ke.set(Xe,Je),te.uniforms=We.uniforms;let Ye=te.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ye.clippingPlanes=be.uniform),m0(I,We),te.needsLights=Pd(I),te.lightsStateVersion=Oe,te.needsLights&&(Ye.ambientLightColor.value=Y.state.ambient,Ye.lightProbe.value=Y.state.probe,Ye.directionalLights.value=Y.state.directional,Ye.directionalLightShadows.value=Y.state.directionalShadow,Ye.spotLights.value=Y.state.spot,Ye.spotLightShadows.value=Y.state.spotShadow,Ye.rectAreaLights.value=Y.state.rectArea,Ye.ltc_1.value=Y.state.rectAreaLTC1,Ye.ltc_2.value=Y.state.rectAreaLTC2,Ye.pointLights.value=Y.state.point,Ye.pointLightShadows.value=Y.state.pointShadow,Ye.hemisphereLights.value=Y.state.hemi,Ye.directionalShadowMap.value=Y.state.directionalShadowMap,Ye.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ye.spotShadowMap.value=Y.state.spotShadowMap,Ye.spotLightMatrix.value=Y.state.spotLightMatrix,Ye.spotLightMap.value=Y.state.spotLightMap,Ye.pointShadowMap.value=Y.state.pointShadowMap,Ye.pointShadowMatrix.value=Y.state.pointShadowMatrix),te.currentProgram=Je,te.uniformsList=null,Je}function p0(I){if(I.uniformsList===null){let W=I.currentProgram.getUniforms();I.uniformsList=$s.seqWithValue(W.seq,I.uniforms)}return I.uniformsList}function m0(I,W){let j=Se.get(I);j.outputColorSpace=W.outputColorSpace,j.batching=W.batching,j.batchingColor=W.batchingColor,j.instancing=W.instancing,j.instancingColor=W.instancingColor,j.instancingMorph=W.instancingMorph,j.skinning=W.skinning,j.morphTargets=W.morphTargets,j.morphNormals=W.morphNormals,j.morphColors=W.morphColors,j.morphTargetsCount=W.morphTargetsCount,j.numClippingPlanes=W.numClippingPlanes,j.numIntersection=W.numClipIntersection,j.vertexAlphas=W.vertexAlphas,j.vertexTangents=W.vertexTangents,j.toneMapping=W.toneMapping}function Ad(I,W,j,te,Y){W.isScene!==!0&&(W=he),L.resetTextureUnits();let Ae=W.fog,Oe=te.isMeshStandardMaterial?W.environment:null,We=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Wi,Xe=(te.isMeshStandardMaterial?Z:A).get(te.envMap||Oe),Ke=te.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Je=!!j.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),Ye=!!j.morphAttributes.position,Mt=!!j.morphAttributes.normal,Dt=!!j.morphAttributes.color,Ft=ki;te.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ft=_.toneMapping);let Dn=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,yt=Dn!==void 0?Dn.length:0,qe=Se.get(te),cn=m.state.lights;if(X===!0&&(J===!0||I!==z)){let Gn=I===z&&te.id===w;be.setState(te,I,Gn)}let _t=!1;te.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==cn.state.version||qe.outputColorSpace!==We||Y.isBatchedMesh&&qe.batching===!1||!Y.isBatchedMesh&&qe.batching===!0||Y.isBatchedMesh&&qe.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&qe.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&qe.instancing===!1||!Y.isInstancedMesh&&qe.instancing===!0||Y.isSkinnedMesh&&qe.skinning===!1||!Y.isSkinnedMesh&&qe.skinning===!0||Y.isInstancedMesh&&qe.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&qe.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&qe.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&qe.instancingMorph===!1&&Y.morphTexture!==null||qe.envMap!==Xe||te.fog===!0&&qe.fog!==Ae||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==be.numPlanes||qe.numIntersection!==be.numIntersection)||qe.vertexAlphas!==Ke||qe.vertexTangents!==Je||qe.morphTargets!==Ye||qe.morphNormals!==Mt||qe.morphColors!==Dt||qe.toneMapping!==Ft||qe.morphTargetsCount!==yt)&&(_t=!0):(_t=!0,qe.__version=te.version);let $n=qe.currentProgram;_t===!0&&($n=ao(te,W,Y));let ws=!1,Nn=!1,ol=!1,Vt=$n.getUniforms(),Li=qe.uniforms;if(xe.useProgram($n.program)&&(ws=!0,Nn=!0,ol=!0),te.id!==w&&(w=te.id,Nn=!0),ws||z!==I){ne.reverseDepthBuffer?(ce.copy(I.projectionMatrix),Ip(ce),Lp(ce),Vt.setValue(M,"projectionMatrix",ce)):Vt.setValue(M,"projectionMatrix",I.projectionMatrix),Vt.setValue(M,"viewMatrix",I.matrixWorldInverse);let Gn=Vt.map.cameraPosition;Gn!==void 0&&Gn.setValue(M,le.setFromMatrixPosition(I.matrixWorld)),ne.logarithmicDepthBuffer&&Vt.setValue(M,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&Vt.setValue(M,"isOrthographic",I.isOrthographicCamera===!0),z!==I&&(z=I,Nn=!0,ol=!0)}if(Y.isSkinnedMesh){Vt.setOptional(M,Y,"bindMatrix"),Vt.setOptional(M,Y,"bindMatrixInverse");let Gn=Y.skeleton;Gn&&(Gn.boneTexture===null&&Gn.computeBoneTexture(),Vt.setValue(M,"boneTexture",Gn.boneTexture,L))}Y.isBatchedMesh&&(Vt.setOptional(M,Y,"batchingTexture"),Vt.setValue(M,"batchingTexture",Y._matricesTexture,L),Vt.setOptional(M,Y,"batchingIdTexture"),Vt.setValue(M,"batchingIdTexture",Y._indirectTexture,L),Vt.setOptional(M,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Vt.setValue(M,"batchingColorTexture",Y._colorsTexture,L));let al=j.morphAttributes;if((al.position!==void 0||al.normal!==void 0||al.color!==void 0)&&ze.update(Y,j,$n),(Nn||qe.receiveShadow!==Y.receiveShadow)&&(qe.receiveShadow=Y.receiveShadow,Vt.setValue(M,"receiveShadow",Y.receiveShadow)),te.isMeshGouraudMaterial&&te.envMap!==null&&(Li.envMap.value=Xe,Li.flipEnvMap.value=Xe.isCubeTexture&&Xe.isRenderTargetTexture===!1?-1:1),te.isMeshStandardMaterial&&te.envMap===null&&W.environment!==null&&(Li.envMapIntensity.value=W.environmentIntensity),Nn&&(Vt.setValue(M,"toneMappingExposure",_.toneMappingExposure),qe.needsLights&&Cd(Li,ol),Ae&&te.fog===!0&&Re.refreshFogUniforms(Li,Ae),Re.refreshMaterialUniforms(Li,te,N,D,m.state.transmissionRenderTarget[I.id]),$s.upload(M,p0(qe),Li,L)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&($s.upload(M,p0(qe),Li,L),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&Vt.setValue(M,"center",Y.center),Vt.setValue(M,"modelViewMatrix",Y.modelViewMatrix),Vt.setValue(M,"normalMatrix",Y.normalMatrix),Vt.setValue(M,"modelMatrix",Y.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){let Gn=te.uniformsGroups;for(let ll=0,Id=Gn.length;ll<Id;ll++){let g0=Gn[ll];V.update(g0,$n),V.bind(g0,$n)}}return $n}function Cd(I,W){I.ambientLightColor.needsUpdate=W,I.lightProbe.needsUpdate=W,I.directionalLights.needsUpdate=W,I.directionalLightShadows.needsUpdate=W,I.pointLights.needsUpdate=W,I.pointLightShadows.needsUpdate=W,I.spotLights.needsUpdate=W,I.spotLightShadows.needsUpdate=W,I.rectAreaLights.needsUpdate=W,I.hemisphereLights.needsUpdate=W}function Pd(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(I,W,j){Se.get(I.texture).__webglTexture=W,Se.get(I.depthTexture).__webglTexture=j;let te=Se.get(I);te.__hasExternalTextures=!0,te.__autoAllocateDepthBuffer=j===void 0,te.__autoAllocateDepthBuffer||de.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),te.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,W){let j=Se.get(I);j.__webglFramebuffer=W,j.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(I,W=0,j=0){R=I,P=W,E=j;let te=!0,Y=null,Ae=!1,Oe=!1;if(I){let Xe=Se.get(I);if(Xe.__useDefaultFramebuffer!==void 0)xe.bindFramebuffer(M.FRAMEBUFFER,null),te=!1;else if(Xe.__webglFramebuffer===void 0)L.setupRenderTarget(I);else if(Xe.__hasExternalTextures)L.rebindTextures(I,Se.get(I.texture).__webglTexture,Se.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Ye=I.depthTexture;if(Xe.__boundDepthTexture!==Ye){if(Ye!==null&&Se.has(Ye)&&(I.width!==Ye.image.width||I.height!==Ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(I)}}let Ke=I.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(Oe=!0);let Je=Se.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Je[W])?Y=Je[W][j]:Y=Je[W],Ae=!0):I.samples>0&&L.useMultisampledRTT(I)===!1?Y=Se.get(I).__webglMultisampledFramebuffer:Array.isArray(Je)?Y=Je[j]:Y=Je,v.copy(I.viewport),S.copy(I.scissor),H=I.scissorTest}else v.copy(F).multiplyScalar(N).floor(),S.copy(fe).multiplyScalar(N).floor(),H=k;if(xe.bindFramebuffer(M.FRAMEBUFFER,Y)&&te&&xe.drawBuffers(I,Y),xe.viewport(v),xe.scissor(S),xe.setScissorTest(H),Ae){let Xe=Se.get(I.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+W,Xe.__webglTexture,j)}else if(Oe){let Xe=Se.get(I.texture),Ke=W||0;M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,Xe.__webglTexture,j||0,Ke)}w=-1},this.readRenderTargetPixels=function(I,W,j,te,Y,Ae,Oe){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=Se.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Oe!==void 0&&(We=We[Oe]),We){xe.bindFramebuffer(M.FRAMEBUFFER,We);try{let Xe=I.texture,Ke=Xe.format,Je=Xe.type;if(!ne.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ne.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=I.width-te&&j>=0&&j<=I.height-Y&&M.readPixels(W,j,te,Y,et.convert(Ke),et.convert(Je),Ae)}finally{let Xe=R!==null?Se.get(R).__webglFramebuffer:null;xe.bindFramebuffer(M.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(I,W,j,te,Y,Ae,Oe){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=Se.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Oe!==void 0&&(We=We[Oe]),We){let Xe=I.texture,Ke=Xe.format,Je=Xe.type;if(!ne.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=I.width-te&&j>=0&&j<=I.height-Y){xe.bindFramebuffer(M.FRAMEBUFFER,We);let Ye=M.createBuffer();M.bindBuffer(M.PIXEL_PACK_BUFFER,Ye),M.bufferData(M.PIXEL_PACK_BUFFER,Ae.byteLength,M.STREAM_READ),M.readPixels(W,j,te,Y,et.convert(Ke),et.convert(Je),0);let Mt=R!==null?Se.get(R).__webglFramebuffer:null;xe.bindFramebuffer(M.FRAMEBUFFER,Mt);let Dt=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await Pp(M,Dt,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,Ye),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,Ae),M.deleteBuffer(Ye),M.deleteSync(Dt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,W=null,j=0){I.isTexture!==!0&&(Yo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,I=arguments[1]);let te=Math.pow(2,-j),Y=Math.floor(I.image.width*te),Ae=Math.floor(I.image.height*te),Oe=W!==null?W.x:0,We=W!==null?W.y:0;L.setTexture2D(I,0),M.copyTexSubImage2D(M.TEXTURE_2D,j,0,0,Oe,We,Y,Ae),xe.unbindTexture()},this.copyTextureToTexture=function(I,W,j=null,te=null,Y=0){I.isTexture!==!0&&(Yo("WebGLRenderer: copyTextureToTexture function signature has changed."),te=arguments[0]||null,I=arguments[1],W=arguments[2],Y=arguments[3]||0,j=null);let Ae,Oe,We,Xe,Ke,Je;j!==null?(Ae=j.max.x-j.min.x,Oe=j.max.y-j.min.y,We=j.min.x,Xe=j.min.y):(Ae=I.image.width,Oe=I.image.height,We=0,Xe=0),te!==null?(Ke=te.x,Je=te.y):(Ke=0,Je=0);let Ye=et.convert(W.format),Mt=et.convert(W.type);L.setTexture2D(W,0),M.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,W.flipY),M.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),M.pixelStorei(M.UNPACK_ALIGNMENT,W.unpackAlignment);let Dt=M.getParameter(M.UNPACK_ROW_LENGTH),Ft=M.getParameter(M.UNPACK_IMAGE_HEIGHT),Dn=M.getParameter(M.UNPACK_SKIP_PIXELS),yt=M.getParameter(M.UNPACK_SKIP_ROWS),qe=M.getParameter(M.UNPACK_SKIP_IMAGES),cn=I.isCompressedTexture?I.mipmaps[Y]:I.image;M.pixelStorei(M.UNPACK_ROW_LENGTH,cn.width),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,cn.height),M.pixelStorei(M.UNPACK_SKIP_PIXELS,We),M.pixelStorei(M.UNPACK_SKIP_ROWS,Xe),I.isDataTexture?M.texSubImage2D(M.TEXTURE_2D,Y,Ke,Je,Ae,Oe,Ye,Mt,cn.data):I.isCompressedTexture?M.compressedTexSubImage2D(M.TEXTURE_2D,Y,Ke,Je,cn.width,cn.height,Ye,cn.data):M.texSubImage2D(M.TEXTURE_2D,Y,Ke,Je,Ae,Oe,Ye,Mt,cn),M.pixelStorei(M.UNPACK_ROW_LENGTH,Dt),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,Ft),M.pixelStorei(M.UNPACK_SKIP_PIXELS,Dn),M.pixelStorei(M.UNPACK_SKIP_ROWS,yt),M.pixelStorei(M.UNPACK_SKIP_IMAGES,qe),Y===0&&W.generateMipmaps&&M.generateMipmap(M.TEXTURE_2D),xe.unbindTexture()},this.copyTextureToTexture3D=function(I,W,j=null,te=null,Y=0){I.isTexture!==!0&&(Yo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,te=arguments[1]||null,I=arguments[2],W=arguments[3],Y=arguments[4]||0);let Ae,Oe,We,Xe,Ke,Je,Ye,Mt,Dt,Ft=I.isCompressedTexture?I.mipmaps[Y]:I.image;j!==null?(Ae=j.max.x-j.min.x,Oe=j.max.y-j.min.y,We=j.max.z-j.min.z,Xe=j.min.x,Ke=j.min.y,Je=j.min.z):(Ae=Ft.width,Oe=Ft.height,We=Ft.depth,Xe=0,Ke=0,Je=0),te!==null?(Ye=te.x,Mt=te.y,Dt=te.z):(Ye=0,Mt=0,Dt=0);let Dn=et.convert(W.format),yt=et.convert(W.type),qe;if(W.isData3DTexture)L.setTexture3D(W,0),qe=M.TEXTURE_3D;else if(W.isDataArrayTexture||W.isCompressedArrayTexture)L.setTexture2DArray(W,0),qe=M.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}M.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,W.flipY),M.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),M.pixelStorei(M.UNPACK_ALIGNMENT,W.unpackAlignment);let cn=M.getParameter(M.UNPACK_ROW_LENGTH),_t=M.getParameter(M.UNPACK_IMAGE_HEIGHT),$n=M.getParameter(M.UNPACK_SKIP_PIXELS),ws=M.getParameter(M.UNPACK_SKIP_ROWS),Nn=M.getParameter(M.UNPACK_SKIP_IMAGES);M.pixelStorei(M.UNPACK_ROW_LENGTH,Ft.width),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,Ft.height),M.pixelStorei(M.UNPACK_SKIP_PIXELS,Xe),M.pixelStorei(M.UNPACK_SKIP_ROWS,Ke),M.pixelStorei(M.UNPACK_SKIP_IMAGES,Je),I.isDataTexture||I.isData3DTexture?M.texSubImage3D(qe,Y,Ye,Mt,Dt,Ae,Oe,We,Dn,yt,Ft.data):W.isCompressedArrayTexture?M.compressedTexSubImage3D(qe,Y,Ye,Mt,Dt,Ae,Oe,We,Dn,Ft.data):M.texSubImage3D(qe,Y,Ye,Mt,Dt,Ae,Oe,We,Dn,yt,Ft),M.pixelStorei(M.UNPACK_ROW_LENGTH,cn),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,_t),M.pixelStorei(M.UNPACK_SKIP_PIXELS,$n),M.pixelStorei(M.UNPACK_SKIP_ROWS,ws),M.pixelStorei(M.UNPACK_SKIP_IMAGES,Nn),Y===0&&W.generateMipmaps&&M.generateMipmap(qe),xe.unbindTexture()},this.initRenderTarget=function(I){Se.get(I).__webglFramebuffer===void 0&&L.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?L.setTextureCube(I,0):I.isData3DTexture?L.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?L.setTexture2DArray(I,0):L.setTexture2D(I,0),xe.unbindTexture()},this.resetState=function(){P=0,E=0,R=null,xe.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===wh?"display-p3":"srgb",t.unpackColorSpace=dt.workingColorSpace===Pa?"display-p3":"srgb"}},la=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},ca=class extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ha=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Cc,this.updateRanges=[],this.version=0,this.uuid=hi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,o=this.stride;s<o;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},xn=new T,Ur=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=jn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Et(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=jn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=jn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=jn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=jn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array),o=Et(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=o,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return new Ht(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Hr=class extends ui{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xr=new T,Gs=new T,Vs=new T,Ws=new ae,br=new ae,Qf=new tt,Po=new T,Mr=new T,Io=new T,df=new ae,zl=new ae,pf=new ae,fa=class extends on{constructor(e=new Hr){if(super(),this.isSprite=!0,this.type="Sprite",Fs===void 0){Fs=new xt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ha(t,5);Fs.setIndex([0,1,2,0,2,3]),Fs.setAttribute("position",new Ur(n,3,0,!1)),Fs.setAttribute("uv",new Ur(n,2,3,!1))}this.geometry=Fs,this.material=e,this.center=new ae(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gs.setFromMatrixScale(this.matrixWorld),Qf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Vs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gs.multiplyScalar(-Vs.z);let n=this.material.rotation,s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));let r=this.center;Lo(Po.set(-.5,-.5,0),Vs,r,Gs,s,o),Lo(Mr.set(.5,-.5,0),Vs,r,Gs,s,o),Lo(Io.set(.5,.5,0),Vs,r,Gs,s,o),df.set(0,0),zl.set(1,0),pf.set(1,1);let a=e.ray.intersectTriangle(Po,Mr,Io,!1,xr);if(a===null&&(Lo(Mr.set(-.5,.5,0),Vs,r,Gs,s,o),zl.set(0,1),a=e.ray.intersectTriangle(Po,Io,Mr,!1,xr),a===null))return;let c=e.ray.origin.distanceTo(xr);c<e.near||c>e.far||t.push({distance:c,point:xr.clone(),uv:Bi.getInterpolation(xr,Po,Mr,Io,df,zl,pf,new ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};ua=class extends wn{constructor(e=null,t=1,n=1,s,o,r,a,c,l=Tn,h=Tn,f,u){super(null,r,a,c,l,h,s,o,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Or=class extends ui{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},da=new T,pa=new T,mf=new tt,Er=new us,Do=new fs,Bl=new T,gf=new T,Yc=class extends on{constructor(e=new xt,t=new Or){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,o=t.count;s<o;s++)da.fromBufferAttribute(t,s-1),pa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=da.distanceTo(pa);e.setAttribute("lineDistance",new je(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,o=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Do.copy(n.boundingSphere),Do.applyMatrix4(s),Do.radius+=o,e.ray.intersectsSphere(Do)===!1)return;mf.copy(s).invert(),Er.copy(e.ray).applyMatrix4(mf);let a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let g=d,m=p-1;g<m;g+=l){let y=h.getX(g),b=h.getX(g+1),_=No(this,e,Er,c,y,b);_&&t.push(_)}if(this.isLineLoop){let g=h.getX(p-1),m=h.getX(d),y=No(this,e,Er,c,g,m);y&&t.push(y)}}else{let d=Math.max(0,r.start),p=Math.min(u.count,r.start+r.count);for(let g=d,m=p-1;g<m;g+=l){let y=No(this,e,Er,c,g,g+1);y&&t.push(y)}if(this.isLineLoop){let g=No(this,e,Er,c,p-1,d);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};yf=new T,_f=new T,ma=class extends Yc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,o=t.count;s<o;s+=2)yf.fromBufferAttribute(t,s),_f.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+yf.distanceTo(_f);e.setAttribute("lineDistance",new je(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},zr=class extends ui{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vf=new tt,qc=new us,Uo=new fs,Ho=new T,ds=class extends on{constructor(e=new xt,t=new zr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,o=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(s),Uo.radius+=o,e.ray.intersectsSphere(Uo)===!1)return;vf.copy(s).invert(),qc.copy(e.ray).applyMatrix4(vf);let a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let u=Math.max(0,r.start),d=Math.min(l.count,r.start+r.count);for(let p=u,g=d;p<g;p++){let m=l.getX(p);Ho.fromBufferAttribute(f,m),xf(Ho,m,c,s,e,t,this)}}else{let u=Math.max(0,r.start),d=Math.min(f.count,r.start+r.count);for(let p=u,g=d;p<g;p++)Ho.fromBufferAttribute(f,p),xf(Ho,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};sr=class extends wn{constructor(e,t,n,s,o,r,a,c,l){super(e,t,n,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),o=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),o+=n.distanceTo(s),t.push(o),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,o=n.length,r;t?r=t:r=e*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(o-1);let h=n[s],u=n[s+1]-h,d=(r-h)/u;return(s+d)/(o-1)}getTangent(e,t){let s=e-1e-4,o=e+1e-4;s<0&&(s=0),o>1&&(o=1);let r=this.getPoint(s),a=this.getPoint(o),c=t||(r.isVector2?new ae:new T);return c.copy(a).sub(r).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new T,s=[],o=[],r=[],a=new T,c=new tt;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new T)}o[0]=new T,r[0]=new T;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let d=1;d<=e;d++){if(o[d]=o[d-1].clone(),r[d]=r[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Zt(s[d-1].dot(s[d]),-1,1));o[d].applyMatrix4(c.makeRotationAxis(a,p))}r[d].crossVectors(s[d],o[d])}if(t===!0){let d=Math.acos(Zt(o[0].dot(o[e]),-1,1));d/=e,s[0].dot(a.crossVectors(o[0],o[e]))>0&&(d=-d);for(let p=1;p<=e;p++)o[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),r[p].crossVectors(s[p],o[p])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Br=class extends Yn{constructor(e=0,t=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ae){let n=t,s=Math.PI*2,o=this.aEndAngle-this.aStartAngle,r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);let a=this.aStartAngle+e*o,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*h-d*f+this.aX,l=u*f+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Zc=class extends Br{constructor(e,t,n,s,o,r){super(e,t,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}};Oo=new T,kl=new Ch,Fl=new Ch,Gl=new Ch,hn=class extends Yn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new T){let n=t,s=this.points,o=s.length,r=(o-(this.closed?0:1))*e,a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%o]:(Oo.subVectors(s[0],s[1]).add(s[0]),l=Oo);let f=s[a%o],u=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(Oo.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=Oo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);g<1e-4&&(g=1),p<1e-4&&(p=g),m<1e-4&&(m=g),kl.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,p,g,m),Fl.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,p,g,m),Gl.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,p,g,m)}else this.curveType==="catmullrom"&&(kl.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),Fl.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),Gl.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(kl.calc(c),Fl.calc(c),Gl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new T().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};ga=class extends Yn{constructor(e=new ae,t=new ae,n=new ae,s=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ae){let n=t,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Pr(e,s.x,o.x,r.x,a.x),Pr(e,s.y,o.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$c=class extends Yn{constructor(e=new T,t=new T,n=new T,s=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new T){let n=t,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Pr(e,s.x,o.x,r.x,a.x),Pr(e,s.y,o.y,r.y,a.y),Pr(e,s.z,o.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ya=class extends Yn{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kc=class extends Yn{constructor(e=new T,t=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new T){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new T){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_a=class extends Yn{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){let n=t,s=this.v0,o=this.v1,r=this.v2;return n.set(Cr(e,s.x,o.x,r.x),Cr(e,s.y,o.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},va=class extends Yn{constructor(e=new T,t=new T,n=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new T){let n=t,s=this.v0,o=this.v1,r=this.v2;return n.set(Cr(e,s.x,o.x,r.x),Cr(e,s.y,o.y,r.y),Cr(e,s.z,o.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends Yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let n=t,s=this.points,o=(s.length-1)*e,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],h=s[r>s.length-2?s.length-1:r+1],f=s[r>s.length-3?s.length-1:r+2];return n.set(bf(a,c.x,l.x,h.x,f.x),bf(a,c.y,l.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ae().fromArray(s))}return this}},ba=Object.freeze({__proto__:null,ArcCurve:Zc,CatmullRomCurve3:hn,CubicBezierCurve:ga,CubicBezierCurve3:$c,EllipseCurve:Br,LineCurve:ya,LineCurve3:Kc,QuadraticBezierCurve:_a,QuadraticBezierCurve3:va,SplineCurve:xa}),Jc=class extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ba[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),o=0;for(;o<s.length;){if(s[o]>=n){let r=s[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,t)}o++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,o=this.curves;s<o.length;s++){let r=o[s],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,c=r.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ba[s.type]().fromJSON(s))}return this}},kr=class extends Jc{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ya(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let o=new _a(this.currentPoint.clone(),new ae(e,t),new ae(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,o,r){let a=new ga(this.currentPoint.clone(),new ae(e,t),new ae(n,s),new ae(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new xa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,o,r){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,o,r),this}absarc(e,t,n,s,o,r){return this.absellipse(e,t,n,n,s,o,r),this}ellipse(e,t,n,s,o,r,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,o,r,a,c),this}absellipse(e,t,n,s,o,r,a,c){let l=new Br(e,t,n,s,o,r,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Qc=class i extends xt{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Zt(s,0,Math.PI*2);let o=[],r=[],a=[],c=[],l=[],h=1/t,f=new T,u=new ae,d=new T,p=new T,g=new T,m=0,y=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,y=e[b+1].y-e[b].y,d.x=y*1,d.y=-m,d.z=y*0,g.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(g.x,g.y,g.z);break;default:m=e[b+1].x-e[b].x,y=e[b+1].y-e[b].y,d.x=y*1,d.y=-m,d.z=y*0,p.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),c.push(d.x,d.y,d.z),g.copy(p)}for(let b=0;b<=t;b++){let _=n+b*h*s,x=Math.sin(_),P=Math.cos(_);for(let E=0;E<=e.length-1;E++){f.x=e[E].x*x,f.y=e[E].y,f.z=e[E].x*P,r.push(f.x,f.y,f.z),u.x=b/t,u.y=E/(e.length-1),a.push(u.x,u.y);let R=c[3*E+0]*x,w=c[3*E+1],z=c[3*E+0]*P;l.push(R,w,z)}}for(let b=0;b<t;b++)for(let _=0;_<e.length-1;_++){let x=_+b*e.length,P=x,E=x+e.length,R=x+e.length+1,w=x+1;o.push(P,E,w),o.push(R,w,E)}this.setIndex(o),this.setAttribute("position",new je(r,3)),this.setAttribute("uv",new je(a,2)),this.setAttribute("normal",new je(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Bn=class i extends Qc{constructor(e=1,t=1,n=4,s=8){let o=new kr;o.absarc(0,-t/2,e,Math.PI*1.5,0),o.absarc(0,t/2,e,0,Math.PI*.5),super(o.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},Ma=class i extends xt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let o=[],r=[],a=[],c=[],l=new T,h=new ae;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=n+f/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),r.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(r[u]/e+1)/2,h.y=(r[u+1]/e+1)/2,c.push(h.x,h.y)}for(let f=1;f<=t;f++)o.push(f,f+1,0);this.setIndex(o),this.setAttribute("position",new je(r,3)),this.setAttribute("normal",new je(a,3)),this.setAttribute("uv",new je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Fe=class i extends xt{constructor(e=1,t=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),o=Math.floor(o);let h=[],f=[],u=[],d=[],p=0,g=[],m=n/2,y=0;b(),r===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new je(f,3)),this.setAttribute("normal",new je(u,3)),this.setAttribute("uv",new je(d,2));function b(){let x=new T,P=new T,E=0,R=(t-e)/n;for(let w=0;w<=o;w++){let z=[],v=w/o,S=v*(t-e)+e;for(let H=0;H<=s;H++){let U=H/s,B=U*c+a,C=Math.sin(B),D=Math.cos(B);P.x=S*C,P.y=-v*n+m,P.z=S*D,f.push(P.x,P.y,P.z),x.set(C,R,D).normalize(),u.push(x.x,x.y,x.z),d.push(U,1-v),z.push(p++)}g.push(z)}for(let w=0;w<s;w++)for(let z=0;z<o;z++){let v=g[z][w],S=g[z+1][w],H=g[z+1][w+1],U=g[z][w+1];e>0&&(h.push(v,S,U),E+=3),t>0&&(h.push(S,H,U),E+=3)}l.addGroup(y,E,0),y+=E}function _(x){let P=p,E=new ae,R=new T,w=0,z=x===!0?e:t,v=x===!0?1:-1;for(let H=1;H<=s;H++)f.push(0,m*v,0),u.push(0,v,0),d.push(.5,.5),p++;let S=p;for(let H=0;H<=s;H++){let B=H/s*c+a,C=Math.cos(B),D=Math.sin(B);R.x=z*D,R.y=m*v,R.z=z*C,f.push(R.x,R.y,R.z),u.push(0,v,0),E.x=C*.5+.5,E.y=D*.5*v+.5,d.push(E.x,E.y),p++}for(let H=0;H<s;H++){let U=P+H,B=S+H;x===!0?h.push(B,B+1,U):h.push(B+1,B,U),w+=3}l.addGroup(y,w,x===!0?1:2),y+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ai=class i extends Fe{constructor(e=1,t=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,e,t,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Vi=class extends kr{constructor(e){super(e),this.uuid=hi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new kr().fromJSON(s))}return this}},Dy={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,o=jf(i,0,s,t,!0),r=[];if(!o||o.next===o.prev)return r;let a,c,l,h,f,u,d;if(n&&(o=zy(i,e,o,t)),i.length>80*t){a=l=i[0],c=h=i[1];for(let p=t;p<s;p+=t)f=i[p],u=i[p+1],f<a&&(a=f),u<c&&(c=u),f>l&&(l=f),u>h&&(h=u);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return Fr(o,r,t,a,c,d,0),r}};Fi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,o=0;o<t;s=o++)n+=e[s].x*e[o].y-e[o].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],o=[];Ef(e),Sf(n,e);let r=e.length;t.forEach(Ef);for(let c=0;c<t.length;c++)s.push(r),r+=t[c].length,Sf(n,t[c]);let a=Dy.triangulate(n,s);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}};Wr=class i extends xt{constructor(e=new Vi([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];r(l)}this.setAttribute("position",new je(s,3)),this.setAttribute("uv",new je(o,2)),this.computeVertexNormals();function r(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,y=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Ky,_,x=!1,P,E,R,w;y&&(_=y.getSpacedPoints(h),x=!0,u=!1,P=y.computeFrenetFrames(h,!1),E=new T,R=new T,w=new T),u||(m=0,d=0,p=0,g=0);let z=a.extractPoints(l),v=z.shape,S=z.holes;if(!Fi.isClockWise(v)){v=v.reverse();for(let $=0,M=S.length;$<M;$++){let ee=S[$];Fi.isClockWise(ee)&&(S[$]=ee.reverse())}}let U=Fi.triangulateShape(v,S),B=v;for(let $=0,M=S.length;$<M;$++){let ee=S[$];v=v.concat(ee)}function C($,M,ee){return M||console.error("THREE.ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(M,ee)}let D=v.length,N=U.length;function O($,M,ee){let de,ne,xe,De=$.x-M.x,Se=$.y-M.y,L=ee.x-$.x,A=ee.y-$.y,Z=De*De+Se*Se,ue=De*A-Se*L;if(Math.abs(ue)>Number.EPSILON){let ye=Math.sqrt(Z),pe=Math.sqrt(L*L+A*A),Te=M.x-Se/ye,Re=M.y+De/ye,Me=ee.x-A/pe,$e=ee.y+L/pe,be=((Me-Te)*A-($e-Re)*L)/(De*A-Se*L);de=Te+De*be-$.x,ne=Re+Se*be-$.y;let Ue=de*de+ne*ne;if(Ue<=2)return new ae(de,ne);xe=Math.sqrt(Ue/2)}else{let ye=!1;De>Number.EPSILON?L>Number.EPSILON&&(ye=!0):De<-Number.EPSILON?L<-Number.EPSILON&&(ye=!0):Math.sign(Se)===Math.sign(A)&&(ye=!0),ye?(de=-Se,ne=De,xe=Math.sqrt(Z)):(de=De,ne=Se,xe=Math.sqrt(Z/2))}return new ae(de/xe,ne/xe)}let K=[];for(let $=0,M=B.length,ee=M-1,de=$+1;$<M;$++,ee++,de++)ee===M&&(ee=0),de===M&&(de=0),K[$]=O(B[$],B[ee],B[de]);let F=[],fe,k=K.concat();for(let $=0,M=S.length;$<M;$++){let ee=S[$];fe=[];for(let de=0,ne=ee.length,xe=ne-1,De=de+1;de<ne;de++,xe++,De++)xe===ne&&(xe=0),De===ne&&(De=0),fe[de]=O(ee[de],ee[xe],ee[De]);F.push(fe),k=k.concat(fe)}for(let $=0;$<m;$++){let M=$/m,ee=d*Math.cos(M*Math.PI/2),de=p*Math.sin(M*Math.PI/2)+g;for(let ne=0,xe=B.length;ne<xe;ne++){let De=C(B[ne],K[ne],de);Q(De.x,De.y,-ee)}for(let ne=0,xe=S.length;ne<xe;ne++){let De=S[ne];fe=F[ne];for(let Se=0,L=De.length;Se<L;Se++){let A=C(De[Se],fe[Se],de);Q(A.x,A.y,-ee)}}}let re=p+g;for(let $=0;$<D;$++){let M=u?C(v[$],k[$],re):v[$];x?(R.copy(P.normals[0]).multiplyScalar(M.x),E.copy(P.binormals[0]).multiplyScalar(M.y),w.copy(_[0]).add(R).add(E),Q(w.x,w.y,w.z)):Q(M.x,M.y,0)}for(let $=1;$<=h;$++)for(let M=0;M<D;M++){let ee=u?C(v[M],k[M],re):v[M];x?(R.copy(P.normals[$]).multiplyScalar(ee.x),E.copy(P.binormals[$]).multiplyScalar(ee.y),w.copy(_[$]).add(R).add(E),Q(w.x,w.y,w.z)):Q(ee.x,ee.y,f/h*$)}for(let $=m-1;$>=0;$--){let M=$/m,ee=d*Math.cos(M*Math.PI/2),de=p*Math.sin(M*Math.PI/2)+g;for(let ne=0,xe=B.length;ne<xe;ne++){let De=C(B[ne],K[ne],de);Q(De.x,De.y,f+ee)}for(let ne=0,xe=S.length;ne<xe;ne++){let De=S[ne];fe=F[ne];for(let Se=0,L=De.length;Se<L;Se++){let A=C(De[Se],fe[Se],de);x?Q(A.x,A.y+_[h-1].y,_[h-1].x+ee):Q(A.x,A.y,f+ee)}}}X(),J();function X(){let $=s.length/3;if(u){let M=0,ee=D*M;for(let de=0;de<N;de++){let ne=U[de];le(ne[2]+ee,ne[1]+ee,ne[0]+ee)}M=h+m*2,ee=D*M;for(let de=0;de<N;de++){let ne=U[de];le(ne[0]+ee,ne[1]+ee,ne[2]+ee)}}else{for(let M=0;M<N;M++){let ee=U[M];le(ee[2],ee[1],ee[0])}for(let M=0;M<N;M++){let ee=U[M];le(ee[0]+D*h,ee[1]+D*h,ee[2]+D*h)}}n.addGroup($,s.length/3-$,0)}function J(){let $=s.length/3,M=0;ce(B,M),M+=B.length;for(let ee=0,de=S.length;ee<de;ee++){let ne=S[ee];ce(ne,M),M+=ne.length}n.addGroup($,s.length/3-$,1)}function ce($,M){let ee=$.length;for(;--ee>=0;){let de=ee,ne=ee-1;ne<0&&(ne=$.length-1);for(let xe=0,De=h+m*2;xe<De;xe++){let Se=D*xe,L=D*(xe+1),A=M+de+Se,Z=M+ne+Se,ue=M+ne+L,ye=M+de+L;q(A,Z,ue,ye)}}}function Q($,M,ee){c.push($),c.push(M),c.push(ee)}function le($,M,ee){he($),he(M),he(ee);let de=s.length/3,ne=b.generateTopUV(n,s,de-3,de-2,de-1);ve(ne[0]),ve(ne[1]),ve(ne[2])}function q($,M,ee,de){he($),he(M),he(de),he(M),he(ee),he(de);let ne=s.length/3,xe=b.generateSideWallUV(n,s,ne-6,ne-3,ne-2,ne-1);ve(xe[0]),ve(xe[1]),ve(xe[3]),ve(xe[1]),ve(xe[2]),ve(xe[3])}function he($){s.push(c[$*3+0]),s.push(c[$*3+1]),s.push(c[$*3+2])}function ve($){o.push($.x),o.push($.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Jy(t,n,e)}static fromJSON(e,t){let n=[];for(let o=0,r=e.shapes.length;o<r;o++){let a=t[e.shapes[o]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ba[s.type]().fromJSON(s)),new i(n,e.options)}},Ky={generateTopUV:function(i,e,t,n,s){let o=e[t*3],r=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new ae(o,r),new ae(a,c),new ae(l,h)]},generateSideWallUV:function(i,e,t,n,s,o){let r=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[s*3],d=e[s*3+1],p=e[s*3+2],g=e[o*3],m=e[o*3+1],y=e[o*3+2];return Math.abs(a-h)<Math.abs(r-l)?[new ae(r,1-c),new ae(l,1-f),new ae(u,1-p),new ae(g,1-y)]:[new ae(a,1-c),new ae(h,1-f),new ae(d,1-p),new ae(m,1-y)]}};Ea=class i extends xt{constructor(e=new Vi([new ae(0,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],o=[],r=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new je(s,3)),this.setAttribute("normal",new je(o,3)),this.setAttribute("uv",new je(r,2));function l(h){let f=s.length/3,u=h.extractPoints(t),d=u.shape,p=u.holes;Fi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,y=p.length;m<y;m++){let b=p[m];Fi.isClockWise(b)===!0&&(p[m]=b.reverse())}let g=Fi.triangulateShape(d,p);for(let m=0,y=p.length;m<y;m++){let b=p[m];d=d.concat(b)}for(let m=0,y=d.length;m<y;m++){let b=d[m];s.push(b.x,b.y,0),o.push(0,0,1),r.push(b.x,b.y)}for(let m=0,y=g.length;m<y;m++){let b=g[m],_=b[0]+f,x=b[1]+f,P=b[2]+f;n.push(_,x,P),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Qy(t,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let r=t[e.shapes[s]];n.push(r)}return new i(n,e.curveSegments)}};at=class i extends xt{constructor(e=1,t=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(r+a,Math.PI),l=0,h=[],f=new T,u=new T,d=[],p=[],g=[],m=[];for(let y=0;y<=n;y++){let b=[],_=y/n,x=0;y===0&&r===0?x=.5/t:y===n&&c===Math.PI&&(x=-.5/t);for(let P=0;P<=t;P++){let E=P/t;f.x=-e*Math.cos(s+E*o)*Math.sin(r+_*a),f.y=e*Math.cos(r+_*a),f.z=e*Math.sin(s+E*o)*Math.sin(r+_*a),p.push(f.x,f.y,f.z),u.copy(f).normalize(),g.push(u.x,u.y,u.z),m.push(E+x,1-_),b.push(l++)}h.push(b)}for(let y=0;y<n;y++)for(let b=0;b<t;b++){let _=h[y][b+1],x=h[y][b],P=h[y+1][b],E=h[y+1][b+1];(y!==0||r>0)&&d.push(_,x,E),(y!==n-1||c<Math.PI)&&d.push(x,P,E)}this.setIndex(d),this.setAttribute("position",new je(p,3)),this.setAttribute("normal",new je(g,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},ut=class i extends xt{constructor(e=1,t=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);let r=[],a=[],c=[],l=[],h=new T,f=new T,u=new T;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){let g=p/s*o,m=d/n*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(g),f.y=(e+t*Math.cos(m))*Math.sin(g),f.z=t*Math.sin(m),a.push(f.x,f.y,f.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),u.subVectors(f,h).normalize(),c.push(u.x,u.y,u.z),l.push(p/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){let g=(s+1)*d+p-1,m=(s+1)*(d-1)+p-1,y=(s+1)*(d-1)+p,b=(s+1)*d+p;r.push(g,m,b),r.push(m,y,b)}this.setIndex(r),this.setAttribute("position",new je(a,3)),this.setAttribute("normal",new je(c,3)),this.setAttribute("uv",new je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},An=class i extends xt{constructor(e=new va(new T(-1,-1,0),new T(-1,1,0),new T(1,1,0)),t=64,n=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:o};let r=e.computeFrenetFrames(t,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let a=new T,c=new T,l=new ae,h=new T,f=[],u=[],d=[],p=[];g(),this.setIndex(p),this.setAttribute("position",new je(f,3)),this.setAttribute("normal",new je(u,3)),this.setAttribute("uv",new je(d,2));function g(){for(let _=0;_<t;_++)m(_);m(o===!1?t:0),b(),y()}function m(_){h=e.getPointAt(_/t,h);let x=r.normals[_],P=r.binormals[_];for(let E=0;E<=s;E++){let R=E/s*Math.PI*2,w=Math.sin(R),z=-Math.cos(R);c.x=z*x.x+w*P.x,c.y=z*x.y+w*P.y,c.z=z*x.z+w*P.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,f.push(a.x,a.y,a.z)}}function y(){for(let _=1;_<=t;_++)for(let x=1;x<=s;x++){let P=(s+1)*(_-1)+(x-1),E=(s+1)*_+(x-1),R=(s+1)*_+x,w=(s+1)*(_-1)+x;p.push(P,E,w),p.push(E,R,w)}}function b(){for(let _=0;_<=t;_++)for(let x=0;x<=s;x++)l.x=_/t,l.y=x/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ba[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Sa=class extends bt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},At=class extends ui{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gf,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ci=class extends At{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Zt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};rr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],o=t[n-1];n:{e:{let r;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<o)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(o=s,s=t[++n],e<s)break e}r=t.length;break t}if(!(e>=o)){let a=t[1];e<a&&(n=2,o=a);for(let c=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=o,o=t[--n-1],e>=o)break e}r=n,n=0;break t}break n}for(;n<r;){let a=n+r>>>1;e<t[a]?r=a:n=a+1}if(s=t[n],o=t[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,s)}return this.interpolate_(n,o,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s;for(let r=0;r!==s;++r)t[r]=n[o+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},th=class extends rr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:x0,endingEnd:x0}}intervalChanged_(e,t,n){let s=this.parameterPositions,o=e-2,r=e+1,a=s[o],c=s[r];if(a===void 0)switch(this.getSettings_().endingStart){case b0:o=e,a=2*t-n;break;case M0:o=s.length-2,a=t+s[o]-s[o+1];break;default:o=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case b0:r=e,c=2*n-t;break;case M0:r=1,c=n+s[1]-s[0];break;default:r=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=o*h,this._offsetNext=r*h}interpolate_(e,t,n,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),g=p*p,m=g*p,y=-u*m+2*u*g-u*p,b=(1+u)*m+(-1.5-2*u)*g+(-.5+u)*p+1,_=(-1-d)*m+(1.5+d)*g+.5*p,x=d*m-d*g;for(let P=0;P!==a;++P)o[P]=y*r[h+P]+b*r[l+P]+_*r[c+P]+x*r[f+P];return o}},nh=class extends rr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==a;++u)o[u]=r[l+u]*f+r[c+u]*h;return o}},ih=class extends rr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ti=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ko(t,this.TimeBufferType),this.values=ko(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ko(e.times,Array),values:ko(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ih(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new nh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new th(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case qo:t=this.InterpolantFactoryMethodDiscrete;break;case Ac:t=this.InterpolantFactoryMethodLinear;break;case hl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qo;case this.InterpolantFactoryMethodLinear:return Ac;case this.InterpolantFactoryMethodSmooth:return hl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,o=0,r=s-1;for(;o!==s&&n[o]<e;)++o;for(;r!==-1&&n[r]>t;)--r;if(++r,o!==0||r!==s){o>=r&&(r=Math.max(r,1),o=r-1);let a=this.getValueSize();this.times=n.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,o=n.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let a=0;a!==o;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(r!==null&&r>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,r),e=!1;break}r=c}if(s!==void 0&&jy(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===hl,o=e.length-1,r=1;for(let a=1;a<o;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let f=a*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let g=t[f+p];if(g!==t[u+p]||g!==t[d+p]){c=!0;break}}}if(c){if(a!==r){e[r]=e[a];let f=a*n,u=r*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++r}}if(o>0){e[r]=e[o];for(let a=o*n,c=r*n,l=0;l!==n;++l)t[c+l]=t[a+l];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=Ac;ms=class extends ti{constructor(e,t,n){super(e,t,n)}};ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=qo;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;sh=class extends ti{};sh.prototype.ValueTypeName="color";rh=class extends ti{};rh.prototype.ValueTypeName="number";oh=class extends rr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)rn.slerpFlat(o,0,r,l-a,r,l,c);return o}},Ta=class extends ti{InterpolantFactoryMethodLinear(e){return new oh(this.times,this.values,this.getValueSize(),e)}};Ta.prototype.ValueTypeName="quaternion";Ta.prototype.InterpolantFactoryMethodSmooth=void 0;gs=class extends ti{constructor(e,t,n){super(e,t,n)}};gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=qo;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;ah=class extends ti{};ah.prototype.ValueTypeName="vector";lh=class{constructor(e,t,n){let s=this,o=!1,r=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,o===!1&&s.onStart!==void 0&&s.onStart(h,r,a),o=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],p=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},e_=new lh,ch=class{constructor(e){this.manager=e!==void 0?e:e_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,o){n.load(e,s,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ch.DEFAULT_MATERIAL_NAME="__DEFAULT";Xr=class extends on{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},wa=class extends Xr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Vl=new tt,Tf=new T,wf=new T,Ra=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nr,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Tf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tf),wf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wf),t.updateMatrixWorld(),Vl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Vl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Rf=new tt,Sr=new T,Wl=new T,hh=class extends Ra{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ae(4,2),this._viewportCount=6,this._viewports=[new mt(2,1,1,1),new mt(0,1,1,1),new mt(3,1,1,1),new mt(1,1,1,1),new mt(3,0,1,1),new mt(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,o=e.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Sr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Sr),Wl.copy(n.position),Wl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Wl),n.updateMatrixWorld(),s.makeTranslation(-Sr.x,-Sr.y,-Sr.z),Rf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rf)}},ys=class extends Xr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new hh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},fh=class extends Ra{constructor(){super(new nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Yr=class extends Xr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new fh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},or=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Af(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Af();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};Ph="\\[\\]\\.:\\/",t_=new RegExp("["+Ph+"]","g"),Ih="[^"+Ph+"]",n_="[^"+Ph.replace("\\.","")+"]",i_=/((?:WC+[\/:])*)/.source.replace("WC",Ih),s_=/(WCOD+)?/.source.replace("WCOD",n_),r_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ih),o_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ih),a_=new RegExp("^"+i_+s_+r_+o_+"$"),l_=["material","materials","bones","map"],uh=class{constructor(e,t,n){let s=n||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=n.length;s!==o;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ut=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(t_,"")}static parseTrackName(e){let t=a_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=n.nodeName.substring(s+1);l_.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(o){for(let r=0;r<o.length;r++){let a=o[r];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,o=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[s];if(r===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=uh;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];tx=new Float32Array(1),qr=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Zt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Aa=class extends Ri{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:dh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=dh)});function h_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function f_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function u_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(su),this.state=wt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function d_(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case _s.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=wt.DOLLY;break;case _s.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=wt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=wt.ROTATE}break;case _s.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=wt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=wt.PAN}break;default:this.state=wt.NONE}this.state!==wt.NONE&&this.dispatchEvent(Dh)}function p_(i){switch(this.state){case wt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case wt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case wt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function m_(i){this.enabled===!1||this.enableZoom===!1||this.state!==wt.NONE||(i.preventDefault(),this.dispatchEvent(Dh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(su))}function g_(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function y_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case vs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=wt.TOUCH_ROTATE;break;case vs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=wt.TOUCH_PAN;break;default:this.state=wt.NONE}break;case 2:switch(this.touches.TWO){case vs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=wt.TOUCH_DOLLY_PAN;break;case vs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=wt.TOUCH_DOLLY_ROTATE;break;default:this.state=wt.NONE}break;default:this.state=wt.NONE}this.state!==wt.NONE&&this.dispatchEvent(Dh)}function __(i){switch(this._trackPointer(i),this.state){case wt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case wt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case wt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case wt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=wt.NONE}}function v_(i){this.enabled!==!1&&i.preventDefault()}function x_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function b_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var nu,Dh,su,Da,iu,c_,jt,Cn,wt,Lh,Na,ru=Lt(()=>{kt();nu={type:"change"},Dh={type:"start"},su={type:"end"},Da=new us,iu=new On,c_=Math.cos(70*$r.DEG2RAD),jt=new T,Cn=2*Math.PI,wt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Lh=1e-6,Na=class extends Aa{constructor(e,t=null){super(e,t),this.state=wt.NONE,this.enabled=!0,this.target=new T,this.cursor=new T,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:_s.ROTATE,MIDDLE:_s.DOLLY,RIGHT:_s.PAN},this.touches={ONE:vs.ROTATE,TWO:vs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new T,this._lastQuaternion=new rn,this._lastTargetPosition=new T,this._quat=new rn().setFromUnitVectors(e.up,new T(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new qr,this._sphericalDelta=new qr,this._scale=1,this._panOffset=new T,this._rotateStart=new ae,this._rotateEnd=new ae,this._rotateDelta=new ae,this._panStart=new ae,this._panEnd=new ae,this._panDelta=new ae,this._dollyStart=new ae,this._dollyEnd=new ae,this._dollyDelta=new ae,this._dollyDirection=new T,this._mouse=new ae,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=f_.bind(this),this._onPointerDown=h_.bind(this),this._onPointerUp=u_.bind(this),this._onContextMenu=v_.bind(this),this._onMouseWheel=m_.bind(this),this._onKeyDown=g_.bind(this),this._onTouchStart=y_.bind(this),this._onTouchMove=__.bind(this),this._onMouseDown=d_.bind(this),this._onMouseMove=p_.bind(this),this._interceptControlDown=x_.bind(this),this._interceptControlUp=b_.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(nu),this.update(),this.state=wt.NONE}update(e=null){let t=this.object.position;jt.copy(t).sub(this.target),jt.applyQuaternion(this._quat),this._spherical.setFromVector3(jt),this.autoRotate&&this.state===wt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Cn:n>Math.PI&&(n-=Cn),s<-Math.PI?s+=Cn:s>Math.PI&&(s-=Cn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=r!=this._spherical.radius}if(jt.setFromSpherical(this._spherical),jt.applyQuaternion(this._quatInverse),t.copy(this.target).add(jt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let a=jt.length();r=this._clampDistance(a*this._scale);let c=a-r;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),o=!!c}else if(this.object.isOrthographicCamera){let a=new T(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=c!==this.object.zoom;let l=new T(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),r=jt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(Da.origin.copy(this.object.position),Da.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Da.direction))<c_?this.object.lookAt(this.target):(iu.setFromNormalAndCoplanarPoint(this.object.up,this.target),Da.intersectPlane(iu,this.target))))}else if(this.object.isOrthographicCamera){let r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>Lh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Lh||this._lastTargetPosition.distanceToSquared(this.target)>Lh?(this.dispatchEvent(nu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Cn/60*this.autoRotateSpeed*e:Cn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){jt.setFromMatrixColumn(t,0),jt.multiplyScalar(-e),this._panOffset.add(jt)}_panUp(e,t){this.screenSpacePanning===!0?jt.setFromMatrixColumn(t,1):(jt.setFromMatrixColumn(t,0),jt.crossVectors(this.object.up,jt)),jt.multiplyScalar(e),this._panOffset.add(jt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;jt.copy(s).sub(this.target);let o=jt.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*o/n.clientHeight,this.object.matrix),this._panUp(2*t*o/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,o=t-n.top,r=n.width,a=n.height;this._mouse.x=s/r*2-1,this._mouse.y=-(o/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Cn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Cn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Cn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Cn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Cn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Cn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,o=Math.sqrt(n*n+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),o=.5*(e.pageY+n.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Cn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Cn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,o=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ae,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}});var Ua,Nh=Lt(()=>{Ua={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`}});var kn,M_,Uh,E_,Xi,lr=Lt(()=>{kt();kn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},M_=new nr(-1,1,1,-1,0,1),Uh=class extends xt{constructor(){super(),this.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new je([0,2,0,0,2,0],2))}},E_=new Uh,Xi=class{constructor(e){this._mesh=new G(E_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,M_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}});var cr,Hh=Lt(()=>{kt();lr();cr=class extends kn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof bt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=di.clone(e.uniforms),this.material=new bt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Xi(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}});var Kr,Ha,Oh=Lt(()=>{lr();Kr=class extends kn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}},Ha=class extends kn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}});var Oa,ou=Lt(()=>{kt();Nh();Hh();Oh();Oh();Oa=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ae);this._width=n.width,this._height=n.height,t=new Kt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Mn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new cr(Ua),this.copyPass.material.blending=ci,this.clock=new or}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,o=this.passes.length;s<o;s++){let r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Kr!==void 0&&(r instanceof Kr?n=!0:r instanceof Ha&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ae);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var za,au=Lt(()=>{kt();lr();za=class extends kn{constructor(e,t,n=null,s=null,o=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Pe}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(o=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=s}}});var lu,cu=Lt(()=>{kt();lu={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Pe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`}});var hr,hu=Lt(()=>{kt();lr();Nh();cu();hr=class i extends kn{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ae(e.x,e.y):new ae(256,256),this.clearColor=new Pe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Kt(o,r,{type:Mn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let u=new Kt(o,r,{type:Mn});u.texture.name="UnrealBloomPass.h"+f,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Kt(o,r,{type:Mn});d.texture.name="UnrealBloomPass.v"+f,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),o=Math.round(o/2),r=Math.round(r/2)}let a=lu;this.highPassUniforms=di.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new bt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new ae(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Ua;this.copyUniforms=di.clone(h.uniforms),this.blendMaterial=new bt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:sn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Pe,this.oldClearAlpha=1,this.basic=new Nt,this.fsQuad=new Xi(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(n,s),this.renderTargetsVertical[o].setSize(n,s),this.separableBlurMaterials[o].uniforms.invSize.value=new ae(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,o){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),o&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=r}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new bt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ae(.5,.5)},direction:{value:new ae(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}};hr.BlurDirectionX=new ae(1,0);hr.BlurDirectionY=new ae(0,1)});var fu,uu=Lt(()=>{fu={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`}});var Ba,du=Lt(()=>{kt();lr();uu();Ba=class extends kn{constructor(){super();let e=fu;this.uniforms=di.clone(e.uniforms),this.material=new Sa({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Xi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},dt.getTransfer(this._outputColorSpace)===Rt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===mh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===gh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===yh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Zr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===_h?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===vh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}});function vn(i){Fa.push(i)}function mu(i){for(let e of pu)e.uniforms.uTime.value=i+e.userData.offset}function Wt(i=1){let e=i>>>0,t=()=>{e+=1831565813;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296};return t.range=(n,s)=>n+(s-n)*t(),t.int=(n,s)=>Math.floor(n+(s-n+1)*t()),t.pick=n=>n[Math.floor(t()*n.length)],t.chance=n=>t()<n,t.sign=()=>t()<.5?-1:1,t}function pi(i,e,t){return Math.max(e,Math.min(t,i))}function gt(i,e=2.2){let t=new Pe(i).multiplyScalar(e);return new Nt({color:t,toneMapped:!1,fog:!0})}function ct(i,e={}){return new At({color:i,roughness:.55,metalness:.25,...e})}function xs(i,e={}){let{intensity:t=1.85,additive:n=!1,opacity:s=1,flicker:o=.18,scan:r=.2,seed:a=Math.random()*100,depthWrite:c=!n,renderOrder:l=0}=e,h=new ae(i.image?.width||512,i.image?.height||512),f=new bt({uniforms:{uMap:{value:i},uTime:{value:0},uIntensity:{value:t*.68},uSeed:{value:a},uFlicker:{value:o},uScan:{value:r},uOpacity:{value:s},uAdditive:{value:n?1:0},uContentSize:{value:h}},vertexShader:S_,fragmentShader:T_,transparent:n,blending:n?sn:Xn,depthWrite:c,depthTest:!0,side:vt,toneMapped:!1,fog:!1});return f.userData.offset=a%13*1.7,f.userData.baseIntensity=t*.68,f.userData.contentSize=h,f.renderOrder=l,pu.push(f),f}function Yi(){if(fr)return fr;let i=document.createElement("canvas");i.width=256,i.height=256;let e=i.getContext("2d"),t=e.createRadialGradient(128,128,0,128,128,128);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.12,"rgba(255,255,255,0.82)"),t.addColorStop(.3,"rgba(255,255,255,0.35)"),t.addColorStop(.58,"rgba(255,255,255,0.09)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,256,256),fr=new sr(i),fr.colorSpace=gn,fr.needsUpdate=!0,fr}function $t(i,e=10,t=.5,n={}){let s=new Hr({map:Yi(),color:new Pe(i),transparent:!0,opacity:t,blending:sn,depthWrite:!1,depthTest:n.depthTest!==!1,toneMapped:!1,fog:!1}),o=new fa(s);return o.scale.set(e,e,1),Array.isArray(e)&&o.scale.set(e[0],e[1],1),o.renderOrder=n.renderOrder||3,o}function zh(i,e,t){ka.subVectors(t,e);let n=ka.length();return i.position.copy(e).add(t).multiplyScalar(.5),i.quaternion.setFromUnitVectors(w_,ka.normalize()),n}function ur(i,e,t,n,s=6){let o=ka.subVectors(e,i).length(),r=new Bn(t,Math.max(.02,o-t*2),4,s),a=new G(r,n);return zh(a,i,e),a.frustumCulled=!0,a}function Jr(i,e){i.traverse(t=>{t.layers.set(e)})}var pu,Fa,ie,S_,T_,fr,w_,Dx,ka,qi=Lt(()=>{kt();pu=[],Fa=[];ie={cyan:3663615,ice:10155263,blue:3107839,pink:16728008,magenta:16720520,violet:9660159,amber:16757322,orange:16738870,red:16722493,green:5570480,white:14677759};S_=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,T_=`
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
`;fr=null;w_=new T(0,1,0),Dx=new T(0,0,1),ka=new T});function gu(i){let e=new at(520,48,32),t=new bt({uniforms:{uTime:{value:0},uFlash:{value:0},uMode:{value:0}},vertexShader:R_,fragmentShader:A_,side:_n,depthWrite:!1,fog:!1,toneMapped:!1}),n=new G(e,t);n.frustumCulled=!1,n.renderOrder=-20,i.add(n);let s=7+Math.random()*8,o=0;return vn((r,a)=>{t.uniforms.uTime.value=a,a>s&&(o=Math.random()>.45?.75+Math.random()*.35:.35,s=a+9+Math.random()*14),o*=Math.exp(-r*7.5),t.uniforms.uFlash.value=o}),{mesh:n,material:t}}var R_,A_,yu=Lt(()=>{kt();qi();R_=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,A_=`
  uniform float uTime;
  uniform float uFlash;
  uniform float uMode;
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

    // Time-of-day palettes. uMode: 0 = night, 1 = dusk, 2 = day.
    // Night retains the original palette; additive tints are pre-multiplied
    // with the coefficients they previously used later in main().
    vec3 zenith;
    vec3 mid;
    vec3 horizon;
    vec3 cloudDeep;
    vec3 cloudMid;
    vec3 cloudLit;
    vec3 horizonTint;
    vec3 cyanTint;
    vec3 magentaTint;
    vec3 bandTint;
    vec3 bandMagentaTint;
    vec3 godTint;
    float flashGain = 1.0;

    if (uMode < 0.5) {
      zenith = vec3(0.004, 0.009, 0.04);
      mid = vec3(0.011, 0.031, 0.105);
      horizon = vec3(0.028, 0.058, 0.165);
      cloudDeep = vec3(0.006, 0.014, 0.047);
      cloudMid = vec3(0.031, 0.066, 0.168);
      cloudLit = vec3(0.082, 0.185, 0.415);
      horizonTint = vec3(0.102, 0.0255, 0.1275);
      cyanTint = vec3(0.05, 0.245, 0.43);
      magentaTint = vec3(0.1944, 0.0288, 0.18);
      bandTint = vec3(0.0256, 0.10, 0.24);
      bandMagentaTint = vec3(0.13, 0.0195, 0.1105);
      godTint = vec3(0.0161, 0.0437, 0.092);
    } else if (uMode < 1.5) {
      // Dusk: violet sky above a warm city-lit horizon.
      zenith = vec3(0.008, 0.012, 0.04);
      mid = vec3(0.055, 0.035, 0.10);
      horizon = vec3(0.18, 0.085, 0.13);
      cloudDeep = vec3(0.016, 0.014, 0.04);
      cloudMid = vec3(0.08, 0.048, 0.11);
      cloudLit = vec3(0.32, 0.15, 0.20);
      horizonTint = vec3(0.30, 0.11, 0.10);
      cyanTint = vec3(0.04, 0.11, 0.18);
      magentaTint = vec3(0.24, 0.04, 0.15);
      bandTint = vec3(0.04, 0.07, 0.12);
      bandMagentaTint = vec3(0.12, 0.02, 0.09);
      godTint = vec3(0.10, 0.07, 0.08);
      flashGain = 0.65;
    } else {
      // Day: a bright, overcast rain sky that still sits in the same city.
      zenith = vec3(0.035, 0.065, 0.13);
      mid = vec3(0.10, 0.16, 0.25);
      horizon = vec3(0.25, 0.31, 0.38);
      cloudDeep = vec3(0.06, 0.08, 0.12);
      cloudMid = vec3(0.14, 0.18, 0.24);
      cloudLit = vec3(0.34, 0.40, 0.47);
      horizonTint = vec3(0.10, 0.12, 0.14);
      cyanTint = vec3(0.02, 0.04, 0.06);
      magentaTint = vec3(0.025, 0.015, 0.025);
      bandTint = vec3(0.04, 0.055, 0.075);
      bandMagentaTint = vec3(0.015, 0.008, 0.012);
      godTint = vec3(0.12, 0.14, 0.16);
      flashGain = 0.18;
    }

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

    vec3 cloudCol = mix(cloudDeep, cloudMid, smoothstep(0.3, 0.72, clouds));
    cloudCol = mix(cloudCol, cloudLit, density * 0.8);
    cloudCol += horizonTint * horizonLight;
    cloudCol += cyanTint * cyanSky * (0.35 + 0.55 * density);
    cloudCol += magentaTint * magentaSky;
    cloudCol = mix(cloudDeep, cloudCol, 0.32 + 0.68 * wisps);

    // Keep a clearer pocket around the whale projection.
    float pocket = exp(-pow(length(dir.xz - vec2(-0.16, -0.75)) * 2.25, 2.0)) * smoothstep(0.0, 0.3, h);
    cloudCol *= 1.0 - 0.4 * pocket;

    sky = mix(sky, cloudCol, clamp(cloudFade * (0.38 + 0.62 * density), 0.0, 0.9));

    // City glow hugging the rooftops.
    float band = exp(-max(dir.y, 0.0) * 11.5);
    sky += bandTint * band;
    sky += bandMagentaTint * exp(-pow((dir.x - 0.55) * 2.8, 2.0)) * band;

    // Wide soft god-ray pocket behind the skyline.
    vec3 glowDir = normalize(vec3(-0.12, 0.31, -1.0));
    float glow = pow(max(dot(dir, glowDir), 0.0), 16.0);
    sky += godTint * glow;

    // Lightning hidden inside the storm; reduced in daylight.
    sky += cloudCol * density * uFlash * 3.2 * flashGain;
    sky += vec3(0.10, 0.16, 0.30) * uFlash * cloudFade * 0.5 * flashGain;

    // Vignette toward the nadir.
    sky *= mix(0.72, 1.0, smoothstep(-0.12, 0.12, dir.y));

    gl_FragColor = vec4(sky, 1.0);
  }
`});var Qr,_u=Lt(()=>{kt();Qr=class i extends G{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new nn;let n=this,s=t.color!==void 0?new Pe(t.color):new Pe(8355711),o=t.textureWidth||512,r=t.textureHeight||512,a=t.clipBias||0,c=t.shader||i.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,h=new On,f=new T,u=new T,d=new T,p=new tt,g=new T(0,0,-1),m=new mt,y=new T,b=new T,_=new mt,x=new tt,P=this.camera,E=new Kt(o,r,{samples:l,type:Mn}),R=new bt({name:c.name!==void 0?c.name:"unspecified",uniforms:di.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});R.uniforms.tDiffuse.value=E.texture,R.uniforms.color.value=s,R.uniforms.textureMatrix.value=x,this.material=R,this.onBeforeRender=function(w,z,v){if(u.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(v.matrixWorld),p.extractRotation(n.matrixWorld),f.set(0,0,1),f.applyMatrix4(p),y.subVectors(u,d),y.dot(f)>0)return;y.reflect(f).negate(),y.add(u),p.extractRotation(v.matrixWorld),g.set(0,0,-1),g.applyMatrix4(p),g.add(d),b.subVectors(u,g),b.reflect(f).negate(),b.add(u),P.position.copy(y),P.up.set(0,1,0),P.up.applyMatrix4(p),P.up.reflect(f),P.lookAt(b),P.far=v.far,P.updateMatrixWorld(),P.projectionMatrix.copy(v.projectionMatrix),x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(P.projectionMatrix),x.multiply(P.matrixWorldInverse),x.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(f,u),h.applyMatrix4(P.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let S=P.projectionMatrix;_.x=(Math.sign(m.x)+S.elements[8])/S.elements[0],_.y=(Math.sign(m.y)+S.elements[9])/S.elements[5],_.z=-1,_.w=(1+S.elements[10])/S.elements[14],m.multiplyScalar(2/m.dot(_)),S.elements[2]=m.x,S.elements[6]=m.y,S.elements[10]=m.z+1-a,S.elements[14]=m.w,n.visible=!1;let H=w.getRenderTarget(),U=w.xr.enabled,B=w.shadowMap.autoUpdate;w.xr.enabled=!1,w.shadowMap.autoUpdate=!1,w.setRenderTarget(E),w.state.buffers.depth.setMask(!0),w.autoClear===!1&&w.clear(),w.render(z,P),w.xr.enabled=U,w.shadowMap.autoUpdate=B,w.setRenderTarget(H);let C=v.viewport;C!==void 0&&w.state.viewport(C),n.visible=!0},this.getRenderTarget=function(){return E},this.dispose=function(){E.dispose(),n.material.dispose()}}};Qr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`}});function qn(i,e,t,n,s,o){let r=2*Math.PI*s/4,a=Math.max(o-2*s,0),c=Math.PI/4;jr.copy(e),jr[n]=0,jr.normalize();let l=.5*r/(r+a),h=1-jr.angleTo(i)/c;return Math.sign(jr[t])===1?h*l:a/(r+a)+l+l*(1-h)}var jr,Ce,Ga=Lt(()=>{kt();jr=new T;Ce=class extends Ie{constructor(e=1,t=1,n=1,s=2,o=.1){if(s=s*2+1,o=Math.min(e/2,t/2,n/2,o),super(1,1,1,s,s,s),s===1)return;let r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;let a=new T,c=new T,l=new T(e,t,n).divideScalar(2).subScalar(o),h=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,d=h.length/6,p=new T,g=.5/s;for(let m=0,y=0;m<h.length;m+=3,y+=2)switch(a.fromArray(h,m),c.copy(a),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[m+0]=l.x*Math.sign(a.x)+c.x*o,h[m+1]=l.y*Math.sign(a.y)+c.y*o,h[m+2]=l.z*Math.sign(a.z)+c.z*o,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/d)){case 0:p.set(1,0,0),u[y+0]=qn(p,c,"z","y",o,n),u[y+1]=1-qn(p,c,"y","z",o,t);break;case 1:p.set(-1,0,0),u[y+0]=1-qn(p,c,"z","y",o,n),u[y+1]=1-qn(p,c,"y","z",o,t);break;case 2:p.set(0,1,0),u[y+0]=1-qn(p,c,"x","z",o,e),u[y+1]=qn(p,c,"z","x",o,n);break;case 3:p.set(0,-1,0),u[y+0]=1-qn(p,c,"x","z",o,e),u[y+1]=1-qn(p,c,"z","x",o,n);break;case 4:p.set(0,0,1),u[y+0]=1-qn(p,c,"x","y",o,e),u[y+1]=1-qn(p,c,"y","x",o,t);break;case 5:p.set(0,0,-1),u[y+0]=qn(p,c,"x","y",o,e),u[y+1]=1-qn(p,c,"y","x",o,t);break}}}});function fn(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},a=i[0].morphTargetsRelative,c=new xt,l=0;for(let h=0;h<i.length;++h){let f=i[h],u=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.morphAttributes[d])}if(e){let d;if(t)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=i[u].attributes.position.count}c.setIndex(f)}for(let h in o){let f=vu(o[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in r){let f=r[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let g=0;g<r[h].length;++g)d.push(r[h][g][u]);let p=vu(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function vu(i){let e,t,n,s=-1,o=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*t}let r=new e(o),a=new Ht(r,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let f=c/t;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<t;p++){let g=h.getComponent(u,p);a.setComponent(u+f,p,g)}}else r.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Va=Lt(()=>{kt()});function wu(i){Bh=Math.max(1,i||1)}function se(i,e){let t=i.replace("#",""),n=t.length===3?t.split("").map(a=>a+a).join(""):t,s=parseInt(n.slice(0,2),16),o=parseInt(n.slice(2,4),16),r=parseInt(n.slice(4,6),16);return`rgba(${s},${o},${r},${e})`}function Pn(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function ot(i,e,t,n,s,o){let r=Math.min(o,Math.abs(n)/2,Math.abs(s)/2);i.beginPath(),i.moveTo(e+r,t),i.arcTo(e+n,t,e+n,t+s,r),i.arcTo(e+n,t+s,e,t+s,r),i.arcTo(e,t+s,e,t,r),i.arcTo(e,t,e+n,t,r),i.closePath()}function In(i,e={}){let t=new sr(i);return t.colorSpace=gn,t.anisotropy=Bh,t.wrapS=e.wrapS??Wn,t.wrapT=e.wrapT??Wn,t.minFilter=Si,t.magFilter=yn,t.generateMipmaps=!0,t.needsUpdate=!0,t}function me(i,e,t,n,s={}){let{size:o=22,font:r=Zi,weight:a=600,fill:c="#ffffff",align:l="left",baseline:h="middle",alpha:f=1,glow:u=null,glowBlur:d=12,spacing:p=0}=s;if(i.save(),i.globalAlpha=f,i.font=`${a} ${o}px ${r}`,i.textBaseline=h,i.fillStyle=c,u&&(i.shadowColor=u,i.shadowBlur=d),!p){i.textAlign=l,i.fillText(e,t,n),i.restore();return}let g=[...e],m=g.map(_=>i.measureText(_).width+p),y=m.reduce((_,x)=>_+x,0)-p,b=l==="center"?t-y/2:l==="right"?t-y:t;i.textAlign="left",g.forEach((_,x)=>{i.fillText(_,b,n),b+=m[x]}),i.restore()}function kh(i,e,t,n,s,o={}){let{font:r=un,weight:a=800,color:c="#ffffff",glow:l="#29e2ff",align:h="center",core:f="#ffffff",blur:u=s*.55,stroke:d=!1,strokeWidth:p=4}=o;i.save(),i.font=`${a} ${s}px ${r}`,i.textAlign=h,i.textBaseline="middle",i.lineJoin="round",i.shadowColor=l,i.shadowBlur=u,i.strokeStyle=l,i.fillStyle=l,d&&(i.lineWidth=p,i.strokeText(e,t,n)),i.fillText(e,t,n),i.shadowBlur=Math.max(4,u*.24),i.fillStyle=c,i.fillText(e,t,n),i.shadowBlur=0,i.fillStyle=f,i.globalAlpha=.32,i.fillText(e,t,n),i.restore()}function Wa(i,e,t,n,s,o={}){let r=i.createLinearGradient(0,0,e,t);r.addColorStop(0,"#030612"),r.addColorStop(.52,"#071026"),r.addColorStop(1,se(n.c,.24)),i.fillStyle=r,i.fillRect(0,0,e,t),i.save(),i.globalAlpha=.07,i.strokeStyle=n.a,i.lineWidth=1;let a=o.grid||32;for(let c=a;c<e;c+=a)i.beginPath(),i.moveTo(c,0),i.lineTo(c,t),i.stroke();for(let c=a;c<t;c+=a)i.beginPath(),i.moveTo(0,c),i.lineTo(e,c),i.stroke();i.restore(),i.save();for(let c=0;c<46;c++){i.globalAlpha=s.range(.08,.36),i.fillStyle=s.chance(.5)?n.a:"#ffffff";let l=s.range(.8,2.2);i.fillRect(s.range(0,e),s.range(0,t),l,l)}i.restore()}function bs(i,e,t,n,s=18,o=28,r=2){i.save(),i.strokeStyle=n,i.lineWidth=r,i.shadowColor=n,i.shadowBlur=8;let a=[[s,s,1,1],[e-s,s,-1,1],[s,t-s,1,-1],[e-s,t-s,-1,-1]];for(let[c,l,h,f]of a)i.beginPath(),i.moveTo(c+h*o,l),i.lineTo(c,l),i.lineTo(c,l+f*o),i.stroke();i.restore()}function Cu(i,e,t,n,s,o="#ffd35a",r="#0a0a10",a=18){i.save(),ot(i,e,t,n,s,3),i.clip(),i.fillStyle=r,i.fillRect(e,t,n,s),i.fillStyle=o;for(let c=-s;c<n+s;c+=a*2)i.beginPath(),i.moveTo(e+c,t+s),i.lineTo(e+c+s,t),i.lineTo(e+c+s+a,t),i.lineTo(e+c+a,t+s),i.closePath(),i.fill();i.restore()}function Pu(i,e,t,n,s,o,r={}){let{light:a="rgba(255,255,255,0.28)",dark:c="rgba(0,0,0,0.55)",lineWidth:l=2}=r,h=l;i.save(),i.strokeStyle=c,i.lineWidth=h,ot(i,e,t,n,s,o),i.stroke(),i.strokeStyle=a,i.lineWidth=Math.max(1,h*.5),i.beginPath(),i.moveTo(e+o,t+h*.5),i.lineTo(e+n-o,t+h*.5),i.moveTo(e+h*.5,t+o),i.lineTo(e+h*.5,t+s-o),i.stroke(),i.strokeStyle="rgba(0,0,0,0.38)",i.beginPath(),i.moveTo(e+o,t+s-h*.5),i.lineTo(e+n-o,t+s-h*.5),i.moveTo(e+n-h*.5,t+o),i.lineTo(e+n-h*.5,t+s-o),i.stroke(),i.restore()}function St(i,e,t,n=3,s="rgba(165,205,240,0.75)"){i.save(),i.fillStyle="rgba(2,5,11,0.7)",i.beginPath(),i.arc(e,t,n*1.25,0,Math.PI*2),i.fill();let o=i.createRadialGradient(e-n*.45,t-n*.5,n*.08,e,t,n*1.05);o.addColorStop(0,"rgba(255,255,255,0.92)"),o.addColorStop(.35,s),o.addColorStop(.8,"rgba(48,76,112,0.9)"),o.addColorStop(1,"rgba(2,5,11,0.95)"),i.fillStyle=o,i.beginPath(),i.arc(e,t,n,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(2,6,12,0.7)",i.lineWidth=Math.max(.8,n*.26),i.beginPath(),i.moveTo(e-n*.58,t-n*.2),i.lineTo(e+n*.58,t+n*.2),i.stroke(),i.restore()}function si(i,e,t,n={}){let{vertical:s=[1/3,2/3],horizontal:o=[],dark:r="rgba(0,0,0,0.26)",light:a="rgba(255,255,255,0.06)",width:c=1.4,inset:l=0}=n;i.save();for(let h of s){let f=e*h;i.fillStyle=r,i.fillRect(f,l,c,t-l*2),i.fillStyle=a,i.fillRect(f+c,l,1,t-l*2)}for(let h of o){let f=t*h;i.fillStyle=r,i.fillRect(l,f,e-l*2,c),i.fillStyle=a,i.fillRect(l,f+c,e-l*2,1)}i.restore()}function eo(i,e,t,n,s={}){let{count:o=50,alpha:r=.1,area:a=[0,0,e,t]}=s,[c,l,h,f]=a;i.save();for(let u=0;u<o;u++){let d=c+n.range(0,h),p=l+n.range(0,f),g=n.range(.6,2.1);i.globalAlpha=n.range(.02,r),i.fillStyle=n.chance(.35)?"#ffffff":"#8fbfe8",i.fillRect(d,p,g,g*n.range(.6,1.4))}i.restore()}function Ms(i,e,t,n,s={}){let{streaks:o=14,drops:r=14,alpha:a=.16,color:c="#cdeeff",edge:l=.22}=s;i.save();for(let h=0;h<o;h++){let f=n.range(0,e);l>0&&n.chance(.65)&&(f=n.chance(.5)?n.range(0,e*l):n.range(e*(1-l),e));let u=n.range(-t*.08,t*.72),d=n.range(t*.1,t*.34),p=n.range(-e*.006,e*.006),g=i.createLinearGradient(f,u,f+p,u+d);g.addColorStop(0,se(c,0)),g.addColorStop(.35+n()*.2,se(c,n.range(a*.22,a))),g.addColorStop(1,se(c,0)),i.fillStyle=g,i.fillRect(f,u,n.range(1.1,2.6),d)}for(let h=0;h<r;h++){let f=n.range(0,e),u=n.range(0,t);l>0&&n.chance(.6)&&(f=n.chance(.5)?n.range(0,e*l*1.3):n.range(e*(1-l*1.3),e),u=n.range(0,t));let d=n.range(1,3),p=i.createRadialGradient(f-d*.3,u-d*.35,0,f,u,d);p.addColorStop(0,se("#ffffff",a*1.4)),p.addColorStop(.5,se(c,a*.55)),p.addColorStop(1,se(c,0)),i.fillStyle=p,i.beginPath(),i.arc(f,u,d,0,Math.PI*2),i.fill()}i.restore()}function Fh(i,e,t,n={}){let{alpha:s=.05,bands:o=2,start:r=.06,gap:a=.4,span:c=.16,lean:l=.14}=n;i.save(),i.globalCompositeOperation="screen";for(let h=0;h<o;h++){let f=e*(r+a*h),u=e*c,d=i.createLinearGradient(f,0,f+u,t);d.addColorStop(0,se("#ffffff",s)),d.addColorStop(.45,se("#bfe9ff",s*.42)),d.addColorStop(1,se("#ffffff",0)),i.fillStyle=d,i.beginPath(),i.moveTo(f,0),i.lineTo(f+u,0),i.lineTo(f+u-e*l,t),i.lineTo(f-e*l,t),i.closePath(),i.fill()}i.restore()}function P_(i,e,t,n={}){let{alpha:s=.03,step:o=5,color:r="#02060f"}=n;i.save();for(let a=1;a<t;a+=o)i.globalAlpha=s*(a%(o*2)===1?1:.55),i.fillStyle=r,i.fillRect(0,a,e,1);i.restore()}function I_(i,e,t,n,s={}){let{count:o=2,alpha:r=.16,colors:a=["#35e9ff","#ff3fc8"],yMin:c=.28,yMax:l=.72}=s;i.save(),i.globalCompositeOperation="screen";for(let h=0;h<o;h++){let f=t*n.range(c,l),u=n.range(1,2.4),d=e*n.range(.05,.25),p=e*n.range(.32,.7);i.globalAlpha=r*n.range(.55,1),i.fillStyle=n.pick(a),i.fillRect(d,f,p,u)}i.restore()}function $i(i,e,t,n,s={}){let{sheen:o=.05,sheenBands:r=2,sheenSpan:a=.16,rain:c=.16,rainColor:l="#cdeeff",rainStreaks:h=14,rainDrops:f=14,rainEdge:u=.22,scan:d=.03,dust:p=48,dustAlpha:g=.1,bevelInset:m=7,bevelRadius:y=12,bevelLight:b="rgba(255,255,255,0.26)",bevelDark:_="rgba(0,0,0,0.55)",bevelWidth:x=2,screws:P=!0,screwTone:E="rgba(170,208,240,0.72)",screwSize:R=3,screwXs:w=[.28,.72],screwYs:z=[.5],microText:v="",microX:S=e/2,microY:H=t-m-8,microColor:U="rgba(206,234,255,0.44)",microSize:B=9.5,tears:C=0,tearColors:D=null}=s;if(o>0&&Fh(i,e,t,{alpha:o,bands:r,span:a}),c>0&&Ms(i,e,t,n,{streaks:h,drops:f,alpha:c,color:l,edge:u}),d>0&&P_(i,e,t,{alpha:d}),p>0&&eo(i,e,t,n,{count:p,alpha:g}),C>0&&I_(i,e,t,n,{count:C,colors:D||void 0}),m>=0&&Pu(i,m,m,e-m*2,t-m*2,y,{light:b,dark:_,lineWidth:x}),P){for(let N of w)St(i,e*N,m+4,R,E),St(i,e*N,t-m-4,R,E);for(let N of z)St(i,m+4,t*N,R,E),St(i,e-m-4,t*N,R,E)}v&&me(i,v,S,H,{size:B,font:Zi,weight:600,fill:U,align:"center",baseline:"middle",spacing:1.4})}function Iu(i=0){let e=Mu[i%Mu.length],t=Wt(900+i*31),n=512,s=16,o=16,r=n/s,a=n/o,c=Pn(n,n),l=c.getContext("2d"),h=l.createLinearGradient(0,0,0,n);h.addColorStop(0,e.bg),h.addColorStop(1,"#02050b"),l.fillStyle=h,l.fillRect(0,0,n,n),l.save();for(let u=0;u<46;u++)l.globalAlpha=t.range(.015,.055),l.fillStyle=t.chance(.55)?"#9fc4ff":"#000000",l.fillRect(t.range(0,n),t.range(0,n),t.range(.6,1.6),t.range(30,170));l.restore();for(let u=0;u<o;u++){let d=u*a;l.fillStyle="rgba(2,5,11,0.66)",l.fillRect(0,d,n,4),l.fillStyle="rgba(130,180,255,0.055)",l.fillRect(0,d+4,n,1.2),l.fillStyle="rgba(150,195,255,0.06)",l.fillRect(0,d-.8,n,.8),l.fillStyle="rgba(2,4,9,0.3)",l.fillRect(0,d+4,n,1.8)}for(let u=0;u<s;u++){let d=u*r;u%5===4&&t.chance(.35)?(l.fillStyle="rgba(4,8,16,0.86)",l.fillRect(d+1,0,r-2,n),l.fillStyle=se(e.lit[0],.11),l.fillRect(d+r*.46,0,1.5,n),l.fillStyle="rgba(0,0,0,0.42)",l.fillRect(d+r-3.6,0,2.4,n),l.fillStyle=se(e.lit[0],.16),l.fillRect(d+2.4,0,.9,n)):(l.fillStyle="rgba(4,7,14,0.68)",l.fillRect(d,0,2.2,n),l.fillStyle="rgba(140,185,255,0.08)",l.fillRect(d+2.2,0,.8,n))}l.save();for(let[u,d]of[[.125,.08],[.625,.05],[.875,.075]]){let p=Math.round(u*n)+.5;l.fillStyle="rgba(2,5,10,0.48)",l.fillRect(p-1.2,0,2.4,n),l.fillStyle=`rgba(150,195,255,${d})`,l.fillRect(p-.8,0,.7,n);for(let g=20;g<n;g+=64)l.fillStyle="rgba(4,9,17,0.62)",l.fillRect(p-2.4,g,4.8,2),l.fillStyle="rgba(160,205,255,0.1)",l.fillRect(p-2.4,g-1,4.8,.7)}l.restore();for(let u=0;u<o;u++)for(let d=0;d<s;d++){let p=d*r+5.2,g=u*a+7,m=r-10.4,y=a-12.5,b=l.createLinearGradient(p,g,p+m*.6,g+y);b.addColorStop(0,se(e.lit[0],.075)),b.addColorStop(.45,e.off),b.addColorStop(1,"#040a15"),l.fillStyle=b,l.fillRect(p,g,m,y);let _=e.p;t.chance(.075)&&(_=.9);let x=t.chance(_),P=t.pick(e.lit),E=x?t.chance(.3)?"half":"full":"off";if(E==="off"){if(t.chance(.28)){let S=g+y*t.range(.55,.8);l.fillStyle="rgba(80,120,170,0.07)",l.fillRect(p+1,S,m-2,1.2),t.chance(.5)&&(l.fillStyle="rgba(3,7,14,0.52)",l.fillRect(p+1+t.range(1,7),S-t.range(3,7),t.range(4,9),t.range(3,7)))}t.chance(.16)&&(l.fillStyle="rgba(150,180,220,0.05)",l.fillRect(p+t.range(1,m-4),g+1,t.range(2,5),y-2)),t.chance(.4)&&(l.save(),l.globalAlpha=t.range(.05,.12),l.fillStyle="#cfe7ff",l.beginPath(),l.moveTo(p+m*.12,g),l.lineTo(p+m*.34,g),l.lineTo(p-m*.06,g+y),l.lineTo(p-m*.28,g+y),l.closePath(),l.fill(),l.restore()),t.chance(.12)&&(l.fillStyle="rgba(170,215,255,0.1)",l.fillRect(p+t.range(3,m-3),g+1,.8,t.range(4,y*.7))),l.fillStyle="rgba(2,5,11,0.55)",l.fillRect(p,g,m,1.4),l.fillRect(p,g,1.2,y),l.fillStyle="rgba(150,195,255,0.15)",l.fillRect(p,g+y,m,1),l.fillStyle="rgba(160,205,255,0.09)",l.fillRect(p+m,g,1,y);continue}let R=l.createLinearGradient(0,g,0,g+y),w=E==="half"?t.range(.34,.58):t.range(.62,.97),z=E==="half"?t.range(.1,.24):t.range(.24,.55);R.addColorStop(0,se(P,w)),R.addColorStop(.55,se(P,(w+z)*.5)),R.addColorStop(1,se(P,z)),l.fillStyle=R,l.fillRect(p,g,m,y);let v=l.createLinearGradient(0,g+y*.32,0,g+y);if(v.addColorStop(0,"rgba(2,6,14,0)"),v.addColorStop(1,"rgba(2,6,14,0.42)"),l.fillStyle=v,l.fillRect(p,g+y*.32,m,y*.68),t.chance(.32)){let S=t.range(.16,.4),H=t.chance(.45)?t.range(.1,.3):0;l.save(),l.globalAlpha=.36,l.fillStyle=t.chance(.5)?"#030812":P,l.fillRect(p,g,m*S,y),H&&l.fillRect(p+m*(1-H),g,m*H,y),l.globalAlpha=.2,l.fillStyle="#000000";for(let U=0;U<3;U++)l.fillRect(p+m*S*(.24+U*.25),g,.9,y),H&&l.fillRect(p+m*(1-H*(.3+U*.25)),g,.9,y);l.restore()}if(t.chance(.36)){let S=t.range(.2,.68),H=g+.5,U=y*S;l.save(),l.globalAlpha=.34,l.fillStyle="rgba(3,7,15,0.8)",l.fillRect(p,H,m,U),l.globalAlpha=.24,l.fillStyle="#dfefff";let B=Math.max(2.4,U/t.range(5,8));for(let C=H+1;C<H+U;C+=B)l.fillRect(p+.6,C,m-1.2,.7);l.fillStyle="rgba(3,7,15,0.82)",l.fillRect(p+m-2.2,H,1.6,U+1),l.restore()}if(t.chance(.46)){let S=p+t.range(2.4,m-7),H=t.range(2.8,5.4),U=g+2.2,B=l.createRadialGradient(S+H/2,U,.5,S+H/2,U,m*.62);B.addColorStop(0,"rgba(255,255,255,0.3)"),B.addColorStop(.4,se(P,E==="half"?.08:.14)),B.addColorStop(1,"rgba(0,0,0,0)"),l.fillStyle=B,l.fillRect(p,g,m,y*.72),l.fillStyle="rgba(255,255,255,0.76)",l.fillRect(S,U,H,1.4)}if(t.chance(.32)){let S=g+y*t.range(.66,.82),H=p+m*t.range(.08,.34),U=m*t.range(.32,.64);l.fillStyle="rgba(3,7,14,0.44)",l.fillRect(H,S,U,g+y-S+1),l.fillStyle="rgba(3,7,14,0.5)",l.fillRect(H+U*.12,S+1.2,U*.66,1.1),t.chance(.55)&&(l.fillStyle=se(P,E==="half"?.4:.58),l.fillRect(H+U*t.range(.24,.6),S-t.range(2.6,5),3.4,2.6))}if(t.chance(.17)){let S=p+m*t.range(.16,.84),H=g+y*t.range(.4,.58),U=t.range(1.7,2.5);l.fillStyle="rgba(2,5,11,0.55)",l.beginPath(),l.arc(S,H,U,0,Math.PI*2),l.fill(),l.beginPath(),l.ellipse(S,H+U+(g+y-H)*.34,U*1.25,(g+y-H)*.34,0,0,Math.PI*2),l.fill(),l.fillRect(S-U*1.25,H+U,U*2.5,Math.max(0,g+y-H-U))}if(t.chance(.34)){let S=p+m*t.range(.36,.64);l.fillStyle="rgba(4,8,16,0.62)",l.fillRect(S,g,2.2,y),l.fillStyle="rgba(200,225,255,0.16)",l.fillRect(S+2.2,g,.8,y)}l.save(),l.globalAlpha=t.range(.07,.16),l.fillStyle="#e4f4ff",l.beginPath(),l.moveTo(p+m*.16,g),l.lineTo(p+m*.37,g),l.lineTo(p-m*.02,g+y),l.lineTo(p-m*.23,g+y),l.closePath(),l.fill(),l.restore(),l.fillStyle="rgba(2,5,11,0.55)",l.fillRect(p,g,m,1.4),l.fillRect(p,g,1.2,y),l.fillStyle="rgba(235,246,255,0.2)",l.fillRect(p,g,m,.7),l.fillRect(p+m,g,1,y),l.fillStyle="rgba(150,195,255,0.2)",l.fillRect(p,g+y,m,1)}for(let u=0;u<o;u++)for(let d=0;d<s;d++){let p=d*r+5.2,g=u*a+7,m=r-10.4,y=a-12.5;if(t.chance(.022)){let b=t.range(7,10.2),_=t.range(3.4,4.6),x=p+m*t.range(.36,.56),P=g+y+.7;l.fillStyle="rgba(2,5,10,0.58)",l.fillRect(x+.6,P+_,b,1.2);let E=l.createLinearGradient(x,P,x,P+_);E.addColorStop(0,"#16243a"),E.addColorStop(1,"#070e1a"),l.fillStyle=E,l.fillRect(x,P,b,_),l.strokeStyle="rgba(160,205,255,0.2)",l.lineWidth=.8,l.strokeRect(x+.4,P+.4,b-.8,_-.8),l.fillStyle="rgba(2,5,10,0.55)";for(let R=1;R<=2;R++)l.fillRect(x+1.2,P+_*.3*R,b-2.4,.6);l.fillStyle="rgba(140,190,255,0.16)",l.beginPath(),l.arc(x+b*.78,P+_*.5,_*.24,0,Math.PI*2),l.fill()}else if(t.chance(.014)){let b=t.range(3.8,5.2),_=p+m*t.range(.12,.78),x=g+y-.3;l.fillStyle="rgba(2,5,10,0.55)",l.fillRect(_+.4,x+2.6,b,1),l.fillStyle="#0d1a2b",l.fillRect(_,x,b,3),l.fillStyle="rgba(125,205,165,0.35)",l.beginPath(),l.ellipse(_+b*.32,x-1.6,1.8,3,-.5,0,Math.PI*2),l.fill(),l.beginPath(),l.ellipse(_+b*.68,x-1.1,1.5,2.5,.4,0,Math.PI*2),l.fill()}}for(let u=0;u<26;u++){let d=t.range(0,n),p=t.range(0,n*.9),g=t.range(12,64),m=l.createLinearGradient(0,p,0,p+g);m.addColorStop(0,"rgba(2,5,10,0.2)"),m.addColorStop(1,"rgba(2,5,10,0)"),l.fillStyle=m,l.fillRect(d,p,t.range(.9,2.2),g)}let f=l.createLinearGradient(0,0,n,n);return f.addColorStop(0,"rgba(52,127,255,0.06)"),f.addColorStop(.45,"rgba(0,0,0,0)"),f.addColorStop(.8,"rgba(255,76,208,0.035)"),l.fillStyle=f,l.fillRect(0,0,n,n),l.save(),l.globalCompositeOperation="screen",l.globalAlpha=.035,l.fillStyle="#6fdcff",l.beginPath(),l.moveTo(n*.05,0),l.lineTo(n*.18,0),l.lineTo(n*.02,n),l.lineTo(0,n),l.lineTo(0,n*.2),l.closePath(),l.fill(),l.fillStyle="#ff6ad5",l.beginPath(),l.moveTo(n*.78,0),l.lineTo(n*.86,0),l.lineTo(n*.98,n),l.lineTo(n*.9,n),l.closePath(),l.fill(),l.restore(),Ms(l,n,n,t,{streaks:22,drops:18,alpha:.13,color:"#bfe6ff",edge:.3}),eo(l,n,n,t,{count:70,alpha:.08}),In(c,{wrapS:fi,wrapT:fi})}function Eu(i,e,t,n,s){Wa(i,e,t,n,s),si(i,e,t,{vertical:[1/3,2/3],horizontal:[.5],dark:"rgba(0,0,0,0.24)",light:"rgba(255,255,255,0.055)"});let o=e*.5,r=t*.43,a=e*.375;i.save(),i.strokeStyle=se(n.b,.12),i.lineWidth=34,i.beginPath(),i.arc(o,r,a*1.2,0,Math.PI*2),i.stroke();let c=[{r:a,color:n.a,lw:24,from:-1.25,to:1.95},{r:a*.83,color:n.b,lw:17,from:.75,to:3.75},{r:a*.67,color:n.d,lw:12,from:-.3,to:2.5},{r:a*.52,color:n.c,lw:26,from:2.9,to:5.7}];for(let h of c)i.strokeStyle=h.color,i.lineWidth=h.lw,i.shadowColor=h.color,i.shadowBlur=24,i.beginPath(),i.arc(o,r,h.r,h.from,h.to),i.stroke(),i.shadowBlur=0,i.strokeStyle=se("#ffffff",.28),i.lineWidth=Math.max(2,h.lw*.14),i.beginPath(),i.arc(o,r,h.r,h.from+.05,h.to-.05),i.stroke(),i.strokeStyle=se("#ffffff",.5),i.lineWidth=Math.max(1.2,h.lw*.08),i.beginPath(),i.arc(o,r,h.r+h.lw*.18,h.from+.18,h.from+.55),i.stroke(),i.strokeStyle=se(h.color===n.b?n.a:n.b,.22),i.lineWidth=Math.max(1.5,h.lw*.12),i.beginPath(),i.arc(o,r,h.r-h.lw*.46,h.from+.3,h.to-.2),i.stroke();let l=i.createRadialGradient(o-30,r-36,6,o,r,a*.36);l.addColorStop(0,"#ffffff"),l.addColorStop(.22,n.a),l.addColorStop(.7,n.c),l.addColorStop(1,"#12072b"),i.fillStyle=l,i.shadowColor=n.a,i.shadowBlur=30,i.beginPath(),i.arc(o,r,a*.34,0,Math.PI*2),i.fill(),i.shadowBlur=0,i.fillStyle="#03060f",i.beginPath(),i.arc(o,r,a*.19,0,Math.PI*2),i.fill(),i.fillStyle=n.b,i.beginPath(),i.arc(o+a*.03,r-a*.035,a*.085,0,Math.PI*2),i.fill(),i.fillStyle="#ffffff",i.beginPath(),i.arc(o-a*.02,r-a*.09,a*.028,0,Math.PI*2),i.fill(),i.globalCompositeOperation="destination-out";for(let[h,f]of[[r-a*.96,9],[r+a*.96,9]])i.fillStyle="rgba(0,0,0,0.9)",i.fillRect(o-a*1.15,h-f/2,a*2.3,f);i.restore(),i.save(),i.strokeStyle=se(n.d,.7),i.lineWidth=2;for(let h=0;h<16;h++){let f=h/16*Math.PI*2,u=a*1.055,d=a*(h%4===0?1.14:1.105);i.beginPath(),i.moveTo(o+Math.cos(f)*u,r+Math.sin(f)*u),i.lineTo(o+Math.cos(f)*d,r+Math.sin(f)*d),i.stroke()}i.restore(),me(i,"NEO\u2014VISION",26,28,{size:17,fill:se("#dcf4ff",.86),spacing:2.4}),me(i,"SYNC / 88.4",e-26,28,{size:15,fill:n.a,align:"right",spacing:1.6}),me(i,"ALL EYES ON THE NIGHT",o,t-62,{size:27,weight:700,font:un,fill:"#f4fcff",align:"center",spacing:2.6,glow:n.a,glowBlur:12}),me(i,"\u89C6\u7EBF \xB7 \u6C38\u4E0D\u95ED\u773C",o,t-30,{size:15,font:Ot,fill:n.b,align:"center",spacing:5}),$i(i,e,t,s,{microText:"SER.08 / A-04 \xB7 REV.C",microY:t-15,tears:2,tearColors:[n.a,n.b],sheenSpan:.18}),bs(i,e,t,se(n.a,.8),16,24,2)}function L_(i,e,t,n,s){Wa(i,e,t,n,s),si(i,e,t,{vertical:[.25,.5,.75],horizontal:[.22,.8],dark:"rgba(0,0,0,0.22)",light:"rgba(255,255,255,0.05)"});let o=e*.5,r=t*.44;i.save(),i.translate(o,r);let a=i.createRadialGradient(0,0,10,0,0,e*.52);a.addColorStop(0,se(n.a,.34)),a.addColorStop(.55,se(n.c,.12)),a.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=a,i.fillRect(-e,-t,e*2,t*2),i.rotate(Math.PI/4);let c=[[e*.33,n.a,16,0],[e*.265,n.b,11,0],[e*.2,n.d,8,0],[e*.13,n.c,20,1]];for(let[l,h,f,u]of c){if(u){let d=i.createLinearGradient(-l,-l,l,l);d.addColorStop(0,n.c),d.addColorStop(.5,n.a),d.addColorStop(1,"#11051f"),i.fillStyle=d,i.shadowColor=n.a,i.shadowBlur=26,i.fillRect(-l,-l,l*2,l*2),i.shadowBlur=0}i.strokeStyle=h,i.lineWidth=f,i.shadowColor=h,i.shadowBlur=18,i.strokeRect(-l,-l,l*2,l*2),i.shadowBlur=0,i.strokeStyle=se("#ffffff",.2),i.lineWidth=Math.max(1.2,f*.16),i.strokeRect(-l+f*.38,-l+f*.38,l*2-f*.76,l*2-f*.76)}i.fillStyle="#030713",i.fillRect(-e*.075,-e*.075,e*.15,e*.15),i.rotate(-Math.PI/4),kh(i,"N",0,2,64,{color:"#ffffff",glow:n.a,blur:16,weight:800}),i.restore(),i.save(),i.beginPath(),i.moveTo(o,r-e*.33),i.lineTo(o+e*.33,r),i.lineTo(o,r+e*.33),i.lineTo(o-e*.33,r),i.closePath(),i.clip(),i.globalAlpha=.22,i.fillStyle="#020612";for(let l=-t;l<e*2;l+=16)i.fillRect(l,0,4,t);i.restore(),me(i,"DIAMOND",26,30,{size:17,fill:se("#e8f7ff",.82),spacing:2.2}),me(i,"S/08",e-26,30,{size:15,fill:n.b,align:"right",spacing:1.8}),me(i,"NOVA INDUSTRIES",o,t-64,{size:28,weight:700,font:un,fill:"#f4fcff",align:"center",spacing:3,glow:n.a,glowBlur:12}),me(i,"\u672A \u6765 \u80FD \u6E90 \xB7 \u70B9 \u4EAE \u6C38 \u591C",o,t-30,{size:15,font:Ot,fill:n.a,align:"center",spacing:4}),$i(i,e,t,s,{microText:"NOVA / N-08 \xB7 OPTICAL",microY:t-15,tears:2,tearColors:[n.a,n.c]}),bs(i,e,t,se(n.a,.72),16,24,2)}function Su(i,e,t,n,s,o){let r=s.pick(Ru).slice(0,s.chance(.55)?2:3);if(i.save(),o===0){let a=i.createLinearGradient(0,0,e*.35,t);a.addColorStop(0,n.b),a.addColorStop(.43,n.a),a.addColorStop(1,n.c),i.fillStyle=a,i.fillRect(0,0,e,t),si(i,e,t,{vertical:[1/3,2/3],dark:"rgba(3,8,20,0.1)",light:"rgba(255,255,255,0.14)"}),i.globalAlpha=.92,i.fillStyle=n.ink,i.beginPath(),i.moveTo(0,t*.88),i.lineTo(e,t*.76),i.lineTo(e,t),i.lineTo(0,t),i.closePath(),i.fill(),i.globalAlpha=.16,i.fillStyle="#ffffff",i.beginPath(),i.moveTo(0,0),i.lineTo(e*.64,0),i.lineTo(0,t*.54),i.closePath(),i.fill(),i.globalAlpha=.15,i.strokeStyle="#ffffff",i.lineWidth=2;for(let f=0;f<9;f++)i.beginPath(),i.arc(e*.88,t*.15,30+f*30,.2,1.5),i.stroke();i.globalAlpha=1,i.fillStyle=n.ink,i.fillRect(0,0,e,96),me(i,`CITY LIGHT / ${String(s.int(1,99)).padStart(2,"0")}`,24,34,{size:16,fill:n.a,spacing:2}),me(i,"2088",e-24,34,{size:16,fill:se("#ffffff",.8),align:"right",spacing:3}),i.fillStyle=se(n.a,.7),i.fillRect(24,66,e-48,2);let c=[...r],h=(t-176)/c.length;i.fillStyle=n.ink,i.textAlign="center",i.textBaseline="middle",i.font=`900 ${Math.min(206,h*.86)}px ${Ot}`,c.forEach((f,u)=>{let d=118+h*(u+.46);i.save(),i.shadowColor=se("#ffffff",.76),i.shadowBlur=10,i.fillStyle=n.ink,i.fillText(f,e*.5,d),i.restore(),i.save(),i.globalAlpha=.28,i.fillStyle="#ffffff",i.fillText(f,e*.5,d-3),i.restore()}),me(i,"24H \xB7 OPEN",24,t-26,{size:16,fill:n.a,spacing:2.4}),me(i,"NO. 08",e-24,t-26,{size:16,fill:se("#ffffff",.75),align:"right",spacing:2.4}),$i(i,e,t,s,{bevelInset:9,bevelRadius:16,bevelLight:"rgba(255,255,255,0.5)",bevelDark:"rgba(2,6,16,0.55)",screwTone:"rgba(255,255,255,0.55)",screwXs:[.36,.64],sheen:.075,rain:.14,rainStreaks:18,rainDrops:16,scan:.024,dust:58,dustAlpha:.09,microText:`UNIT ${String(s.int(1,99)).padStart(2,"0")} / 24H \xB7 OPEN`,microY:82,microColor:"rgba(220,240,255,0.55)"}),bs(i,e,t,se(n.ink,.8),14,22,2)}else{Wa(i,e,t,n,s,{grid:36}),si(i,e,t,{vertical:[.333,.667],horizontal:[.33,.66],dark:"rgba(0,0,0,0.22)",light:"rgba(255,255,255,0.05)"});let a=i.createRadialGradient(e*.5,t*.42,20,e*.5,t*.5,t*.56);a.addColorStop(0,se(n.c,.28)),a.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=a,i.fillRect(0,0,e,t),i.strokeStyle=se(n.a,.72),i.lineWidth=4,ot(i,26,26,e-52,t-52,26),i.shadowColor=n.a,i.shadowBlur=16,i.stroke(),i.shadowBlur=0,i.strokeStyle=se("#ffffff",.18),i.lineWidth=1.5,ot(i,36,36,e-72,t-72,20),i.stroke(),me(i,"OPEN ALL NIGHT",e*.5,74,{size:17,fill:se("#e8f8ff",.82),align:"center",spacing:3}),me(i,"01 \u2014 99",e*.5,102,{size:13,fill:n.b,align:"center",spacing:3});let c=[...r],l=148,f=(t-118-l)/c.length,u=Math.min(188,f*.82);c.forEach((d,p)=>{let g=l+f*(p+.47),m=i.createLinearGradient(0,g-u/2,0,g+u/2);m.addColorStop(0,"#ffffff"),m.addColorStop(.35,n.a),m.addColorStop(.65,n.a),m.addColorStop(1,n.c),i.save(),i.font=`900 ${u}px ${Ot}`,i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",i.shadowColor=n.a,i.shadowBlur=26,i.fillStyle=n.a,i.fillText(d,e*.5,g),i.shadowBlur=0,i.strokeStyle=se("#ffffff",.86),i.lineWidth=2.5,i.strokeText(d,e*.5,g),i.fillStyle=m,i.globalAlpha=.92,i.fillText(d,e*.5,g),i.restore()}),i.fillStyle=n.b,i.fillRect(e*.5-44,t-100,88,3),me(i,"NIGHT CITY SIGNAL",e*.5,t-74,{size:14,fill:se("#e6f8ff",.8),align:"center",spacing:2.6}),me(i,"24H",e*.5,t-49,{size:20,fill:n.b,align:"center",spacing:6}),$i(i,e,t,s,{bevelInset:10,bevelRadius:18,sheen:.055,rain:.18,rainStreaks:16,scan:.03,dust:56,dustAlpha:.09,microText:"SIGNAL UNIT 08 / DARK MODE",tears:2,tearColors:[n.a,n.b]}),bs(i,e,t,se(n.b,.8),42,18,2)}i.restore()}function D_(i,e,t,n,s){let o=s.pick(C_),r=s.chance(.5);i.save();let a=i.createLinearGradient(0,0,e,t*.6);a.addColorStop(0,"#030614"),a.addColorStop(.55,"#08102a"),a.addColorStop(1,se(n.c,.36)),i.fillStyle=a,i.fillRect(0,0,e,t),si(i,e,t,{vertical:[.25,.5,.75],horizontal:[.55],dark:"rgba(0,0,0,0.22)",light:"rgba(255,255,255,0.05)"});let c=r?e*.2:e*.8,l=t*.48,h=t*.42,f=i.createLinearGradient(0,l-h,0,l+h);f.addColorStop(0,n.b),f.addColorStop(.45,n.a),f.addColorStop(1,se(n.c,.28)),i.save(),i.globalAlpha=.9,i.fillStyle=f,i.shadowColor=n.b,i.shadowBlur=40,i.beginPath(),i.arc(c,l,h,0,Math.PI*2),i.fill(),i.restore(),i.save(),i.strokeStyle=se("#ffffff",.35),i.lineWidth=3,i.beginPath(),i.arc(c,l,h*.97,Math.PI*1.08,Math.PI*1.5),i.stroke(),i.strokeStyle=se(n.d,.28),i.lineWidth=2,i.beginPath(),i.arc(c,l,h*.78,0,Math.PI*2),i.stroke(),i.restore(),i.save(),i.fillStyle="#050a1a";for(let p=0;p<7;p++){let g=l-h*.15+p*(h*.2);i.globalAlpha=.2+p*.09,i.fillRect(c-h*1.1,g,h*2.2,4+p*1.4)}i.restore(),i.save(),i.globalAlpha=.16,i.strokeStyle=n.a,i.lineWidth=1.2;for(let p=0;p<12;p++)i.beginPath(),i.moveTo(p*(e/11),t),i.lineTo(e*.5+(p-5.5)*34,t*.62),i.stroke();for(let p=0;p<4;p++){let g=t*.64+p*t*.045+p*p*t*.018;i.beginPath(),i.moveTo(0,g),i.lineTo(e,g),i.stroke()}i.restore();let u=r?e*.57:e*.045,d="left";i.save(),i.transform(1,0,-.1,1,0,0),me(i,o[0],u+22,t*.35,{size:t*.42,font:un,weight:800,fill:"#f6fcff",align:d,spacing:3,glow:n.a,glowBlur:22}),me(i,o[1],u+34,t*.68,{size:t*.42,font:un,weight:800,fill:n.b,align:d,spacing:3,glow:n.b,glowBlur:18}),i.restore(),i.fillStyle=se("#02050f",.72),i.fillRect(0,0,e,44),i.fillStyle=se(n.a,.16),i.fillRect(0,44,e,1.5),i.fillStyle="rgba(0,0,0,0.32)",i.fillRect(0,45.5,e,1.5),me(i,`NEON DISTRICT / BROADCAST ${String(s.int(10,99))}`,28,23,{size:16,fill:se("#e7f7ff",.82),spacing:2.4}),me(i,"\u6C38\u591C\u76F4\u64AD",e-28,23,{size:16,font:Ot,fill:n.a,align:"right",spacing:4}),Cu(i,0,t-24,e,24,n.a,"#050a16",22),$i(i,e,t,s,{sheen:.05,sheenBands:2,sheenSpan:.14,rain:.16,rainStreaks:18,rainDrops:18,scan:.028,dust:70,dustAlpha:.09,bevelInset:7,bevelRadius:12,screwXs:[.035,.965],screwYs:[.5],microText:"BROADCAST RELAY 08 // 24H",microY:23,microColor:"rgba(226,246,255,0.5)",tears:2,tearColors:[n.a,n.b]}),i.restore()}function N_(i,e,t,n,s){let o=[n.a,n.c,n.b,"#ffffff",n.d];i.fillStyle="#040713",i.fillRect(0,0,e,t),i.save(),i.translate(e/2,t/2),i.rotate(-Math.PI/4);let r=e*1.5,a=34;for(let c=-r;c<r;c+=a*2)i.fillStyle=s.pick(o),i.fillRect(c,-r,a,r*2);i.fillStyle="rgba(255,255,255,0.16)";for(let c=-r;c<r;c+=a*2)i.fillRect(c,-r,1.6,r*2);i.fillStyle="rgba(3,6,14,0.85)";for(let c=-r;c<r;c+=a*5)i.fillRect(c+a*3.4,-r,a*.7,r*2);i.restore(),si(i,e,t,{vertical:[.333,.667],horizontal:[.33,.67],dark:"rgba(2,5,11,0.24)",light:"rgba(255,255,255,0.07)"}),i.save(),i.fillStyle="#040814",ot(i,e*.09,t*.33,e*.82,t*.34,10),i.fill(),i.strokeStyle=n.a,i.lineWidth=4,i.shadowColor=n.a,i.shadowBlur=18,ot(i,e*.09,t*.33,e*.82,t*.34,10),i.stroke(),i.shadowBlur=0,i.strokeStyle=se("#ffffff",.2),i.lineWidth=1.6,ot(i,e*.09+11,t*.33+9,e*.82-22,t*.34-18,6),i.stroke(),i.restore();for(let[c,l]of[[e*.09+19,t*.33+18],[e*.91-19,t*.33+18],[e*.09+19,t*.67-18],[e*.91-19,t*.67-18]])St(i,c,l,2.6,"rgba(170,208,240,0.6)");kh(i,s.chance(.5)?"NEO//08":"24H",e*.5,t*.46,88,{color:"#ffffff",glow:n.a,blur:26}),me(i,"MEGA CITY MEDIA",e*.5,t*.59,{size:20,fill:n.b,align:"center",spacing:4}),me(i,"\u9713\u8679\u4E4B\u4E0B \xB7 \u7686\u53EF\u62B5\u8FBE",e*.5,t*.94,{size:20,font:Ot,fill:"#f1fbff",align:"center",spacing:6,glow:n.a,glowBlur:10}),me(i,"01",26,30,{size:16,fill:se("#ffffff",.7),spacing:2}),me(i,"S/08",e-26,30,{size:16,fill:se("#ffffff",.7),align:"right",spacing:2}),$i(i,e,t,s,{microText:"CH.08 / 24H \xB7 NO SIGNAL LOST",microY:15,microSize:9,tears:2,tearColors:[n.a,n.b],rainStreaks:16,rainDrops:16})}function U_(i,e,t,n,s){Wa(i,e,t,n,s,{grid:24}),si(i,e,t,{vertical:[.25,.5,.75],horizontal:[.5],dark:"rgba(0,0,0,0.22)",light:"rgba(255,255,255,0.05)"});let o=s.pick([n.a,n.b,n.d,"#73ffc8"]);i.save(),i.strokeStyle=se(o,.45),i.lineWidth=2;for(let d=0;d<12;d++){let p=s.range(20,e-20),g=s.range(20,t-20);i.beginPath(),i.moveTo(p,g);for(let m=0;m<s.int(2,4);m++)m%2===0?p+=s.range(-110,110):g+=s.range(-80,80),p=Math.max(12,Math.min(e-12,p)),g=Math.max(12,Math.min(t-12,g)),i.lineTo(p,g);i.stroke(),i.fillStyle=o,i.fillRect(p-3,g-3,6,6),i.strokeStyle=se(o,.38),i.lineWidth=1,i.beginPath(),i.arc(p,g,5.4,0,Math.PI*2),i.stroke(),i.strokeStyle=se(o,.45),i.lineWidth=2}i.restore();let r=s.pick(["08","24","99","01"]);i.save(),i.globalAlpha=.2,kh(i,r,e*.5,t*.4,280,{color:"#ffffff",glow:o,blur:32,weight:800}),i.restore(),me(i,"SECTOR / DATA",28,30,{size:17,fill:se("#e7f8ff",.8),spacing:2.4}),me(i,"LIVE",e-28,30,{size:16,fill:o,align:"right",spacing:3,glow:o,glowBlur:10}),me(i,r,28,t*.46,{size:190,weight:800,font:un,fill:"#f8fdff",spacing:2,glow:o,glowBlur:26}),me(i,"UPLINK 98.2%",e-28,64,{size:12,fill:se("#e4f8ff",.62),align:"right",spacing:1.6}),me(i,"NODES 08 / 24",e-28,86,{size:12,fill:se(o,.62),align:"right",spacing:1.6}),me(i,"LAT 31.20 \xB7 VIS 1.2KM",e-28,108,{size:12,fill:se("#cdefff",.46),align:"right",spacing:1.4});for(let d=0;d<12;d++){let p=s.range(4,20);i.fillStyle=d%3===0?n.b:o,i.globalAlpha=s.range(.3,.72),i.fillRect(e-146+d*10,164-p,6,p)}i.globalAlpha=1;let a=34,c=t-122;i.save(),i.fillStyle=se(o,.15),i.fillRect(a,c+80,22*16-7,1.2);for(let d=1;d<4;d++)i.fillRect(a,c+20+d*20,22*16-7,1);i.restore();for(let d=0;d<22;d++){let p=s.range(10,78);i.fillStyle=d%4===0?n.b:o,i.globalAlpha=s.range(.35,.95),i.fillRect(a+d*16,c+80-p,9,p)}i.globalAlpha=1;let l=e-132,h=t-138;i.fillStyle="#dff7ff",i.fillRect(l,h,92,92),i.fillStyle="#030711";for(let d=0;d<11;d++)for(let p=0;p<11;p++)s.chance(.46)&&i.fillRect(l+5+p*7.6,h+5+d*7.6,6.2,6.2);for(let[d,p]of[[l+5,h+5],[l+5+8*7.6,h+5],[l+5,h+5+8*7.6]])i.fillStyle="#030711",i.fillRect(d,p,22.8,22.8),i.fillStyle="#dff7ff",i.fillRect(d+4.2,p+4.2,14.4,14.4),i.fillStyle="#030711",i.fillRect(d+8.2,p+8.2,6.4,6.4);let f=(s()*.7+.15)*t|0,u=i.createLinearGradient(0,f-12,0,f+12);u.addColorStop(0,se(o,0)),u.addColorStop(.5,se(o,.35)),u.addColorStop(1,se(o,0)),i.fillStyle=u,i.fillRect(0,f-12,e,24),me(i,"RAIN 98% \xB7 VIS 1.2KM",28,t-52,{size:15,fill:se("#cdefff",.72),spacing:2}),me(i,"\u6DF1\u591C\u8FD0\u884C\u4E2D",28,t-28,{size:16,font:Ot,fill:o,spacing:4}),$i(i,e,t,s,{microText:"RAIN NET // NODE 08 \xB7 98.2%",microY:15,microSize:9,tears:2,tearColors:[o,n.b],rainStreaks:16,rainDrops:16}),bs(i,e,t,se(o,.6),14,20,2)}function Tu(i,e,t,n,s,o=!1){i.clearRect(0,0,e,t);let r=s.pick(Au),a=s.pick([n.a,n.b,n.d,n.c]),c=e/2;if(i.save(),o){let l=[...s.pick(Ru).slice(0,3)];i.strokeStyle=a,i.lineWidth=4,i.shadowColor=a,i.shadowBlur=24,ot(i,30,30,e-60,t-60,28),i.stroke(),i.shadowBlur=0,i.strokeStyle=se(a,.32),i.lineWidth=1.5,ot(i,39,39,e-78,t-78,21),i.stroke(),i.fillStyle=se(a,.24);for(let u=92;u<t-100;u+=38)i.fillRect(42,u,7,1.4),i.fillRect(e-49,u,7,1.4);me(i,"NODE 08",52,112,{size:9,fill:se("#ffffff",.42),spacing:1.6}),me(i,"LAT 31.20",52,126,{size:9,fill:se(a,.5),spacing:1.4}),me(i,"SYNC 88.4",e-52,112,{size:9,fill:se("#ffffff",.42),align:"right",spacing:1.6}),me(i,"LON 121.47",e-52,126,{size:9,fill:se(a,.5),align:"right",spacing:1.4});let h=(t-230)/l.length,f=Math.min(190,h*.82);l.forEach((u,d)=>{let p=150+h*(d+.5);i.save(),i.font=`900 ${f}px ${Ot}`,i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",i.shadowColor=a,i.shadowBlur=32,i.strokeStyle=a,i.lineWidth=7,i.strokeText(u,c,p),i.shadowBlur=0,i.strokeStyle=se("#ffffff",.86),i.lineWidth=2,i.strokeText(u,c,p),i.fillStyle=se(a,.28),i.fillText(u,c,p),i.restore()});for(let[u,d]of[[150+h*.5,3],[150+h*1.5,-3]]){i.save(),i.beginPath(),i.rect(20,u-7,e-40,14),i.clip(),i.translate(d,0),i.font=`900 ${f}px ${Ot}`,i.textAlign="center",i.textBaseline="middle",i.strokeStyle=se(a,.38),i.lineWidth=3.5;for(let[p,g]of[...l].entries())i.strokeText(g,c,150+h*(p+.5));i.restore()}me(i,"NIGHT SIGNAL",c,68,{size:18,fill:se("#ffffff",.86),align:"center",spacing:3.4,glow:a,glowBlur:12}),me(i,"24H",c,t-56,{size:26,fill:a,align:"center",spacing:8,glow:a,glowBlur:16}),me(i,"HOLO // SECTOR 08 \xB7 88.4",c,t-18,{size:10,fill:se(a,.55),align:"center",spacing:2.2}),bs(i,e,t,se(a,.5),16,16,1.8)}else i.strokeStyle=se(a,.92),i.lineWidth=8,i.shadowColor=a,i.shadowBlur=32,i.beginPath(),i.arc(c,t*.48,e*.33,0,Math.PI*2),i.stroke(),i.shadowBlur=12,i.lineWidth=3,i.beginPath(),i.arc(c,t*.48,e*.4,.3,Math.PI*1.25),i.stroke(),i.shadowBlur=0,i.save(),i.translate(2.5,.6),i.strokeStyle=se(a===n.a?n.b:n.a,.2),i.lineWidth=3,i.beginPath(),i.arc(c,t*.48,e*.33,0,Math.PI*2),i.stroke(),i.restore(),i.save(),i.strokeStyle=se(a,.3),i.lineWidth=2,i.setLineDash([3,13]),i.beginPath(),i.arc(c,t*.48,e*.445,0,Math.PI*2),i.stroke(),i.setLineDash([]),i.strokeStyle=se(a,.32),i.lineWidth=1.5,i.beginPath(),i.arc(c,t*.48,e*.27,0,Math.PI*2),i.stroke(),i.restore(),i.save(),i.font=`900 ${e*.45}px ${Ot}`,i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",i.shadowColor=a,i.shadowBlur=34,i.strokeStyle=a,i.lineWidth=8,i.strokeText(r,c,t*.49),i.shadowBlur=0,i.strokeStyle=se("#ffffff",.9),i.lineWidth=2,i.strokeText(r,c,t*.49),i.restore(),i.save(),i.beginPath(),i.rect(0,t*.49-8,e,16),i.clip(),i.translate(3,0),i.font=`900 ${e*.45}px ${Ot}`,i.textAlign="center",i.textBaseline="middle",i.strokeStyle=se(a,.36),i.lineWidth=3.5,i.strokeText(r,c,t*.49),i.restore(),me(i,"HOLO // 88.4 \xB7 SYNC",c,42,{size:11,fill:se("#ffffff",.48),align:"center",spacing:3,glow:a,glowBlur:8}),me(i,"NIGHT CITY",c,t-62,{size:24,fill:se("#ffffff",.9),align:"center",spacing:5,glow:a,glowBlur:12}),me(i,"\u9713\u8679\u957F\u660E",c,t-32,{size:16,font:Ot,fill:a,align:"center",spacing:7,glow:a,glowBlur:10}),me(i,"HOLO // SECTOR 08 \xB7 88.4",c,t-14,{size:10,fill:se(a,.55),align:"center",spacing:2.2}),bs(i,e,t,se(a,.5),16,16,1.8);Ms(i,e,t,s,{streaks:0,drops:12,alpha:.12,color:"#d8f4ff",edge:.2}),i.restore()}function H_(i,e,t,n,s,o,r){let a=i.createLinearGradient(0,0,e,t);a.addColorStop(0,o),a.addColorStop(.55,o),a.addColorStop(1,r),i.fillStyle=a,i.fillRect(0,0,e,t),i.save(),i.globalAlpha=.055,i.strokeStyle="#ffffff",i.lineWidth=1;for(let l=-t;l<e+t;l+=16)i.beginPath(),i.moveTo(l,0),i.lineTo(l+t,t),i.stroke();i.restore(),si(i,e,t,{vertical:[1/3,2/3],horizontal:[.5],dark:"rgba(3,7,18,0.14)",light:"rgba(255,255,255,0.14)"}),i.save(),i.globalAlpha=.22,i.fillStyle="#ffffff",i.beginPath(),i.moveTo(0,0),i.lineTo(e*.68,0),i.lineTo(0,t*.62),i.closePath(),i.fill(),i.restore(),i.fillStyle="rgba(3,7,18,0.94)",i.beginPath(),i.moveTo(e,0),i.lineTo(e,t*.16),i.lineTo(e*.84,0),i.closePath(),i.fill(),i.strokeStyle=se("#ffffff",.5),i.lineWidth=2,i.beginPath(),i.moveTo(e*.84,0),i.lineTo(e,t*.16),i.stroke();let c=s.pick(Au);i.save(),i.font=`900 ${e*.62}px ${Ot}`,i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",i.fillStyle="rgba(3,8,20,0.94)",i.shadowColor="rgba(255,255,255,0.35)",i.shadowBlur=12,i.fillText(c,e*.5,t*.48),i.shadowBlur=0,i.strokeStyle=se("#ffffff",.22),i.lineWidth=2,i.strokeText(c,e*.5,t*.48),i.restore(),me(i,`0${s.int(1,9)}`,20,26,{size:18,fill:se("#041022",.86),spacing:2}),me(i,"CITY",e-20,26,{size:16,fill:se("#041022",.82),align:"right",spacing:2.6}),me(i,"SECTOR 08",20,t-22,{size:16,fill:se("#f8fdff",.92),spacing:2.6}),me(i,"\u6C38\u591C",e-20,t-22,{size:18,font:Ot,fill:se("#ffffff",.95),align:"right",spacing:3}),me(i,"TILE 0824 / REV.B",e*.5,t-22,{size:9.5,fill:se("#f8fdff",.62),align:"center",spacing:1.8}),i.strokeStyle=se("#ffffff",.42),i.lineWidth=3,i.strokeRect(7,7,e-14,t-14),$i(i,e,t,s,{sheen:.05,rain:.13,rainStreaks:12,rainDrops:12,scan:.022,dust:42,bevelInset:13,bevelRadius:0,bevelLight:"rgba(255,255,255,0.45)",bevelDark:"rgba(3,7,18,0.4)",bevelWidth:2,microText:"SN 0824 / 08",microY:26,microSize:9,microColor:"rgba(4,16,34,0.72)",tears:1,tearColors:["#ffffff",o]})}function Lu(){let e=Wt(5511),t=Pn(512,512),n=t.getContext("2d"),s=n.createLinearGradient(0,0,512,512);s.addColorStop(0,"#0c1422"),s.addColorStop(.45,"#080f1b"),s.addColorStop(1,"#0d1525"),n.fillStyle=s,n.fillRect(0,0,512,512);for(let g=0;g<22;g++){let m=e.range(0,512),y=e.range(0,512),b=e.range(40,150),_=n.createRadialGradient(m,y,0,m,y,b),x=e.pick(["rgba(59,105,166,0.12)","rgba(2,6,12,0.28)","rgba(135,72,160,0.07)","rgba(70,140,170,0.08)"]);_.addColorStop(0,x),_.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=_,n.fillRect(m-b,y-b,b*2,b*2)}let o=4,r=512/o;n.strokeStyle="rgba(2,5,11,0.8)",n.lineWidth=5;for(let g=0;g<=o;g++){let m=g*r;n.beginPath(),n.moveTo(m,0),n.lineTo(m,512),n.stroke(),n.beginPath(),n.moveTo(0,m),n.lineTo(512,m),n.stroke()}n.strokeStyle="rgba(130,175,225,0.09)",n.lineWidth=1.2;for(let g=0;g<o;g++){let m=g*r+3.5;n.beginPath(),n.moveTo(m,0),n.lineTo(m,512),n.stroke(),n.beginPath(),n.moveTo(0,m),n.lineTo(512,m),n.stroke()}n.fillStyle="rgba(170,215,255,0.075)";for(let g=1;g<=o;g++){let m=g*r-3.4;n.fillRect(m,0,1.2,512),n.fillRect(0,m,512,1.2)}for(let g=0;g<30;g++){let m=e.chance(.5),y=e.int(0,o)*r,b=e.range(0,512);n.fillStyle=e.chance(.55)?"rgba(0,0,0,0.34)":"rgba(170,212,250,0.14)",m?n.fillRect(b,y+e.range(-3,3),e.range(2,8),e.range(1,2.2)):n.fillRect(y+e.range(-3,3),b,e.range(1,2.2),e.range(2,8))}n.save(),n.lineCap="round";for(let g=0;g<8;g++){let m=e.int(0,o-1),y=e.int(0,o-1),b=m*r+9,_=(m+1)*r-9,x=y*r+10,P=(y+1)*r-9,E=e.range(b,_),R=x,w=[[E,R]],z=e.int(3,5);for(let U=0;U<z;U++)E+=e.range(-24,24),R+=e.range(14,32),E=Math.max(b,Math.min(_,E)),R=Math.max(x,Math.min(P,R)),w.push([E,R]);let v=(U,B,C)=>{n.strokeStyle=B,n.lineWidth=C,n.beginPath(),w.forEach(([D,N],O)=>{O===0?n.moveTo(D+U,N+U):n.lineTo(D+U,N+U)}),n.stroke()};v(.8,"rgba(0,0,0,0.5)",1.5),v(-.6,"rgba(160,205,245,0.14)",.8);let[S,H]=w[Math.floor(w.length/2)];n.strokeStyle="rgba(0,0,0,0.32)",n.lineWidth=1,n.beginPath(),n.moveTo(S,H),n.lineTo(Math.max(b,Math.min(_,S+e.range(-18,18))),Math.max(x,Math.min(P,H+e.range(8,20)))),n.stroke()}n.restore(),n.save();let a=r*1+26,c=r*3+26;n.fillStyle="rgba(74,112,148,0.11)",ot(n,a-8,c-8,96,96,8),n.fill(),n.strokeStyle="rgba(160,205,245,0.12)",n.lineWidth=1.4,ot(n,a-8,c-8,96,96,8),n.stroke();for(let g=0;g<5;g++)for(let m=0;m<5;m++){let y=a+m*18,b=c+g*18;n.fillStyle="rgba(0,0,0,0.28)",n.beginPath(),n.arc(y+1.4,b+1.8,5.4,0,Math.PI*2),n.fill();let _=n.createRadialGradient(y-1.6,b-2,.5,y,b,5.6);_.addColorStop(0,"rgba(190,225,255,0.34)"),_.addColorStop(.5,"rgba(60,95,130,0.52)"),_.addColorStop(1,"rgba(8,14,24,0.45)"),n.fillStyle=_,n.beginPath(),n.arc(y,b,5,0,Math.PI*2),n.fill(),n.strokeStyle="rgba(190,228,255,0.18)",n.lineWidth=1,n.beginPath(),n.arc(y,b,5,Math.PI*1.05,Math.PI*1.65),n.stroke()}n.restore(),n.save();let l=398,h=178,f=64,u=34;n.fillStyle="rgba(0,0,0,0.28)",n.beginPath(),n.ellipse(l+f/2,h+u+5,f*.55,6,0,0,Math.PI*2),n.fill();let d=n.createLinearGradient(l,h,l,h+u);d.addColorStop(0,"#283c52"),d.addColorStop(1,"#0b1420"),n.fillStyle=d,ot(n,l,h,f,u,4),n.fill(),n.strokeStyle="rgba(160,205,245,0.36)",n.lineWidth=1.6,ot(n,l,h,f,u,4),n.stroke(),n.fillStyle="rgba(2,5,10,0.86)";for(let g=0;g<6;g++)n.fillRect(l+8+g*8.6,h+7,4.2,u-14);n.fillStyle="rgba(150,195,235,0.18)";for(let g=0;g<6;g++)n.fillRect(l+12.6+g*8.6,h+8,.9,u-16);n.fillStyle="rgba(110,160,205,0.2)",n.fillRect(l+5,h+u/2-.6,f-10,1.2),St(n,l+6,h+6,1.8,"rgba(170,208,240,0.6)"),St(n,l+f-6,h+6,1.8,"rgba(170,208,240,0.6)"),St(n,l+6,h+u-6,1.8,"rgba(170,208,240,0.6)"),St(n,l+f-6,h+u-6,1.8,"rgba(170,208,240,0.6)"),n.fillStyle="rgba(80,170,220,0.14)",n.fillRect(l+9,h+u-8,12,2),n.restore();for(let g=0;g<2600;g++){let m=e.range(0,512),y=e.range(0,512);n.fillStyle=e.chance(.5)?`rgba(190,225,255,${e.range(.02,.13)})`:`rgba(0,0,0,${e.range(.05,.22)})`,n.fillRect(m,y,e.range(1,2.4),e.range(1,2.4))}n.save(),n.globalCompositeOperation="screen";for(let g=0;g<18;g++){let m=e.range(0,512),y=e.range(0,512),b=n.createLinearGradient(m,y,m+e.range(-60,60),y+e.range(30,110)),_=e.pick(["rgba(52,195,255,0.1)","rgba(255,66,203,0.07)","rgba(130,113,255,0.08)"]);b.addColorStop(0,_),b.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=b,n.fillRect(m-40,y,e.range(25,80),e.range(40,140))}n.restore(),n.save(),n.globalCompositeOperation="screen";for(let g=0;g<6;g++){let m=e.int(0,o-1),y=e.int(0,o-1),b=e.range(26,52),_=e.range(15,28),x=m*r+e.range(b+10,r-b-10),P=y*r+e.range(_+10,r-_-10);n.save(),n.translate(x,P),n.scale(1,_/b);let E=n.createRadialGradient(-b*.24,-b*.2,2,0,0,b);E.addColorStop(0,"rgba(95,175,225,0.24)"),E.addColorStop(.55,"rgba(55,110,170,0.12)"),E.addColorStop(1,"rgba(55,110,170,0)"),n.fillStyle=E,n.beginPath(),n.arc(0,0,b,0,Math.PI*2),n.fill(),n.restore(),n.strokeStyle="rgba(180,230,255,0.2)",n.lineWidth=1.2,n.beginPath(),n.ellipse(x,P,b*.86,_*.86,0,Math.PI*1.05,Math.PI*1.66),n.stroke();let R=n.createLinearGradient(0,P-_,0,P+_);R.addColorStop(0,"rgba(0,0,0,0)"),R.addColorStop(.5,e.pick(["rgba(90,220,255,0.14)","rgba(255,90,205,0.1)","rgba(140,120,255,0.1)"])),R.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=R,n.fillRect(x-b*.4,P-_,b*.8,_*2)}for(let g=0;g<9;g++){let m=e.int(0,o-1),y=e.int(0,o-1),b=e.range(16,44),_=m*r+e.range(b+8,r-b-8),x=y*r+e.range(12,r-12);for(let P=0;P<3;P++)n.strokeStyle=`rgba(170,225,255,${.13-P*.035})`,n.lineWidth=1,n.beginPath(),n.ellipse(_,x,4+P*5.5,2+P*2.6,0,0,Math.PI*2),n.stroke()}n.restore();let p=In(t,{wrapS:fi,wrapT:fi});return p.anisotropy=Bh,p}function Du(i="square",e=1){let t=Wt(e*7919+13),n=ii[(e+3)%ii.length],s=512,o=512,r=!1;i==="vertical"||i==="verticalNeon"?(s=512,o=768):i==="wide"&&(s=1024,o=384);let a=Pn(s,o),c=a.getContext("2d");switch(i){case"target":Eu(c,s,o,n,t);break;case"diamond":L_(c,s,o,n,t);break;case"vertical":Su(c,s,o,n,t,0);break;case"verticalNeon":Su(c,s,o,n,t,1);break;case"wide":D_(c,s,o,n,t);break;case"stripes":N_(c,s,o,n,t);break;case"data":U_(c,s,o,n,t);break;case"glyph":Tu(c,s,o,n,t,!1),r=!0;break;case"glyphVertical":Tu(c,s,o,n,t,!0),r=!0;break;case"glyphTile":{let h=t.pick([["#2fe7ff","#2b7bff"],["#ff3fc8","#8a42ff"],["#ffc24a","#ff4a8e"],["#55ffc3","#1c7eff"],["#ff6a36","#d92fff"]]);H_(c,s,o,n,t,h[0],h[1]);break}default:Eu(c,s,o,n,t)}return{texture:In(a),aspect:s/o,additive:r,width:s,height:o}}function Nu(i=1){let e=Wt(i*1117+7),t=1024,n=512,s=ii[i%ii.length],o=Pn(t,n),r=o.getContext("2d"),a=xu[i%xu.length],c=bu[i%bu.length];r.fillStyle="#040812",r.fillRect(0,0,t,n),r.save();for(let k=20;k<t;k+=256)r.fillStyle="rgba(0,0,0,0.35)",r.fillRect(k,0,2,n),r.fillStyle="rgba(140,185,255,0.055)",r.fillRect(k+2,0,1,n);for(let k=0;k<30;k++){let re=e.range(0,t),X=e.range(0,n*.58),J=e.range(30,150),ce=r.createLinearGradient(0,X,0,X+J);ce.addColorStop(0,"rgba(2,5,10,0.3)"),ce.addColorStop(1,"rgba(2,5,10,0)"),r.fillStyle=ce,r.fillRect(re,X,e.range(1,3),J)}r.restore(),r.save();for(let[k,re,X,J]of[[17,s.a,132,232],[t-17,s.b,216,184]]){r.strokeStyle=se(re,.5),r.lineWidth=3,r.shadowColor=re,r.shadowBlur=14,r.beginPath(),r.moveTo(k,X),r.lineTo(k,X+J),r.stroke(),r.shadowBlur=0,r.fillStyle="rgba(3,7,14,0.7)";for(let ce=X+18;ce<X+J;ce+=42)r.fillRect(k-4,ce,8,3)}r.restore();let l=40,h=104,f=t-80,u=344,d=i%3===0;r.save(),r.beginPath(),r.rect(l,h,f,u),r.clip();let p=r.createLinearGradient(0,h,0,h+u);p.addColorStop(0,d?"#ffd08a":se(s.a,.92)),p.addColorStop(.32,d?"#ff9957":se(s.b,.55)),p.addColorStop(.7,d?"#552759":"#17305c"),p.addColorStop(1,"#090c1e"),r.fillStyle=p,r.fillRect(l,h,f,u);let g=r.createLinearGradient(0,h,0,h+u);g.addColorStop(0,"rgba(3,7,16,0.4)"),g.addColorStop(.2,"rgba(3,7,16,0)"),g.addColorStop(.78,"rgba(3,7,16,0)"),g.addColorStop(1,"rgba(2,5,12,0.56)"),r.fillStyle=g,r.fillRect(l,h,f,u),r.save(),r.strokeStyle="rgba(3,8,18,0.34)",r.lineWidth=2,r.beginPath(),r.moveTo(l,h+12),r.lineTo(l+f*.1,h+u*.23),r.lineTo(l+f*.1,h+u*.77),r.lineTo(l,h+u-10),r.stroke(),r.beginPath(),r.moveTo(l+f,h+12),r.lineTo(l+f*.9,h+u*.23),r.lineTo(l+f*.9,h+u*.77),r.lineTo(l+f,h+u-10),r.stroke(),r.strokeStyle="rgba(140,190,245,0.09)",r.lineWidth=1.4,r.strokeRect(l+f*.1,h+u*.23,f*.8,u*.54),r.restore();let m=4;for(let k=0;k<m;k++){let re=h+70+k*68,X=r.createLinearGradient(0,re,0,re+7);X.addColorStop(0,"rgba(2,6,16,0.42)"),X.addColorStop(.55,"rgba(2,6,16,0.64)"),X.addColorStop(1,"rgba(1,4,11,0.8)"),r.fillStyle=X,r.fillRect(l,re,f,7),r.fillStyle=se(s.a,.14),r.fillRect(l,re,f,1);for(let J=l+14;J<l+f-20;J+=e.range(18,38)){let ce=e.range(8,20),Q=e.range(18,50),le=e.pick([s.a,s.b,"#ffffff",s.d,s.c]);e.chance(.7)?(r.fillStyle=se(le,e.range(.5,1)),r.fillRect(J,re-Q,ce,Q),r.fillStyle="rgba(255,255,255,0.28)",r.fillRect(J+1,re-Q+1.5,Math.max(1,ce*.22),Q-3),r.fillStyle="rgba(4,9,18,0.42)",r.fillRect(J+1.5,re-Q*e.range(.55,.7),ce-3,Math.max(2,Q*.12))):(r.fillStyle="rgba(4,9,18,0.7)",r.fillRect(J,re-Q*.45,ce,Q*.45)),e.chance(.38)&&(r.fillStyle="rgba(240,250,255,0.82)",r.fillRect(J,re+1.2,e.range(7,11),4.4),r.fillStyle="rgba(5,11,22,0.72)",r.fillRect(J+1.2,re+2.6,e.range(3,6),1.2))}for(let J=0;J<5;J++){let ce=l+(J+.1)*(f/5);r.fillStyle="rgba(3,7,16,0.65)",r.fillRect(ce,re,4,12),r.fillStyle="rgba(160,210,255,0.13)",r.fillRect(ce,re,1,12)}}for(let k=0;k<5;k++){let re=l+(k+.5)*(f/5);r.fillStyle="rgba(3,7,16,0.42)",r.fillRect(re-3,h,6,u),r.fillStyle="rgba(160,210,255,0.1)",r.fillRect(re+3,h,1,u)}for(let k=0;k<4;k++){let re=l+f*((k+.5)/4)+e.range(-26,26),X=e.range(16,44),J=h+X;r.strokeStyle="rgba(2,5,11,0.6)",r.lineWidth=1.4,r.beginPath(),r.moveTo(re,h),r.lineTo(re,J),r.stroke(),r.fillStyle="rgba(4,8,16,0.8)",r.beginPath(),r.moveTo(re-16,J+10),r.lineTo(re-5,J),r.lineTo(re+5,J),r.lineTo(re+16,J+10),r.closePath(),r.fill(),r.fillStyle=d?"rgba(255,236,190,0.9)":se(s.a,.9),r.beginPath(),r.arc(re,J+13,3.4,0,Math.PI*2),r.fill();let ce=r.createRadialGradient(re,J+16,2,re,J+16,76);ce.addColorStop(0,d?"rgba(255,210,140,0.32)":se(s.a,.26)),ce.addColorStop(.5,d?"rgba(255,160,80,0.11)":se(s.b,.1)),ce.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=ce,r.fillRect(re-80,J,160,170)}r.save(),r.shadowColor=s.a,r.shadowBlur=16,r.fillStyle=se(s.a,.7),r.fillRect(l+8,h+24,4,u*.26),r.shadowColor=s.b,r.fillStyle=se(s.b,.65),r.fillRect(l+f-12,h+u*.55,4,u*.24),r.shadowBlur=12,r.fillRect(l+f*.38,h+16,f*.24,2),r.restore();for(let k=0;k<10;k++){let re=k/9,X=l+f*(.3+re*.36)+(k%2?-7:7),J=h+u-18-k%2*9-Math.sin(re*7)*5;r.save(),r.translate(X,J),r.rotate(.32+(k%2?.2:-.1)),r.globalAlpha=.26,r.fillStyle="rgba(2,6,12,0.9)",r.beginPath(),r.ellipse(0,0,8,3.4,0,0,Math.PI*2),r.fill(),r.beginPath(),r.ellipse(9,2.6,4.4,2.4,0,0,Math.PI*2),r.fill(),r.globalAlpha=.18,r.strokeStyle=se(s.a,.75),r.lineWidth=1,r.beginPath(),r.ellipse(-1,-1,7,2.6,0,Math.PI*1.05,Math.PI*1.9),r.stroke(),r.restore()}for(let k=0;k<2;k++){let re=l+e.range(.18,.82)*f,X=e.range(150,205),J=h+u-6-k*4,ce=J-X;r.fillStyle="rgba(2,5,12,0.74)",r.fillRect(re-11,J-X*.3,8,X*.3),r.fillRect(re+4,J-X*.3,8,X*.3),r.beginPath(),r.ellipse(re,ce+X*.52,24,X*.3,0,0,Math.PI*2),r.fill(),r.beginPath(),r.ellipse(re,ce+X*.25,27,13,0,0,Math.PI*2),r.fill(),r.fillRect(re+18,ce+X*.32,7,X*.34),r.beginPath(),r.arc(re,ce+X*.14,15,0,Math.PI*2),r.fill(),r.strokeStyle=se(s.a,.18),r.lineWidth=1.5,r.beginPath(),r.arc(re,ce+X*.14,15,Math.PI*1.1,Math.PI*1.6),r.stroke()}for(let k of[{x:l+56,y:h+78,w:76,h:106,title:"SALE",glyph:"\u6298",price:"\xA508"},{x:l+f-190,y:h+84,w:66,h:94,title:"NEW",glyph:"\u5149",price:"\xA512"}]){r.save(),r.fillStyle="rgba(2,5,11,0.45)",r.fillRect(k.x+4,k.y+5,k.w,k.h);let re=r.createLinearGradient(k.x,k.y,k.x+k.w,k.y+k.h);re.addColorStop(0,"#091728"),re.addColorStop(1,"#0e2038"),r.fillStyle=re,r.fillRect(k.x,k.y,k.w,k.h),r.strokeStyle=se(s.a,.7),r.lineWidth=2,r.strokeRect(k.x+.5,k.y+.5,k.w-1,k.h-1),me(r,k.title,k.x+k.w/2,k.y+16,{size:14,fill:s.a,align:"center",font:un,weight:700,spacing:2}),me(r,k.glyph,k.x+k.w/2,k.y+k.h*.5,{size:46,font:Ot,weight:700,fill:se("#ffffff",.82),align:"center",glow:s.b,glowBlur:8}),r.fillStyle=se(s.b,.75),r.fillRect(k.x+10,k.y+k.h-26,k.w-20,1.5),me(r,k.price,k.x+k.w/2,k.y+k.h-12,{size:14,fill:"#f2fcff",align:"center",spacing:2}),r.fillStyle="rgba(210,235,255,0.24)",r.fillRect(k.x+k.w*.2,k.y-4,k.w*.22,9),r.fillRect(k.x+k.w*.62,k.y-4,k.w*.22,9),r.restore()}r.save(),r.globalCompositeOperation="screen";for(let[k,re,X,J]of[[l+f*.52,f*.035,s.a,.14],[l+f*.705,f*.02,s.b,.1],[l+f*.9,f*.03,s.d,.08]]){let ce=r.createLinearGradient(k,h,k,h+u);ce.addColorStop(0,se(X,J)),ce.addColorStop(.55,se(X,J*.35)),ce.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=ce,r.fillRect(k,h,re,u)}r.restore(),r.save(),r.globalAlpha=.13,r.fillStyle="#ffffff",r.beginPath(),r.moveTo(l+f*.08,h),r.lineTo(l+f*.25,h),r.lineTo(l+f*.05,h+u),r.lineTo(l-40,h+u),r.closePath(),r.fill(),r.beginPath(),r.moveTo(l+f*.36,h),r.lineTo(l+f*.43,h),r.lineTo(l+f*.25,h+u),r.lineTo(l+f*.18,h+u),r.closePath(),r.fill(),r.restore(),r.save(),r.globalAlpha=.08,r.fillStyle="#ffffff",r.beginPath(),r.moveTo(l+f*.66,h),r.lineTo(l+f*.7,h),r.lineTo(l+f*.58,h+u),r.lineTo(l+f*.54,h+u),r.closePath(),r.fill(),r.restore(),r.save(),r.translate(l,h),Ms(r,f,u,e,{streaks:16,drops:36,alpha:.16,color:"#d6f2ff",edge:.12}),r.restore();for(let k of[l,l+f]){let re=r.createRadialGradient(k,h+u,0,k,h+u,f*.18);re.addColorStop(0,"rgba(2,5,12,0.34)"),re.addColorStop(1,"rgba(2,5,12,0)"),r.fillStyle=re,r.fillRect(l,h+u-u*.4,f,u*.4)}r.fillStyle="rgba(2,5,12,0.14)",r.fillRect(l,h+u-8,f,8),r.restore(),r.strokeStyle="#0c1426",r.lineWidth=16,r.strokeRect(l,h,f,u),r.strokeStyle=se(s.a,.55),r.lineWidth=2,r.strokeRect(l-7,h-7,f+14,u+14),r.save(),r.strokeStyle="rgba(190,225,255,0.22)",r.lineWidth=2,r.beginPath(),r.moveTo(l+f+8,h-8),r.lineTo(l-8,h-8),r.lineTo(l-8,h+u+8),r.stroke(),r.strokeStyle="rgba(0,0,0,0.45)",r.beginPath(),r.moveTo(l-8,h+u+8),r.lineTo(l+f+8,h+u+8),r.lineTo(l+f+8,h-8),r.stroke(),r.restore();for(let k of[l+34,l+f*.5,l+f-34])St(r,k,h-2,2.4,"rgba(170,208,240,0.55)");for(let k of[h+u*.33,h+u*.66])St(r,l-2,k,2.2,"rgba(170,208,240,0.5)"),St(r,l+f+2,k,2.2,"rgba(170,208,240,0.5)");let y=r.createLinearGradient(0,0,t,0);y.addColorStop(0,"#040813"),y.addColorStop(.55,"#08142c"),y.addColorStop(1,se(s.c,.35)),r.fillStyle=y,r.fillRect(0,0,t,92),si(r,t,92,{vertical:[.34,.67],dark:"rgba(0,0,0,0.24)",light:"rgba(255,255,255,0.05)"});let b=r.createLinearGradient(0,0,0,92);b.addColorStop(0,"rgba(255,255,255,0.06)"),b.addColorStop(.35,"rgba(255,255,255,0)"),b.addColorStop(1,"rgba(0,0,0,0.2)"),r.fillStyle=b,r.fillRect(0,0,t,92),me(r,a,38,47,{size:46,font:Ot,weight:700,fill:"#f4fcff",spacing:3,glow:s.a,glowBlur:16}),me(r,c,t-38,33,{size:23,font:un,weight:700,fill:s.a,align:"right",spacing:3.4}),me(r,"OPEN \xB7 24H",t-38,65,{size:16,fill:se("#f0fbff",.7),align:"right",spacing:2.6}),r.fillStyle=s.b,r.fillRect(0,90,t,3),r.fillStyle=se("#ffffff",.25),r.fillRect(0,90,t,1),r.fillStyle="rgba(0,0,0,0.35)",r.fillRect(0,93,t,1.5),me(r,"EST. 2088 \xB7 SECTOR 08 \xB7 NIGHT SHIFT",t*.5,14,{size:9.5,fill:"rgba(220,242,255,0.42)",align:"center",spacing:2});for(let[k,re]of[[20,16],[t-20,16],[20,76],[t-20,76]])St(r,k,re,3,"rgba(170,208,240,0.6)");r.save(),r.shadowColor=s.a,r.shadowBlur=10,r.fillStyle=s.a,r.beginPath(),r.arc(t-34,14,2.4,0,Math.PI*2),r.fill(),r.restore();let _=t*.61,x=116,P=h+34,E=u-34;r.save(),r.fillStyle="rgba(2,5,12,0.74)",r.fillRect(_,P,x,E),r.strokeStyle="#0b1322",r.lineWidth=7,r.strokeRect(_+3.5,P+3.5,x-7,E-7),r.strokeStyle=se("#a9e6ff",.55),r.lineWidth=2.5,r.strokeRect(_+5,P+5,x-10,E-10);let R=_+14,w=P+14,z=x-28,v=u*.35,S=r.createLinearGradient(R,w,R+z,w+v);S.addColorStop(0,se(s.a,.55)),S.addColorStop(.55,se(s.b,.26)),S.addColorStop(1,"rgba(5,10,22,0.62)"),r.fillStyle=S,r.fillRect(R,w,z,v),r.save(),r.beginPath(),r.rect(R,w,z,v),r.clip(),r.globalAlpha=.18,r.fillStyle="#ffffff",r.beginPath(),r.moveTo(R+z*.12,w),r.lineTo(R+z*.34,w),r.lineTo(R-z*.2,w+v),r.lineTo(R-z*.42,w+v),r.closePath(),r.fill(),r.beginPath(),r.moveTo(R+z*.62,w),r.lineTo(R+z*.7,w),r.lineTo(R+z*.28,w+v),r.lineTo(R+z*.2,w+v),r.closePath(),r.fill(),r.restore(),me(r,"OPEN",R+z*.5,w+v*.5,{size:15,font:un,weight:700,fill:"rgba(255,255,255,0.62)",align:"center",spacing:3,glow:s.a,glowBlur:8});let H=P+E-48,U=r.createLinearGradient(0,H,0,H+28);U.addColorStop(0,"#23374e"),U.addColorStop(.45,"#0d1929"),U.addColorStop(1,"#050b15"),r.fillStyle=U,r.fillRect(_+12,H,x-24,28),r.strokeStyle="rgba(180,220,255,0.25)",r.lineWidth=1.2,r.strokeRect(_+12,H,x-24,28),r.fillStyle="rgba(0,0,0,0.45)",r.fillRect(_+18,H+10,x-36,1.4),r.fillRect(_+18,H+18,x-36,1.4),St(r,_+18,H+5,1.8,"rgba(170,208,240,0.5)"),St(r,_+x-18,H+5,1.8,"rgba(170,208,240,0.5)"),r.fillStyle="rgba(0,0,0,0.4)",r.fillRect(_+14,P+E-10,x-28,1.5),r.fillStyle="rgba(2,5,11,0.55)",r.fillRect(_+x*.78-2.5,h+u*.54-2.5,10,29),r.fillStyle="#f5fcff",r.fillRect(_+x*.78,h+u*.54,5,24),r.fillStyle="rgba(160,220,255,0.8)",r.fillRect(_+x*.78,h+u*.54,1.5,24),me(r,"PUSH",_+20,P+E*.56,{size:10,fill:"rgba(200,235,255,0.55)",spacing:2}),me(r,"D-07",_+x-18,P+22,{size:9,fill:"rgba(200,235,255,0.45)",align:"right",spacing:1.6}),r.restore(),r.fillStyle="#040915",r.fillRect(0,h+u,t,n-h-u),r.fillStyle="rgba(120,170,230,0.05)",r.fillRect(0,h+u,t,1);for(let k=0;k<14;k++)r.fillStyle=`rgba(2,5,10,${e.range(.08,.24)})`,r.fillRect(e.range(0,t),h+u+2,e.range(1,2.4),e.range(18,55));let B=h+u,C=14,D=r.createLinearGradient(0,B,0,B+C);D.addColorStop(0,"#1b2c43"),D.addColorStop(.45,"#0c1626"),D.addColorStop(1,"#040a13"),r.fillStyle=D,r.fillRect(l-8,B,f+16,C),r.fillStyle="rgba(170,215,255,0.25)",r.fillRect(l-8,B,f+16,1.4),r.fillStyle="rgba(0,0,0,0.5)",r.fillRect(l-8,B+C,f+16,3),r.fillStyle="rgba(0,0,0,0.35)",r.fillRect(l-8,B+7,f+16,1);for(let k=l+24;k<l+f;k+=96)St(r,k,B+5.2,1.6,"rgba(170,208,240,0.5)");r.save();let N=_-12,O=B+C+4,K=x+24,F=38;r.fillStyle="rgba(2,6,12,0.55)",ot(r,N,O,K,F,5),r.fill(),r.strokeStyle=se(s.a,.18),r.lineWidth=1.4,ot(r,N,O,K,F,5),r.stroke(),r.fillStyle="rgba(130,180,235,0.09)";for(let k=N+8;k<N+K-6;k+=8)r.fillRect(k,O+4,2,F-8);r.restore(),r.save(),r.globalCompositeOperation="screen";let fe=r.createRadialGradient(N-40,O+18,2,N-40,O+18,58);return fe.addColorStop(0,se(s.a,.14)),fe.addColorStop(.6,se(s.b,.06)),fe.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=fe,r.beginPath(),r.ellipse(N-40,O+18,58,16,0,0,Math.PI*2),r.fill(),r.restore(),me(r,`NO.${String(i).padStart(2,"0")} \u2014 SECTOR 08`,38,n-28,{size:14,fill:se("#d4f2ff",.46),spacing:2.4}),me(r,"\u96E8\u591C\u7167\u5E38\u8425\u4E1A",t-38,n-28,{size:15,font:Ot,fill:se(s.a,.8),align:"right",spacing:4}),me(r,"EST. 2088 \xB7 OPEN ALL NIGHT \xB7 UNIT 08",38,n-12,{size:9.5,fill:se("#d4f2ff",.3),spacing:2}),me(r,"NIGHT DISTRICT / 24H",t-38,n-12,{size:9.5,fill:se("#d4f2ff",.3),align:"right",spacing:2}),{texture:In(o),name:a}}function Gh(i="rear"){let n=Pn(512,512),s=n.getContext("2d"),o=Wt(i==="rear"?81:47),r=s.createLinearGradient(0,0,512,512);r.addColorStop(0,"#07182c"),r.addColorStop(.58,"#0b2541"),r.addColorStop(1,"#07111f"),s.fillStyle=r,s.fillRect(0,0,512,512),s.save();for(let a=0;a<512;a+=18)s.fillStyle="rgba(0,0,0,0.12)",s.fillRect(a,0,2,512),s.fillStyle="rgba(160,210,255,0.06)",s.fillRect(a+2,0,1.2,512),s.fillStyle="rgba(255,255,255,0.025)",s.fillRect(a+8,0,4,512);s.restore(),si(s,512,512,{vertical:[.25,.5,.75],horizontal:[.24,.9],dark:"rgba(0,0,0,0.2)",light:"rgba(255,255,255,0.05)"});for(let a=0;a<16;a++)s.fillStyle=`rgba(255,255,255,${o.range(.015,.06)})`,s.fillRect(o.range(0,512),o.range(0,512),o.range(20,120),o.range(1,3));if(s.strokeStyle="rgba(4,10,20,0.95)",s.lineWidth=22,s.strokeRect(0,0,512,512),s.strokeStyle="rgba(120,215,255,0.36)",s.lineWidth=3,s.strokeRect(14,14,484,484),s.strokeStyle="rgba(190,230,255,0.22)",s.lineWidth=2,s.beginPath(),s.moveTo(15,497),s.lineTo(15,15),s.lineTo(497,15),s.stroke(),s.strokeStyle="rgba(0,0,0,0.42)",s.beginPath(),s.moveTo(497,15),s.lineTo(497,497),s.lineTo(15,497),s.stroke(),i==="rear"){s.fillStyle="#061725",s.fillRect(28,28,456,94),s.fillStyle="rgba(170,225,255,0.18)",s.fillRect(28,28,456,2),s.strokeStyle="rgba(120,215,255,0.22)",s.lineWidth=1.5,s.strokeRect(28.5,28.5,455,93),me(s,"\u9713\u8679\u901F\u8FD0",48,75,{size:56,weight:700,font:Ot,fill:"#f4fcff",spacing:3,glow:"#2fe7ff",glowBlur:10}),me(s,"N//01",466,68,{size:36,weight:700,font:un,fill:"#35e9ff",align:"right",spacing:2}),me(s,"NEON EXPRESS",466,102,{size:16,font:Zi,fill:"#d9f6ff",align:"right",spacing:2.4}),s.save(),s.fillStyle="#15c8df",s.beginPath(),s.moveTo(28,300),s.lineTo(210,300),s.lineTo(150,440),s.lineTo(28,440),s.closePath(),s.fill(),s.save(),s.clip(),s.globalAlpha=.18,s.fillStyle="#02101c",s.beginPath(),s.moveTo(64,300),s.lineTo(110,300),s.lineTo(50,440),s.lineTo(4,440),s.closePath(),s.fill(),s.globalAlpha=.35,s.strokeStyle="#e8ffff",s.lineWidth=2,s.beginPath(),s.moveTo(30,302),s.lineTo(208,302),s.lineTo(149,438),s.stroke(),s.restore(),s.restore(),s.fillStyle="#ff3fc8",ot(s,238,168,228,112,8),s.fill(),s.fillStyle="rgba(255,255,255,0.22)",s.fillRect(243,171,218,2.4),s.strokeStyle="rgba(24,6,32,0.42)",s.lineWidth=2,ot(s,246,176,212,96,5),s.stroke();for(let[m,y]of[[251,181],[453,181],[251,267],[453,267]])St(s,m,y,2.2,"rgba(255,255,255,0.55)");me(s,"\u96E8\u591C\u4E13\u9001",352,205,{size:36,weight:700,font:Ot,fill:"#12051a",align:"center",spacing:3}),me(s,"RAIN OR SHINE",352,250,{size:18,weight:700,font:Zi,fill:"#12051a",align:"center",spacing:2.4}),s.fillStyle="#030a14",s.fillRect(238,296,228,70),s.fillStyle="rgba(120,215,255,0.2)",s.fillRect(238,296,228,1.6),s.strokeStyle="rgba(120,215,255,0.25)",s.lineWidth=1.4,s.strokeRect(238.5,296.5,227,69),me(s,"24H / SECTOR 08",256,331,{size:20,fill:"#eaf9ff",spacing:2}),me(s,"TRACK 88-0824-01 \xB7 NODE 08",256,354,{size:10,fill:"rgba(200,235,255,0.45)",spacing:1.4}),s.fillStyle="#effbff",s.fillRect(238,384,228,56),s.fillStyle="#06101e",s.fillRect(248,388,190,2),s.fillRect(248,434,190,2);let a=248;for(;a<454;){let m=o.range(2,6);s.fillRect(a,392,m,40),a+=m+o.range(2,5)}me(s,"NR 0824 \xB7 08 \xB7 24 \xB7 01",352,451,{size:9,fill:"rgba(214,245,255,0.42)",align:"center",spacing:1.6}),s.save();let c=40,l=154,h=126,f=82;s.fillStyle="rgba(2,6,12,0.34)",s.fillRect(c+3,l+4,h,f);let u=s.createLinearGradient(c,l,c+h,l+f);u.addColorStop(0,"#e9f7ff"),u.addColorStop(1,"#b6d9ea"),s.fillStyle=u,s.fillRect(c,l,h,f),s.strokeStyle="rgba(6,16,30,0.5)",s.lineWidth=1.4,s.strokeRect(c+.5,l+.5,h-1,f-1),s.fillStyle="#06101e",s.fillRect(c+7,l+7,h-14,2.4),me(s,"NEON EXPRESS",c+7,l+21,{size:11,weight:700,fill:"#06101e",spacing:1.5}),me(s,"SECTOR 08 / RAIN",c+7,l+36,{size:8.5,fill:"rgba(6,16,30,0.78)",spacing:1.1}),me(s,"AWB 0824-08-01",c+7,l+50,{size:8.5,fill:"rgba(6,16,30,0.78)",spacing:1.1});for(let m=0;m<9;m++)for(let y=0;y<9;y++)o.chance(.48)&&s.fillRect(c+h-34+y*2.6,l+15+m*2.6,2.2,2.2);s.fillStyle="#06101e";let d=c+7;for(;d<c+h-54;){let m=o.range(1,2.8);s.fillRect(d,l+62,m,12),d+=m+o.range(1.4,3.2)}me(s,"24H",c+h-26,l+70,{size:11,weight:700,font:un,fill:"#06101e",align:"right",spacing:1.4}),s.fillStyle="rgba(210,235,255,0.32)",s.fillRect(c+h-40,l+9,12,4),s.restore(),s.save();let p=s.createLinearGradient(0,130,0,148);p.addColorStop(0,"rgba(226,238,222,0.2)"),p.addColorStop(.5,"rgba(255,255,255,0.32)"),p.addColorStop(1,"rgba(226,238,222,0.16)"),s.fillStyle=p,s.beginPath(),s.moveTo(30,131),s.lineTo(230,132),s.lineTo(228,147),s.lineTo(28,146),s.closePath(),s.fill(),s.strokeStyle="rgba(255,255,255,0.22)",s.lineWidth=1,s.beginPath(),s.moveTo(48,133),s.lineTo(52,146),s.moveTo(146,133),s.lineTo(150,146),s.stroke(),s.restore(),s.save();let g=s.createLinearGradient(238,0,466,0);g.addColorStop(0,"rgba(180,235,255,0.5)"),g.addColorStop(.33,"rgba(235,250,255,0.2)"),g.addColorStop(.66,"rgba(180,235,255,0.5)"),g.addColorStop(1,"rgba(235,250,255,0.2)"),s.fillStyle=g,s.fillRect(238,457,228,8),s.fillStyle="rgba(3,10,18,0.55)";for(let m=0;m<12;m++)s.beginPath(),s.moveTo(238+m*20,465),s.lineTo(248+m*20,457),s.lineTo(252+m*20,457),s.lineTo(242+m*20,465),s.closePath(),s.fill();s.restore(),me(s,"SCAN \xB7 DELIVER \xB7 DISAPPEAR",256,474,{size:13,fill:"rgba(214,245,255,0.56)",spacing:1.8})}else{s.fillStyle="#ff3fc8",s.fillRect(28,28,30,456),s.fillStyle="#2fe7ff",s.fillRect(454,28,30,456),s.fillStyle="rgba(255,255,255,0.28)",s.fillRect(28,28,30,2),s.fillRect(454,28,30,2),s.fillStyle="rgba(0,0,0,0.22)",s.fillRect(55,28,3,456),s.fillRect(481,28,3,456),me(s,"AWB 0824-08-01 \xB7 NIGHT RUN",108,50,{size:10,fill:"rgba(214,245,255,0.45)",spacing:1.6}),me(s,"N//01",426,50,{size:10,fill:"rgba(214,245,255,0.35)",align:"right",spacing:1.6}),me(s,"N//",108,172,{size:148,weight:800,font:un,fill:"#f5fcff",spacing:4,glow:"#2fe7ff",glowBlur:18}),me(s,"01",108,318,{size:148,weight:800,font:un,fill:"#35e9ff",spacing:4,glow:"#ff3fc8",glowBlur:16}),me(s,"NEON EXPRESS",108,414,{size:30,font:Zi,fill:"#e8f9ff",spacing:3}),me(s,"KEEP THE CITY MOVING",108,456,{size:17,font:Zi,fill:"rgba(215,244,255,0.6)",spacing:2}),Cu(s,108,72,300,28,"#ffd35a","#06101d",16),s.save();let a=s.createLinearGradient(108,0,420,0);a.addColorStop(0,"rgba(180,235,255,0.5)"),a.addColorStop(.33,"rgba(235,250,255,0.24)"),a.addColorStop(.66,"rgba(180,235,255,0.5)"),a.addColorStop(1,"rgba(235,250,255,0.24)"),s.fillStyle=a,s.fillRect(108,472,312,8),s.fillStyle="rgba(3,10,18,0.55)";for(let l=0;l<16;l++)s.beginPath(),s.moveTo(108+l*20,480),s.lineTo(118+l*20,472),s.lineTo(122+l*20,472),s.lineTo(112+l*20,480),s.closePath(),s.fill();s.restore(),me(s,"AWB 0824-08-01 \xB7 24H \xB7 SECTOR 08",108,488,{size:9,fill:"rgba(214,245,255,0.4)",spacing:1.4}),s.save();let c=s.createLinearGradient(392,0,414,0);c.addColorStop(0,"rgba(226,238,222,0.14)"),c.addColorStop(.5,"rgba(255,255,255,0.26)"),c.addColorStop(1,"rgba(226,238,222,0.12)"),s.fillStyle=c,s.beginPath(),s.moveTo(394,148),s.lineTo(412,150),s.lineTo(410,356),s.lineTo(392,354),s.closePath(),s.fill(),s.strokeStyle="rgba(255,255,255,0.18)",s.lineWidth=1,s.beginPath(),s.moveTo(398,152),s.lineTo(399,354),s.moveTo(406,154),s.lineTo(405,354),s.stroke(),s.restore()}s.save();for(let[a,c,l,h]of[[15,15,1,1],[497,15,-1,1],[15,497,1,-1],[497,497,-1,-1]]){let f=s.createLinearGradient(a,c,a+l*44,c+h*44);f.addColorStop(0,"rgba(170,220,255,0.32)"),f.addColorStop(.5,"rgba(80,120,160,0.18)"),f.addColorStop(1,"rgba(20,40,64,0.46)"),s.strokeStyle=f,s.lineWidth=7,s.lineCap="square",s.beginPath(),s.moveTo(a+l*42,c),s.lineTo(a,c),s.lineTo(a,c+h*42),s.stroke(),s.strokeStyle="rgba(210,240,255,0.25)",s.lineWidth=1.4,s.beginPath(),s.moveTo(a+l*38,c+h*3.2),s.lineTo(a+l*3.2,c+h*3.2),s.lineTo(a+l*3.2,c+h*38),s.stroke(),St(s,a+l*24,c+h*9,2,"rgba(170,208,240,0.5)"),St(s,a+l*9,c+h*24,2,"rgba(170,208,240,0.5)")}s.restore();for(let[a,c]of[[24,24],[488,24],[24,488],[488,488]])s.fillStyle="#0a1422",s.beginPath(),s.arc(a,c,9,0,Math.PI*2),s.fill(),s.fillStyle="rgba(160,220,255,0.35)",s.beginPath(),s.arc(a-2,c-2,3,0,Math.PI*2),s.fill();for(let[a,c]of[[512/2,14],[512/2,498],[14,512/2],[498,512/2]])St(s,a,c,2.2,"rgba(170,208,240,0.5)");s.save();for(let a=0;a<26;a++){s.strokeStyle=o.chance(.55)?`rgba(210,235,255,${o.range(.035,.1)})`:`rgba(0,0,0,${o.range(.08,.22)})`,s.lineWidth=o.range(.6,1.5);let c=o.range(18,494),l=o.range(18,494);s.beginPath(),s.moveTo(c,l),s.lineTo(c+o.range(-28,28),l+o.range(-3,3)),s.stroke()}return s.restore(),Ms(s,512,512,o,{streaks:12,drops:14,alpha:.11,color:"#cdeeff",edge:.25}),eo(s,512,512,o,{count:40,alpha:.08}),In(n)}function Uu(){let t=Pn(384,192),n=t.getContext("2d"),s=Wt(8204);n.fillStyle="#0a1324",n.fillRect(0,0,384,192),n.save();for(let o=0;o<46;o++)n.fillStyle=`rgba(180,220,255,${s.range(.012,.045)})`,n.fillRect(s.range(0,384),s.range(0,192),s.range(14,80),s.range(.6,1.6));for(let o=0;o<9;o++){let r=s.range(18,366),a=s.range(20,192*.7),c=s.range(14,52),l=n.createLinearGradient(0,a,0,a+c);l.addColorStop(0,"rgba(2,5,10,0.28)"),l.addColorStop(1,"rgba(2,5,10,0)"),n.fillStyle=l,n.fillRect(r,a,s.range(1,2.4),c)}n.restore(),n.strokeStyle="rgba(140,205,255,0.2)",n.lineWidth=1.5,ot(n,20,20,344,152,6),n.stroke(),n.fillStyle="rgba(110,200,255,0.05)",n.fillRect(22,78,340,1.2),n.fillRect(22,154,340,1.2),n.strokeStyle="#e8f7ff",n.lineWidth=8,n.strokeRect(9,9,366,174),n.save(),n.strokeStyle="rgba(255,255,255,0.35)",n.lineWidth=1.6,n.beginPath(),n.moveTo(13,179),n.lineTo(13,13),n.lineTo(371,13),n.stroke(),n.strokeStyle="rgba(0,0,0,0.35)",n.beginPath(),n.moveTo(371,13),n.lineTo(371,179),n.lineTo(13,179),n.stroke(),n.restore(),me(n,"\u65B0\u6E2F \xB7 2088",384/2,36,{size:26,font:Ot,weight:700,fill:"#effbff",align:"center",spacing:4}),me(n,"NR\xB70824",384/2,116,{size:96,font:un,weight:800,fill:"#f7fdff",align:"center",spacing:1}),me(n,"NEO RAIN DELIVERY",384/2,168,{size:18,font:Zi,fill:"#6cecff",align:"center",spacing:2.8});for(let[o,r]of[[26,26],[358,26],[26,166],[358,166]])St(n,o,r,3.2,"rgba(190,225,255,0.6)");me(n,"SECTOR 08",40,32,{size:8,fill:"rgba(190,230,255,0.45)",spacing:1.2}),me(n,"NEO RAIN",344,32,{size:8,fill:"rgba(190,230,255,0.45)",align:"right",spacing:1.2}),Fh(n,384,192,{alpha:.055,bands:2,start:.08,gap:.46,span:.13,lean:.16}),Ms(n,384,192,s,{streaks:8,drops:12,alpha:.12,color:"#d6f2ff",edge:.2}),eo(n,384,192,s,{count:30,alpha:.08}),n.save();for(let o=0;o<12;o++){n.strokeStyle=`rgba(200,230,255,${s.range(.05,.14)})`,n.lineWidth=.8;let r=s.range(20,364),a=s.range(20,172);n.beginPath(),n.moveTo(r,a),n.lineTo(r+s.range(-24,24),a+s.range(-2,2)),n.stroke()}return n.restore(),In(t)}function Hu(i=1){let n=Wt(i*733+17),s=ii[i%ii.length],o=Pn(256,448),r=o.getContext("2d");r.fillStyle="#040a14",r.fillRect(0,0,256,448),r.save();for(let b=0;b<38;b++)r.fillStyle=`rgba(180,220,255,${n.range(.012,.045)})`,r.fillRect(n.range(0,256),n.range(0,448),n.range(8,42),n.range(.6,1.6));r.restore(),r.strokeStyle="rgba(150,220,255,0.35)",r.lineWidth=6,r.strokeRect(3,3,250,442);let a=r.createLinearGradient(0,0,256,0);a.addColorStop(0,s.c),a.addColorStop(.5,s.a),a.addColorStop(1,s.b),r.fillStyle=a,r.fillRect(14,14,228,58),r.fillStyle="rgba(255,255,255,0.22)",r.fillRect(14,14,228,2.4),r.fillStyle="rgba(3,10,20,0.28)",r.fillRect(14,68,228,4),r.strokeStyle="rgba(4,14,26,0.45)",r.lineWidth=1.6,r.strokeRect(14,14,228,58),r.save(),r.shadowColor=s.a,r.shadowBlur=12,r.fillStyle="rgba(255,255,255,0.5)",r.fillRect(18,22,1.8,42),r.fillRect(236,22,1.8,42),r.restore(),me(r,"COLD DRINKS",256/2,44,{size:25,weight:700,font:un,fill:s.ink,align:"center",spacing:2.4}),me(r,"AQUA\xB788 / CHILLED",256/2,23,{size:7.5,fill:se("#03101c",.7),align:"center",spacing:1.8}),St(r,22,22,1.8,"rgba(255,255,255,0.45)"),St(r,234,22,1.8,"rgba(255,255,255,0.45)"),St(r,22,64,1.8,"rgba(255,255,255,0.4)"),St(r,234,64,1.8,"rgba(255,255,255,0.4)"),r.save();for(let b of[26,180])for(let _=0;_<3;_++)r.fillStyle="rgba(2,6,12,0.58)",r.fillRect(b,75+_*4,50,2),r.fillStyle="rgba(160,210,250,0.16)",r.fillRect(b,77+_*4,50,.8);r.restore();let c=18,l=86,h=220,f=270,u=r.createLinearGradient(0,l,0,l+f);u.addColorStop(0,"#d9f8ff"),u.addColorStop(.5,"#7ccfee"),u.addColorStop(1,"#163a6a"),r.fillStyle=u,r.fillRect(c,l,h,f);for(let b=0;b<4;b++){let _=l+8+b*(f/4),x=f/4-10;r.fillStyle="rgba(3,8,18,0.55)",r.fillRect(c,_+x,h,5);for(let P=c+6;P<c+h-14;P+=n.range(18,26)){let E=n.range(11,17),R=n.range(x*.42,x*.92),w=_+x-R;r.fillStyle=n.pick([s.a,s.b,s.c,"#ffffff","#ffcc54","#ff555f","#57ffc0"]),ot(r,P,w,E,R,3),r.fill(),r.fillStyle="rgba(255,255,255,0.72)",r.fillRect(P+2,w+R*.2,E-4,Math.max(2,R*.12)),r.fillStyle="rgba(4,10,20,0.44)",r.fillRect(P+2,w+R*.58,E-4,R*.16),r.fillStyle="rgba(255,255,255,0.24)",r.fillRect(P+2,w+1.5,E-4,1.2)}r.fillStyle="rgba(170,220,255,0.18)",r.fillRect(c,_+x,h,1);for(let P=c+10;P<c+h-18;P+=n.range(34,58))r.fillStyle="rgba(244,251,255,0.8)",r.fillRect(P,_+x+1.2,10,4),r.fillStyle="rgba(5,11,22,0.7)",r.fillRect(P+1.5,_+x+2.6,5.4,1);for(let P=1;P<4;P++){let E=c+P*(h/4);r.fillStyle="rgba(3,8,18,0.32)",r.fillRect(E,_,1.5,x+5),r.fillStyle="rgba(170,220,255,0.09)",r.fillRect(E+1.5,_,.8,x+5)}}r.save(),r.beginPath(),r.rect(c,l,h,f),r.clip();for(let b=0;b<34;b++){let _=n.range(c+6,c+h-6),x=n.range(l+6,l+f-10),P=n.range(1,2.7),E=r.createRadialGradient(_-P*.3,x-P*.35,0,_,x,P);if(E.addColorStop(0,"rgba(255,255,255,0.55)"),E.addColorStop(.45,"rgba(190,235,255,0.24)"),E.addColorStop(1,"rgba(190,235,255,0)"),r.fillStyle=E,r.beginPath(),r.arc(_,x,P,0,Math.PI*2),r.fill(),n.chance(.24)){let R=r.createLinearGradient(_,x,_,x+P*7);R.addColorStop(0,"rgba(210,245,255,0.22)"),R.addColorStop(1,"rgba(210,245,255,0)"),r.fillStyle=R,r.fillRect(_-.6,x,1.2,P*7)}}r.restore(),r.save(),r.globalAlpha=.26,r.fillStyle="#ffffff",r.beginPath(),r.moveTo(c+10,l),r.lineTo(c+50,l),r.lineTo(c+10,l+f),r.lineTo(c-16,l+f),r.closePath(),r.fill(),r.beginPath(),r.moveTo(c+80,l),r.lineTo(c+94,l),r.lineTo(c+54,l+f),r.lineTo(c+40,l+f),r.closePath(),r.fill(),r.restore(),r.strokeStyle="#091423",r.lineWidth=8,r.strokeRect(c,l,h,f),r.save(),r.globalCompositeOperation="screen",r.fillStyle="rgba(255,255,255,0.16)",r.fillRect(c+h*.72,l+6,2.4,f-12),r.fillStyle="rgba(255,255,255,0.08)",r.fillRect(c+h*.18,l+6,1.2,f-12),r.restore(),r.strokeStyle="rgba(170,220,255,0.22)",r.lineWidth=1.4,r.strokeRect(c+5,l+5,h-10,f-10),r.fillStyle="rgba(210,245,255,0.16)",r.fillRect(c+6,l+f-6,h-12,1);let d=18,p=368,g=220,m=58,y=r.createLinearGradient(0,p,0,p+m);y.addColorStop(0,"#0a1627"),y.addColorStop(.5,"#07111f"),y.addColorStop(1,"#030912"),r.fillStyle=y,r.fillRect(d,p,g,m),r.strokeStyle="rgba(150,220,255,0.18)",r.lineWidth=1.4,r.strokeRect(d+.5,p+.5,g-1,m-1),r.fillStyle=se(s.a,.5),r.fillRect(d+2,p+2,g-4,1.4),r.fillStyle=s.a,ot(r,30,380,48,30,4),r.fill(),r.fillStyle="rgba(255,255,255,0.2)",ot(r,32,382,44,4,2),r.fill(),r.fillStyle="rgba(3,10,20,0.35)",r.fillRect(34,390,40,1),r.fillRect(34,394,28,1),r.fillStyle="rgba(255,255,255,0.55)";for(let b=0;b<3;b++)r.fillRect(36+b*10,399,6,4);r.strokeStyle="rgba(255,255,255,0.3)",r.lineWidth=1,ot(r,30.5,380.5,47,29,4),r.stroke(),r.fillStyle=s.b,ot(r,88,380,26,30,4),r.fill(),r.fillStyle="rgba(2,6,12,0.8)",r.fillRect(97,384,8,22),r.fillStyle="rgba(255,255,255,0.25)",r.fillRect(98,385,1.5,20),r.fillStyle="#02060d",ot(r,118,376,34,16,3),r.fill(),r.fillStyle="rgba(190,240,255,0.7)",r.fillRect(122,386,26,2),r.fillStyle="rgba(120,255,190,0.8)",r.beginPath(),r.arc(147,380,1.5,0,Math.PI*2),r.fill(),r.strokeStyle="rgba(160,220,255,0.32)",r.lineWidth=1,ot(r,118.5,376.5,33,15,3),r.stroke(),r.fillStyle="#02060d",r.fillRect(158,376,12,16),r.strokeStyle="rgba(160,220,255,0.3)",r.strokeRect(158.5,376.5,11,15),r.fillStyle="rgba(2,5,10,0.9)",r.fillRect(162.5,378.5,3,7),r.fillStyle="rgba(190,230,255,0.35)",r.fillRect(163.5,378.5,1,7);for(let b=0;b<4;b++){let _=121+b*13;r.fillStyle=b===0?s.a:b===3?s.b:"rgba(40,62,90,0.9)",ot(r,_,401,9,10,2),r.fill(),r.fillStyle="rgba(255,255,255,0.25)",r.fillRect(_+1,402,7,1.5),r.strokeStyle="rgba(160,210,255,0.25)",r.lineWidth=.8,ot(r,_+.4,401.4,8.2,9.2,2),r.stroke()}me(r,"CARD \xB7 COIN \xB7 SELECT",143,420,{size:6.4,fill:"rgba(200,235,255,0.55)",align:"center",spacing:1}),me(r,"24H",226,397,{size:28,weight:700,font:un,fill:"#f7fdff",align:"right",spacing:2}),St(r,23,373,1.7,"rgba(170,208,240,0.45)"),St(r,233,373,1.7,"rgba(170,208,240,0.45)"),me(r,"\u96E8\u591C\u8865\u7ED9\u7AD9",256/2,434,{size:14,font:Ot,fill:"rgba(218,246,255,0.65)",align:"center",spacing:3}),Pu(r,7,7,242,434,7,{light:"rgba(180,225,255,0.28)",dark:"rgba(0,0,0,0.4)",lineWidth:2});for(let[b,_]of[[11,11],[245,11],[11,437],[245,437]])St(r,b,_,2.2,"rgba(170,208,240,0.55)");r.save();for(let b=0;b<10;b++){r.strokeStyle=`rgba(190,225,255,${n.range(.05,.14)})`,r.lineWidth=1,r.beginPath();let _=n.range(10,246),x=448-n.range(8,36);r.moveTo(_,x),r.lineTo(_+n.range(4,20),x+n.range(-2,2)),r.stroke()}return r.restore(),In(o)}function Ou(){let t=Wt(8824),n=Pn(1024,300),s=n.getContext("2d");s.clearRect(0,0,1024,300),ot(s,10,10,1004,280,20),s.fillStyle="#05142a",s.fill(),si(s,1024,300,{vertical:[.25,.5,.75],dark:"rgba(0,0,0,0.2)",light:"rgba(255,255,255,0.045)",inset:24}),s.strokeStyle="#3fe4ff",s.lineWidth=8,s.shadowColor="#3fe4ff",s.shadowBlur=18,ot(s,10,10,1004,280,20),s.stroke(),s.shadowBlur=0,s.strokeStyle="rgba(120,231,255,0.35)",s.lineWidth=2,ot(s,26,26,972,248,13),s.stroke(),s.strokeStyle="rgba(190,235,255,0.18)",s.lineWidth=1.4,ot(s,30,30,964,240,11),s.stroke(),s.save(),s.strokeStyle="rgba(120,231,255,0.28)",s.lineWidth=2,s.setLineDash([7,11]),s.beginPath(),s.moveTo(72,210),s.lineTo(790,210),s.stroke(),s.setLineDash([]);for(let[o,r]of[[150,"N1"],[312,"N2"],[474,"N3"],[636,"N4"],[772,"08"]])s.fillStyle="#05142a",s.beginPath(),s.arc(o,210,6.5,0,Math.PI*2),s.fill(),s.strokeStyle="rgba(120,231,255,0.75)",s.lineWidth=2,s.beginPath(),s.arc(o,210,6.5,0,Math.PI*2),s.stroke(),s.fillStyle="rgba(191,238,255,0.55)",s.beginPath(),s.arc(o,210,2.2,0,Math.PI*2),s.fill(),me(s,r,o,193,{size:10,fill:"rgba(191,238,255,0.55)",align:"center",spacing:1.4});s.restore(),me(s,"ROUTE 08 \xB7 NEW HARBOR / CENTRAL",1024*.5,46,{size:12,fill:"rgba(191,238,255,0.5)",align:"center",spacing:2}),me(s,"GRID 19-24",954,46,{size:11,fill:"rgba(191,238,255,0.38)",align:"right",spacing:1.6}),me(s,"\u65B0\u6E2F",72,106,{size:82,font:Ot,weight:700,fill:"#f4fcff",spacing:6}),me(s,"NEW HARBOR",300,82,{size:44,font:un,weight:700,fill:"#77edff",spacing:4}),me(s,"SECTOR 08  \u2191  CENTRAL",302,132,{size:28,font:Zi,fill:"#e6f8ff",spacing:2.4}),s.strokeStyle="#f2fcff",s.fillStyle="#f2fcff",s.lineWidth=18,s.lineCap="round",s.lineJoin="round",s.beginPath(),s.moveTo(840,138),s.lineTo(940,138),s.stroke(),s.beginPath(),s.moveTo(900,88),s.lineTo(948,138),s.lineTo(900,188),s.closePath(),s.fill(),s.beginPath(),s.moveTo(856,138),s.lineTo(818,92),s.moveTo(856,138),s.lineTo(818,184),s.stroke(),s.fillStyle="#ffcf5a",s.fillRect(64,226,896,4),s.fillStyle="rgba(255,255,255,0.22)",s.fillRect(64,226,896,1),s.fillStyle="rgba(0,0,0,0.35)",s.fillRect(64,230,896,1.2),me(s,"RAIN CITY EXPRESSWAY  /  KEEP CLEAR  /  24H",70,258,{size:20,fill:"#bfeeff",spacing:3}),me(s,"\u96E8\u591C\u8DEF\u6ED1 \xB7 \u6162\u884C",954,258,{size:20,font:Ot,fill:"#ffd77c",align:"right",spacing:4});for(let[o,r]of[[34,34],[990,34],[34,266],[990,266],[1024*.5,34],[34,300*.5],[990,300*.5]])St(s,o,r,3,"rgba(170,215,250,0.65)");return Fh(s,1024,300,{alpha:.05,bands:2,start:.07,gap:.45,span:.1,lean:.06}),Ms(s,1024,300,t,{streaks:14,drops:18,alpha:.14,color:"#bfe8ff",edge:.2}),eo(s,1024,300,t,{count:64,alpha:.08}),In(n)}function dr(i="HOLO-WHALE // 00",e="PROJECTION STABLE"){let s=Pn(512,176),o=s.getContext("2d");o.clearRect(0,0,512,176),o.strokeStyle="rgba(90,235,255,0.55)",o.lineWidth=2,o.beginPath(),o.moveTo(10,20),o.lineTo(170,20),o.lineTo(186,36),o.lineTo(186,140),o.lineTo(170,156),o.lineTo(10,156),o.stroke(),o.strokeStyle="rgba(90,235,255,0.26)",o.lineWidth=1.2,o.beginPath(),o.moveTo(17,28),o.lineTo(162,28),o.lineTo(178,44),o.lineTo(178,132),o.lineTo(162,148),o.lineTo(17,148),o.stroke(),o.save(),o.strokeStyle="rgba(90,235,255,0.28)",o.lineWidth=1.4,o.setLineDash([7,10]),o.beginPath(),o.moveTo(198,20),o.lineTo(498,20),o.moveTo(198,156),o.lineTo(498,156),o.stroke(),o.setLineDash([]),o.strokeStyle="rgba(90,235,255,0.55)",o.lineWidth=2,o.beginPath(),o.moveTo(484,20),o.lineTo(500,20),o.lineTo(500,36),o.stroke(),o.beginPath(),o.moveTo(484,156),o.lineTo(500,156),o.lineTo(500,140),o.stroke(),o.restore(),o.save();for(let a=28;a<150;a+=6)o.globalAlpha=.055,o.fillStyle="#59ebff",o.fillRect(200,a,298,1);o.globalAlpha=1;let r=o.createLinearGradient(0,48,0,72);r.addColorStop(0,"rgba(90,235,255,0)"),r.addColorStop(.5,"rgba(90,235,255,0.1)"),r.addColorStop(1,"rgba(90,235,255,0)"),o.fillStyle=r,o.fillRect(200,48,298,24),o.restore(),me(o,"SYS.08",202,34,{size:9,fill:"rgba(180,245,255,0.5)",spacing:1.4}),me(o,"LINK 98.2%",498,38,{size:10,fill:"rgba(180,245,255,0.62)",align:"right",spacing:1.4}),me(o,"SYNC 0.04",498,54,{size:9,fill:"rgba(90,235,255,0.55)",align:"right",spacing:1.4}),me(o,"SIG 88.4",220,104,{size:10,fill:"rgba(180,245,255,0.6)",spacing:1.4}),me(o,"CH 08",463,104,{size:10,fill:"rgba(90,235,255,0.55)",align:"right",spacing:1.4}),o.save(),o.strokeStyle="rgba(90,235,255,0.4)",o.lineWidth=1.4,o.beginPath(),o.arc(474,80,10,0,Math.PI*2),o.stroke(),o.beginPath(),o.moveTo(474,63),o.lineTo(474,97),o.moveTo(457,80),o.lineTo(491,80),o.stroke(),o.fillStyle="rgba(180,245,255,0.7)",o.fillRect(472.5,78.5,3,3),o.restore(),me(o,i,28,66,{size:24,fill:"#bff8ff",spacing:2,glow:"#42e8ff",glowBlur:10}),me(o,e,28,108,{size:15,fill:"rgba(180,245,255,0.8)",spacing:1.8}),me(o,"\u96E8\u591C 08",28,138,{size:15,font:Ot,fill:"#59eaff",spacing:3}),o.fillStyle="rgba(90,235,255,0.8)";for(let a=0;a<14;a++)o.fillRect(220+a*18,120,9,8+a%4*4);o.fillStyle="rgba(90,235,255,0.35)";for(let a=0;a<14;a++)o.fillRect(220+a*18,144,9,1.2);o.fillStyle="rgba(90,235,255,0.16)",o.fillRect(220,112,243,1),o.fillStyle="rgba(90,235,255,0.3)";for(let a=44;a<=140;a+=16)o.fillRect(20,a,4,1.2);return In(s)}var Bh,un,Ot,Zi,ii,Ru,C_,Au,xu,bu,Mu,to=Lt(()=>{kt();qi();Bh=8;un='"Bahnschrift SemiCondensed", "Bahnschrift", "Arial Narrow", "Segoe UI", sans-serif',Ot='"Microsoft YaHei", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif',Zi='"Cascadia Code", "Consolas", "SFMono-Regular", monospace',ii=[{a:"#2fe7ff",b:"#ff3fc8",c:"#6c5cff",d:"#ffe36a",ink:"#041023"},{a:"#ff3fc8",b:"#ffb24a",c:"#7650ff",d:"#72f4ff",ink:"#16061a"},{a:"#7a6cff",b:"#2fe7ff",c:"#ff43c8",d:"#f9fbff",ink:"#060b22"},{a:"#ffb24a",b:"#ff3d62",c:"#6d58ff",d:"#62e9ff",ink:"#180a08"},{a:"#4fffc2",b:"#2e8dff",c:"#8f65ff",d:"#ff62cc",ink:"#031216"},{a:"#ff6a36",b:"#ff3fc8",c:"#6d4dff",d:"#8ff2ff",ink:"#19070b"},{a:"#ffde5c",b:"#ff4d9f",c:"#664cff",d:"#70f0ff",ink:"#150f04"},{a:"#35f0ff",b:"#ff6bce",c:"#5060ff",d:"#fff4c2",ink:"#031124"}],Ru=["\u9713\u8679","\u96E8\u591C","\u672A\u6765","\u591C\u57CE","\u6D6E\u5149","\u4E0D\u591C","\u65B0\u6E2F","\u5E7B\u5883","\u96F6\u53F7\u533A","\u7535\u5B50\u68A6","\u96E8\u90FD","\u65E0\u7720"],C_=[["CYBER","NIGHTS"],["NEON","DISTRICT"],["AFTER","DARK"],["SYNTH","WAVE"],["NEW","TOKYO"],["ENDLESS","RAIN"],["DREAM","STATE"],["SIGNAL","LOST"]],Au=["\u96E8","\u591C","\u9713","\u68A6","\u7535","\u57CE","\u5149","\u672A","\u6765","\u96F6","\u5E7B","\u6E2F"],xu=["\u9713\u8679\u4FBF\u5229\u5E97","\u6DF1\u591C\u62C9\u9762","\u672A\u6765\u7535\u5B50","\u591C\u884C\u5531\u7247","24H \u836F\u5C40","\u96F6\u53F7\u9152\u5427","\u96E8\u90FD\u4E66\u5E97","\u5E7B\u5149\u5F71\u50CF","\u65B0\u6E2F\u8336\u5BA4","\u6781\u5149\u7F51\u5496"],bu=["NEON MART","MIDNIGHT RAMEN","FUTURE TECH","NIGHT RECORDS","24H PHARMACY","ZERO BAR","RAIN BOOKS","HALO CINEMA","HARBOR TEA","AURORA NET"];Mu=[{bg:"#050a14",frame:"#0b1426",off:"#091322",lit:["#a9e8ff","#7cd8ff","#e9f8ff","#3389b8","#637fd0"],p:.3},{bg:"#060912",frame:"#111629",off:"#0b101e",lit:["#ffe2a8","#ffc478","#fff6df","#ff9b52","#7dbaff"],p:.28},{bg:"#070813",frame:"#16112a",off:"#0d0c1b",lit:["#ff86dc","#ffb1ee","#cf9cff","#8d70ff","#72e5ff"],p:.27},{bg:"#050b15",frame:"#0d1b2d",off:"#081322",lit:["#60f0ff","#a9f8ff","#3ac9ff","#d6fbff","#ff86df"],p:.34},{bg:"#060813",frame:"#10182a",off:"#0c1120",lit:["#f9fbff","#b5d9ff","#ffd28a","#ff6acb","#50e4ff","#9a7bff"],p:.4},{bg:"#04080f",frame:"#0a1220",off:"#070e19",lit:["#6bdfff","#2c7cff","#c5f2ff","#ff6fd0"],p:.18},{bg:"#050912",frame:"#101a2c",off:"#0a1422",lit:["#cdf3ff","#76d5ff","#f4fcff","#3f9ad6"],p:.46},{bg:"#070812",frame:"#150f27",off:"#0c0a18",lit:["#ff74d9","#ff4fc5","#e1a8ff","#9c7bff","#ffd2f3"],p:.33}]});function an(i,e=2.2){let t=`${i}:${e}`;return Vh.has(t)||Vh.set(t,gt(i,e)),Vh.get(t)}function $h(i,e){let t=`${i}:${e}`;return Wh.has(t)||Wh.set(t,Du(i,e)),Wh.get(t)}function O_(){if(!Ya.length){for(let i=0;i<Gu;i++){let e=Iu(i),t=new At({map:e,emissiveMap:e,emissive:new Pe(16777215),emissiveIntensity:.86,color:new Pe(8096168),roughness:.52,metalness:.35,fog:!0});Ya.push(t)}Vu=ct(395796,{roughness:.58,metalness:.48}),ri=ct(659744,{roughness:.45,metalness:.55}),Yh=ct(725794,{roughness:.62,metalness:.28}),Qe=ct(857121,{roughness:.34,metalness:.82}),ge=ct(1713463,{roughness:.3,metalness:.88}),Ki=ct(264209,{roughness:.6,metalness:.45}),qa=gt(16722495,4.5),Wu=ct(1976893,{roughness:.32,metalness:.86}),no=ct(1054501,{roughness:.36,metalness:.4,map:Lu()}),no.map.anisotropy=8,Ct=ct(1055533,{roughness:.38,metalness:.66}),en=ct(462104,{roughness:.42,metalness:.72}),zt=ct(264207,{roughness:.82,metalness:.22}),Xu=new At({color:11131135,roughness:.16,metalness:.08,transparent:!0,opacity:.24,depthWrite:!1,side:vt,fog:!0}),qh=ct(663608,{roughness:.12,metalness:.6,emissive:666698,emissiveIntensity:.45}),Yu=ct(6968096,{roughness:.74,metalness:.16}),qu=ct(726824,{roughness:.32,metalness:.65})}}function Tt(i,e,t=0,n=0,s=0){let o=new G(i,e);return o.position.set(t,n,s),o}function lt(i,e,t,n,s=0,o=0,r=0){return Tt(new Ie(i,e,t),n,s,o,r)}function oi(){let i=new Map,e=(s,o,r)=>{let a=s;if(a.index){let l=a.toNonIndexed();a.dispose(),a=l}r&&a.applyMatrix4(r);let c=i.get(o);c||(c=[],i.set(o,c)),c.push(a)},t=(s,o,r,a,c,l)=>new tt().compose(new T(s,o,r),new rn().setFromEuler(new Rn(a,c,l)),new T(1,1,1)),n=(s,o,r=0,a=0,c=0,l=0,h=0,f=0)=>{e(s,o,t(r,a,c,l,h,f))};return{add:n,addTransformed(s,o,r){e(s,o,r)},box(s,o,r,a,c=0,l=0,h=0,f=0,u=0,d=0){n(new Ie(o,r,a),s,c,l,h,f,u,d)},rounded(s,o,r,a,c,l=0,h=0,f=0,u=0,d=0,p=0,g=1){n(new Ce(o,r,a,g,c),s,l,h,f,u,d,p)},cylinder(s,o,r,a,c,l=0,h=0,f=0,u=0,d=0,p=0){n(new Fe(o,r,a,c),s,l,h,f,u,d,p)},beam(s,o,r,a,c=a){let l=r[0]-o[0],h=r[1]-o[1],f=r[2]-o[2],u=Math.hypot(l,h,f);if(u<.001)return;let d=new rn().setFromUnitVectors(new T(1,0,0),new T(l/u,h/u,f/u)),p=new tt().compose(new T((o[0]+r[0])/2,(o[1]+r[1])/2,(o[2]+r[2])/2),d,new T(1,1,1));e(new Ie(u,c,a),s,p)},flush(s,o){for(let[r,a]of i){let c;if(a.length===1)c=a[0];else{c=fn(a,!1);for(let h of a)h.dispose()}if(!c)continue;let l=new G(c,r);l.name=o,s.add(l)}i.clear()}}}function zu(i,e,t){let n=i.attributes.uv;for(let s=0;s<n.count;s++)n.setXY(s,n.getX(s)*e,n.getY(s)*t);n.needsUpdate=!0}function z_(i,e,t,n,s=2.55,o=3.25,r=0){let a=Math.max(2,Math.round(e/s)),c=Math.max(2,Math.round(n/s)),l=Math.max(2,Math.round(t/o)),h=i.attributes.uv,f=[[c/16,l/16],[c/16,l/16],[1,1],[1,1],[a/16,l/16],[a/16,l/16]];for(let u=0;u<6;u++){let[d,p]=f[u];for(let g=0;g<4;g++){let m=u*4+g,y=h.getX(m)*d+r,b=h.getY(m)*p+(u===4||u===5?r*.37:0);h.setXY(m,y,b)}}h.needsUpdate=!0}function Xt(i,e){let{kind:t="target",seed:n=1,height:s=10,width:o,x:r=0,y:a=10,z:c=0,rotY:l=0,intensity:h=1.85,additive:f,backing:u=!0,frame:d=!1,flicker:p=.16,scan:g=.2,frameColor:m,opacity:y=1,renderOrder:b=0}=e,_=$h(t,n),x=ii[(n+3)%ii.length],P=o??s*_.aspect,E=f??_.additive,R=xs(_.texture,{intensity:h,additive:E,opacity:y,flicker:p,scan:g,seed:n*3.77+1.13,renderOrder:b}),w=new nt;w.name=e.name??`sign-${t}-${n}`,w.position.set(r,a,c),w.rotation.y=l,i.add(w);let z=oi();if(!E&&u){let S=Tt(new Ce(P+.36,s+.36,.2,1,.055),Ki,0,0,-.11);if(S.name="sign-backing",w.add(S),d){let H=lt(P+.2,.12,.34,Ki,0,-s/2-.15,-.02);w.add(H)}}let v=Tt(new ft(P,s),R,0,0,.035);if(v.name="sign-face",v.renderOrder=b,w.add(v),d&&!E){let S=m??x.a,H=an(S,1.6),U=.11;w.add(lt(P+.44,U,.12,H,0,s/2+.16,.03)),w.add(lt(P+.44,U,.12,H,0,-s/2-.16,.03)),w.add(lt(U,s+.44,.12,H,-P/2-.16,0,.03)),w.add(lt(U,s+.44,.12,H,P/2+.16,0,.03))}if(E)for(let S of[-1,1])z.box(ge,.05,.14,.05,S*P*.28,s/2+.07,-.02),z.box(ge,.05,.14,.05,S*P*.28,-s/2-.07,-.02),z.box(ge,.08,.03,.05,S*(P/2+.02),s/2-.02,-.02),z.box(ge,.08,.03,.05,S*(P/2+.02),-s/2+.02,-.02);else{let H=u?-.015:-.035;z.box(en,P+.34,.13,.16,0,s/2+.085,H),z.box(en,P+.34,.13,.16,0,-s/2-.085,H),z.box(en,.13,s+.34,.16,-P/2-.085,0,H),z.box(en,.13,s+.34,.16,P/2+.085,0,H);for(let U of[-1,1])for(let B of[-1,1])z.cylinder(ge,.045,.045,.055,6,U*(P/2+.085),B*(s/2+.085),H+.08,Math.PI/2,0,0);if(u){z.rounded(en,P*.52,Math.max(.4,s*.42),.05,.02,0,0,-.235);for(let U of[-1,1])for(let B of[-1,1])z.cylinder(ge,.028,.028,.03,6,U*P*.22,B*s*.17,-.262,Math.PI/2,0,0);z.box(Qe,P*.62,.11,.28,0,s*.28,-.35),z.box(Qe,P*.62,.11,.28,0,-s*.28,-.35),z.box(Qe,.12,s*.52,.18,0,0,-.3),z.box(zt,.24,.34,.12,P*.34,-s*.34,-.26),z.box(en,.04,Math.max(.4,s*.24),.04,P*.34,-s*.2,-.225)}}return z.flush(w,E?"sign-hanger":"sign-housing"),w}function B_(i,e,t=!0){let{w:n,d:s,h:o,roof:r="block"}=e,a=o+.34;if(r==="flat")return;let c=r==="spire"?n*.28:n*.38,l=r==="spire"?s*.28:s*.38,h=r==="spire"?2.6:3.2,f=Tt(new Ce(c,h,l,1,.09),Vu,0,a+h/2,0);i.add(f);let u=a+h;if(i.add(Tt(new Ce(c+.32,.16,l+.32,1,.045),ri,0,u+.08,0)),e.roofNeon!==!1){let p=an(e.neon||ie.cyan,1.5);i.add(lt(c+.18,.1,.12,p,0,u-.2,l/2+.065))}let d=u+.16;if(r==="antenna"||r==="spire"){let p=e.mastHeight??(r==="spire"?12+e.seed%7*1.7:7+e.seed%5*1.6);i.add(Tt(new Fe(.28,.34,.36,8),ge,0,d+.18,0)),i.add(Tt(new Fe(.15,.22,.5,8),Qe,0,d+.6,0));let g=lt(.18,p,.18,Qe,0,d+p/2,0);if(i.add(g),r==="spire"){let y=Tt(new Ai(.55,4.2,4,1),Qe,0,d+2.1,0);y.rotation.y=Math.PI/4,i.add(y)}d+=p,i.add(Tt(new Fe(.12,.2,.3,8),ge,0,d-.1,0));let m=Tt(new at(.17,8,8),qa,0,d+.1,0);if(i.add(m),t&&e.glowBeacon){let y=$t(16724807,3.2,.7);y.position.set(0,d+.1,0),i.add(y)}}}function k_(i,e,t={}){let{w:n,d:s,h:o}=e,r=t.main??e.neon??ie.cyan,a=t.accent??e.accent??ie.pink,c=Za(e),l=an(r,2),h=an(a,1.8);i.add(lt(.2,o*.82,.13,l,-n*.42,o*.5,s/2+.08)),i.add(lt(.2,o*.55,.13,h,n*.42,o*.36,s/2+.08)),i.add(lt(.13,o*.88,.2,l,c*(n/2+.07),o*.5,s*.38)),i.add(lt(n*.6,.13,.16,h,0,o-.65,s/2+.09))}function Za(i){return i.side??(i.x<0?1:-1)}function F_(i){return i.style==="far"?0:i.style==="back"?1:2}function Bu(i,{face:e,side:t,w:n,d:s,u:o,y:r,scale:a=1}){let c=1*a,l=.72*a,h=.4*a,f=.02;if(e==="side"){let u=t*(n/2+h/2+f),d=t*(n/2+h+f);i.rounded(ge,h,l,c,.06*a,u,r,o),i.cylinder(zt,.21*a,.21*a,.05,12,d,r+.06*a,o,0,0,Math.PI/2),i.cylinder(ge,.07*a,.07*a,.07,8,d,r+.06*a,o,0,0,Math.PI/2);for(let p=0;p<4;p++)i.box(zt,.04,.028*a,c*.78,d,r-.17*a+p*.1*a,o);i.box(Qe,h+.14,.05,c*.86,t*(n/2+h/2+.05),r-l/2-.06,o),i.box(Qe,.07,.3,.07,t*(n/2+h*.78),r-l/2-.16,o-c*.32),i.box(Qe,.07,.3,.07,t*(n/2+h*.78),r-l/2-.16,o+c*.32)}else{let u=s/2+h/2+f,d=s/2+h+f;i.rounded(ge,c,l,h,.06*a,o,r,u),i.cylinder(zt,.21*a,.21*a,.05,12,o,r+.06*a,d,Math.PI/2,0,0),i.cylinder(ge,.07*a,.07*a,.07,8,o,r+.06*a,d,Math.PI/2,0,0);for(let p=0;p<4;p++)i.box(zt,c*.78,.028*a,.04,o,r-.17*a+p*.1*a,d);i.box(Qe,c*.86,.05,h+.14,o,r-l/2-.06,s/2+h/2+.05),i.box(Qe,.07,.3,.07,o-c*.32,r-l/2-.16,s/2+h*.78),i.box(Qe,.07,.3,.07,o+c*.32,r-l/2-.16,s/2+h*.78)}}function ku(i,{face:e,side:t,w:n,d:s,u:o,y:r,scale:a=1}){let c=.95*a,l=1*a,h=.07*a;if(e==="side"){i.box(en,h,l,c,t*(n/2+h/2+.01),r,o);let f=t*(n/2+h+.02);for(let u=0;u<5;u++)i.box(zt,.05*a,.09*a,c*.86,f,r-l*.32+u*l*.16,o)}else{i.box(en,c,l,h,o,r,s/2+h/2+.01);let f=s/2+h+.02;for(let u=0;u<5;u++)i.box(zt,c*.86,.09*a,.05*a,o,r-l*.32+u*l*.16,f)}}function Xh(i,{face:e,side:t,w:n,d:s,u:o,yBottom:r,yTop:a}){let c=a-r;if(c<1.4)return;let l=.06;if(e==="side"){let h=t*(n/2+.06);i.cylinder(Qe,l,l,c,6,h,(r+a)/2,o);for(let f=r+1;f<a-.5;f+=4.2)i.box(ge,.16,.06,.17,t*(n/2+.035),f,o);i.box(Qe,.22,.16,.22,t*(n/2+.1),r+.06,o)}else{let h=s/2+.06;i.cylinder(Qe,l,l,c,6,o,(r+a)/2,h);for(let f=r+1;f<a-.5;f+=4.2)i.box(ge,.17,.06,.16,o,f,s/2+.035);i.box(Qe,.22,.16,.22,o,r+.06,s/2+.1)}}function G_(i,e,t,n){if(t<=0)return;let{w:s,d:o,h:r,seed:a=1}=e,c=e.cap===!1?r:r+.34,l=e.towerTier===!0,h=n.sign(),f=n.sign(),u=s/2-1.9,d=o/2-1.9,p={x:h*(l?u:s*.32),z:f*(l?d:o*.3)},g={x:-h*(l?u:s*.26),z:-f*(l?d:o*.25)},m={x:-h*(l?u:s*.3),z:f*(l?d:o*.28)},y=Math.min(1.7,Math.max(.95,s*.09)),b=Math.min(1.35,Math.max(.85,o*.085));i.rounded(ge,y,.8,b,.07,p.x,c+.4,p.z),i.cylinder(zt,Math.min(y,b)*.28,Math.min(y,b)*.28,.06,12,p.x,c+.83,p.z),i.cylinder(ge,Math.min(y,b)*.11,Math.min(y,b)*.11,.08,8,p.x,c+.84,p.z);for(let _=0;_<2;_++)i.box(zt,y*.72,.06,.04,p.x,c+.2+_*.14,p.z+f*(b/2+.026));if(i.rounded(Ct,y*.72,.62,b*.8,.055,g.x,c+.31,g.z),i.cylinder(Qe,.07,.09,1,6,m.x,c+.5,m.z),i.cylinder(ge,.13,.13,.07,8,m.x,c+1.04,m.z),t>=2){i.cylinder(Qe,.055,.075,.8,6,m.x+.36,c+.4,m.z-.3),i.cylinder(ge,.105,.105,.06,8,m.x+.36,c+.83,m.z-.3);let _=g.x+h*.45,x=g.z-f*.42,P=2+a%3*.35;if(i.box(ge,.07,P,.07,_,c+P/2,x),i.box(ge,.62,.045,.045,_,c+P*.82,x),i.box(ge,.045,.045,.44,_,c+P*.7,x),r>50){let E=h*(s/2-.85),R=-f*(o/2-.85);i.cylinder(ge,.055,.075,.8,6,E,c+.4,R),i.add(new at(.14,8,8),qa,E,c+.86,R)}}}function V_(i,e){let t=F_(e),{w:n,d:s,h:o,seed:r=1,bay:a=2.55,floor:c=3.25,plinth:l=!0}=e,h=Za(e),f=e.hasShops===!0,u=Wt((r+5)*7919+17),d=oi(),p=e.cap===!1?o:o+.34,g=Math.max(2,Math.round(o/c)),m=o/g;if(l&&t>0?(d.rounded(ri,n+.72,.2,s+.72,.055,0,.1,0),d.rounded(ri,n+.64,.14,s+.64,.045,0,.72,0)):t>0&&(e.towerTier||e.style!=="far")&&d.rounded(Ct,n+.36,.24,s+.36,.06,0,.12,0),t>0){let R=l?.74:.28,w=o-.35,z=w-R;if(z>1)for(let v of[-1,1])for(let S of[-1,1])d.rounded(Ct,.34,z,.34,.055,v*(n/2-.04),(R+w)/2,S*(s/2-.04))}if(t===0){let R=o-.55;d.box(Ct,n+.24,.14,.14,0,R,s/2+.07),d.box(Ct,n+.24,.14,.14,0,R,-s/2-.07),d.box(Ct,.14,.14,s+.24,n/2+.07,R,0),d.box(Ct,.14,.14,s+.24,-n/2-.07,R,0)}else{let R=t===2?2:4;for(let w=R;w<g;w+=R){let z=m*w;z>o-1.2||(d.box(Ct,n+.12,.11,.12,0,z,s/2+.055),d.box(Ct,n+.12,.11,.12,0,z,-s/2-.055),d.box(Ct,.12,.11,s+.12,n/2+.055,z,0),d.box(Ct,.12,.11,s+.12,-n/2-.055,z,0))}d.rounded(Ct,n+.68,.2,s+.68,.05,0,o-.12,0)}let y=f?6.05:1.2,_=o-1.05-y;if(t>=1&&_>1.2){let R=t===2?1:2,w=Math.max(2,Math.round(s/a)),z=Math.max(2,Math.round(n/a));for(let v=R;v<w;v+=R){let S=-s/2+v*s/w;d.box(Ct,.1,_,.09,h*(n/2+.045),y+_/2,S)}for(let v=R;v<z;v+=R){let S=-n/2+v*n/z;d.box(Ct,.09,_,.1,S,y+_/2,s/2+.045)}}if(t>=1&&!e.towerTier&&o>10){let w=.92+u.range(-.05,.08),z=u.sign()*s*.3,v=u.sign()*n*.3;Bu(d,{face:"side",side:h,w:n,d:s,u:z,y:6.45,scale:w}),Bu(d,{face:"front",side:h,w:n,d:s,u:v,y:6.45,scale:w}),ku(d,{face:"side",side:h,w:n,d:s,u:-z*.9,y:6.45,scale:.92}),t===2&&ku(d,{face:"front",side:h,w:n,d:s,u:-v*.9,y:6.45,scale:.92});let S=l?.78:.3,H=o-.65;Xh(d,{face:"side",side:h,w:n,d:s,u:z>0?s/2-.9:-(s/2-.9),yBottom:S,yTop:H}),t===2&&(Xh(d,{face:"side",side:h,w:n,d:s,u:z>0?-(s/2-.9):s/2-.9,yBottom:S,yTop:H}),Xh(d,{face:"front",side:h,w:n,d:s,u:v>0?-(n/2-.9):n/2-.9,yBottom:S,yTop:H}))}let x=t===0?.3:.55,P=t===0?.16:.2,E=p+x/2;if(d.box(Ct,n+.44,x,P,0,E,s/2+.02),d.box(Ct,n+.44,x,P,0,E,-s/2-.02),d.box(Ct,P,x,s+.44,n/2+.02,E,0),d.box(Ct,P,x,s+.44,-n/2-.02,E,0),t>=1){let R=p+x+.03;d.box(ge,n+.52,.06,.28,0,R,s/2+.02),d.box(ge,n+.52,.06,.28,0,R,-s/2-.02),d.box(ge,.28,.06,s+.52,n/2+.02,R,0),d.box(ge,.28,.06,s+.52,-n/2-.02,R,0)}if(t>=2)for(let R of[-1,1])for(let w of[-1,1])d.rounded(ge,.34,.72,.34,.04,R*(n/2+.02),p+.36,w*(s/2+.02));G_(d,e,t,u),d.flush(i,"building-detail")}function W_(i,e){let{w:t,d:n,h:s}=e;if(s<14)return;let o=Za(e),r=6.2,a=s-.9;if(a-r<3)return;let c=[];i.traverse(x=>{if(!x.isGroup)return;let P=x.children.find(R=>R.name==="sign-face");if(!P||!P.geometry?.parameters)return;let E=P.geometry.parameters;c.push({x:x.position.x,y:x.position.y,z:x.position.z,rotY:x.rotation.y,halfW:(E.width??0)/2,halfH:(E.height??0)/2})});let l=.62,h=(x,P)=>c.some(E=>{if(Math.abs(E.rotY)>.5!==x||E.y+E.halfH<r||E.y-E.halfH>a)return!1;let w=x?E.z:E.x,z=E.halfW;return P+l>w-z-.15&&P-l<w+z+.15}),f=n/2-.62,u=t/2-.62,d=null,p=0;for(let x of[!0,!1]){let P=x?[f,-f]:[u,-u];for(let E of P)if(!h(x,E)){d=x?"side":"front",p=E;break}if(d)break}if(!d)return;let g=oi(),m=Wt((e.seed+31)*277+5),y=o*(t/2+.09),b=n/2+.09,_=.27;if(d==="side"){let x=y;g.box(ge,.06,a-r,.06,x,(r+a)/2,p-_),g.box(ge,.06,a-r,.06,x,(r+a)/2,p+_);for(let E=r+.32;E<a-.1;E+=.58)g.box(ge,.045,.045,_*2+.06,x,E,p);for(let E=r+2.4;E<a-1.2;E+=5.8)g.box(Qe,.28,.06,.08,o*(t/2+.05),E,p-_-.02),g.box(Qe,.28,.06,.08,o*(t/2+.05),E,p+_+.02);let P=[r+.02,a-2.2];for(let E of P)E<r||E>a-.4||(g.rounded(ge,1,.1,1.3,.035,o*(t/2+.5),E,p),g.box(ge,.05,.85,.05,o*(t/2+.95),E+.47,p-.58),g.box(ge,.05,.85,.05,o*(t/2+.95),E+.47,p+.58),g.box(ge,.05,.85,.05,o*(t/2+.06),E+.47,p-.58),g.box(ge,.05,.85,.05,o*(t/2+.06),E+.47,p+.58),g.box(ge,.05,.05,1.2,o*(t/2+.95),E+.9,p),g.box(ge,.95,.05,.05,o*(t/2+.5),E+.9,p-.58),g.box(ge,.95,.05,.05,o*(t/2+.5),E+.9,p+.58))}else{let x=b;g.box(ge,.06,a-r,.06,p-_,(r+a)/2,x),g.box(ge,.06,a-r,.06,p+_,(r+a)/2,x);for(let E=r+.32;E<a-.1;E+=.58)g.box(ge,_*2+.06,.045,.045,p,E,x);for(let E=r+2.4;E<a-1.2;E+=5.8)g.box(Qe,.08,.06,.28,p-_-.02,E,n/2+.05),g.box(Qe,.08,.06,.28,p+_+.02,E,n/2+.05);let P=[r+.02,a-2.2];for(let E of P)E<r||E>a-.4||(g.rounded(ge,1.3,.1,1,.035,p,E,n/2+.5),g.box(ge,.05,.85,.05,p-.58,E+.47,n/2+.95),g.box(ge,.05,.85,.05,p+.58,E+.47,n/2+.95),g.box(ge,.05,.85,.05,p-.58,E+.47,n/2+.06),g.box(ge,.05,.85,.05,p+.58,E+.47,n/2+.06),g.box(ge,1.2,.05,.05,p,E+.9,n/2+.95),g.box(ge,.05,.05,.95,p-.58,E+.9,n/2+.5),g.box(ge,.05,.05,.95,p+.58,E+.9,n/2+.5))}g.flush(i,"building-access")}function Kh(i,e){let{x:t,z:n,w:s,d:o,h:r,baseY:a=0,facade:c=0,bay:l=2.55,floor:h=3.25,uvOffset:f=0,neon:u=ie.cyan,accent:d=ie.pink,plinth:p=!0,cap:g=!0}=e,m=new nt;m.position.set(t,a,n),i.add(m),Zh.push({minX:t-s/2-1.1,maxX:t+s/2+1.1,minZ:n-o/2-1.1,maxZ:n+o/2+1.1,top:a+r+8.5});let y=new Ie(s,r,o);z_(y,s,r,o,l,h,f%1);let b=Ya[Math.abs(c)%Gu],_=Tt(y,b,0,r/2,0);if(_.name="building-body",m.add(_),g){let x=lt(s+.42,.34,o+.42,ri,0,r+.17,0);x.name="roof-cap",m.add(x)}if(p){let x=lt(s+.5,.72,o+.5,ri,0,.36,0);x.name="plinth",m.add(x)}return e.roof!=="flat"&&B_(m,{...e,neon:u,w:s,d:o,h:r}),e.trim!==!1&&a===0&&k_(m,{...e,neon:u,accent:d},e.trimColors),V_(m,{...e,neon:u,accent:d}),m}function X_(i,e,t){let n=e.x<0,s=n?e.w/2+.11:-e.w/2-.11,o=n?Math.PI/2:-Math.PI/2,r=n?1:-1,a=Math.min(5.2,(e.d-1.5)/4),c=a*2,h=(c+.55)/2,f=oi(),u=40/1024,d=1-40/1024,p=1-448/512,g=1-104/512,m=.61,y=.61+116/1024,b=.61+116*.78/1024,_=1-138/512,x=1-(104+344*.54+12)/512;for(let P=0;P<2;P++){let R=(P===0?-1:1)*h,w=t+P*3,z=Nu(w),v=ii[w%ii.length],S=new Nt({map:z.texture,color:new Pe(.95,.95,.95),toneMapped:!1,side:vt,fog:!0}),H=Tt(new ft(c,a),S,s,.18+a/2,R);H.name=`shopfront-${w}`,H.rotation.y=o,i.add(H);let U=.18+a+.16,B=lt(.98,.13,c+.1,Qe,s+r*.42,U,R);B.name="shop-awning",i.add(B);let C=an(P===0?v.a:v.b,1.8),D=lt(.08,.06,c*.9,C,s+r*.92,U-.1,R);D.name="shop-awning-light",i.add(D);let N=he=>R+(n?-1:1)*(he-.5)*c,O=he=>.18+he*a,K=s+r*.045;f.rounded(Ki,.14,a+.22,c+.16,.04,s-r*.08,.18+a/2,R),f.box(en,.1,a+.06,.07,K,.18+a/2,N(-.01)),f.box(en,.1,a+.06,.07,K,.18+a/2,N(1.01)),f.box(Ct,.13,.1,c+.18,s+r*.05,.18+a+.04,R);let F=(g-p)*a,fe=(d-u)*c;for(let he of[u,d])f.box(en,.1,F,.065,s+r*.055,O((p+g)/2),N(he));f.box(en,.1,.075,fe,s+r*.055,O(g),R),f.box(Ct,.16,.1,fe+.26,s+r*.065,O(p),R),f.box(ri,.08,.1,c+.1,s+r*.035,.23,R),f.rounded(Ct,.5,.08,c+.24,.03,s+r*.27,.16,R);let k=N(m),re=N(y),X=O(p),J=O(_),ce=(k+re)/2,Q=Math.abs(re-k);for(let he of[k,re])f.box(en,.11,J-X,.075,s+r*.055,(X+J)/2,he);f.box(en,.11,.08,Q,s+r*.055,J,ce),f.box(Ct,.12,.06,Q+.12,s+r*.07,X,ce);let le=O(x),q=N(b);f.rounded(ge,.075,.34,.05,.02,s+r*.075,le,q),f.box(ge,.06,.04,.05,s+r*.045,le-.12,q),f.box(ge,.06,.04,.05,s+r*.045,le+.12,q),f.box(Qe,.14,.22,c*.92,s+r*.83,U-.11,R),f.box(ge,.05,.05,c+.12,s+r*.42,U+.07,R);for(let he of[-.38,-.19,0,.19,.38])f.box(Qe,.9,.05,.06,s+r*.42,U-.095,R+he*c);for(let he of[-.42,.42]){let ve=R+he*c;f.beam(Qe,[s+r*.03,U-.78,ve],[s+r*.85,U-.08,ve],.055,.055),f.box(ge,.12,.2,.15,s+r*.04,U-.8,ve)}if(P===0){let he=Tt(new ft(5.2,c*2.15),new Nt({map:Yi(),color:new Pe(v.a),transparent:!0,opacity:.22,blending:sn,depthWrite:!1,toneMapped:!1,side:vt}),s+r*2.6,.186,0);he.rotation.x=-Math.PI/2,he.name="shop-light-pool",he.layers.set(1),he.userData.noBounds=!0,i.add(he)}}f.box(Ct,.22,a+.28,.34,s-r*.015,.16+a/2,0),f.box(ge,.06,a+.2,.08,s+r*.1,.16+a/2,0),f.flush(i,"shop-detail")}function Le(i,e,t,n,s,o,r,a={}){return{kind:i,seed:e,height:t,x:n,y:s,z:o,rotY:r,...a}}function q_(i,e){let t=e.seed,n=e.x<0?e.w/2+.14:-e.w/2-.14,s=e.x<0?Math.PI/2:-Math.PI/2,o=e.d/2+.14,r=a=>Xt(i,a);switch(X_(i,e,t*10+1),e.id){case"L0":{r(Le("target",t+21,9,n,27.2,2.4,s,{frame:!0,frameColor:ie.cyan})),r(Le("vertical",t+22,13,n,14.2,-5.7,s)),r(Le("glyphTile",t+23,5.2,n,35.1,4.4,s)),r(Le("wide",t+24,3.6,-8,33.2,o+.25,0,{intensity:1.65})),r(Le("glyph",t+25,7.4,n,31.5,-6.25,s,{intensity:2,additive:!0}));break}case"L1":{r(Le("diamond",t+20,10.5,n,33.5,.5,s,{frame:!0,frameColor:ie.pink})),r(Le("wide",t+22,4.6,n,24.2,-2.2,s)),r(Le("glyphVertical",t+24,12,n,14.2,7,s,{additive:!0,intensity:2})),r(Le("wide",t+26,4,2,38.5,o+.1,0));break}case"L2":{r(Le("target",t+20,14,n,47.5,2,s,{frame:!0,frameColor:ie.cyan})),r(Le("vertical",t+22,20,n,25.5,-.8,s)),r(Le("glyphTile",t+24,7.8,n,60.5,3.4,s)),r(Le("wide",t+26,5.2,1,53.5,o+.12,0,{intensity:1.8})),r(Le("glyph",t+27,9,7.5,33.5,o+.4,0,{additive:!0}));break}case"L3":{r(Le("diamond",t+20,12.5,n,33.5,.5,s,{frame:!0,frameColor:ie.cyan})),r(Le("wide",t+22,4.7,n,22.4,-2,s)),r(Le("glyphTile",t+24,6,n,44,2.4,s)),r(Le("wide",t+26,4.2,-5,40.5,o+.1,0));break}case"L4":{r(Le("verticalNeon",t+20,22,n,54,0,s,{additive:!0,intensity:2.1})),r(Le("target",t+22,12,n,29,0,s,{frame:!0})),r(Le("wide",t+24,5.4,1,70,o+.12,0)),r(Le("glyphTile",t+26,7,8,50,o+.16,0));break}case"L5":{r(Le("target",t+20,10.5,n,39,-7,s)),r(Le("vertical",t+22,16,n,21,0,s)),r(Le("glyphVertical",t+24,13,n,44,6.3,s,{additive:!0})),r(Le("wide",t+26,4.2,-2,51.5,o+.1,0));break}case"L6":{r(Le("diamond",t+20,10.5,n,51,0,s)),r(Le("verticalNeon",t+22,17,n,31,0,s,{additive:!0})),r(Le("wide",t+24,5,0,63,o+.12,0));break}case"R0":{r(Le("vertical",t+21,17,n,26.8,.4,s,{frame:!0,frameColor:ie.pink})),r(Le("glyphTile",t+23,5.5,n,38.4,-2.6,s)),r(Le("wide",t+25,4.2,n,15.1,1.2,s,{intensity:1.75})),r(Le("target",t+27,8.8,-1.5,30.5,o+.12,0));break}case"R1":{r(Le("target",t+20,13,n,35.5,.5,s,{frame:!0,frameColor:ie.cyan})),r(Le("vertical",t+22,16,n,15.6,-.5,s)),r(Le("glyphTile",t+24,6.2,n,45.2,1.2,s)),r(Le("stripes",t+26,8.5,2.5,36.5,o+.12,0));break}case"R2":{r(Le("verticalNeon",t+20,25,n,46,-.5,s,{additive:!0,intensity:2.15})),r(Le("target",t+22,13,n,21,.5,s,{frame:!0,frameColor:ie.pink})),r(Le("glyphTile",t+24,8.5,n,65.8,.8,s)),r(Le("glyph",t+26,10,5.5,63.2,o+.3,0,{additive:!0})),r(Le("vertical",t+28,19,8.5,48,o+.15,0));break}case"R3":{r(Le("wide",t+20,5.8,n,39.5,0,s,{frame:!0,frameColor:ie.cyan})),r(Le("vertical",t+22,17,n,19,-6.6,s)),r(Le("target",t+24,9.5,n,49.2,.4,s)),r(Le("glyphVertical",t+26,13,n,21,6.5,s,{additive:!0})),r(Le("wide",t+28,4.6,0,51,o+.12,0));break}case"R4":{r(Le("vertical",t+20,25,n,53,0,s,{frame:!0,frameColor:ie.violet})),r(Le("target",t+22,13,n,28,.5,s)),r(Le("glyphTile",t+24,8,n,73,2,s)),r(Le("wide",t+26,5.4,0,59,o+.12,0)),r(Le("glyph",t+28,12,0,34,o+.35,0,{additive:!0}));break}case"R5":{r(Le("verticalNeon",t+20,22,n,42,0,s,{additive:!0,intensity:2.05})),r(Le("stripes",t+22,11,n,22.5,0,s)),r(Le("target",t+24,10.5,n,59,0,s)),r(Le("wide",t+26,4.4,0,55,o+.12,0));break}case"R6":{r(Le("wide",t+20,5.5,n,48,0,s,{frame:!0,frameColor:ie.pink})),r(Le("target",t+22,13,n,28,0,s)),r(Le("verticalNeon",t+24,19,n,62,0,s,{additive:!0})),r(Le("glyph",t+26,11,0,66,o+.3,0,{additive:!0}));break}default:break}}function Z_(i,e){let t=Kh(i,{...e,hasShops:!0,uvOffset:e.seed%7*.11});return q_(t,e),W_(t,e),t}function Fu(i,{face:e,side:t,w:n,d:s,center:o,width:r,height:a,canopyY:c,neonMat:l}){let u=e==="front"?3:2;if(e==="front"){let d=s/2;i.rounded(Ki,r+.5,a+.35,.14,.04,o,.74+a/2,d+.05);for(let p=0;p<=u;p++){let g=o-r/2+r*p/u;i.box(ge,.14,a,.18,g,.74+a/2,d+.14)}for(let p=0;p<u;p++){let g=o-r/2+r*(p+.5)/u;i.box(qh,r/u-.3,a-.35,.08,g,.74+(a-.35)/2+.06,d+.12),i.box(ge,.055,.55,.06,g+r/u*.28,.74+1.75,d+.17)}i.box(ge,r+.5,.2,.26,o,.74+a,d+.14),i.rounded(Ct,r+1.1,.18,.95,.05,o,c,d+.95/2-.02),i.box(l,r+.5,.055,.09,o,c-.11,d+.95-.08);for(let p of[-1,1])i.beam(ge,[o+p*(r/2+.35),c+.95,d+.02],[o+p*(r/2+.35),c+.1,d+.95*.82],.045,.045),i.box(l,.08,a*.6,.08,o+p*(r/2+.5),.74+a*.52,d+.08);i.rounded(ri,r+1.2,.58,.85,.04,o,.45,d+.4)}else{let d=t*n/2;i.rounded(Ki,.14,a+.35,r+.5,.04,d+t*.05,.74+a/2,o);for(let p=0;p<=u;p++){let g=o-r/2+r*p/u;i.box(ge,.18,a,.14,d+t*.14,.74+a/2,g)}for(let p=0;p<u;p++){let g=o-r/2+r*(p+.5)/u;i.box(qh,.08,a-.35,r/u-.3,d+t*.12,.74+(a-.35)/2+.06,g),i.box(ge,.06,.55,.055,d+t*.17,.74+1.75,g+r/u*.28)}i.box(ge,.26,.2,r+.5,d+t*.14,.74+a,o),i.rounded(Ct,.95,.18,r+1.1,.05,d+t*(.95/2-.02),c,o),i.box(l,.09,.055,r+.5,d+t*(.95-.08),c-.11,o);for(let p of[-1,1])i.beam(ge,[d+t*.02,c+.95,o+p*(r/2+.35)],[d+t*.95*.82,c+.1,o+p*(r/2+.35)],.045,.045),i.box(l,.08,a*.6,.08,d+t*.08,.74+a*.52,o+p*(r/2+.5));i.rounded(ri,.85,.58,r+1.2,.04,d+t*.4,.45,o)}}function $_(i){let e=oi();Fu(e,{face:"front",side:1,w:34,d:26,center:0,width:9.2,height:5.15,canopyY:6.15,neonMat:an(ie.cyan,2.2)}),Fu(e,{face:"side",side:-1,w:34,d:26,center:0,width:6.2,height:4.45,canopyY:5.55,neonMat:an(ie.violet,2)}),e.flush(i,"tower-lobby")}function K_(i){let t=oi();t.rounded(ge,5.6,.12,6,.045,0,22.34+.06,0);for(let s of[-1,1])for(let o of[-1,1])t.box(ge,.06,.9,.06,s*2.7,22.34+.57,o*2.9);t.box(ge,5.46,.05,.05,0,22.34+1,2.9),t.box(ge,5.46,.05,.05,0,22.34+1,-2.9),t.box(ge,.05,.05,5.86,2.7,22.34+1,0),t.box(ge,.05,.05,5.86,-2.7,22.34+1,0);let n=an(ie.amber,2);for(let s of[-1,1]){let o=s*3.6,r=s*4.6;t.box(ge,.075,3,.075,o,22.34+1.5,r),t.box(ge,.75,.045,.045,o,22.34+2.5,r),t.box(ge,.045,.045,.55,o,22.34+2.2,r),t.box(Qe,.16,.12,.16,o,22.34+.08,r);let a=s*5.5,c=-s*6;t.cylinder(ge,.05,.07,.7,6,a,22.34+.35,c),t.add(new at(.13,8,8),qa,a,22.34+.78,c)}t.box(n,4.6,.05,.06,0,22.34+.02,2.94),t.flush(i,"tower-crown")}function J_(i){let n=[{key:"base",x:18,z:-139,w:34,d:26,h:52,baseY:0,facade:5,neon:ie.cyan,accent:ie.pink,roof:"flat",seed:101,plinth:!0,trim:!1,towerTier:!0},{key:"mid",x:18,z:-140,w:24,d:20,h:34,baseY:52.34,facade:0,neon:ie.cyan,accent:ie.pink,roof:"flat",seed:102,plinth:!1,trim:!1,towerTier:!0},{key:"top",x:18,z:-141,w:13,d:14,h:22,baseY:86.68,facade:2,neon:ie.cyan,accent:ie.pink,roof:"antenna",seed:103,plinth:!1,trim:!1,mastHeight:13,roofNeon:!1,glowBeacon:!0,towerTier:!0}],s={};for(let d of n)s[d.key]=Kh(i,d);let o=s.base,r=s.mid,a=s.top;Xt(o,Le("diamond",301,13.2,-9.2,14.2,13.16,0,{frame:!0,frameColor:ie.cyan})),Xt(o,Le("glyphTile",302,8.5,-9,45.4,13.16,0)),Xt(o,Le("vertical",303,17.5,-8.9,30.5,13.2,0)),Xt(o,Le("target",304,15.2,8.9,40.8,13.16,0,{frame:!0,frameColor:ie.pink})),Xt(o,Le("data",305,11.4,8.9,25.8,13.16,0)),Xt(o,Le("wide",306,5.6,8.8,14.2,13.22,0)),Xt(o,Le("verticalNeon",311,22,-17.14,35,-1.5,Math.PI/2,{additive:!0,intensity:2.2})),Xt(o,Le("target",312,12,-17.14,14.5,5.4,Math.PI/2,{frame:!0})),Xt(o,Le("glyphTile",314,7,-17.14,17.8,-7.6,Math.PI/2)),Xt(o,Le("wide",313,4.6,-17.14,49,-5.2,Math.PI/2)),Xt(r,Le("vertical",321,19,-5.4,19,10.26,0,{frame:!0,frameColor:ie.cyan})),Xt(r,Le("target",322,10,6.6,25.5,10.22,0)),Xt(r,Le("data",323,8.5,6.6,12.6,10.22,0)),Xt(r,Le("glyphVertical",324,17,-12.14,18,1.6,Math.PI/2,{additive:!0,intensity:2.1})),Xt(r,Le("verticalNeon",325,17,12.14,18.5,1.6,-Math.PI/2,{additive:!0})),Xt(a,Le("verticalNeon",331,15.5,0,12,7.25,0,{additive:!0,intensity:2.3})),Xt(a,Le("glyphVertical",332,14.5,-6.64,11.8,0,Math.PI/2,{additive:!0,intensity:2.05})),Xt(a,Le("vertical",333,15,6.64,12,0,-Math.PI/2));let c=an(ie.cyan,2.5),l=an(ie.pink,2.2),h=an(ie.violet,2);for(let[d,p]of[[-16.85,13.12],[16.85,13.12],[-17.14,11.4],[-17.14,-11.4]])o.add(lt(.26,46,.2,c,d,28,p));o.add(lt(32,.22,.18,c,0,50.8,13.14)),o.add(lt(.18,46,.24,c,-17.12,28,0)),o.add(lt(.16,24,.22,l,16.95,32,12.5)),o.add(lt(.14,36,.2,l,.1,28,13.15));for(let[d,p]of[[-11.85,10.28],[11.85,10.28],[-12.14,8.2],[-12.14,-8.2]])r.add(lt(.22,31,.18,c,d,18,p));r.add(lt(22.5,.2,.16,l,0,32.6,10.28)),r.add(lt(.16,30,.2,h,-12.12,18,0));for(let[d,p]of[[-6.25,7.28],[6.25,7.28],[-6.64,5.8],[-6.64,-5.8]])a.add(lt(.18,21,.16,c,d,12,p));a.add(lt(11.8,.18,.15,l,0,21.2,7.28)),$_(o),K_(a);let f=$t(2872575,52,.08);f.position.set(18,102,-141),i.add(f);let u=$t(16728008,42,.065);return u.position.set(32,32,-126),i.add(u),{groups:s,x:18,z:-139}}function Q_(i,e,t,n,s="back"){let{w:o,d:r,h:a}=e,c=["target","diamond","vertical","wide","stripes","data","glyphTile","glyph"],l=Za(e),h=s==="far"?t.chance(.45)?1:0:t.chance(.65)?2:t.chance(.5)?1:0,f=(u,d)=>{let p=t.pick(c),g=$h(p,n+900),m=g.additive,y,b,_,x,P,E;if(u==="front"){let R=o*.58;if(y=Math.min(a*.26,R/g.aspect,14),y<4.5)return;b=t.range(4.5,Math.max(4.6,y)),_=t.range(-o*.25,o*.25),x=t.range(Math.max(b/2+8,a*.52),Math.max(b/2+9,a-b/2-3.5)),P=r/2+.16,E=0}else{let R=r*.58;if(y=Math.min(a*.27,R/g.aspect,15),y<4.5)return;b=t.range(4.5,Math.max(4.6,y)),_=l*(o/2+.16),x=t.range(Math.max(b/2+8,a*.5),Math.max(b/2+9,a-b/2-3.5)),P=t.range(-r*.22,r*.22),E=l*Math.PI/2}Xt(i,{kind:p==="glyph"&&!g.additive?"diamond":p,seed:n+900+d*17,height:b,x:_,y:x,z:P,rotY:E,additive:m,intensity:s==="far"?1.8:1.7,frame:s!=="far"&&d===0&&t.chance(.35),backing:s!=="far",flicker:.15})};h>=1&&f("front",0),h>=2&&f("side",1)}function j_(i){let e=Wt(20881223),t=[],n=[[-83,-18,34,28,96],[-104,-10,28,28,128],[-81,-54,32,28,84],[-107,-48,30,28,112],[-83,-91,34,30,102],[-103,-128,30,28,122],[-79,-137,30,26,86],[-92,-170,36,30,118],[-103,-210,34,30,132],[-70,-228,30,28,94],[-128,-84,32,30,140]],s=[[86,-18,34,30,102],[106,-38,32,28,122],[85,-56,32,28,90],[110,-88,32,30,132],[84,-106,32,28,104],[111,-140,34,30,126],[84,-155,34,30,112],[86,-196,32,28,124],[112,-214,38,32,140],[66,-226,30,28,90],[129,-24,30,28,136]],o=400;for(let[c,l,h,f,u]of[...n,...s])t.push({x:c,z:l,w:h,d:f,h:u,seed:o++,facade:e.int(0,7),roof:e.pick(["antenna","spire","block","block"]),neon:e.pick([ie.cyan,ie.pink,ie.violet,ie.blue]),accent:e.pick([ie.pink,ie.cyan,ie.amber]),trim:e.chance(.72),style:"back"});let r=[{z:-238,count:15,x0:-152,x1:152,hMin:46,hMax:112,style:"far"},{z:-274,count:15,x0:-170,x1:170,hMin:52,hMax:118,style:"far"},{z:-314,count:13,x0:-185,x1:185,hMin:58,hMax:132,style:"far"},{z:-358,count:11,x0:-200,x1:200,hMin:60,hMax:140,style:"far"}];for(let c of r)for(let l=0;l<c.count;l++){let h=c.count===1?.5:l/(c.count-1),f=c.x0+(c.x1-c.x0)*h+e.range(-8,8),u=e.range(20,34),d=e.range(20,30),p=1-.4*Math.exp(-Math.pow(f/88,2)),g=e.range(c.hMin,c.hMax)*p*(.94+.16*Math.cos(f*.02));t.push({x:f,z:c.z+e.range(-16,16),w:u,d,h:g,seed:o++,facade:e.int(0,7),roof:e.chance(.62)?e.pick(["antenna","spire"]):"block",neon:e.pick([ie.cyan,ie.pink,ie.violet,ie.amber,ie.blue]),accent:e.pick([ie.pink,ie.cyan,ie.amber]),trim:e.chance(.3),style:"far",mastHeight:e.range(8,18)})}let a=[];for(let c of t){let l=Kh(i,{...c,baseY:0,plinth:c.style!=="far",trim:c.trim&&c.style!=="far",cap:!0}),h=c.seed*13+5;if(c.style==="far"){if(e.chance(.35)){let f=["target","diamond","vertical","wide","glyphTile","glyphVertical"],u=e.pick(f),d=$h(u,h),p=Math.min(c.h*.24,c.w*.55/d.aspect,15);if(p>5){let g=u==="vertical"||u==="glyphVertical"?1.1:1,m=e.range(Math.max(p/2+12,c.h*.6),Math.max(p/2+13,c.h-p/2-3));Xt(l,{kind:u,seed:h,height:p*g,x:e.range(-c.w*.2,c.w*.2),y:m,z:c.d/2+.18,rotY:0,backing:!1,additive:d.additive,intensity:1.9,frame:!1})}}}else Q_(l,c,e,h,"back");a.push(l)}return a}function nv(i,e){let t={name:"WetRoadShader",uniforms:{color:{value:new Pe(396056)},tDiffuse:{value:null},textureMatrix:{value:new tt},uTime:{value:0},uFogColor:{value:e.color.clone()},uFogDensity:{value:e.density},uAsphalt:{value:new Pe(330260)},uReflectivity:{value:1.02}},vertexShader:ev,fragmentShader:tv},n=new ft(300,560),s=new Qr(n,{clipBias:.0028,textureWidth:768,textureHeight:384,color:527640,shader:t,multisample:0});s.rotation.x=-Math.PI/2,s.position.set(0,0,-110),s.name="WetRoad",s.renderOrder=1,s.camera.layers.set(0),i.add(s);let o=s.onBeforeRender,r=0;return s.onBeforeRender=function(a,c,l){(r++&1)!==1&&o.call(this,a,c,l)},vn((a,c)=>{s.material.uniforms.uTime.value=c}),s}function iv(i){let e=[],t=[],n=(a,c,l,h,f=e)=>{let u=new ft(a,c);u.rotateX(-Math.PI/2),u.translate(l,.014,h),f.push(u)};for(let a of[-8.75,8.75,0])for(let c=31;c>-145;c-=12)n(a===0?.14:.13,a===0?4.6:3.2,a,c);for(let a of[-16.9,16.9])n(.14,190,a,-52);for(let a=-15;a<=15;a+=2.1)n(1.05,5.4,a,6.15);for(let a=-15;a<=15;a+=2.1)n(1.05,4.8,a,22,t);n(16.3,.32,-8.45,9.35),n(16.3,.32,8.45,2.95),n(16.3,.32,-8.45,25,t),n(16.3,.32,8.45,19,t);let s=(a,c,l)=>{let h=fn(a,!1),f=new Nt({color:new Pe(...l),transparent:!0,opacity:c,depthWrite:!1,toneMapped:!1,fog:!0}),u=new G(h,f);u.renderOrder=2,i.add(u)};s(e,.16,[.44,.54,.7]),s(t,.085,[.36,.44,.58]);let o=ct(1120808,{roughness:.3,metalness:.8}),r=oi();for(let[a,c,l]of[[6.2,14.6,.48],[-4.2,-22,.52],[10.8,-48,.5],[-9.4,-78,.5]]){let h=Tt(new Fe(l,l,.025,24),o,a,.016,c);h.rotation.y=0,i.add(h),r.add(new ut(l+.055,.028,6,24),ge,a,.03,c,Math.PI/2,0,0);for(let[f,u]of[[-1,-1],[1,-1],[-1,1],[1,1]])r.cylinder(ge,.022,.022,.03,6,a+f*(l+.12),.031,c+u*(l+.12))}r.flush(i,"manhole-detail")}function sv(i){let t=new ft(17.7,242);zu(t,17.7/4.2,242/4.2);let n=Tt(t,no,-26.45,.16,-82);n.rotation.x=-Math.PI/2,n.name="pavement-left",i.add(n);let s=new ft(17.7,242);zu(s,17.7/4.2,242/4.2);let o=Tt(s,no,26.45,.16,-82);o.rotation.x=-Math.PI/2,o.name="pavement-right",i.add(o);let r=new Ce(.34,.27,242,1,.035),a=Tt(r,Yh,-17.62,.12,-82);a.name="kerb-left",i.add(a);let c=Tt(r,Yh,17.62,.12,-82);c.name="kerb-right",i.add(c);let l=oi();for(let f of[-17.62,17.62])for(let u=30;u>-200;u-=3.2)l.box(zt,.36,.012,.05,f,.259,u);for(let f of[-1,1]){let u=f*18;for(let d=28;d>-160;d-=18){l.box(Qe,.32,.03,.78,u,.175,d);for(let p=0;p<5;p++)l.box(zt,.26,.012,.065,u,.194,d-.28+p*.14)}}for(let f of[-1,1]){let u=f*18.55;for(let[d,p]of[[6.15,5.4],[22,4.8]]){l.box(Ki,.72,.012,p,u,.166,d);let g=Math.floor(p/.55);for(let m=0;m<g;m++){let y=d-p/2+p/(g+1)*(m+1);l.box(Yu,.5,.022,.09,u,.18,y)}}}let h=ct(132363,{roughness:.9});for(let[f,u]of[[20.8,-7.6],[9.6,-19.5],[18.5,-44]]){i.add(lt(1.5,.05,1.1,Qe,f,.19,u));for(let d=0;d<4;d++)i.add(lt(1.2,.012,.09,h,f,.218,u-.35+d*.23));l.rounded(ge,1.64,.06,1.24,.04,f,.18,u);for(let[d,p]of[[-1,-1],[1,-1],[-1,1],[1,1]])l.cylinder(ge,.04,.04,.035,6,f+d*.68,.222,u+p*.5)}l.flush(i,"pavement-detail")}function rv(i){let e=[],s=(c,l,h,f,u,d)=>{let p=new Ie(c,l,h);p.translate(f,u,d),e.push(p)},o=[{x:-17.82,a:29,b:24.4},{x:-17.82,a:19.6,b:8.9},{x:-17.82,a:3.4,b:-35},{x:-17.82,a:-42,b:-112},{x:17.82,a:29,b:24.4},{x:17.82,a:19.6,b:8.9},{x:17.82,a:3.4,b:-36},{x:17.82,a:-43,b:-116}];for(let c of o){let l=Math.max(c.a,c.b),h=Math.min(c.a,c.b),f=Math.abs(l-h),u=(l+h)/2;s(.065,.085,f,c.x,.18+1.02,u),s(.045,.055,f,c.x,.18+1.02*.56,u);let d=Math.max(1,Math.round(f/2.65));for(let p=0;p<=d;p++){let g=l-f*p/d;s(.09,1.02+.1,.09,c.x,.18+(1.02+.1)/2,g),s(.14,.07,.14,c.x,.18+1.02+.07,g),s(.18,.05,.18,c.x,.18+.025,g)}}let r=fn(e,!1),a=new G(r,Wu);i.add(a)}function ov(i,e,t,n,s=14282239,o=!0){let r=new nt;r.position.set(e,.16,t);let a=8.2,c=Tt(new Fe(.1,.15,a,8),Qe,0,a/2,0);r.add(c);let l=Tt(new Fe(.24,.34,.5,8),Qe,0,.25,0);r.add(l);let h=2.8,f=lt(h,.12,.16,Qe,n*h*.48,a-.22,0);f.rotation.z=n*-.12,r.add(f);let u=n*h*.98,d=lt(1.6,.12,.42,Qe,u,a-.52,0);r.add(d);let p=an(s,4);r.add(lt(1.35,.05,.3,p,u,a-.6,0));let g=lt(.22,.08,.22,an(ie.cyan,2.2),0,a+.02,0);r.add(g);let m=oi();m.rounded(ge,.78,.08,.78,.04,0,.04,0),m.cylinder(ge,.39,.39,.07,12,0,.085,0),m.cylinder(ge,.27,.27,.08,10,0,.53,0);for(let[b,_]of[[-1,-1],[1,-1],[-1,1],[1,1]])m.cylinder(ge,.045,.045,.07,6,b*.28,.105,_*.28);for(let[b,_]of[[1.35,.19],[3.15,.175],[5,.16],[6.85,.145]])m.cylinder(ge,_,_+.012,.14,10,0,b,0),m.cylinder(Ct,_-.035,_-.035,.03,10,0,b+.09,0);m.cylinder(ge,.17,.17,.18,10,0,a-.36,0),m.rounded(ge,.26,.42,.2,.03,0,1.25,.2),m.box(zt,.17,.035,.02,0,1.38,.3),m.box(zt,.17,.035,.02,0,1.28,.3),m.box(zt,.17,.035,.02,0,1.18,.3),m.box(zt,.045,.78,.045,0,.72,.18),m.beam(ge,[0,6.95,0],[n*1.55,7.86,0],.07,.07),m.beam(ge,[n*.15,7.72,0],[n*.75,7.9,0],.05,.05),m.box(ge,.08,.18,.48,u-n*.8,a-.52,0),m.box(ge,.08,.18,.48,u+n*.8,a-.52,0);for(let b=0;b<6;b++)m.box(zt,1.42,.07,.028,u,a-.455,-.15+b*.06);m.rounded(Xu,1.5,.1,.38,.035,u,a-.6,0),m.flush(r,"lamp-details");let y=$t(s,7.5,.55);if(y.position.set(u,a-.55,0),r.add(y),o){let b=Tt(new ft(10,10),new Nt({map:Yi(),color:new Pe(s),transparent:!0,opacity:.16,blending:sn,depthWrite:!1,toneMapped:!1}),u,.02,0);b.rotation.x=-Math.PI/2,b.name="lamp-light-pool",b.layers.set(1),b.userData.noBounds=!0,r.add(b)}return i.add(r),r}function Xa(i,e,t,n,s,o){let r=new nt;r.position.set(e,.16,t),r.rotation.y=n;let a=Tt(new Ce(1.22,2.12,.86,1,.07),qu,0,1.06,0);a.name="vending-body",r.add(a),r.add(Tt(new Ce(1.3,.1,.94,1,.035),Qe,0,2.14,0));let c=Hu(s),l=new Nt({map:c,color:new Pe(.92,.92,.92),toneMapped:!1});r.add(Tt(new ft(1.08,1.92),l,0,1.06,.435)),r.add(lt(1.12,.055,.05,an(o,3),0,2.12,.46)),r.add(lt(.05,1.8,.05,an(o,2.2),-.58,1.06,.44));let h=oi();h.rounded(Qe,1.3,.16,.94,.035,0,.08,0),h.rounded(ri,1.24,.06,.88,.02,0,.02,0);for(let d of[-1,1])for(let p of[-1,1])h.box(ge,.07,2,.07,d*.6,1.1,p*.415),h.box(ge,.16,.07,.16,d*.55,2.08,p*.37);for(let d of[-1,1])h.box(en,.06,1.94,.055,d*.56,1.06,.447);h.box(en,1.16,.065,.06,0,2.05,.447),h.box(en,1.16,.065,.06,0,.075,.447),h.rounded(Qe,1.2,.14,.1,.03,0,2.12,.42);for(let d of[-1,1]){h.box(en,.035,.66,.4,d*.622,.86,-.1);for(let p=0;p<5;p++)h.box(zt,.05,.065,.31,d*.645,.63+p*.115,-.1)}h.rounded(ge,.32,.19,.045,.02,-.26,.3,.47),h.box(zt,.14,.028,.02,-.31,.34,.497),h.box(zt,.06,.055,.02,-.17,.32,.497),h.box(an(o,2.2),.035,.028,.02,-.1,.36,.497),h.rounded(Ki,.58,.1,.17,.02,.18,.055,.48),h.box(ge,.62,.035,.055,.18,.115,.56),h.box(ge,.05,.1,.06,-.13,.07,.5),h.box(ge,.05,.1,.06,.49,.07,.5),h.rounded(ge,.34,.48,.16,.025,.32,1.5,-.45),h.box(zt,.04,1.72,.04,.32,.78,-.44),h.box(zt,.05,.08,.05,.32,.15,-.44),h.flush(r,"vending-details");let f=$t(o,3.6,.35);f.position.set(0,1.2,.7),r.add(f);let u=Tt(new ft(3.6,3),new Nt({map:Yi(),color:new Pe(o),transparent:!0,opacity:.2,blending:sn,depthWrite:!1,toneMapped:!1}),0,.03,1.6);return u.rotation.x=-Math.PI/2,u.name="vending-light-pool",u.layers.set(1),u.userData.noBounds=!0,r.add(u),i.add(r),r}function av(i){Xa(i,-19.35,2.1,.04,3,ie.cyan),Xa(i,-20.85,2.25,.03,6,ie.amber),Xa(i,19.25,-5,-.02,2,ie.cyan),Xa(i,20.6,-5.12,.02,5,ie.pink)}function lv(i){let e=ct(461845,{roughness:.6,metalness:.35}),t=[[[-24,23,3],[-9,13.5,2],[6,14.8,1],[30,27,-2]],[[-33,18,-38],[-17,10.5,-39],[4,11.2,-40],[27,17,-42]],[[-33,23,-74],[-12,12,-72],[10,12.6,-70],[27,21,-68]],[[16,8.8,-52],[10,7,-45],[-8,8.2,-40],[-24,16,-48]]];for(let n of t){let s=new hn(n.map(r=>new T(...r))),o=new An(s,36,.045,5,!1);i.add(new G(o,e))}}function cv(i){let e=Ou(),t=new Nt({map:e,toneMapped:!1,transparent:!0,side:vt,fog:!0,color:new Pe(.92,.92,.92)}),n=Tt(new ft(8.4,2.46),t,-12.8,8.2,-20.5);n.rotation.y=.04,n.name="street-sign-face",i.add(n);let s=-18.4,o=-20.65;i.add(Tt(new Fe(.12,.16,9.56,8),Qe,s,4.94,o));let r=oi();r.rounded(ri,.96,.16,.96,.045,s,.24,o),r.rounded(ge,.64,.1,.64,.03,s,.37,o),r.cylinder(ge,.19,.22,.15,10,s,.5,o);for(let[h,f]of[[-1,-1],[1,-1],[-1,1],[1,1]])r.cylinder(ge,.042,.042,.075,6,s+h*.24,.405,o+f*.24);for(let h of[2.2,4.4,6.6,8.7])r.cylinder(ge,.19,.2,.14,10,s,h,o);r.rounded(ge,.24,.36,.1,.02,s,1.32,o+.16),r.box(zt,.14,.035,.02,s,1.42,o+.22),r.box(zt,.14,.035,.02,s,1.3,o+.22);let a=-13.3,c=lt(10.5,.14,.2,Qe,a,9.62,o);i.add(c),r.box(ge,.16,.24,.3,a-5.25,9.62,o),r.box(ge,.16,.24,.3,a+5.25,9.62,o),r.beam(ge,[s,7.2,o],[-14.35,9.53,o],.11,.11),r.beam(ge,[s,8.75,o],[-16.35,9.55,o],.085,.085),r.box(Qe,8.55,.16,.14,-12.8,9.35,-20.76),r.box(Qe,8.55,.16,.14,-12.8,6.95,-20.76),r.box(Qe,1.7,.12,.14,-17.55,6.95,-20.76);for(let h of[-16.3,-12.8,-9.3])r.box(ge,.08,.3,.08,h,9.5,-20.7),r.box(ge,.44,.22,.28,h,9.62,o);r.box(ge,.08,2.2,.08,-17.05,7.85,-20.7);let l=an(14677759,2.2);for(let h of[-16.3,-12.8,-9.3])r.box(ge,.08,.12,.1,h,9.56,-20.5),r.rounded(Qe,.3,.1,.22,.03,h,9.52,-20.42),r.box(l,.22,.028,.14,h,9.465,-20.42);r.flush(i,"street-sign-gantry"),i.add(lt(8.45,.08,.1,an(ie.cyan,2),-12.8,6.93,-20.42))}function Zu(i,e){O_(),Zh.length=0;let t=new nt;t.name="city",i.add(t);let n=new wa(3233448,263694,1.15);n.name="city-hemi",t.add(n);let s=new Yr(5076223,1);s.name="city-key",s.position.set(-40,90,50),t.add(s);let o=new Yr(16732078,.55);o.name="city-fill",o.position.set(60,40,-40),t.add(o);let r=[[3727359,260,46,-22,6.5,3],[16731851,230,42,26,7,-3],[3837439,320,62,0,9,-42],[9202943,420,95,8,20,-105],[3598335,380,85,20,40,-122]];for(let[d,p,g,m,y,b]of r){let _=new ys(d,p,g,2);_.position.set(m,y,b),t.add(_)}nv(t,e),sv(t),iv(t),rv(t),av(t),lv(t),cv(t);let a={};for(let d of Y_)a[d.id]=Z_(t,d);let c=J_(t);j_(t);let l=[[-17.95,22,1,14545151,!0],[17.95,-1,-1,12577023,!0],[-17.95,-18,1,14873599,!1],[17.95,-32,-1,16767214,!1],[-17.95,-52,1,14086399,!1],[17.95,-72,-1,13101567,!1],[-17.95,-96,1,15005183,!1],[17.95,-118,-1,16767474,!1]];for(let[d,p,g,m,y]of l)ov(t,d,p,g,m,y);let h=[[4249855,56,.05,2,52,-135],[16728008,44,.045,25,30,-128],[3235839,90,.04,-10,28,-165],[3530239,30,.05,2,32,-62],[16729803,28,.04,33,34,-36],[16735054,22,.03,-32,38,-2],[3374335,150,.065,-8,28,-238],[16731333,78,.04,42,24,-228]];for(let[d,p,g,m,y,b]of h){let _=$t(d,p,g,{renderOrder:-1});_.position.set(m,y,b),t.add(_)}let f=Tt(new ft(11,3.78),xs(dr("NEO TOWER // 08","RAIN SIGNAL \xB7 STABLE"),{intensity:1.5,additive:!0,opacity:.9,flicker:.25,scan:.4,seed:41}),40,84,-128);f.rotation.y=-.2,t.add(f);let u=[[ie.cyan,-24,7.2,11,20,.16],[ie.pink,22,0,9,16,.14],[ie.cyan,-27,-18,12,22,.13],[ie.violet,22,-27,8,18,.12],[ie.cyan,-24,-52,12,24,.13],[ie.pink,22,-58,9,20,.12]];for(let[d,p,g,m,y,b]of u){let _=Tt(new ft(m,y),new Nt({map:Yi(),color:new Pe(d),transparent:!0,opacity:b,blending:sn,depthWrite:!1,toneMapped:!1}),p,.187,g);_.rotation.x=-Math.PI/2,_.layers.set(1),t.add(_)}return{group:t,primaryById:a,tower:c,collisionBoxes:Zh,streetLights:r,lights:{hemi:n,key:s,fill:o},materials:{pavementMat:no,darkMetal:Qe,facadeMats:Ya}}}var Gu,Ya,Vu,ri,Yh,Qe,ge,Ki,qa,Wu,no,Ct,en,zt,Xu,qh,Yu,qu,Vh,Zh,Wh,tb,nb,ib,Y_,ev,tv,$u=Lt(()=>{kt();_u();Ga();Va();qi();to();Gu=8,Ya=[],Vh=new Map,Zh=[];Wh=new Map;tb=new T,nb=new T,ib=new T;Y_=[{id:"L0",x:-41.5,z:-4,w:29,d:20,h:38,facade:4,neon:ie.cyan,accent:ie.pink,roof:"spire",seed:3,mastHeight:9},{id:"L1",x:-51,z:-20,w:32,d:22,h:42,facade:6,neon:ie.pink,accent:ie.cyan,roof:"block",seed:5},{id:"L2",x:-50,z:-53,w:30,d:26,h:66,facade:2,neon:ie.cyan,accent:ie.violet,roof:"antenna",seed:7,mastHeight:16},{id:"L3",x:-48,z:-91,w:30,d:28,h:48,facade:3,neon:ie.cyan,accent:ie.pink,roof:"block",seed:9},{id:"L4",x:-41,z:-128,w:30,d:26,h:80,facade:1,neon:ie.violet,accent:ie.cyan,roof:"spire",seed:11,mastHeight:18},{id:"L5",x:-38,z:-166,w:28,d:28,h:58,facade:5,neon:ie.pink,accent:ie.cyan,roof:"antenna",seed:13,mastHeight:14},{id:"L6",x:-36,z:-202,w:26,d:30,h:72,facade:0,neon:ie.cyan,accent:ie.pink,roof:"block",seed:15},{id:"R0",x:47,z:-2,w:30,d:20,h:42,facade:2,neon:ie.pink,accent:ie.cyan,roof:"spire",seed:4,mastHeight:11},{id:"R1",x:40,z:-25,w:28,d:24,h:50,facade:0,neon:ie.cyan,accent:ie.pink,roof:"block",seed:6},{id:"R2",x:42,z:-57,w:30,d:26,h:74,facade:6,neon:ie.cyan,accent:ie.pink,roof:"antenna",seed:8,mastHeight:17},{id:"R3",x:42,z:-89,w:30,d:26,h:58,facade:3,neon:ie.pink,accent:ie.cyan,roof:"block",seed:10},{id:"R4",x:50,z:-120,w:30,d:30,h:86,facade:1,neon:ie.violet,accent:ie.cyan,roof:"spire",seed:12,mastHeight:20},{id:"R5",x:41,z:-156,w:28,d:28,h:66,facade:4,neon:ie.pink,accent:ie.cyan,roof:"antenna",seed:14,mastHeight:15},{id:"R6",x:36,z:-192,w:28,d:30,h:76,facade:2,neon:ie.cyan,accent:ie.pink,roof:"spire",seed:16,mastHeight:18}];ev=`
  uniform mat4 textureMatrix;
  varying vec4 vUv;
  varying vec3 vWorldPos;

  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorldPos = world.xyz;
    vUv = textureMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,tv=`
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
`});function Ln(i,e={}){let{exclude:t=null,minCount:n=2,name:s="static-merged"}=e;i.updateWorldMatrix(!0,!0);let o=new tt().copy(i.matrixWorld).invert(),r=new Map;i.traverse(l=>{if(!l.isMesh||l.isInstancedMesh||l.children.length>0||l.userData.noMerge||t&&t(l))return;let h=l.material;if(!h||Array.isArray(h)||h.transparent||h.isShaderMaterial)return;let f=l.geometry;if(!f||!f.attributes.position||!f.attributes.normal||!f.attributes.uv||Object.keys(f.attributes).sort().length!==3||f.morphAttributes&&Object.keys(f.morphAttributes).length>0)return;let d=[h.uuid,l.layers.mask,l.renderOrder,f.index?"indexed":"plain"].join("|"),p=r.get(d);p||(p={material:h,layerMask:l.layers.mask,renderOrder:l.renderOrder,meshes:[]},r.set(d,p)),p.meshes.push(l)});let a=0,c=0;for(let l of r.values()){if(l.meshes.length<n)continue;let h=[],f=!1;for(let p of l.meshes){p.updateWorldMatrix(!0,!1);let g=new tt().multiplyMatrices(o,p.matrixWorld),m=p.geometry.clone();if(m.applyMatrix4(g),h.push(m),m.attributes.position.count>2e5){f=!0;break}}if(f)continue;let u=null;try{u=fn(h,!1)}catch(p){console.warn("[neon-rain] merge skipped:",p),u=null}if(!u){for(let p of h)p.dispose();continue}let d=new G(u,l.material);d.layers.mask=l.layerMask,d.renderOrder=l.renderOrder,d.name=s;for(let p of l.meshes)p.parent&&p.parent.remove(p),c++;i.add(d),a++}return{mergedGroups:a,removedMeshes:c}}function Ji(i){return i.traverse(e=>{e.userData.noMerge=!0}),i}var $a=Lt(()=>{kt();Va()});function fv(i,e){return new tt().compose(i,e,new T(1,1,1))}function n0(i,e,t){let n=(e+t)*.5,s=i.getPointAt(n),o=i.getTangentAt(n).normalize(),r=new rn().setFromUnitVectors(hv,o),a=i.getPointAt(t).distanceTo(i.getPointAt(e));return{p:s,q:r,len:a,tangent:o,matrix:fv(s,r)}}function Ve(i,e,t,n,s,o,r=.07){let a=new Ie(s,o,e.len+r);a.translate(t,n,0),a.applyMatrix4(e.matrix),i.push(a)}function ju(i,e,t,n,s,o=0,r=0,a=0){return(o||r||a)&&i.applyMatrix4(new tt().makeRotationFromEuler(new Rn(o,r,a))),i.translate(t,n,s),i.applyMatrix4(e.matrix),i}function Ge(i,e,t,n,s,o,r,a,c=0,l=0,h=0){i.push(ju(new Ie(o,r,a),e,t,n,s,c,l,h))}function i0(i,e,t,n,s,o,r,a,c,l=1,h=0,f=0,u=0){i.push(ju(new Ce(o,r,a,l,c),e,t,n,s,h,f,u))}function ja(i,e,t,n,s,o,r,a=0){let c=new Ie(s,o,r);a&&c.rotateY(a),c.translate(e,t,n),i.push(c)}function mi(i,e,t,n){if(!e.length)return null;let s=new G(fn(e,!1),t);return n&&(s.name=n),i.add(s),s}function Ee(i,e,t,n,s,o=0,r=0,a=0,c=0,l=0,h=0){let f=new G(new Ie(t,n,s),e);return f.position.set(o,r,a),f.rotation.set(c,l,h),i.add(f),f}function dn(i,e,t,n,s,o,r=1,a=0,c=0,l=0,h=0,f=0,u=0){let d=new G(new Ce(t,n,s,r,o),e);return d.position.set(a,c,l),d.rotation.set(h,f,u),i.add(d),d}function Ju(i,e,t,n,s=4,o=32,r=!1){let a=new hn(t,r,"catmullrom",.25),c=new G(new An(a,o,n,s,r),e);return i.add(c),c}function uv(i,e,t,n,s,o=4,r=3){let a=Math.min(t,i,e),c=[],l=[{cx:i-a,cy:n+e-a,a0:0,a1:Math.PI/2},{cx:-i+a,cy:n+e-a,a0:Math.PI/2,a1:Math.PI},{cx:-i+a,cy:n-e+a,a0:Math.PI,a1:Math.PI*1.5},{cx:i-a,cy:n-e+a,a0:Math.PI*1.5,a1:Math.PI*2}];for(let h=0;h<4;h++){let f=l[h];for(let m=0;m<=o;m++){let y=f.a0+(f.a1-f.a0)*m/o;c.push(new T(f.cx+Math.cos(y)*a,f.cy+Math.sin(y)*a,s))}let u=l[(h+1)%4],d=c[c.length-1],p=u.cx+Math.cos(u.a0)*a,g=u.cy+Math.sin(u.a0)*a;for(let m=1;m<r;m++){let y=m/r;c.push(new T(d.x+(p-d.x)*y,d.y+(g-d.y)*y,s))}}return c}function Ja(i,e,t,n,s,o,r,a,c=64){let l=uv(t,n,s,o,r,4,3),h=new hn(l,!0,"catmullrom",.1),f=new G(new An(h,c,a,4,!0),e);return i.add(f),f}function dv(i,e,t,n=80){let s=[];for(let o=0;o<=n;o++){let r=o/n;i.getPointAt(r,Ka),i.getTangentAt(r,Ku).normalize(),Jh.crossVectors(Qu,Ku).normalize(),s.push(new T(Ka.x+Jh.x*e,Ka.y+t,Ka.z+Jh.z*e))}return new hn(s,!1,"catmullrom",.2)}function Pi(i,e,t,n,s,o,r=100){let a=dv(e,t,n,r),c=new An(a,r,s,5,!1),l=new G(c,o);return i.add(l),l}function pr(i,e){let t=i.getPointAt(e),n=i.getTangentAt(e).normalize(),s=new T().crossVectors(Qu,n).normalize(),o=new T().crossVectors(n,s).normalize(),r=new tt().makeBasis(s,o,n);return{p:t,side:s,up:o,tangent:n,quaternion:new rn().setFromRotationMatrix(r),matrix:new tt().makeTranslation(t.x,t.y,t.z).multiply(r)}}function pv(){let t=Pn(1024,160),n=t.getContext("2d"),s=n.createLinearGradient(0,0,0,160);s.addColorStop(0,"#081524"),s.addColorStop(.5,"#050d19"),s.addColorStop(1,"#03070f"),n.fillStyle=s,n.fillRect(0,0,1024,160),n.fillStyle="#0a1322",n.fillRect(0,0,1024,14),n.fillRect(0,144,1024,16),n.fillStyle="rgba(255,255,255,0.14)",n.fillRect(0,14,1024,2),n.fillStyle="rgba(120,180,230,0.22)",n.fillRect(0,17,1024,1),n.fillStyle="rgba(150,215,255,0.16)",n.fillRect(18,20,988,2),n.fillStyle="rgba(2,8,16,0.85)";for(let c=0;c<=9;c++){let l=24+c*108.44444444444444;n.fillRect(l-2,18,4,122)}let o=9,r=24,a=(1024-r*2)/o;for(let c=0;c<o;c++){let l=r+c*a+7,h=24,f=a-14,u=110,d=c%3!==1;if(n.save(),ot(n,l-2,h-2,f+4,u+4,13),n.fillStyle="rgba(2,7,14,0.9)",n.fill(),n.restore(),ot(n,l,h,f,u,11),d){let g=n.createLinearGradient(0,h,0,h+u);g.addColorStop(0,"#f6ead6"),g.addColorStop(.38,"#d9efff"),g.addColorStop(.72,"#7fbbe6"),g.addColorStop(1,"#27527f"),n.fillStyle=g,n.fill()}else{let g=n.createLinearGradient(0,h,0,h+u);g.addColorStop(0,"#0c1c30"),g.addColorStop(.55,"#0a1729"),g.addColorStop(1,"#050c17"),n.fillStyle=g,n.fill()}n.save(),ot(n,l+2,h+2,f-4,u-4,9),n.clip();let p=n.createLinearGradient(0,h,0,h+18);p.addColorStop(0,d?"rgba(255,255,255,0.55)":"rgba(100,150,200,0.1)"),p.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=p,n.fillRect(l+4,h+2,f-8,18),n.strokeStyle=d?"rgba(9,22,38,0.55)":"rgba(80,130,180,0.22)",n.lineWidth=2,n.beginPath(),n.moveTo(l+6,h+20),n.lineTo(l+f-6,h+20),n.stroke();for(let g=0;g<4;g++){let m=l+f*(.16+g*.23);n.beginPath(),n.arc(m,h+26,4,0,Math.PI*2),n.stroke()}n.save(),n.globalAlpha=d?.1:.05,n.fillStyle="#ffffff",n.beginPath(),n.moveTo(l+f*.1,h),n.lineTo(l+f*.38,h),n.lineTo(l+f*.08,h+u),n.lineTo(l-f*.2,h+u),n.closePath(),n.fill(),n.beginPath(),n.moveTo(l+f*.55,h),n.lineTo(l+f*.66,h),n.lineTo(l+f*.34,h+u),n.lineTo(l+f*.23,h+u),n.closePath(),n.fill(),n.restore(),n.fillStyle=d?"rgba(18,42,68,0.42)":"rgba(3,9,17,0.75)";for(let g=0;g<3;g++){let m=l+f*(.22+g*.28);ot(n,m-17,h+u*.62,34,u*.42,9),n.fill()}if(d){n.fillStyle="rgba(6,14,26,0.72)";let g=l+f*(.25+c%4*.14);n.beginPath(),n.arc(g,h+u*.52,10,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(g-15,h+u*.62),n.quadraticCurveTo(g-12,h+u*.57,g-7,h+u*.6),n.lineTo(g+7,h+u*.6),n.quadraticCurveTo(g+12,h+u*.57,g+15,h+u*.62),n.lineTo(g+17,h+u*1.02),n.lineTo(g-17,h+u*1.02),n.closePath(),n.fill(),n.fillStyle="rgba(8,18,32,0.35)",n.beginPath(),n.arc(g+f*.3,h+u*.58,7,0,Math.PI*2),n.fill(),n.fillRect(g+f*.3-9,h+u*.64,18,u*.36)}c%4===2&&(n.fillStyle="rgba(90,220,255,0.25)",n.fillRect(l+f*.62,h+u*.34,f*.16,3)),n.restore(),n.strokeStyle="rgba(5,12,22,0.92)",n.lineWidth=4,ot(n,l,h,f,u,11),n.stroke(),n.fillStyle="rgba(6,14,24,0.65)",n.fillRect(l+f*.5-1.5,h+3,3,u-6),n.strokeStyle="rgba(125,188,233,0.35)",n.lineWidth=2,ot(n,l,h,f,u,11),n.stroke(),n.fillStyle="rgba(255,255,255,0.45)",n.fillRect(l+6,h+6,f*.28,3),n.fillStyle="rgba(160,230,255,0.4)",n.fillRect(l+4,h+u-5,f-8,2),d&&(n.fillStyle=c%2?"rgba(255,190,90,0.8)":"rgba(130,240,255,0.8)",n.fillRect(l+f-10,h+u-11,4,3))}return In(t)}function mv(i,e={}){let{track:t=!0,train:n=!0}=e,s=new hn([new T(-58,17.6,4),new T(-44,16,-14),new T(-33,14.6,-34),new T(-24,13.6,-53),new T(-17,12.7,-72),new T(-11,11.9,-94),new T(-6,11.3,-118),new T(-2.5,10.9,-136)],!1,"catmullrom",.35);s.arcLengthDivisions=360;let o=s.getLength(),r={deck:ct(1581619,{roughness:.42,metalness:.62}),rail:ct(2569289,{roughness:.3,metalness:.86}),support:ct(1120811,{roughness:.55,metalness:.45}),edge:ct(2767445,{roughness:.34,metalness:.8}),conduit:ct(726050,{roughness:.65,metalness:.35}),warning:ct(13211710,{roughness:.55,metalness:.2,emissive:4860928,emissiveIntensity:.35}),sensor:gt(9433855,1.7)},a=null,c=null;if(t){let l=[],h=[],f=[],u=[],d=[],p=[],g=[],m=[],b=[-1.25,0,1.25];for(let R=0;R<64;R++){let w=n0(s,R/64,(R+1)/64),z=w.len/2;Ve(l,w,0,-.27,4.2,.54,.1),Ve(l,w,0,-.92,1.55,.9,.08),Ve(l,w,-2.06,.12,.17,.58,.04),Ve(l,w,2.06,.12,.17,.58,.04),Ve(l,w,0,-1.3,2.04,.09,.06),Ve(l,w,-.8,-.96,.06,.58,.05),Ve(l,w,.8,-.96,.06,.58,.05),Ve(l,w,-.69,-.48,.25,.16,.06),Ve(l,w,.69,-.48,.25,.16,.06),Ve(f,w,-2.13,-.58,.16,.13,.05),Ve(f,w,2.13,-.58,.16,.13,.05),Ve(f,w,-2.06,.48,.25,.1,.06),Ve(f,w,2.06,.48,.25,.1,.06),Ve(l,w,-1.95,-.43,.26,.12,.05),Ve(l,w,1.95,-.43,.26,.12,.05),Ve(f,w,-2.06,.97,.055,.055,.05),Ve(f,w,2.06,.97,.055,.055,.05),Ve(f,w,-2.06,.74,.042,.042,.05),Ve(f,w,2.06,.74,.042,.042,.05);let v=(R%2===0?-1:1)*w.len*.25;for(let S of[-1,1])Ge(f,w,S*2.06,.73,v,.06,.54,.06);for(let S of b){let H=S===0?.14:.16;Ve(h,w,S,.018,.3,.04,.04),Ve(h,w,S,.035,H,.08,.06);for(let U of[-1,1]){let B=S+U*(S===0?.105:.115);Ge(f,w,B,.034,0,.075,.055,.14),Ge(f,w,B,.07,0,.035,.02,.035)}}Ve(u,w,-1.5,-.66,.76,.06,.05),Ve(u,w,-1.87,-.79,.05,.26,.05),Ve(u,w,-1.13,-.79,.05,.26,.05);for(let S of[-1.68,-1.48,-1.29])Ve(u,w,S,-.59,.1,.075,.05);if(Ve(u,w,1.55,-.63,.12,.12,.05),R%4===0&&(Ve(f,w,-1.5,-.73,.88,.05,.12),Ve(f,w,1.55,-.63,.19,.04,.14)),R%8===0&&(Ge(f,w,0,.012,-z,4.02,.035,.34),Ge(u,w,0,.02,-z,4.02,.012,.06),Ge(f,w,0,-.92,-z,1.66,.12,.14),Ge(u,w,-2.14,-.32,-z,.02,.5,.08),Ge(u,w,2.14,-.32,-z,.02,.5,.08)),R%16===7){let S=R%32===7?-1:1,H=S*2.5;Ge(g,w,S*2.33,-.04,0,.34,.72,1.34),Ge(f,w,H+S*.01,-.04,0,.025,.58,1.12),Ge(u,w,H+S*.025,.11,-.2,.012,.26,.52);for(let U=0;U<4;U++)Ge(f,w,H+S*.035,.02+U*.065,-.2,.014,.025,.46);Ge(u,w,H+S*.03,-.06,.28,.012,.44,.022),Ge(f,w,H+S*.035,-.08,.2,.015,.12,.035),Ge(d,w,H+S*.035,-.26,.28,.012,.13,.36),Ge(p,w,H+S*.035,.25,.44,.02,.06,.1),Ge(u,w,S*2.02,-.45,.5,.1,.28,.1),Ge(f,w,S*2.43,.35,0,.2,.05,1.4),Ge(f,w,S*2.43,-.4,0,.2,.05,1.4)}R%8===0&&Ge(p,w,-1.86,.08,z*.5,.16,.03,.28)}a=new G(fn(l,!1),r.deck),a.name="guideway-deck",i.add(a);let _=new G(fn(h,!1),r.rail);_.name="guideway-rails",i.add(_),mi(i,f,r.edge,"guideway-edge-beams"),mi(i,u,r.conduit,"guideway-conduits"),mi(i,d,r.warning,"guideway-warning-boxes"),mi(i,p,r.sensor,"guideway-marker-lights");let x=gt(ie.cyan,2.7),P=gt(ie.blue,2.4);Pi(i,s,-2.1,-.38,.085,x,96),Pi(i,s,2.1,-.38,.085,x,96),Pi(i,s,0,-1.45,.11,P,80);for(let R of[.17,.32,.47,.61,.74,.86]){let w=pr(s,R),z=w.p.y-1.2,v=new Ie(1,z,1);v.translate(w.p.x,z/2,w.p.z),g.push(v);let S=new Ce(1.06,Math.max(1,z-.6),1.06,1,.12);S.translate(w.p.x,z/2,w.p.z),m.push(S);let H=new Ce(1.36,.6,1.36,1,.1);H.translate(w.p.x,z-.3,w.p.z),m.push(H);let U=new Ce(1.5,.42,1.5,1,.1);U.translate(w.p.x,.66,w.p.z),m.push(U),ja(f,w.p.x,.9,w.p.z,1.74,.06,1.74);for(let O of[-1,1])for(let K of[-1,1])ja(f,w.p.x+O*.68,.955,w.p.z+K*.68,.12,.1,.12);for(let O of[-1,1])Ge(f,w,O*.62,1.02,0,.12,.3,.42),Ge(f,w,0,1.02,O*.62,.42,.3,.12);let B=new Ie(5,.5,.95);B.applyQuaternion(w.quaternion),B.translate(w.p.x,z-.1,w.p.z),g.push(B);let C=new Ie(1.9,.45,1.9);C.translate(w.p.x,.22,w.p.z),g.push(C),i0(m,w,0,z+.12,0,5.28,.3,1.16,.09,1);for(let O of[-1,1])i0(m,w,O*1.45,z+.42,0,.5,.56,.86,.07,1);for(let O of[-2.3,0,2.3])Ge(g,w,O,z+.27,0,.12,.08,1.1);for(let O of[-1,1]){Ge(f,w,O*2.56,z-.12,0,.07,.42,.94);for(let K of[-.32,.32])Ge(f,w,O*2.605,z-.12,K,.02,.08,.08)}for(let O of[-1,1])Ge(f,w,O*.96,z-.68,0,1.3,.14,.22,0,0,O*.78);for(let O=3.2;O<z-1.6;O+=3.2){let K=new Ce(1.16,.16,1.16,1,.05);K.translate(w.p.x,O,w.p.z),m.push(K)}let D=z-1.4,N=1.25;if(D>N+.6){for(let O of[-1,1])Ge(f,w,-.68,(N+D)/2,O*.22,.05,D-N,.05);for(let O=N+.25;O<D;O+=.5)Ge(f,w,-.68,O,0,.04,.045,.46);for(let O of[N+.1,(N+D)/2,D-.1])for(let K of[-1,1])Ge(u,w,-.6,O,K*.22,.18,.06,.06)}Ge(u,w,.57,2.1,0,.04,.66,.62),Ge(d,w,.64,2.1,0,.14,.46,.54);for(let O of[-.14,0,.14])Ge(u,w,.72,2.1+O,0,.012,.075,.54);Ge(p,w,.74,2.44,.18,.02,.07,.12),Ge(f,w,.735,1.94,-.2,.025,.18,.05)}let E=new G(fn(g,!1),r.support);E.name="guideway-supports",i.add(E),mi(i,m,r.support,"guideway-supports-chamfer")}if(n){c=new nt,c.name="maglev-train",i.add(c);let l=new At({color:15397887,roughness:.3,metalness:.25,emissive:9090286,emissiveIntensity:.82}),h=new At({color:12176358,roughness:.3,metalness:.3,emissive:5010360,emissiveIntensity:.58}),f=ct(1516085,{roughness:.35,metalness:.7}),u=new Nt({map:pv(),color:new Pe(1.7,1.7,1.7),toneMapped:!1,side:vt}),d=gt(3116543,2.5),p=gt(ie.cyan,2.8),g=gt(15924223,4.5),m=gt(16720952,4.2),y=ct(10335184,{roughness:.26,metalness:.9}),b=new Ce(2.9,2.92,10.6,4,.5),_=new Ce(1.2,.24,3.1,2,.1),x=new ft(8.9,.82),P=new ft(9.5,.17),E=new ft(9.5,.06),R=new at(1,20,14),w=new at(.12,10,8),z=new Ie(1.6,.06,8.2),v=10.6,S=12.1,H=4,U=[],B=new ut(.15,.022,5,16),C=new at(.12,10,7);for(let K=0;K<H;K++){let F=new nt,fe=K===0,k=K===H-1,re=new G(b,K%2===0?l:h);re.position.y=1.82,F.add(re);let X=new G(new Ie(2.5,.35,9.4),f);X.position.set(0,.34,0),F.add(X);let J=new G(_,f);J.position.y=3.38,F.add(J);let ce=new G(new Ie(.34,.15,2.2),f);ce.position.set(0,3.58,-.2),F.add(ce);for(let q of[-1,1]){let he=new G(x,u);he.position.set(q*1.455,2.02,0),he.rotation.y=q*Math.PI/2,F.add(he);let ve=new G(P,d);ve.position.set(q*1.462,1.05,0),ve.rotation.y=q*Math.PI/2,F.add(ve);let $=new G(E,p);$.position.set(q*1.462,.91,0),$.rotation.y=q*Math.PI/2,F.add($),Ee(F,y,.045,.06,8.96,q*1.468,2.45,0),Ee(F,y,.06,.055,8.96,q*1.474,1.585,0);for(let M of[-4.3,-1.45,.25,1.6,4.3])Ee(F,y,.045,.86,.055,q*1.466,2.02,M);Ee(F,f,.02,.028,9.2,q*1.456,1.44,0),Ee(F,f,.02,.028,9.2,q*1.456,2.82,0);for(let M of[-3,2.9]){for(let ee of[-1,1])Ee(F,y,.045,2.26,.055,q*1.466,1.94,M+ee*.51);Ee(F,y,.05,.08,1.08,q*1.468,3.06,M),Ee(F,y,.05,.05,1.06,q*1.47,.825,M),Ee(F,f,.016,.03,.98,q*1.462,1.24,M),Ee(F,p,.022,.03,.62,q*1.476,3.13,M);for(let ee of[-1,1])Ee(F,y,.028,.52,.028,q*1.48,1.72,M+ee*.68)}for(let M of[-3.75,-1.25,1.25,3.75])Ee(F,f,.018,.3,.05,q*1.258,.34,M);Ee(F,y,.022,.035,9.28,q*1.27,.505,0),Ee(F,f,.03,.065,9.32,q*1.265,.17,0)}let Q=new G(z,p);Q.position.set(0,.18,0),F.add(Q);for(let q of[-1,1]){Ee(F,f,.06,.1,8.72,q*1.275,.135,0),Ee(F,y,.02,.03,8.2,q*1.31,.2,0);for(let he of[-3.2,3.2])dn(F,f,.3,.22,1.55,.05,1,q*1.06,.26,he),Ee(F,y,.32,.03,.08,q*1.06,.16,he+.55),Ee(F,p,.03,.035,.42,q*1.285,.25,he)}for(let q of[-1,1])for(let he of[-3,2.9]){let ve=new G(new Ie(.02,2.3,.04),f);ve.position.set(q*1.46,1.95,he),F.add(ve)}for(let q of[-2.35,2.45]){dn(F,f,1.38,.1,1.72,.04,1,0,3.31,q),dn(F,f,1.18,.3,1.5,.09,2,0,3.47,q);for(let he of[-1,1])for(let ve=0;ve<4;ve++)Ee(F,f,.02,.028,.92,he*.598,3.39+ve*.058,q);for(let he of[-1,1])for(let ve=0;ve<3;ve++)Ee(F,f,.82,.02,.03,0,3.39+ve*.055,q+he*.77);Ee(F,y,.32,.025,.44,0,3.63,q+.3),Ee(F,f,.24,.035,.18,0,3.635,q-.34)}for(let q of[-1,1]){Ee(F,f,.055,.06,8.9,q*.72,3.335,0);for(let he of[-3.4,-.8,1.8,3.9])Ee(F,y,.11,.035,.1,q*.72,3.37,he)}Ee(F,y,.2,.05,.32,.34,3.33,4.05),Ee(F,f,.04,.5,.16,.34,3.6,4.05),Ee(F,p,.05,.04,.08,.34,3.87,4.05),Ee(F,y,.18,.045,.26,-.3,3.325,-4.1),Ee(F,f,.035,.42,.14,-.3,3.56,-4.1);let le=new G(C,f);if(le.position.set(.3,3.4,3.65),le.scale.y=.55,F.add(le),!fe){dn(F,f,1.94,2.16,.68,.14,2,0,1.92,5.64);for(let q of[5.42,5.64,5.86])dn(F,f,2,2.22,.06,.1,1,0,1.92,q);dn(F,f,2.16,2.62,.1,.12,1,0,1.84,5.31),dn(F,f,.52,.38,.36,.1,1,0,.58,5.36),Ee(F,y,.2,.16,.24,0,.55,5.74);for(let q of[-1,1])Ee(F,f,.05,.05,.34,q*.22,.58,5.46)}if(!k){dn(F,f,1.94,2.16,.68,.14,2,0,1.92,-5.64);for(let q of[-5.42,-5.64,-5.86])dn(F,f,2,2.22,.06,.1,1,0,1.92,q);dn(F,f,2.16,2.62,.1,.12,1,0,1.84,-5.31),dn(F,f,.52,.38,.36,.1,1,0,.58,-5.36),Ee(F,y,.2,.16,.24,0,.55,-5.74);for(let q of[-1,1])Ee(F,f,.05,.05,.34,q*.22,.58,-5.46)}if(fe){let q=new G(R,l);q.scale.set(1.45,1.46,2.1),q.position.set(0,1.82,5.35),F.add(q),Ja(F,f,1.452,1.462,.5,1.82,4.72,.022,60),Ja(F,y,1.456,1.466,.5,1.82,4.66,.01,60);let he=new G(new ft(1.65,.5),u);he.position.set(0,2.35,7.41),he.rotation.x=-.28,F.add(he);let ve=new nt;ve.position.set(0,2.35,7.41),ve.rotation.x=-.28,F.add(ve),Ee(ve,y,1.82,.06,.055,0,.285,.02),Ee(ve,y,1.82,.06,.055,0,-.285,.02);for(let $ of[-1,1])Ee(ve,y,.06,.62,.055,$*.88,0,.02);Ee(ve,f,.05,.58,.04,0,0,.025),Ee(ve,f,.62,.028,.03,-.24,-.16,.06,0,0,.28),Ee(ve,f,.08,.05,.04,.1,-.2,.05);for(let $ of[-1,1]){dn(F,f,.36,.3,.16,.09,1,$*.82,1.22,7.28);let M=new G(B,y);M.position.set($*.82,1.22,7.39),F.add(M),Ee(F,p,.28,.025,.035,$*.82,1.06,7.14);let ee=new G(w,g);ee.position.set($*.82,1.22,7.35),F.add(ee);let de=$t(13628415,2.6,.8);de.position.set($*.82,1.22,7.5),F.add(de)}dn(F,f,.84,.2,.22,.06,1,0,.87,6.9);for(let $=0;$<3;$++)Ee(F,y,.64,.022,.035,0,.8+$*.058,7.025);Ee(F,f,.03,.16,.05,0,.87,7.02),dn(F,f,.5,.34,.56,.1,1,0,.58,6.46),Ee(F,y,.18,.14,.22,0,.55,6.82);for(let $ of[-1,1])Ee(F,f,.05,.05,.34,$*.2,.58,6.55)}if(k){let q=new G(R,l);q.scale.set(1.45,1.46,2.1),q.position.set(0,1.82,-5.35),F.add(q),Ja(F,f,1.452,1.462,.5,1.82,-4.72,.022,60),Ja(F,y,1.456,1.466,.5,1.82,-4.66,.01,60);for(let he of[-1,1]){dn(F,f,.36,.3,.16,.09,1,he*.84,1.28,-7.28);let ve=new G(B,y);ve.position.set(he*.84,1.28,-7.39),F.add(ve),Ee(F,m,.28,.025,.035,he*.84,1.1,-7.16);let $=new G(w,m);$.position.set(he*.84,1.28,-7.36),F.add($);let M=$t(16722493,2.3,.75);M.position.set(he*.84,1.28,-7.5),F.add(M)}dn(F,f,.84,.2,.22,.06,1,0,.84,-6.9);for(let he=0;he<3;he++)Ee(F,y,.64,.022,.035,0,.77+he*.058,-7.025);Ee(F,m,.5,.035,.04,0,2.45,-7.25),dn(F,f,.5,.34,.56,.1,1,0,.58,-6.46),Ee(F,y,.18,.14,.22,0,.55,-6.82);for(let he of[-1,1])Ee(F,f,.05,.05,.34,he*.2,.58,-6.55)}Ln(F,{name:"train-car"}),c.add(F),U.push(F)}let D=(K,F)=>{let fe=pi(F/o,5e-4,.9995),k=pr(s,fe);K.position.copy(k.p).addScaledVector(k.up,.16),K.quaternion.copy(k.quaternion)},N={offset:84,speed:8.5},O=K=>{let F=o+H*S+26,fe=(N.offset+K*N.speed)%F-12;for(let k=0;k<H;k++){let re=fe-k*S,X=re>4&&re<o-4;U[k].visible=X,X&&D(U[k],re)}};O(0),vn((K,F)=>O(F))}if(t){let l=new G(new ft(6.4,2.2),xs(dr("MAGLEV // LINE 08","CPT HARBOR \xB7 4 MIN"),{intensity:1.5,additive:!0,opacity:.9,flicker:.22,scan:.3,seed:72}));l.position.set(-23.6,10.45,-53.6),l.rotation.y=Math.PI/2+.08,l.renderOrder=2,l.layers.set(1),i.add(l)}return{curve:s,length:o,train:c,guideway:a}}function gv(i){let e=new hn([new T(61,11.5,-5),new T(49,10.9,-22),new T(38,10.3,-39),new T(27,9.8,-55),new T(15,9.35,-69),new T(1,8.95,-82),new T(-16,8.58,-93),new T(-34.6,8.18,-101.2)],!1,"catmullrom",.3);e.arcLengthDivisions=360;let t=e.getLength(),n=72,s=ct(1318963,{roughness:.34,metalness:.78}),o=ct(1845822,{roughness:.45,metalness:.58}),r=ct(2833753,{roughness:.3,metalness:.83}),a=ct(660256,{roughness:.62,metalness:.35}),c=ct(1252912,{roughness:.55,metalness:.45}),l=ct(13211710,{roughness:.55,metalness:.2,emissive:4860928,emissiveIntensity:.35}),h=new Ci({color:9164543,roughness:.06,metalness:.15,transparent:!0,opacity:.18,side:vt,depthWrite:!1,emissive:995670,emissiveIntensity:.8}),f=[],u=[],d=[],p=[],g=[],m=[],y=[],b=[],_=[];for(let D=0;D<n;D++){let N=n0(e,D/n,(D+1)/n);if(Ve(f,N,0,-.16,3.7,.3,.08),Ve(f,N,0,3.08,3.35,.2,.08),Ve(u,N,-1.66,1.48,.072,2.7,.02),Ve(u,N,1.66,1.48,.072,2.7,.02),Ve(g,N,-1.88,-.2,.12,.32,.05),Ve(g,N,1.88,-.2,.12,.32,.05),Ve(d,N,-1.79,-.36,.15,.08,.05),Ve(d,N,1.79,-.36,.15,.08,.05),Ve(g,N,-1.72,3.07,.14,.26,.05),Ve(g,N,1.72,3.07,.14,.26,.05),Ve(g,N,-1.63,3.2,.16,.05,.05),Ve(g,N,1.63,3.2,.16,.05,.05),Ve(d,N,-1.67,.1,.09,.08,.05),Ve(d,N,1.67,.1,.09,.08,.05),Ve(d,N,-1.67,2.84,.09,.08,.05),Ve(d,N,1.67,2.84,.09,.08,.05),Ve(d,N,-1.675,2.56,.05,.055,.05),Ve(d,N,1.675,2.56,.05,.055,.05),D%2===0)for(let O of[-1,1])Ge(d,N,O*1.675,1.47,0,.075,2.66,.075);for(let O of[-1,1])D%2===0&&Ge(d,N,O*1.45,.56,0,.055,1.12,.055),Ve(d,N,O*1.45,.64,.045,.045,.05);for(let O of[-1,1])Ve(d,N,O*.95,-.42,.12,.24,.05);if(Ve(m,N,0,-.5,.46,.05,.05),Ve(m,N,-.24,-.42,.04,.16,.05),Ve(m,N,.24,-.42,.04,.16,.05),Ve(m,N,-.11,-.44,.08,.08,.05),Ve(m,N,.11,-.44,.08,.08,.05),D%4===0&&Ve(g,N,0,-.48,.56,.04,.12),D%2===0&&(Ve(p,N,0,2.93,.44,.055,.12),Ve(p,N,0,.035,1.2,.025,.12),Ve(d,N,-.3,2.985,.06,.085,.05),Ve(d,N,.3,2.985,.06,.085,.05)),D%4===0)for(let O of[-1,1])Ge(p,N,O*1.05,2.94,0,.16,.028,N.len*.62),Ge(g,N,O*1.05,2.972,0,.24,.045,N.len*.68),Ge(p,N,O*1.36,.03,0,.08,.022,N.len*.5)}let x=24;for(let D=0;D<=x;D++){let N=n0(e,Math.max(0,D/x-.003),Math.min(1,D/x+.003));Ve(d,N,-1.7,1.5,.16,2.94,.02),Ve(d,N,1.7,1.5,.16,2.94,.02),Ve(d,N,0,3.05,3.55,.16,.02),Ve(d,N,0,-.02,3.7,.18,.02),Ge(d,N,0,-.4,0,3.5,.08,.16);for(let O of[-1,1])Ge(d,N,O*.95,-.29,0,.08,.16,.12)}for(let D=0;D<x;D++){let N=pr(e,(D+.5)/x),K=t/x-.12,F=2.5,fe=Math.hypot(K,F),k=Math.atan2(K,F)*(D%2===0?1:-1);for(let re of[-1,1])Ge(d,N,re*1.735,1.47,0,.045,fe,.075,k,0,0)}for(let D of[.006,.994]){let N=pr(e,D);for(let O of[-1,1]){Ge(g,N,O*1.84,1.5,0,.22,2.96,.28),Ge(d,N,O*1.66,1.5,0,.12,2.78,.18);for(let K of[.45,2.55])Ge(g,N,O*1.99,K,0,.05,.12,.16)}Ge(g,N,0,3.04,0,3.94,.22,.3),Ge(g,N,0,-.08,0,3.94,.2,.32),Ge(d,N,0,2.9,0,3.26,.12,.18);for(let O of[-1,1])Ge(g,N,O*1.62,2.88,0,.42,.3,.22)}let P=new G(fn(f,!1),o);i.add(P);let E=new G(fn(u,!1),h);E.renderOrder=3,i.add(E);let R=new G(fn(d,!1),s);i.add(R);let w=new G(fn(p,!1),gt(14218495,2));i.add(w),mi(i,g,r,"skybridge-trim"),mi(i,m,a,"skybridge-cables"),mi(i,y,l,"skybridge-warning");let z=gt(ie.cyan,2.5),v=gt(ie.pink,2.2);Pi(i,e,-1.73,3.18,.075,z,100),Pi(i,e,1.73,3.18,.075,z,100),Pi(i,e,-1.75,-.3,.065,v,100),Pi(i,e,1.75,-.3,.065,v,100),Pi(i,e,-1.45,1.05,.035,z,80),Pi(i,e,1.45,1.05,.035,z,80);for(let D of[.61,.75,.895]){let N=pr(e,D),O=N.p.y-.42,K=new Ie(.95,O,.95);K.translate(N.p.x,O/2,N.p.z),b.push(K);let F=new Ie(4.5,.45,.9);F.applyQuaternion(N.quaternion),F.translate(N.p.x,O-.05,N.p.z),b.push(F);let fe=new Ie(1.8,.42,1.8);fe.translate(N.p.x,.21,N.p.z),b.push(fe);let k=new Ce(1,Math.max(1.5,O-.6),1,1,.12);k.translate(N.p.x,O/2,N.p.z),_.push(k);let re=new Ce(1.3,.55,1.3,1,.1);re.translate(N.p.x,O-.3,N.p.z),_.push(re);let X=new Ce(1.35,.36,1.35,1,.09);X.translate(N.p.x,.6,N.p.z),_.push(X),ja(g,N.p.x,.84,N.p.z,1.56,.06,1.56);for(let Q of[-1,1])for(let le of[-1,1])ja(g,N.p.x+Q*.6,.895,N.p.z+le*.6,.11,.09,.11);for(let Q of[-1,1])Ge(g,N,Q*.55,.96,0,.1,.28,.36),Ge(g,N,0,.96,Q*.55,.36,.28,.1);i0(_,N,0,O+.06,0,4.74,.3,.98,.08,1);for(let Q of[-2.05,0,2.05])Ge(b,N,Q,O+.24,0,.1,.08,.9);for(let Q of[-1,1]){Ge(g,N,Q*2.3,O-.04,0,.07,.36,.82);for(let le of[-.28,.28])Ge(g,N,Q*2.345,O-.04,le,.02,.08,.08)}for(let Q of[-1,1])Ge(g,N,Q*.84,O-.55,0,1.15,.13,.2,0,0,Q*.78);for(let Q=2.6;Q<O-1.5;Q+=2.8){let le=new Ce(1.1,.16,1.1,1,.05);le.translate(N.p.x,Q,N.p.z),_.push(le)}let J=O-1.25,ce=1.2;if(J>ce+.6){for(let Q of[-1,1])Ge(g,N,-.64,(ce+J)/2,Q*.2,.05,J-ce,.05);for(let Q=ce+.25;Q<J;Q+=.45)Ge(g,N,-.64,Q,0,.04,.045,.42);for(let Q of[ce+.1,(ce+J)/2,J-.1])for(let le of[-1,1])Ge(m,N,-.57,Q,le*.2,.16,.055,.055)}Ge(m,N,.55,1.95,0,.04,.6,.56),Ge(y,N,.61,1.95,0,.12,.42,.48);for(let Q of[-.12,0,.12])Ge(m,N,.68,1.95+Q,0,.012,.07,.48);Ge(p,N,.7,2.25,.16,.02,.06,.1),Ge(g,N,.69,1.8,-.18,.02,.16,.04)}mi(i,b,c,"skybridge-supports"),mi(i,_,c,"skybridge-supports-chamfer");let S=[659483,1120295,13228264,1380383,1054752,14411506,1514018],H=new nt;for(let D=0;D<8;D++){let N=.42+D*.048+D%2*.012,O=pr(e,Math.min(.92,N)),K=new nt,F=S[D%S.length],fe=F>7829367,k=ct(F,{roughness:fe?.55:.7,metalness:fe?.12:.05,emissive:fe?2437438:0,emissiveIntensity:fe?.35:0}),re=new G(new Bn(.2,.62,4,8),k);if(re.position.y=1.12,K.add(re),D%2===0){let Q=new G(new Fe(.225,.32,.5,7,1,!0),k);Q.position.y=.82,K.add(Q)}else{let Q=new G(new Fe(.22,.27,.28,7,1,!0),k);Q.position.y=.98,K.add(Q)}let X=new G(new Fe(.19,.235,.12,8,1,!0),k);X.position.y=1.56,K.add(X);let J=new G(new at(.14,10,8),k);if(J.position.y=1.66,K.add(J),D%4===0)Ee(K,k,.27,.045,.3,0,1.785,.02),Ee(K,k,.24,.03,.12,0,1.775,.18);else if(D%4===2){let Q=new G(new at(.085,8,6),k);Q.position.set(0,1.76,-.12),K.add(Q)}let ce=D%2===0?1:-1;for(let Q of[-1,1]){let le=new G(new Bn(.075,.55,3,6),k);le.position.set(Q*.1,.47,ce*Q*.12),le.rotation.x=Q*ce*.25,K.add(le),Ee(K,k,.16,.09,.32,Q*.1,.165,.06+ce*Q*.1);let q=new G(new Bn(.06,.42,3,6),k);q.position.set(Q*.26,1.14,0),q.rotation.z=Q*.18,q.rotation.x=Q*.12,K.add(q);let he=new G(new Bn(.05,.25,3,6),k);he.position.set(Q*.285,.86,.1),he.rotation.x=-.45,he.rotation.z=Q*.08,K.add(he);let ve=new G(new at(.055,8,6),k);ve.position.set(Q*.285,.72,.21),K.add(ve)}if(D%4===1)Ee(K,k,.32,.38,.18,0,1.15,-.22),Ee(K,k,.22,.06,.1,0,1.38,-.2);else if(D%4===2)Ee(K,k,.14,.28,.34,-.32,.92,.02),Ee(K,k,.03,.52,.03,-.28,1.24,-.02,0,0,-.25);else if(D%4===3)Ee(K,k,.34,.24,.08,.32,.66,.22),Ee(K,k,.18,.05,.06,.32,.81,.22);else{let Q=new G(new Fe(.018,.024,.72,5),k);Q.position.set(-.36,.78,.14),K.add(Q);let le=new G(new Ai(.06,.32,6),k);le.position.set(-.36,.52,.14),le.rotation.z=Math.PI,K.add(le),Ee(K,k,.06,.08,.08,-.36,1.15,.14)}K.position.copy(O.p).addScaledVector(O.up,-.13).addScaledVector(O.side,(D%3-1)*.58),K.quaternion.copy(O.quaternion),K.rotateY(D%2===0?0:Math.PI),K.scale.setScalar(.94+D%3*.035),Ln(K,{name:"bridge-person"}),H.add(K)}Jr(H,1),i.add(H);let U=dr("SKYWALK // 08","PEDESTRIAN LINK \xB7 OPEN"),B=new G(new ft(6.2,2.13),xs(U,{intensity:1.55,additive:!0,opacity:.9,flicker:.2,scan:.25,seed:92}));B.position.set(35.15,12.52,-42.1),B.rotation.y=-.68,B.renderOrder=4,B.layers.set(1),i.add(B);let C=new nt;C.name="skywalk-sign-mount",C.position.copy(B.position),C.rotation.y=B.rotation.y,i.add(C),Ee(C,r,5.5,.14,.18,0,1.36,0),Ee(C,s,5.2,.1,.32,0,1.28,0);for(let D of[-1,1]){Ee(C,s,.16,.58,.16,D*2.55,1.08,0),Ee(C,r,.4,.06,.4,D*2.55,.79,0);for(let N of[-.12,.12])Ee(C,a,.05,.05,.05,D*2.55+N,.825,0);Ee(C,s,.06,.7,.1,D*2.28,1.08,0,0,0,D*.65)}for(let D of[-2.3,-.85,.85,2.3])Ee(C,s,.07,.26,.07,D,1.19,0),Ee(C,r,.2,.06,.2,D,1.075,0);return Ln(C,{name:"skywalk-sign-mount"}),{curve:e,length:t,glass:E,slab:P}}function yv(){let t=[],n=[],s=[];for(let r=0;r<=68;r++){let a=r/68,c=-2.85+5.2*a,l=Math.pow(a,.64),f=1.22*Math.pow(Math.max(0,Math.sin(Math.PI*l)),.58);for(let u=0;u<=44;u++){let d=u/44,p=d*Math.PI*2,g=Math.cos(p)>0?.74:.86,m=Math.cos(p)*f*g-.06*Math.sin(Math.PI*a),y=Math.sin(p)*f;t.push(c,m,y),n.push(a,d)}}for(let r=0;r<68;r++)for(let a=0;a<44;a++){let c=r*45+a,l=c+44+1;s.push(c,l,c+1,l,l+1,c+1)}let o=new xt;return o.setAttribute("position",new je(t,3)),o.setAttribute("uv",new je(n,2)),o.setIndex(s),o.computeVertexNormals(),o}function ed(i){let e=new Vi;e.moveTo(i[0][0],i[0][1]);for(let t=1;t<i.length;t+=2)t+1<i.length?e.quadraticCurveTo(i[t][0],i[t][1],i[t+1][0],i[t+1][1]):e.lineTo(i[t][0],i[t][1]);return e.closePath(),e}function Qh(i){return new Ea(ed(i),16)}function jh(i,e=[]){let n=ed(i).getPoints(24).map(r=>new T(r.x,r.y,0));n.length>1&&n[0].distanceToSquared(n[n.length-1])<1e-8&&n.pop();let s=new hn(n,!0,"catmullrom",.1),o=[new An(s,64,.015,4,!0)];for(let r of e){let a=new hn(r.map(([c,l])=>new T(c,l,0)),!1,"catmullrom",.25);o.push(new An(a,24,.011,4,!1))}return fn(o,!1)}function e0(i,e,t=1){let n=pi((i+2.85)/5.2,0,1),s=Math.pow(n,.64),r=1.22*Math.pow(Math.max(0,Math.sin(Math.PI*s)),.58)*t,a=Math.cos(e)>0?.74:.86;return new T(i,Math.cos(e)*r*a-.06*Math.sin(Math.PI*n),Math.sin(e)*r)}function t0(i){let e=pi((i+2.85)/5.2,0,1),t=Math.pow(e,.64);return 1.22*Math.pow(Math.max(0,Math.sin(Math.PI*t)),.58)}function _v(i){let e=new nt,t=new T(-17.5,49.5,-94);e.position.copy(t),e.scale.setScalar(5.35),e.rotation.z=.1,e.rotation.y=.08,i.add(e);let n={uTime:{value:0},uColorA:{value:new Pe(37104)},uColorB:{value:new Pe(8842495)},uIntensity:{value:1.65}},s=new bt({uniforms:n,vertexShader:`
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
    `,transparent:!0,blending:Xn,depthWrite:!1,side:vt,toneMapped:!1,fog:!1}),o=new Nt({color:new Pe(8382719).multiplyScalar(1.2),transparent:!0,opacity:.52,blending:sn,depthWrite:!1,toneMapped:!1,fog:!1,side:vt}),r=new G(yv(),s);r.renderOrder=6,e.add(r);let a=new nt;a.position.set(2.1,0,0),e.add(a);let c=new G(new Ai(.55,2.2,22,1,!0),s);c.rotation.z=-Math.PI/2,c.scale.set(.82,1,1),c.position.set(1.1,0,0),a.add(c);let l=[[1.72,.06],[2.25,.95],[2.78,1.58],[2.77,.92],[3.12,.34],[2.82,.12],[2.74,-.56],[2.36,-1.08],[1.78,-.1]],h=new G(Qh(l),s);h.position.set(.05,0,0),h.renderOrder=6,a.add(h);let f=new G(jh(l,[[[1.8,.05],[2.3,.72],[2.78,1.5]],[[1.82,-.05],[2.24,-.5],[2.68,-.82]]]),o);f.position.z=.004,f.renderOrder=7,f.castShadow=!1,h.add(f);let u=[[0,.08],[.2,-.45],[.82,-.98],[1.02,-1.16],[.72,-.37],[.32,.1]],d=Qh(u),p=[];for(let C of[-1,1]){let D=new G(d,s);D.position.set(-.55,-.72,C*.8),D.rotation.y=C*.3,D.rotation.x=C*.22,D.rotation.z=-.85,D.renderOrder=6,e.add(D);let N=new G(jh(u,[[[.12,0],[.5,-.5],[.92,-1.02]],[[.2,0],[.42,-.28],[.66,-.6]]]),o);N.position.z=.004,N.renderOrder=7,N.castShadow=!1,D.add(N),p.push(D)}let g=[[0,0],[.12,.26],[.34,.58],[.46,.66],[.42,.34],[.4,0]],m=new G(Qh(g),s);m.position.set(.5,.86,0),m.renderOrder=6,e.add(m);let y=new G(jh(g,[[[.04,.02],[.2,.3],[.42,.58]]]),o);y.position.z=.004,y.renderOrder=7,y.castShadow=!1,m.add(y);let b=gt(8844031,1.35);for(let[C,D]of[[-2.25,.48],[-1.5,1.16],[1.15,.8]]){let N=new G(new ut(D,.018,5,44),b);N.rotation.y=Math.PI/2,N.position.x=C,N.scale.y=.82,e.add(N)}let _=[];for(let C of[Math.PI,Math.PI-.32,Math.PI+.32,Math.PI-.62,Math.PI+.62]){let D=[];for(let O=0;O<=28;O++){let K=-2.35+4.3*O/28;D.push(e0(K,C,1.012))}let N=new hn(D,!1,"catmullrom",.2);_.push(new An(N,48,.012,4,!1))}for(let C of[-2.55,-.65,.2,.9,1.55,1.95]){let D=Math.max(.12,t0(C)*1.018),N=new ut(D,.011,5,40);N.rotateY(Math.PI/2),N.scale(1,.82,1),N.translate(C,0,0),_.push(N)}for(let C of[-2.15,-1.75,-1.35,-.95,-.55,-.15,1.2,1.55,1.9]){let D=t0(C)*1.012,N=pi((C+2.85)/5.2,0,1),O=D*.74-.06*Math.sin(Math.PI*N),K=new Ie(.3,.05,.42);K.rotateZ(Math.atan2(e0(C+.15,0,1.012).y-e0(C-.15,0,1.012).y,.3)),K.translate(C,O+.035,0),_.push(K)}for(let C of[-2.45,1.95]){let D=t0(C)*1.2,N=new ut(D,.012,5,44);N.rotateY(Math.PI/2),N.scale(1,.84,1),N.translate(C,0,0),_.push(N)}for(let C of[-1,1]){let D=new ut(.135,.016,5,18);D.translate(-1.92,.15,C*1.105),_.push(D)}let x=new G(fn(_,!1),o);x.name="whale-holo-detail",x.renderOrder=7,x.castShadow=!1,x.receiveShadow=!1,e.add(x);let P=new G(new ft(.66,.227),xs(dr("BIO-SCAN // 08","MASS 42T \xB7 SIGNAL STABLE"),{intensity:1.25,additive:!0,opacity:.82,flicker:.22,scan:.3,seed:118}));P.position.set(-1.25,.62,1.12),P.rotation.y=.18,P.renderOrder=8,P.layers.set(1),P.castShadow=!1,e.add(P);let E=gt(14679551,5);for(let C of[-1,1]){let D=new G(new at(.095,12,9),E);D.position.set(-1.92,.15,C*1.08),e.add(D);let N=new hn([new T(-2.72,-.06,C*.36),new T(-2.38,-.3,C*.78),new T(-1.8,-.43,C*1),new T(-1.18,-.38,C*1.1)]),O=new G(new An(N,20,.018,5,!1),gt(10483455,2.2));e.add(O)}let R=$t(2871295,26,.11,{renderOrder:1});R.position.set(.5,.4,-1.2),e.add(R);let w=$t(5920255,18,.07,{renderOrder:1});w.position.set(1.5,-.6,.5),e.add(w);let z=Wt(808),v=170,S=new Float32Array(v*3);for(let C=0;C<v;C++)S[C*3]=z.range(-20,22),S[C*3+1]=z.range(-9,11),S[C*3+2]=z.range(-7,7);let H=new xt;H.setAttribute("position",new Ht(S,3));let U=new zr({map:Yi(),color:new Pe(7138559),size:.42,sizeAttenuation:!0,transparent:!0,opacity:.8,blending:sn,depthWrite:!1,toneMapped:!1}),B=new ds(H,U);return B.position.copy(t),B.layers.set(1),i.add(B),vn((C,D)=>{n.uTime.value=D,e.position.y=t.y+Math.sin(D*.42)*.95+Math.sin(D*.91)*.28,e.position.x=t.x+Math.sin(D*.26)*.8,e.rotation.z=.1+Math.sin(D*.37)*.035,e.rotation.y=.08+Math.sin(D*.22)*.035,a.rotation.z=.22+Math.sin(D*1.15)*.17,a.rotation.y=Math.sin(D*.84)*.12,p[0].rotation.z=-.85+Math.sin(D*1.02)*.12,p[1].rotation.z=-.85-Math.sin(D*1.02+.6)*.12,B.rotation.y=D*.015,B.position.y=t.y+Math.sin(D*.42)*.6,U.opacity=.65+Math.sin(D*1.7)*.12}),{whale:e,holoUniforms:n,tail:a}}function vv(){if(Qa)return Qa;let i=512,e=128,t=Pn(i,e),n=t.getContext("2d");n.clearRect(0,0,i,e);let s=n.createLinearGradient(0,0,i,0);s.addColorStop(0,"rgba(255,255,255,0.95)"),s.addColorStop(.06,"rgba(255,255,255,0.8)"),s.addColorStop(.28,"rgba(255,255,255,0.3)"),s.addColorStop(.62,"rgba(255,255,255,0.08)"),s.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=s,n.fillRect(0,0,i,e),n.globalCompositeOperation="destination-in";let o=n.createLinearGradient(0,0,0,e);return o.addColorStop(0,"rgba(0,0,0,0)"),o.addColorStop(.3,"rgba(0,0,0,0.8)"),o.addColorStop(.5,"rgba(0,0,0,1)"),o.addColorStop(.7,"rgba(0,0,0,0.8)"),o.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=o,n.fillRect(0,0,i,e),Qa=In(t),Qa}function xv(i){let e=new nt,t=new At({color:1451582,roughness:.32,metalness:.82}),n=new At({color:2833756,roughness:.28,metalness:.85}),s=new At({color:662579,roughness:.08,metalness:.6,emissive:new Pe(i),emissiveIntensity:.7}),o=gt(i,4.5),r=gt(i,2.2),a=new G(new Ce(4.6,.48,1,3,.2),t);a.position.set(-.15,0,0),e.add(a);let c=new G(new at(.45,16,10),t);c.scale.set(2.1,.72,.94),c.position.set(-2.35,0,0),e.add(c);let l=new G(new at(.28,14,9),s);l.scale.set(1.65,.7,.82),l.position.set(-.95,.26,0),e.add(l),Ee(e,t,3.4,.06,.2,-.05,.255,0);for(let C of[-1,1]){Ee(e,n,3.5,.05,.05,-.1,.08,C*.505);for(let D=0;D<3;D++)Ee(e,n,.26,.026,.03,.7+D*.14,.05,C*.515);Ee(e,t,.42,.1,.08,-1.45,0,C*.52),Ee(e,n,.34,.02,.03,-1.45,.045,C*.565)}let h=new G(new ut(.41,.018,5,28),n);h.rotation.y=Math.PI/2,h.scale.y=.76,h.position.x=-2.1,e.add(h);for(let C of[-1.25,-.72]){let D=Math.sqrt(Math.max(0,1-Math.pow((C+.95)/.462,2))),N=.28*.82*D,O=.28*.7*D,K=[];for(let F=0;F<=10;F++){let fe=-Math.PI/2+Math.PI*F/10;K.push(new T(C,.26+O*Math.cos(fe),N*Math.sin(fe)))}Ju(e,n,K,.018,5,14,!1)}{let C=[];for(let D=0;D<=8;D++){let N=-1.36+.8*D/8,O=Math.sqrt(Math.max(0,1-Math.pow((N+.95)/.462,2)));C.push(new T(N,.26+.196*O,0))}Ju(e,n,C,.016,5,16,!1)}let f=new Vi;f.moveTo(-1.15,.35),f.lineTo(-.35,3.1),f.lineTo(1.85,2.75),f.lineTo(1.25,.35),f.closePath();let u=new Wr(f,{depth:.06,bevelEnabled:!0,bevelSegments:1,bevelSize:.012,bevelThickness:.012,curveSegments:1});u.translate(0,0,-.03);let d=new At({color:1121584,roughness:.34,metalness:.8,side:vt});for(let C of[1,-1]){let D=new G(u,d);D.rotation.x=Math.PI/2,D.scale.y=C,D.position.y=-.06,e.add(D);for(let K of[1,1.7,2.4]){let F=-1.15+(K-.35)*.29090909090909095,fe=1.25+(K-.35)*(.6/2.4);Ee(e,n,fe-F-.12,.028,.055,(F+fe)/2,-.012,C*K)}Ee(e,n,.07,.035,2.864,-.75,-.012,C*1.725,0,C*.283,0),Ee(e,t,.05,.03,2.474,1.55,-.012,C*1.55,0,C*.245,0);let N=new G(new Ie(2.1,.035,.07),r);N.position.set(.15,-.008,C*2.9),N.rotation.y=C*-.25,e.add(N),Ee(e,n,.16,.05,.14,.75,0,C*2.92);let O=$t(C>0?16724804:4521881,.95,.8);O.position.set(.75,.03,C*2.96),e.add(O)}let p=new Vi;p.moveTo(1.15,.25),p.lineTo(1.9,.95),p.lineTo(2.1,.28),p.closePath();let g=new Wr(p,{depth:.05,bevelEnabled:!0,bevelSegments:1,bevelSize:.01,bevelThickness:.01,curveSegments:1});g.translate(0,0,-.025);let m=new G(g,d);m.position.set(.1,.15,0),e.add(m),Ee(e,n,1.03,.045,.06,1.625,.75,0,0,0,.75),Ee(e,t,.85,.07,.12,1.65,.36,0);let y=new Fe(.21,.24,1.65,12);y.rotateZ(Math.PI/2);let b=new Fe(.16,.2,.18,14);b.rotateZ(Math.PI/2);let _=new ut(.225,.022,6,18);_.rotateY(Math.PI/2);let x=new ut(.195,.024,6,18);x.rotateY(Math.PI/2);let P=new Fe(.18,.2,.06,14);P.rotateZ(Math.PI/2);let E=[];for(let C of[-1,1]){let D=new G(y,n);D.position.set(1.5,-.07,C*.85),e.add(D);let N=new G(b,o);N.position.set(2.42,-.07,C*.85),e.add(N);let O=new G(_,n);O.position.set(.69,-.07,C*.85),e.add(O);let K=new G(P,t);K.position.set(.665,-.07,C*.85),e.add(K);let F=new G(x,n);F.position.set(2.52,-.07,C*.85),e.add(F);for(let k=0;k<3;k++)Ee(e,n,.14,.022,.16,1.02+k*.14,.145,C*.85);Ee(e,n,.95,.17,.2,1.3,.2,C*.85),Ee(e,n,1,.05,.26,1.3,.155,C*.85);let fe=$t(i,2.7,.9);fe.position.set(2.75,-.07,C*.85),e.add(fe),E.push(fe)}for(let C of[-1,1]){Ee(e,n,1.15,.05,.07,-.05,-.34,C*.28),Ee(e,n,.22,.05,.07,-.63,-.315,C*.28,0,0,-.35),Ee(e,n,.22,.05,.07,.53,-.315,C*.28,0,0,.35);for(let D of[-.32,.22])Ee(e,n,.05,.14,.05,D,-.285,C*.28)}Ee(e,t,.56,.16,.3,-.5,-.31,0);let R=new G(new at(.075,10,7),o);R.scale.y=.6,R.position.set(-.5,-.4,0),e.add(R),Ee(e,n,.22,.05,.18,.9,.27,0),Ee(e,t,.04,.36,.12,.9,.44,0),Ee(e,r,.05,.035,.05,.9,.63,0);let w=new G(new Fe(.012,.018,.42,5),n);w.position.set(-1.55,.45,-.15),w.rotation.z=.18,e.add(w);let z=$t(16724804,1.3,.8);z.position.set(2,.34,0),e.add(z);let v=new Nt({map:vv(),color:new Pe(i).multiplyScalar(1.7),transparent:!0,opacity:.72,blending:sn,depthWrite:!1,side:vt,toneMapped:!1,fog:!1}),S=30,H=new ft(S,3.2),U=new G(H,v);U.position.set(2.55+S/2,-.05,0),U.layers.set(1),U.userData.trail=!0,U.userData.noBounds=!0,e.add(U);let B=new G(H,v);return B.rotation.x=Math.PI/2,B.position.set(2.55+S/2,-.07,0),B.layers.set(1),B.userData.trail=!0,B.userData.noBounds=!0,e.add(B),Ln(e,{name:"craft"}),e.scale.setScalar(.82),{group:e,glowSprites:E,trailMat:v}}function bv(i){let e=Wt(9917),n=[{start:[-84,71,-92],end:[88,76,-108],speed:25,phase:.12,color:5564671},{start:[91,63,-68],end:[-88,68,-86],speed:21,phase:.58,color:16754250},{start:[-75,88,-150],end:[76,83,-162],speed:24,phase:.38,color:6744319},{start:[10,60,-54],end:[96,72,-126],speed:18,phase:.72,color:16734158},{start:[-104,59,-154],end:[-18,68,-68],speed:17,phase:.84,color:16756826},{start:[89,79,-146],end:[8,71,-62],speed:16,phase:.24,color:6220287}].map(s=>{let{group:o,glowSprites:r,trailMat:a}=xv(s.color);Jr(o,1),i.add(o);let c=new T(...s.start),l=new T(...s.end);return{cfg:s,group:o,glowSprites:r,trailMat:a,start:c,end:l}});return vn((s,o)=>{for(let r of n){let{cfg:a,group:c,start:l,end:h}=r,f=l.distanceTo(h),u=((a.phase+o*a.speed/f)%1+1)%1;c.position.lerpVectors(l,h,u);let d=h.x-l.x,p=h.z-l.z;c.rotation.y=Math.atan2(p,-d),c.rotation.z=Math.sin(o*.5+a.phase*8)*.1,c.position.y+=Math.sin(o*.9+a.phase*12)*.3;let g=.86+.14*Math.sin(o*26+a.phase*30)*Math.sin(o*7.3+a.phase);for(let m of r.glowSprites)m.material.opacity=.72+.2*g;r.trailMat.opacity=.56+.16*g}}),n}function td(i){let e=new nt;e.name="transit",i.add(e);let t=mv(e),n=gv(e),s=_v(e),o=bv(e);return{group:e,guideway:t,bridge:n,whale:s,flyers:o}}var hv,Qu,yb,Ka,_b,vb,Ku,Jh,xb,bb,Mb,Eb,Qa,nd=Lt(()=>{kt();Ga();Va();qi();to();$a();hv=new T(0,0,1),Qu=new T(0,1,0),yb=new T(1,0,0),Ka=new T,_b=new T,vb=new T,Ku=new T,Jh=new T,xb=new T,bb=new T,Mb=new rn,Eb=new tt;Qa=null});function Pt(i,e=.6,t=.15){let n=`${i}:${e}:${t}`;return s0.has(n)||s0.set(n,new At({color:i,roughness:e,metalness:t})),s0.get(n)}function Mv(i){return r0.has(i)||r0.set(i,new At({color:i,roughness:.78,metalness:.08,side:vt})),r0.get(i)}function Ev(){if(el)return el;let i=Pn(128,128),e=i.getContext("2d"),t=e.createRadialGradient(64,64,4,64,64,64);return t.addColorStop(0,"rgba(0,0,0,0.8)"),t.addColorStop(.45,"rgba(0,0,0,0.5)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),el=In(i),el}function o0(i,e,t,n,s,o,r=0,a=.62){let c=new nt;c.position.set(e,t,n),c.rotation.y=r;let l=new ft(s,o),h=new Nt({map:Ev(),color:0,transparent:!0,opacity:a,depthWrite:!1,toneMapped:!1}),f=new G(l,h);return f.rotation.x=-Math.PI/2,f.layers.set(1),c.add(f),c.layers.set(1),i.add(c),c}function Gt(i,e,t,n,s=10){let r=new T().subVectors(e,i).length(),a=new G(new Fe(t,t,r,s),n);return zh(a,i,e),a}function Ii(i,e,t,n,s,o,r,a=10){a0.subVectors(t,e),id.copy(e).addScaledVector(a0,n);let c=new G(new ut(s,o,4,a),r);return c.position.copy(id),c.quaternion.setFromUnitVectors(rd,a0.normalize()),i.add(c),c}function Qi(i,e,t,n,s=10,o=5){let r=new hn(e),a=new G(new An(r,s,t,o,!1),n);return i.add(a),a}function sd(i={}){let{hero:e=!1,bodyColor:t=1057085,accent:n=ie.cyan,rider:s=e,deliveryBox:o=e,kickstand:r=!1,kickstandLean:a=0}=i,c=new nt,l=[],h=Pt(329483,.86,.02),f=new At({color:2898510,roughness:.26,metalness:.92}),u=new At({color:t,roughness:.24,metalness:.72}),d=new At({color:659739,roughness:.34,metalness:.64}),p=new At({color:1910840,roughness:.42,metalness:.82}),g=new At({color:10071494,roughness:.18,metalness:.96}),m=new At({color:461586,roughness:.68,metalness:.08}),y=gt(n,3.2),b=gt(16720436,e?4.2:1.6),_=gt(16753980,e?2.8:.9),x=gt(15924223,e?4.5:.8),P=gt(n,2.8),E=Pt(1186341,.42,.82),R=Pt(791065,.84,.03),w=Pt(8293276,.28,.92),z=Pt(1581617,.62,.12),v=Pt(1778994,.52,.78),S=Pt(659479,.62,.1),H=Pt(791067,.52,.42),U=Pt(10465989,.4,.3),B=new Nt({color:7723519,toneMapped:!1,side:vt}),C=(M,ee=0,de=0,ne=0,xe=0,De=0,Se=0)=>{let L=M.isMesh?M:new G(M,d);return L.position.set(ee,de,ne),L.rotation.set(xe,De,Se),c.add(L),L},D=(M,ee=.23,de=!1)=>{let ne=new nt,xe=new G(new ut(M*.7,M*.3,14,32),h);xe.rotation.y=Math.PI/2,xe.scale.z=ee/.26,ne.add(xe);let De=new ut(M*.86,M*.028,5,26);for(let ze of[-1,1]){let we=new G(De,R);we.rotation.y=Math.PI/2,we.position.x=ze*ee*.4,ne.add(we)}let Se=new Ie(ee*.52,M*.05,M*.12),L=14;for(let ze=0;ze<L;ze++){let we=ze/L*gi,rt=new G(Se,R);rt.position.set(0,Math.cos(we)*M*.982,Math.sin(we)*M*.982),rt.rotation.x=we,ne.add(rt)}let A=new G(new Fe(M*.42,M*.42,ee*.66,24,1,!0),f);A.rotation.z=Math.PI/2,ne.add(A);let Z=new ut(M*.42,M*.025,5,26);for(let ze of[-1,1]){let we=new G(Z,f);we.rotation.y=Math.PI/2,we.position.x=ze*ee*.33,ne.add(we)}let ue=new G(new Fe(M*.17,M*.17,ee*.5,14),f);ue.rotation.z=Math.PI/2,ne.add(ue);let ye=new G(new Fe(M*.085,M*.085,ee*.66,10),g);ye.rotation.z=Math.PI/2,ne.add(ye);let pe=new G(new Fe(M*.05,M*.05,ee+.16,8),E);pe.rotation.z=Math.PI/2,ne.add(pe);let Te=new Fe(M*.085,M*.085,.03,6);for(let ze of[-1,1]){let we=new G(Te,g);we.rotation.z=Math.PI/2,we.position.x=ze*(ee*.5+.06),ne.add(we)}let Re=new Ie(.044,M*.36,.034);for(let ze=0;ze<5;ze++){let we=new G(Re,f);we.position.y=M*.28,we.rotation.x=ze/5*Math.PI,ne.add(we)}let Me=new Ie(.028,M*.3,.026);for(let ze=0;ze<5;ze++){let we=new G(Me,E);we.position.y=M*.28,we.rotation.x=ze/5*Math.PI+Math.PI/5,ne.add(we)}let $e=ee*.28,be=new G(new Fe(M*.32,M*.32,.012,26),w);be.rotation.z=Math.PI/2,be.position.x=$e,ne.add(be);let Ue=new G(new ut(M*.325,M*.016,4,26),w);Ue.rotation.y=Math.PI/2,Ue.position.x=$e,ne.add(Ue);let Ze=new G(new ut(M*.18,M*.026,4,18),f);if(Ze.rotation.y=Math.PI/2,Ze.position.x=$e,ne.add(Ze),de){let ze=new G(new Fe(M*.26,M*.26,.022,20),w);ze.rotation.z=Math.PI/2,ze.position.x=-ee*.26,ne.add(ze)}return Ln(ne,{name:"bike-wheel"}),ne},N=D(.43,.27,!0);N.position.set(0,.43,.58),c.add(N),l.push(N);let O=D(.415,.2);O.position.set(0,.415,-.86),c.add(O),l.push(O);let K=(M,ee,de,ne)=>{let xe=ne*.28+.012,De=M+de*.24,Se=ee-de*.19;C(new Ce(.06,.13,.09,1,.02),xe,De,Se,.62).material=f,C(new Ie(.066,.025,.06),xe,De+.04,Se).material=y,C(new Fe(.016,.016,.075,8),xe,De-.045,Se+.01,0,0,Math.PI/2).material=g};K(.43,.58,.43,.27),K(.415,-.86,.415,.2);let F=C(new Ie(.075,.11,1.05),-.19,.52,.25),fe=C(new Ie(.075,.11,1.05),.19,.52,.25);F.rotation.x=.09,fe.rotation.x=.09,C(new Ie(.08,.08,.95),-.25,.5,.14),C(new Fe(.025,.025,.95,8),-.28,.48,.3,Math.PI/2),C(new Fe(.017,.017,.86,6),-.29,.61,.17,Math.PI/2).material=E,C(new Ce(.04,.055,.74,1,.018),-.295,.555,.34).material=E,C(new Ce(.09,.1,.12,1,.02),-.255,.53,.79).material=E;for(let M of[-1,1])C(new Fe(.07,.07,.035,12),M*.235,.525,.22,0,0,Math.PI/2).material=E,C(new Ie(.04,.045,.16),M*.22,.52,.72).material=E;let k=new G(new Ce(.48,.44,.58,3,.1),p);C(k,0,.7,-.06);for(let M of[-1,1]){let ee=new G(new Fe(.16,.18,.06,18),g);C(ee,M*.265,.7,-.02,0,0,Math.PI/2);let de=new G(new Fe(.055,.055,.07,10),f);C(de,M*.305,.7,-.02,0,0,Math.PI/2)}C(new Ie(.38,.34,.16),0,.86,.33,-.35),C(new Ie(.1,.58,.12),0,.72,-.5,.28),C(new Ie(.44,.09,.5),0,.51,-.22);for(let M=0;M<5;M++)C(new Ie(.52,.018,.36),0,.545+M*.065,-.02).material=v;for(let M of[-1,1]){for(let[ee,de]of[[.56,-.27],[.56,.15],[.84,-.27],[.84,.15]])C(new Fe(.02,.02,.04,6),M*.268,ee,de,0,0,Math.PI/2).material=g;for(let ee=0;ee<3;ee++){let de=.4+ee/3*gi;C(new Fe(.016,.016,.03,6),M*.302,.7+Math.cos(de)*.11,-.02+Math.sin(de)*.11,0,0,Math.PI/2).material=g}}C(new Fe(.03,.03,.04,8),0,.47,.12).material=g,C(new Ie(.36,.28,.06),0,.78,-.6,.16);for(let M=0;M<3;M++)C(new Ie(.3,.03,.02),0,.7+M*.075,-.635,.16).material=y;for(let M=0;M<5;M++)C(new Ie(.014,.22,.012),-.12+M*.06,.78,-.629,.16).material=E;for(let M of[-1,1])C(new Ce(.06,.3,.34,1,.025),M*.215,.8,-.55,.16).material=u,C(new Ie(.012,.06,.2),M*.249,.84,-.55,.16).material=y;let re=new G(new at(.35,26,16),u);C(re,0,1.03,-.22,0,0,0),re.scale.set(1,.82,1.68),C(new G(new Fe(.065,.065,.035,14),f),0,1.327,-.28),C(new ut(.075,.013,5,18),0,1.328,-.28,Math.PI/2),C(new Ie(.03,.022,.06),.075,1.332,-.28).material=g;for(let M of[-1,1])C(new Ie(.018,.06,.74),M*.29,1.03,-.25,.08,0,M*-.22).material=y;Qi(c,[new T(0,1.232,-.65),new T(0,1.3,-.45),new T(0,1.322,-.28),new T(0,1.315,-.08),new T(0,1.278,.1),new T(0,1.247,.18)],.02,z,12,5);for(let M of[-1,1])C(new Ce(.05,.12,.2,1,.022),M*.3,.925,.06).material=z;let X=new G(new Ce(.39,.14,.7,3,.07),m);C(X,0,1.11,.3);let J=new G(new Ce(.32,.21,.52,3,.08),u);C(J,0,1.06,.7,-.1),C(new G(new Ce(.29,.07,.5,2,.03),h),0,.86,.72,.06);for(let M of[-1,1])C(new Ie(.01,.045,.62),M*.197,1.105,.3).material=z,C(new Ie(.012,.07,.16),M*.163,1.058,.78,-.1).material=E;C(new Ie(.4,.016,.05),0,1.186,.34).material=z,C(new Ie(.24,.013,.07),0,.956,.88,-.1).material=y,C(new Ce(.31,.09,.055,1,.022),0,1.11,.955).material=E,C(new Ie(.27,.055,.045),0,1.11,.985).material=b;for(let M of[-1,1])C(new at(.035,10,8),M*.32,1.02,.93).material=_,C(new Ce(.06,.06,.07,1,.02),M*.32,1.02,.9).material=H,C(new Ie(.05,.035,.05),M*.2,.93,.98).material=f,c.add(Gt(new T(M*.27,1.035,.955),new T(M*.31,1.025,.925),.01,E,6));let ce=new Nt({map:Uu(),toneMapped:!1,color:new Pe(.92,.92,.92),side:vt}),Q=C(new Ce(.39,.2,.022,1,.025),0,.842,.992,-.12);Q.material=E;let le=C(new ft(.34,.17),0,.838,1.015,-.12);le.material=ce,C(new Ie(.37,.045,.045),0,.935,.995,.08);for(let M of[-1,1])C(new Fe(.012,.012,.02,6),M*.14,.87,1.025,Math.PI/2).material=g;if(e){let M=$t(16720436,1.4,.6);M.position.set(0,1.1,1.05),c.add(M)}c.add(Gt(new T(.18,.58,.05),new T(.29,.5,.55),.055,f)),c.add(Gt(new T(.29,.5,.55),new T(.33,.56,1),.075,f)),c.add(Gt(new T(.33,.56,1),new T(.335,.575,1.12),.09,g)),c.add(Gt(new T(-.18,.56,.08),new T(-.27,.52,.95),.045,f));let q=C(new Ma(.074,16),.336,.575,1.125,0,0,0);q.material=Pt(132104,.9,.1);{let M=new T(.29,.5,.55),ee=new T(.33,.56,1),de=new T(.335,.575,1.12);Ii(c,M,ee,.12,.083,.011,E,14),Ii(c,M,ee,.88,.085,.011,E,14),Ii(c,ee,de,.6,.099,.012,g,14),C(new Ce(.09,.02,.34,1,.01),.372,.645,.77,-.13).material=E;for(let ne of[.65,.89])C(new Ie(.03,.04,.035),.36,.615,ne).material=E;C(new Ce(.03,.16,.05,1,.012),.315,.68,.86).material=E}for(let M of[-1,1])C(new Fe(.025,.025,.2,8),M*.34,.415,.18,0,0,Math.PI/2),C(new Ce(.045,.15,.13,1,.02),M*.25,.395,.175).material=E,C(new Ce(.02,.1,.16,1,.01),M*.3,.48,.18).material=E,C(new Fe(.03,.03,.035,8),M*.442,.415,.18,0,0,Math.PI/2).material=h,c.add(Gt(new T(M*.32,.39,.09),new T(M*.42,.33,.015),.011,g,6)),C(new Fe(.018,.018,.055,8),M*.425,.33,.012,0,0,Math.PI/2).material=h;for(let M of[-1,1]){c.add(Gt(new T(M*.13,1,-.65),new T(M*.13,.44,-.86),.038,g)),c.add(Gt(new T(M*.13,.72,-.75),new T(M*.13,.38,-.87),.052,f));let ee=new T(M*.13,1,-.65),de=new T(M*.13,.44,-.86);Ii(c,ee,de,.33,.054,.014,E,12),Ii(c,ee,de,.42,.056,.018,h,12),C(new Fe(.04,.04,.035,10),M*.13,1.015,-.644).material=g,C(new Ce(.07,.08,.1,1,.02),M*.155,.42,-.86).material=E,C(new Fe(.028,.028,.03,8),M*.19,.42,-.86,0,0,Math.PI/2).material=g,c.add(Gt(new T(M*.14,.64,-.79),new T(M*.155,.84,-.61),.011,E,6))}C(new G(new Ce(.32,.08,.58,2,.06),u),0,.86,-.84,.08),C(new Ie(.2,.012,.06),0,.92,-1.05,.08).material=y,C(new Ce(.34,.05,.11,1,.02),0,.985,-.662,-.36).material=d,C(new Ce(.34,.055,.12,1,.02),0,.815,-.718,-.36).material=d,c.add(Gt(new T(0,.83,-.71),new T(0,.99,-.658),.062,E,12));for(let M of[-1,1])C(new Fe(.017,.017,.045,6),M*.17,.985,-.662,0,0,Math.PI/2).material=g,C(new Fe(.017,.017,.045,6),M*.17,.815,-.718,0,0,Math.PI/2).material=g;C(new G(new Ce(.4,.44,.28,3,.1),u),0,1.06,-.82,.22),C(new Ie(.28,.08,.05),0,1.22,-.93,.25).material=y;let he=C(new at(.105,16,10),0,1.02,-1,0,0,0);he.scale.set(1.1,1,.62),he.material=x,C(new ut(.113,.018,5,22),0,1.02,-.997).material=E;for(let M of[-1,1])C(new at(.026,8,6),M*.207,1.05,-.9).material=_,C(new Ce(.03,.05,.06,1,.012),M*.2,1.05,-.875).material=H;if(e){let M=$t(15202559,1.9,.7);M.position.set(0,1.02,-1.08),c.add(M)}c.add(Gt(new T(-.4,1.28,-.79),new T(.4,1.28,-.79),.025,f));for(let M of[-1,1])c.add(Gt(new T(M*.28,1.28,-.8),new T(M*.4,1.31,-.79),.036,h)),c.add(Gt(new T(M*.34,1.3,-.8),new T(M*.46,1.42,-.8),.014,f)),C(new G(new Ce(.15,.085,.035,2,.03),d),M*.46,1.45,-.81,0,M*.18,0),C(new ft(.115,.055),M*.46,1.45,-.79,0,0,0).material=B,C(new Fe(.034,.034,.04,10),M*.425,1.285,-.79,0,0,Math.PI/2).material=g,c.add(Gt(new T(M*.3,1.285,-.765),new T(M*.43,1.26,-.72),.009,g,6)),C(new at(.014,6,5),M*.43,1.26,-.72).material=g,C(new Ce(.055,.055,.08,1,.02),M*.3,1.315,-.755).material=E,C(new Fe(.03,.03,.035,10),M*.3,1.35,-.755).material=h,C(new at(.024,6,5),M*.34,1.3,-.8).material=E,c.add(Gt(new T(M*.12,1.12,-.72),new T(M*.17,1.275,-.78),.022,E,8)),Qi(c,[new T(M*.29,1.25,-.79),new T(M*.27,1.2,-.87),new T(M*.18,1.14,-.9),new T(M*.12,1.08,-.92)],.007,S,10,4);C(new Ie(.24,.035,.12),0,1.35,-.78,-.35),C(new Ie(.18,.012,.075),0,1.376,-.783,-.35).material=gt(6940159,1.6);let ve=new Ci({color:7125224,roughness:.08,metalness:.2,transparent:!0,opacity:.26,side:vt,depthWrite:!1});C(new G(new ft(.42,.42),ve),0,1.38,-.93,-.38);for(let M of[-1,1])C(new Ie(.035,.04,.03),M*.17,1.2,-.87,-.38).material=E;if(C(new Ie(.36,.045,.85),0,.27,.15).material=P,C(new Ie(.1,.035,.6),.32,.34,.12).material=P,o){let M=Gh("rear"),ee=Gh("side"),de=new At({map:M,emissiveMap:M,emissive:16777215,emissiveIntensity:.42,roughness:.58,metalness:.1}),ne=new At({map:ee,emissiveMap:ee,emissive:16777215,emissiveIntensity:.36,roughness:.6,metalness:.1}),xe=[ne,ne,d,d,de,ne],De=new Ie(.82,.74,.72),Se=new G(De,xe);C(Se,0,1.62,.69,-.02,0,0);for(let L of[-1,1])for(let A of[-1,1]){C(new Ce(.05,.78,.05,1,.02),L*.41,1.62,.69+A*.36).material=d;for(let Z of[-1,1])C(new Ce(.075,.075,.075,1,.02),L*.402,1.62+Z*.368,.69+A*.352).material=E}C(new Ce(.85,.045,.75,1,.02),0,1.988,.69).material=d;for(let L of[-1,1])C(new Fe(.022,.022,.12,8),L*.22,1.995,1.045,0,0,Math.PI/2).material=g,C(new Ce(.05,.1,.03,1,.012),L*.27,1.86,1.052).material=E,C(new Ie(.06,.035,.018),L*.27,1.86,1.07).material=g,C(new Ie(.012,.04,.72),L*.421,1.29,.69).material=U;C(new Ie(.84,.04,.012),0,1.29,1.056).material=U,C(new Ie(.76,.055,.62),0,1.22,.62);for(let L of[-1,1]){C(new Ie(.04,.12,.72),L*.3,1.14,.67).material=E,c.add(Gt(new T(L*.3,1.2,.96),new T(L*.24,1.08,.8),.012,E,6));for(let A of[.42,.4+.5])C(new Fe(.034,.034,.028,10),L*.32,1.258,A).material=h}C(new Ie(.82,.045,.04),0,1.25,.98).material=E}else{C(new Ce(.34,.035,.36,1,.015),0,1.02,.82).material=d,C(new Ie(.12,.025,.012),0,1.04,1.005).material=b;for(let M of[-1,1])c.add(Gt(new T(M*.14,1.02,.78),new T(M*.2,.98,.62),.01,E,6))}for(let M of[-1,1])c.add(Gt(new T(M*.17,1.11,.5),new T(M*.19,1.17,.86),.012,E,8));c.add(Gt(new T(-.19,1.17,.86),new T(.19,1.17,.86),.012,E,8));let $=new G(new ut(.48,.04,5,16,Math.PI*.7),d);$.position.set(0,.43,.58),$.rotation.set(.12*Math.PI,Math.PI/2,0),c.add($),C(new Ce(.28,.045,.09,1,.02),0,.605,.14,.9).material=E;for(let M of[-1,1])c.add(Gt(new T(M*.14,.6,.16),new T(M*.19,.54,.32),.012,E,6));if(s){let M=Pt(527638,.58,.18),ee=Pt(461586,.8,.06),de=Pt(329999,.65,.1),ne=Pt(263948,.55,.16),xe=new At({color:529446,roughness:.2,metalness:.7}),De=new Ci({color:397340,roughness:.06,metalness:.7,clearcoat:1}),Se=new T(0,1.3,.12),L=new T(0,1.8,-.14),A=new T().subVectors(L,Se),Z=A.length();A.normalize();let ue=ur(Se,L,.225,M,12);c.add(ue);for(let[Te,Re]of[[.38,n],[.62,16777215]]){let Me=new G(new ut(.233,.011,5,24),gt(Re,Te>.5?1.1:2.2));Me.position.copy(Se).addScaledVector(A,Z*Te),Me.quaternion.setFromUnitVectors(rd,A),c.add(Me)}C(new Fe(.09,.1,.16,12),0,1.88,-.16).material=M,C(new G(new at(.235,24,18),xe),0,2.05,-.2).scale.set(.95,1.02,1.05),C(new G(new at(.238,18,12,Math.PI*.58,Math.PI*.84,Math.PI*.34,Math.PI*.25),De),0,2.05,-.2).scale.set(.95,1.02,1.05),C(new Ie(.24,.032,.022),0,2.075,.036).material=gt(n,2.6),C(new Ie(.065,.11,.02),.08,2,.076,.25).material=gt(n,1.9),C(new Ie(.065,.11,.02),-.08,2,.076,.25).material=gt(n,1.9);for(let[Te,Re,Me]of[[-.08,2.22,.02],[0,2.235,.06],[.08,2.22,.02]])C(new Ce(.045,.018,.1,1,.009),Te,Re,Me,.3).material=v;C(new Ce(.205,.07,.09,1,.025),0,1.9,-.33).material=E;for(let Te of[-1,1])C(new Ce(.052,.085,.1,1,.018),Te*.225,2.01,-.18).material=E;C(new Fe(.007,.007,.22,6),.24,2.17,-.17,0,0,.12).material=E,C(new at(.014,6,5),.253,2.28,-.17).material=y,Qi(c,[new T(0,1.33,-.055),new T(0,1.55,-.205),new T(0,1.75,-.295)],.0075,z,10,4),C(new Ce(.105,.085,.05,1,.02),.13,1.43,-.175,.25).material=z;for(let Te of[-1,1]){let Re=new T(Te*.24,1.75,-.1),Me=new T(Te*.33,1.52,-.39),$e=new T(Te*.38,1.29,-.78);c.add(ur(Re,Me,.078,M,8)),c.add(ur(Me,$e,.066,M,8));let be=C(new at(.07,10,8),$e.x,$e.y,$e.z);be.material=de,be.scale.set(1.05,.85,1.25),C(new Ce(.17,.085,.185,1,.035),Te*.235,1.755,-.105,.05,0,Te*.06).material=z,C(new at(.086,10,8),Me.x,Me.y,Me.z).material=z,Ii(c,Re,Me,.9,.079,.011,z,10),Ii(c,Me,$e,.88,.069,.011,z,10),Ii(c,Me,$e,.97,.071,.006,U,12)}for(let Te of[-1,1]){let Re=new T(Te*.16,1.28,.12),Me=new T(Te*.32,.93,-.14),$e=new T(Te*.33,.57,.12);c.add(ur(Re,Me,.105,ee,8)),c.add(ur(Me,$e,.082,ee,8));let be=C(new G(new Ce(.14,.12,.31,2,.045),ne),Te*.34,.5,.17,.08);be.rotation.y=Te*.12,C(new at(.098,10,8),Me.x,Me.y,Me.z).material=ee,C(new Ce(.135,.09,.16,1,.03),Te*.32,.945,-.2,.32).material=z,C(new Ce(.15,.032,.33,1,.015),Te*.34,.456,.17,0,Te*.12,0).material=h,C(new Ce(.143,.065,.075,1,.02),Te*.34,.48,.305,0,Te*.12,0).material=z,C(new Ce(.13,.055,.075,1,.02),Te*.34,.48,.045,0,Te*.12,0).material=z}C(new ut(.19,.035,6,20,Math.PI),0,1.83,-.15,.5,0,0).material=M}if(e){let M=new ys(n,18,5.5,2);M.position.set(0,.38,.25),c.add(M);let ee=new ys(16720952,10,4.5,2);ee.position.set(0,1.12,1.08),c.add(ee)}if(r){let M=Pt(1779255,.4,.8),ee=.44,de=.26,ne=a||0,xe=.43*(1-Math.cos(ne)),De=-(ee*Math.sin(ne)+xe)/Math.cos(ne),Se=new T(.145,.445,.2),L=new T(ee,De+.022,de);C(new Ce(.075,.12,.11,1,.025),.115,.47,.2).material=E,C(new Fe(.034,.034,.095,10),.17,.44,.208,0,0,Math.PI/2).material=M,c.add(Gt(Se,L,.022,M,8)),c.add(Gt(Se.clone().lerp(L,.62),L,.015,g,8));for(let A=0;A<5;A++)Ii(c,Se,L,.1+A*.055,.029,.006,g,10);C(new Ce(.13,.03,.2,1,.012),ee,De+.015,de,0,0,-ne).material=h,C(new Ie(.1,.012,.16),ee,De+.036,de,0,0,-ne).material=M,C(new Ce(.035,.03,.07,1,.01),ee+.075,De+.014,de,0,0,-ne).material=M}return e&&(Ji(N),Ji(O)),Ln(c,{name:"bike-static"}),c.name=e?"courier-bike":"parked-bike",c.userData.wheels=l,c.userData.hero=e,c.userData.baseY=.015,c}function Sv(i,e,t){let n=i.userData.baseY??.015;i.position.y=n+Math.sin(t*2.1)*.011+Math.sin(t*5.3)*.004,i.rotation.z=Math.sin(t*1.15)*.006,i.rotation.x=Math.sin(t*.8)*.004;for(let s of i.userData.wheels)s.rotation.x-=e*2.6}function Tv(i){let e=sd({hero:!0,bodyColor:1124422,accent:ie.cyan});e.position.set(2,.015,28),i.add(e),o0(i,2,.027,28.05,2.4,4.2,0,.72),o0(i,2,.031,26.65,1.1,1.4,0,.22);let t=[{x:-19.2,z:-.35,rot:1.05,lean:.11,color:2693944,accent:ie.pink},{x:-22.7,z:-11.8,rot:2.2,lean:.12,color:1062216,accent:ie.cyan},{x:19.45,z:-2,rot:-.85,lean:-.1,color:2824480,accent:ie.amber},{x:21.9,z:-15.2,rot:2.55,lean:.11,color:1122108,accent:ie.violet}];for(let n of t){let s=sd({hero:!1,rider:!1,deliveryBox:!1,kickstand:!0,kickstandLean:n.lean,bodyColor:n.color,accent:n.accent});s.position.set(n.x,.165,n.z),s.rotation.y=n.rot,s.rotation.z=n.lean,s.scale.setScalar(.94),i.add(s),o0(i,n.x,.172,n.z,1.5,2.5,n.rot,.42)}return vn((n,s)=>Sv(e,n,s)),{hero:e,parked:t}}function Av(i,e={}){let t=new nt,n=e.radius??i.range(.6,.7),s=e.tint??new Pe(i.pick(Rv)),o=e.clear??!0,r=e.colored??i.chance(.14),a=Pt(1845045,.32,.86),c=Pt(1713717,.36,.84),l=Pt(462873,.76,.08),h=new G(new Fe(.012,.012,1.12,6),a);h.position.y=1.6,t.add(h);let f=new nt;f.position.y=2.1,t.add(f);let u=r?new Ci({color:s,roughness:.28,metalness:.05,transparent:!0,opacity:.52,side:vt,depthWrite:!1,clearcoat:.7,clearcoatRoughness:.15}):new Ci({color:13233407,roughness:.05,metalness:.08,transparent:!0,opacity:.2,side:vt,depthWrite:!1,clearcoat:1,clearcoatRoughness:.04,emissive:new Pe(2049384),emissiveIntensity:.55}),d=new at(n,20,7,0,gi,0,Math.PI/2),p=new G(d,u);p.scale.y=.56,p.renderOrder=4,f.add(p);let g=[],m=8;for(let U=0;U<m;U++){let B=U/m*gi;g.push(0,n*.56,0,Math.cos(B)*n,.005,Math.sin(B)*n)}let y=28;for(let U=0;U<y;U++){let B=U/y*gi,C=(U+1)/y*gi;g.push(Math.cos(B)*n,.004,Math.sin(B)*n,Math.cos(C)*n,.004,Math.sin(C)*n)}let b=new Or({color:13823999,transparent:!0,opacity:r?.25:.56,depthWrite:!1}),_=new xt;_.setAttribute("position",new je(g,3)),f.add(new ma(_,b));let x=n*.56,P=new G(new ut(n,.009,4,40),c);P.rotation.x=Math.PI/2,P.position.y=.006,f.add(P);let E=new at(.018,6,4);for(let U=0;U<m;U++){let B=U/m*gi,C=[];for(let N=0;N<=5;N++){let O=N/5*(Math.PI/2);C.push(new T(Math.cos(B)*n*Math.sin(O),x*Math.cos(O),Math.sin(B)*n*Math.sin(O)))}Qi(f,C,.0055,c,8,4);let D=new G(E,c);D.position.set(Math.cos(B)*n,.006,Math.sin(B)*n),f.add(D)}let R=2.1-.29,w=new G(new Fe(.034,.03,.06,12),a);w.position.y=R,t.add(w);let z=new G(new ut(.034,.008,4,14),c);z.rotation.x=Math.PI/2,z.position.y=R+.035,t.add(z);for(let U=0;U<m;U++){let B=U/m*gi,C=new T(Math.cos(B)*n*.46,x*Math.sqrt(1-.46*.46),Math.sin(B)*n*.46),D=new T(0,R-2.1,0);Qi(f,[D,C],.0035,c,4,3)}let v=new G(new Ai(.025,.13,8),c);v.position.y=x+.075,f.add(v);for(let U of[2.045,1.83]){let B=new G(new Fe(.024,.028,.055,10),a);B.position.y=U,t.add(B)}let S=new G(new Fe(.019,.021,.25,12),l);S.position.y=1.12,t.add(S);for(let U of[1.03,1.08,1.13,1.18,1.23]){let B=new G(new ut(.021,.0035,4,12),c);B.rotation.x=Math.PI/2,B.position.y=U,t.add(B)}let H=Qi(t,[new T(0,1.04,0),new T(0,.995,.015),new T(0,.96,.065),new T(0,.953,.13),new T(0,.98,.18)],.014,l,12,6);return H.name="umbrella-crook",Ln(t,{name:"umbrella-static"}),t.rotation.z=i.range(-.07,.07),t.rotation.x=i.range(-.04,.04),t.userData.canopyGroup=f,t.userData.baseTilt=t.rotation.z,t}function Cv(i,e={}){let{umbrella:t=e.umbrella??!1,clearUmbrella:n=!0,scale:s=1,longCoat:o=e.longCoat??i.chance(.32),accent:r=e.accent??i.pick([ie.cyan,ie.pink,ie.violet,ie.amber]),coatColor:a=e.coatColor??i.pick(wv),hood:c=e.hood??i.chance(.28),backpack:l=e.backpack??i.chance(.35),headColor:h=e.headColor??i.pick([1445903,1905938,986125,2431510])}=e,f=new nt,u=new nt;f.add(u);let d=Pt(a,.78,.08),p=Pt(i.pick([396051,659483,855060]),.84,.04),g=Pt(263949,.55,.14),m=Pt(h,.7,.05),y=gt(r,1.7),b=Pt(329999,.66,.1),_=Pt(725791,.56,.3),x=Pt(7043981,.3,.9),P=Pt(461842,.58,.12),E=Pt(729396,.16,.72),R=.88,w=new nt;w.name="person-body",u.add(w);let z=new G(new Bn(.185,.42,10,6),d);z.position.y=1.22,w.add(z);let v=new G(new at(.118,10,8),d);if(v.position.set(0,1.7,-.01),w.add(v),c){let ve=new G(new at(.151,14,10,Math.PI*.74,Math.PI*1.52,0,Math.PI*.68),Mv(a));ve.position.set(0,1.705,-.035),ve.scale.set(.96,1.07,1.02),w.add(ve)}w.add(new G(new Fe(.062,.07,.13,10),m).translateX(0).translateY(1.54).translateZ(-.01));let S=new G(new ut(.135,.033,6,18),d);S.rotation.x=Math.PI/2,S.position.set(0,1.57,-.004),w.add(S);let H=new G(new Ce(.148,.078,.062,1,.025),P);H.position.set(0,1.665,.078),w.add(H);let U=new G(new Ce(.178,.032,.028,1,.012),E);U.position.set(0,1.724,.103),w.add(U);let B=new G(new Ie(.105,.012,.012),x);B.position.set(-.012,1.732,.119),w.add(B);let C=new G(new Fe(.034,.036,.04,10),x);C.rotation.z=Math.PI/2,C.position.set(.115,1.706,0),w.add(C);let D=new G(new Fe(.006,.006,.2,5),x);if(D.position.set(.133,1.815,-.01),D.rotation.z=-.18,w.add(D),o){let ve=new G(new Fe(.195,.3,.58,10,1),d);ve.position.y=.92,w.add(ve);let $=new G(new ut(.3,.012,4,22),_);$.rotation.x=Math.PI/2,$.position.y=.64,w.add($);let M=new G(new ut(.205,.018,5,22),_);M.rotation.x=Math.PI/2,M.position.y=1.185,w.add(M);let ee=new G(new Ce(.065,.05,.025,1,.012),x);ee.position.set(0,1.185,.206),w.add(ee),Qi(w,[new T(0,1.17,.195),new T(0,.94,.243),new T(0,.68,.297)],.008,_,10,4);for(let de of[-1,1]){let ne=new G(new Ce(.11,.095,.026,1,.02),_);ne.position.set(de*.125,.925,.219),w.add(ne)}}Qi(w,[new T(0,1.445,.168),new T(0,1.26,.184),new T(0,1.06,.178)],.0065,_,10,4);let N=new G(new Ce(.022,.045,.018,1,.007),x);N.position.set(0,1.41,.178),w.add(N);for(let ve of[-1,1]){let $=new G(new Ce(.098,.022,.018,1,.008),_);$.position.set(ve*.092,1.283,.165),$.rotation.z=ve*-.1,w.add($)}let O=new G(new Ie(.045,.34,.018),y);if(O.position.set(0,1.28,-.205),u.add(O),l){let ve=new G(new Ce(.28,.36,.16,2,.045),d);ve.position.set(0,1.26,-.28),w.add(ve);let $=new G(new ut(.06,.011,4,12,Math.PI),_);$.rotation.x=Math.PI/2,$.position.set(0,1.445,-.28),w.add($);let M=new G(new Ce(.18,.14,.05,1,.025),_);M.position.set(0,1.175,-.367),w.add(M);let ee=new G(new Ie(.145,.015,.014),x);ee.position.set(0,1.222,-.392),w.add(ee);for(let ne of[-1,1]){let xe=new G(new Ce(.058,.18,.105,1,.024),d);xe.position.set(ne*.157,1.19,-.28),w.add(xe);let De=new G(new Ce(.034,.35,.02,1,.009),_);De.position.set(ne*.105,1.31,.168),De.rotation.x=-.045,w.add(De);let Se=new G(new Ce(.048,.045,.022,1,.01),x);Se.position.set(ne*.105,1.235,.187),w.add(Se)}let de=new G(new Ie(.04,.22,.016),y);de.position.set(0,1.35,-.365),w.add(de)}let K=new Bn(.057,.42,3,7),F=ve=>{let $=new G(new ut(.059,.013,5,14),b);$.rotation.x=Math.PI/2,$.position.y=-.475,ve.add($);let M=new G(new Ce(.09,.115,.08,1,.03),b);M.position.set(0,-.535,.004),ve.add(M);let ee=new G(new Ce(.027,.055,.035,1,.012),b);return ee.position.set(0,-.512,.052),ve.add(ee),Ln(ve,{name:"person-arm"}),ve},fe=new nt;fe.position.set(-.245,1.47,0),fe.rotation.z=-.1;let k=new G(K,d);k.position.y=-.27,fe.add(k),F(fe),u.add(fe);let re=new nt;re.position.set(.245,1.47,0),re.rotation.z=.1;let X=new G(K,d);X.position.y=-.27,re.add(X),F(re),u.add(re);let J=new Bn(.073,.72,3,7),ce=ve=>{let $=new nt;$.position.set(ve,R,0);let M=new G(J,p);M.position.y=-.435,$.add(M);let ee=new G(new Fe(.081,.095,.2,10),g);ee.position.set(0,-.77,.012),$.add(ee);let de=new G(new Ce(.15,.085,.265,2,.035),g);de.position.set(0,-.833,.055),$.add(de);let ne=new G(new Ce(.16,.024,.28,1,.01),g);ne.position.set(0,-.868,.055),$.add(ne);let xe=new G(new Ce(.135,.035,.06,1,.015),g);return xe.position.set(0,-.848,.17),$.add(xe),Ln($,{name:"person-leg"}),u.add($),$},Q=ce(-.11),le=ce(.11),q=null;if(t){q=Av(i,{clear:n,colored:e.umbrellaColored,tint:e.umbrellaTint,radius:e.umbrellaRadius}),re.rotation.x=-.86,re.rotation.z=-.16,re.updateMatrix();let ve=new T(0,-.535,.004).applyMatrix4(re.matrix);q.position.set(ve.x,0,ve.z),q.rotation.x=0,q.rotation.z=0,q.userData.baseTilt=0,u.add(q),fe.rotation.x=.05,Q.rotation.x=.15,le.rotation.x=-.15}Ji(fe),Ji(Q),Ji(le),q&&Ji(q),e.mode!=="static"&&!t&&Ji(re),Ln(u,{name:"person-body"}),u.scale.setScalar(s*(e.heightScale??1)),u.position.y=0;let he={root:f,visual:u,leftLeg:Q,rightLeg:le,leftArm:fe,rightArm:re,umbrellaGroup:q,hasUmbrella:t,phase:i.range(0,gi),accent:r};return Jr(f,1),he}function Pv(i){let e=Wt(77331),t=[],n=new nt;n.name="crowd",i.add(n);let s=c=>{let l=Cv(e,c);return l.root.position.set(c.x,c.y,c.z),c.mode==="static"?l.root.rotation.y=c.rot??0:c.mode==="x"?l.root.rotation.y=c.dir>0?Math.PI/2:-Math.PI/2:c.mode==="z"&&(l.root.rotation.y=c.dir>0?0:Math.PI),n.add(l.root),t.push({...l,...c}),l};s({mode:"x",x:-15.4,y:.03,z:23.4,min:-23,max:16,dir:1,speed:.58,umbrella:!0,scale:1.03,longCoat:!0,accent:ie.cyan,clearUmbrella:!0}),s({mode:"x",x:-11,y:.03,z:20.6,min:-23,max:16,dir:1,speed:.46,umbrella:!0,scale:.95,accent:ie.pink,clearUmbrella:!0,hood:!0}),s({mode:"x",x:1.6,y:.03,z:7.5,min:-19,max:19,dir:-1,speed:.7,umbrella:!0,scale:1.01,accent:ie.violet,backpack:!0}),s({mode:"x",x:-11.4,y:.03,z:5.9,min:-19,max:19,dir:1,speed:.78,umbrella:!0,scale:.93,accent:ie.amber}),s({mode:"x",x:8.9,y:.03,z:3.6,min:-19,max:19,dir:-1,speed:.64,umbrella:!1,scale:1,hood:!0,longCoat:!0,accent:ie.cyan,backpack:!0}),s({mode:"x",x:14,y:.03,z:8.6,min:-19,max:19,dir:1,speed:.55,umbrella:!0,scale:.98,accent:ie.pink,clearUmbrella:!0});let o=[[-24.25,14,-1,.86,!0,1,ie.cyan],[-24.75,1,1,.8,!0,.95,ie.pink],[-25.15,-9,-1,.72,!1,1.02,ie.violet],[-25.55,-21.5,1,.83,!0,.97,ie.amber],[-24.45,-31,-1,.9,!0,1,ie.cyan],[-25.35,-46,1,.77,!0,.95,ie.pink],[-24.95,-57,-1,.86,!1,.98,ie.violet],[-25.25,-68,1,.9,!0,.96,ie.cyan],[-24.65,-84,-1,.95,!0,1,ie.amber]];for(let[c,l,h,f,u,d,p]of o)s({mode:"z",x:c,y:.165,z:l,min:-95,max:26,dir:h,speed:f,umbrella:u,scale:d,accent:p,clearUmbrella:!0});let r=[[23.6,13,1,.82,!0,1,ie.cyan],[24.1,2.5,-1,.74,!0,.92,ie.pink],[24.55,-11,1,.86,!1,1.03,ie.cyan],[23.85,-21,-1,.78,!0,.95,ie.violet],[24.3,-32.5,1,.92,!0,.98,ie.amber],[24.7,-39.5,-1,.7,!1,.97,ie.pink],[24,-56,1,.84,!0,.95,ie.cyan]];for(let[c,l,h,f,u,d,p]of r)s({mode:"z",x:c,y:.165,z:l,min:-75,max:24,dir:h,speed:f,umbrella:u,scale:d,accent:p,clearUmbrella:!0});let a=[[-19.75,8.3,.55,!0,1.02,ie.cyan],[-20.95,7.35,-.25,!0,.95,ie.pink],[21.35,-17.2,2.45,!1,1,ie.amber],[20.25,-15.9,2,!0,.94,ie.violet],[-22.2,-36,.75,!0,.98,ie.cyan],[20.6,-35.4,2.8,!0,.96,ie.pink]];for(let[c,l,h,f,u,d]of a)s({mode:"static",x:c,y:.165,z:l,rot:h,umbrella:f,scale:u,accent:d,speed:0,longCoat:e.chance(.5),clearUmbrella:!0,phase:e.range(0,gi)});return vn((c,l)=>{for(let h of t){if(h.mode==="static"){let d=Math.sin(l*1.1+h.phase)*.006;h.visual.position.y=d,h.umbrellaGroup&&(h.umbrellaGroup.rotation.z=h.umbrellaGroup.userData.baseTilt+Math.sin(l*.8+h.phase)*.025),h.leftArm.rotation.x=Math.sin(l*.5+h.phase)*.03;continue}h.mode==="x"?(h.root.position.x+=h.dir*h.speed*c,h.dir>0&&h.root.position.x>h.max&&(h.root.position.x=h.min),h.dir<0&&h.root.position.x<h.min&&(h.root.position.x=h.max)):(h.root.position.z+=h.dir*h.speed*c*.72,h.dir>0&&h.root.position.z>h.max&&(h.root.position.z=h.min),h.dir<0&&h.root.position.z<h.min&&(h.root.position.z=h.max)),h.phase+=c*(h.speed*5.2+.5);let f=Math.sin(h.phase)*.52,u=Math.abs(Math.sin(h.phase))*.028;h.visual.position.y=u,h.hasUmbrella?(h.leftLeg.rotation.x=f,h.rightLeg.rotation.x=-f,h.leftArm.rotation.x=-f*.55,h.umbrellaGroup&&(h.umbrellaGroup.rotation.z=h.umbrellaGroup.userData.baseTilt+Math.sin(h.phase*.55+.4)*.035,h.umbrellaGroup.rotation.x=Math.sin(h.phase*.5)*.025)):(h.leftLeg.rotation.x=f,h.rightLeg.rotation.x=-f,h.leftArm.rotation.x=-f*.75,h.rightArm.rotation.x=f*.75)}}),{root:n,people:t}}function od(i){let e=new nt;e.name="people",i.add(e);let t=Tv(e),n=Pv(e);return{group:e,bikes:t,crowd:n}}var gi,rd,Ib,s0,r0,el,Lb,Db,id,a0,wv,Rv,ad=Lt(()=>{kt();Ga();qi();to();$a();gi=Math.PI*2,rd=new T(0,0,1),Ib=new T(0,1,0),s0=new Map;r0=new Map;el=null;Lb=new T,Db=new T,id=new T,a0=new T;wv=[462102,791586,1380377,1839655,2167311,661276,1118488,1514533],Rv=[13626111,12313855,15004927,11858175,15916287,14084607]});function Dv(i,e,t){let n=new nt;n.name="rain";let s={uTime:{value:0},uScale:{value:900},uOpacity:{value:1},uWind:{value:new ae(-1.6,2.2)}},o=(h,f,u,d,p,g,m,y)=>{let b=Wt(y),_=new Float32Array(h*3),x=new Float32Array(h),P=new Float32Array(h);for(let z=0;z<h;z++)_[z*3]=b.range(-f,f),_[z*3+1]=b.range(0,d),_[z*3+2]=b.range(-u,u),x[z]=b.range(14,25),P[z]=b.range(p,g);let E=new xt;E.setAttribute("position",new Ht(_,3)),E.setAttribute("aSpeed",new Ht(x,1)),E.setAttribute("aSize",new Ht(P,1));let R=new bt({uniforms:{uTime:s.uTime,uScale:s.uScale,uOpacity:{value:m},uWind:{value:new ae(-f*.05,u*.03)},uHeight:{value:d},uSlant:{value:.32}},vertexShader:Iv,fragmentShader:Lv,transparent:!0,blending:sn,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}),w=new ds(E,R);return w.frustumCulled=!1,w.layers.set(t),w.renderOrder=8,w},r=o(2e3,20,22,36,.5,1.05,.5,9101),a=o(2500,40,42,56,.8,1.6,.25,9102),c=o(1700,80,90,80,1.3,2.6,.1,9103);n.add(r,a,c);let l=new ae;return vn((h,f)=>{r.material.uniforms.uTime.value=f,a.material.uniforms.uTime.value=f,c.material.uniforms.uTime.value=f,e.getDrawingBufferSize(l);let u=l.y/(2*Math.tan($r.degToRad(i.fov*.5)));r.material.uniforms.uScale.value=u,a.material.uniforms.uScale.value=u,c.material.uniforms.uScale.value=u;let d=Math.max(0,i.position.y-4);r.position.set(i.position.x,d,i.position.z),a.position.set(i.position.x,Math.max(0,i.position.y-14),i.position.z),c.position.set(i.position.x,0,i.position.z)}),n}function Hv(){let i=Wt(55221),e=[{x:20.75,y:.25,z:-7.55,count:96,rise:10.5,spread:2.2,drift:[-.5,.85]},{x:9.55,y:.06,z:-19.5,count:56,rise:5.4,spread:1.6,drift:[-.2,-.35]},{x:18.45,y:.22,z:-44,count:72,rise:8.5,spread:1.9,drift:[.35,.3]}],t=e.reduce((f,u)=>f+u.count,0),n=new Float32Array(t*3),s=new Float32Array(t*4),o=new Float32Array(t*4),r=0;for(let f of e)for(let u=0;u<f.count;u++)n[r*3]=f.x+i.range(-.45,.45),n[r*3+1]=f.y+i.range(0,.2),n[r*3+2]=f.z+i.range(-.35,.35),s[r*4]=i(),s[r*4+1]=i.range(.035,.072),s[r*4+2]=i.range(.62,1.3),s[r*4+3]=i.range(1.8,f.spread+2.3),o[r*4]=f.drift[0]+i.range(-.6,.6),o[r*4+1]=f.drift[1]+i.range(-.6,.6),o[r*4+2]=f.rise*i.range(.6,1),o[r*4+3]=i.range(.25,1.3),r++;let a=new xt;a.setAttribute("position",new Ht(n,3)),a.setAttribute("aParams",new Ht(s,4)),a.setAttribute("aDrift",new Ht(o,4));let c=new bt({uniforms:{uTime:{value:0},uScale:{value:900},uColor:{value:new Pe(.36,.45,.62)},uOpacity:{value:.34}},vertexShader:Nv,fragmentShader:Uv,transparent:!0,depthWrite:!1,depthTest:!0,blending:Xn,toneMapped:!1,fog:!1}),l=new ds(a,c);l.frustumCulled=!1,l.renderOrder=7;let h=new ae;return vn((f,u)=>{c.uniforms.uTime.value=u}),{points:l,material:c,scaleVec:h}}function Ov(){let i=new nt;i.name="ground-haze";let e=[{x:9,y:2.1,z:-20,wx:48,wy:9,color:3046655,opacity:.055,speed:.016,phase:.2},{x:-14,y:1.8,z:-38,wx:52,wy:8,color:3197183,opacity:.05,speed:.021,phase:1.1},{x:18,y:2.4,z:-62,wx:58,wy:10,color:16730312,opacity:.045,speed:.013,phase:2.3},{x:-4,y:3,z:-82,wx:80,wy:12,color:4025599,opacity:.055,speed:.018,phase:3.2},{x:5,y:1.5,z:-8,wx:34,wy:6,color:4955135,opacity:.045,speed:.024,phase:4.4},{x:24,y:1.2,z:-2,wx:26,wy:7,color:16735186,opacity:.04,speed:.02,phase:5.1}],t=[];for(let n of e){let s=$t(n.color,[n.wx,n.wy],n.opacity,{renderOrder:1});s.position.set(n.x,n.y,n.z),s.layers.set(1),i.add(s),t.push({sprite:s,baseX:n.x,baseZ:n.z,speed:n.speed,phase:n.phase,baseOpacity:n.opacity})}return vn((n,s)=>{for(let o of t)o.sprite.position.x=o.baseX+Math.sin(s*o.speed*2+o.phase)*4.2,o.sprite.position.z=o.baseZ+Math.cos(s*o.speed*1.3+o.phase)*2.2,o.sprite.material.opacity=o.baseOpacity*(.84+.16*Math.sin(s*.27+o.phase))}),i}function ld(i,e,t){let n=new nt;n.name="weather",i.add(n);let s=Dv(e,t,1);n.add(s);let o=Hv();n.add(o.points);let r=Ov();n.add(r);let a=new ae;return vn(()=>{t.getDrawingBufferSize(a);let c=a.y/(2*Math.tan($r.degToRad(e.fov*.5)));o.material.uniforms.uScale.value=c}),{group:n,rain:s,steam:o,haze:r}}var Iv,Lv,Nv,Uv,cd=Lt(()=>{kt();qi();Iv=`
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
`,Lv=`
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
`;Nv=`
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
`,Uv=`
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
`});function nl(i,e){let t=Math.sin(i*127.1+e*311.7)*43758.5453123;return t-Math.floor(t)}function kv(i,e){let t=Math.floor(i),n=Math.floor(e),s=i-t,o=e-n,r=s*s*(3-2*s),a=o*o*(3-2*o),c=nl(t,n),l=nl(t+1,n),h=nl(t,n+1),f=nl(t+1,n+1);return Zn(Zn(c,l,r),Zn(h,f,r),a)}function Fv(i,e){let t=0,n=.5;for(let s=0;s<4;s++)t+=n*kv(i,e),i=i*2.03+17.1,e=e*2.03+9.2,n*=.5;return t}function Vv(i){let e=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/e,i[1]/e,i[2]/e]}function Wv(i){let e=hd[i],t=e.sun?{...e.sun,direction:Vv(e.sun.direction)}:null,n=new Float32Array(io*il*4);for(let s=0;s<il;s++){let r=((s+.5)/il-.5)*Math.PI,a=Math.sin(r),c=Math.max(0,Math.cos(r));for(let l=0;l<io;l++){let f=((l+.5)/io-.5)*Math.PI*2,u=c*Math.cos(f),d=c*Math.sin(f),p,g,m;if(a>=0){let E=l0(0,.26,a),R=l0(.28,.9,a);p=Zn(Zn(e.horizon[0],e.mid[0],E),e.zenith[0],R),g=Zn(Zn(e.horizon[1],e.mid[1],E),e.zenith[1],R),m=Zn(Zn(e.horizon[2],e.mid[2],E),e.zenith[2],R)}else{let E=l0(0,.5,-a);p=Zn(e.horizon[0],e.ground[0],E),g=Zn(e.horizon[1],e.ground[1],E),m=Zn(e.horizon[2],e.ground[2],E)}let y=Fv(f*1.45+e.seed,r*2.25+e.seed*.4),b=1-e.cloudContrast*.5+e.cloudContrast*y;p*=b,g*=b,m*=b;let _=tl(r,.105)*.7+tl(r,.2)*.3;if(p+=e.haze[0]*_,g+=e.haze[1]*_,m+=e.haze[2]*_,t){let E=u*t.direction[0]+a*t.direction[1]+d*t.direction[2],R=Math.max(E,0),w=Math.pow(R,t.power)*t.glow,z=Math.pow(R,t.glowPower)*.25,v=w+z;p+=t.color[0]*v,g+=t.color[1]*v,m+=t.color[2]*v}let x=a<0?.45:1;for(let E of Gv){let R=Bv(f-E.lon),w=tl(R,E.lonWidth),z=tl(r-E.lat,E.latHeight*.52),v=w*z*e.neonScale*x;p+=E.color[0]*v,g+=E.color[1]*v,m+=E.color[2]*v}let P=(s*io+l)*4;n[P]=Math.max(0,p),n[P+1]=Math.max(0,g),n[P+2]=Math.max(0,m),n[P+3]=1}}return n}function fd(i){let e=new ir(i),t={},n={},s=[];for(let o of Object.keys(hd)){let r=Wv(o),a=new ua(r,io,il,zn,ei);a.mapping=Ir,a.colorSpace=li,a.magFilter=yn,a.minFilter=yn,a.wrapS=fi,a.wrapT=Wn,a.generateMipmaps=!1,a.flipY=!1,a.needsUpdate=!0,s.push(a);let c=e.fromEquirectangular(a);t[o]=c,n[o]=c.texture}e.dispose();for(let o of s)o.dispose();return{textures:n,targets:t}}var io,il,zv,Zn,l0,Bv,tl,Gv,hd,ud=Lt(()=>{kt();io=512,il=256,zv=i=>Math.max(0,Math.min(1,i)),Zn=(i,e,t)=>i+(e-i)*t,l0=(i,e,t)=>{let n=zv((t-i)/(e-i));return n*n*(3-2*n)},Bv=i=>Math.atan2(Math.sin(i),Math.cos(i)),tl=(i,e)=>Math.exp(-(i*i)/(e*e));Gv=[{lon:-.95,lat:.19,lonWidth:.2,latHeight:.3,color:[.2,1.15,1.55]},{lon:.78,lat:.19,lonWidth:.18,latHeight:.3,color:[1.4,.28,.95]},{lon:2.2,lat:.11,lonWidth:.24,latHeight:.24,color:[1.35,.58,.22]},{lon:-2.25,lat:.13,lonWidth:.2,latHeight:.28,color:[.72,.46,1.35]},{lon:3.02,lat:.16,lonWidth:.24,latHeight:.3,color:[.28,1.05,1.32]},{lon:-.18,lat:.26,lonWidth:.13,latHeight:.22,color:[1.12,.28,.72]}],hd={night:{zenith:[.008,.015,.045],mid:[.022,.04,.09],horizon:[.07,.1,.16],ground:[.006,.008,.012],haze:[.1,.075,.13],cloudContrast:.34,neonScale:.95,sun:null,seed:1.7},day:{zenith:[.13,.2,.32],mid:[.35,.45,.58],horizon:[.78,.84,.88],ground:[.1,.11,.12],haze:[.28,.25,.22],cloudContrast:.46,neonScale:.025,sun:{direction:[-.36,.64,.68],color:[4.6,4.2,3.5],power:38,glow:.22,glowPower:4},seed:3.1},dusk:{zenith:[.018,.02,.06],mid:[.12,.07,.16],horizon:[.5,.22,.2],ground:[.02,.015,.02],haze:[.36,.16,.1],cloudContrast:.4,neonScale:.65,sun:{direction:[.73,.055,.3],color:[3.2,1.45,.8],power:30,glow:.24,glowPower:3},seed:2.2}}});function dd({renderer:i,scene:e,sky:t,lights:n,bloomPass:s,initial:o="night"}){if(!i||!e||!t||!n?.hemi||!n?.key||!n?.fill)throw new Error("createTimeOfDaySystem: missing renderer, scene, sky or city lights");let r=[];e.traverse(d=>{d.isPointLight&&r.push({light:d,baseIntensity:d.intensity})});let a=fd(i),c={mode:so[o]?o:"night"};function l(d){let p=so[d];if(!p)throw new Error(`Unknown time mode: ${d}`);i.toneMappingExposure=p.exposure,i.setClearColor(p.clearColor,1),e.environment=a.textures[d],e.environmentIntensity=p.environmentIntensity,e.fog&&(e.fog.color.setHex(p.fogColor),e.fog.density=p.fogDensity),n.hemi.color.setHex(p.hemi.sky),n.hemi.groundColor.setHex(p.hemi.ground),n.hemi.intensity=p.hemi.intensity,n.key.color.setHex(p.key.color),n.key.intensity=p.key.intensity,n.key.position.set(...p.key.position),n.fill.color.setHex(p.fill.color),n.fill.intensity=p.fill.intensity,n.fill.position.set(...p.fill.position);for(let g of r)g.light.intensity=g.baseIntensity*p.pointScale;return t?.material?.uniforms?.uMode&&(t.material.uniforms.uMode.value=p.skyMode),s&&(s.strength=p.bloom.strength,s.radius=p.bloom.radius,s.threshold=p.bloom.threshold),c.mode=d,p}function h(){let d=so[c.mode],p=Es.indexOf(c.mode),g=Es[(p+1)%Es.length];return{mode:d.id,config:d,next:so[g]}}function f(d){return l(d),h()}function u(){let d=Es.indexOf(c.mode),p=Es[(d+1)%Es.length];return f(p)}return l(c.mode),{modes:so,order:Es,getMode:()=>c.mode,getSnapshot:h,setMode:f,cycle:u,applyMode:l,environment:a,pointLights:r.map(d=>d.light),helpers:{clamp:Xv}}}var so,Es,Xv,pd=Lt(()=>{ud();so={night:{id:"night",label:"\u591C\u665A",period:"NIGHT CITY",clock:"23:48",skyMode:0,exposure:.98,clearColor:198158,fogColor:463402,fogDensity:.0043,environmentIntensity:.5,hemi:{sky:3233448,ground:263694,intensity:.62},key:{color:5076223,intensity:1.12,position:[-40,90,50]},fill:{color:16732078,intensity:.36,position:[60,40,-40]},pointScale:.9,bloom:{strength:.4,radius:.56,threshold:.74}},day:{id:"day",label:"\u767D\u5929",period:"DAY CITY",clock:"11:20",skyMode:2,exposure:1.1,clearColor:7175821,fogColor:8031132,fogDensity:.0026,environmentIntensity:.95,hemi:{sky:12767974,ground:3818059,intensity:.36},key:{color:16773338,intensity:1.85,position:[-40,90,50]},fill:{color:9155796,intensity:.2,position:[60,40,-40]},pointScale:.55,bloom:{strength:.18,radius:.42,threshold:.86}},dusk:{id:"dusk",label:"\u9EC4\u660F",period:"DUSK CITY",clock:"18:42",skyMode:1,exposure:1.02,clearColor:1709089,fogColor:3877691,fogDensity:.0034,environmentIntensity:.74,hemi:{sky:10192568,ground:1708569,intensity:.45},key:{color:16753515,intensity:1.3,position:[-55,65,30]},fill:{color:7110143,intensity:.24,position:[60,40,-40]},pointScale:.78,bloom:{strength:.28,radius:.52,threshold:.82}}},Es=["night","day","dusk"],Xv=(i,e,t)=>Math.max(e,Math.min(t,i))});function Yv(i){let e=i.capabilities.maxTextureSize||2048,t=window.matchMedia?.("(pointer: coarse)")?.matches??!1,n=Math.min(window.innerWidth,window.innerHeight)<=620,s=t||n?2048:4096;for(;s>e;)s>>=1;return Math.max(512,s)}function qv(i){let e=Array.isArray(i)?i:[i];if(!e.length)return{lit:!1,opaque:!1,hasStandard:!1};let t=e.some(s=>s&&(s.isMeshStandardMaterial||s.isMeshPhysicalMaterial)),n=e.every(s=>s&&!s.transparent&&!s.isShaderMaterial&&(s.opacity===void 0||s.opacity>=.98));return{lit:t&&n,opaque:n,hasStandard:t}}function md({renderer:i,scene:e,sky:t,keyLight:n,city:s}){i.shadowMap.enabled=!0,i.shadowMap.type=ph,i.shadowMap.autoUpdate=!0;let o=new Set;s?.materials?.pavementMat&&o.add(s.materials.pavementMat);let r=0,a=0;e.traverse(d=>{if(!d.isMesh||d===t?.mesh)return;let p=Array.isArray(d.material)?d.material:[d.material];qv(p).lit&&(d.receiveShadow=!0,a++,p.some(m=>o.has(m))||(d.castShadow=!0,r++))}),n.target&&!n.target.parent&&e.add(n.target),n.target.position.set(0,0,-30),n.target.updateMatrixWorld(),n.castShadow=!0;let c=Yv(i);n.shadow.mapSize.set(c,c);let l=n.shadow.camera;l.left=-78,l.right=78,l.top=78,l.bottom=-78,l.near=1,l.far=320,l.updateProjectionMatrix(),n.shadow.bias=-35e-5,n.shadow.normalBias=.055,n.shadow.radius=3;let h=c,f=c;function u(d){let p=d<=0?h:Math.min(h,d===1?2048:1024);return p===f||(f=p,n.shadow.mapSize.set(p,p),n.shadow.map&&(n.shadow.map.dispose(),n.shadow.map=null)),f}return{get mapSize(){return f},baseMapSize:h,casters:r,receivers:a,cameraBounds:{left:-78,right:78,top:78,bottom:-78,near:1,far:320},bias:n.shadow.bias,normalBias:n.shadow.normalBias,type:"PCFSoftShadowMap",setQuality:u}}var gd=Lt(()=>{kt()});var jv=Ld(()=>{kt();ru();ou();au();hu();Hh();du();qi();yu();$u();nd();ad();cd();to();$a();pd();gd();var ln=document.getElementById("stage"),Td=document.getElementById("loading"),yd=document.getElementById("loader-step"),_d=document.getElementById("loader-pct"),Fn=document.getElementById("about"),Zv=document.getElementById("hint"),sl=document.getElementById("view-tag-text"),vd=[...document.querySelectorAll(".preset-btn")],ro=document.getElementById("btn-time"),xd=document.getElementById("time-label"),bd=document.getElementById("period-label"),Md=document.getElementById("clock-label"),$v={street:{position:new T(.2,2.55,36),target:new T(1.2,12.2,-62),tag:"CAM_01 \xB7 STREET LEVEL"},skyline:{position:new T(18,13.5,9),target:new T(8,23,-98),tag:"CAM_02 \xB7 TOWER SKYLINE"},aerial:{position:new T(-42,60,48),target:new T(2,17,-72),tag:"CAM_03 \xB7 AERIAL OVERVIEW"}},Kv={position:new T(.6,3,48),target:new T(.9,14,-62),tag:"CAM_01 \xB7 STREET LEVEL"};function wd(i){return i<.8}function Ed(i,e){let t=$v[i];if(!t||!wd(e))return t;if(i==="street")return Kv;let n=i==="aerial"?1.14:1.28;return{position:t.target.clone().add(t.position.clone().sub(t.target).multiplyScalar(n)),target:t.target.clone(),tag:t.tag}}function Sd(i){return wd(i)?67:59}var Jv={name:"CinemaGradeShader",uniforms:{tDiffuse:{value:null},uTime:{value:0},uResolution:{value:new ae(1,1)},uAberration:{value:.0015},uGrain:{value:.032},uVignette:{value:.35}},vertexShader:`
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
  `};function Ss(i,e){yd&&(yd.textContent=i),_d&&(_d.textContent=String(e).padStart(2,"0")),Td?.style.setProperty("--load-progress",`${e}%`)}function Ts(){return new Promise(i=>requestAnimationFrame(()=>i()))}function Rd(i){console.error("[neon-rain]",i);let e=document.getElementById("webgl-error");e&&(e.hidden=!1),Td?.classList.add("is-hidden"),document.body.classList.add("is-ready")}async function Qv(){if(!ln)throw new Error("Missing #stage");if(!window.WebGL2RenderingContext)throw new Error("WebGL 2 is not available in this browser.");let i=ln.clientWidth||window.innerWidth,e=ln.clientHeight||window.innerHeight,t=Math.min(window.screen.width,window.screen.height)<760,n=Math.min(window.devicePixelRatio||1,t?1.2:1.35),s=document.createElement("canvas");s.setAttribute("aria-hidden","true"),ln.appendChild(s);let o=new aa({canvas:s,antialias:!1,alpha:!1,stencil:!1,depth:!0,powerPreference:"high-performance"});o.setPixelRatio(n),o.setSize(i,e,!1),o.outputColorSpace=gn,o.toneMapping=Zr,o.toneMappingExposure=.98,o.setClearColor(198158,1),wu(Math.min(8,o.capabilities.getMaxAnisotropy())),s.addEventListener("webglcontextlost",le=>{le.preventDefault(),Rd(new Error("WebGL context lost"))});let r=new ca;r.name="NeonRainCity",r.fog=new la(463402,.0043);let a=i/e,c=Ed("street",a),l=new nn(Sd(a),a,.12,1e3);l.position.copy(c.position),l.layers.enable(1),l.lookAt(c.target);let h=new Na(l,s);h.target.copy(c.target),h.enableDamping=!0,h.dampingFactor=.058,h.rotateSpeed=.5,h.zoomSpeed=.82,h.panSpeed=.65,h.screenSpacePanning=!0,h.minDistance=6.5,h.maxDistance=185,h.minPolarAngle=.16,h.maxPolarAngle=Math.PI*.57,h.update();let f=new Kt(i*n,e*n,{type:Mn,samples:4}),u=new Oa(o,f);u.setPixelRatio(n),u.setSize(i,e);let d=new za(r,l);u.addPass(d);let p=new hr(new ae(i,e),.4,.56,.74);u.addPass(p);let g=new cr(Jv);g.uniforms.uResolution.value.set(i*n,e*n),u.addPass(g),u.addPass(new Ba),Ss("IGNITING SKY DOME",10),await Ts();let m=gu(r);Ss("COMPILING NEON GRID",24),await Ts();let y=Zu(r,r.fog),b=Ln(y.group,{name:"city-static"});Ss("ROUTING TRANSIT LINES",46),await Ts();let _=td(r);Ss("WAKING THE NIGHT WALKERS",65),await Ts();let x=od(r);Ss("LETTING IT RAIN",84),await Ts();let P=ld(r,l,o);Ss("FINALIZING EXPOSURE",95),await Ts();let E=md({renderer:o,scene:r,sky:m,keyLight:y.lights.key,city:y}),R=dd({renderer:o,scene:r,sky:m,lights:y.lights,bloomPass:p,initial:"night"}),w=()=>{let{mode:le,config:q,next:he}=R.getSnapshot();return ro&&(ro.dataset.mode=q.id,ro.setAttribute("aria-label",`\u5207\u6362\u65F6\u6BB5\uFF0C\u5F53\u524D${q.label}`),ro.title=`\u5207\u6362\u65F6\u6BB5\uFF1A${q.label} \u2192 ${he.label}`),xd&&(xd.textContent=q.label),bd&&(bd.textContent=q.period),Md&&(Md.textContent=q.clock),document.body.dataset.time=q.id,le},z=()=>{R.cycle(),w()};w(),ro?.addEventListener("click",z);let v=()=>{let le=ln.clientWidth||window.innerWidth,q=ln.clientHeight||window.innerHeight;l.aspect=le/q,l.fov=Sd(l.aspect),l.updateProjectionMatrix(),o.setPixelRatio(J),o.setSize(le,q,!1),u.setSize(le,q),g.uniforms.uResolution.value.set(le*J,q*J),p.setSize(le,q)},S=0;window.addEventListener("resize",()=>{window.clearTimeout(S),S=window.setTimeout(v,80)}),typeof ResizeObserver<"u"&&new ResizeObserver(()=>{window.clearTimeout(S),S=window.setTimeout(v,80)}).observe(ln);let H=null,U=!1,B=le=>{let q=l.position,he=.72,ve=y.collisionBoxes;for(let $=0;$<ve.length;$++){let M=ve[$];q.x>M.minX&&q.x<M.maxX&&q.z>M.minZ&&q.z<M.maxZ&&M.top>he&&(he=M.top)}q.y<he&&(q.y+=(he-q.y)*(1-Math.exp(-le*9)),he-q.y<.025&&(q.y=he),l.lookAt(h.target))},C=()=>{U||(U=!0,Zv?.classList.add("is-hidden"))};window.setTimeout(C,9e3);let D=le=>{for(let q of vd)q.classList.toggle("is-active",q.dataset.view===le)},N=(le,q=1.9)=>{let he=Ed(le,(ln.clientWidth||window.innerWidth)/(ln.clientHeight||window.innerHeight));he&&(H={elapsed:0,duration:q,fromPos:l.position.clone(),toPos:he.position.clone(),fromTarget:h.target.clone(),toTarget:he.target.clone()},h.enabled=!1,D(le),sl&&(sl.textContent=he.tag),C())};for(let le of vd)le.addEventListener("click",()=>N(le.dataset.view));document.getElementById("btn-reset")?.addEventListener("click",()=>N("street",1.7));let O=()=>{let le=document.getElementById("btn-fullscreen");if(!le)return;let q=!!document.fullscreenElement;le.setAttribute("aria-label",q?"\u9000\u51FA\u5168\u5C4F":"\u5207\u6362\u5168\u5C4F"),le.setAttribute("title",q?"\u9000\u51FA\u5168\u5C4F":"\u5207\u6362\u5168\u5C4F")};document.getElementById("btn-fullscreen")?.addEventListener("click",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch(le){console.warn("[neon-rain] fullscreen unavailable",le)}}),document.addEventListener("fullscreenchange",O),document.getElementById("btn-info")?.addEventListener("click",()=>{Fn&&(typeof Fn.showModal=="function"?Fn.showModal():Fn.setAttribute("open",""))}),document.getElementById("btn-close-about")?.addEventListener("click",()=>{Fn&&(typeof Fn.close=="function"?Fn.close():Fn.removeAttribute("open"))}),Fn?.addEventListener("click",le=>{le.target===Fn&&typeof Fn.close=="function"&&Fn.close()}),window.addEventListener("keydown",le=>{if(le.defaultPrevented||le.ctrlKey||le.metaKey||le.altKey||Fn?.open)return;let q=le.key.toLowerCase();q==="r"&&N("street",1.7),q==="h"&&C(),q==="t"&&z()});let K=()=>{H||(D(""),sl&&(sl.textContent="FREE CAMERA \xB7 ORBIT"),C())};s.addEventListener("pointerdown",()=>{H&&(H=null,h.enabled=!0,h.update()),ln.classList.add("is-dragging"),C()}),window.addEventListener("pointerup",()=>ln.classList.remove("is-dragging")),s.addEventListener("wheel",()=>{H||C()},{passive:!0}),h.addEventListener("start",K),h.addEventListener("end",()=>ln.classList.remove("is-dragging"));let F=new or,fe=0,k=0,re=0,X=0,J=n,ce=!0,Q=()=>{if(!ce)return;if(document.hidden){F.getDelta(),requestAnimationFrame(Q);return}requestAnimationFrame(Q);let le=Math.min(F.getDelta(),.05);if(fe+=le,H){H.elapsed+=le;let q=pi(H.elapsed/H.duration,0,1),he=q<.5?4*q*q*q:1-Math.pow(-2*q+2,3)/2;l.position.lerpVectors(H.fromPos,H.toPos,he),h.target.lerpVectors(H.fromTarget,H.toTarget,he),l.lookAt(h.target),q>=1&&(h.enabled=!0,H=null,h.update())}else h.target.x=pi(h.target.x,-18,18),h.target.y=pi(h.target.y,1,50),h.target.z=pi(h.target.z,-115,42),h.update(),B(le);for(let q of Fa)q(le,fe);mu(fe),m.material.uniforms.uTime.value=fe,g.uniforms.uTime.value=fe,u.render(le),le<.12?(k++,re+=le):(k=0,re=0),re>3.5&&(k/re<28&&X<2&&!H&&(X++,J=X===1?Math.min(J,1):.82,E.setQuality(X),o.setPixelRatio(J),u.setPixelRatio(J),u.setSize(ln.clientWidth||window.innerWidth,ln.clientHeight||window.innerHeight),g.uniforms.uResolution.value.set((ln.clientWidth||window.innerWidth)*J,(ln.clientHeight||window.innerHeight)*J),p.setSize(ln.clientWidth||window.innerWidth,ln.clientHeight||window.innerHeight)),k=0,re=0)};for(let le of Fa)le(0,0);m.material.uniforms.uTime.value=0,u.render(0),o.compile(r,l),Ss("CITY ONLINE",100),document.getElementById("loader-step").textContent="CITY ONLINE",await Ts(),document.body.classList.remove("is-loading"),document.body.classList.add("is-ready"),window.__NEON_CITY__={scene:r,camera:l,controls:h,renderer:o,composer:u,city:y,transit:_,people:x,weather:P,timeOfDay:R,shadows:E,pause:()=>{ce=!1},resume:()=>{ce||(ce=!0,F.getDelta(),requestAnimationFrame(Q))},mergeStats:{city:b},stats:{drawCalls:o.info.render.calls,triangles:o.info.render.triangles,programs:o.info.programs?.length||0}},Q()}Qv().catch(i=>{Rd(i)})});jv();})();
