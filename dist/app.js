(()=>{var dt=(i,e)=>()=>(i&&(e=i(i=0)),e);var ip=(i,e)=>()=>(e||i((e={exports:{}}).exports,e),e.exports);function gi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]+"-"+bn[e&255]+bn[e>>8&255]+"-"+bn[e>>16&15|64]+bn[e>>24&255]+"-"+bn[t&63|128]+bn[t>>8&255]+"-"+bn[t>>16&255]+bn[t>>24&255]+bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]).toLowerCase()}function Jt(i,e,t){return Math.max(e,Math.min(t,i))}function Xh(i,e){return(i%e+e)%e}function Np(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Up(i,e,t){return i!==e?(t-i)/(e-i):0}function Dr(i,e,t){return(1-t)*i+t*e}function Op(i,e,t,n){return Dr(i,e,1-Math.exp(-t*n))}function zp(i,e=1){return e-Math.abs(Xh(i,e*2)-e)}function Hp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Bp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Fp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function kp(i,e){return i+Math.random()*(e-i)}function Gp(i){return i*(.5-Math.random())}function Vp(i){i!==void 0&&(V0=i);let e=V0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Wp(i){return i*Ir}function Xp(i){return i*Hr}function Yp(i){return(i&i-1)===0&&i!==0}function qp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Zp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Kp(i,e,t,n,s){let o=Math.cos,r=Math.sin,a=o(t/2),c=r(t/2),l=o((e+n)/2),h=r((e+n)/2),f=o((e-n)/2),d=r((e-n)/2),u=o((n-e)/2),p=r((n-e)/2);switch(s){case"XYX":i.set(a*h,c*f,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*f,a*l);break;case"ZXZ":i.set(c*f,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*p,c*u,a*l);break;case"YXY":i.set(c*u,a*h,c*p,a*l);break;case"ZYZ":i.set(c*p,c*u,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ri(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Tt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function ad(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function la(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jp(){let i=la("canvas");return i.style.display="block",i}function na(i){i in W0||(W0[i]=!0,console.warn(i))}function jp(i,e,t){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:n()}}setTimeout(o,t)})}function Qp(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function $p(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}function $s(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Al(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Cl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Il(i,e,t,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){as.fromArray(i,o);let a=s.x*Math.abs(as.x)+s.y*Math.abs(as.y)+s.z*Math.abs(as.z),c=e.dot(as),l=t.dot(as),h=n.dot(as);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}function Wl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function dm(i,e,t,n,s,o,r,a){let c;if(e.side===Sn?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,e.side===Wi,a),c===null)return null;No.copy(a),No.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(No);return l<t.near||l>t.far?null:{distance:l,point:No.clone(),object:i}}function Uo(i,e,t,n,s,o,r,a,c,l){i.getVertexPosition(a,Po),i.getVertexPosition(c,Io),i.getVertexPosition(l,Do);let h=dm(i,e,t,n,Po,Io,Do,rf);if(h){let f=new w;ki.getBarycoord(rf,Po,Io,Do,f),s&&(h.uv=ki.getInterpolatedAttribute(s,a,c,l,f,new re)),o&&(h.uv1=ki.getInterpolatedAttribute(o,a,c,l,f,new re)),r&&(h.normal=ki.getInterpolatedAttribute(r,a,c,l,f,new w),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new w,materialIndex:0};ki.getNormal(Po,Io,Do,d.normal),h.face=d,h.barycoord=f}return h}function sr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function An(i){let e={};for(let t=0;t<i.length;t++){let n=sr(i[t]);for(let s in n)e[s]=n[s]}return e}function um(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function cd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}function hd(){let i=null,e=!1,t=null,n=null;function s(o,r){t(o,r),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){i=o}}}function ym(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,f=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((u,p)=>u.start-p.start);let d=0;for(let u=1;u<f.length;u++){let p=f[d],g=f[u];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++d,f[d]=g)}f.length=d+1;for(let u=0,p=f.length;u<p;u++){let g=f[u];i.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}function $1(i,e,t,n,s,o,r){let a=new Pe(0),c=o===!0?0:1,l,h,f=null,d=0,u=null;function p(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?t:e).get(y)),y}function g(M){let y=!1,b=p(M);b===null?v(a,c):b&&b.isColor&&(v(b,1),y=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,y){let b=p(y);b&&(b.isCubeTexture||b.mapping===Fa)?(h===void 0&&(h=new V(new De(1,1,1),new ot({name:"BackgroundCubeMaterial",uniforms:sr(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,S,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),hs.copy(y.backgroundRotation),hs.x*=-1,hs.y*=-1,hs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Q1.makeRotationFromEuler(hs)),h.material.toneMapped=gt.getTransfer(b.colorSpace)!==Pt,(f!==b||d!==b.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,f=b,d=b.version,u=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new V(new ut(2,2),new ot({name:"BackgroundMaterial",uniforms:sr(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=gt.getTransfer(b.colorSpace)!==Pt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||d!==b.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,f=b,d=b.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function v(M,y){M.getRGB(zo,cd(i)),n.buffers.color.setClear(zo.r,zo.g,zo.b,y,r)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),c=y,v(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,v(a,c)},render:g,addToRenderList:m}}function e2(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),o=s,r=!1;function a(x,E,z,U,B){let C=!1,L=f(U,z,E);o!==L&&(o=L,l(o.object)),C=u(x,U,z,B),C&&p(x,U,z,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(C||r)&&(r=!1,b(x,E,z,U),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return i.createVertexArray()}function l(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function f(x,E,z){let U=z.wireframe===!0,B=n[x.id];B===void 0&&(B={},n[x.id]=B);let C=B[E.id];C===void 0&&(C={},B[E.id]=C);let L=C[U];return L===void 0&&(L=d(c()),C[U]=L),L}function d(x){let E=[],z=[],U=[];for(let B=0;B<t;B++)E[B]=0,z[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:z,attributeDivisors:U,object:x,attributes:{},index:null}}function u(x,E,z,U){let B=o.attributes,C=E.attributes,L=0,N=z.getAttributes();for(let H in N)if(N[H].location>=0){let k=B[H],de=C[H];if(de===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(de=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(de=x.instanceColor)),k===void 0||k.attribute!==de||de&&k.data!==de.data)return!0;L++}return o.attributesNum!==L||o.index!==U}function p(x,E,z,U){let B={},C=E.attributes,L=0,N=z.getAttributes();for(let H in N)if(N[H].location>=0){let k=C[H];k===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(k=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(k=x.instanceColor));let de={};de.attribute=k,k&&k.data&&(de.data=k.data),B[H]=de,L++}o.attributes=B,o.attributesNum=L,o.index=U}function g(){let x=o.newAttributes;for(let E=0,z=x.length;E<z;E++)x[E]=0}function m(x){v(x,0)}function v(x,E){let z=o.newAttributes,U=o.enabledAttributes,B=o.attributeDivisors;z[x]=1,U[x]===0&&(i.enableVertexAttribArray(x),U[x]=1),B[x]!==E&&(i.vertexAttribDivisor(x,E),B[x]=E)}function M(){let x=o.newAttributes,E=o.enabledAttributes;for(let z=0,U=E.length;z<U;z++)E[z]!==x[z]&&(i.disableVertexAttribArray(z),E[z]=0)}function y(x,E,z,U,B,C,L){L===!0?i.vertexAttribIPointer(x,E,z,B,C):i.vertexAttribPointer(x,E,z,U,B,C)}function b(x,E,z,U){g();let B=U.attributes,C=z.getAttributes(),L=E.defaultAttributeValues;for(let N in C){let H=C[N];if(H.location>=0){let Y=B[N];if(Y===void 0&&(N==="instanceMatrix"&&x.instanceMatrix&&(Y=x.instanceMatrix),N==="instanceColor"&&x.instanceColor&&(Y=x.instanceColor)),Y!==void 0){let k=Y.normalized,de=Y.itemSize,F=e.get(Y);if(F===void 0)continue;let ae=F.buffer,X=F.type,j=F.bytesPerElement,ce=X===i.INT||X===i.UNSIGNED_INT||Y.gpuType===zh;if(Y.isInterleavedBufferAttribute){let K=Y.data,_e=K.stride,se=Y.offset;if(K.isInstancedInterleavedBuffer){for(let Q=0;Q<H.locationSize;Q++)v(H.location+Q,K.meshPerAttribute);x.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Q=0;Q<H.locationSize;Q++)m(H.location+Q);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let Q=0;Q<H.locationSize;Q++)y(H.location+Q,de/H.locationSize,X,k,_e*j,(se+de/H.locationSize*Q)*j,ce)}else{if(Y.isInstancedBufferAttribute){for(let K=0;K<H.locationSize;K++)v(H.location+K,Y.meshPerAttribute);x.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let K=0;K<H.locationSize;K++)m(H.location+K);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let K=0;K<H.locationSize;K++)y(H.location+K,de/H.locationSize,X,k,de*j,de/H.locationSize*K*j,ce)}}else if(L!==void 0){let k=L[N];if(k!==void 0)switch(k.length){case 2:i.vertexAttrib2fv(H.location,k);break;case 3:i.vertexAttrib3fv(H.location,k);break;case 4:i.vertexAttrib4fv(H.location,k);break;default:i.vertexAttrib1fv(H.location,k)}}}}M()}function P(){T();for(let x in n){let E=n[x];for(let z in E){let U=E[z];for(let B in U)h(U[B].object),delete U[B];delete E[z]}delete n[x]}}function S(x){if(n[x.id]===void 0)return;let E=n[x.id];for(let z in E){let U=E[z];for(let B in U)h(U[B].object),delete U[B];delete E[z]}delete n[x.id]}function R(x){for(let E in n){let z=n[E];if(z[x.id]===void 0)continue;let U=z[x.id];for(let B in U)h(U[B].object),delete U[B];delete z[x.id]}}function T(){O(),r=!0,o!==s&&(o=s,l(o.object))}function O(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:O,dispose:P,releaseStatesOfGeometry:S,releaseStatesOfProgram:R,initAttributes:g,enableAttribute:m,disableUnusedAttributes:M}}function t2(i,e,t){let n;function s(l){n=l}function o(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function r(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),t.update(h,n,f))}function a(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let u=0;for(let p=0;p<f;p++)u+=h[p];t.update(u,n,1)}function c(l,h,f,d){if(f===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let p=0;p<l.length;p++)r(l[p],h[p],d[p]);else{u.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,f);let p=0;for(let g=0;g<f;g++)p+=h[g];for(let g=0;g<d.length;g++)t.update(p,n,d[g])}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function n2(i,e,t,n){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(R){return!(R!==Cn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let T=R===Xt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==ai&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==oi&&!T)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(d===!0){let R=e.get("EXT_clip_control");R.clipControlEXT(R.LOWER_LEFT_EXT,R.ZERO_TO_ONE_EXT)}let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=p>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:v,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:b,vertexTextures:P,maxSamples:S}}function i2(i){let e=this,t=null,n=0,s=!1,o=!1,r=new Vn,a=new rt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,u){let p=f.clippingPlanes,g=f.clipIntersection,m=f.clipShadows,v=i.get(f);if(!s||p===null||p.length===0||o&&!m)o?h(null):l();else{let M=o?0:n,y=M*4,b=v.clippingState||null;c.value=b,b=h(p,d,y,u);for(let P=0;P!==y;++P)b[P]=t[P];v.clippingState=b,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,d,u,p){let g=f!==null?f.length:0,m=null;if(g!==0){if(m=c.value,p!==!0||m===null){let v=u+g*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<v)&&(m=new Float32Array(v));for(let y=0,b=u;y!==g;++y,b+=4)r.copy(f[y]).applyMatrix4(M,a),r.normal.toArray(m,b),m[b+3]=r.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function s2(i){let e=new WeakMap;function t(r,a){return a===Or?r.mapping=nr:a===gc&&(r.mapping=ir),r}function n(r){if(r&&r.isTexture){let a=r.mapping;if(a===Or||a===gc)if(e.has(r)){let c=e.get(r).texture;return t(c,r.mapping)}else{let c=r.image;if(c&&c.height>0){let l=new Jc(c.height);return l.fromEquirectangularTexture(i,r),e.set(r,l),r.addEventListener("dispose",s),t(l.texture,r.mapping)}else return null}}return r}function s(r){let a=r.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function o(){e=new WeakMap}return{get:n,dispose:o}}function r2(i){let e=[],t=[],n=[],s=i,o=i-Js+1+lf.length;for(let r=0;r<o;r++){let a=Math.pow(2,s);t.push(a);let c=1/a;r>i-Js?c=lf[r-i+Js-1]:r===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,p=6,g=3,m=2,v=1,M=new Float32Array(g*p*u),y=new Float32Array(m*p*u),b=new Float32Array(v*p*u);for(let S=0;S<u;S++){let R=S%3*2/3-1,T=S>2?0:-1,O=[R,T,0,R+2/3,T,0,R+2/3,T+1,0,R,T,0,R+2/3,T+1,0,R,T+1,0];M.set(O,g*p*S),y.set(d,m*p*S);let x=[S,S,S,S,S,S];b.set(x,v*p*S)}let P=new Et;P.setAttribute("position",new Ht(M,g)),P.setAttribute("uv",new Ht(y,m)),P.setAttribute("faceIndex",new Ht(b,v)),e.push(P),s>Js&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ff(i,e,t){let n=new Ut(i,e,t);return n.texture.mapping=Fa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ho(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function o2(i,e,t){let n=new Float32Array(us),s=new w(0,1,0);return new ot({name:"SphericalGaussianBlur",defines:{n:us,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yh(),fragmentShader:`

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
		`,blending:en,depthTest:!1,depthWrite:!1})}function df(){return new ot({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yh(),fragmentShader:`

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
		`,blending:en,depthTest:!1,depthWrite:!1})}function uf(){return new ot({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:en,depthTest:!1,depthWrite:!1})}function Yh(){return`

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
	`}function a2(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Or||c===gc,h=c===nr||c===ir;if(l||h){let f=e.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new or(i)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let u=a.image;return l&&u&&u.height>0||h&&u&&s(u)?(t===null&&(t=new or(i)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",o),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function o(a){let c=a.target;c.removeEventListener("dispose",o);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function l2(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&na("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function c2(i,e,t,n){let s={},o=new WeakMap;function r(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let p in d.attributes)e.remove(d.attributes[p]);for(let p in d.morphAttributes){let g=d.morphAttributes[p];for(let m=0,v=g.length;m<v;m++)e.remove(g[m])}d.removeEventListener("dispose",r),delete s[d.id];let u=o.get(d);u&&(e.remove(u),o.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,t.memory.geometries++),d}function c(f){let d=f.attributes;for(let p in d)e.update(d[p],i.ARRAY_BUFFER);let u=f.morphAttributes;for(let p in u){let g=u[p];for(let m=0,v=g.length;m<v;m++)e.update(g[m],i.ARRAY_BUFFER)}}function l(f){let d=[],u=f.index,p=f.attributes.position,g=0;if(u!==null){let M=u.array;g=u.version;for(let y=0,b=M.length;y<b;y+=3){let P=M[y+0],S=M[y+1],R=M[y+2];d.push(P,S,S,R,R,P)}}else if(p!==void 0){let M=p.array;g=p.version;for(let y=0,b=M.length/3-1;y<b;y+=3){let P=y+0,S=y+1,R=y+2;d.push(P,S,S,R,R,P)}}else return;let m=new(ad(d)?ua:da)(d,1);m.version=g;let v=o.get(f);v&&e.remove(v),o.set(f,m)}function h(f){let d=o.get(f);if(d){let u=f.index;u!==null&&d.version<u.version&&l(f)}else l(f);return o.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function h2(i,e,t){let n;function s(d){n=d}let o,r;function a(d){o=d.type,r=d.bytesPerElement}function c(d,u){i.drawElements(n,u,o,d*r),t.update(u,n,1)}function l(d,u,p){p!==0&&(i.drawElementsInstanced(n,u,o,d*r,p),t.update(u,n,p))}function h(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,o,d,0,p);let m=0;for(let v=0;v<p;v++)m+=u[v];t.update(m,n,1)}function f(d,u,p,g){if(p===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let v=0;v<d.length;v++)l(d[v]/r,u[v],g[v]);else{m.multiDrawElementsInstancedWEBGL(n,u,0,o,d,0,g,0,p);let v=0;for(let M=0;M<p;M++)v+=u[M];for(let M=0;M<g.length;M++)t.update(v,n,g[M])}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function f2(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=a*(o/3);break;case i.LINES:t.lines+=a*(o/2);break;case i.LINE_STRIP:t.lines+=a*(o-1);break;case i.LINE_LOOP:t.lines+=a*o;break;case i.POINTS:t.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function d2(i,e,t){let n=new WeakMap,s=new yt;function o(r,a,c){let l=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==f){let O=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",O)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],y=0;u===!0&&(y=1),p===!0&&(y=2),g===!0&&(y=3);let b=a.attributes.position.count*y,P=1;b>e.maxTextureSize&&(P=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let S=new Float32Array(b*P*4*f),R=new ha(S,b,P,f);R.type=oi,R.needsUpdate=!0;let T=y*4;for(let x=0;x<f;x++){let E=m[x],z=v[x],U=M[x],B=b*P*4*x;for(let C=0;C<E.count;C++){let L=C*T;u===!0&&(s.fromBufferAttribute(E,C),S[B+L+0]=s.x,S[B+L+1]=s.y,S[B+L+2]=s.z,S[B+L+3]=0),p===!0&&(s.fromBufferAttribute(z,C),S[B+L+4]=s.x,S[B+L+5]=s.y,S[B+L+6]=s.z,S[B+L+7]=0),g===!0&&(s.fromBufferAttribute(U,C),S[B+L+8]=s.x,S[B+L+9]=s.y,S[B+L+10]=s.z,S[B+L+11]=U.itemSize===4?s.w:1)}}d={count:f,texture:R,size:new re(b,P)},n.set(a,d),a.addEventListener("dispose",O)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let u=0;for(let g=0;g<l.length;g++)u+=l[g];let p=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:o}}function u2(i,e,t,n){let s=new WeakMap;function o(c){let l=n.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==l&&(e.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return f}function r(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:o,dispose:r}}function dr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,o=mf[s];if(o===void 0&&(o=new Float32Array(s),mf[s]=o),e!==0){n.toArray(o,0);for(let r=1,a=0;r!==e;++r)a+=t,i[r].toArray(o,a)}return o}function tn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function nn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ga(i,e){let t=gf[e];t===void 0&&(t=new Int32Array(e),gf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function p2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function m2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2fv(this.addr,e),nn(t,e)}}function g2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;i.uniform3fv(this.addr,e),nn(t,e)}}function v2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4fv(this.addr,e),nn(t,e)}}function y2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;xf.set(n),i.uniformMatrix2fv(this.addr,!1,xf),nn(t,n)}}function x2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;yf.set(n),i.uniformMatrix3fv(this.addr,!1,yf),nn(t,n)}}function M2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;vf.set(n),i.uniformMatrix4fv(this.addr,!1,vf),nn(t,n)}}function b2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function _2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2iv(this.addr,e),nn(t,e)}}function E2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3iv(this.addr,e),nn(t,e)}}function S2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4iv(this.addr,e),nn(t,e)}}function T2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function w2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2uiv(this.addr,e),nn(t,e)}}function R2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3uiv(this.addr,e),nn(t,e)}}function A2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4uiv(this.addr,e),nn(t,e)}}function C2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(pf.compareFunction=od,o=pf):o=fd,t.setTexture2D(e||o,s)}function P2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ud,s)}function I2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||pd,s)}function D2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||dd,s)}function L2(i){switch(i){case 5126:return p2;case 35664:return m2;case 35665:return g2;case 35666:return v2;case 35674:return y2;case 35675:return x2;case 35676:return M2;case 5124:case 35670:return b2;case 35667:case 35671:return _2;case 35668:case 35672:return E2;case 35669:case 35673:return S2;case 5125:return T2;case 36294:return w2;case 36295:return R2;case 36296:return A2;case 35678:case 36198:case 36298:case 36306:case 35682:return C2;case 35679:case 36299:case 36307:return P2;case 35680:case 36300:case 36308:case 36293:return I2;case 36289:case 36303:case 36311:case 36292:return D2}}function N2(i,e){i.uniform1fv(this.addr,e)}function U2(i,e){let t=dr(e,this.size,2);i.uniform2fv(this.addr,t)}function O2(i,e){let t=dr(e,this.size,3);i.uniform3fv(this.addr,t)}function z2(i,e){let t=dr(e,this.size,4);i.uniform4fv(this.addr,t)}function H2(i,e){let t=dr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function B2(i,e){let t=dr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function F2(i,e){let t=dr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function k2(i,e){i.uniform1iv(this.addr,e)}function G2(i,e){i.uniform2iv(this.addr,e)}function V2(i,e){i.uniform3iv(this.addr,e)}function W2(i,e){i.uniform4iv(this.addr,e)}function X2(i,e){i.uniform1uiv(this.addr,e)}function Y2(i,e){i.uniform2uiv(this.addr,e)}function q2(i,e){i.uniform3uiv(this.addr,e)}function Z2(i,e){i.uniform4uiv(this.addr,e)}function K2(i,e,t){let n=this.cache,s=e.length,o=Ga(t,s);tn(n,o)||(i.uniform1iv(this.addr,o),nn(n,o));for(let r=0;r!==s;++r)t.setTexture2D(e[r]||fd,o[r])}function J2(i,e,t){let n=this.cache,s=e.length,o=Ga(t,s);tn(n,o)||(i.uniform1iv(this.addr,o),nn(n,o));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||ud,o[r])}function j2(i,e,t){let n=this.cache,s=e.length,o=Ga(t,s);tn(n,o)||(i.uniform1iv(this.addr,o),nn(n,o));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||pd,o[r])}function Q2(i,e,t){let n=this.cache,s=e.length,o=Ga(t,s);tn(n,o)||(i.uniform1iv(this.addr,o),nn(n,o));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||dd,o[r])}function $2(i){switch(i){case 5126:return N2;case 35664:return U2;case 35665:return O2;case 35666:return z2;case 35674:return H2;case 35675:return B2;case 35676:return F2;case 5124:case 35670:return k2;case 35667:case 35671:return G2;case 35668:case 35672:return V2;case 35669:case 35673:return W2;case 5125:return X2;case 36294:return Y2;case 36295:return q2;case 36296:return Z2;case 35678:case 36198:case 36298:case 36306:case 35682:return K2;case 35679:case 36299:case 36307:return J2;case 35680:case 36300:case 36308:case 36293:return j2;case 36289:case 36303:case 36311:case 36292:return Q2}}function Mf(i,e){i.seq.push(e),i.map[e.id]=e}function ev(i,e,t){let n=i.name,s=n.length;for($l.lastIndex=0;;){let o=$l.exec(n),r=$l.lastIndex,a=o[1],c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){Mf(t,l===void 0?new jc(a,i,e):new Qc(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new $c(a),Mf(t,f)),t=f}}}function bf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function iv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let r=s;r<o;r++){let a=r+1;n.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return n.join(`
`)}function sv(i){let e=gt.getPrimaries(gt.workingColorSpace),t=gt.getPrimaries(i),n;switch(e===t?n="":e===oa&&t===ra?n="LinearDisplayP3ToLinearSRGB":e===ra&&t===oa&&(n="LinearSRGBToLinearDisplayP3"),i){case Ki:case ka:return[n,"LinearTransferOETF"];case En:case Wh:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function _f(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let r=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+iv(i.getShaderSource(e),r)}else return s}function rv(i,e){let t=sv(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function ov(i,e){let t;switch(e){case Dh:t="Linear";break;case Lh:t="Reinhard";break;case Nh:t="Cineon";break;case $r:t="ACESFilmic";break;case Uh:t="AgX";break;case Oh:t="Neutral";break;case _p:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function av(){gt.getLuminanceCoefficients(Bo);let i=Bo.x.toFixed(4),e=Bo.y.toFixed(4),t=Bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pr).join(`
`)}function cv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function hv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let o=i.getActiveAttrib(e,s),r=o.name,a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),t[r]={type:o.type,location:i.getAttribLocation(e,r),locationSize:a}}return t}function Pr(i){return i!==""}function Ef(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Sf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function eh(i){return i.replace(fv,uv)}function uv(i,e){let t=st[e];if(t===void 0){let n=dv.get(e);if(n!==void 0)t=st[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return eh(t)}function Tf(i){return i.replace(pv,mv)}function mv(i,e,t,n){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function wf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function gv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===qf?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ph?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===wi&&(e="SHADOWMAP_TYPE_VSM"),e}function vv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case nr:case ir:e="ENVMAP_TYPE_CUBE";break;case Fa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function yv(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ir:e="ENVMAP_MODE_REFRACTION";break}return e}function xv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Zf:e="ENVMAP_BLENDING_MULTIPLY";break;case Mp:e="ENVMAP_BLENDING_MIX";break;case bp:e="ENVMAP_BLENDING_ADD";break}return e}function Mv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function bv(i,e,t,n){let s=i.getContext(),o=t.defines,r=t.vertexShader,a=t.fragmentShader,c=gv(t),l=vv(t),h=yv(t),f=xv(t),d=Mv(t),u=lv(t),p=cv(o),g=s.createProgram(),m,v,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Pr).join(`
`),m.length>0&&(m+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Pr).join(`
`),v.length>0&&(v+=`
`)):(m=[wf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pr).join(`
`),v=[wf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gi?"#define TONE_MAPPING":"",t.toneMapping!==Gi?st.tonemapping_pars_fragment:"",t.toneMapping!==Gi?ov("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,rv("linearToOutputTexel",t.outputColorSpace),av(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pr).join(`
`)),r=eh(r),r=Ef(r,t),r=Sf(r,t),a=eh(a),a=Ef(a,t),a=Sf(a,t),r=Tf(r),a=Tf(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,v=["#define varying in",t.glslVersion===G0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===G0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let y=M+m+r,b=M+v+a,P=bf(s,s.VERTEX_SHADER,y),S=bf(s,s.FRAGMENT_SHADER,b);s.attachShader(g,P),s.attachShader(g,S),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function R(E){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(g).trim(),U=s.getShaderInfoLog(P).trim(),B=s.getShaderInfoLog(S).trim(),C=!0,L=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(C=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,P,S);else{let N=_f(s,P,"vertex"),H=_f(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+z+`
`+N+`
`+H)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(U===""||B==="")&&(L=!1);L&&(E.diagnostics={runnable:C,programLog:z,vertexShader:{log:U,prefix:m},fragmentShader:{log:B,prefix:v}})}s.deleteShader(P),s.deleteShader(S),T=new er(s,g),O=hv(s,g)}let T;this.getUniforms=function(){return T===void 0&&R(this),T};let O;this.getAttributes=function(){return O===void 0&&R(this),O};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(g,tv)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=nv++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=P,this.fragmentShader=S,this}function Ev(i,e,t,n,s,o,r){let a=new fa,c=new th,l=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.reverseDepthBuffer,u=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return l.add(x),x===0?"uv":`uv${x}`}function v(x,E,z,U,B){let C=U.fog,L=B.geometry,N=x.isMeshStandardMaterial?U.environment:null,H=(x.isMeshStandardMaterial?t:e).get(x.envMap||N),Y=H&&H.mapping===Fa?H.image.height:null,k=g[x.type];x.precision!==null&&(p=s.getMaxPrecision(x.precision),p!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",p,"instead."));let de=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,F=de!==void 0?de.length:0,ae=0;L.morphAttributes.position!==void 0&&(ae=1),L.morphAttributes.normal!==void 0&&(ae=2),L.morphAttributes.color!==void 0&&(ae=3);let X,j,ce,K;if(k){let In=pi[k];X=In.vertexShader,j=In.fragmentShader}else X=x.vertexShader,j=x.fragmentShader,c.update(x),ce=c.getVertexShaderID(x),K=c.getFragmentShaderID(x);let _e=i.getRenderTarget(),se=B.isInstancedMesh===!0,Q=B.isBatchedMesh===!0,te=!!x.map,W=!!x.matcap,_=!!H,$=!!x.aoMap,he=!!x.lightMap,ie=!!x.bumpMap,Me=!!x.normalMap,Ie=!!x.displacementMap,Ee=!!x.emissiveMap,D=!!x.metalnessMap,A=!!x.roughnessMap,J=x.anisotropy>0,ue=x.clearcoat>0,me=x.dispersion>0,pe=x.iridescence>0,Se=x.sheen>0,Te=x.transmission>0,be=J&&!!x.anisotropyMap,Ze=ue&&!!x.clearcoatMap,xe=ue&&!!x.clearcoatNormalMap,Ne=ue&&!!x.clearcoatRoughnessMap,Ke=pe&&!!x.iridescenceMap,ze=pe&&!!x.iridescenceThicknessMap,we=Se&&!!x.sheenColorMap,it=Se&&!!x.sheenRoughnessMap,$e=!!x.specularMap,mt=!!x.specularColorMap,G=!!x.specularIntensityMap,Oe=Te&&!!x.transmissionMap,oe=Te&&!!x.thicknessMap,ge=!!x.gradientMap,He=!!x.alphaMap,Fe=x.alphaTest>0,ft=!!x.alphaHash,Zt=!!x.extensions,Pn=Gi;x.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(Pn=i.toneMapping);let vt={shaderID:k,shaderType:x.type,shaderName:x.name,vertexShader:X,fragmentShader:j,defines:x.defines,customVertexShaderID:ce,customFragmentShaderID:K,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:p,batching:Q,batchingColor:Q&&B._colorsTexture!==null,instancing:se,instancingColor:se&&B.instanceColor!==null,instancingMorph:se&&B.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:_e===null?i.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:Ki,alphaToCoverage:!!x.alphaToCoverage,map:te,matcap:W,envMap:_,envMapMode:_&&H.mapping,envMapCubeUVHeight:Y,aoMap:$,lightMap:he,bumpMap:ie,normalMap:Me,displacementMap:u&&Ie,emissiveMap:Ee,normalMapObjectSpace:Me&&x.normalMapType===wp,normalMapTangentSpace:Me&&x.normalMapType===Vh,metalnessMap:D,roughnessMap:A,anisotropy:J,anisotropyMap:be,clearcoat:ue,clearcoatMap:Ze,clearcoatNormalMap:xe,clearcoatRoughnessMap:Ne,dispersion:me,iridescence:pe,iridescenceMap:Ke,iridescenceThicknessMap:ze,sheen:Se,sheenColorMap:we,sheenRoughnessMap:it,specularMap:$e,specularColorMap:mt,specularIntensityMap:G,transmission:Te,transmissionMap:Oe,thicknessMap:oe,gradientMap:ge,opaque:x.transparent===!1&&x.blending===Dn&&x.alphaToCoverage===!1,alphaMap:He,alphaTest:Fe,alphaHash:ft,combine:x.combine,mapUv:te&&m(x.map.channel),aoMapUv:$&&m(x.aoMap.channel),lightMapUv:he&&m(x.lightMap.channel),bumpMapUv:ie&&m(x.bumpMap.channel),normalMapUv:Me&&m(x.normalMap.channel),displacementMapUv:Ie&&m(x.displacementMap.channel),emissiveMapUv:Ee&&m(x.emissiveMap.channel),metalnessMapUv:D&&m(x.metalnessMap.channel),roughnessMapUv:A&&m(x.roughnessMap.channel),anisotropyMapUv:be&&m(x.anisotropyMap.channel),clearcoatMapUv:Ze&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:xe&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ne&&m(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Ke&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:ze&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:we&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:it&&m(x.sheenRoughnessMap.channel),specularMapUv:$e&&m(x.specularMap.channel),specularColorMapUv:mt&&m(x.specularColorMap.channel),specularIntensityMapUv:G&&m(x.specularIntensityMap.channel),transmissionMapUv:Oe&&m(x.transmissionMap.channel),thicknessMapUv:oe&&m(x.thicknessMap.channel),alphaMapUv:He&&m(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Me||J),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!L.attributes.uv&&(te||He),fog:!!C,useFog:x.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:d,skinning:B.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:ae,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:Pn,decodeVideoTexture:te&&x.map.isVideoTexture===!0&&gt.getTransfer(x.map.colorSpace)===Pt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===_t,flipSided:x.side===Sn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Zt&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&x.extensions.multiDraw===!0||Q)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return vt.vertexUv1s=l.has(1),vt.vertexUv2s=l.has(2),vt.vertexUv3s=l.has(3),l.clear(),vt}function M(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let z in x.defines)E.push(z),E.push(x.defines[z]);return x.isRawShaderMaterial===!1&&(y(E,x),b(E,x),E.push(i.outputColorSpace)),E.push(x.customProgramCacheKey),E.join()}function y(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapCubeUVHeight),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.morphAttributeCount),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbes),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function b(x,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reverseDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.alphaToCoverage&&a.enable(20),x.push(a.mask)}function P(x){let E=g[x.type],z;if(E){let U=pi[E];z=Qt.clone(U.uniforms)}else z=x.uniforms;return z}function S(x,E){let z;for(let U=0,B=h.length;U<B;U++){let C=h[U];if(C.cacheKey===E){z=C,++z.usedTimes;break}}return z===void 0&&(z=new bv(i,E,x,o),h.push(z)),z}function R(x){if(--x.usedTimes===0){let E=h.indexOf(x);h[E]=h[h.length-1],h.pop(),x.destroy()}}function T(x){c.remove(x)}function O(){c.dispose()}return{getParameters:v,getProgramCacheKey:M,getUniforms:P,acquireProgram:S,releaseProgram:R,releaseShaderCache:T,programs:h,dispose:O}}function Sv(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:o}}function Tv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Rf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Af(){let i=[],e=0,t=[],n=[],s=[];function o(){e=0,t.length=0,n.length=0,s.length=0}function r(f,d,u,p,g,m){let v=i[e];return v===void 0?(v={id:f.id,object:f,geometry:d,material:u,groupOrder:p,renderOrder:f.renderOrder,z:g,group:m},i[e]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=u,v.groupOrder=p,v.renderOrder=f.renderOrder,v.z=g,v.group=m),e++,v}function a(f,d,u,p,g,m){let v=r(f,d,u,p,g,m);u.transmission>0?n.push(v):u.transparent===!0?s.push(v):t.push(v)}function c(f,d,u,p,g,m){let v=r(f,d,u,p,g,m);u.transmission>0?n.unshift(v):u.transparent===!0?s.unshift(v):t.unshift(v)}function l(f,d){t.length>1&&t.sort(f||Tv),n.length>1&&n.sort(d||Rf),s.length>1&&s.sort(d||Rf)}function h(){for(let f=e,d=i.length;f<d;f++){let u=i[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:h,sort:l}}function wv(){let i=new WeakMap;function e(n,s){let o=i.get(n),r;return o===void 0?(r=new Af,i.set(n,[r])):s>=o.length?(r=new Af,o.push(r)):r=o[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function Rv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new w,color:new Pe};break;case"SpotLight":t={position:new w,direction:new w,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new w,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new w,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new w,halfWidth:new w,halfHeight:new w};break}return i[e.id]=t,t}}}function Av(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function Pv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Iv(i){let e=new Rv,t=Av(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new w);let s=new w,o=new Je,r=new Je;function a(l){let h=0,f=0,d=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let u=0,p=0,g=0,m=0,v=0,M=0,y=0,b=0,P=0,S=0,R=0;l.sort(Pv);for(let O=0,x=l.length;O<x;O++){let E=l[O],z=E.color,U=E.intensity,B=E.distance,C=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=z.r*U,f+=z.g*U,d+=z.b*U;else if(E.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(E.sh.coefficients[L],U);R++}else if(E.isDirectionalLight){let L=e.get(E);if(L.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let N=E.shadow,H=t.get(E);H.shadowIntensity=N.intensity,H.shadowBias=N.bias,H.shadowNormalBias=N.normalBias,H.shadowRadius=N.radius,H.shadowMapSize=N.mapSize,n.directionalShadow[u]=H,n.directionalShadowMap[u]=C,n.directionalShadowMatrix[u]=E.shadow.matrix,M++}n.directional[u]=L,u++}else if(E.isSpotLight){let L=e.get(E);L.position.setFromMatrixPosition(E.matrixWorld),L.color.copy(z).multiplyScalar(U),L.distance=B,L.coneCos=Math.cos(E.angle),L.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),L.decay=E.decay,n.spot[g]=L;let N=E.shadow;if(E.map&&(n.spotLightMap[P]=E.map,P++,N.updateMatrices(E),E.castShadow&&S++),n.spotLightMatrix[g]=N.matrix,E.castShadow){let H=t.get(E);H.shadowIntensity=N.intensity,H.shadowBias=N.bias,H.shadowNormalBias=N.normalBias,H.shadowRadius=N.radius,H.shadowMapSize=N.mapSize,n.spotShadow[g]=H,n.spotShadowMap[g]=C,b++}g++}else if(E.isRectAreaLight){let L=e.get(E);L.color.copy(z).multiplyScalar(U),L.halfWidth.set(E.width*.5,0,0),L.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=L,m++}else if(E.isPointLight){let L=e.get(E);if(L.color.copy(E.color).multiplyScalar(E.intensity),L.distance=E.distance,L.decay=E.decay,E.castShadow){let N=E.shadow,H=t.get(E);H.shadowIntensity=N.intensity,H.shadowBias=N.bias,H.shadowNormalBias=N.normalBias,H.shadowRadius=N.radius,H.shadowMapSize=N.mapSize,H.shadowCameraNear=N.camera.near,H.shadowCameraFar=N.camera.far,n.pointShadow[p]=H,n.pointShadowMap[p]=C,n.pointShadowMatrix[p]=E.shadow.matrix,y++}n.point[p]=L,p++}else if(E.isHemisphereLight){let L=e.get(E);L.skyColor.copy(E.color).multiplyScalar(U),L.groundColor.copy(E.groundColor).multiplyScalar(U),n.hemi[v]=L,v++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ue.LTC_FLOAT_1,n.rectAreaLTC2=Ue.LTC_FLOAT_2):(n.rectAreaLTC1=Ue.LTC_HALF_1,n.rectAreaLTC2=Ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let T=n.hash;(T.directionalLength!==u||T.pointLength!==p||T.spotLength!==g||T.rectAreaLength!==m||T.hemiLength!==v||T.numDirectionalShadows!==M||T.numPointShadows!==y||T.numSpotShadows!==b||T.numSpotMaps!==P||T.numLightProbes!==R)&&(n.directional.length=u,n.spot.length=g,n.rectArea.length=m,n.point.length=p,n.hemi.length=v,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=b+P-S,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=R,T.directionalLength=u,T.pointLength=p,T.spotLength=g,T.rectAreaLength=m,T.hemiLength=v,T.numDirectionalShadows=M,T.numPointShadows=y,T.numSpotShadows=b,T.numSpotMaps=P,T.numLightProbes=R,n.version=Cv++)}function c(l,h){let f=0,d=0,u=0,p=0,g=0,m=h.matrixWorldInverse;for(let v=0,M=l.length;v<M;v++){let y=l[v];if(y.isDirectionalLight){let b=n.directional[f];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),f++}else if(y.isSpotLight){let b=n.spot[u];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),u++}else if(y.isRectAreaLight){let b=n.rectArea[p];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),r.identity(),o.copy(y.matrixWorld),o.premultiply(m),r.extractRotation(o),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(r),b.halfHeight.applyMatrix4(r),p++}else if(y.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let b=n.hemi[g];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:n}}function Cf(i){let e=new Iv(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function o(h){t.push(h)}function r(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function Dv(i){let e=new WeakMap;function t(s,o=0){let r=e.get(s),a;return r===void 0?(a=new Cf(i),e.set(s,[a])):o>=r.length?(a=new Cf(i),r.push(a)):a=r[o],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function Uv(i,e,t){let n=new Br,s=new re,o=new re,r=new yt,a=new ih({depthPacking:Tp}),c=new sh,l={},h=t.maxTextureSize,f={[Wi]:Sn,[Sn]:Wi,[_t]:_t},d=new ot({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:Lv,fragmentShader:Nv}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let p=new Et;p.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new V(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qf;let v=this.type;this.render=function(S,R,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let O=i.getRenderTarget(),x=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),z=i.state;z.setBlending(en),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let U=v!==wi&&this.type===wi,B=v===wi&&this.type!==wi;for(let C=0,L=S.length;C<L;C++){let N=S[C],H=N.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let Y=H.getFrameExtents();if(s.multiply(Y),o.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/Y.x),s.x=o.x*Y.x,H.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/Y.y),s.y=o.y*Y.y,H.mapSize.y=o.y)),H.map===null||U===!0||B===!0){let de=this.type!==wi?{minFilter:jt,magFilter:jt}:{};H.map!==null&&H.map.dispose(),H.map=new Ut(s.x,s.y,de),H.map.texture.name=N.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let k=H.getViewportCount();for(let de=0;de<k;de++){let F=H.getViewport(de);r.set(o.x*F.x,o.y*F.y,o.x*F.z,o.y*F.w),z.viewport(r),H.updateMatrices(N,de),n=H.getFrustum(),b(R,T,H.camera,N,this.type)}H.isPointLightShadow!==!0&&this.type===wi&&M(H,T),H.needsUpdate=!1}v=this.type,m.needsUpdate=!1,i.setRenderTarget(O,x,E)};function M(S,R){let T=e.update(g);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,u.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Ut(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(R,null,T,d,g,null),u.uniforms.shadow_pass.value=S.mapPass.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(R,null,T,u,g,null)}function y(S,R,T,O){let x=null,E=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(E!==void 0)x=E;else if(x=T.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let z=x.uuid,U=R.uuid,B=l[z];B===void 0&&(B={},l[z]=B);let C=B[U];C===void 0&&(C=x.clone(),B[U]=C,R.addEventListener("dispose",P)),x=C}if(x.visible=R.visible,x.wireframe=R.wireframe,O===wi?x.side=R.shadowSide!==null?R.shadowSide:R.side:x.side=R.shadowSide!==null?R.shadowSide:f[R.side],x.alphaMap=R.alphaMap,x.alphaTest=R.alphaTest,x.map=R.map,x.clipShadows=R.clipShadows,x.clippingPlanes=R.clippingPlanes,x.clipIntersection=R.clipIntersection,x.displacementMap=R.displacementMap,x.displacementScale=R.displacementScale,x.displacementBias=R.displacementBias,x.wireframeLinewidth=R.wireframeLinewidth,x.linewidth=R.linewidth,T.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let z=i.properties.get(x);z.light=T}return x}function b(S,R,T,O,x){if(S.visible===!1)return;if(S.layers.test(R.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&x===wi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let U=e.update(S),B=S.material;if(Array.isArray(B)){let C=U.groups;for(let L=0,N=C.length;L<N;L++){let H=C[L],Y=B[H.materialIndex];if(Y&&Y.visible){let k=y(S,Y,O,x);S.onBeforeShadow(i,S,R,T,U,k,H),i.renderBufferDirect(T,null,U,k,S,H),S.onAfterShadow(i,S,R,T,U,k,H)}}}else if(B.visible){let C=y(S,B,O,x);S.onBeforeShadow(i,S,R,T,U,C,null),i.renderBufferDirect(T,null,U,C,S,null),S.onAfterShadow(i,S,R,T,U,C,null)}}let z=S.children;for(let U=0,B=z.length;U<B;U++)b(z[U],R,T,O,x)}function P(S){S.target.removeEventListener("dispose",P);for(let T in l){let O=l[T],x=S.target.uuid;x in O&&(O[x].dispose(),delete O[x])}}}function zv(i){function e(){let G=!1,Oe=new yt,oe=null,ge=new yt(0,0,0,0);return{setMask:function(He){oe!==He&&!G&&(i.colorMask(He,He,He,He),oe=He)},setLocked:function(He){G=He},setClear:function(He,Fe,ft,Zt,Pn){Pn===!0&&(He*=Zt,Fe*=Zt,ft*=Zt),Oe.set(He,Fe,ft,Zt),ge.equals(Oe)===!1&&(i.clearColor(He,Fe,ft,Zt),ge.copy(Oe))},reset:function(){G=!1,oe=null,ge.set(-1,0,0,0)}}}function t(){let G=!1,Oe=!1,oe=null,ge=null,He=null;return{setReversed:function(Fe){Oe=Fe},setTest:function(Fe){Fe?ce(i.DEPTH_TEST):K(i.DEPTH_TEST)},setMask:function(Fe){oe!==Fe&&!G&&(i.depthMask(Fe),oe=Fe)},setFunc:function(Fe){if(Oe&&(Fe=Ov[Fe]),ge!==Fe){switch(Fe){case cc:i.depthFunc(i.NEVER);break;case hc:i.depthFunc(i.ALWAYS);break;case fc:i.depthFunc(i.LESS);break;case tr:i.depthFunc(i.LEQUAL);break;case dc:i.depthFunc(i.EQUAL);break;case uc:i.depthFunc(i.GEQUAL);break;case pc:i.depthFunc(i.GREATER);break;case mc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ge=Fe}},setLocked:function(Fe){G=Fe},setClear:function(Fe){He!==Fe&&(i.clearDepth(Fe),He=Fe)},reset:function(){G=!1,oe=null,ge=null,He=null}}}function n(){let G=!1,Oe=null,oe=null,ge=null,He=null,Fe=null,ft=null,Zt=null,Pn=null;return{setTest:function(vt){G||(vt?ce(i.STENCIL_TEST):K(i.STENCIL_TEST))},setMask:function(vt){Oe!==vt&&!G&&(i.stencilMask(vt),Oe=vt)},setFunc:function(vt,In,Mi){(oe!==vt||ge!==In||He!==Mi)&&(i.stencilFunc(vt,In,Mi),oe=vt,ge=In,He=Mi)},setOp:function(vt,In,Mi){(Fe!==vt||ft!==In||Zt!==Mi)&&(i.stencilOp(vt,In,Mi),Fe=vt,ft=In,Zt=Mi)},setLocked:function(vt){G=vt},setClear:function(vt){Pn!==vt&&(i.clearStencil(vt),Pn=vt)},reset:function(){G=!1,Oe=null,oe=null,ge=null,He=null,Fe=null,ft=null,Zt=null,Pn=null}}}let s=new e,o=new t,r=new n,a=new WeakMap,c=new WeakMap,l={},h={},f=new WeakMap,d=[],u=null,p=!1,g=null,m=null,v=null,M=null,y=null,b=null,P=null,S=new Pe(0,0,0),R=0,T=!1,O=null,x=null,E=null,z=null,U=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),C=!1,L=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(N)[1]),C=L>=1):N.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),C=L>=2);let H=null,Y={},k=i.getParameter(i.SCISSOR_BOX),de=i.getParameter(i.VIEWPORT),F=new yt().fromArray(k),ae=new yt().fromArray(de);function X(G,Oe,oe,ge){let He=new Uint8Array(4),Fe=i.createTexture();i.bindTexture(G,Fe),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ft=0;ft<oe;ft++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(Oe,0,i.RGBA,1,1,ge,0,i.RGBA,i.UNSIGNED_BYTE,He):i.texImage2D(Oe+ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,He);return Fe}let j={};j[i.TEXTURE_2D]=X(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=X(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=X(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=X(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),r.setClear(0),ce(i.DEPTH_TEST),o.setFunc(tr),he(!1),ie(U0),ce(i.CULL_FACE),_(en);function ce(G){l[G]!==!0&&(i.enable(G),l[G]=!0)}function K(G){l[G]!==!1&&(i.disable(G),l[G]=!1)}function _e(G,Oe){return h[G]!==Oe?(i.bindFramebuffer(G,Oe),h[G]=Oe,G===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Oe),G===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Oe),!0):!1}function se(G,Oe){let oe=d,ge=!1;if(G){oe=f.get(Oe),oe===void 0&&(oe=[],f.set(Oe,oe));let He=G.textures;if(oe.length!==He.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let Fe=0,ft=He.length;Fe<ft;Fe++)oe[Fe]=i.COLOR_ATTACHMENT0+Fe;oe.length=He.length,ge=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,ge=!0);ge&&i.drawBuffers(oe)}function Q(G){return u!==G?(i.useProgram(G),u=G,!0):!1}let te={[Zn]:i.FUNC_ADD,[op]:i.FUNC_SUBTRACT,[ap]:i.FUNC_REVERSE_SUBTRACT};te[lp]=i.MIN,te[cp]=i.MAX;let W={[fr]:i.ZERO,[hp]:i.ONE,[fp]:i.SRC_COLOR,[ac]:i.SRC_ALPHA,[mp]:i.SRC_ALPHA_SATURATE,[Ba]:i.DST_COLOR,[Ha]:i.DST_ALPHA,[dp]:i.ONE_MINUS_SRC_COLOR,[lc]:i.ONE_MINUS_SRC_ALPHA,[pp]:i.ONE_MINUS_DST_COLOR,[up]:i.ONE_MINUS_DST_ALPHA,[gp]:i.CONSTANT_COLOR,[vp]:i.ONE_MINUS_CONSTANT_COLOR,[yp]:i.CONSTANT_ALPHA,[xp]:i.ONE_MINUS_CONSTANT_ALPHA};function _(G,Oe,oe,ge,He,Fe,ft,Zt,Pn,vt){if(G===en){p===!0&&(K(i.BLEND),p=!1);return}if(p===!1&&(ce(i.BLEND),p=!0),G!==Ih){if(G!==g||vt!==T){if((m!==Zn||y!==Zn)&&(i.blendEquation(i.FUNC_ADD),m=Zn,y=Zn),vt)switch(G){case Dn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cn:i.blendFunc(i.ONE,i.ONE);break;case O0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case z0:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Dn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case O0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case z0:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}v=null,M=null,b=null,P=null,S.set(0,0,0),R=0,g=G,T=vt}return}He=He||Oe,Fe=Fe||oe,ft=ft||ge,(Oe!==m||He!==y)&&(i.blendEquationSeparate(te[Oe],te[He]),m=Oe,y=He),(oe!==v||ge!==M||Fe!==b||ft!==P)&&(i.blendFuncSeparate(W[oe],W[ge],W[Fe],W[ft]),v=oe,M=ge,b=Fe,P=ft),(Zt.equals(S)===!1||Pn!==R)&&(i.blendColor(Zt.r,Zt.g,Zt.b,Pn),S.copy(Zt),R=Pn),g=G,T=!1}function $(G,Oe){G.side===_t?K(i.CULL_FACE):ce(i.CULL_FACE);let oe=G.side===Sn;Oe&&(oe=!oe),he(oe),G.blending===Dn&&G.transparent===!1?_(en):_(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),s.setMask(G.colorWrite);let ge=G.stencilWrite;r.setTest(ge),ge&&(r.setMask(G.stencilWriteMask),r.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),r.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Ie(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):K(i.SAMPLE_ALPHA_TO_COVERAGE)}function he(G){O!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),O=G)}function ie(G){G!==sp?(ce(i.CULL_FACE),G!==x&&(G===U0?i.cullFace(i.BACK):G===rp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):K(i.CULL_FACE),x=G}function Me(G){G!==E&&(C&&i.lineWidth(G),E=G)}function Ie(G,Oe,oe){G?(ce(i.POLYGON_OFFSET_FILL),(z!==Oe||U!==oe)&&(i.polygonOffset(Oe,oe),z=Oe,U=oe)):K(i.POLYGON_OFFSET_FILL)}function Ee(G){G?ce(i.SCISSOR_TEST):K(i.SCISSOR_TEST)}function D(G){G===void 0&&(G=i.TEXTURE0+B-1),H!==G&&(i.activeTexture(G),H=G)}function A(G,Oe,oe){oe===void 0&&(H===null?oe=i.TEXTURE0+B-1:oe=H);let ge=Y[oe];ge===void 0&&(ge={type:void 0,texture:void 0},Y[oe]=ge),(ge.type!==G||ge.texture!==Oe)&&(H!==oe&&(i.activeTexture(oe),H=oe),i.bindTexture(G,Oe||j[G]),ge.type=G,ge.texture=Oe)}function J(){let G=Y[H];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function ue(){try{i.compressedTexImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function me(){try{i.compressedTexImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function pe(){try{i.texSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Se(){try{i.texSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Te(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function be(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ze(){try{i.texStorage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function xe(){try{i.texStorage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ne(){try{i.texImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ke(){try{i.texImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ze(G){F.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),F.copy(G))}function we(G){ae.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),ae.copy(G))}function it(G,Oe){let oe=c.get(Oe);oe===void 0&&(oe=new WeakMap,c.set(Oe,oe));let ge=oe.get(G);ge===void 0&&(ge=i.getUniformBlockIndex(Oe,G.name),oe.set(G,ge))}function $e(G,Oe){let ge=c.get(Oe).get(G);a.get(Oe)!==ge&&(i.uniformBlockBinding(Oe,ge,G.__bindingPointIndex),a.set(Oe,ge))}function mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},H=null,Y={},h={},f=new WeakMap,d=[],u=null,p=!1,g=null,m=null,v=null,M=null,y=null,b=null,P=null,S=new Pe(0,0,0),R=0,T=!1,O=null,x=null,E=null,z=null,U=null,F.set(0,0,i.canvas.width,i.canvas.height),ae.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),r.reset()}return{buffers:{color:s,depth:o,stencil:r},enable:ce,disable:K,bindFramebuffer:_e,drawBuffers:se,useProgram:Q,setBlending:_,setMaterial:$,setFlipSided:he,setCullFace:ie,setLineWidth:Me,setPolygonOffset:Ie,setScissorTest:Ee,activeTexture:D,bindTexture:A,unbindTexture:J,compressedTexImage2D:ue,compressedTexImage3D:me,texImage2D:Ne,texImage3D:Ke,updateUBOMapping:it,uniformBlockBinding:$e,texStorage2D:Ze,texStorage3D:xe,texSubImage2D:pe,texSubImage3D:Se,compressedTexSubImage2D:Te,compressedTexSubImage3D:be,scissor:ze,viewport:we,reset:mt}}function Pf(i,e,t,n){let s=Hv(n);switch(t){case $f:return i*e;case td:return i*e;case nd:return i*e*2;case id:return i*e/s.components*s.byteLength;case Fh:return i*e/s.components*s.byteLength;case sd:return i*e*2/s.components*s.byteLength;case kh:return i*e*2/s.components*s.byteLength;case ed:return i*e*3/s.components*s.byteLength;case Cn:return i*e*4/s.components*s.byteLength;case Gh:return i*e*4/s.components*s.byteLength;case jo:case Qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $o:case ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xc:case bc:return Math.max(i,16)*Math.max(e,8)/4;case yc:case Mc:return Math.max(i,8)*Math.max(e,8)/2;case _c:case Ec:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Rc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Pc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ic:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Dc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case zc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Hc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ta:case Bc:case Fc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case rd:case kc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Gc:case Vc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hv(i){switch(i){case ai:case Jf:return{byteLength:1,components:1};case zr:case jf:case Xt:return{byteLength:2,components:1};case Hh:case Bh:return{byteLength:2,components:4};case ps:case zh:case oi:return{byteLength:4,components:1};case Qf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Bv(i,e,t,n,s,o,r){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new re,h=new WeakMap,f,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,A){return u?new OffscreenCanvas(D,A):la("canvas")}function g(D,A,J){let ue=1,me=Ee(D);if((me.width>J||me.height>J)&&(ue=J/Math.max(me.width,me.height)),ue<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let pe=Math.floor(ue*me.width),Se=Math.floor(ue*me.height);f===void 0&&(f=p(pe,Se));let Te=A?p(pe,Se):f;return Te.width=pe,Te.height=Se,Te.getContext("2d").drawImage(D,0,0,pe,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+pe+"x"+Se+")."),Te}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),D;return D}function m(D){return D.generateMipmaps&&D.minFilter!==jt&&D.minFilter!==ln}function v(D){i.generateMipmap(D)}function M(D,A,J,ue,me=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let pe=A;if(A===i.RED&&(J===i.FLOAT&&(pe=i.R32F),J===i.HALF_FLOAT&&(pe=i.R16F),J===i.UNSIGNED_BYTE&&(pe=i.R8)),A===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(pe=i.R8UI),J===i.UNSIGNED_SHORT&&(pe=i.R16UI),J===i.UNSIGNED_INT&&(pe=i.R32UI),J===i.BYTE&&(pe=i.R8I),J===i.SHORT&&(pe=i.R16I),J===i.INT&&(pe=i.R32I)),A===i.RG&&(J===i.FLOAT&&(pe=i.RG32F),J===i.HALF_FLOAT&&(pe=i.RG16F),J===i.UNSIGNED_BYTE&&(pe=i.RG8)),A===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(pe=i.RG8UI),J===i.UNSIGNED_SHORT&&(pe=i.RG16UI),J===i.UNSIGNED_INT&&(pe=i.RG32UI),J===i.BYTE&&(pe=i.RG8I),J===i.SHORT&&(pe=i.RG16I),J===i.INT&&(pe=i.RG32I)),A===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(pe=i.RGB8UI),J===i.UNSIGNED_SHORT&&(pe=i.RGB16UI),J===i.UNSIGNED_INT&&(pe=i.RGB32UI),J===i.BYTE&&(pe=i.RGB8I),J===i.SHORT&&(pe=i.RGB16I),J===i.INT&&(pe=i.RGB32I)),A===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(pe=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(pe=i.RGBA16UI),J===i.UNSIGNED_INT&&(pe=i.RGBA32UI),J===i.BYTE&&(pe=i.RGBA8I),J===i.SHORT&&(pe=i.RGBA16I),J===i.INT&&(pe=i.RGBA32I)),A===i.RGB&&J===i.UNSIGNED_INT_5_9_9_9_REV&&(pe=i.RGB9_E5),A===i.RGBA){let Se=me?sa:gt.getTransfer(ue);J===i.FLOAT&&(pe=i.RGBA32F),J===i.HALF_FLOAT&&(pe=i.RGBA16F),J===i.UNSIGNED_BYTE&&(pe=Se===Pt?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT_4_4_4_4&&(pe=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(pe=i.RGB5_A1)}return(pe===i.R16F||pe===i.R32F||pe===i.RG16F||pe===i.RG32F||pe===i.RGBA16F||pe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function y(D,A){let J;return D?A===null||A===ps||A===Xi?J=i.DEPTH24_STENCIL8:A===oi?J=i.DEPTH32F_STENCIL8:A===zr&&(J=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ps||A===Xi?J=i.DEPTH_COMPONENT24:A===oi?J=i.DEPTH_COMPONENT32F:A===zr&&(J=i.DEPTH_COMPONENT16),J}function b(D,A){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==jt&&D.minFilter!==ln?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function P(D){let A=D.target;A.removeEventListener("dispose",P),R(A),A.isVideoTexture&&h.delete(A)}function S(D){let A=D.target;A.removeEventListener("dispose",S),O(A)}function R(D){let A=n.get(D);if(A.__webglInit===void 0)return;let J=D.source,ue=d.get(J);if(ue){let me=ue[A.__cacheKey];me.usedTimes--,me.usedTimes===0&&T(D),Object.keys(ue).length===0&&d.delete(J)}n.remove(D)}function T(D){let A=n.get(D);i.deleteTexture(A.__webglTexture);let J=D.source,ue=d.get(J);delete ue[A.__cacheKey],r.memory.textures--}function O(D){let A=n.get(D);if(D.depthTexture&&D.depthTexture.dispose(),D.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(A.__webglFramebuffer[ue]))for(let me=0;me<A.__webglFramebuffer[ue].length;me++)i.deleteFramebuffer(A.__webglFramebuffer[ue][me]);else i.deleteFramebuffer(A.__webglFramebuffer[ue]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[ue])}else{if(Array.isArray(A.__webglFramebuffer))for(let ue=0;ue<A.__webglFramebuffer.length;ue++)i.deleteFramebuffer(A.__webglFramebuffer[ue]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ue=0;ue<A.__webglColorRenderbuffer.length;ue++)A.__webglColorRenderbuffer[ue]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[ue]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let J=D.textures;for(let ue=0,me=J.length;ue<me;ue++){let pe=n.get(J[ue]);pe.__webglTexture&&(i.deleteTexture(pe.__webglTexture),r.memory.textures--),n.remove(J[ue])}n.remove(D)}let x=0;function E(){x=0}function z(){let D=x;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),x+=1,D}function U(D){let A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function B(D,A){let J=n.get(D);if(D.isVideoTexture&&Me(D),D.isRenderTargetTexture===!1&&D.version>0&&J.__version!==D.version){let ue=D.image;if(ue===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ae(J,D,A);return}}t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+A)}function C(D,A){let J=n.get(D);if(D.version>0&&J.__version!==D.version){ae(J,D,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+A)}function L(D,A){let J=n.get(D);if(D.version>0&&J.__version!==D.version){ae(J,D,A);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+A)}function N(D,A){let J=n.get(D);if(D.version>0&&J.__version!==D.version){X(J,D,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+A)}let H={[Tn]:i.REPEAT,[Kn]:i.CLAMP_TO_EDGE,[vc]:i.MIRRORED_REPEAT},Y={[jt]:i.NEAREST,[Ep]:i.NEAREST_MIPMAP_NEAREST,[xo]:i.NEAREST_MIPMAP_LINEAR,[ln]:i.LINEAR,[Tl]:i.LINEAR_MIPMAP_NEAREST,[Ri]:i.LINEAR_MIPMAP_LINEAR},k={[Rp]:i.NEVER,[Lp]:i.ALWAYS,[Ap]:i.LESS,[od]:i.LEQUAL,[Cp]:i.EQUAL,[Dp]:i.GEQUAL,[Pp]:i.GREATER,[Ip]:i.NOTEQUAL};function de(D,A){if(A.type===oi&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===ln||A.magFilter===Tl||A.magFilter===xo||A.magFilter===Ri||A.minFilter===ln||A.minFilter===Tl||A.minFilter===xo||A.minFilter===Ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,H[A.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,H[A.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,H[A.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Y[A.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Y[A.minFilter]),A.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,k[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===jt||A.minFilter!==xo&&A.minFilter!==Ri||A.type===oi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function F(D,A){let J=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",P));let ue=A.source,me=d.get(ue);me===void 0&&(me={},d.set(ue,me));let pe=U(A);if(pe!==D.__cacheKey){me[pe]===void 0&&(me[pe]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,J=!0),me[pe].usedTimes++;let Se=me[D.__cacheKey];Se!==void 0&&(me[D.__cacheKey].usedTimes--,Se.usedTimes===0&&T(A)),D.__cacheKey=pe,D.__webglTexture=me[pe].texture}return J}function ae(D,A,J){let ue=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ue=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ue=i.TEXTURE_3D);let me=F(D,A),pe=A.source;t.bindTexture(ue,D.__webglTexture,i.TEXTURE0+J);let Se=n.get(pe);if(pe.version!==Se.__version||me===!0){t.activeTexture(i.TEXTURE0+J);let Te=gt.getPrimaries(gt.workingColorSpace),be=A.colorSpace===mi?null:gt.getPrimaries(A.colorSpace),Ze=A.colorSpace===mi||Te===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze);let xe=g(A.image,!1,s.maxTextureSize);xe=Ie(A,xe);let Ne=o.convert(A.format,A.colorSpace),Ke=o.convert(A.type),ze=M(A.internalFormat,Ne,Ke,A.colorSpace,A.isVideoTexture);de(ue,A);let we,it=A.mipmaps,$e=A.isVideoTexture!==!0,mt=Se.__version===void 0||me===!0,G=pe.dataReady,Oe=b(A,xe);if(A.isDepthTexture)ze=y(A.format===Yi,A.type),mt&&($e?t.texStorage2D(i.TEXTURE_2D,1,ze,xe.width,xe.height):t.texImage2D(i.TEXTURE_2D,0,ze,xe.width,xe.height,0,Ne,Ke,null));else if(A.isDataTexture)if(it.length>0){$e&&mt&&t.texStorage2D(i.TEXTURE_2D,Oe,ze,it[0].width,it[0].height);for(let oe=0,ge=it.length;oe<ge;oe++)we=it[oe],$e?G&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,we.width,we.height,Ne,Ke,we.data):t.texImage2D(i.TEXTURE_2D,oe,ze,we.width,we.height,0,Ne,Ke,we.data);A.generateMipmaps=!1}else $e?(mt&&t.texStorage2D(i.TEXTURE_2D,Oe,ze,xe.width,xe.height),G&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe.width,xe.height,Ne,Ke,xe.data)):t.texImage2D(i.TEXTURE_2D,0,ze,xe.width,xe.height,0,Ne,Ke,xe.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){$e&&mt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,ze,it[0].width,it[0].height,xe.depth);for(let oe=0,ge=it.length;oe<ge;oe++)if(we=it[oe],A.format!==Cn)if(Ne!==null)if($e){if(G)if(A.layerUpdates.size>0){let He=Pf(we.width,we.height,A.format,A.type);for(let Fe of A.layerUpdates){let ft=we.data.subarray(Fe*He/we.data.BYTES_PER_ELEMENT,(Fe+1)*He/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,Fe,we.width,we.height,1,Ne,ft,0,0)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,we.width,we.height,xe.depth,Ne,we.data,0,0)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,ze,we.width,we.height,xe.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $e?G&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,we.width,we.height,xe.depth,Ne,Ke,we.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,ze,we.width,we.height,xe.depth,0,Ne,Ke,we.data)}else{$e&&mt&&t.texStorage2D(i.TEXTURE_2D,Oe,ze,it[0].width,it[0].height);for(let oe=0,ge=it.length;oe<ge;oe++)we=it[oe],A.format!==Cn?Ne!==null?$e?G&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,we.width,we.height,Ne,we.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,ze,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?G&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,we.width,we.height,Ne,Ke,we.data):t.texImage2D(i.TEXTURE_2D,oe,ze,we.width,we.height,0,Ne,Ke,we.data)}else if(A.isDataArrayTexture)if($e){if(mt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,ze,xe.width,xe.height,xe.depth),G)if(A.layerUpdates.size>0){let oe=Pf(xe.width,xe.height,A.format,A.type);for(let ge of A.layerUpdates){let He=xe.data.subarray(ge*oe/xe.data.BYTES_PER_ELEMENT,(ge+1)*oe/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ge,xe.width,xe.height,1,Ne,Ke,He)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Ne,Ke,xe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ze,xe.width,xe.height,xe.depth,0,Ne,Ke,xe.data);else if(A.isData3DTexture)$e?(mt&&t.texStorage3D(i.TEXTURE_3D,Oe,ze,xe.width,xe.height,xe.depth),G&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Ne,Ke,xe.data)):t.texImage3D(i.TEXTURE_3D,0,ze,xe.width,xe.height,xe.depth,0,Ne,Ke,xe.data);else if(A.isFramebufferTexture){if(mt)if($e)t.texStorage2D(i.TEXTURE_2D,Oe,ze,xe.width,xe.height);else{let oe=xe.width,ge=xe.height;for(let He=0;He<Oe;He++)t.texImage2D(i.TEXTURE_2D,He,ze,oe,ge,0,Ne,Ke,null),oe>>=1,ge>>=1}}else if(it.length>0){if($e&&mt){let oe=Ee(it[0]);t.texStorage2D(i.TEXTURE_2D,Oe,ze,oe.width,oe.height)}for(let oe=0,ge=it.length;oe<ge;oe++)we=it[oe],$e?G&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Ne,Ke,we):t.texImage2D(i.TEXTURE_2D,oe,ze,Ne,Ke,we);A.generateMipmaps=!1}else if($e){if(mt){let oe=Ee(xe);t.texStorage2D(i.TEXTURE_2D,Oe,ze,oe.width,oe.height)}G&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ne,Ke,xe)}else t.texImage2D(i.TEXTURE_2D,0,ze,Ne,Ke,xe);m(A)&&v(ue),Se.__version=pe.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function X(D,A,J){if(A.image.length!==6)return;let ue=F(D,A),me=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+J);let pe=n.get(me);if(me.version!==pe.__version||ue===!0){t.activeTexture(i.TEXTURE0+J);let Se=gt.getPrimaries(gt.workingColorSpace),Te=A.colorSpace===mi?null:gt.getPrimaries(A.colorSpace),be=A.colorSpace===mi||Se===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let Ze=A.isCompressedTexture||A.image[0].isCompressedTexture,xe=A.image[0]&&A.image[0].isDataTexture,Ne=[];for(let ge=0;ge<6;ge++)!Ze&&!xe?Ne[ge]=g(A.image[ge],!0,s.maxCubemapSize):Ne[ge]=xe?A.image[ge].image:A.image[ge],Ne[ge]=Ie(A,Ne[ge]);let Ke=Ne[0],ze=o.convert(A.format,A.colorSpace),we=o.convert(A.type),it=M(A.internalFormat,ze,we,A.colorSpace),$e=A.isVideoTexture!==!0,mt=pe.__version===void 0||ue===!0,G=me.dataReady,Oe=b(A,Ke);de(i.TEXTURE_CUBE_MAP,A);let oe;if(Ze){$e&&mt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,it,Ke.width,Ke.height);for(let ge=0;ge<6;ge++){oe=Ne[ge].mipmaps;for(let He=0;He<oe.length;He++){let Fe=oe[He];A.format!==Cn?ze!==null?$e?G&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,He,0,0,Fe.width,Fe.height,ze,Fe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,He,it,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,He,0,0,Fe.width,Fe.height,ze,we,Fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,He,it,Fe.width,Fe.height,0,ze,we,Fe.data)}}}else{if(oe=A.mipmaps,$e&&mt){oe.length>0&&Oe++;let ge=Ee(Ne[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,it,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(xe){$e?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Ne[ge].width,Ne[ge].height,ze,we,Ne[ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,it,Ne[ge].width,Ne[ge].height,0,ze,we,Ne[ge].data);for(let He=0;He<oe.length;He++){let ft=oe[He].image[ge].image;$e?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,He+1,0,0,ft.width,ft.height,ze,we,ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,He+1,it,ft.width,ft.height,0,ze,we,ft.data)}}else{$e?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ze,we,Ne[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,it,ze,we,Ne[ge]);for(let He=0;He<oe.length;He++){let Fe=oe[He];$e?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,He+1,0,0,ze,we,Fe.image[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,He+1,it,ze,we,Fe.image[ge])}}}m(A)&&v(i.TEXTURE_CUBE_MAP),pe.__version=me.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function j(D,A,J,ue,me,pe){let Se=o.convert(J.format,J.colorSpace),Te=o.convert(J.type),be=M(J.internalFormat,Se,Te,J.colorSpace);if(!n.get(A).__hasExternalTextures){let xe=Math.max(1,A.width>>pe),Ne=Math.max(1,A.height>>pe);me===i.TEXTURE_3D||me===i.TEXTURE_2D_ARRAY?t.texImage3D(me,pe,be,xe,Ne,A.depth,0,Se,Te,null):t.texImage2D(me,pe,be,xe,Ne,0,Se,Te,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),ie(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,me,n.get(J).__webglTexture,0,he(A)):(me===i.TEXTURE_2D||me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ue,me,n.get(J).__webglTexture,pe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(D,A,J){if(i.bindRenderbuffer(i.RENDERBUFFER,D),A.depthBuffer){let ue=A.depthTexture,me=ue&&ue.isDepthTexture?ue.type:null,pe=y(A.stencilBuffer,me),Se=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=he(A);ie(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te,pe,A.width,A.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,pe,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,pe,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,D)}else{let ue=A.textures;for(let me=0;me<ue.length;me++){let pe=ue[me],Se=o.convert(pe.format,pe.colorSpace),Te=o.convert(pe.type),be=M(pe.internalFormat,Se,Te,pe.colorSpace),Ze=he(A);J&&ie(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze,be,A.width,A.height):ie(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ze,be,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,be,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function K(D,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(A.depthTexture).__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),B(A.depthTexture,0);let ue=n.get(A.depthTexture).__webglTexture,me=he(A);if(A.depthTexture.format===Qs)ie(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0);else if(A.depthTexture.format===Yi)ie(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function _e(D){let A=n.get(D),J=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){let ue=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ue){let me=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ue.removeEventListener("dispose",me)};ue.addEventListener("dispose",me),A.__depthDisposeCallback=me}A.__boundDepthTexture=ue}if(D.depthTexture&&!A.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");K(A.__webglFramebuffer,D)}else if(J){A.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ue]),A.__webglDepthbuffer[ue]===void 0)A.__webglDepthbuffer[ue]=i.createRenderbuffer(),ce(A.__webglDepthbuffer[ue],D,!1);else{let me=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=A.__webglDepthbuffer[ue];i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,pe)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),ce(A.__webglDepthbuffer,D,!1);else{let ue=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function se(D,A,J){let ue=n.get(D);A!==void 0&&j(ue.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&_e(D)}function Q(D){let A=D.texture,J=n.get(D),ue=n.get(A);D.addEventListener("dispose",S);let me=D.textures,pe=D.isWebGLCubeRenderTarget===!0,Se=me.length>1;if(Se||(ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture()),ue.__version=A.version,r.memory.textures++),pe){J.__webglFramebuffer=[];for(let Te=0;Te<6;Te++)if(A.mipmaps&&A.mipmaps.length>0){J.__webglFramebuffer[Te]=[];for(let be=0;be<A.mipmaps.length;be++)J.__webglFramebuffer[Te][be]=i.createFramebuffer()}else J.__webglFramebuffer[Te]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){J.__webglFramebuffer=[];for(let Te=0;Te<A.mipmaps.length;Te++)J.__webglFramebuffer[Te]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Se)for(let Te=0,be=me.length;Te<be;Te++){let Ze=n.get(me[Te]);Ze.__webglTexture===void 0&&(Ze.__webglTexture=i.createTexture(),r.memory.textures++)}if(D.samples>0&&ie(D)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Te=0;Te<me.length;Te++){let be=me[Te];J.__webglColorRenderbuffer[Te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[Te]);let Ze=o.convert(be.format,be.colorSpace),xe=o.convert(be.type),Ne=M(be.internalFormat,Ze,xe,be.colorSpace,D.isXRRenderTarget===!0),Ke=he(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ke,Ne,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,J.__webglColorRenderbuffer[Te])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),ce(J.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pe){t.bindTexture(i.TEXTURE_CUBE_MAP,ue.__webglTexture),de(i.TEXTURE_CUBE_MAP,A);for(let Te=0;Te<6;Te++)if(A.mipmaps&&A.mipmaps.length>0)for(let be=0;be<A.mipmaps.length;be++)j(J.__webglFramebuffer[Te][be],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,be);else j(J.__webglFramebuffer[Te],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0);m(A)&&v(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let Te=0,be=me.length;Te<be;Te++){let Ze=me[Te],xe=n.get(Ze);t.bindTexture(i.TEXTURE_2D,xe.__webglTexture),de(i.TEXTURE_2D,Ze),j(J.__webglFramebuffer,D,Ze,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,0),m(Ze)&&v(i.TEXTURE_2D)}t.unbindTexture()}else{let Te=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Te=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Te,ue.__webglTexture),de(Te,A),A.mipmaps&&A.mipmaps.length>0)for(let be=0;be<A.mipmaps.length;be++)j(J.__webglFramebuffer[be],D,A,i.COLOR_ATTACHMENT0,Te,be);else j(J.__webglFramebuffer,D,A,i.COLOR_ATTACHMENT0,Te,0);m(A)&&v(Te),t.unbindTexture()}D.depthBuffer&&_e(D)}function te(D){let A=D.textures;for(let J=0,ue=A.length;J<ue;J++){let me=A[J];if(m(me)){let pe=D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Se=n.get(me).__webglTexture;t.bindTexture(pe,Se),v(pe),t.unbindTexture()}}}let W=[],_=[];function $(D){if(D.samples>0){if(ie(D)===!1){let A=D.textures,J=D.width,ue=D.height,me=i.COLOR_BUFFER_BIT,pe=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=n.get(D),Te=A.length>1;if(Te)for(let be=0;be<A.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let be=0;be<A.length;be++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(me|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(me|=i.STENCIL_BUFFER_BIT)),Te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Se.__webglColorRenderbuffer[be]);let Ze=n.get(A[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ze,0)}i.blitFramebuffer(0,0,J,ue,0,0,J,ue,me,i.NEAREST),c===!0&&(W.length=0,_.length=0,W.push(i.COLOR_ATTACHMENT0+be),D.depthBuffer&&D.resolveDepthBuffer===!1&&(W.push(pe),_.push(pe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,_)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,W))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Te)for(let be=0;be<A.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,Se.__webglColorRenderbuffer[be]);let Ze=n.get(A[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,Ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){let A=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function he(D){return Math.min(s.maxSamples,D.samples)}function ie(D){let A=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Me(D){let A=r.render.frame;h.get(D)!==A&&(h.set(D,A),D.update())}function Ie(D,A){let J=D.colorSpace,ue=D.format,me=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||J!==Ki&&J!==mi&&(gt.getTransfer(J)===Pt?(ue!==Cn||me!==ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),A}function Ee(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=E,this.setTexture2D=B,this.setTexture2DArray=C,this.setTexture3D=L,this.setTextureCube=N,this.rebindTextures=se,this.setupRenderTarget=Q,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=$,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=j,this.useMultisampledRTT=ie}function Fv(i,e){function t(n,s=mi){let o,r=gt.getTransfer(s);if(n===ai)return i.UNSIGNED_BYTE;if(n===Hh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Bh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Qf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jf)return i.BYTE;if(n===jf)return i.SHORT;if(n===zr)return i.UNSIGNED_SHORT;if(n===zh)return i.INT;if(n===ps)return i.UNSIGNED_INT;if(n===oi)return i.FLOAT;if(n===Xt)return i.HALF_FLOAT;if(n===$f)return i.ALPHA;if(n===ed)return i.RGB;if(n===Cn)return i.RGBA;if(n===td)return i.LUMINANCE;if(n===nd)return i.LUMINANCE_ALPHA;if(n===Qs)return i.DEPTH_COMPONENT;if(n===Yi)return i.DEPTH_STENCIL;if(n===id)return i.RED;if(n===Fh)return i.RED_INTEGER;if(n===sd)return i.RG;if(n===kh)return i.RG_INTEGER;if(n===Gh)return i.RGBA_INTEGER;if(n===jo||n===Qo||n===$o||n===ea)if(r===Pt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===jo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$o)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ea)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===jo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$o)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ea)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yc||n===xc||n===Mc||n===bc)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===yc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Mc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_c||n===Ec||n===Sc)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(n===_c||n===Ec)return r===Pt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Sc)return r===Pt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Tc||n===wc||n===Rc||n===Ac||n===Cc||n===Pc||n===Ic||n===Dc||n===Lc||n===Nc||n===Uc||n===Oc||n===zc||n===Hc)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Tc)return r===Pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wc)return r===Pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rc)return r===Pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ac)return r===Pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cc)return r===Pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pc)return r===Pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ic)return r===Pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dc)return r===Pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Lc)return r===Pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nc)return r===Pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Uc)return r===Pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oc)return r===Pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zc)return r===Pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hc)return r===Pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ta||n===Bc||n===Fc)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(n===ta)return r===Pt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===rd||n===kc||n===Gc||n===Vc)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(n===ta)return o.COMPRESSED_RED_RGTC1_EXT;if(n===kc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Gc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function Xv(i,e){function t(m,v){m.matrixAutoUpdate===!0&&m.updateMatrix(),v.value.copy(m.matrix)}function n(m,v){v.color.getRGB(m.fogColor.value,cd(i)),v.isFog?(m.fogNear.value=v.near,m.fogFar.value=v.far):v.isFogExp2&&(m.fogDensity.value=v.density)}function s(m,v,M,y,b){v.isMeshBasicMaterial||v.isMeshLambertMaterial?o(m,v):v.isMeshToonMaterial?(o(m,v),f(m,v)):v.isMeshPhongMaterial?(o(m,v),h(m,v)):v.isMeshStandardMaterial?(o(m,v),d(m,v),v.isMeshPhysicalMaterial&&u(m,v,b)):v.isMeshMatcapMaterial?(o(m,v),p(m,v)):v.isMeshDepthMaterial?o(m,v):v.isMeshDistanceMaterial?(o(m,v),g(m,v)):v.isMeshNormalMaterial?o(m,v):v.isLineBasicMaterial?(r(m,v),v.isLineDashedMaterial&&a(m,v)):v.isPointsMaterial?c(m,v,M,y):v.isSpriteMaterial?l(m,v):v.isShadowMaterial?(m.color.value.copy(v.color),m.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function o(m,v){m.opacity.value=v.opacity,v.color&&m.diffuse.value.copy(v.color),v.emissive&&m.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(m.map.value=v.map,t(v.map,m.mapTransform)),v.alphaMap&&(m.alphaMap.value=v.alphaMap,t(v.alphaMap,m.alphaMapTransform)),v.bumpMap&&(m.bumpMap.value=v.bumpMap,t(v.bumpMap,m.bumpMapTransform),m.bumpScale.value=v.bumpScale,v.side===Sn&&(m.bumpScale.value*=-1)),v.normalMap&&(m.normalMap.value=v.normalMap,t(v.normalMap,m.normalMapTransform),m.normalScale.value.copy(v.normalScale),v.side===Sn&&m.normalScale.value.negate()),v.displacementMap&&(m.displacementMap.value=v.displacementMap,t(v.displacementMap,m.displacementMapTransform),m.displacementScale.value=v.displacementScale,m.displacementBias.value=v.displacementBias),v.emissiveMap&&(m.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,m.emissiveMapTransform)),v.specularMap&&(m.specularMap.value=v.specularMap,t(v.specularMap,m.specularMapTransform)),v.alphaTest>0&&(m.alphaTest.value=v.alphaTest);let M=e.get(v),y=M.envMap,b=M.envMapRotation;y&&(m.envMap.value=y,fs.copy(b),fs.x*=-1,fs.y*=-1,fs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),m.envMapRotation.value.setFromMatrix4(Wv.makeRotationFromEuler(fs)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=v.reflectivity,m.ior.value=v.ior,m.refractionRatio.value=v.refractionRatio),v.lightMap&&(m.lightMap.value=v.lightMap,m.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,m.lightMapTransform)),v.aoMap&&(m.aoMap.value=v.aoMap,m.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,m.aoMapTransform))}function r(m,v){m.diffuse.value.copy(v.color),m.opacity.value=v.opacity,v.map&&(m.map.value=v.map,t(v.map,m.mapTransform))}function a(m,v){m.dashSize.value=v.dashSize,m.totalSize.value=v.dashSize+v.gapSize,m.scale.value=v.scale}function c(m,v,M,y){m.diffuse.value.copy(v.color),m.opacity.value=v.opacity,m.size.value=v.size*M,m.scale.value=y*.5,v.map&&(m.map.value=v.map,t(v.map,m.uvTransform)),v.alphaMap&&(m.alphaMap.value=v.alphaMap,t(v.alphaMap,m.alphaMapTransform)),v.alphaTest>0&&(m.alphaTest.value=v.alphaTest)}function l(m,v){m.diffuse.value.copy(v.color),m.opacity.value=v.opacity,m.rotation.value=v.rotation,v.map&&(m.map.value=v.map,t(v.map,m.mapTransform)),v.alphaMap&&(m.alphaMap.value=v.alphaMap,t(v.alphaMap,m.alphaMapTransform)),v.alphaTest>0&&(m.alphaTest.value=v.alphaTest)}function h(m,v){m.specular.value.copy(v.specular),m.shininess.value=Math.max(v.shininess,1e-4)}function f(m,v){v.gradientMap&&(m.gradientMap.value=v.gradientMap)}function d(m,v){m.metalness.value=v.metalness,v.metalnessMap&&(m.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,m.metalnessMapTransform)),m.roughness.value=v.roughness,v.roughnessMap&&(m.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,m.roughnessMapTransform)),v.envMap&&(m.envMapIntensity.value=v.envMapIntensity)}function u(m,v,M){m.ior.value=v.ior,v.sheen>0&&(m.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),m.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(m.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,m.sheenColorMapTransform)),v.sheenRoughnessMap&&(m.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,m.sheenRoughnessMapTransform))),v.clearcoat>0&&(m.clearcoat.value=v.clearcoat,m.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(m.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,m.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(m.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Sn&&m.clearcoatNormalScale.value.negate())),v.dispersion>0&&(m.dispersion.value=v.dispersion),v.iridescence>0&&(m.iridescence.value=v.iridescence,m.iridescenceIOR.value=v.iridescenceIOR,m.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(m.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,m.iridescenceMapTransform)),v.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),v.transmission>0&&(m.transmission.value=v.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),v.transmissionMap&&(m.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,m.transmissionMapTransform)),m.thickness.value=v.thickness,v.thicknessMap&&(m.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=v.attenuationDistance,m.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(m.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(m.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=v.specularIntensity,m.specularColor.value.copy(v.specularColor),v.specularColorMap&&(m.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,m.specularColorMapTransform)),v.specularIntensityMap&&(m.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,v){v.matcap&&(m.matcap.value=v.matcap)}function g(m,v){let M=e.get(v).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Yv(i,e,t,n){let s={},o={},r=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,y){let b=y.program;n.uniformBlockBinding(M,b)}function l(M,y){let b=s[M.id];b===void 0&&(p(M),b=h(M),s[M.id]=b,M.addEventListener("dispose",m));let P=y.program;n.updateUBOMapping(M,P);let S=e.render.frame;o[M.id]!==S&&(d(M),o[M.id]=S)}function h(M){let y=f();M.__bindingPointIndex=y;let b=i.createBuffer(),P=M.__size,S=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,P,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,b),b}function f(){for(let M=0;M<a;M++)if(r.indexOf(M)===-1)return r.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let y=s[M.id],b=M.uniforms,P=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,R=b.length;S<R;S++){let T=Array.isArray(b[S])?b[S]:[b[S]];for(let O=0,x=T.length;O<x;O++){let E=T[O];if(u(E,S,O,P)===!0){let z=E.__offset,U=Array.isArray(E.value)?E.value:[E.value],B=0;for(let C=0;C<U.length;C++){let L=U[C],N=g(L);typeof L=="number"||typeof L=="boolean"?(E.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,z+B,E.__data)):L.isMatrix3?(E.__data[0]=L.elements[0],E.__data[1]=L.elements[1],E.__data[2]=L.elements[2],E.__data[3]=0,E.__data[4]=L.elements[3],E.__data[5]=L.elements[4],E.__data[6]=L.elements[5],E.__data[7]=0,E.__data[8]=L.elements[6],E.__data[9]=L.elements[7],E.__data[10]=L.elements[8],E.__data[11]=0):(L.toArray(E.__data,B),B+=N.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,y,b,P){let S=M.value,R=y+"_"+b;if(P[R]===void 0)return typeof S=="number"||typeof S=="boolean"?P[R]=S:P[R]=S.clone(),!0;{let T=P[R];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return P[R]=S,!0}else if(T.equals(S)===!1)return T.copy(S),!0}return!1}function p(M){let y=M.uniforms,b=0,P=16;for(let R=0,T=y.length;R<T;R++){let O=Array.isArray(y[R])?y[R]:[y[R]];for(let x=0,E=O.length;x<E;x++){let z=O[x],U=Array.isArray(z.value)?z.value:[z.value];for(let B=0,C=U.length;B<C;B++){let L=U[B],N=g(L),H=b%P,Y=H%N.boundary,k=H+Y;b+=Y,k!==0&&P-k<N.storage&&(b+=P-k),z.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=b,b+=N.storage}}}let S=b%P;return S>0&&(b+=P-S),M.__size=b,M.__cache={},this}function g(M){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function m(M){let y=M.target;y.removeEventListener("dispose",m);let b=r.indexOf(y.__bindingPointIndex);r.splice(b,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete o[y.id]}function v(){for(let M in s)i.deleteBuffer(s[M]);r=[],s={},o={}}return{bind:c,update:l,dispose:v}}function Go(i,e,t,n,s,o){Ks.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(wr.x=o*Ks.x-s*Ks.y,wr.y=s*Ks.x+o*Ks.y):wr.copy(Ks),i.copy(e),i.x+=wr.x,i.y+=wr.y,i.applyMatrix4(md)}function Wo(i,e,t,n,s,o){let r=i.geometry.attributes.position;if(ba.fromBufferAttribute(r,s),_a.fromBufferAttribute(r,o),t.distanceSqToSegment(ba,_a,tc,Nf)>n)return;tc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(tc);if(!(c<e.near||c>e.far))return{distance:c,point:Nf.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}function Hf(i,e,t,n,s,o,r){let a=ch.distanceSqToPoint(i);if(a<t){let c=new w;ch.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;o.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}function qh(){let i=0,e=0,t=0,n=0;function s(o,r,a,c){i=o,e=a,t=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,h,f){let d=(r-o)/l-(a-o)/(l+h)+(a-r)/h,u=(a-r)/h-(c-r)/(h+f)+(c-a)/f;d*=h,u*=h,s(r,a,d,u)},calc:function(o){let r=o*o,a=r*o;return i+e*o+t*r+n*a}}}function Bf(i,e,t,n,s){let o=(n-e)*.5,r=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+o+r)*c+(-3*t+3*n-2*o-r)*a+o*i+t}function qv(i,e){let t=1-i;return t*t*e}function Zv(i,e){return 2*(1-i)*i*e}function Kv(i,e){return i*i*e}function Nr(i,e,t,n){return qv(i,e)+Zv(i,t)+Kv(i,n)}function Jv(i,e){let t=1-i;return t*t*t*e}function jv(i,e){let t=1-i;return 3*t*t*i*e}function Qv(i,e){return 3*(1-i)*i*i*e}function $v(i,e){return i*i*i*e}function Ur(i,e,t,n,s){return Jv(i,e)+jv(i,t)+Qv(i,n)+$v(i,s)}function gd(i,e,t,n,s){let o,r;if(s===gy(i,e,t,n)>0)for(o=e;o<t;o+=n)r=Ff(o,i[o],i[o+1],r);else for(o=t-n;o>=e;o-=n)r=Ff(o,i[o],i[o+1],r);return r&&Va(r,r.next)&&(Zr(r),r=r.next),r}function xs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Va(t,t.next)||kt(t.prev,t,t.next)===0)){if(Zr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Yr(i,e,t,n,s,o,r){if(!i)return;!r&&o&&hy(i,n,s,o);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,o?ny(i,n,s,o):ty(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),Zr(i),i=l.next,a=l.next;continue}if(i=l,i===a){r?r===1?(i=iy(xs(i),e,t),Yr(i,e,t,n,s,o,2)):r===2&&sy(i,e,t,n,s,o):Yr(xs(i),e,t,n,s,o,1);break}}}function ty(i){let e=i.prev,t=i,n=i.next;if(kt(e,t,n)>=0)return!1;let s=e.x,o=t.x,r=n.x,a=e.y,c=t.y,l=n.y,h=s<o?s<r?s:r:o<r?o:r,f=a<c?a<l?a:l:c<l?c:l,d=s>o?s>r?s:r:o>r?o:r,u=a>c?a>l?a:l:c>l?c:l,p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=f&&p.y<=u&&js(s,a,o,c,r,l,p.x,p.y)&&kt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ny(i,e,t,n){let s=i.prev,o=i,r=i.next;if(kt(s,o,r)>=0)return!1;let a=s.x,c=o.x,l=r.x,h=s.y,f=o.y,d=r.y,u=a<c?a<l?a:l:c<l?c:l,p=h<f?h<d?h:d:f<d?f:d,g=a>c?a>l?a:l:c>l?c:l,m=h>f?h>d?h:d:f>d?f:d,v=mh(u,p,e,t,n),M=mh(g,m,e,t,n),y=i.prevZ,b=i.nextZ;for(;y&&y.z>=v&&b&&b.z<=M;){if(y.x>=u&&y.x<=g&&y.y>=p&&y.y<=m&&y!==s&&y!==r&&js(a,h,c,f,l,d,y.x,y.y)&&kt(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=u&&b.x<=g&&b.y>=p&&b.y<=m&&b!==s&&b!==r&&js(a,h,c,f,l,d,b.x,b.y)&&kt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=v;){if(y.x>=u&&y.x<=g&&y.y>=p&&y.y<=m&&y!==s&&y!==r&&js(a,h,c,f,l,d,y.x,y.y)&&kt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=M;){if(b.x>=u&&b.x<=g&&b.y>=p&&b.y<=m&&b!==s&&b!==r&&js(a,h,c,f,l,d,b.x,b.y)&&kt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function iy(i,e,t){let n=i;do{let s=n.prev,o=n.next.next;!Va(s,o)&&vd(s,n,n.next,o)&&qr(s,o)&&qr(o,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(o.i/t|0),Zr(n),Zr(n.next),n=i=o),n=n.next}while(n!==i);return xs(n)}function sy(i,e,t,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&uy(r,a)){let c=yd(r,a);r=xs(r,r.next),c=xs(c,c.next),Yr(r,e,t,n,s,o,0),Yr(c,e,t,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function ry(i,e,t,n){let s=[],o,r,a,c,l;for(o=0,r=e.length;o<r;o++)a=e[o]*n,c=o<r-1?e[o+1]*n:i.length,l=gd(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(dy(l));for(s.sort(oy),o=0;o<s.length;o++)t=ay(s[o],t);return t}function oy(i,e){return i.x-e.x}function ay(i,e){let t=ly(i,e);if(!t)return e;let n=yd(t,i);return xs(n,n.next),xs(t,t.next)}function ly(i,e){let t=e,n=-1/0,s,o=i.x,r=i.y;do{if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=o&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===o))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,f;t=s;do o>=t.x&&t.x>=c&&o!==t.x&&js(r<l?o:n,r,c,l,r<l?n:o,r,t.x,t.y)&&(f=Math.abs(r-t.y)/(o-t.x),qr(t,i)&&(f<h||f===h&&(t.x>s.x||t.x===s.x&&cy(s,t)))&&(s=t,h=f)),t=t.next;while(t!==a);return s}function cy(i,e){return kt(i.prev,i,e.prev)<0&&kt(e.next,i,i.next)<0}function hy(i,e,t,n){let s=i;do s.z===0&&(s.z=mh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,fy(s)}function fy(i){let e,t,n,s,o,r,a,c,l=1;do{for(t=i,i=null,o=null,r=0;t;){for(r++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,c--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;t=n}o.nextZ=null,l*=2}while(r>1);return i}function mh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function dy(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function js(i,e,t,n,s,o,r,a){return(s-r)*(e-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(t-r)*(e-a)&&(t-r)*(o-a)>=(s-r)*(n-a)}function uy(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!py(i,e)&&(qr(i,e)&&qr(e,i)&&my(i,e)&&(kt(i.prev,i,e.prev)||kt(i,e.prev,e))||Va(i,e)&&kt(i.prev,i,i.next)>0&&kt(e.prev,e,e.next)>0)}function kt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Va(i,e){return i.x===e.x&&i.y===e.y}function vd(i,e,t,n){let s=Ko(kt(i,e,t)),o=Ko(kt(i,e,n)),r=Ko(kt(t,n,i)),a=Ko(kt(t,n,e));return!!(s!==o&&r!==a||s===0&&Zo(i,t,e)||o===0&&Zo(i,n,e)||r===0&&Zo(t,i,n)||a===0&&Zo(t,e,n))}function Zo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ko(i){return i>0?1:i<0?-1:0}function py(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&vd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function qr(i,e){return kt(i.prev,i,i.next)<0?kt(i,e,i.next)>=0&&kt(i,i.prev,e)>=0:kt(i,e,i.prev)<0||kt(i,i.next,e)<0}function my(i,e){let t=i,n=!1,s=(i.x+e.x)/2,o=(i.y+e.y)/2;do t.y>o!=t.next.y>o&&t.next.y!==t.y&&s<(t.next.x-t.x)*(o-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function yd(i,e){let t=new gh(i.i,i.x,i.y),n=new gh(e.i,e.x,e.y),s=i.next,o=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,o.next=n,n.prev=o,n}function Ff(i,e,t,n){let s=new gh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Zr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function gh(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function gy(i,e,t,n){let s=0;for(let o=e,r=t-n;o<t;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}function kf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Gf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function yy(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let o=i[n];t.shapes.push(o.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function xy(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}function Jo(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function My(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Yf(){return performance.now()}var Ch,Es,Ss,sp,U0,rp,qf,Ph,wi,Wi,Sn,_t,en,Dn,cn,O0,z0,Ih,Zn,op,ap,lp,cp,fr,hp,fp,dp,ac,lc,Ha,up,Ba,pp,mp,gp,vp,yp,xp,cc,hc,fc,tr,dc,uc,pc,mc,Zf,Mp,bp,Gi,Dh,Lh,Nh,$r,_p,Uh,Oh,Kf,nr,ir,Or,gc,Fa,Tn,Kn,vc,jt,Ep,xo,ln,Tl,Ri,ai,Jf,jf,zr,zh,ps,oi,Xt,Hh,Bh,Xi,Qf,$f,ed,Cn,td,nd,Qs,Yi,id,Fh,sd,kh,Gh,jo,Qo,$o,ea,yc,xc,Mc,bc,_c,Ec,Sc,Tc,wc,Rc,Ac,Cc,Pc,Ic,Dc,Lc,Nc,Uc,Oc,zc,Hc,ta,Bc,Fc,rd,kc,Gc,Vc,ia,Wc,wl,H0,B0,F0,Sp,Tp,Vh,wp,mi,En,Ki,Wh,ka,sa,Pt,ra,oa,Ds,k0,Rp,Ap,Cp,od,Pp,Ip,Dp,Lp,Xc,G0,Ai,aa,Ci,bn,V0,Ir,Hr,eo,re,rt,Rl,W0,X0,Y0,Mr,em,gt,Ls,Yc,tm,ca,nm,mn,yt,qc,Ut,ha,Zc,hn,w,Pl,q0,ms,bi,ni,Mo,Ns,Us,Os,Ui,Oi,os,br,bo,_o,as,im,_r,Dl,gs,_i,Ll,Eo,zi,Nl,So,Ul,vs,Je,zs,ii,sm,rm,Hi,To,kn,Z0,K0,Ln,fa,om,J0,Hs,Ei,wo,Er,am,lm,j0,Q0,$0,ef,cm,Bs,Ol,fn,si,Si,zl,Ti,Fs,ks,tf,Hl,Bl,Fl,kl,Gl,Vl,ki,ld,Bi,Ro,Pe,_n,hm,li,Ot,Kt,Ao,Ht,da,ua,tt,fm,qn,Xl,Gs,Gn,Sr,on,Et,nf,ls,Co,sf,Po,Io,Do,Yl,Lo,rf,No,V,De,Qt,pm,mm,ot,pa,Fi,of,af,an,Vs,Ws,Kc,ma,Jc,ql,gm,vm,Vn,cs,Oo,Br,ut,xm,Mm,bm,_m,Em,Sm,Tm,wm,Rm,Am,Cm,Pm,Im,Dm,Lm,Nm,Um,Om,zm,Hm,Bm,Fm,km,Gm,Vm,Wm,Xm,Ym,qm,Zm,Km,Jm,jm,Qm,$m,eg,tg,ng,ig,sg,rg,og,ag,lg,cg,hg,fg,dg,ug,pg,mg,gg,vg,yg,xg,Mg,bg,_g,Eg,Sg,Tg,wg,Rg,Ag,Cg,Pg,Ig,Dg,Lg,Ng,Ug,Og,zg,Hg,Bg,Fg,kg,Gg,Vg,Wg,Xg,Yg,qg,Zg,Kg,Jg,jg,Qg,$g,e1,t1,n1,i1,s1,r1,o1,a1,l1,c1,h1,f1,d1,u1,p1,m1,g1,v1,y1,x1,M1,b1,_1,E1,S1,T1,w1,R1,A1,C1,P1,I1,D1,L1,N1,U1,O1,z1,H1,B1,F1,k1,G1,V1,W1,X1,Y1,q1,Z1,K1,J1,j1,st,Ue,pi,zo,hs,Q1,rr,Js,lf,us,Zl,cf,Kl,Jl,jl,Ql,ds,Xs,hf,or,ar,fd,pf,dd,ud,pd,mf,gf,vf,yf,xf,jc,Qc,$c,$l,er,tv,nv,Bo,fv,dv,pv,_v,th,nh,Cv,ih,sh,Lv,Nv,Ov,rh,nt,kv,Lr,Gv,Vv,oh,ah,fs,Wv,ga,va,ya,xa,Rn,Fr,kr,Ys,Tr,qs,Zs,Ks,wr,md,Fo,Rr,ko,If,ec,Df,Ma,qi,Gr,ba,_a,Lf,Ar,Vo,tc,Nf,lh,Uf,Of,Ea,Vr,zf,ch,Xo,Yo,ys,lr,Jn,Wr,hh,qo,nc,ic,sc,gn,Sa,fh,Ta,dh,wa,Ra,Aa,Ca,uh,Xr,ph,Wn,Pa,ke,Pi,Zi,ey,Vi,Kr,vy,Ia,lt,pt,Nn,Da,It,Ii,La,cr,vh,yh,xh,ci,Ms,Mh,bh,_h,Na,bs,Eh,Sh,by,Th,Jr,Ua,rc,Vf,Wf,Oa,Xf,Cr,oc,wh,_s,Rh,jr,hr,Zh,_y,Kh,Ey,Sy,Ty,wy,Ry,Ay,Cy,Ah,zt,SM,Qr,za,wt=dt(()=>{Ch="169",Es={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ss={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},sp=0,U0=1,rp=2,qf=1,Ph=2,wi=3,Wi=0,Sn=1,_t=2,en=0,Dn=1,cn=2,O0=3,z0=4,Ih=5,Zn=100,op=101,ap=102,lp=103,cp=104,fr=200,hp=201,fp=202,dp=203,ac=204,lc=205,Ha=206,up=207,Ba=208,pp=209,mp=210,gp=211,vp=212,yp=213,xp=214,cc=0,hc=1,fc=2,tr=3,dc=4,uc=5,pc=6,mc=7,Zf=0,Mp=1,bp=2,Gi=0,Dh=1,Lh=2,Nh=3,$r=4,_p=5,Uh=6,Oh=7,Kf=300,nr=301,ir=302,Or=303,gc=304,Fa=306,Tn=1e3,Kn=1001,vc=1002,jt=1003,Ep=1004,xo=1005,ln=1006,Tl=1007,Ri=1008,ai=1009,Jf=1010,jf=1011,zr=1012,zh=1013,ps=1014,oi=1015,Xt=1016,Hh=1017,Bh=1018,Xi=1020,Qf=35902,$f=1021,ed=1022,Cn=1023,td=1024,nd=1025,Qs=1026,Yi=1027,id=1028,Fh=1029,sd=1030,kh=1031,Gh=1033,jo=33776,Qo=33777,$o=33778,ea=33779,yc=35840,xc=35841,Mc=35842,bc=35843,_c=36196,Ec=37492,Sc=37496,Tc=37808,wc=37809,Rc=37810,Ac=37811,Cc=37812,Pc=37813,Ic=37814,Dc=37815,Lc=37816,Nc=37817,Uc=37818,Oc=37819,zc=37820,Hc=37821,ta=36492,Bc=36494,Fc=36495,rd=36283,kc=36284,Gc=36285,Vc=36286,ia=2300,Wc=2301,wl=2302,H0=2400,B0=2401,F0=2402,Sp=3200,Tp=3201,Vh=0,wp=1,mi="",En="srgb",Ki="srgb-linear",Wh="display-p3",ka="display-p3-linear",sa="linear",Pt="srgb",ra="rec709",oa="p3",Ds=7680,k0=519,Rp=512,Ap=513,Cp=514,od=515,Pp=516,Ip=517,Dp=518,Lp=519,Xc=35044,G0="300 es",Ai=2e3,aa=2001,Ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,e);e.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],V0=1234567,Ir=Math.PI/180,Hr=180/Math.PI;eo={DEG2RAD:Ir,RAD2DEG:Hr,generateUUID:gi,clamp:Jt,euclideanModulo:Xh,mapLinear:Np,inverseLerp:Up,lerp:Dr,damp:Op,pingpong:zp,smoothstep:Hp,smootherstep:Bp,randInt:Fp,randFloat:kp,randFloatSpread:Gp,seededRandom:Vp,degToRad:Wp,radToDeg:Xp,isPowerOfTwo:Yp,ceilPowerOfTwo:qp,floorPowerOfTwo:Zp,setQuaternionFromProperEuler:Kp,normalize:Tt,denormalize:ri},re=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),o=this.x-e.x,r=this.y-e.y;return this.x=o*n-r*s+e.x,this.y=o*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rt=class i{constructor(e,t,n,s,o,r,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,r,a,c,l)}set(e,t,n,s,o,r,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=o,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],d=n[2],u=n[5],p=n[8],g=s[0],m=s[3],v=s[6],M=s[1],y=s[4],b=s[7],P=s[2],S=s[5],R=s[8];return o[0]=r*g+a*M+c*P,o[3]=r*m+a*y+c*S,o[6]=r*v+a*b+c*R,o[1]=l*g+h*M+f*P,o[4]=l*m+h*y+f*S,o[7]=l*v+h*b+f*R,o[2]=d*g+u*M+p*P,o[5]=d*m+u*y+p*S,o[8]=d*v+u*b+p*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*r*h-t*a*l-n*o*h+n*a*c+s*o*l-s*r*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=h*r-a*l,d=a*c-h*o,u=l*o-r*c,p=t*f+n*d+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=f*g,e[1]=(s*l-h*n)*g,e[2]=(a*n-s*r)*g,e[3]=d*g,e[4]=(h*t-s*c)*g,e[5]=(s*o-a*t)*g,e[6]=u*g,e[7]=(n*c-l*t)*g,e[8]=(r*t-n*o)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,o,r,a){let c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+e,-s*l,s*c,-s*(-l*r+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Rl.makeScale(e,t)),this}rotate(e){return this.premultiply(Rl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Rl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Rl=new rt;W0={};X0=new rt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Y0=new rt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Mr={[Ki]:{transfer:sa,primaries:ra,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[En]:{transfer:Pt,primaries:ra,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[ka]:{transfer:sa,primaries:oa,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(Y0),fromReference:i=>i.applyMatrix3(X0)},[Wh]:{transfer:Pt,primaries:oa,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(Y0),fromReference:i=>i.applyMatrix3(X0).convertLinearToSRGB()}},em=new Set([Ki,ka]),gt={enabled:!0,_workingColorSpace:Ki,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!em.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=Mr[e].toReference,s=Mr[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Mr[i].primaries},getTransfer:function(i){return i===mi?sa:Mr[i].transfer},getLuminanceCoefficients:function(i,e=this._workingColorSpace){return i.fromArray(Mr[e].luminanceCoefficients)}};Yc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ls===void 0&&(Ls=la("canvas")),Ls.width=e.width,Ls.height=e.height;let n=Ls.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ls}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=la("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=$s(o[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor($s(t[n]/255)*255):t[n]=$s(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},tm=0,ca=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=gi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Cl(s[r].image)):o.push(Cl(s[r]))}else o=Cl(s);n.url=o}return t||(e.images[this.uuid]=n),n}};nm=0,mn=class i extends Ci{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Kn,s=Kn,o=ln,r=Ri,a=Cn,c=ai,l=i.DEFAULT_ANISOTROPY,h=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=gi(),this.name="",this.source=new ca(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Tn:e.x=e.x-Math.floor(e.x);break;case Kn:e.x=e.x<0?0:1;break;case vc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Tn:e.y=e.y-Math.floor(e.y);break;case Kn:e.y=e.y<0?0:1;break;case vc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Kf;mn.DEFAULT_ANISOTROPY=1;yt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,o=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*o,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,o,c=e.elements,l=c[0],h=c[4],f=c[8],d=c[1],u=c[5],p=c[9],g=c[2],m=c[6],v=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+g)<.1&&Math.abs(p+m)<.1&&Math.abs(l+u+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,b=(u+1)/2,P=(v+1)/2,S=(h+d)/4,R=(f+g)/4,T=(p+m)/4;return y>b&&y>P?y<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(y),s=S/n,o=R/n):b>P?b<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(b),n=S/s,o=T/s):P<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(P),n=R/o,s=T/o),this.set(n,s,o,t),this}let M=Math.sqrt((m-p)*(m-p)+(f-g)*(f-g)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(f-g)/M,this.z=(d-h)/M,this.w=Math.acos((l+u+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qc=class extends Ci{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let o=new mn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ca(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ut=class extends qc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ha=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Zc=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,o,r,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],d=o[r+0],u=o[r+1],p=o[r+2],g=o[r+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=u,e[t+2]=p,e[t+3]=g;return}if(f!==g||c!==d||l!==u||h!==p){let m=1-a,v=c*d+l*u+h*p+f*g,M=v>=0?1:-1,y=1-v*v;if(y>Number.EPSILON){let P=Math.sqrt(y),S=Math.atan2(P,v*M);m=Math.sin(m*S)/P,a=Math.sin(a*S)/P}let b=a*M;if(c=c*m+d*b,l=l*m+u*b,h=h*m+p*b,f=f*m+g*b,m===1-a){let P=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=P,l*=P,h*=P,f*=P}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,o,r){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=o[r],d=o[r+1],u=o[r+2],p=o[r+3];return e[t]=a*p+h*f+c*u-l*d,e[t+1]=c*p+h*d+l*f-a*u,e[t+2]=l*p+h*u+a*d-c*f,e[t+3]=h*p-a*f-c*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,o=e._z,r=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(o/2),d=c(n/2),u=c(s/2),p=c(o/2);switch(r){case"XYZ":this._x=d*h*f+l*u*p,this._y=l*u*f-d*h*p,this._z=l*h*p+d*u*f,this._w=l*h*f-d*u*p;break;case"YXZ":this._x=d*h*f+l*u*p,this._y=l*u*f-d*h*p,this._z=l*h*p-d*u*f,this._w=l*h*f+d*u*p;break;case"ZXY":this._x=d*h*f-l*u*p,this._y=l*u*f+d*h*p,this._z=l*h*p+d*u*f,this._w=l*h*f-d*u*p;break;case"ZYX":this._x=d*h*f-l*u*p,this._y=l*u*f+d*h*p,this._z=l*h*p-d*u*f,this._w=l*h*f+d*u*p;break;case"YZX":this._x=d*h*f+l*u*p,this._y=l*u*f+d*h*p,this._z=l*h*p-d*u*f,this._w=l*h*f-d*u*p;break;case"XZY":this._x=d*h*f-l*u*p,this._y=l*u*f-d*h*p,this._z=l*h*p+d*u*f,this._w=l*h*f+d*u*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],o=t[8],r=t[1],a=t[5],c=t[9],l=t[2],h=t[6],f=t[10],d=n+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-c)*u,this._y=(o-l)*u,this._z=(r-s)*u}else if(n>a&&n>f){let u=2*Math.sqrt(1+n-a-f);this._w=(h-c)/u,this._x=.25*u,this._y=(s+r)/u,this._z=(o+l)/u}else if(a>f){let u=2*Math.sqrt(1+a-n-f);this._w=(o-l)/u,this._x=(s+r)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+f-n-a);this._w=(r-s)/u,this._x=(o+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Jt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,o=e._z,r=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+r*a+s*l-o*c,this._y=s*h+r*c+o*a-n*l,this._z=o*h+r*l+n*c-s*a,this._w=r*h-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,o=this._z,r=this._w,a=r*e._w+n*e._x+s*e._y+o*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;let c=1-a*a;if(c<=Number.EPSILON){let u=1-t;return this._w=u*r+t*this._w,this._x=u*n+t*this._x,this._y=u*s+t*this._y,this._z=u*o+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=r*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=o*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},w=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(q0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(q0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6]*s,this.y=o[1]*t+o[4]*n+o[7]*s,this.z=o[2]*t+o[5]*n+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,o=e.elements,r=1/(o[3]*t+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*t+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*t+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,o=e.x,r=e.y,a=e.z,c=e.w,l=2*(r*s-a*n),h=2*(a*t-o*s),f=2*(o*n-r*t);return this.x=t+c*l+r*f-a*h,this.y=n+c*h+a*l-o*f,this.z=s+c*f+o*h-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s,this.y=o[1]*t+o[5]*n+o[9]*s,this.z=o[2]*t+o[6]*n+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,o=e.z,r=t.x,a=t.y,c=t.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Pl.copy(this).projectOnVector(e),this.sub(Pl)}reflect(e){return this.sub(Pl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pl=new w,q0=new hn,ms=class{constructor(e=new w(1/0,1/0,1/0),t=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let o=n.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,ni):ni.fromBufferAttribute(o,r),ni.applyMatrix4(e.matrixWorld),this.expandByPoint(ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mo.copy(n.boundingBox)),Mo.applyMatrix4(e.matrixWorld),this.union(Mo)}let s=e.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ni),ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(br),bo.subVectors(this.max,br),Ns.subVectors(e.a,br),Us.subVectors(e.b,br),Os.subVectors(e.c,br),Ui.subVectors(Us,Ns),Oi.subVectors(Os,Us),os.subVectors(Ns,Os);let t=[0,-Ui.z,Ui.y,0,-Oi.z,Oi.y,0,-os.z,os.y,Ui.z,0,-Ui.x,Oi.z,0,-Oi.x,os.z,0,-os.x,-Ui.y,Ui.x,0,-Oi.y,Oi.x,0,-os.y,os.x,0];return!Il(t,Ns,Us,Os,bo)||(t=[1,0,0,0,1,0,0,0,1],!Il(t,Ns,Us,Os,bo))?!1:(_o.crossVectors(Ui,Oi),t=[_o.x,_o.y,_o.z],Il(t,Ns,Us,Os,bo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},bi=[new w,new w,new w,new w,new w,new w,new w,new w],ni=new w,Mo=new ms,Ns=new w,Us=new w,Os=new w,Ui=new w,Oi=new w,os=new w,br=new w,bo=new w,_o=new w,as=new w;im=new ms,_r=new w,Dl=new w,gs=class{constructor(e=new w,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):im.setFromPoints(e).getCenter(n);let s=0;for(let o=0,r=e.length;o<r;o++)s=Math.max(s,n.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_r.subVectors(e,this.center);let t=_r.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(_r,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_r.copy(e.center).add(Dl)),this.expandByPoint(_r.copy(e.center).sub(Dl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},_i=new w,Ll=new w,Eo=new w,zi=new w,Nl=new w,So=new w,Ul=new w,vs=class{constructor(e=new w,t=new w(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_i.copy(this.origin).addScaledVector(this.direction,t),_i.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ll.copy(e).add(t).multiplyScalar(.5),Eo.copy(t).sub(e).normalize(),zi.copy(this.origin).sub(Ll);let o=e.distanceTo(t)*.5,r=-this.direction.dot(Eo),a=zi.dot(this.direction),c=-zi.dot(Eo),l=zi.lengthSq(),h=Math.abs(1-r*r),f,d,u,p;if(h>0)if(f=r*c-a,d=r*a-c,p=o*h,f>=0)if(d>=-p)if(d<=p){let g=1/h;f*=g,d*=g,u=f*(f+r*d+2*a)+d*(r*f+d+2*c)+l}else d=o,f=Math.max(0,-(r*d+a)),u=-f*f+d*(d+2*c)+l;else d=-o,f=Math.max(0,-(r*d+a)),u=-f*f+d*(d+2*c)+l;else d<=-p?(f=Math.max(0,-(-r*o+a)),d=f>0?-o:Math.min(Math.max(-o,-c),o),u=-f*f+d*(d+2*c)+l):d<=p?(f=0,d=Math.min(Math.max(-o,-c),o),u=d*(d+2*c)+l):(f=Math.max(0,-(r*o+a)),d=f>0?o:Math.min(Math.max(-o,-c),o),u=-f*f+d*(d+2*c)+l);else d=r>0?-o:o,f=Math.max(0,-(r*d+a)),u=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ll).addScaledVector(Eo,d),u}intersectSphere(e,t){_i.subVectors(e.center,this.origin);let n=_i.dot(this.direction),s=_i.dot(_i)-n*n,o=e.radius*e.radius;if(s>o)return null;let r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,o,r,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(o=(e.min.y-d.y)*h,r=(e.max.y-d.y)*h):(o=(e.max.y-d.y)*h,r=(e.min.y-d.y)*h),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),f>=0?(a=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,_i)!==null}intersectTriangle(e,t,n,s,o){Nl.subVectors(t,e),So.subVectors(n,e),Ul.crossVectors(Nl,So);let r=this.direction.dot(Ul),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;zi.subVectors(this.origin,e);let c=a*this.direction.dot(So.crossVectors(zi,So));if(c<0)return null;let l=a*this.direction.dot(Nl.cross(zi));if(l<0||c+l>r)return null;let h=-a*zi.dot(Ul);return h<0?null:this.at(h/r,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Je=class i{constructor(e,t,n,s,o,r,a,c,l,h,f,d,u,p,g,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,r,a,c,l,h,f,d,u,p,g,m)}set(e,t,n,s,o,r,a,c,l,h,f,d,u,p,g,m){let v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=s,v[1]=o,v[5]=r,v[9]=a,v[13]=c,v[2]=l,v[6]=h,v[10]=f,v[14]=d,v[3]=u,v[7]=p,v[11]=g,v[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/zs.setFromMatrixColumn(e,0).length(),o=1/zs.setFromMatrixColumn(e,1).length(),r=1/zs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*o,t[5]=n[5]*o,t[6]=n[6]*o,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,o=e.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(o),f=Math.sin(o);if(e.order==="XYZ"){let d=r*h,u=r*f,p=a*h,g=a*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=u+p*l,t[5]=d-g*l,t[9]=-a*c,t[2]=g-d*l,t[6]=p+u*l,t[10]=r*c}else if(e.order==="YXZ"){let d=c*h,u=c*f,p=l*h,g=l*f;t[0]=d+g*a,t[4]=p*a-u,t[8]=r*l,t[1]=r*f,t[5]=r*h,t[9]=-a,t[2]=u*a-p,t[6]=g+d*a,t[10]=r*c}else if(e.order==="ZXY"){let d=c*h,u=c*f,p=l*h,g=l*f;t[0]=d-g*a,t[4]=-r*f,t[8]=p+u*a,t[1]=u+p*a,t[5]=r*h,t[9]=g-d*a,t[2]=-r*l,t[6]=a,t[10]=r*c}else if(e.order==="ZYX"){let d=r*h,u=r*f,p=a*h,g=a*f;t[0]=c*h,t[4]=p*l-u,t[8]=d*l+g,t[1]=c*f,t[5]=g*l+d,t[9]=u*l-p,t[2]=-l,t[6]=a*c,t[10]=r*c}else if(e.order==="YZX"){let d=r*c,u=r*l,p=a*c,g=a*l;t[0]=c*h,t[4]=g-d*f,t[8]=p*f+u,t[1]=f,t[5]=r*h,t[9]=-a*h,t[2]=-l*h,t[6]=u*f+p,t[10]=d-g*f}else if(e.order==="XZY"){let d=r*c,u=r*l,p=a*c,g=a*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=d*f+g,t[5]=r*h,t[9]=u*f-p,t[2]=p*f-u,t[6]=a*h,t[10]=g*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sm,e,rm)}lookAt(e,t,n){let s=this.elements;return kn.subVectors(e,t),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),Hi.crossVectors(n,kn),Hi.lengthSq()===0&&(Math.abs(n.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),Hi.crossVectors(n,kn)),Hi.normalize(),To.crossVectors(kn,Hi),s[0]=Hi.x,s[4]=To.x,s[8]=kn.x,s[1]=Hi.y,s[5]=To.y,s[9]=kn.y,s[2]=Hi.z,s[6]=To.z,s[10]=kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],d=n[9],u=n[13],p=n[2],g=n[6],m=n[10],v=n[14],M=n[3],y=n[7],b=n[11],P=n[15],S=s[0],R=s[4],T=s[8],O=s[12],x=s[1],E=s[5],z=s[9],U=s[13],B=s[2],C=s[6],L=s[10],N=s[14],H=s[3],Y=s[7],k=s[11],de=s[15];return o[0]=r*S+a*x+c*B+l*H,o[4]=r*R+a*E+c*C+l*Y,o[8]=r*T+a*z+c*L+l*k,o[12]=r*O+a*U+c*N+l*de,o[1]=h*S+f*x+d*B+u*H,o[5]=h*R+f*E+d*C+u*Y,o[9]=h*T+f*z+d*L+u*k,o[13]=h*O+f*U+d*N+u*de,o[2]=p*S+g*x+m*B+v*H,o[6]=p*R+g*E+m*C+v*Y,o[10]=p*T+g*z+m*L+v*k,o[14]=p*O+g*U+m*N+v*de,o[3]=M*S+y*x+b*B+P*H,o[7]=M*R+y*E+b*C+P*Y,o[11]=M*T+y*z+b*L+P*k,o[15]=M*O+y*U+b*N+P*de,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],o=e[12],r=e[1],a=e[5],c=e[9],l=e[13],h=e[2],f=e[6],d=e[10],u=e[14],p=e[3],g=e[7],m=e[11],v=e[15];return p*(+o*c*f-s*l*f-o*a*d+n*l*d+s*a*u-n*c*u)+g*(+t*c*u-t*l*d+o*r*d-s*r*u+s*l*h-o*c*h)+m*(+t*l*f-t*a*u-o*r*f+n*r*u+o*a*h-n*l*h)+v*(-s*a*h-t*c*f+t*a*d+s*r*f-n*r*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=e[9],d=e[10],u=e[11],p=e[12],g=e[13],m=e[14],v=e[15],M=f*m*l-g*d*l+g*c*u-a*m*u-f*c*v+a*d*v,y=p*d*l-h*m*l-p*c*u+r*m*u+h*c*v-r*d*v,b=h*g*l-p*f*l+p*a*u-r*g*u-h*a*v+r*f*v,P=p*f*c-h*g*c-p*a*d+r*g*d+h*a*m-r*f*m,S=t*M+n*y+s*b+o*P;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/S;return e[0]=M*R,e[1]=(g*d*o-f*m*o-g*s*u+n*m*u+f*s*v-n*d*v)*R,e[2]=(a*m*o-g*c*o+g*s*l-n*m*l-a*s*v+n*c*v)*R,e[3]=(f*c*o-a*d*o-f*s*l+n*d*l+a*s*u-n*c*u)*R,e[4]=y*R,e[5]=(h*m*o-p*d*o+p*s*u-t*m*u-h*s*v+t*d*v)*R,e[6]=(p*c*o-r*m*o-p*s*l+t*m*l+r*s*v-t*c*v)*R,e[7]=(r*d*o-h*c*o+h*s*l-t*d*l-r*s*u+t*c*u)*R,e[8]=b*R,e[9]=(p*f*o-h*g*o-p*n*u+t*g*u+h*n*v-t*f*v)*R,e[10]=(r*g*o-p*a*o+p*n*l-t*g*l-r*n*v+t*a*v)*R,e[11]=(h*a*o-r*f*o-h*n*l+t*f*l+r*n*u-t*a*u)*R,e[12]=P*R,e[13]=(h*g*s-p*f*s+p*n*d-t*g*d-h*n*m+t*f*m)*R,e[14]=(p*a*s-r*g*s-p*n*c+t*g*c+r*n*m-t*a*m)*R,e[15]=(r*f*s-h*a*s+h*n*c-t*f*c-r*n*d+t*a*d)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,o=e.z;return t[0]*=n,t[4]*=s,t[8]*=o,t[1]*=n,t[5]*=s,t[9]*=o,t[2]*=n,t[6]*=s,t[10]*=o,t[3]*=n,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),o=1-n,r=e.x,a=e.y,c=e.z,l=o*r,h=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*r,0,l*c-s*a,h*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,o,r){return this.set(1,n,o,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,o=t._x,r=t._y,a=t._z,c=t._w,l=o+o,h=r+r,f=a+a,d=o*l,u=o*h,p=o*f,g=r*h,m=r*f,v=a*f,M=c*l,y=c*h,b=c*f,P=n.x,S=n.y,R=n.z;return s[0]=(1-(g+v))*P,s[1]=(u+b)*P,s[2]=(p-y)*P,s[3]=0,s[4]=(u-b)*S,s[5]=(1-(d+v))*S,s[6]=(m+M)*S,s[7]=0,s[8]=(p+y)*R,s[9]=(m-M)*R,s[10]=(1-(d+g))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,o=zs.set(s[0],s[1],s[2]).length(),r=zs.set(s[4],s[5],s[6]).length(),a=zs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),e.x=s[12],e.y=s[13],e.z=s[14],ii.copy(this);let l=1/o,h=1/r,f=1/a;return ii.elements[0]*=l,ii.elements[1]*=l,ii.elements[2]*=l,ii.elements[4]*=h,ii.elements[5]*=h,ii.elements[6]*=h,ii.elements[8]*=f,ii.elements[9]*=f,ii.elements[10]*=f,t.setFromRotationMatrix(ii),n.x=o,n.y=r,n.z=a,this}makePerspective(e,t,n,s,o,r,a=Ai){let c=this.elements,l=2*o/(t-e),h=2*o/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),u,p;if(a===Ai)u=-(r+o)/(r-o),p=-2*r*o/(r-o);else if(a===aa)u=-r/(r-o),p=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,o,r,a=Ai){let c=this.elements,l=1/(t-e),h=1/(n-s),f=1/(r-o),d=(t+e)*l,u=(n+s)*h,p,g;if(a===Ai)p=(r+o)*f,g=-2*f;else if(a===aa)p=o*f,g=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=g,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},zs=new w,ii=new Je,sm=new w(0,0,0),rm=new w(1,1,1),Hi=new w,To=new w,kn=new w,Z0=new Je,K0=new hn,Ln=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,o),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-Jt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Jt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,o)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Jt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Z0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Z0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return K0.setFromEuler(this),this.setFromQuaternion(K0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ln.DEFAULT_ORDER="XYZ";fa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},om=0,J0=new w,Hs=new hn,Ei=new Je,wo=new w,Er=new w,am=new w,lm=new hn,j0=new w(1,0,0),Q0=new w(0,1,0),$0=new w(0,0,1),ef={type:"added"},cm={type:"removed"},Bs={type:"childadded",child:null},Ol={type:"childremoved",child:null},fn=class i extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new w,t=new Ln,n=new hn,s=new w(1,1,1);function o(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Je},normalMatrix:{value:new rt}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.premultiply(Hs),this}rotateX(e){return this.rotateOnAxis(j0,e)}rotateY(e){return this.rotateOnAxis(Q0,e)}rotateZ(e){return this.rotateOnAxis($0,e)}translateOnAxis(e,t){return J0.copy(e).applyQuaternion(this.quaternion),this.position.add(J0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(j0,e)}translateY(e){return this.translateOnAxis(Q0,e)}translateZ(e){return this.translateOnAxis($0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wo.copy(e):wo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(Er,wo,this.up):Ei.lookAt(wo,Er,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),Hs.setFromRotationMatrix(Ei),this.quaternion.premultiply(Hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ef),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cm),Ol.child=e,this.dispatchEvent(Ol),Ol.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ef),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,e,am),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,lm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];o(e.shapes,f)}else o(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(e.materials,this.material[c]));s.material=a}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(o(e.animations,c))}}if(t){let a=r(e.geometries),c=r(e.materials),l=r(e.textures),h=r(e.images),f=r(e.shapes),d=r(e.skeletons),u=r(e.animations),p=r(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=s,n;function r(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};fn.DEFAULT_UP=new w(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;si=new w,Si=new w,zl=new w,Ti=new w,Fs=new w,ks=new w,tf=new w,Hl=new w,Bl=new w,Fl=new w,kl=new yt,Gl=new yt,Vl=new yt,ki=class i{constructor(e=new w,t=new w,n=new w){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),si.subVectors(e,t),s.cross(si);let o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,n,s,o){si.subVectors(s,t),Si.subVectors(n,t),zl.subVectors(e,t);let r=si.dot(si),a=si.dot(Si),c=si.dot(zl),l=Si.dot(Si),h=Si.dot(zl),f=r*l-a*a;if(f===0)return o.set(0,0,0),null;let d=1/f,u=(l*c-a*h)*d,p=(r*h-a*c)*d;return o.set(1-u-p,p,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(e,t,n,s,o,r,a,c){return this.getBarycoord(e,t,n,s,Ti)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,Ti.x),c.addScaledVector(r,Ti.y),c.addScaledVector(a,Ti.z),c)}static getInterpolatedAttribute(e,t,n,s,o,r){return kl.setScalar(0),Gl.setScalar(0),Vl.setScalar(0),kl.fromBufferAttribute(e,t),Gl.fromBufferAttribute(e,n),Vl.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(kl,o.x),r.addScaledVector(Gl,o.y),r.addScaledVector(Vl,o.z),r}static isFrontFacing(e,t,n,s){return si.subVectors(n,t),Si.subVectors(e,t),si.cross(Si).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),si.cross(Si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,o){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,o)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,o=this.c,r,a;Fs.subVectors(s,n),ks.subVectors(o,n),Hl.subVectors(e,n);let c=Fs.dot(Hl),l=ks.dot(Hl);if(c<=0&&l<=0)return t.copy(n);Bl.subVectors(e,s);let h=Fs.dot(Bl),f=ks.dot(Bl);if(h>=0&&f<=h)return t.copy(s);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return r=c/(c-h),t.copy(n).addScaledVector(Fs,r);Fl.subVectors(e,o);let u=Fs.dot(Fl),p=ks.dot(Fl);if(p>=0&&u<=p)return t.copy(o);let g=u*l-c*p;if(g<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(ks,a);let m=h*p-u*f;if(m<=0&&f-h>=0&&u-p>=0)return tf.subVectors(o,s),a=(f-h)/(f-h+(u-p)),t.copy(s).addScaledVector(tf,a);let v=1/(m+g+d);return r=g*v,a=d*v,t.copy(n).addScaledVector(Fs,r).addScaledVector(ks,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ld={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},Ro={h:0,s:0,l:0};Pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=En){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=gt.workingColorSpace){if(e=Xh(e,1),t=Jt(t,0,1),n=Jt(n,0,1),t===0)this.r=this.g=this.b=n;else{let o=n<=.5?n*(1+t):n+t-n*t,r=2*n-o;this.r=Wl(r,o,e+1/3),this.g=Wl(r,o,e),this.b=Wl(r,o,e-1/3)}return gt.toWorkingColorSpace(this,s),this}setStyle(e,t=En){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=En){let n=ld[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$s(e.r),this.g=$s(e.g),this.b=$s(e.b),this}copyLinearToSRGB(e){return this.r=Al(e.r),this.g=Al(e.g),this.b=Al(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=En){return gt.fromWorkingColorSpace(_n.copy(this),e),Math.round(Jt(_n.r*255,0,255))*65536+Math.round(Jt(_n.g*255,0,255))*256+Math.round(Jt(_n.b*255,0,255))}getHexString(e=En){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.fromWorkingColorSpace(_n.copy(this),t);let n=_n.r,s=_n.g,o=_n.b,r=Math.max(n,s,o),a=Math.min(n,s,o),c,l,h=(a+r)/2;if(a===r)c=0,l=0;else{let f=r-a;switch(l=h<=.5?f/(r+a):f/(2-r-a),r){case n:c=(s-o)/f+(s<o?6:0);break;case s:c=(o-n)/f+2;break;case o:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=gt.workingColorSpace){return gt.fromWorkingColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=En){gt.fromWorkingColorSpace(_n.copy(this),e);let t=_n.r,n=_n.g,s=_n.b;return e!==En?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Bi),this.setHSL(Bi.h+e,Bi.s+t,Bi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bi),e.getHSL(Ro);let n=Dr(Bi.h,Ro.h,t),s=Dr(Bi.s,Ro.s,t),o=Dr(Bi.l,Ro.l,t);return this.setHSL(n,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*n+o[6]*s,this.g=o[1]*t+o[4]*n+o[7]*s,this.b=o[2]*t+o[5]*n+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new Pe;Pe.NAMES=ld;hm=0,li=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=gi(),this.name="",this.type="Material",this.blending=Dn,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ac,this.blendDst=lc,this.blendEquation=Zn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=k0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ds,this.stencilZFail=Ds,this.stencilZPass=Ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Dn&&(n.blending=this.blending),this.side!==Wi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ac&&(n.blendSrc=this.blendSrc),this.blendDst!==lc&&(n.blendDst=this.blendDst),this.blendEquation!==Zn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==tr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==k0&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ds&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ds&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ds&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){let r=[];for(let a in o){let c=o[a];delete c.metadata,r.push(c)}return r}if(t){let o=s(e.textures),r=s(e.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=t[o].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ot=class extends li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=Zf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Kt=new w,Ao=new re,Ht=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Xc,this.updateRanges=[],this.gpuType=oi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ao.fromBufferAttribute(this,t),Ao.applyMatrix3(e),this.setXY(t,Ao.x,Ao.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ri(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Tt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ri(t,this.array)),t}setX(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ri(t,this.array)),t}setY(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ri(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ri(t,this.array)),t}setW(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),s=Tt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,o){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),s=Tt(s,this.array),o=Tt(o,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Xc&&(e.usage=this.usage),e}},da=class extends Ht{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ua=class extends Ht{constructor(e,t,n){super(new Uint32Array(e),t,n)}},tt=class extends Ht{constructor(e,t,n){super(new Float32Array(e),t,n)}},fm=0,qn=new Je,Xl=new fn,Gs=new w,Gn=new ms,Sr=new ms,on=new w,Et=class i extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=gi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ad(e)?ua:da)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let o=new rt().getNormalMatrix(e);n.applyNormalMatrix(o),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,n){return qn.makeTranslation(e,t,n),this.applyMatrix4(qn),this}scale(e,t,n){return qn.makeScale(e,t,n),this.applyMatrix4(qn),this}lookAt(e){return Xl.lookAt(e),Xl.updateMatrix(),this.applyMatrix4(Xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let o=e[n];t.push(o.x,o.y,o.z||0)}return this.setAttribute("position",new tt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ms);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let o=t[n];Gn.setFromBufferAttribute(o),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(e){let n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(e),t)for(let o=0,r=t.length;o<r;o++){let a=t[o];Sr.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(Gn.min,Sr.min),Gn.expandByPoint(on),on.addVectors(Gn.max,Sr.max),Gn.expandByPoint(on)):(Gn.expandByPoint(Sr.min),Gn.expandByPoint(Sr.max))}Gn.getCenter(n);let s=0;for(let o=0,r=e.count;o<r;o++)on.fromBufferAttribute(e,o),s=Math.max(s,n.distanceToSquared(on));if(t)for(let o=0,r=t.length;o<r;o++){let a=t[o],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)on.fromBufferAttribute(a,l),c&&(Gs.fromBufferAttribute(e,l),on.add(Gs)),s=Math.max(s,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ht(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<n.count;T++)a[T]=new w,c[T]=new w;let l=new w,h=new w,f=new w,d=new re,u=new re,p=new re,g=new w,m=new w;function v(T,O,x){l.fromBufferAttribute(n,T),h.fromBufferAttribute(n,O),f.fromBufferAttribute(n,x),d.fromBufferAttribute(o,T),u.fromBufferAttribute(o,O),p.fromBufferAttribute(o,x),h.sub(l),f.sub(l),u.sub(d),p.sub(d);let E=1/(u.x*p.y-p.x*u.y);isFinite(E)&&(g.copy(h).multiplyScalar(p.y).addScaledVector(f,-u.y).multiplyScalar(E),m.copy(f).multiplyScalar(u.x).addScaledVector(h,-p.x).multiplyScalar(E),a[T].add(g),a[O].add(g),a[x].add(g),c[T].add(m),c[O].add(m),c[x].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let T=0,O=M.length;T<O;++T){let x=M[T],E=x.start,z=x.count;for(let U=E,B=E+z;U<B;U+=3)v(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let y=new w,b=new w,P=new w,S=new w;function R(T){P.fromBufferAttribute(s,T),S.copy(P);let O=a[T];y.copy(O),y.sub(P.multiplyScalar(P.dot(O))).normalize(),b.crossVectors(S,O);let E=b.dot(c[T])<0?-1:1;r.setXYZW(T,y.x,y.y,y.z,E)}for(let T=0,O=M.length;T<O;++T){let x=M[T],E=x.start,z=x.count;for(let U=E,B=E+z;U<B;U+=3)R(e.getX(U+0)),R(e.getX(U+1)),R(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ht(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new w,o=new w,r=new w,a=new w,c=new w,l=new w,h=new w,f=new w;if(e)for(let d=0,u=e.count;d<u;d+=3){let p=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,p),o.fromBufferAttribute(t,g),r.fromBufferAttribute(t,m),h.subVectors(r,o),f.subVectors(s,o),h.cross(f),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,u=t.count;d<u;d+=3)s.fromBufferAttribute(t,d+0),o.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),h.subVectors(r,o),f.subVectors(s,o),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)on.fromBufferAttribute(e,t),on.normalize(),e.setXYZ(t,on.x,on.y,on.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,f=a.normalized,d=new l.constructor(c.length*h),u=0,p=0;for(let g=0,m=c.length;g<m;g++){a.isInterleavedBufferAttribute?u=c[g]*a.data.stride+a.offset:u=c[g]*h;for(let v=0;v<h;v++)d[p++]=l[u++]}return new Ht(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let o=this.morphAttributes;for(let a in o){let c=[],l=o[a];for(let h=0,f=l.length;h<f;h++){let d=l[h],u=e(d,n);c.push(u)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,c=r.length;a<c;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},o=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let u=l[f];h.push(u.toJSON(e.data))}h.length>0&&(s[c]=h,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let o=e.morphAttributes;for(let l in o){let h=[],f=o[l];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,h=r.length;l<h;l++){let f=r[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},nf=new Je,ls=new vs,Co=new gs,sf=new w,Po=new w,Io=new w,Do=new w,Yl=new w,Lo=new w,rf=new w,No=new w,V=class extends fn{constructor(e=new Et,t=new Ot){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(o&&a){Lo.set(0,0,0);for(let c=0,l=o.length;c<l;c++){let h=a[c],f=o[c];h!==0&&(Yl.fromBufferAttribute(f,e),r?Lo.addScaledVector(Yl,h):Lo.addScaledVector(Yl.sub(t),h))}t.add(Lo)}return t}raycast(e,t){let n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Co.copy(n.boundingSphere),Co.applyMatrix4(o),ls.copy(e.ray).recast(e.near),!(Co.containsPoint(ls.origin)===!1&&(ls.intersectSphere(Co,sf)===null||ls.origin.distanceToSquared(sf)>(e.far-e.near)**2))&&(nf.copy(o).invert(),ls.copy(e.ray).applyMatrix4(nf),!(n.boundingBox!==null&&ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ls)))}_computeIntersections(e,t,n){let s,o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,h=o.attributes.uv1,f=o.attributes.normal,d=o.groups,u=o.drawRange;if(a!==null)if(Array.isArray(r))for(let p=0,g=d.length;p<g;p++){let m=d[p],v=r[m.materialIndex],M=Math.max(m.start,u.start),y=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let b=M,P=y;b<P;b+=3){let S=a.getX(b),R=a.getX(b+1),T=a.getX(b+2);s=Uo(this,v,e,n,l,h,f,S,R,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,u.start),g=Math.min(a.count,u.start+u.count);for(let m=p,v=g;m<v;m+=3){let M=a.getX(m),y=a.getX(m+1),b=a.getX(m+2);s=Uo(this,r,e,n,l,h,f,M,y,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let p=0,g=d.length;p<g;p++){let m=d[p],v=r[m.materialIndex],M=Math.max(m.start,u.start),y=Math.min(c.count,Math.min(m.start+m.count,u.start+u.count));for(let b=M,P=y;b<P;b+=3){let S=b,R=b+1,T=b+2;s=Uo(this,v,e,n,l,h,f,S,R,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,u.start),g=Math.min(c.count,u.start+u.count);for(let m=p,v=g;m<v;m+=3){let M=m,y=m+1,b=m+2;s=Uo(this,r,e,n,l,h,f,M,y,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};De=class i extends Et{constructor(e=1,t=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};let a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);let c=[],l=[],h=[],f=[],d=0,u=0;p("z","y","x",-1,-1,n,t,e,r,o,0),p("z","y","x",1,-1,n,t,-e,r,o,1),p("x","z","y",1,1,e,n,t,s,r,2),p("x","z","y",1,-1,e,n,-t,s,r,3),p("x","y","z",1,-1,e,t,n,s,o,4),p("x","y","z",-1,-1,e,t,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(f,2));function p(g,m,v,M,y,b,P,S,R,T,O){let x=b/R,E=P/T,z=b/2,U=P/2,B=S/2,C=R+1,L=T+1,N=0,H=0,Y=new w;for(let k=0;k<L;k++){let de=k*E-U;for(let F=0;F<C;F++){let ae=F*x-z;Y[g]=ae*M,Y[m]=de*y,Y[v]=B,l.push(Y.x,Y.y,Y.z),Y[g]=0,Y[m]=0,Y[v]=S>0?1:-1,h.push(Y.x,Y.y,Y.z),f.push(F/R),f.push(1-k/T),N+=1}}for(let k=0;k<T;k++)for(let de=0;de<R;de++){let F=d+de+C*k,ae=d+de+C*(k+1),X=d+(de+1)+C*(k+1),j=d+(de+1)+C*k;c.push(F,ae,j),c.push(ae,X,j),H+=6}a.addGroup(u,H,O),u+=H,d+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};Qt={clone:sr,merge:An},pm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ot=class extends li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pm,this.fragmentShader=mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sr(e.uniforms),this.uniformsGroups=um(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},pa=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=Ai}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Fi=new w,of=new re,af=new re,an=class extends pa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ir*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hr*2*Math.atan(Math.tan(Ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z)}getViewSize(e,t){return this.getViewBounds(e,of,af),t.subVectors(af,of)}setViewOffset(e,t,n,s,o,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ir*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,o=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,t-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}let a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Vs=-90,Ws=1,Kc=class extends fn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(Vs,Ws,e,t);s.layers=this.layers,this.add(s);let o=new an(Vs,Ws,e,t);o.layers=this.layers,this.add(o);let r=new an(Vs,Ws,e,t);r.layers=this.layers,this.add(r);let a=new an(Vs,Ws,e,t);a.layers=this.layers,this.add(a);let c=new an(Vs,Ws,e,t);c.layers=this.layers,this.add(c);let l=new an(Vs,Ws,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,o,r,a,c]=t;for(let l of t)this.remove(l);if(e===Ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===aa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,r,a,c,l,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,o),e.setRenderTarget(n,1,s),e.render(t,r),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(f,d,u),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ma=class extends mn{constructor(e,t,n,s,o,r,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:nr,super(e,t,n,s,o,r,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Jc=class extends Ut{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ma(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ln}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new De(5,5,5),o=new ot({name:"CubemapFromEquirect",uniforms:sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:en});o.uniforms.tEquirect.value=t;let r=new V(s,o),a=t.minFilter;return t.minFilter===Ri&&(t.minFilter=ln),new Kc(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,n,s){let o=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(o)}},ql=new w,gm=new w,vm=new rt,Vn=class{constructor(e=new w(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ql.subVectors(n,t).cross(gm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ql),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||vm.getNormalMatrix(e),s=this.coplanarPoint(ql).applyMatrix4(e),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},cs=new gs,Oo=new w,Br=class{constructor(e=new Vn,t=new Vn,n=new Vn,s=new Vn,o=new Vn,r=new Vn){this.planes=[e,t,n,s,o,r]}set(e,t,n,s,o,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ai){let n=this.planes,s=e.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],h=s[5],f=s[6],d=s[7],u=s[8],p=s[9],g=s[10],m=s[11],v=s[12],M=s[13],y=s[14],b=s[15];if(n[0].setComponents(c-o,d-l,m-u,b-v).normalize(),n[1].setComponents(c+o,d+l,m+u,b+v).normalize(),n[2].setComponents(c+r,d+h,m+p,b+M).normalize(),n[3].setComponents(c-r,d-h,m-p,b-M).normalize(),n[4].setComponents(c-a,d-f,m-g,b-y).normalize(),t===Ai)n[5].setComponents(c+a,d+f,m+g,b+y).normalize();else if(t===aa)n[5].setComponents(a,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(e){return cs.center.set(0,0,0),cs.radius=.7071067811865476,cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Oo.x=s.normal.x>0?e.max.x:e.min.x,Oo.y=s.normal.y>0?e.max.y:e.min.y,Oo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Oo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};ut=class i extends Et{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let o=e/2,r=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=e/a,d=t/c,u=[],p=[],g=[],m=[];for(let v=0;v<h;v++){let M=v*d-r;for(let y=0;y<l;y++){let b=y*f-o;p.push(b,-M,0),g.push(0,0,1),m.push(y/a),m.push(1-v/c)}}for(let v=0;v<c;v++)for(let M=0;M<a;M++){let y=M+l*v,b=M+l*(v+1),P=M+1+l*(v+1),S=M+1+l*v;u.push(y,b,S),u.push(b,P,S)}this.setIndex(u),this.setAttribute("position",new tt(p,3)),this.setAttribute("normal",new tt(g,3)),this.setAttribute("uv",new tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},xm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mm=`#ifdef USE_ALPHAHASH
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
#endif`,bm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_m=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Em=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tm=`#ifdef USE_AOMAP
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
#endif`,wm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rm=`#ifdef USE_BATCHING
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
#endif`,Am=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Im=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dm=`#ifdef USE_IRIDESCENCE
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
#endif`,Lm=`#ifdef USE_BUMPMAP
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
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,km=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Gm=`#define PI 3.141592653589793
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
} // validated`,Vm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Wm=`vec3 transformedNormal = objectNormal;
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
#endif`,Xm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ym=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Km="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jm=`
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
}`,jm=`#ifdef USE_ENVMAP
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
#endif`,Qm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$m=`#ifdef USE_ENVMAP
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
#endif`,eg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tg=`#ifdef USE_ENVMAP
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
#endif`,ng=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ig=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,og=`#ifdef USE_GRADIENTMAP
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
}`,ag=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hg=`uniform bool receiveShadow;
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
#endif`,fg=`#ifdef USE_ENVMAP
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
#endif`,dg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gg=`PhysicalMaterial material;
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
#endif`,vg=`struct PhysicalMaterial {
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
}`,yg=`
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
#endif`,xg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_g=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Eg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ag=`#if defined( USE_POINTS_UV )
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
#endif`,Cg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ig=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ng=`#ifdef USE_MORPHTARGETS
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
#endif`,Ug=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Og=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,kg=`#ifdef USE_NORMALMAP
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
#endif`,Gg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$g=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,e1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,i1=`float getShadowMask() {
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
}`,s1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,r1=`#ifdef USE_SKINNING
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
#endif`,o1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,a1=`#ifdef USE_SKINNING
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
#endif`,l1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,c1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,h1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,f1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,d1=`#ifdef USE_TRANSMISSION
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
#endif`,u1=`#ifdef USE_TRANSMISSION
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
#endif`,p1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,y1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,x1=`uniform sampler2D t2D;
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
}`,M1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S1=`#include <common>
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
}`,T1=`#if DEPTH_PACKING == 3200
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
}`,w1=`#define DISTANCE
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
}`,R1=`#define DISTANCE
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
}`,A1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,C1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P1=`uniform float scale;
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
}`,I1=`uniform vec3 diffuse;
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
}`,D1=`#include <common>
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
}`,L1=`uniform vec3 diffuse;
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
}`,N1=`#define LAMBERT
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
}`,U1=`#define LAMBERT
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
}`,O1=`#define MATCAP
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
}`,z1=`#define MATCAP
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
}`,H1=`#define NORMAL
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
}`,B1=`#define NORMAL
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
}`,F1=`#define PHONG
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
}`,k1=`#define PHONG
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
}`,G1=`#define STANDARD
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
}`,V1=`#define STANDARD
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
}`,W1=`#define TOON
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
}`,X1=`#define TOON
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
}`,Y1=`uniform float size;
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
}`,q1=`uniform vec3 diffuse;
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
}`,Z1=`#include <common>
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
}`,K1=`uniform vec3 color;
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
}`,J1=`uniform float rotation;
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
}`,j1=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:xm,alphahash_pars_fragment:Mm,alphamap_fragment:bm,alphamap_pars_fragment:_m,alphatest_fragment:Em,alphatest_pars_fragment:Sm,aomap_fragment:Tm,aomap_pars_fragment:wm,batching_pars_vertex:Rm,batching_vertex:Am,begin_vertex:Cm,beginnormal_vertex:Pm,bsdfs:Im,iridescence_fragment:Dm,bumpmap_pars_fragment:Lm,clipping_planes_fragment:Nm,clipping_planes_pars_fragment:Um,clipping_planes_pars_vertex:Om,clipping_planes_vertex:zm,color_fragment:Hm,color_pars_fragment:Bm,color_pars_vertex:Fm,color_vertex:km,common:Gm,cube_uv_reflection_fragment:Vm,defaultnormal_vertex:Wm,displacementmap_pars_vertex:Xm,displacementmap_vertex:Ym,emissivemap_fragment:qm,emissivemap_pars_fragment:Zm,colorspace_fragment:Km,colorspace_pars_fragment:Jm,envmap_fragment:jm,envmap_common_pars_fragment:Qm,envmap_pars_fragment:$m,envmap_pars_vertex:eg,envmap_physical_pars_fragment:fg,envmap_vertex:tg,fog_vertex:ng,fog_pars_vertex:ig,fog_fragment:sg,fog_pars_fragment:rg,gradientmap_pars_fragment:og,lightmap_pars_fragment:ag,lights_lambert_fragment:lg,lights_lambert_pars_fragment:cg,lights_pars_begin:hg,lights_toon_fragment:dg,lights_toon_pars_fragment:ug,lights_phong_fragment:pg,lights_phong_pars_fragment:mg,lights_physical_fragment:gg,lights_physical_pars_fragment:vg,lights_fragment_begin:yg,lights_fragment_maps:xg,lights_fragment_end:Mg,logdepthbuf_fragment:bg,logdepthbuf_pars_fragment:_g,logdepthbuf_pars_vertex:Eg,logdepthbuf_vertex:Sg,map_fragment:Tg,map_pars_fragment:wg,map_particle_fragment:Rg,map_particle_pars_fragment:Ag,metalnessmap_fragment:Cg,metalnessmap_pars_fragment:Pg,morphinstance_vertex:Ig,morphcolor_vertex:Dg,morphnormal_vertex:Lg,morphtarget_pars_vertex:Ng,morphtarget_vertex:Ug,normal_fragment_begin:Og,normal_fragment_maps:zg,normal_pars_fragment:Hg,normal_pars_vertex:Bg,normal_vertex:Fg,normalmap_pars_fragment:kg,clearcoat_normal_fragment_begin:Gg,clearcoat_normal_fragment_maps:Vg,clearcoat_pars_fragment:Wg,iridescence_pars_fragment:Xg,opaque_fragment:Yg,packing:qg,premultiplied_alpha_fragment:Zg,project_vertex:Kg,dithering_fragment:Jg,dithering_pars_fragment:jg,roughnessmap_fragment:Qg,roughnessmap_pars_fragment:$g,shadowmap_pars_fragment:e1,shadowmap_pars_vertex:t1,shadowmap_vertex:n1,shadowmask_pars_fragment:i1,skinbase_vertex:s1,skinning_pars_vertex:r1,skinning_vertex:o1,skinnormal_vertex:a1,specularmap_fragment:l1,specularmap_pars_fragment:c1,tonemapping_fragment:h1,tonemapping_pars_fragment:f1,transmission_fragment:d1,transmission_pars_fragment:u1,uv_pars_fragment:p1,uv_pars_vertex:m1,uv_vertex:g1,worldpos_vertex:v1,background_vert:y1,background_frag:x1,backgroundCube_vert:M1,backgroundCube_frag:b1,cube_vert:_1,cube_frag:E1,depth_vert:S1,depth_frag:T1,distanceRGBA_vert:w1,distanceRGBA_frag:R1,equirect_vert:A1,equirect_frag:C1,linedashed_vert:P1,linedashed_frag:I1,meshbasic_vert:D1,meshbasic_frag:L1,meshlambert_vert:N1,meshlambert_frag:U1,meshmatcap_vert:O1,meshmatcap_frag:z1,meshnormal_vert:H1,meshnormal_frag:B1,meshphong_vert:F1,meshphong_frag:k1,meshphysical_vert:G1,meshphysical_frag:V1,meshtoon_vert:W1,meshtoon_frag:X1,points_vert:Y1,points_frag:q1,shadow_vert:Z1,shadow_frag:K1,sprite_vert:J1,sprite_frag:j1},Ue={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},pi={basic:{uniforms:An([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:An([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Pe(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:An([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:An([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:An([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new Pe(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:An([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:An([Ue.points,Ue.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:An([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:An([Ue.common,Ue.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:An([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:An([Ue.sprite,Ue.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:An([Ue.common,Ue.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:An([Ue.lights,Ue.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};pi.physical={uniforms:An([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};zo={r:0,b:0,g:0},hs=new Ln,Q1=new Je;rr=class extends pa{constructor(e=-1,t=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,o=n-e,r=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Js=4,lf=[.125,.215,.35,.446,.526,.582],us=20,Zl=new rr,cf=new Pe,Kl=null,Jl=0,jl=0,Ql=!1,ds=(1+Math.sqrt(5))/2,Xs=1/ds,hf=[new w(-ds,Xs,0),new w(ds,Xs,0),new w(-Xs,0,ds),new w(Xs,0,ds),new w(0,ds,-Xs),new w(0,ds,Xs),new w(-1,1,-1),new w(1,1,-1),new w(-1,1,1),new w(1,1,1)],or=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Kl=this._renderer.getRenderTarget(),Jl=this._renderer.getActiveCubeFace(),jl=this._renderer.getActiveMipmapLevel(),Ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,n,s,o),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=df(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Kl,Jl,jl),this._renderer.xr.enabled=Ql,e.scissorTest=!1,Ho(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===nr||e.mapping===ir?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Kl=this._renderer.getRenderTarget(),Jl=this._renderer.getActiveCubeFace(),jl=this._renderer.getActiveMipmapLevel(),Ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ln,minFilter:ln,generateMipmaps:!1,type:Xt,format:Cn,colorSpace:Ki,depthBuffer:!1},s=ff(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ff(e,t,n);let{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=r2(o)),this._blurMaterial=o2(o,e,t)}return s}_compileMaterial(e){let t=new V(this._lodPlanes[0],e);this._renderer.compile(t,Zl)}_sceneToCubeUV(e,t,n,s){let a=new an(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(cf),h.toneMapping=Gi,h.autoClear=!1;let u=new Ot({name:"PMREM.Background",side:Sn,depthWrite:!1,depthTest:!1}),p=new V(new De,u),g=!1,m=e.background;m?m.isColor&&(u.color.copy(m),e.background=null,g=!0):(u.color.copy(cf),g=!0);for(let v=0;v<6;v++){let M=v%3;M===0?(a.up.set(0,c[v],0),a.lookAt(l[v],0,0)):M===1?(a.up.set(0,0,c[v]),a.lookAt(0,l[v],0)):(a.up.set(0,c[v],0),a.lookAt(0,0,l[v]));let y=this._cubeSize;Ho(s,M*y,v>2?y:0,y,y),h.setRenderTarget(s),g&&h.render(p,a),h.render(e,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===nr||e.mapping===ir;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=uf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=df());let o=s?this._cubemapMaterial:this._equirectMaterial,r=new V(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=e;let c=this._cubeSize;Ho(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(r,Zl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let o=1;o<s;o++){let r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=hf[(s-o-1)%hf.length];this._blur(e,o-1,o,r,a)}t.autoClear=n}_blur(e,t,n,s,o){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,s,"latitudinal",o),this._halfBlur(r,e,n,n,s,"longitudinal",o)}_halfBlur(e,t,n,s,o,r,a){let c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new V(this._lodPlanes[s],l),d=l.uniforms,u=this._sizeLods[n]-1,p=isFinite(o)?Math.PI/(2*u):2*Math.PI/(2*us-1),g=o/p,m=isFinite(o)?1+Math.floor(h*g):us;m>us&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${us}`);let v=[],M=0;for(let R=0;R<us;++R){let T=R/g,O=Math.exp(-T*T/2);v.push(O),R===0?M+=O:R<m&&(M+=2*O)}for(let R=0;R<v.length;R++)v[R]=v[R]/M;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=v,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=p,d.mipInt.value=y-n;let b=this._sizeLods[s],P=3*b*(s>y-Js?s-y+Js:0),S=4*(this._cubeSize-b);Ho(t,P,S,3*b,2*b),c.setRenderTarget(t),c.render(f,Zl)}};ar=class extends mn{constructor(e,t,n,s,o,r,a,c,l,h=Qs){if(h!==Qs&&h!==Yi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Qs&&(n=ps),n===void 0&&h===Yi&&(n=Xi),super(null,s,o,r,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:jt,this.minFilter=c!==void 0?c:jt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},fd=new mn,pf=new ar(1,1),dd=new ha,ud=new Zc,pd=new ma,mf=[],gf=[],vf=new Float32Array(16),yf=new Float32Array(9),xf=new Float32Array(4);jc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=L2(t.type)}},Qc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$2(t.type)}},$c=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let o=0,r=s.length;o!==r;++o){let a=s[o];a.setValue(e,t[a.id],n)}}},$l=/(\w+)(\])?(\[|\.)?/g;er=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let o=e.getActiveUniform(t,s),r=e.getUniformLocation(t,o.name);ev(o,r,this)}}setValue(e,t,n,s){let o=this.map[t];o!==void 0&&o.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let o=0,r=t.length;o!==r;++o){let a=t[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,o=e.length;s!==o;++s){let r=e[s];r.id in t&&n.push(r)}return n}};tv=37297,nv=0;Bo=new w;fv=/^[ \t]*#include +<([\w\d./]+)>/gm;dv=new Map;pv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;_v=0,th=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new nh(e),t.set(e,n)),n}},nh=class{constructor(e){this.id=_v++,this.code=e,this.usedTimes=0}};Cv=0;ih=class extends li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sh=class extends li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Lv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nv=`uniform sampler2D shadow_pass;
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
}`;Ov={[cc]:hc,[fc]:pc,[dc]:mc,[tr]:uc,[hc]:cc,[pc]:fc,[mc]:dc,[uc]:tr};rh=class extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},nt=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},kv={type:"move"},Lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,o=null,r=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),v=this._getHandJoint(l,g);m!==null&&(v.matrix.fromArray(m.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=m.radius),v.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,p=.005;l.inputState.pinching&&d>u+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=u-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(kv)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new nt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Gv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vv=`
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

}`,oh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new mn,o=e.properties.get(s);o.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ot({vertexShader:Gv,fragmentShader:Vv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new V(new ut(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ah=class extends Ci{constructor(e,t){super();let n=this,s=null,o=1,r=null,a="local-floor",c=1,l=null,h=null,f=null,d=null,u=null,p=null,g=new oh,m=t.getContextAttributes(),v=null,M=null,y=[],b=[],P=new re,S=null,R=new an;R.layers.enable(1),R.viewport=new yt;let T=new an;T.layers.enable(2),T.viewport=new yt;let O=[R,T],x=new rh;x.layers.enable(1),x.layers.enable(2);let E=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let j=y[X];return j===void 0&&(j=new Lr,y[X]=j),j.getTargetRaySpace()},this.getControllerGrip=function(X){let j=y[X];return j===void 0&&(j=new Lr,y[X]=j),j.getGripSpace()},this.getHand=function(X){let j=y[X];return j===void 0&&(j=new Lr,y[X]=j),j.getHandSpace()};function U(X){let j=b.indexOf(X.inputSource);if(j===-1)return;let ce=y[j];ce!==void 0&&(ce.update(X.inputSource,X.frame,l||r),ce.dispatchEvent({type:X.type,data:X.inputSource}))}function B(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",C);for(let X=0;X<y.length;X++){let j=b[X];j!==null&&(b[X]=null,y[X].disconnect(j))}E=null,z=null,g.reset(),e.setRenderTarget(v),u=null,d=null,f=null,s=null,M=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",B),s.addEventListener("inputsourceschange",C),m.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(P),s.renderState.layers===void 0){let j={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};u=new XRWebGLLayer(s,t,j),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new Ut(u.framebufferWidth,u.framebufferHeight,{format:Cn,type:ai,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let j=null,ce=null,K=null;m.depth&&(K=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,j=m.stencil?Yi:Qs,ce=m.stencil?Xi:ps);let _e={colorFormat:t.RGBA8,depthFormat:K,scaleFactor:o};f=new XRWebGLBinding(s,t),d=f.createProjectionLayer(_e),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Ut(d.textureWidth,d.textureHeight,{format:Cn,type:ai,depthTexture:new ar(d.textureWidth,d.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),ae.setContext(s),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function C(X){for(let j=0;j<X.removed.length;j++){let ce=X.removed[j],K=b.indexOf(ce);K>=0&&(b[K]=null,y[K].disconnect(ce))}for(let j=0;j<X.added.length;j++){let ce=X.added[j],K=b.indexOf(ce);if(K===-1){for(let se=0;se<y.length;se++)if(se>=b.length){b.push(ce),K=se;break}else if(b[se]===null){b[se]=ce,K=se;break}if(K===-1)break}let _e=y[K];_e&&_e.connect(ce)}}let L=new w,N=new w;function H(X,j,ce){L.setFromMatrixPosition(j.matrixWorld),N.setFromMatrixPosition(ce.matrixWorld);let K=L.distanceTo(N),_e=j.projectionMatrix.elements,se=ce.projectionMatrix.elements,Q=_e[14]/(_e[10]-1),te=_e[14]/(_e[10]+1),W=(_e[9]+1)/_e[5],_=(_e[9]-1)/_e[5],$=(_e[8]-1)/_e[0],he=(se[8]+1)/se[0],ie=Q*$,Me=Q*he,Ie=K/(-$+he),Ee=Ie*-$;if(j.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ee),X.translateZ(Ie),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),_e[10]===-1)X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let D=Q+Ie,A=te+Ie,J=ie-Ee,ue=Me+(K-Ee),me=W*te/A*D,pe=_*te/A*D;X.projectionMatrix.makePerspective(J,ue,me,pe,D,A),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function Y(X,j){j===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(j.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let j=X.near,ce=X.far;g.texture!==null&&(g.depthNear>0&&(j=g.depthNear),g.depthFar>0&&(ce=g.depthFar)),x.near=T.near=R.near=j,x.far=T.far=R.far=ce,(E!==x.near||z!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),E=x.near,z=x.far);let K=X.parent,_e=x.cameras;Y(x,K);for(let se=0;se<_e.length;se++)Y(_e[se],K);_e.length===2?H(x,R,T):x.projectionMatrix.copy(R.projectionMatrix),k(X,x,K)};function k(X,j,ce){ce===null?X.matrix.copy(j.matrixWorld):(X.matrix.copy(ce.matrixWorld),X.matrix.invert(),X.matrix.multiply(j.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Hr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(X){c=X,d!==null&&(d.fixedFoveation=X),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(x)};let de=null;function F(X,j){if(h=j.getViewerPose(l||r),p=j,h!==null){let ce=h.views;u!==null&&(e.setRenderTargetFramebuffer(M,u.framebuffer),e.setRenderTarget(M));let K=!1;ce.length!==x.cameras.length&&(x.cameras.length=0,K=!0);for(let se=0;se<ce.length;se++){let Q=ce[se],te=null;if(u!==null)te=u.getViewport(Q);else{let _=f.getViewSubImage(d,Q);te=_.viewport,se===0&&(e.setRenderTargetTextures(M,_.colorTexture,d.ignoreDepthValues?void 0:_.depthStencilTexture),e.setRenderTarget(M))}let W=O[se];W===void 0&&(W=new an,W.layers.enable(se),W.viewport=new yt,O[se]=W),W.matrix.fromArray(Q.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(Q.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(te.x,te.y,te.width,te.height),se===0&&(x.matrix.copy(W.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),K===!0&&x.cameras.push(W)}let _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")){let se=f.getDepthInformation(ce[0]);se&&se.isValid&&se.texture&&g.init(e,se,s.renderState)}}for(let ce=0;ce<y.length;ce++){let K=b[ce],_e=y[ce];K!==null&&_e!==void 0&&_e.update(K,j,l||r)}de&&de(X,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),p=null}let ae=new hd;ae.setAnimationLoop(F),this.setAnimationLoop=function(X){de=X},this.dispose=function(){}}},fs=new Ln,Wv=new Je;ga=class{constructor(e={}){let{canvas:t=Jp(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=r;let u=new Uint32Array(4),p=new Int32Array(4),g=null,m=null,v=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=En,this.toneMapping=Gi,this.toneMappingExposure=1;let y=this,b=!1,P=0,S=0,R=null,T=-1,O=null,x=new yt,E=new yt,z=null,U=new Pe(0),B=0,C=t.width,L=t.height,N=1,H=null,Y=null,k=new yt(0,0,C,L),de=new yt(0,0,C,L),F=!1,ae=new Br,X=!1,j=!1,ce=new Je,K=new Je,_e=new w,se=new yt,Q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},te=!1;function W(){return R===null?N:1}let _=n;function $(I,q){return t.getContext(I,q)}try{let I={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ch}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",Fe,!1),_===null){let q="webgl2";if(_=$(q,I),_===null)throw $(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let he,ie,Me,Ie,Ee,D,A,J,ue,me,pe,Se,Te,be,Ze,xe,Ne,Ke,ze,we,it,$e,mt,G;function Oe(){he=new l2(_),he.init(),$e=new Fv(_,he),ie=new n2(_,he,e,$e),Me=new zv(_),ie.reverseDepthBuffer&&Me.buffers.depth.setReversed(!0),Ie=new f2(_),Ee=new Sv,D=new Bv(_,he,Me,Ee,ie,$e,Ie),A=new s2(y),J=new a2(y),ue=new ym(_),mt=new e2(_,ue),me=new c2(_,ue,Ie,mt),pe=new u2(_,me,ue,Ie),ze=new d2(_,ie,D),xe=new i2(Ee),Se=new Ev(y,A,J,he,ie,mt,xe),Te=new Xv(y,Ee),be=new wv,Ze=new Dv(he),Ke=new $1(y,A,J,Me,pe,d,c),Ne=new Uv(y,pe,ie),G=new Yv(_,Ie,ie,Me),we=new t2(_,he,Ie),it=new h2(_,he,Ie),Ie.programs=Se.programs,y.capabilities=ie,y.extensions=he,y.properties=Ee,y.renderLists=be,y.shadowMap=Ne,y.state=Me,y.info=Ie}Oe();let oe=new ah(y,_);this.xr=oe,this.getContext=function(){return _},this.getContextAttributes=function(){return _.getContextAttributes()},this.forceContextLoss=function(){let I=he.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=he.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(I){I!==void 0&&(N=I,this.setSize(C,L,!1))},this.getSize=function(I){return I.set(C,L)},this.setSize=function(I,q,ee=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}C=I,L=q,t.width=Math.floor(I*N),t.height=Math.floor(q*N),ee===!0&&(t.style.width=I+"px",t.style.height=q+"px"),this.setViewport(0,0,I,q)},this.getDrawingBufferSize=function(I){return I.set(C*N,L*N).floor()},this.setDrawingBufferSize=function(I,q,ee){C=I,L=q,N=ee,t.width=Math.floor(I*ee),t.height=Math.floor(q*ee),this.setViewport(0,0,I,q)},this.getCurrentViewport=function(I){return I.copy(x)},this.getViewport=function(I){return I.copy(k)},this.setViewport=function(I,q,ee,ne){I.isVector4?k.set(I.x,I.y,I.z,I.w):k.set(I,q,ee,ne),Me.viewport(x.copy(k).multiplyScalar(N).round())},this.getScissor=function(I){return I.copy(de)},this.setScissor=function(I,q,ee,ne){I.isVector4?de.set(I.x,I.y,I.z,I.w):de.set(I,q,ee,ne),Me.scissor(E.copy(de).multiplyScalar(N).round())},this.getScissorTest=function(){return F},this.setScissorTest=function(I){Me.setScissorTest(F=I)},this.setOpaqueSort=function(I){H=I},this.setTransparentSort=function(I){Y=I},this.getClearColor=function(I){return I.copy(Ke.getClearColor())},this.setClearColor=function(){Ke.setClearColor.apply(Ke,arguments)},this.getClearAlpha=function(){return Ke.getClearAlpha()},this.setClearAlpha=function(){Ke.setClearAlpha.apply(Ke,arguments)},this.clear=function(I=!0,q=!0,ee=!0){let ne=0;if(I){let Z=!1;if(R!==null){let Ae=R.texture.format;Z=Ae===Gh||Ae===kh||Ae===Fh}if(Z){let Ae=R.texture.type,Be=Ae===ai||Ae===ps||Ae===zr||Ae===Xi||Ae===Hh||Ae===Bh,We=Ke.getClearColor(),Xe=Ke.getClearAlpha(),je=We.r,Qe=We.g,Ye=We.b;Be?(u[0]=je,u[1]=Qe,u[2]=Ye,u[3]=Xe,_.clearBufferuiv(_.COLOR,0,u)):(p[0]=je,p[1]=Qe,p[2]=Ye,p[3]=Xe,_.clearBufferiv(_.COLOR,0,p))}else ne|=_.COLOR_BUFFER_BIT}q&&(ne|=_.DEPTH_BUFFER_BIT,_.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),ee&&(ne|=_.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),_.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),be.dispose(),Ze.dispose(),Ee.dispose(),A.dispose(),J.dispose(),pe.dispose(),mt.dispose(),G.dispose(),Se.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",R0),oe.removeEventListener("sessionend",A0),rs.stop()};function ge(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function He(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let I=Ie.autoReset,q=Ne.enabled,ee=Ne.autoUpdate,ne=Ne.needsUpdate,Z=Ne.type;Oe(),Ie.autoReset=I,Ne.enabled=q,Ne.autoUpdate=ee,Ne.needsUpdate=ne,Ne.type=Z}function Fe(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function ft(I){let q=I.target;q.removeEventListener("dispose",ft),Zt(q)}function Zt(I){Pn(I),Ee.remove(I)}function Pn(I){let q=Ee.get(I).programs;q!==void 0&&(q.forEach(function(ee){Se.releaseProgram(ee)}),I.isShaderMaterial&&Se.releaseShaderCache(I))}this.renderBufferDirect=function(I,q,ee,ne,Z,Ae){q===null&&(q=Q);let Be=Z.isMesh&&Z.matrixWorld.determinant()<0,We=$u(I,q,ee,ne,Z);Me.setMaterial(ne,Be);let Xe=ee.index,je=1;if(ne.wireframe===!0){if(Xe=me.getWireframeAttribute(ee),Xe===void 0)return;je=2}let Qe=ee.drawRange,Ye=ee.attributes.position,St=Qe.start*je,Nt=(Qe.start+Qe.count)*je;Ae!==null&&(St=Math.max(St,Ae.start*je),Nt=Math.min(Nt,(Ae.start+Ae.count)*je)),Xe!==null?(St=Math.max(St,0),Nt=Math.min(Nt,Xe.count)):Ye!=null&&(St=Math.max(St,0),Nt=Math.min(Nt,Ye.count));let Gt=Nt-St;if(Gt<0||Gt===1/0)return;mt.setup(Z,ne,We,ee,Xe);let Bn,Mt=we;if(Xe!==null&&(Bn=ue.get(Xe),Mt=it,Mt.setIndex(Bn)),Z.isMesh)ne.wireframe===!0?(Me.setLineWidth(ne.wireframeLinewidth*W()),Mt.setMode(_.LINES)):Mt.setMode(_.TRIANGLES);else if(Z.isLine){let qe=ne.linewidth;qe===void 0&&(qe=1),Me.setLineWidth(qe*W()),Z.isLineSegments?Mt.setMode(_.LINES):Z.isLineLoop?Mt.setMode(_.LINE_LOOP):Mt.setMode(_.LINE_STRIP)}else Z.isPoints?Mt.setMode(_.POINTS):Z.isSprite&&Mt.setMode(_.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)Mt.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(he.get("WEBGL_multi_draw"))Mt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let qe=Z._multiDrawStarts,pn=Z._multiDrawCounts,bt=Z._multiDrawCount,ti=Xe?ue.get(Xe).bytesPerElement:1,Is=Ee.get(ne).currentProgram.getUniforms();for(let Fn=0;Fn<bt;Fn++)Is.setValue(_,"_gl_DrawID",Fn),Mt.render(qe[Fn]/ti,pn[Fn])}else if(Z.isInstancedMesh)Mt.renderInstances(St,Gt,Z.count);else if(ee.isInstancedBufferGeometry){let qe=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,pn=Math.min(ee.instanceCount,qe);Mt.renderInstances(St,Gt,pn)}else Mt.render(St,Gt)};function vt(I,q,ee){I.transparent===!0&&I.side===_t&&I.forceSinglePass===!1?(I.side=Sn,I.needsUpdate=!0,yo(I,q,ee),I.side=Wi,I.needsUpdate=!0,yo(I,q,ee),I.side=_t):yo(I,q,ee)}this.compile=function(I,q,ee=null){ee===null&&(ee=I),m=Ze.get(ee),m.init(q),M.push(m),ee.traverseVisible(function(Z){Z.isLight&&Z.layers.test(q.layers)&&(m.pushLight(Z),Z.castShadow&&m.pushShadow(Z))}),I!==ee&&I.traverseVisible(function(Z){Z.isLight&&Z.layers.test(q.layers)&&(m.pushLight(Z),Z.castShadow&&m.pushShadow(Z))}),m.setupLights();let ne=new Set;return I.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Ae=Z.material;if(Ae)if(Array.isArray(Ae))for(let Be=0;Be<Ae.length;Be++){let We=Ae[Be];vt(We,ee,Z),ne.add(We)}else vt(Ae,ee,Z),ne.add(Ae)}),M.pop(),m=null,ne},this.compileAsync=function(I,q,ee=null){let ne=this.compile(I,q,ee);return new Promise(Z=>{function Ae(){if(ne.forEach(function(Be){Ee.get(Be).currentProgram.isReady()&&ne.delete(Be)}),ne.size===0){Z(I);return}setTimeout(Ae,10)}he.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let In=null;function Mi(I){In&&In(I)}function R0(){rs.stop()}function A0(){rs.start()}let rs=new hd;rs.setAnimationLoop(Mi),typeof self<"u"&&rs.setContext(self),this.setAnimationLoop=function(I){In=I,oe.setAnimationLoop(I),I===null?rs.stop():rs.start()},oe.addEventListener("sessionstart",R0),oe.addEventListener("sessionend",A0),this.render=function(I,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(q),q=oe.getCamera()),I.isScene===!0&&I.onBeforeRender(y,I,q,R),m=Ze.get(I,M.length),m.init(q),M.push(m),K.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),ae.setFromProjectionMatrix(K),j=this.localClippingEnabled,X=xe.init(this.clippingPlanes,j),g=be.get(I,v.length),g.init(),v.push(g),oe.enabled===!0&&oe.isPresenting===!0){let Ae=y.xr.getDepthSensingMesh();Ae!==null&&bl(Ae,q,-1/0,y.sortObjects)}bl(I,q,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(H,Y),te=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,te&&Ke.addToRenderList(g,I),this.info.render.frame++,X===!0&&xe.beginShadows();let ee=m.state.shadowsArray;Ne.render(ee,I,q),X===!0&&xe.endShadows(),this.info.autoReset===!0&&this.info.reset();let ne=g.opaque,Z=g.transmissive;if(m.setupLights(),q.isArrayCamera){let Ae=q.cameras;if(Z.length>0)for(let Be=0,We=Ae.length;Be<We;Be++){let Xe=Ae[Be];P0(ne,Z,I,Xe)}te&&Ke.render(I);for(let Be=0,We=Ae.length;Be<We;Be++){let Xe=Ae[Be];C0(g,I,Xe,Xe.viewport)}}else Z.length>0&&P0(ne,Z,I,q),te&&Ke.render(I),C0(g,I,q);R!==null&&(D.updateMultisampleRenderTarget(R),D.updateRenderTargetMipmap(R)),I.isScene===!0&&I.onAfterRender(y,I,q),mt.resetDefaultState(),T=-1,O=null,M.pop(),M.length>0?(m=M[M.length-1],X===!0&&xe.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function bl(I,q,ee,ne){if(I.visible===!1)return;if(I.layers.test(q.layers)){if(I.isGroup)ee=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(q);else if(I.isLight)m.pushLight(I),I.castShadow&&m.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||ae.intersectsSprite(I)){ne&&se.setFromMatrixPosition(I.matrixWorld).applyMatrix4(K);let Be=pe.update(I),We=I.material;We.visible&&g.push(I,Be,We,ee,se.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||ae.intersectsObject(I))){let Be=pe.update(I),We=I.material;if(ne&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),se.copy(I.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),se.copy(Be.boundingSphere.center)),se.applyMatrix4(I.matrixWorld).applyMatrix4(K)),Array.isArray(We)){let Xe=Be.groups;for(let je=0,Qe=Xe.length;je<Qe;je++){let Ye=Xe[je],St=We[Ye.materialIndex];St&&St.visible&&g.push(I,Be,St,ee,se.z,Ye)}}else We.visible&&g.push(I,Be,We,ee,se.z,null)}}let Ae=I.children;for(let Be=0,We=Ae.length;Be<We;Be++)bl(Ae[Be],q,ee,ne)}function C0(I,q,ee,ne){let Z=I.opaque,Ae=I.transmissive,Be=I.transparent;m.setupLightsView(ee),X===!0&&xe.setGlobalState(y.clippingPlanes,ee),ne&&Me.viewport(x.copy(ne)),Z.length>0&&vo(Z,q,ee),Ae.length>0&&vo(Ae,q,ee),Be.length>0&&vo(Be,q,ee),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function P0(I,q,ee,ne){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ne.id]===void 0&&(m.state.transmissionRenderTarget[ne.id]=new Ut(1,1,{generateMipmaps:!0,type:he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float")?Xt:ai,minFilter:Ri,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace}));let Ae=m.state.transmissionRenderTarget[ne.id],Be=ne.viewport||x;Ae.setSize(Be.z,Be.w);let We=y.getRenderTarget();y.setRenderTarget(Ae),y.getClearColor(U),B=y.getClearAlpha(),B<1&&y.setClearColor(16777215,.5),y.clear(),te&&Ke.render(ee);let Xe=y.toneMapping;y.toneMapping=Gi;let je=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),m.setupLightsView(ne),X===!0&&xe.setGlobalState(y.clippingPlanes,ne),vo(I,ee,ne),D.updateMultisampleRenderTarget(Ae),D.updateRenderTargetMipmap(Ae),he.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let Ye=0,St=q.length;Ye<St;Ye++){let Nt=q[Ye],Gt=Nt.object,Bn=Nt.geometry,Mt=Nt.material,qe=Nt.group;if(Mt.side===_t&&Gt.layers.test(ne.layers)){let pn=Mt.side;Mt.side=Sn,Mt.needsUpdate=!0,I0(Gt,ee,ne,Bn,Mt,qe),Mt.side=pn,Mt.needsUpdate=!0,Qe=!0}}Qe===!0&&(D.updateMultisampleRenderTarget(Ae),D.updateRenderTargetMipmap(Ae))}y.setRenderTarget(We),y.setClearColor(U,B),je!==void 0&&(ne.viewport=je),y.toneMapping=Xe}function vo(I,q,ee){let ne=q.isScene===!0?q.overrideMaterial:null;for(let Z=0,Ae=I.length;Z<Ae;Z++){let Be=I[Z],We=Be.object,Xe=Be.geometry,je=ne===null?Be.material:ne,Qe=Be.group;We.layers.test(ee.layers)&&I0(We,q,ee,Xe,je,Qe)}}function I0(I,q,ee,ne,Z,Ae){I.onBeforeRender(y,q,ee,ne,Z,Ae),I.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),Z.onBeforeRender(y,q,ee,ne,I,Ae),Z.transparent===!0&&Z.side===_t&&Z.forceSinglePass===!1?(Z.side=Sn,Z.needsUpdate=!0,y.renderBufferDirect(ee,q,ne,Z,I,Ae),Z.side=Wi,Z.needsUpdate=!0,y.renderBufferDirect(ee,q,ne,Z,I,Ae),Z.side=_t):y.renderBufferDirect(ee,q,ne,Z,I,Ae),I.onAfterRender(y,q,ee,ne,Z,Ae)}function yo(I,q,ee){q.isScene!==!0&&(q=Q);let ne=Ee.get(I),Z=m.state.lights,Ae=m.state.shadowsArray,Be=Z.state.version,We=Se.getParameters(I,Z.state,Ae,q,ee),Xe=Se.getProgramCacheKey(We),je=ne.programs;ne.environment=I.isMeshStandardMaterial?q.environment:null,ne.fog=q.fog,ne.envMap=(I.isMeshStandardMaterial?J:A).get(I.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&I.envMap===null?q.environmentRotation:I.envMapRotation,je===void 0&&(I.addEventListener("dispose",ft),je=new Map,ne.programs=je);let Qe=je.get(Xe);if(Qe!==void 0){if(ne.currentProgram===Qe&&ne.lightsStateVersion===Be)return L0(I,We),Qe}else We.uniforms=Se.getUniforms(I),I.onBeforeCompile(We,y),Qe=Se.acquireProgram(We,Xe),je.set(Xe,Qe),ne.uniforms=We.uniforms;let Ye=ne.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ye.clippingPlanes=xe.uniform),L0(I,We),ne.needsLights=tp(I),ne.lightsStateVersion=Be,ne.needsLights&&(Ye.ambientLightColor.value=Z.state.ambient,Ye.lightProbe.value=Z.state.probe,Ye.directionalLights.value=Z.state.directional,Ye.directionalLightShadows.value=Z.state.directionalShadow,Ye.spotLights.value=Z.state.spot,Ye.spotLightShadows.value=Z.state.spotShadow,Ye.rectAreaLights.value=Z.state.rectArea,Ye.ltc_1.value=Z.state.rectAreaLTC1,Ye.ltc_2.value=Z.state.rectAreaLTC2,Ye.pointLights.value=Z.state.point,Ye.pointLightShadows.value=Z.state.pointShadow,Ye.hemisphereLights.value=Z.state.hemi,Ye.directionalShadowMap.value=Z.state.directionalShadowMap,Ye.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ye.spotShadowMap.value=Z.state.spotShadowMap,Ye.spotLightMatrix.value=Z.state.spotLightMatrix,Ye.spotLightMap.value=Z.state.spotLightMap,Ye.pointShadowMap.value=Z.state.pointShadowMap,Ye.pointShadowMatrix.value=Z.state.pointShadowMatrix),ne.currentProgram=Qe,ne.uniformsList=null,Qe}function D0(I){if(I.uniformsList===null){let q=I.currentProgram.getUniforms();I.uniformsList=er.seqWithValue(q.seq,I.uniforms)}return I.uniformsList}function L0(I,q){let ee=Ee.get(I);ee.outputColorSpace=q.outputColorSpace,ee.batching=q.batching,ee.batchingColor=q.batchingColor,ee.instancing=q.instancing,ee.instancingColor=q.instancingColor,ee.instancingMorph=q.instancingMorph,ee.skinning=q.skinning,ee.morphTargets=q.morphTargets,ee.morphNormals=q.morphNormals,ee.morphColors=q.morphColors,ee.morphTargetsCount=q.morphTargetsCount,ee.numClippingPlanes=q.numClippingPlanes,ee.numIntersection=q.numClipIntersection,ee.vertexAlphas=q.vertexAlphas,ee.vertexTangents=q.vertexTangents,ee.toneMapping=q.toneMapping}function $u(I,q,ee,ne,Z){q.isScene!==!0&&(q=Q),D.resetTextureUnits();let Ae=q.fog,Be=ne.isMeshStandardMaterial?q.environment:null,We=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Ki,Xe=(ne.isMeshStandardMaterial?J:A).get(ne.envMap||Be),je=ne.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,Qe=!!ee.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Ye=!!ee.morphAttributes.position,St=!!ee.morphAttributes.normal,Nt=!!ee.morphAttributes.color,Gt=Gi;ne.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Gt=y.toneMapping);let Bn=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,Mt=Bn!==void 0?Bn.length:0,qe=Ee.get(ne),pn=m.state.lights;if(X===!0&&(j===!0||I!==O)){let Yn=I===O&&ne.id===T;xe.setState(ne,I,Yn)}let bt=!1;ne.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==pn.state.version||qe.outputColorSpace!==We||Z.isBatchedMesh&&qe.batching===!1||!Z.isBatchedMesh&&qe.batching===!0||Z.isBatchedMesh&&qe.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&qe.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&qe.instancing===!1||!Z.isInstancedMesh&&qe.instancing===!0||Z.isSkinnedMesh&&qe.skinning===!1||!Z.isSkinnedMesh&&qe.skinning===!0||Z.isInstancedMesh&&qe.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&qe.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&qe.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&qe.instancingMorph===!1&&Z.morphTexture!==null||qe.envMap!==Xe||ne.fog===!0&&qe.fog!==Ae||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==xe.numPlanes||qe.numIntersection!==xe.numIntersection)||qe.vertexAlphas!==je||qe.vertexTangents!==Qe||qe.morphTargets!==Ye||qe.morphNormals!==St||qe.morphColors!==Nt||qe.toneMapping!==Gt||qe.morphTargetsCount!==Mt)&&(bt=!0):(bt=!0,qe.__version=ne.version);let ti=qe.currentProgram;bt===!0&&(ti=yo(ne,q,Z));let Is=!1,Fn=!1,_l=!1,Wt=ti.getUniforms(),Ni=qe.uniforms;if(Me.useProgram(ti.program)&&(Is=!0,Fn=!0,_l=!0),ne.id!==T&&(T=ne.id,Fn=!0),Is||O!==I){ie.reverseDepthBuffer?(ce.copy(I.projectionMatrix),Qp(ce),$p(ce),Wt.setValue(_,"projectionMatrix",ce)):Wt.setValue(_,"projectionMatrix",I.projectionMatrix),Wt.setValue(_,"viewMatrix",I.matrixWorldInverse);let Yn=Wt.map.cameraPosition;Yn!==void 0&&Yn.setValue(_,_e.setFromMatrixPosition(I.matrixWorld)),ie.logarithmicDepthBuffer&&Wt.setValue(_,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Wt.setValue(_,"isOrthographic",I.isOrthographicCamera===!0),O!==I&&(O=I,Fn=!0,_l=!0)}if(Z.isSkinnedMesh){Wt.setOptional(_,Z,"bindMatrix"),Wt.setOptional(_,Z,"bindMatrixInverse");let Yn=Z.skeleton;Yn&&(Yn.boneTexture===null&&Yn.computeBoneTexture(),Wt.setValue(_,"boneTexture",Yn.boneTexture,D))}Z.isBatchedMesh&&(Wt.setOptional(_,Z,"batchingTexture"),Wt.setValue(_,"batchingTexture",Z._matricesTexture,D),Wt.setOptional(_,Z,"batchingIdTexture"),Wt.setValue(_,"batchingIdTexture",Z._indirectTexture,D),Wt.setOptional(_,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Wt.setValue(_,"batchingColorTexture",Z._colorsTexture,D));let El=ee.morphAttributes;if((El.position!==void 0||El.normal!==void 0||El.color!==void 0)&&ze.update(Z,ee,ti),(Fn||qe.receiveShadow!==Z.receiveShadow)&&(qe.receiveShadow=Z.receiveShadow,Wt.setValue(_,"receiveShadow",Z.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(Ni.envMap.value=Xe,Ni.flipEnvMap.value=Xe.isCubeTexture&&Xe.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&q.environment!==null&&(Ni.envMapIntensity.value=q.environmentIntensity),Fn&&(Wt.setValue(_,"toneMappingExposure",y.toneMappingExposure),qe.needsLights&&ep(Ni,_l),Ae&&ne.fog===!0&&Te.refreshFogUniforms(Ni,Ae),Te.refreshMaterialUniforms(Ni,ne,N,L,m.state.transmissionRenderTarget[I.id]),er.upload(_,D0(qe),Ni,D)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(er.upload(_,D0(qe),Ni,D),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Wt.setValue(_,"center",Z.center),Wt.setValue(_,"modelViewMatrix",Z.modelViewMatrix),Wt.setValue(_,"normalMatrix",Z.normalMatrix),Wt.setValue(_,"modelMatrix",Z.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){let Yn=ne.uniformsGroups;for(let Sl=0,np=Yn.length;Sl<np;Sl++){let N0=Yn[Sl];G.update(N0,ti),G.bind(N0,ti)}}return ti}function ep(I,q){I.ambientLightColor.needsUpdate=q,I.lightProbe.needsUpdate=q,I.directionalLights.needsUpdate=q,I.directionalLightShadows.needsUpdate=q,I.pointLights.needsUpdate=q,I.pointLightShadows.needsUpdate=q,I.spotLights.needsUpdate=q,I.spotLightShadows.needsUpdate=q,I.rectAreaLights.needsUpdate=q,I.hemisphereLights.needsUpdate=q}function tp(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(I,q,ee){Ee.get(I.texture).__webglTexture=q,Ee.get(I.depthTexture).__webglTexture=ee;let ne=Ee.get(I);ne.__hasExternalTextures=!0,ne.__autoAllocateDepthBuffer=ee===void 0,ne.__autoAllocateDepthBuffer||he.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ne.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,q){let ee=Ee.get(I);ee.__webglFramebuffer=q,ee.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(I,q=0,ee=0){R=I,P=q,S=ee;let ne=!0,Z=null,Ae=!1,Be=!1;if(I){let Xe=Ee.get(I);if(Xe.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(_.FRAMEBUFFER,null),ne=!1;else if(Xe.__webglFramebuffer===void 0)D.setupRenderTarget(I);else if(Xe.__hasExternalTextures)D.rebindTextures(I,Ee.get(I.texture).__webglTexture,Ee.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Ye=I.depthTexture;if(Xe.__boundDepthTexture!==Ye){if(Ye!==null&&Ee.has(Ye)&&(I.width!==Ye.image.width||I.height!==Ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(I)}}let je=I.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(Be=!0);let Qe=Ee.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Qe[q])?Z=Qe[q][ee]:Z=Qe[q],Ae=!0):I.samples>0&&D.useMultisampledRTT(I)===!1?Z=Ee.get(I).__webglMultisampledFramebuffer:Array.isArray(Qe)?Z=Qe[ee]:Z=Qe,x.copy(I.viewport),E.copy(I.scissor),z=I.scissorTest}else x.copy(k).multiplyScalar(N).floor(),E.copy(de).multiplyScalar(N).floor(),z=F;if(Me.bindFramebuffer(_.FRAMEBUFFER,Z)&&ne&&Me.drawBuffers(I,Z),Me.viewport(x),Me.scissor(E),Me.setScissorTest(z),Ae){let Xe=Ee.get(I.texture);_.framebufferTexture2D(_.FRAMEBUFFER,_.COLOR_ATTACHMENT0,_.TEXTURE_CUBE_MAP_POSITIVE_X+q,Xe.__webglTexture,ee)}else if(Be){let Xe=Ee.get(I.texture),je=q||0;_.framebufferTextureLayer(_.FRAMEBUFFER,_.COLOR_ATTACHMENT0,Xe.__webglTexture,ee||0,je)}T=-1},this.readRenderTargetPixels=function(I,q,ee,ne,Z,Ae,Be){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=Ee.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Be!==void 0&&(We=We[Be]),We){Me.bindFramebuffer(_.FRAMEBUFFER,We);try{let Xe=I.texture,je=Xe.format,Qe=Xe.type;if(!ie.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ie.textureTypeReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=I.width-ne&&ee>=0&&ee<=I.height-Z&&_.readPixels(q,ee,ne,Z,$e.convert(je),$e.convert(Qe),Ae)}finally{let Xe=R!==null?Ee.get(R).__webglFramebuffer:null;Me.bindFramebuffer(_.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(I,q,ee,ne,Z,Ae,Be){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=Ee.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Be!==void 0&&(We=We[Be]),We){let Xe=I.texture,je=Xe.format,Qe=Xe.type;if(!ie.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ie.textureTypeReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=I.width-ne&&ee>=0&&ee<=I.height-Z){Me.bindFramebuffer(_.FRAMEBUFFER,We);let Ye=_.createBuffer();_.bindBuffer(_.PIXEL_PACK_BUFFER,Ye),_.bufferData(_.PIXEL_PACK_BUFFER,Ae.byteLength,_.STREAM_READ),_.readPixels(q,ee,ne,Z,$e.convert(je),$e.convert(Qe),0);let St=R!==null?Ee.get(R).__webglFramebuffer:null;Me.bindFramebuffer(_.FRAMEBUFFER,St);let Nt=_.fenceSync(_.SYNC_GPU_COMMANDS_COMPLETE,0);return _.flush(),await jp(_,Nt,4),_.bindBuffer(_.PIXEL_PACK_BUFFER,Ye),_.getBufferSubData(_.PIXEL_PACK_BUFFER,0,Ae),_.deleteBuffer(Ye),_.deleteSync(Nt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,q=null,ee=0){I.isTexture!==!0&&(na("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,I=arguments[1]);let ne=Math.pow(2,-ee),Z=Math.floor(I.image.width*ne),Ae=Math.floor(I.image.height*ne),Be=q!==null?q.x:0,We=q!==null?q.y:0;D.setTexture2D(I,0),_.copyTexSubImage2D(_.TEXTURE_2D,ee,0,0,Be,We,Z,Ae),Me.unbindTexture()},this.copyTextureToTexture=function(I,q,ee=null,ne=null,Z=0){I.isTexture!==!0&&(na("WebGLRenderer: copyTextureToTexture function signature has changed."),ne=arguments[0]||null,I=arguments[1],q=arguments[2],Z=arguments[3]||0,ee=null);let Ae,Be,We,Xe,je,Qe;ee!==null?(Ae=ee.max.x-ee.min.x,Be=ee.max.y-ee.min.y,We=ee.min.x,Xe=ee.min.y):(Ae=I.image.width,Be=I.image.height,We=0,Xe=0),ne!==null?(je=ne.x,Qe=ne.y):(je=0,Qe=0);let Ye=$e.convert(q.format),St=$e.convert(q.type);D.setTexture2D(q,0),_.pixelStorei(_.UNPACK_FLIP_Y_WEBGL,q.flipY),_.pixelStorei(_.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),_.pixelStorei(_.UNPACK_ALIGNMENT,q.unpackAlignment);let Nt=_.getParameter(_.UNPACK_ROW_LENGTH),Gt=_.getParameter(_.UNPACK_IMAGE_HEIGHT),Bn=_.getParameter(_.UNPACK_SKIP_PIXELS),Mt=_.getParameter(_.UNPACK_SKIP_ROWS),qe=_.getParameter(_.UNPACK_SKIP_IMAGES),pn=I.isCompressedTexture?I.mipmaps[Z]:I.image;_.pixelStorei(_.UNPACK_ROW_LENGTH,pn.width),_.pixelStorei(_.UNPACK_IMAGE_HEIGHT,pn.height),_.pixelStorei(_.UNPACK_SKIP_PIXELS,We),_.pixelStorei(_.UNPACK_SKIP_ROWS,Xe),I.isDataTexture?_.texSubImage2D(_.TEXTURE_2D,Z,je,Qe,Ae,Be,Ye,St,pn.data):I.isCompressedTexture?_.compressedTexSubImage2D(_.TEXTURE_2D,Z,je,Qe,pn.width,pn.height,Ye,pn.data):_.texSubImage2D(_.TEXTURE_2D,Z,je,Qe,Ae,Be,Ye,St,pn),_.pixelStorei(_.UNPACK_ROW_LENGTH,Nt),_.pixelStorei(_.UNPACK_IMAGE_HEIGHT,Gt),_.pixelStorei(_.UNPACK_SKIP_PIXELS,Bn),_.pixelStorei(_.UNPACK_SKIP_ROWS,Mt),_.pixelStorei(_.UNPACK_SKIP_IMAGES,qe),Z===0&&q.generateMipmaps&&_.generateMipmap(_.TEXTURE_2D),Me.unbindTexture()},this.copyTextureToTexture3D=function(I,q,ee=null,ne=null,Z=0){I.isTexture!==!0&&(na("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ee=arguments[0]||null,ne=arguments[1]||null,I=arguments[2],q=arguments[3],Z=arguments[4]||0);let Ae,Be,We,Xe,je,Qe,Ye,St,Nt,Gt=I.isCompressedTexture?I.mipmaps[Z]:I.image;ee!==null?(Ae=ee.max.x-ee.min.x,Be=ee.max.y-ee.min.y,We=ee.max.z-ee.min.z,Xe=ee.min.x,je=ee.min.y,Qe=ee.min.z):(Ae=Gt.width,Be=Gt.height,We=Gt.depth,Xe=0,je=0,Qe=0),ne!==null?(Ye=ne.x,St=ne.y,Nt=ne.z):(Ye=0,St=0,Nt=0);let Bn=$e.convert(q.format),Mt=$e.convert(q.type),qe;if(q.isData3DTexture)D.setTexture3D(q,0),qe=_.TEXTURE_3D;else if(q.isDataArrayTexture||q.isCompressedArrayTexture)D.setTexture2DArray(q,0),qe=_.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}_.pixelStorei(_.UNPACK_FLIP_Y_WEBGL,q.flipY),_.pixelStorei(_.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),_.pixelStorei(_.UNPACK_ALIGNMENT,q.unpackAlignment);let pn=_.getParameter(_.UNPACK_ROW_LENGTH),bt=_.getParameter(_.UNPACK_IMAGE_HEIGHT),ti=_.getParameter(_.UNPACK_SKIP_PIXELS),Is=_.getParameter(_.UNPACK_SKIP_ROWS),Fn=_.getParameter(_.UNPACK_SKIP_IMAGES);_.pixelStorei(_.UNPACK_ROW_LENGTH,Gt.width),_.pixelStorei(_.UNPACK_IMAGE_HEIGHT,Gt.height),_.pixelStorei(_.UNPACK_SKIP_PIXELS,Xe),_.pixelStorei(_.UNPACK_SKIP_ROWS,je),_.pixelStorei(_.UNPACK_SKIP_IMAGES,Qe),I.isDataTexture||I.isData3DTexture?_.texSubImage3D(qe,Z,Ye,St,Nt,Ae,Be,We,Bn,Mt,Gt.data):q.isCompressedArrayTexture?_.compressedTexSubImage3D(qe,Z,Ye,St,Nt,Ae,Be,We,Bn,Gt.data):_.texSubImage3D(qe,Z,Ye,St,Nt,Ae,Be,We,Bn,Mt,Gt),_.pixelStorei(_.UNPACK_ROW_LENGTH,pn),_.pixelStorei(_.UNPACK_IMAGE_HEIGHT,bt),_.pixelStorei(_.UNPACK_SKIP_PIXELS,ti),_.pixelStorei(_.UNPACK_SKIP_ROWS,Is),_.pixelStorei(_.UNPACK_SKIP_IMAGES,Fn),Z===0&&q.generateMipmaps&&_.generateMipmap(qe),Me.unbindTexture()},this.initRenderTarget=function(I){Ee.get(I).__webglFramebuffer===void 0&&D.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?D.setTextureCube(I,0):I.isData3DTexture?D.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?D.setTexture2DArray(I,0):D.setTexture2D(I,0),Me.unbindTexture()},this.resetState=function(){P=0,S=0,R=null,Me.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Wh?"display-p3":"srgb",t.unpackColorSpace=gt.workingColorSpace===ka?"display-p3":"srgb"}},va=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},ya=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},xa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Xc,this.updateRanges=[],this.version=0,this.uuid=gi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,o=this.stride;s<o;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Rn=new w,Fr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix4(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyNormalMatrix(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.transformDirection(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ri(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Tt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ri(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ri(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ri(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ri(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),s=Tt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),s=Tt(s,this.array),o=Tt(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=o,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return new Ht(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},kr=class extends li{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Tr=new w,qs=new w,Zs=new w,Ks=new re,wr=new re,md=new Je,Fo=new w,Rr=new w,ko=new w,If=new re,ec=new re,Df=new re,Ma=class extends fn{constructor(e=new kr){if(super(),this.isSprite=!0,this.type="Sprite",Ys===void 0){Ys=new Et;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new xa(t,5);Ys.setIndex([0,1,2,0,2,3]),Ys.setAttribute("position",new Fr(n,3,0,!1)),Ys.setAttribute("uv",new Fr(n,2,3,!1))}this.geometry=Ys,this.material=e,this.center=new re(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qs.setFromMatrixScale(this.matrixWorld),md.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Zs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qs.multiplyScalar(-Zs.z);let n=this.material.rotation,s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));let r=this.center;Go(Fo.set(-.5,-.5,0),Zs,r,qs,s,o),Go(Rr.set(.5,-.5,0),Zs,r,qs,s,o),Go(ko.set(.5,.5,0),Zs,r,qs,s,o),If.set(0,0),ec.set(1,0),Df.set(1,1);let a=e.ray.intersectTriangle(Fo,Rr,ko,!1,Tr);if(a===null&&(Go(Rr.set(-.5,.5,0),Zs,r,qs,s,o),ec.set(0,1),a=e.ray.intersectTriangle(Fo,ko,Rr,!1,Tr),a===null))return;let c=e.ray.origin.distanceTo(Tr);c<e.near||c>e.far||t.push({distance:c,point:Tr.clone(),uv:ki.getInterpolation(Tr,Fo,Rr,ko,If,ec,Df,new re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};qi=class extends mn{constructor(e=null,t=1,n=1,s,o,r,a,c,l=jt,h=jt,f,d){super(null,r,a,c,l,h,s,o,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Gr=class extends li{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ba=new w,_a=new w,Lf=new Je,Ar=new vs,Vo=new gs,tc=new w,Nf=new w,lh=class extends fn{constructor(e=new Et,t=new Gr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,o=t.count;s<o;s++)ba.fromBufferAttribute(t,s-1),_a.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ba.distanceTo(_a);e.setAttribute("lineDistance",new tt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,o=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vo.copy(n.boundingSphere),Vo.applyMatrix4(s),Vo.radius+=o,e.ray.intersectsSphere(Vo)===!1)return;Lf.copy(s).invert(),Ar.copy(e.ray).applyMatrix4(Lf);let a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let u=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let g=u,m=p-1;g<m;g+=l){let v=h.getX(g),M=h.getX(g+1),y=Wo(this,e,Ar,c,v,M);y&&t.push(y)}if(this.isLineLoop){let g=h.getX(p-1),m=h.getX(u),v=Wo(this,e,Ar,c,g,m);v&&t.push(v)}}else{let u=Math.max(0,r.start),p=Math.min(d.count,r.start+r.count);for(let g=u,m=p-1;g<m;g+=l){let v=Wo(this,e,Ar,c,g,g+1);v&&t.push(v)}if(this.isLineLoop){let g=Wo(this,e,Ar,c,p-1,u);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};Uf=new w,Of=new w,Ea=class extends lh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,o=t.count;s<o;s+=2)Uf.fromBufferAttribute(t,s),Of.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Uf.distanceTo(Of);e.setAttribute("lineDistance",new tt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Vr=class extends li{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zf=new Je,ch=new vs,Xo=new gs,Yo=new w,ys=class extends fn{constructor(e=new Et,t=new Vr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,o=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xo.copy(n.boundingSphere),Xo.applyMatrix4(s),Xo.radius+=o,e.ray.intersectsSphere(Xo)===!1)return;zf.copy(s).invert(),ch.copy(e.ray).applyMatrix4(zf);let a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let d=Math.max(0,r.start),u=Math.min(l.count,r.start+r.count);for(let p=d,g=u;p<g;p++){let m=l.getX(p);Yo.fromBufferAttribute(f,m),Hf(Yo,m,c,s,e,t,this)}}else{let d=Math.max(0,r.start),u=Math.min(f.count,r.start+r.count);for(let p=d,g=u;p<g;p++)Yo.fromBufferAttribute(f,p),Hf(Yo,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};lr=class extends mn{constructor(e,t,n,s,o,r,a,c,l){super(e,t,n,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),o=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),o+=n.distanceTo(s),t.push(o),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,o=n.length,r;t?r=t:r=e*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(o-1);let h=n[s],d=n[s+1]-h,u=(r-h)/d;return(s+u)/(o-1)}getTangent(e,t){let s=e-1e-4,o=e+1e-4;s<0&&(s=0),o>1&&(o=1);let r=this.getPoint(s),a=this.getPoint(o),c=t||(r.isVector2?new re:new w);return c.copy(a).sub(r).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new w,s=[],o=[],r=[],a=new w,c=new Je;for(let u=0;u<=e;u++){let p=u/e;s[u]=this.getTangentAt(p,new w)}o[0]=new w,r[0]=new w;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let u=1;u<=e;u++){if(o[u]=o[u-1].clone(),r[u]=r[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Jt(s[u-1].dot(s[u]),-1,1));o[u].applyMatrix4(c.makeRotationAxis(a,p))}r[u].crossVectors(s[u],o[u])}if(t===!0){let u=Math.acos(Jt(o[0].dot(o[e]),-1,1));u/=e,s[0].dot(a.crossVectors(o[0],o[e]))>0&&(u=-u);for(let p=1;p<=e;p++)o[p].applyMatrix4(c.makeRotationAxis(s[p],u*p)),r[p].crossVectors(s[p],o[p])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Wr=class extends Jn{constructor(e=0,t=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new re){let n=t,s=Math.PI*2,o=this.aEndAngle-this.aStartAngle,r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);let a=this.aStartAngle+e*o,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,u=l-this.aY;c=d*h-u*f+this.aX,l=d*f+u*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},hh=class extends Wr{constructor(e,t,n,s,o,r){super(e,t,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}};qo=new w,nc=new qh,ic=new qh,sc=new qh,gn=class extends Jn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new w){let n=t,s=this.points,o=s.length,r=(o-(this.closed?0:1))*e,a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%o]:(qo.subVectors(s[0],s[1]).add(s[0]),l=qo);let f=s[a%o],d=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(qo.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=qo),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(f),u),g=Math.pow(f.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(h),u);g<1e-4&&(g=1),p<1e-4&&(p=g),m<1e-4&&(m=g),nc.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,p,g,m),ic.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,p,g,m),sc.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,p,g,m)}else this.curveType==="catmullrom"&&(nc.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),ic.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),sc.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return n.set(nc.calc(c),ic.calc(c),sc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new w().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Sa=class extends Jn{constructor(e=new re,t=new re,n=new re,s=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new re){let n=t,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Ur(e,s.x,o.x,r.x,a.x),Ur(e,s.y,o.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fh=class extends Jn{constructor(e=new w,t=new w,n=new w,s=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new w){let n=t,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Ur(e,s.x,o.x,r.x,a.x),Ur(e,s.y,o.y,r.y,a.y),Ur(e,s.z,o.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ta=class extends Jn{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dh=class extends Jn{constructor(e=new w,t=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new w){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new w){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wa=class extends Jn{constructor(e=new re,t=new re,n=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new re){let n=t,s=this.v0,o=this.v1,r=this.v2;return n.set(Nr(e,s.x,o.x,r.x),Nr(e,s.y,o.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ra=class extends Jn{constructor(e=new w,t=new w,n=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new w){let n=t,s=this.v0,o=this.v1,r=this.v2;return n.set(Nr(e,s.x,o.x,r.x),Nr(e,s.y,o.y,r.y),Nr(e,s.z,o.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Aa=class extends Jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){let n=t,s=this.points,o=(s.length-1)*e,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],h=s[r>s.length-2?s.length-1:r+1],f=s[r>s.length-3?s.length-1:r+2];return n.set(Bf(a,c.x,l.x,h.x,f.x),Bf(a,c.y,l.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new re().fromArray(s))}return this}},Ca=Object.freeze({__proto__:null,ArcCurve:hh,CatmullRomCurve3:gn,CubicBezierCurve:Sa,CubicBezierCurve3:fh,EllipseCurve:Wr,LineCurve:Ta,LineCurve3:dh,QuadraticBezierCurve:wa,QuadraticBezierCurve3:Ra,SplineCurve:Aa}),uh=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ca[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),o=0;for(;o<s.length;){if(s[o]>=n){let r=s[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,t)}o++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,o=this.curves;s<o.length;s++){let r=o[s],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,c=r.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ca[s.type]().fromJSON(s))}return this}},Xr=class extends uh{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ta(this.currentPoint.clone(),new re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let o=new wa(this.currentPoint.clone(),new re(e,t),new re(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,o,r){let a=new Sa(this.currentPoint.clone(),new re(e,t),new re(n,s),new re(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Aa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,o,r){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,o,r),this}absarc(e,t,n,s,o,r){return this.absellipse(e,t,n,n,s,o,r),this}ellipse(e,t,n,s,o,r,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,o,r,a,c),this}absellipse(e,t,n,s,o,r,a,c){let l=new Wr(e,t,n,s,o,r,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ph=class i extends Et{constructor(e=[new re(0,-.5),new re(.5,0),new re(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Jt(s,0,Math.PI*2);let o=[],r=[],a=[],c=[],l=[],h=1/t,f=new w,d=new re,u=new w,p=new w,g=new w,m=0,v=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,v=e[M+1].y-e[M].y,u.x=v*1,u.y=-m,u.z=v*0,g.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case e.length-1:c.push(g.x,g.y,g.z);break;default:m=e[M+1].x-e[M].x,v=e[M+1].y-e[M].y,u.x=v*1,u.y=-m,u.z=v*0,p.copy(u),u.x+=g.x,u.y+=g.y,u.z+=g.z,u.normalize(),c.push(u.x,u.y,u.z),g.copy(p)}for(let M=0;M<=t;M++){let y=n+M*h*s,b=Math.sin(y),P=Math.cos(y);for(let S=0;S<=e.length-1;S++){f.x=e[S].x*b,f.y=e[S].y,f.z=e[S].x*P,r.push(f.x,f.y,f.z),d.x=M/t,d.y=S/(e.length-1),a.push(d.x,d.y);let R=c[3*S+0]*b,T=c[3*S+1],O=c[3*S+0]*P;l.push(R,T,O)}}for(let M=0;M<t;M++)for(let y=0;y<e.length-1;y++){let b=y+M*e.length,P=b,S=b+e.length,R=b+e.length+1,T=b+1;o.push(P,S,T),o.push(R,T,S)}this.setIndex(o),this.setAttribute("position",new tt(r,3)),this.setAttribute("uv",new tt(a,2)),this.setAttribute("normal",new tt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Wn=class i extends ph{constructor(e=1,t=1,n=4,s=8){let o=new Xr;o.absarc(0,-t/2,e,Math.PI*1.5,0),o.absarc(0,t/2,e,0,Math.PI*.5),super(o.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},Pa=class i extends Et{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let o=[],r=[],a=[],c=[],l=new w,h=new re;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let u=n+f/t*s;l.x=e*Math.cos(u),l.y=e*Math.sin(u),r.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(r[d]/e+1)/2,h.y=(r[d+1]/e+1)/2,c.push(h.x,h.y)}for(let f=1;f<=t;f++)o.push(f,f+1,0);this.setIndex(o),this.setAttribute("position",new tt(r,3)),this.setAttribute("normal",new tt(a,3)),this.setAttribute("uv",new tt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ke=class i extends Et{constructor(e=1,t=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),o=Math.floor(o);let h=[],f=[],d=[],u=[],p=0,g=[],m=n/2,v=0;M(),r===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new tt(f,3)),this.setAttribute("normal",new tt(d,3)),this.setAttribute("uv",new tt(u,2));function M(){let b=new w,P=new w,S=0,R=(t-e)/n;for(let T=0;T<=o;T++){let O=[],x=T/o,E=x*(t-e)+e;for(let z=0;z<=s;z++){let U=z/s,B=U*c+a,C=Math.sin(B),L=Math.cos(B);P.x=E*C,P.y=-x*n+m,P.z=E*L,f.push(P.x,P.y,P.z),b.set(C,R,L).normalize(),d.push(b.x,b.y,b.z),u.push(U,1-x),O.push(p++)}g.push(O)}for(let T=0;T<s;T++)for(let O=0;O<o;O++){let x=g[O][T],E=g[O+1][T],z=g[O+1][T+1],U=g[O][T+1];e>0&&(h.push(x,E,U),S+=3),t>0&&(h.push(E,z,U),S+=3)}l.addGroup(v,S,0),v+=S}function y(b){let P=p,S=new re,R=new w,T=0,O=b===!0?e:t,x=b===!0?1:-1;for(let z=1;z<=s;z++)f.push(0,m*x,0),d.push(0,x,0),u.push(.5,.5),p++;let E=p;for(let z=0;z<=s;z++){let B=z/s*c+a,C=Math.cos(B),L=Math.sin(B);R.x=O*L,R.y=m*x,R.z=O*C,f.push(R.x,R.y,R.z),d.push(0,x,0),S.x=C*.5+.5,S.y=L*.5*x+.5,u.push(S.x,S.y),p++}for(let z=0;z<s;z++){let U=P+z,B=E+z;b===!0?h.push(B,B+1,U):h.push(B+1,B,U),T+=3}l.addGroup(v,T,b===!0?1:2),v+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Pi=class i extends ke{constructor(e=1,t=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,e,t,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Zi=class extends Xr{constructor(e){super(e),this.uuid=gi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Xr().fromJSON(s))}return this}},ey={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,o=gd(i,0,s,t,!0),r=[];if(!o||o.next===o.prev)return r;let a,c,l,h,f,d,u;if(n&&(o=ry(i,e,o,t)),i.length>80*t){a=l=i[0],c=h=i[1];for(let p=t;p<s;p+=t)f=i[p],d=i[p+1],f<a&&(a=f),d<c&&(c=d),f>l&&(l=f),d>h&&(h=d);u=Math.max(l-a,h-c),u=u!==0?32767/u:0}return Yr(o,r,t,a,c,u,0),r}};Vi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,o=0;o<t;s=o++)n+=e[s].x*e[o].y-e[o].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],o=[];kf(e),Gf(n,e);let r=e.length;t.forEach(kf);for(let c=0;c<t.length;c++)s.push(r),r+=t[c].length,Gf(n,t[c]);let a=ey.triangulate(n,s);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}};Kr=class i extends Et{constructor(e=new Zi([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];r(l)}this.setAttribute("position",new tt(s,3)),this.setAttribute("uv",new tt(o,2)),this.computeVertexNormals();function r(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:u-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:vy,y,b=!1,P,S,R,T;v&&(y=v.getSpacedPoints(h),b=!0,d=!1,P=v.computeFrenetFrames(h,!1),S=new w,R=new w,T=new w),d||(m=0,u=0,p=0,g=0);let O=a.extractPoints(l),x=O.shape,E=O.holes;if(!Vi.isClockWise(x)){x=x.reverse();for(let W=0,_=E.length;W<_;W++){let $=E[W];Vi.isClockWise($)&&(E[W]=$.reverse())}}let U=Vi.triangulateShape(x,E),B=x;for(let W=0,_=E.length;W<_;W++){let $=E[W];x=x.concat($)}function C(W,_,$){return _||console.error("THREE.ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(_,$)}let L=x.length,N=U.length;function H(W,_,$){let he,ie,Me,Ie=W.x-_.x,Ee=W.y-_.y,D=$.x-W.x,A=$.y-W.y,J=Ie*Ie+Ee*Ee,ue=Ie*A-Ee*D;if(Math.abs(ue)>Number.EPSILON){let me=Math.sqrt(J),pe=Math.sqrt(D*D+A*A),Se=_.x-Ee/me,Te=_.y+Ie/me,be=$.x-A/pe,Ze=$.y+D/pe,xe=((be-Se)*A-(Ze-Te)*D)/(Ie*A-Ee*D);he=Se+Ie*xe-W.x,ie=Te+Ee*xe-W.y;let Ne=he*he+ie*ie;if(Ne<=2)return new re(he,ie);Me=Math.sqrt(Ne/2)}else{let me=!1;Ie>Number.EPSILON?D>Number.EPSILON&&(me=!0):Ie<-Number.EPSILON?D<-Number.EPSILON&&(me=!0):Math.sign(Ee)===Math.sign(A)&&(me=!0),me?(he=-Ee,ie=Ie,Me=Math.sqrt(J)):(he=Ie,ie=Ee,Me=Math.sqrt(J/2))}return new re(he/Me,ie/Me)}let Y=[];for(let W=0,_=B.length,$=_-1,he=W+1;W<_;W++,$++,he++)$===_&&($=0),he===_&&(he=0),Y[W]=H(B[W],B[$],B[he]);let k=[],de,F=Y.concat();for(let W=0,_=E.length;W<_;W++){let $=E[W];de=[];for(let he=0,ie=$.length,Me=ie-1,Ie=he+1;he<ie;he++,Me++,Ie++)Me===ie&&(Me=0),Ie===ie&&(Ie=0),de[he]=H($[he],$[Me],$[Ie]);k.push(de),F=F.concat(de)}for(let W=0;W<m;W++){let _=W/m,$=u*Math.cos(_*Math.PI/2),he=p*Math.sin(_*Math.PI/2)+g;for(let ie=0,Me=B.length;ie<Me;ie++){let Ie=C(B[ie],Y[ie],he);K(Ie.x,Ie.y,-$)}for(let ie=0,Me=E.length;ie<Me;ie++){let Ie=E[ie];de=k[ie];for(let Ee=0,D=Ie.length;Ee<D;Ee++){let A=C(Ie[Ee],de[Ee],he);K(A.x,A.y,-$)}}}let ae=p+g;for(let W=0;W<L;W++){let _=d?C(x[W],F[W],ae):x[W];b?(R.copy(P.normals[0]).multiplyScalar(_.x),S.copy(P.binormals[0]).multiplyScalar(_.y),T.copy(y[0]).add(R).add(S),K(T.x,T.y,T.z)):K(_.x,_.y,0)}for(let W=1;W<=h;W++)for(let _=0;_<L;_++){let $=d?C(x[_],F[_],ae):x[_];b?(R.copy(P.normals[W]).multiplyScalar($.x),S.copy(P.binormals[W]).multiplyScalar($.y),T.copy(y[W]).add(R).add(S),K(T.x,T.y,T.z)):K($.x,$.y,f/h*W)}for(let W=m-1;W>=0;W--){let _=W/m,$=u*Math.cos(_*Math.PI/2),he=p*Math.sin(_*Math.PI/2)+g;for(let ie=0,Me=B.length;ie<Me;ie++){let Ie=C(B[ie],Y[ie],he);K(Ie.x,Ie.y,f+$)}for(let ie=0,Me=E.length;ie<Me;ie++){let Ie=E[ie];de=k[ie];for(let Ee=0,D=Ie.length;Ee<D;Ee++){let A=C(Ie[Ee],de[Ee],he);b?K(A.x,A.y+y[h-1].y,y[h-1].x+$):K(A.x,A.y,f+$)}}}X(),j();function X(){let W=s.length/3;if(d){let _=0,$=L*_;for(let he=0;he<N;he++){let ie=U[he];_e(ie[2]+$,ie[1]+$,ie[0]+$)}_=h+m*2,$=L*_;for(let he=0;he<N;he++){let ie=U[he];_e(ie[0]+$,ie[1]+$,ie[2]+$)}}else{for(let _=0;_<N;_++){let $=U[_];_e($[2],$[1],$[0])}for(let _=0;_<N;_++){let $=U[_];_e($[0]+L*h,$[1]+L*h,$[2]+L*h)}}n.addGroup(W,s.length/3-W,0)}function j(){let W=s.length/3,_=0;ce(B,_),_+=B.length;for(let $=0,he=E.length;$<he;$++){let ie=E[$];ce(ie,_),_+=ie.length}n.addGroup(W,s.length/3-W,1)}function ce(W,_){let $=W.length;for(;--$>=0;){let he=$,ie=$-1;ie<0&&(ie=W.length-1);for(let Me=0,Ie=h+m*2;Me<Ie;Me++){let Ee=L*Me,D=L*(Me+1),A=_+he+Ee,J=_+ie+Ee,ue=_+ie+D,me=_+he+D;se(A,J,ue,me)}}}function K(W,_,$){c.push(W),c.push(_),c.push($)}function _e(W,_,$){Q(W),Q(_),Q($);let he=s.length/3,ie=M.generateTopUV(n,s,he-3,he-2,he-1);te(ie[0]),te(ie[1]),te(ie[2])}function se(W,_,$,he){Q(W),Q(_),Q(he),Q(_),Q($),Q(he);let ie=s.length/3,Me=M.generateSideWallUV(n,s,ie-6,ie-3,ie-2,ie-1);te(Me[0]),te(Me[1]),te(Me[3]),te(Me[1]),te(Me[2]),te(Me[3])}function Q(W){s.push(c[W*3+0]),s.push(c[W*3+1]),s.push(c[W*3+2])}function te(W){o.push(W.x),o.push(W.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return yy(t,n,e)}static fromJSON(e,t){let n=[];for(let o=0,r=e.shapes.length;o<r;o++){let a=t[e.shapes[o]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ca[s.type]().fromJSON(s)),new i(n,e.options)}},vy={generateTopUV:function(i,e,t,n,s){let o=e[t*3],r=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new re(o,r),new re(a,c),new re(l,h)]},generateSideWallUV:function(i,e,t,n,s,o){let r=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],f=e[n*3+2],d=e[s*3],u=e[s*3+1],p=e[s*3+2],g=e[o*3],m=e[o*3+1],v=e[o*3+2];return Math.abs(a-h)<Math.abs(r-l)?[new re(r,1-c),new re(l,1-f),new re(d,1-p),new re(g,1-v)]:[new re(a,1-c),new re(h,1-f),new re(u,1-p),new re(m,1-v)]}};Ia=class i extends Et{constructor(e=new Zi([new re(0,.5),new re(-.5,-.5),new re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],o=[],r=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new tt(s,3)),this.setAttribute("normal",new tt(o,3)),this.setAttribute("uv",new tt(r,2));function l(h){let f=s.length/3,d=h.extractPoints(t),u=d.shape,p=d.holes;Vi.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,v=p.length;m<v;m++){let M=p[m];Vi.isClockWise(M)===!0&&(p[m]=M.reverse())}let g=Vi.triangulateShape(u,p);for(let m=0,v=p.length;m<v;m++){let M=p[m];u=u.concat(M)}for(let m=0,v=u.length;m<v;m++){let M=u[m];s.push(M.x,M.y,0),o.push(0,0,1),r.push(M.x,M.y)}for(let m=0,v=g.length;m<v;m++){let M=g[m],y=M[0]+f,b=M[1]+f,P=M[2]+f;n.push(y,b,P),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return xy(t,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let r=t[e.shapes[s]];n.push(r)}return new i(n,e.curveSegments)}};lt=class i extends Et{constructor(e=1,t=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(r+a,Math.PI),l=0,h=[],f=new w,d=new w,u=[],p=[],g=[],m=[];for(let v=0;v<=n;v++){let M=[],y=v/n,b=0;v===0&&r===0?b=.5/t:v===n&&c===Math.PI&&(b=-.5/t);for(let P=0;P<=t;P++){let S=P/t;f.x=-e*Math.cos(s+S*o)*Math.sin(r+y*a),f.y=e*Math.cos(r+y*a),f.z=e*Math.sin(s+S*o)*Math.sin(r+y*a),p.push(f.x,f.y,f.z),d.copy(f).normalize(),g.push(d.x,d.y,d.z),m.push(S+b,1-y),M.push(l++)}h.push(M)}for(let v=0;v<n;v++)for(let M=0;M<t;M++){let y=h[v][M+1],b=h[v][M],P=h[v+1][M],S=h[v+1][M+1];(v!==0||r>0)&&u.push(y,b,S),(v!==n-1||c<Math.PI)&&u.push(b,P,S)}this.setIndex(u),this.setAttribute("position",new tt(p,3)),this.setAttribute("normal",new tt(g,3)),this.setAttribute("uv",new tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},pt=class i extends Et{constructor(e=1,t=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);let r=[],a=[],c=[],l=[],h=new w,f=new w,d=new w;for(let u=0;u<=n;u++)for(let p=0;p<=s;p++){let g=p/s*o,m=u/n*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(g),f.y=(e+t*Math.cos(m))*Math.sin(g),f.z=t*Math.sin(m),a.push(f.x,f.y,f.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),d.subVectors(f,h).normalize(),c.push(d.x,d.y,d.z),l.push(p/s),l.push(u/n)}for(let u=1;u<=n;u++)for(let p=1;p<=s;p++){let g=(s+1)*u+p-1,m=(s+1)*(u-1)+p-1,v=(s+1)*(u-1)+p,M=(s+1)*u+p;r.push(g,m,M),r.push(m,v,M)}this.setIndex(r),this.setAttribute("position",new tt(a,3)),this.setAttribute("normal",new tt(c,3)),this.setAttribute("uv",new tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Nn=class i extends Et{constructor(e=new Ra(new w(-1,-1,0),new w(-1,1,0),new w(1,1,0)),t=64,n=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:o};let r=e.computeFrenetFrames(t,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let a=new w,c=new w,l=new re,h=new w,f=[],d=[],u=[],p=[];g(),this.setIndex(p),this.setAttribute("position",new tt(f,3)),this.setAttribute("normal",new tt(d,3)),this.setAttribute("uv",new tt(u,2));function g(){for(let y=0;y<t;y++)m(y);m(o===!1?t:0),M(),v()}function m(y){h=e.getPointAt(y/t,h);let b=r.normals[y],P=r.binormals[y];for(let S=0;S<=s;S++){let R=S/s*Math.PI*2,T=Math.sin(R),O=-Math.cos(R);c.x=O*b.x+T*P.x,c.y=O*b.y+T*P.y,c.z=O*b.z+T*P.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,f.push(a.x,a.y,a.z)}}function v(){for(let y=1;y<=t;y++)for(let b=1;b<=s;b++){let P=(s+1)*(y-1)+(b-1),S=(s+1)*y+(b-1),R=(s+1)*y+b,T=(s+1)*(y-1)+b;p.push(P,S,T),p.push(S,R,T)}}function M(){for(let y=0;y<=t;y++)for(let b=0;b<=s;b++)l.x=y/t,l.y=b/s,u.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ca[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Da=class extends ot{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},It=class extends li{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vh,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ii=class extends It{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new re(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Jt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},La=class extends li{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vh,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};cr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],o=t[n-1];n:{e:{let r;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<o)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(o=s,s=t[++n],e<s)break e}r=t.length;break t}if(!(e>=o)){let a=t[1];e<a&&(n=2,o=a);for(let c=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=o,o=t[--n-1],e>=o)break e}r=n,n=0;break t}break n}for(;n<r;){let a=n+r>>>1;e<t[a]?r=a:n=a+1}if(s=t[n],o=t[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,s)}return this.interpolate_(n,o,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s;for(let r=0;r!==s;++r)t[r]=n[o+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},vh=class extends cr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:H0,endingEnd:H0}}intervalChanged_(e,t,n){let s=this.parameterPositions,o=e-2,r=e+1,a=s[o],c=s[r];if(a===void 0)switch(this.getSettings_().endingStart){case B0:o=e,a=2*t-n;break;case F0:o=s.length-2,a=t+s[o]-s[o+1];break;default:o=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case B0:r=e,c=2*n-t;break;case F0:r=1,c=n+s[1]-s[0];break;default:r=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=o*h,this._offsetNext=r*h}interpolate_(e,t,n,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(n-t)/(s-t),g=p*p,m=g*p,v=-d*m+2*d*g-d*p,M=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*p+1,y=(-1-u)*m+(1.5+u)*g+.5*p,b=u*m-u*g;for(let P=0;P!==a;++P)o[P]=v*r[h+P]+M*r[l+P]+y*r[c+P]+b*r[f+P];return o}},yh=class extends cr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),f=1-h;for(let d=0;d!==a;++d)o[d]=r[l+d]*f+r[c+d]*h;return o}},xh=class extends cr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ci=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Jo(t,this.TimeBufferType),this.values=Jo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Jo(e.times,Array),values:Jo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ia:t=this.InterpolantFactoryMethodDiscrete;break;case Wc:t=this.InterpolantFactoryMethodLinear;break;case wl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ia;case this.InterpolantFactoryMethodLinear:return Wc;case this.InterpolantFactoryMethodSmooth:return wl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,o=0,r=s-1;for(;o!==s&&n[o]<e;)++o;for(;r!==-1&&n[r]>t;)--r;if(++r,o!==0||r!==s){o>=r&&(r=Math.max(r,1),o=r-1);let a=this.getValueSize();this.times=n.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,o=n.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let a=0;a!==o;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(r!==null&&r>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,r),e=!1;break}r=c}if(s!==void 0&&My(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===wl,o=e.length-1,r=1;for(let a=1;a<o;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let f=a*n,d=f-n,u=f+n;for(let p=0;p!==n;++p){let g=t[f+p];if(g!==t[d+p]||g!==t[u+p]){c=!0;break}}}if(c){if(a!==r){e[r]=e[a];let f=a*n,d=r*n;for(let u=0;u!==n;++u)t[d+u]=t[f+u]}++r}}if(o>0){e[r]=e[o];for(let a=o*n,c=r*n,l=0;l!==n;++l)t[c+l]=t[a+l];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=Wc;Ms=class extends ci{constructor(e,t,n){super(e,t,n)}};Ms.prototype.ValueTypeName="bool";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=ia;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;Mh=class extends ci{};Mh.prototype.ValueTypeName="color";bh=class extends ci{};bh.prototype.ValueTypeName="number";_h=class extends cr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)hn.slerpFlat(o,0,r,l-a,r,l,c);return o}},Na=class extends ci{InterpolantFactoryMethodLinear(e){return new _h(this.times,this.values,this.getValueSize(),e)}};Na.prototype.ValueTypeName="quaternion";Na.prototype.InterpolantFactoryMethodSmooth=void 0;bs=class extends ci{constructor(e,t,n){super(e,t,n)}};bs.prototype.ValueTypeName="string";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=ia;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;Eh=class extends ci{};Eh.prototype.ValueTypeName="vector";Sh=class{constructor(e,t,n){let s=this,o=!1,r=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,o===!1&&s.onStart!==void 0&&s.onStart(h,r,a),o=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let u=l[f],p=l[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null}}},by=new Sh,Th=class{constructor(e){this.manager=e!==void 0?e:by,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,o){n.load(e,s,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Th.DEFAULT_MATERIAL_NAME="__DEFAULT";Jr=class extends fn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ua=class extends Jr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},rc=new Je,Vf=new w,Wf=new w,Oa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Br,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Vf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vf),Wf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wf),t.updateMatrixWorld(),rc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(rc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Xf=new Je,Cr=new w,oc=new w,wh=class extends Oa{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new re(4,2),this._viewportCount=6,this._viewports=[new yt(2,1,1,1),new yt(0,1,1,1),new yt(3,1,1,1),new yt(1,1,1,1),new yt(3,0,1,1),new yt(1,0,1,1)],this._cubeDirections=[new w(1,0,0),new w(-1,0,0),new w(0,0,1),new w(0,0,-1),new w(0,1,0),new w(0,-1,0)],this._cubeUps=[new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,0,1),new w(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,o=e.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Cr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Cr),oc.copy(n.position),oc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(oc),n.updateMatrixWorld(),s.makeTranslation(-Cr.x,-Cr.y,-Cr.z),Xf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xf)}},_s=class extends Jr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new wh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Rh=class extends Oa{constructor(){super(new rr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},jr=class extends Jr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new Rh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},hr=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Yf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Yf();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};Zh="\\[\\]\\.:\\/",_y=new RegExp("["+Zh+"]","g"),Kh="[^"+Zh+"]",Ey="[^"+Zh.replace("\\.","")+"]",Sy=/((?:WC+[\/:])*)/.source.replace("WC",Kh),Ty=/(WCOD+)?/.source.replace("WCOD",Ey),wy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kh),Ry=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kh),Ay=new RegExp("^"+Sy+Ty+wy+Ry+"$"),Cy=["material","materials","bones","map"],Ah=class{constructor(e,t,n){let s=n||zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=n.length;s!==o;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},zt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_y,"")}static parseTrackName(e){let t=Ay.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=n.nodeName.substring(s+1);Cy.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(o){for(let r=0;r<o.length;r++){let a=o[r];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,o=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[s];if(r===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zt.Composite=Ah;zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zt.prototype.GetterByBindingType=[zt.prototype._getValue_direct,zt.prototype._getValue_array,zt.prototype._getValue_arrayElement,zt.prototype._getValue_toArray];zt.prototype.SetterByBindingTypeAndVersioning=[[zt.prototype._setValue_direct,zt.prototype._setValue_direct_setNeedsUpdate,zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_array,zt.prototype._setValue_array_setNeedsUpdate,zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_arrayElement,zt.prototype._setValue_arrayElement_setNeedsUpdate,zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_fromArray,zt.prototype._setValue_fromArray_setNeedsUpdate,zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];SM=new Float32Array(1),Qr=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Jt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},za=class extends Ci{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ch}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ch)});function Iy(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Dy(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Ly(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(bd),this.state=Ct.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Ny(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Es.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ct.DOLLY;break;case Es.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ct.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ct.ROTATE}break;case Es.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ct.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ct.PAN}break;default:this.state=Ct.NONE}this.state!==Ct.NONE&&this.dispatchEvent(jh)}function Uy(i){switch(this.state){case Ct.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ct.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ct.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Oy(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ct.NONE||(i.preventDefault(),this.dispatchEvent(jh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(bd))}function zy(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function Hy(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ss.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Ct.TOUCH_ROTATE;break;case Ss.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Ct.TOUCH_PAN;break;default:this.state=Ct.NONE}break;case 2:switch(this.touches.TWO){case Ss.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ct.TOUCH_DOLLY_PAN;break;case Ss.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ct.TOUCH_DOLLY_ROTATE;break;default:this.state=Ct.NONE}break;default:this.state=Ct.NONE}this.state!==Ct.NONE&&this.dispatchEvent(jh)}function By(i){switch(this._trackPointer(i),this.state){case Ct.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ct.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ct.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ct.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ct.NONE}}function Fy(i){this.enabled!==!1&&i.preventDefault()}function ky(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Gy(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var xd,jh,bd,Wa,Md,Py,sn,Un,Ct,Jh,Xa,_d=dt(()=>{wt();xd={type:"change"},jh={type:"start"},bd={type:"end"},Wa=new vs,Md=new Vn,Py=Math.cos(70*eo.DEG2RAD),sn=new w,Un=2*Math.PI,Ct={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Jh=1e-6,Xa=class extends za{constructor(e,t=null){super(e,t),this.state=Ct.NONE,this.enabled=!0,this.target=new w,this.cursor=new w,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Es.ROTATE,MIDDLE:Es.DOLLY,RIGHT:Es.PAN},this.touches={ONE:Ss.ROTATE,TWO:Ss.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new w,this._lastQuaternion=new hn,this._lastTargetPosition=new w,this._quat=new hn().setFromUnitVectors(e.up,new w(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Qr,this._sphericalDelta=new Qr,this._scale=1,this._panOffset=new w,this._rotateStart=new re,this._rotateEnd=new re,this._rotateDelta=new re,this._panStart=new re,this._panEnd=new re,this._panDelta=new re,this._dollyStart=new re,this._dollyEnd=new re,this._dollyDelta=new re,this._dollyDirection=new w,this._mouse=new re,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Dy.bind(this),this._onPointerDown=Iy.bind(this),this._onPointerUp=Ly.bind(this),this._onContextMenu=Fy.bind(this),this._onMouseWheel=Oy.bind(this),this._onKeyDown=zy.bind(this),this._onTouchStart=Hy.bind(this),this._onTouchMove=By.bind(this),this._onMouseDown=Ny.bind(this),this._onMouseMove=Uy.bind(this),this._interceptControlDown=ky.bind(this),this._interceptControlUp=Gy.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(xd),this.update(),this.state=Ct.NONE}update(e=null){let t=this.object.position;sn.copy(t).sub(this.target),sn.applyQuaternion(this._quat),this._spherical.setFromVector3(sn),this.autoRotate&&this.state===Ct.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Un:n>Math.PI&&(n-=Un),s<-Math.PI?s+=Un:s>Math.PI&&(s-=Un),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=r!=this._spherical.radius}if(sn.setFromSpherical(this._spherical),sn.applyQuaternion(this._quatInverse),t.copy(this.target).add(sn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let a=sn.length();r=this._clampDistance(a*this._scale);let c=a-r;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),o=!!c}else if(this.object.isOrthographicCamera){let a=new w(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=c!==this.object.zoom;let l=new w(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),r=sn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(Wa.origin.copy(this.object.position),Wa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Wa.direction))<Py?this.object.lookAt(this.target):(Md.setFromNormalAndCoplanarPoint(this.object.up,this.target),Wa.intersectPlane(Md,this.target))))}else if(this.object.isOrthographicCamera){let r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>Jh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Jh||this._lastTargetPosition.distanceToSquared(this.target)>Jh?(this.dispatchEvent(xd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Un/60*this.autoRotateSpeed*e:Un/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){sn.setFromMatrixColumn(t,0),sn.multiplyScalar(-e),this._panOffset.add(sn)}_panUp(e,t){this.screenSpacePanning===!0?sn.setFromMatrixColumn(t,1):(sn.setFromMatrixColumn(t,0),sn.crossVectors(this.object.up,sn)),sn.multiplyScalar(e),this._panOffset.add(sn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;sn.copy(s).sub(this.target);let o=sn.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*o/n.clientHeight,this.object.matrix),this._panUp(2*t*o/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,o=t-n.top,r=n.width,a=n.height;this._mouse.x=s/r*2-1,this._mouse.y=-(o/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Un*this._rotateDelta.x/t.clientHeight),this._rotateUp(Un*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Un*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Un*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Un*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Un*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,o=Math.sqrt(n*n+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),o=.5*(e.pageY+n.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Un*this._rotateDelta.x/t.clientHeight),this._rotateUp(Un*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,o=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new re,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}});var Ji,Ya=dt(()=>{Ji={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`}});var vn,Vy,Qh,Wy,Qn,ji=dt(()=>{wt();vn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Vy=new rr(-1,1,1,-1,0,1),Qh=class extends Et{constructor(){super(),this.setAttribute("position",new tt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new tt([0,2,0,0,2,0],2))}},Wy=new Qh,Qn=class{constructor(e){this._mesh=new V(Wy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Vy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}});var ur,$h=dt(()=>{wt();ji();ur=class extends vn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof ot?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Qt.clone(e.uniforms),this.material=new ot({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Qn(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}});var to,qa,e0=dt(()=>{ji();to=class extends vn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}},qa=class extends vn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}});var Za,Ed=dt(()=>{wt();Ya();$h();e0();e0();Za=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new re);this._width=n.width,this._height=n.height,t=new Ut(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Xt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ur(Ji),this.copyPass.material.blending=en,this.clock=new hr}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,o=this.passes.length;s<o;s++){let r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}to!==void 0&&(r instanceof to?n=!0:r instanceof qa&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new re);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var Ka,Sd=dt(()=>{wt();ji();Ka=class extends vn{constructor(e,t,n=null,s=null,o=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Pe}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(o=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=s}}});var Td,wd=dt(()=>{wt();Td={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Pe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`}});var pr,Rd=dt(()=>{wt();ji();Ya();wd();pr=class i extends vn{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new re(e.x,e.y):new re(256,256),this.clearColor=new Pe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Ut(o,r,{type:Xt}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let d=new Ut(o,r,{type:Xt});d.texture.name="UnrealBloomPass.h"+f,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new Ut(o,r,{type:Xt});u.texture.name="UnrealBloomPass.v"+f,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),o=Math.round(o/2),r=Math.round(r/2)}let a=Td;this.highPassUniforms=Qt.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ot({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new re(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new w(1,1,1),new w(1,1,1),new w(1,1,1),new w(1,1,1),new w(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Ji;this.copyUniforms=Qt.clone(h.uniforms),this.blendMaterial=new ot({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:cn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Pe,this.oldClearAlpha=1,this.basic=new Ot,this.fsQuad=new Qn(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(n,s),this.renderTargetsVertical[o].setSize(n,s),this.separableBlurMaterials[o].uniforms.invSize.value=new re(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,o){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),o&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=r}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new ot({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new re(.5,.5)},direction:{value:new re(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new ot({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};pr.BlurDirectionX=new re(1,0);pr.BlurDirectionY=new re(0,1)});var Ad,Cd=dt(()=>{Ad={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`}});var Ja,Pd=dt(()=>{wt();ji();Cd();Ja=class extends vn{constructor(){super();let e=Ad;this.uniforms=Qt.clone(e.uniforms),this.material=new Da({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Qn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},gt.getTransfer(this._outputColorSpace)===Pt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Dh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Lh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Nh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===$r?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Uh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Oh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}});var no,io,ja,Qa=dt(()=>{wt();no={name:"SMAAEdgesShader",defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new re(1/1024,1/512)}},vertexShader:`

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

		}`},io={name:"SMAAWeightsShader",defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new re(1/1024,1/512)}},vertexShader:`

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

		}`},ja={name:"SMAABlendShader",uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new re(1/1024,1/512)}},vertexShader:`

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

		}`}});var $a,Id=dt(()=>{wt();ji();Qa();Qa();Qa();$a=class extends vn{constructor(e,t){super(),this.edgesRT=new Ut(e,t,{depthBuffer:!1,type:Xt}),this.edgesRT.texture.name="SMAAPass.edges",this.weightsRT=new Ut(e,t,{depthBuffer:!1,type:Xt}),this.weightsRT.texture.name="SMAAPass.weights";let n=this,s=new Image;s.src=this.getAreaTexture(),s.onload=function(){n.areaTexture.needsUpdate=!0},this.areaTexture=new mn,this.areaTexture.name="SMAAPass.area",this.areaTexture.image=s,this.areaTexture.minFilter=ln,this.areaTexture.generateMipmaps=!1,this.areaTexture.flipY=!1;let o=new Image;o.src=this.getSearchTexture(),o.onload=function(){n.searchTexture.needsUpdate=!0},this.searchTexture=new mn,this.searchTexture.name="SMAAPass.search",this.searchTexture.image=o,this.searchTexture.magFilter=jt,this.searchTexture.minFilter=jt,this.searchTexture.generateMipmaps=!1,this.searchTexture.flipY=!1,this.uniformsEdges=Qt.clone(no.uniforms),this.uniformsEdges.resolution.value.set(1/e,1/t),this.materialEdges=new ot({defines:Object.assign({},no.defines),uniforms:this.uniformsEdges,vertexShader:no.vertexShader,fragmentShader:no.fragmentShader}),this.uniformsWeights=Qt.clone(io.uniforms),this.uniformsWeights.resolution.value.set(1/e,1/t),this.uniformsWeights.tDiffuse.value=this.edgesRT.texture,this.uniformsWeights.tArea.value=this.areaTexture,this.uniformsWeights.tSearch.value=this.searchTexture,this.materialWeights=new ot({defines:Object.assign({},io.defines),uniforms:this.uniformsWeights,vertexShader:io.vertexShader,fragmentShader:io.fragmentShader}),this.uniformsBlend=Qt.clone(ja.uniforms),this.uniformsBlend.resolution.value.set(1/e,1/t),this.uniformsBlend.tDiffuse.value=this.weightsRT.texture,this.materialBlend=new ot({uniforms:this.uniformsBlend,vertexShader:ja.vertexShader,fragmentShader:ja.fragmentShader}),this.fsQuad=new Qn(null)}render(e,t,n){this.uniformsEdges.tDiffuse.value=n.texture,this.fsQuad.material=this.materialEdges,e.setRenderTarget(this.edgesRT),this.clear&&e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.materialWeights,e.setRenderTarget(this.weightsRT),this.clear&&e.clear(),this.fsQuad.render(e),this.uniformsBlend.tColor.value=n.texture,this.fsQuad.material=this.materialBlend,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(),this.fsQuad.render(e))}setSize(e,t){this.edgesRT.setSize(e,t),this.weightsRT.setSize(e,t),this.materialEdges.uniforms.resolution.value.set(1/e,1/t),this.materialWeights.uniforms.resolution.value.set(1/e,1/t),this.materialBlend.uniforms.resolution.value.set(1/e,1/t)}getAreaTexture(){return"data:image/png;base64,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"}getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}dispose(){this.edgesRT.dispose(),this.weightsRT.dispose(),this.areaTexture.dispose(),this.searchTexture.dispose(),this.materialEdges.dispose(),this.materialWeights.dispose(),this.materialBlend.dispose(),this.fsQuad.dispose()}}});function wn(i){tl.push(i)}function Ld(i){for(let e of Dd)e.uniforms.uTime.value=i+e.userData.offset}function Yt(i=1){let e=i>>>0,t=()=>{e+=1831565813;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296};return t.range=(n,s)=>n+(s-n)*t(),t.int=(n,s)=>Math.floor(n+(s-n+1)*t()),t.pick=n=>n[Math.floor(t()*n.length)],t.chance=n=>t()<n,t.sign=()=>t()<.5?-1:1,t}function vi(i,e,t){return Math.max(e,Math.min(t,i))}function xt(i,e=2.2){let t=new Pe(i).multiplyScalar(e);return new Ot({color:t,toneMapped:!1,fog:!0})}function ht(i,e={}){return new It({color:i,roughness:.55,metalness:.25,...e})}function Ts(i,e={}){let{intensity:t=1.85,additive:n=!1,opacity:s=1,flicker:o=.18,scan:r=.2,seed:a=Math.random()*100,depthWrite:c=!n,renderOrder:l=0}=e,h=new re(i.image?.width||512,i.image?.height||512),f=new ot({uniforms:{uMap:{value:i},uTime:{value:0},uIntensity:{value:t*.68},uSeed:{value:a},uFlicker:{value:o},uScan:{value:r},uOpacity:{value:s},uAdditive:{value:n?1:0},uContentSize:{value:h}},vertexShader:Xy,fragmentShader:Yy,transparent:n,blending:n?cn:Dn,depthWrite:c,depthTest:!0,side:_t,toneMapped:!1,fog:!1});return f.userData.offset=a%13*1.7,f.userData.baseIntensity=t*.68,f.userData.contentSize=h,f.renderOrder=l,Dd.push(f),f}function Qi(){if(mr)return mr;let i=document.createElement("canvas");i.width=256,i.height=256;let e=i.getContext("2d"),t=e.createRadialGradient(128,128,0,128,128,128);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.12,"rgba(255,255,255,0.82)"),t.addColorStop(.3,"rgba(255,255,255,0.35)"),t.addColorStop(.58,"rgba(255,255,255,0.09)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,256,256),mr=new lr(i),mr.colorSpace=En,mr.needsUpdate=!0,mr}function $t(i,e=10,t=.5,n={}){let s=new kr({map:Qi(),color:new Pe(i),transparent:!0,opacity:t,blending:cn,depthWrite:!1,depthTest:n.depthTest!==!1,toneMapped:!1,fog:!1}),o=new Ma(s);return o.scale.set(e,e,1),Array.isArray(e)&&o.scale.set(e[0],e[1],1),o.renderOrder=n.renderOrder||3,o}function t0(i,e,t){el.subVectors(t,e);let n=el.length();return i.position.copy(e).add(t).multiplyScalar(.5),i.quaternion.setFromUnitVectors(qy,el.normalize()),n}function gr(i,e,t,n,s=6){let o=el.subVectors(e,i).length(),r=new Wn(t,Math.max(.02,o-t*2),4,s),a=new V(r,n);return t0(a,i,e),a.frustumCulled=!0,a}function so(i,e){i.traverse(t=>{t.layers.set(e)})}var Dd,tl,le,Xy,Yy,mr,qy,hb,el,$i=dt(()=>{wt();Dd=[],tl=[];le={cyan:3663615,ice:10155263,blue:3107839,pink:16728008,magenta:16720520,violet:9660159,amber:16757322,orange:16738870,red:16722493,green:5570480,white:14677759};Xy=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Yy=`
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
`;mr=null;qy=new w(0,1,0),hb=new w(0,0,1),el=new w});function Nd(i){let e=new lt(520,48,32),t=new ot({uniforms:{uTime:{value:0},uFlash:{value:0},uMode:{value:0}},vertexShader:Zy,fragmentShader:Ky,side:Sn,depthWrite:!1,fog:!1,toneMapped:!1}),n=new V(e,t);n.frustumCulled=!1,n.renderOrder=-20,i.add(n);let s=7+Math.random()*8,o=0;return wn((r,a)=>{t.uniforms.uTime.value=a,a>s&&(o=Math.random()>.45?.75+Math.random()*.35:.35,s=a+9+Math.random()*14),o*=Math.exp(-r*7.5),t.uniforms.uFlash.value=o}),{mesh:n,material:t}}var Zy,Ky,Ud=dt(()=>{wt();$i();Zy=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Ky=`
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
`});var ro,Od=dt(()=>{wt();ro=class i extends V{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new an;let n=this,s=t.color!==void 0?new Pe(t.color):new Pe(8355711),o=t.textureWidth||512,r=t.textureHeight||512,a=t.clipBias||0,c=t.shader||i.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,h=new Vn,f=new w,d=new w,u=new w,p=new Je,g=new w(0,0,-1),m=new yt,v=new w,M=new w,y=new yt,b=new Je,P=this.camera,S=new Ut(o,r,{samples:l,type:Xt}),R=new ot({name:c.name!==void 0?c.name:"unspecified",uniforms:Qt.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});R.uniforms.tDiffuse.value=S.texture,R.uniforms.color.value=s,R.uniforms.textureMatrix.value=b,this.material=R,this.onBeforeRender=function(T,O,x){if(d.setFromMatrixPosition(n.matrixWorld),u.setFromMatrixPosition(x.matrixWorld),p.extractRotation(n.matrixWorld),f.set(0,0,1),f.applyMatrix4(p),v.subVectors(d,u),v.dot(f)>0)return;v.reflect(f).negate(),v.add(d),p.extractRotation(x.matrixWorld),g.set(0,0,-1),g.applyMatrix4(p),g.add(u),M.subVectors(d,g),M.reflect(f).negate(),M.add(d),P.position.copy(v),P.up.set(0,1,0),P.up.applyMatrix4(p),P.up.reflect(f),P.lookAt(M),P.far=x.far,P.updateMatrixWorld(),P.projectionMatrix.copy(x.projectionMatrix),b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(P.projectionMatrix),b.multiply(P.matrixWorldInverse),b.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(f,d),h.applyMatrix4(P.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let E=P.projectionMatrix;y.x=(Math.sign(m.x)+E.elements[8])/E.elements[0],y.y=(Math.sign(m.y)+E.elements[9])/E.elements[5],y.z=-1,y.w=(1+E.elements[10])/E.elements[14],m.multiplyScalar(2/m.dot(y)),E.elements[2]=m.x,E.elements[6]=m.y,E.elements[10]=m.z+1-a,E.elements[14]=m.w,n.visible=!1;let z=T.getRenderTarget(),U=T.xr.enabled,B=T.shadowMap.autoUpdate;T.xr.enabled=!1,T.shadowMap.autoUpdate=!1,T.setRenderTarget(S),T.state.buffers.depth.setMask(!0),T.autoClear===!1&&T.clear(),T.render(O,P),T.xr.enabled=U,T.shadowMap.autoUpdate=B,T.setRenderTarget(z);let C=x.viewport;C!==void 0&&T.state.viewport(C),n.visible=!0},this.getRenderTarget=function(){return S},this.dispose=function(){S.dispose(),n.material.dispose()}}};ro.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`}});function $n(i,e,t,n,s,o){let r=2*Math.PI*s/4,a=Math.max(o-2*s,0),c=Math.PI/4;oo.copy(e),oo[n]=0,oo.normalize();let l=.5*r/(r+a),h=1-oo.angleTo(i)/c;return Math.sign(oo[t])===1?h*l:a/(r+a)+l+l*(1-h)}var oo,Ce,nl=dt(()=>{wt();oo=new w;Ce=class extends De{constructor(e=1,t=1,n=1,s=2,o=.1){if(s=s*2+1,o=Math.min(e/2,t/2,n/2,o),super(1,1,1,s,s,s),s===1)return;let r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;let a=new w,c=new w,l=new w(e,t,n).divideScalar(2).subScalar(o),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,u=h.length/6,p=new w,g=.5/s;for(let m=0,v=0;m<h.length;m+=3,v+=2)switch(a.fromArray(h,m),c.copy(a),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[m+0]=l.x*Math.sign(a.x)+c.x*o,h[m+1]=l.y*Math.sign(a.y)+c.y*o,h[m+2]=l.z*Math.sign(a.z)+c.z*o,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/u)){case 0:p.set(1,0,0),d[v+0]=$n(p,c,"z","y",o,n),d[v+1]=1-$n(p,c,"y","z",o,t);break;case 1:p.set(-1,0,0),d[v+0]=1-$n(p,c,"z","y",o,n),d[v+1]=1-$n(p,c,"y","z",o,t);break;case 2:p.set(0,1,0),d[v+0]=1-$n(p,c,"x","z",o,e),d[v+1]=$n(p,c,"z","x",o,n);break;case 3:p.set(0,-1,0),d[v+0]=1-$n(p,c,"x","z",o,e),d[v+1]=1-$n(p,c,"z","x",o,n);break;case 4:p.set(0,0,1),d[v+0]=1-$n(p,c,"x","y",o,e),d[v+1]=1-$n(p,c,"y","x",o,t);break;case 5:p.set(0,0,-1),d[v+0]=$n(p,c,"x","y",o,e),d[v+1]=1-$n(p,c,"y","x",o,t);break}}}});function yn(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},a=i[0].morphTargetsRelative,c=new Et,l=0;for(let h=0;h<i.length;++h){let f=i[h],d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in f.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;o[u]===void 0&&(o[u]=[]),o[u].push(f.attributes[u]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in f.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[u]===void 0&&(r[u]=[]),r[u].push(f.morphAttributes[u])}if(e){let u;if(t)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,u,h),l+=u}}if(t){let h=0,f=[];for(let d=0;d<i.length;++d){let u=i[d].index;for(let p=0;p<u.count;++p)f.push(u.getX(p)+h);h+=i[d].attributes.position.count}c.setIndex(f)}for(let h in o){let f=zd(o[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in r){let f=r[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<f;++d){let u=[];for(let g=0;g<r[h].length;++g)u.push(r[h][g][d]);let p=zd(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function zd(i){let e,t,n,s=-1,o=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*t}let r=new e(o),a=new Ht(r,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let f=c/t;for(let d=0,u=h.count;d<u;d++)for(let p=0;p<t;p++){let g=h.getComponent(d,p);a.setComponent(d+f,p,g)}}else r.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var il=dt(()=>{wt()});function Wd(i){n0=Math.max(1,i||1)}function fe(i,e){let t=i.replace("#",""),n=t.length===3?t.split("").map(a=>a+a).join(""):t,s=parseInt(n.slice(0,2),16),o=parseInt(n.slice(2,4),16),r=parseInt(n.slice(4,6),16);return`rgba(${s},${o},${r},${e})`}function On(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function at(i,e,t,n,s,o){let r=Math.min(o,Math.abs(n)/2,Math.abs(s)/2);i.beginPath(),i.moveTo(e+r,t),i.arcTo(e+n,t,e+n,t+s,r),i.arcTo(e+n,t+s,e,t+s,r),i.arcTo(e,t+s,e,t,r),i.arcTo(e,t,e+n,t,r),i.closePath()}function zn(i,e={}){let t=new lr(i);return t.colorSpace=En,t.anisotropy=n0,t.wrapS=e.wrapS??Kn,t.wrapT=e.wrapT??Kn,t.minFilter=Ri,t.magFilter=ln,t.generateMipmaps=!0,t.needsUpdate=!0,t}function ve(i,e,t,n,s={}){let{size:o=22,font:r=es,weight:a=600,fill:c="#ffffff",align:l="left",baseline:h="middle",alpha:f=1,glow:d=null,glowBlur:u=12,spacing:p=0}=s;if(i.save(),i.globalAlpha=f,i.font=`${a} ${o}px ${r}`,i.textBaseline=h,i.fillStyle=c,d&&(i.shadowColor=d,i.shadowBlur=u),!p){i.textAlign=l,i.fillText(e,t,n),i.restore();return}let g=[...e],m=g.map(y=>i.measureText(y).width+p),v=m.reduce((y,b)=>y+b,0)-p,M=l==="center"?t-v/2:l==="right"?t-v:t;i.textAlign="left",g.forEach((y,b)=>{i.fillText(y,M,n),M+=m[b]}),i.restore()}function i0(i,e,t,n,s,o={}){let{font:r=xn,weight:a=800,color:c="#ffffff",glow:l="#29e2ff",align:h="center",core:f="#ffffff",blur:d=s*.55,stroke:u=!1,strokeWidth:p=4}=o;i.save(),i.font=`${a} ${s}px ${r}`,i.textAlign=h,i.textBaseline="middle",i.lineJoin="round",i.shadowColor=l,i.shadowBlur=d,i.strokeStyle=l,i.fillStyle=l,u&&(i.lineWidth=p,i.strokeText(e,t,n)),i.fillText(e,t,n),i.shadowBlur=Math.max(4,d*.24),i.fillStyle=c,i.fillText(e,t,n),i.shadowBlur=0,i.fillStyle=f,i.globalAlpha=.32,i.fillText(e,t,n),i.restore()}function sl(i,e,t,n,s,o={}){let r=i.createLinearGradient(0,0,e,t);r.addColorStop(0,"#030612"),r.addColorStop(.52,"#071026"),r.addColorStop(1,fe(n.c,.24)),i.fillStyle=r,i.fillRect(0,0,e,t),i.save(),i.globalAlpha=.07,i.strokeStyle=n.a,i.lineWidth=1;let a=o.grid||32;for(let c=a;c<e;c+=a)i.beginPath(),i.moveTo(c,0),i.lineTo(c,t),i.stroke();for(let c=a;c<t;c+=a)i.beginPath(),i.moveTo(0,c),i.lineTo(e,c),i.stroke();i.restore(),i.save();for(let c=0;c<46;c++){i.globalAlpha=s.range(.08,.36),i.fillStyle=s.chance(.5)?n.a:"#ffffff";let l=s.range(.8,2.2);i.fillRect(s.range(0,e),s.range(0,t),l,l)}i.restore()}function ws(i,e,t,n,s=18,o=28,r=2){i.save(),i.strokeStyle=n,i.lineWidth=r,i.shadowColor=n,i.shadowBlur=8;let a=[[s,s,1,1],[e-s,s,-1,1],[s,t-s,1,-1],[e-s,t-s,-1,-1]];for(let[c,l,h,f]of a)i.beginPath(),i.moveTo(c+h*o,l),i.lineTo(c,l),i.lineTo(c,l+f*o),i.stroke();i.restore()}function qd(i,e,t,n,s,o="#ffd35a",r="#0a0a10",a=18){i.save(),at(i,e,t,n,s,3),i.clip(),i.fillStyle=r,i.fillRect(e,t,n,s),i.fillStyle=o;for(let c=-s;c<n+s;c+=a*2)i.beginPath(),i.moveTo(e+c,t+s),i.lineTo(e+c+s,t),i.lineTo(e+c+s+a,t),i.lineTo(e+c+a,t+s),i.closePath(),i.fill();i.restore()}function Zd(i,e,t,n,s,o,r={}){let{light:a="rgba(255,255,255,0.28)",dark:c="rgba(0,0,0,0.55)",lineWidth:l=2}=r,h=l;i.save(),i.strokeStyle=c,i.lineWidth=h,at(i,e,t,n,s,o),i.stroke(),i.strokeStyle=a,i.lineWidth=Math.max(1,h*.5),i.beginPath(),i.moveTo(e+o,t+h*.5),i.lineTo(e+n-o,t+h*.5),i.moveTo(e+h*.5,t+o),i.lineTo(e+h*.5,t+s-o),i.stroke(),i.strokeStyle="rgba(0,0,0,0.38)",i.beginPath(),i.moveTo(e+o,t+s-h*.5),i.lineTo(e+n-o,t+s-h*.5),i.moveTo(e+n-h*.5,t+o),i.lineTo(e+n-h*.5,t+s-o),i.stroke(),i.restore()}function Rt(i,e,t,n=3,s="rgba(165,205,240,0.75)"){i.save(),i.fillStyle="rgba(2,5,11,0.7)",i.beginPath(),i.arc(e,t,n*1.25,0,Math.PI*2),i.fill();let o=i.createRadialGradient(e-n*.45,t-n*.5,n*.08,e,t,n*1.05);o.addColorStop(0,"rgba(255,255,255,0.92)"),o.addColorStop(.35,s),o.addColorStop(.8,"rgba(48,76,112,0.9)"),o.addColorStop(1,"rgba(2,5,11,0.95)"),i.fillStyle=o,i.beginPath(),i.arc(e,t,n,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(2,6,12,0.7)",i.lineWidth=Math.max(.8,n*.26),i.beginPath(),i.moveTo(e-n*.58,t-n*.2),i.lineTo(e+n*.58,t+n*.2),i.stroke(),i.restore()}function fi(i,e,t,n={}){let{vertical:s=[1/3,2/3],horizontal:o=[],dark:r="rgba(0,0,0,0.26)",light:a="rgba(255,255,255,0.06)",width:c=1.4,inset:l=0}=n;i.save();for(let h of s){let f=e*h;i.fillStyle=r,i.fillRect(f,l,c,t-l*2),i.fillStyle=a,i.fillRect(f+c,l,1,t-l*2)}for(let h of o){let f=t*h;i.fillStyle=r,i.fillRect(l,f,e-l*2,c),i.fillStyle=a,i.fillRect(l,f+c,e-l*2,1)}i.restore()}function ao(i,e,t,n,s={}){let{count:o=50,alpha:r=.1,area:a=[0,0,e,t]}=s,[c,l,h,f]=a;i.save();for(let d=0;d<o;d++){let u=c+n.range(0,h),p=l+n.range(0,f),g=n.range(.6,2.1);i.globalAlpha=n.range(.02,r),i.fillStyle=n.chance(.35)?"#ffffff":"#8fbfe8",i.fillRect(u,p,g,g*n.range(.6,1.4))}i.restore()}function Rs(i,e,t,n,s={}){let{streaks:o=14,drops:r=14,alpha:a=.16,color:c="#cdeeff",edge:l=.22}=s;i.save();for(let h=0;h<o;h++){let f=n.range(0,e);l>0&&n.chance(.65)&&(f=n.chance(.5)?n.range(0,e*l):n.range(e*(1-l),e));let d=n.range(-t*.08,t*.72),u=n.range(t*.1,t*.34),p=n.range(-e*.006,e*.006),g=i.createLinearGradient(f,d,f+p,d+u);g.addColorStop(0,fe(c,0)),g.addColorStop(.35+n()*.2,fe(c,n.range(a*.22,a))),g.addColorStop(1,fe(c,0)),i.fillStyle=g,i.fillRect(f,d,n.range(1.1,2.6),u)}for(let h=0;h<r;h++){let f=n.range(0,e),d=n.range(0,t);l>0&&n.chance(.6)&&(f=n.chance(.5)?n.range(0,e*l*1.3):n.range(e*(1-l*1.3),e),d=n.range(0,t));let u=n.range(1,3),p=i.createRadialGradient(f-u*.3,d-u*.35,0,f,d,u);p.addColorStop(0,fe("#ffffff",a*1.4)),p.addColorStop(.5,fe(c,a*.55)),p.addColorStop(1,fe(c,0)),i.fillStyle=p,i.beginPath(),i.arc(f,d,u,0,Math.PI*2),i.fill()}i.restore()}function s0(i,e,t,n={}){let{alpha:s=.05,bands:o=2,start:r=.06,gap:a=.4,span:c=.16,lean:l=.14}=n;i.save(),i.globalCompositeOperation="screen";for(let h=0;h<o;h++){let f=e*(r+a*h),d=e*c,u=i.createLinearGradient(f,0,f+d,t);u.addColorStop(0,fe("#ffffff",s)),u.addColorStop(.45,fe("#bfe9ff",s*.42)),u.addColorStop(1,fe("#ffffff",0)),i.fillStyle=u,i.beginPath(),i.moveTo(f,0),i.lineTo(f+d,0),i.lineTo(f+d-e*l,t),i.lineTo(f-e*l,t),i.closePath(),i.fill()}i.restore()}function jy(i,e,t,n={}){let{alpha:s=.03,step:o=5,color:r="#02060f"}=n;i.save();for(let a=1;a<t;a+=o)i.globalAlpha=s*(a%(o*2)===1?1:.55),i.fillStyle=r,i.fillRect(0,a,e,1);i.restore()}function Qy(i,e,t,n,s={}){let{count:o=2,alpha:r=.16,colors:a=["#35e9ff","#ff3fc8"],yMin:c=.28,yMax:l=.72}=s;i.save(),i.globalCompositeOperation="screen";for(let h=0;h<o;h++){let f=t*n.range(c,l),d=n.range(1,2.4),u=e*n.range(.05,.25),p=e*n.range(.32,.7);i.globalAlpha=r*n.range(.55,1),i.fillStyle=n.pick(a),i.fillRect(u,f,p,d)}i.restore()}function ts(i,e,t,n,s={}){let{sheen:o=.05,sheenBands:r=2,sheenSpan:a=.16,rain:c=.16,rainColor:l="#cdeeff",rainStreaks:h=14,rainDrops:f=14,rainEdge:d=.22,scan:u=.03,dust:p=48,dustAlpha:g=.1,bevelInset:m=7,bevelRadius:v=12,bevelLight:M="rgba(255,255,255,0.26)",bevelDark:y="rgba(0,0,0,0.55)",bevelWidth:b=2,screws:P=!0,screwTone:S="rgba(170,208,240,0.72)",screwSize:R=3,screwXs:T=[.28,.72],screwYs:O=[.5],microText:x="",microX:E=e/2,microY:z=t-m-8,microColor:U="rgba(206,234,255,0.44)",microSize:B=9.5,tears:C=0,tearColors:L=null}=s;if(o>0&&s0(i,e,t,{alpha:o,bands:r,span:a}),c>0&&Rs(i,e,t,n,{streaks:h,drops:f,alpha:c,color:l,edge:d}),u>0&&jy(i,e,t,{alpha:u}),p>0&&ao(i,e,t,n,{count:p,alpha:g}),C>0&&Qy(i,e,t,n,{count:C,colors:L||void 0}),m>=0&&Zd(i,m,m,e-m*2,t-m*2,v,{light:M,dark:y,lineWidth:b}),P){for(let N of T)Rt(i,e*N,m+4,R,S),Rt(i,e*N,t-m-4,R,S);for(let N of O)Rt(i,m+4,t*N,R,S),Rt(i,e-m-4,t*N,R,S)}x&&ve(i,x,E,z,{size:B,font:es,weight:600,fill:U,align:"center",baseline:"middle",spacing:1.4})}function Kd(i=0){let e=Fd[i%Fd.length],t=Yt(900+i*31),n=512,s=16,o=16,r=n/s,a=n/o,c=On(n,n),l=c.getContext("2d"),h=l.createLinearGradient(0,0,0,n);h.addColorStop(0,e.bg),h.addColorStop(1,"#02050b"),l.fillStyle=h,l.fillRect(0,0,n,n),l.save();for(let d=0;d<46;d++)l.globalAlpha=t.range(.015,.055),l.fillStyle=t.chance(.55)?"#9fc4ff":"#000000",l.fillRect(t.range(0,n),t.range(0,n),t.range(.6,1.6),t.range(30,170));l.restore();for(let d=0;d<o;d++){let u=d*a;l.fillStyle="rgba(2,5,11,0.66)",l.fillRect(0,u,n,4),l.fillStyle="rgba(130,180,255,0.055)",l.fillRect(0,u+4,n,1.2),l.fillStyle="rgba(150,195,255,0.06)",l.fillRect(0,u-.8,n,.8),l.fillStyle="rgba(2,4,9,0.3)",l.fillRect(0,u+4,n,1.8)}for(let d=0;d<s;d++){let u=d*r;d%5===4&&t.chance(.35)?(l.fillStyle="rgba(4,8,16,0.86)",l.fillRect(u+1,0,r-2,n),l.fillStyle=fe(e.lit[0],.11),l.fillRect(u+r*.46,0,1.5,n),l.fillStyle="rgba(0,0,0,0.42)",l.fillRect(u+r-3.6,0,2.4,n),l.fillStyle=fe(e.lit[0],.16),l.fillRect(u+2.4,0,.9,n)):(l.fillStyle="rgba(4,7,14,0.68)",l.fillRect(u,0,2.2,n),l.fillStyle="rgba(140,185,255,0.08)",l.fillRect(u+2.2,0,.8,n))}l.save();for(let[d,u]of[[.125,.08],[.625,.05],[.875,.075]]){let p=Math.round(d*n)+.5;l.fillStyle="rgba(2,5,10,0.48)",l.fillRect(p-1.2,0,2.4,n),l.fillStyle=`rgba(150,195,255,${u})`,l.fillRect(p-.8,0,.7,n);for(let g=20;g<n;g+=64)l.fillStyle="rgba(4,9,17,0.62)",l.fillRect(p-2.4,g,4.8,2),l.fillStyle="rgba(160,205,255,0.1)",l.fillRect(p-2.4,g-1,4.8,.7)}l.restore();for(let d=0;d<o;d++)for(let u=0;u<s;u++){let p=u*r+5.2,g=d*a+7,m=r-10.4,v=a-12.5,M=l.createLinearGradient(p,g,p+m*.6,g+v);M.addColorStop(0,fe(e.lit[0],.075)),M.addColorStop(.45,e.off),M.addColorStop(1,"#040a15"),l.fillStyle=M,l.fillRect(p,g,m,v);let y=e.p;t.chance(.075)&&(y=.9);let b=t.chance(y),P=t.pick(e.lit),S=b?t.chance(.3)?"half":"full":"off";if(S==="off"){if(t.chance(.28)){let E=g+v*t.range(.55,.8);l.fillStyle="rgba(80,120,170,0.07)",l.fillRect(p+1,E,m-2,1.2),t.chance(.5)&&(l.fillStyle="rgba(3,7,14,0.52)",l.fillRect(p+1+t.range(1,7),E-t.range(3,7),t.range(4,9),t.range(3,7)))}t.chance(.16)&&(l.fillStyle="rgba(150,180,220,0.05)",l.fillRect(p+t.range(1,m-4),g+1,t.range(2,5),v-2)),t.chance(.4)&&(l.save(),l.globalAlpha=t.range(.05,.12),l.fillStyle="#cfe7ff",l.beginPath(),l.moveTo(p+m*.12,g),l.lineTo(p+m*.34,g),l.lineTo(p-m*.06,g+v),l.lineTo(p-m*.28,g+v),l.closePath(),l.fill(),l.restore()),t.chance(.12)&&(l.fillStyle="rgba(170,215,255,0.1)",l.fillRect(p+t.range(3,m-3),g+1,.8,t.range(4,v*.7))),l.fillStyle="rgba(2,5,11,0.55)",l.fillRect(p,g,m,1.4),l.fillRect(p,g,1.2,v),l.fillStyle="rgba(150,195,255,0.15)",l.fillRect(p,g+v,m,1),l.fillStyle="rgba(160,205,255,0.09)",l.fillRect(p+m,g,1,v);continue}let R=l.createLinearGradient(0,g,0,g+v),T=S==="half"?t.range(.34,.58):t.range(.62,.97),O=S==="half"?t.range(.1,.24):t.range(.24,.55);R.addColorStop(0,fe(P,T)),R.addColorStop(.55,fe(P,(T+O)*.5)),R.addColorStop(1,fe(P,O)),l.fillStyle=R,l.fillRect(p,g,m,v);let x=l.createLinearGradient(0,g+v*.32,0,g+v);if(x.addColorStop(0,"rgba(2,6,14,0)"),x.addColorStop(1,"rgba(2,6,14,0.42)"),l.fillStyle=x,l.fillRect(p,g+v*.32,m,v*.68),t.chance(.32)){let E=t.range(.16,.4),z=t.chance(.45)?t.range(.1,.3):0;l.save(),l.globalAlpha=.36,l.fillStyle=t.chance(.5)?"#030812":P,l.fillRect(p,g,m*E,v),z&&l.fillRect(p+m*(1-z),g,m*z,v),l.globalAlpha=.2,l.fillStyle="#000000";for(let U=0;U<3;U++)l.fillRect(p+m*E*(.24+U*.25),g,.9,v),z&&l.fillRect(p+m*(1-z*(.3+U*.25)),g,.9,v);l.restore()}if(t.chance(.36)){let E=t.range(.2,.68),z=g+.5,U=v*E;l.save(),l.globalAlpha=.34,l.fillStyle="rgba(3,7,15,0.8)",l.fillRect(p,z,m,U),l.globalAlpha=.24,l.fillStyle="#dfefff";let B=Math.max(2.4,U/t.range(5,8));for(let C=z+1;C<z+U;C+=B)l.fillRect(p+.6,C,m-1.2,.7);l.fillStyle="rgba(3,7,15,0.82)",l.fillRect(p+m-2.2,z,1.6,U+1),l.restore()}if(t.chance(.46)){let E=p+t.range(2.4,m-7),z=t.range(2.8,5.4),U=g+2.2,B=l.createRadialGradient(E+z/2,U,.5,E+z/2,U,m*.62);B.addColorStop(0,"rgba(255,255,255,0.3)"),B.addColorStop(.4,fe(P,S==="half"?.08:.14)),B.addColorStop(1,"rgba(0,0,0,0)"),l.fillStyle=B,l.fillRect(p,g,m,v*.72),l.fillStyle="rgba(255,255,255,0.76)",l.fillRect(E,U,z,1.4)}if(t.chance(.32)){let E=g+v*t.range(.66,.82),z=p+m*t.range(.08,.34),U=m*t.range(.32,.64);l.fillStyle="rgba(3,7,14,0.44)",l.fillRect(z,E,U,g+v-E+1),l.fillStyle="rgba(3,7,14,0.5)",l.fillRect(z+U*.12,E+1.2,U*.66,1.1),t.chance(.55)&&(l.fillStyle=fe(P,S==="half"?.4:.58),l.fillRect(z+U*t.range(.24,.6),E-t.range(2.6,5),3.4,2.6))}if(t.chance(.17)){let E=p+m*t.range(.16,.84),z=g+v*t.range(.4,.58),U=t.range(1.7,2.5);l.fillStyle="rgba(2,5,11,0.55)",l.beginPath(),l.arc(E,z,U,0,Math.PI*2),l.fill(),l.beginPath(),l.ellipse(E,z+U+(g+v-z)*.34,U*1.25,(g+v-z)*.34,0,0,Math.PI*2),l.fill(),l.fillRect(E-U*1.25,z+U,U*2.5,Math.max(0,g+v-z-U))}if(t.chance(.34)){let E=p+m*t.range(.36,.64);l.fillStyle="rgba(4,8,16,0.62)",l.fillRect(E,g,2.2,v),l.fillStyle="rgba(200,225,255,0.16)",l.fillRect(E+2.2,g,.8,v)}l.save(),l.globalAlpha=t.range(.07,.16),l.fillStyle="#e4f4ff",l.beginPath(),l.moveTo(p+m*.16,g),l.lineTo(p+m*.37,g),l.lineTo(p-m*.02,g+v),l.lineTo(p-m*.23,g+v),l.closePath(),l.fill(),l.restore(),l.fillStyle="rgba(2,5,11,0.55)",l.fillRect(p,g,m,1.4),l.fillRect(p,g,1.2,v),l.fillStyle="rgba(235,246,255,0.2)",l.fillRect(p,g,m,.7),l.fillRect(p+m,g,1,v),l.fillStyle="rgba(150,195,255,0.2)",l.fillRect(p,g+v,m,1)}for(let d=0;d<o;d++)for(let u=0;u<s;u++){let p=u*r+5.2,g=d*a+7,m=r-10.4,v=a-12.5;if(t.chance(.022)){let M=t.range(7,10.2),y=t.range(3.4,4.6),b=p+m*t.range(.36,.56),P=g+v+.7;l.fillStyle="rgba(2,5,10,0.58)",l.fillRect(b+.6,P+y,M,1.2);let S=l.createLinearGradient(b,P,b,P+y);S.addColorStop(0,"#16243a"),S.addColorStop(1,"#070e1a"),l.fillStyle=S,l.fillRect(b,P,M,y),l.strokeStyle="rgba(160,205,255,0.2)",l.lineWidth=.8,l.strokeRect(b+.4,P+.4,M-.8,y-.8),l.fillStyle="rgba(2,5,10,0.55)";for(let R=1;R<=2;R++)l.fillRect(b+1.2,P+y*.3*R,M-2.4,.6);l.fillStyle="rgba(140,190,255,0.16)",l.beginPath(),l.arc(b+M*.78,P+y*.5,y*.24,0,Math.PI*2),l.fill()}else if(t.chance(.014)){let M=t.range(3.8,5.2),y=p+m*t.range(.12,.78),b=g+v-.3;l.fillStyle="rgba(2,5,10,0.55)",l.fillRect(y+.4,b+2.6,M,1),l.fillStyle="#0d1a2b",l.fillRect(y,b,M,3),l.fillStyle="rgba(125,205,165,0.35)",l.beginPath(),l.ellipse(y+M*.32,b-1.6,1.8,3,-.5,0,Math.PI*2),l.fill(),l.beginPath(),l.ellipse(y+M*.68,b-1.1,1.5,2.5,.4,0,Math.PI*2),l.fill()}}for(let d=0;d<26;d++){let u=t.range(0,n),p=t.range(0,n*.9),g=t.range(12,64),m=l.createLinearGradient(0,p,0,p+g);m.addColorStop(0,"rgba(2,5,10,0.2)"),m.addColorStop(1,"rgba(2,5,10,0)"),l.fillStyle=m,l.fillRect(u,p,t.range(.9,2.2),g)}let f=l.createLinearGradient(0,0,n,n);return f.addColorStop(0,"rgba(52,127,255,0.06)"),f.addColorStop(.45,"rgba(0,0,0,0)"),f.addColorStop(.8,"rgba(255,76,208,0.035)"),l.fillStyle=f,l.fillRect(0,0,n,n),l.save(),l.globalCompositeOperation="screen",l.globalAlpha=.035,l.fillStyle="#6fdcff",l.beginPath(),l.moveTo(n*.05,0),l.lineTo(n*.18,0),l.lineTo(n*.02,n),l.lineTo(0,n),l.lineTo(0,n*.2),l.closePath(),l.fill(),l.fillStyle="#ff6ad5",l.beginPath(),l.moveTo(n*.78,0),l.lineTo(n*.86,0),l.lineTo(n*.98,n),l.lineTo(n*.9,n),l.closePath(),l.fill(),l.restore(),Rs(l,n,n,t,{streaks:22,drops:18,alpha:.13,color:"#bfe6ff",edge:.3}),ao(l,n,n,t,{count:70,alpha:.08}),zn(c,{wrapS:Tn,wrapT:Tn})}function kd(i,e,t,n,s){sl(i,e,t,n,s),fi(i,e,t,{vertical:[1/3,2/3],horizontal:[.5],dark:"rgba(0,0,0,0.24)",light:"rgba(255,255,255,0.055)"});let o=e*.5,r=t*.43,a=e*.375;i.save(),i.strokeStyle=fe(n.b,.12),i.lineWidth=34,i.beginPath(),i.arc(o,r,a*1.2,0,Math.PI*2),i.stroke();let c=[{r:a,color:n.a,lw:24,from:-1.25,to:1.95},{r:a*.83,color:n.b,lw:17,from:.75,to:3.75},{r:a*.67,color:n.d,lw:12,from:-.3,to:2.5},{r:a*.52,color:n.c,lw:26,from:2.9,to:5.7}];for(let h of c)i.strokeStyle=h.color,i.lineWidth=h.lw,i.shadowColor=h.color,i.shadowBlur=24,i.beginPath(),i.arc(o,r,h.r,h.from,h.to),i.stroke(),i.shadowBlur=0,i.strokeStyle=fe("#ffffff",.28),i.lineWidth=Math.max(2,h.lw*.14),i.beginPath(),i.arc(o,r,h.r,h.from+.05,h.to-.05),i.stroke(),i.strokeStyle=fe("#ffffff",.5),i.lineWidth=Math.max(1.2,h.lw*.08),i.beginPath(),i.arc(o,r,h.r+h.lw*.18,h.from+.18,h.from+.55),i.stroke(),i.strokeStyle=fe(h.color===n.b?n.a:n.b,.22),i.lineWidth=Math.max(1.5,h.lw*.12),i.beginPath(),i.arc(o,r,h.r-h.lw*.46,h.from+.3,h.to-.2),i.stroke();let l=i.createRadialGradient(o-30,r-36,6,o,r,a*.36);l.addColorStop(0,"#ffffff"),l.addColorStop(.22,n.a),l.addColorStop(.7,n.c),l.addColorStop(1,"#12072b"),i.fillStyle=l,i.shadowColor=n.a,i.shadowBlur=30,i.beginPath(),i.arc(o,r,a*.34,0,Math.PI*2),i.fill(),i.shadowBlur=0,i.fillStyle="#03060f",i.beginPath(),i.arc(o,r,a*.19,0,Math.PI*2),i.fill(),i.fillStyle=n.b,i.beginPath(),i.arc(o+a*.03,r-a*.035,a*.085,0,Math.PI*2),i.fill(),i.fillStyle="#ffffff",i.beginPath(),i.arc(o-a*.02,r-a*.09,a*.028,0,Math.PI*2),i.fill(),i.globalCompositeOperation="destination-out";for(let[h,f]of[[r-a*.96,9],[r+a*.96,9]])i.fillStyle="rgba(0,0,0,0.9)",i.fillRect(o-a*1.15,h-f/2,a*2.3,f);i.restore(),i.save(),i.strokeStyle=fe(n.d,.7),i.lineWidth=2;for(let h=0;h<16;h++){let f=h/16*Math.PI*2,d=a*1.055,u=a*(h%4===0?1.14:1.105);i.beginPath(),i.moveTo(o+Math.cos(f)*d,r+Math.sin(f)*d),i.lineTo(o+Math.cos(f)*u,r+Math.sin(f)*u),i.stroke()}i.restore(),ve(i,"NEO\u2014VISION",26,28,{size:17,fill:fe("#dcf4ff",.86),spacing:2.4}),ve(i,"SYNC / 88.4",e-26,28,{size:15,fill:n.a,align:"right",spacing:1.6}),ve(i,"ALL EYES ON THE NIGHT",o,t-62,{size:27,weight:700,font:xn,fill:"#f4fcff",align:"center",spacing:2.6,glow:n.a,glowBlur:12}),ve(i,"\u89C6\u7EBF \xB7 \u6C38\u4E0D\u95ED\u773C",o,t-30,{size:15,font:Bt,fill:n.b,align:"center",spacing:5}),ts(i,e,t,s,{microText:"SER.08 / A-04 \xB7 REV.C",microY:t-15,tears:2,tearColors:[n.a,n.b],sheenSpan:.18}),ws(i,e,t,fe(n.a,.8),16,24,2)}function $y(i,e,t,n,s){sl(i,e,t,n,s),fi(i,e,t,{vertical:[.25,.5,.75],horizontal:[.22,.8],dark:"rgba(0,0,0,0.22)",light:"rgba(255,255,255,0.05)"});let o=e*.5,r=t*.44;i.save(),i.translate(o,r);let a=i.createRadialGradient(0,0,10,0,0,e*.52);a.addColorStop(0,fe(n.a,.34)),a.addColorStop(.55,fe(n.c,.12)),a.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=a,i.fillRect(-e,-t,e*2,t*2),i.rotate(Math.PI/4);let c=[[e*.33,n.a,16,0],[e*.265,n.b,11,0],[e*.2,n.d,8,0],[e*.13,n.c,20,1]];for(let[l,h,f,d]of c){if(d){let u=i.createLinearGradient(-l,-l,l,l);u.addColorStop(0,n.c),u.addColorStop(.5,n.a),u.addColorStop(1,"#11051f"),i.fillStyle=u,i.shadowColor=n.a,i.shadowBlur=26,i.fillRect(-l,-l,l*2,l*2),i.shadowBlur=0}i.strokeStyle=h,i.lineWidth=f,i.shadowColor=h,i.shadowBlur=18,i.strokeRect(-l,-l,l*2,l*2),i.shadowBlur=0,i.strokeStyle=fe("#ffffff",.2),i.lineWidth=Math.max(1.2,f*.16),i.strokeRect(-l+f*.38,-l+f*.38,l*2-f*.76,l*2-f*.76)}i.fillStyle="#030713",i.fillRect(-e*.075,-e*.075,e*.15,e*.15),i.rotate(-Math.PI/4),i0(i,"N",0,2,64,{color:"#ffffff",glow:n.a,blur:16,weight:800}),i.restore(),i.save(),i.beginPath(),i.moveTo(o,r-e*.33),i.lineTo(o+e*.33,r),i.lineTo(o,r+e*.33),i.lineTo(o-e*.33,r),i.closePath(),i.clip(),i.globalAlpha=.22,i.fillStyle="#020612";for(let l=-t;l<e*2;l+=16)i.fillRect(l,0,4,t);i.restore(),ve(i,"DIAMOND",26,30,{size:17,fill:fe("#e8f7ff",.82),spacing:2.2}),ve(i,"S/08",e-26,30,{size:15,fill:n.b,align:"right",spacing:1.8}),ve(i,"NOVA INDUSTRIES",o,t-64,{size:28,weight:700,font:xn,fill:"#f4fcff",align:"center",spacing:3,glow:n.a,glowBlur:12}),ve(i,"\u672A \u6765 \u80FD \u6E90 \xB7 \u70B9 \u4EAE \u6C38 \u591C",o,t-30,{size:15,font:Bt,fill:n.a,align:"center",spacing:4}),ts(i,e,t,s,{microText:"NOVA / N-08 \xB7 OPTICAL",microY:t-15,tears:2,tearColors:[n.a,n.c]}),ws(i,e,t,fe(n.a,.72),16,24,2)}function Gd(i,e,t,n,s,o){let r=s.pick(Xd).slice(0,s.chance(.55)?2:3);if(i.save(),o===0){let a=i.createLinearGradient(0,0,e*.35,t);a.addColorStop(0,n.b),a.addColorStop(.43,n.a),a.addColorStop(1,n.c),i.fillStyle=a,i.fillRect(0,0,e,t),fi(i,e,t,{vertical:[1/3,2/3],dark:"rgba(3,8,20,0.1)",light:"rgba(255,255,255,0.14)"}),i.globalAlpha=.92,i.fillStyle=n.ink,i.beginPath(),i.moveTo(0,t*.88),i.lineTo(e,t*.76),i.lineTo(e,t),i.lineTo(0,t),i.closePath(),i.fill(),i.globalAlpha=.16,i.fillStyle="#ffffff",i.beginPath(),i.moveTo(0,0),i.lineTo(e*.64,0),i.lineTo(0,t*.54),i.closePath(),i.fill(),i.globalAlpha=.15,i.strokeStyle="#ffffff",i.lineWidth=2;for(let f=0;f<9;f++)i.beginPath(),i.arc(e*.88,t*.15,30+f*30,.2,1.5),i.stroke();i.globalAlpha=1,i.fillStyle=n.ink,i.fillRect(0,0,e,96),ve(i,`CITY LIGHT / ${String(s.int(1,99)).padStart(2,"0")}`,24,34,{size:16,fill:n.a,spacing:2}),ve(i,"2088",e-24,34,{size:16,fill:fe("#ffffff",.8),align:"right",spacing:3}),i.fillStyle=fe(n.a,.7),i.fillRect(24,66,e-48,2);let c=[...r],h=(t-176)/c.length;i.fillStyle=n.ink,i.textAlign="center",i.textBaseline="middle",i.font=`900 ${Math.min(206,h*.86)}px ${Bt}`,c.forEach((f,d)=>{let u=118+h*(d+.46);i.save(),i.shadowColor=fe("#ffffff",.76),i.shadowBlur=10,i.fillStyle=n.ink,i.fillText(f,e*.5,u),i.restore(),i.save(),i.globalAlpha=.28,i.fillStyle="#ffffff",i.fillText(f,e*.5,u-3),i.restore()}),ve(i,"24H \xB7 OPEN",24,t-26,{size:16,fill:n.a,spacing:2.4}),ve(i,"NO. 08",e-24,t-26,{size:16,fill:fe("#ffffff",.75),align:"right",spacing:2.4}),ts(i,e,t,s,{bevelInset:9,bevelRadius:16,bevelLight:"rgba(255,255,255,0.5)",bevelDark:"rgba(2,6,16,0.55)",screwTone:"rgba(255,255,255,0.55)",screwXs:[.36,.64],sheen:.075,rain:.14,rainStreaks:18,rainDrops:16,scan:.024,dust:58,dustAlpha:.09,microText:`UNIT ${String(s.int(1,99)).padStart(2,"0")} / 24H \xB7 OPEN`,microY:82,microColor:"rgba(220,240,255,0.55)"}),ws(i,e,t,fe(n.ink,.8),14,22,2)}else{sl(i,e,t,n,s,{grid:36}),fi(i,e,t,{vertical:[.333,.667],horizontal:[.33,.66],dark:"rgba(0,0,0,0.22)",light:"rgba(255,255,255,0.05)"});let a=i.createRadialGradient(e*.5,t*.42,20,e*.5,t*.5,t*.56);a.addColorStop(0,fe(n.c,.28)),a.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=a,i.fillRect(0,0,e,t),i.strokeStyle=fe(n.a,.72),i.lineWidth=4,at(i,26,26,e-52,t-52,26),i.shadowColor=n.a,i.shadowBlur=16,i.stroke(),i.shadowBlur=0,i.strokeStyle=fe("#ffffff",.18),i.lineWidth=1.5,at(i,36,36,e-72,t-72,20),i.stroke(),ve(i,"OPEN ALL NIGHT",e*.5,74,{size:17,fill:fe("#e8f8ff",.82),align:"center",spacing:3}),ve(i,"01 \u2014 99",e*.5,102,{size:13,fill:n.b,align:"center",spacing:3});let c=[...r],l=148,f=(t-118-l)/c.length,d=Math.min(188,f*.82);c.forEach((u,p)=>{let g=l+f*(p+.47),m=i.createLinearGradient(0,g-d/2,0,g+d/2);m.addColorStop(0,"#ffffff"),m.addColorStop(.35,n.a),m.addColorStop(.65,n.a),m.addColorStop(1,n.c),i.save(),i.font=`900 ${d}px ${Bt}`,i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",i.shadowColor=n.a,i.shadowBlur=26,i.fillStyle=n.a,i.fillText(u,e*.5,g),i.shadowBlur=0,i.strokeStyle=fe("#ffffff",.86),i.lineWidth=2.5,i.strokeText(u,e*.5,g),i.fillStyle=m,i.globalAlpha=.92,i.fillText(u,e*.5,g),i.restore()}),i.fillStyle=n.b,i.fillRect(e*.5-44,t-100,88,3),ve(i,"NIGHT CITY SIGNAL",e*.5,t-74,{size:14,fill:fe("#e6f8ff",.8),align:"center",spacing:2.6}),ve(i,"24H",e*.5,t-49,{size:20,fill:n.b,align:"center",spacing:6}),ts(i,e,t,s,{bevelInset:10,bevelRadius:18,sheen:.055,rain:.18,rainStreaks:16,scan:.03,dust:56,dustAlpha:.09,microText:"SIGNAL UNIT 08 / DARK MODE",tears:2,tearColors:[n.a,n.b]}),ws(i,e,t,fe(n.b,.8),42,18,2)}i.restore()}function ex(i,e,t,n,s){let o=s.pick(Jy),r=s.chance(.5);i.save();let a=i.createLinearGradient(0,0,e,t*.6);a.addColorStop(0,"#030614"),a.addColorStop(.55,"#08102a"),a.addColorStop(1,fe(n.c,.36)),i.fillStyle=a,i.fillRect(0,0,e,t),fi(i,e,t,{vertical:[.25,.5,.75],horizontal:[.55],dark:"rgba(0,0,0,0.22)",light:"rgba(255,255,255,0.05)"});let c=r?e*.2:e*.8,l=t*.48,h=t*.42,f=i.createLinearGradient(0,l-h,0,l+h);f.addColorStop(0,n.b),f.addColorStop(.45,n.a),f.addColorStop(1,fe(n.c,.28)),i.save(),i.globalAlpha=.9,i.fillStyle=f,i.shadowColor=n.b,i.shadowBlur=40,i.beginPath(),i.arc(c,l,h,0,Math.PI*2),i.fill(),i.restore(),i.save(),i.strokeStyle=fe("#ffffff",.35),i.lineWidth=3,i.beginPath(),i.arc(c,l,h*.97,Math.PI*1.08,Math.PI*1.5),i.stroke(),i.strokeStyle=fe(n.d,.28),i.lineWidth=2,i.beginPath(),i.arc(c,l,h*.78,0,Math.PI*2),i.stroke(),i.restore(),i.save(),i.fillStyle="#050a1a";for(let p=0;p<7;p++){let g=l-h*.15+p*(h*.2);i.globalAlpha=.2+p*.09,i.fillRect(c-h*1.1,g,h*2.2,4+p*1.4)}i.restore(),i.save(),i.globalAlpha=.16,i.strokeStyle=n.a,i.lineWidth=1.2;for(let p=0;p<12;p++)i.beginPath(),i.moveTo(p*(e/11),t),i.lineTo(e*.5+(p-5.5)*34,t*.62),i.stroke();for(let p=0;p<4;p++){let g=t*.64+p*t*.045+p*p*t*.018;i.beginPath(),i.moveTo(0,g),i.lineTo(e,g),i.stroke()}i.restore();let d=r?e*.57:e*.045,u="left";i.save(),i.transform(1,0,-.1,1,0,0),ve(i,o[0],d+22,t*.35,{size:t*.42,font:xn,weight:800,fill:"#f6fcff",align:u,spacing:3,glow:n.a,glowBlur:22}),ve(i,o[1],d+34,t*.68,{size:t*.42,font:xn,weight:800,fill:n.b,align:u,spacing:3,glow:n.b,glowBlur:18}),i.restore(),i.fillStyle=fe("#02050f",.72),i.fillRect(0,0,e,44),i.fillStyle=fe(n.a,.16),i.fillRect(0,44,e,1.5),i.fillStyle="rgba(0,0,0,0.32)",i.fillRect(0,45.5,e,1.5),ve(i,`NEON DISTRICT / BROADCAST ${String(s.int(10,99))}`,28,23,{size:16,fill:fe("#e7f7ff",.82),spacing:2.4}),ve(i,"\u6C38\u591C\u76F4\u64AD",e-28,23,{size:16,font:Bt,fill:n.a,align:"right",spacing:4}),qd(i,0,t-24,e,24,n.a,"#050a16",22),ts(i,e,t,s,{sheen:.05,sheenBands:2,sheenSpan:.14,rain:.16,rainStreaks:18,rainDrops:18,scan:.028,dust:70,dustAlpha:.09,bevelInset:7,bevelRadius:12,screwXs:[.035,.965],screwYs:[.5],microText:"BROADCAST RELAY 08 // 24H",microY:23,microColor:"rgba(226,246,255,0.5)",tears:2,tearColors:[n.a,n.b]}),i.restore()}function tx(i,e,t,n,s){let o=[n.a,n.c,n.b,"#ffffff",n.d];i.fillStyle="#040713",i.fillRect(0,0,e,t),i.save(),i.translate(e/2,t/2),i.rotate(-Math.PI/4);let r=e*1.5,a=34;for(let c=-r;c<r;c+=a*2)i.fillStyle=s.pick(o),i.fillRect(c,-r,a,r*2);i.fillStyle="rgba(255,255,255,0.16)";for(let c=-r;c<r;c+=a*2)i.fillRect(c,-r,1.6,r*2);i.fillStyle="rgba(3,6,14,0.85)";for(let c=-r;c<r;c+=a*5)i.fillRect(c+a*3.4,-r,a*.7,r*2);i.restore(),fi(i,e,t,{vertical:[.333,.667],horizontal:[.33,.67],dark:"rgba(2,5,11,0.24)",light:"rgba(255,255,255,0.07)"}),i.save(),i.fillStyle="#040814",at(i,e*.09,t*.33,e*.82,t*.34,10),i.fill(),i.strokeStyle=n.a,i.lineWidth=4,i.shadowColor=n.a,i.shadowBlur=18,at(i,e*.09,t*.33,e*.82,t*.34,10),i.stroke(),i.shadowBlur=0,i.strokeStyle=fe("#ffffff",.2),i.lineWidth=1.6,at(i,e*.09+11,t*.33+9,e*.82-22,t*.34-18,6),i.stroke(),i.restore();for(let[c,l]of[[e*.09+19,t*.33+18],[e*.91-19,t*.33+18],[e*.09+19,t*.67-18],[e*.91-19,t*.67-18]])Rt(i,c,l,2.6,"rgba(170,208,240,0.6)");i0(i,s.chance(.5)?"NEO//08":"24H",e*.5,t*.46,88,{color:"#ffffff",glow:n.a,blur:26}),ve(i,"MEGA CITY MEDIA",e*.5,t*.59,{size:20,fill:n.b,align:"center",spacing:4}),ve(i,"\u9713\u8679\u4E4B\u4E0B \xB7 \u7686\u53EF\u62B5\u8FBE",e*.5,t*.94,{size:20,font:Bt,fill:"#f1fbff",align:"center",spacing:6,glow:n.a,glowBlur:10}),ve(i,"01",26,30,{size:16,fill:fe("#ffffff",.7),spacing:2}),ve(i,"S/08",e-26,30,{size:16,fill:fe("#ffffff",.7),align:"right",spacing:2}),ts(i,e,t,s,{microText:"CH.08 / 24H \xB7 NO SIGNAL LOST",microY:15,microSize:9,tears:2,tearColors:[n.a,n.b],rainStreaks:16,rainDrops:16})}function nx(i,e,t,n,s){sl(i,e,t,n,s,{grid:24}),fi(i,e,t,{vertical:[.25,.5,.75],horizontal:[.5],dark:"rgba(0,0,0,0.22)",light:"rgba(255,255,255,0.05)"});let o=s.pick([n.a,n.b,n.d,"#73ffc8"]);i.save(),i.strokeStyle=fe(o,.45),i.lineWidth=2;for(let u=0;u<12;u++){let p=s.range(20,e-20),g=s.range(20,t-20);i.beginPath(),i.moveTo(p,g);for(let m=0;m<s.int(2,4);m++)m%2===0?p+=s.range(-110,110):g+=s.range(-80,80),p=Math.max(12,Math.min(e-12,p)),g=Math.max(12,Math.min(t-12,g)),i.lineTo(p,g);i.stroke(),i.fillStyle=o,i.fillRect(p-3,g-3,6,6),i.strokeStyle=fe(o,.38),i.lineWidth=1,i.beginPath(),i.arc(p,g,5.4,0,Math.PI*2),i.stroke(),i.strokeStyle=fe(o,.45),i.lineWidth=2}i.restore();let r=s.pick(["08","24","99","01"]);i.save(),i.globalAlpha=.2,i0(i,r,e*.5,t*.4,280,{color:"#ffffff",glow:o,blur:32,weight:800}),i.restore(),ve(i,"SECTOR / DATA",28,30,{size:17,fill:fe("#e7f8ff",.8),spacing:2.4}),ve(i,"LIVE",e-28,30,{size:16,fill:o,align:"right",spacing:3,glow:o,glowBlur:10}),ve(i,r,28,t*.46,{size:190,weight:800,font:xn,fill:"#f8fdff",spacing:2,glow:o,glowBlur:26}),ve(i,"UPLINK 98.2%",e-28,64,{size:12,fill:fe("#e4f8ff",.62),align:"right",spacing:1.6}),ve(i,"NODES 08 / 24",e-28,86,{size:12,fill:fe(o,.62),align:"right",spacing:1.6}),ve(i,"LAT 31.20 \xB7 VIS 1.2KM",e-28,108,{size:12,fill:fe("#cdefff",.46),align:"right",spacing:1.4});for(let u=0;u<12;u++){let p=s.range(4,20);i.fillStyle=u%3===0?n.b:o,i.globalAlpha=s.range(.3,.72),i.fillRect(e-146+u*10,164-p,6,p)}i.globalAlpha=1;let a=34,c=t-122;i.save(),i.fillStyle=fe(o,.15),i.fillRect(a,c+80,22*16-7,1.2);for(let u=1;u<4;u++)i.fillRect(a,c+20+u*20,22*16-7,1);i.restore();for(let u=0;u<22;u++){let p=s.range(10,78);i.fillStyle=u%4===0?n.b:o,i.globalAlpha=s.range(.35,.95),i.fillRect(a+u*16,c+80-p,9,p)}i.globalAlpha=1;let l=e-132,h=t-138;i.fillStyle="#dff7ff",i.fillRect(l,h,92,92),i.fillStyle="#030711";for(let u=0;u<11;u++)for(let p=0;p<11;p++)s.chance(.46)&&i.fillRect(l+5+p*7.6,h+5+u*7.6,6.2,6.2);for(let[u,p]of[[l+5,h+5],[l+5+8*7.6,h+5],[l+5,h+5+8*7.6]])i.fillStyle="#030711",i.fillRect(u,p,22.8,22.8),i.fillStyle="#dff7ff",i.fillRect(u+4.2,p+4.2,14.4,14.4),i.fillStyle="#030711",i.fillRect(u+8.2,p+8.2,6.4,6.4);let f=(s()*.7+.15)*t|0,d=i.createLinearGradient(0,f-12,0,f+12);d.addColorStop(0,fe(o,0)),d.addColorStop(.5,fe(o,.35)),d.addColorStop(1,fe(o,0)),i.fillStyle=d,i.fillRect(0,f-12,e,24),ve(i,"RAIN 98% \xB7 VIS 1.2KM",28,t-52,{size:15,fill:fe("#cdefff",.72),spacing:2}),ve(i,"\u6DF1\u591C\u8FD0\u884C\u4E2D",28,t-28,{size:16,font:Bt,fill:o,spacing:4}),ts(i,e,t,s,{microText:"RAIN NET // NODE 08 \xB7 98.2%",microY:15,microSize:9,tears:2,tearColors:[o,n.b],rainStreaks:16,rainDrops:16}),ws(i,e,t,fe(o,.6),14,20,2)}function Vd(i,e,t,n,s,o=!1){i.clearRect(0,0,e,t);let r=s.pick(Yd),a=s.pick([n.a,n.b,n.d,n.c]),c=e/2;if(i.save(),o){let l=[...s.pick(Xd).slice(0,3)];i.strokeStyle=a,i.lineWidth=4,i.shadowColor=a,i.shadowBlur=24,at(i,30,30,e-60,t-60,28),i.stroke(),i.shadowBlur=0,i.strokeStyle=fe(a,.32),i.lineWidth=1.5,at(i,39,39,e-78,t-78,21),i.stroke(),i.fillStyle=fe(a,.24);for(let d=92;d<t-100;d+=38)i.fillRect(42,d,7,1.4),i.fillRect(e-49,d,7,1.4);ve(i,"NODE 08",52,112,{size:9,fill:fe("#ffffff",.42),spacing:1.6}),ve(i,"LAT 31.20",52,126,{size:9,fill:fe(a,.5),spacing:1.4}),ve(i,"SYNC 88.4",e-52,112,{size:9,fill:fe("#ffffff",.42),align:"right",spacing:1.6}),ve(i,"LON 121.47",e-52,126,{size:9,fill:fe(a,.5),align:"right",spacing:1.4});let h=(t-230)/l.length,f=Math.min(190,h*.82);l.forEach((d,u)=>{let p=150+h*(u+.5);i.save(),i.font=`900 ${f}px ${Bt}`,i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",i.shadowColor=a,i.shadowBlur=32,i.strokeStyle=a,i.lineWidth=7,i.strokeText(d,c,p),i.shadowBlur=0,i.strokeStyle=fe("#ffffff",.86),i.lineWidth=2,i.strokeText(d,c,p),i.fillStyle=fe(a,.28),i.fillText(d,c,p),i.restore()});for(let[d,u]of[[150+h*.5,3],[150+h*1.5,-3]]){i.save(),i.beginPath(),i.rect(20,d-7,e-40,14),i.clip(),i.translate(u,0),i.font=`900 ${f}px ${Bt}`,i.textAlign="center",i.textBaseline="middle",i.strokeStyle=fe(a,.38),i.lineWidth=3.5;for(let[p,g]of[...l].entries())i.strokeText(g,c,150+h*(p+.5));i.restore()}ve(i,"NIGHT SIGNAL",c,68,{size:18,fill:fe("#ffffff",.86),align:"center",spacing:3.4,glow:a,glowBlur:12}),ve(i,"24H",c,t-56,{size:26,fill:a,align:"center",spacing:8,glow:a,glowBlur:16}),ve(i,"HOLO // SECTOR 08 \xB7 88.4",c,t-18,{size:10,fill:fe(a,.55),align:"center",spacing:2.2}),ws(i,e,t,fe(a,.5),16,16,1.8)}else i.strokeStyle=fe(a,.92),i.lineWidth=8,i.shadowColor=a,i.shadowBlur=32,i.beginPath(),i.arc(c,t*.48,e*.33,0,Math.PI*2),i.stroke(),i.shadowBlur=12,i.lineWidth=3,i.beginPath(),i.arc(c,t*.48,e*.4,.3,Math.PI*1.25),i.stroke(),i.shadowBlur=0,i.save(),i.translate(2.5,.6),i.strokeStyle=fe(a===n.a?n.b:n.a,.2),i.lineWidth=3,i.beginPath(),i.arc(c,t*.48,e*.33,0,Math.PI*2),i.stroke(),i.restore(),i.save(),i.strokeStyle=fe(a,.3),i.lineWidth=2,i.setLineDash([3,13]),i.beginPath(),i.arc(c,t*.48,e*.445,0,Math.PI*2),i.stroke(),i.setLineDash([]),i.strokeStyle=fe(a,.32),i.lineWidth=1.5,i.beginPath(),i.arc(c,t*.48,e*.27,0,Math.PI*2),i.stroke(),i.restore(),i.save(),i.font=`900 ${e*.45}px ${Bt}`,i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",i.shadowColor=a,i.shadowBlur=34,i.strokeStyle=a,i.lineWidth=8,i.strokeText(r,c,t*.49),i.shadowBlur=0,i.strokeStyle=fe("#ffffff",.9),i.lineWidth=2,i.strokeText(r,c,t*.49),i.restore(),i.save(),i.beginPath(),i.rect(0,t*.49-8,e,16),i.clip(),i.translate(3,0),i.font=`900 ${e*.45}px ${Bt}`,i.textAlign="center",i.textBaseline="middle",i.strokeStyle=fe(a,.36),i.lineWidth=3.5,i.strokeText(r,c,t*.49),i.restore(),ve(i,"HOLO // 88.4 \xB7 SYNC",c,42,{size:11,fill:fe("#ffffff",.48),align:"center",spacing:3,glow:a,glowBlur:8}),ve(i,"NIGHT CITY",c,t-62,{size:24,fill:fe("#ffffff",.9),align:"center",spacing:5,glow:a,glowBlur:12}),ve(i,"\u9713\u8679\u957F\u660E",c,t-32,{size:16,font:Bt,fill:a,align:"center",spacing:7,glow:a,glowBlur:10}),ve(i,"HOLO // SECTOR 08 \xB7 88.4",c,t-14,{size:10,fill:fe(a,.55),align:"center",spacing:2.2}),ws(i,e,t,fe(a,.5),16,16,1.8);Rs(i,e,t,s,{streaks:0,drops:12,alpha:.12,color:"#d8f4ff",edge:.2}),i.restore()}function ix(i,e,t,n,s,o,r){let a=i.createLinearGradient(0,0,e,t);a.addColorStop(0,o),a.addColorStop(.55,o),a.addColorStop(1,r),i.fillStyle=a,i.fillRect(0,0,e,t),i.save(),i.globalAlpha=.055,i.strokeStyle="#ffffff",i.lineWidth=1;for(let l=-t;l<e+t;l+=16)i.beginPath(),i.moveTo(l,0),i.lineTo(l+t,t),i.stroke();i.restore(),fi(i,e,t,{vertical:[1/3,2/3],horizontal:[.5],dark:"rgba(3,7,18,0.14)",light:"rgba(255,255,255,0.14)"}),i.save(),i.globalAlpha=.22,i.fillStyle="#ffffff",i.beginPath(),i.moveTo(0,0),i.lineTo(e*.68,0),i.lineTo(0,t*.62),i.closePath(),i.fill(),i.restore(),i.fillStyle="rgba(3,7,18,0.94)",i.beginPath(),i.moveTo(e,0),i.lineTo(e,t*.16),i.lineTo(e*.84,0),i.closePath(),i.fill(),i.strokeStyle=fe("#ffffff",.5),i.lineWidth=2,i.beginPath(),i.moveTo(e*.84,0),i.lineTo(e,t*.16),i.stroke();let c=s.pick(Yd);i.save(),i.font=`900 ${e*.62}px ${Bt}`,i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",i.fillStyle="rgba(3,8,20,0.94)",i.shadowColor="rgba(255,255,255,0.35)",i.shadowBlur=12,i.fillText(c,e*.5,t*.48),i.shadowBlur=0,i.strokeStyle=fe("#ffffff",.22),i.lineWidth=2,i.strokeText(c,e*.5,t*.48),i.restore(),ve(i,`0${s.int(1,9)}`,20,26,{size:18,fill:fe("#041022",.86),spacing:2}),ve(i,"CITY",e-20,26,{size:16,fill:fe("#041022",.82),align:"right",spacing:2.6}),ve(i,"SECTOR 08",20,t-22,{size:16,fill:fe("#f8fdff",.92),spacing:2.6}),ve(i,"\u6C38\u591C",e-20,t-22,{size:18,font:Bt,fill:fe("#ffffff",.95),align:"right",spacing:3}),ve(i,"TILE 0824 / REV.B",e*.5,t-22,{size:9.5,fill:fe("#f8fdff",.62),align:"center",spacing:1.8}),i.strokeStyle=fe("#ffffff",.42),i.lineWidth=3,i.strokeRect(7,7,e-14,t-14),ts(i,e,t,s,{sheen:.05,rain:.13,rainStreaks:12,rainDrops:12,scan:.022,dust:42,bevelInset:13,bevelRadius:0,bevelLight:"rgba(255,255,255,0.45)",bevelDark:"rgba(3,7,18,0.4)",bevelWidth:2,microText:"SN 0824 / 08",microY:26,microSize:9,microColor:"rgba(4,16,34,0.72)",tears:1,tearColors:["#ffffff",o]})}function Jd(){let e=Yt(5511),t=On(512,512),n=t.getContext("2d"),s=n.createLinearGradient(0,0,512,512);s.addColorStop(0,"#0c1422"),s.addColorStop(.45,"#080f1b"),s.addColorStop(1,"#0d1525"),n.fillStyle=s,n.fillRect(0,0,512,512);for(let g=0;g<22;g++){let m=e.range(0,512),v=e.range(0,512),M=e.range(40,150),y=n.createRadialGradient(m,v,0,m,v,M),b=e.pick(["rgba(59,105,166,0.12)","rgba(2,6,12,0.28)","rgba(135,72,160,0.07)","rgba(70,140,170,0.08)"]);y.addColorStop(0,b),y.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=y,n.fillRect(m-M,v-M,M*2,M*2)}let o=4,r=512/o;n.strokeStyle="rgba(2,5,11,0.8)",n.lineWidth=5;for(let g=0;g<=o;g++){let m=g*r;n.beginPath(),n.moveTo(m,0),n.lineTo(m,512),n.stroke(),n.beginPath(),n.moveTo(0,m),n.lineTo(512,m),n.stroke()}n.strokeStyle="rgba(130,175,225,0.09)",n.lineWidth=1.2;for(let g=0;g<o;g++){let m=g*r+3.5;n.beginPath(),n.moveTo(m,0),n.lineTo(m,512),n.stroke(),n.beginPath(),n.moveTo(0,m),n.lineTo(512,m),n.stroke()}n.fillStyle="rgba(170,215,255,0.075)";for(let g=1;g<=o;g++){let m=g*r-3.4;n.fillRect(m,0,1.2,512),n.fillRect(0,m,512,1.2)}for(let g=0;g<30;g++){let m=e.chance(.5),v=e.int(0,o)*r,M=e.range(0,512);n.fillStyle=e.chance(.55)?"rgba(0,0,0,0.34)":"rgba(170,212,250,0.14)",m?n.fillRect(M,v+e.range(-3,3),e.range(2,8),e.range(1,2.2)):n.fillRect(v+e.range(-3,3),M,e.range(1,2.2),e.range(2,8))}n.save(),n.lineCap="round";for(let g=0;g<8;g++){let m=e.int(0,o-1),v=e.int(0,o-1),M=m*r+9,y=(m+1)*r-9,b=v*r+10,P=(v+1)*r-9,S=e.range(M,y),R=b,T=[[S,R]],O=e.int(3,5);for(let U=0;U<O;U++)S+=e.range(-24,24),R+=e.range(14,32),S=Math.max(M,Math.min(y,S)),R=Math.max(b,Math.min(P,R)),T.push([S,R]);let x=(U,B,C)=>{n.strokeStyle=B,n.lineWidth=C,n.beginPath(),T.forEach(([L,N],H)=>{H===0?n.moveTo(L+U,N+U):n.lineTo(L+U,N+U)}),n.stroke()};x(.8,"rgba(0,0,0,0.5)",1.5),x(-.6,"rgba(160,205,245,0.14)",.8);let[E,z]=T[Math.floor(T.length/2)];n.strokeStyle="rgba(0,0,0,0.32)",n.lineWidth=1,n.beginPath(),n.moveTo(E,z),n.lineTo(Math.max(M,Math.min(y,E+e.range(-18,18))),Math.max(b,Math.min(P,z+e.range(8,20)))),n.stroke()}n.restore(),n.save();let a=r*1+26,c=r*3+26;n.fillStyle="rgba(74,112,148,0.11)",at(n,a-8,c-8,96,96,8),n.fill(),n.strokeStyle="rgba(160,205,245,0.12)",n.lineWidth=1.4,at(n,a-8,c-8,96,96,8),n.stroke();for(let g=0;g<5;g++)for(let m=0;m<5;m++){let v=a+m*18,M=c+g*18;n.fillStyle="rgba(0,0,0,0.28)",n.beginPath(),n.arc(v+1.4,M+1.8,5.4,0,Math.PI*2),n.fill();let y=n.createRadialGradient(v-1.6,M-2,.5,v,M,5.6);y.addColorStop(0,"rgba(190,225,255,0.34)"),y.addColorStop(.5,"rgba(60,95,130,0.52)"),y.addColorStop(1,"rgba(8,14,24,0.45)"),n.fillStyle=y,n.beginPath(),n.arc(v,M,5,0,Math.PI*2),n.fill(),n.strokeStyle="rgba(190,228,255,0.18)",n.lineWidth=1,n.beginPath(),n.arc(v,M,5,Math.PI*1.05,Math.PI*1.65),n.stroke()}n.restore(),n.save();let l=398,h=178,f=64,d=34;n.fillStyle="rgba(0,0,0,0.28)",n.beginPath(),n.ellipse(l+f/2,h+d+5,f*.55,6,0,0,Math.PI*2),n.fill();let u=n.createLinearGradient(l,h,l,h+d);u.addColorStop(0,"#283c52"),u.addColorStop(1,"#0b1420"),n.fillStyle=u,at(n,l,h,f,d,4),n.fill(),n.strokeStyle="rgba(160,205,245,0.36)",n.lineWidth=1.6,at(n,l,h,f,d,4),n.stroke(),n.fillStyle="rgba(2,5,10,0.86)";for(let g=0;g<6;g++)n.fillRect(l+8+g*8.6,h+7,4.2,d-14);n.fillStyle="rgba(150,195,235,0.18)";for(let g=0;g<6;g++)n.fillRect(l+12.6+g*8.6,h+8,.9,d-16);n.fillStyle="rgba(110,160,205,0.2)",n.fillRect(l+5,h+d/2-.6,f-10,1.2),Rt(n,l+6,h+6,1.8,"rgba(170,208,240,0.6)"),Rt(n,l+f-6,h+6,1.8,"rgba(170,208,240,0.6)"),Rt(n,l+6,h+d-6,1.8,"rgba(170,208,240,0.6)"),Rt(n,l+f-6,h+d-6,1.8,"rgba(170,208,240,0.6)"),n.fillStyle="rgba(80,170,220,0.14)",n.fillRect(l+9,h+d-8,12,2),n.restore();for(let g=0;g<2600;g++){let m=e.range(0,512),v=e.range(0,512);n.fillStyle=e.chance(.5)?`rgba(190,225,255,${e.range(.02,.13)})`:`rgba(0,0,0,${e.range(.05,.22)})`,n.fillRect(m,v,e.range(1,2.4),e.range(1,2.4))}n.save(),n.globalCompositeOperation="screen";for(let g=0;g<18;g++){let m=e.range(0,512),v=e.range(0,512),M=n.createLinearGradient(m,v,m+e.range(-60,60),v+e.range(30,110)),y=e.pick(["rgba(52,195,255,0.1)","rgba(255,66,203,0.07)","rgba(130,113,255,0.08)"]);M.addColorStop(0,y),M.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=M,n.fillRect(m-40,v,e.range(25,80),e.range(40,140))}n.restore(),n.save(),n.globalCompositeOperation="screen";for(let g=0;g<6;g++){let m=e.int(0,o-1),v=e.int(0,o-1),M=e.range(26,52),y=e.range(15,28),b=m*r+e.range(M+10,r-M-10),P=v*r+e.range(y+10,r-y-10);n.save(),n.translate(b,P),n.scale(1,y/M);let S=n.createRadialGradient(-M*.24,-M*.2,2,0,0,M);S.addColorStop(0,"rgba(95,175,225,0.24)"),S.addColorStop(.55,"rgba(55,110,170,0.12)"),S.addColorStop(1,"rgba(55,110,170,0)"),n.fillStyle=S,n.beginPath(),n.arc(0,0,M,0,Math.PI*2),n.fill(),n.restore(),n.strokeStyle="rgba(180,230,255,0.2)",n.lineWidth=1.2,n.beginPath(),n.ellipse(b,P,M*.86,y*.86,0,Math.PI*1.05,Math.PI*1.66),n.stroke();let R=n.createLinearGradient(0,P-y,0,P+y);R.addColorStop(0,"rgba(0,0,0,0)"),R.addColorStop(.5,e.pick(["rgba(90,220,255,0.14)","rgba(255,90,205,0.1)","rgba(140,120,255,0.1)"])),R.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=R,n.fillRect(b-M*.4,P-y,M*.8,y*2)}for(let g=0;g<9;g++){let m=e.int(0,o-1),v=e.int(0,o-1),M=e.range(16,44),y=m*r+e.range(M+8,r-M-8),b=v*r+e.range(12,r-12);for(let P=0;P<3;P++)n.strokeStyle=`rgba(170,225,255,${.13-P*.035})`,n.lineWidth=1,n.beginPath(),n.ellipse(y,b,4+P*5.5,2+P*2.6,0,0,Math.PI*2),n.stroke()}n.restore();let p=zn(t,{wrapS:Tn,wrapT:Tn});return p.anisotropy=n0,p}function jd(i="square",e=1){let t=Yt(e*7919+13),n=hi[(e+3)%hi.length],s=512,o=512,r=!1;i==="vertical"||i==="verticalNeon"?(s=512,o=768):i==="wide"&&(s=1024,o=384);let a=On(s,o),c=a.getContext("2d");switch(i){case"target":kd(c,s,o,n,t);break;case"diamond":$y(c,s,o,n,t);break;case"vertical":Gd(c,s,o,n,t,0);break;case"verticalNeon":Gd(c,s,o,n,t,1);break;case"wide":ex(c,s,o,n,t);break;case"stripes":tx(c,s,o,n,t);break;case"data":nx(c,s,o,n,t);break;case"glyph":Vd(c,s,o,n,t,!1),r=!0;break;case"glyphVertical":Vd(c,s,o,n,t,!0),r=!0;break;case"glyphTile":{let h=t.pick([["#2fe7ff","#2b7bff"],["#ff3fc8","#8a42ff"],["#ffc24a","#ff4a8e"],["#55ffc3","#1c7eff"],["#ff6a36","#d92fff"]]);ix(c,s,o,n,t,h[0],h[1]);break}default:kd(c,s,o,n,t)}return{texture:zn(a),aspect:s/o,additive:r,width:s,height:o}}function Qd(i=1){let e=Yt(i*1117+7),t=1024,n=512,s=hi[i%hi.length],o=On(t,n),r=o.getContext("2d"),a=Hd[i%Hd.length],c=Bd[i%Bd.length];r.fillStyle="#040812",r.fillRect(0,0,t,n),r.save();for(let F=20;F<t;F+=256)r.fillStyle="rgba(0,0,0,0.35)",r.fillRect(F,0,2,n),r.fillStyle="rgba(140,185,255,0.055)",r.fillRect(F+2,0,1,n);for(let F=0;F<30;F++){let ae=e.range(0,t),X=e.range(0,n*.58),j=e.range(30,150),ce=r.createLinearGradient(0,X,0,X+j);ce.addColorStop(0,"rgba(2,5,10,0.3)"),ce.addColorStop(1,"rgba(2,5,10,0)"),r.fillStyle=ce,r.fillRect(ae,X,e.range(1,3),j)}r.restore(),r.save();for(let[F,ae,X,j]of[[17,s.a,132,232],[t-17,s.b,216,184]]){r.strokeStyle=fe(ae,.5),r.lineWidth=3,r.shadowColor=ae,r.shadowBlur=14,r.beginPath(),r.moveTo(F,X),r.lineTo(F,X+j),r.stroke(),r.shadowBlur=0,r.fillStyle="rgba(3,7,14,0.7)";for(let ce=X+18;ce<X+j;ce+=42)r.fillRect(F-4,ce,8,3)}r.restore();let l=40,h=104,f=t-80,d=344,u=i%3===0;r.save(),r.beginPath(),r.rect(l,h,f,d),r.clip();let p=r.createLinearGradient(0,h,0,h+d);p.addColorStop(0,u?"#ffd08a":fe(s.a,.92)),p.addColorStop(.32,u?"#ff9957":fe(s.b,.55)),p.addColorStop(.7,u?"#552759":"#17305c"),p.addColorStop(1,"#090c1e"),r.fillStyle=p,r.fillRect(l,h,f,d);let g=r.createLinearGradient(0,h,0,h+d);g.addColorStop(0,"rgba(3,7,16,0.4)"),g.addColorStop(.2,"rgba(3,7,16,0)"),g.addColorStop(.78,"rgba(3,7,16,0)"),g.addColorStop(1,"rgba(2,5,12,0.56)"),r.fillStyle=g,r.fillRect(l,h,f,d),r.save(),r.strokeStyle="rgba(3,8,18,0.34)",r.lineWidth=2,r.beginPath(),r.moveTo(l,h+12),r.lineTo(l+f*.1,h+d*.23),r.lineTo(l+f*.1,h+d*.77),r.lineTo(l,h+d-10),r.stroke(),r.beginPath(),r.moveTo(l+f,h+12),r.lineTo(l+f*.9,h+d*.23),r.lineTo(l+f*.9,h+d*.77),r.lineTo(l+f,h+d-10),r.stroke(),r.strokeStyle="rgba(140,190,245,0.09)",r.lineWidth=1.4,r.strokeRect(l+f*.1,h+d*.23,f*.8,d*.54),r.restore();let m=4;for(let F=0;F<m;F++){let ae=h+70+F*68,X=r.createLinearGradient(0,ae,0,ae+7);X.addColorStop(0,"rgba(2,6,16,0.42)"),X.addColorStop(.55,"rgba(2,6,16,0.64)"),X.addColorStop(1,"rgba(1,4,11,0.8)"),r.fillStyle=X,r.fillRect(l,ae,f,7),r.fillStyle=fe(s.a,.14),r.fillRect(l,ae,f,1);for(let j=l+14;j<l+f-20;j+=e.range(18,38)){let ce=e.range(8,20),K=e.range(18,50),_e=e.pick([s.a,s.b,"#ffffff",s.d,s.c]);e.chance(.7)?(r.fillStyle=fe(_e,e.range(.5,1)),r.fillRect(j,ae-K,ce,K),r.fillStyle="rgba(255,255,255,0.28)",r.fillRect(j+1,ae-K+1.5,Math.max(1,ce*.22),K-3),r.fillStyle="rgba(4,9,18,0.42)",r.fillRect(j+1.5,ae-K*e.range(.55,.7),ce-3,Math.max(2,K*.12))):(r.fillStyle="rgba(4,9,18,0.7)",r.fillRect(j,ae-K*.45,ce,K*.45)),e.chance(.38)&&(r.fillStyle="rgba(240,250,255,0.82)",r.fillRect(j,ae+1.2,e.range(7,11),4.4),r.fillStyle="rgba(5,11,22,0.72)",r.fillRect(j+1.2,ae+2.6,e.range(3,6),1.2))}for(let j=0;j<5;j++){let ce=l+(j+.1)*(f/5);r.fillStyle="rgba(3,7,16,0.65)",r.fillRect(ce,ae,4,12),r.fillStyle="rgba(160,210,255,0.13)",r.fillRect(ce,ae,1,12)}}for(let F=0;F<5;F++){let ae=l+(F+.5)*(f/5);r.fillStyle="rgba(3,7,16,0.42)",r.fillRect(ae-3,h,6,d),r.fillStyle="rgba(160,210,255,0.1)",r.fillRect(ae+3,h,1,d)}for(let F=0;F<4;F++){let ae=l+f*((F+.5)/4)+e.range(-26,26),X=e.range(16,44),j=h+X;r.strokeStyle="rgba(2,5,11,0.6)",r.lineWidth=1.4,r.beginPath(),r.moveTo(ae,h),r.lineTo(ae,j),r.stroke(),r.fillStyle="rgba(4,8,16,0.8)",r.beginPath(),r.moveTo(ae-16,j+10),r.lineTo(ae-5,j),r.lineTo(ae+5,j),r.lineTo(ae+16,j+10),r.closePath(),r.fill(),r.fillStyle=u?"rgba(255,236,190,0.9)":fe(s.a,.9),r.beginPath(),r.arc(ae,j+13,3.4,0,Math.PI*2),r.fill();let ce=r.createRadialGradient(ae,j+16,2,ae,j+16,76);ce.addColorStop(0,u?"rgba(255,210,140,0.32)":fe(s.a,.26)),ce.addColorStop(.5,u?"rgba(255,160,80,0.11)":fe(s.b,.1)),ce.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=ce,r.fillRect(ae-80,j,160,170)}r.save(),r.shadowColor=s.a,r.shadowBlur=16,r.fillStyle=fe(s.a,.7),r.fillRect(l+8,h+24,4,d*.26),r.shadowColor=s.b,r.fillStyle=fe(s.b,.65),r.fillRect(l+f-12,h+d*.55,4,d*.24),r.shadowBlur=12,r.fillRect(l+f*.38,h+16,f*.24,2),r.restore();for(let F=0;F<10;F++){let ae=F/9,X=l+f*(.3+ae*.36)+(F%2?-7:7),j=h+d-18-F%2*9-Math.sin(ae*7)*5;r.save(),r.translate(X,j),r.rotate(.32+(F%2?.2:-.1)),r.globalAlpha=.26,r.fillStyle="rgba(2,6,12,0.9)",r.beginPath(),r.ellipse(0,0,8,3.4,0,0,Math.PI*2),r.fill(),r.beginPath(),r.ellipse(9,2.6,4.4,2.4,0,0,Math.PI*2),r.fill(),r.globalAlpha=.18,r.strokeStyle=fe(s.a,.75),r.lineWidth=1,r.beginPath(),r.ellipse(-1,-1,7,2.6,0,Math.PI*1.05,Math.PI*1.9),r.stroke(),r.restore()}for(let F=0;F<2;F++){let ae=l+e.range(.18,.82)*f,X=e.range(150,205),j=h+d-6-F*4,ce=j-X;r.fillStyle="rgba(2,5,12,0.74)",r.fillRect(ae-11,j-X*.3,8,X*.3),r.fillRect(ae+4,j-X*.3,8,X*.3),r.beginPath(),r.ellipse(ae,ce+X*.52,24,X*.3,0,0,Math.PI*2),r.fill(),r.beginPath(),r.ellipse(ae,ce+X*.25,27,13,0,0,Math.PI*2),r.fill(),r.fillRect(ae+18,ce+X*.32,7,X*.34),r.beginPath(),r.arc(ae,ce+X*.14,15,0,Math.PI*2),r.fill(),r.strokeStyle=fe(s.a,.18),r.lineWidth=1.5,r.beginPath(),r.arc(ae,ce+X*.14,15,Math.PI*1.1,Math.PI*1.6),r.stroke()}for(let F of[{x:l+56,y:h+78,w:76,h:106,title:"SALE",glyph:"\u6298",price:"\xA508"},{x:l+f-190,y:h+84,w:66,h:94,title:"NEW",glyph:"\u5149",price:"\xA512"}]){r.save(),r.fillStyle="rgba(2,5,11,0.45)",r.fillRect(F.x+4,F.y+5,F.w,F.h);let ae=r.createLinearGradient(F.x,F.y,F.x+F.w,F.y+F.h);ae.addColorStop(0,"#091728"),ae.addColorStop(1,"#0e2038"),r.fillStyle=ae,r.fillRect(F.x,F.y,F.w,F.h),r.strokeStyle=fe(s.a,.7),r.lineWidth=2,r.strokeRect(F.x+.5,F.y+.5,F.w-1,F.h-1),ve(r,F.title,F.x+F.w/2,F.y+16,{size:14,fill:s.a,align:"center",font:xn,weight:700,spacing:2}),ve(r,F.glyph,F.x+F.w/2,F.y+F.h*.5,{size:46,font:Bt,weight:700,fill:fe("#ffffff",.82),align:"center",glow:s.b,glowBlur:8}),r.fillStyle=fe(s.b,.75),r.fillRect(F.x+10,F.y+F.h-26,F.w-20,1.5),ve(r,F.price,F.x+F.w/2,F.y+F.h-12,{size:14,fill:"#f2fcff",align:"center",spacing:2}),r.fillStyle="rgba(210,235,255,0.24)",r.fillRect(F.x+F.w*.2,F.y-4,F.w*.22,9),r.fillRect(F.x+F.w*.62,F.y-4,F.w*.22,9),r.restore()}r.save(),r.globalCompositeOperation="screen";for(let[F,ae,X,j]of[[l+f*.52,f*.035,s.a,.14],[l+f*.705,f*.02,s.b,.1],[l+f*.9,f*.03,s.d,.08]]){let ce=r.createLinearGradient(F,h,F,h+d);ce.addColorStop(0,fe(X,j)),ce.addColorStop(.55,fe(X,j*.35)),ce.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=ce,r.fillRect(F,h,ae,d)}r.restore(),r.save(),r.globalAlpha=.13,r.fillStyle="#ffffff",r.beginPath(),r.moveTo(l+f*.08,h),r.lineTo(l+f*.25,h),r.lineTo(l+f*.05,h+d),r.lineTo(l-40,h+d),r.closePath(),r.fill(),r.beginPath(),r.moveTo(l+f*.36,h),r.lineTo(l+f*.43,h),r.lineTo(l+f*.25,h+d),r.lineTo(l+f*.18,h+d),r.closePath(),r.fill(),r.restore(),r.save(),r.globalAlpha=.08,r.fillStyle="#ffffff",r.beginPath(),r.moveTo(l+f*.66,h),r.lineTo(l+f*.7,h),r.lineTo(l+f*.58,h+d),r.lineTo(l+f*.54,h+d),r.closePath(),r.fill(),r.restore(),r.save(),r.translate(l,h),Rs(r,f,d,e,{streaks:16,drops:36,alpha:.16,color:"#d6f2ff",edge:.12}),r.restore();for(let F of[l,l+f]){let ae=r.createRadialGradient(F,h+d,0,F,h+d,f*.18);ae.addColorStop(0,"rgba(2,5,12,0.34)"),ae.addColorStop(1,"rgba(2,5,12,0)"),r.fillStyle=ae,r.fillRect(l,h+d-d*.4,f,d*.4)}r.fillStyle="rgba(2,5,12,0.14)",r.fillRect(l,h+d-8,f,8),r.restore(),r.strokeStyle="#0c1426",r.lineWidth=16,r.strokeRect(l,h,f,d),r.strokeStyle=fe(s.a,.55),r.lineWidth=2,r.strokeRect(l-7,h-7,f+14,d+14),r.save(),r.strokeStyle="rgba(190,225,255,0.22)",r.lineWidth=2,r.beginPath(),r.moveTo(l+f+8,h-8),r.lineTo(l-8,h-8),r.lineTo(l-8,h+d+8),r.stroke(),r.strokeStyle="rgba(0,0,0,0.45)",r.beginPath(),r.moveTo(l-8,h+d+8),r.lineTo(l+f+8,h+d+8),r.lineTo(l+f+8,h-8),r.stroke(),r.restore();for(let F of[l+34,l+f*.5,l+f-34])Rt(r,F,h-2,2.4,"rgba(170,208,240,0.55)");for(let F of[h+d*.33,h+d*.66])Rt(r,l-2,F,2.2,"rgba(170,208,240,0.5)"),Rt(r,l+f+2,F,2.2,"rgba(170,208,240,0.5)");let v=r.createLinearGradient(0,0,t,0);v.addColorStop(0,"#040813"),v.addColorStop(.55,"#08142c"),v.addColorStop(1,fe(s.c,.35)),r.fillStyle=v,r.fillRect(0,0,t,92),fi(r,t,92,{vertical:[.34,.67],dark:"rgba(0,0,0,0.24)",light:"rgba(255,255,255,0.05)"});let M=r.createLinearGradient(0,0,0,92);M.addColorStop(0,"rgba(255,255,255,0.06)"),M.addColorStop(.35,"rgba(255,255,255,0)"),M.addColorStop(1,"rgba(0,0,0,0.2)"),r.fillStyle=M,r.fillRect(0,0,t,92),ve(r,a,38,47,{size:46,font:Bt,weight:700,fill:"#f4fcff",spacing:3,glow:s.a,glowBlur:16}),ve(r,c,t-38,33,{size:23,font:xn,weight:700,fill:s.a,align:"right",spacing:3.4}),ve(r,"OPEN \xB7 24H",t-38,65,{size:16,fill:fe("#f0fbff",.7),align:"right",spacing:2.6}),r.fillStyle=s.b,r.fillRect(0,90,t,3),r.fillStyle=fe("#ffffff",.25),r.fillRect(0,90,t,1),r.fillStyle="rgba(0,0,0,0.35)",r.fillRect(0,93,t,1.5),ve(r,"EST. 2088 \xB7 SECTOR 08 \xB7 NIGHT SHIFT",t*.5,14,{size:9.5,fill:"rgba(220,242,255,0.42)",align:"center",spacing:2});for(let[F,ae]of[[20,16],[t-20,16],[20,76],[t-20,76]])Rt(r,F,ae,3,"rgba(170,208,240,0.6)");r.save(),r.shadowColor=s.a,r.shadowBlur=10,r.fillStyle=s.a,r.beginPath(),r.arc(t-34,14,2.4,0,Math.PI*2),r.fill(),r.restore();let y=t*.61,b=116,P=h+34,S=d-34;r.save(),r.fillStyle="rgba(2,5,12,0.74)",r.fillRect(y,P,b,S),r.strokeStyle="#0b1322",r.lineWidth=7,r.strokeRect(y+3.5,P+3.5,b-7,S-7),r.strokeStyle=fe("#a9e6ff",.55),r.lineWidth=2.5,r.strokeRect(y+5,P+5,b-10,S-10);let R=y+14,T=P+14,O=b-28,x=d*.35,E=r.createLinearGradient(R,T,R+O,T+x);E.addColorStop(0,fe(s.a,.55)),E.addColorStop(.55,fe(s.b,.26)),E.addColorStop(1,"rgba(5,10,22,0.62)"),r.fillStyle=E,r.fillRect(R,T,O,x),r.save(),r.beginPath(),r.rect(R,T,O,x),r.clip(),r.globalAlpha=.18,r.fillStyle="#ffffff",r.beginPath(),r.moveTo(R+O*.12,T),r.lineTo(R+O*.34,T),r.lineTo(R-O*.2,T+x),r.lineTo(R-O*.42,T+x),r.closePath(),r.fill(),r.beginPath(),r.moveTo(R+O*.62,T),r.lineTo(R+O*.7,T),r.lineTo(R+O*.28,T+x),r.lineTo(R+O*.2,T+x),r.closePath(),r.fill(),r.restore(),ve(r,"OPEN",R+O*.5,T+x*.5,{size:15,font:xn,weight:700,fill:"rgba(255,255,255,0.62)",align:"center",spacing:3,glow:s.a,glowBlur:8});let z=P+S-48,U=r.createLinearGradient(0,z,0,z+28);U.addColorStop(0,"#23374e"),U.addColorStop(.45,"#0d1929"),U.addColorStop(1,"#050b15"),r.fillStyle=U,r.fillRect(y+12,z,b-24,28),r.strokeStyle="rgba(180,220,255,0.25)",r.lineWidth=1.2,r.strokeRect(y+12,z,b-24,28),r.fillStyle="rgba(0,0,0,0.45)",r.fillRect(y+18,z+10,b-36,1.4),r.fillRect(y+18,z+18,b-36,1.4),Rt(r,y+18,z+5,1.8,"rgba(170,208,240,0.5)"),Rt(r,y+b-18,z+5,1.8,"rgba(170,208,240,0.5)"),r.fillStyle="rgba(0,0,0,0.4)",r.fillRect(y+14,P+S-10,b-28,1.5),r.fillStyle="rgba(2,5,11,0.55)",r.fillRect(y+b*.78-2.5,h+d*.54-2.5,10,29),r.fillStyle="#f5fcff",r.fillRect(y+b*.78,h+d*.54,5,24),r.fillStyle="rgba(160,220,255,0.8)",r.fillRect(y+b*.78,h+d*.54,1.5,24),ve(r,"PUSH",y+20,P+S*.56,{size:10,fill:"rgba(200,235,255,0.55)",spacing:2}),ve(r,"D-07",y+b-18,P+22,{size:9,fill:"rgba(200,235,255,0.45)",align:"right",spacing:1.6}),r.restore(),r.fillStyle="#040915",r.fillRect(0,h+d,t,n-h-d),r.fillStyle="rgba(120,170,230,0.05)",r.fillRect(0,h+d,t,1);for(let F=0;F<14;F++)r.fillStyle=`rgba(2,5,10,${e.range(.08,.24)})`,r.fillRect(e.range(0,t),h+d+2,e.range(1,2.4),e.range(18,55));let B=h+d,C=14,L=r.createLinearGradient(0,B,0,B+C);L.addColorStop(0,"#1b2c43"),L.addColorStop(.45,"#0c1626"),L.addColorStop(1,"#040a13"),r.fillStyle=L,r.fillRect(l-8,B,f+16,C),r.fillStyle="rgba(170,215,255,0.25)",r.fillRect(l-8,B,f+16,1.4),r.fillStyle="rgba(0,0,0,0.5)",r.fillRect(l-8,B+C,f+16,3),r.fillStyle="rgba(0,0,0,0.35)",r.fillRect(l-8,B+7,f+16,1);for(let F=l+24;F<l+f;F+=96)Rt(r,F,B+5.2,1.6,"rgba(170,208,240,0.5)");r.save();let N=y-12,H=B+C+4,Y=b+24,k=38;r.fillStyle="rgba(2,6,12,0.55)",at(r,N,H,Y,k,5),r.fill(),r.strokeStyle=fe(s.a,.18),r.lineWidth=1.4,at(r,N,H,Y,k,5),r.stroke(),r.fillStyle="rgba(130,180,235,0.09)";for(let F=N+8;F<N+Y-6;F+=8)r.fillRect(F,H+4,2,k-8);r.restore(),r.save(),r.globalCompositeOperation="screen";let de=r.createRadialGradient(N-40,H+18,2,N-40,H+18,58);return de.addColorStop(0,fe(s.a,.14)),de.addColorStop(.6,fe(s.b,.06)),de.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=de,r.beginPath(),r.ellipse(N-40,H+18,58,16,0,0,Math.PI*2),r.fill(),r.restore(),ve(r,`NO.${String(i).padStart(2,"0")} \u2014 SECTOR 08`,38,n-28,{size:14,fill:fe("#d4f2ff",.46),spacing:2.4}),ve(r,"\u96E8\u591C\u7167\u5E38\u8425\u4E1A",t-38,n-28,{size:15,font:Bt,fill:fe(s.a,.8),align:"right",spacing:4}),ve(r,"EST. 2088 \xB7 OPEN ALL NIGHT \xB7 UNIT 08",38,n-12,{size:9.5,fill:fe("#d4f2ff",.3),spacing:2}),ve(r,"NIGHT DISTRICT / 24H",t-38,n-12,{size:9.5,fill:fe("#d4f2ff",.3),align:"right",spacing:2}),{texture:zn(o),name:a}}function r0(i="rear"){let n=On(512,512),s=n.getContext("2d"),o=Yt(i==="rear"?81:47),r=s.createLinearGradient(0,0,512,512);r.addColorStop(0,"#07182c"),r.addColorStop(.58,"#0b2541"),r.addColorStop(1,"#07111f"),s.fillStyle=r,s.fillRect(0,0,512,512),s.save();for(let a=0;a<512;a+=18)s.fillStyle="rgba(0,0,0,0.12)",s.fillRect(a,0,2,512),s.fillStyle="rgba(160,210,255,0.06)",s.fillRect(a+2,0,1.2,512),s.fillStyle="rgba(255,255,255,0.025)",s.fillRect(a+8,0,4,512);s.restore(),fi(s,512,512,{vertical:[.25,.5,.75],horizontal:[.24,.9],dark:"rgba(0,0,0,0.2)",light:"rgba(255,255,255,0.05)"});for(let a=0;a<16;a++)s.fillStyle=`rgba(255,255,255,${o.range(.015,.06)})`,s.fillRect(o.range(0,512),o.range(0,512),o.range(20,120),o.range(1,3));if(s.strokeStyle="rgba(4,10,20,0.95)",s.lineWidth=22,s.strokeRect(0,0,512,512),s.strokeStyle="rgba(120,215,255,0.36)",s.lineWidth=3,s.strokeRect(14,14,484,484),s.strokeStyle="rgba(190,230,255,0.22)",s.lineWidth=2,s.beginPath(),s.moveTo(15,497),s.lineTo(15,15),s.lineTo(497,15),s.stroke(),s.strokeStyle="rgba(0,0,0,0.42)",s.beginPath(),s.moveTo(497,15),s.lineTo(497,497),s.lineTo(15,497),s.stroke(),i==="rear"){s.fillStyle="#061725",s.fillRect(28,28,456,94),s.fillStyle="rgba(170,225,255,0.18)",s.fillRect(28,28,456,2),s.strokeStyle="rgba(120,215,255,0.22)",s.lineWidth=1.5,s.strokeRect(28.5,28.5,455,93),ve(s,"\u9713\u8679\u901F\u8FD0",48,75,{size:56,weight:700,font:Bt,fill:"#f4fcff",spacing:3,glow:"#2fe7ff",glowBlur:10}),ve(s,"N//01",466,68,{size:36,weight:700,font:xn,fill:"#35e9ff",align:"right",spacing:2}),ve(s,"NEON EXPRESS",466,102,{size:16,font:es,fill:"#d9f6ff",align:"right",spacing:2.4}),s.save(),s.fillStyle="#15c8df",s.beginPath(),s.moveTo(28,300),s.lineTo(210,300),s.lineTo(150,440),s.lineTo(28,440),s.closePath(),s.fill(),s.save(),s.clip(),s.globalAlpha=.18,s.fillStyle="#02101c",s.beginPath(),s.moveTo(64,300),s.lineTo(110,300),s.lineTo(50,440),s.lineTo(4,440),s.closePath(),s.fill(),s.globalAlpha=.35,s.strokeStyle="#e8ffff",s.lineWidth=2,s.beginPath(),s.moveTo(30,302),s.lineTo(208,302),s.lineTo(149,438),s.stroke(),s.restore(),s.restore(),s.fillStyle="#ff3fc8",at(s,238,168,228,112,8),s.fill(),s.fillStyle="rgba(255,255,255,0.22)",s.fillRect(243,171,218,2.4),s.strokeStyle="rgba(24,6,32,0.42)",s.lineWidth=2,at(s,246,176,212,96,5),s.stroke();for(let[m,v]of[[251,181],[453,181],[251,267],[453,267]])Rt(s,m,v,2.2,"rgba(255,255,255,0.55)");ve(s,"\u96E8\u591C\u4E13\u9001",352,205,{size:36,weight:700,font:Bt,fill:"#12051a",align:"center",spacing:3}),ve(s,"RAIN OR SHINE",352,250,{size:18,weight:700,font:es,fill:"#12051a",align:"center",spacing:2.4}),s.fillStyle="#030a14",s.fillRect(238,296,228,70),s.fillStyle="rgba(120,215,255,0.2)",s.fillRect(238,296,228,1.6),s.strokeStyle="rgba(120,215,255,0.25)",s.lineWidth=1.4,s.strokeRect(238.5,296.5,227,69),ve(s,"24H / SECTOR 08",256,331,{size:20,fill:"#eaf9ff",spacing:2}),ve(s,"TRACK 88-0824-01 \xB7 NODE 08",256,354,{size:10,fill:"rgba(200,235,255,0.45)",spacing:1.4}),s.fillStyle="#effbff",s.fillRect(238,384,228,56),s.fillStyle="#06101e",s.fillRect(248,388,190,2),s.fillRect(248,434,190,2);let a=248;for(;a<454;){let m=o.range(2,6);s.fillRect(a,392,m,40),a+=m+o.range(2,5)}ve(s,"NR 0824 \xB7 08 \xB7 24 \xB7 01",352,451,{size:9,fill:"rgba(214,245,255,0.42)",align:"center",spacing:1.6}),s.save();let c=40,l=154,h=126,f=82;s.fillStyle="rgba(2,6,12,0.34)",s.fillRect(c+3,l+4,h,f);let d=s.createLinearGradient(c,l,c+h,l+f);d.addColorStop(0,"#e9f7ff"),d.addColorStop(1,"#b6d9ea"),s.fillStyle=d,s.fillRect(c,l,h,f),s.strokeStyle="rgba(6,16,30,0.5)",s.lineWidth=1.4,s.strokeRect(c+.5,l+.5,h-1,f-1),s.fillStyle="#06101e",s.fillRect(c+7,l+7,h-14,2.4),ve(s,"NEON EXPRESS",c+7,l+21,{size:11,weight:700,fill:"#06101e",spacing:1.5}),ve(s,"SECTOR 08 / RAIN",c+7,l+36,{size:8.5,fill:"rgba(6,16,30,0.78)",spacing:1.1}),ve(s,"AWB 0824-08-01",c+7,l+50,{size:8.5,fill:"rgba(6,16,30,0.78)",spacing:1.1});for(let m=0;m<9;m++)for(let v=0;v<9;v++)o.chance(.48)&&s.fillRect(c+h-34+v*2.6,l+15+m*2.6,2.2,2.2);s.fillStyle="#06101e";let u=c+7;for(;u<c+h-54;){let m=o.range(1,2.8);s.fillRect(u,l+62,m,12),u+=m+o.range(1.4,3.2)}ve(s,"24H",c+h-26,l+70,{size:11,weight:700,font:xn,fill:"#06101e",align:"right",spacing:1.4}),s.fillStyle="rgba(210,235,255,0.32)",s.fillRect(c+h-40,l+9,12,4),s.restore(),s.save();let p=s.createLinearGradient(0,130,0,148);p.addColorStop(0,"rgba(226,238,222,0.2)"),p.addColorStop(.5,"rgba(255,255,255,0.32)"),p.addColorStop(1,"rgba(226,238,222,0.16)"),s.fillStyle=p,s.beginPath(),s.moveTo(30,131),s.lineTo(230,132),s.lineTo(228,147),s.lineTo(28,146),s.closePath(),s.fill(),s.strokeStyle="rgba(255,255,255,0.22)",s.lineWidth=1,s.beginPath(),s.moveTo(48,133),s.lineTo(52,146),s.moveTo(146,133),s.lineTo(150,146),s.stroke(),s.restore(),s.save();let g=s.createLinearGradient(238,0,466,0);g.addColorStop(0,"rgba(180,235,255,0.5)"),g.addColorStop(.33,"rgba(235,250,255,0.2)"),g.addColorStop(.66,"rgba(180,235,255,0.5)"),g.addColorStop(1,"rgba(235,250,255,0.2)"),s.fillStyle=g,s.fillRect(238,457,228,8),s.fillStyle="rgba(3,10,18,0.55)";for(let m=0;m<12;m++)s.beginPath(),s.moveTo(238+m*20,465),s.lineTo(248+m*20,457),s.lineTo(252+m*20,457),s.lineTo(242+m*20,465),s.closePath(),s.fill();s.restore(),ve(s,"SCAN \xB7 DELIVER \xB7 DISAPPEAR",256,474,{size:13,fill:"rgba(214,245,255,0.56)",spacing:1.8})}else{s.fillStyle="#ff3fc8",s.fillRect(28,28,30,456),s.fillStyle="#2fe7ff",s.fillRect(454,28,30,456),s.fillStyle="rgba(255,255,255,0.28)",s.fillRect(28,28,30,2),s.fillRect(454,28,30,2),s.fillStyle="rgba(0,0,0,0.22)",s.fillRect(55,28,3,456),s.fillRect(481,28,3,456),ve(s,"AWB 0824-08-01 \xB7 NIGHT RUN",108,50,{size:10,fill:"rgba(214,245,255,0.45)",spacing:1.6}),ve(s,"N//01",426,50,{size:10,fill:"rgba(214,245,255,0.35)",align:"right",spacing:1.6}),ve(s,"N//",108,172,{size:148,weight:800,font:xn,fill:"#f5fcff",spacing:4,glow:"#2fe7ff",glowBlur:18}),ve(s,"01",108,318,{size:148,weight:800,font:xn,fill:"#35e9ff",spacing:4,glow:"#ff3fc8",glowBlur:16}),ve(s,"NEON EXPRESS",108,414,{size:30,font:es,fill:"#e8f9ff",spacing:3}),ve(s,"KEEP THE CITY MOVING",108,456,{size:17,font:es,fill:"rgba(215,244,255,0.6)",spacing:2}),qd(s,108,72,300,28,"#ffd35a","#06101d",16),s.save();let a=s.createLinearGradient(108,0,420,0);a.addColorStop(0,"rgba(180,235,255,0.5)"),a.addColorStop(.33,"rgba(235,250,255,0.24)"),a.addColorStop(.66,"rgba(180,235,255,0.5)"),a.addColorStop(1,"rgba(235,250,255,0.24)"),s.fillStyle=a,s.fillRect(108,472,312,8),s.fillStyle="rgba(3,10,18,0.55)";for(let l=0;l<16;l++)s.beginPath(),s.moveTo(108+l*20,480),s.lineTo(118+l*20,472),s.lineTo(122+l*20,472),s.lineTo(112+l*20,480),s.closePath(),s.fill();s.restore(),ve(s,"AWB 0824-08-01 \xB7 24H \xB7 SECTOR 08",108,488,{size:9,fill:"rgba(214,245,255,0.4)",spacing:1.4}),s.save();let c=s.createLinearGradient(392,0,414,0);c.addColorStop(0,"rgba(226,238,222,0.14)"),c.addColorStop(.5,"rgba(255,255,255,0.26)"),c.addColorStop(1,"rgba(226,238,222,0.12)"),s.fillStyle=c,s.beginPath(),s.moveTo(394,148),s.lineTo(412,150),s.lineTo(410,356),s.lineTo(392,354),s.closePath(),s.fill(),s.strokeStyle="rgba(255,255,255,0.18)",s.lineWidth=1,s.beginPath(),s.moveTo(398,152),s.lineTo(399,354),s.moveTo(406,154),s.lineTo(405,354),s.stroke(),s.restore()}s.save();for(let[a,c,l,h]of[[15,15,1,1],[497,15,-1,1],[15,497,1,-1],[497,497,-1,-1]]){let f=s.createLinearGradient(a,c,a+l*44,c+h*44);f.addColorStop(0,"rgba(170,220,255,0.32)"),f.addColorStop(.5,"rgba(80,120,160,0.18)"),f.addColorStop(1,"rgba(20,40,64,0.46)"),s.strokeStyle=f,s.lineWidth=7,s.lineCap="square",s.beginPath(),s.moveTo(a+l*42,c),s.lineTo(a,c),s.lineTo(a,c+h*42),s.stroke(),s.strokeStyle="rgba(210,240,255,0.25)",s.lineWidth=1.4,s.beginPath(),s.moveTo(a+l*38,c+h*3.2),s.lineTo(a+l*3.2,c+h*3.2),s.lineTo(a+l*3.2,c+h*38),s.stroke(),Rt(s,a+l*24,c+h*9,2,"rgba(170,208,240,0.5)"),Rt(s,a+l*9,c+h*24,2,"rgba(170,208,240,0.5)")}s.restore();for(let[a,c]of[[24,24],[488,24],[24,488],[488,488]])s.fillStyle="#0a1422",s.beginPath(),s.arc(a,c,9,0,Math.PI*2),s.fill(),s.fillStyle="rgba(160,220,255,0.35)",s.beginPath(),s.arc(a-2,c-2,3,0,Math.PI*2),s.fill();for(let[a,c]of[[512/2,14],[512/2,498],[14,512/2],[498,512/2]])Rt(s,a,c,2.2,"rgba(170,208,240,0.5)");s.save();for(let a=0;a<26;a++){s.strokeStyle=o.chance(.55)?`rgba(210,235,255,${o.range(.035,.1)})`:`rgba(0,0,0,${o.range(.08,.22)})`,s.lineWidth=o.range(.6,1.5);let c=o.range(18,494),l=o.range(18,494);s.beginPath(),s.moveTo(c,l),s.lineTo(c+o.range(-28,28),l+o.range(-3,3)),s.stroke()}return s.restore(),Rs(s,512,512,o,{streaks:12,drops:14,alpha:.11,color:"#cdeeff",edge:.25}),ao(s,512,512,o,{count:40,alpha:.08}),zn(n)}function $d(){let t=On(384,192),n=t.getContext("2d"),s=Yt(8204);n.fillStyle="#0a1324",n.fillRect(0,0,384,192),n.save();for(let o=0;o<46;o++)n.fillStyle=`rgba(180,220,255,${s.range(.012,.045)})`,n.fillRect(s.range(0,384),s.range(0,192),s.range(14,80),s.range(.6,1.6));for(let o=0;o<9;o++){let r=s.range(18,366),a=s.range(20,192*.7),c=s.range(14,52),l=n.createLinearGradient(0,a,0,a+c);l.addColorStop(0,"rgba(2,5,10,0.28)"),l.addColorStop(1,"rgba(2,5,10,0)"),n.fillStyle=l,n.fillRect(r,a,s.range(1,2.4),c)}n.restore(),n.strokeStyle="rgba(140,205,255,0.2)",n.lineWidth=1.5,at(n,20,20,344,152,6),n.stroke(),n.fillStyle="rgba(110,200,255,0.05)",n.fillRect(22,78,340,1.2),n.fillRect(22,154,340,1.2),n.strokeStyle="#e8f7ff",n.lineWidth=8,n.strokeRect(9,9,366,174),n.save(),n.strokeStyle="rgba(255,255,255,0.35)",n.lineWidth=1.6,n.beginPath(),n.moveTo(13,179),n.lineTo(13,13),n.lineTo(371,13),n.stroke(),n.strokeStyle="rgba(0,0,0,0.35)",n.beginPath(),n.moveTo(371,13),n.lineTo(371,179),n.lineTo(13,179),n.stroke(),n.restore(),ve(n,"\u65B0\u6E2F \xB7 2088",384/2,36,{size:26,font:Bt,weight:700,fill:"#effbff",align:"center",spacing:4}),ve(n,"NR\xB70824",384/2,116,{size:96,font:xn,weight:800,fill:"#f7fdff",align:"center",spacing:1}),ve(n,"NEO RAIN DELIVERY",384/2,168,{size:18,font:es,fill:"#6cecff",align:"center",spacing:2.8});for(let[o,r]of[[26,26],[358,26],[26,166],[358,166]])Rt(n,o,r,3.2,"rgba(190,225,255,0.6)");ve(n,"SECTOR 08",40,32,{size:8,fill:"rgba(190,230,255,0.45)",spacing:1.2}),ve(n,"NEO RAIN",344,32,{size:8,fill:"rgba(190,230,255,0.45)",align:"right",spacing:1.2}),s0(n,384,192,{alpha:.055,bands:2,start:.08,gap:.46,span:.13,lean:.16}),Rs(n,384,192,s,{streaks:8,drops:12,alpha:.12,color:"#d6f2ff",edge:.2}),ao(n,384,192,s,{count:30,alpha:.08}),n.save();for(let o=0;o<12;o++){n.strokeStyle=`rgba(200,230,255,${s.range(.05,.14)})`,n.lineWidth=.8;let r=s.range(20,364),a=s.range(20,172);n.beginPath(),n.moveTo(r,a),n.lineTo(r+s.range(-24,24),a+s.range(-2,2)),n.stroke()}return n.restore(),zn(t)}function eu(i=1){let n=Yt(i*733+17),s=hi[i%hi.length],o=On(256,448),r=o.getContext("2d");r.fillStyle="#040a14",r.fillRect(0,0,256,448),r.save();for(let M=0;M<38;M++)r.fillStyle=`rgba(180,220,255,${n.range(.012,.045)})`,r.fillRect(n.range(0,256),n.range(0,448),n.range(8,42),n.range(.6,1.6));r.restore(),r.strokeStyle="rgba(150,220,255,0.35)",r.lineWidth=6,r.strokeRect(3,3,250,442);let a=r.createLinearGradient(0,0,256,0);a.addColorStop(0,s.c),a.addColorStop(.5,s.a),a.addColorStop(1,s.b),r.fillStyle=a,r.fillRect(14,14,228,58),r.fillStyle="rgba(255,255,255,0.22)",r.fillRect(14,14,228,2.4),r.fillStyle="rgba(3,10,20,0.28)",r.fillRect(14,68,228,4),r.strokeStyle="rgba(4,14,26,0.45)",r.lineWidth=1.6,r.strokeRect(14,14,228,58),r.save(),r.shadowColor=s.a,r.shadowBlur=12,r.fillStyle="rgba(255,255,255,0.5)",r.fillRect(18,22,1.8,42),r.fillRect(236,22,1.8,42),r.restore(),ve(r,"COLD DRINKS",256/2,44,{size:25,weight:700,font:xn,fill:s.ink,align:"center",spacing:2.4}),ve(r,"AQUA\xB788 / CHILLED",256/2,23,{size:7.5,fill:fe("#03101c",.7),align:"center",spacing:1.8}),Rt(r,22,22,1.8,"rgba(255,255,255,0.45)"),Rt(r,234,22,1.8,"rgba(255,255,255,0.45)"),Rt(r,22,64,1.8,"rgba(255,255,255,0.4)"),Rt(r,234,64,1.8,"rgba(255,255,255,0.4)"),r.save();for(let M of[26,180])for(let y=0;y<3;y++)r.fillStyle="rgba(2,6,12,0.58)",r.fillRect(M,75+y*4,50,2),r.fillStyle="rgba(160,210,250,0.16)",r.fillRect(M,77+y*4,50,.8);r.restore();let c=18,l=86,h=220,f=270,d=r.createLinearGradient(0,l,0,l+f);d.addColorStop(0,"#d9f8ff"),d.addColorStop(.5,"#7ccfee"),d.addColorStop(1,"#163a6a"),r.fillStyle=d,r.fillRect(c,l,h,f);for(let M=0;M<4;M++){let y=l+8+M*(f/4),b=f/4-10;r.fillStyle="rgba(3,8,18,0.55)",r.fillRect(c,y+b,h,5);for(let P=c+6;P<c+h-14;P+=n.range(18,26)){let S=n.range(11,17),R=n.range(b*.42,b*.92),T=y+b-R;r.fillStyle=n.pick([s.a,s.b,s.c,"#ffffff","#ffcc54","#ff555f","#57ffc0"]),at(r,P,T,S,R,3),r.fill(),r.fillStyle="rgba(255,255,255,0.72)",r.fillRect(P+2,T+R*.2,S-4,Math.max(2,R*.12)),r.fillStyle="rgba(4,10,20,0.44)",r.fillRect(P+2,T+R*.58,S-4,R*.16),r.fillStyle="rgba(255,255,255,0.24)",r.fillRect(P+2,T+1.5,S-4,1.2)}r.fillStyle="rgba(170,220,255,0.18)",r.fillRect(c,y+b,h,1);for(let P=c+10;P<c+h-18;P+=n.range(34,58))r.fillStyle="rgba(244,251,255,0.8)",r.fillRect(P,y+b+1.2,10,4),r.fillStyle="rgba(5,11,22,0.7)",r.fillRect(P+1.5,y+b+2.6,5.4,1);for(let P=1;P<4;P++){let S=c+P*(h/4);r.fillStyle="rgba(3,8,18,0.32)",r.fillRect(S,y,1.5,b+5),r.fillStyle="rgba(170,220,255,0.09)",r.fillRect(S+1.5,y,.8,b+5)}}r.save(),r.beginPath(),r.rect(c,l,h,f),r.clip();for(let M=0;M<34;M++){let y=n.range(c+6,c+h-6),b=n.range(l+6,l+f-10),P=n.range(1,2.7),S=r.createRadialGradient(y-P*.3,b-P*.35,0,y,b,P);if(S.addColorStop(0,"rgba(255,255,255,0.55)"),S.addColorStop(.45,"rgba(190,235,255,0.24)"),S.addColorStop(1,"rgba(190,235,255,0)"),r.fillStyle=S,r.beginPath(),r.arc(y,b,P,0,Math.PI*2),r.fill(),n.chance(.24)){let R=r.createLinearGradient(y,b,y,b+P*7);R.addColorStop(0,"rgba(210,245,255,0.22)"),R.addColorStop(1,"rgba(210,245,255,0)"),r.fillStyle=R,r.fillRect(y-.6,b,1.2,P*7)}}r.restore(),r.save(),r.globalAlpha=.26,r.fillStyle="#ffffff",r.beginPath(),r.moveTo(c+10,l),r.lineTo(c+50,l),r.lineTo(c+10,l+f),r.lineTo(c-16,l+f),r.closePath(),r.fill(),r.beginPath(),r.moveTo(c+80,l),r.lineTo(c+94,l),r.lineTo(c+54,l+f),r.lineTo(c+40,l+f),r.closePath(),r.fill(),r.restore(),r.strokeStyle="#091423",r.lineWidth=8,r.strokeRect(c,l,h,f),r.save(),r.globalCompositeOperation="screen",r.fillStyle="rgba(255,255,255,0.16)",r.fillRect(c+h*.72,l+6,2.4,f-12),r.fillStyle="rgba(255,255,255,0.08)",r.fillRect(c+h*.18,l+6,1.2,f-12),r.restore(),r.strokeStyle="rgba(170,220,255,0.22)",r.lineWidth=1.4,r.strokeRect(c+5,l+5,h-10,f-10),r.fillStyle="rgba(210,245,255,0.16)",r.fillRect(c+6,l+f-6,h-12,1);let u=18,p=368,g=220,m=58,v=r.createLinearGradient(0,p,0,p+m);v.addColorStop(0,"#0a1627"),v.addColorStop(.5,"#07111f"),v.addColorStop(1,"#030912"),r.fillStyle=v,r.fillRect(u,p,g,m),r.strokeStyle="rgba(150,220,255,0.18)",r.lineWidth=1.4,r.strokeRect(u+.5,p+.5,g-1,m-1),r.fillStyle=fe(s.a,.5),r.fillRect(u+2,p+2,g-4,1.4),r.fillStyle=s.a,at(r,30,380,48,30,4),r.fill(),r.fillStyle="rgba(255,255,255,0.2)",at(r,32,382,44,4,2),r.fill(),r.fillStyle="rgba(3,10,20,0.35)",r.fillRect(34,390,40,1),r.fillRect(34,394,28,1),r.fillStyle="rgba(255,255,255,0.55)";for(let M=0;M<3;M++)r.fillRect(36+M*10,399,6,4);r.strokeStyle="rgba(255,255,255,0.3)",r.lineWidth=1,at(r,30.5,380.5,47,29,4),r.stroke(),r.fillStyle=s.b,at(r,88,380,26,30,4),r.fill(),r.fillStyle="rgba(2,6,12,0.8)",r.fillRect(97,384,8,22),r.fillStyle="rgba(255,255,255,0.25)",r.fillRect(98,385,1.5,20),r.fillStyle="#02060d",at(r,118,376,34,16,3),r.fill(),r.fillStyle="rgba(190,240,255,0.7)",r.fillRect(122,386,26,2),r.fillStyle="rgba(120,255,190,0.8)",r.beginPath(),r.arc(147,380,1.5,0,Math.PI*2),r.fill(),r.strokeStyle="rgba(160,220,255,0.32)",r.lineWidth=1,at(r,118.5,376.5,33,15,3),r.stroke(),r.fillStyle="#02060d",r.fillRect(158,376,12,16),r.strokeStyle="rgba(160,220,255,0.3)",r.strokeRect(158.5,376.5,11,15),r.fillStyle="rgba(2,5,10,0.9)",r.fillRect(162.5,378.5,3,7),r.fillStyle="rgba(190,230,255,0.35)",r.fillRect(163.5,378.5,1,7);for(let M=0;M<4;M++){let y=121+M*13;r.fillStyle=M===0?s.a:M===3?s.b:"rgba(40,62,90,0.9)",at(r,y,401,9,10,2),r.fill(),r.fillStyle="rgba(255,255,255,0.25)",r.fillRect(y+1,402,7,1.5),r.strokeStyle="rgba(160,210,255,0.25)",r.lineWidth=.8,at(r,y+.4,401.4,8.2,9.2,2),r.stroke()}ve(r,"CARD \xB7 COIN \xB7 SELECT",143,420,{size:6.4,fill:"rgba(200,235,255,0.55)",align:"center",spacing:1}),ve(r,"24H",226,397,{size:28,weight:700,font:xn,fill:"#f7fdff",align:"right",spacing:2}),Rt(r,23,373,1.7,"rgba(170,208,240,0.45)"),Rt(r,233,373,1.7,"rgba(170,208,240,0.45)"),ve(r,"\u96E8\u591C\u8865\u7ED9\u7AD9",256/2,434,{size:14,font:Bt,fill:"rgba(218,246,255,0.65)",align:"center",spacing:3}),Zd(r,7,7,242,434,7,{light:"rgba(180,225,255,0.28)",dark:"rgba(0,0,0,0.4)",lineWidth:2});for(let[M,y]of[[11,11],[245,11],[11,437],[245,437]])Rt(r,M,y,2.2,"rgba(170,208,240,0.55)");r.save();for(let M=0;M<10;M++){r.strokeStyle=`rgba(190,225,255,${n.range(.05,.14)})`,r.lineWidth=1,r.beginPath();let y=n.range(10,246),b=448-n.range(8,36);r.moveTo(y,b),r.lineTo(y+n.range(4,20),b+n.range(-2,2)),r.stroke()}return r.restore(),zn(o)}function tu(){let t=Yt(8824),n=On(1024,300),s=n.getContext("2d");s.clearRect(0,0,1024,300),at(s,10,10,1004,280,20),s.fillStyle="#05142a",s.fill(),fi(s,1024,300,{vertical:[.25,.5,.75],dark:"rgba(0,0,0,0.2)",light:"rgba(255,255,255,0.045)",inset:24}),s.strokeStyle="#3fe4ff",s.lineWidth=8,s.shadowColor="#3fe4ff",s.shadowBlur=18,at(s,10,10,1004,280,20),s.stroke(),s.shadowBlur=0,s.strokeStyle="rgba(120,231,255,0.35)",s.lineWidth=2,at(s,26,26,972,248,13),s.stroke(),s.strokeStyle="rgba(190,235,255,0.18)",s.lineWidth=1.4,at(s,30,30,964,240,11),s.stroke(),s.save(),s.strokeStyle="rgba(120,231,255,0.28)",s.lineWidth=2,s.setLineDash([7,11]),s.beginPath(),s.moveTo(72,210),s.lineTo(790,210),s.stroke(),s.setLineDash([]);for(let[o,r]of[[150,"N1"],[312,"N2"],[474,"N3"],[636,"N4"],[772,"08"]])s.fillStyle="#05142a",s.beginPath(),s.arc(o,210,6.5,0,Math.PI*2),s.fill(),s.strokeStyle="rgba(120,231,255,0.75)",s.lineWidth=2,s.beginPath(),s.arc(o,210,6.5,0,Math.PI*2),s.stroke(),s.fillStyle="rgba(191,238,255,0.55)",s.beginPath(),s.arc(o,210,2.2,0,Math.PI*2),s.fill(),ve(s,r,o,193,{size:10,fill:"rgba(191,238,255,0.55)",align:"center",spacing:1.4});s.restore(),ve(s,"ROUTE 08 \xB7 NEW HARBOR / CENTRAL",1024*.5,46,{size:12,fill:"rgba(191,238,255,0.5)",align:"center",spacing:2}),ve(s,"GRID 19-24",954,46,{size:11,fill:"rgba(191,238,255,0.38)",align:"right",spacing:1.6}),ve(s,"\u65B0\u6E2F",72,106,{size:82,font:Bt,weight:700,fill:"#f4fcff",spacing:6}),ve(s,"NEW HARBOR",300,82,{size:44,font:xn,weight:700,fill:"#77edff",spacing:4}),ve(s,"SECTOR 08  \u2191  CENTRAL",302,132,{size:28,font:es,fill:"#e6f8ff",spacing:2.4}),s.strokeStyle="#f2fcff",s.fillStyle="#f2fcff",s.lineWidth=18,s.lineCap="round",s.lineJoin="round",s.beginPath(),s.moveTo(840,138),s.lineTo(940,138),s.stroke(),s.beginPath(),s.moveTo(900,88),s.lineTo(948,138),s.lineTo(900,188),s.closePath(),s.fill(),s.beginPath(),s.moveTo(856,138),s.lineTo(818,92),s.moveTo(856,138),s.lineTo(818,184),s.stroke(),s.fillStyle="#ffcf5a",s.fillRect(64,226,896,4),s.fillStyle="rgba(255,255,255,0.22)",s.fillRect(64,226,896,1),s.fillStyle="rgba(0,0,0,0.35)",s.fillRect(64,230,896,1.2),ve(s,"RAIN CITY EXPRESSWAY  /  KEEP CLEAR  /  24H",70,258,{size:20,fill:"#bfeeff",spacing:3}),ve(s,"\u96E8\u591C\u8DEF\u6ED1 \xB7 \u6162\u884C",954,258,{size:20,font:Bt,fill:"#ffd77c",align:"right",spacing:4});for(let[o,r]of[[34,34],[990,34],[34,266],[990,266],[1024*.5,34],[34,300*.5],[990,300*.5]])Rt(s,o,r,3,"rgba(170,215,250,0.65)");return s0(s,1024,300,{alpha:.05,bands:2,start:.07,gap:.45,span:.1,lean:.06}),Rs(s,1024,300,t,{streaks:14,drops:18,alpha:.14,color:"#bfe8ff",edge:.2}),ao(s,1024,300,t,{count:64,alpha:.08}),zn(n)}function vr(i="HOLO-WHALE // 00",e="PROJECTION STABLE"){let s=On(512,176),o=s.getContext("2d");o.clearRect(0,0,512,176),o.strokeStyle="rgba(90,235,255,0.55)",o.lineWidth=2,o.beginPath(),o.moveTo(10,20),o.lineTo(170,20),o.lineTo(186,36),o.lineTo(186,140),o.lineTo(170,156),o.lineTo(10,156),o.stroke(),o.strokeStyle="rgba(90,235,255,0.26)",o.lineWidth=1.2,o.beginPath(),o.moveTo(17,28),o.lineTo(162,28),o.lineTo(178,44),o.lineTo(178,132),o.lineTo(162,148),o.lineTo(17,148),o.stroke(),o.save(),o.strokeStyle="rgba(90,235,255,0.28)",o.lineWidth=1.4,o.setLineDash([7,10]),o.beginPath(),o.moveTo(198,20),o.lineTo(498,20),o.moveTo(198,156),o.lineTo(498,156),o.stroke(),o.setLineDash([]),o.strokeStyle="rgba(90,235,255,0.55)",o.lineWidth=2,o.beginPath(),o.moveTo(484,20),o.lineTo(500,20),o.lineTo(500,36),o.stroke(),o.beginPath(),o.moveTo(484,156),o.lineTo(500,156),o.lineTo(500,140),o.stroke(),o.restore(),o.save();for(let a=28;a<150;a+=6)o.globalAlpha=.055,o.fillStyle="#59ebff",o.fillRect(200,a,298,1);o.globalAlpha=1;let r=o.createLinearGradient(0,48,0,72);r.addColorStop(0,"rgba(90,235,255,0)"),r.addColorStop(.5,"rgba(90,235,255,0.1)"),r.addColorStop(1,"rgba(90,235,255,0)"),o.fillStyle=r,o.fillRect(200,48,298,24),o.restore(),ve(o,"SYS.08",202,34,{size:9,fill:"rgba(180,245,255,0.5)",spacing:1.4}),ve(o,"LINK 98.2%",498,38,{size:10,fill:"rgba(180,245,255,0.62)",align:"right",spacing:1.4}),ve(o,"SYNC 0.04",498,54,{size:9,fill:"rgba(90,235,255,0.55)",align:"right",spacing:1.4}),ve(o,"SIG 88.4",220,104,{size:10,fill:"rgba(180,245,255,0.6)",spacing:1.4}),ve(o,"CH 08",463,104,{size:10,fill:"rgba(90,235,255,0.55)",align:"right",spacing:1.4}),o.save(),o.strokeStyle="rgba(90,235,255,0.4)",o.lineWidth=1.4,o.beginPath(),o.arc(474,80,10,0,Math.PI*2),o.stroke(),o.beginPath(),o.moveTo(474,63),o.lineTo(474,97),o.moveTo(457,80),o.lineTo(491,80),o.stroke(),o.fillStyle="rgba(180,245,255,0.7)",o.fillRect(472.5,78.5,3,3),o.restore(),ve(o,i,28,66,{size:24,fill:"#bff8ff",spacing:2,glow:"#42e8ff",glowBlur:10}),ve(o,e,28,108,{size:15,fill:"rgba(180,245,255,0.8)",spacing:1.8}),ve(o,"\u96E8\u591C 08",28,138,{size:15,font:Bt,fill:"#59eaff",spacing:3}),o.fillStyle="rgba(90,235,255,0.8)";for(let a=0;a<14;a++)o.fillRect(220+a*18,120,9,8+a%4*4);o.fillStyle="rgba(90,235,255,0.35)";for(let a=0;a<14;a++)o.fillRect(220+a*18,144,9,1.2);o.fillStyle="rgba(90,235,255,0.16)",o.fillRect(220,112,243,1),o.fillStyle="rgba(90,235,255,0.3)";for(let a=44;a<=140;a+=16)o.fillRect(20,a,4,1.2);return zn(s)}var n0,xn,Bt,es,hi,Xd,Jy,Yd,Hd,Bd,Fd,lo=dt(()=>{wt();$i();n0=8;xn='"Bahnschrift SemiCondensed", "Bahnschrift", "Arial Narrow", "Segoe UI", sans-serif',Bt='"Microsoft YaHei", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif',es='"Cascadia Code", "Consolas", "SFMono-Regular", monospace',hi=[{a:"#2fe7ff",b:"#ff3fc8",c:"#6c5cff",d:"#ffe36a",ink:"#041023"},{a:"#ff3fc8",b:"#ffb24a",c:"#7650ff",d:"#72f4ff",ink:"#16061a"},{a:"#7a6cff",b:"#2fe7ff",c:"#ff43c8",d:"#f9fbff",ink:"#060b22"},{a:"#ffb24a",b:"#ff3d62",c:"#6d58ff",d:"#62e9ff",ink:"#180a08"},{a:"#4fffc2",b:"#2e8dff",c:"#8f65ff",d:"#ff62cc",ink:"#031216"},{a:"#ff6a36",b:"#ff3fc8",c:"#6d4dff",d:"#8ff2ff",ink:"#19070b"},{a:"#ffde5c",b:"#ff4d9f",c:"#664cff",d:"#70f0ff",ink:"#150f04"},{a:"#35f0ff",b:"#ff6bce",c:"#5060ff",d:"#fff4c2",ink:"#031124"}],Xd=["\u9713\u8679","\u96E8\u591C","\u672A\u6765","\u591C\u57CE","\u6D6E\u5149","\u4E0D\u591C","\u65B0\u6E2F","\u5E7B\u5883","\u96F6\u53F7\u533A","\u7535\u5B50\u68A6","\u96E8\u90FD","\u65E0\u7720"],Jy=[["CYBER","NIGHTS"],["NEON","DISTRICT"],["AFTER","DARK"],["SYNTH","WAVE"],["NEW","TOKYO"],["ENDLESS","RAIN"],["DREAM","STATE"],["SIGNAL","LOST"]],Yd=["\u96E8","\u591C","\u9713","\u68A6","\u7535","\u57CE","\u5149","\u672A","\u6765","\u96F6","\u5E7B","\u6E2F"],Hd=["\u9713\u8679\u4FBF\u5229\u5E97","\u6DF1\u591C\u62C9\u9762","\u672A\u6765\u7535\u5B50","\u591C\u884C\u5531\u7247","24H \u836F\u5C40","\u96F6\u53F7\u9152\u5427","\u96E8\u90FD\u4E66\u5E97","\u5E7B\u5149\u5F71\u50CF","\u65B0\u6E2F\u8336\u5BA4","\u6781\u5149\u7F51\u5496"],Bd=["NEON MART","MIDNIGHT RAMEN","FUTURE TECH","NIGHT RECORDS","24H PHARMACY","ZERO BAR","RAIN BOOKS","HALO CINEMA","HARBOR TEA","AURORA NET"];Fd=[{bg:"#050a14",frame:"#0b1426",off:"#091322",lit:["#a9e8ff","#7cd8ff","#e9f8ff","#3389b8","#637fd0"],p:.3},{bg:"#060912",frame:"#111629",off:"#0b101e",lit:["#ffe2a8","#ffc478","#fff6df","#ff9b52","#7dbaff"],p:.28},{bg:"#070813",frame:"#16112a",off:"#0d0c1b",lit:["#ff86dc","#ffb1ee","#cf9cff","#8d70ff","#72e5ff"],p:.27},{bg:"#050b15",frame:"#0d1b2d",off:"#081322",lit:["#60f0ff","#a9f8ff","#3ac9ff","#d6fbff","#ff86df"],p:.34},{bg:"#060813",frame:"#10182a",off:"#0c1120",lit:["#f9fbff","#b5d9ff","#ffd28a","#ff6acb","#50e4ff","#9a7bff"],p:.4},{bg:"#04080f",frame:"#0a1220",off:"#070e19",lit:["#6bdfff","#2c7cff","#c5f2ff","#ff6fd0"],p:.18},{bg:"#050912",frame:"#101a2c",off:"#0a1422",lit:["#cdf3ff","#76d5ff","#f4fcff","#3f9ad6"],p:.46},{bg:"#070812",frame:"#150f27",off:"#0c0a18",lit:["#ff74d9","#ff4fc5","#e1a8ff","#9c7bff","#ffd2f3"],p:.33}]});function dn(i,e=2.2){let t=`${i}:${e}`;return o0.has(t)||o0.set(t,xt(i,e)),o0.get(t)}function d0(i,e){let t=`${i}:${e}`;return a0.has(t)||a0.set(t,jd(i,e)),a0.get(t)}function sx(){if(!ol.length){for(let i=0;i<ou;i++){let e=Kd(i),t=new It({map:e,emissiveMap:e,emissive:new Pe(16777215),emissiveIntensity:.86,color:new Pe(8096168),roughness:.52,metalness:.35,fog:!0});ol.push(t)}au=ht(395796,{roughness:.58,metalness:.48}),di=ht(659744,{roughness:.45,metalness:.55}),c0=ht(725794,{roughness:.62,metalness:.28}),et=ht(857121,{roughness:.34,metalness:.82}),ye=ht(1713463,{roughness:.3,metalness:.88}),ns=ht(264209,{roughness:.6,metalness:.45}),al=xt(16722495,4.5),lu=ht(1976893,{roughness:.32,metalness:.86}),co=ht(1054501,{roughness:.36,metalness:.4,map:Jd()}),co.map.anisotropy=8,Dt=ht(1055533,{roughness:.38,metalness:.66}),rn=ht(462104,{roughness:.42,metalness:.72}),Ft=ht(264207,{roughness:.82,metalness:.22}),cu=new It({color:11131135,roughness:.16,metalness:.08,transparent:!0,opacity:.24,depthWrite:!1,side:_t,fog:!0}),h0=ht(663608,{roughness:.12,metalness:.6,emissive:666698,emissiveIntensity:.45}),hu=ht(6968096,{roughness:.74,metalness:.16}),fu=ht(726824,{roughness:.32,metalness:.65})}}function At(i,e,t=0,n=0,s=0){let o=new V(i,e);return o.position.set(t,n,s),o}function ct(i,e,t,n,s=0,o=0,r=0){return At(new De(i,e,t),n,s,o,r)}function ui(){let i=new Map,e=(s,o,r)=>{let a=s;if(a.index){let l=a.toNonIndexed();a.dispose(),a=l}r&&a.applyMatrix4(r);let c=i.get(o);c||(c=[],i.set(o,c)),c.push(a)},t=(s,o,r,a,c,l)=>new Je().compose(new w(s,o,r),new hn().setFromEuler(new Ln(a,c,l)),new w(1,1,1)),n=(s,o,r=0,a=0,c=0,l=0,h=0,f=0)=>{e(s,o,t(r,a,c,l,h,f))};return{add:n,addTransformed(s,o,r){e(s,o,r)},box(s,o,r,a,c=0,l=0,h=0,f=0,d=0,u=0){n(new De(o,r,a),s,c,l,h,f,d,u)},rounded(s,o,r,a,c,l=0,h=0,f=0,d=0,u=0,p=0,g=1){n(new Ce(o,r,a,g,c),s,l,h,f,d,u,p)},cylinder(s,o,r,a,c,l=0,h=0,f=0,d=0,u=0,p=0){n(new ke(o,r,a,c),s,l,h,f,d,u,p)},beam(s,o,r,a,c=a){let l=r[0]-o[0],h=r[1]-o[1],f=r[2]-o[2],d=Math.hypot(l,h,f);if(d<.001)return;let u=new hn().setFromUnitVectors(new w(1,0,0),new w(l/d,h/d,f/d)),p=new Je().compose(new w((o[0]+r[0])/2,(o[1]+r[1])/2,(o[2]+r[2])/2),u,new w(1,1,1));e(new De(d,c,a),s,p)},flush(s,o){for(let[r,a]of i){let c;if(a.length===1)c=a[0];else{c=yn(a,!1);for(let h of a)h.dispose()}if(!c)continue;let l=new V(c,r);l.name=o,s.add(l)}i.clear()}}}function nu(i,e,t){let n=i.attributes.uv;for(let s=0;s<n.count;s++)n.setXY(s,n.getX(s)*e,n.getY(s)*t);n.needsUpdate=!0}function rx(i,e,t,n,s=2.55,o=3.25,r=0){let a=Math.max(2,Math.round(e/s)),c=Math.max(2,Math.round(n/s)),l=Math.max(2,Math.round(t/o)),h=i.attributes.uv,f=[[c/16,l/16],[c/16,l/16],[1,1],[1,1],[a/16,l/16],[a/16,l/16]];for(let d=0;d<6;d++){let[u,p]=f[d];for(let g=0;g<4;g++){let m=d*4+g,v=h.getX(m)*u+r,M=h.getY(m)*p+(d===4||d===5?r*.37:0);h.setXY(m,v,M)}}h.needsUpdate=!0}function qt(i,e){let{kind:t="target",seed:n=1,height:s=10,width:o,x:r=0,y:a=10,z:c=0,rotY:l=0,intensity:h=1.85,additive:f,backing:d=!0,frame:u=!1,flicker:p=.16,scan:g=.2,frameColor:m,opacity:v=1,renderOrder:M=0}=e,y=d0(t,n),b=hi[(n+3)%hi.length],P=o??s*y.aspect,S=f??y.additive,R=Ts(y.texture,{intensity:h,additive:S,opacity:v,flicker:p,scan:g,seed:n*3.77+1.13,renderOrder:M}),T=new nt;T.name=e.name??`sign-${t}-${n}`,T.position.set(r,a,c),T.rotation.y=l,i.add(T);let O=ui();if(!S&&d){let E=At(new Ce(P+.36,s+.36,.2,1,.055),ns,0,0,-.11);if(E.name="sign-backing",T.add(E),u){let z=ct(P+.2,.12,.34,ns,0,-s/2-.15,-.02);T.add(z)}}let x=At(new ut(P,s),R,0,0,.035);if(x.name="sign-face",x.renderOrder=M,T.add(x),u&&!S){let E=m??b.a,z=dn(E,1.6),U=.11;T.add(ct(P+.44,U,.12,z,0,s/2+.16,.03)),T.add(ct(P+.44,U,.12,z,0,-s/2-.16,.03)),T.add(ct(U,s+.44,.12,z,-P/2-.16,0,.03)),T.add(ct(U,s+.44,.12,z,P/2+.16,0,.03))}if(S)for(let E of[-1,1])O.box(ye,.05,.14,.05,E*P*.28,s/2+.07,-.02),O.box(ye,.05,.14,.05,E*P*.28,-s/2-.07,-.02),O.box(ye,.08,.03,.05,E*(P/2+.02),s/2-.02,-.02),O.box(ye,.08,.03,.05,E*(P/2+.02),-s/2+.02,-.02);else{let z=d?-.015:-.035;O.box(rn,P+.34,.13,.16,0,s/2+.085,z),O.box(rn,P+.34,.13,.16,0,-s/2-.085,z),O.box(rn,.13,s+.34,.16,-P/2-.085,0,z),O.box(rn,.13,s+.34,.16,P/2+.085,0,z);for(let U of[-1,1])for(let B of[-1,1])O.cylinder(ye,.045,.045,.055,6,U*(P/2+.085),B*(s/2+.085),z+.08,Math.PI/2,0,0);if(d){O.rounded(rn,P*.52,Math.max(.4,s*.42),.05,.02,0,0,-.235);for(let U of[-1,1])for(let B of[-1,1])O.cylinder(ye,.028,.028,.03,6,U*P*.22,B*s*.17,-.262,Math.PI/2,0,0);O.box(et,P*.62,.11,.28,0,s*.28,-.35),O.box(et,P*.62,.11,.28,0,-s*.28,-.35),O.box(et,.12,s*.52,.18,0,0,-.3),O.box(Ft,.24,.34,.12,P*.34,-s*.34,-.26),O.box(rn,.04,Math.max(.4,s*.24),.04,P*.34,-s*.2,-.225)}}return O.flush(T,S?"sign-hanger":"sign-housing"),T}function ox(i,e,t=!0){let{w:n,d:s,h:o,roof:r="block"}=e,a=o+.34;if(r==="flat")return;let c=r==="spire"?n*.28:n*.38,l=r==="spire"?s*.28:s*.38,h=r==="spire"?2.6:3.2,f=At(new Ce(c,h,l,1,.09),au,0,a+h/2,0);i.add(f);let d=a+h;if(i.add(At(new Ce(c+.32,.16,l+.32,1,.045),di,0,d+.08,0)),e.roofNeon!==!1){let p=dn(e.neon||le.cyan,1.5);i.add(ct(c+.18,.1,.12,p,0,d-.2,l/2+.065))}let u=d+.16;if(r==="antenna"||r==="spire"){let p=e.mastHeight??(r==="spire"?12+e.seed%7*1.7:7+e.seed%5*1.6);i.add(At(new ke(.28,.34,.36,8),ye,0,u+.18,0)),i.add(At(new ke(.15,.22,.5,8),et,0,u+.6,0));let g=ct(.18,p,.18,et,0,u+p/2,0);if(i.add(g),r==="spire"){let v=At(new Pi(.55,4.2,4,1),et,0,u+2.1,0);v.rotation.y=Math.PI/4,i.add(v)}u+=p,i.add(At(new ke(.12,.2,.3,8),ye,0,u-.1,0));let m=At(new lt(.17,8,8),al,0,u+.1,0);if(i.add(m),t&&e.glowBeacon){let v=$t(16724807,3.2,.7);v.position.set(0,u+.1,0),i.add(v)}}}function ax(i,e,t={}){let{w:n,d:s,h:o}=e,r=t.main??e.neon??le.cyan,a=t.accent??e.accent??le.pink,c=ll(e),l=dn(r,2),h=dn(a,1.8);i.add(ct(.2,o*.82,.13,l,-n*.42,o*.5,s/2+.08)),i.add(ct(.2,o*.55,.13,h,n*.42,o*.36,s/2+.08)),i.add(ct(.13,o*.88,.2,l,c*(n/2+.07),o*.5,s*.38)),i.add(ct(n*.6,.13,.16,h,0,o-.65,s/2+.09))}function ll(i){return i.side??(i.x<0?1:-1)}function lx(i){return i.style==="far"?0:i.style==="back"?1:2}function iu(i,{face:e,side:t,w:n,d:s,u:o,y:r,scale:a=1}){let c=1*a,l=.72*a,h=.4*a,f=.02;if(e==="side"){let d=t*(n/2+h/2+f),u=t*(n/2+h+f);i.rounded(ye,h,l,c,.06*a,d,r,o),i.cylinder(Ft,.21*a,.21*a,.05,12,u,r+.06*a,o,0,0,Math.PI/2),i.cylinder(ye,.07*a,.07*a,.07,8,u,r+.06*a,o,0,0,Math.PI/2);for(let p=0;p<4;p++)i.box(Ft,.04,.028*a,c*.78,u,r-.17*a+p*.1*a,o);i.box(et,h+.14,.05,c*.86,t*(n/2+h/2+.05),r-l/2-.06,o),i.box(et,.07,.3,.07,t*(n/2+h*.78),r-l/2-.16,o-c*.32),i.box(et,.07,.3,.07,t*(n/2+h*.78),r-l/2-.16,o+c*.32)}else{let d=s/2+h/2+f,u=s/2+h+f;i.rounded(ye,c,l,h,.06*a,o,r,d),i.cylinder(Ft,.21*a,.21*a,.05,12,o,r+.06*a,u,Math.PI/2,0,0),i.cylinder(ye,.07*a,.07*a,.07,8,o,r+.06*a,u,Math.PI/2,0,0);for(let p=0;p<4;p++)i.box(Ft,c*.78,.028*a,.04,o,r-.17*a+p*.1*a,u);i.box(et,c*.86,.05,h+.14,o,r-l/2-.06,s/2+h/2+.05),i.box(et,.07,.3,.07,o-c*.32,r-l/2-.16,s/2+h*.78),i.box(et,.07,.3,.07,o+c*.32,r-l/2-.16,s/2+h*.78)}}function su(i,{face:e,side:t,w:n,d:s,u:o,y:r,scale:a=1}){let c=.95*a,l=1*a,h=.07*a;if(e==="side"){i.box(rn,h,l,c,t*(n/2+h/2+.01),r,o);let f=t*(n/2+h+.02);for(let d=0;d<5;d++)i.box(Ft,.05*a,.09*a,c*.86,f,r-l*.32+d*l*.16,o)}else{i.box(rn,c,l,h,o,r,s/2+h/2+.01);let f=s/2+h+.02;for(let d=0;d<5;d++)i.box(Ft,c*.86,.09*a,.05*a,o,r-l*.32+d*l*.16,f)}}function l0(i,{face:e,side:t,w:n,d:s,u:o,yBottom:r,yTop:a}){let c=a-r;if(c<1.4)return;let l=.06;if(e==="side"){let h=t*(n/2+.06);i.cylinder(et,l,l,c,6,h,(r+a)/2,o);for(let f=r+1;f<a-.5;f+=4.2)i.box(ye,.16,.06,.17,t*(n/2+.035),f,o);i.box(et,.22,.16,.22,t*(n/2+.1),r+.06,o)}else{let h=s/2+.06;i.cylinder(et,l,l,c,6,o,(r+a)/2,h);for(let f=r+1;f<a-.5;f+=4.2)i.box(ye,.17,.06,.16,o,f,s/2+.035);i.box(et,.22,.16,.22,o,r+.06,s/2+.1)}}function cx(i,e,t,n){if(t<=0)return;let{w:s,d:o,h:r,seed:a=1}=e,c=e.cap===!1?r:r+.34,l=e.towerTier===!0,h=n.sign(),f=n.sign(),d=s/2-1.9,u=o/2-1.9,p={x:h*(l?d:s*.32),z:f*(l?u:o*.3)},g={x:-h*(l?d:s*.26),z:-f*(l?u:o*.25)},m={x:-h*(l?d:s*.3),z:f*(l?u:o*.28)},v=Math.min(1.7,Math.max(.95,s*.09)),M=Math.min(1.35,Math.max(.85,o*.085));i.rounded(ye,v,.8,M,.07,p.x,c+.4,p.z),i.cylinder(Ft,Math.min(v,M)*.28,Math.min(v,M)*.28,.06,12,p.x,c+.83,p.z),i.cylinder(ye,Math.min(v,M)*.11,Math.min(v,M)*.11,.08,8,p.x,c+.84,p.z);for(let y=0;y<2;y++)i.box(Ft,v*.72,.06,.04,p.x,c+.2+y*.14,p.z+f*(M/2+.026));if(i.rounded(Dt,v*.72,.62,M*.8,.055,g.x,c+.31,g.z),i.cylinder(et,.07,.09,1,6,m.x,c+.5,m.z),i.cylinder(ye,.13,.13,.07,8,m.x,c+1.04,m.z),t>=2){i.cylinder(et,.055,.075,.8,6,m.x+.36,c+.4,m.z-.3),i.cylinder(ye,.105,.105,.06,8,m.x+.36,c+.83,m.z-.3);let y=g.x+h*.45,b=g.z-f*.42,P=2+a%3*.35;if(i.box(ye,.07,P,.07,y,c+P/2,b),i.box(ye,.62,.045,.045,y,c+P*.82,b),i.box(ye,.045,.045,.44,y,c+P*.7,b),r>50){let S=h*(s/2-.85),R=-f*(o/2-.85);i.cylinder(ye,.055,.075,.8,6,S,c+.4,R),i.add(new lt(.14,8,8),al,S,c+.86,R)}}}function hx(i,e){let t=lx(e),{w:n,d:s,h:o,seed:r=1,bay:a=2.55,floor:c=3.25,plinth:l=!0}=e,h=ll(e),f=e.hasShops===!0,d=Yt((r+5)*7919+17),u=ui(),p=e.cap===!1?o:o+.34,g=Math.max(2,Math.round(o/c)),m=o/g;if(l&&t>0?(u.rounded(di,n+.72,.2,s+.72,.055,0,.1,0),u.rounded(di,n+.64,.14,s+.64,.045,0,.72,0)):t>0&&(e.towerTier||e.style!=="far")&&u.rounded(Dt,n+.36,.24,s+.36,.06,0,.12,0),t>0){let R=l?.74:.28,T=o-.35,O=T-R;if(O>1)for(let x of[-1,1])for(let E of[-1,1])u.rounded(Dt,.34,O,.34,.055,x*(n/2-.04),(R+T)/2,E*(s/2-.04))}if(t===0){let R=o-.55;u.box(Dt,n+.24,.14,.14,0,R,s/2+.07),u.box(Dt,n+.24,.14,.14,0,R,-s/2-.07),u.box(Dt,.14,.14,s+.24,n/2+.07,R,0),u.box(Dt,.14,.14,s+.24,-n/2-.07,R,0)}else{let R=t===2?2:4;for(let T=R;T<g;T+=R){let O=m*T;O>o-1.2||(u.box(Dt,n+.12,.11,.12,0,O,s/2+.055),u.box(Dt,n+.12,.11,.12,0,O,-s/2-.055),u.box(Dt,.12,.11,s+.12,n/2+.055,O,0),u.box(Dt,.12,.11,s+.12,-n/2-.055,O,0))}u.rounded(Dt,n+.68,.2,s+.68,.05,0,o-.12,0)}let v=f?6.05:1.2,y=o-1.05-v;if(t>=1&&y>1.2){let R=t===2?1:2,T=Math.max(2,Math.round(s/a)),O=Math.max(2,Math.round(n/a));for(let x=R;x<T;x+=R){let E=-s/2+x*s/T;u.box(Dt,.1,y,.09,h*(n/2+.045),v+y/2,E)}for(let x=R;x<O;x+=R){let E=-n/2+x*n/O;u.box(Dt,.09,y,.1,E,v+y/2,s/2+.045)}}if(t>=1&&!e.towerTier&&o>10){let T=.92+d.range(-.05,.08),O=d.sign()*s*.3,x=d.sign()*n*.3;iu(u,{face:"side",side:h,w:n,d:s,u:O,y:6.45,scale:T}),iu(u,{face:"front",side:h,w:n,d:s,u:x,y:6.45,scale:T}),su(u,{face:"side",side:h,w:n,d:s,u:-O*.9,y:6.45,scale:.92}),t===2&&su(u,{face:"front",side:h,w:n,d:s,u:-x*.9,y:6.45,scale:.92});let E=l?.78:.3,z=o-.65;l0(u,{face:"side",side:h,w:n,d:s,u:O>0?s/2-.9:-(s/2-.9),yBottom:E,yTop:z}),t===2&&(l0(u,{face:"side",side:h,w:n,d:s,u:O>0?-(s/2-.9):s/2-.9,yBottom:E,yTop:z}),l0(u,{face:"front",side:h,w:n,d:s,u:x>0?-(n/2-.9):n/2-.9,yBottom:E,yTop:z}))}let b=t===0?.3:.55,P=t===0?.16:.2,S=p+b/2;if(u.box(Dt,n+.44,b,P,0,S,s/2+.02),u.box(Dt,n+.44,b,P,0,S,-s/2-.02),u.box(Dt,P,b,s+.44,n/2+.02,S,0),u.box(Dt,P,b,s+.44,-n/2-.02,S,0),t>=1){let R=p+b+.03;u.box(ye,n+.52,.06,.28,0,R,s/2+.02),u.box(ye,n+.52,.06,.28,0,R,-s/2-.02),u.box(ye,.28,.06,s+.52,n/2+.02,R,0),u.box(ye,.28,.06,s+.52,-n/2-.02,R,0)}if(t>=2)for(let R of[-1,1])for(let T of[-1,1])u.rounded(ye,.34,.72,.34,.04,R*(n/2+.02),p+.36,T*(s/2+.02));cx(u,e,t,d),u.flush(i,"building-detail")}function fx(i,e){let{w:t,d:n,h:s}=e;if(s<14)return;let o=ll(e),r=6.2,a=s-.9;if(a-r<3)return;let c=[];i.traverse(b=>{if(!b.isGroup)return;let P=b.children.find(R=>R.name==="sign-face");if(!P||!P.geometry?.parameters)return;let S=P.geometry.parameters;c.push({x:b.position.x,y:b.position.y,z:b.position.z,rotY:b.rotation.y,halfW:(S.width??0)/2,halfH:(S.height??0)/2})});let l=.62,h=(b,P)=>c.some(S=>{if(Math.abs(S.rotY)>.5!==b||S.y+S.halfH<r||S.y-S.halfH>a)return!1;let T=b?S.z:S.x,O=S.halfW;return P+l>T-O-.15&&P-l<T+O+.15}),f=n/2-.62,d=t/2-.62,u=null,p=0;for(let b of[!0,!1]){let P=b?[f,-f]:[d,-d];for(let S of P)if(!h(b,S)){u=b?"side":"front",p=S;break}if(u)break}if(!u)return;let g=ui(),m=Yt((e.seed+31)*277+5),v=o*(t/2+.09),M=n/2+.09,y=.27;if(u==="side"){let b=v;g.box(ye,.06,a-r,.06,b,(r+a)/2,p-y),g.box(ye,.06,a-r,.06,b,(r+a)/2,p+y);for(let S=r+.32;S<a-.1;S+=.58)g.box(ye,.045,.045,y*2+.06,b,S,p);for(let S=r+2.4;S<a-1.2;S+=5.8)g.box(et,.28,.06,.08,o*(t/2+.05),S,p-y-.02),g.box(et,.28,.06,.08,o*(t/2+.05),S,p+y+.02);let P=[r+.02,a-2.2];for(let S of P)S<r||S>a-.4||(g.rounded(ye,1,.1,1.3,.035,o*(t/2+.5),S,p),g.box(ye,.05,.85,.05,o*(t/2+.95),S+.47,p-.58),g.box(ye,.05,.85,.05,o*(t/2+.95),S+.47,p+.58),g.box(ye,.05,.85,.05,o*(t/2+.06),S+.47,p-.58),g.box(ye,.05,.85,.05,o*(t/2+.06),S+.47,p+.58),g.box(ye,.05,.05,1.2,o*(t/2+.95),S+.9,p),g.box(ye,.95,.05,.05,o*(t/2+.5),S+.9,p-.58),g.box(ye,.95,.05,.05,o*(t/2+.5),S+.9,p+.58))}else{let b=M;g.box(ye,.06,a-r,.06,p-y,(r+a)/2,b),g.box(ye,.06,a-r,.06,p+y,(r+a)/2,b);for(let S=r+.32;S<a-.1;S+=.58)g.box(ye,y*2+.06,.045,.045,p,S,b);for(let S=r+2.4;S<a-1.2;S+=5.8)g.box(et,.08,.06,.28,p-y-.02,S,n/2+.05),g.box(et,.08,.06,.28,p+y+.02,S,n/2+.05);let P=[r+.02,a-2.2];for(let S of P)S<r||S>a-.4||(g.rounded(ye,1.3,.1,1,.035,p,S,n/2+.5),g.box(ye,.05,.85,.05,p-.58,S+.47,n/2+.95),g.box(ye,.05,.85,.05,p+.58,S+.47,n/2+.95),g.box(ye,.05,.85,.05,p-.58,S+.47,n/2+.06),g.box(ye,.05,.85,.05,p+.58,S+.47,n/2+.06),g.box(ye,1.2,.05,.05,p,S+.9,n/2+.95),g.box(ye,.05,.05,.95,p-.58,S+.9,n/2+.5),g.box(ye,.05,.05,.95,p+.58,S+.9,n/2+.5))}g.flush(i,"building-access")}function u0(i,e){let{x:t,z:n,w:s,d:o,h:r,baseY:a=0,facade:c=0,bay:l=2.55,floor:h=3.25,uvOffset:f=0,neon:d=le.cyan,accent:u=le.pink,plinth:p=!0,cap:g=!0}=e,m=new nt;m.position.set(t,a,n),i.add(m),f0.push({minX:t-s/2-1.1,maxX:t+s/2+1.1,minZ:n-o/2-1.1,maxZ:n+o/2+1.1,top:a+r+8.5});let v=new De(s,r,o);rx(v,s,r,o,l,h,f%1);let M=ol[Math.abs(c)%ou],y=At(v,M,0,r/2,0);if(y.name="building-body",m.add(y),g){let b=ct(s+.42,.34,o+.42,di,0,r+.17,0);b.name="roof-cap",m.add(b)}if(p){let b=ct(s+.5,.72,o+.5,di,0,.36,0);b.name="plinth",m.add(b)}return e.roof!=="flat"&&ox(m,{...e,neon:d,w:s,d:o,h:r}),e.trim!==!1&&a===0&&ax(m,{...e,neon:d,accent:u},e.trimColors),hx(m,{...e,neon:d,accent:u}),m}function dx(i,e,t){let n=e.x<0,s=n?e.w/2+.11:-e.w/2-.11,o=n?Math.PI/2:-Math.PI/2,r=n?1:-1,a=Math.min(5.2,(e.d-1.5)/4),c=a*2,h=(c+.55)/2,f=ui(),d=40/1024,u=1-40/1024,p=1-448/512,g=1-104/512,m=.61,v=.61+116/1024,M=.61+116*.78/1024,y=1-138/512,b=1-(104+344*.54+12)/512;for(let P=0;P<2;P++){let R=(P===0?-1:1)*h,T=t+P*3,O=Qd(T),x=hi[T%hi.length],E=new Ot({map:O.texture,color:new Pe(.95,.95,.95),toneMapped:!1,side:_t,fog:!0}),z=At(new ut(c,a),E,s,.18+a/2,R);z.name=`shopfront-${T}`,z.rotation.y=o,i.add(z);let U=.18+a+.16,B=ct(.98,.13,c+.1,et,s+r*.42,U,R);B.name="shop-awning",i.add(B);let C=dn(P===0?x.a:x.b,1.8),L=ct(.08,.06,c*.9,C,s+r*.92,U-.1,R);L.name="shop-awning-light",i.add(L);let N=Q=>R+(n?-1:1)*(Q-.5)*c,H=Q=>.18+Q*a,Y=s+r*.045;f.rounded(ns,.14,a+.22,c+.16,.04,s-r*.08,.18+a/2,R),f.box(rn,.1,a+.06,.07,Y,.18+a/2,N(-.01)),f.box(rn,.1,a+.06,.07,Y,.18+a/2,N(1.01)),f.box(Dt,.13,.1,c+.18,s+r*.05,.18+a+.04,R);let k=(g-p)*a,de=(u-d)*c;for(let Q of[d,u])f.box(rn,.1,k,.065,s+r*.055,H((p+g)/2),N(Q));f.box(rn,.1,.075,de,s+r*.055,H(g),R),f.box(Dt,.16,.1,de+.26,s+r*.065,H(p),R),f.box(di,.08,.1,c+.1,s+r*.035,.23,R),f.rounded(Dt,.5,.08,c+.24,.03,s+r*.27,.16,R);let F=N(m),ae=N(v),X=H(p),j=H(y),ce=(F+ae)/2,K=Math.abs(ae-F);for(let Q of[F,ae])f.box(rn,.11,j-X,.075,s+r*.055,(X+j)/2,Q);f.box(rn,.11,.08,K,s+r*.055,j,ce),f.box(Dt,.12,.06,K+.12,s+r*.07,X,ce);let _e=H(b),se=N(M);f.rounded(ye,.075,.34,.05,.02,s+r*.075,_e,se),f.box(ye,.06,.04,.05,s+r*.045,_e-.12,se),f.box(ye,.06,.04,.05,s+r*.045,_e+.12,se),f.box(et,.14,.22,c*.92,s+r*.83,U-.11,R),f.box(ye,.05,.05,c+.12,s+r*.42,U+.07,R);for(let Q of[-.38,-.19,0,.19,.38])f.box(et,.9,.05,.06,s+r*.42,U-.095,R+Q*c);for(let Q of[-.42,.42]){let te=R+Q*c;f.beam(et,[s+r*.03,U-.78,te],[s+r*.85,U-.08,te],.055,.055),f.box(ye,.12,.2,.15,s+r*.04,U-.8,te)}if(P===0){let Q=At(new ut(5.2,c*2.15),new Ot({map:Qi(),color:new Pe(x.a),transparent:!0,opacity:.22,blending:cn,depthWrite:!1,toneMapped:!1,side:_t}),s+r*2.6,.186,0);Q.rotation.x=-Math.PI/2,Q.name="shop-light-pool",Q.layers.set(1),Q.userData.noBounds=!0,i.add(Q)}}f.box(Dt,.22,a+.28,.34,s-r*.015,.16+a/2,0),f.box(ye,.06,a+.2,.08,s+r*.1,.16+a/2,0),f.flush(i,"shop-detail")}function Le(i,e,t,n,s,o,r,a={}){return{kind:i,seed:e,height:t,x:n,y:s,z:o,rotY:r,...a}}function px(i,e){let t=e.seed,n=e.x<0?e.w/2+.14:-e.w/2-.14,s=e.x<0?Math.PI/2:-Math.PI/2,o=e.d/2+.14,r=a=>qt(i,a);switch(dx(i,e,t*10+1),e.id){case"L0":{r(Le("target",t+21,9,n,27.2,2.4,s,{frame:!0,frameColor:le.cyan})),r(Le("vertical",t+22,13,n,14.2,-5.7,s)),r(Le("glyphTile",t+23,5.2,n,35.1,4.4,s)),r(Le("wide",t+24,3.6,-8,33.2,o+.25,0,{intensity:1.65})),r(Le("glyph",t+25,7.4,n,31.5,-6.25,s,{intensity:2,additive:!0}));break}case"L1":{r(Le("diamond",t+20,10.5,n,33.5,.5,s,{frame:!0,frameColor:le.pink})),r(Le("wide",t+22,4.6,n,24.2,-2.2,s)),r(Le("glyphVertical",t+24,12,n,14.2,7,s,{additive:!0,intensity:2})),r(Le("wide",t+26,4,2,38.5,o+.1,0));break}case"L2":{r(Le("target",t+20,14,n,47.5,2,s,{frame:!0,frameColor:le.cyan})),r(Le("vertical",t+22,20,n,25.5,-.8,s)),r(Le("glyphTile",t+24,7.8,n,60.5,3.4,s)),r(Le("wide",t+26,5.2,1,53.5,o+.12,0,{intensity:1.8})),r(Le("glyph",t+27,9,7.5,33.5,o+.4,0,{additive:!0}));break}case"L3":{r(Le("diamond",t+20,12.5,n,33.5,.5,s,{frame:!0,frameColor:le.cyan})),r(Le("wide",t+22,4.7,n,22.4,-2,s)),r(Le("glyphTile",t+24,6,n,44,2.4,s)),r(Le("wide",t+26,4.2,-5,40.5,o+.1,0));break}case"L4":{r(Le("verticalNeon",t+20,22,n,54,0,s,{additive:!0,intensity:2.1})),r(Le("target",t+22,12,n,29,0,s,{frame:!0})),r(Le("wide",t+24,5.4,1,70,o+.12,0)),r(Le("glyphTile",t+26,7,8,50,o+.16,0));break}case"L5":{r(Le("target",t+20,10.5,n,39,-7,s)),r(Le("vertical",t+22,16,n,21,0,s)),r(Le("glyphVertical",t+24,13,n,44,6.3,s,{additive:!0})),r(Le("wide",t+26,4.2,-2,51.5,o+.1,0));break}case"L6":{r(Le("diamond",t+20,10.5,n,51,0,s)),r(Le("verticalNeon",t+22,17,n,31,0,s,{additive:!0})),r(Le("wide",t+24,5,0,63,o+.12,0));break}case"R0":{r(Le("vertical",t+21,17,n,26.8,.4,s,{frame:!0,frameColor:le.pink})),r(Le("glyphTile",t+23,5.5,n,38.4,-2.6,s)),r(Le("wide",t+25,4.2,n,15.1,1.2,s,{intensity:1.75})),r(Le("target",t+27,8.8,-1.5,30.5,o+.12,0));break}case"R1":{r(Le("target",t+20,13,n,35.5,.5,s,{frame:!0,frameColor:le.cyan})),r(Le("vertical",t+22,16,n,15.6,-.5,s)),r(Le("glyphTile",t+24,6.2,n,45.2,1.2,s)),r(Le("stripes",t+26,8.5,2.5,36.5,o+.12,0));break}case"R2":{r(Le("verticalNeon",t+20,25,n,46,-.5,s,{additive:!0,intensity:2.15})),r(Le("target",t+22,13,n,21,.5,s,{frame:!0,frameColor:le.pink})),r(Le("glyphTile",t+24,8.5,n,65.8,.8,s)),r(Le("glyph",t+26,10,5.5,63.2,o+.3,0,{additive:!0})),r(Le("vertical",t+28,19,8.5,48,o+.15,0));break}case"R3":{r(Le("wide",t+20,5.8,n,39.5,0,s,{frame:!0,frameColor:le.cyan})),r(Le("vertical",t+22,17,n,19,-6.6,s)),r(Le("target",t+24,9.5,n,49.2,.4,s)),r(Le("glyphVertical",t+26,13,n,21,6.5,s,{additive:!0})),r(Le("wide",t+28,4.6,0,51,o+.12,0));break}case"R4":{r(Le("vertical",t+20,25,n,53,0,s,{frame:!0,frameColor:le.violet})),r(Le("target",t+22,13,n,28,.5,s)),r(Le("glyphTile",t+24,8,n,73,2,s)),r(Le("wide",t+26,5.4,0,59,o+.12,0)),r(Le("glyph",t+28,12,0,34,o+.35,0,{additive:!0}));break}case"R5":{r(Le("verticalNeon",t+20,22,n,42,0,s,{additive:!0,intensity:2.05})),r(Le("stripes",t+22,11,n,22.5,0,s)),r(Le("target",t+24,10.5,n,59,0,s)),r(Le("wide",t+26,4.4,0,55,o+.12,0));break}case"R6":{r(Le("wide",t+20,5.5,n,48,0,s,{frame:!0,frameColor:le.pink})),r(Le("target",t+22,13,n,28,0,s)),r(Le("verticalNeon",t+24,19,n,62,0,s,{additive:!0})),r(Le("glyph",t+26,11,0,66,o+.3,0,{additive:!0}));break}default:break}}function mx(i,e){let t=u0(i,{...e,hasShops:!0,uvOffset:e.seed%7*.11});return px(t,e),fx(t,e),t}function ru(i,{face:e,side:t,w:n,d:s,center:o,width:r,height:a,canopyY:c,neonMat:l}){let d=e==="front"?3:2;if(e==="front"){let u=s/2;i.rounded(ns,r+.5,a+.35,.14,.04,o,.74+a/2,u+.05);for(let p=0;p<=d;p++){let g=o-r/2+r*p/d;i.box(ye,.14,a,.18,g,.74+a/2,u+.14)}for(let p=0;p<d;p++){let g=o-r/2+r*(p+.5)/d;i.box(h0,r/d-.3,a-.35,.08,g,.74+(a-.35)/2+.06,u+.12),i.box(ye,.055,.55,.06,g+r/d*.28,.74+1.75,u+.17)}i.box(ye,r+.5,.2,.26,o,.74+a,u+.14),i.rounded(Dt,r+1.1,.18,.95,.05,o,c,u+.95/2-.02),i.box(l,r+.5,.055,.09,o,c-.11,u+.95-.08);for(let p of[-1,1])i.beam(ye,[o+p*(r/2+.35),c+.95,u+.02],[o+p*(r/2+.35),c+.1,u+.95*.82],.045,.045),i.box(l,.08,a*.6,.08,o+p*(r/2+.5),.74+a*.52,u+.08);i.rounded(di,r+1.2,.58,.85,.04,o,.45,u+.4)}else{let u=t*n/2;i.rounded(ns,.14,a+.35,r+.5,.04,u+t*.05,.74+a/2,o);for(let p=0;p<=d;p++){let g=o-r/2+r*p/d;i.box(ye,.18,a,.14,u+t*.14,.74+a/2,g)}for(let p=0;p<d;p++){let g=o-r/2+r*(p+.5)/d;i.box(h0,.08,a-.35,r/d-.3,u+t*.12,.74+(a-.35)/2+.06,g),i.box(ye,.06,.55,.055,u+t*.17,.74+1.75,g+r/d*.28)}i.box(ye,.26,.2,r+.5,u+t*.14,.74+a,o),i.rounded(Dt,.95,.18,r+1.1,.05,u+t*(.95/2-.02),c,o),i.box(l,.09,.055,r+.5,u+t*(.95-.08),c-.11,o);for(let p of[-1,1])i.beam(ye,[u+t*.02,c+.95,o+p*(r/2+.35)],[u+t*.95*.82,c+.1,o+p*(r/2+.35)],.045,.045),i.box(l,.08,a*.6,.08,u+t*.08,.74+a*.52,o+p*(r/2+.5));i.rounded(di,.85,.58,r+1.2,.04,u+t*.4,.45,o)}}function gx(i){let e=ui();ru(e,{face:"front",side:1,w:34,d:26,center:0,width:9.2,height:5.15,canopyY:6.15,neonMat:dn(le.cyan,2.2)}),ru(e,{face:"side",side:-1,w:34,d:26,center:0,width:6.2,height:4.45,canopyY:5.55,neonMat:dn(le.violet,2)}),e.flush(i,"tower-lobby")}function vx(i){let t=ui();t.rounded(ye,5.6,.12,6,.045,0,22.34+.06,0);for(let s of[-1,1])for(let o of[-1,1])t.box(ye,.06,.9,.06,s*2.7,22.34+.57,o*2.9);t.box(ye,5.46,.05,.05,0,22.34+1,2.9),t.box(ye,5.46,.05,.05,0,22.34+1,-2.9),t.box(ye,.05,.05,5.86,2.7,22.34+1,0),t.box(ye,.05,.05,5.86,-2.7,22.34+1,0);let n=dn(le.amber,2);for(let s of[-1,1]){let o=s*3.6,r=s*4.6;t.box(ye,.075,3,.075,o,22.34+1.5,r),t.box(ye,.75,.045,.045,o,22.34+2.5,r),t.box(ye,.045,.045,.55,o,22.34+2.2,r),t.box(et,.16,.12,.16,o,22.34+.08,r);let a=s*5.5,c=-s*6;t.cylinder(ye,.05,.07,.7,6,a,22.34+.35,c),t.add(new lt(.13,8,8),al,a,22.34+.78,c)}t.box(n,4.6,.05,.06,0,22.34+.02,2.94),t.flush(i,"tower-crown")}function yx(i){let n=[{key:"base",x:18,z:-139,w:34,d:26,h:52,baseY:0,facade:5,neon:le.cyan,accent:le.pink,roof:"flat",seed:101,plinth:!0,trim:!1,towerTier:!0},{key:"mid",x:18,z:-140,w:24,d:20,h:34,baseY:52.34,facade:0,neon:le.cyan,accent:le.pink,roof:"flat",seed:102,plinth:!1,trim:!1,towerTier:!0},{key:"top",x:18,z:-141,w:13,d:14,h:22,baseY:86.68,facade:2,neon:le.cyan,accent:le.pink,roof:"antenna",seed:103,plinth:!1,trim:!1,mastHeight:13,roofNeon:!1,glowBeacon:!0,towerTier:!0}],s={};for(let u of n)s[u.key]=u0(i,u);let o=s.base,r=s.mid,a=s.top;qt(o,Le("diamond",301,13.2,-9.2,14.2,13.16,0,{frame:!0,frameColor:le.cyan})),qt(o,Le("glyphTile",302,8.5,-9,45.4,13.16,0)),qt(o,Le("vertical",303,17.5,-8.9,30.5,13.2,0)),qt(o,Le("target",304,15.2,8.9,40.8,13.16,0,{frame:!0,frameColor:le.pink})),qt(o,Le("data",305,11.4,8.9,25.8,13.16,0)),qt(o,Le("wide",306,5.6,8.8,14.2,13.22,0)),qt(o,Le("verticalNeon",311,22,-17.14,35,-1.5,Math.PI/2,{additive:!0,intensity:2.2})),qt(o,Le("target",312,12,-17.14,14.5,5.4,Math.PI/2,{frame:!0})),qt(o,Le("glyphTile",314,7,-17.14,17.8,-7.6,Math.PI/2)),qt(o,Le("wide",313,4.6,-17.14,49,-5.2,Math.PI/2)),qt(r,Le("vertical",321,19,-5.4,19,10.26,0,{frame:!0,frameColor:le.cyan})),qt(r,Le("target",322,10,6.6,25.5,10.22,0)),qt(r,Le("data",323,8.5,6.6,12.6,10.22,0)),qt(r,Le("glyphVertical",324,17,-12.14,18,1.6,Math.PI/2,{additive:!0,intensity:2.1})),qt(r,Le("verticalNeon",325,17,12.14,18.5,1.6,-Math.PI/2,{additive:!0})),qt(a,Le("verticalNeon",331,15.5,0,12,7.25,0,{additive:!0,intensity:2.3})),qt(a,Le("glyphVertical",332,14.5,-6.64,11.8,0,Math.PI/2,{additive:!0,intensity:2.05})),qt(a,Le("vertical",333,15,6.64,12,0,-Math.PI/2));let c=dn(le.cyan,2.5),l=dn(le.pink,2.2),h=dn(le.violet,2);for(let[u,p]of[[-16.85,13.12],[16.85,13.12],[-17.14,11.4],[-17.14,-11.4]])o.add(ct(.26,46,.2,c,u,28,p));o.add(ct(32,.22,.18,c,0,50.8,13.14)),o.add(ct(.18,46,.24,c,-17.12,28,0)),o.add(ct(.16,24,.22,l,16.95,32,12.5)),o.add(ct(.14,36,.2,l,.1,28,13.15));for(let[u,p]of[[-11.85,10.28],[11.85,10.28],[-12.14,8.2],[-12.14,-8.2]])r.add(ct(.22,31,.18,c,u,18,p));r.add(ct(22.5,.2,.16,l,0,32.6,10.28)),r.add(ct(.16,30,.2,h,-12.12,18,0));for(let[u,p]of[[-6.25,7.28],[6.25,7.28],[-6.64,5.8],[-6.64,-5.8]])a.add(ct(.18,21,.16,c,u,12,p));a.add(ct(11.8,.18,.15,l,0,21.2,7.28)),gx(o),vx(a);let f=$t(2872575,52,.08);f.position.set(18,102,-141),i.add(f);let d=$t(16728008,42,.065);return d.position.set(32,32,-126),i.add(d),{groups:s,x:18,z:-139}}function xx(i,e,t,n,s="back"){let{w:o,d:r,h:a}=e,c=["target","diamond","vertical","wide","stripes","data","glyphTile","glyph"],l=ll(e),h=s==="far"?t.chance(.45)?1:0:t.chance(.65)?2:t.chance(.5)?1:0,f=(d,u)=>{let p=t.pick(c),g=d0(p,n+900),m=g.additive,v,M,y,b,P,S;if(d==="front"){let R=o*.58;if(v=Math.min(a*.26,R/g.aspect,14),v<4.5)return;M=t.range(4.5,Math.max(4.6,v)),y=t.range(-o*.25,o*.25),b=t.range(Math.max(M/2+8,a*.52),Math.max(M/2+9,a-M/2-3.5)),P=r/2+.16,S=0}else{let R=r*.58;if(v=Math.min(a*.27,R/g.aspect,15),v<4.5)return;M=t.range(4.5,Math.max(4.6,v)),y=l*(o/2+.16),b=t.range(Math.max(M/2+8,a*.5),Math.max(M/2+9,a-M/2-3.5)),P=t.range(-r*.22,r*.22),S=l*Math.PI/2}qt(i,{kind:p==="glyph"&&!g.additive?"diamond":p,seed:n+900+u*17,height:M,x:y,y:b,z:P,rotY:S,additive:m,intensity:s==="far"?1.8:1.7,frame:s!=="far"&&u===0&&t.chance(.35),backing:s!=="far",flicker:.15})};h>=1&&f("front",0),h>=2&&f("side",1)}function Mx(i){let e=Yt(20881223),t=[],n=[[-83,-18,34,28,96],[-104,-10,28,28,128],[-81,-54,32,28,84],[-107,-48,30,28,112],[-83,-91,34,30,102],[-103,-128,30,28,122],[-79,-137,30,26,86],[-92,-170,36,30,118],[-103,-210,34,30,132],[-70,-228,30,28,94],[-128,-84,32,30,140]],s=[[86,-18,34,30,102],[106,-38,32,28,122],[85,-56,32,28,90],[110,-88,32,30,132],[84,-106,32,28,104],[111,-140,34,30,126],[84,-155,34,30,112],[86,-196,32,28,124],[112,-214,38,32,140],[66,-226,30,28,90],[129,-24,30,28,136]],o=400;for(let[c,l,h,f,d]of[...n,...s])t.push({x:c,z:l,w:h,d:f,h:d,seed:o++,facade:e.int(0,7),roof:e.pick(["antenna","spire","block","block"]),neon:e.pick([le.cyan,le.pink,le.violet,le.blue]),accent:e.pick([le.pink,le.cyan,le.amber]),trim:e.chance(.72),style:"back"});let r=[{z:-238,count:15,x0:-152,x1:152,hMin:46,hMax:112,style:"far"},{z:-274,count:15,x0:-170,x1:170,hMin:52,hMax:118,style:"far"},{z:-314,count:13,x0:-185,x1:185,hMin:58,hMax:132,style:"far"},{z:-358,count:11,x0:-200,x1:200,hMin:60,hMax:140,style:"far"}];for(let c of r)for(let l=0;l<c.count;l++){let h=c.count===1?.5:l/(c.count-1),f=c.x0+(c.x1-c.x0)*h+e.range(-8,8),d=e.range(20,34),u=e.range(20,30),p=1-.4*Math.exp(-Math.pow(f/88,2)),g=e.range(c.hMin,c.hMax)*p*(.94+.16*Math.cos(f*.02));t.push({x:f,z:c.z+e.range(-16,16),w:d,d:u,h:g,seed:o++,facade:e.int(0,7),roof:e.chance(.62)?e.pick(["antenna","spire"]):"block",neon:e.pick([le.cyan,le.pink,le.violet,le.amber,le.blue]),accent:e.pick([le.pink,le.cyan,le.amber]),trim:e.chance(.3),style:"far",mastHeight:e.range(8,18)})}let a=[];for(let c of t){let l=u0(i,{...c,baseY:0,plinth:c.style!=="far",trim:c.trim&&c.style!=="far",cap:!0}),h=c.seed*13+5;if(c.style==="far"){if(e.chance(.35)){let f=["target","diamond","vertical","wide","glyphTile","glyphVertical"],d=e.pick(f),u=d0(d,h),p=Math.min(c.h*.24,c.w*.55/u.aspect,15);if(p>5){let g=d==="vertical"||d==="glyphVertical"?1.1:1,m=e.range(Math.max(p/2+12,c.h*.6),Math.max(p/2+13,c.h-p/2-3));qt(l,{kind:d,seed:h,height:p*g,x:e.range(-c.w*.2,c.w*.2),y:m,z:c.d/2+.18,rotY:0,backing:!1,additive:u.additive,intensity:1.9,frame:!1})}}}else xx(l,c,e,h,"back");a.push(l)}return a}function Ex(i,e){let t={name:"WetRoadShader",uniforms:{color:{value:new Pe(396056)},tDiffuse:{value:null},textureMatrix:{value:new Je},uTime:{value:0},uFogColor:{value:e.color.clone()},uFogDensity:{value:e.density},uAsphalt:{value:new Pe(330260)},uReflectivity:{value:1.02}},vertexShader:bx,fragmentShader:_x},n=new ut(300,560),s=new ro(n,{clipBias:.0028,textureWidth:768,textureHeight:384,color:527640,shader:t,multisample:0});s.rotation.x=-Math.PI/2,s.position.set(0,0,-110),s.name="WetRoad",s.renderOrder=1,s.camera.layers.set(0),i.add(s);let o=s.onBeforeRender,r=0;return s.onBeforeRender=function(a,c,l){(r++&1)!==1&&o.call(this,a,c,l)},wn((a,c)=>{s.material.uniforms.uTime.value=c}),s}function Sx(i){let e=[],t=[],n=(a,c,l,h,f=e)=>{let d=new ut(a,c);d.rotateX(-Math.PI/2),d.translate(l,.014,h),f.push(d)};for(let a of[-8.75,8.75,0])for(let c=31;c>-145;c-=12)n(a===0?.14:.13,a===0?4.6:3.2,a,c);for(let a of[-16.9,16.9])n(.14,190,a,-52);for(let a=-15;a<=15;a+=2.1)n(1.05,5.4,a,6.15);for(let a=-15;a<=15;a+=2.1)n(1.05,4.8,a,22,t);n(16.3,.32,-8.45,9.35),n(16.3,.32,8.45,2.95),n(16.3,.32,-8.45,25,t),n(16.3,.32,8.45,19,t);let s=(a,c,l)=>{let h=yn(a,!1),f=new Ot({color:new Pe(...l),transparent:!0,opacity:c,depthWrite:!1,toneMapped:!1,fog:!0}),d=new V(h,f);d.renderOrder=2,i.add(d)};s(e,.16,[.44,.54,.7]),s(t,.085,[.36,.44,.58]);let o=ht(1120808,{roughness:.3,metalness:.8}),r=ui();for(let[a,c,l]of[[6.2,14.6,.48],[-4.2,-22,.52],[10.8,-48,.5],[-9.4,-78,.5]]){let h=At(new ke(l,l,.025,24),o,a,.016,c);h.rotation.y=0,i.add(h),r.add(new pt(l+.055,.028,6,24),ye,a,.03,c,Math.PI/2,0,0);for(let[f,d]of[[-1,-1],[1,-1],[-1,1],[1,1]])r.cylinder(ye,.022,.022,.03,6,a+f*(l+.12),.031,c+d*(l+.12))}r.flush(i,"manhole-detail")}function Tx(i){let t=new ut(17.7,242);nu(t,17.7/4.2,242/4.2);let n=At(t,co,-26.45,.16,-82);n.rotation.x=-Math.PI/2,n.name="pavement-left",i.add(n);let s=new ut(17.7,242);nu(s,17.7/4.2,242/4.2);let o=At(s,co,26.45,.16,-82);o.rotation.x=-Math.PI/2,o.name="pavement-right",i.add(o);let r=new Ce(.34,.27,242,1,.035),a=At(r,c0,-17.62,.12,-82);a.name="kerb-left",i.add(a);let c=At(r,c0,17.62,.12,-82);c.name="kerb-right",i.add(c);let l=ui();for(let f of[-17.62,17.62])for(let d=30;d>-200;d-=3.2)l.box(Ft,.36,.012,.05,f,.259,d);for(let f of[-1,1]){let d=f*18;for(let u=28;u>-160;u-=18){l.box(et,.32,.03,.78,d,.175,u);for(let p=0;p<5;p++)l.box(Ft,.26,.012,.065,d,.194,u-.28+p*.14)}}for(let f of[-1,1]){let d=f*18.55;for(let[u,p]of[[6.15,5.4],[22,4.8]]){l.box(ns,.72,.012,p,d,.166,u);let g=Math.floor(p/.55);for(let m=0;m<g;m++){let v=u-p/2+p/(g+1)*(m+1);l.box(hu,.5,.022,.09,d,.18,v)}}}let h=ht(132363,{roughness:.9});for(let[f,d]of[[20.8,-7.6],[9.6,-19.5],[18.5,-44]]){i.add(ct(1.5,.05,1.1,et,f,.19,d));for(let u=0;u<4;u++)i.add(ct(1.2,.012,.09,h,f,.218,d-.35+u*.23));l.rounded(ye,1.64,.06,1.24,.04,f,.18,d);for(let[u,p]of[[-1,-1],[1,-1],[-1,1],[1,1]])l.cylinder(ye,.04,.04,.035,6,f+u*.68,.222,d+p*.5)}l.flush(i,"pavement-detail")}function wx(i){let e=[],s=(c,l,h,f,d,u)=>{let p=new De(c,l,h);p.translate(f,d,u),e.push(p)},o=[{x:-17.82,a:29,b:24.4},{x:-17.82,a:19.6,b:8.9},{x:-17.82,a:3.4,b:-35},{x:-17.82,a:-42,b:-112},{x:17.82,a:29,b:24.4},{x:17.82,a:19.6,b:8.9},{x:17.82,a:3.4,b:-36},{x:17.82,a:-43,b:-116}];for(let c of o){let l=Math.max(c.a,c.b),h=Math.min(c.a,c.b),f=Math.abs(l-h),d=(l+h)/2;s(.065,.085,f,c.x,.18+1.02,d),s(.045,.055,f,c.x,.18+1.02*.56,d);let u=Math.max(1,Math.round(f/2.65));for(let p=0;p<=u;p++){let g=l-f*p/u;s(.09,1.02+.1,.09,c.x,.18+(1.02+.1)/2,g),s(.14,.07,.14,c.x,.18+1.02+.07,g),s(.18,.05,.18,c.x,.18+.025,g)}}let r=yn(e,!1),a=new V(r,lu);i.add(a)}function Rx(i,e,t,n,s=14282239,o=!0){let r=new nt;r.position.set(e,.16,t);let a=8.2,c=At(new ke(.1,.15,a,8),et,0,a/2,0);r.add(c);let l=At(new ke(.24,.34,.5,8),et,0,.25,0);r.add(l);let h=2.8,f=ct(h,.12,.16,et,n*h*.48,a-.22,0);f.rotation.z=n*-.12,r.add(f);let d=n*h*.98,u=ct(1.6,.12,.42,et,d,a-.52,0);r.add(u);let p=dn(s,4);r.add(ct(1.35,.05,.3,p,d,a-.6,0));let g=ct(.22,.08,.22,dn(le.cyan,2.2),0,a+.02,0);r.add(g);let m=ui();m.rounded(ye,.78,.08,.78,.04,0,.04,0),m.cylinder(ye,.39,.39,.07,12,0,.085,0),m.cylinder(ye,.27,.27,.08,10,0,.53,0);for(let[M,y]of[[-1,-1],[1,-1],[-1,1],[1,1]])m.cylinder(ye,.045,.045,.07,6,M*.28,.105,y*.28);for(let[M,y]of[[1.35,.19],[3.15,.175],[5,.16],[6.85,.145]])m.cylinder(ye,y,y+.012,.14,10,0,M,0),m.cylinder(Dt,y-.035,y-.035,.03,10,0,M+.09,0);m.cylinder(ye,.17,.17,.18,10,0,a-.36,0),m.rounded(ye,.26,.42,.2,.03,0,1.25,.2),m.box(Ft,.17,.035,.02,0,1.38,.3),m.box(Ft,.17,.035,.02,0,1.28,.3),m.box(Ft,.17,.035,.02,0,1.18,.3),m.box(Ft,.045,.78,.045,0,.72,.18),m.beam(ye,[0,6.95,0],[n*1.55,7.86,0],.07,.07),m.beam(ye,[n*.15,7.72,0],[n*.75,7.9,0],.05,.05),m.box(ye,.08,.18,.48,d-n*.8,a-.52,0),m.box(ye,.08,.18,.48,d+n*.8,a-.52,0);for(let M=0;M<6;M++)m.box(Ft,1.42,.07,.028,d,a-.455,-.15+M*.06);m.rounded(cu,1.5,.1,.38,.035,d,a-.6,0),m.flush(r,"lamp-details");let v=$t(s,7.5,.55);if(v.position.set(d,a-.55,0),r.add(v),o){let M=At(new ut(10,10),new Ot({map:Qi(),color:new Pe(s),transparent:!0,opacity:.16,blending:cn,depthWrite:!1,toneMapped:!1}),d,.02,0);M.rotation.x=-Math.PI/2,M.name="lamp-light-pool",M.layers.set(1),M.userData.noBounds=!0,r.add(M)}return i.add(r),r}function rl(i,e,t,n,s,o){let r=new nt;r.position.set(e,.16,t),r.rotation.y=n;let a=At(new Ce(1.22,2.12,.86,1,.07),fu,0,1.06,0);a.name="vending-body",r.add(a),r.add(At(new Ce(1.3,.1,.94,1,.035),et,0,2.14,0));let c=eu(s),l=new Ot({map:c,color:new Pe(.92,.92,.92),toneMapped:!1});r.add(At(new ut(1.08,1.92),l,0,1.06,.435)),r.add(ct(1.12,.055,.05,dn(o,3),0,2.12,.46)),r.add(ct(.05,1.8,.05,dn(o,2.2),-.58,1.06,.44));let h=ui();h.rounded(et,1.3,.16,.94,.035,0,.08,0),h.rounded(di,1.24,.06,.88,.02,0,.02,0);for(let u of[-1,1])for(let p of[-1,1])h.box(ye,.07,2,.07,u*.6,1.1,p*.415),h.box(ye,.16,.07,.16,u*.55,2.08,p*.37);for(let u of[-1,1])h.box(rn,.06,1.94,.055,u*.56,1.06,.447);h.box(rn,1.16,.065,.06,0,2.05,.447),h.box(rn,1.16,.065,.06,0,.075,.447),h.rounded(et,1.2,.14,.1,.03,0,2.12,.42);for(let u of[-1,1]){h.box(rn,.035,.66,.4,u*.622,.86,-.1);for(let p=0;p<5;p++)h.box(Ft,.05,.065,.31,u*.645,.63+p*.115,-.1)}h.rounded(ye,.32,.19,.045,.02,-.26,.3,.47),h.box(Ft,.14,.028,.02,-.31,.34,.497),h.box(Ft,.06,.055,.02,-.17,.32,.497),h.box(dn(o,2.2),.035,.028,.02,-.1,.36,.497),h.rounded(ns,.58,.1,.17,.02,.18,.055,.48),h.box(ye,.62,.035,.055,.18,.115,.56),h.box(ye,.05,.1,.06,-.13,.07,.5),h.box(ye,.05,.1,.06,.49,.07,.5),h.rounded(ye,.34,.48,.16,.025,.32,1.5,-.45),h.box(Ft,.04,1.72,.04,.32,.78,-.44),h.box(Ft,.05,.08,.05,.32,.15,-.44),h.flush(r,"vending-details");let f=$t(o,3.6,.35);f.position.set(0,1.2,.7),r.add(f);let d=At(new ut(3.6,3),new Ot({map:Qi(),color:new Pe(o),transparent:!0,opacity:.2,blending:cn,depthWrite:!1,toneMapped:!1}),0,.03,1.6);return d.rotation.x=-Math.PI/2,d.name="vending-light-pool",d.layers.set(1),d.userData.noBounds=!0,r.add(d),i.add(r),r}function Ax(i){rl(i,-19.35,2.1,.04,3,le.cyan),rl(i,-20.85,2.25,.03,6,le.amber),rl(i,19.25,-5,-.02,2,le.cyan),rl(i,20.6,-5.12,.02,5,le.pink)}function Cx(i){let e=ht(461845,{roughness:.6,metalness:.35}),t=[[[-24,23,3],[-9,13.5,2],[6,14.8,1],[30,27,-2]],[[-33,18,-38],[-17,10.5,-39],[4,11.2,-40],[27,17,-42]],[[-33,23,-74],[-12,12,-72],[10,12.6,-70],[27,21,-68]],[[16,8.8,-52],[10,7,-45],[-8,8.2,-40],[-24,16,-48]]];for(let n of t){let s=new gn(n.map(r=>new w(...r))),o=new Nn(s,36,.045,5,!1);i.add(new V(o,e))}}function Px(i){let e=tu(),t=new Ot({map:e,toneMapped:!1,transparent:!0,side:_t,fog:!0,color:new Pe(.92,.92,.92)}),n=At(new ut(8.4,2.46),t,-12.8,8.2,-20.5);n.rotation.y=.04,n.name="street-sign-face",i.add(n);let s=-18.4,o=-20.65;i.add(At(new ke(.12,.16,9.56,8),et,s,4.94,o));let r=ui();r.rounded(di,.96,.16,.96,.045,s,.24,o),r.rounded(ye,.64,.1,.64,.03,s,.37,o),r.cylinder(ye,.19,.22,.15,10,s,.5,o);for(let[h,f]of[[-1,-1],[1,-1],[-1,1],[1,1]])r.cylinder(ye,.042,.042,.075,6,s+h*.24,.405,o+f*.24);for(let h of[2.2,4.4,6.6,8.7])r.cylinder(ye,.19,.2,.14,10,s,h,o);r.rounded(ye,.24,.36,.1,.02,s,1.32,o+.16),r.box(Ft,.14,.035,.02,s,1.42,o+.22),r.box(Ft,.14,.035,.02,s,1.3,o+.22);let a=-13.3,c=ct(10.5,.14,.2,et,a,9.62,o);i.add(c),r.box(ye,.16,.24,.3,a-5.25,9.62,o),r.box(ye,.16,.24,.3,a+5.25,9.62,o),r.beam(ye,[s,7.2,o],[-14.35,9.53,o],.11,.11),r.beam(ye,[s,8.75,o],[-16.35,9.55,o],.085,.085),r.box(et,8.55,.16,.14,-12.8,9.35,-20.76),r.box(et,8.55,.16,.14,-12.8,6.95,-20.76),r.box(et,1.7,.12,.14,-17.55,6.95,-20.76);for(let h of[-16.3,-12.8,-9.3])r.box(ye,.08,.3,.08,h,9.5,-20.7),r.box(ye,.44,.22,.28,h,9.62,o);r.box(ye,.08,2.2,.08,-17.05,7.85,-20.7);let l=dn(14677759,2.2);for(let h of[-16.3,-12.8,-9.3])r.box(ye,.08,.12,.1,h,9.56,-20.5),r.rounded(et,.3,.1,.22,.03,h,9.52,-20.42),r.box(l,.22,.028,.14,h,9.465,-20.42);r.flush(i,"street-sign-gantry"),i.add(ct(8.45,.08,.1,dn(le.cyan,2),-12.8,6.93,-20.42))}function du(i,e){sx(),f0.length=0;let t=new nt;t.name="city",i.add(t);let n=new Ua(3233448,263694,1.15);n.name="city-hemi",t.add(n);let s=new jr(5076223,1);s.name="city-key",s.position.set(-40,90,50),t.add(s);let o=new jr(16732078,.55);o.name="city-fill",o.position.set(60,40,-40),t.add(o);let r=[[3727359,260,46,-22,6.5,3],[16731851,230,42,26,7,-3],[3837439,320,62,0,9,-42],[9202943,420,95,8,20,-105],[3598335,380,85,20,40,-122]];for(let[u,p,g,m,v,M]of r){let y=new _s(u,p,g,2);y.position.set(m,v,M),t.add(y)}Ex(t,e),Tx(t),Sx(t),wx(t),Ax(t),Cx(t),Px(t);let a={};for(let u of ux)a[u.id]=mx(t,u);let c=yx(t);Mx(t);let l=[[-17.95,22,1,14545151,!0],[17.95,-1,-1,12577023,!0],[-17.95,-18,1,14873599,!1],[17.95,-32,-1,16767214,!1],[-17.95,-52,1,14086399,!1],[17.95,-72,-1,13101567,!1],[-17.95,-96,1,15005183,!1],[17.95,-118,-1,16767474,!1]];for(let[u,p,g,m,v]of l)Rx(t,u,p,g,m,v);let h=[[4249855,56,.05,2,52,-135],[16728008,44,.045,25,30,-128],[3235839,90,.04,-10,28,-165],[3530239,30,.05,2,32,-62],[16729803,28,.04,33,34,-36],[16735054,22,.03,-32,38,-2],[3374335,150,.065,-8,28,-238],[16731333,78,.04,42,24,-228]];for(let[u,p,g,m,v,M]of h){let y=$t(u,p,g,{renderOrder:-1});y.position.set(m,v,M),t.add(y)}let f=At(new ut(11,3.78),Ts(vr("NEO TOWER // 08","RAIN SIGNAL \xB7 STABLE"),{intensity:1.5,additive:!0,opacity:.9,flicker:.25,scan:.4,seed:41}),40,84,-128);f.rotation.y=-.2,t.add(f);let d=[[le.cyan,-24,7.2,11,20,.16],[le.pink,22,0,9,16,.14],[le.cyan,-27,-18,12,22,.13],[le.violet,22,-27,8,18,.12],[le.cyan,-24,-52,12,24,.13],[le.pink,22,-58,9,20,.12]];for(let[u,p,g,m,v,M]of d){let y=At(new ut(m,v),new Ot({map:Qi(),color:new Pe(u),transparent:!0,opacity:M,blending:cn,depthWrite:!1,toneMapped:!1}),p,.187,g);y.rotation.x=-Math.PI/2,y.layers.set(1),t.add(y)}return{group:t,primaryById:a,tower:c,collisionBoxes:f0,streetLights:r,lights:{hemi:n,key:s,fill:o},materials:{pavementMat:co,darkMetal:et,facadeMats:ol}}}var ou,ol,au,di,c0,et,ye,ns,al,lu,co,Dt,rn,Ft,cu,h0,hu,fu,o0,f0,a0,Db,Lb,Nb,ux,bx,_x,uu=dt(()=>{wt();Od();nl();il();$i();lo();ou=8,ol=[],o0=new Map,f0=[];a0=new Map;Db=new w,Lb=new w,Nb=new w;ux=[{id:"L0",x:-41.5,z:-4,w:29,d:20,h:38,facade:4,neon:le.cyan,accent:le.pink,roof:"spire",seed:3,mastHeight:9},{id:"L1",x:-51,z:-20,w:32,d:22,h:42,facade:6,neon:le.pink,accent:le.cyan,roof:"block",seed:5},{id:"L2",x:-50,z:-53,w:30,d:26,h:66,facade:2,neon:le.cyan,accent:le.violet,roof:"antenna",seed:7,mastHeight:16},{id:"L3",x:-48,z:-91,w:30,d:28,h:48,facade:3,neon:le.cyan,accent:le.pink,roof:"block",seed:9},{id:"L4",x:-41,z:-128,w:30,d:26,h:80,facade:1,neon:le.violet,accent:le.cyan,roof:"spire",seed:11,mastHeight:18},{id:"L5",x:-38,z:-166,w:28,d:28,h:58,facade:5,neon:le.pink,accent:le.cyan,roof:"antenna",seed:13,mastHeight:14},{id:"L6",x:-36,z:-202,w:26,d:30,h:72,facade:0,neon:le.cyan,accent:le.pink,roof:"block",seed:15},{id:"R0",x:47,z:-2,w:30,d:20,h:42,facade:2,neon:le.pink,accent:le.cyan,roof:"spire",seed:4,mastHeight:11},{id:"R1",x:40,z:-25,w:28,d:24,h:50,facade:0,neon:le.cyan,accent:le.pink,roof:"block",seed:6},{id:"R2",x:42,z:-57,w:30,d:26,h:74,facade:6,neon:le.cyan,accent:le.pink,roof:"antenna",seed:8,mastHeight:17},{id:"R3",x:42,z:-89,w:30,d:26,h:58,facade:3,neon:le.pink,accent:le.cyan,roof:"block",seed:10},{id:"R4",x:50,z:-120,w:30,d:30,h:86,facade:1,neon:le.violet,accent:le.cyan,roof:"spire",seed:12,mastHeight:20},{id:"R5",x:41,z:-156,w:28,d:28,h:66,facade:4,neon:le.pink,accent:le.cyan,roof:"antenna",seed:14,mastHeight:15},{id:"R6",x:36,z:-192,w:28,d:30,h:76,facade:2,neon:le.cyan,accent:le.pink,roof:"spire",seed:16,mastHeight:18}];bx=`
  uniform mat4 textureMatrix;
  varying vec4 vUv;
  varying vec3 vWorldPos;

  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorldPos = world.xyz;
    vUv = textureMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,_x=`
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
`});function Hn(i,e={}){let{exclude:t=null,minCount:n=2,name:s="static-merged"}=e;i.updateWorldMatrix(!0,!0);let o=new Je().copy(i.matrixWorld).invert(),r=new Map;i.traverse(l=>{if(!l.isMesh||l.isInstancedMesh||l.children.length>0||l.userData.noMerge||t&&t(l))return;let h=l.material;if(!h||Array.isArray(h)||h.transparent||h.isShaderMaterial)return;let f=l.geometry;if(!f||!f.attributes.position||!f.attributes.normal||!f.attributes.uv||Object.keys(f.attributes).sort().length!==3||f.morphAttributes&&Object.keys(f.morphAttributes).length>0)return;let u=[h.uuid,l.layers.mask,l.renderOrder,f.index?"indexed":"plain"].join("|"),p=r.get(u);p||(p={material:h,layerMask:l.layers.mask,renderOrder:l.renderOrder,meshes:[]},r.set(u,p)),p.meshes.push(l)});let a=0,c=0;for(let l of r.values()){if(l.meshes.length<n)continue;let h=[],f=!1;for(let p of l.meshes){p.updateWorldMatrix(!0,!1);let g=new Je().multiplyMatrices(o,p.matrixWorld),m=p.geometry.clone();if(m.applyMatrix4(g),h.push(m),m.attributes.position.count>2e5){f=!0;break}}if(f)continue;let d=null;try{d=yn(h,!1)}catch(p){console.warn("[neon-rain] merge skipped:",p),d=null}if(!d){for(let p of h)p.dispose();continue}let u=new V(d,l.material);u.layers.mask=l.layerMask,u.renderOrder=l.renderOrder,u.name=s;for(let p of l.meshes)p.parent&&p.parent.remove(p),c++;i.add(u),a++}return{mergedGroups:a,removedMeshes:c}}function is(i){return i.traverse(e=>{e.userData.noMerge=!0}),i}var cl=dt(()=>{wt();il()});function Dx(i,e){return new Je().compose(i,e,new w(1,1,1))}function x0(i,e,t){let n=(e+t)*.5,s=i.getPointAt(n),o=i.getTangentAt(n).normalize(),r=new hn().setFromUnitVectors(Ix,o),a=i.getPointAt(t).distanceTo(i.getPointAt(e));return{p:s,q:r,len:a,tangent:o,matrix:Dx(s,r)}}function Ve(i,e,t,n,s,o,r=.07){let a=new De(s,o,e.len+r);a.translate(t,n,0),a.applyMatrix4(e.matrix),i.push(a)}function vu(i,e,t,n,s,o=0,r=0,a=0){return(o||r||a)&&i.applyMatrix4(new Je().makeRotationFromEuler(new Ln(o,r,a))),i.translate(t,n,s),i.applyMatrix4(e.matrix),i}function Ge(i,e,t,n,s,o,r,a,c=0,l=0,h=0){i.push(vu(new De(o,r,a),e,t,n,s,c,l,h))}function M0(i,e,t,n,s,o,r,a,c,l=1,h=0,f=0,d=0){i.push(vu(new Ce(o,r,a,l,c),e,t,n,s,h,f,d))}function ul(i,e,t,n,s,o,r,a=0){let c=new De(s,o,r);a&&c.rotateY(a),c.translate(e,t,n),i.push(c)}function yi(i,e,t,n){if(!e.length)return null;let s=new V(yn(e,!1),t);return n&&(s.name=n),i.add(s),s}function Re(i,e,t,n,s,o=0,r=0,a=0,c=0,l=0,h=0){let f=new V(new De(t,n,s),e);return f.position.set(o,r,a),f.rotation.set(c,l,h),i.add(f),f}function Mn(i,e,t,n,s,o,r=1,a=0,c=0,l=0,h=0,f=0,d=0){let u=new V(new Ce(t,n,s,r,o),e);return u.position.set(a,c,l),u.rotation.set(h,f,d),i.add(u),u}function mu(i,e,t,n,s=4,o=32,r=!1){let a=new gn(t,r,"catmullrom",.25),c=new V(new Nn(a,o,n,s,r),e);return i.add(c),c}function Lx(i,e,t,n,s,o=4,r=3){let a=Math.min(t,i,e),c=[],l=[{cx:i-a,cy:n+e-a,a0:0,a1:Math.PI/2},{cx:-i+a,cy:n+e-a,a0:Math.PI/2,a1:Math.PI},{cx:-i+a,cy:n-e+a,a0:Math.PI,a1:Math.PI*1.5},{cx:i-a,cy:n-e+a,a0:Math.PI*1.5,a1:Math.PI*2}];for(let h=0;h<4;h++){let f=l[h];for(let m=0;m<=o;m++){let v=f.a0+(f.a1-f.a0)*m/o;c.push(new w(f.cx+Math.cos(v)*a,f.cy+Math.sin(v)*a,s))}let d=l[(h+1)%4],u=c[c.length-1],p=d.cx+Math.cos(d.a0)*a,g=d.cy+Math.sin(d.a0)*a;for(let m=1;m<r;m++){let v=m/r;c.push(new w(u.x+(p-u.x)*v,u.y+(g-u.y)*v,s))}}return c}function fl(i,e,t,n,s,o,r,a,c=64){let l=Lx(t,n,s,o,r,4,3),h=new gn(l,!0,"catmullrom",.1),f=new V(new Nn(h,c,a,4,!0),e);return i.add(f),f}function Nx(i,e,t,n=80){let s=[];for(let o=0;o<=n;o++){let r=o/n;i.getPointAt(r,hl),i.getTangentAt(r,pu).normalize(),p0.crossVectors(gu,pu).normalize(),s.push(new w(hl.x+p0.x*e,hl.y+t,hl.z+p0.z*e))}return new gn(s,!1,"catmullrom",.2)}function Di(i,e,t,n,s,o,r=100){let a=Nx(e,t,n,r),c=new Nn(a,r,s,5,!1),l=new V(c,o);return i.add(l),l}function yr(i,e){let t=i.getPointAt(e),n=i.getTangentAt(e).normalize(),s=new w().crossVectors(gu,n).normalize(),o=new w().crossVectors(n,s).normalize(),r=new Je().makeBasis(s,o,n);return{p:t,side:s,up:o,tangent:n,quaternion:new hn().setFromRotationMatrix(r),matrix:new Je().makeTranslation(t.x,t.y,t.z).multiply(r)}}function Ux(){let t=On(1024,160),n=t.getContext("2d"),s=n.createLinearGradient(0,0,0,160);s.addColorStop(0,"#081524"),s.addColorStop(.5,"#050d19"),s.addColorStop(1,"#03070f"),n.fillStyle=s,n.fillRect(0,0,1024,160),n.fillStyle="#0a1322",n.fillRect(0,0,1024,14),n.fillRect(0,144,1024,16),n.fillStyle="rgba(255,255,255,0.14)",n.fillRect(0,14,1024,2),n.fillStyle="rgba(120,180,230,0.22)",n.fillRect(0,17,1024,1),n.fillStyle="rgba(150,215,255,0.16)",n.fillRect(18,20,988,2),n.fillStyle="rgba(2,8,16,0.85)";for(let c=0;c<=9;c++){let l=24+c*108.44444444444444;n.fillRect(l-2,18,4,122)}let o=9,r=24,a=(1024-r*2)/o;for(let c=0;c<o;c++){let l=r+c*a+7,h=24,f=a-14,d=110,u=c%3!==1;if(n.save(),at(n,l-2,h-2,f+4,d+4,13),n.fillStyle="rgba(2,7,14,0.9)",n.fill(),n.restore(),at(n,l,h,f,d,11),u){let g=n.createLinearGradient(0,h,0,h+d);g.addColorStop(0,"#f6ead6"),g.addColorStop(.38,"#d9efff"),g.addColorStop(.72,"#7fbbe6"),g.addColorStop(1,"#27527f"),n.fillStyle=g,n.fill()}else{let g=n.createLinearGradient(0,h,0,h+d);g.addColorStop(0,"#0c1c30"),g.addColorStop(.55,"#0a1729"),g.addColorStop(1,"#050c17"),n.fillStyle=g,n.fill()}n.save(),at(n,l+2,h+2,f-4,d-4,9),n.clip();let p=n.createLinearGradient(0,h,0,h+18);p.addColorStop(0,u?"rgba(255,255,255,0.55)":"rgba(100,150,200,0.1)"),p.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=p,n.fillRect(l+4,h+2,f-8,18),n.strokeStyle=u?"rgba(9,22,38,0.55)":"rgba(80,130,180,0.22)",n.lineWidth=2,n.beginPath(),n.moveTo(l+6,h+20),n.lineTo(l+f-6,h+20),n.stroke();for(let g=0;g<4;g++){let m=l+f*(.16+g*.23);n.beginPath(),n.arc(m,h+26,4,0,Math.PI*2),n.stroke()}n.save(),n.globalAlpha=u?.1:.05,n.fillStyle="#ffffff",n.beginPath(),n.moveTo(l+f*.1,h),n.lineTo(l+f*.38,h),n.lineTo(l+f*.08,h+d),n.lineTo(l-f*.2,h+d),n.closePath(),n.fill(),n.beginPath(),n.moveTo(l+f*.55,h),n.lineTo(l+f*.66,h),n.lineTo(l+f*.34,h+d),n.lineTo(l+f*.23,h+d),n.closePath(),n.fill(),n.restore(),n.fillStyle=u?"rgba(18,42,68,0.42)":"rgba(3,9,17,0.75)";for(let g=0;g<3;g++){let m=l+f*(.22+g*.28);at(n,m-17,h+d*.62,34,d*.42,9),n.fill()}if(u){n.fillStyle="rgba(6,14,26,0.72)";let g=l+f*(.25+c%4*.14);n.beginPath(),n.arc(g,h+d*.52,10,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(g-15,h+d*.62),n.quadraticCurveTo(g-12,h+d*.57,g-7,h+d*.6),n.lineTo(g+7,h+d*.6),n.quadraticCurveTo(g+12,h+d*.57,g+15,h+d*.62),n.lineTo(g+17,h+d*1.02),n.lineTo(g-17,h+d*1.02),n.closePath(),n.fill(),n.fillStyle="rgba(8,18,32,0.35)",n.beginPath(),n.arc(g+f*.3,h+d*.58,7,0,Math.PI*2),n.fill(),n.fillRect(g+f*.3-9,h+d*.64,18,d*.36)}c%4===2&&(n.fillStyle="rgba(90,220,255,0.25)",n.fillRect(l+f*.62,h+d*.34,f*.16,3)),n.restore(),n.strokeStyle="rgba(5,12,22,0.92)",n.lineWidth=4,at(n,l,h,f,d,11),n.stroke(),n.fillStyle="rgba(6,14,24,0.65)",n.fillRect(l+f*.5-1.5,h+3,3,d-6),n.strokeStyle="rgba(125,188,233,0.35)",n.lineWidth=2,at(n,l,h,f,d,11),n.stroke(),n.fillStyle="rgba(255,255,255,0.45)",n.fillRect(l+6,h+6,f*.28,3),n.fillStyle="rgba(160,230,255,0.4)",n.fillRect(l+4,h+d-5,f-8,2),u&&(n.fillStyle=c%2?"rgba(255,190,90,0.8)":"rgba(130,240,255,0.8)",n.fillRect(l+f-10,h+d-11,4,3))}return zn(t)}function Ox(i,e={}){let{track:t=!0,train:n=!0}=e,s=new gn([new w(-58,17.6,4),new w(-44,16,-14),new w(-33,14.6,-34),new w(-24,13.6,-53),new w(-17,12.7,-72),new w(-11,11.9,-94),new w(-6,11.3,-118),new w(-2.5,10.9,-136)],!1,"catmullrom",.35);s.arcLengthDivisions=360;let o=s.getLength(),r={deck:ht(1581619,{roughness:.42,metalness:.62}),rail:ht(2569289,{roughness:.3,metalness:.86}),support:ht(1120811,{roughness:.55,metalness:.45}),edge:ht(2767445,{roughness:.34,metalness:.8}),conduit:ht(726050,{roughness:.65,metalness:.35}),warning:ht(13211710,{roughness:.55,metalness:.2,emissive:4860928,emissiveIntensity:.35}),sensor:xt(9433855,1.7)},a=null,c=null;if(t){let l=[],h=[],f=[],d=[],u=[],p=[],g=[],m=[],M=[-1.25,0,1.25];for(let R=0;R<64;R++){let T=x0(s,R/64,(R+1)/64),O=T.len/2;Ve(l,T,0,-.27,4.2,.54,.1),Ve(l,T,0,-.92,1.55,.9,.08),Ve(l,T,-2.06,.12,.17,.58,.04),Ve(l,T,2.06,.12,.17,.58,.04),Ve(l,T,0,-1.3,2.04,.09,.06),Ve(l,T,-.8,-.96,.06,.58,.05),Ve(l,T,.8,-.96,.06,.58,.05),Ve(l,T,-.69,-.48,.25,.16,.06),Ve(l,T,.69,-.48,.25,.16,.06),Ve(f,T,-2.13,-.58,.16,.13,.05),Ve(f,T,2.13,-.58,.16,.13,.05),Ve(f,T,-2.06,.48,.25,.1,.06),Ve(f,T,2.06,.48,.25,.1,.06),Ve(l,T,-1.95,-.43,.26,.12,.05),Ve(l,T,1.95,-.43,.26,.12,.05),Ve(f,T,-2.06,.97,.055,.055,.05),Ve(f,T,2.06,.97,.055,.055,.05),Ve(f,T,-2.06,.74,.042,.042,.05),Ve(f,T,2.06,.74,.042,.042,.05);let x=(R%2===0?-1:1)*T.len*.25;for(let E of[-1,1])Ge(f,T,E*2.06,.73,x,.06,.54,.06);for(let E of M){let z=E===0?.14:.16;Ve(h,T,E,.018,.3,.04,.04),Ve(h,T,E,.035,z,.08,.06);for(let U of[-1,1]){let B=E+U*(E===0?.105:.115);Ge(f,T,B,.034,0,.075,.055,.14),Ge(f,T,B,.07,0,.035,.02,.035)}}Ve(d,T,-1.5,-.66,.76,.06,.05),Ve(d,T,-1.87,-.79,.05,.26,.05),Ve(d,T,-1.13,-.79,.05,.26,.05);for(let E of[-1.68,-1.48,-1.29])Ve(d,T,E,-.59,.1,.075,.05);if(Ve(d,T,1.55,-.63,.12,.12,.05),R%4===0&&(Ve(f,T,-1.5,-.73,.88,.05,.12),Ve(f,T,1.55,-.63,.19,.04,.14)),R%8===0&&(Ge(f,T,0,.012,-O,4.02,.035,.34),Ge(d,T,0,.02,-O,4.02,.012,.06),Ge(f,T,0,-.92,-O,1.66,.12,.14),Ge(d,T,-2.14,-.32,-O,.02,.5,.08),Ge(d,T,2.14,-.32,-O,.02,.5,.08)),R%16===7){let E=R%32===7?-1:1,z=E*2.5;Ge(g,T,E*2.33,-.04,0,.34,.72,1.34),Ge(f,T,z+E*.01,-.04,0,.025,.58,1.12),Ge(d,T,z+E*.025,.11,-.2,.012,.26,.52);for(let U=0;U<4;U++)Ge(f,T,z+E*.035,.02+U*.065,-.2,.014,.025,.46);Ge(d,T,z+E*.03,-.06,.28,.012,.44,.022),Ge(f,T,z+E*.035,-.08,.2,.015,.12,.035),Ge(u,T,z+E*.035,-.26,.28,.012,.13,.36),Ge(p,T,z+E*.035,.25,.44,.02,.06,.1),Ge(d,T,E*2.02,-.45,.5,.1,.28,.1),Ge(f,T,E*2.43,.35,0,.2,.05,1.4),Ge(f,T,E*2.43,-.4,0,.2,.05,1.4)}R%8===0&&Ge(p,T,-1.86,.08,O*.5,.16,.03,.28)}a=new V(yn(l,!1),r.deck),a.name="guideway-deck",i.add(a);let y=new V(yn(h,!1),r.rail);y.name="guideway-rails",i.add(y),yi(i,f,r.edge,"guideway-edge-beams"),yi(i,d,r.conduit,"guideway-conduits"),yi(i,u,r.warning,"guideway-warning-boxes"),yi(i,p,r.sensor,"guideway-marker-lights");let b=xt(le.cyan,2.7),P=xt(le.blue,2.4);Di(i,s,-2.1,-.38,.085,b,96),Di(i,s,2.1,-.38,.085,b,96),Di(i,s,0,-1.45,.11,P,80);for(let R of[.17,.32,.47,.61,.74,.86]){let T=yr(s,R),O=T.p.y-1.2,x=new De(1,O,1);x.translate(T.p.x,O/2,T.p.z),g.push(x);let E=new Ce(1.06,Math.max(1,O-.6),1.06,1,.12);E.translate(T.p.x,O/2,T.p.z),m.push(E);let z=new Ce(1.36,.6,1.36,1,.1);z.translate(T.p.x,O-.3,T.p.z),m.push(z);let U=new Ce(1.5,.42,1.5,1,.1);U.translate(T.p.x,.66,T.p.z),m.push(U),ul(f,T.p.x,.9,T.p.z,1.74,.06,1.74);for(let H of[-1,1])for(let Y of[-1,1])ul(f,T.p.x+H*.68,.955,T.p.z+Y*.68,.12,.1,.12);for(let H of[-1,1])Ge(f,T,H*.62,1.02,0,.12,.3,.42),Ge(f,T,0,1.02,H*.62,.42,.3,.12);let B=new De(5,.5,.95);B.applyQuaternion(T.quaternion),B.translate(T.p.x,O-.1,T.p.z),g.push(B);let C=new De(1.9,.45,1.9);C.translate(T.p.x,.22,T.p.z),g.push(C),M0(m,T,0,O+.12,0,5.28,.3,1.16,.09,1);for(let H of[-1,1])M0(m,T,H*1.45,O+.42,0,.5,.56,.86,.07,1);for(let H of[-2.3,0,2.3])Ge(g,T,H,O+.27,0,.12,.08,1.1);for(let H of[-1,1]){Ge(f,T,H*2.56,O-.12,0,.07,.42,.94);for(let Y of[-.32,.32])Ge(f,T,H*2.605,O-.12,Y,.02,.08,.08)}for(let H of[-1,1])Ge(f,T,H*.96,O-.68,0,1.3,.14,.22,0,0,H*.78);for(let H=3.2;H<O-1.6;H+=3.2){let Y=new Ce(1.16,.16,1.16,1,.05);Y.translate(T.p.x,H,T.p.z),m.push(Y)}let L=O-1.4,N=1.25;if(L>N+.6){for(let H of[-1,1])Ge(f,T,-.68,(N+L)/2,H*.22,.05,L-N,.05);for(let H=N+.25;H<L;H+=.5)Ge(f,T,-.68,H,0,.04,.045,.46);for(let H of[N+.1,(N+L)/2,L-.1])for(let Y of[-1,1])Ge(d,T,-.6,H,Y*.22,.18,.06,.06)}Ge(d,T,.57,2.1,0,.04,.66,.62),Ge(u,T,.64,2.1,0,.14,.46,.54);for(let H of[-.14,0,.14])Ge(d,T,.72,2.1+H,0,.012,.075,.54);Ge(p,T,.74,2.44,.18,.02,.07,.12),Ge(f,T,.735,1.94,-.2,.025,.18,.05)}let S=new V(yn(g,!1),r.support);S.name="guideway-supports",i.add(S),yi(i,m,r.support,"guideway-supports-chamfer")}if(n){c=new nt,c.name="maglev-train",i.add(c);let l=new It({color:15397887,roughness:.3,metalness:.25,emissive:9090286,emissiveIntensity:.82}),h=new It({color:12176358,roughness:.3,metalness:.3,emissive:5010360,emissiveIntensity:.58}),f=ht(1516085,{roughness:.35,metalness:.7}),d=new Ot({map:Ux(),color:new Pe(1.7,1.7,1.7),toneMapped:!1,side:_t}),u=xt(3116543,2.5),p=xt(le.cyan,2.8),g=xt(15924223,4.5),m=xt(16720952,4.2),v=ht(10335184,{roughness:.26,metalness:.9}),M=new Ce(2.9,2.92,10.6,4,.5),y=new Ce(1.2,.24,3.1,2,.1),b=new ut(8.9,.82),P=new ut(9.5,.17),S=new ut(9.5,.06),R=new lt(1,20,14),T=new lt(.12,10,8),O=new De(1.6,.06,8.2),x=10.6,E=12.1,z=4,U=[],B=new pt(.15,.022,5,16),C=new lt(.12,10,7);for(let Y=0;Y<z;Y++){let k=new nt,de=Y===0,F=Y===z-1,ae=new V(M,Y%2===0?l:h);ae.position.y=1.82,k.add(ae);let X=new V(new De(2.5,.35,9.4),f);X.position.set(0,.34,0),k.add(X);let j=new V(y,f);j.position.y=3.38,k.add(j);let ce=new V(new De(.34,.15,2.2),f);ce.position.set(0,3.58,-.2),k.add(ce);for(let se of[-1,1]){let Q=new V(b,d);Q.position.set(se*1.455,2.02,0),Q.rotation.y=se*Math.PI/2,k.add(Q);let te=new V(P,u);te.position.set(se*1.462,1.05,0),te.rotation.y=se*Math.PI/2,k.add(te);let W=new V(S,p);W.position.set(se*1.462,.91,0),W.rotation.y=se*Math.PI/2,k.add(W),Re(k,v,.045,.06,8.96,se*1.468,2.45,0),Re(k,v,.06,.055,8.96,se*1.474,1.585,0);for(let _ of[-4.3,-1.45,.25,1.6,4.3])Re(k,v,.045,.86,.055,se*1.466,2.02,_);Re(k,f,.02,.028,9.2,se*1.456,1.44,0),Re(k,f,.02,.028,9.2,se*1.456,2.82,0);for(let _ of[-3,2.9]){for(let $ of[-1,1])Re(k,v,.045,2.26,.055,se*1.466,1.94,_+$*.51);Re(k,v,.05,.08,1.08,se*1.468,3.06,_),Re(k,v,.05,.05,1.06,se*1.47,.825,_),Re(k,f,.016,.03,.98,se*1.462,1.24,_),Re(k,p,.022,.03,.62,se*1.476,3.13,_);for(let $ of[-1,1])Re(k,v,.028,.52,.028,se*1.48,1.72,_+$*.68)}for(let _ of[-3.75,-1.25,1.25,3.75])Re(k,f,.018,.3,.05,se*1.258,.34,_);Re(k,v,.022,.035,9.28,se*1.27,.505,0),Re(k,f,.03,.065,9.32,se*1.265,.17,0)}let K=new V(O,p);K.position.set(0,.18,0),k.add(K);for(let se of[-1,1]){Re(k,f,.06,.1,8.72,se*1.275,.135,0),Re(k,v,.02,.03,8.2,se*1.31,.2,0);for(let Q of[-3.2,3.2])Mn(k,f,.3,.22,1.55,.05,1,se*1.06,.26,Q),Re(k,v,.32,.03,.08,se*1.06,.16,Q+.55),Re(k,p,.03,.035,.42,se*1.285,.25,Q)}for(let se of[-1,1])for(let Q of[-3,2.9]){let te=new V(new De(.02,2.3,.04),f);te.position.set(se*1.46,1.95,Q),k.add(te)}for(let se of[-2.35,2.45]){Mn(k,f,1.38,.1,1.72,.04,1,0,3.31,se),Mn(k,f,1.18,.3,1.5,.09,2,0,3.47,se);for(let Q of[-1,1])for(let te=0;te<4;te++)Re(k,f,.02,.028,.92,Q*.598,3.39+te*.058,se);for(let Q of[-1,1])for(let te=0;te<3;te++)Re(k,f,.82,.02,.03,0,3.39+te*.055,se+Q*.77);Re(k,v,.32,.025,.44,0,3.63,se+.3),Re(k,f,.24,.035,.18,0,3.635,se-.34)}for(let se of[-1,1]){Re(k,f,.055,.06,8.9,se*.72,3.335,0);for(let Q of[-3.4,-.8,1.8,3.9])Re(k,v,.11,.035,.1,se*.72,3.37,Q)}Re(k,v,.2,.05,.32,.34,3.33,4.05),Re(k,f,.04,.5,.16,.34,3.6,4.05),Re(k,p,.05,.04,.08,.34,3.87,4.05),Re(k,v,.18,.045,.26,-.3,3.325,-4.1),Re(k,f,.035,.42,.14,-.3,3.56,-4.1);let _e=new V(C,f);if(_e.position.set(.3,3.4,3.65),_e.scale.y=.55,k.add(_e),!de){Mn(k,f,1.94,2.16,.68,.14,2,0,1.92,5.64);for(let se of[5.42,5.64,5.86])Mn(k,f,2,2.22,.06,.1,1,0,1.92,se);Mn(k,f,2.16,2.62,.1,.12,1,0,1.84,5.31),Mn(k,f,.52,.38,.36,.1,1,0,.58,5.36),Re(k,v,.2,.16,.24,0,.55,5.74);for(let se of[-1,1])Re(k,f,.05,.05,.34,se*.22,.58,5.46)}if(!F){Mn(k,f,1.94,2.16,.68,.14,2,0,1.92,-5.64);for(let se of[-5.42,-5.64,-5.86])Mn(k,f,2,2.22,.06,.1,1,0,1.92,se);Mn(k,f,2.16,2.62,.1,.12,1,0,1.84,-5.31),Mn(k,f,.52,.38,.36,.1,1,0,.58,-5.36),Re(k,v,.2,.16,.24,0,.55,-5.74);for(let se of[-1,1])Re(k,f,.05,.05,.34,se*.22,.58,-5.46)}if(de){let se=new V(R,l);se.scale.set(1.45,1.46,2.1),se.position.set(0,1.82,5.35),k.add(se),fl(k,f,1.452,1.462,.5,1.82,4.72,.022,60),fl(k,v,1.456,1.466,.5,1.82,4.66,.01,60);let Q=new V(new ut(1.65,.5),d);Q.position.set(0,2.35,7.41),Q.rotation.x=-.28,k.add(Q);let te=new nt;te.position.set(0,2.35,7.41),te.rotation.x=-.28,k.add(te),Re(te,v,1.82,.06,.055,0,.285,.02),Re(te,v,1.82,.06,.055,0,-.285,.02);for(let W of[-1,1])Re(te,v,.06,.62,.055,W*.88,0,.02);Re(te,f,.05,.58,.04,0,0,.025),Re(te,f,.62,.028,.03,-.24,-.16,.06,0,0,.28),Re(te,f,.08,.05,.04,.1,-.2,.05);for(let W of[-1,1]){Mn(k,f,.36,.3,.16,.09,1,W*.82,1.22,7.28);let _=new V(B,v);_.position.set(W*.82,1.22,7.39),k.add(_),Re(k,p,.28,.025,.035,W*.82,1.06,7.14);let $=new V(T,g);$.position.set(W*.82,1.22,7.35),k.add($);let he=$t(13628415,2.6,.8);he.position.set(W*.82,1.22,7.5),k.add(he)}Mn(k,f,.84,.2,.22,.06,1,0,.87,6.9);for(let W=0;W<3;W++)Re(k,v,.64,.022,.035,0,.8+W*.058,7.025);Re(k,f,.03,.16,.05,0,.87,7.02),Mn(k,f,.5,.34,.56,.1,1,0,.58,6.46),Re(k,v,.18,.14,.22,0,.55,6.82);for(let W of[-1,1])Re(k,f,.05,.05,.34,W*.2,.58,6.55)}if(F){let se=new V(R,l);se.scale.set(1.45,1.46,2.1),se.position.set(0,1.82,-5.35),k.add(se),fl(k,f,1.452,1.462,.5,1.82,-4.72,.022,60),fl(k,v,1.456,1.466,.5,1.82,-4.66,.01,60);for(let Q of[-1,1]){Mn(k,f,.36,.3,.16,.09,1,Q*.84,1.28,-7.28);let te=new V(B,v);te.position.set(Q*.84,1.28,-7.39),k.add(te),Re(k,m,.28,.025,.035,Q*.84,1.1,-7.16);let W=new V(T,m);W.position.set(Q*.84,1.28,-7.36),k.add(W);let _=$t(16722493,2.3,.75);_.position.set(Q*.84,1.28,-7.5),k.add(_)}Mn(k,f,.84,.2,.22,.06,1,0,.84,-6.9);for(let Q=0;Q<3;Q++)Re(k,v,.64,.022,.035,0,.77+Q*.058,-7.025);Re(k,m,.5,.035,.04,0,2.45,-7.25),Mn(k,f,.5,.34,.56,.1,1,0,.58,-6.46),Re(k,v,.18,.14,.22,0,.55,-6.82);for(let Q of[-1,1])Re(k,f,.05,.05,.34,Q*.2,.58,-6.55)}Hn(k,{name:"train-car"}),c.add(k),U.push(k)}let L=(Y,k)=>{let de=vi(k/o,5e-4,.9995),F=yr(s,de);Y.position.copy(F.p).addScaledVector(F.up,.16),Y.quaternion.copy(F.quaternion)},N={offset:84,speed:8.5},H=Y=>{let k=o+z*E+26,de=(N.offset+Y*N.speed)%k-12;for(let F=0;F<z;F++){let ae=de-F*E,X=ae>4&&ae<o-4;U[F].visible=X,X&&L(U[F],ae)}};H(0),wn((Y,k)=>H(k))}if(t){let l=new V(new ut(6.4,2.2),Ts(vr("MAGLEV // LINE 08","CPT HARBOR \xB7 4 MIN"),{intensity:1.5,additive:!0,opacity:.9,flicker:.22,scan:.3,seed:72}));l.position.set(-23.6,10.45,-53.6),l.rotation.y=Math.PI/2+.08,l.renderOrder=2,l.layers.set(1),i.add(l)}return{curve:s,length:o,train:c,guideway:a}}function zx(i){let e=new gn([new w(61,11.5,-5),new w(49,10.9,-22),new w(38,10.3,-39),new w(27,9.8,-55),new w(15,9.35,-69),new w(1,8.95,-82),new w(-16,8.58,-93),new w(-34.6,8.18,-101.2)],!1,"catmullrom",.3);e.arcLengthDivisions=360;let t=e.getLength(),n=72,s=ht(1318963,{roughness:.34,metalness:.78}),o=ht(1845822,{roughness:.45,metalness:.58}),r=ht(2833753,{roughness:.3,metalness:.83}),a=ht(660256,{roughness:.62,metalness:.35}),c=ht(1252912,{roughness:.55,metalness:.45}),l=ht(13211710,{roughness:.55,metalness:.2,emissive:4860928,emissiveIntensity:.35}),h=new Ii({color:9164543,roughness:.06,metalness:.15,transparent:!0,opacity:.18,side:_t,depthWrite:!1,emissive:995670,emissiveIntensity:.8}),f=[],d=[],u=[],p=[],g=[],m=[],v=[],M=[],y=[];for(let L=0;L<n;L++){let N=x0(e,L/n,(L+1)/n);if(Ve(f,N,0,-.16,3.7,.3,.08),Ve(f,N,0,3.08,3.35,.2,.08),Ve(d,N,-1.66,1.48,.072,2.7,.02),Ve(d,N,1.66,1.48,.072,2.7,.02),Ve(g,N,-1.88,-.2,.12,.32,.05),Ve(g,N,1.88,-.2,.12,.32,.05),Ve(u,N,-1.79,-.36,.15,.08,.05),Ve(u,N,1.79,-.36,.15,.08,.05),Ve(g,N,-1.72,3.07,.14,.26,.05),Ve(g,N,1.72,3.07,.14,.26,.05),Ve(g,N,-1.63,3.2,.16,.05,.05),Ve(g,N,1.63,3.2,.16,.05,.05),Ve(u,N,-1.67,.1,.09,.08,.05),Ve(u,N,1.67,.1,.09,.08,.05),Ve(u,N,-1.67,2.84,.09,.08,.05),Ve(u,N,1.67,2.84,.09,.08,.05),Ve(u,N,-1.675,2.56,.05,.055,.05),Ve(u,N,1.675,2.56,.05,.055,.05),L%2===0)for(let H of[-1,1])Ge(u,N,H*1.675,1.47,0,.075,2.66,.075);for(let H of[-1,1])L%2===0&&Ge(u,N,H*1.45,.56,0,.055,1.12,.055),Ve(u,N,H*1.45,.64,.045,.045,.05);for(let H of[-1,1])Ve(u,N,H*.95,-.42,.12,.24,.05);if(Ve(m,N,0,-.5,.46,.05,.05),Ve(m,N,-.24,-.42,.04,.16,.05),Ve(m,N,.24,-.42,.04,.16,.05),Ve(m,N,-.11,-.44,.08,.08,.05),Ve(m,N,.11,-.44,.08,.08,.05),L%4===0&&Ve(g,N,0,-.48,.56,.04,.12),L%2===0&&(Ve(p,N,0,2.93,.44,.055,.12),Ve(p,N,0,.035,1.2,.025,.12),Ve(u,N,-.3,2.985,.06,.085,.05),Ve(u,N,.3,2.985,.06,.085,.05)),L%4===0)for(let H of[-1,1])Ge(p,N,H*1.05,2.94,0,.16,.028,N.len*.62),Ge(g,N,H*1.05,2.972,0,.24,.045,N.len*.68),Ge(p,N,H*1.36,.03,0,.08,.022,N.len*.5)}let b=24;for(let L=0;L<=b;L++){let N=x0(e,Math.max(0,L/b-.003),Math.min(1,L/b+.003));Ve(u,N,-1.7,1.5,.16,2.94,.02),Ve(u,N,1.7,1.5,.16,2.94,.02),Ve(u,N,0,3.05,3.55,.16,.02),Ve(u,N,0,-.02,3.7,.18,.02),Ge(u,N,0,-.4,0,3.5,.08,.16);for(let H of[-1,1])Ge(u,N,H*.95,-.29,0,.08,.16,.12)}for(let L=0;L<b;L++){let N=yr(e,(L+.5)/b),Y=t/b-.12,k=2.5,de=Math.hypot(Y,k),F=Math.atan2(Y,k)*(L%2===0?1:-1);for(let ae of[-1,1])Ge(u,N,ae*1.735,1.47,0,.045,de,.075,F,0,0)}for(let L of[.006,.994]){let N=yr(e,L);for(let H of[-1,1]){Ge(g,N,H*1.84,1.5,0,.22,2.96,.28),Ge(u,N,H*1.66,1.5,0,.12,2.78,.18);for(let Y of[.45,2.55])Ge(g,N,H*1.99,Y,0,.05,.12,.16)}Ge(g,N,0,3.04,0,3.94,.22,.3),Ge(g,N,0,-.08,0,3.94,.2,.32),Ge(u,N,0,2.9,0,3.26,.12,.18);for(let H of[-1,1])Ge(g,N,H*1.62,2.88,0,.42,.3,.22)}let P=new V(yn(f,!1),o);i.add(P);let S=new V(yn(d,!1),h);S.renderOrder=3,i.add(S);let R=new V(yn(u,!1),s);i.add(R);let T=new V(yn(p,!1),xt(14218495,2));i.add(T),yi(i,g,r,"skybridge-trim"),yi(i,m,a,"skybridge-cables"),yi(i,v,l,"skybridge-warning");let O=xt(le.cyan,2.5),x=xt(le.pink,2.2);Di(i,e,-1.73,3.18,.075,O,100),Di(i,e,1.73,3.18,.075,O,100),Di(i,e,-1.75,-.3,.065,x,100),Di(i,e,1.75,-.3,.065,x,100),Di(i,e,-1.45,1.05,.035,O,80),Di(i,e,1.45,1.05,.035,O,80);for(let L of[.61,.75,.895]){let N=yr(e,L),H=N.p.y-.42,Y=new De(.95,H,.95);Y.translate(N.p.x,H/2,N.p.z),M.push(Y);let k=new De(4.5,.45,.9);k.applyQuaternion(N.quaternion),k.translate(N.p.x,H-.05,N.p.z),M.push(k);let de=new De(1.8,.42,1.8);de.translate(N.p.x,.21,N.p.z),M.push(de);let F=new Ce(1,Math.max(1.5,H-.6),1,1,.12);F.translate(N.p.x,H/2,N.p.z),y.push(F);let ae=new Ce(1.3,.55,1.3,1,.1);ae.translate(N.p.x,H-.3,N.p.z),y.push(ae);let X=new Ce(1.35,.36,1.35,1,.09);X.translate(N.p.x,.6,N.p.z),y.push(X),ul(g,N.p.x,.84,N.p.z,1.56,.06,1.56);for(let K of[-1,1])for(let _e of[-1,1])ul(g,N.p.x+K*.6,.895,N.p.z+_e*.6,.11,.09,.11);for(let K of[-1,1])Ge(g,N,K*.55,.96,0,.1,.28,.36),Ge(g,N,0,.96,K*.55,.36,.28,.1);M0(y,N,0,H+.06,0,4.74,.3,.98,.08,1);for(let K of[-2.05,0,2.05])Ge(M,N,K,H+.24,0,.1,.08,.9);for(let K of[-1,1]){Ge(g,N,K*2.3,H-.04,0,.07,.36,.82);for(let _e of[-.28,.28])Ge(g,N,K*2.345,H-.04,_e,.02,.08,.08)}for(let K of[-1,1])Ge(g,N,K*.84,H-.55,0,1.15,.13,.2,0,0,K*.78);for(let K=2.6;K<H-1.5;K+=2.8){let _e=new Ce(1.1,.16,1.1,1,.05);_e.translate(N.p.x,K,N.p.z),y.push(_e)}let j=H-1.25,ce=1.2;if(j>ce+.6){for(let K of[-1,1])Ge(g,N,-.64,(ce+j)/2,K*.2,.05,j-ce,.05);for(let K=ce+.25;K<j;K+=.45)Ge(g,N,-.64,K,0,.04,.045,.42);for(let K of[ce+.1,(ce+j)/2,j-.1])for(let _e of[-1,1])Ge(m,N,-.57,K,_e*.2,.16,.055,.055)}Ge(m,N,.55,1.95,0,.04,.6,.56),Ge(v,N,.61,1.95,0,.12,.42,.48);for(let K of[-.12,0,.12])Ge(m,N,.68,1.95+K,0,.012,.07,.48);Ge(p,N,.7,2.25,.16,.02,.06,.1),Ge(g,N,.69,1.8,-.18,.02,.16,.04)}yi(i,M,c,"skybridge-supports"),yi(i,y,c,"skybridge-supports-chamfer");let E=[659483,1120295,13228264,1380383,1054752,14411506,1514018],z=new nt;for(let L=0;L<8;L++){let N=.42+L*.048+L%2*.012,H=yr(e,Math.min(.92,N)),Y=new nt,k=E[L%E.length],de=k>7829367,F=ht(k,{roughness:de?.55:.7,metalness:de?.12:.05,emissive:de?2437438:0,emissiveIntensity:de?.35:0}),ae=new V(new Wn(.2,.62,4,8),F);if(ae.position.y=1.12,Y.add(ae),L%2===0){let K=new V(new ke(.225,.32,.5,7,1,!0),F);K.position.y=.82,Y.add(K)}else{let K=new V(new ke(.22,.27,.28,7,1,!0),F);K.position.y=.98,Y.add(K)}let X=new V(new ke(.19,.235,.12,8,1,!0),F);X.position.y=1.56,Y.add(X);let j=new V(new lt(.14,10,8),F);if(j.position.y=1.66,Y.add(j),L%4===0)Re(Y,F,.27,.045,.3,0,1.785,.02),Re(Y,F,.24,.03,.12,0,1.775,.18);else if(L%4===2){let K=new V(new lt(.085,8,6),F);K.position.set(0,1.76,-.12),Y.add(K)}let ce=L%2===0?1:-1;for(let K of[-1,1]){let _e=new V(new Wn(.075,.55,3,6),F);_e.position.set(K*.1,.47,ce*K*.12),_e.rotation.x=K*ce*.25,Y.add(_e),Re(Y,F,.16,.09,.32,K*.1,.165,.06+ce*K*.1);let se=new V(new Wn(.06,.42,3,6),F);se.position.set(K*.26,1.14,0),se.rotation.z=K*.18,se.rotation.x=K*.12,Y.add(se);let Q=new V(new Wn(.05,.25,3,6),F);Q.position.set(K*.285,.86,.1),Q.rotation.x=-.45,Q.rotation.z=K*.08,Y.add(Q);let te=new V(new lt(.055,8,6),F);te.position.set(K*.285,.72,.21),Y.add(te)}if(L%4===1)Re(Y,F,.32,.38,.18,0,1.15,-.22),Re(Y,F,.22,.06,.1,0,1.38,-.2);else if(L%4===2)Re(Y,F,.14,.28,.34,-.32,.92,.02),Re(Y,F,.03,.52,.03,-.28,1.24,-.02,0,0,-.25);else if(L%4===3)Re(Y,F,.34,.24,.08,.32,.66,.22),Re(Y,F,.18,.05,.06,.32,.81,.22);else{let K=new V(new ke(.018,.024,.72,5),F);K.position.set(-.36,.78,.14),Y.add(K);let _e=new V(new Pi(.06,.32,6),F);_e.position.set(-.36,.52,.14),_e.rotation.z=Math.PI,Y.add(_e),Re(Y,F,.06,.08,.08,-.36,1.15,.14)}Y.position.copy(H.p).addScaledVector(H.up,-.13).addScaledVector(H.side,(L%3-1)*.58),Y.quaternion.copy(H.quaternion),Y.rotateY(L%2===0?0:Math.PI),Y.scale.setScalar(.94+L%3*.035),Hn(Y,{name:"bridge-person"}),z.add(Y)}so(z,1),i.add(z);let U=vr("SKYWALK // 08","PEDESTRIAN LINK \xB7 OPEN"),B=new V(new ut(6.2,2.13),Ts(U,{intensity:1.55,additive:!0,opacity:.9,flicker:.2,scan:.25,seed:92}));B.position.set(35.15,12.52,-42.1),B.rotation.y=-.68,B.renderOrder=4,B.layers.set(1),i.add(B);let C=new nt;C.name="skywalk-sign-mount",C.position.copy(B.position),C.rotation.y=B.rotation.y,i.add(C),Re(C,r,5.5,.14,.18,0,1.36,0),Re(C,s,5.2,.1,.32,0,1.28,0);for(let L of[-1,1]){Re(C,s,.16,.58,.16,L*2.55,1.08,0),Re(C,r,.4,.06,.4,L*2.55,.79,0);for(let N of[-.12,.12])Re(C,a,.05,.05,.05,L*2.55+N,.825,0);Re(C,s,.06,.7,.1,L*2.28,1.08,0,0,0,L*.65)}for(let L of[-2.3,-.85,.85,2.3])Re(C,s,.07,.26,.07,L,1.19,0),Re(C,r,.2,.06,.2,L,1.075,0);return Hn(C,{name:"skywalk-sign-mount"}),{curve:e,length:t,glass:S,slab:P}}function Hx(){let t=[],n=[],s=[];for(let r=0;r<=68;r++){let a=r/68,c=-2.85+5.2*a,l=Math.pow(a,.64),f=1.22*Math.pow(Math.max(0,Math.sin(Math.PI*l)),.58);for(let d=0;d<=44;d++){let u=d/44,p=u*Math.PI*2,g=Math.cos(p)>0?.74:.86,m=Math.cos(p)*f*g-.06*Math.sin(Math.PI*a),v=Math.sin(p)*f;t.push(c,m,v),n.push(a,u)}}for(let r=0;r<68;r++)for(let a=0;a<44;a++){let c=r*45+a,l=c+44+1;s.push(c,l,c+1,l,l+1,c+1)}let o=new Et;return o.setAttribute("position",new tt(t,3)),o.setAttribute("uv",new tt(n,2)),o.setIndex(s),o.computeVertexNormals(),o}function yu(i){let e=new Zi;e.moveTo(i[0][0],i[0][1]);for(let t=1;t<i.length;t+=2)t+1<i.length?e.quadraticCurveTo(i[t][0],i[t][1],i[t+1][0],i[t+1][1]):e.lineTo(i[t][0],i[t][1]);return e.closePath(),e}function m0(i){return new Ia(yu(i),16)}function g0(i,e=[]){let n=yu(i).getPoints(24).map(r=>new w(r.x,r.y,0));n.length>1&&n[0].distanceToSquared(n[n.length-1])<1e-8&&n.pop();let s=new gn(n,!0,"catmullrom",.1),o=[new Nn(s,64,.015,4,!0)];for(let r of e){let a=new gn(r.map(([c,l])=>new w(c,l,0)),!1,"catmullrom",.25);o.push(new Nn(a,24,.011,4,!1))}return yn(o,!1)}function v0(i,e,t=1){let n=vi((i+2.85)/5.2,0,1),s=Math.pow(n,.64),r=1.22*Math.pow(Math.max(0,Math.sin(Math.PI*s)),.58)*t,a=Math.cos(e)>0?.74:.86;return new w(i,Math.cos(e)*r*a-.06*Math.sin(Math.PI*n),Math.sin(e)*r)}function y0(i){let e=vi((i+2.85)/5.2,0,1),t=Math.pow(e,.64);return 1.22*Math.pow(Math.max(0,Math.sin(Math.PI*t)),.58)}function Bx(i){let e=new nt,t=new w(-17.5,49.5,-94);e.position.copy(t),e.scale.setScalar(5.35),e.rotation.z=.1,e.rotation.y=.08,i.add(e);let n={uTime:{value:0},uColorA:{value:new Pe(37104)},uColorB:{value:new Pe(8842495)},uIntensity:{value:1.65}},s=new ot({uniforms:n,vertexShader:`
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
    `,transparent:!0,blending:Dn,depthWrite:!1,side:_t,toneMapped:!1,fog:!1}),o=new Ot({color:new Pe(8382719).multiplyScalar(1.2),transparent:!0,opacity:.52,blending:cn,depthWrite:!1,toneMapped:!1,fog:!1,side:_t}),r=new V(Hx(),s);r.renderOrder=6,e.add(r);let a=new nt;a.position.set(2.1,0,0),e.add(a);let c=new V(new Pi(.55,2.2,22,1,!0),s);c.rotation.z=-Math.PI/2,c.scale.set(.82,1,1),c.position.set(1.1,0,0),a.add(c);let l=[[1.72,.06],[2.25,.95],[2.78,1.58],[2.77,.92],[3.12,.34],[2.82,.12],[2.74,-.56],[2.36,-1.08],[1.78,-.1]],h=new V(m0(l),s);h.position.set(.05,0,0),h.renderOrder=6,a.add(h);let f=new V(g0(l,[[[1.8,.05],[2.3,.72],[2.78,1.5]],[[1.82,-.05],[2.24,-.5],[2.68,-.82]]]),o);f.position.z=.004,f.renderOrder=7,f.castShadow=!1,h.add(f);let d=[[0,.08],[.2,-.45],[.82,-.98],[1.02,-1.16],[.72,-.37],[.32,.1]],u=m0(d),p=[];for(let C of[-1,1]){let L=new V(u,s);L.position.set(-.55,-.72,C*.8),L.rotation.y=C*.3,L.rotation.x=C*.22,L.rotation.z=-.85,L.renderOrder=6,e.add(L);let N=new V(g0(d,[[[.12,0],[.5,-.5],[.92,-1.02]],[[.2,0],[.42,-.28],[.66,-.6]]]),o);N.position.z=.004,N.renderOrder=7,N.castShadow=!1,L.add(N),p.push(L)}let g=[[0,0],[.12,.26],[.34,.58],[.46,.66],[.42,.34],[.4,0]],m=new V(m0(g),s);m.position.set(.5,.86,0),m.renderOrder=6,e.add(m);let v=new V(g0(g,[[[.04,.02],[.2,.3],[.42,.58]]]),o);v.position.z=.004,v.renderOrder=7,v.castShadow=!1,m.add(v);let M=xt(8844031,1.35);for(let[C,L]of[[-2.25,.48],[-1.5,1.16],[1.15,.8]]){let N=new V(new pt(L,.018,5,44),M);N.rotation.y=Math.PI/2,N.position.x=C,N.scale.y=.82,e.add(N)}let y=[];for(let C of[Math.PI,Math.PI-.32,Math.PI+.32,Math.PI-.62,Math.PI+.62]){let L=[];for(let H=0;H<=28;H++){let Y=-2.35+4.3*H/28;L.push(v0(Y,C,1.012))}let N=new gn(L,!1,"catmullrom",.2);y.push(new Nn(N,48,.012,4,!1))}for(let C of[-2.55,-.65,.2,.9,1.55,1.95]){let L=Math.max(.12,y0(C)*1.018),N=new pt(L,.011,5,40);N.rotateY(Math.PI/2),N.scale(1,.82,1),N.translate(C,0,0),y.push(N)}for(let C of[-2.15,-1.75,-1.35,-.95,-.55,-.15,1.2,1.55,1.9]){let L=y0(C)*1.012,N=vi((C+2.85)/5.2,0,1),H=L*.74-.06*Math.sin(Math.PI*N),Y=new De(.3,.05,.42);Y.rotateZ(Math.atan2(v0(C+.15,0,1.012).y-v0(C-.15,0,1.012).y,.3)),Y.translate(C,H+.035,0),y.push(Y)}for(let C of[-2.45,1.95]){let L=y0(C)*1.2,N=new pt(L,.012,5,44);N.rotateY(Math.PI/2),N.scale(1,.84,1),N.translate(C,0,0),y.push(N)}for(let C of[-1,1]){let L=new pt(.135,.016,5,18);L.translate(-1.92,.15,C*1.105),y.push(L)}let b=new V(yn(y,!1),o);b.name="whale-holo-detail",b.renderOrder=7,b.castShadow=!1,b.receiveShadow=!1,e.add(b);let P=new V(new ut(.66,.227),Ts(vr("BIO-SCAN // 08","MASS 42T \xB7 SIGNAL STABLE"),{intensity:1.25,additive:!0,opacity:.82,flicker:.22,scan:.3,seed:118}));P.position.set(-1.25,.62,1.12),P.rotation.y=.18,P.renderOrder=8,P.layers.set(1),P.castShadow=!1,e.add(P);let S=xt(14679551,5);for(let C of[-1,1]){let L=new V(new lt(.095,12,9),S);L.position.set(-1.92,.15,C*1.08),e.add(L);let N=new gn([new w(-2.72,-.06,C*.36),new w(-2.38,-.3,C*.78),new w(-1.8,-.43,C*1),new w(-1.18,-.38,C*1.1)]),H=new V(new Nn(N,20,.018,5,!1),xt(10483455,2.2));e.add(H)}let R=$t(2871295,26,.11,{renderOrder:1});R.position.set(.5,.4,-1.2),e.add(R);let T=$t(5920255,18,.07,{renderOrder:1});T.position.set(1.5,-.6,.5),e.add(T);let O=Yt(808),x=170,E=new Float32Array(x*3);for(let C=0;C<x;C++)E[C*3]=O.range(-20,22),E[C*3+1]=O.range(-9,11),E[C*3+2]=O.range(-7,7);let z=new Et;z.setAttribute("position",new Ht(E,3));let U=new Vr({map:Qi(),color:new Pe(7138559),size:.42,sizeAttenuation:!0,transparent:!0,opacity:.8,blending:cn,depthWrite:!1,toneMapped:!1}),B=new ys(z,U);return B.position.copy(t),B.layers.set(1),i.add(B),wn((C,L)=>{n.uTime.value=L,e.position.y=t.y+Math.sin(L*.42)*.95+Math.sin(L*.91)*.28,e.position.x=t.x+Math.sin(L*.26)*.8,e.rotation.z=.1+Math.sin(L*.37)*.035,e.rotation.y=.08+Math.sin(L*.22)*.035,a.rotation.z=.22+Math.sin(L*1.15)*.17,a.rotation.y=Math.sin(L*.84)*.12,p[0].rotation.z=-.85+Math.sin(L*1.02)*.12,p[1].rotation.z=-.85-Math.sin(L*1.02+.6)*.12,B.rotation.y=L*.015,B.position.y=t.y+Math.sin(L*.42)*.6,U.opacity=.65+Math.sin(L*1.7)*.12}),{whale:e,holoUniforms:n,tail:a}}function Fx(){if(dl)return dl;let i=512,e=128,t=On(i,e),n=t.getContext("2d");n.clearRect(0,0,i,e);let s=n.createLinearGradient(0,0,i,0);s.addColorStop(0,"rgba(255,255,255,0.95)"),s.addColorStop(.06,"rgba(255,255,255,0.8)"),s.addColorStop(.28,"rgba(255,255,255,0.3)"),s.addColorStop(.62,"rgba(255,255,255,0.08)"),s.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=s,n.fillRect(0,0,i,e),n.globalCompositeOperation="destination-in";let o=n.createLinearGradient(0,0,0,e);return o.addColorStop(0,"rgba(0,0,0,0)"),o.addColorStop(.3,"rgba(0,0,0,0.8)"),o.addColorStop(.5,"rgba(0,0,0,1)"),o.addColorStop(.7,"rgba(0,0,0,0.8)"),o.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=o,n.fillRect(0,0,i,e),dl=zn(t),dl}function kx(i){let e=new nt,t=new It({color:1451582,roughness:.32,metalness:.82}),n=new It({color:2833756,roughness:.28,metalness:.85}),s=new It({color:662579,roughness:.08,metalness:.6,emissive:new Pe(i),emissiveIntensity:.7}),o=xt(i,4.5),r=xt(i,2.2),a=new V(new Ce(4.6,.48,1,3,.2),t);a.position.set(-.15,0,0),e.add(a);let c=new V(new lt(.45,16,10),t);c.scale.set(2.1,.72,.94),c.position.set(-2.35,0,0),e.add(c);let l=new V(new lt(.28,14,9),s);l.scale.set(1.65,.7,.82),l.position.set(-.95,.26,0),e.add(l),Re(e,t,3.4,.06,.2,-.05,.255,0);for(let C of[-1,1]){Re(e,n,3.5,.05,.05,-.1,.08,C*.505);for(let L=0;L<3;L++)Re(e,n,.26,.026,.03,.7+L*.14,.05,C*.515);Re(e,t,.42,.1,.08,-1.45,0,C*.52),Re(e,n,.34,.02,.03,-1.45,.045,C*.565)}let h=new V(new pt(.41,.018,5,28),n);h.rotation.y=Math.PI/2,h.scale.y=.76,h.position.x=-2.1,e.add(h);for(let C of[-1.25,-.72]){let L=Math.sqrt(Math.max(0,1-Math.pow((C+.95)/.462,2))),N=.28*.82*L,H=.28*.7*L,Y=[];for(let k=0;k<=10;k++){let de=-Math.PI/2+Math.PI*k/10;Y.push(new w(C,.26+H*Math.cos(de),N*Math.sin(de)))}mu(e,n,Y,.018,5,14,!1)}{let C=[];for(let L=0;L<=8;L++){let N=-1.36+.8*L/8,H=Math.sqrt(Math.max(0,1-Math.pow((N+.95)/.462,2)));C.push(new w(N,.26+.196*H,0))}mu(e,n,C,.016,5,16,!1)}let f=new Zi;f.moveTo(-1.15,.35),f.lineTo(-.35,3.1),f.lineTo(1.85,2.75),f.lineTo(1.25,.35),f.closePath();let d=new Kr(f,{depth:.06,bevelEnabled:!0,bevelSegments:1,bevelSize:.012,bevelThickness:.012,curveSegments:1});d.translate(0,0,-.03);let u=new It({color:1121584,roughness:.34,metalness:.8,side:_t});for(let C of[1,-1]){let L=new V(d,u);L.rotation.x=Math.PI/2,L.scale.y=C,L.position.y=-.06,e.add(L);for(let Y of[1,1.7,2.4]){let k=-1.15+(Y-.35)*.29090909090909095,de=1.25+(Y-.35)*(.6/2.4);Re(e,n,de-k-.12,.028,.055,(k+de)/2,-.012,C*Y)}Re(e,n,.07,.035,2.864,-.75,-.012,C*1.725,0,C*.283,0),Re(e,t,.05,.03,2.474,1.55,-.012,C*1.55,0,C*.245,0);let N=new V(new De(2.1,.035,.07),r);N.position.set(.15,-.008,C*2.9),N.rotation.y=C*-.25,e.add(N),Re(e,n,.16,.05,.14,.75,0,C*2.92);let H=$t(C>0?16724804:4521881,.95,.8);H.position.set(.75,.03,C*2.96),e.add(H)}let p=new Zi;p.moveTo(1.15,.25),p.lineTo(1.9,.95),p.lineTo(2.1,.28),p.closePath();let g=new Kr(p,{depth:.05,bevelEnabled:!0,bevelSegments:1,bevelSize:.01,bevelThickness:.01,curveSegments:1});g.translate(0,0,-.025);let m=new V(g,u);m.position.set(.1,.15,0),e.add(m),Re(e,n,1.03,.045,.06,1.625,.75,0,0,0,.75),Re(e,t,.85,.07,.12,1.65,.36,0);let v=new ke(.21,.24,1.65,12);v.rotateZ(Math.PI/2);let M=new ke(.16,.2,.18,14);M.rotateZ(Math.PI/2);let y=new pt(.225,.022,6,18);y.rotateY(Math.PI/2);let b=new pt(.195,.024,6,18);b.rotateY(Math.PI/2);let P=new ke(.18,.2,.06,14);P.rotateZ(Math.PI/2);let S=[];for(let C of[-1,1]){let L=new V(v,n);L.position.set(1.5,-.07,C*.85),e.add(L);let N=new V(M,o);N.position.set(2.42,-.07,C*.85),e.add(N);let H=new V(y,n);H.position.set(.69,-.07,C*.85),e.add(H);let Y=new V(P,t);Y.position.set(.665,-.07,C*.85),e.add(Y);let k=new V(b,n);k.position.set(2.52,-.07,C*.85),e.add(k);for(let F=0;F<3;F++)Re(e,n,.14,.022,.16,1.02+F*.14,.145,C*.85);Re(e,n,.95,.17,.2,1.3,.2,C*.85),Re(e,n,1,.05,.26,1.3,.155,C*.85);let de=$t(i,2.7,.9);de.position.set(2.75,-.07,C*.85),e.add(de),S.push(de)}for(let C of[-1,1]){Re(e,n,1.15,.05,.07,-.05,-.34,C*.28),Re(e,n,.22,.05,.07,-.63,-.315,C*.28,0,0,-.35),Re(e,n,.22,.05,.07,.53,-.315,C*.28,0,0,.35);for(let L of[-.32,.22])Re(e,n,.05,.14,.05,L,-.285,C*.28)}Re(e,t,.56,.16,.3,-.5,-.31,0);let R=new V(new lt(.075,10,7),o);R.scale.y=.6,R.position.set(-.5,-.4,0),e.add(R),Re(e,n,.22,.05,.18,.9,.27,0),Re(e,t,.04,.36,.12,.9,.44,0),Re(e,r,.05,.035,.05,.9,.63,0);let T=new V(new ke(.012,.018,.42,5),n);T.position.set(-1.55,.45,-.15),T.rotation.z=.18,e.add(T);let O=$t(16724804,1.3,.8);O.position.set(2,.34,0),e.add(O);let x=new Ot({map:Fx(),color:new Pe(i).multiplyScalar(1.7),transparent:!0,opacity:.72,blending:cn,depthWrite:!1,side:_t,toneMapped:!1,fog:!1}),E=30,z=new ut(E,3.2),U=new V(z,x);U.position.set(2.55+E/2,-.05,0),U.layers.set(1),U.userData.trail=!0,U.userData.noBounds=!0,e.add(U);let B=new V(z,x);return B.rotation.x=Math.PI/2,B.position.set(2.55+E/2,-.07,0),B.layers.set(1),B.userData.trail=!0,B.userData.noBounds=!0,e.add(B),Hn(e,{name:"craft"}),e.scale.setScalar(.82),{group:e,glowSprites:S,trailMat:x}}function Gx(i){let e=Yt(9917),n=[{start:[-84,71,-92],end:[88,76,-108],speed:25,phase:.12,color:5564671},{start:[91,63,-68],end:[-88,68,-86],speed:21,phase:.58,color:16754250},{start:[-75,88,-150],end:[76,83,-162],speed:24,phase:.38,color:6744319},{start:[10,60,-54],end:[96,72,-126],speed:18,phase:.72,color:16734158},{start:[-104,59,-154],end:[-18,68,-68],speed:17,phase:.84,color:16756826},{start:[89,79,-146],end:[8,71,-62],speed:16,phase:.24,color:6220287}].map(s=>{let{group:o,glowSprites:r,trailMat:a}=kx(s.color);so(o,1),i.add(o);let c=new w(...s.start),l=new w(...s.end);return{cfg:s,group:o,glowSprites:r,trailMat:a,start:c,end:l}});return wn((s,o)=>{for(let r of n){let{cfg:a,group:c,start:l,end:h}=r,f=l.distanceTo(h),d=((a.phase+o*a.speed/f)%1+1)%1;c.position.lerpVectors(l,h,d);let u=h.x-l.x,p=h.z-l.z;c.rotation.y=Math.atan2(p,-u),c.rotation.z=Math.sin(o*.5+a.phase*8)*.1,c.position.y+=Math.sin(o*.9+a.phase*12)*.3;let g=.86+.14*Math.sin(o*26+a.phase*30)*Math.sin(o*7.3+a.phase);for(let m of r.glowSprites)m.material.opacity=.72+.2*g;r.trailMat.opacity=.56+.16*g}}),n}function xu(i){let e=new nt;e.name="transit",i.add(e);let t=Ox(e),n=zx(e),s=Bx(e),o=Gx(e);return{group:e,guideway:t,bridge:n,whale:s,flyers:o}}var Ix,gu,Zb,hl,Kb,Jb,pu,p0,jb,Qb,$b,e_,dl,Mu=dt(()=>{wt();nl();il();$i();lo();cl();Ix=new w(0,0,1),gu=new w(0,1,0),Zb=new w(1,0,0),hl=new w,Kb=new w,Jb=new w,pu=new w,p0=new w,jb=new w,Qb=new w,$b=new hn,e_=new Je;dl=null});function Lt(i,e=.6,t=.15){let n=`${i}:${e}:${t}`;return b0.has(n)||b0.set(n,new It({color:i,roughness:e,metalness:t})),b0.get(n)}function Vx(i){return _0.has(i)||_0.set(i,new It({color:i,roughness:.78,metalness:.08,side:_t})),_0.get(i)}function Wx(){if(pl)return pl;let i=On(128,128),e=i.getContext("2d"),t=e.createRadialGradient(64,64,4,64,64,64);return t.addColorStop(0,"rgba(0,0,0,0.8)"),t.addColorStop(.45,"rgba(0,0,0,0.5)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),pl=zn(i),pl}function E0(i,e,t,n,s,o,r=0,a=.62){let c=new nt;c.position.set(e,t,n),c.rotation.y=r;let l=new ut(s,o),h=new Ot({map:Wx(),color:0,transparent:!0,opacity:a,depthWrite:!1,toneMapped:!1}),f=new V(l,h);return f.rotation.x=-Math.PI/2,f.layers.set(1),c.add(f),c.layers.set(1),i.add(c),c}function Vt(i,e,t,n,s=10){let r=new w().subVectors(e,i).length(),a=new V(new ke(t,t,r,s),n);return t0(a,i,e),a}function Li(i,e,t,n,s,o,r,a=10){S0.subVectors(t,e),bu.copy(e).addScaledVector(S0,n);let c=new V(new pt(s,o,4,a),r);return c.position.copy(bu),c.quaternion.setFromUnitVectors(Eu,S0.normalize()),i.add(c),c}function ss(i,e,t,n,s=10,o=5){let r=new gn(e),a=new V(new Nn(r,s,t,o,!1),n);return i.add(a),a}function _u(i={}){let{hero:e=!1,bodyColor:t=1057085,accent:n=le.cyan,rider:s=e,deliveryBox:o=e,kickstand:r=!1,kickstandLean:a=0}=i,c=new nt,l=[],h=Lt(329483,.86,.02),f=new It({color:2898510,roughness:.26,metalness:.92}),d=new It({color:t,roughness:.24,metalness:.72}),u=new It({color:659739,roughness:.34,metalness:.64}),p=new It({color:1910840,roughness:.42,metalness:.82}),g=new It({color:10071494,roughness:.18,metalness:.96}),m=new It({color:461586,roughness:.68,metalness:.08}),v=xt(n,3.2),M=xt(16720436,e?4.2:1.6),y=xt(16753980,e?2.8:.9),b=xt(15924223,e?4.5:.8),P=xt(n,2.8),S=Lt(1186341,.42,.82),R=Lt(791065,.84,.03),T=Lt(8293276,.28,.92),O=Lt(1581617,.62,.12),x=Lt(1778994,.52,.78),E=Lt(659479,.62,.1),z=Lt(791067,.52,.42),U=Lt(10465989,.4,.3),B=new Ot({color:7723519,toneMapped:!1,side:_t}),C=(_,$=0,he=0,ie=0,Me=0,Ie=0,Ee=0)=>{let D=_.isMesh?_:new V(_,u);return D.position.set($,he,ie),D.rotation.set(Me,Ie,Ee),c.add(D),D},L=(_,$=.23,he=!1)=>{let ie=new nt,Me=new V(new pt(_*.7,_*.3,14,32),h);Me.rotation.y=Math.PI/2,Me.scale.z=$/.26,ie.add(Me);let Ie=new pt(_*.86,_*.028,5,26);for(let ze of[-1,1]){let we=new V(Ie,R);we.rotation.y=Math.PI/2,we.position.x=ze*$*.4,ie.add(we)}let Ee=new De($*.52,_*.05,_*.12),D=14;for(let ze=0;ze<D;ze++){let we=ze/D*xi,it=new V(Ee,R);it.position.set(0,Math.cos(we)*_*.982,Math.sin(we)*_*.982),it.rotation.x=we,ie.add(it)}let A=new V(new ke(_*.42,_*.42,$*.66,24,1,!0),f);A.rotation.z=Math.PI/2,ie.add(A);let J=new pt(_*.42,_*.025,5,26);for(let ze of[-1,1]){let we=new V(J,f);we.rotation.y=Math.PI/2,we.position.x=ze*$*.33,ie.add(we)}let ue=new V(new ke(_*.17,_*.17,$*.5,14),f);ue.rotation.z=Math.PI/2,ie.add(ue);let me=new V(new ke(_*.085,_*.085,$*.66,10),g);me.rotation.z=Math.PI/2,ie.add(me);let pe=new V(new ke(_*.05,_*.05,$+.16,8),S);pe.rotation.z=Math.PI/2,ie.add(pe);let Se=new ke(_*.085,_*.085,.03,6);for(let ze of[-1,1]){let we=new V(Se,g);we.rotation.z=Math.PI/2,we.position.x=ze*($*.5+.06),ie.add(we)}let Te=new De(.044,_*.36,.034);for(let ze=0;ze<5;ze++){let we=new V(Te,f);we.position.y=_*.28,we.rotation.x=ze/5*Math.PI,ie.add(we)}let be=new De(.028,_*.3,.026);for(let ze=0;ze<5;ze++){let we=new V(be,S);we.position.y=_*.28,we.rotation.x=ze/5*Math.PI+Math.PI/5,ie.add(we)}let Ze=$*.28,xe=new V(new ke(_*.32,_*.32,.012,26),T);xe.rotation.z=Math.PI/2,xe.position.x=Ze,ie.add(xe);let Ne=new V(new pt(_*.325,_*.016,4,26),T);Ne.rotation.y=Math.PI/2,Ne.position.x=Ze,ie.add(Ne);let Ke=new V(new pt(_*.18,_*.026,4,18),f);if(Ke.rotation.y=Math.PI/2,Ke.position.x=Ze,ie.add(Ke),he){let ze=new V(new ke(_*.26,_*.26,.022,20),T);ze.rotation.z=Math.PI/2,ze.position.x=-$*.26,ie.add(ze)}return Hn(ie,{name:"bike-wheel"}),ie},N=L(.43,.27,!0);N.position.set(0,.43,.58),c.add(N),l.push(N);let H=L(.415,.2);H.position.set(0,.415,-.86),c.add(H),l.push(H);let Y=(_,$,he,ie)=>{let Me=ie*.28+.012,Ie=_+he*.24,Ee=$-he*.19;C(new Ce(.06,.13,.09,1,.02),Me,Ie,Ee,.62).material=f,C(new De(.066,.025,.06),Me,Ie+.04,Ee).material=v,C(new ke(.016,.016,.075,8),Me,Ie-.045,Ee+.01,0,0,Math.PI/2).material=g};Y(.43,.58,.43,.27),Y(.415,-.86,.415,.2);let k=C(new De(.075,.11,1.05),-.19,.52,.25),de=C(new De(.075,.11,1.05),.19,.52,.25);k.rotation.x=.09,de.rotation.x=.09,C(new De(.08,.08,.95),-.25,.5,.14),C(new ke(.025,.025,.95,8),-.28,.48,.3,Math.PI/2),C(new ke(.017,.017,.86,6),-.29,.61,.17,Math.PI/2).material=S,C(new Ce(.04,.055,.74,1,.018),-.295,.555,.34).material=S,C(new Ce(.09,.1,.12,1,.02),-.255,.53,.79).material=S;for(let _ of[-1,1])C(new ke(.07,.07,.035,12),_*.235,.525,.22,0,0,Math.PI/2).material=S,C(new De(.04,.045,.16),_*.22,.52,.72).material=S;let F=new V(new Ce(.48,.44,.58,3,.1),p);C(F,0,.7,-.06);for(let _ of[-1,1]){let $=new V(new ke(.16,.18,.06,18),g);C($,_*.265,.7,-.02,0,0,Math.PI/2);let he=new V(new ke(.055,.055,.07,10),f);C(he,_*.305,.7,-.02,0,0,Math.PI/2)}C(new De(.38,.34,.16),0,.86,.33,-.35),C(new De(.1,.58,.12),0,.72,-.5,.28),C(new De(.44,.09,.5),0,.51,-.22);for(let _=0;_<5;_++)C(new De(.52,.018,.36),0,.545+_*.065,-.02).material=x;for(let _ of[-1,1]){for(let[$,he]of[[.56,-.27],[.56,.15],[.84,-.27],[.84,.15]])C(new ke(.02,.02,.04,6),_*.268,$,he,0,0,Math.PI/2).material=g;for(let $=0;$<3;$++){let he=.4+$/3*xi;C(new ke(.016,.016,.03,6),_*.302,.7+Math.cos(he)*.11,-.02+Math.sin(he)*.11,0,0,Math.PI/2).material=g}}C(new ke(.03,.03,.04,8),0,.47,.12).material=g,C(new De(.36,.28,.06),0,.78,-.6,.16);for(let _=0;_<3;_++)C(new De(.3,.03,.02),0,.7+_*.075,-.635,.16).material=v;for(let _=0;_<5;_++)C(new De(.014,.22,.012),-.12+_*.06,.78,-.629,.16).material=S;for(let _ of[-1,1])C(new Ce(.06,.3,.34,1,.025),_*.215,.8,-.55,.16).material=d,C(new De(.012,.06,.2),_*.249,.84,-.55,.16).material=v;let ae=new V(new lt(.35,26,16),d);C(ae,0,1.03,-.22,0,0,0),ae.scale.set(1,.82,1.68),C(new V(new ke(.065,.065,.035,14),f),0,1.327,-.28),C(new pt(.075,.013,5,18),0,1.328,-.28,Math.PI/2),C(new De(.03,.022,.06),.075,1.332,-.28).material=g;for(let _ of[-1,1])C(new De(.018,.06,.74),_*.29,1.03,-.25,.08,0,_*-.22).material=v;ss(c,[new w(0,1.232,-.65),new w(0,1.3,-.45),new w(0,1.322,-.28),new w(0,1.315,-.08),new w(0,1.278,.1),new w(0,1.247,.18)],.02,O,12,5);for(let _ of[-1,1])C(new Ce(.05,.12,.2,1,.022),_*.3,.925,.06).material=O;let X=new V(new Ce(.39,.14,.7,3,.07),m);C(X,0,1.11,.3);let j=new V(new Ce(.32,.21,.52,3,.08),d);C(j,0,1.06,.7,-.1),C(new V(new Ce(.29,.07,.5,2,.03),h),0,.86,.72,.06);for(let _ of[-1,1])C(new De(.01,.045,.62),_*.197,1.105,.3).material=O,C(new De(.012,.07,.16),_*.163,1.058,.78,-.1).material=S;C(new De(.4,.016,.05),0,1.186,.34).material=O,C(new De(.24,.013,.07),0,.956,.88,-.1).material=v,C(new Ce(.31,.09,.055,1,.022),0,1.11,.955).material=S,C(new De(.27,.055,.045),0,1.11,.985).material=M;for(let _ of[-1,1])C(new lt(.035,10,8),_*.32,1.02,.93).material=y,C(new Ce(.06,.06,.07,1,.02),_*.32,1.02,.9).material=z,C(new De(.05,.035,.05),_*.2,.93,.98).material=f,c.add(Vt(new w(_*.27,1.035,.955),new w(_*.31,1.025,.925),.01,S,6));let ce=new Ot({map:$d(),toneMapped:!1,color:new Pe(.92,.92,.92),side:_t}),K=C(new Ce(.39,.2,.022,1,.025),0,.842,.992,-.12);K.material=S;let _e=C(new ut(.34,.17),0,.838,1.015,-.12);_e.material=ce,C(new De(.37,.045,.045),0,.935,.995,.08);for(let _ of[-1,1])C(new ke(.012,.012,.02,6),_*.14,.87,1.025,Math.PI/2).material=g;if(e){let _=$t(16720436,1.4,.6);_.position.set(0,1.1,1.05),c.add(_)}c.add(Vt(new w(.18,.58,.05),new w(.29,.5,.55),.055,f)),c.add(Vt(new w(.29,.5,.55),new w(.33,.56,1),.075,f)),c.add(Vt(new w(.33,.56,1),new w(.335,.575,1.12),.09,g)),c.add(Vt(new w(-.18,.56,.08),new w(-.27,.52,.95),.045,f));let se=C(new Pa(.074,16),.336,.575,1.125,0,0,0);se.material=Lt(132104,.9,.1);{let _=new w(.29,.5,.55),$=new w(.33,.56,1),he=new w(.335,.575,1.12);Li(c,_,$,.12,.083,.011,S,14),Li(c,_,$,.88,.085,.011,S,14),Li(c,$,he,.6,.099,.012,g,14),C(new Ce(.09,.02,.34,1,.01),.372,.645,.77,-.13).material=S;for(let ie of[.65,.89])C(new De(.03,.04,.035),.36,.615,ie).material=S;C(new Ce(.03,.16,.05,1,.012),.315,.68,.86).material=S}for(let _ of[-1,1])C(new ke(.025,.025,.2,8),_*.34,.415,.18,0,0,Math.PI/2),C(new Ce(.045,.15,.13,1,.02),_*.25,.395,.175).material=S,C(new Ce(.02,.1,.16,1,.01),_*.3,.48,.18).material=S,C(new ke(.03,.03,.035,8),_*.442,.415,.18,0,0,Math.PI/2).material=h,c.add(Vt(new w(_*.32,.39,.09),new w(_*.42,.33,.015),.011,g,6)),C(new ke(.018,.018,.055,8),_*.425,.33,.012,0,0,Math.PI/2).material=h;for(let _ of[-1,1]){c.add(Vt(new w(_*.13,1,-.65),new w(_*.13,.44,-.86),.038,g)),c.add(Vt(new w(_*.13,.72,-.75),new w(_*.13,.38,-.87),.052,f));let $=new w(_*.13,1,-.65),he=new w(_*.13,.44,-.86);Li(c,$,he,.33,.054,.014,S,12),Li(c,$,he,.42,.056,.018,h,12),C(new ke(.04,.04,.035,10),_*.13,1.015,-.644).material=g,C(new Ce(.07,.08,.1,1,.02),_*.155,.42,-.86).material=S,C(new ke(.028,.028,.03,8),_*.19,.42,-.86,0,0,Math.PI/2).material=g,c.add(Vt(new w(_*.14,.64,-.79),new w(_*.155,.84,-.61),.011,S,6))}C(new V(new Ce(.32,.08,.58,2,.06),d),0,.86,-.84,.08),C(new De(.2,.012,.06),0,.92,-1.05,.08).material=v,C(new Ce(.34,.05,.11,1,.02),0,.985,-.662,-.36).material=u,C(new Ce(.34,.055,.12,1,.02),0,.815,-.718,-.36).material=u,c.add(Vt(new w(0,.83,-.71),new w(0,.99,-.658),.062,S,12));for(let _ of[-1,1])C(new ke(.017,.017,.045,6),_*.17,.985,-.662,0,0,Math.PI/2).material=g,C(new ke(.017,.017,.045,6),_*.17,.815,-.718,0,0,Math.PI/2).material=g;C(new V(new Ce(.4,.44,.28,3,.1),d),0,1.06,-.82,.22),C(new De(.28,.08,.05),0,1.22,-.93,.25).material=v;let Q=C(new lt(.105,16,10),0,1.02,-1,0,0,0);Q.scale.set(1.1,1,.62),Q.material=b,C(new pt(.113,.018,5,22),0,1.02,-.997).material=S;for(let _ of[-1,1])C(new lt(.026,8,6),_*.207,1.05,-.9).material=y,C(new Ce(.03,.05,.06,1,.012),_*.2,1.05,-.875).material=z;if(e){let _=$t(15202559,1.9,.7);_.position.set(0,1.02,-1.08),c.add(_)}c.add(Vt(new w(-.4,1.28,-.79),new w(.4,1.28,-.79),.025,f));for(let _ of[-1,1])c.add(Vt(new w(_*.28,1.28,-.8),new w(_*.4,1.31,-.79),.036,h)),c.add(Vt(new w(_*.34,1.3,-.8),new w(_*.46,1.42,-.8),.014,f)),C(new V(new Ce(.15,.085,.035,2,.03),u),_*.46,1.45,-.81,0,_*.18,0),C(new ut(.115,.055),_*.46,1.45,-.79,0,0,0).material=B,C(new ke(.034,.034,.04,10),_*.425,1.285,-.79,0,0,Math.PI/2).material=g,c.add(Vt(new w(_*.3,1.285,-.765),new w(_*.43,1.26,-.72),.009,g,6)),C(new lt(.014,6,5),_*.43,1.26,-.72).material=g,C(new Ce(.055,.055,.08,1,.02),_*.3,1.315,-.755).material=S,C(new ke(.03,.03,.035,10),_*.3,1.35,-.755).material=h,C(new lt(.024,6,5),_*.34,1.3,-.8).material=S,c.add(Vt(new w(_*.12,1.12,-.72),new w(_*.17,1.275,-.78),.022,S,8)),ss(c,[new w(_*.29,1.25,-.79),new w(_*.27,1.2,-.87),new w(_*.18,1.14,-.9),new w(_*.12,1.08,-.92)],.007,E,10,4);C(new De(.24,.035,.12),0,1.35,-.78,-.35),C(new De(.18,.012,.075),0,1.376,-.783,-.35).material=xt(6940159,1.6);let te=new Ii({color:7125224,roughness:.08,metalness:.2,transparent:!0,opacity:.26,side:_t,depthWrite:!1});C(new V(new ut(.42,.42),te),0,1.38,-.93,-.38);for(let _ of[-1,1])C(new De(.035,.04,.03),_*.17,1.2,-.87,-.38).material=S;if(C(new De(.36,.045,.85),0,.27,.15).material=P,C(new De(.1,.035,.6),.32,.34,.12).material=P,o){let _=r0("rear"),$=r0("side"),he=new It({map:_,emissiveMap:_,emissive:16777215,emissiveIntensity:.42,roughness:.58,metalness:.1}),ie=new It({map:$,emissiveMap:$,emissive:16777215,emissiveIntensity:.36,roughness:.6,metalness:.1}),Me=[ie,ie,u,u,he,ie],Ie=new De(.82,.74,.72),Ee=new V(Ie,Me);C(Ee,0,1.62,.69,-.02,0,0);for(let D of[-1,1])for(let A of[-1,1]){C(new Ce(.05,.78,.05,1,.02),D*.41,1.62,.69+A*.36).material=u;for(let J of[-1,1])C(new Ce(.075,.075,.075,1,.02),D*.402,1.62+J*.368,.69+A*.352).material=S}C(new Ce(.85,.045,.75,1,.02),0,1.988,.69).material=u;for(let D of[-1,1])C(new ke(.022,.022,.12,8),D*.22,1.995,1.045,0,0,Math.PI/2).material=g,C(new Ce(.05,.1,.03,1,.012),D*.27,1.86,1.052).material=S,C(new De(.06,.035,.018),D*.27,1.86,1.07).material=g,C(new De(.012,.04,.72),D*.421,1.29,.69).material=U;C(new De(.84,.04,.012),0,1.29,1.056).material=U,C(new De(.76,.055,.62),0,1.22,.62);for(let D of[-1,1]){C(new De(.04,.12,.72),D*.3,1.14,.67).material=S,c.add(Vt(new w(D*.3,1.2,.96),new w(D*.24,1.08,.8),.012,S,6));for(let A of[.42,.4+.5])C(new ke(.034,.034,.028,10),D*.32,1.258,A).material=h}C(new De(.82,.045,.04),0,1.25,.98).material=S}else{C(new Ce(.34,.035,.36,1,.015),0,1.02,.82).material=u,C(new De(.12,.025,.012),0,1.04,1.005).material=M;for(let _ of[-1,1])c.add(Vt(new w(_*.14,1.02,.78),new w(_*.2,.98,.62),.01,S,6))}for(let _ of[-1,1])c.add(Vt(new w(_*.17,1.11,.5),new w(_*.19,1.17,.86),.012,S,8));c.add(Vt(new w(-.19,1.17,.86),new w(.19,1.17,.86),.012,S,8));let W=new V(new pt(.48,.04,5,16,Math.PI*.7),u);W.position.set(0,.43,.58),W.rotation.set(.12*Math.PI,Math.PI/2,0),c.add(W),C(new Ce(.28,.045,.09,1,.02),0,.605,.14,.9).material=S;for(let _ of[-1,1])c.add(Vt(new w(_*.14,.6,.16),new w(_*.19,.54,.32),.012,S,6));if(s){let _=Lt(527638,.58,.18),$=Lt(461586,.8,.06),he=Lt(329999,.65,.1),ie=Lt(263948,.55,.16),Me=new It({color:529446,roughness:.2,metalness:.7}),Ie=new Ii({color:397340,roughness:.06,metalness:.7,clearcoat:1}),Ee=new w(0,1.3,.12),D=new w(0,1.8,-.14),A=new w().subVectors(D,Ee),J=A.length();A.normalize();let ue=gr(Ee,D,.225,_,12);c.add(ue);for(let[Se,Te]of[[.38,n],[.62,16777215]]){let be=new V(new pt(.233,.011,5,24),xt(Te,Se>.5?1.1:2.2));be.position.copy(Ee).addScaledVector(A,J*Se),be.quaternion.setFromUnitVectors(Eu,A),c.add(be)}C(new ke(.09,.1,.16,12),0,1.88,-.16).material=_,C(new V(new lt(.235,24,18),Me),0,2.05,-.2).scale.set(.95,1.02,1.05),C(new V(new lt(.238,18,12,Math.PI*.58,Math.PI*.84,Math.PI*.34,Math.PI*.25),Ie),0,2.05,-.2).scale.set(.95,1.02,1.05),C(new De(.24,.032,.022),0,2.075,.036).material=xt(n,2.6),C(new De(.065,.11,.02),.08,2,.076,.25).material=xt(n,1.9),C(new De(.065,.11,.02),-.08,2,.076,.25).material=xt(n,1.9);for(let[Se,Te,be]of[[-.08,2.22,.02],[0,2.235,.06],[.08,2.22,.02]])C(new Ce(.045,.018,.1,1,.009),Se,Te,be,.3).material=x;C(new Ce(.205,.07,.09,1,.025),0,1.9,-.33).material=S;for(let Se of[-1,1])C(new Ce(.052,.085,.1,1,.018),Se*.225,2.01,-.18).material=S;C(new ke(.007,.007,.22,6),.24,2.17,-.17,0,0,.12).material=S,C(new lt(.014,6,5),.253,2.28,-.17).material=v,ss(c,[new w(0,1.33,-.055),new w(0,1.55,-.205),new w(0,1.75,-.295)],.0075,O,10,4),C(new Ce(.105,.085,.05,1,.02),.13,1.43,-.175,.25).material=O;for(let Se of[-1,1]){let Te=new w(Se*.24,1.75,-.1),be=new w(Se*.33,1.52,-.39),Ze=new w(Se*.38,1.29,-.78);c.add(gr(Te,be,.078,_,8)),c.add(gr(be,Ze,.066,_,8));let xe=C(new lt(.07,10,8),Ze.x,Ze.y,Ze.z);xe.material=he,xe.scale.set(1.05,.85,1.25),C(new Ce(.17,.085,.185,1,.035),Se*.235,1.755,-.105,.05,0,Se*.06).material=O,C(new lt(.086,10,8),be.x,be.y,be.z).material=O,Li(c,Te,be,.9,.079,.011,O,10),Li(c,be,Ze,.88,.069,.011,O,10),Li(c,be,Ze,.97,.071,.006,U,12)}for(let Se of[-1,1]){let Te=new w(Se*.16,1.28,.12),be=new w(Se*.32,.93,-.14),Ze=new w(Se*.33,.57,.12);c.add(gr(Te,be,.105,$,8)),c.add(gr(be,Ze,.082,$,8));let xe=C(new V(new Ce(.14,.12,.31,2,.045),ie),Se*.34,.5,.17,.08);xe.rotation.y=Se*.12,C(new lt(.098,10,8),be.x,be.y,be.z).material=$,C(new Ce(.135,.09,.16,1,.03),Se*.32,.945,-.2,.32).material=O,C(new Ce(.15,.032,.33,1,.015),Se*.34,.456,.17,0,Se*.12,0).material=h,C(new Ce(.143,.065,.075,1,.02),Se*.34,.48,.305,0,Se*.12,0).material=O,C(new Ce(.13,.055,.075,1,.02),Se*.34,.48,.045,0,Se*.12,0).material=O}C(new pt(.19,.035,6,20,Math.PI),0,1.83,-.15,.5,0,0).material=_}if(e){let _=new _s(n,18,5.5,2);_.position.set(0,.38,.25),c.add(_);let $=new _s(16720952,10,4.5,2);$.position.set(0,1.12,1.08),c.add($)}if(r){let _=Lt(1779255,.4,.8),$=.44,he=.26,ie=a||0,Me=.43*(1-Math.cos(ie)),Ie=-($*Math.sin(ie)+Me)/Math.cos(ie),Ee=new w(.145,.445,.2),D=new w($,Ie+.022,he);C(new Ce(.075,.12,.11,1,.025),.115,.47,.2).material=S,C(new ke(.034,.034,.095,10),.17,.44,.208,0,0,Math.PI/2).material=_,c.add(Vt(Ee,D,.022,_,8)),c.add(Vt(Ee.clone().lerp(D,.62),D,.015,g,8));for(let A=0;A<5;A++)Li(c,Ee,D,.1+A*.055,.029,.006,g,10);C(new Ce(.13,.03,.2,1,.012),$,Ie+.015,he,0,0,-ie).material=h,C(new De(.1,.012,.16),$,Ie+.036,he,0,0,-ie).material=_,C(new Ce(.035,.03,.07,1,.01),$+.075,Ie+.014,he,0,0,-ie).material=_}return e&&(is(N),is(H)),Hn(c,{name:"bike-static"}),c.name=e?"courier-bike":"parked-bike",c.userData.wheels=l,c.userData.hero=e,c.userData.baseY=.015,c}function Xx(i,e,t){let n=i.userData.baseY??.015;i.position.y=n+Math.sin(t*2.1)*.011+Math.sin(t*5.3)*.004,i.rotation.z=Math.sin(t*1.15)*.006,i.rotation.x=Math.sin(t*.8)*.004;for(let s of i.userData.wheels)s.rotation.x-=e*2.6}function Yx(i){let e=_u({hero:!0,bodyColor:1124422,accent:le.cyan});e.position.set(2,.015,28),i.add(e),E0(i,2,.027,28.05,2.4,4.2,0,.72),E0(i,2,.031,26.65,1.1,1.4,0,.22);let t=[{x:-19.2,z:-.35,rot:1.05,lean:.11,color:2693944,accent:le.pink},{x:-22.7,z:-11.8,rot:2.2,lean:.12,color:1062216,accent:le.cyan},{x:19.45,z:-2,rot:-.85,lean:-.1,color:2824480,accent:le.amber},{x:21.9,z:-15.2,rot:2.55,lean:.11,color:1122108,accent:le.violet}];for(let n of t){let s=_u({hero:!1,rider:!1,deliveryBox:!1,kickstand:!0,kickstandLean:n.lean,bodyColor:n.color,accent:n.accent});s.position.set(n.x,.165,n.z),s.rotation.y=n.rot,s.rotation.z=n.lean,s.scale.setScalar(.94),i.add(s),E0(i,n.x,.172,n.z,1.5,2.5,n.rot,.42)}return wn((n,s)=>Xx(e,n,s)),{hero:e,parked:t}}function Kx(i,e={}){let t=new nt,n=e.radius??i.range(.6,.7),s=e.tint??new Pe(i.pick(Zx)),o=e.clear??!0,r=e.colored??i.chance(.14),a=Lt(1845045,.32,.86),c=Lt(1713717,.36,.84),l=Lt(462873,.76,.08),h=new V(new ke(.012,.012,1.12,6),a);h.position.y=1.6,t.add(h);let f=new nt;f.position.y=2.1,t.add(f);let d=r?new Ii({color:s,roughness:.28,metalness:.05,transparent:!0,opacity:.52,side:_t,depthWrite:!1,clearcoat:.7,clearcoatRoughness:.15}):new Ii({color:13233407,roughness:.05,metalness:.08,transparent:!0,opacity:.2,side:_t,depthWrite:!1,clearcoat:1,clearcoatRoughness:.04,emissive:new Pe(2049384),emissiveIntensity:.55}),u=new lt(n,20,7,0,xi,0,Math.PI/2),p=new V(u,d);p.scale.y=.56,p.renderOrder=4,f.add(p);let g=[],m=8;for(let U=0;U<m;U++){let B=U/m*xi;g.push(0,n*.56,0,Math.cos(B)*n,.005,Math.sin(B)*n)}let v=28;for(let U=0;U<v;U++){let B=U/v*xi,C=(U+1)/v*xi;g.push(Math.cos(B)*n,.004,Math.sin(B)*n,Math.cos(C)*n,.004,Math.sin(C)*n)}let M=new Gr({color:13823999,transparent:!0,opacity:r?.25:.56,depthWrite:!1}),y=new Et;y.setAttribute("position",new tt(g,3)),f.add(new Ea(y,M));let b=n*.56,P=new V(new pt(n,.009,4,40),c);P.rotation.x=Math.PI/2,P.position.y=.006,f.add(P);let S=new lt(.018,6,4);for(let U=0;U<m;U++){let B=U/m*xi,C=[];for(let N=0;N<=5;N++){let H=N/5*(Math.PI/2);C.push(new w(Math.cos(B)*n*Math.sin(H),b*Math.cos(H),Math.sin(B)*n*Math.sin(H)))}ss(f,C,.0055,c,8,4);let L=new V(S,c);L.position.set(Math.cos(B)*n,.006,Math.sin(B)*n),f.add(L)}let R=2.1-.29,T=new V(new ke(.034,.03,.06,12),a);T.position.y=R,t.add(T);let O=new V(new pt(.034,.008,4,14),c);O.rotation.x=Math.PI/2,O.position.y=R+.035,t.add(O);for(let U=0;U<m;U++){let B=U/m*xi,C=new w(Math.cos(B)*n*.46,b*Math.sqrt(1-.46*.46),Math.sin(B)*n*.46),L=new w(0,R-2.1,0);ss(f,[L,C],.0035,c,4,3)}let x=new V(new Pi(.025,.13,8),c);x.position.y=b+.075,f.add(x);for(let U of[2.045,1.83]){let B=new V(new ke(.024,.028,.055,10),a);B.position.y=U,t.add(B)}let E=new V(new ke(.019,.021,.25,12),l);E.position.y=1.12,t.add(E);for(let U of[1.03,1.08,1.13,1.18,1.23]){let B=new V(new pt(.021,.0035,4,12),c);B.rotation.x=Math.PI/2,B.position.y=U,t.add(B)}let z=ss(t,[new w(0,1.04,0),new w(0,.995,.015),new w(0,.96,.065),new w(0,.953,.13),new w(0,.98,.18)],.014,l,12,6);return z.name="umbrella-crook",Hn(t,{name:"umbrella-static"}),t.rotation.z=i.range(-.07,.07),t.rotation.x=i.range(-.04,.04),t.userData.canopyGroup=f,t.userData.baseTilt=t.rotation.z,t}function Jx(i,e={}){let{umbrella:t=e.umbrella??!1,clearUmbrella:n=!0,scale:s=1,longCoat:o=e.longCoat??i.chance(.32),accent:r=e.accent??i.pick([le.cyan,le.pink,le.violet,le.amber]),coatColor:a=e.coatColor??i.pick(qx),hood:c=e.hood??i.chance(.28),backpack:l=e.backpack??i.chance(.35),headColor:h=e.headColor??i.pick([1445903,1905938,986125,2431510])}=e,f=new nt,d=new nt;f.add(d);let u=Lt(a,.78,.08),p=Lt(i.pick([396051,659483,855060]),.84,.04),g=Lt(263949,.55,.14),m=Lt(h,.7,.05),v=xt(r,1.7),M=Lt(329999,.66,.1),y=Lt(725791,.56,.3),b=Lt(7043981,.3,.9),P=Lt(461842,.58,.12),S=Lt(729396,.16,.72),R=.88,T=new nt;T.name="person-body",d.add(T);let O=new V(new Wn(.185,.42,10,6),u);O.position.y=1.22,T.add(O);let x=new V(new lt(.118,10,8),u);if(x.position.set(0,1.7,-.01),T.add(x),c){let te=new V(new lt(.151,14,10,Math.PI*.74,Math.PI*1.52,0,Math.PI*.68),Vx(a));te.position.set(0,1.705,-.035),te.scale.set(.96,1.07,1.02),T.add(te)}T.add(new V(new ke(.062,.07,.13,10),m).translateX(0).translateY(1.54).translateZ(-.01));let E=new V(new pt(.135,.033,6,18),u);E.rotation.x=Math.PI/2,E.position.set(0,1.57,-.004),T.add(E);let z=new V(new Ce(.148,.078,.062,1,.025),P);z.position.set(0,1.665,.078),T.add(z);let U=new V(new Ce(.178,.032,.028,1,.012),S);U.position.set(0,1.724,.103),T.add(U);let B=new V(new De(.105,.012,.012),b);B.position.set(-.012,1.732,.119),T.add(B);let C=new V(new ke(.034,.036,.04,10),b);C.rotation.z=Math.PI/2,C.position.set(.115,1.706,0),T.add(C);let L=new V(new ke(.006,.006,.2,5),b);if(L.position.set(.133,1.815,-.01),L.rotation.z=-.18,T.add(L),o){let te=new V(new ke(.195,.3,.58,10,1),u);te.position.y=.92,T.add(te);let W=new V(new pt(.3,.012,4,22),y);W.rotation.x=Math.PI/2,W.position.y=.64,T.add(W);let _=new V(new pt(.205,.018,5,22),y);_.rotation.x=Math.PI/2,_.position.y=1.185,T.add(_);let $=new V(new Ce(.065,.05,.025,1,.012),b);$.position.set(0,1.185,.206),T.add($),ss(T,[new w(0,1.17,.195),new w(0,.94,.243),new w(0,.68,.297)],.008,y,10,4);for(let he of[-1,1]){let ie=new V(new Ce(.11,.095,.026,1,.02),y);ie.position.set(he*.125,.925,.219),T.add(ie)}}ss(T,[new w(0,1.445,.168),new w(0,1.26,.184),new w(0,1.06,.178)],.0065,y,10,4);let N=new V(new Ce(.022,.045,.018,1,.007),b);N.position.set(0,1.41,.178),T.add(N);for(let te of[-1,1]){let W=new V(new Ce(.098,.022,.018,1,.008),y);W.position.set(te*.092,1.283,.165),W.rotation.z=te*-.1,T.add(W)}let H=new V(new De(.045,.34,.018),v);if(H.position.set(0,1.28,-.205),d.add(H),l){let te=new V(new Ce(.28,.36,.16,2,.045),u);te.position.set(0,1.26,-.28),T.add(te);let W=new V(new pt(.06,.011,4,12,Math.PI),y);W.rotation.x=Math.PI/2,W.position.set(0,1.445,-.28),T.add(W);let _=new V(new Ce(.18,.14,.05,1,.025),y);_.position.set(0,1.175,-.367),T.add(_);let $=new V(new De(.145,.015,.014),b);$.position.set(0,1.222,-.392),T.add($);for(let ie of[-1,1]){let Me=new V(new Ce(.058,.18,.105,1,.024),u);Me.position.set(ie*.157,1.19,-.28),T.add(Me);let Ie=new V(new Ce(.034,.35,.02,1,.009),y);Ie.position.set(ie*.105,1.31,.168),Ie.rotation.x=-.045,T.add(Ie);let Ee=new V(new Ce(.048,.045,.022,1,.01),b);Ee.position.set(ie*.105,1.235,.187),T.add(Ee)}let he=new V(new De(.04,.22,.016),v);he.position.set(0,1.35,-.365),T.add(he)}let Y=new Wn(.057,.42,3,7),k=te=>{let W=new V(new pt(.059,.013,5,14),M);W.rotation.x=Math.PI/2,W.position.y=-.475,te.add(W);let _=new V(new Ce(.09,.115,.08,1,.03),M);_.position.set(0,-.535,.004),te.add(_);let $=new V(new Ce(.027,.055,.035,1,.012),M);return $.position.set(0,-.512,.052),te.add($),Hn(te,{name:"person-arm"}),te},de=new nt;de.position.set(-.245,1.47,0),de.rotation.z=-.1;let F=new V(Y,u);F.position.y=-.27,de.add(F),k(de),d.add(de);let ae=new nt;ae.position.set(.245,1.47,0),ae.rotation.z=.1;let X=new V(Y,u);X.position.y=-.27,ae.add(X),k(ae),d.add(ae);let j=new Wn(.073,.72,3,7),ce=te=>{let W=new nt;W.position.set(te,R,0);let _=new V(j,p);_.position.y=-.435,W.add(_);let $=new V(new ke(.081,.095,.2,10),g);$.position.set(0,-.77,.012),W.add($);let he=new V(new Ce(.15,.085,.265,2,.035),g);he.position.set(0,-.833,.055),W.add(he);let ie=new V(new Ce(.16,.024,.28,1,.01),g);ie.position.set(0,-.868,.055),W.add(ie);let Me=new V(new Ce(.135,.035,.06,1,.015),g);return Me.position.set(0,-.848,.17),W.add(Me),Hn(W,{name:"person-leg"}),d.add(W),W},K=ce(-.11),_e=ce(.11),se=null;if(t){se=Kx(i,{clear:n,colored:e.umbrellaColored,tint:e.umbrellaTint,radius:e.umbrellaRadius}),ae.rotation.x=-.86,ae.rotation.z=-.16,ae.updateMatrix();let te=new w(0,-.535,.004).applyMatrix4(ae.matrix);se.position.set(te.x,0,te.z),se.rotation.x=0,se.rotation.z=0,se.userData.baseTilt=0,d.add(se),de.rotation.x=.05,K.rotation.x=.15,_e.rotation.x=-.15}is(de),is(K),is(_e),se&&is(se),e.mode!=="static"&&!t&&is(ae),Hn(d,{name:"person-body"}),d.scale.setScalar(s*(e.heightScale??1)),d.position.y=0;let Q={root:f,visual:d,leftLeg:K,rightLeg:_e,leftArm:de,rightArm:ae,umbrellaGroup:se,hasUmbrella:t,phase:i.range(0,xi),accent:r};return so(f,1),Q}function jx(i){let e=Yt(77331),t=[],n=new nt;n.name="crowd",i.add(n);let s=c=>{let l=Jx(e,c);return l.root.position.set(c.x,c.y,c.z),c.mode==="static"?l.root.rotation.y=c.rot??0:c.mode==="x"?l.root.rotation.y=c.dir>0?Math.PI/2:-Math.PI/2:c.mode==="z"&&(l.root.rotation.y=c.dir>0?0:Math.PI),n.add(l.root),t.push({...l,...c}),l};s({mode:"x",x:-15.4,y:.03,z:23.4,min:-23,max:16,dir:1,speed:.58,umbrella:!0,scale:1.03,longCoat:!0,accent:le.cyan,clearUmbrella:!0}),s({mode:"x",x:-11,y:.03,z:20.6,min:-23,max:16,dir:1,speed:.46,umbrella:!0,scale:.95,accent:le.pink,clearUmbrella:!0,hood:!0}),s({mode:"x",x:1.6,y:.03,z:7.5,min:-19,max:19,dir:-1,speed:.7,umbrella:!0,scale:1.01,accent:le.violet,backpack:!0}),s({mode:"x",x:-11.4,y:.03,z:5.9,min:-19,max:19,dir:1,speed:.78,umbrella:!0,scale:.93,accent:le.amber}),s({mode:"x",x:8.9,y:.03,z:3.6,min:-19,max:19,dir:-1,speed:.64,umbrella:!1,scale:1,hood:!0,longCoat:!0,accent:le.cyan,backpack:!0}),s({mode:"x",x:14,y:.03,z:8.6,min:-19,max:19,dir:1,speed:.55,umbrella:!0,scale:.98,accent:le.pink,clearUmbrella:!0});let o=[[-24.25,14,-1,.86,!0,1,le.cyan],[-24.75,1,1,.8,!0,.95,le.pink],[-25.15,-9,-1,.72,!1,1.02,le.violet],[-25.55,-21.5,1,.83,!0,.97,le.amber],[-24.45,-31,-1,.9,!0,1,le.cyan],[-25.35,-46,1,.77,!0,.95,le.pink],[-24.95,-57,-1,.86,!1,.98,le.violet],[-25.25,-68,1,.9,!0,.96,le.cyan],[-24.65,-84,-1,.95,!0,1,le.amber]];for(let[c,l,h,f,d,u,p]of o)s({mode:"z",x:c,y:.165,z:l,min:-95,max:26,dir:h,speed:f,umbrella:d,scale:u,accent:p,clearUmbrella:!0});let r=[[23.6,13,1,.82,!0,1,le.cyan],[24.1,2.5,-1,.74,!0,.92,le.pink],[24.55,-11,1,.86,!1,1.03,le.cyan],[23.85,-21,-1,.78,!0,.95,le.violet],[24.3,-32.5,1,.92,!0,.98,le.amber],[24.7,-39.5,-1,.7,!1,.97,le.pink],[24,-56,1,.84,!0,.95,le.cyan]];for(let[c,l,h,f,d,u,p]of r)s({mode:"z",x:c,y:.165,z:l,min:-75,max:24,dir:h,speed:f,umbrella:d,scale:u,accent:p,clearUmbrella:!0});let a=[[-19.75,8.3,.55,!0,1.02,le.cyan],[-20.95,7.35,-.25,!0,.95,le.pink],[21.35,-17.2,2.45,!1,1,le.amber],[20.25,-15.9,2,!0,.94,le.violet],[-22.2,-36,.75,!0,.98,le.cyan],[20.6,-35.4,2.8,!0,.96,le.pink]];for(let[c,l,h,f,d,u]of a)s({mode:"static",x:c,y:.165,z:l,rot:h,umbrella:f,scale:d,accent:u,speed:0,longCoat:e.chance(.5),clearUmbrella:!0,phase:e.range(0,xi)});return wn((c,l)=>{for(let h of t){if(h.mode==="static"){let u=Math.sin(l*1.1+h.phase)*.006;h.visual.position.y=u,h.umbrellaGroup&&(h.umbrellaGroup.rotation.z=h.umbrellaGroup.userData.baseTilt+Math.sin(l*.8+h.phase)*.025),h.leftArm.rotation.x=Math.sin(l*.5+h.phase)*.03;continue}h.mode==="x"?(h.root.position.x+=h.dir*h.speed*c,h.dir>0&&h.root.position.x>h.max&&(h.root.position.x=h.min),h.dir<0&&h.root.position.x<h.min&&(h.root.position.x=h.max)):(h.root.position.z+=h.dir*h.speed*c*.72,h.dir>0&&h.root.position.z>h.max&&(h.root.position.z=h.min),h.dir<0&&h.root.position.z<h.min&&(h.root.position.z=h.max)),h.phase+=c*(h.speed*5.2+.5);let f=Math.sin(h.phase)*.52,d=Math.abs(Math.sin(h.phase))*.028;h.visual.position.y=d,h.hasUmbrella?(h.leftLeg.rotation.x=f,h.rightLeg.rotation.x=-f,h.leftArm.rotation.x=-f*.55,h.umbrellaGroup&&(h.umbrellaGroup.rotation.z=h.umbrellaGroup.userData.baseTilt+Math.sin(h.phase*.55+.4)*.035,h.umbrellaGroup.rotation.x=Math.sin(h.phase*.5)*.025)):(h.leftLeg.rotation.x=f,h.rightLeg.rotation.x=-f,h.leftArm.rotation.x=-f*.75,h.rightArm.rotation.x=f*.75)}}),{root:n,people:t}}function Su(i){let e=new nt;e.name="people",i.add(e);let t=Yx(e),n=jx(e);return{group:e,bikes:t,crowd:n}}var xi,Eu,l_,b0,_0,pl,c_,h_,bu,S0,qx,Zx,Tu=dt(()=>{wt();nl();$i();lo();cl();xi=Math.PI*2,Eu=new w(0,0,1),l_=new w(0,1,0),b0=new Map;_0=new Map;pl=null;c_=new w,h_=new w,bu=new w,S0=new w;qx=[462102,791586,1380377,1839655,2167311,661276,1118488,1514533],Zx=[13626111,12313855,15004927,11858175,15916287,14084607]});function eM(i,e,t){let n=new nt;n.name="rain";let s={uTime:{value:0},uScale:{value:900},uOpacity:{value:1},uWind:{value:new re(-1.6,2.2)}},o=(h,f,d,u,p,g,m,v)=>{let M=Yt(v),y=new Float32Array(h*3),b=new Float32Array(h),P=new Float32Array(h);for(let O=0;O<h;O++)y[O*3]=M.range(-f,f),y[O*3+1]=M.range(0,u),y[O*3+2]=M.range(-d,d),b[O]=M.range(14,25),P[O]=M.range(p,g);let S=new Et;S.setAttribute("position",new Ht(y,3)),S.setAttribute("aSpeed",new Ht(b,1)),S.setAttribute("aSize",new Ht(P,1));let R=new ot({uniforms:{uTime:s.uTime,uScale:s.uScale,uOpacity:{value:m},uWind:{value:new re(-f*.05,d*.03)},uHeight:{value:u},uSlant:{value:.32}},vertexShader:Qx,fragmentShader:$x,transparent:!0,blending:cn,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}),T=new ys(S,R);return T.frustumCulled=!1,T.layers.set(t),T.renderOrder=8,T},r=o(2e3,20,22,36,.5,1.05,.5,9101),a=o(2500,40,42,56,.8,1.6,.25,9102),c=o(1700,80,90,80,1.3,2.6,.1,9103);n.add(r,a,c);let l=new re;return wn((h,f)=>{r.material.uniforms.uTime.value=f,a.material.uniforms.uTime.value=f,c.material.uniforms.uTime.value=f,e.getDrawingBufferSize(l);let d=l.y/(2*Math.tan(eo.degToRad(i.fov*.5)));r.material.uniforms.uScale.value=d,a.material.uniforms.uScale.value=d,c.material.uniforms.uScale.value=d;let u=Math.max(0,i.position.y-4);r.position.set(i.position.x,u,i.position.z),a.position.set(i.position.x,Math.max(0,i.position.y-14),i.position.z),c.position.set(i.position.x,0,i.position.z)}),n}function iM(){let i=Yt(55221),e=[{x:20.75,y:.25,z:-7.55,count:96,rise:10.5,spread:2.2,drift:[-.5,.85]},{x:9.55,y:.06,z:-19.5,count:56,rise:5.4,spread:1.6,drift:[-.2,-.35]},{x:18.45,y:.22,z:-44,count:72,rise:8.5,spread:1.9,drift:[.35,.3]}],t=e.reduce((f,d)=>f+d.count,0),n=new Float32Array(t*3),s=new Float32Array(t*4),o=new Float32Array(t*4),r=0;for(let f of e)for(let d=0;d<f.count;d++)n[r*3]=f.x+i.range(-.45,.45),n[r*3+1]=f.y+i.range(0,.2),n[r*3+2]=f.z+i.range(-.35,.35),s[r*4]=i(),s[r*4+1]=i.range(.035,.072),s[r*4+2]=i.range(.62,1.3),s[r*4+3]=i.range(1.8,f.spread+2.3),o[r*4]=f.drift[0]+i.range(-.6,.6),o[r*4+1]=f.drift[1]+i.range(-.6,.6),o[r*4+2]=f.rise*i.range(.6,1),o[r*4+3]=i.range(.25,1.3),r++;let a=new Et;a.setAttribute("position",new Ht(n,3)),a.setAttribute("aParams",new Ht(s,4)),a.setAttribute("aDrift",new Ht(o,4));let c=new ot({uniforms:{uTime:{value:0},uScale:{value:900},uColor:{value:new Pe(.36,.45,.62)},uOpacity:{value:.34}},vertexShader:tM,fragmentShader:nM,transparent:!0,depthWrite:!1,depthTest:!0,blending:Dn,toneMapped:!1,fog:!1}),l=new ys(a,c);l.frustumCulled=!1,l.renderOrder=7;let h=new re;return wn((f,d)=>{c.uniforms.uTime.value=d}),{points:l,material:c,scaleVec:h}}function sM(){let i=new nt;i.name="ground-haze";let e=[{x:9,y:2.1,z:-20,wx:48,wy:9,color:3046655,opacity:.055,speed:.016,phase:.2},{x:-14,y:1.8,z:-38,wx:52,wy:8,color:3197183,opacity:.05,speed:.021,phase:1.1},{x:18,y:2.4,z:-62,wx:58,wy:10,color:16730312,opacity:.045,speed:.013,phase:2.3},{x:-4,y:3,z:-82,wx:80,wy:12,color:4025599,opacity:.055,speed:.018,phase:3.2},{x:5,y:1.5,z:-8,wx:34,wy:6,color:4955135,opacity:.045,speed:.024,phase:4.4},{x:24,y:1.2,z:-2,wx:26,wy:7,color:16735186,opacity:.04,speed:.02,phase:5.1}],t=[];for(let n of e){let s=$t(n.color,[n.wx,n.wy],n.opacity,{renderOrder:1});s.position.set(n.x,n.y,n.z),s.layers.set(1),i.add(s),t.push({sprite:s,baseX:n.x,baseZ:n.z,speed:n.speed,phase:n.phase,baseOpacity:n.opacity})}return wn((n,s)=>{for(let o of t)o.sprite.position.x=o.baseX+Math.sin(s*o.speed*2+o.phase)*4.2,o.sprite.position.z=o.baseZ+Math.cos(s*o.speed*1.3+o.phase)*2.2,o.sprite.material.opacity=o.baseOpacity*(.84+.16*Math.sin(s*.27+o.phase))}),i}function wu(i,e,t){let n=new nt;n.name="weather",i.add(n);let s=eM(e,t,1);n.add(s);let o=iM();n.add(o.points);let r=sM();n.add(r);let a=new re;return wn(()=>{t.getDrawingBufferSize(a);let c=a.y/(2*Math.tan(eo.degToRad(e.fov*.5)));o.material.uniforms.uScale.value=c}),{group:n,rain:s,steam:o,haze:r}}var Qx,$x,tM,nM,Ru=dt(()=>{wt();$i();Qx=`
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
`,$x=`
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
`;tM=`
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
`,nM=`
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
`});function gl(i,e){let t=Math.sin(i*127.1+e*311.7)*43758.5453123;return t-Math.floor(t)}function aM(i,e){let t=Math.floor(i),n=Math.floor(e),s=i-t,o=e-n,r=s*s*(3-2*s),a=o*o*(3-2*o),c=gl(t,n),l=gl(t+1,n),h=gl(t,n+1),f=gl(t+1,n+1);return ei(ei(c,l,r),ei(h,f,r),a)}function lM(i,e){let t=0,n=.5;for(let s=0;s<4;s++)t+=n*aM(i,e),i=i*2.03+17.1,e=e*2.03+9.2,n*=.5;return t}function hM(i){let e=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/e,i[1]/e,i[2]/e]}function fM(i){let e=Au[i],t=e.sun?{...e.sun,direction:hM(e.sun.direction)}:null,n=new Float32Array(ho*vl*4);for(let s=0;s<vl;s++){let r=((s+.5)/vl-.5)*Math.PI,a=Math.sin(r),c=Math.max(0,Math.cos(r));for(let l=0;l<ho;l++){let f=((l+.5)/ho-.5)*Math.PI*2,d=c*Math.cos(f),u=c*Math.sin(f),p,g,m;if(a>=0){let S=T0(0,.26,a),R=T0(.28,.9,a);p=ei(ei(e.horizon[0],e.mid[0],S),e.zenith[0],R),g=ei(ei(e.horizon[1],e.mid[1],S),e.zenith[1],R),m=ei(ei(e.horizon[2],e.mid[2],S),e.zenith[2],R)}else{let S=T0(0,.5,-a);p=ei(e.horizon[0],e.ground[0],S),g=ei(e.horizon[1],e.ground[1],S),m=ei(e.horizon[2],e.ground[2],S)}let v=lM(f*1.45+e.seed,r*2.25+e.seed*.4),M=1-e.cloudContrast*.5+e.cloudContrast*v;p*=M,g*=M,m*=M;let y=ml(r,.105)*.7+ml(r,.2)*.3;if(p+=e.haze[0]*y,g+=e.haze[1]*y,m+=e.haze[2]*y,t){let S=d*t.direction[0]+a*t.direction[1]+u*t.direction[2],R=Math.max(S,0),T=Math.pow(R,t.power)*t.glow,O=Math.pow(R,t.glowPower)*.25,x=T+O;p+=t.color[0]*x,g+=t.color[1]*x,m+=t.color[2]*x}let b=a<0?.45:1;for(let S of cM){let R=oM(f-S.lon),T=ml(R,S.lonWidth),O=ml(r-S.lat,S.latHeight*.52),x=T*O*e.neonScale*b;p+=S.color[0]*x,g+=S.color[1]*x,m+=S.color[2]*x}let P=(s*ho+l)*4;n[P]=Math.max(0,p),n[P+1]=Math.max(0,g),n[P+2]=Math.max(0,m),n[P+3]=1}}return n}function Cu(i){let e=new or(i),t={},n={},s=[];for(let o of Object.keys(Au)){let r=fM(o),a=new qi(r,ho,vl,Cn,oi);a.mapping=Or,a.colorSpace=mi,a.magFilter=ln,a.minFilter=ln,a.wrapS=Tn,a.wrapT=Kn,a.generateMipmaps=!1,a.flipY=!1,a.needsUpdate=!0,s.push(a);let c=e.fromEquirectangular(a);t[o]=c,n[o]=c.texture}e.dispose();for(let o of s)o.dispose();return{textures:n,targets:t}}var ho,vl,rM,ei,T0,oM,ml,cM,Au,Pu=dt(()=>{wt();ho=512,vl=256,rM=i=>Math.max(0,Math.min(1,i)),ei=(i,e,t)=>i+(e-i)*t,T0=(i,e,t)=>{let n=rM((t-i)/(e-i));return n*n*(3-2*n)},oM=i=>Math.atan2(Math.sin(i),Math.cos(i)),ml=(i,e)=>Math.exp(-(i*i)/(e*e));cM=[{lon:-.95,lat:.19,lonWidth:.2,latHeight:.3,color:[.2,1.15,1.55]},{lon:.78,lat:.19,lonWidth:.18,latHeight:.3,color:[1.4,.28,.95]},{lon:2.2,lat:.11,lonWidth:.24,latHeight:.24,color:[1.35,.58,.22]},{lon:-2.25,lat:.13,lonWidth:.2,latHeight:.28,color:[.72,.46,1.35]},{lon:3.02,lat:.16,lonWidth:.24,latHeight:.3,color:[.28,1.05,1.32]},{lon:-.18,lat:.26,lonWidth:.13,latHeight:.22,color:[1.12,.28,.72]}],Au={night:{zenith:[.008,.015,.045],mid:[.022,.04,.09],horizon:[.07,.1,.16],ground:[.006,.008,.012],haze:[.1,.075,.13],cloudContrast:.34,neonScale:.95,sun:null,seed:1.7},day:{zenith:[.13,.2,.32],mid:[.35,.45,.58],horizon:[.78,.84,.88],ground:[.1,.11,.12],haze:[.28,.25,.22],cloudContrast:.46,neonScale:.025,sun:{direction:[-.36,.64,.68],color:[4.6,4.2,3.5],power:38,glow:.22,glowPower:4},seed:3.1},dusk:{zenith:[.018,.02,.06],mid:[.12,.07,.16],horizon:[.5,.22,.2],ground:[.02,.015,.02],haze:[.36,.16,.1],cloudContrast:.4,neonScale:.65,sun:{direction:[.73,.055,.3],color:[3.2,1.45,.8],power:30,glow:.24,glowPower:3},seed:2.2}}});function Iu({renderer:i,scene:e,sky:t,lights:n,bloomPass:s,initial:o="night"}){if(!i||!e||!t||!n?.hemi||!n?.key||!n?.fill)throw new Error("createTimeOfDaySystem: missing renderer, scene, sky or city lights");let r=[];e.traverse(u=>{u.isPointLight&&r.push({light:u,baseIntensity:u.intensity})});let a=Cu(i),c={mode:fo[o]?o:"night"};function l(u){let p=fo[u];if(!p)throw new Error(`Unknown time mode: ${u}`);i.toneMappingExposure=p.exposure,i.setClearColor(p.clearColor,1),e.environment=a.textures[u],e.environmentIntensity=p.environmentIntensity,e.fog&&(e.fog.color.setHex(p.fogColor),e.fog.density=p.fogDensity),n.hemi.color.setHex(p.hemi.sky),n.hemi.groundColor.setHex(p.hemi.ground),n.hemi.intensity=p.hemi.intensity,n.key.color.setHex(p.key.color),n.key.intensity=p.key.intensity,n.key.position.set(...p.key.position),n.fill.color.setHex(p.fill.color),n.fill.intensity=p.fill.intensity,n.fill.position.set(...p.fill.position);for(let g of r)g.light.intensity=g.baseIntensity*p.pointScale;return t?.material?.uniforms?.uMode&&(t.material.uniforms.uMode.value=p.skyMode),s&&(s.strength=p.bloom.strength,s.radius=p.bloom.radius,s.threshold=p.bloom.threshold),c.mode=u,p}function h(){let u=fo[c.mode],p=As.indexOf(c.mode),g=As[(p+1)%As.length];return{mode:u.id,config:u,next:fo[g]}}function f(u){return l(u),h()}function d(){let u=As.indexOf(c.mode),p=As[(u+1)%As.length];return f(p)}return l(c.mode),{modes:fo,order:As,getMode:()=>c.mode,getSnapshot:h,setMode:f,cycle:d,applyMode:l,environment:a,pointLights:r.map(u=>u.light),helpers:{clamp:dM}}}var fo,As,dM,Du=dt(()=>{Pu();fo={night:{id:"night",label:"\u591C\u665A",period:"NIGHT CITY",clock:"23:48",skyMode:0,exposure:1.12,clearColor:198158,fogColor:463402,fogDensity:.0043,environmentIntensity:.5,hemi:{sky:3233448,ground:263694,intensity:.62},key:{color:5076223,intensity:1.12,position:[-40,90,50]},fill:{color:16732078,intensity:.36,position:[60,40,-40]},pointScale:.9,bloom:{strength:.16,radius:.35,threshold:.85}},day:{id:"day",label:"\u767D\u5929",period:"DAY CITY",clock:"11:20",skyMode:2,exposure:1.08,clearColor:7175821,fogColor:8031132,fogDensity:.0026,environmentIntensity:.95,hemi:{sky:12767974,ground:3818059,intensity:.36},key:{color:16773338,intensity:1.85,position:[-40,90,50]},fill:{color:9155796,intensity:.2,position:[60,40,-40]},pointScale:.55,bloom:{strength:.16,radius:.35,threshold:.85}},dusk:{id:"dusk",label:"\u9EC4\u660F",period:"DUSK CITY",clock:"18:42",skyMode:1,exposure:1.06,clearColor:1709089,fogColor:3877691,fogDensity:.0034,environmentIntensity:.74,hemi:{sky:10192568,ground:1708569,intensity:.45},key:{color:16753515,intensity:1.3,position:[-55,65,30]},fill:{color:7110143,intensity:.24,position:[60,40,-40]},pointScale:.78,bloom:{strength:.16,radius:.35,threshold:.85}}},As=["night","day","dusk"],dM=(i,e,t)=>Math.max(e,Math.min(t,i))});function uM(i){let e=i.capabilities.maxTextureSize||2048,t=window.matchMedia?.("(pointer: coarse)")?.matches??!1,n=Math.min(window.innerWidth,window.innerHeight)<=620,s=t||n?2048:4096;for(;s>e;)s>>=1;return Math.max(512,s)}function pM(i){let e=Array.isArray(i)?i:[i];if(!e.length)return{lit:!1,opaque:!1,hasStandard:!1};let t=e.some(s=>s&&(s.isMeshStandardMaterial||s.isMeshPhysicalMaterial)),n=e.every(s=>s&&!s.transparent&&!s.isShaderMaterial&&(s.opacity===void 0||s.opacity>=.98));return{lit:t&&n,opaque:n,hasStandard:t}}function Lu({renderer:i,scene:e,sky:t,keyLight:n,city:s}){i.shadowMap.enabled=!0,i.shadowMap.type=Ph,i.shadowMap.autoUpdate=!0;let o=new Set;s?.materials?.pavementMat&&o.add(s.materials.pavementMat);let r=0,a=0;e.traverse(u=>{if(!u.isMesh||u===t?.mesh)return;let p=Array.isArray(u.material)?u.material:[u.material];pM(p).lit&&(u.receiveShadow=!0,a++,p.some(m=>o.has(m))||(u.castShadow=!0,r++))}),n.target&&!n.target.parent&&e.add(n.target),n.target.position.set(0,0,-30),n.target.updateMatrixWorld(),n.castShadow=!0;let c=uM(i);n.shadow.mapSize.set(c,c);let l=n.shadow.camera;l.left=-78,l.right=78,l.top=78,l.bottom=-78,l.near=1,l.far=320,l.updateProjectionMatrix(),n.shadow.bias=-35e-5,n.shadow.normalBias=.055,n.shadow.radius=3;let h=c,f=c;function d(u){let p=u<=0?h:Math.min(h,u===1?2048:1024);return p===f||(f=p,n.shadow.mapSize.set(p,p),n.shadow.map&&(n.shadow.map.dispose(),n.shadow.map=null)),f}return{get mapSize(){return f},baseMapSize:h,casters:r,receivers:a,cameraBounds:{left:-78,right:78,top:78,bottom:-78,near:1,far:320},bias:n.shadow.bias,normalBias:n.shadow.normalBias,type:"PCFSoftShadowMap",setQuality:d}}var Nu=dt(()=>{wt()});function Uu(i=5){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=mM(e),n=t.length,s=new Uint8Array(n*4);for(let r=0;r<n;++r){let a=t[r],c=2*Math.PI*a/n,l=new w(Math.cos(c),Math.sin(c),0).normalize();s[r*4]=(l.x*.5+.5)*255,s[r*4+1]=(l.y*.5+.5)*255,s[r*4+2]=127,s[r*4+3]=255}let o=new qi(s,e,e);return o.wrapS=Tn,o.wrapT=Tn,o.needsUpdate=!0,o}function mM(i){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0),s=Math.floor(e/2),o=e-1;for(let r=1;r<=t;){if(s===-1&&o===e?(o=e-2,s=0):(o===e&&(o=0),s<0&&(s=e-1)),n[s*e+o]!==0){o-=2,s++;continue}else n[s*e+o]=r++;o++,s--}return n}var uo,po,yl,Ou=dt(()=>{wt();uo={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new re},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Je},cameraProjectionMatrixInverse:{value:new Je},cameraWorldMatrix:{value:new Je},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new w(-1,-1,-1)},sceneBoxMax:{value:new w(1,1,1)}},vertexShader:`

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
		}`},po={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},yl={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`}});function w0(i,e,t){let n=gM(i,e,t),s="vec3[SAMPLES](";for(let o=0;o<i;o++){let r=n[o];s+=`vec3(${r.x}, ${r.y}, ${r.z})${o<i-1?",":")"}`}return s}function gM(i,e,t){let n=[];for(let s=0;s<i;s++){let o=2*Math.PI*e*s/i,r=Math.pow(s/(i-1),t);n.push(new w(Math.cos(o),Math.sin(o),r))}return n}var mo,zu=dt(()=>{wt();mo={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:w0(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new re},cameraProjectionMatrixInverse:{value:new Je},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`}});var xl,Hu=dt(()=>{xl=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(e,t,n){return e[0]*t+e[1]*n}dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}dot4(e,t,n,s,o){return e[0]*t+e[1]*n+e[2]*s+e[3]*o}noise(e,t){let n,s,o,r=.5*(Math.sqrt(3)-1),a=(e+t)*r,c=Math.floor(e+a),l=Math.floor(t+a),h=(3-Math.sqrt(3))/6,f=(c+l)*h,d=c-f,u=l-f,p=e-d,g=t-u,m,v;p>g?(m=1,v=0):(m=0,v=1);let M=p-m+h,y=g-v+h,b=p-1+2*h,P=g-1+2*h,S=c&255,R=l&255,T=this.perm[S+this.perm[R]]%12,O=this.perm[S+m+this.perm[R+v]]%12,x=this.perm[S+1+this.perm[R+1]]%12,E=.5-p*p-g*g;E<0?n=0:(E*=E,n=E*E*this.dot(this.grad3[T],p,g));let z=.5-M*M-y*y;z<0?s=0:(z*=z,s=z*z*this.dot(this.grad3[O],M,y));let U=.5-b*b-P*P;return U<0?o=0:(U*=U,o=U*U*this.dot(this.grad3[x],b,P)),70*(n+s+o)}noise3d(e,t,n){let s,o,r,a,l=(e+t+n)*.3333333333333333,h=Math.floor(e+l),f=Math.floor(t+l),d=Math.floor(n+l),u=1/6,p=(h+f+d)*u,g=h-p,m=f-p,v=d-p,M=e-g,y=t-m,b=n-v,P,S,R,T,O,x;M>=y?y>=b?(P=1,S=0,R=0,T=1,O=1,x=0):M>=b?(P=1,S=0,R=0,T=1,O=0,x=1):(P=0,S=0,R=1,T=1,O=0,x=1):y<b?(P=0,S=0,R=1,T=0,O=1,x=1):M<b?(P=0,S=1,R=0,T=0,O=1,x=1):(P=0,S=1,R=0,T=1,O=1,x=0);let E=M-P+u,z=y-S+u,U=b-R+u,B=M-T+2*u,C=y-O+2*u,L=b-x+2*u,N=M-1+3*u,H=y-1+3*u,Y=b-1+3*u,k=h&255,de=f&255,F=d&255,ae=this.perm[k+this.perm[de+this.perm[F]]]%12,X=this.perm[k+P+this.perm[de+S+this.perm[F+R]]]%12,j=this.perm[k+T+this.perm[de+O+this.perm[F+x]]]%12,ce=this.perm[k+1+this.perm[de+1+this.perm[F+1]]]%12,K=.6-M*M-y*y-b*b;K<0?s=0:(K*=K,s=K*K*this.dot3(this.grad3[ae],M,y,b));let _e=.6-E*E-z*z-U*U;_e<0?o=0:(_e*=_e,o=_e*_e*this.dot3(this.grad3[X],E,z,U));let se=.6-B*B-C*C-L*L;se<0?r=0:(se*=se,r=se*se*this.dot3(this.grad3[j],B,C,L));let Q=.6-N*N-H*H-Y*Y;return Q<0?a=0:(Q*=Q,a=Q*Q*this.dot3(this.grad3[ce],N,H,Y)),32*(s+o+r+a)}noise4d(e,t,n,s){let o=this.grad4,r=this.simplex,a=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20,h,f,d,u,p,g=(e+t+n+s)*c,m=Math.floor(e+g),v=Math.floor(t+g),M=Math.floor(n+g),y=Math.floor(s+g),b=(m+v+M+y)*l,P=m-b,S=v-b,R=M-b,T=y-b,O=e-P,x=t-S,E=n-R,z=s-T,U=O>x?32:0,B=O>E?16:0,C=x>E?8:0,L=O>z?4:0,N=x>z?2:0,H=E>z?1:0,Y=U+B+C+L+N+H,k=r[Y][0]>=3?1:0,de=r[Y][1]>=3?1:0,F=r[Y][2]>=3?1:0,ae=r[Y][3]>=3?1:0,X=r[Y][0]>=2?1:0,j=r[Y][1]>=2?1:0,ce=r[Y][2]>=2?1:0,K=r[Y][3]>=2?1:0,_e=r[Y][0]>=1?1:0,se=r[Y][1]>=1?1:0,Q=r[Y][2]>=1?1:0,te=r[Y][3]>=1?1:0,W=O-k+l,_=x-de+l,$=E-F+l,he=z-ae+l,ie=O-X+2*l,Me=x-j+2*l,Ie=E-ce+2*l,Ee=z-K+2*l,D=O-_e+3*l,A=x-se+3*l,J=E-Q+3*l,ue=z-te+3*l,me=O-1+4*l,pe=x-1+4*l,Se=E-1+4*l,Te=z-1+4*l,be=m&255,Ze=v&255,xe=M&255,Ne=y&255,Ke=a[be+a[Ze+a[xe+a[Ne]]]]%32,ze=a[be+k+a[Ze+de+a[xe+F+a[Ne+ae]]]]%32,we=a[be+X+a[Ze+j+a[xe+ce+a[Ne+K]]]]%32,it=a[be+_e+a[Ze+se+a[xe+Q+a[Ne+te]]]]%32,$e=a[be+1+a[Ze+1+a[xe+1+a[Ne+1]]]]%32,mt=.6-O*O-x*x-E*E-z*z;mt<0?h=0:(mt*=mt,h=mt*mt*this.dot4(o[Ke],O,x,E,z));let G=.6-W*W-_*_-$*$-he*he;G<0?f=0:(G*=G,f=G*G*this.dot4(o[ze],W,_,$,he));let Oe=.6-ie*ie-Me*Me-Ie*Ie-Ee*Ee;Oe<0?d=0:(Oe*=Oe,d=Oe*Oe*this.dot4(o[we],ie,Me,Ie,Ee));let oe=.6-D*D-A*A-J*J-ue*ue;oe<0?u=0:(oe*=oe,u=oe*oe*this.dot4(o[it],D,A,J,ue));let ge=.6-me*me-pe*pe-Se*Se-Te*Te;return ge<0?p=0:(ge*=ge,p=ge*ge*this.dot4(o[$e],me,pe,Se,Te)),27*(h+f+d+u+p)}}});var xr,Bu=dt(()=>{wt();ji();Ou();zu();Ya();Hu();xr=class i extends vn{constructor(e,t,n,s,o,r,a){super(),this.width=n!==void 0?n:512,this.height=s!==void 0?s:512,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Uu(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new Ut(this.width,this.height,{type:Xt}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new ot({defines:Object.assign({},uo.defines),uniforms:Qt.clone(uo.uniforms),vertexShader:uo.vertexShader,fragmentShader:uo.fragmentShader,blending:en,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new La,this.normalMaterial.blending=en,this.pdMaterial=new ot({defines:Object.assign({},mo.defines),uniforms:Qt.clone(mo.uniforms),vertexShader:mo.vertexShader,fragmentShader:mo.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new ot({defines:Object.assign({},po.defines),uniforms:Qt.clone(po.uniforms),vertexShader:po.vertexShader,fragmentShader:po.fragmentShader,blending:en}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new ot({uniforms:Qt.clone(Ji.uniforms),vertexShader:Ji.vertexShader,fragmentShader:Ji.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Ba,blendDst:fr,blendEquation:Zn,blendSrcAlpha:Ha,blendDstAlpha:fr,blendEquationAlpha:Zn}),this.blendMaterial=new ot({uniforms:Qt.clone(yl.uniforms),vertexShader:yl.vertexShader,fragmentShader:yl.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Ih,blendSrc:Ba,blendDst:fr,blendEquation:Zn,blendSrcAlpha:Ha,blendDstAlpha:fr,blendEquationAlpha:Zn}),this.fsQuad=new Qn(null),this.originalClearColor=new Pe,this.setGBuffer(o?o.depthTexture:void 0,o?o.normalTexture:void 0),r!==void 0&&this.updateGtaoMaterial(r),a!==void 0&&this.updatePdMaterial(a)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new ar,this.depthTexture.format=Yi,this.depthTexture.type=Xi,this.normalRenderTarget=new Ut(this.width,this.height,{minFilter:jt,magFilter:jt,type:Xt,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=w0(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=en,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=en,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=en,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=en,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=en,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(e,t,n,s,o){e.getClearColor(this.originalClearColor);let r=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(o||0),e.clear()),this.fsQuad.material=t,this.fsQuad.render(e),e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(r)}renderOverride(e,t,n,s,o){e.getClearColor(this.originalClearColor);let r=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,o=t.clearAlpha||o,s!=null&&(e.setClearColor(s),e.setClearAlpha(o||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(r)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){t.set(n,n.visible),(n.isPoints||n.isLine)&&(n.visible=!1)})}restoreVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){let s=t.get(n);n.visible=s}),t.clear()}generateNoise(e=64){let t=new xl,n=e*e*4,s=new Uint8Array(n);for(let r=0;r<e;r++)for(let a=0;a<e;a++){let c=r,l=a;s[(r*e+a)*4]=(t.noise(c,l)*.5+.5)*255,s[(r*e+a)*4+1]=(t.noise(c+e,l)*.5+.5)*255,s[(r*e+a)*4+2]=(t.noise(c,l+e)*.5+.5)*255,s[(r*e+a)*4+3]=(t.noise(c+e,l+e)*.5+.5)*255}let o=new qi(s,e,e,Cn,ai);return o.wrapS=Tn,o.wrapT=Tn,o.needsUpdate=!0,o}};xr.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5}});function Fu({scene:i,camera:e,sky:t,width:n,height:s}){let o=new xr(i,e,n,s,void 0,{radius:.35,distanceExponent:1,thickness:1,distanceFallOff:1,scale:1,samples:16,screenSpaceRadius:!1});o.output=xr.OUTPUT.Default,o.blendIntensity=.85;let r=o.overrideVisibility.bind(o);o.overrideVisibility=function(){r(),i.traverse(f=>{if(f===t?.mesh){f.visible=!1;return}if(f.isPoints||f.isLine||f.isSprite){f.visible=!1;return}if(!f.isMesh)return;(Array.isArray(f.material)?f.material:[f.material]).some(u=>u&&(u.transparent||u.depthWrite===!1||u.blending!==Dn||u.isShaderMaterial))&&(f.visible=!1)})};let a=o.render.bind(o);o.render=function(f,d,u,p,g){let m=f.shadowMap.autoUpdate;f.shadowMap.autoUpdate=!1;try{return a(f,d,u,p,g)}finally{f.shadowMap.autoUpdate=m}};let c=16,l=-1;return o.setQuality=function(f){let d=Math.max(0,Math.min(2,f));if(d===l)return;if(l=d,d>=2){o.enabled=!1;return}o.enabled=!0;let u=d===1?8:c;o.gtaoMaterial.defines.SAMPLES!==u&&o.updateGtaoMaterial({samples:u})},o}var ku=dt(()=>{wt();Bu()});var _M=ip(()=>{wt();_d();Ed();Sd();Rd();$h();Pd();Id();$i();Ud();uu();Mu();Tu();Ru();lo();cl();Du();Nu();ku();var un=document.getElementById("stage"),Ju=document.getElementById("loading"),Gu=document.getElementById("loader-step"),Vu=document.getElementById("loader-pct"),Xn=document.getElementById("about"),vM=document.getElementById("hint"),Ml=document.getElementById("view-tag-text"),Wu=[...document.querySelectorAll(".preset-btn")],go=document.getElementById("btn-time"),Xu=document.getElementById("time-label"),Yu=document.getElementById("period-label"),qu=document.getElementById("clock-label"),yM={street:{position:new w(.2,2.55,36),target:new w(1.2,12.2,-62),tag:"CAM_01 \xB7 STREET LEVEL"},skyline:{position:new w(18,13.5,9),target:new w(8,23,-98),tag:"CAM_02 \xB7 TOWER SKYLINE"},aerial:{position:new w(-42,60,48),target:new w(2,17,-72),tag:"CAM_03 \xB7 AERIAL OVERVIEW"}},xM={position:new w(.6,3,48),target:new w(.9,14,-62),tag:"CAM_01 \xB7 STREET LEVEL"};function ju(i){return i<.8}function Zu(i,e){let t=yM[i];if(!t||!ju(e))return t;if(i==="street")return xM;let n=i==="aerial"?1.14:1.28;return{position:t.target.clone().add(t.position.clone().sub(t.target).multiplyScalar(n)),target:t.target.clone(),tag:t.tag}}function Ku(i){return ju(i)?67:59}var MM={name:"CinemaGradeShader",uniforms:{tDiffuse:{value:null},uTime:{value:0},uResolution:{value:new re(1,1)},uAberration:{value:.001},uGrain:{value:.026},uVignette:{value:.3}},vertexShader:`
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
  `};function Cs(i,e){Gu&&(Gu.textContent=i),Vu&&(Vu.textContent=String(e).padStart(2,"0")),Ju?.style.setProperty("--load-progress",`${e}%`)}function Ps(){return new Promise(i=>requestAnimationFrame(()=>i()))}function Qu(i){console.error("[neon-rain]",i);let e=document.getElementById("webgl-error");e&&(e.hidden=!1),Ju?.classList.add("is-hidden"),document.body.classList.add("is-ready")}async function bM(){if(!un)throw new Error("Missing #stage");if(!window.WebGL2RenderingContext)throw new Error("WebGL 2 is not available in this browser.");let i=un.clientWidth||window.innerWidth,e=un.clientHeight||window.innerHeight,t=Math.min(window.screen.width,window.screen.height)<760,n=Math.min(window.devicePixelRatio||1,t?1.2:1.35),s=document.createElement("canvas");s.setAttribute("aria-hidden","true"),un.appendChild(s);let o=new ga({canvas:s,antialias:!1,alpha:!1,stencil:!1,depth:!0,powerPreference:"high-performance"});o.setPixelRatio(n),o.setSize(i,e,!1),o.outputColorSpace=En,o.toneMapping=$r,o.toneMappingExposure=.98,o.setClearColor(198158,1),Wd(Math.min(8,o.capabilities.getMaxAnisotropy())),s.addEventListener("webglcontextlost",Q=>{Q.preventDefault(),Qu(new Error("WebGL context lost"))});let r=new ya;r.name="NeonRainCity",r.fog=new va(463402,.0043);let a=i/e,c=Zu("street",a),l=new an(Ku(a),a,.12,1e3);l.position.copy(c.position),l.layers.enable(1),l.lookAt(c.target);let h=new Xa(l,s);h.target.copy(c.target),h.enableDamping=!0,h.dampingFactor=.058,h.rotateSpeed=.5,h.zoomSpeed=.82,h.panSpeed=.65,h.screenSpacePanning=!0,h.minDistance=6.5,h.maxDistance=185,h.minPolarAngle=.16,h.maxPolarAngle=Math.PI*.57,h.update();let f=new Ut(i*n,e*n,{type:Xt,samples:4}),d=new Za(o,f);d.setPixelRatio(n),d.setSize(i,e);let u=new Ka(r,l);d.addPass(u);let p=new pr(new re(i,e),.4,.56,.74);d.addPass(p);let g=new ur(MM);g.uniforms.uResolution.value.set(i*n,e*n),d.addPass(g),d.addPass(new Ja);let m=new $a(i,e);d.addPass(m),Cs("IGNITING SKY DOME",10),await Ps();let v=Nd(r);Cs("COMPILING NEON GRID",24),await Ps();let M=du(r,r.fog),y=Hn(M.group,{name:"city-static"});Cs("ROUTING TRANSIT LINES",46),await Ps();let b=xu(r);Cs("WAKING THE NIGHT WALKERS",65),await Ps();let P=Su(r);Cs("LETTING IT RAIN",84),await Ps();let S=wu(r,l,o);Cs("FINALIZING EXPOSURE",95),await Ps();let R=Fu({scene:r,camera:l,sky:v,width:i,height:e});d.insertPass(R,1);let T=Lu({renderer:o,scene:r,sky:v,keyLight:M.lights.key,city:M}),O=Iu({renderer:o,scene:r,sky:v,lights:M.lights,bloomPass:p,initial:"night"}),x=()=>{let{mode:Q,config:te,next:W}=O.getSnapshot();return go&&(go.dataset.mode=te.id,go.setAttribute("aria-label",`\u5207\u6362\u65F6\u6BB5\uFF0C\u5F53\u524D${te.label}`),go.title=`\u5207\u6362\u65F6\u6BB5\uFF1A${te.label} \u2192 ${W.label}`),Xu&&(Xu.textContent=te.label),Yu&&(Yu.textContent=te.period),qu&&(qu.textContent=te.clock),document.body.dataset.time=te.id,Q},E=()=>{O.cycle(),x()};x(),go?.addEventListener("click",E);let z=()=>{let Q=un.clientWidth||window.innerWidth,te=un.clientHeight||window.innerHeight;l.aspect=Q/te,l.fov=Ku(l.aspect),l.updateProjectionMatrix(),o.setPixelRatio(K),o.setSize(Q,te,!1),d.setSize(Q,te),g.uniforms.uResolution.value.set(Q*K,te*K),p.setSize(Q,te)},U=0;window.addEventListener("resize",()=>{window.clearTimeout(U),U=window.setTimeout(z,80)}),typeof ResizeObserver<"u"&&new ResizeObserver(()=>{window.clearTimeout(U),U=window.setTimeout(z,80)}).observe(un);let B=null,C=!1,L=Q=>{let te=l.position,W=.72,_=M.collisionBoxes;for(let $=0;$<_.length;$++){let he=_[$];te.x>he.minX&&te.x<he.maxX&&te.z>he.minZ&&te.z<he.maxZ&&he.top>W&&(W=he.top)}te.y<W&&(te.y+=(W-te.y)*(1-Math.exp(-Q*9)),W-te.y<.025&&(te.y=W),l.lookAt(h.target))},N=()=>{C||(C=!0,vM?.classList.add("is-hidden"))};window.setTimeout(N,9e3);let H=Q=>{for(let te of Wu)te.classList.toggle("is-active",te.dataset.view===Q)},Y=(Q,te=1.9)=>{let W=Zu(Q,(un.clientWidth||window.innerWidth)/(un.clientHeight||window.innerHeight));W&&(B={elapsed:0,duration:te,fromPos:l.position.clone(),toPos:W.position.clone(),fromTarget:h.target.clone(),toTarget:W.target.clone()},h.enabled=!1,H(Q),Ml&&(Ml.textContent=W.tag),N())};for(let Q of Wu)Q.addEventListener("click",()=>Y(Q.dataset.view));document.getElementById("btn-reset")?.addEventListener("click",()=>Y("street",1.7));let k=()=>{let Q=document.getElementById("btn-fullscreen");if(!Q)return;let te=!!document.fullscreenElement;Q.setAttribute("aria-label",te?"\u9000\u51FA\u5168\u5C4F":"\u5207\u6362\u5168\u5C4F"),Q.setAttribute("title",te?"\u9000\u51FA\u5168\u5C4F":"\u5207\u6362\u5168\u5C4F")};document.getElementById("btn-fullscreen")?.addEventListener("click",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch(Q){console.warn("[neon-rain] fullscreen unavailable",Q)}}),document.addEventListener("fullscreenchange",k),document.getElementById("btn-info")?.addEventListener("click",()=>{Xn&&(typeof Xn.showModal=="function"?Xn.showModal():Xn.setAttribute("open",""))}),document.getElementById("btn-close-about")?.addEventListener("click",()=>{Xn&&(typeof Xn.close=="function"?Xn.close():Xn.removeAttribute("open"))}),Xn?.addEventListener("click",Q=>{Q.target===Xn&&typeof Xn.close=="function"&&Xn.close()}),window.addEventListener("keydown",Q=>{if(Q.defaultPrevented||Q.ctrlKey||Q.metaKey||Q.altKey||Xn?.open)return;let te=Q.key.toLowerCase();te==="r"&&Y("street",1.7),te==="h"&&N(),te==="t"&&E()});let de=()=>{B||(H(""),Ml&&(Ml.textContent="FREE CAMERA \xB7 ORBIT"),N())};s.addEventListener("pointerdown",()=>{B&&(B=null,h.enabled=!0,h.update()),un.classList.add("is-dragging"),N()}),window.addEventListener("pointerup",()=>un.classList.remove("is-dragging")),s.addEventListener("wheel",()=>{B||N()},{passive:!0}),h.addEventListener("start",de),h.addEventListener("end",()=>un.classList.remove("is-dragging"));let F=new hr,ae=0,X=0,j=0,ce=0,K=n,_e=!0,se=()=>{if(!_e)return;if(document.hidden){F.getDelta(),requestAnimationFrame(se);return}requestAnimationFrame(se);let Q=F.getDelta(),te=Math.min(Q,.05);if(ae+=te,B){B.elapsed+=te;let W=vi(B.elapsed/B.duration,0,1),_=W<.5?4*W*W*W:1-Math.pow(-2*W+2,3)/2;l.position.lerpVectors(B.fromPos,B.toPos,_),h.target.lerpVectors(B.fromTarget,B.toTarget,_),l.lookAt(h.target),W>=1&&(h.enabled=!0,B=null,h.update())}else h.target.x=vi(h.target.x,-18,18),h.target.y=vi(h.target.y,1,50),h.target.z=vi(h.target.z,-115,42),h.update(),L(te);for(let W of tl)W(te,ae);Ld(ae),v.material.uniforms.uTime.value=ae,g.uniforms.uTime.value=ae,d.render(te),Q<.12?(X++,j+=Q):(X=0,j=0),j>3.5&&(X/j<28&&ce<2&&!B&&(ce++,K=ce===1?Math.min(K,1):.82,T.setQuality(ce),R.setQuality(ce),m.enabled=ce<2,o.setPixelRatio(K),d.setPixelRatio(K),d.setSize(un.clientWidth||window.innerWidth,un.clientHeight||window.innerHeight),g.uniforms.uResolution.value.set((un.clientWidth||window.innerWidth)*K,(un.clientHeight||window.innerHeight)*K),p.setSize(un.clientWidth||window.innerWidth,un.clientHeight||window.innerHeight)),X=0,j=0)};for(let Q of tl)Q(0,0);v.material.uniforms.uTime.value=0,d.render(0),o.compile(r,l),Cs("CITY ONLINE",100),document.getElementById("loader-step").textContent="CITY ONLINE",await Ps(),document.body.classList.remove("is-loading"),document.body.classList.add("is-ready"),window.__NEON_CITY__={scene:r,camera:l,controls:h,renderer:o,composer:d,city:M,transit:b,people:P,weather:S,timeOfDay:O,shadows:T,gtaoPass:R,smaaPass:m,ambientOcclusion:{radius:R.gtaoMaterial.uniforms.radius.value,samples:R.gtaoMaterial.defines.SAMPLES,blendIntensity:R.blendIntensity},pause:()=>{_e=!1},resume:()=>{_e||(_e=!0,F.getDelta(),requestAnimationFrame(se))},mergeStats:{city:y},stats:{drawCalls:o.info.render.calls,triangles:o.info.render.triangles,programs:o.info.programs?.length||0}},se()}bM().catch(i=>{Qu(i)})});_M();})();
