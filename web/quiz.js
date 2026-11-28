import { drawRound, shuffle, topics } from "./questions.js";

const byId = (id) => document.getElementById(id);
const setup = byId("setup");
const play = byId("play");
const result = byId("result");
const answerList = byId("answers");
const next = byId("next");
const skip = byId("skip");
const feedback = byId("feedback");
const storageKeys = { 3: "quiz-club-best-score-3", 5: "quiz-club-best-score" };
const bestScores = {};
let roundLength = 5;
let deck = [];
let responses = [];
let index = 0;
let streak = 0;
let bestStreak = 0;

try {
  for (const [length, key] of Object.entries(storageKeys)) {
    const saved = localStorage.getItem(key);
    if (/^[0-5]$/.test(saved) && Number(saved) <= Number(length)) {
      bestScores[length] = Number(saved);
    }
  }
} catch {
  // The quiz can still run when browser storage is unavailable.
}

function showRecord() {
  const best = bestScores[roundLength];
  byId("record").textContent = "Best score · " + (best === undefined ? "—" : best + "/" + roundLength);
}

function show(screen) {
  for (const section of [setup, play, result]) section.hidden = section !== screen;
}

function start() {
  const settings = new FormData(setup);
  const topic = settings.get("topic");
  const level = settings.get("level");
  roundLength = Number(settings.get("length"));
  deck = drawRound(topic, level, roundLength, deck);
  byId("progress").max = deck.length;
  streak = 0;
  bestStreak = 0;
  showRecord();
  responses = [];
  index = 0;
  byId("round").textContent = topics[topic] + " · " + (level === "easy" ? "Easy" : "Hard");
  show(play);
  showQuestion();
}

function showQuestion() {
  const [prompt, ...choices] = deck[index];
  const heading = byId("question");
  heading.textContent = prompt;
  byId("counter").textContent = (index + 1) + " / " + deck.length;
  byId("progress").value = index;
  feedback.textContent = "";
  next.textContent = index === deck.length - 1 ? "See results" : "Next question";
  next.disabled = true;
  skip.disabled = false;
  answerList.replaceChildren();
  for (const choice of shuffle(choices)) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = choice;
    button.addEventListener("click", () => answer(choice));
    answerList.append(button);
  }
  heading.focus();
}

function answer(choice) {
  if (responses.length !== index) return;
  const correct = deck[index][1];
  responses.push(choice);
  for (const button of answerList.children) {
    button.disabled = true;
    button.classList.toggle("correct", button.textContent === correct);
    button.classList.toggle("incorrect", button.textContent === choice && choice !== correct);
  }
  if (choice === correct) {
    streak++;
    bestStreak = Math.max(bestStreak, streak);
    feedback.textContent = streak > 1 ? `Correct! ${streak} in a row.` : "Correct!";
  } else {
    streak = 0;
    const prefix = choice === null ? "Skipped. " : "";
    feedback.textContent = prefix + "The correct answer is " + correct + ".";
  }
  byId("progress").value = index + 1;
  skip.disabled = true;
  next.disabled = false;
  next.focus();
}

function finish() {
  const score = responses.filter((choice, position) => choice === deck[position][1]).length;
  const best = bestScores[roundLength];
  if (best === undefined || score > best) {
    bestScores[roundLength] = score;
    try {
      localStorage.setItem(storageKeys[roundLength], String(score));
    } catch {
      // Keep the best score for this session.
    }
    showRecord();
  }
  const title = byId("result-title");
  title.textContent = "You scored " + score + " out of " + deck.length;
  const skipped = responses.filter(choice => choice === null).length;
  byId("summary").textContent = `Longest streak: ${bestStreak} correct in a row. Skipped: ${skipped}.`;
  const review = byId("review");
  review.replaceChildren();
  deck.forEach(([prompt, correct], position) => {
    const line = document.createElement("li");
    const choice = responses[position];
    const outcome = choice === null ? "Skipped" : "You chose " + choice;
    const details = choice === correct ? "Correct · " + correct : outcome + " · Correct answer: " + correct;
    line.textContent = prompt + " " + details;
    review.append(line);
  });
  show(result);
  title.focus();
}

function changeSettings() {
  show(setup);
  setup.querySelector('input[name="topic"]:checked').focus();
}

setup.addEventListener("change", (event) => {
  if (event.target.name === "length") {
    roundLength = Number(event.target.value);
    showRecord();
  }
});
setup.addEventListener("submit", (event) => {
  event.preventDefault();
  start();
});
skip.addEventListener("click", () => answer(null));
next.addEventListener("click", () => {
  if (responses.length !== index + 1) return;
  index++;
  if (index === deck.length) finish();
  else showQuestion();
});
byId("quit").addEventListener("click", changeSettings);
byId("settings").addEventListener("click", changeSettings);
byId("retry").addEventListener("click", start);
showRecord();
