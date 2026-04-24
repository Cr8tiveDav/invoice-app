# 🧾 Invoice Management App — Stage 2

A fully responsive, full-featured **Invoice Management Application** built with **Next.js 16**, **React 19**, and **TypeScript**. Designed to Figma spec with support for CRUD operations, draft/paid/pending status flows, dark mode, status filtering, and full form validation.

---

## 🚀 Live Demo

> **https://invoice-app-cr8tivedav.vercel.app**

## 📂 GitHub Repository

> [Add your GitHub repository URL here]

---

## ✨ Features

### ✅ CRUD Operations
- **Create** new invoices via a slide-in form panel
- **Read** invoice list and view full details per invoice
- **Update** existing invoices (edit mode reuses the same form component)
- **Delete** invoices with a confirmation modal (focus-trapped, ESC-closable)

### 📋 Invoice Status Flow
Invoices can exist in one of three states:

| Status    | Badge Color | Transitions Allowed                  |
|-----------|-------------|--------------------------------------|
| `draft`   | Grey        | Can be edited or deleted             |
| `pending` | Orange      | Can be marked as Paid or deleted     |
| `paid`    | Green       | Read-only — cannot revert to draft   |

- **Save as Draft** stores an invoice without validation
- **Save & Send** validates all fields and saves as `pending`
- **Mark as Paid** transitions a `pending` invoice to `paid`

### 🔍 Filter by Status
Filter invoices by `All`, `Draft`, `Pending`, or `Paid` using a checkbox dropdown. The list updates immediately and shows an empty state illustration when no invoices match.

### 🌙 Light / Dark Mode
- Toggle between light and dark themes via the sidebar button
- Powered by `next-themes` for SSR-safe hydration
- Theme preference is persisted in `localStorage` across sessions

### 📱 Fully Responsive
| Breakpoint | Layout Behaviour                                     |
|------------|------------------------------------------------------|
| Mobile     | Stacked layout; sidebar becomes a horizontal top nav |
| Tablet     | Adapted form widths; condensed invoice cards         |
| Desktop    | Full vertical sidebar; two-column form layout        |

### ♿ Accessibility
- Semantic HTML throughout (`<main>`, `<section>`, `<label>`, `<button>`, etc.)
- All form fields paired with visible `<label>` elements
- Delete confirmation modal traps focus and closes on `ESC`
- WCAG AA colour contrast maintained in both themes
- Keyboard-navigable interactive elements

---

## 🏗️ Architecture

### Directory Structure

```
stage2-invoice-app/
├── app/
│   ├── layout.tsx           # Root layout — wraps Sidebar + Providers
│   ├── page.tsx             # Redirects to /invoices
│   ├── globals.css          # Global styles & Tailwind theme tokens
│   ├── invoices/
│   │   ├── page.tsx         # Invoice list page
│   │   └── [id]/            # Dynamic invoice detail route
│   └── providers/
│       ├── AppProvider.tsx      # Composes all context providers
│       ├── InvoiceProvider.tsx  # Invoice CRUD state + localStorage sync
│       └── theme-provider.tsx   # next-themes ThemeProvider wrapper
│
├── components/
│   ├── form/
│   │   ├── InvoiceForm.tsx      # Reusable Create / Edit form
│   │   ├── FormContainer.tsx    # Slide-in drawer shell
│   │   ├── FormFields.tsx       # All grouped form field sections
│   │   ├── FormInput.tsx        # Reusable labelled input primitive
│   │   ├── InvoiceDate.tsx      # Date picker field
│   │   └── PaymentTerms.tsx     # Payment terms dropdown
│   ├── home/
│   │   ├── InvoiceDashboard.tsx # List page root — header + filter + list
│   │   ├── InvoiceList.tsx      # Renders the list of InvoiceCard items
│   │   ├── InvoiceCard.tsx      # Individual invoice row / card
│   │   ├── InvoiceAction.tsx    # Action bar on the detail page (Edit/Delete/Mark Paid)
│   │   ├── InvoiceFilter.tsx    # Checkbox filter dropdown
│   │   ├── StatusBadge.tsx      # Coloured status chip (draft/pending/paid)
│   │   ├── DeleteInvoiceModal.tsx # Confirmation modal with focus trap
│   │   └── EmptyInvoice.tsx     # Empty state illustration + message
│   ├── invoice/
│   │   ├── Invoice.tsx          # Full invoice detail view
│   │   ├── InvoiceItemsTable.tsx # Line items table (responsive)
│   │   └── EditInvoice.tsx      # Edit workflow wrapper
│   ├── navbar/
│   │   ├── Sidebar.tsx          # Vertical nav (desktop) / top nav (mobile)
│   │   └── Theme.tsx            # Light/dark mode toggle button
│   ├── global/
│   │   └── Container.tsx        # Reusable max-width layout wrapper
│   └── ui/                      # shadcn/ui primitives (calendar, popover, etc.)
│
├── lib/
│   ├── types.ts     # TypeScript interfaces (Invoice, InvoiceItem, Status, …)
│   ├── schema.ts    # Zod validation schema for the invoice form
│   ├── actions.ts   # Server-compatible action handlers (create / update)
│   ├── utils.ts     # Helpers: cn(), formatDate(), mapFormDataToInvoice()
│   └── data.ts      # Seed data — 5 default invoices loaded on first visit
```

### State Management

All invoice data is managed through **React Context** (`InvoiceProvider`):

```
InvoiceProvider (React Context)
  ├── invoices[]          — array of Invoice objects
  ├── addInvoice()        — prepends a new invoice
  ├── updateInvoice()     — replaces an invoice by ID
  ├── updateStatus()      — marks an invoice as "paid"
  ├── getInvoice()        — retrieves a single invoice by ID
  └── deleteInvoice()     — removes an invoice by ID
```

#### Two-Phase Hydration Strategy

Invoice state is initialised and persisted using a **two-phase approach** to avoid duplication between seed data and saved user data:

1. **Phase 1 — Synchronous seed**: `useState` is initialised directly with `defaultInvoices` from `lib/data.ts`. This guarantees the app renders immediately with content even before `localStorage` is read.

2. **Phase 2 — Async merge** (on mount): A `useEffect` reads `localStorage` and merges any saved invoices back into state. A `Set` of existing IDs is used to **deduplicate** — only invoices not already present in the default seed are appended. This prevents the seed data from being duplicated on subsequent visits when it has already been written to `localStorage`.

3. **Persistence**: A second `useEffect` writes the full `invoices` array back to `localStorage` on every state change, keeping the stored data always up to date.

```
Mount
  └─▶ useState(defaultInvoices)         ← renders immediately with seed
        └─▶ useEffect (once)
              ├─ read localStorage
              ├─ build Set of existing IDs
              ├─ filter out duplicates
              └─ merge unique saved invoices → setInvoices
                    └─▶ useEffect (on every change)
                          └─ write invoices → localStorage
```

### Validation

Form validation is handled by **Zod** (`lib/schema.ts`). The `InvoiceSchema` validates:

- All address fields (sender + client) — required, length-capped
- Client name and email — required; email format enforced
- Project description — required
- Item quantity — minimum 1
- Item price — minimum £0.01

Validation errors surface as per-field inline messages that also apply a visual error state to the input.

### Form Architecture

`InvoiceForm` is a **fully reusable** component that powers both the *Create* and *Edit* workflows. It accepts:

- `initialData` — pre-populates fields when editing an existing invoice
- `footerActions` — a render prop that injects context-aware action buttons (e.g. *Discard / Save Draft / Save & Send* for create vs. *Cancel / Save Changes* for edit)

This decoupling means the form never needs to know which mode it is in.

---

## 🛠️ Tech Stack

| Tool / Library       | Purpose                                          |
|----------------------|--------------------------------------------------|
| Next.js 16 (App Router) | Routing, layouts, Server Actions              |
| React 19             | UI component model                               |
| TypeScript 5         | Static typing throughout                         |
| Tailwind CSS v4      | Utility-first styling                            |
| shadcn/ui            | Accessible UI primitives (calendar, popover, …)  |
| Radix UI             | Headless component foundations                   |
| next-themes          | SSR-safe dark/light mode                         |
| Zod                  | Schema-based form validation                     |
| date-fns             | Date formatting utilities                        |
| lucide-react         | Icon library                                     |
| class-variance-authority | Variant-driven component styling             |
| clsx + tailwind-merge | Conditional class composition                  |

---

## ⚙️ Setup Instructions

### Prerequisites

- **Node.js** ≥ 18
- **npm** ≥ 9 (or pnpm / yarn)

### Installation

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd stage2-invoice-app

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm run start
```

### Linting

```bash
npm run lint
```

---

## ⚖️ Trade-offs & Design Decisions

### LocalStorage over a Database
For the scope of this task, `localStorage` was chosen as the persistence layer. It requires zero backend setup, works offline, and survives page refreshes. The trade-off is that data is device-local and not shareable. The architecture is deliberately structured so that `InvoiceProvider` could be swapped for an API-backed implementation with minimal changes.

### Client-Side Rendering for Invoice State
Invoice data lives in React context and is hydrated from `localStorage` on the client. This avoids flash-of-wrong-content (FOIT) issues with SSR and keeps the data layer simple. The `InvoiceProvider` guards `typeof window !== 'undefined'` to prevent SSR mismatches.

### shadcn/ui Primitives
Rather than building accessible date pickers and dropdowns from scratch, shadcn/ui components (themselves built on Radix UI) are used. This guarantees keyboard navigation, ARIA roles, and focus management out of the box, letting effort focus on business logic.

### Reusable `InvoiceForm` Component
The form is abstracted into a single, prop-driven component rather than separate Create/Edit components. This reduces code duplication significantly and ensures validation logic, field layout, and UX behaviour are always in sync between the two modes.

### No Zod on the Draft Path
When saving as *Draft*, full Zod validation is intentionally **skipped** — only an invoice ID is required. This matches real-world workflows where a draft is genuinely incomplete.

---

## 🌐 Deployment

The app is deployed on [Vercel / Netlify — update this].

To deploy your own instance:

```bash
# Vercel (recommended for Next.js)
npx vercel --prod
```

Or connect your GitHub repo to [vercel.com](https://vercel.com) for automatic deployments on push.

---

## 📝 Accessibility Notes

- The **delete modal** traps keyboard focus inside the modal while open and restores focus to the trigger button on close. It can be dismissed with the `ESC` key.
- All form `<input>` and `<select>` elements are paired with associated `<label>` elements.
- Status badges use both colour **and** text to communicate state (no reliance on colour alone).
- Interactive list items have visible `:hover` and `:focus-visible` states.
- Colour contrast ratios for text elements meet **WCAG 2.1 AA** in both light and dark themes.
- The sidebar navigation collapses to a horizontal top bar on small screens, keeping the app usable on narrow viewports without overflow.

---

## 🚧 Potential Improvements

- **Backend integration** — Replace `localStorage` with a REST API (Next.js Route Handlers + a database like PostgreSQL/SQLite) for multi-device, multi-user support.
- **Authentication** — Add user accounts so invoices are private and persistent per user.
- **PDF export** — Generate and download a printable PDF version of any invoice.
- **Email sending** — Integrate a mail service (Resend, SendGrid) to send invoices directly to clients.
- **Pagination / infinite scroll** — For large invoice lists beyond seed data.
- **Unit & integration tests** — Add Vitest + React Testing Library coverage for actions, utils, and key components.
- **E2E tests** — Playwright tests for the full Create → View → Edit → Delete flow.
