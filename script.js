// typing effect
let text = "Web & Software Developer";
let i = 0;

function typing(){
if(i < text.length){
document.getElementById("typing").innerHTML += text.charAt(i);
i++;
setTimeout(typing,80);
}
}
typing();

function toggleDark(){
document.body.classList.toggle("dark");
}

function openProject(text){
document.getElementById("popup").style.display="block";
document.getElementById("popupText").innerText=text;
}

function closePopup(){
document.getElementById("popup").style.display="none";
}

function chat(){
alert("Hi! Welcome to Yuvraj's Portfolio 🚀");
}
