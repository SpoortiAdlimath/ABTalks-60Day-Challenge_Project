###Prompt 1:Project foundation + mobile-first UI

I am building a mobile-first web application for ABTalks, a 60-Day Coding Challenge for college students.

The goal is to help students build one coding project every day for 60 days and maintain a public learning streak by submitting proof of work such as GitHub commits and LinkedIn posts.

Create the frontend using React + Vite + Tailwind CSS + Lucide React.

Design the application primarily for mobile users because students will mostly use it on their phones.

Create:
- A clean landing page for the challenge
- ABTalks branding
- Hero section with a strong CTA: "Start Challenge"
- 60-day challenge explanation
- Progress/streak-focused sections
- Modern cards and buttons
- Responsive navigation
- Mobile-first responsive layout
- Clean white/slate/indigo visual style
- Smooth hover and transition effects

Keep the UI professional, minimal, motivating, and suitable for a student-focused coding platform.

Do not overcomplicate the design. Focus on usability, visual hierarchy, and a polished hackathon-quality interface.


###prompt2:Login protection + challenge flow

Now add authentication-style flow to the ABTalks 60-Day Coding Challenge frontend using localStorage for the prototype.

Requirements:

1. When a user clicks "Start Challenge" on the landing page:
   - If the user is not logged in, redirect them to /login.
   - Do not allow the user to access /dashboard without logging in.

2. Create a login page with:
   - Email input
   - Password input
   - Login button
   - Simple validation
   - Clean mobile-first design
   - ABTalks branding

3. After successful login:
   - Store a login flag in localStorage.
   - Redirect the user to /dashboard.

4. Dashboard:
   - Check login state when the component loads.
   - If the user is not logged in, redirect them to /login.

5. Add logout functionality:
   - Remove the login state.
   - Redirect to /login.

6. Use React Router for navigation.

This is a frontend prototype, so localStorage authentication is acceptable. Keep the code simple, reusable, and easy to understand.

###Prompt3:60-day dashboard + locked/unlocked challenge system

Build a complete dashboard for the ABTalks 60-Day Coding Challenge.

The dashboard should show:

- Current streak
- Current day
- Challenge progress percentage
- Completed builds
- Achievement count
- Today's challenge
- 60-day progress grid
- Recent builds
- Achievements
- Settings
- User profile
- Logout

Challenge logic:

- The challenge has exactly 60 days.
- Day 1 should be available initially.
- Completing Day 1 unlocks Day 2.
- Completing Day 2 unlocks Day 3.
- Continue this sequentially until Day 60.
- Future days must remain locked.
- A user must not be able to skip a day.
- Completed days should visually appear different from the current and locked days.
- Clicking the current day should open that day's challenge.
- Clicking a completed day should allow the user to view it.
- Clicking a future locked day should show an "Upcoming Day" message.

Store daily completion using localStorage with keys such as:

abtalksCompletedDay_1
abtalksCompletedDay_2
...
abtalksCompletedDay_60

Also maintain a summary value for completed days.

Make sure the dashboard automatically refreshes when challenge progress changes.

Use React state, useEffect, React Router, localStorage, Tailwind CSS, and Lucide React.

The interface should be mobile-first and polished enough for a hackathon demo.

###Prompt 4:achievements + certificate + final polishNow polish the ABTalks 60-Day Coding Challenge dashboard and add the completion experience.

Add these features:

1. Achievements
- First Build → unlock after Day 1
- 7 Day Streak → unlock after Day 7
- 14 Day Streak → unlock after Day 14
- 60 Day Champion → unlock after completing all 60 days
- Show locked and unlocked states clearly.

2. Settings
Add:
- Daily reminders
- Public progress
- Streak notifications

Store settings in localStorage.

3. Interactive panels/modals
Create clean responsive modal panels for:
- Profile
- Settings
- Streak
- Calendar
- Rewards
- Upcoming days
- Completed builds
- Achievements

4. Certificate
When all 60 days are completed:
- Show "Challenge Completed"
- Enable a "View Certificate" button
- Create a professional ABTalks Certificate of Achievement
- Display the student's name
- Display 60 Days, 60 Builds and 100% Complete
- Add a Download/Print Certificate button
- Make the certificate suitable for A4 landscape printing.

5. UX polish
- Add loading/transition states where appropriate.
- Use responsive Tailwind classes.
- Make buttons accessible.
- Prevent future-day navigation.
- Make the dashboard work well on both mobile and desktop.
- Keep the visual language consistent with the ABTalks brand.
- Remove unnecessary development/debug UI from the final production version.

Finally, review the complete application for broken imports, React errors, missing components, incorrect JSX, navigation issues, and localStorage logic problems. Return the corrected production-ready code.