# 🎟️ Ticket Management Web App (React Version)

## 🧩 Overview
This is the **React implementation** of the Multi-Framework Ticket Management Web App.  
It provides a complete user experience — from authentication to dashboard and ticket management — built with **React** and **React Router DOM**.

---

## 🌟 Features
✅ **Landing Page**
- Hero section with wavy SVG background and decorative circle  
- “Login” and “Get Started” buttons  
- Responsive design (mobile, tablet, desktop)  
- Consistent header and footer across all pages  

✅ **Authentication**
- Login and Signup forms with field validation  
- Inline error messages and toast notifications  
- Simulated authentication using `localStorage` token: `ticketapp_session`  
- Redirect to dashboard on successful login  

✅ **Dashboard**
- Displays summary stats:
  - Total tickets
  - Open tickets
  - In Progress tickets
  - Closed tickets  
- Navigation link to Ticket Manager  
- Logout clears session and redirects to landing page  

✅ **Ticket Manager (CRUD)**
- Create, Read, Update, Delete tickets  
- Form validation for `title` and `status`  
- Inline and toast success/error messages  
- Status color codes:
  - 🟩 Open → Green
  - 🟨 In Progress → Amber
  - ⬜ Closed → Gray  

✅ **Error Handling**
- Redirect unauthorized users to login  
- Friendly error messages:
  - “Your session has expired — please log in again.”
  - “Failed to load tickets. Please retry.”

✅ **Accessibility**
- Semantic HTML, alt texts, and visible focus states  

---

## 🧱 Project Structure

ticket-webapp-react/
├── src/
│ ├── components/
│ ├── pages/
│ ├── styles/
│ ├── App.js
│ └── index.js
└── public/


---

## ⚙️ Technologies Used
- **React 18**
- **React Router DOM 6**
- **CSS3 (Flexbox & Grid)**

---

## 🚀 Setup Instructions
```bash
git clone https://github.com/yourusername/ticket-webapp-react.git
cd ticket-webapp-react
npm install
npm start

Visit → http://localhost:3000

👥 Test User

Email: user@example.com
Password: password123

Notes

Authentication and CRUD actions are simulated using localStorage

Protected routes redirect unauthenticated users to Login

📚 Accessibility

Uses semantic HTML and ARIA labels

Form validation feedback visible to screen readers