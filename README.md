# 🛍️ Yekta Store | فروشگاه یکتا

### Modern Persian E-Commerce Platform

Yekta Store is a modern Persian online shopping application built with **Next.js, TypeScript, Tailwind CSS, Redux Toolkit, Axios, and Supabase**.

The project provides a responsive, fully Persian (RTL) shopping experience with product discovery, cart management, discount codes, and user authentication.

## ✨ Features

### 🛒 Shopping & Products
- Modern and fully responsive UI for desktop, tablet, and mobile.
- Fully Persian interface with RTL layout.
- Product listing and product detail pages.
- Product search with URL query parameters.
- Dynamic pagination and page navigation.
- API-based product data fetching.

### 🛍️ Shopping Cart & Discounts
- Global state management using Redux Toolkit.
- Add and remove products from the shopping cart.
- Update product quantities.
- Automatic subtotal and price calculations.
- Discount code implementation with percentage-based discounts.
- API integration for retrieving discount codes.

### 🔐 Authentication
- User registration and login using Supabase Auth.
- Supabase SSR integration for server-side authentication.
- HTTP-only cookie-based session management.
- Next.js Proxy for authentication session handling.
- User profile information and authentication state management.
- PostgreSQL database integration and RLS policies.

### ⚡ Architecture & Performance
- Next.js App Router.
- React Server Components and Client Components.
- TypeScript for type safety.
- Reusable and modular React components.
- Axios instance for centralized API communication.
- Redux Toolkit Async Thunks for asynchronous operations.
- Modern and maintainable project structure.

## 🧰 Tech Stack

| Technology | Usage |
|---|---|
| Next.js 16 | Application framework |
| React | UI development |
| TypeScript | Type safety |
| Tailwind CSS | Styling and responsive design |
| Redux Toolkit | State management |
| Axios | API requests |
| Supabase | Authentication and database |
| PostgreSQL | Database |
| Supabase SSR | Server-side authentication |
| ESLint | Code quality |

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/YavarKolivand/Yekta-Store-project.git
cd Yekta-Store-project
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=https://rqrjxvwkgkfwioiwqyls.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_u0E1GeF5Zh_InUkcnIFyuw_FHFfCUQb
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### 5. Production build

```bash
npm run build
npm run start
```

## 🌐 Localization & Design

- **Language:** Persian (Farsi)
- **Layout:** RTL (Right-to-Left)
- **Design:** Modern, minimal, and user-friendly
- **Responsive:** Desktop, Tablet, and Mobile

## 👨‍💻 Developer

**Yavar Kolivand**

GitHub: [YavarKolivand](https://github.com/YavarKolivand)

**Repository:** [Yekta Store](https://github.com/YavarKolivand/Yekta-Store-project)

---

*Built with ❤️ using Next.js and TypeScript.*