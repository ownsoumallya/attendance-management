# Campus — student attendance management

A standalone React and Redux Toolkit app for managing student records, class attendance, and reports.

## Run locally

```bash
npm install
npm run dev
```

Run the unit tests with `npm test`; create a production build with `npm run build`.

## Assignment features

- `configureStore`, separate students, attendance, filter, and subject slices, plus a custom action logging middleware.
- `createEntityAdapter` normalizes both students and attendance records. Student records load asynchronously from JSONPlaceholder and attendance saves through a simulated async API request.
- Attendance is uniquely keyed by date, subject, and student, so changing a mark updates the existing record. Click a selected status again to clear it.
- Statuses: P (present), A (absent), PL (internship placed), and E (official engagement). Attendance rate counts P and E as attended; PL is excluded from its denominator.
- Student directory supports add, edit, delete, and filters. Reports filter by student, subject, semester, section, and date range; monthly activity is charted and the current filtered report exports to CSV.
- Student records, attendance, and selected filters persist in local storage. `saveAttendance` demonstrates pending, fulfilled, and rejected states.
- The demo starts with a sample roster fetched from JSONPlaceholder. The API user records are mapped to sample campus departments, semesters, and sections.

## Tests

The tests cover attendance status calculation, unique attendance keys, and student filters. Action logging is visible in the browser console.
