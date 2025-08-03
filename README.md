# Ashwin Kumar Singh - Portfolio

A modern, responsive portfolio website built with React, TypeScript, and Tailwind CSS. This project was converted from Next.js to React.js.

## Features

- 🎨 Modern UI with dark/light theme support
- 📱 Fully responsive design
- ⚡ Fast performance with React
- 🎭 3D animations with Three.js and React Three Fiber
- 🎯 Interactive sections for projects, skills, and experience
- 📧 Contact form with validation
- 🔍 SEO optimized

## Tech Stack

- **Frontend**: React 19, TypeScript
- **Styling**: Tailwind CSS
- **3D Graphics**: Three.js, React Three Fiber, Drei
- **UI Components**: Radix UI
- **Animations**: Framer Motion
- **Forms**: React Hook Form with Zod validation
- **Build Tool**: Create React App

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Ashwin-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run eject` - Ejects from Create React App (one-way operation)

## Project Structure

```
src/
├── components/          # React components
│   ├── ui/             # Reusable UI components
│   └── ...             # Section components
├── hooks/              # Custom React hooks
├── lib/                # Utility functions
├── App.tsx             # Main App component
├── index.tsx           # Entry point
└── index.css           # Global styles
```

## Conversion Notes

This project was converted from Next.js to React.js. Key changes made:

- Replaced Next.js app router with React Router (if needed)
- Converted Next.js specific components to React components
- Updated build configuration from Next.js to Create React App
- Replaced Next.js theme provider with custom React theme provider
- Updated import paths and TypeScript configuration
- Removed Next.js specific directives (`"use client"`)

## Deployment

The app can be deployed to any static hosting service:

1. Build the production version:
```bash
npm run build
```

2. Deploy the `build` folder to your hosting service.

## License

This project is private and proprietary.

## Contact

Ashwin Kumar Singh - [@ashwinkumarsingh](https://twitter.com/ashwinkumarsingh)

Project Link: [https://github.com/yourusername/Ashwin-portfolio](https://github.com/yourusername/Ashwin-portfolio) 