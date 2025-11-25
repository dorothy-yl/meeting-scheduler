# Meeting Scheduler - Deployment & Run Guide

This document provides step-by-step instructions to set up, run, and deploy the Meeting Scheduler application.

## Prerequisites

- **Node.js**: Version 16 or higher.
  - Download: [https://nodejs.org/](https://nodejs.org/)
  - Verify installation: `node -v` and `npm -v` in your terminal.

## Project Structure

- `server/`: Backend Node.js application (API & Data).
- `client/`: Frontend React application (UI).

## 1. Local Development Setup

### Backend Setup
1. Open a terminal.
2. Navigate to the server directory:
   ```bash
   cd server
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the server:
   ```bash
   npm start
   ```
   - The server will run on `http://localhost:5000`.

### Frontend Setup
1. Open a **new** terminal window.
2. Navigate to the client directory:
   ```bash
   cd client
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
   - The application will be accessible at `http://localhost:5173`.

## 2. Production Build

To deploy the application for production use:

1. Navigate to the client directory:
   ```bash
   cd client
   ```
2. Build the React application:
   ```bash
   npm run build
   ```
   - This creates a `dist` folder containing the optimized static files.

3. Serve the static files. You can use a static file server like `serve`:
   ```bash
   npm install -g serve
   serve -s dist
   ```

## 3. Configuration

- **Data Storage**: The application uses JSON files in `server/data/` (`rooms.json`, `bookings.json`) for storage. Ensure the server process has write permissions to this directory.
- **Ports**:
  - Backend defaults to port `5000`.
  - Frontend defaults to port `5173` (dev) or `3000` (serve).
  - To change ports, update `server/server.js` and `client/vite.config.js`.

## 4. Troubleshooting

- **"Port already in use"**: If you see this error, another process is using the port. Kill the process or change the port in the configuration.
- **API Connection Error**: Ensure the backend server is running on port 5000. The frontend is configured to proxy requests to `http://localhost:5000`.

## 5. User Guide

- **Book a Room**: Select a room, click "Book Now", enter details, and confirm.
- **View/Edit Bookings**: Go to "My Bookings" to view, edit, or cancel your reservations.
- **Room Locations**: Room cards display their location (e.g., "Floor 2").
