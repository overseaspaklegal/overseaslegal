# Overseas Legal — React website

A simple React + Vite project with a single-page legal services website and reusable components.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## WhatsApp

Copy `.env.example` to `.env` and set `VITE_WHATSAPP_NUMBER` to the business WhatsApp number in international format (digits only, including country code).

## Callback form email

The form posts enquiries to `netgear057@gmail.com` through FormSubmit's AJAX endpoint. On first use, FormSubmit may send an activation email to that inbox; approve it to start receiving submissions. No PHP or private email credentials are used in the browser.
