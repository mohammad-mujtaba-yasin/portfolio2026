# Mohammad Mujtaba Yasin — Portfolio

Personal developer portfolio for **Mohammad Mujtaba Yasin** (B.Tech Computer Science & Engineering student at M.G.M's Jawaharlal Nehru College of Engineering, Aurangabad).

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 6
- **Icons:** Lucide React
- **Styling:** Custom CSS design tokens (`src/styles/tokens.css`, `src/styles/global.css`)

## Project Structure

```text
├── public/
│   └── images/
│       └── profile-portrait.jpg
├── src/
│   ├── components/
│   │   ├── AboutSection.tsx
│   │   ├── CapabilitiesSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── CredentialsShelfSection.tsx
│   │   ├── Hero.tsx
│   │   ├── Navbar.tsx
│   │   ├── PlaySection.tsx
│   │   └── ProjectsSection.tsx
│   ├── data/
│   │   └── portfolio.ts
│   ├── hooks/
│   │   └── useActiveSection.ts
│   ├── styles/
│   │   ├── global.css
│   │   └── tokens.css
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
└── vite.config.ts
```

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```
