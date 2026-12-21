# Testing
Passed JavaScript syntax check, unique HTML element ID check, and a local JavaScript DOM-harness test of returning patient → device check → Symptoms → Medicines → Measurements → Results → Report → restart, including disconnected device and missing symptom validation. This harness is not a real browser. Visual rendering, native form validation, and print/download behavior should be checked in Chrome or Edge; Chromium executable was unavailable locally.

Manual walkthrough:
1. Open index.html, Start and Confirm (KIO-7KQ3MP).
2. Enter 123456, Agree, select tests, and Continue.
3. Refresh status and Continue. Symptoms must open, not the previous Setup complete dialog.
4. Select No symptoms or an option. Continue, choose No medicines or enter dummy details.
5. Capture demo readings, View results, Generate report. Test Download report and Print report.
6. Try Back, sidebar stages and New checkup; repeat using Register with dummy details.
7. Resize window for tablet/mobile layouts and check all pages for overflow.
