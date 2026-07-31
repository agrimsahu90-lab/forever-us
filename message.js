const envelope=document.getElementById("envelope");

const page=document.getElementById("letterPage");

const text=document.getElementById("typedText");

const btn=document.getElementById("continueBtn");


const message = `Dear Siddhi ❤️,

Happy Girlfriend Day!

Shayad words kabhi enough na ho jo main feel karta hoon.

Thank you meri life me aane ke liye.

Tumhare saath bitaya hua har moment meri favourite memory hai.

Kabhi hasi...
Kabhi ladai...
Kabhi pagalpan...

Par har cheez me sirf tum thi.

Main bas itna chahta hoon ki chahe life kitni bhi change ho...

Ek cheez kabhi na badle...

Mera pyaar tumhare liye.

Thank you for being the most beautiful part of my life.

I Love You So Much ❤️

Forever Yours,

Agrim ❤️`;

envelope.onclick=function(){

document.querySelector(".envelopeBox").style.display="none";

page.style.display="flex";

typeWriter();

}

let i=0;

function typeWriter(){

if(i<message.length){

text.innerHTML+=message.charAt(i);

i++;

setTimeout(typeWriter,35);

}

}

btn.onclick=function(){

window.location.href="final.html";

}