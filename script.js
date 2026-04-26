const quizData = [
{
q:"What is HTML?",
options:["Markup Language","Programming Language","Database","OS"],
answer:0,
exp:"HTML is a markup language used to structure web pages."
},
{
q:"What is CSS used for?",
options:["Logic","Design","Database","Security"],
answer:1,
exp:"CSS is used for styling and layout."
},
{
q:"JavaScript is?",
options:["Compiled","Interpreted","Hardware","OS"],
answer:1,
exp:"JavaScript is an interpreted language."
},
{
q:"Which is used for storage?",
options:["HTML","CSS","LocalStorage","JS"],
answer:2,
exp:"LocalStorage is used to store data in browser."
},
{
q:"DOM stands for?",
options:["Doc Object Model","Data Object Model","Digital Model","None"],
answer:0,
exp:"DOM means Document Object Model."
}
];

let current = 0;
let score = 0;
let timer;
let timeLeft = 15;
let userAnswers = [];

const startBtn = document.getElementById("startBtn");
const quizScreen = document.getElementById("quizScreen");
const startScreen = document.getElementById("startScreen");

startBtn.onclick = () => {
  startScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  loadQ();
};

function loadQ(){
  clearInterval(timer);
  timeLeft = 15;
  document.getElementById("timer").innerText="Time: "+timeLeft;

  timer = setInterval(()=>{
    timeLeft--;
    document.getElementById("timer").innerText="Time: "+timeLeft;
    if(timeLeft==0) nextQ();
  },1000);

  let q = quizData[current];
  document.getElementById("question").innerText=q.q;
  let optHTML="";
  q.options.forEach((opt,i)=>{
    optHTML += `<div class="option" onclick="select(${i},this)">${opt}</div>`;
  });
  document.getElementById("options").innerHTML=optHTML;
  document.getElementById("explanation").innerText="";
}

function select(i,el){
  let q = quizData[current];
  userAnswers[current]=i;

  if(i===q.answer){
    el.classList.add("correct");
    score++;
  } else {
    el.classList.add("wrong");
    document.getElementById("explanation").innerText=q.exp;
  }
}

function nextQ(){
  if(current < quizData.length-1){
    current++;
    loadQ();
  } else {
    showResult();
  }
}

function prevQ(){
  if(current>0){
    current--;
    loadQ();
  }
}

function showResult(){
  document.getElementById("quizScreen").classList.add("hidden");
  document.getElementById("resultScreen").classList.remove("hidden");

  let msg = score>3 ? "Excellent!" : "Try Again!";
  document.getElementById("scoreText").innerText =
  `Score: ${score}/${quizData.length} - ${msg}`;
}

function showReport(){
  document.getElementById("reportScreen").classList.remove("hidden");

  let report="";
  quizData.forEach((q,i)=>{
    report += `<p><b>${q.q}</b><br>
    Your Answer: ${q.options[userAnswers[i]] || "None"}<br>
    Correct: ${q.options[q.answer]}<br>
    Explanation: ${q.exp}</p><hr>`;
  });

  document.getElementById("reportBox").innerHTML=report;
}

function closeReport(){
  document.getElementById("reportScreen").classList.add("hidden");
}

function restart(){
  location.reload();
}
