// ================= QUIZ DATA (10 QUESTIONS EACH LEVEL) =================
const quizData = {
  IT: {
    Basic: [
      {q:"IP stands for?",opts:["Internet Protocol","Internal Process","Input Program"],ans:"Internet Protocol"},
      {q:"Device connecting networks?",opts:["Router","Monitor","Keyboard"],ans:"Router"},
      {q:"LAN means?",opts:["Local Area Network","Large Access Node","Logical Array"],ans:"Local Area Network"},
      {q:"HTTP port?",opts:["80","21","443"],ans:"80"},
      {q:"Brain of computer?",opts:["CPU","RAM","Disk"],ans:"CPU"},
      {q:"Storage type?",opts:["SSD","CPU","GPU"],ans:"SSD"},
      {q:"Binary base?",opts:["2","10","8"],ans:"2"},
      {q:"Keyboard is?",opts:["Input","Output","Storage"],ans:"Input"},
      {q:"RAM is?",opts:["Volatile","Permanent","External"],ans:"Volatile"},
      {q:"Monitor is?",opts:["Output","Input","Storage"],ans:"Output"}
    ],
    Intermediate: [
      {q:"DNS use?",opts:["Naming","Encrypt","Store"],ans:"Naming"},
      {q:"Secure protocol?",opts:["HTTPS","FTP","SMTP"],ans:"HTTPS"},
      {q:"Firewall?",opts:["Security","Storage","Language"],ans:"Security"},
      {q:"OSI routing layer?",opts:["Network","Transport","App"],ans:"Network"},
      {q:"Cloud computing?",opts:["Internet service","Local","Desktop"],ans:"Internet service"},
      {q:"Ping tests?",opts:["Connectivity","Speed","Storage"],ans:"Connectivity"},
      {q:"IP version latest?",opts:["IPv6","IPv4","IPv5"],ans:"IPv6"},
      {q:"Switch works on?",opts:["MAC","IP","DNS"],ans:"MAC"},
      {q:"Bandwidth means?",opts:["Data capacity","Memory","CPU"],ans:"Data capacity"},
      {q:"VPN is?",opts:["Secure tunnel","Virus","Protocol"],ans:"Secure tunnel"}
    ],
    Advanced: [
      {q:"Virtualization?",opts:["VMs","Encrypt","Backup"],ans:"VMs"},
      {q:"Pen testing?",opts:["Security test","Backup","Install"],ans:"Security test"},
      {q:"Email protocol?",opts:["SMTP","HTTP","FTP"],ans:"SMTP"},
      {q:"RAID?",opts:["Redundancy","Routing","Encrypt"],ans:"Redundancy"},
      {q:"IPv6?",opts:["New protocol","Hardware","Lang"],ans:"New protocol"},
      {q:"Zero-day?",opts:["Unknown exploit","Backup","Patch"],ans:"Unknown exploit"},
      {q:"Load balancing?",opts:["Distribute traffic","Store data","Encrypt"],ans:"Distribute traffic"},
      {q:"NAT?",opts:["Address translation","Routing","Encrypt"],ans:"Address translation"},
      {q:"IDS?",opts:["Intrusion detect","Encrypt","Store"],ans:"Intrusion detect"},
      {q:"Latency?",opts:["Delay","Speed","Size"],ans:"Delay"}
    ]
  },

  Software: {
    Basic: [
      {q:"Browser language?",opts:["JavaScript","Python","C++"],ans:"JavaScript"},
      {q:"HTML stands for?",opts:["Hyper Text Markup Language","High Tech","Home Tool"],ans:"Hyper Text Markup Language"},
      {q:"CSS used for?",opts:["Styling","Logic","DB"],ans:"Styling"},
      {q:"JS comment?",opts:["//","<!-- -->","##"],ans:"//"},
      {q:"Java creator?",opts:["Sun Microsystems","Microsoft","Google"],ans:"Sun Microsystems"},
      {q:"JS keyword?",opts:["let","var","const"],ans:"let"},
      {q:"Loop example?",opts:["for","if","var"],ans:"for"},
      {q:"Boolean values?",opts:["true/false","yes/no","1/2"],ans:"true/false"},
      {q:"File extension JS?",opts:[".js",".py",".java"],ans:".js"},
      {q:"HTML tag?",opts:["<div>","{div}","[div]"],ans:"<div>"}
    ],
    Intermediate: [
      {q:"OOP?",opts:["Object Programming","Open","Output"],ans:"Object Programming"},
      {q:"Constant?",opts:["const","let","var"],ans:"const"},
      {q:"SQL?",opts:["Database","Style","Network"],ans:"Database"},
      {q:"Strict equality?",opts:["===","==","!="],ans:"==="},
      {q:"API?",opts:["Interface","DB","Compiler"],ans:"Interface"},
      {q:"Array method?",opts:["push","add","insert"],ans:"push"},
      {q:"JSON?",opts:["Data format","Lang","DB"],ans:"Data format"},
      {q:"Async?",opts:["Non-blocking","Blocking","Loop"],ans:"Non-blocking"},
      {q:"Promise?",opts:["Future value","Loop","Var"],ans:"Future value"},
      {q:"DOM?",opts:["Document Object Model","Data Object","None"],ans:"Document Object Model"}
    ],
    Advanced: [
      {q:"Recursion?",opts:["Self-call","Loop","Leak"],ans:"Self-call"},
      {q:"Polymorphism?",opts:["Multiple forms","Encrypt","Cloud"],ans:"Multiple forms"},
      {q:"Closure?",opts:["Scope retain","Loop","Var"],ans:"Scope retain"},
      {q:"REST?",opts:["API arch","DB","Encrypt"],ans:"API arch"},
      {q:"Agile?",opts:["Methodology","Lang","HW"],ans:"Methodology"},
      {q:"Big-O?",opts:["Complexity","Memory","Loop"],ans:"Complexity"},
      {q:"Memoization?",opts:["Cache","Loop","Encrypt"],ans:"Cache"},
      {q:"Thread?",opts:["Execution unit","Loop","DB"],ans:"Execution unit"},
      {q:"Event loop?",opts:["Async handler","Loop","DB"],ans:"Async handler"},
      {q:"Hoisting?",opts:["Lift vars","Encrypt","DB"],ans:"Lift vars"}
    ]
  }
};

// ================= VARIABLES =================
let field, level="Basic", score=0, current=0, questions;
let timeLeft=10, timerInterval;
let totalQuestionsGlobal=30, answeredGlobal=0;

// ================= FUNCTIONS =================
function selectField(f){
  field=f;
  score=0;
  answeredGlobal=0;
  level="Basic";
  current=0;
  document.getElementById("level").textContent="Level: "+level;
  document.getElementById("score").textContent="Score: 0";
  updateProgress();
  questions=quizData[field][level];
  loadQuestion();
}

function startTimer(){
  clearInterval(timerInterval);
  timeLeft=10;
  updateTimerUI();

  timerInterval=setInterval(()=>{
    timeLeft--;
    updateTimerUI();

    if(timeLeft<=0){
      clearInterval(timerInterval);
      document.getElementById("message").textContent="⏱️ Time's up!";
      answeredGlobal++;
      updateProgress();
      current++;
      setTimeout(loadQuestion,800);
    }
  },1000);
}

function updateTimerUI(){
  const t=document.getElementById("timer");
  t.textContent="⏱️ "+timeLeft+"s";
  t.style.color=timeLeft<=3?"red":"black";
}

function loadQuestion(){
  if(current<questions.length){
    const q=questions[current];
    document.getElementById("title").textContent=q.q;
    const div=document.getElementById("options");
    div.innerHTML="";
    q.opts.forEach(o=>{
      const b=document.createElement("button");
      b.textContent=o;
      b.onclick=()=>checkAnswer(o);
      div.appendChild(b);
    });
    startTimer();
  } else nextLevel();
}

function checkAnswer(selected){
  clearInterval(timerInterval);

  if(selected===questions[current].ans){
    score+=100/totalQuestionsGlobal;
    document.getElementById("message").textContent="✅ Correct!";
  } else {
    document.getElementById("message").textContent="❌ Wrong!";
  }

  answeredGlobal++;
  updateProgress();

  document.getElementById("score").textContent="Score: "+Math.floor(score);

  current++;
  setTimeout(loadQuestion,800);
}

function nextLevel(){
  if(level==="Basic") level="Intermediate";
  else if(level==="Intermediate") level="Advanced";
  else{
    if(score>=70){
      document.getElementById("message").textContent="🎉 You passed!";
      launchConfetti();
    } else {
      document.getElementById("message").textContent="💪 Try again!";
    }
    return;
  }
  current=0;
  document.getElementById("level").textContent="Level: "+level;
  questions=quizData[field][level];
  loadQuestion();
}

function updateProgress(){
  const p=(answeredGlobal/totalQuestionsGlobal)*100;
  document.getElementById("progress-bar").style.width=p+"%";
  document.getElementById("progress-text").textContent="Progress: "+Math.floor(p)+"%";
}

// ================= CONFETTI =================
function launchConfetti(){
  const canvas=document.getElementById("confetti");
  const ctx=canvas.getContext("2d");
  canvas.width=window.innerWidth;
  canvas.height=window.innerHeight;

  let particles=[];
  for(let i=0;i<150;i++){
    particles.push({
      x:Math.random()*canvas.width,
      y:Math.random()*canvas.height,
      r:Math.random()*6+2,
      d:Math.random()*5+1,
      color:"hsl("+Math.random()*360+",100%,50%)"
    });
  }

  function draw(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    particles.forEach(p=>{
      ctx.beginPath();
      ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle=p.color;
      ctx.fill();
    });
    particles.forEach(p=>{
      p.y+=p.d;
      if(p.y>canvas.height){
        p.y=0;
        p.x=Math.random()*canvas.width;
      }
    });
    requestAnimationFrame(draw);
  }

  draw();
}