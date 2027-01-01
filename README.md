# The Erudites Academy

An e-academy for sciences — UTME mock exams, subject combinations, tutorials and past questions.

Built by **Adeola Ejikunle (DevAdeh)** for **The Erudites Academy**, founded by **Ezekiel Adedolapo Adesina** (500-level Dentistry & Dental Surgery, University of Ibadan).

## Live site

[https://the-erudites-academy.vercel.app](https://the-erudites-academy.vercel.app)

## Preview

![The Erudites Academy preview](./preview.png)

## About

The Erudites Academy is a science-focused e-academy preparing students for UTME and related science examinations. The website provides:

- Student sign up + login
- Science subject combination selection (English + any 3 science subjects: Mathematics, Physics, Chemistry, Biology)
- Scheduled mock exams with automated results
- Question banks by subject (clear distinctions)
- Anti-cheat mock mode (timer, one question at a time, shuffle, tab-switch detection, auto-submit)
- Tutorial information and tutor team
- UTME past questions with subscription access
- Admin panel for the founder to create/manage question banks, questions, mocks and subscriptions
- Dark / light theme toggle
- Installable PWA
- Favicon and OG images on pages

## Subjects

Science only:
- English Language (compulsory)
- Mathematics
- Physics
- Chemistry
- Biology

Students choose **English + any three** science subjects.

## Brand

- Colours: Blue, Gold/Yellow, White
- Logo: Gold hexagon + pen nib
- RC: 10082867

## Contact

- **Registration / flyer:** +234 705 077 0757
- **Founder:** Ezekiel Adedolapo Adesina — +234 814 568 7850
- **Telegram:** https://t.me/theeruditeacademy
- **Facebook:** https://www.facebook.com/profile.php?id=100084509701277

## Pages

- `index.html` — landing page, features, contact & community
- `login.html` — sign up and login
- `dashboard.html` — student dashboard
- `subjects.html` — subject combination (English + 3 sciences)
- `mocks.html` — scheduled mock exams
- `mock-take.html` — mock exam engine (anti-cheat)
- `past-questions.html` — UTME past questions (subscription access)
- `tutorials.html` — tutorial information and tutor team
- `admin.html` — admin panel (banks, questions, mocks, subscriptions)

## Tech used

- HTML
- CSS (custom properties, grid, flexbox, dark mode)
- JavaScript (`localStorage`, theme toggle, PWA)
- Supabase (auth, database, RLS)
- Vercel (hosting)
- Favicon.io (favicon package)

## Database

Tables created in Supabase:
- `profiles` — user profiles and roles (`student` / `admin`)
- `subjects` — science subjects
- `question_banks` — distinct question banks by subject
- `questions` — questions with options, answer, explanation
- `mocks` — mock exams
- `mock_schedules` — schedule windows
- `mock_attempts` — student attempts and results
- `subscriptions` — paid access control

RLS and GRANTs are configured so:
- Students can read/update their own profile and subject combination
- Students can read published mocks and questions
- Students can insert/update their own mock attempts
- Only admins can create/edit/delete banks, questions, mocks and subscriptions

## How it works

- `login.html` signs up users via Supabase Auth and stores `full_name` in `profiles` and auth metadata.
- `auth-check.js` protects all student pages.
- `subjects.html` saves the student’s combination with `upsert` on `user_id`.
- `mocks.html` lists published mocks; `mock-take.html` runs the mock with a timer, shuffled questions, one question at a time, tab-switch detection and auto-submit, then saves score to `mock_attempts`.
- `past-questions.html` checks the `subscriptions` table; access is shown only if `status = 'active'`.
- `admin.html` allows the founder (`gideonadewale01@gmail.com`) to manage banks, questions, mocks and subscriptions.
- `app.js` handles dark/light theme, PWA registration and logout.

## Admin

1. The founder signs up on `login.html`.
2. In Supabase SQL Editor, run:

```sql
update profiles
set role = 'admin'
where email = 'gideonadewale01@gmail.com';
```
##Project Structure 

the-erudites-academy/
├── index.html
├── login.html
├── dashboard.html
├── subjects.html
├── mocks.html
├── mock-take.html
├── past-questions.html
├── tutorials.html
├── admin.html
├── style.css
├── app.js
├── auth-check.js
├── manifest.json
├── sw.js
├── logo.png
├── favicon.ico
├── favicon-16x16.png
├── favicon-32x32.png
├── apple-touch-icon.png
├── og-image.png
├── preview.png
└── README.md
Setup (if cloning)
Create a Supabase project.

Run the SQL for tables, RLS and GRANTs.

Replace the Supabase URL and publishable key in:

login.html

auth-check.js

dashboard.html

subjects.html

mocks.html

mock-take.html

past-questions.html

admin.html

app.js

Upload favicon files and logo.png / og-image.png.

Deploy to Vercel.

Credits
Coded by Adeola Ejikunle (DevAdeh) — GitHub

Built for The Erudites Academy — An e-academy for sciences.
