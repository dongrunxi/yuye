(()=>{var bt=(i,e)=>()=>(i&&(e=i(i=0)),e);var Fp=(i,e)=>()=>(e||i((e={exports:{}}).exports,e),e.exports);function Li(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[t&63|128]+Dn[t>>8&255]+"-"+Dn[t>>16&255]+Dn[t>>24&255]+Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]).toLowerCase()}function rn(i,e,t){return Math.max(e,Math.min(t,i))}function Mh(i,e){return(i%e+e)%e}function vm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function xm(i,e,t){return i!==e?(t-i)/(e-i):0}function lo(i,e,t){return(1-t)*i+t*e}function bm(i,e,t,n){return lo(i,e,1-Math.exp(-t*n))}function Mm(i,e=1){return e-Math.abs(Mh(i,e*2)-e)}function Em(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Sm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Tm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function _m(i,e){return i+Math.random()*(e-i)}function wm(i){return i*(.5-Math.random())}function Rm(i){i!==void 0&&(yf=i);let e=yf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Am(i){return i*ao}function Cm(i){return i*Sr}function Pm(i){return(i&i-1)===0&&i!==0}function Im(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Dm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Lm(i,e,t,n,s){let o=Math.cos,r=Math.sin,a=o(t/2),c=r(t/2),l=o((e+n)/2),h=r((e+n)/2),f=o((e-n)/2),d=r((e-n)/2),u=o((n-e)/2),p=r((n-e)/2);switch(s){case"XYX":i.set(a*h,c*f,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*f,a*l);break;case"ZXZ":i.set(c*f,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*p,c*u,a*l);break;case"YXY":i.set(c*u,a*h,c*p,a*l);break;case"ZYZ":i.set(c*p,c*u,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function gi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Lt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function Od(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ka(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Nm(){let i=ka("canvas");return i.style.display="block",i}function Na(i){i in vf||(vf[i]=!0,console.warn(i))}function Um(i,e,t){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:n()}}setTimeout(o,t)})}function Om(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Hm(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}function vr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function nc(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function ic(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?b0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function rc(i,e,t,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){As.fromArray(i,o);let a=s.x*Math.abs(As.x)+s.y*Math.abs(As.y)+s.z*Math.abs(As.z),c=e.dot(As),l=t.dot(As),h=n.dot(As);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}function vc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function Jm(i,e,t,n,s,o,r,a){let c;if(e.side===Sn?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,e.side===vi,a),c===null)return null;da.copy(a),da.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(da);return l<t.near||l>t.far?null:{distance:l,point:da.clone(),object:i}}function ua(i,e,t,n,s,o,r,a,c,l){i.getVertexPosition(a,la),i.getVertexPosition(c,ca),i.getVertexPosition(l,ha);let h=Jm(i,e,t,n,la,ca,ha,Df);if(h){let f=new _;ls.getBarycoord(Df,la,ca,ha,f),s&&(h.uv=ls.getInterpolatedAttribute(s,a,c,l,f,new de)),o&&(h.uv1=ls.getInterpolatedAttribute(o,a,c,l,f,new de)),r&&(h.normal=ls.getInterpolatedAttribute(r,a,c,l,f,new _),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new _,materialIndex:0};ls.getNormal(la,ca,ha,d.normal),h.face=d,h.barycoord=f}return h}function Tr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function zn(i){let e={};for(let t=0;t<i.length;t++){let n=Tr(i[t]);for(let s in n)e[s]=n[s]}return e}function jm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function zd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Tt.workingColorSpace}function Bd(){let i=null,e=!1,t=null,n=null;function s(o,r){t(o,r),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){i=o}}}function ng(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,f=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((u,p)=>u.start-p.start);let d=0;for(let u=1;u<f.length;u++){let p=f[d],g=f[u];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++d,f[d]=g)}f.length=d+1;for(let u=0,p=f.length;u<p;u++){let g=f[u];i.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}function H2(i,e,t,n,s,o,r){let a=new Ue(0),c=o===!0?0:1,l,h,f=null,d=0,u=null;function p(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?t:e).get(v)),v}function g(x){let v=!1,M=p(x);M===null?y(a,c):M&&M.isColor&&(y(M,1),v=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,v){let M=p(v);M&&(M.isCubeTexture||M.mapping===gl)?(h===void 0&&(h=new X(new be(1,1,1),new ct({name:"BackgroundCubeMaterial",uniforms:Tr(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Is.copy(v.backgroundRotation),Is.x*=-1,Is.y*=-1,Is.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Is.y*=-1,Is.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(O2.makeRotationFromEuler(Is)),h.material.toneMapped=Tt.getTransfer(M.colorSpace)!==kt,(f!==M||d!==M.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,f=M,d=M.version,u=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new X(new rt(2,2),new ct({name:"BackgroundMaterial",uniforms:Tr(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Tt.getTransfer(M.colorSpace)!==kt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||d!==M.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,f=M,d=M.version,u=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function y(x,v){x.getRGB(ma,zd(i)),n.buffers.color.setClear(ma.r,ma.g,ma.b,v,r)}return{getClearColor:function(){return a},setClearColor:function(x,v=1){a.set(x),c=v,y(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,y(a,c)},render:g,addToRenderList:m}}function z2(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),o=s,r=!1;function a(b,E,H,U,z){let C=!1,N=f(U,H,E);o!==N&&(o=N,l(o.object)),C=u(b,U,H,z),C&&p(b,U,H,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(C||r)&&(r=!1,M(b,E,H,U),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function f(b,E,H){let U=H.wireframe===!0,z=n[b.id];z===void 0&&(z={},n[b.id]=z);let C=z[E.id];C===void 0&&(C={},z[E.id]=C);let N=C[U];return N===void 0&&(N=d(c()),C[U]=N),N}function d(b){let E=[],H=[],U=[];for(let z=0;z<t;z++)E[z]=0,H[z]=0,U[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:H,attributeDivisors:U,object:b,attributes:{},index:null}}function u(b,E,H,U){let z=o.attributes,C=E.attributes,N=0,O=H.getAttributes();for(let B in O)if(O[B].location>=0){let F=z[B],oe=C[B];if(oe===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(oe=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(oe=b.instanceColor)),F===void 0||F.attribute!==oe||oe&&F.data!==oe.data)return!0;N++}return o.attributesNum!==N||o.index!==U}function p(b,E,H,U){let z={},C=E.attributes,N=0,O=H.getAttributes();for(let B in O)if(O[B].location>=0){let F=C[B];F===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(F=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(F=b.instanceColor));let oe={};oe.attribute=F,F&&F.data&&(oe.data=F.data),z[B]=oe,N++}o.attributes=z,o.attributesNum=N,o.index=U}function g(){let b=o.newAttributes;for(let E=0,H=b.length;E<H;E++)b[E]=0}function m(b){y(b,0)}function y(b,E){let H=o.newAttributes,U=o.enabledAttributes,z=o.attributeDivisors;H[b]=1,U[b]===0&&(i.enableVertexAttribArray(b),U[b]=1),z[b]!==E&&(i.vertexAttribDivisor(b,E),z[b]=E)}function x(){let b=o.newAttributes,E=o.enabledAttributes;for(let H=0,U=E.length;H<U;H++)E[H]!==b[H]&&(i.disableVertexAttribArray(H),E[H]=0)}function v(b,E,H,U,z,C,N){N===!0?i.vertexAttribIPointer(b,E,H,z,C):i.vertexAttribPointer(b,E,H,U,z,C)}function M(b,E,H,U){g();let z=U.attributes,C=H.getAttributes(),N=E.defaultAttributeValues;for(let O in C){let B=C[O];if(B.location>=0){let q=z[O];if(q===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(q=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(q=b.instanceColor)),q!==void 0){let F=q.normalized,oe=q.itemSize,k=e.get(q);if(k===void 0)continue;let ae=k.buffer,W=k.type,j=k.bytesPerElement,me=W===i.INT||W===i.UNSIGNED_INT||q.gpuType===uh;if(q.isInterleavedBufferAttribute){let Q=q.data,Ae=Q.stride,re=q.offset;if(Q.isInstancedInterleavedBuffer){for(let ye=0;ye<B.locationSize;ye++)y(B.location+ye,Q.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ye=0;ye<B.locationSize;ye++)m(B.location+ye);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let ye=0;ye<B.locationSize;ye++)v(B.location+ye,oe/B.locationSize,W,F,Ae*j,(re+oe/B.locationSize*ye)*j,me)}else{if(q.isInstancedBufferAttribute){for(let Q=0;Q<B.locationSize;Q++)y(B.location+Q,q.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Q=0;Q<B.locationSize;Q++)m(B.location+Q);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let Q=0;Q<B.locationSize;Q++)v(B.location+Q,oe/B.locationSize,W,F,oe*j,oe/B.locationSize*Q*j,me)}}else if(N!==void 0){let F=N[O];if(F!==void 0)switch(F.length){case 2:i.vertexAttrib2fv(B.location,F);break;case 3:i.vertexAttrib3fv(B.location,F);break;case 4:i.vertexAttrib4fv(B.location,F);break;default:i.vertexAttrib1fv(B.location,F)}}}}x()}function P(){w();for(let b in n){let E=n[b];for(let H in E){let U=E[H];for(let z in U)h(U[z].object),delete U[z];delete E[H]}delete n[b]}}function T(b){if(n[b.id]===void 0)return;let E=n[b.id];for(let H in E){let U=E[H];for(let z in U)h(U[z].object),delete U[z];delete E[H]}delete n[b.id]}function R(b){for(let E in n){let H=n[E];if(H[b.id]===void 0)continue;let U=H[b.id];for(let z in U)h(U[z].object),delete U[z];delete H[b.id]}}function w(){I(),r=!0,o!==s&&(o=s,l(o.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:I,dispose:P,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:g,enableAttribute:m,disableUnusedAttributes:x}}function B2(i,e,t){let n;function s(l){n=l}function o(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function r(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),t.update(h,n,f))}function a(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let u=0;for(let p=0;p<f;p++)u+=h[p];t.update(u,n,1)}function c(l,h,f,d){if(f===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let p=0;p<l.length;p++)r(l[p],h[p],d[p]);else{u.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,f);let p=0;for(let g=0;g<f;g++)p+=h[g];for(let g=0;g<d.length;g++)t.update(p,n,d[g])}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function k2(i,e,t,n){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(R){return!(R!==Bn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let w=R===tn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==xi&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==yi&&!w)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(d===!0){let R=e.get("EXT_clip_control");R.clipControlEXT(R.LOWER_LEFT_EXT,R.ZERO_TO_ONE_EXT)}let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=p>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:y,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:M,vertexTextures:P,maxSamples:T}}function F2(i){let e=this,t=null,n=0,s=!1,o=!1,r=new Jn,a=new ut,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,u){let p=f.clippingPlanes,g=f.clipIntersection,m=f.clipShadows,y=i.get(f);if(!s||p===null||p.length===0||o&&!m)o?h(null):l();else{let x=o?0:n,v=x*4,M=y.clippingState||null;c.value=M,M=h(p,d,v,u);for(let P=0;P!==v;++P)M[P]=t[P];y.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,d,u,p){let g=f!==null?f.length:0,m=null;if(g!==0){if(m=c.value,p!==!0||m===null){let y=u+g*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<y)&&(m=new Float32Array(y));for(let v=0,M=u;v!==g;++v,M+=4)r.copy(f[v]).applyMatrix4(x,a),r.normal.toArray(m,M),m[M+3]=r.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function G2(i){let e=new WeakMap;function t(r,a){return a===uo?r.mapping=Mr:a===Wc&&(r.mapping=Er),r}function n(r){if(r&&r.isTexture){let a=r.mapping;if(a===uo||a===Wc)if(e.has(r)){let c=e.get(r).texture;return t(c,r.mapping)}else{let c=r.image;if(c&&c.height>0){let l=new T0(c.height);return l.fromEquirectangularTexture(i,r),e.set(r,l),r.addEventListener("dispose",s),t(l.texture,r.mapping)}else return null}}return r}function s(r){let a=r.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function o(){e=new WeakMap}return{get:n,dispose:o}}function V2(i){let e=[],t=[],n=[],s=i,o=i-mr+1+Uf.length;for(let r=0;r<o;r++){let a=Math.pow(2,s);t.push(a);let c=1/a;r>i-mr?c=Uf[r-i+mr-1]:r===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,p=6,g=3,m=2,y=1,x=new Float32Array(g*p*u),v=new Float32Array(m*p*u),M=new Float32Array(y*p*u);for(let T=0;T<u;T++){let R=T%3*2/3-1,w=T>2?0:-1,I=[R,w,0,R+2/3,w,0,R+2/3,w+1,0,R,w,0,R+2/3,w+1,0,R,w+1,0];x.set(I,g*p*T),v.set(d,m*p*T);let b=[T,T,T,T,T,T];M.set(b,y*p*T)}let P=new It;P.setAttribute("position",new qt(x,g)),P.setAttribute("uv",new qt(v,m)),P.setAttribute("faceIndex",new qt(M,y)),e.push(P),s>mr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function zf(i,e,t){let n=new Xt(i,e,t);return n.texture.mapping=gl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ga(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function W2(i,e,t){let n=new Float32Array(Ns),s=new _(0,1,0);return new ct({name:"SphericalGaussianBlur",defines:{n:Ns,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Eh(),fragmentShader:`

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
		`,blending:dn,depthTest:!1,depthWrite:!1})}function Bf(){return new ct({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Eh(),fragmentShader:`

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
		`,blending:dn,depthTest:!1,depthWrite:!1})}function kf(){return new ct({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Eh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:dn,depthTest:!1,depthWrite:!1})}function Eh(){return`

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
	`}function X2(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===uo||c===Wc,h=c===Mr||c===Er;if(l||h){let f=e.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new wr(i)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let u=a.image;return l&&u&&u.height>0||h&&u&&s(u)?(t===null&&(t=new wr(i)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",o),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function o(a){let c=a.target;c.removeEventListener("dispose",o);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function Y2(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Na("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function q2(i,e,t,n){let s={},o=new WeakMap;function r(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let p in d.attributes)e.remove(d.attributes[p]);for(let p in d.morphAttributes){let g=d.morphAttributes[p];for(let m=0,y=g.length;m<y;m++)e.remove(g[m])}d.removeEventListener("dispose",r),delete s[d.id];let u=o.get(d);u&&(e.remove(u),o.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,t.memory.geometries++),d}function c(f){let d=f.attributes;for(let p in d)e.update(d[p],i.ARRAY_BUFFER);let u=f.morphAttributes;for(let p in u){let g=u[p];for(let m=0,y=g.length;m<y;m++)e.update(g[m],i.ARRAY_BUFFER)}}function l(f){let d=[],u=f.index,p=f.attributes.position,g=0;if(u!==null){let x=u.array;g=u.version;for(let v=0,M=x.length;v<M;v+=3){let P=x[v+0],T=x[v+1],R=x[v+2];d.push(P,T,T,R,R,P)}}else if(p!==void 0){let x=p.array;g=p.version;for(let v=0,M=x.length/3-1;v<M;v+=3){let P=v+0,T=v+1,R=v+2;d.push(P,T,T,R,R,P)}}else return;let m=new(Od(d)?Wa:Va)(d,1);m.version=g;let y=o.get(f);y&&e.remove(y),o.set(f,m)}function h(f){let d=o.get(f);if(d){let u=f.index;u!==null&&d.version<u.version&&l(f)}else l(f);return o.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function Z2(i,e,t){let n;function s(d){n=d}let o,r;function a(d){o=d.type,r=d.bytesPerElement}function c(d,u){i.drawElements(n,u,o,d*r),t.update(u,n,1)}function l(d,u,p){p!==0&&(i.drawElementsInstanced(n,u,o,d*r,p),t.update(u,n,p))}function h(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,o,d,0,p);let m=0;for(let y=0;y<p;y++)m+=u[y];t.update(m,n,1)}function f(d,u,p,g){if(p===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let y=0;y<d.length;y++)l(d[y]/r,u[y],g[y]);else{m.multiDrawElementsInstancedWEBGL(n,u,0,o,d,0,g,0,p);let y=0;for(let x=0;x<p;x++)y+=u[x];for(let x=0;x<g.length;x++)t.update(y,n,g[x])}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function K2(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=a*(o/3);break;case i.LINES:t.lines+=a*(o/2);break;case i.LINE_STRIP:t.lines+=a*(o-1);break;case i.LINE_LOOP:t.lines+=a*o;break;case i.POINTS:t.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function J2(i,e,t){let n=new WeakMap,s=new At;function o(r,a,c){let l=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==f){let I=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],v=0;u===!0&&(v=1),p===!0&&(v=2),g===!0&&(v=3);let M=a.attributes.position.count*v,P=1;M>e.maxTextureSize&&(P=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let T=new Float32Array(M*P*4*f),R=new Ga(T,M,P,f);R.type=yi,R.needsUpdate=!0;let w=v*4;for(let b=0;b<f;b++){let E=m[b],H=y[b],U=x[b],z=M*P*4*b;for(let C=0;C<E.count;C++){let N=C*w;u===!0&&(s.fromBufferAttribute(E,C),T[z+N+0]=s.x,T[z+N+1]=s.y,T[z+N+2]=s.z,T[z+N+3]=0),p===!0&&(s.fromBufferAttribute(H,C),T[z+N+4]=s.x,T[z+N+5]=s.y,T[z+N+6]=s.z,T[z+N+7]=0),g===!0&&(s.fromBufferAttribute(U,C),T[z+N+8]=s.x,T[z+N+9]=s.y,T[z+N+10]=s.z,T[z+N+11]=U.itemSize===4?s.w:1)}}d={count:f,texture:R,size:new de(M,P)},n.set(a,d),a.addEventListener("dispose",I)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let u=0;for(let g=0;g<l.length;g++)u+=l[g];let p=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:o}}function j2(i,e,t,n){let s=new WeakMap;function o(c){let l=n.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==l&&(e.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return f}function r(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:o,dispose:r}}function Nr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,o=Gf[s];if(o===void 0&&(o=new Float32Array(s),Gf[s]=o),e!==0){n.toArray(o,0);for(let r=1,a=0;r!==e;++r)a+=t,i[r].toArray(o,a)}return o}function pn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function mn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function vl(i,e){let t=Vf[e];t===void 0&&(t=new Int32Array(e),Vf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Q2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function $2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2fv(this.addr,e),mn(t,e)}}function ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;i.uniform3fv(this.addr,e),mn(t,e)}}function ty(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4fv(this.addr,e),mn(t,e)}}function ny(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;Yf.set(n),i.uniformMatrix2fv(this.addr,!1,Yf),mn(t,n)}}function iy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;Xf.set(n),i.uniformMatrix3fv(this.addr,!1,Xf),mn(t,n)}}function sy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;Wf.set(n),i.uniformMatrix4fv(this.addr,!1,Wf),mn(t,n)}}function ry(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function oy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2iv(this.addr,e),mn(t,e)}}function ay(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;i.uniform3iv(this.addr,e),mn(t,e)}}function ly(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4iv(this.addr,e),mn(t,e)}}function cy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function hy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2uiv(this.addr,e),mn(t,e)}}function fy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;i.uniform3uiv(this.addr,e),mn(t,e)}}function dy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4uiv(this.addr,e),mn(t,e)}}function uy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(Ff.compareFunction=Ud,o=Ff):o=kd,t.setTexture2D(e||o,s)}function py(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Gd,s)}function my(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Vd,s)}function gy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Fd,s)}function yy(i){switch(i){case 5126:return Q2;case 35664:return $2;case 35665:return ey;case 35666:return ty;case 35674:return ny;case 35675:return iy;case 35676:return sy;case 5124:case 35670:return ry;case 35667:case 35671:return oy;case 35668:case 35672:return ay;case 35669:case 35673:return ly;case 5125:return cy;case 36294:return hy;case 36295:return fy;case 36296:return dy;case 35678:case 36198:case 36298:case 36306:case 35682:return uy;case 35679:case 36299:case 36307:return py;case 35680:case 36300:case 36308:case 36293:return my;case 36289:case 36303:case 36311:case 36292:return gy}}function vy(i,e){i.uniform1fv(this.addr,e)}function xy(i,e){let t=Nr(e,this.size,2);i.uniform2fv(this.addr,t)}function by(i,e){let t=Nr(e,this.size,3);i.uniform3fv(this.addr,t)}function My(i,e){let t=Nr(e,this.size,4);i.uniform4fv(this.addr,t)}function Ey(i,e){let t=Nr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Sy(i,e){let t=Nr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ty(i,e){let t=Nr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function _y(i,e){i.uniform1iv(this.addr,e)}function wy(i,e){i.uniform2iv(this.addr,e)}function Ry(i,e){i.uniform3iv(this.addr,e)}function Ay(i,e){i.uniform4iv(this.addr,e)}function Cy(i,e){i.uniform1uiv(this.addr,e)}function Py(i,e){i.uniform2uiv(this.addr,e)}function Iy(i,e){i.uniform3uiv(this.addr,e)}function Dy(i,e){i.uniform4uiv(this.addr,e)}function Ly(i,e,t){let n=this.cache,s=e.length,o=vl(t,s);pn(n,o)||(i.uniform1iv(this.addr,o),mn(n,o));for(let r=0;r!==s;++r)t.setTexture2D(e[r]||kd,o[r])}function Ny(i,e,t){let n=this.cache,s=e.length,o=vl(t,s);pn(n,o)||(i.uniform1iv(this.addr,o),mn(n,o));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||Gd,o[r])}function Uy(i,e,t){let n=this.cache,s=e.length,o=vl(t,s);pn(n,o)||(i.uniform1iv(this.addr,o),mn(n,o));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||Vd,o[r])}function Oy(i,e,t){let n=this.cache,s=e.length,o=vl(t,s);pn(n,o)||(i.uniform1iv(this.addr,o),mn(n,o));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||Fd,o[r])}function Hy(i){switch(i){case 5126:return vy;case 35664:return xy;case 35665:return by;case 35666:return My;case 35674:return Ey;case 35675:return Sy;case 35676:return Ty;case 5124:case 35670:return _y;case 35667:case 35671:return wy;case 35668:case 35672:return Ry;case 35669:case 35673:return Ay;case 5125:return Cy;case 36294:return Py;case 36295:return Iy;case 36296:return Dy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ly;case 35679:case 36299:case 36307:return Ny;case 35680:case 36300:case 36308:case 36293:return Uy;case 36289:case 36303:case 36311:case 36292:return Oy}}function qf(i,e){i.seq.push(e),i.map[e.id]=e}function zy(i,e,t){let n=i.name,s=n.length;for(Rc.lastIndex=0;;){let o=Rc.exec(n),r=Rc.lastIndex,a=o[1],c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){qf(t,l===void 0?new _0(a,i,e):new w0(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new R0(a),qf(t,f)),t=f}}}function Zf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function Fy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let r=s;r<o;r++){let a=r+1;n.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return n.join(`
`)}function Gy(i){let e=Tt.getPrimaries(Tt.workingColorSpace),t=Tt.getPrimaries(i),n;switch(e===t?n="":e===za&&t===Ha?n="LinearDisplayP3ToLinearSRGB":e===Ha&&t===za&&(n="LinearSRGBToLinearDisplayP3"),i){case ys:case yl:return[n,"LinearTransferOETF"];case Nn:case bh:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Kf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let r=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Fy(i.getShaderSource(e),r)}else return s}function Vy(i,e){let t=Gy(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Wy(i,e){let t;switch(e){case lh:t="Linear";break;case ch:t="Reinhard";break;case hh:t="Cineon";break;case Ao:t="ACESFilmic";break;case fh:t="AgX";break;case dh:t="Neutral";break;case om:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Xy(){Tt.getLuminanceCoefficients(ya);let i=ya.x.toFixed(4),e=ya.y.toFixed(4),t=ya.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oo).join(`
`)}function qy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Zy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let o=i.getActiveAttrib(e,s),r=o.name,a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),t[r]={type:o.type,location:i.getAttribLocation(e,r),locationSize:a}}return t}function oo(i){return i!==""}function Jf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function jf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function A0(i){return i.replace(Ky,jy)}function jy(i,e){let t=dt[e];if(t===void 0){let n=Jy.get(e);if(n!==void 0)t=dt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return A0(t)}function Qf(i){return i.replace(Qy,$y)}function $y(i,e,t,n){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function $f(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function ev(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ed?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===oh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Xi&&(e="SHADOWMAP_TYPE_VSM"),e}function tv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Mr:case Er:e="ENVMAP_TYPE_CUBE";break;case gl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function nv(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Er:e="ENVMAP_MODE_REFRACTION";break}return e}function iv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Sd:e="ENVMAP_BLENDING_MULTIPLY";break;case sm:e="ENVMAP_BLENDING_MIX";break;case rm:e="ENVMAP_BLENDING_ADD";break}return e}function sv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function rv(i,e,t,n){let s=i.getContext(),o=t.defines,r=t.vertexShader,a=t.fragmentShader,c=ev(t),l=tv(t),h=nv(t),f=iv(t),d=sv(t),u=Yy(t),p=qy(o),g=s.createProgram(),m,y,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(oo).join(`
`),m.length>0&&(m+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(oo).join(`
`),y.length>0&&(y+=`
`)):(m=[$f(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oo).join(`
`),y=[$f(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==cs?"#define TONE_MAPPING":"",t.toneMapping!==cs?dt.tonemapping_pars_fragment:"",t.toneMapping!==cs?Wy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,Vy("linearToOutputTexel",t.outputColorSpace),Xy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oo).join(`
`)),r=A0(r),r=Jf(r,t),r=jf(r,t),a=A0(a),a=Jf(a,t),a=jf(a,t),r=Qf(r),a=Qf(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,y=["#define varying in",t.glslVersion===gf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let v=x+m+r,M=x+y+a,P=Zf(s,s.VERTEX_SHADER,v),T=Zf(s,s.FRAGMENT_SHADER,M);s.attachShader(g,P),s.attachShader(g,T),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function R(E){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(g).trim(),U=s.getShaderInfoLog(P).trim(),z=s.getShaderInfoLog(T).trim(),C=!0,N=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(C=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,P,T);else{let O=Kf(s,P,"vertex"),B=Kf(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+H+`
`+O+`
`+B)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(U===""||z==="")&&(N=!1);N&&(E.diagnostics={runnable:C,programLog:H,vertexShader:{log:U,prefix:m},fragmentShader:{log:z,prefix:y}})}s.deleteShader(P),s.deleteShader(T),w=new xr(s,g),I=Zy(s,g)}let w;this.getUniforms=function(){return w===void 0&&R(this),w};let I;this.getAttributes=function(){return I===void 0&&R(this),I};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(g,By)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ky++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=P,this.fragmentShader=T,this}function av(i,e,t,n,s,o,r){let a=new mo,c=new C0,l=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.reverseDepthBuffer,u=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(b){return l.add(b),b===0?"uv":`uv${b}`}function y(b,E,H,U,z){let C=U.fog,N=z.geometry,O=b.isMeshStandardMaterial?U.environment:null,B=(b.isMeshStandardMaterial?t:e).get(b.envMap||O),q=B&&B.mapping===gl?B.image.height:null,F=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let oe=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,k=oe!==void 0?oe.length:0,ae=0;N.morphAttributes.position!==void 0&&(ae=1),N.morphAttributes.normal!==void 0&&(ae=2),N.morphAttributes.color!==void 0&&(ae=3);let W,j,me,Q;if(F){let In=Di[F];W=In.vertexShader,j=In.fragmentShader}else W=b.vertexShader,j=b.fragmentShader,c.update(b),me=c.getVertexShaderID(b),Q=c.getFragmentShaderID(b);let Ae=i.getRenderTarget(),re=z.isInstancedMesh===!0,ye=z.isBatchedMesh===!0,Se=!!b.map,K=!!b.matcap,S=!!B,$=!!b.aoMap,le=!!b.lightMap,te=!!b.bumpMap,ee=!!b.normalMap,Ie=!!b.displacementMap,_e=!!b.emissiveMap,L=!!b.metalnessMap,A=!!b.roughnessMap,Z=b.anisotropy>0,ce=b.clearcoat>0,ve=b.dispersion>0,he=b.iridescence>0,we=b.sheen>0,Te=b.transmission>0,G=Z&&!!b.anisotropyMap,ue=ce&&!!b.clearcoatMap,ne=ce&&!!b.clearcoatNormalMap,Re=ce&&!!b.clearcoatRoughnessMap,Ye=he&&!!b.iridescenceMap,He=he&&!!b.iridescenceThicknessMap,Ce=we&&!!b.sheenColorMap,st=we&&!!b.sheenRoughnessMap,ot=!!b.specularMap,vt=!!b.specularColorMap,V=!!b.specularIntensityMap,Oe=Te&&!!b.transmissionMap,fe=Te&&!!b.thicknessMap,xe=!!b.gradientMap,Be=!!b.alphaMap,We=b.alphaTest>0,yt=!!b.alphaHash,jt=!!b.extensions,hn=cs;b.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(hn=i.toneMapping);let pt={shaderID:F,shaderType:b.type,shaderName:b.name,vertexShader:W,fragmentShader:j,defines:b.defines,customVertexShaderID:me,customFragmentShaderID:Q,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:ye,batchingColor:ye&&z._colorsTexture!==null,instancing:re,instancingColor:re&&z.instanceColor!==null,instancingMorph:re&&z.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Ae===null?i.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:ys,alphaToCoverage:!!b.alphaToCoverage,map:Se,matcap:K,envMap:S,envMapMode:S&&B.mapping,envMapCubeUVHeight:q,aoMap:$,lightMap:le,bumpMap:te,normalMap:ee,displacementMap:u&&Ie,emissiveMap:_e,normalMapObjectSpace:ee&&b.normalMapType===hm,normalMapTangentSpace:ee&&b.normalMapType===xh,metalnessMap:L,roughnessMap:A,anisotropy:Z,anisotropyMap:G,clearcoat:ce,clearcoatMap:ue,clearcoatNormalMap:ne,clearcoatRoughnessMap:Re,dispersion:ve,iridescence:he,iridescenceMap:Ye,iridescenceThicknessMap:He,sheen:we,sheenColorMap:Ce,sheenRoughnessMap:st,specularMap:ot,specularColorMap:vt,specularIntensityMap:V,transmission:Te,transmissionMap:Oe,thicknessMap:fe,gradientMap:xe,opaque:b.transparent===!1&&b.blending===Un&&b.alphaToCoverage===!1,alphaMap:Be,alphaTest:We,alphaHash:yt,combine:b.combine,mapUv:Se&&m(b.map.channel),aoMapUv:$&&m(b.aoMap.channel),lightMapUv:le&&m(b.lightMap.channel),bumpMapUv:te&&m(b.bumpMap.channel),normalMapUv:ee&&m(b.normalMap.channel),displacementMapUv:Ie&&m(b.displacementMap.channel),emissiveMapUv:_e&&m(b.emissiveMap.channel),metalnessMapUv:L&&m(b.metalnessMap.channel),roughnessMapUv:A&&m(b.roughnessMap.channel),anisotropyMapUv:G&&m(b.anisotropyMap.channel),clearcoatMapUv:ue&&m(b.clearcoatMap.channel),clearcoatNormalMapUv:ne&&m(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&m(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ye&&m(b.iridescenceMap.channel),iridescenceThicknessMapUv:He&&m(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&m(b.sheenColorMap.channel),sheenRoughnessMapUv:st&&m(b.sheenRoughnessMap.channel),specularMapUv:ot&&m(b.specularMap.channel),specularColorMapUv:vt&&m(b.specularColorMap.channel),specularIntensityMapUv:V&&m(b.specularIntensityMap.channel),transmissionMapUv:Oe&&m(b.transmissionMap.channel),thicknessMapUv:fe&&m(b.thicknessMap.channel),alphaMapUv:Be&&m(b.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ee||Z),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!N.attributes.uv&&(Se||Be),fog:!!C,useFog:b.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:d,skinning:z.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:ae,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&H.length>0,shadowMapType:i.shadowMap.type,toneMapping:hn,decodeVideoTexture:Se&&b.map.isVideoTexture===!0&&Tt.getTransfer(b.map.colorSpace)===kt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===_t,flipSided:b.side===Sn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:jt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&b.extensions.multiDraw===!0||ye)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return pt.vertexUv1s=l.has(1),pt.vertexUv2s=l.has(2),pt.vertexUv3s=l.has(3),l.clear(),pt}function x(b){let E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(let H in b.defines)E.push(H),E.push(b.defines[H]);return b.isRawShaderMaterial===!1&&(v(E,b),M(E,b),E.push(i.outputColorSpace)),E.push(b.customProgramCacheKey),E.join()}function v(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapCubeUVHeight),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.morphAttributeCount),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbes),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function M(b,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reverseDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.alphaToCoverage&&a.enable(20),b.push(a.mask)}function P(b){let E=g[b.type],H;if(E){let U=Di[E];H=ln.clone(U.uniforms)}else H=b.uniforms;return H}function T(b,E){let H;for(let U=0,z=h.length;U<z;U++){let C=h[U];if(C.cacheKey===E){H=C,++H.usedTimes;break}}return H===void 0&&(H=new rv(i,E,b,o),h.push(H)),H}function R(b){if(--b.usedTimes===0){let E=h.indexOf(b);h[E]=h[h.length-1],h.pop(),b.destroy()}}function w(b){c.remove(b)}function I(){c.dispose()}return{getParameters:y,getProgramCacheKey:x,getUniforms:P,acquireProgram:T,releaseProgram:R,releaseShaderCache:w,programs:h,dispose:I}}function lv(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:o}}function cv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ed(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function td(){let i=[],e=0,t=[],n=[],s=[];function o(){e=0,t.length=0,n.length=0,s.length=0}function r(f,d,u,p,g,m){let y=i[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:u,groupOrder:p,renderOrder:f.renderOrder,z:g,group:m},i[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=u,y.groupOrder=p,y.renderOrder=f.renderOrder,y.z=g,y.group=m),e++,y}function a(f,d,u,p,g,m){let y=r(f,d,u,p,g,m);u.transmission>0?n.push(y):u.transparent===!0?s.push(y):t.push(y)}function c(f,d,u,p,g,m){let y=r(f,d,u,p,g,m);u.transmission>0?n.unshift(y):u.transparent===!0?s.unshift(y):t.unshift(y)}function l(f,d){t.length>1&&t.sort(f||cv),n.length>1&&n.sort(d||ed),s.length>1&&s.sort(d||ed)}function h(){for(let f=e,d=i.length;f<d;f++){let u=i[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:h,sort:l}}function hv(){let i=new WeakMap;function e(n,s){let o=i.get(n),r;return o===void 0?(r=new td,i.set(n,[r])):s>=o.length?(r=new td,o.push(r)):r=o[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function fv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new _,color:new Ue};break;case"SpotLight":t={position:new _,direction:new _,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new _,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new _,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new _,halfWidth:new _,halfHeight:new _};break}return i[e.id]=t,t}}}function dv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function pv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function mv(i){let e=new fv,t=dv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new _);let s=new _,o=new nt,r=new nt;function a(l){let h=0,f=0,d=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let u=0,p=0,g=0,m=0,y=0,x=0,v=0,M=0,P=0,T=0,R=0;l.sort(pv);for(let I=0,b=l.length;I<b;I++){let E=l[I],H=E.color,U=E.intensity,z=E.distance,C=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=H.r*U,f+=H.g*U,d+=H.b*U;else if(E.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(E.sh.coefficients[N],U);R++}else if(E.isDirectionalLight){let N=e.get(E);if(N.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let O=E.shadow,B=t.get(E);B.shadowIntensity=O.intensity,B.shadowBias=O.bias,B.shadowNormalBias=O.normalBias,B.shadowRadius=O.radius,B.shadowMapSize=O.mapSize,n.directionalShadow[u]=B,n.directionalShadowMap[u]=C,n.directionalShadowMatrix[u]=E.shadow.matrix,x++}n.directional[u]=N,u++}else if(E.isSpotLight){let N=e.get(E);N.position.setFromMatrixPosition(E.matrixWorld),N.color.copy(H).multiplyScalar(U),N.distance=z,N.coneCos=Math.cos(E.angle),N.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),N.decay=E.decay,n.spot[g]=N;let O=E.shadow;if(E.map&&(n.spotLightMap[P]=E.map,P++,O.updateMatrices(E),E.castShadow&&T++),n.spotLightMatrix[g]=O.matrix,E.castShadow){let B=t.get(E);B.shadowIntensity=O.intensity,B.shadowBias=O.bias,B.shadowNormalBias=O.normalBias,B.shadowRadius=O.radius,B.shadowMapSize=O.mapSize,n.spotShadow[g]=B,n.spotShadowMap[g]=C,M++}g++}else if(E.isRectAreaLight){let N=e.get(E);N.color.copy(H).multiplyScalar(U),N.halfWidth.set(E.width*.5,0,0),N.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=N,m++}else if(E.isPointLight){let N=e.get(E);if(N.color.copy(E.color).multiplyScalar(E.intensity),N.distance=E.distance,N.decay=E.decay,E.castShadow){let O=E.shadow,B=t.get(E);B.shadowIntensity=O.intensity,B.shadowBias=O.bias,B.shadowNormalBias=O.normalBias,B.shadowRadius=O.radius,B.shadowMapSize=O.mapSize,B.shadowCameraNear=O.camera.near,B.shadowCameraFar=O.camera.far,n.pointShadow[p]=B,n.pointShadowMap[p]=C,n.pointShadowMatrix[p]=E.shadow.matrix,v++}n.point[p]=N,p++}else if(E.isHemisphereLight){let N=e.get(E);N.skyColor.copy(E.color).multiplyScalar(U),N.groundColor.copy(E.groundColor).multiplyScalar(U),n.hemi[y]=N,y++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Fe.LTC_FLOAT_1,n.rectAreaLTC2=Fe.LTC_FLOAT_2):(n.rectAreaLTC1=Fe.LTC_HALF_1,n.rectAreaLTC2=Fe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let w=n.hash;(w.directionalLength!==u||w.pointLength!==p||w.spotLength!==g||w.rectAreaLength!==m||w.hemiLength!==y||w.numDirectionalShadows!==x||w.numPointShadows!==v||w.numSpotShadows!==M||w.numSpotMaps!==P||w.numLightProbes!==R)&&(n.directional.length=u,n.spot.length=g,n.rectArea.length=m,n.point.length=p,n.hemi.length=y,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=M+P-T,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,w.directionalLength=u,w.pointLength=p,w.spotLength=g,w.rectAreaLength=m,w.hemiLength=y,w.numDirectionalShadows=x,w.numPointShadows=v,w.numSpotShadows=M,w.numSpotMaps=P,w.numLightProbes=R,n.version=uv++)}function c(l,h){let f=0,d=0,u=0,p=0,g=0,m=h.matrixWorldInverse;for(let y=0,x=l.length;y<x;y++){let v=l[y];if(v.isDirectionalLight){let M=n.directional[f];M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(v.isSpotLight){let M=n.spot[u];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(v.isRectAreaLight){let M=n.rectArea[p];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),r.identity(),o.copy(v.matrixWorld),o.premultiply(m),r.extractRotation(o),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(r),M.halfHeight.applyMatrix4(r),p++}else if(v.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let M=n.hemi[g];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:n}}function nd(i){let e=new mv(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function o(h){t.push(h)}function r(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function gv(i){let e=new WeakMap;function t(s,o=0){let r=e.get(s),a;return r===void 0?(a=new nd(i),e.set(s,[a])):o>=r.length?(a=new nd(i),r.push(a)):a=r[o],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function xv(i,e,t){let n=new go,s=new de,o=new de,r=new At,a=new I0({depthPacking:cm}),c=new D0,l={},h=t.maxTextureSize,f={[vi]:Sn,[Sn]:vi,[_t]:_t},d=new ct({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:yv,fragmentShader:vv}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let p=new It;p.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new X(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ed;let y=this.type;this.render=function(T,R,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let I=i.getRenderTarget(),b=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),H=i.state;H.setBlending(dn),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let U=y!==Xi&&this.type===Xi,z=y===Xi&&this.type!==Xi;for(let C=0,N=T.length;C<N;C++){let O=T[C],B=O.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let q=B.getFrameExtents();if(s.multiply(q),o.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/q.x),s.x=o.x*q.x,B.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/q.y),s.y=o.y*q.y,B.mapSize.y=o.y)),B.map===null||U===!0||z===!0){let oe=this.type!==Xi?{minFilter:on,magFilter:on}:{};B.map!==null&&B.map.dispose(),B.map=new Xt(s.x,s.y,oe),B.map.texture.name=O.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let F=B.getViewportCount();for(let oe=0;oe<F;oe++){let k=B.getViewport(oe);r.set(o.x*k.x,o.y*k.y,o.x*k.z,o.y*k.w),H.viewport(r),B.updateMatrices(O,oe),n=B.getFrustum(),M(R,w,B.camera,O,this.type)}B.isPointLightShadow!==!0&&this.type===Xi&&x(B,w),B.needsUpdate=!1}y=this.type,m.needsUpdate=!1,i.setRenderTarget(I,b,E)};function x(T,R){let w=e.update(g);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Xt(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(R,null,w,d,g,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(R,null,w,u,g,null)}function v(T,R,w,I){let b=null,E=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(E!==void 0)b=E;else if(b=w.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let H=b.uuid,U=R.uuid,z=l[H];z===void 0&&(z={},l[H]=z);let C=z[U];C===void 0&&(C=b.clone(),z[U]=C,R.addEventListener("dispose",P)),b=C}if(b.visible=R.visible,b.wireframe=R.wireframe,I===Xi?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:f[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,w.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let H=i.properties.get(b);H.light=w}return b}function M(T,R,w,I,b){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===Xi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let U=e.update(T),z=T.material;if(Array.isArray(z)){let C=U.groups;for(let N=0,O=C.length;N<O;N++){let B=C[N],q=z[B.materialIndex];if(q&&q.visible){let F=v(T,q,I,b);T.onBeforeShadow(i,T,R,w,U,F,B),i.renderBufferDirect(w,null,U,F,T,B),T.onAfterShadow(i,T,R,w,U,F,B)}}}else if(z.visible){let C=v(T,z,I,b);T.onBeforeShadow(i,T,R,w,U,C,null),i.renderBufferDirect(w,null,U,C,T,null),T.onAfterShadow(i,T,R,w,U,C,null)}}let H=T.children;for(let U=0,z=H.length;U<z;U++)M(H[U],R,w,I,b)}function P(T){T.target.removeEventListener("dispose",P);for(let w in l){let I=l[w],b=T.target.uuid;b in I&&(I[b].dispose(),delete I[b])}}}function Mv(i){function e(){let V=!1,Oe=new At,fe=null,xe=new At(0,0,0,0);return{setMask:function(Be){fe!==Be&&!V&&(i.colorMask(Be,Be,Be,Be),fe=Be)},setLocked:function(Be){V=Be},setClear:function(Be,We,yt,jt,hn){hn===!0&&(Be*=jt,We*=jt,yt*=jt),Oe.set(Be,We,yt,jt),xe.equals(Oe)===!1&&(i.clearColor(Be,We,yt,jt),xe.copy(Oe))},reset:function(){V=!1,fe=null,xe.set(-1,0,0,0)}}}function t(){let V=!1,Oe=!1,fe=null,xe=null,Be=null;return{setReversed:function(We){Oe=We},setTest:function(We){We?me(i.DEPTH_TEST):Q(i.DEPTH_TEST)},setMask:function(We){fe!==We&&!V&&(i.depthMask(We),fe=We)},setFunc:function(We){if(Oe&&(We=bv[We]),xe!==We){switch(We){case Hc:i.depthFunc(i.NEVER);break;case zc:i.depthFunc(i.ALWAYS);break;case Bc:i.depthFunc(i.LESS);break;case br:i.depthFunc(i.LEQUAL);break;case kc:i.depthFunc(i.EQUAL);break;case Fc:i.depthFunc(i.GEQUAL);break;case Gc:i.depthFunc(i.GREATER);break;case Vc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xe=We}},setLocked:function(We){V=We},setClear:function(We){Be!==We&&(i.clearDepth(We),Be=We)},reset:function(){V=!1,fe=null,xe=null,Be=null}}}function n(){let V=!1,Oe=null,fe=null,xe=null,Be=null,We=null,yt=null,jt=null,hn=null;return{setTest:function(pt){V||(pt?me(i.STENCIL_TEST):Q(i.STENCIL_TEST))},setMask:function(pt){Oe!==pt&&!V&&(i.stencilMask(pt),Oe=pt)},setFunc:function(pt,In,Ri){(fe!==pt||xe!==In||Be!==Ri)&&(i.stencilFunc(pt,In,Ri),fe=pt,xe=In,Be=Ri)},setOp:function(pt,In,Ri){(We!==pt||yt!==In||jt!==Ri)&&(i.stencilOp(pt,In,Ri),We=pt,yt=In,jt=Ri)},setLocked:function(pt){V=pt},setClear:function(pt){hn!==pt&&(i.clearStencil(pt),hn=pt)},reset:function(){V=!1,Oe=null,fe=null,xe=null,Be=null,We=null,yt=null,jt=null,hn=null}}}let s=new e,o=new t,r=new n,a=new WeakMap,c=new WeakMap,l={},h={},f=new WeakMap,d=[],u=null,p=!1,g=null,m=null,y=null,x=null,v=null,M=null,P=null,T=new Ue(0,0,0),R=0,w=!1,I=null,b=null,E=null,H=null,U=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),C=!1,N=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(O)[1]),C=N>=1):O.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),C=N>=2);let B=null,q={},F=i.getParameter(i.SCISSOR_BOX),oe=i.getParameter(i.VIEWPORT),k=new At().fromArray(F),ae=new At().fromArray(oe);function W(V,Oe,fe,xe){let Be=new Uint8Array(4),We=i.createTexture();i.bindTexture(V,We),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let yt=0;yt<fe;yt++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(Oe,0,i.RGBA,1,1,xe,0,i.RGBA,i.UNSIGNED_BYTE,Be):i.texImage2D(Oe+yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Be);return We}let j={};j[i.TEXTURE_2D]=W(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=W(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=W(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=W(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),r.setClear(0),me(i.DEPTH_TEST),o.setFunc(br),le(!1),te(cf),me(i.CULL_FACE),S(dn);function me(V){l[V]!==!0&&(i.enable(V),l[V]=!0)}function Q(V){l[V]!==!1&&(i.disable(V),l[V]=!1)}function Ae(V,Oe){return h[V]!==Oe?(i.bindFramebuffer(V,Oe),h[V]=Oe,V===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Oe),V===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Oe),!0):!1}function re(V,Oe){let fe=d,xe=!1;if(V){fe=f.get(Oe),fe===void 0&&(fe=[],f.set(Oe,fe));let Be=V.textures;if(fe.length!==Be.length||fe[0]!==i.COLOR_ATTACHMENT0){for(let We=0,yt=Be.length;We<yt;We++)fe[We]=i.COLOR_ATTACHMENT0+We;fe.length=Be.length,xe=!0}}else fe[0]!==i.BACK&&(fe[0]=i.BACK,xe=!0);xe&&i.drawBuffers(fe)}function ye(V){return u!==V?(i.useProgram(V),u=V,!0):!1}let Se={[si]:i.FUNC_ADD,[Wp]:i.FUNC_SUBTRACT,[Xp]:i.FUNC_REVERSE_SUBTRACT};Se[Yp]=i.MIN,Se[qp]=i.MAX;let K={[Lr]:i.ZERO,[Zp]:i.ONE,[Kp]:i.SRC_COLOR,[Uc]:i.SRC_ALPHA,[$p]:i.SRC_ALPHA_SATURATE,[ml]:i.DST_COLOR,[pl]:i.DST_ALPHA,[Jp]:i.ONE_MINUS_SRC_COLOR,[Oc]:i.ONE_MINUS_SRC_ALPHA,[Qp]:i.ONE_MINUS_DST_COLOR,[jp]:i.ONE_MINUS_DST_ALPHA,[em]:i.CONSTANT_COLOR,[tm]:i.ONE_MINUS_CONSTANT_COLOR,[nm]:i.CONSTANT_ALPHA,[im]:i.ONE_MINUS_CONSTANT_ALPHA};function S(V,Oe,fe,xe,Be,We,yt,jt,hn,pt){if(V===dn){p===!0&&(Q(i.BLEND),p=!1);return}if(p===!1&&(me(i.BLEND),p=!0),V!==ah){if(V!==g||pt!==w){if((m!==si||v!==si)&&(i.blendEquation(i.FUNC_ADD),m=si,v=si),pt)switch(V){case Un:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Tn:i.blendFunc(i.ONE,i.ONE);break;case hf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ff:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Un:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Tn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case hf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ff:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}y=null,x=null,M=null,P=null,T.set(0,0,0),R=0,g=V,w=pt}return}Be=Be||Oe,We=We||fe,yt=yt||xe,(Oe!==m||Be!==v)&&(i.blendEquationSeparate(Se[Oe],Se[Be]),m=Oe,v=Be),(fe!==y||xe!==x||We!==M||yt!==P)&&(i.blendFuncSeparate(K[fe],K[xe],K[We],K[yt]),y=fe,x=xe,M=We,P=yt),(jt.equals(T)===!1||hn!==R)&&(i.blendColor(jt.r,jt.g,jt.b,hn),T.copy(jt),R=hn),g=V,w=!1}function $(V,Oe){V.side===_t?Q(i.CULL_FACE):me(i.CULL_FACE);let fe=V.side===Sn;Oe&&(fe=!fe),le(fe),V.blending===Un&&V.transparent===!1?S(dn):S(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),s.setMask(V.colorWrite);let xe=V.stencilWrite;r.setTest(xe),xe&&(r.setMask(V.stencilWriteMask),r.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),r.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Ie(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?me(i.SAMPLE_ALPHA_TO_COVERAGE):Q(i.SAMPLE_ALPHA_TO_COVERAGE)}function le(V){I!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),I=V)}function te(V){V!==Gp?(me(i.CULL_FACE),V!==b&&(V===cf?i.cullFace(i.BACK):V===Vp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Q(i.CULL_FACE),b=V}function ee(V){V!==E&&(C&&i.lineWidth(V),E=V)}function Ie(V,Oe,fe){V?(me(i.POLYGON_OFFSET_FILL),(H!==Oe||U!==fe)&&(i.polygonOffset(Oe,fe),H=Oe,U=fe)):Q(i.POLYGON_OFFSET_FILL)}function _e(V){V?me(i.SCISSOR_TEST):Q(i.SCISSOR_TEST)}function L(V){V===void 0&&(V=i.TEXTURE0+z-1),B!==V&&(i.activeTexture(V),B=V)}function A(V,Oe,fe){fe===void 0&&(B===null?fe=i.TEXTURE0+z-1:fe=B);let xe=q[fe];xe===void 0&&(xe={type:void 0,texture:void 0},q[fe]=xe),(xe.type!==V||xe.texture!==Oe)&&(B!==fe&&(i.activeTexture(fe),B=fe),i.bindTexture(V,Oe||j[V]),xe.type=V,xe.texture=Oe)}function Z(){let V=q[B];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function ce(){try{i.compressedTexImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ve(){try{i.compressedTexImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function he(){try{i.texSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function we(){try{i.texSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Te(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function G(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ue(){try{i.texStorage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ne(){try{i.texStorage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Re(){try{i.texImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ye(){try{i.texImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function He(V){k.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),k.copy(V))}function Ce(V){ae.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),ae.copy(V))}function st(V,Oe){let fe=c.get(Oe);fe===void 0&&(fe=new WeakMap,c.set(Oe,fe));let xe=fe.get(V);xe===void 0&&(xe=i.getUniformBlockIndex(Oe,V.name),fe.set(V,xe))}function ot(V,Oe){let xe=c.get(Oe).get(V);a.get(Oe)!==xe&&(i.uniformBlockBinding(Oe,xe,V.__bindingPointIndex),a.set(Oe,xe))}function vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},B=null,q={},h={},f=new WeakMap,d=[],u=null,p=!1,g=null,m=null,y=null,x=null,v=null,M=null,P=null,T=new Ue(0,0,0),R=0,w=!1,I=null,b=null,E=null,H=null,U=null,k.set(0,0,i.canvas.width,i.canvas.height),ae.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),r.reset()}return{buffers:{color:s,depth:o,stencil:r},enable:me,disable:Q,bindFramebuffer:Ae,drawBuffers:re,useProgram:ye,setBlending:S,setMaterial:$,setFlipSided:le,setCullFace:te,setLineWidth:ee,setPolygonOffset:Ie,setScissorTest:_e,activeTexture:L,bindTexture:A,unbindTexture:Z,compressedTexImage2D:ce,compressedTexImage3D:ve,texImage2D:Re,texImage3D:Ye,updateUBOMapping:st,uniformBlockBinding:ot,texStorage2D:ue,texStorage3D:ne,texSubImage2D:he,texSubImage3D:we,compressedTexSubImage2D:Te,compressedTexSubImage3D:G,scissor:He,viewport:Ce,reset:vt}}function id(i,e,t,n){let s=Ev(n);switch(t){case Ad:return i*e;case Pd:return i*e;case Id:return i*e*2;case Dd:return i*e/s.components*s.byteLength;case gh:return i*e/s.components*s.byteLength;case Ld:return i*e*2/s.components*s.byteLength;case yh:return i*e*2/s.components*s.byteLength;case Cd:return i*e*3/s.components*s.byteLength;case Bn:return i*e*4/s.components*s.byteLength;case vh:return i*e*4/s.components*s.byteLength;case Ca:case Pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ia:case Da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qc:case Kc:return Math.max(i,16)*Math.max(e,8)/4;case Yc:case Zc:return Math.max(i,8)*Math.max(e,8)/2;case Jc:case jc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $c:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case e0:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case t0:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case n0:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case i0:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case s0:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case r0:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case o0:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case a0:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case l0:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case c0:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case h0:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case f0:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case d0:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case La:case u0:case p0:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Nd:case m0:return Math.ceil(i/4)*Math.ceil(e/4)*8;case g0:case y0:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ev(i){switch(i){case xi:case _d:return{byteLength:1,components:1};case po:case wd:case tn:return{byteLength:2,components:1};case ph:case mh:return{byteLength:2,components:4};case Us:case uh:case yi:return{byteLength:4,components:1};case Rd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Sv(i,e,t,n,s,o,r){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new de,h=new WeakMap,f,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,A){return u?new OffscreenCanvas(L,A):ka("canvas")}function g(L,A,Z){let ce=1,ve=_e(L);if((ve.width>Z||ve.height>Z)&&(ce=Z/Math.max(ve.width,ve.height)),ce<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let he=Math.floor(ce*ve.width),we=Math.floor(ce*ve.height);f===void 0&&(f=p(he,we));let Te=A?p(he,we):f;return Te.width=he,Te.height=we,Te.getContext("2d").drawImage(L,0,0,he,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ve.width+"x"+ve.height+") to ("+he+"x"+we+")."),Te}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ve.width+"x"+ve.height+")."),L;return L}function m(L){return L.generateMipmaps&&L.minFilter!==on&&L.minFilter!==En}function y(L){i.generateMipmap(L)}function x(L,A,Z,ce,ve=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let he=A;if(A===i.RED&&(Z===i.FLOAT&&(he=i.R32F),Z===i.HALF_FLOAT&&(he=i.R16F),Z===i.UNSIGNED_BYTE&&(he=i.R8)),A===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(he=i.R8UI),Z===i.UNSIGNED_SHORT&&(he=i.R16UI),Z===i.UNSIGNED_INT&&(he=i.R32UI),Z===i.BYTE&&(he=i.R8I),Z===i.SHORT&&(he=i.R16I),Z===i.INT&&(he=i.R32I)),A===i.RG&&(Z===i.FLOAT&&(he=i.RG32F),Z===i.HALF_FLOAT&&(he=i.RG16F),Z===i.UNSIGNED_BYTE&&(he=i.RG8)),A===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(he=i.RG8UI),Z===i.UNSIGNED_SHORT&&(he=i.RG16UI),Z===i.UNSIGNED_INT&&(he=i.RG32UI),Z===i.BYTE&&(he=i.RG8I),Z===i.SHORT&&(he=i.RG16I),Z===i.INT&&(he=i.RG32I)),A===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(he=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(he=i.RGB16UI),Z===i.UNSIGNED_INT&&(he=i.RGB32UI),Z===i.BYTE&&(he=i.RGB8I),Z===i.SHORT&&(he=i.RGB16I),Z===i.INT&&(he=i.RGB32I)),A===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(he=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(he=i.RGBA16UI),Z===i.UNSIGNED_INT&&(he=i.RGBA32UI),Z===i.BYTE&&(he=i.RGBA8I),Z===i.SHORT&&(he=i.RGBA16I),Z===i.INT&&(he=i.RGBA32I)),A===i.RGB&&Z===i.UNSIGNED_INT_5_9_9_9_REV&&(he=i.RGB9_E5),A===i.RGBA){let we=ve?Oa:Tt.getTransfer(ce);Z===i.FLOAT&&(he=i.RGBA32F),Z===i.HALF_FLOAT&&(he=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(he=we===kt?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(he=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(he=i.RGB5_A1)}return(he===i.R16F||he===i.R32F||he===i.RG16F||he===i.RG32F||he===i.RGBA16F||he===i.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function v(L,A){let Z;return L?A===null||A===Us||A===fs?Z=i.DEPTH24_STENCIL8:A===yi?Z=i.DEPTH32F_STENCIL8:A===po&&(Z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Us||A===fs?Z=i.DEPTH_COMPONENT24:A===yi?Z=i.DEPTH_COMPONENT32F:A===po&&(Z=i.DEPTH_COMPONENT16),Z}function M(L,A){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==on&&L.minFilter!==En?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function P(L){let A=L.target;A.removeEventListener("dispose",P),R(A),A.isVideoTexture&&h.delete(A)}function T(L){let A=L.target;A.removeEventListener("dispose",T),I(A)}function R(L){let A=n.get(L);if(A.__webglInit===void 0)return;let Z=L.source,ce=d.get(Z);if(ce){let ve=ce[A.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&w(L),Object.keys(ce).length===0&&d.delete(Z)}n.remove(L)}function w(L){let A=n.get(L);i.deleteTexture(A.__webglTexture);let Z=L.source,ce=d.get(Z);delete ce[A.__cacheKey],r.memory.textures--}function I(L){let A=n.get(L);if(L.depthTexture&&L.depthTexture.dispose(),L.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(A.__webglFramebuffer[ce]))for(let ve=0;ve<A.__webglFramebuffer[ce].length;ve++)i.deleteFramebuffer(A.__webglFramebuffer[ce][ve]);else i.deleteFramebuffer(A.__webglFramebuffer[ce]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[ce])}else{if(Array.isArray(A.__webglFramebuffer))for(let ce=0;ce<A.__webglFramebuffer.length;ce++)i.deleteFramebuffer(A.__webglFramebuffer[ce]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ce=0;ce<A.__webglColorRenderbuffer.length;ce++)A.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[ce]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let Z=L.textures;for(let ce=0,ve=Z.length;ce<ve;ce++){let he=n.get(Z[ce]);he.__webglTexture&&(i.deleteTexture(he.__webglTexture),r.memory.textures--),n.remove(Z[ce])}n.remove(L)}let b=0;function E(){b=0}function H(){let L=b;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),b+=1,L}function U(L){let A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function z(L,A){let Z=n.get(L);if(L.isVideoTexture&&ee(L),L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){let ce=L.image;if(ce===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ae(Z,L,A);return}}t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+A)}function C(L,A){let Z=n.get(L);if(L.version>0&&Z.__version!==L.version){ae(Z,L,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+A)}function N(L,A){let Z=n.get(L);if(L.version>0&&Z.__version!==L.version){ae(Z,L,A);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+A)}function O(L,A){let Z=n.get(L);if(L.version>0&&Z.__version!==L.version){W(Z,L,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+A)}let B={[un]:i.REPEAT,[ri]:i.CLAMP_TO_EDGE,[Xc]:i.MIRRORED_REPEAT},q={[on]:i.NEAREST,[am]:i.NEAREST_MIPMAP_NEAREST,[jo]:i.NEAREST_MIPMAP_LINEAR,[En]:i.LINEAR,[$l]:i.LINEAR_MIPMAP_NEAREST,[Yi]:i.LINEAR_MIPMAP_LINEAR},F={[fm]:i.NEVER,[ym]:i.ALWAYS,[dm]:i.LESS,[Ud]:i.LEQUAL,[um]:i.EQUAL,[gm]:i.GEQUAL,[pm]:i.GREATER,[mm]:i.NOTEQUAL};function oe(L,A){if(A.type===yi&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===En||A.magFilter===$l||A.magFilter===jo||A.magFilter===Yi||A.minFilter===En||A.minFilter===$l||A.minFilter===jo||A.minFilter===Yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,B[A.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,B[A.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,B[A.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,q[A.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,q[A.minFilter]),A.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,F[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===on||A.minFilter!==jo&&A.minFilter!==Yi||A.type===yi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function k(L,A){let Z=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",P));let ce=A.source,ve=d.get(ce);ve===void 0&&(ve={},d.set(ce,ve));let he=U(A);if(he!==L.__cacheKey){ve[he]===void 0&&(ve[he]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,Z=!0),ve[he].usedTimes++;let we=ve[L.__cacheKey];we!==void 0&&(ve[L.__cacheKey].usedTimes--,we.usedTimes===0&&w(A)),L.__cacheKey=he,L.__webglTexture=ve[he].texture}return Z}function ae(L,A,Z){let ce=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ce=i.TEXTURE_3D);let ve=k(L,A),he=A.source;t.bindTexture(ce,L.__webglTexture,i.TEXTURE0+Z);let we=n.get(he);if(he.version!==we.__version||ve===!0){t.activeTexture(i.TEXTURE0+Z);let Te=Tt.getPrimaries(Tt.workingColorSpace),G=A.colorSpace===Fn?null:Tt.getPrimaries(A.colorSpace),ue=A.colorSpace===Fn||Te===G?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let ne=g(A.image,!1,s.maxTextureSize);ne=Ie(A,ne);let Re=o.convert(A.format,A.colorSpace),Ye=o.convert(A.type),He=x(A.internalFormat,Re,Ye,A.colorSpace,A.isVideoTexture);oe(ce,A);let Ce,st=A.mipmaps,ot=A.isVideoTexture!==!0,vt=we.__version===void 0||ve===!0,V=he.dataReady,Oe=M(A,ne);if(A.isDepthTexture)He=v(A.format===ds,A.type),vt&&(ot?t.texStorage2D(i.TEXTURE_2D,1,He,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,He,ne.width,ne.height,0,Re,Ye,null));else if(A.isDataTexture)if(st.length>0){ot&&vt&&t.texStorage2D(i.TEXTURE_2D,Oe,He,st[0].width,st[0].height);for(let fe=0,xe=st.length;fe<xe;fe++)Ce=st[fe],ot?V&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,Ce.width,Ce.height,Re,Ye,Ce.data):t.texImage2D(i.TEXTURE_2D,fe,He,Ce.width,Ce.height,0,Re,Ye,Ce.data);A.generateMipmaps=!1}else ot?(vt&&t.texStorage2D(i.TEXTURE_2D,Oe,He,ne.width,ne.height),V&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ne.width,ne.height,Re,Ye,ne.data)):t.texImage2D(i.TEXTURE_2D,0,He,ne.width,ne.height,0,Re,Ye,ne.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ot&&vt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,He,st[0].width,st[0].height,ne.depth);for(let fe=0,xe=st.length;fe<xe;fe++)if(Ce=st[fe],A.format!==Bn)if(Re!==null)if(ot){if(V)if(A.layerUpdates.size>0){let Be=id(Ce.width,Ce.height,A.format,A.type);for(let We of A.layerUpdates){let yt=Ce.data.subarray(We*Be/Ce.data.BYTES_PER_ELEMENT,(We+1)*Be/Ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,We,Ce.width,Ce.height,1,Re,yt,0,0)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,Ce.width,Ce.height,ne.depth,Re,Ce.data,0,0)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,fe,He,Ce.width,Ce.height,ne.depth,0,Ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?V&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,Ce.width,Ce.height,ne.depth,Re,Ye,Ce.data):t.texImage3D(i.TEXTURE_2D_ARRAY,fe,He,Ce.width,Ce.height,ne.depth,0,Re,Ye,Ce.data)}else{ot&&vt&&t.texStorage2D(i.TEXTURE_2D,Oe,He,st[0].width,st[0].height);for(let fe=0,xe=st.length;fe<xe;fe++)Ce=st[fe],A.format!==Bn?Re!==null?ot?V&&t.compressedTexSubImage2D(i.TEXTURE_2D,fe,0,0,Ce.width,Ce.height,Re,Ce.data):t.compressedTexImage2D(i.TEXTURE_2D,fe,He,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?V&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,Ce.width,Ce.height,Re,Ye,Ce.data):t.texImage2D(i.TEXTURE_2D,fe,He,Ce.width,Ce.height,0,Re,Ye,Ce.data)}else if(A.isDataArrayTexture)if(ot){if(vt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,He,ne.width,ne.height,ne.depth),V)if(A.layerUpdates.size>0){let fe=id(ne.width,ne.height,A.format,A.type);for(let xe of A.layerUpdates){let Be=ne.data.subarray(xe*fe/ne.data.BYTES_PER_ELEMENT,(xe+1)*fe/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xe,ne.width,ne.height,1,Re,Ye,Be)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,Re,Ye,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,He,ne.width,ne.height,ne.depth,0,Re,Ye,ne.data);else if(A.isData3DTexture)ot?(vt&&t.texStorage3D(i.TEXTURE_3D,Oe,He,ne.width,ne.height,ne.depth),V&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,Re,Ye,ne.data)):t.texImage3D(i.TEXTURE_3D,0,He,ne.width,ne.height,ne.depth,0,Re,Ye,ne.data);else if(A.isFramebufferTexture){if(vt)if(ot)t.texStorage2D(i.TEXTURE_2D,Oe,He,ne.width,ne.height);else{let fe=ne.width,xe=ne.height;for(let Be=0;Be<Oe;Be++)t.texImage2D(i.TEXTURE_2D,Be,He,fe,xe,0,Re,Ye,null),fe>>=1,xe>>=1}}else if(st.length>0){if(ot&&vt){let fe=_e(st[0]);t.texStorage2D(i.TEXTURE_2D,Oe,He,fe.width,fe.height)}for(let fe=0,xe=st.length;fe<xe;fe++)Ce=st[fe],ot?V&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,Re,Ye,Ce):t.texImage2D(i.TEXTURE_2D,fe,He,Re,Ye,Ce);A.generateMipmaps=!1}else if(ot){if(vt){let fe=_e(ne);t.texStorage2D(i.TEXTURE_2D,Oe,He,fe.width,fe.height)}V&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,Ye,ne)}else t.texImage2D(i.TEXTURE_2D,0,He,Re,Ye,ne);m(A)&&y(ce),we.__version=he.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function W(L,A,Z){if(A.image.length!==6)return;let ce=k(L,A),ve=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+Z);let he=n.get(ve);if(ve.version!==he.__version||ce===!0){t.activeTexture(i.TEXTURE0+Z);let we=Tt.getPrimaries(Tt.workingColorSpace),Te=A.colorSpace===Fn?null:Tt.getPrimaries(A.colorSpace),G=A.colorSpace===Fn||we===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,G);let ue=A.isCompressedTexture||A.image[0].isCompressedTexture,ne=A.image[0]&&A.image[0].isDataTexture,Re=[];for(let xe=0;xe<6;xe++)!ue&&!ne?Re[xe]=g(A.image[xe],!0,s.maxCubemapSize):Re[xe]=ne?A.image[xe].image:A.image[xe],Re[xe]=Ie(A,Re[xe]);let Ye=Re[0],He=o.convert(A.format,A.colorSpace),Ce=o.convert(A.type),st=x(A.internalFormat,He,Ce,A.colorSpace),ot=A.isVideoTexture!==!0,vt=he.__version===void 0||ce===!0,V=ve.dataReady,Oe=M(A,Ye);oe(i.TEXTURE_CUBE_MAP,A);let fe;if(ue){ot&&vt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,st,Ye.width,Ye.height);for(let xe=0;xe<6;xe++){fe=Re[xe].mipmaps;for(let Be=0;Be<fe.length;Be++){let We=fe[Be];A.format!==Bn?He!==null?ot?V&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Be,0,0,We.width,We.height,He,We.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Be,st,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ot?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Be,0,0,We.width,We.height,He,Ce,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Be,st,We.width,We.height,0,He,Ce,We.data)}}}else{if(fe=A.mipmaps,ot&&vt){fe.length>0&&Oe++;let xe=_e(Re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,st,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(ne){ot?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Re[xe].width,Re[xe].height,He,Ce,Re[xe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,st,Re[xe].width,Re[xe].height,0,He,Ce,Re[xe].data);for(let Be=0;Be<fe.length;Be++){let yt=fe[Be].image[xe].image;ot?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Be+1,0,0,yt.width,yt.height,He,Ce,yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Be+1,st,yt.width,yt.height,0,He,Ce,yt.data)}}else{ot?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,He,Ce,Re[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,st,He,Ce,Re[xe]);for(let Be=0;Be<fe.length;Be++){let We=fe[Be];ot?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Be+1,0,0,He,Ce,We.image[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Be+1,st,He,Ce,We.image[xe])}}}m(A)&&y(i.TEXTURE_CUBE_MAP),he.__version=ve.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function j(L,A,Z,ce,ve,he){let we=o.convert(Z.format,Z.colorSpace),Te=o.convert(Z.type),G=x(Z.internalFormat,we,Te,Z.colorSpace);if(!n.get(A).__hasExternalTextures){let ne=Math.max(1,A.width>>he),Re=Math.max(1,A.height>>he);ve===i.TEXTURE_3D||ve===i.TEXTURE_2D_ARRAY?t.texImage3D(ve,he,G,ne,Re,A.depth,0,we,Te,null):t.texImage2D(ve,he,G,ne,Re,0,we,Te,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),te(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,ve,n.get(Z).__webglTexture,0,le(A)):(ve===i.TEXTURE_2D||ve>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,ve,n.get(Z).__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function me(L,A,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,L),A.depthBuffer){let ce=A.depthTexture,ve=ce&&ce.isDepthTexture?ce.type:null,he=v(A.stencilBuffer,ve),we=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=le(A);te(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te,he,A.width,A.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,he,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,he,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,L)}else{let ce=A.textures;for(let ve=0;ve<ce.length;ve++){let he=ce[ve],we=o.convert(he.format,he.colorSpace),Te=o.convert(he.type),G=x(he.internalFormat,we,Te,he.colorSpace),ue=le(A);Z&&te(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,G,A.width,A.height):te(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue,G,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,G,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Q(L,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(A.depthTexture).__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),z(A.depthTexture,0);let ce=n.get(A.depthTexture).__webglTexture,ve=le(A);if(A.depthTexture.format===yr)te(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0,ve):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0);else if(A.depthTexture.format===ds)te(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0,ve):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function Ae(L){let A=n.get(L),Z=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){let ce=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ce){let ve=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ce.removeEventListener("dispose",ve)};ce.addEventListener("dispose",ve),A.__depthDisposeCallback=ve}A.__boundDepthTexture=ce}if(L.depthTexture&&!A.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");Q(A.__webglFramebuffer,L)}else if(Z){A.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ce]),A.__webglDepthbuffer[ce]===void 0)A.__webglDepthbuffer[ce]=i.createRenderbuffer(),me(A.__webglDepthbuffer[ce],L,!1);else{let ve=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=A.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,he)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),me(A.__webglDepthbuffer,L,!1);else{let ce=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,ve)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function re(L,A,Z){let ce=n.get(L);A!==void 0&&j(ce.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&Ae(L)}function ye(L){let A=L.texture,Z=n.get(L),ce=n.get(A);L.addEventListener("dispose",T);let ve=L.textures,he=L.isWebGLCubeRenderTarget===!0,we=ve.length>1;if(we||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=A.version,r.memory.textures++),he){Z.__webglFramebuffer=[];for(let Te=0;Te<6;Te++)if(A.mipmaps&&A.mipmaps.length>0){Z.__webglFramebuffer[Te]=[];for(let G=0;G<A.mipmaps.length;G++)Z.__webglFramebuffer[Te][G]=i.createFramebuffer()}else Z.__webglFramebuffer[Te]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Te=0;Te<A.mipmaps.length;Te++)Z.__webglFramebuffer[Te]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(we)for(let Te=0,G=ve.length;Te<G;Te++){let ue=n.get(ve[Te]);ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture(),r.memory.textures++)}if(L.samples>0&&te(L)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Te=0;Te<ve.length;Te++){let G=ve[Te];Z.__webglColorRenderbuffer[Te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[Te]);let ue=o.convert(G.format,G.colorSpace),ne=o.convert(G.type),Re=x(G.internalFormat,ue,ne,G.colorSpace,L.isXRRenderTarget===!0),Ye=le(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ye,Re,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,Z.__webglColorRenderbuffer[Te])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),me(Z.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),oe(i.TEXTURE_CUBE_MAP,A);for(let Te=0;Te<6;Te++)if(A.mipmaps&&A.mipmaps.length>0)for(let G=0;G<A.mipmaps.length;G++)j(Z.__webglFramebuffer[Te][G],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,G);else j(Z.__webglFramebuffer[Te],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0);m(A)&&y(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let Te=0,G=ve.length;Te<G;Te++){let ue=ve[Te],ne=n.get(ue);t.bindTexture(i.TEXTURE_2D,ne.__webglTexture),oe(i.TEXTURE_2D,ue),j(Z.__webglFramebuffer,L,ue,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,0),m(ue)&&y(i.TEXTURE_2D)}t.unbindTexture()}else{let Te=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Te=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Te,ce.__webglTexture),oe(Te,A),A.mipmaps&&A.mipmaps.length>0)for(let G=0;G<A.mipmaps.length;G++)j(Z.__webglFramebuffer[G],L,A,i.COLOR_ATTACHMENT0,Te,G);else j(Z.__webglFramebuffer,L,A,i.COLOR_ATTACHMENT0,Te,0);m(A)&&y(Te),t.unbindTexture()}L.depthBuffer&&Ae(L)}function Se(L){let A=L.textures;for(let Z=0,ce=A.length;Z<ce;Z++){let ve=A[Z];if(m(ve)){let he=L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,we=n.get(ve).__webglTexture;t.bindTexture(he,we),y(he),t.unbindTexture()}}}let K=[],S=[];function $(L){if(L.samples>0){if(te(L)===!1){let A=L.textures,Z=L.width,ce=L.height,ve=i.COLOR_BUFFER_BIT,he=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(L),Te=A.length>1;if(Te)for(let G=0;G<A.length;G++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let G=0;G<A.length;G++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ve|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ve|=i.STENCIL_BUFFER_BIT)),Te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[G]);let ue=n.get(A[G]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ue,0)}i.blitFramebuffer(0,0,Z,ce,0,0,Z,ce,ve,i.NEAREST),c===!0&&(K.length=0,S.length=0,K.push(i.COLOR_ATTACHMENT0+G),L.depthBuffer&&L.resolveDepthBuffer===!1&&(K.push(he),S.push(he),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,S)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,K))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Te)for(let G=0;G<A.length;G++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.RENDERBUFFER,we.__webglColorRenderbuffer[G]);let ue=n.get(A[G]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.TEXTURE_2D,ue,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let A=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function le(L){return Math.min(s.maxSamples,L.samples)}function te(L){let A=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ee(L){let A=r.render.frame;h.get(L)!==A&&(h.set(L,A),L.update())}function Ie(L,A){let Z=L.colorSpace,ce=L.format,ve=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Z!==ys&&Z!==Fn&&(Tt.getTransfer(Z)===kt?(ce!==Bn||ve!==xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),A}function _e(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=E,this.setTexture2D=z,this.setTexture2DArray=C,this.setTexture3D=N,this.setTextureCube=O,this.rebindTextures=re,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=Se,this.updateMultisampleRenderTarget=$,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=j,this.useMultisampledRTT=te}function Tv(i,e){function t(n,s=Fn){let o,r=Tt.getTransfer(s);if(n===xi)return i.UNSIGNED_BYTE;if(n===ph)return i.UNSIGNED_SHORT_4_4_4_4;if(n===mh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Rd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_d)return i.BYTE;if(n===wd)return i.SHORT;if(n===po)return i.UNSIGNED_SHORT;if(n===uh)return i.INT;if(n===Us)return i.UNSIGNED_INT;if(n===yi)return i.FLOAT;if(n===tn)return i.HALF_FLOAT;if(n===Ad)return i.ALPHA;if(n===Cd)return i.RGB;if(n===Bn)return i.RGBA;if(n===Pd)return i.LUMINANCE;if(n===Id)return i.LUMINANCE_ALPHA;if(n===yr)return i.DEPTH_COMPONENT;if(n===ds)return i.DEPTH_STENCIL;if(n===Dd)return i.RED;if(n===gh)return i.RED_INTEGER;if(n===Ld)return i.RG;if(n===yh)return i.RG_INTEGER;if(n===vh)return i.RGBA_INTEGER;if(n===Ca||n===Pa||n===Ia||n===Da)if(r===kt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Ca)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ia)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Da)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Ca)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pa)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ia)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Da)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yc||n===qc||n===Zc||n===Kc)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Yc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Kc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jc||n===jc||n===Qc)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Jc||n===jc)return r===kt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Qc)return r===kt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$c||n===e0||n===t0||n===n0||n===i0||n===s0||n===r0||n===o0||n===a0||n===l0||n===c0||n===h0||n===f0||n===d0)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(n===$c)return r===kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===e0)return r===kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===t0)return r===kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===n0)return r===kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===i0)return r===kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===s0)return r===kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===r0)return r===kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===o0)return r===kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===a0)return r===kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===l0)return r===kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===c0)return r===kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===h0)return r===kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===f0)return r===kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===d0)return r===kt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===La||n===u0||n===p0)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(n===La)return r===kt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===u0)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===p0)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nd||n===m0||n===g0||n===y0)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(n===La)return o.COMPRESSED_RED_RGTC1_EXT;if(n===m0)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===g0)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===y0)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function Cv(i,e){function t(m,y){m.matrixAutoUpdate===!0&&m.updateMatrix(),y.value.copy(m.matrix)}function n(m,y){y.color.getRGB(m.fogColor.value,zd(i)),y.isFog?(m.fogNear.value=y.near,m.fogFar.value=y.far):y.isFogExp2&&(m.fogDensity.value=y.density)}function s(m,y,x,v,M){y.isMeshBasicMaterial||y.isMeshLambertMaterial?o(m,y):y.isMeshToonMaterial?(o(m,y),f(m,y)):y.isMeshPhongMaterial?(o(m,y),h(m,y)):y.isMeshStandardMaterial?(o(m,y),d(m,y),y.isMeshPhysicalMaterial&&u(m,y,M)):y.isMeshMatcapMaterial?(o(m,y),p(m,y)):y.isMeshDepthMaterial?o(m,y):y.isMeshDistanceMaterial?(o(m,y),g(m,y)):y.isMeshNormalMaterial?o(m,y):y.isLineBasicMaterial?(r(m,y),y.isLineDashedMaterial&&a(m,y)):y.isPointsMaterial?c(m,y,x,v):y.isSpriteMaterial?l(m,y):y.isShadowMaterial?(m.color.value.copy(y.color),m.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function o(m,y){m.opacity.value=y.opacity,y.color&&m.diffuse.value.copy(y.color),y.emissive&&m.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(m.map.value=y.map,t(y.map,m.mapTransform)),y.alphaMap&&(m.alphaMap.value=y.alphaMap,t(y.alphaMap,m.alphaMapTransform)),y.bumpMap&&(m.bumpMap.value=y.bumpMap,t(y.bumpMap,m.bumpMapTransform),m.bumpScale.value=y.bumpScale,y.side===Sn&&(m.bumpScale.value*=-1)),y.normalMap&&(m.normalMap.value=y.normalMap,t(y.normalMap,m.normalMapTransform),m.normalScale.value.copy(y.normalScale),y.side===Sn&&m.normalScale.value.negate()),y.displacementMap&&(m.displacementMap.value=y.displacementMap,t(y.displacementMap,m.displacementMapTransform),m.displacementScale.value=y.displacementScale,m.displacementBias.value=y.displacementBias),y.emissiveMap&&(m.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,m.emissiveMapTransform)),y.specularMap&&(m.specularMap.value=y.specularMap,t(y.specularMap,m.specularMapTransform)),y.alphaTest>0&&(m.alphaTest.value=y.alphaTest);let x=e.get(y),v=x.envMap,M=x.envMapRotation;v&&(m.envMap.value=v,Ds.copy(M),Ds.x*=-1,Ds.y*=-1,Ds.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ds.y*=-1,Ds.z*=-1),m.envMapRotation.value.setFromMatrix4(Av.makeRotationFromEuler(Ds)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=y.reflectivity,m.ior.value=y.ior,m.refractionRatio.value=y.refractionRatio),y.lightMap&&(m.lightMap.value=y.lightMap,m.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,m.lightMapTransform)),y.aoMap&&(m.aoMap.value=y.aoMap,m.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,m.aoMapTransform))}function r(m,y){m.diffuse.value.copy(y.color),m.opacity.value=y.opacity,y.map&&(m.map.value=y.map,t(y.map,m.mapTransform))}function a(m,y){m.dashSize.value=y.dashSize,m.totalSize.value=y.dashSize+y.gapSize,m.scale.value=y.scale}function c(m,y,x,v){m.diffuse.value.copy(y.color),m.opacity.value=y.opacity,m.size.value=y.size*x,m.scale.value=v*.5,y.map&&(m.map.value=y.map,t(y.map,m.uvTransform)),y.alphaMap&&(m.alphaMap.value=y.alphaMap,t(y.alphaMap,m.alphaMapTransform)),y.alphaTest>0&&(m.alphaTest.value=y.alphaTest)}function l(m,y){m.diffuse.value.copy(y.color),m.opacity.value=y.opacity,m.rotation.value=y.rotation,y.map&&(m.map.value=y.map,t(y.map,m.mapTransform)),y.alphaMap&&(m.alphaMap.value=y.alphaMap,t(y.alphaMap,m.alphaMapTransform)),y.alphaTest>0&&(m.alphaTest.value=y.alphaTest)}function h(m,y){m.specular.value.copy(y.specular),m.shininess.value=Math.max(y.shininess,1e-4)}function f(m,y){y.gradientMap&&(m.gradientMap.value=y.gradientMap)}function d(m,y){m.metalness.value=y.metalness,y.metalnessMap&&(m.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,m.metalnessMapTransform)),m.roughness.value=y.roughness,y.roughnessMap&&(m.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,m.roughnessMapTransform)),y.envMap&&(m.envMapIntensity.value=y.envMapIntensity)}function u(m,y,x){m.ior.value=y.ior,y.sheen>0&&(m.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),m.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(m.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,m.sheenColorMapTransform)),y.sheenRoughnessMap&&(m.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,m.sheenRoughnessMapTransform))),y.clearcoat>0&&(m.clearcoat.value=y.clearcoat,m.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(m.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,m.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(m.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Sn&&m.clearcoatNormalScale.value.negate())),y.dispersion>0&&(m.dispersion.value=y.dispersion),y.iridescence>0&&(m.iridescence.value=y.iridescence,m.iridescenceIOR.value=y.iridescenceIOR,m.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(m.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,m.iridescenceMapTransform)),y.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),y.transmission>0&&(m.transmission.value=y.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),y.transmissionMap&&(m.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,m.transmissionMapTransform)),m.thickness.value=y.thickness,y.thicknessMap&&(m.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=y.attenuationDistance,m.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(m.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(m.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=y.specularIntensity,m.specularColor.value.copy(y.specularColor),y.specularColorMap&&(m.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,m.specularColorMapTransform)),y.specularIntensityMap&&(m.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,y){y.matcap&&(m.matcap.value=y.matcap)}function g(m,y){let x=e.get(y).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Pv(i,e,t,n){let s={},o={},r=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,v){let M=v.program;n.uniformBlockBinding(x,M)}function l(x,v){let M=s[x.id];M===void 0&&(p(x),M=h(x),s[x.id]=M,x.addEventListener("dispose",m));let P=v.program;n.updateUBOMapping(x,P);let T=e.render.frame;o[x.id]!==T&&(d(x),o[x.id]=T)}function h(x){let v=f();x.__bindingPointIndex=v;let M=i.createBuffer(),P=x.__size,T=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,P,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,M),M}function f(){for(let x=0;x<a;x++)if(r.indexOf(x)===-1)return r.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let v=s[x.id],M=x.uniforms,P=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let T=0,R=M.length;T<R;T++){let w=Array.isArray(M[T])?M[T]:[M[T]];for(let I=0,b=w.length;I<b;I++){let E=w[I];if(u(E,T,I,P)===!0){let H=E.__offset,U=Array.isArray(E.value)?E.value:[E.value],z=0;for(let C=0;C<U.length;C++){let N=U[C],O=g(N);typeof N=="number"||typeof N=="boolean"?(E.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,H+z,E.__data)):N.isMatrix3?(E.__data[0]=N.elements[0],E.__data[1]=N.elements[1],E.__data[2]=N.elements[2],E.__data[3]=0,E.__data[4]=N.elements[3],E.__data[5]=N.elements[4],E.__data[6]=N.elements[5],E.__data[7]=0,E.__data[8]=N.elements[6],E.__data[9]=N.elements[7],E.__data[10]=N.elements[8],E.__data[11]=0):(N.toArray(E.__data,z),z+=O.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,v,M,P){let T=x.value,R=v+"_"+M;if(P[R]===void 0)return typeof T=="number"||typeof T=="boolean"?P[R]=T:P[R]=T.clone(),!0;{let w=P[R];if(typeof T=="number"||typeof T=="boolean"){if(w!==T)return P[R]=T,!0}else if(w.equals(T)===!1)return w.copy(T),!0}return!1}function p(x){let v=x.uniforms,M=0,P=16;for(let R=0,w=v.length;R<w;R++){let I=Array.isArray(v[R])?v[R]:[v[R]];for(let b=0,E=I.length;b<E;b++){let H=I[b],U=Array.isArray(H.value)?H.value:[H.value];for(let z=0,C=U.length;z<C;z++){let N=U[z],O=g(N),B=M%P,q=B%O.boundary,F=B+q;M+=q,F!==0&&P-F<O.storage&&(M+=P-F),H.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=M,M+=O.storage}}}let T=M%P;return T>0&&(M+=P-T),x.__size=M,x.__cache={},this}function g(x){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),v}function m(x){let v=x.target;v.removeEventListener("dispose",m);let M=r.indexOf(v.__bindingPointIndex);r.splice(M,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete o[v.id]}function y(){for(let x in s)i.deleteBuffer(s[x]);r=[],s={},o={}}return{bind:c,update:l,dispose:y}}function ba(i,e,t,n,s,o){pr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(no.x=o*pr.x-s*pr.y,no.y=s*pr.x+o*pr.y):no.copy(pr),i.copy(e),i.x+=no.x,i.y+=no.y,i.applyMatrix4(Wd)}function Ea(i,e,t,n,s,o){let r=i.geometry.attributes.position;if(Qa.fromBufferAttribute(r,s),$a.fromBufferAttribute(r,o),t.distanceSqToSegment(Qa,$a,Cc,ad)>n)return;Cc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Cc);if(!(c<e.near||c>e.far))return{distance:c,point:ad.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}function fd(i,e,t,n,s,o,r){let a=H0.distanceSqToPoint(i);if(a<t){let c=new _;H0.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;o.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}function Sh(){let i=0,e=0,t=0,n=0;function s(o,r,a,c){i=o,e=a,t=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,h,f){let d=(r-o)/l-(a-o)/(l+h)+(a-r)/h,u=(a-r)/h-(c-r)/(h+f)+(c-a)/f;d*=h,u*=h,s(r,a,d,u)},calc:function(o){let r=o*o,a=r*o;return i+e*o+t*r+n*a}}}function dd(i,e,t,n,s){let o=(n-e)*.5,r=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+o+r)*c+(-3*t+3*n-2*o-r)*a+o*i+t}function Iv(i,e){let t=1-i;return t*t*e}function Dv(i,e){return 2*(1-i)*i*e}function Lv(i,e){return i*i*e}function ho(i,e,t,n){return Iv(i,e)+Dv(i,t)+Lv(i,n)}function Nv(i,e){let t=1-i;return t*t*t*e}function Uv(i,e){let t=1-i;return 3*t*t*i*e}function Ov(i,e){return 3*(1-i)*i*i*e}function Hv(i,e){return i*i*i*e}function fo(i,e,t,n,s){return Nv(i,e)+Uv(i,t)+Ov(i,n)+Hv(i,s)}function Xd(i,e,t,n,s){let o,r;if(s===ex(i,e,t,n)>0)for(o=e;o<t;o+=n)r=ud(o,i[o],i[o+1],r);else for(o=t-n;o>=e;o-=n)r=ud(o,i[o],i[o+1],r);return r&&xl(r,r.next)&&(To(r),r=r.next),r}function Bs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(xl(t,t.next)||Jt(t.prev,t,t.next)===0)){if(To(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Eo(i,e,t,n,s,o,r){if(!i)return;!r&&o&&Zv(i,n,s,o);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,o?kv(i,n,s,o):Bv(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),To(i),i=l.next,a=l.next;continue}if(i=l,i===a){r?r===1?(i=Fv(Bs(i),e,t),Eo(i,e,t,n,s,o,2)):r===2&&Gv(i,e,t,n,s,o):Eo(Bs(i),e,t,n,s,o,1);break}}}function Bv(i){let e=i.prev,t=i,n=i.next;if(Jt(e,t,n)>=0)return!1;let s=e.x,o=t.x,r=n.x,a=e.y,c=t.y,l=n.y,h=s<o?s<r?s:r:o<r?o:r,f=a<c?a<l?a:l:c<l?c:l,d=s>o?s>r?s:r:o>r?o:r,u=a>c?a>l?a:l:c>l?c:l,p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=f&&p.y<=u&&gr(s,a,o,c,r,l,p.x,p.y)&&Jt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function kv(i,e,t,n){let s=i.prev,o=i,r=i.next;if(Jt(s,o,r)>=0)return!1;let a=s.x,c=o.x,l=r.x,h=s.y,f=o.y,d=r.y,u=a<c?a<l?a:l:c<l?c:l,p=h<f?h<d?h:d:f<d?f:d,g=a>c?a>l?a:l:c>l?c:l,m=h>f?h>d?h:d:f>d?f:d,y=V0(u,p,e,t,n),x=V0(g,m,e,t,n),v=i.prevZ,M=i.nextZ;for(;v&&v.z>=y&&M&&M.z<=x;){if(v.x>=u&&v.x<=g&&v.y>=p&&v.y<=m&&v!==s&&v!==r&&gr(a,h,c,f,l,d,v.x,v.y)&&Jt(v.prev,v,v.next)>=0||(v=v.prevZ,M.x>=u&&M.x<=g&&M.y>=p&&M.y<=m&&M!==s&&M!==r&&gr(a,h,c,f,l,d,M.x,M.y)&&Jt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;v&&v.z>=y;){if(v.x>=u&&v.x<=g&&v.y>=p&&v.y<=m&&v!==s&&v!==r&&gr(a,h,c,f,l,d,v.x,v.y)&&Jt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;M&&M.z<=x;){if(M.x>=u&&M.x<=g&&M.y>=p&&M.y<=m&&M!==s&&M!==r&&gr(a,h,c,f,l,d,M.x,M.y)&&Jt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Fv(i,e,t){let n=i;do{let s=n.prev,o=n.next.next;!xl(s,o)&&Yd(s,n,n.next,o)&&So(s,o)&&So(o,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(o.i/t|0),To(n),To(n.next),n=i=o),n=n.next}while(n!==i);return Bs(n)}function Gv(i,e,t,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&jv(r,a)){let c=qd(r,a);r=Bs(r,r.next),c=Bs(c,c.next),Eo(r,e,t,n,s,o,0),Eo(c,e,t,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function Vv(i,e,t,n){let s=[],o,r,a,c,l;for(o=0,r=e.length;o<r;o++)a=e[o]*n,c=o<r-1?e[o+1]*n:i.length,l=Xd(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Jv(l));for(s.sort(Wv),o=0;o<s.length;o++)t=Xv(s[o],t);return t}function Wv(i,e){return i.x-e.x}function Xv(i,e){let t=Yv(i,e);if(!t)return e;let n=qd(t,i);return Bs(n,n.next),Bs(t,t.next)}function Yv(i,e){let t=e,n=-1/0,s,o=i.x,r=i.y;do{if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=o&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===o))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,f;t=s;do o>=t.x&&t.x>=c&&o!==t.x&&gr(r<l?o:n,r,c,l,r<l?n:o,r,t.x,t.y)&&(f=Math.abs(r-t.y)/(o-t.x),So(t,i)&&(f<h||f===h&&(t.x>s.x||t.x===s.x&&qv(s,t)))&&(s=t,h=f)),t=t.next;while(t!==a);return s}function qv(i,e){return Jt(i.prev,i,e.prev)<0&&Jt(e.next,i,i.next)<0}function Zv(i,e,t,n){let s=i;do s.z===0&&(s.z=V0(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Kv(s)}function Kv(i){let e,t,n,s,o,r,a,c,l=1;do{for(t=i,i=null,o=null,r=0;t;){for(r++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,c--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;t=n}o.nextZ=null,l*=2}while(r>1);return i}function V0(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Jv(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function gr(i,e,t,n,s,o,r,a){return(s-r)*(e-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(t-r)*(e-a)&&(t-r)*(o-a)>=(s-r)*(n-a)}function jv(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Qv(i,e)&&(So(i,e)&&So(e,i)&&$v(i,e)&&(Jt(i.prev,i,e.prev)||Jt(i,e.prev,e))||xl(i,e)&&Jt(i.prev,i,i.next)>0&&Jt(e.prev,e,e.next)>0)}function Jt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function xl(i,e){return i.x===e.x&&i.y===e.y}function Yd(i,e,t,n){let s=Ra(Jt(i,e,t)),o=Ra(Jt(i,e,n)),r=Ra(Jt(t,n,i)),a=Ra(Jt(t,n,e));return!!(s!==o&&r!==a||s===0&&wa(i,t,e)||o===0&&wa(i,n,e)||r===0&&wa(t,i,n)||a===0&&wa(t,e,n))}function wa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ra(i){return i>0?1:i<0?-1:0}function Qv(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Yd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function So(i,e){return Jt(i.prev,i,i.next)<0?Jt(i,e,i.next)>=0&&Jt(i,i.prev,e)>=0:Jt(i,e,i.prev)<0||Jt(i,i.next,e)<0}function $v(i,e){let t=i,n=!1,s=(i.x+e.x)/2,o=(i.y+e.y)/2;do t.y>o!=t.next.y>o&&t.next.y!==t.y&&s<(t.next.x-t.x)*(o-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function qd(i,e){let t=new W0(i.i,i.x,i.y),n=new W0(e.i,e.x,e.y),s=i.next,o=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,o.next=n,n.prev=o,n}function ud(i,e,t,n){let s=new W0(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function To(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function W0(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ex(i,e,t,n){let s=0;for(let o=e,r=t-n;o<t;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}function pd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function md(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function nx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let o=i[n];t.shapes.push(o.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function ix(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}function Aa(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function sx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function xd(){return performance.now()}function Md(i,e){return i.distance-e.distance}function sh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let o=i.children;for(let r=0,a=o.length;r<a;r++)sh(o[r],e,t,!0)}}var rh,Vs,Ws,Gp,cf,Vp,Ed,oh,Xi,vi,Sn,_t,dn,Un,Tn,hf,ff,ah,si,Wp,Xp,Yp,qp,Lr,Zp,Kp,Jp,Uc,Oc,pl,jp,ml,Qp,$p,em,tm,nm,im,Hc,zc,Bc,br,kc,Fc,Gc,Vc,Sd,sm,rm,cs,lh,ch,hh,Ao,om,fh,dh,Td,Mr,Er,uo,Wc,gl,un,ri,Xc,on,am,jo,En,$l,Yi,xi,_d,wd,po,uh,Us,yi,tn,ph,mh,fs,Rd,Ad,Cd,Bn,Pd,Id,yr,ds,Dd,gh,Ld,yh,vh,Ca,Pa,Ia,Da,Yc,qc,Zc,Kc,Jc,jc,Qc,$c,e0,t0,n0,i0,s0,r0,o0,a0,l0,c0,h0,f0,d0,La,u0,p0,Nd,m0,g0,y0,Ua,v0,ec,df,uf,pf,lm,cm,xh,hm,Fn,Nn,ys,bh,yl,Oa,kt,Ha,za,js,mf,fm,dm,um,Ud,pm,mm,gm,ym,x0,gf,qi,Ba,Zi,Dn,yf,ao,Sr,Co,de,ut,tc,vf,xf,bf,Jr,zm,Tt,Qs,b0,Bm,Fa,km,Rn,At,M0,Xt,Ga,E0,_n,_,sc,Mf,Ki,ki,ui,Qo,$s,er,tr,ns,is,Rs,jr,$o,ea,As,Fm,Qr,oc,Os,Fi,ac,ta,ss,lc,na,cc,us,nt,nr,pi,Gm,Vm,rs,ia,Zn,Ef,Sf,Gn,mo,Wm,Tf,ir,Gi,sa,$r,Xm,Ym,_f,wf,Rf,Af,qm,sr,hc,an,mi,Vi,fc,Wi,rr,or,Cf,dc,uc,pc,mc,gc,yc,ls,Hd,os,ra,Ue,Ln,Zm,bi,St,sn,oa,qt,Va,Wa,lt,Km,ii,xc,ar,Kn,eo,Mn,It,Pf,Cs,aa,If,la,ca,ha,bc,fa,Df,da,X,be,ln,Qm,$m,ct,Xa,as,Lf,Nf,fn,lr,cr,S0,Ya,T0,Mc,eg,tg,Jn,Ps,pa,go,rt,ig,sg,rg,og,ag,lg,cg,hg,fg,dg,ug,pg,mg,gg,yg,vg,xg,bg,Mg,Eg,Sg,Tg,_g,wg,Rg,Ag,Cg,Pg,Ig,Dg,Lg,Ng,Ug,Og,Hg,zg,Bg,kg,Fg,Gg,Vg,Wg,Xg,Yg,qg,Zg,Kg,Jg,jg,Qg,$g,e1,t1,n1,i1,s1,r1,o1,a1,l1,c1,h1,f1,d1,u1,p1,m1,g1,y1,v1,x1,b1,M1,E1,S1,T1,_1,w1,R1,A1,C1,P1,I1,D1,L1,N1,U1,O1,H1,z1,B1,k1,F1,G1,V1,W1,X1,Y1,q1,Z1,K1,J1,j1,Q1,$1,e2,t2,n2,i2,s2,r2,o2,a2,l2,c2,h2,f2,d2,u2,p2,m2,g2,y2,v2,x2,b2,M2,E2,S2,T2,_2,w2,R2,A2,C2,P2,I2,D2,L2,N2,U2,dt,Fe,Di,ma,Is,O2,_r,mr,Uf,Ns,Ec,Of,Sc,Tc,_c,wc,Ls,hr,Hf,wr,Rr,kd,Ff,Fd,Gd,Vd,Gf,Vf,Wf,Xf,Yf,_0,w0,R0,Rc,xr,By,ky,ya,Ky,Jy,Qy,ov,C0,P0,uv,I0,D0,yv,vv,bv,L0,tt,_v,co,wv,Rv,N0,U0,Ds,Av,qa,Za,Ka,Ja,Hn,yo,vo,fr,to,dr,ur,pr,no,Wd,va,io,xa,sd,Ac,rd,ja,ps,xo,Qa,$a,od,so,Ma,Cc,ad,O0,ld,cd,el,bo,hd,H0,Sa,Ta,Hs,Ar,oi,Mo,z0,_a,Pc,Ic,Dc,An,tl,B0,nl,k0,il,sl,rl,ol,F0,zs,G0,jn,ms,Xe,Qn,Ni,zv,hs,_o,tx,Cr,ht,gt,Vn,al,Nt,ai,ll,Pr,X0,Y0,q0,Mi,ks,Z0,K0,J0,cl,Fs,j0,Q0,rx,$0,Ir,hl,Lc,gd,yd,wo,eh,fl,vd,ro,Nc,th,Gs,nh,gs,Dr,Th,ox,_h,ax,lx,cx,hx,fx,dx,ux,ih,Yt,dM,bd,dl,Ro,ul,Ct=bt(()=>{rh="169",Vs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ws={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Gp=0,cf=1,Vp=2,Ed=1,oh=2,Xi=3,vi=0,Sn=1,_t=2,dn=0,Un=1,Tn=2,hf=3,ff=4,ah=5,si=100,Wp=101,Xp=102,Yp=103,qp=104,Lr=200,Zp=201,Kp=202,Jp=203,Uc=204,Oc=205,pl=206,jp=207,ml=208,Qp=209,$p=210,em=211,tm=212,nm=213,im=214,Hc=0,zc=1,Bc=2,br=3,kc=4,Fc=5,Gc=6,Vc=7,Sd=0,sm=1,rm=2,cs=0,lh=1,ch=2,hh=3,Ao=4,om=5,fh=6,dh=7,Td=300,Mr=301,Er=302,uo=303,Wc=304,gl=306,un=1e3,ri=1001,Xc=1002,on=1003,am=1004,jo=1005,En=1006,$l=1007,Yi=1008,xi=1009,_d=1010,wd=1011,po=1012,uh=1013,Us=1014,yi=1015,tn=1016,ph=1017,mh=1018,fs=1020,Rd=35902,Ad=1021,Cd=1022,Bn=1023,Pd=1024,Id=1025,yr=1026,ds=1027,Dd=1028,gh=1029,Ld=1030,yh=1031,vh=1033,Ca=33776,Pa=33777,Ia=33778,Da=33779,Yc=35840,qc=35841,Zc=35842,Kc=35843,Jc=36196,jc=37492,Qc=37496,$c=37808,e0=37809,t0=37810,n0=37811,i0=37812,s0=37813,r0=37814,o0=37815,a0=37816,l0=37817,c0=37818,h0=37819,f0=37820,d0=37821,La=36492,u0=36494,p0=36495,Nd=36283,m0=36284,g0=36285,y0=36286,Ua=2300,v0=2301,ec=2302,df=2400,uf=2401,pf=2402,lm=3200,cm=3201,xh=0,hm=1,Fn="",Nn="srgb",ys="srgb-linear",bh="display-p3",yl="display-p3-linear",Oa="linear",kt="srgb",Ha="rec709",za="p3",js=7680,mf=519,fm=512,dm=513,um=514,Ud=515,pm=516,mm=517,gm=518,ym=519,x0=35044,gf="300 es",qi=2e3,Ba=2001,Zi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,e);e.target=null}}},Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yf=1234567,ao=Math.PI/180,Sr=180/Math.PI;Co={DEG2RAD:ao,RAD2DEG:Sr,generateUUID:Li,clamp:rn,euclideanModulo:Mh,mapLinear:vm,inverseLerp:xm,lerp:lo,damp:bm,pingpong:Mm,smoothstep:Em,smootherstep:Sm,randInt:Tm,randFloat:_m,randFloatSpread:wm,seededRandom:Rm,degToRad:Am,radToDeg:Cm,isPowerOfTwo:Pm,ceilPowerOfTwo:Im,floorPowerOfTwo:Dm,setQuaternionFromProperEuler:Lm,normalize:Lt,denormalize:gi},de=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),o=this.x-e.x,r=this.y-e.y;return this.x=o*n-r*s+e.x,this.y=o*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ut=class i{constructor(e,t,n,s,o,r,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,r,a,c,l)}set(e,t,n,s,o,r,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=o,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],d=n[2],u=n[5],p=n[8],g=s[0],m=s[3],y=s[6],x=s[1],v=s[4],M=s[7],P=s[2],T=s[5],R=s[8];return o[0]=r*g+a*x+c*P,o[3]=r*m+a*v+c*T,o[6]=r*y+a*M+c*R,o[1]=l*g+h*x+f*P,o[4]=l*m+h*v+f*T,o[7]=l*y+h*M+f*R,o[2]=d*g+u*x+p*P,o[5]=d*m+u*v+p*T,o[8]=d*y+u*M+p*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*r*h-t*a*l-n*o*h+n*a*c+s*o*l-s*r*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=h*r-a*l,d=a*c-h*o,u=l*o-r*c,p=t*f+n*d+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=f*g,e[1]=(s*l-h*n)*g,e[2]=(a*n-s*r)*g,e[3]=d*g,e[4]=(h*t-s*c)*g,e[5]=(s*o-a*t)*g,e[6]=u*g,e[7]=(n*c-l*t)*g,e[8]=(r*t-n*o)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,o,r,a){let c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+e,-s*l,s*c,-s*(-l*r+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(tc.makeScale(e,t)),this}rotate(e){return this.premultiply(tc.makeRotation(-e)),this}translate(e,t){return this.premultiply(tc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},tc=new ut;vf={};xf=new ut().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),bf=new ut().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Jr={[ys]:{transfer:Oa,primaries:Ha,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[Nn]:{transfer:kt,primaries:Ha,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[yl]:{transfer:Oa,primaries:za,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(bf),fromReference:i=>i.applyMatrix3(xf)},[bh]:{transfer:kt,primaries:za,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(bf),fromReference:i=>i.applyMatrix3(xf).convertLinearToSRGB()}},zm=new Set([ys,yl]),Tt={enabled:!0,_workingColorSpace:ys,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!zm.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=Jr[e].toReference,s=Jr[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Jr[i].primaries},getTransfer:function(i){return i===Fn?Oa:Jr[i].transfer},getLuminanceCoefficients:function(i,e=this._workingColorSpace){return i.fromArray(Jr[e].luminanceCoefficients)}};b0=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Qs===void 0&&(Qs=ka("canvas")),Qs.width=e.width,Qs.height=e.height;let n=Qs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Qs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ka("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=vr(o[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(vr(t[n]/255)*255):t[n]=vr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Bm=0,Fa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=Li(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(ic(s[r].image)):o.push(ic(s[r]))}else o=ic(s);n.url=o}return t||(e.images[this.uuid]=n),n}};km=0,Rn=class i extends Zi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ri,s=ri,o=En,r=Yi,a=Bn,c=xi,l=i.DEFAULT_ANISOTROPY,h=Fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=Li(),this.name="",this.source=new Fa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Td)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case un:e.x=e.x-Math.floor(e.x);break;case ri:e.x=e.x<0?0:1;break;case Xc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case un:e.y=e.y-Math.floor(e.y);break;case ri:e.y=e.y<0?0:1;break;case Xc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=Td;Rn.DEFAULT_ANISOTROPY=1;At=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,o=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*o,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,o,c=e.elements,l=c[0],h=c[4],f=c[8],d=c[1],u=c[5],p=c[9],g=c[2],m=c[6],y=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+g)<.1&&Math.abs(p+m)<.1&&Math.abs(l+u+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,M=(u+1)/2,P=(y+1)/2,T=(h+d)/4,R=(f+g)/4,w=(p+m)/4;return v>M&&v>P?v<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(v),s=T/n,o=R/n):M>P?M<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(M),n=T/s,o=w/s):P<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(P),n=R/o,s=w/o),this.set(n,s,o,t),this}let x=Math.sqrt((m-p)*(m-p)+(f-g)*(f-g)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(f-g)/x,this.z=(d-h)/x,this.w=Math.acos((l+u+y-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},M0=class extends Zi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let o=new Rn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Fa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xt=class extends M0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ga=class extends Rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},E0=class extends Rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_n=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,o,r,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],d=o[r+0],u=o[r+1],p=o[r+2],g=o[r+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=u,e[t+2]=p,e[t+3]=g;return}if(f!==g||c!==d||l!==u||h!==p){let m=1-a,y=c*d+l*u+h*p+f*g,x=y>=0?1:-1,v=1-y*y;if(v>Number.EPSILON){let P=Math.sqrt(v),T=Math.atan2(P,y*x);m=Math.sin(m*T)/P,a=Math.sin(a*T)/P}let M=a*x;if(c=c*m+d*M,l=l*m+u*M,h=h*m+p*M,f=f*m+g*M,m===1-a){let P=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=P,l*=P,h*=P,f*=P}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,o,r){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=o[r],d=o[r+1],u=o[r+2],p=o[r+3];return e[t]=a*p+h*f+c*u-l*d,e[t+1]=c*p+h*d+l*f-a*u,e[t+2]=l*p+h*u+a*d-c*f,e[t+3]=h*p-a*f-c*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,o=e._z,r=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(o/2),d=c(n/2),u=c(s/2),p=c(o/2);switch(r){case"XYZ":this._x=d*h*f+l*u*p,this._y=l*u*f-d*h*p,this._z=l*h*p+d*u*f,this._w=l*h*f-d*u*p;break;case"YXZ":this._x=d*h*f+l*u*p,this._y=l*u*f-d*h*p,this._z=l*h*p-d*u*f,this._w=l*h*f+d*u*p;break;case"ZXY":this._x=d*h*f-l*u*p,this._y=l*u*f+d*h*p,this._z=l*h*p+d*u*f,this._w=l*h*f-d*u*p;break;case"ZYX":this._x=d*h*f-l*u*p,this._y=l*u*f+d*h*p,this._z=l*h*p-d*u*f,this._w=l*h*f+d*u*p;break;case"YZX":this._x=d*h*f+l*u*p,this._y=l*u*f+d*h*p,this._z=l*h*p-d*u*f,this._w=l*h*f-d*u*p;break;case"XZY":this._x=d*h*f-l*u*p,this._y=l*u*f-d*h*p,this._z=l*h*p+d*u*f,this._w=l*h*f+d*u*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],o=t[8],r=t[1],a=t[5],c=t[9],l=t[2],h=t[6],f=t[10],d=n+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-c)*u,this._y=(o-l)*u,this._z=(r-s)*u}else if(n>a&&n>f){let u=2*Math.sqrt(1+n-a-f);this._w=(h-c)/u,this._x=.25*u,this._y=(s+r)/u,this._z=(o+l)/u}else if(a>f){let u=2*Math.sqrt(1+a-n-f);this._w=(o-l)/u,this._x=(s+r)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+f-n-a);this._w=(r-s)/u,this._x=(o+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,o=e._z,r=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+r*a+s*l-o*c,this._y=s*h+r*c+o*a-n*l,this._z=o*h+r*l+n*c-s*a,this._w=r*h-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,o=this._z,r=this._w,a=r*e._w+n*e._x+s*e._y+o*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;let c=1-a*a;if(c<=Number.EPSILON){let u=1-t;return this._w=u*r+t*this._w,this._x=u*n+t*this._x,this._y=u*s+t*this._y,this._z=u*o+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=r*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=o*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},_=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6]*s,this.y=o[1]*t+o[4]*n+o[7]*s,this.z=o[2]*t+o[5]*n+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,o=e.elements,r=1/(o[3]*t+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*t+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*t+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,o=e.x,r=e.y,a=e.z,c=e.w,l=2*(r*s-a*n),h=2*(a*t-o*s),f=2*(o*n-r*t);return this.x=t+c*l+r*f-a*h,this.y=n+c*h+a*l-o*f,this.z=s+c*f+o*h-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s,this.y=o[1]*t+o[5]*n+o[9]*s,this.z=o[2]*t+o[6]*n+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,o=e.z,r=t.x,a=t.y,c=t.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return sc.copy(this).projectOnVector(e),this.sub(sc)}reflect(e){return this.sub(sc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sc=new _,Mf=new _n,Ki=class{constructor(e=new _(1/0,1/0,1/0),t=new _(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let o=n.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,ui):ui.fromBufferAttribute(o,r),ui.applyMatrix4(e.matrixWorld),this.expandByPoint(ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qo.copy(n.boundingBox)),Qo.applyMatrix4(e.matrixWorld),this.union(Qo)}let s=e.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ui),ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(jr),$o.subVectors(this.max,jr),$s.subVectors(e.a,jr),er.subVectors(e.b,jr),tr.subVectors(e.c,jr),ns.subVectors(er,$s),is.subVectors(tr,er),Rs.subVectors($s,tr);let t=[0,-ns.z,ns.y,0,-is.z,is.y,0,-Rs.z,Rs.y,ns.z,0,-ns.x,is.z,0,-is.x,Rs.z,0,-Rs.x,-ns.y,ns.x,0,-is.y,is.x,0,-Rs.y,Rs.x,0];return!rc(t,$s,er,tr,$o)||(t=[1,0,0,0,1,0,0,0,1],!rc(t,$s,er,tr,$o))?!1:(ea.crossVectors(ns,is),t=[ea.x,ea.y,ea.z],rc(t,$s,er,tr,$o))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ki=[new _,new _,new _,new _,new _,new _,new _,new _],ui=new _,Qo=new Ki,$s=new _,er=new _,tr=new _,ns=new _,is=new _,Rs=new _,jr=new _,$o=new _,ea=new _,As=new _;Fm=new Ki,Qr=new _,oc=new _,Os=class{constructor(e=new _,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Fm.setFromPoints(e).getCenter(n);let s=0;for(let o=0,r=e.length;o<r;o++)s=Math.max(s,n.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qr.subVectors(e,this.center);let t=Qr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Qr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(oc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qr.copy(e.center).add(oc)),this.expandByPoint(Qr.copy(e.center).sub(oc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Fi=new _,ac=new _,ta=new _,ss=new _,lc=new _,na=new _,cc=new _,us=class{constructor(e=new _,t=new _(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fi.copy(this.origin).addScaledVector(this.direction,t),Fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ac.copy(e).add(t).multiplyScalar(.5),ta.copy(t).sub(e).normalize(),ss.copy(this.origin).sub(ac);let o=e.distanceTo(t)*.5,r=-this.direction.dot(ta),a=ss.dot(this.direction),c=-ss.dot(ta),l=ss.lengthSq(),h=Math.abs(1-r*r),f,d,u,p;if(h>0)if(f=r*c-a,d=r*a-c,p=o*h,f>=0)if(d>=-p)if(d<=p){let g=1/h;f*=g,d*=g,u=f*(f+r*d+2*a)+d*(r*f+d+2*c)+l}else d=o,f=Math.max(0,-(r*d+a)),u=-f*f+d*(d+2*c)+l;else d=-o,f=Math.max(0,-(r*d+a)),u=-f*f+d*(d+2*c)+l;else d<=-p?(f=Math.max(0,-(-r*o+a)),d=f>0?-o:Math.min(Math.max(-o,-c),o),u=-f*f+d*(d+2*c)+l):d<=p?(f=0,d=Math.min(Math.max(-o,-c),o),u=d*(d+2*c)+l):(f=Math.max(0,-(r*o+a)),d=f>0?o:Math.min(Math.max(-o,-c),o),u=-f*f+d*(d+2*c)+l);else d=r>0?-o:o,f=Math.max(0,-(r*d+a)),u=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ac).addScaledVector(ta,d),u}intersectSphere(e,t){Fi.subVectors(e.center,this.origin);let n=Fi.dot(this.direction),s=Fi.dot(Fi)-n*n,o=e.radius*e.radius;if(s>o)return null;let r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,o,r,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(o=(e.min.y-d.y)*h,r=(e.max.y-d.y)*h):(o=(e.max.y-d.y)*h,r=(e.min.y-d.y)*h),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),f>=0?(a=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,t,n,s,o){lc.subVectors(t,e),na.subVectors(n,e),cc.crossVectors(lc,na);let r=this.direction.dot(cc),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;ss.subVectors(this.origin,e);let c=a*this.direction.dot(na.crossVectors(ss,na));if(c<0)return null;let l=a*this.direction.dot(lc.cross(ss));if(l<0||c+l>r)return null;let h=-a*ss.dot(cc);return h<0?null:this.at(h/r,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nt=class i{constructor(e,t,n,s,o,r,a,c,l,h,f,d,u,p,g,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,r,a,c,l,h,f,d,u,p,g,m)}set(e,t,n,s,o,r,a,c,l,h,f,d,u,p,g,m){let y=this.elements;return y[0]=e,y[4]=t,y[8]=n,y[12]=s,y[1]=o,y[5]=r,y[9]=a,y[13]=c,y[2]=l,y[6]=h,y[10]=f,y[14]=d,y[3]=u,y[7]=p,y[11]=g,y[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/nr.setFromMatrixColumn(e,0).length(),o=1/nr.setFromMatrixColumn(e,1).length(),r=1/nr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*o,t[5]=n[5]*o,t[6]=n[6]*o,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,o=e.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(o),f=Math.sin(o);if(e.order==="XYZ"){let d=r*h,u=r*f,p=a*h,g=a*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=u+p*l,t[5]=d-g*l,t[9]=-a*c,t[2]=g-d*l,t[6]=p+u*l,t[10]=r*c}else if(e.order==="YXZ"){let d=c*h,u=c*f,p=l*h,g=l*f;t[0]=d+g*a,t[4]=p*a-u,t[8]=r*l,t[1]=r*f,t[5]=r*h,t[9]=-a,t[2]=u*a-p,t[6]=g+d*a,t[10]=r*c}else if(e.order==="ZXY"){let d=c*h,u=c*f,p=l*h,g=l*f;t[0]=d-g*a,t[4]=-r*f,t[8]=p+u*a,t[1]=u+p*a,t[5]=r*h,t[9]=g-d*a,t[2]=-r*l,t[6]=a,t[10]=r*c}else if(e.order==="ZYX"){let d=r*h,u=r*f,p=a*h,g=a*f;t[0]=c*h,t[4]=p*l-u,t[8]=d*l+g,t[1]=c*f,t[5]=g*l+d,t[9]=u*l-p,t[2]=-l,t[6]=a*c,t[10]=r*c}else if(e.order==="YZX"){let d=r*c,u=r*l,p=a*c,g=a*l;t[0]=c*h,t[4]=g-d*f,t[8]=p*f+u,t[1]=f,t[5]=r*h,t[9]=-a*h,t[2]=-l*h,t[6]=u*f+p,t[10]=d-g*f}else if(e.order==="XZY"){let d=r*c,u=r*l,p=a*c,g=a*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=d*f+g,t[5]=r*h,t[9]=u*f-p,t[2]=p*f-u,t[6]=a*h,t[10]=g*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gm,e,Vm)}lookAt(e,t,n){let s=this.elements;return Zn.subVectors(e,t),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),rs.crossVectors(n,Zn),rs.lengthSq()===0&&(Math.abs(n.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),rs.crossVectors(n,Zn)),rs.normalize(),ia.crossVectors(Zn,rs),s[0]=rs.x,s[4]=ia.x,s[8]=Zn.x,s[1]=rs.y,s[5]=ia.y,s[9]=Zn.y,s[2]=rs.z,s[6]=ia.z,s[10]=Zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],d=n[9],u=n[13],p=n[2],g=n[6],m=n[10],y=n[14],x=n[3],v=n[7],M=n[11],P=n[15],T=s[0],R=s[4],w=s[8],I=s[12],b=s[1],E=s[5],H=s[9],U=s[13],z=s[2],C=s[6],N=s[10],O=s[14],B=s[3],q=s[7],F=s[11],oe=s[15];return o[0]=r*T+a*b+c*z+l*B,o[4]=r*R+a*E+c*C+l*q,o[8]=r*w+a*H+c*N+l*F,o[12]=r*I+a*U+c*O+l*oe,o[1]=h*T+f*b+d*z+u*B,o[5]=h*R+f*E+d*C+u*q,o[9]=h*w+f*H+d*N+u*F,o[13]=h*I+f*U+d*O+u*oe,o[2]=p*T+g*b+m*z+y*B,o[6]=p*R+g*E+m*C+y*q,o[10]=p*w+g*H+m*N+y*F,o[14]=p*I+g*U+m*O+y*oe,o[3]=x*T+v*b+M*z+P*B,o[7]=x*R+v*E+M*C+P*q,o[11]=x*w+v*H+M*N+P*F,o[15]=x*I+v*U+M*O+P*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],o=e[12],r=e[1],a=e[5],c=e[9],l=e[13],h=e[2],f=e[6],d=e[10],u=e[14],p=e[3],g=e[7],m=e[11],y=e[15];return p*(+o*c*f-s*l*f-o*a*d+n*l*d+s*a*u-n*c*u)+g*(+t*c*u-t*l*d+o*r*d-s*r*u+s*l*h-o*c*h)+m*(+t*l*f-t*a*u-o*r*f+n*r*u+o*a*h-n*l*h)+y*(-s*a*h-t*c*f+t*a*d+s*r*f-n*r*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=e[9],d=e[10],u=e[11],p=e[12],g=e[13],m=e[14],y=e[15],x=f*m*l-g*d*l+g*c*u-a*m*u-f*c*y+a*d*y,v=p*d*l-h*m*l-p*c*u+r*m*u+h*c*y-r*d*y,M=h*g*l-p*f*l+p*a*u-r*g*u-h*a*y+r*f*y,P=p*f*c-h*g*c-p*a*d+r*g*d+h*a*m-r*f*m,T=t*x+n*v+s*M+o*P;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/T;return e[0]=x*R,e[1]=(g*d*o-f*m*o-g*s*u+n*m*u+f*s*y-n*d*y)*R,e[2]=(a*m*o-g*c*o+g*s*l-n*m*l-a*s*y+n*c*y)*R,e[3]=(f*c*o-a*d*o-f*s*l+n*d*l+a*s*u-n*c*u)*R,e[4]=v*R,e[5]=(h*m*o-p*d*o+p*s*u-t*m*u-h*s*y+t*d*y)*R,e[6]=(p*c*o-r*m*o-p*s*l+t*m*l+r*s*y-t*c*y)*R,e[7]=(r*d*o-h*c*o+h*s*l-t*d*l-r*s*u+t*c*u)*R,e[8]=M*R,e[9]=(p*f*o-h*g*o-p*n*u+t*g*u+h*n*y-t*f*y)*R,e[10]=(r*g*o-p*a*o+p*n*l-t*g*l-r*n*y+t*a*y)*R,e[11]=(h*a*o-r*f*o-h*n*l+t*f*l+r*n*u-t*a*u)*R,e[12]=P*R,e[13]=(h*g*s-p*f*s+p*n*d-t*g*d-h*n*m+t*f*m)*R,e[14]=(p*a*s-r*g*s-p*n*c+t*g*c+r*n*m-t*a*m)*R,e[15]=(r*f*s-h*a*s+h*n*c-t*f*c-r*n*d+t*a*d)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,o=e.z;return t[0]*=n,t[4]*=s,t[8]*=o,t[1]*=n,t[5]*=s,t[9]*=o,t[2]*=n,t[6]*=s,t[10]*=o,t[3]*=n,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),o=1-n,r=e.x,a=e.y,c=e.z,l=o*r,h=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*r,0,l*c-s*a,h*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,o,r){return this.set(1,n,o,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,o=t._x,r=t._y,a=t._z,c=t._w,l=o+o,h=r+r,f=a+a,d=o*l,u=o*h,p=o*f,g=r*h,m=r*f,y=a*f,x=c*l,v=c*h,M=c*f,P=n.x,T=n.y,R=n.z;return s[0]=(1-(g+y))*P,s[1]=(u+M)*P,s[2]=(p-v)*P,s[3]=0,s[4]=(u-M)*T,s[5]=(1-(d+y))*T,s[6]=(m+x)*T,s[7]=0,s[8]=(p+v)*R,s[9]=(m-x)*R,s[10]=(1-(d+g))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,o=nr.set(s[0],s[1],s[2]).length(),r=nr.set(s[4],s[5],s[6]).length(),a=nr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),e.x=s[12],e.y=s[13],e.z=s[14],pi.copy(this);let l=1/o,h=1/r,f=1/a;return pi.elements[0]*=l,pi.elements[1]*=l,pi.elements[2]*=l,pi.elements[4]*=h,pi.elements[5]*=h,pi.elements[6]*=h,pi.elements[8]*=f,pi.elements[9]*=f,pi.elements[10]*=f,t.setFromRotationMatrix(pi),n.x=o,n.y=r,n.z=a,this}makePerspective(e,t,n,s,o,r,a=qi){let c=this.elements,l=2*o/(t-e),h=2*o/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),u,p;if(a===qi)u=-(r+o)/(r-o),p=-2*r*o/(r-o);else if(a===Ba)u=-r/(r-o),p=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,o,r,a=qi){let c=this.elements,l=1/(t-e),h=1/(n-s),f=1/(r-o),d=(t+e)*l,u=(n+s)*h,p,g;if(a===qi)p=(r+o)*f,g=-2*f;else if(a===Ba)p=o*f,g=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=g,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},nr=new _,pi=new nt,Gm=new _(0,0,0),Vm=new _(1,1,1),rs=new _,ia=new _,Zn=new _,Ef=new nt,Sf=new _n,Gn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(rn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-rn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,o),this._z=0);break;case"ZXY":this._x=Math.asin(rn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-rn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(rn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,o)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-rn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ef.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ef,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sf.setFromEuler(this),this.setFromQuaternion(Sf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";mo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Wm=0,Tf=new _,ir=new _n,Gi=new nt,sa=new _,$r=new _,Xm=new _,Ym=new _n,_f=new _(1,0,0),wf=new _(0,1,0),Rf=new _(0,0,1),Af={type:"added"},qm={type:"removed"},sr={type:"childadded",child:null},hc={type:"childremoved",child:null},an=class i extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new _,t=new Gn,n=new _n,s=new _(1,1,1);function o(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new nt},normalMatrix:{value:new ut}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.multiply(ir),this}rotateOnWorldAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.premultiply(ir),this}rotateX(e){return this.rotateOnAxis(_f,e)}rotateY(e){return this.rotateOnAxis(wf,e)}rotateZ(e){return this.rotateOnAxis(Rf,e)}translateOnAxis(e,t){return Tf.copy(e).applyQuaternion(this.quaternion),this.position.add(Tf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_f,e)}translateY(e){return this.translateOnAxis(wf,e)}translateZ(e){return this.translateOnAxis(Rf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?sa.copy(e):sa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),$r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt($r,sa,this.up):Gi.lookAt(sa,$r,this.up),this.quaternion.setFromRotationMatrix(Gi),s&&(Gi.extractRotation(s.matrixWorld),ir.setFromRotationMatrix(Gi),this.quaternion.premultiply(ir.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Af),sr.child=e,this.dispatchEvent(sr),sr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qm),hc.child=e,this.dispatchEvent(hc),hc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Af),sr.child=e,this.dispatchEvent(sr),sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,e,Xm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,Ym,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];o(e.shapes,f)}else o(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(e.materials,this.material[c]));s.material=a}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(o(e.animations,c))}}if(t){let a=r(e.geometries),c=r(e.materials),l=r(e.textures),h=r(e.images),f=r(e.shapes),d=r(e.skeletons),u=r(e.animations),p=r(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=s,n;function r(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};an.DEFAULT_UP=new _(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;mi=new _,Vi=new _,fc=new _,Wi=new _,rr=new _,or=new _,Cf=new _,dc=new _,uc=new _,pc=new _,mc=new At,gc=new At,yc=new At,ls=class i{constructor(e=new _,t=new _,n=new _){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),mi.subVectors(e,t),s.cross(mi);let o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,n,s,o){mi.subVectors(s,t),Vi.subVectors(n,t),fc.subVectors(e,t);let r=mi.dot(mi),a=mi.dot(Vi),c=mi.dot(fc),l=Vi.dot(Vi),h=Vi.dot(fc),f=r*l-a*a;if(f===0)return o.set(0,0,0),null;let d=1/f,u=(l*c-a*h)*d,p=(r*h-a*c)*d;return o.set(1-u-p,p,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(e,t,n,s,o,r,a,c){return this.getBarycoord(e,t,n,s,Wi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,Wi.x),c.addScaledVector(r,Wi.y),c.addScaledVector(a,Wi.z),c)}static getInterpolatedAttribute(e,t,n,s,o,r){return mc.setScalar(0),gc.setScalar(0),yc.setScalar(0),mc.fromBufferAttribute(e,t),gc.fromBufferAttribute(e,n),yc.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(mc,o.x),r.addScaledVector(gc,o.y),r.addScaledVector(yc,o.z),r}static isFrontFacing(e,t,n,s){return mi.subVectors(n,t),Vi.subVectors(e,t),mi.cross(Vi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),mi.cross(Vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,o){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,o)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,o=this.c,r,a;rr.subVectors(s,n),or.subVectors(o,n),dc.subVectors(e,n);let c=rr.dot(dc),l=or.dot(dc);if(c<=0&&l<=0)return t.copy(n);uc.subVectors(e,s);let h=rr.dot(uc),f=or.dot(uc);if(h>=0&&f<=h)return t.copy(s);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return r=c/(c-h),t.copy(n).addScaledVector(rr,r);pc.subVectors(e,o);let u=rr.dot(pc),p=or.dot(pc);if(p>=0&&u<=p)return t.copy(o);let g=u*l-c*p;if(g<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(or,a);let m=h*p-u*f;if(m<=0&&f-h>=0&&u-p>=0)return Cf.subVectors(o,s),a=(f-h)/(f-h+(u-p)),t.copy(s).addScaledVector(Cf,a);let y=1/(m+g+d);return r=g*y,a=d*y,t.copy(n).addScaledVector(rr,r).addScaledVector(or,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Hd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},os={h:0,s:0,l:0},ra={h:0,s:0,l:0};Ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Tt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Tt.workingColorSpace){if(e=Mh(e,1),t=rn(t,0,1),n=rn(n,0,1),t===0)this.r=this.g=this.b=n;else{let o=n<=.5?n*(1+t):n+t-n*t,r=2*n-o;this.r=vc(r,o,e+1/3),this.g=vc(r,o,e),this.b=vc(r,o,e-1/3)}return Tt.toWorkingColorSpace(this,s),this}setStyle(e,t=Nn){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nn){let n=Hd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vr(e.r),this.g=vr(e.g),this.b=vr(e.b),this}copyLinearToSRGB(e){return this.r=nc(e.r),this.g=nc(e.g),this.b=nc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nn){return Tt.fromWorkingColorSpace(Ln.copy(this),e),Math.round(rn(Ln.r*255,0,255))*65536+Math.round(rn(Ln.g*255,0,255))*256+Math.round(rn(Ln.b*255,0,255))}getHexString(e=Nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Tt.workingColorSpace){Tt.fromWorkingColorSpace(Ln.copy(this),t);let n=Ln.r,s=Ln.g,o=Ln.b,r=Math.max(n,s,o),a=Math.min(n,s,o),c,l,h=(a+r)/2;if(a===r)c=0,l=0;else{let f=r-a;switch(l=h<=.5?f/(r+a):f/(2-r-a),r){case n:c=(s-o)/f+(s<o?6:0);break;case s:c=(o-n)/f+2;break;case o:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Tt.workingColorSpace){return Tt.fromWorkingColorSpace(Ln.copy(this),t),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=Nn){Tt.fromWorkingColorSpace(Ln.copy(this),e);let t=Ln.r,n=Ln.g,s=Ln.b;return e!==Nn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(os),this.setHSL(os.h+e,os.s+t,os.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(os),e.getHSL(ra);let n=lo(os.h,ra.h,t),s=lo(os.s,ra.s,t),o=lo(os.l,ra.l,t);return this.setHSL(n,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*n+o[6]*s,this.g=o[1]*t+o[4]*n+o[7]*s,this.b=o[2]*t+o[5]*n+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new Ue;Ue.NAMES=Hd;Zm=0,bi=class extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=Li(),this.name="",this.type="Material",this.blending=Un,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uc,this.blendDst=Oc,this.blendEquation=si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=js,this.stencilZFail=js,this.stencilZPass=js,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Un&&(n.blending=this.blending),this.side!==vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Uc&&(n.blendSrc=this.blendSrc),this.blendDst!==Oc&&(n.blendDst=this.blendDst),this.blendEquation!==si&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==br&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==js&&(n.stencilFail=this.stencilFail),this.stencilZFail!==js&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==js&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){let r=[];for(let a in o){let c=o[a];delete c.metadata,r.push(c)}return r}if(t){let o=s(e.textures),r=s(e.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=t[o].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},St=class extends bi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=Sd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},sn=new _,oa=new de,qt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=x0,this.updateRanges=[],this.gpuType=yi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)oa.fromBufferAttribute(this,t),oa.applyMatrix3(e),this.setXY(t,oa.x,oa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=gi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Lt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=gi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=gi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=gi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=gi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),s=Lt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,o){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),s=Lt(s,this.array),o=Lt(o,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==x0&&(e.usage=this.usage),e}},Va=class extends qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Wa=class extends qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},lt=class extends qt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Km=0,ii=new nt,xc=new an,ar=new _,Kn=new Ki,eo=new Ki,Mn=new _,It=class i extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Od(e)?Wa:Va)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let o=new ut().getNormalMatrix(e);n.applyNormalMatrix(o),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,n){return ii.makeTranslation(e,t,n),this.applyMatrix4(ii),this}scale(e,t,n){return ii.makeScale(e,t,n),this.applyMatrix4(ii),this}lookAt(e){return xc.lookAt(e),xc.updateMatrix(),this.applyMatrix4(xc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ar).negate(),this.translate(ar.x,ar.y,ar.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let o=e[n];t.push(o.x,o.y,o.z||0)}return this.setAttribute("position",new lt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ki);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new _(-1/0,-1/0,-1/0),new _(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let o=t[n];Kn.setFromBufferAttribute(o),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Os);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new _,1/0);return}if(e){let n=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let o=0,r=t.length;o<r;o++){let a=t[o];eo.setFromBufferAttribute(a),this.morphTargetsRelative?(Mn.addVectors(Kn.min,eo.min),Kn.expandByPoint(Mn),Mn.addVectors(Kn.max,eo.max),Kn.expandByPoint(Mn)):(Kn.expandByPoint(eo.min),Kn.expandByPoint(eo.max))}Kn.getCenter(n);let s=0;for(let o=0,r=e.count;o<r;o++)Mn.fromBufferAttribute(e,o),s=Math.max(s,n.distanceToSquared(Mn));if(t)for(let o=0,r=t.length;o<r;o++){let a=t[o],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Mn.fromBufferAttribute(a,l),c&&(ar.fromBufferAttribute(e,l),Mn.add(ar)),s=Math.max(s,n.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qt(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),a=[],c=[];for(let w=0;w<n.count;w++)a[w]=new _,c[w]=new _;let l=new _,h=new _,f=new _,d=new de,u=new de,p=new de,g=new _,m=new _;function y(w,I,b){l.fromBufferAttribute(n,w),h.fromBufferAttribute(n,I),f.fromBufferAttribute(n,b),d.fromBufferAttribute(o,w),u.fromBufferAttribute(o,I),p.fromBufferAttribute(o,b),h.sub(l),f.sub(l),u.sub(d),p.sub(d);let E=1/(u.x*p.y-p.x*u.y);isFinite(E)&&(g.copy(h).multiplyScalar(p.y).addScaledVector(f,-u.y).multiplyScalar(E),m.copy(f).multiplyScalar(u.x).addScaledVector(h,-p.x).multiplyScalar(E),a[w].add(g),a[I].add(g),a[b].add(g),c[w].add(m),c[I].add(m),c[b].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let w=0,I=x.length;w<I;++w){let b=x[w],E=b.start,H=b.count;for(let U=E,z=E+H;U<z;U+=3)y(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let v=new _,M=new _,P=new _,T=new _;function R(w){P.fromBufferAttribute(s,w),T.copy(P);let I=a[w];v.copy(I),v.sub(P.multiplyScalar(P.dot(I))).normalize(),M.crossVectors(T,I);let E=M.dot(c[w])<0?-1:1;r.setXYZW(w,v.x,v.y,v.z,E)}for(let w=0,I=x.length;w<I;++w){let b=x[w],E=b.start,H=b.count;for(let U=E,z=E+H;U<z;U+=3)R(e.getX(U+0)),R(e.getX(U+1)),R(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new _,o=new _,r=new _,a=new _,c=new _,l=new _,h=new _,f=new _;if(e)for(let d=0,u=e.count;d<u;d+=3){let p=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,p),o.fromBufferAttribute(t,g),r.fromBufferAttribute(t,m),h.subVectors(r,o),f.subVectors(s,o),h.cross(f),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,u=t.count;d<u;d+=3)s.fromBufferAttribute(t,d+0),o.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),h.subVectors(r,o),f.subVectors(s,o),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Mn.fromBufferAttribute(e,t),Mn.normalize(),e.setXYZ(t,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,f=a.normalized,d=new l.constructor(c.length*h),u=0,p=0;for(let g=0,m=c.length;g<m;g++){a.isInterleavedBufferAttribute?u=c[g]*a.data.stride+a.offset:u=c[g]*h;for(let y=0;y<h;y++)d[p++]=l[u++]}return new qt(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let o=this.morphAttributes;for(let a in o){let c=[],l=o[a];for(let h=0,f=l.length;h<f;h++){let d=l[h],u=e(d,n);c.push(u)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,c=r.length;a<c;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},o=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let u=l[f];h.push(u.toJSON(e.data))}h.length>0&&(s[c]=h,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let o=e.morphAttributes;for(let l in o){let h=[],f=o[l];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,h=r.length;l<h;l++){let f=r[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pf=new nt,Cs=new us,aa=new Os,If=new _,la=new _,ca=new _,ha=new _,bc=new _,fa=new _,Df=new _,da=new _,X=class extends an{constructor(e=new It,t=new St){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(o&&a){fa.set(0,0,0);for(let c=0,l=o.length;c<l;c++){let h=a[c],f=o[c];h!==0&&(bc.fromBufferAttribute(f,e),r?fa.addScaledVector(bc,h):fa.addScaledVector(bc.sub(t),h))}t.add(fa)}return t}raycast(e,t){let n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(o),Cs.copy(e.ray).recast(e.near),!(aa.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(aa,If)===null||Cs.origin.distanceToSquared(If)>(e.far-e.near)**2))&&(Pf.copy(o).invert(),Cs.copy(e.ray).applyMatrix4(Pf),!(n.boundingBox!==null&&Cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Cs)))}_computeIntersections(e,t,n){let s,o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,h=o.attributes.uv1,f=o.attributes.normal,d=o.groups,u=o.drawRange;if(a!==null)if(Array.isArray(r))for(let p=0,g=d.length;p<g;p++){let m=d[p],y=r[m.materialIndex],x=Math.max(m.start,u.start),v=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let M=x,P=v;M<P;M+=3){let T=a.getX(M),R=a.getX(M+1),w=a.getX(M+2);s=ua(this,y,e,n,l,h,f,T,R,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,u.start),g=Math.min(a.count,u.start+u.count);for(let m=p,y=g;m<y;m+=3){let x=a.getX(m),v=a.getX(m+1),M=a.getX(m+2);s=ua(this,r,e,n,l,h,f,x,v,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let p=0,g=d.length;p<g;p++){let m=d[p],y=r[m.materialIndex],x=Math.max(m.start,u.start),v=Math.min(c.count,Math.min(m.start+m.count,u.start+u.count));for(let M=x,P=v;M<P;M+=3){let T=M,R=M+1,w=M+2;s=ua(this,y,e,n,l,h,f,T,R,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,u.start),g=Math.min(c.count,u.start+u.count);for(let m=p,y=g;m<y;m+=3){let x=m,v=m+1,M=m+2;s=ua(this,r,e,n,l,h,f,x,v,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};be=class i extends It{constructor(e=1,t=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};let a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);let c=[],l=[],h=[],f=[],d=0,u=0;p("z","y","x",-1,-1,n,t,e,r,o,0),p("z","y","x",1,-1,n,t,-e,r,o,1),p("x","z","y",1,1,e,n,t,s,r,2),p("x","z","y",1,-1,e,n,-t,s,r,3),p("x","y","z",1,-1,e,t,n,s,o,4),p("x","y","z",-1,-1,e,t,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(f,2));function p(g,m,y,x,v,M,P,T,R,w,I){let b=M/R,E=P/w,H=M/2,U=P/2,z=T/2,C=R+1,N=w+1,O=0,B=0,q=new _;for(let F=0;F<N;F++){let oe=F*E-U;for(let k=0;k<C;k++){let ae=k*b-H;q[g]=ae*x,q[m]=oe*v,q[y]=z,l.push(q.x,q.y,q.z),q[g]=0,q[m]=0,q[y]=T>0?1:-1,h.push(q.x,q.y,q.z),f.push(k/R),f.push(1-F/w),O+=1}}for(let F=0;F<w;F++)for(let oe=0;oe<R;oe++){let k=d+oe+C*F,ae=d+oe+C*(F+1),W=d+(oe+1)+C*(F+1),j=d+(oe+1)+C*F;c.push(k,ae,j),c.push(ae,W,j),B+=6}a.addGroup(u,B,I),u+=B,d+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};ln={clone:Tr,merge:zn},Qm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$m=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ct=class extends bi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qm,this.fragmentShader=$m,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Tr(e.uniforms),this.uniformsGroups=jm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Xa=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=qi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},as=new _,Lf=new de,Nf=new de,fn=class extends Xa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Sr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ao*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sr*2*Math.atan(Math.tan(ao*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(as.x,as.y).multiplyScalar(-e/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(as.x,as.y).multiplyScalar(-e/as.z)}getViewSize(e,t){return this.getViewBounds(e,Lf,Nf),t.subVectors(Nf,Lf)}setViewOffset(e,t,n,s,o,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ao*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,o=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,t-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}let a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},lr=-90,cr=1,S0=class extends an{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(lr,cr,e,t);s.layers=this.layers,this.add(s);let o=new fn(lr,cr,e,t);o.layers=this.layers,this.add(o);let r=new fn(lr,cr,e,t);r.layers=this.layers,this.add(r);let a=new fn(lr,cr,e,t);a.layers=this.layers,this.add(a);let c=new fn(lr,cr,e,t);c.layers=this.layers,this.add(c);let l=new fn(lr,cr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,o,r,a,c]=t;for(let l of t)this.remove(l);if(e===qi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ba)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,r,a,c,l,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,o),e.setRenderTarget(n,1,s),e.render(t,r),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(f,d,u),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ya=class extends Rn{constructor(e,t,n,s,o,r,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Mr,super(e,t,n,s,o,r,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},T0=class extends Xt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ya(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:En}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new be(5,5,5),o=new ct({name:"CubemapFromEquirect",uniforms:Tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:dn});o.uniforms.tEquirect.value=t;let r=new X(s,o),a=t.minFilter;return t.minFilter===Yi&&(t.minFilter=En),new S0(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,n,s){let o=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(o)}},Mc=new _,eg=new _,tg=new ut,Jn=class{constructor(e=new _(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Mc.subVectors(n,t).cross(eg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Mc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||tg.getNormalMatrix(e),s=this.coplanarPoint(Mc).applyMatrix4(e),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ps=new Os,pa=new _,go=class{constructor(e=new Jn,t=new Jn,n=new Jn,s=new Jn,o=new Jn,r=new Jn){this.planes=[e,t,n,s,o,r]}set(e,t,n,s,o,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=qi){let n=this.planes,s=e.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],h=s[5],f=s[6],d=s[7],u=s[8],p=s[9],g=s[10],m=s[11],y=s[12],x=s[13],v=s[14],M=s[15];if(n[0].setComponents(c-o,d-l,m-u,M-y).normalize(),n[1].setComponents(c+o,d+l,m+u,M+y).normalize(),n[2].setComponents(c+r,d+h,m+p,M+x).normalize(),n[3].setComponents(c-r,d-h,m-p,M-x).normalize(),n[4].setComponents(c-a,d-f,m-g,M-v).normalize(),t===qi)n[5].setComponents(c+a,d+f,m+g,M+v).normalize();else if(t===Ba)n[5].setComponents(a,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(e){return Ps.center.set(0,0,0),Ps.radius=.7071067811865476,Ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(pa.x=s.normal.x>0?e.max.x:e.min.x,pa.y=s.normal.y>0?e.max.y:e.min.y,pa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(pa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};rt=class i extends It{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let o=e/2,r=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=e/a,d=t/c,u=[],p=[],g=[],m=[];for(let y=0;y<h;y++){let x=y*d-r;for(let v=0;v<l;v++){let M=v*f-o;p.push(M,-x,0),g.push(0,0,1),m.push(v/a),m.push(1-y/c)}}for(let y=0;y<c;y++)for(let x=0;x<a;x++){let v=x+l*y,M=x+l*(y+1),P=x+1+l*(y+1),T=x+1+l*y;u.push(v,M,T),u.push(M,P,T)}this.setIndex(u),this.setAttribute("position",new lt(p,3)),this.setAttribute("normal",new lt(g,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ig=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sg=`#ifdef USE_ALPHAHASH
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
#endif`,rg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,og=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ag=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cg=`#ifdef USE_AOMAP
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
#endif`,hg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fg=`#ifdef USE_BATCHING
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
#endif`,dg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ug=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gg=`#ifdef USE_IRIDESCENCE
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
#endif`,yg=`#ifdef USE_BUMPMAP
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
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Eg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_g=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wg=`#define PI 3.141592653589793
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
} // validated`,Rg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ag=`vec3 transformedNormal = objectNormal;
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
#endif`,Cg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ig=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ng=`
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
}`,Ug=`#ifdef USE_ENVMAP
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
#endif`,Og=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hg=`#ifdef USE_ENVMAP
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
#endif`,zg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bg=`#ifdef USE_ENVMAP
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
#endif`,kg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wg=`#ifdef USE_GRADIENTMAP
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
}`,Xg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zg=`uniform bool receiveShadow;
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
#endif`,Kg=`#ifdef USE_ENVMAP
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
#endif`,Jg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,e1=`PhysicalMaterial material;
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
#endif`,t1=`struct PhysicalMaterial {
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
}`,n1=`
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
#endif`,i1=`#if defined( RE_IndirectDiffuse )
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
#endif`,s1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,r1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,o1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,c1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,h1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,f1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,d1=`#if defined( USE_POINTS_UV )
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
#endif`,u1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,p1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,m1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,g1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,y1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v1=`#ifdef USE_MORPHTARGETS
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
#endif`,x1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,M1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,E1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_1=`#ifdef USE_NORMALMAP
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
#endif`,w1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,R1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,A1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,C1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,P1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,I1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,D1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,L1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,N1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,U1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,O1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,H1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,z1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,B1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,F1=`float getShadowMask() {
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
}`,G1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,V1=`#ifdef USE_SKINNING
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
#endif`,W1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,X1=`#ifdef USE_SKINNING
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
#endif`,Y1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,q1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Z1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,K1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,J1=`#ifdef USE_TRANSMISSION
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
#endif`,j1=`#ifdef USE_TRANSMISSION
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
#endif`,Q1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,n2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,i2=`uniform sampler2D t2D;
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
}`,s2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,o2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l2=`#include <common>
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
}`,c2=`#if DEPTH_PACKING == 3200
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
}`,h2=`#define DISTANCE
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
}`,f2=`#define DISTANCE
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
}`,d2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,u2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p2=`uniform float scale;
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
}`,m2=`uniform vec3 diffuse;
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
}`,g2=`#include <common>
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
}`,y2=`uniform vec3 diffuse;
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
}`,v2=`#define LAMBERT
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
}`,x2=`#define LAMBERT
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
}`,b2=`#define MATCAP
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
}`,M2=`#define MATCAP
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
}`,E2=`#define NORMAL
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
}`,S2=`#define NORMAL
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
}`,T2=`#define PHONG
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
}`,_2=`#define PHONG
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
}`,w2=`#define STANDARD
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
}`,R2=`#define STANDARD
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
}`,A2=`#define TOON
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
}`,C2=`#define TOON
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
}`,P2=`uniform float size;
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
}`,I2=`uniform vec3 diffuse;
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
}`,D2=`#include <common>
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
}`,L2=`uniform vec3 color;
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
}`,N2=`uniform float rotation;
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
}`,U2=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:ig,alphahash_pars_fragment:sg,alphamap_fragment:rg,alphamap_pars_fragment:og,alphatest_fragment:ag,alphatest_pars_fragment:lg,aomap_fragment:cg,aomap_pars_fragment:hg,batching_pars_vertex:fg,batching_vertex:dg,begin_vertex:ug,beginnormal_vertex:pg,bsdfs:mg,iridescence_fragment:gg,bumpmap_pars_fragment:yg,clipping_planes_fragment:vg,clipping_planes_pars_fragment:xg,clipping_planes_pars_vertex:bg,clipping_planes_vertex:Mg,color_fragment:Eg,color_pars_fragment:Sg,color_pars_vertex:Tg,color_vertex:_g,common:wg,cube_uv_reflection_fragment:Rg,defaultnormal_vertex:Ag,displacementmap_pars_vertex:Cg,displacementmap_vertex:Pg,emissivemap_fragment:Ig,emissivemap_pars_fragment:Dg,colorspace_fragment:Lg,colorspace_pars_fragment:Ng,envmap_fragment:Ug,envmap_common_pars_fragment:Og,envmap_pars_fragment:Hg,envmap_pars_vertex:zg,envmap_physical_pars_fragment:Kg,envmap_vertex:Bg,fog_vertex:kg,fog_pars_vertex:Fg,fog_fragment:Gg,fog_pars_fragment:Vg,gradientmap_pars_fragment:Wg,lightmap_pars_fragment:Xg,lights_lambert_fragment:Yg,lights_lambert_pars_fragment:qg,lights_pars_begin:Zg,lights_toon_fragment:Jg,lights_toon_pars_fragment:jg,lights_phong_fragment:Qg,lights_phong_pars_fragment:$g,lights_physical_fragment:e1,lights_physical_pars_fragment:t1,lights_fragment_begin:n1,lights_fragment_maps:i1,lights_fragment_end:s1,logdepthbuf_fragment:r1,logdepthbuf_pars_fragment:o1,logdepthbuf_pars_vertex:a1,logdepthbuf_vertex:l1,map_fragment:c1,map_pars_fragment:h1,map_particle_fragment:f1,map_particle_pars_fragment:d1,metalnessmap_fragment:u1,metalnessmap_pars_fragment:p1,morphinstance_vertex:m1,morphcolor_vertex:g1,morphnormal_vertex:y1,morphtarget_pars_vertex:v1,morphtarget_vertex:x1,normal_fragment_begin:b1,normal_fragment_maps:M1,normal_pars_fragment:E1,normal_pars_vertex:S1,normal_vertex:T1,normalmap_pars_fragment:_1,clearcoat_normal_fragment_begin:w1,clearcoat_normal_fragment_maps:R1,clearcoat_pars_fragment:A1,iridescence_pars_fragment:C1,opaque_fragment:P1,packing:I1,premultiplied_alpha_fragment:D1,project_vertex:L1,dithering_fragment:N1,dithering_pars_fragment:U1,roughnessmap_fragment:O1,roughnessmap_pars_fragment:H1,shadowmap_pars_fragment:z1,shadowmap_pars_vertex:B1,shadowmap_vertex:k1,shadowmask_pars_fragment:F1,skinbase_vertex:G1,skinning_pars_vertex:V1,skinning_vertex:W1,skinnormal_vertex:X1,specularmap_fragment:Y1,specularmap_pars_fragment:q1,tonemapping_fragment:Z1,tonemapping_pars_fragment:K1,transmission_fragment:J1,transmission_pars_fragment:j1,uv_pars_fragment:Q1,uv_pars_vertex:$1,uv_vertex:e2,worldpos_vertex:t2,background_vert:n2,background_frag:i2,backgroundCube_vert:s2,backgroundCube_frag:r2,cube_vert:o2,cube_frag:a2,depth_vert:l2,depth_frag:c2,distanceRGBA_vert:h2,distanceRGBA_frag:f2,equirect_vert:d2,equirect_frag:u2,linedashed_vert:p2,linedashed_frag:m2,meshbasic_vert:g2,meshbasic_frag:y2,meshlambert_vert:v2,meshlambert_frag:x2,meshmatcap_vert:b2,meshmatcap_frag:M2,meshnormal_vert:E2,meshnormal_frag:S2,meshphong_vert:T2,meshphong_frag:_2,meshphysical_vert:w2,meshphysical_frag:R2,meshtoon_vert:A2,meshtoon_frag:C2,points_vert:P2,points_frag:I2,shadow_vert:D2,shadow_frag:L2,sprite_vert:N2,sprite_frag:U2},Fe={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},Di={basic:{uniforms:zn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:zn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Ue(0)}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:zn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:zn([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:zn([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new Ue(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:zn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:zn([Fe.points,Fe.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:zn([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:zn([Fe.common,Fe.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:zn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:zn([Fe.sprite,Fe.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distanceRGBA:{uniforms:zn([Fe.common,Fe.displacementmap,{referencePosition:{value:new _},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distanceRGBA_vert,fragmentShader:dt.distanceRGBA_frag},shadow:{uniforms:zn([Fe.lights,Fe.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Di.physical={uniforms:zn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};ma={r:0,b:0,g:0},Is=new Gn,O2=new nt;_r=class extends Xa{constructor(e=-1,t=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,o=n-e,r=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},mr=4,Uf=[.125,.215,.35,.446,.526,.582],Ns=20,Ec=new _r,Of=new Ue,Sc=null,Tc=0,_c=0,wc=!1,Ls=(1+Math.sqrt(5))/2,hr=1/Ls,Hf=[new _(-Ls,hr,0),new _(Ls,hr,0),new _(-hr,0,Ls),new _(hr,0,Ls),new _(0,Ls,-hr),new _(0,Ls,hr),new _(-1,1,-1),new _(1,1,-1),new _(-1,1,1),new _(1,1,1)],wr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Sc=this._renderer.getRenderTarget(),Tc=this._renderer.getActiveCubeFace(),_c=this._renderer.getActiveMipmapLevel(),wc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,n,s,o),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Sc,Tc,_c),this._renderer.xr.enabled=wc,e.scissorTest=!1,ga(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Mr||e.mapping===Er?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Sc=this._renderer.getRenderTarget(),Tc=this._renderer.getActiveCubeFace(),_c=this._renderer.getActiveMipmapLevel(),wc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:En,minFilter:En,generateMipmaps:!1,type:tn,format:Bn,colorSpace:ys,depthBuffer:!1},s=zf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zf(e,t,n);let{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=V2(o)),this._blurMaterial=W2(o,e,t)}return s}_compileMaterial(e){let t=new X(this._lodPlanes[0],e);this._renderer.compile(t,Ec)}_sceneToCubeUV(e,t,n,s){let a=new fn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Of),h.toneMapping=cs,h.autoClear=!1;let u=new St({name:"PMREM.Background",side:Sn,depthWrite:!1,depthTest:!1}),p=new X(new be,u),g=!1,m=e.background;m?m.isColor&&(u.color.copy(m),e.background=null,g=!0):(u.color.copy(Of),g=!0);for(let y=0;y<6;y++){let x=y%3;x===0?(a.up.set(0,c[y],0),a.lookAt(l[y],0,0)):x===1?(a.up.set(0,0,c[y]),a.lookAt(0,l[y],0)):(a.up.set(0,c[y],0),a.lookAt(0,0,l[y]));let v=this._cubeSize;ga(s,x*v,y>2?v:0,v,v),h.setRenderTarget(s),g&&h.render(p,a),h.render(e,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Mr||e.mapping===Er;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=kf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bf());let o=s?this._cubemapMaterial:this._equirectMaterial,r=new X(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=e;let c=this._cubeSize;ga(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(r,Ec)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let o=1;o<s;o++){let r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Hf[(s-o-1)%Hf.length];this._blur(e,o-1,o,r,a)}t.autoClear=n}_blur(e,t,n,s,o){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,s,"latitudinal",o),this._halfBlur(r,e,n,n,s,"longitudinal",o)}_halfBlur(e,t,n,s,o,r,a){let c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new X(this._lodPlanes[s],l),d=l.uniforms,u=this._sizeLods[n]-1,p=isFinite(o)?Math.PI/(2*u):2*Math.PI/(2*Ns-1),g=o/p,m=isFinite(o)?1+Math.floor(h*g):Ns;m>Ns&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ns}`);let y=[],x=0;for(let R=0;R<Ns;++R){let w=R/g,I=Math.exp(-w*w/2);y.push(I),R===0?x+=I:R<m&&(x+=2*I)}for(let R=0;R<y.length;R++)y[R]=y[R]/x;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=y,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=p,d.mipInt.value=v-n;let M=this._sizeLods[s],P=3*M*(s>v-mr?s-v+mr:0),T=4*(this._cubeSize-M);ga(t,P,T,3*M,2*M),c.setRenderTarget(t),c.render(f,Ec)}};Rr=class extends Rn{constructor(e,t,n,s,o,r,a,c,l,h=yr){if(h!==yr&&h!==ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===yr&&(n=Us),n===void 0&&h===ds&&(n=fs),super(null,s,o,r,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:on,this.minFilter=c!==void 0?c:on,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},kd=new Rn,Ff=new Rr(1,1),Fd=new Ga,Gd=new E0,Vd=new Ya,Gf=[],Vf=[],Wf=new Float32Array(16),Xf=new Float32Array(9),Yf=new Float32Array(4);_0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=yy(t.type)}},w0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Hy(t.type)}},R0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let o=0,r=s.length;o!==r;++o){let a=s[o];a.setValue(e,t[a.id],n)}}},Rc=/(\w+)(\])?(\[|\.)?/g;xr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let o=e.getActiveUniform(t,s),r=e.getUniformLocation(t,o.name);zy(o,r,this)}}setValue(e,t,n,s){let o=this.map[t];o!==void 0&&o.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let o=0,r=t.length;o!==r;++o){let a=t[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,o=e.length;s!==o;++s){let r=e[s];r.id in t&&n.push(r)}return n}};By=37297,ky=0;ya=new _;Ky=/^[ \t]*#include +<([\w\d./]+)>/gm;Jy=new Map;Qy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;ov=0,C0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new P0(e),t.set(e,n)),n}},P0=class{constructor(e){this.id=ov++,this.code=e,this.usedTimes=0}};uv=0;I0=class extends bi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},D0=class extends bi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},yv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vv=`uniform sampler2D shadow_pass;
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
}`;bv={[Hc]:zc,[Bc]:Gc,[kc]:Vc,[br]:Fc,[zc]:Hc,[Gc]:Bc,[Vc]:kc,[Fc]:br};L0=class extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},tt=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},_v={type:"move"},co=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new _,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new _),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new _,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new _),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,o=null,r=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),y=this._getHandJoint(l,g);m!==null&&(y.matrix.fromArray(m.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=m.radius),y.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,p=.005;l.inputState.pinching&&d>u+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=u-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_v)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new tt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},wv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rv=`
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

}`,N0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Rn,o=e.properties.get(s);o.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ct({vertexShader:wv,fragmentShader:Rv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new X(new rt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},U0=class extends Zi{constructor(e,t){super();let n=this,s=null,o=1,r=null,a="local-floor",c=1,l=null,h=null,f=null,d=null,u=null,p=null,g=new N0,m=t.getContextAttributes(),y=null,x=null,v=[],M=[],P=new de,T=null,R=new fn;R.layers.enable(1),R.viewport=new At;let w=new fn;w.layers.enable(2),w.viewport=new At;let I=[R,w],b=new L0;b.layers.enable(1),b.layers.enable(2);let E=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let j=v[W];return j===void 0&&(j=new co,v[W]=j),j.getTargetRaySpace()},this.getControllerGrip=function(W){let j=v[W];return j===void 0&&(j=new co,v[W]=j),j.getGripSpace()},this.getHand=function(W){let j=v[W];return j===void 0&&(j=new co,v[W]=j),j.getHandSpace()};function U(W){let j=M.indexOf(W.inputSource);if(j===-1)return;let me=v[j];me!==void 0&&(me.update(W.inputSource,W.frame,l||r),me.dispatchEvent({type:W.type,data:W.inputSource}))}function z(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",C);for(let W=0;W<v.length;W++){let j=M[W];j!==null&&(M[W]=null,v[W].disconnect(j))}E=null,H=null,g.reset(),e.setRenderTarget(y),u=null,d=null,f=null,s=null,x=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){o=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",z),s.addEventListener("inputsourceschange",C),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(P),s.renderState.layers===void 0){let j={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};u=new XRWebGLLayer(s,t,j),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),x=new Xt(u.framebufferWidth,u.framebufferHeight,{format:Bn,type:xi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let j=null,me=null,Q=null;m.depth&&(Q=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,j=m.stencil?ds:yr,me=m.stencil?fs:Us);let Ae={colorFormat:t.RGBA8,depthFormat:Q,scaleFactor:o};f=new XRWebGLBinding(s,t),d=f.createProjectionLayer(Ae),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Xt(d.textureWidth,d.textureHeight,{format:Bn,type:xi,depthTexture:new Rr(d.textureWidth,d.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),ae.setContext(s),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function C(W){for(let j=0;j<W.removed.length;j++){let me=W.removed[j],Q=M.indexOf(me);Q>=0&&(M[Q]=null,v[Q].disconnect(me))}for(let j=0;j<W.added.length;j++){let me=W.added[j],Q=M.indexOf(me);if(Q===-1){for(let re=0;re<v.length;re++)if(re>=M.length){M.push(me),Q=re;break}else if(M[re]===null){M[re]=me,Q=re;break}if(Q===-1)break}let Ae=v[Q];Ae&&Ae.connect(me)}}let N=new _,O=new _;function B(W,j,me){N.setFromMatrixPosition(j.matrixWorld),O.setFromMatrixPosition(me.matrixWorld);let Q=N.distanceTo(O),Ae=j.projectionMatrix.elements,re=me.projectionMatrix.elements,ye=Ae[14]/(Ae[10]-1),Se=Ae[14]/(Ae[10]+1),K=(Ae[9]+1)/Ae[5],S=(Ae[9]-1)/Ae[5],$=(Ae[8]-1)/Ae[0],le=(re[8]+1)/re[0],te=ye*$,ee=ye*le,Ie=Q/(-$+le),_e=Ie*-$;if(j.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(_e),W.translateZ(Ie),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Ae[10]===-1)W.projectionMatrix.copy(j.projectionMatrix),W.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let L=ye+Ie,A=Se+Ie,Z=te-_e,ce=ee+(Q-_e),ve=K*Se/A*L,he=S*Se/A*L;W.projectionMatrix.makePerspective(Z,ce,ve,he,L,A),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function q(W,j){j===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(j.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let j=W.near,me=W.far;g.texture!==null&&(g.depthNear>0&&(j=g.depthNear),g.depthFar>0&&(me=g.depthFar)),b.near=w.near=R.near=j,b.far=w.far=R.far=me,(E!==b.near||H!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),E=b.near,H=b.far);let Q=W.parent,Ae=b.cameras;q(b,Q);for(let re=0;re<Ae.length;re++)q(Ae[re],Q);Ae.length===2?B(b,R,w):b.projectionMatrix.copy(R.projectionMatrix),F(W,b,Q)};function F(W,j,me){me===null?W.matrix.copy(j.matrixWorld):(W.matrix.copy(me.matrixWorld),W.matrix.invert(),W.matrix.multiply(j.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(j.projectionMatrix),W.projectionMatrixInverse.copy(j.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Sr*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(W){c=W,d!==null&&(d.fixedFoveation=W),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(b)};let oe=null;function k(W,j){if(h=j.getViewerPose(l||r),p=j,h!==null){let me=h.views;u!==null&&(e.setRenderTargetFramebuffer(x,u.framebuffer),e.setRenderTarget(x));let Q=!1;me.length!==b.cameras.length&&(b.cameras.length=0,Q=!0);for(let re=0;re<me.length;re++){let ye=me[re],Se=null;if(u!==null)Se=u.getViewport(ye);else{let S=f.getViewSubImage(d,ye);Se=S.viewport,re===0&&(e.setRenderTargetTextures(x,S.colorTexture,d.ignoreDepthValues?void 0:S.depthStencilTexture),e.setRenderTarget(x))}let K=I[re];K===void 0&&(K=new fn,K.layers.enable(re),K.viewport=new At,I[re]=K),K.matrix.fromArray(ye.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(ye.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Se.x,Se.y,Se.width,Se.height),re===0&&(b.matrix.copy(K.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Q===!0&&b.cameras.push(K)}let Ae=s.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")){let re=f.getDepthInformation(me[0]);re&&re.isValid&&re.texture&&g.init(e,re,s.renderState)}}for(let me=0;me<v.length;me++){let Q=M[me],Ae=v[me];Q!==null&&Ae!==void 0&&Ae.update(Q,j,l||r)}oe&&oe(W,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),p=null}let ae=new Bd;ae.setAnimationLoop(k),this.setAnimationLoop=function(W){oe=W},this.dispose=function(){}}},Ds=new Gn,Av=new nt;qa=class{constructor(e={}){let{canvas:t=Nm(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=r;let u=new Uint32Array(4),p=new Int32Array(4),g=null,m=null,y=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Nn,this.toneMapping=cs,this.toneMappingExposure=1;let v=this,M=!1,P=0,T=0,R=null,w=-1,I=null,b=new At,E=new At,H=null,U=new Ue(0),z=0,C=t.width,N=t.height,O=1,B=null,q=null,F=new At(0,0,C,N),oe=new At(0,0,C,N),k=!1,ae=new go,W=!1,j=!1,me=new nt,Q=new nt,Ae=new _,re=new At,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function K(){return R===null?O:1}let S=n;function $(D,Y){return t.getContext(D,Y)}try{let D={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${rh}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",We,!1),S===null){let Y="webgl2";if(S=$(Y,D),S===null)throw $(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let le,te,ee,Ie,_e,L,A,Z,ce,ve,he,we,Te,G,ue,ne,Re,Ye,He,Ce,st,ot,vt,V;function Oe(){le=new Y2(S),le.init(),ot=new Tv(S,le),te=new k2(S,le,e,ot),ee=new Mv(S),te.reverseDepthBuffer&&ee.buffers.depth.setReversed(!0),Ie=new K2(S),_e=new lv,L=new Sv(S,le,ee,_e,te,ot,Ie),A=new G2(v),Z=new X2(v),ce=new ng(S),vt=new z2(S,ce),ve=new q2(S,ce,Ie,vt),he=new j2(S,ve,ce,Ie),He=new J2(S,te,L),ne=new F2(_e),we=new av(v,A,Z,le,te,vt,ne),Te=new Cv(v,_e),G=new hv,ue=new gv(le),Ye=new H2(v,A,Z,ee,he,d,c),Re=new xv(v,he,te),V=new Pv(S,Ie,te,ee),Ce=new B2(S,le,Ie),st=new Z2(S,le,Ie),Ie.programs=we.programs,v.capabilities=te,v.extensions=le,v.properties=_e,v.renderLists=G,v.shadowMap=Re,v.state=ee,v.info=Ie}Oe();let fe=new U0(v,S);this.xr=fe,this.getContext=function(){return S},this.getContextAttributes=function(){return S.getContextAttributes()},this.forceContextLoss=function(){let D=le.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=le.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(D){D!==void 0&&(O=D,this.setSize(C,N,!1))},this.getSize=function(D){return D.set(C,N)},this.setSize=function(D,Y,ie=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}C=D,N=Y,t.width=Math.floor(D*O),t.height=Math.floor(Y*O),ie===!0&&(t.style.width=D+"px",t.style.height=Y+"px"),this.setViewport(0,0,D,Y)},this.getDrawingBufferSize=function(D){return D.set(C*O,N*O).floor()},this.setDrawingBufferSize=function(D,Y,ie){C=D,N=Y,O=ie,t.width=Math.floor(D*ie),t.height=Math.floor(Y*ie),this.setViewport(0,0,D,Y)},this.getCurrentViewport=function(D){return D.copy(b)},this.getViewport=function(D){return D.copy(F)},this.setViewport=function(D,Y,ie,se){D.isVector4?F.set(D.x,D.y,D.z,D.w):F.set(D,Y,ie,se),ee.viewport(b.copy(F).multiplyScalar(O).round())},this.getScissor=function(D){return D.copy(oe)},this.setScissor=function(D,Y,ie,se){D.isVector4?oe.set(D.x,D.y,D.z,D.w):oe.set(D,Y,ie,se),ee.scissor(E.copy(oe).multiplyScalar(O).round())},this.getScissorTest=function(){return k},this.setScissorTest=function(D){ee.setScissorTest(k=D)},this.setOpaqueSort=function(D){B=D},this.setTransparentSort=function(D){q=D},this.getClearColor=function(D){return D.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor.apply(Ye,arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha.apply(Ye,arguments)},this.clear=function(D=!0,Y=!0,ie=!0){let se=0;if(D){let J=!1;if(R!==null){let Le=R.texture.format;J=Le===vh||Le===yh||Le===gh}if(J){let Le=R.texture.type,Ve=Le===xi||Le===Us||Le===po||Le===fs||Le===ph||Le===mh,qe=Ye.getClearColor(),Ke=Ye.getClearAlpha(),et=qe.r,it=qe.g,je=qe.b;Ve?(u[0]=et,u[1]=it,u[2]=je,u[3]=Ke,S.clearBufferuiv(S.COLOR,0,u)):(p[0]=et,p[1]=it,p[2]=je,p[3]=Ke,S.clearBufferiv(S.COLOR,0,p))}else se|=S.COLOR_BUFFER_BIT}Y&&(se|=S.DEPTH_BUFFER_BIT,S.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),ie&&(se|=S.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),S.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",We,!1),G.dispose(),ue.dispose(),_e.dispose(),A.dispose(),Z.dispose(),he.dispose(),vt.dispose(),V.dispose(),we.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",Ai),fe.removeEventListener("sessionend",Zr),Ci.stop()};function xe(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Be(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let D=Ie.autoReset,Y=Re.enabled,ie=Re.autoUpdate,se=Re.needsUpdate,J=Re.type;Oe(),Ie.autoReset=D,Re.enabled=Y,Re.autoUpdate=ie,Re.needsUpdate=se,Re.type=J}function We(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function yt(D){let Y=D.target;Y.removeEventListener("dispose",yt),jt(Y)}function jt(D){hn(D),_e.remove(D)}function hn(D){let Y=_e.get(D).programs;Y!==void 0&&(Y.forEach(function(ie){we.releaseProgram(ie)}),D.isShaderMaterial&&we.releaseShaderCache(D))}this.renderBufferDirect=function(D,Y,ie,se,J,Le){Y===null&&(Y=ye);let Ve=J.isMesh&&J.matrixWorld.determinant()<0,qe=Bi(D,Y,ie,se,J);ee.setMaterial(se,Ve);let Ke=ie.index,et=1;if(se.wireframe===!0){if(Ke=ve.getWireframeAttribute(ie),Ke===void 0)return;et=2}let it=ie.drawRange,je=ie.attributes.position,Rt=it.start*et,Bt=(it.start+it.count)*et;Le!==null&&(Rt=Math.max(Rt,Le.start*et),Bt=Math.min(Bt,(Le.start+Le.count)*et)),Ke!==null?(Rt=Math.max(Rt,0),Bt=Math.min(Bt,Ke.count)):je!=null&&(Rt=Math.max(Rt,0),Bt=Math.min(Bt,je.count));let Pe=Bt-Rt;if(Pe<0||Pe===1/0)return;vt.setup(J,se,qe,ie,Ke);let Qe,$e=Ce;if(Ke!==null&&(Qe=ce.get(Ke),$e=st,$e.setIndex(Qe)),J.isMesh)se.wireframe===!0?(ee.setLineWidth(se.wireframeLinewidth*K()),$e.setMode(S.LINES)):$e.setMode(S.TRIANGLES);else if(J.isLine){let Ge=se.linewidth;Ge===void 0&&(Ge=1),ee.setLineWidth(Ge*K()),J.isLineSegments?$e.setMode(S.LINES):J.isLineLoop?$e.setMode(S.LINE_LOOP):$e.setMode(S.LINE_STRIP)}else J.isPoints?$e.setMode(S.POINTS):J.isSprite&&$e.setMode(S.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)$e.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(le.get("WEBGL_multi_draw"))$e.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Ge=J._multiDrawStarts,xt=J._multiDrawCounts,mt=J._multiDrawCount,kn=Ke?ce.get(Ke).bytesPerElement:1,Js=_e.get(se).currentProgram.getUniforms();for(let qn=0;qn<mt;qn++)Js.setValue(S,"_gl_DrawID",qn),$e.render(Ge[qn]/kn,xt[qn])}else if(J.isInstancedMesh)$e.renderInstances(Rt,Pe,J.count);else if(ie.isInstancedBufferGeometry){let Ge=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,xt=Math.min(ie.instanceCount,Ge);$e.renderInstances(Rt,Pe,xt)}else $e.render(Rt,Pe)};function pt(D,Y,ie){D.transparent===!0&&D.side===_t&&D.forceSinglePass===!1?(D.side=Sn,D.needsUpdate=!0,Ii(D,Y,ie),D.side=vi,D.needsUpdate=!0,Ii(D,Y,ie),D.side=_t):Ii(D,Y,ie)}this.compile=function(D,Y,ie=null){ie===null&&(ie=D),m=ue.get(ie),m.init(Y),x.push(m),ie.traverseVisible(function(J){J.isLight&&J.layers.test(Y.layers)&&(m.pushLight(J),J.castShadow&&m.pushShadow(J))}),D!==ie&&D.traverseVisible(function(J){J.isLight&&J.layers.test(Y.layers)&&(m.pushLight(J),J.castShadow&&m.pushShadow(J))}),m.setupLights();let se=new Set;return D.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Le=J.material;if(Le)if(Array.isArray(Le))for(let Ve=0;Ve<Le.length;Ve++){let qe=Le[Ve];pt(qe,ie,J),se.add(qe)}else pt(Le,ie,J),se.add(Le)}),x.pop(),m=null,se},this.compileAsync=function(D,Y,ie=null){let se=this.compile(D,Y,ie);return new Promise(J=>{function Le(){if(se.forEach(function(Ve){_e.get(Ve).currentProgram.isReady()&&se.delete(Ve)}),se.size===0){J(D);return}setTimeout(Le,10)}le.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let In=null;function Ri(D){In&&In(D)}function Ai(){Ci.stop()}function Zr(){Ci.start()}let Ci=new Bd;Ci.setAnimationLoop(Ri),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(D){In=D,fe.setAnimationLoop(D),D===null?Ci.stop():Ci.start()},fe.addEventListener("sessionstart",Ai),fe.addEventListener("sessionend",Zr),this.render=function(D,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(Y),Y=fe.getCamera()),D.isScene===!0&&D.onBeforeRender(v,D,Y,R),m=ue.get(D,x.length),m.init(Y),x.push(m),Q.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),ae.setFromProjectionMatrix(Q),j=this.localClippingEnabled,W=ne.init(this.clippingPlanes,j),g=G.get(D,y.length),g.init(),y.push(g),fe.enabled===!0&&fe.isPresenting===!0){let Le=v.xr.getDepthSensingMesh();Le!==null&&ti(Le,Y,-1/0,v.sortObjects)}ti(D,Y,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(B,q),Se=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,Se&&Ye.addToRenderList(g,D),this.info.render.frame++,W===!0&&ne.beginShadows();let ie=m.state.shadowsArray;Re.render(ie,D,Y),W===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();let se=g.opaque,J=g.transmissive;if(m.setupLights(),Y.isArrayCamera){let Le=Y.cameras;if(J.length>0)for(let Ve=0,qe=Le.length;Ve<qe;Ve++){let Ke=Le[Ve];es(se,J,D,Ke)}Se&&Ye.render(D);for(let Ve=0,qe=Le.length;Ve<qe;Ve++){let Ke=Le[Ve];$i(g,D,Ke,Ke.viewport)}}else J.length>0&&es(se,J,D,Y),Se&&Ye.render(D),$i(g,D,Y);R!==null&&(L.updateMultisampleRenderTarget(R),L.updateRenderTargetMipmap(R)),D.isScene===!0&&D.onAfterRender(v,D,Y),vt.resetDefaultState(),w=-1,I=null,x.pop(),x.length>0?(m=x[x.length-1],W===!0&&ne.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function ti(D,Y,ie,se){if(D.visible===!1)return;if(D.layers.test(Y.layers)){if(D.isGroup)ie=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(Y);else if(D.isLight)m.pushLight(D),D.castShadow&&m.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||ae.intersectsSprite(D)){se&&re.setFromMatrixPosition(D.matrixWorld).applyMatrix4(Q);let Ve=he.update(D),qe=D.material;qe.visible&&g.push(D,Ve,qe,ie,re.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||ae.intersectsObject(D))){let Ve=he.update(D),qe=D.material;if(se&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),re.copy(D.boundingSphere.center)):(Ve.boundingSphere===null&&Ve.computeBoundingSphere(),re.copy(Ve.boundingSphere.center)),re.applyMatrix4(D.matrixWorld).applyMatrix4(Q)),Array.isArray(qe)){let Ke=Ve.groups;for(let et=0,it=Ke.length;et<it;et++){let je=Ke[et],Rt=qe[je.materialIndex];Rt&&Rt.visible&&g.push(D,Ve,Rt,ie,re.z,je)}}else qe.visible&&g.push(D,Ve,qe,ie,re.z,null)}}let Le=D.children;for(let Ve=0,qe=Le.length;Ve<qe;Ve++)ti(Le[Ve],Y,ie,se)}function $i(D,Y,ie,se){let J=D.opaque,Le=D.transmissive,Ve=D.transparent;m.setupLightsView(ie),W===!0&&ne.setGlobalState(v.clippingPlanes,ie),se&&ee.viewport(b.copy(se)),J.length>0&&fi(J,Y,ie),Le.length>0&&fi(Le,Y,ie),Ve.length>0&&fi(Ve,Y,ie),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function es(D,Y,ie,se){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[se.id]===void 0&&(m.state.transmissionRenderTarget[se.id]=new Xt(1,1,{generateMipmaps:!0,type:le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float")?tn:xi,minFilter:Yi,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Tt.workingColorSpace}));let Le=m.state.transmissionRenderTarget[se.id],Ve=se.viewport||b;Le.setSize(Ve.z,Ve.w);let qe=v.getRenderTarget();v.setRenderTarget(Le),v.getClearColor(U),z=v.getClearAlpha(),z<1&&v.setClearColor(16777215,.5),v.clear(),Se&&Ye.render(ie);let Ke=v.toneMapping;v.toneMapping=cs;let et=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),m.setupLightsView(se),W===!0&&ne.setGlobalState(v.clippingPlanes,se),fi(D,ie,se),L.updateMultisampleRenderTarget(Le),L.updateRenderTargetMipmap(Le),le.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let je=0,Rt=Y.length;je<Rt;je++){let Bt=Y[je],Pe=Bt.object,Qe=Bt.geometry,$e=Bt.material,Ge=Bt.group;if($e.side===_t&&Pe.layers.test(se.layers)){let xt=$e.side;$e.side=Sn,$e.needsUpdate=!0,Pi(Pe,ie,se,Qe,$e,Ge),$e.side=xt,$e.needsUpdate=!0,it=!0}}it===!0&&(L.updateMultisampleRenderTarget(Le),L.updateRenderTargetMipmap(Le))}v.setRenderTarget(qe),v.setClearColor(U,z),et!==void 0&&(se.viewport=et),v.toneMapping=Ke}function fi(D,Y,ie){let se=Y.isScene===!0?Y.overrideMaterial:null;for(let J=0,Le=D.length;J<Le;J++){let Ve=D[J],qe=Ve.object,Ke=Ve.geometry,et=se===null?Ve.material:se,it=Ve.group;qe.layers.test(ie.layers)&&Pi(qe,Y,ie,Ke,et,it)}}function Pi(D,Y,ie,se,J,Le){D.onBeforeRender(v,Y,ie,se,J,Le),D.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),J.onBeforeRender(v,Y,ie,se,D,Le),J.transparent===!0&&J.side===_t&&J.forceSinglePass===!1?(J.side=Sn,J.needsUpdate=!0,v.renderBufferDirect(ie,Y,se,J,D,Le),J.side=vi,J.needsUpdate=!0,v.renderBufferDirect(ie,Y,se,J,D,Le),J.side=_t):v.renderBufferDirect(ie,Y,se,J,D,Le),D.onAfterRender(v,Y,ie,se,J,Le)}function Ii(D,Y,ie){Y.isScene!==!0&&(Y=ye);let se=_e.get(D),J=m.state.lights,Le=m.state.shadowsArray,Ve=J.state.version,qe=we.getParameters(D,J.state,Le,Y,ie),Ke=we.getProgramCacheKey(qe),et=se.programs;se.environment=D.isMeshStandardMaterial?Y.environment:null,se.fog=Y.fog,se.envMap=(D.isMeshStandardMaterial?Z:A).get(D.envMap||se.environment),se.envMapRotation=se.environment!==null&&D.envMap===null?Y.environmentRotation:D.envMapRotation,et===void 0&&(D.addEventListener("dispose",yt),et=new Map,se.programs=et);let it=et.get(Ke);if(it!==void 0){if(se.currentProgram===it&&se.lightsStateVersion===Ve)return Jo(D,qe),it}else qe.uniforms=we.getUniforms(D),D.onBeforeCompile(qe,v),it=we.acquireProgram(qe,Ke),et.set(Ke,it),se.uniforms=qe.uniforms;let je=se.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(je.clippingPlanes=ne.uniform),Jo(D,qe),se.needsLights=di(D),se.lightsStateVersion=Ve,se.needsLights&&(je.ambientLightColor.value=J.state.ambient,je.lightProbe.value=J.state.probe,je.directionalLights.value=J.state.directional,je.directionalLightShadows.value=J.state.directionalShadow,je.spotLights.value=J.state.spot,je.spotLightShadows.value=J.state.spotShadow,je.rectAreaLights.value=J.state.rectArea,je.ltc_1.value=J.state.rectAreaLTC1,je.ltc_2.value=J.state.rectAreaLTC2,je.pointLights.value=J.state.point,je.pointLightShadows.value=J.state.pointShadow,je.hemisphereLights.value=J.state.hemi,je.directionalShadowMap.value=J.state.directionalShadowMap,je.directionalShadowMatrix.value=J.state.directionalShadowMatrix,je.spotShadowMap.value=J.state.spotShadowMap,je.spotLightMatrix.value=J.state.spotLightMatrix,je.spotLightMap.value=J.state.spotLightMap,je.pointShadowMap.value=J.state.pointShadowMap,je.pointShadowMatrix.value=J.state.pointShadowMatrix),se.currentProgram=it,se.uniformsList=null,it}function Kr(D){if(D.uniformsList===null){let Y=D.currentProgram.getUniforms();D.uniformsList=xr.seqWithValue(Y.seq,D.uniforms)}return D.uniformsList}function Jo(D,Y){let ie=_e.get(D);ie.outputColorSpace=Y.outputColorSpace,ie.batching=Y.batching,ie.batchingColor=Y.batchingColor,ie.instancing=Y.instancing,ie.instancingColor=Y.instancingColor,ie.instancingMorph=Y.instancingMorph,ie.skinning=Y.skinning,ie.morphTargets=Y.morphTargets,ie.morphNormals=Y.morphNormals,ie.morphColors=Y.morphColors,ie.morphTargetsCount=Y.morphTargetsCount,ie.numClippingPlanes=Y.numClippingPlanes,ie.numIntersection=Y.numClipIntersection,ie.vertexAlphas=Y.vertexAlphas,ie.vertexTangents=Y.vertexTangents,ie.toneMapping=Y.toneMapping}function Bi(D,Y,ie,se,J){Y.isScene!==!0&&(Y=ye),L.resetTextureUnits();let Le=Y.fog,Ve=se.isMeshStandardMaterial?Y.environment:null,qe=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ys,Ke=(se.isMeshStandardMaterial?Z:A).get(se.envMap||Ve),et=se.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,it=!!ie.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),je=!!ie.morphAttributes.position,Rt=!!ie.morphAttributes.normal,Bt=!!ie.morphAttributes.color,Pe=cs;se.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Pe=v.toneMapping);let Qe=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,$e=Qe!==void 0?Qe.length:0,Ge=_e.get(se),xt=m.state.lights;if(W===!0&&(j===!0||D!==I)){let ni=D===I&&se.id===w;ne.setState(se,D,ni)}let mt=!1;se.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==xt.state.version||Ge.outputColorSpace!==qe||J.isBatchedMesh&&Ge.batching===!1||!J.isBatchedMesh&&Ge.batching===!0||J.isBatchedMesh&&Ge.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Ge.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Ge.instancing===!1||!J.isInstancedMesh&&Ge.instancing===!0||J.isSkinnedMesh&&Ge.skinning===!1||!J.isSkinnedMesh&&Ge.skinning===!0||J.isInstancedMesh&&Ge.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ge.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ge.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ge.instancingMorph===!1&&J.morphTexture!==null||Ge.envMap!==Ke||se.fog===!0&&Ge.fog!==Le||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==ne.numPlanes||Ge.numIntersection!==ne.numIntersection)||Ge.vertexAlphas!==et||Ge.vertexTangents!==it||Ge.morphTargets!==je||Ge.morphNormals!==Rt||Ge.morphColors!==Bt||Ge.toneMapping!==Pe||Ge.morphTargetsCount!==$e)&&(mt=!0):(mt=!0,Ge.__version=se.version);let kn=Ge.currentProgram;mt===!0&&(kn=Ii(se,Y,J));let Js=!1,qn=!1,Jl=!1,en=kn.getUniforms(),ts=Ge.uniforms;if(ee.useProgram(kn.program)&&(Js=!0,qn=!0,Jl=!0),se.id!==w&&(w=se.id,qn=!0),Js||I!==D){te.reverseDepthBuffer?(me.copy(D.projectionMatrix),Om(me),Hm(me),en.setValue(S,"projectionMatrix",me)):en.setValue(S,"projectionMatrix",D.projectionMatrix),en.setValue(S,"viewMatrix",D.matrixWorldInverse);let ni=en.map.cameraPosition;ni!==void 0&&ni.setValue(S,Ae.setFromMatrixPosition(D.matrixWorld)),te.logarithmicDepthBuffer&&en.setValue(S,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&en.setValue(S,"isOrthographic",D.isOrthographicCamera===!0),I!==D&&(I=D,qn=!0,Jl=!0)}if(J.isSkinnedMesh){en.setOptional(S,J,"bindMatrix"),en.setOptional(S,J,"bindMatrixInverse");let ni=J.skeleton;ni&&(ni.boneTexture===null&&ni.computeBoneTexture(),en.setValue(S,"boneTexture",ni.boneTexture,L))}J.isBatchedMesh&&(en.setOptional(S,J,"batchingTexture"),en.setValue(S,"batchingTexture",J._matricesTexture,L),en.setOptional(S,J,"batchingIdTexture"),en.setValue(S,"batchingIdTexture",J._indirectTexture,L),en.setOptional(S,J,"batchingColorTexture"),J._colorsTexture!==null&&en.setValue(S,"batchingColorTexture",J._colorsTexture,L));let jl=ie.morphAttributes;if((jl.position!==void 0||jl.normal!==void 0||jl.color!==void 0)&&He.update(J,ie,kn),(qn||Ge.receiveShadow!==J.receiveShadow)&&(Ge.receiveShadow=J.receiveShadow,en.setValue(S,"receiveShadow",J.receiveShadow)),se.isMeshGouraudMaterial&&se.envMap!==null&&(ts.envMap.value=Ke,ts.flipEnvMap.value=Ke.isCubeTexture&&Ke.isRenderTargetTexture===!1?-1:1),se.isMeshStandardMaterial&&se.envMap===null&&Y.environment!==null&&(ts.envMapIntensity.value=Y.environmentIntensity),qn&&(en.setValue(S,"toneMappingExposure",v.toneMappingExposure),Ge.needsLights&&Kl(ts,Jl),Le&&se.fog===!0&&Te.refreshFogUniforms(ts,Le),Te.refreshMaterialUniforms(ts,se,O,N,m.state.transmissionRenderTarget[D.id]),xr.upload(S,Kr(Ge),ts,L)),se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(xr.upload(S,Kr(Ge),ts,L),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&en.setValue(S,"center",J.center),en.setValue(S,"modelViewMatrix",J.modelViewMatrix),en.setValue(S,"normalMatrix",J.normalMatrix),en.setValue(S,"modelMatrix",J.matrixWorld),se.isShaderMaterial||se.isRawShaderMaterial){let ni=se.uniformsGroups;for(let Ql=0,kp=ni.length;Ql<kp;Ql++){let lf=ni[Ql];V.update(lf,kn),V.bind(lf,kn)}}return kn}function Kl(D,Y){D.ambientLightColor.needsUpdate=Y,D.lightProbe.needsUpdate=Y,D.directionalLights.needsUpdate=Y,D.directionalLightShadows.needsUpdate=Y,D.pointLights.needsUpdate=Y,D.pointLightShadows.needsUpdate=Y,D.spotLights.needsUpdate=Y,D.spotLightShadows.needsUpdate=Y,D.rectAreaLights.needsUpdate=Y,D.hemisphereLights.needsUpdate=Y}function di(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(D,Y,ie){_e.get(D.texture).__webglTexture=Y,_e.get(D.depthTexture).__webglTexture=ie;let se=_e.get(D);se.__hasExternalTextures=!0,se.__autoAllocateDepthBuffer=ie===void 0,se.__autoAllocateDepthBuffer||le.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),se.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,Y){let ie=_e.get(D);ie.__webglFramebuffer=Y,ie.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(D,Y=0,ie=0){R=D,P=Y,T=ie;let se=!0,J=null,Le=!1,Ve=!1;if(D){let Ke=_e.get(D);if(Ke.__useDefaultFramebuffer!==void 0)ee.bindFramebuffer(S.FRAMEBUFFER,null),se=!1;else if(Ke.__webglFramebuffer===void 0)L.setupRenderTarget(D);else if(Ke.__hasExternalTextures)L.rebindTextures(D,_e.get(D.texture).__webglTexture,_e.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let je=D.depthTexture;if(Ke.__boundDepthTexture!==je){if(je!==null&&_e.has(je)&&(D.width!==je.image.width||D.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(D)}}let et=D.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(Ve=!0);let it=_e.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(it[Y])?J=it[Y][ie]:J=it[Y],Le=!0):D.samples>0&&L.useMultisampledRTT(D)===!1?J=_e.get(D).__webglMultisampledFramebuffer:Array.isArray(it)?J=it[ie]:J=it,b.copy(D.viewport),E.copy(D.scissor),H=D.scissorTest}else b.copy(F).multiplyScalar(O).floor(),E.copy(oe).multiplyScalar(O).floor(),H=k;if(ee.bindFramebuffer(S.FRAMEBUFFER,J)&&se&&ee.drawBuffers(D,J),ee.viewport(b),ee.scissor(E),ee.setScissorTest(H),Le){let Ke=_e.get(D.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ke.__webglTexture,ie)}else if(Ve){let Ke=_e.get(D.texture),et=Y||0;S.framebufferTextureLayer(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,Ke.__webglTexture,ie||0,et)}w=-1},this.readRenderTargetPixels=function(D,Y,ie,se,J,Le,Ve){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=_e.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ve!==void 0&&(qe=qe[Ve]),qe){ee.bindFramebuffer(S.FRAMEBUFFER,qe);try{let Ke=D.texture,et=Ke.format,it=Ke.type;if(!te.textureFormatReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(it)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=D.width-se&&ie>=0&&ie<=D.height-J&&S.readPixels(Y,ie,se,J,ot.convert(et),ot.convert(it),Le)}finally{let Ke=R!==null?_e.get(R).__webglFramebuffer:null;ee.bindFramebuffer(S.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(D,Y,ie,se,J,Le,Ve){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=_e.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ve!==void 0&&(qe=qe[Ve]),qe){let Ke=D.texture,et=Ke.format,it=Ke.type;if(!te.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=D.width-se&&ie>=0&&ie<=D.height-J){ee.bindFramebuffer(S.FRAMEBUFFER,qe);let je=S.createBuffer();S.bindBuffer(S.PIXEL_PACK_BUFFER,je),S.bufferData(S.PIXEL_PACK_BUFFER,Le.byteLength,S.STREAM_READ),S.readPixels(Y,ie,se,J,ot.convert(et),ot.convert(it),0);let Rt=R!==null?_e.get(R).__webglFramebuffer:null;ee.bindFramebuffer(S.FRAMEBUFFER,Rt);let Bt=S.fenceSync(S.SYNC_GPU_COMMANDS_COMPLETE,0);return S.flush(),await Um(S,Bt,4),S.bindBuffer(S.PIXEL_PACK_BUFFER,je),S.getBufferSubData(S.PIXEL_PACK_BUFFER,0,Le),S.deleteBuffer(je),S.deleteSync(Bt),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,Y=null,ie=0){D.isTexture!==!0&&(Na("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,D=arguments[1]);let se=Math.pow(2,-ie),J=Math.floor(D.image.width*se),Le=Math.floor(D.image.height*se),Ve=Y!==null?Y.x:0,qe=Y!==null?Y.y:0;L.setTexture2D(D,0),S.copyTexSubImage2D(S.TEXTURE_2D,ie,0,0,Ve,qe,J,Le),ee.unbindTexture()},this.copyTextureToTexture=function(D,Y,ie=null,se=null,J=0){D.isTexture!==!0&&(Na("WebGLRenderer: copyTextureToTexture function signature has changed."),se=arguments[0]||null,D=arguments[1],Y=arguments[2],J=arguments[3]||0,ie=null);let Le,Ve,qe,Ke,et,it;ie!==null?(Le=ie.max.x-ie.min.x,Ve=ie.max.y-ie.min.y,qe=ie.min.x,Ke=ie.min.y):(Le=D.image.width,Ve=D.image.height,qe=0,Ke=0),se!==null?(et=se.x,it=se.y):(et=0,it=0);let je=ot.convert(Y.format),Rt=ot.convert(Y.type);L.setTexture2D(Y,0),S.pixelStorei(S.UNPACK_FLIP_Y_WEBGL,Y.flipY),S.pixelStorei(S.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),S.pixelStorei(S.UNPACK_ALIGNMENT,Y.unpackAlignment);let Bt=S.getParameter(S.UNPACK_ROW_LENGTH),Pe=S.getParameter(S.UNPACK_IMAGE_HEIGHT),Qe=S.getParameter(S.UNPACK_SKIP_PIXELS),$e=S.getParameter(S.UNPACK_SKIP_ROWS),Ge=S.getParameter(S.UNPACK_SKIP_IMAGES),xt=D.isCompressedTexture?D.mipmaps[J]:D.image;S.pixelStorei(S.UNPACK_ROW_LENGTH,xt.width),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,xt.height),S.pixelStorei(S.UNPACK_SKIP_PIXELS,qe),S.pixelStorei(S.UNPACK_SKIP_ROWS,Ke),D.isDataTexture?S.texSubImage2D(S.TEXTURE_2D,J,et,it,Le,Ve,je,Rt,xt.data):D.isCompressedTexture?S.compressedTexSubImage2D(S.TEXTURE_2D,J,et,it,xt.width,xt.height,je,xt.data):S.texSubImage2D(S.TEXTURE_2D,J,et,it,Le,Ve,je,Rt,xt),S.pixelStorei(S.UNPACK_ROW_LENGTH,Bt),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,Pe),S.pixelStorei(S.UNPACK_SKIP_PIXELS,Qe),S.pixelStorei(S.UNPACK_SKIP_ROWS,$e),S.pixelStorei(S.UNPACK_SKIP_IMAGES,Ge),J===0&&Y.generateMipmaps&&S.generateMipmap(S.TEXTURE_2D),ee.unbindTexture()},this.copyTextureToTexture3D=function(D,Y,ie=null,se=null,J=0){D.isTexture!==!0&&(Na("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ie=arguments[0]||null,se=arguments[1]||null,D=arguments[2],Y=arguments[3],J=arguments[4]||0);let Le,Ve,qe,Ke,et,it,je,Rt,Bt,Pe=D.isCompressedTexture?D.mipmaps[J]:D.image;ie!==null?(Le=ie.max.x-ie.min.x,Ve=ie.max.y-ie.min.y,qe=ie.max.z-ie.min.z,Ke=ie.min.x,et=ie.min.y,it=ie.min.z):(Le=Pe.width,Ve=Pe.height,qe=Pe.depth,Ke=0,et=0,it=0),se!==null?(je=se.x,Rt=se.y,Bt=se.z):(je=0,Rt=0,Bt=0);let Qe=ot.convert(Y.format),$e=ot.convert(Y.type),Ge;if(Y.isData3DTexture)L.setTexture3D(Y,0),Ge=S.TEXTURE_3D;else if(Y.isDataArrayTexture||Y.isCompressedArrayTexture)L.setTexture2DArray(Y,0),Ge=S.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}S.pixelStorei(S.UNPACK_FLIP_Y_WEBGL,Y.flipY),S.pixelStorei(S.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),S.pixelStorei(S.UNPACK_ALIGNMENT,Y.unpackAlignment);let xt=S.getParameter(S.UNPACK_ROW_LENGTH),mt=S.getParameter(S.UNPACK_IMAGE_HEIGHT),kn=S.getParameter(S.UNPACK_SKIP_PIXELS),Js=S.getParameter(S.UNPACK_SKIP_ROWS),qn=S.getParameter(S.UNPACK_SKIP_IMAGES);S.pixelStorei(S.UNPACK_ROW_LENGTH,Pe.width),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,Pe.height),S.pixelStorei(S.UNPACK_SKIP_PIXELS,Ke),S.pixelStorei(S.UNPACK_SKIP_ROWS,et),S.pixelStorei(S.UNPACK_SKIP_IMAGES,it),D.isDataTexture||D.isData3DTexture?S.texSubImage3D(Ge,J,je,Rt,Bt,Le,Ve,qe,Qe,$e,Pe.data):Y.isCompressedArrayTexture?S.compressedTexSubImage3D(Ge,J,je,Rt,Bt,Le,Ve,qe,Qe,Pe.data):S.texSubImage3D(Ge,J,je,Rt,Bt,Le,Ve,qe,Qe,$e,Pe),S.pixelStorei(S.UNPACK_ROW_LENGTH,xt),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,mt),S.pixelStorei(S.UNPACK_SKIP_PIXELS,kn),S.pixelStorei(S.UNPACK_SKIP_ROWS,Js),S.pixelStorei(S.UNPACK_SKIP_IMAGES,qn),J===0&&Y.generateMipmaps&&S.generateMipmap(Ge),ee.unbindTexture()},this.initRenderTarget=function(D){_e.get(D).__webglFramebuffer===void 0&&L.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?L.setTextureCube(D,0):D.isData3DTexture?L.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?L.setTexture2DArray(D,0):L.setTexture2D(D,0),ee.unbindTexture()},this.resetState=function(){P=0,T=0,R=null,ee.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===bh?"display-p3":"srgb",t.unpackColorSpace=Tt.workingColorSpace===yl?"display-p3":"srgb"}},Za=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ue(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Ka=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ja=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=x0,this.updateRanges=[],this.version=0,this.uuid=Li()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,o=this.stride;s<o;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Li()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Li()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Hn=new _,yo=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.applyMatrix4(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.applyNormalMatrix(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.transformDirection(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=gi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Lt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=gi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=gi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=gi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=gi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),s=Lt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),s=Lt(s,this.array),o=Lt(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=o,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return new qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},vo=class extends bi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},to=new _,dr=new _,ur=new _,pr=new de,no=new de,Wd=new nt,va=new _,io=new _,xa=new _,sd=new de,Ac=new de,rd=new de,ja=class extends an{constructor(e=new vo){if(super(),this.isSprite=!0,this.type="Sprite",fr===void 0){fr=new It;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ja(t,5);fr.setIndex([0,1,2,0,2,3]),fr.setAttribute("position",new yo(n,3,0,!1)),fr.setAttribute("uv",new yo(n,2,3,!1))}this.geometry=fr,this.material=e,this.center=new de(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),dr.setFromMatrixScale(this.matrixWorld),Wd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ur.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&dr.multiplyScalar(-ur.z);let n=this.material.rotation,s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));let r=this.center;ba(va.set(-.5,-.5,0),ur,r,dr,s,o),ba(io.set(.5,-.5,0),ur,r,dr,s,o),ba(xa.set(.5,.5,0),ur,r,dr,s,o),sd.set(0,0),Ac.set(1,0),rd.set(1,1);let a=e.ray.intersectTriangle(va,io,xa,!1,to);if(a===null&&(ba(io.set(-.5,.5,0),ur,r,dr,s,o),Ac.set(0,1),a=e.ray.intersectTriangle(va,xa,io,!1,to),a===null))return;let c=e.ray.origin.distanceTo(to);c<e.near||c>e.far||t.push({distance:c,point:to.clone(),uv:ls.getInterpolation(to,va,io,xa,sd,Ac,rd,new de),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};ps=class extends Rn{constructor(e=null,t=1,n=1,s,o,r,a,c,l=on,h=on,f,d){super(null,r,a,c,l,h,s,o,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xo=class extends bi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Qa=new _,$a=new _,od=new nt,so=new us,Ma=new Os,Cc=new _,ad=new _,O0=class extends an{constructor(e=new It,t=new xo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,o=t.count;s<o;s++)Qa.fromBufferAttribute(t,s-1),$a.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Qa.distanceTo($a);e.setAttribute("lineDistance",new lt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,o=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ma.copy(n.boundingSphere),Ma.applyMatrix4(s),Ma.radius+=o,e.ray.intersectsSphere(Ma)===!1)return;od.copy(s).invert(),so.copy(e.ray).applyMatrix4(od);let a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let u=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let g=u,m=p-1;g<m;g+=l){let y=h.getX(g),x=h.getX(g+1),v=Ea(this,e,so,c,y,x);v&&t.push(v)}if(this.isLineLoop){let g=h.getX(p-1),m=h.getX(u),y=Ea(this,e,so,c,g,m);y&&t.push(y)}}else{let u=Math.max(0,r.start),p=Math.min(d.count,r.start+r.count);for(let g=u,m=p-1;g<m;g+=l){let y=Ea(this,e,so,c,g,g+1);y&&t.push(y)}if(this.isLineLoop){let g=Ea(this,e,so,c,p-1,u);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};ld=new _,cd=new _,el=class extends O0{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,o=t.count;s<o;s+=2)ld.fromBufferAttribute(t,s),cd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ld.distanceTo(cd);e.setAttribute("lineDistance",new lt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},bo=class extends bi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},hd=new nt,H0=new us,Sa=new Os,Ta=new _,Hs=class extends an{constructor(e=new It,t=new bo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,o=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(s),Sa.radius+=o,e.ray.intersectsSphere(Sa)===!1)return;hd.copy(s).invert(),H0.copy(e.ray).applyMatrix4(hd);let a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let d=Math.max(0,r.start),u=Math.min(l.count,r.start+r.count);for(let p=d,g=u;p<g;p++){let m=l.getX(p);Ta.fromBufferAttribute(f,m),fd(Ta,m,c,s,e,t,this)}}else{let d=Math.max(0,r.start),u=Math.min(f.count,r.start+r.count);for(let p=d,g=u;p<g;p++)Ta.fromBufferAttribute(f,p),fd(Ta,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};Ar=class extends Rn{constructor(e,t,n,s,o,r,a,c,l){super(e,t,n,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),o=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),o+=n.distanceTo(s),t.push(o),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,o=n.length,r;t?r=t:r=e*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(o-1);let h=n[s],d=n[s+1]-h,u=(r-h)/d;return(s+u)/(o-1)}getTangent(e,t){let s=e-1e-4,o=e+1e-4;s<0&&(s=0),o>1&&(o=1);let r=this.getPoint(s),a=this.getPoint(o),c=t||(r.isVector2?new de:new _);return c.copy(a).sub(r).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new _,s=[],o=[],r=[],a=new _,c=new nt;for(let u=0;u<=e;u++){let p=u/e;s[u]=this.getTangentAt(p,new _)}o[0]=new _,r[0]=new _;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let u=1;u<=e;u++){if(o[u]=o[u-1].clone(),r[u]=r[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(rn(s[u-1].dot(s[u]),-1,1));o[u].applyMatrix4(c.makeRotationAxis(a,p))}r[u].crossVectors(s[u],o[u])}if(t===!0){let u=Math.acos(rn(o[0].dot(o[e]),-1,1));u/=e,s[0].dot(a.crossVectors(o[0],o[e]))>0&&(u=-u);for(let p=1;p<=e;p++)o[p].applyMatrix4(c.makeRotationAxis(s[p],u*p)),r[p].crossVectors(s[p],o[p])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Mo=class extends oi{constructor(e=0,t=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new de){let n=t,s=Math.PI*2,o=this.aEndAngle-this.aStartAngle,r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);let a=this.aStartAngle+e*o,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,u=l-this.aY;c=d*h-u*f+this.aX,l=d*f+u*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},z0=class extends Mo{constructor(e,t,n,s,o,r){super(e,t,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}};_a=new _,Pc=new Sh,Ic=new Sh,Dc=new Sh,An=class extends oi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new _){let n=t,s=this.points,o=s.length,r=(o-(this.closed?0:1))*e,a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%o]:(_a.subVectors(s[0],s[1]).add(s[0]),l=_a);let f=s[a%o],d=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(_a.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=_a),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(f),u),g=Math.pow(f.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(h),u);g<1e-4&&(g=1),p<1e-4&&(p=g),m<1e-4&&(m=g),Pc.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,p,g,m),Ic.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,p,g,m),Dc.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,p,g,m)}else this.curveType==="catmullrom"&&(Pc.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),Ic.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),Dc.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return n.set(Pc.calc(c),Ic.calc(c),Dc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new _().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};tl=class extends oi{constructor(e=new de,t=new de,n=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new de){let n=t,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(fo(e,s.x,o.x,r.x,a.x),fo(e,s.y,o.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},B0=class extends oi{constructor(e=new _,t=new _,n=new _,s=new _){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new _){let n=t,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(fo(e,s.x,o.x,r.x,a.x),fo(e,s.y,o.y,r.y,a.y),fo(e,s.z,o.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},nl=class extends oi{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},k0=class extends oi{constructor(e=new _,t=new _){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new _){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},il=class extends oi{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){let n=t,s=this.v0,o=this.v1,r=this.v2;return n.set(ho(e,s.x,o.x,r.x),ho(e,s.y,o.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sl=class extends oi{constructor(e=new _,t=new _,n=new _){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new _){let n=t,s=this.v0,o=this.v1,r=this.v2;return n.set(ho(e,s.x,o.x,r.x),ho(e,s.y,o.y,r.y),ho(e,s.z,o.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rl=class extends oi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let n=t,s=this.points,o=(s.length-1)*e,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],h=s[r>s.length-2?s.length-1:r+1],f=s[r>s.length-3?s.length-1:r+2];return n.set(dd(a,c.x,l.x,h.x,f.x),dd(a,c.y,l.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new de().fromArray(s))}return this}},ol=Object.freeze({__proto__:null,ArcCurve:z0,CatmullRomCurve3:An,CubicBezierCurve:tl,CubicBezierCurve3:B0,EllipseCurve:Mo,LineCurve:nl,LineCurve3:k0,QuadraticBezierCurve:il,QuadraticBezierCurve3:sl,SplineCurve:rl}),F0=class extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ol[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),o=0;for(;o<s.length;){if(s[o]>=n){let r=s[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,t)}o++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,o=this.curves;s<o.length;s++){let r=o[s],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,c=r.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ol[s.type]().fromJSON(s))}return this}},zs=class extends F0{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new nl(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let o=new il(this.currentPoint.clone(),new de(e,t),new de(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,o,r){let a=new tl(this.currentPoint.clone(),new de(e,t),new de(n,s),new de(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new rl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,o,r){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,o,r),this}absarc(e,t,n,s,o,r){return this.absellipse(e,t,n,n,s,o,r),this}ellipse(e,t,n,s,o,r,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,o,r,a,c),this}absellipse(e,t,n,s,o,r,a,c){let l=new Mo(e,t,n,s,o,r,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},G0=class i extends It{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=rn(s,0,Math.PI*2);let o=[],r=[],a=[],c=[],l=[],h=1/t,f=new _,d=new de,u=new _,p=new _,g=new _,m=0,y=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,y=e[x+1].y-e[x].y,u.x=y*1,u.y=-m,u.z=y*0,g.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case e.length-1:c.push(g.x,g.y,g.z);break;default:m=e[x+1].x-e[x].x,y=e[x+1].y-e[x].y,u.x=y*1,u.y=-m,u.z=y*0,p.copy(u),u.x+=g.x,u.y+=g.y,u.z+=g.z,u.normalize(),c.push(u.x,u.y,u.z),g.copy(p)}for(let x=0;x<=t;x++){let v=n+x*h*s,M=Math.sin(v),P=Math.cos(v);for(let T=0;T<=e.length-1;T++){f.x=e[T].x*M,f.y=e[T].y,f.z=e[T].x*P,r.push(f.x,f.y,f.z),d.x=x/t,d.y=T/(e.length-1),a.push(d.x,d.y);let R=c[3*T+0]*M,w=c[3*T+1],I=c[3*T+0]*P;l.push(R,w,I)}}for(let x=0;x<t;x++)for(let v=0;v<e.length-1;v++){let M=v+x*e.length,P=M,T=M+e.length,R=M+e.length+1,w=M+1;o.push(P,T,w),o.push(R,w,T)}this.setIndex(o),this.setAttribute("position",new lt(r,3)),this.setAttribute("uv",new lt(a,2)),this.setAttribute("normal",new lt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},jn=class i extends G0{constructor(e=1,t=1,n=4,s=8){let o=new zs;o.absarc(0,-t/2,e,Math.PI*1.5,0),o.absarc(0,t/2,e,0,Math.PI*.5),super(o.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},ms=class i extends It{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let o=[],r=[],a=[],c=[],l=new _,h=new de;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let u=n+f/t*s;l.x=e*Math.cos(u),l.y=e*Math.sin(u),r.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(r[d]/e+1)/2,h.y=(r[d+1]/e+1)/2,c.push(h.x,h.y)}for(let f=1;f<=t;f++)o.push(f,f+1,0);this.setIndex(o),this.setAttribute("position",new lt(r,3)),this.setAttribute("normal",new lt(a,3)),this.setAttribute("uv",new lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Xe=class i extends It{constructor(e=1,t=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),o=Math.floor(o);let h=[],f=[],d=[],u=[],p=0,g=[],m=n/2,y=0;x(),r===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new lt(f,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(u,2));function x(){let M=new _,P=new _,T=0,R=(t-e)/n;for(let w=0;w<=o;w++){let I=[],b=w/o,E=b*(t-e)+e;for(let H=0;H<=s;H++){let U=H/s,z=U*c+a,C=Math.sin(z),N=Math.cos(z);P.x=E*C,P.y=-b*n+m,P.z=E*N,f.push(P.x,P.y,P.z),M.set(C,R,N).normalize(),d.push(M.x,M.y,M.z),u.push(U,1-b),I.push(p++)}g.push(I)}for(let w=0;w<s;w++)for(let I=0;I<o;I++){let b=g[I][w],E=g[I+1][w],H=g[I+1][w+1],U=g[I][w+1];e>0&&(h.push(b,E,U),T+=3),t>0&&(h.push(E,H,U),T+=3)}l.addGroup(y,T,0),y+=T}function v(M){let P=p,T=new de,R=new _,w=0,I=M===!0?e:t,b=M===!0?1:-1;for(let H=1;H<=s;H++)f.push(0,m*b,0),d.push(0,b,0),u.push(.5,.5),p++;let E=p;for(let H=0;H<=s;H++){let z=H/s*c+a,C=Math.cos(z),N=Math.sin(z);R.x=I*N,R.y=m*b,R.z=I*C,f.push(R.x,R.y,R.z),d.push(0,b,0),T.x=C*.5+.5,T.y=N*.5*b+.5,u.push(T.x,T.y),p++}for(let H=0;H<s;H++){let U=P+H,z=E+H;M===!0?h.push(z,z+1,U):h.push(z+1,z,U),w+=3}l.addGroup(y,w,M===!0?1:2),y+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qn=class i extends Xe{constructor(e=1,t=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,e,t,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ni=class extends zs{constructor(e){super(e),this.uuid=Li(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new zs().fromJSON(s))}return this}},zv={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,o=Xd(i,0,s,t,!0),r=[];if(!o||o.next===o.prev)return r;let a,c,l,h,f,d,u;if(n&&(o=Vv(i,e,o,t)),i.length>80*t){a=l=i[0],c=h=i[1];for(let p=t;p<s;p+=t)f=i[p],d=i[p+1],f<a&&(a=f),d<c&&(c=d),f>l&&(l=f),d>h&&(h=d);u=Math.max(l-a,h-c),u=u!==0?32767/u:0}return Eo(o,r,t,a,c,u,0),r}};hs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,o=0;o<t;s=o++)n+=e[s].x*e[o].y-e[o].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],o=[];pd(e),md(n,e);let r=e.length;t.forEach(pd);for(let c=0;c<t.length;c++)s.push(r),r+=t[c].length,md(n,t[c]);let a=zv.triangulate(n,s);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}};_o=class i extends It{constructor(e=new Ni([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];r(l)}this.setAttribute("position",new lt(s,3)),this.setAttribute("uv",new lt(o,2)),this.computeVertexNormals();function r(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:u-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,y=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:tx,v,M=!1,P,T,R,w;y&&(v=y.getSpacedPoints(h),M=!0,d=!1,P=y.computeFrenetFrames(h,!1),T=new _,R=new _,w=new _),d||(m=0,u=0,p=0,g=0);let I=a.extractPoints(l),b=I.shape,E=I.holes;if(!hs.isClockWise(b)){b=b.reverse();for(let K=0,S=E.length;K<S;K++){let $=E[K];hs.isClockWise($)&&(E[K]=$.reverse())}}let U=hs.triangulateShape(b,E),z=b;for(let K=0,S=E.length;K<S;K++){let $=E[K];b=b.concat($)}function C(K,S,$){return S||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(S,$)}let N=b.length,O=U.length;function B(K,S,$){let le,te,ee,Ie=K.x-S.x,_e=K.y-S.y,L=$.x-K.x,A=$.y-K.y,Z=Ie*Ie+_e*_e,ce=Ie*A-_e*L;if(Math.abs(ce)>Number.EPSILON){let ve=Math.sqrt(Z),he=Math.sqrt(L*L+A*A),we=S.x-_e/ve,Te=S.y+Ie/ve,G=$.x-A/he,ue=$.y+L/he,ne=((G-we)*A-(ue-Te)*L)/(Ie*A-_e*L);le=we+Ie*ne-K.x,te=Te+_e*ne-K.y;let Re=le*le+te*te;if(Re<=2)return new de(le,te);ee=Math.sqrt(Re/2)}else{let ve=!1;Ie>Number.EPSILON?L>Number.EPSILON&&(ve=!0):Ie<-Number.EPSILON?L<-Number.EPSILON&&(ve=!0):Math.sign(_e)===Math.sign(A)&&(ve=!0),ve?(le=-_e,te=Ie,ee=Math.sqrt(Z)):(le=Ie,te=_e,ee=Math.sqrt(Z/2))}return new de(le/ee,te/ee)}let q=[];for(let K=0,S=z.length,$=S-1,le=K+1;K<S;K++,$++,le++)$===S&&($=0),le===S&&(le=0),q[K]=B(z[K],z[$],z[le]);let F=[],oe,k=q.concat();for(let K=0,S=E.length;K<S;K++){let $=E[K];oe=[];for(let le=0,te=$.length,ee=te-1,Ie=le+1;le<te;le++,ee++,Ie++)ee===te&&(ee=0),Ie===te&&(Ie=0),oe[le]=B($[le],$[ee],$[Ie]);F.push(oe),k=k.concat(oe)}for(let K=0;K<m;K++){let S=K/m,$=u*Math.cos(S*Math.PI/2),le=p*Math.sin(S*Math.PI/2)+g;for(let te=0,ee=z.length;te<ee;te++){let Ie=C(z[te],q[te],le);Q(Ie.x,Ie.y,-$)}for(let te=0,ee=E.length;te<ee;te++){let Ie=E[te];oe=F[te];for(let _e=0,L=Ie.length;_e<L;_e++){let A=C(Ie[_e],oe[_e],le);Q(A.x,A.y,-$)}}}let ae=p+g;for(let K=0;K<N;K++){let S=d?C(b[K],k[K],ae):b[K];M?(R.copy(P.normals[0]).multiplyScalar(S.x),T.copy(P.binormals[0]).multiplyScalar(S.y),w.copy(v[0]).add(R).add(T),Q(w.x,w.y,w.z)):Q(S.x,S.y,0)}for(let K=1;K<=h;K++)for(let S=0;S<N;S++){let $=d?C(b[S],k[S],ae):b[S];M?(R.copy(P.normals[K]).multiplyScalar($.x),T.copy(P.binormals[K]).multiplyScalar($.y),w.copy(v[K]).add(R).add(T),Q(w.x,w.y,w.z)):Q($.x,$.y,f/h*K)}for(let K=m-1;K>=0;K--){let S=K/m,$=u*Math.cos(S*Math.PI/2),le=p*Math.sin(S*Math.PI/2)+g;for(let te=0,ee=z.length;te<ee;te++){let Ie=C(z[te],q[te],le);Q(Ie.x,Ie.y,f+$)}for(let te=0,ee=E.length;te<ee;te++){let Ie=E[te];oe=F[te];for(let _e=0,L=Ie.length;_e<L;_e++){let A=C(Ie[_e],oe[_e],le);M?Q(A.x,A.y+v[h-1].y,v[h-1].x+$):Q(A.x,A.y,f+$)}}}W(),j();function W(){let K=s.length/3;if(d){let S=0,$=N*S;for(let le=0;le<O;le++){let te=U[le];Ae(te[2]+$,te[1]+$,te[0]+$)}S=h+m*2,$=N*S;for(let le=0;le<O;le++){let te=U[le];Ae(te[0]+$,te[1]+$,te[2]+$)}}else{for(let S=0;S<O;S++){let $=U[S];Ae($[2],$[1],$[0])}for(let S=0;S<O;S++){let $=U[S];Ae($[0]+N*h,$[1]+N*h,$[2]+N*h)}}n.addGroup(K,s.length/3-K,0)}function j(){let K=s.length/3,S=0;me(z,S),S+=z.length;for(let $=0,le=E.length;$<le;$++){let te=E[$];me(te,S),S+=te.length}n.addGroup(K,s.length/3-K,1)}function me(K,S){let $=K.length;for(;--$>=0;){let le=$,te=$-1;te<0&&(te=K.length-1);for(let ee=0,Ie=h+m*2;ee<Ie;ee++){let _e=N*ee,L=N*(ee+1),A=S+le+_e,Z=S+te+_e,ce=S+te+L,ve=S+le+L;re(A,Z,ce,ve)}}}function Q(K,S,$){c.push(K),c.push(S),c.push($)}function Ae(K,S,$){ye(K),ye(S),ye($);let le=s.length/3,te=x.generateTopUV(n,s,le-3,le-2,le-1);Se(te[0]),Se(te[1]),Se(te[2])}function re(K,S,$,le){ye(K),ye(S),ye(le),ye(S),ye($),ye(le);let te=s.length/3,ee=x.generateSideWallUV(n,s,te-6,te-3,te-2,te-1);Se(ee[0]),Se(ee[1]),Se(ee[3]),Se(ee[1]),Se(ee[2]),Se(ee[3])}function ye(K){s.push(c[K*3+0]),s.push(c[K*3+1]),s.push(c[K*3+2])}function Se(K){o.push(K.x),o.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return nx(t,n,e)}static fromJSON(e,t){let n=[];for(let o=0,r=e.shapes.length;o<r;o++){let a=t[e.shapes[o]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ol[s.type]().fromJSON(s)),new i(n,e.options)}},tx={generateTopUV:function(i,e,t,n,s){let o=e[t*3],r=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new de(o,r),new de(a,c),new de(l,h)]},generateSideWallUV:function(i,e,t,n,s,o){let r=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],f=e[n*3+2],d=e[s*3],u=e[s*3+1],p=e[s*3+2],g=e[o*3],m=e[o*3+1],y=e[o*3+2];return Math.abs(a-h)<Math.abs(r-l)?[new de(r,1-c),new de(l,1-f),new de(d,1-p),new de(g,1-y)]:[new de(a,1-c),new de(h,1-f),new de(u,1-p),new de(m,1-y)]}};Cr=class i extends It{constructor(e=new Ni([new de(0,.5),new de(-.5,-.5),new de(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],o=[],r=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new lt(s,3)),this.setAttribute("normal",new lt(o,3)),this.setAttribute("uv",new lt(r,2));function l(h){let f=s.length/3,d=h.extractPoints(t),u=d.shape,p=d.holes;hs.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,y=p.length;m<y;m++){let x=p[m];hs.isClockWise(x)===!0&&(p[m]=x.reverse())}let g=hs.triangulateShape(u,p);for(let m=0,y=p.length;m<y;m++){let x=p[m];u=u.concat(x)}for(let m=0,y=u.length;m<y;m++){let x=u[m];s.push(x.x,x.y,0),o.push(0,0,1),r.push(x.x,x.y)}for(let m=0,y=g.length;m<y;m++){let x=g[m],v=x[0]+f,M=x[1]+f,P=x[2]+f;n.push(v,M,P),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return ix(t,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let r=t[e.shapes[s]];n.push(r)}return new i(n,e.curveSegments)}};ht=class i extends It{constructor(e=1,t=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(r+a,Math.PI),l=0,h=[],f=new _,d=new _,u=[],p=[],g=[],m=[];for(let y=0;y<=n;y++){let x=[],v=y/n,M=0;y===0&&r===0?M=.5/t:y===n&&c===Math.PI&&(M=-.5/t);for(let P=0;P<=t;P++){let T=P/t;f.x=-e*Math.cos(s+T*o)*Math.sin(r+v*a),f.y=e*Math.cos(r+v*a),f.z=e*Math.sin(s+T*o)*Math.sin(r+v*a),p.push(f.x,f.y,f.z),d.copy(f).normalize(),g.push(d.x,d.y,d.z),m.push(T+M,1-v),x.push(l++)}h.push(x)}for(let y=0;y<n;y++)for(let x=0;x<t;x++){let v=h[y][x+1],M=h[y][x],P=h[y+1][x],T=h[y+1][x+1];(y!==0||r>0)&&u.push(v,M,T),(y!==n-1||c<Math.PI)&&u.push(M,P,T)}this.setIndex(u),this.setAttribute("position",new lt(p,3)),this.setAttribute("normal",new lt(g,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},gt=class i extends It{constructor(e=1,t=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);let r=[],a=[],c=[],l=[],h=new _,f=new _,d=new _;for(let u=0;u<=n;u++)for(let p=0;p<=s;p++){let g=p/s*o,m=u/n*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(g),f.y=(e+t*Math.cos(m))*Math.sin(g),f.z=t*Math.sin(m),a.push(f.x,f.y,f.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),d.subVectors(f,h).normalize(),c.push(d.x,d.y,d.z),l.push(p/s),l.push(u/n)}for(let u=1;u<=n;u++)for(let p=1;p<=s;p++){let g=(s+1)*u+p-1,m=(s+1)*(u-1)+p-1,y=(s+1)*(u-1)+p,x=(s+1)*u+p;r.push(g,m,x),r.push(m,y,x)}this.setIndex(r),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(c,3)),this.setAttribute("uv",new lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Vn=class i extends It{constructor(e=new sl(new _(-1,-1,0),new _(-1,1,0),new _(1,1,0)),t=64,n=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:o};let r=e.computeFrenetFrames(t,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let a=new _,c=new _,l=new de,h=new _,f=[],d=[],u=[],p=[];g(),this.setIndex(p),this.setAttribute("position",new lt(f,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(u,2));function g(){for(let v=0;v<t;v++)m(v);m(o===!1?t:0),x(),y()}function m(v){h=e.getPointAt(v/t,h);let M=r.normals[v],P=r.binormals[v];for(let T=0;T<=s;T++){let R=T/s*Math.PI*2,w=Math.sin(R),I=-Math.cos(R);c.x=I*M.x+w*P.x,c.y=I*M.y+w*P.y,c.z=I*M.z+w*P.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,f.push(a.x,a.y,a.z)}}function y(){for(let v=1;v<=t;v++)for(let M=1;M<=s;M++){let P=(s+1)*(v-1)+(M-1),T=(s+1)*v+(M-1),R=(s+1)*v+M,w=(s+1)*(v-1)+M;p.push(P,T,w),p.push(T,R,w)}}function x(){for(let v=0;v<=t;v++)for(let M=0;M<=s;M++)l.x=v/t,l.y=M/s,u.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ol[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},al=class extends ct{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Nt=class extends bi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xh,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ai=class extends Nt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new de(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return rn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ll=class extends bi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xh,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};Pr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],o=t[n-1];n:{e:{let r;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<o)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(o=s,s=t[++n],e<s)break e}r=t.length;break t}if(!(e>=o)){let a=t[1];e<a&&(n=2,o=a);for(let c=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=o,o=t[--n-1],e>=o)break e}r=n,n=0;break t}break n}for(;n<r;){let a=n+r>>>1;e<t[a]?r=a:n=a+1}if(s=t[n],o=t[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,s)}return this.interpolate_(n,o,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s;for(let r=0;r!==s;++r)t[r]=n[o+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},X0=class extends Pr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:df,endingEnd:df}}intervalChanged_(e,t,n){let s=this.parameterPositions,o=e-2,r=e+1,a=s[o],c=s[r];if(a===void 0)switch(this.getSettings_().endingStart){case uf:o=e,a=2*t-n;break;case pf:o=s.length-2,a=t+s[o]-s[o+1];break;default:o=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case uf:r=e,c=2*n-t;break;case pf:r=1,c=n+s[1]-s[0];break;default:r=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=o*h,this._offsetNext=r*h}interpolate_(e,t,n,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(n-t)/(s-t),g=p*p,m=g*p,y=-d*m+2*d*g-d*p,x=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*p+1,v=(-1-u)*m+(1.5+u)*g+.5*p,M=u*m-u*g;for(let P=0;P!==a;++P)o[P]=y*r[h+P]+x*r[l+P]+v*r[c+P]+M*r[f+P];return o}},Y0=class extends Pr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),f=1-h;for(let d=0;d!==a;++d)o[d]=r[l+d]*f+r[c+d]*h;return o}},q0=class extends Pr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Mi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Aa(t,this.TimeBufferType),this.values=Aa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Aa(e.times,Array),values:Aa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new q0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Y0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new X0(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ua:t=this.InterpolantFactoryMethodDiscrete;break;case v0:t=this.InterpolantFactoryMethodLinear;break;case ec:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ua;case this.InterpolantFactoryMethodLinear:return v0;case this.InterpolantFactoryMethodSmooth:return ec}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,o=0,r=s-1;for(;o!==s&&n[o]<e;)++o;for(;r!==-1&&n[r]>t;)--r;if(++r,o!==0||r!==s){o>=r&&(r=Math.max(r,1),o=r-1);let a=this.getValueSize();this.times=n.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,o=n.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let a=0;a!==o;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(r!==null&&r>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,r),e=!1;break}r=c}if(s!==void 0&&sx(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ec,o=e.length-1,r=1;for(let a=1;a<o;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let f=a*n,d=f-n,u=f+n;for(let p=0;p!==n;++p){let g=t[f+p];if(g!==t[d+p]||g!==t[u+p]){c=!0;break}}}if(c){if(a!==r){e[r]=e[a];let f=a*n,d=r*n;for(let u=0;u!==n;++u)t[d+u]=t[f+u]}++r}}if(o>0){e[r]=e[o];for(let a=o*n,c=r*n,l=0;l!==n;++l)t[c+l]=t[a+l];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Mi.prototype.TimeBufferType=Float32Array;Mi.prototype.ValueBufferType=Float32Array;Mi.prototype.DefaultInterpolation=v0;ks=class extends Mi{constructor(e,t,n){super(e,t,n)}};ks.prototype.ValueTypeName="bool";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=Ua;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;Z0=class extends Mi{};Z0.prototype.ValueTypeName="color";K0=class extends Mi{};K0.prototype.ValueTypeName="number";J0=class extends Pr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)_n.slerpFlat(o,0,r,l-a,r,l,c);return o}},cl=class extends Mi{InterpolantFactoryMethodLinear(e){return new J0(this.times,this.values,this.getValueSize(),e)}};cl.prototype.ValueTypeName="quaternion";cl.prototype.InterpolantFactoryMethodSmooth=void 0;Fs=class extends Mi{constructor(e,t,n){super(e,t,n)}};Fs.prototype.ValueTypeName="string";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=Ua;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;j0=class extends Mi{};j0.prototype.ValueTypeName="vector";Q0=class{constructor(e,t,n){let s=this,o=!1,r=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,o===!1&&s.onStart!==void 0&&s.onStart(h,r,a),o=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let u=l[f],p=l[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null}}},rx=new Q0,$0=class{constructor(e){this.manager=e!==void 0?e:rx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,o){n.load(e,s,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};$0.DEFAULT_MATERIAL_NAME="__DEFAULT";Ir=class extends an{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},hl=class extends Ir{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Lc=new nt,gd=new _,yd=new _,wo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new go,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;gd.setFromMatrixPosition(e.matrixWorld),t.position.copy(gd),yd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yd),t.updateMatrixWorld(),Lc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Lc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},eh=class extends wo{constructor(){super(new fn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Sr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,o=e.distance||t.far;(n!==t.fov||s!==t.aspect||o!==t.far)&&(t.fov=n,t.aspect=s,t.far=o,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},fl=class extends Ir{constructor(e,t,n=0,s=Math.PI/3,o=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.distance=n,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new eh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},vd=new nt,ro=new _,Nc=new _,th=class extends wo{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new de(4,2),this._viewportCount=6,this._viewports=[new At(2,1,1,1),new At(0,1,1,1),new At(3,1,1,1),new At(1,1,1,1),new At(3,0,1,1),new At(1,0,1,1)],this._cubeDirections=[new _(1,0,0),new _(-1,0,0),new _(0,0,1),new _(0,0,-1),new _(0,1,0),new _(0,-1,0)],this._cubeUps=[new _(0,1,0),new _(0,1,0),new _(0,1,0),new _(0,1,0),new _(0,0,1),new _(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,o=e.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),ro.setFromMatrixPosition(e.matrixWorld),n.position.copy(ro),Nc.copy(n.position),Nc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Nc),n.updateMatrixWorld(),s.makeTranslation(-ro.x,-ro.y,-ro.z),vd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vd)}},Gs=class extends Ir{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new th}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},nh=class extends wo{constructor(){super(new _r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gs=class extends Ir{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new nh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Dr=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=xd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=xd();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};Th="\\[\\]\\.:\\/",ox=new RegExp("["+Th+"]","g"),_h="[^"+Th+"]",ax="[^"+Th.replace("\\.","")+"]",lx=/((?:WC+[\/:])*)/.source.replace("WC",_h),cx=/(WCOD+)?/.source.replace("WCOD",ax),hx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_h),fx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_h),dx=new RegExp("^"+lx+cx+hx+fx+"$"),ux=["material","materials","bones","map"],ih=class{constructor(e,t,n){let s=n||Yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=n.length;s!==o;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Yt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ox,"")}static parseTrackName(e){let t=dx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=n.nodeName.substring(s+1);ux.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(o){for(let r=0;r<o.length;r++){let a=o[r];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,o=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[s];if(r===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Yt.Composite=ih;Yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Yt.prototype.GetterByBindingType=[Yt.prototype._getValue_direct,Yt.prototype._getValue_array,Yt.prototype._getValue_arrayElement,Yt.prototype._getValue_toArray];Yt.prototype.SetterByBindingTypeAndVersioning=[[Yt.prototype._setValue_direct,Yt.prototype._setValue_direct_setNeedsUpdate,Yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_array,Yt.prototype._setValue_array_setNeedsUpdate,Yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_arrayElement,Yt.prototype._setValue_arrayElement_setNeedsUpdate,Yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_fromArray,Yt.prototype._setValue_fromArray_setNeedsUpdate,Yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];dM=new Float32Array(1),bd=new nt,dl=class{constructor(e,t,n=0,s=1/0){this.ray=new us(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new mo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return bd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bd),this}intersectObject(e,t=!0,n=[]){return sh(e,this,n,t),n.sort(Md),n}intersectObjects(e,t=!0,n=[]){for(let s=0,o=e.length;s<o;s++)sh(e[s],this,n,t);return n.sort(Md),n}};Ro=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(rn(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},ul=class extends Zi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:rh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=rh)});function mx(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function gx(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function yx(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Jd),this.state=Ht.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function vx(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Vs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ht.DOLLY;break;case Vs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ht.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ht.ROTATE}break;case Vs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ht.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ht.PAN}break;default:this.state=Ht.NONE}this.state!==Ht.NONE&&this.dispatchEvent(Rh)}function xx(i){switch(this.state){case Ht.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ht.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ht.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function bx(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ht.NONE||(i.preventDefault(),this.dispatchEvent(Rh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Jd))}function Mx(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function Ex(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ws.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Ht.TOUCH_ROTATE;break;case Ws.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Ht.TOUCH_PAN;break;default:this.state=Ht.NONE}break;case 2:switch(this.touches.TWO){case Ws.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ht.TOUCH_DOLLY_PAN;break;case Ws.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ht.TOUCH_DOLLY_ROTATE;break;default:this.state=Ht.NONE}break;default:this.state=Ht.NONE}this.state!==Ht.NONE&&this.dispatchEvent(Rh)}function Sx(i){switch(this._trackPointer(i),this.state){case Ht.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ht.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ht.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ht.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ht.NONE}}function Tx(i){this.enabled!==!1&&i.preventDefault()}function _x(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function wx(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Zd,Rh,Jd,bl,Kd,px,gn,Xn,Ht,wh,Ml,jd=bt(()=>{Ct();Zd={type:"change"},Rh={type:"start"},Jd={type:"end"},bl=new us,Kd=new Jn,px=Math.cos(70*Co.DEG2RAD),gn=new _,Xn=2*Math.PI,Ht={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},wh=1e-6,Ml=class extends ul{constructor(e,t=null){super(e,t),this.state=Ht.NONE,this.enabled=!0,this.target=new _,this.cursor=new _,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Vs.ROTATE,MIDDLE:Vs.DOLLY,RIGHT:Vs.PAN},this.touches={ONE:Ws.ROTATE,TWO:Ws.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new _,this._lastQuaternion=new _n,this._lastTargetPosition=new _,this._quat=new _n().setFromUnitVectors(e.up,new _(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ro,this._sphericalDelta=new Ro,this._scale=1,this._panOffset=new _,this._rotateStart=new de,this._rotateEnd=new de,this._rotateDelta=new de,this._panStart=new de,this._panEnd=new de,this._panDelta=new de,this._dollyStart=new de,this._dollyEnd=new de,this._dollyDelta=new de,this._dollyDirection=new _,this._mouse=new de,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=gx.bind(this),this._onPointerDown=mx.bind(this),this._onPointerUp=yx.bind(this),this._onContextMenu=Tx.bind(this),this._onMouseWheel=bx.bind(this),this._onKeyDown=Mx.bind(this),this._onTouchStart=Ex.bind(this),this._onTouchMove=Sx.bind(this),this._onMouseDown=vx.bind(this),this._onMouseMove=xx.bind(this),this._interceptControlDown=_x.bind(this),this._interceptControlUp=wx.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Zd),this.update(),this.state=Ht.NONE}update(e=null){let t=this.object.position;gn.copy(t).sub(this.target),gn.applyQuaternion(this._quat),this._spherical.setFromVector3(gn),this.autoRotate&&this.state===Ht.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Xn:n>Math.PI&&(n-=Xn),s<-Math.PI?s+=Xn:s>Math.PI&&(s-=Xn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=r!=this._spherical.radius}if(gn.setFromSpherical(this._spherical),gn.applyQuaternion(this._quatInverse),t.copy(this.target).add(gn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let a=gn.length();r=this._clampDistance(a*this._scale);let c=a-r;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),o=!!c}else if(this.object.isOrthographicCamera){let a=new _(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=c!==this.object.zoom;let l=new _(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),r=gn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(bl.origin.copy(this.object.position),bl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(bl.direction))<px?this.object.lookAt(this.target):(Kd.setFromNormalAndCoplanarPoint(this.object.up,this.target),bl.intersectPlane(Kd,this.target))))}else if(this.object.isOrthographicCamera){let r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>wh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>wh||this._lastTargetPosition.distanceToSquared(this.target)>wh?(this.dispatchEvent(Zd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Xn/60*this.autoRotateSpeed*e:Xn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){gn.setFromMatrixColumn(t,0),gn.multiplyScalar(-e),this._panOffset.add(gn)}_panUp(e,t){this.screenSpacePanning===!0?gn.setFromMatrixColumn(t,1):(gn.setFromMatrixColumn(t,0),gn.crossVectors(this.object.up,gn)),gn.multiplyScalar(e),this._panOffset.add(gn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;gn.copy(s).sub(this.target);let o=gn.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*o/n.clientHeight,this.object.matrix),this._panUp(2*t*o/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,o=t-n.top,r=n.width,a=n.height;this._mouse.x=s/r*2-1,this._mouse.y=-(o/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Xn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Xn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Xn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Xn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Xn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Xn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,o=Math.sqrt(n*n+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),o=.5*(e.pageY+n.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Xn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Xn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,o=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new de,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}});var vs,El=bt(()=>{vs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`}});var Cn,Rx,Ah,Ax,li,xs=bt(()=>{Ct();Cn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Rx=new _r(-1,1,1,-1,0,1),Ah=class extends It{constructor(){super(),this.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new lt([0,2,0,0,2,0],2))}},Ax=new Ah,li=class{constructor(e){this._mesh=new X(Ax,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Rx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}});var Ur,Ch=bt(()=>{Ct();xs();Ur=class extends Cn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof ct?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ln.clone(e.uniforms),this.material=new ct({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new li(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}});var Po,Sl,Ph=bt(()=>{xs();Po=class extends Cn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}},Sl=class extends Cn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}});var Tl,Qd=bt(()=>{Ct();El();Ch();Ph();Ph();Tl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new de);this._width=n.width,this._height=n.height,t=new Xt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:tn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ur(vs),this.copyPass.material.blending=dn,this.clock=new Dr}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,o=this.passes.length;s<o;s++){let r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Po!==void 0&&(r instanceof Po?n=!0:r instanceof Sl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new de);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var _l,$d=bt(()=>{Ct();xs();_l=class extends Cn{constructor(e,t,n=null,s=null,o=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ue}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(o=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=s}}});var eu,tu=bt(()=>{Ct();eu={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ue(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`}});var Or,nu=bt(()=>{Ct();xs();El();tu();Or=class i extends Cn{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new de(e.x,e.y):new de(256,256),this.clearColor=new Ue(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Xt(o,r,{type:tn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let d=new Xt(o,r,{type:tn});d.texture.name="UnrealBloomPass.h"+f,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new Xt(o,r,{type:tn});u.texture.name="UnrealBloomPass.v"+f,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),o=Math.round(o/2),r=Math.round(r/2)}let a=eu;this.highPassUniforms=ln.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ct({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new de(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new _(1,1,1),new _(1,1,1),new _(1,1,1),new _(1,1,1),new _(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=vs;this.copyUniforms=ln.clone(h.uniforms),this.blendMaterial=new ct({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Tn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ue,this.oldClearAlpha=1,this.basic=new St,this.fsQuad=new li(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(n,s),this.renderTargetsVertical[o].setSize(n,s),this.separableBlurMaterials[o].uniforms.invSize.value=new de(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,o){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),o&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=r}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new ct({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new de(.5,.5)},direction:{value:new de(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new ct({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Or.BlurDirectionX=new de(1,0);Or.BlurDirectionY=new de(0,1)});var iu,su=bt(()=>{iu={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`}});var wl,ru=bt(()=>{Ct();xs();su();wl=class extends Cn{constructor(){super();let e=iu;this.uniforms=ln.clone(e.uniforms),this.material=new al({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new li(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Tt.getTransfer(this._outputColorSpace)===kt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===lh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ch?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===hh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ao?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===fh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===dh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}});var Io,Do,Rl,Al=bt(()=>{Ct();Io={name:"SMAAEdgesShader",defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new de(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		void SMAAEdgeDetectionVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0,  1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4(  1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 2 ] = texcoord.xyxy + resolution.xyxy * vec4( -2.0, 0.0, 0.0,  2.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAAEdgeDetectionVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		vec4 SMAAColorEdgeDetectionPS( vec2 texcoord, vec4 offset[3], sampler2D colorTex ) {
			vec2 threshold = vec2( SMAA_THRESHOLD, SMAA_THRESHOLD );

			// Calculate color deltas:
			vec4 delta;
			vec3 C = texture2D( colorTex, texcoord ).rgb;

			vec3 Cleft = texture2D( colorTex, offset[0].xy ).rgb;
			vec3 t = abs( C - Cleft );
			delta.x = max( max( t.r, t.g ), t.b );

			vec3 Ctop = texture2D( colorTex, offset[0].zw ).rgb;
			t = abs( C - Ctop );
			delta.y = max( max( t.r, t.g ), t.b );

			// We do the usual threshold:
			vec2 edges = step( threshold, delta.xy );

			// Then discard if there is no edge:
			if ( dot( edges, vec2( 1.0, 1.0 ) ) == 0.0 )
				discard;

			// Calculate right and bottom deltas:
			vec3 Cright = texture2D( colorTex, offset[1].xy ).rgb;
			t = abs( C - Cright );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Cbottom  = texture2D( colorTex, offset[1].zw ).rgb;
			t = abs( C - Cbottom );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the maximum delta in the direct neighborhood:
			float maxDelta = max( max( max( delta.x, delta.y ), delta.z ), delta.w );

			// Calculate left-left and top-top deltas:
			vec3 Cleftleft  = texture2D( colorTex, offset[2].xy ).rgb;
			t = abs( C - Cleftleft );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Ctoptop = texture2D( colorTex, offset[2].zw ).rgb;
			t = abs( C - Ctoptop );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the final maximum delta:
			maxDelta = max( max( maxDelta, delta.z ), delta.w );

			// Local contrast adaptation in action:
			edges.xy *= step( 0.5 * maxDelta, delta.xy );

			return vec4( edges, 0.0, 0.0 );
		}

		void main() {

			gl_FragColor = SMAAColorEdgeDetectionPS( vUv, vOffset, tDiffuse );

		}`},Do={name:"SMAAWeightsShader",defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new de(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];
		varying vec2 vPixcoord;

		void SMAABlendingWeightCalculationVS( vec2 texcoord ) {
			vPixcoord = texcoord / resolution;

			// We will use these offsets for the searches later on (see @PSEUDO_GATHER4):
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.25, 0.125, 1.25, 0.125 ); // WebGL port note: Changed sign in Y and W components
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.125, 0.25, -0.125, -1.25 ); // WebGL port note: Changed sign in Y and W components

			// And these for the searches, they indicate the ends of the loops:
			vOffset[ 2 ] = vec4( vOffset[ 0 ].xz, vOffset[ 1 ].yw ) + vec4( -2.0, 2.0, -2.0, 2.0 ) * resolution.xxyy * float( SMAA_MAX_SEARCH_STEPS );

		}

		void main() {

			vUv = uv;

			SMAABlendingWeightCalculationVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#define SMAASampleLevelZeroOffset( tex, coord, offset ) texture2D( tex, coord + float( offset ) * resolution, 0.0 )

		uniform sampler2D tDiffuse;
		uniform sampler2D tArea;
		uniform sampler2D tSearch;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[3];
		varying vec2 vPixcoord;

		#if __VERSION__ == 100
		vec2 round( vec2 x ) {
			return sign( x ) * floor( abs( x ) + 0.5 );
		}
		#endif

		float SMAASearchLength( sampler2D searchTex, vec2 e, float bias, float scale ) {
			// Not required if searchTex accesses are set to point:
			// float2 SEARCH_TEX_PIXEL_SIZE = 1.0 / float2(66.0, 33.0);
			// e = float2(bias, 0.0) + 0.5 * SEARCH_TEX_PIXEL_SIZE +
			//     e * float2(scale, 1.0) * float2(64.0, 32.0) * SEARCH_TEX_PIXEL_SIZE;
			e.r = bias + e.r * scale;
			return 255.0 * texture2D( searchTex, e, 0.0 ).r;
		}

		float SMAASearchXLeft( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			/**
				* @PSEUDO_GATHER4
				* This texcoord has been offset by (-0.25, -0.125) in the vertex shader to
				* sample between edge, thus fetching four edges in a row.
				* Sampling with different offsets in each direction allows to disambiguate
				* which edges are active from the four fetched ones.
				*/
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x > end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			// We correct the previous (-0.25, -0.125) offset we applied:
			texcoord.x += 0.25 * resolution.x;

			// The searches are bias by 1, so adjust the coords accordingly:
			texcoord.x += resolution.x;

			// Disambiguate the length added by the last step:
			texcoord.x += 2.0 * resolution.x; // Undo last step
			texcoord.x -= resolution.x * SMAASearchLength(searchTex, e, 0.0, 0.5);

			return texcoord.x;
		}

		float SMAASearchXRight( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x < end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			texcoord.x -= 0.25 * resolution.x;
			texcoord.x -= resolution.x;
			texcoord.x -= 2.0 * resolution.x;
			texcoord.x += resolution.x * SMAASearchLength( searchTex, e, 0.5, 0.5 );

			return texcoord.x;
		}

		float SMAASearchYUp( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y > end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y -= 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y; // WebGL port note: Changed sign
			texcoord.y -= 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y * SMAASearchLength( searchTex, e.gr, 0.0, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		float SMAASearchYDown( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y < end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y += 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y; // WebGL port note: Changed sign
			texcoord.y += 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y * SMAASearchLength( searchTex, e.gr, 0.5, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		vec2 SMAAArea( sampler2D areaTex, vec2 dist, float e1, float e2, float offset ) {
			// Rounding prevents precision errors of bilinear filtering:
			vec2 texcoord = float( SMAA_AREATEX_MAX_DISTANCE ) * round( 4.0 * vec2( e1, e2 ) ) + dist;

			// We do a scale and bias for mapping to texel space:
			texcoord = SMAA_AREATEX_PIXEL_SIZE * texcoord + ( 0.5 * SMAA_AREATEX_PIXEL_SIZE );

			// Move to proper place, according to the subpixel offset:
			texcoord.y += SMAA_AREATEX_SUBTEX_SIZE * offset;

			return texture2D( areaTex, texcoord, 0.0 ).rg;
		}

		vec4 SMAABlendingWeightCalculationPS( vec2 texcoord, vec2 pixcoord, vec4 offset[ 3 ], sampler2D edgesTex, sampler2D areaTex, sampler2D searchTex, ivec4 subsampleIndices ) {
			vec4 weights = vec4( 0.0, 0.0, 0.0, 0.0 );

			vec2 e = texture2D( edgesTex, texcoord ).rg;

			if ( e.g > 0.0 ) { // Edge at north
				vec2 d;

				// Find the distance to the left:
				vec2 coords;
				coords.x = SMAASearchXLeft( edgesTex, searchTex, offset[ 0 ].xy, offset[ 2 ].x );
				coords.y = offset[ 1 ].y; // offset[1].y = texcoord.y - 0.25 * resolution.y (@CROSSING_OFFSET)
				d.x = coords.x;

				// Now fetch the left crossing edges, two at a time using bilinear
				// filtering. Sampling at -0.25 (see @CROSSING_OFFSET) enables to
				// discern what value each edge has:
				float e1 = texture2D( edgesTex, coords, 0.0 ).r;

				// Find the distance to the right:
				coords.x = SMAASearchXRight( edgesTex, searchTex, offset[ 0 ].zw, offset[ 2 ].y );
				d.y = coords.x;

				// We want the distances to be in pixel units (doing this here allow to
				// better interleave arithmetic and memory accesses):
				d = d / resolution.x - pixcoord.x;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the right crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 1, 0 ) ).r;

				// Ok, we know how this pattern looks like, now it is time for getting
				// the actual area:
				weights.rg = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.y ) );
			}

			if ( e.r > 0.0 ) { // Edge at west
				vec2 d;

				// Find the distance to the top:
				vec2 coords;

				coords.y = SMAASearchYUp( edgesTex, searchTex, offset[ 1 ].xy, offset[ 2 ].z );
				coords.x = offset[ 0 ].x; // offset[1].x = texcoord.x - 0.25 * resolution.x;
				d.x = coords.y;

				// Fetch the top crossing edges:
				float e1 = texture2D( edgesTex, coords, 0.0 ).g;

				// Find the distance to the bottom:
				coords.y = SMAASearchYDown( edgesTex, searchTex, offset[ 1 ].zw, offset[ 2 ].w );
				d.y = coords.y;

				// We want the distances to be in pixel units:
				d = d / resolution.y - pixcoord.y;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the bottom crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 0, 1 ) ).g;

				// Get the area for this direction:
				weights.ba = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.x ) );
			}

			return weights;
		}

		void main() {

			gl_FragColor = SMAABlendingWeightCalculationPS( vUv, vPixcoord, vOffset, tDiffuse, tArea, tSearch, ivec4( 0.0 ) );

		}`},Rl={name:"SMAABlendShader",uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new de(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		void SMAANeighborhoodBlendingVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0, 1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( 1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAANeighborhoodBlendingVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform sampler2D tColor;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		vec4 SMAANeighborhoodBlendingPS( vec2 texcoord, vec4 offset[ 2 ], sampler2D colorTex, sampler2D blendTex ) {
			// Fetch the blending weights for current pixel:
			vec4 a;
			a.xz = texture2D( blendTex, texcoord ).xz;
			a.y = texture2D( blendTex, offset[ 1 ].zw ).g;
			a.w = texture2D( blendTex, offset[ 1 ].xy ).a;

			// Is there any blending weight with a value greater than 0.0?
			if ( dot(a, vec4( 1.0, 1.0, 1.0, 1.0 )) < 1e-5 ) {
				return texture2D( colorTex, texcoord, 0.0 );
			} else {
				// Up to 4 lines can be crossing a pixel (one through each edge). We
				// favor blending by choosing the line with the maximum weight for each
				// direction:
				vec2 offset;
				offset.x = a.a > a.b ? a.a : -a.b; // left vs. right
				offset.y = a.g > a.r ? -a.g : a.r; // top vs. bottom // WebGL port note: Changed signs

				// Then we go in the direction that has the maximum weight:
				if ( abs( offset.x ) > abs( offset.y )) { // horizontal vs. vertical
					offset.y = 0.0;
				} else {
					offset.x = 0.0;
				}

				// Fetch the opposite color and lerp by hand:
				vec4 C = texture2D( colorTex, texcoord, 0.0 );
				texcoord += sign( offset ) * resolution;
				vec4 Cop = texture2D( colorTex, texcoord, 0.0 );
				float s = abs( offset.x ) > abs( offset.y ) ? abs( offset.x ) : abs( offset.y );

				// WebGL port note: Added gamma correction
				C.xyz = pow(C.xyz, vec3(2.2));
				Cop.xyz = pow(Cop.xyz, vec3(2.2));
				vec4 mixed = mix(C, Cop, s);
				mixed.xyz = pow(mixed.xyz, vec3(1.0 / 2.2));

				return mixed;
			}
		}

		void main() {

			gl_FragColor = SMAANeighborhoodBlendingPS( vUv, vOffset, tColor, tDiffuse );

		}`}});var Cl,ou=bt(()=>{Ct();xs();Al();Al();Al();Cl=class extends Cn{constructor(e,t){super(),this.edgesRT=new Xt(e,t,{depthBuffer:!1,type:tn}),this.edgesRT.texture.name="SMAAPass.edges",this.weightsRT=new Xt(e,t,{depthBuffer:!1,type:tn}),this.weightsRT.texture.name="SMAAPass.weights";let n=this,s=new Image;s.src=this.getAreaTexture(),s.onload=function(){n.areaTexture.needsUpdate=!0},this.areaTexture=new Rn,this.areaTexture.name="SMAAPass.area",this.areaTexture.image=s,this.areaTexture.minFilter=En,this.areaTexture.generateMipmaps=!1,this.areaTexture.flipY=!1;let o=new Image;o.src=this.getSearchTexture(),o.onload=function(){n.searchTexture.needsUpdate=!0},this.searchTexture=new Rn,this.searchTexture.name="SMAAPass.search",this.searchTexture.image=o,this.searchTexture.magFilter=on,this.searchTexture.minFilter=on,this.searchTexture.generateMipmaps=!1,this.searchTexture.flipY=!1,this.uniformsEdges=ln.clone(Io.uniforms),this.uniformsEdges.resolution.value.set(1/e,1/t),this.materialEdges=new ct({defines:Object.assign({},Io.defines),uniforms:this.uniformsEdges,vertexShader:Io.vertexShader,fragmentShader:Io.fragmentShader}),this.uniformsWeights=ln.clone(Do.uniforms),this.uniformsWeights.resolution.value.set(1/e,1/t),this.uniformsWeights.tDiffuse.value=this.edgesRT.texture,this.uniformsWeights.tArea.value=this.areaTexture,this.uniformsWeights.tSearch.value=this.searchTexture,this.materialWeights=new ct({defines:Object.assign({},Do.defines),uniforms:this.uniformsWeights,vertexShader:Do.vertexShader,fragmentShader:Do.fragmentShader}),this.uniformsBlend=ln.clone(Rl.uniforms),this.uniformsBlend.resolution.value.set(1/e,1/t),this.uniformsBlend.tDiffuse.value=this.weightsRT.texture,this.materialBlend=new ct({uniforms:this.uniformsBlend,vertexShader:Rl.vertexShader,fragmentShader:Rl.fragmentShader}),this.fsQuad=new li(null)}render(e,t,n){this.uniformsEdges.tDiffuse.value=n.texture,this.fsQuad.material=this.materialEdges,e.setRenderTarget(this.edgesRT),this.clear&&e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.materialWeights,e.setRenderTarget(this.weightsRT),this.clear&&e.clear(),this.fsQuad.render(e),this.uniformsBlend.tColor.value=n.texture,this.fsQuad.material=this.materialBlend,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(),this.fsQuad.render(e))}setSize(e,t){this.edgesRT.setSize(e,t),this.weightsRT.setSize(e,t),this.materialEdges.uniforms.resolution.value.set(1/e,1/t),this.materialWeights.uniforms.resolution.value.set(1/e,1/t),this.materialBlend.uniforms.resolution.value.set(1/e,1/t)}getAreaTexture(){return"data:image/png;base64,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"}getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}dispose(){this.edgesRT.dispose(),this.weightsRT.dispose(),this.areaTexture.dispose(),this.searchTexture.dispose(),this.materialEdges.dispose(),this.materialWeights.dispose(),this.materialBlend.dispose(),this.fsQuad.dispose()}}});function yn(i){Il.push(i)}function lu(i){for(let e of au)e.uniforms.uTime.value=i+e.userData.offset}function Dt(i=1){let e=i>>>0,t=()=>{e+=1831565813;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296};return t.range=(n,s)=>n+(s-n)*t(),t.int=(n,s)=>Math.floor(n+(s-n+1)*t()),t.pick=n=>n[Math.floor(t()*n.length)],t.chance=n=>t()<n,t.sign=()=>t()<.5?-1:1,t}function $n(i,e,t){return Math.max(e,Math.min(t,i))}function Pt(i,e=2.2){let t=new Ue(i).multiplyScalar(e);return new St({color:t,toneMapped:!1,fog:!0})}function Et(i,e={}){return new Nt({color:i,roughness:.55,metalness:.25,...e})}function Xs(i,e={}){let{intensity:t=1.85,additive:n=!1,opacity:s=1,flicker:o=.18,scan:r=.2,seed:a=Math.random()*100,depthWrite:c=!n,renderOrder:l=0}=e,h=new de(i.image?.width||512,i.image?.height||512),f=new ct({uniforms:{uMap:{value:i},uTime:{value:0},uIntensity:{value:t*.68},uSeed:{value:a},uFlicker:{value:o},uScan:{value:r},uOpacity:{value:s},uAdditive:{value:n?1:0},uContentSize:{value:h}},vertexShader:Cx,fragmentShader:Px,transparent:n,blending:n?Tn:Un,depthWrite:c,depthTest:!0,side:_t,toneMapped:!1,fog:!1});return f.userData.offset=a%13*1.7,f.userData.baseIntensity=t*.68,f.userData.contentSize=h,f.renderOrder=l,au.push(f),f}function bs(){if(Hr)return Hr;let i=document.createElement("canvas");i.width=256,i.height=256;let e=i.getContext("2d"),t=e.createRadialGradient(128,128,0,128,128,128);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.12,"rgba(255,255,255,0.82)"),t.addColorStop(.3,"rgba(255,255,255,0.35)"),t.addColorStop(.58,"rgba(255,255,255,0.09)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,256,256),Hr=new Ar(i),Hr.colorSpace=Nn,Hr.needsUpdate=!0,Hr}function Qt(i,e=10,t=.5,n={}){let s=new vo({map:bs(),color:new Ue(i),transparent:!0,opacity:t,blending:Tn,depthWrite:!1,depthTest:n.depthTest!==!1,toneMapped:!1,fog:!1}),o=new ja(s);return o.scale.set(e,e,1),Array.isArray(e)&&o.scale.set(e[0],e[1],1),o.renderOrder=n.renderOrder||3,o}function Ys(i,e,t){Pl.subVectors(t,e);let n=Pl.length();return i.position.copy(e).add(t).multiplyScalar(.5),i.quaternion.setFromUnitVectors(Ix,Pl.normalize()),n}function zr(i,e,t,n,s=6){let o=Pl.subVectors(e,i).length(),r=new jn(t,Math.max(.02,o-t*2),4,s),a=new X(r,n);return Ys(a,i,e),a.frustumCulled=!0,a}function Lo(i,e){i.traverse(t=>{t.layers.set(e)})}var au,Il,pe,Cx,Px,Hr,Ix,QM,Pl,Ui=bt(()=>{Ct();au=[],Il=[];pe={cyan:3663615,ice:10155263,blue:3107839,pink:16728008,magenta:16720520,violet:9660159,amber:16757322,orange:16738870,red:16722493,green:5570480,white:14677759};Cx=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Px=`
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
`;Hr=null;Ix=new _(0,1,0),QM=new _(0,0,1),Pl=new _});function cu(i){let e=new ht(520,48,32),t=new ct({uniforms:{uTime:{value:0},uFlash:{value:0},uMode:{value:0}},vertexShader:Dx,fragmentShader:Lx,side:Sn,depthWrite:!1,fog:!1,toneMapped:!1}),n=new X(e,t);n.frustumCulled=!1,n.renderOrder=-20,i.add(n);let s=7+Math.random()*8,o=0;return yn((r,a)=>{t.uniforms.uTime.value=a,a>s&&(o=Math.random()>.45?.75+Math.random()*.35:.35,s=a+9+Math.random()*14),o*=Math.exp(-r*7.5),t.uniforms.uFlash.value=o}),{mesh:n,material:t}}var Dx,Lx,hu=bt(()=>{Ct();Ui();Dx=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Lx=`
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
`});var No,fu=bt(()=>{Ct();No=class i extends X{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new fn;let n=this,s=t.color!==void 0?new Ue(t.color):new Ue(8355711),o=t.textureWidth||512,r=t.textureHeight||512,a=t.clipBias||0,c=t.shader||i.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,h=new Jn,f=new _,d=new _,u=new _,p=new nt,g=new _(0,0,-1),m=new At,y=new _,x=new _,v=new At,M=new nt,P=this.camera,T=new Xt(o,r,{samples:l,type:tn}),R=new ct({name:c.name!==void 0?c.name:"unspecified",uniforms:ln.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});R.uniforms.tDiffuse.value=T.texture,R.uniforms.color.value=s,R.uniforms.textureMatrix.value=M,this.material=R,this.onBeforeRender=function(w,I,b){if(d.setFromMatrixPosition(n.matrixWorld),u.setFromMatrixPosition(b.matrixWorld),p.extractRotation(n.matrixWorld),f.set(0,0,1),f.applyMatrix4(p),y.subVectors(d,u),y.dot(f)>0)return;y.reflect(f).negate(),y.add(d),p.extractRotation(b.matrixWorld),g.set(0,0,-1),g.applyMatrix4(p),g.add(u),x.subVectors(d,g),x.reflect(f).negate(),x.add(d),P.position.copy(y),P.up.set(0,1,0),P.up.applyMatrix4(p),P.up.reflect(f),P.lookAt(x),P.far=b.far,P.updateMatrixWorld(),P.projectionMatrix.copy(b.projectionMatrix),M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(P.projectionMatrix),M.multiply(P.matrixWorldInverse),M.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(f,d),h.applyMatrix4(P.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let E=P.projectionMatrix;v.x=(Math.sign(m.x)+E.elements[8])/E.elements[0],v.y=(Math.sign(m.y)+E.elements[9])/E.elements[5],v.z=-1,v.w=(1+E.elements[10])/E.elements[14],m.multiplyScalar(2/m.dot(v)),E.elements[2]=m.x,E.elements[6]=m.y,E.elements[10]=m.z+1-a,E.elements[14]=m.w,n.visible=!1;let H=w.getRenderTarget(),U=w.xr.enabled,z=w.shadowMap.autoUpdate;w.xr.enabled=!1,w.shadowMap.autoUpdate=!1,w.setRenderTarget(T),w.state.buffers.depth.setMask(!0),w.autoClear===!1&&w.clear(),w.render(I,P),w.xr.enabled=U,w.shadowMap.autoUpdate=z,w.setRenderTarget(H);let C=b.viewport;C!==void 0&&w.state.viewport(C),n.visible=!0},this.getRenderTarget=function(){return T},this.dispose=function(){T.dispose(),n.material.dispose()}}};No.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`}});function ci(i,e,t,n,s,o){let r=2*Math.PI*s/4,a=Math.max(o-2*s,0),c=Math.PI/4;Uo.copy(e),Uo[n]=0,Uo.normalize();let l=.5*r/(r+a),h=1-Uo.angleTo(i)/c;return Math.sign(Uo[t])===1?h*l:a/(r+a)+l+l*(1-h)}var Uo,Ne,Oo=bt(()=>{Ct();Uo=new _;Ne=class extends be{constructor(e=1,t=1,n=1,s=2,o=.1){if(s=s*2+1,o=Math.min(e/2,t/2,n/2,o),super(1,1,1,s,s,s),s===1)return;let r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;let a=new _,c=new _,l=new _(e,t,n).divideScalar(2).subScalar(o),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,u=h.length/6,p=new _,g=.5/s;for(let m=0,y=0;m<h.length;m+=3,y+=2)switch(a.fromArray(h,m),c.copy(a),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[m+0]=l.x*Math.sign(a.x)+c.x*o,h[m+1]=l.y*Math.sign(a.y)+c.y*o,h[m+2]=l.z*Math.sign(a.z)+c.z*o,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/u)){case 0:p.set(1,0,0),d[y+0]=ci(p,c,"z","y",o,n),d[y+1]=1-ci(p,c,"y","z",o,t);break;case 1:p.set(-1,0,0),d[y+0]=1-ci(p,c,"z","y",o,n),d[y+1]=1-ci(p,c,"y","z",o,t);break;case 2:p.set(0,1,0),d[y+0]=1-ci(p,c,"x","z",o,e),d[y+1]=ci(p,c,"z","x",o,n);break;case 3:p.set(0,-1,0),d[y+0]=1-ci(p,c,"x","z",o,e),d[y+1]=1-ci(p,c,"z","x",o,n);break;case 4:p.set(0,0,1),d[y+0]=1-ci(p,c,"x","y",o,e),d[y+1]=1-ci(p,c,"y","x",o,t);break;case 5:p.set(0,0,-1),d[y+0]=ci(p,c,"x","y",o,e),d[y+1]=1-ci(p,c,"y","x",o,t);break}}}});function vn(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},a=i[0].morphTargetsRelative,c=new It,l=0;for(let h=0;h<i.length;++h){let f=i[h],d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in f.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;o[u]===void 0&&(o[u]=[]),o[u].push(f.attributes[u]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in f.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[u]===void 0&&(r[u]=[]),r[u].push(f.morphAttributes[u])}if(e){let u;if(t)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,u,h),l+=u}}if(t){let h=0,f=[];for(let d=0;d<i.length;++d){let u=i[d].index;for(let p=0;p<u.count;++p)f.push(u.getX(p)+h);h+=i[d].attributes.position.count}c.setIndex(f)}for(let h in o){let f=du(o[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in r){let f=r[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<f;++d){let u=[];for(let g=0;g<r[h].length;++g)u.push(r[h][g][d]);let p=du(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function du(i){let e,t,n,s=-1,o=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*t}let r=new e(o),a=new qt(r,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let f=c/t;for(let d=0,u=h.count;d<u;d++)for(let p=0;p<t;p++){let g=h.getComponent(d,p);a.setComponent(d+f,p,g)}}else r.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Ho=bt(()=>{Ct()});function xu(i){Ih=Math.max(1,i||1)}function ge(i,e){let t=i.replace("#",""),n=t.length===3?t.split("").map(a=>a+a).join(""):t,s=parseInt(n.slice(0,2),16),o=parseInt(n.slice(2,4),16),r=parseInt(n.slice(4,6),16);return`rgba(${s},${o},${r},${e})`}function Ft(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function ft(i,e,t,n,s,o){let r=Math.min(o,Math.abs(n)/2,Math.abs(s)/2);i.beginPath(),i.moveTo(e+r,t),i.arcTo(e+n,t,e+n,t+s,r),i.arcTo(e+n,t+s,e,t+s,r),i.arcTo(e,t+s,e,t,r),i.arcTo(e,t,e+n,t,r),i.closePath()}function Gt(i,e={}){let t=new Ar(i);return t.colorSpace=Nn,t.anisotropy=Ih,t.wrapS=e.wrapS??ri,t.wrapT=e.wrapT??ri,t.minFilter=Yi,t.magFilter=En,t.generateMipmaps=!0,t.needsUpdate=!0,t}function Me(i,e,t,n,s={}){let{size:o=22,font:r=wt,weight:a=600,fill:c="#ffffff",align:l="left",baseline:h="middle",alpha:f=1,glow:d=null,glowBlur:u=12,spacing:p=0}=s;if(i.save(),i.globalAlpha=f,i.font=`${a} ${o}px ${r}`,i.textBaseline=h,i.fillStyle=c,d&&(i.shadowColor=d,i.shadowBlur=u),!p){i.textAlign=l,i.fillText(e,t,n),i.restore();return}let g=[...e],m=g.map(v=>i.measureText(v).width+p),y=m.reduce((v,M)=>v+M,0)-p,x=l==="center"?t-y/2:l==="right"?t-y:t;i.textAlign="left",g.forEach((v,M)=>{i.fillText(v,x,n),x+=m[M]}),i.restore()}function Lh(i,e,t,n,s,o={}){let{font:r=xn,weight:a=800,color:c="#ffffff",glow:l="#29e2ff",align:h="center",core:f="#ffffff",blur:d=s*.55,stroke:u=!1,strokeWidth:p=4}=o;i.save(),i.font=`${a} ${s}px ${r}`,i.textAlign=h,i.textBaseline="middle",i.lineJoin="round",i.shadowColor=l,i.shadowBlur=d,i.strokeStyle=l,i.fillStyle=l,u&&(i.lineWidth=p,i.strokeText(e,t,n)),i.fillText(e,t,n),i.shadowBlur=Math.max(4,d*.24),i.fillStyle=c,i.fillText(e,t,n),i.shadowBlur=0,i.fillStyle=f,i.globalAlpha=.32,i.fillText(e,t,n),i.restore()}function Dl(i,e,t,n,s,o={}){let r=i.createLinearGradient(0,0,e,t);r.addColorStop(0,"#030612"),r.addColorStop(.52,"#071026"),r.addColorStop(1,ge(n.c,.24)),i.fillStyle=r,i.fillRect(0,0,e,t),i.save(),i.globalAlpha=.07,i.strokeStyle=n.a,i.lineWidth=1;let a=o.grid||32;for(let c=a;c<e;c+=a)i.beginPath(),i.moveTo(c,0),i.lineTo(c,t),i.stroke();for(let c=a;c<t;c+=a)i.beginPath(),i.moveTo(0,c),i.lineTo(e,c),i.stroke();i.restore(),i.save();for(let c=0;c<46;c++){i.globalAlpha=s.range(.08,.36),i.fillStyle=s.chance(.5)?n.a:"#ffffff";let l=s.range(.8,2.2);i.fillRect(s.range(0,e),s.range(0,t),l,l)}i.restore()}function qs(i,e,t,n,s=18,o=28,r=2){i.save(),i.strokeStyle=n,i.lineWidth=r,i.shadowColor=n,i.shadowBlur=8;let a=[[s,s,1,1],[e-s,s,-1,1],[s,t-s,1,-1],[e-s,t-s,-1,-1]];for(let[c,l,h,f]of a)i.beginPath(),i.moveTo(c+h*o,l),i.lineTo(c,l),i.lineTo(c,l+f*o),i.stroke();i.restore()}function Eu(i,e,t,n,s,o="#ffd35a",r="#0a0a10",a=18){i.save(),ft(i,e,t,n,s,3),i.clip(),i.fillStyle=r,i.fillRect(e,t,n,s),i.fillStyle=o;for(let c=-s;c<n+s;c+=a*2)i.beginPath(),i.moveTo(e+c,t+s),i.lineTo(e+c+s,t),i.lineTo(e+c+s+a,t),i.lineTo(e+c+a,t+s),i.closePath(),i.fill();i.restore()}function Su(i,e,t,n,s,o,r={}){let{light:a="rgba(255,255,255,0.28)",dark:c="rgba(0,0,0,0.55)",lineWidth:l=2}=r,h=l;i.save(),i.strokeStyle=c,i.lineWidth=h,ft(i,e,t,n,s,o),i.stroke(),i.strokeStyle=a,i.lineWidth=Math.max(1,h*.5),i.beginPath(),i.moveTo(e+o,t+h*.5),i.lineTo(e+n-o,t+h*.5),i.moveTo(e+h*.5,t+o),i.lineTo(e+h*.5,t+s-o),i.stroke(),i.strokeStyle="rgba(0,0,0,0.38)",i.beginPath(),i.moveTo(e+o,t+s-h*.5),i.lineTo(e+n-o,t+s-h*.5),i.moveTo(e+n-h*.5,t+o),i.lineTo(e+n-h*.5,t+s-o),i.stroke(),i.restore()}function Ut(i,e,t,n=3,s="rgba(165,205,240,0.75)"){i.save(),i.fillStyle="rgba(2,5,11,0.7)",i.beginPath(),i.arc(e,t,n*1.25,0,Math.PI*2),i.fill();let o=i.createRadialGradient(e-n*.45,t-n*.5,n*.08,e,t,n*1.05);o.addColorStop(0,"rgba(255,255,255,0.92)"),o.addColorStop(.35,s),o.addColorStop(.8,"rgba(48,76,112,0.9)"),o.addColorStop(1,"rgba(2,5,11,0.95)"),i.fillStyle=o,i.beginPath(),i.arc(e,t,n,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(2,6,12,0.7)",i.lineWidth=Math.max(.8,n*.26),i.beginPath(),i.moveTo(e-n*.58,t-n*.2),i.lineTo(e+n*.58,t+n*.2),i.stroke(),i.restore()}function Si(i,e,t,n={}){let{vertical:s=[1/3,2/3],horizontal:o=[],dark:r="rgba(0,0,0,0.26)",light:a="rgba(255,255,255,0.06)",width:c=1.4,inset:l=0}=n;i.save();for(let h of s){let f=e*h;i.fillStyle=r,i.fillRect(f,l,c,t-l*2),i.fillStyle=a,i.fillRect(f+c,l,1,t-l*2)}for(let h of o){let f=t*h;i.fillStyle=r,i.fillRect(l,f,e-l*2,c),i.fillStyle=a,i.fillRect(l,f+c,e-l*2,1)}i.restore()}function zo(i,e,t,n,s={}){let{count:o=50,alpha:r=.1,area:a=[0,0,e,t]}=s,[c,l,h,f]=a;i.save();for(let d=0;d<o;d++){let u=c+n.range(0,h),p=l+n.range(0,f),g=n.range(.6,2.1);i.globalAlpha=n.range(.02,r),i.fillStyle=n.chance(.35)?"#ffffff":"#8fbfe8",i.fillRect(u,p,g,g*n.range(.6,1.4))}i.restore()}function Zs(i,e,t,n,s={}){let{streaks:o=14,drops:r=14,alpha:a=.16,color:c="#cdeeff",edge:l=.22}=s;i.save();for(let h=0;h<o;h++){let f=n.range(0,e);l>0&&n.chance(.65)&&(f=n.chance(.5)?n.range(0,e*l):n.range(e*(1-l),e));let d=n.range(-t*.08,t*.72),u=n.range(t*.1,t*.34),p=n.range(-e*.006,e*.006),g=i.createLinearGradient(f,d,f+p,d+u);g.addColorStop(0,ge(c,0)),g.addColorStop(.35+n()*.2,ge(c,n.range(a*.22,a))),g.addColorStop(1,ge(c,0)),i.fillStyle=g,i.fillRect(f,d,n.range(1.1,2.6),u)}for(let h=0;h<r;h++){let f=n.range(0,e),d=n.range(0,t);l>0&&n.chance(.6)&&(f=n.chance(.5)?n.range(0,e*l*1.3):n.range(e*(1-l*1.3),e),d=n.range(0,t));let u=n.range(1,3),p=i.createRadialGradient(f-u*.3,d-u*.35,0,f,d,u);p.addColorStop(0,ge("#ffffff",a*1.4)),p.addColorStop(.5,ge(c,a*.55)),p.addColorStop(1,ge(c,0)),i.fillStyle=p,i.beginPath(),i.arc(f,d,u,0,Math.PI*2),i.fill()}i.restore()}function Nh(i,e,t,n={}){let{alpha:s=.05,bands:o=2,start:r=.06,gap:a=.4,span:c=.16,lean:l=.14}=n;i.save(),i.globalCompositeOperation="screen";for(let h=0;h<o;h++){let f=e*(r+a*h),d=e*c,u=i.createLinearGradient(f,0,f+d,t);u.addColorStop(0,ge("#ffffff",s)),u.addColorStop(.45,ge("#bfe9ff",s*.42)),u.addColorStop(1,ge("#ffffff",0)),i.fillStyle=u,i.beginPath(),i.moveTo(f,0),i.lineTo(f+d,0),i.lineTo(f+d-e*l,t),i.lineTo(f-e*l,t),i.closePath(),i.fill()}i.restore()}function Ux(i,e,t,n={}){let{alpha:s=.03,step:o=5,color:r="#02060f"}=n;i.save();for(let a=1;a<t;a+=o)i.globalAlpha=s*(a%(o*2)===1?1:.55),i.fillStyle=r,i.fillRect(0,a,e,1);i.restore()}function Ox(i,e,t,n,s={}){let{count:o=2,alpha:r=.16,colors:a=["#35e9ff","#ff3fc8"],yMin:c=.28,yMax:l=.72}=s;i.save(),i.globalCompositeOperation="screen";for(let h=0;h<o;h++){let f=t*n.range(c,l),d=n.range(1,2.4),u=e*n.range(.05,.25),p=e*n.range(.32,.7);i.globalAlpha=r*n.range(.55,1),i.fillStyle=n.pick(a),i.fillRect(u,f,p,d)}i.restore()}function Ms(i,e,t,n,s={}){let{sheen:o=.05,sheenBands:r=2,sheenSpan:a=.16,rain:c=.16,rainColor:l="#cdeeff",rainStreaks:h=14,rainDrops:f=14,rainEdge:d=.22,scan:u=.03,dust:p=48,dustAlpha:g=.1,bevelInset:m=7,bevelRadius:y=12,bevelLight:x="rgba(255,255,255,0.26)",bevelDark:v="rgba(0,0,0,0.55)",bevelWidth:M=2,screws:P=!0,screwTone:T="rgba(170,208,240,0.72)",screwSize:R=3,screwXs:w=[.28,.72],screwYs:I=[.5],microText:b="",microX:E=e/2,microY:H=t-m-8,microColor:U="rgba(206,234,255,0.44)",microSize:z=9.5,tears:C=0,tearColors:N=null}=s;if(o>0&&Nh(i,e,t,{alpha:o,bands:r,span:a}),c>0&&Zs(i,e,t,n,{streaks:h,drops:f,alpha:c,color:l,edge:d}),u>0&&Ux(i,e,t,{alpha:u}),p>0&&zo(i,e,t,n,{count:p,alpha:g}),C>0&&Ox(i,e,t,n,{count:C,colors:N||void 0}),m>=0&&Su(i,m,m,e-m*2,t-m*2,y,{light:x,dark:v,lineWidth:M}),P){for(let O of w)Ut(i,e*O,m+4,R,T),Ut(i,e*O,t-m-4,R,T);for(let O of I)Ut(i,m+4,t*O,R,T),Ut(i,e-m-4,t*O,R,T)}b&&Me(i,b,E,H,{size:z,font:wt,weight:600,fill:U,align:"center",baseline:"middle",spacing:1.4})}function Tu(i=0){let e=mu[i%mu.length],t=Dt(900+i*31),n=512,s=16,o=16,r=n/s,a=n/o,c=Ft(n,n),l=c.getContext("2d"),h=l.createLinearGradient(0,0,0,n);h.addColorStop(0,e.bg),h.addColorStop(1,"#02050b"),l.fillStyle=h,l.fillRect(0,0,n,n),l.save();for(let d=0;d<46;d++)l.globalAlpha=t.range(.015,.055),l.fillStyle=t.chance(.55)?"#9fc4ff":"#000000",l.fillRect(t.range(0,n),t.range(0,n),t.range(.6,1.6),t.range(30,170));l.restore();for(let d=0;d<o;d++){let u=d*a;l.fillStyle="rgba(2,5,11,0.66)",l.fillRect(0,u,n,4),l.fillStyle="rgba(130,180,255,0.055)",l.fillRect(0,u+4,n,1.2),l.fillStyle="rgba(150,195,255,0.06)",l.fillRect(0,u-.8,n,.8),l.fillStyle="rgba(2,4,9,0.3)",l.fillRect(0,u+4,n,1.8)}for(let d=0;d<s;d++){let u=d*r;d%5===4&&t.chance(.35)?(l.fillStyle="rgba(4,8,16,0.86)",l.fillRect(u+1,0,r-2,n),l.fillStyle=ge(e.lit[0],.11),l.fillRect(u+r*.46,0,1.5,n),l.fillStyle="rgba(0,0,0,0.42)",l.fillRect(u+r-3.6,0,2.4,n),l.fillStyle=ge(e.lit[0],.16),l.fillRect(u+2.4,0,.9,n)):(l.fillStyle="rgba(4,7,14,0.68)",l.fillRect(u,0,2.2,n),l.fillStyle="rgba(140,185,255,0.08)",l.fillRect(u+2.2,0,.8,n))}l.save();for(let[d,u]of[[.125,.08],[.625,.05],[.875,.075]]){let p=Math.round(d*n)+.5;l.fillStyle="rgba(2,5,10,0.48)",l.fillRect(p-1.2,0,2.4,n),l.fillStyle=`rgba(150,195,255,${u})`,l.fillRect(p-.8,0,.7,n);for(let g=20;g<n;g+=64)l.fillStyle="rgba(4,9,17,0.62)",l.fillRect(p-2.4,g,4.8,2),l.fillStyle="rgba(160,205,255,0.1)",l.fillRect(p-2.4,g-1,4.8,.7)}l.restore();for(let d=0;d<o;d++)for(let u=0;u<s;u++){let p=u*r+5.2,g=d*a+7,m=r-10.4,y=a-12.5,x=l.createLinearGradient(p,g,p+m*.6,g+y);x.addColorStop(0,ge(e.lit[0],.075)),x.addColorStop(.45,e.off),x.addColorStop(1,"#040a15"),l.fillStyle=x,l.fillRect(p,g,m,y);let v=e.p;t.chance(.075)&&(v=.9);let M=t.chance(v),P=t.pick(e.lit),T=M?t.chance(.3)?"half":"full":"off";if(T==="off"){if(t.chance(.28)){let E=g+y*t.range(.55,.8);l.fillStyle="rgba(80,120,170,0.07)",l.fillRect(p+1,E,m-2,1.2),t.chance(.5)&&(l.fillStyle="rgba(3,7,14,0.52)",l.fillRect(p+1+t.range(1,7),E-t.range(3,7),t.range(4,9),t.range(3,7)))}t.chance(.16)&&(l.fillStyle="rgba(150,180,220,0.05)",l.fillRect(p+t.range(1,m-4),g+1,t.range(2,5),y-2)),t.chance(.4)&&(l.save(),l.globalAlpha=t.range(.05,.12),l.fillStyle="#cfe7ff",l.beginPath(),l.moveTo(p+m*.12,g),l.lineTo(p+m*.34,g),l.lineTo(p-m*.06,g+y),l.lineTo(p-m*.28,g+y),l.closePath(),l.fill(),l.restore()),t.chance(.12)&&(l.fillStyle="rgba(170,215,255,0.1)",l.fillRect(p+t.range(3,m-3),g+1,.8,t.range(4,y*.7))),l.fillStyle="rgba(2,5,11,0.55)",l.fillRect(p,g,m,1.4),l.fillRect(p,g,1.2,y),l.fillStyle="rgba(150,195,255,0.15)",l.fillRect(p,g+y,m,1),l.fillStyle="rgba(160,205,255,0.09)",l.fillRect(p+m,g,1,y);continue}let R=l.createLinearGradient(0,g,0,g+y),w=T==="half"?t.range(.34,.58):t.range(.62,.97),I=T==="half"?t.range(.1,.24):t.range(.24,.55);R.addColorStop(0,ge(P,w)),R.addColorStop(.55,ge(P,(w+I)*.5)),R.addColorStop(1,ge(P,I)),l.fillStyle=R,l.fillRect(p,g,m,y);let b=l.createLinearGradient(0,g+y*.32,0,g+y);if(b.addColorStop(0,"rgba(2,6,14,0)"),b.addColorStop(1,"rgba(2,6,14,0.42)"),l.fillStyle=b,l.fillRect(p,g+y*.32,m,y*.68),t.chance(.32)){let E=t.range(.16,.4),H=t.chance(.45)?t.range(.1,.3):0;l.save(),l.globalAlpha=.36,l.fillStyle=t.chance(.5)?"#030812":P,l.fillRect(p,g,m*E,y),H&&l.fillRect(p+m*(1-H),g,m*H,y),l.globalAlpha=.2,l.fillStyle="#000000";for(let U=0;U<3;U++)l.fillRect(p+m*E*(.24+U*.25),g,.9,y),H&&l.fillRect(p+m*(1-H*(.3+U*.25)),g,.9,y);l.restore()}if(t.chance(.36)){let E=t.range(.2,.68),H=g+.5,U=y*E;l.save(),l.globalAlpha=.34,l.fillStyle="rgba(3,7,15,0.8)",l.fillRect(p,H,m,U),l.globalAlpha=.24,l.fillStyle="#dfefff";let z=Math.max(2.4,U/t.range(5,8));for(let C=H+1;C<H+U;C+=z)l.fillRect(p+.6,C,m-1.2,.7);l.fillStyle="rgba(3,7,15,0.82)",l.fillRect(p+m-2.2,H,1.6,U+1),l.restore()}if(t.chance(.46)){let E=p+t.range(2.4,m-7),H=t.range(2.8,5.4),U=g+2.2,z=l.createRadialGradient(E+H/2,U,.5,E+H/2,U,m*.62);z.addColorStop(0,"rgba(255,255,255,0.3)"),z.addColorStop(.4,ge(P,T==="half"?.08:.14)),z.addColorStop(1,"rgba(0,0,0,0)"),l.fillStyle=z,l.fillRect(p,g,m,y*.72),l.fillStyle="rgba(255,255,255,0.76)",l.fillRect(E,U,H,1.4)}if(t.chance(.32)){let E=g+y*t.range(.66,.82),H=p+m*t.range(.08,.34),U=m*t.range(.32,.64);l.fillStyle="rgba(3,7,14,0.44)",l.fillRect(H,E,U,g+y-E+1),l.fillStyle="rgba(3,7,14,0.5)",l.fillRect(H+U*.12,E+1.2,U*.66,1.1),t.chance(.55)&&(l.fillStyle=ge(P,T==="half"?.4:.58),l.fillRect(H+U*t.range(.24,.6),E-t.range(2.6,5),3.4,2.6))}if(t.chance(.17)){let E=p+m*t.range(.16,.84),H=g+y*t.range(.4,.58),U=t.range(1.7,2.5);l.fillStyle="rgba(2,5,11,0.55)",l.beginPath(),l.arc(E,H,U,0,Math.PI*2),l.fill(),l.beginPath(),l.ellipse(E,H+U+(g+y-H)*.34,U*1.25,(g+y-H)*.34,0,0,Math.PI*2),l.fill(),l.fillRect(E-U*1.25,H+U,U*2.5,Math.max(0,g+y-H-U))}if(t.chance(.34)){let E=p+m*t.range(.36,.64);l.fillStyle="rgba(4,8,16,0.62)",l.fillRect(E,g,2.2,y),l.fillStyle="rgba(200,225,255,0.16)",l.fillRect(E+2.2,g,.8,y)}l.save(),l.globalAlpha=t.range(.07,.16),l.fillStyle="#e4f4ff",l.beginPath(),l.moveTo(p+m*.16,g),l.lineTo(p+m*.37,g),l.lineTo(p-m*.02,g+y),l.lineTo(p-m*.23,g+y),l.closePath(),l.fill(),l.restore(),l.fillStyle="rgba(2,5,11,0.55)",l.fillRect(p,g,m,1.4),l.fillRect(p,g,1.2,y),l.fillStyle="rgba(235,246,255,0.2)",l.fillRect(p,g,m,.7),l.fillRect(p+m,g,1,y),l.fillStyle="rgba(150,195,255,0.2)",l.fillRect(p,g+y,m,1)}for(let d=0;d<o;d++)for(let u=0;u<s;u++){let p=u*r+5.2,g=d*a+7,m=r-10.4,y=a-12.5;if(t.chance(.022)){let x=t.range(7,10.2),v=t.range(3.4,4.6),M=p+m*t.range(.36,.56),P=g+y+.7;l.fillStyle="rgba(2,5,10,0.58)",l.fillRect(M+.6,P+v,x,1.2);let T=l.createLinearGradient(M,P,M,P+v);T.addColorStop(0,"#16243a"),T.addColorStop(1,"#070e1a"),l.fillStyle=T,l.fillRect(M,P,x,v),l.strokeStyle="rgba(160,205,255,0.2)",l.lineWidth=.8,l.strokeRect(M+.4,P+.4,x-.8,v-.8),l.fillStyle="rgba(2,5,10,0.55)";for(let R=1;R<=2;R++)l.fillRect(M+1.2,P+v*.3*R,x-2.4,.6);l.fillStyle="rgba(140,190,255,0.16)",l.beginPath(),l.arc(M+x*.78,P+v*.5,v*.24,0,Math.PI*2),l.fill()}else if(t.chance(.014)){let x=t.range(3.8,5.2),v=p+m*t.range(.12,.78),M=g+y-.3;l.fillStyle="rgba(2,5,10,0.55)",l.fillRect(v+.4,M+2.6,x,1),l.fillStyle="#0d1a2b",l.fillRect(v,M,x,3),l.fillStyle="rgba(125,205,165,0.35)",l.beginPath(),l.ellipse(v+x*.32,M-1.6,1.8,3,-.5,0,Math.PI*2),l.fill(),l.beginPath(),l.ellipse(v+x*.68,M-1.1,1.5,2.5,.4,0,Math.PI*2),l.fill()}}for(let d=0;d<26;d++){let u=t.range(0,n),p=t.range(0,n*.9),g=t.range(12,64),m=l.createLinearGradient(0,p,0,p+g);m.addColorStop(0,"rgba(2,5,10,0.2)"),m.addColorStop(1,"rgba(2,5,10,0)"),l.fillStyle=m,l.fillRect(u,p,t.range(.9,2.2),g)}let f=l.createLinearGradient(0,0,n,n);return f.addColorStop(0,"rgba(52,127,255,0.06)"),f.addColorStop(.45,"rgba(0,0,0,0)"),f.addColorStop(.8,"rgba(255,76,208,0.035)"),l.fillStyle=f,l.fillRect(0,0,n,n),l.save(),l.globalCompositeOperation="screen",l.globalAlpha=.035,l.fillStyle="#6fdcff",l.beginPath(),l.moveTo(n*.05,0),l.lineTo(n*.18,0),l.lineTo(n*.02,n),l.lineTo(0,n),l.lineTo(0,n*.2),l.closePath(),l.fill(),l.fillStyle="#ff6ad5",l.beginPath(),l.moveTo(n*.78,0),l.lineTo(n*.86,0),l.lineTo(n*.98,n),l.lineTo(n*.9,n),l.closePath(),l.fill(),l.restore(),Zs(l,n,n,t,{streaks:22,drops:18,alpha:.13,color:"#bfe6ff",edge:.3}),zo(l,n,n,t,{count:70,alpha:.08}),Gt(c,{wrapS:un,wrapT:un})}function gu(i,e,t,n,s){Dl(i,e,t,n,s),Si(i,e,t,{vertical:[1/3,2/3],horizontal:[.5],dark:"rgba(0,0,0,0.24)",light:"rgba(255,255,255,0.055)"});let o=e*.5,r=t*.43,a=e*.375;i.save(),i.strokeStyle=ge(n.b,.12),i.lineWidth=34,i.beginPath(),i.arc(o,r,a*1.2,0,Math.PI*2),i.stroke();let c=[{r:a,color:n.a,lw:24,from:-1.25,to:1.95},{r:a*.83,color:n.b,lw:17,from:.75,to:3.75},{r:a*.67,color:n.d,lw:12,from:-.3,to:2.5},{r:a*.52,color:n.c,lw:26,from:2.9,to:5.7}];for(let h of c)i.strokeStyle=h.color,i.lineWidth=h.lw,i.shadowColor=h.color,i.shadowBlur=24,i.beginPath(),i.arc(o,r,h.r,h.from,h.to),i.stroke(),i.shadowBlur=0,i.strokeStyle=ge("#ffffff",.28),i.lineWidth=Math.max(2,h.lw*.14),i.beginPath(),i.arc(o,r,h.r,h.from+.05,h.to-.05),i.stroke(),i.strokeStyle=ge("#ffffff",.5),i.lineWidth=Math.max(1.2,h.lw*.08),i.beginPath(),i.arc(o,r,h.r+h.lw*.18,h.from+.18,h.from+.55),i.stroke(),i.strokeStyle=ge(h.color===n.b?n.a:n.b,.22),i.lineWidth=Math.max(1.5,h.lw*.12),i.beginPath(),i.arc(o,r,h.r-h.lw*.46,h.from+.3,h.to-.2),i.stroke();let l=i.createRadialGradient(o-30,r-36,6,o,r,a*.36);l.addColorStop(0,"#ffffff"),l.addColorStop(.22,n.a),l.addColorStop(.7,n.c),l.addColorStop(1,"#12072b"),i.fillStyle=l,i.shadowColor=n.a,i.shadowBlur=30,i.beginPath(),i.arc(o,r,a*.34,0,Math.PI*2),i.fill(),i.shadowBlur=0,i.fillStyle="#03060f",i.beginPath(),i.arc(o,r,a*.19,0,Math.PI*2),i.fill(),i.fillStyle=n.b,i.beginPath(),i.arc(o+a*.03,r-a*.035,a*.085,0,Math.PI*2),i.fill(),i.fillStyle="#ffffff",i.beginPath(),i.arc(o-a*.02,r-a*.09,a*.028,0,Math.PI*2),i.fill(),i.globalCompositeOperation="destination-out";for(let[h,f]of[[r-a*.96,9],[r+a*.96,9]])i.fillStyle="rgba(0,0,0,0.9)",i.fillRect(o-a*1.15,h-f/2,a*2.3,f);i.restore(),i.save(),i.strokeStyle=ge(n.d,.7),i.lineWidth=2;for(let h=0;h<16;h++){let f=h/16*Math.PI*2,d=a*1.055,u=a*(h%4===0?1.14:1.105);i.beginPath(),i.moveTo(o+Math.cos(f)*d,r+Math.sin(f)*d),i.lineTo(o+Math.cos(f)*u,r+Math.sin(f)*u),i.stroke()}i.restore(),Me(i,"NEO\u2014VISION",26,28,{size:17,fill:ge("#dcf4ff",.86),spacing:2.4}),Me(i,"SYNC / 88.4",e-26,28,{size:15,fill:n.a,align:"right",spacing:1.6}),Me(i,"ALL EYES ON THE NIGHT",o,t-62,{size:27,weight:700,font:xn,fill:"#f4fcff",align:"center",spacing:2.6,glow:n.a,glowBlur:12}),Me(i,"\u89C6\u7EBF \xB7 \u6C38\u4E0D\u95ED\u773C",o,t-30,{size:15,font:Zt,fill:n.b,align:"center",spacing:5}),Ms(i,e,t,s,{microText:"SER.08 / A-04 \xB7 REV.C",microY:t-15,tears:2,tearColors:[n.a,n.b],sheenSpan:.18}),qs(i,e,t,ge(n.a,.8),16,24,2)}function Hx(i,e,t,n,s){Dl(i,e,t,n,s),Si(i,e,t,{vertical:[.25,.5,.75],horizontal:[.22,.8],dark:"rgba(0,0,0,0.22)",light:"rgba(255,255,255,0.05)"});let o=e*.5,r=t*.44;i.save(),i.translate(o,r);let a=i.createRadialGradient(0,0,10,0,0,e*.52);a.addColorStop(0,ge(n.a,.34)),a.addColorStop(.55,ge(n.c,.12)),a.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=a,i.fillRect(-e,-t,e*2,t*2),i.rotate(Math.PI/4);let c=[[e*.33,n.a,16,0],[e*.265,n.b,11,0],[e*.2,n.d,8,0],[e*.13,n.c,20,1]];for(let[l,h,f,d]of c){if(d){let u=i.createLinearGradient(-l,-l,l,l);u.addColorStop(0,n.c),u.addColorStop(.5,n.a),u.addColorStop(1,"#11051f"),i.fillStyle=u,i.shadowColor=n.a,i.shadowBlur=26,i.fillRect(-l,-l,l*2,l*2),i.shadowBlur=0}i.strokeStyle=h,i.lineWidth=f,i.shadowColor=h,i.shadowBlur=18,i.strokeRect(-l,-l,l*2,l*2),i.shadowBlur=0,i.strokeStyle=ge("#ffffff",.2),i.lineWidth=Math.max(1.2,f*.16),i.strokeRect(-l+f*.38,-l+f*.38,l*2-f*.76,l*2-f*.76)}i.fillStyle="#030713",i.fillRect(-e*.075,-e*.075,e*.15,e*.15),i.rotate(-Math.PI/4),Lh(i,"N",0,2,64,{color:"#ffffff",glow:n.a,blur:16,weight:800}),i.restore(),i.save(),i.beginPath(),i.moveTo(o,r-e*.33),i.lineTo(o+e*.33,r),i.lineTo(o,r+e*.33),i.lineTo(o-e*.33,r),i.closePath(),i.clip(),i.globalAlpha=.22,i.fillStyle="#020612";for(let l=-t;l<e*2;l+=16)i.fillRect(l,0,4,t);i.restore(),Me(i,"DIAMOND",26,30,{size:17,fill:ge("#e8f7ff",.82),spacing:2.2}),Me(i,"S/08",e-26,30,{size:15,fill:n.b,align:"right",spacing:1.8}),Me(i,"NOVA INDUSTRIES",o,t-64,{size:28,weight:700,font:xn,fill:"#f4fcff",align:"center",spacing:3,glow:n.a,glowBlur:12}),Me(i,"\u672A \u6765 \u80FD \u6E90 \xB7 \u70B9 \u4EAE \u6C38 \u591C",o,t-30,{size:15,font:Zt,fill:n.a,align:"center",spacing:4}),Ms(i,e,t,s,{microText:"NOVA / N-08 \xB7 OPTICAL",microY:t-15,tears:2,tearColors:[n.a,n.c]}),qs(i,e,t,ge(n.a,.72),16,24,2)}function yu(i,e,t,n,s,o){let r=s.pick(bu).slice(0,s.chance(.55)?2:3);if(i.save(),o===0){let a=i.createLinearGradient(0,0,e*.35,t);a.addColorStop(0,n.b),a.addColorStop(.43,n.a),a.addColorStop(1,n.c),i.fillStyle=a,i.fillRect(0,0,e,t),Si(i,e,t,{vertical:[1/3,2/3],dark:"rgba(3,8,20,0.1)",light:"rgba(255,255,255,0.14)"}),i.globalAlpha=.92,i.fillStyle=n.ink,i.beginPath(),i.moveTo(0,t*.88),i.lineTo(e,t*.76),i.lineTo(e,t),i.lineTo(0,t),i.closePath(),i.fill(),i.globalAlpha=.16,i.fillStyle="#ffffff",i.beginPath(),i.moveTo(0,0),i.lineTo(e*.64,0),i.lineTo(0,t*.54),i.closePath(),i.fill(),i.globalAlpha=.15,i.strokeStyle="#ffffff",i.lineWidth=2;for(let f=0;f<9;f++)i.beginPath(),i.arc(e*.88,t*.15,30+f*30,.2,1.5),i.stroke();i.globalAlpha=1,i.fillStyle=n.ink,i.fillRect(0,0,e,96),Me(i,`CITY LIGHT / ${String(s.int(1,99)).padStart(2,"0")}`,24,34,{size:16,fill:n.a,spacing:2}),Me(i,"2088",e-24,34,{size:16,fill:ge("#ffffff",.8),align:"right",spacing:3}),i.fillStyle=ge(n.a,.7),i.fillRect(24,66,e-48,2);let c=[...r],h=(t-176)/c.length;i.fillStyle=n.ink,i.textAlign="center",i.textBaseline="middle",i.font=`900 ${Math.min(206,h*.86)}px ${Zt}`,c.forEach((f,d)=>{let u=118+h*(d+.46);i.save(),i.shadowColor=ge("#ffffff",.76),i.shadowBlur=10,i.fillStyle=n.ink,i.fillText(f,e*.5,u),i.restore(),i.save(),i.globalAlpha=.28,i.fillStyle="#ffffff",i.fillText(f,e*.5,u-3),i.restore()}),Me(i,"24H \xB7 OPEN",24,t-26,{size:16,fill:n.a,spacing:2.4}),Me(i,"NO. 08",e-24,t-26,{size:16,fill:ge("#ffffff",.75),align:"right",spacing:2.4}),Ms(i,e,t,s,{bevelInset:9,bevelRadius:16,bevelLight:"rgba(255,255,255,0.5)",bevelDark:"rgba(2,6,16,0.55)",screwTone:"rgba(255,255,255,0.55)",screwXs:[.36,.64],sheen:.075,rain:.14,rainStreaks:18,rainDrops:16,scan:.024,dust:58,dustAlpha:.09,microText:`UNIT ${String(s.int(1,99)).padStart(2,"0")} / 24H \xB7 OPEN`,microY:82,microColor:"rgba(220,240,255,0.55)"}),qs(i,e,t,ge(n.ink,.8),14,22,2)}else{Dl(i,e,t,n,s,{grid:36}),Si(i,e,t,{vertical:[.333,.667],horizontal:[.33,.66],dark:"rgba(0,0,0,0.22)",light:"rgba(255,255,255,0.05)"});let a=i.createRadialGradient(e*.5,t*.42,20,e*.5,t*.5,t*.56);a.addColorStop(0,ge(n.c,.28)),a.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=a,i.fillRect(0,0,e,t),i.strokeStyle=ge(n.a,.72),i.lineWidth=4,ft(i,26,26,e-52,t-52,26),i.shadowColor=n.a,i.shadowBlur=16,i.stroke(),i.shadowBlur=0,i.strokeStyle=ge("#ffffff",.18),i.lineWidth=1.5,ft(i,36,36,e-72,t-72,20),i.stroke(),Me(i,"OPEN ALL NIGHT",e*.5,74,{size:17,fill:ge("#e8f8ff",.82),align:"center",spacing:3}),Me(i,"01 \u2014 99",e*.5,102,{size:13,fill:n.b,align:"center",spacing:3});let c=[...r],l=148,f=(t-118-l)/c.length,d=Math.min(188,f*.82);c.forEach((u,p)=>{let g=l+f*(p+.47),m=i.createLinearGradient(0,g-d/2,0,g+d/2);m.addColorStop(0,"#ffffff"),m.addColorStop(.35,n.a),m.addColorStop(.65,n.a),m.addColorStop(1,n.c),i.save(),i.font=`900 ${d}px ${Zt}`,i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",i.shadowColor=n.a,i.shadowBlur=26,i.fillStyle=n.a,i.fillText(u,e*.5,g),i.shadowBlur=0,i.strokeStyle=ge("#ffffff",.86),i.lineWidth=2.5,i.strokeText(u,e*.5,g),i.fillStyle=m,i.globalAlpha=.92,i.fillText(u,e*.5,g),i.restore()}),i.fillStyle=n.b,i.fillRect(e*.5-44,t-100,88,3),Me(i,"NIGHT CITY SIGNAL",e*.5,t-74,{size:14,fill:ge("#e6f8ff",.8),align:"center",spacing:2.6}),Me(i,"24H",e*.5,t-49,{size:20,fill:n.b,align:"center",spacing:6}),Ms(i,e,t,s,{bevelInset:10,bevelRadius:18,sheen:.055,rain:.18,rainStreaks:16,scan:.03,dust:56,dustAlpha:.09,microText:"SIGNAL UNIT 08 / DARK MODE",tears:2,tearColors:[n.a,n.b]}),qs(i,e,t,ge(n.b,.8),42,18,2)}i.restore()}function zx(i,e,t,n,s){let o=s.pick(Nx),r=s.chance(.5);i.save();let a=i.createLinearGradient(0,0,e,t*.6);a.addColorStop(0,"#030614"),a.addColorStop(.55,"#08102a"),a.addColorStop(1,ge(n.c,.36)),i.fillStyle=a,i.fillRect(0,0,e,t),Si(i,e,t,{vertical:[.25,.5,.75],horizontal:[.55],dark:"rgba(0,0,0,0.22)",light:"rgba(255,255,255,0.05)"});let c=r?e*.2:e*.8,l=t*.48,h=t*.42,f=i.createLinearGradient(0,l-h,0,l+h);f.addColorStop(0,n.b),f.addColorStop(.45,n.a),f.addColorStop(1,ge(n.c,.28)),i.save(),i.globalAlpha=.9,i.fillStyle=f,i.shadowColor=n.b,i.shadowBlur=40,i.beginPath(),i.arc(c,l,h,0,Math.PI*2),i.fill(),i.restore(),i.save(),i.strokeStyle=ge("#ffffff",.35),i.lineWidth=3,i.beginPath(),i.arc(c,l,h*.97,Math.PI*1.08,Math.PI*1.5),i.stroke(),i.strokeStyle=ge(n.d,.28),i.lineWidth=2,i.beginPath(),i.arc(c,l,h*.78,0,Math.PI*2),i.stroke(),i.restore(),i.save(),i.fillStyle="#050a1a";for(let p=0;p<7;p++){let g=l-h*.15+p*(h*.2);i.globalAlpha=.2+p*.09,i.fillRect(c-h*1.1,g,h*2.2,4+p*1.4)}i.restore(),i.save(),i.globalAlpha=.16,i.strokeStyle=n.a,i.lineWidth=1.2;for(let p=0;p<12;p++)i.beginPath(),i.moveTo(p*(e/11),t),i.lineTo(e*.5+(p-5.5)*34,t*.62),i.stroke();for(let p=0;p<4;p++){let g=t*.64+p*t*.045+p*p*t*.018;i.beginPath(),i.moveTo(0,g),i.lineTo(e,g),i.stroke()}i.restore();let d=r?e*.57:e*.045,u="left";i.save(),i.transform(1,0,-.1,1,0,0),Me(i,o[0],d+22,t*.35,{size:t*.42,font:xn,weight:800,fill:"#f6fcff",align:u,spacing:3,glow:n.a,glowBlur:22}),Me(i,o[1],d+34,t*.68,{size:t*.42,font:xn,weight:800,fill:n.b,align:u,spacing:3,glow:n.b,glowBlur:18}),i.restore(),i.fillStyle=ge("#02050f",.72),i.fillRect(0,0,e,44),i.fillStyle=ge(n.a,.16),i.fillRect(0,44,e,1.5),i.fillStyle="rgba(0,0,0,0.32)",i.fillRect(0,45.5,e,1.5),Me(i,`NEON DISTRICT / BROADCAST ${String(s.int(10,99))}`,28,23,{size:16,fill:ge("#e7f7ff",.82),spacing:2.4}),Me(i,"\u6C38\u591C\u76F4\u64AD",e-28,23,{size:16,font:Zt,fill:n.a,align:"right",spacing:4}),Eu(i,0,t-24,e,24,n.a,"#050a16",22),Ms(i,e,t,s,{sheen:.05,sheenBands:2,sheenSpan:.14,rain:.16,rainStreaks:18,rainDrops:18,scan:.028,dust:70,dustAlpha:.09,bevelInset:7,bevelRadius:12,screwXs:[.035,.965],screwYs:[.5],microText:"BROADCAST RELAY 08 // 24H",microY:23,microColor:"rgba(226,246,255,0.5)",tears:2,tearColors:[n.a,n.b]}),i.restore()}function Bx(i,e,t,n,s){let o=[n.a,n.c,n.b,"#ffffff",n.d];i.fillStyle="#040713",i.fillRect(0,0,e,t),i.save(),i.translate(e/2,t/2),i.rotate(-Math.PI/4);let r=e*1.5,a=34;for(let c=-r;c<r;c+=a*2)i.fillStyle=s.pick(o),i.fillRect(c,-r,a,r*2);i.fillStyle="rgba(255,255,255,0.16)";for(let c=-r;c<r;c+=a*2)i.fillRect(c,-r,1.6,r*2);i.fillStyle="rgba(3,6,14,0.85)";for(let c=-r;c<r;c+=a*5)i.fillRect(c+a*3.4,-r,a*.7,r*2);i.restore(),Si(i,e,t,{vertical:[.333,.667],horizontal:[.33,.67],dark:"rgba(2,5,11,0.24)",light:"rgba(255,255,255,0.07)"}),i.save(),i.fillStyle="#040814",ft(i,e*.09,t*.33,e*.82,t*.34,10),i.fill(),i.strokeStyle=n.a,i.lineWidth=4,i.shadowColor=n.a,i.shadowBlur=18,ft(i,e*.09,t*.33,e*.82,t*.34,10),i.stroke(),i.shadowBlur=0,i.strokeStyle=ge("#ffffff",.2),i.lineWidth=1.6,ft(i,e*.09+11,t*.33+9,e*.82-22,t*.34-18,6),i.stroke(),i.restore();for(let[c,l]of[[e*.09+19,t*.33+18],[e*.91-19,t*.33+18],[e*.09+19,t*.67-18],[e*.91-19,t*.67-18]])Ut(i,c,l,2.6,"rgba(170,208,240,0.6)");Lh(i,s.chance(.5)?"NEO//08":"24H",e*.5,t*.46,88,{color:"#ffffff",glow:n.a,blur:26}),Me(i,"MEGA CITY MEDIA",e*.5,t*.59,{size:20,fill:n.b,align:"center",spacing:4}),Me(i,"\u9713\u8679\u4E4B\u4E0B \xB7 \u7686\u53EF\u62B5\u8FBE",e*.5,t*.94,{size:20,font:Zt,fill:"#f1fbff",align:"center",spacing:6,glow:n.a,glowBlur:10}),Me(i,"01",26,30,{size:16,fill:ge("#ffffff",.7),spacing:2}),Me(i,"S/08",e-26,30,{size:16,fill:ge("#ffffff",.7),align:"right",spacing:2}),Ms(i,e,t,s,{microText:"CH.08 / 24H \xB7 NO SIGNAL LOST",microY:15,microSize:9,tears:2,tearColors:[n.a,n.b],rainStreaks:16,rainDrops:16})}function kx(i,e,t,n,s){Dl(i,e,t,n,s,{grid:24}),Si(i,e,t,{vertical:[.25,.5,.75],horizontal:[.5],dark:"rgba(0,0,0,0.22)",light:"rgba(255,255,255,0.05)"});let o=s.pick([n.a,n.b,n.d,"#73ffc8"]);i.save(),i.strokeStyle=ge(o,.45),i.lineWidth=2;for(let u=0;u<12;u++){let p=s.range(20,e-20),g=s.range(20,t-20);i.beginPath(),i.moveTo(p,g);for(let m=0;m<s.int(2,4);m++)m%2===0?p+=s.range(-110,110):g+=s.range(-80,80),p=Math.max(12,Math.min(e-12,p)),g=Math.max(12,Math.min(t-12,g)),i.lineTo(p,g);i.stroke(),i.fillStyle=o,i.fillRect(p-3,g-3,6,6),i.strokeStyle=ge(o,.38),i.lineWidth=1,i.beginPath(),i.arc(p,g,5.4,0,Math.PI*2),i.stroke(),i.strokeStyle=ge(o,.45),i.lineWidth=2}i.restore();let r=s.pick(["08","24","99","01"]);i.save(),i.globalAlpha=.2,Lh(i,r,e*.5,t*.4,280,{color:"#ffffff",glow:o,blur:32,weight:800}),i.restore(),Me(i,"SECTOR / DATA",28,30,{size:17,fill:ge("#e7f8ff",.8),spacing:2.4}),Me(i,"LIVE",e-28,30,{size:16,fill:o,align:"right",spacing:3,glow:o,glowBlur:10}),Me(i,r,28,t*.46,{size:190,weight:800,font:xn,fill:"#f8fdff",spacing:2,glow:o,glowBlur:26}),Me(i,"UPLINK 98.2%",e-28,64,{size:12,fill:ge("#e4f8ff",.62),align:"right",spacing:1.6}),Me(i,"NODES 08 / 24",e-28,86,{size:12,fill:ge(o,.62),align:"right",spacing:1.6}),Me(i,"LAT 31.20 \xB7 VIS 1.2KM",e-28,108,{size:12,fill:ge("#cdefff",.46),align:"right",spacing:1.4});for(let u=0;u<12;u++){let p=s.range(4,20);i.fillStyle=u%3===0?n.b:o,i.globalAlpha=s.range(.3,.72),i.fillRect(e-146+u*10,164-p,6,p)}i.globalAlpha=1;let a=34,c=t-122;i.save(),i.fillStyle=ge(o,.15),i.fillRect(a,c+80,22*16-7,1.2);for(let u=1;u<4;u++)i.fillRect(a,c+20+u*20,22*16-7,1);i.restore();for(let u=0;u<22;u++){let p=s.range(10,78);i.fillStyle=u%4===0?n.b:o,i.globalAlpha=s.range(.35,.95),i.fillRect(a+u*16,c+80-p,9,p)}i.globalAlpha=1;let l=e-132,h=t-138;i.fillStyle="#dff7ff",i.fillRect(l,h,92,92),i.fillStyle="#030711";for(let u=0;u<11;u++)for(let p=0;p<11;p++)s.chance(.46)&&i.fillRect(l+5+p*7.6,h+5+u*7.6,6.2,6.2);for(let[u,p]of[[l+5,h+5],[l+5+8*7.6,h+5],[l+5,h+5+8*7.6]])i.fillStyle="#030711",i.fillRect(u,p,22.8,22.8),i.fillStyle="#dff7ff",i.fillRect(u+4.2,p+4.2,14.4,14.4),i.fillStyle="#030711",i.fillRect(u+8.2,p+8.2,6.4,6.4);let f=(s()*.7+.15)*t|0,d=i.createLinearGradient(0,f-12,0,f+12);d.addColorStop(0,ge(o,0)),d.addColorStop(.5,ge(o,.35)),d.addColorStop(1,ge(o,0)),i.fillStyle=d,i.fillRect(0,f-12,e,24),Me(i,"RAIN 98% \xB7 VIS 1.2KM",28,t-52,{size:15,fill:ge("#cdefff",.72),spacing:2}),Me(i,"\u6DF1\u591C\u8FD0\u884C\u4E2D",28,t-28,{size:16,font:Zt,fill:o,spacing:4}),Ms(i,e,t,s,{microText:"RAIN NET // NODE 08 \xB7 98.2%",microY:15,microSize:9,tears:2,tearColors:[o,n.b],rainStreaks:16,rainDrops:16}),qs(i,e,t,ge(o,.6),14,20,2)}function vu(i,e,t,n,s,o=!1){i.clearRect(0,0,e,t);let r=s.pick(Mu),a=s.pick([n.a,n.b,n.d,n.c]),c=e/2;if(i.save(),o){let l=[...s.pick(bu).slice(0,3)];i.strokeStyle=a,i.lineWidth=4,i.shadowColor=a,i.shadowBlur=24,ft(i,30,30,e-60,t-60,28),i.stroke(),i.shadowBlur=0,i.strokeStyle=ge(a,.32),i.lineWidth=1.5,ft(i,39,39,e-78,t-78,21),i.stroke(),i.fillStyle=ge(a,.24);for(let d=92;d<t-100;d+=38)i.fillRect(42,d,7,1.4),i.fillRect(e-49,d,7,1.4);Me(i,"NODE 08",52,112,{size:9,fill:ge("#ffffff",.42),spacing:1.6}),Me(i,"LAT 31.20",52,126,{size:9,fill:ge(a,.5),spacing:1.4}),Me(i,"SYNC 88.4",e-52,112,{size:9,fill:ge("#ffffff",.42),align:"right",spacing:1.6}),Me(i,"LON 121.47",e-52,126,{size:9,fill:ge(a,.5),align:"right",spacing:1.4});let h=(t-230)/l.length,f=Math.min(190,h*.82);l.forEach((d,u)=>{let p=150+h*(u+.5);i.save(),i.font=`900 ${f}px ${Zt}`,i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",i.shadowColor=a,i.shadowBlur=32,i.strokeStyle=a,i.lineWidth=7,i.strokeText(d,c,p),i.shadowBlur=0,i.strokeStyle=ge("#ffffff",.86),i.lineWidth=2,i.strokeText(d,c,p),i.fillStyle=ge(a,.28),i.fillText(d,c,p),i.restore()});for(let[d,u]of[[150+h*.5,3],[150+h*1.5,-3]]){i.save(),i.beginPath(),i.rect(20,d-7,e-40,14),i.clip(),i.translate(u,0),i.font=`900 ${f}px ${Zt}`,i.textAlign="center",i.textBaseline="middle",i.strokeStyle=ge(a,.38),i.lineWidth=3.5;for(let[p,g]of[...l].entries())i.strokeText(g,c,150+h*(p+.5));i.restore()}Me(i,"NIGHT SIGNAL",c,68,{size:18,fill:ge("#ffffff",.86),align:"center",spacing:3.4,glow:a,glowBlur:12}),Me(i,"24H",c,t-56,{size:26,fill:a,align:"center",spacing:8,glow:a,glowBlur:16}),Me(i,"HOLO // SECTOR 08 \xB7 88.4",c,t-18,{size:10,fill:ge(a,.55),align:"center",spacing:2.2}),qs(i,e,t,ge(a,.5),16,16,1.8)}else i.strokeStyle=ge(a,.92),i.lineWidth=8,i.shadowColor=a,i.shadowBlur=32,i.beginPath(),i.arc(c,t*.48,e*.33,0,Math.PI*2),i.stroke(),i.shadowBlur=12,i.lineWidth=3,i.beginPath(),i.arc(c,t*.48,e*.4,.3,Math.PI*1.25),i.stroke(),i.shadowBlur=0,i.save(),i.translate(2.5,.6),i.strokeStyle=ge(a===n.a?n.b:n.a,.2),i.lineWidth=3,i.beginPath(),i.arc(c,t*.48,e*.33,0,Math.PI*2),i.stroke(),i.restore(),i.save(),i.strokeStyle=ge(a,.3),i.lineWidth=2,i.setLineDash([3,13]),i.beginPath(),i.arc(c,t*.48,e*.445,0,Math.PI*2),i.stroke(),i.setLineDash([]),i.strokeStyle=ge(a,.32),i.lineWidth=1.5,i.beginPath(),i.arc(c,t*.48,e*.27,0,Math.PI*2),i.stroke(),i.restore(),i.save(),i.font=`900 ${e*.45}px ${Zt}`,i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",i.shadowColor=a,i.shadowBlur=34,i.strokeStyle=a,i.lineWidth=8,i.strokeText(r,c,t*.49),i.shadowBlur=0,i.strokeStyle=ge("#ffffff",.9),i.lineWidth=2,i.strokeText(r,c,t*.49),i.restore(),i.save(),i.beginPath(),i.rect(0,t*.49-8,e,16),i.clip(),i.translate(3,0),i.font=`900 ${e*.45}px ${Zt}`,i.textAlign="center",i.textBaseline="middle",i.strokeStyle=ge(a,.36),i.lineWidth=3.5,i.strokeText(r,c,t*.49),i.restore(),Me(i,"HOLO // 88.4 \xB7 SYNC",c,42,{size:11,fill:ge("#ffffff",.48),align:"center",spacing:3,glow:a,glowBlur:8}),Me(i,"NIGHT CITY",c,t-62,{size:24,fill:ge("#ffffff",.9),align:"center",spacing:5,glow:a,glowBlur:12}),Me(i,"\u9713\u8679\u957F\u660E",c,t-32,{size:16,font:Zt,fill:a,align:"center",spacing:7,glow:a,glowBlur:10}),Me(i,"HOLO // SECTOR 08 \xB7 88.4",c,t-14,{size:10,fill:ge(a,.55),align:"center",spacing:2.2}),qs(i,e,t,ge(a,.5),16,16,1.8);Zs(i,e,t,s,{streaks:0,drops:12,alpha:.12,color:"#d8f4ff",edge:.2}),i.restore()}function Fx(i,e,t,n,s,o,r){let a=i.createLinearGradient(0,0,e,t);a.addColorStop(0,o),a.addColorStop(.55,o),a.addColorStop(1,r),i.fillStyle=a,i.fillRect(0,0,e,t),i.save(),i.globalAlpha=.055,i.strokeStyle="#ffffff",i.lineWidth=1;for(let l=-t;l<e+t;l+=16)i.beginPath(),i.moveTo(l,0),i.lineTo(l+t,t),i.stroke();i.restore(),Si(i,e,t,{vertical:[1/3,2/3],horizontal:[.5],dark:"rgba(3,7,18,0.14)",light:"rgba(255,255,255,0.14)"}),i.save(),i.globalAlpha=.22,i.fillStyle="#ffffff",i.beginPath(),i.moveTo(0,0),i.lineTo(e*.68,0),i.lineTo(0,t*.62),i.closePath(),i.fill(),i.restore(),i.fillStyle="rgba(3,7,18,0.94)",i.beginPath(),i.moveTo(e,0),i.lineTo(e,t*.16),i.lineTo(e*.84,0),i.closePath(),i.fill(),i.strokeStyle=ge("#ffffff",.5),i.lineWidth=2,i.beginPath(),i.moveTo(e*.84,0),i.lineTo(e,t*.16),i.stroke();let c=s.pick(Mu);i.save(),i.font=`900 ${e*.62}px ${Zt}`,i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",i.fillStyle="rgba(3,8,20,0.94)",i.shadowColor="rgba(255,255,255,0.35)",i.shadowBlur=12,i.fillText(c,e*.5,t*.48),i.shadowBlur=0,i.strokeStyle=ge("#ffffff",.22),i.lineWidth=2,i.strokeText(c,e*.5,t*.48),i.restore(),Me(i,`0${s.int(1,9)}`,20,26,{size:18,fill:ge("#041022",.86),spacing:2}),Me(i,"CITY",e-20,26,{size:16,fill:ge("#041022",.82),align:"right",spacing:2.6}),Me(i,"SECTOR 08",20,t-22,{size:16,fill:ge("#f8fdff",.92),spacing:2.6}),Me(i,"\u6C38\u591C",e-20,t-22,{size:18,font:Zt,fill:ge("#ffffff",.95),align:"right",spacing:3}),Me(i,"TILE 0824 / REV.B",e*.5,t-22,{size:9.5,fill:ge("#f8fdff",.62),align:"center",spacing:1.8}),i.strokeStyle=ge("#ffffff",.42),i.lineWidth=3,i.strokeRect(7,7,e-14,t-14),Ms(i,e,t,s,{sheen:.05,rain:.13,rainStreaks:12,rainDrops:12,scan:.022,dust:42,bevelInset:13,bevelRadius:0,bevelLight:"rgba(255,255,255,0.45)",bevelDark:"rgba(3,7,18,0.4)",bevelWidth:2,microText:"SN 0824 / 08",microY:26,microSize:9,microColor:"rgba(4,16,34,0.72)",tears:1,tearColors:["#ffffff",o]})}function _u(){let e=Dt(5511),t=Ft(512,512),n=t.getContext("2d"),s=n.createLinearGradient(0,0,512,512);s.addColorStop(0,"#0c1422"),s.addColorStop(.45,"#080f1b"),s.addColorStop(1,"#0d1525"),n.fillStyle=s,n.fillRect(0,0,512,512);for(let g=0;g<22;g++){let m=e.range(0,512),y=e.range(0,512),x=e.range(40,150),v=n.createRadialGradient(m,y,0,m,y,x),M=e.pick(["rgba(59,105,166,0.12)","rgba(2,6,12,0.28)","rgba(135,72,160,0.07)","rgba(70,140,170,0.08)"]);v.addColorStop(0,M),v.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=v,n.fillRect(m-x,y-x,x*2,x*2)}let o=4,r=512/o;n.strokeStyle="rgba(2,5,11,0.8)",n.lineWidth=5;for(let g=0;g<=o;g++){let m=g*r;n.beginPath(),n.moveTo(m,0),n.lineTo(m,512),n.stroke(),n.beginPath(),n.moveTo(0,m),n.lineTo(512,m),n.stroke()}n.strokeStyle="rgba(130,175,225,0.09)",n.lineWidth=1.2;for(let g=0;g<o;g++){let m=g*r+3.5;n.beginPath(),n.moveTo(m,0),n.lineTo(m,512),n.stroke(),n.beginPath(),n.moveTo(0,m),n.lineTo(512,m),n.stroke()}n.fillStyle="rgba(170,215,255,0.075)";for(let g=1;g<=o;g++){let m=g*r-3.4;n.fillRect(m,0,1.2,512),n.fillRect(0,m,512,1.2)}for(let g=0;g<30;g++){let m=e.chance(.5),y=e.int(0,o)*r,x=e.range(0,512);n.fillStyle=e.chance(.55)?"rgba(0,0,0,0.34)":"rgba(170,212,250,0.14)",m?n.fillRect(x,y+e.range(-3,3),e.range(2,8),e.range(1,2.2)):n.fillRect(y+e.range(-3,3),x,e.range(1,2.2),e.range(2,8))}n.save(),n.lineCap="round";for(let g=0;g<8;g++){let m=e.int(0,o-1),y=e.int(0,o-1),x=m*r+9,v=(m+1)*r-9,M=y*r+10,P=(y+1)*r-9,T=e.range(x,v),R=M,w=[[T,R]],I=e.int(3,5);for(let U=0;U<I;U++)T+=e.range(-24,24),R+=e.range(14,32),T=Math.max(x,Math.min(v,T)),R=Math.max(M,Math.min(P,R)),w.push([T,R]);let b=(U,z,C)=>{n.strokeStyle=z,n.lineWidth=C,n.beginPath(),w.forEach(([N,O],B)=>{B===0?n.moveTo(N+U,O+U):n.lineTo(N+U,O+U)}),n.stroke()};b(.8,"rgba(0,0,0,0.5)",1.5),b(-.6,"rgba(160,205,245,0.14)",.8);let[E,H]=w[Math.floor(w.length/2)];n.strokeStyle="rgba(0,0,0,0.32)",n.lineWidth=1,n.beginPath(),n.moveTo(E,H),n.lineTo(Math.max(x,Math.min(v,E+e.range(-18,18))),Math.max(M,Math.min(P,H+e.range(8,20)))),n.stroke()}n.restore(),n.save();let a=r*1+26,c=r*3+26;n.fillStyle="rgba(74,112,148,0.11)",ft(n,a-8,c-8,96,96,8),n.fill(),n.strokeStyle="rgba(160,205,245,0.12)",n.lineWidth=1.4,ft(n,a-8,c-8,96,96,8),n.stroke();for(let g=0;g<5;g++)for(let m=0;m<5;m++){let y=a+m*18,x=c+g*18;n.fillStyle="rgba(0,0,0,0.28)",n.beginPath(),n.arc(y+1.4,x+1.8,5.4,0,Math.PI*2),n.fill();let v=n.createRadialGradient(y-1.6,x-2,.5,y,x,5.6);v.addColorStop(0,"rgba(190,225,255,0.34)"),v.addColorStop(.5,"rgba(60,95,130,0.52)"),v.addColorStop(1,"rgba(8,14,24,0.45)"),n.fillStyle=v,n.beginPath(),n.arc(y,x,5,0,Math.PI*2),n.fill(),n.strokeStyle="rgba(190,228,255,0.18)",n.lineWidth=1,n.beginPath(),n.arc(y,x,5,Math.PI*1.05,Math.PI*1.65),n.stroke()}n.restore(),n.save();let l=398,h=178,f=64,d=34;n.fillStyle="rgba(0,0,0,0.28)",n.beginPath(),n.ellipse(l+f/2,h+d+5,f*.55,6,0,0,Math.PI*2),n.fill();let u=n.createLinearGradient(l,h,l,h+d);u.addColorStop(0,"#283c52"),u.addColorStop(1,"#0b1420"),n.fillStyle=u,ft(n,l,h,f,d,4),n.fill(),n.strokeStyle="rgba(160,205,245,0.36)",n.lineWidth=1.6,ft(n,l,h,f,d,4),n.stroke(),n.fillStyle="rgba(2,5,10,0.86)";for(let g=0;g<6;g++)n.fillRect(l+8+g*8.6,h+7,4.2,d-14);n.fillStyle="rgba(150,195,235,0.18)";for(let g=0;g<6;g++)n.fillRect(l+12.6+g*8.6,h+8,.9,d-16);n.fillStyle="rgba(110,160,205,0.2)",n.fillRect(l+5,h+d/2-.6,f-10,1.2),Ut(n,l+6,h+6,1.8,"rgba(170,208,240,0.6)"),Ut(n,l+f-6,h+6,1.8,"rgba(170,208,240,0.6)"),Ut(n,l+6,h+d-6,1.8,"rgba(170,208,240,0.6)"),Ut(n,l+f-6,h+d-6,1.8,"rgba(170,208,240,0.6)"),n.fillStyle="rgba(80,170,220,0.14)",n.fillRect(l+9,h+d-8,12,2),n.restore();for(let g=0;g<2600;g++){let m=e.range(0,512),y=e.range(0,512);n.fillStyle=e.chance(.5)?`rgba(190,225,255,${e.range(.02,.13)})`:`rgba(0,0,0,${e.range(.05,.22)})`,n.fillRect(m,y,e.range(1,2.4),e.range(1,2.4))}n.save(),n.globalCompositeOperation="screen";for(let g=0;g<18;g++){let m=e.range(0,512),y=e.range(0,512),x=n.createLinearGradient(m,y,m+e.range(-60,60),y+e.range(30,110)),v=e.pick(["rgba(52,195,255,0.1)","rgba(255,66,203,0.07)","rgba(130,113,255,0.08)"]);x.addColorStop(0,v),x.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=x,n.fillRect(m-40,y,e.range(25,80),e.range(40,140))}n.restore(),n.save(),n.globalCompositeOperation="screen";for(let g=0;g<6;g++){let m=e.int(0,o-1),y=e.int(0,o-1),x=e.range(26,52),v=e.range(15,28),M=m*r+e.range(x+10,r-x-10),P=y*r+e.range(v+10,r-v-10);n.save(),n.translate(M,P),n.scale(1,v/x);let T=n.createRadialGradient(-x*.24,-x*.2,2,0,0,x);T.addColorStop(0,"rgba(95,175,225,0.24)"),T.addColorStop(.55,"rgba(55,110,170,0.12)"),T.addColorStop(1,"rgba(55,110,170,0)"),n.fillStyle=T,n.beginPath(),n.arc(0,0,x,0,Math.PI*2),n.fill(),n.restore(),n.strokeStyle="rgba(180,230,255,0.2)",n.lineWidth=1.2,n.beginPath(),n.ellipse(M,P,x*.86,v*.86,0,Math.PI*1.05,Math.PI*1.66),n.stroke();let R=n.createLinearGradient(0,P-v,0,P+v);R.addColorStop(0,"rgba(0,0,0,0)"),R.addColorStop(.5,e.pick(["rgba(90,220,255,0.14)","rgba(255,90,205,0.1)","rgba(140,120,255,0.1)"])),R.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=R,n.fillRect(M-x*.4,P-v,x*.8,v*2)}for(let g=0;g<9;g++){let m=e.int(0,o-1),y=e.int(0,o-1),x=e.range(16,44),v=m*r+e.range(x+8,r-x-8),M=y*r+e.range(12,r-12);for(let P=0;P<3;P++)n.strokeStyle=`rgba(170,225,255,${.13-P*.035})`,n.lineWidth=1,n.beginPath(),n.ellipse(v,M,4+P*5.5,2+P*2.6,0,0,Math.PI*2),n.stroke()}n.restore();let p=Gt(t,{wrapS:un,wrapT:un});return p.anisotropy=Ih,p}function wu(i="square",e=1){let t=Dt(e*7919+13),n=Ei[(e+3)%Ei.length],s=512,o=512,r=!1;i==="vertical"||i==="verticalNeon"?(s=512,o=768):i==="wide"&&(s=1024,o=384);let a=Ft(s,o),c=a.getContext("2d");switch(i){case"target":gu(c,s,o,n,t);break;case"diamond":Hx(c,s,o,n,t);break;case"vertical":yu(c,s,o,n,t,0);break;case"verticalNeon":yu(c,s,o,n,t,1);break;case"wide":zx(c,s,o,n,t);break;case"stripes":Bx(c,s,o,n,t);break;case"data":kx(c,s,o,n,t);break;case"glyph":vu(c,s,o,n,t,!1),r=!0;break;case"glyphVertical":vu(c,s,o,n,t,!0),r=!0;break;case"glyphTile":{let h=t.pick([["#2fe7ff","#2b7bff"],["#ff3fc8","#8a42ff"],["#ffc24a","#ff4a8e"],["#55ffc3","#1c7eff"],["#ff6a36","#d92fff"]]);Fx(c,s,o,n,t,h[0],h[1]);break}default:gu(c,s,o,n,t)}return{texture:Gt(a),aspect:s/o,additive:r,width:s,height:o}}function Ru(i=1){let e=Dt(i*1117+7),t=1024,n=512,s=Ei[i%Ei.length],o=Ft(t,n),r=o.getContext("2d"),a=uu[i%uu.length],c=pu[i%pu.length];r.fillStyle="#040812",r.fillRect(0,0,t,n),r.save();for(let k=20;k<t;k+=256)r.fillStyle="rgba(0,0,0,0.35)",r.fillRect(k,0,2,n),r.fillStyle="rgba(140,185,255,0.055)",r.fillRect(k+2,0,1,n);for(let k=0;k<30;k++){let ae=e.range(0,t),W=e.range(0,n*.58),j=e.range(30,150),me=r.createLinearGradient(0,W,0,W+j);me.addColorStop(0,"rgba(2,5,10,0.3)"),me.addColorStop(1,"rgba(2,5,10,0)"),r.fillStyle=me,r.fillRect(ae,W,e.range(1,3),j)}r.restore(),r.save();for(let[k,ae,W,j]of[[17,s.a,132,232],[t-17,s.b,216,184]]){r.strokeStyle=ge(ae,.5),r.lineWidth=3,r.shadowColor=ae,r.shadowBlur=14,r.beginPath(),r.moveTo(k,W),r.lineTo(k,W+j),r.stroke(),r.shadowBlur=0,r.fillStyle="rgba(3,7,14,0.7)";for(let me=W+18;me<W+j;me+=42)r.fillRect(k-4,me,8,3)}r.restore();let l=40,h=104,f=t-80,d=344,u=i%3===0;r.save(),r.beginPath(),r.rect(l,h,f,d),r.clip();let p=r.createLinearGradient(0,h,0,h+d);p.addColorStop(0,u?"#ffd08a":ge(s.a,.92)),p.addColorStop(.32,u?"#ff9957":ge(s.b,.55)),p.addColorStop(.7,u?"#552759":"#17305c"),p.addColorStop(1,"#090c1e"),r.fillStyle=p,r.fillRect(l,h,f,d);let g=r.createLinearGradient(0,h,0,h+d);g.addColorStop(0,"rgba(3,7,16,0.4)"),g.addColorStop(.2,"rgba(3,7,16,0)"),g.addColorStop(.78,"rgba(3,7,16,0)"),g.addColorStop(1,"rgba(2,5,12,0.56)"),r.fillStyle=g,r.fillRect(l,h,f,d),r.save(),r.strokeStyle="rgba(3,8,18,0.34)",r.lineWidth=2,r.beginPath(),r.moveTo(l,h+12),r.lineTo(l+f*.1,h+d*.23),r.lineTo(l+f*.1,h+d*.77),r.lineTo(l,h+d-10),r.stroke(),r.beginPath(),r.moveTo(l+f,h+12),r.lineTo(l+f*.9,h+d*.23),r.lineTo(l+f*.9,h+d*.77),r.lineTo(l+f,h+d-10),r.stroke(),r.strokeStyle="rgba(140,190,245,0.09)",r.lineWidth=1.4,r.strokeRect(l+f*.1,h+d*.23,f*.8,d*.54),r.restore();let m=4;for(let k=0;k<m;k++){let ae=h+70+k*68,W=r.createLinearGradient(0,ae,0,ae+7);W.addColorStop(0,"rgba(2,6,16,0.42)"),W.addColorStop(.55,"rgba(2,6,16,0.64)"),W.addColorStop(1,"rgba(1,4,11,0.8)"),r.fillStyle=W,r.fillRect(l,ae,f,7),r.fillStyle=ge(s.a,.14),r.fillRect(l,ae,f,1);for(let j=l+14;j<l+f-20;j+=e.range(18,38)){let me=e.range(8,20),Q=e.range(18,50),Ae=e.pick([s.a,s.b,"#ffffff",s.d,s.c]);e.chance(.7)?(r.fillStyle=ge(Ae,e.range(.5,1)),r.fillRect(j,ae-Q,me,Q),r.fillStyle="rgba(255,255,255,0.28)",r.fillRect(j+1,ae-Q+1.5,Math.max(1,me*.22),Q-3),r.fillStyle="rgba(4,9,18,0.42)",r.fillRect(j+1.5,ae-Q*e.range(.55,.7),me-3,Math.max(2,Q*.12))):(r.fillStyle="rgba(4,9,18,0.7)",r.fillRect(j,ae-Q*.45,me,Q*.45)),e.chance(.38)&&(r.fillStyle="rgba(240,250,255,0.82)",r.fillRect(j,ae+1.2,e.range(7,11),4.4),r.fillStyle="rgba(5,11,22,0.72)",r.fillRect(j+1.2,ae+2.6,e.range(3,6),1.2))}for(let j=0;j<5;j++){let me=l+(j+.1)*(f/5);r.fillStyle="rgba(3,7,16,0.65)",r.fillRect(me,ae,4,12),r.fillStyle="rgba(160,210,255,0.13)",r.fillRect(me,ae,1,12)}}for(let k=0;k<5;k++){let ae=l+(k+.5)*(f/5);r.fillStyle="rgba(3,7,16,0.42)",r.fillRect(ae-3,h,6,d),r.fillStyle="rgba(160,210,255,0.1)",r.fillRect(ae+3,h,1,d)}for(let k=0;k<4;k++){let ae=l+f*((k+.5)/4)+e.range(-26,26),W=e.range(16,44),j=h+W;r.strokeStyle="rgba(2,5,11,0.6)",r.lineWidth=1.4,r.beginPath(),r.moveTo(ae,h),r.lineTo(ae,j),r.stroke(),r.fillStyle="rgba(4,8,16,0.8)",r.beginPath(),r.moveTo(ae-16,j+10),r.lineTo(ae-5,j),r.lineTo(ae+5,j),r.lineTo(ae+16,j+10),r.closePath(),r.fill(),r.fillStyle=u?"rgba(255,236,190,0.9)":ge(s.a,.9),r.beginPath(),r.arc(ae,j+13,3.4,0,Math.PI*2),r.fill();let me=r.createRadialGradient(ae,j+16,2,ae,j+16,76);me.addColorStop(0,u?"rgba(255,210,140,0.32)":ge(s.a,.26)),me.addColorStop(.5,u?"rgba(255,160,80,0.11)":ge(s.b,.1)),me.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=me,r.fillRect(ae-80,j,160,170)}r.save(),r.shadowColor=s.a,r.shadowBlur=16,r.fillStyle=ge(s.a,.7),r.fillRect(l+8,h+24,4,d*.26),r.shadowColor=s.b,r.fillStyle=ge(s.b,.65),r.fillRect(l+f-12,h+d*.55,4,d*.24),r.shadowBlur=12,r.fillRect(l+f*.38,h+16,f*.24,2),r.restore();for(let k=0;k<10;k++){let ae=k/9,W=l+f*(.3+ae*.36)+(k%2?-7:7),j=h+d-18-k%2*9-Math.sin(ae*7)*5;r.save(),r.translate(W,j),r.rotate(.32+(k%2?.2:-.1)),r.globalAlpha=.26,r.fillStyle="rgba(2,6,12,0.9)",r.beginPath(),r.ellipse(0,0,8,3.4,0,0,Math.PI*2),r.fill(),r.beginPath(),r.ellipse(9,2.6,4.4,2.4,0,0,Math.PI*2),r.fill(),r.globalAlpha=.18,r.strokeStyle=ge(s.a,.75),r.lineWidth=1,r.beginPath(),r.ellipse(-1,-1,7,2.6,0,Math.PI*1.05,Math.PI*1.9),r.stroke(),r.restore()}for(let k=0;k<2;k++){let ae=l+e.range(.18,.82)*f,W=e.range(150,205),j=h+d-6-k*4,me=j-W;r.fillStyle="rgba(2,5,12,0.74)",r.fillRect(ae-11,j-W*.3,8,W*.3),r.fillRect(ae+4,j-W*.3,8,W*.3),r.beginPath(),r.ellipse(ae,me+W*.52,24,W*.3,0,0,Math.PI*2),r.fill(),r.beginPath(),r.ellipse(ae,me+W*.25,27,13,0,0,Math.PI*2),r.fill(),r.fillRect(ae+18,me+W*.32,7,W*.34),r.beginPath(),r.arc(ae,me+W*.14,15,0,Math.PI*2),r.fill(),r.strokeStyle=ge(s.a,.18),r.lineWidth=1.5,r.beginPath(),r.arc(ae,me+W*.14,15,Math.PI*1.1,Math.PI*1.6),r.stroke()}for(let k of[{x:l+56,y:h+78,w:76,h:106,title:"SALE",glyph:"\u6298",price:"\xA508"},{x:l+f-190,y:h+84,w:66,h:94,title:"NEW",glyph:"\u5149",price:"\xA512"}]){r.save(),r.fillStyle="rgba(2,5,11,0.45)",r.fillRect(k.x+4,k.y+5,k.w,k.h);let ae=r.createLinearGradient(k.x,k.y,k.x+k.w,k.y+k.h);ae.addColorStop(0,"#091728"),ae.addColorStop(1,"#0e2038"),r.fillStyle=ae,r.fillRect(k.x,k.y,k.w,k.h),r.strokeStyle=ge(s.a,.7),r.lineWidth=2,r.strokeRect(k.x+.5,k.y+.5,k.w-1,k.h-1),Me(r,k.title,k.x+k.w/2,k.y+16,{size:14,fill:s.a,align:"center",font:xn,weight:700,spacing:2}),Me(r,k.glyph,k.x+k.w/2,k.y+k.h*.5,{size:46,font:Zt,weight:700,fill:ge("#ffffff",.82),align:"center",glow:s.b,glowBlur:8}),r.fillStyle=ge(s.b,.75),r.fillRect(k.x+10,k.y+k.h-26,k.w-20,1.5),Me(r,k.price,k.x+k.w/2,k.y+k.h-12,{size:14,fill:"#f2fcff",align:"center",spacing:2}),r.fillStyle="rgba(210,235,255,0.24)",r.fillRect(k.x+k.w*.2,k.y-4,k.w*.22,9),r.fillRect(k.x+k.w*.62,k.y-4,k.w*.22,9),r.restore()}r.save(),r.globalCompositeOperation="screen";for(let[k,ae,W,j]of[[l+f*.52,f*.035,s.a,.14],[l+f*.705,f*.02,s.b,.1],[l+f*.9,f*.03,s.d,.08]]){let me=r.createLinearGradient(k,h,k,h+d);me.addColorStop(0,ge(W,j)),me.addColorStop(.55,ge(W,j*.35)),me.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=me,r.fillRect(k,h,ae,d)}r.restore(),r.save(),r.globalAlpha=.13,r.fillStyle="#ffffff",r.beginPath(),r.moveTo(l+f*.08,h),r.lineTo(l+f*.25,h),r.lineTo(l+f*.05,h+d),r.lineTo(l-40,h+d),r.closePath(),r.fill(),r.beginPath(),r.moveTo(l+f*.36,h),r.lineTo(l+f*.43,h),r.lineTo(l+f*.25,h+d),r.lineTo(l+f*.18,h+d),r.closePath(),r.fill(),r.restore(),r.save(),r.globalAlpha=.08,r.fillStyle="#ffffff",r.beginPath(),r.moveTo(l+f*.66,h),r.lineTo(l+f*.7,h),r.lineTo(l+f*.58,h+d),r.lineTo(l+f*.54,h+d),r.closePath(),r.fill(),r.restore(),r.save(),r.translate(l,h),Zs(r,f,d,e,{streaks:16,drops:36,alpha:.16,color:"#d6f2ff",edge:.12}),r.restore();for(let k of[l,l+f]){let ae=r.createRadialGradient(k,h+d,0,k,h+d,f*.18);ae.addColorStop(0,"rgba(2,5,12,0.34)"),ae.addColorStop(1,"rgba(2,5,12,0)"),r.fillStyle=ae,r.fillRect(l,h+d-d*.4,f,d*.4)}r.fillStyle="rgba(2,5,12,0.14)",r.fillRect(l,h+d-8,f,8),r.restore(),r.strokeStyle="#0c1426",r.lineWidth=16,r.strokeRect(l,h,f,d),r.strokeStyle=ge(s.a,.55),r.lineWidth=2,r.strokeRect(l-7,h-7,f+14,d+14),r.save(),r.strokeStyle="rgba(190,225,255,0.22)",r.lineWidth=2,r.beginPath(),r.moveTo(l+f+8,h-8),r.lineTo(l-8,h-8),r.lineTo(l-8,h+d+8),r.stroke(),r.strokeStyle="rgba(0,0,0,0.45)",r.beginPath(),r.moveTo(l-8,h+d+8),r.lineTo(l+f+8,h+d+8),r.lineTo(l+f+8,h-8),r.stroke(),r.restore();for(let k of[l+34,l+f*.5,l+f-34])Ut(r,k,h-2,2.4,"rgba(170,208,240,0.55)");for(let k of[h+d*.33,h+d*.66])Ut(r,l-2,k,2.2,"rgba(170,208,240,0.5)"),Ut(r,l+f+2,k,2.2,"rgba(170,208,240,0.5)");let y=r.createLinearGradient(0,0,t,0);y.addColorStop(0,"#040813"),y.addColorStop(.55,"#08142c"),y.addColorStop(1,ge(s.c,.35)),r.fillStyle=y,r.fillRect(0,0,t,92),Si(r,t,92,{vertical:[.34,.67],dark:"rgba(0,0,0,0.24)",light:"rgba(255,255,255,0.05)"});let x=r.createLinearGradient(0,0,0,92);x.addColorStop(0,"rgba(255,255,255,0.06)"),x.addColorStop(.35,"rgba(255,255,255,0)"),x.addColorStop(1,"rgba(0,0,0,0.2)"),r.fillStyle=x,r.fillRect(0,0,t,92),Me(r,a,38,47,{size:46,font:Zt,weight:700,fill:"#f4fcff",spacing:3,glow:s.a,glowBlur:16}),Me(r,c,t-38,33,{size:23,font:xn,weight:700,fill:s.a,align:"right",spacing:3.4}),Me(r,"OPEN \xB7 24H",t-38,65,{size:16,fill:ge("#f0fbff",.7),align:"right",spacing:2.6}),r.fillStyle=s.b,r.fillRect(0,90,t,3),r.fillStyle=ge("#ffffff",.25),r.fillRect(0,90,t,1),r.fillStyle="rgba(0,0,0,0.35)",r.fillRect(0,93,t,1.5),Me(r,"EST. 2088 \xB7 SECTOR 08 \xB7 NIGHT SHIFT",t*.5,14,{size:9.5,fill:"rgba(220,242,255,0.42)",align:"center",spacing:2});for(let[k,ae]of[[20,16],[t-20,16],[20,76],[t-20,76]])Ut(r,k,ae,3,"rgba(170,208,240,0.6)");r.save(),r.shadowColor=s.a,r.shadowBlur=10,r.fillStyle=s.a,r.beginPath(),r.arc(t-34,14,2.4,0,Math.PI*2),r.fill(),r.restore();let v=t*.61,M=116,P=h+34,T=d-34;r.save(),r.fillStyle="rgba(2,5,12,0.74)",r.fillRect(v,P,M,T),r.strokeStyle="#0b1322",r.lineWidth=7,r.strokeRect(v+3.5,P+3.5,M-7,T-7),r.strokeStyle=ge("#a9e6ff",.55),r.lineWidth=2.5,r.strokeRect(v+5,P+5,M-10,T-10);let R=v+14,w=P+14,I=M-28,b=d*.35,E=r.createLinearGradient(R,w,R+I,w+b);E.addColorStop(0,ge(s.a,.55)),E.addColorStop(.55,ge(s.b,.26)),E.addColorStop(1,"rgba(5,10,22,0.62)"),r.fillStyle=E,r.fillRect(R,w,I,b),r.save(),r.beginPath(),r.rect(R,w,I,b),r.clip(),r.globalAlpha=.18,r.fillStyle="#ffffff",r.beginPath(),r.moveTo(R+I*.12,w),r.lineTo(R+I*.34,w),r.lineTo(R-I*.2,w+b),r.lineTo(R-I*.42,w+b),r.closePath(),r.fill(),r.beginPath(),r.moveTo(R+I*.62,w),r.lineTo(R+I*.7,w),r.lineTo(R+I*.28,w+b),r.lineTo(R+I*.2,w+b),r.closePath(),r.fill(),r.restore(),Me(r,"OPEN",R+I*.5,w+b*.5,{size:15,font:xn,weight:700,fill:"rgba(255,255,255,0.62)",align:"center",spacing:3,glow:s.a,glowBlur:8});let H=P+T-48,U=r.createLinearGradient(0,H,0,H+28);U.addColorStop(0,"#23374e"),U.addColorStop(.45,"#0d1929"),U.addColorStop(1,"#050b15"),r.fillStyle=U,r.fillRect(v+12,H,M-24,28),r.strokeStyle="rgba(180,220,255,0.25)",r.lineWidth=1.2,r.strokeRect(v+12,H,M-24,28),r.fillStyle="rgba(0,0,0,0.45)",r.fillRect(v+18,H+10,M-36,1.4),r.fillRect(v+18,H+18,M-36,1.4),Ut(r,v+18,H+5,1.8,"rgba(170,208,240,0.5)"),Ut(r,v+M-18,H+5,1.8,"rgba(170,208,240,0.5)"),r.fillStyle="rgba(0,0,0,0.4)",r.fillRect(v+14,P+T-10,M-28,1.5),r.fillStyle="rgba(2,5,11,0.55)",r.fillRect(v+M*.78-2.5,h+d*.54-2.5,10,29),r.fillStyle="#f5fcff",r.fillRect(v+M*.78,h+d*.54,5,24),r.fillStyle="rgba(160,220,255,0.8)",r.fillRect(v+M*.78,h+d*.54,1.5,24),Me(r,"PUSH",v+20,P+T*.56,{size:10,fill:"rgba(200,235,255,0.55)",spacing:2}),Me(r,"D-07",v+M-18,P+22,{size:9,fill:"rgba(200,235,255,0.45)",align:"right",spacing:1.6}),r.restore(),r.fillStyle="#040915",r.fillRect(0,h+d,t,n-h-d),r.fillStyle="rgba(120,170,230,0.05)",r.fillRect(0,h+d,t,1);for(let k=0;k<14;k++)r.fillStyle=`rgba(2,5,10,${e.range(.08,.24)})`,r.fillRect(e.range(0,t),h+d+2,e.range(1,2.4),e.range(18,55));let z=h+d,C=14,N=r.createLinearGradient(0,z,0,z+C);N.addColorStop(0,"#1b2c43"),N.addColorStop(.45,"#0c1626"),N.addColorStop(1,"#040a13"),r.fillStyle=N,r.fillRect(l-8,z,f+16,C),r.fillStyle="rgba(170,215,255,0.25)",r.fillRect(l-8,z,f+16,1.4),r.fillStyle="rgba(0,0,0,0.5)",r.fillRect(l-8,z+C,f+16,3),r.fillStyle="rgba(0,0,0,0.35)",r.fillRect(l-8,z+7,f+16,1);for(let k=l+24;k<l+f;k+=96)Ut(r,k,z+5.2,1.6,"rgba(170,208,240,0.5)");r.save();let O=v-12,B=z+C+4,q=M+24,F=38;r.fillStyle="rgba(2,6,12,0.55)",ft(r,O,B,q,F,5),r.fill(),r.strokeStyle=ge(s.a,.18),r.lineWidth=1.4,ft(r,O,B,q,F,5),r.stroke(),r.fillStyle="rgba(130,180,235,0.09)";for(let k=O+8;k<O+q-6;k+=8)r.fillRect(k,B+4,2,F-8);r.restore(),r.save(),r.globalCompositeOperation="screen";let oe=r.createRadialGradient(O-40,B+18,2,O-40,B+18,58);return oe.addColorStop(0,ge(s.a,.14)),oe.addColorStop(.6,ge(s.b,.06)),oe.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=oe,r.beginPath(),r.ellipse(O-40,B+18,58,16,0,0,Math.PI*2),r.fill(),r.restore(),Me(r,`NO.${String(i).padStart(2,"0")} \u2014 SECTOR 08`,38,n-28,{size:14,fill:ge("#d4f2ff",.46),spacing:2.4}),Me(r,"\u96E8\u591C\u7167\u5E38\u8425\u4E1A",t-38,n-28,{size:15,font:Zt,fill:ge(s.a,.8),align:"right",spacing:4}),Me(r,"EST. 2088 \xB7 OPEN ALL NIGHT \xB7 UNIT 08",38,n-12,{size:9.5,fill:ge("#d4f2ff",.3),spacing:2}),Me(r,"NIGHT DISTRICT / 24H",t-38,n-12,{size:9.5,fill:ge("#d4f2ff",.3),align:"right",spacing:2}),{texture:Gt(o),name:a}}function Uh(i="rear"){let n=Ft(512,512),s=n.getContext("2d"),o=Dt(i==="rear"?81:47),r=s.createLinearGradient(0,0,512,512);r.addColorStop(0,"#07182c"),r.addColorStop(.58,"#0b2541"),r.addColorStop(1,"#07111f"),s.fillStyle=r,s.fillRect(0,0,512,512),s.save();for(let a=0;a<512;a+=18)s.fillStyle="rgba(0,0,0,0.12)",s.fillRect(a,0,2,512),s.fillStyle="rgba(160,210,255,0.06)",s.fillRect(a+2,0,1.2,512),s.fillStyle="rgba(255,255,255,0.025)",s.fillRect(a+8,0,4,512);s.restore(),Si(s,512,512,{vertical:[.25,.5,.75],horizontal:[.24,.9],dark:"rgba(0,0,0,0.2)",light:"rgba(255,255,255,0.05)"});for(let a=0;a<16;a++)s.fillStyle=`rgba(255,255,255,${o.range(.015,.06)})`,s.fillRect(o.range(0,512),o.range(0,512),o.range(20,120),o.range(1,3));if(s.strokeStyle="rgba(4,10,20,0.95)",s.lineWidth=22,s.strokeRect(0,0,512,512),s.strokeStyle="rgba(120,215,255,0.36)",s.lineWidth=3,s.strokeRect(14,14,484,484),s.strokeStyle="rgba(190,230,255,0.22)",s.lineWidth=2,s.beginPath(),s.moveTo(15,497),s.lineTo(15,15),s.lineTo(497,15),s.stroke(),s.strokeStyle="rgba(0,0,0,0.42)",s.beginPath(),s.moveTo(497,15),s.lineTo(497,497),s.lineTo(15,497),s.stroke(),i==="rear"){s.fillStyle="#061725",s.fillRect(28,28,456,94),s.fillStyle="rgba(170,225,255,0.18)",s.fillRect(28,28,456,2),s.strokeStyle="rgba(120,215,255,0.22)",s.lineWidth=1.5,s.strokeRect(28.5,28.5,455,93),Me(s,"\u9713\u8679\u901F\u8FD0",48,75,{size:56,weight:700,font:Zt,fill:"#f4fcff",spacing:3,glow:"#2fe7ff",glowBlur:10}),Me(s,"N//01",466,68,{size:36,weight:700,font:xn,fill:"#35e9ff",align:"right",spacing:2}),Me(s,"NEON EXPRESS",466,102,{size:16,font:wt,fill:"#d9f6ff",align:"right",spacing:2.4}),s.save(),s.fillStyle="#15c8df",s.beginPath(),s.moveTo(28,300),s.lineTo(210,300),s.lineTo(150,440),s.lineTo(28,440),s.closePath(),s.fill(),s.save(),s.clip(),s.globalAlpha=.18,s.fillStyle="#02101c",s.beginPath(),s.moveTo(64,300),s.lineTo(110,300),s.lineTo(50,440),s.lineTo(4,440),s.closePath(),s.fill(),s.globalAlpha=.35,s.strokeStyle="#e8ffff",s.lineWidth=2,s.beginPath(),s.moveTo(30,302),s.lineTo(208,302),s.lineTo(149,438),s.stroke(),s.restore(),s.restore(),s.fillStyle="#ff3fc8",ft(s,238,168,228,112,8),s.fill(),s.fillStyle="rgba(255,255,255,0.22)",s.fillRect(243,171,218,2.4),s.strokeStyle="rgba(24,6,32,0.42)",s.lineWidth=2,ft(s,246,176,212,96,5),s.stroke();for(let[m,y]of[[251,181],[453,181],[251,267],[453,267]])Ut(s,m,y,2.2,"rgba(255,255,255,0.55)");Me(s,"\u96E8\u591C\u4E13\u9001",352,205,{size:36,weight:700,font:Zt,fill:"#12051a",align:"center",spacing:3}),Me(s,"RAIN OR SHINE",352,250,{size:18,weight:700,font:wt,fill:"#12051a",align:"center",spacing:2.4}),s.fillStyle="#030a14",s.fillRect(238,296,228,70),s.fillStyle="rgba(120,215,255,0.2)",s.fillRect(238,296,228,1.6),s.strokeStyle="rgba(120,215,255,0.25)",s.lineWidth=1.4,s.strokeRect(238.5,296.5,227,69),Me(s,"24H / SECTOR 08",256,331,{size:20,fill:"#eaf9ff",spacing:2}),Me(s,"TRACK 88-0824-01 \xB7 NODE 08",256,354,{size:10,fill:"rgba(200,235,255,0.45)",spacing:1.4}),s.fillStyle="#effbff",s.fillRect(238,384,228,56),s.fillStyle="#06101e",s.fillRect(248,388,190,2),s.fillRect(248,434,190,2);let a=248;for(;a<454;){let m=o.range(2,6);s.fillRect(a,392,m,40),a+=m+o.range(2,5)}Me(s,"NR 0824 \xB7 08 \xB7 24 \xB7 01",352,451,{size:9,fill:"rgba(214,245,255,0.42)",align:"center",spacing:1.6}),s.save();let c=40,l=154,h=126,f=82;s.fillStyle="rgba(2,6,12,0.34)",s.fillRect(c+3,l+4,h,f);let d=s.createLinearGradient(c,l,c+h,l+f);d.addColorStop(0,"#e9f7ff"),d.addColorStop(1,"#b6d9ea"),s.fillStyle=d,s.fillRect(c,l,h,f),s.strokeStyle="rgba(6,16,30,0.5)",s.lineWidth=1.4,s.strokeRect(c+.5,l+.5,h-1,f-1),s.fillStyle="#06101e",s.fillRect(c+7,l+7,h-14,2.4),Me(s,"NEON EXPRESS",c+7,l+21,{size:11,weight:700,fill:"#06101e",spacing:1.5}),Me(s,"SECTOR 08 / RAIN",c+7,l+36,{size:8.5,fill:"rgba(6,16,30,0.78)",spacing:1.1}),Me(s,"AWB 0824-08-01",c+7,l+50,{size:8.5,fill:"rgba(6,16,30,0.78)",spacing:1.1});for(let m=0;m<9;m++)for(let y=0;y<9;y++)o.chance(.48)&&s.fillRect(c+h-34+y*2.6,l+15+m*2.6,2.2,2.2);s.fillStyle="#06101e";let u=c+7;for(;u<c+h-54;){let m=o.range(1,2.8);s.fillRect(u,l+62,m,12),u+=m+o.range(1.4,3.2)}Me(s,"24H",c+h-26,l+70,{size:11,weight:700,font:xn,fill:"#06101e",align:"right",spacing:1.4}),s.fillStyle="rgba(210,235,255,0.32)",s.fillRect(c+h-40,l+9,12,4),s.restore(),s.save();let p=s.createLinearGradient(0,130,0,148);p.addColorStop(0,"rgba(226,238,222,0.2)"),p.addColorStop(.5,"rgba(255,255,255,0.32)"),p.addColorStop(1,"rgba(226,238,222,0.16)"),s.fillStyle=p,s.beginPath(),s.moveTo(30,131),s.lineTo(230,132),s.lineTo(228,147),s.lineTo(28,146),s.closePath(),s.fill(),s.strokeStyle="rgba(255,255,255,0.22)",s.lineWidth=1,s.beginPath(),s.moveTo(48,133),s.lineTo(52,146),s.moveTo(146,133),s.lineTo(150,146),s.stroke(),s.restore(),s.save();let g=s.createLinearGradient(238,0,466,0);g.addColorStop(0,"rgba(180,235,255,0.5)"),g.addColorStop(.33,"rgba(235,250,255,0.2)"),g.addColorStop(.66,"rgba(180,235,255,0.5)"),g.addColorStop(1,"rgba(235,250,255,0.2)"),s.fillStyle=g,s.fillRect(238,457,228,8),s.fillStyle="rgba(3,10,18,0.55)";for(let m=0;m<12;m++)s.beginPath(),s.moveTo(238+m*20,465),s.lineTo(248+m*20,457),s.lineTo(252+m*20,457),s.lineTo(242+m*20,465),s.closePath(),s.fill();s.restore(),Me(s,"SCAN \xB7 DELIVER \xB7 DISAPPEAR",256,474,{size:13,fill:"rgba(214,245,255,0.56)",spacing:1.8})}else{s.fillStyle="#ff3fc8",s.fillRect(28,28,30,456),s.fillStyle="#2fe7ff",s.fillRect(454,28,30,456),s.fillStyle="rgba(255,255,255,0.28)",s.fillRect(28,28,30,2),s.fillRect(454,28,30,2),s.fillStyle="rgba(0,0,0,0.22)",s.fillRect(55,28,3,456),s.fillRect(481,28,3,456),Me(s,"AWB 0824-08-01 \xB7 NIGHT RUN",108,50,{size:10,fill:"rgba(214,245,255,0.45)",spacing:1.6}),Me(s,"N//01",426,50,{size:10,fill:"rgba(214,245,255,0.35)",align:"right",spacing:1.6}),Me(s,"N//",108,172,{size:148,weight:800,font:xn,fill:"#f5fcff",spacing:4,glow:"#2fe7ff",glowBlur:18}),Me(s,"01",108,318,{size:148,weight:800,font:xn,fill:"#35e9ff",spacing:4,glow:"#ff3fc8",glowBlur:16}),Me(s,"NEON EXPRESS",108,414,{size:30,font:wt,fill:"#e8f9ff",spacing:3}),Me(s,"KEEP THE CITY MOVING",108,456,{size:17,font:wt,fill:"rgba(215,244,255,0.6)",spacing:2}),Eu(s,108,72,300,28,"#ffd35a","#06101d",16),s.save();let a=s.createLinearGradient(108,0,420,0);a.addColorStop(0,"rgba(180,235,255,0.5)"),a.addColorStop(.33,"rgba(235,250,255,0.24)"),a.addColorStop(.66,"rgba(180,235,255,0.5)"),a.addColorStop(1,"rgba(235,250,255,0.24)"),s.fillStyle=a,s.fillRect(108,472,312,8),s.fillStyle="rgba(3,10,18,0.55)";for(let l=0;l<16;l++)s.beginPath(),s.moveTo(108+l*20,480),s.lineTo(118+l*20,472),s.lineTo(122+l*20,472),s.lineTo(112+l*20,480),s.closePath(),s.fill();s.restore(),Me(s,"AWB 0824-08-01 \xB7 24H \xB7 SECTOR 08",108,488,{size:9,fill:"rgba(214,245,255,0.4)",spacing:1.4}),s.save();let c=s.createLinearGradient(392,0,414,0);c.addColorStop(0,"rgba(226,238,222,0.14)"),c.addColorStop(.5,"rgba(255,255,255,0.26)"),c.addColorStop(1,"rgba(226,238,222,0.12)"),s.fillStyle=c,s.beginPath(),s.moveTo(394,148),s.lineTo(412,150),s.lineTo(410,356),s.lineTo(392,354),s.closePath(),s.fill(),s.strokeStyle="rgba(255,255,255,0.18)",s.lineWidth=1,s.beginPath(),s.moveTo(398,152),s.lineTo(399,354),s.moveTo(406,154),s.lineTo(405,354),s.stroke(),s.restore()}s.save();for(let[a,c,l,h]of[[15,15,1,1],[497,15,-1,1],[15,497,1,-1],[497,497,-1,-1]]){let f=s.createLinearGradient(a,c,a+l*44,c+h*44);f.addColorStop(0,"rgba(170,220,255,0.32)"),f.addColorStop(.5,"rgba(80,120,160,0.18)"),f.addColorStop(1,"rgba(20,40,64,0.46)"),s.strokeStyle=f,s.lineWidth=7,s.lineCap="square",s.beginPath(),s.moveTo(a+l*42,c),s.lineTo(a,c),s.lineTo(a,c+h*42),s.stroke(),s.strokeStyle="rgba(210,240,255,0.25)",s.lineWidth=1.4,s.beginPath(),s.moveTo(a+l*38,c+h*3.2),s.lineTo(a+l*3.2,c+h*3.2),s.lineTo(a+l*3.2,c+h*38),s.stroke(),Ut(s,a+l*24,c+h*9,2,"rgba(170,208,240,0.5)"),Ut(s,a+l*9,c+h*24,2,"rgba(170,208,240,0.5)")}s.restore();for(let[a,c]of[[24,24],[488,24],[24,488],[488,488]])s.fillStyle="#0a1422",s.beginPath(),s.arc(a,c,9,0,Math.PI*2),s.fill(),s.fillStyle="rgba(160,220,255,0.35)",s.beginPath(),s.arc(a-2,c-2,3,0,Math.PI*2),s.fill();for(let[a,c]of[[512/2,14],[512/2,498],[14,512/2],[498,512/2]])Ut(s,a,c,2.2,"rgba(170,208,240,0.5)");s.save();for(let a=0;a<26;a++){s.strokeStyle=o.chance(.55)?`rgba(210,235,255,${o.range(.035,.1)})`:`rgba(0,0,0,${o.range(.08,.22)})`,s.lineWidth=o.range(.6,1.5);let c=o.range(18,494),l=o.range(18,494);s.beginPath(),s.moveTo(c,l),s.lineTo(c+o.range(-28,28),l+o.range(-3,3)),s.stroke()}return s.restore(),Zs(s,512,512,o,{streaks:12,drops:14,alpha:.11,color:"#cdeeff",edge:.25}),zo(s,512,512,o,{count:40,alpha:.08}),Gt(n)}function Au(){let t=Ft(384,192),n=t.getContext("2d"),s=Dt(8204);n.fillStyle="#0a1324",n.fillRect(0,0,384,192),n.save();for(let o=0;o<46;o++)n.fillStyle=`rgba(180,220,255,${s.range(.012,.045)})`,n.fillRect(s.range(0,384),s.range(0,192),s.range(14,80),s.range(.6,1.6));for(let o=0;o<9;o++){let r=s.range(18,366),a=s.range(20,192*.7),c=s.range(14,52),l=n.createLinearGradient(0,a,0,a+c);l.addColorStop(0,"rgba(2,5,10,0.28)"),l.addColorStop(1,"rgba(2,5,10,0)"),n.fillStyle=l,n.fillRect(r,a,s.range(1,2.4),c)}n.restore(),n.strokeStyle="rgba(140,205,255,0.2)",n.lineWidth=1.5,ft(n,20,20,344,152,6),n.stroke(),n.fillStyle="rgba(110,200,255,0.05)",n.fillRect(22,78,340,1.2),n.fillRect(22,154,340,1.2),n.strokeStyle="#e8f7ff",n.lineWidth=8,n.strokeRect(9,9,366,174),n.save(),n.strokeStyle="rgba(255,255,255,0.35)",n.lineWidth=1.6,n.beginPath(),n.moveTo(13,179),n.lineTo(13,13),n.lineTo(371,13),n.stroke(),n.strokeStyle="rgba(0,0,0,0.35)",n.beginPath(),n.moveTo(371,13),n.lineTo(371,179),n.lineTo(13,179),n.stroke(),n.restore(),Me(n,"\u65B0\u6E2F \xB7 2088",384/2,36,{size:26,font:Zt,weight:700,fill:"#effbff",align:"center",spacing:4}),Me(n,"NR\xB70824",384/2,116,{size:96,font:xn,weight:800,fill:"#f7fdff",align:"center",spacing:1}),Me(n,"NEO RAIN DELIVERY",384/2,168,{size:18,font:wt,fill:"#6cecff",align:"center",spacing:2.8});for(let[o,r]of[[26,26],[358,26],[26,166],[358,166]])Ut(n,o,r,3.2,"rgba(190,225,255,0.6)");Me(n,"SECTOR 08",40,32,{size:8,fill:"rgba(190,230,255,0.45)",spacing:1.2}),Me(n,"NEO RAIN",344,32,{size:8,fill:"rgba(190,230,255,0.45)",align:"right",spacing:1.2}),Nh(n,384,192,{alpha:.055,bands:2,start:.08,gap:.46,span:.13,lean:.16}),Zs(n,384,192,s,{streaks:8,drops:12,alpha:.12,color:"#d6f2ff",edge:.2}),zo(n,384,192,s,{count:30,alpha:.08}),n.save();for(let o=0;o<12;o++){n.strokeStyle=`rgba(200,230,255,${s.range(.05,.14)})`,n.lineWidth=.8;let r=s.range(20,364),a=s.range(20,172);n.beginPath(),n.moveTo(r,a),n.lineTo(r+s.range(-24,24),a+s.range(-2,2)),n.stroke()}return n.restore(),Gt(t)}function Cu(i=1){let n=Dt(i*733+17),s=Ei[i%Ei.length],o=Ft(256,448),r=o.getContext("2d");r.fillStyle="#040a14",r.fillRect(0,0,256,448),r.save();for(let x=0;x<38;x++)r.fillStyle=`rgba(180,220,255,${n.range(.012,.045)})`,r.fillRect(n.range(0,256),n.range(0,448),n.range(8,42),n.range(.6,1.6));r.restore(),r.strokeStyle="rgba(150,220,255,0.35)",r.lineWidth=6,r.strokeRect(3,3,250,442);let a=r.createLinearGradient(0,0,256,0);a.addColorStop(0,s.c),a.addColorStop(.5,s.a),a.addColorStop(1,s.b),r.fillStyle=a,r.fillRect(14,14,228,58),r.fillStyle="rgba(255,255,255,0.22)",r.fillRect(14,14,228,2.4),r.fillStyle="rgba(3,10,20,0.28)",r.fillRect(14,68,228,4),r.strokeStyle="rgba(4,14,26,0.45)",r.lineWidth=1.6,r.strokeRect(14,14,228,58),r.save(),r.shadowColor=s.a,r.shadowBlur=12,r.fillStyle="rgba(255,255,255,0.5)",r.fillRect(18,22,1.8,42),r.fillRect(236,22,1.8,42),r.restore(),Me(r,"COLD DRINKS",256/2,44,{size:25,weight:700,font:xn,fill:s.ink,align:"center",spacing:2.4}),Me(r,"AQUA\xB788 / CHILLED",256/2,23,{size:7.5,fill:ge("#03101c",.7),align:"center",spacing:1.8}),Ut(r,22,22,1.8,"rgba(255,255,255,0.45)"),Ut(r,234,22,1.8,"rgba(255,255,255,0.45)"),Ut(r,22,64,1.8,"rgba(255,255,255,0.4)"),Ut(r,234,64,1.8,"rgba(255,255,255,0.4)"),r.save();for(let x of[26,180])for(let v=0;v<3;v++)r.fillStyle="rgba(2,6,12,0.58)",r.fillRect(x,75+v*4,50,2),r.fillStyle="rgba(160,210,250,0.16)",r.fillRect(x,77+v*4,50,.8);r.restore();let c=18,l=86,h=220,f=270,d=r.createLinearGradient(0,l,0,l+f);d.addColorStop(0,"#d9f8ff"),d.addColorStop(.5,"#7ccfee"),d.addColorStop(1,"#163a6a"),r.fillStyle=d,r.fillRect(c,l,h,f);for(let x=0;x<4;x++){let v=l+8+x*(f/4),M=f/4-10;r.fillStyle="rgba(3,8,18,0.55)",r.fillRect(c,v+M,h,5);for(let P=c+6;P<c+h-14;P+=n.range(18,26)){let T=n.range(11,17),R=n.range(M*.42,M*.92),w=v+M-R;r.fillStyle=n.pick([s.a,s.b,s.c,"#ffffff","#ffcc54","#ff555f","#57ffc0"]),ft(r,P,w,T,R,3),r.fill(),r.fillStyle="rgba(255,255,255,0.72)",r.fillRect(P+2,w+R*.2,T-4,Math.max(2,R*.12)),r.fillStyle="rgba(4,10,20,0.44)",r.fillRect(P+2,w+R*.58,T-4,R*.16),r.fillStyle="rgba(255,255,255,0.24)",r.fillRect(P+2,w+1.5,T-4,1.2)}r.fillStyle="rgba(170,220,255,0.18)",r.fillRect(c,v+M,h,1);for(let P=c+10;P<c+h-18;P+=n.range(34,58))r.fillStyle="rgba(244,251,255,0.8)",r.fillRect(P,v+M+1.2,10,4),r.fillStyle="rgba(5,11,22,0.7)",r.fillRect(P+1.5,v+M+2.6,5.4,1);for(let P=1;P<4;P++){let T=c+P*(h/4);r.fillStyle="rgba(3,8,18,0.32)",r.fillRect(T,v,1.5,M+5),r.fillStyle="rgba(170,220,255,0.09)",r.fillRect(T+1.5,v,.8,M+5)}}r.save(),r.beginPath(),r.rect(c,l,h,f),r.clip();for(let x=0;x<34;x++){let v=n.range(c+6,c+h-6),M=n.range(l+6,l+f-10),P=n.range(1,2.7),T=r.createRadialGradient(v-P*.3,M-P*.35,0,v,M,P);if(T.addColorStop(0,"rgba(255,255,255,0.55)"),T.addColorStop(.45,"rgba(190,235,255,0.24)"),T.addColorStop(1,"rgba(190,235,255,0)"),r.fillStyle=T,r.beginPath(),r.arc(v,M,P,0,Math.PI*2),r.fill(),n.chance(.24)){let R=r.createLinearGradient(v,M,v,M+P*7);R.addColorStop(0,"rgba(210,245,255,0.22)"),R.addColorStop(1,"rgba(210,245,255,0)"),r.fillStyle=R,r.fillRect(v-.6,M,1.2,P*7)}}r.restore(),r.save(),r.globalAlpha=.26,r.fillStyle="#ffffff",r.beginPath(),r.moveTo(c+10,l),r.lineTo(c+50,l),r.lineTo(c+10,l+f),r.lineTo(c-16,l+f),r.closePath(),r.fill(),r.beginPath(),r.moveTo(c+80,l),r.lineTo(c+94,l),r.lineTo(c+54,l+f),r.lineTo(c+40,l+f),r.closePath(),r.fill(),r.restore(),r.strokeStyle="#091423",r.lineWidth=8,r.strokeRect(c,l,h,f),r.save(),r.globalCompositeOperation="screen",r.fillStyle="rgba(255,255,255,0.16)",r.fillRect(c+h*.72,l+6,2.4,f-12),r.fillStyle="rgba(255,255,255,0.08)",r.fillRect(c+h*.18,l+6,1.2,f-12),r.restore(),r.strokeStyle="rgba(170,220,255,0.22)",r.lineWidth=1.4,r.strokeRect(c+5,l+5,h-10,f-10),r.fillStyle="rgba(210,245,255,0.16)",r.fillRect(c+6,l+f-6,h-12,1);let u=18,p=368,g=220,m=58,y=r.createLinearGradient(0,p,0,p+m);y.addColorStop(0,"#0a1627"),y.addColorStop(.5,"#07111f"),y.addColorStop(1,"#030912"),r.fillStyle=y,r.fillRect(u,p,g,m),r.strokeStyle="rgba(150,220,255,0.18)",r.lineWidth=1.4,r.strokeRect(u+.5,p+.5,g-1,m-1),r.fillStyle=ge(s.a,.5),r.fillRect(u+2,p+2,g-4,1.4),r.fillStyle=s.a,ft(r,30,380,48,30,4),r.fill(),r.fillStyle="rgba(255,255,255,0.2)",ft(r,32,382,44,4,2),r.fill(),r.fillStyle="rgba(3,10,20,0.35)",r.fillRect(34,390,40,1),r.fillRect(34,394,28,1),r.fillStyle="rgba(255,255,255,0.55)";for(let x=0;x<3;x++)r.fillRect(36+x*10,399,6,4);r.strokeStyle="rgba(255,255,255,0.3)",r.lineWidth=1,ft(r,30.5,380.5,47,29,4),r.stroke(),r.fillStyle=s.b,ft(r,88,380,26,30,4),r.fill(),r.fillStyle="rgba(2,6,12,0.8)",r.fillRect(97,384,8,22),r.fillStyle="rgba(255,255,255,0.25)",r.fillRect(98,385,1.5,20),r.fillStyle="#02060d",ft(r,118,376,34,16,3),r.fill(),r.fillStyle="rgba(190,240,255,0.7)",r.fillRect(122,386,26,2),r.fillStyle="rgba(120,255,190,0.8)",r.beginPath(),r.arc(147,380,1.5,0,Math.PI*2),r.fill(),r.strokeStyle="rgba(160,220,255,0.32)",r.lineWidth=1,ft(r,118.5,376.5,33,15,3),r.stroke(),r.fillStyle="#02060d",r.fillRect(158,376,12,16),r.strokeStyle="rgba(160,220,255,0.3)",r.strokeRect(158.5,376.5,11,15),r.fillStyle="rgba(2,5,10,0.9)",r.fillRect(162.5,378.5,3,7),r.fillStyle="rgba(190,230,255,0.35)",r.fillRect(163.5,378.5,1,7);for(let x=0;x<4;x++){let v=121+x*13;r.fillStyle=x===0?s.a:x===3?s.b:"rgba(40,62,90,0.9)",ft(r,v,401,9,10,2),r.fill(),r.fillStyle="rgba(255,255,255,0.25)",r.fillRect(v+1,402,7,1.5),r.strokeStyle="rgba(160,210,255,0.25)",r.lineWidth=.8,ft(r,v+.4,401.4,8.2,9.2,2),r.stroke()}Me(r,"CARD \xB7 COIN \xB7 SELECT",143,420,{size:6.4,fill:"rgba(200,235,255,0.55)",align:"center",spacing:1}),Me(r,"24H",226,397,{size:28,weight:700,font:xn,fill:"#f7fdff",align:"right",spacing:2}),Ut(r,23,373,1.7,"rgba(170,208,240,0.45)"),Ut(r,233,373,1.7,"rgba(170,208,240,0.45)"),Me(r,"\u96E8\u591C\u8865\u7ED9\u7AD9",256/2,434,{size:14,font:Zt,fill:"rgba(218,246,255,0.65)",align:"center",spacing:3}),Su(r,7,7,242,434,7,{light:"rgba(180,225,255,0.28)",dark:"rgba(0,0,0,0.4)",lineWidth:2});for(let[x,v]of[[11,11],[245,11],[11,437],[245,437]])Ut(r,x,v,2.2,"rgba(170,208,240,0.55)");r.save();for(let x=0;x<10;x++){r.strokeStyle=`rgba(190,225,255,${n.range(.05,.14)})`,r.lineWidth=1,r.beginPath();let v=n.range(10,246),M=448-n.range(8,36);r.moveTo(v,M),r.lineTo(v+n.range(4,20),M+n.range(-2,2)),r.stroke()}return r.restore(),Gt(o)}function Pu(){let t=Dt(8824),n=Ft(1024,300),s=n.getContext("2d");s.clearRect(0,0,1024,300),ft(s,10,10,1004,280,20),s.fillStyle="#05142a",s.fill(),Si(s,1024,300,{vertical:[.25,.5,.75],dark:"rgba(0,0,0,0.2)",light:"rgba(255,255,255,0.045)",inset:24}),s.strokeStyle="#3fe4ff",s.lineWidth=8,s.shadowColor="#3fe4ff",s.shadowBlur=18,ft(s,10,10,1004,280,20),s.stroke(),s.shadowBlur=0,s.strokeStyle="rgba(120,231,255,0.35)",s.lineWidth=2,ft(s,26,26,972,248,13),s.stroke(),s.strokeStyle="rgba(190,235,255,0.18)",s.lineWidth=1.4,ft(s,30,30,964,240,11),s.stroke(),s.save(),s.strokeStyle="rgba(120,231,255,0.28)",s.lineWidth=2,s.setLineDash([7,11]),s.beginPath(),s.moveTo(72,210),s.lineTo(790,210),s.stroke(),s.setLineDash([]);for(let[o,r]of[[150,"N1"],[312,"N2"],[474,"N3"],[636,"N4"],[772,"08"]])s.fillStyle="#05142a",s.beginPath(),s.arc(o,210,6.5,0,Math.PI*2),s.fill(),s.strokeStyle="rgba(120,231,255,0.75)",s.lineWidth=2,s.beginPath(),s.arc(o,210,6.5,0,Math.PI*2),s.stroke(),s.fillStyle="rgba(191,238,255,0.55)",s.beginPath(),s.arc(o,210,2.2,0,Math.PI*2),s.fill(),Me(s,r,o,193,{size:10,fill:"rgba(191,238,255,0.55)",align:"center",spacing:1.4});s.restore(),Me(s,"ROUTE 08 \xB7 NEW HARBOR / CENTRAL",1024*.5,46,{size:12,fill:"rgba(191,238,255,0.5)",align:"center",spacing:2}),Me(s,"GRID 19-24",954,46,{size:11,fill:"rgba(191,238,255,0.38)",align:"right",spacing:1.6}),Me(s,"\u65B0\u6E2F",72,106,{size:82,font:Zt,weight:700,fill:"#f4fcff",spacing:6}),Me(s,"NEW HARBOR",300,82,{size:44,font:xn,weight:700,fill:"#77edff",spacing:4}),Me(s,"SECTOR 08  \u2191  CENTRAL",302,132,{size:28,font:wt,fill:"#e6f8ff",spacing:2.4}),s.strokeStyle="#f2fcff",s.fillStyle="#f2fcff",s.lineWidth=18,s.lineCap="round",s.lineJoin="round",s.beginPath(),s.moveTo(840,138),s.lineTo(940,138),s.stroke(),s.beginPath(),s.moveTo(900,88),s.lineTo(948,138),s.lineTo(900,188),s.closePath(),s.fill(),s.beginPath(),s.moveTo(856,138),s.lineTo(818,92),s.moveTo(856,138),s.lineTo(818,184),s.stroke(),s.fillStyle="#ffcf5a",s.fillRect(64,226,896,4),s.fillStyle="rgba(255,255,255,0.22)",s.fillRect(64,226,896,1),s.fillStyle="rgba(0,0,0,0.35)",s.fillRect(64,230,896,1.2),Me(s,"RAIN CITY EXPRESSWAY  /  KEEP CLEAR  /  24H",70,258,{size:20,fill:"#bfeeff",spacing:3}),Me(s,"\u96E8\u591C\u8DEF\u6ED1 \xB7 \u6162\u884C",954,258,{size:20,font:Zt,fill:"#ffd77c",align:"right",spacing:4});for(let[o,r]of[[34,34],[990,34],[34,266],[990,266],[1024*.5,34],[34,300*.5],[990,300*.5]])Ut(s,o,r,3,"rgba(170,215,250,0.65)");return Nh(s,1024,300,{alpha:.05,bands:2,start:.07,gap:.45,span:.1,lean:.06}),Zs(s,1024,300,t,{streaks:14,drops:18,alpha:.14,color:"#bfe8ff",edge:.2}),zo(s,1024,300,t,{count:64,alpha:.08}),Gt(n)}function Br(i="HOLO-WHALE // 00",e="PROJECTION STABLE"){let s=Ft(512,176),o=s.getContext("2d");o.clearRect(0,0,512,176),o.strokeStyle="rgba(90,235,255,0.55)",o.lineWidth=2,o.beginPath(),o.moveTo(10,20),o.lineTo(170,20),o.lineTo(186,36),o.lineTo(186,140),o.lineTo(170,156),o.lineTo(10,156),o.stroke(),o.strokeStyle="rgba(90,235,255,0.26)",o.lineWidth=1.2,o.beginPath(),o.moveTo(17,28),o.lineTo(162,28),o.lineTo(178,44),o.lineTo(178,132),o.lineTo(162,148),o.lineTo(17,148),o.stroke(),o.save(),o.strokeStyle="rgba(90,235,255,0.28)",o.lineWidth=1.4,o.setLineDash([7,10]),o.beginPath(),o.moveTo(198,20),o.lineTo(498,20),o.moveTo(198,156),o.lineTo(498,156),o.stroke(),o.setLineDash([]),o.strokeStyle="rgba(90,235,255,0.55)",o.lineWidth=2,o.beginPath(),o.moveTo(484,20),o.lineTo(500,20),o.lineTo(500,36),o.stroke(),o.beginPath(),o.moveTo(484,156),o.lineTo(500,156),o.lineTo(500,140),o.stroke(),o.restore(),o.save();for(let a=28;a<150;a+=6)o.globalAlpha=.055,o.fillStyle="#59ebff",o.fillRect(200,a,298,1);o.globalAlpha=1;let r=o.createLinearGradient(0,48,0,72);r.addColorStop(0,"rgba(90,235,255,0)"),r.addColorStop(.5,"rgba(90,235,255,0.1)"),r.addColorStop(1,"rgba(90,235,255,0)"),o.fillStyle=r,o.fillRect(200,48,298,24),o.restore(),Me(o,"SYS.08",202,34,{size:9,fill:"rgba(180,245,255,0.5)",spacing:1.4}),Me(o,"LINK 98.2%",498,38,{size:10,fill:"rgba(180,245,255,0.62)",align:"right",spacing:1.4}),Me(o,"SYNC 0.04",498,54,{size:9,fill:"rgba(90,235,255,0.55)",align:"right",spacing:1.4}),Me(o,"SIG 88.4",220,104,{size:10,fill:"rgba(180,245,255,0.6)",spacing:1.4}),Me(o,"CH 08",463,104,{size:10,fill:"rgba(90,235,255,0.55)",align:"right",spacing:1.4}),o.save(),o.strokeStyle="rgba(90,235,255,0.4)",o.lineWidth=1.4,o.beginPath(),o.arc(474,80,10,0,Math.PI*2),o.stroke(),o.beginPath(),o.moveTo(474,63),o.lineTo(474,97),o.moveTo(457,80),o.lineTo(491,80),o.stroke(),o.fillStyle="rgba(180,245,255,0.7)",o.fillRect(472.5,78.5,3,3),o.restore(),Me(o,i,28,66,{size:24,fill:"#bff8ff",spacing:2,glow:"#42e8ff",glowBlur:10}),Me(o,e,28,108,{size:15,fill:"rgba(180,245,255,0.8)",spacing:1.8}),Me(o,"\u96E8\u591C 08",28,138,{size:15,font:Zt,fill:"#59eaff",spacing:3}),o.fillStyle="rgba(90,235,255,0.8)";for(let a=0;a<14;a++)o.fillRect(220+a*18,120,9,8+a%4*4);o.fillStyle="rgba(90,235,255,0.35)";for(let a=0;a<14;a++)o.fillRect(220+a*18,144,9,1.2);o.fillStyle="rgba(90,235,255,0.16)",o.fillRect(220,112,243,1),o.fillStyle="rgba(90,235,255,0.3)";for(let a=44;a<=140;a+=16)o.fillRect(20,a,4,1.2);return Gt(s)}var Ih,xn,Zt,wt,Dh,Ei,bu,Nx,Mu,uu,pu,mu,kr=bt(()=>{Ct();Ui();Ih=8;xn='"Bahnschrift SemiCondensed", "Bahnschrift", "Arial Narrow", "Segoe UI", sans-serif',Zt='"Microsoft YaHei", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif',wt='"Cascadia Code", "Consolas", "SFMono-Regular", monospace',Dh='"Georgia", "Times New Roman", serif',Ei=[{a:"#2fe7ff",b:"#ff3fc8",c:"#6c5cff",d:"#ffe36a",ink:"#041023"},{a:"#ff3fc8",b:"#ffb24a",c:"#7650ff",d:"#72f4ff",ink:"#16061a"},{a:"#7a6cff",b:"#2fe7ff",c:"#ff43c8",d:"#f9fbff",ink:"#060b22"},{a:"#ffb24a",b:"#ff3d62",c:"#6d58ff",d:"#62e9ff",ink:"#180a08"},{a:"#4fffc2",b:"#2e8dff",c:"#8f65ff",d:"#ff62cc",ink:"#031216"},{a:"#ff6a36",b:"#ff3fc8",c:"#6d4dff",d:"#8ff2ff",ink:"#19070b"},{a:"#ffde5c",b:"#ff4d9f",c:"#664cff",d:"#70f0ff",ink:"#150f04"},{a:"#35f0ff",b:"#ff6bce",c:"#5060ff",d:"#fff4c2",ink:"#031124"}],bu=["\u9713\u8679","\u96E8\u591C","\u672A\u6765","\u591C\u57CE","\u6D6E\u5149","\u4E0D\u591C","\u65B0\u6E2F","\u5E7B\u5883","\u96F6\u53F7\u533A","\u7535\u5B50\u68A6","\u96E8\u90FD","\u65E0\u7720"],Nx=[["CYBER","NIGHTS"],["NEON","DISTRICT"],["AFTER","DARK"],["SYNTH","WAVE"],["NEW","TOKYO"],["ENDLESS","RAIN"],["DREAM","STATE"],["SIGNAL","LOST"]],Mu=["\u96E8","\u591C","\u9713","\u68A6","\u7535","\u57CE","\u5149","\u672A","\u6765","\u96F6","\u5E7B","\u6E2F"],uu=["\u9713\u8679\u4FBF\u5229\u5E97","\u6DF1\u591C\u62C9\u9762","\u672A\u6765\u7535\u5B50","\u591C\u884C\u5531\u7247","24H \u836F\u5C40","\u96F6\u53F7\u9152\u5427","\u96E8\u90FD\u4E66\u5E97","\u5E7B\u5149\u5F71\u50CF","\u65B0\u6E2F\u8336\u5BA4","\u6781\u5149\u7F51\u5496"],pu=["NEON MART","MIDNIGHT RAMEN","FUTURE TECH","NIGHT RECORDS","24H PHARMACY","ZERO BAR","RAIN BOOKS","HALO CINEMA","HARBOR TEA","AURORA NET"];mu=[{bg:"#050a14",frame:"#0b1426",off:"#091322",lit:["#a9e8ff","#7cd8ff","#e9f8ff","#3389b8","#637fd0"],p:.3},{bg:"#060912",frame:"#111629",off:"#0b101e",lit:["#ffe2a8","#ffc478","#fff6df","#ff9b52","#7dbaff"],p:.28},{bg:"#070813",frame:"#16112a",off:"#0d0c1b",lit:["#ff86dc","#ffb1ee","#cf9cff","#8d70ff","#72e5ff"],p:.27},{bg:"#050b15",frame:"#0d1b2d",off:"#081322",lit:["#60f0ff","#a9f8ff","#3ac9ff","#d6fbff","#ff86df"],p:.34},{bg:"#060813",frame:"#10182a",off:"#0c1120",lit:["#f9fbff","#b5d9ff","#ffd28a","#ff6acb","#50e4ff","#9a7bff"],p:.4},{bg:"#04080f",frame:"#0a1220",off:"#070e19",lit:["#6bdfff","#2c7cff","#c5f2ff","#ff6fd0"],p:.18},{bg:"#050912",frame:"#101a2c",off:"#0a1422",lit:["#cdf3ff","#76d5ff","#f4fcff","#3f9ad6"],p:.46},{bg:"#070812",frame:"#150f27",off:"#0c0a18",lit:["#ff74d9","#ff4fc5","#e1a8ff","#9c7bff","#ffd2f3"],p:.33}]});function wn(i,e=2.2){let t=`${i}:${e}`;return Oh.has(t)||Oh.set(t,Pt(i,e)),Oh.get(t)}function Gh(i,e){let t=`${i}:${e}`;return Hh.has(t)||Hh.set(t,wu(i,e)),Hh.get(t)}function Gx(){if(!Nl.length){for(let i=0;i<Uu;i++){let e=Tu(i),t=new Nt({map:e,emissiveMap:e,emissive:new Ue(16777215),emissiveIntensity:.86,color:new Ue(8096168),roughness:.52,metalness:.35,fog:!0});Nl.push(t)}Ou=Et(395796,{roughness:.58,metalness:.48}),Ti=Et(659744,{roughness:.45,metalness:.55}),Bh=Et(725794,{roughness:.62,metalness:.28}),at=Et(857121,{roughness:.34,metalness:.82}),Ee=Et(1713463,{roughness:.3,metalness:.88}),Es=Et(264209,{roughness:.6,metalness:.45}),Ul=Pt(16722495,4.5),Hu=Et(1976893,{roughness:.32,metalness:.86}),Bo=Et(1054501,{roughness:.36,metalness:.4,map:_u()}),Bo.map.anisotropy=8,Vt=Et(1055533,{roughness:.38,metalness:.66}),bn=Et(462104,{roughness:.42,metalness:.72}),Kt=Et(264207,{roughness:.82,metalness:.22}),zu=new Nt({color:11131135,roughness:.16,metalness:.08,transparent:!0,opacity:.24,depthWrite:!1,side:_t,fog:!0}),kh=Et(663608,{roughness:.12,metalness:.6,emissive:666698,emissiveIntensity:.45}),Bu=Et(6968096,{roughness:.74,metalness:.16}),ku=Et(726824,{roughness:.32,metalness:.65})}}function Ot(i,e,t=0,n=0,s=0){let o=new X(i,e);return o.position.set(t,n,s),o}function Mt(i,e,t,n,s=0,o=0,r=0){return Ot(new be(i,e,t),n,s,o,r)}function _i(){let i=new Map,e=(s,o,r)=>{let a=s;if(a.index){let l=a.toNonIndexed();a.dispose(),a=l}r&&a.applyMatrix4(r);let c=i.get(o);c||(c=[],i.set(o,c)),c.push(a)},t=(s,o,r,a,c,l)=>new nt().compose(new _(s,o,r),new _n().setFromEuler(new Gn(a,c,l)),new _(1,1,1)),n=(s,o,r=0,a=0,c=0,l=0,h=0,f=0)=>{e(s,o,t(r,a,c,l,h,f))};return{add:n,addTransformed(s,o,r){e(s,o,r)},box(s,o,r,a,c=0,l=0,h=0,f=0,d=0,u=0){n(new be(o,r,a),s,c,l,h,f,d,u)},rounded(s,o,r,a,c,l=0,h=0,f=0,d=0,u=0,p=0,g=1){n(new Ne(o,r,a,g,c),s,l,h,f,d,u,p)},cylinder(s,o,r,a,c,l=0,h=0,f=0,d=0,u=0,p=0){n(new Xe(o,r,a,c),s,l,h,f,d,u,p)},beam(s,o,r,a,c=a){let l=r[0]-o[0],h=r[1]-o[1],f=r[2]-o[2],d=Math.hypot(l,h,f);if(d<.001)return;let u=new _n().setFromUnitVectors(new _(1,0,0),new _(l/d,h/d,f/d)),p=new nt().compose(new _((o[0]+r[0])/2,(o[1]+r[1])/2,(o[2]+r[2])/2),u,new _(1,1,1));e(new be(d,c,a),s,p)},flush(s,o){for(let[r,a]of i){let c;if(a.length===1)c=a[0];else{c=vn(a,!1);for(let h of a)h.dispose()}if(!c)continue;let l=new X(c,r);l.name=o,s.add(l)}i.clear()}}}function Iu(i,e,t){let n=i.attributes.uv;for(let s=0;s<n.count;s++)n.setXY(s,n.getX(s)*e,n.getY(s)*t);n.needsUpdate=!0}function Vx(i,e,t,n,s=2.55,o=3.25,r=0){let a=Math.max(2,Math.round(e/s)),c=Math.max(2,Math.round(n/s)),l=Math.max(2,Math.round(t/o)),h=i.attributes.uv,f=[[c/16,l/16],[c/16,l/16],[1,1],[1,1],[a/16,l/16],[a/16,l/16]];for(let d=0;d<6;d++){let[u,p]=f[d];for(let g=0;g<4;g++){let m=d*4+g,y=h.getX(m)*u+r,x=h.getY(m)*p+(d===4||d===5?r*.37:0);h.setXY(m,y,x)}}h.needsUpdate=!0}function nn(i,e){let{kind:t="target",seed:n=1,height:s=10,width:o,x:r=0,y:a=10,z:c=0,rotY:l=0,intensity:h=1.85,additive:f,backing:d=!0,frame:u=!1,flicker:p=.16,scan:g=.2,frameColor:m,opacity:y=1,renderOrder:x=0}=e,v=Gh(t,n),M=Ei[(n+3)%Ei.length],P=o??s*v.aspect,T=f??v.additive,R=Xs(v.texture,{intensity:h,additive:T,opacity:y,flicker:p,scan:g,seed:n*3.77+1.13,renderOrder:x}),w=new tt;w.name=e.name??`sign-${t}-${n}`,w.position.set(r,a,c),w.rotation.y=l,i.add(w);let I=_i();if(!T&&d){let E=Ot(new Ne(P+.36,s+.36,.2,1,.055),Es,0,0,-.11);if(E.name="sign-backing",w.add(E),u){let H=Mt(P+.2,.12,.34,Es,0,-s/2-.15,-.02);w.add(H)}}let b=Ot(new rt(P,s),R,0,0,.035);if(b.name="sign-face",b.renderOrder=x,w.add(b),u&&!T){let E=m??M.a,H=wn(E,1.6),U=.11;w.add(Mt(P+.44,U,.12,H,0,s/2+.16,.03)),w.add(Mt(P+.44,U,.12,H,0,-s/2-.16,.03)),w.add(Mt(U,s+.44,.12,H,-P/2-.16,0,.03)),w.add(Mt(U,s+.44,.12,H,P/2+.16,0,.03))}if(T)for(let E of[-1,1])I.box(Ee,.05,.14,.05,E*P*.28,s/2+.07,-.02),I.box(Ee,.05,.14,.05,E*P*.28,-s/2-.07,-.02),I.box(Ee,.08,.03,.05,E*(P/2+.02),s/2-.02,-.02),I.box(Ee,.08,.03,.05,E*(P/2+.02),-s/2+.02,-.02);else{let H=d?-.015:-.035;I.box(bn,P+.34,.13,.16,0,s/2+.085,H),I.box(bn,P+.34,.13,.16,0,-s/2-.085,H),I.box(bn,.13,s+.34,.16,-P/2-.085,0,H),I.box(bn,.13,s+.34,.16,P/2+.085,0,H);for(let U of[-1,1])for(let z of[-1,1])I.cylinder(Ee,.045,.045,.055,6,U*(P/2+.085),z*(s/2+.085),H+.08,Math.PI/2,0,0);if(d){I.rounded(bn,P*.52,Math.max(.4,s*.42),.05,.02,0,0,-.235);for(let U of[-1,1])for(let z of[-1,1])I.cylinder(Ee,.028,.028,.03,6,U*P*.22,z*s*.17,-.262,Math.PI/2,0,0);I.box(at,P*.62,.11,.28,0,s*.28,-.35),I.box(at,P*.62,.11,.28,0,-s*.28,-.35),I.box(at,.12,s*.52,.18,0,0,-.3),I.box(Kt,.24,.34,.12,P*.34,-s*.34,-.26),I.box(bn,.04,Math.max(.4,s*.24),.04,P*.34,-s*.2,-.225)}}return I.flush(w,T?"sign-hanger":"sign-housing"),w}function Wx(i,e,t=!0){let{w:n,d:s,h:o,roof:r="block"}=e,a=o+.34;if(r==="flat")return;let c=r==="spire"?n*.28:n*.38,l=r==="spire"?s*.28:s*.38,h=r==="spire"?2.6:3.2,f=Ot(new Ne(c,h,l,1,.09),Ou,0,a+h/2,0);i.add(f);let d=a+h;if(i.add(Ot(new Ne(c+.32,.16,l+.32,1,.045),Ti,0,d+.08,0)),e.roofNeon!==!1){let p=wn(e.neon||pe.cyan,1.5);i.add(Mt(c+.18,.1,.12,p,0,d-.2,l/2+.065))}let u=d+.16;if(r==="antenna"||r==="spire"){let p=e.mastHeight??(r==="spire"?12+e.seed%7*1.7:7+e.seed%5*1.6);i.add(Ot(new Xe(.28,.34,.36,8),Ee,0,u+.18,0)),i.add(Ot(new Xe(.15,.22,.5,8),at,0,u+.6,0));let g=Mt(.18,p,.18,at,0,u+p/2,0);if(i.add(g),r==="spire"){let y=Ot(new Qn(.55,4.2,4,1),at,0,u+2.1,0);y.rotation.y=Math.PI/4,i.add(y)}u+=p,i.add(Ot(new Xe(.12,.2,.3,8),Ee,0,u-.1,0));let m=Ot(new ht(.17,8,8),Ul,0,u+.1,0);if(i.add(m),t&&e.glowBeacon){let y=Qt(16724807,3.2,.7);y.position.set(0,u+.1,0),i.add(y)}}}function Xx(i,e,t={}){let{w:n,d:s,h:o}=e,r=t.main??e.neon??pe.cyan,a=t.accent??e.accent??pe.pink,c=Ol(e),l=wn(r,2),h=wn(a,1.8);i.add(Mt(.2,o*.82,.13,l,-n*.42,o*.5,s/2+.08)),i.add(Mt(.2,o*.55,.13,h,n*.42,o*.36,s/2+.08)),i.add(Mt(.13,o*.88,.2,l,c*(n/2+.07),o*.5,s*.38)),i.add(Mt(n*.6,.13,.16,h,0,o-.65,s/2+.09))}function Ol(i){return i.side??(i.x<0?1:-1)}function Yx(i){return i.style==="far"?0:i.style==="back"?1:2}function Du(i,{face:e,side:t,w:n,d:s,u:o,y:r,scale:a=1}){let c=1*a,l=.72*a,h=.4*a,f=.02;if(e==="side"){let d=t*(n/2+h/2+f),u=t*(n/2+h+f);i.rounded(Ee,h,l,c,.06*a,d,r,o),i.cylinder(Kt,.21*a,.21*a,.05,12,u,r+.06*a,o,0,0,Math.PI/2),i.cylinder(Ee,.07*a,.07*a,.07,8,u,r+.06*a,o,0,0,Math.PI/2);for(let p=0;p<4;p++)i.box(Kt,.04,.028*a,c*.78,u,r-.17*a+p*.1*a,o);i.box(at,h+.14,.05,c*.86,t*(n/2+h/2+.05),r-l/2-.06,o),i.box(at,.07,.3,.07,t*(n/2+h*.78),r-l/2-.16,o-c*.32),i.box(at,.07,.3,.07,t*(n/2+h*.78),r-l/2-.16,o+c*.32)}else{let d=s/2+h/2+f,u=s/2+h+f;i.rounded(Ee,c,l,h,.06*a,o,r,d),i.cylinder(Kt,.21*a,.21*a,.05,12,o,r+.06*a,u,Math.PI/2,0,0),i.cylinder(Ee,.07*a,.07*a,.07,8,o,r+.06*a,u,Math.PI/2,0,0);for(let p=0;p<4;p++)i.box(Kt,c*.78,.028*a,.04,o,r-.17*a+p*.1*a,u);i.box(at,c*.86,.05,h+.14,o,r-l/2-.06,s/2+h/2+.05),i.box(at,.07,.3,.07,o-c*.32,r-l/2-.16,s/2+h*.78),i.box(at,.07,.3,.07,o+c*.32,r-l/2-.16,s/2+h*.78)}}function Lu(i,{face:e,side:t,w:n,d:s,u:o,y:r,scale:a=1}){let c=.95*a,l=1*a,h=.07*a;if(e==="side"){i.box(bn,h,l,c,t*(n/2+h/2+.01),r,o);let f=t*(n/2+h+.02);for(let d=0;d<5;d++)i.box(Kt,.05*a,.09*a,c*.86,f,r-l*.32+d*l*.16,o)}else{i.box(bn,c,l,h,o,r,s/2+h/2+.01);let f=s/2+h+.02;for(let d=0;d<5;d++)i.box(Kt,c*.86,.09*a,.05*a,o,r-l*.32+d*l*.16,f)}}function zh(i,{face:e,side:t,w:n,d:s,u:o,yBottom:r,yTop:a}){let c=a-r;if(c<1.4)return;let l=.06;if(e==="side"){let h=t*(n/2+.06);i.cylinder(at,l,l,c,6,h,(r+a)/2,o);for(let f=r+1;f<a-.5;f+=4.2)i.box(Ee,.16,.06,.17,t*(n/2+.035),f,o);i.box(at,.22,.16,.22,t*(n/2+.1),r+.06,o)}else{let h=s/2+.06;i.cylinder(at,l,l,c,6,o,(r+a)/2,h);for(let f=r+1;f<a-.5;f+=4.2)i.box(Ee,.17,.06,.16,o,f,s/2+.035);i.box(at,.22,.16,.22,o,r+.06,s/2+.1)}}function qx(i,e,t,n){if(t<=0)return;let{w:s,d:o,h:r,seed:a=1}=e,c=e.cap===!1?r:r+.34,l=e.towerTier===!0,h=n.sign(),f=n.sign(),d=s/2-1.9,u=o/2-1.9,p={x:h*(l?d:s*.32),z:f*(l?u:o*.3)},g={x:-h*(l?d:s*.26),z:-f*(l?u:o*.25)},m={x:-h*(l?d:s*.3),z:f*(l?u:o*.28)},y=Math.min(1.7,Math.max(.95,s*.09)),x=Math.min(1.35,Math.max(.85,o*.085));i.rounded(Ee,y,.8,x,.07,p.x,c+.4,p.z),i.cylinder(Kt,Math.min(y,x)*.28,Math.min(y,x)*.28,.06,12,p.x,c+.83,p.z),i.cylinder(Ee,Math.min(y,x)*.11,Math.min(y,x)*.11,.08,8,p.x,c+.84,p.z);for(let v=0;v<2;v++)i.box(Kt,y*.72,.06,.04,p.x,c+.2+v*.14,p.z+f*(x/2+.026));if(i.rounded(Vt,y*.72,.62,x*.8,.055,g.x,c+.31,g.z),i.cylinder(at,.07,.09,1,6,m.x,c+.5,m.z),i.cylinder(Ee,.13,.13,.07,8,m.x,c+1.04,m.z),t>=2){i.cylinder(at,.055,.075,.8,6,m.x+.36,c+.4,m.z-.3),i.cylinder(Ee,.105,.105,.06,8,m.x+.36,c+.83,m.z-.3);let v=g.x+h*.45,M=g.z-f*.42,P=2+a%3*.35;if(i.box(Ee,.07,P,.07,v,c+P/2,M),i.box(Ee,.62,.045,.045,v,c+P*.82,M),i.box(Ee,.045,.045,.44,v,c+P*.7,M),r>50){let T=h*(s/2-.85),R=-f*(o/2-.85);i.cylinder(Ee,.055,.075,.8,6,T,c+.4,R),i.add(new ht(.14,8,8),Ul,T,c+.86,R)}}}function Zx(i,e){let t=Yx(e),{w:n,d:s,h:o,seed:r=1,bay:a=2.55,floor:c=3.25,plinth:l=!0}=e,h=Ol(e),f=e.hasShops===!0,d=Dt((r+5)*7919+17),u=_i(),p=e.cap===!1?o:o+.34,g=Math.max(2,Math.round(o/c)),m=o/g;if(l&&t>0?(u.rounded(Ti,n+.72,.2,s+.72,.055,0,.1,0),u.rounded(Ti,n+.64,.14,s+.64,.045,0,.72,0)):t>0&&(e.towerTier||e.style!=="far")&&u.rounded(Vt,n+.36,.24,s+.36,.06,0,.12,0),t>0){let R=l?.74:.28,w=o-.35,I=w-R;if(I>1)for(let b of[-1,1])for(let E of[-1,1])u.rounded(Vt,.34,I,.34,.055,b*(n/2-.04),(R+w)/2,E*(s/2-.04))}if(t===0){let R=o-.55;u.box(Vt,n+.24,.14,.14,0,R,s/2+.07),u.box(Vt,n+.24,.14,.14,0,R,-s/2-.07),u.box(Vt,.14,.14,s+.24,n/2+.07,R,0),u.box(Vt,.14,.14,s+.24,-n/2-.07,R,0)}else{let R=t===2?2:4;for(let w=R;w<g;w+=R){let I=m*w;I>o-1.2||(u.box(Vt,n+.12,.11,.12,0,I,s/2+.055),u.box(Vt,n+.12,.11,.12,0,I,-s/2-.055),u.box(Vt,.12,.11,s+.12,n/2+.055,I,0),u.box(Vt,.12,.11,s+.12,-n/2-.055,I,0))}u.rounded(Vt,n+.68,.2,s+.68,.05,0,o-.12,0)}let y=f?6.05:1.2,v=o-1.05-y;if(t>=1&&v>1.2){let R=t===2?1:2,w=Math.max(2,Math.round(s/a)),I=Math.max(2,Math.round(n/a));for(let b=R;b<w;b+=R){let E=-s/2+b*s/w;u.box(Vt,.1,v,.09,h*(n/2+.045),y+v/2,E)}for(let b=R;b<I;b+=R){let E=-n/2+b*n/I;u.box(Vt,.09,v,.1,E,y+v/2,s/2+.045)}}if(t>=1&&!e.towerTier&&o>10){let w=.92+d.range(-.05,.08),I=d.sign()*s*.3,b=d.sign()*n*.3;Du(u,{face:"side",side:h,w:n,d:s,u:I,y:6.45,scale:w}),Du(u,{face:"front",side:h,w:n,d:s,u:b,y:6.45,scale:w}),Lu(u,{face:"side",side:h,w:n,d:s,u:-I*.9,y:6.45,scale:.92}),t===2&&Lu(u,{face:"front",side:h,w:n,d:s,u:-b*.9,y:6.45,scale:.92});let E=l?.78:.3,H=o-.65;zh(u,{face:"side",side:h,w:n,d:s,u:I>0?s/2-.9:-(s/2-.9),yBottom:E,yTop:H}),t===2&&(zh(u,{face:"side",side:h,w:n,d:s,u:I>0?-(s/2-.9):s/2-.9,yBottom:E,yTop:H}),zh(u,{face:"front",side:h,w:n,d:s,u:b>0?-(n/2-.9):n/2-.9,yBottom:E,yTop:H}))}let M=t===0?.3:.55,P=t===0?.16:.2,T=p+M/2;if(u.box(Vt,n+.44,M,P,0,T,s/2+.02),u.box(Vt,n+.44,M,P,0,T,-s/2-.02),u.box(Vt,P,M,s+.44,n/2+.02,T,0),u.box(Vt,P,M,s+.44,-n/2-.02,T,0),t>=1){let R=p+M+.03;u.box(Ee,n+.52,.06,.28,0,R,s/2+.02),u.box(Ee,n+.52,.06,.28,0,R,-s/2-.02),u.box(Ee,.28,.06,s+.52,n/2+.02,R,0),u.box(Ee,.28,.06,s+.52,-n/2-.02,R,0)}if(t>=2)for(let R of[-1,1])for(let w of[-1,1])u.rounded(Ee,.34,.72,.34,.04,R*(n/2+.02),p+.36,w*(s/2+.02));qx(u,e,t,d),u.flush(i,"building-detail")}function Kx(i,e){let{w:t,d:n,h:s}=e;if(s<14)return;let o=Ol(e),r=6.2,a=s-.9;if(a-r<3)return;let c=[];i.traverse(M=>{if(!M.isGroup)return;let P=M.children.find(R=>R.name==="sign-face");if(!P||!P.geometry?.parameters)return;let T=P.geometry.parameters;c.push({x:M.position.x,y:M.position.y,z:M.position.z,rotY:M.rotation.y,halfW:(T.width??0)/2,halfH:(T.height??0)/2})});let l=.62,h=(M,P)=>c.some(T=>{if(Math.abs(T.rotY)>.5!==M||T.y+T.halfH<r||T.y-T.halfH>a)return!1;let w=M?T.z:T.x,I=T.halfW;return P+l>w-I-.15&&P-l<w+I+.15}),f=n/2-.62,d=t/2-.62,u=null,p=0;for(let M of[!0,!1]){let P=M?[f,-f]:[d,-d];for(let T of P)if(!h(M,T)){u=M?"side":"front",p=T;break}if(u)break}if(!u)return;let g=_i(),m=Dt((e.seed+31)*277+5),y=o*(t/2+.09),x=n/2+.09,v=.27;if(u==="side"){let M=y;g.box(Ee,.06,a-r,.06,M,(r+a)/2,p-v),g.box(Ee,.06,a-r,.06,M,(r+a)/2,p+v);for(let T=r+.32;T<a-.1;T+=.58)g.box(Ee,.045,.045,v*2+.06,M,T,p);for(let T=r+2.4;T<a-1.2;T+=5.8)g.box(at,.28,.06,.08,o*(t/2+.05),T,p-v-.02),g.box(at,.28,.06,.08,o*(t/2+.05),T,p+v+.02);let P=[r+.02,a-2.2];for(let T of P)T<r||T>a-.4||(g.rounded(Ee,1,.1,1.3,.035,o*(t/2+.5),T,p),g.box(Ee,.05,.85,.05,o*(t/2+.95),T+.47,p-.58),g.box(Ee,.05,.85,.05,o*(t/2+.95),T+.47,p+.58),g.box(Ee,.05,.85,.05,o*(t/2+.06),T+.47,p-.58),g.box(Ee,.05,.85,.05,o*(t/2+.06),T+.47,p+.58),g.box(Ee,.05,.05,1.2,o*(t/2+.95),T+.9,p),g.box(Ee,.95,.05,.05,o*(t/2+.5),T+.9,p-.58),g.box(Ee,.95,.05,.05,o*(t/2+.5),T+.9,p+.58))}else{let M=x;g.box(Ee,.06,a-r,.06,p-v,(r+a)/2,M),g.box(Ee,.06,a-r,.06,p+v,(r+a)/2,M);for(let T=r+.32;T<a-.1;T+=.58)g.box(Ee,v*2+.06,.045,.045,p,T,M);for(let T=r+2.4;T<a-1.2;T+=5.8)g.box(at,.08,.06,.28,p-v-.02,T,n/2+.05),g.box(at,.08,.06,.28,p+v+.02,T,n/2+.05);let P=[r+.02,a-2.2];for(let T of P)T<r||T>a-.4||(g.rounded(Ee,1.3,.1,1,.035,p,T,n/2+.5),g.box(Ee,.05,.85,.05,p-.58,T+.47,n/2+.95),g.box(Ee,.05,.85,.05,p+.58,T+.47,n/2+.95),g.box(Ee,.05,.85,.05,p-.58,T+.47,n/2+.06),g.box(Ee,.05,.85,.05,p+.58,T+.47,n/2+.06),g.box(Ee,1.2,.05,.05,p,T+.9,n/2+.95),g.box(Ee,.05,.05,.95,p-.58,T+.9,n/2+.5),g.box(Ee,.05,.05,.95,p+.58,T+.9,n/2+.5))}g.flush(i,"building-access")}function Vh(i,e){let{x:t,z:n,w:s,d:o,h:r,baseY:a=0,facade:c=0,bay:l=2.55,floor:h=3.25,uvOffset:f=0,neon:d=pe.cyan,accent:u=pe.pink,plinth:p=!0,cap:g=!0}=e,m=new tt;m.position.set(t,a,n),i.add(m),Fh.push({minX:t-s/2-1.1,maxX:t+s/2+1.1,minZ:n-o/2-1.1,maxZ:n+o/2+1.1,top:a+r+8.5});let y=new be(s,r,o);Vx(y,s,r,o,l,h,f%1);let x=Nl[Math.abs(c)%Uu],v=Ot(y,x,0,r/2,0);if(v.name="building-body",m.add(v),g){let M=Mt(s+.42,.34,o+.42,Ti,0,r+.17,0);M.name="roof-cap",m.add(M)}if(p){let M=Mt(s+.5,.72,o+.5,Ti,0,.36,0);M.name="plinth",m.add(M)}return e.roof!=="flat"&&Wx(m,{...e,neon:d,w:s,d:o,h:r}),e.trim!==!1&&a===0&&Xx(m,{...e,neon:d,accent:u},e.trimColors),Zx(m,{...e,neon:d,accent:u}),m}function Jx(i,e,t){let n=e.x<0,s=n?e.w/2+.11:-e.w/2-.11,o=n?Math.PI/2:-Math.PI/2,r=n?1:-1,a=Math.min(5.2,(e.d-1.5)/4),c=a*2,h=(c+.55)/2,f=_i(),d=40/1024,u=1-40/1024,p=1-448/512,g=1-104/512,m=.61,y=.61+116/1024,x=.61+116*.78/1024,v=1-138/512,M=1-(104+344*.54+12)/512;for(let P=0;P<2;P++){let R=(P===0?-1:1)*h,w=t+P*3,I=Ru(w),b=Ei[w%Ei.length],E=new St({map:I.texture,color:new Ue(.95,.95,.95),toneMapped:!1,side:_t,fog:!0}),H=Ot(new rt(c,a),E,s,.18+a/2,R);H.name=`shopfront-${w}`,H.rotation.y=o,i.add(H);let U=.18+a+.16,z=Mt(.98,.13,c+.1,at,s+r*.42,U,R);z.name="shop-awning",i.add(z);let C=wn(P===0?b.a:b.b,1.8),N=Mt(.08,.06,c*.9,C,s+r*.92,U-.1,R);N.name="shop-awning-light",i.add(N);let O=ye=>R+(n?-1:1)*(ye-.5)*c,B=ye=>.18+ye*a,q=s+r*.045;f.rounded(Es,.14,a+.22,c+.16,.04,s-r*.08,.18+a/2,R),f.box(bn,.1,a+.06,.07,q,.18+a/2,O(-.01)),f.box(bn,.1,a+.06,.07,q,.18+a/2,O(1.01)),f.box(Vt,.13,.1,c+.18,s+r*.05,.18+a+.04,R);let F=(g-p)*a,oe=(u-d)*c;for(let ye of[d,u])f.box(bn,.1,F,.065,s+r*.055,B((p+g)/2),O(ye));f.box(bn,.1,.075,oe,s+r*.055,B(g),R),f.box(Vt,.16,.1,oe+.26,s+r*.065,B(p),R),f.box(Ti,.08,.1,c+.1,s+r*.035,.23,R),f.rounded(Vt,.5,.08,c+.24,.03,s+r*.27,.16,R);let k=O(m),ae=O(y),W=B(p),j=B(v),me=(k+ae)/2,Q=Math.abs(ae-k);for(let ye of[k,ae])f.box(bn,.11,j-W,.075,s+r*.055,(W+j)/2,ye);f.box(bn,.11,.08,Q,s+r*.055,j,me),f.box(Vt,.12,.06,Q+.12,s+r*.07,W,me);let Ae=B(M),re=O(x);f.rounded(Ee,.075,.34,.05,.02,s+r*.075,Ae,re),f.box(Ee,.06,.04,.05,s+r*.045,Ae-.12,re),f.box(Ee,.06,.04,.05,s+r*.045,Ae+.12,re),f.box(at,.14,.22,c*.92,s+r*.83,U-.11,R),f.box(Ee,.05,.05,c+.12,s+r*.42,U+.07,R);for(let ye of[-.38,-.19,0,.19,.38])f.box(at,.9,.05,.06,s+r*.42,U-.095,R+ye*c);for(let ye of[-.42,.42]){let Se=R+ye*c;f.beam(at,[s+r*.03,U-.78,Se],[s+r*.85,U-.08,Se],.055,.055),f.box(Ee,.12,.2,.15,s+r*.04,U-.8,Se)}if(P===0){let ye=Ot(new rt(5.2,c*2.15),new St({map:bs(),color:new Ue(b.a),transparent:!0,opacity:.22,blending:Tn,depthWrite:!1,toneMapped:!1,side:_t}),s+r*2.6,.186,0);ye.rotation.x=-Math.PI/2,ye.name="shop-light-pool",ye.layers.set(1),ye.userData.noBounds=!0,i.add(ye)}}f.box(Vt,.22,a+.28,.34,s-r*.015,.16+a/2,0),f.box(Ee,.06,a+.2,.08,s+r*.1,.16+a/2,0),f.flush(i,"shop-detail")}function ze(i,e,t,n,s,o,r,a={}){return{kind:i,seed:e,height:t,x:n,y:s,z:o,rotY:r,...a}}function Qx(i,e){let t=e.seed,n=e.x<0?e.w/2+.14:-e.w/2-.14,s=e.x<0?Math.PI/2:-Math.PI/2,o=e.d/2+.14,r=a=>nn(i,a);switch(Jx(i,e,t*10+1),e.id){case"L0":{r(ze("target",t+21,9,n,27.2,2.4,s,{frame:!0,frameColor:pe.cyan})),r(ze("vertical",t+22,13,n,14.2,-5.7,s)),r(ze("glyphTile",t+23,5.2,n,35.1,4.4,s)),r(ze("wide",t+24,3.6,-8,33.2,o+.25,0,{intensity:1.65})),r(ze("glyph",t+25,7.4,n,31.5,-6.25,s,{intensity:2,additive:!0}));break}case"L1":{r(ze("diamond",t+20,10.5,n,33.5,.5,s,{frame:!0,frameColor:pe.pink})),r(ze("wide",t+22,4.6,n,24.2,-2.2,s)),r(ze("glyphVertical",t+24,12,n,14.2,7,s,{additive:!0,intensity:2})),r(ze("wide",t+26,4,2,38.5,o+.1,0));break}case"L2":{r(ze("target",t+20,14,n,47.5,2,s,{frame:!0,frameColor:pe.cyan})),r(ze("vertical",t+22,20,n,25.5,-.8,s)),r(ze("glyphTile",t+24,7.8,n,60.5,3.4,s)),r(ze("wide",t+26,5.2,1,53.5,o+.12,0,{intensity:1.8})),r(ze("glyph",t+27,9,7.5,33.5,o+.4,0,{additive:!0}));break}case"L3":{r(ze("diamond",t+20,12.5,n,33.5,.5,s,{frame:!0,frameColor:pe.cyan})),r(ze("wide",t+22,4.7,n,22.4,-2,s)),r(ze("glyphTile",t+24,6,n,44,2.4,s)),r(ze("wide",t+26,4.2,-5,40.5,o+.1,0));break}case"L4":{r(ze("verticalNeon",t+20,22,n,54,0,s,{additive:!0,intensity:2.1})),r(ze("target",t+22,12,n,29,0,s,{frame:!0})),r(ze("wide",t+24,5.4,1,70,o+.12,0)),r(ze("glyphTile",t+26,7,8,50,o+.16,0));break}case"L5":{r(ze("target",t+20,10.5,n,39,-7,s)),r(ze("vertical",t+22,16,n,21,0,s)),r(ze("glyphVertical",t+24,13,n,44,6.3,s,{additive:!0})),r(ze("wide",t+26,4.2,-2,51.5,o+.1,0));break}case"L6":{r(ze("diamond",t+20,10.5,n,51,0,s)),r(ze("verticalNeon",t+22,17,n,31,0,s,{additive:!0})),r(ze("wide",t+24,5,0,63,o+.12,0));break}case"R0":{r(ze("vertical",t+21,17,n,26.8,.4,s,{frame:!0,frameColor:pe.pink})),r(ze("glyphTile",t+23,5.5,n,38.4,-2.6,s)),r(ze("wide",t+25,4.2,n,15.1,1.2,s,{intensity:1.75})),r(ze("target",t+27,8.8,-1.5,30.5,o+.12,0));break}case"R1":{r(ze("target",t+20,13,n,35.5,.5,s,{frame:!0,frameColor:pe.cyan})),r(ze("vertical",t+22,16,n,15.6,-.5,s)),r(ze("glyphTile",t+24,6.2,n,45.2,1.2,s)),r(ze("stripes",t+26,8.5,2.5,36.5,o+.12,0));break}case"R2":{r(ze("verticalNeon",t+20,25,n,46,-.5,s,{additive:!0,intensity:2.15})),r(ze("target",t+22,13,n,21,.5,s,{frame:!0,frameColor:pe.pink})),r(ze("glyphTile",t+24,8.5,n,65.8,.8,s)),r(ze("glyph",t+26,10,5.5,63.2,o+.3,0,{additive:!0})),r(ze("vertical",t+28,19,8.5,48,o+.15,0));break}case"R3":{r(ze("wide",t+20,5.8,n,39.5,0,s,{frame:!0,frameColor:pe.cyan})),r(ze("vertical",t+22,17,n,19,-6.6,s)),r(ze("target",t+24,9.5,n,49.2,.4,s)),r(ze("glyphVertical",t+26,13,n,21,6.5,s,{additive:!0})),r(ze("wide",t+28,4.6,0,51,o+.12,0));break}case"R4":{r(ze("vertical",t+20,25,n,53,0,s,{frame:!0,frameColor:pe.violet})),r(ze("target",t+22,13,n,28,.5,s)),r(ze("glyphTile",t+24,8,n,73,2,s)),r(ze("wide",t+26,5.4,0,59,o+.12,0)),r(ze("glyph",t+28,12,0,34,o+.35,0,{additive:!0}));break}case"R5":{r(ze("verticalNeon",t+20,22,n,42,0,s,{additive:!0,intensity:2.05})),r(ze("stripes",t+22,11,n,22.5,0,s)),r(ze("target",t+24,10.5,n,59,0,s)),r(ze("wide",t+26,4.4,0,55,o+.12,0));break}case"R6":{r(ze("wide",t+20,5.5,n,48,0,s,{frame:!0,frameColor:pe.pink})),r(ze("target",t+22,13,n,28,0,s)),r(ze("verticalNeon",t+24,19,n,62,0,s,{additive:!0})),r(ze("glyph",t+26,11,0,66,o+.3,0,{additive:!0}));break}default:break}}function $x(i,e){let t=Vh(i,{...e,hasShops:!0,uvOffset:e.seed%7*.11});return Qx(t,e),Kx(t,e),t}function Nu(i,{face:e,side:t,w:n,d:s,center:o,width:r,height:a,canopyY:c,neonMat:l}){let d=e==="front"?3:2;if(e==="front"){let u=s/2;i.rounded(Es,r+.5,a+.35,.14,.04,o,.74+a/2,u+.05);for(let p=0;p<=d;p++){let g=o-r/2+r*p/d;i.box(Ee,.14,a,.18,g,.74+a/2,u+.14)}for(let p=0;p<d;p++){let g=o-r/2+r*(p+.5)/d;i.box(kh,r/d-.3,a-.35,.08,g,.74+(a-.35)/2+.06,u+.12),i.box(Ee,.055,.55,.06,g+r/d*.28,.74+1.75,u+.17)}i.box(Ee,r+.5,.2,.26,o,.74+a,u+.14),i.rounded(Vt,r+1.1,.18,.95,.05,o,c,u+.95/2-.02),i.box(l,r+.5,.055,.09,o,c-.11,u+.95-.08);for(let p of[-1,1])i.beam(Ee,[o+p*(r/2+.35),c+.95,u+.02],[o+p*(r/2+.35),c+.1,u+.95*.82],.045,.045),i.box(l,.08,a*.6,.08,o+p*(r/2+.5),.74+a*.52,u+.08);i.rounded(Ti,r+1.2,.58,.85,.04,o,.45,u+.4)}else{let u=t*n/2;i.rounded(Es,.14,a+.35,r+.5,.04,u+t*.05,.74+a/2,o);for(let p=0;p<=d;p++){let g=o-r/2+r*p/d;i.box(Ee,.18,a,.14,u+t*.14,.74+a/2,g)}for(let p=0;p<d;p++){let g=o-r/2+r*(p+.5)/d;i.box(kh,.08,a-.35,r/d-.3,u+t*.12,.74+(a-.35)/2+.06,g),i.box(Ee,.06,.55,.055,u+t*.17,.74+1.75,g+r/d*.28)}i.box(Ee,.26,.2,r+.5,u+t*.14,.74+a,o),i.rounded(Vt,.95,.18,r+1.1,.05,u+t*(.95/2-.02),c,o),i.box(l,.09,.055,r+.5,u+t*(.95-.08),c-.11,o);for(let p of[-1,1])i.beam(Ee,[u+t*.02,c+.95,o+p*(r/2+.35)],[u+t*.95*.82,c+.1,o+p*(r/2+.35)],.045,.045),i.box(l,.08,a*.6,.08,u+t*.08,.74+a*.52,o+p*(r/2+.5));i.rounded(Ti,.85,.58,r+1.2,.04,u+t*.4,.45,o)}}function eb(i){let e=_i();Nu(e,{face:"front",side:1,w:34,d:26,center:0,width:9.2,height:5.15,canopyY:6.15,neonMat:wn(pe.cyan,2.2)}),Nu(e,{face:"side",side:-1,w:34,d:26,center:0,width:6.2,height:4.45,canopyY:5.55,neonMat:wn(pe.violet,2)}),e.flush(i,"tower-lobby")}function tb(i){let t=_i();t.rounded(Ee,5.6,.12,6,.045,0,22.34+.06,0);for(let s of[-1,1])for(let o of[-1,1])t.box(Ee,.06,.9,.06,s*2.7,22.34+.57,o*2.9);t.box(Ee,5.46,.05,.05,0,22.34+1,2.9),t.box(Ee,5.46,.05,.05,0,22.34+1,-2.9),t.box(Ee,.05,.05,5.86,2.7,22.34+1,0),t.box(Ee,.05,.05,5.86,-2.7,22.34+1,0);let n=wn(pe.amber,2);for(let s of[-1,1]){let o=s*3.6,r=s*4.6;t.box(Ee,.075,3,.075,o,22.34+1.5,r),t.box(Ee,.75,.045,.045,o,22.34+2.5,r),t.box(Ee,.045,.045,.55,o,22.34+2.2,r),t.box(at,.16,.12,.16,o,22.34+.08,r);let a=s*5.5,c=-s*6;t.cylinder(Ee,.05,.07,.7,6,a,22.34+.35,c),t.add(new ht(.13,8,8),Ul,a,22.34+.78,c)}t.box(n,4.6,.05,.06,0,22.34+.02,2.94),t.flush(i,"tower-crown")}function nb(i){let n=[{key:"base",x:18,z:-139,w:34,d:26,h:52,baseY:0,facade:5,neon:pe.cyan,accent:pe.pink,roof:"flat",seed:101,plinth:!0,trim:!1,towerTier:!0},{key:"mid",x:18,z:-140,w:24,d:20,h:34,baseY:52.34,facade:0,neon:pe.cyan,accent:pe.pink,roof:"flat",seed:102,plinth:!1,trim:!1,towerTier:!0},{key:"top",x:18,z:-141,w:13,d:14,h:22,baseY:86.68,facade:2,neon:pe.cyan,accent:pe.pink,roof:"antenna",seed:103,plinth:!1,trim:!1,mastHeight:13,roofNeon:!1,glowBeacon:!0,towerTier:!0}],s={};for(let u of n)s[u.key]=Vh(i,u);let o=s.base,r=s.mid,a=s.top;nn(o,ze("diamond",301,13.2,-9.2,14.2,13.16,0,{frame:!0,frameColor:pe.cyan})),nn(o,ze("glyphTile",302,8.5,-9,45.4,13.16,0)),nn(o,ze("vertical",303,17.5,-8.9,30.5,13.2,0)),nn(o,ze("target",304,15.2,8.9,40.8,13.16,0,{frame:!0,frameColor:pe.pink})),nn(o,ze("data",305,11.4,8.9,25.8,13.16,0)),nn(o,ze("wide",306,5.6,8.8,14.2,13.22,0)),nn(o,ze("verticalNeon",311,22,-17.14,35,-1.5,Math.PI/2,{additive:!0,intensity:2.2})),nn(o,ze("target",312,12,-17.14,14.5,5.4,Math.PI/2,{frame:!0})),nn(o,ze("glyphTile",314,7,-17.14,17.8,-7.6,Math.PI/2)),nn(o,ze("wide",313,4.6,-17.14,49,-5.2,Math.PI/2)),nn(r,ze("vertical",321,19,-5.4,19,10.26,0,{frame:!0,frameColor:pe.cyan})),nn(r,ze("target",322,10,6.6,25.5,10.22,0)),nn(r,ze("data",323,8.5,6.6,12.6,10.22,0)),nn(r,ze("glyphVertical",324,17,-12.14,18,1.6,Math.PI/2,{additive:!0,intensity:2.1})),nn(r,ze("verticalNeon",325,17,12.14,18.5,1.6,-Math.PI/2,{additive:!0})),nn(a,ze("verticalNeon",331,15.5,0,12,7.25,0,{additive:!0,intensity:2.3})),nn(a,ze("glyphVertical",332,14.5,-6.64,11.8,0,Math.PI/2,{additive:!0,intensity:2.05})),nn(a,ze("vertical",333,15,6.64,12,0,-Math.PI/2));let c=wn(pe.cyan,2.5),l=wn(pe.pink,2.2),h=wn(pe.violet,2);for(let[u,p]of[[-16.85,13.12],[16.85,13.12],[-17.14,11.4],[-17.14,-11.4]])o.add(Mt(.26,46,.2,c,u,28,p));o.add(Mt(32,.22,.18,c,0,50.8,13.14)),o.add(Mt(.18,46,.24,c,-17.12,28,0)),o.add(Mt(.16,24,.22,l,16.95,32,12.5)),o.add(Mt(.14,36,.2,l,.1,28,13.15));for(let[u,p]of[[-11.85,10.28],[11.85,10.28],[-12.14,8.2],[-12.14,-8.2]])r.add(Mt(.22,31,.18,c,u,18,p));r.add(Mt(22.5,.2,.16,l,0,32.6,10.28)),r.add(Mt(.16,30,.2,h,-12.12,18,0));for(let[u,p]of[[-6.25,7.28],[6.25,7.28],[-6.64,5.8],[-6.64,-5.8]])a.add(Mt(.18,21,.16,c,u,12,p));a.add(Mt(11.8,.18,.15,l,0,21.2,7.28)),eb(o),tb(a);let f=Qt(2872575,52,.08);f.position.set(18,102,-141),i.add(f);let d=Qt(16728008,42,.065);return d.position.set(32,32,-126),i.add(d),{groups:s,x:18,z:-139}}function ib(i,e,t,n,s="back"){let{w:o,d:r,h:a}=e,c=["target","diamond","vertical","wide","stripes","data","glyphTile","glyph"],l=Ol(e),h=s==="far"?t.chance(.45)?1:0:t.chance(.65)?2:t.chance(.5)?1:0,f=(d,u)=>{let p=t.pick(c),g=Gh(p,n+900),m=g.additive,y,x,v,M,P,T;if(d==="front"){let R=o*.58;if(y=Math.min(a*.26,R/g.aspect,14),y<4.5)return;x=t.range(4.5,Math.max(4.6,y)),v=t.range(-o*.25,o*.25),M=t.range(Math.max(x/2+8,a*.52),Math.max(x/2+9,a-x/2-3.5)),P=r/2+.16,T=0}else{let R=r*.58;if(y=Math.min(a*.27,R/g.aspect,15),y<4.5)return;x=t.range(4.5,Math.max(4.6,y)),v=l*(o/2+.16),M=t.range(Math.max(x/2+8,a*.5),Math.max(x/2+9,a-x/2-3.5)),P=t.range(-r*.22,r*.22),T=l*Math.PI/2}nn(i,{kind:p==="glyph"&&!g.additive?"diamond":p,seed:n+900+u*17,height:x,x:v,y:M,z:P,rotY:T,additive:m,intensity:s==="far"?1.8:1.7,frame:s!=="far"&&u===0&&t.chance(.35),backing:s!=="far",flicker:.15})};h>=1&&f("front",0),h>=2&&f("side",1)}function sb(i){let e=Dt(20881223),t=[],n=[[-83,-18,34,28,96],[-104,-10,28,28,128],[-81,-54,32,28,84],[-107,-48,30,28,112],[-83,-91,34,30,102],[-103,-128,30,28,122],[-79,-137,30,26,86],[-92,-170,36,30,118],[-103,-210,34,30,132],[-70,-228,30,28,94],[-128,-84,32,30,140]],s=[[86,-18,34,30,102],[106,-38,32,28,122],[85,-56,32,28,90],[110,-88,32,30,132],[84,-106,32,28,104],[111,-140,34,30,126],[84,-155,34,30,112],[86,-196,32,28,124],[112,-214,38,32,140],[66,-226,30,28,90],[129,-24,30,28,136]],o=400;for(let[c,l,h,f,d]of[...n,...s])t.push({x:c,z:l,w:h,d:f,h:d,seed:o++,facade:e.int(0,7),roof:e.pick(["antenna","spire","block","block"]),neon:e.pick([pe.cyan,pe.pink,pe.violet,pe.blue]),accent:e.pick([pe.pink,pe.cyan,pe.amber]),trim:e.chance(.72),style:"back"});let r=[{z:-238,count:15,x0:-152,x1:152,hMin:46,hMax:112,style:"far"},{z:-274,count:15,x0:-170,x1:170,hMin:52,hMax:118,style:"far"},{z:-314,count:13,x0:-185,x1:185,hMin:58,hMax:132,style:"far"},{z:-358,count:11,x0:-200,x1:200,hMin:60,hMax:140,style:"far"}];for(let c of r)for(let l=0;l<c.count;l++){let h=c.count===1?.5:l/(c.count-1),f=c.x0+(c.x1-c.x0)*h+e.range(-8,8),d=e.range(20,34),u=e.range(20,30),p=1-.4*Math.exp(-Math.pow(f/88,2)),g=e.range(c.hMin,c.hMax)*p*(.94+.16*Math.cos(f*.02));t.push({x:f,z:c.z+e.range(-16,16),w:d,d:u,h:g,seed:o++,facade:e.int(0,7),roof:e.chance(.62)?e.pick(["antenna","spire"]):"block",neon:e.pick([pe.cyan,pe.pink,pe.violet,pe.amber,pe.blue]),accent:e.pick([pe.pink,pe.cyan,pe.amber]),trim:e.chance(.3),style:"far",mastHeight:e.range(8,18)})}let a=[];for(let c of t){let l=Vh(i,{...c,baseY:0,plinth:c.style!=="far",trim:c.trim&&c.style!=="far",cap:!0}),h=c.seed*13+5;if(c.style==="far"){if(e.chance(.35)){let f=["target","diamond","vertical","wide","glyphTile","glyphVertical"],d=e.pick(f),u=Gh(d,h),p=Math.min(c.h*.24,c.w*.55/u.aspect,15);if(p>5){let g=d==="vertical"||d==="glyphVertical"?1.1:1,m=e.range(Math.max(p/2+12,c.h*.6),Math.max(p/2+13,c.h-p/2-3));nn(l,{kind:d,seed:h,height:p*g,x:e.range(-c.w*.2,c.w*.2),y:m,z:c.d/2+.18,rotY:0,backing:!1,additive:u.additive,intensity:1.9,frame:!1})}}}else ib(l,c,e,h,"back");a.push(l)}return a}function ab(i,e){let t={name:"WetRoadShader",uniforms:{color:{value:new Ue(396056)},tDiffuse:{value:null},textureMatrix:{value:new nt},uTime:{value:0},uFogColor:{value:e.color.clone()},uFogDensity:{value:e.density},uAsphalt:{value:new Ue(330260)},uReflectivity:{value:1.02}},vertexShader:rb,fragmentShader:ob},n=new rt(300,560),s=new No(n,{clipBias:.0028,textureWidth:768,textureHeight:384,color:527640,shader:t,multisample:0});s.rotation.x=-Math.PI/2,s.position.set(0,0,-110),s.name="WetRoad",s.renderOrder=1,s.camera.layers.set(0),i.add(s);let o=s.onBeforeRender,r=0;return s.onBeforeRender=function(a,c,l){(r++&1)!==1&&o.call(this,a,c,l)},yn((a,c)=>{s.material.uniforms.uTime.value=c}),s}function lb(i){let e=[],t=[],n=(a,c,l,h,f=e)=>{let d=new rt(a,c);d.rotateX(-Math.PI/2),d.translate(l,.014,h),f.push(d)};for(let a of[-8.75,8.75,0])for(let c=31;c>-145;c-=12)n(a===0?.14:.13,a===0?4.6:3.2,a,c);for(let a of[-16.9,16.9])n(.14,190,a,-52);for(let a=-15;a<=15;a+=2.1)n(1.05,5.4,a,6.15);for(let a=-15;a<=15;a+=2.1)n(1.05,4.8,a,22,t);n(16.3,.32,-8.45,9.35),n(16.3,.32,8.45,2.95),n(16.3,.32,-8.45,25,t),n(16.3,.32,8.45,19,t);let s=(a,c,l)=>{let h=vn(a,!1),f=new St({color:new Ue(...l),transparent:!0,opacity:c,depthWrite:!1,toneMapped:!1,fog:!0}),d=new X(h,f);d.renderOrder=2,i.add(d)};s(e,.16,[.44,.54,.7]),s(t,.085,[.36,.44,.58]);let o=Et(1120808,{roughness:.3,metalness:.8}),r=_i();for(let[a,c,l]of[[6.2,14.6,.48],[-4.2,-22,.52],[10.8,-48,.5],[-9.4,-78,.5]]){let h=Ot(new Xe(l,l,.025,24),o,a,.016,c);h.rotation.y=0,i.add(h),r.add(new gt(l+.055,.028,6,24),Ee,a,.03,c,Math.PI/2,0,0);for(let[f,d]of[[-1,-1],[1,-1],[-1,1],[1,1]])r.cylinder(Ee,.022,.022,.03,6,a+f*(l+.12),.031,c+d*(l+.12))}r.flush(i,"manhole-detail")}function cb(i){let t=new rt(17.7,242);Iu(t,17.7/4.2,242/4.2);let n=Ot(t,Bo,-26.45,.16,-82);n.rotation.x=-Math.PI/2,n.name="pavement-left",i.add(n);let s=new rt(17.7,242);Iu(s,17.7/4.2,242/4.2);let o=Ot(s,Bo,26.45,.16,-82);o.rotation.x=-Math.PI/2,o.name="pavement-right",i.add(o);let r=new Ne(.34,.27,242,1,.035),a=Ot(r,Bh,-17.62,.12,-82);a.name="kerb-left",i.add(a);let c=Ot(r,Bh,17.62,.12,-82);c.name="kerb-right",i.add(c);let l=_i();for(let f of[-17.62,17.62])for(let d=30;d>-200;d-=3.2)l.box(Kt,.36,.012,.05,f,.259,d);for(let f of[-1,1]){let d=f*18;for(let u=28;u>-160;u-=18){l.box(at,.32,.03,.78,d,.175,u);for(let p=0;p<5;p++)l.box(Kt,.26,.012,.065,d,.194,u-.28+p*.14)}}for(let f of[-1,1]){let d=f*18.55;for(let[u,p]of[[6.15,5.4],[22,4.8]]){l.box(Es,.72,.012,p,d,.166,u);let g=Math.floor(p/.55);for(let m=0;m<g;m++){let y=u-p/2+p/(g+1)*(m+1);l.box(Bu,.5,.022,.09,d,.18,y)}}}let h=Et(132363,{roughness:.9});for(let[f,d]of[[20.8,-7.6],[9.6,-19.5],[18.5,-44]]){i.add(Mt(1.5,.05,1.1,at,f,.19,d));for(let u=0;u<4;u++)i.add(Mt(1.2,.012,.09,h,f,.218,d-.35+u*.23));l.rounded(Ee,1.64,.06,1.24,.04,f,.18,d);for(let[u,p]of[[-1,-1],[1,-1],[-1,1],[1,1]])l.cylinder(Ee,.04,.04,.035,6,f+u*.68,.222,d+p*.5)}l.flush(i,"pavement-detail")}function hb(i){let e=[],s=(c,l,h,f,d,u)=>{let p=new be(c,l,h);p.translate(f,d,u),e.push(p)},o=[{x:-17.82,a:29,b:24.4},{x:-17.82,a:19.6,b:8.9},{x:-17.82,a:3.4,b:-35},{x:-17.82,a:-42,b:-112},{x:17.82,a:29,b:24.4},{x:17.82,a:19.6,b:8.9},{x:17.82,a:3.4,b:-36},{x:17.82,a:-43,b:-116}];for(let c of o){let l=Math.max(c.a,c.b),h=Math.min(c.a,c.b),f=Math.abs(l-h),d=(l+h)/2;s(.065,.085,f,c.x,.18+1.02,d),s(.045,.055,f,c.x,.18+1.02*.56,d);let u=Math.max(1,Math.round(f/2.65));for(let p=0;p<=u;p++){let g=l-f*p/u;s(.09,1.02+.1,.09,c.x,.18+(1.02+.1)/2,g),s(.14,.07,.14,c.x,.18+1.02+.07,g),s(.18,.05,.18,c.x,.18+.025,g)}}let r=vn(e,!1),a=new X(r,Hu);i.add(a)}function fb(i,e,t,n,s=14282239,o=!0){let r=new tt;r.position.set(e,.16,t);let a=8.2,c=Ot(new Xe(.1,.15,a,8),at,0,a/2,0);r.add(c);let l=Ot(new Xe(.24,.34,.5,8),at,0,.25,0);r.add(l);let h=2.8,f=Mt(h,.12,.16,at,n*h*.48,a-.22,0);f.rotation.z=n*-.12,r.add(f);let d=n*h*.98,u=Mt(1.6,.12,.42,at,d,a-.52,0);r.add(u);let p=wn(s,4);r.add(Mt(1.35,.05,.3,p,d,a-.6,0));let g=Mt(.22,.08,.22,wn(pe.cyan,2.2),0,a+.02,0);r.add(g);let m=_i();m.rounded(Ee,.78,.08,.78,.04,0,.04,0),m.cylinder(Ee,.39,.39,.07,12,0,.085,0),m.cylinder(Ee,.27,.27,.08,10,0,.53,0);for(let[x,v]of[[-1,-1],[1,-1],[-1,1],[1,1]])m.cylinder(Ee,.045,.045,.07,6,x*.28,.105,v*.28);for(let[x,v]of[[1.35,.19],[3.15,.175],[5,.16],[6.85,.145]])m.cylinder(Ee,v,v+.012,.14,10,0,x,0),m.cylinder(Vt,v-.035,v-.035,.03,10,0,x+.09,0);m.cylinder(Ee,.17,.17,.18,10,0,a-.36,0),m.rounded(Ee,.26,.42,.2,.03,0,1.25,.2),m.box(Kt,.17,.035,.02,0,1.38,.3),m.box(Kt,.17,.035,.02,0,1.28,.3),m.box(Kt,.17,.035,.02,0,1.18,.3),m.box(Kt,.045,.78,.045,0,.72,.18),m.beam(Ee,[0,6.95,0],[n*1.55,7.86,0],.07,.07),m.beam(Ee,[n*.15,7.72,0],[n*.75,7.9,0],.05,.05),m.box(Ee,.08,.18,.48,d-n*.8,a-.52,0),m.box(Ee,.08,.18,.48,d+n*.8,a-.52,0);for(let x=0;x<6;x++)m.box(Kt,1.42,.07,.028,d,a-.455,-.15+x*.06);m.rounded(zu,1.5,.1,.38,.035,d,a-.6,0),m.flush(r,"lamp-details");let y=Qt(s,7.5,.55);if(y.position.set(d,a-.55,0),r.add(y),o){let x=Ot(new rt(10,10),new St({map:bs(),color:new Ue(s),transparent:!0,opacity:.16,blending:Tn,depthWrite:!1,toneMapped:!1}),d,.02,0);x.rotation.x=-Math.PI/2,x.name="lamp-light-pool",x.layers.set(1),x.userData.noBounds=!0,r.add(x)}return i.add(r),r}function Ll(i,e,t,n,s,o){let r=new tt;r.position.set(e,.16,t),r.rotation.y=n;let a=Ot(new Ne(1.22,2.12,.86,1,.07),ku,0,1.06,0);a.name="vending-body",r.add(a),r.add(Ot(new Ne(1.3,.1,.94,1,.035),at,0,2.14,0));let c=Cu(s),l=new St({map:c,color:new Ue(.92,.92,.92),toneMapped:!1});r.add(Ot(new rt(1.08,1.92),l,0,1.06,.435)),r.add(Mt(1.12,.055,.05,wn(o,3),0,2.12,.46)),r.add(Mt(.05,1.8,.05,wn(o,2.2),-.58,1.06,.44));let h=_i();h.rounded(at,1.3,.16,.94,.035,0,.08,0),h.rounded(Ti,1.24,.06,.88,.02,0,.02,0);for(let u of[-1,1])for(let p of[-1,1])h.box(Ee,.07,2,.07,u*.6,1.1,p*.415),h.box(Ee,.16,.07,.16,u*.55,2.08,p*.37);for(let u of[-1,1])h.box(bn,.06,1.94,.055,u*.56,1.06,.447);h.box(bn,1.16,.065,.06,0,2.05,.447),h.box(bn,1.16,.065,.06,0,.075,.447),h.rounded(at,1.2,.14,.1,.03,0,2.12,.42);for(let u of[-1,1]){h.box(bn,.035,.66,.4,u*.622,.86,-.1);for(let p=0;p<5;p++)h.box(Kt,.05,.065,.31,u*.645,.63+p*.115,-.1)}h.rounded(Ee,.32,.19,.045,.02,-.26,.3,.47),h.box(Kt,.14,.028,.02,-.31,.34,.497),h.box(Kt,.06,.055,.02,-.17,.32,.497),h.box(wn(o,2.2),.035,.028,.02,-.1,.36,.497),h.rounded(Es,.58,.1,.17,.02,.18,.055,.48),h.box(Ee,.62,.035,.055,.18,.115,.56),h.box(Ee,.05,.1,.06,-.13,.07,.5),h.box(Ee,.05,.1,.06,.49,.07,.5),h.rounded(Ee,.34,.48,.16,.025,.32,1.5,-.45),h.box(Kt,.04,1.72,.04,.32,.78,-.44),h.box(Kt,.05,.08,.05,.32,.15,-.44),h.flush(r,"vending-details");let f=Qt(o,3.6,.35);f.position.set(0,1.2,.7),r.add(f);let d=Ot(new rt(3.6,3),new St({map:bs(),color:new Ue(o),transparent:!0,opacity:.2,blending:Tn,depthWrite:!1,toneMapped:!1}),0,.03,1.6);return d.rotation.x=-Math.PI/2,d.name="vending-light-pool",d.layers.set(1),d.userData.noBounds=!0,r.add(d),i.add(r),r}function db(i){Ll(i,-19.35,2.1,.04,3,pe.cyan),Ll(i,-20.85,2.25,.03,6,pe.amber),Ll(i,19.25,-5,-.02,2,pe.cyan),Ll(i,20.6,-5.12,.02,5,pe.pink)}function ub(i){let e=Et(461845,{roughness:.6,metalness:.35}),t=[[[-24,23,3],[-9,13.5,2],[6,14.8,1],[30,27,-2]],[[-33,18,-38],[-17,10.5,-39],[4,11.2,-40],[27,17,-42]],[[-33,23,-74],[-12,12,-72],[10,12.6,-70],[27,21,-68]],[[16,8.8,-52],[10,7,-45],[-8,8.2,-40],[-24,16,-48]]];for(let n of t){let s=new An(n.map(r=>new _(...r))),o=new Vn(s,36,.045,5,!1);i.add(new X(o,e))}}function pb(i){let e=Pu(),t=new St({map:e,toneMapped:!1,transparent:!0,side:_t,fog:!0,color:new Ue(.92,.92,.92)}),n=Ot(new rt(8.4,2.46),t,-12.8,8.2,-20.5);n.rotation.y=.04,n.name="street-sign-face",i.add(n);let s=-18.4,o=-20.65;i.add(Ot(new Xe(.12,.16,9.56,8),at,s,4.94,o));let r=_i();r.rounded(Ti,.96,.16,.96,.045,s,.24,o),r.rounded(Ee,.64,.1,.64,.03,s,.37,o),r.cylinder(Ee,.19,.22,.15,10,s,.5,o);for(let[h,f]of[[-1,-1],[1,-1],[-1,1],[1,1]])r.cylinder(Ee,.042,.042,.075,6,s+h*.24,.405,o+f*.24);for(let h of[2.2,4.4,6.6,8.7])r.cylinder(Ee,.19,.2,.14,10,s,h,o);r.rounded(Ee,.24,.36,.1,.02,s,1.32,o+.16),r.box(Kt,.14,.035,.02,s,1.42,o+.22),r.box(Kt,.14,.035,.02,s,1.3,o+.22);let a=-13.3,c=Mt(10.5,.14,.2,at,a,9.62,o);i.add(c),r.box(Ee,.16,.24,.3,a-5.25,9.62,o),r.box(Ee,.16,.24,.3,a+5.25,9.62,o),r.beam(Ee,[s,7.2,o],[-14.35,9.53,o],.11,.11),r.beam(Ee,[s,8.75,o],[-16.35,9.55,o],.085,.085),r.box(at,8.55,.16,.14,-12.8,9.35,-20.76),r.box(at,8.55,.16,.14,-12.8,6.95,-20.76),r.box(at,1.7,.12,.14,-17.55,6.95,-20.76);for(let h of[-16.3,-12.8,-9.3])r.box(Ee,.08,.3,.08,h,9.5,-20.7),r.box(Ee,.44,.22,.28,h,9.62,o);r.box(Ee,.08,2.2,.08,-17.05,7.85,-20.7);let l=wn(14677759,2.2);for(let h of[-16.3,-12.8,-9.3])r.box(Ee,.08,.12,.1,h,9.56,-20.5),r.rounded(at,.3,.1,.22,.03,h,9.52,-20.42),r.box(l,.22,.028,.14,h,9.465,-20.42);r.flush(i,"street-sign-gantry"),i.add(Mt(8.45,.08,.1,wn(pe.cyan,2),-12.8,6.93,-20.42))}function Fu(i,e){Gx(),Fh.length=0;let t=new tt;t.name="city",i.add(t);let n=new hl(3233448,263694,1.15);n.name="city-hemi",t.add(n);let s=new gs(5076223,1);s.name="city-key",s.position.set(-40,90,50),t.add(s);let o=new gs(16732078,.55);o.name="city-fill",o.position.set(60,40,-40),t.add(o);let r=[[3727359,260,46,-22,6.5,3],[16731851,230,42,26,7,-3],[3837439,320,62,0,9,-42],[9202943,420,95,8,20,-105],[3598335,380,85,20,40,-122]];for(let[u,p,g,m,y,x]of r){let v=new Gs(u,p,g,2);v.position.set(m,y,x),t.add(v)}ab(t,e),cb(t),lb(t),hb(t),db(t),ub(t),pb(t);let a={};for(let u of jx)a[u.id]=$x(t,u);let c=nb(t);sb(t);let l=[[-17.95,22,1,14545151,!0],[17.95,-1,-1,12577023,!0],[-17.95,-18,1,14873599,!1],[17.95,-32,-1,16767214,!1],[-17.95,-52,1,14086399,!1],[17.95,-72,-1,13101567,!1],[-17.95,-96,1,15005183,!1],[17.95,-118,-1,16767474,!1]];for(let[u,p,g,m,y]of l)fb(t,u,p,g,m,y);let h=[[4249855,56,.05,2,52,-135],[16728008,44,.045,25,30,-128],[3235839,90,.04,-10,28,-165],[3530239,30,.05,2,32,-62],[16729803,28,.04,33,34,-36],[16735054,22,.03,-32,38,-2],[3374335,150,.065,-8,28,-238],[16731333,78,.04,42,24,-228]];for(let[u,p,g,m,y,x]of h){let v=Qt(u,p,g,{renderOrder:-1});v.position.set(m,y,x),t.add(v)}let f=Ot(new rt(11,3.78),Xs(Br("NEO TOWER // 08","RAIN SIGNAL \xB7 STABLE"),{intensity:1.5,additive:!0,opacity:.9,flicker:.25,scan:.4,seed:41}),40,84,-128);f.rotation.y=-.2,t.add(f);let d=[[pe.cyan,-24,7.2,11,20,.16],[pe.pink,22,0,9,16,.14],[pe.cyan,-27,-18,12,22,.13],[pe.violet,22,-27,8,18,.12],[pe.cyan,-24,-52,12,24,.13],[pe.pink,22,-58,9,20,.12]];for(let[u,p,g,m,y,x]of d){let v=Ot(new rt(m,y),new St({map:bs(),color:new Ue(u),transparent:!0,opacity:x,blending:Tn,depthWrite:!1,toneMapped:!1}),p,.187,g);v.rotation.x=-Math.PI/2,v.layers.set(1),t.add(v)}return{group:t,primaryById:a,tower:c,collisionBoxes:Fh,streetLights:r,lights:{hemi:n,key:s,fill:o},materials:{pavementMat:Bo,darkMetal:at,facadeMats:Nl}}}var Uu,Nl,Ou,Ti,Bh,at,Ee,Es,Ul,Hu,Bo,Vt,bn,Kt,zu,kh,Bu,ku,Oh,Fh,Hh,bE,ME,EE,jx,rb,ob,Gu=bt(()=>{Ct();fu();Oo();Ho();Ui();kr();Uu=8,Nl=[],Oh=new Map,Fh=[];Hh=new Map;bE=new _,ME=new _,EE=new _;jx=[{id:"L0",x:-41.5,z:-4,w:29,d:20,h:38,facade:4,neon:pe.cyan,accent:pe.pink,roof:"spire",seed:3,mastHeight:9},{id:"L1",x:-51,z:-20,w:32,d:22,h:42,facade:6,neon:pe.pink,accent:pe.cyan,roof:"block",seed:5},{id:"L2",x:-50,z:-53,w:30,d:26,h:66,facade:2,neon:pe.cyan,accent:pe.violet,roof:"antenna",seed:7,mastHeight:16},{id:"L3",x:-48,z:-91,w:30,d:28,h:48,facade:3,neon:pe.cyan,accent:pe.pink,roof:"block",seed:9},{id:"L4",x:-41,z:-128,w:30,d:26,h:80,facade:1,neon:pe.violet,accent:pe.cyan,roof:"spire",seed:11,mastHeight:18},{id:"L5",x:-38,z:-166,w:28,d:28,h:58,facade:5,neon:pe.pink,accent:pe.cyan,roof:"antenna",seed:13,mastHeight:14},{id:"L6",x:-36,z:-202,w:26,d:30,h:72,facade:0,neon:pe.cyan,accent:pe.pink,roof:"block",seed:15},{id:"R0",x:47,z:-2,w:30,d:20,h:42,facade:2,neon:pe.pink,accent:pe.cyan,roof:"spire",seed:4,mastHeight:11},{id:"R1",x:40,z:-25,w:28,d:24,h:50,facade:0,neon:pe.cyan,accent:pe.pink,roof:"block",seed:6},{id:"R2",x:42,z:-57,w:30,d:26,h:74,facade:6,neon:pe.cyan,accent:pe.pink,roof:"antenna",seed:8,mastHeight:17},{id:"R3",x:42,z:-89,w:30,d:26,h:58,facade:3,neon:pe.pink,accent:pe.cyan,roof:"block",seed:10},{id:"R4",x:50,z:-120,w:30,d:30,h:86,facade:1,neon:pe.violet,accent:pe.cyan,roof:"spire",seed:12,mastHeight:20},{id:"R5",x:41,z:-156,w:28,d:28,h:66,facade:4,neon:pe.pink,accent:pe.cyan,roof:"antenna",seed:14,mastHeight:15},{id:"R6",x:36,z:-192,w:28,d:30,h:76,facade:2,neon:pe.cyan,accent:pe.pink,roof:"spire",seed:16,mastHeight:18}];rb=`
  uniform mat4 textureMatrix;
  varying vec4 vUv;
  varying vec3 vWorldPos;

  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorldPos = world.xyz;
    vUv = textureMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,ob=`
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
`});function On(i,e={}){let{exclude:t=null,minCount:n=2,name:s="static-merged"}=e;i.updateWorldMatrix(!0,!0);let o=new nt().copy(i.matrixWorld).invert(),r=new Map;i.traverse(l=>{if(!l.isMesh||l.isInstancedMesh||l.children.length>0||l.userData.noMerge||t&&t(l))return;let h=l.material;if(!h||Array.isArray(h)||h.transparent||h.isShaderMaterial)return;let f=l.geometry;if(!f||!f.attributes.position||!f.attributes.normal||!f.attributes.uv||Object.keys(f.attributes).sort().length!==3||f.morphAttributes&&Object.keys(f.morphAttributes).length>0)return;let u=[h.uuid,l.layers.mask,l.renderOrder,f.index?"indexed":"plain"].join("|"),p=r.get(u);p||(p={material:h,layerMask:l.layers.mask,renderOrder:l.renderOrder,meshes:[]},r.set(u,p)),p.meshes.push(l)});let a=0,c=0;for(let l of r.values()){if(l.meshes.length<n)continue;let h=[],f=!1;for(let p of l.meshes){p.updateWorldMatrix(!0,!1);let g=new nt().multiplyMatrices(o,p.matrixWorld),m=p.geometry.clone();if(m.applyMatrix4(g),h.push(m),m.attributes.position.count>2e5){f=!0;break}}if(f)continue;let d=null;try{d=vn(h,!1)}catch(p){console.warn("[neon-rain] merge skipped:",p),d=null}if(!d){for(let p of h)p.dispose();continue}let u=new X(d,l.material);u.layers.mask=l.layerMask,u.renderOrder=l.renderOrder,u.name=s;for(let p of l.meshes)p.parent&&p.parent.remove(p),c++;i.add(u),a++}return{mergedGroups:a,removedMeshes:c}}function Ss(i){return i.traverse(e=>{e.userData.noMerge=!0}),i}var ko=bt(()=>{Ct();Ho()});function gb(i,e){return new nt().compose(i,e,new _(1,1,1))}function Kh(i,e,t){let n=(e+t)*.5,s=i.getPointAt(n),o=i.getTangentAt(n).normalize(),r=new _n().setFromUnitVectors(mb,o),a=i.getPointAt(t).distanceTo(i.getPointAt(e));return{p:s,q:r,len:a,tangent:o,matrix:gb(s,r)}}function Je(i,e,t,n,s,o,r=.07){let a=new be(s,o,e.len+r);a.translate(t,n,0),a.applyMatrix4(e.matrix),i.push(a)}function Yu(i,e,t,n,s,o=0,r=0,a=0){return(o||r||a)&&i.applyMatrix4(new nt().makeRotationFromEuler(new Gn(o,r,a))),i.translate(t,n,s),i.applyMatrix4(e.matrix),i}function Ze(i,e,t,n,s,o,r,a,c=0,l=0,h=0){i.push(Yu(new be(o,r,a),e,t,n,s,c,l,h))}function Jh(i,e,t,n,s,o,r,a,c,l=1,h=0,f=0,d=0){i.push(Yu(new Ne(o,r,a,l,c),e,t,n,s,h,f,d))}function kl(i,e,t,n,s,o,r,a=0){let c=new be(s,o,r);a&&c.rotateY(a),c.translate(e,t,n),i.push(c)}function Oi(i,e,t,n){if(!e.length)return null;let s=new X(vn(e,!1),t);return n&&(s.name=n),i.add(s),s}function De(i,e,t,n,s,o=0,r=0,a=0,c=0,l=0,h=0){let f=new X(new be(t,n,s),e);return f.position.set(o,r,a),f.rotation.set(c,l,h),i.add(f),f}function Pn(i,e,t,n,s,o,r=1,a=0,c=0,l=0,h=0,f=0,d=0){let u=new X(new Ne(t,n,s,r,o),e);return u.position.set(a,c,l),u.rotation.set(h,f,d),i.add(u),u}function Wu(i,e,t,n,s=4,o=32,r=!1){let a=new An(t,r,"catmullrom",.25),c=new X(new Vn(a,o,n,s,r),e);return i.add(c),c}function yb(i,e,t,n,s,o=4,r=3){let a=Math.min(t,i,e),c=[],l=[{cx:i-a,cy:n+e-a,a0:0,a1:Math.PI/2},{cx:-i+a,cy:n+e-a,a0:Math.PI/2,a1:Math.PI},{cx:-i+a,cy:n-e+a,a0:Math.PI,a1:Math.PI*1.5},{cx:i-a,cy:n-e+a,a0:Math.PI*1.5,a1:Math.PI*2}];for(let h=0;h<4;h++){let f=l[h];for(let m=0;m<=o;m++){let y=f.a0+(f.a1-f.a0)*m/o;c.push(new _(f.cx+Math.cos(y)*a,f.cy+Math.sin(y)*a,s))}let d=l[(h+1)%4],u=c[c.length-1],p=d.cx+Math.cos(d.a0)*a,g=d.cy+Math.sin(d.a0)*a;for(let m=1;m<r;m++){let y=m/r;c.push(new _(u.x+(p-u.x)*y,u.y+(g-u.y)*y,s))}}return c}function zl(i,e,t,n,s,o,r,a,c=64){let l=yb(t,n,s,o,r,4,3),h=new An(l,!0,"catmullrom",.1),f=new X(new Vn(h,c,a,4,!0),e);return i.add(f),f}function vb(i,e,t,n=80){let s=[];for(let o=0;o<=n;o++){let r=o/n;i.getPointAt(r,Hl),i.getTangentAt(r,Vu).normalize(),Wh.crossVectors(Xu,Vu).normalize(),s.push(new _(Hl.x+Wh.x*e,Hl.y+t,Hl.z+Wh.z*e))}return new An(s,!1,"catmullrom",.2)}function Ji(i,e,t,n,s,o,r=100){let a=vb(e,t,n,r),c=new Vn(a,r,s,5,!1),l=new X(c,o);return i.add(l),l}function Fr(i,e){let t=i.getPointAt(e),n=i.getTangentAt(e).normalize(),s=new _().crossVectors(Xu,n).normalize(),o=new _().crossVectors(n,s).normalize(),r=new nt().makeBasis(s,o,n);return{p:t,side:s,up:o,tangent:n,quaternion:new _n().setFromRotationMatrix(r),matrix:new nt().makeTranslation(t.x,t.y,t.z).multiply(r)}}function xb(){let t=Ft(1024,160),n=t.getContext("2d"),s=n.createLinearGradient(0,0,0,160);s.addColorStop(0,"#081524"),s.addColorStop(.5,"#050d19"),s.addColorStop(1,"#03070f"),n.fillStyle=s,n.fillRect(0,0,1024,160),n.fillStyle="#0a1322",n.fillRect(0,0,1024,14),n.fillRect(0,144,1024,16),n.fillStyle="rgba(255,255,255,0.14)",n.fillRect(0,14,1024,2),n.fillStyle="rgba(120,180,230,0.22)",n.fillRect(0,17,1024,1),n.fillStyle="rgba(150,215,255,0.16)",n.fillRect(18,20,988,2),n.fillStyle="rgba(2,8,16,0.85)";for(let c=0;c<=9;c++){let l=24+c*108.44444444444444;n.fillRect(l-2,18,4,122)}let o=9,r=24,a=(1024-r*2)/o;for(let c=0;c<o;c++){let l=r+c*a+7,h=24,f=a-14,d=110,u=c%3!==1;if(n.save(),ft(n,l-2,h-2,f+4,d+4,13),n.fillStyle="rgba(2,7,14,0.9)",n.fill(),n.restore(),ft(n,l,h,f,d,11),u){let g=n.createLinearGradient(0,h,0,h+d);g.addColorStop(0,"#f6ead6"),g.addColorStop(.38,"#d9efff"),g.addColorStop(.72,"#7fbbe6"),g.addColorStop(1,"#27527f"),n.fillStyle=g,n.fill()}else{let g=n.createLinearGradient(0,h,0,h+d);g.addColorStop(0,"#0c1c30"),g.addColorStop(.55,"#0a1729"),g.addColorStop(1,"#050c17"),n.fillStyle=g,n.fill()}n.save(),ft(n,l+2,h+2,f-4,d-4,9),n.clip();let p=n.createLinearGradient(0,h,0,h+18);p.addColorStop(0,u?"rgba(255,255,255,0.55)":"rgba(100,150,200,0.1)"),p.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=p,n.fillRect(l+4,h+2,f-8,18),n.strokeStyle=u?"rgba(9,22,38,0.55)":"rgba(80,130,180,0.22)",n.lineWidth=2,n.beginPath(),n.moveTo(l+6,h+20),n.lineTo(l+f-6,h+20),n.stroke();for(let g=0;g<4;g++){let m=l+f*(.16+g*.23);n.beginPath(),n.arc(m,h+26,4,0,Math.PI*2),n.stroke()}n.save(),n.globalAlpha=u?.1:.05,n.fillStyle="#ffffff",n.beginPath(),n.moveTo(l+f*.1,h),n.lineTo(l+f*.38,h),n.lineTo(l+f*.08,h+d),n.lineTo(l-f*.2,h+d),n.closePath(),n.fill(),n.beginPath(),n.moveTo(l+f*.55,h),n.lineTo(l+f*.66,h),n.lineTo(l+f*.34,h+d),n.lineTo(l+f*.23,h+d),n.closePath(),n.fill(),n.restore(),n.fillStyle=u?"rgba(18,42,68,0.42)":"rgba(3,9,17,0.75)";for(let g=0;g<3;g++){let m=l+f*(.22+g*.28);ft(n,m-17,h+d*.62,34,d*.42,9),n.fill()}if(u){n.fillStyle="rgba(6,14,26,0.72)";let g=l+f*(.25+c%4*.14);n.beginPath(),n.arc(g,h+d*.52,10,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(g-15,h+d*.62),n.quadraticCurveTo(g-12,h+d*.57,g-7,h+d*.6),n.lineTo(g+7,h+d*.6),n.quadraticCurveTo(g+12,h+d*.57,g+15,h+d*.62),n.lineTo(g+17,h+d*1.02),n.lineTo(g-17,h+d*1.02),n.closePath(),n.fill(),n.fillStyle="rgba(8,18,32,0.35)",n.beginPath(),n.arc(g+f*.3,h+d*.58,7,0,Math.PI*2),n.fill(),n.fillRect(g+f*.3-9,h+d*.64,18,d*.36)}c%4===2&&(n.fillStyle="rgba(90,220,255,0.25)",n.fillRect(l+f*.62,h+d*.34,f*.16,3)),n.restore(),n.strokeStyle="rgba(5,12,22,0.92)",n.lineWidth=4,ft(n,l,h,f,d,11),n.stroke(),n.fillStyle="rgba(6,14,24,0.65)",n.fillRect(l+f*.5-1.5,h+3,3,d-6),n.strokeStyle="rgba(125,188,233,0.35)",n.lineWidth=2,ft(n,l,h,f,d,11),n.stroke(),n.fillStyle="rgba(255,255,255,0.45)",n.fillRect(l+6,h+6,f*.28,3),n.fillStyle="rgba(160,230,255,0.4)",n.fillRect(l+4,h+d-5,f-8,2),u&&(n.fillStyle=c%2?"rgba(255,190,90,0.8)":"rgba(130,240,255,0.8)",n.fillRect(l+f-10,h+d-11,4,3))}return Gt(t)}function bb(i,e={}){let{track:t=!0,train:n=!0}=e,s=new An([new _(-58,17.6,4),new _(-44,16,-14),new _(-33,14.6,-34),new _(-24,13.6,-53),new _(-17,12.7,-72),new _(-11,11.9,-94),new _(-6,11.3,-118),new _(-2.5,10.9,-136)],!1,"catmullrom",.35);s.arcLengthDivisions=360;let o=s.getLength(),r={deck:Et(1581619,{roughness:.42,metalness:.62}),rail:Et(2569289,{roughness:.3,metalness:.86}),support:Et(1120811,{roughness:.55,metalness:.45}),edge:Et(2767445,{roughness:.34,metalness:.8}),conduit:Et(726050,{roughness:.65,metalness:.35}),warning:Et(13211710,{roughness:.55,metalness:.2,emissive:4860928,emissiveIntensity:.35}),sensor:Pt(9433855,1.7)},a=null,c=null;if(t){let l=[],h=[],f=[],d=[],u=[],p=[],g=[],m=[],x=[-1.25,0,1.25];for(let R=0;R<64;R++){let w=Kh(s,R/64,(R+1)/64),I=w.len/2;Je(l,w,0,-.27,4.2,.54,.1),Je(l,w,0,-.92,1.55,.9,.08),Je(l,w,-2.06,.12,.17,.58,.04),Je(l,w,2.06,.12,.17,.58,.04),Je(l,w,0,-1.3,2.04,.09,.06),Je(l,w,-.8,-.96,.06,.58,.05),Je(l,w,.8,-.96,.06,.58,.05),Je(l,w,-.69,-.48,.25,.16,.06),Je(l,w,.69,-.48,.25,.16,.06),Je(f,w,-2.13,-.58,.16,.13,.05),Je(f,w,2.13,-.58,.16,.13,.05),Je(f,w,-2.06,.48,.25,.1,.06),Je(f,w,2.06,.48,.25,.1,.06),Je(l,w,-1.95,-.43,.26,.12,.05),Je(l,w,1.95,-.43,.26,.12,.05),Je(f,w,-2.06,.97,.055,.055,.05),Je(f,w,2.06,.97,.055,.055,.05),Je(f,w,-2.06,.74,.042,.042,.05),Je(f,w,2.06,.74,.042,.042,.05);let b=(R%2===0?-1:1)*w.len*.25;for(let E of[-1,1])Ze(f,w,E*2.06,.73,b,.06,.54,.06);for(let E of x){let H=E===0?.14:.16;Je(h,w,E,.018,.3,.04,.04),Je(h,w,E,.035,H,.08,.06);for(let U of[-1,1]){let z=E+U*(E===0?.105:.115);Ze(f,w,z,.034,0,.075,.055,.14),Ze(f,w,z,.07,0,.035,.02,.035)}}Je(d,w,-1.5,-.66,.76,.06,.05),Je(d,w,-1.87,-.79,.05,.26,.05),Je(d,w,-1.13,-.79,.05,.26,.05);for(let E of[-1.68,-1.48,-1.29])Je(d,w,E,-.59,.1,.075,.05);if(Je(d,w,1.55,-.63,.12,.12,.05),R%4===0&&(Je(f,w,-1.5,-.73,.88,.05,.12),Je(f,w,1.55,-.63,.19,.04,.14)),R%8===0&&(Ze(f,w,0,.012,-I,4.02,.035,.34),Ze(d,w,0,.02,-I,4.02,.012,.06),Ze(f,w,0,-.92,-I,1.66,.12,.14),Ze(d,w,-2.14,-.32,-I,.02,.5,.08),Ze(d,w,2.14,-.32,-I,.02,.5,.08)),R%16===7){let E=R%32===7?-1:1,H=E*2.5;Ze(g,w,E*2.33,-.04,0,.34,.72,1.34),Ze(f,w,H+E*.01,-.04,0,.025,.58,1.12),Ze(d,w,H+E*.025,.11,-.2,.012,.26,.52);for(let U=0;U<4;U++)Ze(f,w,H+E*.035,.02+U*.065,-.2,.014,.025,.46);Ze(d,w,H+E*.03,-.06,.28,.012,.44,.022),Ze(f,w,H+E*.035,-.08,.2,.015,.12,.035),Ze(u,w,H+E*.035,-.26,.28,.012,.13,.36),Ze(p,w,H+E*.035,.25,.44,.02,.06,.1),Ze(d,w,E*2.02,-.45,.5,.1,.28,.1),Ze(f,w,E*2.43,.35,0,.2,.05,1.4),Ze(f,w,E*2.43,-.4,0,.2,.05,1.4)}R%8===0&&Ze(p,w,-1.86,.08,I*.5,.16,.03,.28)}a=new X(vn(l,!1),r.deck),a.name="guideway-deck",i.add(a);let v=new X(vn(h,!1),r.rail);v.name="guideway-rails",i.add(v),Oi(i,f,r.edge,"guideway-edge-beams"),Oi(i,d,r.conduit,"guideway-conduits"),Oi(i,u,r.warning,"guideway-warning-boxes"),Oi(i,p,r.sensor,"guideway-marker-lights");let M=Pt(pe.cyan,2.7),P=Pt(pe.blue,2.4);Ji(i,s,-2.1,-.38,.085,M,96),Ji(i,s,2.1,-.38,.085,M,96),Ji(i,s,0,-1.45,.11,P,80);for(let R of[.17,.32,.47,.61,.74,.86]){let w=Fr(s,R),I=w.p.y-1.2,b=new be(1,I,1);b.translate(w.p.x,I/2,w.p.z),g.push(b);let E=new Ne(1.06,Math.max(1,I-.6),1.06,1,.12);E.translate(w.p.x,I/2,w.p.z),m.push(E);let H=new Ne(1.36,.6,1.36,1,.1);H.translate(w.p.x,I-.3,w.p.z),m.push(H);let U=new Ne(1.5,.42,1.5,1,.1);U.translate(w.p.x,.66,w.p.z),m.push(U),kl(f,w.p.x,.9,w.p.z,1.74,.06,1.74);for(let B of[-1,1])for(let q of[-1,1])kl(f,w.p.x+B*.68,.955,w.p.z+q*.68,.12,.1,.12);for(let B of[-1,1])Ze(f,w,B*.62,1.02,0,.12,.3,.42),Ze(f,w,0,1.02,B*.62,.42,.3,.12);let z=new be(5,.5,.95);z.applyQuaternion(w.quaternion),z.translate(w.p.x,I-.1,w.p.z),g.push(z);let C=new be(1.9,.45,1.9);C.translate(w.p.x,.22,w.p.z),g.push(C),Jh(m,w,0,I+.12,0,5.28,.3,1.16,.09,1);for(let B of[-1,1])Jh(m,w,B*1.45,I+.42,0,.5,.56,.86,.07,1);for(let B of[-2.3,0,2.3])Ze(g,w,B,I+.27,0,.12,.08,1.1);for(let B of[-1,1]){Ze(f,w,B*2.56,I-.12,0,.07,.42,.94);for(let q of[-.32,.32])Ze(f,w,B*2.605,I-.12,q,.02,.08,.08)}for(let B of[-1,1])Ze(f,w,B*.96,I-.68,0,1.3,.14,.22,0,0,B*.78);for(let B=3.2;B<I-1.6;B+=3.2){let q=new Ne(1.16,.16,1.16,1,.05);q.translate(w.p.x,B,w.p.z),m.push(q)}let N=I-1.4,O=1.25;if(N>O+.6){for(let B of[-1,1])Ze(f,w,-.68,(O+N)/2,B*.22,.05,N-O,.05);for(let B=O+.25;B<N;B+=.5)Ze(f,w,-.68,B,0,.04,.045,.46);for(let B of[O+.1,(O+N)/2,N-.1])for(let q of[-1,1])Ze(d,w,-.6,B,q*.22,.18,.06,.06)}Ze(d,w,.57,2.1,0,.04,.66,.62),Ze(u,w,.64,2.1,0,.14,.46,.54);for(let B of[-.14,0,.14])Ze(d,w,.72,2.1+B,0,.012,.075,.54);Ze(p,w,.74,2.44,.18,.02,.07,.12),Ze(f,w,.735,1.94,-.2,.025,.18,.05)}let T=new X(vn(g,!1),r.support);T.name="guideway-supports",i.add(T),Oi(i,m,r.support,"guideway-supports-chamfer")}if(n){c=new tt,c.name="maglev-train",i.add(c);let l=new Nt({color:15397887,roughness:.3,metalness:.25,emissive:9090286,emissiveIntensity:.82}),h=new Nt({color:12176358,roughness:.3,metalness:.3,emissive:5010360,emissiveIntensity:.58}),f=Et(1516085,{roughness:.35,metalness:.7}),d=new St({map:xb(),color:new Ue(1.7,1.7,1.7),toneMapped:!1,side:_t}),u=Pt(3116543,2.5),p=Pt(pe.cyan,2.8),g=Pt(15924223,4.5),m=Pt(16720952,4.2),y=Et(10335184,{roughness:.26,metalness:.9}),x=new Ne(2.9,2.92,10.6,4,.5),v=new Ne(1.2,.24,3.1,2,.1),M=new rt(8.9,.82),P=new rt(9.5,.17),T=new rt(9.5,.06),R=new ht(1,20,14),w=new ht(.12,10,8),I=new be(1.6,.06,8.2),b=10.6,E=12.1,H=4,U=[],z=new gt(.15,.022,5,16),C=new ht(.12,10,7);for(let q=0;q<H;q++){let F=new tt,oe=q===0,k=q===H-1,ae=new X(x,q%2===0?l:h);ae.position.y=1.82,F.add(ae);let W=new X(new be(2.5,.35,9.4),f);W.position.set(0,.34,0),F.add(W);let j=new X(v,f);j.position.y=3.38,F.add(j);let me=new X(new be(.34,.15,2.2),f);me.position.set(0,3.58,-.2),F.add(me);for(let re of[-1,1]){let ye=new X(M,d);ye.position.set(re*1.455,2.02,0),ye.rotation.y=re*Math.PI/2,F.add(ye);let Se=new X(P,u);Se.position.set(re*1.462,1.05,0),Se.rotation.y=re*Math.PI/2,F.add(Se);let K=new X(T,p);K.position.set(re*1.462,.91,0),K.rotation.y=re*Math.PI/2,F.add(K),De(F,y,.045,.06,8.96,re*1.468,2.45,0),De(F,y,.06,.055,8.96,re*1.474,1.585,0);for(let S of[-4.3,-1.45,.25,1.6,4.3])De(F,y,.045,.86,.055,re*1.466,2.02,S);De(F,f,.02,.028,9.2,re*1.456,1.44,0),De(F,f,.02,.028,9.2,re*1.456,2.82,0);for(let S of[-3,2.9]){for(let $ of[-1,1])De(F,y,.045,2.26,.055,re*1.466,1.94,S+$*.51);De(F,y,.05,.08,1.08,re*1.468,3.06,S),De(F,y,.05,.05,1.06,re*1.47,.825,S),De(F,f,.016,.03,.98,re*1.462,1.24,S),De(F,p,.022,.03,.62,re*1.476,3.13,S);for(let $ of[-1,1])De(F,y,.028,.52,.028,re*1.48,1.72,S+$*.68)}for(let S of[-3.75,-1.25,1.25,3.75])De(F,f,.018,.3,.05,re*1.258,.34,S);De(F,y,.022,.035,9.28,re*1.27,.505,0),De(F,f,.03,.065,9.32,re*1.265,.17,0)}let Q=new X(I,p);Q.position.set(0,.18,0),F.add(Q);for(let re of[-1,1]){De(F,f,.06,.1,8.72,re*1.275,.135,0),De(F,y,.02,.03,8.2,re*1.31,.2,0);for(let ye of[-3.2,3.2])Pn(F,f,.3,.22,1.55,.05,1,re*1.06,.26,ye),De(F,y,.32,.03,.08,re*1.06,.16,ye+.55),De(F,p,.03,.035,.42,re*1.285,.25,ye)}for(let re of[-1,1])for(let ye of[-3,2.9]){let Se=new X(new be(.02,2.3,.04),f);Se.position.set(re*1.46,1.95,ye),F.add(Se)}for(let re of[-2.35,2.45]){Pn(F,f,1.38,.1,1.72,.04,1,0,3.31,re),Pn(F,f,1.18,.3,1.5,.09,2,0,3.47,re);for(let ye of[-1,1])for(let Se=0;Se<4;Se++)De(F,f,.02,.028,.92,ye*.598,3.39+Se*.058,re);for(let ye of[-1,1])for(let Se=0;Se<3;Se++)De(F,f,.82,.02,.03,0,3.39+Se*.055,re+ye*.77);De(F,y,.32,.025,.44,0,3.63,re+.3),De(F,f,.24,.035,.18,0,3.635,re-.34)}for(let re of[-1,1]){De(F,f,.055,.06,8.9,re*.72,3.335,0);for(let ye of[-3.4,-.8,1.8,3.9])De(F,y,.11,.035,.1,re*.72,3.37,ye)}De(F,y,.2,.05,.32,.34,3.33,4.05),De(F,f,.04,.5,.16,.34,3.6,4.05),De(F,p,.05,.04,.08,.34,3.87,4.05),De(F,y,.18,.045,.26,-.3,3.325,-4.1),De(F,f,.035,.42,.14,-.3,3.56,-4.1);let Ae=new X(C,f);if(Ae.position.set(.3,3.4,3.65),Ae.scale.y=.55,F.add(Ae),!oe){Pn(F,f,1.94,2.16,.68,.14,2,0,1.92,5.64);for(let re of[5.42,5.64,5.86])Pn(F,f,2,2.22,.06,.1,1,0,1.92,re);Pn(F,f,2.16,2.62,.1,.12,1,0,1.84,5.31),Pn(F,f,.52,.38,.36,.1,1,0,.58,5.36),De(F,y,.2,.16,.24,0,.55,5.74);for(let re of[-1,1])De(F,f,.05,.05,.34,re*.22,.58,5.46)}if(!k){Pn(F,f,1.94,2.16,.68,.14,2,0,1.92,-5.64);for(let re of[-5.42,-5.64,-5.86])Pn(F,f,2,2.22,.06,.1,1,0,1.92,re);Pn(F,f,2.16,2.62,.1,.12,1,0,1.84,-5.31),Pn(F,f,.52,.38,.36,.1,1,0,.58,-5.36),De(F,y,.2,.16,.24,0,.55,-5.74);for(let re of[-1,1])De(F,f,.05,.05,.34,re*.22,.58,-5.46)}if(oe){let re=new X(R,l);re.scale.set(1.45,1.46,2.1),re.position.set(0,1.82,5.35),F.add(re),zl(F,f,1.452,1.462,.5,1.82,4.72,.022,60),zl(F,y,1.456,1.466,.5,1.82,4.66,.01,60);let ye=new X(new rt(1.65,.5),d);ye.position.set(0,2.35,7.41),ye.rotation.x=-.28,F.add(ye);let Se=new tt;Se.position.set(0,2.35,7.41),Se.rotation.x=-.28,F.add(Se),De(Se,y,1.82,.06,.055,0,.285,.02),De(Se,y,1.82,.06,.055,0,-.285,.02);for(let K of[-1,1])De(Se,y,.06,.62,.055,K*.88,0,.02);De(Se,f,.05,.58,.04,0,0,.025),De(Se,f,.62,.028,.03,-.24,-.16,.06,0,0,.28),De(Se,f,.08,.05,.04,.1,-.2,.05);for(let K of[-1,1]){Pn(F,f,.36,.3,.16,.09,1,K*.82,1.22,7.28);let S=new X(z,y);S.position.set(K*.82,1.22,7.39),F.add(S),De(F,p,.28,.025,.035,K*.82,1.06,7.14);let $=new X(w,g);$.position.set(K*.82,1.22,7.35),F.add($);let le=Qt(13628415,2.6,.8);le.position.set(K*.82,1.22,7.5),F.add(le)}Pn(F,f,.84,.2,.22,.06,1,0,.87,6.9);for(let K=0;K<3;K++)De(F,y,.64,.022,.035,0,.8+K*.058,7.025);De(F,f,.03,.16,.05,0,.87,7.02),Pn(F,f,.5,.34,.56,.1,1,0,.58,6.46),De(F,y,.18,.14,.22,0,.55,6.82);for(let K of[-1,1])De(F,f,.05,.05,.34,K*.2,.58,6.55)}if(k){let re=new X(R,l);re.scale.set(1.45,1.46,2.1),re.position.set(0,1.82,-5.35),F.add(re),zl(F,f,1.452,1.462,.5,1.82,-4.72,.022,60),zl(F,y,1.456,1.466,.5,1.82,-4.66,.01,60);for(let ye of[-1,1]){Pn(F,f,.36,.3,.16,.09,1,ye*.84,1.28,-7.28);let Se=new X(z,y);Se.position.set(ye*.84,1.28,-7.39),F.add(Se),De(F,m,.28,.025,.035,ye*.84,1.1,-7.16);let K=new X(w,m);K.position.set(ye*.84,1.28,-7.36),F.add(K);let S=Qt(16722493,2.3,.75);S.position.set(ye*.84,1.28,-7.5),F.add(S)}Pn(F,f,.84,.2,.22,.06,1,0,.84,-6.9);for(let ye=0;ye<3;ye++)De(F,y,.64,.022,.035,0,.77+ye*.058,-7.025);De(F,m,.5,.035,.04,0,2.45,-7.25),Pn(F,f,.5,.34,.56,.1,1,0,.58,-6.46),De(F,y,.18,.14,.22,0,.55,-6.82);for(let ye of[-1,1])De(F,f,.05,.05,.34,ye*.2,.58,-6.55)}On(F,{name:"train-car"}),c.add(F),U.push(F)}let N=(q,F)=>{let oe=$n(F/o,5e-4,.9995),k=Fr(s,oe);q.position.copy(k.p).addScaledVector(k.up,.16),q.quaternion.copy(k.quaternion)},O={offset:84,speed:8.5},B=q=>{let F=o+H*E+26,oe=(O.offset+q*O.speed)%F-12;for(let k=0;k<H;k++){let ae=oe-k*E,W=ae>4&&ae<o-4;U[k].visible=W,W&&N(U[k],ae)}};B(0),yn((q,F)=>B(F))}if(t){let l=new X(new rt(6.4,2.2),Xs(Br("MAGLEV // LINE 08","CPT HARBOR \xB7 4 MIN"),{intensity:1.5,additive:!0,opacity:.9,flicker:.22,scan:.3,seed:72}));l.position.set(-23.6,10.45,-53.6),l.rotation.y=Math.PI/2+.08,l.renderOrder=2,l.layers.set(1),i.add(l)}return{curve:s,length:o,train:c,guideway:a}}function Mb(i){let e=new An([new _(61,11.5,-5),new _(49,10.9,-22),new _(38,10.3,-39),new _(27,9.8,-55),new _(15,9.35,-69),new _(1,8.95,-82),new _(-16,8.58,-93),new _(-34.6,8.18,-101.2)],!1,"catmullrom",.3);e.arcLengthDivisions=360;let t=e.getLength(),n=72,s=Et(1318963,{roughness:.34,metalness:.78}),o=Et(1845822,{roughness:.45,metalness:.58}),r=Et(2833753,{roughness:.3,metalness:.83}),a=Et(660256,{roughness:.62,metalness:.35}),c=Et(1252912,{roughness:.55,metalness:.45}),l=Et(13211710,{roughness:.55,metalness:.2,emissive:4860928,emissiveIntensity:.35}),h=new ai({color:9164543,roughness:.06,metalness:.15,transparent:!0,opacity:.18,side:_t,depthWrite:!1,emissive:995670,emissiveIntensity:.8}),f=[],d=[],u=[],p=[],g=[],m=[],y=[],x=[],v=[];for(let N=0;N<n;N++){let O=Kh(e,N/n,(N+1)/n);if(Je(f,O,0,-.16,3.7,.3,.08),Je(f,O,0,3.08,3.35,.2,.08),Je(d,O,-1.66,1.48,.072,2.7,.02),Je(d,O,1.66,1.48,.072,2.7,.02),Je(g,O,-1.88,-.2,.12,.32,.05),Je(g,O,1.88,-.2,.12,.32,.05),Je(u,O,-1.79,-.36,.15,.08,.05),Je(u,O,1.79,-.36,.15,.08,.05),Je(g,O,-1.72,3.07,.14,.26,.05),Je(g,O,1.72,3.07,.14,.26,.05),Je(g,O,-1.63,3.2,.16,.05,.05),Je(g,O,1.63,3.2,.16,.05,.05),Je(u,O,-1.67,.1,.09,.08,.05),Je(u,O,1.67,.1,.09,.08,.05),Je(u,O,-1.67,2.84,.09,.08,.05),Je(u,O,1.67,2.84,.09,.08,.05),Je(u,O,-1.675,2.56,.05,.055,.05),Je(u,O,1.675,2.56,.05,.055,.05),N%2===0)for(let B of[-1,1])Ze(u,O,B*1.675,1.47,0,.075,2.66,.075);for(let B of[-1,1])N%2===0&&Ze(u,O,B*1.45,.56,0,.055,1.12,.055),Je(u,O,B*1.45,.64,.045,.045,.05);for(let B of[-1,1])Je(u,O,B*.95,-.42,.12,.24,.05);if(Je(m,O,0,-.5,.46,.05,.05),Je(m,O,-.24,-.42,.04,.16,.05),Je(m,O,.24,-.42,.04,.16,.05),Je(m,O,-.11,-.44,.08,.08,.05),Je(m,O,.11,-.44,.08,.08,.05),N%4===0&&Je(g,O,0,-.48,.56,.04,.12),N%2===0&&(Je(p,O,0,2.93,.44,.055,.12),Je(p,O,0,.035,1.2,.025,.12),Je(u,O,-.3,2.985,.06,.085,.05),Je(u,O,.3,2.985,.06,.085,.05)),N%4===0)for(let B of[-1,1])Ze(p,O,B*1.05,2.94,0,.16,.028,O.len*.62),Ze(g,O,B*1.05,2.972,0,.24,.045,O.len*.68),Ze(p,O,B*1.36,.03,0,.08,.022,O.len*.5)}let M=24;for(let N=0;N<=M;N++){let O=Kh(e,Math.max(0,N/M-.003),Math.min(1,N/M+.003));Je(u,O,-1.7,1.5,.16,2.94,.02),Je(u,O,1.7,1.5,.16,2.94,.02),Je(u,O,0,3.05,3.55,.16,.02),Je(u,O,0,-.02,3.7,.18,.02),Ze(u,O,0,-.4,0,3.5,.08,.16);for(let B of[-1,1])Ze(u,O,B*.95,-.29,0,.08,.16,.12)}for(let N=0;N<M;N++){let O=Fr(e,(N+.5)/M),q=t/M-.12,F=2.5,oe=Math.hypot(q,F),k=Math.atan2(q,F)*(N%2===0?1:-1);for(let ae of[-1,1])Ze(u,O,ae*1.735,1.47,0,.045,oe,.075,k,0,0)}for(let N of[.006,.994]){let O=Fr(e,N);for(let B of[-1,1]){Ze(g,O,B*1.84,1.5,0,.22,2.96,.28),Ze(u,O,B*1.66,1.5,0,.12,2.78,.18);for(let q of[.45,2.55])Ze(g,O,B*1.99,q,0,.05,.12,.16)}Ze(g,O,0,3.04,0,3.94,.22,.3),Ze(g,O,0,-.08,0,3.94,.2,.32),Ze(u,O,0,2.9,0,3.26,.12,.18);for(let B of[-1,1])Ze(g,O,B*1.62,2.88,0,.42,.3,.22)}let P=new X(vn(f,!1),o);i.add(P);let T=new X(vn(d,!1),h);T.renderOrder=3,i.add(T);let R=new X(vn(u,!1),s);i.add(R);let w=new X(vn(p,!1),Pt(14218495,2));i.add(w),Oi(i,g,r,"skybridge-trim"),Oi(i,m,a,"skybridge-cables"),Oi(i,y,l,"skybridge-warning");let I=Pt(pe.cyan,2.5),b=Pt(pe.pink,2.2);Ji(i,e,-1.73,3.18,.075,I,100),Ji(i,e,1.73,3.18,.075,I,100),Ji(i,e,-1.75,-.3,.065,b,100),Ji(i,e,1.75,-.3,.065,b,100),Ji(i,e,-1.45,1.05,.035,I,80),Ji(i,e,1.45,1.05,.035,I,80);for(let N of[.61,.75,.895]){let O=Fr(e,N),B=O.p.y-.42,q=new be(.95,B,.95);q.translate(O.p.x,B/2,O.p.z),x.push(q);let F=new be(4.5,.45,.9);F.applyQuaternion(O.quaternion),F.translate(O.p.x,B-.05,O.p.z),x.push(F);let oe=new be(1.8,.42,1.8);oe.translate(O.p.x,.21,O.p.z),x.push(oe);let k=new Ne(1,Math.max(1.5,B-.6),1,1,.12);k.translate(O.p.x,B/2,O.p.z),v.push(k);let ae=new Ne(1.3,.55,1.3,1,.1);ae.translate(O.p.x,B-.3,O.p.z),v.push(ae);let W=new Ne(1.35,.36,1.35,1,.09);W.translate(O.p.x,.6,O.p.z),v.push(W),kl(g,O.p.x,.84,O.p.z,1.56,.06,1.56);for(let Q of[-1,1])for(let Ae of[-1,1])kl(g,O.p.x+Q*.6,.895,O.p.z+Ae*.6,.11,.09,.11);for(let Q of[-1,1])Ze(g,O,Q*.55,.96,0,.1,.28,.36),Ze(g,O,0,.96,Q*.55,.36,.28,.1);Jh(v,O,0,B+.06,0,4.74,.3,.98,.08,1);for(let Q of[-2.05,0,2.05])Ze(x,O,Q,B+.24,0,.1,.08,.9);for(let Q of[-1,1]){Ze(g,O,Q*2.3,B-.04,0,.07,.36,.82);for(let Ae of[-.28,.28])Ze(g,O,Q*2.345,B-.04,Ae,.02,.08,.08)}for(let Q of[-1,1])Ze(g,O,Q*.84,B-.55,0,1.15,.13,.2,0,0,Q*.78);for(let Q=2.6;Q<B-1.5;Q+=2.8){let Ae=new Ne(1.1,.16,1.1,1,.05);Ae.translate(O.p.x,Q,O.p.z),v.push(Ae)}let j=B-1.25,me=1.2;if(j>me+.6){for(let Q of[-1,1])Ze(g,O,-.64,(me+j)/2,Q*.2,.05,j-me,.05);for(let Q=me+.25;Q<j;Q+=.45)Ze(g,O,-.64,Q,0,.04,.045,.42);for(let Q of[me+.1,(me+j)/2,j-.1])for(let Ae of[-1,1])Ze(m,O,-.57,Q,Ae*.2,.16,.055,.055)}Ze(m,O,.55,1.95,0,.04,.6,.56),Ze(y,O,.61,1.95,0,.12,.42,.48);for(let Q of[-.12,0,.12])Ze(m,O,.68,1.95+Q,0,.012,.07,.48);Ze(p,O,.7,2.25,.16,.02,.06,.1),Ze(g,O,.69,1.8,-.18,.02,.16,.04)}Oi(i,x,c,"skybridge-supports"),Oi(i,v,c,"skybridge-supports-chamfer");let E=[659483,1120295,13228264,1380383,1054752,14411506,1514018],H=new tt;for(let N=0;N<8;N++){let O=.42+N*.048+N%2*.012,B=Fr(e,Math.min(.92,O)),q=new tt,F=E[N%E.length],oe=F>7829367,k=Et(F,{roughness:oe?.55:.7,metalness:oe?.12:.05,emissive:oe?2437438:0,emissiveIntensity:oe?.35:0}),ae=new X(new jn(.2,.62,4,8),k);if(ae.position.y=1.12,q.add(ae),N%2===0){let Q=new X(new Xe(.225,.32,.5,7,1,!0),k);Q.position.y=.82,q.add(Q)}else{let Q=new X(new Xe(.22,.27,.28,7,1,!0),k);Q.position.y=.98,q.add(Q)}let W=new X(new Xe(.19,.235,.12,8,1,!0),k);W.position.y=1.56,q.add(W);let j=new X(new ht(.14,10,8),k);if(j.position.y=1.66,q.add(j),N%4===0)De(q,k,.27,.045,.3,0,1.785,.02),De(q,k,.24,.03,.12,0,1.775,.18);else if(N%4===2){let Q=new X(new ht(.085,8,6),k);Q.position.set(0,1.76,-.12),q.add(Q)}let me=N%2===0?1:-1;for(let Q of[-1,1]){let Ae=new X(new jn(.075,.55,3,6),k);Ae.position.set(Q*.1,.47,me*Q*.12),Ae.rotation.x=Q*me*.25,q.add(Ae),De(q,k,.16,.09,.32,Q*.1,.165,.06+me*Q*.1);let re=new X(new jn(.06,.42,3,6),k);re.position.set(Q*.26,1.14,0),re.rotation.z=Q*.18,re.rotation.x=Q*.12,q.add(re);let ye=new X(new jn(.05,.25,3,6),k);ye.position.set(Q*.285,.86,.1),ye.rotation.x=-.45,ye.rotation.z=Q*.08,q.add(ye);let Se=new X(new ht(.055,8,6),k);Se.position.set(Q*.285,.72,.21),q.add(Se)}if(N%4===1)De(q,k,.32,.38,.18,0,1.15,-.22),De(q,k,.22,.06,.1,0,1.38,-.2);else if(N%4===2)De(q,k,.14,.28,.34,-.32,.92,.02),De(q,k,.03,.52,.03,-.28,1.24,-.02,0,0,-.25);else if(N%4===3)De(q,k,.34,.24,.08,.32,.66,.22),De(q,k,.18,.05,.06,.32,.81,.22);else{let Q=new X(new Xe(.018,.024,.72,5),k);Q.position.set(-.36,.78,.14),q.add(Q);let Ae=new X(new Qn(.06,.32,6),k);Ae.position.set(-.36,.52,.14),Ae.rotation.z=Math.PI,q.add(Ae),De(q,k,.06,.08,.08,-.36,1.15,.14)}q.position.copy(B.p).addScaledVector(B.up,-.13).addScaledVector(B.side,(N%3-1)*.58),q.quaternion.copy(B.quaternion),q.rotateY(N%2===0?0:Math.PI),q.scale.setScalar(.94+N%3*.035),On(q,{name:"bridge-person"}),H.add(q)}Lo(H,1),i.add(H);let U=Br("SKYWALK // 08","PEDESTRIAN LINK \xB7 OPEN"),z=new X(new rt(6.2,2.13),Xs(U,{intensity:1.55,additive:!0,opacity:.9,flicker:.2,scan:.25,seed:92}));z.position.set(35.15,12.52,-42.1),z.rotation.y=-.68,z.renderOrder=4,z.layers.set(1),i.add(z);let C=new tt;C.name="skywalk-sign-mount",C.position.copy(z.position),C.rotation.y=z.rotation.y,i.add(C),De(C,r,5.5,.14,.18,0,1.36,0),De(C,s,5.2,.1,.32,0,1.28,0);for(let N of[-1,1]){De(C,s,.16,.58,.16,N*2.55,1.08,0),De(C,r,.4,.06,.4,N*2.55,.79,0);for(let O of[-.12,.12])De(C,a,.05,.05,.05,N*2.55+O,.825,0);De(C,s,.06,.7,.1,N*2.28,1.08,0,0,0,N*.65)}for(let N of[-2.3,-.85,.85,2.3])De(C,s,.07,.26,.07,N,1.19,0),De(C,r,.2,.06,.2,N,1.075,0);return On(C,{name:"skywalk-sign-mount"}),{curve:e,length:t,glass:T,slab:P}}function Eb(){let t=[],n=[],s=[];for(let r=0;r<=68;r++){let a=r/68,c=-2.85+5.2*a,l=Math.pow(a,.64),f=1.22*Math.pow(Math.max(0,Math.sin(Math.PI*l)),.58);for(let d=0;d<=44;d++){let u=d/44,p=u*Math.PI*2,g=Math.cos(p)>0?.74:.86,m=Math.cos(p)*f*g-.06*Math.sin(Math.PI*a),y=Math.sin(p)*f;t.push(c,m,y),n.push(a,u)}}for(let r=0;r<68;r++)for(let a=0;a<44;a++){let c=r*45+a,l=c+44+1;s.push(c,l,c+1,l,l+1,c+1)}let o=new It;return o.setAttribute("position",new lt(t,3)),o.setAttribute("uv",new lt(n,2)),o.setIndex(s),o.computeVertexNormals(),o}function qu(i){let e=new Ni;e.moveTo(i[0][0],i[0][1]);for(let t=1;t<i.length;t+=2)t+1<i.length?e.quadraticCurveTo(i[t][0],i[t][1],i[t+1][0],i[t+1][1]):e.lineTo(i[t][0],i[t][1]);return e.closePath(),e}function Xh(i){return new Cr(qu(i),16)}function Yh(i,e=[]){let n=qu(i).getPoints(24).map(r=>new _(r.x,r.y,0));n.length>1&&n[0].distanceToSquared(n[n.length-1])<1e-8&&n.pop();let s=new An(n,!0,"catmullrom",.1),o=[new Vn(s,64,.015,4,!0)];for(let r of e){let a=new An(r.map(([c,l])=>new _(c,l,0)),!1,"catmullrom",.25);o.push(new Vn(a,24,.011,4,!1))}return vn(o,!1)}function qh(i,e,t=1){let n=$n((i+2.85)/5.2,0,1),s=Math.pow(n,.64),r=1.22*Math.pow(Math.max(0,Math.sin(Math.PI*s)),.58)*t,a=Math.cos(e)>0?.74:.86;return new _(i,Math.cos(e)*r*a-.06*Math.sin(Math.PI*n),Math.sin(e)*r)}function Zh(i){let e=$n((i+2.85)/5.2,0,1),t=Math.pow(e,.64);return 1.22*Math.pow(Math.max(0,Math.sin(Math.PI*t)),.58)}function Sb(i){let e=new tt,t=new _(-17.5,49.5,-94);e.position.copy(t),e.scale.setScalar(5.35),e.rotation.z=.1,e.rotation.y=.08,i.add(e);let n={uTime:{value:0},uColorA:{value:new Ue(37104)},uColorB:{value:new Ue(8842495)},uIntensity:{value:1.65}},s=new ct({uniforms:n,vertexShader:`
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
    `,transparent:!0,blending:Un,depthWrite:!1,side:_t,toneMapped:!1,fog:!1}),o=new St({color:new Ue(8382719).multiplyScalar(1.2),transparent:!0,opacity:.52,blending:Tn,depthWrite:!1,toneMapped:!1,fog:!1,side:_t}),r=new X(Eb(),s);r.renderOrder=6,e.add(r);let a=new tt;a.position.set(2.1,0,0),e.add(a);let c=new X(new Qn(.55,2.2,22,1,!0),s);c.rotation.z=-Math.PI/2,c.scale.set(.82,1,1),c.position.set(1.1,0,0),a.add(c);let l=[[1.72,.06],[2.25,.95],[2.78,1.58],[2.77,.92],[3.12,.34],[2.82,.12],[2.74,-.56],[2.36,-1.08],[1.78,-.1]],h=new X(Xh(l),s);h.position.set(.05,0,0),h.renderOrder=6,a.add(h);let f=new X(Yh(l,[[[1.8,.05],[2.3,.72],[2.78,1.5]],[[1.82,-.05],[2.24,-.5],[2.68,-.82]]]),o);f.position.z=.004,f.renderOrder=7,f.castShadow=!1,h.add(f);let d=[[0,.08],[.2,-.45],[.82,-.98],[1.02,-1.16],[.72,-.37],[.32,.1]],u=Xh(d),p=[];for(let C of[-1,1]){let N=new X(u,s);N.position.set(-.55,-.72,C*.8),N.rotation.y=C*.3,N.rotation.x=C*.22,N.rotation.z=-.85,N.renderOrder=6,e.add(N);let O=new X(Yh(d,[[[.12,0],[.5,-.5],[.92,-1.02]],[[.2,0],[.42,-.28],[.66,-.6]]]),o);O.position.z=.004,O.renderOrder=7,O.castShadow=!1,N.add(O),p.push(N)}let g=[[0,0],[.12,.26],[.34,.58],[.46,.66],[.42,.34],[.4,0]],m=new X(Xh(g),s);m.position.set(.5,.86,0),m.renderOrder=6,e.add(m);let y=new X(Yh(g,[[[.04,.02],[.2,.3],[.42,.58]]]),o);y.position.z=.004,y.renderOrder=7,y.castShadow=!1,m.add(y);let x=Pt(8844031,1.35);for(let[C,N]of[[-2.25,.48],[-1.5,1.16],[1.15,.8]]){let O=new X(new gt(N,.018,5,44),x);O.rotation.y=Math.PI/2,O.position.x=C,O.scale.y=.82,e.add(O)}let v=[];for(let C of[Math.PI,Math.PI-.32,Math.PI+.32,Math.PI-.62,Math.PI+.62]){let N=[];for(let B=0;B<=28;B++){let q=-2.35+4.3*B/28;N.push(qh(q,C,1.012))}let O=new An(N,!1,"catmullrom",.2);v.push(new Vn(O,48,.012,4,!1))}for(let C of[-2.55,-.65,.2,.9,1.55,1.95]){let N=Math.max(.12,Zh(C)*1.018),O=new gt(N,.011,5,40);O.rotateY(Math.PI/2),O.scale(1,.82,1),O.translate(C,0,0),v.push(O)}for(let C of[-2.15,-1.75,-1.35,-.95,-.55,-.15,1.2,1.55,1.9]){let N=Zh(C)*1.012,O=$n((C+2.85)/5.2,0,1),B=N*.74-.06*Math.sin(Math.PI*O),q=new be(.3,.05,.42);q.rotateZ(Math.atan2(qh(C+.15,0,1.012).y-qh(C-.15,0,1.012).y,.3)),q.translate(C,B+.035,0),v.push(q)}for(let C of[-2.45,1.95]){let N=Zh(C)*1.2,O=new gt(N,.012,5,44);O.rotateY(Math.PI/2),O.scale(1,.84,1),O.translate(C,0,0),v.push(O)}for(let C of[-1,1]){let N=new gt(.135,.016,5,18);N.translate(-1.92,.15,C*1.105),v.push(N)}let M=new X(vn(v,!1),o);M.name="whale-holo-detail",M.renderOrder=7,M.castShadow=!1,M.receiveShadow=!1,e.add(M);let P=new X(new rt(.66,.227),Xs(Br("BIO-SCAN // 08","MASS 42T \xB7 SIGNAL STABLE"),{intensity:1.25,additive:!0,opacity:.82,flicker:.22,scan:.3,seed:118}));P.position.set(-1.25,.62,1.12),P.rotation.y=.18,P.renderOrder=8,P.layers.set(1),P.castShadow=!1,e.add(P);let T=Pt(14679551,5);for(let C of[-1,1]){let N=new X(new ht(.095,12,9),T);N.position.set(-1.92,.15,C*1.08),e.add(N);let O=new An([new _(-2.72,-.06,C*.36),new _(-2.38,-.3,C*.78),new _(-1.8,-.43,C*1),new _(-1.18,-.38,C*1.1)]),B=new X(new Vn(O,20,.018,5,!1),Pt(10483455,2.2));e.add(B)}let R=Qt(2871295,26,.11,{renderOrder:1});R.position.set(.5,.4,-1.2),e.add(R);let w=Qt(5920255,18,.07,{renderOrder:1});w.position.set(1.5,-.6,.5),e.add(w);let I=Dt(808),b=170,E=new Float32Array(b*3);for(let C=0;C<b;C++)E[C*3]=I.range(-20,22),E[C*3+1]=I.range(-9,11),E[C*3+2]=I.range(-7,7);let H=new It;H.setAttribute("position",new qt(E,3));let U=new bo({map:bs(),color:new Ue(7138559),size:.42,sizeAttenuation:!0,transparent:!0,opacity:.8,blending:Tn,depthWrite:!1,toneMapped:!1}),z=new Hs(H,U);return z.position.copy(t),z.layers.set(1),i.add(z),yn((C,N)=>{n.uTime.value=N,e.position.y=t.y+Math.sin(N*.42)*.95+Math.sin(N*.91)*.28,e.position.x=t.x+Math.sin(N*.26)*.8,e.rotation.z=.1+Math.sin(N*.37)*.035,e.rotation.y=.08+Math.sin(N*.22)*.035,a.rotation.z=.22+Math.sin(N*1.15)*.17,a.rotation.y=Math.sin(N*.84)*.12,p[0].rotation.z=-.85+Math.sin(N*1.02)*.12,p[1].rotation.z=-.85-Math.sin(N*1.02+.6)*.12,z.rotation.y=N*.015,z.position.y=t.y+Math.sin(N*.42)*.6,U.opacity=.65+Math.sin(N*1.7)*.12}),{whale:e,holoUniforms:n,tail:a}}function Tb(){if(Bl)return Bl;let i=512,e=128,t=Ft(i,e),n=t.getContext("2d");n.clearRect(0,0,i,e);let s=n.createLinearGradient(0,0,i,0);s.addColorStop(0,"rgba(255,255,255,0.95)"),s.addColorStop(.06,"rgba(255,255,255,0.8)"),s.addColorStop(.28,"rgba(255,255,255,0.3)"),s.addColorStop(.62,"rgba(255,255,255,0.08)"),s.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=s,n.fillRect(0,0,i,e),n.globalCompositeOperation="destination-in";let o=n.createLinearGradient(0,0,0,e);return o.addColorStop(0,"rgba(0,0,0,0)"),o.addColorStop(.3,"rgba(0,0,0,0.8)"),o.addColorStop(.5,"rgba(0,0,0,1)"),o.addColorStop(.7,"rgba(0,0,0,0.8)"),o.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=o,n.fillRect(0,0,i,e),Bl=Gt(t),Bl}function _b(i){let e=new tt,t=new Nt({color:1451582,roughness:.32,metalness:.82}),n=new Nt({color:2833756,roughness:.28,metalness:.85}),s=new Nt({color:662579,roughness:.08,metalness:.6,emissive:new Ue(i),emissiveIntensity:.7}),o=Pt(i,4.5),r=Pt(i,2.2),a=new X(new Ne(4.6,.48,1,3,.2),t);a.position.set(-.15,0,0),e.add(a);let c=new X(new ht(.45,16,10),t);c.scale.set(2.1,.72,.94),c.position.set(-2.35,0,0),e.add(c);let l=new X(new ht(.28,14,9),s);l.scale.set(1.65,.7,.82),l.position.set(-.95,.26,0),e.add(l),De(e,t,3.4,.06,.2,-.05,.255,0);for(let C of[-1,1]){De(e,n,3.5,.05,.05,-.1,.08,C*.505);for(let N=0;N<3;N++)De(e,n,.26,.026,.03,.7+N*.14,.05,C*.515);De(e,t,.42,.1,.08,-1.45,0,C*.52),De(e,n,.34,.02,.03,-1.45,.045,C*.565)}let h=new X(new gt(.41,.018,5,28),n);h.rotation.y=Math.PI/2,h.scale.y=.76,h.position.x=-2.1,e.add(h);for(let C of[-1.25,-.72]){let N=Math.sqrt(Math.max(0,1-Math.pow((C+.95)/.462,2))),O=.28*.82*N,B=.28*.7*N,q=[];for(let F=0;F<=10;F++){let oe=-Math.PI/2+Math.PI*F/10;q.push(new _(C,.26+B*Math.cos(oe),O*Math.sin(oe)))}Wu(e,n,q,.018,5,14,!1)}{let C=[];for(let N=0;N<=8;N++){let O=-1.36+.8*N/8,B=Math.sqrt(Math.max(0,1-Math.pow((O+.95)/.462,2)));C.push(new _(O,.26+.196*B,0))}Wu(e,n,C,.016,5,16,!1)}let f=new Ni;f.moveTo(-1.15,.35),f.lineTo(-.35,3.1),f.lineTo(1.85,2.75),f.lineTo(1.25,.35),f.closePath();let d=new _o(f,{depth:.06,bevelEnabled:!0,bevelSegments:1,bevelSize:.012,bevelThickness:.012,curveSegments:1});d.translate(0,0,-.03);let u=new Nt({color:1121584,roughness:.34,metalness:.8,side:_t});for(let C of[1,-1]){let N=new X(d,u);N.rotation.x=Math.PI/2,N.scale.y=C,N.position.y=-.06,e.add(N);for(let q of[1,1.7,2.4]){let F=-1.15+(q-.35)*.29090909090909095,oe=1.25+(q-.35)*(.6/2.4);De(e,n,oe-F-.12,.028,.055,(F+oe)/2,-.012,C*q)}De(e,n,.07,.035,2.864,-.75,-.012,C*1.725,0,C*.283,0),De(e,t,.05,.03,2.474,1.55,-.012,C*1.55,0,C*.245,0);let O=new X(new be(2.1,.035,.07),r);O.position.set(.15,-.008,C*2.9),O.rotation.y=C*-.25,e.add(O),De(e,n,.16,.05,.14,.75,0,C*2.92);let B=Qt(C>0?16724804:4521881,.95,.8);B.position.set(.75,.03,C*2.96),e.add(B)}let p=new Ni;p.moveTo(1.15,.25),p.lineTo(1.9,.95),p.lineTo(2.1,.28),p.closePath();let g=new _o(p,{depth:.05,bevelEnabled:!0,bevelSegments:1,bevelSize:.01,bevelThickness:.01,curveSegments:1});g.translate(0,0,-.025);let m=new X(g,u);m.position.set(.1,.15,0),e.add(m),De(e,n,1.03,.045,.06,1.625,.75,0,0,0,.75),De(e,t,.85,.07,.12,1.65,.36,0);let y=new Xe(.21,.24,1.65,12);y.rotateZ(Math.PI/2);let x=new Xe(.16,.2,.18,14);x.rotateZ(Math.PI/2);let v=new gt(.225,.022,6,18);v.rotateY(Math.PI/2);let M=new gt(.195,.024,6,18);M.rotateY(Math.PI/2);let P=new Xe(.18,.2,.06,14);P.rotateZ(Math.PI/2);let T=[];for(let C of[-1,1]){let N=new X(y,n);N.position.set(1.5,-.07,C*.85),e.add(N);let O=new X(x,o);O.position.set(2.42,-.07,C*.85),e.add(O);let B=new X(v,n);B.position.set(.69,-.07,C*.85),e.add(B);let q=new X(P,t);q.position.set(.665,-.07,C*.85),e.add(q);let F=new X(M,n);F.position.set(2.52,-.07,C*.85),e.add(F);for(let k=0;k<3;k++)De(e,n,.14,.022,.16,1.02+k*.14,.145,C*.85);De(e,n,.95,.17,.2,1.3,.2,C*.85),De(e,n,1,.05,.26,1.3,.155,C*.85);let oe=Qt(i,2.7,.9);oe.position.set(2.75,-.07,C*.85),e.add(oe),T.push(oe)}for(let C of[-1,1]){De(e,n,1.15,.05,.07,-.05,-.34,C*.28),De(e,n,.22,.05,.07,-.63,-.315,C*.28,0,0,-.35),De(e,n,.22,.05,.07,.53,-.315,C*.28,0,0,.35);for(let N of[-.32,.22])De(e,n,.05,.14,.05,N,-.285,C*.28)}De(e,t,.56,.16,.3,-.5,-.31,0);let R=new X(new ht(.075,10,7),o);R.scale.y=.6,R.position.set(-.5,-.4,0),e.add(R),De(e,n,.22,.05,.18,.9,.27,0),De(e,t,.04,.36,.12,.9,.44,0),De(e,r,.05,.035,.05,.9,.63,0);let w=new X(new Xe(.012,.018,.42,5),n);w.position.set(-1.55,.45,-.15),w.rotation.z=.18,e.add(w);let I=Qt(16724804,1.3,.8);I.position.set(2,.34,0),e.add(I);let b=new St({map:Tb(),color:new Ue(i).multiplyScalar(1.7),transparent:!0,opacity:.72,blending:Tn,depthWrite:!1,side:_t,toneMapped:!1,fog:!1}),E=30,H=new rt(E,3.2),U=new X(H,b);U.position.set(2.55+E/2,-.05,0),U.layers.set(1),U.userData.trail=!0,U.userData.noBounds=!0,e.add(U);let z=new X(H,b);return z.rotation.x=Math.PI/2,z.position.set(2.55+E/2,-.07,0),z.layers.set(1),z.userData.trail=!0,z.userData.noBounds=!0,e.add(z),On(e,{name:"craft"}),e.scale.setScalar(.82),{group:e,glowSprites:T,trailMat:b}}function wb(i){let e=Dt(9917),n=[{start:[-84,71,-92],end:[88,76,-108],speed:25,phase:.12,color:5564671},{start:[91,63,-68],end:[-88,68,-86],speed:21,phase:.58,color:16754250},{start:[-75,88,-150],end:[76,83,-162],speed:24,phase:.38,color:6744319},{start:[10,60,-54],end:[96,72,-126],speed:18,phase:.72,color:16734158},{start:[-104,59,-154],end:[-18,68,-68],speed:17,phase:.84,color:16756826},{start:[89,79,-146],end:[8,71,-62],speed:16,phase:.24,color:6220287}].map(s=>{let{group:o,glowSprites:r,trailMat:a}=_b(s.color);Lo(o,1),i.add(o);let c=new _(...s.start),l=new _(...s.end);return{cfg:s,group:o,glowSprites:r,trailMat:a,start:c,end:l}});return yn((s,o)=>{for(let r of n){let{cfg:a,group:c,start:l,end:h}=r,f=l.distanceTo(h),d=((a.phase+o*a.speed/f)%1+1)%1;c.position.lerpVectors(l,h,d);let u=h.x-l.x,p=h.z-l.z;c.rotation.y=Math.atan2(p,-u),c.rotation.z=Math.sin(o*.5+a.phase*8)*.1,c.position.y+=Math.sin(o*.9+a.phase*12)*.3;let g=.86+.14*Math.sin(o*26+a.phase*30)*Math.sin(o*7.3+a.phase);for(let m of r.glowSprites)m.material.opacity=.72+.2*g;r.trailMat.opacity=.56+.16*g}}),n}function Zu(i){let e=new tt;e.name="transit",i.add(e);let t=bb(e),n=Mb(e),s=Sb(e),o=wb(e);return{group:e,guideway:t,bridge:n,whale:s,flyers:o}}var mb,Xu,OE,Hl,HE,zE,Vu,Wh,BE,kE,FE,GE,Bl,Ku=bt(()=>{Ct();Oo();Ho();Ui();kr();ko();mb=new _(0,0,1),Xu=new _(0,1,0),OE=new _(1,0,0),Hl=new _,HE=new _,zE=new _,Vu=new _,Wh=new _,BE=new _,kE=new _,FE=new _n,GE=new nt;Bl=null});function Wt(i,e=.6,t=.15){let n=`${i}:${e}:${t}`;return jh.has(n)||jh.set(n,new Nt({color:i,roughness:e,metalness:t})),jh.get(n)}function Rb(i){return Qh.has(i)||Qh.set(i,new Nt({color:i,roughness:.78,metalness:.08,side:_t})),Qh.get(i)}function Ab(){if(Fl)return Fl;let i=Ft(128,128),e=i.getContext("2d"),t=e.createRadialGradient(64,64,4,64,64,64);return t.addColorStop(0,"rgba(0,0,0,0.8)"),t.addColorStop(.45,"rgba(0,0,0,0.5)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),Fl=Gt(i),Fl}function $h(i,e,t,n,s,o,r=0,a=.62){let c=new tt;c.position.set(e,t,n),c.rotation.y=r;let l=new rt(s,o),h=new St({map:Ab(),color:0,transparent:!0,opacity:a,depthWrite:!1,toneMapped:!1}),f=new X(l,h);return f.rotation.x=-Math.PI/2,f.layers.set(1),c.add(f),c.layers.set(1),i.add(c),c}function $t(i,e,t,n,s=10){let r=new _().subVectors(e,i).length(),a=new X(new Xe(t,t,r,s),n);return Ys(a,i,e),a}function ji(i,e,t,n,s,o,r,a=10){ef.subVectors(t,e),Ju.copy(e).addScaledVector(ef,n);let c=new X(new gt(s,o,4,a),r);return c.position.copy(Ju),c.quaternion.setFromUnitVectors(Qu,ef.normalize()),i.add(c),c}function Ts(i,e,t,n,s=10,o=5){let r=new An(e),a=new X(new Vn(r,s,t,o,!1),n);return i.add(a),a}function ju(i={}){let{hero:e=!1,bodyColor:t=1057085,accent:n=pe.cyan,rider:s=e,deliveryBox:o=e,kickstand:r=!1,kickstandLean:a=0}=i,c=new tt,l=[],h=Wt(329483,.86,.02),f=new Nt({color:2898510,roughness:.26,metalness:.92}),d=new Nt({color:t,roughness:.24,metalness:.72}),u=new Nt({color:659739,roughness:.34,metalness:.64}),p=new Nt({color:1910840,roughness:.42,metalness:.82}),g=new Nt({color:10071494,roughness:.18,metalness:.96}),m=new Nt({color:461586,roughness:.68,metalness:.08}),y=Pt(n,3.2),x=Pt(16720436,e?4.2:1.6),v=Pt(16753980,e?2.8:.9),M=Pt(15924223,e?4.5:.8),P=Pt(n,2.8),T=Wt(1186341,.42,.82),R=Wt(791065,.84,.03),w=Wt(8293276,.28,.92),I=Wt(1581617,.62,.12),b=Wt(1778994,.52,.78),E=Wt(659479,.62,.1),H=Wt(791067,.52,.42),U=Wt(10465989,.4,.3),z=new St({color:7723519,toneMapped:!1,side:_t}),C=(S,$=0,le=0,te=0,ee=0,Ie=0,_e=0)=>{let L=S.isMesh?S:new X(S,u);return L.position.set($,le,te),L.rotation.set(ee,Ie,_e),c.add(L),L},N=(S,$=.23,le=!1)=>{let te=new tt,ee=new X(new gt(S*.7,S*.3,14,32),h);ee.rotation.y=Math.PI/2,ee.scale.z=$/.26,te.add(ee);let Ie=new gt(S*.86,S*.028,5,26);for(let He of[-1,1]){let Ce=new X(Ie,R);Ce.rotation.y=Math.PI/2,Ce.position.x=He*$*.4,te.add(Ce)}let _e=new be($*.52,S*.05,S*.12),L=14;for(let He=0;He<L;He++){let Ce=He/L*Hi,st=new X(_e,R);st.position.set(0,Math.cos(Ce)*S*.982,Math.sin(Ce)*S*.982),st.rotation.x=Ce,te.add(st)}let A=new X(new Xe(S*.42,S*.42,$*.66,24,1,!0),f);A.rotation.z=Math.PI/2,te.add(A);let Z=new gt(S*.42,S*.025,5,26);for(let He of[-1,1]){let Ce=new X(Z,f);Ce.rotation.y=Math.PI/2,Ce.position.x=He*$*.33,te.add(Ce)}let ce=new X(new Xe(S*.17,S*.17,$*.5,14),f);ce.rotation.z=Math.PI/2,te.add(ce);let ve=new X(new Xe(S*.085,S*.085,$*.66,10),g);ve.rotation.z=Math.PI/2,te.add(ve);let he=new X(new Xe(S*.05,S*.05,$+.16,8),T);he.rotation.z=Math.PI/2,te.add(he);let we=new Xe(S*.085,S*.085,.03,6);for(let He of[-1,1]){let Ce=new X(we,g);Ce.rotation.z=Math.PI/2,Ce.position.x=He*($*.5+.06),te.add(Ce)}let Te=new be(.044,S*.36,.034);for(let He=0;He<5;He++){let Ce=new X(Te,f);Ce.position.y=S*.28,Ce.rotation.x=He/5*Math.PI,te.add(Ce)}let G=new be(.028,S*.3,.026);for(let He=0;He<5;He++){let Ce=new X(G,T);Ce.position.y=S*.28,Ce.rotation.x=He/5*Math.PI+Math.PI/5,te.add(Ce)}let ue=$*.28,ne=new X(new Xe(S*.32,S*.32,.012,26),w);ne.rotation.z=Math.PI/2,ne.position.x=ue,te.add(ne);let Re=new X(new gt(S*.325,S*.016,4,26),w);Re.rotation.y=Math.PI/2,Re.position.x=ue,te.add(Re);let Ye=new X(new gt(S*.18,S*.026,4,18),f);if(Ye.rotation.y=Math.PI/2,Ye.position.x=ue,te.add(Ye),le){let He=new X(new Xe(S*.26,S*.26,.022,20),w);He.rotation.z=Math.PI/2,He.position.x=-$*.26,te.add(He)}return On(te,{name:"bike-wheel"}),te},O=N(.43,.27,!0);O.position.set(0,.43,.58),c.add(O),l.push(O);let B=N(.415,.2);B.position.set(0,.415,-.86),c.add(B),l.push(B);let q=(S,$,le,te)=>{let ee=te*.28+.012,Ie=S+le*.24,_e=$-le*.19;C(new Ne(.06,.13,.09,1,.02),ee,Ie,_e,.62).material=f,C(new be(.066,.025,.06),ee,Ie+.04,_e).material=y,C(new Xe(.016,.016,.075,8),ee,Ie-.045,_e+.01,0,0,Math.PI/2).material=g};q(.43,.58,.43,.27),q(.415,-.86,.415,.2);let F=C(new be(.075,.11,1.05),-.19,.52,.25),oe=C(new be(.075,.11,1.05),.19,.52,.25);F.rotation.x=.09,oe.rotation.x=.09,C(new be(.08,.08,.95),-.25,.5,.14),C(new Xe(.025,.025,.95,8),-.28,.48,.3,Math.PI/2),C(new Xe(.017,.017,.86,6),-.29,.61,.17,Math.PI/2).material=T,C(new Ne(.04,.055,.74,1,.018),-.295,.555,.34).material=T,C(new Ne(.09,.1,.12,1,.02),-.255,.53,.79).material=T;for(let S of[-1,1])C(new Xe(.07,.07,.035,12),S*.235,.525,.22,0,0,Math.PI/2).material=T,C(new be(.04,.045,.16),S*.22,.52,.72).material=T;let k=new X(new Ne(.48,.44,.58,3,.1),p);C(k,0,.7,-.06);for(let S of[-1,1]){let $=new X(new Xe(.16,.18,.06,18),g);C($,S*.265,.7,-.02,0,0,Math.PI/2);let le=new X(new Xe(.055,.055,.07,10),f);C(le,S*.305,.7,-.02,0,0,Math.PI/2)}C(new be(.38,.34,.16),0,.86,.33,-.35),C(new be(.1,.58,.12),0,.72,-.5,.28),C(new be(.44,.09,.5),0,.51,-.22);for(let S=0;S<5;S++)C(new be(.52,.018,.36),0,.545+S*.065,-.02).material=b;for(let S of[-1,1]){for(let[$,le]of[[.56,-.27],[.56,.15],[.84,-.27],[.84,.15]])C(new Xe(.02,.02,.04,6),S*.268,$,le,0,0,Math.PI/2).material=g;for(let $=0;$<3;$++){let le=.4+$/3*Hi;C(new Xe(.016,.016,.03,6),S*.302,.7+Math.cos(le)*.11,-.02+Math.sin(le)*.11,0,0,Math.PI/2).material=g}}C(new Xe(.03,.03,.04,8),0,.47,.12).material=g,C(new be(.36,.28,.06),0,.78,-.6,.16);for(let S=0;S<3;S++)C(new be(.3,.03,.02),0,.7+S*.075,-.635,.16).material=y;for(let S=0;S<5;S++)C(new be(.014,.22,.012),-.12+S*.06,.78,-.629,.16).material=T;for(let S of[-1,1])C(new Ne(.06,.3,.34,1,.025),S*.215,.8,-.55,.16).material=d,C(new be(.012,.06,.2),S*.249,.84,-.55,.16).material=y;let ae=new X(new ht(.35,26,16),d);C(ae,0,1.03,-.22,0,0,0),ae.scale.set(1,.82,1.68),C(new X(new Xe(.065,.065,.035,14),f),0,1.327,-.28),C(new gt(.075,.013,5,18),0,1.328,-.28,Math.PI/2),C(new be(.03,.022,.06),.075,1.332,-.28).material=g;for(let S of[-1,1])C(new be(.018,.06,.74),S*.29,1.03,-.25,.08,0,S*-.22).material=y;Ts(c,[new _(0,1.232,-.65),new _(0,1.3,-.45),new _(0,1.322,-.28),new _(0,1.315,-.08),new _(0,1.278,.1),new _(0,1.247,.18)],.02,I,12,5);for(let S of[-1,1])C(new Ne(.05,.12,.2,1,.022),S*.3,.925,.06).material=I;let W=new X(new Ne(.39,.14,.7,3,.07),m);C(W,0,1.11,.3);let j=new X(new Ne(.32,.21,.52,3,.08),d);C(j,0,1.06,.7,-.1),C(new X(new Ne(.29,.07,.5,2,.03),h),0,.86,.72,.06);for(let S of[-1,1])C(new be(.01,.045,.62),S*.197,1.105,.3).material=I,C(new be(.012,.07,.16),S*.163,1.058,.78,-.1).material=T;C(new be(.4,.016,.05),0,1.186,.34).material=I,C(new be(.24,.013,.07),0,.956,.88,-.1).material=y,C(new Ne(.31,.09,.055,1,.022),0,1.11,.955).material=T,C(new be(.27,.055,.045),0,1.11,.985).material=x;for(let S of[-1,1])C(new ht(.035,10,8),S*.32,1.02,.93).material=v,C(new Ne(.06,.06,.07,1,.02),S*.32,1.02,.9).material=H,C(new be(.05,.035,.05),S*.2,.93,.98).material=f,c.add($t(new _(S*.27,1.035,.955),new _(S*.31,1.025,.925),.01,T,6));let me=new St({map:Au(),toneMapped:!1,color:new Ue(.92,.92,.92),side:_t}),Q=C(new Ne(.39,.2,.022,1,.025),0,.842,.992,-.12);Q.material=T;let Ae=C(new rt(.34,.17),0,.838,1.015,-.12);Ae.material=me,C(new be(.37,.045,.045),0,.935,.995,.08);for(let S of[-1,1])C(new Xe(.012,.012,.02,6),S*.14,.87,1.025,Math.PI/2).material=g;if(e){let S=Qt(16720436,1.4,.6);S.position.set(0,1.1,1.05),c.add(S)}c.add($t(new _(.18,.58,.05),new _(.29,.5,.55),.055,f)),c.add($t(new _(.29,.5,.55),new _(.33,.56,1),.075,f)),c.add($t(new _(.33,.56,1),new _(.335,.575,1.12),.09,g)),c.add($t(new _(-.18,.56,.08),new _(-.27,.52,.95),.045,f));let re=C(new ms(.074,16),.336,.575,1.125,0,0,0);re.material=Wt(132104,.9,.1);{let S=new _(.29,.5,.55),$=new _(.33,.56,1),le=new _(.335,.575,1.12);ji(c,S,$,.12,.083,.011,T,14),ji(c,S,$,.88,.085,.011,T,14),ji(c,$,le,.6,.099,.012,g,14),C(new Ne(.09,.02,.34,1,.01),.372,.645,.77,-.13).material=T;for(let te of[.65,.89])C(new be(.03,.04,.035),.36,.615,te).material=T;C(new Ne(.03,.16,.05,1,.012),.315,.68,.86).material=T}for(let S of[-1,1])C(new Xe(.025,.025,.2,8),S*.34,.415,.18,0,0,Math.PI/2),C(new Ne(.045,.15,.13,1,.02),S*.25,.395,.175).material=T,C(new Ne(.02,.1,.16,1,.01),S*.3,.48,.18).material=T,C(new Xe(.03,.03,.035,8),S*.442,.415,.18,0,0,Math.PI/2).material=h,c.add($t(new _(S*.32,.39,.09),new _(S*.42,.33,.015),.011,g,6)),C(new Xe(.018,.018,.055,8),S*.425,.33,.012,0,0,Math.PI/2).material=h;for(let S of[-1,1]){c.add($t(new _(S*.13,1,-.65),new _(S*.13,.44,-.86),.038,g)),c.add($t(new _(S*.13,.72,-.75),new _(S*.13,.38,-.87),.052,f));let $=new _(S*.13,1,-.65),le=new _(S*.13,.44,-.86);ji(c,$,le,.33,.054,.014,T,12),ji(c,$,le,.42,.056,.018,h,12),C(new Xe(.04,.04,.035,10),S*.13,1.015,-.644).material=g,C(new Ne(.07,.08,.1,1,.02),S*.155,.42,-.86).material=T,C(new Xe(.028,.028,.03,8),S*.19,.42,-.86,0,0,Math.PI/2).material=g,c.add($t(new _(S*.14,.64,-.79),new _(S*.155,.84,-.61),.011,T,6))}C(new X(new Ne(.32,.08,.58,2,.06),d),0,.86,-.84,.08),C(new be(.2,.012,.06),0,.92,-1.05,.08).material=y,C(new Ne(.34,.05,.11,1,.02),0,.985,-.662,-.36).material=u,C(new Ne(.34,.055,.12,1,.02),0,.815,-.718,-.36).material=u,c.add($t(new _(0,.83,-.71),new _(0,.99,-.658),.062,T,12));for(let S of[-1,1])C(new Xe(.017,.017,.045,6),S*.17,.985,-.662,0,0,Math.PI/2).material=g,C(new Xe(.017,.017,.045,6),S*.17,.815,-.718,0,0,Math.PI/2).material=g;C(new X(new Ne(.4,.44,.28,3,.1),d),0,1.06,-.82,.22),C(new be(.28,.08,.05),0,1.22,-.93,.25).material=y;let ye=C(new ht(.105,16,10),0,1.02,-1,0,0,0);ye.scale.set(1.1,1,.62),ye.material=M,C(new gt(.113,.018,5,22),0,1.02,-.997).material=T;for(let S of[-1,1])C(new ht(.026,8,6),S*.207,1.05,-.9).material=v,C(new Ne(.03,.05,.06,1,.012),S*.2,1.05,-.875).material=H;if(e){let S=Qt(15202559,1.9,.7);S.position.set(0,1.02,-1.08),c.add(S)}c.add($t(new _(-.4,1.28,-.79),new _(.4,1.28,-.79),.025,f));for(let S of[-1,1])c.add($t(new _(S*.28,1.28,-.8),new _(S*.4,1.31,-.79),.036,h)),c.add($t(new _(S*.34,1.3,-.8),new _(S*.46,1.42,-.8),.014,f)),C(new X(new Ne(.15,.085,.035,2,.03),u),S*.46,1.45,-.81,0,S*.18,0),C(new rt(.115,.055),S*.46,1.45,-.79,0,0,0).material=z,C(new Xe(.034,.034,.04,10),S*.425,1.285,-.79,0,0,Math.PI/2).material=g,c.add($t(new _(S*.3,1.285,-.765),new _(S*.43,1.26,-.72),.009,g,6)),C(new ht(.014,6,5),S*.43,1.26,-.72).material=g,C(new Ne(.055,.055,.08,1,.02),S*.3,1.315,-.755).material=T,C(new Xe(.03,.03,.035,10),S*.3,1.35,-.755).material=h,C(new ht(.024,6,5),S*.34,1.3,-.8).material=T,c.add($t(new _(S*.12,1.12,-.72),new _(S*.17,1.275,-.78),.022,T,8)),Ts(c,[new _(S*.29,1.25,-.79),new _(S*.27,1.2,-.87),new _(S*.18,1.14,-.9),new _(S*.12,1.08,-.92)],.007,E,10,4);C(new be(.24,.035,.12),0,1.35,-.78,-.35),C(new be(.18,.012,.075),0,1.376,-.783,-.35).material=Pt(6940159,1.6);let Se=new ai({color:7125224,roughness:.08,metalness:.2,transparent:!0,opacity:.26,side:_t,depthWrite:!1});C(new X(new rt(.42,.42),Se),0,1.38,-.93,-.38);for(let S of[-1,1])C(new be(.035,.04,.03),S*.17,1.2,-.87,-.38).material=T;if(C(new be(.36,.045,.85),0,.27,.15).material=P,C(new be(.1,.035,.6),.32,.34,.12).material=P,o){let S=Uh("rear"),$=Uh("side"),le=new Nt({map:S,emissiveMap:S,emissive:16777215,emissiveIntensity:.42,roughness:.58,metalness:.1}),te=new Nt({map:$,emissiveMap:$,emissive:16777215,emissiveIntensity:.36,roughness:.6,metalness:.1}),ee=[te,te,u,u,le,te],Ie=new be(.82,.74,.72),_e=new X(Ie,ee);C(_e,0,1.62,.69,-.02,0,0);for(let L of[-1,1])for(let A of[-1,1]){C(new Ne(.05,.78,.05,1,.02),L*.41,1.62,.69+A*.36).material=u;for(let Z of[-1,1])C(new Ne(.075,.075,.075,1,.02),L*.402,1.62+Z*.368,.69+A*.352).material=T}C(new Ne(.85,.045,.75,1,.02),0,1.988,.69).material=u;for(let L of[-1,1])C(new Xe(.022,.022,.12,8),L*.22,1.995,1.045,0,0,Math.PI/2).material=g,C(new Ne(.05,.1,.03,1,.012),L*.27,1.86,1.052).material=T,C(new be(.06,.035,.018),L*.27,1.86,1.07).material=g,C(new be(.012,.04,.72),L*.421,1.29,.69).material=U;C(new be(.84,.04,.012),0,1.29,1.056).material=U,C(new be(.76,.055,.62),0,1.22,.62);for(let L of[-1,1]){C(new be(.04,.12,.72),L*.3,1.14,.67).material=T,c.add($t(new _(L*.3,1.2,.96),new _(L*.24,1.08,.8),.012,T,6));for(let A of[.42,.4+.5])C(new Xe(.034,.034,.028,10),L*.32,1.258,A).material=h}C(new be(.82,.045,.04),0,1.25,.98).material=T}else{C(new Ne(.34,.035,.36,1,.015),0,1.02,.82).material=u,C(new be(.12,.025,.012),0,1.04,1.005).material=x;for(let S of[-1,1])c.add($t(new _(S*.14,1.02,.78),new _(S*.2,.98,.62),.01,T,6))}for(let S of[-1,1])c.add($t(new _(S*.17,1.11,.5),new _(S*.19,1.17,.86),.012,T,8));c.add($t(new _(-.19,1.17,.86),new _(.19,1.17,.86),.012,T,8));let K=new X(new gt(.48,.04,5,16,Math.PI*.7),u);K.position.set(0,.43,.58),K.rotation.set(.12*Math.PI,Math.PI/2,0),c.add(K),C(new Ne(.28,.045,.09,1,.02),0,.605,.14,.9).material=T;for(let S of[-1,1])c.add($t(new _(S*.14,.6,.16),new _(S*.19,.54,.32),.012,T,6));if(s){let S=Wt(527638,.58,.18),$=Wt(461586,.8,.06),le=Wt(329999,.65,.1),te=Wt(263948,.55,.16),ee=new Nt({color:529446,roughness:.2,metalness:.7}),Ie=new ai({color:397340,roughness:.06,metalness:.7,clearcoat:1}),_e=new _(0,1.3,.12),L=new _(0,1.8,-.14),A=new _().subVectors(L,_e),Z=A.length();A.normalize();let ce=zr(_e,L,.225,S,12);c.add(ce);for(let[we,Te]of[[.38,n],[.62,16777215]]){let G=new X(new gt(.233,.011,5,24),Pt(Te,we>.5?1.1:2.2));G.position.copy(_e).addScaledVector(A,Z*we),G.quaternion.setFromUnitVectors(Qu,A),c.add(G)}C(new Xe(.09,.1,.16,12),0,1.88,-.16).material=S,C(new X(new ht(.235,24,18),ee),0,2.05,-.2).scale.set(.95,1.02,1.05),C(new X(new ht(.238,18,12,Math.PI*.58,Math.PI*.84,Math.PI*.34,Math.PI*.25),Ie),0,2.05,-.2).scale.set(.95,1.02,1.05),C(new be(.24,.032,.022),0,2.075,.036).material=Pt(n,2.6),C(new be(.065,.11,.02),.08,2,.076,.25).material=Pt(n,1.9),C(new be(.065,.11,.02),-.08,2,.076,.25).material=Pt(n,1.9);for(let[we,Te,G]of[[-.08,2.22,.02],[0,2.235,.06],[.08,2.22,.02]])C(new Ne(.045,.018,.1,1,.009),we,Te,G,.3).material=b;C(new Ne(.205,.07,.09,1,.025),0,1.9,-.33).material=T;for(let we of[-1,1])C(new Ne(.052,.085,.1,1,.018),we*.225,2.01,-.18).material=T;C(new Xe(.007,.007,.22,6),.24,2.17,-.17,0,0,.12).material=T,C(new ht(.014,6,5),.253,2.28,-.17).material=y,Ts(c,[new _(0,1.33,-.055),new _(0,1.55,-.205),new _(0,1.75,-.295)],.0075,I,10,4),C(new Ne(.105,.085,.05,1,.02),.13,1.43,-.175,.25).material=I;for(let we of[-1,1]){let Te=new _(we*.24,1.75,-.1),G=new _(we*.33,1.52,-.39),ue=new _(we*.38,1.29,-.78);c.add(zr(Te,G,.078,S,8)),c.add(zr(G,ue,.066,S,8));let ne=C(new ht(.07,10,8),ue.x,ue.y,ue.z);ne.material=le,ne.scale.set(1.05,.85,1.25),C(new Ne(.17,.085,.185,1,.035),we*.235,1.755,-.105,.05,0,we*.06).material=I,C(new ht(.086,10,8),G.x,G.y,G.z).material=I,ji(c,Te,G,.9,.079,.011,I,10),ji(c,G,ue,.88,.069,.011,I,10),ji(c,G,ue,.97,.071,.006,U,12)}for(let we of[-1,1]){let Te=new _(we*.16,1.28,.12),G=new _(we*.32,.93,-.14),ue=new _(we*.33,.57,.12);c.add(zr(Te,G,.105,$,8)),c.add(zr(G,ue,.082,$,8));let ne=C(new X(new Ne(.14,.12,.31,2,.045),te),we*.34,.5,.17,.08);ne.rotation.y=we*.12,C(new ht(.098,10,8),G.x,G.y,G.z).material=$,C(new Ne(.135,.09,.16,1,.03),we*.32,.945,-.2,.32).material=I,C(new Ne(.15,.032,.33,1,.015),we*.34,.456,.17,0,we*.12,0).material=h,C(new Ne(.143,.065,.075,1,.02),we*.34,.48,.305,0,we*.12,0).material=I,C(new Ne(.13,.055,.075,1,.02),we*.34,.48,.045,0,we*.12,0).material=I}C(new gt(.19,.035,6,20,Math.PI),0,1.83,-.15,.5,0,0).material=S}if(e){let S=new Gs(n,18,5.5,2);S.position.set(0,.38,.25),c.add(S);let $=new Gs(16720952,10,4.5,2);$.position.set(0,1.12,1.08),c.add($)}if(r){let S=Wt(1779255,.4,.8),$=.44,le=.26,te=a||0,ee=.43*(1-Math.cos(te)),Ie=-($*Math.sin(te)+ee)/Math.cos(te),_e=new _(.145,.445,.2),L=new _($,Ie+.022,le);C(new Ne(.075,.12,.11,1,.025),.115,.47,.2).material=T,C(new Xe(.034,.034,.095,10),.17,.44,.208,0,0,Math.PI/2).material=S,c.add($t(_e,L,.022,S,8)),c.add($t(_e.clone().lerp(L,.62),L,.015,g,8));for(let A=0;A<5;A++)ji(c,_e,L,.1+A*.055,.029,.006,g,10);C(new Ne(.13,.03,.2,1,.012),$,Ie+.015,le,0,0,-te).material=h,C(new be(.1,.012,.16),$,Ie+.036,le,0,0,-te).material=S,C(new Ne(.035,.03,.07,1,.01),$+.075,Ie+.014,le,0,0,-te).material=S}return e&&(Ss(O),Ss(B)),On(c,{name:"bike-static"}),c.name=e?"courier-bike":"parked-bike",c.userData.wheels=l,c.userData.hero=e,c.userData.baseY=.015,c}function Cb(i,e,t){let n=i.userData.baseY??.015;i.position.y=n+Math.sin(t*2.1)*.011+Math.sin(t*5.3)*.004,i.rotation.z=Math.sin(t*1.15)*.006,i.rotation.x=Math.sin(t*.8)*.004;for(let s of i.userData.wheels)s.rotation.x-=e*2.6}function Pb(i){let e=ju({hero:!0,bodyColor:1124422,accent:pe.cyan});e.position.set(2,.015,28),i.add(e),$h(i,2,.027,28.05,2.4,4.2,0,.72),$h(i,2,.031,26.65,1.1,1.4,0,.22);let t=[{x:-19.2,z:-.35,rot:1.05,lean:.11,color:2693944,accent:pe.pink},{x:-22.7,z:-11.8,rot:2.2,lean:.12,color:1062216,accent:pe.cyan},{x:19.45,z:-2,rot:-.85,lean:-.1,color:2824480,accent:pe.amber},{x:21.9,z:-15.2,rot:2.55,lean:.11,color:1122108,accent:pe.violet}];for(let n of t){let s=ju({hero:!1,rider:!1,deliveryBox:!1,kickstand:!0,kickstandLean:n.lean,bodyColor:n.color,accent:n.accent});s.position.set(n.x,.165,n.z),s.rotation.y=n.rot,s.rotation.z=n.lean,s.scale.setScalar(.94),i.add(s),$h(i,n.x,.172,n.z,1.5,2.5,n.rot,.42)}return yn((n,s)=>Cb(e,n,s)),{hero:e,parked:t}}function Lb(i,e={}){let t=new tt,n=e.radius??i.range(.6,.7),s=e.tint??new Ue(i.pick(Db)),o=e.clear??!0,r=e.colored??i.chance(.14),a=Wt(1845045,.32,.86),c=Wt(1713717,.36,.84),l=Wt(462873,.76,.08),h=new X(new Xe(.012,.012,1.12,6),a);h.position.y=1.6,t.add(h);let f=new tt;f.position.y=2.1,t.add(f);let d=r?new ai({color:s,roughness:.28,metalness:.05,transparent:!0,opacity:.52,side:_t,depthWrite:!1,clearcoat:.7,clearcoatRoughness:.15}):new ai({color:13233407,roughness:.05,metalness:.08,transparent:!0,opacity:.2,side:_t,depthWrite:!1,clearcoat:1,clearcoatRoughness:.04,emissive:new Ue(2049384),emissiveIntensity:.55}),u=new ht(n,20,7,0,Hi,0,Math.PI/2),p=new X(u,d);p.scale.y=.56,p.renderOrder=4,f.add(p);let g=[],m=8;for(let U=0;U<m;U++){let z=U/m*Hi;g.push(0,n*.56,0,Math.cos(z)*n,.005,Math.sin(z)*n)}let y=28;for(let U=0;U<y;U++){let z=U/y*Hi,C=(U+1)/y*Hi;g.push(Math.cos(z)*n,.004,Math.sin(z)*n,Math.cos(C)*n,.004,Math.sin(C)*n)}let x=new xo({color:13823999,transparent:!0,opacity:r?.25:.56,depthWrite:!1}),v=new It;v.setAttribute("position",new lt(g,3)),f.add(new el(v,x));let M=n*.56,P=new X(new gt(n,.009,4,40),c);P.rotation.x=Math.PI/2,P.position.y=.006,f.add(P);let T=new ht(.018,6,4);for(let U=0;U<m;U++){let z=U/m*Hi,C=[];for(let O=0;O<=5;O++){let B=O/5*(Math.PI/2);C.push(new _(Math.cos(z)*n*Math.sin(B),M*Math.cos(B),Math.sin(z)*n*Math.sin(B)))}Ts(f,C,.0055,c,8,4);let N=new X(T,c);N.position.set(Math.cos(z)*n,.006,Math.sin(z)*n),f.add(N)}let R=2.1-.29,w=new X(new Xe(.034,.03,.06,12),a);w.position.y=R,t.add(w);let I=new X(new gt(.034,.008,4,14),c);I.rotation.x=Math.PI/2,I.position.y=R+.035,t.add(I);for(let U=0;U<m;U++){let z=U/m*Hi,C=new _(Math.cos(z)*n*.46,M*Math.sqrt(1-.46*.46),Math.sin(z)*n*.46),N=new _(0,R-2.1,0);Ts(f,[N,C],.0035,c,4,3)}let b=new X(new Qn(.025,.13,8),c);b.position.y=M+.075,f.add(b);for(let U of[2.045,1.83]){let z=new X(new Xe(.024,.028,.055,10),a);z.position.y=U,t.add(z)}let E=new X(new Xe(.019,.021,.25,12),l);E.position.y=1.12,t.add(E);for(let U of[1.03,1.08,1.13,1.18,1.23]){let z=new X(new gt(.021,.0035,4,12),c);z.rotation.x=Math.PI/2,z.position.y=U,t.add(z)}let H=Ts(t,[new _(0,1.04,0),new _(0,.995,.015),new _(0,.96,.065),new _(0,.953,.13),new _(0,.98,.18)],.014,l,12,6);return H.name="umbrella-crook",On(t,{name:"umbrella-static"}),t.rotation.z=i.range(-.07,.07),t.rotation.x=i.range(-.04,.04),t.userData.canopyGroup=f,t.userData.baseTilt=t.rotation.z,t}function Nb(i,e={}){let{umbrella:t=e.umbrella??!1,clearUmbrella:n=!0,scale:s=1,longCoat:o=e.longCoat??i.chance(.32),accent:r=e.accent??i.pick([pe.cyan,pe.pink,pe.violet,pe.amber]),coatColor:a=e.coatColor??i.pick(Ib),hood:c=e.hood??i.chance(.28),backpack:l=e.backpack??i.chance(.35),headColor:h=e.headColor??i.pick([1445903,1905938,986125,2431510])}=e,f=new tt,d=new tt;f.add(d);let u=Wt(a,.78,.08),p=Wt(i.pick([396051,659483,855060]),.84,.04),g=Wt(263949,.55,.14),m=Wt(h,.7,.05),y=Pt(r,1.7),x=Wt(329999,.66,.1),v=Wt(725791,.56,.3),M=Wt(7043981,.3,.9),P=Wt(461842,.58,.12),T=Wt(729396,.16,.72),R=.88,w=new tt;w.name="person-body",d.add(w);let I=new X(new jn(.185,.42,10,6),u);I.position.y=1.22,w.add(I);let b=new X(new ht(.118,10,8),u);if(b.position.set(0,1.7,-.01),w.add(b),c){let Se=new X(new ht(.151,14,10,Math.PI*.74,Math.PI*1.52,0,Math.PI*.68),Rb(a));Se.position.set(0,1.705,-.035),Se.scale.set(.96,1.07,1.02),w.add(Se)}w.add(new X(new Xe(.062,.07,.13,10),m).translateX(0).translateY(1.54).translateZ(-.01));let E=new X(new gt(.135,.033,6,18),u);E.rotation.x=Math.PI/2,E.position.set(0,1.57,-.004),w.add(E);let H=new X(new Ne(.148,.078,.062,1,.025),P);H.position.set(0,1.665,.078),w.add(H);let U=new X(new Ne(.178,.032,.028,1,.012),T);U.position.set(0,1.724,.103),w.add(U);let z=new X(new be(.105,.012,.012),M);z.position.set(-.012,1.732,.119),w.add(z);let C=new X(new Xe(.034,.036,.04,10),M);C.rotation.z=Math.PI/2,C.position.set(.115,1.706,0),w.add(C);let N=new X(new Xe(.006,.006,.2,5),M);if(N.position.set(.133,1.815,-.01),N.rotation.z=-.18,w.add(N),o){let Se=new X(new Xe(.195,.3,.58,10,1),u);Se.position.y=.92,w.add(Se);let K=new X(new gt(.3,.012,4,22),v);K.rotation.x=Math.PI/2,K.position.y=.64,w.add(K);let S=new X(new gt(.205,.018,5,22),v);S.rotation.x=Math.PI/2,S.position.y=1.185,w.add(S);let $=new X(new Ne(.065,.05,.025,1,.012),M);$.position.set(0,1.185,.206),w.add($),Ts(w,[new _(0,1.17,.195),new _(0,.94,.243),new _(0,.68,.297)],.008,v,10,4);for(let le of[-1,1]){let te=new X(new Ne(.11,.095,.026,1,.02),v);te.position.set(le*.125,.925,.219),w.add(te)}}Ts(w,[new _(0,1.445,.168),new _(0,1.26,.184),new _(0,1.06,.178)],.0065,v,10,4);let O=new X(new Ne(.022,.045,.018,1,.007),M);O.position.set(0,1.41,.178),w.add(O);for(let Se of[-1,1]){let K=new X(new Ne(.098,.022,.018,1,.008),v);K.position.set(Se*.092,1.283,.165),K.rotation.z=Se*-.1,w.add(K)}let B=new X(new be(.045,.34,.018),y);if(B.position.set(0,1.28,-.205),d.add(B),l){let Se=new X(new Ne(.28,.36,.16,2,.045),u);Se.position.set(0,1.26,-.28),w.add(Se);let K=new X(new gt(.06,.011,4,12,Math.PI),v);K.rotation.x=Math.PI/2,K.position.set(0,1.445,-.28),w.add(K);let S=new X(new Ne(.18,.14,.05,1,.025),v);S.position.set(0,1.175,-.367),w.add(S);let $=new X(new be(.145,.015,.014),M);$.position.set(0,1.222,-.392),w.add($);for(let te of[-1,1]){let ee=new X(new Ne(.058,.18,.105,1,.024),u);ee.position.set(te*.157,1.19,-.28),w.add(ee);let Ie=new X(new Ne(.034,.35,.02,1,.009),v);Ie.position.set(te*.105,1.31,.168),Ie.rotation.x=-.045,w.add(Ie);let _e=new X(new Ne(.048,.045,.022,1,.01),M);_e.position.set(te*.105,1.235,.187),w.add(_e)}let le=new X(new be(.04,.22,.016),y);le.position.set(0,1.35,-.365),w.add(le)}let q=new jn(.057,.42,3,7),F=Se=>{let K=new X(new gt(.059,.013,5,14),x);K.rotation.x=Math.PI/2,K.position.y=-.475,Se.add(K);let S=new X(new Ne(.09,.115,.08,1,.03),x);S.position.set(0,-.535,.004),Se.add(S);let $=new X(new Ne(.027,.055,.035,1,.012),x);return $.position.set(0,-.512,.052),Se.add($),On(Se,{name:"person-arm"}),Se},oe=new tt;oe.position.set(-.245,1.47,0),oe.rotation.z=-.1;let k=new X(q,u);k.position.y=-.27,oe.add(k),F(oe),d.add(oe);let ae=new tt;ae.position.set(.245,1.47,0),ae.rotation.z=.1;let W=new X(q,u);W.position.y=-.27,ae.add(W),F(ae),d.add(ae);let j=new jn(.073,.72,3,7),me=Se=>{let K=new tt;K.position.set(Se,R,0);let S=new X(j,p);S.position.y=-.435,K.add(S);let $=new X(new Xe(.081,.095,.2,10),g);$.position.set(0,-.77,.012),K.add($);let le=new X(new Ne(.15,.085,.265,2,.035),g);le.position.set(0,-.833,.055),K.add(le);let te=new X(new Ne(.16,.024,.28,1,.01),g);te.position.set(0,-.868,.055),K.add(te);let ee=new X(new Ne(.135,.035,.06,1,.015),g);return ee.position.set(0,-.848,.17),K.add(ee),On(K,{name:"person-leg"}),d.add(K),K},Q=me(-.11),Ae=me(.11),re=null;if(t){re=Lb(i,{clear:n,colored:e.umbrellaColored,tint:e.umbrellaTint,radius:e.umbrellaRadius}),ae.rotation.x=-.86,ae.rotation.z=-.16,ae.updateMatrix();let Se=new _(0,-.535,.004).applyMatrix4(ae.matrix);re.position.set(Se.x,0,Se.z),re.rotation.x=0,re.rotation.z=0,re.userData.baseTilt=0,d.add(re),oe.rotation.x=.05,Q.rotation.x=.15,Ae.rotation.x=-.15}Ss(oe),Ss(Q),Ss(Ae),re&&Ss(re),e.mode!=="static"&&!t&&Ss(ae),On(d,{name:"person-body"}),d.scale.setScalar(s*(e.heightScale??1)),d.position.y=0;let ye={root:f,visual:d,leftLeg:Q,rightLeg:Ae,leftArm:oe,rightArm:ae,umbrellaGroup:re,hasUmbrella:t,phase:i.range(0,Hi),accent:r};return Lo(f,1),ye}function Ub(i){let e=Dt(77331),t=[],n=new tt;n.name="crowd",i.add(n);let s=c=>{let l=Nb(e,c);return l.root.position.set(c.x,c.y,c.z),c.mode==="static"?l.root.rotation.y=c.rot??0:c.mode==="x"?l.root.rotation.y=c.dir>0?Math.PI/2:-Math.PI/2:c.mode==="z"&&(l.root.rotation.y=c.dir>0?0:Math.PI),n.add(l.root),t.push({...l,...c}),l};s({mode:"x",x:-15.4,y:.03,z:23.4,min:-23,max:16,dir:1,speed:.58,umbrella:!0,scale:1.03,longCoat:!0,accent:pe.cyan,clearUmbrella:!0}),s({mode:"x",x:-11,y:.03,z:20.6,min:-23,max:16,dir:1,speed:.46,umbrella:!0,scale:.95,accent:pe.pink,clearUmbrella:!0,hood:!0}),s({mode:"x",x:1.6,y:.03,z:7.5,min:-19,max:19,dir:-1,speed:.7,umbrella:!0,scale:1.01,accent:pe.violet,backpack:!0}),s({mode:"x",x:-11.4,y:.03,z:5.9,min:-19,max:19,dir:1,speed:.78,umbrella:!0,scale:.93,accent:pe.amber}),s({mode:"x",x:8.9,y:.03,z:3.6,min:-19,max:19,dir:-1,speed:.64,umbrella:!1,scale:1,hood:!0,longCoat:!0,accent:pe.cyan,backpack:!0}),s({mode:"x",x:14,y:.03,z:8.6,min:-19,max:19,dir:1,speed:.55,umbrella:!0,scale:.98,accent:pe.pink,clearUmbrella:!0});let o=[[-24.25,14,-1,.86,!0,1,pe.cyan],[-24.75,1,1,.8,!0,.95,pe.pink],[-25.15,-9,-1,.72,!1,1.02,pe.violet],[-25.55,-21.5,1,.83,!0,.97,pe.amber],[-24.45,-31,-1,.9,!0,1,pe.cyan],[-25.35,-46,1,.77,!0,.95,pe.pink],[-24.95,-57,-1,.86,!1,.98,pe.violet],[-25.25,-68,1,.9,!0,.96,pe.cyan],[-24.65,-84,-1,.95,!0,1,pe.amber]];for(let[c,l,h,f,d,u,p]of o)s({mode:"z",x:c,y:.165,z:l,min:-95,max:26,dir:h,speed:f,umbrella:d,scale:u,accent:p,clearUmbrella:!0});let r=[[23.6,13,1,.82,!0,1,pe.cyan],[24.1,2.5,-1,.74,!0,.92,pe.pink],[24.55,-11,1,.86,!1,1.03,pe.cyan],[23.85,-21,-1,.78,!0,.95,pe.violet],[24.3,-32.5,1,.92,!0,.98,pe.amber],[24.7,-39.5,-1,.7,!1,.97,pe.pink],[24,-56,1,.84,!0,.95,pe.cyan]];for(let[c,l,h,f,d,u,p]of r)s({mode:"z",x:c,y:.165,z:l,min:-75,max:24,dir:h,speed:f,umbrella:d,scale:u,accent:p,clearUmbrella:!0});let a=[[-19.75,8.3,.55,!0,1.02,pe.cyan],[-20.95,7.35,-.25,!0,.95,pe.pink],[21.35,-17.2,2.45,!1,1,pe.amber],[20.25,-15.9,2,!0,.94,pe.violet],[-22.2,-36,.75,!0,.98,pe.cyan],[20.6,-35.4,2.8,!0,.96,pe.pink]];for(let[c,l,h,f,d,u]of a)s({mode:"static",x:c,y:.165,z:l,rot:h,umbrella:f,scale:d,accent:u,speed:0,longCoat:e.chance(.5),clearUmbrella:!0,phase:e.range(0,Hi)});return yn((c,l)=>{for(let h of t){if(h.mode==="static"){let u=Math.sin(l*1.1+h.phase)*.006;h.visual.position.y=u,h.umbrellaGroup&&(h.umbrellaGroup.rotation.z=h.umbrellaGroup.userData.baseTilt+Math.sin(l*.8+h.phase)*.025),h.leftArm.rotation.x=Math.sin(l*.5+h.phase)*.03;continue}h.mode==="x"?(h.root.position.x+=h.dir*h.speed*c,h.dir>0&&h.root.position.x>h.max&&(h.root.position.x=h.min),h.dir<0&&h.root.position.x<h.min&&(h.root.position.x=h.max)):(h.root.position.z+=h.dir*h.speed*c*.72,h.dir>0&&h.root.position.z>h.max&&(h.root.position.z=h.min),h.dir<0&&h.root.position.z<h.min&&(h.root.position.z=h.max)),h.phase+=c*(h.speed*5.2+.5);let f=Math.sin(h.phase)*.52,d=Math.abs(Math.sin(h.phase))*.028;h.visual.position.y=d,h.hasUmbrella?(h.leftLeg.rotation.x=f,h.rightLeg.rotation.x=-f,h.leftArm.rotation.x=-f*.55,h.umbrellaGroup&&(h.umbrellaGroup.rotation.z=h.umbrellaGroup.userData.baseTilt+Math.sin(h.phase*.55+.4)*.035,h.umbrellaGroup.rotation.x=Math.sin(h.phase*.5)*.025)):(h.leftLeg.rotation.x=f,h.rightLeg.rotation.x=-f,h.leftArm.rotation.x=-f*.75,h.rightArm.rotation.x=f*.75)}}),{root:n,people:t}}function $u(i){let e=new tt;e.name="people",i.add(e);let t=Pb(e),n=Ub(e);return{group:e,bikes:t,crowd:n}}var Hi,Qu,JE,jh,Qh,Fl,jE,QE,Ju,ef,Ib,Db,ep=bt(()=>{Ct();Oo();Ui();kr();ko();Hi=Math.PI*2,Qu=new _(0,0,1),JE=new _(0,1,0),jh=new Map;Qh=new Map;Fl=null;jE=new _,QE=new _,Ju=new _,ef=new _;Ib=[462102,791586,1380377,1839655,2167311,661276,1118488,1514533],Db=[13626111,12313855,15004927,11858175,15916287,14084607]});function zb(i,e,t,n=null){let s=new tt;s.name="rain";let o={uTime:{value:0},uScale:{value:900},uOpacity:{value:1},uWind:{value:new de(-1.6,2.2)}},r=!1,a=n?{anchor:n.anchor?.clone?.()||new _(0,0,-108),scale:n.scale??2.2,depthMax:n.depthMax??5e3,sizeGain:n.sizeGain??1.6}:null;s.userData.setContained=u=>{r=!!u&&!!a};let c=(u,p,g,m,y,x,v,M)=>{let P=Dt(M),T=new Float32Array(u*3),R=new Float32Array(u),w=new Float32Array(u);for(let H=0;H<u;H++)T[H*3]=P.range(-p,p),T[H*3+1]=P.range(0,m),T[H*3+2]=P.range(-g,g),R[H]=P.range(14,25),w[H]=P.range(y,x);let I=new It;I.setAttribute("position",new qt(T,3)),I.setAttribute("aSpeed",new qt(R,1)),I.setAttribute("aSize",new qt(w,1));let b=new ct({uniforms:{uTime:o.uTime,uScale:o.uScale,uOpacity:{value:v},uWind:{value:new de(-p*.05,g*.03)},uHeight:{value:m},uSlant:{value:.32},uDepthMax:{value:160}},vertexShader:Ob,fragmentShader:Hb,transparent:!0,blending:Tn,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}),E=new Hs(I,b);return E.frustumCulled=!1,E.layers.set(t),E.renderOrder=8,E},l=c(2e3,20,22,36,.5,1.05,.5,9101),h=c(2500,40,42,56,.8,1.6,.25,9102),f=c(1700,80,90,80,1.3,2.6,.1,9103);s.add(l,h,f);let d=new de;return yn((u,p)=>{l.material.uniforms.uTime.value=p,h.material.uniforms.uTime.value=p,f.material.uniforms.uTime.value=p,e.getDrawingBufferSize(d);let g=d.y/(2*Math.tan(Co.degToRad(i.fov*.5)));if(r){let y=a,x=g*y.sizeGain;l.material.uniforms.uScale.value=x,h.material.uniforms.uScale.value=x,f.material.uniforms.uScale.value=x,l.material.uniforms.uDepthMax.value=y.depthMax,h.material.uniforms.uDepthMax.value=y.depthMax,f.material.uniforms.uDepthMax.value=y.depthMax,l.scale.setScalar(y.scale),h.scale.setScalar(y.scale),f.scale.setScalar(y.scale),l.position.set(y.anchor.x,0,y.anchor.z),h.position.set(y.anchor.x,0,y.anchor.z),f.position.set(y.anchor.x,0,y.anchor.z);return}l.material.uniforms.uScale.value=g,h.material.uniforms.uScale.value=g,f.material.uniforms.uScale.value=g,l.material.uniforms.uDepthMax.value=160,h.material.uniforms.uDepthMax.value=160,f.material.uniforms.uDepthMax.value=160,l.scale.setScalar(1),h.scale.setScalar(1),f.scale.setScalar(1);let m=Math.max(0,i.position.y-4);l.position.set(i.position.x,m,i.position.z),h.position.set(i.position.x,Math.max(0,i.position.y-14),i.position.z),f.position.set(i.position.x,0,i.position.z)}),s}function Fb(){let i=Dt(55221),e=[{x:20.75,y:.25,z:-7.55,count:96,rise:10.5,spread:2.2,drift:[-.5,.85]},{x:9.55,y:.06,z:-19.5,count:56,rise:5.4,spread:1.6,drift:[-.2,-.35]},{x:18.45,y:.22,z:-44,count:72,rise:8.5,spread:1.9,drift:[.35,.3]}],t=e.reduce((f,d)=>f+d.count,0),n=new Float32Array(t*3),s=new Float32Array(t*4),o=new Float32Array(t*4),r=0;for(let f of e)for(let d=0;d<f.count;d++)n[r*3]=f.x+i.range(-.45,.45),n[r*3+1]=f.y+i.range(0,.2),n[r*3+2]=f.z+i.range(-.35,.35),s[r*4]=i(),s[r*4+1]=i.range(.035,.072),s[r*4+2]=i.range(.62,1.3),s[r*4+3]=i.range(1.8,f.spread+2.3),o[r*4]=f.drift[0]+i.range(-.6,.6),o[r*4+1]=f.drift[1]+i.range(-.6,.6),o[r*4+2]=f.rise*i.range(.6,1),o[r*4+3]=i.range(.25,1.3),r++;let a=new It;a.setAttribute("position",new qt(n,3)),a.setAttribute("aParams",new qt(s,4)),a.setAttribute("aDrift",new qt(o,4));let c=new ct({uniforms:{uTime:{value:0},uScale:{value:900},uColor:{value:new Ue(.36,.45,.62)},uOpacity:{value:.34}},vertexShader:Bb,fragmentShader:kb,transparent:!0,depthWrite:!1,depthTest:!0,blending:Un,toneMapped:!1,fog:!1}),l=new Hs(a,c);l.frustumCulled=!1,l.renderOrder=7;let h=new de;return yn((f,d)=>{c.uniforms.uTime.value=d}),{points:l,material:c,scaleVec:h}}function Gb(){let i=new tt;i.name="ground-haze";let e=[{x:9,y:2.1,z:-20,wx:48,wy:9,color:3046655,opacity:.055,speed:.016,phase:.2},{x:-14,y:1.8,z:-38,wx:52,wy:8,color:3197183,opacity:.05,speed:.021,phase:1.1},{x:18,y:2.4,z:-62,wx:58,wy:10,color:16730312,opacity:.045,speed:.013,phase:2.3},{x:-4,y:3,z:-82,wx:80,wy:12,color:4025599,opacity:.055,speed:.018,phase:3.2},{x:5,y:1.5,z:-8,wx:34,wy:6,color:4955135,opacity:.045,speed:.024,phase:4.4},{x:24,y:1.2,z:-2,wx:26,wy:7,color:16735186,opacity:.04,speed:.02,phase:5.1}],t=[];for(let n of e){let s=Qt(n.color,[n.wx,n.wy],n.opacity,{renderOrder:1});s.position.set(n.x,n.y,n.z),s.layers.set(1),i.add(s),t.push({sprite:s,baseX:n.x,baseZ:n.z,speed:n.speed,phase:n.phase,baseOpacity:n.opacity})}return yn((n,s)=>{for(let o of t)o.sprite.position.x=o.baseX+Math.sin(s*o.speed*2+o.phase)*4.2,o.sprite.position.z=o.baseZ+Math.cos(s*o.speed*1.3+o.phase)*2.2,o.sprite.material.opacity=o.baseOpacity*(.84+.16*Math.sin(s*.27+o.phase))}),i}function tp(i,e,t,n={}){let s=new tt;s.name="weather",i.add(s);let o=zb(e,t,1,n.rainContainment||null);s.add(o);let r=Fb();s.add(r.points);let a=Gb();s.add(a);let c=new de;return yn(()=>{t.getDrawingBufferSize(c);let l=c.y/(2*Math.tan(Co.degToRad(e.fov*.5)));r.material.uniforms.uScale.value=l}),{group:s,rain:o,steam:r,haze:a,setViewMode(l){o.userData.setContained?.(l==="desk")}}}var Ob,Hb,Bb,kb,np=bt(()=>{Ct();Ui();Ob=`
  uniform float uTime;
  uniform float uHeight;
  uniform float uScale;
  uniform float uOpacity;
  uniform float uDepthMax;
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

    float depth = clamp(-mv.z, 0.35, uDepthMax);
    float ps = clamp(aSize * uScale / depth, 2.0, 64.0);
    gl_PointSize = ps;

    vWidth = clamp(0.95 / ps, 0.01, 0.12);
    vAlpha = smoothstep(0.0, 1.6, y) * (1.0 - smoothstep(uHeight - 8.0, uHeight, y));
    vAlpha *= smoothstep(0.7, 3.2, depth);
    vAlpha *= uOpacity;
    vTint = fract(sin(dot(p.xz, vec2(12.9898, 78.233))) * 43758.5453);
  }
`,Hb=`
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
`;Bb=`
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
`,kb=`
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
`});function Vl(i,e){let t=Math.sin(i*127.1+e*311.7)*43758.5453123;return t-Math.floor(t)}function Xb(i,e){let t=Math.floor(i),n=Math.floor(e),s=i-t,o=e-n,r=s*s*(3-2*s),a=o*o*(3-2*o),c=Vl(t,n),l=Vl(t+1,n),h=Vl(t,n+1),f=Vl(t+1,n+1);return hi(hi(c,l,r),hi(h,f,r),a)}function Yb(i,e){let t=0,n=.5;for(let s=0;s<4;s++)t+=n*Xb(i,e),i=i*2.03+17.1,e=e*2.03+9.2,n*=.5;return t}function Zb(i){let e=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/e,i[1]/e,i[2]/e]}function Kb(i){let e=ip[i],t=e.sun?{...e.sun,direction:Zb(e.sun.direction)}:null,n=new Float32Array(Fo*Wl*4);for(let s=0;s<Wl;s++){let r=((s+.5)/Wl-.5)*Math.PI,a=Math.sin(r),c=Math.max(0,Math.cos(r));for(let l=0;l<Fo;l++){let f=((l+.5)/Fo-.5)*Math.PI*2,d=c*Math.cos(f),u=c*Math.sin(f),p,g,m;if(a>=0){let T=tf(0,.26,a),R=tf(.28,.9,a);p=hi(hi(e.horizon[0],e.mid[0],T),e.zenith[0],R),g=hi(hi(e.horizon[1],e.mid[1],T),e.zenith[1],R),m=hi(hi(e.horizon[2],e.mid[2],T),e.zenith[2],R)}else{let T=tf(0,.5,-a);p=hi(e.horizon[0],e.ground[0],T),g=hi(e.horizon[1],e.ground[1],T),m=hi(e.horizon[2],e.ground[2],T)}let y=Yb(f*1.45+e.seed,r*2.25+e.seed*.4),x=1-e.cloudContrast*.5+e.cloudContrast*y;p*=x,g*=x,m*=x;let v=Gl(r,.105)*.7+Gl(r,.2)*.3;if(p+=e.haze[0]*v,g+=e.haze[1]*v,m+=e.haze[2]*v,t){let T=d*t.direction[0]+a*t.direction[1]+u*t.direction[2],R=Math.max(T,0),w=Math.pow(R,t.power)*t.glow,I=Math.pow(R,t.glowPower)*.25,b=w+I;p+=t.color[0]*b,g+=t.color[1]*b,m+=t.color[2]*b}let M=a<0?.45:1;for(let T of qb){let R=Wb(f-T.lon),w=Gl(R,T.lonWidth),I=Gl(r-T.lat,T.latHeight*.52),b=w*I*e.neonScale*M;p+=T.color[0]*b,g+=T.color[1]*b,m+=T.color[2]*b}let P=(s*Fo+l)*4;n[P]=Math.max(0,p),n[P+1]=Math.max(0,g),n[P+2]=Math.max(0,m),n[P+3]=1}}return n}function sp(i){let e=new wr(i),t={},n={},s=[];for(let o of Object.keys(ip)){let r=Kb(o),a=new ps(r,Fo,Wl,Bn,yi);a.mapping=uo,a.colorSpace=Fn,a.magFilter=En,a.minFilter=En,a.wrapS=un,a.wrapT=ri,a.generateMipmaps=!1,a.flipY=!1,a.needsUpdate=!0,s.push(a);let c=e.fromEquirectangular(a);t[o]=c,n[o]=c.texture}e.dispose();for(let o of s)o.dispose();return{textures:n,targets:t}}var Fo,Wl,Vb,hi,tf,Wb,Gl,qb,ip,rp=bt(()=>{Ct();Fo=512,Wl=256,Vb=i=>Math.max(0,Math.min(1,i)),hi=(i,e,t)=>i+(e-i)*t,tf=(i,e,t)=>{let n=Vb((t-i)/(e-i));return n*n*(3-2*n)},Wb=i=>Math.atan2(Math.sin(i),Math.cos(i)),Gl=(i,e)=>Math.exp(-(i*i)/(e*e));qb=[{lon:-.95,lat:.19,lonWidth:.2,latHeight:.3,color:[.2,1.15,1.55]},{lon:.78,lat:.19,lonWidth:.18,latHeight:.3,color:[1.4,.28,.95]},{lon:2.2,lat:.11,lonWidth:.24,latHeight:.24,color:[1.35,.58,.22]},{lon:-2.25,lat:.13,lonWidth:.2,latHeight:.28,color:[.72,.46,1.35]},{lon:3.02,lat:.16,lonWidth:.24,latHeight:.3,color:[.28,1.05,1.32]},{lon:-.18,lat:.26,lonWidth:.13,latHeight:.22,color:[1.12,.28,.72]}],ip={night:{zenith:[.008,.015,.045],mid:[.022,.04,.09],horizon:[.07,.1,.16],ground:[.006,.008,.012],haze:[.1,.075,.13],cloudContrast:.34,neonScale:.95,sun:null,seed:1.7},day:{zenith:[.13,.2,.32],mid:[.35,.45,.58],horizon:[.78,.84,.88],ground:[.1,.11,.12],haze:[.28,.25,.22],cloudContrast:.46,neonScale:.025,sun:{direction:[-.36,.64,.68],color:[4.6,4.2,3.5],power:38,glow:.22,glowPower:4},seed:3.1},dusk:{zenith:[.018,.02,.06],mid:[.12,.07,.16],horizon:[.5,.22,.2],ground:[.02,.015,.02],haze:[.36,.16,.1],cloudContrast:.4,neonScale:.65,sun:{direction:[.73,.055,.3],color:[3.2,1.45,.8],power:30,glow:.24,glowPower:3},seed:2.2}}});function op({renderer:i,scene:e,sky:t,lights:n,bloomPass:s,initial:o="night",onModeChange:r=null}){if(!i||!e||!t||!n?.hemi||!n?.key||!n?.fill)throw new Error("createTimeOfDaySystem: missing renderer, scene, sky or city lights");let a=[];e.traverse(p=>{p.isPointLight&&a.push({light:p,baseIntensity:p.intensity})});let c=sp(i),l={mode:Go[o]?o:"night"};function h(p){let g=Go[p];if(!g)throw new Error(`Unknown time mode: ${p}`);i.toneMappingExposure=g.exposure,i.setClearColor(g.clearColor,1),e.environment=c.textures[p],e.environmentIntensity=g.environmentIntensity,e.fog&&(e.fog.color.setHex(g.fogColor),e.fog.density=g.fogDensity),n.hemi.color.setHex(g.hemi.sky),n.hemi.groundColor.setHex(g.hemi.ground),n.hemi.intensity=g.hemi.intensity,n.key.color.setHex(g.key.color),n.key.intensity=g.key.intensity,n.key.position.set(...g.key.position),n.fill.color.setHex(g.fill.color),n.fill.intensity=g.fill.intensity,n.fill.position.set(...g.fill.position);for(let m of a)m.light.intensity=m.baseIntensity*g.pointScale;return t?.material?.uniforms?.uMode&&(t.material.uniforms.uMode.value=g.skyMode),s&&(s.strength=g.bloom.strength,s.radius=g.bloom.radius,s.threshold=g.bloom.threshold),l.mode=p,typeof r=="function"&&r(p,g),g}function f(){let p=Go[l.mode],g=Ks.indexOf(l.mode),m=Ks[(g+1)%Ks.length];return{mode:p.id,config:p,next:Go[m]}}function d(p){return h(p),f()}function u(){let p=Ks.indexOf(l.mode),g=Ks[(p+1)%Ks.length];return d(g)}return h(l.mode),{modes:Go,order:Ks,getMode:()=>l.mode,getSnapshot:f,setMode:d,cycle:u,applyMode:h,environment:c,pointLights:a.map(p=>p.light),helpers:{clamp:Jb}}}var Go,Ks,Jb,ap=bt(()=>{rp();Go={night:{id:"night",label:"\u591C\u665A",period:"NIGHT CITY",clock:"23:48",skyMode:0,exposure:1.12,clearColor:198158,fogColor:463402,fogDensity:.0043,environmentIntensity:.5,hemi:{sky:3233448,ground:263694,intensity:.62},key:{color:5076223,intensity:1.12,position:[-40,90,50]},fill:{color:16732078,intensity:.36,position:[60,40,-40]},pointScale:.9,bloom:{strength:.16,radius:.35,threshold:.85}},day:{id:"day",label:"\u767D\u5929",period:"DAY CITY",clock:"11:20",skyMode:2,exposure:1.08,clearColor:7175821,fogColor:8031132,fogDensity:.0026,environmentIntensity:.95,hemi:{sky:12767974,ground:3818059,intensity:.36},key:{color:16773338,intensity:1.85,position:[-40,90,50]},fill:{color:9155796,intensity:.2,position:[60,40,-40]},pointScale:.55,bloom:{strength:.16,radius:.35,threshold:.85}},dusk:{id:"dusk",label:"\u9EC4\u660F",period:"DUSK CITY",clock:"18:42",skyMode:1,exposure:1.06,clearColor:1709089,fogColor:3877691,fogDensity:.0034,environmentIntensity:.74,hemi:{sky:10192568,ground:1708569,intensity:.45},key:{color:16753515,intensity:1.3,position:[-55,65,30]},fill:{color:7110143,intensity:.24,position:[60,40,-40]},pointScale:.78,bloom:{strength:.16,radius:.35,threshold:.85}}},Ks=["night","day","dusk"],Jb=(i,e,t)=>Math.max(e,Math.min(t,i))});function jb(i){let e=i.capabilities.maxTextureSize||2048,t=window.matchMedia?.("(pointer: coarse)")?.matches??!1,n=Math.min(window.innerWidth,window.innerHeight)<=620,s=t||n?2048:4096;for(;s>e;)s>>=1;return Math.max(512,s)}function Qb(i){let e=Array.isArray(i)?i:[i];if(!e.length)return{lit:!1,opaque:!1,hasStandard:!1};let t=e.some(s=>s&&(s.isMeshStandardMaterial||s.isMeshPhysicalMaterial)),n=e.every(s=>s&&!s.transparent&&!s.isShaderMaterial&&(s.opacity===void 0||s.opacity>=.98));return{lit:t&&n,opaque:n,hasStandard:t}}function lp({renderer:i,scene:e,sky:t,keyLight:n,city:s}){i.shadowMap.enabled=!0,i.shadowMap.type=oh,i.shadowMap.autoUpdate=!0;let o=new Set;s?.materials?.pavementMat&&o.add(s.materials.pavementMat);let r=0,a=0;e.traverse(u=>{if(!u.isMesh||u===t?.mesh||u.userData.noKeyShadow||u.layers.mask&4)return;let p=Array.isArray(u.material)?u.material:[u.material];Qb(p).lit&&(u.receiveShadow=!0,a++,p.some(m=>o.has(m))||(u.castShadow=!0,r++))}),n.target&&!n.target.parent&&e.add(n.target),n.target.position.set(0,0,-30),n.target.updateMatrixWorld(),n.castShadow=!0;let c=jb(i);n.shadow.mapSize.set(c,c);let l=n.shadow.camera;l.left=-78,l.right=78,l.top=78,l.bottom=-78,l.near=1,l.far=320,l.updateProjectionMatrix(),n.shadow.bias=-35e-5,n.shadow.normalBias=.055,n.shadow.radius=3;let h=c,f=c;function d(u){let p=u<=0?h:Math.min(h,u===1?2048:1024);return p===f||(f=p,n.shadow.mapSize.set(p,p),n.shadow.map&&(n.shadow.map.dispose(),n.shadow.map=null)),f}return{get mapSize(){return f},baseMapSize:h,casters:r,receivers:a,cameraBounds:{left:-78,right:78,top:78,bottom:-78,near:1,far:320},bias:n.shadow.bias,normalBias:n.shadow.normalBias,type:"PCFSoftShadowMap",setQuality:d}}var cp=bt(()=>{Ct()});function hp(i=5){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=$b(e),n=t.length,s=new Uint8Array(n*4);for(let r=0;r<n;++r){let a=t[r],c=2*Math.PI*a/n,l=new _(Math.cos(c),Math.sin(c),0).normalize();s[r*4]=(l.x*.5+.5)*255,s[r*4+1]=(l.y*.5+.5)*255,s[r*4+2]=127,s[r*4+3]=255}let o=new ps(s,e,e);return o.wrapS=un,o.wrapT=un,o.needsUpdate=!0,o}function $b(i){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0),s=Math.floor(e/2),o=e-1;for(let r=1;r<=t;){if(s===-1&&o===e?(o=e-2,s=0):(o===e&&(o=0),s<0&&(s=e-1)),n[s*e+o]!==0){o-=2,s++;continue}else n[s*e+o]=r++;o++,s--}return n}var Vo,Wo,Xl,fp=bt(()=>{Ct();Vo={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new de},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new nt},cameraProjectionMatrixInverse:{value:new nt},cameraWorldMatrix:{value:new nt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new _(-1,-1,-1)},sceneBoxMax:{value:new _(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;		
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif
		
		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {  
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {   
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}
		
		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif
			
			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {
				
				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w); 
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));
				
				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));
				
				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);	

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}		

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);		
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},Wo={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Xl={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`}});function nf(i,e,t){let n=eM(i,e,t),s="vec3[SAMPLES](";for(let o=0;o<i;o++){let r=n[o];s+=`vec3(${r.x}, ${r.y}, ${r.z})${o<i-1?",":")"}`}return s}function eM(i,e,t){let n=[];for(let s=0;s<i;s++){let o=2*Math.PI*e*s/i,r=Math.pow(s/(i-1),t);n.push(new _(Math.cos(o),Math.sin(o),r))}return n}var Xo,dp=bt(()=>{Ct();Xo={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:nf(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new de},cameraProjectionMatrixInverse:{value:new nt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;
		
		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}
		
		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1    
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1    
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);
			
			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;
		
			denoised += w * neighborColor;
			totalWeight += w;
		}
		
		void main() {
			float depth = getDepth(vUv.xy);	
			vec3 viewNormal = getViewNormal(vUv);	
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);
		
			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}
		
			if (totalWeight > 0.) { 
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`}});var Yl,up=bt(()=>{Yl=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(e,t,n){return e[0]*t+e[1]*n}dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}dot4(e,t,n,s,o){return e[0]*t+e[1]*n+e[2]*s+e[3]*o}noise(e,t){let n,s,o,r=.5*(Math.sqrt(3)-1),a=(e+t)*r,c=Math.floor(e+a),l=Math.floor(t+a),h=(3-Math.sqrt(3))/6,f=(c+l)*h,d=c-f,u=l-f,p=e-d,g=t-u,m,y;p>g?(m=1,y=0):(m=0,y=1);let x=p-m+h,v=g-y+h,M=p-1+2*h,P=g-1+2*h,T=c&255,R=l&255,w=this.perm[T+this.perm[R]]%12,I=this.perm[T+m+this.perm[R+y]]%12,b=this.perm[T+1+this.perm[R+1]]%12,E=.5-p*p-g*g;E<0?n=0:(E*=E,n=E*E*this.dot(this.grad3[w],p,g));let H=.5-x*x-v*v;H<0?s=0:(H*=H,s=H*H*this.dot(this.grad3[I],x,v));let U=.5-M*M-P*P;return U<0?o=0:(U*=U,o=U*U*this.dot(this.grad3[b],M,P)),70*(n+s+o)}noise3d(e,t,n){let s,o,r,a,l=(e+t+n)*.3333333333333333,h=Math.floor(e+l),f=Math.floor(t+l),d=Math.floor(n+l),u=1/6,p=(h+f+d)*u,g=h-p,m=f-p,y=d-p,x=e-g,v=t-m,M=n-y,P,T,R,w,I,b;x>=v?v>=M?(P=1,T=0,R=0,w=1,I=1,b=0):x>=M?(P=1,T=0,R=0,w=1,I=0,b=1):(P=0,T=0,R=1,w=1,I=0,b=1):v<M?(P=0,T=0,R=1,w=0,I=1,b=1):x<M?(P=0,T=1,R=0,w=0,I=1,b=1):(P=0,T=1,R=0,w=1,I=1,b=0);let E=x-P+u,H=v-T+u,U=M-R+u,z=x-w+2*u,C=v-I+2*u,N=M-b+2*u,O=x-1+3*u,B=v-1+3*u,q=M-1+3*u,F=h&255,oe=f&255,k=d&255,ae=this.perm[F+this.perm[oe+this.perm[k]]]%12,W=this.perm[F+P+this.perm[oe+T+this.perm[k+R]]]%12,j=this.perm[F+w+this.perm[oe+I+this.perm[k+b]]]%12,me=this.perm[F+1+this.perm[oe+1+this.perm[k+1]]]%12,Q=.6-x*x-v*v-M*M;Q<0?s=0:(Q*=Q,s=Q*Q*this.dot3(this.grad3[ae],x,v,M));let Ae=.6-E*E-H*H-U*U;Ae<0?o=0:(Ae*=Ae,o=Ae*Ae*this.dot3(this.grad3[W],E,H,U));let re=.6-z*z-C*C-N*N;re<0?r=0:(re*=re,r=re*re*this.dot3(this.grad3[j],z,C,N));let ye=.6-O*O-B*B-q*q;return ye<0?a=0:(ye*=ye,a=ye*ye*this.dot3(this.grad3[me],O,B,q)),32*(s+o+r+a)}noise4d(e,t,n,s){let o=this.grad4,r=this.simplex,a=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20,h,f,d,u,p,g=(e+t+n+s)*c,m=Math.floor(e+g),y=Math.floor(t+g),x=Math.floor(n+g),v=Math.floor(s+g),M=(m+y+x+v)*l,P=m-M,T=y-M,R=x-M,w=v-M,I=e-P,b=t-T,E=n-R,H=s-w,U=I>b?32:0,z=I>E?16:0,C=b>E?8:0,N=I>H?4:0,O=b>H?2:0,B=E>H?1:0,q=U+z+C+N+O+B,F=r[q][0]>=3?1:0,oe=r[q][1]>=3?1:0,k=r[q][2]>=3?1:0,ae=r[q][3]>=3?1:0,W=r[q][0]>=2?1:0,j=r[q][1]>=2?1:0,me=r[q][2]>=2?1:0,Q=r[q][3]>=2?1:0,Ae=r[q][0]>=1?1:0,re=r[q][1]>=1?1:0,ye=r[q][2]>=1?1:0,Se=r[q][3]>=1?1:0,K=I-F+l,S=b-oe+l,$=E-k+l,le=H-ae+l,te=I-W+2*l,ee=b-j+2*l,Ie=E-me+2*l,_e=H-Q+2*l,L=I-Ae+3*l,A=b-re+3*l,Z=E-ye+3*l,ce=H-Se+3*l,ve=I-1+4*l,he=b-1+4*l,we=E-1+4*l,Te=H-1+4*l,G=m&255,ue=y&255,ne=x&255,Re=v&255,Ye=a[G+a[ue+a[ne+a[Re]]]]%32,He=a[G+F+a[ue+oe+a[ne+k+a[Re+ae]]]]%32,Ce=a[G+W+a[ue+j+a[ne+me+a[Re+Q]]]]%32,st=a[G+Ae+a[ue+re+a[ne+ye+a[Re+Se]]]]%32,ot=a[G+1+a[ue+1+a[ne+1+a[Re+1]]]]%32,vt=.6-I*I-b*b-E*E-H*H;vt<0?h=0:(vt*=vt,h=vt*vt*this.dot4(o[Ye],I,b,E,H));let V=.6-K*K-S*S-$*$-le*le;V<0?f=0:(V*=V,f=V*V*this.dot4(o[He],K,S,$,le));let Oe=.6-te*te-ee*ee-Ie*Ie-_e*_e;Oe<0?d=0:(Oe*=Oe,d=Oe*Oe*this.dot4(o[Ce],te,ee,Ie,_e));let fe=.6-L*L-A*A-Z*Z-ce*ce;fe<0?u=0:(fe*=fe,u=fe*fe*this.dot4(o[st],L,A,Z,ce));let xe=.6-ve*ve-he*he-we*we-Te*Te;return xe<0?p=0:(xe*=xe,p=xe*xe*this.dot4(o[ot],ve,he,we,Te)),27*(h+f+d+u+p)}}});var Gr,pp=bt(()=>{Ct();xs();fp();dp();El();up();Gr=class i extends Cn{constructor(e,t,n,s,o,r,a){super(),this.width=n!==void 0?n:512,this.height=s!==void 0?s:512,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=hp(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new Xt(this.width,this.height,{type:tn}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new ct({defines:Object.assign({},Vo.defines),uniforms:ln.clone(Vo.uniforms),vertexShader:Vo.vertexShader,fragmentShader:Vo.fragmentShader,blending:dn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new ll,this.normalMaterial.blending=dn,this.pdMaterial=new ct({defines:Object.assign({},Xo.defines),uniforms:ln.clone(Xo.uniforms),vertexShader:Xo.vertexShader,fragmentShader:Xo.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new ct({defines:Object.assign({},Wo.defines),uniforms:ln.clone(Wo.uniforms),vertexShader:Wo.vertexShader,fragmentShader:Wo.fragmentShader,blending:dn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new ct({uniforms:ln.clone(vs.uniforms),vertexShader:vs.vertexShader,fragmentShader:vs.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:ml,blendDst:Lr,blendEquation:si,blendSrcAlpha:pl,blendDstAlpha:Lr,blendEquationAlpha:si}),this.blendMaterial=new ct({uniforms:ln.clone(Xl.uniforms),vertexShader:Xl.vertexShader,fragmentShader:Xl.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:ah,blendSrc:ml,blendDst:Lr,blendEquation:si,blendSrcAlpha:pl,blendDstAlpha:Lr,blendEquationAlpha:si}),this.fsQuad=new li(null),this.originalClearColor=new Ue,this.setGBuffer(o?o.depthTexture:void 0,o?o.normalTexture:void 0),r!==void 0&&this.updateGtaoMaterial(r),a!==void 0&&this.updatePdMaterial(a)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new Rr,this.depthTexture.format=ds,this.depthTexture.type=fs,this.normalRenderTarget=new Xt(this.width,this.height,{minFilter:on,magFilter:on,type:tn,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=nf(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=dn,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=dn,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=dn,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=dn,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=dn,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(e,t,n,s,o){e.getClearColor(this.originalClearColor);let r=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(o||0),e.clear()),this.fsQuad.material=t,this.fsQuad.render(e),e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(r)}renderOverride(e,t,n,s,o){e.getClearColor(this.originalClearColor);let r=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,o=t.clearAlpha||o,s!=null&&(e.setClearColor(s),e.setClearAlpha(o||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(r)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){t.set(n,n.visible),(n.isPoints||n.isLine)&&(n.visible=!1)})}restoreVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){let s=t.get(n);n.visible=s}),t.clear()}generateNoise(e=64){let t=new Yl,n=e*e*4,s=new Uint8Array(n);for(let r=0;r<e;r++)for(let a=0;a<e;a++){let c=r,l=a;s[(r*e+a)*4]=(t.noise(c,l)*.5+.5)*255,s[(r*e+a)*4+1]=(t.noise(c+e,l)*.5+.5)*255,s[(r*e+a)*4+2]=(t.noise(c,l+e)*.5+.5)*255,s[(r*e+a)*4+3]=(t.noise(c+e,l+e)*.5+.5)*255}let o=new ps(s,e,e,Bn,xi);return o.wrapS=un,o.wrapT=un,o.needsUpdate=!0,o}};Gr.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5}});function mp({scene:i,camera:e,sky:t,width:n,height:s}){let o=new Gr(i,e,n,s,void 0,{radius:.35,distanceExponent:1,thickness:1,distanceFallOff:1,scale:1,samples:16,screenSpaceRadius:!1});o.output=Gr.OUTPUT.Default,o.blendIntensity=.85;let r=o.overrideVisibility.bind(o);o.overrideVisibility=function(){r(),i.traverse(f=>{if(f===t?.mesh){f.visible=!1;return}if(f.isPoints||f.isLine||f.isSprite){f.visible=!1;return}if(!f.isMesh)return;(Array.isArray(f.material)?f.material:[f.material]).some(u=>u&&(u.transparent||u.depthWrite===!1||u.blending!==Un||u.isShaderMaterial))&&(f.visible=!1)})};let a=o.render.bind(o);o.render=function(f,d,u,p,g){let m=f.shadowMap.autoUpdate;f.shadowMap.autoUpdate=!1;try{return a(f,d,u,p,g)}finally{f.shadowMap.autoUpdate=m}};let c=16,l=-1;return o.setQuality=function(f){let d=Math.max(0,Math.min(2,f));if(d===l)return;if(l=d,d>=2){o.enabled=!1;return}o.enabled=!0;let u=d===1?8:c;o.gtaoMaterial.defines.SAMPLES!==u&&o.updateGtaoMaterial({samples:u})},o}var gp=bt(()=>{Ct();pp()});function yp(i=4){let t=Ft(512,512),n=Ft(512,512),s=t.getContext("2d"),o=n.getContext("2d"),r=Dt(i);s.fillStyle="#36221a",s.fillRect(0,0,512,512),o.fillStyle="#a9a9a9",o.fillRect(0,0,512,512);for(let l=0;l<22;l++){let h=r.range(-30,542),f=r.range(8,36),d=s.createLinearGradient(0,h,0,h+f),u=r.range(.06,.24);d.addColorStop(0,"rgba(115, 68, 47, 0)"),d.addColorStop(.45,`rgba(150, 94, 65, ${u})`),d.addColorStop(1,"rgba(18, 9, 7, 0)"),s.fillStyle=d,s.fillRect(0,h,512,f),o.fillStyle=`rgba(255,255,255,${r.range(.03,.1)})`,o.fillRect(0,h,512,f)}for(let l=0;l<170;l++){let h=r.range(-10,522),f=r.range(1.5,9),d=r.range(.008,.026),u=r.range(0,Math.PI*2),p=r.chance(.66);s.beginPath();for(let g=-8;g<=520;g+=8){let m=h+Math.sin(g*d+u)*f+Math.sin(g*.04+u*1.7)*1.8;g===-8?s.moveTo(g,m):s.lineTo(g,m)}s.strokeStyle=p?`rgba(16, 8, 6, ${r.range(.12,.32)})`:`rgba(151, 93, 62, ${r.range(.08,.22)})`,s.lineWidth=r.range(.5,2.4),s.stroke(),o.beginPath();for(let g=-8;g<=520;g+=12){let m=h+Math.sin(g*d+u)*f;g===-8?o.moveTo(g,m):o.lineTo(g,m)}o.strokeStyle=p?"rgba(40,40,40,0.22)":"rgba(235,235,235,0.16)",o.lineWidth=r.range(.8,3),o.stroke()}for(let[l,h,f]of[[132,166,38],[386,356,49]]){for(let d=0;d<9;d++)s.beginPath(),s.ellipse(l,h,f*(.22+d*.115),f*(.1+d*.055),.2,0,Math.PI*2),s.strokeStyle=`rgba(12, 7, 5, ${.32-d*.025})`,s.lineWidth=1.4,s.stroke();o.beginPath(),o.ellipse(l,h,f*.64,f*.31,.2,0,Math.PI*2),o.fillStyle="rgba(40,40,40,0.2)",o.fill()}for(let l=0;l<1600;l++){let h=r.range(0,512),f=r.range(0,512);s.fillStyle=`rgba(10, 6, 5, ${r.range(.04,.18)})`,s.fillRect(h,f,r.range(.5,2.5),r.range(.5,1.6))}let a=Vr(Gt(t),1,1),c=Vr(Gt(n),1,1);return c.colorSpace=Fn,{map:a,roughnessMap:c}}function vp(i=9){let t=Ft(512,512),n=Ft(512,512),s=t.getContext("2d"),o=n.getContext("2d"),r=Dt(i);s.fillStyle="#30363c",s.fillRect(0,0,512,512),o.fillStyle="#c0c0c0",o.fillRect(0,0,512,512);for(let l=0;l<9e3;l++){let h=r.range(0,512),f=r.range(0,512),d=r.range(.4,2.2),u=r.chance(.5);s.fillStyle=u?`rgba(88, 96, 103, ${r.range(.02,.08)})`:`rgba(9, 12, 16, ${r.range(.025,.11)})`,s.fillRect(h,f,d,d),o.fillStyle=`rgba(${u?230:80},${u?230:80},${u?230:80},${r.range(.03,.12)})`,o.fillRect(h,f,d,d)}for(let l=0;l<26;l++){let h=r.range(0,512);s.fillStyle=`rgba(0,0,0,${r.range(.015,.05)})`,s.fillRect(h,0,r.range(1,5),512)}let a=Vr(Gt(t),1,1),c=Vr(Gt(n),1,1);return c.colorSpace=Fn,{map:a,roughnessMap:c}}function xp(i=21){let t=Ft(512,512),n=Ft(512,512),s=t.getContext("2d"),o=n.getContext("2d"),r=Dt(i);s.fillStyle="#050607",s.fillRect(0,0,512,512),o.fillStyle="#e4e4e4",o.fillRect(0,0,512,512);let a=32,c=3.2,l=512/a;for(let d=0;d<a;d++){let u=d*l+c/2,p=l-c,g=s.createLinearGradient(u,0,u+p,0),m=r.range(-10,12),y=66+m;g.addColorStop(0,"rgba(13, 8, 6, 0.9)"),g.addColorStop(.28,`rgb(${y+30}, ${y+15}, ${y+7})`),g.addColorStop(.62,`rgb(${y+54}, ${y+32}, ${y+18})`),g.addColorStop(1,"rgba(17, 10, 8, 0.95)"),s.fillStyle=g,s.fillRect(u,0,p,512),o.fillStyle=`rgb(${150+m}, ${150+m}, ${150+m})`,o.fillRect(u,0,p,512);for(let x=0;x<9;x++){let v=r.range(0,512);s.fillStyle=`rgba(8, 5, 4, ${r.range(.06,.22)})`,s.fillRect(u+r.range(0,p),v,r.range(.6,1.4),r.range(30,160))}}let h=Vr(Gt(t),1,1),f=Vr(Gt(n),1,1);return f.colorSpace=Fn,{map:h,roughnessMap:f}}function bp(){let e=Ft(1024,1024),t=e.getContext("2d"),n=t.createLinearGradient(0,0,1024,1024);n.addColorStop(0,"#1b2e27"),n.addColorStop(.48,"#1f362d"),n.addColorStop(1,"#15251f"),t.fillStyle=n,t.fillRect(0,0,1024,1024);let s=20,o=1024/s;t.lineWidth=1;for(let r=0;r<=s;r++){let a=Math.round(r*o)+.5;t.strokeStyle=r%5===0?"rgba(141, 208, 190, 0.25)":"rgba(119, 184, 168, 0.12)",t.beginPath(),t.moveTo(a,0),t.lineTo(a,1024),t.moveTo(0,a),t.lineTo(1024,a),t.stroke()}for(let r=0;r<=s*4;r++){let a=Math.round(r*o/4)+.5;r%4!==0&&(t.strokeStyle="rgba(125, 187, 172, 0.035)",t.beginPath(),t.moveTo(a,0),t.lineTo(a,1024),t.stroke())}t.font=`600 15px ${wt}`,t.fillStyle="rgba(168, 226, 205, 0.4)";for(let r=1;r<s;r++)t.fillText(String(r),r*o+4,20),t.fillText(String(s-r),6,r*o-4);return t.font=`600 24px ${xn}`,t.fillStyle="rgba(192, 239, 223, 0.62)",t.fillText("NEON RAIN / MODEL WORKBENCH",30,982),t.font=`12px ${wt}`,t.fillStyle="rgba(154, 213, 194, 0.46)",t.fillText("SECTOR 08 \xB7 DISPLAY BUILD 2.4 \xB7 KEEP AWAY FROM WATER",31,1002),t.strokeStyle="rgba(255, 164, 104, 0.32)",t.lineWidth=2,t.strokeRect(210,236,470,380),t.strokeStyle="rgba(174, 236, 235, 0.2)",t.setLineDash([8,8]),t.strokeRect(270,290,350,270),t.setLineDash([]),t.fillStyle="rgba(227, 206, 148, 0.18)",t.save(),t.translate(660,84),t.rotate(-.07),t.fillRect(-66,0,132,34),t.restore(),Gt(e)}function Mp(){let t=Ft(1024,576),n=t.getContext("2d"),s=n.createLinearGradient(0,0,1024,576);s.addColorStop(0,"#07101c"),s.addColorStop(1,"#0b1726"),n.fillStyle=s,n.fillRect(0,0,1024,576),n.fillStyle="#0b1729",n.fillRect(0,0,1024,34),n.fillStyle="#162b47",n.fillRect(0,34,1024,1);for(let h=0;h<3;h++)n.beginPath(),n.arc(20+h*18,17,4.5,0,Math.PI*2),n.fillStyle=["#ff6c8f","#ffcf6b","#6ee5bd"][h],n.globalAlpha=.78,n.fill();n.globalAlpha=1,n.font=`600 12px ${wt}`,n.fillStyle="rgba(163, 208, 235, 0.64)",n.fillText("NEON RAIN \xB7 OBSERVATORY PROJECT / TERRARIUM_04.BLEND",88,22),n.fillStyle="rgba(12, 26, 45, 0.8)",n.fillRect(0,35,122,541),n.strokeStyle="rgba(103, 185, 223, 0.16)",n.beginPath(),n.moveTo(122,35),n.lineTo(122,576),n.stroke(),["VIEW","LIGHT","GRID","RENDER","CAM"].forEach((h,f)=>{n.fillStyle=f===0?"rgba(57, 187, 228, 0.2)":"rgba(255,255,255,0.035)",n.fillRect(14,58+f*44,94,31),n.fillStyle=f===0?"#a9efff":"rgba(143, 185, 212, 0.66)",n.font=`600 11px ${wt}`,n.fillText(h,26,78+f*44)}),n.fillStyle="rgba(159, 205, 232, 0.4)",n.font=`10px ${wt}`,n.fillText("WORLD",22,324),n.fillText("SECTOR 08",22,342),n.fillStyle="rgba(255, 92, 196, 0.75)",n.fillText("\u25CF LINK STABLE",22,520),n.save(),n.beginPath(),n.rect(142,54,620,430),n.clip();let r=n.createLinearGradient(0,54,0,484);r.addColorStop(0,"#081827"),r.addColorStop(.55,"#101a2c"),r.addColorStop(1,"#060b14"),n.fillStyle=r,n.fillRect(142,54,620,430),n.strokeStyle="rgba(96, 205, 235, 0.15)",n.lineWidth=1;for(let h=0;h<15;h++)n.beginPath(),n.moveTo(142,344+h*10),n.lineTo(762,344+h*10),n.stroke();for(let h=0;h<16;h++)n.beginPath(),n.moveTo(142+h*42,250),n.lineTo(330+h*26,484),n.stroke();let a=[118,210,155,284,190,336,226,170,256,204,300,162,236,182,320,245];for(let h=0;h<a.length;h++){let f=a[h],d=166+h*36,u=23+h%3*4;n.fillStyle="#0b1727",n.fillRect(d,484-f,u,f),n.fillStyle=h%2?"rgba(87, 229, 255, 0.55)":"rgba(255, 83, 202, 0.4)",n.fillRect(d,484-f,u,2),n.fillStyle="rgba(115, 216, 241, 0.24)";for(let p=0;p<Math.floor(f/18);p++)n.fillRect(d+4,484-f+10+p*18,4,2),n.fillRect(d+13,484-f+10+p*18,4,2)}n.fillStyle="rgba(104, 225, 255, 0.12)",n.fillRect(142,54,620,1),n.restore(),n.fillStyle="rgba(11, 26, 43, 0.9)",n.fillRect(782,35,242,541),n.strokeStyle="rgba(103, 185, 223, 0.16)",n.beginPath(),n.moveTo(782,35),n.lineTo(782,576),n.stroke(),n.font=`600 12px ${wt}`,n.fillStyle="#c0e9ff",n.fillText("SCENE / \u5149\u4E0E\u73BB\u7483",802,72),n.fillStyle="rgba(146, 194, 219, 0.7)",n.font=`11px ${wt}`,[["IBL","PMREM \xD7 3"],["SHADOW","4096 / SOFT"],["GTAO","0.35 / 16"],["BLOOM","0.16 / 0.35"],["EXPOSURE","1.12 NIGHT"],["GLASS","IOR 1.50 / THIN"]].forEach(([h,f],d)=>{n.fillStyle="rgba(136, 182, 208, 0.62)",n.fillText(h,802,112+d*31),n.fillStyle="#93e9ff",n.fillText(f,896,112+d*31)}),n.fillStyle="rgba(255, 197, 119, 0.7)",n.font=`10px ${wt}`,n.fillText("FRAME 000487 / 24 FPS",802,546),n.fillStyle="rgba(134, 185, 214, 0.5)",n.fillText("CLICK TO INSPECT TERRARIUM",802,562),n.globalAlpha=.16,n.fillStyle="#000";for(let h=0;h<576;h+=4)n.fillRect(0,h,1024,1);n.globalAlpha=1;let l=n.createRadialGradient(1024*.45,576*.45,576*.2,1024*.5,576*.5,1024*.72);return l.addColorStop(0,"rgba(0,0,0,0)"),l.addColorStop(1,"rgba(0,0,0,0.38)"),n.fillStyle=l,n.fillRect(0,0,1024,576),Gt(t)}function Ep(){let t=Ft(1024,256),n=t.getContext("2d"),s=n.createLinearGradient(0,0,1024,256);s.addColorStop(0,"#242018"),s.addColorStop(.45,"#15130e"),s.addColorStop(1,"#332a1d"),n.fillStyle=s,n.fillRect(0,0,1024,256),n.strokeStyle="rgba(202, 167, 103, 0.76)",n.lineWidth=4,n.strokeRect(16,16,992,224),n.strokeStyle="rgba(202, 167, 103, 0.34)",n.lineWidth=1,n.strokeRect(27,27,970,202),n.textAlign="center",n.fillStyle="rgba(236, 213, 166, 0.94)",n.font=`600 73px ${Dh}`,n.fillText("NEON RAIN",1024/2,112),n.fillStyle="rgba(204, 175, 121, 0.85)",n.font=`600 25px ${wt}`,n.fillText("SECTOR 08  \xB7  OBSERVATION TERRARIUM  \xB7  2088",1024/2,168),n.fillStyle="rgba(203, 172, 111, 0.6)",n.font=`400 18px ${wt}`,n.fillText("RAIN / GLASS / LIGHT / MEMORY",1024/2,207);let o=Dt(88);for(let r=0;r<70;r++)n.fillStyle=`rgba(240, 209, 151, ${o.range(.02,.16)})`,n.fillRect(o.range(30,994),o.range(20,236),o.range(1,12),o.range(.6,2));return Gt(t)}function Sp(){let t=Ft(1024,704),n=t.getContext("2d");n.fillStyle="#0b2232",n.fillRect(0,0,1024,704);let s=n.createLinearGradient(0,0,1024,704);s.addColorStop(0,"rgba(67, 157, 188, 0.16)"),s.addColorStop(1,"rgba(10, 24, 37, 0.04)"),n.fillStyle=s,n.fillRect(0,0,1024,704),n.strokeStyle="rgba(142, 221, 237, 0.14)",n.lineWidth=1;for(let h=0;h<=1024;h+=32)n.beginPath(),n.moveTo(h+.5,0),n.lineTo(h+.5,704),n.stroke();for(let h=0;h<=704;h+=32)n.beginPath(),n.moveTo(0,h+.5),n.lineTo(1024,h+.5),n.stroke();n.strokeStyle="rgba(166, 235, 248, 0.54)",n.lineWidth=2,n.strokeRect(48,42,928,620),n.strokeStyle="rgba(166, 235, 248, 0.2)",n.strokeRect(64,58,896,588),n.fillStyle="rgba(190, 242, 251, 0.92)",n.font=`600 35px ${wt}`,n.fillText("NEON RAIN // TERRARIUM STUDY",92,120),n.fillStyle="rgba(160, 219, 236, 0.65)",n.font=`15px ${wt}`,n.fillText("SECTOR 08 \xB7 DISPLAY OBJECT 04 \xB7 SCALE 1:24 \xB7 REV C",94,149);let o=300,r=212,a=424,c=300;n.strokeStyle="rgba(210, 246, 250, 0.78)",n.lineWidth=3,n.strokeRect(o,r,a,c),n.strokeStyle="rgba(112, 233, 255, 0.8)",n.lineWidth=2,n.strokeRect(o+18,r+14,a-36,c-26);for(let h=0;h<9;h++){let f=26+h%3*7,d=74+h*37%120;n.fillStyle=h%2?"rgba(255, 104, 204, 0.18)":"rgba(92, 221, 255, 0.18)",n.fillRect(o+38+h*39,r+c-56-d,f,d),n.strokeStyle=h%2?"rgba(255, 115, 212, 0.7)":"rgba(96, 231, 255, 0.7)",n.strokeRect(o+38+h*39,r+c-56-d,f,d)}return n.strokeStyle="rgba(204, 246, 250, 0.52)",n.lineWidth=1,n.beginPath(),n.moveTo(o+a/2,r-34),n.lineTo(o+a/2,r+c+34),n.moveTo(o-34,r+c/2),n.lineTo(o+a+34,r+c/2),n.stroke(),n.fillStyle="rgba(214, 250, 253, 0.7)",n.font=`13px ${wt}`,n.fillText("CAM 00",o+a/2-28,r-44),n.fillText("504 \xD7 648",o+42,r+24),n.fillText("TANK 608 \xD7 472 \xD7 190",o+250,r+24),n.fillStyle="rgba(180, 236, 245, 0.62)",n.font=`14px ${wt}`,[["01","GLASS 3mm \xB7 FLOAT","DIFFUSION"],["02","CITY LIGHT 23:48","WARM LAMP 2700K"],["03","RAIN / 98% / WIND 2.2","CONTAINED"],["04","MONITOR / OBSERVATION","REMOTE CAM"]].forEach((h,f)=>{let u=404+f*57;n.strokeStyle="rgba(171, 233, 243, 0.38)",n.strokeRect(94,u-23,166,36),n.fillStyle="rgba(182, 240, 249, 0.8)",n.fillText(h[0],106,u+2),n.fillStyle="rgba(158, 219, 233, 0.7)",n.font=`11px ${wt}`,n.fillText(h[1],133,u-4),n.fillText(h[2],133,u+10),n.font=`14px ${wt}`}),n.save(),n.translate(850,606),n.rotate(-.12),n.strokeStyle="rgba(255, 111, 195, 0.7)",n.lineWidth=3,n.strokeRect(-84,-28,168,56),n.fillStyle="rgba(255, 116, 199, 0.82)",n.font=`600 17px ${wt}`,n.fillText("REV C / APPROVED",-68,5),n.restore(),Gt(t)}function Tp(){let t=Ft(1024,352),n=t.getContext("2d");n.fillStyle="#090b0f",n.fillRect(0,0,1024,352);let s=5,o=15,r=18,a=(1024-r*2)/o,c=(352-r*2)/s,l=["ESC","1","2","3","4","5","6","7","8","9","0","-","=","BK","DEL","TAB","Q","W","E","R","T","Y","U","I","O","P","[","]","\\","PG","CAP","A","S","D","F","G","H","J","K","L",";","'","ENT","SHIFT","\u2191","SHIFT","Z","X","C","V","B","N","M",",",".","/","SHIFT","SHIFT","\u2190","\u2193","CTRL","WIN","ALT","","","","SPACE","","","","","ALT","FN","\u2190","\u2192"],h=Dt(901);for(let f=0;f<s;f++)for(let d=0;d<o;d++){let u=r+d*a+3,p=r+f*c+3,g=a-6,m=c-6;n.fillStyle="#141a22",ft(n,u,p,g,m,6),n.fill(),n.strokeStyle="rgba(101, 169, 198, 0.2)",n.lineWidth=1,n.stroke();let y=d<7?"rgba(255, 78, 199, 0.16)":"rgba(74, 224, 255, 0.15)";n.fillStyle=y,ft(n,u+3,p+m-6,g-6,3,2),n.fill();let x=l[f*o+d]||"";x&&(n.fillStyle="rgba(204, 232, 244, 0.64)",n.font=`${x.length>2?11:14}px ${wt}`,n.fillText(x,u+8,p+m*.6)),h.chance(.2)&&(n.fillStyle="rgba(0,0,0,0.16)",n.fillRect(u+4,p+4,g-8,1))}return Gt(t)}function _p(){let t=Ft(768,512),n=t.getContext("2d");n.fillStyle="#b7ad95",n.fillRect(0,0,768,512);let s=n.createLinearGradient(0,0,768,0);s.addColorStop(0,"rgba(0,0,0,0.2)"),s.addColorStop(.06,"rgba(0,0,0,0)"),s.addColorStop(.5,"rgba(0,0,0,0.18)"),s.addColorStop(.94,"rgba(0,0,0,0)"),s.addColorStop(1,"rgba(0,0,0,0.18)"),n.fillStyle=s,n.fillRect(0,0,768,512),n.strokeStyle="rgba(60, 61, 57, 0.28)",n.lineWidth=1;for(let a=22;a<768;a+=23)n.beginPath(),n.moveTo(a,0),n.lineTo(a,512),n.stroke();for(let a=20;a<512;a+=23)n.beginPath(),n.moveTo(0,a),n.lineTo(768,a),n.stroke();n.fillStyle="rgba(35, 38, 38, 0.7)",n.font=`600 19px ${wt}`,n.fillText("TERRARIUM / LIGHT TEST 17",34,44),n.font=`13px ${wt}`,n.fillStyle="rgba(50, 54, 54, 0.72)";for(let a=0;a<6;a++)n.fillText(["- rain should stay inside","- bloom too strong? try .16","- fix glass seam top right","- warm lamp vs cyan city","- day: keep shadows soft","- check 4096 @ desk view"][a],34,78+a*27);n.strokeStyle="rgba(30, 43, 48, 0.8)",n.lineWidth=2,n.strokeRect(404,76,316,184),n.beginPath(),n.moveTo(418,88),n.lineTo(418,250),n.lineTo(706,250),n.moveTo(436,236),n.lineTo(436,142),n.lineTo(456,142),n.lineTo(456,195),n.lineTo(482,195),n.lineTo(482,105),n.lineTo(506,105),n.lineTo(506,228),n.moveTo(548,228),n.lineTo(548,126),n.lineTo(572,126),n.lineTo(572,176),n.lineTo(596,176),n.lineTo(596,108),n.lineTo(622,108),n.lineTo(622,232),n.moveTo(656,232),n.lineTo(656,164),n.lineTo(690,164),n.lineTo(690,232),n.stroke(),n.fillStyle="rgba(40, 48, 50, 0.7)",n.font=`11px ${wt}`,n.fillText("A-A / GLASS",408,278),n.fillText("LAMP 2700K \u2192",420,304),n.strokeStyle="rgba(40, 48, 50, 0.55)",n.beginPath(),n.moveTo(420,310),n.lineTo(680,310),n.stroke(),["414","516","620","704"].forEach((a,c)=>{n.fillText(a,420+c*75,326),n.beginPath(),n.moveTo(420+c*75,312),n.lineTo(420+c*75,318),n.stroke()}),n.strokeStyle="rgba(255, 143, 206, 0.45)",n.lineWidth=6,n.beginPath(),n.moveTo(29,66),n.lineTo(279,66),n.stroke(),n.strokeStyle="rgba(82, 187, 255, 0.35)",n.lineWidth=4,n.beginPath(),n.moveTo(29,198),n.lineTo(277,198),n.stroke(),n.fillStyle="rgba(255, 87, 68, 0.1)",n.fillRect(34,332,318,134),n.strokeStyle="rgba(158, 45, 31, 0.82)",n.lineWidth=3,n.strokeRect(34,332,318,134),n.fillStyle="rgba(151, 40, 27, 0.96)",n.font=`700 40px ${Dh}`,n.fillText("ASSIGNMENT 5",50,380),n.fillStyle="rgba(42, 50, 52, 0.88)",n.font=`700 20px ${wt}`,n.fillText("OPEN PORTFOLIO \u2197",50,413),n.strokeStyle="rgba(151, 40, 27, 0.72)",n.lineWidth=2,n.beginPath(),n.moveTo(50,426),n.lineTo(196,426),n.stroke(),n.fillStyle="rgba(70, 78, 78, 0.72)",n.font=`11px ${wt}`,n.fillText("DONGRUNXI.GITHUB.IO/ASSIGNMENT5",50,448);let r=Dt(44);for(let a=0;a<400;a++)n.fillStyle=`rgba(57, 53, 47, ${r.range(.015,.05)})`,n.fillRect(r.range(0,768),r.range(0,512),r.range(1,4),r.range(1,2));return Gt(t)}var Vr,wp=bt(()=>{Ct();Ui();kr();Vr=(i,e,t)=>(i.wrapS=un,i.wrapT=un,i.repeat.set(e,t),i)});function zt(i={}){return new Nt({fog:!1,...i})}function zi(i,e,t){let n=i.clone();return n.repeat.set(e,t),n.needsUpdate=!0,n}function ke(i,e,t,n=0,s=0,o=0,r={}){let a=new X(e,t);return a.position.set(n,s,o),r.rotation&&a.rotation.set(...r.rotation),r.name&&(a.name=r.name),a.castShadow=!1,a.receiveShadow=!1,a.userData.noKeyShadow=!0,i.add(a),a}function Yn(i,e,t,n=.5,s=2){return new Ne(i,e,t,s,n)}function rf(i,e,t,n,s,o,r=10){let a=new Xe(n,n,1,r,1,!1),c=ke(i,a,s,0,0,0,{name:o}),l=Ys(c,e,t);return c.scale.y=l,c}function iM(i,e,t,n){let s=i.attributes.position,o=i.attributes.uv;if(o){for(let r=0;r<s.count;r++)o.setXY(r,(s.getX(r)-e)/n,(s.getY(r)-t)/n);o.needsUpdate=!0}}function Ap({scene:i,sky:e}){let t=new tt;t.name="terrarium-room",t.visible=!1,t.userData.noKeyShadow=!0;let n=new tt;n.name="terrarium-lights";let s={mode:"night",presentation:"city",lampOverride:null,monitorOn:!0,mugSteam:!1,rgbIndex:0,leafSway:.8},o={uLeafSway:{value:s.leafSway},uLeafSwayTime:{value:0},uLeafSwayBase:{value:wi.desk.topY+86}},r=yp(4),a=vp(9),c=xp(21),l=zi(r.map,4.2,3.4),h=zi(r.roughnessMap,4.2,3.4),f=zi(r.map,1.3,1.65),d=zi(r.roughnessMap,1.3,1.65),u=zi(r.map,5.5,5.2),p=zi(r.roughnessMap,5.5,5.2),g=zi(a.map,2.4,1.8),m=zi(a.roughnessMap,2.4,1.8),y=zi(c.map,1,1),x=zi(c.roughnessMap,1,1),v=bp(),M=Mp(),P=Ep(),T=Sp(),R=Tp(),w=_p(),I={deskWood:zt({map:l,roughnessMap:h,roughness:1,metalness:0,color:16777215,envMapIntensity:.38}),baseWood:zt({map:f,roughnessMap:d,roughness:1,metalness:0,color:15851984,envMapIntensity:.42}),floorWood:zt({map:u,roughnessMap:p,roughness:1,metalness:0,color:12166028,envMapIntensity:.24}),baseTop:zt({map:f,roughnessMap:d,roughness:1,metalness:0,color:13350047,envMapIntensity:.3}),wallPaint:zt({map:g,roughnessMap:m,roughness:1,metalness:0,color:15001578,envMapIntensity:.22}),slatWall:zt({map:y,roughnessMap:x,roughness:1,metalness:0,color:16777215,envMapIntensity:.28}),ceiling:zt({color:658705,roughness:.9,metalness:0,envMapIntensity:.16}),mat:zt({map:v,roughness:.72,metalness:.02,color:16777215,envMapIntensity:.26}),terrain:zt({color:396049,roughness:.26,metalness:.4,envMapIntensity:.7}),brass:zt({color:10582852,roughness:.31,metalness:.9,envMapIntensity:.95}),darkBrass:zt({color:6047016,roughness:.38,metalness:.86,envMapIntensity:.72}),bronze:zt({color:1840914,roughness:.39,metalness:.84,envMapIntensity:.58}),blackMetal:zt({color:658448,roughness:.43,metalness:.72,envMapIntensity:.45}),monitorBody:zt({color:724499,roughness:.38,metalness:.38,envMapIntensity:.45}),keyboardBody:zt({color:658706,roughness:.56,metalness:.18,envMapIntensity:.35}),mouseBody:zt({color:856343,roughness:.32,metalness:.3,envMapIntensity:.48}),ceramic:zt({color:2305333,roughness:.29,metalness:.05,envMapIntensity:.55}),paper:zt({map:w,roughness:.86,metalness:0,color:15919831,envMapIntensity:.12}),paperEdge:zt({color:12103061,roughness:.92,metalness:0,envMapIntensity:.1}),notebookLeather:zt({color:1776673,roughness:.64,metalness:.07,envMapIntensity:.32}),plantPot:zt({color:2106923,roughness:.55,metalness:.12,envMapIntensity:.32}),leaf:zt({color:4159051,roughness:.62,metalness:0,envMapIntensity:.28}),stem:zt({color:2639918,roughness:.7,metalness:0,envMapIntensity:.22}),plaque:zt({map:P,roughness:.38,metalness:.48,envMapIntensity:.72,color:16777215}),blueprint:zt({map:T,roughness:.82,metalness:.02,envMapIntensity:.14,color:16777215}),screen:new St({map:M,color:15923199,toneMapped:!1,fog:!1}),keys:new St({map:R,color:11977681,toneMapped:!1,fog:!1}),lampShade:zt({color:1906707,roughness:.36,metalness:.8,envMapIntensity:.55,side:_t}),lampInner:zt({color:2891283,roughness:.5,metalness:.25,envMapIntensity:.2,emissive:16757353,emissiveIntensity:1.4,side:Sn}),bulb:new St({color:16770493,toneMapped:!1,fog:!1}),windowGlass:new ai({color:8300987,roughness:.04,metalness:0,ior:1.5,transparent:!0,opacity:.055,envMapIntensity:1.3,depthWrite:!1,side:vi,fog:!1,clearcoat:1,clearcoatRoughness:.03}),glass:new ai({color:10409176,roughness:.035,metalness:0,ior:1.5,transparent:!0,opacity:.06,envMapIntensity:1,depthWrite:!1,side:vi,fog:!1,clearcoat:1,clearcoatRoughness:.025})},b=(Pe,Qe,$e)=>{let Ge=Number($e).toFixed(2);Pe.onBeforeCompile=xt=>{xt.uniforms.uLeafSway=o.uLeafSway,xt.uniforms.uLeafSwayTime=o.uLeafSwayTime,xt.uniforms.uLeafSwayBase=o.uLeafSwayBase,xt.vertexShader=xt.vertexShader.replace("#include <common>",`#include <common>
uniform float uLeafSway;
uniform float uLeafSwayTime;
uniform float uLeafSwayBase;`).replace("#include <begin_vertex>",`#include <begin_vertex>
          float leafSwayHeight = clamp((position.y - uLeafSwayBase) / 92.0, 0.0, 1.0);
          transformed.x += sin(uLeafSwayTime * 2.25 + position.z * 0.026 + position.y * 0.012) * leafSwayHeight * uLeafSway * ${Ge};
          transformed.z += cos(uLeafSwayTime * 1.72 + position.x * 0.022) * leafSwayHeight * uLeafSway * 0.62 * ${Ge};`)},Pe.customProgramCacheKey=()=>Qe};b(I.leaf,"neon-rain-terrarium-leaf-sway",1),b(I.stem,"neon-rain-terrarium-stem-sway",.86);let E=wi.tank,H=wi.room,U=wi.desk,z=wi.mat,C=E.baseTop-E.baseBottom;ke(t,Yn(E.baseX*2,C,E.baseZMax-E.baseZMin,5,3),I.baseWood,0,(E.baseTop+E.baseBottom)/2,(E.baseZMin+E.baseZMax)/2,{name:"tank-plinth"});let N=E.baseTop-1.4;ke(t,new be(E.baseX*2+2,1.6,4),I.brass,0,N,E.baseZMax+1.2,{name:"plinth-trim-front"}),ke(t,new be(E.baseX*2+2,1.6,4),I.brass,0,N,E.baseZMin-1.2,{name:"plinth-trim-back"}),ke(t,new be(4,1.6,E.baseZMax-E.baseZMin+2.4),I.brass,E.baseX+1.2,N,(E.baseZMin+E.baseZMax)/2,{name:"plinth-trim-right"}),ke(t,new be(4,1.6,E.baseZMax-E.baseZMin+2.4),I.brass,-E.baseX-1.2,N,(E.baseZMin+E.baseZMax)/2,{name:"plinth-trim-left"});let O=.3,B=-O/2,q=new tt;q.name="terrarium-terrain";let F=(Pe,Qe,$e,Ge)=>{ke(q,new be(Pe,O,Qe),I.terrain,$e,B,Ge)};F(86,608,-193,-108),F(86,608,193,-108),F(300,22,0,-401),F(300,26,0,183),t.add(q);let oe=E.baseTop,k=186.3,ae=oe+k/2,W=ke(t,Yn(478,k,3,.8,2),I.glass,0,ae,197.5,{name:"glass-front"});W.renderOrder=6;let j=ke(t,Yn(478,k,3,.8,2),I.glass,0,ae,-413.5,{name:"glass-back"});j.renderOrder=6;let me=ke(t,Yn(3,k,614,.8,2),I.glass,-237.5,ae,-108,{name:"glass-left"});me.renderOrder=6;let Q=ke(t,Yn(3,k,614,.8,2),I.glass,237.5,ae,-108,{name:"glass-right"});Q.renderOrder=6;let Ae=ke(t,Yn(478,3,614,.8,2),I.glass,0,187.5,-108,{name:"glass-top"});Ae.renderOrder=6;let re=190.5;for(let Pe of[-239,239])for(let Qe of[-415,199])ke(t,new be(5,196,5),I.bronze,Pe,94,Qe,{name:"tank-post"}),ke(t,new be(11,5,11),I.brass,Pe,192,Qe,{name:"tank-post-cap"});ke(t,new be(483,5,5),I.bronze,0,re,199,{name:"tank-rim-front"}),ke(t,new be(483,5,5),I.bronze,0,re,-415,{name:"tank-rim-back"}),ke(t,new be(5,5,619),I.bronze,239,re,-108,{name:"tank-rim-right"}),ke(t,new be(5,5,619),I.bronze,-239,re,-108,{name:"tank-rim-left"}),ke(t,new be(164,4,5),I.brass,0,197,-108,{name:"lid-handle"});for(let Pe of[-78,78])ke(t,new be(6,12,8),I.bronze,Pe,192.5,-108);let ye=-28;ke(t,new be(194,50,3),I.bronze,0,ye,E.baseZMax+1.4,{name:"plaque-backing"}),ke(t,new rt(180,45),I.plaque,0,ye,E.baseZMax+3.05,{name:"plaque"});let Se=new St({color:5957631,toneMapped:!1,fog:!1});ke(t,new ms(2.4,16),Se,181,-45,E.baseZMax+.35,{name:"status-led"});let K=H.halfWidth,S=H.backZ,$=H.frontZ,le=H.floorY,te=H.ceilingY,ee=H.window,Ie=(S+$)/2,_e=te-le,L=$-S,A=(le+te)/2,Z=new Ni;Z.moveTo(-K,le),Z.lineTo(K,le),Z.lineTo(K,te),Z.lineTo(-K,te),Z.closePath();let ce=new zs;ce.moveTo(-ee.x,ee.y0),ce.lineTo(-ee.x,ee.y1),ce.lineTo(ee.x,ee.y1),ce.lineTo(ee.x,ee.y0),ce.closePath(),Z.holes.push(ce);let ve=new Cr(Z);iM(ve,-K,le,640),ke(t,ve,I.slatWall,0,0,S,{name:"wall-back"}),ke(t,new rt(L,_e),I.wallPaint,-K,A,Ie,{rotation:[0,Math.PI/2,0],name:"wall-left"}),ke(t,new rt(L,_e),I.wallPaint,K,A,Ie,{rotation:[0,-Math.PI/2,0],name:"wall-right"}),ke(t,new rt(K*2,_e),I.wallPaint,0,A,$,{rotation:[0,Math.PI,0],name:"wall-front"}),ke(t,new rt(K*2,L),I.floorWood,0,le,Ie,{rotation:[-Math.PI/2,0,0],name:"floor"}),ke(t,new rt(K*2,L),I.ceiling,0,te,Ie,{rotation:[Math.PI/2,0,0],name:"ceiling"}),ke(t,new rt(ee.x*2,ee.y1-ee.y0),I.windowGlass,0,(ee.y0+ee.y1)/2,S+8,{name:"window-pane"}).renderOrder=5;let he=new ct({uniforms:{uTime:{value:0},uOpacity:{value:.78}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uOpacity;
      varying vec2 vUv;

      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      float rainLayer(vec2 uv, float t, float cols, float rows, float speed, float seed) {
        vec2 g = vec2(uv.x * cols, uv.y * rows + t * speed + seed * 11.7);
        vec2 id = floor(g);
        vec2 f = fract(g);
        float rnd = hash21(id + seed);
        float cx = 0.24 + 0.52 * hash21(id * 1.73 + 3.1);
        float width = 0.012 + 0.028 * rnd;
        float line = smoothstep(width, 0.0, abs(f.x - cx));
        float tail = smoothstep(0.0, 0.24, f.y) * (1.0 - smoothstep(0.55, 0.95, f.y));
        return line * tail * step(0.7, rnd);
      }

      void main() {
        vec2 uv = vUv;
        float rain = 0.0;
        rain += rainLayer(uv, uTime, 17.0, 7.0, 0.17, 1.0) * 0.9;
        rain += rainLayer(uv, uTime * 1.25, 31.0, 11.0, 0.2, 2.0) * 0.6;
        rain += rainLayer(uv, uTime * 0.8, 9.0, 4.0, 0.11, 3.0) * 1.1;

        // Tiny static condensation beads so the larger streaks have company.
        vec2 bead = vec2(uv.x * 92.0, uv.y * 54.0 + uTime * 0.25);
        float beadCell = hash21(floor(bead) + 5.0);
        float beadDot = smoothstep(0.22, 0.0, length(fract(bead) - 0.5));
        rain += step(0.9, beadCell) * beadDot * 0.32;

        vec3 base = vec3(0.012, 0.03, 0.055);
        vec3 streak = vec3(0.55, 0.8, 0.98);
        vec3 color = mix(base, streak, rain);
        float film = 0.12 + 0.06 * smoothstep(0.0, 0.45, uv.y);
        float alpha = film + rain * 0.42;
        gl_FragColor = vec4(color, min(alpha, 0.72) * uOpacity);
      }
    `,transparent:!0,depthWrite:!1,blending:Un,toneMapped:!1,fog:!1}),we=ke(t,new rt(ee.x*2,ee.y1-ee.y0),he,0,(ee.y0+ee.y1)/2,S+16,{name:"window-rain"});we.renderOrder=5,yn((Pe,Qe)=>{he.uniforms.uTime.value=Qe});let Te=70,G=S+22;ke(t,new be(60,ee.y1-ee.y0+120,Te),I.bronze,-ee.x-30,(ee.y0+ee.y1)/2,G,{name:"window-frame-left"}),ke(t,new be(60,ee.y1-ee.y0+120,Te),I.bronze,ee.x+30,(ee.y0+ee.y1)/2,G,{name:"window-frame-right"}),ke(t,new be(ee.x*2+120,60,Te),I.bronze,0,ee.y1+30,G,{name:"window-frame-top"}),ke(t,new be(ee.x*2+120,60,Te),I.bronze,0,ee.y0-30,G,{name:"window-frame-bottom"}),ke(t,new be(30,ee.y1-ee.y0,44),I.bronze,-ee.x/3,(ee.y0+ee.y1)/2,S+30,{name:"window-mullion-a"}),ke(t,new be(30,ee.y1-ee.y0,44),I.bronze,ee.x/3,(ee.y0+ee.y1)/2,S+30,{name:"window-mullion-b"}),ke(t,new be(ee.x*2,30,44),I.bronze,0,(ee.y0+ee.y1)/2,S+30,{name:"window-mullion-h"}),ke(t,new be(ee.x*2+140,22,150),I.darkBrass,0,ee.y0-70,S+110,{name:"window-sill"}),ke(t,new be(770,540,12),I.bronze,1440,760,S+14,{name:"blueprint-frame"}),ke(t,new rt(720,495),I.blueprint,1440,760,S+20.8,{name:"blueprint-poster"}),ke(t,new be(K*2,90,18),I.bronze,0,le+45,S+9,{name:"baseboard-back"}),ke(t,new be(18,90,L),I.bronze,-K+9,le+45,Ie,{name:"baseboard-left"}),ke(t,new be(18,90,L),I.bronze,K-9,le+45,Ie,{name:"baseboard-right"}),ke(t,Yn(U.x*2,U.thickness,U.zMax-U.zMin,9,4),I.deskWood,0,U.topY-U.thickness/2,(U.zMin+U.zMax)/2,{name:"desk-top"});let ue=U.topY-U.thickness;for(let Pe of[-1050,1050])for(let Qe of[-900,800])ke(t,new be(64,ue-le,64),I.blackMetal,Pe,(ue+le)/2,Qe,{name:"desk-leg"});ke(t,new be(1960,26,48),I.blackMetal,0,U.topY-U.thickness-13,-960,{name:"desk-apron"});let ne=z.xMax-z.xMin,Re=z.zMax-z.zMin;ke(t,Yn(ne,z.thickness,Re,.5,2),I.mat,(z.xMin+z.xMax)/2,z.topY-z.thickness/2,(z.zMin+z.zMax)/2,{name:"workmat"});let Ye=new tt;Ye.name="monitor",t.add(Ye),ke(Ye,Yn(300,18,190,4,2),I.monitorBody,-720,U.topY+9,-770,{name:"monitor-foot"}),ke(Ye,new be(58,168,52),I.monitorBody,-720,U.topY+100,-782,{name:"monitor-neck"}),ke(Ye,Yn(736,432,32,7,3),I.monitorBody,-720,322,-758,{name:"monitor-shell"});let He=ke(Ye,new rt(690,392),I.screen,-720,326,-741.7,{name:"monitor-screen"});He.renderOrder=0;let Ce=zt({color:14268765,roughness:.82,metalness:0,envMapIntensity:.12});ke(Ye,new rt(72,72),Ce,-1020,148,-741.2,{name:"sticky-note",rotation:[0,0,.06]});let st=new tt;st.name="keyboard",t.add(st),ke(st,Yn(580,18,200,5,2),I.keyboardBody,0,z.topY+9,520,{name:"keyboard-body"});let ot=ke(st,new rt(558,182),I.keys,0,z.topY+18.2,520,{name:"keyboard-keys",rotation:[-Math.PI/2,0,0]});ot.renderOrder=1;let vt=new St({color:new Ue(2872575),toneMapped:!1,fog:!1});ke(st,new be(530,1.2,1.2),vt,0,z.topY+1.2,621,{name:"keyboard-underglow"}),ke(t,Yn(82,31,124,10,3),I.mouseBody,410,z.topY+15.5,520,{name:"mouse"}),ke(t,Yn(14,8,32,3,2),I.blackMetal,410,z.topY+32.5,512,{name:"mouse-wheel"});let V=new tt;V.name="desk-lamp",t.add(V);let Oe=new _(870,U.topY,-610);ke(V,new Xe(95,102,24,32),I.blackMetal,Oe.x,Oe.y+12,Oe.z,{name:"lamp-base"});let fe=new _(Oe.x,Oe.y+24,Oe.z),xe=new _(Oe.x,292,Oe.z),Be=new _(658,408,-486),We=new _(556,336,-370);rf(V,fe,xe,11,I.blackMetal,"lamp-post"),rf(V,xe,Be,9,I.blackMetal,"lamp-arm"),ke(V,new ht(20,16,10),I.brass,xe.x,xe.y,xe.z,{name:"lamp-joint"}),ke(V,new ht(15,14,9),I.brass,Be.x,Be.y,Be.z,{name:"lamp-joint-head"});let yt=ke(V,new Qn(122,172,32,1,!0),I.lampShade,0,0,0,{name:"lamp-shade"});Ys(yt,We,Be),yt.scale.y=1;let jt=ke(V,new Qn(112,160,32,1,!0),I.lampInner,0,0,0,{name:"lamp-shade-inner"});Ys(jt,We,Be);let hn=We.clone().lerp(Be,.22);ke(V,new ht(18,18,12),I.bulb,hn.x,hn.y,hn.z,{name:"lamp-bulb"});let pt=new tt;pt.name="mug",t.add(pt),ke(pt,new Xe(40,34,92,32,1,!0),I.ceramic,650,z.topY+46,235,{name:"mug-body"}),ke(pt,new ms(34,32),I.ceramic,650,z.topY+.2,235,{name:"mug-bottom",rotation:[-Math.PI/2,0,0]});let In=new St({color:1051400,toneMapped:!1,fog:!1});ke(pt,new ms(34.5,32),In,650,z.topY+82.5,235,{name:"coffee",rotation:[-Math.PI/2,0,0]}),ke(pt,new gt(27,7.5,12,24,Math.PI),I.ceramic,690,z.topY+47,235,{name:"mug-handle",rotation:[0,0,-Math.PI/2]}).scale.set(1,1.05,1);let Ai=new tt;Ai.name="mug-steam",Ai.visible=!1,t.add(Ai);let Zr=z.topY+96,Ci=[];for(let Pe=0;Pe<5;Pe++){let Qe=Qt(13886447,34,0,{renderOrder:4});Qe.position.set(650,Zr,235),Qe.userData.phase=Pe/5,Qe.userData.lateral=.55+Pe*.23,Qe.userData.speed=.23+Pe*.017,Qe.material.opacity=0,Ai.add(Qe),Ci.push(Qe)}let ti=new tt;ti.name="sketchbook",t.add(ti);let $i=-515,es=545;ke(ti,Yn(478,16,312,4,2),I.notebookLeather,$i,z.topY+8,es,{name:"sketchbook-cover"});for(let Pe of[-1,1])ke(ti,new be(222,16,292),I.paperEdge,$i+Pe*112,z.topY+24,es,{name:"sketchbook-paper-block"});ke(ti,new rt(466,290),I.paper,$i,z.topY+32.4,es,{name:"sketchbook-pages",rotation:[-Math.PI/2,0,0]});for(let Pe=-5;Pe<=5;Pe++)ke(ti,new gt(5,1.8,6,14),I.darkBrass,$i,z.topY+33,es+Pe*26,{rotation:[Math.PI/2,0,0],name:"sketchbook-ring"});let fi=new tt;fi.name="pen",ti.add(fi),ke(fi,new Xe(3.4,3.4,150,10),I.brass,0,0,0,{rotation:[0,0,Math.PI/2]}),ke(fi,new Qn(4.2,22,10),I.brass,85,0,0,{rotation:[0,0,-Math.PI/2]}),fi.position.set($i+84,z.topY+40,es+112),fi.rotation.y=.28;let Pi=new tt;Pi.name="plant",t.add(Pi),ke(Pi,new Xe(52,42,92,24),I.plantPot,-1010,U.topY+46,-690,{name:"plant-pot"}),ke(Pi,new gt(51,5.5,10,24),I.plantPot,-1010,U.topY+91,-690,{name:"plant-rim"});let Ii=Dt(507),Kr=[];for(let Pe=0;Pe<16;Pe++){let Qe=Pe/16*Math.PI*2+Ii.range(-.18,.18),$e=Ii.range(.15,.8),Ge=Ii.range(26,66),xt=Ii.range(78,190),mt=new ht(1,7,5);mt.scale(8.5,Ii.range(42,72),4.2),mt.rotateZ($e*(Pe%2?.76:.52)),mt.rotateY(Qe),mt.translate(-1010+Math.cos(Qe)*Ge,U.topY+xt,-690+Math.sin(Qe)*Ge),Kr.push(mt)}let Jo=ke(Pi,vn(Kr,!1),I.leaf,0,0,0,{name:"plant-leaves"});Jo.frustumCulled=!1;for(let Pe=0;Pe<6;Pe++){let Qe=Pe/6*Math.PI*2+.3,$e=new _(-1010,U.topY+90,-690),Ge=new _(-1010+Math.cos(Qe)*36,U.topY+168,-690+Math.sin(Qe)*36);rf(Pi,$e,Ge,3.2,I.stem,"plant-stem",6)}let Bi=new X(new ht(6e3,48,32),e.material);Bi.name="terrarium-window-sky",Bi.frustumCulled=!1,Bi.renderOrder=-20,Bi.layers.set(wi.outerLayer),t.add(Bi),t.updateWorldMatrix(!0,!0);let Kl=[["monitor",Ye],["keyboard",st],["lamp",V],["mug",pt],["notebook",ti],["plant",Pi]].map(([Pe,Qe])=>({id:Pe,box:new Ki().setFromObject(Qe).expandByScalar(8)})),di=new gs(5401599,0);di.name="terrarium-window-light",di.position.set(0,1200,-2400),di.target.position.set(0,90,-100),di.castShadow=!1,n.add(di,di.target);let D=new fl(16757355,0,2400,.75,.9,2);D.name="terrarium-lamp-light",D.position.copy(hn),D.target.position.set(50,-20,200),D.castShadow=!1,n.add(D,D.target);let Y=new gs(16763283,0);Y.name="terrarium-studio-bounce",Y.position.set(760,640,1800),Y.target.position.set(0,60,-60),Y.castShadow=!1,n.add(Y,Y.target);let ie=On(t,{name:"terrarium-static"}),se=new _,J=new _,Le=new St({visible:!1}),Ve=[];for(let{id:Pe,box:Qe}of Kl){Qe.getSize(se),Qe.getCenter(J);let $e=new X(new be(se.x,se.y,se.z),Le);$e.name=`hit-${Pe}`,$e.position.copy(J),$e.visible=!1,$e.userData.interaction=Pe,$e.userData.noKeyShadow=!0,$e.updateMatrixWorld(!0),t.add($e),Ve.push($e)}t.traverse(Pe=>{(Pe.isMesh||Pe.isPoints||Pe.isSprite||Pe.isLine)&&(Pe.layers.set(wi.roomLayer),Pe.userData.noKeyShadow=!0)}),Bi.layers.set(wi.outerLayer),i.add(t,n);function qe(){let Pe=Yo[s.mode]||Yo.night;return s.lampOverride!==null?s.lampOverride:Pe.lamp.intensity>Rp}function Ke(){vt.color.setHex(sf[s.rgbIndex]||sf[0])}function et(){let Pe=Yo[s.mode]||Yo.night,Qe=s.presentation==="desk",$e=Pe.lamp.intensity>Rp;di.color.setHex(Pe.window.color),di.intensity=Qe?Pe.window.intensity:0;let Ge=Pe.lamp.intensity,xt=Pe.lampEmissive;s.lampOverride===!1?(Ge=0,xt=0):s.lampOverride===!0&&!$e&&(Ge=tM,xt=nM),D.color.setHex(Pe.lamp.color),D.intensity=Qe?Ge:0,Y.color.setHex(Pe.bounce.color),Y.intensity=Qe?Pe.bounce.intensity*(s.lampOverride===!1?.28:1):0,Qe&&s.monitorOn&&Pe.screenGlow?I.screen.color.setRGB(...Pe.screenGlow):Qe?I.screen.color.setRGB(.012,.014,.018):I.screen.color.setRGB(.95,.97,1),I.lampInner.emissiveIntensity=Qe?xt:0,I.bulb.color.setHex(Qe&&s.lampOverride!==!1?16764822:3156514)}function it(Pe){Yo[Pe]&&(s.mode=Pe,et())}function je(Pe){s.presentation=Pe==="desk"?"desk":"city",t.visible=s.presentation==="desk",et()}function Rt(Pe){switch(Pe){case"lamp":return qe()?"\u53F0\u706F \xB7 \u70B9\u51FB\u5173\u95ED":"\u53F0\u706F \xB7 \u70B9\u51FB\u6253\u5F00";case"monitor":return s.monitorOn?"\u663E\u793A\u5668 \xB7 \u70B9\u51FB\u7184\u706D":"\u663E\u793A\u5668 \xB7 \u70B9\u51FB\u5524\u9192";case"keyboard":return"\u952E\u76D8\u80CC\u5149 \xB7 \u70B9\u51FB\u6362\u8272";case"mug":return s.mugSteam?"\u9A6C\u514B\u676F \xB7 \u5173\u95ED\u70ED\u6C14":"\u9A6C\u514B\u676F \xB7 \u5192\u51FA\u70ED\u6C14";case"plant":return"\u76C6\u683D \xB7 \u8F7B\u8F7B\u6643\u4E00\u4E0B";case"notebook":return"\u7B14\u8BB0\u672C \xB7 \u6253\u5F00\u4F5C\u54C1\u96C6 \u2197";default:return""}}function Bt(Pe){switch(Pe){case"lamp":return s.lampOverride=!qe(),et(),!0;case"monitor":return s.monitorOn=!s.monitorOn,et(),!0;case"keyboard":return s.rgbIndex=(s.rgbIndex+1)%sf.length,Ke(),!0;case"mug":return s.mugSteam=!s.mugSteam,Ai.visible=s.mugSteam&&s.presentation==="desk",!0;case"plant":return s.leafSway=Math.max(s.leafSway,15),!0;case"notebook":return window.open(wi.assignmentUrl,"_blank","noopener,noreferrer"),!0;default:return!1}}return yn((Pe,Qe)=>{if(s.leafSway+=(.8-s.leafSway)*(1-Math.exp(-Pe*2.4)),o.uLeafSway.value=s.leafSway,o.uLeafSwayTime.value=Qe,s.mugSteam&&s.presentation==="desk"){Ai.visible=!0;for(let $e of Ci){let Ge=$e.userData.phase,xt=(Qe*$e.userData.speed+Ge)%1,mt=$e.userData.lateral;$e.position.set(650+Math.sin(Qe*.62+Ge*8.2)*11*xt*mt,Zr+xt*86,235+Math.cos(Qe*.48+Ge*9.1)*7*xt*mt),$e.material.opacity=Math.sin(Math.PI*xt)*.135*(.75+.25*Math.sin(Qe*1.7+Ge*7));let kn=27+xt*38;$e.scale.set(kn,kn,1)}}else Ai.visible=!1}),Ke(),et(),{room:t,lightRig:n,outerSky:Bi,lights:{window:di,lamp:D,bounce:Y},mergeStats:ie,interactionTargets:Ve,getInteractionLabel:Rt,triggerInteraction:Bt,getInteractionState:()=>({lampOn:qe(),lampOverride:s.lampOverride,monitorOn:s.monitorOn,rgbIndex:s.rgbIndex,mugSteam:s.mugSteam,leafSway:s.leafSway}),get mode(){return s.mode},get presentation(){return s.presentation},setTimeMode:it,setPresentation:je}}var wi,Yo,Rp,tM,nM,sf,Cp=bt(()=>{Ct();Oo();Ho();Ui();ko();wp();wi=Object.freeze({outerLayer:0,roomLayer:2,assignmentUrl:"https://dongrunxi.github.io/assignment5/",tank:{innerX:236,innerZMin:-412,innerZMax:196,innerYMax:185,glassThickness:3,baseTop:-.3,baseBottom:-55.8,baseX:252,baseZMin:-430,baseZMax:214,center:new _(0,92.5,-108)},room:{halfWidth:1900,backZ:-1700,frontZ:1900,floorY:-750,ceilingY:1750,window:{x:1e3,y0:40,y1:1180}},desk:{topY:-57,thickness:36,zMin:-1e3,zMax:900,x:1150},mat:{topY:-55.8,thickness:1.2,xMin:-700,xMax:800,zMin:-700,zMax:800}}),Yo={night:{window:{color:5401599,intensity:.45},lamp:{color:16757355,intensity:6e6},bounce:{color:16763283,intensity:1},screenGlow:[1.55,1.66,1.82],lampEmissive:1.6},day:{window:{color:14674687,intensity:.9},lamp:{color:16757355,intensity:3e3},bounce:{color:16769730,intensity:.22},screenGlow:[.97,.99,1],lampEmissive:.22},dusk:{window:{color:16752237,intensity:.58},lamp:{color:16757355,intensity:32e5},bounce:{color:16764831,intensity:.6},screenGlow:[1.28,1.38,1.54],lampEmissive:1}},Rp=1e5,tM=32e5,nM=1,sf=[2872575,16728008,16757066,8257436,16777215]});var hM=Fp(()=>{Ct();jd();Qd();$d();nu();Ch();ru();ou();Ui();hu();Gu();Ku();ep();np();kr();ko();ap();cp();gp();Cp();var cn=document.getElementById("stage"),Hp=document.getElementById("loading"),Pp=document.getElementById("loader-step"),Ip=document.getElementById("loader-pct"),ei=document.getElementById("about"),sM=document.getElementById("hint"),Wr=document.getElementById("view-tag-text"),Dp=[...document.querySelectorAll(".preset-btn")],qo=document.getElementById("btn-time"),Lp=document.getElementById("time-label"),Np=document.getElementById("period-label"),Up=document.getElementById("clock-label"),Zo=document.getElementById("scene-veil"),Qi=document.getElementById("interact-tip"),zp={street:{position:new _(.2,2.55,36),target:new _(1.2,12.2,-62),tag:"CAM_01 \xB7 STREET LEVEL"},skyline:{position:new _(18,13.5,9),target:new _(8,23,-98),tag:"CAM_02 \xB7 TOWER SKYLINE"},aerial:{position:new _(-42,60,48),target:new _(2,17,-72),tag:"CAM_03 \xB7 AERIAL OVERVIEW"}},rM={position:new _(.6,3,48),target:new _(.9,14,-62),tag:"CAM_01 \xB7 STREET LEVEL"},Xr={position:new _(580,530,1340),target:new _(0,95,-60),tag:"CAM_00 \xB7 DESK TERRARIUM"},oM=1,aM={minDistance:6.5,maxDistance:185,minPolar:.16,maxPolar:Math.PI*.57},Ko={minDistance:420,maxDistance:1600,minPolar:.14,maxPolar:Math.PI*.49},Yr={x:[-18,18],y:[1,50],z:[-115,42]},qr={x:[-250,250],y:[0,150],z:[-80,160]},ql={radius:7,thickness:3.5},Op=.06;function Zl(i){return i<.8}function of(i,e){if(i==="desk")return Zl(e)?{position:Xr.target.clone().add(Xr.position.clone().sub(Xr.target).multiplyScalar(oM)),target:Xr.target.clone(),tag:Xr.tag}:Xr;let t=zp[i];if(!t||!Zl(e))return t;if(i==="street")return rM;let n=i==="aerial"?1.14:1.28;return{position:t.target.clone().add(t.position.clone().sub(t.target).multiplyScalar(n)),target:t.target.clone(),tag:t.tag}}function af(i,e=!1){return e?Zl(i)?50:42:Zl(i)?67:59}var lM={name:"CinemaGradeShader",uniforms:{tDiffuse:{value:null},uTime:{value:0},uResolution:{value:new de(1,1)},uAberration:{value:.001},uGrain:{value:.026},uVignette:{value:.3}},vertexShader:`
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
  `};function _s(i,e){Pp&&(Pp.textContent=i),Ip&&(Ip.textContent=String(e).padStart(2,"0")),Hp?.style.setProperty("--load-progress",`${e}%`)}function ws(){return new Promise(i=>requestAnimationFrame(()=>i()))}function Bp(i){console.error("[neon-rain]",i);let e=document.getElementById("webgl-error");e&&(e.hidden=!1),Hp?.classList.add("is-hidden"),document.body.classList.add("is-ready")}async function cM(){if(!cn)throw new Error("Missing #stage");if(!window.WebGL2RenderingContext)throw new Error("WebGL 2 is not available in this browser.");let i=cn.clientWidth||window.innerWidth,e=cn.clientHeight||window.innerHeight,t=Math.min(window.screen.width,window.screen.height)<760,n=Math.min(window.devicePixelRatio||1,t?1.2:1.35),s=document.createElement("canvas");s.setAttribute("aria-hidden","true"),cn.appendChild(s);let o=new qa({canvas:s,antialias:!1,alpha:!1,stencil:!1,depth:!0,powerPreference:"high-performance"});o.setPixelRatio(n),o.setSize(i,e,!1),o.outputColorSpace=Nn,o.toneMapping=Ao,o.toneMappingExposure=.98,o.setClearColor(198158,1),xu(Math.min(8,o.capabilities.getMaxAnisotropy())),s.addEventListener("webglcontextlost",G=>{G.preventDefault(),Bp(new Error("WebGL context lost"))});let r=new Ka;r.name="NeonRainCity",r.fog=new Za(463402,.0043);let a=i/e,c="desk",l=of("desk",a),h=new fn(af(a,!0),a,5,12e3);h.position.copy(l.position),h.layers.enable(1),h.layers.enable(2),h.lookAt(l.target);let f=new Ml(h,s);f.target.copy(l.target),f.enableDamping=!0,f.dampingFactor=.058,f.rotateSpeed=.5,f.zoomSpeed=.82,f.panSpeed=.65,f.screenSpacePanning=!0,f.minDistance=Ko.minDistance,f.maxDistance=Ko.maxDistance,f.minPolarAngle=Ko.minPolar,f.maxPolarAngle=Ko.maxPolar,f.update();let d=new Xt(i*n,e*n,{type:tn,samples:4}),u=new Tl(o,d);u.setPixelRatio(n),u.setSize(i,e);let p=new _l(r,h);u.addPass(p);let g=new Or(new de(i,e),.4,.56,.74);u.addPass(g);let m=new Ur(lM);m.uniforms.uResolution.value.set(i*n,e*n),u.addPass(m),u.addPass(new wl);let y=new Cl(i,e);u.addPass(y),_s("IGNITING SKY DOME",10),await ws();let x=cu(r);_s("COMPILING NEON GRID",24),await ws();let v=Fu(r,r.fog),M=On(v.group,{name:"city-static"});_s("ROUTING TRANSIT LINES",46),await ws();let P=Zu(r);_s("WAKING THE NIGHT WALKERS",65),await ws();let T=$u(r);_s("LETTING IT RAIN",84),await ws();let R=tp(r,h,o,{rainContainment:{anchor:new _(0,0,0),scale:2,depthMax:5e3,sizeGain:1.8}});_s("SEALING THE TERRARIUM",91),await ws();let w=Ap({scene:r,sky:x});_s("FINALIZING EXPOSURE",95),await ws();let I=mp({scene:r,camera:h,sky:x,width:i,height:e});u.insertPass(I,1);let b=lp({renderer:o,scene:r,sky:x,keyLight:v.lights.key,city:v}),H=v.group.getObjectByName("WetRoad")?.material?.uniforms||null,U=H?{color:H.uFogColor.value.clone(),density:H.uFogDensity.value}:null,z=G=>{let ue=c==="desk",ne=ue?Op:1;o.toneMappingExposure=G.exposure*(ue&&G.id==="night"?1.14:1),r.fog&&(r.fog.density=G.fogDensity*ne),H&&(ue?(H.uFogColor.value.setHex(G.fogColor),H.uFogDensity.value=G.fogDensity*ne):(H.uFogColor.value.copy(U.color),H.uFogDensity.value=U.density))},C=op({renderer:o,scene:r,sky:x,lights:v.lights,bloomPass:g,initial:"night",onModeChange:(G,ue)=>{w.setTimeMode(G),z(ue)}});function N(G){c=G==="desk"?"desk":"city";let ue=c==="desk",ne=C.getSnapshot().config;w.setPresentation(c),x.mesh.visible=!ue,R.setViewMode?.(c),z(ne);let Re=ue?Ko:aM;f.minDistance=Re.minDistance,f.maxDistance=Re.maxDistance,f.minPolarAngle=Re.minPolar,f.maxPolarAngle=Re.maxPolar,I.updateGtaoMaterial(ue?{radius:ql.radius,thickness:ql.thickness}:{radius:.35,thickness:1}),h.near=ue?5:.12,h.far=ue?12e3:1e3,h.updateProjectionMatrix()}N("desk"),f.update();let O=()=>{let{mode:G,config:ue,next:ne}=C.getSnapshot();return qo&&(qo.dataset.mode=ue.id,qo.setAttribute("aria-label",`\u5207\u6362\u65F6\u6BB5\uFF0C\u5F53\u524D${ue.label}`),qo.title=`\u5207\u6362\u65F6\u6BB5\uFF1A${ue.label} \u2192 ${ne.label}`),Lp&&(Lp.textContent=ue.label),Np&&(Np.textContent=ue.period),Up&&(Up.textContent=ue.clock),document.body.dataset.time=ue.id,G},B=()=>{C.cycle(),O()};O(),qo?.addEventListener("click",B);let q=()=>{let G=cn.clientWidth||window.innerWidth,ue=cn.clientHeight||window.innerHeight;h.aspect=G/ue,h.fov=af(h.aspect,c==="desk"),h.updateProjectionMatrix(),o.setPixelRatio(he),o.setSize(G,ue,!1),u.setSize(G,ue),m.uniforms.uResolution.value.set(G*he,ue*he),g.setSize(G,ue)},F=0;window.addEventListener("resize",()=>{window.clearTimeout(F),F=window.setTimeout(q,80)}),typeof ResizeObserver<"u"&&new ResizeObserver(()=>{window.clearTimeout(F),F=window.setTimeout(q,80)}).observe(cn);let oe=null,k=!1,ae=!1,W=null,j=new Set,me=new dl;me.layers.enable(wi.roomLayer);let Q=new de,Ae=G=>{let ue=h.position,ne=.72,Re=v.collisionBoxes;for(let Ye=0;Ye<Re.length;Ye++){let He=Re[Ye];ue.x>He.minX&&ue.x<He.maxX&&ue.z>He.minZ&&ue.z<He.maxZ&&He.top>ne&&(ne=He.top)}ue.y<ne&&(ue.y+=(ne-ue.y)*(1-Math.exp(-G*9)),ne-ue.y<.025&&(ue.y=ne),h.lookAt(f.target))},re=()=>{k||(k=!0,sM?.classList.add("is-hidden"))};window.setTimeout(re,9e3);let ye=()=>{Qi?.classList.remove("is-visible"),Qi&&(Qi.textContent=""),s.style.cursor=""},Se=(G,ue)=>{if(c!=="desk"||ae||oe||!w.interactionTargets?.length)return null;let ne=s.getBoundingClientRect();if(ne.width===0||ne.height===0)return null;Q.x=(G-ne.left)/ne.width*2-1,Q.y=-((ue-ne.top)/ne.height)*2+1,me.setFromCamera(Q,h);let Re=me.intersectObjects(w.interactionTargets,!1);return Re.length?Re[0].object.userData.interaction:null},K=(G,ue,ne="mouse")=>{if(ne==="touch"){ye();return}let Re=Se(G,ue);if(!Re||!Qi){ye();return}let Ye=w.getInteractionLabel(Re);if(!Ye){ye();return}Qi.textContent=Ye,Qi.classList.add("is-visible"),s.style.cursor="pointer";let He=Math.max(12,Math.min(window.innerWidth-Qi.offsetWidth-12,G+16)),Ce=Math.max(12,Math.min(window.innerHeight-Qi.offsetHeight-12,ue+18));Qi.style.transform=`translate3d(${He}px, ${Ce}px, 0)`},S=G=>{for(let ue of Dp)ue.classList.toggle("is-active",ue.dataset.view===G)},$=()=>(cn.clientWidth||window.innerWidth)/(cn.clientHeight||window.innerHeight),le=G=>{let ue=of(G,$());ue&&(oe=null,h.position.copy(ue.position),f.target.copy(ue.target),N(G==="desk"?"desk":"city"),h.fov=af($(),G==="desk"),h.updateProjectionMatrix(),h.lookAt(f.target),S(G),Wr&&(Wr.textContent=ue.tag),re(),ye(),f.enabled=!0,f.update())},te=(G,ue="cut")=>{if(!Zo){le(G);return}ae=!0,oe=null,f.enabled=!1,cn.classList.remove("is-dragging"),re(),ye(),Zo.classList.toggle("is-scale",ue==="scale"),Zo.classList.add("is-active"),window.setTimeout(()=>{le(G),f.enabled=!1,requestAnimationFrame(()=>{requestAnimationFrame(()=>{Zo.classList.remove("is-active"),window.setTimeout(()=>{ae=!1,f.enabled=!0,f.update(),Zo.classList.remove("is-scale")},380)})})},260)},ee=(G,ue=1.9)=>{if(ae)return;let ne=of(G,$());if(!ne)return;if((G==="desk"?"desk":"city")!==c){te(G);return}oe={elapsed:0,duration:ue,fromPos:h.position.clone(),toPos:ne.position.clone(),fromTarget:f.target.clone(),toTarget:ne.target.clone()},f.enabled=!1,ye(),S(G),Wr&&(Wr.textContent=ne.tag),re()};window.addEventListener("wheel",G=>{if(G.target!==s||G.ctrlKey||G.metaKey||ae||oe||!f.enabled)return;let ue=Math.sign(G.deltaY);if(!ue)return;let ne=h.position.distanceTo(f.target);c==="desk"&&ue<0&&ne<=f.minDistance+.6?te("street","scale"):c==="city"&&ue>0&&ne>=f.maxDistance-.6&&te("desk","scale")},{capture:!0,passive:!0}),S("desk");for(let G of Dp)G.addEventListener("click",()=>ee(G.dataset.view));document.getElementById("btn-reset")?.addEventListener("click",()=>ee("desk",1.7));let Ie=()=>{let G=document.getElementById("btn-fullscreen");if(!G)return;let ue=!!document.fullscreenElement;G.setAttribute("aria-label",ue?"\u9000\u51FA\u5168\u5C4F":"\u5207\u6362\u5168\u5C4F"),G.setAttribute("title",ue?"\u9000\u51FA\u5168\u5C4F":"\u5207\u6362\u5168\u5C4F")};document.getElementById("btn-fullscreen")?.addEventListener("click",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch(G){console.warn("[neon-rain] fullscreen unavailable",G)}}),document.addEventListener("fullscreenchange",Ie),document.getElementById("btn-info")?.addEventListener("click",()=>{ei&&(typeof ei.showModal=="function"?ei.showModal():ei.setAttribute("open",""))}),document.getElementById("btn-close-about")?.addEventListener("click",()=>{ei&&(typeof ei.close=="function"?ei.close():ei.removeAttribute("open"))}),ei?.addEventListener("click",G=>{G.target===ei&&typeof ei.close=="function"&&ei.close()}),window.addEventListener("keydown",G=>{if(G.defaultPrevented||G.ctrlKey||G.metaKey||G.altKey||ei?.open)return;let ue=G.key.toLowerCase();ae||(ue==="r"&&ee("desk",1.7),ue==="h"&&re(),ue==="t"&&B())});let _e=()=>{oe||ae||(S(""),Wr&&(Wr.textContent="FREE CAMERA \xB7 ORBIT"),re())};s.addEventListener("pointerdown",G=>{ae||(oe&&(oe=null,f.enabled=!0,f.update()),j.add(G.pointerId),j.size>1?(W=null,_e()):W={id:G.pointerId,x:G.clientX,y:G.clientY,moved:!1,canClick:G.button===0},cn.classList.add("is-dragging"),re(),ye())}),s.addEventListener("pointermove",G=>{if(W&&W.id===G.pointerId){if(!W.moved){let ue=G.clientX-W.x,ne=G.clientY-W.y;Math.hypot(ue,ne)>5&&(W.moved=!0,W.canClick=!1,ye(),_e())}return}j.size>0||K(G.clientX,G.clientY,G.pointerType)}),window.addEventListener("pointerup",G=>{j.delete(G.pointerId),j.size===0&&cn.classList.remove("is-dragging");let ue=W&&W.id===G.pointerId?W:null;if(ue&&(W=null,!ue.moved&&ue.canClick&&G.button===0&&c==="desk"&&!ae)){let ne=Se(G.clientX,G.clientY);if(ne){w.triggerInteraction(ne),G.pointerType!=="touch"&&K(G.clientX,G.clientY,G.pointerType);return}}G.pointerType!=="touch"&&G.target===s?K(G.clientX,G.clientY,G.pointerType):ye()}),window.addEventListener("pointercancel",G=>{j.delete(G.pointerId),W?.id===G.pointerId&&(W=null),j.size===0&&cn.classList.remove("is-dragging"),ye()}),s.addEventListener("pointerleave",()=>{j.size===0&&ye()}),s.addEventListener("wheel",()=>{oe||ae||re()},{passive:!0}),f.addEventListener("end",()=>cn.classList.remove("is-dragging"));let L=new Dr,A=0,Z=0,ce=0,ve=0,he=n,we=!0,Te=()=>{if(!we)return;if(document.hidden){L.getDelta(),requestAnimationFrame(Te);return}requestAnimationFrame(Te);let G=L.getDelta(),ue=Math.min(G,.05);if(A+=ue,oe){oe.elapsed+=ue;let ne=$n(oe.elapsed/oe.duration,0,1),Re=ne<.5?4*ne*ne*ne:1-Math.pow(-2*ne+2,3)/2;h.position.lerpVectors(oe.fromPos,oe.toPos,Re),f.target.lerpVectors(oe.fromTarget,oe.toTarget,Re),h.lookAt(f.target),ne>=1&&(f.enabled=!0,oe=null,f.update())}else c==="desk"?(f.target.x=$n(f.target.x,qr.x[0],qr.x[1]),f.target.y=$n(f.target.y,qr.y[0],qr.y[1]),f.target.z=$n(f.target.z,qr.z[0],qr.z[1]),f.update()):(f.target.x=$n(f.target.x,Yr.x[0],Yr.x[1]),f.target.y=$n(f.target.y,Yr.y[0],Yr.y[1]),f.target.z=$n(f.target.z,Yr.z[0],Yr.z[1]),f.update(),Ae(ue));for(let ne of Il)ne(ue,A);lu(A),x.material.uniforms.uTime.value=A,m.uniforms.uTime.value=A,u.render(ue),G<.12?(Z++,ce+=G):(Z=0,ce=0),ce>3.5&&(Z/ce<28&&ve<2&&!oe&&(ve++,he=ve===1?Math.min(he,1):.82,b.setQuality(ve),I.setQuality(ve),y.enabled=ve<2,o.setPixelRatio(he),u.setPixelRatio(he),u.setSize(cn.clientWidth||window.innerWidth,cn.clientHeight||window.innerHeight),m.uniforms.uResolution.value.set((cn.clientWidth||window.innerWidth)*he,(cn.clientHeight||window.innerHeight)*he),g.setSize(cn.clientWidth||window.innerWidth,cn.clientHeight||window.innerHeight)),Z=0,ce=0)};for(let G of Il)G(0,0);x.material.uniforms.uTime.value=0,u.render(0),o.compile(r,h),_s("TERRARIUM ONLINE",100),document.getElementById("loader-step").textContent="TERRARIUM ONLINE",await ws(),document.body.classList.remove("is-loading"),document.body.classList.add("is-ready"),window.__NEON_CITY__={scene:r,camera:h,controls:f,renderer:o,composer:u,city:v,transit:P,people:T,weather:R,terrarium:w,timeOfDay:C,shadows:b,gtaoPass:I,smaaPass:y,get presentation(){return c},ambientOcclusion:{get radius(){return I.gtaoMaterial.uniforms.radius.value},get thickness(){return I.gtaoMaterial.uniforms.thickness.value},get samples(){return I.gtaoMaterial.defines.SAMPLES},blendIntensity:I.blendIntensity,reference:{radius:.35,thickness:1,samples:16,blendIntensity:.85,deskRadius:ql.radius,deskThickness:ql.thickness,deskFogScale:Op}},pause:()=>{we=!1},resume:()=>{we||(we=!0,L.getDelta(),requestAnimationFrame(Te))},setView:(G,ue=1.7)=>{(G==="desk"||zp[G])&&ee(G,ue)},mergeStats:{city:M},stats:{drawCalls:o.info.render.calls,triangles:o.info.render.triangles,programs:o.info.programs?.length||0}},Te()}cM().catch(i=>{Bp(i)})});hM();})();
