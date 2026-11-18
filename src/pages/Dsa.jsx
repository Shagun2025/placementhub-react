import React, { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import DsaNavbar from '../components/DsaNavbar';
import '../styles/styleh.css';
import '../styles/dsa.css';

// DSA Sheet page component
export default function Dsa() {
  useEffect(() => {
    /* DSA page - simple JavaScript */

var companyMap = {
  G: "Google",
  A: "Amazon",
  M: "Microsoft",
  F: "Facebook",
  Ap: "Apple",
  Ad: "Adobe",
  B: "Bloomberg"
};

var videoMap = {
  "Reverse Array": "https://www.youtube.com/results?search_query=reverse+array+tutorial",
  "Max Subarray Sum (Kadane's)": "https://www.youtube.com/results?search_query=kadane+algorithm+tutorial",
  "Two Sum Problem": "https://www.youtube.com/results?search_query=two+sum+leetcode+tutorial",
  "3Sum Problem": "https://www.youtube.com/results?search_query=3sum+problem+tutorial",
  "Longest Consecutive Sequence": "https://www.youtube.com/results?search_query=longest+consecutive+sequence+tutorial",
  "Merge Sorted Arrays": "https://www.youtube.com/results?search_query=merge+sorted+arrays+tutorial",
  "Reverse String": "https://www.youtube.com/results?search_query=reverse+string+tutorial",
  "Palindrome Check": "https://www.youtube.com/results?search_query=palindrome+check+tutorial",
  "Longest Substring Without Repeating": "https://www.youtube.com/results?search_query=longest+substring+without+repeating+tutorial",
  "Anagram Check": "https://www.youtube.com/results?search_query=anagram+check+tutorial",
  "Regular Expression Matching": "https://www.youtube.com/results?search_query=regular+expression+matching+tutorial",
  "Reverse Linked List": "https://www.youtube.com/results?search_query=reverse+linked+list+tutorial",
  "Detect Cycle in Linked List": "https://www.youtube.com/results?search_query=detect+cycle+linked+list+tutorial",
  "Merge Two Sorted Lists": "https://www.youtube.com/results?search_query=merge+two+sorted+lists+tutorial",
  "LRU Cache": "https://www.youtube.com/results?search_query=LRU+cache+tutorial",
  "Remove Nth Node From End": "https://www.youtube.com/results?search_query=remove+nth+node+from+end+tutorial",
  "Palindrome Linked List": "https://www.youtube.com/results?search_query=palindrome+linked+list+tutorial",
  "Flatten Multilevel List": "https://www.youtube.com/results?search_query=flatten+multilevel+list+tutorial",
  "Copy List with Random Pointer": "https://www.youtube.com/results?search_query=copy+list+random+pointer+tutorial",
  "Valid Parentheses": "https://www.youtube.com/results?search_query=valid+parentheses+tutorial",
  "Implement Queue Using Stacks": "https://www.youtube.com/results?search_query=queue+using+stacks+tutorial",
  "Trapping Rain Water": "https://www.youtube.com/results?search_query=trapping+rain+water+tutorial",
  "Largest Rectangle in Histogram": "https://www.youtube.com/results?search_query=largest+rectangle+histogram+tutorial",
  "Min Stack": "https://www.youtube.com/results?search_query=min+stack+tutorial",
  "Inorder Traversal": "https://www.youtube.com/results?search_query=inorder+traversal+tutorial",
  "Level Order Traversal": "https://www.youtube.com/results?search_query=level+order+traversal+tutorial",
  "Same Tree": "https://www.youtube.com/results?search_query=same+tree+tutorial",
  "Invert Binary Tree": "https://www.youtube.com/results?search_query=invert+binary+tree+tutorial",
  "Maximum Depth": "https://www.youtube.com/results?search_query=maximum+depth+binary+tree+tutorial",
  "Balanced Binary Tree": "https://www.youtube.com/results?search_query=balanced+binary+tree+tutorial",
  "Path Sum": "https://www.youtube.com/results?search_query=path+sum+tutorial",
  "Path Sum II": "https://www.youtube.com/results?search_query=path+sum+ii+tutorial",
  "Binary Tree Maximum Path Sum": "https://www.youtube.com/results?search_query=binary+tree+maximum+path+sum+tutorial",
  "Number of Islands": "https://www.youtube.com/results?search_query=number+of+islands+tutorial",
  "Surrounded Regions": "https://www.youtube.com/results?search_query=surrounded+regions+tutorial",
  "Clone Graph": "https://www.youtube.com/results?search_query=clone+graph+tutorial",
  "Word Search": "https://www.youtube.com/results?search_query=word+search+tutorial",
  "Word Search II": "https://www.youtube.com/results?search_query=word+search+ii+tutorial",
  "Course Schedule": "https://www.youtube.com/results?search_query=course+schedule+tutorial",
  "Course Schedule II": "https://www.youtube.com/results?search_query=course+schedule+ii+tutorial",
  "Alien Dictionary": "https://www.youtube.com/results?search_query=alien+dictionary+tutorial",
  "Network Delay Time": "https://www.youtube.com/results?search_query=network+delay+time+tutorial",
  "Climbing Stairs": "https://www.youtube.com/results?search_query=climbing+stairs+tutorial",
  "House Robber": "https://www.youtube.com/results?search_query=house+robber+tutorial",
  "House Robber II": "https://www.youtube.com/results?search_query=house+robber+ii+tutorial",
  "Word Break": "https://www.youtube.com/results?search_query=word+break+tutorial",
  "Word Break II": "https://www.youtube.com/results?search_query=word+break+ii+tutorial",
  "LIS": "https://www.youtube.com/results?search_query=longest+increasing+subsequence+tutorial",
  "LCS": "https://www.youtube.com/results?search_query=longest+common+subsequence+tutorial",
  "Edit Distance": "https://www.youtube.com/results?search_query=edit+distance+tutorial",
  "Distinct Subsequences": "https://www.youtube.com/results?search_query=distinct+subsequences+tutorial",
  "Best Time to Buy Stock": "https://www.youtube.com/results?search_query=best+time+buy+stock+tutorial",
  "Unique Paths": "https://www.youtube.com/results?search_query=unique+paths+tutorial",
  "Minimum Path Sum": "https://www.youtube.com/results?search_query=minimum+path+sum+tutorial",
  "Maximal Square": "https://www.youtube.com/results?search_query=maximal+square+tutorial",
  "Interleaving String": "https://www.youtube.com/results?search_query=interleaving+string+tutorial"
};

/* Run everything after HTML is ready */

  setupSections();
  setupSidebar();
  setupSaves();
  setupCompleteButtons();
  setupCheckboxes();
  setupYoutubeLinks();
  setupCompanyNames();
  setupTimers();
  loadSaved();
  loadCompleted();
  setupHeaderButtons();


/* Expand / collapse */
function setupSections() {
  document.querySelectorAll(".section-header").forEach(function (header) {
    header.addEventListener("click", function (event) {
      if (event.target.closest(".section-toggle")) return;
      toggleSection(header);
    });

    var button = header.querySelector(".section-toggle");
    if (button) {
      button.addEventListener("click", function (event) {
        event.stopPropagation();
        toggleSection(header);
      });
    }
  });
}

function toggleSection(header) {
  header.closest(".dsa-section").classList.toggle("collapsed");
}

/* Mobile sidebar */
function setupSidebar() {
  var sidebar = document.querySelector(".dsa-sidebar");
  var toggle = document.querySelector(".sidebar-toggle");

  if (toggle) {
    toggle.addEventListener("click", function (event) {
      event.stopPropagation();
      sidebar.classList.toggle("open");
    });
  }

  document.querySelectorAll(".sidebar-link").forEach(function (link) {
    link.addEventListener("click", function () {
      document.querySelectorAll(".sidebar-link").forEach(function (item) {
        item.classList.remove("active");
      });
      link.classList.add("active");

      if (window.innerWidth < 768) {
        sidebar.classList.remove("open");
      }
    });
  });

  document.addEventListener("click", function (event) {
    if (
      window.innerWidth < 768 &&
      sidebar &&
      !sidebar.contains(event.target) &&
      toggle &&
      !toggle.contains(event.target)
    ) {
      sidebar.classList.remove("open");
    }
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth >= 768) {
      sidebar.classList.remove("open");
    }
  });
}

/* Save */
function setupSaves() {
  document.querySelectorAll(".save-btn").forEach(function (button) {
    button.addEventListener("click", function (event) {
      event.preventDefault();
      event.stopPropagation();
      saveProblem(button);
    });
  });
}

function saveProblem(button) {
  var row = button.closest("tr");
  if (!row) return;

  var name = row.querySelector(".col-problem").textContent.trim();
  var difficulty = row.querySelector(".level-badge").textContent.trim();

  var saved = JSON.parse(localStorage.getItem("savedProblems")) || [];
  var index = saved.findIndex(function (item) {
    return item.name === name;
  });

  if (index === -1) {
    saved.push({
      name: name,
      difficulty: difficulty.toLowerCase(),
      savedAt: new Date().toLocaleString()
    });
    button.classList.add("saved");
    alert("✓ Saved: " + name);
  } else {
    saved.splice(index, 1);
    button.classList.remove("saved");
    alert("✓ Removed: " + name);
  }

  localStorage.setItem("savedProblems", JSON.stringify(saved));
}

function loadSaved() {
  var saved = JSON.parse(localStorage.getItem("savedProblems")) || [];

  document.querySelectorAll(".save-btn").forEach(function (button) {
    var row = button.closest("tr");
    if (!row) return;

    var name = row.querySelector(".col-problem").textContent.trim();
    var found = saved.some(function (item) {
      return item.name === name;
    });

    if (found) button.classList.add("saved");
  });
}

/* Complete */
function setupCompleteButtons() {
  document.querySelectorAll(".complete-btn").forEach(function (button) {
    button.addEventListener("click", function (event) {
      event.preventDefault();
      event.stopPropagation();
      markComplete(button);
    });
  });
}

function markComplete(button) {
  var row = button.closest("tr");
  if (!row) return;

  var name = row.querySelector(".col-problem").textContent.trim();
  var difficulty = row.querySelector(".level-badge").textContent.trim().toLowerCase();
  var completed = JSON.parse(localStorage.getItem("completedProblems")) || [];

  var index = completed.findIndex(function (item) {
    return item.name === name;
  });

  if (index === -1) {
    completed.push({
      name: name,
      difficulty: difficulty,
      completedAt: new Date().toLocaleString()
    });

    button.innerHTML = '<i class="fas fa-check-circle"></i>';
    button.classList.add("completed");
    row.style.opacity = "0.6";
  } else {
    completed.splice(index, 1);
    button.innerHTML = '<i class="far fa-check-circle"></i>';
    button.classList.remove("completed");
    row.style.opacity = "1";
  }

  localStorage.setItem("completedProblems", JSON.stringify(completed));
}

function loadCompleted() {
  var completed = JSON.parse(localStorage.getItem("completedProblems")) || [];

  document.querySelectorAll(".complete-btn").forEach(function (button) {
    var row = button.closest("tr");
    if (!row) return;

    var name = row.querySelector(".col-problem").textContent.trim();

    if (completed.some(function (item) { return item.name === name; })) {
      button.innerHTML = '<i class="fas fa-check-circle"></i>';
      button.classList.add("completed");
      row.style.opacity = "0.6";
    }
  });
}

/* Checkbox / progress */
function setupCheckboxes() {
  document.querySelectorAll(".problems-table").forEach(function (table) {
    var top = table.querySelector("thead input[type='checkbox']");
    var boxes = table.querySelectorAll("tbody input[type='checkbox']");

    if (!top) return;

    top.addEventListener("change", function () {
      boxes.forEach(function (box) {
        box.checked = top.checked;
        updateCheckboxRow(box);
      });
    });

    boxes.forEach(function (box) {
      box.addEventListener("change", function () {
        updateCheckboxRow(box);

        var checked = table.querySelectorAll(
          "tbody input[type='checkbox']:checked"
        ).length;

        top.checked = checked === boxes.length;
        top.indeterminate = checked > 0 && checked < boxes.length;
      });
    });
  });
}

function updateCheckboxRow(checkbox) {
  var row = checkbox.closest("tr");
  var name = row.querySelector(".col-problem").textContent.trim();
  var level = row.querySelector(".level-badge").textContent.trim().toLowerCase();

  var progress = JSON.parse(localStorage.getItem("dsaProgress")) || {
    solved: 0,
    streak: 0,
    hours: 0,
    accuracy: 0,
    easy: 0,
    medium: 0,
    hard: 0
  };

  if (checkbox.checked) {
    row.style.opacity = "0.6";
    row.style.textDecoration = "line-through";

    progress.solved++;
    progress.streak++;

    if (level === "easy") progress.easy++;
    if (level === "medium") progress.medium++;
    if (level === "hard") progress.hard++;
  } else {
    row.style.opacity = "1";
    row.style.textDecoration = "none";

    if (progress.solved > 0) progress.solved--;
    if (progress.streak > 0) progress.streak--;

    if (level === "easy" && progress.easy > 0) progress.easy--;
    if (level === "medium" && progress.medium > 0) progress.medium--;
    if (level === "hard" && progress.hard > 0) progress.hard--;
  }

  localStorage.setItem("dsaProgress", JSON.stringify(progress));
  localStorage.setItem("solvedProblems", JSON.stringify(getCheckedProblems()));
}

function getCheckedProblems() {
  var names = [];

  document.querySelectorAll(".problems-table tbody tr").forEach(function (row) {
    var box = row.querySelector(".col-checkbox input");
    if (box && box.checked) {
      names.push(row.querySelector(".col-problem").textContent.trim());
    }
  });

  return names;
}

/* YouTube links */
function setupYoutubeLinks() {
  document.querySelectorAll(".problems-table tbody tr").forEach(function (row) {
    var problem = row.querySelector(".col-problem");
    var cell = row.querySelector(".col-youtube");
    if (!problem || !cell) return;

    var name = problem.textContent.trim();
    var link = cell.querySelector("a");

    if (!link) {
      link = document.createElement("a");
      cell.appendChild(link);
    }

    link.href = videoMap[name] ||
      "https://www.youtube.com/results?search_query=" +
      encodeURIComponent(name + " tutorial");

    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.innerHTML = '<i class="fas fa-play-circle"></i>';
  });
}

/* Company names */
function setupCompanyNames() {
  document.querySelectorAll(".company-logo").forEach(function (logo) {
    var abbreviation = logo.textContent.trim();
    var name = companyMap[abbreviation] || abbreviation;
    logo.dataset.company = name;
    logo.title = name;
  });
}

/* Timer */
function setupTimers() {
  document.querySelectorAll(".timer-btn").forEach(function (button) {
    button.addEventListener("click", function () {
      var seconds = parseInt(button.dataset.duration, 10) * 60;
      var original = button.textContent;

      button.disabled = true;
      button.style.backgroundColor = "#4CAF50";

      var timer = setInterval(function () {
        var minutes = Math.floor(seconds / 60);
        var remaining = seconds % 60;

        button.textContent =
          minutes + ":" + String(remaining).padStart(2, "0");

        seconds--;

        if (seconds < 0) {
          clearInterval(timer);
          button.textContent = original;
          button.disabled = false;
          button.style.backgroundColor = "";
          alert("Time is up!");
        }
      }, 1000);
    });
  });
}

/* Calendar + saved questions */
function setupHeaderButtons() {
  var calendar = document.getElementById("calendar-btn");
  var saved = document.getElementById("saved-btn");

  if (calendar) calendar.addEventListener("click", showCalendarModal);
  if (saved) saved.addEventListener("click", showSavedQuestionsModal);
}

function createModal() {
  var modal = document.createElement("div");
  modal.className = "dsa-modal";

  modal.addEventListener("click", function (event) {
    if (event.target === modal) modal.remove();
  });

  document.body.appendChild(modal);
  return modal;
}

function closeModal(modal) {
  modal.remove();
}

function showCalendarModal() {
  var modal = createModal();
  var content = document.createElement("div");
  content.className = "dsa-modal-content";

  var today = new Date();
  var days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  var html = "";
  html += '<div class="modal-heading">';
  html += "<h2>Study Calendar</h2>";
  html += "<p>" + months[today.getMonth()] + " " + today.getFullYear() + "</p>";
  html += "</div>";

  html += '<div class="calendar-grid">';
  days.forEach(function (day) {
    html += '<div class="calendar-day-name">' + day + "</div>";
  });

  for (var i = 1; i <= 31; i++) {
    var todayClass = i === today.getDate() ? " today" : "";
    html += '<div class="calendar-date' + todayClass + '">' + i + "</div>";
  }

  html += "</div>";
  html += '<button class="modal-close">Close</button>';

  content.innerHTML = html;
  modal.appendChild(content);

  content.querySelector(".modal-close").addEventListener("click", function () {
    closeModal(modal);
  });
}

function showSavedQuestionsModal() {
  var saved = JSON.parse(localStorage.getItem("savedProblems")) || [];
  var modal = createModal();
  var content = document.createElement("div");
  content.className = "dsa-modal-content saved-modal";

  var html = "";
  html += '<div class="modal-heading">';
  html += "<h2>Saved Questions</h2>";
  html += "<p>" + saved.length + " question" +
    (saved.length !== 1 ? "s" : "") + " saved</p>";
  html += "</div>";

  html += '<div class="saved-list">';

  if (saved.length) {
    saved.forEach(function (problem) {
      html += '<div class="saved-item">';
      html += "<span>" + escapeHtml(problem.name) + "</span>";
      html += '<span class="saved-level">' +
        escapeHtml(problem.difficulty) + "</span>";
      html += "</div>";
    });
  } else {
    html += '<p class="no-saved">No saved questions yet. Click the bookmark icon to save problems!</p>';
  }

  html += "</div>";
  html += '<button class="modal-close">Close</button>';

  content.innerHTML = html;
  modal.appendChild(content);

  content.querySelector(".modal-close").addEventListener("click", function () {
    closeModal(modal);
  });
}

function escapeHtml(text) {
  var div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

  }, []);

  return (
    <div className="dsa-theme-root dsa-page-root">
      <Navbar />
      <main className="dsa-main">
        
<div className="dsa-container">
<DsaNavbar />
<section className="dsa-content">
<header className="dsa-header">
<h1 className="dsa-title">
<span className="title-primary">DSA Sheet -</span>
<span className="title-accent">Most Important Interview Questions</span>
</h1>
<div className="header-description">
<ul className="description-list">
<li>All DSA topics covered</li>
<li>Will this be enough for Placements, is this for me? <a href="#">View More</a></li>
<li>Company-wise problem sets included</li>
</ul>
</div>
<div className="header-stats">
<span className="stat-item">Easy: <strong>41</strong></span>
<span className="stat-divider">|</span>
<span className="stat-item">Medium: <strong>119</strong></span>
<span className="stat-divider">|</span>
<span className="stat-item">Hard: <strong>33</strong></span>
</div>
<div className="header-actions">
<button className="action-pill" id="calendar-btn">
<i className="fas fa-calendar"></i> Calendar
            </button>
<button className="action-pill" id="saved-btn">
<i className="fas fa-bookmark"></i> Saved Questions
            </button>
</div>
</header>
<div className="dsa-sections">
<section className="dsa-section">
<div className="section-header">
<div className="section-title">
<h3>Day 1: Array (Part 1)</h3>
<span className="section-progress">0/6</span>
</div>
<button className="section-toggle">
<i className="fas fa-chevron-down"></i>
</button>
</div>
<div className="section-content">
<table className="problems-table">
<thead>
<tr>
<th className="col-checkbox"><input type="checkbox" /></th>
<th className="col-problem">Problem</th>
<th className="col-article">Article</th>
<th className="col-youtube">Youtube</th>
<th className="col-practice">Practice</th>
<th className="col-level">Level</th>
<th className="col-timer">Timer</th>
<th className="col-company">Company</th>
<th className="col-save">Save</th>
<th className="col-complete">Complete</th>
</tr>
</thead>
<tbody>
<tr>
<td className="col-checkbox"><input type="checkbox" /></td>
<td className="col-problem">Reverse Array</td>
<td className="col-article"><a href="https://www.geeksforgeeks.org/problems/reverse-an-array/1" rel="noopener noreferrer" target="_blank" title="Read Article"><i className="fas fa-file-alt"></i></a></td>
<td className="col-youtube"><a href="https://www.youtube.com/watch?v=80auISlKy50" title="Watch Video"><i className="fas fa-play-circle"></i></a></td>
<td className="col-practice"><a href="https://leetcode.com/problems/reverse-string/" title="Practice"><i className="fas fa-code"></i></a></td>
<td className="col-level"><span className="level-badge level-easy">Easy</span></td>
<td className="col-timer"><button className="timer-btn" data-duration="20">20 Min</button></td>
<td className="col-company"><span className="company-logo" data-company="Google" title="Google">G</span></td>
<td className="col-save"><button className="save-btn"><i className="fas fa-bookmark"></i></button></td>
<td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td>
</tr>
<tr>
<td className="col-checkbox"><input type="checkbox" /></td>
<td className="col-problem">Max Subarray Sum (Kadane's)</td>
<td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/largest-sum-contiguous-subarray/" rel="noopener noreferrer" target="_blank" title="Read Article"><i className="fas fa-file-alt"></i></a></td>
<td className="col-youtube"><a href="https://www.youtube.com/watch?v=86CQq3pKSUw" title="Watch Video"><i className="fas fa-play-circle"></i></a></td>
<td className="col-practice"><a href="https://leetcode.com/problems/maximum-subarray/" title="Practice"><i className="fas fa-code"></i></a></td>
<td className="col-level"><span className="level-badge level-medium">Medium</span></td>
<td className="col-timer"><button className="timer-btn" data-duration="30">30 Min</button></td>
<td className="col-company"><span className="company-logo" data-company="Amazon" title="Amazon">A</span><span className="company-logo" data-company="Microsoft" title="Microsoft">M</span></td>
<td className="col-save"><button className="save-btn"><i className="fas fa-bookmark"></i></button></td>
<td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td>
</tr>
<tr>
<td className="col-checkbox"><input type="checkbox" /></td>
<td className="col-problem">Two Sum Problem</td>
<td className="col-article"><a href="https://www.geeksforgeeks.org/problems/key-pair5616/1" rel="noopener noreferrer" target="_blank" title="Read Article"><i className="fas fa-file-alt"></i></a></td>
<td className="col-youtube"><a href="https://www.youtube.com/watch?v=n0m_t12UxYU" title="Watch Video"><i className="fas fa-play-circle"></i></a></td>
<td className="col-practice"><a href="https://leetcode.com/problems/two-sum/" title="Practice"><i className="fas fa-code"></i></a></td>
<td className="col-level"><span className="level-badge level-easy">Easy</span></td>
<td className="col-timer"><button className="timer-btn" data-duration="25">25 Min</button></td>
<td className="col-company"><span className="company-logo" data-company="Google" title="Google">G</span><span className="company-logo" data-company="Facebook" title="Facebook">F</span></td>
<td className="col-save"><button className="save-btn"><i className="fas fa-bookmark"></i></button></td>
<td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td>
</tr>
<tr>
<td className="col-checkbox"><input type="checkbox" /></td>
<td className="col-problem">3Sum Problem</td>
<td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/find-triplets-array-sum-given-number/" rel="noopener noreferrer" target="_blank" title="Read Article"><i className="fas fa-file-alt"></i></a></td>
<td className="col-youtube"><a href="https://www.youtube.com/watch?v=DhFbtuKLg1c" title="Watch Video"><i className="fas fa-play-circle"></i></a></td>
<td className="col-practice"><a href="https://leetcode.com/problems/3sum/" title="Practice"><i className="fas fa-code"></i></a></td>
<td className="col-level"><span className="level-badge level-medium">Medium</span></td>
<td className="col-timer"><button className="timer-btn" data-duration="35">35 Min</button></td>
<td className="col-company"><span className="company-logo" data-company="Bloomberg" title="Bloomberg">B</span></td>
<td className="col-save"><button className="save-btn"><i className="fas fa-bookmark"></i></button></td>
<td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td>
</tr>
<tr>
<td className="col-checkbox"><input type="checkbox" /></td>
<td className="col-problem">Longest Consecutive Sequence</td>
<td className="col-article"><a href="https://www.geeksforgeeks.org/problems/longest-consecutive-subsequence2449/0" rel="noopener noreferrer" target="_blank" title="Read Article"><i className="fas fa-file-alt"></i></a></td>
<td className="col-youtube"><a href="https://www.youtube.com/watch?v=0HrWktyKIw8" title="Watch Video"><i className="fas fa-play-circle"></i></a></td>
<td className="col-practice"><a href="https://leetcode.com/problems/longest-consecutive/" title="Practice"><i className="fas fa-code"></i></a></td>
<td className="col-level"><span className="level-badge level-hard">Hard</span></td>
<td className="col-timer"><button className="timer-btn" data-duration="45">45 Min</button></td>
<td className="col-company"><span className="company-logo" data-company="Apple" title="Apple">Ap</span></td>
<td className="col-save"><button className="save-btn"><i className="fas fa-bookmark"></i></button></td>
<td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td>
</tr>
<tr>
<td className="col-checkbox"><input type="checkbox" /></td>
<td className="col-problem">Merge Sorted Arrays</td>
<td className="col-article"><a href="https://www.geeksforgeeks.org/merge-two-sorted-arrays/" rel="noopener noreferrer" target="_blank" title="Read Article"><i className="fas fa-file-alt"></i></a></td>
<td className="col-youtube"><a href="https://www.youtube.com/watch?v=l0YC3xIUgMM" title="Watch Video"><i className="fas fa-play-circle"></i></a></td>
<td className="col-practice"><a href="https://leetcode.com/problems/merge-sorted-array/" title="Practice"><i className="fas fa-code"></i></a></td>
<td className="col-level"><span className="level-badge level-easy">Easy</span></td>
<td className="col-timer"><button className="timer-btn" data-duration="20">20 Min</button></td>
<td className="col-company"><span className="company-logo" data-company="Adobe" title="Adobe">Ad</span></td>
<td className="col-save"><button className="save-btn"><i className="fas fa-bookmark"></i></button></td>
<td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td>
</tr>
</tbody>
</table>
</div>
</section>
<section className="dsa-section">
<div className="section-header">
<div className="section-title">
<h3>Day 2: Strings (Part 1)</h3>
<span className="section-progress">0/5</span>
</div>
<button className="section-toggle">
<i className="fas fa-chevron-down"></i>
</button>
</div>
<div className="section-content">
<table className="problems-table">
<thead>
<tr>
<th className="col-checkbox"><input type="checkbox" /></th>
<th className="col-problem">Problem</th>
<th className="col-article">Article</th>
<th className="col-youtube">Youtube</th>
<th className="col-practice">Practice</th>
<th className="col-level">Level</th>
<th className="col-timer">Timer</th>
<th className="col-company">Company</th>
<th className="col-save">Save</th>
<th className="col-complete">Complete</th>
</tr>
</thead>
<tbody>
<tr>
<td className="col-checkbox"><input type="checkbox" /></td>
<td className="col-problem">Reverse String</td>
<td className="col-article"><a href="https://www.geeksforgeeks.org/problems/reverse-string--141628/1" rel="noopener noreferrer" target="_blank" title="Read Article"><i className="fas fa-file-alt"></i></a></td>
<td className="col-youtube"><a href="https://www.youtube.com/watch?v=l0YC3xIUgMM" title="Watch Video"><i className="fas fa-play-circle"></i></a></td>
<td className="col-practice"><a href="https://leetcode.com/problems/reverse-string/" title="Practice"><i className="fas fa-code"></i></a></td>
<td className="col-level"><span className="level-badge level-easy">Easy</span></td>
<td className="col-timer"><button className="timer-btn" data-duration="15">15 Min</button></td>
<td className="col-company"><span className="company-logo" data-company="Google" title="Google">G</span></td>
<td className="col-save"><button className="save-btn"><i className="fas fa-bookmark"></i></button></td>
<td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td>
</tr>
<tr>
<td className="col-checkbox"><input type="checkbox" /></td>
<td className="col-problem">Palindrome Check</td>
<td className="col-article"><a href="https://www.geeksforgeeks.org/problems/palindrome-string0817/1" rel="noopener noreferrer" target="_blank" title="Read Article"><i className="fas fa-file-alt"></i></a></td>
<td className="col-youtube"><a href="https://www.youtube.com/watch?v=pKO9UjSG7F4" title="Watch Video"><i className="fas fa-play-circle"></i></a></td>
<td className="col-practice"><a href="https://leetcode.com/problems/valid-palindrome/" title="Practice"><i className="fas fa-code"></i></a></td>
<td className="col-level"><span className="level-badge level-easy">Easy</span></td>
<td className="col-timer"><button className="timer-btn" data-duration="20">20 Min</button></td>
<td className="col-company"><span className="company-logo" data-company="Amazon" title="Amazon">A</span></td>
<td className="col-save"><button className="save-btn"><i className="fas fa-bookmark"></i></button></td>
<td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td>
</tr>
<tr>
<td className="col-checkbox"><input type="checkbox" /></td>
<td className="col-problem">Longest Substring Without Repeating</td>
<td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/length-of-the-longest-substring-without-repeating-characters/" rel="noopener noreferrer" target="_blank" title="Read Article"><i className="fas fa-file-alt"></i></a></td>
<td className="col-youtube"><a href="https://www.youtube.com/watch?v=qtVZAJluCNs" title="Watch Video"><i className="fas fa-play-circle"></i></a></td>
<td className="col-practice"><a href="https://leetcode.com/problems/longest-substring-without-repeating-characters/" title="Practice"><i className="fas fa-code"></i></a></td>
<td className="col-level"><span className="level-badge level-medium">Medium</span></td>
<td className="col-timer"><button className="timer-btn" data-duration="30">30 Min</button></td>
<td className="col-company"><span className="company-logo" data-company="Microsoft" title="Microsoft">M</span></td>
<td className="col-save"><button className="save-btn"><i className="fas fa-bookmark"></i></button></td>
<td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td>
</tr>
<tr>
<td className="col-checkbox"><input type="checkbox" /></td>
<td className="col-problem">Anagram Check</td>
<td className="col-article"><a href="https://www.geeksforgeeks.org/problems/anagram-1587115620/1" rel="noopener noreferrer" target="_blank" title="Read Article"><i className="fas fa-file-alt"></i></a></td>
<td className="col-youtube"><a href="https://www.youtube.com/watch?v=wjFBKEBhyMQ" title="Watch Video"><i className="fas fa-play-circle"></i></a></td>
<td className="col-practice"><a href="https://leetcode.com/problems/valid-anagram/" title="Practice"><i className="fas fa-code"></i></a></td>
<td className="col-level"><span className="level-badge level-easy">Easy</span></td>
<td className="col-timer"><button className="timer-btn" data-duration="25">25 Min</button></td>
<td className="col-company"><span className="company-logo" data-company="Adobe" title="Adobe">Ad</span></td>
<td className="col-save"><button className="save-btn"><i className="fas fa-bookmark"></i></button></td>
<td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td>
</tr>
<tr>
<td className="col-checkbox"><input type="checkbox" /></td>
<td className="col-problem">Regular Expression Matching</td>
<td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/regular-expressions-in-java/" rel="noopener noreferrer" target="_blank" title="Read Article"><i className="fas fa-file-alt"></i></a></td>
<td className="col-youtube"><a href="https://www.youtube.com/watch?v=w6zypH8IvnU" title="Watch Video"><i className="fas fa-play-circle"></i></a></td>
<td className="col-practice"><a href="https://leetcode.com/problems/regular-expression-matching/" title="Practice"><i className="fas fa-code"></i></a></td>
<td className="col-level"><span className="level-badge level-hard">Hard</span></td>
<td className="col-timer"><button className="timer-btn" data-duration="50">50 Min</button></td>
<td className="col-company"><span className="company-logo" data-company="Google" title="Google">G</span></td>
<td className="col-save"><button className="save-btn"><i className="fas fa-bookmark"></i></button></td>
<td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td>
</tr>
</tbody>
</table>
</div>
</section>
<section className="dsa-section">
<div className="section-header">
<div className="section-title">
<h3>Day 3: Linked List (Part 1)</h3>
<span className="section-progress">0/4</span>
</div>
<button className="section-toggle"><i className="fas fa-chevron-down"></i></button>
</div>
<div className="section-content">
<table className="problems-table">
<thead><tr><th className="col-checkbox"><input type="checkbox" /></th><th className="col-problem">Problem</th><th className="col-article">Article</th><th className="col-youtube">Youtube</th><th className="col-practice">Practice</th><th className="col-level">Level</th><th className="col-timer">Timer</th><th className="col-company">Company</th><th className="col-save">Save</th><th className="col-complete">Complete</th></tr></thead>
<tbody>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/reverse-linked-list/" target="_blank">Reverse Linked List</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/problems/reverse-a-linked-list/1" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=a02LXxIr2P4"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/reverse-linked-list/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-easy">Easy</span></td><td className="col-timer"><button className="timer-btn" data-duration="25">25 Min</button></td><td className="col-company"><span className="company-logo" data-company="Amazon">A</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/linked-list-cycle/" target="_blank">Detect Cycle in Linked List</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/problems/detect-loop-in-linked-list/0" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=zbozWoMgKW0"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/linked-list-cycle/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="30">30 Min</button></td><td className="col-company"><span className="company-logo" data-company="Facebook">F</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/merge-two-sorted-lists/" target="_blank">Merge Two Sorted Lists</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/problems/merge-two-sorted-linked-lists/0" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=71XayU9_FSY"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/merge-two-sorted-lists/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-easy">Easy</span></td><td className="col-timer"><button className="timer-btn" data-duration="20">20 Min</button></td><td className="col-company"><span className="company-logo" data-company="Google">G</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/lru-cache/" target="_blank">LRU Cache</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/lru-cache-implementation/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=kYufX86PT6c"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/lru-cache/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-hard">Hard</span></td><td className="col-timer"><button className="timer-btn" data-duration="45">45 Min</button></td><td className="col-company"><span className="company-logo" data-company="Amazon">A</span><span className="company-logo" data-company="Bloomberg">B</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
</tbody>
</table>
</div>
</section>
<section className="dsa-section">
<div className="section-header">
<div className="section-title">
<h3>Day 4: Linked List (Part 2)</h3>
<span className="section-progress">0/4</span>
</div>
<button className="section-toggle"><i className="fas fa-chevron-down"></i></button>
</div>
<div className="section-content">
<table className="problems-table">
<thead><tr><th className="col-checkbox"><input type="checkbox" /></th><th className="col-problem">Problem</th><th className="col-article">Article</th><th className="col-youtube">Youtube</th><th className="col-practice">Practice</th><th className="col-level">Level</th><th className="col-timer">Timer</th><th className="col-company">Company</th><th className="col-save">Save</th><th className="col-complete">Complete</th></tr></thead>
<tbody>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/remove-nth-node-from-end-of-list/" target="_blank">Remove Nth Node From End</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/remove-nth-node-from-end-of-list/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=XVuQxVej6y8"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/remove-nth-node-from-end-of-list/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="30">30 Min</button></td><td className="col-company"><span className="company-logo" data-company="Amazon">A</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/palindrome-linked-list/" target="_blank">Palindrome Linked List</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/problems/check-if-linked-list-is-pallindrome/1" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=yOzXX-QOF-U"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/palindrome-linked-list/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-easy">Easy</span></td><td className="col-timer"><button className="timer-btn" data-duration="25">25 Min</button></td><td className="col-company"><span className="company-logo" data-company="Microsoft">M</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/flatten-a-multilevel-doubly-linked-list/" target="_blank">Flatten Multilevel List</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/flatten-a-linked-list-with-next-and-child-pointers/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=0w5kxfQq6Ok"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/flatten-a-multilevel-doubly-linked-list/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-hard">Hard</span></td><td className="col-timer"><button className="timer-btn" data-duration="40">40 Min</button></td><td className="col-company"><span className="company-logo" data-company="Google">G</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/copy-list-with-random-pointer/" target="_blank">Copy List with Random Pointer</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/a-linked-list-with-next-and-arbit-pointer/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=7k-P0N5kD3E"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/copy-list-with-random-pointer/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-hard">Hard</span></td><td className="col-timer"><button className="timer-btn" data-duration="45">45 Min</button></td><td className="col-company"><span className="company-logo" data-company="Amazon">A</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
</tbody>
</table>
</div>
</section>
<section className="dsa-section">
<div className="section-header">
<div className="section-title">
<h3>Day 5: Stacks &amp; Queues</h3>
<span className="section-progress">0/5</span>
</div>
<button className="section-toggle"><i className="fas fa-chevron-down"></i></button>
</div>
<div className="section-content">
<table className="problems-table">
<thead><tr><th className="col-checkbox"><input type="checkbox" /></th><th className="col-problem">Problem</th><th className="col-article">Article</th><th className="col-youtube">Youtube</th><th className="col-practice">Practice</th><th className="col-level">Level</th><th className="col-timer">Timer</th><th className="col-company">Company</th><th className="col-save">Save</th><th className="col-complete">Complete</th></tr></thead>
<tbody>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/valid-parentheses/" target="_blank">Valid Parentheses</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/check-for-balanced-parentheses-in-an-expression/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=WL_dVH2cPE8"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/valid-parentheses/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-easy">Easy</span></td><td className="col-timer"><button className="timer-btn" data-duration="20">20 Min</button></td><td className="col-company"><span className="company-logo" data-company="Amazon">A</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/implement-queue-using-stacks/" target="_blank">Implement Queue Using Stacks</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/problems/queue-using-stack/1" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=F8p7FhIo2f8"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/implement-queue-using-stacks/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-easy">Easy</span></td><td className="col-timer"><button className="timer-btn" data-duration="25">25 Min</button></td><td className="col-company"><span className="company-logo" data-company="Microsoft">M</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/trapping-rain-water/" target="_blank">Trapping Rain Water</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/trapping-rain-water/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=ZI2z5pq0TqA"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/trapping-rain-water/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-hard">Hard</span></td><td className="col-timer"><button className="timer-btn" data-duration="45">45 Min</button></td><td className="col-company"><span className="company-logo" data-company="Google">G</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/largest-rectangle-in-histogram/" target="_blank">Largest Rectangle in Histogram</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/largest-rectangle-in-histogram/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=VNbkzsnllsU"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/largest-rectangle-in-histogram/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-hard">Hard</span></td><td className="col-timer"><button className="timer-btn" data-duration="40">40 Min</button></td><td className="col-company"><span className="company-logo" data-company="Amazon">A</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/min-stack/" target="_blank">Min Stack</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/design-a-stack-that-supports-getmin-in-o-1-time-and-o-1-extra-space/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=ZvHeWEeHsPE"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/min-stack/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="30">30 Min</button></td><td className="col-company"><span className="company-logo" data-company="Facebook">F</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
</tbody>
</table>
</div>
</section>
<section className="dsa-section">
<div className="section-header">
<div className="section-title">
<h3>Day 6: Binary Trees (Part 1)</h3>
<span className="section-progress">0/5</span>
</div>
<button className="section-toggle"><i className="fas fa-chevron-down"></i></button>
</div>
<div className="section-content">
<table className="problems-table">
<thead><tr><th className="col-checkbox"><input type="checkbox" /></th><th className="col-problem">Problem</th><th className="col-article">Article</th><th className="col-youtube">Youtube</th><th className="col-practice">Practice</th><th className="col-level">Level</th><th className="col-timer">Timer</th><th className="col-company">Company</th><th className="col-save">Save</th><th className="col-complete">Complete</th></tr></thead>
<tbody>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/binary-tree-inorder-traversal/" target="_blank">Inorder Traversal</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/problems/inorder-traversal/1" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=nzmtCFNJTbQ"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/binary-tree-inorder-traversal/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-easy">Easy</span></td><td className="col-timer"><button className="timer-btn" data-duration="25">25 Min</button></td><td className="col-company"><span className="company-logo" data-company="Amazon">A</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/binary-tree-level-order-traversal/" target="_blank">Level Order Traversal</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/problems/level-order-traversal/1" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=mIX0vj7ZrTs"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/binary-tree-level-order-traversal/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="30">30 Min</button></td><td className="col-company"><span className="company-logo" data-company="Google">G</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/same-tree/" target="_blank">Same Tree</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/check-if-two-trees-are-same/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=vPqdPEgrn5I"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/same-tree/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-easy">Easy</span></td><td className="col-timer"><button className="timer-btn" data-duration="20">20 Min</button></td><td className="col-company"><span className="company-logo" data-company="Microsoft">M</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/invert-binary-tree/" target="_blank">Invert Binary Tree</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/invert-a-binary-tree/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=aJjDM4FCkLk"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/invert-binary-tree/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-easy">Easy</span></td><td className="col-timer"><button className="timer-btn" data-duration="20">20 Min</button></td><td className="col-company"><span className="company-logo" data-company="Amazon">A</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/maximum-depth-of-binary-tree/" target="_blank">Maximum Depth</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/problems/height-of-binary-tree/1" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=eD3wLu7GEEA"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/maximum-depth-of-binary-tree/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-easy">Easy</span></td><td className="col-timer"><button className="timer-btn" data-duration="20">20 Min</button></td><td className="col-company"><span className="company-logo" data-company="Facebook">F</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
</tbody>
</table>
</div>
</section>
<section className="dsa-section">
<div className="section-header">
<div className="section-title">
<h3>Day 7: Binary Trees (Part 2)</h3>
<span className="section-progress">0/4</span>
</div>
<button className="section-toggle"><i className="fas fa-chevron-down"></i></button>
</div>
<div className="section-content">
<table className="problems-table">
<thead><tr><th className="col-checkbox"><input type="checkbox" /></th><th className="col-problem">Problem</th><th className="col-article">Article</th><th className="col-youtube">Youtube</th><th className="col-practice">Practice</th><th className="col-level">Level</th><th className="col-timer">Timer</th><th className="col-company">Company</th><th className="col-save">Save</th><th className="col-complete">Complete</th></tr></thead>
<tbody>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/balanced-binary-tree/" target="_blank">Balanced Binary Tree</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/balanced-binary-tree/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=LU4fGD-fgJQ"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/balanced-binary-tree/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-easy">Easy</span></td><td className="col-timer"><button className="timer-btn" data-duration="25">25 Min</button></td><td className="col-company"><span className="company-logo" data-company="Amazon">A</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/path-sum/" target="_blank">Path Sum</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/problems/root-to-leaf-path-sum/1" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=Jq5iMvjgNrQ"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/path-sum/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-easy">Easy</span></td><td className="col-timer"><button className="timer-btn" data-duration="25">25 Min</button></td><td className="col-company"><span className="company-logo" data-company="Microsoft">M</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/path-sum-ii/" target="_blank">Path Sum II</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/path-sum-in-a-tree/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=i81V0RLl6d8"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/path-sum-ii/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="35">35 Min</button></td><td className="col-company"><span className="company-logo" data-company="Google">G</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/binary-tree-maximum-path-sum/" target="_blank">Binary Tree Maximum Path Sum</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/maximum-path-sum-in-a-binary-tree/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=5KUg0IqaVBc"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/binary-tree-maximum-path-sum/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-hard">Hard</span></td><td className="col-timer"><button className="timer-btn" data-duration="45">45 Min</button></td><td className="col-company"><span className="company-logo" data-company="Amazon">A</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
</tbody>
</table>
</div>
</section>
<section className="dsa-section">
<div className="section-header">
<div className="section-title">
<h3>Day 8: Graphs &amp; DFS</h3>
<span className="section-progress">0/5</span>
</div>
<button className="section-toggle"><i className="fas fa-chevron-down"></i></button>
</div>
<div className="section-content">
<table className="problems-table">
<thead><tr><th className="col-checkbox"><input type="checkbox" /></th><th className="col-problem">Problem</th><th className="col-article">Article</th><th className="col-youtube">Youtube</th><th className="col-practice">Practice</th><th className="col-level">Level</th><th className="col-timer">Timer</th><th className="col-company">Company</th><th className="col-save">Save</th><th className="col-complete">Complete</th></tr></thead>
<tbody>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/number-of-islands/" target="_blank">Number of Islands</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/find-the-number-of-islands/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=9FjB1qQSLf4"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/number-of-islands/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="30">30 Min</button></td><td className="col-company"><span className="company-logo" data-company="Amazon">A</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/surrounded-regions/" target="_blank">Surrounded Regions</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/surrounded-regions-leetcode/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=v3Bz9K8C1cE"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/surrounded-regions/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="35">35 Min</button></td><td className="col-company"><span className="company-logo" data-company="Google">G</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/clone-graph/" target="_blank">Clone Graph</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/clone-a-graph/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=4L7Q9NnHl4k"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/clone-graph/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="35">35 Min</button></td><td className="col-company"><span className="company-logo" data-company="Microsoft">M</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/word-search/" target="_blank">Word Search</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/problems/word-search/1" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=i1BpIm3sWE4"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/word-search/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="40">40 Min</button></td><td className="col-company"><span className="company-logo" data-company="Facebook">F</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/word-search-ii/" target="_blank">Word Search II</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/problems/word-search-ii/1" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=Sc1Qz-6qCrE"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/word-search-ii/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-hard">Hard</span></td><td className="col-timer"><button className="timer-btn" data-duration="50">50 Min</button></td><td className="col-company"><span className="company-logo" data-company="Amazon">A</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
</tbody>
</table>
</div>
</section>
<section className="dsa-section">
<div className="section-header">
<div className="section-title">
<h3>Day 9: BFS &amp; Graphs (Part 2)</h3>
<span className="section-progress">0/4</span>
</div>
<button className="section-toggle"><i className="fas fa-chevron-down"></i></button>
</div>
<div className="section-content">
<table className="problems-table">
<thead><tr><th className="col-checkbox"><input type="checkbox" /></th><th className="col-problem">Problem</th><th className="col-article">Article</th><th className="col-youtube">Youtube</th><th className="col-practice">Practice</th><th className="col-level">Level</th><th className="col-timer">Timer</th><th className="col-company">Company</th><th className="col-save">Save</th><th className="col-complete">Complete</th></tr></thead>
<tbody>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/course-schedule/" target="_blank">Course Schedule</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/problems/course-schedule-i/1" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=Akt3ZpnyG80"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/course-schedule/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="35">35 Min</button></td><td className="col-company"><span className="company-logo" data-company="Amazon">A</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/course-schedule-ii/" target="_blank">Course Schedule II</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/problems/course-schedule/1" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=rZNUc-iDg_4"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/course-schedule-ii/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="40">40 Min</button></td><td className="col-company"><span className="company-logo" data-company="Google">G</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/alien-dictionary/" target="_blank">Alien Dictionary</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/problems/alien-dictionary/1" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=6kTZxOO7Yl8"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/alien-dictionary/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-hard">Hard</span></td><td className="col-timer"><button className="timer-btn" data-duration="45">45 Min</button></td><td className="col-company"><span className="company-logo" data-company="Microsoft">M</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/network-delay-time/" target="_blank">Network Delay Time</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/problems/network-delay-time/1" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=9Aa7fKLU2Uw"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/network-delay-time/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="40">40 Min</button></td><td className="col-company"><span className="company-logo" data-company="Facebook">F</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
</tbody>
</table>
</div>
</section>
<section className="dsa-section">
<div className="section-header">
<div className="section-title">
<h3>Day 10: Dynamic Programming (Part 1)</h3>
<span className="section-progress">0/5</span>
</div>
<button className="section-toggle"><i className="fas fa-chevron-down"></i></button>
</div>
<div className="section-content">
<table className="problems-table">
<thead><tr><th className="col-checkbox"><input type="checkbox" /></th><th className="col-problem">Problem</th><th className="col-article">Article</th><th className="col-youtube">Youtube</th><th className="col-practice">Practice</th><th className="col-level">Level</th><th className="col-timer">Timer</th><th className="col-company">Company</th><th className="col-save">Save</th><th className="col-complete">Complete</th></tr></thead>
<tbody>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/climbing-stairs/" target="_blank">Climbing Stairs</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/count-ways-to-reach-the-nth-stair/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=mDxtMJjdLkE"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/climbing-stairs/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-easy">Easy</span></td><td className="col-timer"><button className="timer-btn" data-duration="20">20 Min</button></td><td className="col-company"><span className="company-logo" data-company="Amazon">A</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/house-robber/" target="_blank">House Robber</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/problems/maximum-money2855/1" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=xlvznje5Z2o"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/house-robber/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="30">30 Min</button></td><td className="col-company"><span className="company-logo" data-company="Google">G</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/house-robber-ii/" target="_blank">House Robber II</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/house-robber-ii/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=rq_DbNjZIAE"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/house-robber-ii/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="35">35 Min</button></td><td className="col-company"><span className="company-logo" data-company="Microsoft">M</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/word-break/" target="_blank">Word Break</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/problems/word-break1352/1" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=Sx4PiNU-P5w"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/word-break/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="35">35 Min</button></td><td className="col-company"><span className="company-logo" data-company="Facebook">F</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/word-break-ii/" target="_blank">Word Break II</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/problems/word-break-part-23249/1" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=qKV29UxKqOQ"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/word-break-ii/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-hard">Hard</span></td><td className="col-timer"><button className="timer-btn" data-duration="45">45 Min</button></td><td className="col-company"><span className="company-logo" data-company="Amazon">A</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
</tbody>
</table>
</div>
</section>
<section className="dsa-section">
<div className="section-header">
<div className="section-title">
<h3>Day 11: DP (Part 2) - Longest Subsequence</h3>
<span className="section-progress">0/5</span>
</div>
<button className="section-toggle"><i className="fas fa-chevron-down"></i></button>
</div>
<div className="section-content">
<table className="problems-table">
<thead><tr><th className="col-checkbox"><input type="checkbox" /></th><th className="col-problem">Problem</th><th className="col-article">Article</th><th className="col-youtube">Youtube</th><th className="col-practice">Practice</th><th className="col-level">Level</th><th className="col-timer">Timer</th><th className="col-company">Company</th><th className="col-save">Save</th><th className="col-complete">Complete</th></tr></thead>
<tbody>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/longest-increasing-subsequence/" target="_blank">LIS</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/problems/longest-increasing-subsequence-1587115620/0" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=BYCFXX7Vw8A"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/longest-increasing-subsequence/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="35">35 Min</button></td><td className="col-company"><span className="company-logo" data-company="Amazon">A</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/longest-common-subsequence/" target="_blank">LCS</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/problems/longest-common-subsequence-1587115620/0" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=oxnSaF40Gn8"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/longest-common-subsequence/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="40">40 Min</button></td><td className="col-company"><span className="company-logo" data-company="Google">G</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/edit-distance/" target="_blank">Edit Distance</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/problems/edit-distance3702/1" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=Xo2Z7j1hhXY"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/edit-distance/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-hard">Hard</span></td><td className="col-timer"><button className="timer-btn" data-duration="45">45 Min</button></td><td className="col-company"><span className="company-logo" data-company="Microsoft">M</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/distinct-subsequences/" target="_blank">Distinct Subsequences</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/problems/number-of-distinct-subsequences0909/0" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=VeNp03DhYu0"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/distinct-subsequences/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-hard">Hard</span></td><td className="col-timer"><button className="timer-btn" data-duration="45">45 Min</button></td><td className="col-company"><span className="company-logo" data-company="Facebook">F</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/best-time-to-buy-and-sell-stock/" target="_blank">Best Time to Buy Stock</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/problems/buy-stock-2/0" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=1Lv1z_3EH7c"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/best-time-to-buy-and-sell-stock/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-easy">Easy</span></td><td className="col-timer"><button className="timer-btn" data-duration="25">25 Min</button></td><td className="col-company"><span className="company-logo" data-company="Amazon">A</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
</tbody>
</table>
</div>
</section>
<section className="dsa-section">
<div className="section-header">
<div className="section-title">
<h3>Day 12: DP (Part 3) - 2D DP</h3>
<span className="section-progress">0/4</span>
</div>
<button className="section-toggle"><i className="fas fa-chevron-down"></i></button>
</div>
<div className="section-content">
<table className="problems-table">
<thead><tr><th className="col-checkbox"><input type="checkbox" /></th><th className="col-problem">Problem</th><th className="col-article">Article</th><th className="col-youtube">Youtube</th><th className="col-practice">Practice</th><th className="col-level">Level</th><th className="col-timer">Timer</th><th className="col-company">Company</th><th className="col-save">Save</th><th className="col-complete">Complete</th></tr></thead>
<tbody>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/unique-paths/" target="_blank">Unique Paths</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/count-the-number-of-ways-to-reach-dest-in-a-maze/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=2ZGgKV0KwFw"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/unique-paths/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="30">30 Min</button></td><td className="col-company"><span className="company-logo" data-company="Amazon">A</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/minimum-path-sum/" target="_blank">Minimum Path Sum</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/minimum-path-sum/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=lBRPBjdWt74"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/minimum-path-sum/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="35">35 Min</button></td><td className="col-company"><span className="company-logo" data-company="Google">G</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/maximal-square/" target="_blank">Maximal Square</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/maximal-square/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=M25IBvexA40"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/maximal-square/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="35">35 Min</button></td><td className="col-company"><span className="company-logo" data-company="Microsoft">M</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/interleaving-string/" target="_blank">Interleaving String</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/check-if-string-is-interleaving-of-two-other-strings/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=gh1JgNGVVr4"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/interleaving-string/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-hard">Hard</span></td><td className="col-timer"><button className="timer-btn" data-duration="45">45 Min</button></td><td className="col-company"><span className="company-logo" data-company="Facebook">F</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
</tbody>
</table>
</div>
</section>
<section className="dsa-section">
<div className="section-header">
<div className="section-title">
<h3>Day 13: Greedy Algorithms</h3>
<span className="section-progress">0/5</span>
</div>
<button className="section-toggle"><i className="fas fa-chevron-down"></i></button>
</div>
<div className="section-content">
<table className="problems-table">
<thead><tr><th className="col-checkbox"><input type="checkbox" /></th><th className="col-problem">Problem</th><th className="col-article">Article</th><th className="col-youtube">Youtube</th><th className="col-practice">Practice</th><th className="col-level">Level</th><th className="col-timer">Timer</th><th className="col-company">Company</th><th className="col-save">Save</th><th className="col-complete">Complete</th></tr></thead>
<tbody>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/jump-game/" target="_blank">Jump Game</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/problems/jump-game/1" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=UZUUiZiM65s"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/jump-game/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="30">30 Min</button></td><td className="col-company"><span className="company-logo" data-company="Amazon">A</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/jump-game-ii/" target="_blank">Jump Game II</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/jump-game-ii/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=SFzJLfh8Hus"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/jump-game-ii/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-hard">Hard</span></td><td className="col-timer"><button className="timer-btn" data-duration="40">40 Min</button></td><td className="col-company"><span className="company-logo" data-company="Google">G</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/gas-station/" target="_blank">Gas Station</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/problems/circular-tour-1587115620/1" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=D7yc0QKGW2w"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/gas-station/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="35">35 Min</button></td><td className="col-company"><span className="company-logo" data-company="Microsoft">M</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/hand-of-straights/" target="_blank">Hand of Straights</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/hand-of-straights/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=aAMcJTJzVnE"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/hand-of-straights/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="35">35 Min</button></td><td className="col-company"><span className="company-logo" data-company="Facebook">F</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/candy/" target="_blank">Candy</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/problems/candy/0" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=U6v3wyJ6k-E"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/candy/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-hard">Hard</span></td><td className="col-timer"><button className="timer-btn" data-duration="45">45 Min</button></td><td className="col-company"><span className="company-logo" data-company="Amazon">A</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
</tbody>
</table>
</div>
</section>
<section className="dsa-section">
<div className="section-header">
<div className="section-title">
<h3>Day 14: Backtracking (Part 1)</h3>
<span className="section-progress">0/5</span>
</div>
<button className="section-toggle"><i className="fas fa-chevron-down"></i></button>
</div>
<div className="section-content">
<table className="problems-table">
<thead><tr><th className="col-checkbox"><input type="checkbox" /></th><th className="col-problem">Problem</th><th className="col-article">Article</th><th className="col-youtube">Youtube</th><th className="col-practice">Practice</th><th className="col-level">Level</th><th className="col-timer">Timer</th><th className="col-company">Company</th><th className="col-save">Save</th><th className="col-complete">Complete</th></tr></thead>
<tbody>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/permutations/" target="_blank">Permutations</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/write-a-c-program-to-print-all-permutations-of-a-given-string/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=RJVL80ecg0s"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/permutations/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="35">35 Min</button></td><td className="col-company"><span className="company-logo" data-company="Amazon">A</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/permutations-ii/" target="_blank">Permutations II</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/permute-a-string-by-changing-case/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=6v6xqN8THVM"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/permutations-ii/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="40">40 Min</button></td><td className="col-company"><span className="company-logo" data-company="Google">G</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/combinations/" target="_blank">Combinations</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/print-all-possible-combinations-of-r-elements-in-a-given-array-of-n-elements/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=8bKv1_6xHx8"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/combinations/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="35">35 Min</button></td><td className="col-company"><span className="company-logo" data-company="Microsoft">M</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/combination-sum/" target="_blank">Combination Sum</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/combination-sum/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=MAJxWM8_pxo"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/combination-sum/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="40">40 Min</button></td><td className="col-company"><span className="company-logo" data-company="Facebook">F</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/combination-sum-ii/" target="_blank">Combination Sum II</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/combination-sum-ii/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=I2BVL8J4qUU"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/combination-sum-ii/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="40">40 Min</button></td><td className="col-company"><span className="company-logo" data-company="Amazon">A</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
</tbody>
</table>
</div>
</section>
<section className="dsa-section">
<div className="section-header">
<div className="section-title">
<h3>Day 15: Backtracking (Part 2)</h3>
<span className="section-progress">0/4</span>
</div>
<button className="section-toggle"><i className="fas fa-chevron-down"></i></button>
</div>
<div className="section-content">
<table className="problems-table">
<thead><tr><th className="col-checkbox"><input type="checkbox" /></th><th className="col-problem">Problem</th><th className="col-article">Article</th><th className="col-youtube">Youtube</th><th className="col-practice">Practice</th><th className="col-level">Level</th><th className="col-timer">Timer</th><th className="col-company">Company</th><th className="col-save">Save</th><th className="col-complete">Complete</th></tr></thead>
<tbody>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/subsets/" target="_blank">Subsets</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/print-all-subsets-of-given-size/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=bP2E9lпочаток"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/subsets/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="35">35 Min</button></td><td className="col-company"><span className="company-logo" data-company="Amazon">A</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/subsets-ii/" target="_blank">Subsets II</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/subsets-ii/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=CFx1G1c8Jvw"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/subsets-ii/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="40">40 Min</button></td><td className="col-company"><span className="company-logo" data-company="Google">G</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/sudoku-solver/" target="_blank">Sudoku Solver</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/sudoku-backtracking-7/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=K3Y_eKScSXE"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/sudoku-solver/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-hard">Hard</span></td><td className="col-timer"><button className="timer-btn" data-duration="50">50 Min</button></td><td className="col-company"><span className="company-logo" data-company="Microsoft">M</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/n-queens/" target="_blank">N-Queens</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/problems/n-queen-problem0315/1" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=wGbuCyNpxIQ"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/n-queens/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-hard">Hard</span></td><td className="col-timer"><button className="timer-btn" data-duration="50">50 Min</button></td><td className="col-company"><span className="company-logo" data-company="Facebook">F</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
</tbody>
</table>
</div>
</section>
<section className="dsa-section">
<div className="section-header">
<div className="section-title">
<h3>Day 16: Bit Manipulation</h3>
<span className="section-progress">0/5</span>
</div>
<button className="section-toggle"><i className="fas fa-chevron-down"></i></button>
</div>
<div className="section-content">
<table className="problems-table">
<thead><tr><th className="col-checkbox"><input type="checkbox" /></th><th className="col-problem">Problem</th><th className="col-article">Article</th><th className="col-youtube">Youtube</th><th className="col-practice">Practice</th><th className="col-level">Level</th><th className="col-timer">Timer</th><th className="col-company">Company</th><th className="col-save">Save</th><th className="col-complete">Complete</th></tr></thead>
<tbody>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/single-number/" target="_blank">Single Number</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/find-the-element-that-appears-once/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=zL-u5nsBPsE"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/single-number/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-easy">Easy</span></td><td className="col-timer"><button className="timer-btn" data-duration="20">20 Min</button></td><td className="col-company"><span className="company-logo" data-company="Amazon">A</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/single-number-ii/" target="_blank">Single Number II</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/find-the-element-that-appears-once-in-array-where-every-other-element-appears-twice/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=K8JfK3sJi9c"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/single-number-ii/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="35">35 Min</button></td><td className="col-company"><span className="company-logo" data-company="Google">G</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/sum-of-two-integers/" target="_blank">Sum of Two Integers</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/add-two-numbers-without-using-arithmetic-operator/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=IXzakKDAMAw"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/sum-of-two-integers/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="35">35 Min</button></td><td className="col-company"><span className="company-logo" data-company="Microsoft">M</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/number-of-1-bits/" target="_blank">Number of 1 Bits</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/problems/count-total-set-bits-1587115620/1" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=XC70t_c6aXc"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/number-of-1-bits/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-easy">Easy</span></td><td className="col-timer"><button className="timer-btn" data-duration="20">20 Min</button></td><td className="col-company"><span className="company-logo" data-company="Facebook">F</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/reverse-bits/" target="_blank">Reverse Bits</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/reverse-bits-of-an-integer/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=YM7pSKiJzJU"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/reverse-bits/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-easy">Easy</span></td><td className="col-timer"><button className="timer-btn" data-duration="20">20 Min</button></td><td className="col-company"><span className="company-logo" data-company="Amazon">A</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
</tbody>
</table>
</div>
</section>
<section className="dsa-section">
<div className="section-header">
<div className="section-title">
<h3>Day 17: Sorting &amp; Searching (Part 1)</h3>
<span className="section-progress">0/5</span>
</div>
<button className="section-toggle"><i className="fas fa-chevron-down"></i></button>
</div>
<div className="section-content">
<table className="problems-table">
<thead><tr><th className="col-checkbox"><input type="checkbox" /></th><th className="col-problem">Problem</th><th className="col-article">Article</th><th className="col-youtube">Youtube</th><th className="col-practice">Practice</th><th className="col-level">Level</th><th className="col-timer">Timer</th><th className="col-company">Company</th><th className="col-save">Save</th><th className="col-complete">Complete</th></tr></thead>
<tbody>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/search-insert-position/" target="_blank">Search Insert Position</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/search-insert-position/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=0pqLK60-DhI"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/search-insert-position/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-easy">Easy</span></td><td className="col-timer"><button className="timer-btn" data-duration="20">20 Min</button></td><td className="col-company"><span className="company-logo" data-company="Amazon">A</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/search-a-2d-matrix/" target="_blank">Search 2D Matrix</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/search-a-2d-matrix/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=ZH0e7b8nXXU"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/search-a-2d-matrix/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="30">30 Min</button></td><td className="col-company"><span className="company-logo" data-company="Google">G</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/first-bad-version/" target="_blank">First Bad Version</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/first-bad-version/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=XdXQAaVX8a4"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/first-bad-version/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-easy">Easy</span></td><td className="col-timer"><button className="timer-btn" data-duration="25">25 Min</button></td><td className="col-company"><span className="company-logo" data-company="Microsoft">M</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/" target="_blank">Find First &amp; Last Position</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/find-first-and-last-occurrence-of-element-in-sorted-array/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=Vks_NqBEL3s"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="35">35 Min</button></td><td className="col-company"><span className="company-logo" data-company="Facebook">F</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/search-in-rotated-sorted-array/" target="_blank">Search in Rotated Array</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/problems/search-in-a-rotated-array4618/1" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=QdVrUwfzfMs"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/search-in-rotated-sorted-array/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="35">35 Min</button></td><td className="col-company"><span className="company-logo" data-company="Amazon">A</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
</tbody>
</table>
</div>
</section>
<section className="dsa-section">
<div className="section-header">
<div className="section-title">
<h3>Day 18: BST (Part 1)</h3>
<span className="section-progress">0/5</span>
</div>
<button className="section-toggle"><i className="fas fa-chevron-down"></i></button>
</div>
<div className="section-content">
<table className="problems-table">
<thead><tr><th className="col-checkbox"><input type="checkbox" /></th><th className="col-problem">Problem</th><th className="col-article">Article</th><th className="col-youtube">Youtube</th><th className="col-practice">Practice</th><th className="col-level">Level</th><th className="col-timer">Timer</th><th className="col-company">Company</th><th className="col-save">Save</th><th className="col-complete">Complete</th></tr></thead>
<tbody>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/validate-binary-search-tree/" target="_blank">Validate BST</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/validate-binary-search-tree/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=f-sj7I5oH6c"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/validate-binary-search-tree/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="30">30 Min</button></td><td className="col-company"><span className="company-logo" data-company="Amazon">A</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/kth-smallest-element-in-a-bst/" target="_blank">Kth Smallest in BST</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/problems/find-k-th-smallest-element-in-bst/1" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=BkrdLo-nkrw"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/kth-smallest-element-in-a-bst/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="35">35 Min</button></td><td className="col-company"><span className="company-logo" data-company="Google">G</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/" target="_blank">Lowest Common Ancestor BST</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/problems/lowest-common-ancestor-in-a-bst/1" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=m8eWfvSGWQ4"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-easy">Easy</span></td><td className="col-timer"><button className="timer-btn" data-duration="25">25 Min</button></td><td className="col-company"><span className="company-logo" data-company="Microsoft">M</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/binary-search-tree-iterator/" target="_blank">BST Iterator</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/binary-search-tree-iterator/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=P3n1j37BZ5Q"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/binary-search-tree-iterator/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="40">40 Min</button></td><td className="col-company"><span className="company-logo" data-company="Facebook">F</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/inorder-successor-in-bst/" target="_blank">Inorder Successor in BST</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/inorder-successor-in-binary-search-tree/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=DvI6b1cqzqw"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/inorder-successor-in-bst/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="35">35 Min</button></td><td className="col-company"><span className="company-logo" data-company="Amazon">A</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
</tbody>
</table>
</div>
</section>
<section className="dsa-section">
<div className="section-header">
<div className="section-title">
<h3>Day 19: Heaps &amp; Priority Queues</h3>
<span className="section-progress">0/5</span>
</div>
<button className="section-toggle"><i className="fas fa-chevron-down"></i></button>
</div>
<div className="section-content">
<table className="problems-table">
<thead><tr><th className="col-checkbox"><input type="checkbox" /></th><th className="col-problem">Problem</th><th className="col-article">Article</th><th className="col-youtube">Youtube</th><th className="col-practice">Practice</th><th className="col-level">Level</th><th className="col-timer">Timer</th><th className="col-company">Company</th><th className="col-save">Save</th><th className="col-complete">Complete</th></tr></thead>
<tbody>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/kth-largest-element-in-an-array/" target="_blank">Kth Largest Element</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/problems/kth-largest-element5034/1" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=XEmy13g1Qxc"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/kth-largest-element-in-an-array/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="35">35 Min</button></td><td className="col-company"><span className="company-logo" data-company="Amazon">A</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/merge-k-sorted-lists/" target="_blank">Merge K Sorted Lists</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/merge-k-sorted-linked-lists/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=gA_i1Z03SXQ"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/merge-k-sorted-lists/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-hard">Hard</span></td><td className="col-timer"><button className="timer-btn" data-duration="45">45 Min</button></td><td className="col-company"><span className="company-logo" data-company="Google">G</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/top-k-frequent-elements/" target="_blank">Top K Frequent Elements</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/problems/top-k-frequent-elements-in-array/1" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=YPTqKIgVk-k"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/top-k-frequent-elements/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="40">40 Min</button></td><td className="col-company"><span className="company-logo" data-company="Microsoft">M</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/find-median-from-data-stream/" target="_blank">Find Median from Data Stream</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/find-median-in-stream/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=itmhHiLZclw"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/find-median-from-data-stream/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-hard">Hard</span></td><td className="col-timer"><button className="timer-btn" data-duration="50">50 Min</button></td><td className="col-company"><span className="company-logo" data-company="Facebook">F</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/reorganize-string/" target="_blank">Reorganize String</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/reorganize-string/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=2g_K5UQJsZE"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/reorganize-string/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="35">35 Min</button></td><td className="col-company"><span className="company-logo" data-company="Amazon">A</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
</tbody>
</table>
</div>
</section>
<section className="dsa-section">
<div className="section-header">
<div className="section-title">
<h3>Day 20: Trie &amp; Hashing</h3>
<span className="section-progress">0/4</span>
</div>
<button className="section-toggle"><i className="fas fa-chevron-down"></i></button>
</div>
<div className="section-content">
<table className="problems-table">
<thead><tr><th className="col-checkbox"><input type="checkbox" /></th><th className="col-problem">Problem</th><th className="col-article">Article</th><th className="col-youtube">Youtube</th><th className="col-practice">Practice</th><th className="col-level">Level</th><th className="col-timer">Timer</th><th className="col-company">Company</th><th className="col-save">Save</th><th className="col-complete">Complete</th></tr></thead>
<tbody>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/implement-trie-prefix-tree/" target="_blank">Implement Trie</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/trie-insert-and-search/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=zIjfhVPRZCg"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/implement-trie-prefix-tree/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="40">40 Min</button></td><td className="col-company"><span className="company-logo" data-company="Amazon">A</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/search-suggestions-system/" target="_blank">Search Suggestions System</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/search-suggestions-system/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=xBjzJQw5i8c"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/search-suggestions-system/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="40">40 Min</button></td><td className="col-company"><span className="company-logo" data-company="Google">G</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/design-search-autocomplete-system/" target="_blank">Design Autocomplete System</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/design-search-autocomplete-system/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=xCi24yrW3R8"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/design-search-autocomplete-system/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-hard">Hard</span></td><td className="col-timer"><button className="timer-btn" data-duration="50">50 Min</button></td><td className="col-company"><span className="company-logo" data-company="Microsoft">M</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/group-anagrams/" target="_blank">Group Anagrams</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/group-anagrams/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=auf7JjLzhOo"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/group-anagrams/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="35">35 Min</button></td><td className="col-company"><span className="company-logo" data-company="Facebook">F</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
</tbody>
</table>
</div>
</section>
<section className="dsa-section">
<div className="section-header">
<div className="section-title">
<h3>Day 21-23: Advanced Trees &amp; Intervals</h3>
<span className="section-progress">0/3</span>
</div>
<button className="section-toggle"><i className="fas fa-chevron-down"></i></button>
</div>
<div className="section-content">
<table className="problems-table">
<thead><tr><th className="col-checkbox"><input type="checkbox" /></th><th className="col-problem">Problem</th><th className="col-article">Article</th><th className="col-youtube">Youtube</th><th className="col-practice">Practice</th><th className="col-level">Level</th><th className="col-timer">Timer</th><th className="col-company">Company</th><th className="col-save">Save</th><th className="col-complete">Complete</th></tr></thead>
<tbody>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/" target="_blank">Construct BT from Traversal</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/construct-tree-from-given-inorder-and-preorder-traversal/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=aZNaLrVebKc"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="40">40 Min</button></td><td className="col-company"><span className="company-logo" data-company="Amazon">A</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/merge-intervals/" target="_blank">Merge Intervals</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/merge-overlapping-intervals/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=46mHiPcAF9c"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/merge-intervals/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="40">40 Min</button></td><td className="col-company"><span className="company-logo" data-company="Google">G</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/insert-interval/" target="_blank">Insert Interval</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/insert-interval/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=9FtbVzFfaFg"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/insert-interval/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="40">40 Min</button></td><td className="col-company"><span className="company-logo" data-company="Microsoft">M</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
</tbody>
</table>
</div>
</section>
<section className="dsa-section">
<div className="section-header">
<div className="section-title">
<h3>Day 24-25: Sliding Window &amp; Hash Maps</h3>
<span className="section-progress">0/4</span>
</div>
<button className="section-toggle"><i className="fas fa-chevron-down"></i></button>
</div>
<div className="section-content">
<table className="problems-table">
<thead><tr><th className="col-checkbox"><input type="checkbox" /></th><th className="col-problem">Problem</th><th className="col-article">Article</th><th className="col-youtube">Youtube</th><th className="col-practice">Practice</th><th className="col-level">Level</th><th className="col-timer">Timer</th><th className="col-company">Company</th><th className="col-save">Save</th><th className="col-complete">Complete</th></tr></thead>
<tbody>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/sliding-window-maximum/" target="_blank">Sliding Window Maximum</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/sliding-window-maximum/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=xNULqtNpwkE"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/sliding-window-maximum/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-hard">Hard</span></td><td className="col-timer"><button className="timer-btn" data-duration="45">45 Min</button></td><td className="col-company"><span className="company-logo" data-company="Amazon">A</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/minimum-window-substring/" target="_blank">Minimum Window Substring</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/minimum-window-substring/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=jSto0O90qUE"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/minimum-window-substring/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-hard">Hard</span></td><td className="col-timer"><button className="timer-btn" data-duration="50">50 Min</button></td><td className="col-company"><span className="company-logo" data-company="Google">G</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/substring-with-concatenation-of-all-words/" target="_blank">Substring Concatenation</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/substring-with-concatenation-of-all-words/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=EJj-OsH0SBU"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/substring-with-concatenation-of-all-words/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-hard">Hard</span></td><td className="col-timer"><button className="timer-btn" data-duration="50">50 Min</button></td><td className="col-company"><span className="company-logo" data-company="Microsoft">M</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/lru-cache/" target="_blank">LRU Cache</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/lru-cache-implementation/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=kYufX86PT6c"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/lru-cache/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-hard">Hard</span></td><td className="col-timer"><button className="timer-btn" data-duration="50">50 Min</button></td><td className="col-company"><span className="company-logo" data-company="Facebook">F</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
</tbody>
</table>
</div>
</section>
<section className="dsa-section">
<div className="section-header">
<div className="section-title">
<h3>Day 26-27: Matrix &amp; Advanced Topics</h3>
<span className="section-progress">0/4</span>
</div>
<button className="section-toggle"><i className="fas fa-chevron-down"></i></button>
</div>
<div className="section-content">
<table className="problems-table">
<thead><tr><th className="col-checkbox"><input type="checkbox" /></th><th className="col-problem">Problem</th><th className="col-article">Article</th><th className="col-youtube">Youtube</th><th className="col-practice">Practice</th><th className="col-level">Level</th><th className="col-timer">Timer</th><th className="col-company">Company</th><th className="col-save">Save</th><th className="col-complete">Complete</th></tr></thead>
<tbody>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/set-matrix-zeroes/" target="_blank">Set Matrix Zeroes</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/set-matrix-zeroes/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=oKthBP-8TiU"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/set-matrix-zeroes/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="35">35 Min</button></td><td className="col-company"><span className="company-logo" data-company="Amazon">A</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/rotate-image/" target="_blank">Rotate Image</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/rotate-matrix-90-degree-clockwise/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=PNz0qvtRKcQ"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/rotate-image/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="35">35 Min</button></td><td className="col-company"><span className="company-logo" data-company="Google">G</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/game-of-life/" target="_blank">Game of Life</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/game-of-life/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=W13QNegRIKU"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/game-of-life/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="40">40 Min</button></td><td className="col-company"><span className="company-logo" data-company="Microsoft">M</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/spiral-matrix/" target="_blank">Spiral Matrix</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/spiral-matrix/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=Si8OnqtxX_s"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/spiral-matrix/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-medium">Medium</span></td><td className="col-timer"><button className="timer-btn" data-duration="35">35 Min</button></td><td className="col-company"><span className="company-logo" data-company="Facebook">F</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
</tbody>
</table>
</div>
</section>
<section className="dsa-section">
<div className="section-header">
<div className="section-title">
<h3>Day 28-30: Final Hard Problems &amp; Review</h3>
<span className="section-progress">0/5</span>
</div>
<button className="section-toggle"><i className="fas fa-chevron-down"></i></button>
</div>
<div className="section-content">
<table className="problems-table">
<thead><tr><th className="col-checkbox"><input type="checkbox" /></th><th className="col-problem">Problem</th><th className="col-article">Article</th><th className="col-youtube">Youtube</th><th className="col-practice">Practice</th><th className="col-level">Level</th><th className="col-timer">Timer</th><th className="col-company">Company</th><th className="col-save">Save</th><th className="col-complete">Complete</th></tr></thead>
<tbody>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/serialize-and-deserialize-binary-tree/" target="_blank">Serialize/Deserialize BT</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/serialize-deserialize-binary-tree/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=nnpR7hQ4jvA"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/serialize-and-deserialize-binary-tree/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-hard">Hard</span></td><td className="col-timer"><button className="timer-btn" data-duration="50">50 Min</button></td><td className="col-company"><span className="company-logo" data-company="Amazon">A</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/wildcard-matching/" target="_blank">Wildcard Matching</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/wildcard-pattern-matching/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=Sp9-KjMWEb0"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/wildcard-matching/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-hard">Hard</span></td><td className="col-timer"><button className="timer-btn" data-duration="50">50 Min</button></td><td className="col-company"><span className="company-logo" data-company="Google">G</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/basic-calculator/" target="_blank">Basic Calculator</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/basic-calculator/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=Z3tHr1x-cJY"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/basic-calculator/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-hard">Hard</span></td><td className="col-timer"><button className="timer-btn" data-duration="50">50 Min</button></td><td className="col-company"><span className="company-logo" data-company="Microsoft">M</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/alien-dictionary/" target="_blank">Alien Dictionary (Revisit)</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/alien-dictionary/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=6kTZxOO7Yl8"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/alien-dictionary/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-hard">Hard</span></td><td className="col-timer"><button className="timer-btn" data-duration="50">50 Min</button></td><td className="col-company"><span className="company-logo" data-company="Facebook">F</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
<tr><td className="col-checkbox"><input type="checkbox" /></td><td className="col-problem"><a href="https://leetcode.com/problems/median-of-two-sorted-arrays/" target="_blank">Median of Two Sorted Arrays</a></td><td className="col-article"><a href="https://www.geeksforgeeks.org/dsa/median-of-two-sorted-arrays/" rel="noopener noreferrer" target="_blank"><i className="fas fa-file-alt"></i></a></td><td className="col-youtube"><a href="https://www.youtube.com/watch?v=LPUQwUULn0E"><i className="fas fa-play-circle"></i></a></td><td className="col-practice"><a href="https://leetcode.com/problems/median-of-two-sorted-arrays/"><i className="fas fa-code"></i></a></td><td className="col-level"><span className="level-badge level-hard">Hard</span></td><td className="col-timer"><button className="timer-btn" data-duration="50">50 Min</button></td><td className="col-company"><span className="company-logo" data-company="Amazon">A</span></td><td className="col-save"><button className="save-btn"><i className="far fa-bookmark"></i></button></td><td className="col-complete"><button className="complete-btn" title="Mark as Complete"><i className="far fa-check-circle"></i></button></td></tr>
</tbody>
</table>
</div>
</section>
</div>
</section>
</div>

      </main>
      <Footer />
    </div>
  );
}
