const roles = [
"Web Developer",
"Frontend Developer"
];

let index = 0;
let charIndex = 0;
let text = "";

const typing = document.getElementById("typing-text");

function type(){

if(charIndex < roles[index].length){

text += roles[index].charAt(charIndex);
typing.textContent = text;

charIndex++;

setTimeout(type,100);

}
else{

setTimeout(erase,1000);

}

}

function erase(){

if(charIndex > 0){

text = text.slice(0,-1);
typing.textContent = text;

charIndex--;

setTimeout(erase,50);

}
else{

index++;

if(index >= roles.length){
index = 0;
}

setTimeout(type,500);

}

}

document.addEventListener("DOMContentLoaded",type);