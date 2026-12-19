# ROASTIFY App

Dedicated Flutter application in `app/`, separate from the existing static website.

## Connected features
- Supabase email/password sign-in and registration
- Email verification code flow where email confirmation is enabled
- Password reset request
- Responsive mobile navigation and desktop sidebar
- QR Studio: live QR preview, URL/plain-text modes and cloud save to `public.qr_projects`
- My Workspace: load, preview and delete the signed-in user's saved QR projects
- Course Library: list published courses from `public.courses`
- Account panel and sign out
- AI Assistant panel calls the deployed `roastify-ai-chat` Supabase Edge Function (Google Gemini 3.8 Flash; add the `GEMINI_API_KEY` Edge Function secret to activate generation)
- Activity event logging for QR project creation

## Backend
Existing ROASTIFY Supabase project, Mumbai region. Only the publishable key is embedded in the client; never put service-role keys or AI provider secrets in Flutter. Existing row-level security policies protect per-user data. Website at the repository root remains independent.

## Run locally
Install Flutter stable and Dart 3.9+, then:
```bash
cd app
flutter create --platforms=android,ios,web,windows,macos,linux --org com.roastify.app .
flutter pub get
flutter run
```

## CI
GitHub Actions generates platform scaffolding, runs analysis and tests, then builds Android APK and web artifacts.

## Remaining external setup
- Google OAuth is disabled in the existing Supabase project; it is not presented as a working sign-in method until provider credentials and native callbacks are configured.
- Previous setup notes record a Brevo SMTP unauthorized-IP issue. Email verification and password-reset delivery depend on fixing SMTP.
- The secure `roastify-ai-chat` Edge Function is deployed with JWT verification. Add `GEMINI_API_KEY` in Supabase Dashboard → Edge Functions → Secrets to activate live responses. The key remains server-side and is never bundled into the app.
- iOS App Store publishing requires macOS/Xcode and Apple signing. Desktop releases need platform-specific QA and packaging.
