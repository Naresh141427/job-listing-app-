# Job Board Interface

A responsive, feature-rich Job Listing application built with React and Vite. This project demonstrates modern frontend development practices including component architecture, state management (Context API), and responsive design.

## Features

- **Job Listing**: Browse a list of available job opportunities.
- **Search**: Real-time search by job title with **keyword highlighting**.
- **Filtering**:
  - Filter by **Location** (Remote, On-site).
  - Filter by **Job Type** (Internship, Full-time, Contract).
- **Sorting**: Sort jobs alphabetically (A-Z, Z-A).
- **Responsive Design**: Mobile-friendly layout using CSS Grid and Flexbox.
- **State Management**: specific implementation using **React Context API**.

## Tech Stack

- **Framework**: React (Vite)
- **Styling**: Vanilla CSS (with CSS Variables)
- **Fonts**: Inter (Google Fonts)

## Setup & Installation

1.  **Clone the repository** (or unzip the project folder).
2.  **Navigate to the project directory**:
    ```bash
    cd job-listing-app
    ```
3.  **Install dependencies**:
    ```bash
    npm install
    ```
4.  **Run the development server**:
    ```bash
    npm run dev
    ```
5.  **Open in Browser**:
    Visit `http://localhost:5173` to view the app.

## Project Structure

```
src/
├── components/
│   ├── FilterPanel.jsx   # Filter and Sort controls
│   ├── Header.jsx        # App header
│   ├── JobCard.jsx       # Individual job display
│   └── SearchBar.jsx     # Search input
├── context/
│   └── JobContext.jsx    # centralized State & Logic
├── data/
│   └── jobs.js           # Mock data
├── App.jsx               # Main application wrapper
├── index.css             # Global styles
└── main.jsx              # Entry point
```
