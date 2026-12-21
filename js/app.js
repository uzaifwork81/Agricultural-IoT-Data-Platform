// Sidebar for every page: edit it here only
const menus = {
 "staff": [
  [
   "index.html",
   "Dashboard",
   "dashboard"
  ],
  [
   "patients.html",
   "Patients",
   "patients"
  ],
  [
   "devices.html",
   "Devices",
   "devices"
  ],
  [
   "history.html",
   "Checkup history",
   "history"
  ],
  [
   "reports.html",
   "Reports",
   "reports"
  ],
  [
   "audit.html",
   "Audit logs",
   "audit"
  ],
  [
   "login.html",
   "Staff / Admin login",
   "login"
  ]
 ],
 "checkup": [
  [
   "identify.html",
   "Identify patient",
   "identify"
  ],
  [
   "consent.html",
   "Consent & profile",
   "consent"
  ],
  [
   "tests.html",
   "Select health tests",
   "tests"
  ],
  [
   "device.html",
   "Device connection",
   "device"
  ],
  [
   "health.html",
   "Health history",
   "health"
  ],
  [
   "measure.html",
   "Measurements",
   "measure"
  ],
  [
   "results.html",
   "Results & report",
   "results"
  ]
 ]
};
const side = document.querySelector('aside');
const links = menus[side.dataset.menu].map(([file, label, key], i) =>
 `<a href="${file}" class="${key === side.dataset.active ? 'on' : ''}">${side.dataset.menu === 'checkup' ? `<i>0${i + 1}</i>` : ''}${label}</a>`).join('');
side.innerHTML = `<div class="logo">+ NextVitals</div><div class="tag">PATIENT &amp; STAFF<br>WORKFLOW</div><nav>${links}</nav>
<div class="ver"><b>NEXVITALS V1</b><p style="margin-top:32px">Design prototype</p></div>`;

const $ = s => document.querySelector(s);
const go = p => location.href = p;
document.querySelectorAll('[data-go]').forEach(b => b.onclick = () => go(b.dataset.go));
