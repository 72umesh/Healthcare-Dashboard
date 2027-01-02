#  Healthcare Dashboard

A responsive healthcare dashboard built with **React** and **Vite** to view health status, book appointments and plan the week. It started as a take-home assignment, which I later improved.

![Healthcare Dashboard Preview](./src/assets/Banner.png)

## Live Demo

[View Live Demo](https://72umesh.github.io/Healthcare-Dashboard/)

## Features

- Clickable anatomy points linked to health status cards, with weekly and monthly views
- Week-by-week calendar with day selection
- Appointment booking with overlap checks, and cancel with undo
- Bookings saved in the browser with local storage
- Search by speciality or doctor, plus notifications and history
- Activity chart with legend and tooltips
- Responsive layout with a slide-in menu

All health, activity and appointment data is sample data.

## Tech Stack

React 19, Vite, CSS, React Icons

## Run Locally

```bash
npm install
npm run dev
```

## 📁 Folder Structure

```
src/
├── components/   # header, sidebar, modals, cards and sections
├── data/         # sample data
├── hooks/        # appointment state and local storage
├── styles/
├── utils/        # date helpers
├── App.jsx
└── main.jsx
```

### Note
This project is a frontend demonstration and uses fictional sample data. It is not connected to a real healthcare system and should not be used for medical purposes.