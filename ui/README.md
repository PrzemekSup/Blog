# Blog UI

Czysty React + Vite aplikacja dla bloga.

## Uruchomienie

```bash
npm install
npm run dev
```

Aplikacja będzie dostępna pod adresem `http://localhost:5173`

## Build

```bash
npm run build
npm run preview
```

## Stack Technologiczny

- React 18
- Vite
- TypeScript
- React Router
- Tailwind CSS 4
- Lucide React (ikony)
- Geist Font (Google Fonts)

## Struktura Projektu

```
src/
├── components/       # Komponenty głównej strony
│   ├── Navigation.tsx
│   ├── HeroSection.tsx
│   ├── WelcomeSection.tsx
│   ├── PostsSection.tsx
│   ├── AppsSection.tsx
│   ├── Footer.tsx
│   ├── post/        # Komponenty dla szczegółów postów
│   │   ├── PostLayout.tsx
│   │   ├── PostHeader.tsx
│   │   ├── PostText.tsx
│   │   ├── PostImage.tsx
│   │   ├── CodeBlock.tsx
│   │   ├── Callout.tsx
│   │   ├── TableOfContents.tsx
│   │   └── Divider.tsx
│   └── ui/          # Komponenty UI
│       └── Badge.tsx
├── pages/           # Strony aplikacji
│   ├── Home.tsx
│   └── ProblemDecomposition.tsx
├── lib/
│   └── utils.ts     # Narzędzia (cn function)
├── App.tsx          # Routing
├── main.tsx         # Punkt wejścia
└── index.css        # Style globalne
```
