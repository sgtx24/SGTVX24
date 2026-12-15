# SGTVX24 Community — Supabase setup

## What is included
- `community.html`: community landing page and feature overview.
- `supabase/schema.sql`: database tables, profile creation trigger, and row-level security policies.

## Setup
1. Create a Supabase project at https://supabase.com/dashboard.
2. Open SQL Editor and run the full contents of `supabase/schema.sql`.
3. In Project Settings → API, copy the Project URL and the publishable/anon public key.
4. Connect the browser client using those two public values only. Never put the `service_role` key in HTML, JavaScript, GitHub, or a public repository.
5. Configure email confirmation and password recovery in Supabase Auth.
6. Create a private Storage bucket for submitted attachments. Restrict uploads by authenticated user, file size, and allowed MIME types; scan/moderate files before public release.
7. Set a trusted moderator role through server-side admin tooling. Do not let users assign their own role.

## Important current status
The page is a frontend placeholder and the SQL is a starter schema. Login, signup, comments, uploads, reports, and moderation are not live until a Supabase project is connected and tested. Admin approval must be performed with trusted server-side credentials, never a browser-exposed service-role key.
