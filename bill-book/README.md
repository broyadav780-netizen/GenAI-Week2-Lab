# Galla

Offline-first shop billing PWA prototype. Edit the shop profile and item list, add line items, set discount/tax percentages, make a bill, and view its local history. Add a test UPI ID to display a payment QR. The QR encodes the exact rounded bill amount in a `upi://pay` URI. Sharing creates a PNG when supported and otherwise downloads one.

Serve from localhost or HTTPS to install the service worker/PWA. The included service worker caches its app shell and QR generator. Before any real use, test arithmetic and QR scanning with sample details only; do not initiate payment or enter customer data. This is not production billing software.
