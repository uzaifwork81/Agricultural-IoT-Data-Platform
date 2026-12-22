// Mobile sidebar toggle
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');
if (menuToggle && sidebar) {
  menuToggle.addEventListener('click', () => sidebar.classList.toggle('open'));
}

// Device connection retry simulation
const retryConnBtn = document.getElementById('retryConnBtn');
const connBar = document.getElementById('connBar');
const connStatus = document.getElementById('connStatus');
if (retryConnBtn && connBar && connStatus) {
  retryConnBtn.addEventListener('click', () => {
    connBar.style.width = '20%';
    connStatus.textContent = 'Status: Reconnecting...';
    setTimeout(() => { connBar.style.width = '65%'; }, 400);
    setTimeout(() => {
      connBar.style.width = '100%';
      connStatus.textContent = 'Status: Connected (verified)';
    }, 1000);
  });
}

// Skip reason form
const skipForm = document.getElementById('skipForm');
if (skipForm) {
  skipForm.addEventListener('submit', (e) => {
    e.preventDefault();
    window.location.href = 'weight-ready.html';
  });
}

// Weight measuring simulation
const wBar = document.getElementById('wBar');
const wPct = document.getElementById('wPct');
const wStatus = document.getElementById('wStatus');
if (wBar && wPct && wStatus) {
  let wp = 0;
  const wTimer = setInterval(() => {
    wp += 25;
    if (wp > 100) wp = 100;
    wBar.style.width = wp + '%';
    wPct.textContent = wp + '%';
    if (wp >= 100) {
      wStatus.textContent = 'Measurement complete!';
      clearInterval(wTimer);
      setTimeout(() => { window.location.href = 'weight-completed.html'; }, 700);
    }
  }, 600);
}

// Blood Pressure measuring simulation
const progressBar = document.getElementById('progressBar');
const progressPct = document.getElementById('progressPct');
const statusText = document.getElementById('statusText');
const statusSub = document.getElementById('statusSub');
const elapsedTime = document.getElementById('elapsedTime');
const restartBtn = document.getElementById('restartBtn');
let bpTimer = null;

function startBPSimulation() {
  if (!progressBar) return;
  let pct = 0;
  let seconds = 0;
  clearInterval(bpTimer);

  progressBar.style.width = '0%';
  progressPct.textContent = '0%';
  statusText.textContent = 'Initializing BP cuff...';
  statusSub.textContent = 'Preparing cuff inflation (sample mode)';
  elapsedTime.textContent = '0s';

  bpTimer = setInterval(() => {
    pct += 20;
    seconds += 1;
    if (pct > 100) pct = 100;

    progressBar.style.width = pct + '%';
    progressPct.textContent = pct + '%';
    elapsedTime.textContent = seconds + 's';

    if (pct === 20) {
      statusText.textContent = 'Inflating cuff...';
      statusSub.textContent = 'Please keep your arm relaxed and steady';
    } else if (pct === 40) {
      statusText.textContent = 'Detecting pulse signal...';
      statusSub.textContent = 'Capturing arterial oscillation waveform';
    } else if (pct === 60) {
      statusText.textContent = 'Reading systolic pressure...';
      statusSub.textContent = 'Hold still while reading stabilizes';
    } else if (pct === 80) {
      statusText.textContent = 'Reading diastolic & pulse rate...';
      statusSub.textContent = 'Deflating cuff smoothly';
    } else if (pct >= 100) {
      statusText.textContent = 'Measurement complete!';
      statusSub.textContent = 'Redirecting to results summary...';
      clearInterval(bpTimer);
      setTimeout(() => { window.location.href = 'bp-completed.html'; }, 900);
    }
  }, 1000);
}

if (progressBar) startBPSimulation();
if (restartBtn) restartBtn.addEventListener('click', startBPSimulation);
