# Mobile Store

A full-stack mobile phone e-commerce application built with the MEAN stack (MongoDB, Express, Angular, Node.js). It features role-based access control with JWT (RS256), a customer-facing storefront with wishlisting and cart management, an admin panel for inventory, and automated email support tickets via Nodemailer.

---

## Table of Contents

- [Tech Stack](#tech-stack)
- [Features](#features)
- [Architecture Overview](#architecture-overview)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Important: Hardcoded Values to Fix Before Running](#important-hardcoded-values-to-fix-before-running)
- [Getting Started](#getting-started)
- [Authentication Flow](#authentication-flow)
- [API Reference](#api-reference)
- [Data Models](#data-models)
- [Angular Routing & Guards](#angular-routing--guards)
- [Known Limitations / TODOs](#known-limitations--todos)

---

## Tech Stack

| Layer     | Technology                                              |
|-----------|---------------------------------------------------------|
| Frontend  | Angular 18, Angular Material, Bootstrap 5, RxJS, Moment.js |
| Backend   | Node.js, Express 5                                      |
| Database  | MongoDB Atlas (via Mongoose)                            |
| Auth      | JSON Web Tokens — RS256 asymmetric signing              |
| Email     | Nodemailer (Gmail SMTP)                                 |

---

## Features

**Customer**
- Browse all phones on a landing page with brand images
- Add/remove phones to a **Wishlist**
- Move phones from Wishlist to **Cart** (automatically decrements stock)
- Remove phones from Cart (automatically increments stock back)
- **Checkout** panel showing a running total of all carted phones
- Submit a **Contact Us** form that triggers an automated support email with a unique ticket number

**Admin** (accessible only when logged in as `admin` / `admin`)
- View all phones in a Material table
- Add new phones inline
- Edit existing phones inline
- Delete phones
- Additional **Add/Edit Items** nav link visible only to admins

**Auth**
- Register and login via email + password
- JWT issued on login (RS256, 120-second token, 7200-second `expiresIn` returned to client)
- Token stored in `localStorage` and attached to every HTTP request via an Angular interceptor
- Session expiry checked client-side using Moment.js
- Route guards protecting all customer and admin routes

---

## Architecture Overview

```
Angular Client (port 4200)
        │
        │  HTTP + Bearer JWT (Authorization header)
        │  injected automatically by AuthInterceptor
        ▼
  Express Server (port 3000)
        │
   ┌────┴──────────────────────────────────┐
   │                                       │
MongoDB Atlas                         Nodemailer
(phones, users, cart, wishlist)    (Gmail SMTP, port 465)
```

---

## Project Structure

```
Mobile-Store/
├── server/
│   ├── controllers/
│   │   ├── authController.js        # RegisterUser, LoginUser (issues RS256 JWT), GetLogin (stub)
│   │   ├── hostController.js        # Admin CRUD: GetAllPhones, AddPhone, EditPhone, DeletePhone
│   │   ├── phoneController.js       # Customer reads: GetAllPhones, GetPhonesByBrand, GetStockById, SetStockById
│   │   ├── cartController.js        # GetAllCartItems, AddToCart (duplicate-check), DeleteFromCart
│   │   ├── wishlistController.js    # GetAllWishlistedItems, AddToWishlist (duplicate-check), DeleteFromWishlist
│   │   └── frameworkController.js   # SendMail — sends support email via Nodemailer with random ticket number
│   ├── models/
│   │   ├── Phone.js                 # model, brandName, price, ram, storage, camera, inStock, imageSource, searchTags[]
│   │   ├── User.js                  # email, password (plaintext — see Known Limitations)
│   │   ├── Cart.js                  # cartItemId (ObjectId ref to Phone), quantity
│   │   └── WishlistItem.js          # wishlistedItemId (ObjectId ref to Phone)
│   ├── routes/
│   │   ├── authRouter.js            # GET /Login, POST /LoginUser, POST /RegisterUser
│   │   ├── hostRouter.js            # GET /GetAllPhones, POST /AddPhone, /EditPhone, /DeletePhone
│   │   ├── phoneRouter.js           # GET /GetAllPhones, /GetPhonesByBrand/:brandName, /GetStockById, POST /SetStockById
│   │   ├── cartRouter.js            # GET /GetAllCartItems, POST /AddToCart, /DeleteFromCart
│   │   ├── wishlistRouter.js        # GET /GetAllWishlistedItems, POST /AddToWishlist, /DeleteFromWishlist
│   │   └── frameworkRouter.js       # POST /SendMail
│   ├── private.key                  # RSA private key for JWT signing (⚠️ committed to repo — rotate before deploying)
│   ├── public.pem                   # RSA public key for JWT verification
│   └── server.js                    # Entry point: Express setup, MongoDB connect, route mounting
│
└── client/
    └── src/
        └── app/
            ├── framework/                    # Shared infrastructure
            │   ├── components/
            │   │   ├── login/                # Login + Register form (toggled by signInFlag)
            │   │   ├── nav-bar/              # Nav links; polls auth state every 100ms; shows Add/Edit Items for admin
            │   │   ├── footer/
            │   │   ├── about-us/
            │   │   ├── contact-us/           # Reactive form → FrameworkService.sendMail()
            │   │   └── not-found/            # 404 fallback
            │   └── services/
            │       ├── authService.ts        # loginUser, registerUser, setSession, logout, isLoggedIn, isAdmin, getExpiration
            │       ├── authGuardService.ts   # CanActivateFn — redirects to /Login if not authenticated
            │       ├── adminAuthGuardService.ts  # CanActivateFn — requires isAdmin() AND isLoggedIn()
            │       ├── authInterceptorService.ts # HttpInterceptor — appends Bearer token from localStorage to all requests
            │       └── frameworkService.ts   # POST /Api/Framework/SendMail
            │
            ├── customer/                     # Customer-facing feature area
            │   ├── components/
            │   │   ├── landing-page/         # Phone listing; addToCart (checks stock, decrements, removes from wishlist)
            │   │   ├── wishlist/             # Wishlisted phones; addToCart, deleteFromWishlist
            │   │   ├── cart/                 # Carted phones; deleteFromCart (increments stock back); embeds CheckoutComponent
            │   │   └── checkout/             # @Input cartedPhones[]; calculates running total; initiatePayment() stub
            │   ├── models/
            │   │   └── Phone.ts              # PhoneDTO class with constructor defaults
            │   └── services/
            │       └── phoneService.ts       # Phones CRUD, wishlist CRUD, cart CRUD — all via /Api/Phones, /Wishlist, /Cart
            │
            ├── admin/                        # Admin-only feature area
            │   ├── components/
            │   │   ├── add-edit-items/        # Material table; inline add/edit/delete/revert via HostService
            │   │   └── dialogs/
            │   │       ├── add-edit-phone-dialog/   # Scaffolded, not yet implemented
            │   │       └── delete-phone-dialog/     # Scaffolded, not yet implemented
            │   ├── models/
            │   │   └── Phone.ts              # PhoneDTO interface (mirrors customer model as interface, not class)
            │   └── services/
            │       └── hostService.ts        # getAllPhones, addPhone, editPhone, deletePhone → /Api/Host
            │
            └── public/                       # Static assets served by Angular
                ├── brands/
                │   └── motorola.jpg          # Brand logo
                └── phones/
                    └── motorola/
                        └── motorola_edge_30.png   # Phone image
```

---

## Prerequisites

- **Node.js** v18+
- **npm** v9+
- **Angular CLI** v18 — `npm install -g @angular/cli`
- A **MongoDB Atlas** cluster (or local MongoDB)
- A **Gmail account** with an [App Password](https://support.google.com/accounts/answer/185833) (for Nodemailer)

---

## Important: Hardcoded Values to Fix Before Running

Several values are hardcoded in the source and must be updated before the app runs correctly.

**`server/controllers/authController.js`** — RSA private key path is absolute and points to a local machine:
```js
// Change this:
const RSA_PRIVATE_KEY = fs.readFileSync(`C:/Users/jaitr/OneDrive/Desktop/Mobile Store/server/private.key`);

// To a relative path:
const RSA_PRIVATE_KEY = fs.readFileSync(path.join(__dirname, '../private.key'));
```

**`server/controllers/frameworkController.js`** — Gmail credentials and sender address are hardcoded:
```js
// Move these to environment variables:
user: process.env.GMAIL_USER,
pass: process.env.GMAIL_APP_PASSWORD,
```

**`server/server.js`** — MongoDB connection string contains credentials:
```js
// Move to environment variable:
mongoose.connect(process.env.MONGO_URI)
```

Create a `.env` file in `server/` and load it with `dotenv`:
```env
PORT=3000
MONGO_URI=your_mongodb_atlas_uri
GMAIL_USER=your-email@gmail.com
GMAIL_APP_PASSWORD=your-app-password
```

> ⚠️ `private.key` and `public.pem` are committed to the repository. Regenerate these keys and never commit them to a public repo.

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/JaitraMandal/Mobile-Store.git
cd Mobile-Store
```

### 2. Start the Backend

```bash
cd server
npm install
node server.js
```

The server starts on `http://localhost:3000` and connects to MongoDB Atlas.

### 3. Start the Frontend

```bash
cd client
npm install
ng serve
```

The Angular dev server starts on `http://localhost:4200`.

### 4. Log In

Navigate to `http://localhost:4200`. The app boots directly to the Login page.

- **Admin account:** email `admin`, password `admin`
- **Customer account:** register a new account via the Sign Up toggle on the login page

---

## Authentication Flow

```
1. User submits email + password on LoginComponent
2. POST /Api/Auth/LoginUser
3. Server checks email + password against MongoDB User collection
4. If admin (email === "admin" && password === "admin"), sets isAdminFlag = true
5. Issues RS256 JWT (subject = email, expires in 120s)
6. Returns { idToken, isAdminFlag, expiresIn: 7200 }
7. AuthService.setSession() stores id_token, isAdminFlag, expires_at in localStorage
8. AuthInterceptor appends "Authorization: Bearer <token>" to all subsequent HTTP requests
9. Session expiry checked client-side via Moment.js (isLoggedIn())
10. NavBar polls isLoggedIn() and isAdmin() every 100ms to reactively update nav links
```

---

## API Reference

All routes are prefixed with `/Api`.

### Auth — `/Api/Auth`

| Method | Endpoint          | Body                          | Description                                              |
|--------|-------------------|-------------------------------|----------------------------------------------------------|
| GET    | `/Login`          | —                             | Stub (returns all phones — not yet implemented correctly)|
| POST   | `/LoginUser`      | `{ email, password }`         | Validates credentials; returns JWT + isAdminFlag         |
| POST   | `/RegisterUser`   | `{ email, password }`         | Creates user if email not taken; returns `true`/`false`  |

### Phones (Customer) — `/Api/Phones`

| Method | Endpoint                        | Params / Body           | Description                              |
|--------|---------------------------------|-------------------------|------------------------------------------|
| GET    | `/GetAllPhones`                 | —                       | Returns all phones                       |
| GET    | `/GetPhonesByBrand/:brandName`  | URL param               | Returns phones filtered by brand         |
| GET    | `/GetStockById`                 | `?id=<phoneId>`         | Returns `inStock` count for a phone      |
| POST   | `/SetStockById`                 | `?id=<phoneId>` + `{ quantity }` | Updates stock count               |

### Host (Admin) — `/Api/Host`

| Method | Endpoint          | Body / Params                   | Description                   |
|--------|-------------------|---------------------------------|-------------------------------|
| GET    | `/GetAllPhones`   | —                               | Returns all phones             |
| POST   | `/AddPhone`       | `{ newPhone: PhoneDTO }`        | Inserts a new phone            |
| POST   | `/EditPhone`      | `?id=<phoneId>` + `{ updatedPhone }` | Updates a phone by ID   |
| POST   | `/DeletePhone`    | `?id=<phoneId>`                 | Deletes a phone by ID          |

### Wishlist — `/Api/Wishlist`

| Method | Endpoint                   | Body             | Description                                          |
|--------|----------------------------|------------------|------------------------------------------------------|
| GET    | `/GetAllWishlistedItems`   | —                | Returns full Phone documents for all wishlisted items|
| POST   | `/AddToWishlist`           | `{ _id }`        | Adds phone to wishlist (duplicate-checked)           |
| POST   | `/DeleteFromWishlist`      | `{ _id }`        | Removes phone from wishlist                          |

### Cart — `/Api/Cart`

| Method | Endpoint              | Body         | Description                                            |
|--------|-----------------------|--------------|--------------------------------------------------------|
| GET    | `/GetAllCartItems`    | —            | Returns full Phone documents for all carted items      |
| POST   | `/AddToCart`          | `{ _id }`    | Adds phone to cart with `quantity: 1` (duplicate-checked) |
| POST   | `/DeleteFromCart`     | `{ _id }`    | Removes phone from cart                                |

### Framework — `/Api/Framework`

| Method | Endpoint      | Body                                              | Description                              |
|--------|---------------|---------------------------------------------------|------------------------------------------|
| POST   | `/SendMail`   | `{ firstName, secondName, email, description }`   | Sends support email with random ticket # |

---

## Data Models

### Phone

| Field         | Type       | Notes                                         |
|---------------|------------|-----------------------------------------------|
| `model`       | String     | e.g. "Edge 30"                                |
| `brandName`   | String     | e.g. "Motorola"                               |
| `price`       | Number     |                                               |
| `ram`         | Number     | GB                                            |
| `storage`     | Number     | GB                                            |
| `camera`      | String     | e.g. "50MP"                                   |
| `inStock`     | Number     | Decremented on Add to Cart, incremented on remove |
| `imageSource` | String     | Relative path to image in `public/phones/`    |
| `searchTags`  | [String]   | Array of search keywords                      |

### User

| Field      | Type   | Notes                                                |
|------------|--------|------------------------------------------------------|
| `email`    | String |                                                      |
| `password` | String | ⚠️ Stored as plaintext — hash with bcrypt before deploying |

### Cart

| Field        | Type     | Notes                              |
|--------------|----------|------------------------------------|
| `cartItemId` | ObjectId | Stores Phone `_id`                 |
| `quantity`   | Number   | Always set to `1` on creation      |

### WishlistItem

| Field               | Type     | Notes              |
|---------------------|----------|--------------------|
| `wishlistedItemId`  | ObjectId | Stores Phone `_id` |

---

## Angular Routing & Guards

| Path            | Component            | Guard               | Notes                           |
|-----------------|----------------------|---------------------|---------------------------------|
| `/`             | `LoginComponent`     | None                | Default route                   |
| `/Login`        | `LoginComponent`     | None                |                                 |
| `/Home`         | `LandingPageComponent` | `AuthGuardService`  |                               |
| `/Wish List`    | `WishlistComponent`  | `AuthGuardService`  |                                 |
| `/Go To Cart`   | `CartComponent`      | `AuthGuardService`  |                                 |
| `/About Us`     | `AboutUsComponent`   | `AuthGuardService`  |                                 |
| `/Contact Us`   | `ContactUsComponent` | `AuthGuardService`  |                                 |
| `/Add/Edit Items` | `AddEditItemsComponent` | `AdminAuthGuardService` | Requires `isAdmin() && isLoggedIn()` |
| `**`            | `NotFoundComponent`  | None                | 404 fallback                    |

---

## Known Limitations / TODOs

- **Passwords stored in plaintext** — hash with `bcrypt` before any real use
- **RSA private key committed to the repo** — regenerate and exclude via `.gitignore`
- **Hardcoded absolute key path** in `authController.js` — must be made relative
- **Hardcoded Gmail credentials** in `frameworkController.js` — move to `.env`
- **Hardcoded MongoDB URI** in `server.js` — move to `.env`
- **`GetLogin`** in `authController.js` incorrectly references `Phone` (not imported) — it's a stub
- **`DeletePhone`** in `hostController.js` calls `findByIdAndDeletee` (typo) — should be `findByIdAndDelete`
- **Cart and Wishlist have no user association** — all items are global, not per-user
- **`CheckoutComponent.initiatePayment()`** is an empty stub — payment integration not yet built
- **Admin dialogs** (`add-edit-phone-dialog`, `delete-phone-dialog`) are scaffolded but have no logic
- **No JWT verification middleware on the server** — the Bearer token is sent but never validated by Express
- **NavBar polls auth state every 100ms** with `setInterval` — should use an RxJS `BehaviorSubject` instead
