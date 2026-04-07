# 🍽️ Meal Discovery Application

A premium, modern, and highly responsive web application designed for exploring culinary delights. Built with **Next.js 15**, this application provides a seamless experience for discovering ingredients, browsing recipes, and mastering cooking techniques through a curated integration with **TheMealDB API**.

## 🌐 Live Demo
You can view the live application here: [https://cmlabs-frontend-fulltime-test-ten.vercel.app/](https://cmlabs-frontend-fulltime-test-ten.vercel.app/)

 ---

## 🚀 Key Features

- **🔍 Real-time Search**: Instant client-side filtering for hundreds of ingredients on the home page.
- **🖼️ Premium Visuals**: high-quality thumbnails for ingredients and meals with dynamic hover animations.
- **📱 Responsive Design**: Fully optimized grid system that flows gracefully from single-column mobile views to multi-column desktop layouts.
- **📖 Article-Style Instructions**: Cooking steps are intelligently parsed and formatted into clear, readable paragraphs with premium spacing.
- **🎥 Tutorial Integration**: Responsive YouTube video embeds for every recipe.
- **🧩 Atomic Design**: Built with a modular component architecture (Atoms, Molecules, Organisms).
- **⚡ Performance First**: Implements **Skeleton Loaders** for all data-fetching states and optimized font delivery.

---

## 🛠️ Technology Stack

| Category | Technology |
| :--- | :--- |
| **Framework** | [Next.js 15+](https://nextjs.org/) (App Router) |
| **Language** | [TypeScript](https://www.typescriptlang.org/) |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) |
| **State Management** | [TanStack React Query v5](https://tanstack.com/query/latest) |
| **HTTP Client** | [Axios](https://axios-http.com/) |
| **Icons** | [Lucide React](https://lucide.dev/) |
| **Typography** | [Google Fonts](https://fonts.google.com/) (Outfit & Inter) |
| **Animations** | Native CSS Transitions & Hover Effects |

---

## 📥 Installation & Running

Follow these steps to get the project up and running on your local machine:

### 1. Clone the repository
```bash
git clone https://github.com/dwikailham/cmlabs-frontend-fulltime-test.git
cd cmlabs-frontend-fulltime-test
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run the development server
```bash
npm run dev
```

### 4. View the application
Open [http://localhost:3000](http://localhost:3000) in your browser to start exploring.

---

## 📂 Project Structure

- `src/app/`: Next.js App Router pages and global styles.
- `src/components/`: Atomic Design components (Atoms, Molecules, Organisms).
- `src/services/api.ts`: Centralized API service layer using Axios.
- `src/hooks/`: Custom React Query hooks for data fetching.
- `src/types/`: Centralized TypeScript interface definitions.
- `src/utils/`: Helper functions for data transformation (e.g., parsing instructions).
- `src/lib/`: Library configurations (Axios instances, Tailwind utilities).

---

## 🎨 Design Principles

This project adheres to a **Minimalist Premium** aesthetic:
- **Whitespaces**: Generous padding and margins to ensure content "breathes".
- **Glassmorphism**: Subtle backdrop blurs and translucent borders for overlays.
- **Typography**: **Outfit** for elegant display headings and **Inter** for highly readable body text.
- **Color Palette**: Off-white backgrounds (`#F9FAFB`), deep gray text (`#111827`), and vibrant orange accents (`#F97316`).

---

## 📜 License

This project is open-source and available for educational purposes.
