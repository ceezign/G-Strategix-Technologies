<div align="center">

<img src="public/logo/g-mark-color.svg" alt="G-Strategix logo" width="96" />

# G-Strategix

**Greatness, Engineered.**

The official website of **Greatness Strategix Tech (G-Strategix)**, a technology solutions company in Lagos, Nigeria bringing IT support, digital development, security and technology supplies together through one coordinated partner.

[Live site](https://YOUR-DOMAIN-HERE) &nbsp;|&nbsp; [Setup guide](docs/SETUP.md)

![Next.js](https://img.shields.io/badge/Next.js-App%20Router-black?logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-06B6D4?logo=tailwindcss&logoColor=white)
![Deploy](https://img.shields.io/badge/Deployed%20on-Vercel-black?logo=vercel)

</div>

---

## Preview

| Home | Projects |
|---|---|
| ![Home page](docs/screenshots/home.png) | ![Projects page](docs/screenshots/projects.png) |

| Tech Health Check | Mobile |
|---|---|
| ![Tech Health Check](docs/screenshots/health-check.png) | ![Mobile view](docs/screenshots/mobile.png) |

## About

G-Strategix is organised into five divisions, each with its own page:

| Division | Focus | Availability |
|---|---|---|
| **G-IT** | IT support, networking, infrastructure and maintenance | Available |
| **G-Digital** | Websites, web applications, custom software and automation | Available |
| **G-Secure** | CCTV, access control and security solutions | Available |
| **G-Supply** | Laptops, computers, accessories and repairs | On enquiry |
| **G-Power** | Solar, inverter and backup power through qualified partners | On enquiry |

The site is designed to turn visitors into conversations: clear service pages, honest project showcases, a free self-check tool and enquiry forms that reach the team by email or WhatsApp.

## Features

- **Five division pages** with their own content, process and call to action, driven by data files
- **Projects page** in five sections (G-Digital, G-IT, G-Secure, G-Supply, G-Power) with live demos and screenshot support
- **Tech Health Check**: an 8-question self-assessment with an indicative score, category breakdown and a prefilled WhatsApp message. It runs in the browser and stores nothing
- **Enquiry and partner forms** with validation, Nigerian phone number checks and accessible error messages
- **Email delivery** of every enquiry through Resend, as a branded email with the visitor's address as the reply-to
- **WhatsApp integration** on every page, with a fallback so no enquiry is lost if email is not configured
- **Spam protection**: hidden honeypot field, minimum fill time and per-IP rate limiting
- **SEO**: page metadata, Open Graph image, sitemap, robots file and structured data
- **Accessibility**: skip link, keyboard navigation, visible focus, labelled forms, reduced-motion support
- **Security headers** and no database, which keeps the attack surface small
- **Fully responsive**, from small phones to wide desktops

## Tech stack

| Area | Tools |
|---|---|
| Framework | Next.js (App Router), React 19 |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS |
| Motion and icons | Framer Motion, Lucide |
| Validation | Zod |
| Email | Resend |
| Hosting | Vercel |

## Getting started

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
git clone https://github.com/ceezign/G-Strategix-Technologies.git
cd YOUR-REPO
npm install
cp .env.example .env.local      # then fill in your values
npm run dev                     # http://localhost:3000
```

To see the real, fast production version:

```bash
npm run build
npm run start
```

## Environment variables

Copy `.env.example` to `.env.local`. Nothing in `.env.local` is committed.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | The public address of the site (SEO, sitemap, share image) |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp number in international format, no plus sign |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public email shown on the site (hidden when empty) |
| `RESEND_API_KEY` | Resend API key, enables email delivery of the forms |
| `CONTACT_FROM_EMAIL` | Sender, for example `G-Strategix Website <onboarding@resend.dev>` |
| `CONTACT_TO_EMAIL` | The inbox that receives enquiries |

If the email settings are empty, the forms say so honestly and offer WhatsApp with the visitor's details filled in.

## Editing content

All content lives in `data/`, so most changes need no component edits.

| To change | Edit |
|---|---|
| Company details, phone numbers, social links | `data/site.ts` |
| Divisions, services, page copy | `data/services.ts` |
| Projects and typical work, screenshots, demo links | `data/projects.ts` |
| FAQ, values, "why us" | `data/faq.ts`, `data/content.ts` |
| Health Check questions | `data/quiz.ts` |
| Guides and articles | `data/resources.ts` |
| Colours | `tailwind.config.ts` |

Full instructions, including adding project screenshots, are in the [setup guide](docs/SETUP.md).

## Project structure

```
app/            Routes: pages, form API, sitemap, robots, share image
components/     layout, sections, forms, quiz and ui components
data/           All editable content
lib/            Helpers: validation, email, WhatsApp links, SEO
public/logo/    Logo files
docs/           Setup guide and screenshots
```

## Deployment

The site deploys to [Vercel](https://vercel.com) from this repository. Add the environment variables above in the Vercel project settings, then redeploy. The setup guide has the step-by-step instructions, including connecting a custom domain.

## Content principles

The site only states what is true. It does not publish prices, and it does not use invented clients, testimonials or statistics. Projects are real, and "typical work" cards describe the kind of work handled without naming clients.

🔗 Project live on Railway: [B2B Sales Platform]()

## 👨‍💻 Author

Atunde Toheeb Ayomide (Jiggy)  
📍 Lagos, Nigeria  
📧 [atundetoheeb1@gmail.com](mailto:atundetoheeb1@gmail.com)  
🔗 [GitHub](https://github.com/ceezign) | [LinkedIn](https://www.linkedin.com/in/atunde-toheeb-551826313)
💼 [Website](https://atunde-portfolio-web.vercel.app/)
---

## 📄 License

MIT — free to use, modify, and share.
