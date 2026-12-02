# 🛡️ NyayaMitra — Gamified Child Rights & Legal Literacy Platform

**NyayaMitra** is an interactive, full-stack legal literacy web application designed to educate Indian youth, parents, and educators on constitutional and statutory child rights through bite-sized gamified quests, an AI Legal Buddy, and real-time classroom analytics.

---

## 🌐 Live Deployment Links

* **Frontend Web App (Vercel):** [https://nyayamitra-two.vercel.app](https://nyayamitra-two.vercel.app)
* **Backend REST API (Render):** [https://nyayamitra-api-ecda.onrender.com](https://nyayamitra-api-ecda.onrender.com)

> **Note for Evaluators:** The backend runs on Render's free tier and automatically spins down after 15 minutes of inactivity. Please allow ~30–45 seconds for the first login or API request to wake the server.

---

## 🔑 Demo Credentials for Testing

* **Student Hero Login:** Create a new Student account and link it to the classroom using Join Code **`NYA-L23`**.
* **Teacher / Educator Portal:** Sign in via **Login / Join → Teacher / Educator** to view live class rosters, XP progress, and Statutory Mastery analytics synced with MongoDB Atlas.

---

## ✨ Key Features

* **Gamified Legal Quests (8 Statutory Stages):** Interactive scenario-based modules covering **POCSO & Personal Boundaries**, **Cyber Privacy & Phishing Defense**, **RTE Act 2009 (Right to Education)**, and **DPDP Act 2023 (Data Protection)**.
* **AI Legal Buddy:** Conversational legal assistant that answers child safety and legal rights queries in accessible, age-appropriate language.
* **Emergency Hub (1098):** Quick-access helpline directory connecting children and guardians to Childline India (`1098`) and emergency support resources.
* **Educator Analytics Dashboard:** Real-time student progress tracking, class Join Code generation (`NYA-L23`), XP leaderboards, and statutory comprehension bars.

---

## 🏗️ System Architecture & Tech Stack

| Layer | Technologies Used | Hosting / Cloud |
| :--- | :--- | :--- |
| **Frontend** | React.js, Vite, Tailwind CSS, Framer Motion, Lucide React | Vercel |
| **Backend API** | Node.js, Express.js, JWT Authentication, bcryptjs | Render |
| **Database** | MongoDB Atlas (Cloud Cluster) | MongoDB Cloud |

---

## 💻 Running Locally

1. **Clone the repository:**
   `git clone https://github.com/tanishgowda02/NyayaMitra--A-Gamified-Child-Rights-Platform-for-Legal-Literacy-in-India.git`

2. **Start the Backend Server:**
   * Open the `server` folder and run `npm install`
   * Create a `.env` file with `MONGO_URI`, `JWT_SECRET`, and `PORT=5000`
   * Run `node server.js`

3. **Start the Frontend App:**
   * In the root folder, run `npm install`
   * Create a `.env` file with `VITE_API_URL=http://localhost:5000/api`
   * Run `npm run dev`

---
