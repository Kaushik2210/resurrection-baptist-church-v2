# Resurrection Baptist Church - Premium Design V2

A modern, high-performance web application for Resurrection Baptist Church, re-engineered with a premium "Slate & Gold" design system, interactive animations, and a robust content management backend.

## ✨ Premium Features
- **Cinematic Design**: Full-screen parallax hero sections, glassmorphism UI, and sophisticated scroll-triggered animations (GSAP).
- **Interactive Sermon Library**: Advanced search & filter capability with topic tagging and beautiful video player integration.
- **News & Blog Engine**: Integrated content management for announcements and church news updates.
- **Dynamic Gallery**: Masonry-style image grid with an immersive lightbox viewer.
- **Pastor's Dashboard**: A secure, styled admin interface to manage sermons and view enquiries.
- **Responsive & Accessible**: Fully optimized for mobile, tablet, and desktop devices.

## 🛠 Tech Stack
- **Frontend**: React, Vite, Tailwind CSS, GSAP (Animations), Axios, Lucide React (Icons), React Big Calendar.
- **Backend**: Node.js, Express, MongoDB (Mongoose), JWT, Bcryptjs.
- **Design**: "Light Church" Theme - Bright Blue/Orange Palette, Montserrat Typography, Boxed Layouts, Clean/Flat UI.
- **Tools**: React Big Calendar, Axios, Headless UI.

## 🚀 Quick Start Guide

### 1. Prerequisites
- [Node.js](https://nodejs.org/) (v16+)
- [MongoDB](https://www.mongodb.com/try/download/community) (Running locally on default port 27017)

### 2. Installation & Setup
**One-Step Setup (Windows):**
Simply run `start_project.bat`. It will install dependencies if missing (note: manual install is safer for first run) and launch both servers.

**Manual Setup:**

**Server (Backend):**
```bash
cd server
npm install
# Seed the database with initial Admin user and Content
npm run seed 
```
> **Note**: Default Admin credentials are: `admin` / `password123`. 
> **Important**: The seed script securely hashes this password. If you manually create users in the DB, you must hash the password.

**Client (Frontend):**
```bash
cd client
npm install
npm run dev
```

### 3. Application URLs
- **Main Website**: [http://localhost:5173](http://localhost:5173)
- **Admin Login**: [http://localhost:5173/admin](http://localhost:5173/admin)
- **API Server**: [http://localhost:5000](http://localhost:5000)

## 📁 Project Structure
- `client/src/pages/`: Main views (Home, Sermons, Gallery, etc.)
- `client/src/components/`: Reusable UI blocks (Navbar, Footer, Modal)
- `server/models/`: MongoDB Schemas (User, Sermon, Event, Enquiry)
- `server/seed.js`: Database population script

---
*Built with ❤️ for Resurrection Baptist Church.*
