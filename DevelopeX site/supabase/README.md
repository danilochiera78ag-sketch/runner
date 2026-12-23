# Supabase setup

1. In Supabase, open **SQL Editor** and run `schema.sql` for a new setup. If the project already uses the earlier schema, run `migrations/20261206_progress_entries.sql`, `migrations/20261206_registered_user_count.sql`, `migrations/20261219_running_sessions.sql`, and `migrations/20261219_running_leaderboard_and_profiles.sql`. Confirm that the DevelopeX member tables have row-level security enabled. The existing `public.workout_sessions` table is left untouched.
2. The Project URL `https://acmhvwpsicosqikyltye.supabase.co` is prefilled in `supabase-config.js`. In **Project Settings > API**, copy the publishable key (or legacy anon key) into its `anonKey` field.
3. Never put a `service_role` key in this website. The browser only uses the publishable/anon key; RLS policies scope every row to `auth.uid()`.
4. In **Authentication > URL Configuration**, set the production site URL and add `http://127.0.0.1:5500/**` to the redirect allow list for local testing. Add your production domain there as well.
5. Serve the static site over HTTP/HTTPS. Auth redirects do not work from a `file://` URL. For local testing, serve the workspace with VS Code Live Server or another static HTTP server.
6. Enable email/password sign-up in **Authentication > Providers > Email**. If email confirmation is enabled, new users must confirm their address before signing in.

Guest workouts already stored in this browser are not automatically attached to the first account that signs in. This prevents one person's local history from being assigned to another account on a shared device. Workouts created or scheduled while signed in are stored in that user's Supabase account and appear on their calendar on other devices.

The site uses `developex_member_workout_sessions` as one record per user, workout date, and program level. Scheduled and completed workouts, notes, duration, body weight, and estimated calories are stored in that row.

Body measurements and personal records are stored in `developex_member_progress_entries`. The SVILUPPO X home circuit calendar uses `developex_member_casa_training_calendar`, with one row per user and date. Guest entries remain in browser storage; authenticated entries are loaded from Supabase and remain available across devices. Row-level security restricts every entry to its owner. The weekly workout target is stored per account in that browser; completed sessions and weekly streaks are derived from the existing workout calendar.

The footer count uses `public.developex_registered_user_count()`, which returns only the number of users with a confirmed email. It does not expose email addresses or other user data.

The current access gate protects the user experience, but the exercise text is still included in static HTML/JavaScript and can be retrieved by someone who knows the file URLs. RLS protects account data, not static program content. For strict paid/member-only content protection, move exercise content into protected Supabase tables and load it only after authentication, or serve these pages through authenticated server-side hosting.