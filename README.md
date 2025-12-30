This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.






Project Pulse – Project Management & Health Tracking System

Project Pulse is a role-based project management platform designed to help organizations track project progress, risks, and overall health in real time. The system provides dedicated dashboards for Admins, Clients, and Employees, with automated health score calculation and status monitoring.

Feature:

Authentication & Authorization

JWT-based authentication

Role-based access control

Protected routes for Admin, Client, and Employee

Secure login & logout

Admin Capabilities

Admins can:

Create new projects

Assign one client and multiple employees to a project

Set project start and end dates

View all projects and status

Monitor:Project health score and Timeline

Automatically calculated status

Create and manage risks

Employee Capabilities

Employees can:

View only assigned projects

Submit weekly check-ins including:

Progress summary

Blockers / challenges

Confidence level (1–5)

Completion percentage

See real-time updates of:

Health score

Open risks

Experience smooth UI with loaders and disabled states

Client Capabilities

Clients can:

View assigned projects

Track:

Project timeline

Health score

Overall status

Read project descriptions and progress updates

Securely log out

Project Health & Status System
Health Score (Auto Calculated)

Health score is dynamically calculated based on:

Weekly employee check-ins

Completion percentage

Confidence level

Number of open risks

Timeliness of updates

Project Status (Auto Managed)

Status is not stored in the database.
It is calculated dynamically using health score and timeline.

Condition	Status
End date passed	Completed
Health Score ≥ 75 end date far	On Track
Health Score 40–74 endvdate near	At Risk
Health Score < 40 end date very close	Critical
Status Badge Colors

 On Track – Green

 At Risk – Yellow

 Critical – Red

 Completed – Gray

 Tech Stack
Frontend

Next.js (App Router)

React Hooks

Tailwind CSS

Client & Server Components

Fetch API

Backend

Next.js

MongoDB with Mongoose

JWT Authentication

Database Models
Project

Name

Description

Client

Employees

Start Date

End Date

Health Score (calculated)

Risk

Project reference

Title

Severity (Low / Medium / High)

Status (Open / Resolved)

Mitigation plan

 Application Flow
Employee submits weekly check-in
        ↓
Backend recalculates health score
        ↓
Risks & progress evaluated
        ↓
Health score updated
        ↓
Status recalculated automatically


API Highlights

POST /api/projects/:id/checkin – Submit weekly check-in

GET /api/projects/stats – Fetch projects with health score & risks

Protected APIs using JWT middleware

Folder Structure (Simplified)
app/
 ├─ api/
 ├─ dashboard/
 │   ├─ admin/
 │   ├─ client/
 │   └─ employee/
 ├─ components/
 └─ shared/

Security

JWT token validation on every protected API

Role validation on dashboard routes

Secure localStorage handling

 Future Improvements

Notifications for risk escalation

Charts & analytics dashboard

File uploads in check-ins

Email alerts for critical projects

 Conclusion

Project Pulse provides a clean, scalable, and automated solution for managing projects with real-time health tracking and role-based dashboards. It ensures transparency between admins, employees, and clients while minimizing manual status management.

 Author: MD Harun
 Project Type: Full-Stack 
 
