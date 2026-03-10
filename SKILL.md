# Premium Aesthetic Clinic Website

A modern, high-performance, and SEO-optimized web application for aesthetic clinics. Features a luxury design language inspired by Beverly Hills standards, multi-language support (TR/EN), dynamic treatment pages, and a professional blog system. Built with Next.js 15, TypeScript, and Framer Motion for a seamless user experience.

## Files

| File | Description |
|------|-------------|
| `app/layout.tsx` | Root layout with font configuration, metadata, and global providers (Language, Header, Footer). |
| `context/LanguageContext.tsx` | Context provider for multi-language support (TR/EN) using a custom translation hook. |
| `lib/translations.ts` | Centralized dictionary for all UI text and blog content in multiple languages. |
| `lib/data.ts` | Structured data for treatments, including titles, descriptions, and high-quality images. |
| `app/tedaviler/[slug]/page.tsx` | Dynamic route for treatment details with server-side metadata generation. |
| `components/Header.tsx` | Responsive navigation with language switcher and scroll-aware styling. |
| `app/iletisim/ContactClient.tsx` | Interactive contact page with form validation and Google Maps integration. |

## Setup

1. Run `npm install` to install all dependencies.
2. Configure environment variables in `.env` (copy from `.env.example`):
   - `NEXT_PUBLIC_GEMINI_API_KEY`: Required if using AI-powered features.
3. Run `npm run dev` to start the development server on port 3000.
4. For production, run `npm run build` followed by `npm start`.

## Important Notes

- **Multi-language Architecture** — Uses a custom `LanguageContext` to handle translations without the overhead of heavy i18n libraries, ensuring fast Time to Interactive (TTI).
- **Performance First** — Implements Next.js Image optimization and font-swapping for high Core Web Vitals scores.
- **Premium UI/UX** — Leverages Framer Motion for sophisticated entrance animations and interactive elements (e.g., before/after sliders).
- **SEO Optimized** — Includes comprehensive metadata, OpenGraph tags, and canonical URL handling for better search engine visibility.
- **Type Safety** — Fully typed with TypeScript, including treatment data and translation keys.

## Customization

- **Add Languages** — Extend the `translations` object in `lib/translations.ts` with new language codes (e.g., `DE`, `FR`).
- **Update Treatments** — Modify `lib/data.ts` to add or remove clinical services; the UI will update automatically.
- **Change Branding** — Update the color palette in `app/globals.css` and the font variables in `app/layout.tsx`.
- **AI Integration** — Use the pre-installed `@google/genai` to add features like an AI treatment assistant or smart FAQ.
