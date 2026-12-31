'use strict';
window.midnightAudio='./assets/midnight.mp3';
;
'use strict';
// One media stream keeps the 116 s score compressed on mobile. The last 32 s are
// a separate ambience loop. The stereo firework reflections follow the animation.
window.createSound = function(button) {
  const music=document.createElement('audio');
  music.preload='none';
  music.src=window.midnightAudio;
  music.hidden=true;
  document.body.append(music);
  let ctx,bus,noise,enabled=false,mode='',left=0,started=0,lastCheck=0;
  function status(on) {
    enabled=on;
    const label=on?'Выключить звук':'Включить звук';
    button.setAttribute('aria-pressed',String(on));
    button.setAttribute('aria-label',label);
    button.title=label+' (M)';
  }
  function stop(){
    status(false); music.pause();
    if(bus)bus.gain.setTargetAtTime(0,ctx.currentTime,.017);
  }
  function play(){
    music.play().catch(e=>{
      if(e.name!=='AbortError' && enabled){
        stop(); button.title='Не удалось включить звук. Нажмите ещё раз';
      }
    });
  }
  function position(){
    if(mode==='waiting') return 84;
    if(mode==='final') return Math.max(0,60-left);
    const elapsed=(performance.now()-started)/1000;
    return elapsed<24 ? 60+elapsed : 84;
  }
  function seek(){
    if(music.readyState>=1) music.currentTime=position();
    lastCheck=performance.now();
  }
  music.addEventListener('loadedmetadata',seek);
  music.addEventListener('ended',()=>{if(enabled){music.currentTime=84;play()}});
  button.onclick=()=>{
    if(enabled){stop();return}
    status(true);
    if(mode==='newyear' && performance.now()-started>24000) started=performance.now();
    seek(); play();
    if(!window.AudioContext)return;
    if(!ctx){
      ctx=new AudioContext();
      bus=ctx.createGain();bus.connect(ctx.destination);
      noise=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*2.8),ctx.sampleRate);
      const data=noise.getChannelData(0);
      for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
    }
    ctx.resume().catch(()=>{});
    bus.gain.setTargetAtTime(.55,ctx.currentTime,.02);
  };
  function boom(x,style) {
    if(!enabled||!bus||ctx.state!=='running') return;
    const time=ctx.currentTime+.1+Math.random()*.19;
    const pan=ctx.createStereoPanner();pan.pan.value=x*.84;pan.connect(bus);
    function puff(start,amp,high,low,duration){
      const src=ctx.createBufferSource(),gain=ctx.createGain(),filter=ctx.createBiquadFilter();
      src.buffer=noise; src.playbackRate.value=.85+Math.random()*.24;
      filter.type='lowpass';filter.frequency.setValueAtTime(high,start);
      filter.frequency.exponentialRampToValueAtTime(low,start+duration*.3);
      gain.gain.setValueAtTime(.0001,start);
      gain.gain.exponentialRampToValueAtTime(amp,start+.006);
      gain.gain.exponentialRampToValueAtTime(.0001,start+duration);
      src.connect(filter).connect(gain).connect(pan);
      src.start(start,Math.random()*.21,duration);
    }
    puff(time,.45,1100,85,1.64);
    puff(time+.18,.18,315,72,1.85);
    puff(time+.39,.085,525,92,1.32);
    const sub=ctx.createOscillator(),env=ctx.createGain();
    sub.frequency.setValueAtTime(115+style*5,time);
    sub.frequency.exponentialRampToValueAtTime(46,time+.175);
    env.gain.setValueAtTime(.085,time);env.gain.exponentialRampToValueAtTime(.0001,time+.53);
    sub.connect(env).connect(pan);sub.start(time);sub.stop(time+.55);
    for(let i=0;i<(style===0?16:5);i++) puff(time+.15+Math.random()*1.2,.024+Math.random()*.03,7200,930,.09);
  }
  return {
    boom,
    sync(phase,seconds) {
      left=seconds;
      if(phase!==mode){
        const segue=mode==='final' && phase==='newyear';
        mode=phase; started=performance.now();
        if(enabled && (!segue||Math.abs(music.currentTime-60)>.16)) seek();
      }
      if(!enabled||performance.now()-lastCheck<950)return;
      lastCheck=performance.now();
      if(mode==='final' && Math.abs(music.currentTime-position())>.18)seek();
      if(music.paused && !document.hidden)play();
    }
  };
};

;
'use strict';
window.villageLights = function(canvas) {
  const c=canvas.getContext('2d'), tau=2*Math.PI, sin=Math.sin;
  const bulbs=[], windows=[
    [55,595,109],[164,633,71],[29,774,135],[150,793,98],
    [645,790,56],[642,828,97],[751,825,38],[798,815,32],
    [1017,819,38],[1112,821,47],[1175,781,63],[1175,816,100],
    [1260,807,45],[1320,767,64],[1350,724,50],[1390,766,71]
  ];
  const chimneys=[[340,747,.44],[598,719,1],[770,755,.55],[1081,760,.49],[1219,706,1.14],[1418,655,1.32]];
  const paths=[
    [[431,543],[453,536],[474,521]],[[419,580],[467,560],[482,550]],
    [[432,566],[457,580],[508,598]],[[390,639],[445,610],[471,632],[511,652],[526,641]],
    [[365,691],[436,656],[495,691],[543,705]],[[371,731],[427,716],[486,681]],
    [[351,751],[414,770],[476,726],[546,767]],[[341,808],[393,829],[466,792],[526,829],[575,823]]
  ];
  const tint=['#ffb337','#ffe395','#ff6632','#ffce57','#a8ffeb'];
  function glow(color,core){
    const s=document.createElement('canvas');s.width=s.height=96;
    const g=s.getContext('2d'),r=g.createRadialGradient(48,48,0,48,48,48);
    r.addColorStop(0,core?'white':color); r.addColorStop(core?.09:.22,color+'af');
    r.addColorStop(.48,color+'3d');r.addColorStop(1,color+'00');
    g.fillStyle=r;g.fillRect(0,0,96,96);return s;
  }
  const haze=glow('#afcffb',false), warm=glow('#ff9336',false), stars=tint.map(x=>glow(x,true));
  paths.forEach((p,row)=>{
    let step=0;
    for(let j=1;j<p.length;j++){
      const [x,y]=p[j-1],dx=p[j][0]-x,dy=p[j][1]-y, n=Math.ceil(Math.hypot(dx,dy)/10);
      for(let k=0;k<n;k++)bulbs.push([x+dx*k/n,y+dy*k/n,row*.69+(step++)*.3,step%5]);
    }
  });
  function spot(img,x,y,w,h,a){
    c.globalAlpha=Math.min(1,a);c.drawImage(img,x-w/2,y-h/2,w,h);
  }
  return {
    resize(lite) {
      canvas.width=lite?790:1670;canvas.height=Math.round(canvas.width*.62*941/1670);
      c.setTransform(canvas.width/1670,0,0,canvas.height/(941*.62),0,-canvas.height*.38/.62);
    },
    draw(t,beat,lite,burst){
      c.clearRect(0,350,1670,610);
      c.globalCompositeOperation='source-over';
      for(const [x,y,s] of chimneys) {
        const count=lite?12:32;
        for(let i=0;i<count;i++) {
          const p=(i/count+t*.168+x)%1, life=p*6;
          const drift=(Math.sin(t*.79+1.6)+1.7)*p*p*18+sin(t*1.28-life*1.7+x)*p*16;
          const w=(12+44*p)*s;
          spot(haze,x+drift*s,y-98*p*s,w,w*1.14,(1-p)**1.29*(lite?.7:.34));
        }
      }
      c.globalCompositeOperation='lighter';
      windows.forEach(([x,y,w],i)=>{
        const a=.28+.13*sin(t*1.56+i*73)+.06*sin(t*4.22+3*i)+.07*beat+.11*burst;
        spot(warm,x,y,w*1.24,w,a);
      });
      for(let i=0;i<bulbs.length;i+=lite?2:1){
        const [x,y,k,color]=bulbs[i], wave=(.5+.5*sin(t*3.36-k))**3;
        const size=12+24*wave+beat*6;
        spot(stars[color],x,y,size,size,.22+wave*.75);
      }
      spot(stars[1],454,480,128,128,.63+sin(t*2.8)*.15+beat*.22);
      spot(stars[1],453,479,174,6,.48);
      spot(stars[1],453,479,6,144,.49);
    }
  };
};

;
'use strict';
// The polar lights are integrated along a curtain of rays above the mountain layer.
function polarLights(canvas) {
  const gl = canvas.getContext('webgl2', {alpha:false, antialias:false, depth:false, powerPreference:'high-performance'});
  if (!gl) throw Error('WebGL2 unavailable');
  const program = gl.createProgram();
  function shader(type, code) {
    const s = gl.createShader(type);
    gl.shaderSource(s, '#version 300 es\n'+code);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s));
    gl.attachShader(program,s);
  }
  shader(gl.VERTEX_SHADER,`
    out vec2 uv;
    void main() {
      vec2 p = vec2((gl_VertexID<<1)&2, gl_VertexID&2);
      uv = vec2(p.x, 1.-p.y);
      gl_Position = vec4(p*2.-1.,0.,1.);
    }`);
  shader(gl.FRAGMENT_SHADER,`
    precision highp float;
    in vec2 uv;
    out vec4 pixel;
    uniform float time;
    uniform vec2 cursor;
    float hash(float x) { return fract(sin(mod(x,512.)*31.717)*2271.381); }
    float noise(float x) {
      float i=floor(x), f=fract(x);
      return mix(hash(i),hash(i+1.),f*f*(3.-2.*f));
    }
    void main() {
      vec2 p = uv + cursor*.006;
      float side = abs(p.x-.5)*2.;
      float t = time*.33;
      float heat = .5+.5*sin(time*.089);
      vec3 light = vec3(0.);
      for(int j=0;j<4;j++){
        float k = float(j);
        float x = p.x*6. + k*17. + sin(t+k)*.43 + (p.y-.4)*(p.x-.5)*3.1;
        float edge = .54 - k*.136 + .112*sin(x*1.47+t) + .049*sin(x*3.2-t*1.5)
                    + .069*noise(x*3.+t*.46) + .019*noise(x*8.-t);
        edge += .04*sin(7.*x+t)*sin(x*2.-t);
        float d = edge-p.y;
        float ray = .13 + .46*noise(18.*x-t*3.) + .31*noise(54.*x+t*2.) + .17*noise(131.*x-t);
        float glow = smoothstep(-.045,.014,d)*exp(-abs(d)*16.);
        float veil = smoothstep(-.014,.04,d)*exp(-abs(d)*5.)*ray;
        vec3 low = mix(vec3(.018,1.,.52),vec3(.06,.37,1.),.17*k+.21*(1.+sin(x+t)));
        vec3 high = mix(vec3(.51,.08,1.),vec3(1.,.12,.42),.5*heat+.19*(1.+sin(x*2.+t)));
        vec3 color = mix(low, high, smoothstep(.01,.232,d));
        light += color * (.48*glow+veil)*(.34+.86*noise(x*1.4-t*.77));
      }
      float openSky=smoothstep(.12,.6,length(vec2(side,(p.y-.37)*2.1)));
      light *= (.14+openSky*.96)*.95;
      light += vec3(.12,.17,.42)*smoothstep(.25,1.,side)*(.5+.5*sin(uv.x*8.+t));
      pixel = vec4(light,1.);
    }`);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const uniform = key => gl.getUniformLocation(program,key);
  const time = uniform('time'), cursor = uniform('cursor');
  return (t,x,y) => {
    gl.viewport(0,0,canvas.width,canvas.height);
    gl.uniform1f(time,t);
    gl.uniform2f(cursor,x,y);
    gl.drawArrays(gl.TRIANGLES,0,3);
  };
}

window.createSky = function(boom) {
  const $ = id => document.getElementById(id);
  const sky = $('sky'), ctx = sky.getContext('2d'), canvas = $('salute'), fx = canvas.getContext('2d');
  const land = $('landscape'), stars = $('stars'), curtain = $('aurora');
  const village=window.villageLights($('lights'));
  const ridge=$('ridge');
  let render,manual=false,slow=0,lastFrame=0,lastVillage=-1,lastAurora=-1,burst=0;
  let lite=document.body.hasAttribute('data-lite') || location.hash==='#lite' || navigator.hardwareConcurrency<=4 ||
    navigator.deviceMemory<=4 || matchMedia('(pointer:coarse) and (max-width: 950px)').matches;
  function init() {
    try { render = polarLights(curtain); curtain.classList.remove('fallback'); }
    catch(e) { render = null; curtain.classList.add('fallback'); console.warn(e.message); }
  }
  if(!lite) init();
  else curtain.classList.add('fallback');
  curtain.addEventListener('webglcontextlost',e=>{e.preventDefault(); render=null; curtain.classList.add('fallback')});
  curtain.addEventListener('webglcontextrestored',init);

  const pi = Math.PI, tau = pi*2, sin = Math.sin, cos = Math.cos, rand = Math.random;
  const limit = x => Math.min(1,Math.max(0,x));
  // A single small texture for phones. The compositor moves it without a shader.
  const veil=$('veil').getContext('2d');
  veil.globalCompositeOperation='lighter';
  for(let i=0;i<3;i++) {
    const stripe=veil.createLinearGradient(0,-135,0,8);
    stripe.addColorStop(0,'#48109600');
    stripe.addColorStop(.52,'#7540e5a5');
    stripe.addColorStop(.81,'#0d98dfce');
    stripe.addColorStop(.93,i===0?'#00fcb7':'#4995ff');
    stripe.addColorStop(1,'#1dbbff00');
    for(let x=0;x<480;x++){
      const u=x/480,a=u*12+i*4;
      veil.save();
      veil.globalAlpha=(.18+.44*rand()+.27*sin(a*4)**2)*(.19+.81*limit(Math.abs(u-.5)*3));
      veil.translate(x,125-30*i+21*sin(a)+7*cos(a*2.37)+2*sin(a*8));
      veil.transform(1,0,(.5-u)*.5,1,0,0);
      veil.fillStyle=stripe;veil.fillRect(0,-135,1.5,143);veil.restore();
    }
  }
  let width,height,dpr,radius,cy,scale,mx=0,my=0,px=0,py=0;
  function resize() {
    width = innerWidth; height = innerHeight;
    dpr = Math.min(devicePixelRatio, lite?1:2, Math.sqrt((lite?510000:4300000)/(width*height)));
    for (const c of [sky,canvas]) {
      c.width = Math.round(width*dpr); c.height = Math.round(height*dpr);
      c.getContext('2d').setTransform(dpr,0,0,dpr,0,0);
    }
    const ratio = Math.min(dpr, (lite?480:1600)/Math.max(width,height));
    curtain.width = Math.round(width*ratio); curtain.height = Math.round(height*ratio);
    radius = $('final').offsetWidth*260/600;
    cy = height*.4;
    scale = Math.min(1.7,Math.max(.65,height/900));
    village.resize(lite);
    document.body.classList.toggle('lite',lite);
    $('eco').setAttribute('aria-pressed',String(lite));
    $('eco').title = (lite?'Включить полную графику':'Облегчённый режим')+' (L)';
    lastVillage=lastAurora=-1;
  }
  function quality(low) {
    lite=low;
    if(lite) curtain.classList.add('fallback');
    else if(!render) init();
    else curtain.classList.remove('fallback');
    resize();
  }
  $('eco').onclick=()=>{manual=true;quality(!lite)};
  resize();
  // Warm the shader before the last minute. Its canvas stays hidden until the transition.
  if (render) render(0,0,0);
  addEventListener('resize',resize);
  addEventListener('pointermove',e=>{ mx = e.clientX/width*2-1; my=e.clientY/height*2-1; });
  document.documentElement.addEventListener('pointerleave',()=>{ mx=0; my=0; });

  function glints(layer,points) {
    for(const [x,y,size] of points) {
      const el = document.createElement('i');
      el.className='light';
      el.style.cssText='left:'+x/16.71+'%;top:'+y/9.41+'%;--w:'+size/16.71+'%;--period:'+(1.1+rand()*2.4)+'s;animation-delay:-'+rand()*4+'s';
      layer.append(el);
    }
  }
  glints(land, [[1174,902,88],[237,764,76],[485,870,54],[747,856,38],[977,860,38],[53,668,25],[134,686,30],[189,698,25],[1174,808,48],[606,829,36]]);
  glints(stars, [[147,34,34],[330,300,30],[1123,94,28],[1304,30,24],[1576,28,37],[1424,281,35],[1540,385,32],[168,163,18]]);

  function sprite(core, color, spike = false) {
    const stamp=document.createElement('canvas');
    stamp.width=stamp.height=96;
    const g=stamp.getContext('2d'), grad=g.createRadialGradient(48,48,0,48,48,48);
    grad.addColorStop(0,'white'); grad.addColorStop(core,color);
    grad.addColorStop(core+.04,color+'66'); grad.addColorStop(.58,color+'1e'); grad.addColorStop(1,color+'00');
    g.fillStyle=grad; g.fillRect(0,0,96,96);
    if (spike) {
      g.translate(48,48);
      g.fillStyle='#fffbea';
      for(let i=0;i<4;i++) {
        g.rotate(pi/2); g.beginPath();g.moveTo(-2,0);g.lineTo(0,-45);g.lineTo(2,0);g.fill();
      }
    }
    return stamp;
  }
  const snow = sprite(.36,'#dbeeff'), mist = sprite(.06,'#badbff'), gold = sprite(.15,'#ffaf36');
  const spark = sprite(.075,'#ffe1a1',true), blue = sprite(.13,'#91eaff');
  function draw(g,img,x,y,size,a) {
    if (a<.008) return;
    g.globalAlpha = Math.min(1,a);
    g.drawImage(img,x-size/2,y-size/2,size,size);
  }
  const particles = Array.from({length:3400},()=>[rand(),rand(),rand(),rand(),rand()]);
  function snowfall(t) {
    const n = lite?88:Math.min(970,Math.floor(width*height/2750)+115);
    for(let i=0;i<n;i++) {
      const [u,v,z,b,f] = particles[i];
      const depth = z*z*z;
      const x = ((u+t*.004 + 1) % 1)*(width+120)-60+sin(t*(.28+b*.5)+v*50)*23-px*depth*30;
      const y = ((v+t*(.017+depth*.069+f*.018))%1)*(height+70)-35-py*depth*24;
      const fade = .33+.67*limit(Math.hypot((x/width-.5)*1.75,(y/height-.37)*2.7));
      const near = z>.957;
      draw(ctx, near ? mist : snow, x,y, (near ? 12+b*25 : 2.9+depth*9)*scale,fade*(near ? .37 : .55+.25*sin(v*100+t)));
    }
  }
  function vortex(t,age,left) {
    const cx=width*.5, progress = limit(age/1.45), strength = limit(1-left/11);
    const angle = left*tau/60-pi/2;
    const elapsed=Math.ceil(left)-left,beat=(1-elapsed)**4;
    const intensity=limit(age*1.7);
    const r=radius*(1-.77*(1-progress)**4);
    // Luminous orbital filaments trail the fine gold second hand.
    ctx.save(); ctx.translate(cx,cy);
    ctx.globalCompositeOperation='lighter';
    ctx.lineWidth=scale;
    for (let j=0;j<(lite?2:7);j++) {
      ctx.beginPath();
      for (let i=0;i<=260;i++) {
        const a=i*tau/260;
        const d=r*(1.067+.032*sin(a*3+t*(j%2?1:-1)+j*2)+.013*cos(a*7+j+t));
        ctx.lineTo(d*cos(a),d*sin(a));
      }
      ctx.strokeStyle=j%2?'#ffbf68':'#a4ecff';ctx.globalAlpha=.21*intensity;ctx.stroke();
    }
    for(let i=0;i<particles.length;i+=lite?9:1) {
      const [u,v,z,b,f]=particles[i];
      const tail=i<410, wide=i>=2000;
      const a=tail ? angle+u*u*1.65 : tau*u + t*(.16+.29*z)*(wide?-1:1)+strength*v*3;
      const dist=tail ? 1+(v-.5)*.094*u : wide ?
        1.06+v*v*(.48+strength*.43)+.06*sin(a*4+t+b*3) :
        1.065+(v-.5)*.102+.032*sin(a*3+t+f*2);
      const drift = .014*sin(t*2.1+40*v)+beat*strength*v*.085;
      const d=r*(dist+drift);
      const alpha=(.58+.42*cos(t*3+f*90))*intensity*(tail?1-u:wide?.84*(1-v):.78);
      const size=(b>.986?28:2+z*z*8)*(1+.45*strength)*scale;
      draw(ctx,b>.986?spark:f>.84 && !tail?blue:gold,cos(a)*d,sin(a)*d,size,alpha);
    }
    draw(ctx,gold,r*cos(angle),r*sin(angle),105*scale,intensity);
    draw(ctx,spark,r*cos(angle),r*sin(angle),84*scale,intensity);
    if(elapsed>0 && elapsed<.92) {
      const wave=r*(1+.41*(1-(1-elapsed)**2));
      ctx.beginPath();ctx.arc(0,0,wave,0,tau);
      ctx.strokeStyle='#ffe2a6';ctx.globalAlpha=.82*(1-elapsed)**2;
      ctx.lineWidth=(1.6+strength*2)*scale;ctx.stroke();
      for(let i=0;i<220;i+=lite?5:1) {
        const [u,v,b]=particles[i],d=wave+v*r*elapsed*.28,a=tau*u;
        draw(ctx,b>.91?spark:gold,d*cos(a),d*sin(a),scale*(4+16*b),.93*(1-elapsed)**2);
      }
    }
    ctx.restore();
  }

  const shells=[];
  const colors = ['#ffb125','#ff214c','#16bbff','#ff41ae','#8d49ff','#12ffac','#ff6326','#ffd452'];
  const flares = colors.map(c=>sprite(.135,c));
  let nextBurst = 0, seq = 0, lastFx=-1;
  function launch(t,instant) {
    const index = seq++ % 2;
    const narrow = width < height;
    const x = instant ? .21 : .095 + rand()*.155;
    const y = narrow ? (seq%4<2 ? .18 : .58) : instant ? .29 : .17+rand()*.24;
    const color = instant ? index ? 3 : 2 : (seq*3)%colors.length;
    const size = Math.min(width*.204,height*.307)*(instant?1:.56+rand()*.53);
    const rays = [];
    const count = lite?54:105 + Math.floor(rand()*70);
    const style=seq%5,ring=style===3;
    for(let i=0;i<count;i++){
      const a=tau*i/count, seed=rand();
      const shape=ring ? (i%3===0?.55:1)+rand()*.035 :
        style===4 ? .76+.24*cos(a*5)+rand()*.05 : Math.sqrt(1-rand()**2)*(.64+.44*rand());
      const s=size*shape;
      const hue=ring&&i%3===0 ? (color+3)%8 : seed>.85 ? 7 : style===2 && i%2 ? (color+2)%8 : color;
      rays.push([cos(a)*s,sin(a)*s,style===0?2.5+rand()*1.1:1.52+rand()*1.35,seed,hue]);
    }
    shells.push({x:width*(index?1-x:x),y:y*height,start:t+(instant?0:.8),rays,color,style,fired:false});
  }
  function fireworks(t,age) {
    if (t-lastFx<(lite?.032:.016)) return;
    lastFx=t;
    fx.clearRect(0,0,width,height); fx.globalCompositeOperation='lighter';
    if (t>=nextBurst) {
      if (seq===0) {
        launch(t,true); launch(t+.16,true);
        launch(t,false); launch(t+.29,false);
      } else launch(t,false);
      nextBurst=t+(age<16?(lite?.61:.31)+rand()*.22:1+rand()*1.3);
    }
    for(let j=shells.length-1;j>=0;j--){
      const shell = shells[j], {x,y,start,color,rays,style} = shell;
      const dt=t-start;
      if(dt>3.65){shells.splice(j,1);continue}
      if(dt<0){
        for(let k=0;k<30;k++){
          const p=-dt/.86+k*.009;
          draw(fx,gold,x+sin(p*5)*12*scale,y+(.95*height-y)*p**1.5,(19-k*.48)*scale,1-k/30);
        }
        continue;
      }
      if(!shell.fired) {shell.fired=true;burst=1;boom(2*x/width-1,style)}
      draw(fx,flares[color],x,y,(180+dt*450)*scale,.85*Math.exp(-dt*2.7));
      draw(fx,flares[color],x,height*.69,height*.74,.27*Math.exp(-dt*3));
      draw(fx,spark,x,y,140*scale,Math.exp(-dt*10));
      fx.strokeStyle=colors[color]; fx.lineWidth=1.45*scale;fx.lineCap='round';
      const spread=limit(dt*4);
      for(const [vx,vy,life,seed,hue] of rays) {
        if(dt>=life) continue;
        const k=1-Math.exp(-dt*1.85), gravity=height*(style===0?.064:.052);
        const dx=x+k*vx,dy=y+k*vy+dt*dt*gravity;
        const a=(1-(dt/life)**2)*(.82+.18*sin(dt*25+seed*168))*spread;
        const trail = Math.min(dt*.8,(style===0?.68:.28)+seed*.3);
        fx.strokeStyle=colors[hue];fx.lineWidth=scale*(1.2+seed*1.6);
        const steps=lite?2:5;
        for (let part=0;part<steps;part++) {
          const t0=dt-trail*part/steps,t1=dt-trail*(part+1)/steps;
          const s0=1-Math.exp(-t0*1.85),s1=1-Math.exp(-t1*1.85);
          fx.globalAlpha=a*(1-part/steps)**1.45; fx.beginPath();
          fx.moveTo(x+s0*vx,y+s0*vy+t0*t0*gravity);
          fx.lineTo(x+s1*vx,y+s1*vy+t1*t1*gravity);fx.stroke();
          if(seed>.68&&!lite) draw(fx,flares[hue],x+s1*vx,y+s1*vy+t1*t1*gravity,10*scale,a*.55);
        }
        draw(fx,flares[hue],dx,dy,scale*(14+seed*25),a*.86);
        if(seed>.89) draw(fx,spark,dx,dy,25*scale,a);
      }
    }
  }

  function midnight(t) {
    // The bezel bursts into the foreground and dissolves into falling gold.
    const end = limit(t/3.65);
    const d = radius*(1+2.5*(1-Math.exp(-t*1.65)));
    for(let i=0;i<1700;i+=lite?6:1){
      const [u,v,z,b,f]=particles[i];
      const a = u*tau + v*t*.13;
      const dist = radius*.96 + (d-radius)*v;
      const x=width*.5+dist*cos(a),y=cy+dist*sin(a)+radius*t*t*.095;
      if(x<0 || x>width || y<0 || y>height) continue;
      const fade=(1-end*end)*(.6+.4*sin(b*60+t*9));
      draw(ctx, f>.94 ? spark : gold,x,y,(f>.94 ? 27 : 4+z*12)*scale,fade);
    }
  }

  return {
    get lite(){return lite},
    reset() { shells.length=0;nextBurst=0;seq=0;lastFx=-1;lastAurora=-1;fx.clearRect(0,0,width,height); },
    draw(t,phase,age,left,reduce) {
      const dt=t-lastFrame;lastFrame=t;
      if(!manual&&!lite&&!reduce&&dt<.3) {
        slow=Math.max(0,slow+(dt>.055?1:-.5));
        if(slow>22) quality(true);
      }
      if (reduce) { t=0; px=py=0; }
      else if(lite) {px=py=0}
      else {px+=(mx-px)*.055;py+=(my-py)*.055}
      ridge.style.transform='translate3d('+(-px*5)+'px,'+(-py*3)+'px,0)';
      stars.style.transform='translate3d('+(-px*2)+'px,'+(-py*2)+'px,0)';
      land.style.transform='translate3d('+(-px*Math.min(12,width*.01))+'px,'+(-py*Math.min(7,height*.014))+'px,0)';
      ctx.clearRect(0,0,width,height);
      const beat=phase==='final'&&!reduce ? (1-Math.ceil(left)+left)**5 : 0;
      burst*=Math.exp(-dt*3);
      if(!lite && render && t!==lastAurora) {
        render(t,px,py);
        lastAurora=t;
      }
      if(t-lastVillage>(lite?.079:.032)||lastVillage<0) {
        village.draw(t,beat,lite,burst);lastVillage=t;
      }
      if(phase==='newyear' && !reduce) {
        fireworks(t,age);
        if(age<3.65) midnight(age);
      }
      if(phase==='final') vortex(t,reduce?2:age,reduce?60:left);
      snowfall(t);
    }
  };
};

;
'use strict';
(() => {
  const $ = id => document.getElementById(id);
  const body = document.body;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const units = ['days','hours','minutes','seconds'].map($);
  const names = [['день','дня','дней'],['час','часа','часов'],['минута','минуты','минут'],['секунда','секунды','секунд']];
  function label(n, i) {
    const k = n % 10;
    return names[i][n % 100 >= 11 && n % 100 <= 14 ? 2 : k === 1 ? 0 : k >= 2 && k <= 4 ? 1 : 2];
  }

  const ticks = [];
  for (let i = 0; i < 60; i++) {
    const a = i * Math.PI / 30;
    const xy = r => [Math.sin(a)*r,-Math.cos(a)*r].join(' ');
    ticks.push('M'+xy(241)+'L'+xy(i%5 ? 233 : 219));
    if (!(i % 5)) $('compass').insertAdjacentHTML('beforeend',
      '<use href="#gem" transform="rotate('+i*6+') translate(0 -270) scale('+(i%15 ? .5 : 1.05)+')"/>');
  }
  $('ticks').setAttribute('d', ticks.join(''));

  const sound = window.createSound($('sound'));
  function button(id, on, hint) {
    $(id).setAttribute('aria-pressed', String(on));
    $(id).setAttribute('aria-label', hint);
    $(id).title = hint + (id === 'screen' ? ' (F)' : ' (M)');
  }
  if (!document.fullscreenEnabled) $('screen').hidden = true;
  $('screen').onclick = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch { $('screen').title = 'Для полного экрана нажмите F11'; }
  };
  document.addEventListener('fullscreenchange', () => {
    const on = !!document.fullscreenElement;
    button('screen',on,on ? 'Выйти из полного экрана' : 'На весь экран');
  });

  let demoEnd = null, demoAfter = false, phase = '', lastNumber = -1, phaseStart = 0;
  const preview = $('preview');
  const help = $('helpButton'), panel = $('helpPanel');
  $('screenHint').hidden = $('screen').hidden;
  for (const [i,id] of ['sound','screen','eco'].entries()) {
    const icon=$(id).querySelector('svg').cloneNode(true);
    icon.querySelector('.on')?.remove();
    icon.setAttribute('aria-hidden','true');
    panel.querySelectorAll('kbd')[i].after(icon);
  }
  function showHelp(open) {
    panel.hidden = !open;
    help.setAttribute('aria-expanded',String(open));
  }
  help.onpointerenter = e => { if (e.pointerType === 'mouse') showHelp(true); };
  $('helpAnchor').onpointerleave = e => { if (e.pointerType === 'mouse') showHelp(false); };
  help.onfocus = () => { if (help.matches(':focus-visible')) showHelp(true); };
  help.onclick = e => showHelp(e.pointerType === 'mouse' || panel.hidden);
  $('helpAnchor').onfocusout = e => {
    if (!$('helpAnchor').contains(e.relatedTarget)) showHelp(false);
  };
  document.addEventListener('pointerdown',e => {
    if (!panel.hidden && !$('helpAnchor').contains(e.target)) showHelp(false);
  });
  const realTimeLeft = () => new Date(2027,0,1).getTime() - Date.now();
  const locked = ms => ms <= 600000 && ms > -600000;
  function demo(enabled) {
    const ms = realTimeLeft();
    if (enabled && locked(ms)) return;
    demoAfter = ms <= 0;
    demoEnd = enabled ? performance.now()+60000 : null;
    body.classList.toggle('demo',enabled);
    phase = '';
  }
  preview.onclick = () => demo(!demoEnd);
  addEventListener('keydown', e => {
    if (e.repeat || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.code === 'Escape' && !panel.hidden) {
      showHelp(false);
      return;
    }
    if (e.code === 'KeyF') $('screen').click();
    if (e.code === 'KeyL') $('eco').click();
    if (e.code === 'KeyM') $('sound').click();
    if (e.code === 'Escape' && demoEnd) demo(false);
  });

  const sky = window.createSky(sound.boom);
  function animate(el,frames,ms) {
    if (!reduce.matches) el.animate(frames,{duration: ms, easing:'cubic-bezier(.2,.65,.28,1)'});
  }
  function change(next,t) {
    phaseStart = t; phase = next; lastNumber = -1;
    body.dataset.phase = next;
    for (const section of document.querySelectorAll('section')) section.inert = section.id !== next;
    preview.querySelector('span').textContent = demoEnd
      ? (demoAfter ? 'Завершить повтор' : 'Выйти из демо')
      : (next === 'waiting' ? 'Демо последней минуты' : 'Повторить отсчёт');
    sky.reset();
    if (next === 'newyear') {
      animate($('flash'),[{opacity:.95},{opacity:0}],1550);
    }
    if (next === 'final') {
      animate($('flash'),[{opacity:0},{opacity:.39,offset:.18},{opacity:0}],1300);
    }
  }
  function tick(n) {
    lastNumber = n;
    if (phase === 'waiting') {
      const values = [Math.floor(n/86400), Math.floor(n/3600)%24, Math.floor(n/60)%60, n%60];
      $('days').hidden = !values[0];
      values.forEach((v,i) => {
        const el = units[i], number = String(v).padStart(2,'0');
        if (el.firstElementChild.textContent !== number) {
          el.firstElementChild.textContent = number;
          el.lastElementChild.textContent = label(v,i);
        }
      });
    } else if (phase === 'final') {
      $('count').textContent = n;
      $('unit').textContent = label(n,3);
      animate($('count'),[{transform:'scale('+(n<=10?1.28:1.165)+')',opacity:.77},{transform:'scale(1)',opacity:1}],740);
    }
  }
  let lastDraw = -100;
  function update(t) {
    // Construct in local time so timezone changes and sleep never accumulate error.
    const real = realTimeLeft();
    const blocked = locked(real);
    if (preview.hidden !== blocked) preview.hidden = blocked;
    if (preview.disabled !== blocked) preview.disabled = blocked;
    if (demoEnd && (blocked || demoAfter !== (real <= 0) || t >= demoEnd + 24000)) demo(false);
    const remain = demoEnd ? Math.min(60000, demoEnd - performance.now()) : real;
    const next = remain > 60000 ? 'waiting' : remain > 0 ? 'final' : 'newyear';
    const n = Math.max(0, Math.ceil(remain/1000));
    if (next !== phase) change(next,t);
    sound.sync(next,remain/1000);
    if (lastNumber !== n) tick(n);
    if (t-lastDraw < (reduce.matches ? 240 : sky.lite ? 32 : phase === 'waiting' ? 31 : 13)) {
      requestAnimationFrame(update);
      return;
    }
    if (phase === 'final') {
      const sweep = reduce.matches ? n : remain/1000;
      $('arc').setAttribute('stroke-dasharray',sweep+' 60');
      $('needle').setAttribute('transform','rotate('+sweep*6+')');
    }
    sky.draw(t/1000,phase,(t-phaseStart)/1000,remain/1000,reduce.matches);
    lastDraw = t;
    requestAnimationFrame(update);
  }
  update(performance.now());
})();
