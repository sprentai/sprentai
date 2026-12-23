# SprentAI corporate website

React + Vite company site for a software development and AI training practice.

The information architecture follows a Japanese corporate reference layout (hero, strengths, numbers, business, cases, domains, services, news, insights, contact), with original branding and original copy.

## Setup

```bash
npm install
npm run dev
```

## Replace before launch

Edit `src/data/site.js`:

- company name
- address
- phone
- email
- social profile URLs in `socialLinks` (`href` only)

Then connect the contact and download forms to a real inbox or backend.

## Scripts

- `npm run dev` — local development
- `npm run build` — production build
- `npm run preview` — preview the production build
