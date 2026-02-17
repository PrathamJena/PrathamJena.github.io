# ⚡ Pratham Jena — Cyberpunk Portfolio

A personal developer portfolio website built with a **Cyberpunk / Neon Noir** theme. Fully responsive, animated, and powered by vanilla HTML, CSS, and JavaScript.

---

## 🔗 Live Demo

> Deploy to GitHub Pages and add your link here:
> `https://prathamjena.github.io/portfolio`

---

## 📁 Folder Structure

```
portfolio/
│
├── index.html                   # Main HTML file
├── style.css                    # All styles & animations
├── script.js                    # JavaScript interactions
├── Pratham_Jena_Resume.pdf      # Downloadable resume
├── README.md                    # This file
│
└── images/                      # Image assets folder (5 images)
    ├── profile.jpg              # Your profile picture
    ├── AiMlImage.jpg            # AI/ML certification logo
    ├── MERNImage.jpg            # MERN Stack certification logo
    ├── DSAImage.jpg             # DSA certification logo
    └── preview.png              # Portfolio screenshot (optional)
```

---

## ✨ Features

- ⚡ **Cyberpunk / Neon Noir** design theme with neon pink, cyan & purple palette
- 🌊 **Animated background** — floating particles + scrolling cyber grid
- 👤 **Profile picture** with electric lightning arc rotating effect
- 📱 **Fully responsive** — mobile, tablet & desktop
- 🎨 **Theme toggle** — switch between two neon color palettes (⚡ / 🌊)
- 🧭 **Smooth scroll navigation** with active link highlighting
- 🔁 **Scroll-reveal animations** on all cards and sections
- 📂 **7 Sections:**
  - 🏠 Home (Hero with stats + Download Resume button)
  - 👨‍💻 About Me
  - 🛠️ Technical Skills (with Devicon logos)
  - 🚀 Featured Projects (with emoji icons)
  - 🎓 Certifications (with real images)
  - 📚 Education Timeline
  - 📬 Contact Form
- 📧 **Working contact form** via Formspree — messages delivered to your inbox
- 📄 **Download Resume** button (yellow neon style)

---

## 🛠️ Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Markup     | HTML5                               |
| Styling    | CSS3 (custom properties, no framework) |
| Scripts    | Vanilla JavaScript ES6+             |
| Fonts      | Orbitron + Rajdhani (Google Fonts)  |
| Icons      | Devicon CDN v2.15.1                 |
| Form       | Formspree (free tier)               |
| Hosting    | GitHub Pages                        |

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/portfolio.git
cd portfolio
```

### 2. Replace the profile picture

Open `index.html` and replace the placeholder URL with your photo path:

```html
<!-- Navbar profile -->
<img src="images/profile.jpg" alt="Pratham Jena" class="profile-image-nav">

<!-- Hero profile -->
<img src="images/profile.jpg" alt="Pratham Jena" class="profile-image-hero">
```

### 3. Set up the contact form

1. Go to [formspree.io](https://formspree.io) → Sign up free
2. Create a new form → copy your unique endpoint
3. In `index.html` find and replace:

```html
action="https://formspree.io/f/YOUR_FORM_ID"
```

Replace `YOUR_FORM_ID` with your actual Formspree ID, e.g.:

```html
action="https://formspree.io/f/xyzabcde"
```

### 4. Add your social links

In `index.html` search for `href="#"` inside the social links section and replace with your real URLs:

```html
<a href="https://github.com/yourusername" ...>
<a href="https://linkedin.com/in/yourusername" ...>
```

### 5. Open locally

No build step needed — just open `index.html` in any browser!

---

## 🌐 Deploying to GitHub Pages

```bash
# 1. Initialize git (if not already)
git init

# 2. Add all files
git add .

# 3. Commit
git commit -m "Initial portfolio deploy"

# 4. Push to GitHub
git remote add origin https://github.com/yourusername/portfolio.git
git push -u origin main
```

Then in your GitHub repo:
- Go to **Settings** → **Pages**
- Source: `main` branch → `/ (root)`
- Click **Save**

Your site will be live at:
```
https://yourusername.github.io/portfolio
```

> ⚠️ File names are **case-sensitive** on GitHub Pages — make sure they match exactly.

---

## 🎨 Customization

### Change neon colors
Edit CSS variables at the top of `style.css`:

```css
:root {
    --color-primary:   #ff0080;   /* Hot Pink  — change this */
    --color-secondary: #00f0ff;   /* Cyan      — change this */
    --color-accent:    #b026ff;   /* Purple    — change this */
}
```

### Update personal info
Search in `index.html` for these values and replace:

| Find | Replace with |
|------|-------------|
| `PRATHAM JENA` | Your name |
| `prathamjena74@gmail.com` | Your email |
| `+91 94378 06974` | Your phone |
| `Bhubaneswar, Odisha` | Your location |
| `7.94` | Your CGPA |

### Add a new project
Find `<!-- Projects Section -->` in `index.html` and duplicate a `.project-card` block.

### Add a new skill icon
Find the correct category inside `<!-- Skills Section -->` and add:

```html
<div class="skill-icon-card" data-skill="SkillName">
    <i class="devicon-skillname-plain colored"></i>
    <span class="skill-name">SkillName</span>
</div>
```

Browse all available icons at [devicon.dev](https://devicon.dev).

---

## 📦 External Dependencies (CDN — no install needed)

| Library         | Version  | Purpose               |
|-----------------|----------|-----------------------|
| Google Fonts    | —        | Orbitron + Rajdhani   |
| Devicon         | v2.15.1  | Tech skill icons      |
| Formspree       | —        | Contact form emails   |

---

## 📬 Contact

**Pratham Jena** — Web Developer

- 📧 [prathamjena74@gmail.com](mailto:prathamjena74@gmail.com)
- 📍 Bhubaneswar, Odisha

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<div align="center">

Built with 💜 and ⚡ by **Pratham Jena**

</div>
