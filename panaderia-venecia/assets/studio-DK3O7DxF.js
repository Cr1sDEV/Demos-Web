import{c as Ka,N as Bt,S as Jt,C as Ge,R as Ya,V as mt,w as fi,M as Ot,F as ra,W as Vi,a as dn,b as rt,L as Kt,H as zn,U as en,D as Lt,B as Rt,d as pn,e as De,f as Et,p as qa,E as ja,g as je,P as jt,A as Za,h as qn,i as It,j as Hn,k as Ci,l as Rn,m as bn,n as aa,o as $a,q as an,r as Gn,s as Qa,t as Ja,u as vn,O as eo,v as to,x as no,y as io,z as ro,G as ao,I as oo,J as so,K as co,Q as lo,T as fo,X as uo,Y as po,Z as ho,_ as mo,$ as oa,a0 as sa,a1 as hn,a2 as Nn,a3 as Nt,a4 as Sn,a5 as ca,a6 as Zt,a7 as _o,a8 as go,a9 as vo,aa as Eo,ab as la,ac as So,ad as To,ae as Mo,af as fa,ag as We,ah as xo,ai as Ao,aj as Ro,ak as tn,al as Pi,am as $t,an as At,ao as ua,ap as Qt,aq as Ut,ar as Vn,as as da,at as pa,au as ha,av as wi,aw as bo,ax as Co,ay as Po,az as wo,aA as ma,aB as Yt,aC as Lo,aD as Do,aE as yo,aF as _a,aG as Uo,aH as ga,aI as va,aJ as jn,aK as Zn,aL as $n,aM as Qn,aN as Qe,aO as ki,aP as zi,aQ as Wi,aR as Xi,aS as Ki,aT as Yi,aU as qi,aV as ji,aW as Zi,aX as $i,aY as Qi,aZ as Ji,a_ as er,a$ as tr,b0 as nr,b1 as ir,b2 as rr,b3 as ar,b4 as or,b5 as sr,b6 as cr,b7 as lr,b8 as fr,b9 as ur,ba as dr,bb as pr,bc as hr,bd as mr,be as ui,bf as di,bg as pi,bh as hi,bi as mi,bj as _i,bk as gi,bl as Io,bm as _r,bn as No,bo as On,bp as Oo,bq as gr,br as vr,bs as Er,bt as vi,bu as Ei,bv as Fo,bw as Ea,bx as Bo,by as Wn,bz as Ho,bA as Go,bB as Sa,bC as Li,bD as Sr,bE as Ta,bF as Tr,bG as Ma,bH as Cn,bI as mn,bJ as xa,bK as qt,bL as Vo,bM as ko,bN as zo,bO as Mr,bP as ht,bQ as Wo,bR as Aa,bS as Xo,bT as Ko,bU as Yo,bV as qo,bW as jo,bX as Zo,bY as $o,bZ as Qo,b_ as Jo,b$ as Si,c0 as es,c1 as ts,c2 as ns,c3 as is,c4 as rs,c5 as as,c6 as os,c7 as Ti,c8 as Ra,c9 as ss,ca as Mn,cb as ba,cc as Dt,cd as cs,ce as ls,cf as Mi,cg as xi,ch as kn,ci as fs,cj as Di,ck as yi,cl as us,cm as ds,cn as ps,co as Jn,cp as hs,cq as cn,cr as ms,cs as _s,ct as gs,cu as vs,cv as Es,cw as Ss,cx as xn,cy as Mt,cz as Ts,cA as Ms,cB as xs,cC as As,cD as Ca,cE as Rs,cF as xr,cG as Ar,cH as Rr,cI as bs,cJ as Pa,cK as Cs,cL as Ps,cM as ln,cN as on,cO as An,cP as ws,cQ as Ls,cR as wa,cS as br,cT as Ds,cU as ys,cV as Us}from"./three-core-D0GV0Ugt.js";/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function La(){let e=null,n=!1,t=null,i=null;function r(a,o){t(a,o),i=e.requestAnimationFrame(r)}return{start:function(){n!==!0&&t!==null&&(i=e.requestAnimationFrame(r),n=!0)},stop:function(){e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(a){t=a},setContext:function(a){e=a}}}function Is(e){const n=new WeakMap;function t(s,l){const f=s.array,h=s.usage,p=f.byteLength,_=e.createBuffer();e.bindBuffer(l,_),e.bufferData(l,f,h),s.onUploadCallback();let g;if(f instanceof Float32Array)g=e.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)g=e.HALF_FLOAT;else if(f instanceof Uint16Array)s.isFloat16BufferAttribute?g=e.HALF_FLOAT:g=e.UNSIGNED_SHORT;else if(f instanceof Int16Array)g=e.SHORT;else if(f instanceof Uint32Array)g=e.UNSIGNED_INT;else if(f instanceof Int32Array)g=e.INT;else if(f instanceof Int8Array)g=e.BYTE;else if(f instanceof Uint8Array)g=e.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)g=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:_,type:g,bytesPerElement:f.BYTES_PER_ELEMENT,version:s.version,size:p}}function i(s,l,f){const h=l.array,p=l.updateRanges;if(e.bindBuffer(f,s),p.length===0)e.bufferSubData(f,0,h);else{p.sort((g,R)=>g.start-R.start);let _=0;for(let g=1;g<p.length;g++){const R=p[_],A=p[g];A.start<=R.start+R.count+1?R.count=Math.max(R.count,A.start+A.count-R.start):(++_,p[_]=A)}p.length=_+1;for(let g=0,R=p.length;g<R;g++){const A=p[g];e.bufferSubData(f,A.start*h.BYTES_PER_ELEMENT,h,A.start,A.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(s){return s.isInterleavedBufferAttribute&&(s=s.data),n.get(s)}function a(s){s.isInterleavedBufferAttribute&&(s=s.data);const l=n.get(s);l&&(e.deleteBuffer(l.buffer),n.delete(s))}function o(s,l){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){const h=n.get(s);(!h||h.version<s.version)&&n.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}const f=n.get(s);if(f===void 0)n.set(s,t(s,l));else if(f.version<s.version){if(f.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,s,l),f.version=s.version}}return{get:r,remove:a,update:o}}var Ns=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Os=`#ifdef USE_ALPHAHASH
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
#endif`,Fs=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bs=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hs=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gs=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vs=`#ifdef USE_AOMAP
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
#endif`,ks=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zs=`#ifdef USE_BATCHING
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
#endif`,Ws=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xs=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ks=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ys=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qs=`#ifdef USE_IRIDESCENCE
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
#endif`,js=`#ifdef USE_BUMPMAP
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
#endif`,Zs=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$s=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qs=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Js=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ec=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,nc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ic=`#if defined( USE_COLOR_ALPHA )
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
#endif`,rc=`#define PI 3.141592653589793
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
} // validated`,ac=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,oc=`vec3 transformedNormal = objectNormal;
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
#endif`,sc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,uc="gl_FragColor = linearToOutputTexel( gl_FragColor );",dc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pc=`#ifdef USE_ENVMAP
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
#endif`,hc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mc=`#ifdef USE_ENVMAP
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
#endif`,_c=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gc=`#ifdef USE_ENVMAP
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
#endif`,vc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ec=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tc=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mc=`#ifdef USE_GRADIENTMAP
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
}`,xc=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ac=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bc=`uniform bool receiveShadow;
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
#endif`,Cc=`#ifdef USE_ENVMAP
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
#endif`,Pc=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lc=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yc=`PhysicalMaterial material;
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
#endif`,Uc=`struct PhysicalMaterial {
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
}`,Ic=`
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
#endif`,Nc=`#if defined( RE_IndirectDiffuse )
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
#endif`,Oc=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vc=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kc=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zc=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wc=`#if defined( USE_POINTS_UV )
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
#endif`,Xc=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kc=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yc=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qc=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jc=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zc=`#ifdef USE_MORPHTARGETS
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
#endif`,$c=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qc=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jc=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,el=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nl=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,il=`#ifdef USE_NORMALMAP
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
#endif`,rl=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,al=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ol=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sl=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cl=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ll=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fl=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ul=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dl=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pl=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hl=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ml=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_l=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vl=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,El=`float getShadowMask() {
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
}`,Sl=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tl=`#ifdef USE_SKINNING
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
#endif`,Ml=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xl=`#ifdef USE_SKINNING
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
#endif`,Al=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rl=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bl=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cl=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pl=`#ifdef USE_TRANSMISSION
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
#endif`,wl=`#ifdef USE_TRANSMISSION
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
#endif`,Ll=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ul=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Il=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nl=`uniform sampler2D t2D;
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
}`,Ol=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fl=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Bl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hl=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gl=`#include <common>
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
}`,Vl=`#if DEPTH_PACKING == 3200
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
}`,kl=`#define DISTANCE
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
}`,zl=`#define DISTANCE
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
}`,Wl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xl=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kl=`uniform float scale;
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
}`,Yl=`uniform vec3 diffuse;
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
}`,ql=`#include <common>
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
}`,jl=`uniform vec3 diffuse;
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
}`,Zl=`#define LAMBERT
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
}`,$l=`#define LAMBERT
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
}`,Ql=`#define MATCAP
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
}`,Jl=`#define MATCAP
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
}`,ef=`#define NORMAL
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
}`,tf=`#define NORMAL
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
}`,nf=`#define PHONG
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
}`,rf=`#define PHONG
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
}`,af=`#define STANDARD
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
}`,of=`#define STANDARD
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
}`,sf=`#define TOON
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
}`,cf=`#define TOON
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
}`,lf=`uniform float size;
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
}`,ff=`uniform vec3 diffuse;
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
}`,uf=`#include <common>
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
}`,df=`uniform vec3 color;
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
}`,pf=`uniform float rotation;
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
}`,hf=`uniform vec3 diffuse;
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
}`,Fe={alphahash_fragment:Ns,alphahash_pars_fragment:Os,alphamap_fragment:Fs,alphamap_pars_fragment:Bs,alphatest_fragment:Hs,alphatest_pars_fragment:Gs,aomap_fragment:Vs,aomap_pars_fragment:ks,batching_pars_vertex:zs,batching_vertex:Ws,begin_vertex:Xs,beginnormal_vertex:Ks,bsdfs:Ys,iridescence_fragment:qs,bumpmap_pars_fragment:js,clipping_planes_fragment:Zs,clipping_planes_pars_fragment:$s,clipping_planes_pars_vertex:Qs,clipping_planes_vertex:Js,color_fragment:ec,color_pars_fragment:tc,color_pars_vertex:nc,color_vertex:ic,common:rc,cube_uv_reflection_fragment:ac,defaultnormal_vertex:oc,displacementmap_pars_vertex:sc,displacementmap_vertex:cc,emissivemap_fragment:lc,emissivemap_pars_fragment:fc,colorspace_fragment:uc,colorspace_pars_fragment:dc,envmap_fragment:pc,envmap_common_pars_fragment:hc,envmap_pars_fragment:mc,envmap_pars_vertex:_c,envmap_physical_pars_fragment:Cc,envmap_vertex:gc,fog_vertex:vc,fog_pars_vertex:Ec,fog_fragment:Sc,fog_pars_fragment:Tc,gradientmap_pars_fragment:Mc,lightmap_pars_fragment:xc,lights_lambert_fragment:Ac,lights_lambert_pars_fragment:Rc,lights_pars_begin:bc,lights_toon_fragment:Pc,lights_toon_pars_fragment:wc,lights_phong_fragment:Lc,lights_phong_pars_fragment:Dc,lights_physical_fragment:yc,lights_physical_pars_fragment:Uc,lights_fragment_begin:Ic,lights_fragment_maps:Nc,lights_fragment_end:Oc,logdepthbuf_fragment:Fc,logdepthbuf_pars_fragment:Bc,logdepthbuf_pars_vertex:Hc,logdepthbuf_vertex:Gc,map_fragment:Vc,map_pars_fragment:kc,map_particle_fragment:zc,map_particle_pars_fragment:Wc,metalnessmap_fragment:Xc,metalnessmap_pars_fragment:Kc,morphinstance_vertex:Yc,morphcolor_vertex:qc,morphnormal_vertex:jc,morphtarget_pars_vertex:Zc,morphtarget_vertex:$c,normal_fragment_begin:Qc,normal_fragment_maps:Jc,normal_pars_fragment:el,normal_pars_vertex:tl,normal_vertex:nl,normalmap_pars_fragment:il,clearcoat_normal_fragment_begin:rl,clearcoat_normal_fragment_maps:al,clearcoat_pars_fragment:ol,iridescence_pars_fragment:sl,opaque_fragment:cl,packing:ll,premultiplied_alpha_fragment:fl,project_vertex:ul,dithering_fragment:dl,dithering_pars_fragment:pl,roughnessmap_fragment:hl,roughnessmap_pars_fragment:ml,shadowmap_pars_fragment:_l,shadowmap_pars_vertex:gl,shadowmap_vertex:vl,shadowmask_pars_fragment:El,skinbase_vertex:Sl,skinning_pars_vertex:Tl,skinning_vertex:Ml,skinnormal_vertex:xl,specularmap_fragment:Al,specularmap_pars_fragment:Rl,tonemapping_fragment:bl,tonemapping_pars_fragment:Cl,transmission_fragment:Pl,transmission_pars_fragment:wl,uv_pars_fragment:Ll,uv_pars_vertex:Dl,uv_vertex:yl,worldpos_vertex:Ul,background_vert:Il,background_frag:Nl,backgroundCube_vert:Ol,backgroundCube_frag:Fl,cube_vert:Bl,cube_frag:Hl,depth_vert:Gl,depth_frag:Vl,distanceRGBA_vert:kl,distanceRGBA_frag:zl,equirect_vert:Wl,equirect_frag:Xl,linedashed_vert:Kl,linedashed_frag:Yl,meshbasic_vert:ql,meshbasic_frag:jl,meshlambert_vert:Zl,meshlambert_frag:$l,meshmatcap_vert:Ql,meshmatcap_frag:Jl,meshnormal_vert:ef,meshnormal_frag:tf,meshphong_vert:nf,meshphong_frag:rf,meshphysical_vert:af,meshphysical_frag:of,meshtoon_vert:sf,meshtoon_frag:cf,points_vert:lf,points_frag:ff,shadow_vert:uf,shadow_frag:df,sprite_vert:pf,sprite_frag:hf},re={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},wt={basic:{uniforms:ht([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:ht([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:ht([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:ht([re.common,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.roughnessmap,re.metalnessmap,re.fog,re.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:ht([re.common,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.gradientmap,re.fog,re.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:ht([re.common,re.bumpmap,re.normalmap,re.displacementmap,re.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:ht([re.points,re.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:ht([re.common,re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:ht([re.common,re.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:ht([re.common,re.bumpmap,re.normalmap,re.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:ht([re.sprite,re.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distanceRGBA:{uniforms:ht([re.common,re.displacementmap,{referencePosition:{value:new De},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distanceRGBA_vert,fragmentShader:Fe.distanceRGBA_frag},shadow:{uniforms:ht([re.lights,re.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};wt.physical={uniforms:ht([wt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};const Ln={r:0,b:0,g:0},Vt=new Ta,mf=new Ot;function _f(e,n,t,i,r,a,o){const s=new Ge(0);let l=a===!0?0:1,f,h,p=null,_=0,g=null;function R(x){let T=x.isScene===!0?x.background:null;return T&&T.isTexture&&(T=(x.backgroundBlurriness>0?t:n).get(T)),T}function A(x){let T=!1;const U=R(x);U===null?c(s,l):U&&U.isColor&&(c(U,1),T=!0);const P=e.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(e.autoClear||T)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function u(x,T){const U=R(T);U&&(U.isCubeTexture||U.mapping===Wn)?(h===void 0&&(h=new At(new Li(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:Sr(wt.backgroundCube.uniforms),vertexShader:wt.backgroundCube.vertexShader,fragmentShader:wt.backgroundCube.fragmentShader,side:Rt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,I,V){this.matrixWorld.copyPosition(V.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Vt.copy(T.backgroundRotation),Vt.x*=-1,Vt.y*=-1,Vt.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(Vt.y*=-1,Vt.z*=-1),h.material.uniforms.envMap.value=U,h.material.uniforms.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(mf.makeRotationFromEuler(Vt)),h.material.toneMapped=rt.getTransfer(U.colorSpace)!==Qe,(p!==U||_!==U.version||g!==e.toneMapping)&&(h.material.needsUpdate=!0,p=U,_=U.version,g=e.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):U&&U.isTexture&&(f===void 0&&(f=new At(new wi(2,2),new tn({name:"BackgroundMaterial",uniforms:Sr(wt.background.uniforms),vertexShader:wt.background.vertexShader,fragmentShader:wt.background.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(f)),f.material.uniforms.t2D.value=U,f.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,f.material.toneMapped=rt.getTransfer(U.colorSpace)!==Qe,U.matrixAutoUpdate===!0&&U.updateMatrix(),f.material.uniforms.uvTransform.value.copy(U.matrix),(p!==U||_!==U.version||g!==e.toneMapping)&&(f.material.needsUpdate=!0,p=U,_=U.version,g=e.toneMapping),f.layers.enableAll(),x.unshift(f,f.geometry,f.material,0,0,null))}function c(x,T){x.getRGB(Ln,Sa(e)),i.buffers.color.setClear(Ln.r,Ln.g,Ln.b,T,o)}function C(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0)}return{getClearColor:function(){return s},setClearColor:function(x,T=1){s.set(x),l=T,c(s,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,c(s,l)},render:A,addToRenderList:u,dispose:C}}function gf(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=_(null);let a=r,o=!1;function s(v,L,H,Y,W){let q=!1;const X=p(Y,H,L);a!==X&&(a=X,f(a.object)),q=g(v,Y,H,W),q&&R(v,Y,H,W),W!==null&&n.update(W,e.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,T(v,L,H,Y),W!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(W).buffer))}function l(){return e.createVertexArray()}function f(v){return e.bindVertexArray(v)}function h(v){return e.deleteVertexArray(v)}function p(v,L,H){const Y=H.wireframe===!0;let W=i[v.id];W===void 0&&(W={},i[v.id]=W);let q=W[L.id];q===void 0&&(q={},W[L.id]=q);let X=q[Y];return X===void 0&&(X=_(l()),q[Y]=X),X}function _(v){const L=[],H=[],Y=[];for(let W=0;W<t;W++)L[W]=0,H[W]=0,Y[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:H,attributeDivisors:Y,object:v,attributes:{},index:null}}function g(v,L,H,Y){const W=a.attributes,q=L.attributes;let X=0;const ne=H.getAttributes();for(const k in ne)if(ne[k].location>=0){const Me=W[k];let ye=q[k];if(ye===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(ye=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(ye=v.instanceColor)),Me===void 0||Me.attribute!==ye||ye&&Me.data!==ye.data)return!0;X++}return a.attributesNum!==X||a.index!==Y}function R(v,L,H,Y){const W={},q=L.attributes;let X=0;const ne=H.getAttributes();for(const k in ne)if(ne[k].location>=0){let Me=q[k];Me===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(Me=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(Me=v.instanceColor));const ye={};ye.attribute=Me,Me&&Me.data&&(ye.data=Me.data),W[k]=ye,X++}a.attributes=W,a.attributesNum=X,a.index=Y}function A(){const v=a.newAttributes;for(let L=0,H=v.length;L<H;L++)v[L]=0}function u(v){c(v,0)}function c(v,L){const H=a.newAttributes,Y=a.enabledAttributes,W=a.attributeDivisors;H[v]=1,Y[v]===0&&(e.enableVertexAttribArray(v),Y[v]=1),W[v]!==L&&(e.vertexAttribDivisor(v,L),W[v]=L)}function C(){const v=a.newAttributes,L=a.enabledAttributes;for(let H=0,Y=L.length;H<Y;H++)L[H]!==v[H]&&(e.disableVertexAttribArray(H),L[H]=0)}function x(v,L,H,Y,W,q,X){X===!0?e.vertexAttribIPointer(v,L,H,W,q):e.vertexAttribPointer(v,L,H,Y,W,q)}function T(v,L,H,Y){A();const W=Y.attributes,q=H.getAttributes(),X=L.defaultAttributeValues;for(const ne in q){const k=q[ne];if(k.location>=0){let me=W[ne];if(me===void 0&&(ne==="instanceMatrix"&&v.instanceMatrix&&(me=v.instanceMatrix),ne==="instanceColor"&&v.instanceColor&&(me=v.instanceColor)),me!==void 0){const Me=me.normalized,ye=me.itemSize,ke=n.get(me);if(ke===void 0)continue;const ce=ke.buffer,xe=ke.type,be=ke.bytesPerElement,F=xe===e.INT||xe===e.UNSIGNED_INT||me.gpuType===ma;if(me.isInterleavedBufferAttribute){const B=me.data,ee=B.stride,pe=me.offset;if(B.isInstancedInterleavedBuffer){for(let ue=0;ue<k.locationSize;ue++)c(k.location+ue,B.meshPerAttribute);v.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let ue=0;ue<k.locationSize;ue++)u(k.location+ue);e.bindBuffer(e.ARRAY_BUFFER,ce);for(let ue=0;ue<k.locationSize;ue++)x(k.location+ue,ye/k.locationSize,xe,Me,ee*be,(pe+ye/k.locationSize*ue)*be,F)}else{if(me.isInstancedBufferAttribute){for(let B=0;B<k.locationSize;B++)c(k.location+B,me.meshPerAttribute);v.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let B=0;B<k.locationSize;B++)u(k.location+B);e.bindBuffer(e.ARRAY_BUFFER,ce);for(let B=0;B<k.locationSize;B++)x(k.location+B,ye/k.locationSize,xe,Me,ye*be,ye/k.locationSize*B*be,F)}}else if(X!==void 0){const Me=X[ne];if(Me!==void 0)switch(Me.length){case 2:e.vertexAttrib2fv(k.location,Me);break;case 3:e.vertexAttrib3fv(k.location,Me);break;case 4:e.vertexAttrib4fv(k.location,Me);break;default:e.vertexAttrib1fv(k.location,Me)}}}}C()}function U(){V();for(const v in i){const L=i[v];for(const H in L){const Y=L[H];for(const W in Y)h(Y[W].object),delete Y[W];delete L[H]}delete i[v]}}function P(v){if(i[v.id]===void 0)return;const L=i[v.id];for(const H in L){const Y=L[H];for(const W in Y)h(Y[W].object),delete Y[W];delete L[H]}delete i[v.id]}function I(v){for(const L in i){const H=i[L];if(H[v.id]===void 0)continue;const Y=H[v.id];for(const W in Y)h(Y[W].object),delete Y[W];delete H[v.id]}}function V(){E(),o=!0,a!==r&&(a=r,f(a.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:s,reset:V,resetDefaultState:E,dispose:U,releaseStatesOfGeometry:P,releaseStatesOfProgram:I,initAttributes:A,enableAttribute:u,disableUnusedAttributes:C}}function vf(e,n,t){let i;function r(f){i=f}function a(f,h){e.drawArrays(i,f,h),t.update(h,i,1)}function o(f,h,p){p!==0&&(e.drawArraysInstanced(i,f,h,p),t.update(h,i,p))}function s(f,h,p){if(p===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,f,0,h,0,p);let g=0;for(let R=0;R<p;R++)g+=h[R];t.update(g,i,1)}function l(f,h,p,_){if(p===0)return;const g=n.get("WEBGL_multi_draw");if(g===null)for(let R=0;R<f.length;R++)o(f[R],h[R],_[R]);else{g.multiDrawArraysInstancedWEBGL(i,f,0,h,0,_,0,p);let R=0;for(let A=0;A<p;A++)R+=h[A]*_[A];t.update(R,i,1)}}this.setMode=r,this.render=a,this.renderInstances=o,this.renderMultiDraw=s,this.renderMultiDrawInstances=l}function Ef(e,n,t,i){let r;function a(){if(r!==void 0)return r;if(n.has("EXT_texture_filter_anisotropic")===!0){const I=n.get("EXT_texture_filter_anisotropic");r=e.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(I){return!(I!==It&&i.convert(I)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(I){const V=I===zn&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(I!==en&&i.convert(I)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Yt&&!V)}function l(I){if(I==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=t.precision!==void 0?t.precision:"highp";const h=l(f);h!==f&&(console.warn("THREE.WebGLRenderer:",f,"not supported, using",h,"instead."),f=h);const p=t.logarithmicDepthBuffer===!0,_=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),g=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),R=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=e.getParameter(e.MAX_TEXTURE_SIZE),u=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),c=e.getParameter(e.MAX_VERTEX_ATTRIBS),C=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),x=e.getParameter(e.MAX_VARYING_VECTORS),T=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),U=R>0,P=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:s,precision:f,logarithmicDepthBuffer:p,reversedDepthBuffer:_,maxTextures:g,maxVertexTextures:R,maxTextureSize:A,maxCubemapSize:u,maxAttributes:c,maxVertexUniforms:C,maxVaryings:x,maxFragmentUniforms:T,vertexTextures:U,maxSamples:P}}function Sf(e){const n=this;let t=null,i=0,r=!1,a=!1;const o=new fa,s=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,_){const g=p.length!==0||_||i!==0||r;return r=_,i=p.length,g},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(p,_){t=h(p,_,0)},this.setState=function(p,_,g){const R=p.clippingPlanes,A=p.clipIntersection,u=p.clipShadows,c=e.get(p);if(!r||R===null||R.length===0||a&&!u)a?h(null):f();else{const C=a?0:i,x=C*4;let T=c.clippingState||null;l.value=T,T=h(R,_,x,g);for(let U=0;U!==x;++U)T[U]=t[U];c.clippingState=T,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=C}};function f(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function h(p,_,g,R){const A=p!==null?p.length:0;let u=null;if(A!==0){if(u=l.value,R!==!0||u===null){const c=g+A*4,C=_.matrixWorldInverse;s.getNormalMatrix(C),(u===null||u.length<c)&&(u=new Float32Array(c));for(let x=0,T=g;x!==A;++x,T+=4)o.copy(p[x]).applyMatrix4(C,s),o.normal.toArray(u,T),u[T+3]=o.constant}l.value=u,l.needsUpdate=!0}return n.numPlanes=A,n.numIntersection=0,u}}function Tf(e){let n=new WeakMap;function t(o,s){return s===vi?o.mapping=Cn:s===Ei&&(o.mapping=mn),o}function i(o){if(o&&o.isTexture){const s=o.mapping;if(s===vi||s===Ei)if(n.has(o)){const l=n.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const f=new Fo(l.height);return f.fromEquirectangularTexture(e,o),n.set(o,f),o.addEventListener("dispose",r),t(f.texture,o.mapping)}else return null}}return o}function r(o){const s=o.target;s.removeEventListener("dispose",r);const l=n.get(s);l!==void 0&&(n.delete(s),l.dispose())}function a(){n=new WeakMap}return{get:i,dispose:a}}const sn=4,Cr=[.125,.215,.35,.446,.526,.582],Xt=20,ei=new xa,Pr=new Ge;let ti=null,ni=0,ii=0,ri=!1;const Wt=(1+Math.sqrt(5))/2,rn=1/Wt,wr=[new De(-Wt,rn,0),new De(Wt,rn,0),new De(-rn,0,Wt),new De(rn,0,Wt),new De(0,Wt,-rn),new De(0,Wt,rn),new De(-1,1,-1),new De(1,1,-1),new De(-1,1,1),new De(1,1,1)],Mf=new De;class Lr{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,t=0,i=.1,r=100,a={}){const{size:o=256,position:s=Mf}=a;ti=this._renderer.getRenderTarget(),ni=this._renderer.getActiveCubeFace(),ii=this._renderer.getActiveMipmapLevel(),ri=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(n,i,r,l,s),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ur(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(ti,ni,ii),this._renderer.xr.enabled=ri,n.scissorTest=!1,Dn(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===Cn||n.mapping===mn?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),ti=this._renderer.getRenderTarget(),ni=this._renderer.getActiveCubeFace(),ii=this._renderer.getActiveMipmapLevel(),ri=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(n,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Nt,minFilter:Nt,generateMipmaps:!1,type:zn,format:It,colorSpace:Et,depthBuffer:!1},r=Dr(n,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Dr(n,t,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xf(a)),this._blurMaterial=Af(a,n,t)}return r}_compileMaterial(n){const t=new At(this._lodPlanes[0],n);this._renderer.compile(t,ei)}_sceneToCubeUV(n,t,i,r,a){const l=new jt(90,1,t,i),f=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],p=this._renderer,_=p.autoClear,g=p.toneMapping;p.getClearColor(Pr),p.toneMapping=Bt,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(r),p.clearDepth(),p.setRenderTarget(null));const A=new qt({name:"PMREM.Background",side:Rt,depthWrite:!1,depthTest:!1}),u=new At(new Li,A);let c=!1;const C=n.background;C?C.isColor&&(A.color.copy(C),n.background=null,c=!0):(A.color.copy(Pr),c=!0);for(let x=0;x<6;x++){const T=x%3;T===0?(l.up.set(0,f[x],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+h[x],a.y,a.z)):T===1?(l.up.set(0,0,f[x]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+h[x],a.z)):(l.up.set(0,f[x],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+h[x]));const U=this._cubeSize;Dn(r,T*U,x>2?U:0,U,U),p.setRenderTarget(r),c&&p.render(u,l),p.render(n,l)}u.geometry.dispose(),u.material.dispose(),p.toneMapping=g,p.autoClear=_,n.background=C}_textureToCubeUV(n,t){const i=this._renderer,r=n.mapping===Cn||n.mapping===mn;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ur()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yr());const a=r?this._cubemapMaterial:this._equirectMaterial,o=new At(this._lodPlanes[0],a),s=a.uniforms;s.envMap.value=n;const l=this._cubeSize;Dn(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,ei)}_applyPMREM(n){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let a=1;a<r;a++){const o=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),s=wr[(r-a-1)%wr.length];this._blur(n,a-1,a,o,s)}t.autoClear=i}_blur(n,t,i,r,a){const o=this._pingPongRenderTarget;this._halfBlur(n,o,t,i,r,"latitudinal",a),this._halfBlur(o,n,i,i,r,"longitudinal",a)}_halfBlur(n,t,i,r,a,o,s){const l=this._renderer,f=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,p=new At(this._lodPlanes[r],f),_=f.uniforms,g=this._sizeLods[i]-1,R=isFinite(a)?Math.PI/(2*g):2*Math.PI/(2*Xt-1),A=a/R,u=isFinite(a)?1+Math.floor(h*A):Xt;u>Xt&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${u} samples when the maximum is set to ${Xt}`);const c=[];let C=0;for(let I=0;I<Xt;++I){const V=I/A,E=Math.exp(-V*V/2);c.push(E),I===0?C+=E:I<u&&(C+=2*E)}for(let I=0;I<c.length;I++)c[I]=c[I]/C;_.envMap.value=n.texture,_.samples.value=u,_.weights.value=c,_.latitudinal.value=o==="latitudinal",s&&(_.poleAxis.value=s);const{_lodMax:x}=this;_.dTheta.value=R,_.mipInt.value=x-i;const T=this._sizeLods[r],U=3*T*(r>x-sn?r-x+sn:0),P=4*(this._cubeSize-T);Dn(t,U,P,3*T,2*T),l.setRenderTarget(t),l.render(p,ei)}}function xf(e){const n=[],t=[],i=[];let r=e;const a=e-sn+1+Cr.length;for(let o=0;o<a;o++){const s=Math.pow(2,r);t.push(s);let l=1/s;o>e-sn?l=Cr[o-e+sn-1]:o===0&&(l=0),i.push(l);const f=1/(s-2),h=-f,p=1+f,_=[h,h,p,h,p,p,h,h,p,p,h,p],g=6,R=6,A=3,u=2,c=1,C=new Float32Array(A*R*g),x=new Float32Array(u*R*g),T=new Float32Array(c*R*g);for(let P=0;P<g;P++){const I=P%3*2/3-1,V=P>2?0:-1,E=[I,V,0,I+2/3,V,0,I+2/3,V+1,0,I,V,0,I+2/3,V+1,0,I,V+1,0];C.set(E,A*R*P),x.set(_,u*R*P);const v=[P,P,P,P,P,P];T.set(v,c*R*P)}const U=new Pi;U.setAttribute("position",new $t(C,A)),U.setAttribute("uv",new $t(x,u)),U.setAttribute("faceIndex",new $t(T,c)),n.push(U),r>sn&&r--}return{lodPlanes:n,sizeLods:t,sigmas:i}}function Dr(e,n,t){const i=new dn(e,n,t);return i.texture.mapping=Wn,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Dn(e,n,t,i,r){e.viewport.set(n,t,i,r),e.scissor.set(n,t,i,r)}function Af(e,n,t){const i=new Float32Array(Xt),r=new De(0,1,0);return new tn({name:"SphericalGaussianBlur",defines:{n:Xt,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ui(),fragmentShader:`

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
		`,blending:Qt,depthTest:!1,depthWrite:!1})}function yr(){return new tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ui(),fragmentShader:`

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
		`,blending:Qt,depthTest:!1,depthWrite:!1})}function Ur(){return new tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ui(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qt,depthTest:!1,depthWrite:!1})}function Ui(){return`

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
	`}function Rf(e){let n=new WeakMap,t=null;function i(s){if(s&&s.isTexture){const l=s.mapping,f=l===vi||l===Ei,h=l===Cn||l===mn;if(f||h){let p=n.get(s);const _=p!==void 0?p.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==_)return t===null&&(t=new Lr(e)),p=f?t.fromEquirectangular(s,p):t.fromCubemap(s,p),p.texture.pmremVersion=s.pmremVersion,n.set(s,p),p.texture;if(p!==void 0)return p.texture;{const g=s.image;return f&&g&&g.height>0||h&&g&&r(g)?(t===null&&(t=new Lr(e)),p=f?t.fromEquirectangular(s):t.fromCubemap(s),p.texture.pmremVersion=s.pmremVersion,n.set(s,p),s.addEventListener("dispose",a),p.texture):null}}}return s}function r(s){let l=0;const f=6;for(let h=0;h<f;h++)s[h]!==void 0&&l++;return l===f}function a(s){const l=s.target;l.removeEventListener("dispose",a);const f=n.get(l);f!==void 0&&(n.delete(l),f.dispose())}function o(){n=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function bf(e){const n={};function t(i){if(n[i]!==void 0)return n[i];let r;switch(i){case"WEBGL_depth_texture":r=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=e.getExtension(i)}return n[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&fi("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Cf(e,n,t,i){const r={},a=new WeakMap;function o(p){const _=p.target;_.index!==null&&n.remove(_.index);for(const R in _.attributes)n.remove(_.attributes[R]);_.removeEventListener("dispose",o),delete r[_.id];const g=a.get(_);g&&(n.remove(g),a.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function s(p,_){return r[_.id]===!0||(_.addEventListener("dispose",o),r[_.id]=!0,t.memory.geometries++),_}function l(p){const _=p.attributes;for(const g in _)n.update(_[g],e.ARRAY_BUFFER)}function f(p){const _=[],g=p.index,R=p.attributes.position;let A=0;if(g!==null){const C=g.array;A=g.version;for(let x=0,T=C.length;x<T;x+=3){const U=C[x+0],P=C[x+1],I=C[x+2];_.push(U,P,P,I,I,U)}}else if(R!==void 0){const C=R.array;A=R.version;for(let x=0,T=C.length/3-1;x<T;x+=3){const U=x+0,P=x+1,I=x+2;_.push(U,P,P,I,I,U)}}else return;const u=new(zo(_)?Vo:ko)(_,1);u.version=A;const c=a.get(p);c&&n.remove(c),a.set(p,u)}function h(p){const _=a.get(p);if(_){const g=p.index;g!==null&&_.version<g.version&&f(p)}else f(p);return a.get(p)}return{get:s,update:l,getWireframeAttribute:h}}function Pf(e,n,t){let i;function r(_){i=_}let a,o;function s(_){a=_.type,o=_.bytesPerElement}function l(_,g){e.drawElements(i,g,a,_*o),t.update(g,i,1)}function f(_,g,R){R!==0&&(e.drawElementsInstanced(i,g,a,_*o,R),t.update(g,i,R))}function h(_,g,R){if(R===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,g,0,a,_,0,R);let u=0;for(let c=0;c<R;c++)u+=g[c];t.update(u,i,1)}function p(_,g,R,A){if(R===0)return;const u=n.get("WEBGL_multi_draw");if(u===null)for(let c=0;c<_.length;c++)f(_[c]/o,g[c],A[c]);else{u.multiDrawElementsInstancedWEBGL(i,g,0,a,_,0,A,0,R);let c=0;for(let C=0;C<R;C++)c+=g[C]*A[C];t.update(c,i,1)}}this.setMode=r,this.setIndex=s,this.render=l,this.renderInstances=f,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function wf(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,o,s){switch(t.calls++,o){case e.TRIANGLES:t.triangles+=s*(a/3);break;case e.LINES:t.lines+=s*(a/2);break;case e.LINE_STRIP:t.lines+=s*(a-1);break;case e.LINE_LOOP:t.lines+=s*a;break;case e.POINTS:t.points+=s*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Lf(e,n,t){const i=new WeakMap,r=new mt;function a(o,s,l){const f=o.morphTargetInfluences,h=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,p=h!==void 0?h.length:0;let _=i.get(s);if(_===void 0||_.count!==p){let E=function(){I.dispose(),i.delete(s),s.removeEventListener("dispose",E)};_!==void 0&&_.texture.dispose();const g=s.morphAttributes.position!==void 0,R=s.morphAttributes.normal!==void 0,A=s.morphAttributes.color!==void 0,u=s.morphAttributes.position||[],c=s.morphAttributes.normal||[],C=s.morphAttributes.color||[];let x=0;g===!0&&(x=1),R===!0&&(x=2),A===!0&&(x=3);let T=s.attributes.position.count*x,U=1;T>n.maxTextureSize&&(U=Math.ceil(T/n.maxTextureSize),T=n.maxTextureSize);const P=new Float32Array(T*U*4*p),I=new Ea(P,T,U,p);I.type=Yt,I.needsUpdate=!0;const V=x*4;for(let v=0;v<p;v++){const L=u[v],H=c[v],Y=C[v],W=T*U*4*v;for(let q=0;q<L.count;q++){const X=q*V;g===!0&&(r.fromBufferAttribute(L,q),P[W+X+0]=r.x,P[W+X+1]=r.y,P[W+X+2]=r.z,P[W+X+3]=0),R===!0&&(r.fromBufferAttribute(H,q),P[W+X+4]=r.x,P[W+X+5]=r.y,P[W+X+6]=r.z,P[W+X+7]=0),A===!0&&(r.fromBufferAttribute(Y,q),P[W+X+8]=r.x,P[W+X+9]=r.y,P[W+X+10]=r.z,P[W+X+11]=Y.itemSize===4?r.w:1)}}_={count:p,texture:I,size:new je(T,U)},i.set(s,_),s.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",o.morphTexture,t);else{let g=0;for(let A=0;A<f.length;A++)g+=f[A];const R=s.morphTargetsRelative?1:1-g;l.getUniforms().setValue(e,"morphTargetBaseInfluence",R),l.getUniforms().setValue(e,"morphTargetInfluences",f)}l.getUniforms().setValue(e,"morphTargetsTexture",_.texture,t),l.getUniforms().setValue(e,"morphTargetsTextureSize",_.size)}return{update:a}}function Df(e,n,t,i){let r=new WeakMap;function a(l){const f=i.render.frame,h=l.geometry,p=n.get(l,h);if(r.get(p)!==f&&(n.update(p),r.set(p,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",s)===!1&&l.addEventListener("dispose",s),r.get(l)!==f&&(t.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,e.ARRAY_BUFFER),r.set(l,f))),l.isSkinnedMesh){const _=l.skeleton;r.get(_)!==f&&(_.update(),r.set(_,f))}return p}function o(){r=new WeakMap}function s(l){const f=l.target;f.removeEventListener("dispose",s),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}const Da=new Si,Ir=new aa(1,1),ya=new Ea,Ua=new Jo,Ia=new Qo,Nr=[],Or=[],Fr=new Float32Array(16),Br=new Float32Array(9),Hr=new Float32Array(4);function _n(e,n,t){const i=e[0];if(i<=0||i>0)return e;const r=n*t;let a=Nr[r];if(a===void 0&&(a=new Float32Array(r),Nr[r]=a),n!==0){i.toArray(a,0);for(let o=1,s=0;o!==n;++o)s+=t,e[o].toArray(a,s)}return a}function st(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function ct(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function Xn(e,n){let t=Or[n];t===void 0&&(t=new Int32Array(n),Or[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function yf(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function Uf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(st(t,n))return;e.uniform2fv(this.addr,n),ct(t,n)}}function If(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(st(t,n))return;e.uniform3fv(this.addr,n),ct(t,n)}}function Nf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(st(t,n))return;e.uniform4fv(this.addr,n),ct(t,n)}}function Of(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(st(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),ct(t,n)}else{if(st(t,i))return;Hr.set(i),e.uniformMatrix2fv(this.addr,!1,Hr),ct(t,i)}}function Ff(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(st(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),ct(t,n)}else{if(st(t,i))return;Br.set(i),e.uniformMatrix3fv(this.addr,!1,Br),ct(t,i)}}function Bf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(st(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),ct(t,n)}else{if(st(t,i))return;Fr.set(i),e.uniformMatrix4fv(this.addr,!1,Fr),ct(t,i)}}function Hf(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function Gf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(st(t,n))return;e.uniform2iv(this.addr,n),ct(t,n)}}function Vf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(st(t,n))return;e.uniform3iv(this.addr,n),ct(t,n)}}function kf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(st(t,n))return;e.uniform4iv(this.addr,n),ct(t,n)}}function zf(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function Wf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(st(t,n))return;e.uniform2uiv(this.addr,n),ct(t,n)}}function Xf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(st(t,n))return;e.uniform3uiv(this.addr,n),ct(t,n)}}function Kf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(st(t,n))return;e.uniform4uiv(this.addr,n),ct(t,n)}}function Yf(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let a;this.type===e.SAMPLER_2D_SHADOW?(Ir.compareFunction=la,a=Ir):a=Da,t.setTexture2D(n||a,r)}function qf(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(n||Ua,r)}function jf(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(n||Ia,r)}function Zf(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(n||ya,r)}function $f(e){switch(e){case 5126:return yf;case 35664:return Uf;case 35665:return If;case 35666:return Nf;case 35674:return Of;case 35675:return Ff;case 35676:return Bf;case 5124:case 35670:return Hf;case 35667:case 35671:return Gf;case 35668:case 35672:return Vf;case 35669:case 35673:return kf;case 5125:return zf;case 36294:return Wf;case 36295:return Xf;case 36296:return Kf;case 35678:case 36198:case 36298:case 36306:case 35682:return Yf;case 35679:case 36299:case 36307:return qf;case 35680:case 36300:case 36308:case 36293:return jf;case 36289:case 36303:case 36311:case 36292:return Zf}}function Qf(e,n){e.uniform1fv(this.addr,n)}function Jf(e,n){const t=_n(n,this.size,2);e.uniform2fv(this.addr,t)}function eu(e,n){const t=_n(n,this.size,3);e.uniform3fv(this.addr,t)}function tu(e,n){const t=_n(n,this.size,4);e.uniform4fv(this.addr,t)}function nu(e,n){const t=_n(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function iu(e,n){const t=_n(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function ru(e,n){const t=_n(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function au(e,n){e.uniform1iv(this.addr,n)}function ou(e,n){e.uniform2iv(this.addr,n)}function su(e,n){e.uniform3iv(this.addr,n)}function cu(e,n){e.uniform4iv(this.addr,n)}function lu(e,n){e.uniform1uiv(this.addr,n)}function fu(e,n){e.uniform2uiv(this.addr,n)}function uu(e,n){e.uniform3uiv(this.addr,n)}function du(e,n){e.uniform4uiv(this.addr,n)}function pu(e,n,t){const i=this.cache,r=n.length,a=Xn(t,r);st(i,a)||(e.uniform1iv(this.addr,a),ct(i,a));for(let o=0;o!==r;++o)t.setTexture2D(n[o]||Da,a[o])}function hu(e,n,t){const i=this.cache,r=n.length,a=Xn(t,r);st(i,a)||(e.uniform1iv(this.addr,a),ct(i,a));for(let o=0;o!==r;++o)t.setTexture3D(n[o]||Ua,a[o])}function mu(e,n,t){const i=this.cache,r=n.length,a=Xn(t,r);st(i,a)||(e.uniform1iv(this.addr,a),ct(i,a));for(let o=0;o!==r;++o)t.setTextureCube(n[o]||Ia,a[o])}function _u(e,n,t){const i=this.cache,r=n.length,a=Xn(t,r);st(i,a)||(e.uniform1iv(this.addr,a),ct(i,a));for(let o=0;o!==r;++o)t.setTexture2DArray(n[o]||ya,a[o])}function gu(e){switch(e){case 5126:return Qf;case 35664:return Jf;case 35665:return eu;case 35666:return tu;case 35674:return nu;case 35675:return iu;case 35676:return ru;case 5124:case 35670:return au;case 35667:case 35671:return ou;case 35668:case 35672:return su;case 35669:case 35673:return cu;case 5125:return lu;case 36294:return fu;case 36295:return uu;case 36296:return du;case 35678:case 36198:case 36298:case 36306:case 35682:return pu;case 35679:case 36299:case 36307:return hu;case 35680:case 36300:case 36308:case 36293:return mu;case 36289:case 36303:case 36311:case 36292:return _u}}class vu{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=$f(t.type)}}class Eu{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gu(t.type)}}class Su{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const r=this.seq;for(let a=0,o=r.length;a!==o;++a){const s=r[a];s.setValue(n,t[s.id],i)}}}const ai=/(\w+)(\])?(\[|\.)?/g;function Gr(e,n){e.seq.push(n),e.map[n.id]=n}function Tu(e,n,t){const i=e.name,r=i.length;for(ai.lastIndex=0;;){const a=ai.exec(i),o=ai.lastIndex;let s=a[1];const l=a[2]==="]",f=a[3];if(l&&(s=s|0),f===void 0||f==="["&&o+2===r){Gr(t,f===void 0?new vu(s,e,n):new Eu(s,e,n));break}else{let p=t.map[s];p===void 0&&(p=new Su(s),Gr(t,p)),t=p}}}class Fn{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const a=n.getActiveUniform(t,r),o=n.getUniformLocation(t,a.name);Tu(a,o,this)}}setValue(n,t,i,r){const a=this.map[t];a!==void 0&&a.setValue(n,i,r)}setOptional(n,t,i){const r=t[i];r!==void 0&&this.setValue(n,i,r)}static upload(n,t,i,r){for(let a=0,o=t.length;a!==o;++a){const s=t[a],l=i[s.id];l.needsUpdate!==!1&&s.setValue(n,l.value,r)}}static seqWithValue(n,t){const i=[];for(let r=0,a=n.length;r!==a;++r){const o=n[r];o.id in t&&i.push(o)}return i}}function Vr(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const Mu=37297;let xu=0;function Au(e,n){const t=e.split(`
`),i=[],r=Math.max(n-6,0),a=Math.min(n+6,t.length);for(let o=r;o<a;o++){const s=o+1;i.push(`${s===n?">":" "} ${s}: ${t[o]}`)}return i.join(`
`)}const kr=new We;function Ru(e){rt._getMatrix(kr,rt.workingColorSpace,e);const n=`mat3( ${kr.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(e)){case Ma:return[n,"LinearTransferOETF"];case Qe:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function zr(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),a=(e.getShaderInfoLog(n)||"").trim();if(i&&a==="")return"";const o=/ERROR: 0:(\d+)/.exec(a);if(o){const s=parseInt(o[1]);return t.toUpperCase()+`

`+a+`

`+Au(e.getShaderSource(n),s)}else return a}function bu(e,n){const t=Ru(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Cu(e,n){let t;switch(n){case $o:t="Linear";break;case Zo:t="Reinhard";break;case jo:t="Cineon";break;case qo:t="ACESFilmic";break;case Yo:t="AgX";break;case Ko:t="Neutral";break;case Xo:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),t="Linear"}return"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const yn=new De;function Pu(){rt.getLuminanceCoefficients(yn);const e=yn.x.toFixed(4),n=yn.y.toFixed(4),t=yn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wu(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Tn).join(`
`)}function Lu(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function Du(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const a=e.getActiveAttrib(n,r),o=a.name;let s=1;a.type===e.FLOAT_MAT2&&(s=2),a.type===e.FLOAT_MAT3&&(s=3),a.type===e.FLOAT_MAT4&&(s=4),t[o]={type:a.type,location:e.getAttribLocation(n,o),locationSize:s}}return t}function Tn(e){return e!==""}function Wr(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function Xr(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const yu=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ai(e){return e.replace(yu,Iu)}const Uu=new Map;function Iu(e,n){let t=Fe[n];if(t===void 0){const i=Uu.get(n);if(i!==void 0)t=Fe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,i);else throw new Error("Can not resolve #include <"+n+">")}return Ai(t)}const Nu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kr(e){return e.replace(Nu,Ou)}function Ou(e,n,t,i){let r="";for(let a=parseInt(n);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Yr(e){let n=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}function Fu(e){let n="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===ua?n="SHADOWMAP_TYPE_PCF":e.shadowMapType===Aa?n="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Ut&&(n="SHADOWMAP_TYPE_VSM"),n}function Bu(e){let n="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Cn:case mn:n="ENVMAP_TYPE_CUBE";break;case Wn:n="ENVMAP_TYPE_CUBE_UV";break}return n}function Hu(e){let n="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case mn:n="ENVMAP_MODE_REFRACTION";break}return n}function Gu(e){let n="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case is:n="ENVMAP_BLENDING_MULTIPLY";break;case ns:n="ENVMAP_BLENDING_MIX";break;case ts:n="ENVMAP_BLENDING_ADD";break}return n}function Vu(e){const n=e.envMapCubeUVHeight;if(n===null)return null;const t=Math.log2(n)-2,i=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function ku(e,n,t,i){const r=e.getContext(),a=t.defines;let o=t.vertexShader,s=t.fragmentShader;const l=Fu(t),f=Bu(t),h=Hu(t),p=Gu(t),_=Vu(t),g=wu(t),R=Lu(a),A=r.createProgram();let u,c,C=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,R].filter(Tn).join(`
`),u.length>0&&(u+=`
`),c=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,R].filter(Tn).join(`
`),c.length>0&&(c+=`
`)):(u=[Yr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,R,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Tn).join(`
`),c=[Yr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,R,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bt?"#define TONE_MAPPING":"",t.toneMapping!==Bt?Fe.tonemapping_pars_fragment:"",t.toneMapping!==Bt?Cu("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Fe.colorspace_pars_fragment,bu("linearToOutputTexel",t.outputColorSpace),Pu(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Tn).join(`
`)),o=Ai(o),o=Wr(o,t),o=Xr(o,t),s=Ai(s),s=Wr(s,t),s=Xr(s,t),o=Kr(o),s=Kr(s),t.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,u=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,c=["#define varying in",t.glslVersion===Mr?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Mr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+c);const x=C+u+o,T=C+c+s,U=Vr(r,r.VERTEX_SHADER,x),P=Vr(r,r.FRAGMENT_SHADER,T);r.attachShader(A,U),r.attachShader(A,P),t.index0AttributeName!==void 0?r.bindAttribLocation(A,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(A,0,"position"),r.linkProgram(A);function I(L){if(e.debug.checkShaderErrors){const H=r.getProgramInfoLog(A)||"",Y=r.getShaderInfoLog(U)||"",W=r.getShaderInfoLog(P)||"",q=H.trim(),X=Y.trim(),ne=W.trim();let k=!0,me=!0;if(r.getProgramParameter(A,r.LINK_STATUS)===!1)if(k=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,A,U,P);else{const Me=zr(r,U,"vertex"),ye=zr(r,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(A,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+q+`
`+Me+`
`+ye)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(X===""||ne==="")&&(me=!1);me&&(L.diagnostics={runnable:k,programLog:q,vertexShader:{log:X,prefix:u},fragmentShader:{log:ne,prefix:c}})}r.deleteShader(U),r.deleteShader(P),V=new Fn(r,A),E=Du(r,A)}let V;this.getUniforms=function(){return V===void 0&&I(this),V};let E;this.getAttributes=function(){return E===void 0&&I(this),E};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(A,Mu)),v},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(A),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xu++,this.cacheKey=n,this.usedTimes=1,this.program=A,this.vertexShader=U,this.fragmentShader=P,this}let zu=0;class Wu{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const t=n.vertexShader,i=n.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),o=this._getShaderCacheForMaterial(n);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(a)===!1&&(o.add(a),a.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new Xu(n),t.set(n,i)),i}}class Xu{constructor(n){this.id=zu++,this.code=n,this.usedTimes=0}}function Ku(e,n,t,i,r,a,o){const s=new Wo,l=new Wu,f=new Set,h=[],p=r.logarithmicDepthBuffer,_=r.vertexTextures;let g=r.precision;const R={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(E){return f.add(E),E===0?"uv":`uv${E}`}function u(E,v,L,H,Y){const W=H.fog,q=Y.geometry,X=E.isMeshStandardMaterial?H.environment:null,ne=(E.isMeshStandardMaterial?t:n).get(E.envMap||X),k=ne&&ne.mapping===Wn?ne.image.height:null,me=R[E.type];E.precision!==null&&(g=r.getMaxPrecision(E.precision),g!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",g,"instead."));const Me=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ye=Me!==void 0?Me.length:0;let ke=0;q.morphAttributes.position!==void 0&&(ke=1),q.morphAttributes.normal!==void 0&&(ke=2),q.morphAttributes.color!==void 0&&(ke=3);let ce,xe,be,F;if(me){const Xe=wt[me];ce=Xe.vertexShader,xe=Xe.fragmentShader}else ce=E.vertexShader,xe=E.fragmentShader,l.update(E),be=l.getVertexShaderID(E),F=l.getFragmentShaderID(E);const B=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),pe=Y.isInstancedMesh===!0,ue=Y.isBatchedMesh===!0,Ve=!!E.map,ft=!!E.matcap,M=!!ne,Je=!!E.aoMap,Ie=!!E.lightMap,we=!!E.bumpMap,_e=!!E.normalMap,et=!!E.displacementMap,ge=!!E.emissiveMap,Oe=!!E.metalnessMap,lt=!!E.roughnessMap,at=E.anisotropy>0,S=E.clearcoat>0,d=E.dispersion>0,y=E.iridescence>0,z=E.sheen>0,j=E.transmission>0,G=at&&!!E.anisotropyMap,Te=S&&!!E.clearcoatMap,te=S&&!!E.clearcoatNormalMap,ve=S&&!!E.clearcoatRoughnessMap,Ee=y&&!!E.iridescenceMap,Q=y&&!!E.iridescenceThicknessMap,se=z&&!!E.sheenColorMap,Pe=z&&!!E.sheenRoughnessMap,Se=!!E.specularMap,ae=!!E.specularColorMap,Ne=!!E.specularIntensityMap,b=j&&!!E.transmissionMap,J=j&&!!E.thicknessMap,ie=!!E.gradientMap,fe=!!E.alphaMap,Z=E.alphaTest>0,K=!!E.alphaHash,he=!!E.extensions;let Ue=Bt;E.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Ue=e.toneMapping);const Ze={shaderID:me,shaderType:E.type,shaderName:E.name,vertexShader:ce,fragmentShader:xe,defines:E.defines,customVertexShaderID:be,customFragmentShaderID:F,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:g,batching:ue,batchingColor:ue&&Y._colorsTexture!==null,instancing:pe,instancingColor:pe&&Y.instanceColor!==null,instancingMorph:pe&&Y.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:B===null?e.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Et,alphaToCoverage:!!E.alphaToCoverage,map:Ve,matcap:ft,envMap:M,envMapMode:M&&ne.mapping,envMapCubeUVHeight:k,aoMap:Je,lightMap:Ie,bumpMap:we,normalMap:_e,displacementMap:_&&et,emissiveMap:ge,normalMapObjectSpace:_e&&E.normalMapType===Go,normalMapTangentSpace:_e&&E.normalMapType===Ho,metalnessMap:Oe,roughnessMap:lt,anisotropy:at,anisotropyMap:G,clearcoat:S,clearcoatMap:Te,clearcoatNormalMap:te,clearcoatRoughnessMap:ve,dispersion:d,iridescence:y,iridescenceMap:Ee,iridescenceThicknessMap:Q,sheen:z,sheenColorMap:se,sheenRoughnessMap:Pe,specularMap:Se,specularColorMap:ae,specularIntensityMap:Ne,transmission:j,transmissionMap:b,thicknessMap:J,gradientMap:ie,opaque:E.transparent===!1&&E.blending===On&&E.alphaToCoverage===!1,alphaMap:fe,alphaTest:Z,alphaHash:K,combine:E.combine,mapUv:Ve&&A(E.map.channel),aoMapUv:Je&&A(E.aoMap.channel),lightMapUv:Ie&&A(E.lightMap.channel),bumpMapUv:we&&A(E.bumpMap.channel),normalMapUv:_e&&A(E.normalMap.channel),displacementMapUv:et&&A(E.displacementMap.channel),emissiveMapUv:ge&&A(E.emissiveMap.channel),metalnessMapUv:Oe&&A(E.metalnessMap.channel),roughnessMapUv:lt&&A(E.roughnessMap.channel),anisotropyMapUv:G&&A(E.anisotropyMap.channel),clearcoatMapUv:Te&&A(E.clearcoatMap.channel),clearcoatNormalMapUv:te&&A(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&A(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&A(E.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&A(E.iridescenceThicknessMap.channel),sheenColorMapUv:se&&A(E.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&A(E.sheenRoughnessMap.channel),specularMapUv:Se&&A(E.specularMap.channel),specularColorMapUv:ae&&A(E.specularColorMap.channel),specularIntensityMapUv:Ne&&A(E.specularIntensityMap.channel),transmissionMapUv:b&&A(E.transmissionMap.channel),thicknessMapUv:J&&A(E.thicknessMap.channel),alphaMapUv:fe&&A(E.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(_e||at),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!q.attributes.uv&&(Ve||fe),fog:!!W,useFog:E.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:ee,skinning:Y.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:ke,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:e.shadowMap.enabled&&L.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ue,decodeVideoTexture:Ve&&E.map.isVideoTexture===!0&&rt.getTransfer(E.map.colorSpace)===Qe,decodeVideoTextureEmissive:ge&&E.emissiveMap.isVideoTexture===!0&&rt.getTransfer(E.emissiveMap.colorSpace)===Qe,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Lt,flipSided:E.side===Rt,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:he&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&E.extensions.multiDraw===!0||ue)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Ze.vertexUv1s=f.has(1),Ze.vertexUv2s=f.has(2),Ze.vertexUv3s=f.has(3),f.clear(),Ze}function c(E){const v=[];if(E.shaderID?v.push(E.shaderID):(v.push(E.customVertexShaderID),v.push(E.customFragmentShaderID)),E.defines!==void 0)for(const L in E.defines)v.push(L),v.push(E.defines[L]);return E.isRawShaderMaterial===!1&&(C(v,E),x(v,E),v.push(e.outputColorSpace)),v.push(E.customProgramCacheKey),v.join()}function C(E,v){E.push(v.precision),E.push(v.outputColorSpace),E.push(v.envMapMode),E.push(v.envMapCubeUVHeight),E.push(v.mapUv),E.push(v.alphaMapUv),E.push(v.lightMapUv),E.push(v.aoMapUv),E.push(v.bumpMapUv),E.push(v.normalMapUv),E.push(v.displacementMapUv),E.push(v.emissiveMapUv),E.push(v.metalnessMapUv),E.push(v.roughnessMapUv),E.push(v.anisotropyMapUv),E.push(v.clearcoatMapUv),E.push(v.clearcoatNormalMapUv),E.push(v.clearcoatRoughnessMapUv),E.push(v.iridescenceMapUv),E.push(v.iridescenceThicknessMapUv),E.push(v.sheenColorMapUv),E.push(v.sheenRoughnessMapUv),E.push(v.specularMapUv),E.push(v.specularColorMapUv),E.push(v.specularIntensityMapUv),E.push(v.transmissionMapUv),E.push(v.thicknessMapUv),E.push(v.combine),E.push(v.fogExp2),E.push(v.sizeAttenuation),E.push(v.morphTargetsCount),E.push(v.morphAttributeCount),E.push(v.numDirLights),E.push(v.numPointLights),E.push(v.numSpotLights),E.push(v.numSpotLightMaps),E.push(v.numHemiLights),E.push(v.numRectAreaLights),E.push(v.numDirLightShadows),E.push(v.numPointLightShadows),E.push(v.numSpotLightShadows),E.push(v.numSpotLightShadowsWithMaps),E.push(v.numLightProbes),E.push(v.shadowMapType),E.push(v.toneMapping),E.push(v.numClippingPlanes),E.push(v.numClipIntersection),E.push(v.depthPacking)}function x(E,v){s.disableAll(),v.supportsVertexTextures&&s.enable(0),v.instancing&&s.enable(1),v.instancingColor&&s.enable(2),v.instancingMorph&&s.enable(3),v.matcap&&s.enable(4),v.envMap&&s.enable(5),v.normalMapObjectSpace&&s.enable(6),v.normalMapTangentSpace&&s.enable(7),v.clearcoat&&s.enable(8),v.iridescence&&s.enable(9),v.alphaTest&&s.enable(10),v.vertexColors&&s.enable(11),v.vertexAlphas&&s.enable(12),v.vertexUv1s&&s.enable(13),v.vertexUv2s&&s.enable(14),v.vertexUv3s&&s.enable(15),v.vertexTangents&&s.enable(16),v.anisotropy&&s.enable(17),v.alphaHash&&s.enable(18),v.batching&&s.enable(19),v.dispersion&&s.enable(20),v.batchingColor&&s.enable(21),v.gradientMap&&s.enable(22),E.push(s.mask),s.disableAll(),v.fog&&s.enable(0),v.useFog&&s.enable(1),v.flatShading&&s.enable(2),v.logarithmicDepthBuffer&&s.enable(3),v.reversedDepthBuffer&&s.enable(4),v.skinning&&s.enable(5),v.morphTargets&&s.enable(6),v.morphNormals&&s.enable(7),v.morphColors&&s.enable(8),v.premultipliedAlpha&&s.enable(9),v.shadowMapEnabled&&s.enable(10),v.doubleSided&&s.enable(11),v.flipSided&&s.enable(12),v.useDepthPacking&&s.enable(13),v.dithering&&s.enable(14),v.transmission&&s.enable(15),v.sheen&&s.enable(16),v.opaque&&s.enable(17),v.pointsUvs&&s.enable(18),v.decodeVideoTexture&&s.enable(19),v.decodeVideoTextureEmissive&&s.enable(20),v.alphaToCoverage&&s.enable(21),E.push(s.mask)}function T(E){const v=R[E.type];let L;if(v){const H=wt[v];L=Bo.clone(H.uniforms)}else L=E.uniforms;return L}function U(E,v){let L;for(let H=0,Y=h.length;H<Y;H++){const W=h[H];if(W.cacheKey===v){L=W,++L.usedTimes;break}}return L===void 0&&(L=new ku(e,v,E,a),h.push(L)),L}function P(E){if(--E.usedTimes===0){const v=h.indexOf(E);h[v]=h[h.length-1],h.pop(),E.destroy()}}function I(E){l.remove(E)}function V(){l.dispose()}return{getParameters:u,getProgramCacheKey:c,getUniforms:T,acquireProgram:U,releaseProgram:P,releaseShaderCache:I,programs:h,dispose:V}}function Yu(){let e=new WeakMap;function n(o){return e.has(o)}function t(o){let s=e.get(o);return s===void 0&&(s={},e.set(o,s)),s}function i(o){e.delete(o)}function r(o,s,l){e.get(o)[s]=l}function a(){e=new WeakMap}return{has:n,get:t,remove:i,update:r,dispose:a}}function qu(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.z!==n.z?e.z-n.z:e.id-n.id}function qr(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function jr(){const e=[];let n=0;const t=[],i=[],r=[];function a(){n=0,t.length=0,i.length=0,r.length=0}function o(p,_,g,R,A,u){let c=e[n];return c===void 0?(c={id:p.id,object:p,geometry:_,material:g,groupOrder:R,renderOrder:p.renderOrder,z:A,group:u},e[n]=c):(c.id=p.id,c.object=p,c.geometry=_,c.material=g,c.groupOrder=R,c.renderOrder=p.renderOrder,c.z=A,c.group=u),n++,c}function s(p,_,g,R,A,u){const c=o(p,_,g,R,A,u);g.transmission>0?i.push(c):g.transparent===!0?r.push(c):t.push(c)}function l(p,_,g,R,A,u){const c=o(p,_,g,R,A,u);g.transmission>0?i.unshift(c):g.transparent===!0?r.unshift(c):t.unshift(c)}function f(p,_){t.length>1&&t.sort(p||qu),i.length>1&&i.sort(_||qr),r.length>1&&r.sort(_||qr)}function h(){for(let p=n,_=e.length;p<_;p++){const g=e[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:a,push:s,unshift:l,finish:h,sort:f}}function ju(){let e=new WeakMap;function n(i,r){const a=e.get(i);let o;return a===void 0?(o=new jr,e.set(i,[o])):r>=a.length?(o=new jr,a.push(o)):o=a[r],o}function t(){e=new WeakMap}return{get:n,dispose:t}}function Zu(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={direction:new De,color:new Ge};break;case"SpotLight":t={position:new De,direction:new De,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new De,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new De,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new De,halfWidth:new De,halfHeight:new De};break}return e[n.id]=t,t}}}function $u(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let Qu=0;function Ju(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function ed(e){const n=new Zu,t=$u(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)i.probe.push(new De);const r=new De,a=new Ot,o=new Ot;function s(f){let h=0,p=0,_=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let g=0,R=0,A=0,u=0,c=0,C=0,x=0,T=0,U=0,P=0,I=0;f.sort(Ju);for(let E=0,v=f.length;E<v;E++){const L=f[E],H=L.color,Y=L.intensity,W=L.distance,q=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=H.r*Y,p+=H.g*Y,_+=H.b*Y;else if(L.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(L.sh.coefficients[X],Y);I++}else if(L.isDirectionalLight){const X=n.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const ne=L.shadow,k=t.get(L);k.shadowIntensity=ne.intensity,k.shadowBias=ne.bias,k.shadowNormalBias=ne.normalBias,k.shadowRadius=ne.radius,k.shadowMapSize=ne.mapSize,i.directionalShadow[g]=k,i.directionalShadowMap[g]=q,i.directionalShadowMatrix[g]=L.shadow.matrix,C++}i.directional[g]=X,g++}else if(L.isSpotLight){const X=n.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(H).multiplyScalar(Y),X.distance=W,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,i.spot[A]=X;const ne=L.shadow;if(L.map&&(i.spotLightMap[U]=L.map,U++,ne.updateMatrices(L),L.castShadow&&P++),i.spotLightMatrix[A]=ne.matrix,L.castShadow){const k=t.get(L);k.shadowIntensity=ne.intensity,k.shadowBias=ne.bias,k.shadowNormalBias=ne.normalBias,k.shadowRadius=ne.radius,k.shadowMapSize=ne.mapSize,i.spotShadow[A]=k,i.spotShadowMap[A]=q,T++}A++}else if(L.isRectAreaLight){const X=n.get(L);X.color.copy(H).multiplyScalar(Y),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),i.rectArea[u]=X,u++}else if(L.isPointLight){const X=n.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){const ne=L.shadow,k=t.get(L);k.shadowIntensity=ne.intensity,k.shadowBias=ne.bias,k.shadowNormalBias=ne.normalBias,k.shadowRadius=ne.radius,k.shadowMapSize=ne.mapSize,k.shadowCameraNear=ne.camera.near,k.shadowCameraFar=ne.camera.far,i.pointShadow[R]=k,i.pointShadowMap[R]=q,i.pointShadowMatrix[R]=L.shadow.matrix,x++}i.point[R]=X,R++}else if(L.isHemisphereLight){const X=n.get(L);X.skyColor.copy(L.color).multiplyScalar(Y),X.groundColor.copy(L.groundColor).multiplyScalar(Y),i.hemi[c]=X,c++}}u>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=re.LTC_FLOAT_1,i.rectAreaLTC2=re.LTC_FLOAT_2):(i.rectAreaLTC1=re.LTC_HALF_1,i.rectAreaLTC2=re.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=p,i.ambient[2]=_;const V=i.hash;(V.directionalLength!==g||V.pointLength!==R||V.spotLength!==A||V.rectAreaLength!==u||V.hemiLength!==c||V.numDirectionalShadows!==C||V.numPointShadows!==x||V.numSpotShadows!==T||V.numSpotMaps!==U||V.numLightProbes!==I)&&(i.directional.length=g,i.spot.length=A,i.rectArea.length=u,i.point.length=R,i.hemi.length=c,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=C,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=T+U-P,i.spotLightMap.length=U,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=I,V.directionalLength=g,V.pointLength=R,V.spotLength=A,V.rectAreaLength=u,V.hemiLength=c,V.numDirectionalShadows=C,V.numPointShadows=x,V.numSpotShadows=T,V.numSpotMaps=U,V.numLightProbes=I,i.version=Qu++)}function l(f,h){let p=0,_=0,g=0,R=0,A=0;const u=h.matrixWorldInverse;for(let c=0,C=f.length;c<C;c++){const x=f[c];if(x.isDirectionalLight){const T=i.directional[p];T.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(u),p++}else if(x.isSpotLight){const T=i.spot[g];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(u),T.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(u),g++}else if(x.isRectAreaLight){const T=i.rectArea[R];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(u),o.identity(),a.copy(x.matrixWorld),a.premultiply(u),o.extractRotation(a),T.halfWidth.set(x.width*.5,0,0),T.halfHeight.set(0,x.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),R++}else if(x.isPointLight){const T=i.point[_];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(u),_++}else if(x.isHemisphereLight){const T=i.hemi[A];T.direction.setFromMatrixPosition(x.matrixWorld),T.direction.transformDirection(u),A++}}}return{setup:s,setupView:l,state:i}}function Zr(e){const n=new ed(e),t=[],i=[];function r(h){f.camera=h,t.length=0,i.length=0}function a(h){t.push(h)}function o(h){i.push(h)}function s(){n.setup(t)}function l(h){n.setupView(t,h)}const f={lightsArray:t,shadowsArray:i,camera:null,lights:n,transmissionRenderTarget:{}};return{init:r,state:f,setupLights:s,setupLightsView:l,pushLight:a,pushShadow:o}}function td(e){let n=new WeakMap;function t(r,a=0){const o=n.get(r);let s;return o===void 0?(s=new Zr(e),n.set(r,[s])):a>=o.length?(s=new Zr(e),o.push(s)):s=o[a],s}function i(){n=new WeakMap}return{get:t,dispose:i}}const nd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,id=`uniform sampler2D shadow_pass;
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
}`;function rd(e,n,t){let i=new ra;const r=new je,a=new je,o=new mt,s=new xo({depthPacking:Ao}),l=new Ro,f={},h=t.maxTextureSize,p={[pn]:Rt,[Rt]:pn,[Lt]:Lt},_=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:nd,fragmentShader:id}),g=_.clone();g.defines.HORIZONTAL_PASS=1;const R=new Pi;R.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new At(R,_),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ua;let c=this.type;this.render=function(P,I,V){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||P.length===0)return;const E=e.getRenderTarget(),v=e.getActiveCubeFace(),L=e.getActiveMipmapLevel(),H=e.state;H.setBlending(Qt),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const Y=c!==Ut&&this.type===Ut,W=c===Ut&&this.type!==Ut;for(let q=0,X=P.length;q<X;q++){const ne=P[q],k=ne.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);const me=k.getFrameExtents();if(r.multiply(me),a.copy(k.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/me.x),r.x=a.x*me.x,k.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/me.y),r.y=a.y*me.y,k.mapSize.y=a.y)),k.map===null||Y===!0||W===!0){const ye=this.type!==Ut?{minFilter:Zt,magFilter:Zt}:{};k.map!==null&&k.map.dispose(),k.map=new dn(r.x,r.y,ye),k.map.texture.name=ne.name+".shadowMap",k.camera.updateProjectionMatrix()}e.setRenderTarget(k.map),e.clear();const Me=k.getViewportCount();for(let ye=0;ye<Me;ye++){const ke=k.getViewport(ye);o.set(a.x*ke.x,a.y*ke.y,a.x*ke.z,a.y*ke.w),H.viewport(o),k.updateMatrices(ne,ye),i=k.getFrustum(),T(I,V,k.camera,ne,this.type)}k.isPointLightShadow!==!0&&this.type===Ut&&C(k,V),k.needsUpdate=!1}c=this.type,u.needsUpdate=!1,e.setRenderTarget(E,v,L)};function C(P,I){const V=n.update(A);_.defines.VSM_SAMPLES!==P.blurSamples&&(_.defines.VSM_SAMPLES=P.blurSamples,g.defines.VSM_SAMPLES=P.blurSamples,_.needsUpdate=!0,g.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new dn(r.x,r.y)),_.uniforms.shadow_pass.value=P.map.texture,_.uniforms.resolution.value=P.mapSize,_.uniforms.radius.value=P.radius,e.setRenderTarget(P.mapPass),e.clear(),e.renderBufferDirect(I,null,V,_,A,null),g.uniforms.shadow_pass.value=P.mapPass.texture,g.uniforms.resolution.value=P.mapSize,g.uniforms.radius.value=P.radius,e.setRenderTarget(P.map),e.clear(),e.renderBufferDirect(I,null,V,g,A,null)}function x(P,I,V,E){let v=null;const L=V.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(L!==void 0)v=L;else if(v=V.isPointLight===!0?l:s,e.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){const H=v.uuid,Y=I.uuid;let W=f[H];W===void 0&&(W={},f[H]=W);let q=W[Y];q===void 0&&(q=v.clone(),W[Y]=q,I.addEventListener("dispose",U)),v=q}if(v.visible=I.visible,v.wireframe=I.wireframe,E===Ut?v.side=I.shadowSide!==null?I.shadowSide:I.side:v.side=I.shadowSide!==null?I.shadowSide:p[I.side],v.alphaMap=I.alphaMap,v.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,v.map=I.map,v.clipShadows=I.clipShadows,v.clippingPlanes=I.clippingPlanes,v.clipIntersection=I.clipIntersection,v.displacementMap=I.displacementMap,v.displacementScale=I.displacementScale,v.displacementBias=I.displacementBias,v.wireframeLinewidth=I.wireframeLinewidth,v.linewidth=I.linewidth,V.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const H=e.properties.get(v);H.light=V}return v}function T(P,I,V,E,v){if(P.visible===!1)return;if(P.layers.test(I.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&v===Ut)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,P.matrixWorld);const Y=n.update(P),W=P.material;if(Array.isArray(W)){const q=Y.groups;for(let X=0,ne=q.length;X<ne;X++){const k=q[X],me=W[k.materialIndex];if(me&&me.visible){const Me=x(P,me,E,v);P.onBeforeShadow(e,P,I,V,Y,Me,k),e.renderBufferDirect(V,null,Y,Me,P,k),P.onAfterShadow(e,P,I,V,Y,Me,k)}}}else if(W.visible){const q=x(P,W,E,v);P.onBeforeShadow(e,P,I,V,Y,q,null),e.renderBufferDirect(V,null,Y,q,P,null),P.onAfterShadow(e,P,I,V,Y,q,null)}}const H=P.children;for(let Y=0,W=H.length;Y<W;Y++)T(H[Y],I,V,E,v)}function U(P){P.target.removeEventListener("dispose",U);for(const V in f){const E=f[V],v=P.target.uuid;v in E&&(E[v].dispose(),delete E[v])}}}const ad={[gi]:_i,[mi]:di,[hi]:ui,[Gn]:pi,[_i]:gi,[di]:mi,[ui]:hi,[pi]:Gn};function od(e,n){function t(){let b=!1;const J=new mt;let ie=null;const fe=new mt(0,0,0,0);return{setMask:function(Z){ie!==Z&&!b&&(e.colorMask(Z,Z,Z,Z),ie=Z)},setLocked:function(Z){b=Z},setClear:function(Z,K,he,Ue,Ze){Ze===!0&&(Z*=Ue,K*=Ue,he*=Ue),J.set(Z,K,he,Ue),fe.equals(J)===!1&&(e.clearColor(Z,K,he,Ue),fe.copy(J))},reset:function(){b=!1,ie=null,fe.set(-1,0,0,0)}}}function i(){let b=!1,J=!1,ie=null,fe=null,Z=null;return{setReversed:function(K){if(J!==K){const he=n.get("EXT_clip_control");K?he.clipControlEXT(he.LOWER_LEFT_EXT,he.ZERO_TO_ONE_EXT):he.clipControlEXT(he.LOWER_LEFT_EXT,he.NEGATIVE_ONE_TO_ONE_EXT),J=K;const Ue=Z;Z=null,this.setClear(Ue)}},getReversed:function(){return J},setTest:function(K){K?B(e.DEPTH_TEST):ee(e.DEPTH_TEST)},setMask:function(K){ie!==K&&!b&&(e.depthMask(K),ie=K)},setFunc:function(K){if(J&&(K=ad[K]),fe!==K){switch(K){case gi:e.depthFunc(e.NEVER);break;case _i:e.depthFunc(e.ALWAYS);break;case mi:e.depthFunc(e.LESS);break;case Gn:e.depthFunc(e.LEQUAL);break;case hi:e.depthFunc(e.EQUAL);break;case pi:e.depthFunc(e.GEQUAL);break;case di:e.depthFunc(e.GREATER);break;case ui:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}fe=K}},setLocked:function(K){b=K},setClear:function(K){Z!==K&&(J&&(K=1-K),e.clearDepth(K),Z=K)},reset:function(){b=!1,ie=null,fe=null,Z=null,J=!1}}}function r(){let b=!1,J=null,ie=null,fe=null,Z=null,K=null,he=null,Ue=null,Ze=null;return{setTest:function(Xe){b||(Xe?B(e.STENCIL_TEST):ee(e.STENCIL_TEST))},setMask:function(Xe){J!==Xe&&!b&&(e.stencilMask(Xe),J=Xe)},setFunc:function(Xe,yt,Ct){(ie!==Xe||fe!==yt||Z!==Ct)&&(e.stencilFunc(Xe,yt,Ct),ie=Xe,fe=yt,Z=Ct)},setOp:function(Xe,yt,Ct){(K!==Xe||he!==yt||Ue!==Ct)&&(e.stencilOp(Xe,yt,Ct),K=Xe,he=yt,Ue=Ct)},setLocked:function(Xe){b=Xe},setClear:function(Xe){Ze!==Xe&&(e.clearStencil(Xe),Ze=Xe)},reset:function(){b=!1,J=null,ie=null,fe=null,Z=null,K=null,he=null,Ue=null,Ze=null}}}const a=new t,o=new i,s=new r,l=new WeakMap,f=new WeakMap;let h={},p={},_=new WeakMap,g=[],R=null,A=!1,u=null,c=null,C=null,x=null,T=null,U=null,P=null,I=new Ge(0,0,0),V=0,E=!1,v=null,L=null,H=null,Y=null,W=null;const q=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,ne=0;const k=e.getParameter(e.VERSION);k.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(k)[1]),X=ne>=1):k.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),X=ne>=2);let me=null,Me={};const ye=e.getParameter(e.SCISSOR_BOX),ke=e.getParameter(e.VIEWPORT),ce=new mt().fromArray(ye),xe=new mt().fromArray(ke);function be(b,J,ie,fe){const Z=new Uint8Array(4),K=e.createTexture();e.bindTexture(b,K),e.texParameteri(b,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(b,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let he=0;he<ie;he++)b===e.TEXTURE_3D||b===e.TEXTURE_2D_ARRAY?e.texImage3D(J,0,e.RGBA,1,1,fe,0,e.RGBA,e.UNSIGNED_BYTE,Z):e.texImage2D(J+he,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Z);return K}const F={};F[e.TEXTURE_2D]=be(e.TEXTURE_2D,e.TEXTURE_2D,1),F[e.TEXTURE_CUBE_MAP]=be(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),F[e.TEXTURE_2D_ARRAY]=be(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),F[e.TEXTURE_3D]=be(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),B(e.DEPTH_TEST),o.setFunc(Gn),we(!1),_e(_r),B(e.CULL_FACE),Je(Qt);function B(b){h[b]!==!0&&(e.enable(b),h[b]=!0)}function ee(b){h[b]!==!1&&(e.disable(b),h[b]=!1)}function pe(b,J){return p[b]!==J?(e.bindFramebuffer(b,J),p[b]=J,b===e.DRAW_FRAMEBUFFER&&(p[e.FRAMEBUFFER]=J),b===e.FRAMEBUFFER&&(p[e.DRAW_FRAMEBUFFER]=J),!0):!1}function ue(b,J){let ie=g,fe=!1;if(b){ie=_.get(J),ie===void 0&&(ie=[],_.set(J,ie));const Z=b.textures;if(ie.length!==Z.length||ie[0]!==e.COLOR_ATTACHMENT0){for(let K=0,he=Z.length;K<he;K++)ie[K]=e.COLOR_ATTACHMENT0+K;ie.length=Z.length,fe=!0}}else ie[0]!==e.BACK&&(ie[0]=e.BACK,fe=!0);fe&&e.drawBuffers(ie)}function Ve(b){return R!==b?(e.useProgram(b),R=b,!0):!1}const ft={[vn]:e.FUNC_ADD,[Ja]:e.FUNC_SUBTRACT,[Qa]:e.FUNC_REVERSE_SUBTRACT};ft[rs]=e.MIN,ft[as]=e.MAX;const M={[mo]:e.ZERO,[ho]:e.ONE,[po]:e.SRC_COLOR,[uo]:e.SRC_ALPHA,[fo]:e.SRC_ALPHA_SATURATE,[lo]:e.DST_COLOR,[co]:e.DST_ALPHA,[so]:e.ONE_MINUS_SRC_COLOR,[oo]:e.ONE_MINUS_SRC_ALPHA,[ao]:e.ONE_MINUS_DST_COLOR,[ro]:e.ONE_MINUS_DST_ALPHA,[io]:e.CONSTANT_COLOR,[no]:e.ONE_MINUS_CONSTANT_COLOR,[to]:e.CONSTANT_ALPHA,[eo]:e.ONE_MINUS_CONSTANT_ALPHA};function Je(b,J,ie,fe,Z,K,he,Ue,Ze,Xe){if(b===Qt){A===!0&&(ee(e.BLEND),A=!1);return}if(A===!1&&(B(e.BLEND),A=!0),b!==Oo){if(b!==u||Xe!==E){if((c!==vn||T!==vn)&&(e.blendEquation(e.FUNC_ADD),c=vn,T=vn),Xe)switch(b){case On:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Er:e.blendFunc(e.ONE,e.ONE);break;case vr:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case gr:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",b);break}else switch(b){case On:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Er:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case vr:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gr:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",b);break}C=null,x=null,U=null,P=null,I.set(0,0,0),V=0,u=b,E=Xe}return}Z=Z||J,K=K||ie,he=he||fe,(J!==c||Z!==T)&&(e.blendEquationSeparate(ft[J],ft[Z]),c=J,T=Z),(ie!==C||fe!==x||K!==U||he!==P)&&(e.blendFuncSeparate(M[ie],M[fe],M[K],M[he]),C=ie,x=fe,U=K,P=he),(Ue.equals(I)===!1||Ze!==V)&&(e.blendColor(Ue.r,Ue.g,Ue.b,Ze),I.copy(Ue),V=Ze),u=b,E=!1}function Ie(b,J){b.side===Lt?ee(e.CULL_FACE):B(e.CULL_FACE);let ie=b.side===Rt;J&&(ie=!ie),we(ie),b.blending===On&&b.transparent===!1?Je(Qt):Je(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),o.setFunc(b.depthFunc),o.setTest(b.depthTest),o.setMask(b.depthWrite),a.setMask(b.colorWrite);const fe=b.stencilWrite;s.setTest(fe),fe&&(s.setMask(b.stencilWriteMask),s.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),s.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),ge(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?B(e.SAMPLE_ALPHA_TO_COVERAGE):ee(e.SAMPLE_ALPHA_TO_COVERAGE)}function we(b){v!==b&&(b?e.frontFace(e.CW):e.frontFace(e.CCW),v=b)}function _e(b){b!==Io?(B(e.CULL_FACE),b!==L&&(b===_r?e.cullFace(e.BACK):b===No?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):ee(e.CULL_FACE),L=b}function et(b){b!==H&&(X&&e.lineWidth(b),H=b)}function ge(b,J,ie){b?(B(e.POLYGON_OFFSET_FILL),(Y!==J||W!==ie)&&(e.polygonOffset(J,ie),Y=J,W=ie)):ee(e.POLYGON_OFFSET_FILL)}function Oe(b){b?B(e.SCISSOR_TEST):ee(e.SCISSOR_TEST)}function lt(b){b===void 0&&(b=e.TEXTURE0+q-1),me!==b&&(e.activeTexture(b),me=b)}function at(b,J,ie){ie===void 0&&(me===null?ie=e.TEXTURE0+q-1:ie=me);let fe=Me[ie];fe===void 0&&(fe={type:void 0,texture:void 0},Me[ie]=fe),(fe.type!==b||fe.texture!==J)&&(me!==ie&&(e.activeTexture(ie),me=ie),e.bindTexture(b,J||F[b]),fe.type=b,fe.texture=J)}function S(){const b=Me[me];b!==void 0&&b.type!==void 0&&(e.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)}function d(){try{e.compressedTexImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function y(){try{e.compressedTexImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function z(){try{e.texSubImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function j(){try{e.texSubImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function G(){try{e.compressedTexSubImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function Te(){try{e.compressedTexSubImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function te(){try{e.texStorage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function ve(){try{e.texStorage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function Ee(){try{e.texImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function Q(){try{e.texImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function se(b){ce.equals(b)===!1&&(e.scissor(b.x,b.y,b.z,b.w),ce.copy(b))}function Pe(b){xe.equals(b)===!1&&(e.viewport(b.x,b.y,b.z,b.w),xe.copy(b))}function Se(b,J){let ie=f.get(J);ie===void 0&&(ie=new WeakMap,f.set(J,ie));let fe=ie.get(b);fe===void 0&&(fe=e.getUniformBlockIndex(J,b.name),ie.set(b,fe))}function ae(b,J){const fe=f.get(J).get(b);l.get(J)!==fe&&(e.uniformBlockBinding(J,fe,b.__bindingPointIndex),l.set(J,fe))}function Ne(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),h={},me=null,Me={},p={},_=new WeakMap,g=[],R=null,A=!1,u=null,c=null,C=null,x=null,T=null,U=null,P=null,I=new Ge(0,0,0),V=0,E=!1,v=null,L=null,H=null,Y=null,W=null,ce.set(0,0,e.canvas.width,e.canvas.height),xe.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:B,disable:ee,bindFramebuffer:pe,drawBuffers:ue,useProgram:Ve,setBlending:Je,setMaterial:Ie,setFlipSided:we,setCullFace:_e,setLineWidth:et,setPolygonOffset:ge,setScissorTest:Oe,activeTexture:lt,bindTexture:at,unbindTexture:S,compressedTexImage2D:d,compressedTexImage3D:y,texImage2D:Ee,texImage3D:Q,updateUBOMapping:Se,uniformBlockBinding:ae,texStorage2D:te,texStorage3D:ve,texSubImage2D:z,texSubImage3D:j,compressedTexSubImage2D:G,compressedTexSubImage3D:Te,scissor:se,viewport:Pe,reset:Ne}}function sd(e,n,t,i,r,a,o){const s=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new je,h=new WeakMap;let p;const _=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function R(S,d){return g?new OffscreenCanvas(S,d):es("canvas")}function A(S,d,y){let z=1;const j=at(S);if((j.width>y||j.height>y)&&(z=y/Math.max(j.width,j.height)),z<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){const G=Math.floor(z*j.width),Te=Math.floor(z*j.height);p===void 0&&(p=R(G,Te));const te=d?R(G,Te):p;return te.width=G,te.height=Te,te.getContext("2d").drawImage(S,0,0,G,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+G+"x"+Te+")."),te}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),S;return S}function u(S){return S.generateMipmaps}function c(S){e.generateMipmap(S)}function C(S){return S.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?e.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function x(S,d,y,z,j=!1){if(S!==null){if(e[S]!==void 0)return e[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let G=d;if(d===e.RED&&(y===e.FLOAT&&(G=e.R32F),y===e.HALF_FLOAT&&(G=e.R16F),y===e.UNSIGNED_BYTE&&(G=e.R8)),d===e.RED_INTEGER&&(y===e.UNSIGNED_BYTE&&(G=e.R8UI),y===e.UNSIGNED_SHORT&&(G=e.R16UI),y===e.UNSIGNED_INT&&(G=e.R32UI),y===e.BYTE&&(G=e.R8I),y===e.SHORT&&(G=e.R16I),y===e.INT&&(G=e.R32I)),d===e.RG&&(y===e.FLOAT&&(G=e.RG32F),y===e.HALF_FLOAT&&(G=e.RG16F),y===e.UNSIGNED_BYTE&&(G=e.RG8)),d===e.RG_INTEGER&&(y===e.UNSIGNED_BYTE&&(G=e.RG8UI),y===e.UNSIGNED_SHORT&&(G=e.RG16UI),y===e.UNSIGNED_INT&&(G=e.RG32UI),y===e.BYTE&&(G=e.RG8I),y===e.SHORT&&(G=e.RG16I),y===e.INT&&(G=e.RG32I)),d===e.RGB_INTEGER&&(y===e.UNSIGNED_BYTE&&(G=e.RGB8UI),y===e.UNSIGNED_SHORT&&(G=e.RGB16UI),y===e.UNSIGNED_INT&&(G=e.RGB32UI),y===e.BYTE&&(G=e.RGB8I),y===e.SHORT&&(G=e.RGB16I),y===e.INT&&(G=e.RGB32I)),d===e.RGBA_INTEGER&&(y===e.UNSIGNED_BYTE&&(G=e.RGBA8UI),y===e.UNSIGNED_SHORT&&(G=e.RGBA16UI),y===e.UNSIGNED_INT&&(G=e.RGBA32UI),y===e.BYTE&&(G=e.RGBA8I),y===e.SHORT&&(G=e.RGBA16I),y===e.INT&&(G=e.RGBA32I)),d===e.RGB&&(y===e.UNSIGNED_INT_5_9_9_9_REV&&(G=e.RGB9_E5),y===e.UNSIGNED_INT_10F_11F_11F_REV&&(G=e.R11F_G11F_B10F)),d===e.RGBA){const Te=j?Ma:rt.getTransfer(z);y===e.FLOAT&&(G=e.RGBA32F),y===e.HALF_FLOAT&&(G=e.RGBA16F),y===e.UNSIGNED_BYTE&&(G=Te===Qe?e.SRGB8_ALPHA8:e.RGBA8),y===e.UNSIGNED_SHORT_4_4_4_4&&(G=e.RGBA4),y===e.UNSIGNED_SHORT_5_5_5_1&&(G=e.RGB5_A1)}return(G===e.R16F||G===e.R32F||G===e.RG16F||G===e.RG32F||G===e.RGBA16F||G===e.RGBA32F)&&n.get("EXT_color_buffer_float"),G}function T(S,d){let y;return S?d===null||d===bn||d===Rn?y=e.DEPTH24_STENCIL8:d===Yt?y=e.DEPTH32F_STENCIL8:d===Vn&&(y=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):d===null||d===bn||d===Rn?y=e.DEPTH_COMPONENT24:d===Yt?y=e.DEPTH_COMPONENT32F:d===Vn&&(y=e.DEPTH_COMPONENT16),y}function U(S,d){return u(S)===!0||S.isFramebufferTexture&&S.minFilter!==Zt&&S.minFilter!==Nt?Math.log2(Math.max(d.width,d.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?d.mipmaps.length:1}function P(S){const d=S.target;d.removeEventListener("dispose",P),V(d),d.isVideoTexture&&h.delete(d)}function I(S){const d=S.target;d.removeEventListener("dispose",I),v(d)}function V(S){const d=i.get(S);if(d.__webglInit===void 0)return;const y=S.source,z=_.get(y);if(z){const j=z[d.__cacheKey];j.usedTimes--,j.usedTimes===0&&E(S),Object.keys(z).length===0&&_.delete(y)}i.remove(S)}function E(S){const d=i.get(S);e.deleteTexture(d.__webglTexture);const y=S.source,z=_.get(y);delete z[d.__cacheKey],o.memory.textures--}function v(S){const d=i.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),i.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(d.__webglFramebuffer[z]))for(let j=0;j<d.__webglFramebuffer[z].length;j++)e.deleteFramebuffer(d.__webglFramebuffer[z][j]);else e.deleteFramebuffer(d.__webglFramebuffer[z]);d.__webglDepthbuffer&&e.deleteRenderbuffer(d.__webglDepthbuffer[z])}else{if(Array.isArray(d.__webglFramebuffer))for(let z=0;z<d.__webglFramebuffer.length;z++)e.deleteFramebuffer(d.__webglFramebuffer[z]);else e.deleteFramebuffer(d.__webglFramebuffer);if(d.__webglDepthbuffer&&e.deleteRenderbuffer(d.__webglDepthbuffer),d.__webglMultisampledFramebuffer&&e.deleteFramebuffer(d.__webglMultisampledFramebuffer),d.__webglColorRenderbuffer)for(let z=0;z<d.__webglColorRenderbuffer.length;z++)d.__webglColorRenderbuffer[z]&&e.deleteRenderbuffer(d.__webglColorRenderbuffer[z]);d.__webglDepthRenderbuffer&&e.deleteRenderbuffer(d.__webglDepthRenderbuffer)}const y=S.textures;for(let z=0,j=y.length;z<j;z++){const G=i.get(y[z]);G.__webglTexture&&(e.deleteTexture(G.__webglTexture),o.memory.textures--),i.remove(y[z])}i.remove(S)}let L=0;function H(){L=0}function Y(){const S=L;return S>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+r.maxTextures),L+=1,S}function W(S){const d=[];return d.push(S.wrapS),d.push(S.wrapT),d.push(S.wrapR||0),d.push(S.magFilter),d.push(S.minFilter),d.push(S.anisotropy),d.push(S.internalFormat),d.push(S.format),d.push(S.type),d.push(S.generateMipmaps),d.push(S.premultiplyAlpha),d.push(S.flipY),d.push(S.unpackAlignment),d.push(S.colorSpace),d.join()}function q(S,d){const y=i.get(S);if(S.isVideoTexture&&Oe(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&y.__version!==S.version){const z=S.image;if(z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{F(y,S,d);return}}else S.isExternalTexture&&(y.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,y.__webglTexture,e.TEXTURE0+d)}function X(S,d){const y=i.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&y.__version!==S.version){F(y,S,d);return}t.bindTexture(e.TEXTURE_2D_ARRAY,y.__webglTexture,e.TEXTURE0+d)}function ne(S,d){const y=i.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&y.__version!==S.version){F(y,S,d);return}t.bindTexture(e.TEXTURE_3D,y.__webglTexture,e.TEXTURE0+d)}function k(S,d){const y=i.get(S);if(S.version>0&&y.__version!==S.version){B(y,S,d);return}t.bindTexture(e.TEXTURE_CUBE_MAP,y.__webglTexture,e.TEXTURE0+d)}const me={[hn]:e.REPEAT,[sa]:e.CLAMP_TO_EDGE,[oa]:e.MIRRORED_REPEAT},Me={[Zt]:e.NEAREST,[ca]:e.NEAREST_MIPMAP_NEAREST,[Sn]:e.NEAREST_MIPMAP_LINEAR,[Nt]:e.LINEAR,[Nn]:e.LINEAR_MIPMAP_NEAREST,[Kt]:e.LINEAR_MIPMAP_LINEAR},ye={[Mo]:e.NEVER,[To]:e.ALWAYS,[So]:e.LESS,[la]:e.LEQUAL,[Eo]:e.EQUAL,[vo]:e.GEQUAL,[go]:e.GREATER,[_o]:e.NOTEQUAL};function ke(S,d){if(d.type===Yt&&n.has("OES_texture_float_linear")===!1&&(d.magFilter===Nt||d.magFilter===Nn||d.magFilter===Sn||d.magFilter===Kt||d.minFilter===Nt||d.minFilter===Nn||d.minFilter===Sn||d.minFilter===Kt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(S,e.TEXTURE_WRAP_S,me[d.wrapS]),e.texParameteri(S,e.TEXTURE_WRAP_T,me[d.wrapT]),(S===e.TEXTURE_3D||S===e.TEXTURE_2D_ARRAY)&&e.texParameteri(S,e.TEXTURE_WRAP_R,me[d.wrapR]),e.texParameteri(S,e.TEXTURE_MAG_FILTER,Me[d.magFilter]),e.texParameteri(S,e.TEXTURE_MIN_FILTER,Me[d.minFilter]),d.compareFunction&&(e.texParameteri(S,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(S,e.TEXTURE_COMPARE_FUNC,ye[d.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(d.magFilter===Zt||d.minFilter!==Sn&&d.minFilter!==Kt||d.type===Yt&&n.has("OES_texture_float_linear")===!1)return;if(d.anisotropy>1||i.get(d).__currentAnisotropy){const y=n.get("EXT_texture_filter_anisotropic");e.texParameterf(S,y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(d.anisotropy,r.getMaxAnisotropy())),i.get(d).__currentAnisotropy=d.anisotropy}}}function ce(S,d){let y=!1;S.__webglInit===void 0&&(S.__webglInit=!0,d.addEventListener("dispose",P));const z=d.source;let j=_.get(z);j===void 0&&(j={},_.set(z,j));const G=W(d);if(G!==S.__cacheKey){j[G]===void 0&&(j[G]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,y=!0),j[G].usedTimes++;const Te=j[S.__cacheKey];Te!==void 0&&(j[S.__cacheKey].usedTimes--,Te.usedTimes===0&&E(d)),S.__cacheKey=G,S.__webglTexture=j[G].texture}return y}function xe(S,d,y){return Math.floor(Math.floor(S/y)/d)}function be(S,d,y,z){const G=S.updateRanges;if(G.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,d.width,d.height,y,z,d.data);else{G.sort((Q,se)=>Q.start-se.start);let Te=0;for(let Q=1;Q<G.length;Q++){const se=G[Te],Pe=G[Q],Se=se.start+se.count,ae=xe(Pe.start,d.width,4),Ne=xe(se.start,d.width,4);Pe.start<=Se+1&&ae===Ne&&xe(Pe.start+Pe.count-1,d.width,4)===ae?se.count=Math.max(se.count,Pe.start+Pe.count-se.start):(++Te,G[Te]=Pe)}G.length=Te+1;const te=e.getParameter(e.UNPACK_ROW_LENGTH),ve=e.getParameter(e.UNPACK_SKIP_PIXELS),Ee=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,d.width);for(let Q=0,se=G.length;Q<se;Q++){const Pe=G[Q],Se=Math.floor(Pe.start/4),ae=Math.ceil(Pe.count/4),Ne=Se%d.width,b=Math.floor(Se/d.width),J=ae,ie=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ne),e.pixelStorei(e.UNPACK_SKIP_ROWS,b),t.texSubImage2D(e.TEXTURE_2D,0,Ne,b,J,ie,y,z,d.data)}S.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,te),e.pixelStorei(e.UNPACK_SKIP_PIXELS,ve),e.pixelStorei(e.UNPACK_SKIP_ROWS,Ee)}}function F(S,d,y){let z=e.TEXTURE_2D;(d.isDataArrayTexture||d.isCompressedArrayTexture)&&(z=e.TEXTURE_2D_ARRAY),d.isData3DTexture&&(z=e.TEXTURE_3D);const j=ce(S,d),G=d.source;t.bindTexture(z,S.__webglTexture,e.TEXTURE0+y);const Te=i.get(G);if(G.version!==Te.__version||j===!0){t.activeTexture(e.TEXTURE0+y);const te=rt.getPrimaries(rt.workingColorSpace),ve=d.colorSpace===an?null:rt.getPrimaries(d.colorSpace),Ee=d.colorSpace===an||te===ve?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,d.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,d.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,d.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let Q=A(d.image,!1,r.maxTextureSize);Q=lt(d,Q);const se=a.convert(d.format,d.colorSpace),Pe=a.convert(d.type);let Se=x(d.internalFormat,se,Pe,d.colorSpace,d.isVideoTexture);ke(z,d);let ae;const Ne=d.mipmaps,b=d.isVideoTexture!==!0,J=Te.__version===void 0||j===!0,ie=G.dataReady,fe=U(d,Q);if(d.isDepthTexture)Se=T(d.format===Hn,d.type),J&&(b?t.texStorage2D(e.TEXTURE_2D,1,Se,Q.width,Q.height):t.texImage2D(e.TEXTURE_2D,0,Se,Q.width,Q.height,0,se,Pe,null));else if(d.isDataTexture)if(Ne.length>0){b&&J&&t.texStorage2D(e.TEXTURE_2D,fe,Se,Ne[0].width,Ne[0].height);for(let Z=0,K=Ne.length;Z<K;Z++)ae=Ne[Z],b?ie&&t.texSubImage2D(e.TEXTURE_2D,Z,0,0,ae.width,ae.height,se,Pe,ae.data):t.texImage2D(e.TEXTURE_2D,Z,Se,ae.width,ae.height,0,se,Pe,ae.data);d.generateMipmaps=!1}else b?(J&&t.texStorage2D(e.TEXTURE_2D,fe,Se,Q.width,Q.height),ie&&be(d,Q,se,Pe)):t.texImage2D(e.TEXTURE_2D,0,Se,Q.width,Q.height,0,se,Pe,Q.data);else if(d.isCompressedTexture)if(d.isCompressedArrayTexture){b&&J&&t.texStorage3D(e.TEXTURE_2D_ARRAY,fe,Se,Ne[0].width,Ne[0].height,Q.depth);for(let Z=0,K=Ne.length;Z<K;Z++)if(ae=Ne[Z],d.format!==It)if(se!==null)if(b){if(ie)if(d.layerUpdates.size>0){const he=Tr(ae.width,ae.height,d.format,d.type);for(const Ue of d.layerUpdates){const Ze=ae.data.subarray(Ue*he/ae.data.BYTES_PER_ELEMENT,(Ue+1)*he/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,Ue,ae.width,ae.height,1,se,Ze)}d.clearLayerUpdates()}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,0,ae.width,ae.height,Q.depth,se,ae.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Z,Se,ae.width,ae.height,Q.depth,0,ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else b?ie&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,0,ae.width,ae.height,Q.depth,se,Pe,ae.data):t.texImage3D(e.TEXTURE_2D_ARRAY,Z,Se,ae.width,ae.height,Q.depth,0,se,Pe,ae.data)}else{b&&J&&t.texStorage2D(e.TEXTURE_2D,fe,Se,Ne[0].width,Ne[0].height);for(let Z=0,K=Ne.length;Z<K;Z++)ae=Ne[Z],d.format!==It?se!==null?b?ie&&t.compressedTexSubImage2D(e.TEXTURE_2D,Z,0,0,ae.width,ae.height,se,ae.data):t.compressedTexImage2D(e.TEXTURE_2D,Z,Se,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):b?ie&&t.texSubImage2D(e.TEXTURE_2D,Z,0,0,ae.width,ae.height,se,Pe,ae.data):t.texImage2D(e.TEXTURE_2D,Z,Se,ae.width,ae.height,0,se,Pe,ae.data)}else if(d.isDataArrayTexture)if(b){if(J&&t.texStorage3D(e.TEXTURE_2D_ARRAY,fe,Se,Q.width,Q.height,Q.depth),ie)if(d.layerUpdates.size>0){const Z=Tr(Q.width,Q.height,d.format,d.type);for(const K of d.layerUpdates){const he=Q.data.subarray(K*Z/Q.data.BYTES_PER_ELEMENT,(K+1)*Z/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,K,Q.width,Q.height,1,se,Pe,he)}d.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,se,Pe,Q.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,Se,Q.width,Q.height,Q.depth,0,se,Pe,Q.data);else if(d.isData3DTexture)b?(J&&t.texStorage3D(e.TEXTURE_3D,fe,Se,Q.width,Q.height,Q.depth),ie&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,se,Pe,Q.data)):t.texImage3D(e.TEXTURE_3D,0,Se,Q.width,Q.height,Q.depth,0,se,Pe,Q.data);else if(d.isFramebufferTexture){if(J)if(b)t.texStorage2D(e.TEXTURE_2D,fe,Se,Q.width,Q.height);else{let Z=Q.width,K=Q.height;for(let he=0;he<fe;he++)t.texImage2D(e.TEXTURE_2D,he,Se,Z,K,0,se,Pe,null),Z>>=1,K>>=1}}else if(Ne.length>0){if(b&&J){const Z=at(Ne[0]);t.texStorage2D(e.TEXTURE_2D,fe,Se,Z.width,Z.height)}for(let Z=0,K=Ne.length;Z<K;Z++)ae=Ne[Z],b?ie&&t.texSubImage2D(e.TEXTURE_2D,Z,0,0,se,Pe,ae):t.texImage2D(e.TEXTURE_2D,Z,Se,se,Pe,ae);d.generateMipmaps=!1}else if(b){if(J){const Z=at(Q);t.texStorage2D(e.TEXTURE_2D,fe,Se,Z.width,Z.height)}ie&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,se,Pe,Q)}else t.texImage2D(e.TEXTURE_2D,0,Se,se,Pe,Q);u(d)&&c(z),Te.__version=G.version,d.onUpdate&&d.onUpdate(d)}S.__version=d.version}function B(S,d,y){if(d.image.length!==6)return;const z=ce(S,d),j=d.source;t.bindTexture(e.TEXTURE_CUBE_MAP,S.__webglTexture,e.TEXTURE0+y);const G=i.get(j);if(j.version!==G.__version||z===!0){t.activeTexture(e.TEXTURE0+y);const Te=rt.getPrimaries(rt.workingColorSpace),te=d.colorSpace===an?null:rt.getPrimaries(d.colorSpace),ve=d.colorSpace===an||Te===te?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,d.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,d.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,d.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);const Ee=d.isCompressedTexture||d.image[0].isCompressedTexture,Q=d.image[0]&&d.image[0].isDataTexture,se=[];for(let K=0;K<6;K++)!Ee&&!Q?se[K]=A(d.image[K],!0,r.maxCubemapSize):se[K]=Q?d.image[K].image:d.image[K],se[K]=lt(d,se[K]);const Pe=se[0],Se=a.convert(d.format,d.colorSpace),ae=a.convert(d.type),Ne=x(d.internalFormat,Se,ae,d.colorSpace),b=d.isVideoTexture!==!0,J=G.__version===void 0||z===!0,ie=j.dataReady;let fe=U(d,Pe);ke(e.TEXTURE_CUBE_MAP,d);let Z;if(Ee){b&&J&&t.texStorage2D(e.TEXTURE_CUBE_MAP,fe,Ne,Pe.width,Pe.height);for(let K=0;K<6;K++){Z=se[K].mipmaps;for(let he=0;he<Z.length;he++){const Ue=Z[he];d.format!==It?Se!==null?b?ie&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,he,0,0,Ue.width,Ue.height,Se,Ue.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,he,Ne,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):b?ie&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,he,0,0,Ue.width,Ue.height,Se,ae,Ue.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,he,Ne,Ue.width,Ue.height,0,Se,ae,Ue.data)}}}else{if(Z=d.mipmaps,b&&J){Z.length>0&&fe++;const K=at(se[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,fe,Ne,K.width,K.height)}for(let K=0;K<6;K++)if(Q){b?ie&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,se[K].width,se[K].height,Se,ae,se[K].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ne,se[K].width,se[K].height,0,Se,ae,se[K].data);for(let he=0;he<Z.length;he++){const Ze=Z[he].image[K].image;b?ie&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,he+1,0,0,Ze.width,Ze.height,Se,ae,Ze.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,he+1,Ne,Ze.width,Ze.height,0,Se,ae,Ze.data)}}else{b?ie&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Se,ae,se[K]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ne,Se,ae,se[K]);for(let he=0;he<Z.length;he++){const Ue=Z[he];b?ie&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,he+1,0,0,Se,ae,Ue.image[K]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,he+1,Ne,Se,ae,Ue.image[K])}}}u(d)&&c(e.TEXTURE_CUBE_MAP),G.__version=j.version,d.onUpdate&&d.onUpdate(d)}S.__version=d.version}function ee(S,d,y,z,j,G){const Te=a.convert(y.format,y.colorSpace),te=a.convert(y.type),ve=x(y.internalFormat,Te,te,y.colorSpace),Ee=i.get(d),Q=i.get(y);if(Q.__renderTarget=d,!Ee.__hasExternalTextures){const se=Math.max(1,d.width>>G),Pe=Math.max(1,d.height>>G);j===e.TEXTURE_3D||j===e.TEXTURE_2D_ARRAY?t.texImage3D(j,G,ve,se,Pe,d.depth,0,Te,te,null):t.texImage2D(j,G,ve,se,Pe,0,Te,te,null)}t.bindFramebuffer(e.FRAMEBUFFER,S),ge(d)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,z,j,Q.__webglTexture,0,et(d)):(j===e.TEXTURE_2D||j>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,z,j,Q.__webglTexture,G),t.bindFramebuffer(e.FRAMEBUFFER,null)}function pe(S,d,y){if(e.bindRenderbuffer(e.RENDERBUFFER,S),d.depthBuffer){const z=d.depthTexture,j=z&&z.isDepthTexture?z.type:null,G=T(d.stencilBuffer,j),Te=d.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,te=et(d);ge(d)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,te,G,d.width,d.height):y?e.renderbufferStorageMultisample(e.RENDERBUFFER,te,G,d.width,d.height):e.renderbufferStorage(e.RENDERBUFFER,G,d.width,d.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Te,e.RENDERBUFFER,S)}else{const z=d.textures;for(let j=0;j<z.length;j++){const G=z[j],Te=a.convert(G.format,G.colorSpace),te=a.convert(G.type),ve=x(G.internalFormat,Te,te,G.colorSpace),Ee=et(d);y&&ge(d)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ee,ve,d.width,d.height):ge(d)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ee,ve,d.width,d.height):e.renderbufferStorage(e.RENDERBUFFER,ve,d.width,d.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ue(S,d){if(d&&d.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(e.FRAMEBUFFER,S),!(d.depthTexture&&d.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const z=i.get(d.depthTexture);z.__renderTarget=d,(!z.__webglTexture||d.depthTexture.image.width!==d.width||d.depthTexture.image.height!==d.height)&&(d.depthTexture.image.width=d.width,d.depthTexture.image.height=d.height,d.depthTexture.needsUpdate=!0),q(d.depthTexture,0);const j=z.__webglTexture,G=et(d);if(d.depthTexture.format===Ci)ge(d)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,j,0,G):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,j,0);else if(d.depthTexture.format===Hn)ge(d)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,j,0,G):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Ve(S){const d=i.get(S),y=S.isWebGLCubeRenderTarget===!0;if(d.__boundDepthTexture!==S.depthTexture){const z=S.depthTexture;if(d.__depthDisposeCallback&&d.__depthDisposeCallback(),z){const j=()=>{delete d.__boundDepthTexture,delete d.__depthDisposeCallback,z.removeEventListener("dispose",j)};z.addEventListener("dispose",j),d.__depthDisposeCallback=j}d.__boundDepthTexture=z}if(S.depthTexture&&!d.__autoAllocateDepthBuffer){if(y)throw new Error("target.depthTexture not supported in Cube render targets");const z=S.texture.mipmaps;z&&z.length>0?ue(d.__webglFramebuffer[0],S):ue(d.__webglFramebuffer,S)}else if(y){d.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(t.bindFramebuffer(e.FRAMEBUFFER,d.__webglFramebuffer[z]),d.__webglDepthbuffer[z]===void 0)d.__webglDepthbuffer[z]=e.createRenderbuffer(),pe(d.__webglDepthbuffer[z],S,!1);else{const j=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,G=d.__webglDepthbuffer[z];e.bindRenderbuffer(e.RENDERBUFFER,G),e.framebufferRenderbuffer(e.FRAMEBUFFER,j,e.RENDERBUFFER,G)}}else{const z=S.texture.mipmaps;if(z&&z.length>0?t.bindFramebuffer(e.FRAMEBUFFER,d.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,d.__webglFramebuffer),d.__webglDepthbuffer===void 0)d.__webglDepthbuffer=e.createRenderbuffer(),pe(d.__webglDepthbuffer,S,!1);else{const j=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,G=d.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,G),e.framebufferRenderbuffer(e.FRAMEBUFFER,j,e.RENDERBUFFER,G)}}t.bindFramebuffer(e.FRAMEBUFFER,null)}function ft(S,d,y){const z=i.get(S);d!==void 0&&ee(z.__webglFramebuffer,S,S.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),y!==void 0&&Ve(S)}function M(S){const d=S.texture,y=i.get(S),z=i.get(d);S.addEventListener("dispose",I);const j=S.textures,G=S.isWebGLCubeRenderTarget===!0,Te=j.length>1;if(Te||(z.__webglTexture===void 0&&(z.__webglTexture=e.createTexture()),z.__version=d.version,o.memory.textures++),G){y.__webglFramebuffer=[];for(let te=0;te<6;te++)if(d.mipmaps&&d.mipmaps.length>0){y.__webglFramebuffer[te]=[];for(let ve=0;ve<d.mipmaps.length;ve++)y.__webglFramebuffer[te][ve]=e.createFramebuffer()}else y.__webglFramebuffer[te]=e.createFramebuffer()}else{if(d.mipmaps&&d.mipmaps.length>0){y.__webglFramebuffer=[];for(let te=0;te<d.mipmaps.length;te++)y.__webglFramebuffer[te]=e.createFramebuffer()}else y.__webglFramebuffer=e.createFramebuffer();if(Te)for(let te=0,ve=j.length;te<ve;te++){const Ee=i.get(j[te]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=e.createTexture(),o.memory.textures++)}if(S.samples>0&&ge(S)===!1){y.__webglMultisampledFramebuffer=e.createFramebuffer(),y.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,y.__webglMultisampledFramebuffer);for(let te=0;te<j.length;te++){const ve=j[te];y.__webglColorRenderbuffer[te]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,y.__webglColorRenderbuffer[te]);const Ee=a.convert(ve.format,ve.colorSpace),Q=a.convert(ve.type),se=x(ve.internalFormat,Ee,Q,ve.colorSpace,S.isXRRenderTarget===!0),Pe=et(S);e.renderbufferStorageMultisample(e.RENDERBUFFER,Pe,se,S.width,S.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+te,e.RENDERBUFFER,y.__webglColorRenderbuffer[te])}e.bindRenderbuffer(e.RENDERBUFFER,null),S.depthBuffer&&(y.__webglDepthRenderbuffer=e.createRenderbuffer(),pe(y.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(G){t.bindTexture(e.TEXTURE_CUBE_MAP,z.__webglTexture),ke(e.TEXTURE_CUBE_MAP,d);for(let te=0;te<6;te++)if(d.mipmaps&&d.mipmaps.length>0)for(let ve=0;ve<d.mipmaps.length;ve++)ee(y.__webglFramebuffer[te][ve],S,d,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+te,ve);else ee(y.__webglFramebuffer[te],S,d,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);u(d)&&c(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let te=0,ve=j.length;te<ve;te++){const Ee=j[te],Q=i.get(Ee);let se=e.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(se=S.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(se,Q.__webglTexture),ke(se,Ee),ee(y.__webglFramebuffer,S,Ee,e.COLOR_ATTACHMENT0+te,se,0),u(Ee)&&c(se)}t.unbindTexture()}else{let te=e.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(te=S.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(te,z.__webglTexture),ke(te,d),d.mipmaps&&d.mipmaps.length>0)for(let ve=0;ve<d.mipmaps.length;ve++)ee(y.__webglFramebuffer[ve],S,d,e.COLOR_ATTACHMENT0,te,ve);else ee(y.__webglFramebuffer,S,d,e.COLOR_ATTACHMENT0,te,0);u(d)&&c(te),t.unbindTexture()}S.depthBuffer&&Ve(S)}function Je(S){const d=S.textures;for(let y=0,z=d.length;y<z;y++){const j=d[y];if(u(j)){const G=C(S),Te=i.get(j).__webglTexture;t.bindTexture(G,Te),c(G),t.unbindTexture()}}}const Ie=[],we=[];function _e(S){if(S.samples>0){if(ge(S)===!1){const d=S.textures,y=S.width,z=S.height;let j=e.COLOR_BUFFER_BIT;const G=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Te=i.get(S),te=d.length>1;if(te)for(let Ee=0;Ee<d.length;Ee++)t.bindFramebuffer(e.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ee,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,Te.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ee,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);const ve=S.texture.mipmaps;ve&&ve.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Ee=0;Ee<d.length;Ee++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(j|=e.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(j|=e.STENCIL_BUFFER_BIT)),te){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Te.__webglColorRenderbuffer[Ee]);const Q=i.get(d[Ee]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Q,0)}e.blitFramebuffer(0,0,y,z,0,0,y,z,j,e.NEAREST),l===!0&&(Ie.length=0,we.length=0,Ie.push(e.COLOR_ATTACHMENT0+Ee),S.depthBuffer&&S.resolveDepthBuffer===!1&&(Ie.push(G),we.push(G),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,we)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ie))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),te)for(let Ee=0;Ee<d.length;Ee++){t.bindFramebuffer(e.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ee,e.RENDERBUFFER,Te.__webglColorRenderbuffer[Ee]);const Q=i.get(d[Ee]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,Te.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ee,e.TEXTURE_2D,Q,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&l){const d=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[d])}}}function et(S){return Math.min(r.maxSamples,S.samples)}function ge(S){const d=i.get(S);return S.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&d.__useRenderToTexture!==!1}function Oe(S){const d=o.render.frame;h.get(S)!==d&&(h.set(S,d),S.update())}function lt(S,d){const y=S.colorSpace,z=S.format,j=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||y!==Et&&y!==an&&(rt.getTransfer(y)===Qe?(z!==It||j!==en)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",y)),d}function at(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(f.width=S.naturalWidth||S.width,f.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(f.width=S.displayWidth,f.height=S.displayHeight):(f.width=S.width,f.height=S.height),f}this.allocateTextureUnit=Y,this.resetTextureUnits=H,this.setTexture2D=q,this.setTexture2DArray=X,this.setTexture3D=ne,this.setTextureCube=k,this.rebindTextures=ft,this.setupRenderTarget=M,this.updateRenderTargetMipmap=Je,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=ge}function cd(e,n){function t(i,r=an){let a;const o=rt.getTransfer(r);if(i===en)return e.UNSIGNED_BYTE;if(i===da)return e.UNSIGNED_SHORT_4_4_4_4;if(i===pa)return e.UNSIGNED_SHORT_5_5_5_1;if(i===bo)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Co)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Po)return e.BYTE;if(i===wo)return e.SHORT;if(i===Vn)return e.UNSIGNED_SHORT;if(i===ma)return e.INT;if(i===bn)return e.UNSIGNED_INT;if(i===Yt)return e.FLOAT;if(i===zn)return e.HALF_FLOAT;if(i===Lo)return e.ALPHA;if(i===Do)return e.RGB;if(i===It)return e.RGBA;if(i===Ci)return e.DEPTH_COMPONENT;if(i===Hn)return e.DEPTH_STENCIL;if(i===yo)return e.RED;if(i===_a)return e.RED_INTEGER;if(i===Uo)return e.RG;if(i===ga)return e.RG_INTEGER;if(i===va)return e.RGBA_INTEGER;if(i===jn||i===Zn||i===$n||i===Qn)if(o===Qe)if(a=n.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===jn)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Zn)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===$n)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Qn)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=n.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===jn)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Zn)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===$n)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Qn)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ki||i===zi||i===Wi||i===Xi)if(a=n.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===ki)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===zi)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Wi)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Xi)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ki||i===Yi||i===qi)if(a=n.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Ki||i===Yi)return o===Qe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===qi)return o===Qe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ji||i===Zi||i===$i||i===Qi||i===Ji||i===er||i===tr||i===nr||i===ir||i===rr||i===ar||i===or||i===sr||i===cr)if(a=n.get("WEBGL_compressed_texture_astc"),a!==null){if(i===ji)return o===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Zi)return o===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$i)return o===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Qi)return o===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ji)return o===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===er)return o===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===tr)return o===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===nr)return o===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ir)return o===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===rr)return o===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ar)return o===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===or)return o===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===sr)return o===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===cr)return o===Qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===lr||i===fr||i===ur)if(a=n.get("EXT_texture_compression_bptc"),a!==null){if(i===lr)return o===Qe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===fr)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ur)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===dr||i===pr||i===hr||i===mr)if(a=n.get("EXT_texture_compression_rgtc"),a!==null){if(i===dr)return a.COMPRESSED_RED_RGTC1_EXT;if(i===pr)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===hr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===mr)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Rn?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const ld=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fd=`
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

}`;class ud{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new ha(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new tn({vertexShader:ld,fragmentShader:fd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new At(new wi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class dd extends ja{constructor(n,t){super();const i=this;let r=null,a=1,o=null,s="local-floor",l=1,f=null,h=null,p=null,_=null,g=null,R=null;const A=typeof XRWebGLBinding<"u",u=new ud,c={},C=t.getContextAttributes();let x=null,T=null;const U=[],P=[],I=new je;let V=null;const E=new jt;E.viewport=new mt;const v=new jt;v.viewport=new mt;const L=[E,v],H=new Za;let Y=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let B=U[F];return B===void 0&&(B=new qn,U[F]=B),B.getTargetRaySpace()},this.getControllerGrip=function(F){let B=U[F];return B===void 0&&(B=new qn,U[F]=B),B.getGripSpace()},this.getHand=function(F){let B=U[F];return B===void 0&&(B=new qn,U[F]=B),B.getHandSpace()};function q(F){const B=P.indexOf(F.inputSource);if(B===-1)return;const ee=U[B];ee!==void 0&&(ee.update(F.inputSource,F.frame,f||o),ee.dispatchEvent({type:F.type,data:F.inputSource}))}function X(){r.removeEventListener("select",q),r.removeEventListener("selectstart",q),r.removeEventListener("selectend",q),r.removeEventListener("squeeze",q),r.removeEventListener("squeezestart",q),r.removeEventListener("squeezeend",q),r.removeEventListener("end",X),r.removeEventListener("inputsourceschange",ne);for(let F=0;F<U.length;F++){const B=P[F];B!==null&&(P[F]=null,U[F].disconnect(B))}Y=null,W=null,u.reset();for(const F in c)delete c[F];n.setRenderTarget(x),g=null,_=null,p=null,r=null,T=null,be.stop(),i.isPresenting=!1,n.setPixelRatio(V),n.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){a=F,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){s=F,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||o},this.setReferenceSpace=function(F){f=F},this.getBaseLayer=function(){return _!==null?_:g},this.getBinding=function(){return p===null&&A&&(p=new XRWebGLBinding(r,t)),p},this.getFrame=function(){return R},this.getSession=function(){return r},this.setSession=async function(F){if(r=F,r!==null){if(x=n.getRenderTarget(),r.addEventListener("select",q),r.addEventListener("selectstart",q),r.addEventListener("selectend",q),r.addEventListener("squeeze",q),r.addEventListener("squeezestart",q),r.addEventListener("squeezeend",q),r.addEventListener("end",X),r.addEventListener("inputsourceschange",ne),C.xrCompatible!==!0&&await t.makeXRCompatible(),V=n.getPixelRatio(),n.getSize(I),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,pe=null,ue=null;C.depth&&(ue=C.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=C.stencil?Hn:Ci,pe=C.stencil?Rn:bn);const Ve={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:a};p=this.getBinding(),_=p.createProjectionLayer(Ve),r.updateRenderState({layers:[_]}),n.setPixelRatio(1),n.setSize(_.textureWidth,_.textureHeight,!1),T=new dn(_.textureWidth,_.textureHeight,{format:It,type:en,depthTexture:new aa(_.textureWidth,_.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:C.stencil,colorSpace:n.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}else{const ee={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:a};g=new XRWebGLLayer(r,t,ee),r.updateRenderState({baseLayer:g}),n.setPixelRatio(1),n.setSize(g.framebufferWidth,g.framebufferHeight,!1),T=new dn(g.framebufferWidth,g.framebufferHeight,{format:It,type:en,colorSpace:n.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),f=null,o=await r.requestReferenceSpace(s),be.setContext(r),be.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function ne(F){for(let B=0;B<F.removed.length;B++){const ee=F.removed[B],pe=P.indexOf(ee);pe>=0&&(P[pe]=null,U[pe].disconnect(ee))}for(let B=0;B<F.added.length;B++){const ee=F.added[B];let pe=P.indexOf(ee);if(pe===-1){for(let Ve=0;Ve<U.length;Ve++)if(Ve>=P.length){P.push(ee),pe=Ve;break}else if(P[Ve]===null){P[Ve]=ee,pe=Ve;break}if(pe===-1)break}const ue=U[pe];ue&&ue.connect(ee)}}const k=new De,me=new De;function Me(F,B,ee){k.setFromMatrixPosition(B.matrixWorld),me.setFromMatrixPosition(ee.matrixWorld);const pe=k.distanceTo(me),ue=B.projectionMatrix.elements,Ve=ee.projectionMatrix.elements,ft=ue[14]/(ue[10]-1),M=ue[14]/(ue[10]+1),Je=(ue[9]+1)/ue[5],Ie=(ue[9]-1)/ue[5],we=(ue[8]-1)/ue[0],_e=(Ve[8]+1)/Ve[0],et=ft*we,ge=ft*_e,Oe=pe/(-we+_e),lt=Oe*-we;if(B.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(lt),F.translateZ(Oe),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),ue[10]===-1)F.projectionMatrix.copy(B.projectionMatrix),F.projectionMatrixInverse.copy(B.projectionMatrixInverse);else{const at=ft+Oe,S=M+Oe,d=et-lt,y=ge+(pe-lt),z=Je*M/S*at,j=Ie*M/S*at;F.projectionMatrix.makePerspective(d,y,z,j,at,S),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function ye(F,B){B===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(B.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(r===null)return;let B=F.near,ee=F.far;u.texture!==null&&(u.depthNear>0&&(B=u.depthNear),u.depthFar>0&&(ee=u.depthFar)),H.near=v.near=E.near=B,H.far=v.far=E.far=ee,(Y!==H.near||W!==H.far)&&(r.updateRenderState({depthNear:H.near,depthFar:H.far}),Y=H.near,W=H.far),H.layers.mask=F.layers.mask|6,E.layers.mask=H.layers.mask&3,v.layers.mask=H.layers.mask&5;const pe=F.parent,ue=H.cameras;ye(H,pe);for(let Ve=0;Ve<ue.length;Ve++)ye(ue[Ve],pe);ue.length===2?Me(H,E,v):H.projectionMatrix.copy(E.projectionMatrix),ke(F,H,pe)};function ke(F,B,ee){ee===null?F.matrix.copy(B.matrixWorld):(F.matrix.copy(ee.matrixWorld),F.matrix.invert(),F.matrix.multiply(B.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(B.projectionMatrix),F.projectionMatrixInverse.copy(B.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=$a*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(_===null&&g===null))return l},this.setFoveation=function(F){l=F,_!==null&&(_.fixedFoveation=F),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=F)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(H)},this.getCameraTexture=function(F){return c[F]};let ce=null;function xe(F,B){if(h=B.getViewerPose(f||o),R=B,h!==null){const ee=h.views;g!==null&&(n.setRenderTargetFramebuffer(T,g.framebuffer),n.setRenderTarget(T));let pe=!1;ee.length!==H.cameras.length&&(H.cameras.length=0,pe=!0);for(let M=0;M<ee.length;M++){const Je=ee[M];let Ie=null;if(g!==null)Ie=g.getViewport(Je);else{const _e=p.getViewSubImage(_,Je);Ie=_e.viewport,M===0&&(n.setRenderTargetTextures(T,_e.colorTexture,_e.depthStencilTexture),n.setRenderTarget(T))}let we=L[M];we===void 0&&(we=new jt,we.layers.enable(M),we.viewport=new mt,L[M]=we),we.matrix.fromArray(Je.transform.matrix),we.matrix.decompose(we.position,we.quaternion,we.scale),we.projectionMatrix.fromArray(Je.projectionMatrix),we.projectionMatrixInverse.copy(we.projectionMatrix).invert(),we.viewport.set(Ie.x,Ie.y,Ie.width,Ie.height),M===0&&(H.matrix.copy(we.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),pe===!0&&H.cameras.push(we)}const ue=r.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&A){p=i.getBinding();const M=p.getDepthInformation(ee[0]);M&&M.isValid&&M.texture&&u.init(M,r.renderState)}if(ue&&ue.includes("camera-access")&&A){n.state.unbindTexture(),p=i.getBinding();for(let M=0;M<ee.length;M++){const Je=ee[M].camera;if(Je){let Ie=c[Je];Ie||(Ie=new ha,c[Je]=Ie);const we=p.getCameraImage(Je);Ie.sourceTexture=we}}}}for(let ee=0;ee<U.length;ee++){const pe=P[ee],ue=U[ee];pe!==null&&ue!==void 0&&ue.update(pe,B,f||o)}ce&&ce(F,B),B.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:B}),R=null}const be=new La;be.setAnimationLoop(xe),this.setAnimationLoop=function(F){ce=F},this.dispose=function(){}}}const kt=new Ta,pd=new Ot;function hd(e,n){function t(u,c){u.matrixAutoUpdate===!0&&u.updateMatrix(),c.value.copy(u.matrix)}function i(u,c){c.color.getRGB(u.fogColor.value,Sa(e)),c.isFog?(u.fogNear.value=c.near,u.fogFar.value=c.far):c.isFogExp2&&(u.fogDensity.value=c.density)}function r(u,c,C,x,T){c.isMeshBasicMaterial||c.isMeshLambertMaterial?a(u,c):c.isMeshToonMaterial?(a(u,c),p(u,c)):c.isMeshPhongMaterial?(a(u,c),h(u,c)):c.isMeshStandardMaterial?(a(u,c),_(u,c),c.isMeshPhysicalMaterial&&g(u,c,T)):c.isMeshMatcapMaterial?(a(u,c),R(u,c)):c.isMeshDepthMaterial?a(u,c):c.isMeshDistanceMaterial?(a(u,c),A(u,c)):c.isMeshNormalMaterial?a(u,c):c.isLineBasicMaterial?(o(u,c),c.isLineDashedMaterial&&s(u,c)):c.isPointsMaterial?l(u,c,C,x):c.isSpriteMaterial?f(u,c):c.isShadowMaterial?(u.color.value.copy(c.color),u.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function a(u,c){u.opacity.value=c.opacity,c.color&&u.diffuse.value.copy(c.color),c.emissive&&u.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(u.map.value=c.map,t(c.map,u.mapTransform)),c.alphaMap&&(u.alphaMap.value=c.alphaMap,t(c.alphaMap,u.alphaMapTransform)),c.bumpMap&&(u.bumpMap.value=c.bumpMap,t(c.bumpMap,u.bumpMapTransform),u.bumpScale.value=c.bumpScale,c.side===Rt&&(u.bumpScale.value*=-1)),c.normalMap&&(u.normalMap.value=c.normalMap,t(c.normalMap,u.normalMapTransform),u.normalScale.value.copy(c.normalScale),c.side===Rt&&u.normalScale.value.negate()),c.displacementMap&&(u.displacementMap.value=c.displacementMap,t(c.displacementMap,u.displacementMapTransform),u.displacementScale.value=c.displacementScale,u.displacementBias.value=c.displacementBias),c.emissiveMap&&(u.emissiveMap.value=c.emissiveMap,t(c.emissiveMap,u.emissiveMapTransform)),c.specularMap&&(u.specularMap.value=c.specularMap,t(c.specularMap,u.specularMapTransform)),c.alphaTest>0&&(u.alphaTest.value=c.alphaTest);const C=n.get(c),x=C.envMap,T=C.envMapRotation;x&&(u.envMap.value=x,kt.copy(T),kt.x*=-1,kt.y*=-1,kt.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(kt.y*=-1,kt.z*=-1),u.envMapRotation.value.setFromMatrix4(pd.makeRotationFromEuler(kt)),u.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.reflectivity.value=c.reflectivity,u.ior.value=c.ior,u.refractionRatio.value=c.refractionRatio),c.lightMap&&(u.lightMap.value=c.lightMap,u.lightMapIntensity.value=c.lightMapIntensity,t(c.lightMap,u.lightMapTransform)),c.aoMap&&(u.aoMap.value=c.aoMap,u.aoMapIntensity.value=c.aoMapIntensity,t(c.aoMap,u.aoMapTransform))}function o(u,c){u.diffuse.value.copy(c.color),u.opacity.value=c.opacity,c.map&&(u.map.value=c.map,t(c.map,u.mapTransform))}function s(u,c){u.dashSize.value=c.dashSize,u.totalSize.value=c.dashSize+c.gapSize,u.scale.value=c.scale}function l(u,c,C,x){u.diffuse.value.copy(c.color),u.opacity.value=c.opacity,u.size.value=c.size*C,u.scale.value=x*.5,c.map&&(u.map.value=c.map,t(c.map,u.uvTransform)),c.alphaMap&&(u.alphaMap.value=c.alphaMap,t(c.alphaMap,u.alphaMapTransform)),c.alphaTest>0&&(u.alphaTest.value=c.alphaTest)}function f(u,c){u.diffuse.value.copy(c.color),u.opacity.value=c.opacity,u.rotation.value=c.rotation,c.map&&(u.map.value=c.map,t(c.map,u.mapTransform)),c.alphaMap&&(u.alphaMap.value=c.alphaMap,t(c.alphaMap,u.alphaMapTransform)),c.alphaTest>0&&(u.alphaTest.value=c.alphaTest)}function h(u,c){u.specular.value.copy(c.specular),u.shininess.value=Math.max(c.shininess,1e-4)}function p(u,c){c.gradientMap&&(u.gradientMap.value=c.gradientMap)}function _(u,c){u.metalness.value=c.metalness,c.metalnessMap&&(u.metalnessMap.value=c.metalnessMap,t(c.metalnessMap,u.metalnessMapTransform)),u.roughness.value=c.roughness,c.roughnessMap&&(u.roughnessMap.value=c.roughnessMap,t(c.roughnessMap,u.roughnessMapTransform)),c.envMap&&(u.envMapIntensity.value=c.envMapIntensity)}function g(u,c,C){u.ior.value=c.ior,c.sheen>0&&(u.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),u.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(u.sheenColorMap.value=c.sheenColorMap,t(c.sheenColorMap,u.sheenColorMapTransform)),c.sheenRoughnessMap&&(u.sheenRoughnessMap.value=c.sheenRoughnessMap,t(c.sheenRoughnessMap,u.sheenRoughnessMapTransform))),c.clearcoat>0&&(u.clearcoat.value=c.clearcoat,u.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(u.clearcoatMap.value=c.clearcoatMap,t(c.clearcoatMap,u.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,t(c.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(u.clearcoatNormalMap.value=c.clearcoatNormalMap,t(c.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===Rt&&u.clearcoatNormalScale.value.negate())),c.dispersion>0&&(u.dispersion.value=c.dispersion),c.iridescence>0&&(u.iridescence.value=c.iridescence,u.iridescenceIOR.value=c.iridescenceIOR,u.iridescenceThicknessMinimum.value=c.iridescenceThicknessRange[0],u.iridescenceThicknessMaximum.value=c.iridescenceThicknessRange[1],c.iridescenceMap&&(u.iridescenceMap.value=c.iridescenceMap,t(c.iridescenceMap,u.iridescenceMapTransform)),c.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=c.iridescenceThicknessMap,t(c.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),c.transmission>0&&(u.transmission.value=c.transmission,u.transmissionSamplerMap.value=C.texture,u.transmissionSamplerSize.value.set(C.width,C.height),c.transmissionMap&&(u.transmissionMap.value=c.transmissionMap,t(c.transmissionMap,u.transmissionMapTransform)),u.thickness.value=c.thickness,c.thicknessMap&&(u.thicknessMap.value=c.thicknessMap,t(c.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=c.attenuationDistance,u.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(u.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(u.anisotropyMap.value=c.anisotropyMap,t(c.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=c.specularIntensity,u.specularColor.value.copy(c.specularColor),c.specularColorMap&&(u.specularColorMap.value=c.specularColorMap,t(c.specularColorMap,u.specularColorMapTransform)),c.specularIntensityMap&&(u.specularIntensityMap.value=c.specularIntensityMap,t(c.specularIntensityMap,u.specularIntensityMapTransform))}function R(u,c){c.matcap&&(u.matcap.value=c.matcap)}function A(u,c){const C=n.get(c).light;u.referencePosition.value.setFromMatrixPosition(C.matrixWorld),u.nearDistance.value=C.shadow.camera.near,u.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function md(e,n,t,i){let r={},a={},o=[];const s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(C,x){const T=x.program;i.uniformBlockBinding(C,T)}function f(C,x){let T=r[C.id];T===void 0&&(R(C),T=h(C),r[C.id]=T,C.addEventListener("dispose",u));const U=x.program;i.updateUBOMapping(C,U);const P=n.render.frame;a[C.id]!==P&&(_(C),a[C.id]=P)}function h(C){const x=p();C.__bindingPointIndex=x;const T=e.createBuffer(),U=C.__size,P=C.usage;return e.bindBuffer(e.UNIFORM_BUFFER,T),e.bufferData(e.UNIFORM_BUFFER,U,P),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,x,T),T}function p(){for(let C=0;C<s;C++)if(o.indexOf(C)===-1)return o.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(C){const x=r[C.id],T=C.uniforms,U=C.__cache;e.bindBuffer(e.UNIFORM_BUFFER,x);for(let P=0,I=T.length;P<I;P++){const V=Array.isArray(T[P])?T[P]:[T[P]];for(let E=0,v=V.length;E<v;E++){const L=V[E];if(g(L,P,E,U)===!0){const H=L.__offset,Y=Array.isArray(L.value)?L.value:[L.value];let W=0;for(let q=0;q<Y.length;q++){const X=Y[q],ne=A(X);typeof X=="number"||typeof X=="boolean"?(L.__data[0]=X,e.bufferSubData(e.UNIFORM_BUFFER,H+W,L.__data)):X.isMatrix3?(L.__data[0]=X.elements[0],L.__data[1]=X.elements[1],L.__data[2]=X.elements[2],L.__data[3]=0,L.__data[4]=X.elements[3],L.__data[5]=X.elements[4],L.__data[6]=X.elements[5],L.__data[7]=0,L.__data[8]=X.elements[6],L.__data[9]=X.elements[7],L.__data[10]=X.elements[8],L.__data[11]=0):(X.toArray(L.__data,W),W+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,H,L.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function g(C,x,T,U){const P=C.value,I=x+"_"+T;if(U[I]===void 0)return typeof P=="number"||typeof P=="boolean"?U[I]=P:U[I]=P.clone(),!0;{const V=U[I];if(typeof P=="number"||typeof P=="boolean"){if(V!==P)return U[I]=P,!0}else if(V.equals(P)===!1)return V.copy(P),!0}return!1}function R(C){const x=C.uniforms;let T=0;const U=16;for(let I=0,V=x.length;I<V;I++){const E=Array.isArray(x[I])?x[I]:[x[I]];for(let v=0,L=E.length;v<L;v++){const H=E[v],Y=Array.isArray(H.value)?H.value:[H.value];for(let W=0,q=Y.length;W<q;W++){const X=Y[W],ne=A(X),k=T%U,me=k%ne.boundary,Me=k+me;T+=me,Me!==0&&U-Me<ne.storage&&(T+=U-Me),H.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=T,T+=ne.storage}}}const P=T%U;return P>0&&(T+=U-P),C.__size=T,C.__cache={},this}function A(C){const x={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(x.boundary=4,x.storage=4):C.isVector2?(x.boundary=8,x.storage=8):C.isVector3||C.isColor?(x.boundary=16,x.storage=12):C.isVector4?(x.boundary=16,x.storage=16):C.isMatrix3?(x.boundary=48,x.storage=48):C.isMatrix4?(x.boundary=64,x.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),x}function u(C){const x=C.target;x.removeEventListener("dispose",u);const T=o.indexOf(x.__bindingPointIndex);o.splice(T,1),e.deleteBuffer(r[x.id]),delete r[x.id],delete a[x.id]}function c(){for(const C in r)e.deleteBuffer(r[C]);o=[],r={},a={}}return{bind:l,update:f,dispose:c}}class _d{constructor(n={}){const{canvas:t=Ka(),context:i=null,depth:r=!0,stencil:a=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:f=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:_=!1}=n;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;const R=new Uint32Array(4),A=new Int32Array(4);let u=null,c=null;const C=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let U=!1;this._outputColorSpace=Jt;let P=0,I=0,V=null,E=-1,v=null;const L=new mt,H=new mt;let Y=null;const W=new Ge(0);let q=0,X=t.width,ne=t.height,k=1,me=null,Me=null;const ye=new mt(0,0,X,ne),ke=new mt(0,0,X,ne);let ce=!1;const xe=new ra;let be=!1,F=!1;const B=new Ot,ee=new De,pe=new mt,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ve=!1;function ft(){return V===null?k:1}let M=i;function Je(m,w){return t.getContext(m,w)}try{const m={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:l,preserveDrawingBuffer:f,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ya}`),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",fe,!1),t.addEventListener("webglcontextcreationerror",Z,!1),M===null){const w="webgl2";if(M=Je(w,m),M===null)throw Je(w)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(m){throw console.error("THREE.WebGLRenderer: "+m.message),m}let Ie,we,_e,et,ge,Oe,lt,at,S,d,y,z,j,G,Te,te,ve,Ee,Q,se,Pe,Se,ae,Ne;function b(){Ie=new bf(M),Ie.init(),Se=new cd(M,Ie),we=new Ef(M,Ie,n,Se),_e=new od(M,Ie),we.reversedDepthBuffer&&_&&_e.buffers.depth.setReversed(!0),et=new wf(M),ge=new Yu,Oe=new sd(M,Ie,_e,ge,we,Se,et),lt=new Tf(T),at=new Rf(T),S=new Is(M),ae=new gf(M,S),d=new Cf(M,S,et,ae),y=new Df(M,d,S,et),Q=new Lf(M,we,Oe),te=new Sf(ge),z=new Ku(T,lt,at,Ie,we,ae,te),j=new hd(T,ge),G=new ju,Te=new td(Ie),Ee=new _f(T,lt,at,_e,y,g,l),ve=new rd(T,y,we),Ne=new md(M,et,we,_e),se=new vf(M,Ie,et),Pe=new Pf(M,Ie,et),et.programs=z.programs,T.capabilities=we,T.extensions=Ie,T.properties=ge,T.renderLists=G,T.shadowMap=ve,T.state=_e,T.info=et}b();const J=new dd(T,M);this.xr=J,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){const m=Ie.get("WEBGL_lose_context");m&&m.loseContext()},this.forceContextRestore=function(){const m=Ie.get("WEBGL_lose_context");m&&m.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(m){m!==void 0&&(k=m,this.setSize(X,ne,!1))},this.getSize=function(m){return m.set(X,ne)},this.setSize=function(m,w,N=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=m,ne=w,t.width=Math.floor(m*k),t.height=Math.floor(w*k),N===!0&&(t.style.width=m+"px",t.style.height=w+"px"),this.setViewport(0,0,m,w)},this.getDrawingBufferSize=function(m){return m.set(X*k,ne*k).floor()},this.setDrawingBufferSize=function(m,w,N){X=m,ne=w,k=N,t.width=Math.floor(m*N),t.height=Math.floor(w*N),this.setViewport(0,0,m,w)},this.getCurrentViewport=function(m){return m.copy(L)},this.getViewport=function(m){return m.copy(ye)},this.setViewport=function(m,w,N,O){m.isVector4?ye.set(m.x,m.y,m.z,m.w):ye.set(m,w,N,O),_e.viewport(L.copy(ye).multiplyScalar(k).round())},this.getScissor=function(m){return m.copy(ke)},this.setScissor=function(m,w,N,O){m.isVector4?ke.set(m.x,m.y,m.z,m.w):ke.set(m,w,N,O),_e.scissor(H.copy(ke).multiplyScalar(k).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(m){_e.setScissorTest(ce=m)},this.setOpaqueSort=function(m){me=m},this.setTransparentSort=function(m){Me=m},this.getClearColor=function(m){return m.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(m=!0,w=!0,N=!0){let O=0;if(m){let D=!1;if(V!==null){const $=V.texture.format;D=$===va||$===ga||$===_a}if(D){const $=V.texture.type,oe=$===en||$===bn||$===Vn||$===Rn||$===da||$===pa,de=Ee.getClearColor(),le=Ee.getClearAlpha(),Ce=de.r,Le=de.g,Ae=de.b;oe?(R[0]=Ce,R[1]=Le,R[2]=Ae,R[3]=le,M.clearBufferuiv(M.COLOR,0,R)):(A[0]=Ce,A[1]=Le,A[2]=Ae,A[3]=le,M.clearBufferiv(M.COLOR,0,A))}else O|=M.COLOR_BUFFER_BIT}w&&(O|=M.DEPTH_BUFFER_BIT),N&&(O|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),M.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",fe,!1),t.removeEventListener("webglcontextcreationerror",Z,!1),Ee.dispose(),G.dispose(),Te.dispose(),ge.dispose(),lt.dispose(),at.dispose(),y.dispose(),ae.dispose(),Ne.dispose(),z.dispose(),J.dispose(),J.removeEventListener("sessionstart",Ct),J.removeEventListener("sessionend",Ni),Ht.stop()};function ie(m){m.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function fe(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;const m=et.autoReset,w=ve.enabled,N=ve.autoUpdate,O=ve.needsUpdate,D=ve.type;b(),et.autoReset=m,ve.enabled=w,ve.autoUpdate=N,ve.needsUpdate=O,ve.type=D}function Z(m){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",m.statusMessage)}function K(m){const w=m.target;w.removeEventListener("dispose",K),he(w)}function he(m){Ue(m),ge.remove(m)}function Ue(m){const w=ge.get(m).programs;w!==void 0&&(w.forEach(function(N){z.releaseProgram(N)}),m.isShaderMaterial&&z.releaseShaderCache(m))}this.renderBufferDirect=function(m,w,N,O,D,$){w===null&&(w=ue);const oe=D.isMesh&&D.matrixWorld.determinant()<0,de=Ga(m,w,N,O,D);_e.setMaterial(O,oe);let le=N.index,Ce=1;if(O.wireframe===!0){if(le=d.getWireframeAttribute(N),le===void 0)return;Ce=2}const Le=N.drawRange,Ae=N.attributes.position;let He=Le.start*Ce,Ke=(Le.start+Le.count)*Ce;$!==null&&(He=Math.max(He,$.start*Ce),Ke=Math.min(Ke,($.start+$.count)*Ce)),le!==null?(He=Math.max(He,0),Ke=Math.min(Ke,le.count)):Ae!=null&&(He=Math.max(He,0),Ke=Math.min(Ke,Ae.count));const it=Ke-He;if(it<0||it===1/0)return;ae.setup(D,O,de,N,le);let $e,qe=se;if(le!==null&&($e=S.get(le),qe=Pe,qe.setIndex($e)),D.isMesh)O.wireframe===!0?(_e.setLineWidth(O.wireframeLinewidth*ft()),qe.setMode(M.LINES)):qe.setMode(M.TRIANGLES);else if(D.isLine){let Re=O.linewidth;Re===void 0&&(Re=1),_e.setLineWidth(Re*ft()),D.isLineSegments?qe.setMode(M.LINES):D.isLineLoop?qe.setMode(M.LINE_LOOP):qe.setMode(M.LINE_STRIP)}else D.isPoints?qe.setMode(M.POINTS):D.isSprite&&qe.setMode(M.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)fi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),qe.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(Ie.get("WEBGL_multi_draw"))qe.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{const Re=D._multiDrawStarts,tt=D._multiDrawCounts,ze=D._multiDrawCount,_t=le?S.get(le).bytesPerElement:1,nn=ge.get(O).currentProgram.getUniforms();for(let gt=0;gt<ze;gt++)nn.setValue(M,"_gl_DrawID",gt),qe.render(Re[gt]/_t,tt[gt])}else if(D.isInstancedMesh)qe.renderInstances(He,it,D.count);else if(N.isInstancedBufferGeometry){const Re=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,tt=Math.min(N.instanceCount,Re);qe.renderInstances(He,it,tt)}else qe.render(He,it)};function Ze(m,w,N){m.transparent===!0&&m.side===Lt&&m.forceSinglePass===!1?(m.side=Rt,m.needsUpdate=!0,wn(m,w,N),m.side=pn,m.needsUpdate=!0,wn(m,w,N),m.side=Lt):wn(m,w,N)}this.compile=function(m,w,N=null){N===null&&(N=m),c=Te.get(N),c.init(w),x.push(c),N.traverseVisible(function(D){D.isLight&&D.layers.test(w.layers)&&(c.pushLight(D),D.castShadow&&c.pushShadow(D))}),m!==N&&m.traverseVisible(function(D){D.isLight&&D.layers.test(w.layers)&&(c.pushLight(D),D.castShadow&&c.pushShadow(D))}),c.setupLights();const O=new Set;return m.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;const $=D.material;if($)if(Array.isArray($))for(let oe=0;oe<$.length;oe++){const de=$[oe];Ze(de,N,D),O.add(de)}else Ze($,N,D),O.add($)}),c=x.pop(),O},this.compileAsync=function(m,w,N=null){const O=this.compile(m,w,N);return new Promise(D=>{function $(){if(O.forEach(function(oe){ge.get(oe).currentProgram.isReady()&&O.delete(oe)}),O.size===0){D(m);return}setTimeout($,10)}Ie.get("KHR_parallel_shader_compile")!==null?$():setTimeout($,10)})};let Xe=null;function yt(m){Xe&&Xe(m)}function Ct(){Ht.stop()}function Ni(){Ht.start()}const Ht=new La;Ht.setAnimationLoop(yt),typeof self<"u"&&Ht.setContext(self),this.setAnimationLoop=function(m){Xe=m,J.setAnimationLoop(m),m===null?Ht.stop():Ht.start()},J.addEventListener("sessionstart",Ct),J.addEventListener("sessionend",Ni),this.render=function(m,w){if(w!==void 0&&w.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(m.matrixWorldAutoUpdate===!0&&m.updateMatrixWorld(),w.parent===null&&w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(w),w=J.getCamera()),m.isScene===!0&&m.onBeforeRender(T,m,w,V),c=Te.get(m,x.length),c.init(w),x.push(c),B.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),xe.setFromProjectionMatrix(B,Vi,w.reversedDepth),F=this.localClippingEnabled,be=te.init(this.clippingPlanes,F),u=G.get(m,C.length),u.init(),C.push(u),J.enabled===!0&&J.isPresenting===!0){const $=T.xr.getDepthSensingMesh();$!==null&&Kn($,w,-1/0,T.sortObjects)}Kn(m,w,0,T.sortObjects),u.finish(),T.sortObjects===!0&&u.sort(me,Me),Ve=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,Ve&&Ee.addToRenderList(u,m),this.info.render.frame++,be===!0&&te.beginShadows();const N=c.state.shadowsArray;ve.render(N,m,w),be===!0&&te.endShadows(),this.info.autoReset===!0&&this.info.reset();const O=u.opaque,D=u.transmissive;if(c.setupLights(),w.isArrayCamera){const $=w.cameras;if(D.length>0)for(let oe=0,de=$.length;oe<de;oe++){const le=$[oe];Fi(O,D,m,le)}Ve&&Ee.render(m);for(let oe=0,de=$.length;oe<de;oe++){const le=$[oe];Oi(u,m,le,le.viewport)}}else D.length>0&&Fi(O,D,m,w),Ve&&Ee.render(m),Oi(u,m,w);V!==null&&I===0&&(Oe.updateMultisampleRenderTarget(V),Oe.updateRenderTargetMipmap(V)),m.isScene===!0&&m.onAfterRender(T,m,w),ae.resetDefaultState(),E=-1,v=null,x.pop(),x.length>0?(c=x[x.length-1],be===!0&&te.setGlobalState(T.clippingPlanes,c.state.camera)):c=null,C.pop(),C.length>0?u=C[C.length-1]:u=null};function Kn(m,w,N,O){if(m.visible===!1)return;if(m.layers.test(w.layers)){if(m.isGroup)N=m.renderOrder;else if(m.isLOD)m.autoUpdate===!0&&m.update(w);else if(m.isLight)c.pushLight(m),m.castShadow&&c.pushShadow(m);else if(m.isSprite){if(!m.frustumCulled||xe.intersectsSprite(m)){O&&pe.setFromMatrixPosition(m.matrixWorld).applyMatrix4(B);const oe=y.update(m),de=m.material;de.visible&&u.push(m,oe,de,N,pe.z,null)}}else if((m.isMesh||m.isLine||m.isPoints)&&(!m.frustumCulled||xe.intersectsObject(m))){const oe=y.update(m),de=m.material;if(O&&(m.boundingSphere!==void 0?(m.boundingSphere===null&&m.computeBoundingSphere(),pe.copy(m.boundingSphere.center)):(oe.boundingSphere===null&&oe.computeBoundingSphere(),pe.copy(oe.boundingSphere.center)),pe.applyMatrix4(m.matrixWorld).applyMatrix4(B)),Array.isArray(de)){const le=oe.groups;for(let Ce=0,Le=le.length;Ce<Le;Ce++){const Ae=le[Ce],He=de[Ae.materialIndex];He&&He.visible&&u.push(m,oe,He,N,pe.z,Ae)}}else de.visible&&u.push(m,oe,de,N,pe.z,null)}}const $=m.children;for(let oe=0,de=$.length;oe<de;oe++)Kn($[oe],w,N,O)}function Oi(m,w,N,O){const D=m.opaque,$=m.transmissive,oe=m.transparent;c.setupLightsView(N),be===!0&&te.setGlobalState(T.clippingPlanes,N),O&&_e.viewport(L.copy(O)),D.length>0&&Pn(D,w,N),$.length>0&&Pn($,w,N),oe.length>0&&Pn(oe,w,N),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function Fi(m,w,N,O){if((N.isScene===!0?N.overrideMaterial:null)!==null)return;c.state.transmissionRenderTarget[O.id]===void 0&&(c.state.transmissionRenderTarget[O.id]=new dn(1,1,{generateMipmaps:!0,type:Ie.has("EXT_color_buffer_half_float")||Ie.has("EXT_color_buffer_float")?zn:en,minFilter:Kt,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace}));const $=c.state.transmissionRenderTarget[O.id],oe=O.viewport||L;$.setSize(oe.z*T.transmissionResolutionScale,oe.w*T.transmissionResolutionScale);const de=T.getRenderTarget(),le=T.getActiveCubeFace(),Ce=T.getActiveMipmapLevel();T.setRenderTarget($),T.getClearColor(W),q=T.getClearAlpha(),q<1&&T.setClearColor(16777215,.5),T.clear(),Ve&&Ee.render(N);const Le=T.toneMapping;T.toneMapping=Bt;const Ae=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),c.setupLightsView(O),be===!0&&te.setGlobalState(T.clippingPlanes,O),Pn(m,N,O),Oe.updateMultisampleRenderTarget($),Oe.updateRenderTargetMipmap($),Ie.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let Ke=0,it=w.length;Ke<it;Ke++){const $e=w[Ke],qe=$e.object,Re=$e.geometry,tt=$e.material,ze=$e.group;if(tt.side===Lt&&qe.layers.test(O.layers)){const _t=tt.side;tt.side=Rt,tt.needsUpdate=!0,Bi(qe,N,O,Re,tt,ze),tt.side=_t,tt.needsUpdate=!0,He=!0}}He===!0&&(Oe.updateMultisampleRenderTarget($),Oe.updateRenderTargetMipmap($))}T.setRenderTarget(de,le,Ce),T.setClearColor(W,q),Ae!==void 0&&(O.viewport=Ae),T.toneMapping=Le}function Pn(m,w,N){const O=w.isScene===!0?w.overrideMaterial:null;for(let D=0,$=m.length;D<$;D++){const oe=m[D],de=oe.object,le=oe.geometry,Ce=oe.group;let Le=oe.material;Le.allowOverride===!0&&O!==null&&(Le=O),de.layers.test(N.layers)&&Bi(de,w,N,le,Le,Ce)}}function Bi(m,w,N,O,D,$){m.onBeforeRender(T,w,N,O,D,$),m.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,m.matrixWorld),m.normalMatrix.getNormalMatrix(m.modelViewMatrix),D.onBeforeRender(T,w,N,O,m,$),D.transparent===!0&&D.side===Lt&&D.forceSinglePass===!1?(D.side=Rt,D.needsUpdate=!0,T.renderBufferDirect(N,w,O,D,m,$),D.side=pn,D.needsUpdate=!0,T.renderBufferDirect(N,w,O,D,m,$),D.side=Lt):T.renderBufferDirect(N,w,O,D,m,$),m.onAfterRender(T,w,N,O,D,$)}function wn(m,w,N){w.isScene!==!0&&(w=ue);const O=ge.get(m),D=c.state.lights,$=c.state.shadowsArray,oe=D.state.version,de=z.getParameters(m,D.state,$,w,N),le=z.getProgramCacheKey(de);let Ce=O.programs;O.environment=m.isMeshStandardMaterial?w.environment:null,O.fog=w.fog,O.envMap=(m.isMeshStandardMaterial?at:lt).get(m.envMap||O.environment),O.envMapRotation=O.environment!==null&&m.envMap===null?w.environmentRotation:m.envMapRotation,Ce===void 0&&(m.addEventListener("dispose",K),Ce=new Map,O.programs=Ce);let Le=Ce.get(le);if(Le!==void 0){if(O.currentProgram===Le&&O.lightsStateVersion===oe)return Gi(m,de),Le}else de.uniforms=z.getUniforms(m),m.onBeforeCompile(de,T),Le=z.acquireProgram(de,le),Ce.set(le,Le),O.uniforms=de.uniforms;const Ae=O.uniforms;return(!m.isShaderMaterial&&!m.isRawShaderMaterial||m.clipping===!0)&&(Ae.clippingPlanes=te.uniform),Gi(m,de),O.needsLights=ka(m),O.lightsStateVersion=oe,O.needsLights&&(Ae.ambientLightColor.value=D.state.ambient,Ae.lightProbe.value=D.state.probe,Ae.directionalLights.value=D.state.directional,Ae.directionalLightShadows.value=D.state.directionalShadow,Ae.spotLights.value=D.state.spot,Ae.spotLightShadows.value=D.state.spotShadow,Ae.rectAreaLights.value=D.state.rectArea,Ae.ltc_1.value=D.state.rectAreaLTC1,Ae.ltc_2.value=D.state.rectAreaLTC2,Ae.pointLights.value=D.state.point,Ae.pointLightShadows.value=D.state.pointShadow,Ae.hemisphereLights.value=D.state.hemi,Ae.directionalShadowMap.value=D.state.directionalShadowMap,Ae.directionalShadowMatrix.value=D.state.directionalShadowMatrix,Ae.spotShadowMap.value=D.state.spotShadowMap,Ae.spotLightMatrix.value=D.state.spotLightMatrix,Ae.spotLightMap.value=D.state.spotLightMap,Ae.pointShadowMap.value=D.state.pointShadowMap,Ae.pointShadowMatrix.value=D.state.pointShadowMatrix),O.currentProgram=Le,O.uniformsList=null,Le}function Hi(m){if(m.uniformsList===null){const w=m.currentProgram.getUniforms();m.uniformsList=Fn.seqWithValue(w.seq,m.uniforms)}return m.uniformsList}function Gi(m,w){const N=ge.get(m);N.outputColorSpace=w.outputColorSpace,N.batching=w.batching,N.batchingColor=w.batchingColor,N.instancing=w.instancing,N.instancingColor=w.instancingColor,N.instancingMorph=w.instancingMorph,N.skinning=w.skinning,N.morphTargets=w.morphTargets,N.morphNormals=w.morphNormals,N.morphColors=w.morphColors,N.morphTargetsCount=w.morphTargetsCount,N.numClippingPlanes=w.numClippingPlanes,N.numIntersection=w.numClipIntersection,N.vertexAlphas=w.vertexAlphas,N.vertexTangents=w.vertexTangents,N.toneMapping=w.toneMapping}function Ga(m,w,N,O,D){w.isScene!==!0&&(w=ue),Oe.resetTextureUnits();const $=w.fog,oe=O.isMeshStandardMaterial?w.environment:null,de=V===null?T.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Et,le=(O.isMeshStandardMaterial?at:lt).get(O.envMap||oe),Ce=O.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,Le=!!N.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Ae=!!N.morphAttributes.position,He=!!N.morphAttributes.normal,Ke=!!N.morphAttributes.color;let it=Bt;O.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(it=T.toneMapping);const $e=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,qe=$e!==void 0?$e.length:0,Re=ge.get(O),tt=c.state.lights;if(be===!0&&(F===!0||m!==v)){const ut=m===v&&O.id===E;te.setState(O,m,ut)}let ze=!1;O.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==tt.state.version||Re.outputColorSpace!==de||D.isBatchedMesh&&Re.batching===!1||!D.isBatchedMesh&&Re.batching===!0||D.isBatchedMesh&&Re.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&Re.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&Re.instancing===!1||!D.isInstancedMesh&&Re.instancing===!0||D.isSkinnedMesh&&Re.skinning===!1||!D.isSkinnedMesh&&Re.skinning===!0||D.isInstancedMesh&&Re.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&Re.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&Re.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&Re.instancingMorph===!1&&D.morphTexture!==null||Re.envMap!==le||O.fog===!0&&Re.fog!==$||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==te.numPlanes||Re.numIntersection!==te.numIntersection)||Re.vertexAlphas!==Ce||Re.vertexTangents!==Le||Re.morphTargets!==Ae||Re.morphNormals!==He||Re.morphColors!==Ke||Re.toneMapping!==it||Re.morphTargetsCount!==qe)&&(ze=!0):(ze=!0,Re.__version=O.version);let _t=Re.currentProgram;ze===!0&&(_t=wn(O,w,D));let nn=!1,gt=!1,gn=!1;const nt=_t.getUniforms(),St=Re.uniforms;if(_e.useProgram(_t.program)&&(nn=!0,gt=!0,gn=!0),O.id!==E&&(E=O.id,gt=!0),nn||v!==m){_e.buffers.depth.getReversed()&&m.reversedDepth!==!0&&(m._reversedDepth=!0,m.updateProjectionMatrix()),nt.setValue(M,"projectionMatrix",m.projectionMatrix),nt.setValue(M,"viewMatrix",m.matrixWorldInverse);const dt=nt.map.cameraPosition;dt!==void 0&&dt.setValue(M,ee.setFromMatrixPosition(m.matrixWorld)),we.logarithmicDepthBuffer&&nt.setValue(M,"logDepthBufFC",2/(Math.log(m.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&nt.setValue(M,"isOrthographic",m.isOrthographicCamera===!0),v!==m&&(v=m,gt=!0,gn=!0)}if(D.isSkinnedMesh){nt.setOptional(M,D,"bindMatrix"),nt.setOptional(M,D,"bindMatrixInverse");const ut=D.skeleton;ut&&(ut.boneTexture===null&&ut.computeBoneTexture(),nt.setValue(M,"boneTexture",ut.boneTexture,Oe))}D.isBatchedMesh&&(nt.setOptional(M,D,"batchingTexture"),nt.setValue(M,"batchingTexture",D._matricesTexture,Oe),nt.setOptional(M,D,"batchingIdTexture"),nt.setValue(M,"batchingIdTexture",D._indirectTexture,Oe),nt.setOptional(M,D,"batchingColorTexture"),D._colorsTexture!==null&&nt.setValue(M,"batchingColorTexture",D._colorsTexture,Oe));const Tt=N.morphAttributes;if((Tt.position!==void 0||Tt.normal!==void 0||Tt.color!==void 0)&&Q.update(D,N,_t),(gt||Re.receiveShadow!==D.receiveShadow)&&(Re.receiveShadow=D.receiveShadow,nt.setValue(M,"receiveShadow",D.receiveShadow)),O.isMeshGouraudMaterial&&O.envMap!==null&&(St.envMap.value=le,St.flipEnvMap.value=le.isCubeTexture&&le.isRenderTargetTexture===!1?-1:1),O.isMeshStandardMaterial&&O.envMap===null&&w.environment!==null&&(St.envMapIntensity.value=w.environmentIntensity),gt&&(nt.setValue(M,"toneMappingExposure",T.toneMappingExposure),Re.needsLights&&Va(St,gn),$&&O.fog===!0&&j.refreshFogUniforms(St,$),j.refreshMaterialUniforms(St,O,k,ne,c.state.transmissionRenderTarget[m.id]),Fn.upload(M,Hi(Re),St,Oe)),O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Fn.upload(M,Hi(Re),St,Oe),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&nt.setValue(M,"center",D.center),nt.setValue(M,"modelViewMatrix",D.modelViewMatrix),nt.setValue(M,"normalMatrix",D.normalMatrix),nt.setValue(M,"modelMatrix",D.matrixWorld),O.isShaderMaterial||O.isRawShaderMaterial){const ut=O.uniformsGroups;for(let dt=0,Yn=ut.length;dt<Yn;dt++){const Gt=ut[dt];Ne.update(Gt,_t),Ne.bind(Gt,_t)}}return _t}function Va(m,w){m.ambientLightColor.needsUpdate=w,m.lightProbe.needsUpdate=w,m.directionalLights.needsUpdate=w,m.directionalLightShadows.needsUpdate=w,m.pointLights.needsUpdate=w,m.pointLightShadows.needsUpdate=w,m.spotLights.needsUpdate=w,m.spotLightShadows.needsUpdate=w,m.rectAreaLights.needsUpdate=w,m.hemisphereLights.needsUpdate=w}function ka(m){return m.isMeshLambertMaterial||m.isMeshToonMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isShadowMaterial||m.isShaderMaterial&&m.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(m,w,N){const O=ge.get(m);O.__autoAllocateDepthBuffer=m.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),ge.get(m.texture).__webglTexture=w,ge.get(m.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:N,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(m,w){const N=ge.get(m);N.__webglFramebuffer=w,N.__useDefaultFramebuffer=w===void 0};const za=M.createFramebuffer();this.setRenderTarget=function(m,w=0,N=0){V=m,P=w,I=N;let O=!0,D=null,$=!1,oe=!1;if(m){const le=ge.get(m);if(le.__useDefaultFramebuffer!==void 0)_e.bindFramebuffer(M.FRAMEBUFFER,null),O=!1;else if(le.__webglFramebuffer===void 0)Oe.setupRenderTarget(m);else if(le.__hasExternalTextures)Oe.rebindTextures(m,ge.get(m.texture).__webglTexture,ge.get(m.depthTexture).__webglTexture);else if(m.depthBuffer){const Ae=m.depthTexture;if(le.__boundDepthTexture!==Ae){if(Ae!==null&&ge.has(Ae)&&(m.width!==Ae.image.width||m.height!==Ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(m)}}const Ce=m.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(oe=!0);const Le=ge.get(m).__webglFramebuffer;m.isWebGLCubeRenderTarget?(Array.isArray(Le[w])?D=Le[w][N]:D=Le[w],$=!0):m.samples>0&&Oe.useMultisampledRTT(m)===!1?D=ge.get(m).__webglMultisampledFramebuffer:Array.isArray(Le)?D=Le[N]:D=Le,L.copy(m.viewport),H.copy(m.scissor),Y=m.scissorTest}else L.copy(ye).multiplyScalar(k).floor(),H.copy(ke).multiplyScalar(k).floor(),Y=ce;if(N!==0&&(D=za),_e.bindFramebuffer(M.FRAMEBUFFER,D)&&O&&_e.drawBuffers(m,D),_e.viewport(L),_e.scissor(H),_e.setScissorTest(Y),$){const le=ge.get(m.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+w,le.__webglTexture,N)}else if(oe){const le=w;for(let Ce=0;Ce<m.textures.length;Ce++){const Le=ge.get(m.textures[Ce]);M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0+Ce,Le.__webglTexture,N,le)}}else if(m!==null&&N!==0){const le=ge.get(m.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,le.__webglTexture,N)}E=-1},this.readRenderTargetPixels=function(m,w,N,O,D,$,oe,de=0){if(!(m&&m.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let le=ge.get(m).__webglFramebuffer;if(m.isWebGLCubeRenderTarget&&oe!==void 0&&(le=le[oe]),le){_e.bindFramebuffer(M.FRAMEBUFFER,le);try{const Ce=m.textures[de],Le=Ce.format,Ae=Ce.type;if(!we.textureFormatReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!we.textureTypeReadable(Ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}w>=0&&w<=m.width-O&&N>=0&&N<=m.height-D&&(m.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+de),M.readPixels(w,N,O,D,Se.convert(Le),Se.convert(Ae),$))}finally{const Ce=V!==null?ge.get(V).__webglFramebuffer:null;_e.bindFramebuffer(M.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(m,w,N,O,D,$,oe,de=0){if(!(m&&m.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let le=ge.get(m).__webglFramebuffer;if(m.isWebGLCubeRenderTarget&&oe!==void 0&&(le=le[oe]),le)if(w>=0&&w<=m.width-O&&N>=0&&N<=m.height-D){_e.bindFramebuffer(M.FRAMEBUFFER,le);const Ce=m.textures[de],Le=Ce.format,Ae=Ce.type;if(!we.textureFormatReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!we.textureTypeReadable(Ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const He=M.createBuffer();M.bindBuffer(M.PIXEL_PACK_BUFFER,He),M.bufferData(M.PIXEL_PACK_BUFFER,$.byteLength,M.STREAM_READ),m.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+de),M.readPixels(w,N,O,D,Se.convert(Le),Se.convert(Ae),0);const Ke=V!==null?ge.get(V).__webglFramebuffer:null;_e.bindFramebuffer(M.FRAMEBUFFER,Ke);const it=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await qa(M,it,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,He),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,$),M.deleteBuffer(He),M.deleteSync(it),$}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(m,w=null,N=0){const O=Math.pow(2,-N),D=Math.floor(m.image.width*O),$=Math.floor(m.image.height*O),oe=w!==null?w.x:0,de=w!==null?w.y:0;Oe.setTexture2D(m,0),M.copyTexSubImage2D(M.TEXTURE_2D,N,0,0,oe,de,D,$),_e.unbindTexture()};const Wa=M.createFramebuffer(),Xa=M.createFramebuffer();this.copyTextureToTexture=function(m,w,N=null,O=null,D=0,$=null){$===null&&(D!==0?(fi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),$=D,D=0):$=0);let oe,de,le,Ce,Le,Ae,He,Ke,it;const $e=m.isCompressedTexture?m.mipmaps[$]:m.image;if(N!==null)oe=N.max.x-N.min.x,de=N.max.y-N.min.y,le=N.isBox3?N.max.z-N.min.z:1,Ce=N.min.x,Le=N.min.y,Ae=N.isBox3?N.min.z:0;else{const Tt=Math.pow(2,-D);oe=Math.floor($e.width*Tt),de=Math.floor($e.height*Tt),m.isDataArrayTexture?le=$e.depth:m.isData3DTexture?le=Math.floor($e.depth*Tt):le=1,Ce=0,Le=0,Ae=0}O!==null?(He=O.x,Ke=O.y,it=O.z):(He=0,Ke=0,it=0);const qe=Se.convert(w.format),Re=Se.convert(w.type);let tt;w.isData3DTexture?(Oe.setTexture3D(w,0),tt=M.TEXTURE_3D):w.isDataArrayTexture||w.isCompressedArrayTexture?(Oe.setTexture2DArray(w,0),tt=M.TEXTURE_2D_ARRAY):(Oe.setTexture2D(w,0),tt=M.TEXTURE_2D),M.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,w.flipY),M.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),M.pixelStorei(M.UNPACK_ALIGNMENT,w.unpackAlignment);const ze=M.getParameter(M.UNPACK_ROW_LENGTH),_t=M.getParameter(M.UNPACK_IMAGE_HEIGHT),nn=M.getParameter(M.UNPACK_SKIP_PIXELS),gt=M.getParameter(M.UNPACK_SKIP_ROWS),gn=M.getParameter(M.UNPACK_SKIP_IMAGES);M.pixelStorei(M.UNPACK_ROW_LENGTH,$e.width),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,$e.height),M.pixelStorei(M.UNPACK_SKIP_PIXELS,Ce),M.pixelStorei(M.UNPACK_SKIP_ROWS,Le),M.pixelStorei(M.UNPACK_SKIP_IMAGES,Ae);const nt=m.isDataArrayTexture||m.isData3DTexture,St=w.isDataArrayTexture||w.isData3DTexture;if(m.isDepthTexture){const Tt=ge.get(m),ut=ge.get(w),dt=ge.get(Tt.__renderTarget),Yn=ge.get(ut.__renderTarget);_e.bindFramebuffer(M.READ_FRAMEBUFFER,dt.__webglFramebuffer),_e.bindFramebuffer(M.DRAW_FRAMEBUFFER,Yn.__webglFramebuffer);for(let Gt=0;Gt<le;Gt++)nt&&(M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,ge.get(m).__webglTexture,D,Ae+Gt),M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,ge.get(w).__webglTexture,$,it+Gt)),M.blitFramebuffer(Ce,Le,oe,de,He,Ke,oe,de,M.DEPTH_BUFFER_BIT,M.NEAREST);_e.bindFramebuffer(M.READ_FRAMEBUFFER,null),_e.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(D!==0||m.isRenderTargetTexture||ge.has(m)){const Tt=ge.get(m),ut=ge.get(w);_e.bindFramebuffer(M.READ_FRAMEBUFFER,Wa),_e.bindFramebuffer(M.DRAW_FRAMEBUFFER,Xa);for(let dt=0;dt<le;dt++)nt?M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,Tt.__webglTexture,D,Ae+dt):M.framebufferTexture2D(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,Tt.__webglTexture,D),St?M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,ut.__webglTexture,$,it+dt):M.framebufferTexture2D(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,ut.__webglTexture,$),D!==0?M.blitFramebuffer(Ce,Le,oe,de,He,Ke,oe,de,M.COLOR_BUFFER_BIT,M.NEAREST):St?M.copyTexSubImage3D(tt,$,He,Ke,it+dt,Ce,Le,oe,de):M.copyTexSubImage2D(tt,$,He,Ke,Ce,Le,oe,de);_e.bindFramebuffer(M.READ_FRAMEBUFFER,null),_e.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else St?m.isDataTexture||m.isData3DTexture?M.texSubImage3D(tt,$,He,Ke,it,oe,de,le,qe,Re,$e.data):w.isCompressedArrayTexture?M.compressedTexSubImage3D(tt,$,He,Ke,it,oe,de,le,qe,$e.data):M.texSubImage3D(tt,$,He,Ke,it,oe,de,le,qe,Re,$e):m.isDataTexture?M.texSubImage2D(M.TEXTURE_2D,$,He,Ke,oe,de,qe,Re,$e.data):m.isCompressedTexture?M.compressedTexSubImage2D(M.TEXTURE_2D,$,He,Ke,$e.width,$e.height,qe,$e.data):M.texSubImage2D(M.TEXTURE_2D,$,He,Ke,oe,de,qe,Re,$e);M.pixelStorei(M.UNPACK_ROW_LENGTH,ze),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,_t),M.pixelStorei(M.UNPACK_SKIP_PIXELS,nn),M.pixelStorei(M.UNPACK_SKIP_ROWS,gt),M.pixelStorei(M.UNPACK_SKIP_IMAGES,gn),$===0&&w.generateMipmaps&&M.generateMipmap(tt),_e.unbindTexture()},this.initRenderTarget=function(m){ge.get(m).__webglFramebuffer===void 0&&Oe.setupRenderTarget(m)},this.initTexture=function(m){m.isCubeTexture?Oe.setTextureCube(m,0):m.isData3DTexture?Oe.setTexture3D(m,0):m.isDataArrayTexture||m.isCompressedArrayTexture?Oe.setTexture2DArray(m,0):Oe.setTexture2D(m,0),_e.unbindTexture()},this.resetState=function(){P=0,I=0,V=null,_e.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(n),t.unpackColorSpace=rt._getUnpackColorSpace()}}function $r(e,n){if(n===os)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(n===Ti||n===Ra){let t=e.getIndex();if(t===null){const o=[],s=e.getAttribute("position");if(s!==void 0){for(let l=0;l<s.count;l++)o.push(l);e.setIndex(o),t=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}const i=t.count-2,r=[];if(n===Ti)for(let o=1;o<=i;o++)r.push(t.getX(0)),r.push(t.getX(o)),r.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(r.push(t.getX(o)),r.push(t.getX(o+1)),r.push(t.getX(o+2))):(r.push(t.getX(o+2)),r.push(t.getX(o+1)),r.push(t.getX(o)));r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const a=e.clone();return a.setIndex(r),a.clearGroups(),a}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",n),e}class gd extends ss{constructor(n){super(n),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Md(t)}),this.register(function(t){return new xd(t)}),this.register(function(t){return new yd(t)}),this.register(function(t){return new Ud(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new bd(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new Pd(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new Nd(t)}),this.register(function(t){return new Od(t)})}load(n,t,i,r){const a=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const f=Mn.extractUrlBase(n);o=Mn.resolveURL(f,this.path)}else o=Mn.extractUrlBase(n);this.manager.itemStart(n);const s=function(f){r?r(f):console.error(f),a.manager.itemError(n),a.manager.itemEnd(n)},l=new ba(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(n,function(f){try{a.parse(f,o,function(h){t(h),a.manager.itemEnd(n)},s)}catch(h){s(h)}},i,s)}setDRACOLoader(n){return this.dracoLoader=n,this}setKTX2Loader(n){return this.ktx2Loader=n,this}setMeshoptDecoder(n){return this.meshoptDecoder=n,this}register(n){return this.pluginCallbacks.indexOf(n)===-1&&this.pluginCallbacks.push(n),this}unregister(n){return this.pluginCallbacks.indexOf(n)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(n),1),this}parse(n,t,i,r){let a;const o={},s={},l=new TextDecoder;if(typeof n=="string")a=JSON.parse(n);else if(n instanceof ArrayBuffer)if(l.decode(new Uint8Array(n,0,4))===Na){try{o[Be.KHR_BINARY_GLTF]=new Fd(n)}catch(p){r&&r(p);return}a=JSON.parse(o[Be.KHR_BINARY_GLTF].content)}else a=JSON.parse(l.decode(n));else a=n;if(a.asset===void 0||a.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const f=new Zd(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});f.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const p=this.pluginCallbacks[h](f);p.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),s[p.name]=p,o[p.name]=!0}if(a.extensionsUsed)for(let h=0;h<a.extensionsUsed.length;++h){const p=a.extensionsUsed[h],_=a.extensionsRequired||[];switch(p){case Be.KHR_MATERIALS_UNLIT:o[p]=new Sd;break;case Be.KHR_DRACO_MESH_COMPRESSION:o[p]=new Bd(a,this.dracoLoader);break;case Be.KHR_TEXTURE_TRANSFORM:o[p]=new Hd;break;case Be.KHR_MESH_QUANTIZATION:o[p]=new Gd;break;default:_.indexOf(p)>=0&&s[p]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+p+'".')}}f.setExtensions(o),f.setPlugins(s),f.parse(i,r)}parseAsync(n,t){const i=this;return new Promise(function(r,a){i.parse(n,t,r,a)})}}function vd(){let e={};return{get:function(n){return e[n]},add:function(n,t){e[n]=t},remove:function(n){delete e[n]},removeAll:function(){e={}}}}const Be={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Ed{constructor(n){this.parser=n,this.name=Be.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const n=this.parser,t=this.parser.json.nodes||[];for(let i=0,r=t.length;i<r;i++){const a=t[i];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&n._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(n){const t=this.parser,i="light:"+n;let r=t.cache.get(i);if(r)return r;const a=t.json,l=((a.extensions&&a.extensions[this.name]||{}).lights||[])[n];let f;const h=new Ge(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Et);const p=l.range!==void 0?l.range:0;switch(l.type){case"directional":f=new Mi(h),f.target.position.set(0,0,-1),f.add(f.target);break;case"point":f=new ls(h),f.distance=p;break;case"spot":f=new cs(h),f.distance=p,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,f.angle=l.spot.outerConeAngle,f.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,f.target.position.set(0,0,-1),f.add(f.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return f.position.set(0,0,0),Pt(f,l),l.intensity!==void 0&&(f.intensity=l.intensity),f.name=t.createUniqueName(l.name||"light_"+n),r=Promise.resolve(f),t.cache.add(i,r),r}getDependency(n,t){if(n==="light")return this._loadLight(t)}createNodeAttachment(n){const t=this,i=this.parser,a=i.json.nodes[n],s=(a.extensions&&a.extensions[this.name]||{}).light;return s===void 0?null:this._loadLight(s).then(function(l){return i._getNodeRef(t.cache,s,l)})}}class Sd{constructor(){this.name=Be.KHR_MATERIALS_UNLIT}getMaterialType(){return qt}extendParams(n,t,i){const r=[];n.color=new Ge(1,1,1),n.opacity=1;const a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){const o=a.baseColorFactor;n.color.setRGB(o[0],o[1],o[2],Et),n.opacity=o[3]}a.baseColorTexture!==void 0&&r.push(i.assignTexture(n,"map",a.baseColorTexture,Jt))}return Promise.all(r)}}class Td{constructor(n){this.parser=n,this.name=Be.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(n,t){const r=this.parser.json.materials[n];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const a=r.extensions[this.name].emissiveStrength;return a!==void 0&&(t.emissiveIntensity=a),Promise.resolve()}}class Md{constructor(n){this.parser=n,this.name=Be.KHR_MATERIALS_CLEARCOAT}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Dt}extendMaterialParams(n,t){const i=this.parser,r=i.json.materials[n];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const a=[],o=r.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&a.push(i.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&a.push(i.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(a.push(i.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const s=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new je(s,s)}return Promise.all(a)}}class xd{constructor(n){this.parser=n,this.name=Be.KHR_MATERIALS_DISPERSION}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Dt}extendMaterialParams(n,t){const r=this.parser.json.materials[n];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const a=r.extensions[this.name];return t.dispersion=a.dispersion!==void 0?a.dispersion:0,Promise.resolve()}}class Ad{constructor(n){this.parser=n,this.name=Be.KHR_MATERIALS_IRIDESCENCE}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Dt}extendMaterialParams(n,t){const i=this.parser,r=i.json.materials[n];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const a=[],o=r.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&a.push(i.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&a.push(i.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(a)}}class Rd{constructor(n){this.parser=n,this.name=Be.KHR_MATERIALS_SHEEN}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Dt}extendMaterialParams(n,t){const i=this.parser,r=i.json.materials[n];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const a=[];t.sheenColor=new Ge(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=r.extensions[this.name];if(o.sheenColorFactor!==void 0){const s=o.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],Et)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&a.push(i.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Jt)),o.sheenRoughnessTexture!==void 0&&a.push(i.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(a)}}class bd{constructor(n){this.parser=n,this.name=Be.KHR_MATERIALS_TRANSMISSION}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Dt}extendMaterialParams(n,t){const i=this.parser,r=i.json.materials[n];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const a=[],o=r.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&a.push(i.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(a)}}class Cd{constructor(n){this.parser=n,this.name=Be.KHR_MATERIALS_VOLUME}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Dt}extendMaterialParams(n,t){const i=this.parser,r=i.json.materials[n];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const a=[],o=r.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&a.push(i.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const s=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ge().setRGB(s[0],s[1],s[2],Et),Promise.all(a)}}class Pd{constructor(n){this.parser=n,this.name=Be.KHR_MATERIALS_IOR}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Dt}extendMaterialParams(n,t){const r=this.parser.json.materials[n];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const a=r.extensions[this.name];return t.ior=a.ior!==void 0?a.ior:1.5,Promise.resolve()}}class wd{constructor(n){this.parser=n,this.name=Be.KHR_MATERIALS_SPECULAR}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Dt}extendMaterialParams(n,t){const i=this.parser,r=i.json.materials[n];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const a=[],o=r.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&a.push(i.assignTexture(t,"specularIntensityMap",o.specularTexture));const s=o.specularColorFactor||[1,1,1];return t.specularColor=new Ge().setRGB(s[0],s[1],s[2],Et),o.specularColorTexture!==void 0&&a.push(i.assignTexture(t,"specularColorMap",o.specularColorTexture,Jt)),Promise.all(a)}}class Ld{constructor(n){this.parser=n,this.name=Be.EXT_MATERIALS_BUMP}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Dt}extendMaterialParams(n,t){const i=this.parser,r=i.json.materials[n];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const a=[],o=r.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&a.push(i.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(a)}}class Dd{constructor(n){this.parser=n,this.name=Be.KHR_MATERIALS_ANISOTROPY}getMaterialType(n){const i=this.parser.json.materials[n];return!i.extensions||!i.extensions[this.name]?null:Dt}extendMaterialParams(n,t){const i=this.parser,r=i.json.materials[n];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const a=[],o=r.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&a.push(i.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(a)}}class yd{constructor(n){this.parser=n,this.name=Be.KHR_TEXTURE_BASISU}loadTexture(n){const t=this.parser,i=t.json,r=i.textures[n];if(!r.extensions||!r.extensions[this.name])return null;const a=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(n,a.source,o)}}class Ud{constructor(n){this.parser=n,this.name=Be.EXT_TEXTURE_WEBP}loadTexture(n){const t=this.name,i=this.parser,r=i.json,a=r.textures[n];if(!a.extensions||!a.extensions[t])return null;const o=a.extensions[t],s=r.images[o.source];let l=i.textureLoader;if(s.uri){const f=i.options.manager.getHandler(s.uri);f!==null&&(l=f)}return i.loadTextureImage(n,o.source,l)}}class Id{constructor(n){this.parser=n,this.name=Be.EXT_TEXTURE_AVIF}loadTexture(n){const t=this.name,i=this.parser,r=i.json,a=r.textures[n];if(!a.extensions||!a.extensions[t])return null;const o=a.extensions[t],s=r.images[o.source];let l=i.textureLoader;if(s.uri){const f=i.options.manager.getHandler(s.uri);f!==null&&(l=f)}return i.loadTextureImage(n,o.source,l)}}class Nd{constructor(n){this.name=Be.EXT_MESHOPT_COMPRESSION,this.parser=n}loadBufferView(n){const t=this.parser.json,i=t.bufferViews[n];if(i.extensions&&i.extensions[this.name]){const r=i.extensions[this.name],a=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(s){const l=r.byteOffset||0,f=r.byteLength||0,h=r.count,p=r.byteStride,_=new Uint8Array(s,l,f);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,p,_,r.mode,r.filter).then(function(g){return g.buffer}):o.ready.then(function(){const g=new ArrayBuffer(h*p);return o.decodeGltfBuffer(new Uint8Array(g),h,p,_,r.mode,r.filter),g})})}else return null}}class Od{constructor(n){this.name=Be.EXT_MESH_GPU_INSTANCING,this.parser=n}createNodeMesh(n){const t=this.parser.json,i=t.nodes[n];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const r=t.meshes[i.mesh];for(const f of r.primitives)if(f.mode!==xt.TRIANGLES&&f.mode!==xt.TRIANGLE_STRIP&&f.mode!==xt.TRIANGLE_FAN&&f.mode!==void 0)return null;const o=i.extensions[this.name].attributes,s=[],l={};for(const f in o)s.push(this.parser.getDependency("accessor",o[f]).then(h=>(l[f]=h,l[f])));return s.length<1?null:(s.push(this.parser.createNodeMesh(n)),Promise.all(s).then(f=>{const h=f.pop(),p=h.isGroup?h.children:[h],_=f[0].count,g=[];for(const R of p){const A=new Ot,u=new De,c=new kn,C=new De(1,1,1),x=new xi(R.geometry,R.material,_);for(let T=0;T<_;T++)l.TRANSLATION&&u.fromBufferAttribute(l.TRANSLATION,T),l.ROTATION&&c.fromBufferAttribute(l.ROTATION,T),l.SCALE&&C.fromBufferAttribute(l.SCALE,T),x.setMatrixAt(T,A.compose(u,c,C));for(const T in l)if(T==="_COLOR_0"){const U=l[T];x.instanceColor=new fs(U.array,U.itemSize,U.normalized)}else T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"&&R.geometry.setAttribute(T,l[T]);Di.prototype.copy.call(x,R),this.parser.assignFinalMaterial(x),g.push(x)}return h.isGroup?(h.clear(),h.add(...g),h):g[0]}))}}const Na="glTF",En=12,Qr={JSON:1313821514,BIN:5130562};class Fd{constructor(n){this.name=Be.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(n,0,En),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(n.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Na)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const r=this.header.length-En,a=new DataView(n,En);let o=0;for(;o<r;){const s=a.getUint32(o,!0);o+=4;const l=a.getUint32(o,!0);if(o+=4,l===Qr.JSON){const f=new Uint8Array(n,En+o,s);this.content=i.decode(f)}else if(l===Qr.BIN){const f=En+o;this.body=n.slice(f,f+s)}o+=s}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Bd{constructor(n,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Be.KHR_DRACO_MESH_COMPRESSION,this.json=n,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(n,t){const i=this.json,r=this.dracoLoader,a=n.extensions[this.name].bufferView,o=n.extensions[this.name].attributes,s={},l={},f={};for(const h in o){const p=Ri[h]||h.toLowerCase();s[p]=o[h]}for(const h in n.attributes){const p=Ri[h]||h.toLowerCase();if(o[h]!==void 0){const _=i.accessors[n.attributes[h]],g=fn[_.componentType];f[p]=g.name,l[p]=_.normalized===!0}}return t.getDependency("bufferView",a).then(function(h){return new Promise(function(p,_){r.decodeDracoFile(h,function(g){for(const R in g.attributes){const A=g.attributes[R],u=l[R];u!==void 0&&(A.normalized=u)}p(g)},s,f,Et,_)})})}}class Hd{constructor(){this.name=Be.KHR_TEXTURE_TRANSFORM}extendTexture(n,t){return(t.texCoord===void 0||t.texCoord===n.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(n=n.clone(),t.texCoord!==void 0&&(n.channel=t.texCoord),t.offset!==void 0&&n.offset.fromArray(t.offset),t.rotation!==void 0&&(n.rotation=t.rotation),t.scale!==void 0&&n.repeat.fromArray(t.scale),n.needsUpdate=!0),n}}class Gd{constructor(){this.name=Be.KHR_MESH_QUANTIZATION}}class Oa extends bs{constructor(n,t,i,r){super(n,t,i,r)}copySampleValue_(n){const t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=n*r*3+r;for(let o=0;o!==r;o++)t[o]=i[a+o];return t}interpolate_(n,t,i,r){const a=this.resultBuffer,o=this.sampleValues,s=this.valueSize,l=s*2,f=s*3,h=r-t,p=(i-t)/h,_=p*p,g=_*p,R=n*f,A=R-f,u=-2*g+3*_,c=g-_,C=1-u,x=c-_+p;for(let T=0;T!==s;T++){const U=o[A+T+s],P=o[A+T+l]*h,I=o[R+T+s],V=o[R+T]*h;a[T]=C*U+x*P+u*I+c*V}return a}}const Vd=new kn;class kd extends Oa{interpolate_(n,t,i,r){const a=super.interpolate_(n,t,i,r);return Vd.fromArray(a).normalize().toArray(a),a}}const xt={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},fn={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Jr={9728:Zt,9729:Nt,9984:ca,9985:Nn,9986:Sn,9987:Kt},ea={33071:sa,33648:oa,10497:hn},oi={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ri={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ft={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},zd={CUBICSPLINE:void 0,LINEAR:Ca,STEP:As},si={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Wd(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new cn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:pn})),e.DefaultMaterial}function zt(e,n,t){for(const i in t.extensions)e[i]===void 0&&(n.userData.gltfExtensions=n.userData.gltfExtensions||{},n.userData.gltfExtensions[i]=t.extensions[i])}function Pt(e,n){n.extras!==void 0&&(typeof n.extras=="object"?Object.assign(e.userData,n.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+n.extras))}function Xd(e,n,t){let i=!1,r=!1,a=!1;for(let f=0,h=n.length;f<h;f++){const p=n[f];if(p.POSITION!==void 0&&(i=!0),p.NORMAL!==void 0&&(r=!0),p.COLOR_0!==void 0&&(a=!0),i&&r&&a)break}if(!i&&!r&&!a)return Promise.resolve(e);const o=[],s=[],l=[];for(let f=0,h=n.length;f<h;f++){const p=n[f];if(i){const _=p.POSITION!==void 0?t.getDependency("accessor",p.POSITION):e.attributes.position;o.push(_)}if(r){const _=p.NORMAL!==void 0?t.getDependency("accessor",p.NORMAL):e.attributes.normal;s.push(_)}if(a){const _=p.COLOR_0!==void 0?t.getDependency("accessor",p.COLOR_0):e.attributes.color;l.push(_)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(l)]).then(function(f){const h=f[0],p=f[1],_=f[2];return i&&(e.morphAttributes.position=h),r&&(e.morphAttributes.normal=p),a&&(e.morphAttributes.color=_),e.morphTargetsRelative=!0,e})}function Kd(e,n){if(e.updateMorphTargets(),n.weights!==void 0)for(let t=0,i=n.weights.length;t<i;t++)e.morphTargetInfluences[t]=n.weights[t];if(n.extras&&Array.isArray(n.extras.targetNames)){const t=n.extras.targetNames;if(e.morphTargetInfluences.length===t.length){e.morphTargetDictionary={};for(let i=0,r=t.length;i<r;i++)e.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Yd(e){let n;const t=e.extensions&&e.extensions[Be.KHR_DRACO_MESH_COMPRESSION];if(t?n="draco:"+t.bufferView+":"+t.indices+":"+ci(t.attributes):n=e.indices+":"+ci(e.attributes)+":"+e.mode,e.targets!==void 0)for(let i=0,r=e.targets.length;i<r;i++)n+=":"+ci(e.targets[i]);return n}function ci(e){let n="";const t=Object.keys(e).sort();for(let i=0,r=t.length;i<r;i++)n+=t[i]+":"+e[t[i]]+";";return n}function bi(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function qd(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?"image/jpeg":e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?"image/webp":e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const jd=new Ot;class Zd{constructor(n={},t={}){this.json=n,this.extensions={},this.plugins={},this.options=t,this.cache=new vd,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,r=-1,a=!1,o=-1;if(typeof navigator<"u"){const s=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(s)===!0;const l=s.match(/Version\/(\d+)/);r=i&&l?parseInt(l[1],10):-1,a=s.indexOf("Firefox")>-1,o=a?s.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&r<17||a&&o<98?this.textureLoader=new yi(this.options.manager):this.textureLoader=new us(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ba(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(n){this.extensions=n}setPlugins(n){this.plugins=n}parse(n,t){const i=this,r=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){const s={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:i,userData:{}};return zt(a,s,r),Pt(s,r),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(s)})).then(function(){for(const l of s.scenes)l.updateMatrixWorld();n(s)})}).catch(t)}_markDefs(){const n=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let r=0,a=t.length;r<a;r++){const o=t[r].joints;for(let s=0,l=o.length;s<l;s++)n[o[s]].isBone=!0}for(let r=0,a=n.length;r<a;r++){const o=n[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(n,t){t!==void 0&&(n.refs[t]===void 0&&(n.refs[t]=n.uses[t]=0),n.refs[t]++)}_getNodeRef(n,t,i){if(n.refs[t]<=1)return i;const r=i.clone(),a=(o,s)=>{const l=this.associations.get(o);l!=null&&this.associations.set(s,l);for(const[f,h]of o.children.entries())a(h,s.children[f])};return a(i,r),r.name+="_instance_"+n.uses[t]++,r}_invokeOne(n){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const r=n(t[i]);if(r)return r}return null}_invokeAll(n){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let r=0;r<t.length;r++){const a=n(t[r]);a&&i.push(a)}return i}getDependency(n,t){const i=n+":"+t;let r=this.cache.get(i);if(!r){switch(n){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":r=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(n,t)}),!r)throw new Error("Unknown type: "+n);break}this.cache.add(i,r)}return r}getDependencies(n){let t=this.cache.get(n);if(!t){const i=this,r=this.json[n+(n==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(a,o){return i.getDependency(n,o)})),this.cache.add(n,t)}return t}loadBuffer(n){const t=this.json.buffers[n],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&n===0)return Promise.resolve(this.extensions[Be.KHR_BINARY_GLTF].body);const r=this.options;return new Promise(function(a,o){i.load(Mn.resolveURL(t.uri,r.path),a,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(n){const t=this.json.bufferViews[n];return this.getDependency("buffer",t.buffer).then(function(i){const r=t.byteLength||0,a=t.byteOffset||0;return i.slice(a,a+r)})}loadAccessor(n){const t=this,i=this.json,r=this.json.accessors[n];if(r.bufferView===void 0&&r.sparse===void 0){const o=oi[r.type],s=fn[r.componentType],l=r.normalized===!0,f=new s(r.count*o);return Promise.resolve(new $t(f,o,l))}const a=[];return r.bufferView!==void 0?a.push(this.getDependency("bufferView",r.bufferView)):a.push(null),r.sparse!==void 0&&(a.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(a).then(function(o){const s=o[0],l=oi[r.type],f=fn[r.componentType],h=f.BYTES_PER_ELEMENT,p=h*l,_=r.byteOffset||0,g=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,R=r.normalized===!0;let A,u;if(g&&g!==p){const c=Math.floor(_/g),C="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+c+":"+r.count;let x=t.cache.get(C);x||(A=new f(s,c*g,r.count*g/h),x=new ds(A,g/h),t.cache.add(C,x)),u=new Rs(x,l,_%g/h,R)}else s===null?A=new f(r.count*l):A=new f(s,_,r.count*l),u=new $t(A,l,R);if(r.sparse!==void 0){const c=oi.SCALAR,C=fn[r.sparse.indices.componentType],x=r.sparse.indices.byteOffset||0,T=r.sparse.values.byteOffset||0,U=new C(o[1],x,r.sparse.count*c),P=new f(o[2],T,r.sparse.count*l);s!==null&&(u=new $t(u.array.slice(),u.itemSize,u.normalized)),u.normalized=!1;for(let I=0,V=U.length;I<V;I++){const E=U[I];if(u.setX(E,P[I*l]),l>=2&&u.setY(E,P[I*l+1]),l>=3&&u.setZ(E,P[I*l+2]),l>=4&&u.setW(E,P[I*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}u.normalized=R}return u})}loadTexture(n){const t=this.json,i=this.options,a=t.textures[n].source,o=t.images[a];let s=this.textureLoader;if(o.uri){const l=i.manager.getHandler(o.uri);l!==null&&(s=l)}return this.loadTextureImage(n,a,s)}loadTextureImage(n,t,i){const r=this,a=this.json,o=a.textures[n],s=a.images[t],l=(s.uri||s.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const f=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=o.name||s.name||"",h.name===""&&typeof s.uri=="string"&&s.uri.startsWith("data:image/")===!1&&(h.name=s.uri);const _=(a.samplers||{})[o.sampler]||{};return h.magFilter=Jr[_.magFilter]||Nt,h.minFilter=Jr[_.minFilter]||Kt,h.wrapS=ea[_.wrapS]||hn,h.wrapT=ea[_.wrapT]||hn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Zt&&h.minFilter!==Nt,r.associations.set(h,{textures:n}),h}).catch(function(){return null});return this.textureCache[l]=f,f}loadImageSource(n,t){const i=this,r=this.json,a=this.options;if(this.sourceCache[n]!==void 0)return this.sourceCache[n].then(p=>p.clone());const o=r.images[n],s=self.URL||self.webkitURL;let l=o.uri||"",f=!1;if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(p){f=!0;const _=new Blob([p],{type:o.mimeType});return l=s.createObjectURL(_),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+n+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(p){return new Promise(function(_,g){let R=_;t.isImageBitmapLoader===!0&&(R=function(A){const u=new Si(A);u.needsUpdate=!0,_(u)}),t.load(Mn.resolveURL(p,a.path),R,void 0,g)})}).then(function(p){return f===!0&&s.revokeObjectURL(l),Pt(p,o),p.userData.mimeType=o.mimeType||qd(o.uri),p}).catch(function(p){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),p});return this.sourceCache[n]=h,h}assignTexture(n,t,i,r){const a=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),a.extensions[Be.KHR_TEXTURE_TRANSFORM]){const s=i.extensions!==void 0?i.extensions[Be.KHR_TEXTURE_TRANSFORM]:void 0;if(s){const l=a.associations.get(o);o=a.extensions[Be.KHR_TEXTURE_TRANSFORM].extendTexture(o,s),a.associations.set(o,l)}}return r!==void 0&&(o.colorSpace=r),n[t]=o,o})}assignFinalMaterial(n){const t=n.geometry;let i=n.material;const r=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(n.isPoints){const s="PointsMaterial:"+i.uuid;let l=this.cache.get(s);l||(l=new ps,Jn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(s,l)),i=l}else if(n.isLine){const s="LineBasicMaterial:"+i.uuid;let l=this.cache.get(s);l||(l=new hs,Jn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(s,l)),i=l}if(r||a||o){let s="ClonedMaterial:"+i.uuid+":";r&&(s+="derivative-tangents:"),a&&(s+="vertex-colors:"),o&&(s+="flat-shading:");let l=this.cache.get(s);l||(l=i.clone(),a&&(l.vertexColors=!0),o&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(s,l),this.associations.set(l,this.associations.get(i))),i=l}n.material=i}getMaterialType(){return cn}loadMaterial(n){const t=this,i=this.json,r=this.extensions,a=i.materials[n];let o;const s={},l=a.extensions||{},f=[];if(l[Be.KHR_MATERIALS_UNLIT]){const p=r[Be.KHR_MATERIALS_UNLIT];o=p.getMaterialType(),f.push(p.extendParams(s,a,t))}else{const p=a.pbrMetallicRoughness||{};if(s.color=new Ge(1,1,1),s.opacity=1,Array.isArray(p.baseColorFactor)){const _=p.baseColorFactor;s.color.setRGB(_[0],_[1],_[2],Et),s.opacity=_[3]}p.baseColorTexture!==void 0&&f.push(t.assignTexture(s,"map",p.baseColorTexture,Jt)),s.metalness=p.metallicFactor!==void 0?p.metallicFactor:1,s.roughness=p.roughnessFactor!==void 0?p.roughnessFactor:1,p.metallicRoughnessTexture!==void 0&&(f.push(t.assignTexture(s,"metalnessMap",p.metallicRoughnessTexture)),f.push(t.assignTexture(s,"roughnessMap",p.metallicRoughnessTexture))),o=this._invokeOne(function(_){return _.getMaterialType&&_.getMaterialType(n)}),f.push(Promise.all(this._invokeAll(function(_){return _.extendMaterialParams&&_.extendMaterialParams(n,s)})))}a.doubleSided===!0&&(s.side=Lt);const h=a.alphaMode||si.OPAQUE;if(h===si.BLEND?(s.transparent=!0,s.depthWrite=!1):(s.transparent=!1,h===si.MASK&&(s.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&o!==qt&&(f.push(t.assignTexture(s,"normalMap",a.normalTexture)),s.normalScale=new je(1,1),a.normalTexture.scale!==void 0)){const p=a.normalTexture.scale;s.normalScale.set(p,p)}if(a.occlusionTexture!==void 0&&o!==qt&&(f.push(t.assignTexture(s,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(s.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&o!==qt){const p=a.emissiveFactor;s.emissive=new Ge().setRGB(p[0],p[1],p[2],Et)}return a.emissiveTexture!==void 0&&o!==qt&&f.push(t.assignTexture(s,"emissiveMap",a.emissiveTexture,Jt)),Promise.all(f).then(function(){const p=new o(s);return a.name&&(p.name=a.name),Pt(p,a),t.associations.set(p,{materials:n}),a.extensions&&zt(r,p,a),p})}createUniqueName(n){const t=ms.sanitizeNodeName(n||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(n){const t=this,i=this.extensions,r=this.primitiveCache;function a(s){return i[Be.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(s,t).then(function(l){return ta(l,s,t)})}const o=[];for(let s=0,l=n.length;s<l;s++){const f=n[s],h=Yd(f),p=r[h];if(p)o.push(p.promise);else{let _;f.extensions&&f.extensions[Be.KHR_DRACO_MESH_COMPRESSION]?_=a(f):_=ta(new Pi,f,t),r[h]={primitive:f,promise:_},o.push(_)}}return Promise.all(o)}loadMesh(n){const t=this,i=this.json,r=this.extensions,a=i.meshes[n],o=a.primitives,s=[];for(let l=0,f=o.length;l<f;l++){const h=o[l].material===void 0?Wd(this.cache):this.getDependency("material",o[l].material);s.push(h)}return s.push(t.loadGeometries(o)),Promise.all(s).then(function(l){const f=l.slice(0,l.length-1),h=l[l.length-1],p=[];for(let g=0,R=h.length;g<R;g++){const A=h[g],u=o[g];let c;const C=f[g];if(u.mode===xt.TRIANGLES||u.mode===xt.TRIANGLE_STRIP||u.mode===xt.TRIANGLE_FAN||u.mode===void 0)c=a.isSkinnedMesh===!0?new _s(A,C):new At(A,C),c.isSkinnedMesh===!0&&c.normalizeSkinWeights(),u.mode===xt.TRIANGLE_STRIP?c.geometry=$r(c.geometry,Ra):u.mode===xt.TRIANGLE_FAN&&(c.geometry=$r(c.geometry,Ti));else if(u.mode===xt.LINES)c=new gs(A,C);else if(u.mode===xt.LINE_STRIP)c=new vs(A,C);else if(u.mode===xt.LINE_LOOP)c=new Es(A,C);else if(u.mode===xt.POINTS)c=new Ss(A,C);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+u.mode);Object.keys(c.geometry.morphAttributes).length>0&&Kd(c,a),c.name=t.createUniqueName(a.name||"mesh_"+n),Pt(c,a),u.extensions&&zt(r,c,u),t.assignFinalMaterial(c),p.push(c)}for(let g=0,R=p.length;g<R;g++)t.associations.set(p[g],{meshes:n,primitives:g});if(p.length===1)return a.extensions&&zt(r,p[0],a),p[0];const _=new xn;a.extensions&&zt(r,_,a),t.associations.set(_,{meshes:n});for(let g=0,R=p.length;g<R;g++)_.add(p[g]);return _})}loadCamera(n){let t;const i=this.json.cameras[n],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new jt(Mt.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(t=new xa(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Pt(t,i),Promise.resolve(t)}loadSkin(n){const t=this.json.skins[n],i=[];for(let r=0,a=t.joints.length;r<a;r++)i.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){const a=r.pop(),o=r,s=[],l=[];for(let f=0,h=o.length;f<h;f++){const p=o[f];if(p){s.push(p);const _=new Ot;a!==null&&_.fromArray(a.array,f*16),l.push(_)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[f])}return new Ts(s,l)})}loadAnimation(n){const t=this.json,i=this,r=t.animations[n],a=r.name?r.name:"animation_"+n,o=[],s=[],l=[],f=[],h=[];for(let p=0,_=r.channels.length;p<_;p++){const g=r.channels[p],R=r.samplers[g.sampler],A=g.target,u=A.node,c=r.parameters!==void 0?r.parameters[R.input]:R.input,C=r.parameters!==void 0?r.parameters[R.output]:R.output;A.node!==void 0&&(o.push(this.getDependency("node",u)),s.push(this.getDependency("accessor",c)),l.push(this.getDependency("accessor",C)),f.push(R),h.push(A))}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(l),Promise.all(f),Promise.all(h)]).then(function(p){const _=p[0],g=p[1],R=p[2],A=p[3],u=p[4],c=[];for(let x=0,T=_.length;x<T;x++){const U=_[x],P=g[x],I=R[x],V=A[x],E=u[x];if(U===void 0)continue;U.updateMatrix&&U.updateMatrix();const v=i._createAnimationTracks(U,P,I,V,E);if(v)for(let L=0;L<v.length;L++)c.push(v[L])}const C=new Ms(a,void 0,c);return Pt(C,r),C})}createNodeMesh(n){const t=this.json,i=this,r=t.nodes[n];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(a){const o=i._getNodeRef(i.meshCache,r.mesh,a);return r.weights!==void 0&&o.traverse(function(s){if(s.isMesh)for(let l=0,f=r.weights.length;l<f;l++)s.morphTargetInfluences[l]=r.weights[l]}),o})}loadNode(n){const t=this.json,i=this,r=t.nodes[n],a=i._loadNodeShallow(n),o=[],s=r.children||[];for(let f=0,h=s.length;f<h;f++)o.push(i.getDependency("node",s[f]));const l=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([a,Promise.all(o),l]).then(function(f){const h=f[0],p=f[1],_=f[2];_!==null&&h.traverse(function(g){g.isSkinnedMesh&&g.bind(_,jd)});for(let g=0,R=p.length;g<R;g++)h.add(p[g]);return h})}_loadNodeShallow(n){const t=this.json,i=this.extensions,r=this;if(this.nodeCache[n]!==void 0)return this.nodeCache[n];const a=t.nodes[n],o=a.name?r.createUniqueName(a.name):"",s=[],l=r._invokeOne(function(f){return f.createNodeMesh&&f.createNodeMesh(n)});return l&&s.push(l),a.camera!==void 0&&s.push(r.getDependency("camera",a.camera).then(function(f){return r._getNodeRef(r.cameraCache,a.camera,f)})),r._invokeAll(function(f){return f.createNodeAttachment&&f.createNodeAttachment(n)}).forEach(function(f){s.push(f)}),this.nodeCache[n]=Promise.all(s).then(function(f){let h;if(a.isBone===!0?h=new xs:f.length>1?h=new xn:f.length===1?h=f[0]:h=new Di,h!==f[0])for(let p=0,_=f.length;p<_;p++)h.add(f[p]);if(a.name&&(h.userData.name=a.name,h.name=o),Pt(h,a),a.extensions&&zt(i,h,a),a.matrix!==void 0){const p=new Ot;p.fromArray(a.matrix),h.applyMatrix4(p)}else a.translation!==void 0&&h.position.fromArray(a.translation),a.rotation!==void 0&&h.quaternion.fromArray(a.rotation),a.scale!==void 0&&h.scale.fromArray(a.scale);if(!r.associations.has(h))r.associations.set(h,{});else if(a.mesh!==void 0&&r.meshCache.refs[a.mesh]>1){const p=r.associations.get(h);r.associations.set(h,{...p})}return r.associations.get(h).nodes=n,h}),this.nodeCache[n]}loadScene(n){const t=this.extensions,i=this.json.scenes[n],r=this,a=new xn;i.name&&(a.name=r.createUniqueName(i.name)),Pt(a,i),i.extensions&&zt(t,a,i);const o=i.nodes||[],s=[];for(let l=0,f=o.length;l<f;l++)s.push(r.getDependency("node",o[l]));return Promise.all(s).then(function(l){for(let h=0,p=l.length;h<p;h++)a.add(l[h]);const f=h=>{const p=new Map;for(const[_,g]of r.associations)(_ instanceof Jn||_ instanceof Si)&&p.set(_,g);return h.traverse(_=>{const g=r.associations.get(_);g!=null&&p.set(_,g)}),p};return r.associations=f(a),a})}_createAnimationTracks(n,t,i,r,a){const o=[],s=n.name?n.name:n.uuid,l=[];Ft[a.path]===Ft.weights?n.traverse(function(_){_.morphTargetInfluences&&l.push(_.name?_.name:_.uuid)}):l.push(s);let f;switch(Ft[a.path]){case Ft.weights:f=Ar;break;case Ft.rotation:f=Rr;break;case Ft.translation:case Ft.scale:f=xr;break;default:switch(i.itemSize){case 1:f=Ar;break;case 2:case 3:default:f=xr;break}break}const h=r.interpolation!==void 0?zd[r.interpolation]:Ca,p=this._getArrayFromAccessor(i);for(let _=0,g=l.length;_<g;_++){const R=new f(l[_]+"."+Ft[a.path],t.array,p,h);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(R),o.push(R)}return o}_getArrayFromAccessor(n){let t=n.array;if(n.normalized){const i=bi(t.constructor),r=new Float32Array(t.length);for(let a=0,o=t.length;a<o;a++)r[a]=t[a]*i;t=r}return t}_createCubicSplineTrackInterpolant(n){n.createInterpolant=function(i){const r=this instanceof Rr?kd:Oa;return new r(this.times,this.values,this.getValueSize()/3,i)},n.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function $d(e,n,t){const i=n.attributes,r=new Pa;if(i.POSITION!==void 0){const s=t.json.accessors[i.POSITION],l=s.min,f=s.max;if(l!==void 0&&f!==void 0){if(r.set(new De(l[0],l[1],l[2]),new De(f[0],f[1],f[2])),s.normalized){const h=bi(fn[s.componentType]);r.min.multiplyScalar(h),r.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const a=n.targets;if(a!==void 0){const s=new De,l=new De;for(let f=0,h=a.length;f<h;f++){const p=a[f];if(p.POSITION!==void 0){const _=t.json.accessors[p.POSITION],g=_.min,R=_.max;if(g!==void 0&&R!==void 0){if(l.setX(Math.max(Math.abs(g[0]),Math.abs(R[0]))),l.setY(Math.max(Math.abs(g[1]),Math.abs(R[1]))),l.setZ(Math.max(Math.abs(g[2]),Math.abs(R[2]))),_.normalized){const A=bi(fn[_.componentType]);l.multiplyScalar(A)}s.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(s)}e.boundingBox=r;const o=new Cs;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,e.boundingSphere=o}function ta(e,n,t){const i=n.attributes,r=[];function a(o,s){return t.getDependency("accessor",o).then(function(l){e.setAttribute(s,l)})}for(const o in i){const s=Ri[o]||o.toLowerCase();s in e.attributes||r.push(a(i[o],s))}if(n.indices!==void 0&&!e.index){const o=t.getDependency("accessor",n.indices).then(function(s){e.setIndex(s)});r.push(o)}return rt.workingColorSpace!==Et&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${rt.workingColorSpace}" not supported.`),Pt(e,n),$d(e,n,t),Promise.all(r).then(function(){return n.targets!==void 0?Xd(e,n.targets,t):e})}const na={type:"change"},Ii={type:"start"},Fa={type:"end"},Un=new ws,ia=new fa,Qd=Math.cos(70*Mt.DEG2RAD),ot=new De,pt=2*Math.PI,Ye={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},li=1e-6;class Jd extends Ps{constructor(n,t=null){super(n,t),this.state=Ye.NONE,this.target=new De,this.cursor=new De,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ln.ROTATE,MIDDLE:ln.DOLLY,RIGHT:ln.PAN},this.touches={ONE:on.ROTATE,TWO:on.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new De,this._lastQuaternion=new kn,this._lastTargetPosition=new De,this._quat=new kn().setFromUnitVectors(n.up,new De(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new An,this._sphericalDelta=new An,this._scale=1,this._panOffset=new De,this._rotateStart=new je,this._rotateEnd=new je,this._rotateDelta=new je,this._panStart=new je,this._panEnd=new je,this._panDelta=new je,this._dollyStart=new je,this._dollyEnd=new je,this._dollyDelta=new je,this._dollyDirection=new De,this._mouse=new je,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=tp.bind(this),this._onPointerDown=ep.bind(this),this._onPointerUp=np.bind(this),this._onContextMenu=lp.bind(this),this._onMouseWheel=ap.bind(this),this._onKeyDown=op.bind(this),this._onTouchStart=sp.bind(this),this._onTouchMove=cp.bind(this),this._onMouseDown=ip.bind(this),this._onMouseMove=rp.bind(this),this._interceptControlDown=fp.bind(this),this._interceptControlUp=up.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(n){super.connect(n),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(n){n.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=n}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(na),this.update(),this.state=Ye.NONE}update(n=null){const t=this.object.position;ot.copy(t).sub(this.target),ot.applyQuaternion(this._quat),this._spherical.setFromVector3(ot),this.autoRotate&&this.state===Ye.NONE&&this._rotateLeft(this._getAutoRotationAngle(n)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=pt:i>Math.PI&&(i-=pt),r<-Math.PI?r+=pt:r>Math.PI&&(r-=pt),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=o!=this._spherical.radius}if(ot.setFromSpherical(this._spherical),ot.applyQuaternion(this._quatInverse),t.copy(this.target).add(ot),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const s=ot.length();o=this._clampDistance(s*this._scale);const l=s-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),a=!!l}else if(this.object.isOrthographicCamera){const s=new De(this._mouse.x,this._mouse.y,0);s.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=l!==this.object.zoom;const f=new De(this._mouse.x,this._mouse.y,0);f.unproject(this.object),this.object.position.sub(f).add(s),this.object.updateMatrixWorld(),o=ot.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Un.origin.copy(this.object.position),Un.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Un.direction))<Qd?this.object.lookAt(this.target):(ia.setFromNormalAndCoplanarPoint(this.object.up,this.target),Un.intersectPlane(ia,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>li||8*(1-this._lastQuaternion.dot(this.object.quaternion))>li||this._lastTargetPosition.distanceToSquared(this.target)>li?(this.dispatchEvent(na),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(n){return n!==null?pt/60*this.autoRotateSpeed*n:pt/60/60*this.autoRotateSpeed}_getZoomScale(n){const t=Math.abs(n*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(n){this._sphericalDelta.theta-=n}_rotateUp(n){this._sphericalDelta.phi-=n}_panLeft(n,t){ot.setFromMatrixColumn(t,0),ot.multiplyScalar(-n),this._panOffset.add(ot)}_panUp(n,t){this.screenSpacePanning===!0?ot.setFromMatrixColumn(t,1):(ot.setFromMatrixColumn(t,0),ot.crossVectors(this.object.up,ot)),ot.multiplyScalar(n),this._panOffset.add(ot)}_pan(n,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;ot.copy(r).sub(this.target);let a=ot.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*n*a/i.clientHeight,this.object.matrix),this._panUp(2*t*a/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(n*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(n){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=n:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(n){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=n:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(n,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),r=n-i.left,a=t-i.top,o=i.width,s=i.height;this._mouse.x=r/o*2-1,this._mouse.y=-(a/s)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(n){return Math.max(this.minDistance,Math.min(this.maxDistance,n))}_handleMouseDownRotate(n){this._rotateStart.set(n.clientX,n.clientY)}_handleMouseDownDolly(n){this._updateZoomParameters(n.clientX,n.clientX),this._dollyStart.set(n.clientX,n.clientY)}_handleMouseDownPan(n){this._panStart.set(n.clientX,n.clientY)}_handleMouseMoveRotate(n){this._rotateEnd.set(n.clientX,n.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(pt*this._rotateDelta.x/t.clientHeight),this._rotateUp(pt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(n){this._dollyEnd.set(n.clientX,n.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(n){this._panEnd.set(n.clientX,n.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(n){this._updateZoomParameters(n.clientX,n.clientY),n.deltaY<0?this._dollyIn(this._getZoomScale(n.deltaY)):n.deltaY>0&&this._dollyOut(this._getZoomScale(n.deltaY)),this.update()}_handleKeyDown(n){let t=!1;switch(n.code){case this.keys.UP:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateUp(pt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateUp(-pt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateLeft(pt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateLeft(-pt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(n.preventDefault(),this.update())}_handleTouchStartRotate(n){if(this._pointers.length===1)this._rotateStart.set(n.pageX,n.pageY);else{const t=this._getSecondPointerPosition(n),i=.5*(n.pageX+t.x),r=.5*(n.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(n){if(this._pointers.length===1)this._panStart.set(n.pageX,n.pageY);else{const t=this._getSecondPointerPosition(n),i=.5*(n.pageX+t.x),r=.5*(n.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(n){const t=this._getSecondPointerPosition(n),i=n.pageX-t.x,r=n.pageY-t.y,a=Math.sqrt(i*i+r*r);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(n){this.enableZoom&&this._handleTouchStartDolly(n),this.enablePan&&this._handleTouchStartPan(n)}_handleTouchStartDollyRotate(n){this.enableZoom&&this._handleTouchStartDolly(n),this.enableRotate&&this._handleTouchStartRotate(n)}_handleTouchMoveRotate(n){if(this._pointers.length==1)this._rotateEnd.set(n.pageX,n.pageY);else{const i=this._getSecondPointerPosition(n),r=.5*(n.pageX+i.x),a=.5*(n.pageY+i.y);this._rotateEnd.set(r,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(pt*this._rotateDelta.x/t.clientHeight),this._rotateUp(pt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(n){if(this._pointers.length===1)this._panEnd.set(n.pageX,n.pageY);else{const t=this._getSecondPointerPosition(n),i=.5*(n.pageX+t.x),r=.5*(n.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(n){const t=this._getSecondPointerPosition(n),i=n.pageX-t.x,r=n.pageY-t.y,a=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(n.pageX+t.x)*.5,s=(n.pageY+t.y)*.5;this._updateZoomParameters(o,s)}_handleTouchMoveDollyPan(n){this.enableZoom&&this._handleTouchMoveDolly(n),this.enablePan&&this._handleTouchMovePan(n)}_handleTouchMoveDollyRotate(n){this.enableZoom&&this._handleTouchMoveDolly(n),this.enableRotate&&this._handleTouchMoveRotate(n)}_addPointer(n){this._pointers.push(n.pointerId)}_removePointer(n){delete this._pointerPositions[n.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==n.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(n){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==n.pointerId)return!0;return!1}_trackPointer(n){let t=this._pointerPositions[n.pointerId];t===void 0&&(t=new je,this._pointerPositions[n.pointerId]=t),t.set(n.pageX,n.pageY)}_getSecondPointerPosition(n){const t=n.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(n){const t=n.deltaMode,i={clientX:n.clientX,clientY:n.clientY,deltaY:n.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return n.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function ep(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(e)&&(this._addPointer(e),e.pointerType==="touch"?this._onTouchStart(e):this._onMouseDown(e)))}function tp(e){this.enabled!==!1&&(e.pointerType==="touch"?this._onTouchMove(e):this._onMouseMove(e))}function np(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Fa),this.state=Ye.NONE;break;case 1:const n=this._pointers[0],t=this._pointerPositions[n];this._onTouchStart({pointerId:n,pageX:t.x,pageY:t.y});break}}function ip(e){let n;switch(e.button){case 0:n=this.mouseButtons.LEFT;break;case 1:n=this.mouseButtons.MIDDLE;break;case 2:n=this.mouseButtons.RIGHT;break;default:n=-1}switch(n){case ln.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=Ye.DOLLY;break;case ln.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Ye.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Ye.ROTATE}break;case ln.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Ye.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Ye.PAN}break;default:this.state=Ye.NONE}this.state!==Ye.NONE&&this.dispatchEvent(Ii)}function rp(e){switch(this.state){case Ye.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case Ye.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case Ye.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function ap(e){this.enabled===!1||this.enableZoom===!1||this.state!==Ye.NONE||(e.preventDefault(),this.dispatchEvent(Ii),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(Fa))}function op(e){this.enabled!==!1&&this._handleKeyDown(e)}function sp(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case on.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(e),this.state=Ye.TOUCH_ROTATE;break;case on.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(e),this.state=Ye.TOUCH_PAN;break;default:this.state=Ye.NONE}break;case 2:switch(this.touches.TWO){case on.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=Ye.TOUCH_DOLLY_PAN;break;case on.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=Ye.TOUCH_DOLLY_ROTATE;break;default:this.state=Ye.NONE}break;default:this.state=Ye.NONE}this.state!==Ye.NONE&&this.dispatchEvent(Ii)}function cp(e){switch(this._trackPointer(e),this.state){case Ye.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case Ye.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case Ye.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case Ye.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=Ye.NONE}}function lp(e){this.enabled!==!1&&e.preventDefault()}function fp(e){e.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function up(e){e.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const dp=""+new URL("marraqueta-DSMZY1N_.glb",import.meta.url).href,pp=""+new URL("hallulla-CrLgA-Ld.glb",import.meta.url).href,hp=""+new URL("empanada-DuBjCyJX.glb",import.meta.url).href,mp=""+new URL("torta-Cenfq9Og.glb",import.meta.url).href,_p=""+new URL("hallulla-albedo-Cuc5_xCy.webp",import.meta.url).href,gp=""+new URL("hojarasca-albedo-12Xne7IL.webp",import.meta.url).href,{sin:bt,cos:vt,PI:Bn}=Math,vp=Bn*2,un=(e,n)=>bt(e*13+vt(n*7))*bt(n*11)+.42*vt(e*33+bt(n*40))*vt(n*32)+.15*bt(e*87)*vt(n*99);async function Ba(e){const n=await new yi().loadAsync(e);return n.colorSpace=Jt,n.wrapS=n.wrapT=hn,new cn({map:n,bumpMap:n,bumpScale:.042,roughness:.88,vertexColors:!0})}async function Ep(){const e=await Ba(_p),n=new Ls(1,224,144),{position:t,uv:i}=n.attributes,r=new Ge,a=[],o=new Ge("#d6a370"),s=[];for(const l of[-.32,.32])for(const f of[-.25,.25])for(let h=-1.5;h<=1.5;h++)s.push([l+h*.09,f+h*.013]);for(let l=0;l<t.count;l++){let f=t.getX(l),h=t.getY(l),p=t.getZ(l);const _=un(f,p);let g=0;if(h>0)for(const[c,C]of s){const x=(f-c)**2+(p-C)**2;x<.02&&(g+=Math.exp(-x*1150)+.12*Math.exp(-x*210))}const R=1+.009*_+.024*bt(6*f)*vt(7*p),A=h>0?.52*h+.018*_*h+.004*un(f*2.7,p*3.1)-.065*g:Math.max(-.24,h*.4)+.004*_;t.setXYZ(l,f*R,A,p*R*.95),i.setXY(l,f*.82+h*.185,p*.82+h*.31);const u=Mt.smoothstep(h+.32*_,.06,.88);r.set("#ffeddc").lerp(o,u),h<-.42&&r.set("#b7784a"),r.multiplyScalar((1-.64*Math.min(1,g))*(.97+.17*_)),a.push(r.r,r.g,r.b)}return n.setAttribute("color",new wa(a,3)),n.computeVertexNormals(),new At(n,e)}function In(e,n,t,i,r,a){const o=new Li(1,1,1,82,12,88),{position:s,uv:l}=o.attributes,f=[],h=new Ge(a);for(let p=0;p<s.count;p++){const _=s.getX(p)+.5,g=s.getY(p)+.5,R=s.getZ(p)*(n>1?.942:.94),A=n+(t-n)*_+.018*vt(R*79)*_**12,u=vt(R)*A-1,c=bt(R)*A,C=un(u,c),x=un(4*u+g*.5,5*c-g*.6),T=un(u*2.1,c*2.1),U=r===.352?Math.max(0,g-.6)*(.75+.34*T+.11*x):0,P=r===.352?g:r===.445?1-g:0,I=i+g*(r-i)+.018*C+.007*T+.003*x+.021*T*P;s.setXYZ(p,u,I,c),l.setXY(p,u*1.6+I*.83,c*1.6+I*1.35);const V=.89+.09*C+.08*g+.06*x;f.push(h.r*V,h.g*V*(1-U*1.4),h.b*V*(1-U))}return o.setAttribute("color",new wa(f,3)),o.computeVertexNormals(),new At(o,e)}async function Sp(){const e=new xn,n=await Ba(gp),t=new cn({color:16773074,roughness:.77,vertexColors:!0});e.add(In(n,.005,2,0,.145,"#efbe86"),In(t,.008,1.91,.134,.352,"#ffedca"),In(t,.012,1.91,.338,.445,"#c1535a"),In(n,1.89,2,.135,.592,"#da9654"));let i=71;function r(){return i=i*16807%2147483647,i/2147483647}const a=new Di,o=new xi(new br(1,1),new cn({roughness:.42}),1500),s=new br(1,1),l=s.attributes.position;for(let _=0;_<l.count;_++){const g=l.getX(_),R=l.getY(_),A=l.getZ(_),u=1+.24*bt(g*8+A*3)*vt(R*7-g*3);l.setXYZ(_,g*u,R*u,A*u)}s.computeVertexNormals();const f=new xi(s,new cn({roughness:1}),2300);o.count=f.count=0;function h(_,g,R,A,u,c){a.position.set(g,R,A),a.scale.set(u,u*(.82+.4*r()),u*(.85+.32*r())),a.rotation.set(r()*Bn,r()*Bn,r()*Bn),a.updateMatrix(),_.setMatrixAt(_.count,a.matrix),_.setColorAt(_.count++,new Ge(c).multiplyScalar(.65+.54*r()))}const p=[];for(let _=0;_<6;_++){const g=.26+_*.287+r()*.058,R=_+1;for(let A=0;A<R;A++){const u=R===1?0:(A/(R-1)-.5)*(.94-.19/g+.05*(r()-.5)),c=vt(u)*g-1,C=bt(u)*g;p.push([c,C]),h(o,c,.432,C,.117,"#810e2b");for(let x=0;x<5;x++){const T=(x-2)*.54;for(let U=0;U<10;U++){const P=U*vp/10+x*.31;h(o,c+.107*vt(T)*vt(P),.448+.108*bt(T),C+.107*vt(T)*bt(P),.034+r()*.015,"#ad1131")}}}}for(let _=0;_<2200;_++){const g=.05+Math.sqrt(r())*1.84,R=(r()-.5)*.94,A=vt(R)*g-1,u=bt(R)*g;if(p.some(([x,T])=>(x-A)**2+(T-u)**2<.013)&&r()<.93)continue;const C=.008+.047*r()**3;h(f,A,.452+C*.62+r()*.022+.017*un(A,u),u,C,r()<.3?"#ce883f":"#ffda99")}return e.add(o,f),e}const Tp=""+new URL("marraqueta-albedo-BNKCdzPc.webp",import.meta.url).href,Mp={"marraqueta-pan":[dp,0,-.58],"hallulla-pan":[pp,0,.82],"empanada-pino":[hp,-Math.PI/2,Math.PI+.24],"torta-pasteleria":[mp,0,.22]};async function xp(e){if(e==="pan-amasado")return Ep();if(e==="kuchen-frambuesa")return Sp();const[n,t,i]=Mp[e],{scene:r}=await new gd().loadAsync(n);return r.rotation.set(t,i,0,"YXZ"),r}const Ap={"marraqueta-pan":.86,"hallulla-pan":.51,"pan-amasado":.86,"empanada-pino":.59,"kuchen-frambuesa":.57,"torta-pasteleria":.28};function Rp(e,n,t){e.metalness=0,e.color.multiplyScalar(n==="hallulla-pan"?.85:1),e.map&&(e.map.anisotropy=t.anisotropy),e.onBeforeCompile=i=>{i.uniforms.bakedGrain={value:t},i.uniforms.grainStrength={value:Ap[n]},i.vertexShader=`varying vec3 crustPos;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vec4 localCrust=vec4(position,1.);
        #ifdef USE_INSTANCING
          localCrust=instanceMatrix*localCrust;
        #endif
        crustPos=(modelMatrix*localCrust).xyz;`),i.fragmentShader=`
        varying vec3 crustPos;
        uniform sampler2D bakedGrain;
        uniform float grainStrength;
        float speckle(vec3 p){
          p=fract(p*vec3(.1031,.1030,.0973));
          p+=dot(p,p.yxz+33.33);
          return fract((p.x+p.y)*p.z);
        }
        float surfaceNoise(vec3 v){
          vec3 a=floor(v), w=smoothstep(vec3(0.),vec3(1.),fract(v));
          vec3 x=vec3(1,0,0),y=vec3(0,1,0),z=vec3(0,0,1);
          return mix(mix(mix(speckle(a),speckle(a+x),w.x),mix(speckle(a+y),speckle(a+x+y),w.x),w.y),
                     mix(mix(speckle(a+z),speckle(a+z+x),w.x),mix(speckle(a+z+y),speckle(a+z+x+y),w.x),w.y),w.z);
        }
      `+i.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
        float crumb=surfaceNoise(crustPos*112.)-.5;
        float toast=surfaceNoise(crustPos*17.)-.5;
        vec3 weight=pow(abs(normalize(cross(dFdx(crustPos),dFdy(crustPos)))),vec3(4.));
        weight/=max(.0001,weight.x+weight.y+weight.z);
        vec3 q=crustPos*.88;
        vec3 crust=texture2D(bakedGrain,q.yz).rgb*weight.x+
                   texture2D(bakedGrain,q.xz).rgb*weight.y+
                   texture2D(bakedGrain,q.xy).rgb*weight.z;
        vec3 pores=(crust-vec3(.80,.57,.38))*vec3(1.3,1.8,1.9);
        diffuseColor.rgb*=max(vec3(.22),1.+grainStrength*(pores+crumb*.17+toast*vec3(.15,.28,.45)));
      `)}}function bp(e){var t,i;const n=new Set;e.traverse(r=>{if(r.isMesh){r.isInstancedMesh&&n.add(r),n.add(r.geometry);for(const a of[].concat(r.material)){n.add(a);for(const o of Object.values(a))o!=null&&o.isTexture&&n.add(o)}}});for(const r of n)r.dispose(),(i=(t=r.image)==null?void 0:t.close)==null||i.call(t)}function Cp(){const e=document.createElement("canvas");e.width=e.height=256;const n=new At(new wi(3.6,3.6),new qt({map:new Us(e),transparent:!0,depthWrite:!1}));return n.rotation.x=-Math.PI/2,n}function Pp(e,n){const i=n.material.map.image.getContext("2d");i.clearRect(0,0,256,256);const r=document.createElement("canvas");r.width=r.height=256;const a=r.getContext("2d"),o=new De;e.updateMatrixWorld(!0);for(const s of[!1,!0])a.clearRect(0,0,256,256),e.traverse(l=>{if(!l.isMesh||l.isInstancedMesh)return;const f=l.geometry.attributes.position,h=Math.max(1,Math.floor(f.count/6500));for(let p=0;p<f.count;p+=h){o.fromBufferAttribute(f,p).applyMatrix4(l.matrixWorld);const _=o.y-n.position.y;if(s&&_>.15)continue;const g=s?0:_*.22;a.fillRect(124+71*(o.x+g),124+71*(o.z-g*.6),8,8)}}),i.filter=s?"blur(4px)":"blur(13px)",i.globalAlpha=s?.7:.46,i.drawImage(r,0,0);n.material.map.needsUpdate=!0}function wp(e,n,t){e.updateMatrixWorld(!0);const i=new De,r=Math.sin(n),a=Math.cos(n);let o=0,s=1/0,l=-1/0;return e.traverse(f=>{if(!f.isMesh||f.isInstancedMesh)return;const h=f.geometry.attributes.position,p=Math.max(1,Math.floor(h.count/4500));for(let _=0;_<h.count;_+=p){const{x:g,y:R,z:A}=i.fromBufferAttribute(h,_).applyMatrix4(f.matrixWorld),u=Math.hypot(g,A),c=t-R*r;o=Math.max(o,u/Math.sqrt(c*c-u*u*a*a)),l=Math.max(l,(R*a+u*r)/(c+u*a)),s=Math.min(s,(R*a-u*r)/(c-u*a))}}),{halfWidth:o,low:s,high:l}}const Ha=6.5;async function Lp(e,n,t){const i=await xp(e),r=new Pa().setFromObject(i,!0),a=r.getSize(new De),o=2/Math.max(a.x,a.z,a.y);i.position.sub(r.getCenter(new De)),i.traverse(g=>{g.isMesh&&(Rp(g.material,e,n),g.castShadow=!0,g.receiveShadow=!0)});const s=new xn;s.add(i),s.scale.setScalar(o);const l=Cp();l.position.y=-a.y*o/2-.018,Pp(s,l);const f=new Ds,h=new Mi(16772824,2.55);h.position.set(-4.5,5,2.4),h.castShadow=!0,h.shadow.mapSize.set(1024,1024),Object.assign(h.shadow.camera,{left:-1.6,right:1.6,bottom:-1.6,top:1.6,near:.1,far:12}),h.shadow.camera.updateProjectionMatrix(),h.shadow.normalBias=.006;const p=new Mi(16769465,1.75);p.position.set(2,3,-4),h.shadow.autoUpdate=!1,h.shadow.needsUpdate=!0,f.add(s,l,h,p,new ys(15856639,16764844,1.04));const _=e==="torta-pasteleria"?.4:e==="kuchen-frambuesa"?.44:.58;return{id:e,scene:f,shadow:l,angle:_,profile:t?wp(s,_,Ha):null,dispose(){bp(f),h.shadow.dispose()}}}function yp(e,n,t,i,r=!1,a){const o=new _d({canvas:e,alpha:!0,antialias:!0});o.setPixelRatio(Math.min(devicePixelRatio,2)),o.shadowMap.enabled=!0,o.shadowMap.type=Aa,o.autoClear=!1;const s=new jt(34,1,.05,40);s.position.set(0,0,4);const l=new Jd(s,e);l.enablePan=!1,l.enableDamping=!0,l.dampingFactor=.12,l.autoRotateSpeed=r?.84:1.35;function f(ce){document.activeElement!==e&&ce.stopImmediatePropagation()}r&&e.addEventListener("wheel",f,{capture:!0,passive:!0}),l.zoomSpeed=.8;const h=new yi().load(Tp,()=>W());h.wrapS=h.wrapT=hn,h.anisotropy=Math.min(4,o.capabilities.getMaxAnisotropy());const p=matchMedia("(prefers-reduced-motion: reduce)");let _=!1,g,R,A,u,c=0,C=0,x=!1,T=4,U=100,P=.54;function I(ce){u=0;const xe=Math.min((ce-c)/1e3,.05);if(c=ce,_){const B=new An().setFromVector3(s.position),ee=Math.PI/2-P;B.radius=Mt.damp(B.radius,T,6,xe),B.phi=Mt.damp(B.phi,ee,6,xe),_=Math.abs(B.radius-T)>.002||Math.abs(B.phi-ee)>.001,_||(B.radius=T,B.phi=ee),s.position.setFromSpherical(B)}const be=l.update(xe),F=Math.round(100*T/l.getDistance());if(F!==U&&(U=F,t(U)),!!g){if(o.clear(),R){const B=R,ee=B.last===null?0:Math.max(0,ce-B.last);B.last=ce,B.t=p.matches?1:Math.min(1,B.t+ee*B.speed/1250);const{t:pe,direction:ue}=B;pe<.9&&(L(B.from,B.camera,pe,ue),o.clearDepth()),pe>.1&&L(g,s,1-pe,-ue),pe>=.5&&B.midpoint(),pe===1&&H()}else V(g,s);(be||l.autoRotate||R)&&W()}}function V(ce,xe){ce.shadow.material.opacity=Mt.smoothstep(xe.position.y/xe.position.length(),0,.38),o.render(ce.scene,xe)}const E=new jt,v=new An;function L(ce,xe,be,F){E.copy(xe),v.setFromVector3(xe.position);const B=be*be,ee=Mt.smootherstep(be,0,.78);v.theta-=F*2.85*B,v.phi=Mt.clamp(v.phi-.14*ee,.03,Math.PI-.03),v.radius=Mt.lerp(v.radius,T*1.86,ee),E.position.setFromSpherical(v),E.lookAt(0,0,0),E.rotateZ(F*.085*ee),E.projectionMatrix.elements[8]+=F*2.08*B,E.projectionMatrix.elements[9]+=F*.095*ee,E.projectionMatrixInverse.copy(E.projectionMatrix).invert(),V(ce,E)}function H(){R&&(R.from.dispose(),R.midpoint(),R.finish(),R=null,delete e.dataset.handoff)}function Y(ce,xe,be){let F,B;const ee=new Promise(ue=>{F=ue}),pe=new Promise(ue=>{B=ue});return R={from:ce,camera:xe,direction:be,t:0,last:null,speed:1,midpoint:B,finish:F,done:ee},e.dataset.handoff=be===1?"next":"previous",W(),pe}function W(){!x&&!u&&(u=requestAnimationFrame(I))}function q(){_=!1,l.autoRotate=!1,i()}l.addEventListener("change",W),l.addEventListener("start",()=>{q(),a==null||a(!0)}),l.addEventListener("end",()=>a==null?void 0:a(!1));function X(){q(),l.enableDamping=!1,l.reset(),l.enableDamping=!p.matches,s.position.set(0,Math.sin(P),Math.cos(P)).multiplyScalar(T),l.update(),W()}function ne(){const ce=e.clientWidth,xe=e.clientHeight;if(!(!ce||!xe)){if((e.width!==Math.floor(ce*o.getPixelRatio())||e.height!==Math.floor(xe*o.getPixelRatio()))&&o.setSize(ce,xe,!1),s.aspect=ce/xe,r&&g){const{low:be,high:F,halfWidth:B}=g.profile,ee=ce-(matchMedia("(max-width: 820px)").matches?ce*.065:100),pe=Math.min(xe*.89/(F-be),ee/(2*B));s.fov=2*Mt.radToDeg(Math.atan(xe/(2*pe))),s.setViewOffset(ce,xe,0,-(F+be)*pe/2,ce,xe)}s.updateProjectionMatrix(),T=r?Ha:Math.max(4.05,4.65/s.aspect),l.minDistance=T*.4,l.maxDistance=T*1.5,s.position.setLength(T*100/U),W()}}s.position.set(0,.55,1),ne();const k=new ResizeObserver(ne);k.observe(e);function me(){q(),C++,H(),Me(),n("error")}e.addEventListener("webglcontextlost",me);function Me(){A==null||A.promise.then(ce=>ce==null?void 0:ce.dispose()),A=null}async function ye(ce){const xe=await Lp(ce,h,r);if(r&&g&&!x&&!p.matches)try{await o.compileAsync(xe.scene,s)}catch{}return xe}function ke(ce){if(x||(A==null?void 0:A.id)===ce||(g==null?void 0:g.id)===ce)return;Me();const xe=ye(ce).catch(()=>null);A={id:ce,promise:xe}}return{preload:ke,async load(ce,xe=1){const be=++C;n(r&&g?"swapping":"loading");try{if(R&&(R.speed=2.5,await R.done,be!==C))return;if((g==null?void 0:g.id)===ce){n("ready");return}const F=(A==null?void 0:A.id)===ce?A.promise:null;F||Me(),A=null;const B=await F??await ye(ce);if(be!==C){B.dispose();return}const ee=g,pe=ee&&r&&!p.matches?s.clone():null;if(g=B,P=B.angle,r&&ne(),X(),pe){if(await Y(ee,pe,xe),be!==C)return}else ee==null||ee.dispose(),o.clear(),V(g,s),p.matches||e.animate([{opacity:0,transform:"scale(.94)"},{opacity:1,transform:"none"}],{duration:350,easing:"ease-out"});n("ready")}catch(F){be===C&&(console.warn("No se pudo cargar el producto en 3D",F),n("error"))}},reset:X,spin(ce){_=ce&&r&&!p.matches,l.autoRotate=ce,W()},zoomBy(ce){s.position.setLength(Mt.clamp(l.getDistance()/ce,l.minDistance,l.maxDistance)),W()},orbit(ce,xe){q();const be=new An().setFromVector3(s.position);be.theta+=ce*.22,be.phi=Mt.clamp(be.phi+xe*.22,.01,Math.PI-.01),s.position.setFromSpherical(be),W()},dispose(){x=!0,C++,cancelAnimationFrame(u),k.disconnect(),e.removeEventListener("webglcontextlost",me),e.removeEventListener("wheel",f,!0),l.dispose(),h.dispose(),H(),Me(),g==null||g.dispose(),o.dispose(),o.forceContextLoss()}}}export{yp as createStudio};
