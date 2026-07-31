/* ---------- Stars ---------- */

for(let i=0;i<250;i++){

const star=document.createElement("div");

star.className="star";

star.style.left=Math.random()*100+"vw";

star.style.top=Math.random()*100+"vh";

star.style.animationDelay=Math.random()*2+"s";

star.style.animationDuration=(1+Math.random()*3)+"s";

document.getElementById("background").appendChild(star);

}

/* ---------- Hearts ---------- */

setInterval(()=>{

const h=document.createElement("div");

h.className="floatHeart";

h.innerHTML="❤️";

h.style.left=Math.random()*100+"vw";

h.style.fontSize=(18+Math.random()*18)+"px";

h.style.animationDuration=(5+Math.random()*4)+"s";

document.body.appendChild(h);

setTimeout(()=>{

h.remove();

},9000);

},500);
/* ===== Loader ===== */

window.onload = function(){

setTimeout(function(){

document.getElementById("loader").style.opacity="0";

setTimeout(function(){

document.getElementById("loader").style.display="none";

},1000);

},3500);

};