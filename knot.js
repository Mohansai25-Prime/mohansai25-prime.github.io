// A trefoil with a fluted surface. This decorative mesh responds to the pointer.
// The pre-rendered view remains visible on low-motion or non-WebGL devices.
(() => {
  const canvas = document.querySelector('#knot');
  if (!canvas || matchMedia("(pointer: coarse)").matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const gl = canvas.getContext('webgl2', { alpha:true, antialias:true, powerPreference:'low-power' });
  if (!gl) return;
  const vertex = `#version 300 es
    in vec3 point;
    in vec3 normal;
    in vec3 smoothNormal;
    in float shade;
    uniform vec3 angle;
    out vec3 N, S, P;
    out float ao;
    mat3 turn(vec3 a) {
      vec3 c = cos(a), s = sin(a);
      return mat3(c.z,s.z,0, -s.z,c.z,0, 0,0,1)
           * mat3(c.y,0,-s.y, 0,1,0, s.y,0,c.y)
           * mat3(1,0,0, 0,c.x,s.x, 0,-s.x,c.x);
    }
    void main(){
      mat3 R = turn(angle);
      P = R * point;
      N = R * normal;
      S = R * smoothNormal;
      ao = shade;
      gl_Position = vec4(P.xy / 3.87, -P.z * .12, 1.);
    }`;
  const fragment = `#version 300 es
    precision highp float;
    in vec3 N, S, P;
    in float ao;
    out vec4 frag;
    float spec(vec3 n, vec3 h, float power) {
      return pow(max(dot(n, normalize(h+vec3(0,0,1))),0.),power);
    }
    void main(){
      vec3 n=normalize(N), s=normalize(S);
      vec3 key=normalize(vec3(-.48,.89,.36)), side=normalize(vec3(.9,.2,.34));
      float light=clamp(dot(key,n)*.29+dot(key,s)*.38+.35,0.,1.);
      vec3 ink=mix(vec3(.004,.016,.165),vec3(.006,.155,.97),smoothstep(.0,.68,light));
      ink=mix(ink,vec3(.39,.624,1.),max(light-.68,0.)*2.7);
      float edge=pow(1.-clamp(s.z,0.,1.),3.);
      ink+=vec3(.29,.36,.75)*max(dot(side,n),0.)*.32;
      ink+=vec3(.71,.82,1.)*(.6*spec(n,key,32.)+.44*spec(n,side,68.)+.29*spec(s,key,11.));
      ink+=vec3(.38,.47,.74)*edge*(.2+.74*max(0.,dot(s,key)));
      ink*=mix(vec3(.18,.16,.4),vec3(1.),ao);
      ink*=.93+.065*P.z;
      frag=vec4(ink,1.);
    }`;
  const program = gl.createProgram();
  for (const [kind,source] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]) {
    const shader = gl.createShader(kind);
    gl.shaderSource(shader,source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) return;
    gl.attachShader(program,shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program,gl.LINK_STATUS)) return;
  gl.useProgram(program);
  const tau=Math.PI*2, {sin,cos,hypot}=Math;
  const track=t=>[sin(t)+2*sin(2*t), cos(t)-2*cos(2*t), -1.24*sin(3*t)];
  const unit=v=>{const d=hypot(...v);return v.map(x=>x/d);};
  const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
  const flutes=224, rings=flutes*8, sides=72;
  const data=new Float32Array(rings*sides*10), cells=new Uint32Array(rings*sides*6);
  const samples=Array.from({length:42},(_,k)=>track(tau*k/42));
  let i=0, k=0;
  for (let a=0; a<rings; a++) {
    const t=tau*a/rings, spine=track(t);
    const tangent=[cos(t)+4*cos(2*t), -sin(t)+4*sin(2*t), -3.72*cos(3*t)];
    const forward=unit(tangent), right=unit(cross(forward,[0,0,1])), up=cross(right,forward);
    const phase=t*flutes, radius=.755+.012*cos(phase);
    const slope=.012*flutes*sin(phase)/hypot(...tangent);
    // Nearby portions of the knot softly occlude one another.
    const nearby=samples.filter((v,m)=>{
      const dt=Math.abs(m/42-a/rings);
      return dt>.115 && dt<.885 && hypot(v[0]-spine[0],v[1]-spine[1],v[2]-spine[2])<3.6;
    });
    for (let b=0;b<sides;b++) {
      const theta=b*tau/sides;
      const n=right.map((v,j)=>v*cos(theta)+up[j]*sin(theta));
      const pt=spine.map((v,j)=>v+n[j]*radius);
      const perturbed=unit(n.map((v,j)=>v+forward[j]*slope));
      let occ=0;
      for(const v of nearby) {
        const x=v[0]-pt[0],y=v[1]-pt[1],z=v[2]-pt[2],d2=x*x+y*y+z*z;
        occ+=Math.max(0,n[0]*x+n[1]*y+n[2]*z+.13)/(d2*d2);
      }
      data.set(pt,i);data.set(perturbed,i+3);data.set(n,i+6);data[i+9]=Math.exp(-.55*occ)*(.835+.165*cos(phase));i+=10;
      const l=a*sides+b, r=a*sides+(b+1)%sides, size=rings*sides;
      const u=(l+sides)%size, v=(r+sides)%size;
      cells.set([l,u,r,r,u,v],k);k+=6;
    }
  }
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,cells,gl.STATIC_DRAW);
  for(const [name,offset] of [['point',0],['normal',3],['smoothNormal',6],['shade',9]]) {
    const index=gl.getAttribLocation(program,name);
    gl.enableVertexAttribArray(index);
    gl.vertexAttribPointer(index,name==='shade'?1:3,gl.FLOAT,false,40,offset*4);
  }
  gl.enable(gl.DEPTH_TEST);
  const angle=gl.getUniformLocation(program,'angle');
  const base=[.02,-.045,.39];
  let x=0, y=0, tx=0, ty=0, frame;
  function draw() {
    frame=null;
    x+=(tx-x)*.105;
    y+=(ty-y)*.105;
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.uniform3f(angle,base[0]+y,base[1]+x,base[2]+.25*x);
    gl.drawElements(gl.TRIANGLES,cells.length,gl.UNSIGNED_INT,0);
    if(Math.abs(tx-x)+Math.abs(ty-y)>.0005) frame=requestAnimationFrame(draw);
  }
  function move(h,v) {
    tx=h;ty=v;
    if(frame==null) frame=requestAnimationFrame(draw);
  }
  function size(){
    const pixels=Math.min(1536,Math.round(canvas.clientWidth*Math.min(2,devicePixelRatio)));
    canvas.width=canvas.height=pixels;
    gl.viewport(0,0,pixels,pixels);
    if(frame!=null) cancelAnimationFrame(frame);
    draw();
    canvas.classList.add('ready');
  }
  new ResizeObserver(size).observe(canvas);
  canvas.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch') return;
    const r=canvas.getBoundingClientRect();
    move(((e.clientX-r.left)/r.width-.5)*.65,((e.clientY-r.top)/r.height-.5)*.58);
  });
  canvas.addEventListener('pointerleave',()=>move(0,0));
  canvas.addEventListener('webglcontextlost',()=>canvas.classList.remove('ready'));
})();
