# Rashma — Piercings & Jewelry

Website for Rashma (@rashma_piercings · @rashma_jewelry): piercing work, prices and online booking, plus the jewelry shop with bag, checkout and WhatsApp confirmations. English / Arabic.

- **Edit prices, services, products, hours, delivery rates and payment details:** `js/config.js`
- **Edit Arabic interface text:** `js/i18n.js`
- **Preview locally on Windows:** `powershell -ExecutionPolicy Bypass -File serve.ps1`, then open http://localhost:8080

Bookings and orders are sent to Rashma on WhatsApp. Card payments are sent as a payment link on WhatsApp until a gateway (e.g. Paymob) is connected in `js/config.js`.
