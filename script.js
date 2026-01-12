console.log("✅ script.js loaded");
document.addEventListener("DOMContentLoaded", () => {

  /* =============================
     THEME TOGGLE
     ============================= */
  window.toggleTheme = function () {
    document.body.classList.toggle("dark");
  };

  /* =============================
     TIME + DATE (12 HOUR)
     ============================= */
  function updateTime() {
    const now = new Date();
    const timeEl = document.getElementById("time");
    const dateEl = document.getElementById("date");

    if (timeEl) {
      timeEl.innerText = new Intl.DateTimeFormat("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true
      }).format(now);
    }

    if (dateEl) {
      dateEl.innerText = new Intl.DateTimeFormat("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
      }).format(now);
    }
  }

  function updateGreeting() {
  const hour = new Date().getHours();
  const greetingEl = document.getElementById("greeting");

  if (!greetingEl) return;

  if (hour >= 5 && hour < 12) {
    greetingEl.innerText = "Good Morning ☀️";
  } else if (hour >= 12 && hour < 17) {
    greetingEl.innerText = "Good Afternoon 🌤️";
  } else if (hour >= 17 && hour < 21) {
    greetingEl.innerText = "Good Evening 🌆";
  } else {
    greetingEl.innerText = "Good Night 🌙";
  }
}
updateTime();
  setInterval(updateTime, 60000);

updateGreeting();
setInterval(updateGreeting, 60000);

  /* =============================
     SIDEBAR
     ============================= */
  const hamburger = document.getElementById("hamburger");
  const sidebar = document.querySelector(".sidebar");
  const overlay = document.getElementById("overlay");
  const closeBtn = document.getElementById("closeSidebar");

  function closeSidebarMenu() {
    if (sidebar) sidebar.classList.remove("open");
    if (overlay) overlay.classList.add("hidden");
  }

  if (hamburger && sidebar && overlay) {
    hamburger.addEventListener("click", () => {
      sidebar.classList.add("open");
      overlay.classList.remove("hidden");
    });
  }

  if (overlay) overlay.addEventListener("click", closeSidebarMenu);
  if (closeBtn) closeBtn.addEventListener("click", closeSidebarMenu);

  /* =============================
     TASK SYSTEM
     ============================= */
  const taskForm = document.getElementById("taskForm");
  const addBtn = document.querySelector(".primary-btn");
  const saveBtn = document.getElementById("saveTask");

  let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");

  function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }

  function calculateStreak() {
    const completedDates = tasks
      .filter(t => t.completed)
      .map(t => new Date(t.completedAt || t.createdAt).toDateString());

    let streak = 0;
    let current = new Date();

    while (completedDates.includes(current.toDateString())) {
      streak++;
      current.setDate(current.getDate() - 1);
    }

    return streak;
  }

  function updateDashboard() {
    const now = new Date();
    let pending = 0;
    let overdue = 0;
    let completed = 0;

    tasks.forEach(task => {
      if (task.completed) {
        completed++;
      } else {
        pending++;
        if (new Date(task.dueDate) < now) overdue++;
      }
    });

    const cards = document.querySelectorAll(".metric-card h3");
    if (cards.length >= 4) {
      cards[0].innerText = pending;
      cards[1].innerText = overdue;
      cards[2].innerText = completed;
      cards[3].innerText = calculateStreak();
    }

    const heroText = document.querySelector(".hero-card .muted");
    if (heroText) heroText.innerText = `${pending} tasks due today.`;
  }

  if (addBtn && taskForm) {
    addBtn.addEventListener("click", () => {
      taskForm.classList.toggle("hidden");
    });
  }

  if (saveBtn) {
    saveBtn.addEventListener("click", () => {
      const title = document.getElementById("taskTitle").value.trim();
      const dueDate = document.getElementById("taskDate").value;
      const prep = document.getElementById("taskPrep").value;

      if (!title || !dueDate || !prep) {
        alert("Please fill all fields");
        return;
      }

      tasks.push({
        title,
        dueDate,
        prep,
        completed: false,
        createdAt: new Date().toISOString()
      });

      saveTasks();
      updateDashboard();

      document.getElementById("taskTitle").value = "";
      document.getElementById("taskDate").value = "";
      document.getElementById("taskPrep").value = "";
      taskForm.classList.add("hidden");
    });
  }

  updateDashboard();

  /* =============================
     FOCUS TIMER
     ============================= */
  let totalSeconds = 25 * 60;
  let selectedPresetMinutes = 25;
  let isRunning = false;
  let timerInterval = null;
  const timerEl = document.getElementById("timer");

  function updateTimerDisplay() {
    if (!timerEl) return;
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    timerEl.innerText =
      `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }

  function startTimer() {
    if (isRunning) return;
    isRunning = true;
    timerInterval = setInterval(() => {
      if (totalSeconds <= 0) {
        clearInterval(timerInterval);
        isRunning = false;
        alert("Focus session complete!");
        return;
      }
      totalSeconds--;  
      
      updateTimerDisplay();
      const presetButtons = document.querySelectorAll(".timer-presets button");

presetButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    pauseTimer(); // stop current timer

    selectedPresetMinutes = parseInt(btn.dataset.minutes);
    totalSeconds = selectedPresetMinutes * 60;

    updateTimerDisplay();

    presetButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
  });
});

    }, 1000);
  }

  function pauseTimer() {
    clearInterval(timerInterval);
    isRunning = false;
  }

 function resetTimer() {
  pauseTimer();
  totalSeconds = selectedPresetMinutes * 60;
  updateTimerDisplay();
}

  const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");

if (startBtn) startBtn.addEventListener("click", startTimer);
if (pauseBtn) pauseBtn.addEventListener("click", pauseTimer);
if (resetBtn) resetBtn.addEventListener("click", resetTimer);

  updateTimerDisplay();

  /* =============================
     CHATBOT UI
     ============================= */
  const chatbotToggle = document.getElementById("chatbot-toggle");
  const chatbot = document.getElementById("chatbot");
  const chatClose = document.getElementById("chat-close");
  const chatSend = document.getElementById("chat-send");
  const chatInput = document.getElementById("chat-input");
  const chatBody = document.getElementById("chat-body");

  const chatExpand = document.getElementById("chat-expand");

if (chatExpand && chatbot) {
  chatExpand.addEventListener("click", () => {
    chatbot.classList.toggle("fullscreen");
  });
}

  if (chatbotToggle && chatbot) {
    chatbotToggle.addEventListener("click", () => {
      chatbot.classList.toggle("hidden");
    });
  }

  if (chatClose && chatbot) {
    chatClose.addEventListener("click", (e) => {
      e.preventDefault();
      chatbot.classList.add("hidden");
    });
  }

  function addMessage(text, type) {
    if (!chatBody) return;
    const msg = document.createElement("div");
    msg.className = type === "user" ? "user-message" : "bot-message";
    msg.innerText = text;
    chatBody.appendChild(msg);
    chatBody.scrollTop = chatBody.scrollHeight;
  }
  /* =============================
     SMART LOGIC HELPERS
     ============================= */
  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function shuffleArray(arr) {
    return arr.sort(() => Math.random() - 0.5);
  }

  function getUrgencyScore(daysLeft) {
    if (daysLeft <= 3) return 1.0;
    if (daysLeft <= 7) return 0.8;
    if (daysLeft <= 14) return 0.6;
    if (daysLeft <= 30) return 0.4;
    return 0.2;
  }

  function getBurnoutRisk(dailyHours) {
    if (dailyHours >= 8) return 0.9;
    if (dailyHours >= 6) return 0.7;
    if (dailyHours >= 4) return 0.5;
    return 0.3;
  }

  function getDynamicSlotSize(confidence, urgency, burnout) {
    let base = 1.5;
    if (confidence <= 4) base -= 0.3;
    if (urgency >= 0.7) base += 0.3;
    if (burnout >= 0.7) base -= 0.3;
    return clamp(base, 0.5, 2.5);
  }

  function buildDaySlots(subjects, dailyHours, slotSize) {
    const slots = [];
    let remaining = dailyHours;
    let index = 0;

    while (remaining > 0 && slots.length < 3) {
      const subject = subjects[index % subjects.length];
      slots.push(subject);
      remaining -= slotSize;
      index++;
    }
    return slots;
  }

  function shouldInsertRestDay(dayIndex, burnout) {
    if (burnout < 0.6) return false;
    return dayIndex % 6 === 0;
  }

  function isFinalRevisionPhase(daysLeft) {
    return daysLeft <= 2;
  }

  function generateRawTimetable(profile) {
    const daysLeft = parseInt(profile.examTimeline);
    const dailyHours = parseFloat(profile.dailyHours);
    const confidence = parseInt(profile.confidenceLevel);

    const urgency = getUrgencyScore(daysLeft);
    const burnout = getBurnoutRisk(dailyHours);
    const slotSize = getDynamicSlotSize(confidence, urgency, burnout);

    const strong = profile.strongSubject;
    const weak = profile.weakSubject;

    let subjectsPool = shuffleArray([weak, strong]);
    const plan = [];

    for (let day = 1; day <= daysLeft; day++) {
      const remaining = daysLeft - day + 1;

      if (isFinalRevisionPhase(remaining)) {
        plan.push({
          day,
          type: "revision",
          slots: ["Full Revision", "Weak Topics", "Mock Test"]
        });
        continue;
      }

      if (shouldInsertRestDay(day, burnout)) {
        plan.push({
          day,
          type: "rest",
          slots: ["Rest", "Light Revision"]
        });
        continue;
      }

      const slots = buildDaySlots(subjectsPool, dailyHours, slotSize);
      plan.push({ day, type: "normal", slots });
    }

    return plan;
  }

  function renderTable(plan) {
    let html = `<table class="smart-table">
      <tr>
        <th>Day</th>
        <th>Slot 1</th>
        <th>Slot 2</th>
        <th>Slot 3</th>
      </tr>`;

    plan.forEach(d => {
      html += `<tr>
        <td>Day ${d.day}</td>
        <td>${d.slots[0] || "-"}</td>
        <td>${d.slots[1] || "-"}</td>
        <td>${d.slots[2] || "-"}</td>
      </tr>`;
    });

    html += `</table>`;
    return html;
  }

  /* =============================
     MENTOR QUESTIONS
     ============================= */
  const mentorQuestions = [
    { key: "strongSubject", question: "Which subject do you feel most confident in?" },
    { key: "weakSubject", question: "Which subject do you struggle with the most?" },
    { key: "confidenceLevel", question: "On a scale of 1–10, how comfortable are you with your weakest subject?" },
    { key: "dailyHours", question: "How many hours can you realistically study per day?" },
    { key: "prepLevel", question: "Beginner, intermediate, or strong?" },
    { key: "revisionHabit", question: "Do you revise regularly? (yes/no)" },
    { key: "examTimeline", question: "How many days until your exam?" }
  ];

  let currentQuestionIndex = 0;
  const mentorMemory = {};
  let waitingForSchedule = false;

  function askNextQuestion() {
    if (currentQuestionIndex < mentorQuestions.length) {
      addMessage(mentorQuestions[currentQuestionIndex].question, "bot");
    } else {
      const plan = generateRawTimetable(mentorMemory);
      const tableHTML = renderTable(plan);
      addMessage("Here is your personalized smart timetable:", "bot");

      const wrapper = document.createElement("div");
      wrapper.innerHTML = tableHTML;
      chatBody.appendChild(wrapper);
      chatBody.scrollTop = chatBody.scrollHeight;
    }
  }

  function sendMessage() {
    const text = chatInput.value.trim();
    if (!text) return;

    addMessage(text, "user");
    chatInput.value = "";

    const current = mentorQuestions[currentQuestionIndex];
    if (current) {
      mentorMemory[current.key] = text;
      currentQuestionIndex++;
      setTimeout(askNextQuestion, 400);
    }
  }

  if (chatSend) chatSend.addEventListener("click", sendMessage);

  if (chatInput) {
    chatInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        sendMessage();
      }
    });
  }

  /* =============================
     FILE UPLOAD → CHATBOT START
     ============================= */
  const uploadInput = document.getElementById("scheduleUpload");
  const statusBox = document.getElementById("uploadStatus");

  if (uploadInput) {
    uploadInput.addEventListener("change", async () => {
      const file = uploadInput.files[0];
      if (!file) return;

      if (statusBox) {
        statusBox.className = "upload-status loading";
        statusBox.innerText = "Uploading...";
        statusBox.classList.remove("hidden");
      }

      try {
        await new Promise(r => setTimeout(r, 1000)); // fake delay

        if (statusBox) {
          statusBox.className = "upload-status success";
          statusBox.innerText = "Uploaded successfully";
        }

        chatbot.classList.remove("hidden");
        addMessage("Your timetable has been uploaded successfully.", "bot");

        setTimeout(() => {
          addMessage("Before I analyze it, I need to understand you.", "bot");
          setTimeout(askNextQuestion, 600);
        }, 600);

      } catch (err) {
        if (statusBox) {
          statusBox.className = "upload-status error";
          statusBox.innerText = "Upload failed";
        }
      }
    });
  }

});
function renderTimetableTable(plan) {
  const table = document.createElement("table");
  table.className = "smart-table";

  const thead = document.createElement("thead");
  thead.innerHTML = `
    <tr>
      <th>Day</th>
      <th>Slot 1</th>
      <th>Slot 2</th>
      <th>Slot 3</th>
      <th>Type</th>
    </tr>
  `;
  table.appendChild(thead);

  const tbody = document.createElement("tbody");

  plan.forEach(day => {
    const tr = document.createElement("tr");

    if (day.type === "rest") tr.classList.add("rest-day");
    if (day.type === "revision") tr.classList.add("final-days");

    tr.innerHTML = `
      <td>Day ${day.day}</td>
      <td>${day.slots[0] || "-"}</td>
      <td>${day.slots[1] || "-"}</td>
      <td>${day.slots[2] || "-"}</td>
      <td>${day.type}</td>
    `;

    tbody.appendChild(tr);
  });

  table.appendChild(tbody);
  return table;
}
function showSmartTimetable() {
  const plan = generateRawTimetable(mentorMemory);
  const table = renderTimetableTable(plan);

  const wrapper = document.createElement("div");
  wrapper.style.marginTop = "12px";
  wrapper.appendChild(table);

  chatBody.appendChild(wrapper);
  chatBody.scrollTop = chatBody.scrollHeight;
}
/* ===============================
   NAVIGATION SWITCHING
   =============================== */


// ===============================
// BREAK ACTIVITIES — WORKING
// ===============================

function startBreathing() {
  alert(
    "🧘 Breathing Exercise\n\n" +
    "• Breathe in for 4 seconds\n" +
    "• Hold for 4 seconds\n" +
    "• Breathe out for 6 seconds\n\n" +
    "Repeat for 2 minutes 🌿"
  );
}

function openMusic() {
  window.open(
    "https://www.youtube.com/watch?v=5qap5aO4i9A",
    "_blank"
  );
}

function startMovement() {
  alert(
    "🚶 Movement Break\n\n" +
    "• Stand up\n" +
    "• Stretch arms & neck\n" +
    "• Walk for 2–3 minutes\n\n" +
    "Come back refreshed 💪"
  );
}

function showFunFact() {
  const facts = [
    "Your brain uses ~20% of your body’s energy 🧠",
    "Short breaks improve focus and memory 📈",
    "Studying in intervals beats long sessions ⏱️",
    "Hydration boosts concentration 💧"
  ];

  alert(
    "😂 Fun Fact\n\n" +
    facts[Math.floor(Math.random() * facts.length)]
  );
}

// ===============================
// NAVIGATION SYSTEM (FINAL)
// ===============================


const sections = {
  dashboard: document.getElementById("dashboardSection"),
  calendar: document.getElementById("calendarSection"),
  activities: document.getElementById("activitiesSection"),
  focus: document.getElementById("focusTimerSection"),
  flashcards: document.getElementById("flashcardsSection"),

   profile: document.getElementById("studentProfileSection"),
  leaderboard: document.getElementById("leaderboardSection"),
  timetable: document.getElementById("timetableSection")
};

const navLinks = {
  dashboard: document.getElementById("navDashboard"),
  calendar: document.getElementById("navCalendar"),
  activities: document.getElementById("navActivities"),
  focus: document.getElementById("navFocusTimer"),
  flashcards: document.getElementById("navFlashcards"),

  profile: document.getElementById("navStudentProfile"),
  leaderboard: document.getElementById("navLeaderboard"),
  timetable: document.getElementById("navTimetable")
};

function showSection(key) {
  Object.values(sections).forEach(sec => sec.classList.add("hidden"));
  Object.values(navLinks).forEach(link => link.classList.remove("active"));

  sections[key].classList.remove("hidden");
  navLinks[key].classList.add("active");

  if (key === "calendar") renderCalendar();
}

// Attach clicks
Object.keys(navLinks).forEach(key => {
  navLinks[key].addEventListener("click", () => showSection(key));
});




// ===============================
// CALENDAR 2026
// ===============================

const calendarSection = document.getElementById("calendarSection");
const calendarGrid = document.getElementById("calendarGrid");
const calendarTitle = document.getElementById("calendarTitle");

const months = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December"
];

let currentMonth = 0; // January
const year = 2026;

// EVENTS
const events = {
  // ===== JANUARY =====
  "2026-0-1": "holiday",    // New Year
  "2026-0-14": "holiday",   // Makar Sankranti
  "2026-0-26": "holiday",   // Republic Day
  "2026-0-16": "cie",
  "2026-0-17": "cie",
  "2026-0-19": "cie",

  // ===== FEBRUARY =====
  ...Object.fromEntries(
    Array.from({ length: 12 }, (_, i) => [`2026-1-${i + 2}`, "sem"])
  ),
  "2026-1-18": "holiday",   // Maha Shivratri

  // ===== MARCH =====
  "2026-2-8": "holiday",    // Holi
  "2026-2-23": "holiday",   // Ramzan Start (approx)

  // ===== APRIL =====
  "2026-3-6": "holiday",    // Ramzan Eid
  "2026-3-14": "holiday",   // Ambedkar Jayanti

  // ===== MAY =====
  "2026-4-1": "holiday",    // Labour Day

  // ===== JUNE =====
  // (usually no major national holidays)

  // ===== JULY =====
  "2026-6-29": "holiday",   // Muharram

  // ===== AUGUST =====
  "2026-7-15": "holiday",   // Independence Day
  "2026-7-22": "holiday",   // Janmashtami

  // ===== SEPTEMBER =====
  "2026-8-5": "holiday",    // Teachers Day
  "2026-8-19": "holiday",   // Ganesh Chaturthi

  // ===== OCTOBER =====
  "2026-9-2": "holiday",    // Gandhi Jayanti
  "2026-9-20": "holiday",   // Dussehra

  // ===== NOVEMBER =====
  "2026-10-9": "holiday",   // Diwali
  "2026-10-14": "holiday",  // Children’s Day

  // ===== DECEMBER =====
  "2026-11-25": "holiday"   // Christmas
};


function renderCalendar() {
  calendarGrid.innerHTML = "";
  calendarTitle.innerText = `${months[currentMonth]} 2026`;

  const firstDay = new Date(year, currentMonth, 1).getDay();
  const daysInMonth = new Date(year, currentMonth + 1, 0).getDate();

  // Empty slots before first day
  for (let i = 0; i < firstDay; i++) {
    calendarGrid.innerHTML += `<div class="calendar-day empty"></div>`;
  }

  // Actual days
  // Actual days
for (let day = 1; day <= daysInMonth; day++) {

  const key = `${year}-${currentMonth}-${day}`;
  const eventType = events[key];

  const dateObj = new Date(year, currentMonth, day);
  const isSunday = dateObj.getDay() === 0;

  let eventDot = "";
  if (eventType === "cie") eventDot = `<span class="dot cie"></span>`;
  if (eventType === "sem") eventDot = `<span class="dot sem"></span>`;
  if (eventType === "holiday") eventDot = `<span class="dot holiday"></span>`;

  calendarGrid.innerHTML += `
    <div class="calendar-day ${isSunday ? "sunday" : ""} ${eventType || ""}"
         title="${eventType ? eventType.toUpperCase() : ""}">
      ${day}
      ${eventDot}
    </div>
  `;
}

  
}

document.getElementById("prevMonth").onclick = () => {
  if (currentMonth > 0) {
    currentMonth--;
    renderCalendar();
  }
};

document.getElementById("nextMonth").onclick = () => {
  if (currentMonth < 11) {
    currentMonth++;
    renderCalendar();
  }
};

/* ===============================
   AI CHATBOT TOGGLE
================================ */

const aiChatBtn = document.getElementById("aiChatButton");
const aiChatSection = document.getElementById("aiChatSection");

if (aiChatBtn && aiChatSection) {
  aiChatBtn.addEventListener("click", () => {
    aiChatSection.classList.toggle("hidden");
  });
}
