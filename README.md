# Reid Feng — Personal Website (`reidbean.im`)

Minimalist bilingual (`中文` / `English`) three-page personal website in a **35mm Cinestill Sea-Mist Light Blue** aesthetic.

## Three Separate Pages (Chinese & English)

- **个人介绍 / About**: `/zh` & `/en` (default `/` renders Chinese About)
- **个人简历 / Resume**: `/zh/resume` & `/en/resume`
- **实践项目 / Projects**: `/zh/projects` & `/en/projects`

## Editing Content

All copy for both Chinese and English versions lives in a single file: `data/portfolio.ts`.

## Local Preview & Build

```bash
npm run dev -- -p 3100
# or production mode:
npm run build && npx next start -p 3100
```
