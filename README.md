# Roshan Kumar Kanu — Personal Portfolio

A modern, fully responsive personal portfolio built with **React**, **React Router**, **Bootstrap 5**, **Material UI**, and custom **CSS glassmorphism** styling. Designed to showcase full-stack MERN projects, technical skills, education, services, and an interactive contact experience.

---

## ✨ Features

- **Dark / Light Theme Toggle** — Smooth theme switching persisted in `localStorage`.
- **Responsive Mobile-First Layout** — Clean navigation drawer, fluid typography, and adaptive grids for mobile, tablet, and desktop.
- **Scroll Progress Bar & Back-to-Top Button** — Enhanced navigation feedback across sections.
- **Interactive Hero Section** — Multi-role typing animation, availability status badge, quick stats strip, social links, and CV download.
- **Scroll-Triggered Skill Animations** — Animated linear and radial progress indicators powered by `IntersectionObserver` (Technical Skills, MERN Stack, and Professional Skills).
- **Responsive Qualification Timeline** — Alternating vertical timeline on desktop that stacks cleanly on mobile.
- **Filterable Project Showcase** — Category filter pills (`All`, `Full-Stack`, `Frontend`), live search bar, tech stack tags, and a full **Project Preview Modal** with live demo and source code links.
- **Async Contact Form** — Powered by **Web3Forms** with inline success/error feedback and a one-click **Copy Email** button.

---

## 🛠️ Tech Stack

- **Frontend:** React 19, React Router v7, JavaScript (ES6+), HTML5, CSS3
- **UI & Icons:** Bootstrap 5, Material UI (`@mui/material`), Font Awesome 7
- **Forms:** Web3Forms API
- **Typography:** Google Fonts (`Outfit`, `JetBrains Mono`)

---

## Live Demo

Check out the deployed application here: [https://roshankr.vercel.app/home](https://roshankr.vercel.app/home)

## 📂 Project Structure

```text
My_Portfolio/
├── public/
│   ├── images/              # Profile photos & project screenshots
│   ├── index.html           # Entry HTML template
│   ├── manifest.json
│   └── resume.pdf           # Downloadable CV
├── src/
│   ├── landingPage/
│   │   ├── About/About.js
│   │   ├── Contact/Contact.js
│   │   ├── Home/Home.js
│   │   ├── Project/Project.js
│   │   ├── Qualification/Qualification.js
│   │   ├── Services/Services.js
│   │   ├── Skills/
│   │   │   ├── CircularProfSkills.js
│   │   │   ├── CircularProgress.js
│   │   │   ├── LinearProgress.js
│   │   │   └── Skills.js
│   │   ├── Footer.js
│   │   ├── Homepage.js
│   │   ├── Navbar.js
│   │   └── ResumeBtn.js
│   ├── index.css            # Global theme variables & responsive styles
│   └── index.js             # App routing & entry point
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or higher recommended)
- **npm**

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Roshankanu/My_Portfolio.git
   cd My_Portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```
   Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

---

## 📦 Build & Deployment

To create a production build:

```bash
npm run build
```

### Deploying to Vercel

Because this app uses client-side routing (`BrowserRouter`), add a `vercel.json` file in the project root so direct visits or refreshes on routes like `/project` or `/contact` don't return a `404`:

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

---

## 📸 Customization

- **Update Projects:** Edit the `PROJECTS` array in `src/landingPage/Project/Project.js`.
- **Update Resume:** Replace `public/resume.pdf` with your latest CV.
- **Update Contact Form Key:** Replace the `access_key` hidden input in `src/landingPage/Contact/Contact.js` with your own Web3Forms key if forking.
- **Image Performance:** Consider compressing large screenshots in `public/images/` (or converting them to `.webp`) for faster load times.

---

## 📬 Contact

- **Name:** Roshan Kumar Kanu
- **Email:** [roshankr2223@gmail.com](mailto:roshankr2223@gmail.com)
- **GitHub:** [@Roshankanu](https://github.com/Roshankanu)
- **LinkedIn:** [roshan-kumar-kanu-222325rk](https://www.linkedin.com/in/roshan-kumar-kanu-222325rk)
- **Location:** Nepal

---

## 📄 License

This project is open source and available for learning and personal portfolio inspiration.