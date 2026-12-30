# CompassionGlobal - NGO Website

A modern, high-impact web application built for a Non-Governmental Organization (Compassion Global). This project focuses on transparency, ease of use, and encouraging community engagement through secure donations and volunteer onboarding.

## ✨ Features

- **Landing Page & Secure Donations:** 
  A welcoming landing page showcasing active campaigns, impact stories, and an interactive donation widget. It generates local UPI QR codes for secure, direct mobile payments without relying on third-party tracking integrations.
  
- **Volunteer Registration Hub:** 
  A seamless, multi-step interactive application form for new volunteers to submit their personal details, specialized skills, and weekly availability.
  
- **Personalized Volunteer Dashboard:** 
  A dynamic dashboard personalized for the logged-in volunteer. It tracks volunteer hours, highlights impact milestones, and shows active tasks or recommended opportunities.

## 🛠 Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Styling:** Tailwind CSS (Custom Color System and Typography)
- **Features:** `react-qr-code` for local, secure UPI intent QR codes.

## 🚀 Getting Started

First, install the required dependencies:
```bash
npm install
```

Then, run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 💡 Usage Guide

- **Test the Donation Feature:** Navigate to the Home page, choose a donation amount, and click "Donate Securely". Enter your own UPI ID to get a QR code that any UPI app can scan. **It is a real payment request to the ID you typed**, so only enter your own.
- **Test the Volunteer Hub:** Navigate to the Volunteer page (`/volunteer`) and fill out the multi-step form. Nothing is sent anywhere: only your name is saved, in your browser.
- **Test the Dashboard:** After the volunteer form, open the Dashboard (`/dashboard`). It greets you by your first name. Its figures and tasks are sample data.
