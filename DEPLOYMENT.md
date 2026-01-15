# Deployment Guide

This guide explains how to deploy the **Resurrection Baptist Church** application. We recommend a split deployment strategy: **Vercel** for the Frontend (Client) and **Render** for the Backend (Server).

## Prerequisites

- Accounts on [Vercel](https://vercel.com) and [Render](https://render.com).
- Your MongoDB Connection String (from MongoDB Atlas).

---

## Part 1: Backend Deployment (Render)

1.  **Push your code to GitHub**.
2.  Log in to **Render** and create a **New Web Service**.
3.  Connect your GitHub repository.
4.  Standardize the settings:
    - **Root Directory**: `server`
    - **Runtime**: Node
    - **Build Command**: `npm install`
    - **Start Command**: `npm start`
5.  **Environment Variables**:
    - Add `MONGO_URI`: Your MongoDB connection string.
    - Add `JWT_SECRET`: A secure random string for authentication.
6.  Click **Create Web Service**.
7.  **Copy the Service URL** (e.g., `https://rbc-server.onrender.com`). You will need this for the frontend.

> **Note**: The free tier on Render spins down after inactivity. The first request might take 30-50 seconds.

---

## Part 2: Frontend Deployment (Vercel)

1.  Log in to **Vercel** and click **Add New Project**.
2.  Import your GitHub repository.
3.  **Framework Preset**: Select **Vite**.
4.  **Root Directory**: Click "Edit" and select `client`.
5.  **Environment Variables**:
    - Key: `VITE_API_URL`
    - Value: The URL from Render + `/api` (e.g., `https://rbc-server.onrender.com/api`).
    - **Important**: Do not include a trailing slash, but DO include `/api` at the end if the backend expects it (our `utils/api.js` defaults to `/api`, so if your Render URL is just the domain, add `/api`).
    - *Correction*: The `utils/api.js` code uses `import.meta.env.VITE_API_URL` as the **Base URL**. If you set it to `https://rbc-server.onrender.com/api`, Axios will append endpoints like `/sermons` to it. This is correct.
6.  Click **Deploy**.

---

## Verification

1.  Open your Vercel deployment URL.
2.  Check the "Sermons" page. If it loads data (not the mock data fallback), the connection is successful.
3.  Go to **Admin Dashboard** (`/admin`), login with your admin credentials (created during seeding), and verify you can fetch/post data.
