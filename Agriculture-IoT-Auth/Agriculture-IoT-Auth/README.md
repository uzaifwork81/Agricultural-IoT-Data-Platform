# CognivoSoft Agricultural IoT — Login and Signup

A simple, responsive two-page frontend prototype for the Agricultural IoT user-side platform. No frameworks, dependency installation, internet access or database required.

## Run
1. Extract the ZIP.
2. Open the Agriculture-IoT-Auth folder in VS Code.
3. Open login.html in a browser, or use the VS Code Live Server extension.
4. Use the Sign up / Log in links to switch between pages.

## Files
- login.html: Login form and layout
- signup.html: Registration form and layout
- css/style.css: Design tokens, Grid/Flexbox layout, responsive media queries and CSS landscape illustration
- js/script.js: Password visibility, browser-side validation and status messages

## Explain to your mentor
HTML provides structure and semantic form labels. CSS Grid creates the desktop two-column layout; a media query hides the decorative panel on small screens so the form fills the available width. CSS variables keep the visual design consistent. JavaScript listens for button clicks and form submissions, checks email, password length and matching confirmation, then displays feedback without reloading. The same CSS and JS are reused by both pages.

## Integration
These pages intentionally contain no real authentication. Replace the demo status message in the submit handler with a teammate-provided login/signup API call. Never store passwords in browser storage. Connect successful login to the dashboard only after server authentication. Server-side validation and authentication are required.

The original Figma file was not readable earlier, so this is an original responsive interpretation rather than a pixel-perfect Figma conversion.
