# 🚀 ABTalks 60-Day Coding Challenge

> A mobile-first coding challenge platform that helps students build consistently for 60 days, track their progress, maintain a coding streak, and showcase their achievements.

---

## 📌 About the Project

**ABTalks 60-Day Coding Challenge** is a student-focused platform designed to encourage consistency in coding and project building.

Students complete **one coding challenge every day for 60 days**. Each completed day contributes to their streak and overall progress.

The platform provides a simple and motivating dashboard where students can:

- Track their 60-day coding journey
- Maintain a daily coding streak
- Complete projects sequentially
- View their progress
- Unlock achievements
- Manage preferences
- View completed builds
- Generate a completion certificate

The application is designed with a **mobile-first approach**, since students may primarily access the platform from their phones.

---

## 🎯 Problem Statement

Many students start learning to code but struggle to maintain consistency.

They may:

- Start projects but not finish them
- Lose motivation after a few days
- Have difficulty tracking their progress
- Build projects without documenting their journey
- Lack visible proof of consistent learning

ABTalks solves this by turning learning into a **60-day structured challenge**.

Instead of focusing only on the final result, the platform encourages students to show up and build every day.

---

## 💡 Solution

The platform uses a sequential challenge system:

```text
Day 1 → Day 2 → Day 3 → ... → Day 60

A student must complete the current day before the next day becomes available.

This creates:

🔥 Consistency
📈 Progress tracking
🏆 Motivation
💻 Daily project building
🎯 Goal-oriented learning
✨ Features
🔐 Login Protection
Login page for users
Protected dashboard
Users cannot access the dashboard without logging in
Logout functionality
Login state maintained using localStorage
📊 Progress Dashboard

The dashboard displays:

Current streak
Current challenge day
Overall progress
Completed builds
Achievement count
Today's challenge
Recent activity

Example:

Current Streak       12 days
Current Day          13 / 60
Achievements         2 unlocked
Completed Builds     12 projects
Progress             20%
## 🗓️ 60-Day Challenge System

The challenge contains exactly 60 days.

Each day has one of three states:

State	Description
✅ Completed	The challenge has already been completed
🔵 Current	The next available challenge
🔒 Locked	Future challenges that are not yet available

Users cannot skip ahead.

For example:

Day 1 ✅
Day 2 ✅
Day 3 🔵
Day 4 🔒
Day 5 🔒
...
Day 60 🔒

After completing Day 3:

Day 1 ✅
Day 2 ✅
Day 3 ✅
Day 4 🔵
Day 5 🔒
...
🔥 Streak Tracking

The dashboard calculates the user's current streak based on completed challenge days.

The streak becomes a motivational element of the experience.

Example:

🔥 12 Days
Keep building!

Progress is also displayed visually using a progress bar.

🏆 Achievements

Students can unlock achievements as they progress.

Available achievements
🚀 First Build — Complete Day 1
🔥 7 Day Streak — Complete 7 days
⚡ 14 Day Streak — Complete 14 days
🏆 60 Day Champion — Complete all 60 days

Locked achievements remain visible so users know what they can work toward.

⚙️ Settings

Users can manage:

Daily reminders
Public progress
Streak notifications

Settings are stored locally so preferences remain available after refreshing the application.

#👤 Profile

The profile panel displays:

User name
Current learning track
Completed days
Overall progress

Example:

Spoorti

Frontend Development

12 Day Streak
20% Completed
📅 Challenge Calendar

The calendar provides a visual representation of the entire 60-day journey.

Users can easily identify:

Completed days
Current day
Locked days

This gives students a quick overview of their challenge progress.

#💻 Recent Builds

The dashboard includes a recent activity section showing completed projects.

Example:

Day 12
JavaScript DOM Practice       ✓ Done

Day 11
CSS Grid Challenge            ✓ Done

Day 10
Responsive Navbar             ✓ Done
#🎓 Certificate of Achievement

After completing all 60 days, the user receives access to a digital certificate.

The certificate includes:

Student name
ABTalks branding
60 Days
60 Builds
100% Completion
Achievement badge
Completion information

The certificate can also be printed/downloaded through the browser's print functionality.

#💾 Data Storage

This project currently uses localStorage for the prototype.

Each completed day is stored separately.

Example:

abtalksCompletedDay_1
abtalksCompletedDay_2
abtalksCompletedDay_3
...
abtalksCompletedDay_60

The application also maintains:

abtalksCompletedDays

for the overall completion count.

User login state:

abtalks_logged_in

Settings:

abtalksSettings

This approach allows the hackathon prototype to work without requiring a backend database.

##🛠️ Tech Stack
Frontend
⚛️ React
⚡ Vite
🎨 Tailwind CSS
🧩 Lucide React
🛣️ React Router
Browser Storage
LocalStorage
Development
JavaScript
JSX
HTML
CSS

##📂 Project Structure
ABTalks-60-Day-Challenge/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── Certificate.jsx
│   │   ├── Achievement.jsx
│   │   ├── StatCard.jsx
│   │   └── ...
│   │
│   ├── pages/
│   │   ├── Landing.jsx
│   │   ├── Login.jsx
│   │   ├── Dashboard.jsx
│   │   └── DayChallenge.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── PROMPTS.md
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
