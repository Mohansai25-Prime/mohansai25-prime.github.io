// Original canvas game. The monitor shows its title screen until a visitor opens it.
(() => {
  const get = id => document.getElementById(id);
  const play = get('play'), modal = get('arcade'), action = get('game-action');
  const other = document.querySelector('.game-open'), pause = modal.querySelector('.pause-game');
  const display = get('display').getContext('2d'), ctx = get('track').getContext('2d');
  const status = get('game-status'), reduce = matchMedia('(prefers-reduced-motion: reduce)');
  if (!display || !ctx || !modal.showModal) return;
  const rect = (c,x,y,w,h,color) => {
    c.fillStyle = color;
    c.fillRect(Math.round(x), Math.round(y), w, h);
  };
  const sprite = [
    '  oo        oo  ',
    '  oso      oso  ',
    '  ossooooossos  ',
    ' oooooooooooooo ',
    ' oooooooooooooo ',
    'ooowwooooowwoooo',
    'ooowbooooobwoooo',
    'ooobbooooobboooo',
    'oorrwwwwwwwwrroo',
    ' owwwbbbbbbwwwo ',
    '  owwwbbbbwwwo  ',
    '   oswwwwwwso   ',
    '   ossssssssso  ',
    '   oo      oo   '
  ];
  const palette = {o:'#ff8e38',s:'#ed582d',w:'#fff2c2',b:'#261c33',r:'#ff5244'};
  function fox(c,x,y,d,blink=false,stride=0) {
    sprite.forEach((line,j)=>[...line].forEach((key,i)=>{
      if(key===' ') return;
      if(blink && j>=5 && j<7 && (key==='w'||key==='b')) key='o';
      const step = j===13 ? (i<8 ? stride : -stride) : 0;
      rect(c,x+(i+step)*d,y+j*d,d,d,palette[key]);
    }));
  }
  function hills(c,width,scroll,base) {
    const sky=c.createLinearGradient(0,0,0,base);
    sky.addColorStop(0,'#11182e');sky.addColorStop(.57,'#2b2c55');sky.addColorStop(1,'#824268');
    rect(c,0,0,width,160,sky);
    for(let i=1;i<=31;i++){
      const x=(i*117+7)%width,y=(i*53+19)%(base-24);
      rect(c,x,y,2,2,i%3?'#8a86ba':'#ffe2b2');
      if(i%8===0){rect(c,x-2,y,6,2,'#ffe8b1');rect(c,x,y-2,2,6,'#ffe8b1');}
    }
    for(let layer=0;layer<2;layer++){
      const step=5, shift=Math.floor(scroll*(layer?0.38:0.17)/step);
      for(let i=0;i<=width/step;i++){
        const n=i+shift;
        const v=layer? 13+8*Math.sin(n*.29)+3*Math.sin(n*1.3):26+10*Math.cos(n*.31)+8*Math.sin(n*.7);
        const h=step*Math.round(v/step);
        rect(c,i*step,base-h,step,h,layer?'#1b2039':'#3d3762');
      }
    }
  }
  const letters={P:[30,17,17,30,16,16,16],L:[16,16,16,16,16,16,31],A:[14,17,17,31,17,17,17],Y:[17,17,10,4,4,4,4]};
  function title(t=0) {
    hills(display,240,0,160);
    fox(display,80,22-8*Math.sin(Math.PI*t),5,t>.49&&t<.59);
    for(let k=0;k<5;k++)rect(display,78+k*3,114+Math.abs(k-2)*3,3,15-Math.abs(k-2)*6,'#ffba57');
    [...'PLAY'].forEach((char,i)=>letters[char].forEach((row,y)=>{
      for(let j=0;j<5;j++) if(row&(16>>j))rect(display,103+i*18+j*3,111+y*3,3,3,'#ffefc4');
    }));
  }
  let animation;
  function wave(){
    if(reduce.matches || animation) return;
    const start=performance.now();
    function step(now){
      const t=Math.min(1,(now-start)/660);
      title(t);
      animation=t<1?requestAnimationFrame(step):null;
    }
    animation=requestAnimationFrame(step);
  }
  play.addEventListener('pointerenter',wave);
  play.addEventListener('focus',wave);
  title();
  play.hidden=other.hidden=false;
  document.querySelector('div.tube').hidden=true;
  let state='ready',frame,last,score,world,altitude,speed,obstacles,upNext;
  let best=0;
  try { best=Number(localStorage.getItem('pixel-hop-best'))||0; }catch{}
  function reset() {
    score=world=altitude=speed=0;
    obstacles=[{x:301,scored:false}];upNext=535;
    draw();
  }
  function draw(){
    hills(ctx,320,world,132);
    rect(ctx,0,132,320,28,'#161a30');
    rect(ctx,0,132,320,3,'#ff9575');
    for(let i=0;i<18;i++)rect(ctx,i*20-Math.round(world%20),139+(i%2)*6,6,3,'#393354');
    for(const {x} of obstacles){
      for(let k=0;k<6;k++){
        rect(ctx,x+k*2,128-k*4,24-k*4,4,'#ff5677');
        rect(ctx,x+k*2,128-k*4,4,4,'#ffd1a9');
      }
    }
    fox(ctx,44,104-altitude,2,false,altitude?0:Math.floor(world/15)%2);
    ctx.fillStyle='#fff5d5';ctx.font='bold 12px monospace';ctx.textAlign='left';
    ctx.fillText('SCORE '+score,13,20);ctx.textAlign='right';ctx.fillText('BEST '+best,307,20);
  }
  function change(next){
    state=next;
    cancelAnimationFrame(frame);
    const running=state==='run';
    const labels={ready:'Start game',run:'Jump',paused:'Resume',end:'Play again'};
    action.classList.toggle('playing',running);
    action.setAttribute('aria-label',labels[state]);
    action.textContent=running?'':labels[state];
    pause.disabled=state==='ready'||state==='end';
    pause.textContent=state==='paused'?'Resume':'Pause';
    status.textContent=({ready:'Ready to play',run:'Jump to clear the spikes',paused:'Game paused',end:'Score '+score+' · Best '+best})[state];
    if(running) {
      last=performance.now();
      frame=requestAnimationFrame(tick);
    }
  }
  function tick(now){
    const dt=Math.min(.035,(now-last)/1000);
    last=now;
    const distance=(145+Math.min(76,score*4))*dt;
    world+=distance;
    speed-=760*dt;
    altitude=Math.max(0,altitude+speed*dt);
    if(!altitude) speed=0;
    if(world+320>=upNext){
      obstacles.push({x:upNext-world,scored:false});
      upNext+=210+Math.floor(55*Math.random());
    }
    obstacles=obstacles.filter(o=>o.x>-25);
    for(const obstacle of obstacles) {
      obstacle.x-=distance;
      const overlap=Math.min(71-obstacle.x,obstacle.x+24-49);
      if(overlap>0 && altitude+1<Math.min(23,overlap*2)) {
        if(score>best){best=score;try{localStorage.setItem('pixel-hop-best',String(best))}catch{}}
        draw();
        change('end');return;
      }
      if(!obstacle.scored && obstacle.x+24<49){obstacle.scored=true;score++;}
    }
    draw();
    frame=requestAnimationFrame(tick);
  }
  function input(){
    if(state==='run'){if(altitude===0) speed=308;return}
    if(state!=='paused') reset();
    change('run');
    action.focus({preventScroll:true});
  }
  function open(){
    reset();change('ready');modal.showModal();
    action.focus({preventScroll:true});
  }
  [play,other].forEach(b=>b.addEventListener('click',open));
  action.addEventListener('click',input);
  modal.addEventListener('keydown',event=>{
    if((event.code==='Space' && event.target===action)||event.code==='ArrowUp'){
      event.preventDefault();
      if(!event.repeat) input();
    }
  });
  pause.addEventListener('click',()=>{
    if(state==='paused') input();
    else if(state==='run') change('paused');
  });
  modal.querySelector('.close-game').addEventListener('click',()=>modal.close());
  modal.addEventListener('close',()=>change('ready'));
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden&&state==='run') change('paused');
  });
})();
