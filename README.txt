QUESTIONING TOOLKIT — OFFICIAL WEBSITE PACKAGE

PREVIEW: Open index.html after extracting the ZIP. Keep all files together.

BEFORE PUBLISHING
1. Copy your actual qt-icon.png from Questioning_Toolkit/www into this website folder. The included SVG is a temporary fallback.
2. Open site.js in Notepad. Enter your chosen public support email between the quotes in SUPPORT_EMAIL. Save. Test the email link on support.html and privacy.html.
3. Review the privacy policy against the actual app, native dependencies, hosting and support practices. Confirm accuracy before publishing.
4. Keep APP_RELEASED = false until the public App Store listing is live.

PUBLISH VIA GITHUB PAGES
Create a NEW public repository called questioning-toolkit-website using GitHub Desktop; do not publish your app repository or signing files. Copy these website files into the new repo root, commit and publish. On github.com open the new repository Settings > Pages > Deploy from a branch > main > / (root) > Save. Copy the actual URL GitHub provides. Verify home, privacy.html and support.html in a private browser window.

APP STORE CONNECT
Use the live privacy.html URL as Privacy Policy URL and live support.html URL as Support URL. Add a link to the live privacy policy inside the app, then rebuild and test before final submission. Do not use local file URLs.

AFTER RELEASE
Set APP_RELEASED = true in site.js, commit and push. The hero link will point to the Apple app ID supplied by the developer. Verify it works.
