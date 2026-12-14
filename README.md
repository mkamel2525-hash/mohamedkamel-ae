# mohamedkamel.ae: digital product store

A static, bilingual (English/Arabic) storefront hosted on GitHub Pages. Payments run through Stripe Payment Links.

## Files
- `products.js`: **the only file you need to edit.** Product names, descriptions, prices (AED) and Stripe links.
- `index.html`, `styles.css`, `app.js`: page, design and language switching.
- `thanks.html`: page buyers land on after paying.

## Connect Stripe
1. In the Stripe Dashboard, add each product with an AED price. Go to **Payment Links** and create a link per product (and one for the bundle).
2. Under the link's **After payment** setting, choose "Don't show confirmation page" and redirect to `https://mohamedkamel.ae/thanks.html`.
3. To deliver files, attach the download link in the product's receipt or confirmation message. You can also use a delivery service such as SendOwl.
4. Paste each link into `stripeLink` in `products.js`. Until a link is set, its Buy button shows a "checkout opens soon" message.

## Publish
In the repo settings, open **Pages** and select this branch, root folder. The `CNAME` file already points to `mohamedkamel.ae`.
