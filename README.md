# First Run Printing website

A 3-file static site (`index.html`, `styles.css`, `script.js`) plus `assets/favicon.svg` — built to run free on GitHub Pages, no server required.

## 1. Put it on GitHub Pages

1. Create a new GitHub repo (e.g. `first-run-printing`).
2. Upload these files to the repo root: `index.html`, `styles.css`, `script.js`, and the `assets/` folder.
3. In the repo, go to **Settings → Pages**.
4. Under "Build and deployment," set **Source** to "Deploy from a branch," branch `main`, folder `/ (root)`. Save.
5. GitHub gives you a URL like `https://yourusername.github.io/first-run-printing/`. It can take a minute or two to go live.
6. Optional: to use a custom domain like `firstrunprinting.com`, add a `CNAME` file with just that domain name in it, and point your domain's DNS at GitHub Pages (GitHub's docs walk through the exact records).

## 2. Connect the quote form so it emails/notifies you (Formspree)

The site has no backend, so form notifications go through **Formspree** (a free service that turns a plain HTML form into an email).

1. Go to [formspree.io](https://formspree.io) and create a free account with `Ranchoendeavors@gmail.com`.
2. Create a new form. Formspree gives you an endpoint that looks like `https://formspree.io/f/abcd1234`.
3. Open `index.html`, find this line:
   ```html
   <form id="quoteForm" class="quote-form" action="https://formspree.io/f/YOUR_FORM_ID" method="POST" novalidate>
   ```
4. Replace `YOUR_FORM_ID` with your real form ID from step 2.
5. Save, commit, and push. Submit a test quote request from the live site to confirm you get the email.

**What you'll get:** every submission arrives as an email to `Ranchoendeavors@gmail.com` (which will trigger a normal phone notification through your Mail app, same as any other email) with the customer's name, product, quantity, materials choice, notes, and any artwork file they attached. You reply directly to that email thread with the proof.

**Free plan limits:** 50 submissions/month, which is plenty to start. If a customer's artwork file is large, Formspree's free plan may reject it — in that case they'll see the note in the form asking them to email the file directly, and the `mailto:` link below the form is always there as a backup.

**If you'd rather not use Formspree at all:** you can delete the whole `<form>` from `index.html` and replace it with a single "Email us" button using `mailto:Ranchoendeavors@gmail.com`, but you'll lose the instant push-style notification and the auto-formatted request.

## 3. Edit your products and pricing

Open `script.js` and look at the `PRODUCTS` array at the top. Each product has:
- `name`, `blurb`, `minQty` (shown as the "As few as N" badge)
- `sizes`, each with a `label` and a `tiers` list of `{ qty, price }`

**The prices in there right now are placeholders** — round numbers I picked to look lower than typical big-minimum print shops, not real costs. Before you go live, swap them for your real numbers once you know what your print partner charges you per size/quantity, plus your margin. The per-piece price and "Save X%" badges recalculate automatically from whatever `price` and `qty` you enter.

## 4. A few intentional choices worth knowing about

- **The site doesn't name your print partner anywhere** — it just says "print partner network." That keeps your sourcing private and avoids implying any affiliation with them.
- **There's no live checkout/payment.** Given prices depend on your actual per-order cost, the flow is "request a quote → you send a proof + firm price by email → customer approves and pays." If you later want a Stripe "pay after approval" link (like your popcorn site), that's a straightforward add.
- **Quantities/pricing shown are estimates**, and the form and copy say so — this protects you if your actual sourced cost comes in different from the placeholder table.
