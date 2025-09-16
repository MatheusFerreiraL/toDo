# ✅ ToDo List App

A modern **ToDo List** application built with **React, Vite, and TypeScript**.  
The project demonstrates clean code practices, reusable components, and an optimized developer experience using Vite.  

---

## ✨ Features

- ➕ Add new tasks  
- ✅ Mark tasks as completed  
- 🗑️ Delete tasks  
- 🎨 Styled with TailwindCSS  
- ⚡ Fast dev server & build with Vite  
- 🖼️ SVG support as React components  

---

## 🛠️ Tech Stack

- **React 19** → UI library for building dynamic and component-based applications.  
- **TypeScript 5** → Adds static typing and improves code quality.  
- **Vite 7** → Next-generation build tool with instant dev server and optimized builds.  
- **TailwindCSS 4** → Utility-first CSS framework for styling.  

---

## 📦 Dependencies & Their Purpose

### Core
- **react / react-dom** → Core React libraries to build the user interface.  
- **typescript** → TypeScript support.  

### Styling
- **tailwindcss** → Utility-first CSS framework for responsive styling.  
- **@tailwindcss/vite** → Tailwind integration with Vite for faster builds and better DX.  

### Utilities
- **class-variance-authority (CVA)**  
  - Helps manage conditional class names in TailwindCSS.  
  - Allows you to create reusable "variants" for components (e.g., button sizes, colors).  
  - Keeps styling DRY and consistent.  

### Plugins
- **vite-plugin-svgr**  
  - Enables importing SVG files as React components:  
    ```tsx
    import { ReactComponent as Icon } from './icon.svg';
    <Icon className="w-6 h-6 text-blue-500" />
    ```  
  - Improves flexibility when working with icons and illustrations.  

---

## 📂 Project Structure

```
src/
 ├── assets/
 │   ├── icons/        # SVGs and icons
 │   └── images/       # Image files
 ├── components/
 │   ├── text.tsx      # Example component
 │   └── App.tsx       # Main app component
 ├── index.css         # Global styles (Tailwind)
 ├── main.tsx          # Entry point
 └── vite-env.d.ts     # Vite TypeScript types
public/                # Static files
.eslintrc.js           # ESLint configuration
vite.config.ts         # Vite configuration
package.json           # Project metadata & dependencies
```

---

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/your-username/todo.git
cd todo
```

### 2. Install dependencies
```bash
npm install
# or
yarn install
```

### 3. Run the dev server
```bash
npm run dev
```

### 4. Build for production
```bash
npm run build
```

### 5. Preview the production build
```bash
npm run preview
```

---

## 📏 Code Quality

- **ESLint** → Ensures consistent coding style.  
- **eslint-plugin-react-hooks** → Linting rules for React hooks.  
- **eslint-plugin-react-refresh** → Fast refresh during development.  
- **typescript-eslint** → Integrates TypeScript with ESLint.  

---

## 🤝 Contributing

Contributions are welcome! Please fork the repository and submit a pull request.  

---

## 📜 License

MIT © 2025 [Your Name]  
