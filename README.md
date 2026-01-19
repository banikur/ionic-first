# Cyber-Navy Fleet Dashboard

A professional, high-performance operational dashboard built with **Ionic 8**, **Vue 3**, and **Vite**. This application features a custom "Cyber-Navy Fleet Calming" design system intended for long-duration operational monitoring.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Vue](https://img.shields.io/badge/vue-3.x-green.svg)
![Ionic](https://img.shields.io/badge/ionic-8.x-3880ff.svg)

## 🎨 Design Philosophy

The **Cyber-Navy Fleet** aesthetic is designed to be:
*   **Calm & Confident**: Deep navy backgrounds with subtle radial gradients reduce eye strain.
*   **Data-First**: High-contrast data presentation using `IBM Plex Mono` for readability.
*   **Non-Aggressive**: Avoids "glitch" effects in favor of slow, deliberate pulse animations and smooth transitions.
*   **Semantic Color System**:
    *   **Navy Deep** (`#0A1B3F`): Primary background / Void.
    *   **Navy Mid** (`#132A5E`): Cards / Panels.
    *   **Cyan** (`#38BDF8`): Information / Active States.
    *   **Green** (`#34D399`): Systems Nominal / Success.
    *   **Amber** (`#FBBF24`): Warning / Attention Needed.
    *   **Steel** (`#94A3B8`): Passive Text / UI Elements.

## 🚀 Features

*   **Authentication System**: Secure login interface with fleet branding and validation.
*   **Command Dashboard**: Real-time visualization of key metrics using `Chart.js`.
    *   System Status Ticker.
    *   Interactive bar charts with custom tooltips.
    *   Summary cards for Quick Stats.
*   **System Health Monitor**:
    *   "Reactor Core" visualizer for system integrity.
    *   Real-time metrics grid (Latency, Uptime, Load).
    *   Manual diagnostic scan capability.
*   **Live Data Stream (Logs)**:
    *   Terminal-inspired list view.
    *   Filtering by status code (200, 400, 500).
    *   Infinite scroll support.
*   **API Documentation**: Embedded Swagger/OpenAPI documentation in a secure frame.

## 🛠️ Tech Stack

*   **Framework**: [Vue 3](https://vuejs.org/) (Composition API, `<script setup>`)
*   **UI Toolkit**: [Ionic Framework 8](https://ionicframework.com/)
*   **Build Tool**: [Vite](https://vitejs.dev/)
*   **Routing**: Vue Router
*   **Data Visualization**: [Chart.js](https://www.chartjs.org/) with `vue-chartjs`
*   **HTTP Client**: Axios
*   **Typography**:
    *   *Headings*: [Sora](https://fonts.google.com/specimen/Sora)
    *   *Body*: [Manrope](https://fonts.google.com/specimen/Manrope)
    *   *Data/Mono*: [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono)

## 📂 Project Structure

```
d:\2025\ionic\
├── public/              # Static assets
├── src/
│   ├── assets/          # Images and fonts
│   ├── pages/           # Application Views
│   │   ├── Login.vue    # Auth Entry
│   │   ├── Dashboard.vue# Main Command Center
│   │   ├── Logs.vue     # System Event Stream
│   │   ├── Docs.vue     # API Reference
│   │   └── Health.vue   # Diagnostics Core
│   ├── router/          # Vue Router Configuration
│   ├── services/        # API & Logic Layers
│   │   ├── authService.js
│   │   ├── logService.js
│   │   └── monitoringService.js
│   ├── App.vue          # Root Component
│   ├── main.js          # App Entry Point
│   └── style.css        # Global Theme Variables (Cyber-Navy)
├── index.html           # Entry HTML (Font imports)
├── package.json         # Dependencies & Scripts
└── vite.config.js       # Vite Configuration
```

## ⚡ Getting Started

### Prerequisites
*   Node.js (v16+ recommended)
*   npm or yarn

### Installation

1.  Clone the repository (if applicable) or navigate to the project directory.
2.  Install dependencies:
    ```bash
    npm install
    ```

### Configuration

Create a `.env` file in the root directory if you need to override defaults (optional):

```env
VITE_API_URL=https://api.your-fleet-system.com
```

### Development

Run the local development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

### Production Build

Build the application for production:

```bash
npm run build
```

Preview the build locally:

```bash
npm run preview
```

## 🧩 Customization

To modify the theme, edit `src/style.css`. The entire application is driven by CSS variables:

```css
:root {
  --c-navy-deep: #0A1B3F;
  --c-cyan: #38BDF8;
  /* ... etc */
}
```

## 📄 License

Private / Proprietary.
