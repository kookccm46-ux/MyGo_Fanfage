const panels=[...document.querySelectorAll('.panel')],intro=document.querySelector('#intro'),anim=document.querySelector('#anim'),game=document.querySelector('#gamevid'),live=document.querySelector('#livevid');
let stage=0,open=0,title=0,split=0,color=0;
const clamp=n=>Math.max(0,Math.min(1,n));
function go(n){stage=Math.max(0,Math.min(4,n));
panels[stage].scrollIntoView({behavior:'smooth'});
if(stage===1)anim.play().catch(()=>{});
if(stage===2){game.play().catch(()=>{});
document.querySelector('#game').classList.add('playing')}
if(stage===3){const el=document.querySelector('#live');
el.classList.add('open');
if(!live.paused&&!live.ended)return;
live.play().catch(()=>{});
setTimeout(()=>el.classList.add('active'),300)}}intro.addEventListener('ended',()=>document.querySelector('.hero').classList.add('done'));
anim.addEventListener('ended',()=>document.querySelector('.animation').classList.add('ready'));
game.addEventListener('ended',()=>document.querySelector('#game').classList.add('ready'));
live.addEventListener('ended',()=>document.querySelector('#live').classList.add('finished'));
function wheel(e){e.preventDefault();
const d=Math.sign(e.deltaY);
if(d>0){if(stage===0){intro.playbackRate=1.2;
if(intro.ended)go(1);
else intro.play().catch(()=>{})}
else if(stage===1){if(document.querySelector('.animation').classList.contains('ready'))go(2)}
else if(stage===2){if(game.ended){go(3)}
else{game.playbackRate=Math.min(1.5,game.playbackRate+0.1);
game.play().catch(()=>{})}}
else if(stage===3){const el=document.querySelector('#live');
if(!el.classList.contains('open')){open=1;
go(3);
el.classList.add('open');
live.play().catch(()=>{});
setTimeout(()=>el.classList.add('active'),350)}
else if(!live.ended){const dur=Number.isFinite(live.duration)?live.duration:60;
title=clamp(title+.10);
el.querySelector('h1').style.opacity=String(title);
if(title>=1){split=clamp(split+.12*Math.min(2,dur/60));
el.classList.toggle('split',split>=1);
const words=el.querySelectorAll('h1 span');
words[0].style.transform=`translateX(${-35*split}vw)`;
words[1].style.transform=`translateX(${35*split}vw)`;
words.forEach(word=>word.style.opacity=String(1-split))}}
else{color=clamp(color+.14);
el.style.background=`rgb(${255-255*color},${255-119*color},${255-68*color})`;
if(color>=1){go(4);
document.querySelector('.discography').classList.add('show')}}}
else if(stage===4){document.querySelector('.discography').classList.add('show')}}
else if(stage>0){go(stage-1)}}window.addEventListener('wheel',wheel,{passive:false});
const albums=Array.from({length:12},(_,i)=>`<img src="assets/album${i+1}.png" alt="MyGO!!!!! album ${i+1}">`).join('');
document.querySelector('#track').innerHTML=albums+albums;
document.querySelector('#trackcopy').innerHTML=albums+albums;







const siteHeader=document.querySelector('header');
function updateHeaderSurface(){siteHeader.classList.toggle('header-transparent',window.scrollY>=window.innerHeight*.65)}
window.addEventListener('scroll',updateHeaderSurface,{passive:true});window.addEventListener('resize',updateHeaderSurface);updateHeaderSurface();

