



const questions = {
frontend: [
"What is DOM?",
"What are closures?",
"Explain event delegation."
],
backend: [
"What is REST API?",
"Difference between SQL and NoSQL?",
"What is middleware?"
],
hr: [
"Tell me about yourself.",
"Why should we hire you?",
"What are your strengths?"
]
};


let usedQuestions = [];
let score = 0;
let totalQuestions = 0;
let correctAnswers = 0;
let timeLeft = 60;
let timerInterval = null;



const startBtn = document.getElementById("startBtn");
const interviewSection = document.getElementById("interviewSection");
const questionText = document.getElementById("questionText");
const submitBtn = document.getElementById("submitBtn");
const nextBtn = document.getElementById("nextBtn");
const answerBox = document.getElementById("answerBox");
const feedbackText = document.getElementById("feedbackText");
const scoreDisplay = document.getElementById("score");
const timerDisplay = document.getElementById("timer");
const accuracyDisplay = document.getElementById("accuracy");
const historyList = document.getElementById("historyList");
const progressBar = document.getElementById("progressBar");
const categorySelect = document.getElementById("categorySelect");
const scoreBar = document.getElementById("scoreBar");

const loginBtn = document.getElementById("loginBtn");
const logoutBtn = document.getElementById("logoutBtn");
const loginBox = document.getElementById("loginBox");
const loginSubmit = document.getElementById("loginSubmit");
const usernameInput = document.getElementById("username");
const darkModeBtn = document.getElementById("darkModeBtn");



loginBtn.addEventListener("click", () => {
loginBox.style.display = "block";
});

loginSubmit.addEventListener("click", () => {
const user = usernameInput.value.trim();
if(user){
localStorage.setItem("user", user);
loginBox.style.display = "none";
loginBtn.style.display = "none";
logoutBtn.style.display = "inline-block";
alert("Welcome " + user);


fetch("http://localhost:5000/save-score", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
    username: localStorage.getItem("user"),
    score: score,
    accuracy: accuracy
    })
    });
}
});


logoutBtn.addEventListener("click", () => {
localStorage.removeItem("user");
location.reload();
});


darkModeBtn.addEventListener("click", () => {
document.body.classList.toggle("dark");
});



startBtn.addEventListener("click", () => {

if(!localStorage.getItem("user")){
alert("Please login first!");
return;
}

interviewSection.style.display = "block";
startBtn.style.display = "none";

usedQuestions = [];
score = 0;
totalQuestions = 0;
correctAnswers = 0;

scoreDisplay.innerText = 0;
accuracyDisplay.innerText = "0%";
scoreBar.style.width = "0%";

nextQuestion();
});


function nextQuestion(){

let selectedCategory = categorySelect.value;
let currentQuestions = questions[selectedCategory];

if(usedQuestions.length === currentQuestions.length){
alert("All questions completed!");
return;
}

let randomIndex;

do{
randomIndex = Math.floor(Math.random() * currentQuestions.length);
}
while(usedQuestions.includes(randomIndex));

usedQuestions.push(randomIndex);

questionText.innerText = currentQuestions[randomIndex];


questionText.classList.remove("fade-in");
void questionText.offsetWidth;
questionText.classList.add("fade-in");

answerBox.value = "";
feedbackText.innerText = "";

startTimer();
}

nextBtn.addEventListener("click", nextQuestion);



submitBtn.addEventListener("click", () => {

const answer = answerBox.value.trim();
totalQuestions++;

let listItem = document.createElement("li");

if(answer.length > 20){
score += 10;
correctAnswers++;
feedbackText.innerText = "Good Answer!";
feedbackText.style.color = "green";
listItem.innerText = questionText.innerText + " ✔";
}
else{
feedbackText.innerText = "Answer too short!";
feedbackText.style.color = "red";
listItem.innerText = questionText.innerText + " ✘";
}

historyList.appendChild(listItem);

scoreDisplay.innerText = score;

// Accuracy
let accuracy = Math.round((correctAnswers / totalQuestions) * 100);
accuracyDisplay.innerText = accuracy + "%";

// Performance Bar
scoreBar.style.width = score + "%";

// Confetti if high score
if(score >= 50){
celebrate();
}

});

function startTimer(){

if(timerInterval !== null){
clearInterval(timerInterval);
}

timeLeft = 60;
timerDisplay.innerText = timeLeft;
progressBar.style.width = "100%";

timerInterval = setInterval(() => {

timeLeft--;
timerDisplay.innerText = timeLeft;
progressBar.style.width = (timeLeft/60) * 100 + "%";

if(timeLeft <= 0){
clearInterval(timerInterval);
alert("⏳ Time's up!");
nextQuestion();
}

},1000);

}

// ==CONFETTI ==

function celebrate(){

for(let i=0;i<40;i++){

const confetti = document.createElement("div");

confetti.style.position="fixed";
confetti.style.width="8px";
confetti.style.height="8px";
confetti.style.background="hsl(" + Math.random()*360 + ",100%,50%)";
confetti.style.left=Math.random()*100 + "vw";
confetti.style.top="-10px";
confetti.style.opacity="0.8";
confetti.style.transition="2s linear";

document.body.appendChild(confetti);

setTimeout(()=>{
confetti.style.top="100vh";
},10);

setTimeout(()=>{
confetti.remove();
},2000);

}

}


// others part


const welcomeUser = document.getElementById("welcomeUser");

window.addEventListener("load", () => {
const user = localStorage.getItem("user");
if(user){
welcomeUser.innerText = "Welcome, " + user;
loginBtn.style.display = "none";
logoutBtn.style.display = "inline-block";
}
});

/* signup form recreating 09 */

const signupBtn = document.getElementById("signupBtn");
const signupBox = document.getElementById("signupBox");
const signupSubmit = document.getElementById("signupSubmit");
const signupEmail = document.getElementById("signupEmail");
const signupPassword = document.getElementById("signupPassword");

signupBtn.addEventListener("click", () => {
signupBox.style.display = "block";
});

// Again 
signupSubmit.addEventListener("click", () => {

    let email = signupEmail.value.trim();
    let password = signupPassword.value.trim();
    
    if(!email || !password){
    alert("Fill all fields");
    return;
    }
    
    let users = JSON.parse(localStorage.getItem("users")) || [];
    
    // check email already exists
    let userExists = users.find(user => user.email === email);
    
    if(userExists){
    alert("Email already registered!");
    return;
    }
    
    users.push({
    email: email,
    password: password
    });
    
    localStorage.setItem("users", JSON.stringify(users));
    
    alert("Signup successful! Now login.");
    
    signupBox.style.display = "none";
    
    });



    // Login system update
    loginSubmit.addEventListener("click", () => {

        let email = usernameInput.value.trim();
        
        let users = JSON.parse(localStorage.getItem("users")) || [];
        
        let validUser = users.find(user => user.email === email);
        
        if(validUser){
        
        localStorage.setItem("user", email);
        
        loginBox.style.display = "none";
        
        loginBtn.style.display = "none";
        
        logoutBtn.style.display = "inline-block";
        
        alert("Welcome " + email);
        
        }
        else{
        alert("User not found. Please signup first.");
        }
        
        });

        // signup system
        // const signupSubmit = document.getElementById("signupSubmit");

signupSubmit.addEventListener("click", () => {

let email = document.getElementById("signupEmail").value.trim();
let password = document.getElementById("signupPassword").value.trim();

if(!email || !password){
alert("Please fill all fields");
return;
}

let users = JSON.parse(localStorage.getItem("users")) || [];

// check existing email
let existingUser = users.find(user => user.email === email);

if(existingUser){
alert("Email already registered!");
return;
}

users.push({
email: email,
password: password
});

localStorage.setItem("users", JSON.stringify(users));

alert("Signup successful! Now login.");

});


// Login system
// const loginSubmit = document.getElementById("loginSubmit");

loginSubmit.addEventListener("click", () => {

let email = document.getElementById("loginEmail").value.trim();
let password = document.getElementById("loginPassword").value.trim();

let users = JSON.parse(localStorage.getItem("users")) || [];

let validUser = users.find(
user => user.email === email && user.password === password
);

if(validUser){

localStorage.setItem("user", email);

alert("Login successful");

loginBox.style.display = "none";
loginBtn.style.display = "none";
logoutBtn.style.display = "inline-block";

welcomeUser.innerText = "Welcome " + email;

}
else{
alert("Invalid email or password!");
}

});

// Logout


logoutBtn.addEventListener("click", () => {

    localStorage.removeItem("user");
    
    location.reload();
    
    });


