# Office Contacts App

A modern, mobile-first private contact web application built with React and Tailwind CSS.

## Features

- **Mobile-First Design**: Optimized for touch interaction and small screens.
- **Privacy Focused**: All data remains locally on your device (browser storage). No backend, no APIs.
- **CSV Support**: Bulk import contacts from office ERP exported CSV files.
- **Dark Mode**: Supports system preference and manual toggle.
- **Offline Capable**: Works purely client-side.
- **Fast Search**: Instant live filtering by employee name.
- **Direct Actions**: One-tap to Dial, WhatsApp, or Email.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (latest stable version recommended)

### Installation

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Open [http://localhost:5173](http://localhost:5173) in your browser.

### CSV Format Requirements

The app expects a CSV file with the following column order (usually exported from the ERP system):

1. Employee ID
2. Employee Name
3. Designation
4. Department
5. Branch
6. Location (Ignored)
7. Email
8. Office Cell (Formatted with +880)
9. Office Phone (Ignored)
10. Office Phone Ext (Formatted with +880)

## Deployment to GitHub Pages

1. Build the project:

   ```bash
   npm run build
   ```

2. The contents of the `dist` folder are ready to be served from any static hosting service, including GitHub Pages.

## Tech Stack

- **React 19**: Latest stable version with functional components and hooks.
- **Vite**: Modern lightning-fast build tool.
- **Tailwind CSS v4**: Utility-first styling with built-in dark mode.
- **Lucide React**: Beautiful icons.
- **PapaParse**: Powerful CSV parsing.
- **Framer Motion**: Smooth animations.
- **localStorage**: Persistent data storage.
