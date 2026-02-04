# Quote Generator 🚀

A modern, responsive random quote generator built with React and Vite. This project fetches inspiring quotes from a backend API and displays them in a beautiful, styled card component.

## ✨ Features

- **Random Quote Fetching**: Fetches fresh quotes and authors from a dedicated API.
- **Instant Refresh**: One-click refresh to get a new quote without page reloads.
- **Modern UI**: Clean, responsive layout using custom CSS and Tailwind CSS.
- **Custom Hooks**: Efficient state management using a custom `useQuote` hook.

## 🛠️ Tech Stack

- **React 19**: Frontend framework.
- **Vite**: Ultra-fast build tool and development server.
- **Tailwind CSS**: Utility-first CSS framework for modern styling.
- **JavaScript (ES6+)**: Project logic and API interactions.

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd quote_project
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`.

## 📂 Project Structure

```text
src/
├── components/
│   ├── Card.jsx       # Main quote display component
│   └── Card.css       # Styles for the card component
├── hook/
│   └── GetQuote.js    # Custom hook for API interaction
├── App.jsx            # Multi-component assembly
└── main.jsx           # Application entry point
```

## 🔌 API Reference

The application interacts with a custom backend API:
- **Endpoint**: `https://hartejsinghsandhu2806-project.onrender.com/api/quote`
- **Response Format**:
  ```json
  {
    "quote": "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    "author": "Winston Churchill"
  }
  ```

## 📝 License

This project is open-source. Feel free to use and modify it!
