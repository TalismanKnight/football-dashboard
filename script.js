// Load players when page opens
document.addEventListener("DOMContentLoaded", function () {
  displayPlayers();
  loadStats();
  loadLogo();
  loadTheme();
});


function addPlayer() {
  let name = document.getElementById("playerName").value;
  let position = document.getElementById("playerPosition").value;
  let jersey = document.getElementById("jerseyNumber").value;

  if (name === "" || position === "" || jersey === "") {
    alert("Please fill all fields");
    return;
  }

  let player = {
    name: name,
    position: position,
    jersey: jersey
  };

  let players = JSON.parse(localStorage.getItem("players")) || [];
  players.push(player);

  localStorage.setItem("players", JSON.stringify(players));

  displayPlayers();
  clearInputs();
}

function displayPlayers() {
  let playerList = document.getElementById("playerList");
  playerList.innerHTML = "";

  let players = JSON.parse(localStorage.getItem("players")) || [];

  players.forEach(function (p, index) {
  let li = document.createElement("li");
  li.textContent = p.name + " - " + p.position + " (#" + p.jersey + ") ";

  let editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.onclick = function () {
    editPlayer(index);
  };

  let delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.onclick = function () {
    deletePlayer(index);
  };

  li.appendChild(editBtn);
  li.appendChild(delBtn);
  playerList.appendChild(li);
});


}

function clearInputs() {
  document.getElementById("playerName").value = "";
  document.getElementById("playerPosition").value = "";
  document.getElementById("jerseyNumber").value = "";
}

function clearAll() {
  localStorage.removeItem("players");
  displayPlayers();
}

function showFormation() {
  let formation = document.getElementById("formationSelect").value;
  let display = document.getElementById("formationDisplay");

  if (formation === "4-3-3") {
    display.innerHTML = `
      <p>GK</p>
      <p>LB  CB  CB  RB</p>
      <p>CM  CM  CM</p>
      <p>LW  ST  RW</p>
    `;
  }

  if (formation === "4-4-2") {
    display.innerHTML = `
      <p>GK</p>
      <p>LB  CB  CB  RB</p>
      <p>LM  CM  CM  RM</p>
      <p>ST  ST</p>
    `;
  }

  if (formation === "3-5-2") {
    display.innerHTML = `
      <p>GK</p>
      <p>CB  CB  CB</p>
      <p>LM  CM  CM  CM  RM</p>
      <p>ST  ST</p>
    `;
  }
}

window.onload = function () {
  displayPlayers();
  loadStats();
};

function saveMatch() {
  let scored = parseInt(document.getElementById("goalsScored").value);
  let conceded = parseInt(document.getElementById("goalsConceded").value);

  if (isNaN(scored) || isNaN(conceded)) {
    alert("Enter valid scores");
    return;
  }

  let stats = JSON.parse(localStorage.getItem("stats")) || {
    total: 0,
    wins: 0,
    draws: 0,
    losses: 0
  };

  stats.total++;

  if (scored > conceded) stats.wins++;
  else if (scored === conceded) stats.draws++;
  else stats.losses++;

  localStorage.setItem("stats", JSON.stringify(stats));
  loadStats();
  clearMatchInputs();
}

function loadStats() {
  let stats = JSON.parse(localStorage.getItem("stats")) || {
    total: 0,
    wins: 0,
    draws: 0,
    losses: 0
  };

  document.getElementById("totalMatches").textContent = stats.total;
  document.getElementById("wins").textContent = stats.wins;
  document.getElementById("draws").textContent = stats.draws;
  document.getElementById("losses").textContent = stats.losses;
}

function clearMatchInputs() {
  document.getElementById("opponent").value = "";
  document.getElementById("goalsScored").value = "";
  document.getElementById("goalsConceded").value = "";
}

function deletePlayer(index) {
  let players = JSON.parse(localStorage.getItem("players")) || [];
  players.splice(index, 1);
  localStorage.setItem("players", JSON.stringify(players));
  displayPlayers();
}

function uploadLogo() {
  let file = document.getElementById("logoInput").files[0];
  let reader = new FileReader();

  reader.onload = function () {
    localStorage.setItem("teamLogo", reader.result);
    document.getElementById("teamLogo").src = reader.result;
  };

  if (file) {
    reader.readAsDataURL(file);
  }
}

function loadLogo() {
  let savedLogo = localStorage.getItem("teamLogo");
  console.log("Loaded Logo:", savedLogo);

  if (savedLogo) {
    let img = document.getElementById("teamLogo");
    if (img !== null) {
      img.src = savedLogo;
    }
  }
}

function toggleTheme() {
  document.body.classList.toggle("light-mode");

  if (document.body.classList.contains("light-mode")) {
    localStorage.setItem("theme", "light");
  } else {
    localStorage.setItem("theme", "dark");
  }
}

function loadTheme() {
  let savedTheme = localStorage.getItem("theme");
  if (savedTheme === "light") {
    document.body.classList.add("light-mode");
  }
}

async function exportPDF() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  let total = document.getElementById("totalMatches").textContent;
  let wins = document.getElementById("wins").textContent;
  let draws = document.getElementById("draws").textContent;
  let losses = document.getElementById("losses").textContent;

  doc.setFontSize(20);
  doc.text("Football Team Report", 20, 20);

  doc.setFontSize(14);
  doc.text("Total Matches: " + total, 20, 40);
  doc.text("Wins: " + wins, 20, 50);
  doc.text("Draws: " + draws, 20, 60);
  doc.text("Losses: " + losses, 20, 70);

  doc.save("team_report.pdf");
}

function editPlayer(index) {
  let players = JSON.parse(localStorage.getItem("players")) || [];
  let p = players[index];

  document.getElementById("playerName").value = p.name;
  document.getElementById("playerPosition").value = p.position;
  document.getElementById("jerseyNumber").value = p.jersey;

  // Remove old entry so new save replaces it
  players.splice(index, 1);
  localStorage.setItem("players", JSON.stringify(players));
  displayPlayers();
}
