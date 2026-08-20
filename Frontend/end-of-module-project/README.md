# ShopLane E-Commerce Frontend

ShopLane is a responsive e-commerce frontend built with Vue, Vite, Pinia, Tailwind CSS, and Vue I18n. It lets users browse products, filter and search the catalog, view product details, manage a cart, complete a multi-step checkout flow, and review saved order history.

This project uses product data from the `dummyjson.com/products` API and stores cart, language, and order data in `localStorage` so key user state survives page reloads.

## Overview

The application is a single-page storefront with these main areas:

- Home page with hero content, featured products, and promotional banner
- Product listing page with search, category filters, and sorting
- Product detail page with image gallery, reviews, quantity controls, and add-to-cart flow
- Slide-out cart summary with quantity updates and checkout entry point
- Multi-step checkout with shipping, payment, order summary, and confirmation
- Order history page with saved orders and editable order status
- Khmer and English language switching
- Mobile navigation with hamburger dropdown for language, search, sign in, and cart

## Core Features

### Product browsing

- Fetches products from `https://dummyjson.com/products`
- Displays featured items on the homepage
- Supports category filtering for selected product groups
- Supports search by product title
- Supports sorting by default, price low to high, price high to low, and name

### Product details

- Dynamic product route using `/products/:id`
- Product image gallery with thumbnail switching
- Discounted price display
- Stock-aware quantity selector
- Product metadata such as brand, SKU, dimensions, barcode, shipping, warranty, and return policy
- Customer review list and ratings

### Cart system

- Add items to cart from product detail page
- Update quantities in the cart
- Remove items from the cart
- Persist cart contents in `localStorage`
- Auto-calculates:
  - `subtotal`
  - `tax` at 10%
  - flat `shipping` fee of `$5` when cart is not empty
  - `total`

### Checkout flow

- Multi-step checkout UI:
  1. Shipping information
  2. Payment information
  3. Order summary
  4. Confirmation
- Validates required shipping and payment fields
- Preserves shipping and payment form values when navigating backward and forward between steps
- Creates a structured order object on confirmation
- Clears the cart after a successful order

### Orders

- Saves confirmed orders in `localStorage`
- Displays order history on `/your-orders`
- Shows shipping details, item list, totals, and status
- Supports order status updates for:
  - `pending`
  - `delivered`
  - `completed`

### Internationalization

- Uses `vue-i18n` with:
  - English (`en`)
  - Khmer (`kh`)
- Saves selected language to `localStorage`
- Applies locale content across navigation, checkout, products, and orders

### Responsive behavior

- Desktop navigation with direct action buttons
- Mobile hamburger menu for secondary actions
- Responsive product grids and checkout layout
- Cart and order views adapted for smaller screens

## Tech Stack

- Vue 3
- Vite
- Pinia
- Vue Router
- Vue I18n
- Tailwind CSS
- Axios
- Prettier

## Project Structure

```text
src/
  assets/
  components/
    cart/
    checkout/
    common/
    loadingui/
    product/
  composables/
  locale/
    en/
    kh/
  router/
  stores/
  views/
```

## Main Routes

- `/` - Home page
- `/products` - Product listing page
- `/products/:id` - Product detail page
- `/checkout` - Checkout flow
- `/your-orders` - Order history page
- `/:pathMatch(.*)*` - Not found page

## State Management

The application uses Pinia stores for product, cart, and order state.

### `products` store

- Holds fetched product data
- Stores current filter values
- Provides filtered product results
- Provides price calculation helper for discounted prices

### `cart` store

- Holds cart items
- Tracks cart visibility
- Persists cart data to `localStorage`
- Computes item count, subtotal, tax, shipping, and total

### `orders` store

- Holds saved order history
- Persists orders to `localStorage`
- Updates order statuses

## Local Persistence

The app uses a shared `useLocalStorage` composable for persistence.

Persisted keys include:

- `language`
- `cartItems`
- `orders`

This means the following survive a refresh:

- selected language
- current cart contents
- saved order history

## Data Flow Summary

1. App bootstraps Vue, Pinia, router, and i18n in `src/main.js`.
2. Products are fetched from DummyJSON and stored in the products store.
3. Users browse, search, filter, and open product details.
4. Selected products are added to the cart store.
5. Checkout collects shipping and payment data.
6. Confirming checkout creates an order and saves it through the orders store.
7. The order history page reads stored orders and renders them for later review.

## Setup

### Requirements

- Node.js `^20.19.0 || >=22.12.0`
- npm

### Install dependencies

```sh
npm install
```

### Run in development

```sh
npm run dev
```

### Build for production

```sh
npm run build
```

### Preview production build

```sh
npm run preview
```

### Format source files

```sh
npm run format
```

## Notable Implementation Details

- Product data is loaded from an external demo API, so the storefront depends on network availability for catalog fetches.
- Cart and orders are frontend-only and stored in browser storage; there is no backend checkout, inventory sync, or real payment processing.
- The current sign-in control is UI-only and not connected to an authentication flow.
- The checkout payment step is form validation only and does not integrate with a payment gateway.

## Possible Next Improvements

- Connect sign-in to a real authentication system
- Add backend order persistence
- Integrate a real payment provider
- Expand category coverage and filtering
- Add wishlist support
- Add product pagination
- Improve accessibility and keyboard interactions
- Add automated tests

## Authoring Note

This project is a frontend training project focused on component architecture, routing, state management, responsive layout, and user-flow implementation for a modern e-commerce interface.
