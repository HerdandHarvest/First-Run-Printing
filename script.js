/* =========================================================
   FIRST RUN PRINTING — product data
   EDIT THIS to change products, sizes, and pricing tiers.
   Prices below are placeholder starting points — replace
   with your real numbers once you know your actual per-unit
   cost from your print partner plus your margin.
   ========================================================= */
const PRODUCTS = [
  {
    id: "pouch",
    name: "Stand-Up Pouches",
    blurb: "Resealable, food-safe stand-up pouches, printed full color. Great for popcorn, coffee, spices, and dry goods.",
    minQty: 5,
    sizes: [
      {
        label: "5\" x 6\"",
        tiers: [
          { qty: 5, price: 14 },
          { qty: 15, price: 32 },
          { qty: 25, price: 48 },
          { qty: 50, price: 79 },
          { qty: 100, price: 135 },
          { qty: 250, price: 279 },
        ],
      },
      {
        label: "7.75\" x 10\"",
        tiers: [
          { qty: 5, price: 19 },
          { qty: 15, price: 44 },
          { qty: 25, price: 66 },
          { qty: 50, price: 109 },
          { qty: 100, price: 186 },
          { qty: 250, price: 385 },
        ],
      },
    ],
  },
  {
    id: "roll-labels",
    name: "Roll Labels",
    blurb: "Full-color roll labels for bottles, jars, and packaging that runs through an applicator or is applied by hand.",
    minQty: 10,
    sizes: [
      {
        label: "2\" x 3\"",
        tiers: [
          { qty: 10, price: 12 },
          { qty: 25, price: 22 },
          { qty: 50, price: 35 },
          { qty: 100, price: 58 },
          { qty: 250, price: 118 },
          { qty: 500, price: 199 },
        ],
      },
      {
        label: "3\" x 4\"",
        tiers: [
          { qty: 10, price: 15 },
          { qty: 25, price: 28 },
          { qty: 50, price: 45 },
          { qty: 100, price: 74 },
          { qty: 250, price: 149 },
          { qty: 500, price: 249 },
        ],
      },
    ],
  },
  {
    id: "sheet-labels",
    name: "Sheet / Kiss-Cut Labels",
    blurb: "Individually kiss-cut labels and stickers, peel-and-stick, sold per sheet or per piece.",
    minQty: 10,
    sizes: [
      {
        label: "3\" x 3\"",
        tiers: [
          { qty: 10, price: 10 },
          { qty: 25, price: 18 },
          { qty: 50, price: 29 },
          { qty: 100, price: 48 },
          { qty: 250, price: 98 },
          { qty: 500, price: 165 },
        ],
      },
      {
        label: "4\" x 4\"",
        tiers: [
          { qty: 10, price: 13 },
          { qty: 25, price: 24 },
          { qty: 50, price: 38 },
          { qty: 100, price: 63 },
          { qty: 250, price: 128 },
          { qty: 500, price: 215 },
        ],
      },
    ],
  },
];

/* =========================================================
   RENDER PRODUCT CARDS
   ========================================================= */
const productList = document.getElementById("productList");

function money(n) {
  return "$" + n.toFixed(n % 1 === 0 ? 0 : 2);
}

function savePct(basePricePerUnit, tierPricePerUnit) {
  const pct = Math.round((1 - tierPricePerUnit / basePricePerUnit) * 100);
  return pct > 0 ? pct : 0;
}

PRODUCTS.forEach((product, pIndex) => {
  const card = document.createElement("article");
  card.className = "product-card";
  card.dataset.productId = product.id;

  card.innerHTML = `
    <div class="product-head" role="button" tabindex="0" aria-expanded="false">
      <div class="product-head-text">
        <h3>${product.name}</h3>
        <p>${product.blurb}</p>
      </div>
      <span class="product-min">As few as ${product.minQty}</span>
      <span class="product-toggle" aria-hidden="true">+</span>
    </div>
    <div class="product-body">
      <div class="product-body-inner">
        <p class="selector-label">Select a size</p>
        <div class="pill-row size-row"></div>

        <p class="selector-label">Select a quantity</p>
        <table class="qty-table">
          <thead>
            <tr><th>Qty</th><th>Price</th><th>Per piece</th><th></th></tr>
          </thead>
          <tbody class="qty-body"></tbody>
        </table>

        <div class="price-panel">
          <div>
            <div class="price-big" data-price>—</div>
            <div class="price-per" data-per>Select a size and quantity above</div>
          </div>
          <button type="button" class="btn btn-primary" data-request>Request this quote →</button>
        </div>
      </div>
    </div>
  `;

  productList.appendChild(card);

  const head = card.querySelector(".product-head");
  const sizeRow = card.querySelector(".size-row");
  const qtyBody = card.querySelector(".qty-body");
  const priceBig = card.querySelector("[data-price]");
  const pricePer = card.querySelector("[data-per]");
  const requestBtn = card.querySelector("[data-request]");

  let activeSizeIndex = 0;
  let activeTierIndex = 0;

  function renderSizes() {
    sizeRow.innerHTML = "";
    product.sizes.forEach((size, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pill" + (i === activeSizeIndex ? " active" : "");
      btn.textContent = size.label;
      btn.addEventListener("click", () => {
        activeSizeIndex = i;
        activeTierIndex = 0;
        renderSizes();
        renderTiers();
      });
      sizeRow.appendChild(btn);
    });
  }

  function renderTiers() {
    const size = product.sizes[activeSizeIndex];
    const basePerUnit = size.tiers[0].price / size.tiers[0].qty;
    qtyBody.innerHTML = "";
    size.tiers.forEach((tier, i) => {
      const per = tier.price / tier.qty;
      const pct = savePct(basePerUnit, per);
      const tr = document.createElement("tr");
      tr.className = i === activeTierIndex ? "active" : "";
      tr.innerHTML = `
        <td>${tier.qty}</td>
        <td>${money(tier.price)}</td>
        <td>${money(per)} / ea</td>
        <td class="qty-save">${pct > 0 ? "Save " + pct + "%" : ""}</td>
      `;
      tr.addEventListener("click", () => {
        activeTierIndex = i;
        renderTiers();
        updatePricePanel();
      });
      qtyBody.appendChild(tr);
    });
    updatePricePanel();
  }

  function updatePricePanel() {
    const size = product.sizes[activeSizeIndex];
    const tier = size.tiers[activeTierIndex];
    const per = tier.price / tier.qty;
    priceBig.textContent = money(tier.price);
    pricePer.textContent = `${money(per)} / piece · ${tier.qty} pieces · ${size.label}`;
  }

  renderSizes();
  renderTiers();

  function toggleOpen() {
    const isOpen = card.classList.toggle("open");
    head.setAttribute("aria-expanded", String(isOpen));
  }
  head.addEventListener("click", toggleOpen);
  head.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleOpen(); }
  });

  requestBtn.addEventListener("click", () => {
    const size = product.sizes[activeSizeIndex];
    const tier = size.tiers[activeTierIndex];
    prefillQuoteForm(`${product.name} — ${size.label}`, tier.qty);
  });

  // Open the first product by default so the page doesn't look empty
  if (pIndex === 0) toggleOpen();
});

/* =========================================================
   PREFILL + SCROLL TO QUOTE FORM
   ========================================================= */
function prefillQuoteForm(productLabel, qty) {
  const productSelect = document.getElementById("product");
  const qtyInput = document.getElementById("quantity");

  let matched = false;
  for (const opt of productSelect.options) {
    if (productLabel.startsWith(opt.value.split(" — ")[0]) && opt.value.includes(productLabel.split(" — ")[1] || "")) {
      productSelect.value = opt.value;
      matched = true;
      break;
    }
  }
  if (!matched) {
    for (const opt of productSelect.options) {
      if (opt.value && productLabel.startsWith(opt.value.split(" — ")[0])) {
        productSelect.value = opt.value;
        matched = true;
        break;
      }
    }
  }
  qtyInput.value = qty;

  document.getElementById("quote").scrollIntoView({ behavior: "smooth", block: "start" });
  document.getElementById("name").focus({ preventScroll: true });
}

/* =========================================================
   MOBILE NAV
   ========================================================= */
const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("main-nav");
navToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});
mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => mainNav.classList.remove("open"));
});

/* =========================================================
   QUOTE FORM SUBMISSION (Formspree)
   Replace the form's action="https://formspree.io/f/YOUR_FORM_ID"
   in index.html with your real Formspree endpoint after you sign
   up at formspree.io — see the setup notes in README.md.
   ========================================================= */
const quoteForm = document.getElementById("quoteForm");
const formStatus = document.getElementById("formStatus");
const submitBtn = document.getElementById("submitBtn");

quoteForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  if (quoteForm.action.includes("YOUR_FORM_ID")) {
    formStatus.textContent = "This form isn't connected yet — see README.md to add your Formspree endpoint. For now, email Ranchoendeavors@gmail.com directly.";
    formStatus.className = "form-note error";
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = "Sending...";
  formStatus.textContent = "";
  formStatus.className = "form-note";

  try {
    const data = new FormData(quoteForm);
    const res = await fetch(quoteForm.action, {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" },
    });

    if (res.ok) {
      quoteForm.reset();
      formStatus.textContent = "Sent! You'll hear back by email, usually within 1–2 business days.";
      formStatus.className = "form-note success";
    } else {
      throw new Error("Form submission failed");
    }
  } catch (err) {
    formStatus.textContent = "Something went wrong sending that. Please email Ranchoendeavors@gmail.com directly.";
    formStatus.className = "form-note error";
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Send quote request";
  }
});

/* =========================================================
   FOOTER YEAR
   ========================================================= */
document.getElementById("year").textContent = new Date().getFullYear();
