# Neyveli Sri Krishna Travels, Transports, Packers & Movers

Multi-page React, TypeScript, Vite, and Tailwind CSS web application built with a Premium Claymorphism design system and existing SKT media assets.

## Pages & Routes

- `/` — Responsive centered Intro Video experience (`Assets/SKT_Intro.mp4`) with Skip Intro and reduced-motion support
- `/home` — Hero Business Board, Company Introduction, Services overview, Why Choose Us, and WhatsApp CTA
- `/travels` — Travel Services (AC/Non-AC tourist vehicles, one-way drop taxi, acting driver, vehicle hire) and fleet gallery
- `/transport` — Goods Transportation Services (open vehicles, container vehicles, vehicle hiring) and fleet gallery
- `/packers-movers` — Packers & Movers operations, packing & container loading gallery, and move enquiry guide
- `/proprietor` — Proprietor profile (`S. Krishnamoorthy`) and Association Members gallery (`Bharath Lorry Owners & Agents Welfare Association – Tamil Nadu`)
- `/contact` — Direct contact details and Zod-validated enquiry form opening WhatsApp

## Development Commands

```bash
npm install
npm run dev
npm run build
npm run lint
npm run preview
```

## Asset Mapping

All original assets reside untouched inside `Assets/` and are mapped via `src/config/assetConfig.ts` using the `@assets` Vite alias.
