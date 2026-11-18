import React, { useEffect } from 'react';
import '../styles/quiz.css';

// Quiz / Mock Tests page component
export default function Quiz() {
  useEffect(() => {
    document.body.classList.add('quiz-page-active');
    // Execute Quiz engine from quiz.js
    const questionBank = {
Java: [
["Which keyword is used to inherit a class in Java?",["implements","extends","inherits","super"],1],
["Which data type stores one character?",["String","char","Character","text"],1],
["Which method returns String length?",["size()","length","length()","count()"],2],
["Which is immutable in Java?",["String","StringBuilder","ArrayList","Scanner"],0],
["Which keyword creates an object?",["class","object","new","create"],2],
["Which method compares String contents?",["==","compare()","equals()","same()"],2],
["Which keyword declares an abstract class?",["interface","abstract","extends","virtual"],1],
["Which StringBuilder method adds text at the end?",["insert()","add()","append()","push()"],2],
["Which access modifier gives widest access?",["private","protected","default","public"],3],
["Which keyword creates a constant variable?",["static","final","const","constant"],1],
["What is the first array index in Java?",["0","1","-1","Depends on array"],0],
["Which method converts a String to lowercase?",["lower()","toLower()","toLowerCase()","lowerCase()"],2],
["Which StringBuilder method reverses contents?",["reverse()","backward()","flip()","reverseString()"],0],
["Which OOP concept hides implementation details?",["Inheritance","Abstraction","Overloading","Compilation"],1],
["Which keyword is used to handle an exception?",["try","catching","error","handle"],0]
],
DSA: [
["Which data structure follows LIFO?",["Queue","Stack","Tree","Graph"],1],
["Which data structure follows FIFO?",["Stack","Queue","Heap","Tree"],1],
["Binary search works on a ____ array.",["Random","Sorted","Empty only","Circular"],1],
["What is the average time complexity of binary search?",["O(n)","O(log n)","O(n²)","O(1)"],1],
["Which traversal visits Root, Left, Right?",["Inorder","Postorder","Preorder","Level order"],2],
["Which traversal visits Left, Root, Right?",["Inorder","Preorder","Postorder","BFS"],0],
["Which algorithm is commonly used for shortest paths with non-negative weights?",["DFS","Dijkstra","Bubble Sort","Binary Search"],1],
["Which sorting algorithm repeatedly swaps adjacent elements?",["Merge Sort","Bubble Sort","Heap Sort","Quick Sort"],1],
["A linked list node usually contains data and a ____.",["loop","pointer/reference","compiler","queue"],1],
["Which structure is commonly used for BFS?",["Stack","Queue","Array only","Tree"],1],
["Which structure is commonly used for DFS?",["Queue","Stack","Heap","Hash table"],1],
["What is the worst-case time complexity of linear search?",["O(1)","O(log n)","O(n)","O(n²)"],2],
["Which tree has at most two children per node?",["Binary tree","AVL only","B-tree","Trie"],0],
["Which data structure is best suited for priority-based removal?",["Stack","Priority Queue","Linked List","String"],1],
["What is the average search time in a good hash table?",["O(1)","O(n)","O(log n)","O(n²)"],0]
],
Aptitude: [
["If 20% of a number is 40, what is the number?",["100","150","200","250"],2],
["What is 15% of 200?",["20","25","30","35"],2],
["A train travels 60 km in 1 hour. What is its speed?",["30 km/h","45 km/h","60 km/h","120 km/h"],2],
["If a product costs ₹500 and has 10% discount, selling price is:",["₹450","₹460","₹490","₹550"],0],
["The average of 10 and 20 is:",["10","15","20","30"],1],
["If x + 5 = 12, x is:",["5","6","7","8"],2],
["A ratio 2:3 has total 25. The first part is:",["8","10","12","15"],1],
["What is the next number: 2, 4, 8, 16, ?",["20","24","30","32"],3],
["If 5 workers finish a job in 10 days, more workers generally mean:",["More days","Fewer days","Same always","No relation"],1],
["Simple interest on ₹1000 at 10% for 1 year is:",["₹10","₹50","₹100","₹110"],2],
["What is 25% expressed as a fraction?",["1/2","1/3","1/4","1/5"],2],
["A shopkeeper buys an item for ₹100 and sells it for ₹120. Profit is:",["10%","15%","20%","25%"],2],
["If today is Monday, what day is it after 3 days?",["Tuesday","Wednesday","Thursday","Friday"],2],
["What is the square of 12?",["124","132","144","154"],2],
["If 3 pens cost ₹30, one pen costs:",["₹5","₹10","₹15","₹20"],1]
],
OS: [
["Which component manages processes in an operating system?",["Kernel","Browser","Compiler","Text editor"],0],
["Which scheduling algorithm gives each process a fixed time slice?",["FCFS","Round Robin","SJF","Priority"],1],
["What does PCB stand for?",["Process Control Block","Program Code Buffer","Process Cache Block","Primary Control Bus"],0],
["Which memory technique uses pages and frames?",["Paging","Spooling","Caching","Buffering"],0],
["Which state means a process is waiting for CPU time?",["Running","Ready","Terminated","New"],1],
["Which is responsible for managing hardware resources?",["Operating System","Word processor","Web browser","Database only"],0],
["What is a context switch?",["Changing from one process to another","Deleting a process","Creating a file","Formatting memory"],0],
["Which scheduling algorithm normally serves processes in arrival order?",["FCFS","Round Robin","SJF","LIFO"],0],
["What is virtual memory?",["Using disk space to extend apparent memory","A faster CPU","A type of cache only","A network protocol"],0],
["Which system call is commonly associated with creating a new process in Unix-like systems?",["fork()","print()","scan()","sort()"],0],
["Thrashing is mainly associated with excessive:",["Page faults","CPU speed","File names","Network packets"],0],
["A deadlock requires which condition?",["Mutual exclusion","Compilation","Recursion","Inheritance"],0],
["Which component handles system calls?",["Kernel","Monitor","Keyboard","Compiler"],0],
["What is a thread?",["A lightweight unit of execution","A type of file","A memory chip","A network cable"],0],
["Which memory is usually closest to the CPU?",["Cache","Hard disk","USB drive","Optical disk"],0]
],
Web: [
["Which HTML tag creates a hyperlink?",["<link>","<a>","<href>","<url>"],1],
["Which CSS property changes text color?",["font-color","text-color","color","foreground"],2],
["Which JavaScript keyword declares a block-scoped variable that can be reassigned?",["var","let","fixed","define"],1],
["Which method selects an element by its id?",["getElementById()","queryClass()","selectId()","getElement()"],0],
["Which CSS layout system is useful for one-dimensional layouts?",["Flexbox","Canvas","SQL","JSON"],0],
["Which HTML element is used for the largest heading?",["<h6>","<head>","<h1>","<title>"],2],
["Which event occurs when a button is clicked?",["hover","submitOnly","click","loadClick"],2],
["Which CSS property adds space inside an element?",["margin","padding","gap-only","border-space"],1],
["Which JavaScript method adds an event handler?",["addEventListener()","addEvent()","listenNow()","eventAdd()"],0],
["What does CSS stand for?",["Computer Style Sheets","Cascading Style Sheets","Creative Style Syntax","Coded Style System"],1],
["Which HTML attribute provides alternative text for an image?",["src","alt","href","title-only"],1],
["Which JavaScript method converts JSON text into an object?",["JSON.parse()","JSON.object()","JSON.read()","JSON.convert()"],0],
["Which CSS unit is relative to the root font size?",["px","rem","cm","pt"],1],
["Which HTML tag creates an unordered list?",["<ol>","<ul>","<li>","<list>"],1],
["Which JavaScript method is commonly used to create a new array by transforming every element?",["filter()","reduce()","map()","sort()"],2]
]
};

const descriptions = {
Java:"Practice Java basics, OOP, Strings and programming concepts.",
DSA:"Practice arrays, stacks, queues, trees, searching and algorithms.",
Aptitude:"Practice percentages, averages, ratios, speed and basic quantitative aptitude.",
OS:"Practice processes, scheduling, memory management and operating system basics.",
Web:"Practice HTML, CSS and JavaScript fundamentals for frontend development."
};



/* Subject-specific mock tests */
const mockTests = {
  Java: [
    {title:"Java Basics", level:"Easy", desc:"Variables, data types, operators and basic Java syntax.", idx:[0,1,2,3,4]},
    {title:"Java Strings", level:"Easy", desc:"String, StringBuilder and common String methods.", idx:[2,3,5,7,11]},
    {title:"Java OOP", level:"Medium", desc:"Abstraction, inheritance, access modifiers and OOP concepts.", idx:[6,8,9,13,4]},
    {title:"Java Arrays", level:"Medium", desc:"Array indexing, arrays and core Java problem solving.", idx:[4,10,1,2,9]},
    {title:"Java Core Concepts", level:"Medium", desc:"Important Java concepts for placement interviews.", idx:[0,5,6,8,12]},
    {title:"Java Placement Challenge", level:"Challenge", desc:"Mixed Java questions for placement preparation.", idx:[3,7,10,13,14]}
  ],
  DSA: [
    {title:"DSA Basics", level:"Easy", desc:"Stacks, queues, arrays and basic searching concepts.", idx:[0,1,3,11,12]},
    {title:"Searching & Sorting", level:"Easy", desc:"Binary search, linear search and sorting fundamentals.", idx:[2,3,7,11,14]},
    {title:"Linked List & Trees", level:"Medium", desc:"Linked lists, binary trees and tree traversal concepts.", idx:[8,12,5,4,9]},
    {title:"Graphs", level:"Medium", desc:"BFS, DFS and shortest-path related concepts.", idx:[9,10,6,5,1]},
    {title:"Hashing & Heaps", level:"Medium", desc:"Hash tables, priority queues and useful data structures.", idx:[13,14,6,0,2]},
    {title:"DSA Placement Challenge", level:"Challenge", desc:"Mixed DSA questions for placement preparation.", idx:[3,6,7,10,14]}
  ],
  Aptitude: [
    {title:"Quantitative Basics", level:"Easy", desc:"Percentages, averages, equations and basic arithmetic.", idx:[0,1,4,5,13]},
    {title:"Profit & Discount", level:"Easy", desc:"Discount, profit and loss based placement questions.", idx:[3,11,9,1,4]},
    {title:"Ratio & Work", level:"Medium", desc:"Ratios, work and basic quantitative reasoning.", idx:[6,8,5,2,10]},
    {title:"Number Series", level:"Medium", desc:"Number patterns, squares and quick calculations.", idx:[7,13,14,1,5]},
    {title:"Time & Interest", level:"Medium", desc:"Speed, time and simple-interest questions.", idx:[2,8,9,6,3]},
    {title:"Aptitude Placement Challenge", level:"Challenge", desc:"Mixed quantitative questions for placement preparation.", idx:[0,7,11,12,14]}
  ],
  OS: [
    {title:"OS Fundamentals", level:"Easy", desc:"Kernel, PCB, process states, paging and OS basics.", idx:[0,2,3,5,12]},
    {title:"CPU Scheduling", level:"Easy", desc:"FCFS, Round Robin and process scheduling concepts.", idx:[1,7,6,3,13]},
    {title:"Processes & Threads", level:"Medium", desc:"Processes, context switching, threads and system calls.", idx:[2,6,9,12,13]},
    {title:"Memory Management", level:"Medium", desc:"Paging, virtual memory, thrashing and memory hierarchy.", idx:[3,8,10,14,0]},
    {title:"Deadlocks & Resources", level:"Medium", desc:"Deadlocks, resource management and kernel concepts.", idx:[11,0,12,6,7]},
    {title:"OS Placement Challenge", level:"Challenge", desc:"Mixed operating-system questions for placement preparation.", idx:[1,8,10,11,13]}
  ],
  Web: [
    {title:"HTML Fundamentals", level:"Easy", desc:"HTML links, elements, lists and basic page structure.", idx:[0,1,2,3,4]},
    {title:"CSS Fundamentals", level:"Easy", desc:"CSS selectors, colors, layout and styling basics.", idx:[1,4,5,6,7]},
    {title:"JavaScript Basics", level:"Medium", desc:"JavaScript variables, operators, functions and syntax.", idx:[2,8,9,10,11]},
    {title:"DOM & Events", level:"Medium", desc:"DOM selection, events and browser-side interaction.", idx:[3,8,9,12,13]},
    {title:"Responsive Web", level:"Medium", desc:"Flexbox, responsive design and modern web concepts.", idx:[4,5,6,7,14]},
    {title:"Web Placement Challenge", level:"Challenge", desc:"Mixed HTML, CSS and JavaScript questions for placements.", idx:[0,2,5,9,13]}
  ]
};

const $ = id => document.getElementById(id);
const ATTEMPT_KEY = "placementhubQuizAttemptV2";
const modal = $("startModal"), resumeModal = $("resumeModal"), setup = $("setupCard");
const quiz = $("quizCard"), info = $("quizInfo"), result = $("resultCard");

let activeTest = null;
let subject = "Java", questions = [], current = 0, count = 5;
let answers = [], bookmarked = [], timeLeft = 120, totalTime = 120, timerId = null;
let submitted = false, timerWarningShown = false, attemptLabel = "Java";

function formatTime(seconds){
  const safeSeconds = Math.max(0, Math.floor(seconds || 0));
  return String(Math.floor(safeSeconds / 60)).padStart(2, "0") + ":" + String(safeSeconds % 60).padStart(2, "0");
}

function shuffle(items){
  const copy = [...items];
  for(let i = copy.length - 1; i > 0; i--){
    const randomIndex = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[randomIndex]] = [copy[randomIndex], copy[i]];
  }
  return copy;
}

function createQuestion(tuple, sourceIndex, topic){
  const options = shuffle(tuple[1].map((text, originalIndex) => ({ text, isCorrect: originalIndex === tuple[2] })));
  return {
    id: `${subject}-${sourceIndex}`,
    sourceIndex,
    prompt: tuple[0],
    options: options.map(option => option.text),
    correctIndex: options.findIndex(option => option.isCorrect),
    topic
  };
}

function cloneQuestion(question){
  const options = shuffle(question.options.map((text, index) => ({ text, isCorrect: index === question.correctIndex })));
  return {
    ...question,
    options: options.map(option => option.text),
    correctIndex: options.findIndex(option => option.isCorrect)
  };
}

function getActiveTest(){
  if(!activeTest || activeTest.subject !== subject) return null;
  return mockTests[activeTest.subject]?.[activeTest.index] || null;
}

function renderMockCards(name){
  const grid = $("mockGrid");
  const tests = mockTests[name] || [];
  grid.innerHTML = "";
  tests.forEach((test, index) => {
    const card = document.createElement("article");
    const levelClass = test.level === "Easy" ? "easy" : test.level === "Medium" ? "medium" : "hard";
    card.className = "mock-card";
    card.innerHTML = `<div class="card-top"><span class="subject-pill">${name.toUpperCase()}</span><span class="level ${levelClass}">${test.level}</span></div><h3>${test.title}</h3><p>${test.desc}</p><div class="meta"><span>${test.idx.length} Questions</span><span>${formatTime(test.idx.length * 24)}</span></div><button class="card-start primary-btn">Start Test →</button>`;
    card.querySelector(".card-start").addEventListener("click", () => openMockTest(name, index));
    grid.appendChild(card);
  });
  $("testCount").textContent = `${tests.length} tests`;
  $("mockTitle").textContent = `${name} Mock Tests`;
  $("emptyState").classList.toggle("hidden", tests.length > 0);
}

function openMockTest(name, index){
  const test = mockTests[name]?.[index];
  if(!test) return showToast("This mock test is not available.");
  activeTest = { subject: name, index };
  subject = name;
  count = test.idx.length;
  totalTime = count * 24;
  attemptLabel = test.title;
  $("modalSubject").textContent = subject;
  $("modalQuestions").textContent = count;
  $("modalTime").textContent = formatTime(totalTime);
  $("modalText").textContent = `You are about to start the ${test.title} mock test.`;
  modal.classList.remove("hidden");
}

function selectMockSubject(name){
  subject = name;
  activeTest = null;
  document.querySelectorAll(".filter-btn").forEach(button => button.classList.toggle("active", button.dataset.subject === name));
  renderMockCards(name);
}

function getNewQuestions(){
  const bank = questionBank[subject] || [];
  const test = getActiveTest();
  const entries = test
    ? test.idx.map(index => ({ tuple: bank[index], index }))
    : shuffle(bank.map((tuple, index) => ({ tuple, index }))).slice(0, Math.min(count, bank.length));
  const topic = test?.title || subject;
  return entries.filter(entry => Array.isArray(entry.tuple)).map(entry => createQuestion(entry.tuple, entry.index, topic));
}

function getResults(){
  const correct = answers.reduce((total, answer, index) => total + (answer === questions[index]?.correctIndex ? 1 : 0), 0);
  const unanswered = answers.filter(answer => answer === null).length;
  return { correct, unanswered, wrong: questions.length - correct - unanswered, percent: questions.length ? Math.round((correct / questions.length) * 100) : 0 };
}

function getTopicResults(){
  return questions.reduce((groups, question, index) => {
    const topic = question.topic || subject;
    if(!groups[topic]) groups[topic] = { total: 0, correct: 0, unanswered: 0 };
    groups[topic].total++;
    if(answers[index] === null) groups[topic].unanswered++;
    if(answers[index] === question.correctIndex) groups[topic].correct++;
    return groups;
  }, {});
}

function saveAttempt(){
  if(submitted || !questions.length || quiz.classList.contains("hidden")) return;
  try {
    localStorage.setItem(ATTEMPT_KEY, JSON.stringify({ version: 2, subject, questions, current, answers, bookmarked, timeLeft, totalTime, activeTest, attemptLabel, savedAt: Date.now() }));
  }catch(error){
    console.warn("Quiz attempt could not be saved.", error);
  }
}

function clearAttempt(){
  localStorage.removeItem(ATTEMPT_KEY);
}

function getSavedAttempt(){
  try {
    const saved = JSON.parse(localStorage.getItem(ATTEMPT_KEY) || "null");
    const valid = saved && saved.version === 2 && questionBank[saved.subject] && Array.isArray(saved.questions) && saved.questions.length && Array.isArray(saved.answers) && saved.answers.length === saved.questions.length && Number.isFinite(saved.timeLeft);
    return valid ? saved : null;
  }catch(error){
    clearAttempt();
    return null;
  }
}

function showResumePrompt(){
  const saved = getSavedAttempt();
  if(!saved) return;
  const elapsed = Math.floor((Date.now() - (saved.savedAt || Date.now())) / 1000);
  const remaining = Math.max(0, saved.timeLeft - elapsed);
  $("resumeText").textContent = `${saved.subject} · ${saved.questions.length} questions · ${formatTime(remaining)} remaining.`;
  resumeModal.classList.remove("hidden");
}

function resumeQuiz(){
  const saved = getSavedAttempt();
  if(!saved) return resumeModal.classList.add("hidden");
  const elapsed = Math.floor((Date.now() - (saved.savedAt || Date.now())) / 1000);
  subject = saved.subject;
  questions = saved.questions;
  current = Math.min(Math.max(0, saved.current || 0), questions.length - 1);
  answers = saved.answers.map(answer => Number.isInteger(answer) ? answer : null);
  bookmarked = (saved.bookmarked || []).filter(index => Number.isInteger(index) && index >= 0 && index < questions.length);
  timeLeft = Math.max(0, saved.timeLeft - elapsed);
  totalTime = saved.totalTime;
  activeTest = saved.activeTest || null;
  attemptLabel = saved.attemptLabel || subject;
  submitted = false;
  timerWarningShown = timeLeft <= 30;
  resumeModal.classList.add("hidden");
  setup.classList.add("hidden"); result.classList.add("hidden");
  info.classList.remove("hidden"); quiz.classList.remove("hidden");
  $("quizSubject").textContent = subject;
  showQuestion();
  if(timeLeft <= 0) finishQuiz("time"); else startTimer();
}

function startTimer(){
  clearInterval(timerId);
  updateTimer();
  timerId = setInterval(() => {
    timeLeft = Math.max(0, timeLeft - 1);
    updateTimer();
    saveAttempt();
    if(timeLeft === 0) finishQuiz("time");
  }, 1000);
}

function startQuiz(options = {}){
  const newQuestions = options.questions || getNewQuestions();
  if(!newQuestions.length){
    showToast("No questions are available for this quiz.");
    return;
  }
  questions = newQuestions;
  current = 0;
  answers = Array(questions.length).fill(null);
  bookmarked = [];
  totalTime = options.totalTime || questions.length * 24;
  timeLeft = totalTime;
  attemptLabel = options.label || getActiveTest()?.title || subject;
  submitted = false;
  timerWarningShown = false;
  clearAttempt();
  modal.classList.add("hidden");
  resumeModal.classList.add("hidden");
  setup.classList.add("hidden"); result.classList.add("hidden");
  info.classList.remove("hidden"); quiz.classList.remove("hidden");
  $("quizSubject").textContent = subject;
  showQuestion();
  startTimer();
  saveAttempt();
  document.querySelector(".mock-container")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function updateTimer(){
  const timer = $("timer");
  timer.textContent = formatTime(timeLeft);
  timer.style.color = timeLeft <= 30 ? "#EF4444" : timeLeft <= 60 ? "#F59E0B" : "";
  timer.classList.toggle("timer-warning", timeLeft <= 30 && timeLeft > 0);
  if(timeLeft === 30 && !timerWarningShown){
    timerWarningShown = true;
    showToast("30 seconds left — review unanswered questions.");
  }
}

function updateAttemptStatus(){
  const answered = answers.filter(answer => answer !== null).length;
  const results = getResults();
  $("answeredCount").textContent = `${answered} / ${questions.length}`;
  $("liveScore").textContent = results.correct;
  const progress = questions.length ? Math.round((answered / questions.length) * 100) : 0;
  $("progressBar").style.width = `${progress}%`;
  $("progressText").textContent = `${progress}% answered`;
}

function showQuestion(){
  const question = questions[current];
  if(!question) return;
  $("questionNumber").textContent = `${current + 1} / ${questions.length}`;
  $("question").textContent = question.prompt;
  $("message").textContent = "";
  $("options").innerHTML = "";
  question.options.forEach((text, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option";
    button.textContent = `${String.fromCharCode(65 + index)}. ${text}`;
    button.setAttribute("aria-pressed", String(answers[current] === index));
    if(index === answers[current]) button.classList.add("selected");
    button.addEventListener("click", () => selectAnswer(index));
    $("options").appendChild(button);
  });
  $("prevBtn").disabled = current === 0;
  $("nextBtn").textContent = current === questions.length - 1 ? "Finish Quiz →" : "Next Question →";
  $("skipBtn").textContent = answers[current] === null ? "Skip" : "Clear Answer";
  $("bookmarkBtn").textContent = bookmarked.includes(current) ? "★ Bookmarked" : "☆ Bookmark";
  $("bookmarkBtn").classList.toggle("saved", bookmarked.includes(current));
  updateAttemptStatus();
  drawNumbers();
}

function selectAnswer(index){
  if(submitted || !questions[current] || index < 0 || index >= questions[current].options.length) return;
  answers[current] = index;
  saveAttempt();
  showQuestion();
}

function drawNumbers(){
  const palette = $("palette");
  palette.innerHTML = "";
  questions.forEach((_, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = index + 1;
    button.setAttribute("aria-label", `Question ${index + 1}${answers[index] === null ? ", unanswered" : ", answered"}`);
    if(index === current) button.classList.add("current");
    if(answers[index] !== null) button.classList.add("answered"); else button.classList.add("unanswered");
    if(bookmarked.includes(index)) button.classList.add("bookmarked");
    button.addEventListener("click", () => { current = index; saveAttempt(); showQuestion(); });
    palette.appendChild(button);
  });
}

function moveQuestion(direction, requireAnswer){
  if(requireAnswer && answers[current] === null){
    $("message").textContent = "Choose an answer or use Skip to continue.";
    return;
  }
  if(current + direction >= questions.length) return finishQuiz("manual");
  current = Math.max(0, current + direction);
  saveAttempt();
  showQuestion();
}

function finishQuiz(reason){
  if(submitted || !questions.length) return;
  submitted = true;
  clearInterval(timerId);
  clearAttempt();
  quiz.classList.add("hidden");
  info.classList.add("hidden");
  result.classList.remove("hidden");
  const results = getResults();
  const used = totalTime - timeLeft;
  $("score").textContent = `${results.correct} / ${questions.length}`;
  $("percentage").textContent = `${results.percent}%`;
  $("correctCount").textContent = results.correct;
  $("wrongCount").textContent = results.wrong;
  $("unansweredCount").textContent = results.unanswered;
  $("timeUsed").textContent = formatTime(used);
  $("performanceFill").style.width = `${results.percent}%`;
  $("accuracyFill").style.width = `${results.percent}%`;
  updateResultMessage(results, reason);
  renderTopicPerformance();
  makeReview();
  updateStreak();
  createConfetti();
  showToast(reason === "time" ? "Time is up — your quiz was submitted." : `Quiz completed! Score: ${results.percent}%`);
  document.querySelector(".mock-container")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function updateResultMessage(results, reason){
  const topicResults = getTopicResults();
  const entries = Object.entries(topicResults).map(([topic, value]) => ({ topic, percent: Math.round((value.correct / value.total) * 100) }));
  const strongest = entries.sort((a, b) => b.percent - a.percent)[0];
  const weakest = entries.sort((a, b) => a.percent - b.percent)[0];
  $("accuracyValue").textContent = `${results.percent}%`;
  $("strongArea").textContent = strongest && strongest.percent >= 70 ? strongest.topic : "Keep practising";
  $("weakArea").textContent = weakest && weakest.percent < 70 ? weakest.topic : "No topic needs focus";
  $("nextStep").textContent = results.unanswered ? "Review unanswered questions" : results.wrong ? "Retry incorrect questions" : "Try a harder quiz";
  if(results.percent >= 90){
    $("resultTitle").textContent = "Outstanding! 🎉";
    $("resultMessage").textContent = "Excellent performance on this placement practice set.";
    $("aiTitle").textContent = "You're ready for a challenge 🚀";
    $("aiSuggestion").textContent = "Try a longer or harder mock test to keep building speed.";
  }else if(results.percent >= 70){
    $("resultTitle").textContent = "Good Job! 👏";
    $("resultMessage").textContent = "You are on the right track. Review the missed questions to improve accuracy.";
    $("aiTitle").textContent = "Target your missed questions ✨";
    $("aiSuggestion").textContent = `Retry the ${results.wrong + results.unanswered} question(s) that need more practice.`;
  }else{
    $("resultTitle").textContent = "Keep Practicing! 💪";
    $("resultMessage").textContent = "Review the answer key, then retry the questions you missed.";
    $("aiTitle").textContent = "Build the basics step by step 💪";
    $("aiSuggestion").textContent = "Use Review Mistakes, then take the focused retry quiz.";
  }
  if(reason === "time") $("resultMessage").textContent += " The timer reached zero, so unanswered questions were included in the result.";
}

function renderTopicPerformance(){
  const container = $("topicPerformance");
  const groups = getTopicResults();
  container.innerHTML = "<span class=\"eyebrow\">TOPIC PERFORMANCE</span><h3>Performance by quiz topic</h3>";
  Object.entries(groups).forEach(([topic, value]) => {
    const accuracy = Math.round((value.correct / value.total) * 100);
    const row = document.createElement("div");
    row.className = "topic-row";
    row.innerHTML = `<div><strong>${topic}</strong><small>${value.correct} correct · ${value.total - value.correct - value.unanswered} wrong · ${value.unanswered} unanswered</small></div><strong>${accuracy}%</strong>`;
    container.appendChild(row);
  });
}

function makeReview(){
  const box = $("wrongAnswers");
  const missed = questions.map((question, index) => ({ question, index })).filter(({ question, index }) => answers[index] !== question.correctIndex);
  box.innerHTML = "";
  missed.forEach(({ question, index }) => {
    const yourAnswer = answers[index] === null ? "Not answered" : question.options[answers[index]];
    const card = document.createElement("div");
    card.className = "mistake-card";
    card.innerHTML = `<span class="review-question-number">QUESTION ${index + 1} · ${question.topic}</span><h4>${question.prompt}</h4><div class="answer-line"><span class="label">Your answer</span><span class="your-answer">${yourAnswer} ✕</span></div><div class="answer-line"><span class="label">Correct answer</span><span class="correct-answer">${question.options[question.correctIndex]} ✓</span></div><div class="answer-explanation"><strong>Answer key:</strong> The existing question bank marks <strong>${question.options[question.correctIndex]}</strong> as the correct option. No additional explanation was supplied in the source data.</div>`;
    box.appendChild(card);
  });
  $("reviewSubtitle").textContent = missed.length ? `You have ${missed.length} question${missed.length === 1 ? "" : "s"} to review.` : "Perfect attempt — there is nothing to review.";
  if(!missed.length) box.innerHTML = '<div class="perfect-message">🎉 Perfect! Every answer was correct.</div>';
  $("retryIncorrectBtn").disabled = !missed.length;
}

function retryIncorrect(){
  const retryQuestions = questions.filter((question, index) => answers[index] !== question.correctIndex).map(cloneQuestion);
  if(!retryQuestions.length) return showToast("There are no missed questions to retry.");
  activeTest = null;
  startQuiz({ questions: retryQuestions, totalTime: retryQuestions.length * 24, label: `${attemptLabel} Retry` });
}

function createConfetti(){
  const box = $("confetti");
  if(!box) return;
  box.innerHTML = "";
  for(let i = 0; i < 25; i++){
    const piece = document.createElement("i");
    piece.className = "confetti-piece";
    piece.style.setProperty("--x", `${Math.random() * 500 - 250}px`);
    piece.style.setProperty("--y", `${Math.random() * -350 - 60}px`);
    piece.style.background = ["#2563EB", "#14B8A6", "#F59E0B", "#EF4444", "#8B5CF6"][i % 5];
    box.appendChild(piece);
  }
}

function updateStreak(){
  const today = new Date().toDateString();
  const savedDay = localStorage.getItem("placementhubQuizDay");
  let streak = Number(localStorage.getItem("placementhubQuizStreak") || 0);
  if(savedDay !== today) streak++;
  localStorage.setItem("placementhubQuizStreak", streak);
  localStorage.setItem("placementhubQuizDay", today);
  if($("streakNumber")) $("streakNumber").textContent = streak;
}

function showToast(text){
  const toast = $("toast");
  toast.textContent = text;
  toast.classList.remove("hidden");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => toast.classList.add("hidden"), 2200);
}

document.querySelectorAll(".filter-btn").forEach(button => button.addEventListener("click", () => selectMockSubject(button.dataset.subject)));
document.querySelectorAll(".subject-btn").forEach(button => button.addEventListener("click", () => {
  subject = button.dataset.subject;
  activeTest = null;
  document.querySelectorAll(".subject-btn").forEach(item => item.classList.toggle("active", item === button));
  $("selectedSubjectLabel").textContent = `${subject.toUpperCase()} PRACTICE`;
  $("subjectDescription").textContent = descriptions[subject];
  $("selectedSubject").textContent = subject;
}));
document.querySelectorAll(".number-choice").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll(".number-choice").forEach(item => item.classList.toggle("active", item === button));
  count = Number(button.dataset.count);
  totalTime = count * 24;
  $("selectedCount").textContent = `${count} Questions`;
  $("selectedTime").textContent = formatTime(totalTime);
}));

$("startBtn").addEventListener("click", () => {
  activeTest = null;
  $("modalSubject").textContent = subject;
  $("modalQuestions").textContent = count;
  $("modalTime").textContent = formatTime(totalTime);
  $("modalText").textContent = `You are about to start your ${subject} quiz.`;
  modal.classList.remove("hidden");
});
$("closeModal").addEventListener("click", () => modal.classList.add("hidden"));
$("confirmStart").addEventListener("click", () => startQuiz());
$("resumeBtn").addEventListener("click", resumeQuiz);
$("startOverBtn").addEventListener("click", () => { clearAttempt(); resumeModal.classList.add("hidden"); showToast("Saved attempt removed. Choose a mock test to start again."); });
$("bookmarkBtn").addEventListener("click", () => {
  if(bookmarked.includes(current)) bookmarked = bookmarked.filter(index => index !== current);
  else { bookmarked.push(current); showToast("Question bookmarked ⭐"); }
  saveAttempt();
  showQuestion();
});
$("prevBtn").addEventListener("click", () => moveQuestion(-1, false));
$("nextBtn").addEventListener("click", () => moveQuestion(1, true));
$("skipBtn").addEventListener("click", () => {
  if(answers[current] !== null){ answers[current] = null; saveAttempt(); showQuestion(); return; }
  moveQuestion(1, false);
});
$("submitBtn").addEventListener("click", () => finishQuiz("manual"));
$("retryIncorrectBtn").addEventListener("click", retryIncorrect);
if($("surpriseMini")) $("surpriseMini").addEventListener("click", () => {
  const subjects = Object.keys(questionBank);
  subject = subjects[Math.floor(Math.random() * subjects.length)];
  count = [5, 10, 15][Math.floor(Math.random() * 3)];
  totalTime = count * 24;
  activeTest = null;
  $("modalSubject").textContent = subject;
  $("modalQuestions").textContent = count;
  $("modalTime").textContent = formatTime(totalTime);
  $("modalText").textContent = `Random challenge: ${subject} with ${count} questions.`;
  modal.classList.remove("hidden");
});
$("changeQuizBtn").addEventListener("click", () => {
  result.classList.add("hidden");
  info.classList.add("hidden");
  quiz.classList.add("hidden");
  $("reviewBox").classList.add("hidden");
  activeTest = null;
  renderMockCards(subject);
  document.querySelector(".mock-container")?.scrollIntoView({ behavior: "smooth" });
});
$("restartBtn").addEventListener("click", () => startQuiz());
$("reviewBtn").addEventListener("click", () => { makeReview(); $("reviewBox").classList.remove("hidden"); });
$("closeReview").addEventListener("click", () => $("reviewBox").classList.add("hidden"));
$("reviewBox").addEventListener("click", event => { if(event.target === $("reviewBox")) $("reviewBox").classList.add("hidden"); });
$("themeBtn").addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  const light = document.body.classList.contains("light-theme");
  $("themeBtn").textContent = light ? "☀" : "☾";
  localStorage.setItem("placementhubTheme", light ? "light" : "dark");
});
$("menuBtn").addEventListener("click", () => {
  const nav = document.querySelector(".nav-links");
  nav.style.display = nav.style.display === "flex" ? "none" : "flex";
});

document.addEventListener("keydown", event => {
  if(quiz.classList.contains("hidden") || !modal.classList.contains("hidden") || !resumeModal.classList.contains("hidden") || !$("reviewBox").classList.contains("hidden")) return;
  if(event.ctrlKey || event.metaKey || event.altKey || ["INPUT", "TEXTAREA", "SELECT"].includes(event.target.tagName)) return;
  if(event.key === "Enter" && event.target.tagName === "BUTTON") return;
  if(/^[1-4]$/.test(event.key)){ event.preventDefault(); selectAnswer(Number(event.key) - 1); }
  if(event.key === "ArrowLeft"){ event.preventDefault(); moveQuestion(-1, false); }
  if(event.key === "ArrowRight"){ event.preventDefault(); moveQuestion(1, false); }
  if(event.key === "Enter"){ event.preventDefault(); moveQuestion(1, true); }
});

const savedTheme = localStorage.getItem("placementhubTheme");
if(savedTheme === "light"){ document.body.classList.add("light-theme"); $("themeBtn").textContent = "☀"; }
renderMockCards("Java");
showResumePrompt();


    // Cleanup on unmount
    return () => {
      document.body.classList.remove('quiz-page-active');
      if (typeof timerId !== 'undefined' && timerId) {
        clearInterval(timerId);
      }
    };
  }, []);

  return (
    <div className="quiz-page-root">
      

<header className="navbar">
    <a href="index.html" className="logo">Placement<span>Hub</span></a>

    <nav className="nav-links">
        <a href="index.html">Home</a>
        <a href="dashboard.html">Dashboard</a>
        <a href="dsa.html">DSA</a>
        <a href="quiz.html" className="active">Mock Tests</a>
        <a href="aptitude.html">Aptitude</a>
        <a href="experience.html">Experience</a>
    </nav>

    <div className="nav-actions">
        <button className="theme-btn" id="themeBtn" aria-label="Toggle theme">☾</button>
        <a href="signin.html" className="signin-btn">Sign In</a>
        <a href="signup.html" className="primary-btn">Sign Up</a>
    </div>

    <button className="menu-btn" id="menuBtn">☰</button>
</header>

<main>
    <section className="page-head">
        <div>
            <span className="eyebrow">PLACEMENT PRACTICE</span>
            <h1>Mock Tests</h1>
            <p>Practice real placement-style questions with a timer and instant results.</p>
        </div>
    </section>

    <section className="mock-container">

        <div className="filter-row">
            <button className="filter-btn active" data-subject="Java">Java</button>
            <button className="filter-btn" data-subject="DSA">DSA</button>
            <button className="filter-btn" data-subject="Aptitude">Aptitude</button>
            <button className="filter-btn" data-subject="OS">Operating Systems</button>
            <button className="filter-btn" data-subject="Web">Web Development</button>
        </div>

        <div className="mock-heading">
            <div>
                <span className="eyebrow">AVAILABLE TESTS</span>
                <h2 id="mockTitle">Java Mock Tests</h2>
            </div>
            <span className="test-count" id="testCount">3 tests</span>
        </div>

        <div className="mock-grid" id="mockGrid"></div>

        <div className="empty-state hidden" id="emptyState">
            No mock tests available for this subject yet.
        </div>

        
        <div className="setup-box hidden" id="setupCard">
            <div className="subject-buttons">
                <button className="subject-btn active" data-subject="Java">Java</button>
                <button className="subject-btn" data-subject="DSA">DSA</button>
                <button className="subject-btn" data-subject="Aptitude">Aptitude</button>
                <button className="subject-btn" data-subject="OS">OS</button>
                <button className="subject-btn" data-subject="Web">Web</button>
            </div>

            <span id="selectedSubjectLabel">JAVA PRACTICE</span>
            <p id="subjectDescription"></p>

            <div className="question-numbers">
                <button className="number-choice active" data-count="5">5</button>
                <button className="number-choice" data-count="10">10</button>
                <button className="number-choice" data-count="15">15</button>
            </div>

            <div className="setup-footer">
                <strong id="selectedSubject">Java</strong>
                <strong id="selectedCount">5 Questions</strong>
                <strong id="selectedTime">02:00</strong>
                <button className="primary-btn" id="startBtn">Start Quiz</button>
            </div>
        </div>

        <div className="start-popup hidden" id="startModal" aria-hidden="true">
            <div className="start-box">
                <button className="close-modal" id="closeModal">×</button>
                <span className="eyebrow">READY?</span>
                <h2>Start Mock Test?</h2>
                <p id="modalText">You are about to start your Java mock test.</p>

                <div className="start-details">
                    <div><span>SUBJECT</span><strong id="modalSubject">Java</strong></div>
                    <div><span>QUESTIONS</span><strong id="modalQuestions">5</strong></div>
                    <div><span>TIME</span><strong id="modalTime">02:00</strong></div>
                </div>

                <button className="primary-btn confirm-btn" id="confirmStart">Start Test →</button>
            </div>
        </div>

        <div className="start-popup hidden" id="resumeModal" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="resumeTitle">
            <div className="start-box">
                <span className="eyebrow">SAVED ATTEMPT</span>
                <h2 id="resumeTitle">Resume your quiz?</h2>
                <p id="resumeText">Your answers and remaining time were saved on this device.</p>
                <div className="resume-actions">
                    <button className="secondary-btn" id="startOverBtn">Start Over</button>
                    <button className="primary-btn" id="resumeBtn">Resume Quiz</button>
                </div>
            </div>
        </div>

        <div className="quiz-details hidden" id="quizInfo">
            <div className="info-box"><span>SUBJECT</span><strong id="quizSubject">Java</strong></div>
            <div className="info-box"><span>QUESTION</span><strong id="questionNumber">1 / 5</strong></div>
            <div className="info-box"><span>TIME LEFT</span><strong id="timer">02:00</strong></div>
            <div className="info-box"><span>SCORE</span><strong id="liveScore">0</strong></div>
            <div className="info-box"><span>ANSWERED</span><strong id="answeredCount">0 / 0</strong></div>
        </div>

        <div className="question-card hidden" id="quizCard">
            <div className="quiz-top">
                <div className="progress-area">
                    <span className="question-label">PROGRESS</span>
                    <div className="progress-track"><div className="progress-fill" id="progressBar"></div></div>
                </div>
                <span className="progress-text" id="progressText">20%</span>
            </div>

            <div className="question-buttons">
                <button className="bookmark-btn" id="bookmarkBtn">☆ Bookmark</button>
                <button className="surprise-mini" id="surpriseMini">Surprise Me</button>
            </div>

            <div className="question-box">
                <span className="eyebrow">QUESTION</span>
                <h2 id="question"></h2>
                <div className="palette" id="palette"></div>
                <div className="options" id="options"></div>
            </div>

            <div className="quiz-bottom">
                <p className="message" id="message"></p>
                <div className="quiz-actions">
                    <button className="secondary-btn" id="prevBtn">← Previous</button>
                    <button className="secondary-btn" id="skipBtn">Skip</button>
                    <button className="primary-btn next-btn" id="nextBtn">Next Question →</button>
                    <button className="secondary-btn submit-btn" id="submitBtn">Submit Quiz</button>
                </div>
            </div>
        </div>

        <div className="result-box hidden" id="resultCard">
            <div className="result-icon">✓</div>
            <span className="eyebrow">TEST COMPLETED</span>
            <h2 id="resultTitle">Good Job!</h2>
            <p className="result-subtitle">Here is your mock-test performance.</p>

            <div className="result-score">
                <span id="score">0 / 5</span>
                <small id="percentage">0%</small>
            </div>

            <div className="result-details">
                <div><span>Correct</span><strong id="correctCount">0</strong></div>
                <div><span>Wrong</span><strong id="wrongCount">0</strong></div>
                <div><span>Unanswered</span><strong id="unansweredCount">0</strong></div>
                <div><span>Time Used</span><strong id="timeUsed">00:00</strong></div>
            </div>

            <div className="performance-bar"><div id="performanceFill"></div></div>
            <p className="result-message" id="resultMessage"></p>

            <div className="score-analysis">
                <div className="analysis-heading">
                    <div>
                        <span className="eyebrow">PERFORMANCE</span>
                        <h3>Your Result</h3>
                    </div>
                    <strong id="accuracyValue">0%</strong>
                </div>

                <div className="analysis-track"><i id="accuracyFill"></i></div>

                <div className="analysis-details">
                    <div className="analysis-item"><span>Strongest Area</span><strong id="strongArea">-</strong></div>
                    <div className="analysis-item"><span>Needs Practice</span><strong id="weakArea">-</strong></div>
                    <div className="analysis-item"><span>Next Step</span><strong id="nextStep">-</strong></div>
                </div>
            </div>

            <div className="study-suggestion">
                <div className="suggestion-icon">✦</div>
                <div>
                    <span className="eyebrow">NEXT STEP</span>
                    <h3 id="aiTitle">Keep practicing</h3>
                    <p id="aiSuggestion">Review your mistakes and try again.</p>
                </div>
            </div>

            <div className="topic-performance" id="topicPerformance" aria-live="polite"></div>

            <div className="review-popup hidden" id="reviewBox">
                <div className="review-box">
                    <div className="review-title">
                        <div>
                            <span className="eyebrow">REVISION</span>
                            <h3>Review Mistakes</h3>
                        </div>
                        <button className="close-review" id="closeReview">×</button>
                    </div>
                    <p className="review-text" id="reviewSubtitle"></p>
                    <div id="wrongAnswers"></div>
                </div>
            </div>

            <div className="result-buttons">
                <button className="secondary-btn review-trigger" id="reviewBtn">Review Mistakes</button>
                <button className="secondary-btn" id="retryIncorrectBtn">Retry Incorrect</button>
                <button className="secondary-btn" id="changeQuizBtn">All Mock Tests</button>
                <button className="primary-btn restart-btn" id="restartBtn">Try Again</button>
            </div>
        </div>
    </section>
</main>

<div className="toast hidden" id="toast">Test completed!</div>
<div id="confetti" className="confetti" aria-hidden="true"></div>

<footer className="footer">
    <div>
        <h3>PlacementHub</h3>
        <p>Simple, focused placement practice.</p>
    </div>
    <div>
        <h4>Quick Links</h4>
        <a href="index.html">Home</a>
        <a href="dashboard.html">Dashboard</a>
        <a href="dsa.html">DSA</a>
    </div>
    <div>
        <h4>Practice</h4>
        <a href="quiz.html">Mock Tests</a>
        <a href="aptitude.html">Aptitude</a>
        <a href="experience.html">Interviews</a>
    </div>
</footer>


    </div>
  );
}
