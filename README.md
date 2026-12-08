# Juan Vera - Portfolio

A modern, minimalist portfolio website showcasing my work as a Full Stack Engineer. Built with Next.js and optimized for performance with static site generation.

🌐 **Live Site**: [https://juanvera.dev](https://juanvera.dev)

## 🚀 About

Full Stack Engineer with dynamic years of experience calculation (currently showing years since 2020). I specialize in creating minimalist websites that focus on functionality and performance while keeping the essence of each application.

## 🛠️ Featured Projects

### Finances
**An installable personal finance dashboard for accounts, investments, and debts across currencies**
- Interactive charts, recurring and hourly service tracking, and payment reminders
- Next.js 16, TypeScript, Firestore, and Cloud Run
- [Open Finances](https://finances.juanvera.dev/)

### Encarga
**Complete e-commerce solution**
- [Live Demo](https://encargarpedido.web.app/)
- Create your shop
- Let your clients order
- Receive automatic messages

## 🏗️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Deployment**: GitHub Pages with GitHub Actions
- **Image Optimization**: Next.js Image component
- **Static Generation**: Full SSG for optimal performance

## 🚀 Getting Started

### Prerequisites

- The Node.js version in `.nvmrc`, with npm

### Installation & Development

```bash
# Clone the repository
git clone https://github.com/juanfrvera/juanfrvera.github.io.git
cd juanfrvera.github.io

# Install and switch to the pinned Node.js version with nvm
nvm install

# Install dependencies
npm ci

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

Next.js supports ESLint 10, and three plugins in `eslint-config-next` still declare older ESLint peer ranges. `package.json` overrides ESLint for those plugin versions. Recheck the overrides when upgrading the preset. [Next.js ESLint compatibility](https://nextjs.org/docs/app/api-reference/config/eslint#setup-eslint)

### Building for Production

```bash
# Build static site
npm run build

# Preview the static export locally with Python 3
python3 -m http.server 4173 --bind 127.0.0.1 --directory out
```

The build writes static files to `out`. Open [http://127.0.0.1:4173](http://127.0.0.1:4173) to preview them.

## 📁 Project Structure

```
├── .github/
│   └── workflows/
│       └── nextjs.yml          # GitHub Actions deployment
├── public/
│   ├── mountains-cut.jpg       # Hero background image
│   ├── finances-dashboard.webp # Finances dashboard with sample data
│   ├── finances-sign-in.webp   # Finances passkey sign-in screen
│   └── encarga.webp           # Encarga project screenshot
├── src/
│   └── app/
│       ├── layout.tsx         # Root layout with SEO metadata
│       ├── page.tsx          # Main portfolio page
│       └── globals.css       # Global styles
├── next.config.ts            # Next.js configuration (static export)
└── package.json             # Dependencies and scripts
```

## 🎨 Key Features

- **Dynamic Experience Calculation**: Years of experience automatically calculated from 2020
- **Responsive Design**: Optimized for all devices
- **SEO Optimized**: Comprehensive meta tags and Open Graph support
- **Performance First**: Static generation for lightning-fast loading
- **Professional Minimalism**: Clean design focusing on content
- **Accessibility**: Built with web accessibility best practices

## 🚀 Deployment

This portfolio is automatically deployed to GitHub Pages using GitHub Actions. The workflow:

1. Triggers on pushes to `master` or `main` branch
2. Builds the Next.js application
3. Generates static files
4. Deploys to GitHub Pages

### Manual Deployment

```bash
# Build and deploy
npm run build
# Upload the 'out' directory to your hosting provider
```

## 🔧 Customization

### Updating Projects
Edit `src/app/page.tsx` to modify the projects section:
- Add new projects in the projects grid
- Update project descriptions, links, and images
- Customize the layout and styling

### Styling
Uses Tailwind CSS for styling. Key customization points:
- Colors and typography in `src/app/globals.css`
- Component styling in `src/app/page.tsx`
- Tailwind configuration in `tailwind.config.ts`

### Content Updates
- **Hero Section**: Update title, description in `src/app/page.tsx`
- **SEO Metadata**: Modify `src/app/layout.tsx`
- **Images**: Replace files in `public/` directory

## � Performance

- **Lighthouse Score**: 100/100 (Performance, Accessibility, Best Practices, SEO)
- **Static Generation**: Pre-rendered at build time
- **Image Optimization**: Next.js Image component with WebP support
- **Minimal JavaScript**: Only essential client-side code

## 🤝 Connect

- **Portfolio**: [https://juanvera.dev](https://juanvera.dev)
- **LinkedIn**: [https://www.linkedin.com/in/juan-vera/](https://www.linkedin.com/in/juan-vera/)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

**Previously built with Nuxt.js, migrated to Next.js for better performance and deployment flexibility.**
