# Muhammad Hammad – Developer Portfolio

A high-performance personal developer portfolio built with modern **HTML5, CSS3, and Vanilla JavaScript**. Designed for speed, aesthetic appeal, and 1-click deployment on **GitHub Pages** or **Vercel**.

---

## 🌟 Key Highlights & Features

- **Cutout Portrait Hero Presentation**: AI-segmented, transparent cutout portrait with radiant ambient lighting, rotating beacon, and floating glassmorphic tech badges.
- **Dynamic Typewriter**: Rotating headline highlighting Full Stack Laravel, E-Commerce, React/Vue frontends, and MySQL/APIs.
- **Dark / Light Theme Toggle**: Seamless transition between obsidian dark mode and light theme with local storage persistence.
- **Interactive Project Showcase**:
  - **PKTools.tech**: Online Web Tools & Utilities Platform (3 high-res screenshots)
  - **Dua Trends**: E-Commerce Fashion & Retail Store (3 high-res screenshots)
  - **J-Tech Control**: Industrial Automation Solutions Portal (3 high-res screenshots)
  - **Rayyan Foundation**: Pro Bono Humanitarian Portal (4 high-res screenshots)
- **Lightbox / Screenshot Carousel**: Fullscreen modal gallery allowing visitors to inspect high-definition UI screenshots for each project.
- **Verified Credentials & Certifications**:
  - LinkedIn Marketing Measurement Certification (`ydndmfeks3uj`) with verification link.
  - Web Development Certification (`CC-ZD89FQZA`).
  - An Introduction to Software Development (The Open University / OpenLearn).
- **Strategic Frameworks & Mental Models**:
  - **The ABCD Model**: Attention, Benefit, Credibility, Direction — copywriting framework for creating compelling digital content.
  - **The OCEAN Model**: Openness, Conscientiousness, Extraversion, Agreeableness, Neuroticism — Big Five personality framework for authentic self-expression and stakeholder communication.
- **Interactive Career & Academic Timeline**: Experience at **Bitlogicx** (Full Stack Laravel Developer) & Software Engineering at **The Superior University**.
- **Interactive Contact Hub**:
  - One-click "Copy Email to Clipboard" with toast notification.
  - Direct WhatsApp chat link (`+92 325 9964045`).
  - Interactive contact form pre-populating client mailto.
- **Resume Modal Preview & Download**: Instant in-browser PDF preview and direct download of `Muhammad-Hammad-Resume.pdf`.
- **Pure Vanilla Stack**: Zero npm build steps required, no node_modules, 100% compatible with GitHub Pages out of the box.

---

## 🚀 How to Run Locally

You can open `index.html` directly in any web browser, or serve it using Python's built-in server:

```bash
# In the project directory:
python -m http.server 8000
```
Then navigate to `http://localhost:8000` in your browser.

---

## 🌐 How to Deploy to GitHub Pages (Free Hosting)

1. **Initialize Git & Commit**:
   ```bash
   git init
   git add .
   git commit -m "feat: initial commit of Muhammad Hammad developer portfolio"
   ```

2. **Push to your GitHub repository**:
   ```bash
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo-name>.git
   git push -u origin main
   ```

3. **Enable GitHub Pages**:
   - Go to your repository on GitHub.
   - Click **Settings** > **Pages** (under "Code and automation").
   - Under **Build and deployment** > **Source**, choose **Deploy from a branch**.
   - Under **Branch**, select `main` and folder `/ (root)`, then click **Save**.
   - Within 1–2 minutes, your portfolio will be live at `https://<your-username>.github.io/<your-repo-name>/`!

---

## 📂 Project Architecture

```text
port1/
├── index.html                 # Main portfolio HTML5 page
├── README.md                  # Documentation and deployment guide
├── assets/
│   ├── css/
│   │   └── style.css          # Modern custom CSS, themes, animations, layout
│   ├── js/
│   │   └── main.js            # Vanilla JS for interactions, modals, filtering
│   ├── docs/
│   │   ├── Muhammad-Hammad-Resume.pdf
│   │   └── certificates/      # Original certificate PDFs
│   └── images/
│       ├── profile/
│       │   ├── hammad-transparent.png  # Transparent background cutout portrait
│       │   └── hammad-original.png
│       ├── certificates/      # Rendered certificate preview cards
│       └── projects/          # High-resolution screenshots
│           ├── pktools/
│           ├── duatrends/
│           ├── jtechcontrol/
│           └── rayyan-foundation/
```
