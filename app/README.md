# ROASTIFY App — Flutter foundation

Dedicated cross-platform application project in `app/`, separate from the existing static website at the repository root.

## Targets
Flutter supports Android, iOS, Windows, macOS, Linux and web. Each target needs platform-specific builds, signing, quality assurance and release work. iOS builds require macOS/Xcode.

## Run locally
Install the Flutter stable SDK, then run:
```bash
cd app
flutter pub get
flutter run
```

## Included
- Adaptive desktop sidebar and mobile bottom navigation
- Dedicated Home, AI Assistant, Discover Tools, My Workspace and Account panels
- Searchable and filterable tool directory
- Individual tool workspace with input state and validation feedback
- Responsive dark interface with ROASTIFY gold styling

## Production integration still required
This is the UI foundation, not a released or fully connected production app. AI provider calls, Supabase Auth, database persistence, saved history, payments, push notifications, analytics, secure server endpoints, platform icons/splash screens, automated tests and store packaging still need implementation and verification.

Never put Supabase service-role keys or AI provider secrets in the Flutter client. Use secured server endpoints for privileged operations and Supabase Row Level Security for client data.
