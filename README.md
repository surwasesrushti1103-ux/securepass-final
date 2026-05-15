# SecurePass AI 🛡️

A modern, AI-powered cybersecurity web application built with React, Vite, Tailwind CSS v4, Framer Motion, and Supabase. 
Designed to be an impressive portfolio and hackathon project.

![SecurePass AI Screenshot](https://via.placeholder.com/800x450.png?text=SecurePass+AI)

## Features 🚀

- **Real-Time Password Analyzer**: Evaluates password strength and calculates exact entropy bits.
- **Breach Detection**: Integrates with the `HaveIBeenPwned` API using k-Anonymity (SHA-1 hashing) to detect if a password has been compromised in known data breaches.
- **Attack Simulator**: Visual demonstration of how brute force and dictionary attacks occur.
- **Secure Generator**: Generates cryptographically secure passwords locally in the browser using `crypto.getRandomValues`.
- **Threat Analytics Dashboard**: Visualizes mocked global threat data using Recharts.
- **Supabase Authentication**: Secure user login and signup workflow.

## Tech Stack 💻

- **Frontend**: React 19, Vite, Tailwind CSS v4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Data Visualization**: Recharts
- **Password Strength**: `zxcvbn`
- **Backend & Auth**: Supabase

## Getting Started 🛠️

### Prerequisites

- Node.js (v18+)
- A [Supabase](https://supabase.com) account

### Setup

1. **Clone the repository** (if you haven't already):
   ```bash
   git clone https://github.com/your-username/securepass-ai.git
   cd securepass-ai
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up Environment Variables**:
   Create a `.env` file in the root directory and add your Supabase keys:
   ```env
   VITE_SUPABASE_URL=your-supabase-url
   VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` to view it in the browser.

## Deployment to Vercel ☁️

1. **Push your code to GitHub**:
   Create a new repository and push your local code.
   
2. **Import Project on Vercel**:
   - Go to [Vercel](https://vercel.com).
   - Click "Add New..." -> "Project".
   - Import your GitHub repository.

3. **Configure Environment Variables**:
   - In the "Environment Variables" section on Vercel, add:
     - `VITE_SUPABASE_URL`
     - `VITE_SUPABASE_ANON_KEY`
   
4. **Deploy**:
   - Click "Deploy". Vercel will automatically detect Vite and run `npm run build`.
   - Your app will be live with a high-performance edge CDN!

## License 📄

MIT License
