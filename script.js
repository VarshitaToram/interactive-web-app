/* PAGE NAVIGATION */

function showPage(page){

let sections=document.querySelectorAll("section");

sections.forEach(section=>{
section.style.display="none";
});

document.getElementById(page).style.display="block";

if(page==="quiz"){
loadQuestion();
}

}


/* QUIZ QUESTIONS */

let quizQuestions=[
{
question:"Which language is used for styling web pages?",
options:["HTML","CSS","Python"],
answer:"CSS"
},

{
question:"Which language adds interactivity to websites?",
options:["JavaScript","SQL","C"],
answer:"JavaScript"
},

{
question:"Which tag creates a hyperlink?",
options:["<a>","<link>","<href>"],
answer:"<a>"
},

{
question:"Which CSS property changes text color?",
options:["font-style","color","background"],
answer:"color"
},

{
question:"Which language structures a webpage?",
options:["HTML","Java","C++"],
answer:"HTML"
}
];

let currentQuestion;


/* LOAD RANDOM QUESTION */

function loadQuestion(){

let randomIndex=Math.floor(Math.random()*quizQuestions.length);

currentQuestion=quizQuestions[randomIndex];

document.getElementById("question").innerText=currentQuestion.question;

let buttons=document.querySelectorAll(".quiz-option");

buttons[0].innerText=currentQuestion.options[0];
buttons[1].innerText=currentQuestion.options[1];
buttons[2].innerText=currentQuestion.options[2];

document.getElementById("result").innerText="";

}


/* CHECK ANSWER */

function checkAnswer(option){

let result=document.getElementById("result");

if(option===currentQuestion.answer){
result.innerText="Correct Answer!";
}
else{
result.innerText="Wrong Answer!";
}

}


/* IMAGE CAROUSEL */

let images=[

"https://images.unsplash.com/photo-1506744038136-46273834b3fb",
"https://images.unsplash.com/photo-1492724441997-5dc865305da7",
"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
"https://images.unsplash.com/photo-1500534623283-312aade485b7",
"https://images.unsplash.com/photo-1469474968028-56623f02e42e",
"https://images.unsplash.com/photo-1501785888041-af3ef285b470"

];

let index=0;

function nextImage(){

index++;

if(index>=images.length){
index=0;
}

document.getElementById("slider").src=images[index];

}

function prevImage(){

index--;

if(index<0){
index=images.length-1;
}

document.getElementById("slider").src=images[index];

}


/* FETCH JOKE API */

function getJoke(){

fetch("https://official-joke-api.appspot.com/random_joke")
.then(response => response.json())
.then(data => {

document.getElementById("jokeText").innerText =
data.setup + " " + data.punchline;

})
.catch(() => {

document.getElementById("jokeText").innerText =
"Couldn't load joke. Please try again.";

});

}