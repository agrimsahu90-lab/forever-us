const memories = [
{
date:"28 November 2021",
title:"The Day We First Talked ❤️",
img:"images/1.jpeg"
},
{
date:"1 February 2025",
title:"The Day I Said I Love You ❤️",
img:"images/2.jpeg"
},
{
date:"6 February 2025",
title:"Our Relationship Began 💞",
img:"images/3.jpeg"
},
{
date:"13 February 2025",
title:"Our First Kiss 💋",
img:"images/4.jpeg"
},
{
date:"19 February 2025",
title:"Another Beautiful Memory ❤️",
img:"images/5.jpeg"
},
{
date:"17 July 2026",
title:"Happy Girlfriend Day ❤️",
img:"images/6.jpeg"
}
];

let current = 0;
const carStops = [2,18,34,50,66,82];

// Loader
window.onload = function () {
    setTimeout(() => {
        document.getElementById("loader").style.opacity = "0";

        setTimeout(() => {
            document.getElementById("loader").style.display = "none";
            document.getElementById("passwordPage").style.display = "flex";
        },1000);

    },3000);
};

// Password
document.getElementById("unlockBtn").onclick = function(){

    if(document.getElementById("password").value==="060225"){

        document.getElementById("passwordPage").style.display="none";

        document.getElementById("intro").style.display="flex";

    }else{

        document.getElementById("error").innerHTML="Wrong Password ❤️";

    }

};

// Open Journey
document.getElementById("startJourney").onclick=function(){

    document.getElementById("intro").style.display="none";

    document.getElementById("timeline").style.display="flex";

    current=0;

    showMemory();

};

// Show Memory
function showMemory(){

    document.getElementById("memoryDate").innerHTML=memories[current].date;

    document.getElementById("memoryTitle").innerHTML=memories[current].title;

    document.getElementById("memoryImage").src=memories[current].img;

    document.getElementById("car").style.left=carStops[current]+"%";

}

// Next
document.getElementById("nextMemory").onclick=function(){

    if(current<memories.length-1){

        current++;

        showMemory();

    }else{

        window.location.href="message.html";

    }

};

// Auto slideshow
setInterval(function(){

    const timeline=document.getElementById("timeline");

    if(timeline.style.display==="flex"){

        if(current<memories.length-1){

            current++;

            showMemory();

        }

    }

},5000);
/* ========= STARS ========= */

for(let i=0;i<200;i++){

const star=document.createElement("div");

star.className="star";

star.style.left=Math.random()*100+"vw";

star.style.top=Math.random()*100+"vh";

star.style.animationDelay=Math.random()*2+"s";

document.body.appendChild(star);

}

/* ========= HEARTS ========= */

setInterval(()=>{

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="❤️";

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=(18+Math.random()*18)+"px";

heart.style.animationDuration=(4+Math.random()*3)+"s";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},7000);

},400);
/* ========= ROSE PETALS ========= */

setInterval(()=>{

const petal=document.createElement("div");

petal.className="petal";

petal.innerHTML="🌸";

petal.style.left=Math.random()*100+"vw";

petal.style.fontSize=(18+Math.random()*20)+"px";

petal.style.animationDuration=(6+Math.random()*5)+"s";

document.body.appendChild(petal);

setTimeout(()=>{

petal.remove();

},12000);

},700);
document.addEventListener("mousemove",(e)=>{

if(Math.random()>0.75){

const h=document.createElement("div");

h.className="cursorHeart";

h.innerHTML="❤️";

h.style.left=e.clientX+"px";

h.style.top=e.clientY+"px";

document.body.appendChild(h);

setTimeout(()=>h.remove(),1000);

}

});
setInterval(()=>{

const s=document.createElement("div");

s.className="shootingStar";

s.style.left=(70+Math.random()*25)+"vw";

s.style.top=(Math.random()*30)+"vh";

document.body.appendChild(s);

setTimeout(()=>s.remove(),1500);

},5000);