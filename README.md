# Platinum EV Global

**Premium Electric Vehicle Sales & Mobility**

Platinum EV Global is a premium electric vehicle platform designed to showcase available vehicles, provide vehicle information and make it easy for prospective buyers to connect with the sales team.

The platform provides a clean, responsive experience for browsing vehicle listings and submitting enquiries.

## Features

- **Vehicle Inventory:** Browse available electric vehicles and explore their specifications.
- **Vehicle Details:** View individual vehicle information, images and pricing.
- **Admin Dashboard:** Manage vehicle listings and website content.
- **Image Management:** Upload and crop vehicle images before publishing.
- **WhatsApp Integration:** Contact the sales team directly for enquiries.
- **Responsive Design:** Optimized for desktop and mobile devices.
- **Holiday Announcement:** Temporary public holiday announcement page with WhatsApp contact access.

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Supabase
- React Router
- React Easy Crop

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/justbefeggy/platinum-ev-global.git
   ```

2. Navigate into the project directory:

   ```bash
   cd platinum-ev-global
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Configure your environment variables using the provided `.env.example` file.

5. Start the development server:

   ```bash
   npm run dev
   ```

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build the production application |
| `npm run preview` | Preview the production build |

## Deployment

The application is deployed using **Vercel** and connected to GitHub for automated deployments.

Changes pushed to the production branch are automatically deployed.

## Project Structure

```text
platinum-ev-global/
├── public/
├── src/
│   ├── components/
│   ├── context/
│   ├── lib/
│   ├── pages/
│   ├── App.tsx
│   └── index
