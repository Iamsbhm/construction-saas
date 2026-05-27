# 🏗 BuildIQ — Construction SaaS Landing Page

A premium, fully-responsive Construction Project Management SaaS landing page built for US clients. Light theme with Blueprint Blue + Amber color palette.

## 🚀 Live Demo

**[→ View Live on GitHub Pages](https://yourusername.github.io/construction-saas/)**

---

## ✨ Features

- **14 complete sections**: Hero, Features, How It Works, Stats, Case Studies, Testimonials, Pricing, Integrations, Security, Mobile App, FAQ, CTA, Footer
- **Premium Light Theme**: Blueprint Blue (#1E40AF) + Amber (#F59E0B) design system
- **Fully Responsive**: Mobile-first, optimized for 320px → 1920px
- **Performance**: No external CSS frameworks, pure Vanilla CSS
- **Animations**: Scroll-triggered fade animations, floating cards, counter animations
- **Accessible**: ARIA labels, semantic HTML5, keyboard navigation
- **SEO Ready**: Structured data, meta tags, Open Graph, canonical URLs
- **Interactive**: FAQ accordion, pricing toggle, mobile menu, back-to-top

---

## 📁 Project Structure

```
├── index.html          # Main landing page (all 14 sections)
├── css/
│   └── styles.css      # Complete design system + all component styles
├── js/
│   └── main.js         # All interactivity (navbar, animations, FAQ, etc.)
├── images/
│   ├── hero-dashboard.png    # Hero section dashboard mockup
│   └── mobile-mockup.png     # Mobile app screens mockup
└── README.md
```

---

## 🌐 Deploy to GitHub Pages

### Step 1: Initialize Git Repository

```bash
cd "c:\Users\ASUS\Desktop\Saas Project\Constuction saas"
git init
git add .
git commit -m "Initial commit: BuildIQ Construction SaaS landing page"
```

### Step 2: Create a GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. Repository name: `construction-saas` (or any name you prefer)
3. Keep it **Public** (required for free GitHub Pages)
4. **Do NOT** initialize with README (you already have one)
5. Click **Create repository**

### Step 3: Push Your Code to GitHub

Copy the commands GitHub shows you after creating the repo, or use:

```bash
git remote add origin https://github.com/YOUR_USERNAME/construction-saas.git
git branch -M main
git push -u origin main
```

> Replace `YOUR_USERNAME` with your actual GitHub username.

### Step 4: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** (top tab)
3. Scroll down to **Pages** in the left sidebar
4. Under **Source**, select:
   - Branch: `main`
   - Folder: `/ (root)`
5. Click **Save**

### Step 5: Wait 2-5 Minutes, Then Visit Your Site!

Your site will be live at:
```
https://YOUR_USERNAME.github.io/construction-saas/
```

GitHub will show a green banner with the URL once it's ready.

---

### Step 6: Update the Canonical URL (Optional but Recommended)

Once you know your GitHub Pages URL, update `index.html`:

```html
<!-- Line ~18 in index.html -->
<link rel="canonical" href="https://YOUR_USERNAME.github.io/construction-saas/" />

<!-- Line ~23 -->
<meta property="og:url" content="https://YOUR_USERNAME.github.io/construction-saas/" />
```

---

## 🛠 Local Development

To preview locally, simply open `index.html` in your browser:

```bash
# Option 1: Open directly
start index.html

# Option 2: Use VS Code Live Server extension
# Right-click index.html → "Open with Live Server"

# Option 3: Use Python simple server
python -m http.server 8000
# Then visit: http://localhost:8000
```

---

## 🎨 Customization

### Change Brand Name
Search & replace `BuildIQ` in `index.html` with your company name.

### Change Colors
Edit CSS variables in `css/styles.css` (top of file):
```css
:root {
  --color-primary: #1E40AF;   /* Main blue */
  --color-accent:  #F59E0B;   /* Yellow/amber */
}
```

### Update Contact Info
In `index.html`, update:
- Phone: `1-800-555-1234`
- Email: `support@buildiq.io` and `training@buildiq.io`
- Social media links in the footer

### Update Pricing
Find `data-monthly` and `data-annual` attributes in `index.html` to update prices.

---

## 📱 Browser Support

| Browser | Version |
|---------|---------|
| Chrome  | 90+     |
| Firefox | 88+     |
| Safari  | 14+     |
| Edge    | 90+     |

---

## 📄 License

© 2025 BuildIQ Inc. All rights reserved.

---

*Built with ❤️ for US Construction Professionals*
