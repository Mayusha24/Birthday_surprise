function checkPassword(){

let password = document.getElementById("password").value;

if(password === "love"){

document.getElementById("card").innerHTML = `

<h1>Love Access Granted ❤️</h1>

<p>Welcome to the Birthday surprise, darling! before that I want to make sure one thing</p>

<button onclick="showValentine()">Continue dear💘</button>

`;

}

else{

document.getElementById("message").innerText="Wrong secret word baby😢";

}

}


const canvas = document.getElementById("batBackground");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

for(let i=0;i<100;i++){
particles.push({
x:Math.random()*canvas.width,
y:Math.random()*canvas.height,
radius:Math.random()*2,
speed:Math.random()*0.5
});
}

function animate(){

ctx.clearRect(0,0,canvas.width,canvas.height);

ctx.fillStyle="white";

particles.forEach(p=>{

ctx.beginPath();
ctx.arc(p.x,p.y,p.radius,0,Math.PI*2);
ctx.fill();

p.y+=p.speed;

if(p.y>canvas.height){
p.y=0;
p.x=Math.random()*canvas.width;
}

});

requestAnimationFrame(animate);
}

animate();

function showValentine(){

document.getElementById("card").innerHTML = `

<h1>Hey Batman!Will You Accept Me As Your Valentine?(For Lifetime) 💘</h1>

<div class="buttons">

<button class="yesBtn" onclick="yesAnswer()">YES ❤️</button>

<button class="noBtn" id="noBtn">NO 😅</button>

</div>

`;

activateNoButton();

}

function activateNoButton(){

let noButton = document.getElementById("noBtn");

let messages = [
"Are you sure darling? 🥺",
"Do you that much dare to say no 😏",
"Dogwoman never gives up batman🦇",
"I will love you by my heart ❤️",
"Give me a chance to brightup your life 😉",
"Don't break my heart dear!💔",
"Don't try to runaway, I'm here to abduct you😆",
"Hold my hand once I'll never leave you😜"
];

noButton.addEventListener("mouseover", function(){

let x = Math.random() * window.innerWidth * 0.6;
let y = Math.random() * window.innerHeight * 0.6;

noButton.style.position = "absolute";
noButton.style.left = x + "px";
noButton.style.top = y + "px";

let randomMessage = messages[Math.floor(Math.random() * messages.length)];

noButton.innerText = randomMessage;

});

}

function yesAnswer(){

document.getElementById("card").innerHTML = `

<div class="acceptScene">

<h1>🦇❤️ The Dark Knight Found His Cat ❤️🦇</h1>

<p>This letter is not only about birthdayletter also it holds all my love for you, Batman!</p>

<img src="images.jpeg" class="heroImage">

<button onclick="openLetter()">Read My Letter 💌</button>

</div>

`;

}

function openLetter(){

document.getElementById("card").innerHTML = `

<h1>💌 A Letter For You</h1>

<div class="envelope">
<button onclick="showLetter()">Open Letter</button>
</div>

`;

}

function showLetter(){

document.getElementById("card").innerHTML = `

<div class="letterWrapper">

<div class="waxSeal">🔴</div>

<div class="letterCard">

<h2 class="letterTitle">A Letter For You 💌</h2>

<p id="letterText"></p>

</div>

</div>

`;

let text = "Dear Darling,\n\nAlagea amuthey nu kavitha eluthanumnu thonuthu aana antha vaartha tha muttuthu lol! Here is my love for you dr, From the moment you entered my life, everything became brighter. Just like the Bat-Signal lighting up Gotham's sky, your presence lights up my world. Also you vanished like the Bat-Signal vanished, but its not totally your fault. Oneday you bounce back to hold me with love, with tender care and more stronger before than ever.\n\n Enakaaga yellam panra.Enakaaga pesura.Enakaaga, enapathi yosikura, ena comfort ah feel panna vaikura.Be like this ever that's enough dear.\n\nI feel like I found the meaning of the life to live.Enaku periya aasaiye love la kid mathiri insane ah erukanum and you making it be like that.NOTE THiS:MY INNER CHILD IS SAFE WITH YOU.I wish Life would take us to Learn together,Explore everything together,Grow together but should remain that same little kids under our roof.\n\nDei little boy, nee yen kannuku evlo alaghu theriyuma. Oru oru vaati un kanna paaka,un siripa paaka, un moochu kaathu vaanga ena venunaalu pannalam nu eruku. Sometimes I stopped you,resisted to kiss at public,pothum nu solirupen aana ipo solren yellamey publicnu panirupen yethumey venanu illa everytime you do something enaku unakulla poi okanthukanum pola erukum.Una miss panrapo epidi erukum theriyuma vandi key eduthutu, veetula keta ennala eruka mudiyala naan ennoda veetuku poren nu solitu oodi unta vanthu un munnadi okantu rizuwan na unkitaye eruken da naan yengayu pogala nu tight ah puduchukanum pola erukum.\n\nHere is my promise Batman, I'll be a dogwoman only to you.I'll be a little girl only to you.If something happens you are the very firstperson i ran towards.una yematha maten.Una kastapadutha matennu poi solla maten, therunju kasta padutha maten.Unamathiri paathuka theriyathu aana nalla paathukuren.Na eruken unaku ena nadanthalum.I will love you like the way i loved first month.Nalla ketuko nothing gonna change the way i see you,i love you darling.\n\nHappy Birthday to someone who means so much to me.You deserve all the beautiful things in the world.\n\nWith all my love,\nYour Dogwoman ❤️";
let i = 0;

function typeWriter(){

if(i < text.length){

document.getElementById("letterText").innerHTML += text.charAt(i);
i++;

setTimeout(typeWriter,40);

}

}

setTimeout(typeWriter,1200);

}