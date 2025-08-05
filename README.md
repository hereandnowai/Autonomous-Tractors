# Autonomous Tractors Management Dashboard

This is a sophisticated web application designed to control and monitor a fleet of autonomous tractors for modern farming. It leverages AI and GPS-based path planning to automate agricultural tasks like plowing, seeding, and spraying. Farmers can schedule operations, view real-time tractor status on a map, and use AI to optimize operational paths for maximum efficiency.

![Autonomous Tractors Screenshot](https://raw.githubusercontent.com/hereandnowai/images/main/autonomous-tractors.png)

## ✨ Key Features

- **Real-time Dashboard**: Get an at-a-glance overview of your entire tractor fleet, including their status, battery levels, and current tasks.
- **Interactive Farm Map**: A dynamic map visualizes field boundaries and the real-time location of all tractors.
- **Task Scheduling**: Easily queue up new tasks (plowing, seeding, spraying) for available tractors.
- **AI-Powered Path Optimization**: Utilizes the Google Gemini API to generate optimized, efficient paths for tractors to follow, minimizing time and energy consumption.
- **Realistic Simulation**: The application simulates tractor movement, battery drain, charging cycles, and task progress to provide a lifelike operational view.
- **Responsive Design**: A clean, modern UI built with Tailwind CSS that works seamlessly on various screen sizes.

## 🛠️ Tech Stack

- **Frontend**: [React](https://reactjs.org/) with [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **AI**: [Google Gemini API](https://ai.google.dev/) (`@google/genai`) for path optimization.
- **Build/Dependencies**: Modules are loaded via `importmap` in `index.html` from `esm.sh`.

## 🚀 Getting Started

This project is a frontend-only application and is configured to run in a web-based development environment where build tools and environment variables are managed externally.

### Prerequisites

- An environment that supports modern JavaScript (ESM) and can serve `index.html`.
- A valid Google Gemini API key.

### Installation & Running

1.  **Set up the API Key**: The application requires a Google Gemini API key to be available as an environment variable.
    
    ```
    process.env.API_KEY
    ```
    
    The `geminiService.ts` file is already set up to read this variable. **Do not hardcode your API key in the source code.** If the key is not present, the path optimizer will fall back to using mock data.
    
2.  **Serve the application**: Open the `index.html` file using a live server or within a compatible development environment. The necessary scripts and modules will be loaded automatically.

## 📂 Project Structure

```
/
├── components/          # React components
│   ├── Dashboard.tsx
│   ├── Footer.tsx
│   ├── Header.tsx
│   ├── MapView.tsx
│   ├── PathOptimizer.tsx
│   ├── TractorCard.tsx
│   ├── TaskList.tsx
│   └── TaskScheduler.tsx
├── services/            # Services for external APIs
│   └── geminiService.ts   # Logic for calling the Gemini API
├── App.tsx              # Main application component
├── constants.tsx        # Initial data, icons, and constants
├── index.html           # Main HTML entry point
├── index.tsx            # React root renderer
├── metadata.json        # Application metadata
├── types.ts             # TypeScript type definitions
└── README.md            # This file
```

## 🤖 AI Integration

The core AI feature is the **Path Optimizer**. When a user clicks "Optimize" on a task, the application:

1.  Calls the `optimizePath` function in `services/geminiService.ts`.
2.  Sends a detailed prompt to the `gemini-2.5-flash` model, including the task type and field dimensions.
3.  Requests the model to return a JSON array of `{x, y}` coordinates representing the most efficient path.
4.  Parses the JSON response and visualizes the AI-generated path alongside a standard, non-optimized path for comparison.

## 📜 License

This project is licensed under the MIT License.

## ✍️ Author

Developed by **Manoj** from the **AI Products Engineering Team** at [Here and Now AI](https://hereandnowai.com/).

---

Connect with us:
[Blog](https://hereandnowai.com/blog) | [LinkedIn](https://www.linkedin.com/company/hereandnowai/) | [GitHub](https://github.com/hereandnowai) | [X (formerly Twitter)](https://x.com/hereandnow_ai)
