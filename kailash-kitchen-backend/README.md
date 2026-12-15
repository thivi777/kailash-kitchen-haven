# Kailash Kitchen — Backend API

Express REST API powering **KAILASH HOMEMADE PRODUCTS**, with JSON file persistence in `data/store.json`.

## Run
```bash
npm install
npm start
```

Runs on `http://localhost:4001` by default (`PORT` env var supported).

## Endpoints
- `GET /api/health` — service status
- `GET /api/products` — catalog, categories, sizes, and Sri Lanka delivery zones (supports `?cat=`, `?heat=`, `?q=`, `?sort=`)
- `GET /api/products/:id` — single spice details
- `GET /api/recipes` — recipes list (supports `?spice=`)
- `POST /api/orders` — validates items & delivery details, computes authoritative LKR totals, and stores order
- `GET /api/orders` & `GET /api/orders/:ref` — list or look up saved orders
- `PATCH /api/orders/:ref` — update order status (`pending`, `packing`, `dispatched`, `delivered`, `cancelled`)
- `POST /api/newsletter` & `GET /api/newsletter` — subscribe and list Kailash Kitchen newsletter subscribers

## WhatsApp order confirmations

Customers can opt in at checkout to receive a WhatsApp order confirmation with their tracking link. To send it automatically, configure these backend environment variables:

- `WHATSAPP_ACCESS_TOKEN` — Meta WhatsApp Cloud API access token
- `WHATSAPP_PHONE_NUMBER_ID` — sender phone number ID from the WhatsApp Business account
- `WHATSAPP_TEMPLATE_NAME` — approved message template name
- `WHATSAPP_TEMPLATE_LANGUAGE` — template language code, default `en_US`
- `WHATSAPP_GRAPH_API_VERSION` — supported Meta Graph API version
- `STOREFRONT_URL` — public storefront origin used to build the tracking link

The approved template must have four body parameters, in this order: customer name, order reference, total, and tracking URL (for example: `Hi {{1}}, we received your order {{2}} ({{3}}). Track your order: {{4}}`). Keep the access token only in the backend host's secret environment settings. If Cloud API is not configured or sending fails, the order is still saved and checkout offers a prepared order message to the store that the customer can send manually.

## Production setup

- Configure `MONGODB_URI`, `MONGODB_DB=kailash_Homade_Product_app`, `ADMIN_OWNER_USER`, `ADMIN_OWNER_PASS`, `ADMIN_TOKEN_SECRET`, and `CORS_ORIGINS` in the hosting provider. Production startup fails if any are missing, the password is shorter than 12 characters, the token secret is shorter than 32 characters, or CORS includes localhost.
- To preserve existing Atlas data while changing the database name, first give the migration account read/write access to both `kailash_kitchen_haven` and `kailash_Homade_Product_app`, set `MONGODB_SOURCE_DB` and `MONGODB_TARGET_DB`, then run `npm run migrate:mongodb` from this backend folder. The script copies documents and indexes, verifies document counts, and never modifies the source. It stops if the target already contains collections.
- Use a unique owner password and a randomly generated token secret. If this API was previously run with the built-in development owner credentials, rotate the owner password before accepting real orders.
- MongoDB is required in production. A configured but unavailable database returns an error instead of silently switching to container-local JSON storage.
- Set `CORS_ORIGINS` to the exact HTTPS origins of the storefront and admin portal. Do not copy the localhost example into production.
- `/api/diagnostics` and admin order-list endpoints require an admin token. Public order tracking returns an order summary without customer contact details.
- Checkout supports cash on delivery and manual WhatsApp/bank-transfer coordination; it does not process card or online payments. Automated WhatsApp confirmations require the customer's explicit opt-in and the Cloud API setup above.
