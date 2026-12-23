import{a as e}from"./rolldown-runtime-BWaJ3C7D.js";import{i as t,n}from"./react-LsdaErSN.js";import{a as r,c as i,d as a,g as o,i as s,l as c,n as l,o as u,p as d,r as f,s as p,t as m,u as h}from"./three-DqH9Tq6s.js";import{n as g,t as _}from"./baked-BszmdMXv.js";import{t as v}from"./Contact-V1WvUZcA.js";import{t as y}from"./lottie-Cx1Ew36y.js";var b=e(t()),x=`
varying vec2 vUv;

void main()
{
    vec4 modelPosition = modelMatrix * vec4(position, 1.0);
    vec4 viewPosition = viewMatrix * modelPosition;
    vec4 projectionPosition = projectionMatrix * viewPosition;

    gl_Position = projectionPosition;

    vUv = uv;
}
`,S=`
uniform float uTime;
uniform vec3 uColorStart;
uniform vec3 uColorEnd;

varying vec2 vUv;

//    Classic Perlin 3D Noise 
//    by Stefan Gustavson
//
vec4 permute(vec4 x){ return mod(((x*34.0)+1.0)*x, 289.0); }
vec4 taylorInvSqrt(vec4 r){ return 1.79284291400159 - 0.85373472095314 * r; }
vec3 fade(vec3 t) { return t*t*t*(t*(t*6.0-15.0)+10.0); }

float cnoise(vec3 P)
{
    vec3 Pi0 = floor(P); // Integer part for indexing
    vec3 Pi1 = Pi0 + vec3(1.0); // Integer part + 1
    Pi0 = mod(Pi0, 289.0);
    Pi1 = mod(Pi1, 289.0);
    vec3 Pf0 = fract(P); // Fractional part for interpolation
    vec3 Pf1 = Pf0 - vec3(1.0); // Fractional part - 1.0
    vec4 ix = vec4(Pi0.x, Pi1.x, Pi0.x, Pi1.x);
    vec4 iy = vec4(Pi0.yy, Pi1.yy);
    vec4 iz0 = Pi0.zzzz;
    vec4 iz1 = Pi1.zzzz;

    vec4 ixy = permute(permute(ix) + iy);
    vec4 ixy0 = permute(ixy + iz0);
    vec4 ixy1 = permute(ixy + iz1);

    vec4 gx0 = ixy0 / 7.0;
    vec4 gy0 = fract(floor(gx0) / 7.0) - 0.5;
    gx0 = fract(gx0);
    vec4 gz0 = vec4(0.5) - abs(gx0) - abs(gy0);
    vec4 sz0 = step(gz0, vec4(0.0));
    gx0 -= sz0 * (step(0.0, gx0) - 0.5);
    gy0 -= sz0 * (step(0.0, gy0) - 0.5);

    vec4 gx1 = ixy1 / 7.0;
    vec4 gy1 = fract(floor(gx1) / 7.0) - 0.5;
    gx1 = fract(gx1);
    vec4 gz1 = vec4(0.5) - abs(gx1) - abs(gy1);
    vec4 sz1 = step(gz1, vec4(0.0));
    gx1 -= sz1 * (step(0.0, gx1) - 0.5);
    gy1 -= sz1 * (step(0.0, gy1) - 0.5);

    vec3 g000 = vec3(gx0.x,gy0.x,gz0.x);
    vec3 g100 = vec3(gx0.y,gy0.y,gz0.y);
    vec3 g010 = vec3(gx0.z,gy0.z,gz0.z);
    vec3 g110 = vec3(gx0.w,gy0.w,gz0.w);
    vec3 g001 = vec3(gx1.x,gy1.x,gz1.x);
    vec3 g101 = vec3(gx1.y,gy1.y,gz1.y);
    vec3 g011 = vec3(gx1.z,gy1.z,gz1.z);
    vec3 g111 = vec3(gx1.w,gy1.w,gz1.w);

    vec4 norm0 = taylorInvSqrt(vec4(dot(g000, g000), dot(g010, g010), dot(g100, g100), dot(g110, g110)));
    g000 *= norm0.x;
    g010 *= norm0.y;
    g100 *= norm0.z;
    g110 *= norm0.w;
    vec4 norm1 = taylorInvSqrt(vec4(dot(g001, g001), dot(g011, g011), dot(g101, g101), dot(g111, g111)));
    g001 *= norm1.x;
    g011 *= norm1.y;
    g101 *= norm1.z;
    g111 *= norm1.w;

    float n000 = dot(g000, Pf0);
    float n100 = dot(g100, vec3(Pf1.x, Pf0.yz));
    float n010 = dot(g010, vec3(Pf0.x, Pf1.y, Pf0.z));
    float n110 = dot(g110, vec3(Pf1.xy, Pf0.z));
    float n001 = dot(g001, vec3(Pf0.xy, Pf1.z));
    float n101 = dot(g101, vec3(Pf1.x, Pf0.y, Pf1.z));
    float n011 = dot(g011, vec3(Pf0.x, Pf1.yz));
    float n111 = dot(g111, Pf1);

    vec3 fade_xyz = fade(Pf0);
    vec4 n_z = mix(vec4(n000, n100, n010, n110), vec4(n001, n101, n011, n111), fade_xyz.z);
    vec2 n_yz = mix(n_z.xy, n_z.zw, fade_xyz.y);
    float n_xyz = mix(n_yz.x, n_yz.y, fade_xyz.x); 

    return 2.2 * n_xyz;
}

void main()
{
    // Displace the UV
    vec2 displacedUv = vUv + cnoise(vec3(vUv * 5.0, uTime * 0.1));

    // Perlin noise
    float strength = cnoise(vec3(displacedUv * 5.0, uTime * 0.2));

    // Outer glow
    float outerGlow = distance(vUv, vec2(0.5)) * 5.0 - 1.4;
    strength += outerGlow;

    // Apply cool step
    strength += step(- 0.2, strength) * 0.8;

    // // Clamp the value from 0 to 1
    // strength = clamp(strength, 0.0, 1.0);

    // Final color
    vec3 color = mix(uColorStart, uColorEnd, strength);

    gl_FragColor = vec4(color, 1.0);
}
`,C=n();function w({fbxPath:e,scale:t=.01,stable:n=!1,glowColor:r=`#ffffff`,rotationSpeed:i=.005}){let o=l(e),s=(0,b.useRef)(),u=(0,b.useRef)(),{size:d,gl:f}=a(),p=(0,b.useRef)({x:0,y:0});(0,b.useEffect)(()=>{let e=e=>{let t=(e.clientX/d.width-.5)*2,n=(e.clientY/d.height-.5)*2;p.current={x:t,y:n}};return window.addEventListener(`mousemove`,e),()=>window.removeEventListener(`mousemove`,e)},[d]);let[m,h]=(0,b.useState)(!1);return(0,b.useEffect)(()=>{f.domElement.style.cursor=m?`pointer`:`auto`},[m,f.domElement]),c(({clock:e})=>{let t=e.getElapsedTime();!n&&s.current&&(s.current.position.x=Math.sin(t*.5)*.5,s.current.position.y=Math.sin(t*.8)*.3,s.current.position.z=Math.cos(t*.4)*.5,s.current.rotation.y+=i,s.current.rotation.x+=i*.6,s.current.rotation.y+=p.current.x*.05,s.current.rotation.x+=-p.current.y*.05),u.current&&(u.current.intensity=.8+Math.sin(t*3)*.4)}),(0,C.jsxs)(`group`,{ref:s,scale:t,onPointerOver:()=>h(!0),onPointerOut:()=>h(!1),children:[(0,C.jsx)(`primitive`,{object:o}),(0,C.jsx)(`pointLight`,{ref:u,color:r,intensity:1.5,distance:4,decay:2,position:[0,0,0]})]})}var T=`/assets/astronaut-D9_02GVM.fbx`,E=`data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='utf-8'?%3e%3c!--%20Uploaded%20to:%20SVG%20Repo,%20www.svgrepo.com,%20Generator:%20SVG%20Repo%20Mixer%20Tools%20--%3e%3csvg%20width='800px'%20height='800px'%20viewBox='0%200%2016%2016'%20xmlns='http://www.w3.org/2000/svg'%20fill='none'%3e%3cpath%20fill='%230A66C2'%20d='M12.225%2012.225h-1.778V9.44c0-.664-.012-1.519-.925-1.519-.926%200-1.068.724-1.068%201.47v2.834H6.676V6.498h1.707v.783h.024c.348-.594.996-.95%201.684-.925%201.802%200%202.135%201.185%202.135%202.728l-.001%203.14zM4.67%205.715a1.037%201.037%200%2001-1.032-1.031c0-.566.466-1.032%201.032-1.032.566%200%201.031.466%201.032%201.032%200%20.566-.466%201.032-1.032%201.032zm.889%206.51h-1.78V6.498h1.78v5.727zM13.11%202H2.885A.88.88%200%20002%202.866v10.268a.88.88%200%2000.885.866h10.226a.882.882%200%2000.889-.866V2.865a.88.88%200%2000-.889-.864z'/%3e%3c/svg%3e`,D=`data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='utf-8'?%3e%3c!--%20Uploaded%20to:%20SVG%20Repo,%20www.svgrepo.com,%20Generator:%20SVG%20Repo%20Mixer%20Tools%20--%3e%3csvg%20width='800px'%20height='800px'%20viewBox='0%200%2032%2032'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M2%2011.9556C2%208.47078%202%206.7284%202.67818%205.39739C3.27473%204.22661%204.22661%203.27473%205.39739%202.67818C6.7284%202%208.47078%202%2011.9556%202H20.0444C23.5292%202%2025.2716%202%2026.6026%202.67818C27.7734%203.27473%2028.7253%204.22661%2029.3218%205.39739C30%206.7284%2030%208.47078%2030%2011.9556V20.0444C30%2023.5292%2030%2025.2716%2029.3218%2026.6026C28.7253%2027.7734%2027.7734%2028.7253%2026.6026%2029.3218C25.2716%2030%2023.5292%2030%2020.0444%2030H11.9556C8.47078%2030%206.7284%2030%205.39739%2029.3218C4.22661%2028.7253%203.27473%2027.7734%202.67818%2026.6026C2%2025.2716%202%2023.5292%202%2020.0444V11.9556Z'%20fill='white'/%3e%3cpath%20d='M22.0515%208.52295L16.0644%2013.1954L9.94043%208.52295V8.52421L9.94783%208.53053V15.0732L15.9954%2019.8466L22.0515%2015.2575V8.52295Z'%20fill='%23EA4335'/%3e%3cpath%20d='M23.6231%207.38639L22.0508%208.52292V15.2575L26.9983%2011.459V9.17074C26.9983%209.17074%2026.3978%205.90258%2023.6231%207.38639Z'%20fill='%23FBBC05'/%3e%3cpath%20d='M22.0508%2015.2575V23.9924H25.8428C25.8428%2023.9924%2026.9219%2023.8813%2026.9995%2022.6513V11.459L22.0508%2015.2575Z'%20fill='%2334A853'/%3e%3cpath%20d='M9.94811%2024.0001V15.0732L9.94043%2015.0669L9.94811%2024.0001Z'%20fill='%23C5221F'/%3e%3cpath%20d='M9.94014%208.52404L8.37646%207.39382C5.60179%205.91001%205%209.17692%205%209.17692V11.4651L9.94014%2015.0667V8.52404Z'%20fill='%23C5221F'/%3e%3cpath%20d='M9.94043%208.52441V15.0671L9.94811%2015.0734V8.53073L9.94043%208.52441Z'%20fill='%23C5221F'/%3e%3cpath%20d='M5%2011.4668V22.6591C5.07646%2023.8904%206.15673%2024.0003%206.15673%2024.0003H9.94877L9.94014%2015.0671L5%2011.4668Z'%20fill='%234285F4'/%3e%3c/svg%3e`;function O({icon:e,link:t,position:n=[0,1,0],size:r=1,color:i}){let s=(0,b.useRef)(),l=h(o,e),{gl:u}=a();return c(({clock:e})=>{s.current&&(s.current.position.y=n[1]+Math.sin(e.getElapsedTime())*.2,s.current.rotation.y+=.002)}),(0,C.jsxs)(`group`,{ref:s,position:n,children:[(0,C.jsxs)(`mesh`,{onClick:()=>{t&&window.open(t,`_blank`,`noopener,noreferrer`)},onPointerOver:e=>{e.stopPropagation(),u?.domElement&&(u.domElement.style.cursor=`pointer`)},onPointerOut:e=>{e.stopPropagation(),u?.domElement&&(u.domElement.style.cursor=`auto`)},children:[(0,C.jsx)(`sphereGeometry`,{args:[r,64,64]}),(0,C.jsx)(`meshPhysicalMaterial`,{color:i,transparent:!0,opacity:.25,roughness:.05,metalness:.1,clearcoat:1,clearcoatRoughness:.2,reflectivity:1,side:2,depthWrite:!1,depthTest:!0,transmission:1,thickness:.5})]}),(0,C.jsx)(`sprite`,{scale:[r*1.2,r*1.2,1],children:(0,C.jsx)(`spriteMaterial`,{map:l,transparent:!0,depthWrite:!1,depthTest:!1})})]})}var k=u({uTime:0,uColorStart:new d(`#ffffff`),uColorEnd:new d(`#000000`)},x,S);i({PortalMaterial:k});function A(){let{nodes:e}=s(g),t=r(_);t.flipY=!1;let n=(0,b.useRef)(),[i,a]=(0,b.useState)(6),[o,l]=(0,b.useState)(15),u=(0,b.useCallback)(()=>{let e=window.innerWidth;e>=1200?(a(8),l(15)):e>=768?(a(6),l(15)):(a(9),l(16))},[]);(0,b.useEffect)(()=>(u(),window.addEventListener(`resize`,u),()=>window.removeEventListener(`resize`,u)),[u]),c(e=>{n.current&&(n.current.uTime=e.clock.elapsedTime)});let d=(0,b.useMemo)(()=>[{icon:E,label:`LinkedIn`,link:`https://www.linkedin.com/in/mannan-mohammed-802bb129a/`,position:[1,1.5,1.5],size:.275,color:`#fafa57`},{icon:D,label:`Gmail`,link:`https://mail.google.com/mail/?view=cm&fs=1&to=${v}`,position:[-1,1.25,1.5],size:.275,color:`#fafa57`}],[]);return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(f,{makeDefault:!0,target:[0,6,0],maxPolarAngle:85*Math.PI/180,enableRotate:!0,minAzimuthAngle:0,maxAzimuthAngle:350*Math.PI/180,minDistance:i,maxDistance:o}),(0,C.jsxs)(`group`,{rotation:[0,-Math.PI/4,0],position:[0,5.5,0],children:[(0,C.jsx)(`ambientLight`,{intensity:.6}),(0,C.jsx)(`directionalLight`,{position:[5,5,5],intensity:1.8}),(0,C.jsx)(`pointLight`,{position:[-5,5,5],intensity:1}),(0,C.jsx)(`pointLight`,{position:[0,-5,5],intensity:.6}),(0,C.jsx)(`mesh`,{geometry:e.baked.geometry,children:(0,C.jsx)(`meshBasicMaterial`,{map:t})}),[e.poleLightA,e.poleLightB].map((e,t)=>(0,C.jsx)(`mesh`,{geometry:e.geometry,position:e.position,children:(0,C.jsx)(`meshBasicMaterial`,{color:`#ffffe5`})},t)),(0,C.jsx)(`mesh`,{geometry:e.portalLight.geometry,position:e.portalLight.position,rotation:e.portalLight.rotation,children:(0,C.jsx)(`portalMaterial`,{ref:n})}),(0,C.jsxs)(`group`,{position:[0,.8,.75],scale:.02,children:[(0,C.jsx)(w,{fbxPath:T,stable:!1,glowColor:`#ffffff`,scale:.16}),(0,C.jsx)(`pointLight`,{color:`#ffffff`,intensity:1.5,distance:5,decay:2,position:[0,0,0]})]}),(0,C.jsx)(m,{size:6,scale:[4,2,4],"position-y":1,speed:.2,count:40}),d.map((e,t)=>(0,C.jsx)(O,{...e},t))]})]})}var j=({isActive:e=!0})=>(0,C.jsx)(`div`,{className:`flex h-[50vh] lg:h-[90vh]`,children:(0,C.jsx)(`div`,{style:{width:`100%`,height:`100%`,overflow:`hidden`,touchAction:`none`,overscrollBehavior:`none`},onWheel:e=>e.stopPropagation(),children:(0,C.jsx)(p,{camera:{position:[3,3,8],fov:40},frameloop:e?`always`:`demand`,children:(0,C.jsx)(b.Suspense,{children:(0,C.jsx)(A,{})})})})}),M={v:`5.5.7`,meta:{g:`LottieFiles AE 0.1.21`,a:``,k:``,d:``,tc:``},fr:60,ip:0,op:60,w:106,h:180,nm:`Comp 1`,ddd:0,assets:[{id:`comp_0`,layers:[{ddd:0,ind:1,ty:5,nm:`Scroll`,sr:1,ks:{o:{a:0,k:100,ix:11},r:{a:0,k:0,ix:10},p:{a:0,k:[53,49,0],ix:2},a:{a:0,k:[0,0,0],ix:1},s:{a:0,k:[100,100,100],ix:6}},ao:0,ef:[{ty:25,nm:`Drop Shadow`,np:8,mn:`ADBE Drop Shadow`,ix:1,en:1,ef:[{ty:2,nm:`Shadow Color`,mn:`ADBE Drop Shadow-0001`,ix:1,v:{a:0,k:[0,0,0,1],ix:1}},{ty:0,nm:`Opacity`,mn:`ADBE Drop Shadow-0002`,ix:2,v:{a:0,k:41,ix:2}},{ty:0,nm:`Direction`,mn:`ADBE Drop Shadow-0003`,ix:3,v:{a:0,k:90,ix:3}},{ty:0,nm:`Distance`,mn:`ADBE Drop Shadow-0004`,ix:4,v:{a:0,k:0,ix:4}},{ty:0,nm:`Softness`,mn:`ADBE Drop Shadow-0005`,ix:5,v:{a:0,k:20,ix:5}},{ty:7,nm:`Shadow Only`,mn:`ADBE Drop Shadow-0006`,ix:6,v:{a:0,k:0,ix:6}}]}],t:{d:{k:[{s:{s:18,f:`MyriadPro-Regular`,t:`Scroll`,j:2,tr:0,lh:21.6,ls:0,fc:[1,1,1]},t:0}]},p:{},m:{g:1,a:{a:0,k:[0,0],ix:2}},a:[{nm:`Animators`,s:{t:0,xe:{k:0},ne:{k:0},a:{k:100},b:1,sh:0,s:{k:0},e:{k:100},o:{k:0}},a:{fo:{a:0,k:100,ix:10},so:{a:0,k:100,ix:11}}}]},ip:0,op:3600,st:0,bm:0},{ddd:0,ind:2,ty:4,nm:`Path 7`,sr:1,ks:{o:{a:0,k:100,ix:11},r:{a:0,k:90,ix:10},p:{a:0,k:[53.36,108,0],ix:2},a:{a:0,k:[41,10.36,0],ix:1},s:{a:0,k:[100,100,100],ix:6}},ao:0,ef:[{ty:25,nm:`Drop Shadow`,np:8,mn:`ADBE Drop Shadow`,ix:1,en:1,ef:[{ty:2,nm:`Shadow Color`,mn:`ADBE Drop Shadow-0001`,ix:1,v:{a:0,k:[0,0,0,1],ix:1}},{ty:0,nm:`Opacity`,mn:`ADBE Drop Shadow-0002`,ix:2,v:{a:0,k:41,ix:2}},{ty:0,nm:`Direction`,mn:`ADBE Drop Shadow-0003`,ix:3,v:{a:0,k:90,ix:3}},{ty:0,nm:`Distance`,mn:`ADBE Drop Shadow-0004`,ix:4,v:{a:0,k:0,ix:4}},{ty:0,nm:`Softness`,mn:`ADBE Drop Shadow-0005`,ix:5,v:{a:0,k:20,ix:5}},{ty:7,nm:`Shadow Only`,mn:`ADBE Drop Shadow-0006`,ix:6,v:{a:0,k:0,ix:6}}]}],shapes:[{ty:`gr`,it:[{ind:0,ty:`sh`,ix:1,ks:{a:0,k:{i:[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],o:[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],v:[[71.64,0],[69.809,1.83],[77.044,9.065],[0,9.065],[0,11.655],[77.044,11.655],[69.809,18.89],[71.64,20.721],[82,10.36]],c:!0},ix:2},nm:`Path 1`,mn:`ADBE Vector Shape - Group`,hd:!1},{ty:`op`,nm:`Offset Paths 1`,a:{a:0,k:2.5,ix:1},lj:1,ml:{a:0,k:4,ix:3},ix:3,mn:`ADBE Vector Filter - Offset`,hd:!1},{ty:`tr`,p:{a:0,k:[0,0],ix:2},a:{a:0,k:[0,0],ix:1},s:{a:0,k:[100,100],ix:3},r:{a:0,k:0,ix:6},o:{a:0,k:100,ix:7},sk:{a:0,k:0,ix:4},sa:{a:0,k:0,ix:5},nm:`Transform`}],nm:`Path 7 Stroke`,np:3,cix:2,bm:0,ix:1,mn:`ADBE Vector Group`,hd:!1},{ty:`gr`,it:[{ind:0,ty:`sh`,ix:1,ks:{a:0,k:{i:[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],o:[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],v:[[71.64,0],[69.809,1.83],[77.044,9.065],[0,9.065],[0,11.655],[77.044,11.655],[69.809,18.89],[71.64,20.721],[82,10.36]],c:!0},ix:2},nm:`Path 1`,mn:`ADBE Vector Shape - Group`,hd:!1},{ty:`fl`,c:{a:0,k:[1,1,1,1],ix:4},o:{a:0,k:100,ix:5},r:1,bm:0,nm:`Fill 1`,mn:`ADBE Vector Graphic - Fill`,hd:!1},{ty:`tr`,p:{a:0,k:[0,0],ix:2},a:{a:0,k:[0,0],ix:1},s:{a:0,k:[100,100],ix:3},r:{a:0,k:0,ix:6},o:{a:0,k:100,ix:7},sk:{a:0,k:0,ix:4},sa:{a:0,k:0,ix:5},nm:`Transform`}],nm:`Path 7 Fill`,np:2,cix:2,bm:0,ix:2,mn:`ADBE Vector Group`,hd:!1}],ip:0,op:3600,st:0,bm:0}]}],fonts:{list:[{fName:`MyriadPro-Regular`,fFamily:`Myriad Pro`,fStyle:`Regular`,ascent:70.9991455078125}]},layers:[{ddd:0,ind:1,ty:0,nm:`Component 5 â 3`,refId:`comp_0`,sr:1,ks:{o:{a:0,k:100,ix:11},r:{a:0,k:0,ix:10},p:{a:1,k:[{i:{x:.667,y:1},o:{x:.333,y:0},t:0,s:[53,90,0],to:[0,1.5,0],ti:[0,0,0]},{i:{x:.667,y:1},o:{x:.167,y:0},t:30,s:[53,99,0],to:[0,0,0],ti:[0,1.5,0]},{t:60,s:[53,90,0]}],ix:2},a:{a:0,k:[53,90,0],ix:1},s:{a:0,k:[100,100,100],ix:6}},ao:0,w:106,h:180,ip:0,op:61,st:0,bm:0}],markers:[],chars:[{ch:`S`,size:18,style:`Regular`,w:49.3,data:{shapes:[{ty:`gr`,it:[{ind:0,ty:`sh`,ix:1,ks:{a:0,k:{i:[[0,0],[-6.546,0],[0,10.474],[11.481,4.431],[0,6.345],[-9.265,0],[-2.216,-1.208],[0,0],[6.949,0],[0,-10.574],[-11.078,-3.928],[0,-6.345],[8.963,0],[3.928,2.417]],o:[[3.625,2.417],[16.013,0],[0,-9.97],[-9.366,-3.625],[0,-4.633],[6.143,0],[0,0],[-3.021,-1.712],[-13.193,0],[0,9.567],[9.164,3.525],[0,6.848],[-6.042,0],[0,0]],v:[[4.23,-3.323],[21.552,1.007],[45.319,-18.53],[27.997,-38.47],[14.502,-51.562],[27.292,-61.734],[40.182,-58.511],[42.599,-65.662],[27.594,-68.985],[5.64,-50.555],[23.566,-31.32],[36.356,-17.825],[22.156,-6.244],[6.445,-10.675]],c:!0},ix:2},nm:`S`,mn:`ADBE Vector Shape - Group`,hd:!1}],nm:`S`,np:3,cix:2,bm:0,ix:1,mn:`ADBE Vector Group`,hd:!1}]},fFamily:`Myriad Pro`},{ch:`c`,size:18,style:`Regular`,w:44.2,data:{shapes:[{ty:`gr`,it:[{ind:0,ty:`sh`,ix:1,ks:{a:0,k:{i:[[0,0],[5.035,0],[0,11.279],[-11.179,0],[-2.115,-1.208],[0,0],[5.237,0],[0,-15.005],[-14.703,0],[-2.316,1.208]],o:[[-2.518,1.108],[-9.668,0],[0,-10.172],[4.834,0],[0,0],[-2.417,-1.208],[-15.912,0],[0,14.905],[6.546,0],[0,0]],v:[[40.585,-8.459],[29.709,-6.042],[12.79,-24.271],[30.011,-42.7],[40.283,-40.384],[42.297,-47.232],[30.011,-49.75],[3.827,-23.868],[28.098,1.007],[42.096,-1.813]],c:!0},ix:2},nm:`c`,mn:`ADBE Vector Shape - Group`,hd:!1}],nm:`c`,np:3,cix:2,bm:0,ix:1,mn:`ADBE Vector Group`,hd:!1}]},fFamily:`Myriad Pro`},{ch:`r`,size:18,style:`Regular`,w:33.1,data:{shapes:[{ty:`gr`,it:[{ind:0,ty:`sh`,ix:1,ks:{a:0,k:{i:[[0,0],[0,0],[0,0],[-.201,1.208],[-6.244,0],[-.906,-.201],[0,0],[1.007,0],[2.216,-6.546],[0,0],[0,0],[0,0],[0,-5.74]],o:[[0,0],[0,0],[0,-1.511],[1.208,-6.647],[1.208,0],[0,0],[-.806,-.201],[-5.942,0],[0,0],[0,0],[0,0],[.302,4.532],[0,0]],v:[[7.352,0],[16.113,0],[16.113,-25.983],[16.516,-30.112],[28.4,-41.492],[31.421,-41.19],[31.421,-49.548],[28.903,-49.85],[15.408,-39.175],[15.005,-39.175],[14.703,-48.743],[6.949,-48.743],[7.352,-33.536]],c:!0},ix:2},nm:`r`,mn:`ADBE Vector Shape - Group`,hd:!1}],nm:`r`,np:3,cix:2,bm:0,ix:1,mn:`ADBE Vector Group`,hd:!1}]},fFamily:`Myriad Pro`},{ch:`o`,size:18,style:`Regular`,w:54.9,data:{shapes:[{ty:`gr`,it:[{ind:0,ty:`sh`,ix:1,ks:{a:0,k:{i:[[13.998,0],[0,-16.315],[-13.193,0],[0,18.027]],o:[[-13.495,0],[0,15.408],[11.783,0],[0,-14.905]],v:[[27.997,-49.85],[3.827,-23.969],[27.191,1.108],[51.462,-24.774]],c:!0},ix:2},nm:`o`,mn:`ADBE Vector Shape - Group`,hd:!1},{ind:1,ty:`sh`,ix:2,ks:{a:0,k:{i:[[-10.474,0],[0,-8.258],[8.459,0],[0,10.675]],o:[[10.474,0],[0,10.977],[-8.661,0],[0,-9.265]],v:[[27.795,-43.204],[42.398,-24.472],[27.594,-5.539],[12.79,-24.271]],c:!0},ix:2},nm:`o`,mn:`ADBE Vector Shape - Group`,hd:!1}],nm:`o`,np:5,cix:2,bm:0,ix:1,mn:`ADBE Vector Group`,hd:!1}]},fFamily:`Myriad Pro`},{ch:`l`,size:18,style:`Regular`,w:23.6,data:{shapes:[{ty:`gr`,it:[{ind:0,ty:`sh`,ix:1,ks:{a:0,k:{i:[[0,0],[0,0],[0,0],[0,0]],o:[[0,0],[0,0],[0,0],[0,0]],v:[[7.352,0],[16.214,0],[16.214,-71.503],[7.352,-71.503]],c:!0},ix:2},nm:`l`,mn:`ADBE Vector Shape - Group`,hd:!1}],nm:`l`,np:3,cix:2,bm:0,ix:1,mn:`ADBE Vector Group`,hd:!1}]},fFamily:`Myriad Pro`}]},N={large:132,medium:108,small:84},P=({isActive:e=!0})=>{let t=(0,b.useRef)(null),[n,r]=(0,b.useState)(N.small),i=(0,b.useCallback)(()=>{let e=window.innerWidth;r(e>=1200?N.large:e>=768?N.medium:N.small)},[]);return(0,b.useEffect)(()=>(i(),window.addEventListener(`resize`,i),()=>window.removeEventListener(`resize`,i)),[i]),(0,C.jsxs)(`div`,{className:`h-full w-full p-4 flex flex-col lg:flex-row justify-center items-center`,children:[(0,C.jsxs)(`div`,{className:`h-1/2 lg:w-1/2 text-left`,children:[(0,C.jsxs)(`div`,{className:`flex text-3xl md:text-4xl lg:text-6xl font-black text-amber-300`,children:[(0,C.jsxs)(`div`,{className:`flex flex-col lg:flex-col items-start lg:items-start gap-2 pb-4`,children:[(0,C.jsxs)(`span`,{className:`hero-badge`,children:[(0,C.jsx)(`span`,{className:`hero-badge__dot`}),` VFX Artist`]}),(0,C.jsxs)(`span`,{className:`hero-greeting`,children:[`Hola! I'm `,(0,C.jsx)(`span`,{className:`hero-wave`,children:`👋🏻`})]}),(0,C.jsx)(`span`,{className:`hero-name flex items-center gap-2`,children:`Mohammed Mannan`})]}),(0,C.jsx)(`div`,{style:{width:`20%`},className:`flex flex-start lg:flex-end`,children:(0,C.jsx)(y,{ref:t,icon:M,size:n,onComplete:()=>t.current?.playFromBeginning()})})]}),(0,C.jsx)(`p`,{className:`hero-bio text-base md:text-lg lg:text-2xl font-semibold leading-relaxed`,children:`
A VFX Artist 🎬 at Whales Visual Effects with 6+ years of experience in roto, paint/prep and compositing ✨.
I craft clean, production-ready shots 🎯 with Nuke, Silhouette and Mocha 🛠️, and thrive on tight deadlines, fine detail and award-winning teamwork 🏆.
  `})]}),(0,C.jsx)(`div`,{className:`h-1/2 lg:h-full w-full lg:w-1/2 h-[300px] h-[50vh] bg-transparent`,children:(0,C.jsx)(j,{isActive:e})})]})};export{P as default};