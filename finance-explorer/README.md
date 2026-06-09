# 💸 Finance Explorer

A personal finance management app built with **React + TypeScript + Tailwind CSS + Recharts**, featuring a stunning **Glassmorphism UI** with animated background blobs.

![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38BDF8?style=flat-square&logo=tailwindcss)
![Recharts](https://img.shields.io/badge/Recharts-2-8884d8?style=flat-square)

---

## ✨ Features

| Category | Features |
|----------|----------|
| **Core** | Add / Edit / Delete transactions, Local Storage persistence |
| **Summary** | Income, Expenses, Savings & Count cards |
| **Charts** | Doughnut (expense breakdown) + Bar chart (monthly) |
| **Analytics** | Monthly table with income / expense / savings per month |
| **Advanced** | Search, Filter (All / Income / Expense), Sort by date / amount / name |
| **Premium** | CSV Export, Dark / Light mode toggle, Toast notifications, Edit modal |
| **Design** | Glassmorphism UI, Animated background blobs, Fully responsive |

---

## 📁 Project Structure

```
finance-explorer/
├── public/
├── src/
│   ├── components/
│   │   ├── AddTransaction.tsx   ← Add form
│   │   ├── Charts.tsx           ← Recharts pie + bar
│   │   ├── EditModal.tsx        ← Edit transaction modal
│   │   ├── SummaryCards.tsx     ← Income / expense / savings / count
│   │   ├── Toast.tsx            ← Toast notifications
│   │   └── TransactionList.tsx  ← Searchable, sortable list
│   ├── hooks/
│   │   ├── useTransactions.ts   ← CRUD + localStorage
│   │   └── useTheme.ts          ← Dark/light toggle
│   ├── types/
│   │   └── index.ts             ← TypeScript types
│   ├── utils/
│   │   └── index.ts             ← Formatters, CSV export, chart helpers
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── tailwind.config.js
├── vite.config.ts
├── tsconfig.json
└── package.json
```

---

## 🚀 Run Locally (VS Code)

### Prerequisites
- **Node.js** v18+ — download from [nodejs.org](https://nodejs.org)
- **VS Code** with the **ESLint** extension (optional but recommended)

### Step 1 — Install dependencies
Open terminal in VS Code (`Ctrl+`` `) and run:
```bash
npm install
```

### Step 2 — Start dev server
```bash
npm run dev
```
Opens at **http://localhost:5173** with hot reload.

### Step 3 — Build for production
```bash
npm run build
```
Output goes to `dist/` folder.

---

## 📤 Push to GitHub

### First time
```bash
# Initialize git
git init

# Stage all files
git add .

# First commit
git commit -m "🚀 Initial commit — Finance Explorer"

# Create repo on GitHub → github.com → New repository
# Name: finance-explorer | Public | No README

# Link and push
git remote add origin https://github.com/YOUR_USERNAME/finance-explorer.git
git branch -M main
git push -u origin main
```

### Every time you make changes
```bash
git add .
git commit -m "✨ your change description"
git push
```

---

## 🌐 Deploy to GitHub Pages

The `vite.config.ts` is already set up with `base: '/finance-explorer/'` for GitHub Pages.

### Setup GitHub Actions (auto deploy on push)

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm install
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v4
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

Then in GitHub repo → **Settings → Pages → Source: gh-pages branch**.

Your app will be live at:
```
https://YOUR_USERNAME.github.io/finance-explorer/
```

---

## 🛠️ Customization

### Add a new category
In `src/utils/index.ts`:
```ts
export const CAT_EMOJI = {
  ...
  Freelance: '💻',   // add here
};
export const CAT_COLOR = {
  ...
  Freelance: '#22d3ee',
};
export const CATEGORIES = [
  ...
  'Freelance',       // and here
];
```
Then add `'Freelance'` to the `Category` union type in `src/types/index.ts`.

### Change theme colors
Edit `src/index.css` blob colors:
```css
:root {
  --blob-1: #7c3aed;  /* purple  */
  --blob-2: #2563eb;  /* blue    */
  --blob-3: #db2777;  /* pink    */
  --blob-4: #0891b2;  /* cyan    */
}
```

---

## 🧰 Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| React | 18 | UI framework |
| TypeScript | 5 | Type safety |
| Tailwind CSS | 3 | Utility-first styling |
| Recharts | 2 | Charts (pie + bar) |
| Lucide React | latest | Icons |
| Vite | 5 | Build tool & dev server |

---

## 👩‍💻 Built by

**Harshitha** — B.Tech AI & Data Science  
[GitHub](https://github.com/YOUR_USERNAME) · [LinkedIn](https://linkedin.com/in/YOUR_PROFILE)
