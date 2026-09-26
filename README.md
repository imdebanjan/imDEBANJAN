# Debanjan Chakraborty — Full-Stack Engineer Portfolio

A production-ready, highly responsive personal portfolio website for **Debanjan Chakraborty**, 4th-year B.Tech Electronics & Communication Engineering student at Coochbehar Government Engineering College, positioning his primary professional identity as a **Full-Stack Engineer** with specialized interests in Computer Science, Backend Architecture, System Design, and AI/ML applications.

---

## ⚡ Key Highlights & Visual System

- **Cosmic Starfield Visual Language**: Styled directly around `Picture 1` (deep space obsidian black, diamond starlight white, and electric starlight cyan/blue accents).
- **Profile Image Integration**: Seamless professional integration of `Picture 2` with starlight glowing frame, status badge (`● Available for opportunities`), and responsive layout.
- **Initial Boot Experience**: Interactive system boot loading sequence (`DEBANJAN.CORE`, progress bar, module diagnostics) with instant-skip functionality.
- **Full-Stack Engineering Stack**: Authentic vector logos for all technologies (React.js, Next.js, Node.js, Express, FastAPI, Python, Java, C++, TypeScript, PostgreSQL, MongoDB, Docker, Linux, Git, etc.).
- **Interactive Projects Showcase**: Detailed project cards with expandable system architecture drawers displaying end-to-end data flows and component boundaries.
- **Academic & Engineering Experience**: Clean timeline highlighting B.Tech in ECE and Web Development Internship at Prodigy InfoTech.
- **Currently Exploring**: Interactive 6-step roadmap detailing active deep-dives (Java, DSA, Backend, System Design, DevOps, AI Applications).
- **Production Contact Form**: Full-stack contact system with client-side validation, anti-spam honeypot, and `POST /api/contact` powered by Nodemailer (with `replyTo` header pointing to the visitor's email address).

---

## 📁 Project Architecture

```
debanjan-portfolio/
├── api/
│   └── contact.js          # Vercel Serverless Function for Nodemailer contact form
├── public/
│   ├── favicon.svg         # Custom DC starlight monogram favicon
│   ├── picture-1.jpg       # Cosmic background asset
│   └── picture-2.jpeg      # Profile photograph asset
├── src/
│   ├── assets/
│   │   ├── picture-1.jpg
│   │   └── picture-2.jpeg
│   ├── components/
│   │   ├── Navbar.jsx      # Responsive desktop & mobile slide-out drawer
│   │   ├── Loader.jsx      # Terminal system boot loading sequence
│   │   ├── Hero.jsx        # Hero banner with Picture 1 & Picture 2
│   │   ├── About.jsx       # Narrative & interactive trajectory pipeline
│   │   ├── Skills.jsx      # Multi-column grid with authentic tech logos
│   │   ├── Projects.jsx    # Project cards with architecture inspector
│   │   ├── Experience.jsx  # Academic timeline & 'Currently Exploring'
│   │   ├── Contact.jsx     # Full-stack validated contact form
│   │   ├── Footer.jsx      # Identity, social links & copyright
│   │   └── TechIcon.jsx    # Authentic vector icons for all tech stacks
│   ├── data/
│   │   ├── projects.js     # Projects data & architecture specifications
│   │   ├── skills.js       # Categorized engineering competencies
│   │   └── experience.js   # Experience and roadmap data
│   ├── App.jsx             # Root portfolio assembler
│   ├── index.css           # Tailwind CSS v4, custom scrollbars & fonts
│   └── main.jsx            # React root mount
├── .env.example            # Environment configuration template
├── .gitignore              # Git ignore rules for node_modules and secrets
├── index.html              # SEO, Open Graph & Twitter metadata
├── package.json            # Scripts and dependencies
├── server.js               # Standalone Express backend for Node/Docker
├── vercel.json             # Vercel routing configuration
└── vite.config.js          # Vite config with dev contact middleware
```

---

## 🚀 Getting Started & Deployment Guide

Follow these steps to run the portfolio locally and deploy to production on Vercel:

### 1. Clone the repository
```bash
git clone https://github.com/imdebanjan/portfolio.git
cd portfolio
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables
Copy `.env.example` to `.env` and fill in your credentials:
```bash
cp .env.example .env
```
Contents of `.env`:
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASSWORD=your_app_specific_password
CONTACT_EMAIL=debanjanchakraborty108@gmail.com
PORT=5000
```
> *Note: In development, if SMTP credentials are not yet supplied, the endpoint will simulate receipt and log output without failing.*

### 4. Run the development server
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

### 5. Validate the production build
```bash
npm run build
```
Verify that the `dist/` directory generates with 0 errors.

### 6. Push to GitHub
```bash
git add .
git commit -m "feat: complete professional full-stack portfolio"
git branch -M main
git remote add origin https://github.com/imdebanjan/portfolio.git
git push -u origin main
```

### 7. Import repository into Vercel
1. Log in to [Vercel](https://vercel.com).
2. Click **"Add New..."** → **"Project"**.
3. Import the `portfolio` repository from your GitHub account.

### 8. Add environment variables
In the Vercel project settings under **Environment Variables**, add:
- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_USER`
- `SMTP_PASSWORD`
- `CONTACT_EMAIL` (set to `debanjanchakraborty108@gmail.com`)

### 9. Deploy
Click **Deploy**. Vercel will build the frontend assets using Vite and automatically mount `api/contact.js` as an edge serverless function.

---

## 🔒 Security & Performance Considerations

- **No Hardcoded Secrets**: All SMTP credentials and endpoints use environment variables.
- **Reply-To Headers**: Form inquiries automatically set the sender's email as `Reply-To`, allowing one-click responses directly from your email client.
- **Anti-Spam Protection**: Silent honeypot input trap prevents automated spam bots.
- **Client & Server Validation**: Input fields are strictly sanitized and validated on both client and server layers.
- **Accessibility & SEO**: WCAG-compliant color contrast, semantic HTML, ARIA landmarks, keyboard focus styling, and comprehensive OpenGraph / Twitter metadata.
