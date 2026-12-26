(()=>{var Ot=(n,e)=>()=>(n&&(e=n(n=0)),e);var Xd=(n,e)=>()=>(e||n((e={exports:{}}).exports,e),e.exports);function fi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[t&63|128]+mn[t>>8&255]+"-"+mn[t>>16&255]+mn[t>>24&255]+mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]).toLowerCase()}function $t(n,e,t){return Math.max(e,Math.min(t,n))}function Rh(n,e){return(n%e+e)%e}function wp(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Rp(n,e,t){return n!==e?(t-n)/(e-n):0}function Lr(n,e,t){return(1-t)*n+t*e}function Ap(n,e,t,i){return Lr(n,e,1-Math.exp(-t*i))}function Cp(n,e=1){return e-Math.abs(Rh(n,e*2)-e)}function Pp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Ip(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Lp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Dp(n,e){return n+Math.random()*(e-n)}function Np(n){return n*(.5-Math.random())}function Up(n){n!==void 0&&(zf=n);let e=zf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Hp(n){return n*Ir}function Op(n){return n*Or}function Bp(n){return(n&n-1)===0&&n!==0}function zp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function kp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Fp(n,e,t,i,s){let o=Math.cos,r=Math.sin,a=o(t/2),c=r(t/2),l=o((e+i)/2),h=r((e+i)/2),f=o((e-i)/2),u=r((e-i)/2),d=o((i-e)/2),p=r((i-e)/2);switch(s){case"XYX":n.set(a*h,c*f,c*u,a*l);break;case"YZY":n.set(c*u,a*h,c*f,a*l);break;case"ZXZ":n.set(c*f,c*u,a*h,a*l);break;case"XZX":n.set(a*h,c*p,c*d,a*l);break;case"YXY":n.set(c*d,a*h,c*p,a*l);break;case"ZYZ":n.set(c*p,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Mt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}function iu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ta(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Gp(){let n=ta("canvas");return n.style.display="block",n}function $o(n){n in kf||(kf[n]=!0,console.warn(n))}function Vp(n,e,t){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:i()}}setTimeout(o,t)})}function Wp(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Xp(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}function Ks(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function fl(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function ul(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Pc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function pl(n,e,t,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){rs.fromArray(n,o);let a=s.x*Math.abs(rs.x)+s.y*Math.abs(rs.y)+s.z*Math.abs(rs.z),c=e.dot(rs),l=t.dot(rs),h=i.dot(rs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}function Rl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function sm(n,e,t,i,s,o,r,a){let c;if(e.side===_n?c=i.intersectTriangle(r,o,s,!0,a):c=i.intersectTriangle(s,o,r,e.side===Yi,a),c===null)return null;Ro.copy(a),Ro.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Ro);return l<t.near||l>t.far?null:{distance:l,point:Ro.clone(),object:n}}function Ao(n,e,t,i,s,o,r,a,c,l){n.getVertexPosition(a,Mo),n.getVertexPosition(c,So),n.getVertexPosition(l,To);let h=sm(n,e,t,i,Mo,So,To,e0);if(h){let f=new T;Vi.getBarycoord(e0,Mo,So,To,f),s&&(h.uv=Vi.getInterpolatedAttribute(s,a,c,l,f,new ue)),o&&(h.uv1=Vi.getInterpolatedAttribute(o,a,c,l,f,new ue)),r&&(h.normal=Vi.getInterpolatedAttribute(r,a,c,l,f,new T),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new T,materialIndex:0};Vi.getNormal(Mo,So,To,u.normal),h.face=u,h.barycoord=f}return h}function ir(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Mn(n){let e={};for(let t=0;t<n.length;t++){let i=ir(n[t]);for(let s in i)e[s]=i[s]}return e}function rm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ru(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}function ou(){let n=null,e=!1,t=null,i=null;function s(o,r){t(o,r),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){n=o}}}function hm(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,f=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){let h=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){let p=f[u],y=f[d];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++u,f[u]=y)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){let y=f[d];n.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}function X1(n,e,t,i,s,o,r){let a=new He(0),c=o===!0?0:1,l,h,f=null,u=0,d=null;function p(E){let _=E.isScene===!0?E.background:null;return _&&_.isTexture&&(_=(E.backgroundBlurriness>0?t:e).get(_)),_}function y(E){let _=!1,b=p(E);b===null?g(a,c):b&&b.isColor&&(g(b,1),_=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(E,_){let b=p(_);b&&(b.isCubeTexture||b.mapping===Ca)?(h===void 0&&(h=new k(new Ce(1,1,1),new zt({name:"BackgroundCubeMaterial",uniforms:ir(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ls.copy(_.backgroundRotation),ls.x*=-1,ls.y*=-1,ls.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(W1.makeRotationFromEuler(ls)),h.material.toneMapped=dt.getTransfer(b.colorSpace)!==Ct,(f!==b||u!==b.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,f=b,u=b.version,d=n.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new k(new St(2,2),new zt({name:"BackgroundMaterial",uniforms:ir(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=dt.getTransfer(b.colorSpace)!==Ct,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||u!==b.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,f=b,u=b.version,d=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function g(E,_){E.getRGB(Po,ru(n)),i.buffers.color.setClear(Po.r,Po.g,Po.b,_,r)}return{getClearColor:function(){return a},setClearColor:function(E,_=1){a.set(E),c=_,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,g(a,c)},render:y,addToRenderList:m}}function Y1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),o=s,r=!1;function a(v,M,O,U,z){let C=!1,D=f(U,O,M);o!==D&&(o=D,l(o.object)),C=d(v,U,O,z),C&&p(v,U,O,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(C||r)&&(r=!1,b(v,M,O,U),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return n.createVertexArray()}function l(v){return n.bindVertexArray(v)}function h(v){return n.deleteVertexArray(v)}function f(v,M,O){let U=O.wireframe===!0,z=i[v.id];z===void 0&&(z={},i[v.id]=z);let C=z[M.id];C===void 0&&(C={},z[M.id]=C);let D=C[U];return D===void 0&&(D=u(c()),C[U]=D),D}function u(v){let M=[],O=[],U=[];for(let z=0;z<t;z++)M[z]=0,O[z]=0,U[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:O,attributeDivisors:U,object:v,attributes:{},index:null}}function d(v,M,O,U){let z=o.attributes,C=M.attributes,D=0,N=O.getAttributes();for(let H in N)if(N[H].location>=0){let G=z[H],pe=C[H];if(pe===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(pe=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(pe=v.instanceColor)),G===void 0||G.attribute!==pe||pe&&G.data!==pe.data)return!0;D++}return o.attributesNum!==D||o.index!==U}function p(v,M,O,U){let z={},C=M.attributes,D=0,N=O.getAttributes();for(let H in N)if(N[H].location>=0){let G=C[H];G===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(G=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(G=v.instanceColor));let pe={};pe.attribute=G,G&&G.data&&(pe.data=G.data),z[H]=pe,D++}o.attributes=z,o.attributesNum=D,o.index=U}function y(){let v=o.newAttributes;for(let M=0,O=v.length;M<O;M++)v[M]=0}function m(v){g(v,0)}function g(v,M){let O=o.newAttributes,U=o.enabledAttributes,z=o.attributeDivisors;O[v]=1,U[v]===0&&(n.enableVertexAttribArray(v),U[v]=1),z[v]!==M&&(n.vertexAttribDivisor(v,M),z[v]=M)}function E(){let v=o.newAttributes,M=o.enabledAttributes;for(let O=0,U=M.length;O<U;O++)M[O]!==v[O]&&(n.disableVertexAttribArray(O),M[O]=0)}function _(v,M,O,U,z,C,D){D===!0?n.vertexAttribIPointer(v,M,O,z,C):n.vertexAttribPointer(v,M,O,U,z,C)}function b(v,M,O,U){y();let z=U.attributes,C=O.getAttributes(),D=M.defaultAttributeValues;for(let N in C){let H=C[N];if(H.location>=0){let K=z[N];if(K===void 0&&(N==="instanceMatrix"&&v.instanceMatrix&&(K=v.instanceMatrix),N==="instanceColor"&&v.instanceColor&&(K=v.instanceColor)),K!==void 0){let G=K.normalized,pe=K.itemSize,F=e.get(K);if(F===void 0)continue;let he=F.buffer,X=F.type,Q=F.bytesPerElement,fe=X===n.INT||X===n.UNSIGNED_INT||K.gpuType===vh;if(K.isInterleavedBufferAttribute){let j=K.data,Ie=j.stride,W=K.offset;if(j.isInstancedInterleavedBuffer){for(let ie=0;ie<H.locationSize;ie++)g(H.location+ie,j.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ie=0;ie<H.locationSize;ie++)m(H.location+ie);n.bindBuffer(n.ARRAY_BUFFER,he);for(let ie=0;ie<H.locationSize;ie++)_(H.location+ie,pe/H.locationSize,X,G,Ie*Q,(W+pe/H.locationSize*ie)*Q,fe)}else{if(K.isInstancedBufferAttribute){for(let j=0;j<H.locationSize;j++)g(H.location+j,K.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let j=0;j<H.locationSize;j++)m(H.location+j);n.bindBuffer(n.ARRAY_BUFFER,he);for(let j=0;j<H.locationSize;j++)_(H.location+j,pe/H.locationSize,X,G,pe*Q,pe/H.locationSize*j*Q,fe)}}else if(D!==void 0){let G=D[N];if(G!==void 0)switch(G.length){case 2:n.vertexAttrib2fv(H.location,G);break;case 3:n.vertexAttrib3fv(H.location,G);break;case 4:n.vertexAttrib4fv(H.location,G);break;default:n.vertexAttrib1fv(H.location,G)}}}}E()}function P(){R();for(let v in i){let M=i[v];for(let O in M){let U=M[O];for(let z in U)h(U[z].object),delete U[z];delete M[O]}delete i[v]}}function S(v){if(i[v.id]===void 0)return;let M=i[v.id];for(let O in M){let U=M[O];for(let z in U)h(U[z].object),delete U[z];delete M[O]}delete i[v.id]}function A(v){for(let M in i){let O=i[M];if(O[v.id]===void 0)continue;let U=O[v.id];for(let z in U)h(U[z].object),delete U[z];delete O[v.id]}}function R(){B(),r=!0,o!==s&&(o=s,l(o.object))}function B(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:B,dispose:P,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:y,enableAttribute:m,disableUnusedAttributes:E}}function q1(n,e,t){let i;function s(l){i=l}function o(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function r(l,h,f){f!==0&&(n.drawArraysInstanced(i,l,h,f),t.update(h,i,f))}function a(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let d=0;for(let p=0;p<f;p++)d+=h[p];t.update(d,i,1)}function c(l,h,f,u){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)r(l[p],h[p],u[p]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,u,0,f);let p=0;for(let y=0;y<f;y++)p+=h[y];for(let y=0;y<u.length;y++)t.update(p,i,u[y])}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Z1(n,e,t,i){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(A){return!(A!==jn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let R=A===On&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==wi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Si&&!R)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(u===!0){let A=e.get("EXT_clip_control");A.clipControlEXT(A.LOWER_LEFT_EXT,A.ZERO_TO_ONE_EXT)}let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=p>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:E,maxVaryings:_,maxFragmentUniforms:b,vertexTextures:P,maxSamples:S}}function $1(n){let e=this,t=null,i=0,s=!1,o=!1,r=new Jn,a=new rt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,g=n.get(f);if(!s||p===null||p.length===0||o&&!m)o?h(null):l();else{let E=o?0:i,_=E*4,b=g.clippingState||null;c.value=b,b=h(p,u,_,d);for(let P=0;P!==_;++P)b[P]=t[P];g.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,u,d,p){let y=f!==null?f.length:0,m=null;if(y!==0){if(m=c.value,p!==!0||m===null){let g=d+y*4,E=u.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<g)&&(m=new Float32Array(g));for(let _=0,b=d;_!==y;++_,b+=4)r.copy(f[_]).applyMatrix4(E,a),r.normal.toArray(m,b),m[b+3]=r.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function K1(n){let e=new WeakMap;function t(r,a){return a===jl?r.mapping=js:a===ec&&(r.mapping=er),r}function i(r){if(r&&r.isTexture){let a=r.mapping;if(a===jl||a===ec)if(e.has(r)){let c=e.get(r).texture;return t(c,r.mapping)}else{let c=r.image;if(c&&c.height>0){let l=new Nc(c.height);return l.fromEquirectangularTexture(n,r),e.set(r,l),r.addEventListener("dispose",s),t(l.texture,r.mapping)}else return null}}return r}function s(r){let a=r.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function o(){e=new WeakMap}return{get:i,dispose:o}}function J1(n){let e=[],t=[],i=[],s=n,o=n-qs+1+i0.length;for(let r=0;r<o;r++){let a=Math.pow(2,s);t.push(a);let c=1/a;r>n-qs?c=i0[r-n+qs-1]:r===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,p=6,y=3,m=2,g=1,E=new Float32Array(y*p*d),_=new Float32Array(m*p*d),b=new Float32Array(g*p*d);for(let S=0;S<d;S++){let A=S%3*2/3-1,R=S>2?0:-1,B=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];E.set(B,y*p*S),_.set(u,m*p*S);let v=[S,S,S,S,S,S];b.set(v,g*p*S)}let P=new Pt;P.setAttribute("position",new cn(E,y)),P.setAttribute("uv",new cn(_,m)),P.setAttribute("faceIndex",new cn(b,g)),e.push(P),s>qs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function o0(n,e,t){let i=new fn(n,e,t);return i.texture.mapping=Ca,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Io(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Q1(n,e,t){let i=new Float32Array(us),s=new T(0,1,0);return new zt({name:"SphericalGaussianBlur",defines:{n:us,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ah(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function a0(){return new zt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ah(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function l0(){return new zt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ah(),fragmentShader:`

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
	`}function j1(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===jl||c===ec,h=c===js||c===er;if(l||h){let f=e.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new rr(n)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new rr(n)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",o),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function o(a){let c=a.target;c.removeEventListener("dispose",o);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:r}}function e2(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&$o("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function t2(n,e,t,i){let s={},o=new WeakMap;function r(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let p in u.attributes)e.remove(u.attributes[p]);for(let p in u.morphAttributes){let y=u.morphAttributes[p];for(let m=0,g=y.length;m<g;m++)e.remove(y[m])}u.removeEventListener("dispose",r),delete s[u.id];let d=o.get(u);d&&(e.remove(d),o.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,t.memory.geometries++),u}function c(f){let u=f.attributes;for(let p in u)e.update(u[p],n.ARRAY_BUFFER);let d=f.morphAttributes;for(let p in d){let y=d[p];for(let m=0,g=y.length;m<g;m++)e.update(y[m],n.ARRAY_BUFFER)}}function l(f){let u=[],d=f.index,p=f.attributes.position,y=0;if(d!==null){let E=d.array;y=d.version;for(let _=0,b=E.length;_<b;_+=3){let P=E[_+0],S=E[_+1],A=E[_+2];u.push(P,S,S,A,A,P)}}else if(p!==void 0){let E=p.array;y=p.version;for(let _=0,b=E.length/3-1;_<b;_+=3){let P=_+0,S=_+1,A=_+2;u.push(P,S,S,A,A,P)}}else return;let m=new(iu(u)?oa:ra)(u,1);m.version=y;let g=o.get(f);g&&e.remove(g),o.set(f,m)}function h(f){let u=o.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&l(f)}else l(f);return o.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function n2(n,e,t){let i;function s(u){i=u}let o,r;function a(u){o=u.type,r=u.bytesPerElement}function c(u,d){n.drawElements(i,d,o,u*r),t.update(d,i,1)}function l(u,d,p){p!==0&&(n.drawElementsInstanced(i,d,o,u*r,p),t.update(d,i,p))}function h(u,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,o,u,0,p);let m=0;for(let g=0;g<p;g++)m+=d[g];t.update(m,i,1)}function f(u,d,p,y){if(p===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<u.length;g++)l(u[g]/r,d[g],y[g]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,o,u,0,y,0,p);let g=0;for(let E=0;E<p;E++)g+=d[E];for(let E=0;E<y.length;E++)t.update(g,i,y[E])}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function i2(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=a*(o/3);break;case n.LINES:t.lines+=a*(o/2);break;case n.LINE_STRIP:t.lines+=a*(o-1);break;case n.LINE_LOOP:t.lines+=a*o;break;case n.POINTS:t.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function s2(n,e,t){let i=new WeakMap,s=new wt;function o(r,a,c){let l=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let B=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",B)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),y===!0&&(_=3);let b=a.attributes.position.count*_,P=1;b>e.maxTextureSize&&(P=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let S=new Float32Array(b*P*4*f),A=new ia(S,b,P,f);A.type=Si,A.needsUpdate=!0;let R=_*4;for(let v=0;v<f;v++){let M=m[v],O=g[v],U=E[v],z=b*P*4*v;for(let C=0;C<M.count;C++){let D=C*R;d===!0&&(s.fromBufferAttribute(M,C),S[z+D+0]=s.x,S[z+D+1]=s.y,S[z+D+2]=s.z,S[z+D+3]=0),p===!0&&(s.fromBufferAttribute(O,C),S[z+D+4]=s.x,S[z+D+5]=s.y,S[z+D+6]=s.z,S[z+D+7]=0),y===!0&&(s.fromBufferAttribute(U,C),S[z+D+8]=s.x,S[z+D+9]=s.y,S[z+D+10]=s.z,S[z+D+11]=U.itemSize===4?s.w:1)}}u={count:f,texture:A,size:new ue(b,P)},i.set(a,u),a.addEventListener("dispose",B)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let d=0;for(let y=0;y<l.length;y++)d+=l[y];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:o}}function r2(n,e,t,i){let s=new WeakMap;function o(c){let l=i.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==l&&(e.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function r(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:o,dispose:r}}function hr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,o=h0[s];if(o===void 0&&(o=new Float32Array(s),h0[s]=o),e!==0){i.toArray(o,0);for(let r=1,a=0;r!==e;++r)a+=t,n[r].toArray(o,a)}return o}function Kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function La(n,e){let t=f0[e];t===void 0&&(t=new Int32Array(e),f0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function o2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function a2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2fv(this.addr,e),Jt(t,e)}}function l2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;n.uniform3fv(this.addr,e),Jt(t,e)}}function c2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4fv(this.addr,e),Jt(t,e)}}function h2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(Kt(t,i))return;p0.set(i),n.uniformMatrix2fv(this.addr,!1,p0),Jt(t,i)}}function f2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(Kt(t,i))return;d0.set(i),n.uniformMatrix3fv(this.addr,!1,d0),Jt(t,i)}}function u2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(Kt(t,i))return;u0.set(i),n.uniformMatrix4fv(this.addr,!1,u0),Jt(t,i)}}function d2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function p2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2iv(this.addr,e),Jt(t,e)}}function m2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3iv(this.addr,e),Jt(t,e)}}function g2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4iv(this.addr,e),Jt(t,e)}}function y2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function _2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2uiv(this.addr,e),Jt(t,e)}}function x2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3uiv(this.addr,e),Jt(t,e)}}function v2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4uiv(this.addr,e),Jt(t,e)}}function b2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(c0.compareFunction=nu,o=c0):o=au,t.setTexture2D(e||o,s)}function E2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||cu,s)}function M2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||hu,s)}function S2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||lu,s)}function T2(n){switch(n){case 5126:return o2;case 35664:return a2;case 35665:return l2;case 35666:return c2;case 35674:return h2;case 35675:return f2;case 35676:return u2;case 5124:case 35670:return d2;case 35667:case 35671:return p2;case 35668:case 35672:return m2;case 35669:case 35673:return g2;case 5125:return y2;case 36294:return _2;case 36295:return x2;case 36296:return v2;case 35678:case 36198:case 36298:case 36306:case 35682:return b2;case 35679:case 36299:case 36307:return E2;case 35680:case 36300:case 36308:case 36293:return M2;case 36289:case 36303:case 36311:case 36292:return S2}}function w2(n,e){n.uniform1fv(this.addr,e)}function R2(n,e){let t=hr(e,this.size,2);n.uniform2fv(this.addr,t)}function A2(n,e){let t=hr(e,this.size,3);n.uniform3fv(this.addr,t)}function C2(n,e){let t=hr(e,this.size,4);n.uniform4fv(this.addr,t)}function P2(n,e){let t=hr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function I2(n,e){let t=hr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function L2(n,e){let t=hr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function D2(n,e){n.uniform1iv(this.addr,e)}function N2(n,e){n.uniform2iv(this.addr,e)}function U2(n,e){n.uniform3iv(this.addr,e)}function H2(n,e){n.uniform4iv(this.addr,e)}function O2(n,e){n.uniform1uiv(this.addr,e)}function B2(n,e){n.uniform2uiv(this.addr,e)}function z2(n,e){n.uniform3uiv(this.addr,e)}function k2(n,e){n.uniform4uiv(this.addr,e)}function F2(n,e,t){let i=this.cache,s=e.length,o=La(t,s);Kt(i,o)||(n.uniform1iv(this.addr,o),Jt(i,o));for(let r=0;r!==s;++r)t.setTexture2D(e[r]||au,o[r])}function G2(n,e,t){let i=this.cache,s=e.length,o=La(t,s);Kt(i,o)||(n.uniform1iv(this.addr,o),Jt(i,o));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||cu,o[r])}function V2(n,e,t){let i=this.cache,s=e.length,o=La(t,s);Kt(i,o)||(n.uniform1iv(this.addr,o),Jt(i,o));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||hu,o[r])}function W2(n,e,t){let i=this.cache,s=e.length,o=La(t,s);Kt(i,o)||(n.uniform1iv(this.addr,o),Jt(i,o));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||lu,o[r])}function X2(n){switch(n){case 5126:return w2;case 35664:return R2;case 35665:return A2;case 35666:return C2;case 35674:return P2;case 35675:return I2;case 35676:return L2;case 5124:case 35670:return D2;case 35667:case 35671:return N2;case 35668:case 35672:return U2;case 35669:case 35673:return H2;case 5125:return O2;case 36294:return B2;case 36295:return z2;case 36296:return k2;case 35678:case 36198:case 36298:case 36306:case 35682:return F2;case 35679:case 36299:case 36307:return G2;case 35680:case 36300:case 36308:case 36293:return V2;case 36289:case 36303:case 36311:case 36292:return W2}}function m0(n,e){n.seq.push(e),n.map[e.id]=e}function Y2(n,e,t){let i=n.name,s=i.length;for(Hl.lastIndex=0;;){let o=Hl.exec(i),r=Hl.lastIndex,a=o[1],c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){m0(t,l===void 0?new Uc(a,n,e):new Hc(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new Oc(a),m0(t,f)),t=f}}}function g0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function $2(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let r=s;r<o;r++){let a=r+1;i.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return i.join(`
`)}function K2(n){let e=dt.getPrimaries(dt.workingColorSpace),t=dt.getPrimaries(n),i;switch(e===t?i="":e===jo&&t===Qo?i="LinearDisplayP3ToLinearSRGB":e===Qo&&t===jo&&(i="LinearSRGBToLinearDisplayP3"),n){case Ki:case Pa:return[i,"LinearTransferOETF"];case tn:case wh:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function y0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let r=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+$2(n.getShaderSource(e),r)}else return s}function J2(n,e){let t=K2(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Q2(n,e){let t;switch(e){case mh:t="Linear";break;case gh:t="Reinhard";break;case yh:t="Cineon";break;case Qr:t="ACESFilmic";break;case _h:t="AgX";break;case xh:t="Neutral";break;case pp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function j2(){dt.getLuminanceCoefficients(Lo);let n=Lo.x.toFixed(4),e=Lo.y.toFixed(4),t=Lo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ey(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pr).join(`
`)}function ty(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function ny(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let o=n.getActiveAttrib(e,s),r=o.name,a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),t[r]={type:o.type,location:n.getAttribLocation(e,r),locationSize:a}}return t}function Pr(n){return n!==""}function _0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function x0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Bc(n){return n.replace(iy,ry)}function ry(n,e){let t=st[e];if(t===void 0){let i=sy.get(e);if(i!==void 0)t=st[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Bc(t)}function v0(n){return n.replace(oy,ay)}function ay(n,e,t,i){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function b0(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function ly(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===G0?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===ph?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ei&&(e="SHADOWMAP_TYPE_VSM"),e}function cy(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case js:case er:e="ENVMAP_TYPE_CUBE";break;case Ca:e="ENVMAP_TYPE_CUBE_UV";break}return e}function hy(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case er:e="ENVMAP_MODE_REFRACTION";break}return e}function fy(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case V0:e="ENVMAP_BLENDING_MULTIPLY";break;case up:e="ENVMAP_BLENDING_MIX";break;case dp:e="ENVMAP_BLENDING_ADD";break}return e}function uy(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function dy(n,e,t,i){let s=n.getContext(),o=t.defines,r=t.vertexShader,a=t.fragmentShader,c=ly(t),l=cy(t),h=hy(t),f=fy(t),u=uy(t),d=ey(t),p=ty(o),y=s.createProgram(),m,g,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Pr).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Pr).join(`
`),g.length>0&&(g+=`
`)):(m=[b0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pr).join(`
`),g=[b0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wi?"#define TONE_MAPPING":"",t.toneMapping!==Wi?st.tonemapping_pars_fragment:"",t.toneMapping!==Wi?Q2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,J2("linearToOutputTexel",t.outputColorSpace),j2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pr).join(`
`)),r=Bc(r),r=_0(r,t),r=x0(r,t),a=Bc(a),a=_0(a,t),a=x0(a,t),r=v0(r),a=v0(a),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===Bf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=E+m+r,b=E+g+a,P=g0(s,s.VERTEX_SHADER,_),S=g0(s,s.FRAGMENT_SHADER,b);s.attachShader(y,P),s.attachShader(y,S),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function A(M){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(y).trim(),U=s.getShaderInfoLog(P).trim(),z=s.getShaderInfoLog(S).trim(),C=!0,D=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(C=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,P,S);else{let N=y0(s,P,"vertex"),H=y0(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+O+`
`+N+`
`+H)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(U===""||z==="")&&(D=!1);D&&(M.diagnostics={runnable:C,programLog:O,vertexShader:{log:U,prefix:m},fragmentShader:{log:z,prefix:g}})}s.deleteShader(P),s.deleteShader(S),R=new Js(s,y),B=ny(s,y)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let B;this.getAttributes=function(){return B===void 0&&A(this),B};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(y,q2)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Z2++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=P,this.fragmentShader=S,this}function my(n,e,t,i,s,o,r){let a=new sa,c=new zc,l=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.reverseDepthBuffer,d=s.vertexTextures,p=s.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,M,O,U,z){let C=U.fog,D=z.geometry,N=v.isMeshStandardMaterial?U.environment:null,H=(v.isMeshStandardMaterial?t:e).get(v.envMap||N),K=H&&H.mapping===Ca?H.image.height:null,G=y[v.type];v.precision!==null&&(p=s.getMaxPrecision(v.precision),p!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",p,"instead."));let pe=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,F=pe!==void 0?pe.length:0,he=0;D.morphAttributes.position!==void 0&&(he=1),D.morphAttributes.normal!==void 0&&(he=2),D.morphAttributes.color!==void 0&&(he=3);let X,Q,fe,j;if(G){let Tn=ai[G];X=Tn.vertexShader,Q=Tn.fragmentShader}else X=v.vertexShader,Q=v.fragmentShader,c.update(v),fe=c.getVertexShaderID(v),j=c.getFragmentShaderID(v);let Ie=n.getRenderTarget(),W=z.isInstancedMesh===!0,ie=z.isBatchedMesh===!0,re=!!v.map,q=!!v.matcap,x=!!H,J=!!v.aoMap,se=!!v.lightMap,ee=!!v.bumpMap,ge=!!v.normalMap,Le=!!v.displacementMap,Ee=!!v.emissiveMap,L=!!v.metalnessMap,w=!!v.roughnessMap,$=v.anisotropy>0,ce=v.clearcoat>0,me=v.dispersion>0,oe=v.iridescence>0,be=v.sheen>0,Se=v.transmission>0,Me=$&&!!v.anisotropyMap,Ke=ce&&!!v.clearcoatMap,ve=ce&&!!v.clearcoatNormalMap,Ne=ce&&!!v.clearcoatRoughnessMap,Je=oe&&!!v.iridescenceMap,ke=oe&&!!v.iridescenceThicknessMap,we=be&&!!v.sheenColorMap,at=be&&!!v.sheenRoughnessMap,nt=!!v.specularMap,Dt=!!v.specularColorMap,V=!!v.specularIntensityMap,Fe=Se&&!!v.transmissionMap,le=Se&&!!v.thicknessMap,xe=!!v.gradientMap,Oe=!!v.alphaMap,Ge=v.alphaTest>0,ft=!!v.alphaHash,qt=!!v.extensions,Sn=Wi;v.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(Sn=n.toneMapping);let yt={shaderID:G,shaderType:v.type,shaderName:v.name,vertexShader:X,fragmentShader:Q,defines:v.defines,customVertexShaderID:fe,customFragmentShaderID:j,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:p,batching:ie,batchingColor:ie&&z._colorsTexture!==null,instancing:W,instancingColor:W&&z.instanceColor!==null,instancingMorph:W&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Ie===null?n.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:Ki,alphaToCoverage:!!v.alphaToCoverage,map:re,matcap:q,envMap:x,envMapMode:x&&H.mapping,envMapCubeUVHeight:K,aoMap:J,lightMap:se,bumpMap:ee,normalMap:ge,displacementMap:d&&Le,emissiveMap:Ee,normalMapObjectSpace:ge&&v.normalMapType===_p,normalMapTangentSpace:ge&&v.normalMapType===tu,metalnessMap:L,roughnessMap:w,anisotropy:$,anisotropyMap:Me,clearcoat:ce,clearcoatMap:Ke,clearcoatNormalMap:ve,clearcoatRoughnessMap:Ne,dispersion:me,iridescence:oe,iridescenceMap:Je,iridescenceThicknessMap:ke,sheen:be,sheenColorMap:we,sheenRoughnessMap:at,specularMap:nt,specularColorMap:Dt,specularIntensityMap:V,transmission:Se,transmissionMap:Fe,thicknessMap:le,gradientMap:xe,opaque:v.transparent===!1&&v.blending===hi&&v.alphaToCoverage===!1,alphaMap:Oe,alphaTest:Ge,alphaHash:ft,combine:v.combine,mapUv:re&&m(v.map.channel),aoMapUv:J&&m(v.aoMap.channel),lightMapUv:se&&m(v.lightMap.channel),bumpMapUv:ee&&m(v.bumpMap.channel),normalMapUv:ge&&m(v.normalMap.channel),displacementMapUv:Le&&m(v.displacementMap.channel),emissiveMapUv:Ee&&m(v.emissiveMap.channel),metalnessMapUv:L&&m(v.metalnessMap.channel),roughnessMapUv:w&&m(v.roughnessMap.channel),anisotropyMapUv:Me&&m(v.anisotropyMap.channel),clearcoatMapUv:Ke&&m(v.clearcoatMap.channel),clearcoatNormalMapUv:ve&&m(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ne&&m(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Je&&m(v.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&m(v.iridescenceThicknessMap.channel),sheenColorMapUv:we&&m(v.sheenColorMap.channel),sheenRoughnessMapUv:at&&m(v.sheenRoughnessMap.channel),specularMapUv:nt&&m(v.specularMap.channel),specularColorMapUv:Dt&&m(v.specularColorMap.channel),specularIntensityMapUv:V&&m(v.specularIntensityMap.channel),transmissionMapUv:Fe&&m(v.transmissionMap.channel),thicknessMapUv:le&&m(v.thicknessMap.channel),alphaMapUv:Oe&&m(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ge||$),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!D.attributes.uv&&(re||Oe),fog:!!C,useFog:v.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:u,skinning:z.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:he,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:Sn,decodeVideoTexture:re&&v.map.isVideoTexture===!0&&dt.getTransfer(v.map.colorSpace)===Ct,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===pt,flipSided:v.side===_n,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:qt&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&v.extensions.multiDraw===!0||ie)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return yt.vertexUv1s=l.has(1),yt.vertexUv2s=l.has(2),yt.vertexUv3s=l.has(3),l.clear(),yt}function E(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let O in v.defines)M.push(O),M.push(v.defines[O]);return v.isRawShaderMaterial===!1&&(_(M,v),b(M,v),M.push(n.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function _(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapCubeUVHeight),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.morphAttributeCount),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function b(v,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),v.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.alphaToCoverage&&a.enable(20),v.push(a.mask)}function P(v){let M=y[v.type],O;if(M){let U=ai[M];O=Ji.clone(U.uniforms)}else O=v.uniforms;return O}function S(v,M){let O;for(let U=0,z=h.length;U<z;U++){let C=h[U];if(C.cacheKey===M){O=C,++O.usedTimes;break}}return O===void 0&&(O=new dy(n,M,v,o),h.push(O)),O}function A(v){if(--v.usedTimes===0){let M=h.indexOf(v);h[M]=h[h.length-1],h.pop(),v.destroy()}}function R(v){c.remove(v)}function B(){c.dispose()}return{getParameters:g,getProgramCacheKey:E,getUniforms:P,acquireProgram:S,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:B}}function gy(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function s(r,a,c){n.get(r)[a]=c}function o(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:o}}function yy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function E0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function M0(){let n=[],e=0,t=[],i=[],s=[];function o(){e=0,t.length=0,i.length=0,s.length=0}function r(f,u,d,p,y,m){let g=n[e];return g===void 0?(g={id:f.id,object:f,geometry:u,material:d,groupOrder:p,renderOrder:f.renderOrder,z:y,group:m},n[e]=g):(g.id=f.id,g.object=f,g.geometry=u,g.material=d,g.groupOrder=p,g.renderOrder=f.renderOrder,g.z=y,g.group=m),e++,g}function a(f,u,d,p,y,m){let g=r(f,u,d,p,y,m);d.transmission>0?i.push(g):d.transparent===!0?s.push(g):t.push(g)}function c(f,u,d,p,y,m){let g=r(f,u,d,p,y,m);d.transmission>0?i.unshift(g):d.transparent===!0?s.unshift(g):t.unshift(g)}function l(f,u){t.length>1&&t.sort(f||yy),i.length>1&&i.sort(u||E0),s.length>1&&s.sort(u||E0)}function h(){for(let f=e,u=n.length;f<u;f++){let d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:o,push:a,unshift:c,finish:h,sort:l}}function _y(){let n=new WeakMap;function e(i,s){let o=n.get(i),r;return o===void 0?(r=new M0,n.set(i,[r])):s>=o.length?(r=new M0,o.push(r)):r=o[s],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function xy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new T,color:new He};break;case"SpotLight":t={position:new T,direction:new T,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new T,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new T,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new T,halfWidth:new T,halfHeight:new T};break}return n[e.id]=t,t}}}function vy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function Ey(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function My(n){let e=new xy,t=vy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new T);let s=new T,o=new lt,r=new lt;function a(l){let h=0,f=0,u=0;for(let B=0;B<9;B++)i.probe[B].set(0,0,0);let d=0,p=0,y=0,m=0,g=0,E=0,_=0,b=0,P=0,S=0,A=0;l.sort(Ey);for(let B=0,v=l.length;B<v;B++){let M=l[B],O=M.color,U=M.intensity,z=M.distance,C=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)h+=O.r*U,f+=O.g*U,u+=O.b*U;else if(M.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(M.sh.coefficients[D],U);A++}else if(M.isDirectionalLight){let D=e.get(M);if(D.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let N=M.shadow,H=t.get(M);H.shadowIntensity=N.intensity,H.shadowBias=N.bias,H.shadowNormalBias=N.normalBias,H.shadowRadius=N.radius,H.shadowMapSize=N.mapSize,i.directionalShadow[d]=H,i.directionalShadowMap[d]=C,i.directionalShadowMatrix[d]=M.shadow.matrix,E++}i.directional[d]=D,d++}else if(M.isSpotLight){let D=e.get(M);D.position.setFromMatrixPosition(M.matrixWorld),D.color.copy(O).multiplyScalar(U),D.distance=z,D.coneCos=Math.cos(M.angle),D.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),D.decay=M.decay,i.spot[y]=D;let N=M.shadow;if(M.map&&(i.spotLightMap[P]=M.map,P++,N.updateMatrices(M),M.castShadow&&S++),i.spotLightMatrix[y]=N.matrix,M.castShadow){let H=t.get(M);H.shadowIntensity=N.intensity,H.shadowBias=N.bias,H.shadowNormalBias=N.normalBias,H.shadowRadius=N.radius,H.shadowMapSize=N.mapSize,i.spotShadow[y]=H,i.spotShadowMap[y]=C,b++}y++}else if(M.isRectAreaLight){let D=e.get(M);D.color.copy(O).multiplyScalar(U),D.halfWidth.set(M.width*.5,0,0),D.halfHeight.set(0,M.height*.5,0),i.rectArea[m]=D,m++}else if(M.isPointLight){let D=e.get(M);if(D.color.copy(M.color).multiplyScalar(M.intensity),D.distance=M.distance,D.decay=M.decay,M.castShadow){let N=M.shadow,H=t.get(M);H.shadowIntensity=N.intensity,H.shadowBias=N.bias,H.shadowNormalBias=N.normalBias,H.shadowRadius=N.radius,H.shadowMapSize=N.mapSize,H.shadowCameraNear=N.camera.near,H.shadowCameraFar=N.camera.far,i.pointShadow[p]=H,i.pointShadowMap[p]=C,i.pointShadowMatrix[p]=M.shadow.matrix,_++}i.point[p]=D,p++}else if(M.isHemisphereLight){let D=e.get(M);D.skyColor.copy(M.color).multiplyScalar(U),D.groundColor.copy(M.groundColor).multiplyScalar(U),i.hemi[g]=D,g++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ue.LTC_FLOAT_1,i.rectAreaLTC2=Ue.LTC_FLOAT_2):(i.rectAreaLTC1=Ue.LTC_HALF_1,i.rectAreaLTC2=Ue.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let R=i.hash;(R.directionalLength!==d||R.pointLength!==p||R.spotLength!==y||R.rectAreaLength!==m||R.hemiLength!==g||R.numDirectionalShadows!==E||R.numPointShadows!==_||R.numSpotShadows!==b||R.numSpotMaps!==P||R.numLightProbes!==A)&&(i.directional.length=d,i.spot.length=y,i.rectArea.length=m,i.point.length=p,i.hemi.length=g,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=b+P-S,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=A,R.directionalLength=d,R.pointLength=p,R.spotLength=y,R.rectAreaLength=m,R.hemiLength=g,R.numDirectionalShadows=E,R.numPointShadows=_,R.numSpotShadows=b,R.numSpotMaps=P,R.numLightProbes=A,i.version=by++)}function c(l,h){let f=0,u=0,d=0,p=0,y=0,m=h.matrixWorldInverse;for(let g=0,E=l.length;g<E;g++){let _=l[g];if(_.isDirectionalLight){let b=i.directional[f];b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),f++}else if(_.isSpotLight){let b=i.spot[d];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),d++}else if(_.isRectAreaLight){let b=i.rectArea[p];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),r.identity(),o.copy(_.matrixWorld),o.premultiply(m),r.extractRotation(o),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(r),b.halfHeight.applyMatrix4(r),p++}else if(_.isPointLight){let b=i.point[u];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),u++}else if(_.isHemisphereLight){let b=i.hemi[y];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(m),y++}}}return{setup:a,setupView:c,state:i}}function S0(n){let e=new My(n),t=[],i=[];function s(h){l.camera=h,t.length=0,i.length=0}function o(h){t.push(h)}function r(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function Sy(n){let e=new WeakMap;function t(s,o=0){let r=e.get(s),a;return r===void 0?(a=new S0(n),e.set(s,[a])):o>=r.length?(a=new S0(n),r.push(a)):a=r[o],a}function i(){e=new WeakMap}return{get:t,dispose:i}}function Ry(n,e,t){let i=new Br,s=new ue,o=new ue,r=new wt,a=new Fc({depthPacking:yp}),c=new Gc,l={},h=t.maxTextureSize,f={[Yi]:_n,[_n]:Yi,[pt]:pt},u=new zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:Ty,fragmentShader:wy}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new Pt;p.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new k(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=G0;let g=this.type;this.render=function(S,A,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let B=n.getRenderTarget(),v=n.getActiveCubeFace(),M=n.getActiveMipmapLevel(),O=n.state;O.setBlending(ci),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let U=g!==Ei&&this.type===Ei,z=g===Ei&&this.type!==Ei;for(let C=0,D=S.length;C<D;C++){let N=S[C],H=N.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let K=H.getFrameExtents();if(s.multiply(K),o.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/K.x),s.x=o.x*K.x,H.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/K.y),s.y=o.y*K.y,H.mapSize.y=o.y)),H.map===null||U===!0||z===!0){let pe=this.type!==Ei?{minFilter:Vn,magFilter:Vn}:{};H.map!==null&&H.map.dispose(),H.map=new fn(s.x,s.y,pe),H.map.texture.name=N.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();let G=H.getViewportCount();for(let pe=0;pe<G;pe++){let F=H.getViewport(pe);r.set(o.x*F.x,o.y*F.y,o.x*F.z,o.y*F.w),O.viewport(r),H.updateMatrices(N,pe),i=H.getFrustum(),b(A,R,H.camera,N,this.type)}H.isPointLightShadow!==!0&&this.type===Ei&&E(H,R),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(B,v,M)};function E(S,A){let R=e.update(y);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new fn(s.x,s.y)),u.uniforms.shadow_pass.value=S.map.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(A,null,R,u,y,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(A,null,R,d,y,null)}function _(S,A,R,B){let v=null,M=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(M!==void 0)v=M;else if(v=R.isPointLight===!0?c:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let O=v.uuid,U=A.uuid,z=l[O];z===void 0&&(z={},l[O]=z);let C=z[U];C===void 0&&(C=v.clone(),z[U]=C,A.addEventListener("dispose",P)),v=C}if(v.visible=A.visible,v.wireframe=A.wireframe,B===Ei?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:f[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,R.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let O=n.properties.get(v);O.light=R}return v}function b(S,A,R,B,v){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&v===Ei)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);let U=e.update(S),z=S.material;if(Array.isArray(z)){let C=U.groups;for(let D=0,N=C.length;D<N;D++){let H=C[D],K=z[H.materialIndex];if(K&&K.visible){let G=_(S,K,B,v);S.onBeforeShadow(n,S,A,R,U,G,H),n.renderBufferDirect(R,null,U,G,S,H),S.onAfterShadow(n,S,A,R,U,G,H)}}}else if(z.visible){let C=_(S,z,B,v);S.onBeforeShadow(n,S,A,R,U,C,null),n.renderBufferDirect(R,null,U,C,S,null),S.onAfterShadow(n,S,A,R,U,C,null)}}let O=S.children;for(let U=0,z=O.length;U<z;U++)b(O[U],A,R,B,v)}function P(S){S.target.removeEventListener("dispose",P);for(let R in l){let B=l[R],v=S.target.uuid;v in B&&(B[v].dispose(),delete B[v])}}}function Cy(n){function e(){let V=!1,Fe=new wt,le=null,xe=new wt(0,0,0,0);return{setMask:function(Oe){le!==Oe&&!V&&(n.colorMask(Oe,Oe,Oe,Oe),le=Oe)},setLocked:function(Oe){V=Oe},setClear:function(Oe,Ge,ft,qt,Sn){Sn===!0&&(Oe*=qt,Ge*=qt,ft*=qt),Fe.set(Oe,Ge,ft,qt),xe.equals(Fe)===!1&&(n.clearColor(Oe,Ge,ft,qt),xe.copy(Fe))},reset:function(){V=!1,le=null,xe.set(-1,0,0,0)}}}function t(){let V=!1,Fe=!1,le=null,xe=null,Oe=null;return{setReversed:function(Ge){Fe=Ge},setTest:function(Ge){Ge?fe(n.DEPTH_TEST):j(n.DEPTH_TEST)},setMask:function(Ge){le!==Ge&&!V&&(n.depthMask(Ge),le=Ge)},setFunc:function(Ge){if(Fe&&(Ge=Ay[Ge]),xe!==Ge){switch(Ge){case Yl:n.depthFunc(n.NEVER);break;case ql:n.depthFunc(n.ALWAYS);break;case Zl:n.depthFunc(n.LESS);break;case Qs:n.depthFunc(n.LEQUAL);break;case $l:n.depthFunc(n.EQUAL);break;case Kl:n.depthFunc(n.GEQUAL);break;case Jl:n.depthFunc(n.GREATER);break;case Ql:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xe=Ge}},setLocked:function(Ge){V=Ge},setClear:function(Ge){Oe!==Ge&&(n.clearDepth(Ge),Oe=Ge)},reset:function(){V=!1,le=null,xe=null,Oe=null}}}function i(){let V=!1,Fe=null,le=null,xe=null,Oe=null,Ge=null,ft=null,qt=null,Sn=null;return{setTest:function(yt){V||(yt?fe(n.STENCIL_TEST):j(n.STENCIL_TEST))},setMask:function(yt){Fe!==yt&&!V&&(n.stencilMask(yt),Fe=yt)},setFunc:function(yt,Tn,gi){(le!==yt||xe!==Tn||Oe!==gi)&&(n.stencilFunc(yt,Tn,gi),le=yt,xe=Tn,Oe=gi)},setOp:function(yt,Tn,gi){(Ge!==yt||ft!==Tn||qt!==gi)&&(n.stencilOp(yt,Tn,gi),Ge=yt,ft=Tn,qt=gi)},setLocked:function(yt){V=yt},setClear:function(yt){Sn!==yt&&(n.clearStencil(yt),Sn=yt)},reset:function(){V=!1,Fe=null,le=null,xe=null,Oe=null,Ge=null,ft=null,qt=null,Sn=null}}}let s=new e,o=new t,r=new i,a=new WeakMap,c=new WeakMap,l={},h={},f=new WeakMap,u=[],d=null,p=!1,y=null,m=null,g=null,E=null,_=null,b=null,P=null,S=new He(0,0,0),A=0,R=!1,B=null,v=null,M=null,O=null,U=null,z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),C=!1,D=0,N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(N)[1]),C=D>=1):N.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),C=D>=2);let H=null,K={},G=n.getParameter(n.SCISSOR_BOX),pe=n.getParameter(n.VIEWPORT),F=new wt().fromArray(G),he=new wt().fromArray(pe);function X(V,Fe,le,xe){let Oe=new Uint8Array(4),Ge=n.createTexture();n.bindTexture(V,Ge),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ft=0;ft<le;ft++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(Fe,0,n.RGBA,1,1,xe,0,n.RGBA,n.UNSIGNED_BYTE,Oe):n.texImage2D(Fe+ft,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Oe);return Ge}let Q={};Q[n.TEXTURE_2D]=X(n.TEXTURE_2D,n.TEXTURE_2D,1),Q[n.TEXTURE_CUBE_MAP]=X(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[n.TEXTURE_2D_ARRAY]=X(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Q[n.TEXTURE_3D]=X(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),r.setClear(0),fe(n.DEPTH_TEST),o.setFunc(Qs),se(!1),ee(If),fe(n.CULL_FACE),x(ci);function fe(V){l[V]!==!0&&(n.enable(V),l[V]=!0)}function j(V){l[V]!==!1&&(n.disable(V),l[V]=!1)}function Ie(V,Fe){return h[V]!==Fe?(n.bindFramebuffer(V,Fe),h[V]=Fe,V===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Fe),V===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Fe),!0):!1}function W(V,Fe){let le=u,xe=!1;if(V){le=f.get(Fe),le===void 0&&(le=[],f.set(Fe,le));let Oe=V.textures;if(le.length!==Oe.length||le[0]!==n.COLOR_ATTACHMENT0){for(let Ge=0,ft=Oe.length;Ge<ft;Ge++)le[Ge]=n.COLOR_ATTACHMENT0+Ge;le.length=Oe.length,xe=!0}}else le[0]!==n.BACK&&(le[0]=n.BACK,xe=!0);xe&&n.drawBuffers(le)}function ie(V){return d!==V?(n.useProgram(V),d=V,!0):!1}let re={[fs]:n.FUNC_ADD,[$d]:n.FUNC_SUBTRACT,[Kd]:n.FUNC_REVERSE_SUBTRACT};re[Jd]=n.MIN,re[Qd]=n.MAX;let q={[jd]:n.ZERO,[ep]:n.ONE,[tp]:n.SRC_COLOR,[Wl]:n.SRC_ALPHA,[ap]:n.SRC_ALPHA_SATURATE,[rp]:n.DST_COLOR,[ip]:n.DST_ALPHA,[np]:n.ONE_MINUS_SRC_COLOR,[Xl]:n.ONE_MINUS_SRC_ALPHA,[op]:n.ONE_MINUS_DST_COLOR,[sp]:n.ONE_MINUS_DST_ALPHA,[lp]:n.CONSTANT_COLOR,[cp]:n.ONE_MINUS_CONSTANT_COLOR,[hp]:n.CONSTANT_ALPHA,[fp]:n.ONE_MINUS_CONSTANT_ALPHA};function x(V,Fe,le,xe,Oe,Ge,ft,qt,Sn,yt){if(V===ci){p===!0&&(j(n.BLEND),p=!1);return}if(p===!1&&(fe(n.BLEND),p=!0),V!==Zd){if(V!==y||yt!==R){if((m!==fs||_!==fs)&&(n.blendEquation(n.FUNC_ADD),m=fs,_=fs),yt)switch(V){case hi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hn:n.blendFunc(n.ONE,n.ONE);break;case Lf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Df:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case hi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Lf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Df:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}g=null,E=null,b=null,P=null,S.set(0,0,0),A=0,y=V,R=yt}return}Oe=Oe||Fe,Ge=Ge||le,ft=ft||xe,(Fe!==m||Oe!==_)&&(n.blendEquationSeparate(re[Fe],re[Oe]),m=Fe,_=Oe),(le!==g||xe!==E||Ge!==b||ft!==P)&&(n.blendFuncSeparate(q[le],q[xe],q[Ge],q[ft]),g=le,E=xe,b=Ge,P=ft),(qt.equals(S)===!1||Sn!==A)&&(n.blendColor(qt.r,qt.g,qt.b,Sn),S.copy(qt),A=Sn),y=V,R=!1}function J(V,Fe){V.side===pt?j(n.CULL_FACE):fe(n.CULL_FACE);let le=V.side===_n;Fe&&(le=!le),se(le),V.blending===hi&&V.transparent===!1?x(ci):x(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),s.setMask(V.colorWrite);let xe=V.stencilWrite;r.setTest(xe),xe&&(r.setMask(V.stencilWriteMask),r.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),r.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Le(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?fe(n.SAMPLE_ALPHA_TO_COVERAGE):j(n.SAMPLE_ALPHA_TO_COVERAGE)}function se(V){B!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),B=V)}function ee(V){V!==Yd?(fe(n.CULL_FACE),V!==v&&(V===If?n.cullFace(n.BACK):V===qd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):j(n.CULL_FACE),v=V}function ge(V){V!==M&&(C&&n.lineWidth(V),M=V)}function Le(V,Fe,le){V?(fe(n.POLYGON_OFFSET_FILL),(O!==Fe||U!==le)&&(n.polygonOffset(Fe,le),O=Fe,U=le)):j(n.POLYGON_OFFSET_FILL)}function Ee(V){V?fe(n.SCISSOR_TEST):j(n.SCISSOR_TEST)}function L(V){V===void 0&&(V=n.TEXTURE0+z-1),H!==V&&(n.activeTexture(V),H=V)}function w(V,Fe,le){le===void 0&&(H===null?le=n.TEXTURE0+z-1:le=H);let xe=K[le];xe===void 0&&(xe={type:void 0,texture:void 0},K[le]=xe),(xe.type!==V||xe.texture!==Fe)&&(H!==le&&(n.activeTexture(le),H=le),n.bindTexture(V,Fe||Q[V]),xe.type=V,xe.texture=Fe)}function $(){let V=K[H];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function ce(){try{n.compressedTexImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function me(){try{n.compressedTexImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function oe(){try{n.texSubImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function be(){try{n.texSubImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Se(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Me(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ke(){try{n.texStorage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ve(){try{n.texStorage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ne(){try{n.texImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Je(){try{n.texImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ke(V){F.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),F.copy(V))}function we(V){he.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),he.copy(V))}function at(V,Fe){let le=c.get(Fe);le===void 0&&(le=new WeakMap,c.set(Fe,le));let xe=le.get(V);xe===void 0&&(xe=n.getUniformBlockIndex(Fe,V.name),le.set(V,xe))}function nt(V,Fe){let xe=c.get(Fe).get(V);a.get(Fe)!==xe&&(n.uniformBlockBinding(Fe,xe,V.__bindingPointIndex),a.set(Fe,xe))}function Dt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),l={},H=null,K={},h={},f=new WeakMap,u=[],d=null,p=!1,y=null,m=null,g=null,E=null,_=null,b=null,P=null,S=new He(0,0,0),A=0,R=!1,B=null,v=null,M=null,O=null,U=null,F.set(0,0,n.canvas.width,n.canvas.height),he.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),r.reset()}return{buffers:{color:s,depth:o,stencil:r},enable:fe,disable:j,bindFramebuffer:Ie,drawBuffers:W,useProgram:ie,setBlending:x,setMaterial:J,setFlipSided:se,setCullFace:ee,setLineWidth:ge,setPolygonOffset:Le,setScissorTest:Ee,activeTexture:L,bindTexture:w,unbindTexture:$,compressedTexImage2D:ce,compressedTexImage3D:me,texImage2D:Ne,texImage3D:Je,updateUBOMapping:at,uniformBlockBinding:nt,texStorage2D:Ke,texStorage3D:ve,texSubImage2D:oe,texSubImage3D:be,compressedTexSubImage2D:Se,compressedTexSubImage3D:Me,scissor:ke,viewport:we,reset:Dt}}function T0(n,e,t,i){let s=Py(i);switch(t){case Z0:return n*e;case K0:return n*e;case J0:return n*e*2;case Q0:return n*e/s.components*s.byteLength;case Mh:return n*e/s.components*s.byteLength;case j0:return n*e*2/s.components*s.byteLength;case Sh:return n*e*2/s.components*s.byteLength;case $0:return n*e*3/s.components*s.byteLength;case jn:return n*e*4/s.components*s.byteLength;case Th:return n*e*4/s.components*s.byteLength;case Wo:case Xo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Yo:case qo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ic:case rc:return Math.max(n,16)*Math.max(e,8)/4;case nc:case sc:return Math.max(n,8)*Math.max(e,8)/2;case oc:case ac:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case lc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case cc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case hc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case fc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case uc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case dc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case pc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case mc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case gc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case yc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case _c:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case xc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case vc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case bc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ec:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Zo:case Mc:case Sc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case eu:case Tc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case wc:case Rc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Py(n){switch(n){case wi:case X0:return{byteLength:1,components:1};case Hr:case Y0:case On:return{byteLength:2,components:1};case bh:case Eh:return{byteLength:2,components:4};case ds:case vh:case Si:return{byteLength:4,components:1};case q0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Iy(n,e,t,i,s,o,r){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ue,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,w){return d?new OffscreenCanvas(L,w):ta("canvas")}function y(L,w,$){let ce=1,me=Ee(L);if((me.width>$||me.height>$)&&(ce=$/Math.max(me.width,me.height)),ce<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let oe=Math.floor(ce*me.width),be=Math.floor(ce*me.height);f===void 0&&(f=p(oe,be));let Se=w?p(oe,be):f;return Se.width=oe,Se.height=be,Se.getContext("2d").drawImage(L,0,0,oe,be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+oe+"x"+be+")."),Se}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),L;return L}function m(L){return L.generateMipmaps&&L.minFilter!==Vn&&L.minFilter!==Dn}function g(L){n.generateMipmap(L)}function E(L,w,$,ce,me=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let oe=w;if(w===n.RED&&($===n.FLOAT&&(oe=n.R32F),$===n.HALF_FLOAT&&(oe=n.R16F),$===n.UNSIGNED_BYTE&&(oe=n.R8)),w===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(oe=n.R8UI),$===n.UNSIGNED_SHORT&&(oe=n.R16UI),$===n.UNSIGNED_INT&&(oe=n.R32UI),$===n.BYTE&&(oe=n.R8I),$===n.SHORT&&(oe=n.R16I),$===n.INT&&(oe=n.R32I)),w===n.RG&&($===n.FLOAT&&(oe=n.RG32F),$===n.HALF_FLOAT&&(oe=n.RG16F),$===n.UNSIGNED_BYTE&&(oe=n.RG8)),w===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(oe=n.RG8UI),$===n.UNSIGNED_SHORT&&(oe=n.RG16UI),$===n.UNSIGNED_INT&&(oe=n.RG32UI),$===n.BYTE&&(oe=n.RG8I),$===n.SHORT&&(oe=n.RG16I),$===n.INT&&(oe=n.RG32I)),w===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(oe=n.RGB8UI),$===n.UNSIGNED_SHORT&&(oe=n.RGB16UI),$===n.UNSIGNED_INT&&(oe=n.RGB32UI),$===n.BYTE&&(oe=n.RGB8I),$===n.SHORT&&(oe=n.RGB16I),$===n.INT&&(oe=n.RGB32I)),w===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(oe=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(oe=n.RGBA16UI),$===n.UNSIGNED_INT&&(oe=n.RGBA32UI),$===n.BYTE&&(oe=n.RGBA8I),$===n.SHORT&&(oe=n.RGBA16I),$===n.INT&&(oe=n.RGBA32I)),w===n.RGB&&$===n.UNSIGNED_INT_5_9_9_9_REV&&(oe=n.RGB9_E5),w===n.RGBA){let be=me?Jo:dt.getTransfer(ce);$===n.FLOAT&&(oe=n.RGBA32F),$===n.HALF_FLOAT&&(oe=n.RGBA16F),$===n.UNSIGNED_BYTE&&(oe=be===Ct?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT_4_4_4_4&&(oe=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(oe=n.RGB5_A1)}return(oe===n.R16F||oe===n.R32F||oe===n.RG16F||oe===n.RG32F||oe===n.RGBA16F||oe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function _(L,w){let $;return L?w===null||w===ds||w===tr?$=n.DEPTH24_STENCIL8:w===Si?$=n.DEPTH32F_STENCIL8:w===Hr&&($=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ds||w===tr?$=n.DEPTH_COMPONENT24:w===Si?$=n.DEPTH_COMPONENT32F:w===Hr&&($=n.DEPTH_COMPONENT16),$}function b(L,w){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Vn&&L.minFilter!==Dn?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function P(L){let w=L.target;w.removeEventListener("dispose",P),A(w),w.isVideoTexture&&h.delete(w)}function S(L){let w=L.target;w.removeEventListener("dispose",S),B(w)}function A(L){let w=i.get(L);if(w.__webglInit===void 0)return;let $=L.source,ce=u.get($);if(ce){let me=ce[w.__cacheKey];me.usedTimes--,me.usedTimes===0&&R(L),Object.keys(ce).length===0&&u.delete($)}i.remove(L)}function R(L){let w=i.get(L);n.deleteTexture(w.__webglTexture);let $=L.source,ce=u.get($);delete ce[w.__cacheKey],r.memory.textures--}function B(L){let w=i.get(L);if(L.depthTexture&&L.depthTexture.dispose(),L.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(w.__webglFramebuffer[ce]))for(let me=0;me<w.__webglFramebuffer[ce].length;me++)n.deleteFramebuffer(w.__webglFramebuffer[ce][me]);else n.deleteFramebuffer(w.__webglFramebuffer[ce]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[ce])}else{if(Array.isArray(w.__webglFramebuffer))for(let ce=0;ce<w.__webglFramebuffer.length;ce++)n.deleteFramebuffer(w.__webglFramebuffer[ce]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ce=0;ce<w.__webglColorRenderbuffer.length;ce++)w.__webglColorRenderbuffer[ce]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[ce]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let $=L.textures;for(let ce=0,me=$.length;ce<me;ce++){let oe=i.get($[ce]);oe.__webglTexture&&(n.deleteTexture(oe.__webglTexture),r.memory.textures--),i.remove($[ce])}i.remove(L)}let v=0;function M(){v=0}function O(){let L=v;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),v+=1,L}function U(L){let w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function z(L,w){let $=i.get(L);if(L.isVideoTexture&&ge(L),L.isRenderTargetTexture===!1&&L.version>0&&$.__version!==L.version){let ce=L.image;if(ce===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{he($,L,w);return}}t.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+w)}function C(L,w){let $=i.get(L);if(L.version>0&&$.__version!==L.version){he($,L,w);return}t.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+w)}function D(L,w){let $=i.get(L);if(L.version>0&&$.__version!==L.version){he($,L,w);return}t.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+w)}function N(L,w){let $=i.get(L);if(L.version>0&&$.__version!==L.version){X($,L,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+w)}let H={[qi]:n.REPEAT,[li]:n.CLAMP_TO_EDGE,[tc]:n.MIRRORED_REPEAT},K={[Vn]:n.NEAREST,[mp]:n.NEAREST_MIPMAP_NEAREST,[fo]:n.NEAREST_MIPMAP_LINEAR,[Dn]:n.LINEAR,[ll]:n.LINEAR_MIPMAP_NEAREST,[Mi]:n.LINEAR_MIPMAP_LINEAR},G={[xp]:n.NEVER,[Tp]:n.ALWAYS,[vp]:n.LESS,[nu]:n.LEQUAL,[bp]:n.EQUAL,[Sp]:n.GEQUAL,[Ep]:n.GREATER,[Mp]:n.NOTEQUAL};function pe(L,w){if(w.type===Si&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Dn||w.magFilter===ll||w.magFilter===fo||w.magFilter===Mi||w.minFilter===Dn||w.minFilter===ll||w.minFilter===fo||w.minFilter===Mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,H[w.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,H[w.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,H[w.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,K[w.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,K[w.minFilter]),w.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,G[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Vn||w.minFilter!==fo&&w.minFilter!==Mi||w.type===Si&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function F(L,w){let $=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",P));let ce=w.source,me=u.get(ce);me===void 0&&(me={},u.set(ce,me));let oe=U(w);if(oe!==L.__cacheKey){me[oe]===void 0&&(me[oe]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,$=!0),me[oe].usedTimes++;let be=me[L.__cacheKey];be!==void 0&&(me[L.__cacheKey].usedTimes--,be.usedTimes===0&&R(w)),L.__cacheKey=oe,L.__webglTexture=me[oe].texture}return $}function he(L,w,$){let ce=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ce=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ce=n.TEXTURE_3D);let me=F(L,w),oe=w.source;t.bindTexture(ce,L.__webglTexture,n.TEXTURE0+$);let be=i.get(oe);if(oe.version!==be.__version||me===!0){t.activeTexture(n.TEXTURE0+$);let Se=dt.getPrimaries(dt.workingColorSpace),Me=w.colorSpace===Gi?null:dt.getPrimaries(w.colorSpace),Ke=w.colorSpace===Gi||Se===Me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);let ve=y(w.image,!1,s.maxTextureSize);ve=Le(w,ve);let Ne=o.convert(w.format,w.colorSpace),Je=o.convert(w.type),ke=E(w.internalFormat,Ne,Je,w.colorSpace,w.isVideoTexture);pe(ce,w);let we,at=w.mipmaps,nt=w.isVideoTexture!==!0,Dt=be.__version===void 0||me===!0,V=oe.dataReady,Fe=b(w,ve);if(w.isDepthTexture)ke=_(w.format===nr,w.type),Dt&&(nt?t.texStorage2D(n.TEXTURE_2D,1,ke,ve.width,ve.height):t.texImage2D(n.TEXTURE_2D,0,ke,ve.width,ve.height,0,Ne,Je,null));else if(w.isDataTexture)if(at.length>0){nt&&Dt&&t.texStorage2D(n.TEXTURE_2D,Fe,ke,at[0].width,at[0].height);for(let le=0,xe=at.length;le<xe;le++)we=at[le],nt?V&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,we.width,we.height,Ne,Je,we.data):t.texImage2D(n.TEXTURE_2D,le,ke,we.width,we.height,0,Ne,Je,we.data);w.generateMipmaps=!1}else nt?(Dt&&t.texStorage2D(n.TEXTURE_2D,Fe,ke,ve.width,ve.height),V&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve.width,ve.height,Ne,Je,ve.data)):t.texImage2D(n.TEXTURE_2D,0,ke,ve.width,ve.height,0,Ne,Je,ve.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){nt&&Dt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Fe,ke,at[0].width,at[0].height,ve.depth);for(let le=0,xe=at.length;le<xe;le++)if(we=at[le],w.format!==jn)if(Ne!==null)if(nt){if(V)if(w.layerUpdates.size>0){let Oe=T0(we.width,we.height,w.format,w.type);for(let Ge of w.layerUpdates){let ft=we.data.subarray(Ge*Oe/we.data.BYTES_PER_ELEMENT,(Ge+1)*Oe/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,Ge,we.width,we.height,1,Ne,ft,0,0)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,we.width,we.height,ve.depth,Ne,we.data,0,0)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,ke,we.width,we.height,ve.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?V&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,we.width,we.height,ve.depth,Ne,Je,we.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,ke,we.width,we.height,ve.depth,0,Ne,Je,we.data)}else{nt&&Dt&&t.texStorage2D(n.TEXTURE_2D,Fe,ke,at[0].width,at[0].height);for(let le=0,xe=at.length;le<xe;le++)we=at[le],w.format!==jn?Ne!==null?nt?V&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,we.width,we.height,Ne,we.data):t.compressedTexImage2D(n.TEXTURE_2D,le,ke,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?V&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,we.width,we.height,Ne,Je,we.data):t.texImage2D(n.TEXTURE_2D,le,ke,we.width,we.height,0,Ne,Je,we.data)}else if(w.isDataArrayTexture)if(nt){if(Dt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Fe,ke,ve.width,ve.height,ve.depth),V)if(w.layerUpdates.size>0){let le=T0(ve.width,ve.height,w.format,w.type);for(let xe of w.layerUpdates){let Oe=ve.data.subarray(xe*le/ve.data.BYTES_PER_ELEMENT,(xe+1)*le/ve.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,xe,ve.width,ve.height,1,Ne,Je,Oe)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,Ne,Je,ve.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ke,ve.width,ve.height,ve.depth,0,Ne,Je,ve.data);else if(w.isData3DTexture)nt?(Dt&&t.texStorage3D(n.TEXTURE_3D,Fe,ke,ve.width,ve.height,ve.depth),V&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,Ne,Je,ve.data)):t.texImage3D(n.TEXTURE_3D,0,ke,ve.width,ve.height,ve.depth,0,Ne,Je,ve.data);else if(w.isFramebufferTexture){if(Dt)if(nt)t.texStorage2D(n.TEXTURE_2D,Fe,ke,ve.width,ve.height);else{let le=ve.width,xe=ve.height;for(let Oe=0;Oe<Fe;Oe++)t.texImage2D(n.TEXTURE_2D,Oe,ke,le,xe,0,Ne,Je,null),le>>=1,xe>>=1}}else if(at.length>0){if(nt&&Dt){let le=Ee(at[0]);t.texStorage2D(n.TEXTURE_2D,Fe,ke,le.width,le.height)}for(let le=0,xe=at.length;le<xe;le++)we=at[le],nt?V&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,Ne,Je,we):t.texImage2D(n.TEXTURE_2D,le,ke,Ne,Je,we);w.generateMipmaps=!1}else if(nt){if(Dt){let le=Ee(ve);t.texStorage2D(n.TEXTURE_2D,Fe,ke,le.width,le.height)}V&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ne,Je,ve)}else t.texImage2D(n.TEXTURE_2D,0,ke,Ne,Je,ve);m(w)&&g(ce),be.__version=oe.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function X(L,w,$){if(w.image.length!==6)return;let ce=F(L,w),me=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+$);let oe=i.get(me);if(me.version!==oe.__version||ce===!0){t.activeTexture(n.TEXTURE0+$);let be=dt.getPrimaries(dt.workingColorSpace),Se=w.colorSpace===Gi?null:dt.getPrimaries(w.colorSpace),Me=w.colorSpace===Gi||be===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let Ke=w.isCompressedTexture||w.image[0].isCompressedTexture,ve=w.image[0]&&w.image[0].isDataTexture,Ne=[];for(let xe=0;xe<6;xe++)!Ke&&!ve?Ne[xe]=y(w.image[xe],!0,s.maxCubemapSize):Ne[xe]=ve?w.image[xe].image:w.image[xe],Ne[xe]=Le(w,Ne[xe]);let Je=Ne[0],ke=o.convert(w.format,w.colorSpace),we=o.convert(w.type),at=E(w.internalFormat,ke,we,w.colorSpace),nt=w.isVideoTexture!==!0,Dt=oe.__version===void 0||ce===!0,V=me.dataReady,Fe=b(w,Je);pe(n.TEXTURE_CUBE_MAP,w);let le;if(Ke){nt&&Dt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Fe,at,Je.width,Je.height);for(let xe=0;xe<6;xe++){le=Ne[xe].mipmaps;for(let Oe=0;Oe<le.length;Oe++){let Ge=le[Oe];w.format!==jn?ke!==null?nt?V&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Oe,0,0,Ge.width,Ge.height,ke,Ge.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Oe,at,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):nt?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Oe,0,0,Ge.width,Ge.height,ke,we,Ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Oe,at,Ge.width,Ge.height,0,ke,we,Ge.data)}}}else{if(le=w.mipmaps,nt&&Dt){le.length>0&&Fe++;let xe=Ee(Ne[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Fe,at,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(ve){nt?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Ne[xe].width,Ne[xe].height,ke,we,Ne[xe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,at,Ne[xe].width,Ne[xe].height,0,ke,we,Ne[xe].data);for(let Oe=0;Oe<le.length;Oe++){let ft=le[Oe].image[xe].image;nt?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Oe+1,0,0,ft.width,ft.height,ke,we,ft.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Oe+1,at,ft.width,ft.height,0,ke,we,ft.data)}}else{nt?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,ke,we,Ne[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,at,ke,we,Ne[xe]);for(let Oe=0;Oe<le.length;Oe++){let Ge=le[Oe];nt?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Oe+1,0,0,ke,we,Ge.image[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Oe+1,at,ke,we,Ge.image[xe])}}}m(w)&&g(n.TEXTURE_CUBE_MAP),oe.__version=me.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function Q(L,w,$,ce,me,oe){let be=o.convert($.format,$.colorSpace),Se=o.convert($.type),Me=E($.internalFormat,be,Se,$.colorSpace);if(!i.get(w).__hasExternalTextures){let ve=Math.max(1,w.width>>oe),Ne=Math.max(1,w.height>>oe);me===n.TEXTURE_3D||me===n.TEXTURE_2D_ARRAY?t.texImage3D(me,oe,Me,ve,Ne,w.depth,0,be,Se,null):t.texImage2D(me,oe,Me,ve,Ne,0,be,Se,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),ee(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,me,i.get($).__webglTexture,0,se(w)):(me===n.TEXTURE_2D||me>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ce,me,i.get($).__webglTexture,oe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function fe(L,w,$){if(n.bindRenderbuffer(n.RENDERBUFFER,L),w.depthBuffer){let ce=w.depthTexture,me=ce&&ce.isDepthTexture?ce.type:null,oe=_(w.stencilBuffer,me),be=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=se(w);ee(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se,oe,w.width,w.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se,oe,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,oe,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,be,n.RENDERBUFFER,L)}else{let ce=w.textures;for(let me=0;me<ce.length;me++){let oe=ce[me],be=o.convert(oe.format,oe.colorSpace),Se=o.convert(oe.type),Me=E(oe.internalFormat,be,Se,oe.colorSpace),Ke=se(w);$&&ee(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ke,Me,w.width,w.height):ee(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ke,Me,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Me,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function j(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),z(w.depthTexture,0);let ce=i.get(w.depthTexture).__webglTexture,me=se(w);if(w.depthTexture.format===$s)ee(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ce,0,me):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ce,0);else if(w.depthTexture.format===nr)ee(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ce,0,me):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function Ie(L){let w=i.get(L),$=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){let ce=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ce){let me=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ce.removeEventListener("dispose",me)};ce.addEventListener("dispose",me),w.__depthDisposeCallback=me}w.__boundDepthTexture=ce}if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");j(w.__webglFramebuffer,L)}else if($){w.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[ce]),w.__webglDepthbuffer[ce]===void 0)w.__webglDepthbuffer[ce]=n.createRenderbuffer(),fe(w.__webglDepthbuffer[ce],L,!1);else{let me=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=w.__webglDepthbuffer[ce];n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,oe)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),fe(w.__webglDepthbuffer,L,!1);else{let ce=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,me)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function W(L,w,$){let ce=i.get(L);w!==void 0&&Q(ce.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&Ie(L)}function ie(L){let w=L.texture,$=i.get(L),ce=i.get(w);L.addEventListener("dispose",S);let me=L.textures,oe=L.isWebGLCubeRenderTarget===!0,be=me.length>1;if(be||(ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture()),ce.__version=w.version,r.memory.textures++),oe){$.__webglFramebuffer=[];for(let Se=0;Se<6;Se++)if(w.mipmaps&&w.mipmaps.length>0){$.__webglFramebuffer[Se]=[];for(let Me=0;Me<w.mipmaps.length;Me++)$.__webglFramebuffer[Se][Me]=n.createFramebuffer()}else $.__webglFramebuffer[Se]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){$.__webglFramebuffer=[];for(let Se=0;Se<w.mipmaps.length;Se++)$.__webglFramebuffer[Se]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(be)for(let Se=0,Me=me.length;Se<Me;Se++){let Ke=i.get(me[Se]);Ke.__webglTexture===void 0&&(Ke.__webglTexture=n.createTexture(),r.memory.textures++)}if(L.samples>0&&ee(L)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Se=0;Se<me.length;Se++){let Me=me[Se];$.__webglColorRenderbuffer[Se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[Se]);let Ke=o.convert(Me.format,Me.colorSpace),ve=o.convert(Me.type),Ne=E(Me.internalFormat,Ke,ve,Me.colorSpace,L.isXRRenderTarget===!0),Je=se(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Je,Ne,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,$.__webglColorRenderbuffer[Se])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),fe($.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(oe){t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture),pe(n.TEXTURE_CUBE_MAP,w);for(let Se=0;Se<6;Se++)if(w.mipmaps&&w.mipmaps.length>0)for(let Me=0;Me<w.mipmaps.length;Me++)Q($.__webglFramebuffer[Se][Me],L,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Me);else Q($.__webglFramebuffer[Se],L,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0);m(w)&&g(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let Se=0,Me=me.length;Se<Me;Se++){let Ke=me[Se],ve=i.get(Ke);t.bindTexture(n.TEXTURE_2D,ve.__webglTexture),pe(n.TEXTURE_2D,Ke),Q($.__webglFramebuffer,L,Ke,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,0),m(Ke)&&g(n.TEXTURE_2D)}t.unbindTexture()}else{let Se=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Se=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Se,ce.__webglTexture),pe(Se,w),w.mipmaps&&w.mipmaps.length>0)for(let Me=0;Me<w.mipmaps.length;Me++)Q($.__webglFramebuffer[Me],L,w,n.COLOR_ATTACHMENT0,Se,Me);else Q($.__webglFramebuffer,L,w,n.COLOR_ATTACHMENT0,Se,0);m(w)&&g(Se),t.unbindTexture()}L.depthBuffer&&Ie(L)}function re(L){let w=L.textures;for(let $=0,ce=w.length;$<ce;$++){let me=w[$];if(m(me)){let oe=L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,be=i.get(me).__webglTexture;t.bindTexture(oe,be),g(oe),t.unbindTexture()}}}let q=[],x=[];function J(L){if(L.samples>0){if(ee(L)===!1){let w=L.textures,$=L.width,ce=L.height,me=n.COLOR_BUFFER_BIT,oe=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=i.get(L),Se=w.length>1;if(Se)for(let Me=0;Me<w.length;Me++)t.bindFramebuffer(n.FRAMEBUFFER,be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Me=0;Me<w.length;Me++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(me|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(me|=n.STENCIL_BUFFER_BIT)),Se){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,be.__webglColorRenderbuffer[Me]);let Ke=i.get(w[Me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ke,0)}n.blitFramebuffer(0,0,$,ce,0,0,$,ce,me,n.NEAREST),c===!0&&(q.length=0,x.length=0,q.push(n.COLOR_ATTACHMENT0+Me),L.depthBuffer&&L.resolveDepthBuffer===!1&&(q.push(oe),x.push(oe),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,x)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,q))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Se)for(let Me=0;Me<w.length;Me++){t.bindFramebuffer(n.FRAMEBUFFER,be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,be.__webglColorRenderbuffer[Me]);let Ke=i.get(w[Me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,Ke,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let w=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function se(L){return Math.min(s.maxSamples,L.samples)}function ee(L){let w=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ge(L){let w=r.render.frame;h.get(L)!==w&&(h.set(L,w),L.update())}function Le(L,w){let $=L.colorSpace,ce=L.format,me=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||$!==Ki&&$!==Gi&&(dt.getTransfer($)===Ct?(ce!==jn||me!==wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),w}function Ee(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=M,this.setTexture2D=z,this.setTexture2DArray=C,this.setTexture3D=D,this.setTextureCube=N,this.rebindTextures=W,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=ee}function Ly(n,e){function t(i,s=Gi){let o,r=dt.getTransfer(s);if(i===wi)return n.UNSIGNED_BYTE;if(i===bh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Eh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===q0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===X0)return n.BYTE;if(i===Y0)return n.SHORT;if(i===Hr)return n.UNSIGNED_SHORT;if(i===vh)return n.INT;if(i===ds)return n.UNSIGNED_INT;if(i===Si)return n.FLOAT;if(i===On)return n.HALF_FLOAT;if(i===Z0)return n.ALPHA;if(i===$0)return n.RGB;if(i===jn)return n.RGBA;if(i===K0)return n.LUMINANCE;if(i===J0)return n.LUMINANCE_ALPHA;if(i===$s)return n.DEPTH_COMPONENT;if(i===nr)return n.DEPTH_STENCIL;if(i===Q0)return n.RED;if(i===Mh)return n.RED_INTEGER;if(i===j0)return n.RG;if(i===Sh)return n.RG_INTEGER;if(i===Th)return n.RGBA_INTEGER;if(i===Wo||i===Xo||i===Yo||i===qo)if(r===Ct)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Wo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Xo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Yo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===qo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Wo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Xo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Yo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===qo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===nc||i===ic||i===sc||i===rc)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===nc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ic)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===sc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===rc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===oc||i===ac||i===lc)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===oc||i===ac)return r===Ct?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===lc)return r===Ct?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===cc||i===hc||i===fc||i===uc||i===dc||i===pc||i===mc||i===gc||i===yc||i===_c||i===xc||i===vc||i===bc||i===Ec)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===cc)return r===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===hc)return r===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===fc)return r===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===uc)return r===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===dc)return r===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===pc)return r===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===mc)return r===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===gc)return r===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yc)return r===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_c)return r===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===xc)return r===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===vc)return r===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===bc)return r===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ec)return r===Ct?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zo||i===Mc||i===Sc)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===Zo)return r===Ct?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Mc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Sc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===eu||i===Tc||i===wc||i===Rc)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===Zo)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Tc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===wc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Rc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===tr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function Oy(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,ru(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,E,_,b){g.isMeshBasicMaterial||g.isMeshLambertMaterial?o(m,g):g.isMeshToonMaterial?(o(m,g),f(m,g)):g.isMeshPhongMaterial?(o(m,g),h(m,g)):g.isMeshStandardMaterial?(o(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,b)):g.isMeshMatcapMaterial?(o(m,g),p(m,g)):g.isMeshDepthMaterial?o(m,g):g.isMeshDistanceMaterial?(o(m,g),y(m,g)):g.isMeshNormalMaterial?o(m,g):g.isLineBasicMaterial?(r(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,E,_):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function o(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===_n&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===_n&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let E=e.get(g),_=E.envMap,b=E.envMapRotation;_&&(m.envMap.value=_,cs.copy(b),cs.x*=-1,cs.y*=-1,cs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),m.envMapRotation.value.setFromMatrix4(Hy.makeRotationFromEuler(cs)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function r(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,E,_){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*E,m.scale.value=_*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,E){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===_n&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let E=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function By(n,e,t,i){let s={},o={},r=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,_){let b=_.program;i.uniformBlockBinding(E,b)}function l(E,_){let b=s[E.id];b===void 0&&(p(E),b=h(E),s[E.id]=b,E.addEventListener("dispose",m));let P=_.program;i.updateUBOMapping(E,P);let S=e.render.frame;o[E.id]!==S&&(u(E),o[E.id]=S)}function h(E){let _=f();E.__bindingPointIndex=_;let b=n.createBuffer(),P=E.__size,S=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,P,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,b),b}function f(){for(let E=0;E<a;E++)if(r.indexOf(E)===-1)return r.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(E){let _=s[E.id],b=E.uniforms,P=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let S=0,A=b.length;S<A;S++){let R=Array.isArray(b[S])?b[S]:[b[S]];for(let B=0,v=R.length;B<v;B++){let M=R[B];if(d(M,S,B,P)===!0){let O=M.__offset,U=Array.isArray(M.value)?M.value:[M.value],z=0;for(let C=0;C<U.length;C++){let D=U[C],N=y(D);typeof D=="number"||typeof D=="boolean"?(M.__data[0]=D,n.bufferSubData(n.UNIFORM_BUFFER,O+z,M.__data)):D.isMatrix3?(M.__data[0]=D.elements[0],M.__data[1]=D.elements[1],M.__data[2]=D.elements[2],M.__data[3]=0,M.__data[4]=D.elements[3],M.__data[5]=D.elements[4],M.__data[6]=D.elements[5],M.__data[7]=0,M.__data[8]=D.elements[6],M.__data[9]=D.elements[7],M.__data[10]=D.elements[8],M.__data[11]=0):(D.toArray(M.__data,z),z+=N.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,M.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(E,_,b,P){let S=E.value,A=_+"_"+b;if(P[A]===void 0)return typeof S=="number"||typeof S=="boolean"?P[A]=S:P[A]=S.clone(),!0;{let R=P[A];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return P[A]=S,!0}else if(R.equals(S)===!1)return R.copy(S),!0}return!1}function p(E){let _=E.uniforms,b=0,P=16;for(let A=0,R=_.length;A<R;A++){let B=Array.isArray(_[A])?_[A]:[_[A]];for(let v=0,M=B.length;v<M;v++){let O=B[v],U=Array.isArray(O.value)?O.value:[O.value];for(let z=0,C=U.length;z<C;z++){let D=U[z],N=y(D),H=b%P,K=H%N.boundary,G=H+K;b+=K,G!==0&&P-G<N.storage&&(b+=P-G),O.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=b,b+=N.storage}}}let S=b%P;return S>0&&(b+=P-S),E.__size=b,E.__cache={},this}function y(E){let _={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(_.boundary=4,_.storage=4):E.isVector2?(_.boundary=8,_.storage=8):E.isVector3||E.isColor?(_.boundary=16,_.storage=12):E.isVector4?(_.boundary=16,_.storage=16):E.isMatrix3?(_.boundary=48,_.storage=48):E.isMatrix4?(_.boundary=64,_.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),_}function m(E){let _=E.target;_.removeEventListener("dispose",m);let b=r.indexOf(_.__bindingPointIndex);r.splice(b,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete o[_.id]}function g(){for(let E in s)n.deleteBuffer(s[E]);r=[],s={},o={}}return{bind:c,update:l,dispose:g}}function Uo(n,e,t,i,s,o){Ys.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(wr.x=o*Ys.x-s*Ys.y,wr.y=s*Ys.x+o*Ys.y):wr.copy(Ys),n.copy(e),n.x+=wr.x,n.y+=wr.y,n.applyMatrix4(fu)}function Oo(n,e,t,i,s,o){let r=n.geometry.attributes.position;if(da.fromBufferAttribute(r,s),pa.fromBufferAttribute(r,o),t.distanceSqToSegment(da,pa,Bl,C0)>i)return;Bl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Bl);if(!(c<e.near||c>e.far))return{distance:c,point:C0.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}function D0(n,e,t,i,s,o,r){let a=qc.distanceSqToPoint(n);if(a<t){let c=new T;qc.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;o.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}function Ch(){let n=0,e=0,t=0,i=0;function s(o,r,a,c){n=o,e=a,t=-3*o+3*r-2*a-c,i=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,h,f){let u=(r-o)/l-(a-o)/(l+h)+(a-r)/h,d=(a-r)/h-(c-r)/(h+f)+(c-a)/f;u*=h,d*=h,s(r,a,u,d)},calc:function(o){let r=o*o,a=r*o;return n+e*o+t*r+i*a}}}function N0(n,e,t,i,s){let o=(i-e)*.5,r=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+o+r)*c+(-3*t+3*i-2*o-r)*a+o*n+t}function zy(n,e){let t=1-n;return t*t*e}function ky(n,e){return 2*(1-n)*n*e}function Fy(n,e){return n*n*e}function Nr(n,e,t,i){return zy(n,e)+ky(n,t)+Fy(n,i)}function Gy(n,e){let t=1-n;return t*t*t*e}function Vy(n,e){let t=1-n;return 3*t*t*n*e}function Wy(n,e){return 3*(1-n)*n*n*e}function Xy(n,e){return n*n*n*e}function Ur(n,e,t,i,s){return Gy(n,e)+Vy(n,t)+Wy(n,i)+Xy(n,s)}function uu(n,e,t,i,s){let o,r;if(s===l_(n,e,t,i)>0)for(o=e;o<t;o+=i)r=U0(o,n[o],n[o+1],r);else for(o=t-i;o>=e;o-=i)r=U0(o,n[o],n[o+1],r);return r&&Da(r,r.next)&&(qr(r),r=r.next),r}function gs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Da(t,t.next)||Bt(t.prev,t,t.next)===0)){if(qr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Xr(n,e,t,i,s,o,r){if(!n)return;!r&&o&&n_(n,i,s,o);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,o?Zy(n,i,s,o):qy(n)){e.push(c.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),qr(n),n=l.next,a=l.next;continue}if(n=l,n===a){r?r===1?(n=$y(gs(n),e,t),Xr(n,e,t,i,s,o,2)):r===2&&Ky(n,e,t,i,s,o):Xr(gs(n),e,t,i,s,o,1);break}}}function qy(n){let e=n.prev,t=n,i=n.next;if(Bt(e,t,i)>=0)return!1;let s=e.x,o=t.x,r=i.x,a=e.y,c=t.y,l=i.y,h=s<o?s<r?s:r:o<r?o:r,f=a<c?a<l?a:l:c<l?c:l,u=s>o?s>r?s:r:o>r?o:r,d=a>c?a>l?a:l:c>l?c:l,p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&Zs(s,a,o,c,r,l,p.x,p.y)&&Bt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Zy(n,e,t,i){let s=n.prev,o=n,r=n.next;if(Bt(s,o,r)>=0)return!1;let a=s.x,c=o.x,l=r.x,h=s.y,f=o.y,u=r.y,d=a<c?a<l?a:l:c<l?c:l,p=h<f?h<u?h:u:f<u?f:u,y=a>c?a>l?a:l:c>l?c:l,m=h>f?h>u?h:u:f>u?f:u,g=jc(d,p,e,t,i),E=jc(y,m,e,t,i),_=n.prevZ,b=n.nextZ;for(;_&&_.z>=g&&b&&b.z<=E;){if(_.x>=d&&_.x<=y&&_.y>=p&&_.y<=m&&_!==s&&_!==r&&Zs(a,h,c,f,l,u,_.x,_.y)&&Bt(_.prev,_,_.next)>=0||(_=_.prevZ,b.x>=d&&b.x<=y&&b.y>=p&&b.y<=m&&b!==s&&b!==r&&Zs(a,h,c,f,l,u,b.x,b.y)&&Bt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;_&&_.z>=g;){if(_.x>=d&&_.x<=y&&_.y>=p&&_.y<=m&&_!==s&&_!==r&&Zs(a,h,c,f,l,u,_.x,_.y)&&Bt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;b&&b.z<=E;){if(b.x>=d&&b.x<=y&&b.y>=p&&b.y<=m&&b!==s&&b!==r&&Zs(a,h,c,f,l,u,b.x,b.y)&&Bt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function $y(n,e,t){let i=n;do{let s=i.prev,o=i.next.next;!Da(s,o)&&du(s,i,i.next,o)&&Yr(s,o)&&Yr(o,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(o.i/t|0),qr(i),qr(i.next),i=n=o),i=i.next}while(i!==n);return gs(i)}function Ky(n,e,t,i,s,o){let r=n;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&r_(r,a)){let c=pu(r,a);r=gs(r,r.next),c=gs(c,c.next),Xr(r,e,t,i,s,o,0),Xr(c,e,t,i,s,o,0);return}a=a.next}r=r.next}while(r!==n)}function Jy(n,e,t,i){let s=[],o,r,a,c,l;for(o=0,r=e.length;o<r;o++)a=e[o]*i,c=o<r-1?e[o+1]*i:n.length,l=uu(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(s_(l));for(s.sort(Qy),o=0;o<s.length;o++)t=jy(s[o],t);return t}function Qy(n,e){return n.x-e.x}function jy(n,e){let t=e_(n,e);if(!t)return e;let i=pu(t,n);return gs(i,i.next),gs(t,t.next)}function e_(n,e){let t=e,i=-1/0,s,o=n.x,r=n.y;do{if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=o&&u>i&&(i=u,s=t.x<t.next.x?t:t.next,u===o))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,f;t=s;do o>=t.x&&t.x>=c&&o!==t.x&&Zs(r<l?o:i,r,c,l,r<l?i:o,r,t.x,t.y)&&(f=Math.abs(r-t.y)/(o-t.x),Yr(t,n)&&(f<h||f===h&&(t.x>s.x||t.x===s.x&&t_(s,t)))&&(s=t,h=f)),t=t.next;while(t!==a);return s}function t_(n,e){return Bt(n.prev,n,e.prev)<0&&Bt(e.next,n,n.next)<0}function n_(n,e,t,i){let s=n;do s.z===0&&(s.z=jc(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,i_(s)}function i_(n){let e,t,i,s,o,r,a,c,l=1;do{for(t=n,n=null,o=null,r=0;t;){for(r++,i=t,a=0,e=0;e<l&&(a++,i=i.nextZ,!!i);e++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,a--):(s=i,i=i.nextZ,c--),o?o.nextZ=s:n=s,s.prevZ=o,o=s;t=i}o.nextZ=null,l*=2}while(r>1);return n}function jc(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function s_(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Zs(n,e,t,i,s,o,r,a){return(s-r)*(e-a)>=(n-r)*(o-a)&&(n-r)*(i-a)>=(t-r)*(e-a)&&(t-r)*(o-a)>=(s-r)*(i-a)}function r_(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!o_(n,e)&&(Yr(n,e)&&Yr(e,n)&&a_(n,e)&&(Bt(n.prev,n,e.prev)||Bt(n,e.prev,e))||Da(n,e)&&Bt(n.prev,n,n.next)>0&&Bt(e.prev,e,e.next)>0)}function Bt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Da(n,e){return n.x===e.x&&n.y===e.y}function du(n,e,t,i){let s=Go(Bt(n,e,t)),o=Go(Bt(n,e,i)),r=Go(Bt(t,i,n)),a=Go(Bt(t,i,e));return!!(s!==o&&r!==a||s===0&&Fo(n,t,e)||o===0&&Fo(n,i,e)||r===0&&Fo(t,n,i)||a===0&&Fo(t,e,i))}function Fo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Go(n){return n>0?1:n<0?-1:0}function o_(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&du(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Yr(n,e){return Bt(n.prev,n,n.next)<0?Bt(n,e,n.next)>=0&&Bt(n,n.prev,e)>=0:Bt(n,e,n.prev)<0||Bt(n,n.next,e)<0}function a_(n,e){let t=n,i=!1,s=(n.x+e.x)/2,o=(n.y+e.y)/2;do t.y>o!=t.next.y>o&&t.next.y!==t.y&&s<(t.next.x-t.x)*(o-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function pu(n,e){let t=new eh(n.i,n.x,n.y),i=new eh(e.i,e.x,e.y),s=n.next,o=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,o.next=i,i.prev=o,i}function U0(n,e,t,i){let s=new eh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function qr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function eh(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function l_(n,e,t,i){let s=0;for(let o=e,r=t-i;o<t;o+=i)s+=(n[r]-n[o])*(n[o+1]+n[r+1]),r=o;return s}function H0(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function O0(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}function h_(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let o=n[i];t.shapes.push(o.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function f_(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}function Vo(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function u_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function F0(){return performance.now()}var dh,vs,bs,Yd,If,qd,G0,ph,Ei,Yi,_n,pt,ci,hi,hn,Lf,Df,Zd,fs,$d,Kd,Jd,Qd,jd,ep,tp,np,Wl,Xl,ip,sp,rp,op,ap,lp,cp,hp,fp,Yl,ql,Zl,Qs,$l,Kl,Jl,Ql,V0,up,dp,Wi,mh,gh,yh,Qr,pp,_h,xh,W0,js,er,jl,ec,Ca,qi,li,tc,Vn,mp,fo,Dn,ll,Mi,wi,X0,Y0,Hr,vh,ds,Si,On,bh,Eh,tr,q0,Z0,$0,jn,K0,J0,$s,nr,Q0,Mh,j0,Sh,Th,Wo,Xo,Yo,qo,nc,ic,sc,rc,oc,ac,lc,cc,hc,fc,uc,dc,pc,mc,gc,yc,_c,xc,vc,bc,Ec,Zo,Mc,Sc,eu,Tc,wc,Rc,Ko,Ac,cl,Nf,Uf,Hf,gp,yp,tu,_p,Gi,tn,Ki,wh,Pa,Jo,Ct,Qo,jo,Cs,Of,xp,vp,bp,nu,Ep,Mp,Sp,Tp,Cc,Bf,Ti,ea,Ri,mn,zf,Ir,Or,Ia,ue,rt,hl,kf,Ff,Gf,vr,Yp,dt,Ps,Pc,qp,na,Zp,Nn,wt,Ic,fn,ia,Lc,nn,T,dl,Vf,ui,yi,Zn,uo,Is,Ls,Ds,Hi,Oi,ss,br,po,mo,rs,$p,Er,ml,ps,_i,gl,go,Bi,yl,yo,_l,ms,lt,Ns,$n,Kp,Jp,zi,_o,In,Wf,Xf,wn,sa,Qp,Yf,Us,xi,xo,Mr,jp,em,qf,Zf,$f,Kf,tm,Hs,xl,sn,Kn,vi,vl,bi,Os,Bs,Jf,bl,El,Ml,Sl,Tl,wl,Vi,su,ki,vo,He,gn,nm,ei,Rt,Zt,bo,cn,ra,oa,et,im,Gn,Al,zs,Ln,Sr,en,Pt,Qf,os,Eo,jf,Mo,So,To,Cl,wo,e0,Ro,k,Ce,Ji,om,am,zt,aa,Fi,t0,n0,yn,ks,Fs,Dc,la,Nc,Pl,lm,cm,Jn,as,Co,Br,St,fm,um,dm,pm,mm,gm,ym,_m,xm,vm,bm,Em,Mm,Sm,Tm,wm,Rm,Am,Cm,Pm,Im,Lm,Dm,Nm,Um,Hm,Om,Bm,zm,km,Fm,Gm,Vm,Wm,Xm,Ym,qm,Zm,$m,Km,Jm,Qm,jm,eg,tg,ng,ig,sg,rg,og,ag,lg,cg,hg,fg,ug,dg,pg,mg,gg,yg,_g,xg,vg,bg,Eg,Mg,Sg,Tg,wg,Rg,Ag,Cg,Pg,Ig,Lg,Dg,Ng,Ug,Hg,Og,Bg,zg,kg,Fg,Gg,Vg,Wg,Xg,Yg,qg,Zg,$g,Kg,Jg,Qg,jg,e1,t1,n1,i1,s1,r1,o1,a1,l1,c1,h1,f1,u1,d1,p1,m1,g1,y1,_1,x1,v1,b1,E1,M1,S1,T1,w1,R1,A1,C1,P1,I1,L1,D1,N1,U1,H1,O1,B1,z1,k1,F1,G1,V1,st,Ue,ai,Po,ls,W1,sr,qs,i0,us,Il,s0,Ll,Dl,Nl,Ul,hs,Gs,r0,rr,ca,au,c0,lu,cu,hu,h0,f0,u0,d0,p0,Uc,Hc,Oc,Hl,Js,q2,Z2,Lo,iy,sy,oy,py,zc,kc,by,Fc,Gc,Ty,wy,Ay,Vc,ot,Dy,Dr,Ny,Uy,Wc,Xc,cs,Hy,ha,or,fa,En,zr,kr,Vs,Tr,Ws,Xs,Ys,wr,fu,Do,Rr,No,w0,Ol,R0,ua,Fr,da,pa,A0,Ar,Ho,Bl,C0,Yc,P0,I0,ma,Gr,L0,qc,Bo,zo,ga,Ai,Wn,Vr,Zc,ko,zl,kl,Fl,xn,ya,$c,_a,Kc,xa,va,ba,Ea,Jc,Wr,Qc,Un,ar,Ve,Ci,Zi,Yy,Xi,Zr,c_,Ma,ht,mt,Hn,Sa,Ta,gt,ti,lr,th,nh,ih,ni,ys,sh,rh,oh,wa,_s,ah,lh,d_,ch,$r,Kr,Gl,B0,z0,Ra,k0,Cr,Vl,hh,$i,fh,xs,cr,Ph,p_,Ih,m_,g_,y_,__,x_,v_,b_,uh,Ut,qx,Jr,Aa,Xt=Ot(()=>{dh="169",vs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},bs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Yd=0,If=1,qd=2,G0=1,ph=2,Ei=3,Yi=0,_n=1,pt=2,ci=0,hi=1,hn=2,Lf=3,Df=4,Zd=5,fs=100,$d=101,Kd=102,Jd=103,Qd=104,jd=200,ep=201,tp=202,np=203,Wl=204,Xl=205,ip=206,sp=207,rp=208,op=209,ap=210,lp=211,cp=212,hp=213,fp=214,Yl=0,ql=1,Zl=2,Qs=3,$l=4,Kl=5,Jl=6,Ql=7,V0=0,up=1,dp=2,Wi=0,mh=1,gh=2,yh=3,Qr=4,pp=5,_h=6,xh=7,W0=300,js=301,er=302,jl=303,ec=304,Ca=306,qi=1e3,li=1001,tc=1002,Vn=1003,mp=1004,fo=1005,Dn=1006,ll=1007,Mi=1008,wi=1009,X0=1010,Y0=1011,Hr=1012,vh=1013,ds=1014,Si=1015,On=1016,bh=1017,Eh=1018,tr=1020,q0=35902,Z0=1021,$0=1022,jn=1023,K0=1024,J0=1025,$s=1026,nr=1027,Q0=1028,Mh=1029,j0=1030,Sh=1031,Th=1033,Wo=33776,Xo=33777,Yo=33778,qo=33779,nc=35840,ic=35841,sc=35842,rc=35843,oc=36196,ac=37492,lc=37496,cc=37808,hc=37809,fc=37810,uc=37811,dc=37812,pc=37813,mc=37814,gc=37815,yc=37816,_c=37817,xc=37818,vc=37819,bc=37820,Ec=37821,Zo=36492,Mc=36494,Sc=36495,eu=36283,Tc=36284,wc=36285,Rc=36286,Ko=2300,Ac=2301,cl=2302,Nf=2400,Uf=2401,Hf=2402,gp=3200,yp=3201,tu=0,_p=1,Gi="",tn="srgb",Ki="srgb-linear",wh="display-p3",Pa="display-p3-linear",Jo="linear",Ct="srgb",Qo="rec709",jo="p3",Cs=7680,Of=519,xp=512,vp=513,bp=514,nu=515,Ep=516,Mp=517,Sp=518,Tp=519,Cc=35044,Bf="300 es",Ti=2e3,ea=2001,Ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,e);e.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zf=1234567,Ir=Math.PI/180,Or=180/Math.PI;Ia={DEG2RAD:Ir,RAD2DEG:Or,generateUUID:fi,clamp:$t,euclideanModulo:Rh,mapLinear:wp,inverseLerp:Rp,lerp:Lr,damp:Ap,pingpong:Cp,smoothstep:Pp,smootherstep:Ip,randInt:Lp,randFloat:Dp,randFloatSpread:Np,seededRandom:Up,degToRad:Hp,radToDeg:Op,isPowerOfTwo:Bp,ceilPowerOfTwo:zp,floorPowerOfTwo:kp,setQuaternionFromProperEuler:Fp,normalize:Mt,denormalize:Qn},ue=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos($t(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),o=this.x-e.x,r=this.y-e.y;return this.x=o*i-r*s+e.x,this.y=o*s+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rt=class n{constructor(e,t,i,s,o,r,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,o,r,a,c,l)}set(e,t,i,s,o,r,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=o,h[5]=c,h[6]=i,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,o=this.elements,r=i[0],a=i[3],c=i[6],l=i[1],h=i[4],f=i[7],u=i[2],d=i[5],p=i[8],y=s[0],m=s[3],g=s[6],E=s[1],_=s[4],b=s[7],P=s[2],S=s[5],A=s[8];return o[0]=r*y+a*E+c*P,o[3]=r*m+a*_+c*S,o[6]=r*g+a*b+c*A,o[1]=l*y+h*E+f*P,o[4]=l*m+h*_+f*S,o[7]=l*g+h*b+f*A,o[2]=u*y+d*E+p*P,o[5]=u*m+d*_+p*S,o[8]=u*g+d*b+p*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],r=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*r*h-t*a*l-i*o*h+i*a*c+s*o*l-s*r*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],r=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=h*r-a*l,u=a*c-h*o,d=l*o-r*c,p=t*f+i*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=f*y,e[1]=(s*l-h*i)*y,e[2]=(a*i-s*r)*y,e[3]=u*y,e[4]=(h*t-s*c)*y,e[5]=(s*o-a*t)*y,e[6]=d*y,e[7]=(i*c-l*t)*y,e[8]=(r*t-i*o)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,o,r,a){let c=Math.cos(o),l=Math.sin(o);return this.set(i*c,i*l,-i*(c*r+l*a)+r+e,-s*l,s*c,-s*(-l*r+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(hl.makeScale(e,t)),this}rotate(e){return this.premultiply(hl.makeRotation(-e)),this}translate(e,t){return this.premultiply(hl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hl=new rt;kf={};Ff=new rt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Gf=new rt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),vr={[Ki]:{transfer:Jo,primaries:Qo,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[tn]:{transfer:Ct,primaries:Qo,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Pa]:{transfer:Jo,primaries:jo,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(Gf),fromReference:n=>n.applyMatrix3(Ff)},[wh]:{transfer:Ct,primaries:jo,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(Gf),fromReference:n=>n.applyMatrix3(Ff).convertLinearToSRGB()}},Yp=new Set([Ki,Pa]),dt={enabled:!0,_workingColorSpace:Ki,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Yp.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=vr[e].toReference,s=vr[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return vr[n].primaries},getTransfer:function(n){return n===Gi?Jo:vr[n].transfer},getLuminanceCoefficients:function(n,e=this._workingColorSpace){return n.fromArray(vr[e].luminanceCoefficients)}};Pc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ps===void 0&&(Ps=ta("canvas")),Ps.width=e.width,Ps.height=e.height;let i=Ps.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Ps}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ta("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Ks(o[r]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ks(t[i]/255)*255):t[i]=Ks(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},qp=0,na=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=fi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(ul(s[r].image)):o.push(ul(s[r]))}else o=ul(s);i.url=o}return t||(e.images[this.uuid]=i),i}};Zp=0,Nn=class n extends Ri{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=li,s=li,o=Dn,r=Mi,a=jn,c=wi,l=n.DEFAULT_ANISOTROPY,h=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=fi(),this.name="",this.source=new na(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==W0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qi:e.x=e.x-Math.floor(e.x);break;case li:e.x=e.x<0?0:1;break;case tc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qi:e.y=e.y-Math.floor(e.y);break;case li:e.y=e.y<0?0:1;break;case tc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=W0;Nn.DEFAULT_ANISOTROPY=1;wt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,o=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*t+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*t+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*t+r[7]*i+r[11]*s+r[15]*o,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,o,c=e.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],p=c[9],y=c[2],m=c[6],g=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,b=(d+1)/2,P=(g+1)/2,S=(h+u)/4,A=(f+y)/4,R=(p+m)/4;return _>b&&_>P?_<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(_),s=S/i,o=A/i):b>P?b<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(b),i=S/s,o=R/s):P<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(P),i=A/o,s=R/o),this.set(i,s,o,t),this}let E=Math.sqrt((m-p)*(m-p)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(E)<.001&&(E=1),this.x=(m-p)/E,this.y=(f-y)/E,this.z=(u-h)/E,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ic=class extends Ri{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let o=new Nn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);o.flipY=!1,o.generateMipmaps=i.generateMipmaps,o.internalFormat=i.internalFormat,this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new na(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends Ic{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ia=class extends Nn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Lc=class extends Nn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},nn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,o,r,a){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3],u=o[r+0],d=o[r+1],p=o[r+2],y=o[r+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=u,e[t+1]=d,e[t+2]=p,e[t+3]=y;return}if(f!==y||c!==u||l!==d||h!==p){let m=1-a,g=c*u+l*d+h*p+f*y,E=g>=0?1:-1,_=1-g*g;if(_>Number.EPSILON){let P=Math.sqrt(_),S=Math.atan2(P,g*E);m=Math.sin(m*S)/P,a=Math.sin(a*S)/P}let b=a*E;if(c=c*m+u*b,l=l*m+d*b,h=h*m+p*b,f=f*m+y*b,m===1-a){let P=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=P,l*=P,h*=P,f*=P}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,o,r){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=o[r],u=o[r+1],d=o[r+2],p=o[r+3];return e[t]=a*p+h*f+c*d-l*u,e[t+1]=c*p+h*u+l*f-a*d,e[t+2]=l*p+h*d+a*u-c*f,e[t+3]=h*p-a*f-c*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,o=e._z,r=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),f=a(o/2),u=c(i/2),d=c(s/2),p=c(o/2);switch(r){case"XYZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"YZX":this._x=u*h*f+l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f-u*d*p;break;case"XZY":this._x=u*h*f-l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],o=t[8],r=t[1],a=t[5],c=t[9],l=t[2],h=t[6],f=t[10],u=i+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(o-l)*d,this._z=(r-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+r)/d,this._z=(o+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(o-l)/d,this._x=(s+r)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(r-s)/d,this._x=(o+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($t(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,o=e._z,r=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+r*a+s*l-o*c,this._y=s*h+r*c+o*a-i*l,this._z=o*h+r*l+i*c-s*a,this._w=r*h-i*a-s*c-o*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,o=this._z,r=this._w,a=r*e._w+i*e._x+s*e._y+o*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=r,this._x=i,this._y=s,this._z=o,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*r+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*o+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=r*f+this._w*u,this._x=i*f+this._x*u,this._y=s*f+this._y*u,this._z=o*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},T=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*s,this.y=o[1]*t+o[4]*i+o[7]*s,this.z=o[2]*t+o[5]*i+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,o=e.elements,r=1/(o[3]*t+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*t+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*t+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,o=e.x,r=e.y,a=e.z,c=e.w,l=2*(r*s-a*i),h=2*(a*t-o*s),f=2*(o*i-r*t);return this.x=t+c*l+r*f-a*h,this.y=i+c*h+a*l-o*f,this.z=s+c*f+o*h-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s,this.y=o[1]*t+o[5]*i+o[9]*s,this.z=o[2]*t+o[6]*i+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,o=e.z,r=t.x,a=t.y,c=t.z;return this.x=s*c-o*a,this.y=o*r-i*c,this.z=i*a-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return dl.copy(this).projectOnVector(e),this.sub(dl)}reflect(e){return this.sub(dl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos($t(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dl=new T,Vf=new nn,ui=class{constructor(e=new T(1/0,1/0,1/0),t=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,Zn):Zn.fromBufferAttribute(o,r),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),uo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),uo.copy(i.boundingBox)),uo.applyMatrix4(e.matrixWorld),this.union(uo)}let s=e.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(br),po.subVectors(this.max,br),Is.subVectors(e.a,br),Ls.subVectors(e.b,br),Ds.subVectors(e.c,br),Hi.subVectors(Ls,Is),Oi.subVectors(Ds,Ls),ss.subVectors(Is,Ds);let t=[0,-Hi.z,Hi.y,0,-Oi.z,Oi.y,0,-ss.z,ss.y,Hi.z,0,-Hi.x,Oi.z,0,-Oi.x,ss.z,0,-ss.x,-Hi.y,Hi.x,0,-Oi.y,Oi.x,0,-ss.y,ss.x,0];return!pl(t,Is,Ls,Ds,po)||(t=[1,0,0,0,1,0,0,0,1],!pl(t,Is,Ls,Ds,po))?!1:(mo.crossVectors(Hi,Oi),t=[mo.x,mo.y,mo.z],pl(t,Is,Ls,Ds,po))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},yi=[new T,new T,new T,new T,new T,new T,new T,new T],Zn=new T,uo=new ui,Is=new T,Ls=new T,Ds=new T,Hi=new T,Oi=new T,ss=new T,br=new T,po=new T,mo=new T,rs=new T;$p=new ui,Er=new T,ml=new T,ps=class{constructor(e=new T,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):$p.setFromPoints(e).getCenter(i);let s=0;for(let o=0,r=e.length;o<r;o++)s=Math.max(s,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Er.subVectors(e,this.center);let t=Er.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Er,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ml.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Er.copy(e.center).add(ml)),this.expandByPoint(Er.copy(e.center).sub(ml))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},_i=new T,gl=new T,go=new T,Bi=new T,yl=new T,yo=new T,_l=new T,ms=class{constructor(e=new T,t=new T(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_i.copy(this.origin).addScaledVector(this.direction,t),_i.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){gl.copy(e).add(t).multiplyScalar(.5),go.copy(t).sub(e).normalize(),Bi.copy(this.origin).sub(gl);let o=e.distanceTo(t)*.5,r=-this.direction.dot(go),a=Bi.dot(this.direction),c=-Bi.dot(go),l=Bi.lengthSq(),h=Math.abs(1-r*r),f,u,d,p;if(h>0)if(f=r*c-a,u=r*a-c,p=o*h,f>=0)if(u>=-p)if(u<=p){let y=1/h;f*=y,u*=y,d=f*(f+r*u+2*a)+u*(r*f+u+2*c)+l}else u=o,f=Math.max(0,-(r*u+a)),d=-f*f+u*(u+2*c)+l;else u=-o,f=Math.max(0,-(r*u+a)),d=-f*f+u*(u+2*c)+l;else u<=-p?(f=Math.max(0,-(-r*o+a)),u=f>0?-o:Math.min(Math.max(-o,-c),o),d=-f*f+u*(u+2*c)+l):u<=p?(f=0,u=Math.min(Math.max(-o,-c),o),d=u*(u+2*c)+l):(f=Math.max(0,-(r*o+a)),u=f>0?o:Math.min(Math.max(-o,-c),o),d=-f*f+u*(u+2*c)+l);else u=r>0?-o:o,f=Math.max(0,-(r*u+a)),d=-f*f+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(gl).addScaledVector(go,u),d}intersectSphere(e,t){_i.subVectors(e.center,this.origin);let i=_i.dot(this.direction),s=_i.dot(_i)-i*i,o=e.radius*e.radius;if(s>o)return null;let r=Math.sqrt(o-s),a=i-r,c=i+r;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,o,r,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(o=(e.min.y-u.y)*h,r=(e.max.y-u.y)*h):(o=(e.max.y-u.y)*h,r=(e.min.y-u.y)*h),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),f>=0?(a=(e.min.z-u.z)*f,c=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,c=(e.min.z-u.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,_i)!==null}intersectTriangle(e,t,i,s,o){yl.subVectors(t,e),yo.subVectors(i,e),_l.crossVectors(yl,yo);let r=this.direction.dot(_l),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Bi.subVectors(this.origin,e);let c=a*this.direction.dot(yo.crossVectors(Bi,yo));if(c<0)return null;let l=a*this.direction.dot(yl.cross(Bi));if(l<0||c+l>r)return null;let h=-a*Bi.dot(_l);return h<0?null:this.at(h/r,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},lt=class n{constructor(e,t,i,s,o,r,a,c,l,h,f,u,d,p,y,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,o,r,a,c,l,h,f,u,d,p,y,m)}set(e,t,i,s,o,r,a,c,l,h,f,u,d,p,y,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=o,g[5]=r,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Ns.setFromMatrixColumn(e,0).length(),o=1/Ns.setFromMatrixColumn(e,1).length(),r=1/Ns.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,o=e.z,r=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(o),f=Math.sin(o);if(e.order==="XYZ"){let u=r*h,d=r*f,p=a*h,y=a*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=d+p*l,t[5]=u-y*l,t[9]=-a*c,t[2]=y-u*l,t[6]=p+d*l,t[10]=r*c}else if(e.order==="YXZ"){let u=c*h,d=c*f,p=l*h,y=l*f;t[0]=u+y*a,t[4]=p*a-d,t[8]=r*l,t[1]=r*f,t[5]=r*h,t[9]=-a,t[2]=d*a-p,t[6]=y+u*a,t[10]=r*c}else if(e.order==="ZXY"){let u=c*h,d=c*f,p=l*h,y=l*f;t[0]=u-y*a,t[4]=-r*f,t[8]=p+d*a,t[1]=d+p*a,t[5]=r*h,t[9]=y-u*a,t[2]=-r*l,t[6]=a,t[10]=r*c}else if(e.order==="ZYX"){let u=r*h,d=r*f,p=a*h,y=a*f;t[0]=c*h,t[4]=p*l-d,t[8]=u*l+y,t[1]=c*f,t[5]=y*l+u,t[9]=d*l-p,t[2]=-l,t[6]=a*c,t[10]=r*c}else if(e.order==="YZX"){let u=r*c,d=r*l,p=a*c,y=a*l;t[0]=c*h,t[4]=y-u*f,t[8]=p*f+d,t[1]=f,t[5]=r*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*f+p,t[10]=u-y*f}else if(e.order==="XZY"){let u=r*c,d=r*l,p=a*c,y=a*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=u*f+y,t[5]=r*h,t[9]=d*f-p,t[2]=p*f-d,t[6]=a*h,t[10]=y*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kp,e,Jp)}lookAt(e,t,i){let s=this.elements;return In.subVectors(e,t),In.lengthSq()===0&&(In.z=1),In.normalize(),zi.crossVectors(i,In),zi.lengthSq()===0&&(Math.abs(i.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),zi.crossVectors(i,In)),zi.normalize(),_o.crossVectors(In,zi),s[0]=zi.x,s[4]=_o.x,s[8]=In.x,s[1]=zi.y,s[5]=_o.y,s[9]=In.y,s[2]=zi.z,s[6]=_o.z,s[10]=In.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,o=this.elements,r=i[0],a=i[4],c=i[8],l=i[12],h=i[1],f=i[5],u=i[9],d=i[13],p=i[2],y=i[6],m=i[10],g=i[14],E=i[3],_=i[7],b=i[11],P=i[15],S=s[0],A=s[4],R=s[8],B=s[12],v=s[1],M=s[5],O=s[9],U=s[13],z=s[2],C=s[6],D=s[10],N=s[14],H=s[3],K=s[7],G=s[11],pe=s[15];return o[0]=r*S+a*v+c*z+l*H,o[4]=r*A+a*M+c*C+l*K,o[8]=r*R+a*O+c*D+l*G,o[12]=r*B+a*U+c*N+l*pe,o[1]=h*S+f*v+u*z+d*H,o[5]=h*A+f*M+u*C+d*K,o[9]=h*R+f*O+u*D+d*G,o[13]=h*B+f*U+u*N+d*pe,o[2]=p*S+y*v+m*z+g*H,o[6]=p*A+y*M+m*C+g*K,o[10]=p*R+y*O+m*D+g*G,o[14]=p*B+y*U+m*N+g*pe,o[3]=E*S+_*v+b*z+P*H,o[7]=E*A+_*M+b*C+P*K,o[11]=E*R+_*O+b*D+P*G,o[15]=E*B+_*U+b*N+P*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],o=e[12],r=e[1],a=e[5],c=e[9],l=e[13],h=e[2],f=e[6],u=e[10],d=e[14],p=e[3],y=e[7],m=e[11],g=e[15];return p*(+o*c*f-s*l*f-o*a*u+i*l*u+s*a*d-i*c*d)+y*(+t*c*d-t*l*u+o*r*u-s*r*d+s*l*h-o*c*h)+m*(+t*l*f-t*a*d-o*r*f+i*r*d+o*a*h-i*l*h)+g*(-s*a*h-t*c*f+t*a*u+s*r*f-i*r*u+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],r=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=e[9],u=e[10],d=e[11],p=e[12],y=e[13],m=e[14],g=e[15],E=f*m*l-y*u*l+y*c*d-a*m*d-f*c*g+a*u*g,_=p*u*l-h*m*l-p*c*d+r*m*d+h*c*g-r*u*g,b=h*y*l-p*f*l+p*a*d-r*y*d-h*a*g+r*f*g,P=p*f*c-h*y*c-p*a*u+r*y*u+h*a*m-r*f*m,S=t*E+i*_+s*b+o*P;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/S;return e[0]=E*A,e[1]=(y*u*o-f*m*o-y*s*d+i*m*d+f*s*g-i*u*g)*A,e[2]=(a*m*o-y*c*o+y*s*l-i*m*l-a*s*g+i*c*g)*A,e[3]=(f*c*o-a*u*o-f*s*l+i*u*l+a*s*d-i*c*d)*A,e[4]=_*A,e[5]=(h*m*o-p*u*o+p*s*d-t*m*d-h*s*g+t*u*g)*A,e[6]=(p*c*o-r*m*o-p*s*l+t*m*l+r*s*g-t*c*g)*A,e[7]=(r*u*o-h*c*o+h*s*l-t*u*l-r*s*d+t*c*d)*A,e[8]=b*A,e[9]=(p*f*o-h*y*o-p*i*d+t*y*d+h*i*g-t*f*g)*A,e[10]=(r*y*o-p*a*o+p*i*l-t*y*l-r*i*g+t*a*g)*A,e[11]=(h*a*o-r*f*o-h*i*l+t*f*l+r*i*d-t*a*d)*A,e[12]=P*A,e[13]=(h*y*s-p*f*s+p*i*u-t*y*u-h*i*m+t*f*m)*A,e[14]=(p*a*s-r*y*s-p*i*c+t*y*c+r*i*m-t*a*m)*A,e[15]=(r*f*s-h*a*s+h*i*c-t*f*c-r*i*u+t*a*u)*A,this}scale(e){let t=this.elements,i=e.x,s=e.y,o=e.z;return t[0]*=i,t[4]*=s,t[8]*=o,t[1]*=i,t[5]*=s,t[9]*=o,t[2]*=i,t[6]*=s,t[10]*=o,t[3]*=i,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),o=1-i,r=e.x,a=e.y,c=e.z,l=o*r,h=o*a;return this.set(l*r+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*r,0,l*c-s*a,h*c+s*r,o*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,o,r){return this.set(1,i,o,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,o=t._x,r=t._y,a=t._z,c=t._w,l=o+o,h=r+r,f=a+a,u=o*l,d=o*h,p=o*f,y=r*h,m=r*f,g=a*f,E=c*l,_=c*h,b=c*f,P=i.x,S=i.y,A=i.z;return s[0]=(1-(y+g))*P,s[1]=(d+b)*P,s[2]=(p-_)*P,s[3]=0,s[4]=(d-b)*S,s[5]=(1-(u+g))*S,s[6]=(m+E)*S,s[7]=0,s[8]=(p+_)*A,s[9]=(m-E)*A,s[10]=(1-(u+y))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,o=Ns.set(s[0],s[1],s[2]).length(),r=Ns.set(s[4],s[5],s[6]).length(),a=Ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),e.x=s[12],e.y=s[13],e.z=s[14],$n.copy(this);let l=1/o,h=1/r,f=1/a;return $n.elements[0]*=l,$n.elements[1]*=l,$n.elements[2]*=l,$n.elements[4]*=h,$n.elements[5]*=h,$n.elements[6]*=h,$n.elements[8]*=f,$n.elements[9]*=f,$n.elements[10]*=f,t.setFromRotationMatrix($n),i.x=o,i.y=r,i.z=a,this}makePerspective(e,t,i,s,o,r,a=Ti){let c=this.elements,l=2*o/(t-e),h=2*o/(i-s),f=(t+e)/(t-e),u=(i+s)/(i-s),d,p;if(a===Ti)d=-(r+o)/(r-o),p=-2*r*o/(r-o);else if(a===ea)d=-r/(r-o),p=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,o,r,a=Ti){let c=this.elements,l=1/(t-e),h=1/(i-s),f=1/(r-o),u=(t+e)*l,d=(i+s)*h,p,y;if(a===Ti)p=(r+o)*f,y=-2*f;else if(a===ea)p=o*f,y=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=y,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ns=new T,$n=new lt,Kp=new T(0,0,0),Jp=new T(1,1,1),zi=new T,_o=new T,In=new T,Wf=new lt,Xf=new nn,wn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin($t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,o),this._z=0);break;case"ZXY":this._x=Math.asin($t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-$t(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin($t(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,o)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-$t(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Wf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xf.setFromEuler(this),this.setFromQuaternion(Xf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";sa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Qp=0,Yf=new T,Us=new nn,xi=new lt,xo=new T,Mr=new T,jp=new T,em=new nn,qf=new T(1,0,0),Zf=new T(0,1,0),$f=new T(0,0,1),Kf={type:"added"},tm={type:"removed"},Hs={type:"childadded",child:null},xl={type:"childremoved",child:null},sn=class n extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new T,t=new wn,i=new nn,s=new T(1,1,1);function o(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new rt}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.multiply(Us),this}rotateOnWorldAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.premultiply(Us),this}rotateX(e){return this.rotateOnAxis(qf,e)}rotateY(e){return this.rotateOnAxis(Zf,e)}rotateZ(e){return this.rotateOnAxis($f,e)}translateOnAxis(e,t){return Yf.copy(e).applyQuaternion(this.quaternion),this.position.add(Yf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qf,e)}translateY(e){return this.translateOnAxis(Zf,e)}translateZ(e){return this.translateOnAxis($f,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?xo.copy(e):xo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(Mr,xo,this.up):xi.lookAt(xo,Mr,this.up),this.quaternion.setFromRotationMatrix(xi),s&&(xi.extractRotation(s.matrixWorld),Us.setFromRotationMatrix(xi),this.quaternion.premultiply(Us.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kf),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(tm),xl.child=e,this.dispatchEvent(xl),xl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kf),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,e,jp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,em,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];o(e.shapes,f)}else o(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(e.materials,this.material[c]));s.material=a}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(o(e.animations,c))}}if(t){let a=r(e.geometries),c=r(e.materials),l=r(e.textures),h=r(e.images),f=r(e.shapes),u=r(e.skeletons),d=r(e.animations),p=r(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function r(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};sn.DEFAULT_UP=new T(0,1,0);sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Kn=new T,vi=new T,vl=new T,bi=new T,Os=new T,Bs=new T,Jf=new T,bl=new T,El=new T,Ml=new T,Sl=new wt,Tl=new wt,wl=new wt,Vi=class n{constructor(e=new T,t=new T,i=new T){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Kn.subVectors(e,t),s.cross(Kn);let o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,i,s,o){Kn.subVectors(s,t),vi.subVectors(i,t),vl.subVectors(e,t);let r=Kn.dot(Kn),a=Kn.dot(vi),c=Kn.dot(vl),l=vi.dot(vi),h=vi.dot(vl),f=r*l-a*a;if(f===0)return o.set(0,0,0),null;let u=1/f,d=(l*c-a*h)*u,p=(r*h-a*c)*u;return o.set(1-d-p,p,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(e,t,i,s,o,r,a,c){return this.getBarycoord(e,t,i,s,bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,bi.x),c.addScaledVector(r,bi.y),c.addScaledVector(a,bi.z),c)}static getInterpolatedAttribute(e,t,i,s,o,r){return Sl.setScalar(0),Tl.setScalar(0),wl.setScalar(0),Sl.fromBufferAttribute(e,t),Tl.fromBufferAttribute(e,i),wl.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(Sl,o.x),r.addScaledVector(Tl,o.y),r.addScaledVector(wl,o.z),r}static isFrontFacing(e,t,i,s){return Kn.subVectors(i,t),vi.subVectors(e,t),Kn.cross(vi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Kn.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,o){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,o)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,o=this.c,r,a;Os.subVectors(s,i),Bs.subVectors(o,i),bl.subVectors(e,i);let c=Os.dot(bl),l=Bs.dot(bl);if(c<=0&&l<=0)return t.copy(i);El.subVectors(e,s);let h=Os.dot(El),f=Bs.dot(El);if(h>=0&&f<=h)return t.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return r=c/(c-h),t.copy(i).addScaledVector(Os,r);Ml.subVectors(e,o);let d=Os.dot(Ml),p=Bs.dot(Ml);if(p>=0&&d<=p)return t.copy(o);let y=d*l-c*p;if(y<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(i).addScaledVector(Bs,a);let m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return Jf.subVectors(o,s),a=(f-h)/(f-h+(d-p)),t.copy(s).addScaledVector(Jf,a);let g=1/(m+y+u);return r=y*g,a=u*g,t.copy(i).addScaledVector(Os,r).addScaledVector(Bs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},su={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},vo={h:0,s:0,l:0};He=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,dt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=dt.workingColorSpace){if(e=Rh(e,1),t=$t(t,0,1),i=$t(i,0,1),t===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+t):i+t-i*t,r=2*i-o;this.r=Rl(r,o,e+1/3),this.g=Rl(r,o,e),this.b=Rl(r,o,e-1/3)}return dt.toWorkingColorSpace(this,s),this}setStyle(e,t=tn){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tn){let i=su[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ks(e.r),this.g=Ks(e.g),this.b=Ks(e.b),this}copyLinearToSRGB(e){return this.r=fl(e.r),this.g=fl(e.g),this.b=fl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tn){return dt.fromWorkingColorSpace(gn.copy(this),e),Math.round($t(gn.r*255,0,255))*65536+Math.round($t(gn.g*255,0,255))*256+Math.round($t(gn.b*255,0,255))}getHexString(e=tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.fromWorkingColorSpace(gn.copy(this),t);let i=gn.r,s=gn.g,o=gn.b,r=Math.max(i,s,o),a=Math.min(i,s,o),c,l,h=(a+r)/2;if(a===r)c=0,l=0;else{let f=r-a;switch(l=h<=.5?f/(r+a):f/(2-r-a),r){case i:c=(s-o)/f+(s<o?6:0);break;case s:c=(o-i)/f+2;break;case o:c=(i-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.fromWorkingColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=tn){dt.fromWorkingColorSpace(gn.copy(this),e);let t=gn.r,i=gn.g,s=gn.b;return e!==tn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ki),this.setHSL(ki.h+e,ki.s+t,ki.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ki),e.getHSL(vo);let i=Lr(ki.h,vo.h,t),s=Lr(ki.s,vo.s,t),o=Lr(ki.l,vo.l,t);return this.setHSL(i,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*s,this.g=o[1]*t+o[4]*i+o[7]*s,this.b=o[2]*t+o[5]*i+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new He;He.NAMES=su;nm=0,ei=class extends Ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=fi(),this.name="",this.type="Material",this.blending=hi,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wl,this.blendDst=Xl,this.blendEquation=fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Of,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cs,this.stencilZFail=Cs,this.stencilZPass=Cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==hi&&(i.blending=this.blending),this.side!==Yi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Wl&&(i.blendSrc=this.blendSrc),this.blendDst!==Xl&&(i.blendDst=this.blendDst),this.blendEquation!==fs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Qs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Of&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Cs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Cs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){let r=[];for(let a in o){let c=o[a];delete c.metadata,r.push(c)}return r}if(t){let o=s(e.textures),r=s(e.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=t[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Rt=class extends ei{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=V0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Zt=new T,bo=new ue,cn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Cc,this.updateRanges=[],this.gpuType=Si,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)bo.fromBufferAttribute(this,t),bo.applyMatrix3(e),this.setXY(t,bo.x,bo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Qn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Mt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),i=Mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),i=Mt(i,this.array),s=Mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,o){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),i=Mt(i,this.array),s=Mt(s,this.array),o=Mt(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Cc&&(e.usage=this.usage),e}},ra=class extends cn{constructor(e,t,i){super(new Uint16Array(e),t,i)}},oa=class extends cn{constructor(e,t,i){super(new Uint32Array(e),t,i)}},et=class extends cn{constructor(e,t,i){super(new Float32Array(e),t,i)}},im=0,Gn=new lt,Al=new sn,zs=new T,Ln=new ui,Sr=new ui,en=new T,Pt=class n extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=fi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(iu(e)?oa:ra)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new rt().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Gn.makeRotationFromQuaternion(e),this.applyMatrix4(Gn),this}rotateX(e){return Gn.makeRotationX(e),this.applyMatrix4(Gn),this}rotateY(e){return Gn.makeRotationY(e),this.applyMatrix4(Gn),this}rotateZ(e){return Gn.makeRotationZ(e),this.applyMatrix4(Gn),this}translate(e,t,i){return Gn.makeTranslation(e,t,i),this.applyMatrix4(Gn),this}scale(e,t,i){return Gn.makeScale(e,t,i),this.applyMatrix4(Gn),this}lookAt(e){return Al.lookAt(e),Al.updateMatrix(),this.applyMatrix4(Al.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(e){let t=[];for(let i=0,s=e.length;i<s;i++){let o=e[i];t.push(o.x,o.y,o.z||0)}return this.setAttribute("position",new et(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let o=t[i];Ln.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ps);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(e){let i=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let o=0,r=t.length;o<r;o++){let a=t[o];Sr.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(Ln.min,Sr.min),Ln.expandByPoint(en),en.addVectors(Ln.max,Sr.max),Ln.expandByPoint(en)):(Ln.expandByPoint(Sr.min),Ln.expandByPoint(Sr.max))}Ln.getCenter(i);let s=0;for(let o=0,r=e.count;o<r;o++)en.fromBufferAttribute(e,o),s=Math.max(s,i.distanceToSquared(en));if(t)for(let o=0,r=t.length;o<r;o++){let a=t[o],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)en.fromBufferAttribute(a,l),c&&(zs.fromBufferAttribute(e,l),en.add(zs)),s=Math.max(s,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new cn(new Float32Array(4*i.count),4));let r=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<i.count;R++)a[R]=new T,c[R]=new T;let l=new T,h=new T,f=new T,u=new ue,d=new ue,p=new ue,y=new T,m=new T;function g(R,B,v){l.fromBufferAttribute(i,R),h.fromBufferAttribute(i,B),f.fromBufferAttribute(i,v),u.fromBufferAttribute(o,R),d.fromBufferAttribute(o,B),p.fromBufferAttribute(o,v),h.sub(l),f.sub(l),d.sub(u),p.sub(u);let M=1/(d.x*p.y-p.x*d.y);isFinite(M)&&(y.copy(h).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(M),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(M),a[R].add(y),a[B].add(y),a[v].add(y),c[R].add(m),c[B].add(m),c[v].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let R=0,B=E.length;R<B;++R){let v=E[R],M=v.start,O=v.count;for(let U=M,z=M+O;U<z;U+=3)g(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let _=new T,b=new T,P=new T,S=new T;function A(R){P.fromBufferAttribute(s,R),S.copy(P);let B=a[R];_.copy(B),_.sub(P.multiplyScalar(P.dot(B))).normalize(),b.crossVectors(S,B);let M=b.dot(c[R])<0?-1:1;r.setXYZW(R,_.x,_.y,_.z,M)}for(let R=0,B=E.length;R<B;++R){let v=E[R],M=v.start,O=v.count;for(let U=M,z=M+O;U<z;U+=3)A(e.getX(U+0)),A(e.getX(U+1)),A(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new cn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new T,o=new T,r=new T,a=new T,c=new T,l=new T,h=new T,f=new T;if(e)for(let u=0,d=e.count;u<d;u+=3){let p=e.getX(u+0),y=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,p),o.fromBufferAttribute(t,y),r.fromBufferAttribute(t,m),h.subVectors(r,o),f.subVectors(s,o),h.cross(f),a.fromBufferAttribute(i,p),c.fromBufferAttribute(i,y),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(y,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),o.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),h.subVectors(r,o),f.subVectors(s,o),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h),d=0,p=0;for(let y=0,m=c.length;y<m;y++){a.isInterleavedBufferAttribute?d=c[y]*a.data.stride+a.offset:d=c[y]*h;for(let g=0;g<h;g++)u[p++]=l[d++]}return new cn(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let o=this.morphAttributes;for(let a in o){let c=[],l=o[a];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=e(u,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,c=r.length;a<c;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},o=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let o=e.morphAttributes;for(let l in o){let h=[],f=o[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,h=r.length;l<h;l++){let f=r[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qf=new lt,os=new ms,Eo=new ps,jf=new T,Mo=new T,So=new T,To=new T,Cl=new T,wo=new T,e0=new T,Ro=new T,k=class extends sn{constructor(e=new Pt,t=new Rt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(o&&a){wo.set(0,0,0);for(let c=0,l=o.length;c<l;c++){let h=a[c],f=o[c];h!==0&&(Cl.fromBufferAttribute(f,e),r?wo.addScaledVector(Cl,h):wo.addScaledVector(Cl.sub(t),h))}t.add(wo)}return t}raycast(e,t){let i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Eo.copy(i.boundingSphere),Eo.applyMatrix4(o),os.copy(e.ray).recast(e.near),!(Eo.containsPoint(os.origin)===!1&&(os.intersectSphere(Eo,jf)===null||os.origin.distanceToSquared(jf)>(e.far-e.near)**2))&&(Qf.copy(o).invert(),os.copy(e.ray).applyMatrix4(Qf),!(i.boundingBox!==null&&os.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,os)))}_computeIntersections(e,t,i){let s,o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,h=o.attributes.uv1,f=o.attributes.normal,u=o.groups,d=o.drawRange;if(a!==null)if(Array.isArray(r))for(let p=0,y=u.length;p<y;p++){let m=u[p],g=r[m.materialIndex],E=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let b=E,P=_;b<P;b+=3){let S=a.getX(b),A=a.getX(b+1),R=a.getX(b+2);s=Ao(this,g,e,i,l,h,f,S,A,R),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=p,g=y;m<g;m+=3){let E=a.getX(m),_=a.getX(m+1),b=a.getX(m+2);s=Ao(this,r,e,i,l,h,f,E,_,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let p=0,y=u.length;p<y;p++){let m=u[p],g=r[m.materialIndex],E=Math.max(m.start,d.start),_=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let b=E,P=_;b<P;b+=3){let S=b,A=b+1,R=b+2;s=Ao(this,g,e,i,l,h,f,S,A,R),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let m=p,g=y;m<g;m+=3){let E=m,_=m+1,b=m+2;s=Ao(this,r,e,i,l,h,f,E,_,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};Ce=class n extends Pt{constructor(e=1,t=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};let a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);let c=[],l=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,i,t,e,r,o,0),p("z","y","x",1,-1,i,t,-e,r,o,1),p("x","z","y",1,1,e,i,t,s,r,2),p("x","z","y",1,-1,e,i,-t,s,r,3),p("x","y","z",1,-1,e,t,i,s,o,4),p("x","y","z",-1,-1,e,t,-i,s,o,5),this.setIndex(c),this.setAttribute("position",new et(l,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(f,2));function p(y,m,g,E,_,b,P,S,A,R,B){let v=b/A,M=P/R,O=b/2,U=P/2,z=S/2,C=A+1,D=R+1,N=0,H=0,K=new T;for(let G=0;G<D;G++){let pe=G*M-U;for(let F=0;F<C;F++){let he=F*v-O;K[y]=he*E,K[m]=pe*_,K[g]=z,l.push(K.x,K.y,K.z),K[y]=0,K[m]=0,K[g]=S>0?1:-1,h.push(K.x,K.y,K.z),f.push(F/A),f.push(1-G/R),N+=1}}for(let G=0;G<R;G++)for(let pe=0;pe<A;pe++){let F=u+pe+C*G,he=u+pe+C*(G+1),X=u+(pe+1)+C*(G+1),Q=u+(pe+1)+C*G;c.push(F,he,Q),c.push(he,X,Q),H+=6}a.addGroup(d,H,B),d+=H,u+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};Ji={clone:ir,merge:Mn},om=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,am=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zt=class extends ei{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=om,this.fragmentShader=am,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ir(e.uniforms),this.uniformsGroups=rm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},aa=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=Ti}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Fi=new T,t0=new ue,n0=new ue,yn=class extends aa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Or*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ir*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Or*2*Math.atan(Math.tan(Ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z)}getViewSize(e,t){return this.getViewBounds(e,t0,n0),t.subVectors(n0,t0)}setViewOffset(e,t,i,s,o,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ir*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,o=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,t-=r.offsetY*i/l,s*=r.width/c,i*=r.height/l}let a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ks=-90,Fs=1,Dc=class extends sn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(ks,Fs,e,t);s.layers=this.layers,this.add(s);let o=new yn(ks,Fs,e,t);o.layers=this.layers,this.add(o);let r=new yn(ks,Fs,e,t);r.layers=this.layers,this.add(r);let a=new yn(ks,Fs,e,t);a.layers=this.layers,this.add(a);let c=new yn(ks,Fs,e,t);c.layers=this.layers,this.add(c);let l=new yn(ks,Fs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,o,r,a,c]=t;for(let l of t)this.remove(l);if(e===Ti)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ea)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,r,a,c,l,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,o),e.setRenderTarget(i,1,s),e.render(t,r),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},la=class extends Nn{constructor(e,t,i,s,o,r,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:js,super(e,t,i,s,o,r,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Nc=class extends fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new la(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Dn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ce(5,5,5),o=new zt({name:"CubemapFromEquirect",uniforms:ir(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:_n,blending:ci});o.uniforms.tEquirect.value=t;let r=new k(s,o),a=t.minFilter;return t.minFilter===Mi&&(t.minFilter=Dn),new Dc(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,i,s){let o=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,s);e.setRenderTarget(o)}},Pl=new T,lm=new T,cm=new rt,Jn=class{constructor(e=new T(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Pl.subVectors(i,t).cross(lm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Pl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||cm.getNormalMatrix(e),s=this.coplanarPoint(Pl).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},as=new ps,Co=new T,Br=class{constructor(e=new Jn,t=new Jn,i=new Jn,s=new Jn,o=new Jn,r=new Jn){this.planes=[e,t,i,s,o,r]}set(e,t,i,s,o,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ti){let i=this.planes,s=e.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],h=s[5],f=s[6],u=s[7],d=s[8],p=s[9],y=s[10],m=s[11],g=s[12],E=s[13],_=s[14],b=s[15];if(i[0].setComponents(c-o,u-l,m-d,b-g).normalize(),i[1].setComponents(c+o,u+l,m+d,b+g).normalize(),i[2].setComponents(c+r,u+h,m+p,b+E).normalize(),i[3].setComponents(c-r,u-h,m-p,b-E).normalize(),i[4].setComponents(c-a,u-f,m-y,b-_).normalize(),t===Ti)i[5].setComponents(c+a,u+f,m+y,b+_).normalize();else if(t===ea)i[5].setComponents(a,f,y,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(e){return as.center.set(0,0,0),as.radius=.7071067811865476,as.applyMatrix4(e.matrixWorld),this.intersectsSphere(as)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Co.x=s.normal.x>0?e.max.x:e.min.x,Co.y=s.normal.y>0?e.max.y:e.min.y,Co.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Co)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};St=class n extends Pt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let o=e/2,r=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,f=e/a,u=t/c,d=[],p=[],y=[],m=[];for(let g=0;g<h;g++){let E=g*u-r;for(let _=0;_<l;_++){let b=_*f-o;p.push(b,-E,0),y.push(0,0,1),m.push(_/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let E=0;E<a;E++){let _=E+l*g,b=E+l*(g+1),P=E+1+l*(g+1),S=E+1+l*g;d.push(_,b,S),d.push(b,P,S)}this.setIndex(d),this.setAttribute("position",new et(p,3)),this.setAttribute("normal",new et(y,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},fm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,um=`#ifdef USE_ALPHAHASH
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
#endif`,dm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ym=`#ifdef USE_AOMAP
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
#endif`,_m=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xm=`#ifdef USE_BATCHING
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
#endif`,vm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Em=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sm=`#ifdef USE_IRIDESCENCE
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
#endif`,Tm=`#ifdef USE_BUMPMAP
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
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Im=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Lm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Dm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Nm=`#define PI 3.141592653589793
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
} // validated`,Um=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Hm=`vec3 transformedNormal = objectNormal;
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
#endif`,Om=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,km=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gm=`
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
}`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$m=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Km=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qm=`#ifdef USE_GRADIENTMAP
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
}`,jm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,eg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ng=`uniform bool receiveShadow;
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
#endif`,ig=`#ifdef USE_ENVMAP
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
#endif`,sg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,og=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lg=`PhysicalMaterial material;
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
#endif`,cg=`struct PhysicalMaterial {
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
}`,hg=`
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
#endif`,fg=`#if defined( RE_IndirectDiffuse )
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
#endif`,ug=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_g=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vg=`#if defined( USE_POINTS_UV )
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
#endif`,bg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Eg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Tg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wg=`#ifdef USE_MORPHTARGETS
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
#endif`,Rg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ag=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Dg=`#ifdef USE_NORMALMAP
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
#endif`,Ng=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ug=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Og=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$g=`float getShadowMask() {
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
}`,Kg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jg=`#ifdef USE_SKINNING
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
#endif`,Qg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jg=`#ifdef USE_SKINNING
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
#endif`,e1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,t1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,n1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,i1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,s1=`#ifdef USE_TRANSMISSION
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
#endif`,r1=`#ifdef USE_TRANSMISSION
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
#endif`,o1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,h1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,f1=`uniform sampler2D t2D;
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
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,p1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g1=`#include <common>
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
}`,y1=`#if DEPTH_PACKING == 3200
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
}`,_1=`#define DISTANCE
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
}`,x1=`#define DISTANCE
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
}`,v1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,b1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E1=`uniform float scale;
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
}`,M1=`uniform vec3 diffuse;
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
}`,S1=`#include <common>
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
}`,T1=`uniform vec3 diffuse;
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
}`,w1=`#define LAMBERT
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
}`,R1=`#define LAMBERT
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
}`,A1=`#define MATCAP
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
}`,C1=`#define MATCAP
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
}`,P1=`#define NORMAL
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
}`,I1=`#define NORMAL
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
}`,L1=`#define PHONG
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
}`,D1=`#define PHONG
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
}`,N1=`#define STANDARD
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
}`,U1=`#define STANDARD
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
}`,H1=`#define TOON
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
}`,O1=`#define TOON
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
}`,B1=`uniform float size;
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
}`,z1=`uniform vec3 diffuse;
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
}`,k1=`#include <common>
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
}`,F1=`uniform vec3 color;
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
}`,G1=`uniform float rotation;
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
}`,V1=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:fm,alphahash_pars_fragment:um,alphamap_fragment:dm,alphamap_pars_fragment:pm,alphatest_fragment:mm,alphatest_pars_fragment:gm,aomap_fragment:ym,aomap_pars_fragment:_m,batching_pars_vertex:xm,batching_vertex:vm,begin_vertex:bm,beginnormal_vertex:Em,bsdfs:Mm,iridescence_fragment:Sm,bumpmap_pars_fragment:Tm,clipping_planes_fragment:wm,clipping_planes_pars_fragment:Rm,clipping_planes_pars_vertex:Am,clipping_planes_vertex:Cm,color_fragment:Pm,color_pars_fragment:Im,color_pars_vertex:Lm,color_vertex:Dm,common:Nm,cube_uv_reflection_fragment:Um,defaultnormal_vertex:Hm,displacementmap_pars_vertex:Om,displacementmap_vertex:Bm,emissivemap_fragment:zm,emissivemap_pars_fragment:km,colorspace_fragment:Fm,colorspace_pars_fragment:Gm,envmap_fragment:Vm,envmap_common_pars_fragment:Wm,envmap_pars_fragment:Xm,envmap_pars_vertex:Ym,envmap_physical_pars_fragment:ig,envmap_vertex:qm,fog_vertex:Zm,fog_pars_vertex:$m,fog_fragment:Km,fog_pars_fragment:Jm,gradientmap_pars_fragment:Qm,lightmap_pars_fragment:jm,lights_lambert_fragment:eg,lights_lambert_pars_fragment:tg,lights_pars_begin:ng,lights_toon_fragment:sg,lights_toon_pars_fragment:rg,lights_phong_fragment:og,lights_phong_pars_fragment:ag,lights_physical_fragment:lg,lights_physical_pars_fragment:cg,lights_fragment_begin:hg,lights_fragment_maps:fg,lights_fragment_end:ug,logdepthbuf_fragment:dg,logdepthbuf_pars_fragment:pg,logdepthbuf_pars_vertex:mg,logdepthbuf_vertex:gg,map_fragment:yg,map_pars_fragment:_g,map_particle_fragment:xg,map_particle_pars_fragment:vg,metalnessmap_fragment:bg,metalnessmap_pars_fragment:Eg,morphinstance_vertex:Mg,morphcolor_vertex:Sg,morphnormal_vertex:Tg,morphtarget_pars_vertex:wg,morphtarget_vertex:Rg,normal_fragment_begin:Ag,normal_fragment_maps:Cg,normal_pars_fragment:Pg,normal_pars_vertex:Ig,normal_vertex:Lg,normalmap_pars_fragment:Dg,clearcoat_normal_fragment_begin:Ng,clearcoat_normal_fragment_maps:Ug,clearcoat_pars_fragment:Hg,iridescence_pars_fragment:Og,opaque_fragment:Bg,packing:zg,premultiplied_alpha_fragment:kg,project_vertex:Fg,dithering_fragment:Gg,dithering_pars_fragment:Vg,roughnessmap_fragment:Wg,roughnessmap_pars_fragment:Xg,shadowmap_pars_fragment:Yg,shadowmap_pars_vertex:qg,shadowmap_vertex:Zg,shadowmask_pars_fragment:$g,skinbase_vertex:Kg,skinning_pars_vertex:Jg,skinning_vertex:Qg,skinnormal_vertex:jg,specularmap_fragment:e1,specularmap_pars_fragment:t1,tonemapping_fragment:n1,tonemapping_pars_fragment:i1,transmission_fragment:s1,transmission_pars_fragment:r1,uv_pars_fragment:o1,uv_pars_vertex:a1,uv_vertex:l1,worldpos_vertex:c1,background_vert:h1,background_frag:f1,backgroundCube_vert:u1,backgroundCube_frag:d1,cube_vert:p1,cube_frag:m1,depth_vert:g1,depth_frag:y1,distanceRGBA_vert:_1,distanceRGBA_frag:x1,equirect_vert:v1,equirect_frag:b1,linedashed_vert:E1,linedashed_frag:M1,meshbasic_vert:S1,meshbasic_frag:T1,meshlambert_vert:w1,meshlambert_frag:R1,meshmatcap_vert:A1,meshmatcap_frag:C1,meshnormal_vert:P1,meshnormal_frag:I1,meshphong_vert:L1,meshphong_frag:D1,meshphysical_vert:N1,meshphysical_frag:U1,meshtoon_vert:H1,meshtoon_frag:O1,points_vert:B1,points_frag:z1,shadow_vert:k1,shadow_frag:F1,sprite_vert:G1,sprite_frag:V1},Ue={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},ai={basic:{uniforms:Mn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:Mn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new He(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:Mn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:Mn([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:Mn([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new He(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:Mn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:Mn([Ue.points,Ue.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:Mn([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:Mn([Ue.common,Ue.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:Mn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:Mn([Ue.sprite,Ue.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:Mn([Ue.common,Ue.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:Mn([Ue.lights,Ue.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};ai.physical={uniforms:Mn([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};Po={r:0,b:0,g:0},ls=new wn,W1=new lt;sr=class extends aa{constructor(e=-1,t=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,o=i-e,r=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},qs=4,i0=[.125,.215,.35,.446,.526,.582],us=20,Il=new sr,s0=new He,Ll=null,Dl=0,Nl=0,Ul=!1,hs=(1+Math.sqrt(5))/2,Gs=1/hs,r0=[new T(-hs,Gs,0),new T(hs,Gs,0),new T(-Gs,0,hs),new T(Gs,0,hs),new T(0,hs,-Gs),new T(0,hs,Gs),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)],rr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Ll=this._renderer.getRenderTarget(),Dl=this._renderer.getActiveCubeFace(),Nl=this._renderer.getActiveMipmapLevel(),Ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,i,s,o),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=l0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=a0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ll,Dl,Nl),this._renderer.xr.enabled=Ul,e.scissorTest=!1,Io(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===js||e.mapping===er?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ll=this._renderer.getRenderTarget(),Dl=this._renderer.getActiveCubeFace(),Nl=this._renderer.getActiveMipmapLevel(),Ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Dn,minFilter:Dn,generateMipmaps:!1,type:On,format:jn,colorSpace:Ki,depthBuffer:!1},s=o0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=o0(e,t,i);let{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=J1(o)),this._blurMaterial=Q1(o,e,t)}return s}_compileMaterial(e){let t=new k(this._lodPlanes[0],e);this._renderer.compile(t,Il)}_sceneToCubeUV(e,t,i,s){let a=new yn(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(s0),h.toneMapping=Wi,h.autoClear=!1;let d=new Rt({name:"PMREM.Background",side:_n,depthWrite:!1,depthTest:!1}),p=new k(new Ce,d),y=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,y=!0):(d.color.copy(s0),y=!0);for(let g=0;g<6;g++){let E=g%3;E===0?(a.up.set(0,c[g],0),a.lookAt(l[g],0,0)):E===1?(a.up.set(0,0,c[g]),a.lookAt(0,l[g],0)):(a.up.set(0,c[g],0),a.lookAt(0,0,l[g]));let _=this._cubeSize;Io(s,E*_,g>2?_:0,_,_),h.setRenderTarget(s),y&&h.render(p,a),h.render(e,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=u,h.autoClear=f,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===js||e.mapping===er;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=l0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=a0());let o=s?this._cubemapMaterial:this._equirectMaterial,r=new k(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=e;let c=this._cubeSize;Io(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(r,Il)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let o=1;o<s;o++){let r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=r0[(s-o-1)%r0.length];this._blur(e,o-1,o,r,a)}t.autoClear=i}_blur(e,t,i,s,o){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,i,s,"latitudinal",o),this._halfBlur(r,e,i,i,s,"longitudinal",o)}_halfBlur(e,t,i,s,o,r,a){let c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new k(this._lodPlanes[s],l),u=l.uniforms,d=this._sizeLods[i]-1,p=isFinite(o)?Math.PI/(2*d):2*Math.PI/(2*us-1),y=o/p,m=isFinite(o)?1+Math.floor(h*y):us;m>us&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${us}`);let g=[],E=0;for(let A=0;A<us;++A){let R=A/y,B=Math.exp(-R*R/2);g.push(B),A===0?E+=B:A<m&&(E+=2*B)}for(let A=0;A<g.length;A++)g[A]=g[A]/E;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=g,u.latitudinal.value=r==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:_}=this;u.dTheta.value=p,u.mipInt.value=_-i;let b=this._sizeLods[s],P=3*b*(s>_-qs?s-_+qs:0),S=4*(this._cubeSize-b);Io(t,P,S,3*b,2*b),c.setRenderTarget(t),c.render(f,Il)}};ca=class extends Nn{constructor(e,t,i,s,o,r,a,c,l,h=$s){if(h!==$s&&h!==nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===$s&&(i=ds),i===void 0&&h===nr&&(i=tr),super(null,s,o,r,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Vn,this.minFilter=c!==void 0?c:Vn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},au=new Nn,c0=new ca(1,1),lu=new ia,cu=new Lc,hu=new la,h0=[],f0=[],u0=new Float32Array(16),d0=new Float32Array(9),p0=new Float32Array(4);Uc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=T2(t.type)}},Hc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=X2(t.type)}},Oc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let o=0,r=s.length;o!==r;++o){let a=s[o];a.setValue(e,t[a.id],i)}}},Hl=/(\w+)(\])?(\[|\.)?/g;Js=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let o=e.getActiveUniform(t,s),r=e.getUniformLocation(t,o.name);Y2(o,r,this)}}setValue(e,t,i,s){let o=this.map[t];o!==void 0&&o.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let o=0,r=t.length;o!==r;++o){let a=t[o],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,o=e.length;s!==o;++s){let r=e[s];r.id in t&&i.push(r)}return i}};q2=37297,Z2=0;Lo=new T;iy=/^[ \t]*#include +<([\w\d./]+)>/gm;sy=new Map;oy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;py=0,zc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),o=this._getShaderStage(i),r=this._getShaderCacheForMaterial(e);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new kc(e),t.set(e,i)),i}},kc=class{constructor(e){this.id=py++,this.code=e,this.usedTimes=0}};by=0;Fc=class extends ei{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Gc=class extends ei{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Ty=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wy=`uniform sampler2D shadow_pass;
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
}`;Ay={[Yl]:ql,[Zl]:Jl,[$l]:Ql,[Qs]:Kl,[ql]:Yl,[Jl]:Zl,[Ql]:$l,[Kl]:Qs};Vc=class extends yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ot=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Dy={type:"move"},Dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,o=null,r=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,i),g=this._getHandJoint(l,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;l.inputState.pinching&&u>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,i),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Dy)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ot;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Ny=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Uy=`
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

}`,Wc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new Nn,o=e.properties.get(s);o.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new zt({vertexShader:Ny,fragmentShader:Uy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new k(new St(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xc=class extends Ri{constructor(e,t){super();let i=this,s=null,o=1,r=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,p=null,y=new Wc,m=t.getContextAttributes(),g=null,E=null,_=[],b=[],P=new ue,S=null,A=new yn;A.layers.enable(1),A.viewport=new wt;let R=new yn;R.layers.enable(2),R.viewport=new wt;let B=[A,R],v=new Vc;v.layers.enable(1),v.layers.enable(2);let M=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Q=_[X];return Q===void 0&&(Q=new Dr,_[X]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(X){let Q=_[X];return Q===void 0&&(Q=new Dr,_[X]=Q),Q.getGripSpace()},this.getHand=function(X){let Q=_[X];return Q===void 0&&(Q=new Dr,_[X]=Q),Q.getHandSpace()};function U(X){let Q=b.indexOf(X.inputSource);if(Q===-1)return;let fe=_[Q];fe!==void 0&&(fe.update(X.inputSource,X.frame,l||r),fe.dispatchEvent({type:X.type,data:X.inputSource}))}function z(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",C);for(let X=0;X<_.length;X++){let Q=b[X];Q!==null&&(b[X]=null,_[X].disconnect(Q))}M=null,O=null,y.reset(),e.setRenderTarget(g),d=null,u=null,f=null,s=null,E=null,he.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",z),s.addEventListener("inputsourceschange",C),m.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(P),s.renderState.layers===void 0){let Q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};d=new XRWebGLLayer(s,t,Q),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new fn(d.framebufferWidth,d.framebufferHeight,{format:jn,type:wi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let Q=null,fe=null,j=null;m.depth&&(j=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=m.stencil?nr:$s,fe=m.stencil?tr:ds);let Ie={colorFormat:t.RGBA8,depthFormat:j,scaleFactor:o};f=new XRWebGLBinding(s,t),u=f.createProjectionLayer(Ie),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),E=new fn(u.textureWidth,u.textureHeight,{format:jn,type:wi,depthTexture:new ca(u.textureWidth,u.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),he.setContext(s),he.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function C(X){for(let Q=0;Q<X.removed.length;Q++){let fe=X.removed[Q],j=b.indexOf(fe);j>=0&&(b[j]=null,_[j].disconnect(fe))}for(let Q=0;Q<X.added.length;Q++){let fe=X.added[Q],j=b.indexOf(fe);if(j===-1){for(let W=0;W<_.length;W++)if(W>=b.length){b.push(fe),j=W;break}else if(b[W]===null){b[W]=fe,j=W;break}if(j===-1)break}let Ie=_[j];Ie&&Ie.connect(fe)}}let D=new T,N=new T;function H(X,Q,fe){D.setFromMatrixPosition(Q.matrixWorld),N.setFromMatrixPosition(fe.matrixWorld);let j=D.distanceTo(N),Ie=Q.projectionMatrix.elements,W=fe.projectionMatrix.elements,ie=Ie[14]/(Ie[10]-1),re=Ie[14]/(Ie[10]+1),q=(Ie[9]+1)/Ie[5],x=(Ie[9]-1)/Ie[5],J=(Ie[8]-1)/Ie[0],se=(W[8]+1)/W[0],ee=ie*J,ge=ie*se,Le=j/(-J+se),Ee=Le*-J;if(Q.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ee),X.translateZ(Le),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Ie[10]===-1)X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let L=ie+Le,w=re+Le,$=ee-Ee,ce=ge+(j-Ee),me=q*re/w*L,oe=x*re/w*L;X.projectionMatrix.makePerspective($,ce,me,oe,L,w),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function K(X,Q){Q===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Q.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let Q=X.near,fe=X.far;y.texture!==null&&(y.depthNear>0&&(Q=y.depthNear),y.depthFar>0&&(fe=y.depthFar)),v.near=R.near=A.near=Q,v.far=R.far=A.far=fe,(M!==v.near||O!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),M=v.near,O=v.far);let j=X.parent,Ie=v.cameras;K(v,j);for(let W=0;W<Ie.length;W++)K(Ie[W],j);Ie.length===2?H(v,A,R):v.projectionMatrix.copy(A.projectionMatrix),G(X,v,j)};function G(X,Q,fe){fe===null?X.matrix.copy(Q.matrixWorld):(X.matrix.copy(fe.matrixWorld),X.matrix.invert(),X.matrix.multiply(Q.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Or*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(X){c=X,u!==null&&(u.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(v)};let pe=null;function F(X,Q){if(h=Q.getViewerPose(l||r),p=Q,h!==null){let fe=h.views;d!==null&&(e.setRenderTargetFramebuffer(E,d.framebuffer),e.setRenderTarget(E));let j=!1;fe.length!==v.cameras.length&&(v.cameras.length=0,j=!0);for(let W=0;W<fe.length;W++){let ie=fe[W],re=null;if(d!==null)re=d.getViewport(ie);else{let x=f.getViewSubImage(u,ie);re=x.viewport,W===0&&(e.setRenderTargetTextures(E,x.colorTexture,u.ignoreDepthValues?void 0:x.depthStencilTexture),e.setRenderTarget(E))}let q=B[W];q===void 0&&(q=new yn,q.layers.enable(W),q.viewport=new wt,B[W]=q),q.matrix.fromArray(ie.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(ie.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(re.x,re.y,re.width,re.height),W===0&&(v.matrix.copy(q.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),j===!0&&v.cameras.push(q)}let Ie=s.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")){let W=f.getDepthInformation(fe[0]);W&&W.isValid&&W.texture&&y.init(e,W,s.renderState)}}for(let fe=0;fe<_.length;fe++){let j=b[fe],Ie=_[fe];j!==null&&Ie!==void 0&&Ie.update(j,Q,l||r)}pe&&pe(X,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),p=null}let he=new ou;he.setAnimationLoop(F),this.setAnimationLoop=function(X){pe=X},this.dispose=function(){}}},cs=new wn,Hy=new lt;ha=class{constructor(e={}){let{canvas:t=Gp(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1}=e;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=r;let d=new Uint32Array(4),p=new Int32Array(4),y=null,m=null,g=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=tn,this.toneMapping=Wi,this.toneMappingExposure=1;let _=this,b=!1,P=0,S=0,A=null,R=-1,B=null,v=new wt,M=new wt,O=null,U=new He(0),z=0,C=t.width,D=t.height,N=1,H=null,K=null,G=new wt(0,0,C,D),pe=new wt(0,0,C,D),F=!1,he=new Br,X=!1,Q=!1,fe=new lt,j=new lt,Ie=new T,W=new wt,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},re=!1;function q(){return A===null?N:1}let x=i;function J(I,Y){return t.getContext(I,Y)}try{let I={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${dh}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",Ge,!1),x===null){let Y="webgl2";if(x=J(Y,I),x===null)throw J(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let se,ee,ge,Le,Ee,L,w,$,ce,me,oe,be,Se,Me,Ke,ve,Ne,Je,ke,we,at,nt,Dt,V;function Fe(){se=new e2(x),se.init(),nt=new Ly(x,se),ee=new Z1(x,se,e,nt),ge=new Cy(x),ee.reverseDepthBuffer&&ge.buffers.depth.setReversed(!0),Le=new i2(x),Ee=new gy,L=new Iy(x,se,ge,Ee,ee,nt,Le),w=new K1(_),$=new j1(_),ce=new hm(x),Dt=new Y1(x,ce),me=new t2(x,ce,Le,Dt),oe=new r2(x,me,ce,Le),ke=new s2(x,ee,L),ve=new $1(Ee),be=new my(_,w,$,se,ee,Dt,ve),Se=new Oy(_,Ee),Me=new _y,Ke=new Sy(se),Je=new X1(_,w,$,ge,oe,u,c),Ne=new Ry(_,oe,ee),V=new By(x,Le,ee,ge),we=new q1(x,se,Le),at=new n2(x,se,Le),Le.programs=be.programs,_.capabilities=ee,_.extensions=se,_.properties=Ee,_.renderLists=Me,_.shadowMap=Ne,_.state=ge,_.info=Le}Fe();let le=new Xc(_,x);this.xr=le,this.getContext=function(){return x},this.getContextAttributes=function(){return x.getContextAttributes()},this.forceContextLoss=function(){let I=se.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=se.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(I){I!==void 0&&(N=I,this.setSize(C,D,!1))},this.getSize=function(I){return I.set(C,D)},this.setSize=function(I,Y,te=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}C=I,D=Y,t.width=Math.floor(I*N),t.height=Math.floor(Y*N),te===!0&&(t.style.width=I+"px",t.style.height=Y+"px"),this.setViewport(0,0,I,Y)},this.getDrawingBufferSize=function(I){return I.set(C*N,D*N).floor()},this.setDrawingBufferSize=function(I,Y,te){C=I,D=Y,N=te,t.width=Math.floor(I*te),t.height=Math.floor(Y*te),this.setViewport(0,0,I,Y)},this.getCurrentViewport=function(I){return I.copy(v)},this.getViewport=function(I){return I.copy(G)},this.setViewport=function(I,Y,te,ne){I.isVector4?G.set(I.x,I.y,I.z,I.w):G.set(I,Y,te,ne),ge.viewport(v.copy(G).multiplyScalar(N).round())},this.getScissor=function(I){return I.copy(pe)},this.setScissor=function(I,Y,te,ne){I.isVector4?pe.set(I.x,I.y,I.z,I.w):pe.set(I,Y,te,ne),ge.scissor(M.copy(pe).multiplyScalar(N).round())},this.getScissorTest=function(){return F},this.setScissorTest=function(I){ge.setScissorTest(F=I)},this.setOpaqueSort=function(I){H=I},this.setTransparentSort=function(I){K=I},this.getClearColor=function(I){return I.copy(Je.getClearColor())},this.setClearColor=function(){Je.setClearColor.apply(Je,arguments)},this.getClearAlpha=function(){return Je.getClearAlpha()},this.setClearAlpha=function(){Je.setClearAlpha.apply(Je,arguments)},this.clear=function(I=!0,Y=!0,te=!0){let ne=0;if(I){let Z=!1;if(A!==null){let Ae=A.texture.format;Z=Ae===Th||Ae===Sh||Ae===Mh}if(Z){let Ae=A.texture.type,Be=Ae===wi||Ae===ds||Ae===Hr||Ae===tr||Ae===bh||Ae===Eh,Ye=Je.getClearColor(),qe=Je.getClearAlpha(),Qe=Ye.r,je=Ye.g,Ze=Ye.b;Be?(d[0]=Qe,d[1]=je,d[2]=Ze,d[3]=qe,x.clearBufferuiv(x.COLOR,0,d)):(p[0]=Qe,p[1]=je,p[2]=Ze,p[3]=qe,x.clearBufferiv(x.COLOR,0,p))}else ne|=x.COLOR_BUFFER_BIT}Y&&(ne|=x.DEPTH_BUFFER_BIT,x.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),te&&(ne|=x.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),x.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Ge,!1),Me.dispose(),Ke.dispose(),Ee.dispose(),w.dispose(),$.dispose(),oe.dispose(),Dt.dispose(),V.dispose(),be.dispose(),le.dispose(),le.removeEventListener("sessionstart",Mf),le.removeEventListener("sessionend",Sf),is.stop()};function xe(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Oe(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let I=Le.autoReset,Y=Ne.enabled,te=Ne.autoUpdate,ne=Ne.needsUpdate,Z=Ne.type;Fe(),Le.autoReset=I,Ne.enabled=Y,Ne.autoUpdate=te,Ne.needsUpdate=ne,Ne.type=Z}function Ge(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function ft(I){let Y=I.target;Y.removeEventListener("dispose",ft),qt(Y)}function qt(I){Sn(I),Ee.remove(I)}function Sn(I){let Y=Ee.get(I).programs;Y!==void 0&&(Y.forEach(function(te){be.releaseProgram(te)}),I.isShaderMaterial&&be.releaseShaderCache(I))}this.renderBufferDirect=function(I,Y,te,ne,Z,Ae){Y===null&&(Y=ie);let Be=Z.isMesh&&Z.matrixWorld.determinant()<0,Ye=Fd(I,Y,te,ne,Z);ge.setMaterial(ne,Be);let qe=te.index,Qe=1;if(ne.wireframe===!0){if(qe=me.getWireframeAttribute(te),qe===void 0)return;Qe=2}let je=te.drawRange,Ze=te.attributes.position,Et=je.start*Qe,Nt=(je.start+je.count)*Qe;Ae!==null&&(Et=Math.max(Et,Ae.start*Qe),Nt=Math.min(Nt,(Ae.start+Ae.count)*Qe)),qe!==null?(Et=Math.max(Et,0),Nt=Math.min(Nt,qe.count)):Ze!=null&&(Et=Math.max(Et,0),Nt=Math.min(Nt,Ze.count));let kt=Nt-Et;if(kt<0||kt===1/0)return;Dt.setup(Z,ne,Ye,te,qe);let Cn,vt=we;if(qe!==null&&(Cn=ce.get(qe),vt=at,vt.setIndex(Cn)),Z.isMesh)ne.wireframe===!0?(ge.setLineWidth(ne.wireframeLinewidth*q()),vt.setMode(x.LINES)):vt.setMode(x.TRIANGLES);else if(Z.isLine){let $e=ne.linewidth;$e===void 0&&($e=1),ge.setLineWidth($e*q()),Z.isLineSegments?vt.setMode(x.LINES):Z.isLineLoop?vt.setMode(x.LINE_LOOP):vt.setMode(x.LINE_STRIP)}else Z.isPoints?vt.setMode(x.POINTS):Z.isSprite&&vt.setMode(x.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)vt.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))vt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let $e=Z._multiDrawStarts,ln=Z._multiDrawCounts,bt=Z._multiDrawCount,qn=qe?ce.get(qe).bytesPerElement:1,As=Ee.get(ne).currentProgram.getUniforms();for(let Pn=0;Pn<bt;Pn++)As.setValue(x,"_gl_DrawID",Pn),vt.render($e[Pn]/qn,ln[Pn])}else if(Z.isInstancedMesh)vt.renderInstances(Et,kt,Z.count);else if(te.isInstancedBufferGeometry){let $e=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,ln=Math.min(te.instanceCount,$e);vt.renderInstances(Et,kt,ln)}else vt.render(Et,kt)};function yt(I,Y,te){I.transparent===!0&&I.side===pt&&I.forceSinglePass===!1?(I.side=_n,I.needsUpdate=!0,ho(I,Y,te),I.side=Yi,I.needsUpdate=!0,ho(I,Y,te),I.side=pt):ho(I,Y,te)}this.compile=function(I,Y,te=null){te===null&&(te=I),m=Ke.get(te),m.init(Y),E.push(m),te.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(m.pushLight(Z),Z.castShadow&&m.pushShadow(Z))}),I!==te&&I.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(m.pushLight(Z),Z.castShadow&&m.pushShadow(Z))}),m.setupLights();let ne=new Set;return I.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Ae=Z.material;if(Ae)if(Array.isArray(Ae))for(let Be=0;Be<Ae.length;Be++){let Ye=Ae[Be];yt(Ye,te,Z),ne.add(Ye)}else yt(Ae,te,Z),ne.add(Ae)}),E.pop(),m=null,ne},this.compileAsync=function(I,Y,te=null){let ne=this.compile(I,Y,te);return new Promise(Z=>{function Ae(){if(ne.forEach(function(Be){Ee.get(Be).currentProgram.isReady()&&ne.delete(Be)}),ne.size===0){Z(I);return}setTimeout(Ae,10)}se.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let Tn=null;function gi(I){Tn&&Tn(I)}function Mf(){is.stop()}function Sf(){is.start()}let is=new ou;is.setAnimationLoop(gi),typeof self<"u"&&is.setContext(self),this.setAnimationLoop=function(I){Tn=I,le.setAnimationLoop(I),I===null?is.stop():is.start()},le.addEventListener("sessionstart",Mf),le.addEventListener("sessionend",Sf),this.render=function(I,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(Y),Y=le.getCamera()),I.isScene===!0&&I.onBeforeRender(_,I,Y,A),m=Ke.get(I,E.length),m.init(Y),E.push(m),j.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),he.setFromProjectionMatrix(j),Q=this.localClippingEnabled,X=ve.init(this.clippingPlanes,Q),y=Me.get(I,g.length),y.init(),g.push(y),le.enabled===!0&&le.isPresenting===!0){let Ae=_.xr.getDepthSensingMesh();Ae!==null&&sl(Ae,Y,-1/0,_.sortObjects)}sl(I,Y,0,_.sortObjects),y.finish(),_.sortObjects===!0&&y.sort(H,K),re=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,re&&Je.addToRenderList(y,I),this.info.render.frame++,X===!0&&ve.beginShadows();let te=m.state.shadowsArray;Ne.render(te,I,Y),X===!0&&ve.endShadows(),this.info.autoReset===!0&&this.info.reset();let ne=y.opaque,Z=y.transmissive;if(m.setupLights(),Y.isArrayCamera){let Ae=Y.cameras;if(Z.length>0)for(let Be=0,Ye=Ae.length;Be<Ye;Be++){let qe=Ae[Be];wf(ne,Z,I,qe)}re&&Je.render(I);for(let Be=0,Ye=Ae.length;Be<Ye;Be++){let qe=Ae[Be];Tf(y,I,qe,qe.viewport)}}else Z.length>0&&wf(ne,Z,I,Y),re&&Je.render(I),Tf(y,I,Y);A!==null&&(L.updateMultisampleRenderTarget(A),L.updateRenderTargetMipmap(A)),I.isScene===!0&&I.onAfterRender(_,I,Y),Dt.resetDefaultState(),R=-1,B=null,E.pop(),E.length>0?(m=E[E.length-1],X===!0&&ve.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,g.pop(),g.length>0?y=g[g.length-1]:y=null};function sl(I,Y,te,ne){if(I.visible===!1)return;if(I.layers.test(Y.layers)){if(I.isGroup)te=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Y);else if(I.isLight)m.pushLight(I),I.castShadow&&m.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||he.intersectsSprite(I)){ne&&W.setFromMatrixPosition(I.matrixWorld).applyMatrix4(j);let Be=oe.update(I),Ye=I.material;Ye.visible&&y.push(I,Be,Ye,te,W.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||he.intersectsObject(I))){let Be=oe.update(I),Ye=I.material;if(ne&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),W.copy(I.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),W.copy(Be.boundingSphere.center)),W.applyMatrix4(I.matrixWorld).applyMatrix4(j)),Array.isArray(Ye)){let qe=Be.groups;for(let Qe=0,je=qe.length;Qe<je;Qe++){let Ze=qe[Qe],Et=Ye[Ze.materialIndex];Et&&Et.visible&&y.push(I,Be,Et,te,W.z,Ze)}}else Ye.visible&&y.push(I,Be,Ye,te,W.z,null)}}let Ae=I.children;for(let Be=0,Ye=Ae.length;Be<Ye;Be++)sl(Ae[Be],Y,te,ne)}function Tf(I,Y,te,ne){let Z=I.opaque,Ae=I.transmissive,Be=I.transparent;m.setupLightsView(te),X===!0&&ve.setGlobalState(_.clippingPlanes,te),ne&&ge.viewport(v.copy(ne)),Z.length>0&&co(Z,Y,te),Ae.length>0&&co(Ae,Y,te),Be.length>0&&co(Be,Y,te),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function wf(I,Y,te,ne){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ne.id]===void 0&&(m.state.transmissionRenderTarget[ne.id]=new fn(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?On:wi,minFilter:Mi,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));let Ae=m.state.transmissionRenderTarget[ne.id],Be=ne.viewport||v;Ae.setSize(Be.z,Be.w);let Ye=_.getRenderTarget();_.setRenderTarget(Ae),_.getClearColor(U),z=_.getClearAlpha(),z<1&&_.setClearColor(16777215,.5),_.clear(),re&&Je.render(te);let qe=_.toneMapping;_.toneMapping=Wi;let Qe=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),m.setupLightsView(ne),X===!0&&ve.setGlobalState(_.clippingPlanes,ne),co(I,te,ne),L.updateMultisampleRenderTarget(Ae),L.updateRenderTargetMipmap(Ae),se.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let Ze=0,Et=Y.length;Ze<Et;Ze++){let Nt=Y[Ze],kt=Nt.object,Cn=Nt.geometry,vt=Nt.material,$e=Nt.group;if(vt.side===pt&&kt.layers.test(ne.layers)){let ln=vt.side;vt.side=_n,vt.needsUpdate=!0,Rf(kt,te,ne,Cn,vt,$e),vt.side=ln,vt.needsUpdate=!0,je=!0}}je===!0&&(L.updateMultisampleRenderTarget(Ae),L.updateRenderTargetMipmap(Ae))}_.setRenderTarget(Ye),_.setClearColor(U,z),Qe!==void 0&&(ne.viewport=Qe),_.toneMapping=qe}function co(I,Y,te){let ne=Y.isScene===!0?Y.overrideMaterial:null;for(let Z=0,Ae=I.length;Z<Ae;Z++){let Be=I[Z],Ye=Be.object,qe=Be.geometry,Qe=ne===null?Be.material:ne,je=Be.group;Ye.layers.test(te.layers)&&Rf(Ye,Y,te,qe,Qe,je)}}function Rf(I,Y,te,ne,Z,Ae){I.onBeforeRender(_,Y,te,ne,Z,Ae),I.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),Z.onBeforeRender(_,Y,te,ne,I,Ae),Z.transparent===!0&&Z.side===pt&&Z.forceSinglePass===!1?(Z.side=_n,Z.needsUpdate=!0,_.renderBufferDirect(te,Y,ne,Z,I,Ae),Z.side=Yi,Z.needsUpdate=!0,_.renderBufferDirect(te,Y,ne,Z,I,Ae),Z.side=pt):_.renderBufferDirect(te,Y,ne,Z,I,Ae),I.onAfterRender(_,Y,te,ne,Z,Ae)}function ho(I,Y,te){Y.isScene!==!0&&(Y=ie);let ne=Ee.get(I),Z=m.state.lights,Ae=m.state.shadowsArray,Be=Z.state.version,Ye=be.getParameters(I,Z.state,Ae,Y,te),qe=be.getProgramCacheKey(Ye),Qe=ne.programs;ne.environment=I.isMeshStandardMaterial?Y.environment:null,ne.fog=Y.fog,ne.envMap=(I.isMeshStandardMaterial?$:w).get(I.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&I.envMap===null?Y.environmentRotation:I.envMapRotation,Qe===void 0&&(I.addEventListener("dispose",ft),Qe=new Map,ne.programs=Qe);let je=Qe.get(qe);if(je!==void 0){if(ne.currentProgram===je&&ne.lightsStateVersion===Be)return Cf(I,Ye),je}else Ye.uniforms=be.getUniforms(I),I.onBeforeCompile(Ye,_),je=be.acquireProgram(Ye,qe),Qe.set(qe,je),ne.uniforms=Ye.uniforms;let Ze=ne.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ze.clippingPlanes=ve.uniform),Cf(I,Ye),ne.needsLights=Vd(I),ne.lightsStateVersion=Be,ne.needsLights&&(Ze.ambientLightColor.value=Z.state.ambient,Ze.lightProbe.value=Z.state.probe,Ze.directionalLights.value=Z.state.directional,Ze.directionalLightShadows.value=Z.state.directionalShadow,Ze.spotLights.value=Z.state.spot,Ze.spotLightShadows.value=Z.state.spotShadow,Ze.rectAreaLights.value=Z.state.rectArea,Ze.ltc_1.value=Z.state.rectAreaLTC1,Ze.ltc_2.value=Z.state.rectAreaLTC2,Ze.pointLights.value=Z.state.point,Ze.pointLightShadows.value=Z.state.pointShadow,Ze.hemisphereLights.value=Z.state.hemi,Ze.directionalShadowMap.value=Z.state.directionalShadowMap,Ze.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ze.spotShadowMap.value=Z.state.spotShadowMap,Ze.spotLightMatrix.value=Z.state.spotLightMatrix,Ze.spotLightMap.value=Z.state.spotLightMap,Ze.pointShadowMap.value=Z.state.pointShadowMap,Ze.pointShadowMatrix.value=Z.state.pointShadowMatrix),ne.currentProgram=je,ne.uniformsList=null,je}function Af(I){if(I.uniformsList===null){let Y=I.currentProgram.getUniforms();I.uniformsList=Js.seqWithValue(Y.seq,I.uniforms)}return I.uniformsList}function Cf(I,Y){let te=Ee.get(I);te.outputColorSpace=Y.outputColorSpace,te.batching=Y.batching,te.batchingColor=Y.batchingColor,te.instancing=Y.instancing,te.instancingColor=Y.instancingColor,te.instancingMorph=Y.instancingMorph,te.skinning=Y.skinning,te.morphTargets=Y.morphTargets,te.morphNormals=Y.morphNormals,te.morphColors=Y.morphColors,te.morphTargetsCount=Y.morphTargetsCount,te.numClippingPlanes=Y.numClippingPlanes,te.numIntersection=Y.numClipIntersection,te.vertexAlphas=Y.vertexAlphas,te.vertexTangents=Y.vertexTangents,te.toneMapping=Y.toneMapping}function Fd(I,Y,te,ne,Z){Y.isScene!==!0&&(Y=ie),L.resetTextureUnits();let Ae=Y.fog,Be=ne.isMeshStandardMaterial?Y.environment:null,Ye=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ki,qe=(ne.isMeshStandardMaterial?$:w).get(ne.envMap||Be),Qe=ne.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,je=!!te.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Ze=!!te.morphAttributes.position,Et=!!te.morphAttributes.normal,Nt=!!te.morphAttributes.color,kt=Wi;ne.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(kt=_.toneMapping);let Cn=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,vt=Cn!==void 0?Cn.length:0,$e=Ee.get(ne),ln=m.state.lights;if(X===!0&&(Q===!0||I!==B)){let Fn=I===B&&ne.id===R;ve.setState(ne,I,Fn)}let bt=!1;ne.version===$e.__version?($e.needsLights&&$e.lightsStateVersion!==ln.state.version||$e.outputColorSpace!==Ye||Z.isBatchedMesh&&$e.batching===!1||!Z.isBatchedMesh&&$e.batching===!0||Z.isBatchedMesh&&$e.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&$e.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&$e.instancing===!1||!Z.isInstancedMesh&&$e.instancing===!0||Z.isSkinnedMesh&&$e.skinning===!1||!Z.isSkinnedMesh&&$e.skinning===!0||Z.isInstancedMesh&&$e.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&$e.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&$e.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&$e.instancingMorph===!1&&Z.morphTexture!==null||$e.envMap!==qe||ne.fog===!0&&$e.fog!==Ae||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==ve.numPlanes||$e.numIntersection!==ve.numIntersection)||$e.vertexAlphas!==Qe||$e.vertexTangents!==je||$e.morphTargets!==Ze||$e.morphNormals!==Et||$e.morphColors!==Nt||$e.toneMapping!==kt||$e.morphTargetsCount!==vt)&&(bt=!0):(bt=!0,$e.__version=ne.version);let qn=$e.currentProgram;bt===!0&&(qn=ho(ne,Y,Z));let As=!1,Pn=!1,rl=!1,Wt=qn.getUniforms(),Ui=$e.uniforms;if(ge.useProgram(qn.program)&&(As=!0,Pn=!0,rl=!0),ne.id!==R&&(R=ne.id,Pn=!0),As||B!==I){ee.reverseDepthBuffer?(fe.copy(I.projectionMatrix),Wp(fe),Xp(fe),Wt.setValue(x,"projectionMatrix",fe)):Wt.setValue(x,"projectionMatrix",I.projectionMatrix),Wt.setValue(x,"viewMatrix",I.matrixWorldInverse);let Fn=Wt.map.cameraPosition;Fn!==void 0&&Fn.setValue(x,Ie.setFromMatrixPosition(I.matrixWorld)),ee.logarithmicDepthBuffer&&Wt.setValue(x,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Wt.setValue(x,"isOrthographic",I.isOrthographicCamera===!0),B!==I&&(B=I,Pn=!0,rl=!0)}if(Z.isSkinnedMesh){Wt.setOptional(x,Z,"bindMatrix"),Wt.setOptional(x,Z,"bindMatrixInverse");let Fn=Z.skeleton;Fn&&(Fn.boneTexture===null&&Fn.computeBoneTexture(),Wt.setValue(x,"boneTexture",Fn.boneTexture,L))}Z.isBatchedMesh&&(Wt.setOptional(x,Z,"batchingTexture"),Wt.setValue(x,"batchingTexture",Z._matricesTexture,L),Wt.setOptional(x,Z,"batchingIdTexture"),Wt.setValue(x,"batchingIdTexture",Z._indirectTexture,L),Wt.setOptional(x,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Wt.setValue(x,"batchingColorTexture",Z._colorsTexture,L));let ol=te.morphAttributes;if((ol.position!==void 0||ol.normal!==void 0||ol.color!==void 0)&&ke.update(Z,te,qn),(Pn||$e.receiveShadow!==Z.receiveShadow)&&($e.receiveShadow=Z.receiveShadow,Wt.setValue(x,"receiveShadow",Z.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(Ui.envMap.value=qe,Ui.flipEnvMap.value=qe.isCubeTexture&&qe.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&Y.environment!==null&&(Ui.envMapIntensity.value=Y.environmentIntensity),Pn&&(Wt.setValue(x,"toneMappingExposure",_.toneMappingExposure),$e.needsLights&&Gd(Ui,rl),Ae&&ne.fog===!0&&Se.refreshFogUniforms(Ui,Ae),Se.refreshMaterialUniforms(Ui,ne,N,D,m.state.transmissionRenderTarget[I.id]),Js.upload(x,Af($e),Ui,L)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(Js.upload(x,Af($e),Ui,L),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Wt.setValue(x,"center",Z.center),Wt.setValue(x,"modelViewMatrix",Z.modelViewMatrix),Wt.setValue(x,"normalMatrix",Z.normalMatrix),Wt.setValue(x,"modelMatrix",Z.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){let Fn=ne.uniformsGroups;for(let al=0,Wd=Fn.length;al<Wd;al++){let Pf=Fn[al];V.update(Pf,qn),V.bind(Pf,qn)}}return qn}function Gd(I,Y){I.ambientLightColor.needsUpdate=Y,I.lightProbe.needsUpdate=Y,I.directionalLights.needsUpdate=Y,I.directionalLightShadows.needsUpdate=Y,I.pointLights.needsUpdate=Y,I.pointLightShadows.needsUpdate=Y,I.spotLights.needsUpdate=Y,I.spotLightShadows.needsUpdate=Y,I.rectAreaLights.needsUpdate=Y,I.hemisphereLights.needsUpdate=Y}function Vd(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(I,Y,te){Ee.get(I.texture).__webglTexture=Y,Ee.get(I.depthTexture).__webglTexture=te;let ne=Ee.get(I);ne.__hasExternalTextures=!0,ne.__autoAllocateDepthBuffer=te===void 0,ne.__autoAllocateDepthBuffer||se.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ne.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,Y){let te=Ee.get(I);te.__webglFramebuffer=Y,te.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(I,Y=0,te=0){A=I,P=Y,S=te;let ne=!0,Z=null,Ae=!1,Be=!1;if(I){let qe=Ee.get(I);if(qe.__useDefaultFramebuffer!==void 0)ge.bindFramebuffer(x.FRAMEBUFFER,null),ne=!1;else if(qe.__webglFramebuffer===void 0)L.setupRenderTarget(I);else if(qe.__hasExternalTextures)L.rebindTextures(I,Ee.get(I.texture).__webglTexture,Ee.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Ze=I.depthTexture;if(qe.__boundDepthTexture!==Ze){if(Ze!==null&&Ee.has(Ze)&&(I.width!==Ze.image.width||I.height!==Ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(I)}}let Qe=I.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(Be=!0);let je=Ee.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(je[Y])?Z=je[Y][te]:Z=je[Y],Ae=!0):I.samples>0&&L.useMultisampledRTT(I)===!1?Z=Ee.get(I).__webglMultisampledFramebuffer:Array.isArray(je)?Z=je[te]:Z=je,v.copy(I.viewport),M.copy(I.scissor),O=I.scissorTest}else v.copy(G).multiplyScalar(N).floor(),M.copy(pe).multiplyScalar(N).floor(),O=F;if(ge.bindFramebuffer(x.FRAMEBUFFER,Z)&&ne&&ge.drawBuffers(I,Z),ge.viewport(v),ge.scissor(M),ge.setScissorTest(O),Ae){let qe=Ee.get(I.texture);x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_CUBE_MAP_POSITIVE_X+Y,qe.__webglTexture,te)}else if(Be){let qe=Ee.get(I.texture),Qe=Y||0;x.framebufferTextureLayer(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,qe.__webglTexture,te||0,Qe)}R=-1},this.readRenderTargetPixels=function(I,Y,te,ne,Z,Ae,Be){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=Ee.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Be!==void 0&&(Ye=Ye[Be]),Ye){ge.bindFramebuffer(x.FRAMEBUFFER,Ye);try{let qe=I.texture,Qe=qe.format,je=qe.type;if(!ee.textureFormatReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=I.width-ne&&te>=0&&te<=I.height-Z&&x.readPixels(Y,te,ne,Z,nt.convert(Qe),nt.convert(je),Ae)}finally{let qe=A!==null?Ee.get(A).__webglFramebuffer:null;ge.bindFramebuffer(x.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(I,Y,te,ne,Z,Ae,Be){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=Ee.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Be!==void 0&&(Ye=Ye[Be]),Ye){let qe=I.texture,Qe=qe.format,je=qe.type;if(!ee.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=I.width-ne&&te>=0&&te<=I.height-Z){ge.bindFramebuffer(x.FRAMEBUFFER,Ye);let Ze=x.createBuffer();x.bindBuffer(x.PIXEL_PACK_BUFFER,Ze),x.bufferData(x.PIXEL_PACK_BUFFER,Ae.byteLength,x.STREAM_READ),x.readPixels(Y,te,ne,Z,nt.convert(Qe),nt.convert(je),0);let Et=A!==null?Ee.get(A).__webglFramebuffer:null;ge.bindFramebuffer(x.FRAMEBUFFER,Et);let Nt=x.fenceSync(x.SYNC_GPU_COMMANDS_COMPLETE,0);return x.flush(),await Vp(x,Nt,4),x.bindBuffer(x.PIXEL_PACK_BUFFER,Ze),x.getBufferSubData(x.PIXEL_PACK_BUFFER,0,Ae),x.deleteBuffer(Ze),x.deleteSync(Nt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,Y=null,te=0){I.isTexture!==!0&&($o("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,I=arguments[1]);let ne=Math.pow(2,-te),Z=Math.floor(I.image.width*ne),Ae=Math.floor(I.image.height*ne),Be=Y!==null?Y.x:0,Ye=Y!==null?Y.y:0;L.setTexture2D(I,0),x.copyTexSubImage2D(x.TEXTURE_2D,te,0,0,Be,Ye,Z,Ae),ge.unbindTexture()},this.copyTextureToTexture=function(I,Y,te=null,ne=null,Z=0){I.isTexture!==!0&&($o("WebGLRenderer: copyTextureToTexture function signature has changed."),ne=arguments[0]||null,I=arguments[1],Y=arguments[2],Z=arguments[3]||0,te=null);let Ae,Be,Ye,qe,Qe,je;te!==null?(Ae=te.max.x-te.min.x,Be=te.max.y-te.min.y,Ye=te.min.x,qe=te.min.y):(Ae=I.image.width,Be=I.image.height,Ye=0,qe=0),ne!==null?(Qe=ne.x,je=ne.y):(Qe=0,je=0);let Ze=nt.convert(Y.format),Et=nt.convert(Y.type);L.setTexture2D(Y,0),x.pixelStorei(x.UNPACK_FLIP_Y_WEBGL,Y.flipY),x.pixelStorei(x.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),x.pixelStorei(x.UNPACK_ALIGNMENT,Y.unpackAlignment);let Nt=x.getParameter(x.UNPACK_ROW_LENGTH),kt=x.getParameter(x.UNPACK_IMAGE_HEIGHT),Cn=x.getParameter(x.UNPACK_SKIP_PIXELS),vt=x.getParameter(x.UNPACK_SKIP_ROWS),$e=x.getParameter(x.UNPACK_SKIP_IMAGES),ln=I.isCompressedTexture?I.mipmaps[Z]:I.image;x.pixelStorei(x.UNPACK_ROW_LENGTH,ln.width),x.pixelStorei(x.UNPACK_IMAGE_HEIGHT,ln.height),x.pixelStorei(x.UNPACK_SKIP_PIXELS,Ye),x.pixelStorei(x.UNPACK_SKIP_ROWS,qe),I.isDataTexture?x.texSubImage2D(x.TEXTURE_2D,Z,Qe,je,Ae,Be,Ze,Et,ln.data):I.isCompressedTexture?x.compressedTexSubImage2D(x.TEXTURE_2D,Z,Qe,je,ln.width,ln.height,Ze,ln.data):x.texSubImage2D(x.TEXTURE_2D,Z,Qe,je,Ae,Be,Ze,Et,ln),x.pixelStorei(x.UNPACK_ROW_LENGTH,Nt),x.pixelStorei(x.UNPACK_IMAGE_HEIGHT,kt),x.pixelStorei(x.UNPACK_SKIP_PIXELS,Cn),x.pixelStorei(x.UNPACK_SKIP_ROWS,vt),x.pixelStorei(x.UNPACK_SKIP_IMAGES,$e),Z===0&&Y.generateMipmaps&&x.generateMipmap(x.TEXTURE_2D),ge.unbindTexture()},this.copyTextureToTexture3D=function(I,Y,te=null,ne=null,Z=0){I.isTexture!==!0&&($o("WebGLRenderer: copyTextureToTexture3D function signature has changed."),te=arguments[0]||null,ne=arguments[1]||null,I=arguments[2],Y=arguments[3],Z=arguments[4]||0);let Ae,Be,Ye,qe,Qe,je,Ze,Et,Nt,kt=I.isCompressedTexture?I.mipmaps[Z]:I.image;te!==null?(Ae=te.max.x-te.min.x,Be=te.max.y-te.min.y,Ye=te.max.z-te.min.z,qe=te.min.x,Qe=te.min.y,je=te.min.z):(Ae=kt.width,Be=kt.height,Ye=kt.depth,qe=0,Qe=0,je=0),ne!==null?(Ze=ne.x,Et=ne.y,Nt=ne.z):(Ze=0,Et=0,Nt=0);let Cn=nt.convert(Y.format),vt=nt.convert(Y.type),$e;if(Y.isData3DTexture)L.setTexture3D(Y,0),$e=x.TEXTURE_3D;else if(Y.isDataArrayTexture||Y.isCompressedArrayTexture)L.setTexture2DArray(Y,0),$e=x.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}x.pixelStorei(x.UNPACK_FLIP_Y_WEBGL,Y.flipY),x.pixelStorei(x.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),x.pixelStorei(x.UNPACK_ALIGNMENT,Y.unpackAlignment);let ln=x.getParameter(x.UNPACK_ROW_LENGTH),bt=x.getParameter(x.UNPACK_IMAGE_HEIGHT),qn=x.getParameter(x.UNPACK_SKIP_PIXELS),As=x.getParameter(x.UNPACK_SKIP_ROWS),Pn=x.getParameter(x.UNPACK_SKIP_IMAGES);x.pixelStorei(x.UNPACK_ROW_LENGTH,kt.width),x.pixelStorei(x.UNPACK_IMAGE_HEIGHT,kt.height),x.pixelStorei(x.UNPACK_SKIP_PIXELS,qe),x.pixelStorei(x.UNPACK_SKIP_ROWS,Qe),x.pixelStorei(x.UNPACK_SKIP_IMAGES,je),I.isDataTexture||I.isData3DTexture?x.texSubImage3D($e,Z,Ze,Et,Nt,Ae,Be,Ye,Cn,vt,kt.data):Y.isCompressedArrayTexture?x.compressedTexSubImage3D($e,Z,Ze,Et,Nt,Ae,Be,Ye,Cn,kt.data):x.texSubImage3D($e,Z,Ze,Et,Nt,Ae,Be,Ye,Cn,vt,kt),x.pixelStorei(x.UNPACK_ROW_LENGTH,ln),x.pixelStorei(x.UNPACK_IMAGE_HEIGHT,bt),x.pixelStorei(x.UNPACK_SKIP_PIXELS,qn),x.pixelStorei(x.UNPACK_SKIP_ROWS,As),x.pixelStorei(x.UNPACK_SKIP_IMAGES,Pn),Z===0&&Y.generateMipmaps&&x.generateMipmap($e),ge.unbindTexture()},this.initRenderTarget=function(I){Ee.get(I).__webglFramebuffer===void 0&&L.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?L.setTextureCube(I,0):I.isData3DTexture?L.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?L.setTexture2DArray(I,0):L.setTexture2D(I,0),ge.unbindTexture()},this.resetState=function(){P=0,S=0,A=null,ge.reset(),Dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===wh?"display-p3":"srgb",t.unpackColorSpace=dt.workingColorSpace===Pa?"display-p3":"srgb"}},or=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},fa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Cc,this.updateRanges=[],this.version=0,this.uuid=fi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,o=this.stride;s<o;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},En=new T,zr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)En.fromBufferAttribute(this,t),En.applyMatrix4(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)En.fromBufferAttribute(this,t),En.applyNormalMatrix(e),this.setXYZ(t,En.x,En.y,En.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)En.fromBufferAttribute(this,t),En.transformDirection(e),this.setXYZ(t,En.x,En.y,En.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Qn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Mt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Qn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Qn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Qn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Qn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),i=Mt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),i=Mt(i,this.array),s=Mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),i=Mt(i,this.array),s=Mt(s,this.array),o=Mt(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=o,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return new cn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},kr=class extends ei{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Tr=new T,Ws=new T,Xs=new T,Ys=new ue,wr=new ue,fu=new lt,Do=new T,Rr=new T,No=new T,w0=new ue,Ol=new ue,R0=new ue,ua=class extends sn{constructor(e=new kr){if(super(),this.isSprite=!0,this.type="Sprite",Vs===void 0){Vs=new Pt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new fa(t,5);Vs.setIndex([0,1,2,0,2,3]),Vs.setAttribute("position",new zr(i,3,0,!1)),Vs.setAttribute("uv",new zr(i,2,3,!1))}this.geometry=Vs,this.material=e,this.center=new ue(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ws.setFromMatrixScale(this.matrixWorld),fu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Xs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ws.multiplyScalar(-Xs.z);let i=this.material.rotation,s,o;i!==0&&(o=Math.cos(i),s=Math.sin(i));let r=this.center;Uo(Do.set(-.5,-.5,0),Xs,r,Ws,s,o),Uo(Rr.set(.5,-.5,0),Xs,r,Ws,s,o),Uo(No.set(.5,.5,0),Xs,r,Ws,s,o),w0.set(0,0),Ol.set(1,0),R0.set(1,1);let a=e.ray.intersectTriangle(Do,Rr,No,!1,Tr);if(a===null&&(Uo(Rr.set(-.5,.5,0),Xs,r,Ws,s,o),Ol.set(0,1),a=e.ray.intersectTriangle(Do,No,Rr,!1,Tr),a===null))return;let c=e.ray.origin.distanceTo(Tr);c<e.near||c>e.far||t.push({distance:c,point:Tr.clone(),uv:Vi.getInterpolation(Tr,Do,Rr,No,w0,Ol,R0,new ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};Fr=class extends ei{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},da=new T,pa=new T,A0=new lt,Ar=new ms,Ho=new ps,Bl=new T,C0=new T,Yc=class extends sn{constructor(e=new Pt,t=new Fr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,o=t.count;s<o;s++)da.fromBufferAttribute(t,s-1),pa.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=da.distanceTo(pa);e.setAttribute("lineDistance",new et(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,o=e.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ho.copy(i.boundingSphere),Ho.applyMatrix4(s),Ho.radius+=o,e.ray.intersectsSphere(Ho)===!1)return;A0.copy(s).invert(),Ar.copy(e.ray).applyMatrix4(A0);let a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let d=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let y=d,m=p-1;y<m;y+=l){let g=h.getX(y),E=h.getX(y+1),_=Oo(this,e,Ar,c,g,E);_&&t.push(_)}if(this.isLineLoop){let y=h.getX(p-1),m=h.getX(d),g=Oo(this,e,Ar,c,y,m);g&&t.push(g)}}else{let d=Math.max(0,r.start),p=Math.min(u.count,r.start+r.count);for(let y=d,m=p-1;y<m;y+=l){let g=Oo(this,e,Ar,c,y,y+1);g&&t.push(g)}if(this.isLineLoop){let y=Oo(this,e,Ar,c,p-1,d);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};P0=new T,I0=new T,ma=class extends Yc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,o=t.count;s<o;s+=2)P0.fromBufferAttribute(t,s),I0.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+P0.distanceTo(I0);e.setAttribute("lineDistance",new et(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Gr=class extends ei{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},L0=new lt,qc=new ms,Bo=new ps,zo=new T,ga=class extends sn{constructor(e=new Pt,t=new Gr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,o=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Bo.copy(i.boundingSphere),Bo.applyMatrix4(s),Bo.radius+=o,e.ray.intersectsSphere(Bo)===!1)return;L0.copy(s).invert(),qc.copy(e.ray).applyMatrix4(L0);let a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,f=i.attributes.position;if(l!==null){let u=Math.max(0,r.start),d=Math.min(l.count,r.start+r.count);for(let p=u,y=d;p<y;p++){let m=l.getX(p);zo.fromBufferAttribute(f,m),D0(zo,m,c,s,e,t,this)}}else{let u=Math.max(0,r.start),d=Math.min(f.count,r.start+r.count);for(let p=u,y=d;p<y;p++)zo.fromBufferAttribute(f,p),D0(zo,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};Ai=class extends Nn{constructor(e,t,i,s,o,r,a,c,l){super(e,t,i,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),o=0;t.push(0);for(let r=1;r<=e;r++)i=this.getPoint(r/e),o+=i.distanceTo(s),t.push(o),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,o=i.length,r;t?r=t:r=e*i[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===r)return s/(o-1);let h=i[s],u=i[s+1]-h,d=(r-h)/u;return(s+d)/(o-1)}getTangent(e,t){let s=e-1e-4,o=e+1e-4;s<0&&(s=0),o>1&&(o=1);let r=this.getPoint(s),a=this.getPoint(o),c=t||(r.isVector2?new ue:new T);return c.copy(a).sub(r).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new T,s=[],o=[],r=[],a=new T,c=new lt;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new T)}o[0]=new T,r[0]=new T;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),u<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let d=1;d<=e;d++){if(o[d]=o[d-1].clone(),r[d]=r[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos($t(s[d-1].dot(s[d]),-1,1));o[d].applyMatrix4(c.makeRotationAxis(a,p))}r[d].crossVectors(s[d],o[d])}if(t===!0){let d=Math.acos($t(o[0].dot(o[e]),-1,1));d/=e,s[0].dot(a.crossVectors(o[0],o[e]))>0&&(d=-d);for(let p=1;p<=e;p++)o[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),r[p].crossVectors(s[p],o[p])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Vr=class extends Wn{constructor(e=0,t=0,i=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ue){let i=t,s=Math.PI*2,o=this.aEndAngle-this.aStartAngle,r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);let a=this.aStartAngle+e*o,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*h-d*f+this.aX,l=u*f+d*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Zc=class extends Vr{constructor(e,t,i,s,o,r){super(e,t,i,i,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}};ko=new T,zl=new Ch,kl=new Ch,Fl=new Ch,xn=class extends Wn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new T){let i=t,s=this.points,o=s.length,r=(o-(this.closed?0:1))*e,a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%o]:(ko.subVectors(s[0],s[1]).add(s[0]),l=ko);let f=s[a%o],u=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(ko.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=ko),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(f),d),y=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);y<1e-4&&(y=1),p<1e-4&&(p=y),m<1e-4&&(m=y),zl.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,p,y,m),kl.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,p,y,m),Fl.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,p,y,m)}else this.curveType==="catmullrom"&&(zl.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),kl.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),Fl.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return i.set(zl.calc(c),kl.calc(c),Fl.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new T().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};ya=class extends Wn{constructor(e=new ue,t=new ue,i=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ue){let i=t,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(Ur(e,s.x,o.x,r.x,a.x),Ur(e,s.y,o.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$c=class extends Wn{constructor(e=new T,t=new T,i=new T,s=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new T){let i=t,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return i.set(Ur(e,s.x,o.x,r.x,a.x),Ur(e,s.y,o.y,r.y,a.y),Ur(e,s.z,o.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_a=class extends Wn{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kc=class extends Wn{constructor(e=new T,t=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new T){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new T){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends Wn{constructor(e=new ue,t=new ue,i=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ue){let i=t,s=this.v0,o=this.v1,r=this.v2;return i.set(Nr(e,s.x,o.x,r.x),Nr(e,s.y,o.y,r.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},va=class extends Wn{constructor(e=new T,t=new T,i=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new T){let i=t,s=this.v0,o=this.v1,r=this.v2;return i.set(Nr(e,s.x,o.x,r.x),Nr(e,s.y,o.y,r.y),Nr(e,s.z,o.z,r.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ba=class extends Wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let i=t,s=this.points,o=(s.length-1)*e,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],h=s[r>s.length-2?s.length-1:r+1],f=s[r>s.length-3?s.length-1:r+2];return i.set(N0(a,c.x,l.x,h.x,f.x),N0(a,c.y,l.y,h.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ue().fromArray(s))}return this}},Ea=Object.freeze({__proto__:null,ArcCurve:Zc,CatmullRomCurve3:xn,CubicBezierCurve:ya,CubicBezierCurve3:$c,EllipseCurve:Vr,LineCurve:_a,LineCurve3:Kc,QuadraticBezierCurve:xa,QuadraticBezierCurve3:va,SplineCurve:ba}),Jc=class extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ea[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),o=0;for(;o<s.length;){if(s[o]>=i){let r=s[o]-i,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,t)}o++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,o=this.curves;s<o.length;s++){let r=o[s],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,c=r.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Ea[s.type]().fromJSON(s))}return this}},Wr=class extends Jc{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new _a(this.currentPoint.clone(),new ue(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let o=new xa(this.currentPoint.clone(),new ue(e,t),new ue(i,s));return this.curves.push(o),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,o,r){let a=new ya(this.currentPoint.clone(),new ue(e,t),new ue(i,s),new ue(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ba(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,o,r){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,o,r),this}absarc(e,t,i,s,o,r){return this.absellipse(e,t,i,i,s,o,r),this}ellipse(e,t,i,s,o,r,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,s,o,r,a,c),this}absellipse(e,t,i,s,o,r,a,c){let l=new Vr(e,t,i,s,o,r,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Qc=class n extends Pt{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=$t(s,0,Math.PI*2);let o=[],r=[],a=[],c=[],l=[],h=1/t,f=new T,u=new ue,d=new T,p=new T,y=new T,m=0,g=0;for(let E=0;E<=e.length-1;E++)switch(E){case 0:m=e[E+1].x-e[E].x,g=e[E+1].y-e[E].y,d.x=g*1,d.y=-m,d.z=g*0,y.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(y.x,y.y,y.z);break;default:m=e[E+1].x-e[E].x,g=e[E+1].y-e[E].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),c.push(d.x,d.y,d.z),y.copy(p)}for(let E=0;E<=t;E++){let _=i+E*h*s,b=Math.sin(_),P=Math.cos(_);for(let S=0;S<=e.length-1;S++){f.x=e[S].x*b,f.y=e[S].y,f.z=e[S].x*P,r.push(f.x,f.y,f.z),u.x=E/t,u.y=S/(e.length-1),a.push(u.x,u.y);let A=c[3*S+0]*b,R=c[3*S+1],B=c[3*S+0]*P;l.push(A,R,B)}}for(let E=0;E<t;E++)for(let _=0;_<e.length-1;_++){let b=_+E*e.length,P=b,S=b+e.length,A=b+e.length+1,R=b+1;o.push(P,S,R),o.push(A,R,S)}this.setIndex(o),this.setAttribute("position",new et(r,3)),this.setAttribute("uv",new et(a,2)),this.setAttribute("normal",new et(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Un=class n extends Qc{constructor(e=1,t=1,i=4,s=8){let o=new Wr;o.absarc(0,-t/2,e,Math.PI*1.5,0),o.absarc(0,t/2,e,0,Math.PI*.5),super(o.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},ar=class n extends Pt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let o=[],r=[],a=[],c=[],l=new T,h=new ue;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=i+f/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),r.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(r[u]/e+1)/2,h.y=(r[u+1]/e+1)/2,c.push(h.x,h.y)}for(let f=1;f<=t;f++)o.push(f,f+1,0);this.setIndex(o),this.setAttribute("position",new et(r,3)),this.setAttribute("normal",new et(a,3)),this.setAttribute("uv",new et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ve=class n extends Pt{constructor(e=1,t=1,i=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),o=Math.floor(o);let h=[],f=[],u=[],d=[],p=0,y=[],m=i/2,g=0;E(),r===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new et(f,3)),this.setAttribute("normal",new et(u,3)),this.setAttribute("uv",new et(d,2));function E(){let b=new T,P=new T,S=0,A=(t-e)/i;for(let R=0;R<=o;R++){let B=[],v=R/o,M=v*(t-e)+e;for(let O=0;O<=s;O++){let U=O/s,z=U*c+a,C=Math.sin(z),D=Math.cos(z);P.x=M*C,P.y=-v*i+m,P.z=M*D,f.push(P.x,P.y,P.z),b.set(C,A,D).normalize(),u.push(b.x,b.y,b.z),d.push(U,1-v),B.push(p++)}y.push(B)}for(let R=0;R<s;R++)for(let B=0;B<o;B++){let v=y[B][R],M=y[B+1][R],O=y[B+1][R+1],U=y[B][R+1];e>0&&(h.push(v,M,U),S+=3),t>0&&(h.push(M,O,U),S+=3)}l.addGroup(g,S,0),g+=S}function _(b){let P=p,S=new ue,A=new T,R=0,B=b===!0?e:t,v=b===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,m*v,0),u.push(0,v,0),d.push(.5,.5),p++;let M=p;for(let O=0;O<=s;O++){let z=O/s*c+a,C=Math.cos(z),D=Math.sin(z);A.x=B*D,A.y=m*v,A.z=B*C,f.push(A.x,A.y,A.z),u.push(0,v,0),S.x=C*.5+.5,S.y=D*.5*v+.5,d.push(S.x,S.y),p++}for(let O=0;O<s;O++){let U=P+O,z=M+O;b===!0?h.push(z,z+1,U):h.push(z+1,z,U),R+=3}l.addGroup(g,R,b===!0?1:2),g+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ci=class n extends Ve{constructor(e=1,t=1,i=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,e,t,i,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Zi=class extends Wr{constructor(e){super(e),this.uuid=fi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Wr().fromJSON(s))}return this}},Yy={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,o=uu(n,0,s,t,!0),r=[];if(!o||o.next===o.prev)return r;let a,c,l,h,f,u,d;if(i&&(o=Jy(n,e,o,t)),n.length>80*t){a=l=n[0],c=h=n[1];for(let p=t;p<s;p+=t)f=n[p],u=n[p+1],f<a&&(a=f),u<c&&(c=u),f>l&&(l=f),u>h&&(h=u);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return Xr(o,r,t,a,c,d,0),r}};Xi=class n{static area(e){let t=e.length,i=0;for(let s=t-1,o=0;o<t;s=o++)i+=e[s].x*e[o].y-e[o].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],o=[];H0(e),O0(i,e);let r=e.length;t.forEach(H0);for(let c=0;c<t.length;c++)s.push(r),r+=t[c].length,O0(i,t[c]);let a=Yy.triangulate(i,s);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}};Zr=class n extends Pt{constructor(e=new Zi([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];r(l)}this.setAttribute("position",new et(s,3)),this.setAttribute("uv",new et(o,2)),this.computeVertexNormals();function r(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:c_,_,b=!1,P,S,A,R;g&&(_=g.getSpacedPoints(h),b=!0,u=!1,P=g.computeFrenetFrames(h,!1),S=new T,A=new T,R=new T),u||(m=0,d=0,p=0,y=0);let B=a.extractPoints(l),v=B.shape,M=B.holes;if(!Xi.isClockWise(v)){v=v.reverse();for(let q=0,x=M.length;q<x;q++){let J=M[q];Xi.isClockWise(J)&&(M[q]=J.reverse())}}let U=Xi.triangulateShape(v,M),z=v;for(let q=0,x=M.length;q<x;q++){let J=M[q];v=v.concat(J)}function C(q,x,J){return x||console.error("THREE.ExtrudeGeometry: vec does not exist"),q.clone().addScaledVector(x,J)}let D=v.length,N=U.length;function H(q,x,J){let se,ee,ge,Le=q.x-x.x,Ee=q.y-x.y,L=J.x-q.x,w=J.y-q.y,$=Le*Le+Ee*Ee,ce=Le*w-Ee*L;if(Math.abs(ce)>Number.EPSILON){let me=Math.sqrt($),oe=Math.sqrt(L*L+w*w),be=x.x-Ee/me,Se=x.y+Le/me,Me=J.x-w/oe,Ke=J.y+L/oe,ve=((Me-be)*w-(Ke-Se)*L)/(Le*w-Ee*L);se=be+Le*ve-q.x,ee=Se+Ee*ve-q.y;let Ne=se*se+ee*ee;if(Ne<=2)return new ue(se,ee);ge=Math.sqrt(Ne/2)}else{let me=!1;Le>Number.EPSILON?L>Number.EPSILON&&(me=!0):Le<-Number.EPSILON?L<-Number.EPSILON&&(me=!0):Math.sign(Ee)===Math.sign(w)&&(me=!0),me?(se=-Ee,ee=Le,ge=Math.sqrt($)):(se=Le,ee=Ee,ge=Math.sqrt($/2))}return new ue(se/ge,ee/ge)}let K=[];for(let q=0,x=z.length,J=x-1,se=q+1;q<x;q++,J++,se++)J===x&&(J=0),se===x&&(se=0),K[q]=H(z[q],z[J],z[se]);let G=[],pe,F=K.concat();for(let q=0,x=M.length;q<x;q++){let J=M[q];pe=[];for(let se=0,ee=J.length,ge=ee-1,Le=se+1;se<ee;se++,ge++,Le++)ge===ee&&(ge=0),Le===ee&&(Le=0),pe[se]=H(J[se],J[ge],J[Le]);G.push(pe),F=F.concat(pe)}for(let q=0;q<m;q++){let x=q/m,J=d*Math.cos(x*Math.PI/2),se=p*Math.sin(x*Math.PI/2)+y;for(let ee=0,ge=z.length;ee<ge;ee++){let Le=C(z[ee],K[ee],se);j(Le.x,Le.y,-J)}for(let ee=0,ge=M.length;ee<ge;ee++){let Le=M[ee];pe=G[ee];for(let Ee=0,L=Le.length;Ee<L;Ee++){let w=C(Le[Ee],pe[Ee],se);j(w.x,w.y,-J)}}}let he=p+y;for(let q=0;q<D;q++){let x=u?C(v[q],F[q],he):v[q];b?(A.copy(P.normals[0]).multiplyScalar(x.x),S.copy(P.binormals[0]).multiplyScalar(x.y),R.copy(_[0]).add(A).add(S),j(R.x,R.y,R.z)):j(x.x,x.y,0)}for(let q=1;q<=h;q++)for(let x=0;x<D;x++){let J=u?C(v[x],F[x],he):v[x];b?(A.copy(P.normals[q]).multiplyScalar(J.x),S.copy(P.binormals[q]).multiplyScalar(J.y),R.copy(_[q]).add(A).add(S),j(R.x,R.y,R.z)):j(J.x,J.y,f/h*q)}for(let q=m-1;q>=0;q--){let x=q/m,J=d*Math.cos(x*Math.PI/2),se=p*Math.sin(x*Math.PI/2)+y;for(let ee=0,ge=z.length;ee<ge;ee++){let Le=C(z[ee],K[ee],se);j(Le.x,Le.y,f+J)}for(let ee=0,ge=M.length;ee<ge;ee++){let Le=M[ee];pe=G[ee];for(let Ee=0,L=Le.length;Ee<L;Ee++){let w=C(Le[Ee],pe[Ee],se);b?j(w.x,w.y+_[h-1].y,_[h-1].x+J):j(w.x,w.y,f+J)}}}X(),Q();function X(){let q=s.length/3;if(u){let x=0,J=D*x;for(let se=0;se<N;se++){let ee=U[se];Ie(ee[2]+J,ee[1]+J,ee[0]+J)}x=h+m*2,J=D*x;for(let se=0;se<N;se++){let ee=U[se];Ie(ee[0]+J,ee[1]+J,ee[2]+J)}}else{for(let x=0;x<N;x++){let J=U[x];Ie(J[2],J[1],J[0])}for(let x=0;x<N;x++){let J=U[x];Ie(J[0]+D*h,J[1]+D*h,J[2]+D*h)}}i.addGroup(q,s.length/3-q,0)}function Q(){let q=s.length/3,x=0;fe(z,x),x+=z.length;for(let J=0,se=M.length;J<se;J++){let ee=M[J];fe(ee,x),x+=ee.length}i.addGroup(q,s.length/3-q,1)}function fe(q,x){let J=q.length;for(;--J>=0;){let se=J,ee=J-1;ee<0&&(ee=q.length-1);for(let ge=0,Le=h+m*2;ge<Le;ge++){let Ee=D*ge,L=D*(ge+1),w=x+se+Ee,$=x+ee+Ee,ce=x+ee+L,me=x+se+L;W(w,$,ce,me)}}}function j(q,x,J){c.push(q),c.push(x),c.push(J)}function Ie(q,x,J){ie(q),ie(x),ie(J);let se=s.length/3,ee=E.generateTopUV(i,s,se-3,se-2,se-1);re(ee[0]),re(ee[1]),re(ee[2])}function W(q,x,J,se){ie(q),ie(x),ie(se),ie(x),ie(J),ie(se);let ee=s.length/3,ge=E.generateSideWallUV(i,s,ee-6,ee-3,ee-2,ee-1);re(ge[0]),re(ge[1]),re(ge[3]),re(ge[1]),re(ge[2]),re(ge[3])}function ie(q){s.push(c[q*3+0]),s.push(c[q*3+1]),s.push(c[q*3+2])}function re(q){o.push(q.x),o.push(q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return h_(t,i,e)}static fromJSON(e,t){let i=[];for(let o=0,r=e.shapes.length;o<r;o++){let a=t[e.shapes[o]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ea[s.type]().fromJSON(s)),new n(i,e.options)}},c_={generateTopUV:function(n,e,t,i,s){let o=e[t*3],r=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[s*3],h=e[s*3+1];return[new ue(o,r),new ue(a,c),new ue(l,h)]},generateSideWallUV:function(n,e,t,i,s,o){let r=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],h=e[i*3+1],f=e[i*3+2],u=e[s*3],d=e[s*3+1],p=e[s*3+2],y=e[o*3],m=e[o*3+1],g=e[o*3+2];return Math.abs(a-h)<Math.abs(r-l)?[new ue(r,1-c),new ue(l,1-f),new ue(u,1-p),new ue(y,1-g)]:[new ue(a,1-c),new ue(h,1-f),new ue(d,1-p),new ue(m,1-g)]}};Ma=class n extends Pt{constructor(e=new Zi([new ue(0,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],o=[],r=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new et(s,3)),this.setAttribute("normal",new et(o,3)),this.setAttribute("uv",new et(r,2));function l(h){let f=s.length/3,u=h.extractPoints(t),d=u.shape,p=u.holes;Xi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let E=p[m];Xi.isClockWise(E)===!0&&(p[m]=E.reverse())}let y=Xi.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let E=p[m];d=d.concat(E)}for(let m=0,g=d.length;m<g;m++){let E=d[m];s.push(E.x,E.y,0),o.push(0,0,1),r.push(E.x,E.y)}for(let m=0,g=y.length;m<g;m++){let E=y[m],_=E[0]+f,b=E[1]+f,P=E[2]+f;i.push(_,b,P),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return f_(t,e)}static fromJSON(e,t){let i=[];for(let s=0,o=e.shapes.length;s<o;s++){let r=t[e.shapes[s]];i.push(r)}return new n(i,e.curveSegments)}};ht=class n extends Pt{constructor(e=1,t=32,i=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(r+a,Math.PI),l=0,h=[],f=new T,u=new T,d=[],p=[],y=[],m=[];for(let g=0;g<=i;g++){let E=[],_=g/i,b=0;g===0&&r===0?b=.5/t:g===i&&c===Math.PI&&(b=-.5/t);for(let P=0;P<=t;P++){let S=P/t;f.x=-e*Math.cos(s+S*o)*Math.sin(r+_*a),f.y=e*Math.cos(r+_*a),f.z=e*Math.sin(s+S*o)*Math.sin(r+_*a),p.push(f.x,f.y,f.z),u.copy(f).normalize(),y.push(u.x,u.y,u.z),m.push(S+b,1-_),E.push(l++)}h.push(E)}for(let g=0;g<i;g++)for(let E=0;E<t;E++){let _=h[g][E+1],b=h[g][E],P=h[g+1][E],S=h[g+1][E+1];(g!==0||r>0)&&d.push(_,b,S),(g!==i-1||c<Math.PI)&&d.push(b,P,S)}this.setIndex(d),this.setAttribute("position",new et(p,3)),this.setAttribute("normal",new et(y,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},mt=class n extends Pt{constructor(e=1,t=.4,i=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:o},i=Math.floor(i),s=Math.floor(s);let r=[],a=[],c=[],l=[],h=new T,f=new T,u=new T;for(let d=0;d<=i;d++)for(let p=0;p<=s;p++){let y=p/s*o,m=d/i*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(y),f.y=(e+t*Math.cos(m))*Math.sin(y),f.z=t*Math.sin(m),a.push(f.x,f.y,f.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),u.subVectors(f,h).normalize(),c.push(u.x,u.y,u.z),l.push(p/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let p=1;p<=s;p++){let y=(s+1)*d+p-1,m=(s+1)*(d-1)+p-1,g=(s+1)*(d-1)+p,E=(s+1)*d+p;r.push(y,m,E),r.push(m,g,E)}this.setIndex(r),this.setAttribute("position",new et(a,3)),this.setAttribute("normal",new et(c,3)),this.setAttribute("uv",new et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Hn=class n extends Pt{constructor(e=new va(new T(-1,-1,0),new T(-1,1,0),new T(1,1,0)),t=64,i=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:o};let r=e.computeFrenetFrames(t,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let a=new T,c=new T,l=new ue,h=new T,f=[],u=[],d=[],p=[];y(),this.setIndex(p),this.setAttribute("position",new et(f,3)),this.setAttribute("normal",new et(u,3)),this.setAttribute("uv",new et(d,2));function y(){for(let _=0;_<t;_++)m(_);m(o===!1?t:0),E(),g()}function m(_){h=e.getPointAt(_/t,h);let b=r.normals[_],P=r.binormals[_];for(let S=0;S<=s;S++){let A=S/s*Math.PI*2,R=Math.sin(A),B=-Math.cos(A);c.x=B*b.x+R*P.x,c.y=B*b.y+R*P.y,c.z=B*b.z+R*P.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,f.push(a.x,a.y,a.z)}}function g(){for(let _=1;_<=t;_++)for(let b=1;b<=s;b++){let P=(s+1)*(_-1)+(b-1),S=(s+1)*_+(b-1),A=(s+1)*_+b,R=(s+1)*(_-1)+b;p.push(P,S,R),p.push(S,A,R)}}function E(){for(let _=0;_<=t;_++)for(let b=0;b<=s;b++)l.x=_/t,l.y=b/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Ea[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Sa=class extends ei{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new He(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}},Ta=class extends zt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},gt=class extends ei{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tu,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ti=class extends gt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ue(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $t(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};lr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],o=t[i-1];n:{e:{let r;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<o)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(o=s,s=t[++i],e<s)break e}r=t.length;break t}if(!(e>=o)){let a=t[1];e<a&&(i=2,o=a);for(let c=i-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=o,o=t[--i-1],e>=o)break e}r=i,i=0;break t}break n}for(;i<r;){let a=i+r>>>1;e<t[a]?r=a:i=a+1}if(s=t[i],o=t[i-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,o,s)}return this.interpolate_(i,o,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,o=e*s;for(let r=0;r!==s;++r)t[r]=i[o+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},th=class extends lr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nf,endingEnd:Nf}}intervalChanged_(e,t,i){let s=this.parameterPositions,o=e-2,r=e+1,a=s[o],c=s[r];if(a===void 0)switch(this.getSettings_().endingStart){case Uf:o=e,a=2*t-i;break;case Hf:o=s.length-2,a=t+s[o]-s[o+1];break;default:o=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Uf:r=e,c=2*i-t;break;case Hf:r=1,c=i+s[1]-s[0];break;default:r=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=o*h,this._offsetNext=r*h}interpolate_(e,t,i,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(i-t)/(s-t),y=p*p,m=y*p,g=-u*m+2*u*y-u*p,E=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*p+1,_=(-1-d)*m+(1.5+d)*y+.5*p,b=d*m-d*y;for(let P=0;P!==a;++P)o[P]=g*r[h+P]+E*r[l+P]+_*r[c+P]+b*r[f+P];return o}},nh=class extends lr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(s-t),f=1-h;for(let u=0;u!==a;++u)o[u]=r[l+u]*f+r[c+u]*h;return o}},ih=class extends lr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ni=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vo(t,this.TimeBufferType),this.values=Vo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Vo(e.times,Array),values:Vo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ih(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new nh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new th(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ko:t=this.InterpolantFactoryMethodDiscrete;break;case Ac:t=this.InterpolantFactoryMethodLinear;break;case cl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ko;case this.InterpolantFactoryMethodLinear:return Ac;case this.InterpolantFactoryMethodSmooth:return cl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,o=0,r=s-1;for(;o!==s&&i[o]<e;)++o;for(;r!==-1&&i[r]>t;)--r;if(++r,o!==0||r!==s){o>=r&&(r=Math.max(r,1),o=r-1);let a=this.getValueSize();this.times=i.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,o=i.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let a=0;a!==o;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(r!==null&&r>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,r),e=!1;break}r=c}if(s!==void 0&&u_(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===cl,o=e.length-1,r=1;for(let a=1;a<o;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let f=a*i,u=f-i,d=f+i;for(let p=0;p!==i;++p){let y=t[f+p];if(y!==t[u+p]||y!==t[d+p]){c=!0;break}}}if(c){if(a!==r){e[r]=e[a];let f=a*i,u=r*i;for(let d=0;d!==i;++d)t[u+d]=t[f+d]}++r}}if(o>0){e[r]=e[o];for(let a=o*i,c=r*i,l=0;l!==i;++l)t[c+l]=t[a+l];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=Ac;ys=class extends ni{constructor(e,t,i){super(e,t,i)}};ys.prototype.ValueTypeName="bool";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=Ko;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;sh=class extends ni{};sh.prototype.ValueTypeName="color";rh=class extends ni{};rh.prototype.ValueTypeName="number";oh=class extends lr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)nn.slerpFlat(o,0,r,l-a,r,l,c);return o}},wa=class extends ni{InterpolantFactoryMethodLinear(e){return new oh(this.times,this.values,this.getValueSize(),e)}};wa.prototype.ValueTypeName="quaternion";wa.prototype.InterpolantFactoryMethodSmooth=void 0;_s=class extends ni{constructor(e,t,i){super(e,t,i)}};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=Ko;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;ah=class extends ni{};ah.prototype.ValueTypeName="vector";lh=class{constructor(e,t,i){let s=this,o=!1,r=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){a++,o===!1&&s.onStart!==void 0&&s.onStart(h,r,a),o=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],p=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},d_=new lh,ch=class{constructor(e){this.manager=e!==void 0?e:d_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,o){i.load(e,s,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ch.DEFAULT_MATERIAL_NAME="__DEFAULT";$r=class extends sn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Kr=class extends $r{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Gl=new lt,B0=new T,z0=new T,Ra=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Br,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;B0.setFromMatrixPosition(e.matrixWorld),t.position.copy(B0),z0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(z0),t.updateMatrixWorld(),Gl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Gl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},k0=new lt,Cr=new T,Vl=new T,hh=class extends Ra{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ue(4,2),this._viewportCount=6,this._viewports=[new wt(2,1,1,1),new wt(0,1,1,1),new wt(3,1,1,1),new wt(1,1,1,1),new wt(3,0,1,1),new wt(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,o=e.distance||i.far;o!==i.far&&(i.far=o,i.updateProjectionMatrix()),Cr.setFromMatrixPosition(e.matrixWorld),i.position.copy(Cr),Vl.copy(i.position),Vl.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Vl),i.updateMatrixWorld(),s.makeTranslation(-Cr.x,-Cr.y,-Cr.z),k0.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(k0)}},$i=class extends $r{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new hh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},fh=class extends Ra{constructor(){super(new sr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xs=class extends $r{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new fh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},cr=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=F0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=F0();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};Ph="\\[\\]\\.:\\/",p_=new RegExp("["+Ph+"]","g"),Ih="[^"+Ph+"]",m_="[^"+Ph.replace("\\.","")+"]",g_=/((?:WC+[\/:])*)/.source.replace("WC",Ih),y_=/(WCOD+)?/.source.replace("WCOD",m_),__=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ih),x_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ih),v_=new RegExp("^"+g_+y_+__+x_+"$"),b_=["material","materials","bones","map"],uh=class{constructor(e,t,i){let s=i||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=i.length;s!==o;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ut=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(p_,"")}static parseTrackName(e){let t=v_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=i.nodeName.substring(s+1);b_.indexOf(o)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=o)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(o){for(let r=0;r<o.length;r++){let a=o[r];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,o=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[s];if(r===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=uh;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];qx=new Float32Array(1),Jr=class{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos($t(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Aa=class extends Ri{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:dh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=dh)});function jr(n){Ua.push(n)}function gu(n){for(let e of mu)e.uniforms.uTime.value=n+e.userData.offset}function rn(n=1){let e=n>>>0,t=()=>{e+=1831565813;let i=e;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return t.range=(i,s)=>i+(s-i)*t(),t.int=(i,s)=>Math.floor(i+(s-i+1)*t()),t.pick=i=>i[Math.floor(t()*i.length)],t.chance=i=>t()<i,t.sign=()=>t()<.5?-1:1,t}function eo(n,e,t){return Math.max(e,Math.min(t,n))}function _t(n,e=2.2){let t=new He(n).multiplyScalar(e);return new Rt({color:t,toneMapped:!1,fog:!0})}function xt(n,e={}){return new gt({color:n,roughness:.55,metalness:.25,...e})}function ur(n,e={}){let{intensity:t=1.85,additive:i=!1,opacity:s=1,flicker:o=.18,scan:r=.2,seed:a=Math.random()*100,depthWrite:c=!i,renderOrder:l=0}=e,h=new ue(n.image?.width||512,n.image?.height||512),f=new zt({uniforms:{uMap:{value:n},uTime:{value:0},uIntensity:{value:t*.68},uSeed:{value:a},uFlicker:{value:o},uScan:{value:r},uOpacity:{value:s},uAdditive:{value:i?1:0},uContentSize:{value:h}},vertexShader:E_,fragmentShader:M_,transparent:i,blending:i?hn:hi,depthWrite:c,depthTest:!0,side:pt,toneMapped:!1,fog:!1});return f.userData.offset=a%13*1.7,f.userData.baseIntensity=t*.68,f.userData.contentSize=h,f.renderOrder=l,mu.push(f),f}function Es(){if(fr)return fr;let n=document.createElement("canvas");n.width=256,n.height=256;let e=n.getContext("2d"),t=e.createRadialGradient(128,128,0,128,128,128);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.12,"rgba(255,255,255,0.82)"),t.addColorStop(.3,"rgba(255,255,255,0.35)"),t.addColorStop(.58,"rgba(255,255,255,0.09)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,256,256),fr=new Ai(n),fr.colorSpace=tn,fr.needsUpdate=!0,fr}function un(n,e=10,t=.5,i={}){let s=new kr({map:Es(),color:new He(n),transparent:!0,opacity:t,blending:hn,depthWrite:!1,depthTest:i.depthTest!==!1,toneMapped:!1,fog:!1}),o=new ua(s);return o.scale.set(e,e,1),Array.isArray(e)&&o.scale.set(e[0],e[1],1),o.renderOrder=i.renderOrder||3,o}function Lh(n,e,t){Na.subVectors(t,e);let i=Na.length();return n.position.copy(e).add(t).multiplyScalar(.5),n.quaternion.setFromUnitVectors(S_,Na.normalize()),i}function dr(n,e,t,i,s=6){let o=Na.subVectors(e,n).length(),r=new Un(t,Math.max(.02,o-t*2),4,s),a=new k(r,i);return Lh(a,n,e),a.frustumCulled=!0,a}function Ha(n,e){n.traverse(t=>{t.layers.set(e)})}var mu,Ua,Pe,E_,M_,fr,S_,Zx,Na,Ms=Ot(()=>{Xt();mu=[],Ua=[];Pe={cyan:3663615,ice:10155263,blue:3107839,pink:16728008,magenta:16720520,violet:9660159,amber:16757322,orange:16738870,red:16722493,green:5570480,white:14677759};E_=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,M_=`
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
`;fr=null;S_=new T(0,1,0),Zx=new T(0,0,1),Na=new T});function Xn(n,e,t,i,s,o){let r=2*Math.PI*s/4,a=Math.max(o-2*s,0),c=Math.PI/4;to.copy(e),to[i]=0,to.normalize();let l=.5*r/(r+a),h=1-to.angleTo(n)/c;return Math.sign(to[t])===1?h*l:a/(r+a)+l+l*(1-h)}var to,Re,no=Ot(()=>{Xt();to=new T;Re=class extends Ce{constructor(e=1,t=1,i=1,s=2,o=.1){if(s=s*2+1,o=Math.min(e/2,t/2,i/2,o),super(1,1,1,s,s,s),s===1)return;let r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;let a=new T,c=new T,l=new T(e,t,i).divideScalar(2).subScalar(o),h=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,d=h.length/6,p=new T,y=.5/s;for(let m=0,g=0;m<h.length;m+=3,g+=2)switch(a.fromArray(h,m),c.copy(a),c.x-=Math.sign(c.x)*y,c.y-=Math.sign(c.y)*y,c.z-=Math.sign(c.z)*y,c.normalize(),h[m+0]=l.x*Math.sign(a.x)+c.x*o,h[m+1]=l.y*Math.sign(a.y)+c.y*o,h[m+2]=l.z*Math.sign(a.z)+c.z*o,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/d)){case 0:p.set(1,0,0),u[g+0]=Xn(p,c,"z","y",o,i),u[g+1]=1-Xn(p,c,"y","z",o,t);break;case 1:p.set(-1,0,0),u[g+0]=1-Xn(p,c,"z","y",o,i),u[g+1]=1-Xn(p,c,"y","z",o,t);break;case 2:p.set(0,1,0),u[g+0]=1-Xn(p,c,"x","z",o,e),u[g+1]=Xn(p,c,"z","x",o,i);break;case 3:p.set(0,-1,0),u[g+0]=1-Xn(p,c,"x","z",o,e),u[g+1]=1-Xn(p,c,"z","x",o,i);break;case 4:p.set(0,0,1),u[g+0]=1-Xn(p,c,"x","y",o,e),u[g+1]=1-Xn(p,c,"y","x",o,t);break;case 5:p.set(0,0,-1),u[g+0]=Xn(p,c,"x","y",o,e),u[g+1]=1-Xn(p,c,"y","x",o,t);break}}}});function on(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),o={},r={},a=n[0].morphTargetsRelative,c=new Pt,l=0;for(let h=0;h<n.length;++h){let f=n[h],u=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.attributes[d]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.morphAttributes[d])}if(e){let d;if(t)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,f=[];for(let u=0;u<n.length;++u){let d=n[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=n[u].attributes.position.count}c.setIndex(f)}for(let h in o){let f=yu(o[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in r){let f=r[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let y=0;y<r[h].length;++y)d.push(r[h][y][u]);let p=yu(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function yu(n){let e,t,i,s=-1,o=0;for(let l=0;l<n.length;++l){let h=n[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*t}let r=new e(o),a=new cn(r,t,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let f=c/t;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<t;p++){let y=h.getComponent(u,p);a.setComponent(u+f,p,y)}}else r.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var io=Ot(()=>{Xt()});function ae(n,e){let t=n.replace("#",""),i=t.length===3?t.split("").map(a=>a+a).join(""):t,s=parseInt(i.slice(0,2),16),o=parseInt(i.slice(2,4),16),r=parseInt(i.slice(4,6),16);return`rgba(${s},${o},${r},${e})`}function Bn(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}function ct(n,e,t,i,s,o){let r=Math.min(o,Math.abs(i)/2,Math.abs(s)/2);n.beginPath(),n.moveTo(e+r,t),n.arcTo(e+i,t,e+i,t+s,r),n.arcTo(e+i,t+s,e,t+s,r),n.arcTo(e,t+s,e,t,r),n.arcTo(e,t,e+i,t,r),n.closePath()}function zn(n,e={}){let t=new Ai(n);return t.colorSpace=tn,t.anisotropy=Su,t.wrapS=e.wrapS??li,t.wrapT=e.wrapT??li,t.minFilter=Mi,t.magFilter=Dn,t.generateMipmaps=!0,t.needsUpdate=!0,t}function ye(n,e,t,i,s={}){let{size:o=22,font:r=Qi,weight:a=600,fill:c="#ffffff",align:l="left",baseline:h="middle",alpha:f=1,glow:u=null,glowBlur:d=12,spacing:p=0}=s;if(n.save(),n.globalAlpha=f,n.font=`${a} ${o}px ${r}`,n.textBaseline=h,n.fillStyle=c,u&&(n.shadowColor=u,n.shadowBlur=d),!p){n.textAlign=l,n.fillText(e,t,i),n.restore();return}let y=[...e],m=y.map(_=>n.measureText(_).width+p),g=m.reduce((_,b)=>_+b,0)-p,E=l==="center"?t-g/2:l==="right"?t-g:t;n.textAlign="left",y.forEach((_,b)=>{n.fillText(_,E,i),E+=m[b]}),n.restore()}function Dh(n,e,t,i,s,o={}){let{font:r=dn,weight:a=800,color:c="#ffffff",glow:l="#29e2ff",align:h="center",core:f="#ffffff",blur:u=s*.55,stroke:d=!1,strokeWidth:p=4}=o;n.save(),n.font=`${a} ${s}px ${r}`,n.textAlign=h,n.textBaseline="middle",n.lineJoin="round",n.shadowColor=l,n.shadowBlur=u,n.strokeStyle=l,n.fillStyle=l,d&&(n.lineWidth=p,n.strokeText(e,t,i)),n.fillText(e,t,i),n.shadowBlur=Math.max(4,u*.24),n.fillStyle=c,n.fillText(e,t,i),n.shadowBlur=0,n.fillStyle=f,n.globalAlpha=.32,n.fillText(e,t,i),n.restore()}function Oa(n,e,t,i,s,o={}){let r=n.createLinearGradient(0,0,e,t);r.addColorStop(0,"#030612"),r.addColorStop(.52,"#071026"),r.addColorStop(1,ae(i.c,.24)),n.fillStyle=r,n.fillRect(0,0,e,t),n.save(),n.globalAlpha=.07,n.strokeStyle=i.a,n.lineWidth=1;let a=o.grid||32;for(let c=a;c<e;c+=a)n.beginPath(),n.moveTo(c,0),n.lineTo(c,t),n.stroke();for(let c=a;c<t;c+=a)n.beginPath(),n.moveTo(0,c),n.lineTo(e,c),n.stroke();n.restore(),n.save();for(let c=0;c<46;c++){n.globalAlpha=s.range(.08,.36),n.fillStyle=s.chance(.5)?i.a:"#ffffff";let l=s.range(.8,2.2);n.fillRect(s.range(0,e),s.range(0,t),l,l)}n.restore()}function Ss(n,e,t,i,s=18,o=28,r=2){n.save(),n.strokeStyle=i,n.lineWidth=r,n.shadowColor=i,n.shadowBlur=8;let a=[[s,s,1,1],[e-s,s,-1,1],[s,t-s,1,-1],[e-s,t-s,-1,-1]];for(let[c,l,h,f]of a)n.beginPath(),n.moveTo(c+h*o,l),n.lineTo(c,l),n.lineTo(c,l+f*o),n.stroke();n.restore()}function Ru(n,e,t,i,s,o="#ffd35a",r="#0a0a10",a=18){n.save(),ct(n,e,t,i,s,3),n.clip(),n.fillStyle=r,n.fillRect(e,t,i,s),n.fillStyle=o;for(let c=-s;c<i+s;c+=a*2)n.beginPath(),n.moveTo(e+c,t+s),n.lineTo(e+c+s,t),n.lineTo(e+c+s+a,t),n.lineTo(e+c+a,t+s),n.closePath(),n.fill();n.restore()}function Au(n,e,t,i,s,o,r={}){let{light:a="rgba(255,255,255,0.28)",dark:c="rgba(0,0,0,0.55)",lineWidth:l=2}=r,h=l;n.save(),n.strokeStyle=c,n.lineWidth=h,ct(n,e,t,i,s,o),n.stroke(),n.strokeStyle=a,n.lineWidth=Math.max(1,h*.5),n.beginPath(),n.moveTo(e+o,t+h*.5),n.lineTo(e+i-o,t+h*.5),n.moveTo(e+h*.5,t+o),n.lineTo(e+h*.5,t+s-o),n.stroke(),n.strokeStyle="rgba(0,0,0,0.38)",n.beginPath(),n.moveTo(e+o,t+s-h*.5),n.lineTo(e+i-o,t+s-h*.5),n.moveTo(e+i-h*.5,t+o),n.lineTo(e+i-h*.5,t+s-o),n.stroke(),n.restore()}function Tt(n,e,t,i=3,s="rgba(165,205,240,0.75)"){n.save(),n.fillStyle="rgba(2,5,11,0.7)",n.beginPath(),n.arc(e,t,i*1.25,0,Math.PI*2),n.fill();let o=n.createRadialGradient(e-i*.45,t-i*.5,i*.08,e,t,i*1.05);o.addColorStop(0,"rgba(255,255,255,0.92)"),o.addColorStop(.35,s),o.addColorStop(.8,"rgba(48,76,112,0.9)"),o.addColorStop(1,"rgba(2,5,11,0.95)"),n.fillStyle=o,n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.fill(),n.strokeStyle="rgba(2,6,12,0.7)",n.lineWidth=Math.max(.8,i*.26),n.beginPath(),n.moveTo(e-i*.58,t-i*.2),n.lineTo(e+i*.58,t+i*.2),n.stroke(),n.restore()}function si(n,e,t,i={}){let{vertical:s=[1/3,2/3],horizontal:o=[],dark:r="rgba(0,0,0,0.26)",light:a="rgba(255,255,255,0.06)",width:c=1.4,inset:l=0}=i;n.save();for(let h of s){let f=e*h;n.fillStyle=r,n.fillRect(f,l,c,t-l*2),n.fillStyle=a,n.fillRect(f+c,l,1,t-l*2)}for(let h of o){let f=t*h;n.fillStyle=r,n.fillRect(l,f,e-l*2,c),n.fillStyle=a,n.fillRect(l,f+c,e-l*2,1)}n.restore()}function so(n,e,t,i,s={}){let{count:o=50,alpha:r=.1,area:a=[0,0,e,t]}=s,[c,l,h,f]=a;n.save();for(let u=0;u<o;u++){let d=c+i.range(0,h),p=l+i.range(0,f),y=i.range(.6,2.1);n.globalAlpha=i.range(.02,r),n.fillStyle=i.chance(.35)?"#ffffff":"#8fbfe8",n.fillRect(d,p,y,y*i.range(.6,1.4))}n.restore()}function Ts(n,e,t,i,s={}){let{streaks:o=14,drops:r=14,alpha:a=.16,color:c="#cdeeff",edge:l=.22}=s;n.save();for(let h=0;h<o;h++){let f=i.range(0,e);l>0&&i.chance(.65)&&(f=i.chance(.5)?i.range(0,e*l):i.range(e*(1-l),e));let u=i.range(-t*.08,t*.72),d=i.range(t*.1,t*.34),p=i.range(-e*.006,e*.006),y=n.createLinearGradient(f,u,f+p,u+d);y.addColorStop(0,ae(c,0)),y.addColorStop(.35+i()*.2,ae(c,i.range(a*.22,a))),y.addColorStop(1,ae(c,0)),n.fillStyle=y,n.fillRect(f,u,i.range(1.1,2.6),d)}for(let h=0;h<r;h++){let f=i.range(0,e),u=i.range(0,t);l>0&&i.chance(.6)&&(f=i.chance(.5)?i.range(0,e*l*1.3):i.range(e*(1-l*1.3),e),u=i.range(0,t));let d=i.range(1,3),p=n.createRadialGradient(f-d*.3,u-d*.35,0,f,u,d);p.addColorStop(0,ae("#ffffff",a*1.4)),p.addColorStop(.5,ae(c,a*.55)),p.addColorStop(1,ae(c,0)),n.fillStyle=p,n.beginPath(),n.arc(f,u,d,0,Math.PI*2),n.fill()}n.restore()}function Nh(n,e,t,i={}){let{alpha:s=.05,bands:o=2,start:r=.06,gap:a=.4,span:c=.16,lean:l=.14}=i;n.save(),n.globalCompositeOperation="screen";for(let h=0;h<o;h++){let f=e*(r+a*h),u=e*c,d=n.createLinearGradient(f,0,f+u,t);d.addColorStop(0,ae("#ffffff",s)),d.addColorStop(.45,ae("#bfe9ff",s*.42)),d.addColorStop(1,ae("#ffffff",0)),n.fillStyle=d,n.beginPath(),n.moveTo(f,0),n.lineTo(f+u,0),n.lineTo(f+u-e*l,t),n.lineTo(f-e*l,t),n.closePath(),n.fill()}n.restore()}function w_(n,e,t,i={}){let{alpha:s=.03,step:o=5,color:r="#02060f"}=i;n.save();for(let a=1;a<t;a+=o)n.globalAlpha=s*(a%(o*2)===1?1:.55),n.fillStyle=r,n.fillRect(0,a,e,1);n.restore()}function R_(n,e,t,i,s={}){let{count:o=2,alpha:r=.16,colors:a=["#35e9ff","#ff3fc8"],yMin:c=.28,yMax:l=.72}=s;n.save(),n.globalCompositeOperation="screen";for(let h=0;h<o;h++){let f=t*i.range(c,l),u=i.range(1,2.4),d=e*i.range(.05,.25),p=e*i.range(.32,.7);n.globalAlpha=r*i.range(.55,1),n.fillStyle=i.pick(a),n.fillRect(d,f,p,u)}n.restore()}function ji(n,e,t,i,s={}){let{sheen:o=.05,sheenBands:r=2,sheenSpan:a=.16,rain:c=.16,rainColor:l="#cdeeff",rainStreaks:h=14,rainDrops:f=14,rainEdge:u=.22,scan:d=.03,dust:p=48,dustAlpha:y=.1,bevelInset:m=7,bevelRadius:g=12,bevelLight:E="rgba(255,255,255,0.26)",bevelDark:_="rgba(0,0,0,0.55)",bevelWidth:b=2,screws:P=!0,screwTone:S="rgba(170,208,240,0.72)",screwSize:A=3,screwXs:R=[.28,.72],screwYs:B=[.5],microText:v="",microX:M=e/2,microY:O=t-m-8,microColor:U="rgba(206,234,255,0.44)",microSize:z=9.5,tears:C=0,tearColors:D=null}=s;if(o>0&&Nh(n,e,t,{alpha:o,bands:r,span:a}),c>0&&Ts(n,e,t,i,{streaks:h,drops:f,alpha:c,color:l,edge:u}),d>0&&w_(n,e,t,{alpha:d}),p>0&&so(n,e,t,i,{count:p,alpha:y}),C>0&&R_(n,e,t,i,{count:C,colors:D||void 0}),m>=0&&Au(n,m,m,e-m*2,t-m*2,g,{light:E,dark:_,lineWidth:b}),P){for(let N of R)Tt(n,e*N,m+4,A,S),Tt(n,e*N,t-m-4,A,S);for(let N of B)Tt(n,m+4,t*N,A,S),Tt(n,e-m-4,t*N,A,S)}v&&ye(n,v,M,O,{size:z,font:Qi,weight:600,fill:U,align:"center",baseline:"middle",spacing:1.4})}function Cu(n=0){let e=vu[n%vu.length],t=rn(900+n*31),i=512,s=16,o=16,r=i/s,a=i/o,c=Bn(i,i),l=c.getContext("2d"),h=l.createLinearGradient(0,0,0,i);h.addColorStop(0,e.bg),h.addColorStop(1,"#02050b"),l.fillStyle=h,l.fillRect(0,0,i,i),l.save();for(let u=0;u<46;u++)l.globalAlpha=t.range(.015,.055),l.fillStyle=t.chance(.55)?"#9fc4ff":"#000000",l.fillRect(t.range(0,i),t.range(0,i),t.range(.6,1.6),t.range(30,170));l.restore();for(let u=0;u<o;u++){let d=u*a;l.fillStyle="rgba(2,5,11,0.66)",l.fillRect(0,d,i,4),l.fillStyle="rgba(130,180,255,0.055)",l.fillRect(0,d+4,i,1.2),l.fillStyle="rgba(150,195,255,0.06)",l.fillRect(0,d-.8,i,.8),l.fillStyle="rgba(2,4,9,0.3)",l.fillRect(0,d+4,i,1.8)}for(let u=0;u<s;u++){let d=u*r;u%5===4&&t.chance(.35)?(l.fillStyle="rgba(4,8,16,0.86)",l.fillRect(d+1,0,r-2,i),l.fillStyle=ae(e.lit[0],.11),l.fillRect(d+r*.46,0,1.5,i),l.fillStyle="rgba(0,0,0,0.42)",l.fillRect(d+r-3.6,0,2.4,i),l.fillStyle=ae(e.lit[0],.16),l.fillRect(d+2.4,0,.9,i)):(l.fillStyle="rgba(4,7,14,0.68)",l.fillRect(d,0,2.2,i),l.fillStyle="rgba(140,185,255,0.08)",l.fillRect(d+2.2,0,.8,i))}l.save();for(let[u,d]of[[.125,.08],[.625,.05],[.875,.075]]){let p=Math.round(u*i)+.5;l.fillStyle="rgba(2,5,10,0.48)",l.fillRect(p-1.2,0,2.4,i),l.fillStyle=`rgba(150,195,255,${d})`,l.fillRect(p-.8,0,.7,i);for(let y=20;y<i;y+=64)l.fillStyle="rgba(4,9,17,0.62)",l.fillRect(p-2.4,y,4.8,2),l.fillStyle="rgba(160,205,255,0.1)",l.fillRect(p-2.4,y-1,4.8,.7)}l.restore();for(let u=0;u<o;u++)for(let d=0;d<s;d++){let p=d*r+5.2,y=u*a+7,m=r-10.4,g=a-12.5,E=l.createLinearGradient(p,y,p+m*.6,y+g);E.addColorStop(0,ae(e.lit[0],.075)),E.addColorStop(.45,e.off),E.addColorStop(1,"#040a15"),l.fillStyle=E,l.fillRect(p,y,m,g);let _=e.p;t.chance(.075)&&(_=.9);let b=t.chance(_),P=t.pick(e.lit),S=b?t.chance(.3)?"half":"full":"off";if(S==="off"){if(t.chance(.28)){let M=y+g*t.range(.55,.8);l.fillStyle="rgba(80,120,170,0.07)",l.fillRect(p+1,M,m-2,1.2),t.chance(.5)&&(l.fillStyle="rgba(3,7,14,0.52)",l.fillRect(p+1+t.range(1,7),M-t.range(3,7),t.range(4,9),t.range(3,7)))}t.chance(.16)&&(l.fillStyle="rgba(150,180,220,0.05)",l.fillRect(p+t.range(1,m-4),y+1,t.range(2,5),g-2)),t.chance(.4)&&(l.save(),l.globalAlpha=t.range(.05,.12),l.fillStyle="#cfe7ff",l.beginPath(),l.moveTo(p+m*.12,y),l.lineTo(p+m*.34,y),l.lineTo(p-m*.06,y+g),l.lineTo(p-m*.28,y+g),l.closePath(),l.fill(),l.restore()),t.chance(.12)&&(l.fillStyle="rgba(170,215,255,0.1)",l.fillRect(p+t.range(3,m-3),y+1,.8,t.range(4,g*.7))),l.fillStyle="rgba(2,5,11,0.55)",l.fillRect(p,y,m,1.4),l.fillRect(p,y,1.2,g),l.fillStyle="rgba(150,195,255,0.15)",l.fillRect(p,y+g,m,1),l.fillStyle="rgba(160,205,255,0.09)",l.fillRect(p+m,y,1,g);continue}let A=l.createLinearGradient(0,y,0,y+g),R=S==="half"?t.range(.34,.58):t.range(.62,.97),B=S==="half"?t.range(.1,.24):t.range(.24,.55);A.addColorStop(0,ae(P,R)),A.addColorStop(.55,ae(P,(R+B)*.5)),A.addColorStop(1,ae(P,B)),l.fillStyle=A,l.fillRect(p,y,m,g);let v=l.createLinearGradient(0,y+g*.32,0,y+g);if(v.addColorStop(0,"rgba(2,6,14,0)"),v.addColorStop(1,"rgba(2,6,14,0.42)"),l.fillStyle=v,l.fillRect(p,y+g*.32,m,g*.68),t.chance(.32)){let M=t.range(.16,.4),O=t.chance(.45)?t.range(.1,.3):0;l.save(),l.globalAlpha=.36,l.fillStyle=t.chance(.5)?"#030812":P,l.fillRect(p,y,m*M,g),O&&l.fillRect(p+m*(1-O),y,m*O,g),l.globalAlpha=.2,l.fillStyle="#000000";for(let U=0;U<3;U++)l.fillRect(p+m*M*(.24+U*.25),y,.9,g),O&&l.fillRect(p+m*(1-O*(.3+U*.25)),y,.9,g);l.restore()}if(t.chance(.36)){let M=t.range(.2,.68),O=y+.5,U=g*M;l.save(),l.globalAlpha=.34,l.fillStyle="rgba(3,7,15,0.8)",l.fillRect(p,O,m,U),l.globalAlpha=.24,l.fillStyle="#dfefff";let z=Math.max(2.4,U/t.range(5,8));for(let C=O+1;C<O+U;C+=z)l.fillRect(p+.6,C,m-1.2,.7);l.fillStyle="rgba(3,7,15,0.82)",l.fillRect(p+m-2.2,O,1.6,U+1),l.restore()}if(t.chance(.46)){let M=p+t.range(2.4,m-7),O=t.range(2.8,5.4),U=y+2.2,z=l.createRadialGradient(M+O/2,U,.5,M+O/2,U,m*.62);z.addColorStop(0,"rgba(255,255,255,0.3)"),z.addColorStop(.4,ae(P,S==="half"?.08:.14)),z.addColorStop(1,"rgba(0,0,0,0)"),l.fillStyle=z,l.fillRect(p,y,m,g*.72),l.fillStyle="rgba(255,255,255,0.76)",l.fillRect(M,U,O,1.4)}if(t.chance(.32)){let M=y+g*t.range(.66,.82),O=p+m*t.range(.08,.34),U=m*t.range(.32,.64);l.fillStyle="rgba(3,7,14,0.44)",l.fillRect(O,M,U,y+g-M+1),l.fillStyle="rgba(3,7,14,0.5)",l.fillRect(O+U*.12,M+1.2,U*.66,1.1),t.chance(.55)&&(l.fillStyle=ae(P,S==="half"?.4:.58),l.fillRect(O+U*t.range(.24,.6),M-t.range(2.6,5),3.4,2.6))}if(t.chance(.17)){let M=p+m*t.range(.16,.84),O=y+g*t.range(.4,.58),U=t.range(1.7,2.5);l.fillStyle="rgba(2,5,11,0.55)",l.beginPath(),l.arc(M,O,U,0,Math.PI*2),l.fill(),l.beginPath(),l.ellipse(M,O+U+(y+g-O)*.34,U*1.25,(y+g-O)*.34,0,0,Math.PI*2),l.fill(),l.fillRect(M-U*1.25,O+U,U*2.5,Math.max(0,y+g-O-U))}if(t.chance(.34)){let M=p+m*t.range(.36,.64);l.fillStyle="rgba(4,8,16,0.62)",l.fillRect(M,y,2.2,g),l.fillStyle="rgba(200,225,255,0.16)",l.fillRect(M+2.2,y,.8,g)}l.save(),l.globalAlpha=t.range(.07,.16),l.fillStyle="#e4f4ff",l.beginPath(),l.moveTo(p+m*.16,y),l.lineTo(p+m*.37,y),l.lineTo(p-m*.02,y+g),l.lineTo(p-m*.23,y+g),l.closePath(),l.fill(),l.restore(),l.fillStyle="rgba(2,5,11,0.55)",l.fillRect(p,y,m,1.4),l.fillRect(p,y,1.2,g),l.fillStyle="rgba(235,246,255,0.2)",l.fillRect(p,y,m,.7),l.fillRect(p+m,y,1,g),l.fillStyle="rgba(150,195,255,0.2)",l.fillRect(p,y+g,m,1)}for(let u=0;u<o;u++)for(let d=0;d<s;d++){let p=d*r+5.2,y=u*a+7,m=r-10.4,g=a-12.5;if(t.chance(.022)){let E=t.range(7,10.2),_=t.range(3.4,4.6),b=p+m*t.range(.36,.56),P=y+g+.7;l.fillStyle="rgba(2,5,10,0.58)",l.fillRect(b+.6,P+_,E,1.2);let S=l.createLinearGradient(b,P,b,P+_);S.addColorStop(0,"#16243a"),S.addColorStop(1,"#070e1a"),l.fillStyle=S,l.fillRect(b,P,E,_),l.strokeStyle="rgba(160,205,255,0.2)",l.lineWidth=.8,l.strokeRect(b+.4,P+.4,E-.8,_-.8),l.fillStyle="rgba(2,5,10,0.55)";for(let A=1;A<=2;A++)l.fillRect(b+1.2,P+_*.3*A,E-2.4,.6);l.fillStyle="rgba(140,190,255,0.16)",l.beginPath(),l.arc(b+E*.78,P+_*.5,_*.24,0,Math.PI*2),l.fill()}else if(t.chance(.014)){let E=t.range(3.8,5.2),_=p+m*t.range(.12,.78),b=y+g-.3;l.fillStyle="rgba(2,5,10,0.55)",l.fillRect(_+.4,b+2.6,E,1),l.fillStyle="#0d1a2b",l.fillRect(_,b,E,3),l.fillStyle="rgba(125,205,165,0.35)",l.beginPath(),l.ellipse(_+E*.32,b-1.6,1.8,3,-.5,0,Math.PI*2),l.fill(),l.beginPath(),l.ellipse(_+E*.68,b-1.1,1.5,2.5,.4,0,Math.PI*2),l.fill()}}for(let u=0;u<26;u++){let d=t.range(0,i),p=t.range(0,i*.9),y=t.range(12,64),m=l.createLinearGradient(0,p,0,p+y);m.addColorStop(0,"rgba(2,5,10,0.2)"),m.addColorStop(1,"rgba(2,5,10,0)"),l.fillStyle=m,l.fillRect(d,p,t.range(.9,2.2),y)}let f=l.createLinearGradient(0,0,i,i);return f.addColorStop(0,"rgba(52,127,255,0.06)"),f.addColorStop(.45,"rgba(0,0,0,0)"),f.addColorStop(.8,"rgba(255,76,208,0.035)"),l.fillStyle=f,l.fillRect(0,0,i,i),l.save(),l.globalCompositeOperation="screen",l.globalAlpha=.035,l.fillStyle="#6fdcff",l.beginPath(),l.moveTo(i*.05,0),l.lineTo(i*.18,0),l.lineTo(i*.02,i),l.lineTo(0,i),l.lineTo(0,i*.2),l.closePath(),l.fill(),l.fillStyle="#ff6ad5",l.beginPath(),l.moveTo(i*.78,0),l.lineTo(i*.86,0),l.lineTo(i*.98,i),l.lineTo(i*.9,i),l.closePath(),l.fill(),l.restore(),Ts(l,i,i,t,{streaks:22,drops:18,alpha:.13,color:"#bfe6ff",edge:.3}),so(l,i,i,t,{count:70,alpha:.08}),zn(c,{wrapS:qi,wrapT:qi})}function bu(n,e,t,i,s){Oa(n,e,t,i,s),si(n,e,t,{vertical:[1/3,2/3],horizontal:[.5],dark:"rgba(0,0,0,0.24)",light:"rgba(255,255,255,0.055)"});let o=e*.5,r=t*.43,a=e*.375;n.save(),n.strokeStyle=ae(i.b,.12),n.lineWidth=34,n.beginPath(),n.arc(o,r,a*1.2,0,Math.PI*2),n.stroke();let c=[{r:a,color:i.a,lw:24,from:-1.25,to:1.95},{r:a*.83,color:i.b,lw:17,from:.75,to:3.75},{r:a*.67,color:i.d,lw:12,from:-.3,to:2.5},{r:a*.52,color:i.c,lw:26,from:2.9,to:5.7}];for(let h of c)n.strokeStyle=h.color,n.lineWidth=h.lw,n.shadowColor=h.color,n.shadowBlur=24,n.beginPath(),n.arc(o,r,h.r,h.from,h.to),n.stroke(),n.shadowBlur=0,n.strokeStyle=ae("#ffffff",.28),n.lineWidth=Math.max(2,h.lw*.14),n.beginPath(),n.arc(o,r,h.r,h.from+.05,h.to-.05),n.stroke(),n.strokeStyle=ae("#ffffff",.5),n.lineWidth=Math.max(1.2,h.lw*.08),n.beginPath(),n.arc(o,r,h.r+h.lw*.18,h.from+.18,h.from+.55),n.stroke(),n.strokeStyle=ae(h.color===i.b?i.a:i.b,.22),n.lineWidth=Math.max(1.5,h.lw*.12),n.beginPath(),n.arc(o,r,h.r-h.lw*.46,h.from+.3,h.to-.2),n.stroke();let l=n.createRadialGradient(o-30,r-36,6,o,r,a*.36);l.addColorStop(0,"#ffffff"),l.addColorStop(.22,i.a),l.addColorStop(.7,i.c),l.addColorStop(1,"#12072b"),n.fillStyle=l,n.shadowColor=i.a,n.shadowBlur=30,n.beginPath(),n.arc(o,r,a*.34,0,Math.PI*2),n.fill(),n.shadowBlur=0,n.fillStyle="#03060f",n.beginPath(),n.arc(o,r,a*.19,0,Math.PI*2),n.fill(),n.fillStyle=i.b,n.beginPath(),n.arc(o+a*.03,r-a*.035,a*.085,0,Math.PI*2),n.fill(),n.fillStyle="#ffffff",n.beginPath(),n.arc(o-a*.02,r-a*.09,a*.028,0,Math.PI*2),n.fill(),n.globalCompositeOperation="destination-out";for(let[h,f]of[[r-a*.96,9],[r+a*.96,9]])n.fillStyle="rgba(0,0,0,0.9)",n.fillRect(o-a*1.15,h-f/2,a*2.3,f);n.restore(),n.save(),n.strokeStyle=ae(i.d,.7),n.lineWidth=2;for(let h=0;h<16;h++){let f=h/16*Math.PI*2,u=a*1.055,d=a*(h%4===0?1.14:1.105);n.beginPath(),n.moveTo(o+Math.cos(f)*u,r+Math.sin(f)*u),n.lineTo(o+Math.cos(f)*d,r+Math.sin(f)*d),n.stroke()}n.restore(),ye(n,"NEO\u2014VISION",26,28,{size:17,fill:ae("#dcf4ff",.86),spacing:2.4}),ye(n,"SYNC / 88.4",e-26,28,{size:15,fill:i.a,align:"right",spacing:1.6}),ye(n,"ALL EYES ON THE NIGHT",o,t-62,{size:27,weight:700,font:dn,fill:"#f4fcff",align:"center",spacing:2.6,glow:i.a,glowBlur:12}),ye(n,"\u89C6\u7EBF \xB7 \u6C38\u4E0D\u95ED\u773C",o,t-30,{size:15,font:Ht,fill:i.b,align:"center",spacing:5}),ji(n,e,t,s,{microText:"SER.08 / A-04 \xB7 REV.C",microY:t-15,tears:2,tearColors:[i.a,i.b],sheenSpan:.18}),Ss(n,e,t,ae(i.a,.8),16,24,2)}function A_(n,e,t,i,s){Oa(n,e,t,i,s),si(n,e,t,{vertical:[.25,.5,.75],horizontal:[.22,.8],dark:"rgba(0,0,0,0.22)",light:"rgba(255,255,255,0.05)"});let o=e*.5,r=t*.44;n.save(),n.translate(o,r);let a=n.createRadialGradient(0,0,10,0,0,e*.52);a.addColorStop(0,ae(i.a,.34)),a.addColorStop(.55,ae(i.c,.12)),a.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=a,n.fillRect(-e,-t,e*2,t*2),n.rotate(Math.PI/4);let c=[[e*.33,i.a,16,0],[e*.265,i.b,11,0],[e*.2,i.d,8,0],[e*.13,i.c,20,1]];for(let[l,h,f,u]of c){if(u){let d=n.createLinearGradient(-l,-l,l,l);d.addColorStop(0,i.c),d.addColorStop(.5,i.a),d.addColorStop(1,"#11051f"),n.fillStyle=d,n.shadowColor=i.a,n.shadowBlur=26,n.fillRect(-l,-l,l*2,l*2),n.shadowBlur=0}n.strokeStyle=h,n.lineWidth=f,n.shadowColor=h,n.shadowBlur=18,n.strokeRect(-l,-l,l*2,l*2),n.shadowBlur=0,n.strokeStyle=ae("#ffffff",.2),n.lineWidth=Math.max(1.2,f*.16),n.strokeRect(-l+f*.38,-l+f*.38,l*2-f*.76,l*2-f*.76)}n.fillStyle="#030713",n.fillRect(-e*.075,-e*.075,e*.15,e*.15),n.rotate(-Math.PI/4),Dh(n,"N",0,2,64,{color:"#ffffff",glow:i.a,blur:16,weight:800}),n.restore(),n.save(),n.beginPath(),n.moveTo(o,r-e*.33),n.lineTo(o+e*.33,r),n.lineTo(o,r+e*.33),n.lineTo(o-e*.33,r),n.closePath(),n.clip(),n.globalAlpha=.22,n.fillStyle="#020612";for(let l=-t;l<e*2;l+=16)n.fillRect(l,0,4,t);n.restore(),ye(n,"DIAMOND",26,30,{size:17,fill:ae("#e8f7ff",.82),spacing:2.2}),ye(n,"S/08",e-26,30,{size:15,fill:i.b,align:"right",spacing:1.8}),ye(n,"NOVA INDUSTRIES",o,t-64,{size:28,weight:700,font:dn,fill:"#f4fcff",align:"center",spacing:3,glow:i.a,glowBlur:12}),ye(n,"\u672A \u6765 \u80FD \u6E90 \xB7 \u70B9 \u4EAE \u6C38 \u591C",o,t-30,{size:15,font:Ht,fill:i.a,align:"center",spacing:4}),ji(n,e,t,s,{microText:"NOVA / N-08 \xB7 OPTICAL",microY:t-15,tears:2,tearColors:[i.a,i.c]}),Ss(n,e,t,ae(i.a,.72),16,24,2)}function Eu(n,e,t,i,s,o){let r=s.pick(Tu).slice(0,s.chance(.55)?2:3);if(n.save(),o===0){let a=n.createLinearGradient(0,0,e*.35,t);a.addColorStop(0,i.b),a.addColorStop(.43,i.a),a.addColorStop(1,i.c),n.fillStyle=a,n.fillRect(0,0,e,t),si(n,e,t,{vertical:[1/3,2/3],dark:"rgba(3,8,20,0.1)",light:"rgba(255,255,255,0.14)"}),n.globalAlpha=.92,n.fillStyle=i.ink,n.beginPath(),n.moveTo(0,t*.88),n.lineTo(e,t*.76),n.lineTo(e,t),n.lineTo(0,t),n.closePath(),n.fill(),n.globalAlpha=.16,n.fillStyle="#ffffff",n.beginPath(),n.moveTo(0,0),n.lineTo(e*.64,0),n.lineTo(0,t*.54),n.closePath(),n.fill(),n.globalAlpha=.15,n.strokeStyle="#ffffff",n.lineWidth=2;for(let f=0;f<9;f++)n.beginPath(),n.arc(e*.88,t*.15,30+f*30,.2,1.5),n.stroke();n.globalAlpha=1,n.fillStyle=i.ink,n.fillRect(0,0,e,96),ye(n,`CITY LIGHT / ${String(s.int(1,99)).padStart(2,"0")}`,24,34,{size:16,fill:i.a,spacing:2}),ye(n,"2088",e-24,34,{size:16,fill:ae("#ffffff",.8),align:"right",spacing:3}),n.fillStyle=ae(i.a,.7),n.fillRect(24,66,e-48,2);let c=[...r],h=(t-176)/c.length;n.fillStyle=i.ink,n.textAlign="center",n.textBaseline="middle",n.font=`900 ${Math.min(206,h*.86)}px ${Ht}`,c.forEach((f,u)=>{let d=118+h*(u+.46);n.save(),n.shadowColor=ae("#ffffff",.76),n.shadowBlur=10,n.fillStyle=i.ink,n.fillText(f,e*.5,d),n.restore(),n.save(),n.globalAlpha=.28,n.fillStyle="#ffffff",n.fillText(f,e*.5,d-3),n.restore()}),ye(n,"24H \xB7 OPEN",24,t-26,{size:16,fill:i.a,spacing:2.4}),ye(n,"NO. 08",e-24,t-26,{size:16,fill:ae("#ffffff",.75),align:"right",spacing:2.4}),ji(n,e,t,s,{bevelInset:9,bevelRadius:16,bevelLight:"rgba(255,255,255,0.5)",bevelDark:"rgba(2,6,16,0.55)",screwTone:"rgba(255,255,255,0.55)",screwXs:[.36,.64],sheen:.075,rain:.14,rainStreaks:18,rainDrops:16,scan:.024,dust:58,dustAlpha:.09,microText:`UNIT ${String(s.int(1,99)).padStart(2,"0")} / 24H \xB7 OPEN`,microY:82,microColor:"rgba(220,240,255,0.55)"}),Ss(n,e,t,ae(i.ink,.8),14,22,2)}else{Oa(n,e,t,i,s,{grid:36}),si(n,e,t,{vertical:[.333,.667],horizontal:[.33,.66],dark:"rgba(0,0,0,0.22)",light:"rgba(255,255,255,0.05)"});let a=n.createRadialGradient(e*.5,t*.42,20,e*.5,t*.5,t*.56);a.addColorStop(0,ae(i.c,.28)),a.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=a,n.fillRect(0,0,e,t),n.strokeStyle=ae(i.a,.72),n.lineWidth=4,ct(n,26,26,e-52,t-52,26),n.shadowColor=i.a,n.shadowBlur=16,n.stroke(),n.shadowBlur=0,n.strokeStyle=ae("#ffffff",.18),n.lineWidth=1.5,ct(n,36,36,e-72,t-72,20),n.stroke(),ye(n,"OPEN ALL NIGHT",e*.5,74,{size:17,fill:ae("#e8f8ff",.82),align:"center",spacing:3}),ye(n,"01 \u2014 99",e*.5,102,{size:13,fill:i.b,align:"center",spacing:3});let c=[...r],l=148,f=(t-118-l)/c.length,u=Math.min(188,f*.82);c.forEach((d,p)=>{let y=l+f*(p+.47),m=n.createLinearGradient(0,y-u/2,0,y+u/2);m.addColorStop(0,"#ffffff"),m.addColorStop(.35,i.a),m.addColorStop(.65,i.a),m.addColorStop(1,i.c),n.save(),n.font=`900 ${u}px ${Ht}`,n.textAlign="center",n.textBaseline="middle",n.lineJoin="round",n.shadowColor=i.a,n.shadowBlur=26,n.fillStyle=i.a,n.fillText(d,e*.5,y),n.shadowBlur=0,n.strokeStyle=ae("#ffffff",.86),n.lineWidth=2.5,n.strokeText(d,e*.5,y),n.fillStyle=m,n.globalAlpha=.92,n.fillText(d,e*.5,y),n.restore()}),n.fillStyle=i.b,n.fillRect(e*.5-44,t-100,88,3),ye(n,"NIGHT CITY SIGNAL",e*.5,t-74,{size:14,fill:ae("#e6f8ff",.8),align:"center",spacing:2.6}),ye(n,"24H",e*.5,t-49,{size:20,fill:i.b,align:"center",spacing:6}),ji(n,e,t,s,{bevelInset:10,bevelRadius:18,sheen:.055,rain:.18,rainStreaks:16,scan:.03,dust:56,dustAlpha:.09,microText:"SIGNAL UNIT 08 / DARK MODE",tears:2,tearColors:[i.a,i.b]}),Ss(n,e,t,ae(i.b,.8),42,18,2)}n.restore()}function C_(n,e,t,i,s){let o=s.pick(T_),r=s.chance(.5);n.save();let a=n.createLinearGradient(0,0,e,t*.6);a.addColorStop(0,"#030614"),a.addColorStop(.55,"#08102a"),a.addColorStop(1,ae(i.c,.36)),n.fillStyle=a,n.fillRect(0,0,e,t),si(n,e,t,{vertical:[.25,.5,.75],horizontal:[.55],dark:"rgba(0,0,0,0.22)",light:"rgba(255,255,255,0.05)"});let c=r?e*.2:e*.8,l=t*.48,h=t*.42,f=n.createLinearGradient(0,l-h,0,l+h);f.addColorStop(0,i.b),f.addColorStop(.45,i.a),f.addColorStop(1,ae(i.c,.28)),n.save(),n.globalAlpha=.9,n.fillStyle=f,n.shadowColor=i.b,n.shadowBlur=40,n.beginPath(),n.arc(c,l,h,0,Math.PI*2),n.fill(),n.restore(),n.save(),n.strokeStyle=ae("#ffffff",.35),n.lineWidth=3,n.beginPath(),n.arc(c,l,h*.97,Math.PI*1.08,Math.PI*1.5),n.stroke(),n.strokeStyle=ae(i.d,.28),n.lineWidth=2,n.beginPath(),n.arc(c,l,h*.78,0,Math.PI*2),n.stroke(),n.restore(),n.save(),n.fillStyle="#050a1a";for(let p=0;p<7;p++){let y=l-h*.15+p*(h*.2);n.globalAlpha=.2+p*.09,n.fillRect(c-h*1.1,y,h*2.2,4+p*1.4)}n.restore(),n.save(),n.globalAlpha=.16,n.strokeStyle=i.a,n.lineWidth=1.2;for(let p=0;p<12;p++)n.beginPath(),n.moveTo(p*(e/11),t),n.lineTo(e*.5+(p-5.5)*34,t*.62),n.stroke();for(let p=0;p<4;p++){let y=t*.64+p*t*.045+p*p*t*.018;n.beginPath(),n.moveTo(0,y),n.lineTo(e,y),n.stroke()}n.restore();let u=r?e*.57:e*.045,d="left";n.save(),n.transform(1,0,-.1,1,0,0),ye(n,o[0],u+22,t*.35,{size:t*.42,font:dn,weight:800,fill:"#f6fcff",align:d,spacing:3,glow:i.a,glowBlur:22}),ye(n,o[1],u+34,t*.68,{size:t*.42,font:dn,weight:800,fill:i.b,align:d,spacing:3,glow:i.b,glowBlur:18}),n.restore(),n.fillStyle=ae("#02050f",.72),n.fillRect(0,0,e,44),n.fillStyle=ae(i.a,.16),n.fillRect(0,44,e,1.5),n.fillStyle="rgba(0,0,0,0.32)",n.fillRect(0,45.5,e,1.5),ye(n,`NEON DISTRICT / BROADCAST ${String(s.int(10,99))}`,28,23,{size:16,fill:ae("#e7f7ff",.82),spacing:2.4}),ye(n,"\u6C38\u591C\u76F4\u64AD",e-28,23,{size:16,font:Ht,fill:i.a,align:"right",spacing:4}),Ru(n,0,t-24,e,24,i.a,"#050a16",22),ji(n,e,t,s,{sheen:.05,sheenBands:2,sheenSpan:.14,rain:.16,rainStreaks:18,rainDrops:18,scan:.028,dust:70,dustAlpha:.09,bevelInset:7,bevelRadius:12,screwXs:[.035,.965],screwYs:[.5],microText:"BROADCAST RELAY 08 // 24H",microY:23,microColor:"rgba(226,246,255,0.5)",tears:2,tearColors:[i.a,i.b]}),n.restore()}function P_(n,e,t,i,s){let o=[i.a,i.c,i.b,"#ffffff",i.d];n.fillStyle="#040713",n.fillRect(0,0,e,t),n.save(),n.translate(e/2,t/2),n.rotate(-Math.PI/4);let r=e*1.5,a=34;for(let c=-r;c<r;c+=a*2)n.fillStyle=s.pick(o),n.fillRect(c,-r,a,r*2);n.fillStyle="rgba(255,255,255,0.16)";for(let c=-r;c<r;c+=a*2)n.fillRect(c,-r,1.6,r*2);n.fillStyle="rgba(3,6,14,0.85)";for(let c=-r;c<r;c+=a*5)n.fillRect(c+a*3.4,-r,a*.7,r*2);n.restore(),si(n,e,t,{vertical:[.333,.667],horizontal:[.33,.67],dark:"rgba(2,5,11,0.24)",light:"rgba(255,255,255,0.07)"}),n.save(),n.fillStyle="#040814",ct(n,e*.09,t*.33,e*.82,t*.34,10),n.fill(),n.strokeStyle=i.a,n.lineWidth=4,n.shadowColor=i.a,n.shadowBlur=18,ct(n,e*.09,t*.33,e*.82,t*.34,10),n.stroke(),n.shadowBlur=0,n.strokeStyle=ae("#ffffff",.2),n.lineWidth=1.6,ct(n,e*.09+11,t*.33+9,e*.82-22,t*.34-18,6),n.stroke(),n.restore();for(let[c,l]of[[e*.09+19,t*.33+18],[e*.91-19,t*.33+18],[e*.09+19,t*.67-18],[e*.91-19,t*.67-18]])Tt(n,c,l,2.6,"rgba(170,208,240,0.6)");Dh(n,s.chance(.5)?"NEO//08":"24H",e*.5,t*.46,88,{color:"#ffffff",glow:i.a,blur:26}),ye(n,"MEGA CITY MEDIA",e*.5,t*.59,{size:20,fill:i.b,align:"center",spacing:4}),ye(n,"\u9713\u8679\u4E4B\u4E0B \xB7 \u7686\u53EF\u62B5\u8FBE",e*.5,t*.94,{size:20,font:Ht,fill:"#f1fbff",align:"center",spacing:6,glow:i.a,glowBlur:10}),ye(n,"01",26,30,{size:16,fill:ae("#ffffff",.7),spacing:2}),ye(n,"S/08",e-26,30,{size:16,fill:ae("#ffffff",.7),align:"right",spacing:2}),ji(n,e,t,s,{microText:"CH.08 / 24H \xB7 NO SIGNAL LOST",microY:15,microSize:9,tears:2,tearColors:[i.a,i.b],rainStreaks:16,rainDrops:16})}function I_(n,e,t,i,s){Oa(n,e,t,i,s,{grid:24}),si(n,e,t,{vertical:[.25,.5,.75],horizontal:[.5],dark:"rgba(0,0,0,0.22)",light:"rgba(255,255,255,0.05)"});let o=s.pick([i.a,i.b,i.d,"#73ffc8"]);n.save(),n.strokeStyle=ae(o,.45),n.lineWidth=2;for(let d=0;d<12;d++){let p=s.range(20,e-20),y=s.range(20,t-20);n.beginPath(),n.moveTo(p,y);for(let m=0;m<s.int(2,4);m++)m%2===0?p+=s.range(-110,110):y+=s.range(-80,80),p=Math.max(12,Math.min(e-12,p)),y=Math.max(12,Math.min(t-12,y)),n.lineTo(p,y);n.stroke(),n.fillStyle=o,n.fillRect(p-3,y-3,6,6),n.strokeStyle=ae(o,.38),n.lineWidth=1,n.beginPath(),n.arc(p,y,5.4,0,Math.PI*2),n.stroke(),n.strokeStyle=ae(o,.45),n.lineWidth=2}n.restore();let r=s.pick(["08","24","99","01"]);n.save(),n.globalAlpha=.2,Dh(n,r,e*.5,t*.4,280,{color:"#ffffff",glow:o,blur:32,weight:800}),n.restore(),ye(n,"SECTOR / DATA",28,30,{size:17,fill:ae("#e7f8ff",.8),spacing:2.4}),ye(n,"LIVE",e-28,30,{size:16,fill:o,align:"right",spacing:3,glow:o,glowBlur:10}),ye(n,r,28,t*.46,{size:190,weight:800,font:dn,fill:"#f8fdff",spacing:2,glow:o,glowBlur:26}),ye(n,"UPLINK 98.2%",e-28,64,{size:12,fill:ae("#e4f8ff",.62),align:"right",spacing:1.6}),ye(n,"NODES 08 / 24",e-28,86,{size:12,fill:ae(o,.62),align:"right",spacing:1.6}),ye(n,"LAT 31.20 \xB7 VIS 1.2KM",e-28,108,{size:12,fill:ae("#cdefff",.46),align:"right",spacing:1.4});for(let d=0;d<12;d++){let p=s.range(4,20);n.fillStyle=d%3===0?i.b:o,n.globalAlpha=s.range(.3,.72),n.fillRect(e-146+d*10,164-p,6,p)}n.globalAlpha=1;let a=34,c=t-122;n.save(),n.fillStyle=ae(o,.15),n.fillRect(a,c+80,22*16-7,1.2);for(let d=1;d<4;d++)n.fillRect(a,c+20+d*20,22*16-7,1);n.restore();for(let d=0;d<22;d++){let p=s.range(10,78);n.fillStyle=d%4===0?i.b:o,n.globalAlpha=s.range(.35,.95),n.fillRect(a+d*16,c+80-p,9,p)}n.globalAlpha=1;let l=e-132,h=t-138;n.fillStyle="#dff7ff",n.fillRect(l,h,92,92),n.fillStyle="#030711";for(let d=0;d<11;d++)for(let p=0;p<11;p++)s.chance(.46)&&n.fillRect(l+5+p*7.6,h+5+d*7.6,6.2,6.2);for(let[d,p]of[[l+5,h+5],[l+5+8*7.6,h+5],[l+5,h+5+8*7.6]])n.fillStyle="#030711",n.fillRect(d,p,22.8,22.8),n.fillStyle="#dff7ff",n.fillRect(d+4.2,p+4.2,14.4,14.4),n.fillStyle="#030711",n.fillRect(d+8.2,p+8.2,6.4,6.4);let f=(s()*.7+.15)*t|0,u=n.createLinearGradient(0,f-12,0,f+12);u.addColorStop(0,ae(o,0)),u.addColorStop(.5,ae(o,.35)),u.addColorStop(1,ae(o,0)),n.fillStyle=u,n.fillRect(0,f-12,e,24),ye(n,"RAIN 98% \xB7 VIS 1.2KM",28,t-52,{size:15,fill:ae("#cdefff",.72),spacing:2}),ye(n,"\u6DF1\u591C\u8FD0\u884C\u4E2D",28,t-28,{size:16,font:Ht,fill:o,spacing:4}),ji(n,e,t,s,{microText:"RAIN NET // NODE 08 \xB7 98.2%",microY:15,microSize:9,tears:2,tearColors:[o,i.b],rainStreaks:16,rainDrops:16}),Ss(n,e,t,ae(o,.6),14,20,2)}function Mu(n,e,t,i,s,o=!1){n.clearRect(0,0,e,t);let r=s.pick(wu),a=s.pick([i.a,i.b,i.d,i.c]),c=e/2;if(n.save(),o){let l=[...s.pick(Tu).slice(0,3)];n.strokeStyle=a,n.lineWidth=4,n.shadowColor=a,n.shadowBlur=24,ct(n,30,30,e-60,t-60,28),n.stroke(),n.shadowBlur=0,n.strokeStyle=ae(a,.32),n.lineWidth=1.5,ct(n,39,39,e-78,t-78,21),n.stroke(),n.fillStyle=ae(a,.24);for(let u=92;u<t-100;u+=38)n.fillRect(42,u,7,1.4),n.fillRect(e-49,u,7,1.4);ye(n,"NODE 08",52,112,{size:9,fill:ae("#ffffff",.42),spacing:1.6}),ye(n,"LAT 31.20",52,126,{size:9,fill:ae(a,.5),spacing:1.4}),ye(n,"SYNC 88.4",e-52,112,{size:9,fill:ae("#ffffff",.42),align:"right",spacing:1.6}),ye(n,"LON 121.47",e-52,126,{size:9,fill:ae(a,.5),align:"right",spacing:1.4});let h=(t-230)/l.length,f=Math.min(190,h*.82);l.forEach((u,d)=>{let p=150+h*(d+.5);n.save(),n.font=`900 ${f}px ${Ht}`,n.textAlign="center",n.textBaseline="middle",n.lineJoin="round",n.shadowColor=a,n.shadowBlur=32,n.strokeStyle=a,n.lineWidth=7,n.strokeText(u,c,p),n.shadowBlur=0,n.strokeStyle=ae("#ffffff",.86),n.lineWidth=2,n.strokeText(u,c,p),n.fillStyle=ae(a,.28),n.fillText(u,c,p),n.restore()});for(let[u,d]of[[150+h*.5,3],[150+h*1.5,-3]]){n.save(),n.beginPath(),n.rect(20,u-7,e-40,14),n.clip(),n.translate(d,0),n.font=`900 ${f}px ${Ht}`,n.textAlign="center",n.textBaseline="middle",n.strokeStyle=ae(a,.38),n.lineWidth=3.5;for(let[p,y]of[...l].entries())n.strokeText(y,c,150+h*(p+.5));n.restore()}ye(n,"NIGHT SIGNAL",c,68,{size:18,fill:ae("#ffffff",.86),align:"center",spacing:3.4,glow:a,glowBlur:12}),ye(n,"24H",c,t-56,{size:26,fill:a,align:"center",spacing:8,glow:a,glowBlur:16}),ye(n,"HOLO // SECTOR 08 \xB7 88.4",c,t-18,{size:10,fill:ae(a,.55),align:"center",spacing:2.2}),Ss(n,e,t,ae(a,.5),16,16,1.8)}else n.strokeStyle=ae(a,.92),n.lineWidth=8,n.shadowColor=a,n.shadowBlur=32,n.beginPath(),n.arc(c,t*.48,e*.33,0,Math.PI*2),n.stroke(),n.shadowBlur=12,n.lineWidth=3,n.beginPath(),n.arc(c,t*.48,e*.4,.3,Math.PI*1.25),n.stroke(),n.shadowBlur=0,n.save(),n.translate(2.5,.6),n.strokeStyle=ae(a===i.a?i.b:i.a,.2),n.lineWidth=3,n.beginPath(),n.arc(c,t*.48,e*.33,0,Math.PI*2),n.stroke(),n.restore(),n.save(),n.strokeStyle=ae(a,.3),n.lineWidth=2,n.setLineDash([3,13]),n.beginPath(),n.arc(c,t*.48,e*.445,0,Math.PI*2),n.stroke(),n.setLineDash([]),n.strokeStyle=ae(a,.32),n.lineWidth=1.5,n.beginPath(),n.arc(c,t*.48,e*.27,0,Math.PI*2),n.stroke(),n.restore(),n.save(),n.font=`900 ${e*.45}px ${Ht}`,n.textAlign="center",n.textBaseline="middle",n.lineJoin="round",n.shadowColor=a,n.shadowBlur=34,n.strokeStyle=a,n.lineWidth=8,n.strokeText(r,c,t*.49),n.shadowBlur=0,n.strokeStyle=ae("#ffffff",.9),n.lineWidth=2,n.strokeText(r,c,t*.49),n.restore(),n.save(),n.beginPath(),n.rect(0,t*.49-8,e,16),n.clip(),n.translate(3,0),n.font=`900 ${e*.45}px ${Ht}`,n.textAlign="center",n.textBaseline="middle",n.strokeStyle=ae(a,.36),n.lineWidth=3.5,n.strokeText(r,c,t*.49),n.restore(),ye(n,"HOLO // 88.4 \xB7 SYNC",c,42,{size:11,fill:ae("#ffffff",.48),align:"center",spacing:3,glow:a,glowBlur:8}),ye(n,"NIGHT CITY",c,t-62,{size:24,fill:ae("#ffffff",.9),align:"center",spacing:5,glow:a,glowBlur:12}),ye(n,"\u9713\u8679\u957F\u660E",c,t-32,{size:16,font:Ht,fill:a,align:"center",spacing:7,glow:a,glowBlur:10}),ye(n,"HOLO // SECTOR 08 \xB7 88.4",c,t-14,{size:10,fill:ae(a,.55),align:"center",spacing:2.2}),Ss(n,e,t,ae(a,.5),16,16,1.8);Ts(n,e,t,s,{streaks:0,drops:12,alpha:.12,color:"#d8f4ff",edge:.2}),n.restore()}function L_(n,e,t,i,s,o,r){let a=n.createLinearGradient(0,0,e,t);a.addColorStop(0,o),a.addColorStop(.55,o),a.addColorStop(1,r),n.fillStyle=a,n.fillRect(0,0,e,t),n.save(),n.globalAlpha=.055,n.strokeStyle="#ffffff",n.lineWidth=1;for(let l=-t;l<e+t;l+=16)n.beginPath(),n.moveTo(l,0),n.lineTo(l+t,t),n.stroke();n.restore(),si(n,e,t,{vertical:[1/3,2/3],horizontal:[.5],dark:"rgba(3,7,18,0.14)",light:"rgba(255,255,255,0.14)"}),n.save(),n.globalAlpha=.22,n.fillStyle="#ffffff",n.beginPath(),n.moveTo(0,0),n.lineTo(e*.68,0),n.lineTo(0,t*.62),n.closePath(),n.fill(),n.restore(),n.fillStyle="rgba(3,7,18,0.94)",n.beginPath(),n.moveTo(e,0),n.lineTo(e,t*.16),n.lineTo(e*.84,0),n.closePath(),n.fill(),n.strokeStyle=ae("#ffffff",.5),n.lineWidth=2,n.beginPath(),n.moveTo(e*.84,0),n.lineTo(e,t*.16),n.stroke();let c=s.pick(wu);n.save(),n.font=`900 ${e*.62}px ${Ht}`,n.textAlign="center",n.textBaseline="middle",n.lineJoin="round",n.fillStyle="rgba(3,8,20,0.94)",n.shadowColor="rgba(255,255,255,0.35)",n.shadowBlur=12,n.fillText(c,e*.5,t*.48),n.shadowBlur=0,n.strokeStyle=ae("#ffffff",.22),n.lineWidth=2,n.strokeText(c,e*.5,t*.48),n.restore(),ye(n,`0${s.int(1,9)}`,20,26,{size:18,fill:ae("#041022",.86),spacing:2}),ye(n,"CITY",e-20,26,{size:16,fill:ae("#041022",.82),align:"right",spacing:2.6}),ye(n,"SECTOR 08",20,t-22,{size:16,fill:ae("#f8fdff",.92),spacing:2.6}),ye(n,"\u6C38\u591C",e-20,t-22,{size:18,font:Ht,fill:ae("#ffffff",.95),align:"right",spacing:3}),ye(n,"TILE 0824 / REV.B",e*.5,t-22,{size:9.5,fill:ae("#f8fdff",.62),align:"center",spacing:1.8}),n.strokeStyle=ae("#ffffff",.42),n.lineWidth=3,n.strokeRect(7,7,e-14,t-14),ji(n,e,t,s,{sheen:.05,rain:.13,rainStreaks:12,rainDrops:12,scan:.022,dust:42,bevelInset:13,bevelRadius:0,bevelLight:"rgba(255,255,255,0.45)",bevelDark:"rgba(3,7,18,0.4)",bevelWidth:2,microText:"SN 0824 / 08",microY:26,microSize:9,microColor:"rgba(4,16,34,0.72)",tears:1,tearColors:["#ffffff",o]})}function Pu(){let e=rn(5511),t=Bn(512,512),i=t.getContext("2d"),s=i.createLinearGradient(0,0,512,512);s.addColorStop(0,"#0c1422"),s.addColorStop(.45,"#080f1b"),s.addColorStop(1,"#0d1525"),i.fillStyle=s,i.fillRect(0,0,512,512);for(let y=0;y<22;y++){let m=e.range(0,512),g=e.range(0,512),E=e.range(40,150),_=i.createRadialGradient(m,g,0,m,g,E),b=e.pick(["rgba(59,105,166,0.12)","rgba(2,6,12,0.28)","rgba(135,72,160,0.07)","rgba(70,140,170,0.08)"]);_.addColorStop(0,b),_.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=_,i.fillRect(m-E,g-E,E*2,E*2)}let o=4,r=512/o;i.strokeStyle="rgba(2,5,11,0.8)",i.lineWidth=5;for(let y=0;y<=o;y++){let m=y*r;i.beginPath(),i.moveTo(m,0),i.lineTo(m,512),i.stroke(),i.beginPath(),i.moveTo(0,m),i.lineTo(512,m),i.stroke()}i.strokeStyle="rgba(130,175,225,0.09)",i.lineWidth=1.2;for(let y=0;y<o;y++){let m=y*r+3.5;i.beginPath(),i.moveTo(m,0),i.lineTo(m,512),i.stroke(),i.beginPath(),i.moveTo(0,m),i.lineTo(512,m),i.stroke()}i.fillStyle="rgba(170,215,255,0.075)";for(let y=1;y<=o;y++){let m=y*r-3.4;i.fillRect(m,0,1.2,512),i.fillRect(0,m,512,1.2)}for(let y=0;y<30;y++){let m=e.chance(.5),g=e.int(0,o)*r,E=e.range(0,512);i.fillStyle=e.chance(.55)?"rgba(0,0,0,0.34)":"rgba(170,212,250,0.14)",m?i.fillRect(E,g+e.range(-3,3),e.range(2,8),e.range(1,2.2)):i.fillRect(g+e.range(-3,3),E,e.range(1,2.2),e.range(2,8))}i.save(),i.lineCap="round";for(let y=0;y<8;y++){let m=e.int(0,o-1),g=e.int(0,o-1),E=m*r+9,_=(m+1)*r-9,b=g*r+10,P=(g+1)*r-9,S=e.range(E,_),A=b,R=[[S,A]],B=e.int(3,5);for(let U=0;U<B;U++)S+=e.range(-24,24),A+=e.range(14,32),S=Math.max(E,Math.min(_,S)),A=Math.max(b,Math.min(P,A)),R.push([S,A]);let v=(U,z,C)=>{i.strokeStyle=z,i.lineWidth=C,i.beginPath(),R.forEach(([D,N],H)=>{H===0?i.moveTo(D+U,N+U):i.lineTo(D+U,N+U)}),i.stroke()};v(.8,"rgba(0,0,0,0.5)",1.5),v(-.6,"rgba(160,205,245,0.14)",.8);let[M,O]=R[Math.floor(R.length/2)];i.strokeStyle="rgba(0,0,0,0.32)",i.lineWidth=1,i.beginPath(),i.moveTo(M,O),i.lineTo(Math.max(E,Math.min(_,M+e.range(-18,18))),Math.max(b,Math.min(P,O+e.range(8,20)))),i.stroke()}i.restore(),i.save();let a=r*1+26,c=r*3+26;i.fillStyle="rgba(74,112,148,0.11)",ct(i,a-8,c-8,96,96,8),i.fill(),i.strokeStyle="rgba(160,205,245,0.12)",i.lineWidth=1.4,ct(i,a-8,c-8,96,96,8),i.stroke();for(let y=0;y<5;y++)for(let m=0;m<5;m++){let g=a+m*18,E=c+y*18;i.fillStyle="rgba(0,0,0,0.28)",i.beginPath(),i.arc(g+1.4,E+1.8,5.4,0,Math.PI*2),i.fill();let _=i.createRadialGradient(g-1.6,E-2,.5,g,E,5.6);_.addColorStop(0,"rgba(190,225,255,0.34)"),_.addColorStop(.5,"rgba(60,95,130,0.52)"),_.addColorStop(1,"rgba(8,14,24,0.45)"),i.fillStyle=_,i.beginPath(),i.arc(g,E,5,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(190,228,255,0.18)",i.lineWidth=1,i.beginPath(),i.arc(g,E,5,Math.PI*1.05,Math.PI*1.65),i.stroke()}i.restore(),i.save();let l=398,h=178,f=64,u=34;i.fillStyle="rgba(0,0,0,0.28)",i.beginPath(),i.ellipse(l+f/2,h+u+5,f*.55,6,0,0,Math.PI*2),i.fill();let d=i.createLinearGradient(l,h,l,h+u);d.addColorStop(0,"#283c52"),d.addColorStop(1,"#0b1420"),i.fillStyle=d,ct(i,l,h,f,u,4),i.fill(),i.strokeStyle="rgba(160,205,245,0.36)",i.lineWidth=1.6,ct(i,l,h,f,u,4),i.stroke(),i.fillStyle="rgba(2,5,10,0.86)";for(let y=0;y<6;y++)i.fillRect(l+8+y*8.6,h+7,4.2,u-14);i.fillStyle="rgba(150,195,235,0.18)";for(let y=0;y<6;y++)i.fillRect(l+12.6+y*8.6,h+8,.9,u-16);i.fillStyle="rgba(110,160,205,0.2)",i.fillRect(l+5,h+u/2-.6,f-10,1.2),Tt(i,l+6,h+6,1.8,"rgba(170,208,240,0.6)"),Tt(i,l+f-6,h+6,1.8,"rgba(170,208,240,0.6)"),Tt(i,l+6,h+u-6,1.8,"rgba(170,208,240,0.6)"),Tt(i,l+f-6,h+u-6,1.8,"rgba(170,208,240,0.6)"),i.fillStyle="rgba(80,170,220,0.14)",i.fillRect(l+9,h+u-8,12,2),i.restore();for(let y=0;y<2600;y++){let m=e.range(0,512),g=e.range(0,512);i.fillStyle=e.chance(.5)?`rgba(190,225,255,${e.range(.02,.13)})`:`rgba(0,0,0,${e.range(.05,.22)})`,i.fillRect(m,g,e.range(1,2.4),e.range(1,2.4))}i.save(),i.globalCompositeOperation="screen";for(let y=0;y<18;y++){let m=e.range(0,512),g=e.range(0,512),E=i.createLinearGradient(m,g,m+e.range(-60,60),g+e.range(30,110)),_=e.pick(["rgba(52,195,255,0.1)","rgba(255,66,203,0.07)","rgba(130,113,255,0.08)"]);E.addColorStop(0,_),E.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=E,i.fillRect(m-40,g,e.range(25,80),e.range(40,140))}i.restore(),i.save(),i.globalCompositeOperation="screen";for(let y=0;y<6;y++){let m=e.int(0,o-1),g=e.int(0,o-1),E=e.range(26,52),_=e.range(15,28),b=m*r+e.range(E+10,r-E-10),P=g*r+e.range(_+10,r-_-10);i.save(),i.translate(b,P),i.scale(1,_/E);let S=i.createRadialGradient(-E*.24,-E*.2,2,0,0,E);S.addColorStop(0,"rgba(95,175,225,0.24)"),S.addColorStop(.55,"rgba(55,110,170,0.12)"),S.addColorStop(1,"rgba(55,110,170,0)"),i.fillStyle=S,i.beginPath(),i.arc(0,0,E,0,Math.PI*2),i.fill(),i.restore(),i.strokeStyle="rgba(180,230,255,0.2)",i.lineWidth=1.2,i.beginPath(),i.ellipse(b,P,E*.86,_*.86,0,Math.PI*1.05,Math.PI*1.66),i.stroke();let A=i.createLinearGradient(0,P-_,0,P+_);A.addColorStop(0,"rgba(0,0,0,0)"),A.addColorStop(.5,e.pick(["rgba(90,220,255,0.14)","rgba(255,90,205,0.1)","rgba(140,120,255,0.1)"])),A.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=A,i.fillRect(b-E*.4,P-_,E*.8,_*2)}for(let y=0;y<9;y++){let m=e.int(0,o-1),g=e.int(0,o-1),E=e.range(16,44),_=m*r+e.range(E+8,r-E-8),b=g*r+e.range(12,r-12);for(let P=0;P<3;P++)i.strokeStyle=`rgba(170,225,255,${.13-P*.035})`,i.lineWidth=1,i.beginPath(),i.ellipse(_,b,4+P*5.5,2+P*2.6,0,0,Math.PI*2),i.stroke()}i.restore();let p=zn(t,{wrapS:qi,wrapT:qi});return p.anisotropy=Su,p}function Iu(n="square",e=1){let t=rn(e*7919+13),i=ii[(e+3)%ii.length],s=512,o=512,r=!1;n==="vertical"||n==="verticalNeon"?(s=512,o=768):n==="wide"&&(s=1024,o=384);let a=Bn(s,o),c=a.getContext("2d");switch(n){case"target":bu(c,s,o,i,t);break;case"diamond":A_(c,s,o,i,t);break;case"vertical":Eu(c,s,o,i,t,0);break;case"verticalNeon":Eu(c,s,o,i,t,1);break;case"wide":C_(c,s,o,i,t);break;case"stripes":P_(c,s,o,i,t);break;case"data":I_(c,s,o,i,t);break;case"glyph":Mu(c,s,o,i,t,!1),r=!0;break;case"glyphVertical":Mu(c,s,o,i,t,!0),r=!0;break;case"glyphTile":{let h=t.pick([["#2fe7ff","#2b7bff"],["#ff3fc8","#8a42ff"],["#ffc24a","#ff4a8e"],["#55ffc3","#1c7eff"],["#ff6a36","#d92fff"]]);L_(c,s,o,i,t,h[0],h[1]);break}default:bu(c,s,o,i,t)}return{texture:zn(a),aspect:s/o,additive:r,width:s,height:o}}function Lu(n=1){let e=rn(n*1117+7),t=1024,i=512,s=ii[n%ii.length],o=Bn(t,i),r=o.getContext("2d"),a=_u[n%_u.length],c=xu[n%xu.length];r.fillStyle="#040812",r.fillRect(0,0,t,i),r.save();for(let F=20;F<t;F+=256)r.fillStyle="rgba(0,0,0,0.35)",r.fillRect(F,0,2,i),r.fillStyle="rgba(140,185,255,0.055)",r.fillRect(F+2,0,1,i);for(let F=0;F<30;F++){let he=e.range(0,t),X=e.range(0,i*.58),Q=e.range(30,150),fe=r.createLinearGradient(0,X,0,X+Q);fe.addColorStop(0,"rgba(2,5,10,0.3)"),fe.addColorStop(1,"rgba(2,5,10,0)"),r.fillStyle=fe,r.fillRect(he,X,e.range(1,3),Q)}r.restore(),r.save();for(let[F,he,X,Q]of[[17,s.a,132,232],[t-17,s.b,216,184]]){r.strokeStyle=ae(he,.5),r.lineWidth=3,r.shadowColor=he,r.shadowBlur=14,r.beginPath(),r.moveTo(F,X),r.lineTo(F,X+Q),r.stroke(),r.shadowBlur=0,r.fillStyle="rgba(3,7,14,0.7)";for(let fe=X+18;fe<X+Q;fe+=42)r.fillRect(F-4,fe,8,3)}r.restore();let l=40,h=104,f=t-80,u=344,d=n%3===0;r.save(),r.beginPath(),r.rect(l,h,f,u),r.clip();let p=r.createLinearGradient(0,h,0,h+u);p.addColorStop(0,d?"#ffd08a":ae(s.a,.92)),p.addColorStop(.32,d?"#ff9957":ae(s.b,.55)),p.addColorStop(.7,d?"#552759":"#17305c"),p.addColorStop(1,"#090c1e"),r.fillStyle=p,r.fillRect(l,h,f,u);let y=r.createLinearGradient(0,h,0,h+u);y.addColorStop(0,"rgba(3,7,16,0.4)"),y.addColorStop(.2,"rgba(3,7,16,0)"),y.addColorStop(.78,"rgba(3,7,16,0)"),y.addColorStop(1,"rgba(2,5,12,0.56)"),r.fillStyle=y,r.fillRect(l,h,f,u),r.save(),r.strokeStyle="rgba(3,8,18,0.34)",r.lineWidth=2,r.beginPath(),r.moveTo(l,h+12),r.lineTo(l+f*.1,h+u*.23),r.lineTo(l+f*.1,h+u*.77),r.lineTo(l,h+u-10),r.stroke(),r.beginPath(),r.moveTo(l+f,h+12),r.lineTo(l+f*.9,h+u*.23),r.lineTo(l+f*.9,h+u*.77),r.lineTo(l+f,h+u-10),r.stroke(),r.strokeStyle="rgba(140,190,245,0.09)",r.lineWidth=1.4,r.strokeRect(l+f*.1,h+u*.23,f*.8,u*.54),r.restore();let m=4;for(let F=0;F<m;F++){let he=h+70+F*68,X=r.createLinearGradient(0,he,0,he+7);X.addColorStop(0,"rgba(2,6,16,0.42)"),X.addColorStop(.55,"rgba(2,6,16,0.64)"),X.addColorStop(1,"rgba(1,4,11,0.8)"),r.fillStyle=X,r.fillRect(l,he,f,7),r.fillStyle=ae(s.a,.14),r.fillRect(l,he,f,1);for(let Q=l+14;Q<l+f-20;Q+=e.range(18,38)){let fe=e.range(8,20),j=e.range(18,50),Ie=e.pick([s.a,s.b,"#ffffff",s.d,s.c]);e.chance(.7)?(r.fillStyle=ae(Ie,e.range(.5,1)),r.fillRect(Q,he-j,fe,j),r.fillStyle="rgba(255,255,255,0.28)",r.fillRect(Q+1,he-j+1.5,Math.max(1,fe*.22),j-3),r.fillStyle="rgba(4,9,18,0.42)",r.fillRect(Q+1.5,he-j*e.range(.55,.7),fe-3,Math.max(2,j*.12))):(r.fillStyle="rgba(4,9,18,0.7)",r.fillRect(Q,he-j*.45,fe,j*.45)),e.chance(.38)&&(r.fillStyle="rgba(240,250,255,0.82)",r.fillRect(Q,he+1.2,e.range(7,11),4.4),r.fillStyle="rgba(5,11,22,0.72)",r.fillRect(Q+1.2,he+2.6,e.range(3,6),1.2))}for(let Q=0;Q<5;Q++){let fe=l+(Q+.1)*(f/5);r.fillStyle="rgba(3,7,16,0.65)",r.fillRect(fe,he,4,12),r.fillStyle="rgba(160,210,255,0.13)",r.fillRect(fe,he,1,12)}}for(let F=0;F<5;F++){let he=l+(F+.5)*(f/5);r.fillStyle="rgba(3,7,16,0.42)",r.fillRect(he-3,h,6,u),r.fillStyle="rgba(160,210,255,0.1)",r.fillRect(he+3,h,1,u)}for(let F=0;F<4;F++){let he=l+f*((F+.5)/4)+e.range(-26,26),X=e.range(16,44),Q=h+X;r.strokeStyle="rgba(2,5,11,0.6)",r.lineWidth=1.4,r.beginPath(),r.moveTo(he,h),r.lineTo(he,Q),r.stroke(),r.fillStyle="rgba(4,8,16,0.8)",r.beginPath(),r.moveTo(he-16,Q+10),r.lineTo(he-5,Q),r.lineTo(he+5,Q),r.lineTo(he+16,Q+10),r.closePath(),r.fill(),r.fillStyle=d?"rgba(255,236,190,0.9)":ae(s.a,.9),r.beginPath(),r.arc(he,Q+13,3.4,0,Math.PI*2),r.fill();let fe=r.createRadialGradient(he,Q+16,2,he,Q+16,76);fe.addColorStop(0,d?"rgba(255,210,140,0.32)":ae(s.a,.26)),fe.addColorStop(.5,d?"rgba(255,160,80,0.11)":ae(s.b,.1)),fe.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=fe,r.fillRect(he-80,Q,160,170)}r.save(),r.shadowColor=s.a,r.shadowBlur=16,r.fillStyle=ae(s.a,.7),r.fillRect(l+8,h+24,4,u*.26),r.shadowColor=s.b,r.fillStyle=ae(s.b,.65),r.fillRect(l+f-12,h+u*.55,4,u*.24),r.shadowBlur=12,r.fillRect(l+f*.38,h+16,f*.24,2),r.restore();for(let F=0;F<10;F++){let he=F/9,X=l+f*(.3+he*.36)+(F%2?-7:7),Q=h+u-18-F%2*9-Math.sin(he*7)*5;r.save(),r.translate(X,Q),r.rotate(.32+(F%2?.2:-.1)),r.globalAlpha=.26,r.fillStyle="rgba(2,6,12,0.9)",r.beginPath(),r.ellipse(0,0,8,3.4,0,0,Math.PI*2),r.fill(),r.beginPath(),r.ellipse(9,2.6,4.4,2.4,0,0,Math.PI*2),r.fill(),r.globalAlpha=.18,r.strokeStyle=ae(s.a,.75),r.lineWidth=1,r.beginPath(),r.ellipse(-1,-1,7,2.6,0,Math.PI*1.05,Math.PI*1.9),r.stroke(),r.restore()}for(let F=0;F<2;F++){let he=l+e.range(.18,.82)*f,X=e.range(150,205),Q=h+u-6-F*4,fe=Q-X;r.fillStyle="rgba(2,5,12,0.74)",r.fillRect(he-11,Q-X*.3,8,X*.3),r.fillRect(he+4,Q-X*.3,8,X*.3),r.beginPath(),r.ellipse(he,fe+X*.52,24,X*.3,0,0,Math.PI*2),r.fill(),r.beginPath(),r.ellipse(he,fe+X*.25,27,13,0,0,Math.PI*2),r.fill(),r.fillRect(he+18,fe+X*.32,7,X*.34),r.beginPath(),r.arc(he,fe+X*.14,15,0,Math.PI*2),r.fill(),r.strokeStyle=ae(s.a,.18),r.lineWidth=1.5,r.beginPath(),r.arc(he,fe+X*.14,15,Math.PI*1.1,Math.PI*1.6),r.stroke()}for(let F of[{x:l+56,y:h+78,w:76,h:106,title:"SALE",glyph:"\u6298",price:"\xA508"},{x:l+f-190,y:h+84,w:66,h:94,title:"NEW",glyph:"\u5149",price:"\xA512"}]){r.save(),r.fillStyle="rgba(2,5,11,0.45)",r.fillRect(F.x+4,F.y+5,F.w,F.h);let he=r.createLinearGradient(F.x,F.y,F.x+F.w,F.y+F.h);he.addColorStop(0,"#091728"),he.addColorStop(1,"#0e2038"),r.fillStyle=he,r.fillRect(F.x,F.y,F.w,F.h),r.strokeStyle=ae(s.a,.7),r.lineWidth=2,r.strokeRect(F.x+.5,F.y+.5,F.w-1,F.h-1),ye(r,F.title,F.x+F.w/2,F.y+16,{size:14,fill:s.a,align:"center",font:dn,weight:700,spacing:2}),ye(r,F.glyph,F.x+F.w/2,F.y+F.h*.5,{size:46,font:Ht,weight:700,fill:ae("#ffffff",.82),align:"center",glow:s.b,glowBlur:8}),r.fillStyle=ae(s.b,.75),r.fillRect(F.x+10,F.y+F.h-26,F.w-20,1.5),ye(r,F.price,F.x+F.w/2,F.y+F.h-12,{size:14,fill:"#f2fcff",align:"center",spacing:2}),r.fillStyle="rgba(210,235,255,0.24)",r.fillRect(F.x+F.w*.2,F.y-4,F.w*.22,9),r.fillRect(F.x+F.w*.62,F.y-4,F.w*.22,9),r.restore()}r.save(),r.globalCompositeOperation="screen";for(let[F,he,X,Q]of[[l+f*.52,f*.035,s.a,.14],[l+f*.705,f*.02,s.b,.1],[l+f*.9,f*.03,s.d,.08]]){let fe=r.createLinearGradient(F,h,F,h+u);fe.addColorStop(0,ae(X,Q)),fe.addColorStop(.55,ae(X,Q*.35)),fe.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=fe,r.fillRect(F,h,he,u)}r.restore(),r.save(),r.globalAlpha=.13,r.fillStyle="#ffffff",r.beginPath(),r.moveTo(l+f*.08,h),r.lineTo(l+f*.25,h),r.lineTo(l+f*.05,h+u),r.lineTo(l-40,h+u),r.closePath(),r.fill(),r.beginPath(),r.moveTo(l+f*.36,h),r.lineTo(l+f*.43,h),r.lineTo(l+f*.25,h+u),r.lineTo(l+f*.18,h+u),r.closePath(),r.fill(),r.restore(),r.save(),r.globalAlpha=.08,r.fillStyle="#ffffff",r.beginPath(),r.moveTo(l+f*.66,h),r.lineTo(l+f*.7,h),r.lineTo(l+f*.58,h+u),r.lineTo(l+f*.54,h+u),r.closePath(),r.fill(),r.restore(),r.save(),r.translate(l,h),Ts(r,f,u,e,{streaks:16,drops:36,alpha:.16,color:"#d6f2ff",edge:.12}),r.restore();for(let F of[l,l+f]){let he=r.createRadialGradient(F,h+u,0,F,h+u,f*.18);he.addColorStop(0,"rgba(2,5,12,0.34)"),he.addColorStop(1,"rgba(2,5,12,0)"),r.fillStyle=he,r.fillRect(l,h+u-u*.4,f,u*.4)}r.fillStyle="rgba(2,5,12,0.14)",r.fillRect(l,h+u-8,f,8),r.restore(),r.strokeStyle="#0c1426",r.lineWidth=16,r.strokeRect(l,h,f,u),r.strokeStyle=ae(s.a,.55),r.lineWidth=2,r.strokeRect(l-7,h-7,f+14,u+14),r.save(),r.strokeStyle="rgba(190,225,255,0.22)",r.lineWidth=2,r.beginPath(),r.moveTo(l+f+8,h-8),r.lineTo(l-8,h-8),r.lineTo(l-8,h+u+8),r.stroke(),r.strokeStyle="rgba(0,0,0,0.45)",r.beginPath(),r.moveTo(l-8,h+u+8),r.lineTo(l+f+8,h+u+8),r.lineTo(l+f+8,h-8),r.stroke(),r.restore();for(let F of[l+34,l+f*.5,l+f-34])Tt(r,F,h-2,2.4,"rgba(170,208,240,0.55)");for(let F of[h+u*.33,h+u*.66])Tt(r,l-2,F,2.2,"rgba(170,208,240,0.5)"),Tt(r,l+f+2,F,2.2,"rgba(170,208,240,0.5)");let g=r.createLinearGradient(0,0,t,0);g.addColorStop(0,"#040813"),g.addColorStop(.55,"#08142c"),g.addColorStop(1,ae(s.c,.35)),r.fillStyle=g,r.fillRect(0,0,t,92),si(r,t,92,{vertical:[.34,.67],dark:"rgba(0,0,0,0.24)",light:"rgba(255,255,255,0.05)"});let E=r.createLinearGradient(0,0,0,92);E.addColorStop(0,"rgba(255,255,255,0.06)"),E.addColorStop(.35,"rgba(255,255,255,0)"),E.addColorStop(1,"rgba(0,0,0,0.2)"),r.fillStyle=E,r.fillRect(0,0,t,92),ye(r,a,38,47,{size:46,font:Ht,weight:700,fill:"#f4fcff",spacing:3,glow:s.a,glowBlur:16}),ye(r,c,t-38,33,{size:23,font:dn,weight:700,fill:s.a,align:"right",spacing:3.4}),ye(r,"OPEN \xB7 24H",t-38,65,{size:16,fill:ae("#f0fbff",.7),align:"right",spacing:2.6}),r.fillStyle=s.b,r.fillRect(0,90,t,3),r.fillStyle=ae("#ffffff",.25),r.fillRect(0,90,t,1),r.fillStyle="rgba(0,0,0,0.35)",r.fillRect(0,93,t,1.5),ye(r,"EST. 2088 \xB7 SECTOR 08 \xB7 NIGHT SHIFT",t*.5,14,{size:9.5,fill:"rgba(220,242,255,0.42)",align:"center",spacing:2});for(let[F,he]of[[20,16],[t-20,16],[20,76],[t-20,76]])Tt(r,F,he,3,"rgba(170,208,240,0.6)");r.save(),r.shadowColor=s.a,r.shadowBlur=10,r.fillStyle=s.a,r.beginPath(),r.arc(t-34,14,2.4,0,Math.PI*2),r.fill(),r.restore();let _=t*.61,b=116,P=h+34,S=u-34;r.save(),r.fillStyle="rgba(2,5,12,0.74)",r.fillRect(_,P,b,S),r.strokeStyle="#0b1322",r.lineWidth=7,r.strokeRect(_+3.5,P+3.5,b-7,S-7),r.strokeStyle=ae("#a9e6ff",.55),r.lineWidth=2.5,r.strokeRect(_+5,P+5,b-10,S-10);let A=_+14,R=P+14,B=b-28,v=u*.35,M=r.createLinearGradient(A,R,A+B,R+v);M.addColorStop(0,ae(s.a,.55)),M.addColorStop(.55,ae(s.b,.26)),M.addColorStop(1,"rgba(5,10,22,0.62)"),r.fillStyle=M,r.fillRect(A,R,B,v),r.save(),r.beginPath(),r.rect(A,R,B,v),r.clip(),r.globalAlpha=.18,r.fillStyle="#ffffff",r.beginPath(),r.moveTo(A+B*.12,R),r.lineTo(A+B*.34,R),r.lineTo(A-B*.2,R+v),r.lineTo(A-B*.42,R+v),r.closePath(),r.fill(),r.beginPath(),r.moveTo(A+B*.62,R),r.lineTo(A+B*.7,R),r.lineTo(A+B*.28,R+v),r.lineTo(A+B*.2,R+v),r.closePath(),r.fill(),r.restore(),ye(r,"OPEN",A+B*.5,R+v*.5,{size:15,font:dn,weight:700,fill:"rgba(255,255,255,0.62)",align:"center",spacing:3,glow:s.a,glowBlur:8});let O=P+S-48,U=r.createLinearGradient(0,O,0,O+28);U.addColorStop(0,"#23374e"),U.addColorStop(.45,"#0d1929"),U.addColorStop(1,"#050b15"),r.fillStyle=U,r.fillRect(_+12,O,b-24,28),r.strokeStyle="rgba(180,220,255,0.25)",r.lineWidth=1.2,r.strokeRect(_+12,O,b-24,28),r.fillStyle="rgba(0,0,0,0.45)",r.fillRect(_+18,O+10,b-36,1.4),r.fillRect(_+18,O+18,b-36,1.4),Tt(r,_+18,O+5,1.8,"rgba(170,208,240,0.5)"),Tt(r,_+b-18,O+5,1.8,"rgba(170,208,240,0.5)"),r.fillStyle="rgba(0,0,0,0.4)",r.fillRect(_+14,P+S-10,b-28,1.5),r.fillStyle="rgba(2,5,11,0.55)",r.fillRect(_+b*.78-2.5,h+u*.54-2.5,10,29),r.fillStyle="#f5fcff",r.fillRect(_+b*.78,h+u*.54,5,24),r.fillStyle="rgba(160,220,255,0.8)",r.fillRect(_+b*.78,h+u*.54,1.5,24),ye(r,"PUSH",_+20,P+S*.56,{size:10,fill:"rgba(200,235,255,0.55)",spacing:2}),ye(r,"D-07",_+b-18,P+22,{size:9,fill:"rgba(200,235,255,0.45)",align:"right",spacing:1.6}),r.restore(),r.fillStyle="#040915",r.fillRect(0,h+u,t,i-h-u),r.fillStyle="rgba(120,170,230,0.05)",r.fillRect(0,h+u,t,1);for(let F=0;F<14;F++)r.fillStyle=`rgba(2,5,10,${e.range(.08,.24)})`,r.fillRect(e.range(0,t),h+u+2,e.range(1,2.4),e.range(18,55));let z=h+u,C=14,D=r.createLinearGradient(0,z,0,z+C);D.addColorStop(0,"#1b2c43"),D.addColorStop(.45,"#0c1626"),D.addColorStop(1,"#040a13"),r.fillStyle=D,r.fillRect(l-8,z,f+16,C),r.fillStyle="rgba(170,215,255,0.25)",r.fillRect(l-8,z,f+16,1.4),r.fillStyle="rgba(0,0,0,0.5)",r.fillRect(l-8,z+C,f+16,3),r.fillStyle="rgba(0,0,0,0.35)",r.fillRect(l-8,z+7,f+16,1);for(let F=l+24;F<l+f;F+=96)Tt(r,F,z+5.2,1.6,"rgba(170,208,240,0.5)");r.save();let N=_-12,H=z+C+4,K=b+24,G=38;r.fillStyle="rgba(2,6,12,0.55)",ct(r,N,H,K,G,5),r.fill(),r.strokeStyle=ae(s.a,.18),r.lineWidth=1.4,ct(r,N,H,K,G,5),r.stroke(),r.fillStyle="rgba(130,180,235,0.09)";for(let F=N+8;F<N+K-6;F+=8)r.fillRect(F,H+4,2,G-8);r.restore(),r.save(),r.globalCompositeOperation="screen";let pe=r.createRadialGradient(N-40,H+18,2,N-40,H+18,58);return pe.addColorStop(0,ae(s.a,.14)),pe.addColorStop(.6,ae(s.b,.06)),pe.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=pe,r.beginPath(),r.ellipse(N-40,H+18,58,16,0,0,Math.PI*2),r.fill(),r.restore(),ye(r,`NO.${String(n).padStart(2,"0")} \u2014 SECTOR 08`,38,i-28,{size:14,fill:ae("#d4f2ff",.46),spacing:2.4}),ye(r,"\u96E8\u591C\u7167\u5E38\u8425\u4E1A",t-38,i-28,{size:15,font:Ht,fill:ae(s.a,.8),align:"right",spacing:4}),ye(r,"EST. 2088 \xB7 OPEN ALL NIGHT \xB7 UNIT 08",38,i-12,{size:9.5,fill:ae("#d4f2ff",.3),spacing:2}),ye(r,"NIGHT DISTRICT / 24H",t-38,i-12,{size:9.5,fill:ae("#d4f2ff",.3),align:"right",spacing:2}),{texture:zn(o),name:a}}function Uh(n="rear"){let i=Bn(512,512),s=i.getContext("2d"),o=rn(n==="rear"?81:47),r=s.createLinearGradient(0,0,512,512);r.addColorStop(0,"#07182c"),r.addColorStop(.58,"#0b2541"),r.addColorStop(1,"#07111f"),s.fillStyle=r,s.fillRect(0,0,512,512),s.save();for(let a=0;a<512;a+=18)s.fillStyle="rgba(0,0,0,0.12)",s.fillRect(a,0,2,512),s.fillStyle="rgba(160,210,255,0.06)",s.fillRect(a+2,0,1.2,512),s.fillStyle="rgba(255,255,255,0.025)",s.fillRect(a+8,0,4,512);s.restore(),si(s,512,512,{vertical:[.25,.5,.75],horizontal:[.24,.9],dark:"rgba(0,0,0,0.2)",light:"rgba(255,255,255,0.05)"});for(let a=0;a<16;a++)s.fillStyle=`rgba(255,255,255,${o.range(.015,.06)})`,s.fillRect(o.range(0,512),o.range(0,512),o.range(20,120),o.range(1,3));if(s.strokeStyle="rgba(4,10,20,0.95)",s.lineWidth=22,s.strokeRect(0,0,512,512),s.strokeStyle="rgba(120,215,255,0.36)",s.lineWidth=3,s.strokeRect(14,14,484,484),s.strokeStyle="rgba(190,230,255,0.22)",s.lineWidth=2,s.beginPath(),s.moveTo(15,497),s.lineTo(15,15),s.lineTo(497,15),s.stroke(),s.strokeStyle="rgba(0,0,0,0.42)",s.beginPath(),s.moveTo(497,15),s.lineTo(497,497),s.lineTo(15,497),s.stroke(),n==="rear"){s.fillStyle="#061725",s.fillRect(28,28,456,94),s.fillStyle="rgba(170,225,255,0.18)",s.fillRect(28,28,456,2),s.strokeStyle="rgba(120,215,255,0.22)",s.lineWidth=1.5,s.strokeRect(28.5,28.5,455,93),ye(s,"\u9713\u8679\u901F\u8FD0",48,75,{size:56,weight:700,font:Ht,fill:"#f4fcff",spacing:3,glow:"#2fe7ff",glowBlur:10}),ye(s,"N//01",466,68,{size:36,weight:700,font:dn,fill:"#35e9ff",align:"right",spacing:2}),ye(s,"NEON EXPRESS",466,102,{size:16,font:Qi,fill:"#d9f6ff",align:"right",spacing:2.4}),s.save(),s.fillStyle="#15c8df",s.beginPath(),s.moveTo(28,300),s.lineTo(210,300),s.lineTo(150,440),s.lineTo(28,440),s.closePath(),s.fill(),s.save(),s.clip(),s.globalAlpha=.18,s.fillStyle="#02101c",s.beginPath(),s.moveTo(64,300),s.lineTo(110,300),s.lineTo(50,440),s.lineTo(4,440),s.closePath(),s.fill(),s.globalAlpha=.35,s.strokeStyle="#e8ffff",s.lineWidth=2,s.beginPath(),s.moveTo(30,302),s.lineTo(208,302),s.lineTo(149,438),s.stroke(),s.restore(),s.restore(),s.fillStyle="#ff3fc8",ct(s,238,168,228,112,8),s.fill(),s.fillStyle="rgba(255,255,255,0.22)",s.fillRect(243,171,218,2.4),s.strokeStyle="rgba(24,6,32,0.42)",s.lineWidth=2,ct(s,246,176,212,96,5),s.stroke();for(let[m,g]of[[251,181],[453,181],[251,267],[453,267]])Tt(s,m,g,2.2,"rgba(255,255,255,0.55)");ye(s,"\u96E8\u591C\u4E13\u9001",352,205,{size:36,weight:700,font:Ht,fill:"#12051a",align:"center",spacing:3}),ye(s,"RAIN OR SHINE",352,250,{size:18,weight:700,font:Qi,fill:"#12051a",align:"center",spacing:2.4}),s.fillStyle="#030a14",s.fillRect(238,296,228,70),s.fillStyle="rgba(120,215,255,0.2)",s.fillRect(238,296,228,1.6),s.strokeStyle="rgba(120,215,255,0.25)",s.lineWidth=1.4,s.strokeRect(238.5,296.5,227,69),ye(s,"24H / SECTOR 08",256,331,{size:20,fill:"#eaf9ff",spacing:2}),ye(s,"TRACK 88-0824-01 \xB7 NODE 08",256,354,{size:10,fill:"rgba(200,235,255,0.45)",spacing:1.4}),s.fillStyle="#effbff",s.fillRect(238,384,228,56),s.fillStyle="#06101e",s.fillRect(248,388,190,2),s.fillRect(248,434,190,2);let a=248;for(;a<454;){let m=o.range(2,6);s.fillRect(a,392,m,40),a+=m+o.range(2,5)}ye(s,"NR 0824 \xB7 08 \xB7 24 \xB7 01",352,451,{size:9,fill:"rgba(214,245,255,0.42)",align:"center",spacing:1.6}),s.save();let c=40,l=154,h=126,f=82;s.fillStyle="rgba(2,6,12,0.34)",s.fillRect(c+3,l+4,h,f);let u=s.createLinearGradient(c,l,c+h,l+f);u.addColorStop(0,"#e9f7ff"),u.addColorStop(1,"#b6d9ea"),s.fillStyle=u,s.fillRect(c,l,h,f),s.strokeStyle="rgba(6,16,30,0.5)",s.lineWidth=1.4,s.strokeRect(c+.5,l+.5,h-1,f-1),s.fillStyle="#06101e",s.fillRect(c+7,l+7,h-14,2.4),ye(s,"NEON EXPRESS",c+7,l+21,{size:11,weight:700,fill:"#06101e",spacing:1.5}),ye(s,"SECTOR 08 / RAIN",c+7,l+36,{size:8.5,fill:"rgba(6,16,30,0.78)",spacing:1.1}),ye(s,"AWB 0824-08-01",c+7,l+50,{size:8.5,fill:"rgba(6,16,30,0.78)",spacing:1.1});for(let m=0;m<9;m++)for(let g=0;g<9;g++)o.chance(.48)&&s.fillRect(c+h-34+g*2.6,l+15+m*2.6,2.2,2.2);s.fillStyle="#06101e";let d=c+7;for(;d<c+h-54;){let m=o.range(1,2.8);s.fillRect(d,l+62,m,12),d+=m+o.range(1.4,3.2)}ye(s,"24H",c+h-26,l+70,{size:11,weight:700,font:dn,fill:"#06101e",align:"right",spacing:1.4}),s.fillStyle="rgba(210,235,255,0.32)",s.fillRect(c+h-40,l+9,12,4),s.restore(),s.save();let p=s.createLinearGradient(0,130,0,148);p.addColorStop(0,"rgba(226,238,222,0.2)"),p.addColorStop(.5,"rgba(255,255,255,0.32)"),p.addColorStop(1,"rgba(226,238,222,0.16)"),s.fillStyle=p,s.beginPath(),s.moveTo(30,131),s.lineTo(230,132),s.lineTo(228,147),s.lineTo(28,146),s.closePath(),s.fill(),s.strokeStyle="rgba(255,255,255,0.22)",s.lineWidth=1,s.beginPath(),s.moveTo(48,133),s.lineTo(52,146),s.moveTo(146,133),s.lineTo(150,146),s.stroke(),s.restore(),s.save();let y=s.createLinearGradient(238,0,466,0);y.addColorStop(0,"rgba(180,235,255,0.5)"),y.addColorStop(.33,"rgba(235,250,255,0.2)"),y.addColorStop(.66,"rgba(180,235,255,0.5)"),y.addColorStop(1,"rgba(235,250,255,0.2)"),s.fillStyle=y,s.fillRect(238,457,228,8),s.fillStyle="rgba(3,10,18,0.55)";for(let m=0;m<12;m++)s.beginPath(),s.moveTo(238+m*20,465),s.lineTo(248+m*20,457),s.lineTo(252+m*20,457),s.lineTo(242+m*20,465),s.closePath(),s.fill();s.restore(),ye(s,"SCAN \xB7 DELIVER \xB7 DISAPPEAR",256,474,{size:13,fill:"rgba(214,245,255,0.56)",spacing:1.8})}else{s.fillStyle="#ff3fc8",s.fillRect(28,28,30,456),s.fillStyle="#2fe7ff",s.fillRect(454,28,30,456),s.fillStyle="rgba(255,255,255,0.28)",s.fillRect(28,28,30,2),s.fillRect(454,28,30,2),s.fillStyle="rgba(0,0,0,0.22)",s.fillRect(55,28,3,456),s.fillRect(481,28,3,456),ye(s,"AWB 0824-08-01 \xB7 NIGHT RUN",108,50,{size:10,fill:"rgba(214,245,255,0.45)",spacing:1.6}),ye(s,"N//01",426,50,{size:10,fill:"rgba(214,245,255,0.35)",align:"right",spacing:1.6}),ye(s,"N//",108,172,{size:148,weight:800,font:dn,fill:"#f5fcff",spacing:4,glow:"#2fe7ff",glowBlur:18}),ye(s,"01",108,318,{size:148,weight:800,font:dn,fill:"#35e9ff",spacing:4,glow:"#ff3fc8",glowBlur:16}),ye(s,"NEON EXPRESS",108,414,{size:30,font:Qi,fill:"#e8f9ff",spacing:3}),ye(s,"KEEP THE CITY MOVING",108,456,{size:17,font:Qi,fill:"rgba(215,244,255,0.6)",spacing:2}),Ru(s,108,72,300,28,"#ffd35a","#06101d",16),s.save();let a=s.createLinearGradient(108,0,420,0);a.addColorStop(0,"rgba(180,235,255,0.5)"),a.addColorStop(.33,"rgba(235,250,255,0.24)"),a.addColorStop(.66,"rgba(180,235,255,0.5)"),a.addColorStop(1,"rgba(235,250,255,0.24)"),s.fillStyle=a,s.fillRect(108,472,312,8),s.fillStyle="rgba(3,10,18,0.55)";for(let l=0;l<16;l++)s.beginPath(),s.moveTo(108+l*20,480),s.lineTo(118+l*20,472),s.lineTo(122+l*20,472),s.lineTo(112+l*20,480),s.closePath(),s.fill();s.restore(),ye(s,"AWB 0824-08-01 \xB7 24H \xB7 SECTOR 08",108,488,{size:9,fill:"rgba(214,245,255,0.4)",spacing:1.4}),s.save();let c=s.createLinearGradient(392,0,414,0);c.addColorStop(0,"rgba(226,238,222,0.14)"),c.addColorStop(.5,"rgba(255,255,255,0.26)"),c.addColorStop(1,"rgba(226,238,222,0.12)"),s.fillStyle=c,s.beginPath(),s.moveTo(394,148),s.lineTo(412,150),s.lineTo(410,356),s.lineTo(392,354),s.closePath(),s.fill(),s.strokeStyle="rgba(255,255,255,0.18)",s.lineWidth=1,s.beginPath(),s.moveTo(398,152),s.lineTo(399,354),s.moveTo(406,154),s.lineTo(405,354),s.stroke(),s.restore()}s.save();for(let[a,c,l,h]of[[15,15,1,1],[497,15,-1,1],[15,497,1,-1],[497,497,-1,-1]]){let f=s.createLinearGradient(a,c,a+l*44,c+h*44);f.addColorStop(0,"rgba(170,220,255,0.32)"),f.addColorStop(.5,"rgba(80,120,160,0.18)"),f.addColorStop(1,"rgba(20,40,64,0.46)"),s.strokeStyle=f,s.lineWidth=7,s.lineCap="square",s.beginPath(),s.moveTo(a+l*42,c),s.lineTo(a,c),s.lineTo(a,c+h*42),s.stroke(),s.strokeStyle="rgba(210,240,255,0.25)",s.lineWidth=1.4,s.beginPath(),s.moveTo(a+l*38,c+h*3.2),s.lineTo(a+l*3.2,c+h*3.2),s.lineTo(a+l*3.2,c+h*38),s.stroke(),Tt(s,a+l*24,c+h*9,2,"rgba(170,208,240,0.5)"),Tt(s,a+l*9,c+h*24,2,"rgba(170,208,240,0.5)")}s.restore();for(let[a,c]of[[24,24],[488,24],[24,488],[488,488]])s.fillStyle="#0a1422",s.beginPath(),s.arc(a,c,9,0,Math.PI*2),s.fill(),s.fillStyle="rgba(160,220,255,0.35)",s.beginPath(),s.arc(a-2,c-2,3,0,Math.PI*2),s.fill();for(let[a,c]of[[512/2,14],[512/2,498],[14,512/2],[498,512/2]])Tt(s,a,c,2.2,"rgba(170,208,240,0.5)");s.save();for(let a=0;a<26;a++){s.strokeStyle=o.chance(.55)?`rgba(210,235,255,${o.range(.035,.1)})`:`rgba(0,0,0,${o.range(.08,.22)})`,s.lineWidth=o.range(.6,1.5);let c=o.range(18,494),l=o.range(18,494);s.beginPath(),s.moveTo(c,l),s.lineTo(c+o.range(-28,28),l+o.range(-3,3)),s.stroke()}return s.restore(),Ts(s,512,512,o,{streaks:12,drops:14,alpha:.11,color:"#cdeeff",edge:.25}),so(s,512,512,o,{count:40,alpha:.08}),zn(i)}function Du(){let t=Bn(384,192),i=t.getContext("2d"),s=rn(8204);i.fillStyle="#0a1324",i.fillRect(0,0,384,192),i.save();for(let o=0;o<46;o++)i.fillStyle=`rgba(180,220,255,${s.range(.012,.045)})`,i.fillRect(s.range(0,384),s.range(0,192),s.range(14,80),s.range(.6,1.6));for(let o=0;o<9;o++){let r=s.range(18,366),a=s.range(20,192*.7),c=s.range(14,52),l=i.createLinearGradient(0,a,0,a+c);l.addColorStop(0,"rgba(2,5,10,0.28)"),l.addColorStop(1,"rgba(2,5,10,0)"),i.fillStyle=l,i.fillRect(r,a,s.range(1,2.4),c)}i.restore(),i.strokeStyle="rgba(140,205,255,0.2)",i.lineWidth=1.5,ct(i,20,20,344,152,6),i.stroke(),i.fillStyle="rgba(110,200,255,0.05)",i.fillRect(22,78,340,1.2),i.fillRect(22,154,340,1.2),i.strokeStyle="#e8f7ff",i.lineWidth=8,i.strokeRect(9,9,366,174),i.save(),i.strokeStyle="rgba(255,255,255,0.35)",i.lineWidth=1.6,i.beginPath(),i.moveTo(13,179),i.lineTo(13,13),i.lineTo(371,13),i.stroke(),i.strokeStyle="rgba(0,0,0,0.35)",i.beginPath(),i.moveTo(371,13),i.lineTo(371,179),i.lineTo(13,179),i.stroke(),i.restore(),ye(i,"\u65B0\u6E2F \xB7 2088",384/2,36,{size:26,font:Ht,weight:700,fill:"#effbff",align:"center",spacing:4}),ye(i,"NR\xB70824",384/2,116,{size:96,font:dn,weight:800,fill:"#f7fdff",align:"center",spacing:1}),ye(i,"NEO RAIN DELIVERY",384/2,168,{size:18,font:Qi,fill:"#6cecff",align:"center",spacing:2.8});for(let[o,r]of[[26,26],[358,26],[26,166],[358,166]])Tt(i,o,r,3.2,"rgba(190,225,255,0.6)");ye(i,"SECTOR 08",40,32,{size:8,fill:"rgba(190,230,255,0.45)",spacing:1.2}),ye(i,"NEO RAIN",344,32,{size:8,fill:"rgba(190,230,255,0.45)",align:"right",spacing:1.2}),Nh(i,384,192,{alpha:.055,bands:2,start:.08,gap:.46,span:.13,lean:.16}),Ts(i,384,192,s,{streaks:8,drops:12,alpha:.12,color:"#d6f2ff",edge:.2}),so(i,384,192,s,{count:30,alpha:.08}),i.save();for(let o=0;o<12;o++){i.strokeStyle=`rgba(200,230,255,${s.range(.05,.14)})`,i.lineWidth=.8;let r=s.range(20,364),a=s.range(20,172);i.beginPath(),i.moveTo(r,a),i.lineTo(r+s.range(-24,24),a+s.range(-2,2)),i.stroke()}return i.restore(),zn(t)}function Nu(n=1){let i=rn(n*733+17),s=ii[n%ii.length],o=Bn(256,448),r=o.getContext("2d");r.fillStyle="#040a14",r.fillRect(0,0,256,448),r.save();for(let E=0;E<38;E++)r.fillStyle=`rgba(180,220,255,${i.range(.012,.045)})`,r.fillRect(i.range(0,256),i.range(0,448),i.range(8,42),i.range(.6,1.6));r.restore(),r.strokeStyle="rgba(150,220,255,0.35)",r.lineWidth=6,r.strokeRect(3,3,250,442);let a=r.createLinearGradient(0,0,256,0);a.addColorStop(0,s.c),a.addColorStop(.5,s.a),a.addColorStop(1,s.b),r.fillStyle=a,r.fillRect(14,14,228,58),r.fillStyle="rgba(255,255,255,0.22)",r.fillRect(14,14,228,2.4),r.fillStyle="rgba(3,10,20,0.28)",r.fillRect(14,68,228,4),r.strokeStyle="rgba(4,14,26,0.45)",r.lineWidth=1.6,r.strokeRect(14,14,228,58),r.save(),r.shadowColor=s.a,r.shadowBlur=12,r.fillStyle="rgba(255,255,255,0.5)",r.fillRect(18,22,1.8,42),r.fillRect(236,22,1.8,42),r.restore(),ye(r,"COLD DRINKS",256/2,44,{size:25,weight:700,font:dn,fill:s.ink,align:"center",spacing:2.4}),ye(r,"AQUA\xB788 / CHILLED",256/2,23,{size:7.5,fill:ae("#03101c",.7),align:"center",spacing:1.8}),Tt(r,22,22,1.8,"rgba(255,255,255,0.45)"),Tt(r,234,22,1.8,"rgba(255,255,255,0.45)"),Tt(r,22,64,1.8,"rgba(255,255,255,0.4)"),Tt(r,234,64,1.8,"rgba(255,255,255,0.4)"),r.save();for(let E of[26,180])for(let _=0;_<3;_++)r.fillStyle="rgba(2,6,12,0.58)",r.fillRect(E,75+_*4,50,2),r.fillStyle="rgba(160,210,250,0.16)",r.fillRect(E,77+_*4,50,.8);r.restore();let c=18,l=86,h=220,f=270,u=r.createLinearGradient(0,l,0,l+f);u.addColorStop(0,"#d9f8ff"),u.addColorStop(.5,"#7ccfee"),u.addColorStop(1,"#163a6a"),r.fillStyle=u,r.fillRect(c,l,h,f);for(let E=0;E<4;E++){let _=l+8+E*(f/4),b=f/4-10;r.fillStyle="rgba(3,8,18,0.55)",r.fillRect(c,_+b,h,5);for(let P=c+6;P<c+h-14;P+=i.range(18,26)){let S=i.range(11,17),A=i.range(b*.42,b*.92),R=_+b-A;r.fillStyle=i.pick([s.a,s.b,s.c,"#ffffff","#ffcc54","#ff555f","#57ffc0"]),ct(r,P,R,S,A,3),r.fill(),r.fillStyle="rgba(255,255,255,0.72)",r.fillRect(P+2,R+A*.2,S-4,Math.max(2,A*.12)),r.fillStyle="rgba(4,10,20,0.44)",r.fillRect(P+2,R+A*.58,S-4,A*.16),r.fillStyle="rgba(255,255,255,0.24)",r.fillRect(P+2,R+1.5,S-4,1.2)}r.fillStyle="rgba(170,220,255,0.18)",r.fillRect(c,_+b,h,1);for(let P=c+10;P<c+h-18;P+=i.range(34,58))r.fillStyle="rgba(244,251,255,0.8)",r.fillRect(P,_+b+1.2,10,4),r.fillStyle="rgba(5,11,22,0.7)",r.fillRect(P+1.5,_+b+2.6,5.4,1);for(let P=1;P<4;P++){let S=c+P*(h/4);r.fillStyle="rgba(3,8,18,0.32)",r.fillRect(S,_,1.5,b+5),r.fillStyle="rgba(170,220,255,0.09)",r.fillRect(S+1.5,_,.8,b+5)}}r.save(),r.beginPath(),r.rect(c,l,h,f),r.clip();for(let E=0;E<34;E++){let _=i.range(c+6,c+h-6),b=i.range(l+6,l+f-10),P=i.range(1,2.7),S=r.createRadialGradient(_-P*.3,b-P*.35,0,_,b,P);if(S.addColorStop(0,"rgba(255,255,255,0.55)"),S.addColorStop(.45,"rgba(190,235,255,0.24)"),S.addColorStop(1,"rgba(190,235,255,0)"),r.fillStyle=S,r.beginPath(),r.arc(_,b,P,0,Math.PI*2),r.fill(),i.chance(.24)){let A=r.createLinearGradient(_,b,_,b+P*7);A.addColorStop(0,"rgba(210,245,255,0.22)"),A.addColorStop(1,"rgba(210,245,255,0)"),r.fillStyle=A,r.fillRect(_-.6,b,1.2,P*7)}}r.restore(),r.save(),r.globalAlpha=.26,r.fillStyle="#ffffff",r.beginPath(),r.moveTo(c+10,l),r.lineTo(c+50,l),r.lineTo(c+10,l+f),r.lineTo(c-16,l+f),r.closePath(),r.fill(),r.beginPath(),r.moveTo(c+80,l),r.lineTo(c+94,l),r.lineTo(c+54,l+f),r.lineTo(c+40,l+f),r.closePath(),r.fill(),r.restore(),r.strokeStyle="#091423",r.lineWidth=8,r.strokeRect(c,l,h,f),r.save(),r.globalCompositeOperation="screen",r.fillStyle="rgba(255,255,255,0.16)",r.fillRect(c+h*.72,l+6,2.4,f-12),r.fillStyle="rgba(255,255,255,0.08)",r.fillRect(c+h*.18,l+6,1.2,f-12),r.restore(),r.strokeStyle="rgba(170,220,255,0.22)",r.lineWidth=1.4,r.strokeRect(c+5,l+5,h-10,f-10),r.fillStyle="rgba(210,245,255,0.16)",r.fillRect(c+6,l+f-6,h-12,1);let d=18,p=368,y=220,m=58,g=r.createLinearGradient(0,p,0,p+m);g.addColorStop(0,"#0a1627"),g.addColorStop(.5,"#07111f"),g.addColorStop(1,"#030912"),r.fillStyle=g,r.fillRect(d,p,y,m),r.strokeStyle="rgba(150,220,255,0.18)",r.lineWidth=1.4,r.strokeRect(d+.5,p+.5,y-1,m-1),r.fillStyle=ae(s.a,.5),r.fillRect(d+2,p+2,y-4,1.4),r.fillStyle=s.a,ct(r,30,380,48,30,4),r.fill(),r.fillStyle="rgba(255,255,255,0.2)",ct(r,32,382,44,4,2),r.fill(),r.fillStyle="rgba(3,10,20,0.35)",r.fillRect(34,390,40,1),r.fillRect(34,394,28,1),r.fillStyle="rgba(255,255,255,0.55)";for(let E=0;E<3;E++)r.fillRect(36+E*10,399,6,4);r.strokeStyle="rgba(255,255,255,0.3)",r.lineWidth=1,ct(r,30.5,380.5,47,29,4),r.stroke(),r.fillStyle=s.b,ct(r,88,380,26,30,4),r.fill(),r.fillStyle="rgba(2,6,12,0.8)",r.fillRect(97,384,8,22),r.fillStyle="rgba(255,255,255,0.25)",r.fillRect(98,385,1.5,20),r.fillStyle="#02060d",ct(r,118,376,34,16,3),r.fill(),r.fillStyle="rgba(190,240,255,0.7)",r.fillRect(122,386,26,2),r.fillStyle="rgba(120,255,190,0.8)",r.beginPath(),r.arc(147,380,1.5,0,Math.PI*2),r.fill(),r.strokeStyle="rgba(160,220,255,0.32)",r.lineWidth=1,ct(r,118.5,376.5,33,15,3),r.stroke(),r.fillStyle="#02060d",r.fillRect(158,376,12,16),r.strokeStyle="rgba(160,220,255,0.3)",r.strokeRect(158.5,376.5,11,15),r.fillStyle="rgba(2,5,10,0.9)",r.fillRect(162.5,378.5,3,7),r.fillStyle="rgba(190,230,255,0.35)",r.fillRect(163.5,378.5,1,7);for(let E=0;E<4;E++){let _=121+E*13;r.fillStyle=E===0?s.a:E===3?s.b:"rgba(40,62,90,0.9)",ct(r,_,401,9,10,2),r.fill(),r.fillStyle="rgba(255,255,255,0.25)",r.fillRect(_+1,402,7,1.5),r.strokeStyle="rgba(160,210,255,0.25)",r.lineWidth=.8,ct(r,_+.4,401.4,8.2,9.2,2),r.stroke()}ye(r,"CARD \xB7 COIN \xB7 SELECT",143,420,{size:6.4,fill:"rgba(200,235,255,0.55)",align:"center",spacing:1}),ye(r,"24H",226,397,{size:28,weight:700,font:dn,fill:"#f7fdff",align:"right",spacing:2}),Tt(r,23,373,1.7,"rgba(170,208,240,0.45)"),Tt(r,233,373,1.7,"rgba(170,208,240,0.45)"),ye(r,"\u96E8\u591C\u8865\u7ED9\u7AD9",256/2,434,{size:14,font:Ht,fill:"rgba(218,246,255,0.65)",align:"center",spacing:3}),Au(r,7,7,242,434,7,{light:"rgba(180,225,255,0.28)",dark:"rgba(0,0,0,0.4)",lineWidth:2});for(let[E,_]of[[11,11],[245,11],[11,437],[245,437]])Tt(r,E,_,2.2,"rgba(170,208,240,0.55)");r.save();for(let E=0;E<10;E++){r.strokeStyle=`rgba(190,225,255,${i.range(.05,.14)})`,r.lineWidth=1,r.beginPath();let _=i.range(10,246),b=448-i.range(8,36);r.moveTo(_,b),r.lineTo(_+i.range(4,20),b+i.range(-2,2)),r.stroke()}return r.restore(),zn(o)}function Uu(){let t=rn(8824),i=Bn(1024,300),s=i.getContext("2d");s.clearRect(0,0,1024,300),ct(s,10,10,1004,280,20),s.fillStyle="#05142a",s.fill(),si(s,1024,300,{vertical:[.25,.5,.75],dark:"rgba(0,0,0,0.2)",light:"rgba(255,255,255,0.045)",inset:24}),s.strokeStyle="#3fe4ff",s.lineWidth=8,s.shadowColor="#3fe4ff",s.shadowBlur=18,ct(s,10,10,1004,280,20),s.stroke(),s.shadowBlur=0,s.strokeStyle="rgba(120,231,255,0.35)",s.lineWidth=2,ct(s,26,26,972,248,13),s.stroke(),s.strokeStyle="rgba(190,235,255,0.18)",s.lineWidth=1.4,ct(s,30,30,964,240,11),s.stroke(),s.save(),s.strokeStyle="rgba(120,231,255,0.28)",s.lineWidth=2,s.setLineDash([7,11]),s.beginPath(),s.moveTo(72,210),s.lineTo(790,210),s.stroke(),s.setLineDash([]);for(let[o,r]of[[150,"N1"],[312,"N2"],[474,"N3"],[636,"N4"],[772,"08"]])s.fillStyle="#05142a",s.beginPath(),s.arc(o,210,6.5,0,Math.PI*2),s.fill(),s.strokeStyle="rgba(120,231,255,0.75)",s.lineWidth=2,s.beginPath(),s.arc(o,210,6.5,0,Math.PI*2),s.stroke(),s.fillStyle="rgba(191,238,255,0.55)",s.beginPath(),s.arc(o,210,2.2,0,Math.PI*2),s.fill(),ye(s,r,o,193,{size:10,fill:"rgba(191,238,255,0.55)",align:"center",spacing:1.4});s.restore(),ye(s,"ROUTE 08 \xB7 NEW HARBOR / CENTRAL",1024*.5,46,{size:12,fill:"rgba(191,238,255,0.5)",align:"center",spacing:2}),ye(s,"GRID 19-24",954,46,{size:11,fill:"rgba(191,238,255,0.38)",align:"right",spacing:1.6}),ye(s,"\u65B0\u6E2F",72,106,{size:82,font:Ht,weight:700,fill:"#f4fcff",spacing:6}),ye(s,"NEW HARBOR",300,82,{size:44,font:dn,weight:700,fill:"#77edff",spacing:4}),ye(s,"SECTOR 08  \u2191  CENTRAL",302,132,{size:28,font:Qi,fill:"#e6f8ff",spacing:2.4}),s.strokeStyle="#f2fcff",s.fillStyle="#f2fcff",s.lineWidth=18,s.lineCap="round",s.lineJoin="round",s.beginPath(),s.moveTo(840,138),s.lineTo(940,138),s.stroke(),s.beginPath(),s.moveTo(900,88),s.lineTo(948,138),s.lineTo(900,188),s.closePath(),s.fill(),s.beginPath(),s.moveTo(856,138),s.lineTo(818,92),s.moveTo(856,138),s.lineTo(818,184),s.stroke(),s.fillStyle="#ffcf5a",s.fillRect(64,226,896,4),s.fillStyle="rgba(255,255,255,0.22)",s.fillRect(64,226,896,1),s.fillStyle="rgba(0,0,0,0.35)",s.fillRect(64,230,896,1.2),ye(s,"RAIN CITY EXPRESSWAY  /  KEEP CLEAR  /  24H",70,258,{size:20,fill:"#bfeeff",spacing:3}),ye(s,"\u96E8\u591C\u8DEF\u6ED1 \xB7 \u6162\u884C",954,258,{size:20,font:Ht,fill:"#ffd77c",align:"right",spacing:4});for(let[o,r]of[[34,34],[990,34],[34,266],[990,266],[1024*.5,34],[34,300*.5],[990,300*.5]])Tt(s,o,r,3,"rgba(170,215,250,0.65)");return Nh(s,1024,300,{alpha:.05,bands:2,start:.07,gap:.45,span:.1,lean:.06}),Ts(s,1024,300,t,{streaks:14,drops:18,alpha:.14,color:"#bfe8ff",edge:.2}),so(s,1024,300,t,{count:64,alpha:.08}),zn(i)}function ro(n="HOLO-WHALE // 00",e="PROJECTION STABLE"){let s=Bn(512,176),o=s.getContext("2d");o.clearRect(0,0,512,176),o.strokeStyle="rgba(90,235,255,0.55)",o.lineWidth=2,o.beginPath(),o.moveTo(10,20),o.lineTo(170,20),o.lineTo(186,36),o.lineTo(186,140),o.lineTo(170,156),o.lineTo(10,156),o.stroke(),o.strokeStyle="rgba(90,235,255,0.26)",o.lineWidth=1.2,o.beginPath(),o.moveTo(17,28),o.lineTo(162,28),o.lineTo(178,44),o.lineTo(178,132),o.lineTo(162,148),o.lineTo(17,148),o.stroke(),o.save(),o.strokeStyle="rgba(90,235,255,0.28)",o.lineWidth=1.4,o.setLineDash([7,10]),o.beginPath(),o.moveTo(198,20),o.lineTo(498,20),o.moveTo(198,156),o.lineTo(498,156),o.stroke(),o.setLineDash([]),o.strokeStyle="rgba(90,235,255,0.55)",o.lineWidth=2,o.beginPath(),o.moveTo(484,20),o.lineTo(500,20),o.lineTo(500,36),o.stroke(),o.beginPath(),o.moveTo(484,156),o.lineTo(500,156),o.lineTo(500,140),o.stroke(),o.restore(),o.save();for(let a=28;a<150;a+=6)o.globalAlpha=.055,o.fillStyle="#59ebff",o.fillRect(200,a,298,1);o.globalAlpha=1;let r=o.createLinearGradient(0,48,0,72);r.addColorStop(0,"rgba(90,235,255,0)"),r.addColorStop(.5,"rgba(90,235,255,0.1)"),r.addColorStop(1,"rgba(90,235,255,0)"),o.fillStyle=r,o.fillRect(200,48,298,24),o.restore(),ye(o,"SYS.08",202,34,{size:9,fill:"rgba(180,245,255,0.5)",spacing:1.4}),ye(o,"LINK 98.2%",498,38,{size:10,fill:"rgba(180,245,255,0.62)",align:"right",spacing:1.4}),ye(o,"SYNC 0.04",498,54,{size:9,fill:"rgba(90,235,255,0.55)",align:"right",spacing:1.4}),ye(o,"SIG 88.4",220,104,{size:10,fill:"rgba(180,245,255,0.6)",spacing:1.4}),ye(o,"CH 08",463,104,{size:10,fill:"rgba(90,235,255,0.55)",align:"right",spacing:1.4}),o.save(),o.strokeStyle="rgba(90,235,255,0.4)",o.lineWidth=1.4,o.beginPath(),o.arc(474,80,10,0,Math.PI*2),o.stroke(),o.beginPath(),o.moveTo(474,63),o.lineTo(474,97),o.moveTo(457,80),o.lineTo(491,80),o.stroke(),o.fillStyle="rgba(180,245,255,0.7)",o.fillRect(472.5,78.5,3,3),o.restore(),ye(o,n,28,66,{size:24,fill:"#bff8ff",spacing:2,glow:"#42e8ff",glowBlur:10}),ye(o,e,28,108,{size:15,fill:"rgba(180,245,255,0.8)",spacing:1.8}),ye(o,"\u96E8\u591C 08",28,138,{size:15,font:Ht,fill:"#59eaff",spacing:3}),o.fillStyle="rgba(90,235,255,0.8)";for(let a=0;a<14;a++)o.fillRect(220+a*18,120,9,8+a%4*4);o.fillStyle="rgba(90,235,255,0.35)";for(let a=0;a<14;a++)o.fillRect(220+a*18,144,9,1.2);o.fillStyle="rgba(90,235,255,0.16)",o.fillRect(220,112,243,1),o.fillStyle="rgba(90,235,255,0.3)";for(let a=44;a<=140;a+=16)o.fillRect(20,a,4,1.2);return zn(s)}var Su,dn,Ht,Qi,ii,Tu,T_,wu,_u,xu,vu,Ba=Ot(()=>{Xt();Ms();Su=8,dn='"Bahnschrift SemiCondensed", "Bahnschrift", "Arial Narrow", "Segoe UI", sans-serif',Ht='"Microsoft YaHei", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif',Qi='"Cascadia Code", "Consolas", "SFMono-Regular", monospace',ii=[{a:"#2fe7ff",b:"#ff3fc8",c:"#6c5cff",d:"#ffe36a",ink:"#041023"},{a:"#ff3fc8",b:"#ffb24a",c:"#7650ff",d:"#72f4ff",ink:"#16061a"},{a:"#7a6cff",b:"#2fe7ff",c:"#ff43c8",d:"#f9fbff",ink:"#060b22"},{a:"#ffb24a",b:"#ff3d62",c:"#6d58ff",d:"#62e9ff",ink:"#180a08"},{a:"#4fffc2",b:"#2e8dff",c:"#8f65ff",d:"#ff62cc",ink:"#031216"},{a:"#ff6a36",b:"#ff3fc8",c:"#6d4dff",d:"#8ff2ff",ink:"#19070b"},{a:"#ffde5c",b:"#ff4d9f",c:"#664cff",d:"#70f0ff",ink:"#150f04"},{a:"#35f0ff",b:"#ff6bce",c:"#5060ff",d:"#fff4c2",ink:"#031124"}],Tu=["\u9713\u8679","\u96E8\u591C","\u672A\u6765","\u591C\u57CE","\u6D6E\u5149","\u4E0D\u591C","\u65B0\u6E2F","\u5E7B\u5883","\u96F6\u53F7\u533A","\u7535\u5B50\u68A6","\u96E8\u90FD","\u65E0\u7720"],T_=[["CYBER","NIGHTS"],["NEON","DISTRICT"],["AFTER","DARK"],["SYNTH","WAVE"],["NEW","TOKYO"],["ENDLESS","RAIN"],["DREAM","STATE"],["SIGNAL","LOST"]],wu=["\u96E8","\u591C","\u9713","\u68A6","\u7535","\u57CE","\u5149","\u672A","\u6765","\u96F6","\u5E7B","\u6E2F"],_u=["\u9713\u8679\u4FBF\u5229\u5E97","\u6DF1\u591C\u62C9\u9762","\u672A\u6765\u7535\u5B50","\u591C\u884C\u5531\u7247","24H \u836F\u5C40","\u96F6\u53F7\u9152\u5427","\u96E8\u90FD\u4E66\u5E97","\u5E7B\u5149\u5F71\u50CF","\u65B0\u6E2F\u8336\u5BA4","\u6781\u5149\u7F51\u5496"],xu=["NEON MART","MIDNIGHT RAMEN","FUTURE TECH","NIGHT RECORDS","24H PHARMACY","ZERO BAR","RAIN BOOKS","HALO CINEMA","HARBOR TEA","AURORA NET"];vu=[{bg:"#050a14",frame:"#0b1426",off:"#091322",lit:["#a9e8ff","#7cd8ff","#e9f8ff","#3389b8","#637fd0"],p:.3},{bg:"#060912",frame:"#111629",off:"#0b101e",lit:["#ffe2a8","#ffc478","#fff6df","#ff9b52","#7dbaff"],p:.28},{bg:"#070813",frame:"#16112a",off:"#0d0c1b",lit:["#ff86dc","#ffb1ee","#cf9cff","#8d70ff","#72e5ff"],p:.27},{bg:"#050b15",frame:"#0d1b2d",off:"#081322",lit:["#60f0ff","#a9f8ff","#3ac9ff","#d6fbff","#ff86df"],p:.34},{bg:"#060813",frame:"#10182a",off:"#0c1120",lit:["#f9fbff","#b5d9ff","#ffd28a","#ff6acb","#50e4ff","#9a7bff"],p:.4},{bg:"#04080f",frame:"#0a1220",off:"#070e19",lit:["#6bdfff","#2c7cff","#c5f2ff","#ff6fd0"],p:.18},{bg:"#050912",frame:"#101a2c",off:"#0a1422",lit:["#cdf3ff","#76d5ff","#f4fcff","#3f9ad6"],p:.46},{bg:"#070812",frame:"#150f27",off:"#0c0a18",lit:["#ff74d9","#ff4fc5","#e1a8ff","#9c7bff","#ffd2f3"],p:.33}]});function an(n,e=2.2){let t=`${n}:${e}`;return Hh.has(t)||Hh.set(t,_t(n,e)),Hh.get(t)}function Gh(n,e){let t=`${n}:${e}`;return Oh.has(t)||Oh.set(t,Iu(n,e)),Oh.get(t)}function Vh(){Wh()}function Wh(){if(!zh.length){for(let n=0;n<Fh;n++){let e=Cu(n),t=new gt({map:e,emissiveMap:e,emissive:new He(16777215),emissiveIntensity:.86,color:new He(8096168),roughness:.52,metalness:.35,fog:!0});zh.push(t)}ku=xt(395796,{roughness:.58,metalness:.48}),ri=xt(659744,{roughness:.45,metalness:.55}),D_=xt(725794,{roughness:.62,metalness:.28}),it=xt(857121,{roughness:.34,metalness:.82}),_e=xt(1713463,{roughness:.3,metalness:.88}),ws=xt(264209,{roughness:.6,metalness:.45}),za=_t(16722495,4.5),N_=xt(1976893,{roughness:.32,metalness:.86}),Hu=xt(1054501,{roughness:.36,metalness:.4,map:Pu()}),Hu.map.anisotropy=8,It=xt(1055533,{roughness:.38,metalness:.66}),Qt=xt(462104,{roughness:.42,metalness:.72}),Gt=xt(264207,{roughness:.82,metalness:.22}),Fu=new gt({color:11131135,roughness:.16,metalness:.08,transparent:!0,opacity:.24,depthWrite:!1,side:pt,fog:!0}),kh=xt(663608,{roughness:.12,metalness:.6,emissive:666698,emissiveIntensity:.45}),U_=xt(6968096,{roughness:.74,metalness:.16}),Gu=xt(726824,{roughness:.32,metalness:.65})}}function Ft(n,e,t=0,i=0,s=0){let o=new k(n,e);return o.position.set(t,i,s),o}function ut(n,e,t,i,s=0,o=0,r=0){return Ft(new Ce(n,e,t),i,s,o,r)}function Ii(){let n=new Map,e=(s,o,r)=>{let a=s;if(a.index){let l=a.toNonIndexed();a.dispose(),a=l}r&&a.applyMatrix4(r);let c=n.get(o);c||(c=[],n.set(o,c)),c.push(a)},t=(s,o,r,a,c,l)=>new lt().compose(new T(s,o,r),new nn().setFromEuler(new wn(a,c,l)),new T(1,1,1)),i=(s,o,r=0,a=0,c=0,l=0,h=0,f=0)=>{e(s,o,t(r,a,c,l,h,f))};return{add:i,addTransformed(s,o,r){e(s,o,r)},box(s,o,r,a,c=0,l=0,h=0,f=0,u=0,d=0){i(new Ce(o,r,a),s,c,l,h,f,u,d)},rounded(s,o,r,a,c,l=0,h=0,f=0,u=0,d=0,p=0,y=1){i(new Re(o,r,a,y,c),s,l,h,f,u,d,p)},cylinder(s,o,r,a,c,l=0,h=0,f=0,u=0,d=0,p=0){i(new Ve(o,r,a,c),s,l,h,f,u,d,p)},beam(s,o,r,a,c=a){let l=r[0]-o[0],h=r[1]-o[1],f=r[2]-o[2],u=Math.hypot(l,h,f);if(u<.001)return;let d=new nn().setFromUnitVectors(new T(1,0,0),new T(l/u,h/u,f/u)),p=new lt().compose(new T((o[0]+r[0])/2,(o[1]+r[1])/2,(o[2]+r[2])/2),d,new T(1,1,1));e(new Ce(u,c,a),s,p)},flush(s,o){for(let[r,a]of n){let c;if(a.length===1)c=a[0];else{c=on(a,!1);for(let h of a)h.dispose()}if(!c)continue;let l=new k(c,r);l.name=o,s.add(l)}n.clear()}}}function O_(n,e,t,i,s=2.55,o=3.25,r=0){let a=Math.max(2,Math.round(e/s)),c=Math.max(2,Math.round(i/s)),l=Math.max(2,Math.round(t/o)),h=n.attributes.uv,f=[[c/16,l/16],[c/16,l/16],[1,1],[1,1],[a/16,l/16],[a/16,l/16]];for(let u=0;u<6;u++){let[d,p]=f[u];for(let y=0;y<4;y++){let m=u*4+y,g=h.getX(m)*d+r,E=h.getY(m)*p+(u===4||u===5?r*.37:0);h.setXY(m,g,E)}}h.needsUpdate=!0}function Yt(n,e){let{kind:t="target",seed:i=1,height:s=10,width:o,x:r=0,y:a=10,z:c=0,rotY:l=0,intensity:h=1.85,additive:f,backing:u=!0,frame:d=!1,flicker:p=.16,scan:y=.2,frameColor:m,opacity:g=1,renderOrder:E=0}=e,_=Gh(t,i),b=ii[(i+3)%ii.length],P=o??s*_.aspect,S=f??_.additive,A=ur(_.texture,{intensity:h,additive:S,opacity:g,flicker:p,scan:y,seed:i*3.77+1.13,renderOrder:E}),R=new ot;R.name=e.name??`sign-${t}-${i}`,R.position.set(r,a,c),R.rotation.y=l,n.add(R);let B=Ii();if(!S&&u){let M=Ft(new Re(P+.36,s+.36,.2,1,.055),ws,0,0,-.11);if(M.name="sign-backing",R.add(M),d){let O=ut(P+.2,.12,.34,ws,0,-s/2-.15,-.02);R.add(O)}}let v=Ft(new St(P,s),A,0,0,.035);if(v.name="sign-face",v.renderOrder=E,R.add(v),d&&!S){let M=m??b.a,O=an(M,1.6),U=.11;R.add(ut(P+.44,U,.12,O,0,s/2+.16,.03)),R.add(ut(P+.44,U,.12,O,0,-s/2-.16,.03)),R.add(ut(U,s+.44,.12,O,-P/2-.16,0,.03)),R.add(ut(U,s+.44,.12,O,P/2+.16,0,.03))}if(S)for(let M of[-1,1])B.box(_e,.05,.14,.05,M*P*.28,s/2+.07,-.02),B.box(_e,.05,.14,.05,M*P*.28,-s/2-.07,-.02),B.box(_e,.08,.03,.05,M*(P/2+.02),s/2-.02,-.02),B.box(_e,.08,.03,.05,M*(P/2+.02),-s/2+.02,-.02);else{let O=u?-.015:-.035;B.box(Qt,P+.34,.13,.16,0,s/2+.085,O),B.box(Qt,P+.34,.13,.16,0,-s/2-.085,O),B.box(Qt,.13,s+.34,.16,-P/2-.085,0,O),B.box(Qt,.13,s+.34,.16,P/2+.085,0,O);for(let U of[-1,1])for(let z of[-1,1])B.cylinder(_e,.045,.045,.055,6,U*(P/2+.085),z*(s/2+.085),O+.08,Math.PI/2,0,0);if(u){B.rounded(Qt,P*.52,Math.max(.4,s*.42),.05,.02,0,0,-.235);for(let U of[-1,1])for(let z of[-1,1])B.cylinder(_e,.028,.028,.03,6,U*P*.22,z*s*.17,-.262,Math.PI/2,0,0);B.box(it,P*.62,.11,.28,0,s*.28,-.35),B.box(it,P*.62,.11,.28,0,-s*.28,-.35),B.box(it,.12,s*.52,.18,0,0,-.3),B.box(Gt,.24,.34,.12,P*.34,-s*.34,-.26),B.box(Qt,.04,Math.max(.4,s*.24),.04,P*.34,-s*.2,-.225)}}return B.flush(R,S?"sign-hanger":"sign-housing"),R}function B_(n,e,t=!0){let{w:i,d:s,h:o,roof:r="block"}=e,a=o+.34;if(r==="flat")return;let c=r==="spire"?i*.28:i*.38,l=r==="spire"?s*.28:s*.38,h=r==="spire"?2.6:3.2,f=Ft(new Re(c,h,l,1,.09),ku,0,a+h/2,0);n.add(f);let u=a+h;if(n.add(Ft(new Re(c+.32,.16,l+.32,1,.045),ri,0,u+.08,0)),e.roofNeon!==!1){let p=an(e.neon||Pe.cyan,1.5);n.add(ut(c+.18,.1,.12,p,0,u-.2,l/2+.065))}let d=u+.16;if(r==="antenna"||r==="spire"){let p=e.mastHeight??(r==="spire"?12+e.seed%7*1.7:7+e.seed%5*1.6);n.add(Ft(new Ve(.28,.34,.36,8),_e,0,d+.18,0)),n.add(Ft(new Ve(.15,.22,.5,8),it,0,d+.6,0));let y=ut(.18,p,.18,it,0,d+p/2,0);if(n.add(y),r==="spire"){let g=Ft(new Ci(.55,4.2,4,1),it,0,d+2.1,0);g.rotation.y=Math.PI/4,n.add(g)}d+=p,n.add(Ft(new Ve(.12,.2,.3,8),_e,0,d-.1,0));let m=Ft(new ht(.17,8,8),za,0,d+.1,0);if(n.add(m),t&&e.glowBeacon){let g=un(16724807,3.2,.7);g.position.set(0,d+.1,0),n.add(g)}}}function z_(n,e,t={}){let{w:i,d:s,h:o}=e,r=t.main??e.neon??Pe.cyan,a=t.accent??e.accent??Pe.pink,c=Xh(e),l=an(r,2),h=an(a,1.8);n.add(ut(.2,o*.82,.13,l,-i*.42,o*.5,s/2+.08)),n.add(ut(.2,o*.55,.13,h,i*.42,o*.36,s/2+.08)),n.add(ut(.13,o*.88,.2,l,c*(i/2+.07),o*.5,s*.38)),n.add(ut(i*.6,.13,.16,h,0,o-.65,s/2+.09))}function Xh(n){return n.side??(n.x<0?1:-1)}function k_(n){return n.style==="far"?0:n.style==="back"?1:2}function Ou(n,{face:e,side:t,w:i,d:s,u:o,y:r,scale:a=1}){let c=1*a,l=.72*a,h=.4*a,f=.02;if(e==="side"){let u=t*(i/2+h/2+f),d=t*(i/2+h+f);n.rounded(_e,h,l,c,.06*a,u,r,o),n.cylinder(Gt,.21*a,.21*a,.05,12,d,r+.06*a,o,0,0,Math.PI/2),n.cylinder(_e,.07*a,.07*a,.07,8,d,r+.06*a,o,0,0,Math.PI/2);for(let p=0;p<4;p++)n.box(Gt,.04,.028*a,c*.78,d,r-.17*a+p*.1*a,o);n.box(it,h+.14,.05,c*.86,t*(i/2+h/2+.05),r-l/2-.06,o),n.box(it,.07,.3,.07,t*(i/2+h*.78),r-l/2-.16,o-c*.32),n.box(it,.07,.3,.07,t*(i/2+h*.78),r-l/2-.16,o+c*.32)}else{let u=s/2+h/2+f,d=s/2+h+f;n.rounded(_e,c,l,h,.06*a,o,r,u),n.cylinder(Gt,.21*a,.21*a,.05,12,o,r+.06*a,d,Math.PI/2,0,0),n.cylinder(_e,.07*a,.07*a,.07,8,o,r+.06*a,d,Math.PI/2,0,0);for(let p=0;p<4;p++)n.box(Gt,c*.78,.028*a,.04,o,r-.17*a+p*.1*a,d);n.box(it,c*.86,.05,h+.14,o,r-l/2-.06,s/2+h/2+.05),n.box(it,.07,.3,.07,o-c*.32,r-l/2-.16,s/2+h*.78),n.box(it,.07,.3,.07,o+c*.32,r-l/2-.16,s/2+h*.78)}}function Bu(n,{face:e,side:t,w:i,d:s,u:o,y:r,scale:a=1}){let c=.95*a,l=1*a,h=.07*a;if(e==="side"){n.box(Qt,h,l,c,t*(i/2+h/2+.01),r,o);let f=t*(i/2+h+.02);for(let u=0;u<5;u++)n.box(Gt,.05*a,.09*a,c*.86,f,r-l*.32+u*l*.16,o)}else{n.box(Qt,c,l,h,o,r,s/2+h/2+.01);let f=s/2+h+.02;for(let u=0;u<5;u++)n.box(Gt,c*.86,.09*a,.05*a,o,r-l*.32+u*l*.16,f)}}function Bh(n,{face:e,side:t,w:i,d:s,u:o,yBottom:r,yTop:a}){let c=a-r;if(c<1.4)return;let l=.06;if(e==="side"){let h=t*(i/2+.06);n.cylinder(it,l,l,c,6,h,(r+a)/2,o);for(let f=r+1;f<a-.5;f+=4.2)n.box(_e,.16,.06,.17,t*(i/2+.035),f,o);n.box(it,.22,.16,.22,t*(i/2+.1),r+.06,o)}else{let h=s/2+.06;n.cylinder(it,l,l,c,6,o,(r+a)/2,h);for(let f=r+1;f<a-.5;f+=4.2)n.box(_e,.17,.06,.16,o,f,s/2+.035);n.box(it,.22,.16,.22,o,r+.06,s/2+.1)}}function F_(n,e,t,i){if(t<=0)return;let{w:s,d:o,h:r,seed:a=1}=e,c=e.cap===!1?r:r+.34,l=e.towerTier===!0,h=i.sign(),f=i.sign(),u=s/2-1.9,d=o/2-1.9,p={x:h*(l?u:s*.32),z:f*(l?d:o*.3)},y={x:-h*(l?u:s*.26),z:-f*(l?d:o*.25)},m={x:-h*(l?u:s*.3),z:f*(l?d:o*.28)},g=Math.min(1.7,Math.max(.95,s*.09)),E=Math.min(1.35,Math.max(.85,o*.085));n.rounded(_e,g,.8,E,.07,p.x,c+.4,p.z),n.cylinder(Gt,Math.min(g,E)*.28,Math.min(g,E)*.28,.06,12,p.x,c+.83,p.z),n.cylinder(_e,Math.min(g,E)*.11,Math.min(g,E)*.11,.08,8,p.x,c+.84,p.z);for(let _=0;_<2;_++)n.box(Gt,g*.72,.06,.04,p.x,c+.2+_*.14,p.z+f*(E/2+.026));if(n.rounded(It,g*.72,.62,E*.8,.055,y.x,c+.31,y.z),n.cylinder(it,.07,.09,1,6,m.x,c+.5,m.z),n.cylinder(_e,.13,.13,.07,8,m.x,c+1.04,m.z),t>=2){n.cylinder(it,.055,.075,.8,6,m.x+.36,c+.4,m.z-.3),n.cylinder(_e,.105,.105,.06,8,m.x+.36,c+.83,m.z-.3);let _=y.x+h*.45,b=y.z-f*.42,P=2+a%3*.35;if(n.box(_e,.07,P,.07,_,c+P/2,b),n.box(_e,.62,.045,.045,_,c+P*.82,b),n.box(_e,.045,.045,.44,_,c+P*.7,b),r>50){let S=h*(s/2-.85),A=-f*(o/2-.85);n.cylinder(_e,.055,.075,.8,6,S,c+.4,A),n.add(new ht(.14,8,8),za,S,c+.86,A)}}}function G_(n,e){let t=k_(e),{w:i,d:s,h:o,seed:r=1,bay:a=2.55,floor:c=3.25,plinth:l=!0}=e,h=Xh(e),f=e.hasShops===!0,u=rn((r+5)*7919+17),d=Ii(),p=e.cap===!1?o:o+.34,y=Math.max(2,Math.round(o/c)),m=o/y;if(l&&t>0?(d.rounded(ri,i+.72,.2,s+.72,.055,0,.1,0),d.rounded(ri,i+.64,.14,s+.64,.045,0,.72,0)):t>0&&(e.towerTier||e.style!=="far")&&d.rounded(It,i+.36,.24,s+.36,.06,0,.12,0),t>0){let A=l?.74:.28,R=o-.35,B=R-A;if(B>1)for(let v of[-1,1])for(let M of[-1,1])d.rounded(It,.34,B,.34,.055,v*(i/2-.04),(A+R)/2,M*(s/2-.04))}if(t===0){let A=o-.55;d.box(It,i+.24,.14,.14,0,A,s/2+.07),d.box(It,i+.24,.14,.14,0,A,-s/2-.07),d.box(It,.14,.14,s+.24,i/2+.07,A,0),d.box(It,.14,.14,s+.24,-i/2-.07,A,0)}else{let A=t===2?2:4;for(let R=A;R<y;R+=A){let B=m*R;B>o-1.2||(d.box(It,i+.12,.11,.12,0,B,s/2+.055),d.box(It,i+.12,.11,.12,0,B,-s/2-.055),d.box(It,.12,.11,s+.12,i/2+.055,B,0),d.box(It,.12,.11,s+.12,-i/2-.055,B,0))}d.rounded(It,i+.68,.2,s+.68,.05,0,o-.12,0)}let g=f?6.05:1.2,_=o-1.05-g;if(t>=1&&_>1.2){let A=t===2?1:2,R=Math.max(2,Math.round(s/a)),B=Math.max(2,Math.round(i/a));for(let v=A;v<R;v+=A){let M=-s/2+v*s/R;d.box(It,.1,_,.09,h*(i/2+.045),g+_/2,M)}for(let v=A;v<B;v+=A){let M=-i/2+v*i/B;d.box(It,.09,_,.1,M,g+_/2,s/2+.045)}}if(t>=1&&!e.towerTier&&o>10){let R=.92+u.range(-.05,.08),B=u.sign()*s*.3,v=u.sign()*i*.3;Ou(d,{face:"side",side:h,w:i,d:s,u:B,y:6.45,scale:R}),Ou(d,{face:"front",side:h,w:i,d:s,u:v,y:6.45,scale:R}),Bu(d,{face:"side",side:h,w:i,d:s,u:-B*.9,y:6.45,scale:.92}),t===2&&Bu(d,{face:"front",side:h,w:i,d:s,u:-v*.9,y:6.45,scale:.92});let M=l?.78:.3,O=o-.65;Bh(d,{face:"side",side:h,w:i,d:s,u:B>0?s/2-.9:-(s/2-.9),yBottom:M,yTop:O}),t===2&&(Bh(d,{face:"side",side:h,w:i,d:s,u:B>0?-(s/2-.9):s/2-.9,yBottom:M,yTop:O}),Bh(d,{face:"front",side:h,w:i,d:s,u:v>0?-(i/2-.9):i/2-.9,yBottom:M,yTop:O}))}let b=t===0?.3:.55,P=t===0?.16:.2,S=p+b/2;if(d.box(It,i+.44,b,P,0,S,s/2+.02),d.box(It,i+.44,b,P,0,S,-s/2-.02),d.box(It,P,b,s+.44,i/2+.02,S,0),d.box(It,P,b,s+.44,-i/2-.02,S,0),t>=1){let A=p+b+.03;d.box(_e,i+.52,.06,.28,0,A,s/2+.02),d.box(_e,i+.52,.06,.28,0,A,-s/2-.02),d.box(_e,.28,.06,s+.52,i/2+.02,A,0),d.box(_e,.28,.06,s+.52,-i/2-.02,A,0)}if(t>=2)for(let A of[-1,1])for(let R of[-1,1])d.rounded(_e,.34,.72,.34,.04,A*(i/2+.02),p+.36,R*(s/2+.02));F_(d,e,t,u),d.flush(n,"building-detail")}function V_(n,e){let{w:t,d:i,h:s}=e;if(s<14)return;let o=Xh(e),r=6.2,a=s-.9;if(a-r<3)return;let c=[];n.traverse(b=>{if(!b.isGroup)return;let P=b.children.find(A=>A.name==="sign-face");if(!P||!P.geometry?.parameters)return;let S=P.geometry.parameters;c.push({x:b.position.x,y:b.position.y,z:b.position.z,rotY:b.rotation.y,halfW:(S.width??0)/2,halfH:(S.height??0)/2})});let l=.62,h=(b,P)=>c.some(S=>{if(Math.abs(S.rotY)>.5!==b||S.y+S.halfH<r||S.y-S.halfH>a)return!1;let R=b?S.z:S.x,B=S.halfW;return P+l>R-B-.15&&P-l<R+B+.15}),f=i/2-.62,u=t/2-.62,d=null,p=0;for(let b of[!0,!1]){let P=b?[f,-f]:[u,-u];for(let S of P)if(!h(b,S)){d=b?"side":"front",p=S;break}if(d)break}if(!d)return;let y=Ii(),m=rn((e.seed+31)*277+5),g=o*(t/2+.09),E=i/2+.09,_=.27;if(d==="side"){let b=g;y.box(_e,.06,a-r,.06,b,(r+a)/2,p-_),y.box(_e,.06,a-r,.06,b,(r+a)/2,p+_);for(let S=r+.32;S<a-.1;S+=.58)y.box(_e,.045,.045,_*2+.06,b,S,p);for(let S=r+2.4;S<a-1.2;S+=5.8)y.box(it,.28,.06,.08,o*(t/2+.05),S,p-_-.02),y.box(it,.28,.06,.08,o*(t/2+.05),S,p+_+.02);let P=[r+.02,a-2.2];for(let S of P)S<r||S>a-.4||(y.rounded(_e,1,.1,1.3,.035,o*(t/2+.5),S,p),y.box(_e,.05,.85,.05,o*(t/2+.95),S+.47,p-.58),y.box(_e,.05,.85,.05,o*(t/2+.95),S+.47,p+.58),y.box(_e,.05,.85,.05,o*(t/2+.06),S+.47,p-.58),y.box(_e,.05,.85,.05,o*(t/2+.06),S+.47,p+.58),y.box(_e,.05,.05,1.2,o*(t/2+.95),S+.9,p),y.box(_e,.95,.05,.05,o*(t/2+.5),S+.9,p-.58),y.box(_e,.95,.05,.05,o*(t/2+.5),S+.9,p+.58))}else{let b=E;y.box(_e,.06,a-r,.06,p-_,(r+a)/2,b),y.box(_e,.06,a-r,.06,p+_,(r+a)/2,b);for(let S=r+.32;S<a-.1;S+=.58)y.box(_e,_*2+.06,.045,.045,p,S,b);for(let S=r+2.4;S<a-1.2;S+=5.8)y.box(it,.08,.06,.28,p-_-.02,S,i/2+.05),y.box(it,.08,.06,.28,p+_+.02,S,i/2+.05);let P=[r+.02,a-2.2];for(let S of P)S<r||S>a-.4||(y.rounded(_e,1.3,.1,1,.035,p,S,i/2+.5),y.box(_e,.05,.85,.05,p-.58,S+.47,i/2+.95),y.box(_e,.05,.85,.05,p+.58,S+.47,i/2+.95),y.box(_e,.05,.85,.05,p-.58,S+.47,i/2+.06),y.box(_e,.05,.85,.05,p+.58,S+.47,i/2+.06),y.box(_e,1.2,.05,.05,p,S+.9,i/2+.95),y.box(_e,.05,.05,.95,p-.58,S+.9,i/2+.5),y.box(_e,.05,.05,.95,p+.58,S+.9,i/2+.5))}y.flush(n,"building-access")}function Yh(n,e){let{x:t,z:i,w:s,d:o,h:r,baseY:a=0,facade:c=0,bay:l=2.55,floor:h=3.25,uvOffset:f=0,neon:u=Pe.cyan,accent:d=Pe.pink,plinth:p=!0,cap:y=!0}=e,m=new ot;m.position.set(t,a,i),n.add(m),H_.push({minX:t-s/2-1.1,maxX:t+s/2+1.1,minZ:i-o/2-1.1,maxZ:i+o/2+1.1,top:a+r+8.5});let g=new Ce(s,r,o);O_(g,s,r,o,l,h,f%1);let E=zh[Math.abs(c)%Fh],_=Ft(g,E,0,r/2,0);if(_.name="building-body",m.add(_),y){let b=ut(s+.42,.34,o+.42,ri,0,r+.17,0);b.name="roof-cap",m.add(b)}if(p){let b=ut(s+.5,.72,o+.5,ri,0,.36,0);b.name="plinth",m.add(b)}return e.roof!=="flat"&&B_(m,{...e,neon:u,w:s,d:o,h:r}),e.trim!==!1&&a===0&&z_(m,{...e,neon:u,accent:d},e.trimColors),G_(m,{...e,neon:u,accent:d}),m}function Vu(n,e,t){let i=e.x<0,s=i?e.w/2+.11:-e.w/2-.11,o=i?Math.PI/2:-Math.PI/2,r=i?1:-1,a=Math.min(5.2,(e.d-1.5)/4),c=a*2,h=(c+.55)/2,f=Ii(),u=40/1024,d=1-40/1024,p=1-448/512,y=1-104/512,m=.61,g=.61+116/1024,E=.61+116*.78/1024,_=1-138/512,b=1-(104+344*.54+12)/512;for(let P=0;P<2;P++){let A=(P===0?-1:1)*h,R=t+P*3,B=Lu(R),v=ii[R%ii.length],M=new Rt({map:B.texture,color:new He(.95,.95,.95),toneMapped:!1,side:pt,fog:!0}),O=Ft(new St(c,a),M,s,.18+a/2,A);O.name=`shopfront-${R}`,O.rotation.y=o,n.add(O);let U=.18+a+.16,z=ut(.98,.13,c+.1,it,s+r*.42,U,A);z.name="shop-awning",n.add(z);let C=an(P===0?v.a:v.b,1.8),D=ut(.08,.06,c*.9,C,s+r*.92,U-.1,A);D.name="shop-awning-light",n.add(D);let N=ie=>A+(i?-1:1)*(ie-.5)*c,H=ie=>.18+ie*a,K=s+r*.045;f.rounded(ws,.14,a+.22,c+.16,.04,s-r*.08,.18+a/2,A),f.box(Qt,.1,a+.06,.07,K,.18+a/2,N(-.01)),f.box(Qt,.1,a+.06,.07,K,.18+a/2,N(1.01)),f.box(It,.13,.1,c+.18,s+r*.05,.18+a+.04,A);let G=(y-p)*a,pe=(d-u)*c;for(let ie of[u,d])f.box(Qt,.1,G,.065,s+r*.055,H((p+y)/2),N(ie));f.box(Qt,.1,.075,pe,s+r*.055,H(y),A),f.box(It,.16,.1,pe+.26,s+r*.065,H(p),A),f.box(ri,.08,.1,c+.1,s+r*.035,.23,A),f.rounded(It,.5,.08,c+.24,.03,s+r*.27,.16,A);let F=N(m),he=N(g),X=H(p),Q=H(_),fe=(F+he)/2,j=Math.abs(he-F);for(let ie of[F,he])f.box(Qt,.11,Q-X,.075,s+r*.055,(X+Q)/2,ie);f.box(Qt,.11,.08,j,s+r*.055,Q,fe),f.box(It,.12,.06,j+.12,s+r*.07,X,fe);let Ie=H(b),W=N(E);f.rounded(_e,.075,.34,.05,.02,s+r*.075,Ie,W),f.box(_e,.06,.04,.05,s+r*.045,Ie-.12,W),f.box(_e,.06,.04,.05,s+r*.045,Ie+.12,W),f.box(it,.14,.22,c*.92,s+r*.83,U-.11,A),f.box(_e,.05,.05,c+.12,s+r*.42,U+.07,A);for(let ie of[-.38,-.19,0,.19,.38])f.box(it,.9,.05,.06,s+r*.42,U-.095,A+ie*c);for(let ie of[-.42,.42]){let re=A+ie*c;f.beam(it,[s+r*.03,U-.78,re],[s+r*.85,U-.08,re],.055,.055),f.box(_e,.12,.2,.15,s+r*.04,U-.8,re)}if(P===0){let ie=Ft(new St(5.2,c*2.15),new Rt({map:Es(),color:new He(v.a),transparent:!0,opacity:.22,blending:hn,depthWrite:!1,toneMapped:!1,side:pt}),s+r*2.6,.186,0);ie.rotation.x=-Math.PI/2,ie.name="shop-light-pool",ie.layers.set(1),ie.userData.noBounds=!0,n.add(ie)}}f.box(It,.22,a+.28,.34,s-r*.015,.16+a/2,0),f.box(_e,.06,a+.2,.08,s+r*.1,.16+a/2,0),f.flush(n,"shop-detail")}function De(n,e,t,i,s,o,r,a={}){return{kind:n,seed:e,height:t,x:i,y:s,z:o,rotY:r,...a}}function X_(n,e){let t=e.seed,i=e.x<0?e.w/2+.14:-e.w/2-.14,s=e.x<0?Math.PI/2:-Math.PI/2,o=e.d/2+.14,r=a=>Yt(n,a);switch(Vu(n,e,t*10+1),e.id){case"L0":{r(De("target",t+21,9,i,27.2,2.4,s,{frame:!0,frameColor:Pe.cyan})),r(De("vertical",t+22,13,i,14.2,-5.7,s)),r(De("glyphTile",t+23,5.2,i,35.1,4.4,s)),r(De("wide",t+24,3.6,-8,33.2,o+.25,0,{intensity:1.65})),r(De("glyph",t+25,7.4,i,31.5,-6.25,s,{intensity:2,additive:!0}));break}case"L1":{r(De("diamond",t+20,10.5,i,33.5,.5,s,{frame:!0,frameColor:Pe.pink})),r(De("wide",t+22,4.6,i,24.2,-2.2,s)),r(De("glyphVertical",t+24,12,i,14.2,7,s,{additive:!0,intensity:2})),r(De("wide",t+26,4,2,38.5,o+.1,0));break}case"L2":{r(De("target",t+20,14,i,47.5,2,s,{frame:!0,frameColor:Pe.cyan})),r(De("vertical",t+22,20,i,25.5,-.8,s)),r(De("glyphTile",t+24,7.8,i,60.5,3.4,s)),r(De("wide",t+26,5.2,1,53.5,o+.12,0,{intensity:1.8})),r(De("glyph",t+27,9,7.5,33.5,o+.4,0,{additive:!0}));break}case"L3":{r(De("diamond",t+20,12.5,i,33.5,.5,s,{frame:!0,frameColor:Pe.cyan})),r(De("wide",t+22,4.7,i,22.4,-2,s)),r(De("glyphTile",t+24,6,i,44,2.4,s)),r(De("wide",t+26,4.2,-5,40.5,o+.1,0));break}case"L4":{r(De("verticalNeon",t+20,22,i,54,0,s,{additive:!0,intensity:2.1})),r(De("target",t+22,12,i,29,0,s,{frame:!0})),r(De("wide",t+24,5.4,1,70,o+.12,0)),r(De("glyphTile",t+26,7,8,50,o+.16,0));break}case"L5":{r(De("target",t+20,10.5,i,39,-7,s)),r(De("vertical",t+22,16,i,21,0,s)),r(De("glyphVertical",t+24,13,i,44,6.3,s,{additive:!0})),r(De("wide",t+26,4.2,-2,51.5,o+.1,0));break}case"L6":{r(De("diamond",t+20,10.5,i,51,0,s)),r(De("verticalNeon",t+22,17,i,31,0,s,{additive:!0})),r(De("wide",t+24,5,0,63,o+.12,0));break}case"R0":{r(De("vertical",t+21,17,i,26.8,.4,s,{frame:!0,frameColor:Pe.pink})),r(De("glyphTile",t+23,5.5,i,38.4,-2.6,s)),r(De("wide",t+25,4.2,i,15.1,1.2,s,{intensity:1.75})),r(De("target",t+27,8.8,-1.5,30.5,o+.12,0));break}case"R1":{r(De("target",t+20,13,i,35.5,.5,s,{frame:!0,frameColor:Pe.cyan})),r(De("vertical",t+22,16,i,15.6,-.5,s)),r(De("glyphTile",t+24,6.2,i,45.2,1.2,s)),r(De("stripes",t+26,8.5,2.5,36.5,o+.12,0));break}case"R2":{r(De("verticalNeon",t+20,25,i,46,-.5,s,{additive:!0,intensity:2.15})),r(De("target",t+22,13,i,21,.5,s,{frame:!0,frameColor:Pe.pink})),r(De("glyphTile",t+24,8.5,i,65.8,.8,s)),r(De("glyph",t+26,10,5.5,63.2,o+.3,0,{additive:!0})),r(De("vertical",t+28,19,8.5,48,o+.15,0));break}case"R3":{r(De("wide",t+20,5.8,i,39.5,0,s,{frame:!0,frameColor:Pe.cyan})),r(De("vertical",t+22,17,i,19,-6.6,s)),r(De("target",t+24,9.5,i,49.2,.4,s)),r(De("glyphVertical",t+26,13,i,21,6.5,s,{additive:!0})),r(De("wide",t+28,4.6,0,51,o+.12,0));break}case"R4":{r(De("vertical",t+20,25,i,53,0,s,{frame:!0,frameColor:Pe.violet})),r(De("target",t+22,13,i,28,.5,s)),r(De("glyphTile",t+24,8,i,73,2,s)),r(De("wide",t+26,5.4,0,59,o+.12,0)),r(De("glyph",t+28,12,0,34,o+.35,0,{additive:!0}));break}case"R5":{r(De("verticalNeon",t+20,22,i,42,0,s,{additive:!0,intensity:2.05})),r(De("stripes",t+22,11,i,22.5,0,s)),r(De("target",t+24,10.5,i,59,0,s)),r(De("wide",t+26,4.4,0,55,o+.12,0));break}case"R6":{r(De("wide",t+20,5.5,i,48,0,s,{frame:!0,frameColor:Pe.pink})),r(De("target",t+22,13,i,28,0,s)),r(De("verticalNeon",t+24,19,i,62,0,s,{additive:!0})),r(De("glyph",t+26,11,0,66,o+.3,0,{additive:!0}));break}default:break}}function Y_(n,e){let t=Yh(n,{...e,hasShops:!0,uvOffset:e.seed%7*.11});return X_(t,e),V_(t,e),t}function Wu(n){Wh();let e=W_.find(i=>i.id===n);if(!e)throw new Error(`Unknown primary building: ${n}`);let t=new ot;return t.name=`asset-building-${n}`,Y_(t,e),t}function Xu(n=31){Wh();let e=new ot;e.name="asset-shopfront";let t={id:"SHOP",x:-1,z:0,w:6,d:20,h:7.6,facade:n%Fh,neon:Pe.cyan,accent:Pe.pink,roof:"flat",seed:n,trim:!1,plinth:!1,hasShops:!0},i=Yh(e,{...t,uvOffset:n%7*.11});return Vu(i,t,n*10+1),e.rotation.y=-Math.PI/2,e}function zu(n,{face:e,side:t,w:i,d:s,center:o,width:r,height:a,canopyY:c,neonMat:l}){let u=e==="front"?3:2;if(e==="front"){let d=s/2;n.rounded(ws,r+.5,a+.35,.14,.04,o,.74+a/2,d+.05);for(let p=0;p<=u;p++){let y=o-r/2+r*p/u;n.box(_e,.14,a,.18,y,.74+a/2,d+.14)}for(let p=0;p<u;p++){let y=o-r/2+r*(p+.5)/u;n.box(kh,r/u-.3,a-.35,.08,y,.74+(a-.35)/2+.06,d+.12),n.box(_e,.055,.55,.06,y+r/u*.28,.74+1.75,d+.17)}n.box(_e,r+.5,.2,.26,o,.74+a,d+.14),n.rounded(It,r+1.1,.18,.95,.05,o,c,d+.95/2-.02),n.box(l,r+.5,.055,.09,o,c-.11,d+.95-.08);for(let p of[-1,1])n.beam(_e,[o+p*(r/2+.35),c+.95,d+.02],[o+p*(r/2+.35),c+.1,d+.95*.82],.045,.045),n.box(l,.08,a*.6,.08,o+p*(r/2+.5),.74+a*.52,d+.08);n.rounded(ri,r+1.2,.58,.85,.04,o,.45,d+.4)}else{let d=t*i/2;n.rounded(ws,.14,a+.35,r+.5,.04,d+t*.05,.74+a/2,o);for(let p=0;p<=u;p++){let y=o-r/2+r*p/u;n.box(_e,.18,a,.14,d+t*.14,.74+a/2,y)}for(let p=0;p<u;p++){let y=o-r/2+r*(p+.5)/u;n.box(kh,.08,a-.35,r/u-.3,d+t*.12,.74+(a-.35)/2+.06,y),n.box(_e,.06,.55,.055,d+t*.17,.74+1.75,y+r/u*.28)}n.box(_e,.26,.2,r+.5,d+t*.14,.74+a,o),n.rounded(It,.95,.18,r+1.1,.05,d+t*(.95/2-.02),c,o),n.box(l,.09,.055,r+.5,d+t*(.95-.08),c-.11,o);for(let p of[-1,1])n.beam(_e,[d+t*.02,c+.95,o+p*(r/2+.35)],[d+t*.95*.82,c+.1,o+p*(r/2+.35)],.045,.045),n.box(l,.08,a*.6,.08,d+t*.08,.74+a*.52,o+p*(r/2+.5));n.rounded(ri,.85,.58,r+1.2,.04,d+t*.4,.45,o)}}function q_(n){let e=Ii();zu(e,{face:"front",side:1,w:34,d:26,center:0,width:9.2,height:5.15,canopyY:6.15,neonMat:an(Pe.cyan,2.2)}),zu(e,{face:"side",side:-1,w:34,d:26,center:0,width:6.2,height:4.45,canopyY:5.55,neonMat:an(Pe.violet,2)}),e.flush(n,"tower-lobby")}function Z_(n){let t=Ii();t.rounded(_e,5.6,.12,6,.045,0,22.34+.06,0);for(let s of[-1,1])for(let o of[-1,1])t.box(_e,.06,.9,.06,s*2.7,22.34+.57,o*2.9);t.box(_e,5.46,.05,.05,0,22.34+1,2.9),t.box(_e,5.46,.05,.05,0,22.34+1,-2.9),t.box(_e,.05,.05,5.86,2.7,22.34+1,0),t.box(_e,.05,.05,5.86,-2.7,22.34+1,0);let i=an(Pe.amber,2);for(let s of[-1,1]){let o=s*3.6,r=s*4.6;t.box(_e,.075,3,.075,o,22.34+1.5,r),t.box(_e,.75,.045,.045,o,22.34+2.5,r),t.box(_e,.045,.045,.55,o,22.34+2.2,r),t.box(it,.16,.12,.16,o,22.34+.08,r);let a=s*5.5,c=-s*6;t.cylinder(_e,.05,.07,.7,6,a,22.34+.35,c),t.add(new ht(.13,8,8),za,a,22.34+.78,c)}t.box(i,4.6,.05,.06,0,22.34+.02,2.94),t.flush(n,"tower-crown")}function Yu(n){let i=[{key:"base",x:18,z:-139,w:34,d:26,h:52,baseY:0,facade:5,neon:Pe.cyan,accent:Pe.pink,roof:"flat",seed:101,plinth:!0,trim:!1,towerTier:!0},{key:"mid",x:18,z:-140,w:24,d:20,h:34,baseY:52.34,facade:0,neon:Pe.cyan,accent:Pe.pink,roof:"flat",seed:102,plinth:!1,trim:!1,towerTier:!0},{key:"top",x:18,z:-141,w:13,d:14,h:22,baseY:86.68,facade:2,neon:Pe.cyan,accent:Pe.pink,roof:"antenna",seed:103,plinth:!1,trim:!1,mastHeight:13,roofNeon:!1,glowBeacon:!0,towerTier:!0}],s={};for(let d of i)s[d.key]=Yh(n,d);let o=s.base,r=s.mid,a=s.top;Yt(o,De("diamond",301,13.2,-9.2,14.2,13.16,0,{frame:!0,frameColor:Pe.cyan})),Yt(o,De("glyphTile",302,8.5,-9,45.4,13.16,0)),Yt(o,De("vertical",303,17.5,-8.9,30.5,13.2,0)),Yt(o,De("target",304,15.2,8.9,40.8,13.16,0,{frame:!0,frameColor:Pe.pink})),Yt(o,De("data",305,11.4,8.9,25.8,13.16,0)),Yt(o,De("wide",306,5.6,8.8,14.2,13.22,0)),Yt(o,De("verticalNeon",311,22,-17.14,35,-1.5,Math.PI/2,{additive:!0,intensity:2.2})),Yt(o,De("target",312,12,-17.14,14.5,5.4,Math.PI/2,{frame:!0})),Yt(o,De("glyphTile",314,7,-17.14,17.8,-7.6,Math.PI/2)),Yt(o,De("wide",313,4.6,-17.14,49,-5.2,Math.PI/2)),Yt(r,De("vertical",321,19,-5.4,19,10.26,0,{frame:!0,frameColor:Pe.cyan})),Yt(r,De("target",322,10,6.6,25.5,10.22,0)),Yt(r,De("data",323,8.5,6.6,12.6,10.22,0)),Yt(r,De("glyphVertical",324,17,-12.14,18,1.6,Math.PI/2,{additive:!0,intensity:2.1})),Yt(r,De("verticalNeon",325,17,12.14,18.5,1.6,-Math.PI/2,{additive:!0})),Yt(a,De("verticalNeon",331,15.5,0,12,7.25,0,{additive:!0,intensity:2.3})),Yt(a,De("glyphVertical",332,14.5,-6.64,11.8,0,Math.PI/2,{additive:!0,intensity:2.05})),Yt(a,De("vertical",333,15,6.64,12,0,-Math.PI/2));let c=an(Pe.cyan,2.5),l=an(Pe.pink,2.2),h=an(Pe.violet,2);for(let[d,p]of[[-16.85,13.12],[16.85,13.12],[-17.14,11.4],[-17.14,-11.4]])o.add(ut(.26,46,.2,c,d,28,p));o.add(ut(32,.22,.18,c,0,50.8,13.14)),o.add(ut(.18,46,.24,c,-17.12,28,0)),o.add(ut(.16,24,.22,l,16.95,32,12.5)),o.add(ut(.14,36,.2,l,.1,28,13.15));for(let[d,p]of[[-11.85,10.28],[11.85,10.28],[-12.14,8.2],[-12.14,-8.2]])r.add(ut(.22,31,.18,c,d,18,p));r.add(ut(22.5,.2,.16,l,0,32.6,10.28)),r.add(ut(.16,30,.2,h,-12.12,18,0));for(let[d,p]of[[-6.25,7.28],[6.25,7.28],[-6.64,5.8],[-6.64,-5.8]])a.add(ut(.18,21,.16,c,d,12,p));a.add(ut(11.8,.18,.15,l,0,21.2,7.28)),q_(o),Z_(a);let f=un(2872575,52,.08);f.position.set(18,102,-141),n.add(f);let u=un(16728008,42,.065);return u.position.set(32,32,-126),n.add(u),{groups:s,x:18,z:-139}}function qu(n,e,t,i,s=14282239,o=!0){let r=new ot;r.position.set(e,.16,t);let a=8.2,c=Ft(new Ve(.1,.15,a,8),it,0,a/2,0);r.add(c);let l=Ft(new Ve(.24,.34,.5,8),it,0,.25,0);r.add(l);let h=2.8,f=ut(h,.12,.16,it,i*h*.48,a-.22,0);f.rotation.z=i*-.12,r.add(f);let u=i*h*.98,d=ut(1.6,.12,.42,it,u,a-.52,0);r.add(d);let p=an(s,4);r.add(ut(1.35,.05,.3,p,u,a-.6,0));let y=ut(.22,.08,.22,an(Pe.cyan,2.2),0,a+.02,0);r.add(y);let m=Ii();m.rounded(_e,.78,.08,.78,.04,0,.04,0),m.cylinder(_e,.39,.39,.07,12,0,.085,0),m.cylinder(_e,.27,.27,.08,10,0,.53,0);for(let[E,_]of[[-1,-1],[1,-1],[-1,1],[1,1]])m.cylinder(_e,.045,.045,.07,6,E*.28,.105,_*.28);for(let[E,_]of[[1.35,.19],[3.15,.175],[5,.16],[6.85,.145]])m.cylinder(_e,_,_+.012,.14,10,0,E,0),m.cylinder(It,_-.035,_-.035,.03,10,0,E+.09,0);m.cylinder(_e,.17,.17,.18,10,0,a-.36,0),m.rounded(_e,.26,.42,.2,.03,0,1.25,.2),m.box(Gt,.17,.035,.02,0,1.38,.3),m.box(Gt,.17,.035,.02,0,1.28,.3),m.box(Gt,.17,.035,.02,0,1.18,.3),m.box(Gt,.045,.78,.045,0,.72,.18),m.beam(_e,[0,6.95,0],[i*1.55,7.86,0],.07,.07),m.beam(_e,[i*.15,7.72,0],[i*.75,7.9,0],.05,.05),m.box(_e,.08,.18,.48,u-i*.8,a-.52,0),m.box(_e,.08,.18,.48,u+i*.8,a-.52,0);for(let E=0;E<6;E++)m.box(Gt,1.42,.07,.028,u,a-.455,-.15+E*.06);m.rounded(Fu,1.5,.1,.38,.035,u,a-.6,0),m.flush(r,"lamp-details");let g=un(s,7.5,.55);if(g.position.set(u,a-.55,0),r.add(g),o){let E=Ft(new St(10,10),new Rt({map:Es(),color:new He(s),transparent:!0,opacity:.16,blending:hn,depthWrite:!1,toneMapped:!1}),u,.02,0);E.rotation.x=-Math.PI/2,E.name="lamp-light-pool",E.layers.set(1),E.userData.noBounds=!0,r.add(E)}return n.add(r),r}function Zu(n,e,t,i,s,o){let r=new ot;r.position.set(e,.16,t),r.rotation.y=i;let a=Ft(new Re(1.22,2.12,.86,1,.07),Gu,0,1.06,0);a.name="vending-body",r.add(a),r.add(Ft(new Re(1.3,.1,.94,1,.035),it,0,2.14,0));let c=Nu(s),l=new Rt({map:c,color:new He(.92,.92,.92),toneMapped:!1});r.add(Ft(new St(1.08,1.92),l,0,1.06,.435)),r.add(ut(1.12,.055,.05,an(o,3),0,2.12,.46)),r.add(ut(.05,1.8,.05,an(o,2.2),-.58,1.06,.44));let h=Ii();h.rounded(it,1.3,.16,.94,.035,0,.08,0),h.rounded(ri,1.24,.06,.88,.02,0,.02,0);for(let d of[-1,1])for(let p of[-1,1])h.box(_e,.07,2,.07,d*.6,1.1,p*.415),h.box(_e,.16,.07,.16,d*.55,2.08,p*.37);for(let d of[-1,1])h.box(Qt,.06,1.94,.055,d*.56,1.06,.447);h.box(Qt,1.16,.065,.06,0,2.05,.447),h.box(Qt,1.16,.065,.06,0,.075,.447),h.rounded(it,1.2,.14,.1,.03,0,2.12,.42);for(let d of[-1,1]){h.box(Qt,.035,.66,.4,d*.622,.86,-.1);for(let p=0;p<5;p++)h.box(Gt,.05,.065,.31,d*.645,.63+p*.115,-.1)}h.rounded(_e,.32,.19,.045,.02,-.26,.3,.47),h.box(Gt,.14,.028,.02,-.31,.34,.497),h.box(Gt,.06,.055,.02,-.17,.32,.497),h.box(an(o,2.2),.035,.028,.02,-.1,.36,.497),h.rounded(ws,.58,.1,.17,.02,.18,.055,.48),h.box(_e,.62,.035,.055,.18,.115,.56),h.box(_e,.05,.1,.06,-.13,.07,.5),h.box(_e,.05,.1,.06,.49,.07,.5),h.rounded(_e,.34,.48,.16,.025,.32,1.5,-.45),h.box(Gt,.04,1.72,.04,.32,.78,-.44),h.box(Gt,.05,.08,.05,.32,.15,-.44),h.flush(r,"vending-details");let f=un(o,3.6,.35);f.position.set(0,1.2,.7),r.add(f);let u=Ft(new St(3.6,3),new Rt({map:Es(),color:new He(o),transparent:!0,opacity:.2,blending:hn,depthWrite:!1,toneMapped:!1}),0,.03,1.6);return u.rotation.x=-Math.PI/2,u.name="vending-light-pool",u.layers.set(1),u.userData.noBounds=!0,r.add(u),n.add(r),r}function $u(n){let e=Uu(),t=new Rt({map:e,toneMapped:!1,transparent:!0,side:pt,fog:!0,color:new He(.92,.92,.92)}),i=Ft(new St(8.4,2.46),t,-12.8,8.2,-20.5);i.rotation.y=.04,i.name="street-sign-face",n.add(i);let s=-18.4,o=-20.65;n.add(Ft(new Ve(.12,.16,9.56,8),it,s,4.94,o));let r=Ii();r.rounded(ri,.96,.16,.96,.045,s,.24,o),r.rounded(_e,.64,.1,.64,.03,s,.37,o),r.cylinder(_e,.19,.22,.15,10,s,.5,o);for(let[h,f]of[[-1,-1],[1,-1],[-1,1],[1,1]])r.cylinder(_e,.042,.042,.075,6,s+h*.24,.405,o+f*.24);for(let h of[2.2,4.4,6.6,8.7])r.cylinder(_e,.19,.2,.14,10,s,h,o);r.rounded(_e,.24,.36,.1,.02,s,1.32,o+.16),r.box(Gt,.14,.035,.02,s,1.42,o+.22),r.box(Gt,.14,.035,.02,s,1.3,o+.22);let a=-13.3,c=ut(10.5,.14,.2,it,a,9.62,o);n.add(c),r.box(_e,.16,.24,.3,a-5.25,9.62,o),r.box(_e,.16,.24,.3,a+5.25,9.62,o),r.beam(_e,[s,7.2,o],[-14.35,9.53,o],.11,.11),r.beam(_e,[s,8.75,o],[-16.35,9.55,o],.085,.085),r.box(it,8.55,.16,.14,-12.8,9.35,-20.76),r.box(it,8.55,.16,.14,-12.8,6.95,-20.76),r.box(it,1.7,.12,.14,-17.55,6.95,-20.76);for(let h of[-16.3,-12.8,-9.3])r.box(_e,.08,.3,.08,h,9.5,-20.7),r.box(_e,.44,.22,.28,h,9.62,o);r.box(_e,.08,2.2,.08,-17.05,7.85,-20.7);let l=an(14677759,2.2);for(let h of[-16.3,-12.8,-9.3])r.box(_e,.08,.12,.1,h,9.56,-20.5),r.rounded(it,.3,.1,.22,.03,h,9.52,-20.42),r.box(l,.22,.028,.14,h,9.465,-20.42);r.flush(n,"street-sign-gantry"),n.add(ut(8.45,.08,.1,an(Pe.cyan,2),-12.8,6.93,-20.42))}var Fh,zh,ku,ri,D_,it,_e,ws,za,N_,Hu,It,Qt,Gt,Fu,kh,U_,Gu,Hh,H_,Oh,fv,uv,dv,W_,Ku=Ot(()=>{Xt();no();io();Ms();Ba();Fh=8,zh=[],Hh=new Map,H_=[];Oh=new Map;fv=new T,uv=new T,dv=new T;W_=[{id:"L0",x:-41.5,z:-4,w:29,d:20,h:38,facade:4,neon:Pe.cyan,accent:Pe.pink,roof:"spire",seed:3,mastHeight:9},{id:"L1",x:-51,z:-20,w:32,d:22,h:42,facade:6,neon:Pe.pink,accent:Pe.cyan,roof:"block",seed:5},{id:"L2",x:-50,z:-53,w:30,d:26,h:66,facade:2,neon:Pe.cyan,accent:Pe.violet,roof:"antenna",seed:7,mastHeight:16},{id:"L3",x:-48,z:-91,w:30,d:28,h:48,facade:3,neon:Pe.cyan,accent:Pe.pink,roof:"block",seed:9},{id:"L4",x:-41,z:-128,w:30,d:26,h:80,facade:1,neon:Pe.violet,accent:Pe.cyan,roof:"spire",seed:11,mastHeight:18},{id:"L5",x:-38,z:-166,w:28,d:28,h:58,facade:5,neon:Pe.pink,accent:Pe.cyan,roof:"antenna",seed:13,mastHeight:14},{id:"L6",x:-36,z:-202,w:26,d:30,h:72,facade:0,neon:Pe.cyan,accent:Pe.pink,roof:"block",seed:15},{id:"R0",x:47,z:-2,w:30,d:20,h:42,facade:2,neon:Pe.pink,accent:Pe.cyan,roof:"spire",seed:4,mastHeight:11},{id:"R1",x:40,z:-25,w:28,d:24,h:50,facade:0,neon:Pe.cyan,accent:Pe.pink,roof:"block",seed:6},{id:"R2",x:42,z:-57,w:30,d:26,h:74,facade:6,neon:Pe.cyan,accent:Pe.pink,roof:"antenna",seed:8,mastHeight:17},{id:"R3",x:42,z:-89,w:30,d:26,h:58,facade:3,neon:Pe.pink,accent:Pe.cyan,roof:"block",seed:10},{id:"R4",x:50,z:-120,w:30,d:30,h:86,facade:1,neon:Pe.violet,accent:Pe.cyan,roof:"spire",seed:12,mastHeight:20},{id:"R5",x:41,z:-156,w:28,d:28,h:66,facade:4,neon:Pe.pink,accent:Pe.cyan,roof:"antenna",seed:14,mastHeight:15},{id:"R6",x:36,z:-192,w:28,d:30,h:76,facade:2,neon:Pe.cyan,accent:Pe.pink,roof:"spire",seed:16,mastHeight:18}]});function Yn(n,e={}){let{exclude:t=null,minCount:i=2,name:s="static-merged"}=e;n.updateWorldMatrix(!0,!0);let o=new lt().copy(n.matrixWorld).invert(),r=new Map;n.traverse(l=>{if(!l.isMesh||l.isInstancedMesh||l.children.length>0||l.userData.noMerge||t&&t(l))return;let h=l.material;if(!h||Array.isArray(h)||h.transparent||h.isShaderMaterial)return;let f=l.geometry;if(!f||!f.attributes.position||!f.attributes.normal||!f.attributes.uv||Object.keys(f.attributes).sort().length!==3||f.morphAttributes&&Object.keys(f.morphAttributes).length>0)return;let d=[h.uuid,l.layers.mask,l.renderOrder,f.index?"indexed":"plain"].join("|"),p=r.get(d);p||(p={material:h,layerMask:l.layers.mask,renderOrder:l.renderOrder,meshes:[]},r.set(d,p)),p.meshes.push(l)});let a=0,c=0;for(let l of r.values()){if(l.meshes.length<i)continue;let h=[],f=!1;for(let p of l.meshes){p.updateWorldMatrix(!0,!1);let y=new lt().multiplyMatrices(o,p.matrixWorld),m=p.geometry.clone();if(m.applyMatrix4(y),h.push(m),m.attributes.position.count>2e5){f=!0;break}}if(f)continue;let u=null;try{u=on(h,!1)}catch(p){console.warn("[neon-rain] merge skipped:",p),u=null}if(!u){for(let p of h)p.dispose();continue}let d=new k(u,l.material);d.layers.mask=l.layerMask,d.renderOrder=l.renderOrder,d.name=s;for(let p of l.meshes)p.parent&&p.parent.remove(p),c++;n.add(d),a++}return{mergedGroups:a,removedMeshes:c}}function es(n){return n.traverse(e=>{e.userData.noMerge=!0}),n}var qh=Ot(()=>{Xt();io()});function K_(n,e){return new lt().compose(n,e,new T(1,1,1))}function jh(n,e,t){let i=(e+t)*.5,s=n.getPointAt(i),o=n.getTangentAt(i).normalize(),r=new nn().setFromUnitVectors($_,o),a=n.getPointAt(t).distanceTo(n.getPointAt(e));return{p:s,q:r,len:a,tangent:o,matrix:K_(s,r)}}function Xe(n,e,t,i,s,o,r=.07){let a=new Ce(s,o,e.len+r);a.translate(t,i,0),a.applyMatrix4(e.matrix),n.push(a)}function ed(n,e,t,i,s,o=0,r=0,a=0){return(o||r||a)&&n.applyMatrix4(new lt().makeRotationFromEuler(new wn(o,r,a))),n.translate(t,i,s),n.applyMatrix4(e.matrix),n}function We(n,e,t,i,s,o,r,a,c=0,l=0,h=0){n.push(ed(new Ce(o,r,a),e,t,i,s,c,l,h))}function ef(n,e,t,i,s,o,r,a,c,l=1,h=0,f=0,u=0){n.push(ed(new Re(o,r,a,l,c),e,t,i,s,h,f,u))}function Va(n,e,t,i,s,o,r,a=0){let c=new Ce(s,o,r);a&&c.rotateY(a),c.translate(e,t,i),n.push(c)}function di(n,e,t,i){if(!e.length)return null;let s=new k(on(e,!1),t);return i&&(s.name=i),n.add(s),s}function Te(n,e,t,i,s,o=0,r=0,a=0,c=0,l=0,h=0){let f=new k(new Ce(t,i,s),e);return f.position.set(o,r,a),f.rotation.set(c,l,h),n.add(f),f}function pn(n,e,t,i,s,o,r=1,a=0,c=0,l=0,h=0,f=0,u=0){let d=new k(new Re(t,i,s,r,o),e);return d.position.set(a,c,l),d.rotation.set(h,f,u),n.add(d),d}function Qu(n,e,t,i,s=4,o=32,r=!1){let a=new xn(t,r,"catmullrom",.25),c=new k(new Hn(a,o,i,s,r),e);return n.add(c),c}function J_(n,e,t,i,s,o=4,r=3){let a=Math.min(t,n,e),c=[],l=[{cx:n-a,cy:i+e-a,a0:0,a1:Math.PI/2},{cx:-n+a,cy:i+e-a,a0:Math.PI/2,a1:Math.PI},{cx:-n+a,cy:i-e+a,a0:Math.PI,a1:Math.PI*1.5},{cx:n-a,cy:i-e+a,a0:Math.PI*1.5,a1:Math.PI*2}];for(let h=0;h<4;h++){let f=l[h];for(let m=0;m<=o;m++){let g=f.a0+(f.a1-f.a0)*m/o;c.push(new T(f.cx+Math.cos(g)*a,f.cy+Math.sin(g)*a,s))}let u=l[(h+1)%4],d=c[c.length-1],p=u.cx+Math.cos(u.a0)*a,y=u.cy+Math.sin(u.a0)*a;for(let m=1;m<r;m++){let g=m/r;c.push(new T(d.x+(p-d.x)*g,d.y+(y-d.y)*g,s))}}return c}function Fa(n,e,t,i,s,o,r,a,c=64){let l=J_(t,i,s,o,r,4,3),h=new xn(l,!0,"catmullrom",.1),f=new k(new Hn(h,c,a,4,!0),e);return n.add(f),f}function Q_(n,e,t,i=80){let s=[];for(let o=0;o<=i;o++){let r=o/i;n.getPointAt(r,ka),n.getTangentAt(r,Ju).normalize(),Zh.crossVectors(ju,Ju).normalize(),s.push(new T(ka.x+Zh.x*e,ka.y+t,ka.z+Zh.z*e))}return new xn(s,!1,"catmullrom",.2)}function Li(n,e,t,i,s,o,r=100){let a=Q_(e,t,i,r),c=new Hn(a,r,s,5,!1),l=new k(c,o);return n.add(l),l}function pr(n,e){let t=n.getPointAt(e),i=n.getTangentAt(e).normalize(),s=new T().crossVectors(ju,i).normalize(),o=new T().crossVectors(i,s).normalize(),r=new lt().makeBasis(s,o,i);return{p:t,side:s,up:o,tangent:i,quaternion:new nn().setFromRotationMatrix(r),matrix:new lt().makeTranslation(t.x,t.y,t.z).multiply(r)}}function j_(){let t=Bn(1024,160),i=t.getContext("2d"),s=i.createLinearGradient(0,0,0,160);s.addColorStop(0,"#081524"),s.addColorStop(.5,"#050d19"),s.addColorStop(1,"#03070f"),i.fillStyle=s,i.fillRect(0,0,1024,160),i.fillStyle="#0a1322",i.fillRect(0,0,1024,14),i.fillRect(0,144,1024,16),i.fillStyle="rgba(255,255,255,0.14)",i.fillRect(0,14,1024,2),i.fillStyle="rgba(120,180,230,0.22)",i.fillRect(0,17,1024,1),i.fillStyle="rgba(150,215,255,0.16)",i.fillRect(18,20,988,2),i.fillStyle="rgba(2,8,16,0.85)";for(let c=0;c<=9;c++){let l=24+c*108.44444444444444;i.fillRect(l-2,18,4,122)}let o=9,r=24,a=(1024-r*2)/o;for(let c=0;c<o;c++){let l=r+c*a+7,h=24,f=a-14,u=110,d=c%3!==1;if(i.save(),ct(i,l-2,h-2,f+4,u+4,13),i.fillStyle="rgba(2,7,14,0.9)",i.fill(),i.restore(),ct(i,l,h,f,u,11),d){let y=i.createLinearGradient(0,h,0,h+u);y.addColorStop(0,"#f6ead6"),y.addColorStop(.38,"#d9efff"),y.addColorStop(.72,"#7fbbe6"),y.addColorStop(1,"#27527f"),i.fillStyle=y,i.fill()}else{let y=i.createLinearGradient(0,h,0,h+u);y.addColorStop(0,"#0c1c30"),y.addColorStop(.55,"#0a1729"),y.addColorStop(1,"#050c17"),i.fillStyle=y,i.fill()}i.save(),ct(i,l+2,h+2,f-4,u-4,9),i.clip();let p=i.createLinearGradient(0,h,0,h+18);p.addColorStop(0,d?"rgba(255,255,255,0.55)":"rgba(100,150,200,0.1)"),p.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=p,i.fillRect(l+4,h+2,f-8,18),i.strokeStyle=d?"rgba(9,22,38,0.55)":"rgba(80,130,180,0.22)",i.lineWidth=2,i.beginPath(),i.moveTo(l+6,h+20),i.lineTo(l+f-6,h+20),i.stroke();for(let y=0;y<4;y++){let m=l+f*(.16+y*.23);i.beginPath(),i.arc(m,h+26,4,0,Math.PI*2),i.stroke()}i.save(),i.globalAlpha=d?.1:.05,i.fillStyle="#ffffff",i.beginPath(),i.moveTo(l+f*.1,h),i.lineTo(l+f*.38,h),i.lineTo(l+f*.08,h+u),i.lineTo(l-f*.2,h+u),i.closePath(),i.fill(),i.beginPath(),i.moveTo(l+f*.55,h),i.lineTo(l+f*.66,h),i.lineTo(l+f*.34,h+u),i.lineTo(l+f*.23,h+u),i.closePath(),i.fill(),i.restore(),i.fillStyle=d?"rgba(18,42,68,0.42)":"rgba(3,9,17,0.75)";for(let y=0;y<3;y++){let m=l+f*(.22+y*.28);ct(i,m-17,h+u*.62,34,u*.42,9),i.fill()}if(d){i.fillStyle="rgba(6,14,26,0.72)";let y=l+f*(.25+c%4*.14);i.beginPath(),i.arc(y,h+u*.52,10,0,Math.PI*2),i.fill(),i.beginPath(),i.moveTo(y-15,h+u*.62),i.quadraticCurveTo(y-12,h+u*.57,y-7,h+u*.6),i.lineTo(y+7,h+u*.6),i.quadraticCurveTo(y+12,h+u*.57,y+15,h+u*.62),i.lineTo(y+17,h+u*1.02),i.lineTo(y-17,h+u*1.02),i.closePath(),i.fill(),i.fillStyle="rgba(8,18,32,0.35)",i.beginPath(),i.arc(y+f*.3,h+u*.58,7,0,Math.PI*2),i.fill(),i.fillRect(y+f*.3-9,h+u*.64,18,u*.36)}c%4===2&&(i.fillStyle="rgba(90,220,255,0.25)",i.fillRect(l+f*.62,h+u*.34,f*.16,3)),i.restore(),i.strokeStyle="rgba(5,12,22,0.92)",i.lineWidth=4,ct(i,l,h,f,u,11),i.stroke(),i.fillStyle="rgba(6,14,24,0.65)",i.fillRect(l+f*.5-1.5,h+3,3,u-6),i.strokeStyle="rgba(125,188,233,0.35)",i.lineWidth=2,ct(i,l,h,f,u,11),i.stroke(),i.fillStyle="rgba(255,255,255,0.45)",i.fillRect(l+6,h+6,f*.28,3),i.fillStyle="rgba(160,230,255,0.4)",i.fillRect(l+4,h+u-5,f-8,2),d&&(i.fillStyle=c%2?"rgba(255,190,90,0.8)":"rgba(130,240,255,0.8)",i.fillRect(l+f-10,h+u-11,4,3))}return zn(t)}function tf(n,e={}){let{track:t=!0,train:i=!0}=e,s=new xn([new T(-58,17.6,4),new T(-44,16,-14),new T(-33,14.6,-34),new T(-24,13.6,-53),new T(-17,12.7,-72),new T(-11,11.9,-94),new T(-6,11.3,-118),new T(-2.5,10.9,-136)],!1,"catmullrom",.35);s.arcLengthDivisions=360;let o=s.getLength(),r={deck:xt(1581619,{roughness:.42,metalness:.62}),rail:xt(2569289,{roughness:.3,metalness:.86}),support:xt(1120811,{roughness:.55,metalness:.45}),edge:xt(2767445,{roughness:.34,metalness:.8}),conduit:xt(726050,{roughness:.65,metalness:.35}),warning:xt(13211710,{roughness:.55,metalness:.2,emissive:4860928,emissiveIntensity:.35}),sensor:_t(9433855,1.7)},a=null,c=null;if(t){let l=[],h=[],f=[],u=[],d=[],p=[],y=[],m=[],E=[-1.25,0,1.25];for(let A=0;A<64;A++){let R=jh(s,A/64,(A+1)/64),B=R.len/2;Xe(l,R,0,-.27,4.2,.54,.1),Xe(l,R,0,-.92,1.55,.9,.08),Xe(l,R,-2.06,.12,.17,.58,.04),Xe(l,R,2.06,.12,.17,.58,.04),Xe(l,R,0,-1.3,2.04,.09,.06),Xe(l,R,-.8,-.96,.06,.58,.05),Xe(l,R,.8,-.96,.06,.58,.05),Xe(l,R,-.69,-.48,.25,.16,.06),Xe(l,R,.69,-.48,.25,.16,.06),Xe(f,R,-2.13,-.58,.16,.13,.05),Xe(f,R,2.13,-.58,.16,.13,.05),Xe(f,R,-2.06,.48,.25,.1,.06),Xe(f,R,2.06,.48,.25,.1,.06),Xe(l,R,-1.95,-.43,.26,.12,.05),Xe(l,R,1.95,-.43,.26,.12,.05),Xe(f,R,-2.06,.97,.055,.055,.05),Xe(f,R,2.06,.97,.055,.055,.05),Xe(f,R,-2.06,.74,.042,.042,.05),Xe(f,R,2.06,.74,.042,.042,.05);let v=(A%2===0?-1:1)*R.len*.25;for(let M of[-1,1])We(f,R,M*2.06,.73,v,.06,.54,.06);for(let M of E){let O=M===0?.14:.16;Xe(h,R,M,.018,.3,.04,.04),Xe(h,R,M,.035,O,.08,.06);for(let U of[-1,1]){let z=M+U*(M===0?.105:.115);We(f,R,z,.034,0,.075,.055,.14),We(f,R,z,.07,0,.035,.02,.035)}}Xe(u,R,-1.5,-.66,.76,.06,.05),Xe(u,R,-1.87,-.79,.05,.26,.05),Xe(u,R,-1.13,-.79,.05,.26,.05);for(let M of[-1.68,-1.48,-1.29])Xe(u,R,M,-.59,.1,.075,.05);if(Xe(u,R,1.55,-.63,.12,.12,.05),A%4===0&&(Xe(f,R,-1.5,-.73,.88,.05,.12),Xe(f,R,1.55,-.63,.19,.04,.14)),A%8===0&&(We(f,R,0,.012,-B,4.02,.035,.34),We(u,R,0,.02,-B,4.02,.012,.06),We(f,R,0,-.92,-B,1.66,.12,.14),We(u,R,-2.14,-.32,-B,.02,.5,.08),We(u,R,2.14,-.32,-B,.02,.5,.08)),A%16===7){let M=A%32===7?-1:1,O=M*2.5;We(y,R,M*2.33,-.04,0,.34,.72,1.34),We(f,R,O+M*.01,-.04,0,.025,.58,1.12),We(u,R,O+M*.025,.11,-.2,.012,.26,.52);for(let U=0;U<4;U++)We(f,R,O+M*.035,.02+U*.065,-.2,.014,.025,.46);We(u,R,O+M*.03,-.06,.28,.012,.44,.022),We(f,R,O+M*.035,-.08,.2,.015,.12,.035),We(d,R,O+M*.035,-.26,.28,.012,.13,.36),We(p,R,O+M*.035,.25,.44,.02,.06,.1),We(u,R,M*2.02,-.45,.5,.1,.28,.1),We(f,R,M*2.43,.35,0,.2,.05,1.4),We(f,R,M*2.43,-.4,0,.2,.05,1.4)}A%8===0&&We(p,R,-1.86,.08,B*.5,.16,.03,.28)}a=new k(on(l,!1),r.deck),a.name="guideway-deck",n.add(a);let _=new k(on(h,!1),r.rail);_.name="guideway-rails",n.add(_),di(n,f,r.edge,"guideway-edge-beams"),di(n,u,r.conduit,"guideway-conduits"),di(n,d,r.warning,"guideway-warning-boxes"),di(n,p,r.sensor,"guideway-marker-lights");let b=_t(Pe.cyan,2.7),P=_t(Pe.blue,2.4);Li(n,s,-2.1,-.38,.085,b,96),Li(n,s,2.1,-.38,.085,b,96),Li(n,s,0,-1.45,.11,P,80);for(let A of[.17,.32,.47,.61,.74,.86]){let R=pr(s,A),B=R.p.y-1.2,v=new Ce(1,B,1);v.translate(R.p.x,B/2,R.p.z),y.push(v);let M=new Re(1.06,Math.max(1,B-.6),1.06,1,.12);M.translate(R.p.x,B/2,R.p.z),m.push(M);let O=new Re(1.36,.6,1.36,1,.1);O.translate(R.p.x,B-.3,R.p.z),m.push(O);let U=new Re(1.5,.42,1.5,1,.1);U.translate(R.p.x,.66,R.p.z),m.push(U),Va(f,R.p.x,.9,R.p.z,1.74,.06,1.74);for(let H of[-1,1])for(let K of[-1,1])Va(f,R.p.x+H*.68,.955,R.p.z+K*.68,.12,.1,.12);for(let H of[-1,1])We(f,R,H*.62,1.02,0,.12,.3,.42),We(f,R,0,1.02,H*.62,.42,.3,.12);let z=new Ce(5,.5,.95);z.applyQuaternion(R.quaternion),z.translate(R.p.x,B-.1,R.p.z),y.push(z);let C=new Ce(1.9,.45,1.9);C.translate(R.p.x,.22,R.p.z),y.push(C),ef(m,R,0,B+.12,0,5.28,.3,1.16,.09,1);for(let H of[-1,1])ef(m,R,H*1.45,B+.42,0,.5,.56,.86,.07,1);for(let H of[-2.3,0,2.3])We(y,R,H,B+.27,0,.12,.08,1.1);for(let H of[-1,1]){We(f,R,H*2.56,B-.12,0,.07,.42,.94);for(let K of[-.32,.32])We(f,R,H*2.605,B-.12,K,.02,.08,.08)}for(let H of[-1,1])We(f,R,H*.96,B-.68,0,1.3,.14,.22,0,0,H*.78);for(let H=3.2;H<B-1.6;H+=3.2){let K=new Re(1.16,.16,1.16,1,.05);K.translate(R.p.x,H,R.p.z),m.push(K)}let D=B-1.4,N=1.25;if(D>N+.6){for(let H of[-1,1])We(f,R,-.68,(N+D)/2,H*.22,.05,D-N,.05);for(let H=N+.25;H<D;H+=.5)We(f,R,-.68,H,0,.04,.045,.46);for(let H of[N+.1,(N+D)/2,D-.1])for(let K of[-1,1])We(u,R,-.6,H,K*.22,.18,.06,.06)}We(u,R,.57,2.1,0,.04,.66,.62),We(d,R,.64,2.1,0,.14,.46,.54);for(let H of[-.14,0,.14])We(u,R,.72,2.1+H,0,.012,.075,.54);We(p,R,.74,2.44,.18,.02,.07,.12),We(f,R,.735,1.94,-.2,.025,.18,.05)}let S=new k(on(y,!1),r.support);S.name="guideway-supports",n.add(S),di(n,m,r.support,"guideway-supports-chamfer")}if(i){c=new ot,c.name="maglev-train",n.add(c);let l=new gt({color:15397887,roughness:.3,metalness:.25,emissive:9090286,emissiveIntensity:.82}),h=new gt({color:12176358,roughness:.3,metalness:.3,emissive:5010360,emissiveIntensity:.58}),f=xt(1516085,{roughness:.35,metalness:.7}),u=new Rt({map:j_(),color:new He(1.7,1.7,1.7),toneMapped:!1,side:pt}),d=_t(3116543,2.5),p=_t(Pe.cyan,2.8),y=_t(15924223,4.5),m=_t(16720952,4.2),g=xt(10335184,{roughness:.26,metalness:.9}),E=new Re(2.9,2.92,10.6,4,.5),_=new Re(1.2,.24,3.1,2,.1),b=new St(8.9,.82),P=new St(9.5,.17),S=new St(9.5,.06),A=new ht(1,20,14),R=new ht(.12,10,8),B=new Ce(1.6,.06,8.2),v=10.6,M=12.1,O=4,U=[],z=new mt(.15,.022,5,16),C=new ht(.12,10,7);for(let K=0;K<O;K++){let G=new ot,pe=K===0,F=K===O-1,he=new k(E,K%2===0?l:h);he.position.y=1.82,G.add(he);let X=new k(new Ce(2.5,.35,9.4),f);X.position.set(0,.34,0),G.add(X);let Q=new k(_,f);Q.position.y=3.38,G.add(Q);let fe=new k(new Ce(.34,.15,2.2),f);fe.position.set(0,3.58,-.2),G.add(fe);for(let W of[-1,1]){let ie=new k(b,u);ie.position.set(W*1.455,2.02,0),ie.rotation.y=W*Math.PI/2,G.add(ie);let re=new k(P,d);re.position.set(W*1.462,1.05,0),re.rotation.y=W*Math.PI/2,G.add(re);let q=new k(S,p);q.position.set(W*1.462,.91,0),q.rotation.y=W*Math.PI/2,G.add(q),Te(G,g,.045,.06,8.96,W*1.468,2.45,0),Te(G,g,.06,.055,8.96,W*1.474,1.585,0);for(let x of[-4.3,-1.45,.25,1.6,4.3])Te(G,g,.045,.86,.055,W*1.466,2.02,x);Te(G,f,.02,.028,9.2,W*1.456,1.44,0),Te(G,f,.02,.028,9.2,W*1.456,2.82,0);for(let x of[-3,2.9]){for(let J of[-1,1])Te(G,g,.045,2.26,.055,W*1.466,1.94,x+J*.51);Te(G,g,.05,.08,1.08,W*1.468,3.06,x),Te(G,g,.05,.05,1.06,W*1.47,.825,x),Te(G,f,.016,.03,.98,W*1.462,1.24,x),Te(G,p,.022,.03,.62,W*1.476,3.13,x);for(let J of[-1,1])Te(G,g,.028,.52,.028,W*1.48,1.72,x+J*.68)}for(let x of[-3.75,-1.25,1.25,3.75])Te(G,f,.018,.3,.05,W*1.258,.34,x);Te(G,g,.022,.035,9.28,W*1.27,.505,0),Te(G,f,.03,.065,9.32,W*1.265,.17,0)}let j=new k(B,p);j.position.set(0,.18,0),G.add(j);for(let W of[-1,1]){Te(G,f,.06,.1,8.72,W*1.275,.135,0),Te(G,g,.02,.03,8.2,W*1.31,.2,0);for(let ie of[-3.2,3.2])pn(G,f,.3,.22,1.55,.05,1,W*1.06,.26,ie),Te(G,g,.32,.03,.08,W*1.06,.16,ie+.55),Te(G,p,.03,.035,.42,W*1.285,.25,ie)}for(let W of[-1,1])for(let ie of[-3,2.9]){let re=new k(new Ce(.02,2.3,.04),f);re.position.set(W*1.46,1.95,ie),G.add(re)}for(let W of[-2.35,2.45]){pn(G,f,1.38,.1,1.72,.04,1,0,3.31,W),pn(G,f,1.18,.3,1.5,.09,2,0,3.47,W);for(let ie of[-1,1])for(let re=0;re<4;re++)Te(G,f,.02,.028,.92,ie*.598,3.39+re*.058,W);for(let ie of[-1,1])for(let re=0;re<3;re++)Te(G,f,.82,.02,.03,0,3.39+re*.055,W+ie*.77);Te(G,g,.32,.025,.44,0,3.63,W+.3),Te(G,f,.24,.035,.18,0,3.635,W-.34)}for(let W of[-1,1]){Te(G,f,.055,.06,8.9,W*.72,3.335,0);for(let ie of[-3.4,-.8,1.8,3.9])Te(G,g,.11,.035,.1,W*.72,3.37,ie)}Te(G,g,.2,.05,.32,.34,3.33,4.05),Te(G,f,.04,.5,.16,.34,3.6,4.05),Te(G,p,.05,.04,.08,.34,3.87,4.05),Te(G,g,.18,.045,.26,-.3,3.325,-4.1),Te(G,f,.035,.42,.14,-.3,3.56,-4.1);let Ie=new k(C,f);if(Ie.position.set(.3,3.4,3.65),Ie.scale.y=.55,G.add(Ie),!pe){pn(G,f,1.94,2.16,.68,.14,2,0,1.92,5.64);for(let W of[5.42,5.64,5.86])pn(G,f,2,2.22,.06,.1,1,0,1.92,W);pn(G,f,2.16,2.62,.1,.12,1,0,1.84,5.31),pn(G,f,.52,.38,.36,.1,1,0,.58,5.36),Te(G,g,.2,.16,.24,0,.55,5.74);for(let W of[-1,1])Te(G,f,.05,.05,.34,W*.22,.58,5.46)}if(!F){pn(G,f,1.94,2.16,.68,.14,2,0,1.92,-5.64);for(let W of[-5.42,-5.64,-5.86])pn(G,f,2,2.22,.06,.1,1,0,1.92,W);pn(G,f,2.16,2.62,.1,.12,1,0,1.84,-5.31),pn(G,f,.52,.38,.36,.1,1,0,.58,-5.36),Te(G,g,.2,.16,.24,0,.55,-5.74);for(let W of[-1,1])Te(G,f,.05,.05,.34,W*.22,.58,-5.46)}if(pe){let W=new k(A,l);W.scale.set(1.45,1.46,2.1),W.position.set(0,1.82,5.35),G.add(W),Fa(G,f,1.452,1.462,.5,1.82,4.72,.022,60),Fa(G,g,1.456,1.466,.5,1.82,4.66,.01,60);let ie=new k(new St(1.65,.5),u);ie.position.set(0,2.35,7.41),ie.rotation.x=-.28,G.add(ie);let re=new ot;re.position.set(0,2.35,7.41),re.rotation.x=-.28,G.add(re),Te(re,g,1.82,.06,.055,0,.285,.02),Te(re,g,1.82,.06,.055,0,-.285,.02);for(let q of[-1,1])Te(re,g,.06,.62,.055,q*.88,0,.02);Te(re,f,.05,.58,.04,0,0,.025),Te(re,f,.62,.028,.03,-.24,-.16,.06,0,0,.28),Te(re,f,.08,.05,.04,.1,-.2,.05);for(let q of[-1,1]){pn(G,f,.36,.3,.16,.09,1,q*.82,1.22,7.28);let x=new k(z,g);x.position.set(q*.82,1.22,7.39),G.add(x),Te(G,p,.28,.025,.035,q*.82,1.06,7.14);let J=new k(R,y);J.position.set(q*.82,1.22,7.35),G.add(J);let se=un(13628415,2.6,.8);se.position.set(q*.82,1.22,7.5),G.add(se)}pn(G,f,.84,.2,.22,.06,1,0,.87,6.9);for(let q=0;q<3;q++)Te(G,g,.64,.022,.035,0,.8+q*.058,7.025);Te(G,f,.03,.16,.05,0,.87,7.02),pn(G,f,.5,.34,.56,.1,1,0,.58,6.46),Te(G,g,.18,.14,.22,0,.55,6.82);for(let q of[-1,1])Te(G,f,.05,.05,.34,q*.2,.58,6.55)}if(F){let W=new k(A,l);W.scale.set(1.45,1.46,2.1),W.position.set(0,1.82,-5.35),G.add(W),Fa(G,f,1.452,1.462,.5,1.82,-4.72,.022,60),Fa(G,g,1.456,1.466,.5,1.82,-4.66,.01,60);for(let ie of[-1,1]){pn(G,f,.36,.3,.16,.09,1,ie*.84,1.28,-7.28);let re=new k(z,g);re.position.set(ie*.84,1.28,-7.39),G.add(re),Te(G,m,.28,.025,.035,ie*.84,1.1,-7.16);let q=new k(R,m);q.position.set(ie*.84,1.28,-7.36),G.add(q);let x=un(16722493,2.3,.75);x.position.set(ie*.84,1.28,-7.5),G.add(x)}pn(G,f,.84,.2,.22,.06,1,0,.84,-6.9);for(let ie=0;ie<3;ie++)Te(G,g,.64,.022,.035,0,.77+ie*.058,-7.025);Te(G,m,.5,.035,.04,0,2.45,-7.25),pn(G,f,.5,.34,.56,.1,1,0,.58,-6.46),Te(G,g,.18,.14,.22,0,.55,-6.82);for(let ie of[-1,1])Te(G,f,.05,.05,.34,ie*.2,.58,-6.55)}Yn(G,{name:"train-car"}),c.add(G),U.push(G)}let D=(K,G)=>{let pe=eo(G/o,5e-4,.9995),F=pr(s,pe);K.position.copy(F.p).addScaledVector(F.up,.16),K.quaternion.copy(F.quaternion)},N={offset:84,speed:8.5},H=K=>{let G=o+O*M+26,pe=(N.offset+K*N.speed)%G-12;for(let F=0;F<O;F++){let he=pe-F*M,X=he>4&&he<o-4;U[F].visible=X,X&&D(U[F],he)}};H(0),jr((K,G)=>H(G))}if(t){let l=new k(new St(6.4,2.2),ur(ro("MAGLEV // LINE 08","CPT HARBOR \xB7 4 MIN"),{intensity:1.5,additive:!0,opacity:.9,flicker:.22,scan:.3,seed:72}));l.position.set(-23.6,10.45,-53.6),l.rotation.y=Math.PI/2+.08,l.renderOrder=2,l.layers.set(1),n.add(l)}return{curve:s,length:o,train:c,guideway:a}}function td(n){let e=new xn([new T(61,11.5,-5),new T(49,10.9,-22),new T(38,10.3,-39),new T(27,9.8,-55),new T(15,9.35,-69),new T(1,8.95,-82),new T(-16,8.58,-93),new T(-34.6,8.18,-101.2)],!1,"catmullrom",.3);e.arcLengthDivisions=360;let t=e.getLength(),i=72,s=xt(1318963,{roughness:.34,metalness:.78}),o=xt(1845822,{roughness:.45,metalness:.58}),r=xt(2833753,{roughness:.3,metalness:.83}),a=xt(660256,{roughness:.62,metalness:.35}),c=xt(1252912,{roughness:.55,metalness:.45}),l=xt(13211710,{roughness:.55,metalness:.2,emissive:4860928,emissiveIntensity:.35}),h=new ti({color:9164543,roughness:.06,metalness:.15,transparent:!0,opacity:.18,side:pt,depthWrite:!1,emissive:995670,emissiveIntensity:.8}),f=[],u=[],d=[],p=[],y=[],m=[],g=[],E=[],_=[];for(let D=0;D<i;D++){let N=jh(e,D/i,(D+1)/i);if(Xe(f,N,0,-.16,3.7,.3,.08),Xe(f,N,0,3.08,3.35,.2,.08),Xe(u,N,-1.66,1.48,.072,2.7,.02),Xe(u,N,1.66,1.48,.072,2.7,.02),Xe(y,N,-1.88,-.2,.12,.32,.05),Xe(y,N,1.88,-.2,.12,.32,.05),Xe(d,N,-1.79,-.36,.15,.08,.05),Xe(d,N,1.79,-.36,.15,.08,.05),Xe(y,N,-1.72,3.07,.14,.26,.05),Xe(y,N,1.72,3.07,.14,.26,.05),Xe(y,N,-1.63,3.2,.16,.05,.05),Xe(y,N,1.63,3.2,.16,.05,.05),Xe(d,N,-1.67,.1,.09,.08,.05),Xe(d,N,1.67,.1,.09,.08,.05),Xe(d,N,-1.67,2.84,.09,.08,.05),Xe(d,N,1.67,2.84,.09,.08,.05),Xe(d,N,-1.675,2.56,.05,.055,.05),Xe(d,N,1.675,2.56,.05,.055,.05),D%2===0)for(let H of[-1,1])We(d,N,H*1.675,1.47,0,.075,2.66,.075);for(let H of[-1,1])D%2===0&&We(d,N,H*1.45,.56,0,.055,1.12,.055),Xe(d,N,H*1.45,.64,.045,.045,.05);for(let H of[-1,1])Xe(d,N,H*.95,-.42,.12,.24,.05);if(Xe(m,N,0,-.5,.46,.05,.05),Xe(m,N,-.24,-.42,.04,.16,.05),Xe(m,N,.24,-.42,.04,.16,.05),Xe(m,N,-.11,-.44,.08,.08,.05),Xe(m,N,.11,-.44,.08,.08,.05),D%4===0&&Xe(y,N,0,-.48,.56,.04,.12),D%2===0&&(Xe(p,N,0,2.93,.44,.055,.12),Xe(p,N,0,.035,1.2,.025,.12),Xe(d,N,-.3,2.985,.06,.085,.05),Xe(d,N,.3,2.985,.06,.085,.05)),D%4===0)for(let H of[-1,1])We(p,N,H*1.05,2.94,0,.16,.028,N.len*.62),We(y,N,H*1.05,2.972,0,.24,.045,N.len*.68),We(p,N,H*1.36,.03,0,.08,.022,N.len*.5)}let b=24;for(let D=0;D<=b;D++){let N=jh(e,Math.max(0,D/b-.003),Math.min(1,D/b+.003));Xe(d,N,-1.7,1.5,.16,2.94,.02),Xe(d,N,1.7,1.5,.16,2.94,.02),Xe(d,N,0,3.05,3.55,.16,.02),Xe(d,N,0,-.02,3.7,.18,.02),We(d,N,0,-.4,0,3.5,.08,.16);for(let H of[-1,1])We(d,N,H*.95,-.29,0,.08,.16,.12)}for(let D=0;D<b;D++){let N=pr(e,(D+.5)/b),K=t/b-.12,G=2.5,pe=Math.hypot(K,G),F=Math.atan2(K,G)*(D%2===0?1:-1);for(let he of[-1,1])We(d,N,he*1.735,1.47,0,.045,pe,.075,F,0,0)}for(let D of[.006,.994]){let N=pr(e,D);for(let H of[-1,1]){We(y,N,H*1.84,1.5,0,.22,2.96,.28),We(d,N,H*1.66,1.5,0,.12,2.78,.18);for(let K of[.45,2.55])We(y,N,H*1.99,K,0,.05,.12,.16)}We(y,N,0,3.04,0,3.94,.22,.3),We(y,N,0,-.08,0,3.94,.2,.32),We(d,N,0,2.9,0,3.26,.12,.18);for(let H of[-1,1])We(y,N,H*1.62,2.88,0,.42,.3,.22)}let P=new k(on(f,!1),o);n.add(P);let S=new k(on(u,!1),h);S.renderOrder=3,n.add(S);let A=new k(on(d,!1),s);n.add(A);let R=new k(on(p,!1),_t(14218495,2));n.add(R),di(n,y,r,"skybridge-trim"),di(n,m,a,"skybridge-cables"),di(n,g,l,"skybridge-warning");let B=_t(Pe.cyan,2.5),v=_t(Pe.pink,2.2);Li(n,e,-1.73,3.18,.075,B,100),Li(n,e,1.73,3.18,.075,B,100),Li(n,e,-1.75,-.3,.065,v,100),Li(n,e,1.75,-.3,.065,v,100),Li(n,e,-1.45,1.05,.035,B,80),Li(n,e,1.45,1.05,.035,B,80);for(let D of[.61,.75,.895]){let N=pr(e,D),H=N.p.y-.42,K=new Ce(.95,H,.95);K.translate(N.p.x,H/2,N.p.z),E.push(K);let G=new Ce(4.5,.45,.9);G.applyQuaternion(N.quaternion),G.translate(N.p.x,H-.05,N.p.z),E.push(G);let pe=new Ce(1.8,.42,1.8);pe.translate(N.p.x,.21,N.p.z),E.push(pe);let F=new Re(1,Math.max(1.5,H-.6),1,1,.12);F.translate(N.p.x,H/2,N.p.z),_.push(F);let he=new Re(1.3,.55,1.3,1,.1);he.translate(N.p.x,H-.3,N.p.z),_.push(he);let X=new Re(1.35,.36,1.35,1,.09);X.translate(N.p.x,.6,N.p.z),_.push(X),Va(y,N.p.x,.84,N.p.z,1.56,.06,1.56);for(let j of[-1,1])for(let Ie of[-1,1])Va(y,N.p.x+j*.6,.895,N.p.z+Ie*.6,.11,.09,.11);for(let j of[-1,1])We(y,N,j*.55,.96,0,.1,.28,.36),We(y,N,0,.96,j*.55,.36,.28,.1);ef(_,N,0,H+.06,0,4.74,.3,.98,.08,1);for(let j of[-2.05,0,2.05])We(E,N,j,H+.24,0,.1,.08,.9);for(let j of[-1,1]){We(y,N,j*2.3,H-.04,0,.07,.36,.82);for(let Ie of[-.28,.28])We(y,N,j*2.345,H-.04,Ie,.02,.08,.08)}for(let j of[-1,1])We(y,N,j*.84,H-.55,0,1.15,.13,.2,0,0,j*.78);for(let j=2.6;j<H-1.5;j+=2.8){let Ie=new Re(1.1,.16,1.1,1,.05);Ie.translate(N.p.x,j,N.p.z),_.push(Ie)}let Q=H-1.25,fe=1.2;if(Q>fe+.6){for(let j of[-1,1])We(y,N,-.64,(fe+Q)/2,j*.2,.05,Q-fe,.05);for(let j=fe+.25;j<Q;j+=.45)We(y,N,-.64,j,0,.04,.045,.42);for(let j of[fe+.1,(fe+Q)/2,Q-.1])for(let Ie of[-1,1])We(m,N,-.57,j,Ie*.2,.16,.055,.055)}We(m,N,.55,1.95,0,.04,.6,.56),We(g,N,.61,1.95,0,.12,.42,.48);for(let j of[-.12,0,.12])We(m,N,.68,1.95+j,0,.012,.07,.48);We(p,N,.7,2.25,.16,.02,.06,.1),We(y,N,.69,1.8,-.18,.02,.16,.04)}di(n,E,c,"skybridge-supports"),di(n,_,c,"skybridge-supports-chamfer");let M=[659483,1120295,13228264,1380383,1054752,14411506,1514018],O=new ot;for(let D=0;D<8;D++){let N=.42+D*.048+D%2*.012,H=pr(e,Math.min(.92,N)),K=new ot,G=M[D%M.length],pe=G>7829367,F=xt(G,{roughness:pe?.55:.7,metalness:pe?.12:.05,emissive:pe?2437438:0,emissiveIntensity:pe?.35:0}),he=new k(new Un(.2,.62,4,8),F);if(he.position.y=1.12,K.add(he),D%2===0){let j=new k(new Ve(.225,.32,.5,7,1,!0),F);j.position.y=.82,K.add(j)}else{let j=new k(new Ve(.22,.27,.28,7,1,!0),F);j.position.y=.98,K.add(j)}let X=new k(new Ve(.19,.235,.12,8,1,!0),F);X.position.y=1.56,K.add(X);let Q=new k(new ht(.14,10,8),F);if(Q.position.y=1.66,K.add(Q),D%4===0)Te(K,F,.27,.045,.3,0,1.785,.02),Te(K,F,.24,.03,.12,0,1.775,.18);else if(D%4===2){let j=new k(new ht(.085,8,6),F);j.position.set(0,1.76,-.12),K.add(j)}let fe=D%2===0?1:-1;for(let j of[-1,1]){let Ie=new k(new Un(.075,.55,3,6),F);Ie.position.set(j*.1,.47,fe*j*.12),Ie.rotation.x=j*fe*.25,K.add(Ie),Te(K,F,.16,.09,.32,j*.1,.165,.06+fe*j*.1);let W=new k(new Un(.06,.42,3,6),F);W.position.set(j*.26,1.14,0),W.rotation.z=j*.18,W.rotation.x=j*.12,K.add(W);let ie=new k(new Un(.05,.25,3,6),F);ie.position.set(j*.285,.86,.1),ie.rotation.x=-.45,ie.rotation.z=j*.08,K.add(ie);let re=new k(new ht(.055,8,6),F);re.position.set(j*.285,.72,.21),K.add(re)}if(D%4===1)Te(K,F,.32,.38,.18,0,1.15,-.22),Te(K,F,.22,.06,.1,0,1.38,-.2);else if(D%4===2)Te(K,F,.14,.28,.34,-.32,.92,.02),Te(K,F,.03,.52,.03,-.28,1.24,-.02,0,0,-.25);else if(D%4===3)Te(K,F,.34,.24,.08,.32,.66,.22),Te(K,F,.18,.05,.06,.32,.81,.22);else{let j=new k(new Ve(.018,.024,.72,5),F);j.position.set(-.36,.78,.14),K.add(j);let Ie=new k(new Ci(.06,.32,6),F);Ie.position.set(-.36,.52,.14),Ie.rotation.z=Math.PI,K.add(Ie),Te(K,F,.06,.08,.08,-.36,1.15,.14)}K.position.copy(H.p).addScaledVector(H.up,-.13).addScaledVector(H.side,(D%3-1)*.58),K.quaternion.copy(H.quaternion),K.rotateY(D%2===0?0:Math.PI),K.scale.setScalar(.94+D%3*.035),Yn(K,{name:"bridge-person"}),O.add(K)}Ha(O,1),n.add(O);let U=ro("SKYWALK // 08","PEDESTRIAN LINK \xB7 OPEN"),z=new k(new St(6.2,2.13),ur(U,{intensity:1.55,additive:!0,opacity:.9,flicker:.2,scan:.25,seed:92}));z.position.set(35.15,12.52,-42.1),z.rotation.y=-.68,z.renderOrder=4,z.layers.set(1),n.add(z);let C=new ot;C.name="skywalk-sign-mount",C.position.copy(z.position),C.rotation.y=z.rotation.y,n.add(C),Te(C,r,5.5,.14,.18,0,1.36,0),Te(C,s,5.2,.1,.32,0,1.28,0);for(let D of[-1,1]){Te(C,s,.16,.58,.16,D*2.55,1.08,0),Te(C,r,.4,.06,.4,D*2.55,.79,0);for(let N of[-.12,.12])Te(C,a,.05,.05,.05,D*2.55+N,.825,0);Te(C,s,.06,.7,.1,D*2.28,1.08,0,0,0,D*.65)}for(let D of[-2.3,-.85,.85,2.3])Te(C,s,.07,.26,.07,D,1.19,0),Te(C,r,.2,.06,.2,D,1.075,0);return Yn(C,{name:"skywalk-sign-mount"}),{curve:e,length:t,glass:S,slab:P}}function ex(){let t=[],i=[],s=[];for(let r=0;r<=68;r++){let a=r/68,c=-2.85+5.2*a,l=Math.pow(a,.64),f=1.22*Math.pow(Math.max(0,Math.sin(Math.PI*l)),.58);for(let u=0;u<=44;u++){let d=u/44,p=d*Math.PI*2,y=Math.cos(p)>0?.74:.86,m=Math.cos(p)*f*y-.06*Math.sin(Math.PI*a),g=Math.sin(p)*f;t.push(c,m,g),i.push(a,d)}}for(let r=0;r<68;r++)for(let a=0;a<44;a++){let c=r*45+a,l=c+44+1;s.push(c,l,c+1,l,l+1,c+1)}let o=new Pt;return o.setAttribute("position",new et(t,3)),o.setAttribute("uv",new et(i,2)),o.setIndex(s),o.computeVertexNormals(),o}function nd(n){let e=new Zi;e.moveTo(n[0][0],n[0][1]);for(let t=1;t<n.length;t+=2)t+1<n.length?e.quadraticCurveTo(n[t][0],n[t][1],n[t+1][0],n[t+1][1]):e.lineTo(n[t][0],n[t][1]);return e.closePath(),e}function $h(n){return new Ma(nd(n),16)}function Kh(n,e=[]){let i=nd(n).getPoints(24).map(r=>new T(r.x,r.y,0));i.length>1&&i[0].distanceToSquared(i[i.length-1])<1e-8&&i.pop();let s=new xn(i,!0,"catmullrom",.1),o=[new Hn(s,64,.015,4,!0)];for(let r of e){let a=new xn(r.map(([c,l])=>new T(c,l,0)),!1,"catmullrom",.25);o.push(new Hn(a,24,.011,4,!1))}return on(o,!1)}function Jh(n,e,t=1){let i=eo((n+2.85)/5.2,0,1),s=Math.pow(i,.64),r=1.22*Math.pow(Math.max(0,Math.sin(Math.PI*s)),.58)*t,a=Math.cos(e)>0?.74:.86;return new T(n,Math.cos(e)*r*a-.06*Math.sin(Math.PI*i),Math.sin(e)*r)}function Qh(n){let e=eo((n+2.85)/5.2,0,1),t=Math.pow(e,.64);return 1.22*Math.pow(Math.max(0,Math.sin(Math.PI*t)),.58)}function id(n){let e=new ot,t=new T(-17.5,49.5,-94);e.position.copy(t),e.scale.setScalar(5.35),e.rotation.z=.1,e.rotation.y=.08,n.add(e);let i={uTime:{value:0},uColorA:{value:new He(37104)},uColorB:{value:new He(8842495)},uIntensity:{value:1.65}},s=new zt({uniforms:i,vertexShader:`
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
    `,transparent:!0,blending:hi,depthWrite:!1,side:pt,toneMapped:!1,fog:!1}),o=new Rt({color:new He(8382719).multiplyScalar(1.2),transparent:!0,opacity:.52,blending:hn,depthWrite:!1,toneMapped:!1,fog:!1,side:pt}),r=new k(ex(),s);r.renderOrder=6,e.add(r);let a=new ot;a.position.set(2.1,0,0),e.add(a);let c=new k(new Ci(.55,2.2,22,1,!0),s);c.rotation.z=-Math.PI/2,c.scale.set(.82,1,1),c.position.set(1.1,0,0),a.add(c);let l=[[1.72,.06],[2.25,.95],[2.78,1.58],[2.77,.92],[3.12,.34],[2.82,.12],[2.74,-.56],[2.36,-1.08],[1.78,-.1]],h=new k($h(l),s);h.position.set(.05,0,0),h.renderOrder=6,a.add(h);let f=new k(Kh(l,[[[1.8,.05],[2.3,.72],[2.78,1.5]],[[1.82,-.05],[2.24,-.5],[2.68,-.82]]]),o);f.position.z=.004,f.renderOrder=7,f.castShadow=!1,h.add(f);let u=[[0,.08],[.2,-.45],[.82,-.98],[1.02,-1.16],[.72,-.37],[.32,.1]],d=$h(u),p=[];for(let C of[-1,1]){let D=new k(d,s);D.position.set(-.55,-.72,C*.8),D.rotation.y=C*.3,D.rotation.x=C*.22,D.rotation.z=-.85,D.renderOrder=6,e.add(D);let N=new k(Kh(u,[[[.12,0],[.5,-.5],[.92,-1.02]],[[.2,0],[.42,-.28],[.66,-.6]]]),o);N.position.z=.004,N.renderOrder=7,N.castShadow=!1,D.add(N),p.push(D)}let y=[[0,0],[.12,.26],[.34,.58],[.46,.66],[.42,.34],[.4,0]],m=new k($h(y),s);m.position.set(.5,.86,0),m.renderOrder=6,e.add(m);let g=new k(Kh(y,[[[.04,.02],[.2,.3],[.42,.58]]]),o);g.position.z=.004,g.renderOrder=7,g.castShadow=!1,m.add(g);let E=_t(8844031,1.35);for(let[C,D]of[[-2.25,.48],[-1.5,1.16],[1.15,.8]]){let N=new k(new mt(D,.018,5,44),E);N.rotation.y=Math.PI/2,N.position.x=C,N.scale.y=.82,e.add(N)}let _=[];for(let C of[Math.PI,Math.PI-.32,Math.PI+.32,Math.PI-.62,Math.PI+.62]){let D=[];for(let H=0;H<=28;H++){let K=-2.35+4.3*H/28;D.push(Jh(K,C,1.012))}let N=new xn(D,!1,"catmullrom",.2);_.push(new Hn(N,48,.012,4,!1))}for(let C of[-2.55,-.65,.2,.9,1.55,1.95]){let D=Math.max(.12,Qh(C)*1.018),N=new mt(D,.011,5,40);N.rotateY(Math.PI/2),N.scale(1,.82,1),N.translate(C,0,0),_.push(N)}for(let C of[-2.15,-1.75,-1.35,-.95,-.55,-.15,1.2,1.55,1.9]){let D=Qh(C)*1.012,N=eo((C+2.85)/5.2,0,1),H=D*.74-.06*Math.sin(Math.PI*N),K=new Ce(.3,.05,.42);K.rotateZ(Math.atan2(Jh(C+.15,0,1.012).y-Jh(C-.15,0,1.012).y,.3)),K.translate(C,H+.035,0),_.push(K)}for(let C of[-2.45,1.95]){let D=Qh(C)*1.2,N=new mt(D,.012,5,44);N.rotateY(Math.PI/2),N.scale(1,.84,1),N.translate(C,0,0),_.push(N)}for(let C of[-1,1]){let D=new mt(.135,.016,5,18);D.translate(-1.92,.15,C*1.105),_.push(D)}let b=new k(on(_,!1),o);b.name="whale-holo-detail",b.renderOrder=7,b.castShadow=!1,b.receiveShadow=!1,e.add(b);let P=new k(new St(.66,.227),ur(ro("BIO-SCAN // 08","MASS 42T \xB7 SIGNAL STABLE"),{intensity:1.25,additive:!0,opacity:.82,flicker:.22,scan:.3,seed:118}));P.position.set(-1.25,.62,1.12),P.rotation.y=.18,P.renderOrder=8,P.layers.set(1),P.castShadow=!1,e.add(P);let S=_t(14679551,5);for(let C of[-1,1]){let D=new k(new ht(.095,12,9),S);D.position.set(-1.92,.15,C*1.08),e.add(D);let N=new xn([new T(-2.72,-.06,C*.36),new T(-2.38,-.3,C*.78),new T(-1.8,-.43,C*1),new T(-1.18,-.38,C*1.1)]),H=new k(new Hn(N,20,.018,5,!1),_t(10483455,2.2));e.add(H)}let A=un(2871295,26,.11,{renderOrder:1});A.position.set(.5,.4,-1.2),e.add(A);let R=un(5920255,18,.07,{renderOrder:1});R.position.set(1.5,-.6,.5),e.add(R);let B=rn(808),v=170,M=new Float32Array(v*3);for(let C=0;C<v;C++)M[C*3]=B.range(-20,22),M[C*3+1]=B.range(-9,11),M[C*3+2]=B.range(-7,7);let O=new Pt;O.setAttribute("position",new cn(M,3));let U=new Gr({map:Es(),color:new He(7138559),size:.42,sizeAttenuation:!0,transparent:!0,opacity:.8,blending:hn,depthWrite:!1,toneMapped:!1}),z=new ga(O,U);return z.position.copy(t),z.layers.set(1),n.add(z),jr((C,D)=>{i.uTime.value=D,e.position.y=t.y+Math.sin(D*.42)*.95+Math.sin(D*.91)*.28,e.position.x=t.x+Math.sin(D*.26)*.8,e.rotation.z=.1+Math.sin(D*.37)*.035,e.rotation.y=.08+Math.sin(D*.22)*.035,a.rotation.z=.22+Math.sin(D*1.15)*.17,a.rotation.y=Math.sin(D*.84)*.12,p[0].rotation.z=-.85+Math.sin(D*1.02)*.12,p[1].rotation.z=-.85-Math.sin(D*1.02+.6)*.12,z.rotation.y=D*.015,z.position.y=t.y+Math.sin(D*.42)*.6,U.opacity=.65+Math.sin(D*1.7)*.12}),{whale:e,holoUniforms:i,tail:a}}function tx(){if(Ga)return Ga;let n=512,e=128,t=Bn(n,e),i=t.getContext("2d");i.clearRect(0,0,n,e);let s=i.createLinearGradient(0,0,n,0);s.addColorStop(0,"rgba(255,255,255,0.95)"),s.addColorStop(.06,"rgba(255,255,255,0.8)"),s.addColorStop(.28,"rgba(255,255,255,0.3)"),s.addColorStop(.62,"rgba(255,255,255,0.08)"),s.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=s,i.fillRect(0,0,n,e),i.globalCompositeOperation="destination-in";let o=i.createLinearGradient(0,0,0,e);return o.addColorStop(0,"rgba(0,0,0,0)"),o.addColorStop(.3,"rgba(0,0,0,0.8)"),o.addColorStop(.5,"rgba(0,0,0,1)"),o.addColorStop(.7,"rgba(0,0,0,0.8)"),o.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=o,i.fillRect(0,0,n,e),Ga=zn(t),Ga}function sd(n){let e=new ot,t=new gt({color:1451582,roughness:.32,metalness:.82}),i=new gt({color:2833756,roughness:.28,metalness:.85}),s=new gt({color:662579,roughness:.08,metalness:.6,emissive:new He(n),emissiveIntensity:.7}),o=_t(n,4.5),r=_t(n,2.2),a=new k(new Re(4.6,.48,1,3,.2),t);a.position.set(-.15,0,0),e.add(a);let c=new k(new ht(.45,16,10),t);c.scale.set(2.1,.72,.94),c.position.set(-2.35,0,0),e.add(c);let l=new k(new ht(.28,14,9),s);l.scale.set(1.65,.7,.82),l.position.set(-.95,.26,0),e.add(l),Te(e,t,3.4,.06,.2,-.05,.255,0);for(let C of[-1,1]){Te(e,i,3.5,.05,.05,-.1,.08,C*.505);for(let D=0;D<3;D++)Te(e,i,.26,.026,.03,.7+D*.14,.05,C*.515);Te(e,t,.42,.1,.08,-1.45,0,C*.52),Te(e,i,.34,.02,.03,-1.45,.045,C*.565)}let h=new k(new mt(.41,.018,5,28),i);h.rotation.y=Math.PI/2,h.scale.y=.76,h.position.x=-2.1,e.add(h);for(let C of[-1.25,-.72]){let D=Math.sqrt(Math.max(0,1-Math.pow((C+.95)/.462,2))),N=.28*.82*D,H=.28*.7*D,K=[];for(let G=0;G<=10;G++){let pe=-Math.PI/2+Math.PI*G/10;K.push(new T(C,.26+H*Math.cos(pe),N*Math.sin(pe)))}Qu(e,i,K,.018,5,14,!1)}{let C=[];for(let D=0;D<=8;D++){let N=-1.36+.8*D/8,H=Math.sqrt(Math.max(0,1-Math.pow((N+.95)/.462,2)));C.push(new T(N,.26+.196*H,0))}Qu(e,i,C,.016,5,16,!1)}let f=new Zi;f.moveTo(-1.15,.35),f.lineTo(-.35,3.1),f.lineTo(1.85,2.75),f.lineTo(1.25,.35),f.closePath();let u=new Zr(f,{depth:.06,bevelEnabled:!0,bevelSegments:1,bevelSize:.012,bevelThickness:.012,curveSegments:1});u.translate(0,0,-.03);let d=new gt({color:1121584,roughness:.34,metalness:.8,side:pt});for(let C of[1,-1]){let D=new k(u,d);D.rotation.x=Math.PI/2,D.scale.y=C,D.position.y=-.06,e.add(D);for(let K of[1,1.7,2.4]){let G=-1.15+(K-.35)*.29090909090909095,pe=1.25+(K-.35)*(.6/2.4);Te(e,i,pe-G-.12,.028,.055,(G+pe)/2,-.012,C*K)}Te(e,i,.07,.035,2.864,-.75,-.012,C*1.725,0,C*.283,0),Te(e,t,.05,.03,2.474,1.55,-.012,C*1.55,0,C*.245,0);let N=new k(new Ce(2.1,.035,.07),r);N.position.set(.15,-.008,C*2.9),N.rotation.y=C*-.25,e.add(N),Te(e,i,.16,.05,.14,.75,0,C*2.92);let H=un(C>0?16724804:4521881,.95,.8);H.position.set(.75,.03,C*2.96),e.add(H)}let p=new Zi;p.moveTo(1.15,.25),p.lineTo(1.9,.95),p.lineTo(2.1,.28),p.closePath();let y=new Zr(p,{depth:.05,bevelEnabled:!0,bevelSegments:1,bevelSize:.01,bevelThickness:.01,curveSegments:1});y.translate(0,0,-.025);let m=new k(y,d);m.position.set(.1,.15,0),e.add(m),Te(e,i,1.03,.045,.06,1.625,.75,0,0,0,.75),Te(e,t,.85,.07,.12,1.65,.36,0);let g=new Ve(.21,.24,1.65,12);g.rotateZ(Math.PI/2);let E=new Ve(.16,.2,.18,14);E.rotateZ(Math.PI/2);let _=new mt(.225,.022,6,18);_.rotateY(Math.PI/2);let b=new mt(.195,.024,6,18);b.rotateY(Math.PI/2);let P=new Ve(.18,.2,.06,14);P.rotateZ(Math.PI/2);let S=[];for(let C of[-1,1]){let D=new k(g,i);D.position.set(1.5,-.07,C*.85),e.add(D);let N=new k(E,o);N.position.set(2.42,-.07,C*.85),e.add(N);let H=new k(_,i);H.position.set(.69,-.07,C*.85),e.add(H);let K=new k(P,t);K.position.set(.665,-.07,C*.85),e.add(K);let G=new k(b,i);G.position.set(2.52,-.07,C*.85),e.add(G);for(let F=0;F<3;F++)Te(e,i,.14,.022,.16,1.02+F*.14,.145,C*.85);Te(e,i,.95,.17,.2,1.3,.2,C*.85),Te(e,i,1,.05,.26,1.3,.155,C*.85);let pe=un(n,2.7,.9);pe.position.set(2.75,-.07,C*.85),e.add(pe),S.push(pe)}for(let C of[-1,1]){Te(e,i,1.15,.05,.07,-.05,-.34,C*.28),Te(e,i,.22,.05,.07,-.63,-.315,C*.28,0,0,-.35),Te(e,i,.22,.05,.07,.53,-.315,C*.28,0,0,.35);for(let D of[-.32,.22])Te(e,i,.05,.14,.05,D,-.285,C*.28)}Te(e,t,.56,.16,.3,-.5,-.31,0);let A=new k(new ht(.075,10,7),o);A.scale.y=.6,A.position.set(-.5,-.4,0),e.add(A),Te(e,i,.22,.05,.18,.9,.27,0),Te(e,t,.04,.36,.12,.9,.44,0),Te(e,r,.05,.035,.05,.9,.63,0);let R=new k(new Ve(.012,.018,.42,5),i);R.position.set(-1.55,.45,-.15),R.rotation.z=.18,e.add(R);let B=un(16724804,1.3,.8);B.position.set(2,.34,0),e.add(B);let v=new Rt({map:tx(),color:new He(n).multiplyScalar(1.7),transparent:!0,opacity:.72,blending:hn,depthWrite:!1,side:pt,toneMapped:!1,fog:!1}),M=30,O=new St(M,3.2),U=new k(O,v);U.position.set(2.55+M/2,-.05,0),U.layers.set(1),U.userData.trail=!0,U.userData.noBounds=!0,e.add(U);let z=new k(O,v);return z.rotation.x=Math.PI/2,z.position.set(2.55+M/2,-.07,0),z.layers.set(1),z.userData.trail=!0,z.userData.noBounds=!0,e.add(z),Yn(e,{name:"craft"}),e.scale.setScalar(.82),{group:e,glowSprites:S,trailMat:v}}var $_,ju,Rv,ka,Av,Cv,Ju,Zh,Pv,Iv,Lv,Dv,Ga,rd=Ot(()=>{Xt();no();io();Ms();Ba();qh();$_=new T(0,0,1),ju=new T(0,1,0),Rv=new T(1,0,0),ka=new T,Av=new T,Cv=new T,Ju=new T,Zh=new T,Pv=new T,Iv=new T,Lv=new nn,Dv=new lt;Ga=null});function Lt(n,e=.6,t=.15){let i=`${n}:${e}:${t}`;return nf.has(i)||nf.set(i,new gt({color:n,roughness:e,metalness:t})),nf.get(i)}function nx(n){return sf.has(n)||sf.set(n,new gt({color:n,roughness:.78,metalness:.08,side:pt})),sf.get(n)}function Vt(n,e,t,i,s=10){let r=new T().subVectors(e,n).length(),a=new k(new Ve(t,t,r,s),i);return Lh(a,n,e),a}function Di(n,e,t,i,s,o,r,a=10){rf.subVectors(t,e),od.copy(e).addScaledVector(rf,i);let c=new k(new mt(s,o,4,a),r);return c.position.copy(od),c.quaternion.setFromUnitVectors(ad,rf.normalize()),n.add(c),c}function ts(n,e,t,i,s=10,o=5){let r=new xn(e),a=new k(new Hn(r,s,t,o,!1),i);return n.add(a),a}function of(n={}){let{hero:e=!1,bodyColor:t=1057085,accent:i=Pe.cyan,rider:s=e,deliveryBox:o=e,kickstand:r=!1,kickstandLean:a=0}=n,c=new ot,l=[],h=Lt(329483,.86,.02),f=new gt({color:2898510,roughness:.26,metalness:.92}),u=new gt({color:t,roughness:.24,metalness:.72}),d=new gt({color:659739,roughness:.34,metalness:.64}),p=new gt({color:1910840,roughness:.42,metalness:.82}),y=new gt({color:10071494,roughness:.18,metalness:.96}),m=new gt({color:461586,roughness:.68,metalness:.08}),g=_t(i,3.2),E=_t(16720436,e?4.2:1.6),_=_t(16753980,e?2.8:.9),b=_t(15924223,e?4.5:.8),P=_t(i,2.8),S=Lt(1186341,.42,.82),A=Lt(791065,.84,.03),R=Lt(8293276,.28,.92),B=Lt(1581617,.62,.12),v=Lt(1778994,.52,.78),M=Lt(659479,.62,.1),O=Lt(791067,.52,.42),U=Lt(10465989,.4,.3),z=new Rt({color:7723519,toneMapped:!1,side:pt}),C=(x,J=0,se=0,ee=0,ge=0,Le=0,Ee=0)=>{let L=x.isMesh?x:new k(x,d);return L.position.set(J,se,ee),L.rotation.set(ge,Le,Ee),c.add(L),L},D=(x,J=.23,se=!1)=>{let ee=new ot,ge=new k(new mt(x*.7,x*.3,14,32),h);ge.rotation.y=Math.PI/2,ge.scale.z=J/.26,ee.add(ge);let Le=new mt(x*.86,x*.028,5,26);for(let ke of[-1,1]){let we=new k(Le,A);we.rotation.y=Math.PI/2,we.position.x=ke*J*.4,ee.add(we)}let Ee=new Ce(J*.52,x*.05,x*.12),L=14;for(let ke=0;ke<L;ke++){let we=ke/L*Ni,at=new k(Ee,A);at.position.set(0,Math.cos(we)*x*.982,Math.sin(we)*x*.982),at.rotation.x=we,ee.add(at)}let w=new k(new Ve(x*.42,x*.42,J*.66,24,1,!0),f);w.rotation.z=Math.PI/2,ee.add(w);let $=new mt(x*.42,x*.025,5,26);for(let ke of[-1,1]){let we=new k($,f);we.rotation.y=Math.PI/2,we.position.x=ke*J*.33,ee.add(we)}let ce=new k(new Ve(x*.17,x*.17,J*.5,14),f);ce.rotation.z=Math.PI/2,ee.add(ce);let me=new k(new Ve(x*.085,x*.085,J*.66,10),y);me.rotation.z=Math.PI/2,ee.add(me);let oe=new k(new Ve(x*.05,x*.05,J+.16,8),S);oe.rotation.z=Math.PI/2,ee.add(oe);let be=new Ve(x*.085,x*.085,.03,6);for(let ke of[-1,1]){let we=new k(be,y);we.rotation.z=Math.PI/2,we.position.x=ke*(J*.5+.06),ee.add(we)}let Se=new Ce(.044,x*.36,.034);for(let ke=0;ke<5;ke++){let we=new k(Se,f);we.position.y=x*.28,we.rotation.x=ke/5*Math.PI,ee.add(we)}let Me=new Ce(.028,x*.3,.026);for(let ke=0;ke<5;ke++){let we=new k(Me,S);we.position.y=x*.28,we.rotation.x=ke/5*Math.PI+Math.PI/5,ee.add(we)}let Ke=J*.28,ve=new k(new Ve(x*.32,x*.32,.012,26),R);ve.rotation.z=Math.PI/2,ve.position.x=Ke,ee.add(ve);let Ne=new k(new mt(x*.325,x*.016,4,26),R);Ne.rotation.y=Math.PI/2,Ne.position.x=Ke,ee.add(Ne);let Je=new k(new mt(x*.18,x*.026,4,18),f);if(Je.rotation.y=Math.PI/2,Je.position.x=Ke,ee.add(Je),se){let ke=new k(new Ve(x*.26,x*.26,.022,20),R);ke.rotation.z=Math.PI/2,ke.position.x=-J*.26,ee.add(ke)}return Yn(ee,{name:"bike-wheel"}),ee},N=D(.43,.27,!0);N.position.set(0,.43,.58),c.add(N),l.push(N);let H=D(.415,.2);H.position.set(0,.415,-.86),c.add(H),l.push(H);let K=(x,J,se,ee)=>{let ge=ee*.28+.012,Le=x+se*.24,Ee=J-se*.19;C(new Re(.06,.13,.09,1,.02),ge,Le,Ee,.62).material=f,C(new Ce(.066,.025,.06),ge,Le+.04,Ee).material=g,C(new Ve(.016,.016,.075,8),ge,Le-.045,Ee+.01,0,0,Math.PI/2).material=y};K(.43,.58,.43,.27),K(.415,-.86,.415,.2);let G=C(new Ce(.075,.11,1.05),-.19,.52,.25),pe=C(new Ce(.075,.11,1.05),.19,.52,.25);G.rotation.x=.09,pe.rotation.x=.09,C(new Ce(.08,.08,.95),-.25,.5,.14),C(new Ve(.025,.025,.95,8),-.28,.48,.3,Math.PI/2),C(new Ve(.017,.017,.86,6),-.29,.61,.17,Math.PI/2).material=S,C(new Re(.04,.055,.74,1,.018),-.295,.555,.34).material=S,C(new Re(.09,.1,.12,1,.02),-.255,.53,.79).material=S;for(let x of[-1,1])C(new Ve(.07,.07,.035,12),x*.235,.525,.22,0,0,Math.PI/2).material=S,C(new Ce(.04,.045,.16),x*.22,.52,.72).material=S;let F=new k(new Re(.48,.44,.58,3,.1),p);C(F,0,.7,-.06);for(let x of[-1,1]){let J=new k(new Ve(.16,.18,.06,18),y);C(J,x*.265,.7,-.02,0,0,Math.PI/2);let se=new k(new Ve(.055,.055,.07,10),f);C(se,x*.305,.7,-.02,0,0,Math.PI/2)}C(new Ce(.38,.34,.16),0,.86,.33,-.35),C(new Ce(.1,.58,.12),0,.72,-.5,.28),C(new Ce(.44,.09,.5),0,.51,-.22);for(let x=0;x<5;x++)C(new Ce(.52,.018,.36),0,.545+x*.065,-.02).material=v;for(let x of[-1,1]){for(let[J,se]of[[.56,-.27],[.56,.15],[.84,-.27],[.84,.15]])C(new Ve(.02,.02,.04,6),x*.268,J,se,0,0,Math.PI/2).material=y;for(let J=0;J<3;J++){let se=.4+J/3*Ni;C(new Ve(.016,.016,.03,6),x*.302,.7+Math.cos(se)*.11,-.02+Math.sin(se)*.11,0,0,Math.PI/2).material=y}}C(new Ve(.03,.03,.04,8),0,.47,.12).material=y,C(new Ce(.36,.28,.06),0,.78,-.6,.16);for(let x=0;x<3;x++)C(new Ce(.3,.03,.02),0,.7+x*.075,-.635,.16).material=g;for(let x=0;x<5;x++)C(new Ce(.014,.22,.012),-.12+x*.06,.78,-.629,.16).material=S;for(let x of[-1,1])C(new Re(.06,.3,.34,1,.025),x*.215,.8,-.55,.16).material=u,C(new Ce(.012,.06,.2),x*.249,.84,-.55,.16).material=g;let he=new k(new ht(.35,26,16),u);C(he,0,1.03,-.22,0,0,0),he.scale.set(1,.82,1.68),C(new k(new Ve(.065,.065,.035,14),f),0,1.327,-.28),C(new mt(.075,.013,5,18),0,1.328,-.28,Math.PI/2),C(new Ce(.03,.022,.06),.075,1.332,-.28).material=y;for(let x of[-1,1])C(new Ce(.018,.06,.74),x*.29,1.03,-.25,.08,0,x*-.22).material=g;ts(c,[new T(0,1.232,-.65),new T(0,1.3,-.45),new T(0,1.322,-.28),new T(0,1.315,-.08),new T(0,1.278,.1),new T(0,1.247,.18)],.02,B,12,5);for(let x of[-1,1])C(new Re(.05,.12,.2,1,.022),x*.3,.925,.06).material=B;let X=new k(new Re(.39,.14,.7,3,.07),m);C(X,0,1.11,.3);let Q=new k(new Re(.32,.21,.52,3,.08),u);C(Q,0,1.06,.7,-.1),C(new k(new Re(.29,.07,.5,2,.03),h),0,.86,.72,.06);for(let x of[-1,1])C(new Ce(.01,.045,.62),x*.197,1.105,.3).material=B,C(new Ce(.012,.07,.16),x*.163,1.058,.78,-.1).material=S;C(new Ce(.4,.016,.05),0,1.186,.34).material=B,C(new Ce(.24,.013,.07),0,.956,.88,-.1).material=g,C(new Re(.31,.09,.055,1,.022),0,1.11,.955).material=S,C(new Ce(.27,.055,.045),0,1.11,.985).material=E;for(let x of[-1,1])C(new ht(.035,10,8),x*.32,1.02,.93).material=_,C(new Re(.06,.06,.07,1,.02),x*.32,1.02,.9).material=O,C(new Ce(.05,.035,.05),x*.2,.93,.98).material=f,c.add(Vt(new T(x*.27,1.035,.955),new T(x*.31,1.025,.925),.01,S,6));let fe=new Rt({map:Du(),toneMapped:!1,color:new He(.92,.92,.92),side:pt}),j=C(new Re(.39,.2,.022,1,.025),0,.842,.992,-.12);j.material=S;let Ie=C(new St(.34,.17),0,.838,1.015,-.12);Ie.material=fe,C(new Ce(.37,.045,.045),0,.935,.995,.08);for(let x of[-1,1])C(new Ve(.012,.012,.02,6),x*.14,.87,1.025,Math.PI/2).material=y;if(e){let x=un(16720436,1.4,.6);x.position.set(0,1.1,1.05),c.add(x)}c.add(Vt(new T(.18,.58,.05),new T(.29,.5,.55),.055,f)),c.add(Vt(new T(.29,.5,.55),new T(.33,.56,1),.075,f)),c.add(Vt(new T(.33,.56,1),new T(.335,.575,1.12),.09,y)),c.add(Vt(new T(-.18,.56,.08),new T(-.27,.52,.95),.045,f));let W=C(new ar(.074,16),.336,.575,1.125,0,0,0);W.material=Lt(132104,.9,.1);{let x=new T(.29,.5,.55),J=new T(.33,.56,1),se=new T(.335,.575,1.12);Di(c,x,J,.12,.083,.011,S,14),Di(c,x,J,.88,.085,.011,S,14),Di(c,J,se,.6,.099,.012,y,14),C(new Re(.09,.02,.34,1,.01),.372,.645,.77,-.13).material=S;for(let ee of[.65,.89])C(new Ce(.03,.04,.035),.36,.615,ee).material=S;C(new Re(.03,.16,.05,1,.012),.315,.68,.86).material=S}for(let x of[-1,1])C(new Ve(.025,.025,.2,8),x*.34,.415,.18,0,0,Math.PI/2),C(new Re(.045,.15,.13,1,.02),x*.25,.395,.175).material=S,C(new Re(.02,.1,.16,1,.01),x*.3,.48,.18).material=S,C(new Ve(.03,.03,.035,8),x*.442,.415,.18,0,0,Math.PI/2).material=h,c.add(Vt(new T(x*.32,.39,.09),new T(x*.42,.33,.015),.011,y,6)),C(new Ve(.018,.018,.055,8),x*.425,.33,.012,0,0,Math.PI/2).material=h;for(let x of[-1,1]){c.add(Vt(new T(x*.13,1,-.65),new T(x*.13,.44,-.86),.038,y)),c.add(Vt(new T(x*.13,.72,-.75),new T(x*.13,.38,-.87),.052,f));let J=new T(x*.13,1,-.65),se=new T(x*.13,.44,-.86);Di(c,J,se,.33,.054,.014,S,12),Di(c,J,se,.42,.056,.018,h,12),C(new Ve(.04,.04,.035,10),x*.13,1.015,-.644).material=y,C(new Re(.07,.08,.1,1,.02),x*.155,.42,-.86).material=S,C(new Ve(.028,.028,.03,8),x*.19,.42,-.86,0,0,Math.PI/2).material=y,c.add(Vt(new T(x*.14,.64,-.79),new T(x*.155,.84,-.61),.011,S,6))}C(new k(new Re(.32,.08,.58,2,.06),u),0,.86,-.84,.08),C(new Ce(.2,.012,.06),0,.92,-1.05,.08).material=g,C(new Re(.34,.05,.11,1,.02),0,.985,-.662,-.36).material=d,C(new Re(.34,.055,.12,1,.02),0,.815,-.718,-.36).material=d,c.add(Vt(new T(0,.83,-.71),new T(0,.99,-.658),.062,S,12));for(let x of[-1,1])C(new Ve(.017,.017,.045,6),x*.17,.985,-.662,0,0,Math.PI/2).material=y,C(new Ve(.017,.017,.045,6),x*.17,.815,-.718,0,0,Math.PI/2).material=y;C(new k(new Re(.4,.44,.28,3,.1),u),0,1.06,-.82,.22),C(new Ce(.28,.08,.05),0,1.22,-.93,.25).material=g;let ie=C(new ht(.105,16,10),0,1.02,-1,0,0,0);ie.scale.set(1.1,1,.62),ie.material=b,C(new mt(.113,.018,5,22),0,1.02,-.997).material=S;for(let x of[-1,1])C(new ht(.026,8,6),x*.207,1.05,-.9).material=_,C(new Re(.03,.05,.06,1,.012),x*.2,1.05,-.875).material=O;if(e){let x=un(15202559,1.9,.7);x.position.set(0,1.02,-1.08),c.add(x)}c.add(Vt(new T(-.4,1.28,-.79),new T(.4,1.28,-.79),.025,f));for(let x of[-1,1])c.add(Vt(new T(x*.28,1.28,-.8),new T(x*.4,1.31,-.79),.036,h)),c.add(Vt(new T(x*.34,1.3,-.8),new T(x*.46,1.42,-.8),.014,f)),C(new k(new Re(.15,.085,.035,2,.03),d),x*.46,1.45,-.81,0,x*.18,0),C(new St(.115,.055),x*.46,1.45,-.79,0,0,0).material=z,C(new Ve(.034,.034,.04,10),x*.425,1.285,-.79,0,0,Math.PI/2).material=y,c.add(Vt(new T(x*.3,1.285,-.765),new T(x*.43,1.26,-.72),.009,y,6)),C(new ht(.014,6,5),x*.43,1.26,-.72).material=y,C(new Re(.055,.055,.08,1,.02),x*.3,1.315,-.755).material=S,C(new Ve(.03,.03,.035,10),x*.3,1.35,-.755).material=h,C(new ht(.024,6,5),x*.34,1.3,-.8).material=S,c.add(Vt(new T(x*.12,1.12,-.72),new T(x*.17,1.275,-.78),.022,S,8)),ts(c,[new T(x*.29,1.25,-.79),new T(x*.27,1.2,-.87),new T(x*.18,1.14,-.9),new T(x*.12,1.08,-.92)],.007,M,10,4);C(new Ce(.24,.035,.12),0,1.35,-.78,-.35),C(new Ce(.18,.012,.075),0,1.376,-.783,-.35).material=_t(6940159,1.6);let re=new ti({color:7125224,roughness:.08,metalness:.2,transparent:!0,opacity:.26,side:pt,depthWrite:!1});C(new k(new St(.42,.42),re),0,1.38,-.93,-.38);for(let x of[-1,1])C(new Ce(.035,.04,.03),x*.17,1.2,-.87,-.38).material=S;if(C(new Ce(.36,.045,.85),0,.27,.15).material=P,C(new Ce(.1,.035,.6),.32,.34,.12).material=P,o){let x=Uh("rear"),J=Uh("side"),se=new gt({map:x,emissiveMap:x,emissive:16777215,emissiveIntensity:.42,roughness:.58,metalness:.1}),ee=new gt({map:J,emissiveMap:J,emissive:16777215,emissiveIntensity:.36,roughness:.6,metalness:.1}),ge=[ee,ee,d,d,se,ee],Le=new Ce(.82,.74,.72),Ee=new k(Le,ge);C(Ee,0,1.62,.69,-.02,0,0);for(let L of[-1,1])for(let w of[-1,1]){C(new Re(.05,.78,.05,1,.02),L*.41,1.62,.69+w*.36).material=d;for(let $ of[-1,1])C(new Re(.075,.075,.075,1,.02),L*.402,1.62+$*.368,.69+w*.352).material=S}C(new Re(.85,.045,.75,1,.02),0,1.988,.69).material=d;for(let L of[-1,1])C(new Ve(.022,.022,.12,8),L*.22,1.995,1.045,0,0,Math.PI/2).material=y,C(new Re(.05,.1,.03,1,.012),L*.27,1.86,1.052).material=S,C(new Ce(.06,.035,.018),L*.27,1.86,1.07).material=y,C(new Ce(.012,.04,.72),L*.421,1.29,.69).material=U;C(new Ce(.84,.04,.012),0,1.29,1.056).material=U,C(new Ce(.76,.055,.62),0,1.22,.62);for(let L of[-1,1]){C(new Ce(.04,.12,.72),L*.3,1.14,.67).material=S,c.add(Vt(new T(L*.3,1.2,.96),new T(L*.24,1.08,.8),.012,S,6));for(let w of[.42,.4+.5])C(new Ve(.034,.034,.028,10),L*.32,1.258,w).material=h}C(new Ce(.82,.045,.04),0,1.25,.98).material=S}else{C(new Re(.34,.035,.36,1,.015),0,1.02,.82).material=d,C(new Ce(.12,.025,.012),0,1.04,1.005).material=E;for(let x of[-1,1])c.add(Vt(new T(x*.14,1.02,.78),new T(x*.2,.98,.62),.01,S,6))}for(let x of[-1,1])c.add(Vt(new T(x*.17,1.11,.5),new T(x*.19,1.17,.86),.012,S,8));c.add(Vt(new T(-.19,1.17,.86),new T(.19,1.17,.86),.012,S,8));let q=new k(new mt(.48,.04,5,16,Math.PI*.7),d);q.position.set(0,.43,.58),q.rotation.set(.12*Math.PI,Math.PI/2,0),c.add(q),C(new Re(.28,.045,.09,1,.02),0,.605,.14,.9).material=S;for(let x of[-1,1])c.add(Vt(new T(x*.14,.6,.16),new T(x*.19,.54,.32),.012,S,6));if(s){let x=Lt(527638,.58,.18),J=Lt(461586,.8,.06),se=Lt(329999,.65,.1),ee=Lt(263948,.55,.16),ge=new gt({color:529446,roughness:.2,metalness:.7}),Le=new ti({color:397340,roughness:.06,metalness:.7,clearcoat:1}),Ee=new T(0,1.3,.12),L=new T(0,1.8,-.14),w=new T().subVectors(L,Ee),$=w.length();w.normalize();let ce=dr(Ee,L,.225,x,12);c.add(ce);for(let[be,Se]of[[.38,i],[.62,16777215]]){let Me=new k(new mt(.233,.011,5,24),_t(Se,be>.5?1.1:2.2));Me.position.copy(Ee).addScaledVector(w,$*be),Me.quaternion.setFromUnitVectors(ad,w),c.add(Me)}C(new Ve(.09,.1,.16,12),0,1.88,-.16).material=x,C(new k(new ht(.235,24,18),ge),0,2.05,-.2).scale.set(.95,1.02,1.05),C(new k(new ht(.238,18,12,Math.PI*.58,Math.PI*.84,Math.PI*.34,Math.PI*.25),Le),0,2.05,-.2).scale.set(.95,1.02,1.05),C(new Ce(.24,.032,.022),0,2.075,.036).material=_t(i,2.6),C(new Ce(.065,.11,.02),.08,2,.076,.25).material=_t(i,1.9),C(new Ce(.065,.11,.02),-.08,2,.076,.25).material=_t(i,1.9);for(let[be,Se,Me]of[[-.08,2.22,.02],[0,2.235,.06],[.08,2.22,.02]])C(new Re(.045,.018,.1,1,.009),be,Se,Me,.3).material=v;C(new Re(.205,.07,.09,1,.025),0,1.9,-.33).material=S;for(let be of[-1,1])C(new Re(.052,.085,.1,1,.018),be*.225,2.01,-.18).material=S;C(new Ve(.007,.007,.22,6),.24,2.17,-.17,0,0,.12).material=S,C(new ht(.014,6,5),.253,2.28,-.17).material=g,ts(c,[new T(0,1.33,-.055),new T(0,1.55,-.205),new T(0,1.75,-.295)],.0075,B,10,4),C(new Re(.105,.085,.05,1,.02),.13,1.43,-.175,.25).material=B;for(let be of[-1,1]){let Se=new T(be*.24,1.75,-.1),Me=new T(be*.33,1.52,-.39),Ke=new T(be*.38,1.29,-.78);c.add(dr(Se,Me,.078,x,8)),c.add(dr(Me,Ke,.066,x,8));let ve=C(new ht(.07,10,8),Ke.x,Ke.y,Ke.z);ve.material=se,ve.scale.set(1.05,.85,1.25),C(new Re(.17,.085,.185,1,.035),be*.235,1.755,-.105,.05,0,be*.06).material=B,C(new ht(.086,10,8),Me.x,Me.y,Me.z).material=B,Di(c,Se,Me,.9,.079,.011,B,10),Di(c,Me,Ke,.88,.069,.011,B,10),Di(c,Me,Ke,.97,.071,.006,U,12)}for(let be of[-1,1]){let Se=new T(be*.16,1.28,.12),Me=new T(be*.32,.93,-.14),Ke=new T(be*.33,.57,.12);c.add(dr(Se,Me,.105,J,8)),c.add(dr(Me,Ke,.082,J,8));let ve=C(new k(new Re(.14,.12,.31,2,.045),ee),be*.34,.5,.17,.08);ve.rotation.y=be*.12,C(new ht(.098,10,8),Me.x,Me.y,Me.z).material=J,C(new Re(.135,.09,.16,1,.03),be*.32,.945,-.2,.32).material=B,C(new Re(.15,.032,.33,1,.015),be*.34,.456,.17,0,be*.12,0).material=h,C(new Re(.143,.065,.075,1,.02),be*.34,.48,.305,0,be*.12,0).material=B,C(new Re(.13,.055,.075,1,.02),be*.34,.48,.045,0,be*.12,0).material=B}C(new mt(.19,.035,6,20,Math.PI),0,1.83,-.15,.5,0,0).material=x}if(e){let x=new $i(i,18,5.5,2);x.position.set(0,.38,.25),c.add(x);let J=new $i(16720952,10,4.5,2);J.position.set(0,1.12,1.08),c.add(J)}if(r){let x=Lt(1779255,.4,.8),J=.44,se=.26,ee=a||0,ge=.43*(1-Math.cos(ee)),Le=-(J*Math.sin(ee)+ge)/Math.cos(ee),Ee=new T(.145,.445,.2),L=new T(J,Le+.022,se);C(new Re(.075,.12,.11,1,.025),.115,.47,.2).material=S,C(new Ve(.034,.034,.095,10),.17,.44,.208,0,0,Math.PI/2).material=x,c.add(Vt(Ee,L,.022,x,8)),c.add(Vt(Ee.clone().lerp(L,.62),L,.015,y,8));for(let w=0;w<5;w++)Di(c,Ee,L,.1+w*.055,.029,.006,y,10);C(new Re(.13,.03,.2,1,.012),J,Le+.015,se,0,0,-ee).material=h,C(new Ce(.1,.012,.16),J,Le+.036,se,0,0,-ee).material=x,C(new Re(.035,.03,.07,1,.01),J+.075,Le+.014,se,0,0,-ee).material=x}return e&&(es(N),es(H)),Yn(c,{name:"bike-static"}),c.name=e?"courier-bike":"parked-bike",c.userData.wheels=l,c.userData.hero=e,c.userData.baseY=.015,c}function ld(n,e,t){let i=n.userData.baseY??.015;n.position.y=i+Math.sin(t*2.1)*.011+Math.sin(t*5.3)*.004,n.rotation.z=Math.sin(t*1.15)*.006,n.rotation.x=Math.sin(t*.8)*.004;for(let s of n.userData.wheels)s.rotation.x-=e*2.6}function af(n,e={}){let t=new ot,i=e.radius??n.range(.6,.7),s=e.tint??new He(n.pick(sx)),o=e.clear??!0,r=e.colored??n.chance(.14),a=Lt(1845045,.32,.86),c=Lt(1713717,.36,.84),l=Lt(462873,.76,.08),h=new k(new Ve(.012,.012,1.12,6),a);h.position.y=1.6,t.add(h);let f=new ot;f.position.y=2.1,t.add(f);let u=r?new ti({color:s,roughness:.28,metalness:.05,transparent:!0,opacity:.52,side:pt,depthWrite:!1,clearcoat:.7,clearcoatRoughness:.15}):new ti({color:13233407,roughness:.05,metalness:.08,transparent:!0,opacity:.2,side:pt,depthWrite:!1,clearcoat:1,clearcoatRoughness:.04,emissive:new He(2049384),emissiveIntensity:.55}),d=new ht(i,20,7,0,Ni,0,Math.PI/2),p=new k(d,u);p.scale.y=.56,p.renderOrder=4,f.add(p);let y=[],m=8;for(let U=0;U<m;U++){let z=U/m*Ni;y.push(0,i*.56,0,Math.cos(z)*i,.005,Math.sin(z)*i)}let g=28;for(let U=0;U<g;U++){let z=U/g*Ni,C=(U+1)/g*Ni;y.push(Math.cos(z)*i,.004,Math.sin(z)*i,Math.cos(C)*i,.004,Math.sin(C)*i)}let E=new Fr({color:13823999,transparent:!0,opacity:r?.25:.56,depthWrite:!1}),_=new Pt;_.setAttribute("position",new et(y,3)),f.add(new ma(_,E));let b=i*.56,P=new k(new mt(i,.009,4,40),c);P.rotation.x=Math.PI/2,P.position.y=.006,f.add(P);let S=new ht(.018,6,4);for(let U=0;U<m;U++){let z=U/m*Ni,C=[];for(let N=0;N<=5;N++){let H=N/5*(Math.PI/2);C.push(new T(Math.cos(z)*i*Math.sin(H),b*Math.cos(H),Math.sin(z)*i*Math.sin(H)))}ts(f,C,.0055,c,8,4);let D=new k(S,c);D.position.set(Math.cos(z)*i,.006,Math.sin(z)*i),f.add(D)}let A=2.1-.29,R=new k(new Ve(.034,.03,.06,12),a);R.position.y=A,t.add(R);let B=new k(new mt(.034,.008,4,14),c);B.rotation.x=Math.PI/2,B.position.y=A+.035,t.add(B);for(let U=0;U<m;U++){let z=U/m*Ni,C=new T(Math.cos(z)*i*.46,b*Math.sqrt(1-.46*.46),Math.sin(z)*i*.46),D=new T(0,A-2.1,0);ts(f,[D,C],.0035,c,4,3)}let v=new k(new Ci(.025,.13,8),c);v.position.y=b+.075,f.add(v);for(let U of[2.045,1.83]){let z=new k(new Ve(.024,.028,.055,10),a);z.position.y=U,t.add(z)}let M=new k(new Ve(.019,.021,.25,12),l);M.position.y=1.12,t.add(M);for(let U of[1.03,1.08,1.13,1.18,1.23]){let z=new k(new mt(.021,.0035,4,12),c);z.rotation.x=Math.PI/2,z.position.y=U,t.add(z)}let O=ts(t,[new T(0,1.04,0),new T(0,.995,.015),new T(0,.96,.065),new T(0,.953,.13),new T(0,.98,.18)],.014,l,12,6);return O.name="umbrella-crook",Yn(t,{name:"umbrella-static"}),t.rotation.z=n.range(-.07,.07),t.rotation.x=n.range(-.04,.04),t.userData.canopyGroup=f,t.userData.baseTilt=t.rotation.z,t}function cd(n,e={}){let{umbrella:t=e.umbrella??!1,clearUmbrella:i=!0,scale:s=1,longCoat:o=e.longCoat??n.chance(.32),accent:r=e.accent??n.pick([Pe.cyan,Pe.pink,Pe.violet,Pe.amber]),coatColor:a=e.coatColor??n.pick(ix),hood:c=e.hood??n.chance(.28),backpack:l=e.backpack??n.chance(.35),headColor:h=e.headColor??n.pick([1445903,1905938,986125,2431510])}=e,f=new ot,u=new ot;f.add(u);let d=Lt(a,.78,.08),p=Lt(n.pick([396051,659483,855060]),.84,.04),y=Lt(263949,.55,.14),m=Lt(h,.7,.05),g=_t(r,1.7),E=Lt(329999,.66,.1),_=Lt(725791,.56,.3),b=Lt(7043981,.3,.9),P=Lt(461842,.58,.12),S=Lt(729396,.16,.72),A=.88,R=new ot;R.name="person-body",u.add(R);let B=new k(new Un(.185,.42,10,6),d);B.position.y=1.22,R.add(B);let v=new k(new ht(.118,10,8),d);if(v.position.set(0,1.7,-.01),R.add(v),c){let re=new k(new ht(.151,14,10,Math.PI*.74,Math.PI*1.52,0,Math.PI*.68),nx(a));re.position.set(0,1.705,-.035),re.scale.set(.96,1.07,1.02),R.add(re)}R.add(new k(new Ve(.062,.07,.13,10),m).translateX(0).translateY(1.54).translateZ(-.01));let M=new k(new mt(.135,.033,6,18),d);M.rotation.x=Math.PI/2,M.position.set(0,1.57,-.004),R.add(M);let O=new k(new Re(.148,.078,.062,1,.025),P);O.position.set(0,1.665,.078),R.add(O);let U=new k(new Re(.178,.032,.028,1,.012),S);U.position.set(0,1.724,.103),R.add(U);let z=new k(new Ce(.105,.012,.012),b);z.position.set(-.012,1.732,.119),R.add(z);let C=new k(new Ve(.034,.036,.04,10),b);C.rotation.z=Math.PI/2,C.position.set(.115,1.706,0),R.add(C);let D=new k(new Ve(.006,.006,.2,5),b);if(D.position.set(.133,1.815,-.01),D.rotation.z=-.18,R.add(D),o){let re=new k(new Ve(.195,.3,.58,10,1),d);re.position.y=.92,R.add(re);let q=new k(new mt(.3,.012,4,22),_);q.rotation.x=Math.PI/2,q.position.y=.64,R.add(q);let x=new k(new mt(.205,.018,5,22),_);x.rotation.x=Math.PI/2,x.position.y=1.185,R.add(x);let J=new k(new Re(.065,.05,.025,1,.012),b);J.position.set(0,1.185,.206),R.add(J),ts(R,[new T(0,1.17,.195),new T(0,.94,.243),new T(0,.68,.297)],.008,_,10,4);for(let se of[-1,1]){let ee=new k(new Re(.11,.095,.026,1,.02),_);ee.position.set(se*.125,.925,.219),R.add(ee)}}ts(R,[new T(0,1.445,.168),new T(0,1.26,.184),new T(0,1.06,.178)],.0065,_,10,4);let N=new k(new Re(.022,.045,.018,1,.007),b);N.position.set(0,1.41,.178),R.add(N);for(let re of[-1,1]){let q=new k(new Re(.098,.022,.018,1,.008),_);q.position.set(re*.092,1.283,.165),q.rotation.z=re*-.1,R.add(q)}let H=new k(new Ce(.045,.34,.018),g);if(H.position.set(0,1.28,-.205),u.add(H),l){let re=new k(new Re(.28,.36,.16,2,.045),d);re.position.set(0,1.26,-.28),R.add(re);let q=new k(new mt(.06,.011,4,12,Math.PI),_);q.rotation.x=Math.PI/2,q.position.set(0,1.445,-.28),R.add(q);let x=new k(new Re(.18,.14,.05,1,.025),_);x.position.set(0,1.175,-.367),R.add(x);let J=new k(new Ce(.145,.015,.014),b);J.position.set(0,1.222,-.392),R.add(J);for(let ee of[-1,1]){let ge=new k(new Re(.058,.18,.105,1,.024),d);ge.position.set(ee*.157,1.19,-.28),R.add(ge);let Le=new k(new Re(.034,.35,.02,1,.009),_);Le.position.set(ee*.105,1.31,.168),Le.rotation.x=-.045,R.add(Le);let Ee=new k(new Re(.048,.045,.022,1,.01),b);Ee.position.set(ee*.105,1.235,.187),R.add(Ee)}let se=new k(new Ce(.04,.22,.016),g);se.position.set(0,1.35,-.365),R.add(se)}let K=new Un(.057,.42,3,7),G=re=>{let q=new k(new mt(.059,.013,5,14),E);q.rotation.x=Math.PI/2,q.position.y=-.475,re.add(q);let x=new k(new Re(.09,.115,.08,1,.03),E);x.position.set(0,-.535,.004),re.add(x);let J=new k(new Re(.027,.055,.035,1,.012),E);return J.position.set(0,-.512,.052),re.add(J),Yn(re,{name:"person-arm"}),re},pe=new ot;pe.position.set(-.245,1.47,0),pe.rotation.z=-.1;let F=new k(K,d);F.position.y=-.27,pe.add(F),G(pe),u.add(pe);let he=new ot;he.position.set(.245,1.47,0),he.rotation.z=.1;let X=new k(K,d);X.position.y=-.27,he.add(X),G(he),u.add(he);let Q=new Un(.073,.72,3,7),fe=re=>{let q=new ot;q.position.set(re,A,0);let x=new k(Q,p);x.position.y=-.435,q.add(x);let J=new k(new Ve(.081,.095,.2,10),y);J.position.set(0,-.77,.012),q.add(J);let se=new k(new Re(.15,.085,.265,2,.035),y);se.position.set(0,-.833,.055),q.add(se);let ee=new k(new Re(.16,.024,.28,1,.01),y);ee.position.set(0,-.868,.055),q.add(ee);let ge=new k(new Re(.135,.035,.06,1,.015),y);return ge.position.set(0,-.848,.17),q.add(ge),Yn(q,{name:"person-leg"}),u.add(q),q},j=fe(-.11),Ie=fe(.11),W=null;if(t){W=af(n,{clear:i,colored:e.umbrellaColored,tint:e.umbrellaTint,radius:e.umbrellaRadius}),he.rotation.x=-.86,he.rotation.z=-.16,he.updateMatrix();let re=new T(0,-.535,.004).applyMatrix4(he.matrix);W.position.set(re.x,0,re.z),W.rotation.x=0,W.rotation.z=0,W.userData.baseTilt=0,u.add(W),pe.rotation.x=.05,j.rotation.x=.15,Ie.rotation.x=-.15}es(pe),es(j),es(Ie),W&&es(W),e.mode!=="static"&&!t&&es(he),Yn(u,{name:"person-body"}),u.scale.setScalar(s*(e.heightScale??1)),u.position.y=0;let ie={root:f,visual:u,leftLeg:j,rightLeg:Ie,leftArm:pe,rightArm:he,umbrellaGroup:W,hasUmbrella:t,phase:n.range(0,Ni),accent:r};return Ha(f,1),ie}var Ni,ad,Fv,nf,sf,Gv,Vv,od,rf,ix,sx,hd=Ot(()=>{Xt();no();Ms();Ba();qh();Ni=Math.PI*2,ad=new T(0,0,1),Fv=new T(0,1,0),nf=new Map;sf=new Map;Gv=new T,Vv=new T,od=new T,rf=new T;ix=[462102,791586,1380377,1839655,2167311,661276,1118488,1514533],sx=[13626111,12313855,15004927,11858175,15916287,14084607]});function Rn(n){let e=new ot;return e.name=n,e}function vn(n){let e=rx.get(n.category);pi.push({runUpdaters:!0,animate:null,live:!1,tags:[],glyph:"\u7269",...n,categoryColor:e?.color??"#6cecff",categoryLabel:e?.label??n.category})}function fd(n,e,t,i,s,o,r){vn({id:n,name:t,en:i,glyph:e,category:"characters",description:s,tags:["\u6469\u6258","\u8857\u8FB9","bike","parked","vehicle"],source:"src/people.js",factory:"createBike({ hero: false })",create(){let a=Rn(`asset-${n}`);return a.add(of({hero:!1,rider:!1,deliveryBox:!1,kickstand:!0,bodyColor:o,accent:r})),a}})}function lf(n,e,t,i,s,o,r){vn({id:n,name:t,en:i,glyph:e,category:"characters",description:s,tags:["\u884C\u4EBA","\u96E8\u4F1E","\u884C\u4EBA\u526A\u5F71","pedestrian","walker","umbrella","people"],source:"src/people.js",factory:'createPerson({ mode: "static" })',create(){let a=Rn(`asset-${n}`),c=cd(rn(o),{mode:"static",umbrellaColored:!1,...r});return a.add(c.root),a}})}function cf(n,e,t,i,s,o){vn({id:n,name:t,en:i,glyph:e,category:"vehicles",description:o,tags:["\u98DE\u884C\u5668","\u98DE\u8239","flyer","craft","transit","vehicle"],source:"src/transit.js",factory:"createCraft()",create(){let r=Rn(`asset-${n}`),{group:a}=sd(s);return a.traverse(c=>{c.userData.trail&&(c.visible=!1)}),r.add(a),r}})}function mi(n,e,t,i,s,o,r,a,c=[]){vn({id:n,name:t,en:i,glyph:e,category:"signage",description:s,tags:["\u62DB\u724C","\u706F\u724C","\u9713\u8679","sign","signage",o,...c],source:"src/city.js \xB7 src/textures.js",factory:`addBillboard({ kind: '${o}' })`,live:!0,create(){Vh();let l=Rn(`asset-${n}`),h=Gh(o,r);return Yt(l,{kind:o,seed:r,height:a,x:0,y:0,z:0,rotY:0,backing:!h.additive,frame:!h.additive,intensity:1.95,flicker:.18,scan:.22}),l}})}function oo(n){return pi.find(e=>e.id===n)??null}var Wa,rx,pi,ox,ud=Ot(()=>{Xt();Ms();Ku();rd();hd();Wa=[{id:"hologram",label:"\u5168\u606F",en:"HOLOGRAM",color:"#5fe8ff"},{id:"characters",label:"\u89D2\u8272",en:"CHARACTERS",color:"#ff77d8"},{id:"vehicles",label:"\u8F7D\u5177",en:"VEHICLES",color:"#7fc4ff"},{id:"architecture",label:"\u5EFA\u7B51",en:"ARCHITECTURE",color:"#a893ff"},{id:"signage",label:"\u62DB\u724C",en:"SIGNAGE",color:"#ff9e7a"},{id:"street",label:"\u8857\u5177",en:"STREET",color:"#ffd06d"}],rx=new Map(Wa.map(n=>[n.id,n])),pi=[];vn({id:"hologram-whale",name:"\u5168\u606F\u9CB8\u9C7C",en:"HOLOGRAM WHALE",glyph:"\u9CB8",category:"hologram",description:"\u60AC\u5728\u8857\u9053\u4E0A\u7A7A\u7684\u5168\u606F\u9CB8\u9C7C\u3002\u53C2\u6570\u66F2\u9762\u8EAB\u4F53\u3001\u5C3E\u9CCD\u3001\u80F8\u9CCD\u3001\u773C\u4E0E\u5F2F\u66F2\u5634\u7EBF\uFF0C\u53E0\u52A0\u83F2\u6D85\u5C14\u8FB9\u7F18\u5149\u3001\u626B\u63CF\u7EBF\u3001\u7A00\u758F\u7F51\u683C\u4E0E\u5076\u53D1\u4FE1\u53F7\u6545\u969C\u3002\u5C55\u53F0\u91CC\u5B83\u4ECD\u4F1A\u7F13\u6162\u6446\u5C3E\u548C\u547C\u5438\u3002",tags:["\u5168\u606F","\u9CB8\u9C7C","\u6295\u5F71","hologram","whale","\u52A8\u753B","transit"],source:"src/transit.js",factory:"buildWhale()",create(){let n=Rn("asset-hologram-whale");return id(n),n}});vn({id:"courier",name:"\u9713\u8679\u9A91\u624B",en:"NEON COURIER",glyph:"\u9A91",category:"characters",description:"\u7A7F\u96E8\u8863\u7684\u9001\u9910\u9A91\u624B\u4E0E\u6469\u6258\u3002\u5916\u5356\u7BB1\u3001\u5C3E\u706F\u3001\u8F6C\u5411\u706F\u3001\u8F66\u724C\u3001\u6392\u6C14\u7BA1\u3001\u540E\u89C6\u955C\u3001\u98CE\u6321\u3001\u5934\u76D4\u706F\u5E26\u4E0E\u5E95\u76D8\u9752\u8272\u6C1B\u56F4\u706F\uFF1B\u5C55\u53F0\u91CC\u4F1A\u4FDD\u6301\u6020\u901F\u8D77\u4F0F\u548C\u540E\u8F6E\u7F13\u8F6C\u3002",tags:["\u9A91\u624B","\u6469\u6258","\u5916\u5356\u7BB1","courier","bike","rider","\u52A8\u753B"],source:"src/people.js",factory:"createBike({ hero: true })",create(){let n=Rn("asset-courier"),e=of({hero:!0,bodyColor:1124422,accent:Pe.cyan});return n.add(e),n},animate(n,e,t){let i=n.getObjectByName("courier-bike");i&&ld(i,e,t)}});fd("parked-bike-violet","\u6469","\u8857\u8FB9\u6469\u6258 \xB7 \u7D2B","PARKED BIKE \xB7 VIOLET","\u505C\u5728\u4FBF\u5229\u5E97\u95E8\u524D\u7684\u6DF1\u7D2B\u8272\u6469\u6258\uFF0C\u5E26\u8FB9\u6491\u3001\u8F6E\u6BC2\u3001\u5236\u52A8\u76D8\u3001\u6392\u6C14\u4E0E\u6CB9\u7BB1\u4E0A\u7684\u9713\u8679\u9970\u6761\u3002\u4E3B\u573A\u666F\u91CC\u5B83\u505C\u5728\u5DE6\u4FA7\u8DEF\u8FB9\uFF0C\u5FAE\u5FAE\u503E\u659C\u3002",2693944,Pe.pink);fd("parked-bike-teal","\u6469","\u8857\u8FB9\u6469\u6258 \xB7 \u9752","PARKED BIKE \xB7 TEAL","\u53F3\u4FA7\u8DEF\u8FB9\u7684\u9752\u8272\u8857\u8F66\u7248\u672C\uFF0C\u8F66\u67B6\u4E0E\u8F6E\u7EC4\u548C\u4E3B\u573A\u666F\u91CC\u7684\u505C\u653E\u8F66\u8F86\u5171\u7528\u540C\u4E00\u5957 `createBike` \u5DE5\u5382\uFF0C\u53EA\u6539\u53D8\u8F66\u6F06\u4E0E\u9970\u6761\u989C\u8272\u3002",1062216,Pe.cyan);lf("walker-clear-umbrella","\u4EBA","\u900F\u660E\u4F1E\u884C\u4EBA","WALKER \xB7 CLEAR UMBRELLA","\u7A7F\u957F\u5916\u5957\u3001\u80CC\u7740\u80CC\u5305\u7684\u884C\u4EBA\uFF0C\u6491\u4E00\u628A\u900F\u660E\u96E8\u4F1E\u3002\u5934\u90E8\u3001\u96E8\u4F1E\u9AA8\u67B6\u3001\u8863\u6446\u548C\u80CC\u90E8\u53D1\u5149\u9970\u6761\u90FD\u6765\u81EA\u4E3B\u573A\u666F\u540C\u4E00\u4E2A\u884C\u4EBA\u6784\u9020\u51FD\u6570\u3002",77331,{umbrella:!0,longCoat:!0,backpack:!0,accent:Pe.cyan,scale:1.03});lf("walker-hooded","\u4EBA","\u8FDE\u5E3D\u591C\u884C\u8005","HOODED WALKER","\u6CA1\u6709\u6253\u4F1E\u7684\u8FDE\u5E3D\u591C\u884C\u8005\uFF0C\u957F\u5916\u5957\u3001\u80CC\u5305\u548C\u7C89\u8272\u80CC\u90E8\u706F\u6761\u3002\u7528\u4E8E\u68C0\u67E5\u4EBA\u7269\u5728\u4E0D\u540C\u4F1E\u578B\u4E0E\u914D\u8272\u4E0B\u7684\u526A\u5F71\u5DEE\u5F02\u3002",4217,{umbrella:!1,longCoat:!0,backpack:!0,accent:Pe.pink,scale:1,hood:!0});lf("walker-amber","\u4EBA","\u6696\u5149\u884C\u4EBA","WALKER \xB7 AMBER","\u66F4\u8F7B\u4FBF\u7684\u96E8\u5929\u88C5\u675F\uFF1A\u77ED\u5916\u5957\u3001\u900F\u660E\u4F1E\u3001\u6CA1\u6709\u80CC\u5305\uFF0C\u80CC\u90E8\u6362\u6210\u7425\u73C0\u8272\u9970\u6761\uFF0C\u6BD4\u4F8B\u4E5F\u7565\u77EE\u4E00\u4E9B\u3002",7811,{umbrella:!0,longCoat:!1,backpack:!1,accent:Pe.amber,scale:.95});vn({id:"clear-umbrella",name:"\u900F\u660E\u96E8\u4F1E",en:"CLEAR UMBRELLA",glyph:"\u4F1E",category:"characters",description:"\u884C\u4EBA\u624B\u4E2D\u7684\u900F\u660E\u96E8\u4F1E\u5355\u4EF6\u3002\u534A\u7403\u4F1E\u9762\u7528\u9AD8\u5149\u6E05\u6F06\u6750\u8D28\u8868\u73B0\uFF0C\u900F\u660E\u4F1E\u9762\u4E0A\u6709\u5B9E\u4F53\u4F1E\u9AA8\u3001\u5305\u8FB9\u4F1E\u6CBF\u4E0E\u901A\u98CE\u9876\u51A0\uFF1B\u4E0B\u65B9\u662F\u5E26\u9632\u6ED1\u63E1\u628A\u3001\u4F1E\u9AA8\u6ED1\u5957\u3001\u52A0\u5F3A\u5957\u73AF\u548C\u5F2F\u94A9\u4F1E\u67C4\u7684\u91D1\u5C5E\u4E2D\u68D2\u3002",tags:["\u96E8\u4F1E","\u900F\u660E\u4F1E","umbrella","prop","people"],source:"src/people.js",factory:"createUmbrella()",create(){let n=Rn("asset-clear-umbrella");return n.add(af(rn(9091),{clear:!0,colored:!1,radius:.68})),n}});vn({id:"maglev-train",name:"\u78C1\u6D6E\u5217\u8F66",en:"MAGLEV TRAIN",glyph:"\u5217",category:"vehicles",description:"\u56DB\u8282\u7F16\u7EC4\u7684\u767D\u84DD\u78C1\u6D6E\u5217\u8F66\uFF1A\u5706\u89D2\u8F66\u5934\u3001\u8D2F\u901A\u8F66\u7A97\u3001\u8F66\u9876\u8BBE\u5907\u3001\u5E95\u88D9\u3001\u8F66\u706F\u4E0E\u5E95\u76D8\u706F\u5E26\u3002\u8FD9\u91CC\u51BB\u7ED3\u5728\u4E3B\u573A\u666F\u5217\u8F66\u6CBF\u5F2F\u9053\u9A76\u8FC7\u7684\u521D\u59CB\u59FF\u6001\uFF0C\u65B9\u4FBF\u9010\u8282\u68C0\u67E5\u3002",tags:["\u5217\u8F66","\u78C1\u6D6E","train","maglev","transit","vehicle"],source:"src/transit.js",factory:"buildGuideway({ track: false, train: true })",runUpdaters:!1,create(){let n=Rn("asset-maglev-train");return tf(n,{track:!1,train:!0}),n}});vn({id:"guideway",name:"\u9AD8\u67B6\u8F68\u9053",en:"ELEVATED GUIDEWAY",glyph:"\u8F68",category:"vehicles",description:"\u5DE6\u4FA7\u5F27\u5F62\u9AD8\u67B6\u8F68\u9053\uFF1A\u5BFC\u6881\u3001\u62A4\u680F\u3001\u6865\u58A9\u3001\u652F\u6491\u4E0E\u4E09\u8DEF\u9713\u8679\u706F\u7BA1\uFF0C\u8FD8\u6302\u7740\u4E3B\u573A\u666F\u91CC\u7684\u201CMAGLEV // LINE 08\u201D\u7AD9\u724C\u3002\u5217\u8F66\u5DF2\u62C6\u51FA\uFF0C\u65B9\u4FBF\u5355\u72EC\u7CBE\u4FEE\u7ED3\u6784\u3002",tags:["\u8F68\u9053","\u9AD8\u67B6","guideway","track","transit"],source:"src/transit.js",factory:"buildGuideway({ track: true, train: false })",create(){let n=Rn("asset-guideway");return tf(n,{track:!0,train:!1}),n}});cf("flyer-cyan","\u98DE","\u98DE\u884C\u5668 \xB7 \u9752","FLYER \xB7 CYAN",5564671,"\u63A0\u8FC7\u697C\u9876\u7684\u9752\u8272\u98DE\u884C\u5668\uFF1A\u5C16\u9F3B\u673A\u8EAB\u3001\u540E\u63A0\u7FFC\u3001\u5782\u76F4\u5C3E\u7FFC\u3001\u53CC\u5F15\u64CE\u8231\u4E0E\u55B7\u53E3\u5149\u6655\u3002\u5149\u8F68\u5728\u9759\u6B62\u5C55\u53F0\u4E2D\u9690\u85CF\uFF0C\u65B9\u4FBF\u68C0\u67E5\u8239\u4F53\u7ED3\u6784\u3002");cf("flyer-magenta","\u98DE","\u98DE\u884C\u5668 \xB7 \u6D0B\u7EA2","FLYER \xB7 MAGENTA",16734158,"\u6D0B\u7EA2\u5F15\u64CE\u7248\u672C\uFF0C\u8239\u4F53\u3001\u7FFC\u9762\u4E0E\u9A7E\u9A76\u8231\u6750\u8D28\u4E00\u81F4\uFF0C\u53EA\u66FF\u6362\u5F15\u64CE\u4E0E\u5149\u8F68\u7684\u5F3A\u8C03\u8272\uFF0C\u5BF9\u5E94\u4E3B\u573A\u666F\u91CC\u4E0D\u540C\u7F16\u961F\u7684\u914D\u8272\u3002");cf("flyer-amber","\u98DE","\u98DE\u884C\u5668 \xB7 \u7425\u73C0","FLYER \xB7 AMBER",16754250,"\u7425\u73C0\u8272\u5F15\u64CE\u7248\u672C\u3002\u4E09\u67B6\u98DE\u884C\u5668\u90FD\u76F4\u63A5\u8C03\u7528\u4E3B\u573A\u666F\u7684 `createCraft`\uFF0C\u6CA1\u6709\u5355\u72EC\u7684\u6A21\u578B\u526F\u672C\u3002");vn({id:"main-tower",name:"\u9713\u8679\u4E3B\u5854",en:"NEO TOWER",glyph:"\u5854",category:"architecture",description:"\u8857\u666F\u5C3D\u5934\u7684\u4E09\u5C42\u9000\u53F0\u4E3B\u5854\uFF1A34 \u7C73\u5BBD\u7684\u57FA\u5EA7\u3001\u6536\u5206\u7684\u5854\u8EAB\u3001\u5929\u7EBF\u4E0E\u7EA2\u8272\u822A\u6807\u3002\u7ACB\u9762\u548C\u4FA7\u9762\u540C\u65F6\u6302\u8F7D\u5706\u9776\u3001\u83F1\u5F62\u3001\u7AD6\u6392\u706F\u7BB1\u548C\u6570\u636E\u5C4F\uFF0C\u7ED3\u6784\u706F\u5E26\u52FE\u52D2\u51FA\u6574\u680B\u5854\u3002",tags:["\u4E3B\u5854","\u5730\u6807","tower","building","architecture"],source:"src/city.js",factory:"buildMainTower()",orientY:Math.PI/2,create(){let n=Rn("asset-main-tower");return Yu(n),n}});ox={L0:{glyph:"\u591C",name:"\u96E8\u591C\u7535\u73A9\u57CE",en:"NEON ARCADE",blurb:"\u5DE6\u4FA7\u8857\u89D2\u65D7\u8230\u697C\uFF1A\u5706\u9776\u706F\u724C\u3001\u7AD6\u6392\u706F\u7BB1\u3001\u5B57\u5F62\u65B9\u5757\u4E0E\u9876\u5C42\u5BBD\u5E45\u5E7F\u544A\uFF0C\u5E95\u5C42\u662F\u4E24\u95F4\u9713\u8679\u5E97\u9762\u3002"},L1:{glyph:"\u6570",name:"\u6570\u636E\u94F6\u884C",en:"DATA BANK",blurb:"\u5DE6\u4FA7\u7B2C\u4E8C\u680B\u4E3B\u697C\uFF1A\u83F1\u5F62\u706F\u724C\u53E0\u5728\u5BBD\u5E45\u706F\u724C\u4E0A\uFF0C\u6B63\u9762\u6709\u4E00\u5757\u7AD6\u5411\u9713\u8679\u5B57\u724C\uFF0C\u5E95\u5C42\u4E3A\u53CC\u5E97\u95E8\u9762\u3002"},L2:{glyph:"\u9776",name:"\u5706\u9776\u5E7F\u573A",en:"TARGET PLAZA",blurb:"\u8F83\u9AD8\u7684\u4E00\u680B\uFF1A\u5706\u9776\u5927\u706F\u724C\u52A0\u7AD6\u6392\u706F\u7BB1\uFF0C\u9876\u90E8\u5B57\u5F62\u65B9\u5757\uFF0C\u5E95\u5C42\u5E97\u9762\u5E76\u6392\uFF1B\u4E3B\u573A\u666F\u4E2D\u60AC\u6D6E\u9CB8\u9C7C\u4ECE\u5B83\u524D\u65B9\u63A0\u8FC7\u3002"},L3:{glyph:"\u83F1",name:"\u83F1\u5F62\u753B\u5ECA",en:"DIAMOND GALLERY",blurb:"\u9752\u8272\u83F1\u5F62\u706F\u724C\u4E0E\u5BBD\u5E45\u5E7F\u544A\u7EC4\u5408\uFF0C\u5C4B\u9876\u662F\u7B80\u6D01\u7684\u8BBE\u5907\u5C42\u3002\u9002\u5408\u68C0\u67E5\u83F1\u5F62\u7248\u5F0F\u5728\u4E0D\u540C\u9AD8\u5EA6\u4E0A\u7684\u6BD4\u4F8B\u3002"},L4:{glyph:"\u7D2B",name:"\u7D2B\u7F57\u5170\u5927\u53A6",en:"VIOLET TOWER",blurb:"\u5DE6\u4FA7\u8F83\u9AD8\u7684\u9000\u53F0\u697C\uFF0C\u7D2B\u8272\u4E3B\u5149\u706F\u5E26\u4E0E\u7AD6\u6392\u9713\u8679\u5B57\uFF0C\u9876\u5C42\u5BBD\u5E45\u5E7F\u544A\u3002\u4E3B\u573A\u666F\u91CC\u7AD9\u5728\u5B83\u80CC\u540E\u7684\u8857\u533A\u5C3D\u5934\u3002"},L5:{glyph:"\u96E8",name:"\u96E8\u5E55\u996D\u5E97",en:"RAIN VEIL HOTEL",blurb:"\u5DE6\u4FA7\u4E2D\u6BB5\u9AD8\u697C\uFF0C\u5706\u9776\u706F\u724C\u52A0\u7AD6\u5411\u706F\u7BB1\uFF0C\u5C4B\u9876\u5929\u7EBF\u5E26\u7EA2\u8272\u822A\u6807\uFF1B\u5E95\u90E8\u5E97\u9762\u5728\u8857\u9053\u6DF1\u5904\u7EE7\u7EED\u53D1\u5149\u3002"},L6:{glyph:"\u5CB8",name:"\u8FDC\u5CB8\u516C\u5BD3",en:"FAR SHORE BLOCK",blurb:"\u8857\u9053\u66F4\u8FDC\u5904\u7684\u5DE6\u4FA7\u516C\u5BD3\u697C\uFF0C\u4EE5\u83F1\u5F62\u706F\u724C\u548C\u7AD6\u6392\u9713\u8679\u5B57\u4E3A\u4E3B\u3002\u80CC\u666F\u697C\u7FA4\u4F1A\u906E\u4F4F\u5B83\u4E00\u90E8\u5206\uFF0C\u53EF\u5728\u6B64\u5355\u72EC\u68C0\u67E5\u3002"},R0:{glyph:"\u68A6",name:"\u68A6\u6E38\u767E\u8D27",en:"DREAM STATE",blurb:"\u53F3\u4FA7\u8FD1\u666F\u4E3B\u697C\uFF1A\u7D2B\u7C89\u7ACB\u9762\u3001\u7AD6\u6392\u706F\u7BB1\u3001\u5B57\u5F62\u65B9\u5757\u3001\u5BBD\u5E45\u5E7F\u544A\u4E0E\u6B63\u9762\u5706\u9776\u706F\u724C\uFF0C\u662F\u753B\u9762\u53F3\u4FA7\u7684\u4E3B\u8981\u89C6\u89C9\u951A\u70B9\u3002"},R1:{glyph:"\u6865",name:"\u5929\u6865\u5165\u53E3",en:"SKYBRIDGE GATE",blurb:"\u73BB\u7483\u5929\u6865\u5728\u53F3\u4FA7\u63A5\u5165\u7684\u697C\u4F53\uFF1A\u5706\u9776\u706F\u724C\u3001\u659C\u7EB9\u706F\u724C\u4E0E\u7AD6\u6392\u9713\u8679\uFF0C\u5E95\u5C42\u5E97\u9762\u6B63\u5BF9\u5929\u6865\u4E0B\u65B9\u3002"},R2:{glyph:"\u5C4F",name:"\u7AD6\u5C4F\u5927\u53A6",en:"VERTICAL TOWER",blurb:"\u53F3\u4FA7\u8F83\u9AD8\u7684\u4E3B\u697C\uFF0C\u6B63\u9762\u662F\u4E00\u6574\u5757\u7AD6\u6392\u9713\u8679\u5927\u5B57\uFF0C\u9876\u90E8\u5B57\u5F62\u65B9\u5757\u548C\u5706\u9776\u706F\u724C\u7EC4\u5408\uFF0C\u5E95\u5C42\u4E24\u95F4\u5E97\u3002"},R3:{glyph:"\u5E7F",name:"\u5E7F\u544A\u5854",en:"AD TOWER",blurb:"\u6A2A\u5411\u5BBD\u5E45\u5E7F\u544A\u538B\u5728\u7AD6\u6392\u706F\u7BB1\u4E0A\uFF0C\u4FA7\u8FB9\u8FD8\u6709\u4E00\u7EC4\u7AD6\u6392\u9713\u8679\u5B57\u3002\u9002\u5408\u68C0\u67E5\u5BBD\u5E45\u706F\u724C\u4E0E\u5EFA\u7B51\u7ACB\u9762\u7684\u6BD4\u4F8B\u5173\u7CFB\u3002"},R4:{glyph:"\u5FC3",name:"\u9713\u8679\u4E2D\u5FC3",en:"NEON CENTRAL",blurb:"\u53F3\u4FA7\u9AD8\u5854\uFF0C\u7D2B\u8272\u7AD6\u6392\u706F\u7BB1\u3001\u5706\u9776\u3001\u5B57\u5F62\u65B9\u5757\u548C\u5BBD\u5E45\u5E7F\u544A\u5C42\u5C42\u53E0\u653E\uFF0C\u9876\u90E8\u6709\u6574\u7247\u9713\u8679\u5B57\u6295\u5F71\u3002"},R5:{glyph:"\u5E55",name:"\u96E8\u5E55\u9152\u5E97",en:"RAIN HOTEL",blurb:"\u53F3\u4FA7\u4E2D\u6BB5\u4E3B\u697C\uFF1A\u9752\u8272\u7AD6\u6392\u9713\u8679\u5B57\u3001\u659C\u7EB9\u706F\u724C\u4E0E\u5706\u9776\u5E7F\u544A\uFF0C\u5929\u7EBF\u9876\u7AEF\u6709\u7EA2\u8272\u822A\u6807\u3002"},R6:{glyph:"\u773C",name:"\u4E1C\u5CB8\u4E4B\u773C",en:"EAST EYE",blurb:"\u53F3\u4FA7\u8FDC\u7AEF\u7684\u9AD8\u697C\uFF0C\u5BBD\u5E45\u706F\u724C\u3001\u5706\u9776\u4E0E\u7AD6\u6392\u9713\u8679\u5B57\u7EC4\u5408\u3002\u5B83\u662F\u53F3\u4FA7\u8857\u9053\u5929\u9645\u7EBF\u7684\u6536\u5C3E\u5EFA\u7B51\u3002"}};Vh();for(let[n,e]of Object.entries(ox))vn({id:`building-${n}`,name:e.name,en:e.en,glyph:e.glyph,category:"architecture",description:`\u4E3B\u573A\u666F\u4E2D\u7684 ${n} \u697C\uFF1A${e.blurb}\u7A97\u683C\u3001\u5C4B\u9876\u8BBE\u5907\u3001\u9713\u8679\u8FB9\u6761\u3001\u62DB\u724C\u4E0E\u5E97\u9762\u90FD\u968F\u697C\u4F53\u4E00\u8D77\u5EFA\u51FA\u3002`,tags:["\u5EFA\u7B51","\u4E3B\u697C","\u6CBF\u8857","building",n,"architecture"],source:"src/city.js",factory:`createPrimaryBuildingAsset('${n}')`,orientY:n.startsWith("R")?Math.PI/2:0,create(){return Wu(n)}});vn({id:"skybridge",name:"\u73BB\u7483\u5929\u6865",en:"GLASS SKYBRIDGE",glyph:"\u6865",category:"architecture",description:"\u659C\u8DE8\u8857\u9053\u7684\u73BB\u7483\u6B65\u884C\u6865\uFF1A\u5F27\u5F62\u8DEF\u5F84\u3001\u73BB\u7483\u4FA7\u5899\u3001\u91D1\u5C5E\u540A\u6846\u3001\u6865\u4F53\u697C\u677F\u3001\u6276\u624B\u706F\u5E26\u3001\u4E09\u6839\u843D\u5730\u652F\u6491\uFF0C\u4EE5\u53CA\u6865\u5185\u8D70\u52A8\u7684\u526A\u5F71\u884C\u4EBA\u3002",tags:["\u5929\u6865","\u73BB\u7483","skybridge","bridge","glass","transit"],source:"src/transit.js",factory:"buildSkybridge()",create(){let n=Rn("asset-skybridge");return td(n),n}});vn({id:"shopfront",name:"\u8857\u89D2\u5E97\u9762",en:"SHOPFRONT",glyph:"\u5E97",category:"architecture",description:"\u4E24\u95F4\u5E76\u6392\u7684\u9713\u8679\u5E97\u9762\uFF0C\u4ECE\u4E3B\u573A\u666F\u7684 `createShopTexture`\u3001\u96E8\u68DA\u548C\u706F\u5E26\u5DE5\u5382\u5355\u72EC\u62CE\u51FA\u3002\u53EF\u4EE5\u6E05\u695A\u770B\u5230\u6A71\u7A97\u5185\u8D27\u67B6\u3001\u95E8\u6846\u3001\u706F\u7BB1\u6807\u9898\u548C\u96E8\u68DA\u8FB9\u7F18\u7684\u53D1\u5149\u6761\u3002",tags:["\u5E97\u9762","\u5546\u94FA","\u6A71\u7A97","shop","storefront","architecture"],source:"src/city.js",factory:"createShopfrontAsset()",create(){return Xu(31)}});mi("sign-target","\u9776","\u5706\u9776\u706F\u724C","TARGET LIGHTBOX","\u4E3B\u573A\u666F\u91CC\u6700\u5E38\u51FA\u73B0\u7684\u5706\u9776\u7248\u5F0F\uFF1A\u540C\u5FC3\u7F3A\u53E3\u5706\u73AF\u3001\u53D1\u5149\u77B3\u5B54\u548C\u5E95\u90E8\u8BF4\u660E\u6587\u5B57\u3002\u8FD9\u4E2A\u7248\u672C\u4F7F\u7528\u4E3B\u5854\u6B63\u9762\u540C\u6B3E seed\uFF0C\u53EF\u76F4\u63A5\u5BF9\u7167\u3002","target",304,8.4,["\u5706\u9776","target"]);mi("sign-diamond","\u83F1","\u83F1\u5F62\u706F\u724C","DIAMOND LIGHTBOX","\u65CB\u8F6C 45 \u5EA6\u7684\u5D4C\u5957\u83F1\u5F62\u3001\u4E2D\u592E N \u6807\u8BC6\u548C\u659C\u5411\u626B\u63CF\u7EB9\u3002\u5BF9\u5E94\u4E3B\u5854\u57FA\u5EA7\u5DE6\u4FA7\u7684\u9752\u8272\u4E3B\u62DB\u724C\u3002","diamond",301,8.4,["\u83F1\u5F62","diamond"]);mi("sign-vertical","\u7AD6","\u7AD6\u6392\u706F\u7BB1","VERTICAL LIGHTBOX","\u4EAE\u8272\u6E10\u53D8\u5E95\u4E0A\u7684\u7AD6\u6392\u6C49\u5B57\u706F\u7BB1\uFF0C\u6DF1\u8272\u6807\u9898\u5E26\u3001\u89D2\u6807\u548C\u4E0A\u4E0B\u88C5\u9970\u6761\u9F50\u5168\u3002\u9AD8\u5EA6\u6539\u6210\u4E86\u9002\u5408\u5C55\u53F0\u7684 10.4 \u7C73\u3002","vertical",321,10.4,["\u7AD6\u6392","\u706F\u7BB1","vertical"]);mi("sign-vertical-neon","\u9713","\u7AD6\u6392\u9713\u8679\u5B57","VERTICAL NEON","\u900F\u660E\u5E95\u3001\u53D1\u5149\u7B14\u753B\u7684\u7AD6\u6392\u9713\u8679\u5B57\uFF0C\u5C5E\u4E8E\u53E0\u52A0\u53D1\u5149\u7248\u5F0F\u3002\u5C55\u53F0\u4E0A\u80FD\u76F4\u63A5\u770B\u5230\u53D1\u5149\u6548\u679C\u548C\u80CC\u666F\u900F\u53E0\u3002","verticalNeon",331,10.2,["\u7AD6\u6392","\u9713\u8679\u5B57","additive","verticalNeon"]);mi("sign-wide","\u5E7F","\u5BBD\u5E45\u5E7F\u544A","WIDE BILLBOARD","\u6A2A\u5411\u5BBD\u5E45\u5E7F\u544A\uFF1A\u843D\u65E5\u5706\u76D8\u3001\u6A2A\u5411\u5207\u5272\u6761\u3001\u900F\u89C6\u7F51\u683C\u3001\u4E24\u884C\u8D85\u5927\u5B57\u548C\u8B66\u793A\u659C\u7EB9\u5E95\u8FB9\u3002","wide",306,5.4,["\u5BBD\u5E45","\u5E7F\u544A","wide"]);mi("sign-stripes","\u7EB9","\u659C\u7EB9\u706F\u724C","STRIPE BOARD","\u5BC6\u96C6\u7684\u659C\u5411\u9713\u8679\u6761\u7EB9\u88AB\u4E2D\u592E\u9ED1\u8272\u706F\u7BB1\u538B\u4F4F\uFF0C\u767D\u5B57 NEO//08\u3001\u8BF4\u660E\u6587\u5B57\u4E0E\u4E0A\u4E0B\u89D2\u6807\u7EC4\u6210\u8857\u5934\u6F6E\u6D41\u5E7F\u544A\u98CE\u683C\u3002","stripes",509,7.6,["\u659C\u7EB9","stripes"]);mi("sign-data","\u6570","\u6570\u636E\u9762\u677F","DATA PANEL","\u5E26\u7535\u8DEF\u8D70\u7EBF\u3001\u5DE8\u578B\u6570\u5B57\u3001\u67F1\u72B6\u56FE\u3001\u4F2A\u4E8C\u7EF4\u7801\u548C\u6C34\u5E73\u626B\u5149\u7684\u6570\u636E\u5C4F\uFF0C\u662F\u8857\u9053\u4E0A\u6700\u201C\u7CFB\u7EDF\u754C\u9762\u201D\u7684\u62DB\u724C\u3002","data",505,8.4,["\u6570\u636E","\u9762\u677F","data"]);mi("sign-glyph","\u5B57","\u6C49\u5B57\u9713\u8679","GLYPH NEON","\u900F\u660E\u5E95\u7684\u5355\u5B57\u9713\u8679\u706F\u724C\uFF1A\u7B14\u753B\u7528\u591A\u5C42\u63CF\u8FB9\u53E0\u52A0\u53D1\u5149\uFF0C\u5916\u52A0\u4E00\u4E2A\u65AD\u5F00\u7684\u5706\u73AF\u4E0E\u5E95\u90E8\u5C0F\u5B57\u6807\u7B7E\u3002","glyph",516,8.8,["\u6C49\u5B57","\u900F\u660E","additive","glyph"]);mi("sign-glyph-vertical","\u9713","\u7AD6\u6392\u9713\u8679 \xB7 \u6846","GLYPH STACK","\u900F\u660E\u5E95\u7AD6\u6392\u6C49\u5B57\u9713\u8679\uFF0C\u5E26\u5706\u89D2\u5916\u6846\u3001\u9876\u90E8\u6807\u7B7E\u548C\u5E95\u90E8 24H \u6807\u3002\u4E0E\u7AD6\u6392\u5B9E\u5E95\u706F\u7BB1\u5F62\u6210\u4E00\u5B9E\u4E00\u865A\u7684\u5BF9\u7167\u3002","glyphVertical",532,10.4,["\u7AD6\u6392","\u6C49\u5B57","\u900F\u660E","additive","glyphVertical"]);mi("sign-glyph-tile","\u5757","\u5B57\u5F62\u65B9\u5757","GLYPH TILE","\u6E10\u53D8\u5E95\u4E0A\u7684\u5355\u5B57\u65B9\u5757\u706F\u724C\uFF0C\u5E26\u659C\u5411\u9AD8\u5149\u3001\u5207\u89D2\u548C\u5E95\u90E8\u57CE\u5E02\u6807\u7B7E\uFF0C\u662F\u4E3B\u5854\u4E0E\u5404\u4E3B\u697C\u7ACB\u9762\u4E0A\u6700\u4EAE\u7684\u8272\u5757\u4E4B\u4E00\u3002","glyphTile",302,7.8,["\u5B57\u5F62","\u65B9\u5757","glyphTile"]);vn({id:"street-lamp",name:"\u8857\u706F",en:"STREET LAMP",glyph:"\u706F",category:"street",description:"8 \u7C73\u9AD8\u7684\u53CC\u81C2\u8857\u706F\uFF1A\u706F\u6746\u3001\u5F2F\u81C2\u3001\u706F\u5934\u3001\u9876\u90E8\u9752\u8272\u73AF\u706F\u548C\u6696\u767D\u5149\u6655\uFF0C\u5E95\u90E8\u4FDD\u7559\u4E3B\u573A\u666F\u91CC\u7684\u5730\u9762\u5149\u6C60\u3002\u7528\u4E8E\u7EDF\u4E00\u8C03\u6574\u8857\u9053\u706F\u5149\u7684\u8272\u6E29\u548C\u4EAE\u5EA6\u3002",tags:["\u8857\u706F","\u8DEF\u706F","lamp","street"],source:"src/city.js",factory:"buildStreetLamp()",create(){let n=Rn("asset-street-lamp");return qu(n,0,0,1,14873599,!0),n}});vn({id:"vending-machine",name:"\u81EA\u52A8\u552E\u8D27\u673A",en:"VENDING KIOSK",glyph:"\u552E",category:"street",description:"\u8857\u8FB9\u51B7\u996E\u81EA\u52A8\u552E\u8D27\u673A\uFF1A\u53D1\u5149\u6A71\u7A97\u91CC\u56DB\u6392\u5546\u54C1\u3001\u73BB\u7483\u53CD\u5149\u3001\u9876\u90E8\u6807\u9898\u6761\u3001\u51B7\u8272\u706F\u6761\u3001\u6309\u952E\u677F\u548C\u5730\u9762\u5149\u3002\u5DE6\u53F3\u4E24\u4FA7\u5404\u653E\u4E86\u4E00\u53F0\u4E0D\u540C\u914D\u8272\u7684\u7248\u672C\u3002",tags:["\u552E\u8D27\u673A","\u8857\u8FB9","vending","kiosk","street"],source:"src/city.js",factory:"buildVending()",create(){let n=Rn("asset-vending-machine");return Zu(n,0,0,0,5,Pe.cyan),n}});vn({id:"harbor-sign",name:"\u65B0\u6E2F\u8DEF\u724C",en:"HARBOR SIGN GANTRY",glyph:"\u724C",category:"street",description:"\u60AC\u5728\u8DEF\u53E3\u4E0A\u65B9\u7684\u65B9\u5411\u6307\u793A\u724C\uFF1A\u53CC\u8272\u8FB9\u6846\u3001\u53D1\u5149\u6587\u5B57\u3001\u53CC\u5411\u7BAD\u5934\u3001\u8B66\u793A\u6761\u4E0E\u843D\u5730\u95E8\u67B6\u3002\u5BF9\u5E94\u4E3B\u573A\u666F\u5DE6\u4FA7\u7684\u201C\u65B0\u6E2F NEW HARBOR\u201D\u8DEF\u724C\u3002",tags:["\u8DEF\u724C","\u95E8\u67B6","\u6307\u793A\u724C","sign","gantry","street"],source:"src/city.js",factory:"buildStreetSign()",create(){let n=Rn("asset-harbor-sign");return $u(n),n}})});function lx(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function cx(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function hx(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(md),this.state=At.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function fx(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case vs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=At.DOLLY;break;case vs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=At.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=At.ROTATE}break;case vs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=At.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=At.PAN}break;default:this.state=At.NONE}this.state!==At.NONE&&this.dispatchEvent(ff)}function ux(n){switch(this.state){case At.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case At.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case At.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function dx(n){this.enabled===!1||this.enableZoom===!1||this.state!==At.NONE||(n.preventDefault(),this.dispatchEvent(ff),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(md))}function px(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function mx(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case bs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=At.TOUCH_ROTATE;break;case bs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=At.TOUCH_PAN;break;default:this.state=At.NONE}break;case 2:switch(this.touches.TWO){case bs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=At.TOUCH_DOLLY_PAN;break;case bs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=At.TOUCH_DOLLY_ROTATE;break;default:this.state=At.NONE}break;default:this.state=At.NONE}this.state!==At.NONE&&this.dispatchEvent(ff)}function gx(n){switch(this._trackPointer(n),this.state){case At.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case At.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case At.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case At.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=At.NONE}}function yx(n){this.enabled!==!1&&n.preventDefault()}function _x(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function xx(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var dd,ff,md,Xa,pd,ax,jt,An,At,hf,Ya,gd=Ot(()=>{Xt();dd={type:"change"},ff={type:"start"},md={type:"end"},Xa=new ms,pd=new Jn,ax=Math.cos(70*Ia.DEG2RAD),jt=new T,An=2*Math.PI,At={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},hf=1e-6,Ya=class extends Aa{constructor(e,t=null){super(e,t),this.state=At.NONE,this.enabled=!0,this.target=new T,this.cursor=new T,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:vs.ROTATE,MIDDLE:vs.DOLLY,RIGHT:vs.PAN},this.touches={ONE:bs.ROTATE,TWO:bs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new T,this._lastQuaternion=new nn,this._lastTargetPosition=new T,this._quat=new nn().setFromUnitVectors(e.up,new T(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Jr,this._sphericalDelta=new Jr,this._scale=1,this._panOffset=new T,this._rotateStart=new ue,this._rotateEnd=new ue,this._rotateDelta=new ue,this._panStart=new ue,this._panEnd=new ue,this._panDelta=new ue,this._dollyStart=new ue,this._dollyEnd=new ue,this._dollyDelta=new ue,this._dollyDirection=new T,this._mouse=new ue,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=cx.bind(this),this._onPointerDown=lx.bind(this),this._onPointerUp=hx.bind(this),this._onContextMenu=yx.bind(this),this._onMouseWheel=dx.bind(this),this._onKeyDown=px.bind(this),this._onTouchStart=mx.bind(this),this._onTouchMove=gx.bind(this),this._onMouseDown=fx.bind(this),this._onMouseMove=ux.bind(this),this._interceptControlDown=_x.bind(this),this._interceptControlUp=xx.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(dd),this.update(),this.state=At.NONE}update(e=null){let t=this.object.position;jt.copy(t).sub(this.target),jt.applyQuaternion(this._quat),this._spherical.setFromVector3(jt),this.autoRotate&&this.state===At.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=An:i>Math.PI&&(i-=An),s<-Math.PI?s+=An:s>Math.PI&&(s-=An),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=r!=this._spherical.radius}if(jt.setFromSpherical(this._spherical),jt.applyQuaternion(this._quatInverse),t.copy(this.target).add(jt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let a=jt.length();r=this._clampDistance(a*this._scale);let c=a-r;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),o=!!c}else if(this.object.isOrthographicCamera){let a=new T(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=c!==this.object.zoom;let l=new T(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),r=jt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(Xa.origin.copy(this.object.position),Xa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Xa.direction))<ax?this.object.lookAt(this.target):(pd.setFromNormalAndCoplanarPoint(this.object.up,this.target),Xa.intersectPlane(pd,this.target))))}else if(this.object.isOrthographicCamera){let r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>hf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>hf||this._lastTargetPosition.distanceToSquared(this.target)>hf?(this.dispatchEvent(dd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?An/60*this.autoRotateSpeed*e:An/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){jt.setFromMatrixColumn(t,0),jt.multiplyScalar(-e),this._panOffset.add(jt)}_panUp(e,t){this.screenSpacePanning===!0?jt.setFromMatrixColumn(t,1):(jt.setFromMatrixColumn(t,0),jt.crossVectors(this.object.up,jt)),jt.multiplyScalar(e),this._panOffset.add(jt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;jt.copy(s).sub(this.target);let o=jt.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*o/i.clientHeight,this.object.matrix),this._panUp(2*t*o/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,o=t-i.top,r=i.width,a=i.height;this._mouse.x=s/r*2-1,this._mouse.y=-(o/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(An*this._rotateDelta.x/t.clientHeight),this._rotateUp(An*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(An*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-An*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(An*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-An*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,o=Math.sqrt(i*i+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),o=.5*(e.pageY+i.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(An*this._rotateDelta.x/t.clientHeight),this._rotateUp(An*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,o=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ue,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}});var qa,uf=Ot(()=>{qa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`}});var kn,vx,df,bx,ns,mr=Ot(()=>{Xt();kn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},vx=new sr(-1,1,1,-1,0,1),df=class extends Pt{constructor(){super(),this.setAttribute("position",new et([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new et([0,2,0,0,2,0],2))}},bx=new df,ns=class{constructor(e){this._mesh=new k(bx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,vx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}});var Za,yd=Ot(()=>{Xt();mr();Za=class extends kn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof zt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ji.clone(e.uniforms),this.material=new zt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new ns(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}});var ao,$a,pf=Ot(()=>{mr();ao=class extends kn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}},$a=class extends kn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}});var Ka,_d=Ot(()=>{Xt();uf();yd();pf();pf();Ka=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new ue);this._width=i.width,this._height=i.height,t=new fn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:On}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Za(qa),this.copyPass.material.blending=ci,this.clock=new cr}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,o=this.passes.length;s<o;s++){let r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),r.needsSwap){if(i){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ao!==void 0&&(r instanceof ao?i=!0:r instanceof $a&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ue);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var Ja,xd=Ot(()=>{Xt();mr();Ja=class extends kn{constructor(e,t,i=null,s=null,o=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new He}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(o=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=s}}});var vd,bd=Ot(()=>{Xt();vd={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new He(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`}});var gr,Ed=Ot(()=>{Xt();mr();uf();bd();gr=class n extends kn{constructor(e,t,i,s){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new ue(e.x,e.y):new ue(256,256),this.clearColor=new He(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new fn(o,r,{type:On}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let u=new fn(o,r,{type:On});u.texture.name="UnrealBloomPass.h"+f,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new fn(o,r,{type:On});d.texture.name="UnrealBloomPass.v"+f,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),o=Math.round(o/2),r=Math.round(r/2)}let a=vd;this.highPassUniforms=Ji.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new zt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new ue(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=qa;this.copyUniforms=Ji.clone(h.uniforms),this.blendMaterial=new zt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:hn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new He,this.oldClearAlpha=1,this.basic=new Rt,this.fsQuad=new ns(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(i,s),this.renderTargetsVertical[o].setSize(i,s),this.separableBlurMaterials[o].uniforms.invSize.value=new ue(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,o){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),o&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=r}getSeperableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new zt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ue(.5,.5)},direction:{value:new ue(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new zt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};gr.BlurDirectionX=new ue(1,0);gr.BlurDirectionY=new ue(0,1)});var Md,Sd=Ot(()=>{Md={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`}});var Qa,Td=Ot(()=>{Xt();mr();Sd();Qa=class extends kn{constructor(){super();let e=Md;this.uniforms=Ji.clone(e.uniforms),this.material=new Ta({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new ns(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},dt.getTransfer(this._outputColorSpace)===Ct&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===mh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===gh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===yh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Qr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===_h?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===xh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}});function yr(n){let e=new Rt;return e.color.setScalar(n),e}var ja,wd=Ot(()=>{Xt();ja=class extends or{constructor(){super();let e=new Ce;e.deleteAttribute("uv");let t=new gt({side:_n}),i=new gt,s=new $i(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let o=new k(e,t);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let r=new k(e,i);r.position.set(-10.906,2.009,1.846),r.rotation.set(0,-.195,0),r.scale.set(2.328,7.905,4.651),this.add(r);let a=new k(e,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let c=new k(e,i);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new k(e,i);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let h=new k(e,i);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let f=new k(e,i);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let u=new k(e,yr(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);let d=new k(e,yr(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let p=new k(e,yr(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let y=new k(e,yr(43));y.position.set(-.462,8.89,14.52),y.scale.set(4.38,5.441,.088),this.add(y);let m=new k(e,yr(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let g=new k(e,yr(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}}});function wx(){let n=document.createElement("canvas");n.width=1024,n.height=1024;let e=n.getContext("2d"),t=e.createLinearGradient(0,0,0,1024);t.addColorStop(0,"#070c16"),t.addColorStop(.5,"#080d18"),t.addColorStop(1,"#03050a"),e.fillStyle=t,e.fillRect(0,0,1024,1024);let i=e.createRadialGradient(512,420,40,512,460,610);i.addColorStop(0,"rgba(48, 92, 134, 0.55)"),i.addColorStop(.32,"rgba(31, 65, 104, 0.34)"),i.addColorStop(.68,"rgba(12, 24, 44, 0.14)"),i.addColorStop(1,"rgba(2, 4, 9, 0)"),e.fillStyle=i,e.fillRect(0,0,1024,1024);let s=e.createRadialGradient(180,180,0,180,180,520);s.addColorStop(0,"rgba(83, 116, 180, 0.22)"),s.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=s,e.fillRect(0,0,1024,1024);let o=e.getImageData(0,0,1024,1024),r=o.data,a=918273;for(let l=0;l<r.length;l+=4){a=a*1664525+1013904223>>>0;let f=((a>>>16&255)/255-.5)*2.2;r[l]=Math.max(0,Math.min(255,r[l]+f)),r[l+1]=Math.max(0,Math.min(255,r[l+1]+f)),r[l+2]=Math.max(0,Math.min(255,r[l+2]+f))}e.putImageData(o,0,0);let c=new Ai(n);return c.colorSpace=tn,c.needsUpdate=!0,c}function Rd(n,e){let t=document.createElement("canvas");t.width=256,t.height=256;let i=t.getContext("2d"),s=i.createRadialGradient(128,128,0,128,128,128);s.addColorStop(0,n),s.addColorStop(.35,n),s.addColorStop(1,e),i.fillStyle=s,i.fillRect(0,0,256,256);let o=new Ai(t);return o.colorSpace=tn,o}function Ad(n){let e=new ha({canvas:n,antialias:!1,alpha:!1,stencil:!1,depth:!0,powerPreference:"high-performance"}),t=Math.min(window.devicePixelRatio||1,1.5);e.setPixelRatio(t),e.setSize(window.innerWidth,window.innerHeight,!1),e.outputColorSpace=tn,e.toneMapping=Qr,e.toneMappingExposure=1.04,e.shadowMap.enabled=!0,e.shadowMap.type=ph,e.setClearColor(329743,1);let i=new or;i.background=wx();let s=new yn(Tx,window.innerWidth/window.innerHeight,.05,80);s.position.set(4.8,3.3,6.8);let o=new Ya(s,n);o.enableDamping=!0,o.dampingFactor=.075,o.rotateSpeed=.62,o.zoomSpeed=.8,o.enablePan=!1,o.minDistance=1.3,o.maxDistance=22,o.minPolarAngle=.12,o.maxPolarAngle=Math.PI*.495,o.autoRotateSpeed=.8,o.target.set(0,1.4,0),o.update();let r=new rr(e),a=new ja;i.environment=r.fromScene(a,.03).texture,i.environmentIntensity=.5,r.dispose();let c=new Kr(9682943,263950,.85);i.add(c);let l=new xs(15135743,2.15);l.position.set(3.4,6.2,4.2),l.castShadow=!0,l.shadow.mapSize.set(2048,2048),l.shadow.camera.near=.5,l.shadow.camera.far=26,l.shadow.camera.left=-4.2,l.shadow.camera.right=4.2,l.shadow.camera.top=4.2,l.shadow.camera.bottom=-4.2,l.shadow.bias=-4e-4,l.shadow.normalBias=.025,i.add(l,l.target);let h=new xs(4181247,1.55);h.position.set(-4.2,3.2,-4.5),i.add(h,h.target);let f=new xs(16734413,.75);f.position.set(4.6,2,-3.8),i.add(f,f.target);let u=Rd("rgba(255,255,255,0.9)","rgba(255,255,255,0)"),d=new k(new St(1,1),new Rt({map:u,color:2908063,transparent:!0,opacity:.17,blending:hn,depthWrite:!1,toneMapped:!1}));d.rotation.x=-Math.PI/2,d.position.set(0,-.006,0),d.scale.set(8.5,8.5,1),d.renderOrder=0,i.add(d);let p=new k(new ar(1,48),new Sa({color:0,opacity:.38,transparent:!0,depthWrite:!1}));p.rotation.x=-Math.PI/2,p.position.set(0,-.003,0),p.scale.set(5.2,5.2,1),p.receiveShadow=!0,p.renderOrder=1,i.add(p);let y=Rd("rgba(0,0,0,0.72)","rgba(0,0,0,0)"),m=new k(new St(1,1),new Rt({map:y,color:0,transparent:!0,opacity:.52,depthWrite:!1,toneMapped:!1}));m.rotation.x=-Math.PI/2,m.position.set(0,-.001,0),m.scale.set(2.2,2.2,1),m.renderOrder=2,i.add(m);let g=new ot;g.name="asset-mount",i.add(g);let E=new ot;E.name="asset-archive",E.visible=!1,i.add(E);let _=new ot;_.name="glass-showcase",i.add(_);let b=[],P=new T(2,2,2),S=1,A=1,R={w:2,h:2,d:2},B={position:new T(4.8,3.3,6.8),target:new T(0,1.2,0)},v=null;function M(){for(let W of[..._.children])W.traverse(ie=>{ie.geometry&&ie.geometry.dispose()}),_.remove(W);for(let W of b)W.material&&W.material.dispose();b=[]}function O(W,ie,re){let q=Math.min(.1,Math.min(W,ie,re)*.06),x=.045,J=new k(new Re(W,ie,re,4,q),new ti({color:7653360,roughness:.09,metalness:0,transparent:!0,opacity:x,side:pt,depthWrite:!1,clearcoat:.55,clearcoatRoughness:.06,envMapIntensity:.55,specularIntensity:.8}));J.position.y=ie/2,J.name="glass-shell",J.renderOrder=8,_.add(J),b.push({material:J.material,baseOpacity:x,kind:"glass"});let se=.034,ee=[],ge=(oe,be,Se,Me,Ke,ve)=>{let Ne=new Ce(Me,Ke,ve);Ne.translate(oe,be,Se),ee.push(Ne)};for(let oe of[-1,1])for(let be of[-1,1])ge(oe*(W/2-se/2),ie/2,be*(re/2-se/2),se,ie,se);for(let oe of[se/2,ie-se/2]){for(let be of[-1,1])ge(0,oe,be*(re/2-se/2),W,se,se);for(let be of[-1,1])ge(be*(W/2-se/2),oe,0,se,se,re)}let Le=new gt({color:1516856,metalness:.93,roughness:.22,emissive:598582,emissiveIntensity:.9,transparent:!0,opacity:1,envMapIntensity:1.15}),Ee=new k(on(ee,!1),Le);Ee.name="glass-frame",_.add(Ee),b.push({material:Le,baseOpacity:1,kind:"frame"});let L=[],w=(oe,be,Se,Me,Ke,ve)=>{let Ne=new Ce(Me,Ke,ve);Ne.translate(oe,be,Se),L.push(Ne)},$=.06;w(0,.075,re/2-$,W-.12,.02,.02),w(0,.075,-re/2+$,W-.12,.02,.02),w(W/2-$,.075,0,.02,.02,re-.12),w(-W/2+$,.075,0,.02,.02,re-.12);let ce=new Rt({color:new He(3004927).multiplyScalar(1.35),transparent:!0,opacity:1,toneMapped:!1,fog:!1}),me=new k(on(L,!1),ce);me.name="glass-led",_.add(me),b.push({material:ce,baseOpacity:1,kind:"led"}),P.set(W,ie,re)}function U(){let W=S,ie=W>.012;if(_.visible=ie,!ie)return;for(let q of b){let x=q.material;x&&x.transparent&&(x.opacity=q.baseOpacity*W)}_.position.y=Math.pow(1-W,2)*.45,_.rotation.y=(1-W)*.035;let re=.982+.018*W;_.scale.set(re,re,re)}function z(W){let{w:ie,h:re,d:q}=W,x=Math.max(ie+mf*2,Ex),J=Math.max(re+mf*2,Mx),se=Math.max(q+mf*2,Sx),ee=Math.max(x,se);d.scale.set(Math.max(7.4,ee*2.5),Math.max(7.4,ee*2.5),1),p.scale.set(Math.max(4.6,ee*1.4),Math.max(4.6,ee*1.4),1),m.scale.set(Math.max(1,ie*.98),Math.max(1,q*.98),1),m.position.set(0,-.001,0);let ge=J*.47;return l.position.set(3.2,ge+5.2,4.2),l.target.position.set(0,ge-.35,0),h.position.set(-4.2,ge+2.8,-4.4),h.target.position.set(0,ge,0),f.position.set(4.6,ge+1.9,-3.8),f.target.position.set(0,ge,0),l.target.updateMatrixWorld(),h.target.updateMatrixWorld(),f.target.updateMatrixWorld(),{cw:x,ch:J,cd:se}}function C(){if(window.innerWidth<=1040)return s.aspect;let W=getComputedStyle(document.documentElement),ie=se=>parseFloat(W.getPropertyValue(se))||0,re=ie("--library-w"),q=ie("--inspector-w"),x=ie("--panel-gap"),J=Math.max(280,window.innerWidth-re-q-x*2-40);return Math.min(s.aspect,J/window.innerHeight)}function D(W,ie,re){let q=Ia.degToRad(s.fov),x=C(),J=2*Math.atan(Math.tan(q/2)*x),se=getComputedStyle(document.documentElement),ee=parseFloat(se.getPropertyValue("--header-h"))||78,ge=window.innerWidth<=1040?104:118,Ee=Math.max(240,window.innerHeight-ee-16-ge)/window.innerHeight,L=Math.hypot(W,re),$=Math.hypot(ie,re*.45)/(2*Math.tan(q/2)*Ee),ce=L/(2*Math.tan(J/2)),me=Math.max($,ce)*1.12+.3,oe=new T(0,ie*.47,0),be=new T(1.02,.46,1.52).normalize();return{position:oe.clone().addScaledVector(be,me),target:oe}}function N(W,ie=.62){v={fromPos:s.position.clone(),fromTarget:o.target.clone(),toPos:W.position.clone(),toTarget:W.target.clone(),elapsed:0,duration:ie},o.enabled=!1}function H(){v&&(v=null,o.enabled=!0,o.update())}function K(W,ie={}){W&&W.isVector3?R={w:W.x,h:W.y,d:W.z}:R={w:W?.w??2,h:W?.h??2,d:W?.d??2},ie.casePresent!==void 0&&(A=ie.casePresent?1:0),S=A;let{cw:re,ch:q,cd:x}=z(R);M(),O(re,q,x),U(),B=D(re,q,x),ie.immediate?(H(),s.position.copy(B.position),o.target.copy(B.target),o.enabled=!0,o.update()):N(B,.62)}function G(W,ie={}){A=W?1:0,ie.immediate&&(S=A,U())}function pe(){B&&N(B,.55)}function F(W){o.autoRotate=!!W}let he=new fn(window.innerWidth*t,window.innerHeight*t,{type:On,samples:4}),X=new Ka(e,he);X.setPixelRatio(t),X.setSize(window.innerWidth,window.innerHeight),X.addPass(new Ja(i,s));let Q=new gr(new ue(window.innerWidth,window.innerHeight),.34,.55,.82);X.addPass(Q),X.addPass(new Qa);function fe(){let W=window.innerWidth,ie=window.innerHeight;s.aspect=W/ie,s.updateProjectionMatrix(),e.setPixelRatio(t),e.setSize(W,ie,!1),X.setSize(W,ie),Q.setSize(W,ie),B&&!v&&(B=D(P.x,P.y,P.z))}window.addEventListener("resize",fe);function j(W){if(v){v.elapsed+=W;let re=Math.min(1,v.elapsed/v.duration),q=re<.5?4*re*re*re:1-Math.pow(-2*re+2,3)/2;s.position.lerpVectors(v.fromPos,v.toPos,q),o.target.lerpVectors(v.fromTarget,v.toTarget,q),s.lookAt(o.target),re>=1&&(o.enabled=!0,v=null,o.update())}else o.enabled&&o.update();let ie=1-Math.exp(-W*7.5);Math.abs(A-S)>5e-4?S+=(A-S)*ie:S=A,U()}function Ie(W){X.render(W)}return{renderer:e,scene:i,camera:s,controls:o,composer:X,bloomPass:Q,assetMount:g,archive:E,configureForAsset:K,setCasePresent:G,resetView:pe,setAutoRotate:F,cancelTween:H,update:j,render:Ie,resize:fe,getCaseTarget:()=>A,getCaseMix:()=>S,getDims:()=>R,getFittedView:()=>B,isTweening:()=>!!v}}var mf,Ex,Mx,Sx,Tx,Cd=Ot(()=>{Xt();gd();_d();xd();Ed();Td();wd();no();io();mf=.28,Ex=1.35,Mx=1.2,Sx=1,Tx=38});var Xx=Xd(()=>{Xt();ud();Cd();Ms();var Rx=2.64,Ax="hologram-whale",Dd="neon-rain-asset-lab-pulled-out",tt=n=>document.getElementById(n),de={canvas:tt("lab-canvas"),search:tt("asset-search"),chips:tt("filter-chips"),list:tt("asset-list"),libraryCount:tt("library-count"),headerCount:tt("header-count"),libraryPanel:tt("library-panel"),inspectorPanel:tt("inspector-panel"),scrim:tt("panel-scrim"),toggleLibrary:tt("toggle-library"),toggleInspector:tt("toggle-inspector"),btnExtract:tt("btn-extract"),extractLabel:tt("extract-label"),extractSub:tt("extract-sub"),btnReset:tt("btn-reset"),btnAutoRotate:tt("btn-autorotate"),btnWire:tt("btn-wire"),dockHint:tt("dock-hint"),stageCaptionText:tt("stage-caption-text"),stageBusy:tt("stage-busy"),stageBusyText:tt("stage-busy-text"),toast:tt("lab-toast"),loading:tt("lab-loading"),loadingStep:tt("loading-step"),loadingPct:tt("loading-pct"),error:tt("lab-error"),errorText:tt("lab-error-text"),inspName:tt("insp-name"),inspEn:tt("insp-en"),inspKicker:tt("insp-kicker"),inspSwatch:tt("insp-swatch"),inspBadges:tt("insp-badges"),inspDesc:tt("insp-desc"),inspSource:tt("insp-source"),inspFactory:tt("insp-factory"),inspId:tt("insp-id"),inspNote:tt("insp-note-text"),statTris:tt("stat-tris"),statMeshes:tt("stat-meshes"),statMats:tt("stat-mats"),statExtra:tt("stat-extra"),statSize:tt("stat-size"),statScale:tt("stat-scale")},ze={activeId:null,activeEntry:null,activeCache:null,category:"all",query:"",pulledOut:Cx(Dd,!1),wireframe:!1,autoRotate:!1,loading:!1,pendingId:null,ready:!1,drawer:null},tl=new Map,bn=null,Pd=0,Nd=!1,Ud=null,el=0;function Cx(n,e){try{let t=window.localStorage.getItem(n);return t===null?e:t==="1"}catch{return e}}function Px(n,e){try{window.localStorage.setItem(n,e?"1":"0")}catch{}}function nl(){return new Promise(n=>requestAnimationFrame(()=>n()))}function oi(n){return String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}function Id(n){return Math.round(n).toLocaleString("en-US")}function gf(n){return n>=100?Math.round(n).toString():n>=10?n.toFixed(1).replace(/\.0$/,""):n>=1?n.toFixed(2).replace(/0$/,"").replace(/\.$/,""):n.toFixed(2)}function Ix(n){return`${gf(n.x)} \xD7 ${gf(n.y)} \xD7 ${gf(n.z)} m`}function yf(n,e){de.loadingPct&&(de.loadingPct.textContent=String(n).padStart(2,"0")),de.loadingStep&&(de.loadingStep.textContent=e)}function Lx(n){de.toast&&(de.toast.textContent=n,de.toast.classList.add("is-visible"),window.clearTimeout(Pd),Pd=window.setTimeout(()=>de.toast.classList.remove("is-visible"),2800))}function _f(n,e=""){de.stageBusy&&(de.stageBusy.hidden=!n,n&&de.stageBusyText&&(de.stageBusyText.textContent=e))}function Dx(n){console.error("[asset-lab]",n),de.error&&(de.error.hidden=!1,de.errorText&&(de.errorText.textContent=n?.message?`${n.message}`:"\u8BF7\u4F7F\u7528\u652F\u6301 WebGL 2 \u7684\u73B0\u4EE3\u6D4F\u89C8\u5668\uFF0C\u5E76\u786E\u8BA4\u5DF2\u5F00\u542F\u786C\u4EF6\u52A0\u901F\u3002")),document.body.classList.add("is-ready")}function lo(n){n.updateMatrixWorld(!0);let e=new ui,t=new ui,i=!1;return n.traverse(s=>{if(!s.isMesh||s.userData.noBounds)return;let o=s.geometry;o&&(o.boundingBox||o.computeBoundingBox(),o.boundingBox&&(t.copy(o.boundingBox).applyMatrix4(s.matrixWorld),!(!Number.isFinite(t.min.x)||!Number.isFinite(t.max.x))&&(e.union(t),i=!0)))}),i||e.setFromObject(n),e}function Nx(n){let e=0,t=0,i=0,s=0,o=0,r=0,a=new Set,c=new Set;return n.traverse(l=>{if(l.isLight&&i++,l.isSprite&&s++,l.isPoints&&o++,l.isLine&&r++,!l.isMesh)return;e++;let h=l.geometry;if(h){let u=h.index?h.index.count:h.attributes.position?.count??0;t+=Math.floor(u/3)}let f=Array.isArray(l.material)?l.material:[l.material];for(let u of f)if(u){a.add(u);for(let d of Object.values(u))d&&d.isTexture&&c.add(d);if(u.uniforms)for(let d of Object.values(u.uniforms))d&&d.value&&d.value.isTexture&&c.add(d.value)}}),{meshes:e,triangles:t,materials:a.size,textures:c.size,lights:i,sprites:s,points:o,lines:r}}function Ux(n){n.traverse(e=>{if(!e.isMesh)return;if(e.userData.noBounds){e.castShadow=!1,e.receiveShadow=!1;return}let i=(Array.isArray(e.material)?e.material:[e.material]).every(s=>s&&!s.transparent&&!s.isShaderMaterial);e.castShadow=i,e.receiveShadow=i})}function Hx(n,e){let t=lo(n),i=t.getSize(new T);e.orientY&&(n.rotation.y+=e.orientY,n.updateMatrixWorld(!0));let s=lo(n),o=s.getSize(new T);o.z>o.x*1.35&&o.z>o.y*1.25&&(n.rotation.y+=Math.PI/2,n.updateMatrixWorld(!0),s=lo(n),o=s.getSize(new T));let r=Math.max(o.x,o.y,o.z),a=r>1e-4?Rx/r:1;n.scale.multiplyScalar(a),n.updateMatrixWorld(!0);let c=lo(n),l=c.getCenter(new T);n.position.x-=l.x,n.position.z-=l.z,n.position.y-=c.min.y,n.updateMatrixWorld(!0),c=lo(n);let h=c.getSize(new T);return{originalSize:i.clone(),displaySize:h.clone(),scale:a,rawBox:t,scaledBox:c}}function Ox(n,e){Ux(n);let t=Hx(n,e);return bn.archive.add(n),t}async function Bx(n){if(tl.has(n.id))return tl.get(n.id);await nl();let e=Ua.length,t=null;try{t=n.create()}finally{let r=Ua.splice(e);t&&(t.userData.ownUpdaters=r)}if(!t)throw new Error(`Factory for ${n.id} returned nothing`);let i=Nx(t),s=Ox(t,n),o={entry:n,root:t,stats:i,ownUpdaters:t.userData.ownUpdaters||[],originalSize:s.originalSize,displaySize:s.displaySize,scale:s.scale};return tl.set(n.id,o),o}function zx(){if(!de.chips)return;let n=new Map;for(let t of pi)n.set(t.category,(n.get(t.category)??0)+1);let e=document.createElement("button");e.type="button",e.className="chip is-active",e.dataset.category="all",e.innerHTML=`\u5168\u90E8 <em>${pi.length}</em>`,de.chips.appendChild(e);for(let t of Wa){let i=document.createElement("button");i.type="button",i.className="chip",i.dataset.category=t.id,i.innerHTML=`${oi(t.label)} <em>${n.get(t.id)??0}</em>`,i.style.setProperty("--cat",t.color),de.chips.appendChild(i)}de.chips.addEventListener("click",t=>{let i=t.target.closest(".chip");if(i){ze.category=i.dataset.category;for(let s of de.chips.querySelectorAll(".chip"))s.classList.toggle("is-active",s===i);il()}})}function kx(n,e){if(!e.length)return!0;let t=[n.id,n.name,n.en,n.categoryLabel,n.description,n.factory,n.source,...n.tags??[]].join(" ").toLowerCase();return e.every(i=>t.includes(i))}function Hd(){let n=ze.query.trim().toLowerCase().split(/\s+/).filter(Boolean);return pi.filter(e=>ze.category!=="all"&&e.category!==ze.category?!1:kx(e,n))}function Fx(n){let e=n.id===ze.activeId;return`
    <button
      class="asset-card${e?" is-active":""}"
      type="button"
      data-id="${oi(n.id)}"
      style="--cat:${n.categoryColor}"
      aria-current="${e?"true":"false"}"
      title="${oi(n.name)} \xB7 ${oi(n.en)}"
    >
      <span class="asset-thumb" aria-hidden="true">${oi(n.glyph)}</span>
      <span class="asset-copy">
        <b>${oi(n.name)}</b>
        <small>${oi(n.en)}</small>
      </span>
    </button>
  `}function il(){if(!de.list)return;let n=Hd(),e="";if(!n.length)e='<div class="asset-empty">\u6CA1\u6709\u627E\u5230\u5339\u914D\u7684\u7269\u4EF6\u3002<br />\u8BD5\u8BD5\u201C\u9CB8\u9C7C / \u706F\u724C / \u4EBA\u7269 / bike\u201D\u7B49\u5173\u952E\u8BCD\u3002</div>';else for(let i of Wa){let s=n.filter(o=>o.category===i.id);s.length&&(e+=`
        <section class="asset-group" aria-label="${oi(i.label)}">
          <div class="asset-group-head" style="--cat:${i.color}">
            <i></i><b>${oi(i.label)}</b><span>${oi(i.en)} \xB7 ${s.length}</span>
          </div>
          ${s.map(Fx).join("")}
        </section>
      `)}de.list.innerHTML=e,de.libraryCount&&(de.libraryCount.textContent=String(pi.length)),de.headerCount&&(de.headerCount.textContent=`${pi.length} OBJECTS`);let t=de.list.querySelector(".asset-card.is-active");t&&ze.ready&&t.scrollIntoView({block:"nearest"})}function Od(){if(de.list)for(let n of de.list.querySelectorAll(".asset-card")){let e=n.dataset.id===ze.activeId;n.classList.toggle("is-active",e),n.setAttribute("aria-current",e?"true":"false"),e&&n.scrollIntoView({block:"center",behavior:ze.ready?"smooth":"auto"})}}function Bd(){if(!de.inspBadges)return;let n=ze.activeEntry;if(!n){de.inspBadges.innerHTML="";return}let e=ze.activeCache,t=!!(n.live||n.animate)||n.runUpdaters!==!1&&e&&e.ownUpdaters.length>0,i=[`<span class="badge">${oi(n.categoryLabel)}</span>`,t?'<span class="badge is-live">\u5B9E\u65F6\u52A8\u753B</span>':'<span class="badge">\u9759\u6001\u68C0\u67E5</span>','<span class="badge">\u5171\u4EAB\u5DE5\u5382</span>',`<span class="badge is-box">${ze.pulledOut?"\u5DF2\u62CE\u51FA":"\u73BB\u7483\u76D2\u4E2D"}</span>`];de.inspBadges.innerHTML=i.join("")}function Gx(n,e){!n||!e||(de.inspectorPanel&&de.inspectorPanel.style.setProperty("--cat",n.categoryColor),de.inspKicker&&(de.inspKicker.textContent=`SELECTED OBJECT \xB7 ${n.categoryLabel}`),de.inspName&&(de.inspName.textContent=n.name),de.inspEn&&(de.inspEn.textContent=n.en),de.inspDesc&&(de.inspDesc.textContent=n.description),de.inspSource&&(de.inspSource.textContent=n.source),de.inspFactory&&(de.inspFactory.textContent=n.factory),de.inspId&&(de.inspId.textContent=n.id),de.inspSwatch&&(de.inspSwatch.style.background=n.categoryColor),de.inspSwatch&&(de.inspSwatch.style.boxShadow=`0 0 18px ${n.categoryColor}66`),de.statTris.textContent=Id(e.stats.triangles),de.statMeshes.textContent=Id(e.stats.meshes),de.statMats.textContent=`${e.stats.materials} / ${e.stats.textures}`,de.statExtra.textContent=`${e.stats.lights} / ${e.stats.sprites+e.stats.points}`,de.statSize.textContent=Ix(e.originalSize),de.statScale.textContent=`\xD7${e.scale>=10?e.scale.toFixed(1):e.scale.toFixed(2)}`,Bd(),xr())}function xr(){let n=ze.activeEntry;de.btnExtract&&(de.btnExtract.classList.toggle("is-open",ze.pulledOut),de.btnExtract.setAttribute("aria-pressed",String(ze.pulledOut)),de.btnExtract.disabled=!ze.ready||!n),de.extractLabel&&(de.extractLabel.textContent=ze.pulledOut?"\u653E\u56DE\u73BB\u7483\u76D2":"\u62CE\u51FA\u7269\u4EF6"),de.extractSub&&(de.extractSub.textContent=ze.pulledOut?"RETURN TO THE GLASS CASE":"TAKE OUT OF THE GLASS CASE"),de.btnAutoRotate&&de.btnAutoRotate.setAttribute("aria-pressed",String(ze.autoRotate)),de.btnWire&&de.btnWire.setAttribute("aria-pressed",String(ze.wireframe)),de.dockHint&&(de.dockHint.textContent=ze.pulledOut?"\u5DF2\u62CE\u51FA\u73BB\u7483\u76D2 \xB7 \u62D6\u62FD\u65CB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E":"\u62D6\u62FD\u65CB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E"),de.stageCaptionText&&n&&(de.stageCaptionText.textContent=ze.pulledOut?`CLEAN BACKDROP \xB7 ${n.en}`:"STUDIO VIEW \xB7 CLEAN BACKDROP"),de.inspNote&&(n&&ze.pulledOut?de.inspNote.textContent="\u7269\u4EF6\u5DF2\u7ECF\u79BB\u5F00\u73BB\u7483\u76D2\uFF0C\u80CC\u666F\u53EA\u5269\u5E72\u51C0\u7684\u6697\u573A\u4E0E\u5730\u9762\u5149\u3002\u6309 B \u6216\u70B9\u4E0A\u65B9\u6309\u94AE\u53EF\u653E\u56DE\u3002":de.inspNote.textContent="\u73BB\u7483\u65B9\u76D2\u53EA\u662F\u9648\u5217\u3002\u70B9\u4E0B\u65B9\u300C\u62CE\u51FA\u7269\u4EF6\u300D\uFF0C\u628A\u5B83\u5355\u72EC\u7559\u5728\u5E72\u51C0\u80CC\u666F\u91CC\u6162\u6162\u770B\u3002"),de.list&&n&&Bd()}function xf(n,e){n&&n.traverse(t=>{if(!t.isMesh)return;let i=Array.isArray(t.material)?t.material:[t.material];for(let s of i)!s||s.isShaderMaterial||!("wireframe"in s)||(e?(s.userData.__labWireOriginal===void 0&&(s.userData.__labWireOriginal=s.wireframe),s.wireframe=!0):s.userData.__labWireOriginal!==void 0&&(s.wireframe=s.userData.__labWireOriginal,delete s.userData.__labWireOriginal),s.needsUpdate=!0)})}function vf(n){ze.wireframe=!!n,ze.activeCache&&xf(ze.activeCache.root,ze.wireframe),xr()}function bf(n){ze.autoRotate=!!n,bn?.setAutoRotate(ze.autoRotate),xr()}function Ef(){!ze.ready||!ze.activeEntry||(ze.pulledOut=!ze.pulledOut,Px(Dd,ze.pulledOut),bn?.setCasePresent(!ze.pulledOut),xr())}async function Rs(n,e={}){let t=oo(n);if(!t)return;if(ze.loading){ze.pendingId=n;return}let i=!!e.initial,s=!!e.instant||i;ze.loading=!0,ze.pendingId=null,i||_f(!0,`\u6B63\u5728\u51C6\u5907 ${t.name}\u2026`);try{let o=await Bx(t);ze.activeCache&&ze.activeCache.root&&(ze.wireframe&&xf(ze.activeCache.root,!1),bn.archive.add(ze.activeCache.root)),ze.activeId=t.id,ze.activeEntry=t,ze.activeCache=o,bn.assetMount.add(o.root),ze.wireframe&&xf(o.root,!0),bn.configureForAsset(o.displaySize,{immediate:s,casePresent:!ze.pulledOut}),Od(),Gx(t,o),document.title=`${t.name} \xB7 \u7269\u4EF6\u7BA1\u7406\u53F0 \xB7 \u9713\u8679\u96E8\u591C`;try{history.replaceState(null,"",`#${t.id}`)}catch{}window.innerWidth<=1040&&_r(),i||_f(!1)}catch(o){if(console.error("[asset-lab] failed to build asset",n,o),Lx(`\u300C${t.name}\u300D\u6784\u5EFA\u5931\u8D25\uFF1A${o?.message??"\u672A\u77E5\u9519\u8BEF"}`),_f(!1),i)throw o}finally{if(ze.loading=!1,ze.pendingId){let o=ze.pendingId;ze.pendingId=null,o!==ze.activeId&&Rs(o)}}}function _r(){!de.libraryPanel||!de.inspectorPanel||(de.libraryPanel.classList.remove("is-open"),de.inspectorPanel.classList.remove("is-open"),de.scrim?.classList.remove("is-visible"),de.toggleLibrary?.classList.remove("is-active"),de.toggleInspector?.classList.remove("is-active"),de.toggleLibrary?.setAttribute("aria-expanded","false"),de.toggleInspector?.setAttribute("aria-expanded","false"),ze.drawer=null)}function zd(n){_r();let e=n==="library"?de.libraryPanel:de.inspectorPanel,t=n==="library"?de.toggleLibrary:de.toggleInspector;e&&(e.classList.add("is-open"),de.scrim?.classList.add("is-visible"),t?.classList.add("is-active"),t?.setAttribute("aria-expanded","true"),ze.drawer=n)}function Ld(n){ze.drawer===n?_r():zd(n)}function Vx(){de.list?.addEventListener("click",n=>{let e=n.target.closest(".asset-card");e&&Rs(e.dataset.id)}),de.search?.addEventListener("input",()=>{ze.query=de.search.value,il()}),de.list?.addEventListener("keydown",n=>{if(n.key!=="ArrowUp"&&n.key!=="ArrowDown")return;let e=[...de.list.querySelectorAll(".asset-card")];if(!e.length)return;let i=e.findIndex(s=>s.classList.contains("is-active"))+(n.key==="ArrowDown"?1:-1);i<0&&(i=e.length-1),i>=e.length&&(i=0),n.preventDefault(),n.stopPropagation(),Rs(e[i].dataset.id),e[i].focus({preventScroll:!0})}),de.btnExtract?.addEventListener("click",Ef),de.btnReset?.addEventListener("click",()=>bn?.resetView()),de.btnAutoRotate?.addEventListener("click",()=>bf(!ze.autoRotate)),de.btnWire?.addEventListener("click",()=>vf(!ze.wireframe)),de.toggleLibrary?.addEventListener("click",()=>Ld("library")),de.toggleInspector?.addEventListener("click",()=>Ld("inspector")),de.scrim?.addEventListener("click",_r),de.canvas?.addEventListener("pointerdown",()=>{bn?.isTweening()&&bn.cancelTween(),de.canvas.classList.add("is-dragging")},{capture:!0}),window.addEventListener("pointerup",()=>de.canvas?.classList.remove("is-dragging")),window.addEventListener("pointercancel",()=>de.canvas?.classList.remove("is-dragging")),window.addEventListener("resize",()=>{window.innerWidth>1040&&_r()}),window.addEventListener("hashchange",()=>{if(!Nd)return;let n=decodeURIComponent(window.location.hash.slice(1));n&&n!==ze.activeId&&oo(n)&&Rs(n)}),window.addEventListener("keydown",n=>{let e=n.target,t=e instanceof HTMLElement&&(e.tagName==="INPUT"||e.tagName==="TEXTAREA"||e.isContentEditable);if(n.key==="Escape"){_r(),t&&e===de.search&&(de.search.value="",ze.query="",il(),de.search.blur());return}if(t||n.ctrlKey||n.metaKey||n.altKey)return;let i=n.key.toLowerCase();if(i==="/"){n.preventDefault(),zd("library"),de.search?.focus();return}if(i==="b"){n.preventDefault(),Ef();return}if(i==="r"){n.preventDefault(),bn?.resetView();return}if(i==="w"){n.preventDefault(),vf(!ze.wireframe);return}if(n.key===" "){n.preventDefault(),bf(!ze.autoRotate);return}if(n.key==="ArrowUp"||n.key==="ArrowDown"){let s=Hd();if(!s.length)return;let o=Math.max(0,s.findIndex(c=>c.id===ze.activeId)),r=n.key==="ArrowDown"?1:-1,a=s[(o+r+s.length)%s.length];n.preventDefault(),Rs(a.id)}})}function kd(){if(requestAnimationFrame(kd),!bn)return;let n=Math.min(Ud.getDelta(),.05);el+=n;let e=ze.activeEntry,t=ze.activeCache;if(e&&t){if(e.runUpdaters!==!1)for(let i of t.ownUpdaters)i(n,el);e.animate&&e.animate(t.root,n,el)}gu(el),bn.update(n),bn.render(n)}async function Wx(){let n=decodeURIComponent(window.location.hash.slice(1)),e=oo(n)?n:Ax;if(!window.WebGL2RenderingContext)throw new Error("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301 WebGL 2\u3002");bn=Ad(de.canvas),bn.camera.layers.enable(1),Ud=new cr,zx(),il(),Vx(),xr(),yf(42,"BUILDING ASSET LIBRARY"),await nl(),yf(68,`LIFTING ${oo(e).en}`),await Rs(e,{initial:!0}),de.libraryCount&&(de.libraryCount.textContent=String(pi.length)),await nl(),Od(),yf(100,"STUDIO ONLINE"),await nl(),document.body.classList.remove("is-loading"),document.body.classList.add("is-ready"),ze.ready=!0,Nd=!0,xr(),requestAnimationFrame(kd)}Wx().catch(n=>{Dx(n)});window.__ASSET_LAB__={get state(){return ze},get studio(){return bn},cache:tl,assets:pi,selectAsset:Rs,togglePullOut:Ef,setWireframe:vf,setAutoRotate:bf}});Xx();})();
