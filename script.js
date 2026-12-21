// NexVitals Day 4 — frontend-only interactions shared by the separate page files.
const refreshBtn = document.getElementById("refreshBtn");
if (refreshBtn) refreshBtn.addEventListener("click", () => {
  refreshBtn.textContent = "Refreshing...";
  setTimeout(() => {
    refreshBtn.textContent = "Refresh status";
    const connecting = document.querySelector(".status.connecting");
    if (connecting) { connecting.textContent = "Connected"; connecting.className = "status connected"; }
    const c = document.getElementById("connectedCount"), p = document.getElementById("connectingCount");
    if (c) c.textContent = "4"; if (p) p.textContent = "0";
  }, 800);
});

const connectionDone = document.getElementById("connectionDone");
if (connectionDone) {
  let timer;
  const run = () => {
    clearTimeout(timer);
    const status = document.getElementById("connectionStatus"), progress = document.getElementById("connectionProgress");
    const message = document.getElementById("connectionMessage"), note = document.getElementById("connectionNote");
    status.textContent = "Status: Connecting..."; progress.style.width = "42%";
    message.textContent = "Checking device response / loading"; note.textContent = "";
    connectionDone.disabled = true; connectionDone.classList.add("disabled");
    timer = setTimeout(() => {
      status.textContent = "Status: Connected"; progress.style.width = "100%";
      message.textContent = "Thermometer response verified"; note.textContent = "Connection verified successfully.";
      connectionDone.disabled = false; connectionDone.classList.remove("disabled");
    }, 1800);
  };
  document.getElementById("tryAgain").addEventListener("click", run);
  connectionDone.addEventListener("click", () => location.href = "weight-ready.html");
  run();
}

const confirmSkip = document.getElementById("confirmSkip");
if (confirmSkip) confirmSkip.addEventListener("click", () => {
  const selected = document.querySelector('input[name="skipReason"]:checked');
  const other = document.getElementById("otherReason").value.trim();
  const reason = other || (selected && selected.value);
  const note = document.getElementById("skipNote");
  if (!reason) { note.textContent = "Please select a reason or enter one."; return; }
  note.textContent = `Skip reason recorded: ${reason}`;
  setTimeout(() => location.href = "weight-ready.html", 900);
});

const measureProgress = document.getElementById("measureProgress");
if (measureProgress) {
  let value = 0;
  const timer = setInterval(() => {
    value += 10; measureProgress.style.width = Math.min(value,100) + "%";
    if (value >= 100) { clearInterval(timer); location.href = "weight-completed.html"; }
  }, 350);
}
const nextTest = document.getElementById("nextTest");
if (nextTest) nextTest.addEventListener("click", () => alert("Weight test completed. The next test is outside today's assigned screens."));
