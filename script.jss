
function scrollToSection(){
document.getElementById("letter").scrollIntoView({behavior:"smooth"});
}


// LOVE LETTER TYPEWRITER

function openLetter(){

document.getElementById("letterCard").style.display="block";

let text="I just wanted to say that you mean a lot to me. Every moment with you feels special and I'm really grateful for you.";

let i=0;

function typing(){
if(i<text.length){
document.getElementById("typedText").innerHTML+=text.charAt(i);
i++;
setTimeout(typing,40);
}
}

typing();
}


// QUIZ

let score=0;

function answer(q,correct){
if(correct) score++;
}

function showScore(){

let message="";

if(score>=4){
message="Wow you know me well ❤️";
}
else if(score>=2){
message="Not bad 😄";
}
else{
message="You need to study me more 😜";
}

document.getElementById("score").innerHTML="Score: "+score+"/5<br>"+message;

}


// CARD FLIP

function flip(card){
card.classList.toggle("flip");
}


// DATE PICKER

let choices=[];

function choose(item){
choices.push(item);
}

function showDate(){
document.getElementById("dateResult").innerHTML=
"Our date: "+choices.join(" + ")+" ❤️";
}


// FLOATING HEARTS

setInterval(()=>{

const heart=document.createElement("div");

heart.innerHTML="❤️";

heart.style.position="fixed";
heart.style.left=Math.random()*100+"vw";
heart.style.top="100vh";
heart.style.fontSize="20px";
heart.style.animation="float 4s linear";

document.body.appendChild(heart);

setTimeout(()=>{
heart.remove();
},4000);

},1200);