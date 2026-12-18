# ASHLIAN Landing Page

Landing page corporativa profesional para ASHLIAN - Centro técnico integral especializado en soluciones automotrices e industriales.

## 🚀 Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **TailwindCSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Hook Form** - Form management
- **Zod** - Schema validation
- **ESLint** - Code linting
- **Prettier** - Code formatting

## 📁 Project Structure

```
landing-page-ashlian/
├── src/
│   ├── components/
│   │   ├── layout/          # Layout components (Header, Footer)
│   │   ├── sections/        # Page sections (Hero, Services, etc.)
│   │   ├── ui/              # Reusable UI components (Button, Card, etc.)
│   │   └── common/          # Shared components
│   ├── lib/                 # Utilities and constants
│   ├── hooks/               # Custom React hooks
│   ├── types/               # TypeScript type definitions
│   ├── styles/              # Global styles
│   ├── assets/              # Static assets (images, icons, fonts)
│   ├── App.tsx              # Main app component
│   ├── main.tsx             # Application entry point
│   └── index.css            # Global styles with Tailwind
├── public/                  # Public assets
├── .env.example             # Environment variables template
├── tailwind.config.js       # TailwindCSS configuration
├── vite.config.ts           # Vite configuration
├── tsconfig.json            # TypeScript configuration
├── eslint.config.js         # ESLint configuration
└── .prettierrc              # Prettier configuration
```

## 🛠️ Features

- ✅ Path aliases configured (`@/` for absolute imports)
- ✅ TypeScript strict mode enabled
- ✅ ESLint + Prettier configured
- ✅ TailwindCSS with custom theme colors
- ✅ Environment variables support
- ✅ Scalable folder structure
- ✅ Reusable UI components
- ✅ Custom hooks (useScroll)
- ✅ Form validation with Zod
- ✅ Type-safe utilities

## 🎨 Design System

### Colors
- **Primary:** `#212D57` (Deep Navy)
- **Secondary:** `#EB602B` (Vibrant Orange)

### Typography
- **Font Family:** Mulish (to be added)
- **Headings:** Mulish Black (800-900)
- **Body:** Mulish Regular (400)

## 📦 Available Scripts

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint

# Fix ESLint issues
npm run lint:fix

# Format code with Prettier
npm run format

# Check code formatting
npm run format:check

# Type check without emitting files
npm run type-check
```

## 🔧 Configuration

### Path Aliases
The project uses path aliases for cleaner imports:

```typescript
// Instead of:
import Button from '../../../components/ui/Button'

// Use:
import Button from '@/components/ui/Button'
```

Available aliases:
- `@/*` → `./src/*`
- `@/components/*` → `./src/components/*`
- `@/lib/*` → `./src/lib/*`
- `@/hooks/*` → `./src/hooks/*`
- `@/types/*` → `./src/types/*`
- `@/styles/*` → `./src/styles/*`
- `@/assets/*` → `./src/assets/*`

### Environment Variables
Create a `.env.local` file based on `.env.example`:

```bash
VITE_APP_NAME=ASHLIAN
VITE_APP_URL=http://localhost:5173
VITE_CONTACT_EMAIL=contact@ashlian.com
VITE_CONTACT_PHONE=+1234567890
```

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd landing-page-ashlian
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your values
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open browser**
   Navigate to `http://localhost:5173`

## 📝 Development Guidelines

### Component Creation
1. Create components in appropriate folders:
   - `components/ui/` for reusable UI elements
   - `components/layout/` for layout components
   - `components/sections/` for page sections
   - `components/common/` for shared components

2. Use TypeScript for type safety
3. Follow the existing naming conventions
4. Use path aliases for imports
5. Add proper documentation

### Code Style
- Use Prettier for formatting
- Follow ESLint rules
- Use functional components with hooks
- Keep components small and focused
- Use TypeScript interfaces for props

## 🏗️ Build for Production

```bash
npm run build
```

The optimized production files will be in the `dist/` directory.

## 📄 License

Copyright © 2026 ASHLIAN. All rights reserved.

