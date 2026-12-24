const progress=document.querySelector('.progress');
const reveals=[...document.querySelectorAll('.reveal')];
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.13});
reveals.forEach(el=>observer.observe(el));
function onScroll(){const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+'%';document.documentElement.style.setProperty('--scroll',scrollY)}
addEventListener('scroll',onScroll,{passive:true});onScroll();

const gift=document.getElementById('giftBox'),giftNote=document.getElementById('giftNote');
gift.addEventListener('click',()=>{gift.classList.toggle('open');giftNote.classList.toggle('show');burst(gift.getBoundingClientRect())});

const envelope=document.getElementById('envelope'),openBtn=document.getElementById('openLetter'),hint=document.getElementById('letterHint');
openBtn.addEventListener('click',()=>{const opened=envelope.classList.toggle('open');openBtn.innerHTML=opened?'CLOSE MY LETTER <span>♥</span>':'OPEN MY LETTER <span>♥</span>';hint.textContent=opened?'Read it slowly — every word is meant for you.':'A little keepsake, sealed with love.';if(opened)burst(envelope.getBoundingClientRect())});
envelope.addEventListener('click',()=>{if(!envelope.classList.contains('open'))openBtn.click()});

function burst(rect){for(let i=0;i<18;i++){const el=document.createElement('i');el.textContent=Math.random()>.35?'♥':'✦';el.style.cssText=`position:fixed;z-index:30;left:${rect.left+rect.width/2}px;top:${rect.top+rect.height/2}px;color:${Math.random()>.5?'#c52b48':'#e8c18d'};font-style:normal;pointer-events:none;font-size:${10+Math.random()*15}px;transition:transform 1.3s ease,opacity 1.3s ease`;document.body.appendChild(el);requestAnimationFrame(()=>{el.style.transform=`translate(${(Math.random()-.5)*300}px,${-70-Math.random()*260}px) rotate(${Math.random()*180}deg)`;el.style.opacity='0'});setTimeout(()=>el.remove(),1400)}}

// Gentle cursor-depth movement on large screens
if(matchMedia('(pointer:fine)').matches){document.querySelectorAll('.story-image,.memory-img').forEach(el=>{el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform=`perspective(900px) rotateY(${x*5}deg) rotateX(${-y*5}deg) scale(1.015)`});el.addEventListener('mouseleave',()=>el.style.transform='')})}

// Canvas snowfall
const canvas=document.getElementById('snow'),ctx=canvas.getContext('2d');let flakes=[];
function resize(){canvas.width=innerWidth*devicePixelRatio;canvas.height=innerHeight*devicePixelRatio;ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);flakes=Array.from({length:Math.min(100,Math.floor(innerWidth/12))},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:.5+Math.random()*2.2,s:.4+Math.random()*1.1,w:(Math.random()-.5)*.5}))}
function snow(){ctx.clearRect(0,0,innerWidth,innerHeight);ctx.fillStyle='rgba(255,245,240,.75)';flakes.forEach(f=>{ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,Math.PI*2);ctx.fill();f.y+=f.s;f.x+=f.w+Math.sin(f.y*.008)*.25;if(f.y>innerHeight+5){f.y=-5;f.x=Math.random()*innerWidth}if(f.x<0)f.x=innerWidth});requestAnimationFrame(snow)}
resize();addEventListener('resize',resize);snow();


// Background song: starts after the visitor taps the music control.
const bgMusic=document.getElementById('bgMusic');
const musicToggle=document.getElementById('musicToggle');
let fadeTimer=null;
function fadeMusic(target, duration=1200){
  clearInterval(fadeTimer);
  const start=bgMusic.volume, steps=24, delta=(target-start)/steps;
  let step=0;
  fadeTimer=setInterval(()=>{step++;bgMusic.volume=Math.max(0,Math.min(1,start+delta*step));if(step>=steps){clearInterval(fadeTimer);bgMusic.volume=target;if(target===0)bgMusic.pause()}},duration/steps);
}
async function startMusic(){
  try{bgMusic.volume=0;await bgMusic.play();fadeMusic(.62);musicToggle.classList.add('playing');musicToggle.setAttribute('aria-pressed','true');musicToggle.setAttribute('aria-label','Pause background music');musicToggle.querySelector('.music-label').textContent='OUR SONG IS PLAYING';}
  catch(err){musicToggle.querySelector('.music-label').textContent='TAP TO PLAY OUR SONG';}
}
musicToggle.addEventListener('click',()=>{if(bgMusic.paused)startMusic();else{fadeMusic(0);musicToggle.classList.remove('playing');musicToggle.setAttribute('aria-pressed','false');musicToggle.setAttribute('aria-label','Play background music');musicToggle.querySelector('.music-label').textContent='PLAY OUR SONG';}});
