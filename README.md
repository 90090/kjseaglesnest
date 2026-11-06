# KJ's Eagles Nest Learning Center

Astro 7 + Tailwind v4 + React islands (forms only) + EmailJS.

## Setup
    npm install
    cp .env.example .env   # add EmailJS keys
    npm run dev

## Where to edit
- Business info (address, phone, hours, license #, bus schools): src/data/site.ts
- Monthly themes: src/content/themes/YYYY-MM-name.md
- Staff: src/content/staff/*.md (photos go in src/assets/staff/)
- FAQs: src/content/faqs.json
- Testimonials: src/content/testimonials.json
- Enrollment packet: public/documents/enrollment-packet.pdf
- Domain: astro.config.mjs `site` and public/robots.txt

## EmailJS template variables
- Tour: {{from_name}} {{reply_to}} {{submitted_at}}
- Contact: {{from_name}} {{reply_to}} {{phone}} {{program}} {{message}} {{submitted_at}}
Set "Reply To" to {{reply_to}} in both templates.

## Deploy
`npm run build` outputs a static site to dist/ (works on DreamHost or any static host).
