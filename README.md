# Setup guide

Static site (HTML, CSS, JavaScript). No build step. Deploy by dragging this folder (or the .zip) to Vercel, Netlify or Cloudflare Pages.

## Everything you configure lives in `config.js`
| Setting | What it does |
|---|---|
| `formEndpoint` | Formspree URL. All forms, bookings and orders arrive in your Formspree inbox (forward to Gmail, Slack, HubSpot, Google Sheets or Zapier from Formspree > Integrations). |
| `whatsapp` | International format, digits only. Powers the floating WhatsApp button and every WhatsApp link. |
| `calendly` | Optional. Paste a Calendly link to replace the built-in scheduler. |
| `products`, `payLinks` | Prices and names of the three boxes. Paste a Flutterwave, Stripe or PayPal link per product to send customers to payment after they order. |

## Images
All photos are in `img/`. Replace a file with another image of the same name to change it. For link previews, set `og:image` in `index.html` to the full URL of `img/og.jpg` once your domain is live.

## Before sending to a client
Replace placeholder names, prices and testimonials. Contact details in the footer are fictional.
