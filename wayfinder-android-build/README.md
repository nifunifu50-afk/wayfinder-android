# Wayfinder Android APK — free cloud build

This package prepares the supplied Wayfinder web app as an Android WebView app and includes a GitHub Actions workflow that builds a **debug-signed APK**. No Android Studio or local app installation is needed.

## Part A — create the APK (free)

1. Sign in at https://github.com/ and create a **public** repository named `wayfinder-android`.
2. Upload the contents of this folder to the repository (not the enclosing `wayfinder-android-build` folder). Include the `.github` folder and its workflow file.
3. Open the repository's **Actions** tab. Select **Build Wayfinder APK**.
4. Click **Run workflow**. If GitHub asks, enable Actions for the repository.
5. When the run shows a green check mark, open it and find **Artifacts** near the bottom.
6. Download `wayfinder-apk` and extract the ZIP. The APK is `app-debug.apk`.

The APK is debug-signed and suitable for testing/installing directly on an Android phone. It is not a Play Store release bundle.

## Part B — enable AI and YouTube API features

The original ZIP contains server-side functions in `api/`. Those functions cannot execute inside the APK. This repository includes them at the root, with CORS enabled for the bundled Android app.

1. Create a free account at https://vercel.com/ and import this GitHub repository.
2. In Vercel, set the project framework preset to **Other** and deploy. The included `vercel.json` serves the static site from `web/` and the functions from `api/`.
3. Add any required server-side environment variables in Vercel → Project → Settings → Environment Variables. Examples: `GROQ_API_KEY`, `GEMINI_API_KEY`, `OPENROUTER_API_KEY`, `YOUTUBE_API_KEY`. Do not put private keys in app JavaScript.
4. Copy the deployed HTTPS domain, for example `https://your-project.vercel.app`.
5. Edit `app/src/main/assets/www/js/api-config.js` and `web/js/api-config.js`; set `window.WAYFINDER_API_BASE` to that domain (without a trailing slash).
6. Commit/push the change. Run **Build Wayfinder APK** again and download the new artifact.

If you skip Part B, the APK can still open the bundled app interface, but AI chat and YouTube search will not work because their backend is not deployed/configured.

## Free-tier note

GitHub Actions is generally free within the current allowance for public repositories. Vercel offers a free Hobby tier subject to its current limits and terms. Neither service is controlled by this project, and free-tier policies can change.
