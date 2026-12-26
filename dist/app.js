(()=>{var pt=(i,e)=>()=>(i&&(e=i(i=0)),e);var Np=(i,e)=>()=>(e||i((e={exports:{}}).exports,e),e.exports);function Pi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[t&63|128]+In[t>>8&255]+"-"+In[t>>16&255]+In[t>>24&255]+In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function nn(i,e,t){return Math.max(e,Math.min(t,i))}function gh(i,e){return(i%e+e)%e}function fm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function dm(i,e,t){return i!==e?(t-i)/(e-i):0}function ro(i,e,t){return(1-t)*i+t*e}function um(i,e,t,n){return ro(i,e,1-Math.exp(-t*n))}function pm(i,e=1){return e-Math.abs(gh(i,e*2)-e)}function mm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function gm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ym(i,e){return i+Math.floor(Math.random()*(e-i+1))}function vm(i,e){return i+Math.random()*(e-i)}function xm(i){return i*(.5-Math.random())}function bm(i){i!==void 0&&(df=i);let e=df+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Mm(i){return i*so}function Em(i){return i*br}function Sm(i){return(i&i-1)===0&&i!==0}function _m(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Tm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function wm(i,e,t,n,s){let o=Math.cos,r=Math.sin,a=o(t/2),c=r(t/2),l=o((e+n)/2),h=r((e+n)/2),f=o((e-n)/2),d=r((e-n)/2),u=o((n-e)/2),p=r((n-e)/2);switch(s){case"XYX":i.set(a*h,c*f,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*f,a*l);break;case"ZXZ":i.set(c*f,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*p,c*u,a*l);break;case"YXY":i.set(c*u,a*h,c*p,a*l);break;case"ZYZ":i.set(c*p,c*u,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Pt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function Cd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ua(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rm(){let i=Ua("canvas");return i.style.display="block",i}function Ca(i){i in uf||(uf[i]=!0,console.warn(i))}function Am(i,e,t){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:n()}}setTimeout(o,t)})}function Cm(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Pm(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}function mr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ql(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function $l(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?g0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function tc(i,e,t,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){Es.fromArray(i,o);let a=s.x*Math.abs(Es.x)+s.y*Math.abs(Es.y)+s.z*Math.abs(Es.z),c=e.dot(Es),l=t.dot(Es),h=n.dot(Es);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}function pc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function Vm(i,e,t,n,s,o,r,a){let c;if(e.side===bn?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,e.side===Mi,a),c===null)return null;aa.copy(a),aa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(aa);return l<t.near||l>t.far?null:{distance:l,point:aa.clone(),object:i}}function la(i,e,t,n,s,o,r,a,c,l){i.getVertexPosition(a,ia),i.getVertexPosition(c,sa),i.getVertexPosition(l,ra);let h=Vm(i,e,t,n,ia,sa,ra,Rf);if(h){let f=new R;is.getBarycoord(Rf,ia,sa,ra,f),s&&(h.uv=is.getInterpolatedAttribute(s,a,c,l,f,new le)),o&&(h.uv1=is.getInterpolatedAttribute(o,a,c,l,f,new le)),r&&(h.normal=is.getInterpolatedAttribute(r,a,c,l,f,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new R,materialIndex:0};is.getNormal(ia,sa,ra,d.normal),h.face=d,h.barycoord=f}return h}function Mr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function On(i){let e={};for(let t=0;t<i.length;t++){let n=Mr(i[t]);for(let s in n)e[s]=n[s]}return e}function Wm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Id(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}function Dd(){let i=null,e=!1,t=null,n=null;function s(o,r){t(o,r),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){i=o}}}function Km(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,f=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((u,p)=>u.start-p.start);let d=0;for(let u=1;u<f.length;u++){let p=f[d],g=f[u];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++d,f[d]=g)}f.length=d+1;for(let u=0,p=f.length;u<p;u++){let g=f[u];i.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}function P2(i,e,t,n,s,o,r){let a=new De(0),c=o===!0?0:1,l,h,f=null,d=0,u=null;function p(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?t:e).get(v)),v}function g(b){let v=!1,E=p(b);E===null?y(a,c):E&&E.isColor&&(y(E,1),v=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,r):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,v){let E=p(v);E&&(E.isCubeTexture||E.mapping===fl)?(h===void 0&&(h=new X(new ve(1,1,1),new ot({name:"BackgroundCubeMaterial",uniforms:Mr(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ts.copy(v.backgroundRotation),Ts.x*=-1,Ts.y*=-1,Ts.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ts.y*=-1,Ts.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(C2.makeRotationFromEuler(Ts)),h.material.toneMapped=vt.getTransfer(E.colorSpace)!==zt,(f!==E||d!==E.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,f=E,d=E.version,u=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new X(new tt(2,2),new ot({name:"BackgroundMaterial",uniforms:Mr(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=vt.getTransfer(E.colorSpace)!==zt,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(f!==E||d!==E.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,f=E,d=E.version,u=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function y(b,v){b.getRGB(ha,Id(i)),n.buffers.color.setClear(ha.r,ha.g,ha.b,v,r)}return{getClearColor:function(){return a},setClearColor:function(b,v=1){a.set(b),c=v,y(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,y(a,c)},render:g,addToRenderList:m}}function I2(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),o=s,r=!1;function a(x,S,N,z,B){let C=!1,L=f(z,N,S);o!==L&&(o=L,l(o.object)),C=u(x,z,N,B),C&&p(x,z,N,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(C||r)&&(r=!1,E(x,S,N,z),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return i.createVertexArray()}function l(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function f(x,S,N){let z=N.wireframe===!0,B=n[x.id];B===void 0&&(B={},n[x.id]=B);let C=B[S.id];C===void 0&&(C={},B[S.id]=C);let L=C[z];return L===void 0&&(L=d(c()),C[z]=L),L}function d(x){let S=[],N=[],z=[];for(let B=0;B<t;B++)S[B]=0,N[B]=0,z[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:N,attributeDivisors:z,object:x,attributes:{},index:null}}function u(x,S,N,z){let B=o.attributes,C=S.attributes,L=0,H=N.getAttributes();for(let O in H)if(H[O].location>=0){let F=B[O],se=C[O];if(se===void 0&&(O==="instanceMatrix"&&x.instanceMatrix&&(se=x.instanceMatrix),O==="instanceColor"&&x.instanceColor&&(se=x.instanceColor)),F===void 0||F.attribute!==se||se&&F.data!==se.data)return!0;L++}return o.attributesNum!==L||o.index!==z}function p(x,S,N,z){let B={},C=S.attributes,L=0,H=N.getAttributes();for(let O in H)if(H[O].location>=0){let F=C[O];F===void 0&&(O==="instanceMatrix"&&x.instanceMatrix&&(F=x.instanceMatrix),O==="instanceColor"&&x.instanceColor&&(F=x.instanceColor));let se={};se.attribute=F,F&&F.data&&(se.data=F.data),B[O]=se,L++}o.attributes=B,o.attributesNum=L,o.index=z}function g(){let x=o.newAttributes;for(let S=0,N=x.length;S<N;S++)x[S]=0}function m(x){y(x,0)}function y(x,S){let N=o.newAttributes,z=o.enabledAttributes,B=o.attributeDivisors;N[x]=1,z[x]===0&&(i.enableVertexAttribArray(x),z[x]=1),B[x]!==S&&(i.vertexAttribDivisor(x,S),B[x]=S)}function b(){let x=o.newAttributes,S=o.enabledAttributes;for(let N=0,z=S.length;N<z;N++)S[N]!==x[N]&&(i.disableVertexAttribArray(N),S[N]=0)}function v(x,S,N,z,B,C,L){L===!0?i.vertexAttribIPointer(x,S,N,B,C):i.vertexAttribPointer(x,S,N,z,B,C)}function E(x,S,N,z){g();let B=z.attributes,C=N.getAttributes(),L=S.defaultAttributeValues;for(let H in C){let O=C[H];if(O.location>=0){let Y=B[H];if(Y===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(Y=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(Y=x.instanceColor)),Y!==void 0){let F=Y.normalized,se=Y.itemSize,G=e.get(Y);if(G===void 0)continue;let ae=G.buffer,q=G.type,j=G.bytesPerElement,de=q===i.INT||q===i.UNSIGNED_INT||Y.gpuType===lh;if(Y.isInterleavedBufferAttribute){let Q=Y.data,we=Q.stride,oe=Y.offset;if(Q.isInstancedInterleavedBuffer){for(let ce=0;ce<O.locationSize;ce++)y(O.location+ce,Q.meshPerAttribute);x.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ce=0;ce<O.locationSize;ce++)m(O.location+ce);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let ce=0;ce<O.locationSize;ce++)v(O.location+ce,se/O.locationSize,q,F,we*j,(oe+se/O.locationSize*ce)*j,de)}else{if(Y.isInstancedBufferAttribute){for(let Q=0;Q<O.locationSize;Q++)y(O.location+Q,Y.meshPerAttribute);x.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Q=0;Q<O.locationSize;Q++)m(O.location+Q);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let Q=0;Q<O.locationSize;Q++)v(O.location+Q,se/O.locationSize,q,F,se*j,se/O.locationSize*Q*j,de)}}else if(L!==void 0){let F=L[H];if(F!==void 0)switch(F.length){case 2:i.vertexAttrib2fv(O.location,F);break;case 3:i.vertexAttrib3fv(O.location,F);break;case 4:i.vertexAttrib4fv(O.location,F);break;default:i.vertexAttrib1fv(O.location,F)}}}}b()}function I(){M();for(let x in n){let S=n[x];for(let N in S){let z=S[N];for(let B in z)h(z[B].object),delete z[B];delete S[N]}delete n[x]}}function T(x){if(n[x.id]===void 0)return;let S=n[x.id];for(let N in S){let z=S[N];for(let B in z)h(z[B].object),delete z[B];delete S[N]}delete n[x.id]}function A(x){for(let S in n){let N=n[S];if(N[x.id]===void 0)continue;let z=N[x.id];for(let B in z)h(z[B].object),delete z[B];delete N[x.id]}}function M(){U(),r=!0,o!==s&&(o=s,l(o.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:M,resetDefaultState:U,dispose:I,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:g,enableAttribute:m,disableUnusedAttributes:b}}function D2(i,e,t){let n;function s(l){n=l}function o(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function r(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),t.update(h,n,f))}function a(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let u=0;for(let p=0;p<f;p++)u+=h[p];t.update(u,n,1)}function c(l,h,f,d){if(f===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let p=0;p<l.length;p++)r(l[p],h[p],d[p]);else{u.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,f);let p=0;for(let g=0;g<f;g++)p+=h[g];for(let g=0;g<d.length;g++)t.update(p,n,d[g])}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function L2(i,e,t,n){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(A){return!(A!==Bn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let M=A===$t&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Ei&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==bi&&!M)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(d===!0){let A=e.get("EXT_clip_control");A.clipControlEXT(A.LOWER_LEFT_EXT,A.ZERO_TO_ONE_EXT)}let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=p>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:y,maxVertexUniforms:b,maxVaryings:v,maxFragmentUniforms:E,vertexTextures:I,maxSamples:T}}function N2(i){let e=this,t=null,n=0,s=!1,o=!1,r=new Qn,a=new ft,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,u){let p=f.clippingPlanes,g=f.clipIntersection,m=f.clipShadows,y=i.get(f);if(!s||p===null||p.length===0||o&&!m)o?h(null):l();else{let b=o?0:n,v=b*4,E=y.clippingState||null;c.value=E,E=h(p,d,v,u);for(let I=0;I!==v;++I)E[I]=t[I];y.clippingState=E,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,d,u,p){let g=f!==null?f.length:0,m=null;if(g!==0){if(m=c.value,p!==!0||m===null){let y=u+g*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<y)&&(m=new Float32Array(y));for(let v=0,E=u;v!==g;++v,E+=4)r.copy(f[v]).applyMatrix4(b,a),r.normal.toArray(m,E),m[E+3]=r.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function U2(i){let e=new WeakMap;function t(r,a){return a===co?r.mapping=vr:a===kc&&(r.mapping=xr),r}function n(r){if(r&&r.isTexture){let a=r.mapping;if(a===co||a===kc)if(e.has(r)){let c=e.get(r).texture;return t(c,r.mapping)}else{let c=r.image;if(c&&c.height>0){let l=new b0(c.height);return l.fromEquirectangularTexture(i,r),e.set(r,l),r.addEventListener("dispose",s),t(l.texture,r.mapping)}else return null}}return r}function s(r){let a=r.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function o(){e=new WeakMap}return{get:n,dispose:o}}function H2(i){let e=[],t=[],n=[],s=i,o=i-dr+1+Pf.length;for(let r=0;r<o;r++){let a=Math.pow(2,s);t.push(a);let c=1/a;r>i-dr?c=Pf[r-i+dr-1]:r===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,p=6,g=3,m=2,y=1,b=new Float32Array(g*p*u),v=new Float32Array(m*p*u),E=new Float32Array(y*p*u);for(let T=0;T<u;T++){let A=T%3*2/3-1,M=T>2?0:-1,U=[A,M,0,A+2/3,M,0,A+2/3,M+1,0,A,M,0,A+2/3,M+1,0,A,M+1,0];b.set(U,g*p*T),v.set(d,m*p*T);let x=[T,T,T,T,T,T];E.set(x,y*p*T)}let I=new wt;I.setAttribute("position",new Xt(b,g)),I.setAttribute("uv",new Xt(v,m)),I.setAttribute("faceIndex",new Xt(E,y)),e.push(I),s>dr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Lf(i,e,t){let n=new Vt(i,e,t);return n.texture.mapping=fl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function fa(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function z2(i,e,t){let n=new Float32Array(As),s=new R(0,1,0);return new ot({name:"SphericalGaussianBlur",defines:{n:As,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:yh(),fragmentShader:`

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
		`,blending:cn,depthTest:!1,depthWrite:!1})}function Nf(){return new ot({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yh(),fragmentShader:`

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
		`,blending:cn,depthTest:!1,depthWrite:!1})}function Uf(){return new ot({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:cn,depthTest:!1,depthWrite:!1})}function yh(){return`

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
	`}function O2(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===co||c===kc,h=c===vr||c===xr;if(l||h){let f=e.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Sr(i)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let u=a.image;return l&&u&&u.height>0||h&&u&&s(u)?(t===null&&(t=new Sr(i)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",o),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function o(a){let c=a.target;c.removeEventListener("dispose",o);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function B2(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ca("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function k2(i,e,t,n){let s={},o=new WeakMap;function r(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let p in d.attributes)e.remove(d.attributes[p]);for(let p in d.morphAttributes){let g=d.morphAttributes[p];for(let m=0,y=g.length;m<y;m++)e.remove(g[m])}d.removeEventListener("dispose",r),delete s[d.id];let u=o.get(d);u&&(e.remove(u),o.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,t.memory.geometries++),d}function c(f){let d=f.attributes;for(let p in d)e.update(d[p],i.ARRAY_BUFFER);let u=f.morphAttributes;for(let p in u){let g=u[p];for(let m=0,y=g.length;m<y;m++)e.update(g[m],i.ARRAY_BUFFER)}}function l(f){let d=[],u=f.index,p=f.attributes.position,g=0;if(u!==null){let b=u.array;g=u.version;for(let v=0,E=b.length;v<E;v+=3){let I=b[v+0],T=b[v+1],A=b[v+2];d.push(I,T,T,A,A,I)}}else if(p!==void 0){let b=p.array;g=p.version;for(let v=0,E=b.length/3-1;v<E;v+=3){let I=v+0,T=v+1,A=v+2;d.push(I,T,T,A,A,I)}}else return;let m=new(Cd(d)?ka:Ba)(d,1);m.version=g;let y=o.get(f);y&&e.remove(y),o.set(f,m)}function h(f){let d=o.get(f);if(d){let u=f.index;u!==null&&d.version<u.version&&l(f)}else l(f);return o.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function F2(i,e,t){let n;function s(d){n=d}let o,r;function a(d){o=d.type,r=d.bytesPerElement}function c(d,u){i.drawElements(n,u,o,d*r),t.update(u,n,1)}function l(d,u,p){p!==0&&(i.drawElementsInstanced(n,u,o,d*r,p),t.update(u,n,p))}function h(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,o,d,0,p);let m=0;for(let y=0;y<p;y++)m+=u[y];t.update(m,n,1)}function f(d,u,p,g){if(p===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let y=0;y<d.length;y++)l(d[y]/r,u[y],g[y]);else{m.multiDrawElementsInstancedWEBGL(n,u,0,o,d,0,g,0,p);let y=0;for(let b=0;b<p;b++)y+=u[b];for(let b=0;b<g.length;b++)t.update(y,n,g[b])}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function G2(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=a*(o/3);break;case i.LINES:t.lines+=a*(o/2);break;case i.LINE_STRIP:t.lines+=a*(o-1);break;case i.LINE_LOOP:t.lines+=a*o;break;case i.POINTS:t.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function V2(i,e,t){let n=new WeakMap,s=new Mt;function o(r,a,c){let l=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==f){let U=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",U)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],v=0;u===!0&&(v=1),p===!0&&(v=2),g===!0&&(v=3);let E=a.attributes.position.count*v,I=1;E>e.maxTextureSize&&(I=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let T=new Float32Array(E*I*4*f),A=new za(T,E,I,f);A.type=bi,A.needsUpdate=!0;let M=v*4;for(let x=0;x<f;x++){let S=m[x],N=y[x],z=b[x],B=E*I*4*x;for(let C=0;C<S.count;C++){let L=C*M;u===!0&&(s.fromBufferAttribute(S,C),T[B+L+0]=s.x,T[B+L+1]=s.y,T[B+L+2]=s.z,T[B+L+3]=0),p===!0&&(s.fromBufferAttribute(N,C),T[B+L+4]=s.x,T[B+L+5]=s.y,T[B+L+6]=s.z,T[B+L+7]=0),g===!0&&(s.fromBufferAttribute(z,C),T[B+L+8]=s.x,T[B+L+9]=s.y,T[B+L+10]=s.z,T[B+L+11]=z.itemSize===4?s.w:1)}}d={count:f,texture:A,size:new le(E,I)},n.set(a,d),a.addEventListener("dispose",U)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let u=0;for(let g=0;g<l.length;g++)u+=l[g];let p=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:o}}function W2(i,e,t,n){let s=new WeakMap;function o(c){let l=n.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==l&&(e.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return f}function r(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:o,dispose:r}}function Ir(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,o=zf[s];if(o===void 0&&(o=new Float32Array(s),zf[s]=o),e!==0){n.toArray(o,0);for(let r=1,a=0;r!==e;++r)a+=t,i[r].toArray(o,a)}return o}function fn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function dn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ul(i,e){let t=Of[e];t===void 0&&(t=new Int32Array(e),Of[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function X2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Y2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2fv(this.addr,e),dn(t,e)}}function q2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(fn(t,e))return;i.uniform3fv(this.addr,e),dn(t,e)}}function Z2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4fv(this.addr,e),dn(t,e)}}function K2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,n))return;Ff.set(n),i.uniformMatrix2fv(this.addr,!1,Ff),dn(t,n)}}function J2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,n))return;kf.set(n),i.uniformMatrix3fv(this.addr,!1,kf),dn(t,n)}}function j2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,n))return;Bf.set(n),i.uniformMatrix4fv(this.addr,!1,Bf),dn(t,n)}}function Q2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function $2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2iv(this.addr,e),dn(t,e)}}function ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;i.uniform3iv(this.addr,e),dn(t,e)}}function ty(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4iv(this.addr,e),dn(t,e)}}function ny(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function iy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2uiv(this.addr,e),dn(t,e)}}function sy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;i.uniform3uiv(this.addr,e),dn(t,e)}}function ry(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4uiv(this.addr,e),dn(t,e)}}function oy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(Hf.compareFunction=Ad,o=Hf):o=Ld,t.setTexture2D(e||o,s)}function ay(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ud,s)}function ly(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Hd,s)}function cy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Nd,s)}function hy(i){switch(i){case 5126:return X2;case 35664:return Y2;case 35665:return q2;case 35666:return Z2;case 35674:return K2;case 35675:return J2;case 35676:return j2;case 5124:case 35670:return Q2;case 35667:case 35671:return $2;case 35668:case 35672:return ey;case 35669:case 35673:return ty;case 5125:return ny;case 36294:return iy;case 36295:return sy;case 36296:return ry;case 35678:case 36198:case 36298:case 36306:case 35682:return oy;case 35679:case 36299:case 36307:return ay;case 35680:case 36300:case 36308:case 36293:return ly;case 36289:case 36303:case 36311:case 36292:return cy}}function fy(i,e){i.uniform1fv(this.addr,e)}function dy(i,e){let t=Ir(e,this.size,2);i.uniform2fv(this.addr,t)}function uy(i,e){let t=Ir(e,this.size,3);i.uniform3fv(this.addr,t)}function py(i,e){let t=Ir(e,this.size,4);i.uniform4fv(this.addr,t)}function my(i,e){let t=Ir(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function gy(i,e){let t=Ir(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function yy(i,e){let t=Ir(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function vy(i,e){i.uniform1iv(this.addr,e)}function xy(i,e){i.uniform2iv(this.addr,e)}function by(i,e){i.uniform3iv(this.addr,e)}function My(i,e){i.uniform4iv(this.addr,e)}function Ey(i,e){i.uniform1uiv(this.addr,e)}function Sy(i,e){i.uniform2uiv(this.addr,e)}function _y(i,e){i.uniform3uiv(this.addr,e)}function Ty(i,e){i.uniform4uiv(this.addr,e)}function wy(i,e,t){let n=this.cache,s=e.length,o=ul(t,s);fn(n,o)||(i.uniform1iv(this.addr,o),dn(n,o));for(let r=0;r!==s;++r)t.setTexture2D(e[r]||Ld,o[r])}function Ry(i,e,t){let n=this.cache,s=e.length,o=ul(t,s);fn(n,o)||(i.uniform1iv(this.addr,o),dn(n,o));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||Ud,o[r])}function Ay(i,e,t){let n=this.cache,s=e.length,o=ul(t,s);fn(n,o)||(i.uniform1iv(this.addr,o),dn(n,o));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||Hd,o[r])}function Cy(i,e,t){let n=this.cache,s=e.length,o=ul(t,s);fn(n,o)||(i.uniform1iv(this.addr,o),dn(n,o));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||Nd,o[r])}function Py(i){switch(i){case 5126:return fy;case 35664:return dy;case 35665:return uy;case 35666:return py;case 35674:return my;case 35675:return gy;case 35676:return yy;case 5124:case 35670:return vy;case 35667:case 35671:return xy;case 35668:case 35672:return by;case 35669:case 35673:return My;case 5125:return Ey;case 36294:return Sy;case 36295:return _y;case 36296:return Ty;case 35678:case 36198:case 36298:case 36306:case 35682:return wy;case 35679:case 36299:case 36307:return Ry;case 35680:case 36300:case 36308:case 36293:return Ay;case 36289:case 36303:case 36311:case 36292:return Cy}}function Gf(i,e){i.seq.push(e),i.map[e.id]=e}function Iy(i,e,t){let n=i.name,s=n.length;for(Sc.lastIndex=0;;){let o=Sc.exec(n),r=Sc.lastIndex,a=o[1],c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){Gf(t,l===void 0?new M0(a,i,e):new E0(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new S0(a),Gf(t,f)),t=f}}}function Vf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function Ny(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let r=s;r<o;r++){let a=r+1;n.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return n.join(`
`)}function Uy(i){let e=vt.getPrimaries(vt.workingColorSpace),t=vt.getPrimaries(i),n;switch(e===t?n="":e===La&&t===Da?n="LinearDisplayP3ToLinearSRGB":e===Da&&t===La&&(n="LinearSRGBToLinearDisplayP3"),i){case fs:case dl:return[n,"LinearTransferOETF"];case Ln:case mh:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Wf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let r=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Ny(i.getShaderSource(e),r)}else return s}function Hy(i,e){let t=Uy(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function zy(i,e){let t;switch(e){case ih:t="Linear";break;case sh:t="Reinhard";break;case rh:t="Cineon";break;case _o:t="ACESFilmic";break;case oh:t="AgX";break;case ah:t="Neutral";break;case $p:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Oy(){vt.getLuminanceCoefficients(da);let i=da.x.toFixed(4),e=da.y.toFixed(4),t=da.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function By(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(io).join(`
`)}function ky(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Fy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let o=i.getActiveAttrib(e,s),r=o.name,a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),t[r]={type:o.type,location:i.getAttribLocation(e,r),locationSize:a}}return t}function io(i){return i!==""}function Xf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Yf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function _0(i){return i.replace(Gy,Wy)}function Wy(i,e){let t=ht[e];if(t===void 0){let n=Vy.get(e);if(n!==void 0)t=ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return _0(t)}function qf(i){return i.replace(Xy,Yy)}function Yy(i,e,t,n){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Zf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function qy(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===md?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===th?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Vi&&(e="SHADOWMAP_TYPE_VSM"),e}function Zy(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case vr:case xr:e="ENVMAP_TYPE_CUBE";break;case fl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ky(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case xr:e="ENVMAP_MODE_REFRACTION";break}return e}function Jy(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case gd:e="ENVMAP_BLENDING_MULTIPLY";break;case jp:e="ENVMAP_BLENDING_MIX";break;case Qp:e="ENVMAP_BLENDING_ADD";break}return e}function jy(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Qy(i,e,t,n){let s=i.getContext(),o=t.defines,r=t.vertexShader,a=t.fragmentShader,c=qy(t),l=Zy(t),h=Ky(t),f=Jy(t),d=jy(t),u=By(t),p=ky(o),g=s.createProgram(),m,y,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(io).join(`
`),m.length>0&&(m+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(io).join(`
`),y.length>0&&(y+=`
`)):(m=[Zf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(io).join(`
`),y=[Zf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ss?"#define TONE_MAPPING":"",t.toneMapping!==ss?ht.tonemapping_pars_fragment:"",t.toneMapping!==ss?zy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,Hy("linearToOutputTexel",t.outputColorSpace),Oy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(io).join(`
`)),r=_0(r),r=Xf(r,t),r=Yf(r,t),a=_0(a),a=Xf(a,t),a=Yf(a,t),r=qf(r),a=qf(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,y=["#define varying in",t.glslVersion===ff?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ff?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let v=b+m+r,E=b+y+a,I=Vf(s,s.VERTEX_SHADER,v),T=Vf(s,s.FRAGMENT_SHADER,E);s.attachShader(g,I),s.attachShader(g,T),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(S){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(g).trim(),z=s.getShaderInfoLog(I).trim(),B=s.getShaderInfoLog(T).trim(),C=!0,L=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(C=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,I,T);else{let H=Wf(s,I,"vertex"),O=Wf(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+N+`
`+H+`
`+O)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(z===""||B==="")&&(L=!1);L&&(S.diagnostics={runnable:C,programLog:N,vertexShader:{log:z,prefix:m},fragmentShader:{log:B,prefix:y}})}s.deleteShader(I),s.deleteShader(T),M=new gr(s,g),U=Fy(s,g)}let M;this.getUniforms=function(){return M===void 0&&A(this),M};let U;this.getAttributes=function(){return U===void 0&&A(this),U};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(g,Dy)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ly++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=I,this.fragmentShader=T,this}function ev(i,e,t,n,s,o,r){let a=new Oa,c=new T0,l=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.reverseDepthBuffer,u=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return l.add(x),x===0?"uv":`uv${x}`}function y(x,S,N,z,B){let C=z.fog,L=B.geometry,H=x.isMeshStandardMaterial?z.environment:null,O=(x.isMeshStandardMaterial?t:e).get(x.envMap||H),Y=O&&O.mapping===fl?O.image.height:null,F=g[x.type];x.precision!==null&&(p=s.getMaxPrecision(x.precision),p!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",p,"instead."));let se=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,G=se!==void 0?se.length:0,ae=0;L.morphAttributes.position!==void 0&&(ae=1),L.morphAttributes.normal!==void 0&&(ae=2),L.morphAttributes.color!==void 0&&(ae=3);let q,j,de,Q;if(F){let Kt=Ci[F];q=Kt.vertexShader,j=Kt.fragmentShader}else q=x.vertexShader,j=x.fragmentShader,c.update(x),de=c.getVertexShaderID(x),Q=c.getFragmentShaderID(x);let we=i.getRenderTarget(),oe=B.isInstancedMesh===!0,ce=B.isBatchedMesh===!0,me=!!x.map,J=!!x.matcap,_=!!O,$=!!x.aoMap,Z=!!x.lightMap,te=!!x.bumpMap,ye=!!x.normalMap,_e=!!x.displacementMap,Se=!!x.emissiveMap,D=!!x.metalnessMap,w=!!x.roughnessMap,k=x.anisotropy>0,ee=x.clearcoat>0,pe=x.dispersion>0,he=x.iridescence>0,Ee=x.sheen>0,Re=x.transmission>0,Te=k&&!!x.anisotropyMap,Ze=ee&&!!x.clearcoatMap,xe=ee&&!!x.clearcoatNormalMap,Ne=ee&&!!x.clearcoatRoughnessMap,je=he&&!!x.iridescenceMap,ze=he&&!!x.iridescenceThicknessMap,Ae=Ee&&!!x.sheenColorMap,rt=Ee&&!!x.sheenRoughnessMap,Ke=!!x.specularMap,lt=!!x.specularColorMap,W=!!x.specularIntensityMap,Le=Re&&!!x.transmissionMap,re=Re&&!!x.thicknessMap,ge=!!x.gradientMap,Be=!!x.alphaMap,Fe=x.alphaTest>0,dt=!!x.alphaHash,Ht=!!x.extensions,Pn=ss;x.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(Pn=i.toneMapping);let yt={shaderID:F,shaderType:x.type,shaderName:x.name,vertexShader:q,fragmentShader:j,defines:x.defines,customVertexShaderID:de,customFragmentShaderID:Q,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:p,batching:ce,batchingColor:ce&&B._colorsTexture!==null,instancing:oe,instancingColor:oe&&B.instanceColor!==null,instancingMorph:oe&&B.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:we===null?i.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:fs,alphaToCoverage:!!x.alphaToCoverage,map:me,matcap:J,envMap:_,envMapMode:_&&O.mapping,envMapCubeUVHeight:Y,aoMap:$,lightMap:Z,bumpMap:te,normalMap:ye,displacementMap:u&&_e,emissiveMap:Se,normalMapObjectSpace:ye&&x.normalMapType===im,normalMapTangentSpace:ye&&x.normalMapType===ph,metalnessMap:D,roughnessMap:w,anisotropy:k,anisotropyMap:Te,clearcoat:ee,clearcoatMap:Ze,clearcoatNormalMap:xe,clearcoatRoughnessMap:Ne,dispersion:pe,iridescence:he,iridescenceMap:je,iridescenceThicknessMap:ze,sheen:Ee,sheenColorMap:Ae,sheenRoughnessMap:rt,specularMap:Ke,specularColorMap:lt,specularIntensityMap:W,transmission:Re,transmissionMap:Le,thicknessMap:re,gradientMap:ge,opaque:x.transparent===!1&&x.blending===Nn&&x.alphaToCoverage===!1,alphaMap:Be,alphaTest:Fe,alphaHash:dt,combine:x.combine,mapUv:me&&m(x.map.channel),aoMapUv:$&&m(x.aoMap.channel),lightMapUv:Z&&m(x.lightMap.channel),bumpMapUv:te&&m(x.bumpMap.channel),normalMapUv:ye&&m(x.normalMap.channel),displacementMapUv:_e&&m(x.displacementMap.channel),emissiveMapUv:Se&&m(x.emissiveMap.channel),metalnessMapUv:D&&m(x.metalnessMap.channel),roughnessMapUv:w&&m(x.roughnessMap.channel),anisotropyMapUv:Te&&m(x.anisotropyMap.channel),clearcoatMapUv:Ze&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:xe&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ne&&m(x.clearcoatRoughnessMap.channel),iridescenceMapUv:je&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:ze&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:rt&&m(x.sheenRoughnessMap.channel),specularMapUv:Ke&&m(x.specularMap.channel),specularColorMapUv:lt&&m(x.specularColorMap.channel),specularIntensityMapUv:W&&m(x.specularIntensityMap.channel),transmissionMapUv:Le&&m(x.transmissionMap.channel),thicknessMapUv:re&&m(x.thicknessMap.channel),alphaMapUv:Be&&m(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ye||k),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!L.attributes.uv&&(me||Be),fog:!!C,useFog:x.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:d,skinning:B.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:ae,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:Pn,decodeVideoTexture:me&&x.map.isVideoTexture===!0&&vt.getTransfer(x.map.colorSpace)===zt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===xt,flipSided:x.side===bn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ht&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&x.extensions.multiDraw===!0||ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return yt.vertexUv1s=l.has(1),yt.vertexUv2s=l.has(2),yt.vertexUv3s=l.has(3),l.clear(),yt}function b(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let N in x.defines)S.push(N),S.push(x.defines[N]);return x.isRawShaderMaterial===!1&&(v(S,x),E(S,x),S.push(i.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function v(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapCubeUVHeight),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.morphAttributeCount),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function E(x,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.alphaToCoverage&&a.enable(20),x.push(a.mask)}function I(x){let S=g[x.type],N;if(S){let z=Ci[S];N=on.clone(z.uniforms)}else N=x.uniforms;return N}function T(x,S){let N;for(let z=0,B=h.length;z<B;z++){let C=h[z];if(C.cacheKey===S){N=C,++N.usedTimes;break}}return N===void 0&&(N=new Qy(i,S,x,o),h.push(N)),N}function A(x){if(--x.usedTimes===0){let S=h.indexOf(x);h[S]=h[h.length-1],h.pop(),x.destroy()}}function M(x){c.remove(x)}function U(){c.dispose()}return{getParameters:y,getProgramCacheKey:b,getUniforms:I,acquireProgram:T,releaseProgram:A,releaseShaderCache:M,programs:h,dispose:U}}function tv(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:o}}function nv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Kf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Jf(){let i=[],e=0,t=[],n=[],s=[];function o(){e=0,t.length=0,n.length=0,s.length=0}function r(f,d,u,p,g,m){let y=i[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:u,groupOrder:p,renderOrder:f.renderOrder,z:g,group:m},i[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=u,y.groupOrder=p,y.renderOrder=f.renderOrder,y.z=g,y.group=m),e++,y}function a(f,d,u,p,g,m){let y=r(f,d,u,p,g,m);u.transmission>0?n.push(y):u.transparent===!0?s.push(y):t.push(y)}function c(f,d,u,p,g,m){let y=r(f,d,u,p,g,m);u.transmission>0?n.unshift(y):u.transparent===!0?s.unshift(y):t.unshift(y)}function l(f,d){t.length>1&&t.sort(f||nv),n.length>1&&n.sort(d||Kf),s.length>1&&s.sort(d||Kf)}function h(){for(let f=e,d=i.length;f<d;f++){let u=i[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:h,sort:l}}function iv(){let i=new WeakMap;function e(n,s){let o=i.get(n),r;return o===void 0?(r=new Jf,i.set(n,[r])):s>=o.length?(r=new Jf,o.push(r)):r=o[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function sv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new De};break;case"SpotLight":t={position:new R,direction:new R,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new R,halfWidth:new R,halfHeight:new R};break}return i[e.id]=t,t}}}function rv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function av(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function lv(i){let e=new sv,t=rv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new R);let s=new R,o=new $e,r=new $e;function a(l){let h=0,f=0,d=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let u=0,p=0,g=0,m=0,y=0,b=0,v=0,E=0,I=0,T=0,A=0;l.sort(av);for(let U=0,x=l.length;U<x;U++){let S=l[U],N=S.color,z=S.intensity,B=S.distance,C=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)h+=N.r*z,f+=N.g*z,d+=N.b*z;else if(S.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(S.sh.coefficients[L],z);A++}else if(S.isDirectionalLight){let L=e.get(S);if(L.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let H=S.shadow,O=t.get(S);O.shadowIntensity=H.intensity,O.shadowBias=H.bias,O.shadowNormalBias=H.normalBias,O.shadowRadius=H.radius,O.shadowMapSize=H.mapSize,n.directionalShadow[u]=O,n.directionalShadowMap[u]=C,n.directionalShadowMatrix[u]=S.shadow.matrix,b++}n.directional[u]=L,u++}else if(S.isSpotLight){let L=e.get(S);L.position.setFromMatrixPosition(S.matrixWorld),L.color.copy(N).multiplyScalar(z),L.distance=B,L.coneCos=Math.cos(S.angle),L.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),L.decay=S.decay,n.spot[g]=L;let H=S.shadow;if(S.map&&(n.spotLightMap[I]=S.map,I++,H.updateMatrices(S),S.castShadow&&T++),n.spotLightMatrix[g]=H.matrix,S.castShadow){let O=t.get(S);O.shadowIntensity=H.intensity,O.shadowBias=H.bias,O.shadowNormalBias=H.normalBias,O.shadowRadius=H.radius,O.shadowMapSize=H.mapSize,n.spotShadow[g]=O,n.spotShadowMap[g]=C,E++}g++}else if(S.isRectAreaLight){let L=e.get(S);L.color.copy(N).multiplyScalar(z),L.halfWidth.set(S.width*.5,0,0),L.halfHeight.set(0,S.height*.5,0),n.rectArea[m]=L,m++}else if(S.isPointLight){let L=e.get(S);if(L.color.copy(S.color).multiplyScalar(S.intensity),L.distance=S.distance,L.decay=S.decay,S.castShadow){let H=S.shadow,O=t.get(S);O.shadowIntensity=H.intensity,O.shadowBias=H.bias,O.shadowNormalBias=H.normalBias,O.shadowRadius=H.radius,O.shadowMapSize=H.mapSize,O.shadowCameraNear=H.camera.near,O.shadowCameraFar=H.camera.far,n.pointShadow[p]=O,n.pointShadowMap[p]=C,n.pointShadowMatrix[p]=S.shadow.matrix,v++}n.point[p]=L,p++}else if(S.isHemisphereLight){let L=e.get(S);L.skyColor.copy(S.color).multiplyScalar(z),L.groundColor.copy(S.groundColor).multiplyScalar(z),n.hemi[y]=L,y++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let M=n.hash;(M.directionalLength!==u||M.pointLength!==p||M.spotLength!==g||M.rectAreaLength!==m||M.hemiLength!==y||M.numDirectionalShadows!==b||M.numPointShadows!==v||M.numSpotShadows!==E||M.numSpotMaps!==I||M.numLightProbes!==A)&&(n.directional.length=u,n.spot.length=g,n.rectArea.length=m,n.point.length=p,n.hemi.length=y,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=E+I-T,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,M.directionalLength=u,M.pointLength=p,M.spotLength=g,M.rectAreaLength=m,M.hemiLength=y,M.numDirectionalShadows=b,M.numPointShadows=v,M.numSpotShadows=E,M.numSpotMaps=I,M.numLightProbes=A,n.version=ov++)}function c(l,h){let f=0,d=0,u=0,p=0,g=0,m=h.matrixWorldInverse;for(let y=0,b=l.length;y<b;y++){let v=l[y];if(v.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),f++}else if(v.isSpotLight){let E=n.spot[u];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),u++}else if(v.isRectAreaLight){let E=n.rectArea[p];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(m),r.identity(),o.copy(v.matrixWorld),o.premultiply(m),r.extractRotation(o),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(r),E.halfHeight.applyMatrix4(r),p++}else if(v.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let E=n.hemi[g];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:n}}function jf(i){let e=new lv(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function o(h){t.push(h)}function r(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function cv(i){let e=new WeakMap;function t(s,o=0){let r=e.get(s),a;return r===void 0?(a=new jf(i),e.set(s,[a])):o>=r.length?(a=new jf(i),r.push(a)):a=r[o],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function dv(i,e,t){let n=new fo,s=new le,o=new le,r=new Mt,a=new R0({depthPacking:nm}),c=new A0,l={},h=t.maxTextureSize,f={[Mi]:bn,[bn]:Mi,[xt]:xt},d=new ot({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:hv,fragmentShader:fv}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let p=new wt;p.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new X(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=md;let y=this.type;this.render=function(T,A,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let U=i.getRenderTarget(),x=i.getActiveCubeFace(),S=i.getActiveMipmapLevel(),N=i.state;N.setBlending(cn),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let z=y!==Vi&&this.type===Vi,B=y===Vi&&this.type!==Vi;for(let C=0,L=T.length;C<L;C++){let H=T[C],O=H.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let Y=O.getFrameExtents();if(s.multiply(Y),o.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/Y.x),s.x=o.x*Y.x,O.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/Y.y),s.y=o.y*Y.y,O.mapSize.y=o.y)),O.map===null||z===!0||B===!0){let se=this.type!==Vi?{minFilter:sn,magFilter:sn}:{};O.map!==null&&O.map.dispose(),O.map=new Vt(s.x,s.y,se),O.map.texture.name=H.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let F=O.getViewportCount();for(let se=0;se<F;se++){let G=O.getViewport(se);r.set(o.x*G.x,o.y*G.y,o.x*G.z,o.y*G.w),N.viewport(r),O.updateMatrices(H,se),n=O.getFrustum(),E(A,M,O.camera,H,this.type)}O.isPointLightShadow!==!0&&this.type===Vi&&b(O,M),O.needsUpdate=!1}y=this.type,m.needsUpdate=!1,i.setRenderTarget(U,x,S)};function b(T,A){let M=e.update(g);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Vt(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,M,d,g,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,M,u,g,null)}function v(T,A,M,U){let x=null,S=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(S!==void 0)x=S;else if(x=M.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let N=x.uuid,z=A.uuid,B=l[N];B===void 0&&(B={},l[N]=B);let C=B[z];C===void 0&&(C=x.clone(),B[z]=C,A.addEventListener("dispose",I)),x=C}if(x.visible=A.visible,x.wireframe=A.wireframe,U===Vi?x.side=A.shadowSide!==null?A.shadowSide:A.side:x.side=A.shadowSide!==null?A.shadowSide:f[A.side],x.alphaMap=A.alphaMap,x.alphaTest=A.alphaTest,x.map=A.map,x.clipShadows=A.clipShadows,x.clippingPlanes=A.clippingPlanes,x.clipIntersection=A.clipIntersection,x.displacementMap=A.displacementMap,x.displacementScale=A.displacementScale,x.displacementBias=A.displacementBias,x.wireframeLinewidth=A.wireframeLinewidth,x.linewidth=A.linewidth,M.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let N=i.properties.get(x);N.light=M}return x}function E(T,A,M,U,x){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&x===Vi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);let z=e.update(T),B=T.material;if(Array.isArray(B)){let C=z.groups;for(let L=0,H=C.length;L<H;L++){let O=C[L],Y=B[O.materialIndex];if(Y&&Y.visible){let F=v(T,Y,U,x);T.onBeforeShadow(i,T,A,M,z,F,O),i.renderBufferDirect(M,null,z,F,T,O),T.onAfterShadow(i,T,A,M,z,F,O)}}}else if(B.visible){let C=v(T,B,U,x);T.onBeforeShadow(i,T,A,M,z,C,null),i.renderBufferDirect(M,null,z,C,T,null),T.onAfterShadow(i,T,A,M,z,C,null)}}let N=T.children;for(let z=0,B=N.length;z<B;z++)E(N[z],A,M,U,x)}function I(T){T.target.removeEventListener("dispose",I);for(let M in l){let U=l[M],x=T.target.uuid;x in U&&(U[x].dispose(),delete U[x])}}}function pv(i){function e(){let W=!1,Le=new Mt,re=null,ge=new Mt(0,0,0,0);return{setMask:function(Be){re!==Be&&!W&&(i.colorMask(Be,Be,Be,Be),re=Be)},setLocked:function(Be){W=Be},setClear:function(Be,Fe,dt,Ht,Pn){Pn===!0&&(Be*=Ht,Fe*=Ht,dt*=Ht),Le.set(Be,Fe,dt,Ht),ge.equals(Le)===!1&&(i.clearColor(Be,Fe,dt,Ht),ge.copy(Le))},reset:function(){W=!1,re=null,ge.set(-1,0,0,0)}}}function t(){let W=!1,Le=!1,re=null,ge=null,Be=null;return{setReversed:function(Fe){Le=Fe},setTest:function(Fe){Fe?de(i.DEPTH_TEST):Q(i.DEPTH_TEST)},setMask:function(Fe){re!==Fe&&!W&&(i.depthMask(Fe),re=Fe)},setFunc:function(Fe){if(Le&&(Fe=uv[Fe]),ge!==Fe){switch(Fe){case Lc:i.depthFunc(i.NEVER);break;case Nc:i.depthFunc(i.ALWAYS);break;case Uc:i.depthFunc(i.LESS);break;case yr:i.depthFunc(i.LEQUAL);break;case Hc:i.depthFunc(i.EQUAL);break;case zc:i.depthFunc(i.GEQUAL);break;case Oc:i.depthFunc(i.GREATER);break;case Bc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ge=Fe}},setLocked:function(Fe){W=Fe},setClear:function(Fe){Be!==Fe&&(i.clearDepth(Fe),Be=Fe)},reset:function(){W=!1,re=null,ge=null,Be=null}}}function n(){let W=!1,Le=null,re=null,ge=null,Be=null,Fe=null,dt=null,Ht=null,Pn=null;return{setTest:function(yt){W||(yt?de(i.STENCIL_TEST):Q(i.STENCIL_TEST))},setMask:function(yt){Le!==yt&&!W&&(i.stencilMask(yt),Le=yt)},setFunc:function(yt,Kt,Hn){(re!==yt||ge!==Kt||Be!==Hn)&&(i.stencilFunc(yt,Kt,Hn),re=yt,ge=Kt,Be=Hn)},setOp:function(yt,Kt,Hn){(Fe!==yt||dt!==Kt||Ht!==Hn)&&(i.stencilOp(yt,Kt,Hn),Fe=yt,dt=Kt,Ht=Hn)},setLocked:function(yt){W=yt},setClear:function(yt){Pn!==yt&&(i.clearStencil(yt),Pn=yt)},reset:function(){W=!1,Le=null,re=null,ge=null,Be=null,Fe=null,dt=null,Ht=null,Pn=null}}}let s=new e,o=new t,r=new n,a=new WeakMap,c=new WeakMap,l={},h={},f=new WeakMap,d=[],u=null,p=!1,g=null,m=null,y=null,b=null,v=null,E=null,I=null,T=new De(0,0,0),A=0,M=!1,U=null,x=null,S=null,N=null,z=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),C=!1,L=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(H)[1]),C=L>=1):H.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),C=L>=2);let O=null,Y={},F=i.getParameter(i.SCISSOR_BOX),se=i.getParameter(i.VIEWPORT),G=new Mt().fromArray(F),ae=new Mt().fromArray(se);function q(W,Le,re,ge){let Be=new Uint8Array(4),Fe=i.createTexture();i.bindTexture(W,Fe),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let dt=0;dt<re;dt++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(Le,0,i.RGBA,1,1,ge,0,i.RGBA,i.UNSIGNED_BYTE,Be):i.texImage2D(Le+dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Be);return Fe}let j={};j[i.TEXTURE_2D]=q(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),r.setClear(0),de(i.DEPTH_TEST),o.setFunc(yr),Z(!1),te(sf),de(i.CULL_FACE),_(cn);function de(W){l[W]!==!0&&(i.enable(W),l[W]=!0)}function Q(W){l[W]!==!1&&(i.disable(W),l[W]=!1)}function we(W,Le){return h[W]!==Le?(i.bindFramebuffer(W,Le),h[W]=Le,W===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Le),W===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Le),!0):!1}function oe(W,Le){let re=d,ge=!1;if(W){re=f.get(Le),re===void 0&&(re=[],f.set(Le,re));let Be=W.textures;if(re.length!==Be.length||re[0]!==i.COLOR_ATTACHMENT0){for(let Fe=0,dt=Be.length;Fe<dt;Fe++)re[Fe]=i.COLOR_ATTACHMENT0+Fe;re.length=Be.length,ge=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,ge=!0);ge&&i.drawBuffers(re)}function ce(W){return u!==W?(i.useProgram(W),u=W,!0):!1}let me={[li]:i.FUNC_ADD,[zp]:i.FUNC_SUBTRACT,[Op]:i.FUNC_REVERSE_SUBTRACT};me[Bp]=i.MIN,me[kp]=i.MAX;let J={[Pr]:i.ZERO,[Fp]:i.ONE,[Gp]:i.SRC_COLOR,[Ic]:i.SRC_ALPHA,[Yp]:i.SRC_ALPHA_SATURATE,[hl]:i.DST_COLOR,[cl]:i.DST_ALPHA,[Vp]:i.ONE_MINUS_SRC_COLOR,[Dc]:i.ONE_MINUS_SRC_ALPHA,[Xp]:i.ONE_MINUS_DST_COLOR,[Wp]:i.ONE_MINUS_DST_ALPHA,[qp]:i.CONSTANT_COLOR,[Zp]:i.ONE_MINUS_CONSTANT_COLOR,[Kp]:i.CONSTANT_ALPHA,[Jp]:i.ONE_MINUS_CONSTANT_ALPHA};function _(W,Le,re,ge,Be,Fe,dt,Ht,Pn,yt){if(W===cn){p===!0&&(Q(i.BLEND),p=!1);return}if(p===!1&&(de(i.BLEND),p=!0),W!==nh){if(W!==g||yt!==M){if((m!==li||v!==li)&&(i.blendEquation(i.FUNC_ADD),m=li,v=li),yt)switch(W){case Nn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mn:i.blendFunc(i.ONE,i.ONE);break;case rf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case of:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Nn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case rf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case of:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}y=null,b=null,E=null,I=null,T.set(0,0,0),A=0,g=W,M=yt}return}Be=Be||Le,Fe=Fe||re,dt=dt||ge,(Le!==m||Be!==v)&&(i.blendEquationSeparate(me[Le],me[Be]),m=Le,v=Be),(re!==y||ge!==b||Fe!==E||dt!==I)&&(i.blendFuncSeparate(J[re],J[ge],J[Fe],J[dt]),y=re,b=ge,E=Fe,I=dt),(Ht.equals(T)===!1||Pn!==A)&&(i.blendColor(Ht.r,Ht.g,Ht.b,Pn),T.copy(Ht),A=Pn),g=W,M=!1}function $(W,Le){W.side===xt?Q(i.CULL_FACE):de(i.CULL_FACE);let re=W.side===bn;Le&&(re=!re),Z(re),W.blending===Nn&&W.transparent===!1?_(cn):_(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),s.setMask(W.colorWrite);let ge=W.stencilWrite;r.setTest(ge),ge&&(r.setMask(W.stencilWriteMask),r.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),r.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),_e(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?de(i.SAMPLE_ALPHA_TO_COVERAGE):Q(i.SAMPLE_ALPHA_TO_COVERAGE)}function Z(W){U!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),U=W)}function te(W){W!==Up?(de(i.CULL_FACE),W!==x&&(W===sf?i.cullFace(i.BACK):W===Hp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Q(i.CULL_FACE),x=W}function ye(W){W!==S&&(C&&i.lineWidth(W),S=W)}function _e(W,Le,re){W?(de(i.POLYGON_OFFSET_FILL),(N!==Le||z!==re)&&(i.polygonOffset(Le,re),N=Le,z=re)):Q(i.POLYGON_OFFSET_FILL)}function Se(W){W?de(i.SCISSOR_TEST):Q(i.SCISSOR_TEST)}function D(W){W===void 0&&(W=i.TEXTURE0+B-1),O!==W&&(i.activeTexture(W),O=W)}function w(W,Le,re){re===void 0&&(O===null?re=i.TEXTURE0+B-1:re=O);let ge=Y[re];ge===void 0&&(ge={type:void 0,texture:void 0},Y[re]=ge),(ge.type!==W||ge.texture!==Le)&&(O!==re&&(i.activeTexture(re),O=re),i.bindTexture(W,Le||j[W]),ge.type=W,ge.texture=Le)}function k(){let W=Y[O];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function ee(){try{i.compressedTexImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function pe(){try{i.compressedTexImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function he(){try{i.texSubImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ee(){try{i.texSubImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Re(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Te(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ze(){try{i.texStorage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function xe(){try{i.texStorage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ne(){try{i.texImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function je(){try{i.texImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ze(W){G.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),G.copy(W))}function Ae(W){ae.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),ae.copy(W))}function rt(W,Le){let re=c.get(Le);re===void 0&&(re=new WeakMap,c.set(Le,re));let ge=re.get(W);ge===void 0&&(ge=i.getUniformBlockIndex(Le,W.name),re.set(W,ge))}function Ke(W,Le){let ge=c.get(Le).get(W);a.get(Le)!==ge&&(i.uniformBlockBinding(Le,ge,W.__bindingPointIndex),a.set(Le,ge))}function lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},O=null,Y={},h={},f=new WeakMap,d=[],u=null,p=!1,g=null,m=null,y=null,b=null,v=null,E=null,I=null,T=new De(0,0,0),A=0,M=!1,U=null,x=null,S=null,N=null,z=null,G.set(0,0,i.canvas.width,i.canvas.height),ae.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),r.reset()}return{buffers:{color:s,depth:o,stencil:r},enable:de,disable:Q,bindFramebuffer:we,drawBuffers:oe,useProgram:ce,setBlending:_,setMaterial:$,setFlipSided:Z,setCullFace:te,setLineWidth:ye,setPolygonOffset:_e,setScissorTest:Se,activeTexture:D,bindTexture:w,unbindTexture:k,compressedTexImage2D:ee,compressedTexImage3D:pe,texImage2D:Ne,texImage3D:je,updateUBOMapping:rt,uniformBlockBinding:Ke,texStorage2D:Ze,texStorage3D:xe,texSubImage2D:he,texSubImage3D:Ee,compressedTexSubImage2D:Re,compressedTexSubImage3D:Te,scissor:ze,viewport:Ae,reset:lt}}function Qf(i,e,t,n){let s=mv(n);switch(t){case Md:return i*e;case Sd:return i*e;case _d:return i*e*2;case Td:return i*e/s.components*s.byteLength;case fh:return i*e/s.components*s.byteLength;case wd:return i*e*2/s.components*s.byteLength;case dh:return i*e*2/s.components*s.byteLength;case Ed:return i*e*3/s.components*s.byteLength;case Bn:return i*e*4/s.components*s.byteLength;case uh:return i*e*4/s.components*s.byteLength;case _a:case Ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case wa:case Ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vc:case Xc:return Math.max(i,16)*Math.max(e,8)/4;case Gc:case Wc:return Math.max(i,8)*Math.max(e,8)/2;case Yc:case qc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Kc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case jc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case $c:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case e0:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case t0:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case n0:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case i0:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case s0:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case r0:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case o0:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case a0:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case l0:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Aa:case c0:case h0:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Rd:case f0:return Math.ceil(i/4)*Math.ceil(e/4)*8;case d0:case u0:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function mv(i){switch(i){case Ei:case vd:return{byteLength:1,components:1};case ho:case xd:case $t:return{byteLength:2,components:1};case ch:case hh:return{byteLength:2,components:4};case Cs:case lh:case bi:return{byteLength:4,components:1};case bd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function gv(i,e,t,n,s,o,r){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new le,h=new WeakMap,f,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,w){return u?new OffscreenCanvas(D,w):Ua("canvas")}function g(D,w,k){let ee=1,pe=Se(D);if((pe.width>k||pe.height>k)&&(ee=k/Math.max(pe.width,pe.height)),ee<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let he=Math.floor(ee*pe.width),Ee=Math.floor(ee*pe.height);f===void 0&&(f=p(he,Ee));let Re=w?p(he,Ee):f;return Re.width=he,Re.height=Ee,Re.getContext("2d").drawImage(D,0,0,he,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+he+"x"+Ee+")."),Re}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),D;return D}function m(D){return D.generateMipmaps&&D.minFilter!==sn&&D.minFilter!==xn}function y(D){i.generateMipmap(D)}function b(D,w,k,ee,pe=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let he=w;if(w===i.RED&&(k===i.FLOAT&&(he=i.R32F),k===i.HALF_FLOAT&&(he=i.R16F),k===i.UNSIGNED_BYTE&&(he=i.R8)),w===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(he=i.R8UI),k===i.UNSIGNED_SHORT&&(he=i.R16UI),k===i.UNSIGNED_INT&&(he=i.R32UI),k===i.BYTE&&(he=i.R8I),k===i.SHORT&&(he=i.R16I),k===i.INT&&(he=i.R32I)),w===i.RG&&(k===i.FLOAT&&(he=i.RG32F),k===i.HALF_FLOAT&&(he=i.RG16F),k===i.UNSIGNED_BYTE&&(he=i.RG8)),w===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(he=i.RG8UI),k===i.UNSIGNED_SHORT&&(he=i.RG16UI),k===i.UNSIGNED_INT&&(he=i.RG32UI),k===i.BYTE&&(he=i.RG8I),k===i.SHORT&&(he=i.RG16I),k===i.INT&&(he=i.RG32I)),w===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(he=i.RGB8UI),k===i.UNSIGNED_SHORT&&(he=i.RGB16UI),k===i.UNSIGNED_INT&&(he=i.RGB32UI),k===i.BYTE&&(he=i.RGB8I),k===i.SHORT&&(he=i.RGB16I),k===i.INT&&(he=i.RGB32I)),w===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(he=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(he=i.RGBA16UI),k===i.UNSIGNED_INT&&(he=i.RGBA32UI),k===i.BYTE&&(he=i.RGBA8I),k===i.SHORT&&(he=i.RGBA16I),k===i.INT&&(he=i.RGBA32I)),w===i.RGB&&k===i.UNSIGNED_INT_5_9_9_9_REV&&(he=i.RGB9_E5),w===i.RGBA){let Ee=pe?Ia:vt.getTransfer(ee);k===i.FLOAT&&(he=i.RGBA32F),k===i.HALF_FLOAT&&(he=i.RGBA16F),k===i.UNSIGNED_BYTE&&(he=Ee===zt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(he=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(he=i.RGB5_A1)}return(he===i.R16F||he===i.R32F||he===i.RG16F||he===i.RG32F||he===i.RGBA16F||he===i.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function v(D,w){let k;return D?w===null||w===Cs||w===os?k=i.DEPTH24_STENCIL8:w===bi?k=i.DEPTH32F_STENCIL8:w===ho&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Cs||w===os?k=i.DEPTH_COMPONENT24:w===bi?k=i.DEPTH_COMPONENT32F:w===ho&&(k=i.DEPTH_COMPONENT16),k}function E(D,w){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==sn&&D.minFilter!==xn?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function I(D){let w=D.target;w.removeEventListener("dispose",I),A(w),w.isVideoTexture&&h.delete(w)}function T(D){let w=D.target;w.removeEventListener("dispose",T),U(w)}function A(D){let w=n.get(D);if(w.__webglInit===void 0)return;let k=D.source,ee=d.get(k);if(ee){let pe=ee[w.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&M(D),Object.keys(ee).length===0&&d.delete(k)}n.remove(D)}function M(D){let w=n.get(D);i.deleteTexture(w.__webglTexture);let k=D.source,ee=d.get(k);delete ee[w.__cacheKey],r.memory.textures--}function U(D){let w=n.get(D);if(D.depthTexture&&D.depthTexture.dispose(),D.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(w.__webglFramebuffer[ee]))for(let pe=0;pe<w.__webglFramebuffer[ee].length;pe++)i.deleteFramebuffer(w.__webglFramebuffer[ee][pe]);else i.deleteFramebuffer(w.__webglFramebuffer[ee]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ee])}else{if(Array.isArray(w.__webglFramebuffer))for(let ee=0;ee<w.__webglFramebuffer.length;ee++)i.deleteFramebuffer(w.__webglFramebuffer[ee]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ee=0;ee<w.__webglColorRenderbuffer.length;ee++)w.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ee]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let k=D.textures;for(let ee=0,pe=k.length;ee<pe;ee++){let he=n.get(k[ee]);he.__webglTexture&&(i.deleteTexture(he.__webglTexture),r.memory.textures--),n.remove(k[ee])}n.remove(D)}let x=0;function S(){x=0}function N(){let D=x;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),x+=1,D}function z(D){let w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function B(D,w){let k=n.get(D);if(D.isVideoTexture&&ye(D),D.isRenderTargetTexture===!1&&D.version>0&&k.__version!==D.version){let ee=D.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ae(k,D,w);return}}t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+w)}function C(D,w){let k=n.get(D);if(D.version>0&&k.__version!==D.version){ae(k,D,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+w)}function L(D,w){let k=n.get(D);if(D.version>0&&k.__version!==D.version){ae(k,D,w);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+w)}function H(D,w){let k=n.get(D);if(D.version>0&&k.__version!==D.version){q(k,D,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+w)}let O={[hn]:i.REPEAT,[ci]:i.CLAMP_TO_EDGE,[Fc]:i.MIRRORED_REPEAT},Y={[sn]:i.NEAREST,[em]:i.NEAREST_MIPMAP_NEAREST,[Yo]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[Kl]:i.LINEAR_MIPMAP_NEAREST,[Wi]:i.LINEAR_MIPMAP_LINEAR},F={[sm]:i.NEVER,[hm]:i.ALWAYS,[rm]:i.LESS,[Ad]:i.LEQUAL,[om]:i.EQUAL,[cm]:i.GEQUAL,[am]:i.GREATER,[lm]:i.NOTEQUAL};function se(D,w){if(w.type===bi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===xn||w.magFilter===Kl||w.magFilter===Yo||w.magFilter===Wi||w.minFilter===xn||w.minFilter===Kl||w.minFilter===Yo||w.minFilter===Wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,O[w.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,O[w.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,O[w.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Y[w.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Y[w.minFilter]),w.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,F[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===sn||w.minFilter!==Yo&&w.minFilter!==Wi||w.type===bi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function G(D,w){let k=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",I));let ee=w.source,pe=d.get(ee);pe===void 0&&(pe={},d.set(ee,pe));let he=z(w);if(he!==D.__cacheKey){pe[he]===void 0&&(pe[he]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,k=!0),pe[he].usedTimes++;let Ee=pe[D.__cacheKey];Ee!==void 0&&(pe[D.__cacheKey].usedTimes--,Ee.usedTimes===0&&M(w)),D.__cacheKey=he,D.__webglTexture=pe[he].texture}return k}function ae(D,w,k){let ee=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ee=i.TEXTURE_3D);let pe=G(D,w),he=w.source;t.bindTexture(ee,D.__webglTexture,i.TEXTURE0+k);let Ee=n.get(he);if(he.version!==Ee.__version||pe===!0){t.activeTexture(i.TEXTURE0+k);let Re=vt.getPrimaries(vt.workingColorSpace),Te=w.colorSpace===Gn?null:vt.getPrimaries(w.colorSpace),Ze=w.colorSpace===Gn||Re===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze);let xe=g(w.image,!1,s.maxTextureSize);xe=_e(w,xe);let Ne=o.convert(w.format,w.colorSpace),je=o.convert(w.type),ze=b(w.internalFormat,Ne,je,w.colorSpace,w.isVideoTexture);se(ee,w);let Ae,rt=w.mipmaps,Ke=w.isVideoTexture!==!0,lt=Ee.__version===void 0||pe===!0,W=he.dataReady,Le=E(w,xe);if(w.isDepthTexture)ze=v(w.format===as,w.type),lt&&(Ke?t.texStorage2D(i.TEXTURE_2D,1,ze,xe.width,xe.height):t.texImage2D(i.TEXTURE_2D,0,ze,xe.width,xe.height,0,Ne,je,null));else if(w.isDataTexture)if(rt.length>0){Ke&&lt&&t.texStorage2D(i.TEXTURE_2D,Le,ze,rt[0].width,rt[0].height);for(let re=0,ge=rt.length;re<ge;re++)Ae=rt[re],Ke?W&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,Ae.width,Ae.height,Ne,je,Ae.data):t.texImage2D(i.TEXTURE_2D,re,ze,Ae.width,Ae.height,0,Ne,je,Ae.data);w.generateMipmaps=!1}else Ke?(lt&&t.texStorage2D(i.TEXTURE_2D,Le,ze,xe.width,xe.height),W&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe.width,xe.height,Ne,je,xe.data)):t.texImage2D(i.TEXTURE_2D,0,ze,xe.width,xe.height,0,Ne,je,xe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ke&&lt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,ze,rt[0].width,rt[0].height,xe.depth);for(let re=0,ge=rt.length;re<ge;re++)if(Ae=rt[re],w.format!==Bn)if(Ne!==null)if(Ke){if(W)if(w.layerUpdates.size>0){let Be=Qf(Ae.width,Ae.height,w.format,w.type);for(let Fe of w.layerUpdates){let dt=Ae.data.subarray(Fe*Be/Ae.data.BYTES_PER_ELEMENT,(Fe+1)*Be/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,Fe,Ae.width,Ae.height,1,Ne,dt,0,0)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,Ae.width,Ae.height,xe.depth,Ne,Ae.data,0,0)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,ze,Ae.width,Ae.height,xe.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ke?W&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,Ae.width,Ae.height,xe.depth,Ne,je,Ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,ze,Ae.width,Ae.height,xe.depth,0,Ne,je,Ae.data)}else{Ke&&lt&&t.texStorage2D(i.TEXTURE_2D,Le,ze,rt[0].width,rt[0].height);for(let re=0,ge=rt.length;re<ge;re++)Ae=rt[re],w.format!==Bn?Ne!==null?Ke?W&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,Ae.width,Ae.height,Ne,Ae.data):t.compressedTexImage2D(i.TEXTURE_2D,re,ze,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ke?W&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,Ae.width,Ae.height,Ne,je,Ae.data):t.texImage2D(i.TEXTURE_2D,re,ze,Ae.width,Ae.height,0,Ne,je,Ae.data)}else if(w.isDataArrayTexture)if(Ke){if(lt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,ze,xe.width,xe.height,xe.depth),W)if(w.layerUpdates.size>0){let re=Qf(xe.width,xe.height,w.format,w.type);for(let ge of w.layerUpdates){let Be=xe.data.subarray(ge*re/xe.data.BYTES_PER_ELEMENT,(ge+1)*re/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ge,xe.width,xe.height,1,Ne,je,Be)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Ne,je,xe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ze,xe.width,xe.height,xe.depth,0,Ne,je,xe.data);else if(w.isData3DTexture)Ke?(lt&&t.texStorage3D(i.TEXTURE_3D,Le,ze,xe.width,xe.height,xe.depth),W&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Ne,je,xe.data)):t.texImage3D(i.TEXTURE_3D,0,ze,xe.width,xe.height,xe.depth,0,Ne,je,xe.data);else if(w.isFramebufferTexture){if(lt)if(Ke)t.texStorage2D(i.TEXTURE_2D,Le,ze,xe.width,xe.height);else{let re=xe.width,ge=xe.height;for(let Be=0;Be<Le;Be++)t.texImage2D(i.TEXTURE_2D,Be,ze,re,ge,0,Ne,je,null),re>>=1,ge>>=1}}else if(rt.length>0){if(Ke&&lt){let re=Se(rt[0]);t.texStorage2D(i.TEXTURE_2D,Le,ze,re.width,re.height)}for(let re=0,ge=rt.length;re<ge;re++)Ae=rt[re],Ke?W&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,Ne,je,Ae):t.texImage2D(i.TEXTURE_2D,re,ze,Ne,je,Ae);w.generateMipmaps=!1}else if(Ke){if(lt){let re=Se(xe);t.texStorage2D(i.TEXTURE_2D,Le,ze,re.width,re.height)}W&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ne,je,xe)}else t.texImage2D(i.TEXTURE_2D,0,ze,Ne,je,xe);m(w)&&y(ee),Ee.__version=he.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function q(D,w,k){if(w.image.length!==6)return;let ee=G(D,w),pe=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+k);let he=n.get(pe);if(pe.version!==he.__version||ee===!0){t.activeTexture(i.TEXTURE0+k);let Ee=vt.getPrimaries(vt.workingColorSpace),Re=w.colorSpace===Gn?null:vt.getPrimaries(w.colorSpace),Te=w.colorSpace===Gn||Ee===Re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let Ze=w.isCompressedTexture||w.image[0].isCompressedTexture,xe=w.image[0]&&w.image[0].isDataTexture,Ne=[];for(let ge=0;ge<6;ge++)!Ze&&!xe?Ne[ge]=g(w.image[ge],!0,s.maxCubemapSize):Ne[ge]=xe?w.image[ge].image:w.image[ge],Ne[ge]=_e(w,Ne[ge]);let je=Ne[0],ze=o.convert(w.format,w.colorSpace),Ae=o.convert(w.type),rt=b(w.internalFormat,ze,Ae,w.colorSpace),Ke=w.isVideoTexture!==!0,lt=he.__version===void 0||ee===!0,W=pe.dataReady,Le=E(w,je);se(i.TEXTURE_CUBE_MAP,w);let re;if(Ze){Ke&&lt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,rt,je.width,je.height);for(let ge=0;ge<6;ge++){re=Ne[ge].mipmaps;for(let Be=0;Be<re.length;Be++){let Fe=re[Be];w.format!==Bn?ze!==null?Ke?W&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be,0,0,Fe.width,Fe.height,ze,Fe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be,rt,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ke?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be,0,0,Fe.width,Fe.height,ze,Ae,Fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be,rt,Fe.width,Fe.height,0,ze,Ae,Fe.data)}}}else{if(re=w.mipmaps,Ke&&lt){re.length>0&&Le++;let ge=Se(Ne[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Le,rt,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(xe){Ke?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Ne[ge].width,Ne[ge].height,ze,Ae,Ne[ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,rt,Ne[ge].width,Ne[ge].height,0,ze,Ae,Ne[ge].data);for(let Be=0;Be<re.length;Be++){let dt=re[Be].image[ge].image;Ke?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be+1,0,0,dt.width,dt.height,ze,Ae,dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be+1,rt,dt.width,dt.height,0,ze,Ae,dt.data)}}else{Ke?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ze,Ae,Ne[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,rt,ze,Ae,Ne[ge]);for(let Be=0;Be<re.length;Be++){let Fe=re[Be];Ke?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be+1,0,0,ze,Ae,Fe.image[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be+1,rt,ze,Ae,Fe.image[ge])}}}m(w)&&y(i.TEXTURE_CUBE_MAP),he.__version=pe.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function j(D,w,k,ee,pe,he){let Ee=o.convert(k.format,k.colorSpace),Re=o.convert(k.type),Te=b(k.internalFormat,Ee,Re,k.colorSpace);if(!n.get(w).__hasExternalTextures){let xe=Math.max(1,w.width>>he),Ne=Math.max(1,w.height>>he);pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?t.texImage3D(pe,he,Te,xe,Ne,w.depth,0,Ee,Re,null):t.texImage2D(pe,he,Te,xe,Ne,0,Ee,Re,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),te(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,pe,n.get(k).__webglTexture,0,Z(w)):(pe===i.TEXTURE_2D||pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,pe,n.get(k).__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function de(D,w,k){if(i.bindRenderbuffer(i.RENDERBUFFER,D),w.depthBuffer){let ee=w.depthTexture,pe=ee&&ee.isDepthTexture?ee.type:null,he=v(w.stencilBuffer,pe),Ee=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=Z(w);te(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re,he,w.width,w.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,he,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,he,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,D)}else{let ee=w.textures;for(let pe=0;pe<ee.length;pe++){let he=ee[pe],Ee=o.convert(he.format,he.colorSpace),Re=o.convert(he.type),Te=b(he.internalFormat,Ee,Re,he.colorSpace),Ze=Z(w);k&&te(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze,Te,w.width,w.height):te(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ze,Te,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Te,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Q(D,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),B(w.depthTexture,0);let ee=n.get(w.depthTexture).__webglTexture,pe=Z(w);if(w.depthTexture.format===pr)te(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0);else if(w.depthTexture.format===as)te(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function we(D){let w=n.get(D),k=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){let ee=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ee){let pe=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ee.removeEventListener("dispose",pe)};ee.addEventListener("dispose",pe),w.__depthDisposeCallback=pe}w.__boundDepthTexture=ee}if(D.depthTexture&&!w.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Q(w.__webglFramebuffer,D)}else if(k){w.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ee]),w.__webglDepthbuffer[ee]===void 0)w.__webglDepthbuffer[ee]=i.createRenderbuffer(),de(w.__webglDepthbuffer[ee],D,!1);else{let pe=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=w.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,he)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),de(w.__webglDepthbuffer,D,!1);else{let ee=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,pe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(D,w,k){let ee=n.get(D);w!==void 0&&j(ee.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&we(D)}function ce(D){let w=D.texture,k=n.get(D),ee=n.get(w);D.addEventListener("dispose",T);let pe=D.textures,he=D.isWebGLCubeRenderTarget===!0,Ee=pe.length>1;if(Ee||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=w.version,r.memory.textures++),he){k.__webglFramebuffer=[];for(let Re=0;Re<6;Re++)if(w.mipmaps&&w.mipmaps.length>0){k.__webglFramebuffer[Re]=[];for(let Te=0;Te<w.mipmaps.length;Te++)k.__webglFramebuffer[Re][Te]=i.createFramebuffer()}else k.__webglFramebuffer[Re]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){k.__webglFramebuffer=[];for(let Re=0;Re<w.mipmaps.length;Re++)k.__webglFramebuffer[Re]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let Re=0,Te=pe.length;Re<Te;Re++){let Ze=n.get(pe[Re]);Ze.__webglTexture===void 0&&(Ze.__webglTexture=i.createTexture(),r.memory.textures++)}if(D.samples>0&&te(D)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Re=0;Re<pe.length;Re++){let Te=pe[Re];k.__webglColorRenderbuffer[Re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[Re]);let Ze=o.convert(Te.format,Te.colorSpace),xe=o.convert(Te.type),Ne=b(Te.internalFormat,Ze,xe,Te.colorSpace,D.isXRRenderTarget===!0),je=Z(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,je,Ne,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,k.__webglColorRenderbuffer[Re])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),de(k.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),se(i.TEXTURE_CUBE_MAP,w);for(let Re=0;Re<6;Re++)if(w.mipmaps&&w.mipmaps.length>0)for(let Te=0;Te<w.mipmaps.length;Te++)j(k.__webglFramebuffer[Re][Te],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Te);else j(k.__webglFramebuffer[Re],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0);m(w)&&y(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let Re=0,Te=pe.length;Re<Te;Re++){let Ze=pe[Re],xe=n.get(Ze);t.bindTexture(i.TEXTURE_2D,xe.__webglTexture),se(i.TEXTURE_2D,Ze),j(k.__webglFramebuffer,D,Ze,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,0),m(Ze)&&y(i.TEXTURE_2D)}t.unbindTexture()}else{let Re=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Re=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Re,ee.__webglTexture),se(Re,w),w.mipmaps&&w.mipmaps.length>0)for(let Te=0;Te<w.mipmaps.length;Te++)j(k.__webglFramebuffer[Te],D,w,i.COLOR_ATTACHMENT0,Re,Te);else j(k.__webglFramebuffer,D,w,i.COLOR_ATTACHMENT0,Re,0);m(w)&&y(Re),t.unbindTexture()}D.depthBuffer&&we(D)}function me(D){let w=D.textures;for(let k=0,ee=w.length;k<ee;k++){let pe=w[k];if(m(pe)){let he=D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Ee=n.get(pe).__webglTexture;t.bindTexture(he,Ee),y(he),t.unbindTexture()}}}let J=[],_=[];function $(D){if(D.samples>0){if(te(D)===!1){let w=D.textures,k=D.width,ee=D.height,pe=i.COLOR_BUFFER_BIT,he=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(D),Re=w.length>1;if(Re)for(let Te=0;Te<w.length;Te++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Te=0;Te<w.length;Te++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(pe|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(pe|=i.STENCIL_BUFFER_BIT)),Re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Te]);let Ze=n.get(w[Te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ze,0)}i.blitFramebuffer(0,0,k,ee,0,0,k,ee,pe,i.NEAREST),c===!0&&(J.length=0,_.length=0,J.push(i.COLOR_ATTACHMENT0+Te),D.depthBuffer&&D.resolveDepthBuffer===!1&&(J.push(he),_.push(he),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,_)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,J))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Re)for(let Te=0;Te<w.length;Te++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Te]);let Ze=n.get(w[Te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,Ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){let w=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Z(D){return Math.min(s.maxSamples,D.samples)}function te(D){let w=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ye(D){let w=r.render.frame;h.get(D)!==w&&(h.set(D,w),D.update())}function _e(D,w){let k=D.colorSpace,ee=D.format,pe=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||k!==fs&&k!==Gn&&(vt.getTransfer(k)===zt?(ee!==Bn||pe!==Ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),w}function Se(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=S,this.setTexture2D=B,this.setTexture2DArray=C,this.setTexture3D=L,this.setTextureCube=H,this.rebindTextures=oe,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=me,this.updateMultisampleRenderTarget=$,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=j,this.useMultisampledRTT=te}function yv(i,e){function t(n,s=Gn){let o,r=vt.getTransfer(s);if(n===Ei)return i.UNSIGNED_BYTE;if(n===ch)return i.UNSIGNED_SHORT_4_4_4_4;if(n===hh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vd)return i.BYTE;if(n===xd)return i.SHORT;if(n===ho)return i.UNSIGNED_SHORT;if(n===lh)return i.INT;if(n===Cs)return i.UNSIGNED_INT;if(n===bi)return i.FLOAT;if(n===$t)return i.HALF_FLOAT;if(n===Md)return i.ALPHA;if(n===Ed)return i.RGB;if(n===Bn)return i.RGBA;if(n===Sd)return i.LUMINANCE;if(n===_d)return i.LUMINANCE_ALPHA;if(n===pr)return i.DEPTH_COMPONENT;if(n===as)return i.DEPTH_STENCIL;if(n===Td)return i.RED;if(n===fh)return i.RED_INTEGER;if(n===wd)return i.RG;if(n===dh)return i.RG_INTEGER;if(n===uh)return i.RGBA_INTEGER;if(n===_a||n===Ta||n===wa||n===Ra)if(r===zt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===_a)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ta)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ra)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===_a)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ta)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wa)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ra)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Gc||n===Vc||n===Wc||n===Xc)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Gc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yc||n===qc||n===Zc)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Yc||n===qc)return r===zt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Zc)return r===zt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Kc||n===Jc||n===jc||n===Qc||n===$c||n===e0||n===t0||n===n0||n===i0||n===s0||n===r0||n===o0||n===a0||n===l0)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Kc)return r===zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jc)return r===zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jc)return r===zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qc)return r===zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$c)return r===zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===e0)return r===zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===t0)return r===zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===n0)return r===zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===i0)return r===zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===s0)return r===zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===r0)return r===zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===o0)return r===zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===a0)return r===zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===l0)return r===zt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Aa||n===c0||n===h0)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(n===Aa)return r===zt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===c0)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===h0)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rd||n===f0||n===d0||n===u0)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(n===Aa)return o.COMPRESSED_RED_RGTC1_EXT;if(n===f0)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===d0)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===u0)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===os?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function Ev(i,e){function t(m,y){m.matrixAutoUpdate===!0&&m.updateMatrix(),y.value.copy(m.matrix)}function n(m,y){y.color.getRGB(m.fogColor.value,Id(i)),y.isFog?(m.fogNear.value=y.near,m.fogFar.value=y.far):y.isFogExp2&&(m.fogDensity.value=y.density)}function s(m,y,b,v,E){y.isMeshBasicMaterial||y.isMeshLambertMaterial?o(m,y):y.isMeshToonMaterial?(o(m,y),f(m,y)):y.isMeshPhongMaterial?(o(m,y),h(m,y)):y.isMeshStandardMaterial?(o(m,y),d(m,y),y.isMeshPhysicalMaterial&&u(m,y,E)):y.isMeshMatcapMaterial?(o(m,y),p(m,y)):y.isMeshDepthMaterial?o(m,y):y.isMeshDistanceMaterial?(o(m,y),g(m,y)):y.isMeshNormalMaterial?o(m,y):y.isLineBasicMaterial?(r(m,y),y.isLineDashedMaterial&&a(m,y)):y.isPointsMaterial?c(m,y,b,v):y.isSpriteMaterial?l(m,y):y.isShadowMaterial?(m.color.value.copy(y.color),m.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function o(m,y){m.opacity.value=y.opacity,y.color&&m.diffuse.value.copy(y.color),y.emissive&&m.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(m.map.value=y.map,t(y.map,m.mapTransform)),y.alphaMap&&(m.alphaMap.value=y.alphaMap,t(y.alphaMap,m.alphaMapTransform)),y.bumpMap&&(m.bumpMap.value=y.bumpMap,t(y.bumpMap,m.bumpMapTransform),m.bumpScale.value=y.bumpScale,y.side===bn&&(m.bumpScale.value*=-1)),y.normalMap&&(m.normalMap.value=y.normalMap,t(y.normalMap,m.normalMapTransform),m.normalScale.value.copy(y.normalScale),y.side===bn&&m.normalScale.value.negate()),y.displacementMap&&(m.displacementMap.value=y.displacementMap,t(y.displacementMap,m.displacementMapTransform),m.displacementScale.value=y.displacementScale,m.displacementBias.value=y.displacementBias),y.emissiveMap&&(m.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,m.emissiveMapTransform)),y.specularMap&&(m.specularMap.value=y.specularMap,t(y.specularMap,m.specularMapTransform)),y.alphaTest>0&&(m.alphaTest.value=y.alphaTest);let b=e.get(y),v=b.envMap,E=b.envMapRotation;v&&(m.envMap.value=v,ws.copy(E),ws.x*=-1,ws.y*=-1,ws.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),m.envMapRotation.value.setFromMatrix4(Mv.makeRotationFromEuler(ws)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=y.reflectivity,m.ior.value=y.ior,m.refractionRatio.value=y.refractionRatio),y.lightMap&&(m.lightMap.value=y.lightMap,m.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,m.lightMapTransform)),y.aoMap&&(m.aoMap.value=y.aoMap,m.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,m.aoMapTransform))}function r(m,y){m.diffuse.value.copy(y.color),m.opacity.value=y.opacity,y.map&&(m.map.value=y.map,t(y.map,m.mapTransform))}function a(m,y){m.dashSize.value=y.dashSize,m.totalSize.value=y.dashSize+y.gapSize,m.scale.value=y.scale}function c(m,y,b,v){m.diffuse.value.copy(y.color),m.opacity.value=y.opacity,m.size.value=y.size*b,m.scale.value=v*.5,y.map&&(m.map.value=y.map,t(y.map,m.uvTransform)),y.alphaMap&&(m.alphaMap.value=y.alphaMap,t(y.alphaMap,m.alphaMapTransform)),y.alphaTest>0&&(m.alphaTest.value=y.alphaTest)}function l(m,y){m.diffuse.value.copy(y.color),m.opacity.value=y.opacity,m.rotation.value=y.rotation,y.map&&(m.map.value=y.map,t(y.map,m.mapTransform)),y.alphaMap&&(m.alphaMap.value=y.alphaMap,t(y.alphaMap,m.alphaMapTransform)),y.alphaTest>0&&(m.alphaTest.value=y.alphaTest)}function h(m,y){m.specular.value.copy(y.specular),m.shininess.value=Math.max(y.shininess,1e-4)}function f(m,y){y.gradientMap&&(m.gradientMap.value=y.gradientMap)}function d(m,y){m.metalness.value=y.metalness,y.metalnessMap&&(m.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,m.metalnessMapTransform)),m.roughness.value=y.roughness,y.roughnessMap&&(m.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,m.roughnessMapTransform)),y.envMap&&(m.envMapIntensity.value=y.envMapIntensity)}function u(m,y,b){m.ior.value=y.ior,y.sheen>0&&(m.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),m.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(m.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,m.sheenColorMapTransform)),y.sheenRoughnessMap&&(m.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,m.sheenRoughnessMapTransform))),y.clearcoat>0&&(m.clearcoat.value=y.clearcoat,m.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(m.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,m.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(m.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===bn&&m.clearcoatNormalScale.value.negate())),y.dispersion>0&&(m.dispersion.value=y.dispersion),y.iridescence>0&&(m.iridescence.value=y.iridescence,m.iridescenceIOR.value=y.iridescenceIOR,m.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(m.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,m.iridescenceMapTransform)),y.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),y.transmission>0&&(m.transmission.value=y.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),y.transmissionMap&&(m.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,m.transmissionMapTransform)),m.thickness.value=y.thickness,y.thicknessMap&&(m.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=y.attenuationDistance,m.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(m.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(m.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=y.specularIntensity,m.specularColor.value.copy(y.specularColor),y.specularColorMap&&(m.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,m.specularColorMapTransform)),y.specularIntensityMap&&(m.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,y){y.matcap&&(m.matcap.value=y.matcap)}function g(m,y){let b=e.get(y).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Sv(i,e,t,n){let s={},o={},r=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,v){let E=v.program;n.uniformBlockBinding(b,E)}function l(b,v){let E=s[b.id];E===void 0&&(p(b),E=h(b),s[b.id]=E,b.addEventListener("dispose",m));let I=v.program;n.updateUBOMapping(b,I);let T=e.render.frame;o[b.id]!==T&&(d(b),o[b.id]=T)}function h(b){let v=f();b.__bindingPointIndex=v;let E=i.createBuffer(),I=b.__size,T=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,I,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,E),E}function f(){for(let b=0;b<a;b++)if(r.indexOf(b)===-1)return r.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let v=s[b.id],E=b.uniforms,I=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let T=0,A=E.length;T<A;T++){let M=Array.isArray(E[T])?E[T]:[E[T]];for(let U=0,x=M.length;U<x;U++){let S=M[U];if(u(S,T,U,I)===!0){let N=S.__offset,z=Array.isArray(S.value)?S.value:[S.value],B=0;for(let C=0;C<z.length;C++){let L=z[C],H=g(L);typeof L=="number"||typeof L=="boolean"?(S.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,N+B,S.__data)):L.isMatrix3?(S.__data[0]=L.elements[0],S.__data[1]=L.elements[1],S.__data[2]=L.elements[2],S.__data[3]=0,S.__data[4]=L.elements[3],S.__data[5]=L.elements[4],S.__data[6]=L.elements[5],S.__data[7]=0,S.__data[8]=L.elements[6],S.__data[9]=L.elements[7],S.__data[10]=L.elements[8],S.__data[11]=0):(L.toArray(S.__data,B),B+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,S.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(b,v,E,I){let T=b.value,A=v+"_"+E;if(I[A]===void 0)return typeof T=="number"||typeof T=="boolean"?I[A]=T:I[A]=T.clone(),!0;{let M=I[A];if(typeof T=="number"||typeof T=="boolean"){if(M!==T)return I[A]=T,!0}else if(M.equals(T)===!1)return M.copy(T),!0}return!1}function p(b){let v=b.uniforms,E=0,I=16;for(let A=0,M=v.length;A<M;A++){let U=Array.isArray(v[A])?v[A]:[v[A]];for(let x=0,S=U.length;x<S;x++){let N=U[x],z=Array.isArray(N.value)?N.value:[N.value];for(let B=0,C=z.length;B<C;B++){let L=z[B],H=g(L),O=E%I,Y=O%H.boundary,F=O+Y;E+=Y,F!==0&&I-F<H.storage&&(E+=I-F),N.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=E,E+=H.storage}}}let T=E%I;return T>0&&(E+=I-T),b.__size=E,b.__cache={},this}function g(b){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=48,v.storage=48):b.isMatrix4?(v.boundary=64,v.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),v}function m(b){let v=b.target;v.removeEventListener("dispose",m);let E=r.indexOf(v.__bindingPointIndex);r.splice(E,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete o[v.id]}function y(){for(let b in s)i.deleteBuffer(s[b]);r=[],s={},o={}}return{bind:c,update:l,dispose:y}}function ma(i,e,t,n,s,o){fr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?($r.x=o*fr.x-s*fr.y,$r.y=s*fr.x+o*fr.y):$r.copy(fr),i.copy(e),i.x+=$r.x,i.y+=$r.y,i.applyMatrix4(zd)}function ya(i,e,t,n,s,o){let r=i.geometry.attributes.position;if(Za.fromBufferAttribute(r,s),Ka.fromBufferAttribute(r,o),t.distanceSqToSegment(Za,Ka,Tc,nd)>n)return;Tc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Tc);if(!(c<e.near||c>e.far))return{distance:c,point:nd.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}function od(i,e,t,n,s,o,r){let a=L0.distanceSqToPoint(i);if(a<t){let c=new R;L0.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;o.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}function vh(){let i=0,e=0,t=0,n=0;function s(o,r,a,c){i=o,e=a,t=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,h,f){let d=(r-o)/l-(a-o)/(l+h)+(a-r)/h,u=(a-r)/h-(c-r)/(h+f)+(c-a)/f;d*=h,u*=h,s(r,a,d,u)},calc:function(o){let r=o*o,a=r*o;return i+e*o+t*r+n*a}}}function ad(i,e,t,n,s){let o=(n-e)*.5,r=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+o+r)*c+(-3*t+3*n-2*o-r)*a+o*i+t}function _v(i,e){let t=1-i;return t*t*e}function Tv(i,e){return 2*(1-i)*i*e}function wv(i,e){return i*i*e}function ao(i,e,t,n){return _v(i,e)+Tv(i,t)+wv(i,n)}function Rv(i,e){let t=1-i;return t*t*t*e}function Av(i,e){let t=1-i;return 3*t*t*i*e}function Cv(i,e){return 3*(1-i)*i*i*e}function Pv(i,e){return i*i*i*e}function lo(i,e,t,n,s){return Rv(i,e)+Av(i,t)+Cv(i,n)+Pv(i,s)}function Od(i,e,t,n,s){let o,r;if(s===qv(i,e,t,n)>0)for(o=e;o<t;o+=n)r=ld(o,i[o],i[o+1],r);else for(o=t-n;o>=e;o-=n)r=ld(o,i[o],i[o+1],r);return r&&pl(r,r.next)&&(bo(r),r=r.next),r}function Us(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(pl(t,t.next)||Zt(t.prev,t,t.next)===0)){if(bo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function vo(i,e,t,n,s,o,r){if(!i)return;!r&&o&&Fv(i,n,s,o);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,o?Lv(i,n,s,o):Dv(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),bo(i),i=l.next,a=l.next;continue}if(i=l,i===a){r?r===1?(i=Nv(Us(i),e,t),vo(i,e,t,n,s,o,2)):r===2&&Uv(i,e,t,n,s,o):vo(Us(i),e,t,n,s,o,1);break}}}function Dv(i){let e=i.prev,t=i,n=i.next;if(Zt(e,t,n)>=0)return!1;let s=e.x,o=t.x,r=n.x,a=e.y,c=t.y,l=n.y,h=s<o?s<r?s:r:o<r?o:r,f=a<c?a<l?a:l:c<l?c:l,d=s>o?s>r?s:r:o>r?o:r,u=a>c?a>l?a:l:c>l?c:l,p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=f&&p.y<=u&&ur(s,a,o,c,r,l,p.x,p.y)&&Zt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Lv(i,e,t,n){let s=i.prev,o=i,r=i.next;if(Zt(s,o,r)>=0)return!1;let a=s.x,c=o.x,l=r.x,h=s.y,f=o.y,d=r.y,u=a<c?a<l?a:l:c<l?c:l,p=h<f?h<d?h:d:f<d?f:d,g=a>c?a>l?a:l:c>l?c:l,m=h>f?h>d?h:d:f>d?f:d,y=B0(u,p,e,t,n),b=B0(g,m,e,t,n),v=i.prevZ,E=i.nextZ;for(;v&&v.z>=y&&E&&E.z<=b;){if(v.x>=u&&v.x<=g&&v.y>=p&&v.y<=m&&v!==s&&v!==r&&ur(a,h,c,f,l,d,v.x,v.y)&&Zt(v.prev,v,v.next)>=0||(v=v.prevZ,E.x>=u&&E.x<=g&&E.y>=p&&E.y<=m&&E!==s&&E!==r&&ur(a,h,c,f,l,d,E.x,E.y)&&Zt(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;v&&v.z>=y;){if(v.x>=u&&v.x<=g&&v.y>=p&&v.y<=m&&v!==s&&v!==r&&ur(a,h,c,f,l,d,v.x,v.y)&&Zt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;E&&E.z<=b;){if(E.x>=u&&E.x<=g&&E.y>=p&&E.y<=m&&E!==s&&E!==r&&ur(a,h,c,f,l,d,E.x,E.y)&&Zt(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function Nv(i,e,t){let n=i;do{let s=n.prev,o=n.next.next;!pl(s,o)&&Bd(s,n,n.next,o)&&xo(s,o)&&xo(o,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(o.i/t|0),bo(n),bo(n.next),n=i=o),n=n.next}while(n!==i);return Us(n)}function Uv(i,e,t,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Wv(r,a)){let c=kd(r,a);r=Us(r,r.next),c=Us(c,c.next),vo(r,e,t,n,s,o,0),vo(c,e,t,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function Hv(i,e,t,n){let s=[],o,r,a,c,l;for(o=0,r=e.length;o<r;o++)a=e[o]*n,c=o<r-1?e[o+1]*n:i.length,l=Od(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Vv(l));for(s.sort(zv),o=0;o<s.length;o++)t=Ov(s[o],t);return t}function zv(i,e){return i.x-e.x}function Ov(i,e){let t=Bv(i,e);if(!t)return e;let n=kd(t,i);return Us(n,n.next),Us(t,t.next)}function Bv(i,e){let t=e,n=-1/0,s,o=i.x,r=i.y;do{if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=o&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===o))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,f;t=s;do o>=t.x&&t.x>=c&&o!==t.x&&ur(r<l?o:n,r,c,l,r<l?n:o,r,t.x,t.y)&&(f=Math.abs(r-t.y)/(o-t.x),xo(t,i)&&(f<h||f===h&&(t.x>s.x||t.x===s.x&&kv(s,t)))&&(s=t,h=f)),t=t.next;while(t!==a);return s}function kv(i,e){return Zt(i.prev,i,e.prev)<0&&Zt(e.next,i,i.next)<0}function Fv(i,e,t,n){let s=i;do s.z===0&&(s.z=B0(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Gv(s)}function Gv(i){let e,t,n,s,o,r,a,c,l=1;do{for(t=i,i=null,o=null,r=0;t;){for(r++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,c--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;t=n}o.nextZ=null,l*=2}while(r>1);return i}function B0(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Vv(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ur(i,e,t,n,s,o,r,a){return(s-r)*(e-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(t-r)*(e-a)&&(t-r)*(o-a)>=(s-r)*(n-a)}function Wv(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Xv(i,e)&&(xo(i,e)&&xo(e,i)&&Yv(i,e)&&(Zt(i.prev,i,e.prev)||Zt(i,e.prev,e))||pl(i,e)&&Zt(i.prev,i,i.next)>0&&Zt(e.prev,e,e.next)>0)}function Zt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function pl(i,e){return i.x===e.x&&i.y===e.y}function Bd(i,e,t,n){let s=Ea(Zt(i,e,t)),o=Ea(Zt(i,e,n)),r=Ea(Zt(t,n,i)),a=Ea(Zt(t,n,e));return!!(s!==o&&r!==a||s===0&&Ma(i,t,e)||o===0&&Ma(i,n,e)||r===0&&Ma(t,i,n)||a===0&&Ma(t,e,n))}function Ma(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ea(i){return i>0?1:i<0?-1:0}function Xv(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Bd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function xo(i,e){return Zt(i.prev,i,i.next)<0?Zt(i,e,i.next)>=0&&Zt(i,i.prev,e)>=0:Zt(i,e,i.prev)<0||Zt(i,i.next,e)<0}function Yv(i,e){let t=i,n=!1,s=(i.x+e.x)/2,o=(i.y+e.y)/2;do t.y>o!=t.next.y>o&&t.next.y!==t.y&&s<(t.next.x-t.x)*(o-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function kd(i,e){let t=new k0(i.i,i.x,i.y),n=new k0(e.i,e.x,e.y),s=i.next,o=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,o.next=n,n.prev=o,n}function ld(i,e,t,n){let s=new k0(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function bo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function k0(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function qv(i,e,t,n){let s=0;for(let o=e,r=t-n;o<t;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}function cd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function hd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function Kv(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let o=i[n];t.shapes.push(o.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function Jv(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}function Sa(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function jv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function pd(){return performance.now()}var eh,Bs,ks,Up,sf,Hp,md,th,Vi,Mi,bn,xt,cn,Nn,Mn,rf,of,nh,li,zp,Op,Bp,kp,Pr,Fp,Gp,Vp,Ic,Dc,cl,Wp,hl,Xp,Yp,qp,Zp,Kp,Jp,Lc,Nc,Uc,yr,Hc,zc,Oc,Bc,gd,jp,Qp,ss,ih,sh,rh,_o,$p,oh,ah,yd,vr,xr,co,kc,fl,hn,ci,Fc,sn,em,Yo,xn,Kl,Wi,Ei,vd,xd,ho,lh,Cs,bi,$t,ch,hh,os,bd,Md,Ed,Bn,Sd,_d,pr,as,Td,fh,wd,dh,uh,_a,Ta,wa,Ra,Gc,Vc,Wc,Xc,Yc,qc,Zc,Kc,Jc,jc,Qc,$c,e0,t0,n0,i0,s0,r0,o0,a0,l0,Aa,c0,h0,Rd,f0,d0,u0,Pa,p0,Jl,af,lf,cf,tm,nm,ph,im,Gn,Ln,fs,mh,dl,Ia,zt,Da,La,Zs,hf,sm,rm,om,Ad,am,lm,cm,hm,m0,ff,Xi,Na,Yi,In,df,so,br,To,le,ft,jl,uf,pf,mf,qr,Im,vt,Ks,g0,Dm,Ha,Lm,wn,Mt,y0,Vt,za,v0,En,R,ec,gf,Ps,Oi,gi,qo,Js,js,Qs,ji,Qi,Ms,Zr,Zo,Ko,Es,Nm,Kr,nc,Is,Bi,ic,Jo,$i,sc,jo,rc,Ds,$e,$s,yi,Um,Hm,es,Qo,Jn,yf,vf,Vn,Oa,zm,xf,er,ki,$o,Jr,Om,Bm,bf,Mf,Ef,Sf,km,tr,oc,rn,vi,Fi,ac,Gi,nr,ir,_f,lc,cc,hc,fc,dc,uc,is,Pd,ts,ea,De,Dn,Fm,Si,bt,tn,ta,Xt,Ba,ka,st,Gm,ai,mc,sr,jn,jr,vn,wt,Tf,Ss,na,wf,ia,sa,ra,gc,oa,Rf,aa,X,ve,on,Xm,Ym,ot,Fa,ns,Af,Cf,ln,rr,or,x0,Ga,b0,yc,qm,Zm,Qn,_s,ca,fo,tt,Jm,jm,Qm,$m,eg,tg,ng,ig,sg,rg,og,ag,lg,cg,hg,fg,dg,ug,pg,mg,gg,yg,vg,xg,bg,Mg,Eg,Sg,_g,Tg,wg,Rg,Ag,Cg,Pg,Ig,Dg,Lg,Ng,Ug,Hg,zg,Og,Bg,kg,Fg,Gg,Vg,Wg,Xg,Yg,qg,Zg,Kg,Jg,jg,Qg,$g,e1,t1,n1,i1,s1,r1,o1,a1,l1,c1,h1,f1,d1,u1,p1,m1,g1,y1,v1,x1,b1,M1,E1,S1,_1,T1,w1,R1,A1,C1,P1,I1,D1,L1,N1,U1,H1,z1,O1,B1,k1,F1,G1,V1,W1,X1,Y1,q1,Z1,K1,J1,j1,Q1,$1,e2,t2,n2,i2,s2,r2,o2,a2,l2,c2,h2,f2,d2,u2,p2,m2,g2,y2,v2,x2,b2,M2,E2,S2,_2,T2,w2,R2,A2,ht,Oe,Ci,ha,Ts,C2,Er,dr,Pf,As,vc,If,xc,bc,Mc,Ec,Rs,ar,Df,Sr,_r,Ld,Hf,Nd,Ud,Hd,zf,Of,Bf,kf,Ff,M0,E0,S0,Sc,gr,Dy,Ly,da,Gy,Vy,Xy,$y,T0,w0,ov,R0,A0,hv,fv,uv,C0,Qe,vv,oo,xv,bv,P0,I0,ws,Mv,Va,Wa,Xa,Ya,zn,uo,po,lr,Qr,cr,hr,fr,$r,zd,ua,eo,pa,$f,_c,ed,qa,ls,mo,Za,Ka,td,to,ga,Tc,nd,D0,id,sd,Ja,go,rd,L0,va,xa,Ls,Tr,hi,yo,N0,ba,wc,Rc,Ac,Rn,ja,U0,Qa,H0,$a,el,tl,nl,z0,Ns,O0,$n,cs,ke,ei,Ii,Iv,rs,Mo,Zv,wr,at,ut,Wn,il,It,fi,sl,Rr,F0,G0,V0,_i,Hs,W0,X0,Y0,rl,zs,q0,Z0,Qv,K0,Ar,ol,Cc,fd,dd,Eo,J0,al,ud,no,Pc,j0,Os,Q0,hs,Cr,xh,$v,bh,ex,tx,nx,ix,sx,rx,ox,$0,Wt,iM,So,ll,Et=pt(()=>{eh="169",Bs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ks={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Up=0,sf=1,Hp=2,md=1,th=2,Vi=3,Mi=0,bn=1,xt=2,cn=0,Nn=1,Mn=2,rf=3,of=4,nh=5,li=100,zp=101,Op=102,Bp=103,kp=104,Pr=200,Fp=201,Gp=202,Vp=203,Ic=204,Dc=205,cl=206,Wp=207,hl=208,Xp=209,Yp=210,qp=211,Zp=212,Kp=213,Jp=214,Lc=0,Nc=1,Uc=2,yr=3,Hc=4,zc=5,Oc=6,Bc=7,gd=0,jp=1,Qp=2,ss=0,ih=1,sh=2,rh=3,_o=4,$p=5,oh=6,ah=7,yd=300,vr=301,xr=302,co=303,kc=304,fl=306,hn=1e3,ci=1001,Fc=1002,sn=1003,em=1004,Yo=1005,xn=1006,Kl=1007,Wi=1008,Ei=1009,vd=1010,xd=1011,ho=1012,lh=1013,Cs=1014,bi=1015,$t=1016,ch=1017,hh=1018,os=1020,bd=35902,Md=1021,Ed=1022,Bn=1023,Sd=1024,_d=1025,pr=1026,as=1027,Td=1028,fh=1029,wd=1030,dh=1031,uh=1033,_a=33776,Ta=33777,wa=33778,Ra=33779,Gc=35840,Vc=35841,Wc=35842,Xc=35843,Yc=36196,qc=37492,Zc=37496,Kc=37808,Jc=37809,jc=37810,Qc=37811,$c=37812,e0=37813,t0=37814,n0=37815,i0=37816,s0=37817,r0=37818,o0=37819,a0=37820,l0=37821,Aa=36492,c0=36494,h0=36495,Rd=36283,f0=36284,d0=36285,u0=36286,Pa=2300,p0=2301,Jl=2302,af=2400,lf=2401,cf=2402,tm=3200,nm=3201,ph=0,im=1,Gn="",Ln="srgb",fs="srgb-linear",mh="display-p3",dl="display-p3-linear",Ia="linear",zt="srgb",Da="rec709",La="p3",Zs=7680,hf=519,sm=512,rm=513,om=514,Ad=515,am=516,lm=517,cm=518,hm=519,m0=35044,ff="300 es",Xi=2e3,Na=2001,Yi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,e);e.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],df=1234567,so=Math.PI/180,br=180/Math.PI;To={DEG2RAD:so,RAD2DEG:br,generateUUID:Pi,clamp:nn,euclideanModulo:gh,mapLinear:fm,inverseLerp:dm,lerp:ro,damp:um,pingpong:pm,smoothstep:mm,smootherstep:gm,randInt:ym,randFloat:vm,randFloatSpread:xm,seededRandom:bm,degToRad:Mm,radToDeg:Em,isPowerOfTwo:Sm,ceilPowerOfTwo:_m,floorPowerOfTwo:Tm,setQuaternionFromProperEuler:wm,normalize:Pt,denormalize:xi},le=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),o=this.x-e.x,r=this.y-e.y;return this.x=o*n-r*s+e.x,this.y=o*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ft=class i{constructor(e,t,n,s,o,r,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,r,a,c,l)}set(e,t,n,s,o,r,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=o,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],d=n[2],u=n[5],p=n[8],g=s[0],m=s[3],y=s[6],b=s[1],v=s[4],E=s[7],I=s[2],T=s[5],A=s[8];return o[0]=r*g+a*b+c*I,o[3]=r*m+a*v+c*T,o[6]=r*y+a*E+c*A,o[1]=l*g+h*b+f*I,o[4]=l*m+h*v+f*T,o[7]=l*y+h*E+f*A,o[2]=d*g+u*b+p*I,o[5]=d*m+u*v+p*T,o[8]=d*y+u*E+p*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*r*h-t*a*l-n*o*h+n*a*c+s*o*l-s*r*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=h*r-a*l,d=a*c-h*o,u=l*o-r*c,p=t*f+n*d+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=f*g,e[1]=(s*l-h*n)*g,e[2]=(a*n-s*r)*g,e[3]=d*g,e[4]=(h*t-s*c)*g,e[5]=(s*o-a*t)*g,e[6]=u*g,e[7]=(n*c-l*t)*g,e[8]=(r*t-n*o)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,o,r,a){let c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+e,-s*l,s*c,-s*(-l*r+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(jl.makeScale(e,t)),this}rotate(e){return this.premultiply(jl.makeRotation(-e)),this}translate(e,t){return this.premultiply(jl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},jl=new ft;uf={};pf=new ft().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),mf=new ft().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),qr={[fs]:{transfer:Ia,primaries:Da,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[Ln]:{transfer:zt,primaries:Da,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[dl]:{transfer:Ia,primaries:La,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(mf),fromReference:i=>i.applyMatrix3(pf)},[mh]:{transfer:zt,primaries:La,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(mf),fromReference:i=>i.applyMatrix3(pf).convertLinearToSRGB()}},Im=new Set([fs,dl]),vt={enabled:!0,_workingColorSpace:fs,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Im.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=qr[e].toReference,s=qr[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return qr[i].primaries},getTransfer:function(i){return i===Gn?Ia:qr[i].transfer},getLuminanceCoefficients:function(i,e=this._workingColorSpace){return i.fromArray(qr[e].luminanceCoefficients)}};g0=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ks===void 0&&(Ks=Ua("canvas")),Ks.width=e.width,Ks.height=e.height;let n=Ks.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ks}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ua("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=mr(o[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(mr(t[n]/255)*255):t[n]=mr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Dm=0,Ha=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=Pi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push($l(s[r].image)):o.push($l(s[r]))}else o=$l(s);n.url=o}return t||(e.images[this.uuid]=n),n}};Lm=0,wn=class i extends Yi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ci,s=ci,o=xn,r=Wi,a=Bn,c=Ei,l=i.DEFAULT_ANISOTROPY,h=Gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=Pi(),this.name="",this.source=new Ha(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hn:e.x=e.x-Math.floor(e.x);break;case ci:e.x=e.x<0?0:1;break;case Fc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hn:e.y=e.y-Math.floor(e.y);break;case ci:e.y=e.y<0?0:1;break;case Fc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=yd;wn.DEFAULT_ANISOTROPY=1;Mt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,o=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*o,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,o,c=e.elements,l=c[0],h=c[4],f=c[8],d=c[1],u=c[5],p=c[9],g=c[2],m=c[6],y=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+g)<.1&&Math.abs(p+m)<.1&&Math.abs(l+u+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,E=(u+1)/2,I=(y+1)/2,T=(h+d)/4,A=(f+g)/4,M=(p+m)/4;return v>E&&v>I?v<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(v),s=T/n,o=A/n):E>I?E<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(E),n=T/s,o=M/s):I<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(I),n=A/o,s=M/o),this.set(n,s,o,t),this}let b=Math.sqrt((m-p)*(m-p)+(f-g)*(f-g)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-p)/b,this.y=(f-g)/b,this.z=(d-h)/b,this.w=Math.acos((l+u+y-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},y0=class extends Yi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let o=new wn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ha(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vt=class extends y0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},za=class extends wn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},v0=class extends wn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},En=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,o,r,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],d=o[r+0],u=o[r+1],p=o[r+2],g=o[r+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=u,e[t+2]=p,e[t+3]=g;return}if(f!==g||c!==d||l!==u||h!==p){let m=1-a,y=c*d+l*u+h*p+f*g,b=y>=0?1:-1,v=1-y*y;if(v>Number.EPSILON){let I=Math.sqrt(v),T=Math.atan2(I,y*b);m=Math.sin(m*T)/I,a=Math.sin(a*T)/I}let E=a*b;if(c=c*m+d*E,l=l*m+u*E,h=h*m+p*E,f=f*m+g*E,m===1-a){let I=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=I,l*=I,h*=I,f*=I}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,o,r){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=o[r],d=o[r+1],u=o[r+2],p=o[r+3];return e[t]=a*p+h*f+c*u-l*d,e[t+1]=c*p+h*d+l*f-a*u,e[t+2]=l*p+h*u+a*d-c*f,e[t+3]=h*p-a*f-c*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,o=e._z,r=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(o/2),d=c(n/2),u=c(s/2),p=c(o/2);switch(r){case"XYZ":this._x=d*h*f+l*u*p,this._y=l*u*f-d*h*p,this._z=l*h*p+d*u*f,this._w=l*h*f-d*u*p;break;case"YXZ":this._x=d*h*f+l*u*p,this._y=l*u*f-d*h*p,this._z=l*h*p-d*u*f,this._w=l*h*f+d*u*p;break;case"ZXY":this._x=d*h*f-l*u*p,this._y=l*u*f+d*h*p,this._z=l*h*p+d*u*f,this._w=l*h*f-d*u*p;break;case"ZYX":this._x=d*h*f-l*u*p,this._y=l*u*f+d*h*p,this._z=l*h*p-d*u*f,this._w=l*h*f+d*u*p;break;case"YZX":this._x=d*h*f+l*u*p,this._y=l*u*f+d*h*p,this._z=l*h*p-d*u*f,this._w=l*h*f-d*u*p;break;case"XZY":this._x=d*h*f-l*u*p,this._y=l*u*f-d*h*p,this._z=l*h*p+d*u*f,this._w=l*h*f+d*u*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],o=t[8],r=t[1],a=t[5],c=t[9],l=t[2],h=t[6],f=t[10],d=n+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-c)*u,this._y=(o-l)*u,this._z=(r-s)*u}else if(n>a&&n>f){let u=2*Math.sqrt(1+n-a-f);this._w=(h-c)/u,this._x=.25*u,this._y=(s+r)/u,this._z=(o+l)/u}else if(a>f){let u=2*Math.sqrt(1+a-n-f);this._w=(o-l)/u,this._x=(s+r)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+f-n-a);this._w=(r-s)/u,this._x=(o+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,o=e._z,r=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+r*a+s*l-o*c,this._y=s*h+r*c+o*a-n*l,this._z=o*h+r*l+n*c-s*a,this._w=r*h-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,o=this._z,r=this._w,a=r*e._w+n*e._x+s*e._y+o*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;let c=1-a*a;if(c<=Number.EPSILON){let u=1-t;return this._w=u*r+t*this._w,this._x=u*n+t*this._x,this._y=u*s+t*this._y,this._z=u*o+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=r*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=o*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6]*s,this.y=o[1]*t+o[4]*n+o[7]*s,this.z=o[2]*t+o[5]*n+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,o=e.elements,r=1/(o[3]*t+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*t+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*t+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,o=e.x,r=e.y,a=e.z,c=e.w,l=2*(r*s-a*n),h=2*(a*t-o*s),f=2*(o*n-r*t);return this.x=t+c*l+r*f-a*h,this.y=n+c*h+a*l-o*f,this.z=s+c*f+o*h-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s,this.y=o[1]*t+o[5]*n+o[9]*s,this.z=o[2]*t+o[6]*n+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,o=e.z,r=t.x,a=t.y,c=t.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ec.copy(this).projectOnVector(e),this.sub(ec)}reflect(e){return this.sub(ec.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ec=new R,gf=new En,Ps=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let o=n.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,gi):gi.fromBufferAttribute(o,r),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qo.copy(n.boundingBox)),qo.applyMatrix4(e.matrixWorld),this.union(qo)}let s=e.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zr),Zo.subVectors(this.max,Zr),Js.subVectors(e.a,Zr),js.subVectors(e.b,Zr),Qs.subVectors(e.c,Zr),ji.subVectors(js,Js),Qi.subVectors(Qs,js),Ms.subVectors(Js,Qs);let t=[0,-ji.z,ji.y,0,-Qi.z,Qi.y,0,-Ms.z,Ms.y,ji.z,0,-ji.x,Qi.z,0,-Qi.x,Ms.z,0,-Ms.x,-ji.y,ji.x,0,-Qi.y,Qi.x,0,-Ms.y,Ms.x,0];return!tc(t,Js,js,Qs,Zo)||(t=[1,0,0,0,1,0,0,0,1],!tc(t,Js,js,Qs,Zo))?!1:(Ko.crossVectors(ji,Qi),t=[Ko.x,Ko.y,Ko.z],tc(t,Js,js,Qs,Zo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Oi=[new R,new R,new R,new R,new R,new R,new R,new R],gi=new R,qo=new Ps,Js=new R,js=new R,Qs=new R,ji=new R,Qi=new R,Ms=new R,Zr=new R,Zo=new R,Ko=new R,Es=new R;Nm=new Ps,Kr=new R,nc=new R,Is=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Nm.setFromPoints(e).getCenter(n);let s=0;for(let o=0,r=e.length;o<r;o++)s=Math.max(s,n.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Kr.subVectors(e,this.center);let t=Kr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Kr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Kr.copy(e.center).add(nc)),this.expandByPoint(Kr.copy(e.center).sub(nc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Bi=new R,ic=new R,Jo=new R,$i=new R,sc=new R,jo=new R,rc=new R,Ds=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bi.copy(this.origin).addScaledVector(this.direction,t),Bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ic.copy(e).add(t).multiplyScalar(.5),Jo.copy(t).sub(e).normalize(),$i.copy(this.origin).sub(ic);let o=e.distanceTo(t)*.5,r=-this.direction.dot(Jo),a=$i.dot(this.direction),c=-$i.dot(Jo),l=$i.lengthSq(),h=Math.abs(1-r*r),f,d,u,p;if(h>0)if(f=r*c-a,d=r*a-c,p=o*h,f>=0)if(d>=-p)if(d<=p){let g=1/h;f*=g,d*=g,u=f*(f+r*d+2*a)+d*(r*f+d+2*c)+l}else d=o,f=Math.max(0,-(r*d+a)),u=-f*f+d*(d+2*c)+l;else d=-o,f=Math.max(0,-(r*d+a)),u=-f*f+d*(d+2*c)+l;else d<=-p?(f=Math.max(0,-(-r*o+a)),d=f>0?-o:Math.min(Math.max(-o,-c),o),u=-f*f+d*(d+2*c)+l):d<=p?(f=0,d=Math.min(Math.max(-o,-c),o),u=d*(d+2*c)+l):(f=Math.max(0,-(r*o+a)),d=f>0?o:Math.min(Math.max(-o,-c),o),u=-f*f+d*(d+2*c)+l);else d=r>0?-o:o,f=Math.max(0,-(r*d+a)),u=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ic).addScaledVector(Jo,d),u}intersectSphere(e,t){Bi.subVectors(e.center,this.origin);let n=Bi.dot(this.direction),s=Bi.dot(Bi)-n*n,o=e.radius*e.radius;if(s>o)return null;let r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,o,r,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(o=(e.min.y-d.y)*h,r=(e.max.y-d.y)*h):(o=(e.max.y-d.y)*h,r=(e.min.y-d.y)*h),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),f>=0?(a=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Bi)!==null}intersectTriangle(e,t,n,s,o){sc.subVectors(t,e),jo.subVectors(n,e),rc.crossVectors(sc,jo);let r=this.direction.dot(rc),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;$i.subVectors(this.origin,e);let c=a*this.direction.dot(jo.crossVectors($i,jo));if(c<0)return null;let l=a*this.direction.dot(sc.cross($i));if(l<0||c+l>r)return null;let h=-a*$i.dot(rc);return h<0?null:this.at(h/r,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$e=class i{constructor(e,t,n,s,o,r,a,c,l,h,f,d,u,p,g,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,r,a,c,l,h,f,d,u,p,g,m)}set(e,t,n,s,o,r,a,c,l,h,f,d,u,p,g,m){let y=this.elements;return y[0]=e,y[4]=t,y[8]=n,y[12]=s,y[1]=o,y[5]=r,y[9]=a,y[13]=c,y[2]=l,y[6]=h,y[10]=f,y[14]=d,y[3]=u,y[7]=p,y[11]=g,y[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/$s.setFromMatrixColumn(e,0).length(),o=1/$s.setFromMatrixColumn(e,1).length(),r=1/$s.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*o,t[5]=n[5]*o,t[6]=n[6]*o,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,o=e.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(o),f=Math.sin(o);if(e.order==="XYZ"){let d=r*h,u=r*f,p=a*h,g=a*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=u+p*l,t[5]=d-g*l,t[9]=-a*c,t[2]=g-d*l,t[6]=p+u*l,t[10]=r*c}else if(e.order==="YXZ"){let d=c*h,u=c*f,p=l*h,g=l*f;t[0]=d+g*a,t[4]=p*a-u,t[8]=r*l,t[1]=r*f,t[5]=r*h,t[9]=-a,t[2]=u*a-p,t[6]=g+d*a,t[10]=r*c}else if(e.order==="ZXY"){let d=c*h,u=c*f,p=l*h,g=l*f;t[0]=d-g*a,t[4]=-r*f,t[8]=p+u*a,t[1]=u+p*a,t[5]=r*h,t[9]=g-d*a,t[2]=-r*l,t[6]=a,t[10]=r*c}else if(e.order==="ZYX"){let d=r*h,u=r*f,p=a*h,g=a*f;t[0]=c*h,t[4]=p*l-u,t[8]=d*l+g,t[1]=c*f,t[5]=g*l+d,t[9]=u*l-p,t[2]=-l,t[6]=a*c,t[10]=r*c}else if(e.order==="YZX"){let d=r*c,u=r*l,p=a*c,g=a*l;t[0]=c*h,t[4]=g-d*f,t[8]=p*f+u,t[1]=f,t[5]=r*h,t[9]=-a*h,t[2]=-l*h,t[6]=u*f+p,t[10]=d-g*f}else if(e.order==="XZY"){let d=r*c,u=r*l,p=a*c,g=a*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=d*f+g,t[5]=r*h,t[9]=u*f-p,t[2]=p*f-u,t[6]=a*h,t[10]=g*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Um,e,Hm)}lookAt(e,t,n){let s=this.elements;return Jn.subVectors(e,t),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),es.crossVectors(n,Jn),es.lengthSq()===0&&(Math.abs(n.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),es.crossVectors(n,Jn)),es.normalize(),Qo.crossVectors(Jn,es),s[0]=es.x,s[4]=Qo.x,s[8]=Jn.x,s[1]=es.y,s[5]=Qo.y,s[9]=Jn.y,s[2]=es.z,s[6]=Qo.z,s[10]=Jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],d=n[9],u=n[13],p=n[2],g=n[6],m=n[10],y=n[14],b=n[3],v=n[7],E=n[11],I=n[15],T=s[0],A=s[4],M=s[8],U=s[12],x=s[1],S=s[5],N=s[9],z=s[13],B=s[2],C=s[6],L=s[10],H=s[14],O=s[3],Y=s[7],F=s[11],se=s[15];return o[0]=r*T+a*x+c*B+l*O,o[4]=r*A+a*S+c*C+l*Y,o[8]=r*M+a*N+c*L+l*F,o[12]=r*U+a*z+c*H+l*se,o[1]=h*T+f*x+d*B+u*O,o[5]=h*A+f*S+d*C+u*Y,o[9]=h*M+f*N+d*L+u*F,o[13]=h*U+f*z+d*H+u*se,o[2]=p*T+g*x+m*B+y*O,o[6]=p*A+g*S+m*C+y*Y,o[10]=p*M+g*N+m*L+y*F,o[14]=p*U+g*z+m*H+y*se,o[3]=b*T+v*x+E*B+I*O,o[7]=b*A+v*S+E*C+I*Y,o[11]=b*M+v*N+E*L+I*F,o[15]=b*U+v*z+E*H+I*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],o=e[12],r=e[1],a=e[5],c=e[9],l=e[13],h=e[2],f=e[6],d=e[10],u=e[14],p=e[3],g=e[7],m=e[11],y=e[15];return p*(+o*c*f-s*l*f-o*a*d+n*l*d+s*a*u-n*c*u)+g*(+t*c*u-t*l*d+o*r*d-s*r*u+s*l*h-o*c*h)+m*(+t*l*f-t*a*u-o*r*f+n*r*u+o*a*h-n*l*h)+y*(-s*a*h-t*c*f+t*a*d+s*r*f-n*r*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=e[9],d=e[10],u=e[11],p=e[12],g=e[13],m=e[14],y=e[15],b=f*m*l-g*d*l+g*c*u-a*m*u-f*c*y+a*d*y,v=p*d*l-h*m*l-p*c*u+r*m*u+h*c*y-r*d*y,E=h*g*l-p*f*l+p*a*u-r*g*u-h*a*y+r*f*y,I=p*f*c-h*g*c-p*a*d+r*g*d+h*a*m-r*f*m,T=t*b+n*v+s*E+o*I;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return e[0]=b*A,e[1]=(g*d*o-f*m*o-g*s*u+n*m*u+f*s*y-n*d*y)*A,e[2]=(a*m*o-g*c*o+g*s*l-n*m*l-a*s*y+n*c*y)*A,e[3]=(f*c*o-a*d*o-f*s*l+n*d*l+a*s*u-n*c*u)*A,e[4]=v*A,e[5]=(h*m*o-p*d*o+p*s*u-t*m*u-h*s*y+t*d*y)*A,e[6]=(p*c*o-r*m*o-p*s*l+t*m*l+r*s*y-t*c*y)*A,e[7]=(r*d*o-h*c*o+h*s*l-t*d*l-r*s*u+t*c*u)*A,e[8]=E*A,e[9]=(p*f*o-h*g*o-p*n*u+t*g*u+h*n*y-t*f*y)*A,e[10]=(r*g*o-p*a*o+p*n*l-t*g*l-r*n*y+t*a*y)*A,e[11]=(h*a*o-r*f*o-h*n*l+t*f*l+r*n*u-t*a*u)*A,e[12]=I*A,e[13]=(h*g*s-p*f*s+p*n*d-t*g*d-h*n*m+t*f*m)*A,e[14]=(p*a*s-r*g*s-p*n*c+t*g*c+r*n*m-t*a*m)*A,e[15]=(r*f*s-h*a*s+h*n*c-t*f*c-r*n*d+t*a*d)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,o=e.z;return t[0]*=n,t[4]*=s,t[8]*=o,t[1]*=n,t[5]*=s,t[9]*=o,t[2]*=n,t[6]*=s,t[10]*=o,t[3]*=n,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),o=1-n,r=e.x,a=e.y,c=e.z,l=o*r,h=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*r,0,l*c-s*a,h*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,o,r){return this.set(1,n,o,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,o=t._x,r=t._y,a=t._z,c=t._w,l=o+o,h=r+r,f=a+a,d=o*l,u=o*h,p=o*f,g=r*h,m=r*f,y=a*f,b=c*l,v=c*h,E=c*f,I=n.x,T=n.y,A=n.z;return s[0]=(1-(g+y))*I,s[1]=(u+E)*I,s[2]=(p-v)*I,s[3]=0,s[4]=(u-E)*T,s[5]=(1-(d+y))*T,s[6]=(m+b)*T,s[7]=0,s[8]=(p+v)*A,s[9]=(m-b)*A,s[10]=(1-(d+g))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,o=$s.set(s[0],s[1],s[2]).length(),r=$s.set(s[4],s[5],s[6]).length(),a=$s.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),e.x=s[12],e.y=s[13],e.z=s[14],yi.copy(this);let l=1/o,h=1/r,f=1/a;return yi.elements[0]*=l,yi.elements[1]*=l,yi.elements[2]*=l,yi.elements[4]*=h,yi.elements[5]*=h,yi.elements[6]*=h,yi.elements[8]*=f,yi.elements[9]*=f,yi.elements[10]*=f,t.setFromRotationMatrix(yi),n.x=o,n.y=r,n.z=a,this}makePerspective(e,t,n,s,o,r,a=Xi){let c=this.elements,l=2*o/(t-e),h=2*o/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),u,p;if(a===Xi)u=-(r+o)/(r-o),p=-2*r*o/(r-o);else if(a===Na)u=-r/(r-o),p=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,o,r,a=Xi){let c=this.elements,l=1/(t-e),h=1/(n-s),f=1/(r-o),d=(t+e)*l,u=(n+s)*h,p,g;if(a===Xi)p=(r+o)*f,g=-2*f;else if(a===Na)p=o*f,g=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=g,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},$s=new R,yi=new $e,Um=new R(0,0,0),Hm=new R(1,1,1),es=new R,Qo=new R,Jn=new R,yf=new $e,vf=new En,Vn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(nn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-nn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,o),this._z=0);break;case"ZXY":this._x=Math.asin(nn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-nn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(nn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,o)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-nn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vf.setFromEuler(this),this.setFromQuaternion(vf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";Oa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},zm=0,xf=new R,er=new En,ki=new $e,$o=new R,Jr=new R,Om=new R,Bm=new En,bf=new R(1,0,0),Mf=new R(0,1,0),Ef=new R(0,0,1),Sf={type:"added"},km={type:"removed"},tr={type:"childadded",child:null},oc={type:"childremoved",child:null},rn=class i extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new R,t=new Vn,n=new En,s=new R(1,1,1);function o(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $e},normalMatrix:{value:new ft}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return er.setFromAxisAngle(e,t),this.quaternion.multiply(er),this}rotateOnWorldAxis(e,t){return er.setFromAxisAngle(e,t),this.quaternion.premultiply(er),this}rotateX(e){return this.rotateOnAxis(bf,e)}rotateY(e){return this.rotateOnAxis(Mf,e)}rotateZ(e){return this.rotateOnAxis(Ef,e)}translateOnAxis(e,t){return xf.copy(e).applyQuaternion(this.quaternion),this.position.add(xf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bf,e)}translateY(e){return this.translateOnAxis(Mf,e)}translateZ(e){return this.translateOnAxis(Ef,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?$o.copy(e):$o.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(Jr,$o,this.up):ki.lookAt($o,Jr,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),er.setFromRotationMatrix(ki),this.quaternion.premultiply(er.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sf),tr.child=e,this.dispatchEvent(tr),tr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(km),oc.child=e,this.dispatchEvent(oc),oc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sf),tr.child=e,this.dispatchEvent(tr),tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,e,Om),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,Bm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];o(e.shapes,f)}else o(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(e.materials,this.material[c]));s.material=a}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(o(e.animations,c))}}if(t){let a=r(e.geometries),c=r(e.materials),l=r(e.textures),h=r(e.images),f=r(e.shapes),d=r(e.skeletons),u=r(e.animations),p=r(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=s,n;function r(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};rn.DEFAULT_UP=new R(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;vi=new R,Fi=new R,ac=new R,Gi=new R,nr=new R,ir=new R,_f=new R,lc=new R,cc=new R,hc=new R,fc=new Mt,dc=new Mt,uc=new Mt,is=class i{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),vi.subVectors(e,t),s.cross(vi);let o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,n,s,o){vi.subVectors(s,t),Fi.subVectors(n,t),ac.subVectors(e,t);let r=vi.dot(vi),a=vi.dot(Fi),c=vi.dot(ac),l=Fi.dot(Fi),h=Fi.dot(ac),f=r*l-a*a;if(f===0)return o.set(0,0,0),null;let d=1/f,u=(l*c-a*h)*d,p=(r*h-a*c)*d;return o.set(1-u-p,p,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(e,t,n,s,o,r,a,c){return this.getBarycoord(e,t,n,s,Gi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,Gi.x),c.addScaledVector(r,Gi.y),c.addScaledVector(a,Gi.z),c)}static getInterpolatedAttribute(e,t,n,s,o,r){return fc.setScalar(0),dc.setScalar(0),uc.setScalar(0),fc.fromBufferAttribute(e,t),dc.fromBufferAttribute(e,n),uc.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(fc,o.x),r.addScaledVector(dc,o.y),r.addScaledVector(uc,o.z),r}static isFrontFacing(e,t,n,s){return vi.subVectors(n,t),Fi.subVectors(e,t),vi.cross(Fi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vi.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),vi.cross(Fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,o){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,o)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,o=this.c,r,a;nr.subVectors(s,n),ir.subVectors(o,n),lc.subVectors(e,n);let c=nr.dot(lc),l=ir.dot(lc);if(c<=0&&l<=0)return t.copy(n);cc.subVectors(e,s);let h=nr.dot(cc),f=ir.dot(cc);if(h>=0&&f<=h)return t.copy(s);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return r=c/(c-h),t.copy(n).addScaledVector(nr,r);hc.subVectors(e,o);let u=nr.dot(hc),p=ir.dot(hc);if(p>=0&&u<=p)return t.copy(o);let g=u*l-c*p;if(g<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(ir,a);let m=h*p-u*f;if(m<=0&&f-h>=0&&u-p>=0)return _f.subVectors(o,s),a=(f-h)/(f-h+(u-p)),t.copy(s).addScaledVector(_f,a);let y=1/(m+g+d);return r=g*y,a=d*y,t.copy(n).addScaledVector(nr,r).addScaledVector(ir,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ts={h:0,s:0,l:0},ea={h:0,s:0,l:0};De=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=vt.workingColorSpace){return this.r=e,this.g=t,this.b=n,vt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=vt.workingColorSpace){if(e=gh(e,1),t=nn(t,0,1),n=nn(n,0,1),t===0)this.r=this.g=this.b=n;else{let o=n<=.5?n*(1+t):n+t-n*t,r=2*n-o;this.r=pc(r,o,e+1/3),this.g=pc(r,o,e),this.b=pc(r,o,e-1/3)}return vt.toWorkingColorSpace(this,s),this}setStyle(e,t=Ln){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ln){let n=Pd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mr(e.r),this.g=mr(e.g),this.b=mr(e.b),this}copyLinearToSRGB(e){return this.r=Ql(e.r),this.g=Ql(e.g),this.b=Ql(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ln){return vt.fromWorkingColorSpace(Dn.copy(this),e),Math.round(nn(Dn.r*255,0,255))*65536+Math.round(nn(Dn.g*255,0,255))*256+Math.round(nn(Dn.b*255,0,255))}getHexString(e=Ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.fromWorkingColorSpace(Dn.copy(this),t);let n=Dn.r,s=Dn.g,o=Dn.b,r=Math.max(n,s,o),a=Math.min(n,s,o),c,l,h=(a+r)/2;if(a===r)c=0,l=0;else{let f=r-a;switch(l=h<=.5?f/(r+a):f/(2-r-a),r){case n:c=(s-o)/f+(s<o?6:0);break;case s:c=(o-n)/f+2;break;case o:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=vt.workingColorSpace){return vt.fromWorkingColorSpace(Dn.copy(this),t),e.r=Dn.r,e.g=Dn.g,e.b=Dn.b,e}getStyle(e=Ln){vt.fromWorkingColorSpace(Dn.copy(this),e);let t=Dn.r,n=Dn.g,s=Dn.b;return e!==Ln?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ts),this.setHSL(ts.h+e,ts.s+t,ts.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ts),e.getHSL(ea);let n=ro(ts.h,ea.h,t),s=ro(ts.s,ea.s,t),o=ro(ts.l,ea.l,t);return this.setHSL(n,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*n+o[6]*s,this.g=o[1]*t+o[4]*n+o[7]*s,this.b=o[2]*t+o[5]*n+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new De;De.NAMES=Pd;Fm=0,Si=class extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=Pi(),this.name="",this.type="Material",this.blending=Nn,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ic,this.blendDst=Dc,this.blendEquation=li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zs,this.stencilZFail=Zs,this.stencilZPass=Zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Nn&&(n.blending=this.blending),this.side!==Mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ic&&(n.blendSrc=this.blendSrc),this.blendDst!==Dc&&(n.blendDst=this.blendDst),this.blendEquation!==li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==yr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){let r=[];for(let a in o){let c=o[a];delete c.metadata,r.push(c)}return r}if(t){let o=s(e.textures),r=s(e.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=t[o].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},bt=class extends Si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=gd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},tn=new R,ta=new le,Xt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=m0,this.updateRanges=[],this.gpuType=bi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ta.fromBufferAttribute(this,t),ta.applyMatrix3(e),this.setXY(t,ta.x,ta.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix3(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=xi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Pt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=xi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=xi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=xi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=xi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),s=Pt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,o){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),s=Pt(s,this.array),o=Pt(o,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==m0&&(e.usage=this.usage),e}},Ba=class extends Xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ka=class extends Xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},st=class extends Xt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Gm=0,ai=new $e,mc=new rn,sr=new R,jn=new Ps,jr=new Ps,vn=new R,wt=class i extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cd(e)?ka:Ba)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let o=new ft().getNormalMatrix(e);n.applyNormalMatrix(o),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,t,n){return ai.makeTranslation(e,t,n),this.applyMatrix4(ai),this}scale(e,t,n){return ai.makeScale(e,t,n),this.applyMatrix4(ai),this}lookAt(e){return mc.lookAt(e),mc.updateMatrix(),this.applyMatrix4(mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sr).negate(),this.translate(sr.x,sr.y,sr.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let o=e[n];t.push(o.x,o.y,o.z||0)}return this.setAttribute("position",new st(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ps);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let o=t[n];jn.setFromBufferAttribute(o),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Is);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){let n=this.boundingSphere.center;if(jn.setFromBufferAttribute(e),t)for(let o=0,r=t.length;o<r;o++){let a=t[o];jr.setFromBufferAttribute(a),this.morphTargetsRelative?(vn.addVectors(jn.min,jr.min),jn.expandByPoint(vn),vn.addVectors(jn.max,jr.max),jn.expandByPoint(vn)):(jn.expandByPoint(jr.min),jn.expandByPoint(jr.max))}jn.getCenter(n);let s=0;for(let o=0,r=e.count;o<r;o++)vn.fromBufferAttribute(e,o),s=Math.max(s,n.distanceToSquared(vn));if(t)for(let o=0,r=t.length;o<r;o++){let a=t[o],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)vn.fromBufferAttribute(a,l),c&&(sr.fromBufferAttribute(e,l),vn.add(sr)),s=Math.max(s,n.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xt(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),a=[],c=[];for(let M=0;M<n.count;M++)a[M]=new R,c[M]=new R;let l=new R,h=new R,f=new R,d=new le,u=new le,p=new le,g=new R,m=new R;function y(M,U,x){l.fromBufferAttribute(n,M),h.fromBufferAttribute(n,U),f.fromBufferAttribute(n,x),d.fromBufferAttribute(o,M),u.fromBufferAttribute(o,U),p.fromBufferAttribute(o,x),h.sub(l),f.sub(l),u.sub(d),p.sub(d);let S=1/(u.x*p.y-p.x*u.y);isFinite(S)&&(g.copy(h).multiplyScalar(p.y).addScaledVector(f,-u.y).multiplyScalar(S),m.copy(f).multiplyScalar(u.x).addScaledVector(h,-p.x).multiplyScalar(S),a[M].add(g),a[U].add(g),a[x].add(g),c[M].add(m),c[U].add(m),c[x].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let M=0,U=b.length;M<U;++M){let x=b[M],S=x.start,N=x.count;for(let z=S,B=S+N;z<B;z+=3)y(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let v=new R,E=new R,I=new R,T=new R;function A(M){I.fromBufferAttribute(s,M),T.copy(I);let U=a[M];v.copy(U),v.sub(I.multiplyScalar(I.dot(U))).normalize(),E.crossVectors(T,U);let S=E.dot(c[M])<0?-1:1;r.setXYZW(M,v.x,v.y,v.z,S)}for(let M=0,U=b.length;M<U;++M){let x=b[M],S=x.start,N=x.count;for(let z=S,B=S+N;z<B;z+=3)A(e.getX(z+0)),A(e.getX(z+1)),A(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Xt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new R,o=new R,r=new R,a=new R,c=new R,l=new R,h=new R,f=new R;if(e)for(let d=0,u=e.count;d<u;d+=3){let p=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,p),o.fromBufferAttribute(t,g),r.fromBufferAttribute(t,m),h.subVectors(r,o),f.subVectors(s,o),h.cross(f),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,u=t.count;d<u;d+=3)s.fromBufferAttribute(t,d+0),o.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),h.subVectors(r,o),f.subVectors(s,o),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vn.fromBufferAttribute(e,t),vn.normalize(),e.setXYZ(t,vn.x,vn.y,vn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,f=a.normalized,d=new l.constructor(c.length*h),u=0,p=0;for(let g=0,m=c.length;g<m;g++){a.isInterleavedBufferAttribute?u=c[g]*a.data.stride+a.offset:u=c[g]*h;for(let y=0;y<h;y++)d[p++]=l[u++]}return new Xt(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let o=this.morphAttributes;for(let a in o){let c=[],l=o[a];for(let h=0,f=l.length;h<f;h++){let d=l[h],u=e(d,n);c.push(u)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,c=r.length;a<c;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},o=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let u=l[f];h.push(u.toJSON(e.data))}h.length>0&&(s[c]=h,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let o=e.morphAttributes;for(let l in o){let h=[],f=o[l];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,h=r.length;l<h;l++){let f=r[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tf=new $e,Ss=new Ds,na=new Is,wf=new R,ia=new R,sa=new R,ra=new R,gc=new R,oa=new R,Rf=new R,aa=new R,X=class extends rn{constructor(e=new wt,t=new bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(o&&a){oa.set(0,0,0);for(let c=0,l=o.length;c<l;c++){let h=a[c],f=o[c];h!==0&&(gc.fromBufferAttribute(f,e),r?oa.addScaledVector(gc,h):oa.addScaledVector(gc.sub(t),h))}t.add(oa)}return t}raycast(e,t){let n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(o),Ss.copy(e.ray).recast(e.near),!(na.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(na,wf)===null||Ss.origin.distanceToSquared(wf)>(e.far-e.near)**2))&&(Tf.copy(o).invert(),Ss.copy(e.ray).applyMatrix4(Tf),!(n.boundingBox!==null&&Ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ss)))}_computeIntersections(e,t,n){let s,o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,h=o.attributes.uv1,f=o.attributes.normal,d=o.groups,u=o.drawRange;if(a!==null)if(Array.isArray(r))for(let p=0,g=d.length;p<g;p++){let m=d[p],y=r[m.materialIndex],b=Math.max(m.start,u.start),v=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let E=b,I=v;E<I;E+=3){let T=a.getX(E),A=a.getX(E+1),M=a.getX(E+2);s=la(this,y,e,n,l,h,f,T,A,M),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,u.start),g=Math.min(a.count,u.start+u.count);for(let m=p,y=g;m<y;m+=3){let b=a.getX(m),v=a.getX(m+1),E=a.getX(m+2);s=la(this,r,e,n,l,h,f,b,v,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let p=0,g=d.length;p<g;p++){let m=d[p],y=r[m.materialIndex],b=Math.max(m.start,u.start),v=Math.min(c.count,Math.min(m.start+m.count,u.start+u.count));for(let E=b,I=v;E<I;E+=3){let T=E,A=E+1,M=E+2;s=la(this,y,e,n,l,h,f,T,A,M),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,u.start),g=Math.min(c.count,u.start+u.count);for(let m=p,y=g;m<y;m+=3){let b=m,v=m+1,E=m+2;s=la(this,r,e,n,l,h,f,b,v,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};ve=class i extends wt{constructor(e=1,t=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};let a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);let c=[],l=[],h=[],f=[],d=0,u=0;p("z","y","x",-1,-1,n,t,e,r,o,0),p("z","y","x",1,-1,n,t,-e,r,o,1),p("x","z","y",1,1,e,n,t,s,r,2),p("x","z","y",1,-1,e,n,-t,s,r,3),p("x","y","z",1,-1,e,t,n,s,o,4),p("x","y","z",-1,-1,e,t,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(f,2));function p(g,m,y,b,v,E,I,T,A,M,U){let x=E/A,S=I/M,N=E/2,z=I/2,B=T/2,C=A+1,L=M+1,H=0,O=0,Y=new R;for(let F=0;F<L;F++){let se=F*S-z;for(let G=0;G<C;G++){let ae=G*x-N;Y[g]=ae*b,Y[m]=se*v,Y[y]=B,l.push(Y.x,Y.y,Y.z),Y[g]=0,Y[m]=0,Y[y]=T>0?1:-1,h.push(Y.x,Y.y,Y.z),f.push(G/A),f.push(1-F/M),H+=1}}for(let F=0;F<M;F++)for(let se=0;se<A;se++){let G=d+se+C*F,ae=d+se+C*(F+1),q=d+(se+1)+C*(F+1),j=d+(se+1)+C*F;c.push(G,ae,j),c.push(ae,q,j),O+=6}a.addGroup(u,O,U),u+=O,d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};on={clone:Mr,merge:On},Xm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ym=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ot=class extends Si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xm,this.fragmentShader=Ym,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Mr(e.uniforms),this.uniformsGroups=Wm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Fa=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=Xi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ns=new R,Af=new le,Cf=new le,ln=class extends Fa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=br*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(so*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return br*2*Math.atan(Math.tan(so*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ns.x,ns.y).multiplyScalar(-e/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-e/ns.z)}getViewSize(e,t){return this.getViewBounds(e,Af,Cf),t.subVectors(Cf,Af)}setViewOffset(e,t,n,s,o,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(so*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,o=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,t-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}let a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},rr=-90,or=1,x0=class extends rn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(rr,or,e,t);s.layers=this.layers,this.add(s);let o=new ln(rr,or,e,t);o.layers=this.layers,this.add(o);let r=new ln(rr,or,e,t);r.layers=this.layers,this.add(r);let a=new ln(rr,or,e,t);a.layers=this.layers,this.add(a);let c=new ln(rr,or,e,t);c.layers=this.layers,this.add(c);let l=new ln(rr,or,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,o,r,a,c]=t;for(let l of t)this.remove(l);if(e===Xi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Na)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,r,a,c,l,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,o),e.setRenderTarget(n,1,s),e.render(t,r),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(f,d,u),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ga=class extends wn{constructor(e,t,n,s,o,r,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:vr,super(e,t,n,s,o,r,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},b0=class extends Vt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ga(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:xn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ve(5,5,5),o=new ot({name:"CubemapFromEquirect",uniforms:Mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bn,blending:cn});o.uniforms.tEquirect.value=t;let r=new X(s,o),a=t.minFilter;return t.minFilter===Wi&&(t.minFilter=xn),new x0(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,n,s){let o=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(o)}},yc=new R,qm=new R,Zm=new ft,Qn=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=yc.subVectors(n,t).cross(qm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(yc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Zm.getNormalMatrix(e),s=this.coplanarPoint(yc).applyMatrix4(e),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},_s=new Is,ca=new R,fo=class{constructor(e=new Qn,t=new Qn,n=new Qn,s=new Qn,o=new Qn,r=new Qn){this.planes=[e,t,n,s,o,r]}set(e,t,n,s,o,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Xi){let n=this.planes,s=e.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],h=s[5],f=s[6],d=s[7],u=s[8],p=s[9],g=s[10],m=s[11],y=s[12],b=s[13],v=s[14],E=s[15];if(n[0].setComponents(c-o,d-l,m-u,E-y).normalize(),n[1].setComponents(c+o,d+l,m+u,E+y).normalize(),n[2].setComponents(c+r,d+h,m+p,E+b).normalize(),n[3].setComponents(c-r,d-h,m-p,E-b).normalize(),n[4].setComponents(c-a,d-f,m-g,E-v).normalize(),t===Xi)n[5].setComponents(c+a,d+f,m+g,E+v).normalize();else if(t===Na)n[5].setComponents(a,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(e){return _s.center.set(0,0,0),_s.radius=.7071067811865476,_s.applyMatrix4(e.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ca.x=s.normal.x>0?e.max.x:e.min.x,ca.y=s.normal.y>0?e.max.y:e.min.y,ca.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ca)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};tt=class i extends wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let o=e/2,r=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=e/a,d=t/c,u=[],p=[],g=[],m=[];for(let y=0;y<h;y++){let b=y*d-r;for(let v=0;v<l;v++){let E=v*f-o;p.push(E,-b,0),g.push(0,0,1),m.push(v/a),m.push(1-y/c)}}for(let y=0;y<c;y++)for(let b=0;b<a;b++){let v=b+l*y,E=b+l*(y+1),I=b+1+l*(y+1),T=b+1+l*y;u.push(v,E,T),u.push(E,I,T)}this.setIndex(u),this.setAttribute("position",new st(p,3)),this.setAttribute("normal",new st(g,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Jm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jm=`#ifdef USE_ALPHAHASH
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
#endif`,Qm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$m=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ng=`#ifdef USE_AOMAP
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
#endif`,ig=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sg=`#ifdef USE_BATCHING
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
#endif`,rg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,og=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ag=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cg=`#ifdef USE_IRIDESCENCE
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
#endif`,hg=`#ifdef USE_BUMPMAP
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
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,yg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,xg=`#define PI 3.141592653589793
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
} // validated`,bg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mg=`vec3 transformedNormal = objectNormal;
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
#endif`,Eg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_g=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rg=`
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
}`,Ag=`#ifdef USE_ENVMAP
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
#endif`,Cg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Ig=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dg=`#ifdef USE_ENVMAP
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
#endif`,Lg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ng=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ug=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zg=`#ifdef USE_GRADIENTMAP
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
}`,Og=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fg=`uniform bool receiveShadow;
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
#endif`,Gg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qg=`PhysicalMaterial material;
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
#endif`,Zg=`struct PhysicalMaterial {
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
}`,Kg=`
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
#endif`,Jg=`#if defined( RE_IndirectDiffuse )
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
#endif`,jg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$g=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,n1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,i1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,s1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,r1=`#if defined( USE_POINTS_UV )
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
#endif`,o1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,a1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,h1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f1=`#ifdef USE_MORPHTARGETS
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
#endif`,d1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,p1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,m1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,v1=`#ifdef USE_NORMALMAP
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
#endif`,x1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,b1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,M1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,E1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,S1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,T1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,w1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,R1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,A1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,C1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,P1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,I1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,N1=`float getShadowMask() {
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
}`,U1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,H1=`#ifdef USE_SKINNING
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
#endif`,z1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,O1=`#ifdef USE_SKINNING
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
#endif`,B1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,k1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,F1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,G1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,V1=`#ifdef USE_TRANSMISSION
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
#endif`,W1=`#ifdef USE_TRANSMISSION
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
#endif`,X1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,K1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,J1=`uniform sampler2D t2D;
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
}`,j1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t2=`#include <common>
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
}`,n2=`#if DEPTH_PACKING == 3200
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
}`,i2=`#define DISTANCE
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
}`,s2=`#define DISTANCE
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
}`,r2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,o2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a2=`uniform float scale;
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
}`,l2=`uniform vec3 diffuse;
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
}`,c2=`#include <common>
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
}`,h2=`uniform vec3 diffuse;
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
}`,f2=`#define LAMBERT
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
}`,d2=`#define LAMBERT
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
}`,u2=`#define MATCAP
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
}`,p2=`#define MATCAP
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
}`,m2=`#define NORMAL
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
}`,g2=`#define NORMAL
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
}`,y2=`#define PHONG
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
}`,v2=`#define PHONG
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
}`,x2=`#define STANDARD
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
}`,b2=`#define STANDARD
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
}`,M2=`#define TOON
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
}`,E2=`#define TOON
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
}`,S2=`uniform float size;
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
}`,_2=`uniform vec3 diffuse;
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
}`,T2=`#include <common>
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
}`,w2=`uniform vec3 color;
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
}`,R2=`uniform float rotation;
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
}`,A2=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:Jm,alphahash_pars_fragment:jm,alphamap_fragment:Qm,alphamap_pars_fragment:$m,alphatest_fragment:eg,alphatest_pars_fragment:tg,aomap_fragment:ng,aomap_pars_fragment:ig,batching_pars_vertex:sg,batching_vertex:rg,begin_vertex:og,beginnormal_vertex:ag,bsdfs:lg,iridescence_fragment:cg,bumpmap_pars_fragment:hg,clipping_planes_fragment:fg,clipping_planes_pars_fragment:dg,clipping_planes_pars_vertex:ug,clipping_planes_vertex:pg,color_fragment:mg,color_pars_fragment:gg,color_pars_vertex:yg,color_vertex:vg,common:xg,cube_uv_reflection_fragment:bg,defaultnormal_vertex:Mg,displacementmap_pars_vertex:Eg,displacementmap_vertex:Sg,emissivemap_fragment:_g,emissivemap_pars_fragment:Tg,colorspace_fragment:wg,colorspace_pars_fragment:Rg,envmap_fragment:Ag,envmap_common_pars_fragment:Cg,envmap_pars_fragment:Pg,envmap_pars_vertex:Ig,envmap_physical_pars_fragment:Gg,envmap_vertex:Dg,fog_vertex:Lg,fog_pars_vertex:Ng,fog_fragment:Ug,fog_pars_fragment:Hg,gradientmap_pars_fragment:zg,lightmap_pars_fragment:Og,lights_lambert_fragment:Bg,lights_lambert_pars_fragment:kg,lights_pars_begin:Fg,lights_toon_fragment:Vg,lights_toon_pars_fragment:Wg,lights_phong_fragment:Xg,lights_phong_pars_fragment:Yg,lights_physical_fragment:qg,lights_physical_pars_fragment:Zg,lights_fragment_begin:Kg,lights_fragment_maps:Jg,lights_fragment_end:jg,logdepthbuf_fragment:Qg,logdepthbuf_pars_fragment:$g,logdepthbuf_pars_vertex:e1,logdepthbuf_vertex:t1,map_fragment:n1,map_pars_fragment:i1,map_particle_fragment:s1,map_particle_pars_fragment:r1,metalnessmap_fragment:o1,metalnessmap_pars_fragment:a1,morphinstance_vertex:l1,morphcolor_vertex:c1,morphnormal_vertex:h1,morphtarget_pars_vertex:f1,morphtarget_vertex:d1,normal_fragment_begin:u1,normal_fragment_maps:p1,normal_pars_fragment:m1,normal_pars_vertex:g1,normal_vertex:y1,normalmap_pars_fragment:v1,clearcoat_normal_fragment_begin:x1,clearcoat_normal_fragment_maps:b1,clearcoat_pars_fragment:M1,iridescence_pars_fragment:E1,opaque_fragment:S1,packing:_1,premultiplied_alpha_fragment:T1,project_vertex:w1,dithering_fragment:R1,dithering_pars_fragment:A1,roughnessmap_fragment:C1,roughnessmap_pars_fragment:P1,shadowmap_pars_fragment:I1,shadowmap_pars_vertex:D1,shadowmap_vertex:L1,shadowmask_pars_fragment:N1,skinbase_vertex:U1,skinning_pars_vertex:H1,skinning_vertex:z1,skinnormal_vertex:O1,specularmap_fragment:B1,specularmap_pars_fragment:k1,tonemapping_fragment:F1,tonemapping_pars_fragment:G1,transmission_fragment:V1,transmission_pars_fragment:W1,uv_pars_fragment:X1,uv_pars_vertex:Y1,uv_vertex:q1,worldpos_vertex:Z1,background_vert:K1,background_frag:J1,backgroundCube_vert:j1,backgroundCube_frag:Q1,cube_vert:$1,cube_frag:e2,depth_vert:t2,depth_frag:n2,distanceRGBA_vert:i2,distanceRGBA_frag:s2,equirect_vert:r2,equirect_frag:o2,linedashed_vert:a2,linedashed_frag:l2,meshbasic_vert:c2,meshbasic_frag:h2,meshlambert_vert:f2,meshlambert_frag:d2,meshmatcap_vert:u2,meshmatcap_frag:p2,meshnormal_vert:m2,meshnormal_frag:g2,meshphong_vert:y2,meshphong_frag:v2,meshphysical_vert:x2,meshphysical_frag:b2,meshtoon_vert:M2,meshtoon_frag:E2,points_vert:S2,points_frag:_2,shadow_vert:T2,shadow_frag:w2,sprite_vert:R2,sprite_frag:A2},Oe={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},Ci={basic:{uniforms:On([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:On([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new De(0)}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:On([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:On([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:On([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new De(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:On([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:On([Oe.points,Oe.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:On([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:On([Oe.common,Oe.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:On([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:On([Oe.sprite,Oe.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distanceRGBA:{uniforms:On([Oe.common,Oe.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distanceRGBA_vert,fragmentShader:ht.distanceRGBA_frag},shadow:{uniforms:On([Oe.lights,Oe.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};Ci.physical={uniforms:On([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};ha={r:0,b:0,g:0},Ts=new Vn,C2=new $e;Er=class extends Fa{constructor(e=-1,t=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,o=n-e,r=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},dr=4,Pf=[.125,.215,.35,.446,.526,.582],As=20,vc=new Er,If=new De,xc=null,bc=0,Mc=0,Ec=!1,Rs=(1+Math.sqrt(5))/2,ar=1/Rs,Df=[new R(-Rs,ar,0),new R(Rs,ar,0),new R(-ar,0,Rs),new R(ar,0,Rs),new R(0,Rs,-ar),new R(0,Rs,ar),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],Sr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){xc=this._renderer.getRenderTarget(),bc=this._renderer.getActiveCubeFace(),Mc=this._renderer.getActiveMipmapLevel(),Ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,n,s,o),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(xc,bc,Mc),this._renderer.xr.enabled=Ec,e.scissorTest=!1,fa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===vr||e.mapping===xr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),xc=this._renderer.getRenderTarget(),bc=this._renderer.getActiveCubeFace(),Mc=this._renderer.getActiveMipmapLevel(),Ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:$t,format:Bn,colorSpace:fs,depthBuffer:!1},s=Lf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lf(e,t,n);let{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=H2(o)),this._blurMaterial=z2(o,e,t)}return s}_compileMaterial(e){let t=new X(this._lodPlanes[0],e);this._renderer.compile(t,vc)}_sceneToCubeUV(e,t,n,s){let a=new ln(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(If),h.toneMapping=ss,h.autoClear=!1;let u=new bt({name:"PMREM.Background",side:bn,depthWrite:!1,depthTest:!1}),p=new X(new ve,u),g=!1,m=e.background;m?m.isColor&&(u.color.copy(m),e.background=null,g=!0):(u.color.copy(If),g=!0);for(let y=0;y<6;y++){let b=y%3;b===0?(a.up.set(0,c[y],0),a.lookAt(l[y],0,0)):b===1?(a.up.set(0,0,c[y]),a.lookAt(0,l[y],0)):(a.up.set(0,c[y],0),a.lookAt(0,0,l[y]));let v=this._cubeSize;fa(s,b*v,y>2?v:0,v,v),h.setRenderTarget(s),g&&h.render(p,a),h.render(e,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===vr||e.mapping===xr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nf());let o=s?this._cubemapMaterial:this._equirectMaterial,r=new X(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=e;let c=this._cubeSize;fa(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(r,vc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let o=1;o<s;o++){let r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Df[(s-o-1)%Df.length];this._blur(e,o-1,o,r,a)}t.autoClear=n}_blur(e,t,n,s,o){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,s,"latitudinal",o),this._halfBlur(r,e,n,n,s,"longitudinal",o)}_halfBlur(e,t,n,s,o,r,a){let c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new X(this._lodPlanes[s],l),d=l.uniforms,u=this._sizeLods[n]-1,p=isFinite(o)?Math.PI/(2*u):2*Math.PI/(2*As-1),g=o/p,m=isFinite(o)?1+Math.floor(h*g):As;m>As&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${As}`);let y=[],b=0;for(let A=0;A<As;++A){let M=A/g,U=Math.exp(-M*M/2);y.push(U),A===0?b+=U:A<m&&(b+=2*U)}for(let A=0;A<y.length;A++)y[A]=y[A]/b;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=y,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=p,d.mipInt.value=v-n;let E=this._sizeLods[s],I=3*E*(s>v-dr?s-v+dr:0),T=4*(this._cubeSize-E);fa(t,I,T,3*E,2*E),c.setRenderTarget(t),c.render(f,vc)}};_r=class extends wn{constructor(e,t,n,s,o,r,a,c,l,h=pr){if(h!==pr&&h!==as)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===pr&&(n=Cs),n===void 0&&h===as&&(n=os),super(null,s,o,r,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:sn,this.minFilter=c!==void 0?c:sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ld=new wn,Hf=new _r(1,1),Nd=new za,Ud=new v0,Hd=new Ga,zf=[],Of=[],Bf=new Float32Array(16),kf=new Float32Array(9),Ff=new Float32Array(4);M0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=hy(t.type)}},E0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Py(t.type)}},S0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let o=0,r=s.length;o!==r;++o){let a=s[o];a.setValue(e,t[a.id],n)}}},Sc=/(\w+)(\])?(\[|\.)?/g;gr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let o=e.getActiveUniform(t,s),r=e.getUniformLocation(t,o.name);Iy(o,r,this)}}setValue(e,t,n,s){let o=this.map[t];o!==void 0&&o.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let o=0,r=t.length;o!==r;++o){let a=t[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,o=e.length;s!==o;++s){let r=e[s];r.id in t&&n.push(r)}return n}};Dy=37297,Ly=0;da=new R;Gy=/^[ \t]*#include +<([\w\d./]+)>/gm;Vy=new Map;Xy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;$y=0,T0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new w0(e),t.set(e,n)),n}},w0=class{constructor(e){this.id=$y++,this.code=e,this.usedTimes=0}};ov=0;R0=class extends Si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},A0=class extends Si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},hv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fv=`uniform sampler2D shadow_pass;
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
}`;uv={[Lc]:Nc,[Uc]:Oc,[Hc]:Bc,[yr]:zc,[Nc]:Lc,[Oc]:Uc,[Bc]:Hc,[zc]:yr};C0=class extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Qe=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},vv={type:"move"},oo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,o=null,r=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),y=this._getHandJoint(l,g);m!==null&&(y.matrix.fromArray(m.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=m.radius),y.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,p=.005;l.inputState.pinching&&d>u+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=u-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(vv)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Qe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},xv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bv=`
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

}`,P0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new wn,o=e.properties.get(s);o.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ot({vertexShader:xv,fragmentShader:bv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new X(new tt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},I0=class extends Yi{constructor(e,t){super();let n=this,s=null,o=1,r=null,a="local-floor",c=1,l=null,h=null,f=null,d=null,u=null,p=null,g=new P0,m=t.getContextAttributes(),y=null,b=null,v=[],E=[],I=new le,T=null,A=new ln;A.layers.enable(1),A.viewport=new Mt;let M=new ln;M.layers.enable(2),M.viewport=new Mt;let U=[A,M],x=new C0;x.layers.enable(1),x.layers.enable(2);let S=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let j=v[q];return j===void 0&&(j=new oo,v[q]=j),j.getTargetRaySpace()},this.getControllerGrip=function(q){let j=v[q];return j===void 0&&(j=new oo,v[q]=j),j.getGripSpace()},this.getHand=function(q){let j=v[q];return j===void 0&&(j=new oo,v[q]=j),j.getHandSpace()};function z(q){let j=E.indexOf(q.inputSource);if(j===-1)return;let de=v[j];de!==void 0&&(de.update(q.inputSource,q.frame,l||r),de.dispatchEvent({type:q.type,data:q.inputSource}))}function B(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",C);for(let q=0;q<v.length;q++){let j=E[q];j!==null&&(E[q]=null,v[q].disconnect(j))}S=null,N=null,g.reset(),e.setRenderTarget(y),u=null,d=null,f=null,s=null,b=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",B),s.addEventListener("inputsourceschange",C),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(I),s.renderState.layers===void 0){let j={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};u=new XRWebGLLayer(s,t,j),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),b=new Vt(u.framebufferWidth,u.framebufferHeight,{format:Bn,type:Ei,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let j=null,de=null,Q=null;m.depth&&(Q=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,j=m.stencil?as:pr,de=m.stencil?os:Cs);let we={colorFormat:t.RGBA8,depthFormat:Q,scaleFactor:o};f=new XRWebGLBinding(s,t),d=f.createProjectionLayer(we),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Vt(d.textureWidth,d.textureHeight,{format:Bn,type:Ei,depthTexture:new _r(d.textureWidth,d.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),ae.setContext(s),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function C(q){for(let j=0;j<q.removed.length;j++){let de=q.removed[j],Q=E.indexOf(de);Q>=0&&(E[Q]=null,v[Q].disconnect(de))}for(let j=0;j<q.added.length;j++){let de=q.added[j],Q=E.indexOf(de);if(Q===-1){for(let oe=0;oe<v.length;oe++)if(oe>=E.length){E.push(de),Q=oe;break}else if(E[oe]===null){E[oe]=de,Q=oe;break}if(Q===-1)break}let we=v[Q];we&&we.connect(de)}}let L=new R,H=new R;function O(q,j,de){L.setFromMatrixPosition(j.matrixWorld),H.setFromMatrixPosition(de.matrixWorld);let Q=L.distanceTo(H),we=j.projectionMatrix.elements,oe=de.projectionMatrix.elements,ce=we[14]/(we[10]-1),me=we[14]/(we[10]+1),J=(we[9]+1)/we[5],_=(we[9]-1)/we[5],$=(we[8]-1)/we[0],Z=(oe[8]+1)/oe[0],te=ce*$,ye=ce*Z,_e=Q/(-$+Z),Se=_e*-$;if(j.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Se),q.translateZ(_e),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),we[10]===-1)q.projectionMatrix.copy(j.projectionMatrix),q.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let D=ce+_e,w=me+_e,k=te-Se,ee=ye+(Q-Se),pe=J*me/w*D,he=_*me/w*D;q.projectionMatrix.makePerspective(k,ee,pe,he,D,w),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function Y(q,j){j===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(j.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let j=q.near,de=q.far;g.texture!==null&&(g.depthNear>0&&(j=g.depthNear),g.depthFar>0&&(de=g.depthFar)),x.near=M.near=A.near=j,x.far=M.far=A.far=de,(S!==x.near||N!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),S=x.near,N=x.far);let Q=q.parent,we=x.cameras;Y(x,Q);for(let oe=0;oe<we.length;oe++)Y(we[oe],Q);we.length===2?O(x,A,M):x.projectionMatrix.copy(A.projectionMatrix),F(q,x,Q)};function F(q,j,de){de===null?q.matrix.copy(j.matrixWorld):(q.matrix.copy(de.matrixWorld),q.matrix.invert(),q.matrix.multiply(j.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(j.projectionMatrix),q.projectionMatrixInverse.copy(j.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=br*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(q){c=q,d!==null&&(d.fixedFoveation=q),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(x)};let se=null;function G(q,j){if(h=j.getViewerPose(l||r),p=j,h!==null){let de=h.views;u!==null&&(e.setRenderTargetFramebuffer(b,u.framebuffer),e.setRenderTarget(b));let Q=!1;de.length!==x.cameras.length&&(x.cameras.length=0,Q=!0);for(let oe=0;oe<de.length;oe++){let ce=de[oe],me=null;if(u!==null)me=u.getViewport(ce);else{let _=f.getViewSubImage(d,ce);me=_.viewport,oe===0&&(e.setRenderTargetTextures(b,_.colorTexture,d.ignoreDepthValues?void 0:_.depthStencilTexture),e.setRenderTarget(b))}let J=U[oe];J===void 0&&(J=new ln,J.layers.enable(oe),J.viewport=new Mt,U[oe]=J),J.matrix.fromArray(ce.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(ce.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(me.x,me.y,me.width,me.height),oe===0&&(x.matrix.copy(J.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),Q===!0&&x.cameras.push(J)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")){let oe=f.getDepthInformation(de[0]);oe&&oe.isValid&&oe.texture&&g.init(e,oe,s.renderState)}}for(let de=0;de<v.length;de++){let Q=E[de],we=v[de];Q!==null&&we!==void 0&&we.update(Q,j,l||r)}se&&se(q,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),p=null}let ae=new Dd;ae.setAnimationLoop(G),this.setAnimationLoop=function(q){se=q},this.dispose=function(){}}},ws=new Vn,Mv=new $e;Va=class{constructor(e={}){let{canvas:t=Rm(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=r;let u=new Uint32Array(4),p=new Int32Array(4),g=null,m=null,y=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ln,this.toneMapping=ss,this.toneMappingExposure=1;let v=this,E=!1,I=0,T=0,A=null,M=-1,U=null,x=new Mt,S=new Mt,N=null,z=new De(0),B=0,C=t.width,L=t.height,H=1,O=null,Y=null,F=new Mt(0,0,C,L),se=new Mt(0,0,C,L),G=!1,ae=new fo,q=!1,j=!1,de=new $e,Q=new $e,we=new R,oe=new Mt,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},me=!1;function J(){return A===null?H:1}let _=n;function $(P,V){return t.getContext(P,V)}try{let P={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${eh}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",Fe,!1),_===null){let V="webgl2";if(_=$(V,P),_===null)throw $(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Z,te,ye,_e,Se,D,w,k,ee,pe,he,Ee,Re,Te,Ze,xe,Ne,je,ze,Ae,rt,Ke,lt,W;function Le(){Z=new B2(_),Z.init(),Ke=new yv(_,Z),te=new L2(_,Z,e,Ke),ye=new pv(_),te.reverseDepthBuffer&&ye.buffers.depth.setReversed(!0),_e=new G2(_),Se=new tv,D=new gv(_,Z,ye,Se,te,Ke,_e),w=new U2(v),k=new O2(v),ee=new Km(_),lt=new I2(_,ee),pe=new k2(_,ee,_e,lt),he=new W2(_,pe,ee,_e),ze=new V2(_,te,D),xe=new N2(Se),Ee=new ev(v,w,k,Z,te,lt,xe),Re=new Ev(v,Se),Te=new iv,Ze=new cv(Z),je=new P2(v,w,k,ye,he,d,c),Ne=new dv(v,he,te),W=new Sv(_,_e,te,ye),Ae=new D2(_,Z,_e),rt=new F2(_,Z,_e),_e.programs=Ee.programs,v.capabilities=te,v.extensions=Z,v.properties=Se,v.renderLists=Te,v.shadowMap=Ne,v.state=ye,v.info=_e}Le();let re=new I0(v,_);this.xr=re,this.getContext=function(){return _},this.getContextAttributes=function(){return _.getContextAttributes()},this.forceContextLoss=function(){let P=Z.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Z.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(P){P!==void 0&&(H=P,this.setSize(C,L,!1))},this.getSize=function(P){return P.set(C,L)},this.setSize=function(P,V,ne=!0){if(re.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}C=P,L=V,t.width=Math.floor(P*H),t.height=Math.floor(V*H),ne===!0&&(t.style.width=P+"px",t.style.height=V+"px"),this.setViewport(0,0,P,V)},this.getDrawingBufferSize=function(P){return P.set(C*H,L*H).floor()},this.setDrawingBufferSize=function(P,V,ne){C=P,L=V,H=ne,t.width=Math.floor(P*ne),t.height=Math.floor(V*ne),this.setViewport(0,0,P,V)},this.getCurrentViewport=function(P){return P.copy(x)},this.getViewport=function(P){return P.copy(F)},this.setViewport=function(P,V,ne,ie){P.isVector4?F.set(P.x,P.y,P.z,P.w):F.set(P,V,ne,ie),ye.viewport(x.copy(F).multiplyScalar(H).round())},this.getScissor=function(P){return P.copy(se)},this.setScissor=function(P,V,ne,ie){P.isVector4?se.set(P.x,P.y,P.z,P.w):se.set(P,V,ne,ie),ye.scissor(S.copy(se).multiplyScalar(H).round())},this.getScissorTest=function(){return G},this.setScissorTest=function(P){ye.setScissorTest(G=P)},this.setOpaqueSort=function(P){O=P},this.setTransparentSort=function(P){Y=P},this.getClearColor=function(P){return P.copy(je.getClearColor())},this.setClearColor=function(){je.setClearColor.apply(je,arguments)},this.getClearAlpha=function(){return je.getClearAlpha()},this.setClearAlpha=function(){je.setClearAlpha.apply(je,arguments)},this.clear=function(P=!0,V=!0,ne=!0){let ie=0;if(P){let K=!1;if(A!==null){let Ce=A.texture.format;K=Ce===uh||Ce===dh||Ce===fh}if(K){let Ce=A.texture.type,Ge=Ce===Ei||Ce===Cs||Ce===ho||Ce===os||Ce===ch||Ce===hh,Xe=je.getClearColor(),Ye=je.getClearAlpha(),et=Xe.r,nt=Xe.g,qe=Xe.b;Ge?(u[0]=et,u[1]=nt,u[2]=qe,u[3]=Ye,_.clearBufferuiv(_.COLOR,0,u)):(p[0]=et,p[1]=nt,p[2]=qe,p[3]=Ye,_.clearBufferiv(_.COLOR,0,p))}else ie|=_.COLOR_BUFFER_BIT}V&&(ie|=_.DEPTH_BUFFER_BIT,_.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),ne&&(ie|=_.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),_.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),Te.dispose(),Ze.dispose(),Se.dispose(),w.dispose(),k.dispose(),he.dispose(),lt.dispose(),W.dispose(),Ee.dispose(),re.dispose(),re.removeEventListener("sessionstart",Ki),re.removeEventListener("sessionend",Hi),kn.stop()};function ge(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Be(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let P=_e.autoReset,V=Ne.enabled,ne=Ne.autoUpdate,ie=Ne.needsUpdate,K=Ne.type;Le(),_e.autoReset=P,Ne.enabled=V,Ne.autoUpdate=ne,Ne.needsUpdate=ie,Ne.type=K}function Fe(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function dt(P){let V=P.target;V.removeEventListener("dispose",dt),Ht(V)}function Ht(P){Pn(P),Se.remove(P)}function Pn(P){let V=Se.get(P).programs;V!==void 0&&(V.forEach(function(ne){Ee.releaseProgram(ne)}),P.isShaderMaterial&&Ee.releaseShaderCache(P))}this.renderBufferDirect=function(P,V,ne,ie,K,Ce){V===null&&(V=ce);let Ge=K.isMesh&&K.matrixWorld.determinant()<0,Xe=Yr(P,V,ne,ie,K);ye.setMaterial(ie,Ge);let Ye=ne.index,et=1;if(ie.wireframe===!0){if(Ye=pe.getWireframeAttribute(ne),Ye===void 0)return;et=2}let nt=ne.drawRange,qe=ne.attributes.position,Ct=nt.start*et,Gt=(nt.start+nt.count)*et;Ce!==null&&(Ct=Math.max(Ct,Ce.start*et),Gt=Math.min(Gt,(Ce.start+Ce.count)*et)),Ye!==null?(Ct=Math.max(Ct,0),Gt=Math.min(Gt,Ye.count)):qe!=null&&(Ct=Math.max(Ct,0),Gt=Math.min(Gt,qe.count));let Jt=Gt-Ct;if(Jt<0||Jt===1/0)return;lt.setup(K,ie,Xe,ne,Ye);let Zn,_t=Ae;if(Ye!==null&&(Zn=ee.get(Ye),_t=rt,_t.setIndex(Zn)),K.isMesh)ie.wireframe===!0?(ye.setLineWidth(ie.wireframeLinewidth*J()),_t.setMode(_.LINES)):_t.setMode(_.TRIANGLES);else if(K.isLine){let Je=ie.linewidth;Je===void 0&&(Je=1),ye.setLineWidth(Je*J()),K.isLineSegments?_t.setMode(_.LINES):K.isLineLoop?_t.setMode(_.LINE_LOOP):_t.setMode(_.LINE_STRIP)}else K.isPoints?_t.setMode(_.POINTS):K.isSprite&&_t.setMode(_.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)_t.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(Z.get("WEBGL_multi_draw"))_t.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Je=K._multiDrawStarts,Tn=K._multiDrawCounts,Tt=K._multiDrawCount,mi=Ye?ee.get(Ye).bytesPerElement:1,qs=Se.get(ie).currentProgram.getUniforms();for(let Kn=0;Kn<Tt;Kn++)qs.setValue(_,"_gl_DrawID",Kn),_t.render(Je[Kn]/mi,Tn[Kn])}else if(K.isInstancedMesh)_t.renderInstances(Ct,Jt,K.count);else if(ne.isInstancedBufferGeometry){let Je=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Tn=Math.min(ne.instanceCount,Je);_t.renderInstances(Ct,Jt,Tn)}else _t.render(Ct,Jt)};function yt(P,V,ne){P.transparent===!0&&P.side===xt&&P.forceSinglePass===!1?(P.side=bn,P.needsUpdate=!0,Fn(P,V,ne),P.side=Mi,P.needsUpdate=!0,Fn(P,V,ne),P.side=xt):Fn(P,V,ne)}this.compile=function(P,V,ne=null){ne===null&&(ne=P),m=Ze.get(ne),m.init(V),b.push(m),ne.traverseVisible(function(K){K.isLight&&K.layers.test(V.layers)&&(m.pushLight(K),K.castShadow&&m.pushShadow(K))}),P!==ne&&P.traverseVisible(function(K){K.isLight&&K.layers.test(V.layers)&&(m.pushLight(K),K.castShadow&&m.pushShadow(K))}),m.setupLights();let ie=new Set;return P.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Ce=K.material;if(Ce)if(Array.isArray(Ce))for(let Ge=0;Ge<Ce.length;Ge++){let Xe=Ce[Ge];yt(Xe,ne,K),ie.add(Xe)}else yt(Ce,ne,K),ie.add(Ce)}),b.pop(),m=null,ie},this.compileAsync=function(P,V,ne=null){let ie=this.compile(P,V,ne);return new Promise(K=>{function Ce(){if(ie.forEach(function(Ge){Se.get(Ge).currentProgram.isReady()&&ie.delete(Ge)}),ie.size===0){K(P);return}setTimeout(Ce,10)}Z.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let Kt=null;function Hn(P){Kt&&Kt(P)}function Ki(){kn.stop()}function Hi(){kn.start()}let kn=new Dd;kn.setAnimationLoop(Hn),typeof self<"u"&&kn.setContext(self),this.setAnimationLoop=function(P){Kt=P,re.setAnimationLoop(P),P===null?kn.stop():kn.start()},re.addEventListener("sessionstart",Ki),re.addEventListener("sessionend",Hi),this.render=function(P,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(re.cameraAutoUpdate===!0&&re.updateCamera(V),V=re.getCamera()),P.isScene===!0&&P.onBeforeRender(v,P,V,A),m=Ze.get(P,b.length),m.init(V),b.push(m),Q.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),ae.setFromProjectionMatrix(Q),j=this.localClippingEnabled,q=xe.init(this.clippingPlanes,j),g=Te.get(P,y.length),g.init(),y.push(g),re.enabled===!0&&re.isPresenting===!0){let Ce=v.xr.getDepthSensingMesh();Ce!==null&&zi(Ce,V,-1/0,v.sortObjects)}zi(P,V,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(O,Y),me=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,me&&je.addToRenderList(g,P),this.info.render.frame++,q===!0&&xe.beginShadows();let ne=m.state.shadowsArray;Ne.render(ne,P,V),q===!0&&xe.endShadows(),this.info.autoReset===!0&&this.info.reset();let ie=g.opaque,K=g.transmissive;if(m.setupLights(),V.isArrayCamera){let Ce=V.cameras;if(K.length>0)for(let Ge=0,Xe=Ce.length;Ge<Xe;Ge++){let Ye=Ce[Ge];Wo(ie,K,P,Ye)}me&&je.render(P);for(let Ge=0,Xe=Ce.length;Ge<Xe;Ge++){let Ye=Ce[Ge];Xr(g,P,Ye,Ye.viewport)}}else K.length>0&&Wo(ie,K,P,V),me&&je.render(P),Xr(g,P,V);A!==null&&(D.updateMultisampleRenderTarget(A),D.updateRenderTargetMipmap(A)),P.isScene===!0&&P.onAfterRender(v,P,V),lt.resetDefaultState(),M=-1,U=null,b.pop(),b.length>0?(m=b[b.length-1],q===!0&&xe.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function zi(P,V,ne,ie){if(P.visible===!1)return;if(P.layers.test(V.layers)){if(P.isGroup)ne=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(V);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||ae.intersectsSprite(P)){ie&&oe.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Q);let Ge=he.update(P),Xe=P.material;Xe.visible&&g.push(P,Ge,Xe,ne,oe.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||ae.intersectsObject(P))){let Ge=he.update(P),Xe=P.material;if(ie&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),oe.copy(P.boundingSphere.center)):(Ge.boundingSphere===null&&Ge.computeBoundingSphere(),oe.copy(Ge.boundingSphere.center)),oe.applyMatrix4(P.matrixWorld).applyMatrix4(Q)),Array.isArray(Xe)){let Ye=Ge.groups;for(let et=0,nt=Ye.length;et<nt;et++){let qe=Ye[et],Ct=Xe[qe.materialIndex];Ct&&Ct.visible&&g.push(P,Ge,Ct,ne,oe.z,qe)}}else Xe.visible&&g.push(P,Ge,Xe,ne,oe.z,null)}}let Ce=P.children;for(let Ge=0,Xe=Ce.length;Ge<Xe;Ge++)zi(Ce[Ge],V,ne,ie)}function Xr(P,V,ne,ie){let K=P.opaque,Ce=P.transmissive,Ge=P.transparent;m.setupLightsView(ne),q===!0&&xe.setGlobalState(v.clippingPlanes,ne),ie&&ye.viewport(x.copy(ie)),K.length>0&&ii(K,V,ne),Ce.length>0&&ii(Ce,V,ne),Ge.length>0&&ii(Ge,V,ne),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function Wo(P,V,ne,ie){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ie.id]===void 0&&(m.state.transmissionRenderTarget[ie.id]=new Vt(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float")?$t:Ei,minFilter:Wi,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:vt.workingColorSpace}));let Ce=m.state.transmissionRenderTarget[ie.id],Ge=ie.viewport||x;Ce.setSize(Ge.z,Ge.w);let Xe=v.getRenderTarget();v.setRenderTarget(Ce),v.getClearColor(z),B=v.getClearAlpha(),B<1&&v.setClearColor(16777215,.5),v.clear(),me&&je.render(ne);let Ye=v.toneMapping;v.toneMapping=ss;let et=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),m.setupLightsView(ie),q===!0&&xe.setGlobalState(v.clippingPlanes,ie),ii(P,ne,ie),D.updateMultisampleRenderTarget(Ce),D.updateRenderTargetMipmap(Ce),Z.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let qe=0,Ct=V.length;qe<Ct;qe++){let Gt=V[qe],Jt=Gt.object,Zn=Gt.geometry,_t=Gt.material,Je=Gt.group;if(_t.side===xt&&Jt.layers.test(ie.layers)){let Tn=_t.side;_t.side=bn,_t.needsUpdate=!0,si(Jt,ne,ie,Zn,_t,Je),_t.side=Tn,_t.needsUpdate=!0,nt=!0}}nt===!0&&(D.updateMultisampleRenderTarget(Ce),D.updateRenderTargetMipmap(Ce))}v.setRenderTarget(Xe),v.setClearColor(z,B),et!==void 0&&(ie.viewport=et),v.toneMapping=Ye}function ii(P,V,ne){let ie=V.isScene===!0?V.overrideMaterial:null;for(let K=0,Ce=P.length;K<Ce;K++){let Ge=P[K],Xe=Ge.object,Ye=Ge.geometry,et=ie===null?Ge.material:ie,nt=Ge.group;Xe.layers.test(ne.layers)&&si(Xe,V,ne,Ye,et,nt)}}function si(P,V,ne,ie,K,Ce){P.onBeforeRender(v,V,ne,ie,K,Ce),P.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),K.onBeforeRender(v,V,ne,ie,P,Ce),K.transparent===!0&&K.side===xt&&K.forceSinglePass===!1?(K.side=bn,K.needsUpdate=!0,v.renderBufferDirect(ne,V,ie,K,P,Ce),K.side=Mi,K.needsUpdate=!0,v.renderBufferDirect(ne,V,ie,K,P,Ce),K.side=xt):v.renderBufferDirect(ne,V,ie,K,P,Ce),P.onAfterRender(v,V,ne,ie,K,Ce)}function Fn(P,V,ne){V.isScene!==!0&&(V=ce);let ie=Se.get(P),K=m.state.lights,Ce=m.state.shadowsArray,Ge=K.state.version,Xe=Ee.getParameters(P,K.state,Ce,V,ne),Ye=Ee.getProgramCacheKey(Xe),et=ie.programs;ie.environment=P.isMeshStandardMaterial?V.environment:null,ie.fog=V.fog,ie.envMap=(P.isMeshStandardMaterial?k:w).get(P.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&P.envMap===null?V.environmentRotation:P.envMapRotation,et===void 0&&(P.addEventListener("dispose",dt),et=new Map,ie.programs=et);let nt=et.get(Ye);if(nt!==void 0){if(ie.currentProgram===nt&&ie.lightsStateVersion===Ge)return Xo(P,Xe),nt}else Xe.uniforms=Ee.getUniforms(P),P.onBeforeCompile(Xe,v),nt=Ee.acquireProgram(Xe,Ye),et.set(Ye,nt),ie.uniforms=Xe.uniforms;let qe=ie.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(qe.clippingPlanes=xe.uniform),Xo(P,Xe),ie.needsLights=Xl(P),ie.lightsStateVersion=Ge,ie.needsLights&&(qe.ambientLightColor.value=K.state.ambient,qe.lightProbe.value=K.state.probe,qe.directionalLights.value=K.state.directional,qe.directionalLightShadows.value=K.state.directionalShadow,qe.spotLights.value=K.state.spot,qe.spotLightShadows.value=K.state.spotShadow,qe.rectAreaLights.value=K.state.rectArea,qe.ltc_1.value=K.state.rectAreaLTC1,qe.ltc_2.value=K.state.rectAreaLTC2,qe.pointLights.value=K.state.point,qe.pointLightShadows.value=K.state.pointShadow,qe.hemisphereLights.value=K.state.hemi,qe.directionalShadowMap.value=K.state.directionalShadowMap,qe.directionalShadowMatrix.value=K.state.directionalShadowMatrix,qe.spotShadowMap.value=K.state.spotShadowMap,qe.spotLightMatrix.value=K.state.spotLightMatrix,qe.spotLightMap.value=K.state.spotLightMap,qe.pointShadowMap.value=K.state.pointShadowMap,qe.pointShadowMatrix.value=K.state.pointShadowMatrix),ie.currentProgram=nt,ie.uniformsList=null,nt}function ri(P){if(P.uniformsList===null){let V=P.currentProgram.getUniforms();P.uniformsList=gr.seqWithValue(V.seq,P.uniforms)}return P.uniformsList}function Xo(P,V){let ne=Se.get(P);ne.outputColorSpace=V.outputColorSpace,ne.batching=V.batching,ne.batchingColor=V.batchingColor,ne.instancing=V.instancing,ne.instancingColor=V.instancingColor,ne.instancingMorph=V.instancingMorph,ne.skinning=V.skinning,ne.morphTargets=V.morphTargets,ne.morphNormals=V.morphNormals,ne.morphColors=V.morphColors,ne.morphTargetsCount=V.morphTargetsCount,ne.numClippingPlanes=V.numClippingPlanes,ne.numIntersection=V.numClipIntersection,ne.vertexAlphas=V.vertexAlphas,ne.vertexTangents=V.vertexTangents,ne.toneMapping=V.toneMapping}function Yr(P,V,ne,ie,K){V.isScene!==!0&&(V=ce),D.resetTextureUnits();let Ce=V.fog,Ge=ie.isMeshStandardMaterial?V.environment:null,Xe=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:fs,Ye=(ie.isMeshStandardMaterial?k:w).get(ie.envMap||Ge),et=ie.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,nt=!!ne.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),qe=!!ne.morphAttributes.position,Ct=!!ne.morphAttributes.normal,Gt=!!ne.morphAttributes.color,Jt=ss;ie.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Jt=v.toneMapping);let Zn=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,_t=Zn!==void 0?Zn.length:0,Je=Se.get(ie),Tn=m.state.lights;if(q===!0&&(j===!0||P!==U)){let oi=P===U&&ie.id===M;xe.setState(ie,P,oi)}let Tt=!1;ie.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==Tn.state.version||Je.outputColorSpace!==Xe||K.isBatchedMesh&&Je.batching===!1||!K.isBatchedMesh&&Je.batching===!0||K.isBatchedMesh&&Je.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Je.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Je.instancing===!1||!K.isInstancedMesh&&Je.instancing===!0||K.isSkinnedMesh&&Je.skinning===!1||!K.isSkinnedMesh&&Je.skinning===!0||K.isInstancedMesh&&Je.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Je.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Je.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Je.instancingMorph===!1&&K.morphTexture!==null||Je.envMap!==Ye||ie.fog===!0&&Je.fog!==Ce||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==xe.numPlanes||Je.numIntersection!==xe.numIntersection)||Je.vertexAlphas!==et||Je.vertexTangents!==nt||Je.morphTargets!==qe||Je.morphNormals!==Ct||Je.morphColors!==Gt||Je.toneMapping!==Jt||Je.morphTargetsCount!==_t)&&(Tt=!0):(Tt=!0,Je.__version=ie.version);let mi=Je.currentProgram;Tt===!0&&(mi=Fn(ie,V,K));let qs=!1,Kn=!1,Yl=!1,Qt=mi.getUniforms(),Ji=Je.uniforms;if(ye.useProgram(mi.program)&&(qs=!0,Kn=!0,Yl=!0),ie.id!==M&&(M=ie.id,Kn=!0),qs||U!==P){te.reverseDepthBuffer?(de.copy(P.projectionMatrix),Cm(de),Pm(de),Qt.setValue(_,"projectionMatrix",de)):Qt.setValue(_,"projectionMatrix",P.projectionMatrix),Qt.setValue(_,"viewMatrix",P.matrixWorldInverse);let oi=Qt.map.cameraPosition;oi!==void 0&&oi.setValue(_,we.setFromMatrixPosition(P.matrixWorld)),te.logarithmicDepthBuffer&&Qt.setValue(_,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&Qt.setValue(_,"isOrthographic",P.isOrthographicCamera===!0),U!==P&&(U=P,Kn=!0,Yl=!0)}if(K.isSkinnedMesh){Qt.setOptional(_,K,"bindMatrix"),Qt.setOptional(_,K,"bindMatrixInverse");let oi=K.skeleton;oi&&(oi.boneTexture===null&&oi.computeBoneTexture(),Qt.setValue(_,"boneTexture",oi.boneTexture,D))}K.isBatchedMesh&&(Qt.setOptional(_,K,"batchingTexture"),Qt.setValue(_,"batchingTexture",K._matricesTexture,D),Qt.setOptional(_,K,"batchingIdTexture"),Qt.setValue(_,"batchingIdTexture",K._indirectTexture,D),Qt.setOptional(_,K,"batchingColorTexture"),K._colorsTexture!==null&&Qt.setValue(_,"batchingColorTexture",K._colorsTexture,D));let ql=ne.morphAttributes;if((ql.position!==void 0||ql.normal!==void 0||ql.color!==void 0)&&ze.update(K,ne,mi),(Kn||Je.receiveShadow!==K.receiveShadow)&&(Je.receiveShadow=K.receiveShadow,Qt.setValue(_,"receiveShadow",K.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(Ji.envMap.value=Ye,Ji.flipEnvMap.value=Ye.isCubeTexture&&Ye.isRenderTargetTexture===!1?-1:1),ie.isMeshStandardMaterial&&ie.envMap===null&&V.environment!==null&&(Ji.envMapIntensity.value=V.environmentIntensity),Kn&&(Qt.setValue(_,"toneMappingExposure",v.toneMappingExposure),Je.needsLights&&Wl(Ji,Yl),Ce&&ie.fog===!0&&Re.refreshFogUniforms(Ji,Ce),Re.refreshMaterialUniforms(Ji,ie,H,L,m.state.transmissionRenderTarget[P.id]),gr.upload(_,ri(Je),Ji,D)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(gr.upload(_,ri(Je),Ji,D),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&Qt.setValue(_,"center",K.center),Qt.setValue(_,"modelViewMatrix",K.modelViewMatrix),Qt.setValue(_,"normalMatrix",K.normalMatrix),Qt.setValue(_,"modelMatrix",K.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){let oi=ie.uniformsGroups;for(let Zl=0,Lp=oi.length;Zl<Lp;Zl++){let nf=oi[Zl];W.update(nf,mi),W.bind(nf,mi)}}return mi}function Wl(P,V){P.ambientLightColor.needsUpdate=V,P.lightProbe.needsUpdate=V,P.directionalLights.needsUpdate=V,P.directionalLightShadows.needsUpdate=V,P.pointLights.needsUpdate=V,P.pointLightShadows.needsUpdate=V,P.spotLights.needsUpdate=V,P.spotLightShadows.needsUpdate=V,P.rectAreaLights.needsUpdate=V,P.hemisphereLights.needsUpdate=V}function Xl(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(P,V,ne){Se.get(P.texture).__webglTexture=V,Se.get(P.depthTexture).__webglTexture=ne;let ie=Se.get(P);ie.__hasExternalTextures=!0,ie.__autoAllocateDepthBuffer=ne===void 0,ie.__autoAllocateDepthBuffer||Z.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ie.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,V){let ne=Se.get(P);ne.__webglFramebuffer=V,ne.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(P,V=0,ne=0){A=P,I=V,T=ne;let ie=!0,K=null,Ce=!1,Ge=!1;if(P){let Ye=Se.get(P);if(Ye.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(_.FRAMEBUFFER,null),ie=!1;else if(Ye.__webglFramebuffer===void 0)D.setupRenderTarget(P);else if(Ye.__hasExternalTextures)D.rebindTextures(P,Se.get(P.texture).__webglTexture,Se.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let qe=P.depthTexture;if(Ye.__boundDepthTexture!==qe){if(qe!==null&&Se.has(qe)&&(P.width!==qe.image.width||P.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(P)}}let et=P.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(Ge=!0);let nt=Se.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(nt[V])?K=nt[V][ne]:K=nt[V],Ce=!0):P.samples>0&&D.useMultisampledRTT(P)===!1?K=Se.get(P).__webglMultisampledFramebuffer:Array.isArray(nt)?K=nt[ne]:K=nt,x.copy(P.viewport),S.copy(P.scissor),N=P.scissorTest}else x.copy(F).multiplyScalar(H).floor(),S.copy(se).multiplyScalar(H).floor(),N=G;if(ye.bindFramebuffer(_.FRAMEBUFFER,K)&&ie&&ye.drawBuffers(P,K),ye.viewport(x),ye.scissor(S),ye.setScissorTest(N),Ce){let Ye=Se.get(P.texture);_.framebufferTexture2D(_.FRAMEBUFFER,_.COLOR_ATTACHMENT0,_.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ye.__webglTexture,ne)}else if(Ge){let Ye=Se.get(P.texture),et=V||0;_.framebufferTextureLayer(_.FRAMEBUFFER,_.COLOR_ATTACHMENT0,Ye.__webglTexture,ne||0,et)}M=-1},this.readRenderTargetPixels=function(P,V,ne,ie,K,Ce,Ge){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=Se.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ge!==void 0&&(Xe=Xe[Ge]),Xe){ye.bindFramebuffer(_.FRAMEBUFFER,Xe);try{let Ye=P.texture,et=Ye.format,nt=Ye.type;if(!te.textureFormatReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=P.width-ie&&ne>=0&&ne<=P.height-K&&_.readPixels(V,ne,ie,K,Ke.convert(et),Ke.convert(nt),Ce)}finally{let Ye=A!==null?Se.get(A).__webglFramebuffer:null;ye.bindFramebuffer(_.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(P,V,ne,ie,K,Ce,Ge){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=Se.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ge!==void 0&&(Xe=Xe[Ge]),Xe){let Ye=P.texture,et=Ye.format,nt=Ye.type;if(!te.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=P.width-ie&&ne>=0&&ne<=P.height-K){ye.bindFramebuffer(_.FRAMEBUFFER,Xe);let qe=_.createBuffer();_.bindBuffer(_.PIXEL_PACK_BUFFER,qe),_.bufferData(_.PIXEL_PACK_BUFFER,Ce.byteLength,_.STREAM_READ),_.readPixels(V,ne,ie,K,Ke.convert(et),Ke.convert(nt),0);let Ct=A!==null?Se.get(A).__webglFramebuffer:null;ye.bindFramebuffer(_.FRAMEBUFFER,Ct);let Gt=_.fenceSync(_.SYNC_GPU_COMMANDS_COMPLETE,0);return _.flush(),await Am(_,Gt,4),_.bindBuffer(_.PIXEL_PACK_BUFFER,qe),_.getBufferSubData(_.PIXEL_PACK_BUFFER,0,Ce),_.deleteBuffer(qe),_.deleteSync(Gt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,V=null,ne=0){P.isTexture!==!0&&(Ca("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,P=arguments[1]);let ie=Math.pow(2,-ne),K=Math.floor(P.image.width*ie),Ce=Math.floor(P.image.height*ie),Ge=V!==null?V.x:0,Xe=V!==null?V.y:0;D.setTexture2D(P,0),_.copyTexSubImage2D(_.TEXTURE_2D,ne,0,0,Ge,Xe,K,Ce),ye.unbindTexture()},this.copyTextureToTexture=function(P,V,ne=null,ie=null,K=0){P.isTexture!==!0&&(Ca("WebGLRenderer: copyTextureToTexture function signature has changed."),ie=arguments[0]||null,P=arguments[1],V=arguments[2],K=arguments[3]||0,ne=null);let Ce,Ge,Xe,Ye,et,nt;ne!==null?(Ce=ne.max.x-ne.min.x,Ge=ne.max.y-ne.min.y,Xe=ne.min.x,Ye=ne.min.y):(Ce=P.image.width,Ge=P.image.height,Xe=0,Ye=0),ie!==null?(et=ie.x,nt=ie.y):(et=0,nt=0);let qe=Ke.convert(V.format),Ct=Ke.convert(V.type);D.setTexture2D(V,0),_.pixelStorei(_.UNPACK_FLIP_Y_WEBGL,V.flipY),_.pixelStorei(_.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),_.pixelStorei(_.UNPACK_ALIGNMENT,V.unpackAlignment);let Gt=_.getParameter(_.UNPACK_ROW_LENGTH),Jt=_.getParameter(_.UNPACK_IMAGE_HEIGHT),Zn=_.getParameter(_.UNPACK_SKIP_PIXELS),_t=_.getParameter(_.UNPACK_SKIP_ROWS),Je=_.getParameter(_.UNPACK_SKIP_IMAGES),Tn=P.isCompressedTexture?P.mipmaps[K]:P.image;_.pixelStorei(_.UNPACK_ROW_LENGTH,Tn.width),_.pixelStorei(_.UNPACK_IMAGE_HEIGHT,Tn.height),_.pixelStorei(_.UNPACK_SKIP_PIXELS,Xe),_.pixelStorei(_.UNPACK_SKIP_ROWS,Ye),P.isDataTexture?_.texSubImage2D(_.TEXTURE_2D,K,et,nt,Ce,Ge,qe,Ct,Tn.data):P.isCompressedTexture?_.compressedTexSubImage2D(_.TEXTURE_2D,K,et,nt,Tn.width,Tn.height,qe,Tn.data):_.texSubImage2D(_.TEXTURE_2D,K,et,nt,Ce,Ge,qe,Ct,Tn),_.pixelStorei(_.UNPACK_ROW_LENGTH,Gt),_.pixelStorei(_.UNPACK_IMAGE_HEIGHT,Jt),_.pixelStorei(_.UNPACK_SKIP_PIXELS,Zn),_.pixelStorei(_.UNPACK_SKIP_ROWS,_t),_.pixelStorei(_.UNPACK_SKIP_IMAGES,Je),K===0&&V.generateMipmaps&&_.generateMipmap(_.TEXTURE_2D),ye.unbindTexture()},this.copyTextureToTexture3D=function(P,V,ne=null,ie=null,K=0){P.isTexture!==!0&&(Ca("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ne=arguments[0]||null,ie=arguments[1]||null,P=arguments[2],V=arguments[3],K=arguments[4]||0);let Ce,Ge,Xe,Ye,et,nt,qe,Ct,Gt,Jt=P.isCompressedTexture?P.mipmaps[K]:P.image;ne!==null?(Ce=ne.max.x-ne.min.x,Ge=ne.max.y-ne.min.y,Xe=ne.max.z-ne.min.z,Ye=ne.min.x,et=ne.min.y,nt=ne.min.z):(Ce=Jt.width,Ge=Jt.height,Xe=Jt.depth,Ye=0,et=0,nt=0),ie!==null?(qe=ie.x,Ct=ie.y,Gt=ie.z):(qe=0,Ct=0,Gt=0);let Zn=Ke.convert(V.format),_t=Ke.convert(V.type),Je;if(V.isData3DTexture)D.setTexture3D(V,0),Je=_.TEXTURE_3D;else if(V.isDataArrayTexture||V.isCompressedArrayTexture)D.setTexture2DArray(V,0),Je=_.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}_.pixelStorei(_.UNPACK_FLIP_Y_WEBGL,V.flipY),_.pixelStorei(_.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),_.pixelStorei(_.UNPACK_ALIGNMENT,V.unpackAlignment);let Tn=_.getParameter(_.UNPACK_ROW_LENGTH),Tt=_.getParameter(_.UNPACK_IMAGE_HEIGHT),mi=_.getParameter(_.UNPACK_SKIP_PIXELS),qs=_.getParameter(_.UNPACK_SKIP_ROWS),Kn=_.getParameter(_.UNPACK_SKIP_IMAGES);_.pixelStorei(_.UNPACK_ROW_LENGTH,Jt.width),_.pixelStorei(_.UNPACK_IMAGE_HEIGHT,Jt.height),_.pixelStorei(_.UNPACK_SKIP_PIXELS,Ye),_.pixelStorei(_.UNPACK_SKIP_ROWS,et),_.pixelStorei(_.UNPACK_SKIP_IMAGES,nt),P.isDataTexture||P.isData3DTexture?_.texSubImage3D(Je,K,qe,Ct,Gt,Ce,Ge,Xe,Zn,_t,Jt.data):V.isCompressedArrayTexture?_.compressedTexSubImage3D(Je,K,qe,Ct,Gt,Ce,Ge,Xe,Zn,Jt.data):_.texSubImage3D(Je,K,qe,Ct,Gt,Ce,Ge,Xe,Zn,_t,Jt),_.pixelStorei(_.UNPACK_ROW_LENGTH,Tn),_.pixelStorei(_.UNPACK_IMAGE_HEIGHT,Tt),_.pixelStorei(_.UNPACK_SKIP_PIXELS,mi),_.pixelStorei(_.UNPACK_SKIP_ROWS,qs),_.pixelStorei(_.UNPACK_SKIP_IMAGES,Kn),K===0&&V.generateMipmaps&&_.generateMipmap(Je),ye.unbindTexture()},this.initRenderTarget=function(P){Se.get(P).__webglFramebuffer===void 0&&D.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?D.setTextureCube(P,0):P.isData3DTexture?D.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?D.setTexture2DArray(P,0):D.setTexture2D(P,0),ye.unbindTexture()},this.resetState=function(){I=0,T=0,A=null,ye.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===mh?"display-p3":"srgb",t.unpackColorSpace=vt.workingColorSpace===dl?"display-p3":"srgb"}},Wa=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new De(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Xa=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ya=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=m0,this.updateRanges=[],this.version=0,this.uuid=Pi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,o=this.stride;s<o;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},zn=new R,uo=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)zn.fromBufferAttribute(this,t),zn.applyMatrix4(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zn.fromBufferAttribute(this,t),zn.applyNormalMatrix(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zn.fromBufferAttribute(this,t),zn.transformDirection(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=xi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Pt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=xi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=xi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=xi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=xi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),s=Pt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),s=Pt(s,this.array),o=Pt(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=o,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return new Xt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},po=class extends Si{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qr=new R,cr=new R,hr=new R,fr=new le,$r=new le,zd=new $e,ua=new R,eo=new R,pa=new R,$f=new le,_c=new le,ed=new le,qa=class extends rn{constructor(e=new po){if(super(),this.isSprite=!0,this.type="Sprite",lr===void 0){lr=new wt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ya(t,5);lr.setIndex([0,1,2,0,2,3]),lr.setAttribute("position",new uo(n,3,0,!1)),lr.setAttribute("uv",new uo(n,2,3,!1))}this.geometry=lr,this.material=e,this.center=new le(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),cr.setFromMatrixScale(this.matrixWorld),zd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),hr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&cr.multiplyScalar(-hr.z);let n=this.material.rotation,s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));let r=this.center;ma(ua.set(-.5,-.5,0),hr,r,cr,s,o),ma(eo.set(.5,-.5,0),hr,r,cr,s,o),ma(pa.set(.5,.5,0),hr,r,cr,s,o),$f.set(0,0),_c.set(1,0),ed.set(1,1);let a=e.ray.intersectTriangle(ua,eo,pa,!1,Qr);if(a===null&&(ma(eo.set(-.5,.5,0),hr,r,cr,s,o),_c.set(0,1),a=e.ray.intersectTriangle(ua,pa,eo,!1,Qr),a===null))return;let c=e.ray.origin.distanceTo(Qr);c<e.near||c>e.far||t.push({distance:c,point:Qr.clone(),uv:is.getInterpolation(Qr,ua,eo,pa,$f,_c,ed,new le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};ls=class extends wn{constructor(e=null,t=1,n=1,s,o,r,a,c,l=sn,h=sn,f,d){super(null,r,a,c,l,h,s,o,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},mo=class extends Si{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Za=new R,Ka=new R,td=new $e,to=new Ds,ga=new Is,Tc=new R,nd=new R,D0=class extends rn{constructor(e=new wt,t=new mo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,o=t.count;s<o;s++)Za.fromBufferAttribute(t,s-1),Ka.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Za.distanceTo(Ka);e.setAttribute("lineDistance",new st(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,o=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(s),ga.radius+=o,e.ray.intersectsSphere(ga)===!1)return;td.copy(s).invert(),to.copy(e.ray).applyMatrix4(td);let a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let u=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let g=u,m=p-1;g<m;g+=l){let y=h.getX(g),b=h.getX(g+1),v=ya(this,e,to,c,y,b);v&&t.push(v)}if(this.isLineLoop){let g=h.getX(p-1),m=h.getX(u),y=ya(this,e,to,c,g,m);y&&t.push(y)}}else{let u=Math.max(0,r.start),p=Math.min(d.count,r.start+r.count);for(let g=u,m=p-1;g<m;g+=l){let y=ya(this,e,to,c,g,g+1);y&&t.push(y)}if(this.isLineLoop){let g=ya(this,e,to,c,p-1,u);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};id=new R,sd=new R,Ja=class extends D0{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,o=t.count;s<o;s+=2)id.fromBufferAttribute(t,s),sd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+id.distanceTo(sd);e.setAttribute("lineDistance",new st(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},go=class extends Si{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},rd=new $e,L0=new Ds,va=new Is,xa=new R,Ls=class extends rn{constructor(e=new wt,t=new go){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,o=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(s),va.radius+=o,e.ray.intersectsSphere(va)===!1)return;rd.copy(s).invert(),L0.copy(e.ray).applyMatrix4(rd);let a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let d=Math.max(0,r.start),u=Math.min(l.count,r.start+r.count);for(let p=d,g=u;p<g;p++){let m=l.getX(p);xa.fromBufferAttribute(f,m),od(xa,m,c,s,e,t,this)}}else{let d=Math.max(0,r.start),u=Math.min(f.count,r.start+r.count);for(let p=d,g=u;p<g;p++)xa.fromBufferAttribute(f,p),od(xa,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};Tr=class extends wn{constructor(e,t,n,s,o,r,a,c,l){super(e,t,n,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},hi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),o=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),o+=n.distanceTo(s),t.push(o),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,o=n.length,r;t?r=t:r=e*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(o-1);let h=n[s],d=n[s+1]-h,u=(r-h)/d;return(s+u)/(o-1)}getTangent(e,t){let s=e-1e-4,o=e+1e-4;s<0&&(s=0),o>1&&(o=1);let r=this.getPoint(s),a=this.getPoint(o),c=t||(r.isVector2?new le:new R);return c.copy(a).sub(r).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new R,s=[],o=[],r=[],a=new R,c=new $e;for(let u=0;u<=e;u++){let p=u/e;s[u]=this.getTangentAt(p,new R)}o[0]=new R,r[0]=new R;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let u=1;u<=e;u++){if(o[u]=o[u-1].clone(),r[u]=r[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(nn(s[u-1].dot(s[u]),-1,1));o[u].applyMatrix4(c.makeRotationAxis(a,p))}r[u].crossVectors(s[u],o[u])}if(t===!0){let u=Math.acos(nn(o[0].dot(o[e]),-1,1));u/=e,s[0].dot(a.crossVectors(o[0],o[e]))>0&&(u=-u);for(let p=1;p<=e;p++)o[p].applyMatrix4(c.makeRotationAxis(s[p],u*p)),r[p].crossVectors(s[p],o[p])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},yo=class extends hi{constructor(e=0,t=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new le){let n=t,s=Math.PI*2,o=this.aEndAngle-this.aStartAngle,r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);let a=this.aStartAngle+e*o,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,u=l-this.aY;c=d*h-u*f+this.aX,l=d*f+u*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},N0=class extends yo{constructor(e,t,n,s,o,r){super(e,t,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}};ba=new R,wc=new vh,Rc=new vh,Ac=new vh,Rn=class extends hi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new R){let n=t,s=this.points,o=s.length,r=(o-(this.closed?0:1))*e,a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%o]:(ba.subVectors(s[0],s[1]).add(s[0]),l=ba);let f=s[a%o],d=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(ba.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=ba),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(f),u),g=Math.pow(f.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(h),u);g<1e-4&&(g=1),p<1e-4&&(p=g),m<1e-4&&(m=g),wc.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,p,g,m),Rc.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,p,g,m),Ac.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,p,g,m)}else this.curveType==="catmullrom"&&(wc.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),Rc.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),Ac.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return n.set(wc.calc(c),Rc.calc(c),Ac.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new R().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};ja=class extends hi{constructor(e=new le,t=new le,n=new le,s=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new le){let n=t,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(lo(e,s.x,o.x,r.x,a.x),lo(e,s.y,o.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},U0=class extends hi{constructor(e=new R,t=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new R){let n=t,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(lo(e,s.x,o.x,r.x,a.x),lo(e,s.y,o.y,r.y,a.y),lo(e,s.z,o.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qa=class extends hi{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},H0=class extends hi{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$a=class extends hi{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){let n=t,s=this.v0,o=this.v1,r=this.v2;return n.set(ao(e,s.x,o.x,r.x),ao(e,s.y,o.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},el=class extends hi{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,s=this.v0,o=this.v1,r=this.v2;return n.set(ao(e,s.x,o.x,r.x),ao(e,s.y,o.y,r.y),ao(e,s.z,o.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tl=class extends hi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let n=t,s=this.points,o=(s.length-1)*e,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],h=s[r>s.length-2?s.length-1:r+1],f=s[r>s.length-3?s.length-1:r+2];return n.set(ad(a,c.x,l.x,h.x,f.x),ad(a,c.y,l.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new le().fromArray(s))}return this}},nl=Object.freeze({__proto__:null,ArcCurve:N0,CatmullRomCurve3:Rn,CubicBezierCurve:ja,CubicBezierCurve3:U0,EllipseCurve:yo,LineCurve:Qa,LineCurve3:H0,QuadraticBezierCurve:$a,QuadraticBezierCurve3:el,SplineCurve:tl}),z0=class extends hi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),o=0;for(;o<s.length;){if(s[o]>=n){let r=s[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,t)}o++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,o=this.curves;s<o.length;s++){let r=o[s],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,c=r.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new nl[s.type]().fromJSON(s))}return this}},Ns=class extends z0{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Qa(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let o=new $a(this.currentPoint.clone(),new le(e,t),new le(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,o,r){let a=new ja(this.currentPoint.clone(),new le(e,t),new le(n,s),new le(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new tl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,o,r){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,o,r),this}absarc(e,t,n,s,o,r){return this.absellipse(e,t,n,n,s,o,r),this}ellipse(e,t,n,s,o,r,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,o,r,a,c),this}absellipse(e,t,n,s,o,r,a,c){let l=new yo(e,t,n,s,o,r,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},O0=class i extends wt{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=nn(s,0,Math.PI*2);let o=[],r=[],a=[],c=[],l=[],h=1/t,f=new R,d=new le,u=new R,p=new R,g=new R,m=0,y=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,y=e[b+1].y-e[b].y,u.x=y*1,u.y=-m,u.z=y*0,g.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case e.length-1:c.push(g.x,g.y,g.z);break;default:m=e[b+1].x-e[b].x,y=e[b+1].y-e[b].y,u.x=y*1,u.y=-m,u.z=y*0,p.copy(u),u.x+=g.x,u.y+=g.y,u.z+=g.z,u.normalize(),c.push(u.x,u.y,u.z),g.copy(p)}for(let b=0;b<=t;b++){let v=n+b*h*s,E=Math.sin(v),I=Math.cos(v);for(let T=0;T<=e.length-1;T++){f.x=e[T].x*E,f.y=e[T].y,f.z=e[T].x*I,r.push(f.x,f.y,f.z),d.x=b/t,d.y=T/(e.length-1),a.push(d.x,d.y);let A=c[3*T+0]*E,M=c[3*T+1],U=c[3*T+0]*I;l.push(A,M,U)}}for(let b=0;b<t;b++)for(let v=0;v<e.length-1;v++){let E=v+b*e.length,I=E,T=E+e.length,A=E+e.length+1,M=E+1;o.push(I,T,M),o.push(A,M,T)}this.setIndex(o),this.setAttribute("position",new st(r,3)),this.setAttribute("uv",new st(a,2)),this.setAttribute("normal",new st(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},$n=class i extends O0{constructor(e=1,t=1,n=4,s=8){let o=new Ns;o.absarc(0,-t/2,e,Math.PI*1.5,0),o.absarc(0,t/2,e,0,Math.PI*.5),super(o.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},cs=class i extends wt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let o=[],r=[],a=[],c=[],l=new R,h=new le;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let u=n+f/t*s;l.x=e*Math.cos(u),l.y=e*Math.sin(u),r.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(r[d]/e+1)/2,h.y=(r[d+1]/e+1)/2,c.push(h.x,h.y)}for(let f=1;f<=t;f++)o.push(f,f+1,0);this.setIndex(o),this.setAttribute("position",new st(r,3)),this.setAttribute("normal",new st(a,3)),this.setAttribute("uv",new st(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ke=class i extends wt{constructor(e=1,t=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),o=Math.floor(o);let h=[],f=[],d=[],u=[],p=0,g=[],m=n/2,y=0;b(),r===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new st(f,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(u,2));function b(){let E=new R,I=new R,T=0,A=(t-e)/n;for(let M=0;M<=o;M++){let U=[],x=M/o,S=x*(t-e)+e;for(let N=0;N<=s;N++){let z=N/s,B=z*c+a,C=Math.sin(B),L=Math.cos(B);I.x=S*C,I.y=-x*n+m,I.z=S*L,f.push(I.x,I.y,I.z),E.set(C,A,L).normalize(),d.push(E.x,E.y,E.z),u.push(z,1-x),U.push(p++)}g.push(U)}for(let M=0;M<s;M++)for(let U=0;U<o;U++){let x=g[U][M],S=g[U+1][M],N=g[U+1][M+1],z=g[U][M+1];e>0&&(h.push(x,S,z),T+=3),t>0&&(h.push(S,N,z),T+=3)}l.addGroup(y,T,0),y+=T}function v(E){let I=p,T=new le,A=new R,M=0,U=E===!0?e:t,x=E===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,m*x,0),d.push(0,x,0),u.push(.5,.5),p++;let S=p;for(let N=0;N<=s;N++){let B=N/s*c+a,C=Math.cos(B),L=Math.sin(B);A.x=U*L,A.y=m*x,A.z=U*C,f.push(A.x,A.y,A.z),d.push(0,x,0),T.x=C*.5+.5,T.y=L*.5*x+.5,u.push(T.x,T.y),p++}for(let N=0;N<s;N++){let z=I+N,B=S+N;E===!0?h.push(B,B+1,z):h.push(B+1,B,z),M+=3}l.addGroup(y,M,E===!0?1:2),y+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ei=class i extends ke{constructor(e=1,t=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,e,t,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ii=class extends Ns{constructor(e){super(e),this.uuid=Pi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ns().fromJSON(s))}return this}},Iv={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,o=Od(i,0,s,t,!0),r=[];if(!o||o.next===o.prev)return r;let a,c,l,h,f,d,u;if(n&&(o=Hv(i,e,o,t)),i.length>80*t){a=l=i[0],c=h=i[1];for(let p=t;p<s;p+=t)f=i[p],d=i[p+1],f<a&&(a=f),d<c&&(c=d),f>l&&(l=f),d>h&&(h=d);u=Math.max(l-a,h-c),u=u!==0?32767/u:0}return vo(o,r,t,a,c,u,0),r}};rs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,o=0;o<t;s=o++)n+=e[s].x*e[o].y-e[o].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],o=[];cd(e),hd(n,e);let r=e.length;t.forEach(cd);for(let c=0;c<t.length;c++)s.push(r),r+=t[c].length,hd(n,t[c]);let a=Iv.triangulate(n,s);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}};Mo=class i extends wt{constructor(e=new Ii([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];r(l)}this.setAttribute("position",new st(s,3)),this.setAttribute("uv",new st(o,2)),this.computeVertexNormals();function r(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:u-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,y=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Zv,v,E=!1,I,T,A,M;y&&(v=y.getSpacedPoints(h),E=!0,d=!1,I=y.computeFrenetFrames(h,!1),T=new R,A=new R,M=new R),d||(m=0,u=0,p=0,g=0);let U=a.extractPoints(l),x=U.shape,S=U.holes;if(!rs.isClockWise(x)){x=x.reverse();for(let J=0,_=S.length;J<_;J++){let $=S[J];rs.isClockWise($)&&(S[J]=$.reverse())}}let z=rs.triangulateShape(x,S),B=x;for(let J=0,_=S.length;J<_;J++){let $=S[J];x=x.concat($)}function C(J,_,$){return _||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(_,$)}let L=x.length,H=z.length;function O(J,_,$){let Z,te,ye,_e=J.x-_.x,Se=J.y-_.y,D=$.x-J.x,w=$.y-J.y,k=_e*_e+Se*Se,ee=_e*w-Se*D;if(Math.abs(ee)>Number.EPSILON){let pe=Math.sqrt(k),he=Math.sqrt(D*D+w*w),Ee=_.x-Se/pe,Re=_.y+_e/pe,Te=$.x-w/he,Ze=$.y+D/he,xe=((Te-Ee)*w-(Ze-Re)*D)/(_e*w-Se*D);Z=Ee+_e*xe-J.x,te=Re+Se*xe-J.y;let Ne=Z*Z+te*te;if(Ne<=2)return new le(Z,te);ye=Math.sqrt(Ne/2)}else{let pe=!1;_e>Number.EPSILON?D>Number.EPSILON&&(pe=!0):_e<-Number.EPSILON?D<-Number.EPSILON&&(pe=!0):Math.sign(Se)===Math.sign(w)&&(pe=!0),pe?(Z=-Se,te=_e,ye=Math.sqrt(k)):(Z=_e,te=Se,ye=Math.sqrt(k/2))}return new le(Z/ye,te/ye)}let Y=[];for(let J=0,_=B.length,$=_-1,Z=J+1;J<_;J++,$++,Z++)$===_&&($=0),Z===_&&(Z=0),Y[J]=O(B[J],B[$],B[Z]);let F=[],se,G=Y.concat();for(let J=0,_=S.length;J<_;J++){let $=S[J];se=[];for(let Z=0,te=$.length,ye=te-1,_e=Z+1;Z<te;Z++,ye++,_e++)ye===te&&(ye=0),_e===te&&(_e=0),se[Z]=O($[Z],$[ye],$[_e]);F.push(se),G=G.concat(se)}for(let J=0;J<m;J++){let _=J/m,$=u*Math.cos(_*Math.PI/2),Z=p*Math.sin(_*Math.PI/2)+g;for(let te=0,ye=B.length;te<ye;te++){let _e=C(B[te],Y[te],Z);Q(_e.x,_e.y,-$)}for(let te=0,ye=S.length;te<ye;te++){let _e=S[te];se=F[te];for(let Se=0,D=_e.length;Se<D;Se++){let w=C(_e[Se],se[Se],Z);Q(w.x,w.y,-$)}}}let ae=p+g;for(let J=0;J<L;J++){let _=d?C(x[J],G[J],ae):x[J];E?(A.copy(I.normals[0]).multiplyScalar(_.x),T.copy(I.binormals[0]).multiplyScalar(_.y),M.copy(v[0]).add(A).add(T),Q(M.x,M.y,M.z)):Q(_.x,_.y,0)}for(let J=1;J<=h;J++)for(let _=0;_<L;_++){let $=d?C(x[_],G[_],ae):x[_];E?(A.copy(I.normals[J]).multiplyScalar($.x),T.copy(I.binormals[J]).multiplyScalar($.y),M.copy(v[J]).add(A).add(T),Q(M.x,M.y,M.z)):Q($.x,$.y,f/h*J)}for(let J=m-1;J>=0;J--){let _=J/m,$=u*Math.cos(_*Math.PI/2),Z=p*Math.sin(_*Math.PI/2)+g;for(let te=0,ye=B.length;te<ye;te++){let _e=C(B[te],Y[te],Z);Q(_e.x,_e.y,f+$)}for(let te=0,ye=S.length;te<ye;te++){let _e=S[te];se=F[te];for(let Se=0,D=_e.length;Se<D;Se++){let w=C(_e[Se],se[Se],Z);E?Q(w.x,w.y+v[h-1].y,v[h-1].x+$):Q(w.x,w.y,f+$)}}}q(),j();function q(){let J=s.length/3;if(d){let _=0,$=L*_;for(let Z=0;Z<H;Z++){let te=z[Z];we(te[2]+$,te[1]+$,te[0]+$)}_=h+m*2,$=L*_;for(let Z=0;Z<H;Z++){let te=z[Z];we(te[0]+$,te[1]+$,te[2]+$)}}else{for(let _=0;_<H;_++){let $=z[_];we($[2],$[1],$[0])}for(let _=0;_<H;_++){let $=z[_];we($[0]+L*h,$[1]+L*h,$[2]+L*h)}}n.addGroup(J,s.length/3-J,0)}function j(){let J=s.length/3,_=0;de(B,_),_+=B.length;for(let $=0,Z=S.length;$<Z;$++){let te=S[$];de(te,_),_+=te.length}n.addGroup(J,s.length/3-J,1)}function de(J,_){let $=J.length;for(;--$>=0;){let Z=$,te=$-1;te<0&&(te=J.length-1);for(let ye=0,_e=h+m*2;ye<_e;ye++){let Se=L*ye,D=L*(ye+1),w=_+Z+Se,k=_+te+Se,ee=_+te+D,pe=_+Z+D;oe(w,k,ee,pe)}}}function Q(J,_,$){c.push(J),c.push(_),c.push($)}function we(J,_,$){ce(J),ce(_),ce($);let Z=s.length/3,te=b.generateTopUV(n,s,Z-3,Z-2,Z-1);me(te[0]),me(te[1]),me(te[2])}function oe(J,_,$,Z){ce(J),ce(_),ce(Z),ce(_),ce($),ce(Z);let te=s.length/3,ye=b.generateSideWallUV(n,s,te-6,te-3,te-2,te-1);me(ye[0]),me(ye[1]),me(ye[3]),me(ye[1]),me(ye[2]),me(ye[3])}function ce(J){s.push(c[J*3+0]),s.push(c[J*3+1]),s.push(c[J*3+2])}function me(J){o.push(J.x),o.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Kv(t,n,e)}static fromJSON(e,t){let n=[];for(let o=0,r=e.shapes.length;o<r;o++){let a=t[e.shapes[o]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new nl[s.type]().fromJSON(s)),new i(n,e.options)}},Zv={generateTopUV:function(i,e,t,n,s){let o=e[t*3],r=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new le(o,r),new le(a,c),new le(l,h)]},generateSideWallUV:function(i,e,t,n,s,o){let r=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],f=e[n*3+2],d=e[s*3],u=e[s*3+1],p=e[s*3+2],g=e[o*3],m=e[o*3+1],y=e[o*3+2];return Math.abs(a-h)<Math.abs(r-l)?[new le(r,1-c),new le(l,1-f),new le(d,1-p),new le(g,1-y)]:[new le(a,1-c),new le(h,1-f),new le(u,1-p),new le(m,1-y)]}};wr=class i extends wt{constructor(e=new Ii([new le(0,.5),new le(-.5,-.5),new le(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],o=[],r=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new st(s,3)),this.setAttribute("normal",new st(o,3)),this.setAttribute("uv",new st(r,2));function l(h){let f=s.length/3,d=h.extractPoints(t),u=d.shape,p=d.holes;rs.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,y=p.length;m<y;m++){let b=p[m];rs.isClockWise(b)===!0&&(p[m]=b.reverse())}let g=rs.triangulateShape(u,p);for(let m=0,y=p.length;m<y;m++){let b=p[m];u=u.concat(b)}for(let m=0,y=u.length;m<y;m++){let b=u[m];s.push(b.x,b.y,0),o.push(0,0,1),r.push(b.x,b.y)}for(let m=0,y=g.length;m<y;m++){let b=g[m],v=b[0]+f,E=b[1]+f,I=b[2]+f;n.push(v,E,I),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Jv(t,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let r=t[e.shapes[s]];n.push(r)}return new i(n,e.curveSegments)}};at=class i extends wt{constructor(e=1,t=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(r+a,Math.PI),l=0,h=[],f=new R,d=new R,u=[],p=[],g=[],m=[];for(let y=0;y<=n;y++){let b=[],v=y/n,E=0;y===0&&r===0?E=.5/t:y===n&&c===Math.PI&&(E=-.5/t);for(let I=0;I<=t;I++){let T=I/t;f.x=-e*Math.cos(s+T*o)*Math.sin(r+v*a),f.y=e*Math.cos(r+v*a),f.z=e*Math.sin(s+T*o)*Math.sin(r+v*a),p.push(f.x,f.y,f.z),d.copy(f).normalize(),g.push(d.x,d.y,d.z),m.push(T+E,1-v),b.push(l++)}h.push(b)}for(let y=0;y<n;y++)for(let b=0;b<t;b++){let v=h[y][b+1],E=h[y][b],I=h[y+1][b],T=h[y+1][b+1];(y!==0||r>0)&&u.push(v,E,T),(y!==n-1||c<Math.PI)&&u.push(E,I,T)}this.setIndex(u),this.setAttribute("position",new st(p,3)),this.setAttribute("normal",new st(g,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},ut=class i extends wt{constructor(e=1,t=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);let r=[],a=[],c=[],l=[],h=new R,f=new R,d=new R;for(let u=0;u<=n;u++)for(let p=0;p<=s;p++){let g=p/s*o,m=u/n*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(g),f.y=(e+t*Math.cos(m))*Math.sin(g),f.z=t*Math.sin(m),a.push(f.x,f.y,f.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),d.subVectors(f,h).normalize(),c.push(d.x,d.y,d.z),l.push(p/s),l.push(u/n)}for(let u=1;u<=n;u++)for(let p=1;p<=s;p++){let g=(s+1)*u+p-1,m=(s+1)*(u-1)+p-1,y=(s+1)*(u-1)+p,b=(s+1)*u+p;r.push(g,m,b),r.push(m,y,b)}this.setIndex(r),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Wn=class i extends wt{constructor(e=new el(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,n=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:o};let r=e.computeFrenetFrames(t,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let a=new R,c=new R,l=new le,h=new R,f=[],d=[],u=[],p=[];g(),this.setIndex(p),this.setAttribute("position",new st(f,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(u,2));function g(){for(let v=0;v<t;v++)m(v);m(o===!1?t:0),b(),y()}function m(v){h=e.getPointAt(v/t,h);let E=r.normals[v],I=r.binormals[v];for(let T=0;T<=s;T++){let A=T/s*Math.PI*2,M=Math.sin(A),U=-Math.cos(A);c.x=U*E.x+M*I.x,c.y=U*E.y+M*I.y,c.z=U*E.z+M*I.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,f.push(a.x,a.y,a.z)}}function y(){for(let v=1;v<=t;v++)for(let E=1;E<=s;E++){let I=(s+1)*(v-1)+(E-1),T=(s+1)*v+(E-1),A=(s+1)*v+E,M=(s+1)*(v-1)+E;p.push(I,T,M),p.push(T,A,M)}}function b(){for(let v=0;v<=t;v++)for(let E=0;E<=s;E++)l.x=v/t,l.y=E/s,u.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new nl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},il=class extends ot{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},It=class extends Si{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ph,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fi=class extends It{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return nn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new De(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new De(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new De(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},sl=class extends Si{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ph,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};Rr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],o=t[n-1];n:{e:{let r;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<o)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(o=s,s=t[++n],e<s)break e}r=t.length;break t}if(!(e>=o)){let a=t[1];e<a&&(n=2,o=a);for(let c=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=o,o=t[--n-1],e>=o)break e}r=n,n=0;break t}break n}for(;n<r;){let a=n+r>>>1;e<t[a]?r=a:n=a+1}if(s=t[n],o=t[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,s)}return this.interpolate_(n,o,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s;for(let r=0;r!==s;++r)t[r]=n[o+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},F0=class extends Rr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:af,endingEnd:af}}intervalChanged_(e,t,n){let s=this.parameterPositions,o=e-2,r=e+1,a=s[o],c=s[r];if(a===void 0)switch(this.getSettings_().endingStart){case lf:o=e,a=2*t-n;break;case cf:o=s.length-2,a=t+s[o]-s[o+1];break;default:o=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case lf:r=e,c=2*n-t;break;case cf:r=1,c=n+s[1]-s[0];break;default:r=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=o*h,this._offsetNext=r*h}interpolate_(e,t,n,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(n-t)/(s-t),g=p*p,m=g*p,y=-d*m+2*d*g-d*p,b=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*p+1,v=(-1-u)*m+(1.5+u)*g+.5*p,E=u*m-u*g;for(let I=0;I!==a;++I)o[I]=y*r[h+I]+b*r[l+I]+v*r[c+I]+E*r[f+I];return o}},G0=class extends Rr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),f=1-h;for(let d=0;d!==a;++d)o[d]=r[l+d]*f+r[c+d]*h;return o}},V0=class extends Rr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},_i=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Sa(t,this.TimeBufferType),this.values=Sa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Sa(e.times,Array),values:Sa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new V0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new G0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new F0(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Pa:t=this.InterpolantFactoryMethodDiscrete;break;case p0:t=this.InterpolantFactoryMethodLinear;break;case Jl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pa;case this.InterpolantFactoryMethodLinear:return p0;case this.InterpolantFactoryMethodSmooth:return Jl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,o=0,r=s-1;for(;o!==s&&n[o]<e;)++o;for(;r!==-1&&n[r]>t;)--r;if(++r,o!==0||r!==s){o>=r&&(r=Math.max(r,1),o=r-1);let a=this.getValueSize();this.times=n.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,o=n.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let a=0;a!==o;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(r!==null&&r>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,r),e=!1;break}r=c}if(s!==void 0&&jv(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Jl,o=e.length-1,r=1;for(let a=1;a<o;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let f=a*n,d=f-n,u=f+n;for(let p=0;p!==n;++p){let g=t[f+p];if(g!==t[d+p]||g!==t[u+p]){c=!0;break}}}if(c){if(a!==r){e[r]=e[a];let f=a*n,d=r*n;for(let u=0;u!==n;++u)t[d+u]=t[f+u]}++r}}if(o>0){e[r]=e[o];for(let a=o*n,c=r*n,l=0;l!==n;++l)t[c+l]=t[a+l];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=p0;Hs=class extends _i{constructor(e,t,n){super(e,t,n)}};Hs.prototype.ValueTypeName="bool";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=Pa;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;W0=class extends _i{};W0.prototype.ValueTypeName="color";X0=class extends _i{};X0.prototype.ValueTypeName="number";Y0=class extends Rr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)En.slerpFlat(o,0,r,l-a,r,l,c);return o}},rl=class extends _i{InterpolantFactoryMethodLinear(e){return new Y0(this.times,this.values,this.getValueSize(),e)}};rl.prototype.ValueTypeName="quaternion";rl.prototype.InterpolantFactoryMethodSmooth=void 0;zs=class extends _i{constructor(e,t,n){super(e,t,n)}};zs.prototype.ValueTypeName="string";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=Pa;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;q0=class extends _i{};q0.prototype.ValueTypeName="vector";Z0=class{constructor(e,t,n){let s=this,o=!1,r=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,o===!1&&s.onStart!==void 0&&s.onStart(h,r,a),o=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let u=l[f],p=l[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null}}},Qv=new Z0,K0=class{constructor(e){this.manager=e!==void 0?e:Qv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,o){n.load(e,s,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};K0.DEFAULT_MATERIAL_NAME="__DEFAULT";Ar=class extends rn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ol=class extends Ar{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Cc=new $e,fd=new R,dd=new R,Eo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fo,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;fd.setFromMatrixPosition(e.matrixWorld),t.position.copy(fd),dd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dd),t.updateMatrixWorld(),Cc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Cc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},J0=class extends Eo{constructor(){super(new ln(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=br*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,o=e.distance||t.far;(n!==t.fov||s!==t.aspect||o!==t.far)&&(t.fov=n,t.aspect=s,t.far=o,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},al=class extends Ar{constructor(e,t,n=0,s=Math.PI/3,o=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.distance=n,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new J0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ud=new $e,no=new R,Pc=new R,j0=class extends Eo{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new le(4,2),this._viewportCount=6,this._viewports=[new Mt(2,1,1,1),new Mt(0,1,1,1),new Mt(3,1,1,1),new Mt(1,1,1,1),new Mt(3,0,1,1),new Mt(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,o=e.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),no.setFromMatrixPosition(e.matrixWorld),n.position.copy(no),Pc.copy(n.position),Pc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Pc),n.updateMatrixWorld(),s.makeTranslation(-no.x,-no.y,-no.z),ud.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ud)}},Os=class extends Ar{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new j0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Q0=class extends Eo{constructor(){super(new Er(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hs=class extends Ar{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new Q0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Cr=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=pd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=pd();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};xh="\\[\\]\\.:\\/",$v=new RegExp("["+xh+"]","g"),bh="[^"+xh+"]",ex="[^"+xh.replace("\\.","")+"]",tx=/((?:WC+[\/:])*)/.source.replace("WC",bh),nx=/(WCOD+)?/.source.replace("WCOD",ex),ix=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bh),sx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bh),rx=new RegExp("^"+tx+nx+ix+sx+"$"),ox=["material","materials","bones","map"],$0=class{constructor(e,t,n){let s=n||Wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=n.length;s!==o;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($v,"")}static parseTrackName(e){let t=rx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=n.nodeName.substring(s+1);ox.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(o){for(let r=0;r<o.length;r++){let a=o[r];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,o=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[s];if(r===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wt.Composite=$0;Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];iM=new Float32Array(1),So=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(nn(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},ll=class extends Yi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:eh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=eh)});function lx(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function cx(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function hx(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Vd),this.state=Nt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function fx(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Bs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Nt.DOLLY;break;case Bs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Nt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Nt.ROTATE}break;case Bs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Nt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Nt.PAN}break;default:this.state=Nt.NONE}this.state!==Nt.NONE&&this.dispatchEvent(Eh)}function dx(i){switch(this.state){case Nt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Nt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Nt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function ux(i){this.enabled===!1||this.enableZoom===!1||this.state!==Nt.NONE||(i.preventDefault(),this.dispatchEvent(Eh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Vd))}function px(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function mx(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ks.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Nt.TOUCH_ROTATE;break;case ks.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Nt.TOUCH_PAN;break;default:this.state=Nt.NONE}break;case 2:switch(this.touches.TWO){case ks.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Nt.TOUCH_DOLLY_PAN;break;case ks.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Nt.TOUCH_DOLLY_ROTATE;break;default:this.state=Nt.NONE}break;default:this.state=Nt.NONE}this.state!==Nt.NONE&&this.dispatchEvent(Eh)}function gx(i){switch(this._trackPointer(i),this.state){case Nt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Nt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Nt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Nt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Nt.NONE}}function yx(i){this.enabled!==!1&&i.preventDefault()}function vx(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function xx(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Fd,Eh,Vd,ml,Gd,ax,un,Yn,Nt,Mh,gl,Wd=pt(()=>{Et();Fd={type:"change"},Eh={type:"start"},Vd={type:"end"},ml=new Ds,Gd=new Qn,ax=Math.cos(70*To.DEG2RAD),un=new R,Yn=2*Math.PI,Nt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Mh=1e-6,gl=class extends ll{constructor(e,t=null){super(e,t),this.state=Nt.NONE,this.enabled=!0,this.target=new R,this.cursor=new R,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Bs.ROTATE,MIDDLE:Bs.DOLLY,RIGHT:Bs.PAN},this.touches={ONE:ks.ROTATE,TWO:ks.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new R,this._lastQuaternion=new En,this._lastTargetPosition=new R,this._quat=new En().setFromUnitVectors(e.up,new R(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new So,this._sphericalDelta=new So,this._scale=1,this._panOffset=new R,this._rotateStart=new le,this._rotateEnd=new le,this._rotateDelta=new le,this._panStart=new le,this._panEnd=new le,this._panDelta=new le,this._dollyStart=new le,this._dollyEnd=new le,this._dollyDelta=new le,this._dollyDirection=new R,this._mouse=new le,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=cx.bind(this),this._onPointerDown=lx.bind(this),this._onPointerUp=hx.bind(this),this._onContextMenu=yx.bind(this),this._onMouseWheel=ux.bind(this),this._onKeyDown=px.bind(this),this._onTouchStart=mx.bind(this),this._onTouchMove=gx.bind(this),this._onMouseDown=fx.bind(this),this._onMouseMove=dx.bind(this),this._interceptControlDown=vx.bind(this),this._interceptControlUp=xx.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Fd),this.update(),this.state=Nt.NONE}update(e=null){let t=this.object.position;un.copy(t).sub(this.target),un.applyQuaternion(this._quat),this._spherical.setFromVector3(un),this.autoRotate&&this.state===Nt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Yn:n>Math.PI&&(n-=Yn),s<-Math.PI?s+=Yn:s>Math.PI&&(s-=Yn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=r!=this._spherical.radius}if(un.setFromSpherical(this._spherical),un.applyQuaternion(this._quatInverse),t.copy(this.target).add(un),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let a=un.length();r=this._clampDistance(a*this._scale);let c=a-r;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),o=!!c}else if(this.object.isOrthographicCamera){let a=new R(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=c!==this.object.zoom;let l=new R(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),r=un.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(ml.origin.copy(this.object.position),ml.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ml.direction))<ax?this.object.lookAt(this.target):(Gd.setFromNormalAndCoplanarPoint(this.object.up,this.target),ml.intersectPlane(Gd,this.target))))}else if(this.object.isOrthographicCamera){let r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>Mh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Mh||this._lastTargetPosition.distanceToSquared(this.target)>Mh?(this.dispatchEvent(Fd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Yn/60*this.autoRotateSpeed*e:Yn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){un.setFromMatrixColumn(t,0),un.multiplyScalar(-e),this._panOffset.add(un)}_panUp(e,t){this.screenSpacePanning===!0?un.setFromMatrixColumn(t,1):(un.setFromMatrixColumn(t,0),un.crossVectors(this.object.up,un)),un.multiplyScalar(e),this._panOffset.add(un)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;un.copy(s).sub(this.target);let o=un.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*o/n.clientHeight,this.object.matrix),this._panUp(2*t*o/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,o=t-n.top,r=n.width,a=n.height;this._mouse.x=s/r*2-1,this._mouse.y=-(o/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Yn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Yn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Yn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Yn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Yn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Yn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,o=Math.sqrt(n*n+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),o=.5*(e.pageY+n.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Yn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Yn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,o=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new le,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}});var ds,yl=pt(()=>{ds={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`}});var An,bx,Sh,Mx,di,us=pt(()=>{Et();An=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},bx=new Er(-1,1,1,-1,0,1),Sh=class extends wt{constructor(){super(),this.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new st([0,2,0,0,2,0],2))}},Mx=new Sh,di=class{constructor(e){this._mesh=new X(Mx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,bx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}});var Dr,_h=pt(()=>{Et();us();Dr=class extends An{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof ot?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=on.clone(e.uniforms),this.material=new ot({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new di(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}});var wo,vl,Th=pt(()=>{us();wo=class extends An{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}},vl=class extends An{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}});var xl,Xd=pt(()=>{Et();yl();_h();Th();Th();xl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new le);this._width=n.width,this._height=n.height,t=new Vt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:$t}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Dr(ds),this.copyPass.material.blending=cn,this.clock=new Cr}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,o=this.passes.length;s<o;s++){let r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}wo!==void 0&&(r instanceof wo?n=!0:r instanceof vl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new le);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var bl,Yd=pt(()=>{Et();us();bl=class extends An{constructor(e,t,n=null,s=null,o=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new De}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(o=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=s}}});var qd,Zd=pt(()=>{Et();qd={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new De(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`}});var Lr,Kd=pt(()=>{Et();us();yl();Zd();Lr=class i extends An{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new le(e.x,e.y):new le(256,256),this.clearColor=new De(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Vt(o,r,{type:$t}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let d=new Vt(o,r,{type:$t});d.texture.name="UnrealBloomPass.h"+f,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new Vt(o,r,{type:$t});u.texture.name="UnrealBloomPass.v"+f,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),o=Math.round(o/2),r=Math.round(r/2)}let a=qd;this.highPassUniforms=on.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ot({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new le(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=ds;this.copyUniforms=on.clone(h.uniforms),this.blendMaterial=new ot({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Mn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new De,this.oldClearAlpha=1,this.basic=new bt,this.fsQuad=new di(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(n,s),this.renderTargetsVertical[o].setSize(n,s),this.separableBlurMaterials[o].uniforms.invSize.value=new le(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,o){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),o&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=r}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new ot({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new le(.5,.5)},direction:{value:new le(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}};Lr.BlurDirectionX=new le(1,0);Lr.BlurDirectionY=new le(0,1)});var Jd,jd=pt(()=>{Jd={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`}});var Ml,Qd=pt(()=>{Et();us();jd();Ml=class extends An{constructor(){super();let e=Jd;this.uniforms=on.clone(e.uniforms),this.material=new il({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new di(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},vt.getTransfer(this._outputColorSpace)===zt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ih?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===sh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===rh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===_o?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===oh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ah&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}});var Ro,Ao,El,Sl=pt(()=>{Et();Ro={name:"SMAAEdgesShader",defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new le(1/1024,1/512)}},vertexShader:`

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

		}`},Ao={name:"SMAAWeightsShader",defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new le(1/1024,1/512)}},vertexShader:`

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

		}`},El={name:"SMAABlendShader",uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new le(1/1024,1/512)}},vertexShader:`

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

		}`}});var _l,$d=pt(()=>{Et();us();Sl();Sl();Sl();_l=class extends An{constructor(e,t){super(),this.edgesRT=new Vt(e,t,{depthBuffer:!1,type:$t}),this.edgesRT.texture.name="SMAAPass.edges",this.weightsRT=new Vt(e,t,{depthBuffer:!1,type:$t}),this.weightsRT.texture.name="SMAAPass.weights";let n=this,s=new Image;s.src=this.getAreaTexture(),s.onload=function(){n.areaTexture.needsUpdate=!0},this.areaTexture=new wn,this.areaTexture.name="SMAAPass.area",this.areaTexture.image=s,this.areaTexture.minFilter=xn,this.areaTexture.generateMipmaps=!1,this.areaTexture.flipY=!1;let o=new Image;o.src=this.getSearchTexture(),o.onload=function(){n.searchTexture.needsUpdate=!0},this.searchTexture=new wn,this.searchTexture.name="SMAAPass.search",this.searchTexture.image=o,this.searchTexture.magFilter=sn,this.searchTexture.minFilter=sn,this.searchTexture.generateMipmaps=!1,this.searchTexture.flipY=!1,this.uniformsEdges=on.clone(Ro.uniforms),this.uniformsEdges.resolution.value.set(1/e,1/t),this.materialEdges=new ot({defines:Object.assign({},Ro.defines),uniforms:this.uniformsEdges,vertexShader:Ro.vertexShader,fragmentShader:Ro.fragmentShader}),this.uniformsWeights=on.clone(Ao.uniforms),this.uniformsWeights.resolution.value.set(1/e,1/t),this.uniformsWeights.tDiffuse.value=this.edgesRT.texture,this.uniformsWeights.tArea.value=this.areaTexture,this.uniformsWeights.tSearch.value=this.searchTexture,this.materialWeights=new ot({defines:Object.assign({},Ao.defines),uniforms:this.uniformsWeights,vertexShader:Ao.vertexShader,fragmentShader:Ao.fragmentShader}),this.uniformsBlend=on.clone(El.uniforms),this.uniformsBlend.resolution.value.set(1/e,1/t),this.uniformsBlend.tDiffuse.value=this.weightsRT.texture,this.materialBlend=new ot({uniforms:this.uniformsBlend,vertexShader:El.vertexShader,fragmentShader:El.fragmentShader}),this.fsQuad=new di(null)}render(e,t,n){this.uniformsEdges.tDiffuse.value=n.texture,this.fsQuad.material=this.materialEdges,e.setRenderTarget(this.edgesRT),this.clear&&e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.materialWeights,e.setRenderTarget(this.weightsRT),this.clear&&e.clear(),this.fsQuad.render(e),this.uniformsBlend.tColor.value=n.texture,this.fsQuad.material=this.materialBlend,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(),this.fsQuad.render(e))}setSize(e,t){this.edgesRT.setSize(e,t),this.weightsRT.setSize(e,t),this.materialEdges.uniforms.resolution.value.set(1/e,1/t),this.materialWeights.uniforms.resolution.value.set(1/e,1/t),this.materialBlend.uniforms.resolution.value.set(1/e,1/t)}getAreaTexture(){return"data:image/png;base64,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"}getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}dispose(){this.edgesRT.dispose(),this.weightsRT.dispose(),this.areaTexture.dispose(),this.searchTexture.dispose(),this.materialEdges.dispose(),this.materialWeights.dispose(),this.materialBlend.dispose(),this.fsQuad.dispose()}}});function Sn(i){wl.push(i)}function tu(i){for(let e of eu)e.uniforms.uTime.value=i+e.userData.offset}function Rt(i=1){let e=i>>>0,t=()=>{e+=1831565813;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296};return t.range=(n,s)=>n+(s-n)*t(),t.int=(n,s)=>Math.floor(n+(s-n+1)*t()),t.pick=n=>n[Math.floor(t()*n.length)],t.chance=n=>t()<n,t.sign=()=>t()<.5?-1:1,t}function ti(i,e,t){return Math.max(e,Math.min(t,i))}function St(i,e=2.2){let t=new De(i).multiplyScalar(e);return new bt({color:t,toneMapped:!1,fog:!0})}function gt(i,e={}){return new It({color:i,roughness:.55,metalness:.25,...e})}function Fs(i,e={}){let{intensity:t=1.85,additive:n=!1,opacity:s=1,flicker:o=.18,scan:r=.2,seed:a=Math.random()*100,depthWrite:c=!n,renderOrder:l=0}=e,h=new le(i.image?.width||512,i.image?.height||512),f=new ot({uniforms:{uMap:{value:i},uTime:{value:0},uIntensity:{value:t*.68},uSeed:{value:a},uFlicker:{value:o},uScan:{value:r},uOpacity:{value:s},uAdditive:{value:n?1:0},uContentSize:{value:h}},vertexShader:Ex,fragmentShader:Sx,transparent:n,blending:n?Mn:Nn,depthWrite:c,depthTest:!0,side:xt,toneMapped:!1,fog:!1});return f.userData.offset=a%13*1.7,f.userData.baseIntensity=t*.68,f.userData.contentSize=h,f.renderOrder=l,eu.push(f),f}function ps(){if(Nr)return Nr;let i=document.createElement("canvas");i.width=256,i.height=256;let e=i.getContext("2d"),t=e.createRadialGradient(128,128,0,128,128,128);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.12,"rgba(255,255,255,0.82)"),t.addColorStop(.3,"rgba(255,255,255,0.35)"),t.addColorStop(.58,"rgba(255,255,255,0.09)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,256,256),Nr=new Tr(i),Nr.colorSpace=Ln,Nr.needsUpdate=!0,Nr}function an(i,e=10,t=.5,n={}){let s=new po({map:ps(),color:new De(i),transparent:!0,opacity:t,blending:Mn,depthWrite:!1,depthTest:n.depthTest!==!1,toneMapped:!1,fog:!1}),o=new qa(s);return o.scale.set(e,e,1),Array.isArray(e)&&o.scale.set(e[0],e[1],1),o.renderOrder=n.renderOrder||3,o}function Gs(i,e,t){Tl.subVectors(t,e);let n=Tl.length();return i.position.copy(e).add(t).multiplyScalar(.5),i.quaternion.setFromUnitVectors(_x,Tl.normalize()),n}function Ur(i,e,t,n,s=6){let o=Tl.subVectors(e,i).length(),r=new $n(t,Math.max(.02,o-t*2),4,s),a=new X(r,n);return Gs(a,i,e),a.frustumCulled=!0,a}function Co(i,e){i.traverse(t=>{t.layers.set(e)})}var eu,wl,fe,Ex,Sx,Nr,_x,VM,Tl,Di=pt(()=>{Et();eu=[],wl=[];fe={cyan:3663615,ice:10155263,blue:3107839,pink:16728008,magenta:16720520,violet:9660159,amber:16757322,orange:16738870,red:16722493,green:5570480,white:14677759};Ex=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Sx=`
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
`;Nr=null;_x=new R(0,1,0),VM=new R(0,0,1),Tl=new R});function nu(i){let e=new at(520,48,32),t=new ot({uniforms:{uTime:{value:0},uFlash:{value:0},uMode:{value:0}},vertexShader:Tx,fragmentShader:wx,side:bn,depthWrite:!1,fog:!1,toneMapped:!1}),n=new X(e,t);n.frustumCulled=!1,n.renderOrder=-20,i.add(n);let s=7+Math.random()*8,o=0;return Sn((r,a)=>{t.uniforms.uTime.value=a,a>s&&(o=Math.random()>.45?.75+Math.random()*.35:.35,s=a+9+Math.random()*14),o*=Math.exp(-r*7.5),t.uniforms.uFlash.value=o}),{mesh:n,material:t}}var Tx,wx,iu=pt(()=>{Et();Di();Tx=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,wx=`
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
`});var Po,su=pt(()=>{Et();Po=class i extends X{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new ln;let n=this,s=t.color!==void 0?new De(t.color):new De(8355711),o=t.textureWidth||512,r=t.textureHeight||512,a=t.clipBias||0,c=t.shader||i.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,h=new Qn,f=new R,d=new R,u=new R,p=new $e,g=new R(0,0,-1),m=new Mt,y=new R,b=new R,v=new Mt,E=new $e,I=this.camera,T=new Vt(o,r,{samples:l,type:$t}),A=new ot({name:c.name!==void 0?c.name:"unspecified",uniforms:on.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});A.uniforms.tDiffuse.value=T.texture,A.uniforms.color.value=s,A.uniforms.textureMatrix.value=E,this.material=A,this.onBeforeRender=function(M,U,x){if(d.setFromMatrixPosition(n.matrixWorld),u.setFromMatrixPosition(x.matrixWorld),p.extractRotation(n.matrixWorld),f.set(0,0,1),f.applyMatrix4(p),y.subVectors(d,u),y.dot(f)>0)return;y.reflect(f).negate(),y.add(d),p.extractRotation(x.matrixWorld),g.set(0,0,-1),g.applyMatrix4(p),g.add(u),b.subVectors(d,g),b.reflect(f).negate(),b.add(d),I.position.copy(y),I.up.set(0,1,0),I.up.applyMatrix4(p),I.up.reflect(f),I.lookAt(b),I.far=x.far,I.updateMatrixWorld(),I.projectionMatrix.copy(x.projectionMatrix),E.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),E.multiply(I.projectionMatrix),E.multiply(I.matrixWorldInverse),E.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(f,d),h.applyMatrix4(I.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let S=I.projectionMatrix;v.x=(Math.sign(m.x)+S.elements[8])/S.elements[0],v.y=(Math.sign(m.y)+S.elements[9])/S.elements[5],v.z=-1,v.w=(1+S.elements[10])/S.elements[14],m.multiplyScalar(2/m.dot(v)),S.elements[2]=m.x,S.elements[6]=m.y,S.elements[10]=m.z+1-a,S.elements[14]=m.w,n.visible=!1;let N=M.getRenderTarget(),z=M.xr.enabled,B=M.shadowMap.autoUpdate;M.xr.enabled=!1,M.shadowMap.autoUpdate=!1,M.setRenderTarget(T),M.state.buffers.depth.setMask(!0),M.autoClear===!1&&M.clear(),M.render(U,I),M.xr.enabled=z,M.shadowMap.autoUpdate=B,M.setRenderTarget(N);let C=x.viewport;C!==void 0&&M.state.viewport(C),n.visible=!0},this.getRenderTarget=function(){return T},this.dispose=function(){T.dispose(),n.material.dispose()}}};Po.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`}});function ui(i,e,t,n,s,o){let r=2*Math.PI*s/4,a=Math.max(o-2*s,0),c=Math.PI/4;Io.copy(e),Io[n]=0,Io.normalize();let l=.5*r/(r+a),h=1-Io.angleTo(i)/c;return Math.sign(Io[t])===1?h*l:a/(r+a)+l+l*(1-h)}var Io,Ie,Do=pt(()=>{Et();Io=new R;Ie=class extends ve{constructor(e=1,t=1,n=1,s=2,o=.1){if(s=s*2+1,o=Math.min(e/2,t/2,n/2,o),super(1,1,1,s,s,s),s===1)return;let r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;let a=new R,c=new R,l=new R(e,t,n).divideScalar(2).subScalar(o),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,u=h.length/6,p=new R,g=.5/s;for(let m=0,y=0;m<h.length;m+=3,y+=2)switch(a.fromArray(h,m),c.copy(a),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[m+0]=l.x*Math.sign(a.x)+c.x*o,h[m+1]=l.y*Math.sign(a.y)+c.y*o,h[m+2]=l.z*Math.sign(a.z)+c.z*o,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/u)){case 0:p.set(1,0,0),d[y+0]=ui(p,c,"z","y",o,n),d[y+1]=1-ui(p,c,"y","z",o,t);break;case 1:p.set(-1,0,0),d[y+0]=1-ui(p,c,"z","y",o,n),d[y+1]=1-ui(p,c,"y","z",o,t);break;case 2:p.set(0,1,0),d[y+0]=1-ui(p,c,"x","z",o,e),d[y+1]=ui(p,c,"z","x",o,n);break;case 3:p.set(0,-1,0),d[y+0]=1-ui(p,c,"x","z",o,e),d[y+1]=1-ui(p,c,"z","x",o,n);break;case 4:p.set(0,0,1),d[y+0]=1-ui(p,c,"x","y",o,e),d[y+1]=1-ui(p,c,"y","x",o,t);break;case 5:p.set(0,0,-1),d[y+0]=ui(p,c,"x","y",o,e),d[y+1]=1-ui(p,c,"y","x",o,t);break}}}});function pn(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},a=i[0].morphTargetsRelative,c=new wt,l=0;for(let h=0;h<i.length;++h){let f=i[h],d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in f.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;o[u]===void 0&&(o[u]=[]),o[u].push(f.attributes[u]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in f.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[u]===void 0&&(r[u]=[]),r[u].push(f.morphAttributes[u])}if(e){let u;if(t)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,u,h),l+=u}}if(t){let h=0,f=[];for(let d=0;d<i.length;++d){let u=i[d].index;for(let p=0;p<u.count;++p)f.push(u.getX(p)+h);h+=i[d].attributes.position.count}c.setIndex(f)}for(let h in o){let f=ru(o[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in r){let f=r[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<f;++d){let u=[];for(let g=0;g<r[h].length;++g)u.push(r[h][g][d]);let p=ru(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function ru(i){let e,t,n,s=-1,o=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*t}let r=new e(o),a=new Xt(r,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let f=c/t;for(let d=0,u=h.count;d<u;d++)for(let p=0;p<t;p++){let g=h.getComponent(d,p);a.setComponent(d+f,p,g)}}else r.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Lo=pt(()=>{Et()});function du(i){wh=Math.max(1,i||1)}function ue(i,e){let t=i.replace("#",""),n=t.length===3?t.split("").map(a=>a+a).join(""):t,s=parseInt(n.slice(0,2),16),o=parseInt(n.slice(2,4),16),r=parseInt(n.slice(4,6),16);return`rgba(${s},${o},${r},${e})`}function Ot(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function ct(i,e,t,n,s,o){let r=Math.min(o,Math.abs(n)/2,Math.abs(s)/2);i.beginPath(),i.moveTo(e+r,t),i.arcTo(e+n,t,e+n,t+s,r),i.arcTo(e+n,t+s,e,t+s,r),i.arcTo(e,t+s,e,t,r),i.arcTo(e,t,e+n,t,r),i.closePath()}function Bt(i,e={}){let t=new Tr(i);return t.colorSpace=Ln,t.anisotropy=wh,t.wrapS=e.wrapS??ci,t.wrapT=e.wrapT??ci,t.minFilter=Wi,t.magFilter=xn,t.generateMipmaps=!0,t.needsUpdate=!0,t}function be(i,e,t,n,s={}){let{size:o=22,font:r=At,weight:a=600,fill:c="#ffffff",align:l="left",baseline:h="middle",alpha:f=1,glow:d=null,glowBlur:u=12,spacing:p=0}=s;if(i.save(),i.globalAlpha=f,i.font=`${a} ${o}px ${r}`,i.textBaseline=h,i.fillStyle=c,d&&(i.shadowColor=d,i.shadowBlur=u),!p){i.textAlign=l,i.fillText(e,t,n),i.restore();return}let g=[...e],m=g.map(v=>i.measureText(v).width+p),y=m.reduce((v,E)=>v+E,0)-p,b=l==="center"?t-y/2:l==="right"?t-y:t;i.textAlign="left",g.forEach((v,E)=>{i.fillText(v,b,n),b+=m[E]}),i.restore()}function Rh(i,e,t,n,s,o={}){let{font:r=mn,weight:a=800,color:c="#ffffff",glow:l="#29e2ff",align:h="center",core:f="#ffffff",blur:d=s*.55,stroke:u=!1,strokeWidth:p=4}=o;i.save(),i.font=`${a} ${s}px ${r}`,i.textAlign=h,i.textBaseline="middle",i.lineJoin="round",i.shadowColor=l,i.shadowBlur=d,i.strokeStyle=l,i.fillStyle=l,u&&(i.lineWidth=p,i.strokeText(e,t,n)),i.fillText(e,t,n),i.shadowBlur=Math.max(4,d*.24),i.fillStyle=c,i.fillText(e,t,n),i.shadowBlur=0,i.fillStyle=f,i.globalAlpha=.32,i.fillText(e,t,n),i.restore()}function Rl(i,e,t,n,s,o={}){let r=i.createLinearGradient(0,0,e,t);r.addColorStop(0,"#030612"),r.addColorStop(.52,"#071026"),r.addColorStop(1,ue(n.c,.24)),i.fillStyle=r,i.fillRect(0,0,e,t),i.save(),i.globalAlpha=.07,i.strokeStyle=n.a,i.lineWidth=1;let a=o.grid||32;for(let c=a;c<e;c+=a)i.beginPath(),i.moveTo(c,0),i.lineTo(c,t),i.stroke();for(let c=a;c<t;c+=a)i.beginPath(),i.moveTo(0,c),i.lineTo(e,c),i.stroke();i.restore(),i.save();for(let c=0;c<46;c++){i.globalAlpha=s.range(.08,.36),i.fillStyle=s.chance(.5)?n.a:"#ffffff";let l=s.range(.8,2.2);i.fillRect(s.range(0,e),s.range(0,t),l,l)}i.restore()}function Vs(i,e,t,n,s=18,o=28,r=2){i.save(),i.strokeStyle=n,i.lineWidth=r,i.shadowColor=n,i.shadowBlur=8;let a=[[s,s,1,1],[e-s,s,-1,1],[s,t-s,1,-1],[e-s,t-s,-1,-1]];for(let[c,l,h,f]of a)i.beginPath(),i.moveTo(c+h*o,l),i.lineTo(c,l),i.lineTo(c,l+f*o),i.stroke();i.restore()}function gu(i,e,t,n,s,o="#ffd35a",r="#0a0a10",a=18){i.save(),ct(i,e,t,n,s,3),i.clip(),i.fillStyle=r,i.fillRect(e,t,n,s),i.fillStyle=o;for(let c=-s;c<n+s;c+=a*2)i.beginPath(),i.moveTo(e+c,t+s),i.lineTo(e+c+s,t),i.lineTo(e+c+s+a,t),i.lineTo(e+c+a,t+s),i.closePath(),i.fill();i.restore()}function yu(i,e,t,n,s,o,r={}){let{light:a="rgba(255,255,255,0.28)",dark:c="rgba(0,0,0,0.55)",lineWidth:l=2}=r,h=l;i.save(),i.strokeStyle=c,i.lineWidth=h,ct(i,e,t,n,s,o),i.stroke(),i.strokeStyle=a,i.lineWidth=Math.max(1,h*.5),i.beginPath(),i.moveTo(e+o,t+h*.5),i.lineTo(e+n-o,t+h*.5),i.moveTo(e+h*.5,t+o),i.lineTo(e+h*.5,t+s-o),i.stroke(),i.strokeStyle="rgba(0,0,0,0.38)",i.beginPath(),i.moveTo(e+o,t+s-h*.5),i.lineTo(e+n-o,t+s-h*.5),i.moveTo(e+n-h*.5,t+o),i.lineTo(e+n-h*.5,t+s-o),i.stroke(),i.restore()}function Dt(i,e,t,n=3,s="rgba(165,205,240,0.75)"){i.save(),i.fillStyle="rgba(2,5,11,0.7)",i.beginPath(),i.arc(e,t,n*1.25,0,Math.PI*2),i.fill();let o=i.createRadialGradient(e-n*.45,t-n*.5,n*.08,e,t,n*1.05);o.addColorStop(0,"rgba(255,255,255,0.92)"),o.addColorStop(.35,s),o.addColorStop(.8,"rgba(48,76,112,0.9)"),o.addColorStop(1,"rgba(2,5,11,0.95)"),i.fillStyle=o,i.beginPath(),i.arc(e,t,n,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(2,6,12,0.7)",i.lineWidth=Math.max(.8,n*.26),i.beginPath(),i.moveTo(e-n*.58,t-n*.2),i.lineTo(e+n*.58,t+n*.2),i.stroke(),i.restore()}function wi(i,e,t,n={}){let{vertical:s=[1/3,2/3],horizontal:o=[],dark:r="rgba(0,0,0,0.26)",light:a="rgba(255,255,255,0.06)",width:c=1.4,inset:l=0}=n;i.save();for(let h of s){let f=e*h;i.fillStyle=r,i.fillRect(f,l,c,t-l*2),i.fillStyle=a,i.fillRect(f+c,l,1,t-l*2)}for(let h of o){let f=t*h;i.fillStyle=r,i.fillRect(l,f,e-l*2,c),i.fillStyle=a,i.fillRect(l,f+c,e-l*2,1)}i.restore()}function No(i,e,t,n,s={}){let{count:o=50,alpha:r=.1,area:a=[0,0,e,t]}=s,[c,l,h,f]=a;i.save();for(let d=0;d<o;d++){let u=c+n.range(0,h),p=l+n.range(0,f),g=n.range(.6,2.1);i.globalAlpha=n.range(.02,r),i.fillStyle=n.chance(.35)?"#ffffff":"#8fbfe8",i.fillRect(u,p,g,g*n.range(.6,1.4))}i.restore()}function Ws(i,e,t,n,s={}){let{streaks:o=14,drops:r=14,alpha:a=.16,color:c="#cdeeff",edge:l=.22}=s;i.save();for(let h=0;h<o;h++){let f=n.range(0,e);l>0&&n.chance(.65)&&(f=n.chance(.5)?n.range(0,e*l):n.range(e*(1-l),e));let d=n.range(-t*.08,t*.72),u=n.range(t*.1,t*.34),p=n.range(-e*.006,e*.006),g=i.createLinearGradient(f,d,f+p,d+u);g.addColorStop(0,ue(c,0)),g.addColorStop(.35+n()*.2,ue(c,n.range(a*.22,a))),g.addColorStop(1,ue(c,0)),i.fillStyle=g,i.fillRect(f,d,n.range(1.1,2.6),u)}for(let h=0;h<r;h++){let f=n.range(0,e),d=n.range(0,t);l>0&&n.chance(.6)&&(f=n.chance(.5)?n.range(0,e*l*1.3):n.range(e*(1-l*1.3),e),d=n.range(0,t));let u=n.range(1,3),p=i.createRadialGradient(f-u*.3,d-u*.35,0,f,d,u);p.addColorStop(0,ue("#ffffff",a*1.4)),p.addColorStop(.5,ue(c,a*.55)),p.addColorStop(1,ue(c,0)),i.fillStyle=p,i.beginPath(),i.arc(f,d,u,0,Math.PI*2),i.fill()}i.restore()}function Ah(i,e,t,n={}){let{alpha:s=.05,bands:o=2,start:r=.06,gap:a=.4,span:c=.16,lean:l=.14}=n;i.save(),i.globalCompositeOperation="screen";for(let h=0;h<o;h++){let f=e*(r+a*h),d=e*c,u=i.createLinearGradient(f,0,f+d,t);u.addColorStop(0,ue("#ffffff",s)),u.addColorStop(.45,ue("#bfe9ff",s*.42)),u.addColorStop(1,ue("#ffffff",0)),i.fillStyle=u,i.beginPath(),i.moveTo(f,0),i.lineTo(f+d,0),i.lineTo(f+d-e*l,t),i.lineTo(f-e*l,t),i.closePath(),i.fill()}i.restore()}function Ax(i,e,t,n={}){let{alpha:s=.03,step:o=5,color:r="#02060f"}=n;i.save();for(let a=1;a<t;a+=o)i.globalAlpha=s*(a%(o*2)===1?1:.55),i.fillStyle=r,i.fillRect(0,a,e,1);i.restore()}function Cx(i,e,t,n,s={}){let{count:o=2,alpha:r=.16,colors:a=["#35e9ff","#ff3fc8"],yMin:c=.28,yMax:l=.72}=s;i.save(),i.globalCompositeOperation="screen";for(let h=0;h<o;h++){let f=t*n.range(c,l),d=n.range(1,2.4),u=e*n.range(.05,.25),p=e*n.range(.32,.7);i.globalAlpha=r*n.range(.55,1),i.fillStyle=n.pick(a),i.fillRect(u,f,p,d)}i.restore()}function ms(i,e,t,n,s={}){let{sheen:o=.05,sheenBands:r=2,sheenSpan:a=.16,rain:c=.16,rainColor:l="#cdeeff",rainStreaks:h=14,rainDrops:f=14,rainEdge:d=.22,scan:u=.03,dust:p=48,dustAlpha:g=.1,bevelInset:m=7,bevelRadius:y=12,bevelLight:b="rgba(255,255,255,0.26)",bevelDark:v="rgba(0,0,0,0.55)",bevelWidth:E=2,screws:I=!0,screwTone:T="rgba(170,208,240,0.72)",screwSize:A=3,screwXs:M=[.28,.72],screwYs:U=[.5],microText:x="",microX:S=e/2,microY:N=t-m-8,microColor:z="rgba(206,234,255,0.44)",microSize:B=9.5,tears:C=0,tearColors:L=null}=s;if(o>0&&Ah(i,e,t,{alpha:o,bands:r,span:a}),c>0&&Ws(i,e,t,n,{streaks:h,drops:f,alpha:c,color:l,edge:d}),u>0&&Ax(i,e,t,{alpha:u}),p>0&&No(i,e,t,n,{count:p,alpha:g}),C>0&&Cx(i,e,t,n,{count:C,colors:L||void 0}),m>=0&&yu(i,m,m,e-m*2,t-m*2,y,{light:b,dark:v,lineWidth:E}),I){for(let H of M)Dt(i,e*H,m+4,A,T),Dt(i,e*H,t-m-4,A,T);for(let H of U)Dt(i,m+4,t*H,A,T),Dt(i,e-m-4,t*H,A,T)}x&&be(i,x,S,N,{size:B,font:At,weight:600,fill:z,align:"center",baseline:"middle",spacing:1.4})}function vu(i=0){let e=lu[i%lu.length],t=Rt(900+i*31),n=512,s=16,o=16,r=n/s,a=n/o,c=Ot(n,n),l=c.getContext("2d"),h=l.createLinearGradient(0,0,0,n);h.addColorStop(0,e.bg),h.addColorStop(1,"#02050b"),l.fillStyle=h,l.fillRect(0,0,n,n),l.save();for(let d=0;d<46;d++)l.globalAlpha=t.range(.015,.055),l.fillStyle=t.chance(.55)?"#9fc4ff":"#000000",l.fillRect(t.range(0,n),t.range(0,n),t.range(.6,1.6),t.range(30,170));l.restore();for(let d=0;d<o;d++){let u=d*a;l.fillStyle="rgba(2,5,11,0.66)",l.fillRect(0,u,n,4),l.fillStyle="rgba(130,180,255,0.055)",l.fillRect(0,u+4,n,1.2),l.fillStyle="rgba(150,195,255,0.06)",l.fillRect(0,u-.8,n,.8),l.fillStyle="rgba(2,4,9,0.3)",l.fillRect(0,u+4,n,1.8)}for(let d=0;d<s;d++){let u=d*r;d%5===4&&t.chance(.35)?(l.fillStyle="rgba(4,8,16,0.86)",l.fillRect(u+1,0,r-2,n),l.fillStyle=ue(e.lit[0],.11),l.fillRect(u+r*.46,0,1.5,n),l.fillStyle="rgba(0,0,0,0.42)",l.fillRect(u+r-3.6,0,2.4,n),l.fillStyle=ue(e.lit[0],.16),l.fillRect(u+2.4,0,.9,n)):(l.fillStyle="rgba(4,7,14,0.68)",l.fillRect(u,0,2.2,n),l.fillStyle="rgba(140,185,255,0.08)",l.fillRect(u+2.2,0,.8,n))}l.save();for(let[d,u]of[[.125,.08],[.625,.05],[.875,.075]]){let p=Math.round(d*n)+.5;l.fillStyle="rgba(2,5,10,0.48)",l.fillRect(p-1.2,0,2.4,n),l.fillStyle=`rgba(150,195,255,${u})`,l.fillRect(p-.8,0,.7,n);for(let g=20;g<n;g+=64)l.fillStyle="rgba(4,9,17,0.62)",l.fillRect(p-2.4,g,4.8,2),l.fillStyle="rgba(160,205,255,0.1)",l.fillRect(p-2.4,g-1,4.8,.7)}l.restore();for(let d=0;d<o;d++)for(let u=0;u<s;u++){let p=u*r+5.2,g=d*a+7,m=r-10.4,y=a-12.5,b=l.createLinearGradient(p,g,p+m*.6,g+y);b.addColorStop(0,ue(e.lit[0],.075)),b.addColorStop(.45,e.off),b.addColorStop(1,"#040a15"),l.fillStyle=b,l.fillRect(p,g,m,y);let v=e.p;t.chance(.075)&&(v=.9);let E=t.chance(v),I=t.pick(e.lit),T=E?t.chance(.3)?"half":"full":"off";if(T==="off"){if(t.chance(.28)){let S=g+y*t.range(.55,.8);l.fillStyle="rgba(80,120,170,0.07)",l.fillRect(p+1,S,m-2,1.2),t.chance(.5)&&(l.fillStyle="rgba(3,7,14,0.52)",l.fillRect(p+1+t.range(1,7),S-t.range(3,7),t.range(4,9),t.range(3,7)))}t.chance(.16)&&(l.fillStyle="rgba(150,180,220,0.05)",l.fillRect(p+t.range(1,m-4),g+1,t.range(2,5),y-2)),t.chance(.4)&&(l.save(),l.globalAlpha=t.range(.05,.12),l.fillStyle="#cfe7ff",l.beginPath(),l.moveTo(p+m*.12,g),l.lineTo(p+m*.34,g),l.lineTo(p-m*.06,g+y),l.lineTo(p-m*.28,g+y),l.closePath(),l.fill(),l.restore()),t.chance(.12)&&(l.fillStyle="rgba(170,215,255,0.1)",l.fillRect(p+t.range(3,m-3),g+1,.8,t.range(4,y*.7))),l.fillStyle="rgba(2,5,11,0.55)",l.fillRect(p,g,m,1.4),l.fillRect(p,g,1.2,y),l.fillStyle="rgba(150,195,255,0.15)",l.fillRect(p,g+y,m,1),l.fillStyle="rgba(160,205,255,0.09)",l.fillRect(p+m,g,1,y);continue}let A=l.createLinearGradient(0,g,0,g+y),M=T==="half"?t.range(.34,.58):t.range(.62,.97),U=T==="half"?t.range(.1,.24):t.range(.24,.55);A.addColorStop(0,ue(I,M)),A.addColorStop(.55,ue(I,(M+U)*.5)),A.addColorStop(1,ue(I,U)),l.fillStyle=A,l.fillRect(p,g,m,y);let x=l.createLinearGradient(0,g+y*.32,0,g+y);if(x.addColorStop(0,"rgba(2,6,14,0)"),x.addColorStop(1,"rgba(2,6,14,0.42)"),l.fillStyle=x,l.fillRect(p,g+y*.32,m,y*.68),t.chance(.32)){let S=t.range(.16,.4),N=t.chance(.45)?t.range(.1,.3):0;l.save(),l.globalAlpha=.36,l.fillStyle=t.chance(.5)?"#030812":I,l.fillRect(p,g,m*S,y),N&&l.fillRect(p+m*(1-N),g,m*N,y),l.globalAlpha=.2,l.fillStyle="#000000";for(let z=0;z<3;z++)l.fillRect(p+m*S*(.24+z*.25),g,.9,y),N&&l.fillRect(p+m*(1-N*(.3+z*.25)),g,.9,y);l.restore()}if(t.chance(.36)){let S=t.range(.2,.68),N=g+.5,z=y*S;l.save(),l.globalAlpha=.34,l.fillStyle="rgba(3,7,15,0.8)",l.fillRect(p,N,m,z),l.globalAlpha=.24,l.fillStyle="#dfefff";let B=Math.max(2.4,z/t.range(5,8));for(let C=N+1;C<N+z;C+=B)l.fillRect(p+.6,C,m-1.2,.7);l.fillStyle="rgba(3,7,15,0.82)",l.fillRect(p+m-2.2,N,1.6,z+1),l.restore()}if(t.chance(.46)){let S=p+t.range(2.4,m-7),N=t.range(2.8,5.4),z=g+2.2,B=l.createRadialGradient(S+N/2,z,.5,S+N/2,z,m*.62);B.addColorStop(0,"rgba(255,255,255,0.3)"),B.addColorStop(.4,ue(I,T==="half"?.08:.14)),B.addColorStop(1,"rgba(0,0,0,0)"),l.fillStyle=B,l.fillRect(p,g,m,y*.72),l.fillStyle="rgba(255,255,255,0.76)",l.fillRect(S,z,N,1.4)}if(t.chance(.32)){let S=g+y*t.range(.66,.82),N=p+m*t.range(.08,.34),z=m*t.range(.32,.64);l.fillStyle="rgba(3,7,14,0.44)",l.fillRect(N,S,z,g+y-S+1),l.fillStyle="rgba(3,7,14,0.5)",l.fillRect(N+z*.12,S+1.2,z*.66,1.1),t.chance(.55)&&(l.fillStyle=ue(I,T==="half"?.4:.58),l.fillRect(N+z*t.range(.24,.6),S-t.range(2.6,5),3.4,2.6))}if(t.chance(.17)){let S=p+m*t.range(.16,.84),N=g+y*t.range(.4,.58),z=t.range(1.7,2.5);l.fillStyle="rgba(2,5,11,0.55)",l.beginPath(),l.arc(S,N,z,0,Math.PI*2),l.fill(),l.beginPath(),l.ellipse(S,N+z+(g+y-N)*.34,z*1.25,(g+y-N)*.34,0,0,Math.PI*2),l.fill(),l.fillRect(S-z*1.25,N+z,z*2.5,Math.max(0,g+y-N-z))}if(t.chance(.34)){let S=p+m*t.range(.36,.64);l.fillStyle="rgba(4,8,16,0.62)",l.fillRect(S,g,2.2,y),l.fillStyle="rgba(200,225,255,0.16)",l.fillRect(S+2.2,g,.8,y)}l.save(),l.globalAlpha=t.range(.07,.16),l.fillStyle="#e4f4ff",l.beginPath(),l.moveTo(p+m*.16,g),l.lineTo(p+m*.37,g),l.lineTo(p-m*.02,g+y),l.lineTo(p-m*.23,g+y),l.closePath(),l.fill(),l.restore(),l.fillStyle="rgba(2,5,11,0.55)",l.fillRect(p,g,m,1.4),l.fillRect(p,g,1.2,y),l.fillStyle="rgba(235,246,255,0.2)",l.fillRect(p,g,m,.7),l.fillRect(p+m,g,1,y),l.fillStyle="rgba(150,195,255,0.2)",l.fillRect(p,g+y,m,1)}for(let d=0;d<o;d++)for(let u=0;u<s;u++){let p=u*r+5.2,g=d*a+7,m=r-10.4,y=a-12.5;if(t.chance(.022)){let b=t.range(7,10.2),v=t.range(3.4,4.6),E=p+m*t.range(.36,.56),I=g+y+.7;l.fillStyle="rgba(2,5,10,0.58)",l.fillRect(E+.6,I+v,b,1.2);let T=l.createLinearGradient(E,I,E,I+v);T.addColorStop(0,"#16243a"),T.addColorStop(1,"#070e1a"),l.fillStyle=T,l.fillRect(E,I,b,v),l.strokeStyle="rgba(160,205,255,0.2)",l.lineWidth=.8,l.strokeRect(E+.4,I+.4,b-.8,v-.8),l.fillStyle="rgba(2,5,10,0.55)";for(let A=1;A<=2;A++)l.fillRect(E+1.2,I+v*.3*A,b-2.4,.6);l.fillStyle="rgba(140,190,255,0.16)",l.beginPath(),l.arc(E+b*.78,I+v*.5,v*.24,0,Math.PI*2),l.fill()}else if(t.chance(.014)){let b=t.range(3.8,5.2),v=p+m*t.range(.12,.78),E=g+y-.3;l.fillStyle="rgba(2,5,10,0.55)",l.fillRect(v+.4,E+2.6,b,1),l.fillStyle="#0d1a2b",l.fillRect(v,E,b,3),l.fillStyle="rgba(125,205,165,0.35)",l.beginPath(),l.ellipse(v+b*.32,E-1.6,1.8,3,-.5,0,Math.PI*2),l.fill(),l.beginPath(),l.ellipse(v+b*.68,E-1.1,1.5,2.5,.4,0,Math.PI*2),l.fill()}}for(let d=0;d<26;d++){let u=t.range(0,n),p=t.range(0,n*.9),g=t.range(12,64),m=l.createLinearGradient(0,p,0,p+g);m.addColorStop(0,"rgba(2,5,10,0.2)"),m.addColorStop(1,"rgba(2,5,10,0)"),l.fillStyle=m,l.fillRect(u,p,t.range(.9,2.2),g)}let f=l.createLinearGradient(0,0,n,n);return f.addColorStop(0,"rgba(52,127,255,0.06)"),f.addColorStop(.45,"rgba(0,0,0,0)"),f.addColorStop(.8,"rgba(255,76,208,0.035)"),l.fillStyle=f,l.fillRect(0,0,n,n),l.save(),l.globalCompositeOperation="screen",l.globalAlpha=.035,l.fillStyle="#6fdcff",l.beginPath(),l.moveTo(n*.05,0),l.lineTo(n*.18,0),l.lineTo(n*.02,n),l.lineTo(0,n),l.lineTo(0,n*.2),l.closePath(),l.fill(),l.fillStyle="#ff6ad5",l.beginPath(),l.moveTo(n*.78,0),l.lineTo(n*.86,0),l.lineTo(n*.98,n),l.lineTo(n*.9,n),l.closePath(),l.fill(),l.restore(),Ws(l,n,n,t,{streaks:22,drops:18,alpha:.13,color:"#bfe6ff",edge:.3}),No(l,n,n,t,{count:70,alpha:.08}),Bt(c,{wrapS:hn,wrapT:hn})}function cu(i,e,t,n,s){Rl(i,e,t,n,s),wi(i,e,t,{vertical:[1/3,2/3],horizontal:[.5],dark:"rgba(0,0,0,0.24)",light:"rgba(255,255,255,0.055)"});let o=e*.5,r=t*.43,a=e*.375;i.save(),i.strokeStyle=ue(n.b,.12),i.lineWidth=34,i.beginPath(),i.arc(o,r,a*1.2,0,Math.PI*2),i.stroke();let c=[{r:a,color:n.a,lw:24,from:-1.25,to:1.95},{r:a*.83,color:n.b,lw:17,from:.75,to:3.75},{r:a*.67,color:n.d,lw:12,from:-.3,to:2.5},{r:a*.52,color:n.c,lw:26,from:2.9,to:5.7}];for(let h of c)i.strokeStyle=h.color,i.lineWidth=h.lw,i.shadowColor=h.color,i.shadowBlur=24,i.beginPath(),i.arc(o,r,h.r,h.from,h.to),i.stroke(),i.shadowBlur=0,i.strokeStyle=ue("#ffffff",.28),i.lineWidth=Math.max(2,h.lw*.14),i.beginPath(),i.arc(o,r,h.r,h.from+.05,h.to-.05),i.stroke(),i.strokeStyle=ue("#ffffff",.5),i.lineWidth=Math.max(1.2,h.lw*.08),i.beginPath(),i.arc(o,r,h.r+h.lw*.18,h.from+.18,h.from+.55),i.stroke(),i.strokeStyle=ue(h.color===n.b?n.a:n.b,.22),i.lineWidth=Math.max(1.5,h.lw*.12),i.beginPath(),i.arc(o,r,h.r-h.lw*.46,h.from+.3,h.to-.2),i.stroke();let l=i.createRadialGradient(o-30,r-36,6,o,r,a*.36);l.addColorStop(0,"#ffffff"),l.addColorStop(.22,n.a),l.addColorStop(.7,n.c),l.addColorStop(1,"#12072b"),i.fillStyle=l,i.shadowColor=n.a,i.shadowBlur=30,i.beginPath(),i.arc(o,r,a*.34,0,Math.PI*2),i.fill(),i.shadowBlur=0,i.fillStyle="#03060f",i.beginPath(),i.arc(o,r,a*.19,0,Math.PI*2),i.fill(),i.fillStyle=n.b,i.beginPath(),i.arc(o+a*.03,r-a*.035,a*.085,0,Math.PI*2),i.fill(),i.fillStyle="#ffffff",i.beginPath(),i.arc(o-a*.02,r-a*.09,a*.028,0,Math.PI*2),i.fill(),i.globalCompositeOperation="destination-out";for(let[h,f]of[[r-a*.96,9],[r+a*.96,9]])i.fillStyle="rgba(0,0,0,0.9)",i.fillRect(o-a*1.15,h-f/2,a*2.3,f);i.restore(),i.save(),i.strokeStyle=ue(n.d,.7),i.lineWidth=2;for(let h=0;h<16;h++){let f=h/16*Math.PI*2,d=a*1.055,u=a*(h%4===0?1.14:1.105);i.beginPath(),i.moveTo(o+Math.cos(f)*d,r+Math.sin(f)*d),i.lineTo(o+Math.cos(f)*u,r+Math.sin(f)*u),i.stroke()}i.restore(),be(i,"NEO\u2014VISION",26,28,{size:17,fill:ue("#dcf4ff",.86),spacing:2.4}),be(i,"SYNC / 88.4",e-26,28,{size:15,fill:n.a,align:"right",spacing:1.6}),be(i,"ALL EYES ON THE NIGHT",o,t-62,{size:27,weight:700,font:mn,fill:"#f4fcff",align:"center",spacing:2.6,glow:n.a,glowBlur:12}),be(i,"\u89C6\u7EBF \xB7 \u6C38\u4E0D\u95ED\u773C",o,t-30,{size:15,font:Yt,fill:n.b,align:"center",spacing:5}),ms(i,e,t,s,{microText:"SER.08 / A-04 \xB7 REV.C",microY:t-15,tears:2,tearColors:[n.a,n.b],sheenSpan:.18}),Vs(i,e,t,ue(n.a,.8),16,24,2)}function Px(i,e,t,n,s){Rl(i,e,t,n,s),wi(i,e,t,{vertical:[.25,.5,.75],horizontal:[.22,.8],dark:"rgba(0,0,0,0.22)",light:"rgba(255,255,255,0.05)"});let o=e*.5,r=t*.44;i.save(),i.translate(o,r);let a=i.createRadialGradient(0,0,10,0,0,e*.52);a.addColorStop(0,ue(n.a,.34)),a.addColorStop(.55,ue(n.c,.12)),a.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=a,i.fillRect(-e,-t,e*2,t*2),i.rotate(Math.PI/4);let c=[[e*.33,n.a,16,0],[e*.265,n.b,11,0],[e*.2,n.d,8,0],[e*.13,n.c,20,1]];for(let[l,h,f,d]of c){if(d){let u=i.createLinearGradient(-l,-l,l,l);u.addColorStop(0,n.c),u.addColorStop(.5,n.a),u.addColorStop(1,"#11051f"),i.fillStyle=u,i.shadowColor=n.a,i.shadowBlur=26,i.fillRect(-l,-l,l*2,l*2),i.shadowBlur=0}i.strokeStyle=h,i.lineWidth=f,i.shadowColor=h,i.shadowBlur=18,i.strokeRect(-l,-l,l*2,l*2),i.shadowBlur=0,i.strokeStyle=ue("#ffffff",.2),i.lineWidth=Math.max(1.2,f*.16),i.strokeRect(-l+f*.38,-l+f*.38,l*2-f*.76,l*2-f*.76)}i.fillStyle="#030713",i.fillRect(-e*.075,-e*.075,e*.15,e*.15),i.rotate(-Math.PI/4),Rh(i,"N",0,2,64,{color:"#ffffff",glow:n.a,blur:16,weight:800}),i.restore(),i.save(),i.beginPath(),i.moveTo(o,r-e*.33),i.lineTo(o+e*.33,r),i.lineTo(o,r+e*.33),i.lineTo(o-e*.33,r),i.closePath(),i.clip(),i.globalAlpha=.22,i.fillStyle="#020612";for(let l=-t;l<e*2;l+=16)i.fillRect(l,0,4,t);i.restore(),be(i,"DIAMOND",26,30,{size:17,fill:ue("#e8f7ff",.82),spacing:2.2}),be(i,"S/08",e-26,30,{size:15,fill:n.b,align:"right",spacing:1.8}),be(i,"NOVA INDUSTRIES",o,t-64,{size:28,weight:700,font:mn,fill:"#f4fcff",align:"center",spacing:3,glow:n.a,glowBlur:12}),be(i,"\u672A \u6765 \u80FD \u6E90 \xB7 \u70B9 \u4EAE \u6C38 \u591C",o,t-30,{size:15,font:Yt,fill:n.a,align:"center",spacing:4}),ms(i,e,t,s,{microText:"NOVA / N-08 \xB7 OPTICAL",microY:t-15,tears:2,tearColors:[n.a,n.c]}),Vs(i,e,t,ue(n.a,.72),16,24,2)}function hu(i,e,t,n,s,o){let r=s.pick(pu).slice(0,s.chance(.55)?2:3);if(i.save(),o===0){let a=i.createLinearGradient(0,0,e*.35,t);a.addColorStop(0,n.b),a.addColorStop(.43,n.a),a.addColorStop(1,n.c),i.fillStyle=a,i.fillRect(0,0,e,t),wi(i,e,t,{vertical:[1/3,2/3],dark:"rgba(3,8,20,0.1)",light:"rgba(255,255,255,0.14)"}),i.globalAlpha=.92,i.fillStyle=n.ink,i.beginPath(),i.moveTo(0,t*.88),i.lineTo(e,t*.76),i.lineTo(e,t),i.lineTo(0,t),i.closePath(),i.fill(),i.globalAlpha=.16,i.fillStyle="#ffffff",i.beginPath(),i.moveTo(0,0),i.lineTo(e*.64,0),i.lineTo(0,t*.54),i.closePath(),i.fill(),i.globalAlpha=.15,i.strokeStyle="#ffffff",i.lineWidth=2;for(let f=0;f<9;f++)i.beginPath(),i.arc(e*.88,t*.15,30+f*30,.2,1.5),i.stroke();i.globalAlpha=1,i.fillStyle=n.ink,i.fillRect(0,0,e,96),be(i,`CITY LIGHT / ${String(s.int(1,99)).padStart(2,"0")}`,24,34,{size:16,fill:n.a,spacing:2}),be(i,"2088",e-24,34,{size:16,fill:ue("#ffffff",.8),align:"right",spacing:3}),i.fillStyle=ue(n.a,.7),i.fillRect(24,66,e-48,2);let c=[...r],h=(t-176)/c.length;i.fillStyle=n.ink,i.textAlign="center",i.textBaseline="middle",i.font=`900 ${Math.min(206,h*.86)}px ${Yt}`,c.forEach((f,d)=>{let u=118+h*(d+.46);i.save(),i.shadowColor=ue("#ffffff",.76),i.shadowBlur=10,i.fillStyle=n.ink,i.fillText(f,e*.5,u),i.restore(),i.save(),i.globalAlpha=.28,i.fillStyle="#ffffff",i.fillText(f,e*.5,u-3),i.restore()}),be(i,"24H \xB7 OPEN",24,t-26,{size:16,fill:n.a,spacing:2.4}),be(i,"NO. 08",e-24,t-26,{size:16,fill:ue("#ffffff",.75),align:"right",spacing:2.4}),ms(i,e,t,s,{bevelInset:9,bevelRadius:16,bevelLight:"rgba(255,255,255,0.5)",bevelDark:"rgba(2,6,16,0.55)",screwTone:"rgba(255,255,255,0.55)",screwXs:[.36,.64],sheen:.075,rain:.14,rainStreaks:18,rainDrops:16,scan:.024,dust:58,dustAlpha:.09,microText:`UNIT ${String(s.int(1,99)).padStart(2,"0")} / 24H \xB7 OPEN`,microY:82,microColor:"rgba(220,240,255,0.55)"}),Vs(i,e,t,ue(n.ink,.8),14,22,2)}else{Rl(i,e,t,n,s,{grid:36}),wi(i,e,t,{vertical:[.333,.667],horizontal:[.33,.66],dark:"rgba(0,0,0,0.22)",light:"rgba(255,255,255,0.05)"});let a=i.createRadialGradient(e*.5,t*.42,20,e*.5,t*.5,t*.56);a.addColorStop(0,ue(n.c,.28)),a.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=a,i.fillRect(0,0,e,t),i.strokeStyle=ue(n.a,.72),i.lineWidth=4,ct(i,26,26,e-52,t-52,26),i.shadowColor=n.a,i.shadowBlur=16,i.stroke(),i.shadowBlur=0,i.strokeStyle=ue("#ffffff",.18),i.lineWidth=1.5,ct(i,36,36,e-72,t-72,20),i.stroke(),be(i,"OPEN ALL NIGHT",e*.5,74,{size:17,fill:ue("#e8f8ff",.82),align:"center",spacing:3}),be(i,"01 \u2014 99",e*.5,102,{size:13,fill:n.b,align:"center",spacing:3});let c=[...r],l=148,f=(t-118-l)/c.length,d=Math.min(188,f*.82);c.forEach((u,p)=>{let g=l+f*(p+.47),m=i.createLinearGradient(0,g-d/2,0,g+d/2);m.addColorStop(0,"#ffffff"),m.addColorStop(.35,n.a),m.addColorStop(.65,n.a),m.addColorStop(1,n.c),i.save(),i.font=`900 ${d}px ${Yt}`,i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",i.shadowColor=n.a,i.shadowBlur=26,i.fillStyle=n.a,i.fillText(u,e*.5,g),i.shadowBlur=0,i.strokeStyle=ue("#ffffff",.86),i.lineWidth=2.5,i.strokeText(u,e*.5,g),i.fillStyle=m,i.globalAlpha=.92,i.fillText(u,e*.5,g),i.restore()}),i.fillStyle=n.b,i.fillRect(e*.5-44,t-100,88,3),be(i,"NIGHT CITY SIGNAL",e*.5,t-74,{size:14,fill:ue("#e6f8ff",.8),align:"center",spacing:2.6}),be(i,"24H",e*.5,t-49,{size:20,fill:n.b,align:"center",spacing:6}),ms(i,e,t,s,{bevelInset:10,bevelRadius:18,sheen:.055,rain:.18,rainStreaks:16,scan:.03,dust:56,dustAlpha:.09,microText:"SIGNAL UNIT 08 / DARK MODE",tears:2,tearColors:[n.a,n.b]}),Vs(i,e,t,ue(n.b,.8),42,18,2)}i.restore()}function Ix(i,e,t,n,s){let o=s.pick(Rx),r=s.chance(.5);i.save();let a=i.createLinearGradient(0,0,e,t*.6);a.addColorStop(0,"#030614"),a.addColorStop(.55,"#08102a"),a.addColorStop(1,ue(n.c,.36)),i.fillStyle=a,i.fillRect(0,0,e,t),wi(i,e,t,{vertical:[.25,.5,.75],horizontal:[.55],dark:"rgba(0,0,0,0.22)",light:"rgba(255,255,255,0.05)"});let c=r?e*.2:e*.8,l=t*.48,h=t*.42,f=i.createLinearGradient(0,l-h,0,l+h);f.addColorStop(0,n.b),f.addColorStop(.45,n.a),f.addColorStop(1,ue(n.c,.28)),i.save(),i.globalAlpha=.9,i.fillStyle=f,i.shadowColor=n.b,i.shadowBlur=40,i.beginPath(),i.arc(c,l,h,0,Math.PI*2),i.fill(),i.restore(),i.save(),i.strokeStyle=ue("#ffffff",.35),i.lineWidth=3,i.beginPath(),i.arc(c,l,h*.97,Math.PI*1.08,Math.PI*1.5),i.stroke(),i.strokeStyle=ue(n.d,.28),i.lineWidth=2,i.beginPath(),i.arc(c,l,h*.78,0,Math.PI*2),i.stroke(),i.restore(),i.save(),i.fillStyle="#050a1a";for(let p=0;p<7;p++){let g=l-h*.15+p*(h*.2);i.globalAlpha=.2+p*.09,i.fillRect(c-h*1.1,g,h*2.2,4+p*1.4)}i.restore(),i.save(),i.globalAlpha=.16,i.strokeStyle=n.a,i.lineWidth=1.2;for(let p=0;p<12;p++)i.beginPath(),i.moveTo(p*(e/11),t),i.lineTo(e*.5+(p-5.5)*34,t*.62),i.stroke();for(let p=0;p<4;p++){let g=t*.64+p*t*.045+p*p*t*.018;i.beginPath(),i.moveTo(0,g),i.lineTo(e,g),i.stroke()}i.restore();let d=r?e*.57:e*.045,u="left";i.save(),i.transform(1,0,-.1,1,0,0),be(i,o[0],d+22,t*.35,{size:t*.42,font:mn,weight:800,fill:"#f6fcff",align:u,spacing:3,glow:n.a,glowBlur:22}),be(i,o[1],d+34,t*.68,{size:t*.42,font:mn,weight:800,fill:n.b,align:u,spacing:3,glow:n.b,glowBlur:18}),i.restore(),i.fillStyle=ue("#02050f",.72),i.fillRect(0,0,e,44),i.fillStyle=ue(n.a,.16),i.fillRect(0,44,e,1.5),i.fillStyle="rgba(0,0,0,0.32)",i.fillRect(0,45.5,e,1.5),be(i,`NEON DISTRICT / BROADCAST ${String(s.int(10,99))}`,28,23,{size:16,fill:ue("#e7f7ff",.82),spacing:2.4}),be(i,"\u6C38\u591C\u76F4\u64AD",e-28,23,{size:16,font:Yt,fill:n.a,align:"right",spacing:4}),gu(i,0,t-24,e,24,n.a,"#050a16",22),ms(i,e,t,s,{sheen:.05,sheenBands:2,sheenSpan:.14,rain:.16,rainStreaks:18,rainDrops:18,scan:.028,dust:70,dustAlpha:.09,bevelInset:7,bevelRadius:12,screwXs:[.035,.965],screwYs:[.5],microText:"BROADCAST RELAY 08 // 24H",microY:23,microColor:"rgba(226,246,255,0.5)",tears:2,tearColors:[n.a,n.b]}),i.restore()}function Dx(i,e,t,n,s){let o=[n.a,n.c,n.b,"#ffffff",n.d];i.fillStyle="#040713",i.fillRect(0,0,e,t),i.save(),i.translate(e/2,t/2),i.rotate(-Math.PI/4);let r=e*1.5,a=34;for(let c=-r;c<r;c+=a*2)i.fillStyle=s.pick(o),i.fillRect(c,-r,a,r*2);i.fillStyle="rgba(255,255,255,0.16)";for(let c=-r;c<r;c+=a*2)i.fillRect(c,-r,1.6,r*2);i.fillStyle="rgba(3,6,14,0.85)";for(let c=-r;c<r;c+=a*5)i.fillRect(c+a*3.4,-r,a*.7,r*2);i.restore(),wi(i,e,t,{vertical:[.333,.667],horizontal:[.33,.67],dark:"rgba(2,5,11,0.24)",light:"rgba(255,255,255,0.07)"}),i.save(),i.fillStyle="#040814",ct(i,e*.09,t*.33,e*.82,t*.34,10),i.fill(),i.strokeStyle=n.a,i.lineWidth=4,i.shadowColor=n.a,i.shadowBlur=18,ct(i,e*.09,t*.33,e*.82,t*.34,10),i.stroke(),i.shadowBlur=0,i.strokeStyle=ue("#ffffff",.2),i.lineWidth=1.6,ct(i,e*.09+11,t*.33+9,e*.82-22,t*.34-18,6),i.stroke(),i.restore();for(let[c,l]of[[e*.09+19,t*.33+18],[e*.91-19,t*.33+18],[e*.09+19,t*.67-18],[e*.91-19,t*.67-18]])Dt(i,c,l,2.6,"rgba(170,208,240,0.6)");Rh(i,s.chance(.5)?"NEO//08":"24H",e*.5,t*.46,88,{color:"#ffffff",glow:n.a,blur:26}),be(i,"MEGA CITY MEDIA",e*.5,t*.59,{size:20,fill:n.b,align:"center",spacing:4}),be(i,"\u9713\u8679\u4E4B\u4E0B \xB7 \u7686\u53EF\u62B5\u8FBE",e*.5,t*.94,{size:20,font:Yt,fill:"#f1fbff",align:"center",spacing:6,glow:n.a,glowBlur:10}),be(i,"01",26,30,{size:16,fill:ue("#ffffff",.7),spacing:2}),be(i,"S/08",e-26,30,{size:16,fill:ue("#ffffff",.7),align:"right",spacing:2}),ms(i,e,t,s,{microText:"CH.08 / 24H \xB7 NO SIGNAL LOST",microY:15,microSize:9,tears:2,tearColors:[n.a,n.b],rainStreaks:16,rainDrops:16})}function Lx(i,e,t,n,s){Rl(i,e,t,n,s,{grid:24}),wi(i,e,t,{vertical:[.25,.5,.75],horizontal:[.5],dark:"rgba(0,0,0,0.22)",light:"rgba(255,255,255,0.05)"});let o=s.pick([n.a,n.b,n.d,"#73ffc8"]);i.save(),i.strokeStyle=ue(o,.45),i.lineWidth=2;for(let u=0;u<12;u++){let p=s.range(20,e-20),g=s.range(20,t-20);i.beginPath(),i.moveTo(p,g);for(let m=0;m<s.int(2,4);m++)m%2===0?p+=s.range(-110,110):g+=s.range(-80,80),p=Math.max(12,Math.min(e-12,p)),g=Math.max(12,Math.min(t-12,g)),i.lineTo(p,g);i.stroke(),i.fillStyle=o,i.fillRect(p-3,g-3,6,6),i.strokeStyle=ue(o,.38),i.lineWidth=1,i.beginPath(),i.arc(p,g,5.4,0,Math.PI*2),i.stroke(),i.strokeStyle=ue(o,.45),i.lineWidth=2}i.restore();let r=s.pick(["08","24","99","01"]);i.save(),i.globalAlpha=.2,Rh(i,r,e*.5,t*.4,280,{color:"#ffffff",glow:o,blur:32,weight:800}),i.restore(),be(i,"SECTOR / DATA",28,30,{size:17,fill:ue("#e7f8ff",.8),spacing:2.4}),be(i,"LIVE",e-28,30,{size:16,fill:o,align:"right",spacing:3,glow:o,glowBlur:10}),be(i,r,28,t*.46,{size:190,weight:800,font:mn,fill:"#f8fdff",spacing:2,glow:o,glowBlur:26}),be(i,"UPLINK 98.2%",e-28,64,{size:12,fill:ue("#e4f8ff",.62),align:"right",spacing:1.6}),be(i,"NODES 08 / 24",e-28,86,{size:12,fill:ue(o,.62),align:"right",spacing:1.6}),be(i,"LAT 31.20 \xB7 VIS 1.2KM",e-28,108,{size:12,fill:ue("#cdefff",.46),align:"right",spacing:1.4});for(let u=0;u<12;u++){let p=s.range(4,20);i.fillStyle=u%3===0?n.b:o,i.globalAlpha=s.range(.3,.72),i.fillRect(e-146+u*10,164-p,6,p)}i.globalAlpha=1;let a=34,c=t-122;i.save(),i.fillStyle=ue(o,.15),i.fillRect(a,c+80,22*16-7,1.2);for(let u=1;u<4;u++)i.fillRect(a,c+20+u*20,22*16-7,1);i.restore();for(let u=0;u<22;u++){let p=s.range(10,78);i.fillStyle=u%4===0?n.b:o,i.globalAlpha=s.range(.35,.95),i.fillRect(a+u*16,c+80-p,9,p)}i.globalAlpha=1;let l=e-132,h=t-138;i.fillStyle="#dff7ff",i.fillRect(l,h,92,92),i.fillStyle="#030711";for(let u=0;u<11;u++)for(let p=0;p<11;p++)s.chance(.46)&&i.fillRect(l+5+p*7.6,h+5+u*7.6,6.2,6.2);for(let[u,p]of[[l+5,h+5],[l+5+8*7.6,h+5],[l+5,h+5+8*7.6]])i.fillStyle="#030711",i.fillRect(u,p,22.8,22.8),i.fillStyle="#dff7ff",i.fillRect(u+4.2,p+4.2,14.4,14.4),i.fillStyle="#030711",i.fillRect(u+8.2,p+8.2,6.4,6.4);let f=(s()*.7+.15)*t|0,d=i.createLinearGradient(0,f-12,0,f+12);d.addColorStop(0,ue(o,0)),d.addColorStop(.5,ue(o,.35)),d.addColorStop(1,ue(o,0)),i.fillStyle=d,i.fillRect(0,f-12,e,24),be(i,"RAIN 98% \xB7 VIS 1.2KM",28,t-52,{size:15,fill:ue("#cdefff",.72),spacing:2}),be(i,"\u6DF1\u591C\u8FD0\u884C\u4E2D",28,t-28,{size:16,font:Yt,fill:o,spacing:4}),ms(i,e,t,s,{microText:"RAIN NET // NODE 08 \xB7 98.2%",microY:15,microSize:9,tears:2,tearColors:[o,n.b],rainStreaks:16,rainDrops:16}),Vs(i,e,t,ue(o,.6),14,20,2)}function fu(i,e,t,n,s,o=!1){i.clearRect(0,0,e,t);let r=s.pick(mu),a=s.pick([n.a,n.b,n.d,n.c]),c=e/2;if(i.save(),o){let l=[...s.pick(pu).slice(0,3)];i.strokeStyle=a,i.lineWidth=4,i.shadowColor=a,i.shadowBlur=24,ct(i,30,30,e-60,t-60,28),i.stroke(),i.shadowBlur=0,i.strokeStyle=ue(a,.32),i.lineWidth=1.5,ct(i,39,39,e-78,t-78,21),i.stroke(),i.fillStyle=ue(a,.24);for(let d=92;d<t-100;d+=38)i.fillRect(42,d,7,1.4),i.fillRect(e-49,d,7,1.4);be(i,"NODE 08",52,112,{size:9,fill:ue("#ffffff",.42),spacing:1.6}),be(i,"LAT 31.20",52,126,{size:9,fill:ue(a,.5),spacing:1.4}),be(i,"SYNC 88.4",e-52,112,{size:9,fill:ue("#ffffff",.42),align:"right",spacing:1.6}),be(i,"LON 121.47",e-52,126,{size:9,fill:ue(a,.5),align:"right",spacing:1.4});let h=(t-230)/l.length,f=Math.min(190,h*.82);l.forEach((d,u)=>{let p=150+h*(u+.5);i.save(),i.font=`900 ${f}px ${Yt}`,i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",i.shadowColor=a,i.shadowBlur=32,i.strokeStyle=a,i.lineWidth=7,i.strokeText(d,c,p),i.shadowBlur=0,i.strokeStyle=ue("#ffffff",.86),i.lineWidth=2,i.strokeText(d,c,p),i.fillStyle=ue(a,.28),i.fillText(d,c,p),i.restore()});for(let[d,u]of[[150+h*.5,3],[150+h*1.5,-3]]){i.save(),i.beginPath(),i.rect(20,d-7,e-40,14),i.clip(),i.translate(u,0),i.font=`900 ${f}px ${Yt}`,i.textAlign="center",i.textBaseline="middle",i.strokeStyle=ue(a,.38),i.lineWidth=3.5;for(let[p,g]of[...l].entries())i.strokeText(g,c,150+h*(p+.5));i.restore()}be(i,"NIGHT SIGNAL",c,68,{size:18,fill:ue("#ffffff",.86),align:"center",spacing:3.4,glow:a,glowBlur:12}),be(i,"24H",c,t-56,{size:26,fill:a,align:"center",spacing:8,glow:a,glowBlur:16}),be(i,"HOLO // SECTOR 08 \xB7 88.4",c,t-18,{size:10,fill:ue(a,.55),align:"center",spacing:2.2}),Vs(i,e,t,ue(a,.5),16,16,1.8)}else i.strokeStyle=ue(a,.92),i.lineWidth=8,i.shadowColor=a,i.shadowBlur=32,i.beginPath(),i.arc(c,t*.48,e*.33,0,Math.PI*2),i.stroke(),i.shadowBlur=12,i.lineWidth=3,i.beginPath(),i.arc(c,t*.48,e*.4,.3,Math.PI*1.25),i.stroke(),i.shadowBlur=0,i.save(),i.translate(2.5,.6),i.strokeStyle=ue(a===n.a?n.b:n.a,.2),i.lineWidth=3,i.beginPath(),i.arc(c,t*.48,e*.33,0,Math.PI*2),i.stroke(),i.restore(),i.save(),i.strokeStyle=ue(a,.3),i.lineWidth=2,i.setLineDash([3,13]),i.beginPath(),i.arc(c,t*.48,e*.445,0,Math.PI*2),i.stroke(),i.setLineDash([]),i.strokeStyle=ue(a,.32),i.lineWidth=1.5,i.beginPath(),i.arc(c,t*.48,e*.27,0,Math.PI*2),i.stroke(),i.restore(),i.save(),i.font=`900 ${e*.45}px ${Yt}`,i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",i.shadowColor=a,i.shadowBlur=34,i.strokeStyle=a,i.lineWidth=8,i.strokeText(r,c,t*.49),i.shadowBlur=0,i.strokeStyle=ue("#ffffff",.9),i.lineWidth=2,i.strokeText(r,c,t*.49),i.restore(),i.save(),i.beginPath(),i.rect(0,t*.49-8,e,16),i.clip(),i.translate(3,0),i.font=`900 ${e*.45}px ${Yt}`,i.textAlign="center",i.textBaseline="middle",i.strokeStyle=ue(a,.36),i.lineWidth=3.5,i.strokeText(r,c,t*.49),i.restore(),be(i,"HOLO // 88.4 \xB7 SYNC",c,42,{size:11,fill:ue("#ffffff",.48),align:"center",spacing:3,glow:a,glowBlur:8}),be(i,"NIGHT CITY",c,t-62,{size:24,fill:ue("#ffffff",.9),align:"center",spacing:5,glow:a,glowBlur:12}),be(i,"\u9713\u8679\u957F\u660E",c,t-32,{size:16,font:Yt,fill:a,align:"center",spacing:7,glow:a,glowBlur:10}),be(i,"HOLO // SECTOR 08 \xB7 88.4",c,t-14,{size:10,fill:ue(a,.55),align:"center",spacing:2.2}),Vs(i,e,t,ue(a,.5),16,16,1.8);Ws(i,e,t,s,{streaks:0,drops:12,alpha:.12,color:"#d8f4ff",edge:.2}),i.restore()}function Nx(i,e,t,n,s,o,r){let a=i.createLinearGradient(0,0,e,t);a.addColorStop(0,o),a.addColorStop(.55,o),a.addColorStop(1,r),i.fillStyle=a,i.fillRect(0,0,e,t),i.save(),i.globalAlpha=.055,i.strokeStyle="#ffffff",i.lineWidth=1;for(let l=-t;l<e+t;l+=16)i.beginPath(),i.moveTo(l,0),i.lineTo(l+t,t),i.stroke();i.restore(),wi(i,e,t,{vertical:[1/3,2/3],horizontal:[.5],dark:"rgba(3,7,18,0.14)",light:"rgba(255,255,255,0.14)"}),i.save(),i.globalAlpha=.22,i.fillStyle="#ffffff",i.beginPath(),i.moveTo(0,0),i.lineTo(e*.68,0),i.lineTo(0,t*.62),i.closePath(),i.fill(),i.restore(),i.fillStyle="rgba(3,7,18,0.94)",i.beginPath(),i.moveTo(e,0),i.lineTo(e,t*.16),i.lineTo(e*.84,0),i.closePath(),i.fill(),i.strokeStyle=ue("#ffffff",.5),i.lineWidth=2,i.beginPath(),i.moveTo(e*.84,0),i.lineTo(e,t*.16),i.stroke();let c=s.pick(mu);i.save(),i.font=`900 ${e*.62}px ${Yt}`,i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",i.fillStyle="rgba(3,8,20,0.94)",i.shadowColor="rgba(255,255,255,0.35)",i.shadowBlur=12,i.fillText(c,e*.5,t*.48),i.shadowBlur=0,i.strokeStyle=ue("#ffffff",.22),i.lineWidth=2,i.strokeText(c,e*.5,t*.48),i.restore(),be(i,`0${s.int(1,9)}`,20,26,{size:18,fill:ue("#041022",.86),spacing:2}),be(i,"CITY",e-20,26,{size:16,fill:ue("#041022",.82),align:"right",spacing:2.6}),be(i,"SECTOR 08",20,t-22,{size:16,fill:ue("#f8fdff",.92),spacing:2.6}),be(i,"\u6C38\u591C",e-20,t-22,{size:18,font:Yt,fill:ue("#ffffff",.95),align:"right",spacing:3}),be(i,"TILE 0824 / REV.B",e*.5,t-22,{size:9.5,fill:ue("#f8fdff",.62),align:"center",spacing:1.8}),i.strokeStyle=ue("#ffffff",.42),i.lineWidth=3,i.strokeRect(7,7,e-14,t-14),ms(i,e,t,s,{sheen:.05,rain:.13,rainStreaks:12,rainDrops:12,scan:.022,dust:42,bevelInset:13,bevelRadius:0,bevelLight:"rgba(255,255,255,0.45)",bevelDark:"rgba(3,7,18,0.4)",bevelWidth:2,microText:"SN 0824 / 08",microY:26,microSize:9,microColor:"rgba(4,16,34,0.72)",tears:1,tearColors:["#ffffff",o]})}function xu(){let e=Rt(5511),t=Ot(512,512),n=t.getContext("2d"),s=n.createLinearGradient(0,0,512,512);s.addColorStop(0,"#0c1422"),s.addColorStop(.45,"#080f1b"),s.addColorStop(1,"#0d1525"),n.fillStyle=s,n.fillRect(0,0,512,512);for(let g=0;g<22;g++){let m=e.range(0,512),y=e.range(0,512),b=e.range(40,150),v=n.createRadialGradient(m,y,0,m,y,b),E=e.pick(["rgba(59,105,166,0.12)","rgba(2,6,12,0.28)","rgba(135,72,160,0.07)","rgba(70,140,170,0.08)"]);v.addColorStop(0,E),v.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=v,n.fillRect(m-b,y-b,b*2,b*2)}let o=4,r=512/o;n.strokeStyle="rgba(2,5,11,0.8)",n.lineWidth=5;for(let g=0;g<=o;g++){let m=g*r;n.beginPath(),n.moveTo(m,0),n.lineTo(m,512),n.stroke(),n.beginPath(),n.moveTo(0,m),n.lineTo(512,m),n.stroke()}n.strokeStyle="rgba(130,175,225,0.09)",n.lineWidth=1.2;for(let g=0;g<o;g++){let m=g*r+3.5;n.beginPath(),n.moveTo(m,0),n.lineTo(m,512),n.stroke(),n.beginPath(),n.moveTo(0,m),n.lineTo(512,m),n.stroke()}n.fillStyle="rgba(170,215,255,0.075)";for(let g=1;g<=o;g++){let m=g*r-3.4;n.fillRect(m,0,1.2,512),n.fillRect(0,m,512,1.2)}for(let g=0;g<30;g++){let m=e.chance(.5),y=e.int(0,o)*r,b=e.range(0,512);n.fillStyle=e.chance(.55)?"rgba(0,0,0,0.34)":"rgba(170,212,250,0.14)",m?n.fillRect(b,y+e.range(-3,3),e.range(2,8),e.range(1,2.2)):n.fillRect(y+e.range(-3,3),b,e.range(1,2.2),e.range(2,8))}n.save(),n.lineCap="round";for(let g=0;g<8;g++){let m=e.int(0,o-1),y=e.int(0,o-1),b=m*r+9,v=(m+1)*r-9,E=y*r+10,I=(y+1)*r-9,T=e.range(b,v),A=E,M=[[T,A]],U=e.int(3,5);for(let z=0;z<U;z++)T+=e.range(-24,24),A+=e.range(14,32),T=Math.max(b,Math.min(v,T)),A=Math.max(E,Math.min(I,A)),M.push([T,A]);let x=(z,B,C)=>{n.strokeStyle=B,n.lineWidth=C,n.beginPath(),M.forEach(([L,H],O)=>{O===0?n.moveTo(L+z,H+z):n.lineTo(L+z,H+z)}),n.stroke()};x(.8,"rgba(0,0,0,0.5)",1.5),x(-.6,"rgba(160,205,245,0.14)",.8);let[S,N]=M[Math.floor(M.length/2)];n.strokeStyle="rgba(0,0,0,0.32)",n.lineWidth=1,n.beginPath(),n.moveTo(S,N),n.lineTo(Math.max(b,Math.min(v,S+e.range(-18,18))),Math.max(E,Math.min(I,N+e.range(8,20)))),n.stroke()}n.restore(),n.save();let a=r*1+26,c=r*3+26;n.fillStyle="rgba(74,112,148,0.11)",ct(n,a-8,c-8,96,96,8),n.fill(),n.strokeStyle="rgba(160,205,245,0.12)",n.lineWidth=1.4,ct(n,a-8,c-8,96,96,8),n.stroke();for(let g=0;g<5;g++)for(let m=0;m<5;m++){let y=a+m*18,b=c+g*18;n.fillStyle="rgba(0,0,0,0.28)",n.beginPath(),n.arc(y+1.4,b+1.8,5.4,0,Math.PI*2),n.fill();let v=n.createRadialGradient(y-1.6,b-2,.5,y,b,5.6);v.addColorStop(0,"rgba(190,225,255,0.34)"),v.addColorStop(.5,"rgba(60,95,130,0.52)"),v.addColorStop(1,"rgba(8,14,24,0.45)"),n.fillStyle=v,n.beginPath(),n.arc(y,b,5,0,Math.PI*2),n.fill(),n.strokeStyle="rgba(190,228,255,0.18)",n.lineWidth=1,n.beginPath(),n.arc(y,b,5,Math.PI*1.05,Math.PI*1.65),n.stroke()}n.restore(),n.save();let l=398,h=178,f=64,d=34;n.fillStyle="rgba(0,0,0,0.28)",n.beginPath(),n.ellipse(l+f/2,h+d+5,f*.55,6,0,0,Math.PI*2),n.fill();let u=n.createLinearGradient(l,h,l,h+d);u.addColorStop(0,"#283c52"),u.addColorStop(1,"#0b1420"),n.fillStyle=u,ct(n,l,h,f,d,4),n.fill(),n.strokeStyle="rgba(160,205,245,0.36)",n.lineWidth=1.6,ct(n,l,h,f,d,4),n.stroke(),n.fillStyle="rgba(2,5,10,0.86)";for(let g=0;g<6;g++)n.fillRect(l+8+g*8.6,h+7,4.2,d-14);n.fillStyle="rgba(150,195,235,0.18)";for(let g=0;g<6;g++)n.fillRect(l+12.6+g*8.6,h+8,.9,d-16);n.fillStyle="rgba(110,160,205,0.2)",n.fillRect(l+5,h+d/2-.6,f-10,1.2),Dt(n,l+6,h+6,1.8,"rgba(170,208,240,0.6)"),Dt(n,l+f-6,h+6,1.8,"rgba(170,208,240,0.6)"),Dt(n,l+6,h+d-6,1.8,"rgba(170,208,240,0.6)"),Dt(n,l+f-6,h+d-6,1.8,"rgba(170,208,240,0.6)"),n.fillStyle="rgba(80,170,220,0.14)",n.fillRect(l+9,h+d-8,12,2),n.restore();for(let g=0;g<2600;g++){let m=e.range(0,512),y=e.range(0,512);n.fillStyle=e.chance(.5)?`rgba(190,225,255,${e.range(.02,.13)})`:`rgba(0,0,0,${e.range(.05,.22)})`,n.fillRect(m,y,e.range(1,2.4),e.range(1,2.4))}n.save(),n.globalCompositeOperation="screen";for(let g=0;g<18;g++){let m=e.range(0,512),y=e.range(0,512),b=n.createLinearGradient(m,y,m+e.range(-60,60),y+e.range(30,110)),v=e.pick(["rgba(52,195,255,0.1)","rgba(255,66,203,0.07)","rgba(130,113,255,0.08)"]);b.addColorStop(0,v),b.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=b,n.fillRect(m-40,y,e.range(25,80),e.range(40,140))}n.restore(),n.save(),n.globalCompositeOperation="screen";for(let g=0;g<6;g++){let m=e.int(0,o-1),y=e.int(0,o-1),b=e.range(26,52),v=e.range(15,28),E=m*r+e.range(b+10,r-b-10),I=y*r+e.range(v+10,r-v-10);n.save(),n.translate(E,I),n.scale(1,v/b);let T=n.createRadialGradient(-b*.24,-b*.2,2,0,0,b);T.addColorStop(0,"rgba(95,175,225,0.24)"),T.addColorStop(.55,"rgba(55,110,170,0.12)"),T.addColorStop(1,"rgba(55,110,170,0)"),n.fillStyle=T,n.beginPath(),n.arc(0,0,b,0,Math.PI*2),n.fill(),n.restore(),n.strokeStyle="rgba(180,230,255,0.2)",n.lineWidth=1.2,n.beginPath(),n.ellipse(E,I,b*.86,v*.86,0,Math.PI*1.05,Math.PI*1.66),n.stroke();let A=n.createLinearGradient(0,I-v,0,I+v);A.addColorStop(0,"rgba(0,0,0,0)"),A.addColorStop(.5,e.pick(["rgba(90,220,255,0.14)","rgba(255,90,205,0.1)","rgba(140,120,255,0.1)"])),A.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=A,n.fillRect(E-b*.4,I-v,b*.8,v*2)}for(let g=0;g<9;g++){let m=e.int(0,o-1),y=e.int(0,o-1),b=e.range(16,44),v=m*r+e.range(b+8,r-b-8),E=y*r+e.range(12,r-12);for(let I=0;I<3;I++)n.strokeStyle=`rgba(170,225,255,${.13-I*.035})`,n.lineWidth=1,n.beginPath(),n.ellipse(v,E,4+I*5.5,2+I*2.6,0,0,Math.PI*2),n.stroke()}n.restore();let p=Bt(t,{wrapS:hn,wrapT:hn});return p.anisotropy=wh,p}function bu(i="square",e=1){let t=Rt(e*7919+13),n=Ti[(e+3)%Ti.length],s=512,o=512,r=!1;i==="vertical"||i==="verticalNeon"?(s=512,o=768):i==="wide"&&(s=1024,o=384);let a=Ot(s,o),c=a.getContext("2d");switch(i){case"target":cu(c,s,o,n,t);break;case"diamond":Px(c,s,o,n,t);break;case"vertical":hu(c,s,o,n,t,0);break;case"verticalNeon":hu(c,s,o,n,t,1);break;case"wide":Ix(c,s,o,n,t);break;case"stripes":Dx(c,s,o,n,t);break;case"data":Lx(c,s,o,n,t);break;case"glyph":fu(c,s,o,n,t,!1),r=!0;break;case"glyphVertical":fu(c,s,o,n,t,!0),r=!0;break;case"glyphTile":{let h=t.pick([["#2fe7ff","#2b7bff"],["#ff3fc8","#8a42ff"],["#ffc24a","#ff4a8e"],["#55ffc3","#1c7eff"],["#ff6a36","#d92fff"]]);Nx(c,s,o,n,t,h[0],h[1]);break}default:cu(c,s,o,n,t)}return{texture:Bt(a),aspect:s/o,additive:r,width:s,height:o}}function Mu(i=1){let e=Rt(i*1117+7),t=1024,n=512,s=Ti[i%Ti.length],o=Ot(t,n),r=o.getContext("2d"),a=ou[i%ou.length],c=au[i%au.length];r.fillStyle="#040812",r.fillRect(0,0,t,n),r.save();for(let G=20;G<t;G+=256)r.fillStyle="rgba(0,0,0,0.35)",r.fillRect(G,0,2,n),r.fillStyle="rgba(140,185,255,0.055)",r.fillRect(G+2,0,1,n);for(let G=0;G<30;G++){let ae=e.range(0,t),q=e.range(0,n*.58),j=e.range(30,150),de=r.createLinearGradient(0,q,0,q+j);de.addColorStop(0,"rgba(2,5,10,0.3)"),de.addColorStop(1,"rgba(2,5,10,0)"),r.fillStyle=de,r.fillRect(ae,q,e.range(1,3),j)}r.restore(),r.save();for(let[G,ae,q,j]of[[17,s.a,132,232],[t-17,s.b,216,184]]){r.strokeStyle=ue(ae,.5),r.lineWidth=3,r.shadowColor=ae,r.shadowBlur=14,r.beginPath(),r.moveTo(G,q),r.lineTo(G,q+j),r.stroke(),r.shadowBlur=0,r.fillStyle="rgba(3,7,14,0.7)";for(let de=q+18;de<q+j;de+=42)r.fillRect(G-4,de,8,3)}r.restore();let l=40,h=104,f=t-80,d=344,u=i%3===0;r.save(),r.beginPath(),r.rect(l,h,f,d),r.clip();let p=r.createLinearGradient(0,h,0,h+d);p.addColorStop(0,u?"#ffd08a":ue(s.a,.92)),p.addColorStop(.32,u?"#ff9957":ue(s.b,.55)),p.addColorStop(.7,u?"#552759":"#17305c"),p.addColorStop(1,"#090c1e"),r.fillStyle=p,r.fillRect(l,h,f,d);let g=r.createLinearGradient(0,h,0,h+d);g.addColorStop(0,"rgba(3,7,16,0.4)"),g.addColorStop(.2,"rgba(3,7,16,0)"),g.addColorStop(.78,"rgba(3,7,16,0)"),g.addColorStop(1,"rgba(2,5,12,0.56)"),r.fillStyle=g,r.fillRect(l,h,f,d),r.save(),r.strokeStyle="rgba(3,8,18,0.34)",r.lineWidth=2,r.beginPath(),r.moveTo(l,h+12),r.lineTo(l+f*.1,h+d*.23),r.lineTo(l+f*.1,h+d*.77),r.lineTo(l,h+d-10),r.stroke(),r.beginPath(),r.moveTo(l+f,h+12),r.lineTo(l+f*.9,h+d*.23),r.lineTo(l+f*.9,h+d*.77),r.lineTo(l+f,h+d-10),r.stroke(),r.strokeStyle="rgba(140,190,245,0.09)",r.lineWidth=1.4,r.strokeRect(l+f*.1,h+d*.23,f*.8,d*.54),r.restore();let m=4;for(let G=0;G<m;G++){let ae=h+70+G*68,q=r.createLinearGradient(0,ae,0,ae+7);q.addColorStop(0,"rgba(2,6,16,0.42)"),q.addColorStop(.55,"rgba(2,6,16,0.64)"),q.addColorStop(1,"rgba(1,4,11,0.8)"),r.fillStyle=q,r.fillRect(l,ae,f,7),r.fillStyle=ue(s.a,.14),r.fillRect(l,ae,f,1);for(let j=l+14;j<l+f-20;j+=e.range(18,38)){let de=e.range(8,20),Q=e.range(18,50),we=e.pick([s.a,s.b,"#ffffff",s.d,s.c]);e.chance(.7)?(r.fillStyle=ue(we,e.range(.5,1)),r.fillRect(j,ae-Q,de,Q),r.fillStyle="rgba(255,255,255,0.28)",r.fillRect(j+1,ae-Q+1.5,Math.max(1,de*.22),Q-3),r.fillStyle="rgba(4,9,18,0.42)",r.fillRect(j+1.5,ae-Q*e.range(.55,.7),de-3,Math.max(2,Q*.12))):(r.fillStyle="rgba(4,9,18,0.7)",r.fillRect(j,ae-Q*.45,de,Q*.45)),e.chance(.38)&&(r.fillStyle="rgba(240,250,255,0.82)",r.fillRect(j,ae+1.2,e.range(7,11),4.4),r.fillStyle="rgba(5,11,22,0.72)",r.fillRect(j+1.2,ae+2.6,e.range(3,6),1.2))}for(let j=0;j<5;j++){let de=l+(j+.1)*(f/5);r.fillStyle="rgba(3,7,16,0.65)",r.fillRect(de,ae,4,12),r.fillStyle="rgba(160,210,255,0.13)",r.fillRect(de,ae,1,12)}}for(let G=0;G<5;G++){let ae=l+(G+.5)*(f/5);r.fillStyle="rgba(3,7,16,0.42)",r.fillRect(ae-3,h,6,d),r.fillStyle="rgba(160,210,255,0.1)",r.fillRect(ae+3,h,1,d)}for(let G=0;G<4;G++){let ae=l+f*((G+.5)/4)+e.range(-26,26),q=e.range(16,44),j=h+q;r.strokeStyle="rgba(2,5,11,0.6)",r.lineWidth=1.4,r.beginPath(),r.moveTo(ae,h),r.lineTo(ae,j),r.stroke(),r.fillStyle="rgba(4,8,16,0.8)",r.beginPath(),r.moveTo(ae-16,j+10),r.lineTo(ae-5,j),r.lineTo(ae+5,j),r.lineTo(ae+16,j+10),r.closePath(),r.fill(),r.fillStyle=u?"rgba(255,236,190,0.9)":ue(s.a,.9),r.beginPath(),r.arc(ae,j+13,3.4,0,Math.PI*2),r.fill();let de=r.createRadialGradient(ae,j+16,2,ae,j+16,76);de.addColorStop(0,u?"rgba(255,210,140,0.32)":ue(s.a,.26)),de.addColorStop(.5,u?"rgba(255,160,80,0.11)":ue(s.b,.1)),de.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=de,r.fillRect(ae-80,j,160,170)}r.save(),r.shadowColor=s.a,r.shadowBlur=16,r.fillStyle=ue(s.a,.7),r.fillRect(l+8,h+24,4,d*.26),r.shadowColor=s.b,r.fillStyle=ue(s.b,.65),r.fillRect(l+f-12,h+d*.55,4,d*.24),r.shadowBlur=12,r.fillRect(l+f*.38,h+16,f*.24,2),r.restore();for(let G=0;G<10;G++){let ae=G/9,q=l+f*(.3+ae*.36)+(G%2?-7:7),j=h+d-18-G%2*9-Math.sin(ae*7)*5;r.save(),r.translate(q,j),r.rotate(.32+(G%2?.2:-.1)),r.globalAlpha=.26,r.fillStyle="rgba(2,6,12,0.9)",r.beginPath(),r.ellipse(0,0,8,3.4,0,0,Math.PI*2),r.fill(),r.beginPath(),r.ellipse(9,2.6,4.4,2.4,0,0,Math.PI*2),r.fill(),r.globalAlpha=.18,r.strokeStyle=ue(s.a,.75),r.lineWidth=1,r.beginPath(),r.ellipse(-1,-1,7,2.6,0,Math.PI*1.05,Math.PI*1.9),r.stroke(),r.restore()}for(let G=0;G<2;G++){let ae=l+e.range(.18,.82)*f,q=e.range(150,205),j=h+d-6-G*4,de=j-q;r.fillStyle="rgba(2,5,12,0.74)",r.fillRect(ae-11,j-q*.3,8,q*.3),r.fillRect(ae+4,j-q*.3,8,q*.3),r.beginPath(),r.ellipse(ae,de+q*.52,24,q*.3,0,0,Math.PI*2),r.fill(),r.beginPath(),r.ellipse(ae,de+q*.25,27,13,0,0,Math.PI*2),r.fill(),r.fillRect(ae+18,de+q*.32,7,q*.34),r.beginPath(),r.arc(ae,de+q*.14,15,0,Math.PI*2),r.fill(),r.strokeStyle=ue(s.a,.18),r.lineWidth=1.5,r.beginPath(),r.arc(ae,de+q*.14,15,Math.PI*1.1,Math.PI*1.6),r.stroke()}for(let G of[{x:l+56,y:h+78,w:76,h:106,title:"SALE",glyph:"\u6298",price:"\xA508"},{x:l+f-190,y:h+84,w:66,h:94,title:"NEW",glyph:"\u5149",price:"\xA512"}]){r.save(),r.fillStyle="rgba(2,5,11,0.45)",r.fillRect(G.x+4,G.y+5,G.w,G.h);let ae=r.createLinearGradient(G.x,G.y,G.x+G.w,G.y+G.h);ae.addColorStop(0,"#091728"),ae.addColorStop(1,"#0e2038"),r.fillStyle=ae,r.fillRect(G.x,G.y,G.w,G.h),r.strokeStyle=ue(s.a,.7),r.lineWidth=2,r.strokeRect(G.x+.5,G.y+.5,G.w-1,G.h-1),be(r,G.title,G.x+G.w/2,G.y+16,{size:14,fill:s.a,align:"center",font:mn,weight:700,spacing:2}),be(r,G.glyph,G.x+G.w/2,G.y+G.h*.5,{size:46,font:Yt,weight:700,fill:ue("#ffffff",.82),align:"center",glow:s.b,glowBlur:8}),r.fillStyle=ue(s.b,.75),r.fillRect(G.x+10,G.y+G.h-26,G.w-20,1.5),be(r,G.price,G.x+G.w/2,G.y+G.h-12,{size:14,fill:"#f2fcff",align:"center",spacing:2}),r.fillStyle="rgba(210,235,255,0.24)",r.fillRect(G.x+G.w*.2,G.y-4,G.w*.22,9),r.fillRect(G.x+G.w*.62,G.y-4,G.w*.22,9),r.restore()}r.save(),r.globalCompositeOperation="screen";for(let[G,ae,q,j]of[[l+f*.52,f*.035,s.a,.14],[l+f*.705,f*.02,s.b,.1],[l+f*.9,f*.03,s.d,.08]]){let de=r.createLinearGradient(G,h,G,h+d);de.addColorStop(0,ue(q,j)),de.addColorStop(.55,ue(q,j*.35)),de.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=de,r.fillRect(G,h,ae,d)}r.restore(),r.save(),r.globalAlpha=.13,r.fillStyle="#ffffff",r.beginPath(),r.moveTo(l+f*.08,h),r.lineTo(l+f*.25,h),r.lineTo(l+f*.05,h+d),r.lineTo(l-40,h+d),r.closePath(),r.fill(),r.beginPath(),r.moveTo(l+f*.36,h),r.lineTo(l+f*.43,h),r.lineTo(l+f*.25,h+d),r.lineTo(l+f*.18,h+d),r.closePath(),r.fill(),r.restore(),r.save(),r.globalAlpha=.08,r.fillStyle="#ffffff",r.beginPath(),r.moveTo(l+f*.66,h),r.lineTo(l+f*.7,h),r.lineTo(l+f*.58,h+d),r.lineTo(l+f*.54,h+d),r.closePath(),r.fill(),r.restore(),r.save(),r.translate(l,h),Ws(r,f,d,e,{streaks:16,drops:36,alpha:.16,color:"#d6f2ff",edge:.12}),r.restore();for(let G of[l,l+f]){let ae=r.createRadialGradient(G,h+d,0,G,h+d,f*.18);ae.addColorStop(0,"rgba(2,5,12,0.34)"),ae.addColorStop(1,"rgba(2,5,12,0)"),r.fillStyle=ae,r.fillRect(l,h+d-d*.4,f,d*.4)}r.fillStyle="rgba(2,5,12,0.14)",r.fillRect(l,h+d-8,f,8),r.restore(),r.strokeStyle="#0c1426",r.lineWidth=16,r.strokeRect(l,h,f,d),r.strokeStyle=ue(s.a,.55),r.lineWidth=2,r.strokeRect(l-7,h-7,f+14,d+14),r.save(),r.strokeStyle="rgba(190,225,255,0.22)",r.lineWidth=2,r.beginPath(),r.moveTo(l+f+8,h-8),r.lineTo(l-8,h-8),r.lineTo(l-8,h+d+8),r.stroke(),r.strokeStyle="rgba(0,0,0,0.45)",r.beginPath(),r.moveTo(l-8,h+d+8),r.lineTo(l+f+8,h+d+8),r.lineTo(l+f+8,h-8),r.stroke(),r.restore();for(let G of[l+34,l+f*.5,l+f-34])Dt(r,G,h-2,2.4,"rgba(170,208,240,0.55)");for(let G of[h+d*.33,h+d*.66])Dt(r,l-2,G,2.2,"rgba(170,208,240,0.5)"),Dt(r,l+f+2,G,2.2,"rgba(170,208,240,0.5)");let y=r.createLinearGradient(0,0,t,0);y.addColorStop(0,"#040813"),y.addColorStop(.55,"#08142c"),y.addColorStop(1,ue(s.c,.35)),r.fillStyle=y,r.fillRect(0,0,t,92),wi(r,t,92,{vertical:[.34,.67],dark:"rgba(0,0,0,0.24)",light:"rgba(255,255,255,0.05)"});let b=r.createLinearGradient(0,0,0,92);b.addColorStop(0,"rgba(255,255,255,0.06)"),b.addColorStop(.35,"rgba(255,255,255,0)"),b.addColorStop(1,"rgba(0,0,0,0.2)"),r.fillStyle=b,r.fillRect(0,0,t,92),be(r,a,38,47,{size:46,font:Yt,weight:700,fill:"#f4fcff",spacing:3,glow:s.a,glowBlur:16}),be(r,c,t-38,33,{size:23,font:mn,weight:700,fill:s.a,align:"right",spacing:3.4}),be(r,"OPEN \xB7 24H",t-38,65,{size:16,fill:ue("#f0fbff",.7),align:"right",spacing:2.6}),r.fillStyle=s.b,r.fillRect(0,90,t,3),r.fillStyle=ue("#ffffff",.25),r.fillRect(0,90,t,1),r.fillStyle="rgba(0,0,0,0.35)",r.fillRect(0,93,t,1.5),be(r,"EST. 2088 \xB7 SECTOR 08 \xB7 NIGHT SHIFT",t*.5,14,{size:9.5,fill:"rgba(220,242,255,0.42)",align:"center",spacing:2});for(let[G,ae]of[[20,16],[t-20,16],[20,76],[t-20,76]])Dt(r,G,ae,3,"rgba(170,208,240,0.6)");r.save(),r.shadowColor=s.a,r.shadowBlur=10,r.fillStyle=s.a,r.beginPath(),r.arc(t-34,14,2.4,0,Math.PI*2),r.fill(),r.restore();let v=t*.61,E=116,I=h+34,T=d-34;r.save(),r.fillStyle="rgba(2,5,12,0.74)",r.fillRect(v,I,E,T),r.strokeStyle="#0b1322",r.lineWidth=7,r.strokeRect(v+3.5,I+3.5,E-7,T-7),r.strokeStyle=ue("#a9e6ff",.55),r.lineWidth=2.5,r.strokeRect(v+5,I+5,E-10,T-10);let A=v+14,M=I+14,U=E-28,x=d*.35,S=r.createLinearGradient(A,M,A+U,M+x);S.addColorStop(0,ue(s.a,.55)),S.addColorStop(.55,ue(s.b,.26)),S.addColorStop(1,"rgba(5,10,22,0.62)"),r.fillStyle=S,r.fillRect(A,M,U,x),r.save(),r.beginPath(),r.rect(A,M,U,x),r.clip(),r.globalAlpha=.18,r.fillStyle="#ffffff",r.beginPath(),r.moveTo(A+U*.12,M),r.lineTo(A+U*.34,M),r.lineTo(A-U*.2,M+x),r.lineTo(A-U*.42,M+x),r.closePath(),r.fill(),r.beginPath(),r.moveTo(A+U*.62,M),r.lineTo(A+U*.7,M),r.lineTo(A+U*.28,M+x),r.lineTo(A+U*.2,M+x),r.closePath(),r.fill(),r.restore(),be(r,"OPEN",A+U*.5,M+x*.5,{size:15,font:mn,weight:700,fill:"rgba(255,255,255,0.62)",align:"center",spacing:3,glow:s.a,glowBlur:8});let N=I+T-48,z=r.createLinearGradient(0,N,0,N+28);z.addColorStop(0,"#23374e"),z.addColorStop(.45,"#0d1929"),z.addColorStop(1,"#050b15"),r.fillStyle=z,r.fillRect(v+12,N,E-24,28),r.strokeStyle="rgba(180,220,255,0.25)",r.lineWidth=1.2,r.strokeRect(v+12,N,E-24,28),r.fillStyle="rgba(0,0,0,0.45)",r.fillRect(v+18,N+10,E-36,1.4),r.fillRect(v+18,N+18,E-36,1.4),Dt(r,v+18,N+5,1.8,"rgba(170,208,240,0.5)"),Dt(r,v+E-18,N+5,1.8,"rgba(170,208,240,0.5)"),r.fillStyle="rgba(0,0,0,0.4)",r.fillRect(v+14,I+T-10,E-28,1.5),r.fillStyle="rgba(2,5,11,0.55)",r.fillRect(v+E*.78-2.5,h+d*.54-2.5,10,29),r.fillStyle="#f5fcff",r.fillRect(v+E*.78,h+d*.54,5,24),r.fillStyle="rgba(160,220,255,0.8)",r.fillRect(v+E*.78,h+d*.54,1.5,24),be(r,"PUSH",v+20,I+T*.56,{size:10,fill:"rgba(200,235,255,0.55)",spacing:2}),be(r,"D-07",v+E-18,I+22,{size:9,fill:"rgba(200,235,255,0.45)",align:"right",spacing:1.6}),r.restore(),r.fillStyle="#040915",r.fillRect(0,h+d,t,n-h-d),r.fillStyle="rgba(120,170,230,0.05)",r.fillRect(0,h+d,t,1);for(let G=0;G<14;G++)r.fillStyle=`rgba(2,5,10,${e.range(.08,.24)})`,r.fillRect(e.range(0,t),h+d+2,e.range(1,2.4),e.range(18,55));let B=h+d,C=14,L=r.createLinearGradient(0,B,0,B+C);L.addColorStop(0,"#1b2c43"),L.addColorStop(.45,"#0c1626"),L.addColorStop(1,"#040a13"),r.fillStyle=L,r.fillRect(l-8,B,f+16,C),r.fillStyle="rgba(170,215,255,0.25)",r.fillRect(l-8,B,f+16,1.4),r.fillStyle="rgba(0,0,0,0.5)",r.fillRect(l-8,B+C,f+16,3),r.fillStyle="rgba(0,0,0,0.35)",r.fillRect(l-8,B+7,f+16,1);for(let G=l+24;G<l+f;G+=96)Dt(r,G,B+5.2,1.6,"rgba(170,208,240,0.5)");r.save();let H=v-12,O=B+C+4,Y=E+24,F=38;r.fillStyle="rgba(2,6,12,0.55)",ct(r,H,O,Y,F,5),r.fill(),r.strokeStyle=ue(s.a,.18),r.lineWidth=1.4,ct(r,H,O,Y,F,5),r.stroke(),r.fillStyle="rgba(130,180,235,0.09)";for(let G=H+8;G<H+Y-6;G+=8)r.fillRect(G,O+4,2,F-8);r.restore(),r.save(),r.globalCompositeOperation="screen";let se=r.createRadialGradient(H-40,O+18,2,H-40,O+18,58);return se.addColorStop(0,ue(s.a,.14)),se.addColorStop(.6,ue(s.b,.06)),se.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=se,r.beginPath(),r.ellipse(H-40,O+18,58,16,0,0,Math.PI*2),r.fill(),r.restore(),be(r,`NO.${String(i).padStart(2,"0")} \u2014 SECTOR 08`,38,n-28,{size:14,fill:ue("#d4f2ff",.46),spacing:2.4}),be(r,"\u96E8\u591C\u7167\u5E38\u8425\u4E1A",t-38,n-28,{size:15,font:Yt,fill:ue(s.a,.8),align:"right",spacing:4}),be(r,"EST. 2088 \xB7 OPEN ALL NIGHT \xB7 UNIT 08",38,n-12,{size:9.5,fill:ue("#d4f2ff",.3),spacing:2}),be(r,"NIGHT DISTRICT / 24H",t-38,n-12,{size:9.5,fill:ue("#d4f2ff",.3),align:"right",spacing:2}),{texture:Bt(o),name:a}}function Ch(i="rear"){let n=Ot(512,512),s=n.getContext("2d"),o=Rt(i==="rear"?81:47),r=s.createLinearGradient(0,0,512,512);r.addColorStop(0,"#07182c"),r.addColorStop(.58,"#0b2541"),r.addColorStop(1,"#07111f"),s.fillStyle=r,s.fillRect(0,0,512,512),s.save();for(let a=0;a<512;a+=18)s.fillStyle="rgba(0,0,0,0.12)",s.fillRect(a,0,2,512),s.fillStyle="rgba(160,210,255,0.06)",s.fillRect(a+2,0,1.2,512),s.fillStyle="rgba(255,255,255,0.025)",s.fillRect(a+8,0,4,512);s.restore(),wi(s,512,512,{vertical:[.25,.5,.75],horizontal:[.24,.9],dark:"rgba(0,0,0,0.2)",light:"rgba(255,255,255,0.05)"});for(let a=0;a<16;a++)s.fillStyle=`rgba(255,255,255,${o.range(.015,.06)})`,s.fillRect(o.range(0,512),o.range(0,512),o.range(20,120),o.range(1,3));if(s.strokeStyle="rgba(4,10,20,0.95)",s.lineWidth=22,s.strokeRect(0,0,512,512),s.strokeStyle="rgba(120,215,255,0.36)",s.lineWidth=3,s.strokeRect(14,14,484,484),s.strokeStyle="rgba(190,230,255,0.22)",s.lineWidth=2,s.beginPath(),s.moveTo(15,497),s.lineTo(15,15),s.lineTo(497,15),s.stroke(),s.strokeStyle="rgba(0,0,0,0.42)",s.beginPath(),s.moveTo(497,15),s.lineTo(497,497),s.lineTo(15,497),s.stroke(),i==="rear"){s.fillStyle="#061725",s.fillRect(28,28,456,94),s.fillStyle="rgba(170,225,255,0.18)",s.fillRect(28,28,456,2),s.strokeStyle="rgba(120,215,255,0.22)",s.lineWidth=1.5,s.strokeRect(28.5,28.5,455,93),be(s,"\u9713\u8679\u901F\u8FD0",48,75,{size:56,weight:700,font:Yt,fill:"#f4fcff",spacing:3,glow:"#2fe7ff",glowBlur:10}),be(s,"N//01",466,68,{size:36,weight:700,font:mn,fill:"#35e9ff",align:"right",spacing:2}),be(s,"NEON EXPRESS",466,102,{size:16,font:At,fill:"#d9f6ff",align:"right",spacing:2.4}),s.save(),s.fillStyle="#15c8df",s.beginPath(),s.moveTo(28,300),s.lineTo(210,300),s.lineTo(150,440),s.lineTo(28,440),s.closePath(),s.fill(),s.save(),s.clip(),s.globalAlpha=.18,s.fillStyle="#02101c",s.beginPath(),s.moveTo(64,300),s.lineTo(110,300),s.lineTo(50,440),s.lineTo(4,440),s.closePath(),s.fill(),s.globalAlpha=.35,s.strokeStyle="#e8ffff",s.lineWidth=2,s.beginPath(),s.moveTo(30,302),s.lineTo(208,302),s.lineTo(149,438),s.stroke(),s.restore(),s.restore(),s.fillStyle="#ff3fc8",ct(s,238,168,228,112,8),s.fill(),s.fillStyle="rgba(255,255,255,0.22)",s.fillRect(243,171,218,2.4),s.strokeStyle="rgba(24,6,32,0.42)",s.lineWidth=2,ct(s,246,176,212,96,5),s.stroke();for(let[m,y]of[[251,181],[453,181],[251,267],[453,267]])Dt(s,m,y,2.2,"rgba(255,255,255,0.55)");be(s,"\u96E8\u591C\u4E13\u9001",352,205,{size:36,weight:700,font:Yt,fill:"#12051a",align:"center",spacing:3}),be(s,"RAIN OR SHINE",352,250,{size:18,weight:700,font:At,fill:"#12051a",align:"center",spacing:2.4}),s.fillStyle="#030a14",s.fillRect(238,296,228,70),s.fillStyle="rgba(120,215,255,0.2)",s.fillRect(238,296,228,1.6),s.strokeStyle="rgba(120,215,255,0.25)",s.lineWidth=1.4,s.strokeRect(238.5,296.5,227,69),be(s,"24H / SECTOR 08",256,331,{size:20,fill:"#eaf9ff",spacing:2}),be(s,"TRACK 88-0824-01 \xB7 NODE 08",256,354,{size:10,fill:"rgba(200,235,255,0.45)",spacing:1.4}),s.fillStyle="#effbff",s.fillRect(238,384,228,56),s.fillStyle="#06101e",s.fillRect(248,388,190,2),s.fillRect(248,434,190,2);let a=248;for(;a<454;){let m=o.range(2,6);s.fillRect(a,392,m,40),a+=m+o.range(2,5)}be(s,"NR 0824 \xB7 08 \xB7 24 \xB7 01",352,451,{size:9,fill:"rgba(214,245,255,0.42)",align:"center",spacing:1.6}),s.save();let c=40,l=154,h=126,f=82;s.fillStyle="rgba(2,6,12,0.34)",s.fillRect(c+3,l+4,h,f);let d=s.createLinearGradient(c,l,c+h,l+f);d.addColorStop(0,"#e9f7ff"),d.addColorStop(1,"#b6d9ea"),s.fillStyle=d,s.fillRect(c,l,h,f),s.strokeStyle="rgba(6,16,30,0.5)",s.lineWidth=1.4,s.strokeRect(c+.5,l+.5,h-1,f-1),s.fillStyle="#06101e",s.fillRect(c+7,l+7,h-14,2.4),be(s,"NEON EXPRESS",c+7,l+21,{size:11,weight:700,fill:"#06101e",spacing:1.5}),be(s,"SECTOR 08 / RAIN",c+7,l+36,{size:8.5,fill:"rgba(6,16,30,0.78)",spacing:1.1}),be(s,"AWB 0824-08-01",c+7,l+50,{size:8.5,fill:"rgba(6,16,30,0.78)",spacing:1.1});for(let m=0;m<9;m++)for(let y=0;y<9;y++)o.chance(.48)&&s.fillRect(c+h-34+y*2.6,l+15+m*2.6,2.2,2.2);s.fillStyle="#06101e";let u=c+7;for(;u<c+h-54;){let m=o.range(1,2.8);s.fillRect(u,l+62,m,12),u+=m+o.range(1.4,3.2)}be(s,"24H",c+h-26,l+70,{size:11,weight:700,font:mn,fill:"#06101e",align:"right",spacing:1.4}),s.fillStyle="rgba(210,235,255,0.32)",s.fillRect(c+h-40,l+9,12,4),s.restore(),s.save();let p=s.createLinearGradient(0,130,0,148);p.addColorStop(0,"rgba(226,238,222,0.2)"),p.addColorStop(.5,"rgba(255,255,255,0.32)"),p.addColorStop(1,"rgba(226,238,222,0.16)"),s.fillStyle=p,s.beginPath(),s.moveTo(30,131),s.lineTo(230,132),s.lineTo(228,147),s.lineTo(28,146),s.closePath(),s.fill(),s.strokeStyle="rgba(255,255,255,0.22)",s.lineWidth=1,s.beginPath(),s.moveTo(48,133),s.lineTo(52,146),s.moveTo(146,133),s.lineTo(150,146),s.stroke(),s.restore(),s.save();let g=s.createLinearGradient(238,0,466,0);g.addColorStop(0,"rgba(180,235,255,0.5)"),g.addColorStop(.33,"rgba(235,250,255,0.2)"),g.addColorStop(.66,"rgba(180,235,255,0.5)"),g.addColorStop(1,"rgba(235,250,255,0.2)"),s.fillStyle=g,s.fillRect(238,457,228,8),s.fillStyle="rgba(3,10,18,0.55)";for(let m=0;m<12;m++)s.beginPath(),s.moveTo(238+m*20,465),s.lineTo(248+m*20,457),s.lineTo(252+m*20,457),s.lineTo(242+m*20,465),s.closePath(),s.fill();s.restore(),be(s,"SCAN \xB7 DELIVER \xB7 DISAPPEAR",256,474,{size:13,fill:"rgba(214,245,255,0.56)",spacing:1.8})}else{s.fillStyle="#ff3fc8",s.fillRect(28,28,30,456),s.fillStyle="#2fe7ff",s.fillRect(454,28,30,456),s.fillStyle="rgba(255,255,255,0.28)",s.fillRect(28,28,30,2),s.fillRect(454,28,30,2),s.fillStyle="rgba(0,0,0,0.22)",s.fillRect(55,28,3,456),s.fillRect(481,28,3,456),be(s,"AWB 0824-08-01 \xB7 NIGHT RUN",108,50,{size:10,fill:"rgba(214,245,255,0.45)",spacing:1.6}),be(s,"N//01",426,50,{size:10,fill:"rgba(214,245,255,0.35)",align:"right",spacing:1.6}),be(s,"N//",108,172,{size:148,weight:800,font:mn,fill:"#f5fcff",spacing:4,glow:"#2fe7ff",glowBlur:18}),be(s,"01",108,318,{size:148,weight:800,font:mn,fill:"#35e9ff",spacing:4,glow:"#ff3fc8",glowBlur:16}),be(s,"NEON EXPRESS",108,414,{size:30,font:At,fill:"#e8f9ff",spacing:3}),be(s,"KEEP THE CITY MOVING",108,456,{size:17,font:At,fill:"rgba(215,244,255,0.6)",spacing:2}),gu(s,108,72,300,28,"#ffd35a","#06101d",16),s.save();let a=s.createLinearGradient(108,0,420,0);a.addColorStop(0,"rgba(180,235,255,0.5)"),a.addColorStop(.33,"rgba(235,250,255,0.24)"),a.addColorStop(.66,"rgba(180,235,255,0.5)"),a.addColorStop(1,"rgba(235,250,255,0.24)"),s.fillStyle=a,s.fillRect(108,472,312,8),s.fillStyle="rgba(3,10,18,0.55)";for(let l=0;l<16;l++)s.beginPath(),s.moveTo(108+l*20,480),s.lineTo(118+l*20,472),s.lineTo(122+l*20,472),s.lineTo(112+l*20,480),s.closePath(),s.fill();s.restore(),be(s,"AWB 0824-08-01 \xB7 24H \xB7 SECTOR 08",108,488,{size:9,fill:"rgba(214,245,255,0.4)",spacing:1.4}),s.save();let c=s.createLinearGradient(392,0,414,0);c.addColorStop(0,"rgba(226,238,222,0.14)"),c.addColorStop(.5,"rgba(255,255,255,0.26)"),c.addColorStop(1,"rgba(226,238,222,0.12)"),s.fillStyle=c,s.beginPath(),s.moveTo(394,148),s.lineTo(412,150),s.lineTo(410,356),s.lineTo(392,354),s.closePath(),s.fill(),s.strokeStyle="rgba(255,255,255,0.18)",s.lineWidth=1,s.beginPath(),s.moveTo(398,152),s.lineTo(399,354),s.moveTo(406,154),s.lineTo(405,354),s.stroke(),s.restore()}s.save();for(let[a,c,l,h]of[[15,15,1,1],[497,15,-1,1],[15,497,1,-1],[497,497,-1,-1]]){let f=s.createLinearGradient(a,c,a+l*44,c+h*44);f.addColorStop(0,"rgba(170,220,255,0.32)"),f.addColorStop(.5,"rgba(80,120,160,0.18)"),f.addColorStop(1,"rgba(20,40,64,0.46)"),s.strokeStyle=f,s.lineWidth=7,s.lineCap="square",s.beginPath(),s.moveTo(a+l*42,c),s.lineTo(a,c),s.lineTo(a,c+h*42),s.stroke(),s.strokeStyle="rgba(210,240,255,0.25)",s.lineWidth=1.4,s.beginPath(),s.moveTo(a+l*38,c+h*3.2),s.lineTo(a+l*3.2,c+h*3.2),s.lineTo(a+l*3.2,c+h*38),s.stroke(),Dt(s,a+l*24,c+h*9,2,"rgba(170,208,240,0.5)"),Dt(s,a+l*9,c+h*24,2,"rgba(170,208,240,0.5)")}s.restore();for(let[a,c]of[[24,24],[488,24],[24,488],[488,488]])s.fillStyle="#0a1422",s.beginPath(),s.arc(a,c,9,0,Math.PI*2),s.fill(),s.fillStyle="rgba(160,220,255,0.35)",s.beginPath(),s.arc(a-2,c-2,3,0,Math.PI*2),s.fill();for(let[a,c]of[[512/2,14],[512/2,498],[14,512/2],[498,512/2]])Dt(s,a,c,2.2,"rgba(170,208,240,0.5)");s.save();for(let a=0;a<26;a++){s.strokeStyle=o.chance(.55)?`rgba(210,235,255,${o.range(.035,.1)})`:`rgba(0,0,0,${o.range(.08,.22)})`,s.lineWidth=o.range(.6,1.5);let c=o.range(18,494),l=o.range(18,494);s.beginPath(),s.moveTo(c,l),s.lineTo(c+o.range(-28,28),l+o.range(-3,3)),s.stroke()}return s.restore(),Ws(s,512,512,o,{streaks:12,drops:14,alpha:.11,color:"#cdeeff",edge:.25}),No(s,512,512,o,{count:40,alpha:.08}),Bt(n)}function Eu(){let t=Ot(384,192),n=t.getContext("2d"),s=Rt(8204);n.fillStyle="#0a1324",n.fillRect(0,0,384,192),n.save();for(let o=0;o<46;o++)n.fillStyle=`rgba(180,220,255,${s.range(.012,.045)})`,n.fillRect(s.range(0,384),s.range(0,192),s.range(14,80),s.range(.6,1.6));for(let o=0;o<9;o++){let r=s.range(18,366),a=s.range(20,192*.7),c=s.range(14,52),l=n.createLinearGradient(0,a,0,a+c);l.addColorStop(0,"rgba(2,5,10,0.28)"),l.addColorStop(1,"rgba(2,5,10,0)"),n.fillStyle=l,n.fillRect(r,a,s.range(1,2.4),c)}n.restore(),n.strokeStyle="rgba(140,205,255,0.2)",n.lineWidth=1.5,ct(n,20,20,344,152,6),n.stroke(),n.fillStyle="rgba(110,200,255,0.05)",n.fillRect(22,78,340,1.2),n.fillRect(22,154,340,1.2),n.strokeStyle="#e8f7ff",n.lineWidth=8,n.strokeRect(9,9,366,174),n.save(),n.strokeStyle="rgba(255,255,255,0.35)",n.lineWidth=1.6,n.beginPath(),n.moveTo(13,179),n.lineTo(13,13),n.lineTo(371,13),n.stroke(),n.strokeStyle="rgba(0,0,0,0.35)",n.beginPath(),n.moveTo(371,13),n.lineTo(371,179),n.lineTo(13,179),n.stroke(),n.restore(),be(n,"\u65B0\u6E2F \xB7 2088",384/2,36,{size:26,font:Yt,weight:700,fill:"#effbff",align:"center",spacing:4}),be(n,"NR\xB70824",384/2,116,{size:96,font:mn,weight:800,fill:"#f7fdff",align:"center",spacing:1}),be(n,"NEO RAIN DELIVERY",384/2,168,{size:18,font:At,fill:"#6cecff",align:"center",spacing:2.8});for(let[o,r]of[[26,26],[358,26],[26,166],[358,166]])Dt(n,o,r,3.2,"rgba(190,225,255,0.6)");be(n,"SECTOR 08",40,32,{size:8,fill:"rgba(190,230,255,0.45)",spacing:1.2}),be(n,"NEO RAIN",344,32,{size:8,fill:"rgba(190,230,255,0.45)",align:"right",spacing:1.2}),Ah(n,384,192,{alpha:.055,bands:2,start:.08,gap:.46,span:.13,lean:.16}),Ws(n,384,192,s,{streaks:8,drops:12,alpha:.12,color:"#d6f2ff",edge:.2}),No(n,384,192,s,{count:30,alpha:.08}),n.save();for(let o=0;o<12;o++){n.strokeStyle=`rgba(200,230,255,${s.range(.05,.14)})`,n.lineWidth=.8;let r=s.range(20,364),a=s.range(20,172);n.beginPath(),n.moveTo(r,a),n.lineTo(r+s.range(-24,24),a+s.range(-2,2)),n.stroke()}return n.restore(),Bt(t)}function Su(i=1){let n=Rt(i*733+17),s=Ti[i%Ti.length],o=Ot(256,448),r=o.getContext("2d");r.fillStyle="#040a14",r.fillRect(0,0,256,448),r.save();for(let b=0;b<38;b++)r.fillStyle=`rgba(180,220,255,${n.range(.012,.045)})`,r.fillRect(n.range(0,256),n.range(0,448),n.range(8,42),n.range(.6,1.6));r.restore(),r.strokeStyle="rgba(150,220,255,0.35)",r.lineWidth=6,r.strokeRect(3,3,250,442);let a=r.createLinearGradient(0,0,256,0);a.addColorStop(0,s.c),a.addColorStop(.5,s.a),a.addColorStop(1,s.b),r.fillStyle=a,r.fillRect(14,14,228,58),r.fillStyle="rgba(255,255,255,0.22)",r.fillRect(14,14,228,2.4),r.fillStyle="rgba(3,10,20,0.28)",r.fillRect(14,68,228,4),r.strokeStyle="rgba(4,14,26,0.45)",r.lineWidth=1.6,r.strokeRect(14,14,228,58),r.save(),r.shadowColor=s.a,r.shadowBlur=12,r.fillStyle="rgba(255,255,255,0.5)",r.fillRect(18,22,1.8,42),r.fillRect(236,22,1.8,42),r.restore(),be(r,"COLD DRINKS",256/2,44,{size:25,weight:700,font:mn,fill:s.ink,align:"center",spacing:2.4}),be(r,"AQUA\xB788 / CHILLED",256/2,23,{size:7.5,fill:ue("#03101c",.7),align:"center",spacing:1.8}),Dt(r,22,22,1.8,"rgba(255,255,255,0.45)"),Dt(r,234,22,1.8,"rgba(255,255,255,0.45)"),Dt(r,22,64,1.8,"rgba(255,255,255,0.4)"),Dt(r,234,64,1.8,"rgba(255,255,255,0.4)"),r.save();for(let b of[26,180])for(let v=0;v<3;v++)r.fillStyle="rgba(2,6,12,0.58)",r.fillRect(b,75+v*4,50,2),r.fillStyle="rgba(160,210,250,0.16)",r.fillRect(b,77+v*4,50,.8);r.restore();let c=18,l=86,h=220,f=270,d=r.createLinearGradient(0,l,0,l+f);d.addColorStop(0,"#d9f8ff"),d.addColorStop(.5,"#7ccfee"),d.addColorStop(1,"#163a6a"),r.fillStyle=d,r.fillRect(c,l,h,f);for(let b=0;b<4;b++){let v=l+8+b*(f/4),E=f/4-10;r.fillStyle="rgba(3,8,18,0.55)",r.fillRect(c,v+E,h,5);for(let I=c+6;I<c+h-14;I+=n.range(18,26)){let T=n.range(11,17),A=n.range(E*.42,E*.92),M=v+E-A;r.fillStyle=n.pick([s.a,s.b,s.c,"#ffffff","#ffcc54","#ff555f","#57ffc0"]),ct(r,I,M,T,A,3),r.fill(),r.fillStyle="rgba(255,255,255,0.72)",r.fillRect(I+2,M+A*.2,T-4,Math.max(2,A*.12)),r.fillStyle="rgba(4,10,20,0.44)",r.fillRect(I+2,M+A*.58,T-4,A*.16),r.fillStyle="rgba(255,255,255,0.24)",r.fillRect(I+2,M+1.5,T-4,1.2)}r.fillStyle="rgba(170,220,255,0.18)",r.fillRect(c,v+E,h,1);for(let I=c+10;I<c+h-18;I+=n.range(34,58))r.fillStyle="rgba(244,251,255,0.8)",r.fillRect(I,v+E+1.2,10,4),r.fillStyle="rgba(5,11,22,0.7)",r.fillRect(I+1.5,v+E+2.6,5.4,1);for(let I=1;I<4;I++){let T=c+I*(h/4);r.fillStyle="rgba(3,8,18,0.32)",r.fillRect(T,v,1.5,E+5),r.fillStyle="rgba(170,220,255,0.09)",r.fillRect(T+1.5,v,.8,E+5)}}r.save(),r.beginPath(),r.rect(c,l,h,f),r.clip();for(let b=0;b<34;b++){let v=n.range(c+6,c+h-6),E=n.range(l+6,l+f-10),I=n.range(1,2.7),T=r.createRadialGradient(v-I*.3,E-I*.35,0,v,E,I);if(T.addColorStop(0,"rgba(255,255,255,0.55)"),T.addColorStop(.45,"rgba(190,235,255,0.24)"),T.addColorStop(1,"rgba(190,235,255,0)"),r.fillStyle=T,r.beginPath(),r.arc(v,E,I,0,Math.PI*2),r.fill(),n.chance(.24)){let A=r.createLinearGradient(v,E,v,E+I*7);A.addColorStop(0,"rgba(210,245,255,0.22)"),A.addColorStop(1,"rgba(210,245,255,0)"),r.fillStyle=A,r.fillRect(v-.6,E,1.2,I*7)}}r.restore(),r.save(),r.globalAlpha=.26,r.fillStyle="#ffffff",r.beginPath(),r.moveTo(c+10,l),r.lineTo(c+50,l),r.lineTo(c+10,l+f),r.lineTo(c-16,l+f),r.closePath(),r.fill(),r.beginPath(),r.moveTo(c+80,l),r.lineTo(c+94,l),r.lineTo(c+54,l+f),r.lineTo(c+40,l+f),r.closePath(),r.fill(),r.restore(),r.strokeStyle="#091423",r.lineWidth=8,r.strokeRect(c,l,h,f),r.save(),r.globalCompositeOperation="screen",r.fillStyle="rgba(255,255,255,0.16)",r.fillRect(c+h*.72,l+6,2.4,f-12),r.fillStyle="rgba(255,255,255,0.08)",r.fillRect(c+h*.18,l+6,1.2,f-12),r.restore(),r.strokeStyle="rgba(170,220,255,0.22)",r.lineWidth=1.4,r.strokeRect(c+5,l+5,h-10,f-10),r.fillStyle="rgba(210,245,255,0.16)",r.fillRect(c+6,l+f-6,h-12,1);let u=18,p=368,g=220,m=58,y=r.createLinearGradient(0,p,0,p+m);y.addColorStop(0,"#0a1627"),y.addColorStop(.5,"#07111f"),y.addColorStop(1,"#030912"),r.fillStyle=y,r.fillRect(u,p,g,m),r.strokeStyle="rgba(150,220,255,0.18)",r.lineWidth=1.4,r.strokeRect(u+.5,p+.5,g-1,m-1),r.fillStyle=ue(s.a,.5),r.fillRect(u+2,p+2,g-4,1.4),r.fillStyle=s.a,ct(r,30,380,48,30,4),r.fill(),r.fillStyle="rgba(255,255,255,0.2)",ct(r,32,382,44,4,2),r.fill(),r.fillStyle="rgba(3,10,20,0.35)",r.fillRect(34,390,40,1),r.fillRect(34,394,28,1),r.fillStyle="rgba(255,255,255,0.55)";for(let b=0;b<3;b++)r.fillRect(36+b*10,399,6,4);r.strokeStyle="rgba(255,255,255,0.3)",r.lineWidth=1,ct(r,30.5,380.5,47,29,4),r.stroke(),r.fillStyle=s.b,ct(r,88,380,26,30,4),r.fill(),r.fillStyle="rgba(2,6,12,0.8)",r.fillRect(97,384,8,22),r.fillStyle="rgba(255,255,255,0.25)",r.fillRect(98,385,1.5,20),r.fillStyle="#02060d",ct(r,118,376,34,16,3),r.fill(),r.fillStyle="rgba(190,240,255,0.7)",r.fillRect(122,386,26,2),r.fillStyle="rgba(120,255,190,0.8)",r.beginPath(),r.arc(147,380,1.5,0,Math.PI*2),r.fill(),r.strokeStyle="rgba(160,220,255,0.32)",r.lineWidth=1,ct(r,118.5,376.5,33,15,3),r.stroke(),r.fillStyle="#02060d",r.fillRect(158,376,12,16),r.strokeStyle="rgba(160,220,255,0.3)",r.strokeRect(158.5,376.5,11,15),r.fillStyle="rgba(2,5,10,0.9)",r.fillRect(162.5,378.5,3,7),r.fillStyle="rgba(190,230,255,0.35)",r.fillRect(163.5,378.5,1,7);for(let b=0;b<4;b++){let v=121+b*13;r.fillStyle=b===0?s.a:b===3?s.b:"rgba(40,62,90,0.9)",ct(r,v,401,9,10,2),r.fill(),r.fillStyle="rgba(255,255,255,0.25)",r.fillRect(v+1,402,7,1.5),r.strokeStyle="rgba(160,210,255,0.25)",r.lineWidth=.8,ct(r,v+.4,401.4,8.2,9.2,2),r.stroke()}be(r,"CARD \xB7 COIN \xB7 SELECT",143,420,{size:6.4,fill:"rgba(200,235,255,0.55)",align:"center",spacing:1}),be(r,"24H",226,397,{size:28,weight:700,font:mn,fill:"#f7fdff",align:"right",spacing:2}),Dt(r,23,373,1.7,"rgba(170,208,240,0.45)"),Dt(r,233,373,1.7,"rgba(170,208,240,0.45)"),be(r,"\u96E8\u591C\u8865\u7ED9\u7AD9",256/2,434,{size:14,font:Yt,fill:"rgba(218,246,255,0.65)",align:"center",spacing:3}),yu(r,7,7,242,434,7,{light:"rgba(180,225,255,0.28)",dark:"rgba(0,0,0,0.4)",lineWidth:2});for(let[b,v]of[[11,11],[245,11],[11,437],[245,437]])Dt(r,b,v,2.2,"rgba(170,208,240,0.55)");r.save();for(let b=0;b<10;b++){r.strokeStyle=`rgba(190,225,255,${n.range(.05,.14)})`,r.lineWidth=1,r.beginPath();let v=n.range(10,246),E=448-n.range(8,36);r.moveTo(v,E),r.lineTo(v+n.range(4,20),E+n.range(-2,2)),r.stroke()}return r.restore(),Bt(o)}function _u(){let t=Rt(8824),n=Ot(1024,300),s=n.getContext("2d");s.clearRect(0,0,1024,300),ct(s,10,10,1004,280,20),s.fillStyle="#05142a",s.fill(),wi(s,1024,300,{vertical:[.25,.5,.75],dark:"rgba(0,0,0,0.2)",light:"rgba(255,255,255,0.045)",inset:24}),s.strokeStyle="#3fe4ff",s.lineWidth=8,s.shadowColor="#3fe4ff",s.shadowBlur=18,ct(s,10,10,1004,280,20),s.stroke(),s.shadowBlur=0,s.strokeStyle="rgba(120,231,255,0.35)",s.lineWidth=2,ct(s,26,26,972,248,13),s.stroke(),s.strokeStyle="rgba(190,235,255,0.18)",s.lineWidth=1.4,ct(s,30,30,964,240,11),s.stroke(),s.save(),s.strokeStyle="rgba(120,231,255,0.28)",s.lineWidth=2,s.setLineDash([7,11]),s.beginPath(),s.moveTo(72,210),s.lineTo(790,210),s.stroke(),s.setLineDash([]);for(let[o,r]of[[150,"N1"],[312,"N2"],[474,"N3"],[636,"N4"],[772,"08"]])s.fillStyle="#05142a",s.beginPath(),s.arc(o,210,6.5,0,Math.PI*2),s.fill(),s.strokeStyle="rgba(120,231,255,0.75)",s.lineWidth=2,s.beginPath(),s.arc(o,210,6.5,0,Math.PI*2),s.stroke(),s.fillStyle="rgba(191,238,255,0.55)",s.beginPath(),s.arc(o,210,2.2,0,Math.PI*2),s.fill(),be(s,r,o,193,{size:10,fill:"rgba(191,238,255,0.55)",align:"center",spacing:1.4});s.restore(),be(s,"ROUTE 08 \xB7 NEW HARBOR / CENTRAL",1024*.5,46,{size:12,fill:"rgba(191,238,255,0.5)",align:"center",spacing:2}),be(s,"GRID 19-24",954,46,{size:11,fill:"rgba(191,238,255,0.38)",align:"right",spacing:1.6}),be(s,"\u65B0\u6E2F",72,106,{size:82,font:Yt,weight:700,fill:"#f4fcff",spacing:6}),be(s,"NEW HARBOR",300,82,{size:44,font:mn,weight:700,fill:"#77edff",spacing:4}),be(s,"SECTOR 08  \u2191  CENTRAL",302,132,{size:28,font:At,fill:"#e6f8ff",spacing:2.4}),s.strokeStyle="#f2fcff",s.fillStyle="#f2fcff",s.lineWidth=18,s.lineCap="round",s.lineJoin="round",s.beginPath(),s.moveTo(840,138),s.lineTo(940,138),s.stroke(),s.beginPath(),s.moveTo(900,88),s.lineTo(948,138),s.lineTo(900,188),s.closePath(),s.fill(),s.beginPath(),s.moveTo(856,138),s.lineTo(818,92),s.moveTo(856,138),s.lineTo(818,184),s.stroke(),s.fillStyle="#ffcf5a",s.fillRect(64,226,896,4),s.fillStyle="rgba(255,255,255,0.22)",s.fillRect(64,226,896,1),s.fillStyle="rgba(0,0,0,0.35)",s.fillRect(64,230,896,1.2),be(s,"RAIN CITY EXPRESSWAY  /  KEEP CLEAR  /  24H",70,258,{size:20,fill:"#bfeeff",spacing:3}),be(s,"\u96E8\u591C\u8DEF\u6ED1 \xB7 \u6162\u884C",954,258,{size:20,font:Yt,fill:"#ffd77c",align:"right",spacing:4});for(let[o,r]of[[34,34],[990,34],[34,266],[990,266],[1024*.5,34],[34,300*.5],[990,300*.5]])Dt(s,o,r,3,"rgba(170,215,250,0.65)");return Ah(s,1024,300,{alpha:.05,bands:2,start:.07,gap:.45,span:.1,lean:.06}),Ws(s,1024,300,t,{streaks:14,drops:18,alpha:.14,color:"#bfe8ff",edge:.2}),No(s,1024,300,t,{count:64,alpha:.08}),Bt(n)}function Hr(i="HOLO-WHALE // 00",e="PROJECTION STABLE"){let s=Ot(512,176),o=s.getContext("2d");o.clearRect(0,0,512,176),o.strokeStyle="rgba(90,235,255,0.55)",o.lineWidth=2,o.beginPath(),o.moveTo(10,20),o.lineTo(170,20),o.lineTo(186,36),o.lineTo(186,140),o.lineTo(170,156),o.lineTo(10,156),o.stroke(),o.strokeStyle="rgba(90,235,255,0.26)",o.lineWidth=1.2,o.beginPath(),o.moveTo(17,28),o.lineTo(162,28),o.lineTo(178,44),o.lineTo(178,132),o.lineTo(162,148),o.lineTo(17,148),o.stroke(),o.save(),o.strokeStyle="rgba(90,235,255,0.28)",o.lineWidth=1.4,o.setLineDash([7,10]),o.beginPath(),o.moveTo(198,20),o.lineTo(498,20),o.moveTo(198,156),o.lineTo(498,156),o.stroke(),o.setLineDash([]),o.strokeStyle="rgba(90,235,255,0.55)",o.lineWidth=2,o.beginPath(),o.moveTo(484,20),o.lineTo(500,20),o.lineTo(500,36),o.stroke(),o.beginPath(),o.moveTo(484,156),o.lineTo(500,156),o.lineTo(500,140),o.stroke(),o.restore(),o.save();for(let a=28;a<150;a+=6)o.globalAlpha=.055,o.fillStyle="#59ebff",o.fillRect(200,a,298,1);o.globalAlpha=1;let r=o.createLinearGradient(0,48,0,72);r.addColorStop(0,"rgba(90,235,255,0)"),r.addColorStop(.5,"rgba(90,235,255,0.1)"),r.addColorStop(1,"rgba(90,235,255,0)"),o.fillStyle=r,o.fillRect(200,48,298,24),o.restore(),be(o,"SYS.08",202,34,{size:9,fill:"rgba(180,245,255,0.5)",spacing:1.4}),be(o,"LINK 98.2%",498,38,{size:10,fill:"rgba(180,245,255,0.62)",align:"right",spacing:1.4}),be(o,"SYNC 0.04",498,54,{size:9,fill:"rgba(90,235,255,0.55)",align:"right",spacing:1.4}),be(o,"SIG 88.4",220,104,{size:10,fill:"rgba(180,245,255,0.6)",spacing:1.4}),be(o,"CH 08",463,104,{size:10,fill:"rgba(90,235,255,0.55)",align:"right",spacing:1.4}),o.save(),o.strokeStyle="rgba(90,235,255,0.4)",o.lineWidth=1.4,o.beginPath(),o.arc(474,80,10,0,Math.PI*2),o.stroke(),o.beginPath(),o.moveTo(474,63),o.lineTo(474,97),o.moveTo(457,80),o.lineTo(491,80),o.stroke(),o.fillStyle="rgba(180,245,255,0.7)",o.fillRect(472.5,78.5,3,3),o.restore(),be(o,i,28,66,{size:24,fill:"#bff8ff",spacing:2,glow:"#42e8ff",glowBlur:10}),be(o,e,28,108,{size:15,fill:"rgba(180,245,255,0.8)",spacing:1.8}),be(o,"\u96E8\u591C 08",28,138,{size:15,font:Yt,fill:"#59eaff",spacing:3}),o.fillStyle="rgba(90,235,255,0.8)";for(let a=0;a<14;a++)o.fillRect(220+a*18,120,9,8+a%4*4);o.fillStyle="rgba(90,235,255,0.35)";for(let a=0;a<14;a++)o.fillRect(220+a*18,144,9,1.2);o.fillStyle="rgba(90,235,255,0.16)",o.fillRect(220,112,243,1),o.fillStyle="rgba(90,235,255,0.3)";for(let a=44;a<=140;a+=16)o.fillRect(20,a,4,1.2);return Bt(s)}var wh,mn,Yt,At,uu,Ti,pu,Rx,mu,ou,au,lu,zr=pt(()=>{Et();Di();wh=8;mn='"Bahnschrift SemiCondensed", "Bahnschrift", "Arial Narrow", "Segoe UI", sans-serif',Yt='"Microsoft YaHei", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif',At='"Cascadia Code", "Consolas", "SFMono-Regular", monospace',uu='"Georgia", "Times New Roman", serif',Ti=[{a:"#2fe7ff",b:"#ff3fc8",c:"#6c5cff",d:"#ffe36a",ink:"#041023"},{a:"#ff3fc8",b:"#ffb24a",c:"#7650ff",d:"#72f4ff",ink:"#16061a"},{a:"#7a6cff",b:"#2fe7ff",c:"#ff43c8",d:"#f9fbff",ink:"#060b22"},{a:"#ffb24a",b:"#ff3d62",c:"#6d58ff",d:"#62e9ff",ink:"#180a08"},{a:"#4fffc2",b:"#2e8dff",c:"#8f65ff",d:"#ff62cc",ink:"#031216"},{a:"#ff6a36",b:"#ff3fc8",c:"#6d4dff",d:"#8ff2ff",ink:"#19070b"},{a:"#ffde5c",b:"#ff4d9f",c:"#664cff",d:"#70f0ff",ink:"#150f04"},{a:"#35f0ff",b:"#ff6bce",c:"#5060ff",d:"#fff4c2",ink:"#031124"}],pu=["\u9713\u8679","\u96E8\u591C","\u672A\u6765","\u591C\u57CE","\u6D6E\u5149","\u4E0D\u591C","\u65B0\u6E2F","\u5E7B\u5883","\u96F6\u53F7\u533A","\u7535\u5B50\u68A6","\u96E8\u90FD","\u65E0\u7720"],Rx=[["CYBER","NIGHTS"],["NEON","DISTRICT"],["AFTER","DARK"],["SYNTH","WAVE"],["NEW","TOKYO"],["ENDLESS","RAIN"],["DREAM","STATE"],["SIGNAL","LOST"]],mu=["\u96E8","\u591C","\u9713","\u68A6","\u7535","\u57CE","\u5149","\u672A","\u6765","\u96F6","\u5E7B","\u6E2F"],ou=["\u9713\u8679\u4FBF\u5229\u5E97","\u6DF1\u591C\u62C9\u9762","\u672A\u6765\u7535\u5B50","\u591C\u884C\u5531\u7247","24H \u836F\u5C40","\u96F6\u53F7\u9152\u5427","\u96E8\u90FD\u4E66\u5E97","\u5E7B\u5149\u5F71\u50CF","\u65B0\u6E2F\u8336\u5BA4","\u6781\u5149\u7F51\u5496"],au=["NEON MART","MIDNIGHT RAMEN","FUTURE TECH","NIGHT RECORDS","24H PHARMACY","ZERO BAR","RAIN BOOKS","HALO CINEMA","HARBOR TEA","AURORA NET"];lu=[{bg:"#050a14",frame:"#0b1426",off:"#091322",lit:["#a9e8ff","#7cd8ff","#e9f8ff","#3389b8","#637fd0"],p:.3},{bg:"#060912",frame:"#111629",off:"#0b101e",lit:["#ffe2a8","#ffc478","#fff6df","#ff9b52","#7dbaff"],p:.28},{bg:"#070813",frame:"#16112a",off:"#0d0c1b",lit:["#ff86dc","#ffb1ee","#cf9cff","#8d70ff","#72e5ff"],p:.27},{bg:"#050b15",frame:"#0d1b2d",off:"#081322",lit:["#60f0ff","#a9f8ff","#3ac9ff","#d6fbff","#ff86df"],p:.34},{bg:"#060813",frame:"#10182a",off:"#0c1120",lit:["#f9fbff","#b5d9ff","#ffd28a","#ff6acb","#50e4ff","#9a7bff"],p:.4},{bg:"#04080f",frame:"#0a1220",off:"#070e19",lit:["#6bdfff","#2c7cff","#c5f2ff","#ff6fd0"],p:.18},{bg:"#050912",frame:"#101a2c",off:"#0a1422",lit:["#cdf3ff","#76d5ff","#f4fcff","#3f9ad6"],p:.46},{bg:"#070812",frame:"#150f27",off:"#0c0a18",lit:["#ff74d9","#ff4fc5","#e1a8ff","#9c7bff","#ffd2f3"],p:.33}]});function _n(i,e=2.2){let t=`${i}:${e}`;return Ph.has(t)||Ph.set(t,St(i,e)),Ph.get(t)}function Hh(i,e){let t=`${i}:${e}`;return Ih.has(t)||Ih.set(t,bu(i,e)),Ih.get(t)}function Ux(){if(!Cl.length){for(let i=0;i<Cu;i++){let e=vu(i),t=new It({map:e,emissiveMap:e,emissive:new De(16777215),emissiveIntensity:.86,color:new De(8096168),roughness:.52,metalness:.35,fog:!0});Cl.push(t)}Pu=gt(395796,{roughness:.58,metalness:.48}),Ri=gt(659744,{roughness:.45,metalness:.55}),Lh=gt(725794,{roughness:.62,metalness:.28}),it=gt(857121,{roughness:.34,metalness:.82}),Me=gt(1713463,{roughness:.3,metalness:.88}),gs=gt(264209,{roughness:.6,metalness:.45}),Pl=St(16722495,4.5),Iu=gt(1976893,{roughness:.32,metalness:.86}),Uo=gt(1054501,{roughness:.36,metalness:.4,map:xu()}),Uo.map.anisotropy=8,kt=gt(1055533,{roughness:.38,metalness:.66}),gn=gt(462104,{roughness:.42,metalness:.72}),qt=gt(264207,{roughness:.82,metalness:.22}),Du=new It({color:11131135,roughness:.16,metalness:.08,transparent:!0,opacity:.24,depthWrite:!1,side:xt,fog:!0}),Nh=gt(663608,{roughness:.12,metalness:.6,emissive:666698,emissiveIntensity:.45}),Lu=gt(6968096,{roughness:.74,metalness:.16}),Nu=gt(726824,{roughness:.32,metalness:.65})}}function Lt(i,e,t=0,n=0,s=0){let o=new X(i,e);return o.position.set(t,n,s),o}function mt(i,e,t,n,s=0,o=0,r=0){return Lt(new ve(i,e,t),n,s,o,r)}function Ai(){let i=new Map,e=(s,o,r)=>{let a=s;if(a.index){let l=a.toNonIndexed();a.dispose(),a=l}r&&a.applyMatrix4(r);let c=i.get(o);c||(c=[],i.set(o,c)),c.push(a)},t=(s,o,r,a,c,l)=>new $e().compose(new R(s,o,r),new En().setFromEuler(new Vn(a,c,l)),new R(1,1,1)),n=(s,o,r=0,a=0,c=0,l=0,h=0,f=0)=>{e(s,o,t(r,a,c,l,h,f))};return{add:n,addTransformed(s,o,r){e(s,o,r)},box(s,o,r,a,c=0,l=0,h=0,f=0,d=0,u=0){n(new ve(o,r,a),s,c,l,h,f,d,u)},rounded(s,o,r,a,c,l=0,h=0,f=0,d=0,u=0,p=0,g=1){n(new Ie(o,r,a,g,c),s,l,h,f,d,u,p)},cylinder(s,o,r,a,c,l=0,h=0,f=0,d=0,u=0,p=0){n(new ke(o,r,a,c),s,l,h,f,d,u,p)},beam(s,o,r,a,c=a){let l=r[0]-o[0],h=r[1]-o[1],f=r[2]-o[2],d=Math.hypot(l,h,f);if(d<.001)return;let u=new En().setFromUnitVectors(new R(1,0,0),new R(l/d,h/d,f/d)),p=new $e().compose(new R((o[0]+r[0])/2,(o[1]+r[1])/2,(o[2]+r[2])/2),u,new R(1,1,1));e(new ve(d,c,a),s,p)},flush(s,o){for(let[r,a]of i){let c;if(a.length===1)c=a[0];else{c=pn(a,!1);for(let h of a)h.dispose()}if(!c)continue;let l=new X(c,r);l.name=o,s.add(l)}i.clear()}}}function Tu(i,e,t){let n=i.attributes.uv;for(let s=0;s<n.count;s++)n.setXY(s,n.getX(s)*e,n.getY(s)*t);n.needsUpdate=!0}function Hx(i,e,t,n,s=2.55,o=3.25,r=0){let a=Math.max(2,Math.round(e/s)),c=Math.max(2,Math.round(n/s)),l=Math.max(2,Math.round(t/o)),h=i.attributes.uv,f=[[c/16,l/16],[c/16,l/16],[1,1],[1,1],[a/16,l/16],[a/16,l/16]];for(let d=0;d<6;d++){let[u,p]=f[d];for(let g=0;g<4;g++){let m=d*4+g,y=h.getX(m)*u+r,b=h.getY(m)*p+(d===4||d===5?r*.37:0);h.setXY(m,y,b)}}h.needsUpdate=!0}function en(i,e){let{kind:t="target",seed:n=1,height:s=10,width:o,x:r=0,y:a=10,z:c=0,rotY:l=0,intensity:h=1.85,additive:f,backing:d=!0,frame:u=!1,flicker:p=.16,scan:g=.2,frameColor:m,opacity:y=1,renderOrder:b=0}=e,v=Hh(t,n),E=Ti[(n+3)%Ti.length],I=o??s*v.aspect,T=f??v.additive,A=Fs(v.texture,{intensity:h,additive:T,opacity:y,flicker:p,scan:g,seed:n*3.77+1.13,renderOrder:b}),M=new Qe;M.name=e.name??`sign-${t}-${n}`,M.position.set(r,a,c),M.rotation.y=l,i.add(M);let U=Ai();if(!T&&d){let S=Lt(new Ie(I+.36,s+.36,.2,1,.055),gs,0,0,-.11);if(S.name="sign-backing",M.add(S),u){let N=mt(I+.2,.12,.34,gs,0,-s/2-.15,-.02);M.add(N)}}let x=Lt(new tt(I,s),A,0,0,.035);if(x.name="sign-face",x.renderOrder=b,M.add(x),u&&!T){let S=m??E.a,N=_n(S,1.6),z=.11;M.add(mt(I+.44,z,.12,N,0,s/2+.16,.03)),M.add(mt(I+.44,z,.12,N,0,-s/2-.16,.03)),M.add(mt(z,s+.44,.12,N,-I/2-.16,0,.03)),M.add(mt(z,s+.44,.12,N,I/2+.16,0,.03))}if(T)for(let S of[-1,1])U.box(Me,.05,.14,.05,S*I*.28,s/2+.07,-.02),U.box(Me,.05,.14,.05,S*I*.28,-s/2-.07,-.02),U.box(Me,.08,.03,.05,S*(I/2+.02),s/2-.02,-.02),U.box(Me,.08,.03,.05,S*(I/2+.02),-s/2+.02,-.02);else{let N=d?-.015:-.035;U.box(gn,I+.34,.13,.16,0,s/2+.085,N),U.box(gn,I+.34,.13,.16,0,-s/2-.085,N),U.box(gn,.13,s+.34,.16,-I/2-.085,0,N),U.box(gn,.13,s+.34,.16,I/2+.085,0,N);for(let z of[-1,1])for(let B of[-1,1])U.cylinder(Me,.045,.045,.055,6,z*(I/2+.085),B*(s/2+.085),N+.08,Math.PI/2,0,0);if(d){U.rounded(gn,I*.52,Math.max(.4,s*.42),.05,.02,0,0,-.235);for(let z of[-1,1])for(let B of[-1,1])U.cylinder(Me,.028,.028,.03,6,z*I*.22,B*s*.17,-.262,Math.PI/2,0,0);U.box(it,I*.62,.11,.28,0,s*.28,-.35),U.box(it,I*.62,.11,.28,0,-s*.28,-.35),U.box(it,.12,s*.52,.18,0,0,-.3),U.box(qt,.24,.34,.12,I*.34,-s*.34,-.26),U.box(gn,.04,Math.max(.4,s*.24),.04,I*.34,-s*.2,-.225)}}return U.flush(M,T?"sign-hanger":"sign-housing"),M}function zx(i,e,t=!0){let{w:n,d:s,h:o,roof:r="block"}=e,a=o+.34;if(r==="flat")return;let c=r==="spire"?n*.28:n*.38,l=r==="spire"?s*.28:s*.38,h=r==="spire"?2.6:3.2,f=Lt(new Ie(c,h,l,1,.09),Pu,0,a+h/2,0);i.add(f);let d=a+h;if(i.add(Lt(new Ie(c+.32,.16,l+.32,1,.045),Ri,0,d+.08,0)),e.roofNeon!==!1){let p=_n(e.neon||fe.cyan,1.5);i.add(mt(c+.18,.1,.12,p,0,d-.2,l/2+.065))}let u=d+.16;if(r==="antenna"||r==="spire"){let p=e.mastHeight??(r==="spire"?12+e.seed%7*1.7:7+e.seed%5*1.6);i.add(Lt(new ke(.28,.34,.36,8),Me,0,u+.18,0)),i.add(Lt(new ke(.15,.22,.5,8),it,0,u+.6,0));let g=mt(.18,p,.18,it,0,u+p/2,0);if(i.add(g),r==="spire"){let y=Lt(new ei(.55,4.2,4,1),it,0,u+2.1,0);y.rotation.y=Math.PI/4,i.add(y)}u+=p,i.add(Lt(new ke(.12,.2,.3,8),Me,0,u-.1,0));let m=Lt(new at(.17,8,8),Pl,0,u+.1,0);if(i.add(m),t&&e.glowBeacon){let y=an(16724807,3.2,.7);y.position.set(0,u+.1,0),i.add(y)}}}function Ox(i,e,t={}){let{w:n,d:s,h:o}=e,r=t.main??e.neon??fe.cyan,a=t.accent??e.accent??fe.pink,c=Il(e),l=_n(r,2),h=_n(a,1.8);i.add(mt(.2,o*.82,.13,l,-n*.42,o*.5,s/2+.08)),i.add(mt(.2,o*.55,.13,h,n*.42,o*.36,s/2+.08)),i.add(mt(.13,o*.88,.2,l,c*(n/2+.07),o*.5,s*.38)),i.add(mt(n*.6,.13,.16,h,0,o-.65,s/2+.09))}function Il(i){return i.side??(i.x<0?1:-1)}function Bx(i){return i.style==="far"?0:i.style==="back"?1:2}function wu(i,{face:e,side:t,w:n,d:s,u:o,y:r,scale:a=1}){let c=1*a,l=.72*a,h=.4*a,f=.02;if(e==="side"){let d=t*(n/2+h/2+f),u=t*(n/2+h+f);i.rounded(Me,h,l,c,.06*a,d,r,o),i.cylinder(qt,.21*a,.21*a,.05,12,u,r+.06*a,o,0,0,Math.PI/2),i.cylinder(Me,.07*a,.07*a,.07,8,u,r+.06*a,o,0,0,Math.PI/2);for(let p=0;p<4;p++)i.box(qt,.04,.028*a,c*.78,u,r-.17*a+p*.1*a,o);i.box(it,h+.14,.05,c*.86,t*(n/2+h/2+.05),r-l/2-.06,o),i.box(it,.07,.3,.07,t*(n/2+h*.78),r-l/2-.16,o-c*.32),i.box(it,.07,.3,.07,t*(n/2+h*.78),r-l/2-.16,o+c*.32)}else{let d=s/2+h/2+f,u=s/2+h+f;i.rounded(Me,c,l,h,.06*a,o,r,d),i.cylinder(qt,.21*a,.21*a,.05,12,o,r+.06*a,u,Math.PI/2,0,0),i.cylinder(Me,.07*a,.07*a,.07,8,o,r+.06*a,u,Math.PI/2,0,0);for(let p=0;p<4;p++)i.box(qt,c*.78,.028*a,.04,o,r-.17*a+p*.1*a,u);i.box(it,c*.86,.05,h+.14,o,r-l/2-.06,s/2+h/2+.05),i.box(it,.07,.3,.07,o-c*.32,r-l/2-.16,s/2+h*.78),i.box(it,.07,.3,.07,o+c*.32,r-l/2-.16,s/2+h*.78)}}function Ru(i,{face:e,side:t,w:n,d:s,u:o,y:r,scale:a=1}){let c=.95*a,l=1*a,h=.07*a;if(e==="side"){i.box(gn,h,l,c,t*(n/2+h/2+.01),r,o);let f=t*(n/2+h+.02);for(let d=0;d<5;d++)i.box(qt,.05*a,.09*a,c*.86,f,r-l*.32+d*l*.16,o)}else{i.box(gn,c,l,h,o,r,s/2+h/2+.01);let f=s/2+h+.02;for(let d=0;d<5;d++)i.box(qt,c*.86,.09*a,.05*a,o,r-l*.32+d*l*.16,f)}}function Dh(i,{face:e,side:t,w:n,d:s,u:o,yBottom:r,yTop:a}){let c=a-r;if(c<1.4)return;let l=.06;if(e==="side"){let h=t*(n/2+.06);i.cylinder(it,l,l,c,6,h,(r+a)/2,o);for(let f=r+1;f<a-.5;f+=4.2)i.box(Me,.16,.06,.17,t*(n/2+.035),f,o);i.box(it,.22,.16,.22,t*(n/2+.1),r+.06,o)}else{let h=s/2+.06;i.cylinder(it,l,l,c,6,o,(r+a)/2,h);for(let f=r+1;f<a-.5;f+=4.2)i.box(Me,.17,.06,.16,o,f,s/2+.035);i.box(it,.22,.16,.22,o,r+.06,s/2+.1)}}function kx(i,e,t,n){if(t<=0)return;let{w:s,d:o,h:r,seed:a=1}=e,c=e.cap===!1?r:r+.34,l=e.towerTier===!0,h=n.sign(),f=n.sign(),d=s/2-1.9,u=o/2-1.9,p={x:h*(l?d:s*.32),z:f*(l?u:o*.3)},g={x:-h*(l?d:s*.26),z:-f*(l?u:o*.25)},m={x:-h*(l?d:s*.3),z:f*(l?u:o*.28)},y=Math.min(1.7,Math.max(.95,s*.09)),b=Math.min(1.35,Math.max(.85,o*.085));i.rounded(Me,y,.8,b,.07,p.x,c+.4,p.z),i.cylinder(qt,Math.min(y,b)*.28,Math.min(y,b)*.28,.06,12,p.x,c+.83,p.z),i.cylinder(Me,Math.min(y,b)*.11,Math.min(y,b)*.11,.08,8,p.x,c+.84,p.z);for(let v=0;v<2;v++)i.box(qt,y*.72,.06,.04,p.x,c+.2+v*.14,p.z+f*(b/2+.026));if(i.rounded(kt,y*.72,.62,b*.8,.055,g.x,c+.31,g.z),i.cylinder(it,.07,.09,1,6,m.x,c+.5,m.z),i.cylinder(Me,.13,.13,.07,8,m.x,c+1.04,m.z),t>=2){i.cylinder(it,.055,.075,.8,6,m.x+.36,c+.4,m.z-.3),i.cylinder(Me,.105,.105,.06,8,m.x+.36,c+.83,m.z-.3);let v=g.x+h*.45,E=g.z-f*.42,I=2+a%3*.35;if(i.box(Me,.07,I,.07,v,c+I/2,E),i.box(Me,.62,.045,.045,v,c+I*.82,E),i.box(Me,.045,.045,.44,v,c+I*.7,E),r>50){let T=h*(s/2-.85),A=-f*(o/2-.85);i.cylinder(Me,.055,.075,.8,6,T,c+.4,A),i.add(new at(.14,8,8),Pl,T,c+.86,A)}}}function Fx(i,e){let t=Bx(e),{w:n,d:s,h:o,seed:r=1,bay:a=2.55,floor:c=3.25,plinth:l=!0}=e,h=Il(e),f=e.hasShops===!0,d=Rt((r+5)*7919+17),u=Ai(),p=e.cap===!1?o:o+.34,g=Math.max(2,Math.round(o/c)),m=o/g;if(l&&t>0?(u.rounded(Ri,n+.72,.2,s+.72,.055,0,.1,0),u.rounded(Ri,n+.64,.14,s+.64,.045,0,.72,0)):t>0&&(e.towerTier||e.style!=="far")&&u.rounded(kt,n+.36,.24,s+.36,.06,0,.12,0),t>0){let A=l?.74:.28,M=o-.35,U=M-A;if(U>1)for(let x of[-1,1])for(let S of[-1,1])u.rounded(kt,.34,U,.34,.055,x*(n/2-.04),(A+M)/2,S*(s/2-.04))}if(t===0){let A=o-.55;u.box(kt,n+.24,.14,.14,0,A,s/2+.07),u.box(kt,n+.24,.14,.14,0,A,-s/2-.07),u.box(kt,.14,.14,s+.24,n/2+.07,A,0),u.box(kt,.14,.14,s+.24,-n/2-.07,A,0)}else{let A=t===2?2:4;for(let M=A;M<g;M+=A){let U=m*M;U>o-1.2||(u.box(kt,n+.12,.11,.12,0,U,s/2+.055),u.box(kt,n+.12,.11,.12,0,U,-s/2-.055),u.box(kt,.12,.11,s+.12,n/2+.055,U,0),u.box(kt,.12,.11,s+.12,-n/2-.055,U,0))}u.rounded(kt,n+.68,.2,s+.68,.05,0,o-.12,0)}let y=f?6.05:1.2,v=o-1.05-y;if(t>=1&&v>1.2){let A=t===2?1:2,M=Math.max(2,Math.round(s/a)),U=Math.max(2,Math.round(n/a));for(let x=A;x<M;x+=A){let S=-s/2+x*s/M;u.box(kt,.1,v,.09,h*(n/2+.045),y+v/2,S)}for(let x=A;x<U;x+=A){let S=-n/2+x*n/U;u.box(kt,.09,v,.1,S,y+v/2,s/2+.045)}}if(t>=1&&!e.towerTier&&o>10){let M=.92+d.range(-.05,.08),U=d.sign()*s*.3,x=d.sign()*n*.3;wu(u,{face:"side",side:h,w:n,d:s,u:U,y:6.45,scale:M}),wu(u,{face:"front",side:h,w:n,d:s,u:x,y:6.45,scale:M}),Ru(u,{face:"side",side:h,w:n,d:s,u:-U*.9,y:6.45,scale:.92}),t===2&&Ru(u,{face:"front",side:h,w:n,d:s,u:-x*.9,y:6.45,scale:.92});let S=l?.78:.3,N=o-.65;Dh(u,{face:"side",side:h,w:n,d:s,u:U>0?s/2-.9:-(s/2-.9),yBottom:S,yTop:N}),t===2&&(Dh(u,{face:"side",side:h,w:n,d:s,u:U>0?-(s/2-.9):s/2-.9,yBottom:S,yTop:N}),Dh(u,{face:"front",side:h,w:n,d:s,u:x>0?-(n/2-.9):n/2-.9,yBottom:S,yTop:N}))}let E=t===0?.3:.55,I=t===0?.16:.2,T=p+E/2;if(u.box(kt,n+.44,E,I,0,T,s/2+.02),u.box(kt,n+.44,E,I,0,T,-s/2-.02),u.box(kt,I,E,s+.44,n/2+.02,T,0),u.box(kt,I,E,s+.44,-n/2-.02,T,0),t>=1){let A=p+E+.03;u.box(Me,n+.52,.06,.28,0,A,s/2+.02),u.box(Me,n+.52,.06,.28,0,A,-s/2-.02),u.box(Me,.28,.06,s+.52,n/2+.02,A,0),u.box(Me,.28,.06,s+.52,-n/2-.02,A,0)}if(t>=2)for(let A of[-1,1])for(let M of[-1,1])u.rounded(Me,.34,.72,.34,.04,A*(n/2+.02),p+.36,M*(s/2+.02));kx(u,e,t,d),u.flush(i,"building-detail")}function Gx(i,e){let{w:t,d:n,h:s}=e;if(s<14)return;let o=Il(e),r=6.2,a=s-.9;if(a-r<3)return;let c=[];i.traverse(E=>{if(!E.isGroup)return;let I=E.children.find(A=>A.name==="sign-face");if(!I||!I.geometry?.parameters)return;let T=I.geometry.parameters;c.push({x:E.position.x,y:E.position.y,z:E.position.z,rotY:E.rotation.y,halfW:(T.width??0)/2,halfH:(T.height??0)/2})});let l=.62,h=(E,I)=>c.some(T=>{if(Math.abs(T.rotY)>.5!==E||T.y+T.halfH<r||T.y-T.halfH>a)return!1;let M=E?T.z:T.x,U=T.halfW;return I+l>M-U-.15&&I-l<M+U+.15}),f=n/2-.62,d=t/2-.62,u=null,p=0;for(let E of[!0,!1]){let I=E?[f,-f]:[d,-d];for(let T of I)if(!h(E,T)){u=E?"side":"front",p=T;break}if(u)break}if(!u)return;let g=Ai(),m=Rt((e.seed+31)*277+5),y=o*(t/2+.09),b=n/2+.09,v=.27;if(u==="side"){let E=y;g.box(Me,.06,a-r,.06,E,(r+a)/2,p-v),g.box(Me,.06,a-r,.06,E,(r+a)/2,p+v);for(let T=r+.32;T<a-.1;T+=.58)g.box(Me,.045,.045,v*2+.06,E,T,p);for(let T=r+2.4;T<a-1.2;T+=5.8)g.box(it,.28,.06,.08,o*(t/2+.05),T,p-v-.02),g.box(it,.28,.06,.08,o*(t/2+.05),T,p+v+.02);let I=[r+.02,a-2.2];for(let T of I)T<r||T>a-.4||(g.rounded(Me,1,.1,1.3,.035,o*(t/2+.5),T,p),g.box(Me,.05,.85,.05,o*(t/2+.95),T+.47,p-.58),g.box(Me,.05,.85,.05,o*(t/2+.95),T+.47,p+.58),g.box(Me,.05,.85,.05,o*(t/2+.06),T+.47,p-.58),g.box(Me,.05,.85,.05,o*(t/2+.06),T+.47,p+.58),g.box(Me,.05,.05,1.2,o*(t/2+.95),T+.9,p),g.box(Me,.95,.05,.05,o*(t/2+.5),T+.9,p-.58),g.box(Me,.95,.05,.05,o*(t/2+.5),T+.9,p+.58))}else{let E=b;g.box(Me,.06,a-r,.06,p-v,(r+a)/2,E),g.box(Me,.06,a-r,.06,p+v,(r+a)/2,E);for(let T=r+.32;T<a-.1;T+=.58)g.box(Me,v*2+.06,.045,.045,p,T,E);for(let T=r+2.4;T<a-1.2;T+=5.8)g.box(it,.08,.06,.28,p-v-.02,T,n/2+.05),g.box(it,.08,.06,.28,p+v+.02,T,n/2+.05);let I=[r+.02,a-2.2];for(let T of I)T<r||T>a-.4||(g.rounded(Me,1.3,.1,1,.035,p,T,n/2+.5),g.box(Me,.05,.85,.05,p-.58,T+.47,n/2+.95),g.box(Me,.05,.85,.05,p+.58,T+.47,n/2+.95),g.box(Me,.05,.85,.05,p-.58,T+.47,n/2+.06),g.box(Me,.05,.85,.05,p+.58,T+.47,n/2+.06),g.box(Me,1.2,.05,.05,p,T+.9,n/2+.95),g.box(Me,.05,.05,.95,p-.58,T+.9,n/2+.5),g.box(Me,.05,.05,.95,p+.58,T+.9,n/2+.5))}g.flush(i,"building-access")}function zh(i,e){let{x:t,z:n,w:s,d:o,h:r,baseY:a=0,facade:c=0,bay:l=2.55,floor:h=3.25,uvOffset:f=0,neon:d=fe.cyan,accent:u=fe.pink,plinth:p=!0,cap:g=!0}=e,m=new Qe;m.position.set(t,a,n),i.add(m),Uh.push({minX:t-s/2-1.1,maxX:t+s/2+1.1,minZ:n-o/2-1.1,maxZ:n+o/2+1.1,top:a+r+8.5});let y=new ve(s,r,o);Hx(y,s,r,o,l,h,f%1);let b=Cl[Math.abs(c)%Cu],v=Lt(y,b,0,r/2,0);if(v.name="building-body",m.add(v),g){let E=mt(s+.42,.34,o+.42,Ri,0,r+.17,0);E.name="roof-cap",m.add(E)}if(p){let E=mt(s+.5,.72,o+.5,Ri,0,.36,0);E.name="plinth",m.add(E)}return e.roof!=="flat"&&zx(m,{...e,neon:d,w:s,d:o,h:r}),e.trim!==!1&&a===0&&Ox(m,{...e,neon:d,accent:u},e.trimColors),Fx(m,{...e,neon:d,accent:u}),m}function Vx(i,e,t){let n=e.x<0,s=n?e.w/2+.11:-e.w/2-.11,o=n?Math.PI/2:-Math.PI/2,r=n?1:-1,a=Math.min(5.2,(e.d-1.5)/4),c=a*2,h=(c+.55)/2,f=Ai(),d=40/1024,u=1-40/1024,p=1-448/512,g=1-104/512,m=.61,y=.61+116/1024,b=.61+116*.78/1024,v=1-138/512,E=1-(104+344*.54+12)/512;for(let I=0;I<2;I++){let A=(I===0?-1:1)*h,M=t+I*3,U=Mu(M),x=Ti[M%Ti.length],S=new bt({map:U.texture,color:new De(.95,.95,.95),toneMapped:!1,side:xt,fog:!0}),N=Lt(new tt(c,a),S,s,.18+a/2,A);N.name=`shopfront-${M}`,N.rotation.y=o,i.add(N);let z=.18+a+.16,B=mt(.98,.13,c+.1,it,s+r*.42,z,A);B.name="shop-awning",i.add(B);let C=_n(I===0?x.a:x.b,1.8),L=mt(.08,.06,c*.9,C,s+r*.92,z-.1,A);L.name="shop-awning-light",i.add(L);let H=ce=>A+(n?-1:1)*(ce-.5)*c,O=ce=>.18+ce*a,Y=s+r*.045;f.rounded(gs,.14,a+.22,c+.16,.04,s-r*.08,.18+a/2,A),f.box(gn,.1,a+.06,.07,Y,.18+a/2,H(-.01)),f.box(gn,.1,a+.06,.07,Y,.18+a/2,H(1.01)),f.box(kt,.13,.1,c+.18,s+r*.05,.18+a+.04,A);let F=(g-p)*a,se=(u-d)*c;for(let ce of[d,u])f.box(gn,.1,F,.065,s+r*.055,O((p+g)/2),H(ce));f.box(gn,.1,.075,se,s+r*.055,O(g),A),f.box(kt,.16,.1,se+.26,s+r*.065,O(p),A),f.box(Ri,.08,.1,c+.1,s+r*.035,.23,A),f.rounded(kt,.5,.08,c+.24,.03,s+r*.27,.16,A);let G=H(m),ae=H(y),q=O(p),j=O(v),de=(G+ae)/2,Q=Math.abs(ae-G);for(let ce of[G,ae])f.box(gn,.11,j-q,.075,s+r*.055,(q+j)/2,ce);f.box(gn,.11,.08,Q,s+r*.055,j,de),f.box(kt,.12,.06,Q+.12,s+r*.07,q,de);let we=O(E),oe=H(b);f.rounded(Me,.075,.34,.05,.02,s+r*.075,we,oe),f.box(Me,.06,.04,.05,s+r*.045,we-.12,oe),f.box(Me,.06,.04,.05,s+r*.045,we+.12,oe),f.box(it,.14,.22,c*.92,s+r*.83,z-.11,A),f.box(Me,.05,.05,c+.12,s+r*.42,z+.07,A);for(let ce of[-.38,-.19,0,.19,.38])f.box(it,.9,.05,.06,s+r*.42,z-.095,A+ce*c);for(let ce of[-.42,.42]){let me=A+ce*c;f.beam(it,[s+r*.03,z-.78,me],[s+r*.85,z-.08,me],.055,.055),f.box(Me,.12,.2,.15,s+r*.04,z-.8,me)}if(I===0){let ce=Lt(new tt(5.2,c*2.15),new bt({map:ps(),color:new De(x.a),transparent:!0,opacity:.22,blending:Mn,depthWrite:!1,toneMapped:!1,side:xt}),s+r*2.6,.186,0);ce.rotation.x=-Math.PI/2,ce.name="shop-light-pool",ce.layers.set(1),ce.userData.noBounds=!0,i.add(ce)}}f.box(kt,.22,a+.28,.34,s-r*.015,.16+a/2,0),f.box(Me,.06,a+.2,.08,s+r*.1,.16+a/2,0),f.flush(i,"shop-detail")}function Ue(i,e,t,n,s,o,r,a={}){return{kind:i,seed:e,height:t,x:n,y:s,z:o,rotY:r,...a}}function Xx(i,e){let t=e.seed,n=e.x<0?e.w/2+.14:-e.w/2-.14,s=e.x<0?Math.PI/2:-Math.PI/2,o=e.d/2+.14,r=a=>en(i,a);switch(Vx(i,e,t*10+1),e.id){case"L0":{r(Ue("target",t+21,9,n,27.2,2.4,s,{frame:!0,frameColor:fe.cyan})),r(Ue("vertical",t+22,13,n,14.2,-5.7,s)),r(Ue("glyphTile",t+23,5.2,n,35.1,4.4,s)),r(Ue("wide",t+24,3.6,-8,33.2,o+.25,0,{intensity:1.65})),r(Ue("glyph",t+25,7.4,n,31.5,-6.25,s,{intensity:2,additive:!0}));break}case"L1":{r(Ue("diamond",t+20,10.5,n,33.5,.5,s,{frame:!0,frameColor:fe.pink})),r(Ue("wide",t+22,4.6,n,24.2,-2.2,s)),r(Ue("glyphVertical",t+24,12,n,14.2,7,s,{additive:!0,intensity:2})),r(Ue("wide",t+26,4,2,38.5,o+.1,0));break}case"L2":{r(Ue("target",t+20,14,n,47.5,2,s,{frame:!0,frameColor:fe.cyan})),r(Ue("vertical",t+22,20,n,25.5,-.8,s)),r(Ue("glyphTile",t+24,7.8,n,60.5,3.4,s)),r(Ue("wide",t+26,5.2,1,53.5,o+.12,0,{intensity:1.8})),r(Ue("glyph",t+27,9,7.5,33.5,o+.4,0,{additive:!0}));break}case"L3":{r(Ue("diamond",t+20,12.5,n,33.5,.5,s,{frame:!0,frameColor:fe.cyan})),r(Ue("wide",t+22,4.7,n,22.4,-2,s)),r(Ue("glyphTile",t+24,6,n,44,2.4,s)),r(Ue("wide",t+26,4.2,-5,40.5,o+.1,0));break}case"L4":{r(Ue("verticalNeon",t+20,22,n,54,0,s,{additive:!0,intensity:2.1})),r(Ue("target",t+22,12,n,29,0,s,{frame:!0})),r(Ue("wide",t+24,5.4,1,70,o+.12,0)),r(Ue("glyphTile",t+26,7,8,50,o+.16,0));break}case"L5":{r(Ue("target",t+20,10.5,n,39,-7,s)),r(Ue("vertical",t+22,16,n,21,0,s)),r(Ue("glyphVertical",t+24,13,n,44,6.3,s,{additive:!0})),r(Ue("wide",t+26,4.2,-2,51.5,o+.1,0));break}case"L6":{r(Ue("diamond",t+20,10.5,n,51,0,s)),r(Ue("verticalNeon",t+22,17,n,31,0,s,{additive:!0})),r(Ue("wide",t+24,5,0,63,o+.12,0));break}case"R0":{r(Ue("vertical",t+21,17,n,26.8,.4,s,{frame:!0,frameColor:fe.pink})),r(Ue("glyphTile",t+23,5.5,n,38.4,-2.6,s)),r(Ue("wide",t+25,4.2,n,15.1,1.2,s,{intensity:1.75})),r(Ue("target",t+27,8.8,-1.5,30.5,o+.12,0));break}case"R1":{r(Ue("target",t+20,13,n,35.5,.5,s,{frame:!0,frameColor:fe.cyan})),r(Ue("vertical",t+22,16,n,15.6,-.5,s)),r(Ue("glyphTile",t+24,6.2,n,45.2,1.2,s)),r(Ue("stripes",t+26,8.5,2.5,36.5,o+.12,0));break}case"R2":{r(Ue("verticalNeon",t+20,25,n,46,-.5,s,{additive:!0,intensity:2.15})),r(Ue("target",t+22,13,n,21,.5,s,{frame:!0,frameColor:fe.pink})),r(Ue("glyphTile",t+24,8.5,n,65.8,.8,s)),r(Ue("glyph",t+26,10,5.5,63.2,o+.3,0,{additive:!0})),r(Ue("vertical",t+28,19,8.5,48,o+.15,0));break}case"R3":{r(Ue("wide",t+20,5.8,n,39.5,0,s,{frame:!0,frameColor:fe.cyan})),r(Ue("vertical",t+22,17,n,19,-6.6,s)),r(Ue("target",t+24,9.5,n,49.2,.4,s)),r(Ue("glyphVertical",t+26,13,n,21,6.5,s,{additive:!0})),r(Ue("wide",t+28,4.6,0,51,o+.12,0));break}case"R4":{r(Ue("vertical",t+20,25,n,53,0,s,{frame:!0,frameColor:fe.violet})),r(Ue("target",t+22,13,n,28,.5,s)),r(Ue("glyphTile",t+24,8,n,73,2,s)),r(Ue("wide",t+26,5.4,0,59,o+.12,0)),r(Ue("glyph",t+28,12,0,34,o+.35,0,{additive:!0}));break}case"R5":{r(Ue("verticalNeon",t+20,22,n,42,0,s,{additive:!0,intensity:2.05})),r(Ue("stripes",t+22,11,n,22.5,0,s)),r(Ue("target",t+24,10.5,n,59,0,s)),r(Ue("wide",t+26,4.4,0,55,o+.12,0));break}case"R6":{r(Ue("wide",t+20,5.5,n,48,0,s,{frame:!0,frameColor:fe.pink})),r(Ue("target",t+22,13,n,28,0,s)),r(Ue("verticalNeon",t+24,19,n,62,0,s,{additive:!0})),r(Ue("glyph",t+26,11,0,66,o+.3,0,{additive:!0}));break}default:break}}function Yx(i,e){let t=zh(i,{...e,hasShops:!0,uvOffset:e.seed%7*.11});return Xx(t,e),Gx(t,e),t}function Au(i,{face:e,side:t,w:n,d:s,center:o,width:r,height:a,canopyY:c,neonMat:l}){let d=e==="front"?3:2;if(e==="front"){let u=s/2;i.rounded(gs,r+.5,a+.35,.14,.04,o,.74+a/2,u+.05);for(let p=0;p<=d;p++){let g=o-r/2+r*p/d;i.box(Me,.14,a,.18,g,.74+a/2,u+.14)}for(let p=0;p<d;p++){let g=o-r/2+r*(p+.5)/d;i.box(Nh,r/d-.3,a-.35,.08,g,.74+(a-.35)/2+.06,u+.12),i.box(Me,.055,.55,.06,g+r/d*.28,.74+1.75,u+.17)}i.box(Me,r+.5,.2,.26,o,.74+a,u+.14),i.rounded(kt,r+1.1,.18,.95,.05,o,c,u+.95/2-.02),i.box(l,r+.5,.055,.09,o,c-.11,u+.95-.08);for(let p of[-1,1])i.beam(Me,[o+p*(r/2+.35),c+.95,u+.02],[o+p*(r/2+.35),c+.1,u+.95*.82],.045,.045),i.box(l,.08,a*.6,.08,o+p*(r/2+.5),.74+a*.52,u+.08);i.rounded(Ri,r+1.2,.58,.85,.04,o,.45,u+.4)}else{let u=t*n/2;i.rounded(gs,.14,a+.35,r+.5,.04,u+t*.05,.74+a/2,o);for(let p=0;p<=d;p++){let g=o-r/2+r*p/d;i.box(Me,.18,a,.14,u+t*.14,.74+a/2,g)}for(let p=0;p<d;p++){let g=o-r/2+r*(p+.5)/d;i.box(Nh,.08,a-.35,r/d-.3,u+t*.12,.74+(a-.35)/2+.06,g),i.box(Me,.06,.55,.055,u+t*.17,.74+1.75,g+r/d*.28)}i.box(Me,.26,.2,r+.5,u+t*.14,.74+a,o),i.rounded(kt,.95,.18,r+1.1,.05,u+t*(.95/2-.02),c,o),i.box(l,.09,.055,r+.5,u+t*(.95-.08),c-.11,o);for(let p of[-1,1])i.beam(Me,[u+t*.02,c+.95,o+p*(r/2+.35)],[u+t*.95*.82,c+.1,o+p*(r/2+.35)],.045,.045),i.box(l,.08,a*.6,.08,u+t*.08,.74+a*.52,o+p*(r/2+.5));i.rounded(Ri,.85,.58,r+1.2,.04,u+t*.4,.45,o)}}function qx(i){let e=Ai();Au(e,{face:"front",side:1,w:34,d:26,center:0,width:9.2,height:5.15,canopyY:6.15,neonMat:_n(fe.cyan,2.2)}),Au(e,{face:"side",side:-1,w:34,d:26,center:0,width:6.2,height:4.45,canopyY:5.55,neonMat:_n(fe.violet,2)}),e.flush(i,"tower-lobby")}function Zx(i){let t=Ai();t.rounded(Me,5.6,.12,6,.045,0,22.34+.06,0);for(let s of[-1,1])for(let o of[-1,1])t.box(Me,.06,.9,.06,s*2.7,22.34+.57,o*2.9);t.box(Me,5.46,.05,.05,0,22.34+1,2.9),t.box(Me,5.46,.05,.05,0,22.34+1,-2.9),t.box(Me,.05,.05,5.86,2.7,22.34+1,0),t.box(Me,.05,.05,5.86,-2.7,22.34+1,0);let n=_n(fe.amber,2);for(let s of[-1,1]){let o=s*3.6,r=s*4.6;t.box(Me,.075,3,.075,o,22.34+1.5,r),t.box(Me,.75,.045,.045,o,22.34+2.5,r),t.box(Me,.045,.045,.55,o,22.34+2.2,r),t.box(it,.16,.12,.16,o,22.34+.08,r);let a=s*5.5,c=-s*6;t.cylinder(Me,.05,.07,.7,6,a,22.34+.35,c),t.add(new at(.13,8,8),Pl,a,22.34+.78,c)}t.box(n,4.6,.05,.06,0,22.34+.02,2.94),t.flush(i,"tower-crown")}function Kx(i){let n=[{key:"base",x:18,z:-139,w:34,d:26,h:52,baseY:0,facade:5,neon:fe.cyan,accent:fe.pink,roof:"flat",seed:101,plinth:!0,trim:!1,towerTier:!0},{key:"mid",x:18,z:-140,w:24,d:20,h:34,baseY:52.34,facade:0,neon:fe.cyan,accent:fe.pink,roof:"flat",seed:102,plinth:!1,trim:!1,towerTier:!0},{key:"top",x:18,z:-141,w:13,d:14,h:22,baseY:86.68,facade:2,neon:fe.cyan,accent:fe.pink,roof:"antenna",seed:103,plinth:!1,trim:!1,mastHeight:13,roofNeon:!1,glowBeacon:!0,towerTier:!0}],s={};for(let u of n)s[u.key]=zh(i,u);let o=s.base,r=s.mid,a=s.top;en(o,Ue("diamond",301,13.2,-9.2,14.2,13.16,0,{frame:!0,frameColor:fe.cyan})),en(o,Ue("glyphTile",302,8.5,-9,45.4,13.16,0)),en(o,Ue("vertical",303,17.5,-8.9,30.5,13.2,0)),en(o,Ue("target",304,15.2,8.9,40.8,13.16,0,{frame:!0,frameColor:fe.pink})),en(o,Ue("data",305,11.4,8.9,25.8,13.16,0)),en(o,Ue("wide",306,5.6,8.8,14.2,13.22,0)),en(o,Ue("verticalNeon",311,22,-17.14,35,-1.5,Math.PI/2,{additive:!0,intensity:2.2})),en(o,Ue("target",312,12,-17.14,14.5,5.4,Math.PI/2,{frame:!0})),en(o,Ue("glyphTile",314,7,-17.14,17.8,-7.6,Math.PI/2)),en(o,Ue("wide",313,4.6,-17.14,49,-5.2,Math.PI/2)),en(r,Ue("vertical",321,19,-5.4,19,10.26,0,{frame:!0,frameColor:fe.cyan})),en(r,Ue("target",322,10,6.6,25.5,10.22,0)),en(r,Ue("data",323,8.5,6.6,12.6,10.22,0)),en(r,Ue("glyphVertical",324,17,-12.14,18,1.6,Math.PI/2,{additive:!0,intensity:2.1})),en(r,Ue("verticalNeon",325,17,12.14,18.5,1.6,-Math.PI/2,{additive:!0})),en(a,Ue("verticalNeon",331,15.5,0,12,7.25,0,{additive:!0,intensity:2.3})),en(a,Ue("glyphVertical",332,14.5,-6.64,11.8,0,Math.PI/2,{additive:!0,intensity:2.05})),en(a,Ue("vertical",333,15,6.64,12,0,-Math.PI/2));let c=_n(fe.cyan,2.5),l=_n(fe.pink,2.2),h=_n(fe.violet,2);for(let[u,p]of[[-16.85,13.12],[16.85,13.12],[-17.14,11.4],[-17.14,-11.4]])o.add(mt(.26,46,.2,c,u,28,p));o.add(mt(32,.22,.18,c,0,50.8,13.14)),o.add(mt(.18,46,.24,c,-17.12,28,0)),o.add(mt(.16,24,.22,l,16.95,32,12.5)),o.add(mt(.14,36,.2,l,.1,28,13.15));for(let[u,p]of[[-11.85,10.28],[11.85,10.28],[-12.14,8.2],[-12.14,-8.2]])r.add(mt(.22,31,.18,c,u,18,p));r.add(mt(22.5,.2,.16,l,0,32.6,10.28)),r.add(mt(.16,30,.2,h,-12.12,18,0));for(let[u,p]of[[-6.25,7.28],[6.25,7.28],[-6.64,5.8],[-6.64,-5.8]])a.add(mt(.18,21,.16,c,u,12,p));a.add(mt(11.8,.18,.15,l,0,21.2,7.28)),qx(o),Zx(a);let f=an(2872575,52,.08);f.position.set(18,102,-141),i.add(f);let d=an(16728008,42,.065);return d.position.set(32,32,-126),i.add(d),{groups:s,x:18,z:-139}}function Jx(i,e,t,n,s="back"){let{w:o,d:r,h:a}=e,c=["target","diamond","vertical","wide","stripes","data","glyphTile","glyph"],l=Il(e),h=s==="far"?t.chance(.45)?1:0:t.chance(.65)?2:t.chance(.5)?1:0,f=(d,u)=>{let p=t.pick(c),g=Hh(p,n+900),m=g.additive,y,b,v,E,I,T;if(d==="front"){let A=o*.58;if(y=Math.min(a*.26,A/g.aspect,14),y<4.5)return;b=t.range(4.5,Math.max(4.6,y)),v=t.range(-o*.25,o*.25),E=t.range(Math.max(b/2+8,a*.52),Math.max(b/2+9,a-b/2-3.5)),I=r/2+.16,T=0}else{let A=r*.58;if(y=Math.min(a*.27,A/g.aspect,15),y<4.5)return;b=t.range(4.5,Math.max(4.6,y)),v=l*(o/2+.16),E=t.range(Math.max(b/2+8,a*.5),Math.max(b/2+9,a-b/2-3.5)),I=t.range(-r*.22,r*.22),T=l*Math.PI/2}en(i,{kind:p==="glyph"&&!g.additive?"diamond":p,seed:n+900+u*17,height:b,x:v,y:E,z:I,rotY:T,additive:m,intensity:s==="far"?1.8:1.7,frame:s!=="far"&&u===0&&t.chance(.35),backing:s!=="far",flicker:.15})};h>=1&&f("front",0),h>=2&&f("side",1)}function jx(i){let e=Rt(20881223),t=[],n=[[-83,-18,34,28,96],[-104,-10,28,28,128],[-81,-54,32,28,84],[-107,-48,30,28,112],[-83,-91,34,30,102],[-103,-128,30,28,122],[-79,-137,30,26,86],[-92,-170,36,30,118],[-103,-210,34,30,132],[-70,-228,30,28,94],[-128,-84,32,30,140]],s=[[86,-18,34,30,102],[106,-38,32,28,122],[85,-56,32,28,90],[110,-88,32,30,132],[84,-106,32,28,104],[111,-140,34,30,126],[84,-155,34,30,112],[86,-196,32,28,124],[112,-214,38,32,140],[66,-226,30,28,90],[129,-24,30,28,136]],o=400;for(let[c,l,h,f,d]of[...n,...s])t.push({x:c,z:l,w:h,d:f,h:d,seed:o++,facade:e.int(0,7),roof:e.pick(["antenna","spire","block","block"]),neon:e.pick([fe.cyan,fe.pink,fe.violet,fe.blue]),accent:e.pick([fe.pink,fe.cyan,fe.amber]),trim:e.chance(.72),style:"back"});let r=[{z:-238,count:15,x0:-152,x1:152,hMin:46,hMax:112,style:"far"},{z:-274,count:15,x0:-170,x1:170,hMin:52,hMax:118,style:"far"},{z:-314,count:13,x0:-185,x1:185,hMin:58,hMax:132,style:"far"},{z:-358,count:11,x0:-200,x1:200,hMin:60,hMax:140,style:"far"}];for(let c of r)for(let l=0;l<c.count;l++){let h=c.count===1?.5:l/(c.count-1),f=c.x0+(c.x1-c.x0)*h+e.range(-8,8),d=e.range(20,34),u=e.range(20,30),p=1-.4*Math.exp(-Math.pow(f/88,2)),g=e.range(c.hMin,c.hMax)*p*(.94+.16*Math.cos(f*.02));t.push({x:f,z:c.z+e.range(-16,16),w:d,d:u,h:g,seed:o++,facade:e.int(0,7),roof:e.chance(.62)?e.pick(["antenna","spire"]):"block",neon:e.pick([fe.cyan,fe.pink,fe.violet,fe.amber,fe.blue]),accent:e.pick([fe.pink,fe.cyan,fe.amber]),trim:e.chance(.3),style:"far",mastHeight:e.range(8,18)})}let a=[];for(let c of t){let l=zh(i,{...c,baseY:0,plinth:c.style!=="far",trim:c.trim&&c.style!=="far",cap:!0}),h=c.seed*13+5;if(c.style==="far"){if(e.chance(.35)){let f=["target","diamond","vertical","wide","glyphTile","glyphVertical"],d=e.pick(f),u=Hh(d,h),p=Math.min(c.h*.24,c.w*.55/u.aspect,15);if(p>5){let g=d==="vertical"||d==="glyphVertical"?1.1:1,m=e.range(Math.max(p/2+12,c.h*.6),Math.max(p/2+13,c.h-p/2-3));en(l,{kind:d,seed:h,height:p*g,x:e.range(-c.w*.2,c.w*.2),y:m,z:c.d/2+.18,rotY:0,backing:!1,additive:u.additive,intensity:1.9,frame:!1})}}}else Jx(l,c,e,h,"back");a.push(l)}return a}function eb(i,e){let t={name:"WetRoadShader",uniforms:{color:{value:new De(396056)},tDiffuse:{value:null},textureMatrix:{value:new $e},uTime:{value:0},uFogColor:{value:e.color.clone()},uFogDensity:{value:e.density},uAsphalt:{value:new De(330260)},uReflectivity:{value:1.02}},vertexShader:Qx,fragmentShader:$x},n=new tt(300,560),s=new Po(n,{clipBias:.0028,textureWidth:768,textureHeight:384,color:527640,shader:t,multisample:0});s.rotation.x=-Math.PI/2,s.position.set(0,0,-110),s.name="WetRoad",s.renderOrder=1,s.camera.layers.set(0),i.add(s);let o=s.onBeforeRender,r=0;return s.onBeforeRender=function(a,c,l){(r++&1)!==1&&o.call(this,a,c,l)},Sn((a,c)=>{s.material.uniforms.uTime.value=c}),s}function tb(i){let e=[],t=[],n=(a,c,l,h,f=e)=>{let d=new tt(a,c);d.rotateX(-Math.PI/2),d.translate(l,.014,h),f.push(d)};for(let a of[-8.75,8.75,0])for(let c=31;c>-145;c-=12)n(a===0?.14:.13,a===0?4.6:3.2,a,c);for(let a of[-16.9,16.9])n(.14,190,a,-52);for(let a=-15;a<=15;a+=2.1)n(1.05,5.4,a,6.15);for(let a=-15;a<=15;a+=2.1)n(1.05,4.8,a,22,t);n(16.3,.32,-8.45,9.35),n(16.3,.32,8.45,2.95),n(16.3,.32,-8.45,25,t),n(16.3,.32,8.45,19,t);let s=(a,c,l)=>{let h=pn(a,!1),f=new bt({color:new De(...l),transparent:!0,opacity:c,depthWrite:!1,toneMapped:!1,fog:!0}),d=new X(h,f);d.renderOrder=2,i.add(d)};s(e,.16,[.44,.54,.7]),s(t,.085,[.36,.44,.58]);let o=gt(1120808,{roughness:.3,metalness:.8}),r=Ai();for(let[a,c,l]of[[6.2,14.6,.48],[-4.2,-22,.52],[10.8,-48,.5],[-9.4,-78,.5]]){let h=Lt(new ke(l,l,.025,24),o,a,.016,c);h.rotation.y=0,i.add(h),r.add(new ut(l+.055,.028,6,24),Me,a,.03,c,Math.PI/2,0,0);for(let[f,d]of[[-1,-1],[1,-1],[-1,1],[1,1]])r.cylinder(Me,.022,.022,.03,6,a+f*(l+.12),.031,c+d*(l+.12))}r.flush(i,"manhole-detail")}function nb(i){let t=new tt(17.7,242);Tu(t,17.7/4.2,242/4.2);let n=Lt(t,Uo,-26.45,.16,-82);n.rotation.x=-Math.PI/2,n.name="pavement-left",i.add(n);let s=new tt(17.7,242);Tu(s,17.7/4.2,242/4.2);let o=Lt(s,Uo,26.45,.16,-82);o.rotation.x=-Math.PI/2,o.name="pavement-right",i.add(o);let r=new Ie(.34,.27,242,1,.035),a=Lt(r,Lh,-17.62,.12,-82);a.name="kerb-left",i.add(a);let c=Lt(r,Lh,17.62,.12,-82);c.name="kerb-right",i.add(c);let l=Ai();for(let f of[-17.62,17.62])for(let d=30;d>-200;d-=3.2)l.box(qt,.36,.012,.05,f,.259,d);for(let f of[-1,1]){let d=f*18;for(let u=28;u>-160;u-=18){l.box(it,.32,.03,.78,d,.175,u);for(let p=0;p<5;p++)l.box(qt,.26,.012,.065,d,.194,u-.28+p*.14)}}for(let f of[-1,1]){let d=f*18.55;for(let[u,p]of[[6.15,5.4],[22,4.8]]){l.box(gs,.72,.012,p,d,.166,u);let g=Math.floor(p/.55);for(let m=0;m<g;m++){let y=u-p/2+p/(g+1)*(m+1);l.box(Lu,.5,.022,.09,d,.18,y)}}}let h=gt(132363,{roughness:.9});for(let[f,d]of[[20.8,-7.6],[9.6,-19.5],[18.5,-44]]){i.add(mt(1.5,.05,1.1,it,f,.19,d));for(let u=0;u<4;u++)i.add(mt(1.2,.012,.09,h,f,.218,d-.35+u*.23));l.rounded(Me,1.64,.06,1.24,.04,f,.18,d);for(let[u,p]of[[-1,-1],[1,-1],[-1,1],[1,1]])l.cylinder(Me,.04,.04,.035,6,f+u*.68,.222,d+p*.5)}l.flush(i,"pavement-detail")}function ib(i){let e=[],s=(c,l,h,f,d,u)=>{let p=new ve(c,l,h);p.translate(f,d,u),e.push(p)},o=[{x:-17.82,a:29,b:24.4},{x:-17.82,a:19.6,b:8.9},{x:-17.82,a:3.4,b:-35},{x:-17.82,a:-42,b:-112},{x:17.82,a:29,b:24.4},{x:17.82,a:19.6,b:8.9},{x:17.82,a:3.4,b:-36},{x:17.82,a:-43,b:-116}];for(let c of o){let l=Math.max(c.a,c.b),h=Math.min(c.a,c.b),f=Math.abs(l-h),d=(l+h)/2;s(.065,.085,f,c.x,.18+1.02,d),s(.045,.055,f,c.x,.18+1.02*.56,d);let u=Math.max(1,Math.round(f/2.65));for(let p=0;p<=u;p++){let g=l-f*p/u;s(.09,1.02+.1,.09,c.x,.18+(1.02+.1)/2,g),s(.14,.07,.14,c.x,.18+1.02+.07,g),s(.18,.05,.18,c.x,.18+.025,g)}}let r=pn(e,!1),a=new X(r,Iu);i.add(a)}function sb(i,e,t,n,s=14282239,o=!0){let r=new Qe;r.position.set(e,.16,t);let a=8.2,c=Lt(new ke(.1,.15,a,8),it,0,a/2,0);r.add(c);let l=Lt(new ke(.24,.34,.5,8),it,0,.25,0);r.add(l);let h=2.8,f=mt(h,.12,.16,it,n*h*.48,a-.22,0);f.rotation.z=n*-.12,r.add(f);let d=n*h*.98,u=mt(1.6,.12,.42,it,d,a-.52,0);r.add(u);let p=_n(s,4);r.add(mt(1.35,.05,.3,p,d,a-.6,0));let g=mt(.22,.08,.22,_n(fe.cyan,2.2),0,a+.02,0);r.add(g);let m=Ai();m.rounded(Me,.78,.08,.78,.04,0,.04,0),m.cylinder(Me,.39,.39,.07,12,0,.085,0),m.cylinder(Me,.27,.27,.08,10,0,.53,0);for(let[b,v]of[[-1,-1],[1,-1],[-1,1],[1,1]])m.cylinder(Me,.045,.045,.07,6,b*.28,.105,v*.28);for(let[b,v]of[[1.35,.19],[3.15,.175],[5,.16],[6.85,.145]])m.cylinder(Me,v,v+.012,.14,10,0,b,0),m.cylinder(kt,v-.035,v-.035,.03,10,0,b+.09,0);m.cylinder(Me,.17,.17,.18,10,0,a-.36,0),m.rounded(Me,.26,.42,.2,.03,0,1.25,.2),m.box(qt,.17,.035,.02,0,1.38,.3),m.box(qt,.17,.035,.02,0,1.28,.3),m.box(qt,.17,.035,.02,0,1.18,.3),m.box(qt,.045,.78,.045,0,.72,.18),m.beam(Me,[0,6.95,0],[n*1.55,7.86,0],.07,.07),m.beam(Me,[n*.15,7.72,0],[n*.75,7.9,0],.05,.05),m.box(Me,.08,.18,.48,d-n*.8,a-.52,0),m.box(Me,.08,.18,.48,d+n*.8,a-.52,0);for(let b=0;b<6;b++)m.box(qt,1.42,.07,.028,d,a-.455,-.15+b*.06);m.rounded(Du,1.5,.1,.38,.035,d,a-.6,0),m.flush(r,"lamp-details");let y=an(s,7.5,.55);if(y.position.set(d,a-.55,0),r.add(y),o){let b=Lt(new tt(10,10),new bt({map:ps(),color:new De(s),transparent:!0,opacity:.16,blending:Mn,depthWrite:!1,toneMapped:!1}),d,.02,0);b.rotation.x=-Math.PI/2,b.name="lamp-light-pool",b.layers.set(1),b.userData.noBounds=!0,r.add(b)}return i.add(r),r}function Al(i,e,t,n,s,o){let r=new Qe;r.position.set(e,.16,t),r.rotation.y=n;let a=Lt(new Ie(1.22,2.12,.86,1,.07),Nu,0,1.06,0);a.name="vending-body",r.add(a),r.add(Lt(new Ie(1.3,.1,.94,1,.035),it,0,2.14,0));let c=Su(s),l=new bt({map:c,color:new De(.92,.92,.92),toneMapped:!1});r.add(Lt(new tt(1.08,1.92),l,0,1.06,.435)),r.add(mt(1.12,.055,.05,_n(o,3),0,2.12,.46)),r.add(mt(.05,1.8,.05,_n(o,2.2),-.58,1.06,.44));let h=Ai();h.rounded(it,1.3,.16,.94,.035,0,.08,0),h.rounded(Ri,1.24,.06,.88,.02,0,.02,0);for(let u of[-1,1])for(let p of[-1,1])h.box(Me,.07,2,.07,u*.6,1.1,p*.415),h.box(Me,.16,.07,.16,u*.55,2.08,p*.37);for(let u of[-1,1])h.box(gn,.06,1.94,.055,u*.56,1.06,.447);h.box(gn,1.16,.065,.06,0,2.05,.447),h.box(gn,1.16,.065,.06,0,.075,.447),h.rounded(it,1.2,.14,.1,.03,0,2.12,.42);for(let u of[-1,1]){h.box(gn,.035,.66,.4,u*.622,.86,-.1);for(let p=0;p<5;p++)h.box(qt,.05,.065,.31,u*.645,.63+p*.115,-.1)}h.rounded(Me,.32,.19,.045,.02,-.26,.3,.47),h.box(qt,.14,.028,.02,-.31,.34,.497),h.box(qt,.06,.055,.02,-.17,.32,.497),h.box(_n(o,2.2),.035,.028,.02,-.1,.36,.497),h.rounded(gs,.58,.1,.17,.02,.18,.055,.48),h.box(Me,.62,.035,.055,.18,.115,.56),h.box(Me,.05,.1,.06,-.13,.07,.5),h.box(Me,.05,.1,.06,.49,.07,.5),h.rounded(Me,.34,.48,.16,.025,.32,1.5,-.45),h.box(qt,.04,1.72,.04,.32,.78,-.44),h.box(qt,.05,.08,.05,.32,.15,-.44),h.flush(r,"vending-details");let f=an(o,3.6,.35);f.position.set(0,1.2,.7),r.add(f);let d=Lt(new tt(3.6,3),new bt({map:ps(),color:new De(o),transparent:!0,opacity:.2,blending:Mn,depthWrite:!1,toneMapped:!1}),0,.03,1.6);return d.rotation.x=-Math.PI/2,d.name="vending-light-pool",d.layers.set(1),d.userData.noBounds=!0,r.add(d),i.add(r),r}function rb(i){Al(i,-19.35,2.1,.04,3,fe.cyan),Al(i,-20.85,2.25,.03,6,fe.amber),Al(i,19.25,-5,-.02,2,fe.cyan),Al(i,20.6,-5.12,.02,5,fe.pink)}function ob(i){let e=gt(461845,{roughness:.6,metalness:.35}),t=[[[-24,23,3],[-9,13.5,2],[6,14.8,1],[30,27,-2]],[[-33,18,-38],[-17,10.5,-39],[4,11.2,-40],[27,17,-42]],[[-33,23,-74],[-12,12,-72],[10,12.6,-70],[27,21,-68]],[[16,8.8,-52],[10,7,-45],[-8,8.2,-40],[-24,16,-48]]];for(let n of t){let s=new Rn(n.map(r=>new R(...r))),o=new Wn(s,36,.045,5,!1);i.add(new X(o,e))}}function ab(i){let e=_u(),t=new bt({map:e,toneMapped:!1,transparent:!0,side:xt,fog:!0,color:new De(.92,.92,.92)}),n=Lt(new tt(8.4,2.46),t,-12.8,8.2,-20.5);n.rotation.y=.04,n.name="street-sign-face",i.add(n);let s=-18.4,o=-20.65;i.add(Lt(new ke(.12,.16,9.56,8),it,s,4.94,o));let r=Ai();r.rounded(Ri,.96,.16,.96,.045,s,.24,o),r.rounded(Me,.64,.1,.64,.03,s,.37,o),r.cylinder(Me,.19,.22,.15,10,s,.5,o);for(let[h,f]of[[-1,-1],[1,-1],[-1,1],[1,1]])r.cylinder(Me,.042,.042,.075,6,s+h*.24,.405,o+f*.24);for(let h of[2.2,4.4,6.6,8.7])r.cylinder(Me,.19,.2,.14,10,s,h,o);r.rounded(Me,.24,.36,.1,.02,s,1.32,o+.16),r.box(qt,.14,.035,.02,s,1.42,o+.22),r.box(qt,.14,.035,.02,s,1.3,o+.22);let a=-13.3,c=mt(10.5,.14,.2,it,a,9.62,o);i.add(c),r.box(Me,.16,.24,.3,a-5.25,9.62,o),r.box(Me,.16,.24,.3,a+5.25,9.62,o),r.beam(Me,[s,7.2,o],[-14.35,9.53,o],.11,.11),r.beam(Me,[s,8.75,o],[-16.35,9.55,o],.085,.085),r.box(it,8.55,.16,.14,-12.8,9.35,-20.76),r.box(it,8.55,.16,.14,-12.8,6.95,-20.76),r.box(it,1.7,.12,.14,-17.55,6.95,-20.76);for(let h of[-16.3,-12.8,-9.3])r.box(Me,.08,.3,.08,h,9.5,-20.7),r.box(Me,.44,.22,.28,h,9.62,o);r.box(Me,.08,2.2,.08,-17.05,7.85,-20.7);let l=_n(14677759,2.2);for(let h of[-16.3,-12.8,-9.3])r.box(Me,.08,.12,.1,h,9.56,-20.5),r.rounded(it,.3,.1,.22,.03,h,9.52,-20.42),r.box(l,.22,.028,.14,h,9.465,-20.42);r.flush(i,"street-sign-gantry"),i.add(mt(8.45,.08,.1,_n(fe.cyan,2),-12.8,6.93,-20.42))}function Uu(i,e){Ux(),Uh.length=0;let t=new Qe;t.name="city",i.add(t);let n=new ol(3233448,263694,1.15);n.name="city-hemi",t.add(n);let s=new hs(5076223,1);s.name="city-key",s.position.set(-40,90,50),t.add(s);let o=new hs(16732078,.55);o.name="city-fill",o.position.set(60,40,-40),t.add(o);let r=[[3727359,260,46,-22,6.5,3],[16731851,230,42,26,7,-3],[3837439,320,62,0,9,-42],[9202943,420,95,8,20,-105],[3598335,380,85,20,40,-122]];for(let[u,p,g,m,y,b]of r){let v=new Os(u,p,g,2);v.position.set(m,y,b),t.add(v)}eb(t,e),nb(t),tb(t),ib(t),rb(t),ob(t),ab(t);let a={};for(let u of Wx)a[u.id]=Yx(t,u);let c=Kx(t);jx(t);let l=[[-17.95,22,1,14545151,!0],[17.95,-1,-1,12577023,!0],[-17.95,-18,1,14873599,!1],[17.95,-32,-1,16767214,!1],[-17.95,-52,1,14086399,!1],[17.95,-72,-1,13101567,!1],[-17.95,-96,1,15005183,!1],[17.95,-118,-1,16767474,!1]];for(let[u,p,g,m,y]of l)sb(t,u,p,g,m,y);let h=[[4249855,56,.05,2,52,-135],[16728008,44,.045,25,30,-128],[3235839,90,.04,-10,28,-165],[3530239,30,.05,2,32,-62],[16729803,28,.04,33,34,-36],[16735054,22,.03,-32,38,-2],[3374335,150,.065,-8,28,-238],[16731333,78,.04,42,24,-228]];for(let[u,p,g,m,y,b]of h){let v=an(u,p,g,{renderOrder:-1});v.position.set(m,y,b),t.add(v)}let f=Lt(new tt(11,3.78),Fs(Hr("NEO TOWER // 08","RAIN SIGNAL \xB7 STABLE"),{intensity:1.5,additive:!0,opacity:.9,flicker:.25,scan:.4,seed:41}),40,84,-128);f.rotation.y=-.2,t.add(f);let d=[[fe.cyan,-24,7.2,11,20,.16],[fe.pink,22,0,9,16,.14],[fe.cyan,-27,-18,12,22,.13],[fe.violet,22,-27,8,18,.12],[fe.cyan,-24,-52,12,24,.13],[fe.pink,22,-58,9,20,.12]];for(let[u,p,g,m,y,b]of d){let v=Lt(new tt(m,y),new bt({map:ps(),color:new De(u),transparent:!0,opacity:b,blending:Mn,depthWrite:!1,toneMapped:!1}),p,.187,g);v.rotation.x=-Math.PI/2,v.layers.set(1),t.add(v)}return{group:t,primaryById:a,tower:c,collisionBoxes:Uh,streetLights:r,lights:{hemi:n,key:s,fill:o},materials:{pavementMat:Uo,darkMetal:it,facadeMats:Cl}}}var Cu,Cl,Pu,Ri,Lh,it,Me,gs,Pl,Iu,Uo,kt,gn,qt,Du,Nh,Lu,Nu,Ph,Uh,Ih,fE,dE,uE,Wx,Qx,$x,Hu=pt(()=>{Et();su();Do();Lo();Di();zr();Cu=8,Cl=[],Ph=new Map,Uh=[];Ih=new Map;fE=new R,dE=new R,uE=new R;Wx=[{id:"L0",x:-41.5,z:-4,w:29,d:20,h:38,facade:4,neon:fe.cyan,accent:fe.pink,roof:"spire",seed:3,mastHeight:9},{id:"L1",x:-51,z:-20,w:32,d:22,h:42,facade:6,neon:fe.pink,accent:fe.cyan,roof:"block",seed:5},{id:"L2",x:-50,z:-53,w:30,d:26,h:66,facade:2,neon:fe.cyan,accent:fe.violet,roof:"antenna",seed:7,mastHeight:16},{id:"L3",x:-48,z:-91,w:30,d:28,h:48,facade:3,neon:fe.cyan,accent:fe.pink,roof:"block",seed:9},{id:"L4",x:-41,z:-128,w:30,d:26,h:80,facade:1,neon:fe.violet,accent:fe.cyan,roof:"spire",seed:11,mastHeight:18},{id:"L5",x:-38,z:-166,w:28,d:28,h:58,facade:5,neon:fe.pink,accent:fe.cyan,roof:"antenna",seed:13,mastHeight:14},{id:"L6",x:-36,z:-202,w:26,d:30,h:72,facade:0,neon:fe.cyan,accent:fe.pink,roof:"block",seed:15},{id:"R0",x:47,z:-2,w:30,d:20,h:42,facade:2,neon:fe.pink,accent:fe.cyan,roof:"spire",seed:4,mastHeight:11},{id:"R1",x:40,z:-25,w:28,d:24,h:50,facade:0,neon:fe.cyan,accent:fe.pink,roof:"block",seed:6},{id:"R2",x:42,z:-57,w:30,d:26,h:74,facade:6,neon:fe.cyan,accent:fe.pink,roof:"antenna",seed:8,mastHeight:17},{id:"R3",x:42,z:-89,w:30,d:26,h:58,facade:3,neon:fe.pink,accent:fe.cyan,roof:"block",seed:10},{id:"R4",x:50,z:-120,w:30,d:30,h:86,facade:1,neon:fe.violet,accent:fe.cyan,roof:"spire",seed:12,mastHeight:20},{id:"R5",x:41,z:-156,w:28,d:28,h:66,facade:4,neon:fe.pink,accent:fe.cyan,roof:"antenna",seed:14,mastHeight:15},{id:"R6",x:36,z:-192,w:28,d:30,h:76,facade:2,neon:fe.cyan,accent:fe.pink,roof:"spire",seed:16,mastHeight:18}];Qx=`
  uniform mat4 textureMatrix;
  varying vec4 vUv;
  varying vec3 vWorldPos;

  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorldPos = world.xyz;
    vUv = textureMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,$x=`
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
`});function Un(i,e={}){let{exclude:t=null,minCount:n=2,name:s="static-merged"}=e;i.updateWorldMatrix(!0,!0);let o=new $e().copy(i.matrixWorld).invert(),r=new Map;i.traverse(l=>{if(!l.isMesh||l.isInstancedMesh||l.children.length>0||l.userData.noMerge||t&&t(l))return;let h=l.material;if(!h||Array.isArray(h)||h.transparent||h.isShaderMaterial)return;let f=l.geometry;if(!f||!f.attributes.position||!f.attributes.normal||!f.attributes.uv||Object.keys(f.attributes).sort().length!==3||f.morphAttributes&&Object.keys(f.morphAttributes).length>0)return;let u=[h.uuid,l.layers.mask,l.renderOrder,f.index?"indexed":"plain"].join("|"),p=r.get(u);p||(p={material:h,layerMask:l.layers.mask,renderOrder:l.renderOrder,meshes:[]},r.set(u,p)),p.meshes.push(l)});let a=0,c=0;for(let l of r.values()){if(l.meshes.length<n)continue;let h=[],f=!1;for(let p of l.meshes){p.updateWorldMatrix(!0,!1);let g=new $e().multiplyMatrices(o,p.matrixWorld),m=p.geometry.clone();if(m.applyMatrix4(g),h.push(m),m.attributes.position.count>2e5){f=!0;break}}if(f)continue;let d=null;try{d=pn(h,!1)}catch(p){console.warn("[neon-rain] merge skipped:",p),d=null}if(!d){for(let p of h)p.dispose();continue}let u=new X(d,l.material);u.layers.mask=l.layerMask,u.renderOrder=l.renderOrder,u.name=s;for(let p of l.meshes)p.parent&&p.parent.remove(p),c++;i.add(u),a++}return{mergedGroups:a,removedMeshes:c}}function ys(i){return i.traverse(e=>{e.userData.noMerge=!0}),i}var Ho=pt(()=>{Et();Lo()});function cb(i,e){return new $e().compose(i,e,new R(1,1,1))}function Vh(i,e,t){let n=(e+t)*.5,s=i.getPointAt(n),o=i.getTangentAt(n).normalize(),r=new En().setFromUnitVectors(lb,o),a=i.getPointAt(t).distanceTo(i.getPointAt(e));return{p:s,q:r,len:a,tangent:o,matrix:cb(s,r)}}function We(i,e,t,n,s,o,r=.07){let a=new ve(s,o,e.len+r);a.translate(t,n,0),a.applyMatrix4(e.matrix),i.push(a)}function ku(i,e,t,n,s,o=0,r=0,a=0){return(o||r||a)&&i.applyMatrix4(new $e().makeRotationFromEuler(new Vn(o,r,a))),i.translate(t,n,s),i.applyMatrix4(e.matrix),i}function Ve(i,e,t,n,s,o,r,a,c=0,l=0,h=0){i.push(ku(new ve(o,r,a),e,t,n,s,c,l,h))}function Wh(i,e,t,n,s,o,r,a,c,l=1,h=0,f=0,d=0){i.push(ku(new Ie(o,r,a,l,c),e,t,n,s,h,f,d))}function Ul(i,e,t,n,s,o,r,a=0){let c=new ve(s,o,r);a&&c.rotateY(a),c.translate(e,t,n),i.push(c)}function Li(i,e,t,n){if(!e.length)return null;let s=new X(pn(e,!1),t);return n&&(s.name=n),i.add(s),s}function Pe(i,e,t,n,s,o=0,r=0,a=0,c=0,l=0,h=0){let f=new X(new ve(t,n,s),e);return f.position.set(o,r,a),f.rotation.set(c,l,h),i.add(f),f}function Cn(i,e,t,n,s,o,r=1,a=0,c=0,l=0,h=0,f=0,d=0){let u=new X(new Ie(t,n,s,r,o),e);return u.position.set(a,c,l),u.rotation.set(h,f,d),i.add(u),u}function Ou(i,e,t,n,s=4,o=32,r=!1){let a=new Rn(t,r,"catmullrom",.25),c=new X(new Wn(a,o,n,s,r),e);return i.add(c),c}function hb(i,e,t,n,s,o=4,r=3){let a=Math.min(t,i,e),c=[],l=[{cx:i-a,cy:n+e-a,a0:0,a1:Math.PI/2},{cx:-i+a,cy:n+e-a,a0:Math.PI/2,a1:Math.PI},{cx:-i+a,cy:n-e+a,a0:Math.PI,a1:Math.PI*1.5},{cx:i-a,cy:n-e+a,a0:Math.PI*1.5,a1:Math.PI*2}];for(let h=0;h<4;h++){let f=l[h];for(let m=0;m<=o;m++){let y=f.a0+(f.a1-f.a0)*m/o;c.push(new R(f.cx+Math.cos(y)*a,f.cy+Math.sin(y)*a,s))}let d=l[(h+1)%4],u=c[c.length-1],p=d.cx+Math.cos(d.a0)*a,g=d.cy+Math.sin(d.a0)*a;for(let m=1;m<r;m++){let y=m/r;c.push(new R(u.x+(p-u.x)*y,u.y+(g-u.y)*y,s))}}return c}function Ll(i,e,t,n,s,o,r,a,c=64){let l=hb(t,n,s,o,r,4,3),h=new Rn(l,!0,"catmullrom",.1),f=new X(new Wn(h,c,a,4,!0),e);return i.add(f),f}function fb(i,e,t,n=80){let s=[];for(let o=0;o<=n;o++){let r=o/n;i.getPointAt(r,Dl),i.getTangentAt(r,zu).normalize(),Oh.crossVectors(Bu,zu).normalize(),s.push(new R(Dl.x+Oh.x*e,Dl.y+t,Dl.z+Oh.z*e))}return new Rn(s,!1,"catmullrom",.2)}function qi(i,e,t,n,s,o,r=100){let a=fb(e,t,n,r),c=new Wn(a,r,s,5,!1),l=new X(c,o);return i.add(l),l}function Or(i,e){let t=i.getPointAt(e),n=i.getTangentAt(e).normalize(),s=new R().crossVectors(Bu,n).normalize(),o=new R().crossVectors(n,s).normalize(),r=new $e().makeBasis(s,o,n);return{p:t,side:s,up:o,tangent:n,quaternion:new En().setFromRotationMatrix(r),matrix:new $e().makeTranslation(t.x,t.y,t.z).multiply(r)}}function db(){let t=Ot(1024,160),n=t.getContext("2d"),s=n.createLinearGradient(0,0,0,160);s.addColorStop(0,"#081524"),s.addColorStop(.5,"#050d19"),s.addColorStop(1,"#03070f"),n.fillStyle=s,n.fillRect(0,0,1024,160),n.fillStyle="#0a1322",n.fillRect(0,0,1024,14),n.fillRect(0,144,1024,16),n.fillStyle="rgba(255,255,255,0.14)",n.fillRect(0,14,1024,2),n.fillStyle="rgba(120,180,230,0.22)",n.fillRect(0,17,1024,1),n.fillStyle="rgba(150,215,255,0.16)",n.fillRect(18,20,988,2),n.fillStyle="rgba(2,8,16,0.85)";for(let c=0;c<=9;c++){let l=24+c*108.44444444444444;n.fillRect(l-2,18,4,122)}let o=9,r=24,a=(1024-r*2)/o;for(let c=0;c<o;c++){let l=r+c*a+7,h=24,f=a-14,d=110,u=c%3!==1;if(n.save(),ct(n,l-2,h-2,f+4,d+4,13),n.fillStyle="rgba(2,7,14,0.9)",n.fill(),n.restore(),ct(n,l,h,f,d,11),u){let g=n.createLinearGradient(0,h,0,h+d);g.addColorStop(0,"#f6ead6"),g.addColorStop(.38,"#d9efff"),g.addColorStop(.72,"#7fbbe6"),g.addColorStop(1,"#27527f"),n.fillStyle=g,n.fill()}else{let g=n.createLinearGradient(0,h,0,h+d);g.addColorStop(0,"#0c1c30"),g.addColorStop(.55,"#0a1729"),g.addColorStop(1,"#050c17"),n.fillStyle=g,n.fill()}n.save(),ct(n,l+2,h+2,f-4,d-4,9),n.clip();let p=n.createLinearGradient(0,h,0,h+18);p.addColorStop(0,u?"rgba(255,255,255,0.55)":"rgba(100,150,200,0.1)"),p.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=p,n.fillRect(l+4,h+2,f-8,18),n.strokeStyle=u?"rgba(9,22,38,0.55)":"rgba(80,130,180,0.22)",n.lineWidth=2,n.beginPath(),n.moveTo(l+6,h+20),n.lineTo(l+f-6,h+20),n.stroke();for(let g=0;g<4;g++){let m=l+f*(.16+g*.23);n.beginPath(),n.arc(m,h+26,4,0,Math.PI*2),n.stroke()}n.save(),n.globalAlpha=u?.1:.05,n.fillStyle="#ffffff",n.beginPath(),n.moveTo(l+f*.1,h),n.lineTo(l+f*.38,h),n.lineTo(l+f*.08,h+d),n.lineTo(l-f*.2,h+d),n.closePath(),n.fill(),n.beginPath(),n.moveTo(l+f*.55,h),n.lineTo(l+f*.66,h),n.lineTo(l+f*.34,h+d),n.lineTo(l+f*.23,h+d),n.closePath(),n.fill(),n.restore(),n.fillStyle=u?"rgba(18,42,68,0.42)":"rgba(3,9,17,0.75)";for(let g=0;g<3;g++){let m=l+f*(.22+g*.28);ct(n,m-17,h+d*.62,34,d*.42,9),n.fill()}if(u){n.fillStyle="rgba(6,14,26,0.72)";let g=l+f*(.25+c%4*.14);n.beginPath(),n.arc(g,h+d*.52,10,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(g-15,h+d*.62),n.quadraticCurveTo(g-12,h+d*.57,g-7,h+d*.6),n.lineTo(g+7,h+d*.6),n.quadraticCurveTo(g+12,h+d*.57,g+15,h+d*.62),n.lineTo(g+17,h+d*1.02),n.lineTo(g-17,h+d*1.02),n.closePath(),n.fill(),n.fillStyle="rgba(8,18,32,0.35)",n.beginPath(),n.arc(g+f*.3,h+d*.58,7,0,Math.PI*2),n.fill(),n.fillRect(g+f*.3-9,h+d*.64,18,d*.36)}c%4===2&&(n.fillStyle="rgba(90,220,255,0.25)",n.fillRect(l+f*.62,h+d*.34,f*.16,3)),n.restore(),n.strokeStyle="rgba(5,12,22,0.92)",n.lineWidth=4,ct(n,l,h,f,d,11),n.stroke(),n.fillStyle="rgba(6,14,24,0.65)",n.fillRect(l+f*.5-1.5,h+3,3,d-6),n.strokeStyle="rgba(125,188,233,0.35)",n.lineWidth=2,ct(n,l,h,f,d,11),n.stroke(),n.fillStyle="rgba(255,255,255,0.45)",n.fillRect(l+6,h+6,f*.28,3),n.fillStyle="rgba(160,230,255,0.4)",n.fillRect(l+4,h+d-5,f-8,2),u&&(n.fillStyle=c%2?"rgba(255,190,90,0.8)":"rgba(130,240,255,0.8)",n.fillRect(l+f-10,h+d-11,4,3))}return Bt(t)}function ub(i,e={}){let{track:t=!0,train:n=!0}=e,s=new Rn([new R(-58,17.6,4),new R(-44,16,-14),new R(-33,14.6,-34),new R(-24,13.6,-53),new R(-17,12.7,-72),new R(-11,11.9,-94),new R(-6,11.3,-118),new R(-2.5,10.9,-136)],!1,"catmullrom",.35);s.arcLengthDivisions=360;let o=s.getLength(),r={deck:gt(1581619,{roughness:.42,metalness:.62}),rail:gt(2569289,{roughness:.3,metalness:.86}),support:gt(1120811,{roughness:.55,metalness:.45}),edge:gt(2767445,{roughness:.34,metalness:.8}),conduit:gt(726050,{roughness:.65,metalness:.35}),warning:gt(13211710,{roughness:.55,metalness:.2,emissive:4860928,emissiveIntensity:.35}),sensor:St(9433855,1.7)},a=null,c=null;if(t){let l=[],h=[],f=[],d=[],u=[],p=[],g=[],m=[],b=[-1.25,0,1.25];for(let A=0;A<64;A++){let M=Vh(s,A/64,(A+1)/64),U=M.len/2;We(l,M,0,-.27,4.2,.54,.1),We(l,M,0,-.92,1.55,.9,.08),We(l,M,-2.06,.12,.17,.58,.04),We(l,M,2.06,.12,.17,.58,.04),We(l,M,0,-1.3,2.04,.09,.06),We(l,M,-.8,-.96,.06,.58,.05),We(l,M,.8,-.96,.06,.58,.05),We(l,M,-.69,-.48,.25,.16,.06),We(l,M,.69,-.48,.25,.16,.06),We(f,M,-2.13,-.58,.16,.13,.05),We(f,M,2.13,-.58,.16,.13,.05),We(f,M,-2.06,.48,.25,.1,.06),We(f,M,2.06,.48,.25,.1,.06),We(l,M,-1.95,-.43,.26,.12,.05),We(l,M,1.95,-.43,.26,.12,.05),We(f,M,-2.06,.97,.055,.055,.05),We(f,M,2.06,.97,.055,.055,.05),We(f,M,-2.06,.74,.042,.042,.05),We(f,M,2.06,.74,.042,.042,.05);let x=(A%2===0?-1:1)*M.len*.25;for(let S of[-1,1])Ve(f,M,S*2.06,.73,x,.06,.54,.06);for(let S of b){let N=S===0?.14:.16;We(h,M,S,.018,.3,.04,.04),We(h,M,S,.035,N,.08,.06);for(let z of[-1,1]){let B=S+z*(S===0?.105:.115);Ve(f,M,B,.034,0,.075,.055,.14),Ve(f,M,B,.07,0,.035,.02,.035)}}We(d,M,-1.5,-.66,.76,.06,.05),We(d,M,-1.87,-.79,.05,.26,.05),We(d,M,-1.13,-.79,.05,.26,.05);for(let S of[-1.68,-1.48,-1.29])We(d,M,S,-.59,.1,.075,.05);if(We(d,M,1.55,-.63,.12,.12,.05),A%4===0&&(We(f,M,-1.5,-.73,.88,.05,.12),We(f,M,1.55,-.63,.19,.04,.14)),A%8===0&&(Ve(f,M,0,.012,-U,4.02,.035,.34),Ve(d,M,0,.02,-U,4.02,.012,.06),Ve(f,M,0,-.92,-U,1.66,.12,.14),Ve(d,M,-2.14,-.32,-U,.02,.5,.08),Ve(d,M,2.14,-.32,-U,.02,.5,.08)),A%16===7){let S=A%32===7?-1:1,N=S*2.5;Ve(g,M,S*2.33,-.04,0,.34,.72,1.34),Ve(f,M,N+S*.01,-.04,0,.025,.58,1.12),Ve(d,M,N+S*.025,.11,-.2,.012,.26,.52);for(let z=0;z<4;z++)Ve(f,M,N+S*.035,.02+z*.065,-.2,.014,.025,.46);Ve(d,M,N+S*.03,-.06,.28,.012,.44,.022),Ve(f,M,N+S*.035,-.08,.2,.015,.12,.035),Ve(u,M,N+S*.035,-.26,.28,.012,.13,.36),Ve(p,M,N+S*.035,.25,.44,.02,.06,.1),Ve(d,M,S*2.02,-.45,.5,.1,.28,.1),Ve(f,M,S*2.43,.35,0,.2,.05,1.4),Ve(f,M,S*2.43,-.4,0,.2,.05,1.4)}A%8===0&&Ve(p,M,-1.86,.08,U*.5,.16,.03,.28)}a=new X(pn(l,!1),r.deck),a.name="guideway-deck",i.add(a);let v=new X(pn(h,!1),r.rail);v.name="guideway-rails",i.add(v),Li(i,f,r.edge,"guideway-edge-beams"),Li(i,d,r.conduit,"guideway-conduits"),Li(i,u,r.warning,"guideway-warning-boxes"),Li(i,p,r.sensor,"guideway-marker-lights");let E=St(fe.cyan,2.7),I=St(fe.blue,2.4);qi(i,s,-2.1,-.38,.085,E,96),qi(i,s,2.1,-.38,.085,E,96),qi(i,s,0,-1.45,.11,I,80);for(let A of[.17,.32,.47,.61,.74,.86]){let M=Or(s,A),U=M.p.y-1.2,x=new ve(1,U,1);x.translate(M.p.x,U/2,M.p.z),g.push(x);let S=new Ie(1.06,Math.max(1,U-.6),1.06,1,.12);S.translate(M.p.x,U/2,M.p.z),m.push(S);let N=new Ie(1.36,.6,1.36,1,.1);N.translate(M.p.x,U-.3,M.p.z),m.push(N);let z=new Ie(1.5,.42,1.5,1,.1);z.translate(M.p.x,.66,M.p.z),m.push(z),Ul(f,M.p.x,.9,M.p.z,1.74,.06,1.74);for(let O of[-1,1])for(let Y of[-1,1])Ul(f,M.p.x+O*.68,.955,M.p.z+Y*.68,.12,.1,.12);for(let O of[-1,1])Ve(f,M,O*.62,1.02,0,.12,.3,.42),Ve(f,M,0,1.02,O*.62,.42,.3,.12);let B=new ve(5,.5,.95);B.applyQuaternion(M.quaternion),B.translate(M.p.x,U-.1,M.p.z),g.push(B);let C=new ve(1.9,.45,1.9);C.translate(M.p.x,.22,M.p.z),g.push(C),Wh(m,M,0,U+.12,0,5.28,.3,1.16,.09,1);for(let O of[-1,1])Wh(m,M,O*1.45,U+.42,0,.5,.56,.86,.07,1);for(let O of[-2.3,0,2.3])Ve(g,M,O,U+.27,0,.12,.08,1.1);for(let O of[-1,1]){Ve(f,M,O*2.56,U-.12,0,.07,.42,.94);for(let Y of[-.32,.32])Ve(f,M,O*2.605,U-.12,Y,.02,.08,.08)}for(let O of[-1,1])Ve(f,M,O*.96,U-.68,0,1.3,.14,.22,0,0,O*.78);for(let O=3.2;O<U-1.6;O+=3.2){let Y=new Ie(1.16,.16,1.16,1,.05);Y.translate(M.p.x,O,M.p.z),m.push(Y)}let L=U-1.4,H=1.25;if(L>H+.6){for(let O of[-1,1])Ve(f,M,-.68,(H+L)/2,O*.22,.05,L-H,.05);for(let O=H+.25;O<L;O+=.5)Ve(f,M,-.68,O,0,.04,.045,.46);for(let O of[H+.1,(H+L)/2,L-.1])for(let Y of[-1,1])Ve(d,M,-.6,O,Y*.22,.18,.06,.06)}Ve(d,M,.57,2.1,0,.04,.66,.62),Ve(u,M,.64,2.1,0,.14,.46,.54);for(let O of[-.14,0,.14])Ve(d,M,.72,2.1+O,0,.012,.075,.54);Ve(p,M,.74,2.44,.18,.02,.07,.12),Ve(f,M,.735,1.94,-.2,.025,.18,.05)}let T=new X(pn(g,!1),r.support);T.name="guideway-supports",i.add(T),Li(i,m,r.support,"guideway-supports-chamfer")}if(n){c=new Qe,c.name="maglev-train",i.add(c);let l=new It({color:15397887,roughness:.3,metalness:.25,emissive:9090286,emissiveIntensity:.82}),h=new It({color:12176358,roughness:.3,metalness:.3,emissive:5010360,emissiveIntensity:.58}),f=gt(1516085,{roughness:.35,metalness:.7}),d=new bt({map:db(),color:new De(1.7,1.7,1.7),toneMapped:!1,side:xt}),u=St(3116543,2.5),p=St(fe.cyan,2.8),g=St(15924223,4.5),m=St(16720952,4.2),y=gt(10335184,{roughness:.26,metalness:.9}),b=new Ie(2.9,2.92,10.6,4,.5),v=new Ie(1.2,.24,3.1,2,.1),E=new tt(8.9,.82),I=new tt(9.5,.17),T=new tt(9.5,.06),A=new at(1,20,14),M=new at(.12,10,8),U=new ve(1.6,.06,8.2),x=10.6,S=12.1,N=4,z=[],B=new ut(.15,.022,5,16),C=new at(.12,10,7);for(let Y=0;Y<N;Y++){let F=new Qe,se=Y===0,G=Y===N-1,ae=new X(b,Y%2===0?l:h);ae.position.y=1.82,F.add(ae);let q=new X(new ve(2.5,.35,9.4),f);q.position.set(0,.34,0),F.add(q);let j=new X(v,f);j.position.y=3.38,F.add(j);let de=new X(new ve(.34,.15,2.2),f);de.position.set(0,3.58,-.2),F.add(de);for(let oe of[-1,1]){let ce=new X(E,d);ce.position.set(oe*1.455,2.02,0),ce.rotation.y=oe*Math.PI/2,F.add(ce);let me=new X(I,u);me.position.set(oe*1.462,1.05,0),me.rotation.y=oe*Math.PI/2,F.add(me);let J=new X(T,p);J.position.set(oe*1.462,.91,0),J.rotation.y=oe*Math.PI/2,F.add(J),Pe(F,y,.045,.06,8.96,oe*1.468,2.45,0),Pe(F,y,.06,.055,8.96,oe*1.474,1.585,0);for(let _ of[-4.3,-1.45,.25,1.6,4.3])Pe(F,y,.045,.86,.055,oe*1.466,2.02,_);Pe(F,f,.02,.028,9.2,oe*1.456,1.44,0),Pe(F,f,.02,.028,9.2,oe*1.456,2.82,0);for(let _ of[-3,2.9]){for(let $ of[-1,1])Pe(F,y,.045,2.26,.055,oe*1.466,1.94,_+$*.51);Pe(F,y,.05,.08,1.08,oe*1.468,3.06,_),Pe(F,y,.05,.05,1.06,oe*1.47,.825,_),Pe(F,f,.016,.03,.98,oe*1.462,1.24,_),Pe(F,p,.022,.03,.62,oe*1.476,3.13,_);for(let $ of[-1,1])Pe(F,y,.028,.52,.028,oe*1.48,1.72,_+$*.68)}for(let _ of[-3.75,-1.25,1.25,3.75])Pe(F,f,.018,.3,.05,oe*1.258,.34,_);Pe(F,y,.022,.035,9.28,oe*1.27,.505,0),Pe(F,f,.03,.065,9.32,oe*1.265,.17,0)}let Q=new X(U,p);Q.position.set(0,.18,0),F.add(Q);for(let oe of[-1,1]){Pe(F,f,.06,.1,8.72,oe*1.275,.135,0),Pe(F,y,.02,.03,8.2,oe*1.31,.2,0);for(let ce of[-3.2,3.2])Cn(F,f,.3,.22,1.55,.05,1,oe*1.06,.26,ce),Pe(F,y,.32,.03,.08,oe*1.06,.16,ce+.55),Pe(F,p,.03,.035,.42,oe*1.285,.25,ce)}for(let oe of[-1,1])for(let ce of[-3,2.9]){let me=new X(new ve(.02,2.3,.04),f);me.position.set(oe*1.46,1.95,ce),F.add(me)}for(let oe of[-2.35,2.45]){Cn(F,f,1.38,.1,1.72,.04,1,0,3.31,oe),Cn(F,f,1.18,.3,1.5,.09,2,0,3.47,oe);for(let ce of[-1,1])for(let me=0;me<4;me++)Pe(F,f,.02,.028,.92,ce*.598,3.39+me*.058,oe);for(let ce of[-1,1])for(let me=0;me<3;me++)Pe(F,f,.82,.02,.03,0,3.39+me*.055,oe+ce*.77);Pe(F,y,.32,.025,.44,0,3.63,oe+.3),Pe(F,f,.24,.035,.18,0,3.635,oe-.34)}for(let oe of[-1,1]){Pe(F,f,.055,.06,8.9,oe*.72,3.335,0);for(let ce of[-3.4,-.8,1.8,3.9])Pe(F,y,.11,.035,.1,oe*.72,3.37,ce)}Pe(F,y,.2,.05,.32,.34,3.33,4.05),Pe(F,f,.04,.5,.16,.34,3.6,4.05),Pe(F,p,.05,.04,.08,.34,3.87,4.05),Pe(F,y,.18,.045,.26,-.3,3.325,-4.1),Pe(F,f,.035,.42,.14,-.3,3.56,-4.1);let we=new X(C,f);if(we.position.set(.3,3.4,3.65),we.scale.y=.55,F.add(we),!se){Cn(F,f,1.94,2.16,.68,.14,2,0,1.92,5.64);for(let oe of[5.42,5.64,5.86])Cn(F,f,2,2.22,.06,.1,1,0,1.92,oe);Cn(F,f,2.16,2.62,.1,.12,1,0,1.84,5.31),Cn(F,f,.52,.38,.36,.1,1,0,.58,5.36),Pe(F,y,.2,.16,.24,0,.55,5.74);for(let oe of[-1,1])Pe(F,f,.05,.05,.34,oe*.22,.58,5.46)}if(!G){Cn(F,f,1.94,2.16,.68,.14,2,0,1.92,-5.64);for(let oe of[-5.42,-5.64,-5.86])Cn(F,f,2,2.22,.06,.1,1,0,1.92,oe);Cn(F,f,2.16,2.62,.1,.12,1,0,1.84,-5.31),Cn(F,f,.52,.38,.36,.1,1,0,.58,-5.36),Pe(F,y,.2,.16,.24,0,.55,-5.74);for(let oe of[-1,1])Pe(F,f,.05,.05,.34,oe*.22,.58,-5.46)}if(se){let oe=new X(A,l);oe.scale.set(1.45,1.46,2.1),oe.position.set(0,1.82,5.35),F.add(oe),Ll(F,f,1.452,1.462,.5,1.82,4.72,.022,60),Ll(F,y,1.456,1.466,.5,1.82,4.66,.01,60);let ce=new X(new tt(1.65,.5),d);ce.position.set(0,2.35,7.41),ce.rotation.x=-.28,F.add(ce);let me=new Qe;me.position.set(0,2.35,7.41),me.rotation.x=-.28,F.add(me),Pe(me,y,1.82,.06,.055,0,.285,.02),Pe(me,y,1.82,.06,.055,0,-.285,.02);for(let J of[-1,1])Pe(me,y,.06,.62,.055,J*.88,0,.02);Pe(me,f,.05,.58,.04,0,0,.025),Pe(me,f,.62,.028,.03,-.24,-.16,.06,0,0,.28),Pe(me,f,.08,.05,.04,.1,-.2,.05);for(let J of[-1,1]){Cn(F,f,.36,.3,.16,.09,1,J*.82,1.22,7.28);let _=new X(B,y);_.position.set(J*.82,1.22,7.39),F.add(_),Pe(F,p,.28,.025,.035,J*.82,1.06,7.14);let $=new X(M,g);$.position.set(J*.82,1.22,7.35),F.add($);let Z=an(13628415,2.6,.8);Z.position.set(J*.82,1.22,7.5),F.add(Z)}Cn(F,f,.84,.2,.22,.06,1,0,.87,6.9);for(let J=0;J<3;J++)Pe(F,y,.64,.022,.035,0,.8+J*.058,7.025);Pe(F,f,.03,.16,.05,0,.87,7.02),Cn(F,f,.5,.34,.56,.1,1,0,.58,6.46),Pe(F,y,.18,.14,.22,0,.55,6.82);for(let J of[-1,1])Pe(F,f,.05,.05,.34,J*.2,.58,6.55)}if(G){let oe=new X(A,l);oe.scale.set(1.45,1.46,2.1),oe.position.set(0,1.82,-5.35),F.add(oe),Ll(F,f,1.452,1.462,.5,1.82,-4.72,.022,60),Ll(F,y,1.456,1.466,.5,1.82,-4.66,.01,60);for(let ce of[-1,1]){Cn(F,f,.36,.3,.16,.09,1,ce*.84,1.28,-7.28);let me=new X(B,y);me.position.set(ce*.84,1.28,-7.39),F.add(me),Pe(F,m,.28,.025,.035,ce*.84,1.1,-7.16);let J=new X(M,m);J.position.set(ce*.84,1.28,-7.36),F.add(J);let _=an(16722493,2.3,.75);_.position.set(ce*.84,1.28,-7.5),F.add(_)}Cn(F,f,.84,.2,.22,.06,1,0,.84,-6.9);for(let ce=0;ce<3;ce++)Pe(F,y,.64,.022,.035,0,.77+ce*.058,-7.025);Pe(F,m,.5,.035,.04,0,2.45,-7.25),Cn(F,f,.5,.34,.56,.1,1,0,.58,-6.46),Pe(F,y,.18,.14,.22,0,.55,-6.82);for(let ce of[-1,1])Pe(F,f,.05,.05,.34,ce*.2,.58,-6.55)}Un(F,{name:"train-car"}),c.add(F),z.push(F)}let L=(Y,F)=>{let se=ti(F/o,5e-4,.9995),G=Or(s,se);Y.position.copy(G.p).addScaledVector(G.up,.16),Y.quaternion.copy(G.quaternion)},H={offset:84,speed:8.5},O=Y=>{let F=o+N*S+26,se=(H.offset+Y*H.speed)%F-12;for(let G=0;G<N;G++){let ae=se-G*S,q=ae>4&&ae<o-4;z[G].visible=q,q&&L(z[G],ae)}};O(0),Sn((Y,F)=>O(F))}if(t){let l=new X(new tt(6.4,2.2),Fs(Hr("MAGLEV // LINE 08","CPT HARBOR \xB7 4 MIN"),{intensity:1.5,additive:!0,opacity:.9,flicker:.22,scan:.3,seed:72}));l.position.set(-23.6,10.45,-53.6),l.rotation.y=Math.PI/2+.08,l.renderOrder=2,l.layers.set(1),i.add(l)}return{curve:s,length:o,train:c,guideway:a}}function pb(i){let e=new Rn([new R(61,11.5,-5),new R(49,10.9,-22),new R(38,10.3,-39),new R(27,9.8,-55),new R(15,9.35,-69),new R(1,8.95,-82),new R(-16,8.58,-93),new R(-34.6,8.18,-101.2)],!1,"catmullrom",.3);e.arcLengthDivisions=360;let t=e.getLength(),n=72,s=gt(1318963,{roughness:.34,metalness:.78}),o=gt(1845822,{roughness:.45,metalness:.58}),r=gt(2833753,{roughness:.3,metalness:.83}),a=gt(660256,{roughness:.62,metalness:.35}),c=gt(1252912,{roughness:.55,metalness:.45}),l=gt(13211710,{roughness:.55,metalness:.2,emissive:4860928,emissiveIntensity:.35}),h=new fi({color:9164543,roughness:.06,metalness:.15,transparent:!0,opacity:.18,side:xt,depthWrite:!1,emissive:995670,emissiveIntensity:.8}),f=[],d=[],u=[],p=[],g=[],m=[],y=[],b=[],v=[];for(let L=0;L<n;L++){let H=Vh(e,L/n,(L+1)/n);if(We(f,H,0,-.16,3.7,.3,.08),We(f,H,0,3.08,3.35,.2,.08),We(d,H,-1.66,1.48,.072,2.7,.02),We(d,H,1.66,1.48,.072,2.7,.02),We(g,H,-1.88,-.2,.12,.32,.05),We(g,H,1.88,-.2,.12,.32,.05),We(u,H,-1.79,-.36,.15,.08,.05),We(u,H,1.79,-.36,.15,.08,.05),We(g,H,-1.72,3.07,.14,.26,.05),We(g,H,1.72,3.07,.14,.26,.05),We(g,H,-1.63,3.2,.16,.05,.05),We(g,H,1.63,3.2,.16,.05,.05),We(u,H,-1.67,.1,.09,.08,.05),We(u,H,1.67,.1,.09,.08,.05),We(u,H,-1.67,2.84,.09,.08,.05),We(u,H,1.67,2.84,.09,.08,.05),We(u,H,-1.675,2.56,.05,.055,.05),We(u,H,1.675,2.56,.05,.055,.05),L%2===0)for(let O of[-1,1])Ve(u,H,O*1.675,1.47,0,.075,2.66,.075);for(let O of[-1,1])L%2===0&&Ve(u,H,O*1.45,.56,0,.055,1.12,.055),We(u,H,O*1.45,.64,.045,.045,.05);for(let O of[-1,1])We(u,H,O*.95,-.42,.12,.24,.05);if(We(m,H,0,-.5,.46,.05,.05),We(m,H,-.24,-.42,.04,.16,.05),We(m,H,.24,-.42,.04,.16,.05),We(m,H,-.11,-.44,.08,.08,.05),We(m,H,.11,-.44,.08,.08,.05),L%4===0&&We(g,H,0,-.48,.56,.04,.12),L%2===0&&(We(p,H,0,2.93,.44,.055,.12),We(p,H,0,.035,1.2,.025,.12),We(u,H,-.3,2.985,.06,.085,.05),We(u,H,.3,2.985,.06,.085,.05)),L%4===0)for(let O of[-1,1])Ve(p,H,O*1.05,2.94,0,.16,.028,H.len*.62),Ve(g,H,O*1.05,2.972,0,.24,.045,H.len*.68),Ve(p,H,O*1.36,.03,0,.08,.022,H.len*.5)}let E=24;for(let L=0;L<=E;L++){let H=Vh(e,Math.max(0,L/E-.003),Math.min(1,L/E+.003));We(u,H,-1.7,1.5,.16,2.94,.02),We(u,H,1.7,1.5,.16,2.94,.02),We(u,H,0,3.05,3.55,.16,.02),We(u,H,0,-.02,3.7,.18,.02),Ve(u,H,0,-.4,0,3.5,.08,.16);for(let O of[-1,1])Ve(u,H,O*.95,-.29,0,.08,.16,.12)}for(let L=0;L<E;L++){let H=Or(e,(L+.5)/E),Y=t/E-.12,F=2.5,se=Math.hypot(Y,F),G=Math.atan2(Y,F)*(L%2===0?1:-1);for(let ae of[-1,1])Ve(u,H,ae*1.735,1.47,0,.045,se,.075,G,0,0)}for(let L of[.006,.994]){let H=Or(e,L);for(let O of[-1,1]){Ve(g,H,O*1.84,1.5,0,.22,2.96,.28),Ve(u,H,O*1.66,1.5,0,.12,2.78,.18);for(let Y of[.45,2.55])Ve(g,H,O*1.99,Y,0,.05,.12,.16)}Ve(g,H,0,3.04,0,3.94,.22,.3),Ve(g,H,0,-.08,0,3.94,.2,.32),Ve(u,H,0,2.9,0,3.26,.12,.18);for(let O of[-1,1])Ve(g,H,O*1.62,2.88,0,.42,.3,.22)}let I=new X(pn(f,!1),o);i.add(I);let T=new X(pn(d,!1),h);T.renderOrder=3,i.add(T);let A=new X(pn(u,!1),s);i.add(A);let M=new X(pn(p,!1),St(14218495,2));i.add(M),Li(i,g,r,"skybridge-trim"),Li(i,m,a,"skybridge-cables"),Li(i,y,l,"skybridge-warning");let U=St(fe.cyan,2.5),x=St(fe.pink,2.2);qi(i,e,-1.73,3.18,.075,U,100),qi(i,e,1.73,3.18,.075,U,100),qi(i,e,-1.75,-.3,.065,x,100),qi(i,e,1.75,-.3,.065,x,100),qi(i,e,-1.45,1.05,.035,U,80),qi(i,e,1.45,1.05,.035,U,80);for(let L of[.61,.75,.895]){let H=Or(e,L),O=H.p.y-.42,Y=new ve(.95,O,.95);Y.translate(H.p.x,O/2,H.p.z),b.push(Y);let F=new ve(4.5,.45,.9);F.applyQuaternion(H.quaternion),F.translate(H.p.x,O-.05,H.p.z),b.push(F);let se=new ve(1.8,.42,1.8);se.translate(H.p.x,.21,H.p.z),b.push(se);let G=new Ie(1,Math.max(1.5,O-.6),1,1,.12);G.translate(H.p.x,O/2,H.p.z),v.push(G);let ae=new Ie(1.3,.55,1.3,1,.1);ae.translate(H.p.x,O-.3,H.p.z),v.push(ae);let q=new Ie(1.35,.36,1.35,1,.09);q.translate(H.p.x,.6,H.p.z),v.push(q),Ul(g,H.p.x,.84,H.p.z,1.56,.06,1.56);for(let Q of[-1,1])for(let we of[-1,1])Ul(g,H.p.x+Q*.6,.895,H.p.z+we*.6,.11,.09,.11);for(let Q of[-1,1])Ve(g,H,Q*.55,.96,0,.1,.28,.36),Ve(g,H,0,.96,Q*.55,.36,.28,.1);Wh(v,H,0,O+.06,0,4.74,.3,.98,.08,1);for(let Q of[-2.05,0,2.05])Ve(b,H,Q,O+.24,0,.1,.08,.9);for(let Q of[-1,1]){Ve(g,H,Q*2.3,O-.04,0,.07,.36,.82);for(let we of[-.28,.28])Ve(g,H,Q*2.345,O-.04,we,.02,.08,.08)}for(let Q of[-1,1])Ve(g,H,Q*.84,O-.55,0,1.15,.13,.2,0,0,Q*.78);for(let Q=2.6;Q<O-1.5;Q+=2.8){let we=new Ie(1.1,.16,1.1,1,.05);we.translate(H.p.x,Q,H.p.z),v.push(we)}let j=O-1.25,de=1.2;if(j>de+.6){for(let Q of[-1,1])Ve(g,H,-.64,(de+j)/2,Q*.2,.05,j-de,.05);for(let Q=de+.25;Q<j;Q+=.45)Ve(g,H,-.64,Q,0,.04,.045,.42);for(let Q of[de+.1,(de+j)/2,j-.1])for(let we of[-1,1])Ve(m,H,-.57,Q,we*.2,.16,.055,.055)}Ve(m,H,.55,1.95,0,.04,.6,.56),Ve(y,H,.61,1.95,0,.12,.42,.48);for(let Q of[-.12,0,.12])Ve(m,H,.68,1.95+Q,0,.012,.07,.48);Ve(p,H,.7,2.25,.16,.02,.06,.1),Ve(g,H,.69,1.8,-.18,.02,.16,.04)}Li(i,b,c,"skybridge-supports"),Li(i,v,c,"skybridge-supports-chamfer");let S=[659483,1120295,13228264,1380383,1054752,14411506,1514018],N=new Qe;for(let L=0;L<8;L++){let H=.42+L*.048+L%2*.012,O=Or(e,Math.min(.92,H)),Y=new Qe,F=S[L%S.length],se=F>7829367,G=gt(F,{roughness:se?.55:.7,metalness:se?.12:.05,emissive:se?2437438:0,emissiveIntensity:se?.35:0}),ae=new X(new $n(.2,.62,4,8),G);if(ae.position.y=1.12,Y.add(ae),L%2===0){let Q=new X(new ke(.225,.32,.5,7,1,!0),G);Q.position.y=.82,Y.add(Q)}else{let Q=new X(new ke(.22,.27,.28,7,1,!0),G);Q.position.y=.98,Y.add(Q)}let q=new X(new ke(.19,.235,.12,8,1,!0),G);q.position.y=1.56,Y.add(q);let j=new X(new at(.14,10,8),G);if(j.position.y=1.66,Y.add(j),L%4===0)Pe(Y,G,.27,.045,.3,0,1.785,.02),Pe(Y,G,.24,.03,.12,0,1.775,.18);else if(L%4===2){let Q=new X(new at(.085,8,6),G);Q.position.set(0,1.76,-.12),Y.add(Q)}let de=L%2===0?1:-1;for(let Q of[-1,1]){let we=new X(new $n(.075,.55,3,6),G);we.position.set(Q*.1,.47,de*Q*.12),we.rotation.x=Q*de*.25,Y.add(we),Pe(Y,G,.16,.09,.32,Q*.1,.165,.06+de*Q*.1);let oe=new X(new $n(.06,.42,3,6),G);oe.position.set(Q*.26,1.14,0),oe.rotation.z=Q*.18,oe.rotation.x=Q*.12,Y.add(oe);let ce=new X(new $n(.05,.25,3,6),G);ce.position.set(Q*.285,.86,.1),ce.rotation.x=-.45,ce.rotation.z=Q*.08,Y.add(ce);let me=new X(new at(.055,8,6),G);me.position.set(Q*.285,.72,.21),Y.add(me)}if(L%4===1)Pe(Y,G,.32,.38,.18,0,1.15,-.22),Pe(Y,G,.22,.06,.1,0,1.38,-.2);else if(L%4===2)Pe(Y,G,.14,.28,.34,-.32,.92,.02),Pe(Y,G,.03,.52,.03,-.28,1.24,-.02,0,0,-.25);else if(L%4===3)Pe(Y,G,.34,.24,.08,.32,.66,.22),Pe(Y,G,.18,.05,.06,.32,.81,.22);else{let Q=new X(new ke(.018,.024,.72,5),G);Q.position.set(-.36,.78,.14),Y.add(Q);let we=new X(new ei(.06,.32,6),G);we.position.set(-.36,.52,.14),we.rotation.z=Math.PI,Y.add(we),Pe(Y,G,.06,.08,.08,-.36,1.15,.14)}Y.position.copy(O.p).addScaledVector(O.up,-.13).addScaledVector(O.side,(L%3-1)*.58),Y.quaternion.copy(O.quaternion),Y.rotateY(L%2===0?0:Math.PI),Y.scale.setScalar(.94+L%3*.035),Un(Y,{name:"bridge-person"}),N.add(Y)}Co(N,1),i.add(N);let z=Hr("SKYWALK // 08","PEDESTRIAN LINK \xB7 OPEN"),B=new X(new tt(6.2,2.13),Fs(z,{intensity:1.55,additive:!0,opacity:.9,flicker:.2,scan:.25,seed:92}));B.position.set(35.15,12.52,-42.1),B.rotation.y=-.68,B.renderOrder=4,B.layers.set(1),i.add(B);let C=new Qe;C.name="skywalk-sign-mount",C.position.copy(B.position),C.rotation.y=B.rotation.y,i.add(C),Pe(C,r,5.5,.14,.18,0,1.36,0),Pe(C,s,5.2,.1,.32,0,1.28,0);for(let L of[-1,1]){Pe(C,s,.16,.58,.16,L*2.55,1.08,0),Pe(C,r,.4,.06,.4,L*2.55,.79,0);for(let H of[-.12,.12])Pe(C,a,.05,.05,.05,L*2.55+H,.825,0);Pe(C,s,.06,.7,.1,L*2.28,1.08,0,0,0,L*.65)}for(let L of[-2.3,-.85,.85,2.3])Pe(C,s,.07,.26,.07,L,1.19,0),Pe(C,r,.2,.06,.2,L,1.075,0);return Un(C,{name:"skywalk-sign-mount"}),{curve:e,length:t,glass:T,slab:I}}function mb(){let t=[],n=[],s=[];for(let r=0;r<=68;r++){let a=r/68,c=-2.85+5.2*a,l=Math.pow(a,.64),f=1.22*Math.pow(Math.max(0,Math.sin(Math.PI*l)),.58);for(let d=0;d<=44;d++){let u=d/44,p=u*Math.PI*2,g=Math.cos(p)>0?.74:.86,m=Math.cos(p)*f*g-.06*Math.sin(Math.PI*a),y=Math.sin(p)*f;t.push(c,m,y),n.push(a,u)}}for(let r=0;r<68;r++)for(let a=0;a<44;a++){let c=r*45+a,l=c+44+1;s.push(c,l,c+1,l,l+1,c+1)}let o=new wt;return o.setAttribute("position",new st(t,3)),o.setAttribute("uv",new st(n,2)),o.setIndex(s),o.computeVertexNormals(),o}function Fu(i){let e=new Ii;e.moveTo(i[0][0],i[0][1]);for(let t=1;t<i.length;t+=2)t+1<i.length?e.quadraticCurveTo(i[t][0],i[t][1],i[t+1][0],i[t+1][1]):e.lineTo(i[t][0],i[t][1]);return e.closePath(),e}function Bh(i){return new wr(Fu(i),16)}function kh(i,e=[]){let n=Fu(i).getPoints(24).map(r=>new R(r.x,r.y,0));n.length>1&&n[0].distanceToSquared(n[n.length-1])<1e-8&&n.pop();let s=new Rn(n,!0,"catmullrom",.1),o=[new Wn(s,64,.015,4,!0)];for(let r of e){let a=new Rn(r.map(([c,l])=>new R(c,l,0)),!1,"catmullrom",.25);o.push(new Wn(a,24,.011,4,!1))}return pn(o,!1)}function Fh(i,e,t=1){let n=ti((i+2.85)/5.2,0,1),s=Math.pow(n,.64),r=1.22*Math.pow(Math.max(0,Math.sin(Math.PI*s)),.58)*t,a=Math.cos(e)>0?.74:.86;return new R(i,Math.cos(e)*r*a-.06*Math.sin(Math.PI*n),Math.sin(e)*r)}function Gh(i){let e=ti((i+2.85)/5.2,0,1),t=Math.pow(e,.64);return 1.22*Math.pow(Math.max(0,Math.sin(Math.PI*t)),.58)}function gb(i){let e=new Qe,t=new R(-17.5,49.5,-94);e.position.copy(t),e.scale.setScalar(5.35),e.rotation.z=.1,e.rotation.y=.08,i.add(e);let n={uTime:{value:0},uColorA:{value:new De(37104)},uColorB:{value:new De(8842495)},uIntensity:{value:1.65}},s=new ot({uniforms:n,vertexShader:`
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
    `,transparent:!0,blending:Nn,depthWrite:!1,side:xt,toneMapped:!1,fog:!1}),o=new bt({color:new De(8382719).multiplyScalar(1.2),transparent:!0,opacity:.52,blending:Mn,depthWrite:!1,toneMapped:!1,fog:!1,side:xt}),r=new X(mb(),s);r.renderOrder=6,e.add(r);let a=new Qe;a.position.set(2.1,0,0),e.add(a);let c=new X(new ei(.55,2.2,22,1,!0),s);c.rotation.z=-Math.PI/2,c.scale.set(.82,1,1),c.position.set(1.1,0,0),a.add(c);let l=[[1.72,.06],[2.25,.95],[2.78,1.58],[2.77,.92],[3.12,.34],[2.82,.12],[2.74,-.56],[2.36,-1.08],[1.78,-.1]],h=new X(Bh(l),s);h.position.set(.05,0,0),h.renderOrder=6,a.add(h);let f=new X(kh(l,[[[1.8,.05],[2.3,.72],[2.78,1.5]],[[1.82,-.05],[2.24,-.5],[2.68,-.82]]]),o);f.position.z=.004,f.renderOrder=7,f.castShadow=!1,h.add(f);let d=[[0,.08],[.2,-.45],[.82,-.98],[1.02,-1.16],[.72,-.37],[.32,.1]],u=Bh(d),p=[];for(let C of[-1,1]){let L=new X(u,s);L.position.set(-.55,-.72,C*.8),L.rotation.y=C*.3,L.rotation.x=C*.22,L.rotation.z=-.85,L.renderOrder=6,e.add(L);let H=new X(kh(d,[[[.12,0],[.5,-.5],[.92,-1.02]],[[.2,0],[.42,-.28],[.66,-.6]]]),o);H.position.z=.004,H.renderOrder=7,H.castShadow=!1,L.add(H),p.push(L)}let g=[[0,0],[.12,.26],[.34,.58],[.46,.66],[.42,.34],[.4,0]],m=new X(Bh(g),s);m.position.set(.5,.86,0),m.renderOrder=6,e.add(m);let y=new X(kh(g,[[[.04,.02],[.2,.3],[.42,.58]]]),o);y.position.z=.004,y.renderOrder=7,y.castShadow=!1,m.add(y);let b=St(8844031,1.35);for(let[C,L]of[[-2.25,.48],[-1.5,1.16],[1.15,.8]]){let H=new X(new ut(L,.018,5,44),b);H.rotation.y=Math.PI/2,H.position.x=C,H.scale.y=.82,e.add(H)}let v=[];for(let C of[Math.PI,Math.PI-.32,Math.PI+.32,Math.PI-.62,Math.PI+.62]){let L=[];for(let O=0;O<=28;O++){let Y=-2.35+4.3*O/28;L.push(Fh(Y,C,1.012))}let H=new Rn(L,!1,"catmullrom",.2);v.push(new Wn(H,48,.012,4,!1))}for(let C of[-2.55,-.65,.2,.9,1.55,1.95]){let L=Math.max(.12,Gh(C)*1.018),H=new ut(L,.011,5,40);H.rotateY(Math.PI/2),H.scale(1,.82,1),H.translate(C,0,0),v.push(H)}for(let C of[-2.15,-1.75,-1.35,-.95,-.55,-.15,1.2,1.55,1.9]){let L=Gh(C)*1.012,H=ti((C+2.85)/5.2,0,1),O=L*.74-.06*Math.sin(Math.PI*H),Y=new ve(.3,.05,.42);Y.rotateZ(Math.atan2(Fh(C+.15,0,1.012).y-Fh(C-.15,0,1.012).y,.3)),Y.translate(C,O+.035,0),v.push(Y)}for(let C of[-2.45,1.95]){let L=Gh(C)*1.2,H=new ut(L,.012,5,44);H.rotateY(Math.PI/2),H.scale(1,.84,1),H.translate(C,0,0),v.push(H)}for(let C of[-1,1]){let L=new ut(.135,.016,5,18);L.translate(-1.92,.15,C*1.105),v.push(L)}let E=new X(pn(v,!1),o);E.name="whale-holo-detail",E.renderOrder=7,E.castShadow=!1,E.receiveShadow=!1,e.add(E);let I=new X(new tt(.66,.227),Fs(Hr("BIO-SCAN // 08","MASS 42T \xB7 SIGNAL STABLE"),{intensity:1.25,additive:!0,opacity:.82,flicker:.22,scan:.3,seed:118}));I.position.set(-1.25,.62,1.12),I.rotation.y=.18,I.renderOrder=8,I.layers.set(1),I.castShadow=!1,e.add(I);let T=St(14679551,5);for(let C of[-1,1]){let L=new X(new at(.095,12,9),T);L.position.set(-1.92,.15,C*1.08),e.add(L);let H=new Rn([new R(-2.72,-.06,C*.36),new R(-2.38,-.3,C*.78),new R(-1.8,-.43,C*1),new R(-1.18,-.38,C*1.1)]),O=new X(new Wn(H,20,.018,5,!1),St(10483455,2.2));e.add(O)}let A=an(2871295,26,.11,{renderOrder:1});A.position.set(.5,.4,-1.2),e.add(A);let M=an(5920255,18,.07,{renderOrder:1});M.position.set(1.5,-.6,.5),e.add(M);let U=Rt(808),x=170,S=new Float32Array(x*3);for(let C=0;C<x;C++)S[C*3]=U.range(-20,22),S[C*3+1]=U.range(-9,11),S[C*3+2]=U.range(-7,7);let N=new wt;N.setAttribute("position",new Xt(S,3));let z=new go({map:ps(),color:new De(7138559),size:.42,sizeAttenuation:!0,transparent:!0,opacity:.8,blending:Mn,depthWrite:!1,toneMapped:!1}),B=new Ls(N,z);return B.position.copy(t),B.layers.set(1),i.add(B),Sn((C,L)=>{n.uTime.value=L,e.position.y=t.y+Math.sin(L*.42)*.95+Math.sin(L*.91)*.28,e.position.x=t.x+Math.sin(L*.26)*.8,e.rotation.z=.1+Math.sin(L*.37)*.035,e.rotation.y=.08+Math.sin(L*.22)*.035,a.rotation.z=.22+Math.sin(L*1.15)*.17,a.rotation.y=Math.sin(L*.84)*.12,p[0].rotation.z=-.85+Math.sin(L*1.02)*.12,p[1].rotation.z=-.85-Math.sin(L*1.02+.6)*.12,B.rotation.y=L*.015,B.position.y=t.y+Math.sin(L*.42)*.6,z.opacity=.65+Math.sin(L*1.7)*.12}),{whale:e,holoUniforms:n,tail:a}}function yb(){if(Nl)return Nl;let i=512,e=128,t=Ot(i,e),n=t.getContext("2d");n.clearRect(0,0,i,e);let s=n.createLinearGradient(0,0,i,0);s.addColorStop(0,"rgba(255,255,255,0.95)"),s.addColorStop(.06,"rgba(255,255,255,0.8)"),s.addColorStop(.28,"rgba(255,255,255,0.3)"),s.addColorStop(.62,"rgba(255,255,255,0.08)"),s.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=s,n.fillRect(0,0,i,e),n.globalCompositeOperation="destination-in";let o=n.createLinearGradient(0,0,0,e);return o.addColorStop(0,"rgba(0,0,0,0)"),o.addColorStop(.3,"rgba(0,0,0,0.8)"),o.addColorStop(.5,"rgba(0,0,0,1)"),o.addColorStop(.7,"rgba(0,0,0,0.8)"),o.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=o,n.fillRect(0,0,i,e),Nl=Bt(t),Nl}function vb(i){let e=new Qe,t=new It({color:1451582,roughness:.32,metalness:.82}),n=new It({color:2833756,roughness:.28,metalness:.85}),s=new It({color:662579,roughness:.08,metalness:.6,emissive:new De(i),emissiveIntensity:.7}),o=St(i,4.5),r=St(i,2.2),a=new X(new Ie(4.6,.48,1,3,.2),t);a.position.set(-.15,0,0),e.add(a);let c=new X(new at(.45,16,10),t);c.scale.set(2.1,.72,.94),c.position.set(-2.35,0,0),e.add(c);let l=new X(new at(.28,14,9),s);l.scale.set(1.65,.7,.82),l.position.set(-.95,.26,0),e.add(l),Pe(e,t,3.4,.06,.2,-.05,.255,0);for(let C of[-1,1]){Pe(e,n,3.5,.05,.05,-.1,.08,C*.505);for(let L=0;L<3;L++)Pe(e,n,.26,.026,.03,.7+L*.14,.05,C*.515);Pe(e,t,.42,.1,.08,-1.45,0,C*.52),Pe(e,n,.34,.02,.03,-1.45,.045,C*.565)}let h=new X(new ut(.41,.018,5,28),n);h.rotation.y=Math.PI/2,h.scale.y=.76,h.position.x=-2.1,e.add(h);for(let C of[-1.25,-.72]){let L=Math.sqrt(Math.max(0,1-Math.pow((C+.95)/.462,2))),H=.28*.82*L,O=.28*.7*L,Y=[];for(let F=0;F<=10;F++){let se=-Math.PI/2+Math.PI*F/10;Y.push(new R(C,.26+O*Math.cos(se),H*Math.sin(se)))}Ou(e,n,Y,.018,5,14,!1)}{let C=[];for(let L=0;L<=8;L++){let H=-1.36+.8*L/8,O=Math.sqrt(Math.max(0,1-Math.pow((H+.95)/.462,2)));C.push(new R(H,.26+.196*O,0))}Ou(e,n,C,.016,5,16,!1)}let f=new Ii;f.moveTo(-1.15,.35),f.lineTo(-.35,3.1),f.lineTo(1.85,2.75),f.lineTo(1.25,.35),f.closePath();let d=new Mo(f,{depth:.06,bevelEnabled:!0,bevelSegments:1,bevelSize:.012,bevelThickness:.012,curveSegments:1});d.translate(0,0,-.03);let u=new It({color:1121584,roughness:.34,metalness:.8,side:xt});for(let C of[1,-1]){let L=new X(d,u);L.rotation.x=Math.PI/2,L.scale.y=C,L.position.y=-.06,e.add(L);for(let Y of[1,1.7,2.4]){let F=-1.15+(Y-.35)*.29090909090909095,se=1.25+(Y-.35)*(.6/2.4);Pe(e,n,se-F-.12,.028,.055,(F+se)/2,-.012,C*Y)}Pe(e,n,.07,.035,2.864,-.75,-.012,C*1.725,0,C*.283,0),Pe(e,t,.05,.03,2.474,1.55,-.012,C*1.55,0,C*.245,0);let H=new X(new ve(2.1,.035,.07),r);H.position.set(.15,-.008,C*2.9),H.rotation.y=C*-.25,e.add(H),Pe(e,n,.16,.05,.14,.75,0,C*2.92);let O=an(C>0?16724804:4521881,.95,.8);O.position.set(.75,.03,C*2.96),e.add(O)}let p=new Ii;p.moveTo(1.15,.25),p.lineTo(1.9,.95),p.lineTo(2.1,.28),p.closePath();let g=new Mo(p,{depth:.05,bevelEnabled:!0,bevelSegments:1,bevelSize:.01,bevelThickness:.01,curveSegments:1});g.translate(0,0,-.025);let m=new X(g,u);m.position.set(.1,.15,0),e.add(m),Pe(e,n,1.03,.045,.06,1.625,.75,0,0,0,.75),Pe(e,t,.85,.07,.12,1.65,.36,0);let y=new ke(.21,.24,1.65,12);y.rotateZ(Math.PI/2);let b=new ke(.16,.2,.18,14);b.rotateZ(Math.PI/2);let v=new ut(.225,.022,6,18);v.rotateY(Math.PI/2);let E=new ut(.195,.024,6,18);E.rotateY(Math.PI/2);let I=new ke(.18,.2,.06,14);I.rotateZ(Math.PI/2);let T=[];for(let C of[-1,1]){let L=new X(y,n);L.position.set(1.5,-.07,C*.85),e.add(L);let H=new X(b,o);H.position.set(2.42,-.07,C*.85),e.add(H);let O=new X(v,n);O.position.set(.69,-.07,C*.85),e.add(O);let Y=new X(I,t);Y.position.set(.665,-.07,C*.85),e.add(Y);let F=new X(E,n);F.position.set(2.52,-.07,C*.85),e.add(F);for(let G=0;G<3;G++)Pe(e,n,.14,.022,.16,1.02+G*.14,.145,C*.85);Pe(e,n,.95,.17,.2,1.3,.2,C*.85),Pe(e,n,1,.05,.26,1.3,.155,C*.85);let se=an(i,2.7,.9);se.position.set(2.75,-.07,C*.85),e.add(se),T.push(se)}for(let C of[-1,1]){Pe(e,n,1.15,.05,.07,-.05,-.34,C*.28),Pe(e,n,.22,.05,.07,-.63,-.315,C*.28,0,0,-.35),Pe(e,n,.22,.05,.07,.53,-.315,C*.28,0,0,.35);for(let L of[-.32,.22])Pe(e,n,.05,.14,.05,L,-.285,C*.28)}Pe(e,t,.56,.16,.3,-.5,-.31,0);let A=new X(new at(.075,10,7),o);A.scale.y=.6,A.position.set(-.5,-.4,0),e.add(A),Pe(e,n,.22,.05,.18,.9,.27,0),Pe(e,t,.04,.36,.12,.9,.44,0),Pe(e,r,.05,.035,.05,.9,.63,0);let M=new X(new ke(.012,.018,.42,5),n);M.position.set(-1.55,.45,-.15),M.rotation.z=.18,e.add(M);let U=an(16724804,1.3,.8);U.position.set(2,.34,0),e.add(U);let x=new bt({map:yb(),color:new De(i).multiplyScalar(1.7),transparent:!0,opacity:.72,blending:Mn,depthWrite:!1,side:xt,toneMapped:!1,fog:!1}),S=30,N=new tt(S,3.2),z=new X(N,x);z.position.set(2.55+S/2,-.05,0),z.layers.set(1),z.userData.trail=!0,z.userData.noBounds=!0,e.add(z);let B=new X(N,x);return B.rotation.x=Math.PI/2,B.position.set(2.55+S/2,-.07,0),B.layers.set(1),B.userData.trail=!0,B.userData.noBounds=!0,e.add(B),Un(e,{name:"craft"}),e.scale.setScalar(.82),{group:e,glowSprites:T,trailMat:x}}function xb(i){let e=Rt(9917),n=[{start:[-84,71,-92],end:[88,76,-108],speed:25,phase:.12,color:5564671},{start:[91,63,-68],end:[-88,68,-86],speed:21,phase:.58,color:16754250},{start:[-75,88,-150],end:[76,83,-162],speed:24,phase:.38,color:6744319},{start:[10,60,-54],end:[96,72,-126],speed:18,phase:.72,color:16734158},{start:[-104,59,-154],end:[-18,68,-68],speed:17,phase:.84,color:16756826},{start:[89,79,-146],end:[8,71,-62],speed:16,phase:.24,color:6220287}].map(s=>{let{group:o,glowSprites:r,trailMat:a}=vb(s.color);Co(o,1),i.add(o);let c=new R(...s.start),l=new R(...s.end);return{cfg:s,group:o,glowSprites:r,trailMat:a,start:c,end:l}});return Sn((s,o)=>{for(let r of n){let{cfg:a,group:c,start:l,end:h}=r,f=l.distanceTo(h),d=((a.phase+o*a.speed/f)%1+1)%1;c.position.lerpVectors(l,h,d);let u=h.x-l.x,p=h.z-l.z;c.rotation.y=Math.atan2(p,-u),c.rotation.z=Math.sin(o*.5+a.phase*8)*.1,c.position.y+=Math.sin(o*.9+a.phase*12)*.3;let g=.86+.14*Math.sin(o*26+a.phase*30)*Math.sin(o*7.3+a.phase);for(let m of r.glowSprites)m.material.opacity=.72+.2*g;r.trailMat.opacity=.56+.16*g}}),n}function Gu(i){let e=new Qe;e.name="transit",i.add(e);let t=ub(e),n=pb(e),s=gb(e),o=xb(e);return{group:e,guideway:t,bridge:n,whale:s,flyers:o}}var lb,Bu,RE,Dl,AE,CE,zu,Oh,PE,IE,DE,LE,Nl,Vu=pt(()=>{Et();Do();Lo();Di();zr();Ho();lb=new R(0,0,1),Bu=new R(0,1,0),RE=new R(1,0,0),Dl=new R,AE=new R,CE=new R,zu=new R,Oh=new R,PE=new R,IE=new R,DE=new En,LE=new $e;Nl=null});function Ft(i,e=.6,t=.15){let n=`${i}:${e}:${t}`;return Xh.has(n)||Xh.set(n,new It({color:i,roughness:e,metalness:t})),Xh.get(n)}function bb(i){return Yh.has(i)||Yh.set(i,new It({color:i,roughness:.78,metalness:.08,side:xt})),Yh.get(i)}function Mb(){if(Hl)return Hl;let i=Ot(128,128),e=i.getContext("2d"),t=e.createRadialGradient(64,64,4,64,64,64);return t.addColorStop(0,"rgba(0,0,0,0.8)"),t.addColorStop(.45,"rgba(0,0,0,0.5)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),Hl=Bt(i),Hl}function qh(i,e,t,n,s,o,r=0,a=.62){let c=new Qe;c.position.set(e,t,n),c.rotation.y=r;let l=new tt(s,o),h=new bt({map:Mb(),color:0,transparent:!0,opacity:a,depthWrite:!1,toneMapped:!1}),f=new X(l,h);return f.rotation.x=-Math.PI/2,f.layers.set(1),c.add(f),c.layers.set(1),i.add(c),c}function jt(i,e,t,n,s=10){let r=new R().subVectors(e,i).length(),a=new X(new ke(t,t,r,s),n);return Gs(a,i,e),a}function Zi(i,e,t,n,s,o,r,a=10){Zh.subVectors(t,e),Wu.copy(e).addScaledVector(Zh,n);let c=new X(new ut(s,o,4,a),r);return c.position.copy(Wu),c.quaternion.setFromUnitVectors(Yu,Zh.normalize()),i.add(c),c}function vs(i,e,t,n,s=10,o=5){let r=new Rn(e),a=new X(new Wn(r,s,t,o,!1),n);return i.add(a),a}function Xu(i={}){let{hero:e=!1,bodyColor:t=1057085,accent:n=fe.cyan,rider:s=e,deliveryBox:o=e,kickstand:r=!1,kickstandLean:a=0}=i,c=new Qe,l=[],h=Ft(329483,.86,.02),f=new It({color:2898510,roughness:.26,metalness:.92}),d=new It({color:t,roughness:.24,metalness:.72}),u=new It({color:659739,roughness:.34,metalness:.64}),p=new It({color:1910840,roughness:.42,metalness:.82}),g=new It({color:10071494,roughness:.18,metalness:.96}),m=new It({color:461586,roughness:.68,metalness:.08}),y=St(n,3.2),b=St(16720436,e?4.2:1.6),v=St(16753980,e?2.8:.9),E=St(15924223,e?4.5:.8),I=St(n,2.8),T=Ft(1186341,.42,.82),A=Ft(791065,.84,.03),M=Ft(8293276,.28,.92),U=Ft(1581617,.62,.12),x=Ft(1778994,.52,.78),S=Ft(659479,.62,.1),N=Ft(791067,.52,.42),z=Ft(10465989,.4,.3),B=new bt({color:7723519,toneMapped:!1,side:xt}),C=(_,$=0,Z=0,te=0,ye=0,_e=0,Se=0)=>{let D=_.isMesh?_:new X(_,u);return D.position.set($,Z,te),D.rotation.set(ye,_e,Se),c.add(D),D},L=(_,$=.23,Z=!1)=>{let te=new Qe,ye=new X(new ut(_*.7,_*.3,14,32),h);ye.rotation.y=Math.PI/2,ye.scale.z=$/.26,te.add(ye);let _e=new ut(_*.86,_*.028,5,26);for(let ze of[-1,1]){let Ae=new X(_e,A);Ae.rotation.y=Math.PI/2,Ae.position.x=ze*$*.4,te.add(Ae)}let Se=new ve($*.52,_*.05,_*.12),D=14;for(let ze=0;ze<D;ze++){let Ae=ze/D*Ni,rt=new X(Se,A);rt.position.set(0,Math.cos(Ae)*_*.982,Math.sin(Ae)*_*.982),rt.rotation.x=Ae,te.add(rt)}let w=new X(new ke(_*.42,_*.42,$*.66,24,1,!0),f);w.rotation.z=Math.PI/2,te.add(w);let k=new ut(_*.42,_*.025,5,26);for(let ze of[-1,1]){let Ae=new X(k,f);Ae.rotation.y=Math.PI/2,Ae.position.x=ze*$*.33,te.add(Ae)}let ee=new X(new ke(_*.17,_*.17,$*.5,14),f);ee.rotation.z=Math.PI/2,te.add(ee);let pe=new X(new ke(_*.085,_*.085,$*.66,10),g);pe.rotation.z=Math.PI/2,te.add(pe);let he=new X(new ke(_*.05,_*.05,$+.16,8),T);he.rotation.z=Math.PI/2,te.add(he);let Ee=new ke(_*.085,_*.085,.03,6);for(let ze of[-1,1]){let Ae=new X(Ee,g);Ae.rotation.z=Math.PI/2,Ae.position.x=ze*($*.5+.06),te.add(Ae)}let Re=new ve(.044,_*.36,.034);for(let ze=0;ze<5;ze++){let Ae=new X(Re,f);Ae.position.y=_*.28,Ae.rotation.x=ze/5*Math.PI,te.add(Ae)}let Te=new ve(.028,_*.3,.026);for(let ze=0;ze<5;ze++){let Ae=new X(Te,T);Ae.position.y=_*.28,Ae.rotation.x=ze/5*Math.PI+Math.PI/5,te.add(Ae)}let Ze=$*.28,xe=new X(new ke(_*.32,_*.32,.012,26),M);xe.rotation.z=Math.PI/2,xe.position.x=Ze,te.add(xe);let Ne=new X(new ut(_*.325,_*.016,4,26),M);Ne.rotation.y=Math.PI/2,Ne.position.x=Ze,te.add(Ne);let je=new X(new ut(_*.18,_*.026,4,18),f);if(je.rotation.y=Math.PI/2,je.position.x=Ze,te.add(je),Z){let ze=new X(new ke(_*.26,_*.26,.022,20),M);ze.rotation.z=Math.PI/2,ze.position.x=-$*.26,te.add(ze)}return Un(te,{name:"bike-wheel"}),te},H=L(.43,.27,!0);H.position.set(0,.43,.58),c.add(H),l.push(H);let O=L(.415,.2);O.position.set(0,.415,-.86),c.add(O),l.push(O);let Y=(_,$,Z,te)=>{let ye=te*.28+.012,_e=_+Z*.24,Se=$-Z*.19;C(new Ie(.06,.13,.09,1,.02),ye,_e,Se,.62).material=f,C(new ve(.066,.025,.06),ye,_e+.04,Se).material=y,C(new ke(.016,.016,.075,8),ye,_e-.045,Se+.01,0,0,Math.PI/2).material=g};Y(.43,.58,.43,.27),Y(.415,-.86,.415,.2);let F=C(new ve(.075,.11,1.05),-.19,.52,.25),se=C(new ve(.075,.11,1.05),.19,.52,.25);F.rotation.x=.09,se.rotation.x=.09,C(new ve(.08,.08,.95),-.25,.5,.14),C(new ke(.025,.025,.95,8),-.28,.48,.3,Math.PI/2),C(new ke(.017,.017,.86,6),-.29,.61,.17,Math.PI/2).material=T,C(new Ie(.04,.055,.74,1,.018),-.295,.555,.34).material=T,C(new Ie(.09,.1,.12,1,.02),-.255,.53,.79).material=T;for(let _ of[-1,1])C(new ke(.07,.07,.035,12),_*.235,.525,.22,0,0,Math.PI/2).material=T,C(new ve(.04,.045,.16),_*.22,.52,.72).material=T;let G=new X(new Ie(.48,.44,.58,3,.1),p);C(G,0,.7,-.06);for(let _ of[-1,1]){let $=new X(new ke(.16,.18,.06,18),g);C($,_*.265,.7,-.02,0,0,Math.PI/2);let Z=new X(new ke(.055,.055,.07,10),f);C(Z,_*.305,.7,-.02,0,0,Math.PI/2)}C(new ve(.38,.34,.16),0,.86,.33,-.35),C(new ve(.1,.58,.12),0,.72,-.5,.28),C(new ve(.44,.09,.5),0,.51,-.22);for(let _=0;_<5;_++)C(new ve(.52,.018,.36),0,.545+_*.065,-.02).material=x;for(let _ of[-1,1]){for(let[$,Z]of[[.56,-.27],[.56,.15],[.84,-.27],[.84,.15]])C(new ke(.02,.02,.04,6),_*.268,$,Z,0,0,Math.PI/2).material=g;for(let $=0;$<3;$++){let Z=.4+$/3*Ni;C(new ke(.016,.016,.03,6),_*.302,.7+Math.cos(Z)*.11,-.02+Math.sin(Z)*.11,0,0,Math.PI/2).material=g}}C(new ke(.03,.03,.04,8),0,.47,.12).material=g,C(new ve(.36,.28,.06),0,.78,-.6,.16);for(let _=0;_<3;_++)C(new ve(.3,.03,.02),0,.7+_*.075,-.635,.16).material=y;for(let _=0;_<5;_++)C(new ve(.014,.22,.012),-.12+_*.06,.78,-.629,.16).material=T;for(let _ of[-1,1])C(new Ie(.06,.3,.34,1,.025),_*.215,.8,-.55,.16).material=d,C(new ve(.012,.06,.2),_*.249,.84,-.55,.16).material=y;let ae=new X(new at(.35,26,16),d);C(ae,0,1.03,-.22,0,0,0),ae.scale.set(1,.82,1.68),C(new X(new ke(.065,.065,.035,14),f),0,1.327,-.28),C(new ut(.075,.013,5,18),0,1.328,-.28,Math.PI/2),C(new ve(.03,.022,.06),.075,1.332,-.28).material=g;for(let _ of[-1,1])C(new ve(.018,.06,.74),_*.29,1.03,-.25,.08,0,_*-.22).material=y;vs(c,[new R(0,1.232,-.65),new R(0,1.3,-.45),new R(0,1.322,-.28),new R(0,1.315,-.08),new R(0,1.278,.1),new R(0,1.247,.18)],.02,U,12,5);for(let _ of[-1,1])C(new Ie(.05,.12,.2,1,.022),_*.3,.925,.06).material=U;let q=new X(new Ie(.39,.14,.7,3,.07),m);C(q,0,1.11,.3);let j=new X(new Ie(.32,.21,.52,3,.08),d);C(j,0,1.06,.7,-.1),C(new X(new Ie(.29,.07,.5,2,.03),h),0,.86,.72,.06);for(let _ of[-1,1])C(new ve(.01,.045,.62),_*.197,1.105,.3).material=U,C(new ve(.012,.07,.16),_*.163,1.058,.78,-.1).material=T;C(new ve(.4,.016,.05),0,1.186,.34).material=U,C(new ve(.24,.013,.07),0,.956,.88,-.1).material=y,C(new Ie(.31,.09,.055,1,.022),0,1.11,.955).material=T,C(new ve(.27,.055,.045),0,1.11,.985).material=b;for(let _ of[-1,1])C(new at(.035,10,8),_*.32,1.02,.93).material=v,C(new Ie(.06,.06,.07,1,.02),_*.32,1.02,.9).material=N,C(new ve(.05,.035,.05),_*.2,.93,.98).material=f,c.add(jt(new R(_*.27,1.035,.955),new R(_*.31,1.025,.925),.01,T,6));let de=new bt({map:Eu(),toneMapped:!1,color:new De(.92,.92,.92),side:xt}),Q=C(new Ie(.39,.2,.022,1,.025),0,.842,.992,-.12);Q.material=T;let we=C(new tt(.34,.17),0,.838,1.015,-.12);we.material=de,C(new ve(.37,.045,.045),0,.935,.995,.08);for(let _ of[-1,1])C(new ke(.012,.012,.02,6),_*.14,.87,1.025,Math.PI/2).material=g;if(e){let _=an(16720436,1.4,.6);_.position.set(0,1.1,1.05),c.add(_)}c.add(jt(new R(.18,.58,.05),new R(.29,.5,.55),.055,f)),c.add(jt(new R(.29,.5,.55),new R(.33,.56,1),.075,f)),c.add(jt(new R(.33,.56,1),new R(.335,.575,1.12),.09,g)),c.add(jt(new R(-.18,.56,.08),new R(-.27,.52,.95),.045,f));let oe=C(new cs(.074,16),.336,.575,1.125,0,0,0);oe.material=Ft(132104,.9,.1);{let _=new R(.29,.5,.55),$=new R(.33,.56,1),Z=new R(.335,.575,1.12);Zi(c,_,$,.12,.083,.011,T,14),Zi(c,_,$,.88,.085,.011,T,14),Zi(c,$,Z,.6,.099,.012,g,14),C(new Ie(.09,.02,.34,1,.01),.372,.645,.77,-.13).material=T;for(let te of[.65,.89])C(new ve(.03,.04,.035),.36,.615,te).material=T;C(new Ie(.03,.16,.05,1,.012),.315,.68,.86).material=T}for(let _ of[-1,1])C(new ke(.025,.025,.2,8),_*.34,.415,.18,0,0,Math.PI/2),C(new Ie(.045,.15,.13,1,.02),_*.25,.395,.175).material=T,C(new Ie(.02,.1,.16,1,.01),_*.3,.48,.18).material=T,C(new ke(.03,.03,.035,8),_*.442,.415,.18,0,0,Math.PI/2).material=h,c.add(jt(new R(_*.32,.39,.09),new R(_*.42,.33,.015),.011,g,6)),C(new ke(.018,.018,.055,8),_*.425,.33,.012,0,0,Math.PI/2).material=h;for(let _ of[-1,1]){c.add(jt(new R(_*.13,1,-.65),new R(_*.13,.44,-.86),.038,g)),c.add(jt(new R(_*.13,.72,-.75),new R(_*.13,.38,-.87),.052,f));let $=new R(_*.13,1,-.65),Z=new R(_*.13,.44,-.86);Zi(c,$,Z,.33,.054,.014,T,12),Zi(c,$,Z,.42,.056,.018,h,12),C(new ke(.04,.04,.035,10),_*.13,1.015,-.644).material=g,C(new Ie(.07,.08,.1,1,.02),_*.155,.42,-.86).material=T,C(new ke(.028,.028,.03,8),_*.19,.42,-.86,0,0,Math.PI/2).material=g,c.add(jt(new R(_*.14,.64,-.79),new R(_*.155,.84,-.61),.011,T,6))}C(new X(new Ie(.32,.08,.58,2,.06),d),0,.86,-.84,.08),C(new ve(.2,.012,.06),0,.92,-1.05,.08).material=y,C(new Ie(.34,.05,.11,1,.02),0,.985,-.662,-.36).material=u,C(new Ie(.34,.055,.12,1,.02),0,.815,-.718,-.36).material=u,c.add(jt(new R(0,.83,-.71),new R(0,.99,-.658),.062,T,12));for(let _ of[-1,1])C(new ke(.017,.017,.045,6),_*.17,.985,-.662,0,0,Math.PI/2).material=g,C(new ke(.017,.017,.045,6),_*.17,.815,-.718,0,0,Math.PI/2).material=g;C(new X(new Ie(.4,.44,.28,3,.1),d),0,1.06,-.82,.22),C(new ve(.28,.08,.05),0,1.22,-.93,.25).material=y;let ce=C(new at(.105,16,10),0,1.02,-1,0,0,0);ce.scale.set(1.1,1,.62),ce.material=E,C(new ut(.113,.018,5,22),0,1.02,-.997).material=T;for(let _ of[-1,1])C(new at(.026,8,6),_*.207,1.05,-.9).material=v,C(new Ie(.03,.05,.06,1,.012),_*.2,1.05,-.875).material=N;if(e){let _=an(15202559,1.9,.7);_.position.set(0,1.02,-1.08),c.add(_)}c.add(jt(new R(-.4,1.28,-.79),new R(.4,1.28,-.79),.025,f));for(let _ of[-1,1])c.add(jt(new R(_*.28,1.28,-.8),new R(_*.4,1.31,-.79),.036,h)),c.add(jt(new R(_*.34,1.3,-.8),new R(_*.46,1.42,-.8),.014,f)),C(new X(new Ie(.15,.085,.035,2,.03),u),_*.46,1.45,-.81,0,_*.18,0),C(new tt(.115,.055),_*.46,1.45,-.79,0,0,0).material=B,C(new ke(.034,.034,.04,10),_*.425,1.285,-.79,0,0,Math.PI/2).material=g,c.add(jt(new R(_*.3,1.285,-.765),new R(_*.43,1.26,-.72),.009,g,6)),C(new at(.014,6,5),_*.43,1.26,-.72).material=g,C(new Ie(.055,.055,.08,1,.02),_*.3,1.315,-.755).material=T,C(new ke(.03,.03,.035,10),_*.3,1.35,-.755).material=h,C(new at(.024,6,5),_*.34,1.3,-.8).material=T,c.add(jt(new R(_*.12,1.12,-.72),new R(_*.17,1.275,-.78),.022,T,8)),vs(c,[new R(_*.29,1.25,-.79),new R(_*.27,1.2,-.87),new R(_*.18,1.14,-.9),new R(_*.12,1.08,-.92)],.007,S,10,4);C(new ve(.24,.035,.12),0,1.35,-.78,-.35),C(new ve(.18,.012,.075),0,1.376,-.783,-.35).material=St(6940159,1.6);let me=new fi({color:7125224,roughness:.08,metalness:.2,transparent:!0,opacity:.26,side:xt,depthWrite:!1});C(new X(new tt(.42,.42),me),0,1.38,-.93,-.38);for(let _ of[-1,1])C(new ve(.035,.04,.03),_*.17,1.2,-.87,-.38).material=T;if(C(new ve(.36,.045,.85),0,.27,.15).material=I,C(new ve(.1,.035,.6),.32,.34,.12).material=I,o){let _=Ch("rear"),$=Ch("side"),Z=new It({map:_,emissiveMap:_,emissive:16777215,emissiveIntensity:.42,roughness:.58,metalness:.1}),te=new It({map:$,emissiveMap:$,emissive:16777215,emissiveIntensity:.36,roughness:.6,metalness:.1}),ye=[te,te,u,u,Z,te],_e=new ve(.82,.74,.72),Se=new X(_e,ye);C(Se,0,1.62,.69,-.02,0,0);for(let D of[-1,1])for(let w of[-1,1]){C(new Ie(.05,.78,.05,1,.02),D*.41,1.62,.69+w*.36).material=u;for(let k of[-1,1])C(new Ie(.075,.075,.075,1,.02),D*.402,1.62+k*.368,.69+w*.352).material=T}C(new Ie(.85,.045,.75,1,.02),0,1.988,.69).material=u;for(let D of[-1,1])C(new ke(.022,.022,.12,8),D*.22,1.995,1.045,0,0,Math.PI/2).material=g,C(new Ie(.05,.1,.03,1,.012),D*.27,1.86,1.052).material=T,C(new ve(.06,.035,.018),D*.27,1.86,1.07).material=g,C(new ve(.012,.04,.72),D*.421,1.29,.69).material=z;C(new ve(.84,.04,.012),0,1.29,1.056).material=z,C(new ve(.76,.055,.62),0,1.22,.62);for(let D of[-1,1]){C(new ve(.04,.12,.72),D*.3,1.14,.67).material=T,c.add(jt(new R(D*.3,1.2,.96),new R(D*.24,1.08,.8),.012,T,6));for(let w of[.42,.4+.5])C(new ke(.034,.034,.028,10),D*.32,1.258,w).material=h}C(new ve(.82,.045,.04),0,1.25,.98).material=T}else{C(new Ie(.34,.035,.36,1,.015),0,1.02,.82).material=u,C(new ve(.12,.025,.012),0,1.04,1.005).material=b;for(let _ of[-1,1])c.add(jt(new R(_*.14,1.02,.78),new R(_*.2,.98,.62),.01,T,6))}for(let _ of[-1,1])c.add(jt(new R(_*.17,1.11,.5),new R(_*.19,1.17,.86),.012,T,8));c.add(jt(new R(-.19,1.17,.86),new R(.19,1.17,.86),.012,T,8));let J=new X(new ut(.48,.04,5,16,Math.PI*.7),u);J.position.set(0,.43,.58),J.rotation.set(.12*Math.PI,Math.PI/2,0),c.add(J),C(new Ie(.28,.045,.09,1,.02),0,.605,.14,.9).material=T;for(let _ of[-1,1])c.add(jt(new R(_*.14,.6,.16),new R(_*.19,.54,.32),.012,T,6));if(s){let _=Ft(527638,.58,.18),$=Ft(461586,.8,.06),Z=Ft(329999,.65,.1),te=Ft(263948,.55,.16),ye=new It({color:529446,roughness:.2,metalness:.7}),_e=new fi({color:397340,roughness:.06,metalness:.7,clearcoat:1}),Se=new R(0,1.3,.12),D=new R(0,1.8,-.14),w=new R().subVectors(D,Se),k=w.length();w.normalize();let ee=Ur(Se,D,.225,_,12);c.add(ee);for(let[Ee,Re]of[[.38,n],[.62,16777215]]){let Te=new X(new ut(.233,.011,5,24),St(Re,Ee>.5?1.1:2.2));Te.position.copy(Se).addScaledVector(w,k*Ee),Te.quaternion.setFromUnitVectors(Yu,w),c.add(Te)}C(new ke(.09,.1,.16,12),0,1.88,-.16).material=_,C(new X(new at(.235,24,18),ye),0,2.05,-.2).scale.set(.95,1.02,1.05),C(new X(new at(.238,18,12,Math.PI*.58,Math.PI*.84,Math.PI*.34,Math.PI*.25),_e),0,2.05,-.2).scale.set(.95,1.02,1.05),C(new ve(.24,.032,.022),0,2.075,.036).material=St(n,2.6),C(new ve(.065,.11,.02),.08,2,.076,.25).material=St(n,1.9),C(new ve(.065,.11,.02),-.08,2,.076,.25).material=St(n,1.9);for(let[Ee,Re,Te]of[[-.08,2.22,.02],[0,2.235,.06],[.08,2.22,.02]])C(new Ie(.045,.018,.1,1,.009),Ee,Re,Te,.3).material=x;C(new Ie(.205,.07,.09,1,.025),0,1.9,-.33).material=T;for(let Ee of[-1,1])C(new Ie(.052,.085,.1,1,.018),Ee*.225,2.01,-.18).material=T;C(new ke(.007,.007,.22,6),.24,2.17,-.17,0,0,.12).material=T,C(new at(.014,6,5),.253,2.28,-.17).material=y,vs(c,[new R(0,1.33,-.055),new R(0,1.55,-.205),new R(0,1.75,-.295)],.0075,U,10,4),C(new Ie(.105,.085,.05,1,.02),.13,1.43,-.175,.25).material=U;for(let Ee of[-1,1]){let Re=new R(Ee*.24,1.75,-.1),Te=new R(Ee*.33,1.52,-.39),Ze=new R(Ee*.38,1.29,-.78);c.add(Ur(Re,Te,.078,_,8)),c.add(Ur(Te,Ze,.066,_,8));let xe=C(new at(.07,10,8),Ze.x,Ze.y,Ze.z);xe.material=Z,xe.scale.set(1.05,.85,1.25),C(new Ie(.17,.085,.185,1,.035),Ee*.235,1.755,-.105,.05,0,Ee*.06).material=U,C(new at(.086,10,8),Te.x,Te.y,Te.z).material=U,Zi(c,Re,Te,.9,.079,.011,U,10),Zi(c,Te,Ze,.88,.069,.011,U,10),Zi(c,Te,Ze,.97,.071,.006,z,12)}for(let Ee of[-1,1]){let Re=new R(Ee*.16,1.28,.12),Te=new R(Ee*.32,.93,-.14),Ze=new R(Ee*.33,.57,.12);c.add(Ur(Re,Te,.105,$,8)),c.add(Ur(Te,Ze,.082,$,8));let xe=C(new X(new Ie(.14,.12,.31,2,.045),te),Ee*.34,.5,.17,.08);xe.rotation.y=Ee*.12,C(new at(.098,10,8),Te.x,Te.y,Te.z).material=$,C(new Ie(.135,.09,.16,1,.03),Ee*.32,.945,-.2,.32).material=U,C(new Ie(.15,.032,.33,1,.015),Ee*.34,.456,.17,0,Ee*.12,0).material=h,C(new Ie(.143,.065,.075,1,.02),Ee*.34,.48,.305,0,Ee*.12,0).material=U,C(new Ie(.13,.055,.075,1,.02),Ee*.34,.48,.045,0,Ee*.12,0).material=U}C(new ut(.19,.035,6,20,Math.PI),0,1.83,-.15,.5,0,0).material=_}if(e){let _=new Os(n,18,5.5,2);_.position.set(0,.38,.25),c.add(_);let $=new Os(16720952,10,4.5,2);$.position.set(0,1.12,1.08),c.add($)}if(r){let _=Ft(1779255,.4,.8),$=.44,Z=.26,te=a||0,ye=.43*(1-Math.cos(te)),_e=-($*Math.sin(te)+ye)/Math.cos(te),Se=new R(.145,.445,.2),D=new R($,_e+.022,Z);C(new Ie(.075,.12,.11,1,.025),.115,.47,.2).material=T,C(new ke(.034,.034,.095,10),.17,.44,.208,0,0,Math.PI/2).material=_,c.add(jt(Se,D,.022,_,8)),c.add(jt(Se.clone().lerp(D,.62),D,.015,g,8));for(let w=0;w<5;w++)Zi(c,Se,D,.1+w*.055,.029,.006,g,10);C(new Ie(.13,.03,.2,1,.012),$,_e+.015,Z,0,0,-te).material=h,C(new ve(.1,.012,.16),$,_e+.036,Z,0,0,-te).material=_,C(new Ie(.035,.03,.07,1,.01),$+.075,_e+.014,Z,0,0,-te).material=_}return e&&(ys(H),ys(O)),Un(c,{name:"bike-static"}),c.name=e?"courier-bike":"parked-bike",c.userData.wheels=l,c.userData.hero=e,c.userData.baseY=.015,c}function Eb(i,e,t){let n=i.userData.baseY??.015;i.position.y=n+Math.sin(t*2.1)*.011+Math.sin(t*5.3)*.004,i.rotation.z=Math.sin(t*1.15)*.006,i.rotation.x=Math.sin(t*.8)*.004;for(let s of i.userData.wheels)s.rotation.x-=e*2.6}function Sb(i){let e=Xu({hero:!0,bodyColor:1124422,accent:fe.cyan});e.position.set(2,.015,28),i.add(e),qh(i,2,.027,28.05,2.4,4.2,0,.72),qh(i,2,.031,26.65,1.1,1.4,0,.22);let t=[{x:-19.2,z:-.35,rot:1.05,lean:.11,color:2693944,accent:fe.pink},{x:-22.7,z:-11.8,rot:2.2,lean:.12,color:1062216,accent:fe.cyan},{x:19.45,z:-2,rot:-.85,lean:-.1,color:2824480,accent:fe.amber},{x:21.9,z:-15.2,rot:2.55,lean:.11,color:1122108,accent:fe.violet}];for(let n of t){let s=Xu({hero:!1,rider:!1,deliveryBox:!1,kickstand:!0,kickstandLean:n.lean,bodyColor:n.color,accent:n.accent});s.position.set(n.x,.165,n.z),s.rotation.y=n.rot,s.rotation.z=n.lean,s.scale.setScalar(.94),i.add(s),qh(i,n.x,.172,n.z,1.5,2.5,n.rot,.42)}return Sn((n,s)=>Eb(e,n,s)),{hero:e,parked:t}}function wb(i,e={}){let t=new Qe,n=e.radius??i.range(.6,.7),s=e.tint??new De(i.pick(Tb)),o=e.clear??!0,r=e.colored??i.chance(.14),a=Ft(1845045,.32,.86),c=Ft(1713717,.36,.84),l=Ft(462873,.76,.08),h=new X(new ke(.012,.012,1.12,6),a);h.position.y=1.6,t.add(h);let f=new Qe;f.position.y=2.1,t.add(f);let d=r?new fi({color:s,roughness:.28,metalness:.05,transparent:!0,opacity:.52,side:xt,depthWrite:!1,clearcoat:.7,clearcoatRoughness:.15}):new fi({color:13233407,roughness:.05,metalness:.08,transparent:!0,opacity:.2,side:xt,depthWrite:!1,clearcoat:1,clearcoatRoughness:.04,emissive:new De(2049384),emissiveIntensity:.55}),u=new at(n,20,7,0,Ni,0,Math.PI/2),p=new X(u,d);p.scale.y=.56,p.renderOrder=4,f.add(p);let g=[],m=8;for(let z=0;z<m;z++){let B=z/m*Ni;g.push(0,n*.56,0,Math.cos(B)*n,.005,Math.sin(B)*n)}let y=28;for(let z=0;z<y;z++){let B=z/y*Ni,C=(z+1)/y*Ni;g.push(Math.cos(B)*n,.004,Math.sin(B)*n,Math.cos(C)*n,.004,Math.sin(C)*n)}let b=new mo({color:13823999,transparent:!0,opacity:r?.25:.56,depthWrite:!1}),v=new wt;v.setAttribute("position",new st(g,3)),f.add(new Ja(v,b));let E=n*.56,I=new X(new ut(n,.009,4,40),c);I.rotation.x=Math.PI/2,I.position.y=.006,f.add(I);let T=new at(.018,6,4);for(let z=0;z<m;z++){let B=z/m*Ni,C=[];for(let H=0;H<=5;H++){let O=H/5*(Math.PI/2);C.push(new R(Math.cos(B)*n*Math.sin(O),E*Math.cos(O),Math.sin(B)*n*Math.sin(O)))}vs(f,C,.0055,c,8,4);let L=new X(T,c);L.position.set(Math.cos(B)*n,.006,Math.sin(B)*n),f.add(L)}let A=2.1-.29,M=new X(new ke(.034,.03,.06,12),a);M.position.y=A,t.add(M);let U=new X(new ut(.034,.008,4,14),c);U.rotation.x=Math.PI/2,U.position.y=A+.035,t.add(U);for(let z=0;z<m;z++){let B=z/m*Ni,C=new R(Math.cos(B)*n*.46,E*Math.sqrt(1-.46*.46),Math.sin(B)*n*.46),L=new R(0,A-2.1,0);vs(f,[L,C],.0035,c,4,3)}let x=new X(new ei(.025,.13,8),c);x.position.y=E+.075,f.add(x);for(let z of[2.045,1.83]){let B=new X(new ke(.024,.028,.055,10),a);B.position.y=z,t.add(B)}let S=new X(new ke(.019,.021,.25,12),l);S.position.y=1.12,t.add(S);for(let z of[1.03,1.08,1.13,1.18,1.23]){let B=new X(new ut(.021,.0035,4,12),c);B.rotation.x=Math.PI/2,B.position.y=z,t.add(B)}let N=vs(t,[new R(0,1.04,0),new R(0,.995,.015),new R(0,.96,.065),new R(0,.953,.13),new R(0,.98,.18)],.014,l,12,6);return N.name="umbrella-crook",Un(t,{name:"umbrella-static"}),t.rotation.z=i.range(-.07,.07),t.rotation.x=i.range(-.04,.04),t.userData.canopyGroup=f,t.userData.baseTilt=t.rotation.z,t}function Rb(i,e={}){let{umbrella:t=e.umbrella??!1,clearUmbrella:n=!0,scale:s=1,longCoat:o=e.longCoat??i.chance(.32),accent:r=e.accent??i.pick([fe.cyan,fe.pink,fe.violet,fe.amber]),coatColor:a=e.coatColor??i.pick(_b),hood:c=e.hood??i.chance(.28),backpack:l=e.backpack??i.chance(.35),headColor:h=e.headColor??i.pick([1445903,1905938,986125,2431510])}=e,f=new Qe,d=new Qe;f.add(d);let u=Ft(a,.78,.08),p=Ft(i.pick([396051,659483,855060]),.84,.04),g=Ft(263949,.55,.14),m=Ft(h,.7,.05),y=St(r,1.7),b=Ft(329999,.66,.1),v=Ft(725791,.56,.3),E=Ft(7043981,.3,.9),I=Ft(461842,.58,.12),T=Ft(729396,.16,.72),A=.88,M=new Qe;M.name="person-body",d.add(M);let U=new X(new $n(.185,.42,10,6),u);U.position.y=1.22,M.add(U);let x=new X(new at(.118,10,8),u);if(x.position.set(0,1.7,-.01),M.add(x),c){let me=new X(new at(.151,14,10,Math.PI*.74,Math.PI*1.52,0,Math.PI*.68),bb(a));me.position.set(0,1.705,-.035),me.scale.set(.96,1.07,1.02),M.add(me)}M.add(new X(new ke(.062,.07,.13,10),m).translateX(0).translateY(1.54).translateZ(-.01));let S=new X(new ut(.135,.033,6,18),u);S.rotation.x=Math.PI/2,S.position.set(0,1.57,-.004),M.add(S);let N=new X(new Ie(.148,.078,.062,1,.025),I);N.position.set(0,1.665,.078),M.add(N);let z=new X(new Ie(.178,.032,.028,1,.012),T);z.position.set(0,1.724,.103),M.add(z);let B=new X(new ve(.105,.012,.012),E);B.position.set(-.012,1.732,.119),M.add(B);let C=new X(new ke(.034,.036,.04,10),E);C.rotation.z=Math.PI/2,C.position.set(.115,1.706,0),M.add(C);let L=new X(new ke(.006,.006,.2,5),E);if(L.position.set(.133,1.815,-.01),L.rotation.z=-.18,M.add(L),o){let me=new X(new ke(.195,.3,.58,10,1),u);me.position.y=.92,M.add(me);let J=new X(new ut(.3,.012,4,22),v);J.rotation.x=Math.PI/2,J.position.y=.64,M.add(J);let _=new X(new ut(.205,.018,5,22),v);_.rotation.x=Math.PI/2,_.position.y=1.185,M.add(_);let $=new X(new Ie(.065,.05,.025,1,.012),E);$.position.set(0,1.185,.206),M.add($),vs(M,[new R(0,1.17,.195),new R(0,.94,.243),new R(0,.68,.297)],.008,v,10,4);for(let Z of[-1,1]){let te=new X(new Ie(.11,.095,.026,1,.02),v);te.position.set(Z*.125,.925,.219),M.add(te)}}vs(M,[new R(0,1.445,.168),new R(0,1.26,.184),new R(0,1.06,.178)],.0065,v,10,4);let H=new X(new Ie(.022,.045,.018,1,.007),E);H.position.set(0,1.41,.178),M.add(H);for(let me of[-1,1]){let J=new X(new Ie(.098,.022,.018,1,.008),v);J.position.set(me*.092,1.283,.165),J.rotation.z=me*-.1,M.add(J)}let O=new X(new ve(.045,.34,.018),y);if(O.position.set(0,1.28,-.205),d.add(O),l){let me=new X(new Ie(.28,.36,.16,2,.045),u);me.position.set(0,1.26,-.28),M.add(me);let J=new X(new ut(.06,.011,4,12,Math.PI),v);J.rotation.x=Math.PI/2,J.position.set(0,1.445,-.28),M.add(J);let _=new X(new Ie(.18,.14,.05,1,.025),v);_.position.set(0,1.175,-.367),M.add(_);let $=new X(new ve(.145,.015,.014),E);$.position.set(0,1.222,-.392),M.add($);for(let te of[-1,1]){let ye=new X(new Ie(.058,.18,.105,1,.024),u);ye.position.set(te*.157,1.19,-.28),M.add(ye);let _e=new X(new Ie(.034,.35,.02,1,.009),v);_e.position.set(te*.105,1.31,.168),_e.rotation.x=-.045,M.add(_e);let Se=new X(new Ie(.048,.045,.022,1,.01),E);Se.position.set(te*.105,1.235,.187),M.add(Se)}let Z=new X(new ve(.04,.22,.016),y);Z.position.set(0,1.35,-.365),M.add(Z)}let Y=new $n(.057,.42,3,7),F=me=>{let J=new X(new ut(.059,.013,5,14),b);J.rotation.x=Math.PI/2,J.position.y=-.475,me.add(J);let _=new X(new Ie(.09,.115,.08,1,.03),b);_.position.set(0,-.535,.004),me.add(_);let $=new X(new Ie(.027,.055,.035,1,.012),b);return $.position.set(0,-.512,.052),me.add($),Un(me,{name:"person-arm"}),me},se=new Qe;se.position.set(-.245,1.47,0),se.rotation.z=-.1;let G=new X(Y,u);G.position.y=-.27,se.add(G),F(se),d.add(se);let ae=new Qe;ae.position.set(.245,1.47,0),ae.rotation.z=.1;let q=new X(Y,u);q.position.y=-.27,ae.add(q),F(ae),d.add(ae);let j=new $n(.073,.72,3,7),de=me=>{let J=new Qe;J.position.set(me,A,0);let _=new X(j,p);_.position.y=-.435,J.add(_);let $=new X(new ke(.081,.095,.2,10),g);$.position.set(0,-.77,.012),J.add($);let Z=new X(new Ie(.15,.085,.265,2,.035),g);Z.position.set(0,-.833,.055),J.add(Z);let te=new X(new Ie(.16,.024,.28,1,.01),g);te.position.set(0,-.868,.055),J.add(te);let ye=new X(new Ie(.135,.035,.06,1,.015),g);return ye.position.set(0,-.848,.17),J.add(ye),Un(J,{name:"person-leg"}),d.add(J),J},Q=de(-.11),we=de(.11),oe=null;if(t){oe=wb(i,{clear:n,colored:e.umbrellaColored,tint:e.umbrellaTint,radius:e.umbrellaRadius}),ae.rotation.x=-.86,ae.rotation.z=-.16,ae.updateMatrix();let me=new R(0,-.535,.004).applyMatrix4(ae.matrix);oe.position.set(me.x,0,me.z),oe.rotation.x=0,oe.rotation.z=0,oe.userData.baseTilt=0,d.add(oe),se.rotation.x=.05,Q.rotation.x=.15,we.rotation.x=-.15}ys(se),ys(Q),ys(we),oe&&ys(oe),e.mode!=="static"&&!t&&ys(ae),Un(d,{name:"person-body"}),d.scale.setScalar(s*(e.heightScale??1)),d.position.y=0;let ce={root:f,visual:d,leftLeg:Q,rightLeg:we,leftArm:se,rightArm:ae,umbrellaGroup:oe,hasUmbrella:t,phase:i.range(0,Ni),accent:r};return Co(f,1),ce}function Ab(i){let e=Rt(77331),t=[],n=new Qe;n.name="crowd",i.add(n);let s=c=>{let l=Rb(e,c);return l.root.position.set(c.x,c.y,c.z),c.mode==="static"?l.root.rotation.y=c.rot??0:c.mode==="x"?l.root.rotation.y=c.dir>0?Math.PI/2:-Math.PI/2:c.mode==="z"&&(l.root.rotation.y=c.dir>0?0:Math.PI),n.add(l.root),t.push({...l,...c}),l};s({mode:"x",x:-15.4,y:.03,z:23.4,min:-23,max:16,dir:1,speed:.58,umbrella:!0,scale:1.03,longCoat:!0,accent:fe.cyan,clearUmbrella:!0}),s({mode:"x",x:-11,y:.03,z:20.6,min:-23,max:16,dir:1,speed:.46,umbrella:!0,scale:.95,accent:fe.pink,clearUmbrella:!0,hood:!0}),s({mode:"x",x:1.6,y:.03,z:7.5,min:-19,max:19,dir:-1,speed:.7,umbrella:!0,scale:1.01,accent:fe.violet,backpack:!0}),s({mode:"x",x:-11.4,y:.03,z:5.9,min:-19,max:19,dir:1,speed:.78,umbrella:!0,scale:.93,accent:fe.amber}),s({mode:"x",x:8.9,y:.03,z:3.6,min:-19,max:19,dir:-1,speed:.64,umbrella:!1,scale:1,hood:!0,longCoat:!0,accent:fe.cyan,backpack:!0}),s({mode:"x",x:14,y:.03,z:8.6,min:-19,max:19,dir:1,speed:.55,umbrella:!0,scale:.98,accent:fe.pink,clearUmbrella:!0});let o=[[-24.25,14,-1,.86,!0,1,fe.cyan],[-24.75,1,1,.8,!0,.95,fe.pink],[-25.15,-9,-1,.72,!1,1.02,fe.violet],[-25.55,-21.5,1,.83,!0,.97,fe.amber],[-24.45,-31,-1,.9,!0,1,fe.cyan],[-25.35,-46,1,.77,!0,.95,fe.pink],[-24.95,-57,-1,.86,!1,.98,fe.violet],[-25.25,-68,1,.9,!0,.96,fe.cyan],[-24.65,-84,-1,.95,!0,1,fe.amber]];for(let[c,l,h,f,d,u,p]of o)s({mode:"z",x:c,y:.165,z:l,min:-95,max:26,dir:h,speed:f,umbrella:d,scale:u,accent:p,clearUmbrella:!0});let r=[[23.6,13,1,.82,!0,1,fe.cyan],[24.1,2.5,-1,.74,!0,.92,fe.pink],[24.55,-11,1,.86,!1,1.03,fe.cyan],[23.85,-21,-1,.78,!0,.95,fe.violet],[24.3,-32.5,1,.92,!0,.98,fe.amber],[24.7,-39.5,-1,.7,!1,.97,fe.pink],[24,-56,1,.84,!0,.95,fe.cyan]];for(let[c,l,h,f,d,u,p]of r)s({mode:"z",x:c,y:.165,z:l,min:-75,max:24,dir:h,speed:f,umbrella:d,scale:u,accent:p,clearUmbrella:!0});let a=[[-19.75,8.3,.55,!0,1.02,fe.cyan],[-20.95,7.35,-.25,!0,.95,fe.pink],[21.35,-17.2,2.45,!1,1,fe.amber],[20.25,-15.9,2,!0,.94,fe.violet],[-22.2,-36,.75,!0,.98,fe.cyan],[20.6,-35.4,2.8,!0,.96,fe.pink]];for(let[c,l,h,f,d,u]of a)s({mode:"static",x:c,y:.165,z:l,rot:h,umbrella:f,scale:d,accent:u,speed:0,longCoat:e.chance(.5),clearUmbrella:!0,phase:e.range(0,Ni)});return Sn((c,l)=>{for(let h of t){if(h.mode==="static"){let u=Math.sin(l*1.1+h.phase)*.006;h.visual.position.y=u,h.umbrellaGroup&&(h.umbrellaGroup.rotation.z=h.umbrellaGroup.userData.baseTilt+Math.sin(l*.8+h.phase)*.025),h.leftArm.rotation.x=Math.sin(l*.5+h.phase)*.03;continue}h.mode==="x"?(h.root.position.x+=h.dir*h.speed*c,h.dir>0&&h.root.position.x>h.max&&(h.root.position.x=h.min),h.dir<0&&h.root.position.x<h.min&&(h.root.position.x=h.max)):(h.root.position.z+=h.dir*h.speed*c*.72,h.dir>0&&h.root.position.z>h.max&&(h.root.position.z=h.min),h.dir<0&&h.root.position.z<h.min&&(h.root.position.z=h.max)),h.phase+=c*(h.speed*5.2+.5);let f=Math.sin(h.phase)*.52,d=Math.abs(Math.sin(h.phase))*.028;h.visual.position.y=d,h.hasUmbrella?(h.leftLeg.rotation.x=f,h.rightLeg.rotation.x=-f,h.leftArm.rotation.x=-f*.55,h.umbrellaGroup&&(h.umbrellaGroup.rotation.z=h.umbrellaGroup.userData.baseTilt+Math.sin(h.phase*.55+.4)*.035,h.umbrellaGroup.rotation.x=Math.sin(h.phase*.5)*.025)):(h.leftLeg.rotation.x=f,h.rightLeg.rotation.x=-f,h.leftArm.rotation.x=-f*.75,h.rightArm.rotation.x=f*.75)}}),{root:n,people:t}}function qu(i){let e=new Qe;e.name="people",i.add(e);let t=Sb(e),n=Ab(e);return{group:e,bikes:t,crowd:n}}var Ni,Yu,FE,Xh,Yh,Hl,GE,VE,Wu,Zh,_b,Tb,Zu=pt(()=>{Et();Do();Di();zr();Ho();Ni=Math.PI*2,Yu=new R(0,0,1),FE=new R(0,1,0),Xh=new Map;Yh=new Map;Hl=null;GE=new R,VE=new R,Wu=new R,Zh=new R;_b=[462102,791586,1380377,1839655,2167311,661276,1118488,1514533],Tb=[13626111,12313855,15004927,11858175,15916287,14084607]});function Ib(i,e,t,n=null){let s=new Qe;s.name="rain";let o={uTime:{value:0},uScale:{value:900},uOpacity:{value:1},uWind:{value:new le(-1.6,2.2)}},r=!1,a=n?{anchor:n.anchor?.clone?.()||new R(0,0,-108),scale:n.scale??2.2,depthMax:n.depthMax??5e3,sizeGain:n.sizeGain??1.6}:null;s.userData.setContained=u=>{r=!!u&&!!a};let c=(u,p,g,m,y,b,v,E)=>{let I=Rt(E),T=new Float32Array(u*3),A=new Float32Array(u),M=new Float32Array(u);for(let N=0;N<u;N++)T[N*3]=I.range(-p,p),T[N*3+1]=I.range(0,m),T[N*3+2]=I.range(-g,g),A[N]=I.range(14,25),M[N]=I.range(y,b);let U=new wt;U.setAttribute("position",new Xt(T,3)),U.setAttribute("aSpeed",new Xt(A,1)),U.setAttribute("aSize",new Xt(M,1));let x=new ot({uniforms:{uTime:o.uTime,uScale:o.uScale,uOpacity:{value:v},uWind:{value:new le(-p*.05,g*.03)},uHeight:{value:m},uSlant:{value:.32},uDepthMax:{value:160}},vertexShader:Cb,fragmentShader:Pb,transparent:!0,blending:Mn,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}),S=new Ls(U,x);return S.frustumCulled=!1,S.layers.set(t),S.renderOrder=8,S},l=c(2e3,20,22,36,.5,1.05,.5,9101),h=c(2500,40,42,56,.8,1.6,.25,9102),f=c(1700,80,90,80,1.3,2.6,.1,9103);s.add(l,h,f);let d=new le;return Sn((u,p)=>{l.material.uniforms.uTime.value=p,h.material.uniforms.uTime.value=p,f.material.uniforms.uTime.value=p,e.getDrawingBufferSize(d);let g=d.y/(2*Math.tan(To.degToRad(i.fov*.5)));if(r){let y=a,b=g*y.sizeGain;l.material.uniforms.uScale.value=b,h.material.uniforms.uScale.value=b,f.material.uniforms.uScale.value=b,l.material.uniforms.uDepthMax.value=y.depthMax,h.material.uniforms.uDepthMax.value=y.depthMax,f.material.uniforms.uDepthMax.value=y.depthMax,l.scale.setScalar(y.scale),h.scale.setScalar(y.scale),f.scale.setScalar(y.scale),l.position.set(y.anchor.x,0,y.anchor.z),h.position.set(y.anchor.x,0,y.anchor.z),f.position.set(y.anchor.x,0,y.anchor.z);return}l.material.uniforms.uScale.value=g,h.material.uniforms.uScale.value=g,f.material.uniforms.uScale.value=g,l.material.uniforms.uDepthMax.value=160,h.material.uniforms.uDepthMax.value=160,f.material.uniforms.uDepthMax.value=160,l.scale.setScalar(1),h.scale.setScalar(1),f.scale.setScalar(1);let m=Math.max(0,i.position.y-4);l.position.set(i.position.x,m,i.position.z),h.position.set(i.position.x,Math.max(0,i.position.y-14),i.position.z),f.position.set(i.position.x,0,i.position.z)}),s}function Nb(){let i=Rt(55221),e=[{x:20.75,y:.25,z:-7.55,count:96,rise:10.5,spread:2.2,drift:[-.5,.85]},{x:9.55,y:.06,z:-19.5,count:56,rise:5.4,spread:1.6,drift:[-.2,-.35]},{x:18.45,y:.22,z:-44,count:72,rise:8.5,spread:1.9,drift:[.35,.3]}],t=e.reduce((f,d)=>f+d.count,0),n=new Float32Array(t*3),s=new Float32Array(t*4),o=new Float32Array(t*4),r=0;for(let f of e)for(let d=0;d<f.count;d++)n[r*3]=f.x+i.range(-.45,.45),n[r*3+1]=f.y+i.range(0,.2),n[r*3+2]=f.z+i.range(-.35,.35),s[r*4]=i(),s[r*4+1]=i.range(.035,.072),s[r*4+2]=i.range(.62,1.3),s[r*4+3]=i.range(1.8,f.spread+2.3),o[r*4]=f.drift[0]+i.range(-.6,.6),o[r*4+1]=f.drift[1]+i.range(-.6,.6),o[r*4+2]=f.rise*i.range(.6,1),o[r*4+3]=i.range(.25,1.3),r++;let a=new wt;a.setAttribute("position",new Xt(n,3)),a.setAttribute("aParams",new Xt(s,4)),a.setAttribute("aDrift",new Xt(o,4));let c=new ot({uniforms:{uTime:{value:0},uScale:{value:900},uColor:{value:new De(.36,.45,.62)},uOpacity:{value:.34}},vertexShader:Db,fragmentShader:Lb,transparent:!0,depthWrite:!1,depthTest:!0,blending:Nn,toneMapped:!1,fog:!1}),l=new Ls(a,c);l.frustumCulled=!1,l.renderOrder=7;let h=new le;return Sn((f,d)=>{c.uniforms.uTime.value=d}),{points:l,material:c,scaleVec:h}}function Ub(){let i=new Qe;i.name="ground-haze";let e=[{x:9,y:2.1,z:-20,wx:48,wy:9,color:3046655,opacity:.055,speed:.016,phase:.2},{x:-14,y:1.8,z:-38,wx:52,wy:8,color:3197183,opacity:.05,speed:.021,phase:1.1},{x:18,y:2.4,z:-62,wx:58,wy:10,color:16730312,opacity:.045,speed:.013,phase:2.3},{x:-4,y:3,z:-82,wx:80,wy:12,color:4025599,opacity:.055,speed:.018,phase:3.2},{x:5,y:1.5,z:-8,wx:34,wy:6,color:4955135,opacity:.045,speed:.024,phase:4.4},{x:24,y:1.2,z:-2,wx:26,wy:7,color:16735186,opacity:.04,speed:.02,phase:5.1}],t=[];for(let n of e){let s=an(n.color,[n.wx,n.wy],n.opacity,{renderOrder:1});s.position.set(n.x,n.y,n.z),s.layers.set(1),i.add(s),t.push({sprite:s,baseX:n.x,baseZ:n.z,speed:n.speed,phase:n.phase,baseOpacity:n.opacity})}return Sn((n,s)=>{for(let o of t)o.sprite.position.x=o.baseX+Math.sin(s*o.speed*2+o.phase)*4.2,o.sprite.position.z=o.baseZ+Math.cos(s*o.speed*1.3+o.phase)*2.2,o.sprite.material.opacity=o.baseOpacity*(.84+.16*Math.sin(s*.27+o.phase))}),i}function Ku(i,e,t,n={}){let s=new Qe;s.name="weather",i.add(s);let o=Ib(e,t,1,n.rainContainment||null);s.add(o);let r=Nb();s.add(r.points);let a=Ub();s.add(a);let c=new le;return Sn(()=>{t.getDrawingBufferSize(c);let l=c.y/(2*Math.tan(To.degToRad(e.fov*.5)));r.material.uniforms.uScale.value=l}),{group:s,rain:o,steam:r,haze:a,setViewMode(l){o.userData.setContained?.(l==="desk")}}}var Cb,Pb,Db,Lb,Ju=pt(()=>{Et();Di();Cb=`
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
`,Pb=`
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
`;Db=`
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
`,Lb=`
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
`});function Ol(i,e){let t=Math.sin(i*127.1+e*311.7)*43758.5453123;return t-Math.floor(t)}function Ob(i,e){let t=Math.floor(i),n=Math.floor(e),s=i-t,o=e-n,r=s*s*(3-2*s),a=o*o*(3-2*o),c=Ol(t,n),l=Ol(t+1,n),h=Ol(t,n+1),f=Ol(t+1,n+1);return pi(pi(c,l,r),pi(h,f,r),a)}function Bb(i,e){let t=0,n=.5;for(let s=0;s<4;s++)t+=n*Ob(i,e),i=i*2.03+17.1,e=e*2.03+9.2,n*=.5;return t}function Fb(i){let e=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/e,i[1]/e,i[2]/e]}function Gb(i){let e=ju[i],t=e.sun?{...e.sun,direction:Fb(e.sun.direction)}:null,n=new Float32Array(zo*Bl*4);for(let s=0;s<Bl;s++){let r=((s+.5)/Bl-.5)*Math.PI,a=Math.sin(r),c=Math.max(0,Math.cos(r));for(let l=0;l<zo;l++){let f=((l+.5)/zo-.5)*Math.PI*2,d=c*Math.cos(f),u=c*Math.sin(f),p,g,m;if(a>=0){let T=Kh(0,.26,a),A=Kh(.28,.9,a);p=pi(pi(e.horizon[0],e.mid[0],T),e.zenith[0],A),g=pi(pi(e.horizon[1],e.mid[1],T),e.zenith[1],A),m=pi(pi(e.horizon[2],e.mid[2],T),e.zenith[2],A)}else{let T=Kh(0,.5,-a);p=pi(e.horizon[0],e.ground[0],T),g=pi(e.horizon[1],e.ground[1],T),m=pi(e.horizon[2],e.ground[2],T)}let y=Bb(f*1.45+e.seed,r*2.25+e.seed*.4),b=1-e.cloudContrast*.5+e.cloudContrast*y;p*=b,g*=b,m*=b;let v=zl(r,.105)*.7+zl(r,.2)*.3;if(p+=e.haze[0]*v,g+=e.haze[1]*v,m+=e.haze[2]*v,t){let T=d*t.direction[0]+a*t.direction[1]+u*t.direction[2],A=Math.max(T,0),M=Math.pow(A,t.power)*t.glow,U=Math.pow(A,t.glowPower)*.25,x=M+U;p+=t.color[0]*x,g+=t.color[1]*x,m+=t.color[2]*x}let E=a<0?.45:1;for(let T of kb){let A=zb(f-T.lon),M=zl(A,T.lonWidth),U=zl(r-T.lat,T.latHeight*.52),x=M*U*e.neonScale*E;p+=T.color[0]*x,g+=T.color[1]*x,m+=T.color[2]*x}let I=(s*zo+l)*4;n[I]=Math.max(0,p),n[I+1]=Math.max(0,g),n[I+2]=Math.max(0,m),n[I+3]=1}}return n}function Qu(i){let e=new Sr(i),t={},n={},s=[];for(let o of Object.keys(ju)){let r=Gb(o),a=new ls(r,zo,Bl,Bn,bi);a.mapping=co,a.colorSpace=Gn,a.magFilter=xn,a.minFilter=xn,a.wrapS=hn,a.wrapT=ci,a.generateMipmaps=!1,a.flipY=!1,a.needsUpdate=!0,s.push(a);let c=e.fromEquirectangular(a);t[o]=c,n[o]=c.texture}e.dispose();for(let o of s)o.dispose();return{textures:n,targets:t}}var zo,Bl,Hb,pi,Kh,zb,zl,kb,ju,$u=pt(()=>{Et();zo=512,Bl=256,Hb=i=>Math.max(0,Math.min(1,i)),pi=(i,e,t)=>i+(e-i)*t,Kh=(i,e,t)=>{let n=Hb((t-i)/(e-i));return n*n*(3-2*n)},zb=i=>Math.atan2(Math.sin(i),Math.cos(i)),zl=(i,e)=>Math.exp(-(i*i)/(e*e));kb=[{lon:-.95,lat:.19,lonWidth:.2,latHeight:.3,color:[.2,1.15,1.55]},{lon:.78,lat:.19,lonWidth:.18,latHeight:.3,color:[1.4,.28,.95]},{lon:2.2,lat:.11,lonWidth:.24,latHeight:.24,color:[1.35,.58,.22]},{lon:-2.25,lat:.13,lonWidth:.2,latHeight:.28,color:[.72,.46,1.35]},{lon:3.02,lat:.16,lonWidth:.24,latHeight:.3,color:[.28,1.05,1.32]},{lon:-.18,lat:.26,lonWidth:.13,latHeight:.22,color:[1.12,.28,.72]}],ju={night:{zenith:[.008,.015,.045],mid:[.022,.04,.09],horizon:[.07,.1,.16],ground:[.006,.008,.012],haze:[.1,.075,.13],cloudContrast:.34,neonScale:.95,sun:null,seed:1.7},day:{zenith:[.13,.2,.32],mid:[.35,.45,.58],horizon:[.78,.84,.88],ground:[.1,.11,.12],haze:[.28,.25,.22],cloudContrast:.46,neonScale:.025,sun:{direction:[-.36,.64,.68],color:[4.6,4.2,3.5],power:38,glow:.22,glowPower:4},seed:3.1},dusk:{zenith:[.018,.02,.06],mid:[.12,.07,.16],horizon:[.5,.22,.2],ground:[.02,.015,.02],haze:[.36,.16,.1],cloudContrast:.4,neonScale:.65,sun:{direction:[.73,.055,.3],color:[3.2,1.45,.8],power:30,glow:.24,glowPower:3},seed:2.2}}});function ep({renderer:i,scene:e,sky:t,lights:n,bloomPass:s,initial:o="night",onModeChange:r=null}){if(!i||!e||!t||!n?.hemi||!n?.key||!n?.fill)throw new Error("createTimeOfDaySystem: missing renderer, scene, sky or city lights");let a=[];e.traverse(p=>{p.isPointLight&&a.push({light:p,baseIntensity:p.intensity})});let c=Qu(i),l={mode:Oo[o]?o:"night"};function h(p){let g=Oo[p];if(!g)throw new Error(`Unknown time mode: ${p}`);i.toneMappingExposure=g.exposure,i.setClearColor(g.clearColor,1),e.environment=c.textures[p],e.environmentIntensity=g.environmentIntensity,e.fog&&(e.fog.color.setHex(g.fogColor),e.fog.density=g.fogDensity),n.hemi.color.setHex(g.hemi.sky),n.hemi.groundColor.setHex(g.hemi.ground),n.hemi.intensity=g.hemi.intensity,n.key.color.setHex(g.key.color),n.key.intensity=g.key.intensity,n.key.position.set(...g.key.position),n.fill.color.setHex(g.fill.color),n.fill.intensity=g.fill.intensity,n.fill.position.set(...g.fill.position);for(let m of a)m.light.intensity=m.baseIntensity*g.pointScale;return t?.material?.uniforms?.uMode&&(t.material.uniforms.uMode.value=g.skyMode),s&&(s.strength=g.bloom.strength,s.radius=g.bloom.radius,s.threshold=g.bloom.threshold),l.mode=p,typeof r=="function"&&r(p,g),g}function f(){let p=Oo[l.mode],g=Xs.indexOf(l.mode),m=Xs[(g+1)%Xs.length];return{mode:p.id,config:p,next:Oo[m]}}function d(p){return h(p),f()}function u(){let p=Xs.indexOf(l.mode),g=Xs[(p+1)%Xs.length];return d(g)}return h(l.mode),{modes:Oo,order:Xs,getMode:()=>l.mode,getSnapshot:f,setMode:d,cycle:u,applyMode:h,environment:c,pointLights:a.map(p=>p.light),helpers:{clamp:Vb}}}var Oo,Xs,Vb,tp=pt(()=>{$u();Oo={night:{id:"night",label:"\u591C\u665A",period:"NIGHT CITY",clock:"23:48",skyMode:0,exposure:1.12,clearColor:198158,fogColor:463402,fogDensity:.0043,environmentIntensity:.5,hemi:{sky:3233448,ground:263694,intensity:.62},key:{color:5076223,intensity:1.12,position:[-40,90,50]},fill:{color:16732078,intensity:.36,position:[60,40,-40]},pointScale:.9,bloom:{strength:.16,radius:.35,threshold:.85}},day:{id:"day",label:"\u767D\u5929",period:"DAY CITY",clock:"11:20",skyMode:2,exposure:1.08,clearColor:7175821,fogColor:8031132,fogDensity:.0026,environmentIntensity:.95,hemi:{sky:12767974,ground:3818059,intensity:.36},key:{color:16773338,intensity:1.85,position:[-40,90,50]},fill:{color:9155796,intensity:.2,position:[60,40,-40]},pointScale:.55,bloom:{strength:.16,radius:.35,threshold:.85}},dusk:{id:"dusk",label:"\u9EC4\u660F",period:"DUSK CITY",clock:"18:42",skyMode:1,exposure:1.06,clearColor:1709089,fogColor:3877691,fogDensity:.0034,environmentIntensity:.74,hemi:{sky:10192568,ground:1708569,intensity:.45},key:{color:16753515,intensity:1.3,position:[-55,65,30]},fill:{color:7110143,intensity:.24,position:[60,40,-40]},pointScale:.78,bloom:{strength:.16,radius:.35,threshold:.85}}},Xs=["night","day","dusk"],Vb=(i,e,t)=>Math.max(e,Math.min(t,i))});function Wb(i){let e=i.capabilities.maxTextureSize||2048,t=window.matchMedia?.("(pointer: coarse)")?.matches??!1,n=Math.min(window.innerWidth,window.innerHeight)<=620,s=t||n?2048:4096;for(;s>e;)s>>=1;return Math.max(512,s)}function Xb(i){let e=Array.isArray(i)?i:[i];if(!e.length)return{lit:!1,opaque:!1,hasStandard:!1};let t=e.some(s=>s&&(s.isMeshStandardMaterial||s.isMeshPhysicalMaterial)),n=e.every(s=>s&&!s.transparent&&!s.isShaderMaterial&&(s.opacity===void 0||s.opacity>=.98));return{lit:t&&n,opaque:n,hasStandard:t}}function np({renderer:i,scene:e,sky:t,keyLight:n,city:s}){i.shadowMap.enabled=!0,i.shadowMap.type=th,i.shadowMap.autoUpdate=!0;let o=new Set;s?.materials?.pavementMat&&o.add(s.materials.pavementMat);let r=0,a=0;e.traverse(u=>{if(!u.isMesh||u===t?.mesh||u.userData.noKeyShadow||u.layers.mask&4)return;let p=Array.isArray(u.material)?u.material:[u.material];Xb(p).lit&&(u.receiveShadow=!0,a++,p.some(m=>o.has(m))||(u.castShadow=!0,r++))}),n.target&&!n.target.parent&&e.add(n.target),n.target.position.set(0,0,-30),n.target.updateMatrixWorld(),n.castShadow=!0;let c=Wb(i);n.shadow.mapSize.set(c,c);let l=n.shadow.camera;l.left=-78,l.right=78,l.top=78,l.bottom=-78,l.near=1,l.far=320,l.updateProjectionMatrix(),n.shadow.bias=-35e-5,n.shadow.normalBias=.055,n.shadow.radius=3;let h=c,f=c;function d(u){let p=u<=0?h:Math.min(h,u===1?2048:1024);return p===f||(f=p,n.shadow.mapSize.set(p,p),n.shadow.map&&(n.shadow.map.dispose(),n.shadow.map=null)),f}return{get mapSize(){return f},baseMapSize:h,casters:r,receivers:a,cameraBounds:{left:-78,right:78,top:78,bottom:-78,near:1,far:320},bias:n.shadow.bias,normalBias:n.shadow.normalBias,type:"PCFSoftShadowMap",setQuality:d}}var ip=pt(()=>{Et()});function sp(i=5){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=Yb(e),n=t.length,s=new Uint8Array(n*4);for(let r=0;r<n;++r){let a=t[r],c=2*Math.PI*a/n,l=new R(Math.cos(c),Math.sin(c),0).normalize();s[r*4]=(l.x*.5+.5)*255,s[r*4+1]=(l.y*.5+.5)*255,s[r*4+2]=127,s[r*4+3]=255}let o=new ls(s,e,e);return o.wrapS=hn,o.wrapT=hn,o.needsUpdate=!0,o}function Yb(i){let e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0),s=Math.floor(e/2),o=e-1;for(let r=1;r<=t;){if(s===-1&&o===e?(o=e-2,s=0):(o===e&&(o=0),s<0&&(s=e-1)),n[s*e+o]!==0){o-=2,s++;continue}else n[s*e+o]=r++;o++,s--}return n}var Bo,ko,kl,rp=pt(()=>{Et();Bo={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new le},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new $e},cameraProjectionMatrixInverse:{value:new $e},cameraWorldMatrix:{value:new $e},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new R(-1,-1,-1)},sceneBoxMax:{value:new R(1,1,1)}},vertexShader:`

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
		}`},ko={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},kl={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`}});function Jh(i,e,t){let n=qb(i,e,t),s="vec3[SAMPLES](";for(let o=0;o<i;o++){let r=n[o];s+=`vec3(${r.x}, ${r.y}, ${r.z})${o<i-1?",":")"}`}return s}function qb(i,e,t){let n=[];for(let s=0;s<i;s++){let o=2*Math.PI*e*s/i,r=Math.pow(s/(i-1),t);n.push(new R(Math.cos(o),Math.sin(o),r))}return n}var Fo,op=pt(()=>{Et();Fo={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:Jh(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new le},cameraProjectionMatrixInverse:{value:new $e},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`}});var Fl,ap=pt(()=>{Fl=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(e,t,n){return e[0]*t+e[1]*n}dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}dot4(e,t,n,s,o){return e[0]*t+e[1]*n+e[2]*s+e[3]*o}noise(e,t){let n,s,o,r=.5*(Math.sqrt(3)-1),a=(e+t)*r,c=Math.floor(e+a),l=Math.floor(t+a),h=(3-Math.sqrt(3))/6,f=(c+l)*h,d=c-f,u=l-f,p=e-d,g=t-u,m,y;p>g?(m=1,y=0):(m=0,y=1);let b=p-m+h,v=g-y+h,E=p-1+2*h,I=g-1+2*h,T=c&255,A=l&255,M=this.perm[T+this.perm[A]]%12,U=this.perm[T+m+this.perm[A+y]]%12,x=this.perm[T+1+this.perm[A+1]]%12,S=.5-p*p-g*g;S<0?n=0:(S*=S,n=S*S*this.dot(this.grad3[M],p,g));let N=.5-b*b-v*v;N<0?s=0:(N*=N,s=N*N*this.dot(this.grad3[U],b,v));let z=.5-E*E-I*I;return z<0?o=0:(z*=z,o=z*z*this.dot(this.grad3[x],E,I)),70*(n+s+o)}noise3d(e,t,n){let s,o,r,a,l=(e+t+n)*.3333333333333333,h=Math.floor(e+l),f=Math.floor(t+l),d=Math.floor(n+l),u=1/6,p=(h+f+d)*u,g=h-p,m=f-p,y=d-p,b=e-g,v=t-m,E=n-y,I,T,A,M,U,x;b>=v?v>=E?(I=1,T=0,A=0,M=1,U=1,x=0):b>=E?(I=1,T=0,A=0,M=1,U=0,x=1):(I=0,T=0,A=1,M=1,U=0,x=1):v<E?(I=0,T=0,A=1,M=0,U=1,x=1):b<E?(I=0,T=1,A=0,M=0,U=1,x=1):(I=0,T=1,A=0,M=1,U=1,x=0);let S=b-I+u,N=v-T+u,z=E-A+u,B=b-M+2*u,C=v-U+2*u,L=E-x+2*u,H=b-1+3*u,O=v-1+3*u,Y=E-1+3*u,F=h&255,se=f&255,G=d&255,ae=this.perm[F+this.perm[se+this.perm[G]]]%12,q=this.perm[F+I+this.perm[se+T+this.perm[G+A]]]%12,j=this.perm[F+M+this.perm[se+U+this.perm[G+x]]]%12,de=this.perm[F+1+this.perm[se+1+this.perm[G+1]]]%12,Q=.6-b*b-v*v-E*E;Q<0?s=0:(Q*=Q,s=Q*Q*this.dot3(this.grad3[ae],b,v,E));let we=.6-S*S-N*N-z*z;we<0?o=0:(we*=we,o=we*we*this.dot3(this.grad3[q],S,N,z));let oe=.6-B*B-C*C-L*L;oe<0?r=0:(oe*=oe,r=oe*oe*this.dot3(this.grad3[j],B,C,L));let ce=.6-H*H-O*O-Y*Y;return ce<0?a=0:(ce*=ce,a=ce*ce*this.dot3(this.grad3[de],H,O,Y)),32*(s+o+r+a)}noise4d(e,t,n,s){let o=this.grad4,r=this.simplex,a=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20,h,f,d,u,p,g=(e+t+n+s)*c,m=Math.floor(e+g),y=Math.floor(t+g),b=Math.floor(n+g),v=Math.floor(s+g),E=(m+y+b+v)*l,I=m-E,T=y-E,A=b-E,M=v-E,U=e-I,x=t-T,S=n-A,N=s-M,z=U>x?32:0,B=U>S?16:0,C=x>S?8:0,L=U>N?4:0,H=x>N?2:0,O=S>N?1:0,Y=z+B+C+L+H+O,F=r[Y][0]>=3?1:0,se=r[Y][1]>=3?1:0,G=r[Y][2]>=3?1:0,ae=r[Y][3]>=3?1:0,q=r[Y][0]>=2?1:0,j=r[Y][1]>=2?1:0,de=r[Y][2]>=2?1:0,Q=r[Y][3]>=2?1:0,we=r[Y][0]>=1?1:0,oe=r[Y][1]>=1?1:0,ce=r[Y][2]>=1?1:0,me=r[Y][3]>=1?1:0,J=U-F+l,_=x-se+l,$=S-G+l,Z=N-ae+l,te=U-q+2*l,ye=x-j+2*l,_e=S-de+2*l,Se=N-Q+2*l,D=U-we+3*l,w=x-oe+3*l,k=S-ce+3*l,ee=N-me+3*l,pe=U-1+4*l,he=x-1+4*l,Ee=S-1+4*l,Re=N-1+4*l,Te=m&255,Ze=y&255,xe=b&255,Ne=v&255,je=a[Te+a[Ze+a[xe+a[Ne]]]]%32,ze=a[Te+F+a[Ze+se+a[xe+G+a[Ne+ae]]]]%32,Ae=a[Te+q+a[Ze+j+a[xe+de+a[Ne+Q]]]]%32,rt=a[Te+we+a[Ze+oe+a[xe+ce+a[Ne+me]]]]%32,Ke=a[Te+1+a[Ze+1+a[xe+1+a[Ne+1]]]]%32,lt=.6-U*U-x*x-S*S-N*N;lt<0?h=0:(lt*=lt,h=lt*lt*this.dot4(o[je],U,x,S,N));let W=.6-J*J-_*_-$*$-Z*Z;W<0?f=0:(W*=W,f=W*W*this.dot4(o[ze],J,_,$,Z));let Le=.6-te*te-ye*ye-_e*_e-Se*Se;Le<0?d=0:(Le*=Le,d=Le*Le*this.dot4(o[Ae],te,ye,_e,Se));let re=.6-D*D-w*w-k*k-ee*ee;re<0?u=0:(re*=re,u=re*re*this.dot4(o[rt],D,w,k,ee));let ge=.6-pe*pe-he*he-Ee*Ee-Re*Re;return ge<0?p=0:(ge*=ge,p=ge*ge*this.dot4(o[Ke],pe,he,Ee,Re)),27*(h+f+d+u+p)}}});var Br,lp=pt(()=>{Et();us();rp();op();yl();ap();Br=class i extends An{constructor(e,t,n,s,o,r,a){super(),this.width=n!==void 0?n:512,this.height=s!==void 0?s:512,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=sp(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new Vt(this.width,this.height,{type:$t}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new ot({defines:Object.assign({},Bo.defines),uniforms:on.clone(Bo.uniforms),vertexShader:Bo.vertexShader,fragmentShader:Bo.fragmentShader,blending:cn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new sl,this.normalMaterial.blending=cn,this.pdMaterial=new ot({defines:Object.assign({},Fo.defines),uniforms:on.clone(Fo.uniforms),vertexShader:Fo.vertexShader,fragmentShader:Fo.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new ot({defines:Object.assign({},ko.defines),uniforms:on.clone(ko.uniforms),vertexShader:ko.vertexShader,fragmentShader:ko.fragmentShader,blending:cn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new ot({uniforms:on.clone(ds.uniforms),vertexShader:ds.vertexShader,fragmentShader:ds.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:hl,blendDst:Pr,blendEquation:li,blendSrcAlpha:cl,blendDstAlpha:Pr,blendEquationAlpha:li}),this.blendMaterial=new ot({uniforms:on.clone(kl.uniforms),vertexShader:kl.vertexShader,fragmentShader:kl.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:nh,blendSrc:hl,blendDst:Pr,blendEquation:li,blendSrcAlpha:cl,blendDstAlpha:Pr,blendEquationAlpha:li}),this.fsQuad=new di(null),this.originalClearColor=new De,this.setGBuffer(o?o.depthTexture:void 0,o?o.normalTexture:void 0),r!==void 0&&this.updateGtaoMaterial(r),a!==void 0&&this.updatePdMaterial(a)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new _r,this.depthTexture.format=as,this.depthTexture.type=os,this.normalRenderTarget=new Vt(this.width,this.height,{minFilter:sn,magFilter:sn,type:$t,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Jh(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=cn,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=cn,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=cn,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=cn,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=cn,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(e,t,n,s,o){e.getClearColor(this.originalClearColor);let r=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(o||0),e.clear()),this.fsQuad.material=t,this.fsQuad.render(e),e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(r)}renderOverride(e,t,n,s,o){e.getClearColor(this.originalClearColor);let r=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,o=t.clearAlpha||o,s!=null&&(e.setClearColor(s),e.setClearAlpha(o||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(r)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){t.set(n,n.visible),(n.isPoints||n.isLine)&&(n.visible=!1)})}restoreVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){let s=t.get(n);n.visible=s}),t.clear()}generateNoise(e=64){let t=new Fl,n=e*e*4,s=new Uint8Array(n);for(let r=0;r<e;r++)for(let a=0;a<e;a++){let c=r,l=a;s[(r*e+a)*4]=(t.noise(c,l)*.5+.5)*255,s[(r*e+a)*4+1]=(t.noise(c+e,l)*.5+.5)*255,s[(r*e+a)*4+2]=(t.noise(c,l+e)*.5+.5)*255,s[(r*e+a)*4+3]=(t.noise(c+e,l+e)*.5+.5)*255}let o=new ls(s,e,e,Bn,Ei);return o.wrapS=hn,o.wrapT=hn,o.needsUpdate=!0,o}};Br.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5}});function cp({scene:i,camera:e,sky:t,width:n,height:s}){let o=new Br(i,e,n,s,void 0,{radius:.35,distanceExponent:1,thickness:1,distanceFallOff:1,scale:1,samples:16,screenSpaceRadius:!1});o.output=Br.OUTPUT.Default,o.blendIntensity=.85;let r=o.overrideVisibility.bind(o);o.overrideVisibility=function(){r(),i.traverse(f=>{if(f===t?.mesh){f.visible=!1;return}if(f.isPoints||f.isLine||f.isSprite){f.visible=!1;return}if(!f.isMesh)return;(Array.isArray(f.material)?f.material:[f.material]).some(u=>u&&(u.transparent||u.depthWrite===!1||u.blending!==Nn||u.isShaderMaterial))&&(f.visible=!1)})};let a=o.render.bind(o);o.render=function(f,d,u,p,g){let m=f.shadowMap.autoUpdate;f.shadowMap.autoUpdate=!1;try{return a(f,d,u,p,g)}finally{f.shadowMap.autoUpdate=m}};let c=16,l=-1;return o.setQuality=function(f){let d=Math.max(0,Math.min(2,f));if(d===l)return;if(l=d,d>=2){o.enabled=!1;return}o.enabled=!0;let u=d===1?8:c;o.gtaoMaterial.defines.SAMPLES!==u&&o.updateGtaoMaterial({samples:u})},o}var hp=pt(()=>{Et();lp()});function fp(i=4){let t=Ot(512,512),n=Ot(512,512),s=t.getContext("2d"),o=n.getContext("2d"),r=Rt(i);s.fillStyle="#36221a",s.fillRect(0,0,512,512),o.fillStyle="#a9a9a9",o.fillRect(0,0,512,512);for(let l=0;l<22;l++){let h=r.range(-30,542),f=r.range(8,36),d=s.createLinearGradient(0,h,0,h+f),u=r.range(.06,.24);d.addColorStop(0,"rgba(115, 68, 47, 0)"),d.addColorStop(.45,`rgba(150, 94, 65, ${u})`),d.addColorStop(1,"rgba(18, 9, 7, 0)"),s.fillStyle=d,s.fillRect(0,h,512,f),o.fillStyle=`rgba(255,255,255,${r.range(.03,.1)})`,o.fillRect(0,h,512,f)}for(let l=0;l<170;l++){let h=r.range(-10,522),f=r.range(1.5,9),d=r.range(.008,.026),u=r.range(0,Math.PI*2),p=r.chance(.66);s.beginPath();for(let g=-8;g<=520;g+=8){let m=h+Math.sin(g*d+u)*f+Math.sin(g*.04+u*1.7)*1.8;g===-8?s.moveTo(g,m):s.lineTo(g,m)}s.strokeStyle=p?`rgba(16, 8, 6, ${r.range(.12,.32)})`:`rgba(151, 93, 62, ${r.range(.08,.22)})`,s.lineWidth=r.range(.5,2.4),s.stroke(),o.beginPath();for(let g=-8;g<=520;g+=12){let m=h+Math.sin(g*d+u)*f;g===-8?o.moveTo(g,m):o.lineTo(g,m)}o.strokeStyle=p?"rgba(40,40,40,0.22)":"rgba(235,235,235,0.16)",o.lineWidth=r.range(.8,3),o.stroke()}for(let[l,h,f]of[[132,166,38],[386,356,49]]){for(let d=0;d<9;d++)s.beginPath(),s.ellipse(l,h,f*(.22+d*.115),f*(.1+d*.055),.2,0,Math.PI*2),s.strokeStyle=`rgba(12, 7, 5, ${.32-d*.025})`,s.lineWidth=1.4,s.stroke();o.beginPath(),o.ellipse(l,h,f*.64,f*.31,.2,0,Math.PI*2),o.fillStyle="rgba(40,40,40,0.2)",o.fill()}for(let l=0;l<1600;l++){let h=r.range(0,512),f=r.range(0,512);s.fillStyle=`rgba(10, 6, 5, ${r.range(.04,.18)})`,s.fillRect(h,f,r.range(.5,2.5),r.range(.5,1.6))}let a=kr(Bt(t),1,1),c=kr(Bt(n),1,1);return c.colorSpace=Gn,{map:a,roughnessMap:c}}function dp(i=9){let t=Ot(512,512),n=Ot(512,512),s=t.getContext("2d"),o=n.getContext("2d"),r=Rt(i);s.fillStyle="#30363c",s.fillRect(0,0,512,512),o.fillStyle="#c0c0c0",o.fillRect(0,0,512,512);for(let l=0;l<9e3;l++){let h=r.range(0,512),f=r.range(0,512),d=r.range(.4,2.2),u=r.chance(.5);s.fillStyle=u?`rgba(88, 96, 103, ${r.range(.02,.08)})`:`rgba(9, 12, 16, ${r.range(.025,.11)})`,s.fillRect(h,f,d,d),o.fillStyle=`rgba(${u?230:80},${u?230:80},${u?230:80},${r.range(.03,.12)})`,o.fillRect(h,f,d,d)}for(let l=0;l<26;l++){let h=r.range(0,512);s.fillStyle=`rgba(0,0,0,${r.range(.015,.05)})`,s.fillRect(h,0,r.range(1,5),512)}let a=kr(Bt(t),1,1),c=kr(Bt(n),1,1);return c.colorSpace=Gn,{map:a,roughnessMap:c}}function up(i=21){let t=Ot(512,512),n=Ot(512,512),s=t.getContext("2d"),o=n.getContext("2d"),r=Rt(i);s.fillStyle="#050607",s.fillRect(0,0,512,512),o.fillStyle="#e4e4e4",o.fillRect(0,0,512,512);let a=32,c=3.2,l=512/a;for(let d=0;d<a;d++){let u=d*l+c/2,p=l-c,g=s.createLinearGradient(u,0,u+p,0),m=r.range(-10,12),y=66+m;g.addColorStop(0,"rgba(13, 8, 6, 0.9)"),g.addColorStop(.28,`rgb(${y+30}, ${y+15}, ${y+7})`),g.addColorStop(.62,`rgb(${y+54}, ${y+32}, ${y+18})`),g.addColorStop(1,"rgba(17, 10, 8, 0.95)"),s.fillStyle=g,s.fillRect(u,0,p,512),o.fillStyle=`rgb(${150+m}, ${150+m}, ${150+m})`,o.fillRect(u,0,p,512);for(let b=0;b<9;b++){let v=r.range(0,512);s.fillStyle=`rgba(8, 5, 4, ${r.range(.06,.22)})`,s.fillRect(u+r.range(0,p),v,r.range(.6,1.4),r.range(30,160))}}let h=kr(Bt(t),1,1),f=kr(Bt(n),1,1);return f.colorSpace=Gn,{map:h,roughnessMap:f}}function pp(){let e=Ot(1024,1024),t=e.getContext("2d"),n=t.createLinearGradient(0,0,1024,1024);n.addColorStop(0,"#1b2e27"),n.addColorStop(.48,"#1f362d"),n.addColorStop(1,"#15251f"),t.fillStyle=n,t.fillRect(0,0,1024,1024);let s=20,o=1024/s;t.lineWidth=1;for(let r=0;r<=s;r++){let a=Math.round(r*o)+.5;t.strokeStyle=r%5===0?"rgba(141, 208, 190, 0.25)":"rgba(119, 184, 168, 0.12)",t.beginPath(),t.moveTo(a,0),t.lineTo(a,1024),t.moveTo(0,a),t.lineTo(1024,a),t.stroke()}for(let r=0;r<=s*4;r++){let a=Math.round(r*o/4)+.5;r%4!==0&&(t.strokeStyle="rgba(125, 187, 172, 0.035)",t.beginPath(),t.moveTo(a,0),t.lineTo(a,1024),t.stroke())}t.font=`600 15px ${At}`,t.fillStyle="rgba(168, 226, 205, 0.4)";for(let r=1;r<s;r++)t.fillText(String(r),r*o+4,20),t.fillText(String(s-r),6,r*o-4);return t.font=`600 24px ${mn}`,t.fillStyle="rgba(192, 239, 223, 0.62)",t.fillText("NEON RAIN / MODEL WORKBENCH",30,982),t.font=`12px ${At}`,t.fillStyle="rgba(154, 213, 194, 0.46)",t.fillText("SECTOR 08 \xB7 DISPLAY BUILD 2.4 \xB7 KEEP AWAY FROM WATER",31,1002),t.strokeStyle="rgba(255, 164, 104, 0.32)",t.lineWidth=2,t.strokeRect(210,236,470,380),t.strokeStyle="rgba(174, 236, 235, 0.2)",t.setLineDash([8,8]),t.strokeRect(270,290,350,270),t.setLineDash([]),t.fillStyle="rgba(227, 206, 148, 0.18)",t.save(),t.translate(660,84),t.rotate(-.07),t.fillRect(-66,0,132,34),t.restore(),Bt(e)}function mp(){let t=Ot(1024,576),n=t.getContext("2d"),s=n.createLinearGradient(0,0,1024,576);s.addColorStop(0,"#07101c"),s.addColorStop(1,"#0b1726"),n.fillStyle=s,n.fillRect(0,0,1024,576),n.fillStyle="#0b1729",n.fillRect(0,0,1024,34),n.fillStyle="#162b47",n.fillRect(0,34,1024,1);for(let h=0;h<3;h++)n.beginPath(),n.arc(20+h*18,17,4.5,0,Math.PI*2),n.fillStyle=["#ff6c8f","#ffcf6b","#6ee5bd"][h],n.globalAlpha=.78,n.fill();n.globalAlpha=1,n.font=`600 12px ${At}`,n.fillStyle="rgba(163, 208, 235, 0.64)",n.fillText("NEON RAIN \xB7 OBSERVATORY PROJECT / TERRARIUM_04.BLEND",88,22),n.fillStyle="rgba(12, 26, 45, 0.8)",n.fillRect(0,35,122,541),n.strokeStyle="rgba(103, 185, 223, 0.16)",n.beginPath(),n.moveTo(122,35),n.lineTo(122,576),n.stroke(),["VIEW","LIGHT","GRID","RENDER","CAM"].forEach((h,f)=>{n.fillStyle=f===0?"rgba(57, 187, 228, 0.2)":"rgba(255,255,255,0.035)",n.fillRect(14,58+f*44,94,31),n.fillStyle=f===0?"#a9efff":"rgba(143, 185, 212, 0.66)",n.font=`600 11px ${At}`,n.fillText(h,26,78+f*44)}),n.fillStyle="rgba(159, 205, 232, 0.4)",n.font=`10px ${At}`,n.fillText("WORLD",22,324),n.fillText("SECTOR 08",22,342),n.fillStyle="rgba(255, 92, 196, 0.75)",n.fillText("\u25CF LINK STABLE",22,520),n.save(),n.beginPath(),n.rect(142,54,620,430),n.clip();let r=n.createLinearGradient(0,54,0,484);r.addColorStop(0,"#081827"),r.addColorStop(.55,"#101a2c"),r.addColorStop(1,"#060b14"),n.fillStyle=r,n.fillRect(142,54,620,430),n.strokeStyle="rgba(96, 205, 235, 0.15)",n.lineWidth=1;for(let h=0;h<15;h++)n.beginPath(),n.moveTo(142,344+h*10),n.lineTo(762,344+h*10),n.stroke();for(let h=0;h<16;h++)n.beginPath(),n.moveTo(142+h*42,250),n.lineTo(330+h*26,484),n.stroke();let a=[118,210,155,284,190,336,226,170,256,204,300,162,236,182,320,245];for(let h=0;h<a.length;h++){let f=a[h],d=166+h*36,u=23+h%3*4;n.fillStyle="#0b1727",n.fillRect(d,484-f,u,f),n.fillStyle=h%2?"rgba(87, 229, 255, 0.55)":"rgba(255, 83, 202, 0.4)",n.fillRect(d,484-f,u,2),n.fillStyle="rgba(115, 216, 241, 0.24)";for(let p=0;p<Math.floor(f/18);p++)n.fillRect(d+4,484-f+10+p*18,4,2),n.fillRect(d+13,484-f+10+p*18,4,2)}n.fillStyle="rgba(104, 225, 255, 0.12)",n.fillRect(142,54,620,1),n.restore(),n.fillStyle="rgba(11, 26, 43, 0.9)",n.fillRect(782,35,242,541),n.strokeStyle="rgba(103, 185, 223, 0.16)",n.beginPath(),n.moveTo(782,35),n.lineTo(782,576),n.stroke(),n.font=`600 12px ${At}`,n.fillStyle="#c0e9ff",n.fillText("SCENE / \u5149\u4E0E\u73BB\u7483",802,72),n.fillStyle="rgba(146, 194, 219, 0.7)",n.font=`11px ${At}`,[["IBL","PMREM \xD7 3"],["SHADOW","4096 / SOFT"],["GTAO","0.35 / 16"],["BLOOM","0.16 / 0.35"],["EXPOSURE","1.12 NIGHT"],["GLASS","IOR 1.50 / THIN"]].forEach(([h,f],d)=>{n.fillStyle="rgba(136, 182, 208, 0.62)",n.fillText(h,802,112+d*31),n.fillStyle="#93e9ff",n.fillText(f,896,112+d*31)}),n.fillStyle="rgba(255, 197, 119, 0.7)",n.font=`10px ${At}`,n.fillText("FRAME 000487 / 24 FPS",802,546),n.fillStyle="rgba(134, 185, 214, 0.5)",n.fillText("CLICK TO INSPECT TERRARIUM",802,562),n.globalAlpha=.16,n.fillStyle="#000";for(let h=0;h<576;h+=4)n.fillRect(0,h,1024,1);n.globalAlpha=1;let l=n.createRadialGradient(1024*.45,576*.45,576*.2,1024*.5,576*.5,1024*.72);return l.addColorStop(0,"rgba(0,0,0,0)"),l.addColorStop(1,"rgba(0,0,0,0.38)"),n.fillStyle=l,n.fillRect(0,0,1024,576),Bt(t)}function gp(){let t=Ot(1024,256),n=t.getContext("2d"),s=n.createLinearGradient(0,0,1024,256);s.addColorStop(0,"#242018"),s.addColorStop(.45,"#15130e"),s.addColorStop(1,"#332a1d"),n.fillStyle=s,n.fillRect(0,0,1024,256),n.strokeStyle="rgba(202, 167, 103, 0.76)",n.lineWidth=4,n.strokeRect(16,16,992,224),n.strokeStyle="rgba(202, 167, 103, 0.34)",n.lineWidth=1,n.strokeRect(27,27,970,202),n.textAlign="center",n.fillStyle="rgba(236, 213, 166, 0.94)",n.font=`600 73px ${uu}`,n.fillText("NEON RAIN",1024/2,112),n.fillStyle="rgba(204, 175, 121, 0.85)",n.font=`600 25px ${At}`,n.fillText("SECTOR 08  \xB7  OBSERVATION TERRARIUM  \xB7  2088",1024/2,168),n.fillStyle="rgba(203, 172, 111, 0.6)",n.font=`400 18px ${At}`,n.fillText("RAIN / GLASS / LIGHT / MEMORY",1024/2,207);let o=Rt(88);for(let r=0;r<70;r++)n.fillStyle=`rgba(240, 209, 151, ${o.range(.02,.16)})`,n.fillRect(o.range(30,994),o.range(20,236),o.range(1,12),o.range(.6,2));return Bt(t)}function yp(){let t=Ot(1024,704),n=t.getContext("2d");n.fillStyle="#0b2232",n.fillRect(0,0,1024,704);let s=n.createLinearGradient(0,0,1024,704);s.addColorStop(0,"rgba(67, 157, 188, 0.16)"),s.addColorStop(1,"rgba(10, 24, 37, 0.04)"),n.fillStyle=s,n.fillRect(0,0,1024,704),n.strokeStyle="rgba(142, 221, 237, 0.14)",n.lineWidth=1;for(let h=0;h<=1024;h+=32)n.beginPath(),n.moveTo(h+.5,0),n.lineTo(h+.5,704),n.stroke();for(let h=0;h<=704;h+=32)n.beginPath(),n.moveTo(0,h+.5),n.lineTo(1024,h+.5),n.stroke();n.strokeStyle="rgba(166, 235, 248, 0.54)",n.lineWidth=2,n.strokeRect(48,42,928,620),n.strokeStyle="rgba(166, 235, 248, 0.2)",n.strokeRect(64,58,896,588),n.fillStyle="rgba(190, 242, 251, 0.92)",n.font=`600 35px ${At}`,n.fillText("NEON RAIN // TERRARIUM STUDY",92,120),n.fillStyle="rgba(160, 219, 236, 0.65)",n.font=`15px ${At}`,n.fillText("SECTOR 08 \xB7 DISPLAY OBJECT 04 \xB7 SCALE 1:24 \xB7 REV C",94,149);let o=300,r=212,a=424,c=300;n.strokeStyle="rgba(210, 246, 250, 0.78)",n.lineWidth=3,n.strokeRect(o,r,a,c),n.strokeStyle="rgba(112, 233, 255, 0.8)",n.lineWidth=2,n.strokeRect(o+18,r+14,a-36,c-26);for(let h=0;h<9;h++){let f=26+h%3*7,d=74+h*37%120;n.fillStyle=h%2?"rgba(255, 104, 204, 0.18)":"rgba(92, 221, 255, 0.18)",n.fillRect(o+38+h*39,r+c-56-d,f,d),n.strokeStyle=h%2?"rgba(255, 115, 212, 0.7)":"rgba(96, 231, 255, 0.7)",n.strokeRect(o+38+h*39,r+c-56-d,f,d)}return n.strokeStyle="rgba(204, 246, 250, 0.52)",n.lineWidth=1,n.beginPath(),n.moveTo(o+a/2,r-34),n.lineTo(o+a/2,r+c+34),n.moveTo(o-34,r+c/2),n.lineTo(o+a+34,r+c/2),n.stroke(),n.fillStyle="rgba(214, 250, 253, 0.7)",n.font=`13px ${At}`,n.fillText("CAM 00",o+a/2-28,r-44),n.fillText("504 \xD7 648",o+42,r+24),n.fillText("TANK 608 \xD7 472 \xD7 190",o+250,r+24),n.fillStyle="rgba(180, 236, 245, 0.62)",n.font=`14px ${At}`,[["01","GLASS 3mm \xB7 FLOAT","DIFFUSION"],["02","CITY LIGHT 23:48","WARM LAMP 2700K"],["03","RAIN / 98% / WIND 2.2","CONTAINED"],["04","MONITOR / OBSERVATION","REMOTE CAM"]].forEach((h,f)=>{let u=404+f*57;n.strokeStyle="rgba(171, 233, 243, 0.38)",n.strokeRect(94,u-23,166,36),n.fillStyle="rgba(182, 240, 249, 0.8)",n.fillText(h[0],106,u+2),n.fillStyle="rgba(158, 219, 233, 0.7)",n.font=`11px ${At}`,n.fillText(h[1],133,u-4),n.fillText(h[2],133,u+10),n.font=`14px ${At}`}),n.save(),n.translate(850,606),n.rotate(-.12),n.strokeStyle="rgba(255, 111, 195, 0.7)",n.lineWidth=3,n.strokeRect(-84,-28,168,56),n.fillStyle="rgba(255, 116, 199, 0.82)",n.font=`600 17px ${At}`,n.fillText("REV C / APPROVED",-68,5),n.restore(),Bt(t)}function vp(){let t=Ot(1024,352),n=t.getContext("2d");n.fillStyle="#090b0f",n.fillRect(0,0,1024,352);let s=5,o=15,r=18,a=(1024-r*2)/o,c=(352-r*2)/s,l=["ESC","1","2","3","4","5","6","7","8","9","0","-","=","BK","DEL","TAB","Q","W","E","R","T","Y","U","I","O","P","[","]","\\","PG","CAP","A","S","D","F","G","H","J","K","L",";","'","ENT","SHIFT","\u2191","SHIFT","Z","X","C","V","B","N","M",",",".","/","SHIFT","SHIFT","\u2190","\u2193","CTRL","WIN","ALT","","","","SPACE","","","","","ALT","FN","\u2190","\u2192"],h=Rt(901);for(let f=0;f<s;f++)for(let d=0;d<o;d++){let u=r+d*a+3,p=r+f*c+3,g=a-6,m=c-6;n.fillStyle="#141a22",ct(n,u,p,g,m,6),n.fill(),n.strokeStyle="rgba(101, 169, 198, 0.2)",n.lineWidth=1,n.stroke();let y=d<7?"rgba(255, 78, 199, 0.16)":"rgba(74, 224, 255, 0.15)";n.fillStyle=y,ct(n,u+3,p+m-6,g-6,3,2),n.fill();let b=l[f*o+d]||"";b&&(n.fillStyle="rgba(204, 232, 244, 0.64)",n.font=`${b.length>2?11:14}px ${At}`,n.fillText(b,u+8,p+m*.6)),h.chance(.2)&&(n.fillStyle="rgba(0,0,0,0.16)",n.fillRect(u+4,p+4,g-8,1))}return Bt(t)}function xp(){let t=Ot(768,512),n=t.getContext("2d");n.fillStyle="#b7ad95",n.fillRect(0,0,768,512);let s=n.createLinearGradient(0,0,768,0);s.addColorStop(0,"rgba(0,0,0,0.2)"),s.addColorStop(.06,"rgba(0,0,0,0)"),s.addColorStop(.5,"rgba(0,0,0,0.18)"),s.addColorStop(.94,"rgba(0,0,0,0)"),s.addColorStop(1,"rgba(0,0,0,0.18)"),n.fillStyle=s,n.fillRect(0,0,768,512),n.strokeStyle="rgba(60, 61, 57, 0.28)",n.lineWidth=1;for(let a=22;a<768;a+=23)n.beginPath(),n.moveTo(a,0),n.lineTo(a,512),n.stroke();for(let a=20;a<512;a+=23)n.beginPath(),n.moveTo(0,a),n.lineTo(768,a),n.stroke();n.fillStyle="rgba(35, 38, 38, 0.7)",n.font=`600 19px ${At}`,n.fillText("TERRARIUM / LIGHT TEST 17",34,44),n.font=`13px ${At}`,n.fillStyle="rgba(50, 54, 54, 0.72)";for(let a=0;a<6;a++)n.fillText(["- rain should stay inside","- bloom too strong? try .16","- fix glass seam top right","- warm lamp vs cyan city","- day: keep shadows soft","- check 4096 @ desk view"][a],34,78+a*27);n.strokeStyle="rgba(30, 43, 48, 0.8)",n.lineWidth=2,n.strokeRect(404,76,316,184),n.beginPath(),n.moveTo(418,88),n.lineTo(418,250),n.lineTo(706,250),n.moveTo(436,236),n.lineTo(436,142),n.lineTo(456,142),n.lineTo(456,195),n.lineTo(482,195),n.lineTo(482,105),n.lineTo(506,105),n.lineTo(506,228),n.moveTo(548,228),n.lineTo(548,126),n.lineTo(572,126),n.lineTo(572,176),n.lineTo(596,176),n.lineTo(596,108),n.lineTo(622,108),n.lineTo(622,232),n.moveTo(656,232),n.lineTo(656,164),n.lineTo(690,164),n.lineTo(690,232),n.stroke(),n.fillStyle="rgba(40, 48, 50, 0.7)",n.font=`11px ${At}`,n.fillText("A-A / GLASS",408,278),n.fillText("LAMP 2700K \u2192",420,304),n.strokeStyle="rgba(40, 48, 50, 0.55)",n.beginPath(),n.moveTo(420,310),n.lineTo(680,310),n.stroke(),["414","516","620","704"].forEach((a,c)=>{n.fillText(a,420+c*75,326),n.beginPath(),n.moveTo(420+c*75,312),n.lineTo(420+c*75,318),n.stroke()}),n.strokeStyle="rgba(255, 143, 206, 0.45)",n.lineWidth=6,n.beginPath(),n.moveTo(29,66),n.lineTo(279,66),n.stroke(),n.strokeStyle="rgba(82, 187, 255, 0.35)",n.lineWidth=4,n.beginPath(),n.moveTo(29,198),n.lineTo(277,198),n.stroke();let r=Rt(44);for(let a=0;a<400;a++)n.fillStyle=`rgba(57, 53, 47, ${r.range(.015,.05)})`,n.fillRect(r.range(0,768),r.range(0,512),r.range(1,4),r.range(1,2));return Bt(t)}var kr,bp=pt(()=>{Et();Di();zr();kr=(i,e,t)=>(i.wrapS=hn,i.wrapT=hn,i.repeat.set(e,t),i)});function Ut(i={}){return new It({fog:!1,...i})}function Ui(i,e,t){let n=i.clone();return n.repeat.set(e,t),n.needsUpdate=!0,n}function He(i,e,t,n=0,s=0,o=0,r={}){let a=new X(e,t);return a.position.set(n,s,o),r.rotation&&a.rotation.set(...r.rotation),r.name&&(a.name=r.name),a.castShadow=!1,a.receiveShadow=!1,a.userData.noKeyShadow=!0,i.add(a),a}function qn(i,e,t,n=.5,s=2){return new Ie(i,e,t,s,n)}function Qh(i,e,t,n,s,o,r=10){let a=new ke(n,n,1,r,1,!1),c=He(i,a,s,0,0,0,{name:o}),l=Gs(c,e,t);return c.scale.y=l,c}function Zb(i,e,t,n){let s=i.attributes.position,o=i.attributes.uv;if(o){for(let r=0;r<s.count;r++)o.setXY(r,(s.getX(r)-e)/n,(s.getY(r)-t)/n);o.needsUpdate=!0}}function Mp({scene:i,sky:e}){let t=new Qe;t.name="terrarium-room",t.visible=!1,t.userData.noKeyShadow=!0;let n=new Qe;n.name="terrarium-lights";let s={mode:"night",presentation:"city"},o=fp(4),r=dp(9),a=up(21),c=Ui(o.map,4.2,3.4),l=Ui(o.roughnessMap,4.2,3.4),h=Ui(o.map,1.3,1.65),f=Ui(o.roughnessMap,1.3,1.65),d=Ui(o.map,5.5,5.2),u=Ui(o.roughnessMap,5.5,5.2),p=Ui(r.map,2.4,1.8),g=Ui(r.roughnessMap,2.4,1.8),m=Ui(a.map,1,1),y=Ui(a.roughnessMap,1,1),b=pp(),v=mp(),E=gp(),I=yp(),T=vp(),A=xp(),M={deskWood:Ut({map:c,roughnessMap:l,roughness:1,metalness:0,color:16777215,envMapIntensity:.38}),baseWood:Ut({map:h,roughnessMap:f,roughness:1,metalness:0,color:15851984,envMapIntensity:.42}),floorWood:Ut({map:d,roughnessMap:u,roughness:1,metalness:0,color:12166028,envMapIntensity:.24}),baseTop:Ut({map:h,roughnessMap:f,roughness:1,metalness:0,color:13350047,envMapIntensity:.3}),wallPaint:Ut({map:p,roughnessMap:g,roughness:1,metalness:0,color:15001578,envMapIntensity:.22}),slatWall:Ut({map:m,roughnessMap:y,roughness:1,metalness:0,color:16777215,envMapIntensity:.28}),ceiling:Ut({color:658705,roughness:.9,metalness:0,envMapIntensity:.16}),mat:Ut({map:b,roughness:.72,metalness:.02,color:16777215,envMapIntensity:.26}),terrain:Ut({color:396049,roughness:.26,metalness:.4,envMapIntensity:.7}),brass:Ut({color:10582852,roughness:.31,metalness:.9,envMapIntensity:.95}),darkBrass:Ut({color:6047016,roughness:.38,metalness:.86,envMapIntensity:.72}),bronze:Ut({color:1840914,roughness:.39,metalness:.84,envMapIntensity:.58}),blackMetal:Ut({color:658448,roughness:.43,metalness:.72,envMapIntensity:.45}),monitorBody:Ut({color:724499,roughness:.38,metalness:.38,envMapIntensity:.45}),keyboardBody:Ut({color:658706,roughness:.56,metalness:.18,envMapIntensity:.35}),mouseBody:Ut({color:856343,roughness:.32,metalness:.3,envMapIntensity:.48}),ceramic:Ut({color:2305333,roughness:.29,metalness:.05,envMapIntensity:.55}),paper:Ut({map:A,roughness:.86,metalness:0,color:15919831,envMapIntensity:.12}),paperEdge:Ut({color:12103061,roughness:.92,metalness:0,envMapIntensity:.1}),notebookLeather:Ut({color:1776673,roughness:.64,metalness:.07,envMapIntensity:.32}),plantPot:Ut({color:2106923,roughness:.55,metalness:.12,envMapIntensity:.32}),leaf:Ut({color:4159051,roughness:.62,metalness:0,envMapIntensity:.28}),stem:Ut({color:2639918,roughness:.7,metalness:0,envMapIntensity:.22}),plaque:Ut({map:E,roughness:.38,metalness:.48,envMapIntensity:.72,color:16777215}),blueprint:Ut({map:I,roughness:.82,metalness:.02,envMapIntensity:.14,color:16777215}),screen:new bt({map:v,color:15923199,toneMapped:!1,fog:!1}),keys:new bt({map:T,color:11977681,toneMapped:!1,fog:!1}),lampShade:Ut({color:1906707,roughness:.36,metalness:.8,envMapIntensity:.55,side:xt}),lampInner:Ut({color:2891283,roughness:.5,metalness:.25,envMapIntensity:.2,emissive:16757353,emissiveIntensity:1.4,side:bn}),bulb:new bt({color:16770493,toneMapped:!1,fog:!1}),windowGlass:new fi({color:8300987,roughness:.04,metalness:0,ior:1.5,transparent:!0,opacity:.055,envMapIntensity:1.3,depthWrite:!1,side:Mi,fog:!1,clearcoat:1,clearcoatRoughness:.03}),glass:new fi({color:10409176,roughness:.035,metalness:0,ior:1.5,transparent:!0,opacity:.06,envMapIntensity:1,depthWrite:!1,side:Mi,fog:!1,clearcoat:1,clearcoatRoughness:.025})},U=Ys.tank,x=Ys.room,S=Ys.desk,N=Ys.mat,z=U.baseTop-U.baseBottom;He(t,qn(U.baseX*2,z,U.baseZMax-U.baseZMin,5,3),M.baseWood,0,(U.baseTop+U.baseBottom)/2,(U.baseZMin+U.baseZMax)/2,{name:"tank-plinth"});let B=U.baseTop-1.4;He(t,new ve(U.baseX*2+2,1.6,4),M.brass,0,B,U.baseZMax+1.2,{name:"plinth-trim-front"}),He(t,new ve(U.baseX*2+2,1.6,4),M.brass,0,B,U.baseZMin-1.2,{name:"plinth-trim-back"}),He(t,new ve(4,1.6,U.baseZMax-U.baseZMin+2.4),M.brass,U.baseX+1.2,B,(U.baseZMin+U.baseZMax)/2,{name:"plinth-trim-right"}),He(t,new ve(4,1.6,U.baseZMax-U.baseZMin+2.4),M.brass,-U.baseX-1.2,B,(U.baseZMin+U.baseZMax)/2,{name:"plinth-trim-left"});let C=.3,L=-C/2,H=new Qe;H.name="terrarium-terrain";let O=(P,V,ne,ie)=>{He(H,new ve(P,C,V),M.terrain,ne,L,ie)};O(86,608,-193,-108),O(86,608,193,-108),O(300,22,0,-401),O(300,26,0,183),t.add(H);let Y=U.baseTop,F=186.3,se=Y+F/2,G=He(t,qn(478,F,3,.8,2),M.glass,0,se,197.5,{name:"glass-front"});G.renderOrder=6;let ae=He(t,qn(478,F,3,.8,2),M.glass,0,se,-413.5,{name:"glass-back"});ae.renderOrder=6;let q=He(t,qn(3,F,614,.8,2),M.glass,-237.5,se,-108,{name:"glass-left"});q.renderOrder=6;let j=He(t,qn(3,F,614,.8,2),M.glass,237.5,se,-108,{name:"glass-right"});j.renderOrder=6;let de=He(t,qn(478,3,614,.8,2),M.glass,0,187.5,-108,{name:"glass-top"});de.renderOrder=6;let Q=190.5;for(let P of[-239,239])for(let V of[-415,199])He(t,new ve(5,196,5),M.bronze,P,94,V,{name:"tank-post"}),He(t,new ve(11,5,11),M.brass,P,192,V,{name:"tank-post-cap"});He(t,new ve(483,5,5),M.bronze,0,Q,199,{name:"tank-rim-front"}),He(t,new ve(483,5,5),M.bronze,0,Q,-415,{name:"tank-rim-back"}),He(t,new ve(5,5,619),M.bronze,239,Q,-108,{name:"tank-rim-right"}),He(t,new ve(5,5,619),M.bronze,-239,Q,-108,{name:"tank-rim-left"}),He(t,new ve(164,4,5),M.brass,0,197,-108,{name:"lid-handle"});for(let P of[-78,78])He(t,new ve(6,12,8),M.bronze,P,192.5,-108);let we=-28;He(t,new ve(194,50,3),M.bronze,0,we,U.baseZMax+1.4,{name:"plaque-backing"}),He(t,new tt(180,45),M.plaque,0,we,U.baseZMax+3.05,{name:"plaque"});let oe=new bt({color:5957631,toneMapped:!1,fog:!1});He(t,new cs(2.4,16),oe,181,-45,U.baseZMax+.35,{name:"status-led"});let ce=x.halfWidth,me=x.backZ,J=x.frontZ,_=x.floorY,$=x.ceilingY,Z=x.window,te=(me+J)/2,ye=$-_,_e=J-me,Se=(_+$)/2,D=new Ii;D.moveTo(-ce,_),D.lineTo(ce,_),D.lineTo(ce,$),D.lineTo(-ce,$),D.closePath();let w=new Ns;w.moveTo(-Z.x,Z.y0),w.lineTo(-Z.x,Z.y1),w.lineTo(Z.x,Z.y1),w.lineTo(Z.x,Z.y0),w.closePath(),D.holes.push(w);let k=new wr(D);Zb(k,-ce,_,640),He(t,k,M.slatWall,0,0,me,{name:"wall-back"}),He(t,new tt(_e,ye),M.wallPaint,-ce,Se,te,{rotation:[0,Math.PI/2,0],name:"wall-left"}),He(t,new tt(_e,ye),M.wallPaint,ce,Se,te,{rotation:[0,-Math.PI/2,0],name:"wall-right"}),He(t,new tt(ce*2,ye),M.wallPaint,0,Se,J,{rotation:[0,Math.PI,0],name:"wall-front"}),He(t,new tt(ce*2,_e),M.floorWood,0,_,te,{rotation:[-Math.PI/2,0,0],name:"floor"}),He(t,new tt(ce*2,_e),M.ceiling,0,$,te,{rotation:[Math.PI/2,0,0],name:"ceiling"}),He(t,new tt(Z.x*2,Z.y1-Z.y0),M.windowGlass,0,(Z.y0+Z.y1)/2,me+8,{name:"window-pane"}).renderOrder=5;let ee=new ot({uniforms:{uTime:{value:0},uOpacity:{value:.78}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,blending:Nn,toneMapped:!1,fog:!1}),pe=He(t,new tt(Z.x*2,Z.y1-Z.y0),ee,0,(Z.y0+Z.y1)/2,me+16,{name:"window-rain"});pe.renderOrder=5,Sn((P,V)=>{ee.uniforms.uTime.value=V});let he=70,Ee=me+22;He(t,new ve(60,Z.y1-Z.y0+120,he),M.bronze,-Z.x-30,(Z.y0+Z.y1)/2,Ee,{name:"window-frame-left"}),He(t,new ve(60,Z.y1-Z.y0+120,he),M.bronze,Z.x+30,(Z.y0+Z.y1)/2,Ee,{name:"window-frame-right"}),He(t,new ve(Z.x*2+120,60,he),M.bronze,0,Z.y1+30,Ee,{name:"window-frame-top"}),He(t,new ve(Z.x*2+120,60,he),M.bronze,0,Z.y0-30,Ee,{name:"window-frame-bottom"}),He(t,new ve(30,Z.y1-Z.y0,44),M.bronze,-Z.x/3,(Z.y0+Z.y1)/2,me+30,{name:"window-mullion-a"}),He(t,new ve(30,Z.y1-Z.y0,44),M.bronze,Z.x/3,(Z.y0+Z.y1)/2,me+30,{name:"window-mullion-b"}),He(t,new ve(Z.x*2,30,44),M.bronze,0,(Z.y0+Z.y1)/2,me+30,{name:"window-mullion-h"}),He(t,new ve(Z.x*2+140,22,150),M.darkBrass,0,Z.y0-70,me+110,{name:"window-sill"}),He(t,new ve(770,540,12),M.bronze,1440,760,me+14,{name:"blueprint-frame"}),He(t,new tt(720,495),M.blueprint,1440,760,me+20.8,{name:"blueprint-poster"}),He(t,new ve(ce*2,90,18),M.bronze,0,_+45,me+9,{name:"baseboard-back"}),He(t,new ve(18,90,_e),M.bronze,-ce+9,_+45,te,{name:"baseboard-left"}),He(t,new ve(18,90,_e),M.bronze,ce-9,_+45,te,{name:"baseboard-right"}),He(t,qn(S.x*2,S.thickness,S.zMax-S.zMin,9,4),M.deskWood,0,S.topY-S.thickness/2,(S.zMin+S.zMax)/2,{name:"desk-top"});let Re=S.topY-S.thickness;for(let P of[-1050,1050])for(let V of[-900,800])He(t,new ve(64,Re-_,64),M.blackMetal,P,(Re+_)/2,V,{name:"desk-leg"});He(t,new ve(1960,26,48),M.blackMetal,0,S.topY-S.thickness-13,-960,{name:"desk-apron"});let Te=N.xMax-N.xMin,Ze=N.zMax-N.zMin;He(t,qn(Te,N.thickness,Ze,.5,2),M.mat,(N.xMin+N.xMax)/2,N.topY-N.thickness/2,(N.zMin+N.zMax)/2,{name:"workmat"});let xe=new Qe;xe.name="monitor",t.add(xe),He(xe,qn(300,18,190,4,2),M.monitorBody,-720,S.topY+9,-770,{name:"monitor-foot"}),He(xe,new ve(58,168,52),M.monitorBody,-720,S.topY+100,-782,{name:"monitor-neck"}),He(xe,qn(736,432,32,7,3),M.monitorBody,-720,322,-758,{name:"monitor-shell"});let Ne=He(xe,new tt(690,392),M.screen,-720,326,-741.7,{name:"monitor-screen"});Ne.renderOrder=0;let je=Ut({color:14268765,roughness:.82,metalness:0,envMapIntensity:.12});He(xe,new tt(72,72),je,-1020,148,-741.2,{name:"sticky-note",rotation:[0,0,.06]});let ze=new Qe;ze.name="keyboard",t.add(ze),He(ze,qn(580,18,200,5,2),M.keyboardBody,0,N.topY+9,520,{name:"keyboard-body"});let Ae=He(ze,new tt(558,182),M.keys,0,N.topY+18.2,520,{name:"keyboard-keys",rotation:[-Math.PI/2,0,0]});Ae.renderOrder=1;let rt=new bt({color:new De(2872575),toneMapped:!1,fog:!1});He(ze,new ve(530,1.2,1.2),rt,0,N.topY+1.2,621,{name:"keyboard-underglow"}),He(t,qn(82,31,124,10,3),M.mouseBody,410,N.topY+15.5,520,{name:"mouse"}),He(t,qn(14,8,32,3,2),M.blackMetal,410,N.topY+32.5,512,{name:"mouse-wheel"});let Ke=new Qe;Ke.name="desk-lamp",t.add(Ke);let lt=new R(870,S.topY,-610);He(Ke,new ke(95,102,24,32),M.blackMetal,lt.x,lt.y+12,lt.z,{name:"lamp-base"});let W=new R(lt.x,lt.y+24,lt.z),Le=new R(lt.x,292,lt.z),re=new R(658,408,-486),ge=new R(556,336,-370);Qh(Ke,W,Le,11,M.blackMetal,"lamp-post"),Qh(Ke,Le,re,9,M.blackMetal,"lamp-arm"),He(Ke,new at(20,16,10),M.brass,Le.x,Le.y,Le.z,{name:"lamp-joint"}),He(Ke,new at(15,14,9),M.brass,re.x,re.y,re.z,{name:"lamp-joint-head"});let Be=He(Ke,new ei(122,172,32,1,!0),M.lampShade,0,0,0,{name:"lamp-shade"});Gs(Be,ge,re),Be.scale.y=1;let Fe=He(Ke,new ei(112,160,32,1,!0),M.lampInner,0,0,0,{name:"lamp-shade-inner"});Gs(Fe,ge,re);let dt=ge.clone().lerp(re,.22);He(Ke,new at(18,18,12),M.bulb,dt.x,dt.y,dt.z,{name:"lamp-bulb"});let Ht=new Qe;Ht.name="mug",t.add(Ht),He(Ht,new ke(40,34,92,32,1,!0),M.ceramic,650,N.topY+46,235,{name:"mug-body"}),He(Ht,new cs(34,32),M.ceramic,650,N.topY+.2,235,{name:"mug-bottom",rotation:[-Math.PI/2,0,0]});let Pn=new bt({color:1051400,toneMapped:!1,fog:!1});He(Ht,new cs(34.5,32),Pn,650,N.topY+82.5,235,{name:"coffee",rotation:[-Math.PI/2,0,0]}),He(Ht,new ut(27,7.5,12,24,Math.PI),M.ceramic,690,N.topY+47,235,{name:"mug-handle",rotation:[0,0,-Math.PI/2]}).scale.set(1,1.05,1);let Kt=new Qe;Kt.name="sketchbook",t.add(Kt);let Hn=-515,Ki=545;He(Kt,qn(478,16,312,4,2),M.notebookLeather,Hn,N.topY+8,Ki,{name:"sketchbook-cover"});for(let P of[-1,1])He(Kt,new ve(222,16,292),M.paperEdge,Hn+P*112,N.topY+24,Ki,{name:"sketchbook-paper-block"});He(Kt,new tt(466,290),M.paper,Hn,N.topY+32.4,Ki,{name:"sketchbook-pages",rotation:[-Math.PI/2,0,0]});for(let P=-5;P<=5;P++)He(Kt,new ut(5,1.8,6,14),M.darkBrass,Hn,N.topY+33,Ki+P*26,{rotation:[Math.PI/2,0,0],name:"sketchbook-ring"});let Hi=new Qe;Hi.name="pen",Kt.add(Hi),He(Hi,new ke(3.4,3.4,150,10),M.brass,0,0,0,{rotation:[0,0,Math.PI/2]}),He(Hi,new ei(4.2,22,10),M.brass,85,0,0,{rotation:[0,0,-Math.PI/2]}),Hi.position.set(Hn+84,N.topY+40,Ki+112),Hi.rotation.y=.28;let kn=new Qe;kn.name="plant",t.add(kn),He(kn,new ke(52,42,92,24),M.plantPot,-1010,S.topY+46,-690,{name:"plant-pot"}),He(kn,new ut(51,5.5,10,24),M.plantPot,-1010,S.topY+91,-690,{name:"plant-rim"});let zi=Rt(507),Xr=[];for(let P=0;P<16;P++){let V=P/16*Math.PI*2+zi.range(-.18,.18),ne=zi.range(.15,.8),ie=zi.range(26,66),K=zi.range(78,190),Ce=new at(1,7,5);Ce.scale(8.5,zi.range(42,72),4.2),Ce.rotateZ(ne*(P%2?.76:.52)),Ce.rotateY(V),Ce.translate(-1010+Math.cos(V)*ie,S.topY+K,-690+Math.sin(V)*ie),Xr.push(Ce)}let Wo=He(kn,pn(Xr,!1),M.leaf,0,0,0,{name:"plant-leaves"});Wo.frustumCulled=!1;for(let P=0;P<6;P++){let V=P/6*Math.PI*2+.3,ne=new R(-1010,S.topY+90,-690),ie=new R(-1010+Math.cos(V)*36,S.topY+168,-690+Math.sin(V)*36);Qh(kn,ne,ie,3.2,M.stem,"plant-stem",6)}let ii=new X(new at(6e3,48,32),e.material);ii.name="terrarium-window-sky",ii.frustumCulled=!1,ii.renderOrder=-20,ii.layers.set(Ys.outerLayer),t.add(ii);let si=new hs(5401599,0);si.name="terrarium-window-light",si.position.set(0,1200,-2400),si.target.position.set(0,90,-100),si.castShadow=!1,n.add(si,si.target);let Fn=new al(16757355,0,2400,.75,.9,2);Fn.name="terrarium-lamp-light",Fn.position.copy(dt),Fn.target.position.set(50,-20,200),Fn.castShadow=!1,n.add(Fn,Fn.target);let ri=new hs(16763283,0);ri.name="terrarium-studio-bounce",ri.position.set(760,640,1800),ri.target.position.set(0,60,-60),ri.castShadow=!1,n.add(ri,ri.target);let Xo=Un(t,{name:"terrarium-static"});t.traverse(P=>{(P.isMesh||P.isPoints||P.isSprite||P.isLine)&&(P.layers.set(Ys.roomLayer),P.userData.noKeyShadow=!0)}),ii.layers.set(Ys.outerLayer),i.add(t,n);function Yr(){let P=jh[s.mode]||jh.night,V=s.presentation==="desk";si.color.setHex(P.window.color),si.intensity=V?P.window.intensity:0,Fn.color.setHex(P.lamp.color),Fn.intensity=V?P.lamp.intensity:0,ri.color.setHex(P.bounce.color),ri.intensity=V?P.bounce.intensity:0,V&&P.screenGlow?M.screen.color.setRGB(...P.screenGlow):V||M.screen.color.setRGB(.95,.97,1),M.lampInner.emissiveIntensity=V?P.lampEmissive:0,M.bulb.color.setHex(V?16764822:3156514)}function Wl(P){jh[P]&&(s.mode=P,Yr())}function Xl(P){s.presentation=P==="desk"?"desk":"city",t.visible=s.presentation==="desk",Yr()}return Yr(),{room:t,lightRig:n,outerSky:ii,lights:{window:si,lamp:Fn,bounce:ri},mergeStats:Xo,get mode(){return s.mode},get presentation(){return s.presentation},setTimeMode:Wl,setPresentation:Xl}}var Ys,jh,Ep=pt(()=>{Et();Do();Lo();Di();Ho();bp();Ys=Object.freeze({outerLayer:0,roomLayer:2,tank:{innerX:236,innerZMin:-412,innerZMax:196,innerYMax:185,glassThickness:3,baseTop:-.3,baseBottom:-55.8,baseX:252,baseZMin:-430,baseZMax:214,center:new R(0,92.5,-108)},room:{halfWidth:1900,backZ:-1700,frontZ:1900,floorY:-750,ceilingY:1750,window:{x:1e3,y0:40,y1:1180}},desk:{topY:-57,thickness:36,zMin:-1e3,zMax:900,x:1150},mat:{topY:-55.8,thickness:1.2,xMin:-700,xMax:800,zMin:-700,zMax:800}}),jh={night:{window:{color:5401599,intensity:.45},lamp:{color:16757355,intensity:6e6},bounce:{color:16763283,intensity:1},screenGlow:[1.55,1.66,1.82],lampEmissive:1.6},day:{window:{color:14674687,intensity:.9},lamp:{color:16757355,intensity:3e3},bounce:{color:16769730,intensity:.22},screenGlow:[.97,.99,1],lampEmissive:.22},dusk:{window:{color:16752237,intensity:.58},lamp:{color:16757355,intensity:32e5},bounce:{color:16764831,intensity:.6},screenGlow:[1.28,1.38,1.54],lampEmissive:1}}});var tM=Np(()=>{Et();Wd();Xd();Yd();Kd();_h();Qd();$d();Di();iu();Hu();Vu();Zu();Ju();zr();Ho();tp();ip();hp();Ep();var yn=document.getElementById("stage"),Pp=document.getElementById("loading"),Sp=document.getElementById("loader-step"),_p=document.getElementById("loader-pct"),ni=document.getElementById("about"),Kb=document.getElementById("hint"),Fr=document.getElementById("view-tag-text"),Tp=[...document.querySelectorAll(".preset-btn")],Go=document.getElementById("btn-time"),wp=document.getElementById("time-label"),Rp=document.getElementById("period-label"),Ap=document.getElementById("clock-label"),$h=document.getElementById("scene-veil"),Ip={street:{position:new R(.2,2.55,36),target:new R(1.2,12.2,-62),tag:"CAM_01 \xB7 STREET LEVEL"},skyline:{position:new R(18,13.5,9),target:new R(8,23,-98),tag:"CAM_02 \xB7 TOWER SKYLINE"},aerial:{position:new R(-42,60,48),target:new R(2,17,-72),tag:"CAM_03 \xB7 AERIAL OVERVIEW"}},Jb={position:new R(.6,3,48),target:new R(.9,14,-62),tag:"CAM_01 \xB7 STREET LEVEL"},Gr={position:new R(580,530,1340),target:new R(0,95,-60),tag:"CAM_00 \xB7 DESK TERRARIUM"},jb=1,Qb={minDistance:6.5,maxDistance:185,minPolar:.16,maxPolar:Math.PI*.57},Vo={minDistance:480,maxDistance:1600,minPolar:.14,maxPolar:Math.PI*.49},Vr={x:[-18,18],y:[1,50],z:[-115,42]},Wr={x:[-250,250],y:[0,150],z:[-80,160]},Gl={radius:7,thickness:3.5},Cp=.06;function Vl(i){return i<.8}function ef(i,e){if(i==="desk")return Vl(e)?{position:Gr.target.clone().add(Gr.position.clone().sub(Gr.target).multiplyScalar(jb)),target:Gr.target.clone(),tag:Gr.tag}:Gr;let t=Ip[i];if(!t||!Vl(e))return t;if(i==="street")return Jb;let n=i==="aerial"?1.14:1.28;return{position:t.target.clone().add(t.position.clone().sub(t.target).multiplyScalar(n)),target:t.target.clone(),tag:t.tag}}function tf(i,e=!1){return e?Vl(i)?50:42:Vl(i)?67:59}var $b={name:"CinemaGradeShader",uniforms:{tDiffuse:{value:null},uTime:{value:0},uResolution:{value:new le(1,1)},uAberration:{value:.001},uGrain:{value:.026},uVignette:{value:.3}},vertexShader:`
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
  `};function xs(i,e){Sp&&(Sp.textContent=i),_p&&(_p.textContent=String(e).padStart(2,"0")),Pp?.style.setProperty("--load-progress",`${e}%`)}function bs(){return new Promise(i=>requestAnimationFrame(()=>i()))}function Dp(i){console.error("[neon-rain]",i);let e=document.getElementById("webgl-error");e&&(e.hidden=!1),Pp?.classList.add("is-hidden"),document.body.classList.add("is-ready")}async function eM(){if(!yn)throw new Error("Missing #stage");if(!window.WebGL2RenderingContext)throw new Error("WebGL 2 is not available in this browser.");let i=yn.clientWidth||window.innerWidth,e=yn.clientHeight||window.innerHeight,t=Math.min(window.screen.width,window.screen.height)<760,n=Math.min(window.devicePixelRatio||1,t?1.2:1.35),s=document.createElement("canvas");s.setAttribute("aria-hidden","true"),yn.appendChild(s);let o=new Va({canvas:s,antialias:!1,alpha:!1,stencil:!1,depth:!0,powerPreference:"high-performance"});o.setPixelRatio(n),o.setSize(i,e,!1),o.outputColorSpace=Ln,o.toneMapping=_o,o.toneMappingExposure=.98,o.setClearColor(198158,1),du(Math.min(8,o.capabilities.getMaxAnisotropy())),s.addEventListener("webglcontextlost",w=>{w.preventDefault(),Dp(new Error("WebGL context lost"))});let r=new Xa;r.name="NeonRainCity",r.fog=new Wa(463402,.0043);let a=i/e,c="desk",l=ef("desk",a),h=new ln(tf(a,!0),a,5,12e3);h.position.copy(l.position),h.layers.enable(1),h.layers.enable(2),h.lookAt(l.target);let f=new gl(h,s);f.target.copy(l.target),f.enableDamping=!0,f.dampingFactor=.058,f.rotateSpeed=.5,f.zoomSpeed=.82,f.panSpeed=.65,f.screenSpacePanning=!0,f.minDistance=Vo.minDistance,f.maxDistance=Vo.maxDistance,f.minPolarAngle=Vo.minPolar,f.maxPolarAngle=Vo.maxPolar,f.update();let d=new Vt(i*n,e*n,{type:$t,samples:4}),u=new xl(o,d);u.setPixelRatio(n),u.setSize(i,e);let p=new bl(r,h);u.addPass(p);let g=new Lr(new le(i,e),.4,.56,.74);u.addPass(g);let m=new Dr($b);m.uniforms.uResolution.value.set(i*n,e*n),u.addPass(m),u.addPass(new Ml);let y=new _l(i,e);u.addPass(y),xs("IGNITING SKY DOME",10),await bs();let b=nu(r);xs("COMPILING NEON GRID",24),await bs();let v=Uu(r,r.fog),E=Un(v.group,{name:"city-static"});xs("ROUTING TRANSIT LINES",46),await bs();let I=Gu(r);xs("WAKING THE NIGHT WALKERS",65),await bs();let T=qu(r);xs("LETTING IT RAIN",84),await bs();let A=Ku(r,h,o,{rainContainment:{anchor:new R(0,0,0),scale:2,depthMax:5e3,sizeGain:1.8}});xs("SEALING THE TERRARIUM",91),await bs();let M=Mp({scene:r,sky:b});xs("FINALIZING EXPOSURE",95),await bs();let U=cp({scene:r,camera:h,sky:b,width:i,height:e});u.insertPass(U,1);let x=np({renderer:o,scene:r,sky:b,keyLight:v.lights.key,city:v}),N=v.group.getObjectByName("WetRoad")?.material?.uniforms||null,z=N?{color:N.uFogColor.value.clone(),density:N.uFogDensity.value}:null,B=w=>{let k=c==="desk",ee=k?Cp:1;o.toneMappingExposure=w.exposure*(k&&w.id==="night"?1.14:1),r.fog&&(r.fog.density=w.fogDensity*ee),N&&(k?(N.uFogColor.value.setHex(w.fogColor),N.uFogDensity.value=w.fogDensity*ee):(N.uFogColor.value.copy(z.color),N.uFogDensity.value=z.density))},C=ep({renderer:o,scene:r,sky:b,lights:v.lights,bloomPass:g,initial:"night",onModeChange:(w,k)=>{M.setTimeMode(w),B(k)}});function L(w){c=w==="desk"?"desk":"city";let k=c==="desk",ee=C.getSnapshot().config;M.setPresentation(c),b.mesh.visible=!k,A.setViewMode?.(c),B(ee);let pe=k?Vo:Qb;f.minDistance=pe.minDistance,f.maxDistance=pe.maxDistance,f.minPolarAngle=pe.minPolar,f.maxPolarAngle=pe.maxPolar,U.updateGtaoMaterial(k?{radius:Gl.radius,thickness:Gl.thickness}:{radius:.35,thickness:1}),h.near=k?5:.12,h.far=k?12e3:1e3,h.updateProjectionMatrix()}L("desk"),f.update();let H=()=>{let{mode:w,config:k,next:ee}=C.getSnapshot();return Go&&(Go.dataset.mode=k.id,Go.setAttribute("aria-label",`\u5207\u6362\u65F6\u6BB5\uFF0C\u5F53\u524D${k.label}`),Go.title=`\u5207\u6362\u65F6\u6BB5\uFF1A${k.label} \u2192 ${ee.label}`),wp&&(wp.textContent=k.label),Rp&&(Rp.textContent=k.period),Ap&&(Ap.textContent=k.clock),document.body.dataset.time=k.id,w},O=()=>{C.cycle(),H()};H(),Go?.addEventListener("click",O);let Y=()=>{let w=yn.clientWidth||window.innerWidth,k=yn.clientHeight||window.innerHeight;h.aspect=w/k,h.fov=tf(h.aspect,c==="desk"),h.updateProjectionMatrix(),o.setPixelRatio(_e),o.setSize(w,k,!1),u.setSize(w,k),m.uniforms.uResolution.value.set(w*_e,k*_e),g.setSize(w,k)},F=0;window.addEventListener("resize",()=>{window.clearTimeout(F),F=window.setTimeout(Y,80)}),typeof ResizeObserver<"u"&&new ResizeObserver(()=>{window.clearTimeout(F),F=window.setTimeout(Y,80)}).observe(yn);let se=null,G=!1,ae=!1,q=w=>{let k=h.position,ee=.72,pe=v.collisionBoxes;for(let he=0;he<pe.length;he++){let Ee=pe[he];k.x>Ee.minX&&k.x<Ee.maxX&&k.z>Ee.minZ&&k.z<Ee.maxZ&&Ee.top>ee&&(ee=Ee.top)}k.y<ee&&(k.y+=(ee-k.y)*(1-Math.exp(-w*9)),ee-k.y<.025&&(k.y=ee),h.lookAt(f.target))},j=()=>{G||(G=!0,Kb?.classList.add("is-hidden"))};window.setTimeout(j,9e3);let de=w=>{for(let k of Tp)k.classList.toggle("is-active",k.dataset.view===w)},Q=()=>(yn.clientWidth||window.innerWidth)/(yn.clientHeight||window.innerHeight),we=w=>{let k=ef(w,Q());k&&(se=null,h.position.copy(k.position),f.target.copy(k.target),L(w==="desk"?"desk":"city"),h.fov=tf(Q(),w==="desk"),h.updateProjectionMatrix(),h.lookAt(f.target),de(w),Fr&&(Fr.textContent=k.tag),j(),f.enabled=!0,f.update())},oe=w=>{if(!$h){we(w);return}ae=!0,se=null,f.enabled=!1,yn.classList.remove("is-dragging"),j(),$h.classList.add("is-active"),window.setTimeout(()=>{we(w),f.enabled=!1,requestAnimationFrame(()=>{requestAnimationFrame(()=>{$h.classList.remove("is-active"),window.setTimeout(()=>{ae=!1,f.enabled=!0,f.update()},380)})})},260)},ce=(w,k=1.9)=>{if(ae)return;let ee=ef(w,Q());if(!ee)return;if((w==="desk"?"desk":"city")!==c){oe(w);return}se={elapsed:0,duration:k,fromPos:h.position.clone(),toPos:ee.position.clone(),fromTarget:f.target.clone(),toTarget:ee.target.clone()},f.enabled=!1,de(w),Fr&&(Fr.textContent=ee.tag),j()};de("desk");for(let w of Tp)w.addEventListener("click",()=>ce(w.dataset.view));document.getElementById("btn-reset")?.addEventListener("click",()=>ce("desk",1.7));let me=()=>{let w=document.getElementById("btn-fullscreen");if(!w)return;let k=!!document.fullscreenElement;w.setAttribute("aria-label",k?"\u9000\u51FA\u5168\u5C4F":"\u5207\u6362\u5168\u5C4F"),w.setAttribute("title",k?"\u9000\u51FA\u5168\u5C4F":"\u5207\u6362\u5168\u5C4F")};document.getElementById("btn-fullscreen")?.addEventListener("click",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch(w){console.warn("[neon-rain] fullscreen unavailable",w)}}),document.addEventListener("fullscreenchange",me),document.getElementById("btn-info")?.addEventListener("click",()=>{ni&&(typeof ni.showModal=="function"?ni.showModal():ni.setAttribute("open",""))}),document.getElementById("btn-close-about")?.addEventListener("click",()=>{ni&&(typeof ni.close=="function"?ni.close():ni.removeAttribute("open"))}),ni?.addEventListener("click",w=>{w.target===ni&&typeof ni.close=="function"&&ni.close()}),window.addEventListener("keydown",w=>{if(w.defaultPrevented||w.ctrlKey||w.metaKey||w.altKey||ni?.open)return;let k=w.key.toLowerCase();ae||(k==="r"&&ce("desk",1.7),k==="h"&&j(),k==="t"&&O())});let J=()=>{se||ae||(de(""),Fr&&(Fr.textContent="FREE CAMERA \xB7 ORBIT"),j())};s.addEventListener("pointerdown",()=>{ae||(se&&(se=null,f.enabled=!0,f.update()),yn.classList.add("is-dragging"),j())}),window.addEventListener("pointerup",()=>yn.classList.remove("is-dragging")),s.addEventListener("wheel",()=>{se||ae||j()},{passive:!0}),f.addEventListener("start",J),f.addEventListener("end",()=>yn.classList.remove("is-dragging"));let _=new Cr,$=0,Z=0,te=0,ye=0,_e=n,Se=!0,D=()=>{if(!Se)return;if(document.hidden){_.getDelta(),requestAnimationFrame(D);return}requestAnimationFrame(D);let w=_.getDelta(),k=Math.min(w,.05);if($+=k,se){se.elapsed+=k;let ee=ti(se.elapsed/se.duration,0,1),pe=ee<.5?4*ee*ee*ee:1-Math.pow(-2*ee+2,3)/2;h.position.lerpVectors(se.fromPos,se.toPos,pe),f.target.lerpVectors(se.fromTarget,se.toTarget,pe),h.lookAt(f.target),ee>=1&&(f.enabled=!0,se=null,f.update())}else c==="desk"?(f.target.x=ti(f.target.x,Wr.x[0],Wr.x[1]),f.target.y=ti(f.target.y,Wr.y[0],Wr.y[1]),f.target.z=ti(f.target.z,Wr.z[0],Wr.z[1]),f.update()):(f.target.x=ti(f.target.x,Vr.x[0],Vr.x[1]),f.target.y=ti(f.target.y,Vr.y[0],Vr.y[1]),f.target.z=ti(f.target.z,Vr.z[0],Vr.z[1]),f.update(),q(k));for(let ee of wl)ee(k,$);tu($),b.material.uniforms.uTime.value=$,m.uniforms.uTime.value=$,u.render(k),w<.12?(Z++,te+=w):(Z=0,te=0),te>3.5&&(Z/te<28&&ye<2&&!se&&(ye++,_e=ye===1?Math.min(_e,1):.82,x.setQuality(ye),U.setQuality(ye),y.enabled=ye<2,o.setPixelRatio(_e),u.setPixelRatio(_e),u.setSize(yn.clientWidth||window.innerWidth,yn.clientHeight||window.innerHeight),m.uniforms.uResolution.value.set((yn.clientWidth||window.innerWidth)*_e,(yn.clientHeight||window.innerHeight)*_e),g.setSize(yn.clientWidth||window.innerWidth,yn.clientHeight||window.innerHeight)),Z=0,te=0)};for(let w of wl)w(0,0);b.material.uniforms.uTime.value=0,u.render(0),o.compile(r,h),xs("TERRARIUM ONLINE",100),document.getElementById("loader-step").textContent="TERRARIUM ONLINE",await bs(),document.body.classList.remove("is-loading"),document.body.classList.add("is-ready"),window.__NEON_CITY__={scene:r,camera:h,controls:f,renderer:o,composer:u,city:v,transit:I,people:T,weather:A,terrarium:M,timeOfDay:C,shadows:x,gtaoPass:U,smaaPass:y,get presentation(){return c},ambientOcclusion:{get radius(){return U.gtaoMaterial.uniforms.radius.value},get thickness(){return U.gtaoMaterial.uniforms.thickness.value},get samples(){return U.gtaoMaterial.defines.SAMPLES},blendIntensity:U.blendIntensity,reference:{radius:.35,thickness:1,samples:16,blendIntensity:.85,deskRadius:Gl.radius,deskThickness:Gl.thickness,deskFogScale:Cp}},pause:()=>{Se=!1},resume:()=>{Se||(Se=!0,_.getDelta(),requestAnimationFrame(D))},setView:(w,k=1.7)=>{(w==="desk"||Ip[w])&&ce(w,k)},mergeStats:{city:E},stats:{drawCalls:o.info.render.calls,triangles:o.info.render.triangles,programs:o.info.programs?.length||0}},D()}eM().catch(i=>{Dp(i)})});tM();})();
