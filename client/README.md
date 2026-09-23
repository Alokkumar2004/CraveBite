# 🍔 CraveBite - Full-Stack MERN Food Delivery Application

CraveBite is a modern, full-stack food delivery web application built from scratch. It features a responsive React frontend, an interactive live order tracking system, dynamic search powered by CraveAI, a secure authentication layer, an admin database management dashboard, and a permanent order rating system.

---

## 🚀 Tech Stack & Languages

* **Frontend:** React (Vite), JavaScript (ES6+), HTML5, CSS3 (Custom styling with CSS variables)
* **Backend:** Node.js, Express.js
* **Database:** MongoDB, Mongoose ODM
* **HTTP Client:** Axios (with cookie-based credential support)
* **Icons & Notifications:** `lucide-react`, `react-hot-toast`
* **Development Partner:** Gemini AI (used as an interactive personal AI collaborator for architecture design, debugging, state management logic, and UI refinement)

---

## 🧠 Core Features & Step-by-Step Architecture

### 1. User Authentication & Role Management
* **Auth Flow:** Secure registration and login handling with JSON Web Tokens (JWT) stored safely via HTTP-only cookies (`withCredentials: true`).
* **Role Separation:** Conditional UI rendering establishes distinct experiences for standard food lovers versus administrators.

### 2. Intelligent Food Catalog & CraveAI Search
* **Database Integration:** Supports custom food items added via the admin panel (with Base64 image upload or URL fallback).
* **Smart Search Assistant (`SmartAssistant.jsx`):** Utilizes custom keyword extraction logic to parse user queries and deliver lightning-fast intelligent filtering.

### 3. Live Order Tracking & Management
* **Simulated Timeline:** Features a real-time progress tracker (`Pending` $\rightarrow$ `Preparing` $\rightarrow$ `Out for Delivery` $\rightarrow$ `Delivered`) driven by timestamps and live state intervals.
* **Early Cancellation Modal:** Allows users to safely cancel orders in their early stages (`Pending` or `Preparing`) backed by confirmation modals and defensive error handling.

### 4. Permanent Order Rating System
* **Interactive 5-Star Feedback:** Once an order status hits "Delivered", a dynamic star-rating widget appears with smooth hover effects.
* **Database Persistence:** Ratings are tied directly to the MongoDB `Order` schema (`rating: { type: Number, default: 0 }`), ensuring that once a user submits feedback, the stars lock permanently and remain saved across page refreshes.

### 5. Admin Dashboard
* **Tabbed Interface:** Seamlessly toggles between **Menu Database** management (adding/deleting dishes) and **User Orders** monitoring.
* **Global Visibility:** Admins can oversee all user orders, view customer contact and delivery details, check total order amounts, and review customer satisfaction ratings per item.

---

## 🎣 React Hooks & Programming Patterns Used

* **`useState`**: Manages local UI states including form inputs, modal toggles, active tabs, dropdown states, and hover effects.
* **`useEffect`**: Handles side-effects such as fetching custom menu items and user orders on component mount, managing cleanup for polling intervals, and syncing timer ticks for live order tracking.
* **Optional Chaining (`?.`) & Defensive Mapping**: Implemented across components to prevent UI crashes when mapping undefined arrays or legacy data properties.
* **Custom API Service Layer (`api.js`):** Encapsulates all Axios HTTP requests (`GET`, `POST`, `PATCH`, `DELETE`) with built-in error handling and fallback mechanisms.
