# NexVitals

NexVitals is a static front-end prototype for a staff-assisted health-screening workflow. It includes a monitoring dashboard, checkup screens, device status views, and sample screening reports.

> **Prototype notice:** This project uses demo data and browser-side interactions only. It does not provide real authentication, save patient records, connect to medical devices, or perform clinical measurements. Do not enter real patient information or use it for medical decisions.

## Pages

### Staff and records

- `index.html` — dashboard with sample checkup counts, patient rows, and search/status filters
- `patients.html` — sample patient list
- `devices.html` — sample kiosk device status
- `history.html` — sample checkup history
- `reports.html` — sample report list
- `audit.html` — sample audit log
- `login.html` — sign-in form demonstration
- `help.html` — support page

### Checkup workflow

The checkup screens guide a user through patient identification, consent and profile details, test selection, device status, health history, simulated measurements, results, and report viewing:

`identify.html` → `consent.html` → `tests.html` → `device.html` → `health.html` → `measure.html` → `results.html`

`partial.html` demonstrates partial results, while `ready.html` and `report.html` show report-ready and report views.

## Run locally

No build step or package installation is required. Open `index.html` in a browser, or use the **Live Server** extension in Visual Studio Code and open the project folder.

## Project structure

```text
.
├── index.html
├── ... other page HTML files
├── css/
│   └── style.css
└── js/
    └── app.js
```

Each screen is a standalone HTML page. Shared styling is in `css/style.css`; `js/app.js` renders the shared navigation and handles common page navigation. Page-specific interactions are implemented in inline scripts in the corresponding HTML files.

## Prototype behavior

- Forms demonstrate basic required-field validation and page navigation.
- Measurement progress is simulated in the browser.
- Patient, device, history, report, and audit content is hard-coded sample data.
- Report print/download actions use browser print functionality; there is no PDF-generation service.

Connecting real authentication, patient storage, medical devices, or report generation requires a secure backend and appropriate privacy, security, and clinical review.
