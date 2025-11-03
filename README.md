# Swift Serve ⚡

**Swift Serve** is an AI-Powered Service Efficiency Platform designed to transform reactive IT support into an intelligent, predictive operation for Managed Service Providers (MSPs) and IT teams.

This project was built as a comprehensive solution to address the common challenges of overwhelming support ticket volumes and inefficient, reactive workflows.

---

## 📖 Table of Contents

- [Swift Serve ⚡](#swift-serve-)
  - [📖 Table of Contents](#-table-of-contents)
  - [About The Project](#about-the-project)
  - [✨ Key Features](#-key-features)
  - [🛠️ Built With](#️-built-with)
  - [🚀 Getting Started](#-getting-started)
    - [Prerequisites](#prerequisites)
    - [Installation \& Setup](#installation--setup)
  - [📄 Available Pages](#-available-pages)
  - [📧 Contact](#-contact)

---

## About The Project

Traditional IT support is often a game of "firefighting"—reacting to problems as they arise. This leads to slow response times, frustrated users, and a stressed IT team.

**Swift Serve's mission** is to flip this model on its head. By integrating AI at every step, we shift the paradigm from reactive to proactive. Our platform doesn't just manage issues; it anticipates them.

## ✨ Key Features

- **🤖 AI Chatbot Support**: An intelligent, conversational chatbot that provides instant, 24/7 support for common user questions and requests, deflecting tickets from the queue.
- **🎫 Smart Ticketing System**: A full-featured dashboard for IT agents to manage support tickets. AI-powered features include automatic prioritization and routing to ensure the right issues get to the right people, fast.
- **🔮 Predictive Insights Dashboard**: The proactive core of the application. It uses AI to analyze historical ticket data, identify patterns, and predict future issues *before* they happen, allowing teams to resolve potential problems before they escalate.

---

## 🛠️ Built With

This project leverages a modern and powerful tech stack to deliver a seamless experience.

*   **Frontend:**
    *   [React](https://reactjs.org/)
    *   [Vite](https://vitejs.dev/)
    *   [TypeScript](https://www.typescriptlang.org/)
    *   [Tailwind CSS](https://tailwindcss.com/)
    *   [shadcn/ui](https://ui.shadcn.com/)
*   **Backend:**
    *   [Node.js](https://nodejs.org/)
    *   [Express](https://expressjs.com/)
*   **AI/ML:**
    *   [OpenAI API](https://openai.com/api/) (GPT models)
*   **Database:**
    *   [Supabase](https://supabase.io/)
*   **Deployment:**
    *   [Netlify](https://www.netlify.com/)

---

## 🚀 Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

Make sure you have Node.js and npm installed on your machine.
*   npm
    ```sh
    npm install npm@latest -g
    ```

### Installation & Setup

1.  **Clone the repository**
    ```sh
    git clone https://github.com/Saya2003/swift-predict-solve.git
    cd swift-predict-solve
    ```
2.  **Install NPM packages** for the frontend application.
    ```sh
    npm install
    ```
3.  **Start the backend server.** The backend server is required for the application to make API calls for tickets, chat, and predictions.
    ```sh
    node server.js
    ```
4.  **Run the frontend development server.** In a new terminal window, run the following command.
    ```sh
    npm run dev
    ```
5.  **Open the application** in your browser at `http://http://localhost:8080/` (or the URL provided in your terminal).
5.  **Open the application** in your browser at `http://localhost:5173` (or the URL provided in your terminal).

---

## 📄 Available Pages

- `/`: The main marketing and landing page.
- `/chat`: The AI Chatbot interface for end-users.
- `/tickets`: The Smart Ticket Dashboard for IT agents.
- `/tickets/:id`: The detailed view for a single ticket.
- `/predictions`: The Predictive Insights dashboard for proactive issue management.

---

## 📧 Contact

Project Lead - Saya Mubiana