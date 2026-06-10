const quizData = [

{
question:"Which company developed JavaScript?",
options:["Microsoft","Google","Netscape","Apple"],
answer:"Netscape"
},

{
question:"Which keyword declares a variable?",
options:["var","int","string","define"],
answer:"var"
},

{
question:"Which symbol is used for comments?",
options:["//","##","**","&&"],
answer:"//"
},

{
question:"Which method prints output in console?",
options:["print()","console.log()","write()","show()"],
answer:"console.log()"
},

{
question:"Which data type stores true or false?",
options:["String","Boolean","Object","Array"],
answer:"Boolean"
},

{
question:"Which loop continues while condition is true?",
options:["for","if","while","switch"],
answer:"while"
},

{
question:"DOM stands for?",
options:[
"Document Object Model",
"Data Object Model",
"Document Order Method",
"Display Object Method"
],
answer:"Document Object Model"
},

{
question:"Which operator checks equality?",
options:["=","==","++","--"],
answer:"=="
},

{
question:"Which method converts JSON string into object?",
options:[
"JSON.parse()",
"JSON.stringify()",
"parseObject()",
"toObject()"
],
answer:"JSON.parse()"
},

{
question:"Which event occurs when button is pressed?",
options:["hover","change","submit","click"],
answer:"click"
}

];

const quizContainer =
document.getElementById("quiz-container");

const result =
document.getElementById("result");

const submitBtn =
document.getElementById("submitBtn");

const restartBtn =
document.getElementById("restartBtn");

function loadQuiz(){

quizContainer.innerHTML="";

quizData.forEach((q,index)=>{

const box=document.createElement("div");

box.classList.add("question-box");

box.innerHTML=`
<div class="question">
${index+1}. ${q.question}
</div>

${q.options.map(option=>`

<label class="option">
<input
type="radio"
name="question${index}"
value="${option}">
${option}
</label>

`).join("")}
`;

quizContainer.appendChild(box);

});
}

loadQuiz();

submitBtn.addEventListener("click",()=>{

let score=0;
let correct=0;
let incorrect=0;

quizData.forEach((q,index)=>{

const selected=document.querySelector(
`input[name="question${index}"]:checked`
);

const options=document.querySelectorAll(
`input[name="question${index}"]`
);

options.forEach(option=>{

const label=option.parentElement;

if(option.value===q.answer){
label.classList.add("correct");
}

if(
selected &&
option.checked &&
option.value!==q.answer
){
label.classList.add("wrong");
}
});

if(selected){

if(selected.value===q.answer){
score++;
correct++;
}
else{
incorrect++;
}
}
else{
incorrect++;
}
});

const percentage=
((score/quizData.length)*100).toFixed(0);

let message="";

if(percentage>=80){
message="🏆 Excellent";
}
else if(percentage>=50){
message="👍 Good";
}
else{
message="📚 Needs Improvement";
}

result.innerHTML=`

<h2>Quiz Completed</h2>

<div class="score">
${percentage}%
</div>

<div class="progress-bar">
<div class="progress-fill"
style="width:${percentage}%">
</div>
</div>

<div class="stats">

<div class="stat-card">
<h3>✅ Correct</h3>
<p>${correct}</p>
</div>

<div class="stat-card">
<h3>❌ Incorrect</h3>
<p>${incorrect}</p>
</div>

<div class="stat-card">
<h3>🏆 Score</h3>
<p>${score}/${quizData.length}</p>
</div>

</div>

<br>

<h2>${message}</h2>

`;

submitBtn.disabled=true;
restartBtn.style.display="block";

});

restartBtn.addEventListener("click",()=>{
location.reload();
});