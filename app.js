
function login(){
let name=document.getElementById("studentName").value;
localStorage.setItem("student",name);
location.href="hardware.html";
}

// ---------- Section A ----------
function submitSectionA(){
let score=Math.floor(Math.random()*100);

if(score>=70){
alert("Passed! Game Unlocked");
location.href="game1.html";
}else{
alert("Retry Section A");
location.reload();
}
}

// ---------- Section B ----------
function submitSectionB(){
let score=Math.floor(Math.random()*100);

if(score>=70){
location.href="game2.html";
}else{
location.reload();
}
}

// ---------- Section C ----------
function submitSectionC(){

let totalKeywords=0;
let matched=0;

for(let i=0;i<sectionC.length;i++){

let answer=document.getElementById("c"+i).value.toLowerCase();

let keys=sectionC[i].keywords;

totalKeywords+=keys.length;

for(let k of keys){
if(answer.includes(k)){
matched++;
}
}
}

let percent=(matched/totalKeywords)*100;

alert("Score: "+percent.toFixed(1)+"%");

if(percent>=70){
alert("Excellent! Game 3 Unlocked");
location.href="game3.html";
}else{
alert("Please improve your answers and retry.");
location.reload();
}
}

// ---------- Game Timer ----------
setTimeout(()=>{
alert("Game Finished");
location.href="hardware.html";
},600000);
// =============================
// LOAD SECTION A QUESTIONS
// =============================
if(document.getElementById("quiz")){

let html="";

for(let i=0;i<sectionA.length;i++){

html+=`
<div class="card">
<p>${i+1}. ${sectionA[i].q}</p>
<input type="text" id="q${i}">
</div>
`;

}

document.getElementById("quiz").innerHTML=html;

}
// =============================
// LOAD SECTION B QUESTIONS
// =============================
if(document.getElementById("sectionB")){

let html="";

for(let i=0;i<sectionB.length;i++){

html+=`
<div class="card">
<p>${i+1}. ${sectionB[i].q}</p>
<textarea id="b${i}" rows="4" cols="50"></textarea>
</div>
`;

}

document.getElementById("sectionB").innerHTML=html;

}
// =============================
// LOAD SECTION C QUESTIONS
// =============================
if(document.getElementById("sectionC")){

let html="";

for(let i=0;i<sectionC.length;i++){

html+=`
<div class="card">
<h3>Question ${i+1} (${sectionC[i].marks} marks)</h3>
<p>${sectionC[i].q}</p>
<textarea id="c${i}" rows="8" cols="80"></textarea>
</div>
`;

}

document.getElementById("sectionC").innerHTML=html;

}
