/* 髪の上を光がすべる絵(画像ではなく、その場で計算して描く) */
(()=>{const c=document.querySelector('#cv'),g=c.getContext('webgl',{antialias:false,alpha:false});if(!g){c.remove();return}
const V='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const F=`precision highp float;uniform vec2 r;uniform float d,t;uniform vec2 p;
float h(float n){return fract(sin(n*12.9898)*43758.5453);}
float n(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h(i),h(i+1.),f);}
void main(){vec2 q=vec2(gl_FragCoord.x,r.y-gl_FragCoord.y)/d;vec2 s=r/d;
float w=q.x+sin(q.y*.0062+t*.35+q.x*.004)*9.+sin(q.y*.013+q.x*.011)*3.5+(n(q.x*.02+3.)-.5)*q.y*.05;
float a=n(w*1.35),b=n(w*.72+40.),k=n(w*.16+9.),e=n(w*.03+70.);
float l=a*.44+b*.36+k*.2;
vec3 z=mix(vec3(.060,.034,.026),vec3(.30,.165,.112),smoothstep(.12,.95,l*.8+e*.28));
z*=.74+.34*k;
float u=(q.x/s.x-p.x);float y0=p.y*s.y+u*u*95.+(n(w*.35+11.)-.5)*44.+(k-.5)*34.+(b-.5)*16.;
float v=q.y-y0;float o1=exp(-v*v/3400.),o2=exp(-(v-88.)*(v-88.)/9000.);
float m=pow(l,1.7);
z+=o1*vec3(1.,.87,.74)*(m*1.55+.07)+o2*vec3(.62,.34,.21)*(m*.85+.03);
z+=exp(-pow(q.y-y0+250.,2.)/16000.)*vec3(.36,.24,.17)*m*.6;
z=z/(z+.82)*1.62;z*=1.-.32*pow(abs(q.x/s.x-.5)*2.,3.);
gl_FragColor=vec4(pow(z,vec3(.93)),1.);}`;
const mk=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);return x};const P=g.createProgram();g.attachShader(P,mk(g.VERTEX_SHADER,V));g.attachShader(P,mk(g.FRAGMENT_SHADER,F));g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS)){c.remove();return}
g.useProgram(P);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(P,0,'a');const A=g.getAttribLocation(P,'a');g.enableVertexAttribArray(A);g.vertexAttribPointer(A,2,g.FLOAT,false,0,0);
const U=n=>g.getUniformLocation(P,n),ur=U('r'),ud=U('d'),ut=U('t'),up=U('p');let x=.55,y=.3,tx=.55,ty=.3,vis=false,raf=0,hov=0;const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const size=()=>{const D=innerWidth>1700?1.5:2,b=c.getBoundingClientRect();c.width=b.width*D;c.height=b.height*D;g.viewport(0,0,c.width,c.height);g.uniform2f(ur,c.width,c.height);g.uniform1f(ud,D)};
const f=ms=>{if(performance.now()>hov){const b=c.getBoundingClientRect();const k=(innerHeight-b.top)/(innerHeight+b.height);ty=.04+.62*Math.min(1,Math.max(0,k));tx=.5+(still?0:Math.sin(ms/3800)*.18)}
x+=(tx-x)*.07;y+=(ty-y)*.09;g.uniform1f(ut,still?0:ms/1000);g.uniform2f(up,x,y);g.drawArrays(g.TRIANGLES,0,3);if(vis)raf=requestAnimationFrame(f)};
c.addEventListener('pointermove',e=>{const b=c.getBoundingClientRect();tx=(e.clientX-b.left)/b.width;ty=(e.clientY-b.top)/b.height;hov=performance.now()+1600});
new ResizeObserver(size).observe(c);new IntersectionObserver(([e])=>{cancelAnimationFrame(raf);vis=e.isIntersecting;if(vis)raf=requestAnimationFrame(f)}).observe(c)})();
