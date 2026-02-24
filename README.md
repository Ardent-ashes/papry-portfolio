# 🌸 Papry Rahman — Portfolio

A soothing blush & cream portfolio built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**. No database, no backend — just beautiful static pages!

---

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Run development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for production
```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
papry-portfolio/
├── app/
│   ├── globals.css        ← All CSS variables & base styles
│   ├── layout.tsx         ← Root layout (fonts, metadata)
│   └── page.tsx           ← Main page (assembles all sections)
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── FadeIn.tsx         ← Reusable scroll animation
│   ├── SectionHeader.tsx  ← Reusable section titles
│   └── sections/
│       ├── Hero.tsx
│       ├── About.tsx
│       ├── Education.tsx
│       ├── Skills.tsx
│       ├── Projects.tsx
│       ├── Experience.tsx
│       ├── Achievements.tsx
│       ├── Personal.tsx
│       └── Contact.tsx
└── public/                ← Put your images here!
```

---

## 🖼️ Adding Your Photo

1. Put your photo in `/public/papry.jpg` (or any name)
2. Open `components/sections/Hero.tsx`
3. Find the comment `/* TO ADD YOUR PHOTO */`
4. Replace the placeholder div with:

```tsx
import Image from 'next/image'

<Image
  src="/papry.jpg"
  alt="Papry Rahman"
  width={280}
  height={320}
  style={{
    borderRadius: '50% 40% 50% 40% / 45% 50% 45% 50%',
    objectFit: 'cover',
    width: '280px',
    height: '320px',
  }}
/>
```

---

## 🖼️ Adding Project Images

1. Put screenshots in `/public/projects/` (e.g. `kitchen-mate.png`)
2. Open `components/sections/Projects.tsx`
3. Find the comment `/* PROJECT IMAGE */` in each card
4. Replace the placeholder with:

```tsx
import Image from 'next/image'

<Image
  src="/projects/kitchen-mate.png"
  alt="Kitchen Mate"
  width={400}
  height={180}
  style={{ width: '100%', height: '180px', objectFit: 'cover' }}
/>
```

---

## 🔗 Updating Your Links

Search for `// 🔁 Replace` comments in:
- `components/sections/Projects.tsx` — GitHub links for each project
- `components/sections/Personal.tsx` — GitHub, LinkedIn, Codeforces, LeetCode, HackerRank
- `components/sections/Contact.tsx` — Social links

---

## ✏️ Personalizing Content

| What to change | Where |
|---|---|
| Your photo | `components/sections/Hero.tsx` |
| Your bio text | `components/sections/About.tsx` |
| Your quote | Add to `components/sections/About.tsx` |
| Club name & details | `components/sections/Personal.tsx` → `extras` array |
| Volunteer work | `components/sections/Personal.tsx` → `extras` array |
| Project links | `components/sections/Projects.tsx` → `projects` array |
| Social links | `components/sections/Personal.tsx` + `Contact.tsx` |

---

## 🚢 Deploying to Vercel (Free!)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project" → Import your GitHub repo
4. Click Deploy — done! 🎉

Your site will be live at `https://your-repo-name.vercel.app`

---

## 🎨 Changing Colors

All colors are in `app/globals.css` under `:root`:

```css
:root {
  --cream: #fdf6f0;       /* page background */
  --blush: #f2c4c4;       /* medium pink */
  --blush-light: #fce8e8; /* light pink background */
  --blush-deep: #e8a0a0;  /* deeper pink */
  --rose: #d4737a;        /* accent color */
  --brown: #7a4f4f;       /* heading color */
  ...
}
```

---

Made with 💕 and lots of tea 🍵
