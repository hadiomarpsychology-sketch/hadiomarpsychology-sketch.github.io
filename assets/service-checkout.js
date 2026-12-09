// Add an entry only after the provider confirms the item, price, currency and settlement.
// Each fixed-price hosted link belongs to one service. The provider handles checkout and receipts.
const approvedOffers = new Map();
for (const row of document.querySelectorAll('[data-checkout-service]')) {
  const offer = approvedOffers.get(row.dataset.checkoutService);
  if (!offer || offer.currency !== 'ILS' || !Number.isSafeInteger(offer.amount) || offer.amount <= 0) continue;
  const fee = row.cells[2];
  const label = fee.querySelector('bdi')?.textContent.trim();
  if (label !== '₪' + offer.amount) continue;
  let url;
  try { url = new URL(offer.url); } catch { continue; }
  if (url.protocol !== 'https:' || url.username || url.password) continue;
  const link = document.createElement('a');
  link.className = 'btn';
  link.href = url.href;
  link.textContent = 'Pay ' + label + ' · ادفع';
  fee.append(document.createElement('br'), link);
}
