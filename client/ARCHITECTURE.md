# Hauld frontend architecture

The frontend is organized by responsibility. Each route screen is in `pages/`, its business-specific UI is in `features/`, and generic components are in `components/`.

| Directory | Responsibility |
| --- | --- |
| `assets/` | Imported fonts and images (static public files stay in `public/`) |
| `components/` | Reusable UI, forms, feedback, overlays, navigation and tables |
| `features/` | Page-specific and module-shared components, plus a single constants folder per feature |
| `pages/` | Complete route screens grouped by module |
| `layouts/` | App shells and page layouts grouped by layout type |
| `hooks/` | Reusable hooks, grouped by scope |
| `store/` | Centralized Zustand stores |
| `services/` | Backend API calls grouped by resource |
| `config/` | Application-level configuration |
| `lib/` | Third-party library setup |
| `utils/` | Helpers grouped by scope |
| `routes/` | Auth/admin route groups and guards |
| `styles/` | Centralized Tailwind styles, theme, animations and utilities |

Create `schemas/` and an app-wide `constants/` directory when there are validation rules or shared values to place there. Keep product constants in `features/products/constants/`, and order constants in `features/orders/constants/`.

## Components and imports

- Use PascalCase for each component's folder and JSX file. Use lowercase category folders.
- Every category has an `index.js` that exports its components. The root global components index re-exports the categories.
- Each feature has a root index, and each page/group has its own category index. Use feature-level exports from pages.
- Inside a category or feature, use direct imports for internal dependencies to avoid circular imports through barrels.
- Shared components receive values and callbacks through props, rather than reading feature-specific stores.
- Keep custom components as the default. Existing shadcn components are isolated in `components/shadcn/`; leave them in place until the design system replaces them deliberately.

## Example

`pages/admin/products/EditProductPage.jsx` composes product components from `features/products/edit/` and `features/products/shared/`. The product API calls live in `services/productService.js`. Product state stays in `store/useProductStore.js`.

## Styling

`styles/index.css` is the sole CSS entry point imported by `main.jsx`. `theme.css` defines existing theme tokens, `animations.css` centralizes future custom keyframes, and `utilities.css` centralizes future custom Tailwind utilities. The structural migration preserves the current visual style. The approved Satoshi variable font and glass design are scheduled for the design system implementation phase.

## Verification

From `client/`:

```bash
npm ci
npm run lint
npm run build
npm run dev
```

The backend contracts and route URLs remain the same. The shared pagination component is now store-independent, and the products/orders pages each provide their own page-change callback. Order creation, dashboard, settings and messages are still at their existing implementation stage.
