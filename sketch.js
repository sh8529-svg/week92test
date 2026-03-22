let kick, snare, hihat;
let steps = 8;
let currentStep = 0;
let interval = 300;
let checkboxes = [];

function preload() {
  kick = loadSound("kick.mp3");
  snare = loadSound("snare.mp3");
  hihat = loadSound("hihat.mp3");
}

function setup() {
  noCanvas();
  document.body.addEventListener('click', () => { userStartAudio(); }, { once: true });

  const table = document.getElementById("sequencer");
  const drums = ["Kick", "Snare", "HiHat"];
  
  drums.forEach(drum => {
    const row = document.createElement("tr");
    const labelCell = document.createElement("td");
    labelCell.textContent = drum;
    row.appendChild(labelCell);
    
    let rowCheckboxes = [];
    for (let i=0; i<steps; i++) {
      const cell = document.createElement("td");
      const cb = document.createElement("input");
      cb.type = "checkbox";
      cell.appendChild(cb);
      row.appendChild(cell);
      rowCheckboxes.push(cb);
    }
    table.appendChild(row);
    checkboxes.push(rowCheckboxes);
  });

  setInterval(stepSequencer, interval);
}

function stepSequencer() {
  const sounds = [kick, snare, hihat];
  for (let i=0; i<checkboxes.length; i++) {
    if (checkboxes[i][currentStep].checked) {
      sounds[i].play();
    }
  }
  
  currentStep++;
  if (currentStep >= steps) currentStep = 0;
}