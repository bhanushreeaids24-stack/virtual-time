function saveCapsule(){

let name = document.getElementById("name").value;
let message = document.getElementById("message").value;
let revealDate = document.getElementById("date").value;

localStorage.setItem("name", name);
localStorage.setItem("message", message);
localStorage.setItem("revealDate", revealDate);

startCountdown();
}

function startCountdown(){

let reveal = new Date(localStorage.getItem("revealDate")).getTime();

let timer = setInterval(function(){

let now = new Date().getTime();
let distance = reveal - now;

if(distance <= 0){

clearInterval(timer);

document.getElementById("capsuleContent").style.display="block";
document.getElementById("countdown").innerHTML="Capsule Unlocked!";

document.getElementById("displayName").innerText =
localStorage.getItem("name");

document.getElementById("displayMessage").innerText =
localStorage.getItem("message");

}else{

let days = Math.floor(distance/(1000*60*60*24));
let hours = Math.floor((distance%(1000*60*60*24))/(1000*60*60));
let minutes = Math.floor((distance%(1000*60*60))/(1000*60));
let seconds = Math.floor((distance%(1000*60))/1000);

document.getElementById("countdown").innerHTML =
days+"d "+hours+"h "+minutes+"m "+seconds+"s";
}

},1000);

}

startCountdown();