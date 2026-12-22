# Job Application Tracker

An Angular web app to track job applications: companies, roles, status, follow-ups and progress charts, all in one place.

**Live demo:** _coming soon_

## Screenshots

![Dashboard](screenshots/dashboard.png)
![Applications](screenshots/applications.png)

## Features

- Add, edit and delete job applications
- Status pipeline: Wishlist, Applied, Online Test, Interview, Offer, Rejected
- Change status directly from the table
- Dashboard with a status chart, a monthly applications chart, response rate and overdue follow-ups
- Search, filter by status, sort, and export to CSV
- Validated form with salary, source, job link, contact details and notes
- Data saved in the browser (localStorage), so it survives a refresh
- "Load sample data" button to explore the app quickly

## Tech stack

Angular 22, TypeScript, Signals, Reactive Forms, Angular Router (lazy loading), Chart.js, CSS, Vitest

## Run locally

```bash
git clone https://github.com/Yashodha-N-Konnur/job-application-tracker.git
cd job-application-tracker
npm install
ng serve
```

Open http://localhost:4200

## Other commands

```bash
ng test    # run unit tests
ng build   # production build
```

## Project structure

```
src/app/
  models/      data types and status list
  services/    state management with signals, computed values and effects
  shared/      reusable chart component and pipes
  pages/       dashboard, application list, application form
```

## What I learned

- State management with signals, `computed` and `effect`
- Reactive forms and validation
- Lazy-loaded routing
- Building reusable components and custom pipes
- Integrating a third-party library (Chart.js)

## Future improvements

- Backend with login and cloud sync
- Drag-and-drop Kanban board
- Email reminders for follow-ups
