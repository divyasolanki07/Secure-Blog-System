# 🌐 BlogSphere

[![Node.js](https://img.shields.io/badge/Node.js-18.x-green.svg?style=for-the-badge&logo=node.js)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-4.x-lightgrey.svg?style=for-the-badge&logo=express)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-6.0-green.svg?style=for-the-badge&logo=mongodb)](https://www.mongodb.com/)
[![License](https://img.shields.io/badge/License-ISC-blue.svg?style=for-the-badge)](LICENSE)

> **A premium, server-rendered blog application built for modern writers.** 🚀

---

## ✨ Features

### 🔐 User Authentication
-   **Secure Register/Login**: Powered by `bcryptjs` & `express-session`.
-   **Session Management**: Secure cookies with MongoDB store.
-   **Access Control**: Protected routes for creating/editing posts. 🛡️

### 📝 Blog Management
-   **Full CRUD**: Create, Read, Update, and Delete blog posts with ease.
-   **Author Attribution**: Posts are automatically linked to your account. ✍️
-   **Rich UI**: Experience a modern **Glassmorphism** design with **Outfit** typography. 🎨

### 💾 Robust Database
-   **Primary**: Connects to your local MongoDB instance. 🏠
-   **Fallback**: Automatically uses **In-Memory MongoDB** if local DB is missing. Zero setup required! 🧠

---

## 🛠️ Tech Stack

| Component | Technology | Description |
| :--- | :--- | :--- |
| **Backend** | ![NodeJS](https://img.shields.io/badge/Node.js-339933?style=flat&logo=nodedotjs&logoColor=white) | Runtime Environment |
| **Framework** | ![Express](https://img.shields.io/badge/Express.js-000000?style=flat&logo=express&logoColor=white) | Web Framework |
| **Database** | ![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=flat&logo=mongodb&logoColor=white) | NoSQL Database |
| **Frontend** | ![EJS](https://img.shields.io/badge/EJS-B4CA65?style=flat&logo=ejs&logoColor=black) | HTML Templating |
| **Styling** | ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white) | Custom CSS / Glassmorphism |

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed:
-   [Node.js](https://nodejs.org/) (v14 or higher recommended)
-   [MongoDB](https://www.mongodb.com/try/download/community) (Optional, for persistence)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/divyasolanki07/Secure-Blog-System
    cd BlogSphere
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Start the server:**
    ```bash
    npm start
    ```

4.  **Open in Browser:**
    Navigate to `http://localhost:3000` 🌍

---

## 📂 Project Structure

```
BlogSphere/
├── models/         # 🗄️ Mongoose Models (User, Post)
├── routes/         # 🚦 Application Routes (Auth, Blog)
├── views/          # 🖼️ EJS Templates
├── public/         # 🎨 Static Assets (CSS, Images)
├── app.js          # 🚀 Main Entry Point
└── package.json    # 📦 Dependencies & Scripts
```

---

## 🧪 Verification

To verify the installation and environment:

```bash
node verify.js
```

---

## 📄 License

This project is licensed under the **ISC License**.

---
