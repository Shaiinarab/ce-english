# CE English

**English Self-Learning Roadmap for Computer Engineering Students**

A Persian-first, mobile-friendly static learning companion for practical English used in programming, documentation, debugging, Git/GitHub, collaboration and technical interviews. Designed for Zand Institute of Higher Education, Shiraz.

**Live site:** https://shaiinarab.github.io/ce-english/

## Features

- Eight-week roadmap with daily tasks, vocabulary, four language skills and mini-projects.
- Onboarding for self-reported level and available study time.
- Daily 90-minute study structure and focus timer.
- Searchable technical vocabulary and practical writing tasks.
- Local progress dashboard, weekly completion and JSON backup/export.
- RTL Persian interface, responsive layout and light/dark theme.

## Local development

Requires Node.js 22+ and npm.

```bash
npm install
npm run dev
```

Production build:

```bash
npm run typecheck
npm run build
npm run preview
```

Vite uses the GitHub Pages project base `/ce-english/`. Keep this base path unless hosting changes.

## Curriculum content

- `src/data/weeks.json`: weekly outcomes, technical topics, four-skill tasks, vocabulary and daily plan.
- Add vocabulary to each week's `vocab` array; the vocabulary library is generated from that data.
- Prefer authentic documentation, reproducible tasks and student-created artifacts over grammar worksheets without technical context.

## Deployment

The workflow at `.github/workflows/deploy.yml` builds on pushes to `main` and deploys `dist/` using GitHub Pages artifacts.

1. Open repository Settings → Pages.
2. Set Build and deployment → Source to **GitHub Actions**.
3. Push to `main` or run the workflow manually.
4. Confirm the build and deploy jobs pass in Actions.
5. Visit https://shaiinarab.github.io/ce-english/.

## Learning model

Eight weeks is a scaffold, not a guarantee of proficiency. Learners with 30 minutes per day should complete one skill task and a short vocabulary review, spreading each weekly unit across two weeks. At 60–120 minutes, follow the suggested daily rotation and complete the weekly artifact.

## Privacy and limitations

Learner progress is stored in browser `localStorage`; no account or backend is used. Clearing browser data removes local progress, so export a JSON backup periodically. The onboarding level is self-reported, not a validated placement test. Listening tasks use learner-selected free videos; no copyrighted media is bundled. HTMX 4.0.0 is pinned as a dependency for future progressive enhancement; current interactions use native browser APIs to keep GitHub Pages independent of a server.

## فارسی: شروع سریع

۱. سطح فعلی و زمان روزانه‌تان را انتخاب کنید. ۲. از هفته اول نقشه راه شروع کنید. ۳. فعالیت‌ها را علامت بزنید؛ پیشرفت روی همین مرورگر ذخیره می‌شود. ۴. در پایان هر هفته خروجی کوچک خود را در GitHub منتشر کنید. اگر فقط روزی ۳۰ دقیقه وقت دارید، هر هفته را طی دو هفته انجام دهید. برای نگهداری پیشرفت، از داشبورد فایل JSON پشتیبان بگیرید.

## License

MIT. See [LICENSE](LICENSE).
