# Week 5 Day 3 - E-Learning Platform Dashboard

Vue 3 + Vue Router homework project for building a protected e-learning dashboard with nested routes, role-based access control, and component navigation guards.

## Project Overview

This app simulates a small learning management system with three user roles:

- `student`
- `instructor`
- `admin`

After login, users are redirected into a nested dashboard layout where the sidebar menu changes based on role permissions.

## Features Implemented

- Mock authentication with role selection on login
- Auth state stored in `localStorage`
- Protected dashboard routes with global `beforeEach` guard
- Redirect back to intended route after login
- Nested dashboard routes using a shared layout
- Role-based route access for student, instructor, and admin pages
- Dynamic page titles from route meta
- Course list and dynamic course detail route
- Student enrollment stored in `localStorage`
- `beforeRouteUpdate` on course detail pages
- `beforeRouteLeave` unsaved changes warning on profile page
- Unauthorized page and 404 page
- Tailwind-based responsive dashboard UI

## Routes

- `/login`
- `/unauthorized`
- `/dashboard/home`
- `/dashboard/courses`
- `/dashboard/courses/:id`
- `/dashboard/my-learning` - student only
- `/dashboard/teach` - instructor/admin only
- `/dashboard/analytics` - instructor/admin only
- `/dashboard/users` - admin only
- `/dashboard/profile`

## Test Credentials

The project uses mock login, so any valid email/password combination works as long as:

- email is valid
- password is at least 6 characters
- a role is selected

Recommended demo accounts:

- Student: `student@elearn.test` / `password123`
- Instructor: `instructor@elearn.test` / `password123`
- Admin: `admin@elearn.test` / `password123`

## How to Run

```bash
npm install
npm run dev
```

For a production build:

```bash
npm run build
```

## How to Test the Homework Requirements

1. Log in as `student` and verify:
   - dashboard, courses, my learning, and profile are accessible
   - teach, analytics, and users are blocked
2. Log in as `instructor` and verify:
   - teach and analytics are accessible
   - my learning and users are blocked
3. Log in as `admin` and verify:
   - all dashboard sections are accessible except student-only my learning
   - users page is accessible
4. Open a course detail page and switch between course IDs to exercise `beforeRouteUpdate`
5. Edit the profile form and navigate away before saving to test the unsaved changes warning

## Notes

- Authentication is mock-only and does not use a backend.
- Enrollment data and profile changes persist in `localStorage`.
- This project is focused on the routing, guard, and layout requirements from the assignment.
